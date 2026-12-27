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
  receiverName: string;
  dateOfExpiration: string | null;
}

export interface MercadoPagoPaymentStatusResult {
  mpPaymentId: string;
  status: string;
  statusDetail: string;
  externalReference: string;
  transactionAmount: number;
  transactionAmountRefunded: number;
  isRefunded: boolean;
  refundId: string;
  refundDate: string | null;
  dateApproved: string | null;
  paymentTypeId: string;
  paymentMethodId: string;
}

/**
 * Converte payment_type_id / payment_method_id oficiais do Mercado Pago para o
 * método gravado no pedido ('PIX' ou 'CARTAO'), nunca dependendo de valor padrão de tela.
 */
export function resolveFormaPagamentoFromMercadoPago(
  paymentTypeId?: string | null,
  paymentMethodId?: string | null
): 'PIX' | 'CARTAO' | null {
  const method = String(paymentMethodId ?? '').trim().toLowerCase();
  const type = String(paymentTypeId ?? '').trim().toLowerCase();
  if (method === 'pix' || type === 'bank_transfer') {
    return 'PIX';
  }
  if (
    type === 'credit_card' ||
    type === 'debit_card' ||
    type === 'prepaid_card'
  ) {
    return 'CARTAO';
  }
  if (
    method &&
    /^(visa|master|amex|elo|hipercard|debvisa|debmaster|debelo|cabal|diners|naranja|tarshop)/.test(
      method
    )
  ) {
    return 'CARTAO';
  }
  return null;
}

export interface ParsedPixEmvDetails {
  validFormat: boolean;
  hasBcbPixGui: boolean;
  crcValid: boolean;
  merchantName: string;
  merchantCity: string;
  amount: string;
  pixLocationOrKey: string;
}

function computeEmvCrc16Ccitt(payloadWithoutCrc: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payloadWithoutCrc.length; i += 1) {
    crc ^= payloadWithoutCrc.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit += 1) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function parseEmvTlvMap(raw: string): Record<string, string> {
  const result: Record<string, string> = {};
  let idx = 0;
  while (idx + 4 <= raw.length) {
    const tag = raw.slice(idx, idx + 2);
    const lenStr = raw.slice(idx + 2, idx + 4);
    const len = Number.parseInt(lenStr, 10);
    if (!Number.isInteger(len) || len < 0 || idx + 4 + len > raw.length) {
      break;
    }
    result[tag] = raw.slice(idx + 4, idx + 4 + len);
    idx += 4 + len;
  }
  return result;
}

export function parsePixEmvDetails(qrCode: string | null | undefined): ParsedPixEmvDetails {
  const clean = String(qrCode ?? '').trim();
  if (!clean.startsWith('000201') || clean.length < 32) {
    return {
      validFormat: false,
      hasBcbPixGui: false,
      crcValid: false,
      merchantName: '',
      merchantCity: '',
      amount: '',
      pixLocationOrKey: '',
    };
  }
  const top = parseEmvTlvMap(clean);
  const tag26 = top['26'] ? parseEmvTlvMap(top['26']) : {};
  const gui = String(tag26['00'] ?? '').toLowerCase();
  const hasBcbPixGui = gui === 'br.gov.bcb.pix';
  const pixLocationOrKey = String(tag26['25'] || tag26['01'] || '').trim();

  const crcTagIdx = clean.lastIndexOf('6304');
  let crcValid = false;
  if (crcTagIdx >= 0 && crcTagIdx + 8 === clean.length) {
    const providedCrc = clean.slice(crcTagIdx + 4).toUpperCase();
    const expectedCrc = computeEmvCrc16Ccitt(clean.slice(0, crcTagIdx + 4));
    crcValid = providedCrc === expectedCrc;
  }

  return {
    validFormat: Boolean(top['00'] === '01' && top['59'] && hasBcbPixGui && crcValid),
    hasBcbPixGui,
    crcValid,
    merchantName: String(top['59'] ?? '').trim(),
    merchantCity: String(top['60'] ?? '').trim(),
    amount: String(top['54'] ?? '').trim(),
    pixLocationOrKey,
  };
}

export function maskMercadoPagoToken(token: string | null | undefined): string {
  const clean = String(token ?? '').trim();
  if (!clean) return '';
  if (clean.length <= 12) return '••••••••';
  const suffix = clean.slice(-4);
  if (clean.startsWith('APP_USR-') && clean.length > 18) {
    return `${clean.slice(0, 12)}••••${suffix}`;
  }
  if (clean.startsWith('TEST-') && clean.length > 15) {
    return `${clean.slice(0, 9)}••••${suffix}`;
  }
  return `${clean.slice(0, 8)}••••${suffix}`;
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
  const causeCode = firstCause?.code !== undefined ? String(firstCause.code) : '';
  const msg = typeof rec.message === 'string' ? rec.message.trim() : '';
  const combined =
    causeDesc && msg && causeDesc !== msg
      ? `${msg} (${causeDesc})`
      : causeDesc || msg || fallback;
  return causeCode ? `[${causeCode}] ${combined}` : combined;
}

