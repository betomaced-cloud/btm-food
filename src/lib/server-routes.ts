// Cálculo de distância real por rota rodoviária no servidor.
// Utiliza a Google Maps Platform Routes API (computeRouteMatrix) via proxy server-side (evita CORS CF1 e APIs legadas):
// https://developers.google.com/maps/documentation/routes/compute_route_matrix?utm_campaign=gmp_mcp_codeassist_v1_aistudio

import {
  encodePolyline6,
  simplifyPolylineForStorage,
} from './paved-route-selector.ts';

export interface RouteCoord {
  lat: number;
  lng: number;
}

export interface RouteDestinationInput {
  id: number;
  lat: number;
  lng: number;
}

export interface RouteDistanceResult {
  distanceKm: number;
  durationMin: number | null;
  source: 'google_routes' | 'osrm' | 'osrm_direct';
  avoidedDirtRoad?: boolean;
  hasDirtRoadWarning?: boolean;
}

export interface ExactRouteResult {
  distanceKm: number;
  durationMin: number | null;
  polyline6: string;
  source: 'osrm_direct';
}

export interface RouteMatrixResponse {
  results: Record<number, RouteDistanceResult>;
  errors: Record<number, string>;
  quotaExceeded: boolean;
}

interface CacheEntry {
  value: RouteDistanceResult;
  expiresAt: number;
}

const ROUTE_CACHE_TTL_MS = 1000 * 60 * 10; // 10 min em memória
const MAX_ROUTE_CACHE_ENTRIES = 5000;
const GOOGLE_LATCH_COOLDOWN_MS = 1000 * 60 * 5; // 5 min sem insistir após 429/403
const MAX_DESTS_PER_BATCH = 25;

const pairRouteCache = new Map<string, CacheEntry>();
let googleErrorLatchUntil = 0;

function setBoundedPairRouteCache(key: string, entry: CacheEntry): void {
  if (pairRouteCache.has(key)) {
    pairRouteCache.delete(key);
  } else if (pairRouteCache.size >= MAX_ROUTE_CACHE_ENTRIES) {
    const oldestKey = pairRouteCache.keys().next().value;
    if (oldestKey !== undefined) {
      pairRouteCache.delete(oldestKey);
    }
  }
  pairRouteCache.set(key, entry);
}

export function isValidServerRouteCoord(lat: unknown, lng: unknown): boolean {
  const nLat = Number(lat);
  const nLng = Number(lng);
  if (!Number.isFinite(nLat) || !Number.isFinite(nLng)) return false;
  if (Math.abs(nLat) < 0.0001 && Math.abs(nLng) < 0.0001) return false;
  if (nLat < -90 || nLat > 90 || nLng < -180 || nLng > 180) return false;
  return true;
}

function quantizeCoord(val: number, decimals = 4): string {
  return Number(val).toFixed(decimals);
}

function makePairCacheKey(origin: RouteCoord, dest: RouteCoord): string {
  return `${quantizeCoord(origin.lat, 4)},${quantizeCoord(origin.lng, 4)}->${quantizeCoord(dest.lat, 5)},${quantizeCoord(dest.lng, 5)}`;
}

function roundDistanceKm(meters: number): number {
  const km = Math.max(0, meters / 1000);
  return Math.round(km * 100) / 100;
}

function parseGoogleDurationMinutes(durationStr?: string): number | null {
  if (!durationStr || typeof durationStr !== 'string') return null;
  const match = durationStr.match(/^(\d+(?:\.\d+)?)s$/);
  if (!match) return null;
  const secs = Number(match[1]);
  if (!Number.isFinite(secs) || secs < 0) return null;
  return Math.max(1, Math.round(secs / 60));
}

