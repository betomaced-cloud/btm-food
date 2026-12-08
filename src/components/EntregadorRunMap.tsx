import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AdvancedMarker,
  Map as GoogleMap,
  RenderingType,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Bike,
  Crosshair,
  Home,
  Maximize2,
  Navigation,
  Store,
  WifiOff,
  X,
} from 'lucide-react';
import {
  ALEGRE_ES_CENTER,
  Entregador,
  Loja,
  Pedido,
  haversineKm,
} from '../types/btm.ts';
import L from 'leaflet';

const ENTREGADOR_OSM_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const ENTREGADOR_CARTO_URL =
  'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png';

function escapeRunHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const LeafletEntregadorRunMap: React.FC<{
  initialCenter: { lat: number; lng: number };
  interactive: boolean;
  loja?: Loja;
  storePos: { lat: number; lng: number } | null;
  customerPos: { lat: number; lng: number };
  driverPos: { lat: number; lng: number };
  clienteNome: string;
  distAteDestinoKm: number;
}> = ({
  initialCenter,
  interactive,
  loja,
  storePos,
  customerPos,
  driverPos,
  clienteNome,
  distAteDestinoKm,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const groupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: [initialCenter.lat, initialCenter.lng],
      zoom: interactive ? 14 : 13,
      zoomControl: interactive,
      dragging: interactive,
      scrollWheelZoom: interactive,
      doubleClickZoom: interactive,
      touchZoom: interactive,
      attributionControl: false,
    });

    let loadedTiles = 0;
    const osm = L.tileLayer(ENTREGADOR_OSM_URL, { maxZoom: 19 });
    osm.on('tileload', () => {
      loadedTiles += 1;
    });
    osm.addTo(map);

    const tileTimer = window.setTimeout(() => {
      if (loadedTiles === 0 && mapRef.current) {
        map.removeLayer(osm);
        L.tileLayer(ENTREGADOR_CARTO_URL, { maxZoom: 19 }).addTo(map);
      }
    }, 3500);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    groupRef.current = group;

    const invalidate = () => map.invalidateSize(true);
    const t1 = window.setTimeout(invalidate, 100);
    const t2 = window.setTimeout(invalidate, 400);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(invalidate) : null;
    ro?.observe(el);

    return () => {
      window.clearTimeout(tileTimer);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      ro?.disconnect();
      map.remove();
      mapRef.current = null;
      groupRef.current = null;
    };
  }, [initialCenter.lat, initialCenter.lng, interactive]);

  useEffect(() => {
    const map = mapRef.current;
    const group = groupRef.current;
    if (!map || !group) return;
    group.clearLayers();

    const pts: [number, number][] = [
      [driverPos.lat, driverPos.lng],
      [customerPos.lat, customerPos.lng],
    ];

    if (loja && storePos) {
      pts.push([storePos.lat, storePos.lng]);
      L.marker([storePos.lat, storePos.lng], {
        icon: L.divIcon({
          className: '',
          html: `<div style="transform:translate(-50%,-80%);display:flex;flex-direction:column;align-items:center;"><span style="background:#fff;border:1px solid #FF6A00;color:#FF6A00;font-size:10px;font-weight:700;padding:1px 5px;border-radius:4px;white-space:nowrap;">${escapeRunHtml(loja.nome)}</span><div style="width:12px;height:12px;border-radius:9999px;background:#fff;border:3px solid #FF6A00;margin-top:2px;"></div></div>`,
          iconSize: [0, 0],
        }),
      }).addTo(group);
    }

    L.marker([customerPos.lat, customerPos.lng], {
      icon: L.divIcon({
        className: '',
        html: `<div style="transform:translate(-50%,-80%);display:flex;flex-direction:column;align-items:center;"><span style="background:#059669;color:#fff;font-size:10px;font-weight:700;padding:1px 5px;border-radius:4px;white-space:nowrap;">${escapeRunHtml(clienteNome)}</span><div style="width:12px;height:12px;border-radius:9999px;background:#059669;border:2px solid #fff;margin-top:2px;"></div></div>`,
        iconSize: [0, 0],
      }),
    }).addTo(group);

    L.marker([driverPos.lat, driverPos.lng], {
      icon: L.divIcon({
        className: '',
        html: `<div style="transform:translate(-50%,-80%);display:flex;flex-direction:column;align-items:center;"><span style="background:#FF6A00;color:#fff;font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;white-space:nowrap;">Você · ${distAteDestinoKm.toFixed(1)} km</span><div style="width:14px;height:14px;border-radius:9999px;background:#FF6A00;border:2px solid #fff;margin-top:2px;"></div></div>`,
        iconSize: [0, 0],
      }),
    }).addTo(group);

    const routePts: [number, number][] = storePos
      ? [
          [driverPos.lat, driverPos.lng],
          [storePos.lat, storePos.lng],
          [customerPos.lat, customerPos.lng],
        ]
      : [
          [driverPos.lat, driverPos.lng],
          [customerPos.lat, customerPos.lng],
        ];
    L.polyline(routePts, {
      color: '#FF6A00',
      weight: 4,
      opacity: 0.85,
      dashArray: '6 6',
    }).addTo(group);

    map.fitBounds(L.latLngBounds(pts), { padding: [30, 30], maxZoom: 16 });
  }, [loja, storePos, customerPos, driverPos, clienteNome, distAteDestinoKm]);

  return (
    <div className="relative w-full h-full">
      <div
        ref={containerRef}
        style={{ width: '100%', height: '100%' }}
        className="w-full h-full bg-[#FFF0E6]"
      />
      {interactive && (
        <button
          type="button"
          onClick={() => mapRef.current?.setView([driverPos.lat, driverPos.lng], 15)}
          className="absolute top-3 right-3 z-[500] h-9 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md"
        >
          <Crosshair className="w-3.5 h-3.5 text-white" />
          Centralizar
        </button>
      )}
    </div>
  );
};

