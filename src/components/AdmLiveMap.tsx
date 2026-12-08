import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  RenderingType,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Crosshair,
  MapPin,
  Navigation,
  Radio,
  RefreshCw,
  Store,
} from 'lucide-react';
import {
  Entregador,
  Loja,
  MAX_DISPATCH_RADIUS_KM,
  haversineKm,
} from '../types/btm.ts';
import {
  FirestoreDriverGpsDoc,
  subscribeOnlineDriversFirestore,
} from '../lib/firestore-gps.ts';
import {
  DRIVER_ONLINE_HEARTBEAT_TTL_MS,
  formatGpsElapsed,
  hasRealDriverGpsCoords,
  isDriverHeartbeatFresh,
  isLegacyStorePlaceholderCoords,
  parseTimestampToMs,
} from '../lib/geo-validation.ts';

// Centro neutro do Brasil usado SOMENTE quando ainda não há nenhuma loja nem entregador real no mapa
const BRAZIL_NEUTRAL_CENTER = { lat: -14.235, lng: -51.9253 } as const;
const BRAZIL_NEUTRAL_ZOOM = 4;
const ADM_OSM_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const ADM_CARTO_URL =
  'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png';

function escapeAdmHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const LeafletAdmLiveFallback: React.FC<{
  initialCenter: { lat: number; lng: number };
  initialZoom: number;
  lojas: Loja[];
  drivers: RankedDriverEntry[];
  activeLoja: Loja | null;
  focusTarget: { lat: number; lng: number; zoom?: number } | null;
}> = ({ initialCenter, initialZoom, lojas, drivers, activeLoja, focusTarget }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const groupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: [initialCenter.lat, initialCenter.lng],
      zoom: initialZoom,
      zoomControl: true,
      attributionControl: false,
    });

    let loadedTiles = 0;
    const osm = L.tileLayer(ADM_OSM_URL, { maxZoom: 19 });
    osm.on('tileload', () => {
      loadedTiles += 1;
    });
    osm.addTo(map);

    const tileTimer = window.setTimeout(() => {
      if (loadedTiles === 0 && mapRef.current) {
        map.removeLayer(osm);
        L.tileLayer(ADM_CARTO_URL, { maxZoom: 19 }).addTo(map);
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
  }, [initialCenter.lat, initialCenter.lng, initialZoom]);

  useEffect(() => {
    if (focusTarget && mapRef.current) {
      mapRef.current.setView(
        [focusTarget.lat, focusTarget.lng],
        focusTarget.zoom ?? 14
      );
    }
  }, [focusTarget]);

  useEffect(() => {
    const map = mapRef.current;
    const group = groupRef.current;
    if (!map || !group) return;
    group.clearLayers();

    const pts: [number, number][] = [];

    if (activeLoja) {
      L.circle([activeLoja.lat, activeLoja.lng], {
        radius: MAX_DISPATCH_RADIUS_KM * 1000,
        color: '#FF6A00',
        weight: 1.5,
        fillColor: '#FF6A00',
        fillOpacity: 0.08,
      }).addTo(group);
    }

    lojas.forEach((loja) => {
      pts.push([loja.lat, loja.lng]);
      L.marker([loja.lat, loja.lng], {
        icon: L.divIcon({
          className: '',
          html: `<div style="transform:translate(-50%,-80%);display:flex;flex-direction:column;align-items:center;"><span style="background:#fff;border:1px solid #FF6A00;color:#FF6A00;font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;white-space:nowrap;">${escapeAdmHtml(loja.nome)}</span><div style="width:12px;height:12px;border-radius:4px;background:#fff;border:3px solid #FF6A00;margin-top:2px;"></div></div>`,
          iconSize: [0, 0],
        }),
      }).addTo(group);
    });

    drivers.forEach((entry) => {
      const { entregador } = entry;
      pts.push([entregador.lat, entregador.lng]);
      L.marker([entregador.lat, entregador.lng], {
        icon: L.divIcon({
          className: '',
          html: `<div style="transform:translate(-50%,-80%);display:flex;flex-direction:column;align-items:center;"><span style="background:#FF6A00;color:#fff;font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;white-space:nowrap;">${escapeAdmHtml(entregador.nome)}</span><div style="width:14px;height:14px;border-radius:9999px;background:#FF6A00;border:2px solid #fff;margin-top:2px;"></div></div>`,
          iconSize: [0, 0],
        }),
      }).addTo(group);
    });

    if (pts.length > 1 && !focusTarget) {
      map.fitBounds(L.latLngBounds(pts), { padding: [40, 40], maxZoom: 15 });
    } else if (pts.length === 1 && !focusTarget) {
      map.setView(pts[0], 14);
    }
  }, [lojas, drivers, activeLoja, focusTarget]);

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%' }}
      className="w-full h-full bg-[#FFF0E6]"
    />
  );
};

