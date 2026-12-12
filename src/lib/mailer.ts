import crypto from 'crypto';
import nodemailer from 'nodemailer';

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

function getSmtpConfig() {
  // Remove espaços internos comuns em senhas de aplicativo do Gmail (ex.: "xxxx xxxx xxxx xxxx")
  const pass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');
  const host = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || '587') || 587;
  const user = process.env.SMTP_USER?.trim() || DEFAULT_SENDER_EMAIL;
  const from = process.env.SMTP_FROM?.trim() || `BTMFood <${user}>`;
  return { host, port, user, pass, from };
}

export function isSmtpConfigured(): boolean {
  const cfg = getSmtpConfig();
  return Boolean(cfg.host && cfg.user && cfg.pass);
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

  const { host, port, user, pass, from } = getSmtpConfig();

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user, pass },
  });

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
    console.error('Failed to send verification email via SMTP:', err);
    return { sent: false, smtpConfigured: true };
  }
}

export async function sendClienteEmailOtpCode(params: {
  to: string;
  code: string;
  purpose: 'SIGNUP' | 'PASSWORD_RESET' | 'ENTREGADOR_LOGIN';
  portalLabel?: string;
}): Promise<{ sent: boolean; smtpConfigured: boolean }> {
  const configured = isSmtpConfigured();
  if (!configured) {
    return { sent: false, smtpConfigured: false };
  }

  const { host, port, user, pass, from } = getSmtpConfig();
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user, pass },
  });

  const cleanCode = String(params.code ?? '').replace(/\D/g, '').slice(0, 6);
  const safeCode = escapeHtml(cleanCode);
  const cleanPortalLabel = String(params.portalLabel ?? '').trim();
  const portalSuffix = cleanPortalLabel ? ` (${cleanPortalLabel})` : '';
  const subject =
    params.purpose === 'ENTREGADOR_LOGIN'
      ? `Seu código de acesso BTM Food Entregador é ${cleanCode}`
      : `Seu código BTM Food é ${cleanCode}`;
  const text =
    params.purpose === 'ENTREGADOR_LOGIN'
      ? `Seu código de verificação para entrar no App Entregador BTM Food é: ${cleanCode}. Vale por 10 minutos. Não compartilhe com ninguém.`
      : `Seu código do BTM Food${portalSuffix} é: ${cleanCode}. Vale por 10 minutos. Não compartilhe com ninguém.`;
  const subtitle =
    params.purpose === 'PASSWORD_RESET'
      ? 'Use o código de 6 dígitos abaixo para recuperar a senha da sua conta no BTM Food:'
      : params.purpose === 'ENTREGADOR_LOGIN'
      ? 'Use o código de 6 dígitos abaixo para confirmar seu login no App Entregador BTM Food:'
      : `Use o código de 6 dígitos abaixo para confirmar seu e-mail e finalizar seu cadastro no BTM Food${portalSuffix}:`;

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:24px;border:1px solid #FFD6BA;border-radius:16px;background:#FFFFFF;">
      <h2 style="color:#FF6A00;margin:0 0 10px;">Seu código BTM Food é ${safeCode}</h2>
      <p style="color:#333333;font-size:14px;line-height:1.5;margin:0 0 16px;">${escapeHtml(
        subtitle
      )}</p>
      <div style="background:#FFF0E6;border:2px solid #FF6A00;border-radius:14px;padding:18px;text-align:center;margin:16px 0;">
        <span style="font-size:32px;font-weight:800;letter-spacing:8px;color:#FF6A00;font-family:monospace;">${safeCode}</span>
      </div>
      <p style="color:#333333;font-size:13px;line-height:1.5;margin:14px 0 0;">
        Seu código do BTM Food é: <strong>${safeCode}</strong>. Vale por 10 minutos. Não compartilhe com ninguém.
      </p>
      <p style="color:#6B7280;font-size:11px;margin-top:16px;">Enviado por BTM Food (${DEFAULT_SENDER_EMAIL}). Se você não solicitou este código, ignore este e-mail.</p>
    </div>
  `;

  const mailOptions = {
    from,
    replyTo: user,
    to: params.to,
    subject,
    text,
    html,
  };

  try {
    await transporter.sendMail(mailOptions);
    return { sent: true, smtpConfigured: true };
  } catch (err) {
    if (port === 587) {
      try {
        const sslTransporter = nodemailer.createTransport({
          host,
          port: 465,
          secure: true,
          auth: { user, pass },
        });
        await sslTransporter.sendMail(mailOptions);
        return { sent: true, smtpConfigured: true };
      } catch (sslErr) {
        console.error(
          'Failed to send OTP email via SMTP (587 & 465 fallback):',
          sslErr
        );
        return { sent: false, smtpConfigured: true };
      }
    }
    console.error('Failed to send Cliente OTP email via SMTP:', err);
    return { sent: false, smtpConfigured: true };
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