export function translateMercadoPagoApiError(statusCode: number, payload: unknown): string {
  const rawMsg = extractMpErrorMessage(
    payload,
    `Mercado Pago retornou erro HTTP ${statusCode}.`
  );
  const low = rawMsg.toLowerCase();

  if (
    statusCode === 401 ||
    statusCode === 403 ||
    low.includes('unauthorized') ||
    low.includes('invalid_token') ||
    low.includes('invalid access token') ||
    low.includes('bad_credentials')
  ) {
    return `Access Token do Mercado Pago inválido, expirado ou sem permissão (${rawMsg}). Cole o token correto em ADM > Configurações > Mercado Pago e salve novamente.`;
  }

  if (
    low.includes('financial identity') ||
    low.includes('collector user without key') ||
    low.includes('without key enabled for qr') ||
    low.includes('pix') && (low.includes('key') || low.includes('chave') || low.includes('disabled') || low.includes('not allowed'))
  ) {
    return `O Mercado Pago recusou o PIX porque a conta recebedora não tem chave PIX ativa cadastrada no Mercado Pago (${rawMsg}). Ative uma chave PIX na sua conta do Mercado Pago e tente novamente.`;
  }

  if (
    low.includes('cannot pay to yourself') ||
    low.includes('same_user') ||
    low.includes('payer') && low.includes('collector')
  ) {
    return `O Mercado Pago não permite gerar PIX quando o e-mail do pagador é igual ao da conta Mercado Pago recebedora (${rawMsg}).`;
  }

  if (low.includes('payer.email') || (low.includes('email') && low.includes('invalid'))) {
    return `O Mercado Pago recusou o e-mail do pagador informado (${rawMsg}).`;
  }

  if (low.includes('transaction_amount')) {
    return `O Mercado Pago recusou o valor informado para o PIX (${rawMsg}).`;
  }

  return `O Mercado Pago recusou a criação do PIX: ${rawMsg}`;
}

export interface MercadoPagoCollectorProfile {
  userId: string;
  email: string;
  accountName: string;
  isTestUser: boolean;
}

const collectorProfileCache = new Map<
  string,
  { expiresAt: number; profile: MercadoPagoCollectorProfile | null }
>();

export async function getMercadoPagoCollectorProfile(
  accessToken: string
): Promise<MercadoPagoCollectorProfile | null> {
  const token = String(accessToken || '').trim();
  if (!token) return null;

  const cacheKey = crypto.createHash('sha256').update(token).digest('hex');
  const cached = collectorProfileCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.profile;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(`${MP_API_BASE}/users/me`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
    }).finally(() => clearTimeout(timer));
    if (!res.ok) {
      collectorProfileCache.set(cacheKey, {
        expiresAt: Date.now() + 60_000,
        profile: null,
      });
      return null;
    }
    const data = (await res.json().catch(() => null)) as Record<string, unknown> | null;
    if (!data) return null;
    const fullName = [data.first_name, data.last_name]
      .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
      .join(' ')
      .trim();
    const company =
      typeof (data.company as Record<string, unknown> | undefined)?.brand_name === 'string'
        ? String((data.company as Record<string, unknown>).brand_name).trim()
        : '';
    const nickname = typeof data.nickname === 'string' ? data.nickname.trim() : '';
    const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
    const tags = Array.isArray(data.tags)
      ? data.tags.map((t) => String(t).trim().toLowerCase())
      : [];
    const profile: MercadoPagoCollectorProfile = {
      userId: String(data.id ?? '').trim(),
      email,
      accountName: company || fullName || nickname || '',
      isTestUser: tags.includes('test_user') || email.endsWith('@testuser.com'),
    };
    collectorProfileCache.set(cacheKey, {
      expiresAt: Date.now() + 10 * 60_000,
      profile,
    });
    return profile;
  } catch {
    return null;
  }
}

export async function getMercadoPagoAccountName(accessToken: string): Promise<string> {
  const profile = await getMercadoPagoCollectorProfile(accessToken);
  return profile?.accountName || '';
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
    throw new Error(translateMercadoPagoApiError(response.status, data));
  }

  const mpId = String(data.id ?? '').trim();
  if (!isValidMercadoPagoPaymentId(mpId)) {
    throw new Error('O Mercado Pago não retornou um ID de pagamento válido.');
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

  if (!qrCode || !qrCode.startsWith('000201')) {
    throw new Error(
      'O Mercado Pago não retornou um código PIX válido (qr_code). Verifique se sua conta Mercado Pago possui chave PIX ativa e tente novamente.'
    );
  }

  const emv = parsePixEmvDetails(qrCode);
  let receiverName = emv.merchantName;
  if (!receiverName) {
    receiverName = await getMercadoPagoAccountName(token);
  }

  return {
    mpPaymentId: mpId,
    status: String(data.status ?? 'pending').toLowerCase(),
    statusDetail: String(data.status_detail ?? ''),
    qrCode,
    qrCodeBase64,
    ticketUrl,
    receiverName,
    dateOfExpiration:
      typeof data.date_of_expiration === 'string' ? data.date_of_expiration : null,
  };
}

export interface MercadoPagoAddressInput {
  fullAddress?: string;
  zipCode?: string;
  streetName?: string;
  streetNumber?: string;
  cityName?: string;
  stateName?: string;
}

export interface MercadoPagoPaymentItemInput {
  id?: string;
  title: string;
  description?: string;
  categoryId?: string;
  quantity: number;
  unitPrice: number;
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
  payerPhone?: string;
  payerCustomerId?: string;
  payerAddress?: MercadoPagoAddressInput;
  shippingAddress?: MercadoPagoAddressInput;
  items?: MercadoPagoPaymentItemInput[];
  deviceSessionId?: string;
  notificationUrl?: string;
  mode?: 'TESTE' | 'REAL';
  tokenSlot?: 'TESTE' | 'PRODUÇÃO';
}

export interface MercadoPagoCardCreateResult {
  mpPaymentId: string;
  status: string;
  statusDetail: string;
  paymentTypeId: string;
  paymentMethodId: string;
  cardLast4: string;
  installments: number;
  approved: boolean;
  rejected: boolean;
  rejectionMessage: string;
}

function parseBrazilianPhoneForMp(
  rawPhone?: string | null
): { area_code: string; number: string } | undefined {
  let digits = String(rawPhone ?? '').replace(/\D/g, '');
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith('55')) {
    digits = digits.slice(2);
  }
  if (digits.length === 10 || digits.length === 11) {
    return {
      area_code: digits.slice(0, 2),
      number: digits.slice(2),
    };
  }
  return undefined;
}

