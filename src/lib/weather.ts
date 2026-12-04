export const HEAVY_RAIN_DIRT_ROAD_MSG =
  'Está chovendo muito na sua região e sua estrada é de chão. O veículo não consegue chegar aí agora. Tente novamente quando a chuva passar ou escolha outro endereço em Estrada pavimentada.';

export interface OpenMeteoRainCheckResult {
  heavyRain: boolean;
  isRainingNow: boolean;
  heavyRainNext2h: boolean;
  currentRainMm: number;
  maxNext2hRainMm: number;
  weatherCode: number | null;
  source: 'open-meteo' | 'fallback';
  checkedAt: string;
  summary: string;
}

// WMO weather codes indicating heavy rain, violent showers, or thunderstorms
const HEAVY_RAIN_WMO_CODES = new Set([65, 67, 82, 95, 96, 99]);
// WMO codes indicating moderate-to-heavy rain/showers when paired with significant mm/h
const MODERATE_RAIN_WMO_CODES = new Set([63, 81]);

const HEAVY_RAIN_MM_THRESHOLD = 5.0; // >= 5 mm/h is heavy rain
const MODERATE_RAIN_MM_THRESHOLD = 4.0; // >= 4 mm/h with moderate/heavy WMO code

interface CacheEntry {
  expiresAt: number;
  result: OpenMeteoRainCheckResult;
}

const WEATHER_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const WEATHER_CACHE_MAX_ENTRIES = 500;
const weatherCache = new Map<string, CacheEntry>();

function isHeavyRainSnapshot(
  rainMm: number,
  precipMm: number,
  wmoCode: number | null,
  precipProb: number | null = null
): boolean {
  const effectiveMm = Math.max(
    Number.isFinite(rainMm) ? rainMm : 0,
    Number.isFinite(precipMm) ? precipMm : 0
  );

  // If forecast probability is explicitly very low (< 40%) and rain amount is tiny, don't false-positive
  if (precipProb !== null && Number.isFinite(precipProb) && precipProb < 40 && effectiveMm < 1) {
    return false;
  }

  if (effectiveMm >= HEAVY_RAIN_MM_THRESHOLD) {
    return true;
  }

  if (wmoCode !== null && HEAVY_RAIN_WMO_CODES.has(wmoCode)) {
    return true;
  }

  if (
    wmoCode !== null &&
    MODERATE_RAIN_WMO_CODES.has(wmoCode) &&
    effectiveMm >= MODERATE_RAIN_MM_THRESHOLD &&
    (precipProb === null || precipProb >= 60)
  ) {
    return true;
  }

  return false;
}

interface OpenMeteoForecastResponse {
  current?: {
    precipitation?: number;
    rain?: number;
    weather_code?: number;
  };
  hourly?: {
    time?: string[];
    precipitation?: number[];
    rain?: number[];
    precipitation_probability?: number[];
    weather_code?: number[];
  };
}

