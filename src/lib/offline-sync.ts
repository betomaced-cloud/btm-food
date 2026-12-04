import { BootstrapData } from '../types/btm.ts';

export const STORAGE_BOOTSTRAP_CACHE_KEY = 'btm_bootstrap_cache_v1';
export const STORAGE_OFFLINE_QUEUE_KEY = 'btm_offline_queue_v1';
export const STORAGE_DRIVER_SESSION_KEY = 'btm_driver_session_cache_v1';

const STALE_SESSION_STORAGE_KEYS = [
  'btmfood_client_profile_id',
  'btmfood_selected_portal',
  'btmfood_entered_portal',
  'btmfood_auth_verification_cache_v1',
  STORAGE_BOOTSTRAP_CACHE_KEY,
  STORAGE_OFFLINE_QUEUE_KEY,
  STORAGE_DRIVER_SESSION_KEY,
] as const;

export function clearStaleBrowserSessionData(options?: {
  keepAuthToken?: boolean;
}): void {
  if (typeof window === 'undefined') return;
  const keysToClear: string[] = [...STALE_SESSION_STORAGE_KEYS];
  if (!options?.keepAuthToken) {
    keysToClear.push('btmfood_auth_token_v1');
  }
  for (const storage of [window.localStorage, window.sessionStorage]) {
    try {
      for (const key of keysToClear) {
        storage.removeItem(key);
      }
    } catch {
      // ignore storage errors
    }
  }
}

export type OfflineQueueItem =
  | {
      id: string;
      type: 'GPS_UPDATE';
      entregadorId: number;
      gpsAtivo: boolean;
      lat?: number;
      lng?: number;
      createdAt: string;
    }
  | {
      id: string;
      type: 'ACCEPT_ORDER';
      pedidoId: number;
      entregadorId: number;
      createdAt: string;
    }
  | {
      id: string;
      type: 'DECLINE_ORDER';
      pedidoId: number;
      entregadorId: number;
      createdAt: string;
    }
  | {
      id: string;
      type: 'CONFIRM_PICKUP';
      pedidoId: number;
      entregadorId: number;
      createdAt: string;
    }
  | {
      id: string;
      type: 'ARRIVED_CUSTOMER';
      pedidoId: number;
      entregadorId: number;
      createdAt: string;
    }
  | {
      id: string;
      type: 'DELIVER_ORDER';
      pedidoId: number;
      entregadorId: number;
      codigoConfirmacao: string;
      lat?: number;
      lng?: number;
      createdAt: string;
    };

export function normalizeBootstrapData(raw: unknown): BootstrapData | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Partial<BootstrapData>;
  if (!Array.isArray(obj.lojas) || !Array.isArray(obj.configuracoes)) {
    return null;
  }
  return {
    lojas: obj.lojas,
    entregadores: Array.isArray(obj.entregadores) ? obj.entregadores : [],
    entregadorLogins: Array.isArray(obj.entregadorLogins)
      ? obj.entregadorLogins
      : [],
    clientes: Array.isArray(obj.clientes) ? obj.clientes : [],
    colaboradores: Array.isArray(obj.colaboradores) ? obj.colaboradores : [],
    pedidos: Array.isArray(obj.pedidos) ? obj.pedidos : [],
    pedidoMensagens: Array.isArray(obj.pedidoMensagens)
      ? obj.pedidoMensagens
      : [],
    cupons: Array.isArray(obj.cupons) ? obj.cupons : [],
    notificacoes: Array.isArray(obj.notificacoes) ? obj.notificacoes : [],
    feedbacks: Array.isArray(obj.feedbacks) ? obj.feedbacks : [],
    socios: Array.isArray(obj.socios) ? obj.socios : [],
    registros: Array.isArray(obj.registros) ? obj.registros : [],
    configuracoes: obj.configuracoes,
    chamadosSuporte: Array.isArray(obj.chamadosSuporte)
      ? obj.chamadosSuporte
      : [],
  };
}

let pendingBootstrapWriteHandle: number | null = null;