function getGoogleMapsApiKey(): string {
  const key = (
    process.env.GOOGLE_MAPS_API_KEY ||
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();
  if (!key || key === 'MY_GOOGLE_MAPS_API_KEY') return '';
  return key;
}

interface GoogleMatrixElement {
  originIndex?: number;
  destinationIndex?: number;
  status?: { code?: number; message?: string };
  condition?: string;
  distanceMeters?: number;
  duration?: string;
}

async function queryGoogleRouteMatrixBatch(
  origin: RouteCoord,
  batch: RouteDestinationInput[],
  apiKey: string
): Promise<{
  results: Record<number, RouteDistanceResult>;
  quotaExceeded: boolean;
  halted: boolean;
}> {
  const results: Record<number, RouteDistanceResult> = {};
  if (batch.length === 0 || Date.now() < googleErrorLatchUntil) {
    return { results, quotaExceeded: false, halted: Date.now() < googleErrorLatchUntil };
  }

  const body = {
    origins: [
      {
        waypoint: {
          location: {
            latLng: {
              latitude: origin.lat,
              longitude: origin.lng,
            },
          },
        },
      },
    ],
    destinations: batch.map((dest) => ({
      waypoint: {
        location: {
          latLng: {
            latitude: dest.lat,
            longitude: dest.lng,
          },
        },
      },
    })),
    travelMode: 'DRIVE',
    routingPreference: 'TRAFFIC_UNAWARE',
  };

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const response = await fetch(
      'https://routes.googleapis.com/distanceMatrix/v2:computeRouteMatrix',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask':
            'originIndex,destinationIndex,duration,distanceMeters,status,condition',
          'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      }
    );
    clearTimeout(timer);

    // Guardrail obrigatório: interromper sem retry em 429, 403 ou 400
    if (response.status === 429) {
      googleErrorLatchUntil = Date.now() + GOOGLE_LATCH_COOLDOWN_MS;
      return { results, quotaExceeded: true, halted: true };
    }
    if (response.status === 403 || response.status === 400) {
      googleErrorLatchUntil = Date.now() + GOOGLE_LATCH_COOLDOWN_MS;
      return { results, quotaExceeded: false, halted: true };
    }
    if (!response.ok) {
      return { results, quotaExceeded: false, halted: false };
    }

    const payload = (await response.json()) as
      | GoogleMatrixElement[]
      | { error?: { status?: string; code?: number } };

    if (!Array.isArray(payload)) {
      if (payload?.error?.status === 'RESOURCE_EXHAUSTED' || payload?.error?.code === 429) {
        googleErrorLatchUntil = Date.now() + GOOGLE_LATCH_COOLDOWN_MS;
        return { results, quotaExceeded: true, halted: true };
      }
      return { results, quotaExceeded: false, halted: false };
    }

    for (const element of payload) {
      const destIdx = Number(element.destinationIndex);
      if (!Number.isInteger(destIdx) || destIdx < 0 || destIdx >= batch.length) {
        continue;
      }
      if (element.condition !== 'ROUTE_EXISTS') {
        continue;
      }
      const distMeters = Number(element.distanceMeters);
      if (!Number.isFinite(distMeters) || distMeters < 0) {
        continue;
      }
      const target = batch[destIdx];
      results[target.id] = {
        distanceKm: roundDistanceKm(distMeters),
        durationMin: parseGoogleDurationMinutes(element.duration),
        source: 'google_routes',
      };
    }

    return { results, quotaExceeded: false, halted: false };
  } catch {
    return { results, quotaExceeded: false, halted: false };
  }
}

async function queryOsrmTableBatch(
  origin: RouteCoord,
  batch: RouteDestinationInput[]
): Promise<Record<number, RouteDistanceResult>> {
  const results: Record<number, RouteDistanceResult> = {};
  if (batch.length === 0) return results;

  const coordParts = [
    `${origin.lng.toFixed(6)},${origin.lat.toFixed(6)}`,
    ...batch.map((d) => `${d.lng.toFixed(6)},${d.lat.toFixed(6)}`),
  ];
  const destIndices = batch.map((_, idx) => String(idx + 1)).join(';');
  const url = `https://router.project-osrm.org/table/v1/driving/${coordParts.join(';')}?sources=0&destinations=${destIndices}&annotations=distance,duration`;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'BTMFoodDelivery/1.0 (route-distance)',
        Accept: 'application/json',
      },
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!response.ok) return results;
    const data = (await response.json()) as {
      code?: string;
      distances?: Array<Array<number | null>>;
      durations?: Array<Array<number | null>>;
    };
    if (data.code !== 'Ok' || !Array.isArray(data.distances) || !Array.isArray(data.distances[0])) {
      return results;
    }

    const rowDist = data.distances[0];
    const rowDur = Array.isArray(data.durations?.[0]) ? data.durations[0] : [];
    for (let i = 0; i < batch.length; i += 1) {
      const meters = rowDist[i];
      if (typeof meters !== 'number' || !Number.isFinite(meters) || meters < 0) {
        continue;
      }
      const secs = rowDur[i];
      const durationMin =
        typeof secs === 'number' && Number.isFinite(secs) && secs >= 0
          ? Math.max(1, Math.round(secs / 60))
          : null;
      results[batch[i].id] = {
        distanceKm: roundDistanceKm(meters),
        durationMin,
        source: 'osrm',
      };
    }
    return results;
  } catch {
    return results;
  }
}

