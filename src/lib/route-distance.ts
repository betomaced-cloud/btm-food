// Cliente de cálculo de distância REAL pela rota rodoviária (nunca linha reta / Haversine).
// Chama o proxy server-side /api/rotas/distancias (Google Routes API computeRouteMatrix)
// e em modo estático puro utiliza roteamento rodoviário OSRM com cache, deduplicação e trava de erros.

import { isBackendApiUnavailable } from './runtime-mode.ts';
import {
  decodePolyline6,
  encodePolyline6,
  simplifyPolylineForStorage,
} from './paved-route-selector.ts';

export interface RouteLatLng {
  lat: number;
  lng: number;
}

export interface RouteStoreTarget {
  id: number;
  lat: number;
  lng: number;
}

export interface StoreRouteDistanceEntry {
  distanceKm: number;
  durationMin: number | null;
  source: 'google_routes' | 'osrm';
  calculatedAt: number;
}

export interface StoreRouteBatchResult {
  distances: Record<number, StoreRouteDistanceEntry>;
  errors: Record<number, string>;
  quotaExceeded: boolean;
}

const CLIENT_CACHE_TTL_MS = 1000 * 60 * 10; // 10 min em memória
const FAILURE_LATCH_MS = 1000 * 60 * 2; // 2 min sem retry automático após 429/403/400
const MAX_OSRM_BATCH = 25;

const pairCache = new Map<string, StoreRouteDistanceEntry>();
const failedRequestLatch = new Map<string, number>();
const inFlightRequests = new Map<string, Promise<StoreRouteBatchResult>>();

export function isValidRouteCoord(lat: unknown, lng: unknown): boolean {
  const nLat = Number(lat);
  const nLng = Number(lng);
  if (!Number.isFinite(nLat) || !Number.isFinite(nLng)) return false;
  if (Math.abs(nLat) < 0.0001 && Math.abs(nLng) < 0.0001) return false;
  if (nLat < -90 || nLat > 90 || nLng < -180 || nLng > 180) return false;
  return true;
}

export function buildRouteCacheKey(origin: RouteLatLng, dest: RouteLatLng): string {
  return `${Number(origin.lat).toFixed(4)},${Number(origin.lng).toFixed(4)}->${Number(dest.lat).toFixed(5)},${Number(dest.lng).toFixed(5)}`;
}

function roundKm(meters: number): number {
  return Math.round(Math.max(0, meters / 1000) * 100) / 100;
}

function notifyGmpQuotaExceeded(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
}

async function queryOsrmClientBatch(
  origin: RouteLatLng,
  batch: RouteStoreTarget[],
  signal?: AbortSignal
): Promise<Record<number, StoreRouteDistanceEntry>> {
  const out: Record<number, StoreRouteDistanceEntry> = {};
  if (batch.length === 0) return out;

  const coordParts = [
    `${origin.lng.toFixed(6)},${origin.lat.toFixed(6)}`,
    ...batch.map((d) => `${d.lng.toFixed(6)},${d.lat.toFixed(6)}`),
  ];
  const destIndices = batch.map((_, idx) => String(idx + 1)).join(';');
  const url = `https://router.project-osrm.org/table/v1/driving/${coordParts.join(';')}?sources=0&destinations=${destIndices}&annotations=distance,duration`;

  try {
    const controller = new AbortController();
    const timer =
      typeof window !== 'undefined'
        ? window.setTimeout(() => controller.abort(), 8000)
        : setTimeout(() => controller.abort(), 8000);
    if (signal) {
      if (signal.aborted) controller.abort();
      else signal.addEventListener('abort', () => controller.abort(), { once: true });
    }
    const resp = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (typeof window !== 'undefined') window.clearTimeout(timer as number);
    else clearTimeout(timer);

    if (!resp.ok) return out;
    const data = (await resp.json()) as {
      code?: string;
      distances?: Array<Array<number | null>>;
      durations?: Array<Array<number | null>>;
    };
    if (data.code !== 'Ok' || !Array.isArray(data.distances?.[0])) {
      return out;
    }

    const rowDist = data.distances[0];
    const rowDur = Array.isArray(data.durations?.[0]) ? data.durations[0] : [];
    const now = Date.now();
    for (let i = 0; i < batch.length; i += 1) {
      const meters = rowDist[i];
      if (typeof meters !== 'number' || !Number.isFinite(meters) || meters < 0) {
        continue;
      }
      const secs = rowDur[i];
      out[batch[i].id] = {
        distanceKm: roundKm(meters),
        durationMin:
          typeof secs === 'number' && Number.isFinite(secs) && secs >= 0
            ? Math.max(1, Math.round(secs / 60))
            : null,
        source: 'osrm',
        calculatedAt: now,
      };
    }
    return out;
  } catch {
    return out;
  }
}

