import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUp,
  Box,
  CheckCircle2,
  Compass,
  CornerUpLeft,
  CornerUpRight,
  Download,
  Eye,
  EyeOff,
  Flag,
  Loader2,
  LocateFixed,
  MapPin,
  Maximize2,
  Minimize2,
  Minus,
  Moon,
  Navigation,
  Plus,
  RotateCcw,
  Search,
  Sun,
  WifiOff,
  X,
} from 'lucide-react';
import {
  ALEGRE_ES_CENTER,
  type Entregador,
  type Loja,
  type OrderedBatchStop,
  type Pedido,
  haversineKm,
} from '../types/btm.ts';
import {
  type DriverMapTheme,
  type OfflineMapPackMeta,
  type RouteNavigationStep,
  buildBtmMapStyle,
  fetchOrLoadCachedRoute,
  formatManeuverDistance,
  getSavedDriverMapTheme,
  listDownloadedMapPacks,
  prepareMapLibreWorker,
  registerBtmMapProtocols,
  saveDriverMapTheme,
} from '../lib/offline-map-packs.ts';
import { isValidNonZeroCoords } from '../lib/geo-validation.ts';
import { canDriverSeeCustomerName } from '../lib/delivery-pin.ts';
import { getOfflineDeliveryPackage } from '../lib/offline-delivery-package.ts';
import {
  computePolylineLengthKm,
  computeRemainingPolylineKm,
  decodePolyline6,
} from '../lib/paved-route-selector.ts';
import {
  GPS_VOICE_CONFIG_EVENT,
  type GpsVoicePackConfig,
  buildNavigationVoicePhrase,
  getLendarioManeuverClip,
  getZeComeiaManeuverEvent,
  prefetchAllZeComeiaVoices,
  preloadAllLendarioAudios,
  preloadFemaleGpsVoices,
  readGpsVoiceConfig,
  speakFemaleGpsInstruction,
  speakLendarioDriverEvent,
  speakZeComeiaGpsEvent,
  stopGpsVoiceSpeech,
} from '../lib/gps-voice-navigation.ts';

export interface EntregadorRunMapProps {
  pedido?: Pedido | null;
  loja?: Loja;
  entregador: Entregador;
  /** Todas as paradas ativas da rota (1 a 3 pedidos) para exibir pins numerados e voz multi-parada */
  batchStops?: OrderedBatchStop[];
  isOnline: boolean;
  /** Direção em graus (0 = Norte, 90 = Leste, 180 = Sul, 270 = Oeste) vinda do GPS */
  driverHeading?: number | null;
  /** Velocidade em m/s vinda do GPS */
  driverSpeed?: number | null;
  /** Permite abrir em tela cheia dentro do próprio app (modo navegação 99) */
  fullscreen?: boolean;
  onFullscreenChange?: (open: boolean) => void;
  /** Aviso de pacote offline com mais de 7 dias */
  hasOutdatedMapPack?: boolean;
  downloadedPacksCount?: number;
  onOpenOfflineMaps?: () => void;
}

const ROUTE_ACTIVE_SOURCE = 'btm-route-active';
const ROUTE_NEXT_SOURCE = 'btm-route-next';

function quantizeCoord(coord: { lat: number; lng: number } | null): string {
  if (!coord || !Number.isFinite(coord.lat) || !Number.isFinite(coord.lng)) {
    return '';
  }
  return `${Math.round(coord.lat * 2500) / 2500},${Math.round(coord.lng * 2500) / 2500}`;
}

function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function computeBearingDeg(
  from: { lat: number; lng: number },
  to: { lat: number; lng: number }
): number {
  const lat1 = (from.lat * Math.PI) / 180;
  const lat2 = (to.lat * Math.PI) / 180;
  const dLng = ((to.lng - from.lng) * Math.PI) / 180;
  const y = Math.sin(dLng) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  return normalizeDeg((Math.atan2(y, x) * 180) / Math.PI);
}

function lerpAngleDeg(current: number, target: number, factor: number): number {
  const diff = ((((target - current) % 360) + 540) % 360) - 180;
  return normalizeDeg(current + diff * factor);
}

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgNode<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string>,
  text?: string
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, v);
  }
  if (text !== undefined) {
    node.textContent = text;
  }
  return node;
}

function createMotoMarkerElement(): HTMLDivElement {
  const el = document.createElement('div');
  el.className = 'btm-moto-marker';
  el.style.width = '54px';
  el.style.height = '64px';
  el.style.display = 'flex';
  el.style.alignItems = 'center';
  el.style.justifyContent = 'center';
  el.style.pointerEvents = 'none';

  // Motinha laranja construída via DOM SVG seguro (zero innerHTML, zero pontinho azul)
  const svg = svgNode('svg', {
    width: '54',
    height: '64',
    viewBox: '0 0 54 64',
    fill: 'none',
  });
  svg.style.filter = 'drop-shadow(0 5px 8px rgba(0,0,0,0.38))';

  const defs = svgNode('defs', {});
  const grad = svgNode('linearGradient', {
    id: 'btmHeadlightGlow',
    x1: '27',
    y1: '2',
    x2: '27',
    y2: '19',
    gradientUnits: 'userSpaceOnUse',
  });
  grad.appendChild(
    svgNode('stop', { offset: '0%', 'stop-color': '#FF9E44', 'stop-opacity': '0' })
  );
  grad.appendChild(
    svgNode('stop', { offset: '100%', 'stop-color': '#FF6A00', 'stop-opacity': '0.55' })
  );
  defs.appendChild(grad);
  svg.appendChild(defs);

  svg.appendChild(svgNode('path', { d: 'M27 2 L14 19 L40 19 Z', fill: 'url(#btmHeadlightGlow)' }));
  svg.appendChild(
    svgNode('circle', {
      cx: '27',
      cy: '34',
      r: '22',
      fill: '#FF6A00',
      'fill-opacity': '0.16',
      stroke: '#FF6A00',
      'stroke-opacity': '0.45',
      'stroke-width': '1.5',
    })
  );
  svg.appendChild(
    svgNode('rect', {
      x: '24',
      y: '10',
      width: '6',
      height: '11',
      rx: '3',
      fill: '#1F242D',
      stroke: '#FFFFFF',
      'stroke-width': '1',
    })
  );
  svg.appendChild(
    svgNode('ellipse', {
      cx: '27',
      cy: '17.5',
      rx: '3.8',
      ry: '2.2',
      fill: '#FFF7D6',
      stroke: '#FF6A00',
      'stroke-width': '1',
    })
  );
  svg.appendChild(
    svgNode('path', {
      d: 'M14 23 C19 20, 35 20, 40 23',
      stroke: '#1F242D',
      'stroke-width': '3.2',
      'stroke-linecap': 'round',
    })
  );
  svg.appendChild(svgNode('circle', { cx: '14', cy: '23', r: '2.2', fill: '#FF6A00', stroke: '#1F242D', 'stroke-width': '1' }));
  svg.appendChild(svgNode('circle', { cx: '40', cy: '23', r: '2.2', fill: '#FF6A00', stroke: '#1F242D', 'stroke-width': '1' }));
  svg.appendChild(
    svgNode('path', {
      d: 'M20 21 C20 17, 34 17, 34 21 L33 35 C33 38, 21 38, 21 35 Z',
      fill: '#FF6A00',
      stroke: '#FFFFFF',
      'stroke-width': '1.4',
    })
  );
  svg.appendChild(
    svgNode('rect', {
      x: '23.5',
      y: '49',
      width: '7',
      height: '11',
      rx: '3.5',
      fill: '#1F242D',
      stroke: '#FFFFFF',
      'stroke-width': '1',
    })
  );
  svg.appendChild(
    svgNode('ellipse', {
      cx: '27',
      cy: '31',
      rx: '8.5',
      ry: '5.5',
      fill: '#262A34',
      stroke: '#FFFFFF',
      'stroke-width': '1',
    })
  );
  svg.appendChild(
    svgNode('circle', {
      cx: '27',
      cy: '29.5',
      r: '5.5',
      fill: '#FF7D1F',
      stroke: '#FFFFFF',
      'stroke-width': '1.4',
    })
  );
  svg.appendChild(
    svgNode('path', {
      d: 'M23.5 26.5 C25.5 25, 28.5 25, 30.5 26.5',
      stroke: '#1F242D',
      'stroke-width': '2',
      'stroke-linecap': 'round',
    })
  );
  svg.appendChild(
    svgNode('rect', {
      x: '17',
      y: '37',
      width: '20',
      height: '16',
      rx: '3.5',
      fill: '#FF5500',
      stroke: '#FFFFFF',
      'stroke-width': '1.8',
    })
  );
  svg.appendChild(svgNode('rect', { x: '19.5', y: '40', width: '15', height: '2.6', rx: '1.2', fill: '#FFE066' }));
  svg.appendChild(
    svgNode('rect', {
      x: '21',
      y: '45',
      width: '12',
      height: '4.5',
      rx: '1.4',
      fill: '#FFFFFF',
      'fill-opacity': '0.92',
    })
  );
  svg.appendChild(
    svgNode(
      'text',
      {
        x: '27',
        y: '48.5',
        'text-anchor': 'middle',
        'font-size': '4.4',
        'font-weight': '900',
        'font-family': 'system-ui, sans-serif',
        fill: '#FF5500',
      },
      'BTM'
    )
  );

  el.appendChild(svg);
  return el;
}

function createPinMarkerElement(params: {
  label: string;
  variant: 'store' | 'customer' | 'upcoming' | 'search';
  stopBadge?: number;
}): HTMLDivElement {
  const { label, variant, stopBadge } = params;
  const isStore = variant === 'store';
  const isUpcoming = variant === 'upcoming';
  const isSearch = variant === 'search';
  const el = document.createElement('div');
  el.style.display = 'flex';
  el.style.flexDirection = 'column';
  el.style.alignItems = 'center';
  el.style.pointerEvents = 'none';
  el.style.transform = 'translateY(-14px)';

  const badge = document.createElement('span');
  badge.textContent = stopBadge ? `${stopBadge}ª · ${label}` : label;
  badge.style.maxWidth = '144px';
  badge.style.overflow = 'hidden';
  badge.style.textOverflow = 'ellipsis';
  badge.style.whiteSpace = 'nowrap';
  badge.style.fontSize = '10px';
  badge.style.fontWeight = '800';
  badge.style.padding = '3px 7px';
  badge.style.borderRadius = '8px';
  badge.style.marginBottom = '4px';
  badge.style.boxShadow = '0 3px 10px rgba(0,0,0,0.28)';
  if (isStore) {
    badge.style.background = '#FFFFFF';
    badge.style.color = '#D94D00';
    badge.style.border = '1.5px solid #FF6A00';
  } else if (isSearch) {
    badge.style.background = '#1A1622';
    badge.style.color = '#FFFFFF';
    badge.style.border = '1.5px solid #FF6A00';
  } else if (isUpcoming) {
    badge.style.background = '#FF6A00';
    badge.style.color = '#FFFFFF';
    badge.style.border = '1.5px solid #FFFFFF';
  } else {
    badge.style.background = '#059669';
    badge.style.color = '#FFFFFF';
    badge.style.border = '1.5px solid #FFFFFF';
  }

  const pin = document.createElement('div');
  pin.style.width = '30px';
  pin.style.height = '30px';
  pin.style.borderRadius = isStore ? '10px' : '999px';
  pin.style.display = 'flex';
  pin.style.alignItems = 'center';
  pin.style.justifyContent = 'center';
  pin.style.boxShadow = '0 4px 12px rgba(0,0,0,0.34)';
  pin.style.border = '2.5px solid #FFFFFF';

  if (isStore) {
    pin.style.background = '#FF6A00';
    const icon = svgNode('svg', {
      width: '15',
      height: '15',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: '#FFFFFF',
      'stroke-width': '2.4',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    });
    for (const d of [
      'm2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7',
      'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8',
      'M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4',
      'M2 7h20',
    ]) {
      icon.appendChild(svgNode('path', { d }));
    }
    pin.appendChild(icon);
  } else if (isSearch) {
    pin.style.background = '#1A1622';
    pin.style.border = '2.5px solid #FF6A00';
    const icon = svgNode('svg', {
      width: '15',
      height: '15',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: '#FFFFFF',
      'stroke-width': '2.4',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    });
    icon.appendChild(svgNode('path', { d: 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0' }));
    icon.appendChild(svgNode('circle', { cx: '12', cy: '10', r: '3' }));
    pin.appendChild(icon);
  } else if (stopBadge) {
    pin.style.background = isUpcoming ? '#FF6A00' : '#059669';
    pin.style.color = '#FFFFFF';
    pin.style.fontSize = '13px';
    pin.style.fontWeight = '900';
    pin.textContent = String(stopBadge);
  } else {
    pin.style.background = '#059669';
    const icon = svgNode('svg', {
      width: '15',
      height: '15',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: '#FFFFFF',
      'stroke-width': '2.4',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    });
    icon.appendChild(svgNode('path', { d: 'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8' }));
    icon.appendChild(
      svgNode('path', {
        d: 'M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
      })
    );
    pin.appendChild(icon);
  }

  const tip = document.createElement('div');
  tip.style.width = '0';
  tip.style.height = '0';
  tip.style.borderLeft = '6px solid transparent';
  tip.style.borderRight = '6px solid transparent';
  tip.style.borderTop = isStore || isUpcoming || isSearch ? '8px solid #FF6A00' : '8px solid #059669';
  tip.style.marginTop = '-1px';

  el.appendChild(badge);
  el.appendChild(pin);
  el.appendChild(tip);
  return el;
}

function ensureRouteLayers(
  map: maplibregl.Map,
  theme: DriverMapTheme,
  activeCoords: [number, number][],
  nextCoords: [number, number][]
): void {
  if (!map.isStyleLoaded()) return;

  const isDark = theme === 'dark';
  const activeData = {
    type: 'FeatureCollection' as const,
    features:
      activeCoords.length >= 2
        ? [
            {
              type: 'Feature' as const,
              properties: {},
              geometry: {
                type: 'LineString' as const,
                coordinates: activeCoords,
              },
            },
          ]
        : [],
  };
  const nextData = {
    type: 'FeatureCollection' as const,
    features:
      nextCoords.length >= 2
        ? [
            {
              type: 'Feature' as const,
              properties: {},
              geometry: {
                type: 'LineString' as const,
                coordinates: nextCoords,
              },
            },
          ]
        : [],
  };

  const existingActive = map.getSource(ROUTE_ACTIVE_SOURCE) as
    | maplibregl.GeoJSONSource
    | undefined;
  if (existingActive) {
    existingActive.setData(activeData);
  } else {
    map.addSource(ROUTE_ACTIVE_SOURCE, {
      type: 'geojson',
      data: activeData,
    });
  }

  const existingNext = map.getSource(ROUTE_NEXT_SOURCE) as
    | maplibregl.GeoJSONSource
    | undefined;
  if (existingNext) {
    existingNext.setData(nextData);
  } else {
    map.addSource(ROUTE_NEXT_SOURCE, {
      type: 'geojson',
      data: nextData,
    });
  }

  const beforeBuildingsId = map.getLayer('buildings-3d')
    ? 'buildings-3d'
    : undefined;

  // Trecho seguinte (Loja -> Cliente enquanto vai buscar na loja): laranja suave tracejado
  if (!map.getLayer('btm-route-next-line')) {
    map.addLayer(
      {
        id: 'btm-route-next-line',
        type: 'line',
        source: ROUTE_NEXT_SOURCE,
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': isDark ? '#FF9A4D' : '#FF8C38',
          'line-width': ['interpolate', ['linear'], ['zoom'], 12, 3.5, 17, 6],
          'line-opacity': 0.72,
          'line-dasharray': [2, 1.5],
        },
      },
      beforeBuildingsId
    );
  }

  // Sombra 3D sob a linha da rota ativa
  if (!map.getLayer('btm-route-active-shadow')) {
    map.addLayer(
      {
        id: 'btm-route-active-shadow',
        type: 'line',
        source: ROUTE_ACTIVE_SOURCE,
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': isDark ? '#000000' : '#7A2800',
          'line-width': ['interpolate', ['linear'], ['zoom'], 12, 10, 17, 17],
          'line-opacity': isDark ? 0.55 : 0.28,
          'line-blur': 4,
          'line-translate': [0, 3.5],
        },
      },
      beforeBuildingsId
    );
  }

  // Contorno luminoso da rota ativa
  if (!map.getLayer('btm-route-active-casing')) {
    map.addLayer(
      {
        id: 'btm-route-active-casing',
        type: 'line',
        source: ROUTE_ACTIVE_SOURCE,
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': isDark ? '#FFD2A6' : '#FFFFFF',
          'line-width': ['interpolate', ['linear'], ['zoom'], 12, 9, 17, 14.5],
          'line-opacity': 0.96,
        },
      },
      beforeBuildingsId
    );
  }

  // Linha principal da rota em laranja forte da marca
  if (!map.getLayer('btm-route-active-core')) {
    map.addLayer(
      {
        id: 'btm-route-active-core',
        type: 'line',
        source: ROUTE_ACTIVE_SOURCE,
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': isDark ? '#FF6A00' : '#FF4800',
          'line-width': ['interpolate', ['linear'], ['zoom'], 12, 6, 17, 10],
          'line-opacity': 1,
        },
      },
      beforeBuildingsId
    );
  }

  // Realce sutil acima dos prédios 3D para a rota nunca sumir atrás de edifícios altos
  if (!map.getLayer('btm-route-active-3d-xray')) {
    map.addLayer({
      id: 'btm-route-active-3d-xray',
      type: 'line',
      source: ROUTE_ACTIVE_SOURCE,
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: {
        'line-color': '#FF5500',
        'line-width': ['interpolate', ['linear'], ['zoom'], 12, 4, 17, 6.5],
        'line-opacity': 0.38,
      },
    });
  }
}