function parseAddressForMp(
  input?: MercadoPagoAddressInput
): {
  zip_code?: string;
  street_name?: string;
  street_number?: string;
  city_name?: string;
  state_name?: string;
} | undefined {
  if (!input) return undefined;
  const full = String(input.fullAddress ?? '').trim();
  let zipCode = String(input.zipCode ?? '').replace(/\D/g, '').slice(0, 8);
  let streetName = String(input.streetName ?? '').trim();
  let streetNumber = String(input.streetNumber ?? '').replace(/\D/g, '').slice(0, 10);
  const cityName = String(input.cityName ?? '').trim().slice(0, 100);
  const stateName = String(input.stateName ?? '').trim().slice(0, 60);

  if (full) {
    if (!zipCode) {
      const cepMatch = full.match(/\b(\d{5})-?(\d{3})\b/);
      if (cepMatch) {
        zipCode = `${cepMatch[1]}${cepMatch[2]}`;
      }
    }
    const withoutCep = full.replace(/\b\d{5}-?\d{3}\b/g, '').trim();
    if (!streetNumber) {
      const numMatch = withoutCep.match(/(?:,\s*|n[º°o.]?\s*)(\d{1,6})(?:\b|$)/i);
      if (numMatch && Number(numMatch[1]) > 0) {
        streetNumber = numMatch[1];
      }
    }
    if (!streetName) {
      const firstPart = withoutCep.split(',')[0]?.trim() || withoutCep;
      streetName = firstPart.slice(0, 250);
    }
  }

  const out: {
    zip_code?: string;
    street_name?: string;
    street_number?: string;
    city_name?: string;
    state_name?: string;
  } = {};
  if (zipCode.length === 8) out.zip_code = zipCode;
  if (streetName) out.street_name = streetName.slice(0, 250);
  if (streetNumber) out.street_number = streetNumber;
  if (cityName) out.city_name = cityName;
  if (stateName) out.state_name = stateName;
  return Object.keys(out).length > 0 ? out : undefined;
}

function normalizeItemsForMp(
  items?: MercadoPagoPaymentItemInput[]
): Array<{
  id: string;
  title: string;
  description: string;
  category_id: string;
  quantity: number;
  unit_price: number;
}> {
  if (!Array.isArray(items) || items.length === 0) return [];
  const normalized: Array<{
    id: string;
    title: string;
    description: string;
    category_id: string;
    quantity: number;
    unit_price: number;
  }> = [];

  for (let idx = 0; idx < Math.min(items.length, 50); idx += 1) {
    const item = items[idx];
    if (!item) continue;
    const title = String(item.title ?? '').trim().slice(0, 250);
    const qty = Math.round(Number(item.quantity));
    const unitPrice = Math.round(Number(item.unitPrice) * 100) / 100;
    if (!title || !Number.isFinite(qty) || qty < 1 || !Number.isFinite(unitPrice) || unitPrice < 0.01) {
      continue;
    }
    const description = String(item.description ?? title).trim().slice(0, 250) || title;
    const id = String(item.id ?? `item_${idx + 1}`).trim().slice(0, 64) || `item_${idx + 1}`;
    const categoryId = String(item.categoryId ?? 'food').trim().slice(0, 64) || 'food';
    normalized.push({
      id,
      title,
      description,
      category_id: categoryId,
      quantity: Math.min(999, qty),
      unit_price: unitPrice,
    });
  }
  return normalized;
}

export function buildMercadoPagoCardAdditionalInfo(input: {
  payerFirstName?: string;
  payerLastName?: string;
  payerPhone?: string;
  payerAddress?: MercadoPagoAddressInput;
  shippingAddress?: MercadoPagoAddressInput;
  items?: MercadoPagoPaymentItemInput[];
}): Record<string, unknown> | undefined {
  const additionalInfo: Record<string, unknown> = {};

  const payerInfo: Record<string, unknown> = {};
  if (input.payerFirstName?.trim()) {
    payerInfo.first_name = input.payerFirstName.trim().slice(0, 60);
  }
  if (input.payerLastName?.trim()) {
    payerInfo.last_name = input.payerLastName.trim().slice(0, 60);
  }
  const phone = parseBrazilianPhoneForMp(input.payerPhone);
  if (phone) {
    payerInfo.phone = phone;
  }
  const parsedPayerAddr = parseAddressForMp(input.payerAddress);
  if (parsedPayerAddr) {
    const payerAddr: Record<string, unknown> = {};
    if (parsedPayerAddr.zip_code) payerAddr.zip_code = parsedPayerAddr.zip_code;
    if (parsedPayerAddr.street_name) payerAddr.street_name = parsedPayerAddr.street_name;
    if (parsedPayerAddr.street_number) payerAddr.street_number = parsedPayerAddr.street_number;
    if (Object.keys(payerAddr).length > 0) {
      payerInfo.address = payerAddr;
    }
  }
  if (Object.keys(payerInfo).length > 0) {
    additionalInfo.payer = payerInfo;
  }

  const parsedShippingAddr = parseAddressForMp(input.shippingAddress);
  if (parsedShippingAddr) {
    additionalInfo.shipments = {
      receiver_address: parsedShippingAddr,
    };
  }

  const normalizedItems = normalizeItemsForMp(input.items);
  if (normalizedItems.length > 0) {
    additionalInfo.items = normalizedItems;
  }

  return Object.keys(additionalInfo).length > 0 ? additionalInfo : undefined;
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
      return 'Pagamento recusado: verifique os dados preenchidos do cartão (número, validade, CVV e CPF).';
    case 'cc_rejected_call_for_authorize':
      return 'Pagamento recusado: autorize a compra junto ao banco do cartão e tente novamente.';
    case 'cc_rejected_card_disabled':
      return 'Pagamento recusado: cartão desabilitado para compras online.';
    case 'cc_rejected_card_error':
      return 'Pagamento recusado: não foi possível processar este cartão. Tente novamente ou use outro cartão.';
    case 'cc_rejected_card_type_not_allowed':
      return 'Pagamento recusado: este tipo de cartão não é aceito para esta cobrança.';
    case 'cc_rejected_duplicated_payment':
      return 'Pagamento recusado: pagamento duplicado recente. Aguarde alguns instantes ou use outro cartão.';
    case 'cc_rejected_expired_card':
      return 'Pagamento recusado: cartão vencido.';
    case 'cc_rejected_high_risk':
      return 'Pagamento recusado por segurança pelo Mercado Pago. Tente outro cartão ou PIX.';
    case 'cc_rejected_max_attempts':
      return 'Pagamento recusado: limite de tentativas excedido. Tente outro cartão ou PIX.';
    case 'cc_rejected_blacklist':
      return 'Pagamento recusado pelo emissor do cartão. Tente outro cartão ou PIX.';
    case 'cc_rejected_invalid_installments':
      return 'Pagamento recusado: número de parcelas não permitido para este cartão.';
    case 'cc_rejected_3ds_mandatory':
    case 'cc_rejected_3ds_challenge':
      return 'Pagamento recusado: o banco exige validação de segurança (3DS) que não foi concluída. Tente outro cartão ou PIX.';
    case 'cc_rejected_other_reason':
      return 'Pagamento recusado pelo emissor do cartão (motivo não detalhado pelo banco). Tente outro cartão ou PIX.';
    default:
      return code
        ? `Pagamento recusado pela operadora do cartão (${code}). Verifique os dados ou tente outro método.`
        : 'Pagamento recusado pela operadora do cartão. Verifique os dados ou tente outro método.';
  }
}

