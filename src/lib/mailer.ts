import crypto from 'crypto';
import nodemailer from 'nodemailer';

export function generateFourDigitCode(): string {
  return String(crypto.randomInt(1000, 10000));
}

export function generateSixDigitCode(): string {
  return String(crypto.randomInt(100000, 1000000));
}

export function hashOtpCode(code: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(code.trim(), salt, 32).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyOtpCode(code: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;

  try {
    const derived = crypto.scryptSync(code.trim(), salt, 32);
    const expected = Buffer.from(expectedHex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 32).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPasswordScrypt(password: string, storedHash: string): boolean {
  const parts = String(storedHash ?? '').split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 32);
    const expected = Buffer.from(expectedHex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export const DEFAULT_SENDER_EMAIL = 'btmfoodcaparao@gmail.com';

function escapeHtml(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHttpUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function cleanEnvValue(raw: string | undefined): string {
  return String(raw ?? '')
    .trim()
    .replace(/^['"]+|['"]+$/g, '')
    .trim();
}

function getSmtpConfig() {
  // Remove espaços internos comuns em senhas de aplicativo do Gmail (ex.: "xxxx xxxx xxxx xxxx") e aspas acidentais
  const pass = cleanEnvValue(process.env.SMTP_PASS).replace(/[\s\u00A0]+/g, '');
  const host = cleanEnvValue(process.env.SMTP_HOST) || 'smtp.gmail.com';
  const rawPort = Number(cleanEnvValue(process.env.SMTP_PORT) || '587');
  const port = Number.isFinite(rawPort) && rawPort > 0 ? rawPort : 587;
  const user = cleanEnvValue(process.env.SMTP_USER) || DEFAULT_SENDER_EMAIL;
  const rawFrom = cleanEnvValue(process.env.SMTP_FROM);
  const from = rawFrom
    ? rawFrom.includes('<')
      ? rawFrom
      : `BTMFood <${rawFrom}>`
    : `BTMFood <${user}>`;
  return { host, port, user, pass, from };
}

export function isSmtpConfigured(): boolean {
  const cfg = getSmtpConfig();
  return Boolean(cfg.host && cfg.user && cfg.pass);
}

function sanitizeSmtpErrorDetail(raw: string, passToRedact?: string): string {
  let clean = String(raw || '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (passToRedact && passToRedact.length >= 4) {
    clean = clean.split(passToRedact).join('***');
  }
  return clean.slice(0, 220);
}

function formatSmtpDiagnosticError(
  err: unknown,
  cfg: { host: string; port: number; user: string; pass?: string }
): { errorCode: string; errorMessage: string } {
  const errObj =
    typeof err === 'object' && err !== null
      ? (err as {
          code?: unknown;
          responseCode?: unknown;
          command?: unknown;
          response?: unknown;
          message?: unknown;
        })
      : {};
  const code = String(errObj.code ?? '').trim();
  const responseCode = errObj.responseCode ? String(errObj.responseCode) : '';
  const rawMsg = sanitizeSmtpErrorDetail(
    String(errObj.response || errObj.message || err || ''),
    cfg.pass
  );
  const errorCode = responseCode
    ? code
      ? `${code}/${responseCode}`
      : `SMTP_${responseCode}`
    : code || 'SMTP_ERROR';

  if (
    responseCode === '535' ||
    code === 'EAUTH' ||
    /535|Username and Password not accepted|Invalid login/i.test(rawMsg)
  ) {
    return {
      errorCode,
      errorMessage: `Erro SMTP (${errorCode}): O Gmail recusou a autenticação de ${cfg.user}. Verifique se SMTP_PASS nas Secrets é uma Senha de App válida de 16 letras (sem espaços) e se a Verificação em 2 Etapas está ativa.`,
    };
  }

  if (
    responseCode === '534' ||
    responseCode === '530' ||
    /Application-specific password|WebLoginRequired/i.test(rawMsg)
  ) {
    return {
      errorCode,
      errorMessage: `Erro SMTP (${errorCode}): O Gmail bloqueou o acesso por exigir Senha de App ativa para ${cfg.user}.`,
    };
  }

  if (
    code === 'ETIMEDOUT' ||
    code === 'ECONNECTION' ||
    code === 'ESOCKET' ||
    code === 'ECONNREFUSED' ||
    code === 'ENOTFOUND' ||
    code === 'EDNS'
  ) {
    return {
      errorCode,
      errorMessage: `Erro SMTP (${errorCode}): Não foi possível conectar em ${cfg.host}:${cfg.port}. ${rawMsg || 'Conexão recusada ou expirou.'}`,
    };
  }

  return {
    errorCode,
    errorMessage: `Erro SMTP (${errorCode}) em ${cfg.host}:${cfg.port}: ${
      rawMsg || 'Falha ao entregar o e-mail.'
    }`,
  };
}

function createSmtpTransporter(cfg: {
  host: string;
  port: number;
  user: string;
  pass: string;
}) {
  return nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.port === 465,
    requireTLS: cfg.port === 587,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    auth: { user: cfg.user, pass: cfg.pass },
    tls: { minVersion: 'TLSv1.2' },
  });
}

export async function verifySmtpConnection(): Promise<{
  ok: boolean;
  smtpConfigured: boolean;
  host: string;
  port: number;
  verifiedPort?: number;
  user: string;
  from: string;
  passConfigured: boolean;
  passLength: number;
  errorCode?: string;
  errorMessage?: string;
}> {
  const cfg = getSmtpConfig();
  const baseInfo = {
    smtpConfigured: Boolean(cfg.host && cfg.user && cfg.pass),
    host: cfg.host,
    port: cfg.port,
    user: cfg.user,
    from: cfg.from,
    passConfigured: Boolean(cfg.pass),
    passLength: cfg.pass.length,
  };

  if (!baseInfo.smtpConfigured) {
    return {
      ...baseInfo,
      ok: false,
      errorCode: 'SMTP_NOT_CONFIGURED',
      errorMessage:
        'Secret SMTP_PASS não encontrada no servidor. Configure SMTP_USER e SMTP_PASS nas Secrets.',
    };
  }

  try {
    const t587 = createSmtpTransporter(cfg);
    await t587.verify();
    return { ...baseInfo, ok: true, verifiedPort: cfg.port };
  } catch (err) {
    const diag587 = formatSmtpDiagnosticError(err, cfg);
    const isAuthError =
      diag587.errorCode.includes('EAUTH') || diag587.errorCode.includes('535');
    if (cfg.port === 587 && !isAuthError) {
      try {
        const t465 = createSmtpTransporter({ ...cfg, port: 465 });
        await t465.verify();
        return { ...baseInfo, ok: true, verifiedPort: 465 };
      } catch (err465) {
        const diag465 = formatSmtpDiagnosticError(err465, {
          ...cfg,
          port: 465,
        });
        return {
          ...baseInfo,
          ok: false,
          errorCode: diag465.errorCode,
          errorMessage: diag465.errorMessage,
        };
      }
    }
    return {
      ...baseInfo,
      ok: false,
      errorCode: diag587.errorCode,
      errorMessage: diag587.errorMessage,
    };
  }
}

export async function sendVerificationCodeEmail(params: {
  to: string;
  nome?: string;
  code: string;
  tipo: string;
  verificationLink?: string;
  expiresMinutes?: number;
}): Promise<{ sent: boolean; smtpConfigured: boolean }> {
  const configured = isSmtpConfigured();
  if (!configured) {
    return { sent: false, smtpConfigured: false };
  }

  const cfg = getSmtpConfig();
  const { from } = cfg;

  const transporter = createSmtpTransporter(cfg);

  const recipientName = params.nome?.trim() || 'Olá';
  const safeName = escapeHtml(recipientName);
  const roleLabel =
    params.tipo === 'LOJA'
      ? 'Lojista'
      : params.tipo === 'ENTREGADOR'
      ? 'Entregador'
      : params.tipo === 'ADM'
      ? 'Administrativo'
      : params.tipo === 'PASSWORD_RESET'
      ? 'Recuperação de Senha'
      : 'Cliente';
  const safeRole = escapeHtml(roleLabel);
  const safeCode = escapeHtml(params.code);
  const safeLink = sanitizeHttpUrl(params.verificationLink);
  const expiresMinutes =
    typeof params.expiresMinutes === 'number' && params.expiresMinutes > 0
      ? Math.round(params.expiresMinutes)
      : 30;

  const isPasswordReset = params.tipo === 'PASSWORD_RESET';
  const subject = isPasswordReset
    ? 'BTMFood — Código de recuperação de senha'
    : 'Confirme seu cadastro no BTMFood';

  const linkLine = safeLink
    ? isPasswordReset
      ? `\n\nClique no link abaixo para criar uma nova senha:\n${safeLink}`
      : `\n\nClique no link para CONFIRMAR E-MAIL e liberar seu acesso:\n${safeLink}`
    : '';

  const text = isPasswordReset
    ? safeLink
      ? `${recipientName},\n\nRecebemos seu pedido para redefinir a senha da sua conta no BTMFood.${linkLine}\n\nCódigo alternativo de 6 números (se preferir digitar no app): ${params.code}\n\nEste link e código expiram em ${expiresMinutes} minutos.\n\nSe você não solicitou, ignore este e-mail.`
      : `${recipientName},\n\nRecebemos seu pedido para redefinir a senha administrativa da sua conta no BTMFood.\n\nCódigo de recuperação de 6 dígitos: ${params.code}\n\nEste código expira em ${expiresMinutes} minutos.\n\nSe você não solicitou, ignore este e-mail.`
    : `${recipientName},\n\nBem-vindo(a) ao BTMFood (${roleLabel})!${linkLine}\n\nCódigo alternativo de confirmação: ${params.code}\n\nEnquanto você não confirmar seu e-mail, seu acesso ao app permanece bloqueado.\n\nEnviado por ${DEFAULT_SENDER_EMAIL}`;

  const resetLinkHtml = safeLink
    ? `
      <div style="text-align:center;margin:24px 0;">
        <a href="${escapeHtml(safeLink)}" style="display:inline-block;background:#FF6A00;color:#ffffff;padding:14px 28px;border-radius:12px;text-decoration:none;font-weight:800;font-size:15px;letter-spacing:0.3px;">
          REDEFINIR MINHA SENHA
        </a>
      </div>
      <p style="color:#6B7280;font-size:11px;word-break:break-all;">Se o botão não abrir, copie e cole este link no navegador:<br/>${escapeHtml(safeLink)}</p>
    `
    : '';

  const linkHtml = safeLink
    ? `
      <div style="text-align:center;margin:24px 0;">
        <a href="${escapeHtml(safeLink)}" style="display:inline-block;background:#FF6A00;color:#ffffff;padding:14px 28px;border-radius:12px;text-decoration:none;font-weight:800;font-size:15px;letter-spacing:0.3px;">
          CONFIRMAR E-MAIL
        </a>
      </div>
      <p style="color:#6B7280;font-size:11px;word-break:break-all;">Se o botão não abrir, copie e cole este link no navegador:<br/>${escapeHtml(safeLink)}</p>
    `
    : '';

  const html = isPasswordReset
    ? `
    <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:24px;border:1px solid #FFD6BA;border-radius:16px;background:#FFFFFF;">
      <h2 style="color:#FF6A00;margin:0 0 12px;">BTMFood · Recuperação de Senha</h2>
      <p style="color:#333;font-size:14px;line-height:1.5;">Olá, <strong>${safeName}</strong>. ${
        safeLink
          ? 'Clique no botão abaixo ou digite o código de 6 dígitos no app para criar uma nova senha:'
          : 'Digite o código de 6 dígitos abaixo no aplicativo BTMFood para redefinir sua senha:'
      }</p>
      ${resetLinkHtml}
      <div style="background:#FFF0E6;border:2px solid #FF6A00;border-radius:12px;padding:14px;text-align:center;margin:16px 0;">
        <p style="color:#6B7280;font-size:11px;margin:0 0 4px;">${
          safeLink
            ? 'Código alternativo (se preferir digitar no app):'
            : 'Código de recuperação de 6 dígitos:'
        }</p>
        <span style="font-size:26px;font-weight:800;letter-spacing:6px;color:#FF6A00;font-family:monospace;">${safeCode}</span>
      </div>
      <p style="color:#666;font-size:12px;">${
        safeLink
          ? `O link e o código expiram em ${expiresMinutes} minutos.`
          : `Este código expira em ${expiresMinutes} minutos e só pode ser usado uma vez.`
      } Enviado por ${DEFAULT_SENDER_EMAIL}.</p>
    </div>
  `
    : `
    <div style="font-family:Arial,sans-serif;max-width:500px;margin:0 auto;padding:24px;border:1px solid #FFD6BA;border-radius:16px;background:#FFFFFF;">
      <h2 style="color:#FF6A00;margin:0 0 10px;">Confirme seu cadastro no BTMFood</h2>
      <p style="color:#333333;font-size:14px;line-height:1.5;">Olá, <strong>${safeName}</strong>! Seu cadastro como <strong>${safeRole}</strong> no BTMFood foi criado.</p>
      <p style="color:#333333;font-size:14px;line-height:1.5;">Clique no botão abaixo para confirmar seu e-mail e liberar seu acesso normal ao aplicativo:</p>
      ${linkHtml}
      <div style="background:#FFF8F3;border:1px solid #FFD6BA;border-radius:12px;padding:12px;text-align:center;margin:16px 0;">
        <p style="color:#6B7280;font-size:11px;margin:0 0 4px;">Código alternativo (se preferir digitar no app):</p>
        <span style="font-size:22px;font-weight:800;letter-spacing:5px;color:#FF6A00;font-family:monospace;">${safeCode}</span>
      </div>
      <p style="color:#6B7280;font-size:11px;margin-top:16px;">Enviado por BTMFood (${DEFAULT_SENDER_EMAIL}). Se você não criou este cadastro, ignore este e-mail.</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from,
      replyTo: DEFAULT_SENDER_EMAIL,
      to: params.to,
      subject,
      text,
      html,
    });
    return { sent: true, smtpConfigured: true };
  } catch (err) {
    const diag = formatSmtpDiagnosticError(err, cfg);
    console.error('[SMTP Verification Email Error]', diag.errorCode, diag.errorMessage);
    return { sent: false, smtpConfigured: true };
  }
}

export const DEFAULT_RESEND_FROM = 'BTMFood <nao-responder@btmfood.com.br>';
const RESEND_FALLBACK_FROM = 'BTMFood <onboarding@resend.dev>';
const RESEND_USER_ERROR_MSG = 'Não foi possível enviar agora, tente novamente';

function getResendConfig() {
  const apiKey = cleanEnvValue(process.env.RESEND_API_KEY);
  const explicitFrom = cleanEnvValue(process.env.RESEND_FROM);
  const from = explicitFrom
    ? explicitFrom.includes('<')
      ? explicitFrom
      : `BTMFood <${explicitFrom}>`
    : DEFAULT_RESEND_FROM;
  return {
    apiKey,
    from,
    hasExplicitFrom: Boolean(explicitFrom),
    configured: Boolean(apiKey),
  };
}

export function isResendConfigured(): boolean {
  return getResendConfig().configured;
}

export async function verifyResendEmailConfig(): Promise<{
  ok: boolean;
  provider: 'resend';
  resendConfigured: boolean;
  smtpConfigured: boolean;
  smtpDirectConfigured: boolean;
  from: string;
  defaultFrom: string;
  hasExplicitFrom: boolean;
  restrictedApiKey?: boolean;
  keyPrefix?: string;
  verifiedDomains?: string[];
  errorCode?: string;
  errorMessage?: string;
}> {
  const cfg = getResendConfig();
  const base = {
    provider: 'resend' as const,
    resendConfigured: cfg.configured,
    smtpConfigured: cfg.configured || isSmtpConfigured(),
    smtpDirectConfigured: isSmtpConfigured(),
    from: cfg.from,
    defaultFrom: DEFAULT_RESEND_FROM,
    hasExplicitFrom: cfg.hasExplicitFrom,
    keyPrefix: cfg.apiKey ? `${cfg.apiKey.slice(0, 3)}***` : undefined,
  };

  if (!cfg.configured) {
    return {
      ...base,
      ok: isSmtpConfigured(),
      errorCode: 'RESEND_NOT_CONFIGURED',
      errorMessage: 'RESEND_API_KEY não configurada nas Secrets do servidor.',
    };
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const resp = await fetch('https://api.resend.com/domains', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${cfg.apiKey}`,
      },
      signal: controller.signal,
    }).finally(() => clearTimeout(timer));

    const body = (await resp.json().catch(() => null)) as
      | { data?: Array<{ name?: string; status?: string }>; message?: string; name?: string }
      | null;

    if (!resp.ok) {
      // Keys with send-only permission return 401/403 on GET /domains ("restricted_api_key") even though POST /emails works
      if (
        body?.name === 'restricted_api_key' ||
        /restricted to only send emails/i.test(String(body?.message || ''))
      ) {
        return {
          ...base,
          ok: true,
          restrictedApiKey: true,
          verifiedDomains: [],
        };
      }
      return {
        ...base,
        ok: false,
        errorCode: `RESEND_${resp.status}`,
        errorMessage: sanitizeSmtpErrorDetail(
          String(body?.message || `HTTP ${resp.status}`),
          cfg.apiKey
        ),
      };
    }

    const verifiedDomains = Array.isArray(body?.data)
      ? body.data
          .filter((d) => String(d?.status ?? '').toLowerCase() === 'verified')
          .map((d) => String(d?.name ?? '').trim())
          .filter(Boolean)
      : [];

    return {
      ...base,
      ok: true,
      verifiedDomains,
    };
  } catch (err) {
    return {
      ...base,
      ok: false,
      errorCode: 'RESEND_NETWORK_ERROR',
      errorMessage: sanitizeSmtpErrorDetail(
        err instanceof Error ? err.message : String(err),
        cfg.apiKey
      ),
    };
  }
}

async function postResendEmail(params: {
  apiKey: string;
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}): Promise<{
  ok: boolean;
  status: number;
  id?: string;
  errorName?: string;
  errorMessage?: string;
}> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);
  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${params.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: params.from,
        to: [params.to],
        reply_to: params.replyTo,
        subject: params.subject,
        text: params.text,
        html: params.html,
      }),
      signal: controller.signal,
    });
    const body = (await resp.json().catch(() => null)) as
      | { id?: string; name?: string; message?: string; statusCode?: number }
      | null;

    if (!resp.ok) {
      return {
        ok: false,
        status: resp.status,
        errorName: String(body?.name ?? `HTTP_${resp.status}`),
        errorMessage: sanitizeSmtpErrorDetail(
          String(body?.message || `Resend HTTP ${resp.status}`),
          params.apiKey
        ),
      };
    }

    return {
      ok: true,
      status: resp.status,
      id: typeof body?.id === 'string' ? body.id : undefined,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      errorName: 'NETWORK_ERROR',
      errorMessage: sanitizeSmtpErrorDetail(
        err instanceof Error ? err.message : String(err),
        params.apiKey
      ),
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function sendClienteEmailOtpCode(params: {
  to: string;
  code: string;
  purpose:
    | 'CLIENTE_LOGIN'
    | 'SIGNUP'
    | 'PASSWORD_RESET'
    | 'ENTREGADOR_LOGIN'
    | 'EMAIL_CHANGE';
  portalLabel?: string;
}): Promise<{
  sent: boolean;
  provider: 'resend';
  resendConfigured: boolean;
  smtpConfigured: boolean;
  resendId?: string;
  errorCode?: string;
  errorMessage?: string;
}> {
  const cfg = getResendConfig();
  if (!cfg.configured) {
    console.error(
      '[Resend OTP Error] RESEND_API_KEY não configurada nas Secrets do servidor.'
    );
    return {
      sent: false,
      provider: 'resend',
      resendConfigured: false,
      smtpConfigured: false,
      errorCode: 'RESEND_NOT_CONFIGURED',
      errorMessage: RESEND_USER_ERROR_MSG,
    };
  }

  const cleanCode = String(params.code ?? '').replace(/\D/g, '').slice(0, 6);
  const digitCount = cleanCode.length || 4;
  const safeCode = escapeHtml(cleanCode);
  const cleanPortalLabel = String(params.portalLabel ?? '').trim();
  const portalSuffix = cleanPortalLabel ? ` (${cleanPortalLabel})` : '';
  const isPasswordReset = params.purpose === 'PASSWORD_RESET';
  const isEmailChange = params.purpose === 'EMAIL_CHANGE';
  const useBrandedTemplate = isPasswordReset || isEmailChange;
  const subject = isPasswordReset
    ? 'Recuperação de senha BTMFood'
    : isEmailChange
    ? 'Confirme seu novo e-mail BTMFood'
    : params.purpose === 'ENTREGADOR_LOGIN'
    ? `Seu código de acesso BTM Food Entregador é ${cleanCode}`
    : params.purpose === 'CLIENTE_LOGIN'
    ? `Seu código de acesso BTMFood é ${cleanCode}`
    : `Seu código BTMFood é ${cleanCode}`;
  const text = isPasswordReset
    ? `Use o código de 4 dígitos abaixo para recuperar a senha da sua conta no BTMFood:\n\n${cleanCode}\n\nVale por 10 minutos. Não compartilhe com ninguém.`
    : isEmailChange
    ? `Use o código de 4 dígitos abaixo para confirmar seu novo e-mail no BTMFood:\n\n${cleanCode}\n\nVale por 10 minutos. Não compartilhe com ninguém.`
    : params.purpose === 'ENTREGADOR_LOGIN'
    ? `Seu código de verificação para entrar no App Entregador BTMFood é: ${cleanCode}. Vale por 10 minutos. Não compartilhe com ninguém.`
    : params.purpose === 'CLIENTE_LOGIN'
    ? `Seu código de 4 dígitos para entrar no BTMFood é: ${cleanCode}. Vale por 10 minutos. Não compartilhe com ninguém.`
    : `Seu código do BTMFood${portalSuffix} é: ${cleanCode}. Vale por 10 minutos. Não compartilhe com ninguém.`;
  const subtitle = isPasswordReset
    ? 'Use o código de 4 dígitos abaixo para recuperar a senha da sua conta no BTMFood:'
    : isEmailChange
    ? 'Use o código de 4 dígitos abaixo para confirmar seu novo e-mail no BTMFood:'
    : params.purpose === 'ENTREGADOR_LOGIN'
    ? `Use o código de ${digitCount} dígitos abaixo para confirmar seu login no App Entregador BTMFood:`
    : params.purpose === 'CLIENTE_LOGIN'
    ? `Digite o código de ${digitCount} dígitos abaixo nas caixinhas do aplicativo BTMFood para entrar no cardápio:`
    : `Use o código de ${digitCount} dígitos abaixo para confirmar seu e-mail e finalizar seu cadastro no BTMFood${portalSuffix}:`;

  const logoHtml = useBrandedTemplate
    ? `<div style="text-align:center;margin:0 0 18px;">
        <img src="https://btmfood.com.br/logo-email.png" alt="BTMFood" width="140" style="width:140px;max-width:100%;height:auto;border-radius:16px;display:inline-block;border:0;" />
      </div>`
    : '';

  const headingHtml = isPasswordReset
    ? 'Recuperação de senha'
    : isEmailChange
    ? 'Confirme seu novo e-mail'
    : `Seu código BTMFood é ${safeCode}`;

  const footerReason = isEmailChange
    ? 'Você recebeu este e-mail porque solicitou a alteração de e-mail da sua conta.'
    : 'Você recebeu este e-mail porque solicitou a recuperação de senha da sua conta.';

  const footerHtml = useBrandedTemplate
    ? `<p style="color:#333333;font-size:13px;line-height:1.5;margin:14px 0 0;text-align:center;">
        Vale por 10 minutos. Não compartilhe com ninguém.
      </p>
      <div style="margin-top:24px;padding-top:16px;border-top:1px solid #ECECEC;text-align:center;">
        <p style="margin:0 0 4px;font-size:12px;font-weight:700;color:#333333;">BTMFood</p>
        <p style="margin:0 0 8px;font-size:12px;line-height:1.4;">
          <a href="https://btmfood.com.br" style="color:#6B7280;text-decoration:none;">www.btmfood.com.br</a>
        </p>
        <p style="margin:0;font-size:11px;line-height:1.4;color:#9CA3AF;">
          ${footerReason}
        </p>
      </div>`
    : `<p style="color:#333333;font-size:13px;line-height:1.5;margin:14px 0 0;">
        Seu código do BTMFood é: <strong>${safeCode}</strong>. Vale por 10 minutos. Não compartilhe com ninguém.
      </p>
      <p style="color:#6B7280;font-size:11px;margin-top:16px;">Enviado por BTMFood (btmfood.com.br). Se você não solicitou este código, ignore este e-mail.</p>`;

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:24px;border:1px solid #FFD6BA;border-radius:16px;background:#FFFFFF;">
      ${logoHtml}
      <h2 style="color:#FF6A00;margin:0 0 10px;">${headingHtml}</h2>
      <p style="color:#333333;font-size:14px;line-height:1.5;margin:0 0 16px;">${escapeHtml(
        subtitle
      )}</p>
      <div style="background:#FFF0E6;border:2px solid #FF6A00;border-radius:14px;padding:18px;text-align:center;margin:16px 0;">
        <span style="font-size:36px;font-weight:800;letter-spacing:10px;color:#FF6A00;font-family:monospace;">${safeCode}</span>
      </div>
      ${footerHtml}
    </div>
  `;

  let attempt = await postResendEmail({
    apiKey: cfg.apiKey,
    from: cfg.from,
    to: params.to,
    replyTo: DEFAULT_SENDER_EMAIL,
    subject,
    text,
    html,
  });

  const isOnboardingSender = /onboarding@resend\.dev/i.test(cfg.from);
  const isSandboxRecipientRestriction =
    !attempt.ok &&
    (attempt.status === 403 || attempt.status === 422) &&
    (attempt.errorName === 'validation_error' ||
      /only send testing emails|verify a domain|own email address/i.test(
        String(attempt.errorMessage || '')
      ));

  // Se RESEND_FROM ficou apontado para onboarding@resend.dev (sandbox), tenta automaticamente o remetente oficial btmfood.com.br
  if (isOnboardingSender && isSandboxRecipientRestriction && cfg.from !== DEFAULT_RESEND_FROM) {
    console.warn(
      `[Resend OTP] Remetente sandbox ${cfg.from} recusou destinatário (${attempt.status} ${attempt.errorName || ''}: ${attempt.errorMessage || ''}). Tentando ${DEFAULT_RESEND_FROM}.`
    );
    const domainAttempt = await postResendEmail({
      apiKey: cfg.apiKey,
      from: DEFAULT_RESEND_FROM,
      to: params.to,
      replyTo: DEFAULT_SENDER_EMAIL,
      subject,
      text,
      html,
    });
    if (domainAttempt.ok) {
      attempt = domainAttempt;
    } else {
      console.error(
        `[Resend OTP Fallback Error] purpose=${params.purpose} from=${DEFAULT_RESEND_FROM} to=${params.to} status=${domainAttempt.status} name=${domainAttempt.errorName || 'UNKNOWN'} detail=${domainAttempt.errorMessage || 'Erro desconhecido'}`
      );
    }
  }

  // Se o domínio personalizado ainda não foi verificado no Resend e RESEND_FROM não foi forçado,
  // tenta uma segunda chamada real com onboarding@resend.dev antes de falhar.
  const isDomainNotVerifiedError =
    !attempt.ok &&
    (attempt.status === 403 || attempt.status === 422) &&
    /domain is not verified|not verified|verify a domain/i.test(
      String(attempt.errorMessage || '')
    );

  if (!isOnboardingSender && isDomainNotVerifiedError && !cfg.hasExplicitFrom && cfg.from !== RESEND_FALLBACK_FROM) {
    console.warn(
      `[Resend OTP] Remetente padrão ${cfg.from} recusado (${attempt.errorMessage}). Tentando envio real com ${RESEND_FALLBACK_FROM}.`
    );
    attempt = await postResendEmail({
      apiKey: cfg.apiKey,
      from: RESEND_FALLBACK_FROM,
      to: params.to,
      replyTo: DEFAULT_SENDER_EMAIL,
      subject,
      text,
      html,
    });
  }

  // Fallback transparente via SMTP já configurado no mailer quando Resend recusar o destinatário
  if (!attempt.ok && isSmtpConfigured()) {
    console.warn(
      `[Resend OTP] Resend falhou (${attempt.status} ${attempt.errorName || ''}: ${attempt.errorMessage || ''}). Tentando entrega pelo SMTP já configurado.`
    );
    const smtpCfg = getSmtpConfig();
    try {
      const transporter = createSmtpTransporter(smtpCfg);
      const info = await transporter.sendMail({
        from: smtpCfg.from,
        replyTo: DEFAULT_SENDER_EMAIL,
        to: params.to,
        subject,
        text,
        html,
      });
      console.info(
        `[SMTP OTP Fallback Sent] id=${info.messageId || 'ok'} to=${params.to} purpose=${params.purpose}`
      );
      return {
        sent: true,
        provider: 'resend',
        resendConfigured: true,
        smtpConfigured: true,
        resendId: info.messageId || 'smtp-fallback',
      };
    } catch (smtpErr) {
      const diag = formatSmtpDiagnosticError(smtpErr, smtpCfg);
      console.error(
        `[SMTP OTP Fallback Error] purpose=${params.purpose} to=${params.to} code=${diag.errorCode} detail=${diag.errorMessage}`
      );
    }
  }

  if (!attempt.ok) {
    console.error(
      `[Resend OTP Error] purpose=${params.purpose} from=${cfg.from} status=${attempt.status} name=${attempt.errorName || 'UNKNOWN'} to=${params.to} detail=${attempt.errorMessage || 'Erro desconhecido'}`
    );
    return {
      sent: false,
      provider: 'resend',
      resendConfigured: true,
      smtpConfigured: true,
      errorCode: attempt.errorName || `RESEND_${attempt.status || 'ERROR'}`,
      errorMessage: RESEND_USER_ERROR_MSG,
    };
  }

  console.info(
    `[Resend OTP Sent] id=${attempt.id || 'ok'} to=${params.to} purpose=${params.purpose}`
  );
  return {
    sent: true,
    provider: 'resend',
    resendConfigured: true,
    smtpConfigured: true,
    resendId: attempt.id,
  };
}

export async function sendEmailChangedNoticeEmail(params: {
  to: string;
  newEmail: string;
  nome?: string;
}): Promise<{ sent: boolean; errorMessage?: string }> {
  const cfg = getResendConfig();
  if (!cfg.configured) {
    return { sent: false, errorMessage: 'RESEND_NOT_CONFIGURED' };
  }

  const safeName = escapeHtml(String(params.nome || 'Cliente').trim() || 'Cliente');
  const safeNewEmail = escapeHtml(String(params.newEmail || '').trim().toLowerCase());
  const subject = 'Seu e-mail da conta BTMFood foi alterado';
  const text = `Olá, ${params.nome || 'Cliente'}.\n\nInformamos que o e-mail de acesso da sua conta no BTMFood foi alterado para ${params.newEmail}.\n\nSe você não reconhece essa alteração, entre em contato com o suporte do BTMFood imediatamente.\n\nBTMFood — www.btmfood.com.br`;
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:24px;border:1px solid #FFD6BA;border-radius:16px;background:#FFFFFF;">
      <div style="text-align:center;margin:0 0 18px;">
        <img src="https://btmfood.com.br/logo-email.png" alt="BTMFood" width="140" style="width:140px;max-width:100%;height:auto;border-radius:16px;display:inline-block;border:0;" />
      </div>
      <h2 style="color:#FF6A00;margin:0 0 10px;">E-mail da conta alterado</h2>
      <p style="color:#333333;font-size:14px;line-height:1.5;margin:0 0 12px;">
        Olá, <strong>${safeName}</strong>.
      </p>
      <p style="color:#333333;font-size:14px;line-height:1.5;margin:0 0 14px;">
        O e-mail vinculado à sua conta no BTMFood foi alterado com sucesso para:
      </p>
      <div style="background:#FFF0E6;border:1px solid #FFD6BA;border-radius:12px;padding:12px 14px;text-align:center;margin:0 0 16px;">
        <strong style="color:#FF6A00;font-size:14px;word-break:break-all;">${safeNewEmail}</strong>
      </div>
      <p style="color:#555555;font-size:13px;line-height:1.5;margin:0;">
        Se você não solicitou esta alteração, entre em contato imediatamente com o suporte do BTMFood.
      </p>
      <div style="margin-top:24px;padding-top:16px;border-top:1px solid #ECECEC;text-align:center;">
        <p style="margin:0 0 4px;font-size:12px;font-weight:700;color:#333333;">BTMFood</p>
        <p style="margin:0 0 8px;font-size:12px;line-height:1.4;">
          <a href="https://btmfood.com.br" style="color:#6B7280;text-decoration:none;">www.btmfood.com.br</a>
        </p>
        <p style="margin:0;font-size:11px;line-height:1.4;color:#9CA3AF;">
          Aviso de segurança enviado automaticamente para o e-mail anterior da sua conta.
        </p>
      </div>
    </div>
  `;

  let attempt = await postResendEmail({
    apiKey: cfg.apiKey,
    from: cfg.from,
    to: params.to,
    replyTo: DEFAULT_SENDER_EMAIL,
    subject,
    text,
    html,
  });

  const isOnboardingSender = /onboarding@resend\.dev/i.test(cfg.from);
  const isSandboxRecipientRestriction =
    !attempt.ok &&
    (attempt.status === 403 || attempt.status === 422) &&
    (attempt.errorName === 'validation_error' ||
      /only send testing emails|verify a domain|own email address/i.test(
        String(attempt.errorMessage || '')
      ));

  if (isOnboardingSender && isSandboxRecipientRestriction && cfg.from !== DEFAULT_RESEND_FROM) {
    const domainAttempt = await postResendEmail({
      apiKey: cfg.apiKey,
      from: DEFAULT_RESEND_FROM,
      to: params.to,
      replyTo: DEFAULT_SENDER_EMAIL,
      subject,
      text,
      html,
    });
    if (domainAttempt.ok) {
      attempt = domainAttempt;
    }
  }

  const isDomainNotVerifiedError =
    !attempt.ok &&
    (attempt.status === 403 || attempt.status === 422) &&
    /domain is not verified|not verified|verify a domain/i.test(
      String(attempt.errorMessage || '')
    );

  if (!isOnboardingSender && isDomainNotVerifiedError && !cfg.hasExplicitFrom && cfg.from !== RESEND_FALLBACK_FROM) {
    attempt = await postResendEmail({
      apiKey: cfg.apiKey,
      from: RESEND_FALLBACK_FROM,
      to: params.to,
      replyTo: DEFAULT_SENDER_EMAIL,
      subject,
      text,
      html,
    });
  }

  if (!attempt.ok && isSmtpConfigured()) {
    try {
      const smtpCfg = getSmtpConfig();
      const transporter = createSmtpTransporter(smtpCfg);
      await transporter.sendMail({
        from: smtpCfg.from,
        replyTo: DEFAULT_SENDER_EMAIL,
        to: params.to,
        subject,
        text,
        html,
      });
      return { sent: true };
    } catch {
      // mantém log de aviso abaixo
    }
  }

  if (!attempt.ok) {
    console.warn(
      `[Resend Email Change Notice] Falha ao avisar e-mail anterior: status=${attempt.status} detail=${attempt.errorMessage || 'unknown'}`
    );
    return { sent: false, errorMessage: attempt.errorMessage };
  }

  return { sent: true };
}

export async function sendSecurityAlertEmail(params: {
  to: string;
  nome?: string;
  subject: string;
  headline: string;
  details: string;
  deviceInfo?: string;
  locationText?: string;
}): Promise<{ sent: boolean; smtpConfigured: boolean }> {
  const configured = isSmtpConfigured();
  if (!configured) {
    return { sent: false, smtpConfigured: false };
  }

  const { host, port, user, pass } = getSmtpConfig();
  const from =
    process.env.SMTP_FROM?.trim() ||
    `BTMFood Segurança <${DEFAULT_SENDER_EMAIL}>`;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user, pass },
  });

  const recipientName = params.nome?.trim() || 'Entregador';
  const metaLines = [
    params.deviceInfo ? `Dispositivo: ${params.deviceInfo}` : '',
    params.locationText ? `Localização: ${params.locationText}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const text = `${recipientName},\n\n${params.headline}\n\n${params.details}${
    metaLines ? `\n\n${metaLines}` : ''
  }\n\nEquipe de Segurança BTMFood`;

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:500px;margin:0 auto;padding:24px;border:1px solid #FCA5A5;border-radius:16px;background:#FFF;">
      <h2 style="color:#DC2626;margin:0 0 12px;">BTMFood · Alerta de Segurança</h2>
      <p style="color:#111827;font-size:14px;font-weight:bold;">${params.headline}</p>
      <p style="color:#374151;font-size:13px;line-height:1.5;">${params.details}</p>
      ${
        metaLines
          ? `<div style="background:#FEF2F2;border:1px solid #FECACA;border-radius:10px;padding:12px;margin-top:14px;font-size:12px;color:#7F1D1D;">${metaLines.replace(
              /\n/g,
              '<br/>'
            )}</div>`
          : ''
      }
      <p style="color:#6B7280;font-size:11px;margin-top:16px;">Se não foi você, altere sua senha imediatamente ou contate o suporte do BTMFood.</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from,
      to: params.to,
      subject: params.subject.replace(/GFood|BTM Food/gi, 'BTMFood'),
      text,
      html,
    });
    return { sent: true, smtpConfigured: true };
  } catch (err) {
    console.error('Failed to send security alert email via SMTP:', err);
    return { sent: false, smtpConfigured: true };
  }
}