export async function checkHeavyRainOpenMeteo(
  lat: number,
  lng: number
): Promise<OpenMeteoRainCheckResult> {
  const nowIso = new Date().toISOString();

  if (
    !Number.isFinite(lat) ||
    !Number.isFinite(lng) ||
    lat < -90 ||
    lat > 90 ||
    lng < -180 ||
    lng > 180
  ) {
    return {
      heavyRain: false,
      isRainingNow: false,
      heavyRainNext2h: false,
      currentRainMm: 0,
      maxNext2hRainMm: 0,
      weatherCode: null,
      source: 'fallback',
      checkedAt: nowIso,
      summary: 'Coordenadas indisponíveis para consulta climática.',
    };
  }

  const cacheKey = `${lat.toFixed(2)},${lng.toFixed(2)}`;
  const cached = weatherCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.result;
  }

  const params = new URLSearchParams({
    latitude: lat.toFixed(4),
    longitude: lng.toFixed(4),
    current: 'precipitation,rain,weather_code',
    hourly: 'precipitation,rain,precipitation_probability,weather_code',
    forecast_hours: '3',
    timezone: 'auto',
  });

  // Hardcoded Open-Meteo public API origin (no user-supplied URLs)
  const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4000);

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Open-Meteo HTTP ${response.status}`);
    }

    const payload = (await response.json()) as OpenMeteoForecastResponse;

    const currentRain = Number(payload.current?.rain ?? 0);
    const currentPrecip = Number(payload.current?.precipitation ?? 0);
    const currentCode =
      typeof payload.current?.weather_code === 'number' &&
      Number.isFinite(payload.current.weather_code)
        ? payload.current.weather_code
        : null;

    const currentRainMm = Math.max(
      Number.isFinite(currentRain) ? currentRain : 0,
      Number.isFinite(currentPrecip) ? currentPrecip : 0
    );

    const isRainingNow = isHeavyRainSnapshot(
      currentRain,
      currentPrecip,
      currentCode,
      null
    );

    const hourlyRain = Array.isArray(payload.hourly?.rain)
      ? payload.hourly.rain
      : [];
    const hourlyPrecip = Array.isArray(payload.hourly?.precipitation)
      ? payload.hourly.precipitation
      : [];
    const hourlyProb = Array.isArray(payload.hourly?.precipitation_probability)
      ? payload.hourly.precipitation_probability
      : [];
    const hourlyCode = Array.isArray(payload.hourly?.weather_code)
      ? payload.hourly.weather_code
      : [];

    // Inspect current hour + next 2 hours (3 slots)
    const slots = Math.min(
      3,
      Math.max(hourlyRain.length, hourlyPrecip.length, hourlyCode.length)
    );

    let heavyRainNext2h = false;
    let maxNext2hRainMm = currentRainMm;

    for (let i = 0; i < slots; i += 1) {
      const r = Number(hourlyRain[i] ?? 0);
      const p = Number(hourlyPrecip[i] ?? 0);
      const prob =
        typeof hourlyProb[i] === 'number' && Number.isFinite(hourlyProb[i])
          ? hourlyProb[i]
          : null;
      const code =
        typeof hourlyCode[i] === 'number' && Number.isFinite(hourlyCode[i])
          ? hourlyCode[i]
          : null;

      const slotMm = Math.max(
        Number.isFinite(r) ? r : 0,
        Number.isFinite(p) ? p : 0
      );
      if (slotMm > maxNext2hRainMm) {
        maxNext2hRainMm = slotMm;
      }

      if (isHeavyRainSnapshot(r, p, code, prob)) {
        heavyRainNext2h = true;
      }
    }

    const heavyRain = isRainingNow || heavyRainNext2h;
    const summary = heavyRain
      ? isRainingNow
        ? `Chuva forte detectada agora na região (${currentRainMm.toFixed(1)} mm/h).`
        : `Previsão de chuva forte nas próximas 2 horas (${maxNext2hRainMm.toFixed(1)} mm/h).`
      : maxNext2hRainMm > 0.2
      ? `Chuva fraca prevista (${maxNext2hRainMm.toFixed(1)} mm/h) — entrega liberada.`
      : 'Sem previsão de chuva forte nas próximas 2 horas.';

    const result: OpenMeteoRainCheckResult = {
      heavyRain,
      isRainingNow,
      heavyRainNext2h,
      currentRainMm: Math.round(currentRainMm * 10) / 10,
      maxNext2hRainMm: Math.round(maxNext2hRainMm * 10) / 10,
      weatherCode: currentCode,
      source: 'open-meteo',
      checkedAt: nowIso,
      summary,
    };

    if (weatherCache.size >= WEATHER_CACHE_MAX_ENTRIES) {
      const oldestKey = weatherCache.keys().next().value;
      if (oldestKey) weatherCache.delete(oldestKey);
    }
    weatherCache.set(cacheKey, {
      expiresAt: Date.now() + WEATHER_CACHE_TTL_MS,
      result,
    });

    return result;
  } catch (err) {
    console.warn(
      'Open-Meteo weather check unavailable, failing open:',
      err instanceof Error ? err.message : String(err)
    );
    return {
      heavyRain: false,
      isRainingNow: false,
      heavyRainNext2h: false,
      currentRainMm: 0,
      maxNext2hRainMm: 0,
      weatherCode: null,
      source: 'fallback',
      checkedAt: nowIso,
      summary: 'Consulta climática temporariamente indisponível.',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

export function normalizeWeatherCity(
  cidade?: string | null,
  endereco?: string | null
): string {
  const raw = String(cidade || '').trim();
  const base = raw || String(endereco || '').trim();
  return base
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function weatherHaversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export function isSameWeatherRegion(
  a: { cidade?: string | null; endereco?: string | null; lat?: number | null; lng?: number | null },
  b: { cidade?: string | null; endereco?: string | null; lat?: number | null; lng?: number | null },
  maxRadiusKm = 15
): boolean {
  const cityA = normalizeWeatherCity(a.cidade);
  const cityB = normalizeWeatherCity(b.cidade);
  if (cityA && cityB && (cityA === cityB || cityA.includes(cityB) || cityB.includes(cityA))) {
    return true;
  }
  if (
    typeof a.lat === 'number' &&
    typeof a.lng === 'number' &&
    typeof b.lat === 'number' &&
    typeof b.lng === 'number' &&
    Number.isFinite(a.lat) &&
    Number.isFinite(a.lng) &&
    Number.isFinite(b.lat) &&
    Number.isFinite(b.lng)
  ) {
    return weatherHaversineKm(a.lat, a.lng, b.lat, b.lng) <= maxRadiusKm;
  }
  return false;
}

export function isRecentWeatherDeclaration(
  ts?: string | Date | null,
  maxAgeHours = 6
): boolean {
  if (!ts) return false;
  const timeMs = ts instanceof Date ? ts.getTime() : new Date(ts).getTime();
  if (!Number.isFinite(timeMs)) return false;
  return Date.now() - timeMs <= maxAgeHours * 60 * 60 * 1000;
}

export interface RegionalWeatherSummary {
  peerMauTempoDrivers: number;
  peerTempoBomDrivers: number;
  totalMauTempoDrivers: number;
  totalTempoBomDrivers: number;
  totalMauTempoLojas: number;
  totalTempoBomLojas: number;
  allOtherDriversMarkedBadWeather: boolean;
  peerBadWeatherDriverNames: string[];
  badWeatherLojaNames: string[];
}

export function summarizeRegionalWeather(params: {
  entregadores: Array<{
    id: number;
    nome: string;
    cidade?: string | null;
    endereco?: string | null;
    lat?: number | null;
    lng?: number | null;
    status?: string;
    climaDeclarado?: string | null;
    climaDeclaradoEm?: string | Date | null;
  }>;
  lojas?: Array<{
    id: number;
    nome: string;
    cidade?: string | null;
    endereco?: string | null;
    lat?: number | null;
    lng?: number | null;
    ativa?: boolean;
    climaDeclarado?: string | null;
    climaDeclaradoEm?: string | Date | null;
  }>;
  region: {
    cidade?: string | null;
    endereco?: string | null;
    lat?: number | null;
    lng?: number | null;
  };
  excludeEntregadorId?: number | null;
}): RegionalWeatherSummary {
  let peerMauTempoDrivers = 0;
  let peerTempoBomDrivers = 0;
  let totalMauTempoDrivers = 0;
  let totalTempoBomDrivers = 0;
  const peerBadWeatherDriverNames: string[] = [];

  for (const e of params.entregadores) {
    if (!e.climaDeclarado || !isRecentWeatherDeclaration(e.climaDeclaradoEm)) {
      continue;
    }
    if (e.status === 'RESERVA') continue;
    if (!isSameWeatherRegion(e, params.region)) continue;

    if (e.climaDeclarado === 'MAU_TEMPO') {
      totalMauTempoDrivers += 1;
      if (e.id !== params.excludeEntregadorId) {
        peerMauTempoDrivers += 1;
        peerBadWeatherDriverNames.push(e.nome);
      }
    } else if (e.climaDeclarado === 'TEMPO_BOM') {
      totalTempoBomDrivers += 1;
      if (e.id !== params.excludeEntregadorId) {
        peerTempoBomDrivers += 1;
      }
    }
  }

  let totalMauTempoLojas = 0;
  let totalTempoBomLojas = 0;
  const badWeatherLojaNames: string[] = [];

  for (const l of params.lojas ?? []) {
    if (!l.climaDeclarado || !isRecentWeatherDeclaration(l.climaDeclaradoEm)) {
      continue;
    }
    if (!isSameWeatherRegion(l, params.region)) continue;

    if (l.climaDeclarado === 'MAU_TEMPO') {
      totalMauTempoLojas += 1;
      badWeatherLojaNames.push(l.nome);
    } else if (l.climaDeclarado === 'TEMPO_BOM') {
      totalTempoBomLojas += 1;
    }
  }

  const allOtherDriversMarkedBadWeather =
    peerMauTempoDrivers >= 1 && peerTempoBomDrivers === 0;

  return {
    peerMauTempoDrivers,
    peerTempoBomDrivers,
    totalMauTempoDrivers,
    totalTempoBomDrivers,
    totalMauTempoLojas,
    totalTempoBomLojas,
    allOtherDriversMarkedBadWeather,
    peerBadWeatherDriverNames,
    badWeatherLojaNames,
  };
}

export function detectMudStuckInMessage(mensagem: string): {
  isMudIncident: boolean;
  mentionsDirtRoad: boolean;
} {
  const norm = String(mensagem || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  const mentionsDirtRoad =
    /\b(estrada\s+de\s+chao|estrada\s+de\s+terra|zona\s+rural|chao\s+batido|sem\s+asfalto)\b/.test(
      norm
    );
  const mentionsStuckOrMud =
    /\b(agarr\w*|atol\w*|barro|lama|lamacal|encalh\w*|patin\w*|nao\s+passa|nao\s+consigo\s+passar|nao\s+sobe)\b/.test(
      norm
    );

  return {
    isMudIncident: mentionsStuckOrMud || (mentionsDirtRoad && /\b(chuva|ruim|escorreg\w*|impossivel|dificil)\b/.test(norm)),
    mentionsDirtRoad,
  };
}

