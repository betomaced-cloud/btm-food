// Client-side card tokenization using Mercado Pago JS SDK v2 (PCI-safe: card PAN/CVV never touch our backend)

interface MpSdkPaymentMethod {
  id: string;
  payment_type_id?: string;
  issuer?: { id?: string | number };
}

interface MpSdkInstance {
  createCardToken(
    params:
      | {
          cardNumber: string;
          cardholderName: string;
          cardExpirationMonth: string;
          cardExpirationYear: string;
          securityCode: string;
          identificationType: string;
          identificationNumber: string;
        }
      | {
          cardId: string;
          securityCode: string;
        }
  ): Promise<{ id?: string; last_four_digits?: string }>;
  getPaymentMethods(params: { bin: string }): Promise<{
    results?: MpSdkPaymentMethod[];
  }>;
}

declare global {
  interface Window {
    MercadoPago?: new (
      publicKey: string,
      options?: { locale?: string }
    ) => MpSdkInstance;
    MP_DEVICE_SESSION_ID?: string;
  }
}

let sdkLoadPromise: Promise<void> | null = null;
let securityLoadPromise: Promise<string> | null = null;

export function getMercadoPagoDeviceSessionId(): string {
  if (typeof window === 'undefined') return '';
  const raw = String(window.MP_DEVICE_SESSION_ID ?? '').trim();
  return /^[a-zA-Z0-9._:-]{8,256}$/.test(raw) ? raw : '';
}

export function ensureMercadoPagoSecurityLoaded(): Promise<string> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve('');
  }
  const existingId = getMercadoPagoDeviceSessionId();
  if (existingId) {
    return Promise.resolve(existingId);
  }
  if (securityLoadPromise) {
    return securityLoadPromise;
  }

  securityLoadPromise = new Promise<string>((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      const id = getMercadoPagoDeviceSessionId();
      if (!id) {
        // Permite tentar novamente se o script ainda estiver inicializando
        securityLoadPromise = null;
      }
      resolve(id);
    };

    const waitForGlobal = () => {
      const started = Date.now();
      const poll = () => {
        const id = getMercadoPagoDeviceSessionId();
        if (id || Date.now() - started >= 1500) {
          finish();
          return;
        }
        window.setTimeout(poll, 100);
      };
      poll();
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src*="mercadopago.com/v2/security.js"]'
    );
    if (existingScript) {
      waitForGlobal();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://www.mercadopago.com/v2/security.js';
    script.setAttribute('view', 'checkout');
    script.async = true;
    script.dataset.mpSecurity = 'v2';
    script.onload = () => waitForGlobal();
    script.onerror = () => finish();
    document.head.appendChild(script);
    window.setTimeout(finish, 2000);
  });

  return securityLoadPromise;
}

function ensureMercadoPagoSdkLoaded(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Pagamento com cartão disponível apenas no navegador.'));
  }
  if (typeof window.MercadoPago === 'function') {
    return Promise.resolve();
  }
  if (sdkLoadPromise) return sdkLoadPromise;

  sdkLoadPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-mp-sdk="v2"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener(
        'error',
        () => reject(new Error('Não foi possível inicializar o pagamento seguro com cartão.')),
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://sdk.mercadopago.com/js/v2';
    script.async = true;
    script.dataset.mpSdk = 'v2';
    script.onload = () => {
      if (typeof window.MercadoPago === 'function') {
        resolve();
      } else {
        sdkLoadPromise = null;
        reject(new Error('O módulo de pagamento com cartão não inicializou.'));
      }
    };
    script.onerror = () => {
      sdkLoadPromise = null;
      reject(new Error('Falha ao conectar com o módulo seguro de cartão.'));
    };
    document.head.appendChild(script);
  });

  return sdkLoadPromise;
}

function guessPaymentMethodIdFromBin(
  digits: string,
  cardMode: 'CREDITO' | 'DEBITO'
): string {
  const isDebit = cardMode === 'DEBITO';
  if (/^4/.test(digits)) return isDebit ? 'debvisa' : 'visa';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return isDebit ? 'debmaster' : 'master';
  if (/^3[47]/.test(digits)) return 'amex';
  if (/^(4011|4312|4389|4514|4576|5041|5066|5067|509|6277|6362|6363|650|651|655)/.test(digits)) {
    return isDebit ? 'debelo' : 'elo';
  }
  if (/^(606282|3841)/.test(digits)) return 'hipercard';
  return isDebit ? 'debvisa' : 'visa';
}

