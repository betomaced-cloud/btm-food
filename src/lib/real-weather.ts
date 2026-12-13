// Integração real de previsão do tempo via Open-Meteo (100% gratuita, sem chave fixa, CORS nativo).
// Busca temperatura atual, umidade, vento, alerta de chuva e previsão dos próximos dias
// usando as coordenadas (lat/lng) ou cidade da loja, com cache local resiliente para uso offline.

export type RealWeatherIconKind =
  | 'sun'
  | 'partly-cloudy'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'storm';

export interface RealWeatherDailyItem {
  dateIso: string; // YYYY-MM-DD
  dayLabel: string; // "Hoje", "Amanhã", "Seg", etc.
  weatherCode: number;
  conditionLabel: string;
  icon: RealWeatherIconKind;
  tempMinC: number;
  tempMaxC: number;
  rainProbabilityPct: number;
  rainMm: number;
}

export interface RealWeatherSnapshot {
  cityLabel: string;
  lat: number;
  lng: number;
  fetchedAtIso: string;
  current: {
    tempC: number;
    feelsLikeC: number;
    humidityPct: number;
    windKmh: number;
    rainMm: number;
    isDay: boolean;
    weatherCode: number;
    conditionLabel: string;
    icon: RealWeatherIconKind;
  };
  rainOutlook: {
    willRainToday: boolean;
    rainingNow: boolean;
    maxProbNext12hPct: number;
    todayRainMm: number;
    headline: string;
    advice: string;
    severity: 'none' | 'low' | 'rain' | 'storm';
  };
  daily: RealWeatherDailyItem[];
}

export const REAL_WEATHER_REFRESH_MS = 30 * 60 * 1000; // 30 minutos

const STORAGE_PREFIX = 'btm_loja_real_weather_v1_';

function mapWmoCode(code: number): { label: string; icon: RealWeatherIconKind } {
  if (code === 0) return { label: 'Céu limpo', icon: 'sun' };
  if (code === 1) return { label: 'Predominantemente limpo', icon: 'sun' };
  if (code === 2) return { label: 'Parcialmente nublado', icon: 'partly-cloudy' };
  if (code === 3) return { label: 'Nublado', icon: 'cloudy' };
  if (code === 45 || code === 48) return { label: 'Neblina', icon: 'fog' };
  if (code === 51 || code === 53 || code === 55) {
    return { label: 'Garoa', icon: 'drizzle' };
  }
  if (code === 56 || code === 57) {
    return { label: 'Garoa gelada', icon: 'drizzle' };
  }
  if (code === 61) return { label: 'Chuva fraca', icon: 'rain' };
  if (code === 63) return { label: 'Chuva moderada', icon: 'rain' };
  if (code === 65) return { label: 'Chuva forte', icon: 'rain' };
  if (code === 66 || code === 67) return { label: 'Chuva intensa', icon: 'rain' };
  if (code === 80) return { label: 'Pancadas fracas', icon: 'rain' };
  if (code === 81) return { label: 'Pancadas de chuva', icon: 'rain' };
  if (code === 82) return { label: 'Pancadas fortes', icon: 'rain' };
  if (code === 95) return { label: 'Tempestade', icon: 'storm' };
  if (code === 96 || code === 99) {
    return { label: 'Tempestade com granizo', icon: 'storm' };
  }
  return { label: 'Tempo variável', icon: 'partly-cloudy' };
}

function isStormCode(code: number): boolean {
  return code === 95 || code === 96 || code === 99;
}

function isRainCode(code: number): boolean {
  return (
    (code >= 51 && code <= 67) ||
    (code >= 80 && code <= 82) ||
    isStormCode(code)
  );
}

function formatDayLabelPt(dateIso: string, index: number): string {
  if (index === 0) return 'Hoje';
  if (index === 1) return 'Amanhã';
  try {
    const [y, m, d] = dateIso.split('-').map(Number);
    const dt = new Date(y, (m || 1) - 1, d || 1);
    const short = dt.toLocaleDateString('pt-BR', { weekday: 'short' });
    const clean = short.replace(/\.$/, '');
    return clean.charAt(0).toUpperCase() + clean.slice(1);
  } catch {
    return dateIso;
  }
}

export function extractCityCandidateFromAddress(endereco?: string | null): string {
  const raw = String(endereco ?? '').trim();
  if (!raw) return 'Alegre, ES';
  // Padrão típico BR: "Rua X, 123 - Bairro, Cidade - UF" ou "Cidade - ES"
  const ufMatch = raw.match(/([A-Za-zÀ-ÿ\s]{2,40})\s*[-/,]\s*([A-Z]{2})\b/);
  if (ufMatch) {
    return `${ufMatch[1].trim()}, ${ufMatch[2].trim()}`;
  }
  const parts = raw
    .split(/[-,]/)
    .map((p) => p.trim())
    .filter((p) => p.length >= 3 && !/^\d+$/.test(p) && !/^cep/i.test(p));
  if (parts.length > 0) {
    return parts[parts.length - 1];
  }
  return raw;
}

