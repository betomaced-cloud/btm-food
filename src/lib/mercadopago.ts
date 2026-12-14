import crypto from 'crypto';

const MP_API_BASE = 'https://api.mercadopago.com';
const MP_PAYMENT_ID_REGEX = /^\d{1,30}$/;

export interface MercadoPagoPixCreateInput {
  accessToken: string;
  amount: number;
  description: string;
  externalReference: string;
  payerEmail: string;
  payerFirstName?: string;
  payerLastName?: string;
  payerCpf?: string;
  notificationUrl?: string;
}

export interface MercadoPagoPixCreateResult {
  mpPaymentId: string;
  status: string;
  statusDetail: string;
  qrCode: string;
  qrCodeBase64: string;
  ticketUrl: string;
  dateOfExpiration: string | null;
}

export interface MercadoPagoPaymentStatusResult {
  mpPaymentId: string;
  status: string;
  statusDetail: string;
  externalReference: string;
  transactionAmount: number;
  dateApproved: string | null;
}

export function maskMercadoPagoToken(token: string | null | undefined): string {
  const clean = String(token ?? '').trim();
  if (!clean) return '';
  if (clean.length <= 12) return '••••••••';
  const prefix = clean.startsWith('APP_USR-')
    ? 'APP_USR-'
    : clean.startsWith('TEST-')
    ? 'TEST-'
    : clean.slice(0, 4);
  const suffix = clean.slice(-4);
  return `${prefix}••••••••••••${suffix}`;
}

export function isValidMercadoPagoPaymentId(id: string | number | null | undefined): boolean {
  return MP_PAYMENT_ID_REGEX.test(String(id ?? '').trim());
}

function isSafeHttpsUrl(raw: string | undefined): boolean {
  if (!raw) return false;
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:') return false;
    const host = u.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function extractMpErrorMessage(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== 'object') return fallback;
  const rec = payload as Record<string, unknown>;
  const cause = Array.isArray(rec.cause) ? rec.cause : [];
  const firstCause = cause[0] as Record<string, unknown> | undefined;
  const causeDesc =
    typeof firstCause?.description === 'string' ? firstCause.description.trim() : '';
  const msg = typeof rec.message === 'string' ? rec.message.trim() : '';
  if (causeDesc && msg && causeDesc !== msg) return `${msg} (${causeDesc})`;
  return causeDesc || msg || fallback;
}

export async function createMercadoPagoPixPayment(
  input: MercadoPagoPixCreateInput
): Promise<MercadoPagoPixCreateResult> {
  const token = String(input.accessToken || '').trim();
  if (!token) {
    throw new Error('Access Token do Mercado Pago não configurado.');
  }

  const amount = Math.round(Number(input.amount) * 100) / 100;
  if (!Number.isFinite(amount) || amount < 0.01) {
    throw new Error('Valor inválido para pagamento PIX no Mercado Pago (mínimo R$ 0,01).');
  }

  const cpfDigits = String(input.payerCpf ?? '').replace(/\D/g, '');
  const payer: Record<string, unknown> = {
    email: input.payerEmail,
  };
  if (input.payerFirstName?.trim()) {
    payer.first_name = input.payerFirstName.trim().slice(0, 60);
  }
  if (input.payerLastName?.trim()) {
    payer.last_name = input.payerLastName.trim().slice(0, 60);
  }
  if (cpfDigits.length === 11) {
    payer.identification = {
      type: 'CPF',
      number: cpfDigits,
    };
  }

  const expirationDate = new Date(Date.now() + 30 * 60 * 1000).toISOString();

  const body: Record<string, unknown> = {
    transaction_amount: amount,
    description: input.description.slice(0, 120),
    payment_method_id: 'pix',
    external_reference: input.externalReference,
    date_of_expiration: expirationDate,
    payer,
  };

  if (isSafeHttpsUrl(input.notificationUrl)) {
    body.notification_url = input.notificationUrl;
  }

  const response = await fetch(`${MP_API_BASE}/v1/payments`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'X-Idempotency-Key': crypto.randomUUID(),
    },
    body: JSON.stringify(body),
  });

  const data = (await response.json().catch(() => null)) as Record<string, unknown> | null;

  if (!response.ok || !data) {
    const rawMsg = extractMpErrorMessage(
      data,
      `Mercado Pago retornou erro HTTP ${response.status}.`
    );
    if (response.status === 401 || response.status === 403) {
      throw new Error(
        `Access Token do Mercado Pago inválido ou sem permissão (${rawMsg}). Confira o token no painel ADM > Configurações.`
      );
    }
    throw new Error(`Erro ao gerar PIX no Mercado Pago: ${rawMsg}`);
  }

  const mpId = String(data.id ?? '').trim();
  if (!isValidMercadoPagoPaymentId(mpId)) {
    throw new Error('Mercado Pago não retornou um ID de pagamento válido.');
  }

  const poi = (data.point_of_interaction ?? {}) as Record<string, unknown>;
  const txData = (poi.transaction_data ?? {}) as Record<string, unknown>;
  const qrCode = typeof txData.qr_code === 'string' ? txData.qr_code.trim() : '';
  const qrCodeBase64 =
    typeof txData.qr_code_base64 === 'string' ? txData.qr_code_base64.trim() : '';
  const ticketUrl =
    typeof txData.ticket_url === 'string' && isSafeHttpsUrl(txData.ticket_url)
      ? txData.ticket_url.trim()
      : '';

  if (!qrCode && !qrCodeBase64) {
    throw new Error(
      'O Mercado Pago não retornou o QR Code PIX. Verifique se a chave PIX está habilitada na sua conta Mercado Pago.'
    );
  }

  return {
    mpPaymentId: mpId,
    status: String(data.status ?? 'pending'),
    statusDetail: String(data.status_detail ?? ''),
    qrCode,
    qrCodeBase64,
    ticketUrl,
    dateOfExpiration:
      typeof data.date_of_expiration === 'string' ? data.date_of_expiration : null,
  };
}