/**
 * Remove TODOS os dados sigilosos antes de salvar cache local leve no aparelho.
 * Dados sensíveis (clientes, CPF, PIX, senhas, pedidos, chats, logs, sócios, colaboradores, selfies)
 * permanecem EXCLUSIVAMENTE na nuvem e em memória enquanto logado.
 */
function sanitizeBootstrapForLocalCache(payload: BootstrapData): BootstrapData {
  return {
    lojas: payload.lojas.map((l) => ({
      ...l,
      documento: '',
      email: '',
      chavePix: '',
      saldoReceber: '0.00',
      saldoDevedor: '0.00',
      totalPago: '0.00',
    })),
    entregadores: [],
    entregadorLogins: [],
    clientes: [],
    colaboradores: [],
    pedidos: [],
    pedidoMensagens: [],
    cupons: payload.cupons,
    notificacoes: [],
    feedbacks: [],
    socios: [],
    registros: [],
    configuracoes: payload.configuracoes.filter((cfg) => {
      const k = String(cfg.chave || '').toLowerCase();
      return (
        !k.includes('token') &&
        !k.includes('secret') &&
        !k.includes('senha') &&
        !k.includes('pix') &&
        !k.includes('hash') &&
        !k.includes('key') &&
        !k.includes('mercado_pago')
      );
    }),
    chamadosSuporte: [],
  };
}

export function readPersistentBootstrapCache(): BootstrapData | null {
  if (typeof window === 'undefined') return null;
  try {
    // Limpa eventual cache antigo duplicado do sessionStorage
    window.sessionStorage.removeItem(STORAGE_BOOTSTRAP_CACHE_KEY);
  } catch {
    // ignore
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_BOOTSTRAP_CACHE_KEY);
    if (!raw) return null;
    const normalized = normalizeBootstrapData(JSON.parse(raw));
    if (normalized) {
      return normalized;
    }
    window.localStorage.removeItem(STORAGE_BOOTSTRAP_CACHE_KEY);
  } catch {
    // ignore storage errors
  }
  return null;
}

export function writePersistentBootstrapCache(payload: BootstrapData | null) {
  if (typeof window === 'undefined') return;
  if (pendingBootstrapWriteHandle !== null) {
    window.clearTimeout(pendingBootstrapWriteHandle);
    pendingBootstrapWriteHandle = null;
  }

  try {
    window.sessionStorage.removeItem(STORAGE_BOOTSTRAP_CACHE_KEY);
  } catch {
    // ignore
  }

  if (!payload) {
    try {
      window.localStorage.removeItem(STORAGE_BOOTSTRAP_CACHE_KEY);
    } catch {
      // ignore
    }
    return;
  }

  // Escrita assíncrona fora da thread de clique/teclado para nunca travar a tela
  pendingBootstrapWriteHandle = window.setTimeout(() => {
    pendingBootstrapWriteHandle = null;
    try {
      const safePublicOnly = sanitizeBootstrapForLocalCache(payload);
      const serialized = JSON.stringify(safePublicOnly);
      // Limite de segurança (máx ~900KB) para manter o armazenamento leve
      if (serialized.length <= 900_000) {
        window.localStorage.setItem(STORAGE_BOOTSTRAP_CACHE_KEY, serialized);
      }
    } catch {
      // ignore quota errors
    }
  }, 150);
}

export function readOfflineQueue(): OfflineQueueItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_OFFLINE_QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as OfflineQueueItem[]) : [];
  } catch {
    return [];
  }
}

export function writeOfflineQueue(queue: OfflineQueueItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    if (queue.length === 0) {
      window.localStorage.removeItem(STORAGE_OFFLINE_QUEUE_KEY);
    } else {
      window.localStorage.setItem(
        STORAGE_OFFLINE_QUEUE_KEY,
        JSON.stringify(queue)
      );
    }
  } catch {
    // ignore quota errors
  }
}