/**
 * Calcula a distância REAL por rota rodoviária de 1 origem (cliente) para N destinos (lojas).
 * Cada loja é calculada separadamente com a própria latitude/longitude cadastrada.
 * Nunca utiliza linha reta (Haversine) nem distância fixa.
 */
export async function computeRouteDistancesMatrixServer(
  origin: RouteCoord,
  destinations: RouteDestinationInput[]
): Promise<RouteMatrixResponse> {
  const results: Record<number, RouteDistanceResult> = {};
  const errors: Record<number, string> = {};
  let quotaExceeded = false;

  if (!isValidServerRouteCoord(origin.lat, origin.lng)) {
    for (const d of destinations) {
      errors[d.id] = 'Coordenadas do endereço do cliente inválidas.';
    }
    return { results, errors, quotaExceeded: false };
  }

  const now = Date.now();
  const uncached: RouteDestinationInput[] = [];
  const seenIds = new Set<number>();

  for (const dest of destinations) {
    if (seenIds.has(dest.id)) continue;
    seenIds.add(dest.id);

    if (!isValidServerRouteCoord(dest.lat, dest.lng)) {
      errors[dest.id] = 'Loja sem coordenadas válidas cadastradas.';
      continue;
    }

    // Se origem e destino forem exatamente o mesmo ponto (< 15 metros), rota é 0 km
    if (
      Math.abs(origin.lat - dest.lat) < 0.00012 &&
      Math.abs(origin.lng - dest.lng) < 0.00012
    ) {
      results[dest.id] = {
        distanceKm: 0.1,
        durationMin: 1,
        source: getGoogleMapsApiKey() ? 'google_routes' : 'osrm',
      };
      continue;
    }

    const cacheKey = makePairCacheKey(origin, dest);
    const cached = pairRouteCache.get(cacheKey);
    if (cached && cached.expiresAt > now) {
      results[dest.id] = cached.value;
      continue;
    }

    uncached.push(dest);
  }

  if (uncached.length === 0) {
    return { results, errors, quotaExceeded: false };
  }

  const apiKey = getGoogleMapsApiKey();
  const missingAfterGoogle: RouteDestinationInput[] = [];

  if (apiKey && Date.now() >= googleErrorLatchUntil) {
    let halted = false;
    for (let i = 0; i < uncached.length; i += MAX_DESTS_PER_BATCH) {
      const batch = uncached.slice(i, i + MAX_DESTS_PER_BATCH);
      if (halted) {
        missingAfterGoogle.push(...batch);
        continue;
      }
      const batchRes = await queryGoogleRouteMatrixBatch(origin, batch, apiKey);
      if (batchRes.quotaExceeded) {
        quotaExceeded = true;
      }
      if (batchRes.halted) {
        halted = true;
      }
      for (const dest of batch) {
        const hit = batchRes.results[dest.id];
        if (hit) {
          results[dest.id] = hit;
          setBoundedPairRouteCache(makePairCacheKey(origin, dest), {
            value: hit,
            expiresAt: Date.now() + ROUTE_CACHE_TTL_MS,
          });
        } else {
          missingAfterGoogle.push(dest);
        }
      }
    }
  } else {
    missingAfterGoogle.push(...uncached);
  }

  // Fallback rodoviário real via OSRM caso a chave Google não esteja ativa ou algum destino não tenha retornado
  if (missingAfterGoogle.length > 0) {
    for (let i = 0; i < missingAfterGoogle.length; i += MAX_DESTS_PER_BATCH) {
      const batch = missingAfterGoogle.slice(i, i + MAX_DESTS_PER_BATCH);
      const osrmRes = await queryOsrmTableBatch(origin, batch);
      for (const dest of batch) {
        const hit = osrmRes[dest.id];
        if (hit) {
          results[dest.id] = hit;
          setBoundedPairRouteCache(makePairCacheKey(origin, dest), {
            value: hit,
            expiresAt: Date.now() + ROUTE_CACHE_TTL_MS,
          });
        } else {
          errors[dest.id] = 'Não foi possível calcular a rota rodoviária até esta loja.';
        }
      }
    }
  }

  return { results, errors, quotaExceeded };
}

const exactRouteCache = new Map<string, { value: ExactRouteResult; expiresAt: number }>();

function setBoundedExactRouteCache(
  key: string,
  entry: { value: ExactRouteResult; expiresAt: number }
): void {
  if (exactRouteCache.has(key)) {
    exactRouteCache.delete(key);
  } else if (exactRouteCache.size >= MAX_ROUTE_CACHE_ENTRIES) {
    const oldestKey = exactRouteCache.keys().next().value;
    if (oldestKey !== undefined) {
      exactRouteCache.delete(oldestKey);
    }
  }
  exactRouteCache.set(key, entry);
}