interface AdmLiveMapProps {
  lojas: Loja[];
  entregadores: Entregador[];
  onRefresh?: () => Promise<void>;
  onSyncStoreLocations?: () => Promise<{
    syncedCount: number;
    unresolvedIds: number[];
    updatedLojaIds: number[];
  } | null>;
}

interface AdmLiveDriverEntry {
  id: number;
  nome: string;
  veiculo: string;
  status: string;
  gpsAtivo: boolean;
  lat: number;
  lng: number;
  updatedAtMs: number | null;
  source: 'firestore' | 'servidor';
}

interface RankedDriverEntry {
  entregador: AdmLiveDriverEntry;
  distKm: number | null;
  refLojaNome: string | null;
}

type MarkerAnchor = ReturnType<typeof useAdvancedMarkerRef>[1];

function formatSyncAge(updatedAtMs: number | null, nowMs: number): string {
  return formatGpsElapsed(updatedAtMs, nowMs) ?? 'agora mesmo';
}

interface RadiusCircleProps {
  center: { lat: number; lng: number } | null;
  radiusMeters: number;
}

const RadiusCircle: React.FC<RadiusCircleProps> = ({ center, radiusMeters }) => {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');

  useEffect(() => {
    if (!map || !mapsLib || !center) return;
    const circle = new mapsLib.Circle({
      map,
      center,
      radius: radiusMeters,
      strokeColor: '#FF6A00',
      strokeOpacity: 0.65,
      strokeWeight: 1.5,
      fillColor: '#FF6A00',
      fillOpacity: 0.07,
      clickable: false,
    });
    return () => {
      circle.setMap(null);
    };
  }, [map, mapsLib, center, radiusMeters]);

  return null;
};

interface StorePinProps {
  loja: Loja;
  isSelected: boolean;
  onSelect: (loja: Loja, marker: MarkerAnchor) => void;
}

const StorePin: React.FC<StorePinProps> = ({ loja, isSelected, onSelect }) => {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <AdvancedMarker
      ref={markerRef}
      position={{ lat: loja.lat, lng: loja.lng }}
      title={`${loja.nome} · ${loja.cidade || loja.endereco}`}
      onClick={() => onSelect(loja, marker)}
    >
      <div className="flex flex-col items-center -translate-y-1/2 cursor-pointer select-none">
        <div
          className={`px-2 py-0.5 rounded-md text-[10px] font-bold shadow mb-1 whitespace-nowrap flex items-center gap-1 border ${
            isSelected
              ? 'bg-neutral-900 text-white border-white'
              : 'bg-[#FF6A00] text-white border-white/80'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              loja.ativa ? 'bg-emerald-300' : 'bg-neutral-300'
            }`}
          />
          <span>{loja.nome}</span>
        </div>
        <div
          className={`w-7 h-7 rounded-xl border-2 border-white shadow-md flex items-center justify-center text-white ${
            loja.ativa ? 'bg-[#FF6A00]' : 'bg-neutral-600'
          }`}
        >
          <Store className="w-3.5 h-3.5" />
        </div>
      </div>
    </AdvancedMarker>
  );
};

interface CourierPinProps {
  entry: RankedDriverEntry;
  isSelected: boolean;
  onSelect: (entry: RankedDriverEntry, marker: MarkerAnchor) => void;
}

