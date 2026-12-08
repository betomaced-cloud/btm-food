import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  APILoadingStatus,
  AdvancedMarker,
  Map as GoogleMap,
  RenderingType,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Bike, Crosshair, Home, Store } from 'lucide-react';
import {
  ALEGRE_ES_CENTER,
  Entregador,
  Loja,
  Pedido,
  haversineKm,
} from '../types/btm.ts';
import {
  FirestoreDriverGpsDoc,
  subscribeDriverGpsFirestore,
} from '../lib/firestore-gps.ts';

interface MapPolylineHandle {
  setMap: (map: unknown) => void;
  setOptions: (options: Record<string, unknown>) => void;
}

interface ClienteTrackingMapProps {
  pedido: Pedido;
  loja?: Loja;
  entregador?: Entregador | null;
}

const RecenterButton: React.FC<{
  target: { lat: number; lng: number } | null;
}> = ({ target }) => {
  const map = useMap();
  if (!target) return null;

  return (
    <button
      type="button"
      onClick={() => map?.panTo(target)}
      className="h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-bold inline-flex items-center gap-1 transition-colors shadow-sm"
    >
      <Crosshair className="w-3 h-3 text-white" />
      Centralizar
    </button>
  );
};

const LiveCameraFollower: React.FC<{
  driverPos: { lat: number; lng: number } | null;
}> = ({ driverPos }) => {
  const map = useMap();
  const userDraggedRef = useRef(false);

  useEffect(() => {
    if (!map) return;
    const listener = map.addListener('dragstart', () => {
      userDraggedRef.current = true;
    });
    return () => {
      listener.remove();
    };
  }, [map]);

  useEffect(() => {
    if (!map || !driverPos || userDraggedRef.current) return;
    map.panTo(driverPos);
  }, [map, driverPos]);

  return null;
};

interface LiveDriverRouteProps {
  origin: { lat: number; lng: number } | null;
  destination: { lat: number; lng: number };
  onMetrics?: (metrics: { distanceKm: number; durationMin: number } | null) => void;
}

const LiveDriverRoute: React.FC<LiveDriverRouteProps> = ({
  origin,
  destination,
  onMetrics,
}) => {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');
  const mapsLib = useMapsLibrary('maps');
  const lastOriginRef = useRef<{ lat: number; lng: number } | null>(null);
  const polylinesRef = useRef<MapPolylineHandle[]>([]);

  useEffect(() => {
    if (!map || !origin) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      onMetrics?.(null);
      return;
    }

    // Evita recalcular a rota para micro-variações (< 50 metros)
    if (
      lastOriginRef.current &&
      polylinesRef.current.length > 0 &&
      haversineKm(
        lastOriginRef.current.lat,
        lastOriginRef.current.lng,
        origin.lat,
        origin.lng
      ) < 0.05
    ) {
      return;
    }

    let cancelled = false;
    lastOriginRef.current = origin;

    const clearPolylines = () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };

    const drawFallbackLine = () => {
      if (cancelled || !mapsLib) return;
      clearPolylines();
      const line = new mapsLib.Polyline({
        path: [origin, destination],
        strokeColor: '#FF6A00',
        strokeOpacity: 0.85,
        strokeWeight: 4,
        geodesic: true,
        map,
      });
      polylinesRef.current = [line];
    };

    async function computeLiveRoute() {
      const RouteCtor = (
        routesLib as unknown as {
          Route?: {
            computeRoutes: (req: Record<string, unknown>) => Promise<{
              routes?: Array<{
                distanceMeters?: number;
                durationMillis?: number;
                createPolylines: () => MapPolylineHandle[];
              }>;
            }>;
          };
        } | null
      )?.Route;

      if (!RouteCtor?.computeRoutes) {
        drawFallbackLine();
        return;
      }

      try {
        const result = await RouteCtor.computeRoutes({
          origin,
          destination,
          travelMode: 'DRIVING',
          fields: ['path', 'distanceMeters', 'durationMillis'],
        });
        if (cancelled) return;
        const primaryRoute = result?.routes?.[0];
        if (!primaryRoute) {
          drawFallbackLine();
          return;
        }
        clearPolylines();
        const created = primaryRoute.createPolylines();
        created.forEach((poly) => {
          poly.setOptions({
            strokeColor: '#FF6A00',
            strokeOpacity: 0.92,
            strokeWeight: 5,
            zIndex: 2,
          });
          poly.setMap(map);
        });
        polylinesRef.current = created;

        if (
          typeof primaryRoute.distanceMeters === 'number' &&
          Number.isFinite(primaryRoute.distanceMeters)
        ) {
          const distanceKm = primaryRoute.distanceMeters / 1000;
          const durationMin =
            typeof primaryRoute.durationMillis === 'number' &&
            Number.isFinite(primaryRoute.durationMillis)
              ? Math.max(1, Math.round(primaryRoute.durationMillis / 60000))
              : Math.max(1, Math.round(distanceKm * 3.5));
          onMetrics?.({ distanceKm, durationMin });
        }
      } catch {
        drawFallbackLine();
      }
    }

    void computeLiveRoute();

    return () => {
      cancelled = true;
    };
  }, [map, routesLib, mapsLib, origin, destination, onMetrics]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  return null;
};