interface AddressSuggestion {
  id: string;
  name: string;
  subtitle: string;
  lat: number;
  lng: number;
  offline?: boolean;
}

const SEARCH_DEBOUNCE_MS = 400;
const SEARCH_TIMEOUT_MS = 5000;
const MAX_SEARCH_SUGGESTIONS = 5;
const SEARCH_NOT_FOUND_MSG = 'Não achei, tenta de novo';
const SEARCH_CACHE_KEY = 'btm_gps_search_cache_v1';
const SEARCH_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const SEARCH_CACHE_MAX_ENTRIES = 40;

interface CachedSearchEntry {
  ts: number;
  results: AddressSuggestion[];
}

const memorySearchCache = new Map<string, CachedSearchEntry>();
let searchCacheHydrated = false;

function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function hydrateSearchCache() {
  if (searchCacheHydrated || typeof window === 'undefined') return;
  searchCacheHydrated = true;
  try {
    const raw = window.localStorage.getItem(SEARCH_CACHE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, CachedSearchEntry>;
    const now = Date.now();
    for (const [key, entry] of Object.entries(parsed)) {
      if (
        entry &&
        typeof entry.ts === 'number' &&
        Array.isArray(entry.results) &&
        now - entry.ts < SEARCH_CACHE_TTL_MS
      ) {
        memorySearchCache.set(key, entry);
      }
    }
  } catch {
    // ignora cache corrompido
  }
}

function readCachedSearch(normKey: string): AddressSuggestion[] | null {
  hydrateSearchCache();
  const entry = memorySearchCache.get(normKey);
  if (!entry) return null;
  if (Date.now() - entry.ts >= SEARCH_CACHE_TTL_MS) {
    memorySearchCache.delete(normKey);
    return null;
  }
  return entry.results;
}

function writeCachedSearch(normKey: string, results: AddressSuggestion[]) {
  if (results.length === 0) return;
  hydrateSearchCache();
  memorySearchCache.set(normKey, { ts: Date.now(), results });
  if (memorySearchCache.size > SEARCH_CACHE_MAX_ENTRIES) {
    const oldestKey = memorySearchCache.keys().next().value;
    if (oldestKey) memorySearchCache.delete(oldestKey);
  }
  if (typeof window === 'undefined') return;
  try {
    const obj: Record<string, CachedSearchEntry> = {};
    for (const [k, v] of memorySearchCache.entries()) {
      obj[k] = v;
    }
    window.localStorage.setItem(SEARCH_CACHE_KEY, JSON.stringify(obj));
  } catch {
    // ignora limite de armazenamento
  }
}

interface AddressSearchOverlayProps {
  isDarkTheme: boolean;
  isFullscreen: boolean;
  isOnline: boolean;
  downloadedPacksCount: number;
  driverPosRef: React.MutableRefObject<{ lat: number; lng: number }>;
  dismissSignal: number;
  onSelect: (item: AddressSuggestion) => void;
  onActiveChange: (active: boolean) => void;
}

const AddressSearchOverlay = React.memo<AddressSearchOverlayProps>(
  ({
    isDarkTheme,
    isFullscreen,
    isOnline,
    downloadedPacksCount,
    driverPosRef,
    dismissSignal,
    onSelect,
    onActiveChange,
  }) => {
    const [query, setQuery] = useState('');
    const [focused, setFocused] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [results, setResults] = useState<AddressSuggestion[]>([]);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const offlinePacksRef = useRef<OfflineMapPackMeta[]>([]);
    const abortRef = useRef<AbortController | null>(null);
    const activeReportedRef = useRef<boolean>(false);
    const lastDismissSignalRef = useRef<number>(dismissSignal);

    const reportActive = useCallback(
      (next: boolean) => {
        if (activeReportedRef.current !== next) {
          activeReportedRef.current = next;
          onActiveChange(next);
        }
      },
      [onActiveChange]
    );

    useEffect(() => {
      reportActive(focused || query.length > 0);
    }, [focused, query.length, reportActive]);

    // Precarrega metadados dos pacotes offline baixados (rápido e local)
    useEffect(() => {
      if (!isFullscreen) return;
      let cancelled = false;
      listDownloadedMapPacks()
        .then((packs) => {
          if (!cancelled) offlinePacksRef.current = packs;
        })
        .catch(() => {
          // ignora erro de leitura do IndexedDB
        });
      return () => {
        cancelled = true;
      };
    }, [isFullscreen, downloadedPacksCount]);

    const dismiss = useCallback(() => {
      abortRef.current?.abort();
      abortRef.current = null;
      inputRef.current?.blur();
      setQuery('');
      setResults([]);
      setError(null);
      setLoading(false);
      setFocused(false);
      reportActive(false);
      if (
        typeof window !== 'undefined' &&
        (window.scrollY !== 0 || window.scrollX !== 0)
      ) {
        window.scrollTo(0, 0);
      }
    }, [reportActive]);

    // Permite que o botão Voltar do celular ou Sair feche a busca sem travar
    useEffect(() => {
      if (dismissSignal !== lastDismissSignalRef.current) {
        lastDismissSignalRef.current = dismissSignal;
        dismiss();
      }
    }, [dismissSignal, dismiss]);

    // Cancela qualquer requisição pendente ao desmontar
    useEffect(() => {
      return () => {
        abortRef.current?.abort();
        abortRef.current = null;
      };
    }, []);

    // Busca leve: 400ms debounce, mín 3 letras, offline primeiro, cache, máx 5 resultados e timeout rígido de 5s
    useEffect(() => {
      const q = query.trim();
      if (!isFullscreen || q.length < 3) {
        abortRef.current?.abort();
        abortRef.current = null;
        setResults([]);
        setLoading(false);
        setError(null);
        return;
      }

      const normQ = normalizeSearchText(q);
      const offlineMatches: AddressSuggestion[] = offlinePacksRef.current
        .filter((pack) => {
          const hay = normalizeSearchText(`${pack.name} ${pack.state}`);
          return hay.includes(normQ);
        })
        .slice(0, MAX_SEARCH_SUGGESTIONS)
        .map((pack) => ({
          id: `offline_${pack.cityId}`,
          name: `${pack.name} - ${pack.state}`,
          subtitle: 'Mapa offline baixado',
          lat: pack.lat,
          lng: pack.lng,
          offline: true,
        }));

      const mergeWithOffline = (onlineItems: AddressSuggestion[]) => {
        const merged: AddressSuggestion[] = [];
        const seen = new Set<string>();
        const pushUnique = (item: AddressSuggestion) => {
          if (
            merged.length >= MAX_SEARCH_SUGGESTIONS ||
            !Number.isFinite(item.lat) ||
            !Number.isFinite(item.lng)
          ) {
            return;
          }
          const key = `${item.lat.toFixed(3)},${item.lng.toFixed(3)}:${normalizeSearchText(item.name)}`;
          if (seen.has(key)) return;
          seen.add(key);
          merged.push(item);
        };
        for (const item of offlineMatches) pushUnique(item);
        for (const item of onlineItems) pushUnique(item);
        return merged;
      };

      // Cache instantâneo (sem ir na rede de novo)
      const cached = readCachedSearch(normQ);
      if (cached) {
        abortRef.current?.abort();
        abortRef.current = null;
        setResults(mergeWithOffline(cached));
        setLoading(false);
        setError(null);
        return;
      }

      // Mostra resultados offline imediatamente enquanto espera o debounce
      if (offlineMatches.length > 0) {
        setResults(offlineMatches);
        setError(null);
      }

      const isDeviceOffline =
        !isOnline && typeof navigator !== 'undefined' && !navigator.onLine;
      if (isDeviceOffline) {
        setLoading(false);
        if (offlineMatches.length === 0) {
          setResults([]);
          setError(SEARCH_NOT_FOUND_MSG);
        }
        return;
      }

      let cancelled = false;
      let timedOut = false;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      const debounceTimer = window.setTimeout(() => {
        if (cancelled) return;
        setLoading(true);
        setError(null);

        const timeoutTimer = window.setTimeout(() => {
          timedOut = true;
          controller.abort();
        }, SEARCH_TIMEOUT_MS);

        const run = async () => {
          const onlineFound: AddressSuggestion[] = [];
          const seenOnline = new Set<string>();
          const pushOnline = (item: AddressSuggestion) => {
            if (
              onlineFound.length >= MAX_SEARCH_SUGGESTIONS ||
              !Number.isFinite(item.lat) ||
              !Number.isFinite(item.lng)
            ) {
              return;
            }
            const key = `${item.lat.toFixed(4)},${item.lng.toFixed(4)}:${normalizeSearchText(item.name)}`;
            if (seenOnline.has(key)) return;
            seenOnline.add(key);
            onlineFound.push(item);
          };

          const { lat: refLat, lng: refLng } = driverPosRef.current;

          try {
            // 1. Photon (typeahead rápido em PT com viés geográfico próximo da moto)
            try {
              const photonUrl = new URL('https://photon.komoot.io/api/');
              photonUrl.searchParams.set('q', q);
              photonUrl.searchParams.set('limit', String(MAX_SEARCH_SUGGESTIONS));
              photonUrl.searchParams.set('lang', 'pt');
              photonUrl.searchParams.set('lat', refLat.toFixed(5));
              photonUrl.searchParams.set('lon', refLng.toFixed(5));
              const resp = await fetch(photonUrl.toString(), {
                signal: controller.signal,
              });
              if (resp.ok) {
                const data = (await resp.json()) as {
                  features?: Array<{
                    geometry?: { coordinates?: [number, number] };
                    properties?: {
                      name?: string;
                      street?: string;
                      housenumber?: string;
                      district?: string;
                      suburb?: string;
                      city?: string;
                      state?: string;
                      countrycode?: string;
                      osm_id?: number;
                    };
                  }>;
                };
                for (const f of data.features ?? []) {
                  const p = f.properties;
                  const coords = f.geometry?.coordinates;
                  if (!p || !Array.isArray(coords) || coords.length < 2) continue;
                  if (p.countrycode && p.countrycode.toUpperCase() !== 'BR') {
                    continue;
                  }
                  const streetLine = [p.street, p.housenumber]
                    .filter(Boolean)
                    .join(', ');
                  const mainName = String(p.name || streetLine || q).trim();
                  const subParts = [
                    streetLine && streetLine !== mainName ? streetLine : '',
                    p.district || p.suburb || '',
                    [p.city, p.state].filter(Boolean).join(' - '),
                  ].filter(Boolean);
                  pushOnline({
                    id: `ph_${p.osm_id ?? ''}_${coords[1]}_${coords[0]}`,
                    name: mainName,
                    subtitle: subParts.join(' · ') || 'Brasil',
                    lat: coords[1],
                    lng: coords[0],
                  });
                }
              }
            } catch {
              // se estourou o timeout ou foi abortado, não tenta fallback
            }

            // 2. Fallback Nominatim Brasil caso Photon não tenha retornado nada e ainda haja tempo
            if (
              onlineFound.length === 0 &&
              !cancelled &&
              !timedOut &&
              !controller.signal.aborted
            ) {
              try {
                const nomUrl = new URL('https://nominatim.openstreetmap.org/search');
                nomUrl.searchParams.set('format', 'json');
                nomUrl.searchParams.set('addressdetails', '1');
                nomUrl.searchParams.set('limit', String(MAX_SEARCH_SUGGESTIONS));
                nomUrl.searchParams.set('countrycodes', 'br');
                nomUrl.searchParams.set('q', q);
                const nomResp = await fetch(nomUrl.toString(), {
                  signal: controller.signal,
                });
                if (nomResp.ok) {
                  const list = (await nomResp.json()) as Array<{
                    place_id?: number;
                    display_name?: string;
                    lat?: string;
                    lon?: string;
                    address?: {
                      road?: string;
                      house_number?: string;
                      suburb?: string;
                      neighbourhood?: string;
                      city?: string;
                      town?: string;
                      village?: string;
                      state?: string;
                    };
                  }>;
                  for (const row of list) {
                    const lat = Number(row.lat);
                    const lng = Number(row.lon);
                    const addr = row.address;
                    const road = [addr?.road, addr?.house_number]
                      .filter(Boolean)
                      .join(', ');
                    const firstLabel =
                      road || String(row.display_name || q).split(',')[0].trim();
                    const city = addr?.city || addr?.town || addr?.village || '';
                    const subParts = [
                      addr?.neighbourhood || addr?.suburb || '',
                      [city, addr?.state].filter(Boolean).join(' - '),
                    ].filter(Boolean);
                    pushOnline({
                      id: `nm_${row.place_id ?? ''}_${lat}_${lng}`,
                      name: firstLabel,
                      subtitle:
                        subParts.join(' · ') ||
                        String(row.display_name || '').slice(0, 65),
                      lat,
                      lng,
                    });
                  }
                }
              } catch {
                // tratado abaixo
              }
            }

            if (cancelled) return;

            const merged = mergeWithOffline(onlineFound);
            if (onlineFound.length > 0) {
              writeCachedSearch(normQ, onlineFound);
            }
            setResults(merged);
            if (merged.length === 0) {
              setError(SEARCH_NOT_FOUND_MSG);
            } else {
              setError(null);
            }
          } finally {
            window.clearTimeout(timeoutTimer);
            if (!cancelled) {
              setLoading(false);
            }
          }
        };

        void run();
      }, SEARCH_DEBOUNCE_MS);

      return () => {
        cancelled = true;
        window.clearTimeout(debounceTimer);
        controller.abort();
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
      };
    }, [query, isFullscreen, isOnline, driverPosRef]);

    const handlePick = (item: AddressSuggestion) => {
      abortRef.current?.abort();
      abortRef.current = null;
      inputRef.current?.blur();
      setQuery('');
      setResults([]);
      setError(null);
      setLoading(false);
      setFocused(false);
      reportActive(false);
      onSelect(item);
    };

    const showDropdown =
      focused &&
      query.trim().length >= 3 &&
      (loading || results.length > 0 || Boolean(error));

    return (
      <>
        {showDropdown && (
          <div
            className={`w-full max-w-full min-w-0 max-h-[min(14rem,42dvh)] overflow-y-auto overflow-x-hidden rounded-2xl shadow-2xl border backdrop-blur-md divide-y ${
              isDarkTheme
                ? 'bg-[#1D1924]/95 border-[#FF6A00]/50 text-white divide-white/10'
                : 'bg-white/95 border-[#FFD6BA] text-neutral-900 divide-[#FFE6D5]'
            }`}
          >
            {loading && results.length === 0 && (
              <div className="px-3.5 py-3 flex items-center gap-2 text-xs font-semibold text-neutral-500">
                <Loader2 className="w-4 h-4 animate-spin text-[#FF6A00] shrink-0" />
                Buscando endereços...
              </div>
            )}
            {results.map((item) => (
              <button
                key={item.id}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handlePick(item)}
                className={`w-full min-w-0 px-3.5 py-2.5 text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                  isDarkTheme ? 'hover:bg-white/10' : 'hover:bg-[#FFF3EA]'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    item.offline
                      ? 'bg-emerald-500/15 text-emerald-600'
                      : 'bg-[#FF6A00]/15 text-[#FF6A00]'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-black truncate leading-tight">
                    {item.name}
                  </p>
                  <p
                    className={`text-[11px] font-medium truncate ${
                      item.offline
                        ? 'text-emerald-600 font-bold'
                        : isDarkTheme
                        ? 'text-neutral-300'
                        : 'text-neutral-500'
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </div>
              </button>
            ))}
            {!loading && results.length === 0 && error && (
              <p
                className={`px-3.5 py-3 text-xs font-semibold ${
                  isDarkTheme ? 'text-neutral-300' : 'text-neutral-500'
                }`}
              >
                {error}
              </p>
            )}
          </div>
        )}

        <div
          className={`w-full max-w-full min-w-0 overflow-hidden h-12 px-2.5 sm:px-4 rounded-full shadow-2xl border-2 flex items-center gap-2 sm:gap-2.5 backdrop-blur-md transition-colors ${
            focused
              ? 'border-[#FF6A00]'
              : isDarkTheme
              ? 'border-[#FF6A00]/55'
              : 'border-[#FFD6BA]'
          } ${
            isDarkTheme
              ? 'bg-[#1D1924]/92 text-white'
              : 'bg-white/95 text-neutral-900'
          }`}
        >
          {focused || query.length > 0 ? (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={dismiss}
              aria-label="Voltar e fechar pesquisa"
              title="Fechar pesquisa"
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-colors ${
                isDarkTheme
                  ? 'bg-white/10 text-white hover:bg-white/20'
                  : 'bg-[#FFF3E8] text-[#FF6A00] hover:bg-[#FFE4CC]'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          ) : (
            <Search className="w-4 h-4 text-[#FF6A00] shrink-0 ml-1" />
          )}
          <input
            ref={inputRef}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            data-no-autoscroll="true"
            size={1}
            value={query}
            onFocus={() => {
              setFocused(true);
              if (
                typeof window !== 'undefined' &&
                (window.scrollY !== 0 || window.scrollX !== 0)
              ) {
                window.scrollTo(0, 0);
              }
            }}
            onBlur={() => {
              window.setTimeout(() => {
                setFocused(false);
                if (typeof window !== 'undefined' && isFullscreen) {
                  window.scrollTo(0, 0);
                }
              }, 160);
            }}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Para onde você vai?"
            aria-label="Para onde você vai?"
            className={`w-full flex-1 min-w-0 max-w-full bg-transparent text-sm font-semibold focus:outline-none ${
              isDarkTheme
                ? 'text-white placeholder:text-neutral-400'
                : 'text-neutral-900 placeholder:text-neutral-500'
            }`}
          />
          {loading && (
            <Loader2 className="w-4 h-4 animate-spin text-[#FF6A00] shrink-0" />
          )}
          {!loading && (query || focused) && (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={dismiss}
              aria-label={
                query ? 'Cancelar pesquisa e fechar teclado' : 'Fechar teclado'
              }
              title="Cancelar pesquisa"
              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 cursor-pointer ${
                isDarkTheme
                  ? 'bg-white/10 text-neutral-200 hover:bg-white/20'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </>
    );
  }
);
AddressSearchOverlay.displayName = 'AddressSearchOverlay';

export const EntregadorRunMap: React.FC<EntregadorRunMapProps> = ({
  pedido = null,
  loja,
  entregador,
  batchStops = [],
  isOnline,
  driverHeading = null,
  driverSpeed = null,
  fullscreen: fullscreenProp,
  onFullscreenChange,
  hasOutdatedMapPack = false,
  downloadedPacksCount = 0,
  onOpenOfflineMaps,
}) => {
  const [internalFullscreen, setInternalFullscreen] = useState(false);
  const isFullscreen =
    typeof fullscreenProp === 'boolean' ? fullscreenProp : internalFullscreen;

  const [searchActive, setSearchActive] = useState(false);
  const [searchDismissSignal, setSearchDismissSignal] = useState(0);

  const setFullscreen = useCallback(
    (next: boolean) => {
      if (!next) {
        setSearchDismissSignal((c) => c + 1);
        setSearchActive(false);
        setCleanMapMode(false);
      }
      if (onFullscreenChange) {
        onFullscreenChange(next);
      } else {
        setInternalFullscreen(next);
      }
    },
    [onFullscreenChange]
  );

  const [theme, setTheme] = useState<DriverMapTheme>(() =>
    getSavedDriverMapTheme()
  );
  const [voiceConfig, setVoiceConfig] = useState<GpsVoicePackConfig>(() =>
    readGpsVoiceConfig()
  );
  const initialIsNavigating = Boolean(pedido);
  const [cleanMapMode, setCleanMapMode] = useState(false);
  const [is3D, setIs3D] = useState(initialIsNavigating);
  const [followMode, setFollowMode] = useState(initialIsNavigating);
  const [headingDeg, setHeadingDeg] = useState<number>(0);
  const [activeRouteCoords, setActiveRouteCoords] = useState<
    [number, number][]
  >([]);
  const [nextRouteCoords, setNextRouteCoords] = useState<[number, number][]>(
    []
  );
  const [activeRouteSteps, setActiveRouteSteps] = useState<
    RouteNavigationStep[]
  >([]);
  const [mapReady, setMapReady] = useState(false);
  const [routeMetrics, setRouteMetrics] = useState<{
    toStoreKm: number | null;
    toCustomerKm: number | null;
    etaMin: number | null;
    source: 'saved' | 'valhalla' | 'osrm' | 'cache' | 'fallback';
  }>({
    toStoreKm: null,
    toCustomerKm: null,
    etaMin: null,
    source: 'fallback',
  });

  // Destino livre pesquisado dentro do GPS 3D (estados de digitação vivem isolados em AddressSearchOverlay)
  const [customDest, setCustomDest] = useState<AddressSuggestion | null>(null);
  const [customNavActive, setCustomNavActive] = useState(false);
  const [customRouteCoords, setCustomRouteCoords] = useState<[number, number][]>([]);
  const [customRouteSteps, setCustomRouteSteps] = useState<RouteNavigationStep[]>([]);
  const [customRouteMetrics, setCustomRouteMetrics] = useState<{
    distanceKm: number;
    durationMin: number;
    source: 'valhalla' | 'osrm' | 'cache' | 'fallback';
  } | null>(null);
  const [customRouteLoading, setCustomRouteLoading] = useState(false);
  const [viewportRect, setViewportRect] = useState<{
    top: number;
    height: number;
    keyboardOpen: boolean;
  } | null>(null);
  const viewportRectRef = useRef<{
    top: number;
    height: number;
    keyboardOpen: boolean;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const driverPosRef = useRef<{ lat: number; lng: number }>({
    lat: ALEGRE_ES_CENTER.lat,
    lng: ALEGRE_ES_CENTER.lng,
  });
  const historyDepthRef = useRef<number>(0);
  const ignorePopCountRef = useRef<number>(0);
  const isFullscreenRef = useRef<boolean>(isFullscreen);
  isFullscreenRef.current = isFullscreen;
  const searchActiveRef = useRef<boolean>(searchActive);
  searchActiveRef.current = searchActive;
  const setFullscreenRef = useRef(setFullscreen);
  setFullscreenRef.current = setFullscreen;
  const mapRef = useRef<maplibregl.Map | null>(null);
  const motoMarkerRef = useRef<maplibregl.Marker | null>(null);
  const storeMarkerRef = useRef<maplibregl.Marker | null>(null);
  const customerMarkersRef = useRef<maplibregl.Marker[]>([]);
  const customPinMarkerRef = useRef<maplibregl.Marker | null>(null);
  const prevPosRef = useRef<{ lat: number; lng: number } | null>(null);
  const headingRef = useRef<number>(0);
  const followModeRef = useRef<boolean>(initialIsNavigating);
  const is3DRef = useRef<boolean>(initialIsNavigating);
  const skipNextIs3DEaseRef = useRef<boolean>(false);
  const themeRef = useRef<DriverMapTheme>(theme);
  const activeCoordsRef = useRef<[number, number][]>([]);
  const nextCoordsRef = useRef<[number, number][]>([]);
  const lastStyleThemeRef = useRef<DriverMapTheme>(theme);
  const lastVoiceRouteKeyRef = useRef<string>('');
  const lastVoiceArrivalKeyRef = useRef<string>('');
  const lastVoice200mKeyRef = useRef<string>('');
  const lastLongRouteKeyRef = useRef<string>('');
  const routeStartedAtRef = useRef<number>(0);
  const minTargetDistOnLegRef = useRef<number>(Infinity);
  const lastWrongWayAtRef = useRef<number>(0);
  const hadMovedOnLegRef = useRef<boolean>(false);
  const stoppedSinceRef = useRef<number | null>(null);
  const lastStoppedAtRef = useRef<number>(0);
  const lastMotionAnchorRef = useRef<{ lat: number; lng: number } | null>(null);
  const cleanSwipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleToggleCleanMapMode = useCallback(() => {
    setCleanMapMode((prev) => !prev);
  }, []);

  const isCleanToggleTarget = (target: EventTarget | null) =>
    target instanceof Element && Boolean(target.closest('[data-clean-toggle="true"]'));

  const handleMapTouchStartCapture = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (!cleanMapMode || isCleanToggleTarget(e.target)) {
        cleanSwipeStartRef.current = null;
        return;
      }
      const touch = e.touches[0];
      if (touch) {
        cleanSwipeStartRef.current = { x: touch.clientX, y: touch.clientY };
      }
    },
    [cleanMapMode]
  );

  const handleMapTouchMoveCapture = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (!cleanMapMode || !cleanSwipeStartRef.current) return;
      const touch = e.touches[0];
      if (!touch) return;
      const dx = touch.clientX - cleanSwipeStartRef.current.x;
      const dy = touch.clientY - cleanSwipeStartRef.current.y;
      if (Math.hypot(dx, dy) >= 16) {
        cleanSwipeStartRef.current = null;
        setCleanMapMode(false);
      }
    },
    [cleanMapMode]
  );

  const handleMapTouchEndCapture = useCallback(() => {
    cleanSwipeStartRef.current = null;
  }, []);

  const handleMapPointerDownCapture = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (
        !cleanMapMode ||
        e.pointerType === 'touch' ||
        isCleanToggleTarget(e.target)
      ) {
        return;
      }
      cleanSwipeStartRef.current = { x: e.clientX, y: e.clientY };
    },
    [cleanMapMode]
  );

  const handleMapPointerMoveCapture = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (
        !cleanMapMode ||
        e.pointerType === 'touch' ||
        e.buttons === 0 ||
        !cleanSwipeStartRef.current
      ) {
        return;
      }
      const dx = e.clientX - cleanSwipeStartRef.current.x;
      const dy = e.clientY - cleanSwipeStartRef.current.y;
      if (Math.hypot(dx, dy) >= 16) {
        cleanSwipeStartRef.current = null;
        setCleanMapMode(false);
      }
    },
    [cleanMapMode]
  );

  useEffect(() => {
    if (!mapReady) return;
    const rafId = window.requestAnimationFrame(() => {
      mapRef.current?.resize();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [cleanMapMode, mapReady]);

  useEffect(() => {
    preloadFemaleGpsVoices();
    const onVoiceCfg = () => setVoiceConfig(readGpsVoiceConfig());
    window.addEventListener(GPS_VOICE_CONFIG_EVENT, onVoiceCfg);
    return () => {
      window.removeEventListener(GPS_VOICE_CONFIG_EVENT, onVoiceCfg);
      stopGpsVoiceSpeech();
    };
  }, []);

  useEffect(() => {
    followModeRef.current = followMode;
  }, [followMode]);

  useEffect(() => {
    is3DRef.current = is3D;
  }, [is3D]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    activeCoordsRef.current = activeRouteCoords;
    nextCoordsRef.current = nextRouteCoords;
  }, [activeRouteCoords, nextRouteCoords]);

  const batchStopsRef = useRef(batchStops);
  batchStopsRef.current = batchStops;

  const driverPos = useMemo(() => {
    if (isValidNonZeroCoords(entregador.lat, entregador.lng)) {
      return { lat: Number(entregador.lat), lng: Number(entregador.lng) };
    }
    if (loja && isValidNonZeroCoords(loja.lat, loja.lng)) {
      return { lat: Number(loja.lat), lng: Number(loja.lng) };
    }
    if (pedido && isValidNonZeroCoords(pedido.destinoLat, pedido.destinoLng)) {
      return { lat: Number(pedido.destinoLat), lng: Number(pedido.destinoLng) };
    }
    return ALEGRE_ES_CENTER;
  }, [
    entregador.lat,
    entregador.lng,
    loja?.lat,
    loja?.lng,
    pedido?.destinoLat,
    pedido?.destinoLng,
  ]);
  driverPosRef.current = driverPos;

  const storePos = useMemo(
    () =>
      loja && isValidNonZeroCoords(loja.lat, loja.lng)
        ? { lat: Number(loja.lat), lng: Number(loja.lng) }
        : null,
    [loja?.lat, loja?.lng]
  );

  const customerPos = useMemo(
    () =>
      pedido && isValidNonZeroCoords(pedido.destinoLat, pedido.destinoLng)
        ? { lat: Number(pedido.destinoLat), lng: Number(pedido.destinoLng) }
        : null,
    [pedido?.destinoLat, pedido?.destinoLng]
  );

  const goingToStore = Boolean(pedido && !pedido.coletadoLojaEm && storePos);

  const activeTargetPos = useMemo(() => {
    if (goingToStore && storePos) return storePos;
    return customerPos;
  }, [goingToStore, storePos, customerPos]);

  // Calcula direção suave (heading): usa GPS heading quando em movimento, vetor entre coordenadas, ou bússola
  useEffect(() => {
    let nextHeading: number | null = null;
    if (
      typeof driverHeading === 'number' &&
      Number.isFinite(driverHeading) &&
      (driverSpeed == null || driverSpeed >= 0.4)
    ) {
      nextHeading = normalizeDeg(driverHeading);
    } else if (prevPosRef.current) {
      const movedMeters =
        haversineKm(
          prevPosRef.current.lat,
          prevPosRef.current.lng,
          driverPos.lat,
          driverPos.lng
        ) * 1000;
      if (movedMeters >= 3) {
        nextHeading = computeBearingDeg(prevPosRef.current, driverPos);
      }
    } else if (activeTargetPos) {
      // Na primeira abertura parado, aponta a motinha na direção da rota
      nextHeading = computeBearingDeg(driverPos, activeTargetPos);
    }

    prevPosRef.current = driverPos;
    if (nextHeading !== null) {
      const smoothed = lerpAngleDeg(headingRef.current, nextHeading, 0.45);
      headingRef.current = smoothed;
      setHeadingDeg(smoothed);
    }
  }, [driverPos.lat, driverPos.lng, driverHeading, driverSpeed, activeTargetPos]);

  // Suporte à bússola do celular quando parado/manobrando (gira a motinha junto com a direção real)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let lastCompassTs = 0;
    const handleOrientation = (ev: DeviceOrientationEvent) => {
      // Se já está em movimento com GPS heading confiável, prioriza GPS
      if (
        typeof driverSpeed === 'number' &&
        driverSpeed > 1.8 &&
        typeof driverHeading === 'number' &&
        Number.isFinite(driverHeading)
      ) {
        return;
      }
      const now = Date.now();
      if (now - lastCompassTs < 140) return;

      const webkitHeading = (
        ev as DeviceOrientationEvent & { webkitCompassHeading?: number }
      ).webkitCompassHeading;
      let compassDeg: number | null = null;
      if (typeof webkitHeading === 'number' && Number.isFinite(webkitHeading)) {
        compassDeg = normalizeDeg(webkitHeading);
      } else if (typeof ev.alpha === 'number' && Number.isFinite(ev.alpha)) {
        compassDeg = normalizeDeg(360 - ev.alpha);
      }
      if (compassDeg === null) return;

      lastCompassTs = now;
      const smoothed = lerpAngleDeg(headingRef.current, compassDeg, 0.35);
      headingRef.current = smoothed;
      setHeadingDeg(smoothed);
    };

    window.addEventListener('deviceorientationabsolute', handleOrientation as EventListener);
    window.addEventListener('deviceorientation', handleOrientation);
    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientation as EventListener);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [driverSpeed, driverHeading]);

  // Inicializa o mapa MapLibre 3D com Web Worker garantido (online e offline) e ResizeObserver
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let resizeObserver: ResizeObserver | null = null;
    let mapInstance: maplibregl.Map | null = null;

    const bootMap = async () => {
      registerBtmMapProtocols();
      await prepareMapLibreWorker();
      if (disposed || !containerRef.current) return;

      const map = new maplibregl.Map({
        container: containerRef.current,
        style: buildBtmMapStyle(themeRef.current),
        center: [driverPos.lng, driverPos.lat],
        zoom: 16.4,
        pitch: is3DRef.current ? 58 : 0,
        bearing: is3DRef.current ? headingRef.current : 0,
        maxPitch: 75,
        minZoom: 5,
        maxZoom: 20,
        dragRotate: true,
        touchZoomRotate: true,
        touchPitch: true,
        pitchWithRotate: true,
        attributionControl: false,
      });

      mapInstance = map;
      mapRef.current = map;
      lastStyleThemeRef.current = themeRef.current;

      // Pausa o modo seguir automaticamente quando o dedo do entregador arrasta ou gira o mapa
      const pauseFollowOnUserGesture = (e: { originalEvent?: unknown }) => {
        if (e.originalEvent && followModeRef.current) {
          followModeRef.current = false;
          setFollowMode(false);
        }
      };
      map.on('dragstart', pauseFollowOnUserGesture);
      map.on('rotatestart', pauseFollowOnUserGesture);
      map.on('pitchstart', pauseFollowOnUserGesture);

      const syncLayers = () => {
        if (disposed) return;
        setMapReady(true);
        ensureRouteLayers(
          map,
          themeRef.current,
          activeCoordsRef.current,
          nextCoordsRef.current
        );
        if (map.getLayer('buildings-3d')) {
          map.setLayoutProperty(
            'buildings-3d',
            'visibility',
            is3DRef.current ? 'visible' : 'none'
          );
        }
      };

      map.on('load', syncLayers);
      map.on('style.load', syncLayers);
      map.on('error', () => {
        // Evita erro silencioso quebrar o GPS em caso de oscilação de rede
      });

      // Marcador da Motinha Laranja com Caixinha de Entrega (gira no mapa junto com o entregador!)
      const motoEl = createMotoMarkerElement();
      const motoMarker = new maplibregl.Marker({
        element: motoEl,
        anchor: 'center',
        rotationAlignment: 'map',
        pitchAlignment: 'viewport',
      })
        .setLngLat([driverPos.lng, driverPos.lat])
        .setRotation(headingRef.current)
        .addTo(map);
      motoMarkerRef.current = motoMarker;

      // Garante que o canvas WebGL sempre ocupe 100% do container (nunca trava em 0x0)
      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          if (!disposed) {
            map.resize();
          }
        });
        resizeObserver.observe(containerRef.current);
      }
      window.setTimeout(() => {
        if (!disposed) map.resize();
      }, 120);
    };

    void bootMap();

    return () => {
      disposed = true;
      resizeObserver?.disconnect();
      motoMarkerRef.current?.remove();
      motoMarkerRef.current = null;
      storeMarkerRef.current?.remove();
      storeMarkerRef.current = null;
      for (const mk of customerMarkersRef.current) {
        mk.remove();
      }
      customerMarkersRef.current = [];
      stopGpsVoiceSpeech();
      mapInstance?.remove();
      mapRef.current = null;
      setMapReady(false);
    };
  }, []);

  // Redimensiona suavemente quando alterna entre prévia embutida e tela cheia
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const t1 = window.setTimeout(() => map.resize(), 60);
    const t2 = window.setTimeout(() => map.resize(), 260);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isFullscreen]);

  // Em tela cheia: trava rolagem do documento por trás do mapa (sem vazar banner da loja atrás do teclado)
  // e ajusta o container exatamente à altura visível (visualViewport) acima do teclado virtual.
  useEffect(() => {
    if (!isFullscreen || typeof window === 'undefined') {
      viewportRectRef.current = null;
      setViewportRect(null);
      return;
    }

    const html = document.documentElement;
    const body = document.body;
    const prevScrollY = window.scrollY;
    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlOverflowX = html.style.overflowX;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyOverflowX = body.style.overflowX;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = 'hidden';
    html.style.overflowX = 'hidden';
    body.style.overflow = 'hidden';
    body.style.overflowX = 'hidden';
    body.style.overscrollBehavior = 'none';
    if (prevScrollY !== 0 || window.scrollX !== 0) {
      window.scrollTo(0, 0);
    }

    const vv = window.visualViewport;
    let baselineHeight = Math.max(window.innerHeight, vv?.height ?? 0);
    let resizeTimerA: number | null = null;
    let resizeTimerB: number | null = null;

    const resetScrollGuard = () => {
      if (window.scrollY !== 0 || window.scrollX !== 0) {
        window.scrollTo(0, 0);
      }
    };

    const syncViewport = () => {
      resetScrollGuard();
      const height = Math.max(220, Math.round(vv?.height ?? window.innerHeight));
      const top = Math.max(0, Math.round(vv?.offsetTop ?? 0));
      if (height > baselineHeight) {
        baselineHeight = height;
      }
      const keyboardOpen = baselineHeight - height > 120;
      const prev = viewportRectRef.current;
      if (
        prev &&
        prev.top === top &&
        prev.height === height &&
        prev.keyboardOpen === keyboardOpen
      ) {
        return;
      }
      const nextRect = { top, height, keyboardOpen };
      viewportRectRef.current = nextRect;
      setViewportRect(nextRect);

      const map = mapRef.current;
      if (map) {
        map.resize();
        if (resizeTimerA !== null) window.clearTimeout(resizeTimerA);
        if (resizeTimerB !== null) window.clearTimeout(resizeTimerB);
        resizeTimerA = window.setTimeout(() => mapRef.current?.resize(), 80);
        resizeTimerB = window.setTimeout(() => mapRef.current?.resize(), 260);
      }
    };

    syncViewport();
    vv?.addEventListener('resize', syncViewport);
    vv?.addEventListener('scroll', syncViewport);
    window.addEventListener('resize', syncViewport);
    window.addEventListener('orientationchange', syncViewport);
    window.addEventListener('scroll', resetScrollGuard, { passive: true });

    return () => {
      if (resizeTimerA !== null) window.clearTimeout(resizeTimerA);
      if (resizeTimerB !== null) window.clearTimeout(resizeTimerB);
      vv?.removeEventListener('resize', syncViewport);
      vv?.removeEventListener('scroll', syncViewport);
      window.removeEventListener('resize', syncViewport);
      window.removeEventListener('orientationchange', syncViewport);
      window.removeEventListener('scroll', resetScrollGuard);
      html.style.overflow = prevHtmlOverflow;
      html.style.overflowX = prevHtmlOverflowX;
      body.style.overflow = prevBodyOverflow;
      body.style.overflowX = prevBodyOverflowX;
      body.style.overscrollBehavior = prevBodyOverscroll;
      viewportRectRef.current = null;
      setViewportRect(null);
      if (prevScrollY > 0) {
        window.scrollTo(0, prevScrollY);
      }
    };
  }, [isFullscreen]);

  // Botão Voltar do celular: fecha primeiro a pesquisa; apertando de novo, sai da tela cheia do GPS
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      if (ignorePopCountRef.current > 0) {
        ignorePopCountRef.current -= 1;
        return;
      }
      if (searchActiveRef.current) {
        historyDepthRef.current = Math.min(historyDepthRef.current, 1);
        setSearchDismissSignal((c) => c + 1);
        setSearchActive(false);
        return;
      }
      if (isFullscreenRef.current) {
        historyDepthRef.current = 0;
        setFullscreenRef.current(false);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (isFullscreen) {
      if (historyDepthRef.current === 0) {
        window.history.pushState({ btmGpsMap: 'fullscreen' }, '');
        historyDepthRef.current = 1;
      }
      if (searchActive && historyDepthRef.current === 1) {
        window.history.pushState({ btmGpsMap: 'search' }, '');
        historyDepthRef.current = 2;
      } else if (!searchActive && historyDepthRef.current === 2) {
        historyDepthRef.current = 1;
        ignorePopCountRef.current += 1;
        window.history.back();
      }
    } else if (historyDepthRef.current > 0) {
      const stepsBack = historyDepthRef.current;
      historyDepthRef.current = 0;
      ignorePopCountRef.current += 1;
      window.history.go(-stepsBack);
    }
  }, [isFullscreen, searchActive]);

  // Troca tema Claro Laranja (Dia) <-> Escuro Laranja (Noite) mantendo rotas e 3D
  useEffect(() => {
    const map = mapRef.current;
    if (!map || lastStyleThemeRef.current === theme) return;
    lastStyleThemeRef.current = theme;
    map.setStyle(buildBtmMapStyle(theme));
  }, [theme]);

  // Alterna inclinação 3D / 2D e visibilidade dos prédios 3D (2D mais leve no celular)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (map.getLayer('buildings-3d')) {
      map.setLayoutProperty(
        'buildings-3d',
        'visibility',
        is3D ? 'visible' : 'none'
      );
    }
    if (skipNextIs3DEaseRef.current) {
      skipNextIs3DEaseRef.current = false;
      return;
    }
    map.easeTo({
      pitch: is3D ? 58 : 0,
      ...(is3D ? {} : { bearing: 0 }),
      duration: 450,
    });
  }, [is3D]);

  // Transição automática 2D <-> 3D: entra em 3D seguindo a moto ao iniciar corrida ou rota pesquisada, e volta para 2D ao finalizar/cancelar
  const isNavigating = Boolean(pedido || (customDest && customNavActive));
  const prevIsNavigatingRef = useRef<boolean>(isNavigating);
  useEffect(() => {
    const wasNavigating = prevIsNavigatingRef.current;
    prevIsNavigatingRef.current = isNavigating;
    if (wasNavigating === isNavigating) return;

    const map = mapRef.current;
    if (isNavigating) {
      const needsStateFlip = !is3DRef.current;
      is3DRef.current = true;
      followModeRef.current = true;
      if (map) {
        if (needsStateFlip) skipNextIs3DEaseRef.current = true;
        if (map.getLayer('buildings-3d')) {
          map.setLayoutProperty('buildings-3d', 'visibility', 'visible');
        }
        map.easeTo({
          center: [driverPosRef.current.lng, driverPosRef.current.lat],
          bearing: headingRef.current,
          pitch: 58,
          zoom: 17,
          duration: 550,
        });
      }
      setIs3D(true);
      setFollowMode(true);
    } else {
      const needsStateFlip = is3DRef.current;
      is3DRef.current = false;
      followModeRef.current = false;
      if (map) {
        if (needsStateFlip) skipNextIs3DEaseRef.current = true;
        if (map.getLayer('buildings-3d')) {
          map.setLayoutProperty('buildings-3d', 'visibility', 'none');
        }
        map.easeTo({
          pitch: 0,
          bearing: 0,
          duration: 450,
        });
      }
      setIs3D(false);
      setFollowMode(false);
    }
  }, [isNavigating]);

  // Atualiza posição e rotação da Motinha Laranja + câmera seguindo automaticamente (igual 99)
  useEffect(() => {
    const map = mapRef.current;
    const motoMarker = motoMarkerRef.current;
    if (motoMarker) {
      motoMarker.setLngLat([driverPos.lng, driverPos.lat]);
      motoMarker.setRotation(headingDeg);
    }
    if (map && followModeRef.current) {
      map.easeTo({
        center: [driverPos.lng, driverPos.lat],
        bearing: headingDeg,
        pitch: is3DRef.current ? 58 : 0,
        duration: 550,
        essential: true,
      });
    }
  }, [driverPos.lat, driverPos.lng, headingDeg]);

  const multiStopSignature = useMemo(
    () =>
      batchStops
        .map(
          (s) =>
            `${s.stopNumber}:${s.pedido.id}:${s.pedido.destinoLat.toFixed(
              5
            )},${s.pedido.destinoLng.toFixed(5)}`
        )
        .join('|'),
    [batchStops]
  );

  // Atualiza marcadores da Loja e de todos os Clientes (1 a 3 paradas numeradas)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    storeMarkerRef.current?.remove();
    storeMarkerRef.current = null;
    if (storePos && loja) {
      const storeEl = createPinMarkerElement({
        label: loja.nome || 'Loja',
        variant: 'store',
      });
      storeMarkerRef.current = new maplibregl.Marker({
        element: storeEl,
        anchor: 'bottom',
      })
        .setLngLat([storePos.lng, storePos.lat])
        .addTo(map);
    }

    for (const marker of customerMarkersRef.current) {
      marker.remove();
    }
    customerMarkersRef.current = [];

    if (batchStops.length > 1) {
      for (const stop of batchStops) {
        if (!isValidNonZeroCoords(stop.pedido.destinoLat, stop.pedido.destinoLng)) {
          continue;
        }
        const isCurrent = pedido && stop.pedido.id === pedido.id;
        const stopEl = createPinMarkerElement({
          label: canDriverSeeCustomerName(stop.pedido)
            ? stop.pedido.clienteNome || `Cliente #${stop.pedido.id}`
            : `Entrega #${stop.pedido.id}`,
          variant: isCurrent ? 'customer' : 'upcoming',
          stopBadge: stop.stopNumber,
        });
        const marker = new maplibregl.Marker({
          element: stopEl,
          anchor: 'bottom',
        })
          .setLngLat([stop.pedido.destinoLng, stop.pedido.destinoLat])
          .addTo(map);
        customerMarkersRef.current.push(marker);
      }
    } else if (customerPos && pedido) {
      const cliEl = createPinMarkerElement({
        label: canDriverSeeCustomerName(pedido)
          ? pedido.clienteNome || 'Cliente'
          : `Entrega #${pedido.id}`,
        variant: 'customer',
      });
      const marker = new maplibregl.Marker({
        element: cliEl,
        anchor: 'bottom',
      })
        .setLngLat([customerPos.lng, customerPos.lat])
        .addTo(map);
      customerMarkersRef.current.push(marker);
    }
  }, [
    mapReady,
    storePos?.lat,
    storePos?.lng,
    loja?.nome,
    customerPos?.lat,
    customerPos?.lng,
    pedido?.id,
    pedido?.clienteNome,
    pedido?.chegouLojaEm,
    pedido?.coletadoLojaEm,
    multiStopSignature,
  ]);

  // Busca rota pelas ruas (online via OSRM + salva em IndexedDB; offline lê do cache ou linha direta)
  const driverKey = quantizeCoord(driverPos);
  const storeKey = quantizeCoord(storePos);
  const customerKey = quantizeCoord(customerPos);

  const savedFreightPolyline = pedido?.rotaFretePolyline ?? '';
  const savedPickupPolyline = pedido?.rotaColetaPolyline ?? '';

  useEffect(() => {
    if (!pedido || !customerPos) {
      setActiveRouteCoords([]);
      setNextRouteCoords([]);
      setActiveRouteSteps([]);
      return;
    }

    let cancelled = false;
    const offlinePkg = getOfflineDeliveryPackage(pedido.id);
    const freightPolyStr = savedFreightPolyline || offlinePkg?.rotaFretePolyline || '';
    const pickupPolyStr = savedPickupPolyline || offlinePkg?.rotaColetaPolyline || '';

    const savedFreightCoords = freightPolyStr ? decodePolyline6(freightPolyStr) : [];
    const savedPickupCoords = pickupPolyStr ? decodePolyline6(pickupPolyStr) : [];
    const hasSavedFreight = savedFreightCoords.length >= 2;
    const hasSavedPickup = savedPickupCoords.length >= 2;

    const freightTotalKm =
      typeof pedido.rotaFreteDistanciaKm === 'number' &&
      Number.isFinite(pedido.rotaFreteDistanciaKm) &&
      pedido.rotaFreteDistanciaKm > 0
        ? pedido.rotaFreteDistanciaKm
        : typeof pedido.distanciaKm === 'number' &&
          Number.isFinite(pedido.distanciaKm) &&
          pedido.distanciaKm > 0
        ? pedido.distanciaKm
        : hasSavedFreight
        ? computePolylineLengthKm(savedFreightCoords)
        : 0;
    const freightTotalMin =
      typeof pedido.rotaFreteDuracaoMin === 'number' &&
      Number.isFinite(pedido.rotaFreteDuracaoMin) &&
      pedido.rotaFreteDuracaoMin > 0
        ? pedido.rotaFreteDuracaoMin
        : typeof offlinePkg?.rotaFreteDuracaoMin === 'number' &&
          Number.isFinite(offlinePkg.rotaFreteDuracaoMin) &&
          offlinePkg.rotaFreteDuracaoMin > 0
        ? offlinePkg.rotaFreteDuracaoMin
        : null;

    const pickupTotalKm =
      typeof pedido.rotaColetaDistanciaKm === 'number' &&
      Number.isFinite(pedido.rotaColetaDistanciaKm) &&
      pedido.rotaColetaDistanciaKm > 0
        ? pedido.rotaColetaDistanciaKm
        : typeof offlinePkg?.rotaColetaDistanciaKm === 'number' &&
          Number.isFinite(offlinePkg.rotaColetaDistanciaKm) &&
          offlinePkg.rotaColetaDistanciaKm > 0
        ? offlinePkg.rotaColetaDistanciaKm
        : hasSavedPickup
        ? computePolylineLengthKm(savedPickupCoords)
        : 0;
    const pickupTotalMin =
      typeof pedido.rotaColetaDuracaoMin === 'number' &&
      Number.isFinite(pedido.rotaColetaDuracaoMin) &&
      pedido.rotaColetaDuracaoMin > 0
        ? pedido.rotaColetaDuracaoMin
        : typeof offlinePkg?.rotaColetaDuracaoMin === 'number' &&
          Number.isFinite(offlinePkg.rotaColetaDuracaoMin) &&
          offlinePkg.rotaColetaDuracaoMin > 0
        ? offlinePkg.rotaColetaDuracaoMin
        : null;

    const buildSavedSteps = (
      coords: [number, number][],
      distanceKm: number,
      label: string
    ): RouteNavigationStep[] => [
      {
        instruction: label,
        roadName: '',
        maneuverType: 'depart',
        modifier: 'straight',
        distanceMeters: Math.round(Math.max(0, distanceKm) * 1000),
        location: coords[0],
      },
      {
        instruction: 'Você chegou ao destino',
        roadName: '',
        maneuverType: 'arrive',
        modifier: 'straight',
        distanceMeters: 0,
        location: coords[coords.length - 1],
      },
    ];

    const calcRemainingFromSaved = (
      coords: [number, number][],
      totalKm: number,
      totalMin: number | null,
      nearStartThresholdKm: number
    ) => {
      const startPt = coords[0];
      const distFromStart = haversineKm(
        driverPos.lat,
        driverPos.lng,
        startPt[1],
        startPt[0]
      );
      const remainingKm =
        distFromStart <= nearStartThresholdKm && totalKm > 0
          ? totalKm
          : Math.min(
              totalKm > 0 ? totalKm : Infinity,
              computeRemainingPolylineKm(coords, driverPos)
            );
      const safeKm = Number.isFinite(remainingKm) ? remainingKm : totalKm;
      const etaMin =
        totalMin !== null && totalKm > 0
          ? Math.max(1, Math.round(totalMin * Math.min(1, safeKm / totalKm)))
          : Math.max(1, Math.round(safeKm * 2.8));
      return { remainingKm: safeKm, etaMin };
    };

    const loadRoutes = async () => {
      if (goingToStore && storePos) {
        // Se ambas as pernas estão salvas no pedido, desenha direto sem recalcular em nenhum roteador
        const pickupTask = hasSavedPickup
          ? Promise.resolve(null)
          : fetchOrLoadCachedRoute({
              cacheKey: `pedido_${pedido.id}_to_store`,
              origin: driverPos,
              destination: storePos,
              isOnline,
              avoidDirtRoads: false,
            });
        const freightTask = hasSavedFreight
          ? Promise.resolve(null)
          : fetchOrLoadCachedRoute({
              cacheKey: `pedido_${pedido.id}_store_to_customer`,
              origin: storePos,
              destination: customerPos,
              isOnline,
              avoidDirtRoads: false,
            });

        const [legStore, legCustomer] = await Promise.all([pickupTask, freightTask]);
        if (cancelled) return;

        if (hasSavedPickup) {
          const { remainingKm, etaMin } = calcRemainingFromSaved(
            savedPickupCoords,
            pickupTotalKm,
            pickupTotalMin,
            0.15
          );
          setActiveRouteCoords(savedPickupCoords);
          setActiveRouteSteps(
            buildSavedSteps(
              savedPickupCoords,
              remainingKm,
              'Siga a rota até a loja'
            )
          );
          setNextRouteCoords(
            hasSavedFreight ? savedFreightCoords : legCustomer?.coordinates ?? []
          );
          setRouteMetrics({
            toStoreKm: remainingKm,
            toCustomerKm:
              freightTotalKm > 0
                ? freightTotalKm
                : legCustomer?.distanceKm ?? null,
            etaMin,
            source: 'saved',
          });
        } else if (legStore) {
          setActiveRouteCoords(legStore.coordinates);
          setActiveRouteSteps(legStore.steps);
          setNextRouteCoords(
            hasSavedFreight ? savedFreightCoords : legCustomer?.coordinates ?? []
          );
          setRouteMetrics({
            toStoreKm: legStore.distanceKm,
            toCustomerKm:
              freightTotalKm > 0
                ? freightTotalKm
                : legCustomer?.distanceKm ?? null,
            etaMin: legStore.durationMin,
            source: legStore.source,
          });
        }
      } else {
        // Em rota múltipla (2 ou 3 pedidos), traça também o preview pontilhado até as próximas paradas
        const upcomingChain: [number, number][] = [];
        const currentStops = batchStopsRef.current;
        if (currentStops.length > 1) {
          const curIdx = currentStops.findIndex((s) => s.pedido.id === pedido.id);
          const restStops =
            curIdx >= 0
              ? currentStops.slice(curIdx + 1)
              : currentStops.filter((s) => s.pedido.id !== pedido.id);
          if (restStops.length > 0) {
            upcomingChain.push([customerPos.lng, customerPos.lat]);
            for (const s of restStops) {
              if (isValidNonZeroCoords(s.pedido.destinoLat, s.pedido.destinoLng)) {
                upcomingChain.push([s.pedido.destinoLng, s.pedido.destinoLat]);
              }
            }
          }
        }

        if (hasSavedFreight) {
          if (cancelled) return;
          const { remainingKm, etaMin } = calcRemainingFromSaved(
            savedFreightCoords,
            freightTotalKm,
            freightTotalMin,
            0.25
          );
          setActiveRouteCoords(savedFreightCoords);
          setNextRouteCoords(upcomingChain);
          setActiveRouteSteps(
            buildSavedSteps(
              savedFreightCoords,
              remainingKm,
              'Siga a rota salva até o cliente'
            )
          );
          setRouteMetrics({
            toStoreKm: null,
            toCustomerKm: remainingKm,
            etaMin,
            source: 'saved',
          });
          return;
        }

        // Pedido legado sem rota salva: usa o mesmo motor direto OSRM do frete
        const legCustomer = await fetchOrLoadCachedRoute({
          cacheKey: `pedido_${pedido.id}_to_customer`,
          origin: driverPos,
          destination: customerPos,
          isOnline,
          avoidDirtRoads: false,
        });
        if (cancelled) return;

        setActiveRouteCoords(legCustomer.coordinates);
        setNextRouteCoords(upcomingChain);
        setActiveRouteSteps(legCustomer.steps);
        setRouteMetrics({
          toStoreKm: null,
          toCustomerKm: legCustomer.distanceKm,
          etaMin: legCustomer.durationMin,
          source: legCustomer.source,
        });
      }
    };

    void loadRoutes();
    return () => {
      cancelled = true;
    };
  }, [
    pedido?.id,
    savedFreightPolyline,
    savedPickupPolyline,
    goingToStore,
    driverKey,
    storeKey,
    customerKey,
    isOnline,
    multiStopSignature,
  ]);

  // Marcador exclusivo para o endereço pesquisado (nunca remove pins da loja/cliente da entrega ativa)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    customPinMarkerRef.current?.remove();
    customPinMarkerRef.current = null;
    if (!customDest) return;

    const pinEl = createPinMarkerElement({
      label: customDest.name,
      variant: 'search',
    });
    customPinMarkerRef.current = new maplibregl.Marker({
      element: pinEl,
      anchor: 'bottom',
    })
      .setLngLat([customDest.lng, customDest.lat])
      .addTo(map);
  }, [mapReady, customDest]);

  // Calcula rota OSRM para o endereço pesquisado (mesmo motor de rota e cache do app)
  const customDestKey = customDest ? `${customDest.lat.toFixed(5)},${customDest.lng.toFixed(5)}` : '';
  useEffect(() => {
    if (!customDest) {
      setCustomRouteCoords([]);
      setCustomRouteSteps([]);
      setCustomRouteMetrics(null);
      setCustomRouteLoading(false);
      return;
    }

    let cancelled = false;
    setCustomRouteLoading(true);
    const loadCustomRoute = async () => {
      try {
        const res = await fetchOrLoadCachedRoute({
          cacheKey: `custom_${customDest.lat.toFixed(4)}_${customDest.lng.toFixed(4)}`,
          origin: driverPos,
          destination: { lat: customDest.lat, lng: customDest.lng },
          isOnline,
          avoidDirtRoads: true,
        });
        if (cancelled) return;
        setCustomRouteCoords(res.coordinates);
        setCustomRouteSteps(res.steps);
        setCustomRouteMetrics({
          distanceKm: res.distanceKm,
          durationMin: res.durationMin,
          source: res.source,
        });
      } finally {
        if (!cancelled) {
          setCustomRouteLoading(false);
        }
      }
    };

    void loadCustomRoute();
    return () => {
      cancelled = true;
    };
  }, [customDestKey, driverKey, isOnline]);

  // Enquadra o preview da rota pesquisada na tela quando o usuário escolhe uma sugestão
  const prevCustomDestIdRef = useRef<string>('');
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !customDest || customNavActive) return;
    if (prevCustomDestIdRef.current === customDest.id) return;
    prevCustomDestIdRef.current = customDest.id;

    setFollowMode(false);
    followModeRef.current = false;
    const bounds = new maplibregl.LngLatBounds();
    bounds.extend([driverPos.lng, driverPos.lat]);
    bounds.extend([customDest.lng, customDest.lat]);
    map.fitBounds(bounds, {
      padding: { top: 100, bottom: 185, left: 48, right: 64 },
      pitch: is3DRef.current ? 40 : 0,
      maxZoom: 16.5,
      duration: 650,
    });
  }, [customDest, customNavActive, driverPos.lat, driverPos.lng]);

  const handleSearchActiveChange = useCallback((active: boolean) => {
    setSearchActive(active);
  }, []);

  const handleSelectAddressSuggestion = useCallback((item: AddressSuggestion) => {
    prevCustomDestIdRef.current = '';
    setCustomDest(item);
    setCustomNavActive(false);
    setSearchActive(false);
    setCleanMapMode(false);
    if (typeof window !== 'undefined' && (window.scrollY !== 0 || window.scrollX !== 0)) {
      window.scrollTo(0, 0);
    }
  }, []);

  const handleCancelCustomRoute = () => {
    prevCustomDestIdRef.current = '';
    setCustomDest(null);
    setCustomNavActive(false);
    setCustomRouteCoords([]);
    setCustomRouteSteps([]);
    setCustomRouteMetrics(null);
    setSearchDismissSignal((c) => c + 1);
    setSearchActive(false);
    if (!pedido) {
      const needsStateFlip = is3DRef.current;
      is3DRef.current = false;
      followModeRef.current = false;
      const map = mapRef.current;
      if (map) {
        if (needsStateFlip) skipNextIs3DEaseRef.current = true;
        if (map.getLayer('buildings-3d')) {
          map.setLayoutProperty('buildings-3d', 'visibility', 'none');
        }
        map.easeTo({
          pitch: 0,
          bearing: 0,
          duration: 450,
        });
      }
      setIs3D(false);
      setFollowMode(false);
    }
  };

  const handleStartCustomNavigation = () => {
    if (!customDest) return;
    const needsStateFlip = !is3DRef.current;
    is3DRef.current = true;
    followModeRef.current = true;
    const map = mapRef.current;
    if (map) {
      if (needsStateFlip) skipNextIs3DEaseRef.current = true;
      if (map.getLayer('buildings-3d')) {
        map.setLayoutProperty('buildings-3d', 'visibility', 'visible');
      }
      map.easeTo({
        center: [driverPosRef.current.lng, driverPosRef.current.lat],
        bearing: headingRef.current,
        pitch: 58,
        zoom: 17,
        duration: 550,
      });
    }
    setIs3D(true);
    setFollowMode(true);
    setCustomNavActive(true);
  };

  // Sincroniza geometria das rotas nas camadas MapLibre
  const displayedRouteCoords = customDest ? customRouteCoords : activeRouteCoords;
  const displayedNextRouteCoords = customDest ? [] : nextRouteCoords;

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    ensureRouteLayers(map, theme, displayedRouteCoords, displayedNextRouteCoords);
  }, [mapReady, displayedRouteCoords, displayedNextRouteCoords, theme]);

  const handleToggleTheme = () => {
    const next: DriverMapTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    saveDriverMapTheme(next);
  };

  const handleRecenterFollow = () => {
    setFollowMode(true);
    followModeRef.current = true;
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({
      center: [driverPos.lng, driverPos.lat],
      bearing: headingRef.current,
      pitch: is3DRef.current ? 58 : 0,
      zoom: 17,
      duration: 600,
    });
  };

  const handleZoom = (delta: number) => {
    const map = mapRef.current;
    if (!map) return;
    map.zoomTo(Math.max(11, Math.min(19.5, map.getZoom() + delta)), {
      duration: 280,
    });
  };

  const handleFitFullRoute = () => {
    const map = mapRef.current;
    if (!map) return;
    setFollowMode(false);
    followModeRef.current = false;
    const bounds = new maplibregl.LngLatBounds();
    bounds.extend([driverPos.lng, driverPos.lat]);
    if (storePos) bounds.extend([storePos.lng, storePos.lat]);
    if (customerPos) bounds.extend([customerPos.lng, customerPos.lat]);
    for (const s of batchStops) {
      if (isValidNonZeroCoords(s.pedido.destinoLat, s.pedido.destinoLng)) {
        bounds.extend([s.pedido.destinoLng, s.pedido.destinoLat]);
      }
    }
    map.fitBounds(bounds, {
      padding: 64,
      pitch: is3DRef.current ? 45 : 0,
      maxZoom: 16.5,
      duration: 650,
    });
  };

  const distAteLojaKm = useMemo(() => {
    if (routeMetrics.toStoreKm !== null) return routeMetrics.toStoreKm;
    if (!storePos) return null;
    return haversineKm(driverPos.lat, driverPos.lng, storePos.lat, storePos.lng);
  }, [routeMetrics.toStoreKm, driverPos, storePos]);

  const distAteClienteKm = useMemo(() => {
    const freightKm =
      pedido &&
      typeof pedido.distanciaKm === 'number' &&
      Number.isFinite(pedido.distanciaKm) &&
      pedido.distanciaKm > 0
        ? pedido.distanciaKm
        : null;
    if (goingToStore && freightKm !== null) {
      return freightKm;
    }
    if (
      !goingToStore &&
      freightKm !== null &&
      storePos &&
      haversineKm(driverPos.lat, driverPos.lng, storePos.lat, storePos.lng) <= 0.25
    ) {
      return freightKm;
    }
    if (routeMetrics.toCustomerKm !== null) return routeMetrics.toCustomerKm;
    if (!customerPos) return null;
    if (goingToStore && storePos) {
      return haversineKm(
        storePos.lat,
        storePos.lng,
        customerPos.lat,
        customerPos.lng
      );
    }
    return haversineKm(
      driverPos.lat,
      driverPos.lng,
      customerPos.lat,
      customerPos.lng
    );
  }, [pedido, routeMetrics.toCustomerKm, goingToStore, storePos, driverPos, customerPos]);

  const activeDistKm = customDest
    ? customRouteMetrics?.distanceKm ??
      haversineKm(driverPos.lat, driverPos.lng, customDest.lat, customDest.lng)
    : goingToStore && distAteLojaKm !== null
    ? distAteLojaKm
    : distAteClienteKm ?? 0;

  const activeEtaMin = customDest
    ? customRouteMetrics?.durationMin ?? Math.max(1, Math.round(activeDistKm * 2.8))
    : routeMetrics.etaMin ?? Math.max(1, Math.round(activeDistKm * 2.8));

  const effectiveSteps = customDest ? customRouteSteps : activeRouteSteps;

  // Próxima manobra curva a curva (funciona tanto para a entrega quanto para o endereço pesquisado)
  const nextManeuver = useMemo(() => {
    if ((!pedido && !customDest) || effectiveSteps.length === 0) return null;
    if (customDest && !customNavActive) return null;
    // Procura a próxima manobra relevante além do ponto inicial de partida
    const upcoming =
      effectiveSteps.find((step, idx) => {
        if (idx === 0 && step.maneuverType === 'depart' && effectiveSteps.length > 1) {
          return false;
        }
        const distMeters =
          haversineKm(driverPos.lat, driverPos.lng, step.location[1], step.location[0]) *
          1000;
        return distMeters > 18 || step.maneuverType === 'arrive';
      }) ?? effectiveSteps[effectiveSteps.length - 1];

    const distToTurnMeters =
      haversineKm(
        driverPos.lat,
        driverPos.lng,
        upcoming.location[1],
        upcoming.location[0]
      ) * 1000;

    return {
      step: upcoming,
      distanceMeters: distToTurnMeters,
      distanceLabel: formatManeuverDistance(distToTurnMeters),
    };
  }, [pedido, customDest, customNavActive, effectiveSteps, driverPos.lat, driverPos.lng]);

  const currentBatchStopNumber = useMemo(() => {
    if (!pedido || batchStops.length <= 1) return 1;
    const found = batchStops.find((s) => s.pedido.id === pedido.id);
    return found?.stopNumber ?? 1;
  }, [pedido, batchStops]);

  const isZeComeiaVoice = voiceConfig.driverPersona === 'ze_comeia';
  const isLendarioVoice = voiceConfig.driverPersona === 'lendario';

  useEffect(() => {
    if (voiceConfig.enabled && isZeComeiaVoice) {
      void prefetchAllZeComeiaVoices();
    } else if (isLendarioVoice) {
      void preloadAllLendarioAudios();
    }
  }, [voiceConfig.enabled, isZeComeiaVoice, isLendarioVoice]);

  // Pacote de Voz do GPS (Padrão, Lendário ou Zé Comeia): anuncia início da rota e troca de parada
  useEffect(() => {
    if (!voiceConfig.enabled) return;
    if (customDest) {
      if (!customNavActive) return;
      const customRouteKey = `custom:${customDest.id}`;
      if (lastVoiceRouteKeyRef.current !== customRouteKey) {
        lastVoiceRouteKeyRef.current = customRouteKey;
        routeStartedAtRef.current = Date.now();
        minTargetDistOnLegRef.current = Infinity;
        hadMovedOnLegRef.current = false;
        stoppedSinceRef.current = null;
        lastMotionAnchorRef.current = { lat: driverPos.lat, lng: driverPos.lng };
        if (!isLendarioVoice && !isZeComeiaVoice) {
          speakFemaleGpsInstruction(`Iniciando rota para ${customDest.name}.`, {
            dedupeKey: `start:${customRouteKey}`,
            chime: 'turn',
          });
        }
      }
      return;
    }
    if (!pedido) return;
    const totalStops = Math.max(1, batchStops.length);
    const routeKey = `${pedido.id}:${goingToStore ? 'store' : 'customer'}:${currentBatchStopNumber}/${totalStops}`;
    if (lastVoiceRouteKeyRef.current !== routeKey) {
      const hadPrevious = lastVoiceRouteKeyRef.current !== '';
      lastVoiceRouteKeyRef.current = routeKey;
      routeStartedAtRef.current = Date.now();
      minTargetDistOnLegRef.current = Infinity;
      hadMovedOnLegRef.current = false;
      stoppedSinceRef.current = null;
      lastMotionAnchorRef.current = { lat: driverPos.lat, lng: driverPos.lng };

      if (isLendarioVoice) {
        // Quando está iniciando rota para a loja, toca seguir_loja.mp3 (dedupado com o clique de aceitar)
        if (goingToStore) {
          void speakLendarioDriverEvent('seguir_loja', {
            dedupeKey: `lendario_seguir_loja:${pedido.id}`,
            priority: 'lifecycle',
            fallbackText: buildNavigationVoicePhrase({
              event: 'route_start',
              targetName: loja?.nome || 'a loja',
              stopNumber: currentBatchStopNumber,
              totalStops,
            }),
            chime: 'turn',
          });
        }
      } else if (isZeComeiaVoice) {
        speakZeComeiaGpsEvent('route_start', {
          dedupeKey: `ze_start:${routeKey}`,
          chime: 'turn',
        });
      } else {
        const targetName = goingToStore
          ? loja?.nome || 'a loja'
          : canDriverSeeCustomerName(pedido)
          ? pedido.clienteNome || 'o cliente'
          : 'o cliente';
        const phrase = buildNavigationVoicePhrase({
          event:
            hadPrevious && !goingToStore && totalStops > 1
              ? 'next_stop'
              : 'route_start',
          targetName,
          stopNumber: currentBatchStopNumber,
          totalStops,
        });
        speakFemaleGpsInstruction(phrase, {
          dedupeKey: `start:${routeKey}`,
          chime: 'turn',
        });
      }
    }
  }, [
    voiceConfig.enabled,
    isZeComeiaVoice,
    isLendarioVoice,
    pedido?.id,
    pedido?.clienteNome,
    pedido?.chegouLojaEm,
    pedido?.coletadoLojaEm,
    goingToStore,
    loja?.nome,
    currentBatchStopNumber,
    batchStops.length,
    driverPos.lat,
    driverPos.lng,
    customDest,
    customNavActive,
  ]);

  // Rastreia deslocamento real na perna atual (usado para detectar saída de rota no Zé Comeia e no Lendário)
  useEffect(() => {
    if (!voiceConfig.enabled || (!isZeComeiaVoice && !isLendarioVoice) || !pedido) {
      stoppedSinceRef.current = null;
      return;
    }
    const anchor = lastMotionAnchorRef.current;
    const movedMeters = anchor
      ? haversineKm(anchor.lat, anchor.lng, driverPos.lat, driverPos.lng) * 1000
      : 0;
    const currentSpeedKmh =
      typeof driverSpeed === 'number' && Number.isFinite(driverSpeed) && driverSpeed > 0.3
        ? driverSpeed * 3.6
        : 0;

    if (currentSpeedKmh >= 6 || movedMeters >= 20) {
      hadMovedOnLegRef.current = true;
      stoppedSinceRef.current = null;
      lastMotionAnchorRef.current = { lat: driverPos.lat, lng: driverPos.lng };
    }
  }, [
    voiceConfig.enabled,
    isZeComeiaVoice,
    isLendarioVoice,
    pedido?.id,
    driverPos.lat,
    driverPos.lng,
    driverSpeed,
  ]);

  useEffect(() => {
    if (!voiceConfig.enabled || !isZeComeiaVoice || !pedido) return;
    const timer = window.setInterval(() => {
      if (!hadMovedOnLegRef.current) return;
      if (activeDistKm <= 0.12) {
        stoppedSinceRef.current = null;
        return;
      }
      const currentSpeedKmh =
        typeof driverSpeed === 'number' && Number.isFinite(driverSpeed) && driverSpeed > 0.3
          ? driverSpeed * 3.6
          : 0;
      const now = Date.now();
      if (currentSpeedKmh <= 2) {
        if (stoppedSinceRef.current === null) {
          stoppedSinceRef.current = now;
        } else if (
          now - stoppedSinceRef.current >= 18000 &&
          now - lastStoppedAtRef.current >= 75000
        ) {
          lastStoppedAtRef.current = now;
          stoppedSinceRef.current = null;
          speakZeComeiaGpsEvent('stopped_traffic_light', {
            dedupeKey: `ze_stop:${pedido.id}:${Math.floor(now / 60000)}`,
            chime: 'none',
          });
        }
      } else {
        stoppedSinceRef.current = null;
      }
    }, 2000);
    return () => window.clearInterval(timer);
  }, [voiceConfig.enabled, isZeComeiaVoice, pedido?.id, activeDistKm, driverSpeed]);

  useEffect(() => {
    if (!voiceConfig.enabled) return;
    if (customDest && !customNavActive) return;
    if (!customDest && !pedido) return;

    const targetDistMeters = activeDistKm * 1000;
    const activeTargetId = customDest ? `custom_${customDest.id}` : `${pedido?.id ?? ''}`;
    const legPrefix = customDest
      ? `custom:${customDest.id}`
      : `${pedido?.id ?? ''}:${goingToStore ? 'store' : 'customer'}`;
    const arrivalKey = customDest
      ? `custom_arr:${customDest.id}`
      : `${pedido?.id ?? ''}:${goingToStore ? 'arr_store' : 'arr_customer'}`;

    if (Number.isFinite(targetDistMeters) && targetDistMeters > 0) {
      if (targetDistMeters < minTargetDistOnLegRef.current) {
        minTargetDistOnLegRef.current = targetDistMeters;
      }
    }

    // 1. Chegou ao destino (loja, cliente ou endereço pesquisado)
    if (
      Number.isFinite(targetDistMeters) &&
      targetDistMeters > 0 &&
      targetDistMeters <= 55 &&
      lastVoiceArrivalKeyRef.current !== arrivalKey
    ) {
      lastVoiceArrivalKeyRef.current = arrivalKey;
      if (customDest) {
        speakFemaleGpsInstruction(`Você chegou ao destino: ${customDest.name}.`, {
          dedupeKey: arrivalKey,
          chime: 'arrive',
        });
        return;
      }
      const fallbackPhrase = buildNavigationVoicePhrase({
        event: goingToStore ? 'arrive_store' : 'arrive_customer',
        targetName: goingToStore
          ? loja?.nome
          : pedido && canDriverSeeCustomerName(pedido)
          ? pedido.clienteNome
          : '',
      });
      if (isLendarioVoice && pedido) {
        void speakLendarioDriverEvent(
          goingToStore ? 'chegou_loja' : 'chegou_cliente',
          {
            dedupeKey: goingToStore
              ? `lendario_chegou_loja:${pedido.id}`
              : `lendario_chegou_cliente:${pedido.id}`,
            priority: 'lifecycle',
            fallbackText: fallbackPhrase,
            chime: 'arrive',
          }
        );
      } else if (isZeComeiaVoice) {
        speakZeComeiaGpsEvent('arrived_destination', {
          dedupeKey: `ze_${arrivalKey}`,
          chime: 'arrive',
          ignoreCooldown: true,
        });
      } else {
        speakFemaleGpsInstruction(fallbackPhrase, {
          dedupeKey: arrivalKey,
          chime: 'arrive',
        });
      }
      return;
    }

    // 2. Lendário / Zé Comeia: Errou o caminho / saiu da rota / recalculando rota
    if (
      (isZeComeiaVoice || isLendarioVoice) &&
      Number.isFinite(targetDistMeters) &&
      targetDistMeters > 70
    ) {
      const now = Date.now();
      let minDistToRouteMeters = Infinity;
      if (displayedRouteCoords.length >= 2) {
        for (let i = 0; i < displayedRouteCoords.length; i += 1) {
          const [rLng, rLat] = displayedRouteCoords[i];
          const d = haversineKm(driverPos.lat, driverPos.lng, rLat, rLng) * 1000;
          if (d < minDistToRouteMeters) minDistToRouteMeters = d;
        }
      }
      const passedDestination =
        minTargetDistOnLegRef.current < 180 &&
        targetDistMeters > minTargetDistOnLegRef.current + 90;
      const offRoute =
        displayedRouteCoords.length >= 2 &&
        minDistToRouteMeters > 75 &&
        hadMovedOnLegRef.current;

      if ((passedDestination || offRoute) && now - lastWrongWayAtRef.current >= 25000) {
        lastWrongWayAtRef.current = now;
        if (isLendarioVoice) {
          void speakLendarioDriverEvent('errou_caminho', {
            dedupeKey: `lendario_wrong:${legPrefix}:${Math.floor(now / 25000)}`,
            priority: 'gps',
            fallbackText: 'Recalculando rota.',
            chime: 'turn',
          });
        } else {
          speakZeComeiaGpsEvent('wrong_way', {
            dedupeKey: `ze_wrong:${legPrefix}:${Math.floor(now / 45000)}`,
            chime: 'turn',
          });
        }
        return;
      }
    }

    // 3. Zé Comeia: Falta 200 metros
    if (
      isZeComeiaVoice &&
      Number.isFinite(targetDistMeters) &&
      targetDistMeters <= 230 &&
      targetDistMeters > 70 &&
      lastVoice200mKeyRef.current !== legPrefix
    ) {
      lastVoice200mKeyRef.current = legPrefix;
      speakZeComeiaGpsEvent('distance_200m', {
        dedupeKey: `ze_200m:${legPrefix}`,
        chime: 'turn',
      });
      return;
    }

    // 4. Zé Comeia: Rota longa (>= 2 km) após frase inicial
    if (
      isZeComeiaVoice &&
      Number.isFinite(activeDistKm) &&
      activeDistKm >= 2.0 &&
      lastLongRouteKeyRef.current !== legPrefix &&
      Date.now() - routeStartedAtRef.current >= 12000
    ) {
      lastLongRouteKeyRef.current = legPrefix;
      speakZeComeiaGpsEvent('long_route', {
        dedupeKey: `ze_long:${legPrefix}`,
        chime: 'none',
      });
      return;
    }

    // 5. Manobras curva a curva (esquerda, direita, siga em frente, rotatória, retorno, 200m e radar/semáforo reais)
    if (!nextManeuver) return;
    const mDist = nextManeuver.distanceMeters;
    const stepSig = `${activeTargetId}:${nextManeuver.step.maneuverType}:${nextManeuver.step.modifier}:${nextManeuver.step.roadName}`;

    // Radar e semáforo: SOMENTE se o mapa/GPS informar explicitamente (nunca inventar aviso)
    if (isLendarioVoice && mDist <= 220 && mDist >= 25) {
      if (nextManeuver.step.hasSpeedCamera === true) {
        void speakLendarioDriverEvent('radar', {
          dedupeKey: `lendario_radar:${stepSig}`,
          priority: 'gps',
          fallbackText: 'Atenção, radar à frente.',
        });
        return;
      }
      if (nextManeuver.step.hasTrafficSignal === true) {
        void speakLendarioDriverEvent('semaforo', {
          dedupeKey: `lendario_semaforo:${stepSig}`,
          priority: 'gps',
          fallbackText: 'Atenção, semáforo à frente.',
        });
        return;
      }
    }

    if (mDist <= 85 && mDist >= 15) {
      if (isLendarioVoice) {
        const clip = getLendarioManeuverClip(
          nextManeuver.step.maneuverType,
          nextManeuver.step.modifier,
          nextManeuver.step.instruction,
          'now'
        );
        if (clip) {
          const fallbackPhrase = buildNavigationVoicePhrase({
            event: 'turn_now',
            instruction: nextManeuver.step.instruction,
            distanceMeters: mDist,
          });
          void speakLendarioDriverEvent(clip, {
            dedupeKey: `lendario_now:${stepSig}:${clip}`,
            priority: 'gps',
            fallbackText: fallbackPhrase,
            chime: 'turn',
          });
        }
      } else if (isZeComeiaVoice) {
        const zeEvent = getZeComeiaManeuverEvent(
          nextManeuver.step.maneuverType,
          nextManeuver.step.modifier,
          nextManeuver.step.instruction
        );
        speakZeComeiaGpsEvent(zeEvent, {
          dedupeKey: `ze_now:${stepSig}`,
          chime: 'turn',
        });
      } else {
        const phrase = buildNavigationVoicePhrase({
          event: 'turn_now',
          instruction: nextManeuver.step.instruction,
          distanceMeters: mDist,
        });
        speakFemaleGpsInstruction(phrase, {
          dedupeKey: `now:${stepSig}`,
          chime: 'turn',
        });
      }
    } else if (mDist <= 260 && mDist >= 160 && isLendarioVoice) {
      const clip200m = getLendarioManeuverClip(
        nextManeuver.step.maneuverType,
        nextManeuver.step.modifier,
        nextManeuver.step.instruction,
        'advance_200m'
      );
      if (clip200m) {
        const fallbackPhrase = buildNavigationVoicePhrase({
          event: 'turn_advance',
          instruction: nextManeuver.step.instruction,
          distanceMeters: mDist,
        });
        void speakLendarioDriverEvent(clip200m, {
          dedupeKey: `lendario_adv:${stepSig}:${clip200m}`,
          priority: 'gps',
          fallbackText: fallbackPhrase,
        });
      }
    } else if (mDist <= 320 && mDist >= 160 && !isLendarioVoice) {
      if (isZeComeiaVoice) {
        const zeEvent = getZeComeiaManeuverEvent(
          nextManeuver.step.maneuverType,
          nextManeuver.step.modifier,
          nextManeuver.step.instruction
        );
        speakZeComeiaGpsEvent(zeEvent, {
          dedupeKey: `ze_adv:${stepSig}`,
          chime: 'none',
        });
      } else {
        const phrase = buildNavigationVoicePhrase({
          event: 'turn_advance',
          instruction: nextManeuver.step.instruction,
          distanceMeters: mDist,
        });
        speakFemaleGpsInstruction(phrase, {
          dedupeKey: `adv:${stepSig}`,
          chime: 'none',
        });
      }
    }
  }, [
    voiceConfig.enabled,
    isZeComeiaVoice,
    isLendarioVoice,
    pedido?.id,
    pedido?.clienteNome,
    goingToStore,
    loja?.nome,
    activeDistKm,
    displayedRouteCoords,
    customDest,
    customNavActive,
    driverPos.lat,
    driverPos.lng,
    nextManeuver,
  ]);

  const speedKmh = useMemo(() => {
    if (typeof driverSpeed === 'number' && Number.isFinite(driverSpeed) && driverSpeed > 0.3) {
      return Math.round(driverSpeed * 3.6);
    }
    return 0;
  }, [driverSpeed]);

  const renderManeuverIcon = (type: string, modifier: string) => {
    if (type === 'arrive') return <Flag className="w-5 h-5 text-white" />;
    if (modifier === 'uturn' || type === 'roundabout' || type === 'rotary') {
      return <RotateCcw className="w-5 h-5 text-white" />;
    }
    if (modifier.includes('left')) {
      return <CornerUpLeft className="w-5 h-5 text-white" />;
    }
    if (modifier.includes('right')) {
      return <CornerUpRight className="w-5 h-5 text-white" />;
    }
    return <ArrowUp className="w-5 h-5 text-white" />;
  };

  const destinoTitulo = pedido
    ? goingToStore
      ? loja?.nome || 'Ir até a loja'
      : canDriverSeeCustomerName(pedido)
      ? pedido.clienteNome || 'Entregar ao cliente'
      : `Entrega #${pedido.id}`
    : 'GPS 3D BTMFood';

  const destinoSubtitulo = pedido
    ? goingToStore
      ? loja?.endereco || 'Coleta na loja'
      : pedido.enderecoEntrega
    : isOnline
    ? 'Pronto para corridas · Prédios 3D ativos'
    : 'Modo offline ativo · GPS em tempo real';

  const isDarkTheme = theme === 'dark';
  const isKeyboardOpen = Boolean(isFullscreen && viewportRect?.keyboardOpen);
  const showHeader = isFullscreen || !cleanMapMode;
  const hideChromeForTyping = Boolean(isFullscreen && searchActive && isKeyboardOpen);

  const wrapperClass = isFullscreen
    ? 'fixed inset-0 z-[80] w-full max-w-[100vw] overflow-hidden flex flex-col bg-[#15131B]'
    : 'w-full max-w-full min-w-0 rounded-2xl overflow-hidden border-2 border-[#FF6A00]/45 bg-white shadow-sm';

  const fullscreenViewportStyle: React.CSSProperties | undefined =
    isFullscreen && viewportRect
      ? {
          top: viewportRect.top,
          left: 0,
          right: 0,
          width: '100%',
          maxWidth: '100vw',
          height: viewportRect.height,
          bottom: 'auto',
        }
      : undefined;

  return (
    <div
      className={wrapperClass}
      style={fullscreenViewportStyle}
      data-fullscreen-map={isFullscreen ? 'true' : undefined}
    >
      {isFullscreen && !isOnline && (
        <div
          role="status"
          aria-live="polite"
          className="w-full max-w-full bg-red-600 text-white px-3 py-2 flex items-center justify-center gap-2 text-center shrink-0 border-b border-red-700/60"
        >
          <WifiOff className="w-4 h-4 text-white shrink-0" />
          <p className="text-xs font-extrabold leading-snug tracking-tight">
            Você está sem internet. Conclua a entrega e volte para área com
            cobertura.
          </p>
        </div>
      )}
      {/* Barra superior estilo GPS 99 — sempre fixa e visível em tela cheia, inclusive com teclado aberto */}
      {showHeader && (
        <div
          className={`relative z-50 w-full max-w-full min-w-0 overflow-hidden px-3 pb-2.5 flex items-center justify-between gap-2 shrink-0 ${
            isFullscreen
              ? 'pt-[max(0.625rem,env(safe-area-inset-top,0px))]'
              : 'pt-2.5'
          } ${
            isDarkTheme
              ? 'bg-[#1D1924] text-white border-b border-[#FF6A00]/35'
              : 'bg-gradient-to-r from-[#FF6A00] to-[#E85900] text-white'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0 flex-1 overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-white/18 flex items-center justify-center shrink-0">
              <Navigation className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <p className="text-xs sm:text-sm font-black truncate leading-tight">
                  {destinoTitulo}
                </p>
                {pedido && (
                  <span className="font-mono-num text-[10px] sm:text-[11px] font-black bg-white text-[#FF6A00] px-1.5 py-0.5 rounded-md shrink-0 whitespace-nowrap">
                    {activeDistKm.toFixed(1)} km · ~{activeEtaMin} min
                  </span>
                )}
              </div>
              <p className="text-[11px] font-semibold text-white/90 truncate">
                {destinoSubtitulo}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {onOpenOfflineMaps && (
              <button
                type="button"
                onClick={onOpenOfflineMaps}
                title="Filtrar e baixar mapa offline de qualquer cidade do Brasil"
                className="h-8 px-2 sm:px-2.5 rounded-lg bg-white text-[#FF6A00] hover:bg-[#FFF3E8] text-[10.5px] sm:text-[11px] font-black inline-flex items-center gap-1 shadow-xs whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden xs:inline">Cidades BR</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setFullscreen(!isFullscreen)}
              aria-label={
                isFullscreen ? 'Sair da tela cheia' : 'Abrir mapa 3D em tela cheia'
              }
              className={
                isFullscreen
                  ? 'h-9 px-3 rounded-xl bg-white text-[#D94D00] hover:bg-[#FFF3E8] text-xs font-black inline-flex items-center gap-1.5 shadow-sm whitespace-nowrap shrink-0 cursor-pointer active:scale-95 transition-all'
                  : 'h-8 px-2 sm:px-2.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-[10.5px] sm:text-[11px] font-extrabold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer'
              }
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-4 h-4 shrink-0" />
                  Fechar
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                  Tela cheia
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Área interativa do Mapa 3D MapLibre */}
      <div
        onTouchStartCapture={handleMapTouchStartCapture}
        onTouchMoveCapture={handleMapTouchMoveCapture}
        onTouchEndCapture={handleMapTouchEndCapture}
        onTouchCancelCapture={handleMapTouchEndCapture}
        onPointerDownCapture={handleMapPointerDownCapture}
        onPointerMoveCapture={handleMapPointerMoveCapture}
        onPointerUpCapture={handleMapTouchEndCapture}
        onPointerCancelCapture={handleMapTouchEndCapture}
        className={`relative w-full max-w-full min-w-0 overflow-hidden ${
          isFullscreen ? 'flex-1 min-h-0' : 'h-[340px] sm:h-[400px]'
        } ${isDarkTheme ? 'bg-[#15131B]' : 'bg-[#FFF8F2]'}`}
      >
        <div
          ref={containerRef}
          className="absolute inset-0 w-full h-full"
          style={{ touchAction: 'none' }}
        />

        {/* Banner de Navegação GPS Curva a Curva (estilo 99 / Waze) */}
        {!cleanMapMode && !hideChromeForTyping &&
          (nextManeuver ? (
            <div className="absolute top-3 left-3 right-16 z-20 min-w-0 max-w-full pointer-events-none">
              <div className="w-full max-w-full min-w-0 overflow-hidden bg-[#1A1622]/95 border-2 border-[#FF6A00] text-white rounded-2xl px-2.5 sm:px-3 py-2 shadow-xl backdrop-blur-xs flex items-center gap-2 sm:gap-2.5">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FF6A00] flex items-center justify-center shrink-0 shadow-md">
                  {renderManeuverIcon(
                    nextManeuver.step.maneuverType,
                    nextManeuver.step.modifier
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-1.5 min-w-0">
                    <span className="font-mono-num text-sm font-black text-[#FF9447] shrink-0">
                      {nextManeuver.distanceLabel}
                    </span>
                    <span className="text-[10px] font-bold text-white/70 truncate">
                      {customDest
                        ? `até ${customDest.name}`
                        : goingToStore
                        ? 'até a loja'
                        : 'até o cliente'}
                    </span>
                  </div>
                  <p className="text-xs font-extrabold text-white truncate leading-snug">
                    {nextManeuver.step.instruction}
                  </p>
                </div>
              </div>
              {hasOutdatedMapPack && onOpenOfflineMaps && (
                <button
                  type="button"
                  onClick={onOpenOfflineMaps}
                  className="mt-1.5 max-w-full pointer-events-auto bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-black px-2.5 py-1 rounded-lg shadow-lg inline-flex items-center gap-1 cursor-pointer"
                >
                  <AlertTriangle className="w-3 h-3 shrink-0" />
                  <span className="truncate">Mapa desatualizado, atualizar</span>
                </button>
              )}
            </div>
          ) : hasOutdatedMapPack && onOpenOfflineMaps ? (
            <div className="absolute top-3 left-3 right-16 z-20 min-w-0 max-w-full pointer-events-auto">
              <button
                type="button"
                onClick={onOpenOfflineMaps}
                className="max-w-full bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-black px-3 py-1.5 rounded-xl shadow-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Mapa desatualizado, atualizar</span>
              </button>
            </div>
          ) : (
            <div className="absolute top-3 left-3 right-16 z-20 min-w-0 max-w-full flex flex-wrap items-center gap-1.5 pointer-events-none">
              <span
                className={`max-w-full truncate px-2.5 py-1 rounded-xl text-[10px] font-black shadow-md backdrop-blur-xs border leading-tight ${
                  isDarkTheme
                    ? 'bg-[#1D1924]/90 text-[#FF9447] border-[#FF6A00]/40'
                    : 'bg-white/95 text-[#FF6A00] border-[#FFD6BA]'
                }`}
              >
                {is3D ? 'GPS 3D ATIVO' : 'GPS 2D'} ·{' '}
                {followMode ? 'Seguindo moto' : 'Mapa livre'}
              </span>
              {!isOnline && downloadedPacksCount > 0 && (
                <span className="max-w-full truncate px-2.5 py-1 rounded-xl text-[10px] font-black bg-emerald-600 text-white shadow-md">
                  Mapa offline ativo
                </span>
              )}
            </div>
          ))}

        {/* Controles flutuantes na direita: botão de olho SEMPRE visível + controles do mapa */}
        <div className="absolute top-3 right-3 z-40 flex flex-col items-end gap-2">
          {/* Botão fixo de modo limpo (olho) — nunca some */}
          <button
            type="button"
            data-clean-toggle="true"
            onClick={handleToggleCleanMapMode}
            title={
              cleanMapMode
                ? 'Mostrar botões e cartões do mapa'
                : 'Esconder botões e ver mapa limpo para pilotar'
            }
            aria-label={
              cleanMapMode
                ? 'Mostrar botões e cartões do mapa'
                : 'Esconder botões e ver mapa limpo'
            }
            aria-pressed={cleanMapMode}
            className={`w-9 h-9 rounded-xl shadow-lg border flex items-center justify-center cursor-pointer transition-all active:scale-95 ${
              cleanMapMode
                ? 'bg-[#FF6A00] border-white text-white'
                : isDarkTheme
                ? 'bg-[#241F2D]/95 border-[#FF6A00]/60 text-[#FFB27A]'
                : 'bg-white/95 border-[#FFD6BA] text-[#FF6A00]'
            }`}
          >
            {cleanMapMode ? (
              <Eye className="w-4 h-4" />
            ) : (
              <EyeOff className="w-4 h-4" />
            )}
          </button>

          {!cleanMapMode && (
            <>
              {/* Modo Claro Laranja (Dia) / Escuro Laranja (Noite) */}
              <button
                type="button"
                onClick={handleToggleTheme}
                title={
                  isDarkTheme
                    ? 'Trocar para modo claro laranja (dia)'
                    : 'Trocar para modo escuro laranja (noite)'
                }
                className={`w-11 h-11 rounded-xl shadow-lg border flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 ${
                  isDarkTheme
                    ? 'bg-[#241F2D] border-[#FF6A00]/60 text-[#FFB27A]'
                    : 'bg-white border-[#FFD6BA] text-[#FF6A00]'
                }`}
              >
                {isDarkTheme ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
                <span className="text-[8px] font-black leading-none mt-0.5">
                  {isDarkTheme ? 'DIA' : 'NOITE'}
                </span>
              </button>

              {/* Alternar 3D / 2D */}
              <button
                type="button"
                onClick={() => setIs3D((prev) => !prev)}
                title="Alternar visão 3D / 2D"
                className={`w-10 h-10 rounded-xl shadow-lg border flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 ${
                  is3D
                    ? 'bg-[#FF6A00] border-white text-white'
                    : isDarkTheme
                    ? 'bg-[#241F2D] border-[#FF6A00]/50 text-white'
                    : 'bg-white border-[#FFD6BA] text-neutral-700'
                }`}
              >
                <Box className="w-4 h-4" />
                <span className="text-[8px] font-black leading-none mt-0.5">
                  {is3D ? '3D' : '2D'}
                </span>
              </button>

              {/* Zoom + / - */}
              <div
                className={`rounded-xl shadow-lg border overflow-hidden flex flex-col ${
                  isDarkTheme
                    ? 'bg-[#241F2D] border-[#FF6A00]/50 text-white'
                    : 'bg-white border-[#FFD6BA] text-neutral-800'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleZoom(1)}
                  aria-label="Aumentar zoom"
                  className="w-10 h-9 flex items-center justify-center hover:bg-[#FF6A00]/15 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <div
                  className={`h-px ${
                    isDarkTheme ? 'bg-white/10' : 'bg-[#FFE4D1]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => handleZoom(-1)}
                  aria-label="Diminuir zoom"
                  className="w-10 h-9 flex items-center justify-center hover:bg-[#FF6A00]/15 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>

              {/* Ver rota completa (Loja + Cliente + Moto) */}
              {pedido && (
                <button
                  type="button"
                  onClick={handleFitFullRoute}
                  title="Ver rota completa"
                  className={`w-10 h-10 rounded-xl shadow-lg border flex items-center justify-center cursor-pointer transition-all active:scale-95 ${
                    isDarkTheme
                      ? 'bg-[#241F2D] border-[#FF6A00]/50 text-[#FFB27A]'
                      : 'bg-white border-[#FFD6BA] text-[#FF6A00]'
                  }`}
                >
                  <Compass className="w-4 h-4" />
                </button>
              )}
            </>
          )}
        </div>

        {/* Pilha flutuante inferior sobre o mapa em tela cheia (sem faixa branca!) */}
        {!cleanMapMode && (
          <div className="absolute bottom-[max(0.75rem,env(safe-area-inset-bottom,0px))] left-3 right-3 z-30 min-w-0 max-w-full flex flex-col gap-2 pointer-events-none">
            {/* Linha: Velocímetro GPS + Baixar mapa + Seguir moto */}
            {!hideChromeForTyping && (
            <div className="w-full max-w-full min-w-0 flex items-end justify-between gap-1.5 sm:gap-2">
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 pointer-events-auto">
                {/* Velocímetro em tempo real (km/h) estilo GPS profissional */}
                <div
                  className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl shadow-lg border-2 flex flex-col items-center justify-center leading-none ${
                    isDarkTheme
                      ? 'bg-[#1D1924]/95 border-[#FF6A00] text-white'
                      : 'bg-white/95 border-[#FF6A00] text-neutral-900'
                  }`}
                >
                  <span className="font-mono-num text-sm sm:text-base font-black leading-none">
                    {speedKmh}
                  </span>
                  <span className="text-[7.5px] sm:text-[8px] font-black text-[#FF6A00] uppercase mt-0.5">
                    km/h
                  </span>
                </div>

                {onOpenOfflineMaps && (
                  <button
                    type="button"
                    onClick={onOpenOfflineMaps}
                    className={`h-10 min-w-0 max-w-full px-2.5 sm:px-3 rounded-xl shadow-lg border text-[10.5px] sm:text-[11px] font-extrabold inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer active:scale-95 transition-all ${
                      isDarkTheme
                        ? 'bg-[#241F2D]/95 border-[#FF6A00]/50 text-[#FFB27A]'
                        : 'bg-white/95 border-[#FFD6BA] text-[#FF6A00]'
                    }`}
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {downloadedPacksCount > 0
                        ? `Offline (${downloadedPacksCount})`
                        : 'Baixar mapa'}
                    </span>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleRecenterFollow}
                className={`pointer-events-auto shrink-0 h-10 px-2.5 sm:px-3.5 rounded-xl shadow-lg text-[11px] sm:text-xs font-black inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer active:scale-95 transition-all ${
                  followMode
                    ? 'bg-[#FF6A00] text-white border-2 border-white'
                    : 'bg-neutral-950 text-white border-2 border-[#FF6A00]'
                }`}
              >
                <LocateFixed className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>{followMode ? 'Seguindo' : 'Seguir moto'}</span>
              </button>
            </div>
            )}

            {/* Campo flutuante "Para onde você vai?" / Card da rota traçada (somente em tela cheia) */}
            {isFullscreen && (
              <div className="pointer-events-auto w-full max-w-full min-w-0 flex flex-col gap-2">
                {customDest ? (
                  <div
                    className={`w-full max-w-full min-w-0 overflow-hidden rounded-2xl shadow-2xl border-2 px-3 sm:px-3.5 py-2.5 flex items-center gap-2 sm:gap-2.5 backdrop-blur-md ${
                      isDarkTheme
                        ? 'bg-[#1D1924]/95 border-[#FF6A00] text-white'
                        : 'bg-white/95 border-[#FF6A00] text-neutral-900'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#FF6A00] text-white flex items-center justify-center shrink-0">
                      <Navigation className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-black truncate leading-tight">
                        {customDest.name}
                      </p>
                      <p
                        className={`text-[11px] font-bold truncate mt-0.5 ${
                          isDarkTheme ? 'text-[#FFB27A]' : 'text-[#CC5200]'
                        }`}
                      >
                        {customRouteLoading
                          ? 'Calculando rota...'
                          : `${activeDistKm.toFixed(1)} km · ~${activeEtaMin} min`}
                        {pedido ? ` · Pedido #${pedido.id} ativo` : ''}
                      </p>
                    </div>
                    {!customNavActive ? (
                      <button
                        type="button"
                        onClick={handleStartCustomNavigation}
                        className="h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-black shrink-0 cursor-pointer active:scale-95 transition-all"
                      >
                        Iniciar
                      </button>
                    ) : (
                      <span className="h-8 px-2.5 rounded-xl bg-emerald-600 text-white text-[10px] font-black inline-flex items-center shrink-0">
                        Navegando
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={handleCancelCustomRoute}
                      aria-label="Cancelar rota pesquisada"
                      title="Cancelar rota"
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-colors ${
                        isDarkTheme
                          ? 'bg-white/10 hover:bg-white/20 text-white'
                          : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
                      }`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <AddressSearchOverlay
                    isDarkTheme={isDarkTheme}
                    isFullscreen={isFullscreen}
                    isOnline={isOnline}
                    downloadedPacksCount={downloadedPacksCount}
                    driverPosRef={driverPosRef}
                    dismissSignal={searchDismissSignal}
                    onSelect={handleSelectAddressSuggestion}
                    onActiveChange={handleSearchActiveChange}
                  />
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