/**
 * Calcula a rota rodoviária EXATA padrão (sem desviar por asfalto e sem Valhalla)
 * e retorna a distância, duração e polilinha compacta para ser salva junto com o pedido.
 * Assim, o frete cobrado e o traçado desenhado no mapa são sempre a mesma rota.
 */
export async function computeExactDeliveryRouteServer(
  origin: RouteCoord,
  destination: RouteCoord
): Promise<ExactRouteResult | null> {
  if (
    !isValidServerRouteCoord(origin.lat, origin.lng) ||
    !isValidServerRouteCoord(destination.lat, destination.lng)
  ) {
    return null;
  }

  if (
    Math.abs(origin.lat - destination.lat) < 0.00012 &&
    Math.abs(origin.lng - destination.lng) < 0.00012
  ) {
    return {
      distanceKm: 0.1,
      durationMin: 1,
      polyline6: encodePolyline6([
        [origin.lng, origin.lat],
        [destination.lng, destination.lat],
      ]),
      source: 'osrm_direct',
    };
  }

  const cacheKey = `exact:${makePairCacheKey(origin, destination)}`;
  const cached = exactRouteCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value;
  }

  const url = `https://router.project-osrm.org/route/v1/driving/${origin.lng.toFixed(
    6
  )},${origin.lat.toFixed(6)};${destination.lng.toFixed(6)},${destination.lat.toFixed(
    6
  )}?overview=full&geometries=geojson&steps=false`;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'BTMFoodDelivery/1.0 (exact-delivery-route)',
        Accept: 'application/json',
      },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!response.ok) return null;

    const data = (await response.json()) as {
      code?: string;
      routes?: Array<{
        distance?: number;
        duration?: number;
        geometry?: { coordinates?: [number, number][] };
      }>;
    };
    const chosen = data.routes?.[0];
    const coords = chosen?.geometry?.coordinates;
    const meters = Number(chosen?.distance);
    if (
      data.code !== 'Ok' ||
      !chosen ||
      !Array.isArray(coords) ||
      coords.length < 2 ||
      !Number.isFinite(meters) ||
      meters < 0
    ) {
      return null;
    }

    const secs = Number(chosen.duration);
    const durationMin =
      Number.isFinite(secs) && secs >= 0 ? Math.max(1, Math.round(secs / 60)) : null;
    const compact = simplifyPolylineForStorage(coords, 600);
    const result: ExactRouteResult = {
      distanceKm: roundDistanceKm(meters),
      durationMin,
      polyline6: encodePolyline6(compact),
      source: 'osrm_direct',
    };
    setBoundedExactRouteCache(cacheKey, {
      value: result,
      expiresAt: Date.now() + ROUTE_CACHE_TTL_MS,
    });
    return result;
  } catch {
    return null;
  }
}

export async function computeSingleRouteDistanceKmServer(
  origin: RouteCoord,
  destination: RouteCoord
): Promise<RouteDistanceResult | null> {
  if (!isValidServerRouteCoord(origin.lat, origin.lng) || !isValidServerRouteCoord(destination.lat, destination.lng)) {
    return null;
  }
  if (
    Math.abs(origin.lat - destination.lat) < 0.00012 &&
    Math.abs(origin.lng - destination.lng) < 0.00012
  ) {
    return {
      distanceKm: 0.1,
      durationMin: 1,
      source: 'osrm_direct',
      avoidedDirtRoad: false,
      hasDirtRoadWarning: false,
    };
  }
  const cacheKey = makePairCacheKey(origin, destination);
  const cached = pairRouteCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now() && cached.value.source === 'osrm_direct') {
    return cached.value;
  }

  // Usa sempre a mesma rota direta padrão OSRM que o mapa desenha no pedido aceito
  const exact = await computeExactDeliveryRouteServer(origin, destination);
  if (exact) {
    const out: RouteDistanceResult = {
      distanceKm: exact.distanceKm,
      durationMin: exact.durationMin,
      source: 'osrm_direct',
      avoidedDirtRoad: false,
      hasDirtRoadWarning: false,
    };
    setBoundedPairRouteCache(cacheKey, {
      value: out,
      expiresAt: Date.now() + ROUTE_CACHE_TTL_MS,
    });
    return out;
  }

  const matrix = await computeRouteDistancesMatrixServer(origin, [
    { id: 1, lat: destination.lat, lng: destination.lng },
  ]);
  return matrix.results[1] ?? null;
}
