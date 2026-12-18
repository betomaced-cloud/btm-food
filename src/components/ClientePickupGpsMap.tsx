import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  ArrowUp,
  Box,
  CheckCircle2,
  Compass,
  CornerUpLeft,
  CornerUpRight,
  Flag,
  LocateFixed,
  MapPin,
  Maximize2,
  Minimize2,
  Minus,
  Moon,
  Navigation,
  Plus,
  RotateCcw,
  Store,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ALEGRE_ES_CENTER,
  type Loja,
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
import {
  buildNavigationVoicePhrase,
  preloadFemaleGpsVoices,
  speakFemaleGpsInstruction,
  stopGpsVoiceSpeech,
} from '../lib/gps-voice-navigation.ts';

export interface ClientePickupGpsMapProps {
  pedido: Pedido;
  loja?: Loja | null;
  clienteLat?: number | null;
  clienteLng?: number | null;
}

const ROUTE_SOURCE_ID = 'btm-pickup-route-active';
const SVG_NS = 'http://www.w3.org/2000/svg';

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

/**
 * Marcador de setinha laranja direcional (exclusivo para o GPS do Cliente indo até a loja).
 * Construído com DOM SVG seguro (zero innerHTML).
 */
function createCustomerArrowMarkerElement(gradientSuffix: string): HTMLDivElement {
  const el = document.createElement('div');
  el.className = 'btm-customer-arrow-marker';
  el.style.width = '56px';
  el.style.height = '64px';
  el.style.display = 'flex';
  el.style.alignItems = 'center';
  el.style.justifyContent = 'center';
  el.style.pointerEvents = 'none';

  const svg = svgNode('svg', {
    width: '56',
    height: '64',
    viewBox: '0 0 56 64',
    fill: 'none',
  });
  svg.style.filter = 'drop-shadow(0 5px 10px rgba(0,0,0,0.36))';

  const beamId = `btmPickupBeam_${gradientSuffix}`;
  const arrowGradId = `btmPickupArrowGrad_${gradientSuffix}`;

  const defs = svgNode('defs', {});
  const beamGrad = svgNode('linearGradient', {
    id: beamId,
    x1: '28',
    y1: '2',
    x2: '28',
    y2: '24',
    gradientUnits: 'userSpaceOnUse',
  });
  beamGrad.appendChild(
    svgNode('stop', { offset: '0%', 'stop-color': '#FF9E44', 'stop-opacity': '0' })
  );
  beamGrad.appendChild(
    svgNode('stop', { offset: '100%', 'stop-color': '#FF6A00', 'stop-opacity': '0.52' })
  );
  defs.appendChild(beamGrad);

  const arrowGrad = svgNode('linearGradient', {
    id: arrowGradId,
    x1: '28',
    y1: '17',
    x2: '28',
    y2: '47',
    gradientUnits: 'userSpaceOnUse',
  });
  arrowGrad.appendChild(svgNode('stop', { offset: '0%', 'stop-color': '#FF7E1A' }));
  arrowGrad.appendChild(svgNode('stop', { offset: '100%', 'stop-color': '#E64D00' }));
  defs.appendChild(arrowGrad);
  svg.appendChild(defs);

  // Feixe frontal direcional apontando para o destino
  svg.appendChild(
    svgNode('path', {
      d: 'M28 2 L12 24 L44 24 Z',
      fill: `url(#${beamId})`,
    })
  );

  // Halo suave ao redor da setinha
  svg.appendChild(
    svgNode('circle', {
      cx: '28',
      cy: '35',
      r: '21',
      fill: '#FF6A00',
      'fill-opacity': '0.16',
      stroke: '#FF6A00',
      'stroke-opacity': '0.45',
      'stroke-width': '1.5',
    })
  );

  // Base circular branca de alto contraste (legível tanto no tema claro quanto escuro)
  svg.appendChild(
    svgNode('circle', {
      cx: '28',
      cy: '35',
      r: '15.5',
      fill: '#FFFFFF',
      stroke: '#FF6A00',
      'stroke-width': '2.4',
    })
  );

  // Setinha direcional laranja BTM Food (chevron afiado de navegação GPS)
  svg.appendChild(
    svgNode('path', {
      d: 'M28 21.5 L37.8 43.2 C38.2 44.1 37.2 45 36.3 44.5 L28 40.2 L19.7 44.5 C18.8 45 17.8 44.1 18.2 43.2 L28 21.5 Z',
      fill: `url(#${arrowGradId})`,
      stroke: '#FFFFFF',
      'stroke-width': '1.2',
      'stroke-linejoin': 'round',
    })
  );

  // Detalhe luminoso sutil no eixo esquerdo da seta para efeito 3D profissional
  svg.appendChild(
    svgNode('path', {
      d: 'M28 23.2 L28 39.2 L20.4 43.1 Z',
      fill: '#FFFFFF',
      'fill-opacity': '0.24',
    })
  );

  el.appendChild(svg);
  return el;
}