async function requestServerRouteMatrix(
  origin: RouteLatLng,
  destinations: RouteStoreTarget[],
  signal?: AbortSignal
): Promise<{
  ok: boolean;
  distances: Record<number, StoreRouteDistanceEntry>;
  errors: Record<number, string>;
  quotaExceeded: boolean;
  hardStop: boolean;
}> {
  if (isBackendApiUnavailable()) {
    return { ok: false, distances: {}, errors: {}, quotaExceeded: false, hardStop: false };
  }

  try {
    const resp = await fetch('/api/rotas/distancias', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        origin: { lat: origin.lat, lng: origin.lng },
        destinations: destinations.map((d) => ({ id: d.id, lat: d.lat, lng: d.lng })),
      }),
      signal,
    });

    if (resp.status === 429) {
      notifyGmpQuotaExceeded();
      return { ok: false, distances: {}, errors: {}, quotaExceeded: true, hardStop: true };
    }
    if (resp.status === 403 || resp.status === 400) {
      return { ok: false, distances: {}, errors: {}, quotaExceeded: false, hardStop: true };
    }

    const contentType = resp.headers.get('content-type') || '';
    if (!resp.ok || !contentType.includes('application/json')) {
      return { ok: false, distances: {}, errors: {}, quotaExceeded: false, hardStop: false };
    }

    const json = (await resp.json()) as {
      results?: Record<
        string,
        { distanceKm: number; durationMin: number | null; source: 'google_routes' | 'osrm' }
      >;
      errors?: Record<string, string>;
      quotaExceeded?: boolean;
    };

    if (json.quotaExceeded) {
      notifyGmpQuotaExceeded();
    }

    const distances: Record<number, StoreRouteDistanceEntry> = {};
    const errors: Record<number, string> = {};
    const now = Date.now();

    if (json.results && typeof json.results === 'object') {
      for (const [idKey, val] of Object.entries(json.results)) {
        const numId = Number(idKey);
        if (
          Number.isFinite(numId) &&
          val &&
          typeof val.distanceKm === 'number' &&
          Number.isFinite(val.distanceKm)
        ) {
          distances[numId] = {
            distanceKm: Math.round(Math.max(0, val.distanceKm) * 100) / 100,
            durationMin:
              typeof val.durationMin === 'number' && Number.isFinite(val.durationMin)
                ? val.durationMin
                : null,
            source: val.source === 'google_routes' ? 'google_routes' : 'osrm',
            calculatedAt: now,
          };
        }
      }
    }

    if (json.errors && typeof json.errors === 'object') {
      for (const [idKey, msg] of Object.entries(json.errors)) {
        const numId = Number(idKey);
        if (Number.isFinite(numId) && typeof msg === 'string') {
          errors[numId] = msg;
        }
      }
    }

    return {
      ok: true,
      distances,
      errors,
      quotaExceeded: Boolean(json.quotaExceeded),
      hardStop: false,
    };
  } catch {
    return { ok: false, distances: {}, errors: {}, quotaExceeded: false, hardStop: false };
  }
}

/**
 * Busca a distância REAL pela rota rodoviária do endereço do cliente até CADA loja separadamente.
 * Usa deduplicação por requisição, cache em memória e trava de erro para evitar loops.
 */
