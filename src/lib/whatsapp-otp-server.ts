import crypto from 'crypto';
import net from 'net';
import {
  generateSixDigitCode,
  hashOtpCode,
  verifyOtpCode,
} from './mailer.ts';

export const BTM_WHATSAPP_OFFICIAL_DISPLAY = '+55 28 99914-3389';
export const BTM_WHATSAPP_OFFICIAL_DIGITS = '5528999143389';

export type WhatsappOtpPortal = 'CLIENTE' | 'LOJA' | 'ENTREGADOR';
export type WhatsappOtpPurpose = 'SIGNUP' | 'ENTREGADOR_LOGIN';

const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutos
const OTP_RESEND_COOLDOWN_MS = 60 * 1000; // 60 segundos
const OTP_MAX_WRONG_ATTEMPTS = 3;
const VERIFIED_TOKEN_TTL_MS = 15 * 60 * 1000; // 15 minutos
const IP_WINDOW_MS = 15 * 60 * 1000;
const IP_MAX_SENDS = 15;
const PHONE_HOUR_WINDOW_MS = 60 * 60 * 1000;
const PHONE_MAX_SENDS_PER_HOUR = 6;
const DISPATCH_TIMEOUT_MS = 12_000;

interface WhatsappOtpEntry {
  phone: string;
  portal: WhatsappOtpPortal;
  purpose: WhatsappOtpPurpose;
  codeHash: string;
  createdAt: number;
  expiresAt: number;
  resendAvailableAt: number;
  wrongAttempts: number;
}

interface VerifiedWhatsappTokenEntry {
  phone: string;
  portal: WhatsappOtpPortal;
  purpose: WhatsappOtpPurpose;
  expiresAt: number;
}

const otpStore = new Map<string, WhatsappOtpEntry>();
const verifiedTokenStore = new Map<string, VerifiedWhatsappTokenEntry>();
const ipSendBuckets = new Map<string, number[]>();
const phoneSendBuckets = new Map<string, number[]>();