export function translateMercadoPagoCardApiError(
  statusCode: number,
  payload: unknown,
  mode?: 'TESTE' | 'REAL',
  diag?: { tokenSlot?: 'TESTE' | 'PRODUÇÃO'; tokenMasked?: string }
): string {
  const rawMsg = extractMpErrorMessage(
    payload,
    `Mercado Pago retornou erro HTTP ${statusCode}.`
  );
  const low = rawMsg.toLowerCase();
  const envLabel = mode === 'REAL' ? 'PRODUÇÃO' : 'TESTE';
  const slotInfo =
    diag?.tokenSlot && diag?.tokenMasked
      ? ` [slot ${diag.tokenSlot}: ${diag.tokenMasked}]`
      : diag?.tokenSlot
      ? ` [slot ${diag.tokenSlot}]`
      : '';

  if (
    statusCode === 401 ||
    statusCode === 403 ||
    low.includes('unauthorized') ||
    low.includes('invalid_token') ||
    low.includes('invalid access token') ||
    low.includes('bad_credentials')
  ) {
    if (low.includes('live credentials') || low.includes('unauthorized use of live')) {
      return `Credenciais incompatíveis no Mercado Pago (${rawMsg})${slotInfo}: o token usado está sendo reconhecido como credencial de PRODUÇÃO (live) pelo Mercado Pago, que bloqueia cartões/usuários de teste. Confira no ADM se as credenciais do bloco ${envLabel} pertencem a uma conta/credencial de teste válida.`;
    }
    return `Access Token do Mercado Pago inválido, expirado ou sem permissão em modo ${envLabel} (${rawMsg})${slotInfo}. Confira as credenciais em ADM > Configurações > Mercado Pago.`;
  }

  if (
    low.includes('diff_param_bins') ||
    low.includes('invalid card token') ||
    low.includes('card_token_id') ||
    low.includes('token not found') ||
    low.includes('cannot infer payment method') ||
    low.includes('[2006]') ||
    low.includes('[3003]') ||
    low.includes('[4023]')
  ) {
    return `O Mercado Pago recusou o token do cartão (${rawMsg})${slotInfo}. Isso ocorre quando a Public Key e o Access Token de ${envLabel} são de aplicativos/contas diferentes ou o token expirou. Confira as credenciais ou tente preencher o cartão novamente.`;
  }

  if (
    low.includes('cannot pay to yourself') ||
    low.includes('same_user') ||
    low.includes('[2067]') ||
    (low.includes('payer') && low.includes('collector'))
  ) {
    return `O Mercado Pago não permite pagar usando o mesmo e-mail da conta recebedora (${rawMsg}). Use outro e-mail de cliente ou teste novamente.`;
  }

  if (low.includes('payer.email') || (low.includes('email') && low.includes('invalid'))) {
    return `O Mercado Pago recusou o e-mail do pagador informado (${rawMsg}). Verifique o e-mail cadastrado do cliente.`;
  }

  if (low.includes('identification') || low.includes('cpf') || low.includes('[324]')) {
    return `O Mercado Pago recusou o CPF informado (${rawMsg}). Verifique se o CPF do titular está correto.`;
  }

  if (low.includes('installments') || low.includes('invalid_installments')) {
    return `O Mercado Pago não aceitou o número de parcelas selecionado (${rawMsg}). Tente pagar em 1x.`;
  }

  if (low.includes('payment_method_id') || low.includes('issuer_id')) {
    return `Bandeira ou emissor do cartão não aceito pelo Mercado Pago (${rawMsg}). Confira o número do cartão ou tente outro.`;
  }

  if (low.includes('transaction_amount')) {
    return `O Mercado Pago recusou o valor informado para o cartão (${rawMsg}).`;
  }

  return `O Mercado Pago recusou o pagamento com cartão (HTTP ${statusCode}): ${rawMsg}${slotInfo}`;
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
  const cleanCustomerId = String(input.payerCustomerId ?? '').trim().slice(0, 128);
  if (cleanCustomerId && /^[a-zA-Z0-9_-]{4,128}$/.test(cleanCustomerId)) {
    payer.type = 'customer';
    payer.id = cleanCustomerId;
  }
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

  const additionalInfo = buildMercadoPagoCardAdditionalInfo({
    payerFirstName: input.payerFirstName,
    payerLastName: input.payerLastName,
    payerPhone: input.payerPhone,
    payerAddress: input.payerAddress,
    shippingAddress: input.shippingAddress,
    items: input.items,
  });
  if (additionalInfo) {
    body.additional_info = additionalInfo;
  }

  const cleanIssuer = String(input.issuerId ?? '').trim();
  if (/^\d{1,12}$/.test(cleanIssuer)) {
    body.issuer_id = Number(cleanIssuer);
  }

  if (isSafeHttpsUrl(input.notificationUrl)) {
    body.notification_url = input.notificationUrl;
  }

  const requestHeaders: Record<string, string> = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
    'X-Idempotency-Key': crypto.randomUUID(),
  };
  const cleanDeviceSessionId = String(input.deviceSessionId ?? '').trim().slice(0, 256);
  if (/^[a-zA-Z0-9._:-]{8,256}$/.test(cleanDeviceSessionId)) {
    requestHeaders['X-meli-session-id'] = cleanDeviceSessionId;
  }

  const response = await fetch(`${MP_API_BASE}/v1/payments`, {
    method: 'POST',
    headers: requestHeaders,
    body: JSON.stringify(body),
  });

  const data = (await response.json().catch(() => null)) as Record<string, unknown> | null;
  const payerEmailDomain = String(input.payerEmail ?? '').includes('@')
    ? String(input.payerEmail).split('@')[1]
    : '';
  const resolvedTokenSlot: 'TESTE' | 'PRODUÇÃO' =
    input.tokenSlot ?? (input.mode === 'REAL' ? 'PRODUÇÃO' : 'TESTE');
  const tokenMasked = maskMercadoPagoToken(token);

  if (!response.ok || !data) {
    const mpCauses = Array.isArray(data?.cause)
      ? data.cause.slice(0, 5).map((c) => {
          if (!c || typeof c !== 'object') return String(c);
          const rec = c as Record<string, unknown>;
          return {
            code: rec.code ?? null,
            description: typeof rec.description === 'string' ? rec.description : null,
          };
        })
      : [];
    console.error('[BTMFood:MP:card/create] Mercado Pago API error', {
      mode: input.mode ?? 'UNKNOWN',
      tokenSlot: resolvedTokenSlot,
      tokenMasked,
      httpStatus: response.status,
      mpError: typeof data?.error === 'string' ? data.error : null,
      mpMessage: typeof data?.message === 'string' ? data.message : null,
      mpCauses,
      paymentMethodId,
      installments,
      hasIssuerId: Boolean(body.issuer_id),
      hasCpf: cpfDigits.length === 11,
      hasDeviceSessionId: Boolean(requestHeaders['X-meli-session-id']),
      payerEmailDomain,
      externalReference: input.externalReference,
    });
    throw new Error(
      translateMercadoPagoCardApiError(response.status, data, input.mode, {
        tokenSlot: resolvedTokenSlot,
        tokenMasked,
      })
    );
  }

  const mpId = String(data.id ?? '').trim();
  if (!isValidMercadoPagoPaymentId(mpId)) {
    console.error('[BTMFood:MP:card/create] Invalid MP payment id returned', {
      mode: input.mode ?? 'UNKNOWN',
      httpStatus: response.status,
      externalReference: input.externalReference,
    });
    throw new Error('Mercado Pago não retornou um ID de pagamento válido.');
  }

  const status = String(data.status ?? 'rejected').toLowerCase();
  const statusDetail = String(data.status_detail ?? '');
  const cardObj = (data.card ?? {}) as Record<string, unknown>;
  const cardLast4 =
    typeof cardObj.last_four_digits === 'string' ? cardObj.last_four_digits.trim() : '';
  const approved = status === 'approved';
  const rejected = status === 'rejected' || status === 'cancelled';

  if (!approved) {
    console.warn('[BTMFood:MP:card/create] Card payment not approved', {
      mode: input.mode ?? 'UNKNOWN',
      httpStatus: response.status,
      mpPaymentId: mpId,
      status,
      statusDetail,
      paymentMethodId: String(data.payment_method_id ?? paymentMethodId),
      installments: Number(data.installments ?? installments) || installments,
      hasDeviceSessionId: Boolean(requestHeaders['X-meli-session-id']),
      payerEmailDomain,
      externalReference: input.externalReference,
    });
  }

  return {
    mpPaymentId: mpId,
    status,
    statusDetail,
    paymentTypeId: String(data.payment_type_id ?? '').trim().toLowerCase(),
    paymentMethodId: String(data.payment_method_id ?? paymentMethodId).trim().toLowerCase(),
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

  const status = String(data.status ?? 'pending').toLowerCase();
  const statusDetail = String(data.status_detail ?? '').trim().toLowerCase();
  const transactionAmount = Number(data.transaction_amount ?? 0);
  let transactionAmountRefunded = Number(data.transaction_amount_refunded ?? 0);
  if (!Number.isFinite(transactionAmountRefunded) || transactionAmountRefunded < 0) {
    transactionAmountRefunded = 0;
  }

  let refundId = '';
  let refundDate: string | null = null;
  const rawRefunds = Array.isArray(data.refunds) ? data.refunds : [];
  for (const item of rawRefunds) {
    if (!item || typeof item !== 'object') continue;
    const r = item as Record<string, unknown>;
    const rStatus = String(r.status ?? 'approved').trim().toLowerCase();
    if (rStatus === 'rejected' || rStatus === 'cancelled') continue;
    const rId = String(r.id ?? '').trim();
    if (rId) {
      refundId = rId;
      refundDate = typeof r.date_created === 'string' ? r.date_created : refundDate;
      const rAmount = Number(r.amount ?? 0);
      if (Number.isFinite(rAmount) && rAmount > 0 && transactionAmountRefunded <= 0) {
        transactionAmountRefunded = rAmount;
      }
      break;
    }
  }

  const isRefunded =
    status === 'refunded' ||
    status === 'charged_back' ||
    statusDetail === 'refunded' ||
    statusDetail === 'partially_refunded' ||
    transactionAmountRefunded > 0 ||
    Boolean(refundId);

  // Quando o pagamento está reembolsado mas o objeto principal não trouxe a lista `refunds`,
  // consulta o endpoint oficial `/v1/payments/{id}/refunds` para obter o ID exato do reembolso.
  if (isRefunded && !refundId) {
    try {
      const refundsRes = await fetch(`${MP_API_BASE}/v1/payments/${mpPaymentId}/refunds`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      if (refundsRes.ok) {
        const list = (await refundsRes.json().catch(() => null)) as unknown;
        if (Array.isArray(list)) {
          for (const item of list) {
            if (!item || typeof item !== 'object') continue;
            const r = item as Record<string, unknown>;
            const rStatus = String(r.status ?? 'approved').trim().toLowerCase();
            if (rStatus === 'rejected' || rStatus === 'cancelled') continue;
            const rId = String(r.id ?? '').trim();
            if (rId) {
              refundId = rId;
              refundDate = typeof r.date_created === 'string' ? r.date_created : refundDate;
              const rAmount = Number(r.amount ?? 0);
              if (Number.isFinite(rAmount) && rAmount > 0 && transactionAmountRefunded <= 0) {
                transactionAmountRefunded = rAmount;
              }
              break;
            }
          }
        }
      }
    } catch {
      // Melhor esforço — mantém isRefunded=true mesmo sem o ID detalhado
    }
  }

  return {
    mpPaymentId: String(data.id ?? mpPaymentId),
    status,
    statusDetail,
    externalReference: String(data.external_reference ?? ''),
    transactionAmount,
    transactionAmountRefunded,
    isRefunded,
    refundId,
    refundDate,
    dateApproved: typeof data.date_approved === 'string' ? data.date_approved : null,
    paymentTypeId: String(data.payment_type_id ?? '').trim().toLowerCase(),
    paymentMethodId: String(data.payment_method_id ?? '').trim().toLowerCase(),
  };
}

export interface MercadoPagoRefundInput {
  accessToken: string;
  mpPaymentId: string;
  idempotencyKey: string;
  amount?: number;
}

export interface MercadoPagoRefundResult {
  refundId: string;
  mpPaymentId: string;
  status: string;
  amount: number;
  dateCreated: string | null;
  alreadyRefunded?: boolean;
}

export function isMercadoPagoAlreadyRefundedMessage(rawMessage: string): boolean {
  const low = String(rawMessage ?? '').toLowerCase();
  return (
    low.includes('already refunded') ||
    low.includes('already_refunded') ||
    low.includes('fully refunded') ||
    low.includes('payment_already_refunded') ||
    low.includes('already been refunded') ||
    low.includes('exceeds the available amount') ||
    low.includes('amount_exceeds_available') ||
    low.includes('total_refunded') ||
    low.includes('status refunded') ||
    low.includes('cannot refund a refunded') ||
    low.includes('ja foi reembolsad') ||
    low.includes('já foi reembolsad')
  );
}

export async function refundMercadoPagoPayment(
  input: MercadoPagoRefundInput
): Promise<MercadoPagoRefundResult> {
  const token = String(input.accessToken || '').trim();
  const mpPaymentId = String(input.mpPaymentId || '').trim();
  const idempotencyKey = String(input.idempotencyKey || '').trim().slice(0, 128);

  if (!token) {
    throw new Error('Access Token do Mercado Pago não configurado.');
  }
  if (!isValidMercadoPagoPaymentId(mpPaymentId)) {
    throw new Error(
      'ID de pagamento do Mercado Pago inválido. Não foi possível solicitar o reembolso.'
    );
  }
  if (!idempotencyKey || idempotencyKey.length < 8) {
    throw new Error('Chave de idempotência inválida para reembolso no Mercado Pago.');
  }

  const body: Record<string, unknown> = {};
  if (input.amount !== undefined && input.amount !== null) {
    const rounded = Math.round(Number(input.amount) * 100) / 100;
    if (!Number.isFinite(rounded) || rounded <= 0) {
      throw new Error('Valor de reembolso inválido.');
    }
    body.amount = rounded;
  }

  const response = await fetch(`${MP_API_BASE}/v1/payments/${mpPaymentId}/refunds`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'X-Idempotency-Key': idempotencyKey,
    },
    body: JSON.stringify(body),
  });

  const data = (await response.json().catch(() => null)) as Record<string, unknown> | null;

  if (!response.ok || !data) {
    const rawMsg = extractMpErrorMessage(
      data,
      `Mercado Pago retornou erro HTTP ${response.status} ao processar reembolso.`
    );
    if (response.status === 401 || response.status === 403) {
      throw new Error(
        `Access Token do Mercado Pago inválido ou sem permissão para reembolsar (${rawMsg}).`
      );
    }
    if (response.status === 404) {
      throw new Error(
        `Pagamento #${mpPaymentId} não encontrado no Mercado Pago no modo atual (${rawMsg}).`
      );
    }

    // Se o Mercado Pago retornar 400/409/422 (ou mensagem indicando que já foi reembolsado),
    // consulta o estado oficial do pagamento direto no Mercado Pago para sincronizar em vez de falhar.
    if (
      response.status === 400 ||
      response.status === 409 ||
      response.status === 422 ||
      isMercadoPagoAlreadyRefundedMessage(rawMsg)
    ) {
      try {
        const current = await getMercadoPagoPayment({
          accessToken: token,
          mpPaymentId,
        });
        if (current.isRefunded) {
          const syncedAmount =
            current.transactionAmountRefunded > 0
              ? current.transactionAmountRefunded
              : current.transactionAmount > 0
              ? current.transactionAmount
              : Number(input.amount ?? 0);
          return {
            refundId: current.refundId || `MP_REFUNDED_${mpPaymentId}`,
            mpPaymentId: current.mpPaymentId,
            status: 'approved',
            amount: syncedAmount,
            dateCreated: current.refundDate,
            alreadyRefunded: true,
          };
        }
      } catch {
        // Se a consulta de confirmação falhar, propaga o erro original abaixo
      }
    }

    throw new Error(`Reembolso recusado pelo Mercado Pago: ${rawMsg}`);
  }

  const refundId = String(data.id ?? '').trim();
  const status = String(data.status ?? 'approved').trim().toLowerCase();
  if (!refundId) {
    throw new Error('Mercado Pago não retornou confirmação válida do reembolso.');
  }
  if (status === 'rejected' || status === 'cancelled') {
    throw new Error(`Reembolso não foi aprovado pelo Mercado Pago (status: ${status}).`);
  }

  return {
    refundId,
    mpPaymentId: String(data.payment_id ?? mpPaymentId),
    status,
    amount: Number(data.amount ?? input.amount ?? 0),
    dateCreated: typeof data.date_created === 'string' ? data.date_created : null,
    alreadyRefunded: false,
  };
}