const CourierPin: React.FC<CourierPinProps> = ({
  entry,
  isSelected,
  onSelect,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const { entregador, distKm } = entry;
  const isInRoute = entregador.status === 'EM_ROTA';

  return (
    <AdvancedMarker
      ref={markerRef}
      position={{ lat: entregador.lat, lng: entregador.lng }}
      title={
        distKm !== null
          ? `${entregador.nome} · ${isInRoute ? 'EM ROTA' : 'ONLINE'} · ${distKm.toFixed(2)} km`
          : `${entregador.nome} · ${isInRoute ? 'EM ROTA' : 'ONLINE'}`
      }
      onClick={() => onSelect(entry, marker)}
    >
      <div className="flex flex-col items-center -translate-y-1/2 cursor-pointer select-none">
        <div
          className={`px-2.5 py-1 rounded-lg shadow-md border text-[11px] font-bold whitespace-nowrap mb-1 inline-flex items-center gap-1.5 ${
            isSelected
              ? isInRoute
                ? 'bg-[#FF6A00] text-white border-white'
                : 'bg-emerald-600 text-white border-white'
              : isInRoute
              ? 'bg-white text-neutral-900 border-[#FF6A00]'
              : 'bg-white text-neutral-900 border-emerald-500'
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              isSelected
                ? 'bg-white'
                : isInRoute
                ? 'bg-[#FF6A00]'
                : 'bg-emerald-500'
            }`}
          />
          <span>{entregador.nome}</span>
          {distKm !== null && (
            <>
              <span className="opacity-40">·</span>
              <span
                className={`font-mono-num ${
                  isSelected ? 'text-white' : 'text-[#FF6A00]'
                }`}
              >
                {distKm.toFixed(2)} km
              </span>
            </>
          )}
        </div>

        <div className="relative flex items-center justify-center">
          <span
            className={`absolute w-8 h-8 rounded-full animate-ping ${
              isInRoute ? 'bg-[#FF6A00]/35' : 'bg-emerald-500/35'
            }`}
          />
          <span
            className={`relative w-4 h-4 rounded-full border-2 border-white shadow-md ${
              isInRoute ? 'bg-[#FF6A00]' : 'bg-emerald-500'
            }`}
          />
        </div>
      </div>
    </AdvancedMarker>
  );
};

interface MapCameraControllerProps {
  points: Array<{ lat: number; lng: number }>;
  focusTarget: { lat: number; lng: number; zoom?: number; tick: number } | null;
  fitTick: number;
}

const MapCameraController: React.FC<MapCameraControllerProps> = ({
  points,
  focusTarget,
  fitTick,
}) => {
  const map = useMap();
  const coreLib = useMapsLibrary('core');
  const didInitialFitRef = useRef(false);

  // Enquadra automaticamente todas as lojas e entregadores reais assim que carregam ou ao trocar filtro
  useEffect(() => {
    if (!map || !coreLib || points.length === 0) return;
    if (didInitialFitRef.current && fitTick === 0) return;

    didInitialFitRef.current = true;
    if (points.length === 1) {
      map.panTo(points[0]);
      map.setZoom(14);
      return;
    }

    const bounds = new coreLib.LatLngBounds();
    for (const pt of points) {
      bounds.extend(pt);
    }
    map.fitBounds(bounds, { top: 64, right: 48, bottom: 48, left: 48 });

    // Evita zoom excessivo quando todos os pontos estão muito próximos
    const listener = map.addListener('idle', () => {
      const z = map.getZoom();
      if (typeof z === 'number' && z > 16) {
        map.setZoom(16);
      }
      listener.remove();
    });
  }, [map, coreLib, points, fitTick]);

  // Foco manual ao clicar em uma loja ou entregador na lista
  useEffect(() => {
    if (!map || !focusTarget) return;
    map.panTo({ lat: focusTarget.lat, lng: focusTarget.lng });
    if (focusTarget.zoom) {
      map.setZoom(focusTarget.zoom);
    }
  }, [map, focusTarget]);

  return null;
};

export const AdmLiveMap: React.FC<AdmLiveMapProps> = ({
  lojas,
  entregadores,
  onRefresh,
  onSyncStoreLocations,
}) => {
  // 0 = Todas as lojas cadastradas + todos os entregadores ONLINE reais
  const [refLojaId, setRefLojaId] = useState<number>(0);
  const [sidebarTab, setSidebarTab] = useState<'ENTREGADORES' | 'LOJAS'>('ENTREGADORES');
  const [fitTick, setFitTick] = useState<number>(0);
  const [focusTarget, setFocusTarget] = useState<{
    lat: number;
    lng: number;
    zoom?: number;
    tick: number;
  } | null>(null);
  const [selectedCourier, setSelectedCourier] = useState<{
    id: number;
    marker: MarkerAnchor;
  } | null>(null);
  const [selectedStore, setSelectedStore] = useState<{
    id: number;
    marker: MarkerAnchor;
  } | null>(null);
  const [firestoreDrivers, setFirestoreDrivers] = useState<
    Record<number, FirestoreDriverGpsDoc>
  >({});
  const [syncingGeo, setSyncingGeo] = useState(false);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const autoSyncedOnceRef = useRef(false);

  // Atualiza relógio de "há Xs" para telemetria ao vivo
  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 5000);
    return () => window.clearInterval(id);
  }, []);

  // Assina em tempo real os entregadores ONLINE no Firestore (entregadores/{id})
  useEffect(() => {
    return subscribeOnlineDriversFirestore((byId) => {
      setFirestoreDrivers(byId);
    });
  }, []);

  // Mantém lojas cadastradas e status dos entregadores em sincronia periódica com o servidor
  useEffect(() => {
    if (!onRefresh) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void onRefresh().catch(() => {});
      }
    }, 10000);
    return () => window.clearInterval(id);
  }, [onRefresh]);

  // Separa lojas com coordenadas reais de lojas antigas que ainda estavam com placeholder de Alegre ou (0, 0)
  const { realLojas, pendingGeoLojas } = useMemo(() => {
    const valid: Loja[] = [];
    const pending: Loja[] = [];
    for (const loja of lojas) {
      if (
        isLegacyStorePlaceholderCoords({
          lat: loja.lat,
          lng: loja.lng,
          cidade: loja.cidade,
          endereco: loja.endereco,
        })
      ) {
        pending.push(loja);
      } else {
        valid.push(loja);
      }
    }
    return { realLojas: valid, pendingGeoLojas: pending };
  }, [lojas]);

  const handleSyncNow = useCallback(async () => {
    if (syncingGeo) return;
    setSyncingGeo(true);
    try {
      if (onSyncStoreLocations) {
        await onSyncStoreLocations();
      }
      if (onRefresh) {
        await onRefresh();
      }
      setFitTick((t) => t + 1);
    } finally {
      setSyncingGeo(false);
    }
  }, [syncingGeo, onSyncStoreLocations, onRefresh]);

  // Se houver lojas cadastradas ainda com o antigo placeholder de Alegre, geocodifica automaticamente 1x
  useEffect(() => {
    if (
      autoSyncedOnceRef.current ||
      pendingGeoLojas.length === 0 ||
      !onSyncStoreLocations
    ) {
      return;
    }
    autoSyncedOnceRef.current = true;
    void (async () => {
      setSyncingGeo(true);
      try {
        const res = await onSyncStoreLocations();
        if (res && res.syncedCount > 0 && onRefresh) {
          await onRefresh();
          setFitTick((t) => t + 1);
        }
      } finally {
        setSyncingGeo(false);
      }
    })();
  }, [pendingGeoLojas.length, onSyncStoreLocations, onRefresh]);

  // Garante que a loja selecionada ainda existe na lista de lojas reais
  const activeLoja = useMemo(() => {
    if (refLojaId === 0) return null;
    return realLojas.find((l) => l.id === refLojaId) ?? null;
  }, [realLojas, refLojaId]);

  // Mescla entregadores reais do servidor com telemetria ao vivo do Firestore,
  // exibindo SOMENTE quem está realmente ONLINE com batimento recente de GPS
  // (<= 75s). Nunca mantém entregador desligado/fechado "preso" na última posição.
  const realOnlineDrivers = useMemo<AdmLiveDriverEntry[]>(() => {
    const list: AdmLiveDriverEntry[] = [];

    for (const ent of entregadores) {
      if (ent.status === 'RESERVA') continue;

      const live = firestoreDrivers[ent.id];
      const serverUpdatedMs = parseTimestampToMs(ent.gpsUpdatedAt);
      const firestoreUpdatedMs = live?.atualizadoEmMs ?? null;

      const firestoreIsFresh = Boolean(
        live &&
          live.online &&
          firestoreUpdatedMs !== null &&
          isDriverHeartbeatFresh(
            firestoreUpdatedMs,
            nowMs,
            DRIVER_ONLINE_HEARTBEAT_TTL_MS
          ) &&
          hasRealDriverGpsCoords({
            lat: live.lat,
            lng: live.lng,
            gpsAtivo: true,
            firestoreUpdatedMs,
          })
      );

      const serverIsFresh = Boolean(
        (ent.status === 'ONLINE' || ent.status === 'EM_ROTA') &&
          ent.gpsAtivo &&
          serverUpdatedMs !== null &&
          isDriverHeartbeatFresh(
            serverUpdatedMs,
            nowMs,
            DRIVER_ONLINE_HEARTBEAT_TTL_MS
          ) &&
          hasRealDriverGpsCoords({
            lat: ent.lat,
            lng: ent.lng,
            gpsAtivo: ent.gpsAtivo,
            gpsUpdatedAt: ent.gpsUpdatedAt,
          })
      );

      // Se o servidor já registrou desligamento explícito (OFFLINE / gpsAtivo=false)
      // em momento igual ou posterior ao Firestore, respeita o desligamento imediatamente.
      const serverExplicitlyOffline =
        !ent.gpsAtivo &&
        ent.status === 'OFFLINE' &&
        (firestoreUpdatedMs === null ||
          (serverUpdatedMs !== null && serverUpdatedMs >= firestoreUpdatedMs - 3000));

      if (serverExplicitlyOffline) continue;

      if (
        firestoreIsFresh &&
        live &&
        (!serverIsFresh || (firestoreUpdatedMs ?? 0) >= (serverUpdatedMs ?? 0))
      ) {
        list.push({
          id: ent.id,
          nome: ent.nome,
          veiculo: ent.veiculo || ent.tipoVeiculo || 'Moto',
          status: ent.status === 'EM_ROTA' ? 'EM_ROTA' : 'ONLINE',
          gpsAtivo: true,
          lat: live.lat,
          lng: live.lng,
          updatedAtMs: firestoreUpdatedMs,
          source: 'firestore',
        });
      } else if (serverIsFresh && ent.lat !== null && ent.lng !== null) {
        list.push({
          id: ent.id,
          nome: ent.nome,
          veiculo: ent.veiculo || ent.tipoVeiculo || 'Moto',
          status: ent.status === 'EM_ROTA' ? 'EM_ROTA' : 'ONLINE',
          gpsAtivo: true,
          lat: ent.lat,
          lng: ent.lng,
          updatedAtMs: serverUpdatedMs,
          source: 'servidor',
        });
      }
    }

    return list;
  }, [entregadores, firestoreDrivers, nowMs]);

  // Calcula distância real até a loja selecionada (ou até a loja cadastrada mais próxima quando em "Todas as lojas")
  const { visibleDrivers, outsideRadiusCount } = useMemo(() => {
    if (activeLoja) {
      const within: RankedDriverEntry[] = [];
      let outside = 0;
      for (const ent of realOnlineDrivers) {
        const distKm = haversineKm(
          activeLoja.lat,
          activeLoja.lng,
          ent.lat,
          ent.lng
        );
        if (distKm <= MAX_DISPATCH_RADIUS_KM) {
          within.push({
            entregador: ent,
            distKm,
            refLojaNome: activeLoja.nome,
          });
        } else {
          outside += 1;
        }
      }
      within.sort((a, b) => (a.distKm ?? 0) - (b.distKm ?? 0));
      return { visibleDrivers: within, outsideRadiusCount: outside };
    }

    const allRanked: RankedDriverEntry[] = realOnlineDrivers.map((ent) => {
      if (realLojas.length === 0) {
        return { entregador: ent, distKm: null, refLojaNome: null };
      }
      let bestLoja = realLojas[0];
      let bestDist = haversineKm(bestLoja.lat, bestLoja.lng, ent.lat, ent.lng);
      for (let i = 1; i < realLojas.length; i += 1) {
        const d = haversineKm(
          realLojas[i].lat,
          realLojas[i].lng,
          ent.lat,
          ent.lng
        );
        if (d < bestDist) {
          bestDist = d;
          bestLoja = realLojas[i];
        }
      }
      return {
        entregador: ent,
        distKm: bestDist,
        refLojaNome: bestLoja.nome,
      };
    });

    allRanked.sort((a, b) => {
      if (a.distKm === null && b.distKm === null) return a.entregador.nome.localeCompare(b.entregador.nome);
      if (a.distKm === null) return 1;
      if (b.distKm === null) return -1;
      return a.distKm - b.distKm;
    });

    return { visibleDrivers: allRanked, outsideRadiusCount: 0 };
  }, [realOnlineDrivers, activeLoja, realLojas]);

  // Pontos reais usados para auto-enquadrar o mapa (sem nenhum exemplo/Alegre fixo)
  const allMapPoints = useMemo(() => {
    const pts: Array<{ lat: number; lng: number }> = [];
    if (activeLoja) {
      pts.push({ lat: activeLoja.lat, lng: activeLoja.lng });
    } else {
      for (const l of realLojas) {
        pts.push({ lat: l.lat, lng: l.lng });
      }
    }
    for (const d of visibleDrivers) {
      pts.push({ lat: d.entregador.lat, lng: d.entregador.lng });
    }
    return pts;
  }, [activeLoja, realLojas, visibleDrivers]);

  const selectedLiveEntry = useMemo(() => {
    if (!selectedCourier) return null;
    return (
      visibleDrivers.find((item) => item.entregador.id === selectedCourier.id) ??
      null
    );
  }, [selectedCourier, visibleDrivers]);

  // Fecha o InfoWindow automaticamente caso o entregador fique OFFLINE
  useEffect(() => {
    if (selectedCourier && !selectedLiveEntry) {
      setSelectedCourier(null);
    }
  }, [selectedCourier, selectedLiveEntry]);

  const inRouteOnlineCount = useMemo(
    () => realOnlineDrivers.filter((d) => d.status === 'EM_ROTA').length,
    [realOnlineDrivers]
  );

  const selectedStoreEntry = useMemo(() => {
    if (!selectedStore) return null;
    return realLojas.find((l) => l.id === selectedStore.id) ?? null;
  }, [selectedStore, realLojas]);

  const onlineCountNearStore = useCallback(
    (loja: Loja) =>
      realOnlineDrivers.filter(
        (d) => haversineKm(loja.lat, loja.lng, d.lat, d.lng) <= MAX_DISPATCH_RADIUS_KM
      ).length,
    [realOnlineDrivers]
  );

  const initialCenter = useMemo(() => {
    if (activeLoja) return { lat: activeLoja.lat, lng: activeLoja.lng };
    if (realLojas.length > 0) return { lat: realLojas[0].lat, lng: realLojas[0].lng };
    if (realOnlineDrivers.length > 0) {
      return { lat: realOnlineDrivers[0].lat, lng: realOnlineDrivers[0].lng };
    }
    return BRAZIL_NEUTRAL_CENTER;
  }, [activeLoja, realLojas, realOnlineDrivers]);

  const initialZoom =
    allMapPoints.length > 0 ? 13 : BRAZIL_NEUTRAL_ZOOM;

  return (
    <div className="bg-white border border-[#FFD6BA] rounded-2xl overflow-hidden shadow-xs">
      <div className="px-4 sm:px-5 py-3.5 bg-gradient-to-r from-[#FFF4EB] via-[#FFF8F2] to-white border-b border-[#FFD6BA] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                realOnlineDrivers.length > 0
                  ? 'bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.18)]'
                  : 'bg-slate-300'
              }`}
            />
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight">
              Mapa Operacional em Tempo Real
            </h2>
            <span
              className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                realOnlineDrivers.length > 0
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              {realOnlineDrivers.length > 0
                ? `${realOnlineDrivers.length} online agora`
                : '0 online'}
            </span>
            {inRouteOnlineCount > 0 && (
              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-orange-50 text-[#FF6A00] border border-orange-200">
                {inRouteOnlineCount} em rota
              </span>
            )}
          </div>
          <p className="text-xs text-slate-600 mt-1">
            {activeLoja
              ? `Raio de ${MAX_DISPATCH_RADIUS_KM} km ao redor de ${activeLoja.nome} (${activeLoja.cidade || activeLoja.endereco}) · Somente entregadores com GPS ativo agora.`
              : `${realLojas.length} loja(s) mapeada(s) · Exibe apenas entregadores com GPS ativo em tempo real.`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-[#FF6A00] whitespace-nowrap">
              Visualizar:
            </label>
            <select
              value={refLojaId}
              onChange={(e) => {
                const nextId = Number(e.target.value);
                setRefLojaId(nextId);
                setSelectedCourier(null);
                setSelectedStore(null);
                if (nextId === 0) {
                  setFitTick((t) => t + 1);
                } else {
                  const found = realLojas.find((l) => l.id === nextId);
                  if (found) {
                    setFocusTarget({
                      lat: found.lat,
                      lng: found.lng,
                      zoom: 13,
                      tick: Date.now(),
                    });
                  }
                }
              }}
              className="h-9 px-3 rounded-xl border border-[#FFD6BA] text-xs font-semibold bg-white text-neutral-800 focus:outline-none focus:border-[#FF6A00] max-w-[230px]"
            >
              <option value={0}>
                Todas as lojas reais ({realLojas.length})
              </option>
              {realLojas.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.nome}
                  {l.cidade ? ` · ${l.cidade}` : ''}
                </option>
              ))}
            </select>
          </div>

          {allMapPoints.length > 0 && (
            <button
              type="button"
              onClick={() => setFitTick((t) => t + 1)}
              className="h-9 px-3 rounded-xl border border-[#FFD6BA] bg-white hover:bg-[#FFF8F2] text-xs font-bold text-neutral-700 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              title="Enquadrar todas as lojas e entregadores reais"
            >
              <Crosshair className="w-3.5 h-3.5 text-[#FF6A00]" />
              Enquadrar
            </button>
          )}

          <button
            type="button"
            onClick={() => void handleSyncNow()}
            disabled={syncingGeo}
            className="h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${syncingGeo ? 'animate-spin' : ''}`}
            />
            {syncingGeo ? 'Sincronizando...' : 'Sincronizar'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Map Viewport */}
        <div className="lg:col-span-8 h-[460px] relative bg-[#FFF0E6]">
          {Boolean((import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim()) ? (
          <GoogleMap
            defaultCenter={initialCenter}
            defaultZoom={initialZoom}
            mapId="DEMO_MAP_ID"
            renderingType={RenderingType.RASTER}
            gestureHandling="greedy"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            style={{ width: '100%', height: '100%' }}
          >
            <MapCameraController
              points={allMapPoints}
              focusTarget={focusTarget}
              fitTick={fitTick}
            />

            {/* Círculo de 12 km quando uma loja específica está selecionada */}
            <RadiusCircle
              center={
                activeLoja
                  ? { lat: activeLoja.lat, lng: activeLoja.lng }
                  : null
              }
              radiusMeters={MAX_DISPATCH_RADIUS_KM * 1000}
            />

            {/* Lojas cadastradas com localização real */}
            {realLojas.map((loja) => (
              <StorePin
                key={`loja-${loja.id}`}
                loja={loja}
                isSelected={selectedStoreEntry?.id === loja.id}
                onSelect={(l, marker) => {
                  setSelectedCourier(null);
                  setSelectedStore({ id: l.id, marker });
                }}
              />
            ))}

            {/* Entregadores ONLINE com GPS real */}
            {visibleDrivers.map((entry) => (
              <CourierPin
                key={`ent-${entry.entregador.id}`}
                entry={entry}
                isSelected={selectedLiveEntry?.entregador.id === entry.entregador.id}
                onSelect={(item, marker) => {
                  setSelectedStore(null);
                  setSelectedCourier({ id: item.entregador.id, marker });
                }}
              />
            ))}

            {/* InfoWindow da Loja */}
            {selectedStoreEntry && selectedStore?.marker && (
              <InfoWindow
                anchor={selectedStore.marker}
                onCloseClick={() => setSelectedStore(null)}
              >
                <div className="p-1 min-w-[215px] space-y-1 text-xs text-neutral-800">
                  <p className="font-bold text-sm text-[#FF6A00]">
                    {selectedStoreEntry.nome}
                  </p>
                  <p className="text-neutral-600">
                    {selectedStoreEntry.endereco}
                    {selectedStoreEntry.cidade
                      ? ` · ${selectedStoreEntry.cidade}`
                      : ''}
                    {selectedStoreEntry.estado
                      ? `/${selectedStoreEntry.estado}`
                      : ''}
                  </p>
                  <p>
                    Status:{' '}
                    <strong
                      className={
                        selectedStoreEntry.ativa
                          ? 'text-emerald-600'
                          : 'text-neutral-500'
                      }
                    >
                      {selectedStoreEntry.ativa ? 'ABERTA' : 'FECHADA'}
                    </strong>
                  </p>
                  <p className="font-mono-num text-[11px] text-neutral-700">
                    Entregadores ONLINE até {MAX_DISPATCH_RADIUS_KM} km:{' '}
                    <strong className="text-[#FF6A00]">
                      {onlineCountNearStore(selectedStoreEntry)}
                    </strong>
                  </p>
                </div>
              </InfoWindow>
            )}

            {/* InfoWindow do Entregador */}
            {selectedLiveEntry && selectedCourier?.marker && (
              <InfoWindow
                anchor={selectedCourier.marker}
                onCloseClick={() => setSelectedCourier(null)}
              >
                <div className="p-1 min-w-[220px] space-y-1.5 text-xs text-neutral-800">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-extrabold text-sm text-slate-900">
                      {selectedLiveEntry.entregador.nome}
                    </p>
                    <span
                      className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                        selectedLiveEntry.entregador.status === 'EM_ROTA'
                          ? 'bg-orange-100 text-[#FF6A00]'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {selectedLiveEntry.entregador.status === 'EM_ROTA'
                        ? 'EM ROTA'
                        : 'ONLINE'}
                    </span>
                  </div>
                  {selectedLiveEntry.distKm !== null &&
                    selectedLiveEntry.refLojaNome && (
                      <p className="font-mono-num text-slate-700">
                        Distância até{' '}
                        <strong>{selectedLiveEntry.refLojaNome}</strong>:{' '}
                        <strong className="text-[#FF6A00]">
                          {selectedLiveEntry.distKm.toFixed(2)} km
                        </strong>
                      </p>
                    )}
                  <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                    <span>
                      {selectedLiveEntry.entregador.veiculo} · GPS ativo (
                      {formatSyncAge(
                        selectedLiveEntry.entregador.updatedAtMs,
                        nowMs
                      )}
                      )
                    </span>
                  </p>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
          ) : (
            <LeafletAdmLiveFallback
              initialCenter={initialCenter}
              initialZoom={initialZoom}
              lojas={realLojas}
              drivers={visibleDrivers}
              activeLoja={activeLoja}
              focusTarget={focusTarget}
            />
          )}

          {/* Aviso discreto quando não há nenhum entregador realmente ONLINE no mapa */}
          {visibleDrivers.length === 0 && (
            <div className="absolute inset-x-4 bottom-4 pointer-events-none flex justify-center">
              <div className="bg-white/95 backdrop-blur-xs border border-[#FFD6BA] rounded-xl px-4 py-2.5 shadow-md text-center max-w-md">
                <p className="text-xs font-bold text-slate-800">
                  {allMapPoints.length === 0
                    ? 'Nenhuma localização ativa no mapa no momento'
                    : activeLoja
                    ? `Nenhum entregador online até ${MAX_DISPATCH_RADIUS_KM} km de ${activeLoja.nome}`
                    : 'Nenhum entregador online no mapa no momento'}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Apenas entregadores com o app aberto e GPS ativo em tempo real são exibidos aqui.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Painel Lateral Sincronizado (Entregadores Reais + Lojas Cadastradas) */}
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#FFD6BA] flex flex-col max-h-[460px] bg-white">
          <div className="grid grid-cols-2 border-b border-[#FFD6BA] bg-[#FFF0E6]/70">
            <button
              type="button"
              onClick={() => setSidebarTab('ENTREGADORES')}
              className={`px-3 py-2.5 text-xs font-bold transition-colors border-b-2 ${
                sidebarTab === 'ENTREGADORES'
                  ? 'border-[#FF6A00] text-[#FF6A00] bg-white'
                  : 'border-transparent text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Entregadores ({visibleDrivers.length})
            </button>
            <button
              type="button"
              onClick={() => setSidebarTab('LOJAS')}
              className={`px-3 py-2.5 text-xs font-bold transition-colors border-b-2 ${
                sidebarTab === 'LOJAS'
                  ? 'border-[#FF6A00] text-[#FF6A00] bg-white'
                  : 'border-transparent text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Lojas ({realLojas.length})
            </button>
          </div>

          <div className="divide-y divide-[#FFF0E6] overflow-y-auto flex-1">
            {sidebarTab === 'ENTREGADORES' ? (
              <>
                {activeLoja && outsideRadiusCount > 0 && (
                  <div className="px-4 py-2 bg-amber-50 text-[11px] text-amber-800 font-semibold">
                    {outsideRadiusCount} entregador(es) ONLINE fora do raio de{' '}
                    {MAX_DISPATCH_RADIUS_KM} km de {activeLoja.nome}.
                  </div>
                )}

                {visibleDrivers.length === 0 ? (
                  <div className="px-5 py-10 text-center space-y-2">
                    <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                      <Radio className="w-4 h-4" />
                    </div>
                    <p className="text-xs font-bold text-slate-700">
                      {activeLoja
                        ? `Nenhum entregador online até ${MAX_DISPATCH_RADIUS_KM} km de ${activeLoja.nome}.`
                        : 'Nenhum entregador online no momento.'}
                    </p>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Quando um entregador ligar o GPS no app, ele aparecerá aqui automaticamente e sairá assim que ficar offline.
                    </p>
                  </div>
                ) : (
                  visibleDrivers.map(({ entregador, distKm, refLojaNome }, idx) => {
                    const isInRoute = entregador.status === 'EM_ROTA';
                    return (
                      <button
                        key={entregador.id}
                        type="button"
                        onClick={() =>
                          setFocusTarget({
                            lat: entregador.lat,
                            lng: entregador.lng,
                            zoom: 15,
                            tick: Date.now(),
                          })
                        }
                        className="w-full text-left px-4 py-3 flex items-center justify-between gap-2 text-sm hover:bg-[#FFF8F2] transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono-num font-extrabold text-[#FF6A00] bg-[#FFF0E6] px-1.5 py-0.5 rounded">
                              #{idx + 1}
                            </span>
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                isInRoute ? 'bg-[#FF6A00]' : 'bg-emerald-500'
                              }`}
                            />
                            <span className="font-bold text-slate-900 truncate">
                              {entregador.nome}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5 pl-7 flex-wrap">
                            <span
                              className={`font-bold ${
                                isInRoute ? 'text-[#FF6A00]' : 'text-emerald-700'
                              }`}
                            >
                              {isInRoute ? 'EM ROTA' : 'ONLINE'}
                            </span>
                            <span>·</span>
                            <span>{entregador.veiculo}</span>
                            <span>·</span>
                            <span className="text-slate-600">
                              GPS {formatSyncAge(entregador.updatedAtMs, nowMs)}
                            </span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          {distKm !== null ? (
                            <>
                              <p className="font-mono-num font-bold text-xs text-[#FF6A00] inline-flex items-center gap-1">
                                <Navigation className="w-3 h-3 text-[#FF6A00]" />
                                {distKm.toFixed(2)} km
                              </p>
                              {refLojaNome && (
                                <p className="text-[10px] text-slate-500 max-w-[115px] truncate">
                                  até {refLojaNome}
                                </p>
                              )}
                            </>
                          ) : (
                            <p className="text-[11px] font-semibold text-emerald-700">
                              GPS ao vivo
                            </p>
                          )}
                        </div>
                      </button>
                    );
                  })
                )}
              </>
            ) : (
              <>
                {realLojas.length === 0 ? (
                  <div className="px-4 py-8 text-center space-y-1.5">
                    <p className="text-xs font-bold text-neutral-700">
                      Nenhuma loja com endereço geocodificado ainda.
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      Cadastre o endereço e a cidade real da loja e clique em Sincronizar.
                    </p>
                  </div>
                ) : (
                  realLojas.map((loja) => {
                    const nearCount = onlineCountNearStore(loja);
                    return (
                      <button
                        key={loja.id}
                        type="button"
                        onClick={() => {
                          setRefLojaId(loja.id);
                          setFocusTarget({
                            lat: loja.lat,
                            lng: loja.lng,
                            zoom: 14,
                            tick: Date.now(),
                          });
                        }}
                        className={`w-full text-left px-4 py-3 flex items-center justify-between gap-2 text-sm hover:bg-[#FFF0E6]/50 transition-colors ${
                          activeLoja?.id === loja.id ? 'bg-[#FFF0E6]/60' : ''
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
                            <span className="font-bold text-neutral-900 truncate">
                              {loja.nome}
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-500 mt-0.5 pl-5 truncate">
                            {loja.endereco}
                            {loja.cidade ? ` · ${loja.cidade}` : ''}
                            {loja.estado ? `/${loja.estado}` : ''}
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <span
                            className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              loja.ativa
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-neutral-100 text-neutral-600'
                            }`}
                          >
                            {loja.ativa ? 'ABERTA' : 'FECHADA'}
                          </span>
                          <p className="text-[10px] text-neutral-500 mt-0.5 font-mono-num">
                            {nearCount} online até {MAX_DISPATCH_RADIUS_KM} km
                          </p>
                        </div>
                      </button>
                    );
                  })
                )}

                {pendingGeoLojas.length > 0 && (
                  <div className="px-4 py-3 bg-amber-50/80 space-y-1">
                    <p className="text-[11px] font-bold text-amber-900">
                      {pendingGeoLojas.length} loja(s) aguardando endereço completo:
                    </p>
                    <p className="text-[10px] text-amber-800">
                      {pendingGeoLojas.map((l) => l.nome).join(', ')} — edite o endereço/cidade real na aba Loja para exibir no mapa.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