export const ClienteTrackingMap: React.FC<ClienteTrackingMapProps> = ({
  pedido,
  loja,
  entregador,
}) => {
  const [liveDriverGps, setLiveDriverGps] =
    useState<FirestoreDriverGpsDoc | null>(null);
  const [routeMetrics, setRouteMetrics] = useState<{
    distanceKm: number;
    durationMin: number;
  } | null>(null);

  // Assina localização ao vivo do entregador direto no Firestore entregadores/{id}
  useEffect(() => {
    if (!entregador?.id) {
      setLiveDriverGps(null);
      return;
    }
    return subscribeDriverGpsFirestore(entregador.id, (gps) => {
      setLiveDriverGps(gps);
    });
  }, [entregador?.id]);

  const driverPos = useMemo(() => {
    if (
      liveDriverGps &&
      liveDriverGps.online &&
      typeof liveDriverGps.lat === 'number' &&
      typeof liveDriverGps.lng === 'number'
    ) {
      return { lat: liveDriverGps.lat, lng: liveDriverGps.lng };
    }
    if (entregador && entregador.lat !== null && entregador.lng !== null) {
      return { lat: entregador.lat, lng: entregador.lng };
    }
    return null;
  }, [liveDriverGps, entregador]);

  const destinationPos = useMemo(
    () => ({ lat: pedido.destinoLat, lng: pedido.destinoLng }),
    [pedido.destinoLat, pedido.destinoLng]
  );

  const initialCenter = useMemo(() => {
    if (driverPos) {
      return driverPos;
    }
    if (loja) {
      return {
        lat: (loja.lat + pedido.destinoLat) / 2,
        lng: (loja.lng + pedido.destinoLng) / 2,
      };
    }
    return ALEGRE_ES_CENTER;
  }, [driverPos, loja, pedido.destinoLat, pedido.destinoLng]);

  const distanciaAteClienteKm = useMemo(() => {
    if (routeMetrics) return routeMetrics.distanceKm;
    if (!driverPos) return null;
    return haversineKm(
      driverPos.lat,
      driverPos.lng,
      pedido.destinoLat,
      pedido.destinoLng
    );
  }, [routeMetrics, driverPos, pedido.destinoLat, pedido.destinoLng]);

  const etaMinutos = useMemo(() => {
    if (routeMetrics) return routeMetrics.durationMin;
    if (distanciaAteClienteKm === null) return null;
    return Math.max(1, Math.round(distanciaAteClienteKm * 3.5));
  }, [routeMetrics, distanciaAteClienteKm]);

  const focusTarget = useMemo(() => {
    if (driverPos) return driverPos;
    return destinationPos;
  }, [driverPos, destinationPos]);

  const isRetirada = pedido.tipoEntrega === 'RETIRADA';
  const isProprio = pedido.entregadorOrigem === 'PROPRIO';

  const stepIndex =
    pedido.status === 'ENTREGUE'
      ? 3
      : pedido.status === 'EM_ENTREGA' || (isRetirada && pedido.status === 'PRONTO')
      ? 2
      : pedido.status === 'PRONTO' ||
        pedido.status === 'AGUARDANDO_ENTREGADOR' ||
        pedido.status === 'ACEITO'
      ? 1
      : 0;

  const timelineLabels = isRetirada
    ? ['Recebido', 'Preparando', 'Pronto p/ retirada', 'Retirado']
    : ['Recebido', 'Preparando', 'A caminho', 'Entregue'];

  return (
    <div className="rounded-2xl overflow-hidden border border-[#FFD6BA] bg-[#FFF0E6]/40">
      <div className="px-4 py-2.5 bg-[#FF6A00] text-white flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2.5 font-bold min-w-0">
          {entregador ? (
            <>
              <div className="w-8 h-8 rounded-full border-2 border-white bg-white/20 overflow-hidden flex items-center justify-center shrink-0">
                {entregador.fotoRosto ? (
                  <img
                    src={entregador.fotoRosto}
                    alt={entregador.nome}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Bike className="w-4 h-4 text-white" />
                )}
              </div>
              <div className="min-w-0">
                <span className="block truncate">
                  Entregador: <strong>{entregador.nome}</strong>
                </span>
                <span className="text-[11px] font-medium text-white/90 inline-flex items-center gap-1.5 truncate">
                  {driverPos && (
                    <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse shrink-0" />
                  )}
                  {pedido.status === 'EM_ENTREGA'
                    ? 'Localização ao vivo · A caminho do seu endereço'
                    : 'Designado para seu pedido'}
                </span>
              </div>
            </>
          ) : isRetirada ? (
            <>
              <Store className="w-4 h-4 text-white shrink-0" />
              <span>Retirar no local · FRETE GRÁTIS</span>
            </>
          ) : isProprio ? (
            <>
              <Bike className="w-4 h-4 text-white shrink-0" />
              <span>Entrega com entregador próprio da loja</span>
            </>
          ) : (
            <>
              <Bike className="w-4 h-4 text-white shrink-0" />
              <span>Aguardando entregador próximo à loja</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {distanciaAteClienteKm !== null && !isRetirada && (
            <span className="font-mono-num font-bold bg-white text-[#FF6A00] px-2 py-0.5 rounded-md">
              {distanciaAteClienteKm.toFixed(2)} km · ~{etaMinutos} min
            </span>
          )}
        </div>
      </div>

      {/* Linha do tempo do pedido */}
      <div className="px-4 py-2 bg-white border-b border-[#FFD6BA] grid grid-cols-4 gap-1 text-[10px] font-semibold text-center">
        {timelineLabels.map((label, idx) => (
          <div key={label} className="space-y-1">
            <div
              className={`h-1 rounded-full ${
                idx <= stepIndex ? 'bg-[#FF6A00]' : 'bg-[#FFF0E6]'
              }`}
            />
            <span
              className={
                idx <= stepIndex ? 'text-[#FF6A00]' : 'text-neutral-400'
              }
            >
              {label}
            </span>
          </div>
        ))}
      </div>

      <ClienteTrackingMapViewport
        initialCenter={initialCenter}
        focusTarget={focusTarget}
        isRetirada={isRetirada}
        loja={loja}
        entregador={entregador}
        driverPos={driverPos}
        destinationPos={destinationPos}
        distanciaAteClienteKm={distanciaAteClienteKm}
        onMetrics={setRouteMetrics}
      />
    </div>
  );
};

const TRACKING_OSM_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const TRACKING_CARTO_URL =
  'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png';

function escapeTrackingHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const LeafletTrackingMapFallback: React.FC<{
  initialCenter: { lat: number; lng: number };
  focusTarget: { lat: number; lng: number };
  isRetirada: boolean;
  loja?: Loja;
  entregador?: Entregador | null;
  driverPos: { lat: number; lng: number } | null;
  destinationPos: { lat: number; lng: number };
}> = ({
  initialCenter,
  focusTarget,
  isRetirada,
  loja,
  entregador,
  driverPos,
  destinationPos,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: [initialCenter.lat, initialCenter.lng],
      zoom: 15,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    let tileLayer = L.tileLayer(TRACKING_OSM_URL, {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19,
      subdomains: ['a', 'b', 'c'],
    }).addTo(map);

    let tileLoaded = 0;
    let tileErr = 0;
    let switched = false;
    const switchCarto = () => {
      if (switched || !mapRef.current) return;
      switched = true;
      map.removeLayer(tileLayer);
      tileLayer = L.tileLayer(TRACKING_CARTO_URL, {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        maxZoom: 19,
        subdomains: ['a', 'b', 'c', 'd'],
      }).addTo(map);
    };
    tileLayer.on('tileload', () => {
      tileLoaded += 1;
    });
    tileLayer.on('tileerror', () => {
      tileErr += 1;
      if (tileErr >= 3) switchCarto();
    });
    const watchdog = window.setTimeout(() => {
      if (tileLoaded === 0) switchCarto();
    }, 3500);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = group;

    const invalidate = () => {
      try {
        map.invalidateSize(true);
      } catch {
        // ignore
      }
    };
    const timers = [
      window.setTimeout(invalidate, 80),
      window.setTimeout(invalidate, 350),
      window.setTimeout(invalidate, 900),
    ];

    return () => {
      window.clearTimeout(watchdog);
      timers.forEach((t) => window.clearTimeout(t));
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const group = layerGroupRef.current;
    const map = mapRef.current;
    if (!group || !map) return;
    group.clearLayers();

    if (loja && Number.isFinite(loja.lat) && Number.isFinite(loja.lng)) {
      L.marker([loja.lat, loja.lng], {
        icon: L.divIcon({
          className: 'btm-leaflet-pin-icon',
          iconSize: [110, 44],
          iconAnchor: [55, 34],
          html: `<div style="display:flex;flex-direction:column;align-items:center;"><span style="background:#fff;color:#FF6A00;border:1.5px solid #FF6A00;font-size:10px;font-weight:800;padding:1px 6px;border-radius:6px;white-space:nowrap;">${escapeTrackingHtml(loja.nome)}</span><div style="width:14px;height:14px;border-radius:9999px;background:#FF6A00;border:2px solid #fff;margin-top:2px;"></div></div>`,
        }),
      }).addTo(group);
    }

    L.marker([destinationPos.lat, destinationPos.lng], {
      icon: L.divIcon({
        className: 'btm-leaflet-pin-icon',
        iconSize: [70, 44],
        iconAnchor: [35, 34],
        html: `<div style="display:flex;flex-direction:column;align-items:center;"><span style="background:#059669;color:#fff;font-size:10px;font-weight:800;padding:1px 6px;border-radius:6px;white-space:nowrap;">Você</span><div style="width:14px;height:14px;border-radius:9999px;background:#059669;border:2px solid #fff;margin-top:2px;"></div></div>`,
      }),
    }).addTo(group);

    if (entregador && driverPos) {
      L.marker([driverPos.lat, driverPos.lng], {
        icon: L.divIcon({
          className: 'btm-leaflet-pin-icon',
          iconSize: [120, 44],
          iconAnchor: [60, 34],
          html: `<div style="display:flex;flex-direction:column;align-items:center;"><span style="background:#FF6A00;color:#fff;font-size:10px;font-weight:800;padding:1px 6px;border-radius:6px;white-space:nowrap;">${escapeTrackingHtml(entregador.nome)}</span><div style="width:16px;height:16px;border-radius:9999px;background:#FF6A00;border:2px solid #fff;margin-top:2px;"></div></div>`,
        }),
      }).addTo(group);

      if (!isRetirada) {
        L.polyline(
          [
            [driverPos.lat, driverPos.lng],
            [destinationPos.lat, destinationPos.lng],
          ],
          { color: '#FF6A00', weight: 4, opacity: 0.9, dashArray: '8 6' }
        ).addTo(group);
      }
      map.panTo([driverPos.lat, driverPos.lng]);
    }
  }, [loja, entregador, driverPos, destinationPos, isRetirada]);

  return (
    <div
      style={{ height: '260px', width: '100%' }}
      className="h-[260px] w-full relative bg-[#E8ECEF]"
    >
      <div
        ref={containerRef}
        style={{ width: '100%', height: '100%' }}
        className="w-full h-full"
      />
      <button
        type="button"
        onClick={() => mapRef.current?.setView([focusTarget.lat, focusTarget.lng], 16)}
        className="absolute top-2.5 right-2.5 z-[500] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/95 hover:bg-white border border-[#FFD6BA] text-[#FF6A00] text-[11px] font-bold shadow cursor-pointer"
      >
        <Crosshair className="w-3.5 h-3.5" />
        Centralizar
      </button>
    </div>
  );
};

const GoogleTrackingMapView: React.FC<{
  initialCenter: { lat: number; lng: number };
  focusTarget: { lat: number; lng: number };
  isRetirada: boolean;
  loja?: Loja;
  entregador?: Entregador | null;
  driverPos: { lat: number; lng: number } | null;
  destinationPos: { lat: number; lng: number };
  distanciaAteClienteKm: number | null;
  onMetrics: (metrics: { distanceKm: number; durationMin: number } | null) => void;
  onFallbackToOsm: () => void;
}> = ({
  initialCenter,
  focusTarget,
  isRetirada,
  loja,
  entregador,
  driverPos,
  destinationPos,
  distanciaAteClienteKm,
  onMetrics,
  onFallbackToOsm,
}) => {
  const apiStatus = useApiLoadingStatus();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const tilesLoadedRef = useRef(false);
  const onFallbackRef = useRef(onFallbackToOsm);
  onFallbackRef.current = onFallbackToOsm;

  useEffect(() => {
    if (
      apiStatus === APILoadingStatus.FAILED ||
      apiStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      onFallbackRef.current();
    }
  }, [apiStatus]);

  useEffect(() => {
    const checkErr = () =>
      Boolean(wrapperRef.current?.querySelector('.gm-err-container, .gm-err-content'));

    const observer =
      typeof MutationObserver !== 'undefined' && wrapperRef.current
        ? new MutationObserver(() => {
            if (checkErr()) onFallbackRef.current();
          })
        : null;
    if (observer && wrapperRef.current) {
      observer.observe(wrapperRef.current, { childList: true, subtree: true });
    }

    const watchdog = window.setTimeout(() => {
      if (!tilesLoadedRef.current || checkErr()) {
        onFallbackRef.current();
      }
    }, 4500);

    return () => {
      observer?.disconnect();
      window.clearTimeout(watchdog);
    };
  }, []);

  const handleTilesLoaded = useCallback(() => {
    tilesLoadedRef.current = true;
  }, []);

  return (
    <div
      ref={wrapperRef}
      style={{ height: '260px', width: '100%' }}
      className="h-[260px] w-full relative bg-[#FFF0E6]"
    >
      <GoogleMap
        defaultCenter={initialCenter}
        defaultZoom={15}
        mapId="DEMO_MAP_ID"
        renderingType={RenderingType.RASTER}
        gestureHandling="greedy"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
        onTilesLoaded={handleTilesLoaded}
      >
        <LiveCameraFollower driverPos={driverPos} />
        {!isRetirada && driverPos && (
          <LiveDriverRoute
            origin={driverPos}
            destination={destinationPos}
            onMetrics={onMetrics}
          />
        )}

        <div className="absolute top-2.5 right-2.5 z-10">
          <RecenterButton target={focusTarget} />
        </div>

        {/* Loja */}
        {loja && (
          <AdvancedMarker
            position={{ lat: loja.lat, lng: loja.lng }}
            title={loja.nome}
          >
            <div className="flex flex-col items-center -translate-y-1/2">
              <span className="px-2 py-0.5 rounded bg-white border border-[#FF6A00] text-[10px] font-bold text-[#FF6A00] shadow mb-1">
                {loja.nome}
              </span>
              <div className="w-7 h-7 rounded-xl bg-white text-[#FF6A00] border-2 border-[#FF6A00] shadow flex items-center justify-center">
                <Store className="w-3.5 h-3.5" />
              </div>
            </div>
          </AdvancedMarker>
        )}

        {/* Destino Cliente */}
        <AdvancedMarker position={destinationPos} title="Seu endereço">
          <div className="flex flex-col items-center -translate-y-1/2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold shadow mb-1">
              Você
            </span>
            <div className="w-7 h-7 rounded-full bg-emerald-600 text-white border-2 border-white shadow flex items-center justify-center">
              <Home className="w-3.5 h-3.5" />
            </div>
          </div>
        </AdvancedMarker>

        {/* Motoboy ao Vivo */}
        {entregador && driverPos && (
          <AdvancedMarker position={driverPos} title={entregador.nome}>
            <div className="flex flex-col items-center -translate-y-1/2">
              <span className="px-2 py-0.5 rounded bg-[#FF6A00] text-white text-[10px] font-bold shadow mb-1 whitespace-nowrap">
                {entregador.nome}
                {distanciaAteClienteKm !== null
                  ? ` · ${distanciaAteClienteKm.toFixed(2)} km`
                  : ''}
              </span>
              <div className="relative flex items-center justify-center">
                <span className="absolute w-9 h-9 rounded-full bg-[#FF6A00]/35 animate-ping" />
                <div className="relative w-8 h-8 rounded-full bg-[#FF6A00] text-white border-2 border-white shadow-lg flex items-center justify-center">
                  <Bike className="w-4 h-4" />
                </div>
              </div>
            </div>
          </AdvancedMarker>
        )}
      </GoogleMap>
    </div>
  );
};

const ClienteTrackingMapViewport: React.FC<{
  initialCenter: { lat: number; lng: number };
  focusTarget: { lat: number; lng: number };
  isRetirada: boolean;
  loja?: Loja;
  entregador?: Entregador | null;
  driverPos: { lat: number; lng: number } | null;
  destinationPos: { lat: number; lng: number };
  distanciaAteClienteKm: number | null;
  onMetrics: (metrics: { distanceKm: number; durationMin: number } | null) => void;
}> = (props) => {
  const hasGoogleMapsKey = Boolean(
    (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim()
  );
  const [fallbackActive, setFallbackActive] = useState(!hasGoogleMapsKey);

  useEffect(() => {
    const onFallback = () => setFallbackActive(true);
    window.addEventListener('gmp-quota-exceeded', onFallback);
    window.addEventListener('gmp-map-fallback', onFallback);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', onFallback);
      window.removeEventListener('gmp-map-fallback', onFallback);
    };
  }, []);

  const activateFallback = useCallback(() => setFallbackActive(true), []);

  if (!hasGoogleMapsKey || fallbackActive) {
    return (
      <LeafletTrackingMapFallback
        initialCenter={props.initialCenter}
        focusTarget={props.focusTarget}
        isRetirada={props.isRetirada}
        loja={props.loja}
        entregador={props.entregador}
        driverPos={props.driverPos}
        destinationPos={props.destinationPos}
      />
    );
  }

  return (
    <GoogleTrackingMapView {...props} onFallbackToOsm={activateFallback} />
  );
};
