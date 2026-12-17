import * as maplibregl from 'maplibre-gl';
import type { RequestParameters, StyleSpecification } from 'maplibre-gl';
import { type Loja, haversineKm } from '../types/btm.ts';

export type DriverMapTheme = 'light' | 'dark';

export interface OfflineCityRegion {
  id: string;
  name: string;
  state: string;
  lat: number;
  lng: number;
  /** Raio aproximado em km coberto pelo pacote da cidade */
  radiusKm: number;
  minZoom: number;
  maxZoom: number;
}

export interface OfflineMapPackMeta {
  cityId: string;
  name: string;
  state: string;
  lat: number;
  lng: number;
  radiusKm: number;
  tileCount: number;
  sizeBytes: number;
  downloadedAt: number;
  updatedAt: number;
  tileTemplate: string;
}

export interface OfflineDownloadProgress {
  cityId: string;
  done: number;
  total: number;
  percent: number;
  sizeBytes: number;
  phase: 'preparing' | 'fonts' | 'tiles' | 'saving';
}

export interface CachedRouteResult {
  coordinates: [number, number][];
  distanceKm: number;
  durationMin: number;
  source: 'osrm' | 'cache' | 'fallback';
}

export const MAP_PACK_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 1 semana
const MAP_THEME_STORAGE_KEY = 'btm_driver_map_theme_v1';
const OFM_TILE_TEMPLATE_STORAGE_KEY = 'btm_ofm_tile_template_v1';
const AUTO_UPDATE_LAST_CHECK_KEY = 'btm_offline_map_auto_check_v1';
const DEFAULT_OFM_PLANET_URL = 'https://tiles.openfreemap.org/planet';
const DEFAULT_OFM_GLYPHS_BASE = 'https://tiles.openfreemap.org/fonts';
const FALLBACK_OFM_TILE_TEMPLATE =
  'https://tiles.openfreemap.org/planet/20261214_190122_pt/{z}/{x}/{y}.pbf';

const DB_NAME = 'btm_offline_maps_v1';
const DB_VERSION = 1;
const STORE_TILES = 'tiles';
const STORE_GLYPHS = 'glyphs';
const STORE_PACKS = 'packs';
const STORE_ROUTES = 'routes';

export const BTM_OFFLINE_CITIES: OfflineCityRegion[] = [
  {
    id: 'divino-de-sao-lourenco-es',
    name: 'Divino de São Lourenço',
    state: 'ES',
    lat: -20.6194,
    lng: -41.6861,
    radiusKm: 6.5,
    minZoom: 11,
    maxZoom: 14,
  },
  {
    id: 'irupi-es',
    name: 'Irupi',
    state: 'ES',
    lat: -20.3458,
    lng: -41.6414,
    radiusKm: 7.0,
    minZoom: 11,
    maxZoom: 14,
  },
  {
    id: 'ibatiba-es',
    name: 'Ibatiba',
    state: 'ES',
    lat: -20.2336,
    lng: -41.5106,
    radiusKm: 7.5,
    minZoom: 11,
    maxZoom: 14,
  },
  {
    id: 'alegre-es',
    name: 'Alegre',
    state: 'ES',
    lat: -20.7631,
    lng: -41.5331,
    radiusKm: 8.0,
    minZoom: 11,
    maxZoom: 14,
  },
  {
    id: 'guacui-es',
    name: 'Guaçuí',
    state: 'ES',
    lat: -20.7756,
    lng: -41.6794,
    radiusKm: 8.0,
    minZoom: 11,
    maxZoom: 14,
  },
  {
    id: 'dores-do-rio-preto-es',
    name: 'Dores do Rio Preto',
    state: 'ES',
    lat: -20.6889,
    lng: -41.8453,
    radiusKm: 7.0,
    minZoom: 11,
    maxZoom: 14,
  },
  {
    id: 'iuna-es',
    name: 'Iúna',
    state: 'ES',
    lat: -20.3456,
    lng: -41.5358,
    radiusKm: 7.5,
    minZoom: 11,
    maxZoom: 14,
  },
  {
    id: 'muniz-freire-es',
    name: 'Muniz Freire',
    state: 'ES',
    lat: -20.4642,
    lng: -41.4131,
    radiusKm: 7.0,
    minZoom: 11,
    maxZoom: 14,
  },
  {
    id: 'sao-jose-do-calcado-es',
    name: 'São José do Calçado',
    state: 'ES',
    lat: -21.0247,
    lng: -41.6544,
    radiusKm: 7.0,
    minZoom: 11,
    maxZoom: 14,
  },
  {
    id: 'espera-feliz-mg',
    name: 'Espera Feliz',
    state: 'MG',
    lat: -20.6508,
    lng: -41.9061,
    radiusKm: 7.5,
    minZoom: 11,
    maxZoom: 14,
  },
  {
    id: 'carangola-mg',
    name: 'Carangola',
    state: 'MG',
    lat: -20.7336,
    lng: -42.0294,
    radiusKm: 8.0,
    minZoom: 11,
    maxZoom: 14,
  },
  {
    id: 'manhuacu-mg',
    name: 'Manhuaçu',
    state: 'MG',
    lat: -20.2581,
    lng: -42.0336,
    radiusKm: 8.5,
    minZoom: 11,
    maxZoom: 14,
  },
  {
    id: 'cachoeiro-de-itapemirim-es',
    name: 'Cachoeiro de Itapemirim',
    state: 'ES',
    lat: -20.8492,
    lng: -41.1128,
    radiusKm: 9.0,
    minZoom: 11,
    maxZoom: 14,
  },
  {
    id: 'castelo-es',
    name: 'Castelo',
    state: 'ES',
    lat: -20.6033,
    lng: -41.1847,
    radiusKm: 7.5,
    minZoom: 11,
    maxZoom: 14,
  },
  {
    id: 'jeronimo-monteiro-es',
    name: 'Jerônimo Monteiro',
    state: 'ES',
    lat: -20.7892,
    lng: -41.3944,
    radiusKm: 6.5,
    minZoom: 11,
    maxZoom: 14,
  },
];

