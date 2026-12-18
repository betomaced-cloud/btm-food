import { haversineKm } from '../types/btm.ts';

export interface OsrmStepLike {
  name?: string;
  ref?: string;
  distance?: number;
  duration?: number;
  mode?: string;
  maneuver?: {
    type?: string;
    modifier?: string;
    location?: [number, number];
  };
}

export interface OsrmRouteLike {
  distance?: number;
  duration?: number;
  geometry?: { coordinates?: [number, number][] };
  legs?: Array<{
    steps?: OsrmStepLike[];
  }>;
}

export type RouteSurfaceType = 'PAVED' | 'MIXED' | 'DIRT';

export interface RouteSurfaceAssessment {
  totalDistanceMeters: number;
  dirtDistanceMeters: number;
  dirtRatio: number;
  surfaceType: RouteSurfaceType;
  dirtSegmentNames: string[];
}

export interface PavedRouteSelection<T extends OsrmRouteLike = OsrmRouteLike> {
  selectedRoute: T;
  selectedIndex: number;
  avoidedDirtRoad: boolean;
  hasDirtRoadWarning: boolean;
  dirtRatio: number;
  surfaceType: RouteSurfaceType;
  savedDirtMeters: number;
}

const DIRT_ROAD_PATTERNS: RegExp[] = [
  /\bestrada\s+(de\s+)?(chao|terra|barro|cascalho)\b/i,
  /\bestrada\s+(rural|vicinal|municipal\s+nao\s+pavimentada)\b/i,
  /\b(vicinal|ramal|trilha|picada|chao\s+batido|cascalho)\b/i,
  /\b(fazenda|sitio|chacara|corrego|lavoura|serra\s+rural)\b/i,
  /\b(unpaved|gravel|dirt|mud|track|sand|earth\s+road)\b/i,
];