export interface MercadoPagoCardCreateInput {
  accessToken: string;
  amount: number;
  description: string;
  externalReference: string;
  cardToken: string;
  paymentMethodId: string;
  issuerId?: string;
  installments?: number;
  payerEmail: string;
  payerFirstName?: string;
  payerLastName?: string;
  payerCpf?: string;
  notificationUrl?: string;
}

export interface MercadoPagoCardCreateResult {
  mpPaymentId: string;
  status: string;
  statusDetail: string;
  paymentMethodId: string;
  cardLast4: string;
  installments: number;
  approved: boolean;
  rejected: boolean;
  rejectionMessage: string;
}

export function translateMercadoPagoRejection(statusDetail: string | null | undefined): string {
  const code = String(statusDetail ?? '').trim().toLowerCase();
  switch (code) {
    case 'cc_rejected_insufficient_amount':
      return 'Pagamento recusado: saldo ou limite insuficiente no cartão.';
    case 'cc_rejected_bad_filled_security_code':
      return 'Pagamento recusado: código de segurança (CVV) inválido.';
    case 'cc_rejected_bad_filled_date':
      return 'Pagamento recusado: data de validade do cartão inválida.';
    case 'cc_rejected_bad_filled_card_number':
      return 'Pagamento recusado: número do cartão inválido.';
    case 'cc_rejected_bad_filled_other':
      return 'Pagamento recusado: verifique os dados preenchidos do cartão.';
    case 'cc_rejected_call_for_authorize':
      return 'Pagamento recusado: autorize a compra junto ao banco do cartão e tente novamente.';
    case 'cc_rejected_card_disabled':
      return 'Pagamento recusado: cartão desabilitado para compras online.';
    case 'cc_rejected_duplicated_payment':
      return 'Pagamento recusado: pagamento duplicado recente. Aguarde ou use outro cartão.';
    case 'cc_rejected_high_risk':
      return 'Pagamento recusado por segurança pelo Mercado Pago. Tente outro cartão ou PIX.';
    case 'cc_rejected_max_attempts':
      return 'Pagamento recusado: limite de tentativas excedido. Tente outro cartão ou PIX.';
    case 'cc_rejected_blacklist':
      return 'Pagamento recusado pelo emissor do cartão. Tente outro cartão ou PIX.';
    case 'cc_rejected_invalid_installments':
      return 'Pagamento recusado: número de parcelas não permitido para este cartão.';
    default:
      return 'Pagamento recusado pela operadora do cartão. Verifique os dados ou tente outro método.';
  }
}

