// Utilitários puros para validar coordenadas reais de lojas e entregadores
// e eliminar qualquer coordenada de exemplo/placeholder (como o antigo padrão de Alegre-ES).

const LEGACY_ALEGRE_LAT = -20.7631;
const LEGACY_ALEGRE_LNG = -41.5331;
const LEGACY_TOLERANCE_DEG = 0.0008;

function normalizeGeoText(value: string | null | undefined): string {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

/**
 * Verifica se um par de coordenadas é um número finito válido dentro do globo e diferente de (0, 0).
 */
export function isValidNonZeroCoords(
  lat: number | null | undefined,
  lng: number | null | undefined
): boolean {
  if (typeof lat !== 'number' || typeof lng !== 'number') return false;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return false;
  if (Math.abs(lat) < 0.0001 && Math.abs(lng) < 0.0001) return false;
  return true;
}

/**
 * Verifica se as coordenadas batem exatamente com o antigo placeholder fixo de Alegre-ES (-20.7631, -41.5331).
 */
export function isExactLegacyAlegreCoords(
  lat: number | null | undefined,
  lng: number | null | undefined
): boolean {
  if (!isValidNonZeroCoords(lat, lng)) return false;
  return (
    Math.abs((lat as number) - LEGACY_ALEGRE_LAT) <= LEGACY_TOLERANCE_DEG &&
    Math.abs((lng as number) - LEGACY_ALEGRE_LNG) <= LEGACY_TOLERANCE_DEG
  );
}

/**
 * Determina se uma loja está com o antigo placeholder de Alegre-ES em vez da sua localização real.
 * Se a loja realmente for cadastrada na cidade de Alegre, retorna false (é uma loja real de Alegre).
 */
export function isLegacyStorePlaceholderCoords(params: {
  lat: number | null | undefined;
  lng: number | null | undefined;
  cidade?: string | null;
  endereco?: string | null;
}): boolean {
  if (!isValidNonZeroCoords(params.lat, params.lng)) return true;
  if (!isExactLegacyAlegreCoords(params.lat, params.lng)) return false;

  const cidadeNorm = normalizeGeoText(params.cidade);
  const enderecoNorm = normalizeGeoText(params.endereco);

  // Se o cadastro realmente menciona Alegre, pode ser uma loja real em Alegre.
  // Se menciona outra cidade (ou não informa Alegre), a coordenada -20.7631/-41.5331 é apenas o antigo exemplo.
  const isActuallyAlegre =
    cidadeNorm.includes('alegre') || enderecoNorm.includes('alegre');
  return !isActuallyAlegre;
}

/**
 * Determina se a coordenada de um entregador é um fix de GPS real (não placeholder antigo).
 */
export function hasRealDriverGpsCoords(params: {
  lat: number | null | undefined;
  lng: number | null | undefined;
  gpsAtivo?: boolean;
  gpsUpdatedAt?: string | Date | null;
  firestoreUpdatedMs?: number | null;
}): boolean {
  if (!isValidNonZeroCoords(params.lat, params.lng)) return false;
  const hasLiveTimestamp =
    Boolean(params.gpsUpdatedAt) ||
    (typeof params.firestoreUpdatedMs === 'number' &&
      Number.isFinite(params.firestoreUpdatedMs) &&
      params.firestoreUpdatedMs > 0);

  // Se nunca recebeu timestamp de GPS real e está no ponto exato do antigo exemplo de Alegre, ignora
  if (!hasLiveTimestamp && isExactLegacyAlegreCoords(params.lat, params.lng)) {
    return false;
  }
  return true;
}

/**
 * Verifica se o endereço/cidade informado tem texto real suficiente para geocodificação.
 */
export function hasRealAddressText(params: {
  endereco?: string | null;
  cidade?: string | null;
}): boolean {
  const clean = (v?: string | null) => {
    const n = normalizeGeoText(v);
    if (!n || n === 'nao informado' || n === 'n/a' || n === '-') return '';
    return n;
  };
  return Boolean(clean(params.endereco) || clean(params.cidade));
}

/**
 * Tempo máximo sem batimento real de GPS para um entregador ser considerado ONLINE.
 * O app do entregador envia heartbeat contínuo (10s em primeiro plano e keep-alive ao voltar/em pausa breve).
 * 5 minutos tolera tela bloqueada, troca de app e oscilações de sinal 4G/interior sem derrubar o entregador para OFFLINE nos outros apps.
 */
export const DRIVER_ONLINE_HEARTBEAT_TTL_MS = 5 * 60 * 1000;

export function parseTimestampToMs(
  value:
    | string
    | Date
    | number
    | { toMillis?: () => number; toDate?: () => Date; seconds?: number; nanoseconds?: number }
    | null
    | undefined
): number | null {
  if (value === null || value === undefined) return null;
  if (typeof value === 'number') {
    return Number.isFinite(value) && value > 0 ? value : null;
  }
  if (value instanceof Date) {
    const ms = value.getTime();
    return Number.isFinite(ms) && ms > 0 ? ms : null;
  }
  if (typeof value === 'string') {
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  }
  if (typeof value === 'object') {
    if (typeof value.toMillis === 'function') {
      const ms = value.toMillis();
      return Number.isFinite(ms) && ms > 0 ? ms : null;
    }
    if (typeof value.toDate === 'function') {
      const ms = value.toDate().getTime();
      return Number.isFinite(ms) && ms > 0 ? ms : null;
    }
    if (typeof value.seconds === 'number' && Number.isFinite(value.seconds)) {
      const ms =
        value.seconds * 1000 +
        Math.floor((typeof value.nanoseconds === 'number' ? value.nanoseconds : 0) / 1e6);
      return Number.isFinite(ms) && ms > 0 ? ms : null;
    }
  }
  return null;
}

/**
 * Retorna true somente se o último batimento de GPS estiver dentro da janela ativa.
 * Permite até 3 min de folga futura para diferenças de relógio entre celular do entregador e painel ADM/Loja.
 */
export function isDriverHeartbeatFresh(
  updatedAt:
    | string
    | Date
    | number
    | { toMillis?: () => number; toDate?: () => Date; seconds?: number; nanoseconds?: number }
    | null
    | undefined,
  nowMs: number = Date.now(),
  ttlMs: number = DRIVER_ONLINE_HEARTBEAT_TTL_MS
): boolean {
  const ts = parseTimestampToMs(updatedAt);
  if (ts === null) return false;
  const ageMs = nowMs - ts;
  return ageMs >= -180_000 && ageMs <= ttlMs;
}

export type EffectiveDriverPresenceStatus =
  | 'ONLINE'
  | 'EM_ROTA'
  | 'OFFLINE'
  | 'RESERVA';

/**
 * Calcula o status efetivo real de um entregador levando em conta o batimento do GPS.
 * Um entregador marcado como ONLINE no banco, mas sem atualização recente de GPS,
 * é tratado como OFFLINE para evitar entregadores "fantasmas" no ADM e no mapa.
 */
export function getEffectiveDriverStatus(
  ent: {
    status: string;
    gpsAtivo?: boolean | null;
    gpsUpdatedAt?: string | Date | number | null;
    ultimaAtividadeEm?: string | Date | number | null;
  },
  nowMs: number = Date.now(),
  ttlMs: number = DRIVER_ONLINE_HEARTBEAT_TTL_MS
): EffectiveDriverPresenceStatus {
  if (ent.status === 'RESERVA') return 'RESERVA';
  if (ent.status === 'EM_ROTA') return 'EM_ROTA';
  const latestBeat = ent.gpsUpdatedAt ?? ent.ultimaAtividadeEm ?? null;
  if (
    ent.status === 'ONLINE' &&
    Boolean(ent.gpsAtivo) &&
    isDriverHeartbeatFresh(latestBeat, nowMs, ttlMs)
  ) {
    return 'ONLINE';
  }
  return 'OFFLINE';
}

/**
 * Helper único compartilhado entre App do Entregador, App da Loja e Painel ADM
 * para determinar se o entregador está efetivamente ONLINE (ou EM_ROTA) no momento.
 */
export function isDriverEffectivelyOnline(
  ent:
    | {
        status: string;
        gpsAtivo?: boolean | null;
        gpsUpdatedAt?: string | Date | number | null;
        ultimaAtividadeEm?: string | Date | number | null;
      }
    | null
    | undefined,
  nowMs: number = Date.now(),
  ttlMs: number = DRIVER_ONLINE_HEARTBEAT_TTL_MS
): boolean {
  if (!ent) return false;
  const eff = getEffectiveDriverStatus(ent, nowMs, ttlMs);
  return eff === 'ONLINE' || eff === 'EM_ROTA';
}

/**
 * Retorna true apenas se o entregador estiver realmente ONLINE (ou EM_ROTA com GPS ativo),
 * com coordenadas válidas e batimento recente dentro do TTL.
 */
export function isDriverTrulyOnlineWithLiveGps(
  ent: {
    status: string;
    gpsAtivo?: boolean | null;
    gpsUpdatedAt?: string | Date | number | null;
    lat?: number | null;
    lng?: number | null;
  },
  nowMs: number = Date.now(),
  ttlMs: number = DRIVER_ONLINE_HEARTBEAT_TTL_MS
): boolean {
  if (ent.status !== 'ONLINE' && ent.status !== 'EM_ROTA') return false;
  if (!ent.gpsAtivo) return false;
  if (!isDriverHeartbeatFresh(ent.gpsUpdatedAt, nowMs, ttlMs)) return false;
  return hasRealDriverGpsCoords({
    lat: ent.lat,
    lng: ent.lng,
    gpsAtivo: true,
    gpsUpdatedAt:
      typeof ent.gpsUpdatedAt === 'number'
        ? new Date(ent.gpsUpdatedAt)
        : ent.gpsUpdatedAt,
  });
}

/**
 * Formata o tempo decorrido desde a última atualização de GPS de forma legível.
 */
export function formatGpsElapsed(
  updatedAt: string | Date | number | null | undefined,
  nowMs: number = Date.now()
): string | null {
  const ts = parseTimestampToMs(updatedAt);
  if (ts === null) return null;
  const diffSec = Math.max(0, Math.round((nowMs - ts) / 1000));
  if (diffSec < 15) return 'agora mesmo';
  if (diffSec < 60) return `há ${diffSec}s`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `há ${diffMin} min`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `há ${diffHours}h`;
  const diffDays = Math.floor(diffHours / 24);
  return `há ${diffDays}d`;
}