interface MapPolylineHandle {
  setMap: (map: unknown) => void;
  setOptions: (options: Record<string, unknown>) => void;
}

interface EntregadorRunMapProps {
  pedido: Pedido;
  loja?: Loja;
  entregador: Entregador;
  isOnline: boolean;
  expandSignal?: number;
}

const RecenterRunButton: React.FC<{
  target: { lat: number; lng: number } | null;
}> = ({ target }) => {
  const map = useMap();
  if (!target) return null;

  return (
    <button
      type="button"
      onClick={() => map?.panTo(target)}
      className="h-9 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors shadow-md"
    >
      <Crosshair className="w-3.5 h-3.5 text-white" />
      Centralizar
    </button>
  );
};

interface DualRunRoutesOverlayProps {
  driverPos: { lat: number; lng: number };
  storePos: { lat: number; lng: number } | null;
  customerPos: { lat: number; lng: number };
  goingToStore: boolean;
  onLegMetrics?: (metrics: {
    toStoreKm: number | null;
    toCustomerKm: number | null;
  }) => void;
}

const DualRunRoutesOverlay: React.FC<DualRunRoutesOverlayProps> = ({
  driverPos,
  storePos,
  customerPos,
  goingToStore,
  onLegMetrics,
}) => {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');
  const mapsLib = useMapsLibrary('maps');
  const coreLib = useMapsLibrary('core');
  const polylinesRef = useRef<MapPolylineHandle[]>([]);
  const lastDriverRef = useRef<{ lat: number; lng: number } | null>(null);
  const lastStageRef = useRef<boolean | null>(null);
  const hasFittedBoundsRef = useRef(false);

  useEffect(() => {
    if (!map) return;

    // Recalcula rota se o estágio mudou ou se o entregador andou >= 50m
    if (
      lastDriverRef.current &&
      lastStageRef.current === goingToStore &&
      polylinesRef.current.length > 0 &&
      haversineKm(
        lastDriverRef.current.lat,
        lastDriverRef.current.lng,
        driverPos.lat,
        driverPos.lng
      ) < 0.05
    ) {
      return;
    }

    let cancelled = false;
    lastDriverRef.current = driverPos;
    lastStageRef.current = goingToStore;

    const clearAll = () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };

    type ComputeRoutesFn = (req: Record<string, unknown>) => Promise<{
      routes?: Array<{
        distanceMeters?: number;
        createPolylines: () => MapPolylineHandle[];
      }>;
    }>;

    const RouteCtor = (
      routesLib as unknown as {
        Route?: { computeRoutes: ComputeRoutesFn };
      } | null
    )?.Route;

    const buildLeg = async (
      origin: { lat: number; lng: number },
      destination: { lat: number; lng: number },
      strokeColor: string,
      strokeWeight: number,
      strokeOpacity: number,
      zIndex: number
    ): Promise<{ polylines: MapPolylineHandle[]; distanceKm: number | null }> => {
      if (RouteCtor?.computeRoutes) {
        try {
          const res = await RouteCtor.computeRoutes({
            origin,
            destination,
            travelMode: 'DRIVING',
            fields: ['path', 'distanceMeters'],
          });
          const primary = res?.routes?.[0];
          if (primary) {
            const lines = primary.createPolylines();
            lines.forEach((poly) => {
              poly.setOptions({
                strokeColor,
                strokeWeight,
                strokeOpacity,
                zIndex,
              });
            });
            const distanceKm =
              typeof primary.distanceMeters === 'number' &&
              Number.isFinite(primary.distanceMeters)
                ? primary.distanceMeters / 1000
                : null;
            return { polylines: lines, distanceKm };
          }
        } catch {
          // fallback abaixo
        }
      }

      if (mapsLib) {
        const fallback = new mapsLib.Polyline({
          path: [origin, destination],
          strokeColor,
          strokeWeight,
          strokeOpacity,
          geodesic: true,
          zIndex,
        });
        return { polylines: [fallback], distanceKm: null };
      }

      return { polylines: [], distanceKm: null };
    };

    async function renderRoutes() {
      const nextPolylines: MapPolylineHandle[] = [];
      let toStoreKm: number | null = null;
      let toCustomerKm: number | null = null;

      if (goingToStore && storePos) {
        // Trecho 1: Entregador -> Loja (Laranja destaque)
        // Trecho 2: Loja -> Cliente (Verde esmeralda)
        const [legStore, legCustomer] = await Promise.all([
          buildLeg(driverPos, storePos, '#FF6A00', 5, 0.95, 3),
          buildLeg(storePos, customerPos, '#10B981', 4, 0.85, 2),
        ]);
        if (cancelled) return;
        nextPolylines.push(...legCustomer.polylines, ...legStore.polylines);
        toStoreKm = legStore.distanceKm;
        toCustomerKm = legCustomer.distanceKm;
      } else {
        // Já coletou na loja: Entregador -> Cliente (Laranja destaque)
        const legCustomer = await buildLeg(
          driverPos,
          customerPos,
          '#FF6A00',
          5,
          0.95,
          3
        );
        if (cancelled) return;
        nextPolylines.push(...legCustomer.polylines);
        toCustomerKm = legCustomer.distanceKm;
      }

      clearAll();
      nextPolylines.forEach((poly) => poly.setMap(map));
      polylinesRef.current = nextPolylines;
      onLegMetrics?.({ toStoreKm, toCustomerKm });

      if (!hasFittedBoundsRef.current && coreLib) {
        hasFittedBoundsRef.current = true;
        const bounds = new coreLib.LatLngBounds();
        bounds.extend(driverPos);
        bounds.extend(customerPos);
        if (storePos) bounds.extend(storePos);
        map.fitBounds(bounds, 44);
      }
    }

    void renderRoutes();

    return () => {
      cancelled = true;
    };
  }, [
    map,
    routesLib,
    mapsLib,
    coreLib,
    driverPos,
    storePos,
    customerPos,
    goingToStore,
    onLegMetrics,
  ]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  return null;
};

