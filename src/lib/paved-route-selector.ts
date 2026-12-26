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

export function isDirtRoadLabel(nameRaw: string): boolean {
  const normalized = normalizeRoadLabel(nameRaw);
  return Boolean(normalized && DIRT_ROAD_PATTERNS.some((re) => re.test(normalized)));
}

export function isLikelyDirtRoadStep(step: OsrmStepLike): boolean {
  const nameRaw = `${String(step.name ?? '')} ${String(step.ref ?? '')}`.trim();
  const normalized = normalizeRoadLabel(nameRaw);
  if (isDirtRoadLabel(nameRaw)) {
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
  const maxDetourRatio = options?.maxDetourRatio ?? 2.0;
  const maxDetourExtraMeters = (options?.maxDetourExtraKm ?? 6.0) * 1000;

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

export interface ValhallaManeuverLike {
  type?: number;
  instruction?: string;
  street_names?: string[];
  begin_street_names?: string[];
  length?: number; // km
  time?: number; // seconds
  begin_shape_index?: number;
  end_shape_index?: number;
  rough?: boolean;
  travel_mode?: string;
}

export interface ValhallaTripLike {
  summary?: {
    length?: number; // km
    time?: number; // seconds
  };
  legs?: Array<{
    shape?: string;
    maneuvers?: ValhallaManeuverLike[];
  }>;
}

export interface ValhallaRouteSelection<T extends ValhallaTripLike = ValhallaTripLike> {
  selectedTrip: T;
  selectedIndex: number;
  avoidedDirtRoad: boolean;
  hasDirtRoadWarning: boolean;
  dirtMeters: number;
  dirtRatio: number;
  surfaceType: RouteSurfaceType;
}

/**
 * Decodifica polilinha Valhalla (precisão 1e6) para coordenadas [lng, lat] do MapLibre.
 */
export function decodePolyline6(encoded: string): [number, number][] {
  if (!encoded || typeof encoded !== 'string') return [];
  const coordinates: [number, number][] = [];
  let index = 0;
  let lat = 0;
  let lng = 0;
  const len = encoded.length;

  while (index < len) {
    let result = 0;
    let shift = 0;
    let b: number;
    do {
      if (index >= len) return coordinates;
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    lat += result & 1 ? ~(result >> 1) : result >> 1;

    result = 0;
    shift = 0;
    do {
      if (index >= len) return coordinates;
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    lng += result & 1 ? ~(result >> 1) : result >> 1;

    coordinates.push([lng * 1e-6, lat * 1e-6]);
  }
  return coordinates;
}

/**
 * Codifica coordenadas [lng, lat] em polilinha com precisão 1e6 (compacta para salvar no Firestore).
 */
export function encodePolyline6(coordinates: [number, number][]): string {
  if (!Array.isArray(coordinates) || coordinates.length < 2) return '';

  const encodeValue = (value: number): string => {
    let v = value < 0 ? ~(value << 1) : value << 1;
    let out = '';
    while (v >= 0x20) {
      out += String.fromCharCode((0x20 | (v & 0x1f)) + 63);
      v >>= 5;
    }
    out += String.fromCharCode(v + 63);
    return out;
  };

  let prevLat = 0;
  let prevLng = 0;
  let result = '';

  for (const pt of coordinates) {
    if (!Array.isArray(pt) || pt.length < 2) continue;
    const lng = Number(pt[0]);
    const lat = Number(pt[1]);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;

    const iLat = Math.round(lat * 1e6);
    const iLng = Math.round(lng * 1e6);
    result += encodeValue(iLat - prevLat);
    result += encodeValue(iLng - prevLng);
    prevLat = iLat;
    prevLng = iLng;
  }

  return result;
}

/**
 * Limita a quantidade de pontos preservando origem e destino exatos para manter
 * o desenho da rota leve dentro do documento do pedido no Firestore.
 */
export function simplifyPolylineForStorage(
  coordinates: [number, number][],
  maxPoints = 600
): [number, number][] {
  if (!Array.isArray(coordinates) || coordinates.length === 0) return [];
  const valid = coordinates.filter(
    (pt): pt is [number, number] =>
      Array.isArray(pt) &&
      pt.length >= 2 &&
      Number.isFinite(Number(pt[0])) &&
      Number.isFinite(Number(pt[1]))
  );
  if (valid.length <= maxPoints || maxPoints < 2) {
    return valid;
  }

  const out: [number, number][] = [valid[0]];
  const step = (valid.length - 1) / (maxPoints - 1);
  for (let i = 1; i < maxPoints - 1; i += 1) {
    out.push(valid[Math.round(i * step)]);
  }
  out.push(valid[valid.length - 1]);
  return out;
}

/**
 * Calcula o comprimento total (km) de uma polilinha [lng, lat][].
 */
export function computePolylineLengthKm(coordinates: [number, number][]): number {
  if (!Array.isArray(coordinates) || coordinates.length < 2) return 0;
  let totalKm = 0;
  for (let i = 0; i < coordinates.length - 1; i += 1) {
    const [lngA, latA] = coordinates[i];
    const [lngB, latB] = coordinates[i + 1];
    if (
      Number.isFinite(latA) &&
      Number.isFinite(lngA) &&
      Number.isFinite(latB) &&
      Number.isFinite(lngB)
    ) {
      totalKm += haversineKm(latA, lngA, latB, lngB);
    }
  }
  return Math.round(totalKm * 100) / 100;
}

function assessValhallaTripSurface(trip: ValhallaTripLike): {
  totalMeters: number;
  dirtMeters: number;
  dirtRatio: number;
  surfaceType: RouteSurfaceType;
} {
  const maneuvers = trip.legs?.[0]?.maneuvers ?? [];
  let sumMeters = 0;
  let dirtMeters = 0;

  for (const m of maneuvers) {
    const segMeters =
      typeof m.length === 'number' && Number.isFinite(m.length) ? Math.max(0, m.length * 1000) : 0;
    sumMeters += segMeters;
    const streets = [
      ...(Array.isArray(m.street_names) ? m.street_names : []),
      ...(Array.isArray(m.begin_street_names) ? m.begin_street_names : []),
    ].join(' ');
    if (segMeters > 0 && (m.rough === true || isDirtRoadLabel(streets))) {
      dirtMeters += segMeters;
    }
  }

  const totalMeters =
    typeof trip.summary?.length === 'number' &&
    Number.isFinite(trip.summary.length) &&
    trip.summary.length > 0
      ? trip.summary.length * 1000
      : sumMeters;
  const denom = Math.max(1, totalMeters);
  const dirtRatio = Math.min(1, Math.max(0, dirtMeters / denom));
  const surfaceType: RouteSurfaceType =
    dirtRatio <= 0.05 && dirtMeters < 80
      ? 'PAVED'
      : dirtRatio >= 0.45
      ? 'DIRT'
      : 'MIXED';

  return {
    totalMeters,
    dirtMeters: Math.round(dirtMeters),
    dirtRatio,
    surfaceType,
  };
}

/**
 * Seleciona a melhor rota Valhalla priorizando asfalto/pavimentação.
 * Como o roteador Valhalla já é chamado com `exclude_unpaved: true` e `use_tracks: 0`,
 * a rota principal (index 0) já evita estradas de chão no meio do trajeto;
 * só troca para alternativa se ela tiver substancialmente menos trecho de chão/rough.
 */
export function selectBestPavedValhallaTrip<T extends ValhallaTripLike>(
  trips: T[],
  options?: { maxDetourRatio?: number; maxDetourExtraKm?: number }
): ValhallaRouteSelection<T> | null {
  if (!Array.isArray(trips) || trips.length === 0) return null;

  const maxDetourRatio = options?.maxDetourRatio ?? 2.0;
  const maxDetourExtraMeters = (options?.maxDetourExtraKm ?? 6.0) * 1000;

  const evaluated = trips.map((trip, index) => ({
    trip,
    index,
    assessment: assessValhallaTripSurface(trip),
  }));

  const primary = evaluated[0];
  let best = primary;

  if (primary.assessment.dirtMeters >= 80 && evaluated.length > 1) {
    const primaryDist = Math.max(1, primary.assessment.totalMeters);
    for (let i = 1; i < evaluated.length; i += 1) {
      const cand = evaluated[i];
      const candDist = Math.max(1, cand.assessment.totalMeters);
      const detourRatio = candDist / primaryDist;
      const extraMeters = candDist - primaryDist;
      if (detourRatio > maxDetourRatio && extraMeters > maxDetourExtraMeters) {
        continue;
      }

      const fullyPavedUpgrade =
        cand.assessment.surfaceType === 'PAVED' && best.assessment.surfaceType !== 'PAVED';
      const materiallyLessDirt =
        cand.assessment.dirtMeters + Math.max(150, best.assessment.dirtMeters * 0.1) <
        best.assessment.dirtMeters;

      if (fullyPavedUpgrade || materiallyLessDirt) {
        best = cand;
      }
    }
  }

  return {
    selectedTrip: best.trip,
    selectedIndex: best.index,
    avoidedDirtRoad: best.index !== 0,
    hasDirtRoadWarning: best.assessment.surfaceType !== 'PAVED',
    dirtMeters: best.assessment.dirtMeters,
    dirtRatio: best.assessment.dirtRatio,
    surfaceType: best.assessment.surfaceType,
  };
}

