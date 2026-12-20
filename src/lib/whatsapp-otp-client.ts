export const BTM_WHATSAPP_OFFICIAL_DISPLAY = '+55 28 99914-3389';

export type WhatsappOtpPortal = 'CLIENTE' | 'LOJA' | 'ENTREGADOR';
export type WhatsappOtpPurpose = 'SIGNUP' | 'ENTREGADOR_LOGIN';

export interface WhatsappOtpSendResponse {
  ok: boolean;
  phoneDisplay?: string;
  senderDisplay?: string;
  expiresInSeconds?: number;
  resendAfterSeconds?: number;
  configured?: boolean;
  errorCode?: string;
  message?: string;
  error?: string;
}

export interface WhatsappOtpVerifyResponse {
  ok: boolean;
  verified: boolean;
  verificationToken?: string;
  phoneCanonical?: string;
  phoneDisplay?: string;
  message?: string;
  error?: string;
}

export interface WhatsappOtpConsumeResponse {
  ok: boolean;
  message?: string;
  error?: string;
}

export function normalizeWhatsappDigitsKey(raw: string): string {
  const digits = String(raw ?? '').replace(/\D/g, '');
  if (!digits) return '';
  let d = digits;
  if (d.startsWith('0') && (d.length === 11 || d.length === 12)) {
    d = d.slice(1);
  }
  if (d.length === 10 || d.length === 11) {
    return `55${d}`;
  }
  return d;
}

export function formatBrazilianWhatsappFull(raw: string): string {
  const trimmed = String(raw ?? '').trim();
  if (!trimmed) return '';
  let digits = trimmed.replace(/\D/g, '');
  if (!digits) return trimmed;
  if (digits.startsWith('55') && (digits.length === 12 || digits.length === 13)) {
    digits = digits.slice(2);
  }
  if (digits.startsWith('0') && (digits.length === 11 || digits.length === 12)) {
    digits = digits.slice(1);
  }
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return trimmed;
}

export async function sendWhatsappOtpCode(params: {
  phone: string;
  portal: WhatsappOtpPortal;
  purpose: WhatsappOtpPurpose;
}): Promise<WhatsappOtpSendResponse> {
  const res = await fetch('/api/whatsapp-otp/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify(params),
  });
  const payload = (await res.json().catch(() => ({}))) as WhatsappOtpSendResponse;
  return {
    ...payload,
    ok: Boolean(res.ok && payload.ok),
    message:
      payload.message ||
      payload.error ||
      (res.ok
        ? 'Código enviado no WhatsApp.'
        : 'Não foi possível enviar o código no WhatsApp.'),
  };
}

export async function verifyWhatsappOtpCode(params: {
  phone: string;
  portal: WhatsappOtpPortal;
  purpose: WhatsappOtpPurpose;
  code: string;
}): Promise<WhatsappOtpVerifyResponse> {
  const res = await fetch('/api/whatsapp-otp/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify(params),
  });
  const payload = (await res.json().catch(() => ({}))) as WhatsappOtpVerifyResponse;
  return {
    ...payload,
    ok: Boolean(res.ok && payload.ok),
    verified: Boolean(res.ok && payload.verified),
    message:
      payload.message ||
      payload.error ||
      (res.ok
        ? 'WhatsApp confirmado com sucesso!'
        : 'Código inválido ou expirado.'),
  };
}

export async function consumeWhatsappOtpToken(params: {
  phone: string;
  portal: WhatsappOtpPortal;
  purpose: WhatsappOtpPurpose;
  verificationToken: string;
}): Promise<WhatsappOtpConsumeResponse> {
  const res = await fetch('/api/whatsapp-otp/consume', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify(params),
  });
  const payload = (await res.json().catch(() => ({}))) as WhatsappOtpConsumeResponse;
  return {
    ...payload,
    ok: Boolean(res.ok && payload.ok),
    message:
      payload.message ||
      payload.error ||
      (res.ok
        ? 'Confirmação do WhatsApp validada.'
        : 'Confirme o código de 6 dígitos enviado no WhatsApp para continuar.'),
  };
}