export const EntregadorRunMap: React.FC<EntregadorRunMapProps> = ({
  pedido,
  loja,
  entregador,
  isOnline,
  expandSignal = 0,
}) => {
  const [preferOfflineMap, setPreferOfflineMap] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (expandSignal > 0) {
      setIsExpanded(true);
    }
  }, [expandSignal]);
  const [legMetrics, setLegMetrics] = useState<{
    toStoreKm: number | null;
    toCustomerKm: number | null;
  }>({ toStoreKm: null, toCustomerKm: null });

  useEffect(() => {
    if (!isExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsExpanded(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isExpanded]);

  const driverPos = useMemo(() => {
    if (entregador.lat !== null && entregador.lng !== null) {
      return { lat: entregador.lat, lng: entregador.lng };
    }
    if (loja) return { lat: loja.lat, lng: loja.lng };
    return { lat: pedido.destinoLat, lng: pedido.destinoLng };
  }, [entregador.lat, entregador.lng, loja, pedido.destinoLat, pedido.destinoLng]);

  const storePos = useMemo(
    () => (loja ? { lat: loja.lat, lng: loja.lng } : null),
    [loja]
  );

  const customerPos = useMemo(
    () => ({ lat: pedido.destinoLat, lng: pedido.destinoLng }),
    [pedido.destinoLat, pedido.destinoLng]
  );

  const goingToStore = !pedido.coletadoLojaEm && Boolean(loja);

  const activeTargetPos = useMemo(() => {
    if (goingToStore && storePos) {
      return storePos;
    }
    return customerPos;
  }, [goingToStore, storePos, customerPos]);

  const initialCenter = useMemo(() => {
    return {
      lat: (driverPos.lat + activeTargetPos.lat) / 2,
      lng: (driverPos.lng + activeTargetPos.lng) / 2,
    };
  }, [driverPos, activeTargetPos]);

  const distAteLojaKm = useMemo(() => {
    if (legMetrics.toStoreKm !== null) return legMetrics.toStoreKm;
    if (!storePos) return null;
    return haversineKm(driverPos.lat, driverPos.lng, storePos.lat, storePos.lng);
  }, [legMetrics.toStoreKm, driverPos, storePos]);

  const distAteClienteKm = useMemo(() => {
    if (legMetrics.toCustomerKm !== null) return legMetrics.toCustomerKm;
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
  }, [legMetrics.toCustomerKm, goingToStore, storePos, driverPos, customerPos]);

  const distAteDestinoKm =
    goingToStore && distAteLojaKm !== null ? distAteLojaKm : distAteClienteKm;

  // Coordenadas projetadas localmente para o mapa offline em SVG (sem depender de internet)
  const offlineProjection = useMemo(() => {
    const pts = [
      { key: 'driver', lat: driverPos.lat, lng: driverPos.lng },
      { key: 'dest', lat: pedido.destinoLat, lng: pedido.destinoLng },
      ...(loja ? [{ key: 'store', lat: loja.lat, lng: loja.lng }] : []),
    ];

    const lats = pts.map((p) => p.lat);
    const lngs = pts.map((p) => p.lng);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const spanLat = Math.max(0.004, maxLat - minLat);
    const spanLng = Math.max(0.004, maxLng - minLng);

    const project = (lat: number, lng: number) => {
      const x = 14 + ((lng - minLng) / spanLng) * 72;
      const y = 80 - ((lat - minLat) / spanLat) * 60;
      return { x, y };
    };

    return {
      driver: project(driverPos.lat, driverPos.lng),
      dest: project(pedido.destinoLat, pedido.destinoLng),
      store: loja ? project(loja.lat, loja.lng) : null,
    };
  }, [driverPos, loja, pedido.destinoLat, pedido.destinoLng]);

  const showOfflineVectorMap = !isOnline || preferOfflineMap;

  const renderMapCanvas = (interactive: boolean) => {
    if (showOfflineVectorMap) {
      return (
        <div className="w-full h-full relative select-none pointer-events-none">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="w-full h-full bg-[#FFF4EB]"
          >
            <defs>
              <pattern
                id={interactive ? 'offline-grid-lg' : 'offline-grid-sm'}
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 10 0 L 0 0 0 10"
                  fill="none"
                  stroke="#FFD6BA"
                  strokeWidth="0.35"
                />
              </pattern>
            </defs>
            <rect
              width="100"
              height="100"
              fill={`url(#${interactive ? 'offline-grid-lg' : 'offline-grid-sm'})`}
            />

            {offlineProjection.store && (
              <line
                x1={offlineProjection.store.x}
                y1={offlineProjection.store.y}
                x2={offlineProjection.dest.x}
                y2={offlineProjection.dest.y}
                stroke="#10B981"
                strokeWidth="1.5"
                strokeDasharray="2.5 1.5"
              />
            )}

            <line
              x1={offlineProjection.driver.x}
              y1={offlineProjection.driver.y}
              x2={
                goingToStore && offlineProjection.store
                  ? offlineProjection.store.x
                  : offlineProjection.dest.x
              }
              y2={
                goingToStore && offlineProjection.store
                  ? offlineProjection.store.y
                  : offlineProjection.dest.y
              }
              stroke="#FF6A00"
              strokeWidth="1.9"
              strokeDasharray="3 1.5"
            />
          </svg>

          {offlineProjection.store && loja && (
            <div
              style={{
                left: `${offlineProjection.store.x}%`,
                top: `${offlineProjection.store.y}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
              <span className="px-1.5 py-0.5 rounded bg-white border border-[#FF6A00] text-[9px] font-bold text-[#FF6A00] shadow-xs whitespace-nowrap mb-0.5 max-w-[110px] truncate">
                {loja.nome}
              </span>
              <div className="w-6 h-6 rounded-lg bg-white border-2 border-[#FF6A00] text-[#FF6A00] flex items-center justify-center shadow">
                <Store className="w-3 h-3" />
              </div>
            </div>
          )}

          <div
            style={{
              left: `${offlineProjection.dest.x}%`,
              top: `${offlineProjection.dest.y}%`,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
          >
            <span className="px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[9px] font-bold shadow-xs whitespace-nowrap mb-0.5 max-w-[110px] truncate">
              {pedido.clienteNome}
            </span>
            <div className="w-6 h-6 rounded-full bg-emerald-600 text-white border-2 border-white flex items-center justify-center shadow">
              <Home className="w-3 h-3" />
            </div>
          </div>

          <div
            style={{
              left: `${offlineProjection.driver.x}%`,
              top: `${offlineProjection.driver.y}%`,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
          >
            <span className="px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[9px] font-bold shadow-xs whitespace-nowrap mb-0.5">
              Você ({distAteDestinoKm.toFixed(1)} km)
            </span>
            <div className="w-7 h-7 rounded-full bg-[#FF6A00] text-white border-2 border-white flex items-center justify-center shadow-md">
              <Bike className="w-3.5 h-3.5" />
            </div>
          </div>

          {interactive && (
            <div className="absolute bottom-2 left-2 right-2 bg-white/95 border border-[#FFD6BA] rounded-xl px-3 py-1.5 flex items-center justify-between text-[11px] text-neutral-700 shadow-xs">
              <span className="font-semibold truncate">
                Destino:{' '}
                <strong>
                  {goingToStore && loja ? loja.endereco : pedido.enderecoEntrega}
                </strong>
              </span>
              <span className="font-mono-num font-bold text-[#FF6A00] shrink-0 ml-2">
                {driverPos.lat.toFixed(4)}, {driverPos.lng.toFixed(4)}
              </span>
            </div>
          )}
        </div>
      );
    }

    const hasGoogleMapsKey = Boolean(
      (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim()
    );

    if (!hasGoogleMapsKey) {
      return (
        <div
          className={`w-full h-full ${
            interactive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <LeafletEntregadorRunMap
            initialCenter={initialCenter || ALEGRE_ES_CENTER}
            interactive={interactive}
            loja={loja}
            storePos={storePos}
            customerPos={customerPos}
            driverPos={driverPos}
            clienteNome={pedido.clienteNome}
            distAteDestinoKm={distAteDestinoKm}
          />
        </div>
      );
    }

    return (
      <div
        className={`w-full h-full ${
          interactive ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <GoogleMap
          defaultCenter={initialCenter || ALEGRE_ES_CENTER}
          defaultZoom={interactive ? 14 : 13}
          mapId="DEMO_MAP_ID"
          renderingType={RenderingType.RASTER}
          gestureHandling={interactive ? 'greedy' : 'none'}
          disableDefaultUI={!interactive}
          zoomControl={interactive}
          clickableIcons={interactive}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <DualRunRoutesOverlay
            driverPos={driverPos}
            storePos={storePos}
            customerPos={customerPos}
            goingToStore={goingToStore}
            onLegMetrics={setLegMetrics}
          />

          {interactive && (
            <div className="absolute top-3 right-3 z-10">
              <RecenterRunButton target={driverPos} />
            </div>
          )}

          {loja && storePos && (
            <AdvancedMarker position={storePos} title={loja.nome}>
              <div className="flex flex-col items-center -translate-y-1/2">
                <span className="px-1.5 py-0.5 rounded bg-white border border-[#FF6A00] text-[10px] font-bold text-[#FF6A00] shadow mb-0.5 max-w-[120px] truncate">
                  {loja.nome}
                </span>
                <div className="w-6 h-6 rounded-lg bg-white text-[#FF6A00] border-2 border-[#FF6A00] shadow flex items-center justify-center">
                  <Store className="w-3 h-3" />
                </div>
              </div>
            </AdvancedMarker>
          )}

          <AdvancedMarker position={customerPos} title={pedido.clienteNome}>
            <div className="flex flex-col items-center -translate-y-1/2">
              <span className="px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold shadow mb-0.5 whitespace-nowrap max-w-[120px] truncate">
                {pedido.clienteNome}
              </span>
              <div className="w-6 h-6 rounded-full bg-emerald-600 text-white border-2 border-white shadow flex items-center justify-center">
                <Home className="w-3 h-3" />
              </div>
            </div>
          </AdvancedMarker>

          <AdvancedMarker position={driverPos} title={entregador.nome}>
            <div className="flex flex-col items-center -translate-y-1/2">
              <span className="px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[10px] font-bold shadow mb-0.5 whitespace-nowrap">
                Você · {distAteDestinoKm.toFixed(1)} km
              </span>
              <div className="w-7 h-7 rounded-full bg-[#FF6A00] text-white border-2 border-white shadow-md flex items-center justify-center">
                <Bike className="w-3.5 h-3.5" />
              </div>
            </div>
          </AdvancedMarker>
        </GoogleMap>
      </div>
    );
  };

  return (
    <>
      {/* Faixa compacta de 165px: nunca bloqueia rolagem vertical da tela */}
      <div className="rounded-2xl overflow-hidden border border-[#FFD6BA] bg-white touch-pan-y">
        <div className="px-3 py-2 bg-[#FFF8F3] border-b border-[#FFD6BA] flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-neutral-800 min-w-0">
            <Navigation className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
            <span className="truncate">
              {goingToStore && distAteLojaKm !== null
                ? `Rota: ${distAteLojaKm.toFixed(2)} km até a loja · ${distAteClienteKm.toFixed(2)} km até o cliente`
                : `Rota até o cliente: ${distAteClienteKm.toFixed(2)} km`}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {!isOnline && (
              <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded-md text-[10px]">
                <WifiOff className="w-3 h-3" />
                Offline
              </span>
            )}
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="h-7 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-extrabold inline-flex items-center gap-1 transition-colors shadow-xs"
            >
              <Maximize2 className="w-3 h-3 shrink-0" />
              Ver Mapa Maior
            </button>
          </div>
        </div>

        {/* Altura fixa 165px com scroll livre pelo dedo */}
        <div className="h-[165px] w-full relative bg-[#FFF8F3] touch-pan-y overflow-hidden">
          {renderMapCanvas(false)}
        </div>
      </div>

      {/* Modal de Mapa Maior sob demanda */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
          onClick={() => setIsExpanded(false)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#FFD6BA] flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 bg-[#FF6A00] text-white flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-extrabold truncate">
                  Rota da Entrega · Pedido #{pedido.id}
                </p>
                <p className="text-[11px] text-white/90 truncate">
                  {goingToStore && distAteLojaKm !== null
                    ? `Até a loja (${loja?.nome ?? 'Loja'}): ${distAteLojaKm.toFixed(2)} km · Loja até cliente: ${distAteClienteKm.toFixed(2)} km`
                    : `Até ${pedido.clienteNome}: ${distAteClienteKm.toFixed(2)} km`}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {isOnline && (
                  <button
                    type="button"
                    onClick={() => setPreferOfflineMap((v) => !v)}
                    className="h-8 px-2.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-[11px] font-bold transition-colors"
                  >
                    {preferOfflineMap ? 'Mapa Google' : 'Modo Leve'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsExpanded(false)}
                  aria-label="Fechar mapa maior"
                  className="h-8 w-8 rounded-lg bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="w-full h-[60vh] min-h-[320px] max-h-[540px] relative bg-[#FFF8F3]">
              {renderMapCanvas(true)}
            </div>

            <div className="p-3 bg-[#FFF8F3] border-t border-[#FFD6BA] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3 text-[11px] font-bold text-neutral-700">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-1 rounded-full bg-[#FF6A00]" />
                  {goingToStore ? 'Você → Loja' : 'Você → Cliente'}
                </span>
                {goingToStore && loja && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-1 rounded-full bg-emerald-500" />
                    Loja → Cliente
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                className="h-9 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold shrink-0 transition-colors"
              >
                Fechar Mapa
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
