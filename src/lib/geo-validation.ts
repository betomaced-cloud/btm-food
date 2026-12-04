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
