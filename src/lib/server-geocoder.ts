// Geocodificação server-side de endereços reais no Brasil.
// Utiliza a Google Maps Platform Geocoding HTTP REST API no servidor (evitando CORS e APIs legadas JS):
// https://developers.google.com/maps/documentation/geocoding/requests-geocoding?utm_campaign=gmp_mcp_codeassist_v1_aistudio

export interface GeocodedPoint {
  lat: number;
  lng: number;
  source: 'google' | 'nominatim';
  formattedAddress?: string;
}

const geocodeCache = new Map<string, { point: GeocodedPoint | null; expiresAt: number }>();
const CACHE_TTL_MS = 1000 * 60 * 60 * 12; // 12h em memória (respeitando limites de cache)

function sanitizePart(value: string | null | undefined): string {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) return '';
  const norm = trimmed
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  if (norm === 'nao informado' || norm === 'n/a' || norm === '-') return '';
  return trimmed;
}

function buildCandidateQueries(params: {
  endereco?: string | null;
  bairro?: string | null;
  cidade?: string | null;
  estado?: string | null;
  cep?: string | null;
}): string[] {
  const endereco = sanitizePart(params.endereco);
  const bairro = sanitizePart(params.bairro);
  const cidade = sanitizePart(params.cidade);
  const estado = sanitizePart(params.estado);
  const cepDigits = String(params.cep ?? '').replace(/\D/g, '');
  const cep =
    cepDigits.length === 8
      ? `${cepDigits.slice(0, 5)}-${cepDigits.slice(5)}`
      : '';

  const queries: string[] = [];
  const pushUnique = (parts: string[]) => {
    const cleaned = parts.filter(Boolean);
    if (cleaned.length < 2) return;
    const q = cleaned.join(', ');
    if (!queries.includes(q)) {
      queries.push(q);
    }
  };

  if (endereco) {
    pushUnique([endereco, bairro, cidade, estado, cep, 'Brasil']);
    pushUnique([endereco, cidade, estado, 'Brasil']);
  }
  if (cep) {
    pushUnique([cep, cidade, estado, 'Brasil']);
  }
  pushUnique([cidade, estado, 'Brasil']);
  return queries;
}

async function queryGoogleGeocodingApi(addressQuery: string): Promise<GeocodedPoint | null> {
  const apiKey = (
    process.env.GOOGLE_MAPS_API_KEY ||
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();

  if (!apiKey || apiKey === 'MY_GOOGLE_MAPS_API_KEY') {
    return null;
  }

  try {
    const url = new URL('https://maps.googleapis.com/maps/api/geocode/json');
    url.searchParams.set('address', addressQuery);
    url.searchParams.set('region', 'br');
    url.searchParams.set('language', 'pt-BR');
    url.searchParams.set('components', 'country:BR');
    url.searchParams.set('key', apiKey);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const response = await fetch(url.toString(), { signal: controller.signal });
    clearTimeout(timer);

    if (!response.ok) return null;
    const data = (await response.json()) as {
      status?: string;
      results?: Array<{
        formatted_address?: string;
        geometry?: { location?: { lat?: number; lng?: number } };
      }>;
    };

    if (data.status !== 'OK' || !Array.isArray(data.results) || data.results.length === 0) {
      return null;
    }

    const loc = data.results[0]?.geometry?.location;
    if (
      typeof loc?.lat === 'number' &&
      typeof loc?.lng === 'number' &&
      Number.isFinite(loc.lat) &&
      Number.isFinite(loc.lng)
    ) {
      return {
        lat: loc.lat,
        lng: loc.lng,
        source: 'google',
        formattedAddress: data.results[0]?.formatted_address,
      };
    }
    return null;
  } catch {
    return null;
  }
}

async function queryNominatimFallback(addressQuery: string): Promise<GeocodedPoint | null> {
  try {
    const url = new URL('https://nominatim.openstreetmap.org/search');
    url.searchParams.set('format', 'json');
    url.searchParams.set('limit', '1');
    url.searchParams.set('countrycodes', 'br');
    url.searchParams.set('q', addressQuery);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const response = await fetch(url.toString(), {
      signal: controller.signal,
      headers: {
        'User-Agent': 'BTMFoodDelivery/1.0 (real-location-sync)',
        'Accept-Language': 'pt-BR,pt;q=0.9',
      },
    });
    clearTimeout(timer);

    if (!response.ok) return null;
    const rows = (await response.json()) as Array<{
      lat?: string;
      lon?: string;
      display_name?: string;
    }>;

    if (!Array.isArray(rows) || rows.length === 0) return null;
    const lat = Number(rows[0]?.lat);
    const lng = Number(rows[0]?.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

    return {
      lat,
      lng,
      source: 'nominatim',
      formattedAddress: rows[0]?.display_name,
    };
  } catch {
    return null;
  }
}

/**
 * Converte endereço/cidade/estado real de uma loja brasileira em coordenadas (lat, lng) reais.
 * Retorna null quando não há endereço real válido — nunca inventa coordenadas de exemplo.
 */
export async function geocodeBrazilianAddressServer(params: {
  endereco?: string | null;
  bairro?: string | null;
  cidade?: string | null;
  estado?: string | null;
  cep?: string | null;
}): Promise<GeocodedPoint | null> {
  const queries = buildCandidateQueries(params);
  if (queries.length === 0) return null;

  const cacheKey = queries.join('|').toLowerCase();
  const cached = geocodeCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.point;
  }

  for (const q of queries) {
    const fromGoogle = await queryGoogleGeocodingApi(q);
    if (fromGoogle) {
      geocodeCache.set(cacheKey, { point: fromGoogle, expiresAt: Date.now() + CACHE_TTL_MS });
      return fromGoogle;
    }
    const fromNominatim = await queryNominatimFallback(q);
    if (fromNominatim) {
      geocodeCache.set(cacheKey, { point: fromNominatim, expiresAt: Date.now() + CACHE_TTL_MS });
      return fromNominatim;
    }
  }

  geocodeCache.set(cacheKey, { point: null, expiresAt: Date.now() + 1000 * 60 * 5 });
  return null;
}
