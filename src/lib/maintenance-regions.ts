import type { Loja, PedidoStatus } from '../types/btm.ts';

export const DEFAULT_CITY_MAINTENANCE_MESSAGE =
  'Estamos em manutenção na sua cidade e voltamos já já. Obrigado pela paciência!';

export const DEFAULT_STATE_MAINTENANCE_MESSAGE =
  'Estamos em manutenção no seu estado e voltamos já já. Obrigado pela paciência!';

export const DEFAULT_GLOBAL_MAINTENANCE_MESSAGE =
  'Estamos em manutenção no momento e voltamos já já. Obrigado pela paciência!';

export interface MaintenanceStateEntry {
  active: boolean;
  message: string;
  updatedAt?: string;
}

export interface MaintenanceCityEntry {
  active: boolean;
  cityName: string;
  stateCode: string;
  message: string;
  updatedAt?: string;
}

export interface MaintenanceConfig {
  maintenanceMode: boolean;
  maintenanceMessage: string;
  maintenanceStates: Record<string, MaintenanceStateEntry>;
  maintenanceCities: Record<string, MaintenanceCityEntry>;
  updatedAt?: string;
}

export const EMPTY_MAINTENANCE_CONFIG: MaintenanceConfig = {
  maintenanceMode: false,
  maintenanceMessage: '',
  maintenanceStates: {},
  maintenanceCities: {},
};

export interface ActiveMaintenanceResolution {
  inMaintenance: boolean;
  scope: 'NONE' | 'CITY' | 'STATE' | 'GLOBAL';
  message: string;
  cityName?: string;
  stateCode?: string;
}

export interface ActiveRegionCity {
  key: string;
  cityName: string;
  cityNorm: string;
  stateCode: string;
  storeCount: number;
}

export interface ActiveRegionStateGroup {
  stateCode: string;
  stateName: string;
  cities: ActiveRegionCity[];
  totalStores: number;
}

export const BR_STATE_NAMES: Record<string, string> = {
  AC: 'Acre',
  AL: 'Alagoas',
  AP: 'Amapá',
  AM: 'Amazonas',
  BA: 'Bahia',
  CE: 'Ceará',
  DF: 'Distrito Federal',
  ES: 'Espírito Santo',
  GO: 'Goiás',
  MA: 'Maranhão',
  MT: 'Mato Grosso',
  MS: 'Mato Grosso do Sul',
  MG: 'Minas Gerais',
  PA: 'Pará',
  PB: 'Paraíba',
  PR: 'Paraná',
  PE: 'Pernambuco',
  PI: 'Piauí',
  RJ: 'Rio de Janeiro',
  RN: 'Rio Grande do Norte',
  RS: 'Rio Grande do Sul',
  RO: 'Rondônia',
  RR: 'Roraima',
  SC: 'Santa Catarina',
  SP: 'São Paulo',
  SE: 'Sergipe',
  TO: 'Tocantins',
};

const STATE_NAME_TO_CODE: Record<string, string> = Object.entries(
  BR_STATE_NAMES
).reduce<Record<string, string>>((acc, [code, name]) => {
  acc[normalizePlainText(name)] = code;
  acc[code.toLowerCase()] = code;
  return acc;
}, {});

const KNOWN_CITY_TO_STATE: Record<string, string> = {
  alegre: 'ES',
  ibitirama: 'ES',
  guacui: 'ES',
  'jeronimo monteiro': 'ES',
  'cachoeiro de itapemirim': 'ES',
  cachoeiro: 'ES',
  'muniz freire': 'ES',
  iuna: 'ES',
  irupi: 'ES',
  ibatiba: 'ES',
  'conceicao do castelo': 'ES',
  brejetuba: 'ES',
  'dores do rio preto': 'ES',
  'divino de sao lourenco': 'ES',
  castelo: 'ES',
  'sao jose do calcado': 'ES',
  'bom jesus do norte': 'ES',
  'mimoso do sul': 'ES',
  apiaca: 'ES',
  'vargem alta': 'ES',
  'venda nova do imigrante': 'ES',
  vitoria: 'ES',
  'vila velha': 'ES',
  serra: 'ES',
  cariacica: 'ES',
  guarapari: 'ES',
  marataizes: 'ES',
  'espera feliz': 'MG',
  carangola: 'MG',
  lajinha: 'MG',
  manhuacu: 'MG',
  'alto caparao': 'MG',
  caparao: 'MG',
  'belo horizonte': 'MG',
  'rio de janeiro': 'RJ',
  'sao paulo': 'SP',
};

const TERMINAL_ORDER_STATUSES: ReadonlySet<string> = new Set([
  'ENTREGUE',
  'CANCELADO',
  'DEVOLVIDO',
  'NAO_DEVOLVIDO',
]);