function createStorePinMarkerElement(label: string): HTMLDivElement {
  const el = document.createElement('div');
  el.style.display = 'flex';
  el.style.flexDirection = 'column';
  el.style.alignItems = 'center';
  el.style.pointerEvents = 'none';
  el.style.transform = 'translateY(-14px)';

  const badge = document.createElement('span');
  badge.textContent = label || 'Loja';
  badge.style.maxWidth = '156px';
  badge.style.overflow = 'hidden';
  badge.style.textOverflow = 'ellipsis';
  badge.style.whiteSpace = 'nowrap';
  badge.style.fontSize = '10px';
  badge.style.fontWeight = '800';
  badge.style.padding = '3px 8px';
  badge.style.borderRadius = '8px';
  badge.style.marginBottom = '4px';
  badge.style.boxShadow = '0 3px 10px rgba(0,0,0,0.28)';
  badge.style.background = '#FFFFFF';
  badge.style.color = '#D94D00';
  badge.style.border = '1.5px solid #FF6A00';

  const pin = document.createElement('div');
  pin.style.width = '32px';
  pin.style.height = '32px';
  pin.style.borderRadius = '10px';
  pin.style.display = 'flex';
  pin.style.alignItems = 'center';
  pin.style.justifyContent = 'center';
  pin.style.boxShadow = '0 4px 12px rgba(0,0,0,0.34)';
  pin.style.border = '2.5px solid #FFFFFF';
  pin.style.background = '#FF6A00';

  const icon = svgNode('svg', {
    width: '16',
    height: '16',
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

  const tip = document.createElement('div');
  tip.style.width = '0';
  tip.style.height = '0';
  tip.style.borderLeft = '6px solid transparent';
  tip.style.borderRight = '6px solid transparent';
  tip.style.borderTop = '8px solid #FF6A00';
  tip.style.marginTop = '-1px';

  el.appendChild(badge);
  el.appendChild(pin);
  el.appendChild(tip);
  return el;
}

function ensurePickupRouteLayers(
  map: maplibregl.Map,
  theme: DriverMapTheme,
  coords: [number, number][]
): void {
  if (!map.isStyleLoaded()) return;

  const isDark = theme === 'dark';
  const data = {
    type: 'FeatureCollection' as const,
    features:
      coords.length >= 2
        ? [
            {
              type: 'Feature' as const,
              properties: {},
              geometry: {
                type: 'LineString' as const,
                coordinates: coords,
              },
            },
          ]
        : [],
  };

  const existing = map.getSource(ROUTE_SOURCE_ID) as
    | maplibregl.GeoJSONSource
    | undefined;
  if (existing) {
    existing.setData(data);
  } else {
    map.addSource(ROUTE_SOURCE_ID, {
      type: 'geojson',
      data,
    });
  }

  const beforeBuildingsId = map.getLayer('buildings-3d')
    ? 'buildings-3d'
    : undefined;

  if (!map.getLayer('btm-pickup-route-shadow')) {
    map.addLayer(
      {
        id: 'btm-pickup-route-shadow',
        type: 'line',
        source: ROUTE_SOURCE_ID,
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

  if (!map.getLayer('btm-pickup-route-casing')) {
    map.addLayer(
      {
        id: 'btm-pickup-route-casing',
        type: 'line',
        source: ROUTE_SOURCE_ID,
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

  if (!map.getLayer('btm-pickup-route-core')) {
    map.addLayer(
      {
        id: 'btm-pickup-route-core',
        type: 'line',
        source: ROUTE_SOURCE_ID,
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

  if (!map.getLayer('btm-pickup-route-xray')) {
    map.addLayer({
      id: 'btm-pickup-route-xray',
      type: 'line',
      source: ROUTE_SOURCE_ID,
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: {
        'line-color': '#FF5500',
        'line-width': ['interpolate', ['linear'], ['zoom'], 12, 4, 17, 6.5],
        'line-opacity': 0.38,
      },
    });
  }
}

export const ClientePickupGpsMap: React.FC<ClientePickupGpsMapProps> = ({
  pedido,
  loja,
  clienteLat = null,
  clienteLng = null,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [theme, setTheme] = useState<DriverMapTheme>(() =>
    getSavedDriverMapTheme()
  );
  const [is3D, setIs3D] = useState(true);
  const [followMode, setFollowMode] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [headingDeg, setHeadingDeg] = useState<number>(0);
  const [liveGpsPos, setLiveGpsPos] = useState<{
    lat: number;
    lng: number;
    heading: number | null;
    speed: number | null;
  } | null>(null);
  const [gpsStatus, setGpsStatus] = useState<'tracking' | 'fallback' | 'denied'>(
    'fallback'
  );
  const [gpsRetryTick, setGpsRetryTick] = useState(0);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine
  );
  const [routeCoords, setRouteCoords] = useState<[number, number][]>([]);
  const [routeSteps, setRouteSteps] = useState<RouteNavigationStep[]>([]);
  const [routeMetrics, setRouteMetrics] = useState<{
    distanceKm: number | null;
    etaMin: number | null;
  }>({ distanceKm: null, etaMin: null });
  const [mapReady, setMapReady] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const arrowMarkerRef = useRef<maplibregl.Marker | null>(null);
  const storeMarkerRef = useRef<maplibregl.Marker | null>(null);
  const prevPosRef = useRef<{ lat: number; lng: number } | null>(null);
  const headingRef = useRef<number>(0);
  const followModeRef = useRef<boolean>(true);
  const is3DRef = useRef<boolean>(true);
  const themeRef = useRef<DriverMapTheme>(theme);
  const routeCoordsRef = useRef<[number, number][]>([]);
  const lastStyleThemeRef = useRef<DriverMapTheme>(theme);
  const lastVoiceArrivalRef = useRef<boolean>(false);

  useEffect(() => {
    preloadFemaleGpsVoices();
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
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
    routeCoordsRef.current = routeCoords;
  }, [routeCoords]);

  // Acompanha o GPS real do celular do cliente enquanto vai até a loja
  useEffect(() => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsStatus('fallback');
      return;
    }

    let cancelled = false;
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        if (cancelled) return;
        const { latitude, longitude, heading, speed } = pos.coords;
        if (!isValidNonZeroCoords(latitude, longitude)) return;
        setLiveGpsPos({
          lat: latitude,
          lng: longitude,
          heading:
            typeof heading === 'number' && Number.isFinite(heading)
              ? heading
              : null,
          speed:
            typeof speed === 'number' && Number.isFinite(speed) ? speed : null,
        });
        setGpsStatus('tracking');
      },
      (err) => {
        if (cancelled) return;
        if (err.code === 1) {
          setGpsStatus('denied');
        } else {
          setGpsStatus('fallback');
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 3000,
        timeout: 12000,
      }
    );

    return () => {
      cancelled = true;
      try {
        navigator.geolocation.clearWatch(watchId);
      } catch {
        // ignora erro de cleanup de geolocalização
      }
    };
  }, [gpsRetryTick]);

  const storePos = useMemo(() => {
    if (loja && isValidNonZeroCoords(loja.lat, loja.lng)) {
      return { lat: Number(loja.lat), lng: Number(loja.lng) };
    }
    if (isValidNonZeroCoords(pedido.destinoLat, pedido.destinoLng)) {
      return { lat: Number(pedido.destinoLat), lng: Number(pedido.destinoLng) };
    }
    return ALEGRE_ES_CENTER;
  }, [loja?.lat, loja?.lng, pedido.destinoLat, pedido.destinoLng]);

  const customerPos = useMemo(() => {
    if (liveGpsPos && isValidNonZeroCoords(liveGpsPos.lat, liveGpsPos.lng)) {
      return { lat: liveGpsPos.lat, lng: liveGpsPos.lng };
    }
    if (isValidNonZeroCoords(clienteLat, clienteLng)) {
      return { lat: Number(clienteLat), lng: Number(clienteLng) };
    }
    if (isValidNonZeroCoords(pedido.destinoLat, pedido.destinoLng)) {
      const distToStoreM =
        haversineKm(
          Number(pedido.destinoLat),
          Number(pedido.destinoLng),
          storePos.lat,
          storePos.lng
        ) * 1000;
      if (distToStoreM > 15) {
        return { lat: Number(pedido.destinoLat), lng: Number(pedido.destinoLng) };
      }
    }
    return storePos;
  }, [
    liveGpsPos,
    clienteLat,
    clienteLng,
    pedido.destinoLat,
    pedido.destinoLng,
    storePos,
  ]);

  // Calcula direção suave da setinha laranja: GPS heading, deslocamento real ou direção da loja
  useEffect(() => {
    let nextHeading: number | null = null;
    if (
      liveGpsPos &&
      typeof liveGpsPos.heading === 'number' &&
      Number.isFinite(liveGpsPos.heading) &&
      (liveGpsPos.speed === null || liveGpsPos.speed >= 0.4)
    ) {
      nextHeading = normalizeDeg(liveGpsPos.heading);
    } else if (prevPosRef.current) {
      const movedMeters =
        haversineKm(
          prevPosRef.current.lat,
          prevPosRef.current.lng,
          customerPos.lat,
          customerPos.lng
        ) * 1000;
      if (movedMeters >= 3) {
        nextHeading = computeBearingDeg(prevPosRef.current, customerPos);
      }
    } else {
      const distToStoreM =
        haversineKm(
          customerPos.lat,
          customerPos.lng,
          storePos.lat,
          storePos.lng
        ) * 1000;
      if (distToStoreM >= 8) {
        nextHeading = computeBearingDeg(customerPos, storePos);
      }
    }

    prevPosRef.current = customerPos;
    if (nextHeading !== null) {
      const smoothed = lerpAngleDeg(headingRef.current, nextHeading, 0.45);
      headingRef.current = smoothed;
      setHeadingDeg(smoothed);
    }
  }, [
    customerPos.lat,
    customerPos.lng,
    liveGpsPos?.heading,
    liveGpsPos?.speed,
    storePos.lat,
    storePos.lng,
  ]);

  // Bússola do celular quando parado (gira a setinha laranja junto com a direção real do cliente)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let lastCompassTs = 0;
    const handleOrientation = (ev: DeviceOrientationEvent) => {
      if (
        liveGpsPos &&
        typeof liveGpsPos.speed === 'number' &&
        liveGpsPos.speed > 1.8 &&
        typeof liveGpsPos.heading === 'number' &&
        Number.isFinite(liveGpsPos.heading)
      ) {
        return;
      }
      const now = Date.now();
      if (now - lastCompassTs < 150) return;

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

    window.addEventListener(
      'deviceorientationabsolute',
      handleOrientation as EventListener
    );
    window.addEventListener('deviceorientation', handleOrientation);
    return () => {
      window.removeEventListener(
        'deviceorientationabsolute',
        handleOrientation as EventListener
      );
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [liveGpsPos?.speed, liveGpsPos?.heading]);

  // Inicializa o mapa 3D MapLibre BTM Food (mesmo motor visual do entregador, com setinha laranja)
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
        center: [customerPos.lng, customerPos.lat],
        zoom: 16.2,
        pitch: is3DRef.current ? 56 : 0,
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
        ensurePickupRouteLayers(map, themeRef.current, routeCoordsRef.current);
      };

      map.on('load', syncLayers);
      map.on('style.load', syncLayers);
      map.on('error', () => {
        // Mantém o GPS estável caso algum tile oscile na rede
      });

      // Marcador da Setinha Laranja direcional do cliente (sem motinha!)
      const arrowEl = createCustomerArrowMarkerElement(String(pedido.id));
      const arrowMarker = new maplibregl.Marker({
        element: arrowEl,
        anchor: 'center',
        rotationAlignment: 'map',
        pitchAlignment: 'map',
      })
        .setLngLat([customerPos.lng, customerPos.lat])
        .setRotation(headingRef.current)
        .addTo(map);
      arrowMarkerRef.current = arrowMarker;

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          if (!disposed) map.resize();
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
      arrowMarkerRef.current?.remove();
      arrowMarkerRef.current = null;
      storeMarkerRef.current?.remove();
      storeMarkerRef.current = null;
      stopGpsVoiceSpeech();
      mapInstance?.remove();
      mapRef.current = null;
      setMapReady(false);
    };
  }, [pedido.id]);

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

  useEffect(() => {
    const map = mapRef.current;
    if (!map || lastStyleThemeRef.current === theme) return;
    lastStyleThemeRef.current = theme;
    map.setStyle(buildBtmMapStyle(theme));
  }, [theme]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({
      pitch: is3D ? 56 : 0,
      duration: 450,
    });
  }, [is3D]);

  // Move e rotaciona a setinha laranja + segue a câmera suavemente
  useEffect(() => {
    const map = mapRef.current;
    const arrowMarker = arrowMarkerRef.current;
    if (arrowMarker) {
      arrowMarker.setLngLat([customerPos.lng, customerPos.lat]);
      arrowMarker.setRotation(headingDeg);
    }
    if (map && followModeRef.current) {
      map.easeTo({
        center: [customerPos.lng, customerPos.lat],
        bearing: headingDeg,
        pitch: is3DRef.current ? 56 : 0,
        duration: 550,
        essential: true,
      });
    }
  }, [customerPos.lat, customerPos.lng, headingDeg]);

  // Pin fixo da Loja de destino
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    storeMarkerRef.current?.remove();
    storeMarkerRef.current = null;
    const storeEl = createStorePinMarkerElement(loja?.nome || 'Loja');
    storeMarkerRef.current = new maplibregl.Marker({
      element: storeEl,
      anchor: 'bottom',
    })
      .setLngLat([storePos.lng, storePos.lat])
      .addTo(map);
  }, [mapReady, storePos.lat, storePos.lng, loja?.nome]);

  // Traça rota pelas ruas asfaltadas até a loja (com cache offline)
  const customerKey = quantizeCoord(customerPos);
  const storeKey = quantizeCoord(storePos);

  useEffect(() => {
    const distMeters =
      haversineKm(customerPos.lat, customerPos.lng, storePos.lat, storePos.lng) *
      1000;
    if (distMeters < 10) {
      setRouteCoords([]);
      setRouteSteps([]);
      setRouteMetrics({ distanceKm: 0, etaMin: 1 });
      return;
    }

    let cancelled = false;
    const loadRoute = async () => {
      try {
        const leg = await fetchOrLoadCachedRoute({
          cacheKey: `retirada_cliente_${pedido.id}_to_store`,
          origin: customerPos,
          destination: storePos,
          isOnline,
        });
        if (cancelled) return;
        setRouteCoords(leg.coordinates);
        setRouteSteps(leg.steps);
        setRouteMetrics({
          distanceKm: leg.distanceKm,
          etaMin: leg.durationMin,
        });
      } catch {
        if (cancelled) return;
        setRouteCoords([
          [customerPos.lng, customerPos.lat],
          [storePos.lng, storePos.lat],
        ]);
        setRouteSteps([]);
        const fallbackKm = haversineKm(
          customerPos.lat,
          customerPos.lng,
          storePos.lat,
          storePos.lng
        );
        setRouteMetrics({
          distanceKm: fallbackKm,
          etaMin: Math.max(1, Math.round(fallbackKm * 3)),
        });
      }
    };

    void loadRoute();
    return () => {
      cancelled = true;
    };
  }, [pedido.id, customerKey, storeKey, isOnline]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    ensurePickupRouteLayers(map, theme, routeCoords);
  }, [mapReady, routeCoords, theme]);

  const distanceToStoreKm = useMemo(() => {
    if (routeMetrics.distanceKm !== null) return routeMetrics.distanceKm;
    return haversineKm(
      customerPos.lat,
      customerPos.lng,
      storePos.lat,
      storePos.lng
    );
  }, [routeMetrics.distanceKm, customerPos, storePos]);

  const distanceToStoreMeters = Math.round(distanceToStoreKm * 1000);
  const arrivedAtStore = gpsStatus === 'tracking' && distanceToStoreMeters <= 55;
  const etaMin =
    routeMetrics.etaMin ?? Math.max(1, Math.round(distanceToStoreKm * 3));

  const distanceDisplay =
    distanceToStoreMeters < 1000
      ? `${Math.max(0, distanceToStoreMeters)} m`
      : `${distanceToStoreKm.toFixed(1)} km`;

  // Próxima manobra curva a curva até a loja
  const nextManeuver = useMemo(() => {
    if (routeSteps.length === 0) return null;
    const upcoming =
      routeSteps.find((step, idx) => {
        if (idx === 0 && step.maneuverType === 'depart' && routeSteps.length > 1) {
          return false;
        }
        const distMeters =
          haversineKm(
            customerPos.lat,
            customerPos.lng,
            step.location[1],
            step.location[0]
          ) * 1000;
        return distMeters > 18 || step.maneuverType === 'arrive';
      }) ?? routeSteps[routeSteps.length - 1];

    const distToTurnMeters =
      haversineKm(
        customerPos.lat,
        customerPos.lng,
        upcoming.location[1],
        upcoming.location[0]
      ) * 1000;

    return {
      step: upcoming,
      distanceMeters: distToTurnMeters,
      distanceLabel: formatManeuverDistance(distToTurnMeters),
    };
  }, [routeSteps, customerPos.lat, customerPos.lng]);

  // Instruções por voz feminina PT-BR quando o cliente ativa o som do GPS
  useEffect(() => {
    if (!voiceEnabled) return;

    if (arrivedAtStore && !lastVoiceArrivalRef.current) {
      lastVoiceArrivalRef.current = true;
      const phrase = buildNavigationVoicePhrase({
        event: 'arrive_store',
        targetName: loja?.nome || 'a loja',
      });
      speakFemaleGpsInstruction(phrase, {
        dedupeKey: `pickup-arrive-${pedido.id}`,
        chime: 'arrive',
      });
      return;
    }

    if (!nextManeuver) return;
    const mDist = nextManeuver.distanceMeters;
    const stepSig = `pickup:${pedido.id}:${nextManeuver.step.maneuverType}:${nextManeuver.step.modifier}:${nextManeuver.step.roadName}`;
    if (mDist <= 85 && mDist >= 15) {
      const phrase = buildNavigationVoicePhrase({
        event: 'turn_now',
        instruction: nextManeuver.step.instruction,
        distanceMeters: mDist,
      });
      speakFemaleGpsInstruction(phrase, {
        dedupeKey: `now:${stepSig}`,
        chime: 'turn',
      });
    } else if (mDist <= 320 && mDist >= 160) {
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
  }, [voiceEnabled, arrivedAtStore, loja?.nome, pedido.id, nextManeuver]);

  const handleToggleTheme = useCallback(() => {
    const next: DriverMapTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    saveDriverMapTheme(next);
  }, [theme]);

  const handleToggleVoice = useCallback(() => {
    setVoiceEnabled((prev) => {
      const next = !prev;
      if (next) {
        const phrase = buildNavigationVoicePhrase({
          event: 'route_start',
          targetName: loja?.nome || 'a loja',
        });
        speakFemaleGpsInstruction(phrase, {
          force: true,
          chime: 'turn',
        });
      } else {
        stopGpsVoiceSpeech();
      }
      return next;
    });
  }, [loja?.nome]);

  const handleRecenterFollow = useCallback(() => {
    setFollowMode(true);
    followModeRef.current = true;
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({
      center: [customerPos.lng, customerPos.lat],
      bearing: headingRef.current,
      pitch: is3DRef.current ? 56 : 0,
      zoom: 16.8,
      duration: 600,
    });
  }, [customerPos.lat, customerPos.lng]);

  const handleFitRoute = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    setFollowMode(false);
    followModeRef.current = false;
    const bounds = new maplibregl.LngLatBounds();
    bounds.extend([customerPos.lng, customerPos.lat]);
    bounds.extend([storePos.lng, storePos.lat]);
    for (const c of routeCoordsRef.current) {
      bounds.extend(c);
    }
    map.fitBounds(bounds, {
      padding: 64,
      pitch: is3DRef.current ? 42 : 0,
      maxZoom: 16.5,
      duration: 650,
    });
  }, [customerPos.lat, customerPos.lng, storePos.lat, storePos.lng]);

  const handleZoom = useCallback((delta: number) => {
    const map = mapRef.current;
    if (!map) return;
    map.zoomTo(Math.max(11, Math.min(19.5, map.getZoom() + delta)), {
      duration: 280,
    });
  }, []);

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

  const isDarkTheme = theme === 'dark';
  const isReadyAtCounter = pedido.status === 'PRONTO';

  const wrapperClass = isFullscreen
    ? 'fixed inset-0 z-[80] flex flex-col bg-[#15131B]'
    : 'rounded-2xl overflow-hidden border-2 border-[#FF6A00]/50 bg-white shadow-sm';

  return (
    <div className={wrapperClass}>
      {/* Barra superior estilo GPS BTM Food — Indo até a loja */}
      <div
        className={`px-3.5 py-2.5 flex items-center justify-between gap-2 shrink-0 ${
          isDarkTheme
            ? 'bg-[#1D1924] text-white border-b border-[#FF6A00]/35'
            : 'bg-gradient-to-r from-[#FF6A00] to-[#E85900] text-white'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <div className="w-9 h-9 rounded-xl bg-white/18 flex items-center justify-center shrink-0">
            <Navigation className="w-4 h-4 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              <p className="text-xs sm:text-sm font-black tracking-tight leading-tight">
                {arrivedAtStore ? 'Você chegou à loja' : 'Indo até a loja'}
              </p>
              <span className="font-mono-num text-[11px] font-black bg-white text-[#FF6A00] px-1.5 py-0.5 rounded-md shrink-0">
                {distanceDisplay} · ~{etaMin} min
              </span>
            </div>
            <p className="text-[11px] font-semibold text-white/90 truncate">
              {loja?.nome || 'Loja'}
              {loja?.endereco ? ` · ${loja.endereco}` : ''}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsFullscreen((prev) => !prev)}
          aria-label={
            isFullscreen ? 'Sair da tela cheia' : 'Abrir GPS em tela cheia'
          }
          className="h-9 px-2.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-[11px] font-extrabold inline-flex items-center gap-1 shrink-0 cursor-pointer"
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

      {/* Área interativa do Mapa 3D MapLibre com setinha laranja */}
      <div
        className={`relative w-full overflow-hidden ${
          isFullscreen ? 'flex-1' : 'h-[320px] sm:h-[380px]'
        } ${isDarkTheme ? 'bg-[#15131B]' : 'bg-[#FFF8F2]'}`}
      >
        <div
          ref={containerRef}
          className="w-full h-full"
          style={{ touchAction: 'none' }}
        />

        {/* Banner de navegação curva a curva ou chegada */}
        {arrivedAtStore ? (
          <div className="absolute top-3 left-3 right-16 z-20 pointer-events-none">
            <div className="bg-emerald-700/95 border-2 border-emerald-300 text-white rounded-2xl px-3.5 py-2.5 shadow-xl backdrop-blur-xs flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-black leading-tight">
                  Você chegou à loja!
                </p>
                <p className="text-[11px] font-semibold text-white/90 truncate">
                  Informe o Pedido #{pedido.id} no balcão para retirar
                </p>
              </div>
            </div>
          </div>
        ) : nextManeuver ? (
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
                  <span className="text-[10px] font-bold text-white/75 truncate">
                    indo até a loja
                  </span>
                </div>
                <p className="text-xs font-extrabold text-white truncate leading-snug">
                  {nextManeuver.step.instruction}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="absolute top-3 left-3 right-16 z-20 pointer-events-none">
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-black shadow-md backdrop-blur-xs border ${
                isDarkTheme
                  ? 'bg-[#1D1924]/92 text-[#FF9447] border-[#FF6A00]/40'
                  : 'bg-white/95 text-[#FF6A00] border-[#FFD6BA]'
              }`}
            >
              <Store className="w-3.5 h-3.5 shrink-0" />
              <span>
                Indo até a loja · {isReadyAtCounter ? 'Pronto no balcão' : 'Em preparo'}
              </span>
            </div>
          </div>
        )}

        {/* Controles flutuantes na direita (mesmo padrão GPS BTM Food) */}
        <div className="absolute top-3 right-3 z-20 flex flex-col gap-2">
          {/* Voz feminina do GPS */}
          <button
            type="button"
            onClick={handleToggleVoice}
            title={
              voiceEnabled
                ? 'Silenciar voz do GPS'
                : 'Ativar voz feminina do GPS'
            }
            aria-label={
              voiceEnabled
                ? 'Silenciar voz do GPS'
                : 'Ativar voz feminina do GPS'
            }
            className={`w-11 h-11 rounded-xl shadow-lg border flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 ${
              voiceEnabled
                ? 'bg-[#FF6A00] border-white text-white'
                : isDarkTheme
                ? 'bg-[#241F2D] border-[#FF6A00]/50 text-neutral-300'
                : 'bg-white border-[#FFD6BA] text-neutral-500'
            }`}
          >
            {voiceEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
            <span className="text-[8px] font-black leading-none mt-0.5">
              {voiceEnabled ? 'VOZ' : 'MUDO'}
            </span>
          </button>

          {/* Tema Dia / Noite */}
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
            className={`w-11 h-11 rounded-xl shadow-lg border flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 ${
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
              className="w-11 h-10 flex items-center justify-center hover:bg-[#FF6A00]/15 cursor-pointer"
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
              className="w-11 h-10 flex items-center justify-center hover:bg-[#FF6A00]/15 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>

          {/* Ver rota completa até a loja */}
          <button
            type="button"
            onClick={handleFitRoute}
            title="Ver trajeto completo até a loja"
            aria-label="Ver trajeto completo até a loja"
            className={`w-11 h-11 rounded-xl shadow-lg border flex items-center justify-center cursor-pointer transition-all active:scale-95 ${
              isDarkTheme
                ? 'bg-[#241F2D] border-[#FF6A00]/50 text-[#FFB27A]'
                : 'bg-white border-[#FFD6BA] text-[#FF6A00]'
            }`}
          >
            <Compass className="w-4 h-4" />
          </button>
        </div>

        {/* Barra inferior flutuante: status do GPS + botão Seguir rota */}
        <div className="absolute bottom-3 left-3 right-3 z-20 flex items-end justify-between gap-2 pointer-events-none">
          <div className="pointer-events-auto">
            {gpsStatus === 'denied' ? (
              <button
                type="button"
                onClick={() => setGpsRetryTick((t) => t + 1)}
                className="h-10 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-extrabold shadow-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>Ativar GPS</span>
              </button>
            ) : (
              <div
                className={`h-10 px-3 rounded-xl shadow-lg border text-[11px] font-extrabold inline-flex items-center gap-1.5 ${
                  isDarkTheme
                    ? 'bg-[#1D1924]/95 border-[#FF6A00]/50 text-white'
                    : 'bg-white/95 border-[#FFD6BA] text-neutral-800'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    gpsStatus === 'tracking' ? 'bg-emerald-500' : 'bg-[#FF6A00]'
                  }`}
                />
                <span className="truncate">
                  {gpsStatus === 'tracking' ? 'GPS em tempo real' : 'Rota até a loja'}
                </span>
              </div>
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
            <span>{followMode ? 'Seguindo' : 'Centralizar'}</span>
          </button>
        </div>
      </div>

      {/* Rodapé informativo em tela cheia ou resumido no card */}
      {isFullscreen ? (
        <div
          className={`px-4 py-3 flex items-center justify-between gap-3 shrink-0 border-t ${
            isDarkTheme
              ? 'bg-[#1D1924] border-[#FF6A00]/30 text-white'
              : 'bg-white border-[#FFD6BA] text-neutral-900'
          }`}
        >
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-[#FF6A00] uppercase">
              Retirada na loja · Pedido #{pedido.id}
            </p>
            <p className="text-xs font-extrabold truncate">
              {arrivedAtStore
                ? `Você chegou em ${loja?.nome || 'loja'} · Retire no balcão`
                : `${loja?.nome || 'Loja'} · ${distanceDisplay} (~${etaMin} min)`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsFullscreen(false)}
            className="h-11 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-black inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
            Voltar ao pedido
          </button>
        </div>
      ) : (
        <div
          className={`px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs border-t ${
            isDarkTheme
              ? 'bg-[#1D1924] border-[#FF6A00]/30 text-neutral-200'
              : 'bg-[#FFF9F4] border-[#FFE1CC] text-neutral-700'
          }`}
        >
          <div className="min-w-0 flex items-center gap-2">
            <Store className="w-4 h-4 text-[#FF6A00] shrink-0" />
            <span className="font-bold truncate">
              {isReadyAtCounter
                ? `Pronto no balcão · Pedido #${pedido.id}`
                : `Confirmado pela loja · Retire o Pedido #${pedido.id} no balcão`}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            className="text-[11px] font-black text-[#FF6A00] hover:underline shrink-0 cursor-pointer"
          >
            Ampliar GPS
          </button>
        </div>
      )}
    </div>
  );
};
