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

export async function sendClienteEmailOtpCode(params: {
  to: string;
  code: string;
  purpose: 'CLIENTE_LOGIN' | 'SIGNUP' | 'PASSWORD_RESET' | 'ENTREGADOR_LOGIN';
  portalLabel?: string;
}): Promise<{
  sent: boolean;
  smtpConfigured: boolean;
  smtpHost?: string;
  smtpPort?: number;
  smtpResponse?: string;
  errorCode?: string;
  errorMessage?: string;
}> {
  const cfg = getSmtpConfig();
  if (!cfg.host || !cfg.user || !cfg.pass) {
    const missing = [!cfg.user ? 'SMTP_USER' : '', !cfg.pass ? 'SMTP_PASS' : '']
      .filter(Boolean)
      .join(', ');
    const msg = `Envio de e-mail não configurado no servidor: faltando ${
      missing || 'SMTP_PASS'
    } nas Secrets.`;
    console.error('[SMTP OTP Config Missing]', msg);
    return {
      sent: false,
      smtpConfigured: false,
      smtpHost: cfg.host,
      smtpPort: cfg.port,
      errorCode: 'SMTP_NOT_CONFIGURED',
      errorMessage: msg,
    };
  }

  const transporter = createSmtpTransporter(cfg);

  const cleanCode = String(params.code ?? '').replace(/\D/g, '').slice(0, 6);
  const digitCount = cleanCode.length || 4;
  const safeCode = escapeHtml(cleanCode);
  const cleanPortalLabel = String(params.portalLabel ?? '').trim();
  const portalSuffix = cleanPortalLabel ? ` (${cleanPortalLabel})` : '';
  const subject =
    params.purpose === 'ENTREGADOR_LOGIN'
      ? `Seu código de acesso BTM Food Entregador é ${cleanCode}`
      : params.purpose === 'CLIENTE_LOGIN'
      ? `Seu código de acesso BTMFood é ${cleanCode}`
      : `Seu código BTM Food é ${cleanCode}`;
  const text =
    params.purpose === 'ENTREGADOR_LOGIN'
      ? `Seu código de verificação para entrar no App Entregador BTM Food é: ${cleanCode}. Vale por 10 minutos. Não compartilhe com ninguém.`
      : params.purpose === 'CLIENTE_LOGIN'
      ? `Seu código de 4 dígitos para entrar no BTMFood é: ${cleanCode}. Vale por 10 minutos. Não compartilhe com ninguém.`
      : `Seu código do BTM Food${portalSuffix} é: ${cleanCode}. Vale por 10 minutos. Não compartilhe com ninguém.`;
  const subtitle =
    params.purpose === 'PASSWORD_RESET'
      ? `Use o código de ${digitCount} dígitos abaixo para recuperar a senha da sua conta no BTMFood:`
      : params.purpose === 'ENTREGADOR_LOGIN'
      ? `Use o código de ${digitCount} dígitos abaixo para confirmar seu login no App Entregador BTMFood:`
      : params.purpose === 'CLIENTE_LOGIN'
      ? `Digite o código de ${digitCount} dígitos abaixo nas caixinhas do aplicativo BTMFood para entrar no cardápio:`
      : `Use o código de ${digitCount} dígitos abaixo para confirmar seu e-mail e finalizar seu cadastro no BTMFood${portalSuffix}:`;

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:24px;border:1px solid #FFD6BA;border-radius:16px;background:#FFFFFF;">
      <h2 style="color:#FF6A00;margin:0 0 10px;">Seu código BTMFood é ${safeCode}</h2>
      <p style="color:#333333;font-size:14px;line-height:1.5;margin:0 0 16px;">${escapeHtml(
        subtitle
      )}</p>
      <div style="background:#FFF0E6;border:2px solid #FF6A00;border-radius:14px;padding:18px;text-align:center;margin:16px 0;">
        <span style="font-size:36px;font-weight:800;letter-spacing:10px;color:#FF6A00;font-family:monospace;">${safeCode}</span>
      </div>
      <p style="color:#333333;font-size:13px;line-height:1.5;margin:14px 0 0;">
        Seu código do BTMFood é: <strong>${safeCode}</strong>. Vale por 10 minutos. Não compartilhe com ninguém.
      </p>
      <p style="color:#6B7280;font-size:11px;margin-top:16px;">Enviado por BTMFood (${escapeHtml(
        cfg.user
      )}). Se você não solicitou este código, ignore este e-mail.</p>
    </div>
  `;

  const mailOptions = {
    from: cfg.from,
    replyTo: cfg.user,
    to: params.to,
    subject,
    text,
    html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.info(
      `[SMTP OTP Sent] host=${cfg.host}:${cfg.port} user=${cfg.user} to=${params.to} accepted=${JSON.stringify(
        info.accepted
      )} rejected=${JSON.stringify(info.rejected)} response=${info.response}`
    );
    return {
      sent: true,
      smtpConfigured: true,
      smtpHost: cfg.host,
      smtpPort: cfg.port,
      smtpResponse: String(info.response || '250 OK'),
    };
  } catch (err) {
    const diag = formatSmtpDiagnosticError(err, cfg);
    console.error(
      `[SMTP OTP Error] host=${cfg.host}:${cfg.port} user=${cfg.user} code=${diag.errorCode} detail=${diag.errorMessage}`
    );

    const isAuthError =
      diag.errorCode.includes('EAUTH') || diag.errorCode.includes('535');

    if (cfg.port === 587 && !isAuthError) {
      try {
        const sslTransporter = createSmtpTransporter({ ...cfg, port: 465 });
        const info465 = await sslTransporter.sendMail(mailOptions);
        console.info(
          `[SMTP OTP Sent 465 Fallback] host=${cfg.host}:465 user=${cfg.user} to=${params.to} accepted=${JSON.stringify(
            info465.accepted
          )} response=${info465.response}`
        );
        return {
          sent: true,
          smtpConfigured: true,
          smtpHost: cfg.host,
          smtpPort: 465,
          smtpResponse: String(info465.response || '250 OK'),
        };
      } catch (sslErr) {
        const diag465 = formatSmtpDiagnosticError(sslErr, {
          ...cfg,
          port: 465,
        });
        console.error(
          `[SMTP OTP Error 465 Fallback] host=${cfg.host}:465 user=${cfg.user} code=${diag465.errorCode} detail=${diag465.errorMessage}`
        );
        return {
          sent: false,
          smtpConfigured: true,
          smtpHost: cfg.host,
          smtpPort: 465,
          errorCode: diag465.errorCode,
          errorMessage: diag465.errorMessage,
        };
      }
    }

    return {
      sent: false,
      smtpConfigured: true,
      smtpHost: cfg.host,
      smtpPort: cfg.port,
      errorCode: diag.errorCode,
      errorMessage: diag.errorMessage,
    };
  }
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