export async function fetchStoreRouteDistances(
  origin: RouteLatLng,
  stores: RouteStoreTarget[],
  signal?: AbortSignal
): Promise<StoreRouteBatchResult> {
  const distances: Record<number, StoreRouteDistanceEntry> = {};
  const errors: Record<number, string> = {};

  if (!isValidRouteCoord(origin.lat, origin.lng)) {
    for (const s of stores) {
      errors[s.id] = 'Endereço do cliente sem coordenadas válidas.';
    }
    return { distances, errors, quotaExceeded: false };
  }

  const now = Date.now();
  const toFetch: RouteStoreTarget[] = [];
  const seen = new Set<number>();

  for (const s of stores) {
    if (seen.has(s.id)) continue;
    seen.add(s.id);

    if (!isValidRouteCoord(s.lat, s.lng)) {
      errors[s.id] = 'Localização da loja não cadastrada no mapa.';
      continue;
    }

    if (
      Math.abs(origin.lat - s.lat) < 0.00012 &&
      Math.abs(origin.lng - s.lng) < 0.00012
    ) {
      distances[s.id] = {
        distanceKm: 0.1,
        durationMin: 1,
        source: 'osrm',
        calculatedAt: now,
      };
      continue;
    }

    const pairKey = buildRouteCacheKey(origin, s);
    const cached = pairCache.get(pairKey);
    if (cached && now - cached.calculatedAt < CLIENT_CACHE_TTL_MS) {
      distances[s.id] = cached;
      continue;
    }

    toFetch.push(s);
  }

  if (toFetch.length === 0) {
    return { distances, errors, quotaExceeded: false };
  }

  const batchKey = `${origin.lat.toFixed(4)},${origin.lng.toFixed(4)}|${toFetch
    .map((s) => `${s.id}:${s.lat.toFixed(5)},${s.lng.toFixed(5)}`)
    .sort()
    .join(';')}`;

  const latchUntil = failedRequestLatch.get(batchKey);
  if (latchUntil && latchUntil > now) {
    for (const s of toFetch) {
      errors[s.id] = 'Não foi possível calcular a rota agora. Tente novamente em instantes.';
    }
    return { distances, errors, quotaExceeded: false };
  }

  const existingPromise = inFlightRequests.get(batchKey);
  if (existingPromise) {
    const shared = await existingPromise;
    return {
      distances: { ...distances, ...shared.distances },
      errors: { ...errors, ...shared.errors },
      quotaExceeded: shared.quotaExceeded,
    };
  }

  const runPromise = (async (): Promise<StoreRouteBatchResult> => {
    const fetchedDistances: Record<number, StoreRouteDistanceEntry> = {};
    const fetchedErrors: Record<number, string> = {};
    let quotaExceeded = false;

    const serverRes = await requestServerRouteMatrix(origin, toFetch, signal);
    quotaExceeded = serverRes.quotaExceeded;

    if (serverRes.hardStop) {
      failedRequestLatch.set(batchKey, Date.now() + FAILURE_LATCH_MS);
    }

    const remainingForOsrm: RouteStoreTarget[] = [];
    if (serverRes.ok) {
      for (const s of toFetch) {
        const hit = serverRes.distances[s.id];
        if (hit) {
          fetchedDistances[s.id] = hit;
          pairCache.set(buildRouteCacheKey(origin, s), hit);
        } else if (serverRes.errors[s.id]) {
          fetchedErrors[s.id] = serverRes.errors[s.id];
        } else {
          remainingForOsrm.push(s);
        }
      }
    } else if (!serverRes.hardStop) {
      remainingForOsrm.push(...toFetch);
    }

    if (remainingForOsrm.length > 0 && !signal?.aborted) {
      for (let i = 0; i < remainingForOsrm.length; i += MAX_OSRM_BATCH) {
        const chunk = remainingForOsrm.slice(i, i + MAX_OSRM_BATCH);
        const osrmMap = await queryOsrmClientBatch(origin, chunk, signal);
        for (const s of chunk) {
          const hit = osrmMap[s.id];
          if (hit) {
            fetchedDistances[s.id] = hit;
            pairCache.set(buildRouteCacheKey(origin, s), hit);
          } else {
            fetchedErrors[s.id] = 'Rota rodoviária indisponível para esta loja.';
          }
        }
      }
    }

    if (
      Object.keys(fetchedDistances).length === 0 &&
      Object.keys(fetchedErrors).length > 0 &&
      !signal?.aborted
    ) {
      failedRequestLatch.set(batchKey, Date.now() + 20_000);
    }

    return {
      distances: fetchedDistances,
      errors: fetchedErrors,
      quotaExceeded,
    };
  })();

  inFlightRequests.set(batchKey, runPromise);
  try {
    const fresh = await runPromise;
    return {
      distances: { ...distances, ...fresh.distances },
      errors: { ...errors, ...fresh.errors },
      quotaExceeded: fresh.quotaExceeded,
    };
  } finally {
    inFlightRequests.delete(batchKey);
  }
}

export async function fetchSingleRouteDistanceKm(
  origin: RouteLatLng,
  destination: RouteLatLng
): Promise<StoreRouteDistanceEntry | null> {
  const res = await fetchStoreRouteDistances(origin, [
    { id: 1, lat: destination.lat, lng: destination.lng },
  ]);
  return res.distances[1] ?? null;
}

export function getCachedStoreRouteDistance(
  origin: RouteLatLng,
  dest: RouteLatLng
): StoreRouteDistanceEntry | null {
  if (!isValidRouteCoord(origin.lat, origin.lng) || !isValidRouteCoord(dest.lat, dest.lng)) {
    return null;
  }
  const hit = pairCache.get(buildRouteCacheKey(origin, dest));
  if (!hit) return null;
  if (Date.now() - hit.calculatedAt > CLIENT_CACHE_TTL_MS) return null;
  return hit;
}

export interface ExactDeliveryRoute {
  distanceKm: number;
  durationMin: number | null;
  polyline6: string;
  coordinates: [number, number][];
  source: 'osrm_direct';
  calculatedAt: number;
}

const exactRouteClientCache = new Map<string, ExactDeliveryRoute>();

