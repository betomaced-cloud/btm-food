/**
 * Utilitários puros para traduzir erros técnicos (Firestore/Firebase/rede)
 * em mensagens amigáveis em português para o cliente, preservando sempre o erro
 * técnico completo no console para diagnóstico.
 */

const FIREBASE_ERROR_CODES = new Set([
  'permission-denied',
  'unauthenticated',
  'unavailable',
  'failed-precondition',
  'aborted',
  'resource-exhausted',
  'deadline-exceeded',
  'cancelled',
  'internal',
  'unknown',
  'data-loss',
  'invalid-argument',
]);

export function isFirebaseSdkError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    const text = String(error ?? '').toLowerCase();
    return (
      text.includes('missing or insufficient permissions') ||
      text.includes('permission-denied') ||
      text.includes('permission_denied') ||
      text.includes('firebaseerror')
    );
  }
  const errObj = error as { name?: unknown; code?: unknown; message?: unknown };
  const name = String(errObj.name ?? '').toLowerCase();
  const code = String(errObj.code ?? '').toLowerCase().replace(/^firestore\//, '');
  const msg = String(errObj.message ?? '').toLowerCase();

  if (name === 'firebaseerror' || FIREBASE_ERROR_CODES.has(code)) {
    return true;
  }
  return (
    msg.includes('missing or insufficient permissions') ||
    msg.includes('permission-denied') ||
    msg.includes('permission_denied') ||
    msg.includes('firebaseerror') ||
    msg.includes('failed-precondition')
  );
}

export function toFriendlyClientError(
  error: unknown,
  fallback = 'Não foi possível concluir agora. Tente novamente em instantes.',
  context?: string
): string {
  const tag = context ? `[BTMFood:${context}]` : '[BTMFood]';
  console.error(tag, error);

  const errObj =
    error && typeof error === 'object'
      ? (error as { code?: unknown; message?: unknown })
      : null;
  const code = String(errObj?.code ?? '').trim().toLowerCase();
  const rawMsg =
    error instanceof Error
      ? String(error.message ?? '').trim()
      : typeof error === 'string'
      ? error.trim()
      : String(errObj?.message ?? '').trim();
  const lower = `${code} ${rawMsg}`.toLowerCase();

  if (!rawMsg && !code) {
    return fallback;
  }

  if (
    lower.includes('missing or insufficient permissions') ||
    lower.includes('permission-denied') ||
    lower.includes('permission_denied') ||
    lower.includes('insufficient permissions')
  ) {
    if (
      rawMsg.toLowerCase().includes('você não tem permissão') ||
      rawMsg.toLowerCase().includes('acesso negado')
    ) {
      return rawMsg;
    }
    const isPaymentContext = /pagamento|pagar|checkout|pix|cartao|cartão/i.test(
      `${context || ''} ${fallback}`
    );
    return isPaymentContext
      ? 'Você não tem permissão para concluir este pagamento agora. Atualize a página ou entre novamente na sua conta.'
      : 'Você não tem permissão para realizar esta ação.';
  }

  if (
    lower.includes('unauthenticated') ||
    lower.includes('id-token-expired') ||
    lower.includes('user-token-expired')
  ) {
    return 'Sua sessão expirou. Saia e entre novamente na sua conta para continuar.';
  }

  if (lower.includes('quota') || lower.includes('resource-exhausted')) {
    return 'Serviço temporariamente sobrecarregado. Aguarde alguns instantes e tente novamente.';
  }

  if (
    lower.includes('failed to fetch') ||
    lower.includes('networkerror') ||
    lower.includes('network request failed') ||
    lower.includes('load failed') ||
    lower.includes('unavailable') ||
    lower.includes('deadline-exceeded') ||
    lower.includes('offline')
  ) {
    return 'Sem conexão com o servidor no momento. Verifique sua internet e tente novamente.';
  }

  if (
    lower.includes('firebaseerror') ||
    lower.includes('failed-precondition') ||
    lower.includes('internal error') ||
    lower.includes('unexpected token')
  ) {
    return fallback;
  }

  return rawMsg || fallback;
}

/**
 * Compacta o array de pagamentos do Mercado Pago salvo em `configuracoes/btm_pedidos_mp_pagamentos_v1`
 * para evitar estourar o limite de 500 KB das regras do Firestore (principalmente por `qrCodeBase64` acumulados).
 */
export function compactOrderMpPaymentsForStorage<
  T extends { status?: string; qrCodeBase64?: string }
>(entries: T[], maxItems = 150, maxChars = 420_000): T[] {
  const sliced = entries.slice(0, maxItems);
  let pendingQrKept = 0;

  let compacted = sliced.map((item) => {
    const isPending = String(item?.status ?? '').toUpperCase() === 'PENDENTE';
    if (item?.qrCodeBase64) {
      if (isPending && pendingQrKept < 8) {
        pendingQrKept += 1;
        return item;
      }
      const copy = { ...item };
      delete copy.qrCodeBase64;
      return copy;
    }
    return item;
  });

  if (JSON.stringify(compacted).length > maxChars) {
    compacted = compacted.map((item) => {
      if (!item?.qrCodeBase64) return item;
      const copy = { ...item };
      delete copy.qrCodeBase64;
      return copy;
    });
  }

  while (compacted.length > 20 && JSON.stringify(compacted).length > maxChars) {
    compacted = compacted.slice(0, Math.floor(compacted.length * 0.75));
  }

  return compacted;
}