export interface MercadoPagoCustomerCardSummary {
  cardId: string;
  customerId: string;
  brand: string;
  paymentMethodId: string;
  paymentTypeId: string;
  issuerId?: string;
  last4: string;
  expirationMonth: number;
  expirationYear: number;
  expiry: string;
  holderName: string;
}

function formatMpCardBrandName(rawName?: string | null, paymentMethodId?: string | null): string {
  const name = String(rawName ?? '').trim();
  if (name) return name.slice(0, 40);
  const id = String(paymentMethodId ?? '').trim().toLowerCase();
  if (id.includes('visa')) return 'Visa';
  if (id.includes('master')) return 'Mastercard';
  if (id.includes('elo')) return 'Elo';
  if (id.includes('amex')) return 'Amex';
  if (id.includes('hiper')) return 'Hipercard';
  return 'Cartão';
}

function mapMpCustomerCardObject(
  raw: Record<string, unknown>,
  fallbackCustomerId: string
): MercadoPagoCustomerCardSummary | null {
  const cardId = String(raw.id ?? '').trim();
  if (!cardId || !/^[a-zA-Z0-9_-]{3,128}$/.test(cardId)) return null;
  const pm = (raw.payment_method ?? {}) as Record<string, unknown>;
  const issuer = (raw.issuer ?? {}) as Record<string, unknown>;
  const holder = (raw.cardholder ?? {}) as Record<string, unknown>;
  const paymentMethodId = String(pm.id ?? '').trim().toLowerCase() || 'visa';
  const paymentTypeId = String(pm.payment_type_id ?? '').trim().toLowerCase() || 'credit_card';
  const brand = formatMpCardBrandName(
    typeof pm.name === 'string' ? pm.name : undefined,
    paymentMethodId
  );
  const last4 = String(raw.last_four_digits ?? '').replace(/\D/g, '').slice(-4) || '0000';
  const expMonth = Number(raw.expiration_month ?? 0) || 0;
  const expYear = Number(raw.expiration_year ?? 0) || 0;
  const expiry =
    expMonth >= 1 && expMonth <= 12 && expYear > 0
      ? `${String(expMonth).padStart(2, '0')}/${String(expYear).slice(-2)}`
      : '';
  const issuerIdRaw = issuer.id !== undefined && issuer.id !== null ? String(issuer.id).trim() : '';
  const issuerId = /^\d{1,12}$/.test(issuerIdRaw) ? issuerIdRaw : undefined;
  const holderName =
    typeof holder.name === 'string' ? holder.name.trim().slice(0, 80) : '';
  const customerId = String(raw.customer_id ?? fallbackCustomerId).trim() || fallbackCustomerId;

  return {
    cardId,
    customerId,
    brand,
    paymentMethodId,
    paymentTypeId,
    issuerId,
    last4,
    expirationMonth: expMonth,
    expirationYear: expYear,
    expiry,
    holderName,
  };
}