function cleanEnv(raw: string | undefined): string {
  return String(raw ?? '')
    .trim()
    .replace(/^['"]+|['"]+$/g, '')
    .trim();
}

function sha256Hex(raw: string): string {
  return crypto.createHash('sha256').update(raw).digest('hex');
}

function makeOtpKey(
  phone: string,
  portal: WhatsappOtpPortal,
  purpose: WhatsappOtpPurpose
): string {
  return `${portal}:${purpose}:${phone}`;
}

export function normalizeWhatsappPortal(
  raw: unknown
): WhatsappOtpPortal | null {
  const val = String(raw ?? '').trim().toUpperCase();
  if (val === 'CLIENTE' || val === 'LOJA' || val === 'ENTREGADOR') {
    return val;
  }
  return null;
}

export function normalizeWhatsappPurpose(
  raw: unknown
): WhatsappOtpPurpose | null {
  const val = String(raw ?? '').trim().toUpperCase();
  if (val === 'SIGNUP' || val === 'ENTREGADOR_LOGIN') {
    return val;
  }
  return null;
}

export function normalizeBrazilWhatsappPhone(raw: unknown): {
  valid: boolean;
  canonical: string;
  display: string;
  error?: string;
} {
  const digits = String(raw ?? '').replace(/\D/g, '');
  if (!digits) {
    return {
      valid: false,
      canonical: '',
      display: '',
      error: 'Informe o número do WhatsApp com DDD.',
    };
  }

  let canonical = digits;
  if (canonical.startsWith('0') && (canonical.length === 11 || canonical.length === 12)) {
    canonical = canonical.slice(1);
  }
  if (canonical.length === 10 || canonical.length === 11) {
    canonical = `55${canonical}`;
  }

  if (!canonical.startsWith('55') || (canonical.length !== 12 && canonical.length !== 13)) {
    return {
      valid: false,
      canonical: '',
      display: '',
      error: 'Número de WhatsApp inválido. Use DDD + número (ex.: (28) 99914-3389).',
    };
  }

  const localPart = canonical.slice(2);
  const ddd = Number(localPart.slice(0, 2));
  if (!Number.isFinite(ddd) || ddd < 11 || ddd > 99) {
    return {
      valid: false,
      canonical: '',
      display: '',
      error: 'DDD inválido. Informe um número de WhatsApp válido.',
    };
  }

  if (/^(\d)\1+$/.test(localPart)) {
    return {
      valid: false,
      canonical: '',
      display: '',
      error: 'Número de WhatsApp inválido.',
    };
  }

  const dddStr = localPart.slice(0, 2);
  const body = localPart.slice(2);
  const formattedBody =
    body.length === 9
      ? `${body.slice(0, 5)}-${body.slice(5)}`
      : `${body.slice(0, 4)}-${body.slice(4)}`;

  return {
    valid: true,
    canonical,
    display: `+55 (${dddStr}) ${formattedBody}`,
  };
}

function getWhatsappSenderNumber(): string {
  const configured = cleanEnv(process.env.WHATSAPP_SENDER_NUMBER).replace(/\D/g, '');
  return configured || BTM_WHATSAPP_OFFICIAL_DIGITS;
}

function isPrivateOrBlockedHostname(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/^\[|\]$/g, '');
  if (!host) return true;
  if (
    host === 'localhost' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host === '::' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host === 'metadata.google.internal'
  ) {
    return true;
  }

  const ipType = net.isIP(host);
  if (ipType === 4) {
    const parts = host.split('.').map((n) => Number(n));
    if (parts.length !== 4 || parts.some((p) => !Number.isFinite(p))) return true;
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
  } else if (ipType === 6) {
    const lower = host.toLowerCase();
    if (
      lower === '::1' ||
      lower === '::' ||
      lower.startsWith('fe80:') ||
      lower.startsWith('fc') ||
      lower.startsWith('fd') ||
      lower.startsWith('::ffff:127.') ||
      lower.startsWith('::ffff:10.') ||
      lower.startsWith('::ffff:169.254.') ||
      lower.startsWith('::ffff:192.168.')
    ) {
      return true;
    }
  }
  return false;
}

function getValidatedWebhookUrl(): string | null {
  const raw = cleanEnv(process.env.WHATSAPP_WEBHOOK_URL);
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return null;
    if (parsed.username || parsed.password) return null;
    if (isPrivateOrBlockedHostname(parsed.hostname)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function getWhatsappProviderStatus(): {
  configured: boolean;
  provider: 'META_CLOUD_API' | 'WEBHOOK' | 'NONE';
  senderDisplay: string;
} {
  const cloudToken = cleanEnv(process.env.WHATSAPP_CLOUD_ACCESS_TOKEN);
  const phoneNumberId = cleanEnv(process.env.WHATSAPP_PHONE_NUMBER_ID);
  if (cloudToken && phoneNumberId) {
    return {
      configured: true,
      provider: 'META_CLOUD_API',
      senderDisplay: BTM_WHATSAPP_OFFICIAL_DISPLAY,
    };
  }
  if (getValidatedWebhookUrl()) {
    return {
      configured: true,
      provider: 'WEBHOOK',
      senderDisplay: BTM_WHATSAPP_OFFICIAL_DISPLAY,
    };
  }
  return {
    configured: false,
    provider: 'NONE',
    senderDisplay: BTM_WHATSAPP_OFFICIAL_DISPLAY,
  };
}

function cleanupExpiredStores(now = Date.now()) {
  for (const [k, v] of otpStore.entries()) {
    if (now > v.expiresAt + 60_000) otpStore.delete(k);
  }
  for (const [k, v] of verifiedTokenStore.entries()) {
    if (now > v.expiresAt) verifiedTokenStore.delete(k);
  }
  for (const [ip, hits] of ipSendBuckets.entries()) {
    const recent = hits.filter((ts) => now - ts < IP_WINDOW_MS);
    if (recent.length === 0) ipSendBuckets.delete(ip);
    else ipSendBuckets.set(ip, recent);
  }
  for (const [phone, hits] of phoneSendBuckets.entries()) {
    const recent = hits.filter((ts) => now - ts < PHONE_HOUR_WINDOW_MS);
    if (recent.length === 0) phoneSendBuckets.delete(phone);
    else phoneSendBuckets.set(phone, recent);
  }
}

function checkRateLimit(bucket: Map<string, number[]>, key: string, windowMs: number, maxHits: number, now: number): boolean {
  const hits = (bucket.get(key) ?? []).filter((ts) => now - ts < windowMs);
  if (hits.length >= maxHits) {
    bucket.set(key, hits);
    return false;
  }
  hits.push(now);
  bucket.set(key, hits);
  return true;
}

function buildWhatsappOtpMessage(params: {
  code: string;
  portal: WhatsappOtpPortal;
  purpose: WhatsappOtpPurpose;
}): string {
  const appLabel =
    params.portal === 'LOJA'
      ? 'Loja BTM Food'
      : params.portal === 'ENTREGADOR'
      ? 'Entregador BTM Food'
      : 'Cliente BTM Food';

  if (params.purpose === 'ENTREGADOR_LOGIN') {
    return `BTM Food (${appLabel})\nSeu código de login é: ${params.code}\nVálido por 10 minutos. Após digitar o código, conclua o reconhecimento facial. Não compartilhe este código.`;
  }

  return `BTM Food (${appLabel})\nSeu código de confirmação de cadastro é: ${params.code}\nVálido por 10 minutos. Digite este código no app para criar sua conta. Não compartilhe com ninguém.`;
}

function redactToken(raw: string, token: string): string {
  const clean = String(raw || '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (token && token.length >= 4) {
    return clean.split(token).join('***').slice(0, 220);
  }
  return clean.slice(0, 220);
}

async function dispatchWhatsappMessage(params: {
  toPhone: string;
  code: string;
  portal: WhatsappOtpPortal;
  purpose: WhatsappOtpPurpose;
}): Promise<{
  sent: boolean;
  configured: boolean;
  provider: 'META_CLOUD_API' | 'WEBHOOK' | 'NONE';
  errorCode?: string;
  errorMessage?: string;
}> {
  const status = getWhatsappProviderStatus();
  const messageText = buildWhatsappOtpMessage(params);

  if (!status.configured) {
    return {
      sent: false,
      configured: false,
      provider: 'NONE',
      errorCode: 'WHATSAPP_NOT_CONFIGURED',
      errorMessage: `Envio automático pelo WhatsApp ${BTM_WHATSAPP_OFFICIAL_DISPLAY} ainda não configurado no servidor. Configure WHATSAPP_CLOUD_ACCESS_TOKEN e WHATSAPP_PHONE_NUMBER_ID (ou WHATSAPP_WEBHOOK_URL) nas Secrets do servidor.`,
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DISPATCH_TIMEOUT_MS);

  try {
    if (status.provider === 'META_CLOUD_API') {
      const accessToken = cleanEnv(process.env.WHATSAPP_CLOUD_ACCESS_TOKEN);
      const phoneNumberId = cleanEnv(process.env.WHATSAPP_PHONE_NUMBER_ID).replace(/[^0-9]/g, '');
      const apiVersion = cleanEnv(process.env.WHATSAPP_API_VERSION).replace(/[^a-zA-Z0-9._-]/g, '') || 'v21.0';
      const templateName = cleanEnv(process.env.WHATSAPP_TEMPLATE_NAME);
      const templateLang = cleanEnv(process.env.WHATSAPP_TEMPLATE_LANG) || 'pt_BR';

      if (!phoneNumberId) {
        return {
          sent: false,
          configured: false,
          provider: 'NONE',
          errorCode: 'WHATSAPP_INVALID_PHONE_ID',
          errorMessage: 'WHATSAPP_PHONE_NUMBER_ID inválido nas Secrets do servidor.',
        };
      }

      const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;
      const payload = templateName
        ? {
            messaging_product: 'whatsapp',
            to: params.toPhone,
            type: 'template',
            template: {
              name: templateName,
              language: { code: templateLang },
              components: [
                {
                  type: 'body',
                  parameters: [{ type: 'text', text: params.code }],
                },
              ],
            },
          }
        : {
            messaging_product: 'whatsapp',
            recipient_type: 'individual',
            to: params.toPhone,
            type: 'text',
            text: {
              preview_url: false,
              body: messageText,
            },
          };

      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        redirect: 'error',
        signal: controller.signal,
      });

      if (!resp.ok) {
        const errBody = await resp.text().catch(() => '');
        const safeErr = redactToken(errBody, accessToken);
        console.error(
          `[WhatsApp Cloud API Error] status=${resp.status} detail=${safeErr}`
        );
        return {
          sent: false,
          configured: true,
          provider: 'META_CLOUD_API',
          errorCode: `WHATSAPP_HTTP_${resp.status}`,
          errorMessage:
            'Não foi possível enviar o código pelo WhatsApp no momento. Verifique o número informado e tente novamente.',
        };
      }

      return {
        sent: true,
        configured: true,
        provider: 'META_CLOUD_API',
      };
    }

    const webhookUrl = getValidatedWebhookUrl();
    if (!webhookUrl) {
      return {
        sent: false,
        configured: false,
        provider: 'NONE',
        errorCode: 'WHATSAPP_WEBHOOK_INVALID',
        errorMessage: 'WHATSAPP_WEBHOOK_URL inválida nas Secrets do servidor.',
      };
    }

    const webhookToken = cleanEnv(process.env.WHATSAPP_WEBHOOK_TOKEN);
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (webhookToken) {
      headers.Authorization = `Bearer ${webhookToken}`;
      headers.apikey = webhookToken;
    }

    const resp = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        sender: getWhatsappSenderNumber(),
        senderDisplay: BTM_WHATSAPP_OFFICIAL_DISPLAY,
        to: params.toPhone,
        number: params.toPhone,
        phone: params.toPhone,
        text: messageText,
        message: messageText,
        code: params.code,
        portal: params.portal,
        purpose: params.purpose,
      }),
      redirect: 'error',
      signal: controller.signal,
    });

    if (!resp.ok) {
      const errBody = await resp.text().catch(() => '');
      const safeErr = redactToken(errBody, webhookToken);
      console.error(
        `[WhatsApp Webhook Error] status=${resp.status} detail=${safeErr}`
      );
      return {
        sent: false,
        configured: true,
        provider: 'WEBHOOK',
        errorCode: `WHATSAPP_HTTP_${resp.status}`,
        errorMessage:
          'Não foi possível enviar o código pelo WhatsApp no momento. Tente novamente em instantes.',
      };
    }

    return {
      sent: true,
      configured: true,
      provider: 'WEBHOOK',
    };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    console.error(
      `[WhatsApp Dispatch Exception] ${isAbort ? 'timeout' : err instanceof Error ? err.message : 'unknown'}`
    );
    return {
      sent: false,
      configured: true,
      provider: status.provider,
      errorCode: isAbort ? 'WHATSAPP_TIMEOUT' : 'WHATSAPP_NETWORK_ERROR',
      errorMessage: isAbort
        ? 'O servidor do WhatsApp demorou para responder. Tente novamente.'
        : 'Falha de conexão ao enviar o código pelo WhatsApp. Tente novamente.',
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function requestWhatsappOtp(params: {
  phone: string;
  portal: WhatsappOtpPortal;
  purpose: WhatsappOtpPurpose;
  clientIp?: string;
}): Promise<{
  ok: boolean;
  status: number;
  phoneDisplay?: string;
  senderDisplay: string;
  expiresInSeconds?: number;
  resendAfterSeconds?: number;
  configured?: boolean;
  errorCode?: string;
  message: string;
}> {
  const now = Date.now();
  cleanupExpiredStores(now);

  const normalized = normalizeBrazilWhatsappPhone(params.phone);
  if (!normalized.valid) {
    return {
      ok: false,
      status: 400,
      senderDisplay: BTM_WHATSAPP_OFFICIAL_DISPLAY,
      message: normalized.error || 'Número de WhatsApp inválido.',
    };
  }

  if (params.purpose === 'ENTREGADOR_LOGIN' && params.portal !== 'ENTREGADOR') {
    return {
      ok: false,
      status: 400,
      senderDisplay: BTM_WHATSAPP_OFFICIAL_DISPLAY,
      message: 'Finalidade de código inválida para este aplicativo.',
    };
  }

  const key = makeOtpKey(normalized.canonical, params.portal, params.purpose);
  const existing = otpStore.get(key);
  if (existing && now < existing.resendAvailableAt) {
    const waitSec = Math.max(1, Math.ceil((existing.resendAvailableAt - now) / 1000));
    return {
      ok: false,
      status: 429,
      senderDisplay: BTM_WHATSAPP_OFFICIAL_DISPLAY,
      resendAfterSeconds: waitSec,
      message: `Aguarde ${waitSec}s para reenviar o código no WhatsApp.`,
    };
  }

  const ipKey = String(params.clientIp || 'unknown').slice(0, 64);
  if (!checkRateLimit(ipSendBuckets, ipKey, IP_WINDOW_MS, IP_MAX_SENDS, now)) {
    return {
      ok: false,
      status: 429,
      senderDisplay: BTM_WHATSAPP_OFFICIAL_DISPLAY,
      message: 'Muitas solicitações de código. Aguarde alguns minutos e tente novamente.',
    };
  }

  if (
    !checkRateLimit(
      phoneSendBuckets,
      normalized.canonical,
      PHONE_HOUR_WINDOW_MS,
      PHONE_MAX_SENDS_PER_HOUR,
      now
    )
  ) {
    return {
      ok: false,
      status: 429,
      senderDisplay: BTM_WHATSAPP_OFFICIAL_DISPLAY,
      message: 'Limite de códigos para este WhatsApp atingido. Aguarde um pouco antes de pedir outro.',
    };
  }

  const code = generateSixDigitCode();
  const dispatch = await dispatchWhatsappMessage({
    toPhone: normalized.canonical,
    code,
    portal: params.portal,
    purpose: params.purpose,
  });

  if (!dispatch.sent) {
    return {
      ok: false,
      status: dispatch.configured ? 502 : 503,
      senderDisplay: BTM_WHATSAPP_OFFICIAL_DISPLAY,
      configured: dispatch.configured,
      errorCode: dispatch.errorCode,
      message:
        dispatch.errorMessage ||
        'Não foi possível enviar o código no WhatsApp agora.',
    };
  }

  otpStore.set(key, {
    phone: normalized.canonical,
    portal: params.portal,
    purpose: params.purpose,
    codeHash: hashOtpCode(code),
    createdAt: now,
    expiresAt: now + OTP_TTL_MS,
    resendAvailableAt: now + OTP_RESEND_COOLDOWN_MS,
    wrongAttempts: 0,
  });

  return {
    ok: true,
    status: 200,
    phoneDisplay: normalized.display,
    senderDisplay: BTM_WHATSAPP_OFFICIAL_DISPLAY,
    expiresInSeconds: Math.round(OTP_TTL_MS / 1000),
    resendAfterSeconds: Math.round(OTP_RESEND_COOLDOWN_MS / 1000),
    configured: true,
    message: `Código de 6 dígitos enviado para ${normalized.display} pelo WhatsApp oficial BTM Food (${BTM_WHATSAPP_OFFICIAL_DISPLAY}).`,
  };
}

export function verifyWhatsappOtp(params: {
  phone: string;
  portal: WhatsappOtpPortal;
  purpose: WhatsappOtpPurpose;
  code: string;
}): {
  ok: boolean;
  status: number;
  verified: boolean;
  verificationToken?: string;
  phoneCanonical?: string;
  phoneDisplay?: string;
  message: string;
} {
  const now = Date.now();
  cleanupExpiredStores(now);

  const normalized = normalizeBrazilWhatsappPhone(params.phone);
  if (!normalized.valid) {
    return {
      ok: false,
      status: 400,
      verified: false,
      message: normalized.error || 'Número de WhatsApp inválido.',
    };
  }

  const cleanCode = String(params.code ?? '').replace(/\D/g, '');
  if (cleanCode.length !== 6) {
    return {
      ok: false,
      status: 400,
      verified: false,
      message: 'Digite os 6 dígitos do código enviado no WhatsApp.',
    };
  }

  const key = makeOtpKey(normalized.canonical, params.portal, params.purpose);
  const entry = otpStore.get(key);
  if (!entry) {
    return {
      ok: false,
      status: 400,
      verified: false,
      message: 'Nenhum código ativo encontrado. Solicite um novo código no WhatsApp.',
    };
  }

  if (now > entry.expiresAt) {
    otpStore.delete(key);
    return {
      ok: false,
      status: 400,
      verified: false,
      message: 'Código expirado. Peça um novo código no WhatsApp.',
    };
  }

  const matched = verifyOtpCode(cleanCode, entry.codeHash);
  if (!matched) {
    entry.wrongAttempts += 1;
    if (entry.wrongAttempts >= OTP_MAX_WRONG_ATTEMPTS) {
      otpStore.delete(key);
      return {
        ok: false,
        status: 400,
        verified: false,
        message: 'Código incorreto 3 vezes. Solicite um novo código no WhatsApp.',
      };
    }
    const remaining = OTP_MAX_WRONG_ATTEMPTS - entry.wrongAttempts;
    return {
      ok: false,
      status: 400,
      verified: false,
      message: `Código incorreto. Você ainda tem ${remaining} tentativa${remaining === 1 ? '' : 's'}.`,
    };
  }

  otpStore.delete(key);
  const rawToken = crypto.randomBytes(24).toString('hex');
  verifiedTokenStore.set(sha256Hex(rawToken), {
    phone: normalized.canonical,
    portal: params.portal,
    purpose: params.purpose,
    expiresAt: now + VERIFIED_TOKEN_TTL_MS,
  });

  return {
    ok: true,
    status: 200,
    verified: true,
    verificationToken: rawToken,
    phoneCanonical: normalized.canonical,
    phoneDisplay: normalized.display,
    message: 'WhatsApp confirmado com sucesso!',
  };
}

export function consumeWhatsappVerifiedToken(params: {
  phone: string;
  portal: WhatsappOtpPortal;
  purpose: WhatsappOtpPurpose;
  verificationToken: string;
}): {
  ok: boolean;
  message: string;
} {
  const now = Date.now();
  cleanupExpiredStores(now);

  const normalized = normalizeBrazilWhatsappPhone(params.phone);
  if (!normalized.valid) {
    return {
      ok: false,
      message: normalized.error || 'Número de WhatsApp inválido.',
    };
  }

  const rawToken = String(params.verificationToken ?? '').trim();
  if (!rawToken || rawToken.length < 32) {
    return {
      ok: false,
      message: 'Confirme o código de 6 dígitos enviado no seu WhatsApp para continuar.',
    };
  }

  const hash = sha256Hex(rawToken);
  const entry = verifiedTokenStore.get(hash);
  if (!entry) {
    return {
      ok: false,
      message: 'Confirmação do WhatsApp expirada ou já utilizada. Peça um novo código.',
    };
  }

  if (now > entry.expiresAt) {
    verifiedTokenStore.delete(hash);
    return {
      ok: false,
      message: 'Confirmação do WhatsApp expirada. Solicite um novo código.',
    };
  }

  if (
    entry.phone !== normalized.canonical ||
    entry.portal !== params.portal ||
    entry.purpose !== params.purpose
  ) {
    return {
      ok: false,
      message: 'O número do WhatsApp foi alterado. Confirme o código novamente para este número.',
    };
  }

  verifiedTokenStore.delete(hash);
  return { ok: true, message: 'Confirmação do WhatsApp validada.' };
}