export async function createMercadoPagoCardPayment(
  input: MercadoPagoCardCreateInput
): Promise<MercadoPagoCardCreateResult> {
  const token = String(input.accessToken || '').trim();
  if (!token) {
    throw new Error('Access Token do Mercado Pago não configurado.');
  }

  const cardToken = String(input.cardToken || '').trim();
  if (!cardToken || cardToken.length < 16) {
    throw new Error('Token do cartão inválido. Preencha os dados do cartão novamente.');
  }

  const paymentMethodId = String(input.paymentMethodId || '').trim().toLowerCase();
  if (!/^[a-z0-9_]{2,32}$/.test(paymentMethodId)) {
    throw new Error('Bandeira do cartão não identificada pelo Mercado Pago.');
  }

  const amount = Math.round(Number(input.amount) * 100) / 100;
  if (!Number.isFinite(amount) || amount < 0.5) {
    throw new Error('Valor inválido para pagamento com cartão no Mercado Pago (mínimo R$ 0,50).');
  }

  const installments = Math.max(1, Math.min(12, Math.floor(Number(input.installments) || 1)));
  const cpfDigits = String(input.payerCpf ?? '').replace(/\D/g, '');
  const payer: Record<string, unknown> = {
    email: input.payerEmail,
  };
  if (input.payerFirstName?.trim()) {
    payer.first_name = input.payerFirstName.trim().slice(0, 60);
  }
  if (input.payerLastName?.trim()) {
    payer.last_name = input.payerLastName.trim().slice(0, 60);
  }
  if (cpfDigits.length === 11) {
    payer.identification = {
      type: 'CPF',
      number: cpfDigits,
    };
  }

  const body: Record<string, unknown> = {
    transaction_amount: amount,
    token: cardToken,
    description: input.description.slice(0, 120),
    installments,
    payment_method_id: paymentMethodId,
    external_reference: input.externalReference,
    payer,
  };

  const cleanIssuer = String(input.issuerId ?? '').trim();
  if (/^\d{1,12}$/.test(cleanIssuer)) {
    body.issuer_id = Number(cleanIssuer);
  }

  if (isSafeHttpsUrl(input.notificationUrl)) {
    body.notification_url = input.notificationUrl;
  }

  const response = await fetch(`${MP_API_BASE}/v1/payments`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'X-Idempotency-Key': crypto.randomUUID(),
    },
    body: JSON.stringify(body),
  });

  const data = (await response.json().catch(() => null)) as Record<string, unknown> | null;

  if (!response.ok || !data) {
    const rawMsg = extractMpErrorMessage(
      data,
      `Mercado Pago retornou erro HTTP ${response.status}.`
    );
    if (response.status === 401 || response.status === 403) {
      throw new Error(
        `Access Token do Mercado Pago inválido ou sem permissão (${rawMsg}). Confira o token no painel ADM > Configurações.`
      );
    }
    throw new Error(`Pagamento recusado no Mercado Pago: ${rawMsg}`);
  }

  const mpId = String(data.id ?? '').trim();
  if (!isValidMercadoPagoPaymentId(mpId)) {
    throw new Error('Mercado Pago não retornou um ID de pagamento válido.');
  }

  const status = String(data.status ?? 'rejected').toLowerCase();
  const statusDetail = String(data.status_detail ?? '');
  const cardObj = (data.card ?? {}) as Record<string, unknown>;
  const cardLast4 =
    typeof cardObj.last_four_digits === 'string' ? cardObj.last_four_digits.trim() : '';
  const approved = status === 'approved';
  const rejected = status === 'rejected' || status === 'cancelled';

  return {
    mpPaymentId: mpId,
    status,
    statusDetail,
    paymentMethodId: String(data.payment_method_id ?? paymentMethodId),
    cardLast4,
    installments: Number(data.installments ?? installments) || installments,
    approved,
    rejected,
    rejectionMessage: rejected ? translateMercadoPagoRejection(statusDetail) : '',
  };
}

export async function getMercadoPagoPayment(input: {
  accessToken: string;
  mpPaymentId: string;
}): Promise<MercadoPagoPaymentStatusResult> {
  const token = String(input.accessToken || '').trim();
  const mpPaymentId = String(input.mpPaymentId || '').trim();
  if (!token) {
    throw new Error('Access Token do Mercado Pago não configurado.');
  }
  if (!isValidMercadoPagoPaymentId(mpPaymentId)) {
    throw new Error('ID de pagamento do Mercado Pago inválido.');
  }

  const response = await fetch(`${MP_API_BASE}/v1/payments/${mpPaymentId}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  const data = (await response.json().catch(() => null)) as Record<string, unknown> | null;
  if (!response.ok || !data) {
    const rawMsg = extractMpErrorMessage(
      data,
      `Falha ao consultar pagamento no Mercado Pago (HTTP ${response.status}).`
    );
    throw new Error(rawMsg);
  }

  return {
    mpPaymentId: String(data.id ?? mpPaymentId),
    status: String(data.status ?? 'pending').toLowerCase(),
    statusDetail: String(data.status_detail ?? ''),
    externalReference: String(data.external_reference ?? ''),
    transactionAmount: Number(data.transaction_amount ?? 0),
    dateApproved: typeof data.date_approved === 'string' ? data.date_approved : null,
  };
}