export async function findOrCreateMercadoPagoCustomer(input: {
  accessToken: string;
  email: string;
  firstName?: string;
  lastName?: string;
  cpf?: string;
  phone?: string;
}): Promise<{ customerId: string; email: string }> {
  const token = String(input.accessToken || '').trim();
  if (!token) {
    throw new Error('Access Token do Mercado Pago não configurado.');
  }
  const email = String(input.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('E-mail válido do cliente obrigatório para salvar cartão no Mercado Pago.');
  }

  // 1. Procura customer existente pelo e-mail no ambiente atual do token (TESTE ou PRODUÇÃO)
  const searchRes = await fetch(
    `${MP_API_BASE}/v1/customers/search?email=${encodeURIComponent(email)}`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    }
  );
  const searchData = (await searchRes.json().catch(() => null)) as Record<string, unknown> | null;
  if (searchRes.ok && searchData && Array.isArray(searchData.results)) {
    for (const item of searchData.results) {
      if (!item || typeof item !== 'object') continue;
      const cid = String((item as Record<string, unknown>).id ?? '').trim();
      if (cid && /^[a-zA-Z0-9_-]{4,128}$/.test(cid)) {
        return { customerId: cid, email };
      }
    }
  } else if (searchRes.status === 401 || searchRes.status === 403) {
    const rawMsg = extractMpErrorMessage(
      searchData,
      `Mercado Pago retornou erro HTTP ${searchRes.status}.`
    );
    throw new Error(
      `Access Token do Mercado Pago inválido ou sem permissão (${rawMsg}).`
    );
  }

  // 2. Cria novo customer no Mercado Pago se não existir
  const createBody: Record<string, unknown> = { email };
  if (input.firstName?.trim()) {
    createBody.first_name = input.firstName.trim().slice(0, 60);
  }
  if (input.lastName?.trim()) {
    createBody.last_name = input.lastName.trim().slice(0, 60);
  }
  const cpfDigits = String(input.cpf ?? '').replace(/\D/g, '');
  if (cpfDigits.length === 11) {
    createBody.identification = { type: 'CPF', number: cpfDigits };
  }
  const phone = parseBrazilianPhoneForMp(input.phone);
  if (phone) {
    createBody.phone = phone;
  }

  const createRes = await fetch(`${MP_API_BASE}/v1/customers`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(createBody),
  });
  const createData = (await createRes.json().catch(() => null)) as Record<string, unknown> | null;
  if (!createRes.ok || !createData) {
    const rawMsg = extractMpErrorMessage(
      createData,
      `Mercado Pago retornou erro HTTP ${createRes.status} ao criar cliente.`
    );
    throw new Error(`Não foi possível cadastrar o cliente no Mercado Pago: ${rawMsg}`);
  }
  const newCustomerId = String(createData.id ?? '').trim();
  if (!newCustomerId || !/^[a-zA-Z0-9_-]{4,128}$/.test(newCustomerId)) {
    throw new Error('O Mercado Pago não retornou um ID de cliente válido.');
  }
  return { customerId: newCustomerId, email };
}