/**
 * Busca a rota rodoviária EXATA padrão (OSRM driving, sem desviar por asfalto e sem Valhalla)
 * retornando distância + duração + polilinha compacta (`polyline6`).
 * Usada tanto no cálculo do frete quanto ao aceitar o pedido (perna motoboy -> loja),
 * garantindo que frete e desenho no mapa sejam sempre a mesma rota.
 */
export async function fetchExactDeliveryRoute(
  origin: RouteLatLng,
  destination: RouteLatLng,
  signal?: AbortSignal
): Promise<ExactDeliveryRoute | null> {
  if (
    !isValidRouteCoord(origin.lat, origin.lng) ||
    !isValidRouteCoord(destination.lat, destination.lng)
  ) {
    return null;
  }

  const now = Date.now();
  if (
    Math.abs(origin.lat - destination.lat) < 0.00012 &&
    Math.abs(origin.lng - destination.lng) < 0.00012
  ) {
    const pts: [number, number][] = [
      [origin.lng, origin.lat],
      [destination.lng, destination.lat],
    ];
    return {
      distanceKm: 0.1,
      durationMin: 1,
      polyline6: encodePolyline6(pts),
      coordinates: pts,
      source: 'osrm_direct',
      calculatedAt: now,
    };
  }

  const key = `exact:${buildRouteCacheKey(origin, destination)}`;
  const cached = exactRouteClientCache.get(key);
  if (cached && now - cached.calculatedAt < CLIENT_CACHE_TTL_MS) {
    return cached;
  }

  // 1) Tenta o proxy server-side /api/rotas/rota
  if (!isBackendApiUnavailable()) {
    try {
      const resp = await fetch('/api/rotas/rota', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          origin: { lat: origin.lat, lng: origin.lng },
          destination: { lat: destination.lat, lng: destination.lng },
        }),
        signal,
      });
      const ct = resp.headers.get('content-type') || '';
      if (resp.ok && ct.includes('application/json')) {
        const json = (await resp.json()) as {
          distanceKm?: unknown;
          durationMin?: unknown;
          polyline6?: unknown;
        };
        const dist = Number(json.distanceKm);
        const poly = typeof json.polyline6 === 'string' ? json.polyline6 : '';
        const coords = poly ? decodePolyline6(poly) : [];
        if (Number.isFinite(dist) && dist >= 0 && coords.length >= 2) {
          const entry: ExactDeliveryRoute = {
            distanceKm: Math.round(Math.max(0, dist) * 100) / 100,
            durationMin:
              typeof json.durationMin === 'number' && Number.isFinite(json.durationMin)
                ? json.durationMin
                : null,
            polyline6: poly,
            coordinates: coords,
            source: 'osrm_direct',
            calculatedAt: Date.now(),
          };
          exactRouteClientCache.set(key, entry);
          return entry;
        }
      }
    } catch {
      // cai para consulta direta OSRM (mesmo motor e mesmos parâmetros)
    }
  }

  // 2) Fallback direto: OSRM driving padrão (mesma rota do servidor)
  if (signal?.aborted) return null;
  try {
    const controller = new AbortController();
    const timer =
      typeof window !== 'undefined'
        ? window.setTimeout(() => controller.abort(), 8000)
        : setTimeout(() => controller.abort(), 8000);
    if (signal) {
      signal.addEventListener('abort', () => controller.abort(), { once: true });
    }
    const url = `https://router.project-osrm.org/route/v1/driving/${origin.lng.toFixed(
      6
    )},${origin.lat.toFixed(6)};${destination.lng.toFixed(
      6
    )},${destination.lat.toFixed(6)}?overview=full&geometries=geojson&steps=false`;
    const resp = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (typeof window !== 'undefined') window.clearTimeout(timer as number);
    else clearTimeout(timer);

    if (!resp.ok) return null;
    const data = (await resp.json()) as {
      code?: string;
      routes?: Array<{
        distance?: number;
        duration?: number;
        geometry?: { coordinates?: [number, number][] };
      }>;
    };
    const chosen = data.routes?.[0];
    const rawCoords = chosen?.geometry?.coordinates;
    const meters = Number(chosen?.distance);
    if (
      data.code !== 'Ok' ||
      !chosen ||
      !Array.isArray(rawCoords) ||
      rawCoords.length < 2 ||
      !Number.isFinite(meters) ||
      meters < 0
    ) {
      return null;
    }

    const compact = simplifyPolylineForStorage(rawCoords, 600);
    const secs = Number(chosen.duration);
    const entry: ExactDeliveryRoute = {
      distanceKm: roundKm(meters),
      durationMin:
        Number.isFinite(secs) && secs >= 0 ? Math.max(1, Math.round(secs / 60)) : null,
      polyline6: encodePolyline6(compact),
      coordinates: compact,
      source: 'osrm_direct',
      calculatedAt: Date.now(),
    };
    exactRouteClientCache.set(key, entry);
    return entry;
  } catch {
    return null;
  }
}
