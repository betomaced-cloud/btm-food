import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  AlertTriangle,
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
  LocateFixed,
  Maximize2,
  Minimize2,
  Minus,
  Moon,
  Navigation,
  Plus,
  RotateCcw,
  Sun,
  Volume2,
  VolumeX,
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
  type RouteNavigationStep,
  buildBtmMapStyle,
  fetchOrLoadCachedRoute,
  formatManeuverDistance,
  getSavedDriverMapTheme,
  prepareMapLibreWorker,
  registerBtmMapProtocols,
  saveDriverMapTheme,
} from '../lib/offline-map-packs.ts';
import { isValidNonZeroCoords } from '../lib/geo-validation.ts';
import { canDriverSeeCustomerName } from '../lib/delivery-pin.ts';
import {
  type DriverGpsVoicePersona,
  GPS_FEMALE_VOICE_PROFILES,
  GPS_VOICE_CONFIG_EVENT,
  type GpsFemaleVoiceStyle,
  type GpsVoicePackConfig,
  buildNavigationVoicePhrase,
  getActiveFemaleVoiceSummary,
  getZeComeiaManeuverEvent,
  preloadFemaleGpsVoices,
  readGpsVoiceConfig,
  saveGpsVoiceConfig,
  setDriverGpsVoicePersona,
  speakDriverVoiceSample,
  speakFemaleGpsInstruction,
  speakFemaleVoiceSample,
  speakHeManGpsEvent,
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
  variant: 'store' | 'customer' | 'upcoming';
  stopBadge?: number;
}): HTMLDivElement {
  const { label, variant, stopBadge } = params;
  const isStore = variant === 'store';
  const isUpcoming = variant === 'upcoming';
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
  tip.style.borderTop = isStore || isUpcoming ? '8px solid #FF6A00' : '8px solid #059669';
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

  const setFullscreen = useCallback(
    (next: boolean) => {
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
  const [voicePanelOpen, setVoicePanelOpen] = useState(false);
  const [cleanMapMode, setCleanMapMode] = useState(false);
  const [is3D, setIs3D] = useState(true);
  const [followMode, setFollowMode] = useState(true);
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
    source: 'osrm' | 'cache' | 'fallback';
  }>({
    toStoreKm: null,
    toCustomerKm: null,
    etaMin: null,
    source: 'fallback',
  });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const motoMarkerRef = useRef<maplibregl.Marker | null>(null);
  const storeMarkerRef = useRef<maplibregl.Marker | null>(null);
  const customerMarkersRef = useRef<maplibregl.Marker[]>([]);
  const prevPosRef = useRef<{ lat: number; lng: number } | null>(null);
  const headingRef = useRef<number>(0);
  const followModeRef = useRef<boolean>(true);
  const is3DRef = useRef<boolean>(true);
  const themeRef = useRef<DriverMapTheme>(theme);
  const activeCoordsRef = useRef<[number, number][]>([]);
  const nextCoordsRef = useRef<[number, number][]>([]);
  const lastStyleThemeRef = useRef<DriverMapTheme>(theme);
  const lastVoiceRouteKeyRef = useRef<string>('');
  const lastVoiceArrivalKeyRef = useRef<string>('');
  const lastVoice200mKeyRef = useRef<string>('');
  const lastLongRouteKeyRef = useRef<string>('');
  const lastRainKeyRef = useRef<string>('');
  const lastSchoolKeyRef = useRef<string>('');
  const lastSpeedBumpKeyRef = useRef<string>('');
  const lastPotholeKeyRef = useRef<string>('');
  const lastRadarAtRef = useRef<number>(0);
  const routeStartedAtRef = useRef<number>(0);
  const minTargetDistOnLegRef = useRef<number>(Infinity);
  const lastWrongWayAtRef = useRef<number>(0);
  const hadMovedOnLegRef = useRef<boolean>(false);
  const stoppedSinceRef = useRef<number | null>(null);
  const lastStoppedAtRef = useRef<number>(0);
  const lastMotionAnchorRef = useRef<{ lat: number; lng: number } | null>(null);
  const cleanSwipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleToggleCleanMapMode = useCallback(() => {
    setCleanMapMode((prev) => {
      const next = !prev;
      if (next) {
        setVoicePanelOpen(false);
      }
      return next;
    });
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
        bearing: headingRef.current,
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
        pitchAlignment: 'map',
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

  // Troca tema Claro Laranja (Dia) <-> Escuro Laranja (Noite) mantendo rotas e 3D
  useEffect(() => {
    const map = mapRef.current;
    if (!map || lastStyleThemeRef.current === theme) return;
    lastStyleThemeRef.current = theme;
    map.setStyle(buildBtmMapStyle(theme));
  }, [theme]);

  // Alterna inclinação 3D / 2D
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({
      pitch: is3D ? 58 : 0,
      duration: 450,
    });
  }, [is3D]);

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

  useEffect(() => {
    if (!pedido || !customerPos) {
      setActiveRouteCoords([]);
      setNextRouteCoords([]);
      setActiveRouteSteps([]);
      return;
    }

    let cancelled = false;

    const loadRoutes = async () => {
      if (goingToStore && storePos) {
        const [legStore, legCustomer] = await Promise.all([
          fetchOrLoadCachedRoute({
            cacheKey: `pedido_${pedido.id}_to_store`,
            origin: driverPos,
            destination: storePos,
            isOnline,
          }),
          fetchOrLoadCachedRoute({
            cacheKey: `pedido_${pedido.id}_store_to_customer`,
            origin: storePos,
            destination: customerPos,
            isOnline,
          }),
        ]);
        if (cancelled) return;
        setActiveRouteCoords(legStore.coordinates);
        setNextRouteCoords(legCustomer.coordinates);
        setActiveRouteSteps(legStore.steps);
        setRouteMetrics({
          toStoreKm: legStore.distanceKm,
          toCustomerKm: legCustomer.distanceKm,
          etaMin: legStore.durationMin,
          source: legStore.source,
        });
      } else {
        const legCustomer = await fetchOrLoadCachedRoute({
          cacheKey: `pedido_${pedido.id}_to_customer`,
          origin: driverPos,
          destination: customerPos,
          isOnline,
        });
        if (cancelled) return;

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
    goingToStore,
    driverKey,
    storeKey,
    customerKey,
    isOnline,
    multiStopSignature,
  ]);

  // Sincroniza geometria das rotas nas camadas MapLibre
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    ensureRouteLayers(map, theme, activeRouteCoords, nextRouteCoords);
  }, [mapReady, activeRouteCoords, nextRouteCoords, theme]);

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
  }, [routeMetrics.toCustomerKm, goingToStore, storePos, driverPos, customerPos]);

  const activeDistKm =
    goingToStore && distAteLojaKm !== null
      ? distAteLojaKm
      : distAteClienteKm ?? 0;

  const activeEtaMin =
    routeMetrics.etaMin ?? Math.max(1, Math.round(activeDistKm * 2.8));

  // Próxima manobra curva a curva (estilo GPS 99 / Waze)
  const nextManeuver = useMemo(() => {
    if (!pedido || activeRouteSteps.length === 0) return null;
    // Procura a próxima manobra relevante além do ponto inicial de partida
    const upcoming =
      activeRouteSteps.find((step, idx) => {
        if (idx === 0 && step.maneuverType === 'depart' && activeRouteSteps.length > 1) {
          return false;
        }
        const distMeters =
          haversineKm(driverPos.lat, driverPos.lng, step.location[1], step.location[0]) *
          1000;
        return distMeters > 18 || step.maneuverType === 'arrive';
      }) ?? activeRouteSteps[activeRouteSteps.length - 1];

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
  }, [pedido, activeRouteSteps, driverPos.lat, driverPos.lng]);

  const currentBatchStopNumber = useMemo(() => {
    if (!pedido || batchStops.length <= 1) return 1;
    const found = batchStops.find((s) => s.pedido.id === pedido.id);
    return found?.stopNumber ?? 1;
  }, [pedido, batchStops]);

  const isZeComeiaVoice = voiceConfig.driverPersona === 'ze_comeia';
  const isHeManVoice = voiceConfig.driverPersona === 'he_man';
  const isCharacterVoice = isZeComeiaVoice || isHeManVoice;

  // Pacote de Voz do GPS (Padrão, Zé Comeia ou He-Man): anuncia início da rota e troca de parada
  useEffect(() => {
    if (!voiceConfig.enabled || !pedido) return;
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

      if (isZeComeiaVoice) {
        speakZeComeiaGpsEvent('route_start', {
          dedupeKey: `ze_start:${routeKey}`,
          chime: 'turn',
        });
      } else if (isHeManVoice) {
        speakHeManGpsEvent('route_start', {
          dedupeKey: `heman_start:${routeKey}`,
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
    isHeManVoice,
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
  ]);

  // Zé Comeia / He-Man: detecta parado no sinal ou trânsito parado durante a rota ativa
  useEffect(() => {
    if (!voiceConfig.enabled || !isCharacterVoice || !pedido) {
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
    isCharacterVoice,
    pedido?.id,
    driverPos.lat,
    driverPos.lng,
    driverSpeed,
  ]);

  useEffect(() => {
    if (!voiceConfig.enabled || !isCharacterVoice || !pedido) return;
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
          if (isZeComeiaVoice) {
            speakZeComeiaGpsEvent('stopped_traffic_light', {
              dedupeKey: `ze_stop:${pedido.id}:${Math.floor(now / 60000)}`,
              chime: 'none',
            });
          } else if (isHeManVoice) {
            speakHeManGpsEvent('stopped_traffic_light', {
              dedupeKey: `heman_stop:${pedido.id}:${Math.floor(now / 60000)}`,
              chime: 'none',
            });
          }
        }
      } else {
        stoppedSinceRef.current = null;
      }
    }, 2000);
    return () => window.clearInterval(timer);
  }, [
    voiceConfig.enabled,
    isCharacterVoice,
    isZeComeiaVoice,
    isHeManVoice,
    pedido?.id,
    activeDistKm,
    driverSpeed,
  ]);

  useEffect(() => {
    if (!voiceConfig.enabled || !pedido) return;
    const targetDistMeters = activeDistKm * 1000;
    const legPrefix = `${pedido.id}:${goingToStore ? 'store' : 'customer'}`;
    const arrivalKey = `${pedido.id}:${goingToStore ? 'arr_store' : 'arr_customer'}`;
    const currentSpeedKmh =
      typeof driverSpeed === 'number' && Number.isFinite(driverSpeed) && driverSpeed > 0.3
        ? driverSpeed * 3.6
        : 0;

    if (Number.isFinite(targetDistMeters) && targetDistMeters > 0) {
      if (targetDistMeters < minTargetDistOnLegRef.current) {
        minTargetDistOnLegRef.current = targetDistMeters;
      }
    }

    // 1. Chegou ao destino
    if (
      Number.isFinite(targetDistMeters) &&
      targetDistMeters > 0 &&
      targetDistMeters <= 55 &&
      lastVoiceArrivalKeyRef.current !== arrivalKey
    ) {
      lastVoiceArrivalKeyRef.current = arrivalKey;
      if (isZeComeiaVoice) {
        speakZeComeiaGpsEvent('arrived_destination', {
          dedupeKey: `ze_${arrivalKey}`,
          chime: 'arrive',
          ignoreCooldown: true,
        });
      } else if (isHeManVoice) {
        speakHeManGpsEvent('arrived_destination', {
          dedupeKey: `heman_${arrivalKey}`,
          chime: 'arrive',
          ignoreCooldown: true,
        });
      } else {
        const phrase = buildNavigationVoicePhrase({
          event: goingToStore ? 'arrive_store' : 'arrive_customer',
          targetName: goingToStore
            ? loja?.nome
            : canDriverSeeCustomerName(pedido)
            ? pedido.clienteNome
            : '',
        });
        speakFemaleGpsInstruction(phrase, {
          dedupeKey: arrivalKey,
          chime: 'arrive',
        });
      }
      return;
    }

    // 2. Zé Comeia / He-Man: Errou o caminho
    if (isCharacterVoice && Number.isFinite(targetDistMeters) && targetDistMeters > 70) {
      const now = Date.now();
      let minDistToRouteMeters = Infinity;
      if (activeRouteCoords.length >= 2) {
        for (let i = 0; i < activeRouteCoords.length; i += 1) {
          const [rLng, rLat] = activeRouteCoords[i];
          const d = haversineKm(driverPos.lat, driverPos.lng, rLat, rLng) * 1000;
          if (d < minDistToRouteMeters) minDistToRouteMeters = d;
        }
      }
      const passedDestination =
        minTargetDistOnLegRef.current < 180 &&
        targetDistMeters > minTargetDistOnLegRef.current + 90;
      const offRoute =
        activeRouteCoords.length >= 2 &&
        minDistToRouteMeters > 75 &&
        hadMovedOnLegRef.current;

      if ((passedDestination || offRoute) && now - lastWrongWayAtRef.current >= 45000) {
        lastWrongWayAtRef.current = now;
        if (isZeComeiaVoice) {
          speakZeComeiaGpsEvent('wrong_way', {
            dedupeKey: `ze_wrong:${legPrefix}:${Math.floor(now / 45000)}`,
            chime: 'turn',
          });
        } else if (isHeManVoice) {
          speakHeManGpsEvent('wrong_way', {
            dedupeKey: `heman_wrong:${legPrefix}:${Math.floor(now / 45000)}`,
            chime: 'turn',
          });
        }
        return;
      }
    }

    // 3. Zé Comeia / He-Man: Falta 200 metros
    if (
      isCharacterVoice &&
      Number.isFinite(targetDistMeters) &&
      targetDistMeters <= 230 &&
      targetDistMeters > 70 &&
      lastVoice200mKeyRef.current !== legPrefix
    ) {
      lastVoice200mKeyRef.current = legPrefix;
      if (isZeComeiaVoice) {
        speakZeComeiaGpsEvent('distance_200m', {
          dedupeKey: `ze_200m:${legPrefix}`,
          chime: 'turn',
        });
      } else if (isHeManVoice) {
        speakHeManGpsEvent('distance_200m', {
          dedupeKey: `heman_200m:${legPrefix}`,
          chime: 'turn',
        });
      }
      return;
    }

    // 4. He-Man: Alertas de clima e via (chuva, escola, quebra-mola, buraco, radar)
    if (isHeManVoice && Date.now() - routeStartedAtRef.current >= 9000) {
      const roadContext = `${nextManeuver?.step.roadName || ''} ${
        nextManeuver?.step.instruction || ''
      } ${goingToStore ? loja?.endereco || '' : pedido.enderecoEntrega || ''}`.toLowerCase();
      const weatherContext = `${
        pedido.climaRegistro?.openMeteoResumo || ''
      }`.toLowerCase();
      const isRaining =
        Boolean(pedido.climaRegistro?.openMeteoChuvaForte) ||
        /chuv|tempestad|garoa|temporal/.test(weatherContext) ||
        pedido.climaRegistro?.entregadorClima === 'MAU_TEMPO' ||
        pedido.climaRegistro?.lojaClima === 'MAU_TEMPO' ||
        entregador.climaDeclarado === 'MAU_TEMPO' ||
        loja?.climaDeclarado === 'MAU_TEMPO';

      if (isRaining && lastRainKeyRef.current !== legPrefix) {
        lastRainKeyRef.current = legPrefix;
        speakHeManGpsEvent('rain', {
          dedupeKey: `heman_rain:${legPrefix}`,
          chime: 'none',
        });
        return;
      }

      if (
        /escola|col[eé]gio|creche|universidade|faculdade|ensino/.test(roadContext) &&
        lastSchoolKeyRef.current !== legPrefix
      ) {
        lastSchoolKeyRef.current = legPrefix;
        speakHeManGpsEvent('school_zone', {
          dedupeKey: `heman_school:${legPrefix}`,
          chime: 'turn',
        });
        return;
      }

      if (
        /quebra[- ]?mola|lombada|redutor/.test(roadContext) &&
        lastSpeedBumpKeyRef.current !== legPrefix
      ) {
        lastSpeedBumpKeyRef.current = legPrefix;
        speakHeManGpsEvent('speed_bump', {
          dedupeKey: `heman_bump:${legPrefix}`,
          chime: 'turn',
        });
        return;
      }

      if (
        (pedido.climaRegistro?.clienteTipoEndereco === 'ESTRADA_DE_CHAO' ||
          Boolean(pedido.climaRegistro?.incidenteBarro) ||
          /buraco|barro|estrada ruim|terra|cal[cç]amento/.test(
            `${roadContext} ${weatherContext}`
          )) &&
        lastPotholeKeyRef.current !== legPrefix
      ) {
        lastPotholeKeyRef.current = legPrefix;
        speakHeManGpsEvent('pothole', {
          dedupeKey: `heman_pothole:${legPrefix}`,
          chime: 'turn',
        });
        return;
      }

      const now = Date.now();
      const nearRadarOrFast =
        /radar|fiscaliza|rodovia|\bbr-\d|\bes-\d/.test(roadContext) ||
        currentSpeedKmh >= 58;
      if (nearRadarOrFast && now - lastRadarAtRef.current >= 90000) {
        lastRadarAtRef.current = now;
        speakHeManGpsEvent('speed_camera', {
          dedupeKey: `heman_radar:${legPrefix}:${Math.floor(now / 90000)}`,
          chime: 'turn',
        });
        return;
      }
    }

    // 5. Zé Comeia: Rota longa (>= 2 km) após frase inicial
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

    // 6. Manobras curva a curva (esquerda, direita, siga em frente)
    if (!nextManeuver) return;
    const mDist = nextManeuver.distanceMeters;
    const stepSig = `${pedido.id}:${nextManeuver.step.maneuverType}:${nextManeuver.step.modifier}:${nextManeuver.step.roadName}`;
    if (mDist <= 85 && mDist >= 15) {
      if (isZeComeiaVoice) {
        const zeEvent = getZeComeiaManeuverEvent(
          nextManeuver.step.maneuverType,
          nextManeuver.step.modifier,
          nextManeuver.step.instruction
        );
        speakZeComeiaGpsEvent(zeEvent, {
          dedupeKey: `ze_now:${stepSig}`,
          chime: 'turn',
        });
      } else if (isHeManVoice) {
        const heEvent = getZeComeiaManeuverEvent(
          nextManeuver.step.maneuverType,
          nextManeuver.step.modifier,
          nextManeuver.step.instruction
        );
        speakHeManGpsEvent(heEvent, {
          dedupeKey: `heman_now:${stepSig}`,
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
    } else if (mDist <= 320 && mDist >= 160) {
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
      } else if (isHeManVoice) {
        const heEvent = getZeComeiaManeuverEvent(
          nextManeuver.step.maneuverType,
          nextManeuver.step.modifier,
          nextManeuver.step.instruction
        );
        speakHeManGpsEvent(heEvent, {
          dedupeKey: `heman_adv:${stepSig}`,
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
    isCharacterVoice,
    isZeComeiaVoice,
    isHeManVoice,
    pedido?.id,
    pedido?.clienteNome,
    pedido?.enderecoEntrega,
    pedido?.climaRegistro,
    goingToStore,
    loja?.nome,
    loja?.endereco,
    loja?.climaDeclarado,
    entregador.climaDeclarado,
    activeDistKm,
    activeRouteCoords,
    driverPos.lat,
    driverPos.lng,
    driverSpeed,
    nextManeuver,
  ]);

  const handleToggleVoiceEnabled = () => {
    const nextEnabled = !voiceConfig.enabled;
    const updated = saveGpsVoiceConfig({ enabled: nextEnabled });
    setVoiceConfig(updated);
    if (nextEnabled) {
      if (updated.driverPersona === 'ze_comeia') {
        speakZeComeiaGpsEvent('route_start', {
          force: true,
          chime: 'turn',
        });
      } else if (updated.driverPersona === 'he_man') {
        speakHeManGpsEvent('route_start', {
          force: true,
          chime: 'turn',
        });
      } else {
        speakFemaleGpsInstruction('Voz feminina do GPS ativada.', {
          force: true,
          chime: 'turn',
        });
      }
    } else {
      stopGpsVoiceSpeech();
    }
  };

  const handleSelectVoicePersona = (persona: DriverGpsVoicePersona) => {
    const updated = setDriverGpsVoicePersona(persona);
    setVoiceConfig(updated);
    speakDriverVoiceSample(persona, updated.style);
  };

  const handleSelectVoiceStyle = (style: GpsFemaleVoiceStyle) => {
    const updated = saveGpsVoiceConfig({
      enabled: true,
      driverPersona: 'padrao',
      style,
      packInstalled: true,
      installedAt: new Date().toISOString(),
    });
    setVoiceConfig(updated);
    speakFemaleVoiceSample(style);
  };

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

  const wrapperClass = isFullscreen
    ? 'fixed inset-0 z-[80] flex flex-col bg-[#15131B]'
    : 'rounded-2xl overflow-hidden border-2 border-[#FF6A00]/45 bg-white shadow-sm';

  return (
    <div className={wrapperClass}>
      {isFullscreen && !isOnline && (
        <div
          role="status"
          aria-live="polite"
          className="w-full bg-red-600 text-white px-3.5 py-2 flex items-center justify-center gap-2 text-center shrink-0 border-b border-red-700/60"
        >
          <WifiOff className="w-4 h-4 text-white shrink-0" />
          <p className="text-xs font-extrabold leading-snug tracking-tight">
            Você está sem internet. Conclua a entrega e volte para área com
            cobertura.
          </p>
        </div>
      )}
      {/* Barra superior estilo GPS 99 */}
      {!cleanMapMode && (
        <div
          className={`px-3 py-2.5 flex items-center justify-between gap-2 shrink-0 ${
            isDarkTheme
              ? 'bg-[#1D1924] text-white border-b border-[#FF6A00]/35'
              : 'bg-gradient-to-r from-[#FF6A00] to-[#E85900] text-white'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <div className="w-8 h-8 rounded-xl bg-white/18 flex items-center justify-center shrink-0">
              <Navigation className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <p className="text-xs sm:text-sm font-black truncate leading-tight">
                  {destinoTitulo}
                </p>
                {pedido && (
                  <span className="font-mono-num text-[11px] font-black bg-white text-[#FF6A00] px-1.5 py-0.5 rounded-md shrink-0">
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
                className="h-8 px-2.5 rounded-lg bg-white text-[#FF6A00] hover:bg-[#FFF3E8] text-[11px] font-black inline-flex items-center gap-1 shadow-xs cursor-pointer"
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
              className="h-8 px-2.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  Fechar
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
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
        className={`relative w-full overflow-hidden ${
          isFullscreen ? 'flex-1' : 'h-[340px] sm:h-[400px]'
        } ${isDarkTheme ? 'bg-[#15131B]' : 'bg-[#FFF8F2]'}`}
      >
        <div
          ref={containerRef}
          className="w-full h-full"
          style={{ touchAction: 'none' }}
        />

        {/* Banner de Navegação GPS Curva a Curva (estilo 99 / Waze) */}
        {!cleanMapMode &&
          (nextManeuver ? (
            <div className="absolute top-3 left-3 right-16 z-20 pointer-events-none">
              <div className="bg-[#1A1622]/95 border-2 border-[#FF6A00] text-white rounded-2xl px-3 py-2 shadow-xl backdrop-blur-xs flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#FF6A00] flex items-center justify-center shrink-0 shadow-md">
                  {renderManeuverIcon(
                    nextManeuver.step.maneuverType,
                    nextManeuver.step.modifier
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono-num text-sm font-black text-[#FF9447] shrink-0">
                      {nextManeuver.distanceLabel}
                    </span>
                    <span className="text-[10px] font-bold text-white/70 truncate">
                      {goingToStore ? 'até a loja' : 'até o cliente'}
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
                  className="mt-1.5 pointer-events-auto bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-black px-2.5 py-1 rounded-lg shadow-lg inline-flex items-center gap-1 cursor-pointer"
                >
                  <AlertTriangle className="w-3 h-3 shrink-0" />
                  <span>Mapa desatualizado, atualizar</span>
                </button>
              )}
            </div>
          ) : hasOutdatedMapPack && onOpenOfflineMaps ? (
            <div className="absolute top-3 left-3 right-16 z-20 pointer-events-auto">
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
            <div className="absolute top-3 left-3 right-16 z-20 flex flex-wrap items-center gap-1.5 pointer-events-none">
              <span
                className={`px-2.5 py-1 rounded-xl text-[10px] font-black shadow-md backdrop-blur-xs border ${
                  isDarkTheme
                    ? 'bg-[#1D1924]/90 text-[#FF9447] border-[#FF6A00]/40'
                    : 'bg-white/95 text-[#FF6A00] border-[#FFD6BA]'
                }`}
              >
                {is3D ? 'GPS 3D ATIVO' : 'GPS 2D'} ·{' '}
                {followMode ? 'Seguindo moto' : 'Mapa livre'}
              </span>
              {!isOnline && downloadedPacksCount > 0 && (
                <span className="px-2.5 py-1 rounded-xl text-[10px] font-black bg-emerald-600 text-white shadow-md">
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
              {/* Botão Voz Feminina do GPS (liga/desliga + seletor de pacote offline) */}
              <button
                type="button"
                onClick={() => setVoicePanelOpen((prev) => !prev)}
                title="Pacote de voz feminina do GPS (PT-BR offline)"
                aria-label="Configurar voz feminina do GPS"
                className={`w-11 h-11 rounded-xl shadow-lg border flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 ${
                  voiceConfig.enabled
                    ? 'bg-[#FF6A00] border-white text-white'
                    : isDarkTheme
                    ? 'bg-[#241F2D] border-[#FF6A00]/50 text-neutral-300'
                    : 'bg-white border-[#FFD6BA] text-neutral-500'
                }`}
              >
                {voiceConfig.enabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
                <span className="text-[8px] font-black leading-none mt-0.5">
                  {voiceConfig.enabled ? 'VOZ' : 'MUDO'}
                </span>
              </button>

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

        {/* Barra flutuante inferior esquerda/direita: Velocímetro GPS + Baixar Cidades BR + Seguir Moto */}
        {!cleanMapMode && (
          <div className="absolute bottom-3 left-3 right-3 z-20 flex items-end justify-between gap-2 pointer-events-none">
            <div className="flex items-center gap-2 pointer-events-auto">
              {/* Velocímetro em tempo real (km/h) estilo GPS profissional */}
              <div
                className={`w-12 h-12 rounded-2xl shadow-lg border-2 flex flex-col items-center justify-center leading-none ${
                  isDarkTheme
                    ? 'bg-[#1D1924]/95 border-[#FF6A00] text-white'
                    : 'bg-white/95 border-[#FF6A00] text-neutral-900'
                }`}
              >
                <span className="font-mono-num text-base font-black leading-none">
                  {speedKmh}
                </span>
                <span className="text-[8px] font-black text-[#FF6A00] uppercase mt-0.5">
                  km/h
                </span>
              </div>

              {onOpenOfflineMaps && (
                <button
                  type="button"
                  onClick={onOpenOfflineMaps}
                  className={`h-10 px-3 rounded-xl shadow-lg border text-[11px] font-extrabold inline-flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all ${
                    isDarkTheme
                      ? 'bg-[#241F2D]/95 border-[#FF6A00]/50 text-[#FFB27A]'
                      : 'bg-white/95 border-[#FFD6BA] text-[#FF6A00]'
                  }`}
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>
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
              className={`pointer-events-auto h-10 px-3.5 rounded-xl shadow-lg text-xs font-black inline-flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all ${
                followMode
                  ? 'bg-[#FF6A00] text-white border-2 border-white'
                  : 'bg-neutral-950 text-white border-2 border-[#FF6A00]'
              }`}
            >
              <LocateFixed className="w-4 h-4 shrink-0" />
              <span>{followMode ? 'Seguindo' : 'Seguir moto'}</span>
            </button>
          </div>
        )}

        {/* Painel rápido de Voz do GPS (Padrão / Zé Comeia / He-Man — exclusivo do entregador) */}
        {!cleanMapMode && voicePanelOpen && (
          <div
            className={`absolute bottom-16 left-3 right-3 sm:left-auto sm:right-3 sm:w-80 z-30 rounded-2xl shadow-2xl border-2 p-3.5 space-y-3 ${
              isDarkTheme
                ? 'bg-[#1D1924] border-[#FF6A00] text-white'
                : 'bg-white border-[#FF6A00] text-neutral-900'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-black text-[#FF6A00] flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 shrink-0" />
                  Voz do GPS
                </p>
                <p
                  className={`text-[10px] font-semibold truncate ${
                    isDarkTheme ? 'text-neutral-300' : 'text-neutral-500'
                  }`}
                >
                  {isZeComeiaVoice
                    ? 'Zé Comeia ativo · Frases com fome na rota'
                    : isHeManVoice
                    ? 'He-Man ativo · Pelos poderes de Grayskull!'
                    : `${getActiveFemaleVoiceSummary().voiceName} · Padrão offline`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setVoicePanelOpen(false)}
                aria-label="Fechar painel de voz"
                className="w-8 h-8 rounded-lg bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Seletor principal: Voz do GPS: Padrão / Zé Comeia / He-Man */}
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => handleSelectVoicePersona('padrao')}
                className={`h-10 px-1.5 rounded-xl border text-[11px] font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  !isCharacterVoice
                    ? 'bg-[#FF6A00] border-[#FF6A00] text-white shadow-sm'
                    : isDarkTheme
                    ? 'bg-white/5 border-white/15 text-neutral-100 hover:bg-white/10'
                    : 'bg-[#FFF8F3] border-[#FFD6BA] text-neutral-900 hover:bg-[#FFEEE2]'
                }`}
              >
                <span>Padrão</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectVoicePersona('ze_comeia')}
                className={`h-10 px-1.5 rounded-xl border text-[11px] font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  isZeComeiaVoice
                    ? 'bg-[#FF6A00] border-[#FF6A00] text-white shadow-sm'
                    : isDarkTheme
                    ? 'bg-white/5 border-white/15 text-neutral-100 hover:bg-white/10'
                    : 'bg-[#FFF8F3] border-[#FFD6BA] text-neutral-900 hover:bg-[#FFEEE2]'
                }`}
              >
                <span>Zé Comeia</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectVoicePersona('he_man')}
                className={`h-10 px-1.5 rounded-xl border text-[11px] font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  isHeManVoice
                    ? 'bg-[#FF6A00] border-[#FF6A00] text-white shadow-sm'
                    : isDarkTheme
                    ? 'bg-white/5 border-white/15 text-neutral-100 hover:bg-white/10'
                    : 'bg-[#FFF8F3] border-[#FFD6BA] text-neutral-900 hover:bg-[#FFEEE2]'
                }`}
              >
                <span>He-Man</span>
              </button>
            </div>

            {isZeComeiaVoice ? (
              <div
                className={`rounded-xl px-3 py-2.5 border text-[11px] leading-snug ${
                  isDarkTheme
                    ? 'bg-white/5 border-[#FF6A00]/40 text-neutral-200'
                    : 'bg-[#FFF8F3] border-[#FFD6BA] text-neutral-700'
                }`}
              >
                <p className="font-black text-[#FF6A00] mb-0.5">
                  Modo Zé Comeia ativado
                </p>
                <p className="font-medium">
                  Avisos engraçados e com fome ao iniciar rota, virar, parar no sinal, faltar 200m, chegar e concluir a entrega.
                </p>
              </div>
            ) : isHeManVoice ? (
              <div
                className={`rounded-xl px-3 py-2.5 border text-[11px] leading-snug space-y-2 ${
                  isDarkTheme
                    ? 'bg-white/5 border-[#FF6A00]/40 text-neutral-200'
                    : 'bg-[#FFF8F3] border-[#FFD6BA] text-neutral-700'
                }`}
              >
                <div>
                  <p className="font-black text-[#FF6A00] mb-0.5">
                    Modo He-Man ativado
                  </p>
                  <p className="font-medium">
                    Voz de guerreiro em curvas, trânsito parado, buraco, quebra-mola, chuva, radar, escola, 200m, chegada e entrega concluída.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1">
                  {(
                    [
                      ['pothole', 'Buraco'],
                      ['speed_bump', 'Quebra-mola'],
                      ['rain', 'Chuva'],
                      ['speed_camera', 'Radar'],
                      ['school_zone', 'Escola'],
                    ] as const
                  ).map(([ev, label]) => (
                    <button
                      key={ev}
                      type="button"
                      onClick={() =>
                        speakHeManGpsEvent(ev, { force: true, chime: 'turn' })
                      }
                      className={`px-2 py-1 rounded-lg text-[10px] font-extrabold border cursor-pointer transition-all active:scale-95 ${
                        isDarkTheme
                          ? 'bg-white/10 border-white/15 text-orange-200 hover:bg-white/15'
                          : 'bg-white border-[#FFD6BA] text-[#CC5200] hover:bg-[#FFF0E6]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-1.5">
                {(Object.keys(GPS_FEMALE_VOICE_PROFILES) as GpsFemaleVoiceStyle[]).map(
                  (styleKey) => {
                    const prof = GPS_FEMALE_VOICE_PROFILES[styleKey];
                    const selected = voiceConfig.style === styleKey;
                    return (
                      <button
                        key={styleKey}
                        type="button"
                        onClick={() => handleSelectVoiceStyle(styleKey)}
                        className={`w-full text-left rounded-xl px-3 py-2 border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          selected
                            ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                            : isDarkTheme
                            ? 'bg-white/5 border-white/10 text-neutral-100 hover:bg-white/10'
                            : 'bg-[#FFF8F3] border-[#FFD6BA] text-neutral-900 hover:bg-[#FFEEE2]'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-black leading-tight truncate">
                            {prof.name}
                          </p>
                          <p
                            className={`text-[10px] font-medium truncate ${
                              selected
                                ? 'text-white/90'
                                : isDarkTheme
                                ? 'text-neutral-300'
                                : 'text-neutral-600'
                            }`}
                          >
                            {prof.subtitle}
                          </p>
                        </div>
                        {selected && (
                          <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                        )}
                      </button>
                    );
                  }
                )}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 pt-0.5">
              <button
                type="button"
                onClick={() =>
                  speakDriverVoiceSample(
                    voiceConfig.driverPersona,
                    voiceConfig.style
                  )
                }
                className="h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-black cursor-pointer"
              >
                Testar voz
              </button>
              <button
                type="button"
                onClick={handleToggleVoiceEnabled}
                className={`h-10 rounded-xl text-xs font-black cursor-pointer border ${
                  voiceConfig.enabled
                    ? isDarkTheme
                      ? 'bg-white/10 border-white/20 text-white'
                      : 'bg-neutral-100 border-neutral-200 text-neutral-800'
                    : 'bg-emerald-600 border-emerald-600 text-white'
                }`}
              >
                {voiceConfig.enabled ? 'Silenciar GPS' : 'Ativar Voz'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Rodapé resumido em tela cheia para sair rapidamente sem perder a corrida */}
      {isFullscreen && !cleanMapMode && (
        <div
          className={`px-4 py-3 flex items-center justify-between gap-3 shrink-0 border-t ${
            isDarkTheme
              ? 'bg-[#1D1924] border-[#FF6A00]/30 text-white'
              : 'bg-white border-[#FFD6BA] text-neutral-900'
          }`}
        >
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-[#FF6A00] uppercase">
              {pedido
                ? goingToStore
                  ? `1º passo · Retirar Pedido #${pedido.id} na loja`
                  : `Entregar Pedido #${pedido.id} ao cliente`
                : 'Navegação 3D BTMFood'}
            </p>
            <p className="text-xs font-extrabold truncate">
              {pedido
                ? goingToStore && distAteLojaKm !== null
                  ? `Loja: ${distAteLojaKm.toFixed(2)} km · Cliente: ${(
                      distAteClienteKm ?? 0
                    ).toFixed(2)} km`
                  : `Restam ${activeDistKm.toFixed(2)} km (~${activeEtaMin} min)`
                : 'Gire com dois dedos, dê zoom ou toque em Seguir moto'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFullscreen(false)}
            className="h-10 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-black inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
            Voltar ao pedido
          </button>
        </div>
      )}
    </div>
  );
};