export function readCachedRealWeather(lojaId: number): RealWeatherSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${lojaId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as RealWeatherSnapshot;
    if (!parsed || !parsed.current || !Array.isArray(parsed.daily)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCachedRealWeather(
  lojaId: number,
  snapshot: RealWeatherSnapshot
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      `${STORAGE_PREFIX}${lojaId}`,
      JSON.stringify(snapshot)
    );
  } catch {
    // ignora quota cheia
  }
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 8000): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    window.clearTimeout(timer);
  }
}

async function resolveCoordinatesAndCity(params: {
  lat?: number | null;
  lng?: number | null;
  endereco?: string | null;
}): Promise<{ lat: number; lng: number; cityLabel: string }> {
  const hasValidCoords =
    typeof params.lat === 'number' &&
    typeof params.lng === 'number' &&
    Number.isFinite(params.lat) &&
    Number.isFinite(params.lng) &&
    Math.abs(params.lat) > 0.0001 &&
    Math.abs(params.lng) > 0.0001;

  const fallbackCityLabel = extractCityCandidateFromAddress(params.endereco);

  if (hasValidCoords) {
    let cityLabel = fallbackCityLabel;
    try {
      const rev = await fetchJsonWithTimeout<{
        city?: string;
        locality?: string;
        principalSubdivision?: string;
      }>(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(
          String(params.lat)
        )}&longitude=${encodeURIComponent(String(params.lng))}&localityLanguage=pt`,
        5000
      );
      const c = (rev.city || rev.locality || '').trim();
      const uf = (rev.principalSubdivision || '').trim();
      if (c) {
        cityLabel = uf ? `${c}, ${uf}` : c;
      }
    } catch {
      // mantém cityLabel extraído do endereço
    }
    return { lat: params.lat!, lng: params.lng!, cityLabel };
  }

  // Sem coordenadas salvas: geocodifica a cidade do endereço via Open-Meteo Geocoding
  const queryName = fallbackCityLabel.split(',')[0].trim() || 'Alegre';
  const geo = await fetchJsonWithTimeout<{
    results?: Array<{
      name?: string;
      admin1?: string;
      latitude?: number;
      longitude?: number;
    }>;
  }>(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      queryName
    )}&count=1&language=pt&format=json`,
    6500
  );
  const first = geo.results?.[0];
  if (
    first &&
    typeof first.latitude === 'number' &&
    typeof first.longitude === 'number'
  ) {
    const label = first.admin1
      ? `${first.name || queryName}, ${first.admin1}`
      : first.name || queryName;
    return { lat: first.latitude, lng: first.longitude, cityLabel: label };
  }

  throw new Error('Não foi possível localizar a cidade da loja para buscar o clima.');
}

interface OpenMeteoResponse {
  current?: {
    temperature_2m?: number;
    apparent_temperature?: number;
    relative_humidity_2m?: number;
    rain?: number;
    precipitation?: number;
    weather_code?: number;
    wind_speed_10m?: number;
    is_day?: number;
  };
  hourly?: {
    time?: string[];
    precipitation_probability?: number[];
    precipitation?: number[];
  };
  daily?: {
    time?: string[];
    weather_code?: number[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
    precipitation_probability_max?: number[];
    precipitation_sum?: number[];
  };
}

export async function fetchRealWeatherForLoja(params: {
  lojaId: number;
  lat?: number | null;
  lng?: number | null;
  endereco?: string | null;
}): Promise<RealWeatherSnapshot> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('Sem conexão com a internet.');
  }

  const { lat, lng, cityLabel } = await resolveCoordinatesAndCity({
    lat: params.lat,
    lng: params.lng,
    endereco: params.endereco,
  });

  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${encodeURIComponent(lat.toFixed(5))}` +
    `&longitude=${encodeURIComponent(lng.toFixed(5))}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,weather_code,wind_speed_10m` +
    `&hourly=precipitation_probability,precipitation` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max` +
    `&forecast_days=5&timezone=auto`;

  const raw = await fetchJsonWithTimeout<OpenMeteoResponse>(url, 8500);
  if (!raw.current || typeof raw.current.temperature_2m !== 'number') {
    throw new Error('Resposta incompleta do serviço de previsão do tempo.');
  }

  const currentCode = Number(raw.current.weather_code ?? 0);
  const currentMeta = mapWmoCode(currentCode);
  const currentRainMm = Number(
    raw.current.rain ?? raw.current.precipitation ?? 0
  );

  // Analisa próximas 12h para alerta preciso de chuva para a operação da loja
  const nowMs = Date.now();
  const hourlyTimes = raw.hourly?.time ?? [];
  const hourlyProbs = raw.hourly?.precipitation_probability ?? [];
  let maxProbNext12hPct = 0;
  for (let i = 0; i < hourlyTimes.length; i += 1) {
    const tMs = Date.parse(hourlyTimes[i]);
    if (!Number.isFinite(tMs)) continue;
    const diffHours = (tMs - nowMs) / (1000 * 60 * 60);
    if (diffHours >= -1 && diffHours <= 12) {
      const p = Number(hourlyProbs[i] ?? 0);
      if (p > maxProbNext12hPct) maxProbNext12hPct = p;
    }
  }

  const dailyTimes = raw.daily?.time ?? [];
  const dailyCodes = raw.daily?.weather_code ?? [];
  const dailyMax = raw.daily?.temperature_2m_max ?? [];
  const dailyMin = raw.daily?.temperature_2m_min ?? [];
  const dailyProb = raw.daily?.precipitation_probability_max ?? [];
  const dailySum = raw.daily?.precipitation_sum ?? [];

  const daily: RealWeatherDailyItem[] = dailyTimes.slice(0, 5).map((dateIso, idx) => {
    const code = Number(dailyCodes[idx] ?? 0);
    const meta = mapWmoCode(code);
    return {
      dateIso,
      dayLabel: formatDayLabelPt(dateIso, idx),
      weatherCode: code,
      conditionLabel: meta.label,
      icon: meta.icon,
      tempMinC: Math.round(Number(dailyMin[idx] ?? raw.current?.temperature_2m ?? 0)),
      tempMaxC: Math.round(Number(dailyMax[idx] ?? raw.current?.temperature_2m ?? 0)),
      rainProbabilityPct: Math.round(Number(dailyProb[idx] ?? 0)),
      rainMm: Math.round(Number(dailySum[idx] ?? 0) * 10) / 10,
    };
  });

  const todayItem = daily[0];
  const todayRainMm = todayItem?.rainMm ?? currentRainMm;
  const effectiveProb = Math.max(
    Math.round(maxProbNext12hPct),
    todayItem?.rainProbabilityPct ?? 0
  );
  const rainingNow = currentRainMm > 0.1 || isRainCode(currentCode);
  const stormToday =
    isStormCode(currentCode) || (todayItem ? isStormCode(todayItem.weatherCode) : false);
  const willRainToday =
    rainingNow || effectiveProb >= 45 || todayRainMm >= 1.0;

  let headline = 'Sem previsão de chuva hoje';
  let advice = `Chance de chuva baixa (${effectiveProb}%). Condições favoráveis para entregas normais.`;
  let severity: RealWeatherSnapshot['rainOutlook']['severity'] = 'none';

  if (stormToday) {
    headline = 'Alerta de tempestade hoje na região';
    advice = `Alta chance de chuva forte/raios (${effectiveProb}% · ${todayRainMm.toFixed(1)} mm). Reforce embalagens e marque Mau Tempo se necessário.`;
    severity = 'storm';
  } else if (rainingNow) {
    headline = 'Está chovendo agora na região';
    advice = `Precipitação ativa (${Math.max(currentRainMm, todayRainMm).toFixed(1)} mm). Proteja os pedidos contra água e avise os entregadores.`;
    severity = 'rain';
  } else if (willRainToday) {
    headline = `Previsão de chuva hoje (${effectiveProb}% de chance)`;
    advice = `Volume previsto de ${todayRainMm.toFixed(1)} mm. Prepare sacolas impermeáveis e fique atento ao fluxo de entregadores.`;
    severity = 'rain';
  } else if (effectiveProb >= 20) {
    headline = `Baixa possibilidade de chuva hoje (${effectiveProb}%)`;
    advice = 'Tempo parcialmente estável, mas pode ocorrer garoa isolada ao longo do dia.';
    severity = 'low';
  }

  const snapshot: RealWeatherSnapshot = {
    cityLabel,
    lat,
    lng,
    fetchedAtIso: new Date().toISOString(),
    current: {
      tempC: Math.round(Number(raw.current.temperature_2m)),
      feelsLikeC: Math.round(
        Number(raw.current.apparent_temperature ?? raw.current.temperature_2m)
      ),
      humidityPct: Math.round(Number(raw.current.relative_humidity_2m ?? 0)),
      windKmh: Math.round(Number(raw.current.wind_speed_10m ?? 0)),
      rainMm: Math.round(currentRainMm * 10) / 10,
      isDay: raw.current.is_day !== 0,
      weatherCode: currentCode,
      conditionLabel: currentMeta.label,
      icon: currentMeta.icon,
    },
    rainOutlook: {
      willRainToday,
      rainingNow,
      maxProbNext12hPct: effectiveProb,
      todayRainMm,
      headline,
      advice,
      severity,
    },
    daily,
  };

  writeCachedRealWeather(params.lojaId, snapshot);
  return snapshot;
}
