import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  APILoadingStatus,
  AdvancedMarker,
  Map as GoogleMap,
  RenderingType,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { AlertCircle, Bike, Crosshair, Home, Loader2, Store } from 'lucide-react';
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
import { isValidNonZeroCoords } from '../lib/geo-validation.ts';

interface MapPolylineHandle {
  setMap: (map: unknown) => void;
  setOptions: (options: Record<string, unknown>) => void;
}

interface ClienteTrackingMapProps {
  pedido: Pedido;
  loja?: Loja;
  entregador?: Entregador | null;
}

function quantizeCoordKey(coord: { lat: number; lng: number } | null): string {
  if (!coord || !Number.isFinite(coord.lat) || !Number.isFinite(coord.lng)) {
    return '';
  }
  // ~55 metros de precisão para evitar recálculos por micro-variações de GPS
  return `${Math.round(coord.lat * 2000) / 2000},${Math.round(coord.lng * 2000) / 2000}`;
}

function isQuotaError(err: unknown): boolean {
  const msg = String(err ?? '');
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('429') ||
    msg.includes('QuotaExceeded')
  );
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
      className="h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-bold inline-flex items-center gap-1 transition-colors shadow-sm cursor-pointer"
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
  }, [map, driverPos?.lat, driverPos?.lng]);

  return null;
};

interface LiveDriverRouteProps {
  origin: { lat: number; lng: number } | null;
  destination: { lat: number; lng: number };
  onMetrics?: (metrics: { distanceKm: number; durationMin: number } | null) => void;
}

type RouteComputeResult = {
  routes?: Array<{
    distanceMeters?: number;
    durationMillis?: number;
    createPolylines: () => MapPolylineHandle[];
  }>;
};

const LiveDriverRoute: React.FC<LiveDriverRouteProps> = ({
  origin,
  destination,
  onMetrics,
}) => {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');
  const mapsLib = useMapsLibrary('maps');

  const polylinesRef = useRef<MapPolylineHandle[]>([]);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: Promise<RouteComputeResult>;
  } | null>(null);
  const originRef = useRef(origin);
  const destinationRef = useRef(destination);
  const onMetricsRef = useRef(onMetrics);

  useEffect(() => {
    originRef.current = origin;
    destinationRef.current = destination;
    onMetricsRef.current = onMetrics;
  });

  const originKey = quantizeCoordKey(origin);
  const destinationKey = quantizeCoordKey(destination);

  useEffect(() => {
    if (!map || !originKey || !destinationKey) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;
      inFlightRef.current = null;
      onMetricsRef.current?.(null);
      return;
    }

    const requestKey = `${originKey}->${destinationKey}`;
    if (lastFetchedKeyRef.current === requestKey && polylinesRef.current.length > 0) {
      return;
    }

    let cancelled = false;
    const currentOrigin = originRef.current;
    const currentDestination = destinationRef.current;
    if (!currentOrigin) return;

    const clearPolylines = () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };

    const drawFallbackLine = () => {
      if (cancelled || !mapsLib) return;
      clearPolylines();
      const line = new mapsLib.Polyline({
        path: [currentOrigin, currentDestination],
        strokeColor: '#FF6A00',
        strokeOpacity: 0.85,
        strokeWeight: 4,
        geodesic: true,
        map,
      });
      polylinesRef.current = [line];
    };

    const RouteCtor = (
      routesLib as unknown as {
        Route?: {
          computeRoutes: (req: Record<string, unknown>) => Promise<RouteComputeResult>;
        };
      } | null
    )?.Route;

    if (!RouteCtor?.computeRoutes) {
      drawFallbackLine();
      return () => {
        cancelled = true;
      };
    }

    let activePromise: Promise<RouteComputeResult>;
    if (inFlightRef.current?.key === requestKey) {
      activePromise = inFlightRef.current.promise;
    } else {
      activePromise = RouteCtor.computeRoutes({
        origin: currentOrigin,
        destination: currentDestination,
        travelMode: 'DRIVING',
        fields: ['path', 'distanceMeters', 'durationMillis'],
      });
      inFlightRef.current = { key: requestKey, promise: activePromise };
    }

    activePromise
      .then((result) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        lastFetchedKeyRef.current = requestKey;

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
          onMetricsRef.current?.({ distanceKm, durationMin });
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        lastFetchedKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        drawFallbackLine();
      });

    return () => {
      cancelled = true;
    };
  }, [map, routesLib, mapsLib, originKey, destinationKey]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  return null;
};

