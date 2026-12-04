// Client-side card tokenization using Mercado Pago JS SDK v2 (PCI-safe: card PAN/CVV never touch our backend)

interface MpSdkPaymentMethod {
  id: string;
  payment_type_id?: string;
  issuer?: { id?: string | number };
}

interface MpSdkInstance {
  createCardToken(params: {
    cardNumber: string;
    cardholderName: string;
    cardExpirationMonth: string;
    cardExpirationYear: string;
    securityCode: string;
    identificationType: string;
    identificationNumber: string;
  }): Promise<{ id?: string; last_four_digits?: string }>;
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
  }
}

let sdkLoadPromise: Promise<void> | null = null;

function ensureMercadoPagoSdkLoaded(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('SDK do Mercado Pago disponível apenas no navegador.'));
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
        () => reject(new Error('Não foi possível carregar o SDK do Mercado Pago.')),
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
        reject(new Error('SDK do Mercado Pago carregou sem inicializar.'));
      }
    };
    script.onerror = () => {
      sdkLoadPromise = null;
      reject(new Error('Falha ao conectar com o SDK seguro do Mercado Pago.'));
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
}> {
  const publicKey = String(input.publicKey || '').trim();
  if (!publicKey) {
    throw new Error(
      'Public Key do Mercado Pago não configurada no ADM. Peça ao administrador para configurar.'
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

  await ensureMercadoPagoSdkLoaded();
  if (!window.MercadoPago) {
    throw new Error('SDK do Mercado Pago indisponível no momento.');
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
    const detail =
      err && typeof err === 'object' && 'message' in err
        ? String((err as { message?: unknown }).message || '')
        : '';
    throw new Error(
      detail
        ? `Dados do cartão recusados na validação (${detail}). Confira número, validade, CVV e CPF.`
        : 'Não foi possível validar o cartão no Mercado Pago. Confira número, validade, CVV e CPF.'
    );
  }

  const cardToken = String(tokenRes?.id || '').trim();
  if (!cardToken) {
    throw new Error('Mercado Pago não gerou o token do cartão. Confira os dados e tente novamente.');
  }

  return {
    cardToken,
    paymentMethodId,
    issuerId,
    last4: String(tokenRes?.last_four_digits || cardNumber.slice(-4)),
  };
}