function extractMpSdkErrorDetail(err: unknown): string {
  const codeMap: Record<string, string> = {
    '205': 'informe o número do cartão',
    '208': 'informe o mês de validade do cartão',
    '209': 'informe o ano de validade do cartão',
    '212': 'tipo de documento inválido',
    '213': 'subtipo de documento inválido',
    '214': 'informe o CPF do titular',
    '220': 'banco emissor não informado',
    '221': 'informe o nome impresso no cartão',
    '224': 'informe o código de segurança (CVV)',
    E301: 'número do cartão inválido',
    E302: 'código de segurança (CVV) inválido',
    E203: 'código de segurança (CVV) inválido',
    '316': 'nome do titular inválido',
    '322': 'tipo de documento inválido',
    '323': 'CPF inválido',
    '324': 'CPF inválido',
    '325': 'mês de validade inválido',
    '326': 'ano de validade inválido',
  };

  const formatEntry = (entry: unknown): string => {
    if (!entry || typeof entry !== 'object') {
      return typeof entry === 'string' ? entry.trim() : '';
    }
    const rec = entry as Record<string, unknown>;
    const code = rec.code !== undefined && rec.code !== null ? String(rec.code).trim() : '';
    const msg = String(rec.description ?? rec.message ?? '').trim();
    if (code && codeMap[code]) {
      return `${codeMap[code]} (código ${code})`;
    }
    if (code && msg) return `[${code}] ${msg}`;
    return msg || (code ? `código ${code}` : '');
  };

  if (Array.isArray(err)) {
    const parts = err.map(formatEntry).filter(Boolean);
    if (parts.length > 0) return parts.join('; ');
  }

  if (err && typeof err === 'object') {
    const rec = err as Record<string, unknown>;
    if (Array.isArray(rec.cause) && rec.cause.length > 0) {
      const causeParts = rec.cause.map(formatEntry).filter(Boolean);
      if (causeParts.length > 0) return causeParts.join('; ');
    }
    const direct = formatEntry(rec);
    if (direct) {
      if (direct.toLowerCase().includes('public_key') || direct.includes('401')) {
        return `Public Key do Mercado Pago inválida ou recusada (${direct})`;
      }
      return direct;
    }
  }

  if (typeof err === 'string' && err.trim()) {
    return err.trim();
  }
  return '';
}