export function isOrderInProgressStatus(
  status: PedidoStatus | string | null | undefined
): boolean {
  const s = String(status ?? '').trim().toUpperCase();
  if (!s) return false;
  return !TERMINAL_ORDER_STATUSES.has(s);
}

export function normalizePlainText(raw: string | null | undefined): string {
  return String(raw ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeStateCode(raw: string | null | undefined): string {
  const cleaned = String(raw ?? '').trim();
  if (!cleaned) return '';
  const upper2 = cleaned.toUpperCase();
  if (BR_STATE_NAMES[upper2]) return upper2;
  const norm = normalizePlainText(cleaned);
  if (STATE_NAME_TO_CODE[norm]) return STATE_NAME_TO_CODE[norm];
  const suffixMatch = cleaned.match(/(?:^|[\s,\-/])([A-Za-z]{2})\s*$/);
  if (suffixMatch) {
    const candidate = suffixMatch[1].toUpperCase();
    if (BR_STATE_NAMES[candidate]) return candidate;
  }
  return '';
}

export function cleanCityDisplayName(raw: string | null | undefined): string {
  const trimmed = String(raw ?? '').trim();
  if (!trimmed) return '';
  return trimmed
    .replace(/\s*[-–/,]\s*(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)\b\s*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeCityKey(raw: string | null | undefined): string {
  return normalizePlainText(cleanCityDisplayName(raw));
}

export function inferStateForCity(
  cityName: string | null | undefined,
  explicitState?: string | null,
  addressText?: string | null
): string {
  const fromExplicit = normalizeStateCode(explicitState);
  if (fromExplicit) return fromExplicit;
  const fromCityRaw = normalizeStateCode(cityName);
  if (fromCityRaw) return fromCityRaw;
  const fromAddress = normalizeStateCode(addressText);
  if (fromAddress) return fromAddress;
  const cityNorm = normalizeCityKey(cityName);
  if (cityNorm && KNOWN_CITY_TO_STATE[cityNorm]) {
    return KNOWN_CITY_TO_STATE[cityNorm];
  }
  if (addressText) {
    const addrNorm = normalizePlainText(addressText);
    for (const [knownCity, uf] of Object.entries(KNOWN_CITY_TO_STATE)) {
      if (knownCity.length >= 4 && addrNorm.includes(knownCity)) {
        return uf;
      }
    }
  }
  return 'ES';
}

export function buildCityMaintenanceKey(
  stateCode: string,
  cityName: string
): string {
  const uf = normalizeStateCode(stateCode) || 'ES';
  const cityNorm = normalizeCityKey(cityName);
  return `${uf}::${cityNorm}`;
}

export function getStateDisplayName(stateCode: string): string {
  const uf = normalizeStateCode(stateCode) || String(stateCode || '').toUpperCase();
  return BR_STATE_NAMES[uf] || uf;
}

export function parseMaintenanceConfigFromDoc(
  raw: Record<string, unknown> | null | undefined
): MaintenanceConfig {
  if (!raw || typeof raw !== 'object') {
    return {
      maintenanceMode: false,
      maintenanceMessage: '',
      maintenanceStates: {},
      maintenanceCities: {},
    };
  }
  const maintenanceMode = Boolean(raw.maintenanceMode);
  const maintenanceMessage =
    typeof raw.maintenanceMessage === 'string'
      ? raw.maintenanceMessage.slice(0, 500)
      : '';

  const maintenanceStates: Record<string, MaintenanceStateEntry> = {};
  if (raw.maintenanceStates && typeof raw.maintenanceStates === 'object') {
    for (const [key, value] of Object.entries(
      raw.maintenanceStates as Record<string, unknown>
    )) {
      const uf = normalizeStateCode(key);
      if (!uf || !value || typeof value !== 'object') continue;
      const obj = value as Record<string, unknown>;
      maintenanceStates[uf] = {
        active: Boolean(obj.active),
        message: typeof obj.message === 'string' ? obj.message.slice(0, 500) : '',
        updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : undefined,
      };
    }
  }

  const maintenanceCities: Record<string, MaintenanceCityEntry> = {};
  if (raw.maintenanceCities && typeof raw.maintenanceCities === 'object') {
    for (const [key, value] of Object.entries(
      raw.maintenanceCities as Record<string, unknown>
    )) {
      if (!value || typeof value !== 'object') continue;
      const obj = value as Record<string, unknown>;
      const rawCityName = cleanCityDisplayName(
        typeof obj.cityName === 'string' ? obj.cityName : key.split('::')[1] || key
      );
      const rawStateCode = normalizeStateCode(
        typeof obj.stateCode === 'string' ? obj.stateCode : key.split('::')[0] || ''
      );
      const cityNorm = normalizeCityKey(rawCityName);
      if (!cityNorm) continue;
      const uf = rawStateCode || inferStateForCity(rawCityName);
      const canonicalKey = `${uf}::${cityNorm}`;
      maintenanceCities[canonicalKey] = {
        active: Boolean(obj.active),
        cityName: rawCityName,
        stateCode: uf,
        message: typeof obj.message === 'string' ? obj.message.slice(0, 500) : '',
        updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : undefined,
      };
    }
  }

  return {
    maintenanceMode,
    maintenanceMessage,
    maintenanceStates,
    maintenanceCities,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : undefined,
  };
}

export function extractCityAndStateFromLocation(input: {
  city?: string | null;
  state?: string | null;
  addressText?: string | null;
  knownCities?: Array<{ cityName: string; stateCode: string }>;
}): { cityName: string; cityNorm: string; stateCode: string } {
  const directCity = cleanCityDisplayName(input.city);
  let cityName = directCity;
  let stateCode = normalizeStateCode(input.state) || normalizeStateCode(input.city);

  const addrText = String(input.addressText ?? '').trim();
  if (!stateCode && addrText) {
    stateCode = normalizeStateCode(addrText);
  }

  if (!cityName && addrText) {
    const addrNorm = normalizePlainText(addrText);
    if (input.knownCities && input.knownCities.length > 0) {
      const sortedKnown = [...input.knownCities].sort(
        (a, b) => b.cityName.length - a.cityName.length
      );
      for (const known of sortedKnown) {
        const kNorm = normalizeCityKey(known.cityName);
        if (kNorm.length >= 3 && addrNorm.includes(kNorm)) {
          cityName = known.cityName;
          if (!stateCode && known.stateCode) {
            stateCode = normalizeStateCode(known.stateCode);
          }
          break;
        }
      }
    }

    if (!cityName) {
      const knownEntries = Object.entries(KNOWN_CITY_TO_STATE).sort(
        (a, b) => b[0].length - a[0].length
      );
      for (const [kCity, kUf] of knownEntries) {
        if (kCity.length >= 4 && addrNorm.includes(kCity)) {
          cityName = kCity;
          if (!stateCode) stateCode = kUf;
          break;
        }
      }
    }

    if (!cityName) {
      const cleanedAddr = addrText
        .replace(
          /\s*[-–/,]\s*(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)\b/gi,
          ''
        )
        .replace(/\b\d{5}-?\d{3}\b/g, '')
        .trim();
      const parts = cleanedAddr
        .split(/[-–,]/)
        .map((p) => p.trim())
        .filter((p) => p.length >= 3 && !/^\d+$/.test(p));
      if (parts.length > 0) {
        cityName = parts[parts.length - 1];
      }
    }
  }

  const cityNorm = normalizeCityKey(cityName);
  if (!stateCode && cityNorm) {
    if (input.knownCities) {
      const match = input.knownCities.find(
        (c) => normalizeCityKey(c.cityName) === cityNorm
      );
      if (match?.stateCode) {
        stateCode = normalizeStateCode(match.stateCode);
      }
    }
    if (!stateCode && KNOWN_CITY_TO_STATE[cityNorm]) {
      stateCode = KNOWN_CITY_TO_STATE[cityNorm];
    }
  }

  return { cityName, cityNorm, stateCode };
}

export function buildActiveRegionGroups(
  lojas: Loja[],
  config?: MaintenanceConfig | null
): ActiveRegionStateGroup[] {
  const cityMap = new Map<string, ActiveRegionCity>();

  for (const loja of lojas) {
    const rawCity = cleanCityDisplayName(loja.cidade);
    if (!rawCity) continue;
    const cityNorm = normalizeCityKey(rawCity);
    if (!cityNorm) continue;
    const stateCode = inferStateForCity(loja.cidade, loja.estado, loja.endereco);
    const key = `${stateCode}::${cityNorm}`;
    const existing = cityMap.get(key);
    if (existing) {
      existing.storeCount += 1;
      // Prefer display name with accents/proper casing if available
      if (rawCity.length >= existing.cityName.length && /[À-ÿ]/.test(rawCity)) {
        existing.cityName = rawCity;
      }
    } else {
      cityMap.set(key, {
        key,
        cityName: rawCity,
        cityNorm,
        stateCode,
        storeCount: 1,
      });
    }
  }

  // Keep any city currently marked in maintenance visible even if stores change
  if (config?.maintenanceCities) {
    for (const entry of Object.values(config.maintenanceCities)) {
      if (!entry.active) continue;
      const cityNorm = normalizeCityKey(entry.cityName);
      if (!cityNorm) continue;
      const stateCode = normalizeStateCode(entry.stateCode) || inferStateForCity(entry.cityName);
      const key = `${stateCode}::${cityNorm}`;
      if (!cityMap.has(key)) {
        cityMap.set(key, {
          key,
          cityName: cleanCityDisplayName(entry.cityName),
          cityNorm,
          stateCode,
          storeCount: 0,
        });
      }
    }
  }

  const stateMap = new Map<string, ActiveRegionStateGroup>();
  for (const city of cityMap.values()) {
    const group = stateMap.get(city.stateCode);
    if (group) {
      group.cities.push(city);
      group.totalStores += city.storeCount;
    } else {
      stateMap.set(city.stateCode, {
        stateCode: city.stateCode,
        stateName: getStateDisplayName(city.stateCode),
        cities: [city],
        totalStores: city.storeCount,
      });
    }
  }

  const groups = Array.from(stateMap.values());
  for (const group of groups) {
    group.cities.sort((a, b) =>
      a.cityName.localeCompare(b.cityName, 'pt-BR', { sensitivity: 'base' })
    );
  }
  groups.sort((a, b) =>
    a.stateName.localeCompare(b.stateName, 'pt-BR', { sensitivity: 'base' })
  );
  return groups;
}

/**
 * Resolve se uma localização está em manutenção seguindo a hierarquia:
 * - "Todas as cidades" vale para todos
 * - Estado em manutenção vale para todas as cidades daquele estado
 * - Cidade em manutenção vale para aquela cidade
 *
 * A mensagem exibida é sempre a mais específica disponível:
 * 1) Mensagem da cidade (se configurada)
 * 2) Mensagem do estado (se configurada)
 * 3) Mensagem geral ("Todas as cidades")
 */
export function resolveMaintenanceForLocation(
  config: MaintenanceConfig | null | undefined,
  input: {
    city?: string | null;
    state?: string | null;
    addressText?: string | null;
    knownCities?: Array<{ cityName: string; stateCode: string }>;
  }
): ActiveMaintenanceResolution {
  if (!config) {
    return { inMaintenance: false, scope: 'NONE', message: '' };
  }

  const configuredKnownCities: Array<{ cityName: string; stateCode: string }> = [
    ...(input.knownCities ?? []),
    ...Object.values(config.maintenanceCities).map((c) => ({
      cityName: c.cityName,
      stateCode: c.stateCode,
    })),
  ];

  const extracted = extractCityAndStateFromLocation({
    city: input.city,
    state: input.state,
    addressText: input.addressText,
    knownCities: configuredKnownCities,
  });

  let cityEntry: MaintenanceCityEntry | undefined;
  if (extracted.cityNorm) {
    if (extracted.stateCode) {
      cityEntry =
        config.maintenanceCities[`${extracted.stateCode}::${extracted.cityNorm}`];
    }
    if (!cityEntry) {
      cityEntry = Object.values(config.maintenanceCities).find(
        (entry) => normalizeCityKey(entry.cityName) === extracted.cityNorm
      );
    }
  }

  const resolvedStateCode =
    extracted.stateCode ||
    (cityEntry?.stateCode ? normalizeStateCode(cityEntry.stateCode) : '');
  const stateEntry = resolvedStateCode
    ? config.maintenanceStates[resolvedStateCode]
    : undefined;

  const cityActive = Boolean(cityEntry?.active);
  const stateActive = Boolean(stateEntry?.active);
  const globalActive = Boolean(config.maintenanceMode);

  if (!cityActive && !stateActive && !globalActive) {
    return {
      inMaintenance: false,
      scope: 'NONE',
      message: '',
      cityName: extracted.cityName || undefined,
      stateCode: resolvedStateCode || undefined,
    };
  }

  const cityMsg = cityEntry?.active ? cityEntry.message.trim() : '';
  const stateMsg = stateEntry?.active ? stateEntry.message.trim() : '';
  const globalMsg = globalActive ? config.maintenanceMessage.trim() : '';

  const fallbackMsg = cityActive
    ? DEFAULT_CITY_MAINTENANCE_MESSAGE
    : stateActive
    ? DEFAULT_STATE_MAINTENANCE_MESSAGE
    : DEFAULT_GLOBAL_MAINTENANCE_MESSAGE;

  const message = cityMsg || stateMsg || globalMsg || fallbackMsg;
  const scope: ActiveMaintenanceResolution['scope'] = cityActive
    ? 'CITY'
    : stateActive
    ? 'STATE'
    : 'GLOBAL';

  return {
    inMaintenance: true,
    scope,
    message,
    cityName: cityEntry?.cityName || extracted.cityName || undefined,
    stateCode: resolvedStateCode || undefined,
  };
}