export async function saveMercadoPagoCustomerCard(input: {
  accessToken: string;
  customerId: string;
  cardToken: string;
  paymentMethodId?: string;
  issuerId?: string;
}): Promise<MercadoPagoCustomerCardSummary> {
  const token = String(input.accessToken || '').trim();
  if (!token) {
    throw new Error('Access Token do Mercado Pago não configurado.');
  }
  const customerId = String(input.customerId || '').trim();
  if (!/^[a-zA-Z0-9_-]{4,128}$/.test(customerId)) {
    throw new Error('ID de cliente do Mercado Pago inválido.');
  }
  const cardToken = String(input.cardToken || '').trim();
  if (!/^[a-zA-Z0-9_-]{16,128}$/.test(cardToken)) {
    throw new Error('Token do cartão inválido. Preencha os dados do cartão novamente.');
  }

  const body: Record<string, unknown> = { token: cardToken };
  const pmId = String(input.paymentMethodId ?? '').trim().toLowerCase();
  if (/^[a-z0-9_]{2,32}$/.test(pmId)) {
    body.payment_method_id = pmId;
  }
  const cleanIssuer = String(input.issuerId ?? '').trim();
  if (/^\d{1,12}$/.test(cleanIssuer)) {
    body.issuer = { id: Number(cleanIssuer) };
  }

  const res = await fetch(
    `${MP_API_BASE}/v1/customers/${encodeURIComponent(customerId)}/cards`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    }
  );
  const data = (await res.json().catch(() => null)) as Record<string, unknown> | null;
  if (!res.ok || !data) {
    const rawMsg = extractMpErrorMessage(
      data,
      `Mercado Pago retornou erro HTTP ${res.status} ao salvar cartão.`
    );
    throw new Error(`O Mercado Pago não aceitou salvar este cartão: ${rawMsg}`);
  }

  const mapped = mapMpCustomerCardObject(data, customerId);
  if (!mapped) {
    throw new Error('O Mercado Pago não retornou os dados do cartão salvo.');
  }
  return mapped;
}

