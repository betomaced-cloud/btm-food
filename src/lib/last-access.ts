export const LAST_ACCESS_ONLINE_WINDOW_MS = 5 * 60 * 1000;
export const LAST_ACCESS_HEARTBEAT_INTERVAL_MS = 3 * 60 * 1000;
export const LAST_ACCESS_MIN_WRITE_INTERVAL_MS = 2 * 60 * 1000;

export type LastAccessSortMode =
  | 'PADRAO'
  | 'MAIS_INATIVO'
  | 'ONLINE_PRIMEIRO';

export type LastAccessFilterMode =
  | 'TODOS'
  | 'ONLINE'
  | 'OFFLINE'
  | 'INATIVO_7D'
  | 'INATIVO_30D'
  | 'SEM_REGISTRO';

export interface LastAccessInfo {
  hasRecord: boolean;
  timestampMs: number | null;
  inactiveMs: number | null;
  isOnline: boolean;
  formattedDateTime: string;
  dateTimeLabel: string;
  statusLabel: string;
}

export function parseLastAccessMs(raw: unknown): number | null {
  if (raw === null || raw === undefined || raw === '') return null;
  if (typeof raw === 'number') {
    return Number.isFinite(raw) && raw > 0 ? raw : null;
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    const ms = Date.parse(trimmed);
    return Number.isFinite(ms) && ms > 0 ? ms : null;
  }
  if (typeof raw === 'object') {
    const candidate = raw as {
      toMillis?: () => number;
      toDate?: () => Date;
      seconds?: number;
      nanoseconds?: number;
    };
    if (typeof candidate.toMillis === 'function') {
      const ms = candidate.toMillis();
      return Number.isFinite(ms) && ms > 0 ? ms : null;
    }
    if (typeof candidate.toDate === 'function') {
      const ms = candidate.toDate().getTime();
      return Number.isFinite(ms) && ms > 0 ? ms : null;
    }
    if (typeof candidate.seconds === 'number' && Number.isFinite(candidate.seconds)) {
      const ms = candidate.seconds * 1000 + Math.floor((candidate.nanoseconds ?? 0) / 1e6);
      return ms > 0 ? ms : null;
    }
  }
  return null;
}

export function formatLastAccessDateTime(ms: number): string {
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return '';
  const datePart = d.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const timePart = d.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${datePart} às ${timePart}`;
}

export function formatInactiveDuration(diffMs: number): string {
  const safeMs = Math.max(0, diffMs);
  const totalMinutes = Math.floor(safeMs / 60_000);
  if (totalMinutes < 60) {
    const mins = Math.max(1, totalMinutes);
    return `Offline há ${mins} min`;
  }
  const totalHours = Math.floor(totalMinutes / 60);
  if (totalHours < 24) {
    return `Offline há ${totalHours} h`;
  }
  const totalDays = Math.floor(totalHours / 24);
  return `Inativo há ${totalDays} ${totalDays === 1 ? 'dia' : 'dias'}`;
}

export function getLastAccessInfo(
  raw: unknown,
  nowMs: number = Date.now()
): LastAccessInfo {
  const ms = parseLastAccessMs(raw);
  if (ms === null) {
    return {
      hasRecord: false,
      timestampMs: null,
      inactiveMs: null,
      isOnline: false,
      formattedDateTime: '',
      dateTimeLabel: 'Último acesso: sem registro',
      statusLabel: 'Sem registro',
    };
  }

  const diffMs = Math.max(0, nowMs - ms);
  const formattedDateTime = formatLastAccessDateTime(ms);
  const isOnline = diffMs <= LAST_ACCESS_ONLINE_WINDOW_MS;

  return {
    hasRecord: true,
    timestampMs: ms,
    inactiveMs: diffMs,
    isOnline,
    formattedDateTime,
    dateTimeLabel: `Último acesso: ${formattedDateTime}`,
    statusLabel: isOnline ? 'Online agora' : formatInactiveDuration(diffMs),
  };
}

export function matchesLastAccessFilter(
  info: LastAccessInfo,
  filter: LastAccessFilterMode
): boolean {
  switch (filter) {
    case 'ONLINE':
      return info.isOnline;
    case 'OFFLINE':
      return info.hasRecord && !info.isOnline;
    case 'INATIVO_7D':
      return (
        info.hasRecord &&
        info.inactiveMs !== null &&
        info.inactiveMs >= 7 * 24 * 60 * 60 * 1000
      );
    case 'INATIVO_30D':
      return (
        info.hasRecord &&
        info.inactiveMs !== null &&
        info.inactiveMs >= 30 * 24 * 60 * 60 * 1000
      );
    case 'SEM_REGISTRO':
      return !info.hasRecord;
    case 'TODOS':
    default:
      return true;
  }
}

export function compareByLastAccess(
  a: LastAccessInfo,
  b: LastAccessInfo,
  mode: LastAccessSortMode
): number {
  if (mode === 'PADRAO') return 0;

  if (mode === 'MAIS_INATIVO') {
    // Contas com registro vêm ordenadas da mais inativa para a mais recente;
    // contas sem registro ficam agrupadas logo em seguida (sem inventar data).
    if (a.hasRecord && b.hasRecord) {
      return (b.inactiveMs ?? 0) - (a.inactiveMs ?? 0);
    }
    if (a.hasRecord && !b.hasRecord) return -1;
    if (!a.hasRecord && b.hasRecord) return 1;
    return 0;
  }

  // ONLINE_PRIMEIRO: quem acessou mais recentemente primeiro; sem registro por último.
  if (a.hasRecord && b.hasRecord) {
    return (a.inactiveMs ?? 0) - (b.inactiveMs ?? 0);
  }
  if (a.hasRecord && !b.hasRecord) return -1;
  if (!a.hasRecord && b.hasRecord) return 1;
  return 0;
}