function normalizeRoadLabel(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

export function isLikelyDirtRoadStep(step: OsrmStepLike): boolean {
  const nameRaw = `${String(step.name ?? '')} ${String(step.ref ?? '')}`.trim();
  const normalized = normalizeRoadLabel(nameRaw);
  if (normalized && DIRT_ROAD_PATTERNS.some((re) => re.test(normalized))) {
    return true;
  }

  // Segmento sem nome longo com velocidade média muito baixa (< 18 km/h)
  // costuma representar estrada rural/track não pavimentada no OpenStreetMap/OSRM
  const dist = Number(step.distance ?? 0);
  const dur = Number(step.duration ?? 0);
  if (!normalized && Number.isFinite(dist) && Number.isFinite(dur) && dist >= 180 && dur > 0) {
    const speedKmh = (dist / dur) * 3.6;
    if (speedKmh > 0 && speedKmh < 18) {
      return true;
    }
  }
  return false;
}

export function assessOsrmRouteSurface(route: OsrmRouteLike): RouteSurfaceAssessment {
  const steps: OsrmStepLike[] = [];
  for (const leg of route.legs ?? []) {
    if (Array.isArray(leg.steps)) {
      steps.push(...leg.steps);
    }
  }

  let stepTotal = 0;
  let dirtMeters = 0;
  const dirtNames = new Set<string>();

  for (const step of steps) {
    const d = typeof step.distance === 'number' && Number.isFinite(step.distance) ? Math.max(0, step.distance) : 0;
    stepTotal += d;
    if (d > 0 && isLikelyDirtRoadStep(step)) {
      dirtMeters += d;
      const label = String(step.name ?? '').trim();
      if (label) dirtNames.add(label);
    }
  }

  const routeTotal =
    typeof route.distance === 'number' && Number.isFinite(route.distance) && route.distance > 0
      ? route.distance
      : stepTotal;
  const denom = Math.max(1, routeTotal);
  const dirtRatio = Math.min(1, Math.max(0, dirtMeters / denom));

  const surfaceType: RouteSurfaceType =
    dirtRatio <= 0.05 && dirtMeters < 80
      ? 'PAVED'
      : dirtRatio >= 0.45
      ? 'DIRT'
      : 'MIXED';

  return {
    totalDistanceMeters: routeTotal,
    dirtDistanceMeters: Math.round(dirtMeters),
    dirtRatio,
    surfaceType,
    dirtSegmentNames: Array.from(dirtNames),
  };
}

/**
 * Avalia todas as rotas alternativas retornadas pelo OSRM e prioriza rotas
 * pavimentadas (asfalto/calçamento), evitando atalhos por estrada de chão/terra
 * sempre que o desvio pavimentado estiver dentro do limite operacional seguro.
 */
export function selectBestPavedOsrmRoute<T extends OsrmRouteLike>(
  routes: T[],
  options?: {
    avoidDirtRoads?: boolean;
    maxDetourRatio?: number;
    maxDetourExtraKm?: number;
  }
): PavedRouteSelection<T> | null {
  if (!Array.isArray(routes) || routes.length === 0) return null;

  const avoidDirtRoads = options?.avoidDirtRoads !== false;
  const maxDetourRatio = options?.maxDetourRatio ?? 1.5;
  const maxDetourExtraMeters = (options?.maxDetourExtraKm ?? 4.0) * 1000;

  const evaluated = routes.map((route, index) => ({
    route,
    index,
    assessment: assessOsrmRouteSurface(route),
  }));

  const primary = evaluated[0];
  if (!avoidDirtRoads || evaluated.length === 1 || primary.assessment.surfaceType === 'PAVED') {
    return {
      selectedRoute: primary.route,
      selectedIndex: 0,
      avoidedDirtRoad: false,
      hasDirtRoadWarning: primary.assessment.surfaceType !== 'PAVED',
      dirtRatio: primary.assessment.dirtRatio,
      surfaceType: primary.assessment.surfaceType,
      savedDirtMeters: 0,
    };
  }

  const primaryDist = Math.max(1, primary.assessment.totalDistanceMeters);
  let best = primary;

  for (let i = 1; i < evaluated.length; i += 1) {
    const cand = evaluated[i];
    const candDist = Math.max(1, cand.assessment.totalDistanceMeters);
    const detourRatio = candDist / primaryDist;
    const extraMeters = candDist - primaryDist;

    // Aceita desvio pavimentado razoável (até 50% ou +4 km) para fugir da estrada de chão
    if (detourRatio > maxDetourRatio && extraMeters > maxDetourExtraMeters) {
      continue;
    }

    const materiallyLessDirt =
      cand.assessment.dirtDistanceMeters + 80 < best.assessment.dirtDistanceMeters &&
      cand.assessment.dirtRatio + 0.08 < best.assessment.dirtRatio;
    const bothPavedAndShorter =
      cand.assessment.surfaceType === 'PAVED' &&
      best.assessment.surfaceType === 'PAVED' &&
      candDist < best.assessment.totalDistanceMeters;

    if (materiallyLessDirt || bothPavedAndShorter) {
      best = cand;
    }
  }

  const avoidedDirtRoad = best.index !== 0;
  const savedDirtMeters = Math.max(
    0,
    primary.assessment.dirtDistanceMeters - best.assessment.dirtDistanceMeters
  );

  return {
    selectedRoute: best.route,
    selectedIndex: best.index,
    avoidedDirtRoad,
    hasDirtRoadWarning: best.assessment.surfaceType !== 'PAVED',
    dirtRatio: best.assessment.dirtRatio,
    surfaceType: best.assessment.surfaceType,
    savedDirtMeters,
  };
}

/**
 * Calcula a distância restante REAL ao longo de uma polilinha de ruas já salva
 * em cache offline, evitando que a distância caia para linha reta (Haversine)
 * quando o sinal de internet oscila.
 */
export function computeRemainingPolylineKm(
  coordinates: [number, number][],
  origin: { lat: number; lng: number }
): number {
  if (!Array.isArray(coordinates) || coordinates.length < 2) {
    return 0;
  }

  let closestIdx = 0;
  let closestDistKm = Infinity;
  for (let i = 0; i < coordinates.length; i += 1) {
    const [lng, lat] = coordinates[i];
    const d = haversineKm(origin.lat, origin.lng, lat, lng);
    if (d < closestDistKm) {
      closestDistKm = d;
      closestIdx = i;
    }
  }

  let remainingKm = closestDistKm;
  for (let i = closestIdx; i < coordinates.length - 1; i += 1) {
    const [lngA, latA] = coordinates[i];
    const [lngB, latB] = coordinates[i + 1];
    remainingKm += haversineKm(latA, lngA, latB, lngB);
  }
  return Math.max(0.05, Math.round(remainingKm * 100) / 100);
}