const GoogleTrackingMapView: React.FC<{
  initialCenter: { lat: number; lng: number };
  focusTarget: { lat: number; lng: number };
  isRetirada: boolean;
  isDriverGoingToStore: boolean;
  loja?: Loja;
  entregador?: Entregador | null;
  driverPos: { lat: number; lng: number } | null;
  destinationPos: { lat: number; lng: number };
  routeDestination: { lat: number; lng: number };
  distanciaAteClienteKm: number | null;
  onMetrics: (metrics: { distanceKm: number; durationMin: number } | null) => void;
}> = ({
  initialCenter,
  focusTarget,
  isRetirada,
  isDriverGoingToStore,
  loja,
  entregador,
  driverPos,
  destinationPos,
  routeDestination,
  distanciaAteClienteKm,
  onMetrics,
}) => {
  const apiStatus = useApiLoadingStatus();
  const isFailed =
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE;
  const isLoading =
    apiStatus === APILoadingStatus.LOADING ||
    apiStatus === APILoadingStatus.NOT_LOADED;

  return (
    <div
      style={{ height: '260px', width: '100%' }}
      className="h-[260px] w-full relative bg-[#FFF0E6]"
    >
      {isFailed ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#FFF8F3] gap-1.5">
          <AlertCircle className="w-5 h-5 text-[#FF6A00]" />
          <p className="text-xs font-extrabold text-neutral-900">
            Não foi possível carregar o Google Maps agora.
          </p>
          <p className="text-[11px] text-neutral-600">
            Verifique sua conexão com a internet para acompanhar o mapa ao vivo.
          </p>
        </div>
      ) : (
        <>
          <GoogleMap
            defaultCenter={initialCenter}
            defaultZoom={15}
            mapId="DEMO_MAP_ID"
            renderingType={RenderingType.RASTER}
            gestureHandling="greedy"
            mapTypeControl={false}
            streetViewControl={false}
            fullscreenControl={false}
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            style={{ width: '100%', height: '100%' }}
          >
            <LiveCameraFollower driverPos={driverPos} />
            {!isRetirada && driverPos && (
              <LiveDriverRoute
                origin={driverPos}
                destination={routeDestination}
                onMetrics={onMetrics}
              />
            )}

            <div className="absolute top-2.5 right-2.5 z-10">
              <RecenterButton target={focusTarget} />
            </div>

            {/* Loja */}
            {loja && isValidNonZeroCoords(loja.lat, loja.lng) && (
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
                      ? ` · ${distanciaAteClienteKm.toFixed(2)} km ${
                          isDriverGoingToStore ? 'até a loja' : 'até você'
                        }`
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

          {isLoading && (
            <div className="absolute inset-0 z-[15] flex flex-col items-center justify-center bg-[#FFF8F3]/85 backdrop-blur-[1px] gap-1.5 pointer-events-none">
              <Loader2 className="w-5 h-5 text-[#FF6A00] animate-spin" />
              <span className="text-[11px] font-bold text-neutral-700">
                Carregando Google Maps...
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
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
      isValidNonZeroCoords(liveDriverGps.lat, liveDriverGps.lng)
    ) {
      return { lat: Number(liveDriverGps.lat), lng: Number(liveDriverGps.lng) };
    }
    if (entregador && isValidNonZeroCoords(entregador.lat, entregador.lng)) {
      return { lat: Number(entregador.lat), lng: Number(entregador.lng) };
    }
    return null;
  }, [liveDriverGps, entregador]);

  const validLojaPos = useMemo(
    () =>
      loja && isValidNonZeroCoords(loja.lat, loja.lng)
        ? { lat: Number(loja.lat), lng: Number(loja.lng) }
        : null,
    [loja?.lat, loja?.lng]
  );

  const destinationPos = useMemo(() => {
    if (isValidNonZeroCoords(pedido.destinoLat, pedido.destinoLng)) {
      return { lat: Number(pedido.destinoLat), lng: Number(pedido.destinoLng) };
    }
    return validLojaPos ?? ALEGRE_ES_CENTER;
  }, [pedido.destinoLat, pedido.destinoLng, validLojaPos]);

  const initialCenter = useMemo(() => {
    if (driverPos) {
      return driverPos;
    }
    if (validLojaPos) {
      return {
        lat: (validLojaPos.lat + destinationPos.lat) / 2,
        lng: (validLojaPos.lng + destinationPos.lng) / 2,
      };
    }
    return destinationPos;
  }, [driverPos, validLojaPos, destinationPos]);

  const isRetirada = pedido.tipoEntrega === 'RETIRADA';
  const isProprio = pedido.entregadorOrigem === 'PROPRIO';
  const isOutForCustomer =
    pedido.status === 'EM_ENTREGA' &&
    (Boolean(pedido.coletadoLojaEm) || isProprio);
  const isDriverGoingToStore =
    pedido.status === 'EM_ENTREGA' && !isOutForCustomer && !isRetirada;

  const activeRouteTarget = useMemo(() => {
    if (isDriverGoingToStore && validLojaPos) {
      return validLojaPos;
    }
    return destinationPos;
  }, [isDriverGoingToStore, validLojaPos, destinationPos]);

  const distanciaAteClienteKm = useMemo(() => {
    if (routeMetrics) return routeMetrics.distanceKm;
    if (!driverPos) return null;
    return haversineKm(
      driverPos.lat,
      driverPos.lng,
      activeRouteTarget.lat,
      activeRouteTarget.lng
    );
  }, [routeMetrics, driverPos, activeRouteTarget.lat, activeRouteTarget.lng]);

  const etaMinutos = useMemo(() => {
    if (routeMetrics) return routeMetrics.durationMin;
    if (distanciaAteClienteKm === null) return null;
    return Math.max(1, Math.round(distanciaAteClienteKm * 3.5));
  }, [routeMetrics, distanciaAteClienteKm]);

  const focusTarget = useMemo(() => {
    if (driverPos) return driverPos;
    return activeRouteTarget;
  }, [driverPos, activeRouteTarget]);

  const hasGoogleMapsKey = Boolean(
    (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim()
  );

  const stepIndex =
    pedido.status === 'ENTREGUE'
      ? 3
      : isOutForCustomer || (isRetirada && pedido.status === 'PRONTO')
      ? 2
      : pedido.status === 'PRONTO' ||
        pedido.status === 'AGUARDANDO_ENTREGADOR' ||
        pedido.status === 'EM_ENTREGA' ||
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
                  {isOutForCustomer
                    ? 'Localização ao vivo · A caminho do seu endereço'
                    : isDriverGoingToStore
                    ? pedido.chegouLojaEm
                      ? 'Localização ao vivo · Na loja aguardando retirada'
                      : 'Localização ao vivo · Indo buscar seu pedido na loja'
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
              {isDriverGoingToStore
                ? pedido.chegouLojaEm
                  ? 'Na loja'
                  : `Indo à loja · ${distanciaAteClienteKm.toFixed(2)} km · ~${etaMinutos} min`
                : `${distanciaAteClienteKm.toFixed(2)} km · ~${etaMinutos} min`}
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

      {hasGoogleMapsKey ? (
        <GoogleTrackingMapView
          initialCenter={initialCenter}
          focusTarget={focusTarget}
          isRetirada={isRetirada}
          isDriverGoingToStore={isDriverGoingToStore}
          loja={loja}
          entregador={entregador}
          driverPos={driverPos}
          destinationPos={destinationPos}
          routeDestination={activeRouteTarget}
          distanciaAteClienteKm={distanciaAteClienteKm}
          onMetrics={setRouteMetrics}
        />
      ) : (
        <div
          style={{ height: '260px', width: '100%' }}
          className="h-[260px] w-full flex flex-col items-center justify-center p-4 text-center bg-[#FFF8F3] gap-1.5"
        >
          <AlertCircle className="w-5 h-5 text-[#FF6A00]" />
          <p className="text-xs font-extrabold text-neutral-900">
            Google Maps indisponível neste ambiente.
          </p>
        </div>
      )}
    </div>
  );
};