export type OfflineQueueInput =
  | {
      id?: string;
      createdAt?: string;
      type: 'GPS_UPDATE';
      entregadorId: number;
      gpsAtivo: boolean;
      lat?: number;
      lng?: number;
    }
  | {
      id?: string;
      createdAt?: string;
      type: 'ACCEPT_ORDER';
      pedidoId: number;
      entregadorId: number;
    }
  | {
      id?: string;
      createdAt?: string;
      type: 'DECLINE_ORDER';
      pedidoId: number;
      entregadorId: number;
    }
  | {
      id?: string;
      createdAt?: string;
      type: 'CONFIRM_PICKUP';
      pedidoId: number;
      entregadorId: number;
    }
  | {
      id?: string;
      createdAt?: string;
      type: 'ARRIVED_CUSTOMER';
      pedidoId: number;
      entregadorId: number;
    }
  | {
      id?: string;
      createdAt?: string;
      type: 'DELIVER_ORDER';
      pedidoId: number;
      entregadorId: number;
      codigoConfirmacao: string;
      lat?: number;
      lng?: number;
    };

export function enqueueOfflineAction(
  item: OfflineQueueInput
): OfflineQueueItem[] {
  const existing = readOfflineQueue();
  const nextItem = {
    ...item,
    id:
      item.id ||
      `off-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: item.createdAt || new Date().toISOString(),
  } as OfflineQueueItem;

  let filtered = existing;
  if (nextItem.type === 'GPS_UPDATE') {
    filtered = existing.filter(
      (q) =>
        !(
          q.type === 'GPS_UPDATE' && q.entregadorId === nextItem.entregadorId
        )
    );
  } else if (nextItem.type === 'DELIVER_ORDER') {
    filtered = existing.filter(
      (q) => !(q.type === 'DELIVER_ORDER' && q.pedidoId === nextItem.pedidoId)
    );
  } else if (nextItem.type === 'CONFIRM_PICKUP') {
    filtered = existing.filter(
      (q) => !(q.type === 'CONFIRM_PICKUP' && q.pedidoId === nextItem.pedidoId)
    );
  } else if (nextItem.type === 'ARRIVED_CUSTOMER') {
    filtered = existing.filter(
      (q) => !(q.type === 'ARRIVED_CUSTOMER' && q.pedidoId === nextItem.pedidoId)
    );
  } else if (nextItem.type === 'ACCEPT_ORDER') {
    filtered = existing.filter(
      (q) => !(q.type === 'ACCEPT_ORDER' && q.pedidoId === nextItem.pedidoId)
    );
  }

  const nextQueue = [...filtered, nextItem];
  writeOfflineQueue(nextQueue);
  return nextQueue;
}

export function readCachedDriverSession(): {
  verifiedEntregadorId: number | null;
  faceVerified: boolean;
} {
  if (typeof window === 'undefined') {
    return { verifiedEntregadorId: null, faceVerified: false };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_DRIVER_SESSION_KEY);
    if (!raw) return { verifiedEntregadorId: null, faceVerified: false };
    const parsed = JSON.parse(raw) as {
      verifiedEntregadorId?: number | null;
      faceVerified?: boolean;
    };
    return {
      verifiedEntregadorId:
        typeof parsed.verifiedEntregadorId === 'number' &&
        parsed.verifiedEntregadorId > 0
          ? parsed.verifiedEntregadorId
          : null,
      faceVerified: Boolean(parsed.faceVerified),
    };
  } catch {
    return { verifiedEntregadorId: null, faceVerified: false };
  }
}

export function writeCachedDriverSession(
  verifiedEntregadorId: number | null,
  faceVerified: boolean
) {
  if (typeof window === 'undefined') return;
  try {
    if (!faceVerified && !verifiedEntregadorId) {
      window.localStorage.removeItem(STORAGE_DRIVER_SESSION_KEY);
    } else {
      window.localStorage.setItem(
        STORAGE_DRIVER_SESSION_KEY,
        JSON.stringify({ verifiedEntregadorId, faceVerified })
      );
    }
  } catch {
    // ignore storage errors
  }
}

export function isNetworkUnavailableError(err: unknown): boolean {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return true;
  }
  if (!(err instanceof Error)) return false;
  const msg = err.message.toLowerCase();
  return (
    err.name === 'TypeError' ||
    msg.includes('failed to fetch') ||
    msg.includes('networkerror') ||
    msg.includes('network request failed') ||
    msg.includes('load failed') ||
    msg.includes('err_internet_disconnected') ||
    msg.includes('offline') ||
    msg.includes('erro http 502') ||
    msg.includes('erro http 503') ||
    msg.includes('erro http 504')
  );
}

export function applyOfflineQueueToBootstrap(
  base: BootstrapData,
  queue: OfflineQueueItem[]
): BootstrapData {
  const safeBase = normalizeBootstrapData(base) ?? {
    lojas: [],
    entregadores: [],
    entregadorLogins: [],
    clientes: [],
    colaboradores: [],
    pedidos: [],
    pedidoMensagens: [],
    cupons: [],
    notificacoes: [],
    feedbacks: [],
    socios: [],
    registros: [],
    configuracoes: [],
    chamadosSuporte: [],
  };
  if (!queue || queue.length === 0) return safeBase;

  const entregadores = safeBase.entregadores.map((e) => ({ ...e }));
  const pedidos = safeBase.pedidos.map((p) => ({ ...p }));

  for (const item of queue) {
    if (item.type === 'GPS_UPDATE') {
      const ent = entregadores.find((e) => e.id === item.entregadorId);
      if (ent) {
        ent.gpsAtivo = item.gpsAtivo;
        if (typeof item.lat === 'number') ent.lat = item.lat;
        if (typeof item.lng === 'number') ent.lng = item.lng;
        ent.gpsUpdatedAt = item.createdAt;
        if (ent.status !== 'RESERVA') {
          if (!item.gpsAtivo) {
            ent.status = 'OFFLINE';
          } else if (ent.status === 'OFFLINE') {
            ent.status = 'ONLINE';
          }
        }
      }
    } else if (item.type === 'ACCEPT_ORDER') {
      const pedido = pedidos.find((p) => p.id === item.pedidoId);
      const ent = entregadores.find((e) => e.id === item.entregadorId);
      if (
        pedido &&
        (pedido.status === 'PRONTO' || pedido.status === 'AGUARDANDO_ENTREGADOR')
      ) {
        pedido.status = 'EM_ENTREGA';
        pedido.entregadorId = item.entregadorId;
        pedido.updatedAt = item.createdAt;
      }
      if (ent && ent.status !== 'RESERVA') {
        ent.status = 'EM_ROTA';
      }
    } else if (item.type === 'DECLINE_ORDER') {
      const pedido = pedidos.find((p) => p.id === item.pedidoId);
      if (pedido) {
        const list = Array.isArray(pedido.recusadoPorIds)
          ? pedido.recusadoPorIds
          : [];
        if (!list.includes(item.entregadorId)) {
          pedido.recusadoPorIds = [...list, item.entregadorId];
        }
      }
    } else if (item.type === 'CONFIRM_PICKUP') {
      const pedido = pedidos.find((p) => p.id === item.pedidoId);
      if (pedido && !pedido.coletadoLojaEm) {
        pedido.coletadoLojaEm = item.createdAt;
        pedido.updatedAt = item.createdAt;
      }
    } else if (item.type === 'ARRIVED_CUSTOMER') {
      const pedido = pedidos.find((p) => p.id === item.pedidoId);
      if (pedido && !pedido.chegouClienteEm) {
        pedido.coletadoLojaEm = pedido.coletadoLojaEm || item.createdAt;
        pedido.chegouClienteEm = item.createdAt;
        pedido.updatedAt = item.createdAt;
      }
    } else if (item.type === 'DELIVER_ORDER') {
      const pedido = pedidos.find((p) => p.id === item.pedidoId);
      const ent = entregadores.find((e) => e.id === item.entregadorId);
      if (pedido && pedido.status !== 'ENTREGUE') {
        pedido.status = 'ENTREGUE';
        pedido.entregadorId = item.entregadorId;
        pedido.updatedAt = item.createdAt;
        if (ent) {
          const currentSaldo = Number(ent.saldoReceber || 0) || 0;
          const ganho = Number(pedido.valorEntregador || 0) || 0;
          ent.saldoReceber = (currentSaldo + ganho).toFixed(2);
          if (typeof item.lat === 'number') ent.lat = item.lat;
          if (typeof item.lng === 'number') ent.lng = item.lng;
          if (ent.status !== 'RESERVA') {
            ent.status = ent.gpsAtivo ? 'ONLINE' : 'OFFLINE';
          }
        }
      }
    }
  }

  return {
    ...safeBase,
    entregadores,
    pedidos,
  };
}

export async function flushOfflineQueue(
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>
): Promise<{
  syncedCount: number;
  remainingCount: number;
  syncedDeliveries: number;
}> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    const cur = readOfflineQueue();
    return { syncedCount: 0, remainingCount: cur.length, syncedDeliveries: 0 };
  }

  const queue = readOfflineQueue();
  if (queue.length === 0) {
    return { syncedCount: 0, remainingCount: 0, syncedDeliveries: 0 };
  }

  const remaining: OfflineQueueItem[] = [...queue];
  let syncedCount = 0;
  let syncedDeliveries = 0;

  while (remaining.length > 0) {
    const item = remaining[0];
    try {
      if (item.type === 'GPS_UPDATE') {
        await apiFetch(`/api/entregadores/${item.entregadorId}/gps`, {
          method: 'POST',
          body: JSON.stringify({
            gpsAtivo: item.gpsAtivo,
            lat: item.lat,
            lng: item.lng,
          }),
        });
      } else if (item.type === 'ACCEPT_ORDER') {
        await apiFetch(`/api/pedidos/${item.pedidoId}/status`, {
          method: 'PATCH',
          body: JSON.stringify({
            status: 'EM_ENTREGA',
            entregadorId: item.entregadorId,
          }),
        });
      } else if (item.type === 'DECLINE_ORDER') {
        await apiFetch(`/api/pedidos/${item.pedidoId}/recusar`, {
          method: 'POST',
          body: JSON.stringify({ entregadorId: item.entregadorId }),
        });
      } else if (item.type === 'CONFIRM_PICKUP') {
        await apiFetch(`/api/pedidos/${item.pedidoId}/coletado`, {
          method: 'POST',
          body: JSON.stringify({ entregadorId: item.entregadorId }),
        });
      } else if (item.type === 'ARRIVED_CUSTOMER') {
        await apiFetch(`/api/pedidos/${item.pedidoId}/chegou-cliente`, {
          method: 'POST',
          body: JSON.stringify({ entregadorId: item.entregadorId }),
        });
      } else if (item.type === 'DELIVER_ORDER') {
        if (typeof item.lat === 'number' && typeof item.lng === 'number') {
          await apiFetch(`/api/entregadores/${item.entregadorId}/gps`, {
            method: 'POST',
            body: JSON.stringify({
              gpsAtivo: true,
              lat: item.lat,
              lng: item.lng,
            }),
          }).catch(() => {});
        }
        await apiFetch(`/api/pedidos/${item.pedidoId}/status`, {
          method: 'PATCH',
          body: JSON.stringify({
            status: 'ENTREGUE',
            entregadorId: item.entregadorId,
            codigoConfirmacao: item.codigoConfirmacao,
            validarCodigo: true,
          }),
        });
        syncedDeliveries += 1;
      }

      remaining.shift();
      syncedCount += 1;
      writeOfflineQueue(remaining);
    } catch (err: unknown) {
      if (isNetworkUnavailableError(err)) {
        // Sinal caiu novamente no meio da sincronização: preserva o restante
        break;
      }
      // Erro 4xx definitivo (ex: pedido já entregue por outro ou já aceito): descarta item inválido e continua
      remaining.shift();
      writeOfflineQueue(remaining);
    }
  }

  return {
    syncedCount,
    remainingCount: remaining.length,
    syncedDeliveries,
  };
}