function slugifyCityId(name: string, state: string): string {
  return `${name}-${state}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Combina a lista padrão com quaisquer cidades extras onde existam lojas cadastradas */
export function buildAvailableOfflineCities(lojas: Loja[] = []): OfflineCityRegion[] {
  const byId = new Map<string, OfflineCityRegion>();
  for (const c of BTM_OFFLINE_CITIES) {
    byId.set(c.id, c);
  }
  for (const loja of lojas) {
    const rawCity = String(loja.cidade ?? '').trim();
    if (!rawCity || !Number.isFinite(loja.lat) || !Number.isFinite(loja.lng)) {
      continue;
    }
    if (Math.abs(loja.lat) < 0.01 && Math.abs(loja.lng) < 0.01) continue;
    const parts = rawCity.split(/[-,/]/).map((s) => s.trim()).filter(Boolean);
    const cityName = parts[0] || rawCity;
    const stateCode =
      parts[1] && parts[1].length === 2 ? parts[1].toUpperCase() : 'ES';
    const id = slugifyCityId(cityName, stateCode);
    const alreadyExists = Array.from(byId.values()).some(
      (c) =>
        c.id === id ||
        c.name.toLowerCase() === cityName.toLowerCase() ||
        haversineKm(c.lat, c.lng, loja.lat, loja.lng) < 2.5
    );
    if (!alreadyExists) {
      byId.set(id, {
        id,
        name: cityName,
        state: stateCode,
        lat: loja.lat,
        lng: loja.lng,
        radiusKm: 7.5,
        minZoom: 11,
        maxZoom: 14,
      });
    }
  }
  return Array.from(byId.values());
}

export function getSavedDriverMapTheme(): DriverMapTheme {
  try {
    const saved = window.localStorage.getItem(MAP_THEME_STORAGE_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveDriverMapTheme(theme: DriverMapTheme): void {
  try {
    window.localStorage.setItem(MAP_THEME_STORAGE_KEY, theme);
  } catch {
    // ignore storage quota errors
  }
}

export function isMapPackOutdated(
  pack: Pick<OfflineMapPackMeta, 'updatedAt'>,
  nowMs: number = Date.now()
): boolean {
  if (!pack || !Number.isFinite(pack.updatedAt)) return true;
  return nowMs - pack.updatedAt >= MAP_PACK_MAX_AGE_MS;
}

export function formatBytesShort(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// ============================================================================
// IndexedDB Storage Layer (funciona 100% offline sem servidor)
// ============================================================================

let dbPromise: Promise<IDBDatabase> | null = null;

function openOfflineMapDb(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new Error('IndexedDB indisponível neste navegador.'));
  }
  if (dbPromise) return dbPromise;
  dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_TILES)) {
        db.createObjectStore(STORE_TILES, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORE_GLYPHS)) {
        db.createObjectStore(STORE_GLYPHS, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORE_PACKS)) {
        db.createObjectStore(STORE_PACKS, { keyPath: 'cityId' });
      }
      if (!db.objectStoreNames.contains(STORE_ROUTES)) {
        db.createObjectStore(STORE_ROUTES, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => {
      dbPromise = null;
      reject(req.error ?? new Error('Erro ao abrir banco local de mapas.'));
    };
  });
  return dbPromise;
}

async function idbGet<T>(storeName: string, key: string): Promise<T | null> {
  try {
    const db = await openOfflineMapDb();
    return await new Promise<T | null>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

async function idbGetAll<T>(storeName: string): Promise<T[]> {
  try {
    const db = await openOfflineMapDb();
    return await new Promise<T[]>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as T[]) ?? []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

async function idbPut<T>(storeName: string, value: T): Promise<void> {
  try {
    const db = await openOfflineMapDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.put(value);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // ignore storage errors
  }
}

async function idbDelete(storeName: string, key: string): Promise<void> {
  try {
    const db = await openOfflineMapDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // ignore
  }
}

interface StoredTileRecord {
  key: string;
  buffer: ArrayBuffer;
  packIds: string[];
  updatedAt: number;
  size: number;
}

interface StoredGlyphRecord {
  key: string;
  buffer: ArrayBuffer;
  updatedAt: number;
}

interface StoredRouteRecord {
  key: string;
  coordinates: [number, number][];
  distanceKm: number;
  durationMin: number;
  updatedAt: number;
}

// ============================================================================
// Tile Math (Slippy Map XYZ)
// ============================================================================

export function lngLatToTile(
  lng: number,
  lat: number,
  zoom: number
): { x: number; y: number } {
  const n = Math.pow(2, zoom);
  const x = Math.floor(((lng + 180) / 360) * n);
  const latRad = (lat * Math.PI) / 180;
  const y = Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n
  );
  return {
    x: Math.max(0, Math.min(n - 1, x)),
    y: Math.max(0, Math.min(n - 1, y)),
  };
}

export function getCityTileCoords(
  city: OfflineCityRegion
): Array<{ z: number; x: number; y: number }> {
  const latDelta = city.radiusKm / 111.32;
  const cosLat = Math.max(0.2, Math.cos((city.lat * Math.PI) / 180));
  const lngDelta = city.radiusKm / (111.32 * cosLat);

  const minLat = city.lat - latDelta;
  const maxLat = city.lat + latDelta;
  const minLng = city.lng - lngDelta;
  const maxLng = city.lng + lngDelta;

  const list: Array<{ z: number; x: number; y: number }> = [];
  for (let z = city.minZoom; z <= city.maxZoom; z++) {
    const nw = lngLatToTile(minLng, maxLat, z);
    const se = lngLatToTile(maxLng, minLat, z);
    for (let x = nw.x; x <= se.x; x++) {
      for (let y = nw.y; y <= se.y; y++) {
        list.push({ z, x, y });
      }
    }
  }
  return list;
}

export function estimateCityTileCount(city: OfflineCityRegion): number {
  return getCityTileCoords(city).length;
}

// ============================================================================
// OpenFreeMap Tile Template Resolution
// ============================================================================

let resolvedTileTemplateMemory: string | null = null;
let resolvingTemplatePromise: Promise<string> | null = null;

function getCachedTileTemplateSync(): string {
  if (resolvedTileTemplateMemory) return resolvedTileTemplateMemory;
  try {
    const saved = window.localStorage.getItem(OFM_TILE_TEMPLATE_STORAGE_KEY);
    if (saved && saved.includes('{z}') && saved.includes('{x}')) {
      resolvedTileTemplateMemory = saved;
      return saved;
    }
  } catch {
    // ignore
  }
  return FALLBACK_OFM_TILE_TEMPLATE;
}

export async function resolveOpenFreeMapTileTemplate(
  forceRefresh = false
): Promise<string> {
  if (!forceRefresh && resolvedTileTemplateMemory) {
    return resolvedTileTemplateMemory;
  }
  if (!forceRefresh && resolvingTemplatePromise) {
    return resolvingTemplatePromise;
  }
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return getCachedTileTemplateSync();
  }

  resolvingTemplatePromise = (async () => {
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 7000);
      const res = await fetch(DEFAULT_OFM_PLANET_URL, {
        signal: controller.signal,
      });
      window.clearTimeout(timeout);
      if (res.ok) {
        const json = (await res.json()) as { tiles?: string[] };
        const tpl = Array.isArray(json.tiles) ? json.tiles[0] : null;
        if (tpl && tpl.includes('{z}') && tpl.includes('{x}')) {
          resolvedTileTemplateMemory = tpl;
          try {
            window.localStorage.setItem(OFM_TILE_TEMPLATE_STORAGE_KEY, tpl);
          } catch {
            // ignore
          }
          return tpl;
        }
      }
    } catch {
      // fallback silently to cached/default template
    }
    return getCachedTileTemplateSync();
  })();

  try {
    return await resolvingTemplatePromise;
  } finally {
    resolvingTemplatePromise = null;
  }
}

// ============================================================================
// MapLibre Custom Offline-First Protocols (btm-vector:// & btm-glyphs://)
// ============================================================================

let protocolsRegistered = false;

export function registerBtmMapProtocols(): void {
  if (protocolsRegistered) return;
  protocolsRegistered = true;

  try {
    maplibregl.addProtocol(
      'btm-vector',
      async (params: RequestParameters, abortController: AbortController) => {
        // params.url = "btm-vector://14/6291/9123"
        const key = params.url.replace(/^btm-vector:\/\//, '').split('?')[0];
        const parts = key.split('/');
        const z = parts[0];
        const x = parts[1];
        const y = parts[2];

        // 1. Tenta ler do pacote offline / cache em IndexedDB primeiro (funciona 100% sem internet)
        const cached = await idbGet<StoredTileRecord>(STORE_TILES, key);
        if (cached && cached.buffer) {
          return { data: cached.buffer.slice(0) };
        }

        // 2. Se estiver offline e não houver tile baixado para essa área, devolve tile vazio sem travar
        if (typeof navigator !== 'undefined' && !navigator.onLine) {
          return { data: new ArrayBuffer(0) };
        }

        // 3. Online: busca da OpenFreeMap e salva oportunisticamente no IndexedDB
        try {
          const tpl = await resolveOpenFreeMapTileTemplate(false);
          const url = tpl
            .replace('{z}', z)
            .replace('{x}', x)
            .replace('{y}', y);
          const res = await fetch(url, { signal: abortController.signal });
          if (!res.ok) {
            return { data: new ArrayBuffer(0) };
          }
          const buf = await res.arrayBuffer();
          void idbPut<StoredTileRecord>(STORE_TILES, {
            key,
            buffer: buf.slice(0),
            packIds: ['runtime-cache'],
            updatedAt: Date.now(),
            size: buf.byteLength,
          });
          return { data: buf };
        } catch {
          return { data: new ArrayBuffer(0) };
        }
      }
    );

    maplibregl.addProtocol(
      'btm-glyphs',
      async (params: RequestParameters, abortController: AbortController) => {
        // params.url = "btm-glyphs://Noto%20Sans%20Regular/0-255"
        const key = params.url.replace(/^btm-glyphs:\/\//, '').split('?')[0];
        const cached = await idbGet<StoredGlyphRecord>(STORE_GLYPHS, key);
        if (cached && cached.buffer) {
          return { data: cached.buffer.slice(0) };
        }

        if (typeof navigator !== 'undefined' && !navigator.onLine) {
          return { data: new ArrayBuffer(0) };
        }

        try {
          const url = `${DEFAULT_OFM_GLYPHS_BASE}/${key}.pbf`;
          const res = await fetch(url, { signal: abortController.signal });
          if (!res.ok) {
            return { data: new ArrayBuffer(0) };
          }
          const buf = await res.arrayBuffer();
          void idbPut<StoredGlyphRecord>(STORE_GLYPHS, {
            key,
            buffer: buf.slice(0),
            updatedAt: Date.now(),
          });
          return { data: buf };
        } catch {
          return { data: new ArrayBuffer(0) };
        }
      }
    );
  } catch {
    // Se protocolo já estava registrado em hot reload
  }
}

// ============================================================================
// City Offline Map Pack Download / Update / Delete / Auto-Update (Weekly)
// ============================================================================

const ESSENTIAL_GLYPH_KEYS = [
  'Noto%20Sans%20Regular/0-255',
  'Noto%20Sans%20Regular/256-511',
  'Noto%20Sans%20Bold/0-255',
  'Noto%20Sans%20Bold/256-511',
];

export async function listDownloadedMapPacks(): Promise<OfflineMapPackMeta[]> {
  const packs = await idbGetAll<OfflineMapPackMeta>(STORE_PACKS);
  return packs.sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function downloadCityMapPack(
  city: OfflineCityRegion,
  onProgress?: (progress: OfflineDownloadProgress) => void
): Promise<OfflineMapPackMeta> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    throw new Error(
      'Sem conexão com a internet. Conecte-se ao Wi-Fi ou 4G para baixar o mapa desta cidade.'
    );
  }

  onProgress?.({
    cityId: city.id,
    done: 0,
    total: 1,
    percent: 2,
    sizeBytes: 0,
    phase: 'preparing',
  });

  const template = await resolveOpenFreeMapTileTemplate(true);
  const tiles = getCityTileCoords(city);
  const totalItems = tiles.length + ESSENTIAL_GLYPH_KEYS.length;
  let done = 0;
  let totalBytes = 0;
  const now = Date.now();

  // 1. Baixa fontes/glifo para nomes de ruas funcionarem 100% offline
  for (const glyphKey of ESSENTIAL_GLYPH_KEYS) {
    try {
      const res = await fetch(`${DEFAULT_OFM_GLYPHS_BASE}/${glyphKey}.pbf`);
      if (res.ok) {
        const buf = await res.arrayBuffer();
        totalBytes += buf.byteLength;
        await idbPut<StoredGlyphRecord>(STORE_GLYPHS, {
          key: glyphKey,
          buffer: buf,
          updatedAt: now,
        });
      }
    } catch {
      // ignora falha pontual de fonte
    }
    done += 1;
    onProgress?.({
      cityId: city.id,
      done,
      total: totalItems,
      percent: Math.min(99, Math.round((done / totalItems) * 100)),
      sizeBytes: totalBytes,
      phase: 'fonts',
    });
  }

  // 2. Baixa tiles vetoriais em lotes paralelos de 6 (rápido e leve)
  const CONCURRENCY = 6;
  let successTileCount = 0;

  for (let i = 0; i < tiles.length; i += CONCURRENCY) {
    const chunk = tiles.slice(i, i + CONCURRENCY);
    await Promise.all(
      chunk.map(async ({ z, x, y }) => {
        const key = `${z}/${x}/${y}`;
        const url = template
          .replace('{z}', String(z))
          .replace('{x}', String(x))
          .replace('{y}', String(y));
        try {
          const res = await fetch(url);
          if (res.ok) {
            const buf = await res.arrayBuffer();
            totalBytes += buf.byteLength;
            successTileCount += 1;
            const existing = await idbGet<StoredTileRecord>(STORE_TILES, key);
            const nextPackIds = Array.from(
              new Set([...(existing?.packIds ?? []), city.id])
            );
            await idbPut<StoredTileRecord>(STORE_TILES, {
              key,
              buffer: buf,
              packIds: nextPackIds,
              updatedAt: now,
              size: buf.byteLength,
            });
          }
        } catch {
          // continua mesmo se 1 bloco falhar
        } finally {
          done += 1;
          onProgress?.({
            cityId: city.id,
            done,
            total: totalItems,
            percent: Math.min(99, Math.round((done / totalItems) * 100)),
            sizeBytes: totalBytes,
            phase: 'tiles',
          });
        }
      })
    );
  }

  if (successTileCount === 0) {
    throw new Error(
      'Não foi possível baixar os blocos do mapa agora. Verifique sua internet e tente novamente.'
    );
  }

  onProgress?.({
    cityId: city.id,
    done: totalItems,
    total: totalItems,
    percent: 100,
    sizeBytes: totalBytes,
    phase: 'saving',
  });

  const existingPack = await idbGet<OfflineMapPackMeta>(STORE_PACKS, city.id);
  const meta: OfflineMapPackMeta = {
    cityId: city.id,
    name: city.name,
    state: city.state,
    lat: city.lat,
    lng: city.lng,
    radiusKm: city.radiusKm,
    tileCount: successTileCount,
    sizeBytes: totalBytes,
    downloadedAt: existingPack?.downloadedAt ?? now,
    updatedAt: now,
    tileTemplate: template,
  };
  await idbPut<OfflineMapPackMeta>(STORE_PACKS, meta);
  return meta;
}

export async function removeCityMapPack(cityId: string): Promise<void> {
  await idbDelete(STORE_PACKS, cityId);
  const allTiles = await idbGetAll<StoredTileRecord>(STORE_TILES);
  for (const tile of allTiles) {
    if (!tile.packIds?.includes(cityId)) continue;
    const remaining = tile.packIds.filter((id) => id !== cityId);
    if (remaining.length === 0) {
      await idbDelete(STORE_TILES, tile.key);
    } else {
      await idbPut<StoredTileRecord>(STORE_TILES, {
        ...tile,
        packIds: remaining,
      });
    }
  }
}

let autoUpdateRunning = false;

/**
 * Quando o entregador tiver internet, atualiza automaticamente pacotes com mais de 7 dias
 * (1 vez por semana) em segundo plano.
 */
export async function autoUpdateOutdatedMapPacksIfOnline(
  availableCities: OfflineCityRegion[]
): Promise<{ updatedCities: string[]; stillOutdated: OfflineMapPackMeta[] }> {
  const packs = await listDownloadedMapPacks();
  const outdated = packs.filter((p) => isMapPackOutdated(p));
  if (outdated.length === 0) {
    return { updatedCities: [], stillOutdated: [] };
  }
  if (
    autoUpdateRunning ||
    (typeof navigator !== 'undefined' && !navigator.onLine)
  ) {
    return { updatedCities: [], stillOutdated: outdated };
  }

  // Evita rodar várias vezes seguidas na mesma sessão se falhou há menos de 10 minutos
  try {
    const lastCheck = Number(
      window.localStorage.getItem(AUTO_UPDATE_LAST_CHECK_KEY) ?? '0'
    );
    if (Number.isFinite(lastCheck) && Date.now() - lastCheck < 10 * 60 * 1000) {
      return { updatedCities: [], stillOutdated: outdated };
    }
    window.localStorage.setItem(AUTO_UPDATE_LAST_CHECK_KEY, String(Date.now()));
  } catch {
    // ignore
  }

  autoUpdateRunning = true;
  const updatedCities: string[] = [];
  const stillOutdated: OfflineMapPackMeta[] = [];

  try {
    for (const pack of outdated) {
      const city =
        availableCities.find((c) => c.id === pack.cityId) ?? {
          id: pack.cityId,
          name: pack.name,
          state: pack.state,
          lat: pack.lat,
          lng: pack.lng,
          radiusKm: pack.radiusKm || 7.5,
          minZoom: 11,
          maxZoom: 14,
        };
      try {
        await downloadCityMapPack(city);
        updatedCities.push(pack.name);
      } catch {
        stillOutdated.push(pack);
      }
    }
  } finally {
    autoUpdateRunning = false;
  }

  return { updatedCities, stillOutdated };
}

// ============================================================================
// Routing (OSRM Online + IndexedDB Persistent Cache Offline + Geodesic Fallback)
// ============================================================================

function buildFallbackCoordinates(
  origin: { lat: number; lng: number },
  destination: { lat: number; lng: number }
): [number, number][] {
  const steps = 12;
  const coords: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    coords.push([
      origin.lng + (destination.lng - origin.lng) * t,
      origin.lat + (destination.lat - origin.lat) * t,
    ]);
  }
  return coords;
}

export async function fetchOrLoadCachedRoute(params: {
  cacheKey: string;
  origin: { lat: number; lng: number };
  destination: { lat: number; lng: number };
  isOnline: boolean;
}): Promise<CachedRouteResult> {
  const { cacheKey, origin, destination, isOnline } = params;
  const directKm = haversineKm(
    origin.lat,
    origin.lng,
    destination.lat,
    destination.lng
  );

  // Tenta OSRM real pelas ruas quando online
  if (isOnline && (typeof navigator === 'undefined' || navigator.onLine)) {
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 5500);
      const url = `https://router.project-osrm.org/route/v1/driving/${origin.lng.toFixed(
        6
      )},${origin.lat.toFixed(6)};${destination.lng.toFixed(
        6
      )},${destination.lat.toFixed(6)}?overview=full&geometries=geojson`;
      const res = await fetch(url, { signal: controller.signal });
      window.clearTimeout(timeout);
      if (res.ok) {
        const json = (await res.json()) as {
          routes?: Array<{
            distance?: number;
            duration?: number;
            geometry?: { coordinates?: [number, number][] };
          }>;
        };
        const first = json.routes?.[0];
        const coords = first?.geometry?.coordinates;
        if (Array.isArray(coords) && coords.length >= 2) {
          const distanceKm =
            typeof first?.distance === 'number' && Number.isFinite(first.distance)
              ? first.distance / 1000
              : directKm;
          const durationMin =
            typeof first?.duration === 'number' && Number.isFinite(first.duration)
              ? Math.max(1, Math.round(first.duration / 60))
              : Math.max(1, Math.round(distanceKm * 2.8));

          void idbPut<StoredRouteRecord>(STORE_ROUTES, {
            key: cacheKey,
            coordinates: coords,
            distanceKm,
            durationMin,
            updatedAt: Date.now(),
          });

          return {
            coordinates: coords,
            distanceKm,
            durationMin,
            source: 'osrm',
          };
        }
      }
    } catch {
      // cai para cache local ou linha direta
    }
  }

  // Offline ou OSRM indisponível: tenta a última rota de ruas salva em IndexedDB
  const cached = await idbGet<StoredRouteRecord>(STORE_ROUTES, cacheKey);
  if (cached && Array.isArray(cached.coordinates) && cached.coordinates.length >= 2) {
    // Atualiza o ponto inicial para a posição atual do entregador para acompanhar o movimento offline
    const trimmed = [...cached.coordinates];
    trimmed[0] = [origin.lng, origin.lat];
    return {
      coordinates: trimmed,
      distanceKm: Math.max(0.05, directKm),
      durationMin: Math.max(1, Math.round(directKm * 2.8)),
      source: 'cache',
    };
  }

  // Fallback limpo offline
  return {
    coordinates: buildFallbackCoordinates(origin, destination),
    distanceKm: directKm,
    durationMin: Math.max(1, Math.round(directKm * 2.8)),
    source: 'fallback',
  };
}

// ============================================================================
// Custom BTMFood Orange 3D Vector Map Style (Online & Offline Identical!)
// ============================================================================

export function buildBtmMapStyle(theme: DriverMapTheme): StyleSpecification {
  const isDark = theme === 'dark';

  const bg = isDark ? '#15131B' : '#FFF8F2';
  const landuseResidential = isDark ? '#1B1823' : '#FFF1E5';
  const parkFill = isDark ? '#1A261F' : '#EBF2E4';
  const waterFill = isDark ? '#152536' : '#D4ECFA';
  const roadCasing = isDark ? '#0D0B11' : '#FFFFFF';
  const roadMinor = isDark ? '#7A3E18' : '#FFC496';
  const roadSecondary = isDark ? '#B85414' : '#FF9E57';
  const roadPrimary = isDark ? '#E8650A' : '#FF7A1A';
  const roadHighway = isDark ? '#FF7518' : '#FF5E00';
  const buildingBase = isDark ? '#323746' : '#D5D9E0';
  const buildingTall = isDark ? '#454C61' : '#C3C9D3';
  const labelColor = isDark ? '#FFF2E6' : '#4A250A';
  const labelHalo = isDark ? '#15131B' : '#FFFFFF';

  return {
    version: 8,
    name: isDark ? 'BTMFood 3D Noturno Laranja' : 'BTMFood 3D Diurno Laranja',
    glyphs: 'btm-glyphs://{fontstack}/{range}',
    sources: {
      openmaptiles: {
        type: 'vector',
        tiles: ['btm-vector://{z}/{x}/{y}'],
        minzoom: 0,
        maxzoom: 14,
      },
    },
    layers: [
      {
        id: 'background',
        type: 'background',
        paint: {
          'background-color': bg,
        },
      },
      {
        id: 'landuse-residential',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'landuse',
        filter: ['in', 'class', 'residential', 'suburb', 'neighbourhood'],
        paint: {
          'fill-color': landuseResidential,
          'fill-opacity': 0.7,
        },
      },
      {
        id: 'landcover-green',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'landcover',
        filter: ['in', 'class', 'grass', 'wood', 'farmland'],
        paint: {
          'fill-color': parkFill,
          'fill-opacity': isDark ? 0.55 : 0.65,
        },
      },
      {
        id: 'park',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'park',
        paint: {
          'fill-color': parkFill,
          'fill-opacity': 0.75,
        },
      },
      {
        id: 'water',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'water',
        paint: {
          'fill-color': waterFill,
        },
      },
      {
        id: 'waterway',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'waterway',
        paint: {
          'line-color': waterFill,
          'line-width': ['interpolate', ['linear'], ['zoom'], 11, 1.2, 16, 4],
        },
      },
      // Contorno de ruas locais
      {
        id: 'road-minor-casing',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'transportation',
        filter: ['in', 'class', 'minor', 'service', 'track', 'path'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': roadCasing,
          'line-width': [
            'interpolate',
            ['exponential', 1.5],
            ['zoom'],
            12,
            1.5,
            15,
            6.5,
            18,
            15,
          ],
        },
      },
      // Ruas locais em laranja
      {
        id: 'road-minor',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'transportation',
        filter: ['in', 'class', 'minor', 'service', 'track'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': roadMinor,
          'line-width': [
            'interpolate',
            ['exponential', 1.5],
            ['zoom'],
            12,
            1,
            15,
            4.5,
            18,
            12,
          ],
        },
      },
      // Contorno de avenidas secundárias/terciárias
      {
        id: 'road-secondary-casing',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'transportation',
        filter: ['in', 'class', 'secondary', 'tertiary'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': roadCasing,
          'line-width': [
            'interpolate',
            ['exponential', 1.5],
            ['zoom'],
            10,
            1.8,
            14,
            7,
            18,
            19,
          ],
        },
      },
      // Avenidas secundárias em laranja
      {
        id: 'road-secondary',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'transportation',
        filter: ['in', 'class', 'secondary', 'tertiary'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': roadSecondary,
          'line-width': [
            'interpolate',
            ['exponential', 1.5],
            ['zoom'],
            10,
            1.2,
            14,
            5,
            18,
            15,
          ],
        },
      },
      // Contorno de vias principais e rodovias
      {
        id: 'road-primary-casing',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'transportation',
        filter: ['in', 'class', 'primary', 'trunk', 'motorway'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': roadCasing,
          'line-width': [
            'interpolate',
            ['exponential', 1.5],
            ['zoom'],
            8,
            2,
            14,
            9.5,
            18,
            24,
          ],
        },
      },
      // Vias principais em laranja vibrante
      {
        id: 'road-primary',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'transportation',
        filter: ['in', 'class', 'primary', 'trunk'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': roadPrimary,
          'line-width': [
            'interpolate',
            ['exponential', 1.5],
            ['zoom'],
            8,
            1.2,
            14,
            7,
            18,
            19,
          ],
        },
      },
      // Rodovias
      {
        id: 'road-highway',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'transportation',
        filter: ['==', 'class', 'motorway'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': roadHighway,
          'line-width': [
            'interpolate',
            ['exponential', 1.5],
            ['zoom'],
            8,
            1.6,
            14,
            8,
            18,
            21,
          ],
        },
      },
      // Prédios em 3D em cinza claro (dia) / grafite suave (noite) para destacar a rota laranja
      {
        id: 'buildings-3d',
        type: 'fill-extrusion',
        source: 'openmaptiles',
        'source-layer': 'building',
        minzoom: 13,
        paint: {
          'fill-extrusion-color': [
            'interpolate',
            ['linear'],
            ['coalesce', ['get', 'render_height'], 10],
            0,
            buildingBase,
            30,
            buildingTall,
          ],
          'fill-extrusion-height': [
            'interpolate',
            ['linear'],
            ['zoom'],
            13,
            0,
            13.8,
            ['max', 8, ['coalesce', ['get', 'render_height'], 10]],
          ],
          'fill-extrusion-base': [
            'coalesce',
            ['get', 'render_min_height'],
            0,
          ],
          'fill-extrusion-opacity': isDark ? 0.88 : 0.9,
          'fill-extrusion-vertical-gradient': true,
        },
      },
      // Nomes de ruas
      {
        id: 'road-labels',
        type: 'symbol',
        source: 'openmaptiles',
        'source-layer': 'transportation_name',
        minzoom: 13,
        layout: {
          'symbol-placement': 'line',
          'text-field': ['coalesce', ['get', 'name:pt'], ['get', 'name']],
          'text-font': ['Noto Sans Bold'],
          'text-size': ['interpolate', ['linear'], ['zoom'], 13, 10, 17, 13],
          'text-max-angle': 30,
        },
        paint: {
          'text-color': labelColor,
          'text-halo-color': labelHalo,
          'text-halo-width': 1.8,
        },
      },
      // Nomes de cidades e bairros
      {
        id: 'place-labels',
        type: 'symbol',
        source: 'openmaptiles',
        'source-layer': 'place',
        minzoom: 9,
        layout: {
          'text-field': ['coalesce', ['get', 'name:pt'], ['get', 'name']],
          'text-font': ['Noto Sans Bold'],
          'text-size': [
            'match',
            ['get', 'class'],
            'city',
            15,
            'town',
            13,
            'village',
            12,
            11,
          ],
        },
        paint: {
          'text-color': isDark ? '#FFB27A' : '#9E3E00',
          'text-halo-color': labelHalo,
          'text-halo-width': 2,
        },
      },
    ],
  };
}