export async function listMercadoPagoCustomerCards(input: {
  accessToken: string;
  customerId: string;
}): Promise<MercadoPagoCustomerCardSummary[]> {
  const token = String(input.accessToken || '').trim();
  const customerId = String(input.customerId || '').trim();
  if (!token || !/^[a-zA-Z0-9_-]{4,128}$/.test(customerId)) {
    return [];
  }

  const res = await fetch(
    `${MP_API_BASE}/v1/customers/${encodeURIComponent(customerId)}/cards`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    }
  );
  if (!res.ok) return [];
  const data = (await res.json().catch(() => null)) as unknown;
  if (!Array.isArray(data)) return [];
  return data
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => mapMpCustomerCardObject(item, customerId))
    .filter((item): item is MercadoPagoCustomerCardSummary => item !== null);
}

export async function deleteMercadoPagoCustomerCard(input: {
  accessToken: string;
  customerId: string;
  cardId: string;
}): Promise<void> {
  const token = String(input.accessToken || '').trim();
  const customerId = String(input.customerId || '').trim();
  const cardId = String(input.cardId || '').trim();
  if (!token) {
    throw new Error('Access Token do Mercado Pago não configurado.');
  }
  if (!/^[a-zA-Z0-9_-]{4,128}$/.test(customerId) || !/^[a-zA-Z0-9_-]{3,128}$/.test(cardId)) {
    throw new Error('Identificador do cartão salvo inválido.');
  }

  const res = await fetch(
    `${MP_API_BASE}/v1/customers/${encodeURIComponent(customerId)}/cards/${encodeURIComponent(cardId)}`,
    {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    }
  );
  // 404 significa que o cartão já não existe no Mercado Pago — tratamos como removido com sucesso
  if (!res.ok && res.status !== 404) {
    const data = (await res.json().catch(() => null)) as Record<string, unknown> | null;
    const rawMsg = extractMpErrorMessage(
      data,
      `Mercado Pago retornou erro HTTP ${res.status} ao excluir cartão.`
    );
    throw new Error(`Não foi possível excluir o cartão no Mercado Pago: ${rawMsg}`);
  }
}