export async function tokenizeCardWithMercadoPago(input: {
  publicKey: string;
  cardNumber: string;
  cardholderName: string;
  expiryMmYy: string;
  securityCode: string;
  cpf: string;
  cardMode: 'CREDITO' | 'DEBITO';
}): Promise<{
  cardToken: string;
  paymentMethodId: string;
  issuerId?: string;
  last4: string;
  deviceSessionId: string;
}> {
  const publicKey = String(input.publicKey || '').trim();
  if (!publicKey) {
    throw new Error(
      'Pagamento com cartão temporariamente indisponível. Tente novamente ou pague com PIX.'
    );
  }

  const cardNumber = String(input.cardNumber || '').replace(/\D/g, '');
  if (cardNumber.length < 13 || cardNumber.length > 19) {
    throw new Error('Número do cartão inválido.');
  }

  const holder = String(input.cardholderName || '').trim();
  if (holder.length < 3) {
    throw new Error('Informe o nome completo impresso no cartão.');
  }

  const expiryClean = String(input.expiryMmYy || '').trim();
  const expMatch = expiryClean.match(/^(0[1-9]|1[0-2])\/(\d{2}|\d{4})$/);
  if (!expMatch) {
    throw new Error('Validade do cartão inválida. Use o formato MM/AA.');
  }
  const expMonth = expMatch[1];
  const expYear = expMatch[2].length === 2 ? `20${expMatch[2]}` : expMatch[2];

  const securityCode = String(input.securityCode || '').replace(/\D/g, '');
  if (securityCode.length < 3 || securityCode.length > 4) {
    throw new Error('Código de segurança (CVV) inválido.');
  }

  const cpfDigits = String(input.cpf || '').replace(/\D/g, '');
  if (cpfDigits.length !== 11) {
    throw new Error('CPF válido obrigatório para pagar com cartão.');
  }

  const [, deviceSessionId] = await Promise.all([
    ensureMercadoPagoSdkLoaded(),
    ensureMercadoPagoSecurityLoaded().catch(() => ''),
  ]);
  if (!window.MercadoPago) {
    throw new Error('Pagamento com cartão indisponível no momento.');
  }

  const mp = new window.MercadoPago(publicKey, { locale: 'pt-BR' });

  let paymentMethodId = guessPaymentMethodIdFromBin(cardNumber, input.cardMode);
  let issuerId: string | undefined;

  try {
    const pmRes = await mp.getPaymentMethods({ bin: cardNumber.slice(0, 6) });
    const list = Array.isArray(pmRes?.results) ? pmRes.results : [];
    if (list.length > 0) {
      const targetType = input.cardMode === 'DEBITO' ? 'debit_card' : 'credit_card';
      const preferred =
        list.find((m) => m.payment_type_id === targetType) ?? list[0];
      if (preferred?.id) {
        paymentMethodId = preferred.id;
      }
      if (preferred?.issuer?.id !== undefined && preferred?.issuer?.id !== null) {
        issuerId = String(preferred.issuer.id);
      }
    }
  } catch {
    // Mantém fallback identificado pelo BIN
  }

  let tokenRes: { id?: string; last_four_digits?: string };
  try {
    tokenRes = await mp.createCardToken({
      cardNumber,
      cardholderName: holder,
      cardExpirationMonth: expMonth,
      cardExpirationYear: expYear,
      securityCode,
      identificationType: 'CPF',
      identificationNumber: cpfDigits,
    });
  } catch (err: unknown) {
    console.error('[BTMFood:MP:SDK] Falha ao tokenizar cartão no Mercado Pago', err);
    const detail = extractMpSdkErrorDetail(err);
    throw new Error(
      detail
        ? `Dados do cartão recusados pelo Mercado Pago: ${detail}.`
        : 'Não foi possível validar o cartão no Mercado Pago. Confira número, validade, CVV e CPF.'
    );
  }

  const cardToken = String(tokenRes?.id || '').trim();
  if (!cardToken) {
    throw new Error('Não foi possível validar os dados do cartão. Confira e tente novamente.');
  }

  return {
    cardToken,
    paymentMethodId,
    issuerId,
    last4: String(tokenRes?.last_four_digits || cardNumber.slice(-4)),
    deviceSessionId: deviceSessionId || getMercadoPagoDeviceSessionId(),
  };
}

export async function tokenizeSavedCardWithMercadoPago(input: {
  publicKey: string;
  cardId: string;
  securityCode: string;
}): Promise<{
  cardToken: string;
  deviceSessionId: string;
}> {
  const publicKey = String(input.publicKey || '').trim();
  if (!publicKey) {
    throw new Error(
      'Pagamento com cartão temporariamente indisponível. Tente novamente ou pague com PIX.'
    );
  }
  const cardId = String(input.cardId || '').trim();
  if (!/^[a-zA-Z0-9_-]{3,128}$/.test(cardId)) {
    throw new Error('Cartão salvo inválido. Selecione outro cartão ou cadastre novamente.');
  }
  const securityCode = String(input.securityCode || '').replace(/\D/g, '');
  if (securityCode.length < 3 || securityCode.length > 4) {
    throw new Error('Informe o código de segurança (CVV) com 3 ou 4 dígitos.');
  }

  const [, deviceSessionId] = await Promise.all([
    ensureMercadoPagoSdkLoaded(),
    ensureMercadoPagoSecurityLoaded().catch(() => ''),
  ]);
  if (!window.MercadoPago) {
    throw new Error('Pagamento com cartão indisponível no momento.');
  }

  const mp = new window.MercadoPago(publicKey, { locale: 'pt-BR' });

  let tokenRes: { id?: string };
  try {
    tokenRes = await mp.createCardToken({
      cardId,
      securityCode,
    });
  } catch (err: unknown) {
    console.error('[BTMFood:MP:SDK] Falha ao tokenizar cartão salvo no Mercado Pago', err);
    const detail = extractMpSdkErrorDetail(err);
    throw new Error(
      detail
        ? `O Mercado Pago recusou a validação do cartão salvo: ${detail}.`
        : 'Não foi possível confirmar o CVV do cartão salvo. Confira os dígitos e tente novamente.'
    );
  }

  const cardToken = String(tokenRes?.id || '').trim();
  if (!cardToken) {
    throw new Error('Não foi possível confirmar o cartão salvo. Tente novamente.');
  }

  return {
    cardToken,
    deviceSessionId: deviceSessionId || getMercadoPagoDeviceSessionId(),
  };
}
