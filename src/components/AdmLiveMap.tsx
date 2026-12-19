import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  AlertCircle,
  Bike,
  Car,
  Crosshair,
  Home,
  KeyRound,
  Lock,
  MapPin,
  Motorbike,
  Navigation,
  Radar,
  Radio,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  SlidersHorizontal,
  Store,
  Users,
  X,
  Zap,
} from 'lucide-react';
import {
  Cliente,
  DriverVehicleType,
  Entregador,
  Loja,
  MAX_DELIVERY_DISTANCE_KM,
  MAX_DISPATCH_RADIUS_KM,
  VehicleCoverageLimits,
  getDriverVehicleDisplayLabel,
  getEffectiveDriverMaxKm,
  getEffectiveLojaCoverageKm,
  getEffectiveLojaDispatchRadiusKm,
  haversineKm,
  normalizeDriverVehicleType,
  normalizeOptionalCoverageKm,
  normalizeVehicleCoverageKm,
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

// Centro neutro do Brasil usado SOMENTE quando ainda não há nenhum ponto real no mapa
const BRAZIL_NEUTRAL_CENTER = { lat: -14.235, lng: -51.9253 } as const;
const BRAZIL_NEUTRAL_ZOOM = 4;

interface AdmLiveMapProps {
  lojas: Loja[];
  entregadores: Entregador[];
  clientes?: Cliente[];
  coverageKm?: number;
  dispatchRadiusKm?: number;
  vehicleCoverageKm?: VehicleCoverageLimits;
  canEditCoverage?: boolean;
  onSaveCoverageKm?: (next: {
    raioEntregadorKm: number;
    coberturaEntregaKm: number;
    veiculoKmBicicleta: number;
    veiculoKmBikeEletrica: number;
    veiculoKmMoto: number;
    veiculoKmCarro: number;
    pin: string;
  }) => Promise<void>;
  onSaveStoreCoverageKm?: (next: {
    lojaId: number;
    lojaNome: string;
    raioEntregadorKm: number | null;
    coberturaEntregaKm: number | null;
    pin: string;
  }) => Promise<void>;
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
  tipoVeiculo: DriverVehicleType;
  vehicleLabel: string;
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
  effectiveMaxKm: number;
}

interface AdmClientMapEntry {
  key: string;
  clienteId: number;
  nome: string;
  telefone: string;
  apelido: string;
  endereco: string;
  cidade: string;
  estado: string;
  lat: number;
  lng: number;
  estradaDeChao: boolean;
  distKm: number | null;
  refLojaNome: string | null;
  withinCoverage: boolean | null;
}

type MarkerAnchor = ReturnType<typeof useAdvancedMarkerRef>[1];

function formatSyncAge(updatedAtMs: number | null, nowMs: number): string {
  return formatGpsElapsed(updatedAtMs, nowMs) ?? 'agora mesmo';
}

interface StoreRadarOverlayProps {
  stores: Loja[];
  focusedStoreId: number | null;
  coverageKm: number;
  visible: boolean;
}

/**
 * Desenha anéis concêntricos estilo radar ao redor de cada loja mapeada
 * mostrando a distância de cobertura com preenchimento ultraleve e não-bloqueante,
 * preservando totalmente a visibilidade das ruas e dos marcadores do mapa.
 */
const StoreRadarOverlay: React.FC<StoreRadarOverlayProps> = ({
  stores,
  focusedStoreId,
  coverageKm,
  visible,
}) => {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');

  useEffect(() => {
    if (!map || !mapsLib || !visible || stores.length === 0) return;

    const overlays: Array<{ setMap: (m: unknown) => void }> = [];

    for (const loja of stores) {
      const storeCoverageKm = getEffectiveLojaCoverageKm(
        loja,
        undefined,
        coverageKm
      );
      const hasCustomRadius =
        normalizeOptionalCoverageKm(loja.coberturaEntregaKm) !== null ||
        normalizeOptionalCoverageKm(loja.raioEntregadorKm) !== null;
      const outerRadiusMeters = storeCoverageKm * 1000;
      const midRadiusMeters = Math.round(outerRadiusMeters * 0.66);
      const innerRadiusMeters = Math.round(outerRadiusMeters * 0.33);
      const isFocused = focusedStoreId === loja.id;
      const isDimmed = focusedStoreId !== null && !isFocused;
      const center = { lat: loja.lat, lng: loja.lng };
      const baseColor = !loja.ativa
        ? '#64748B'
        : hasCustomRadius
        ? '#EA580C'
        : '#FF6A00';

      // Anel externo (distância máxima de cobertura)
      overlays.push(
        new mapsLib.Circle({
          map,
          center,
          radius: outerRadiusMeters,
          strokeColor: baseColor,
          strokeOpacity: isFocused ? 0.72 : isDimmed ? 0.14 : 0.42,
          strokeWeight: isFocused ? 2 : hasCustomRadius ? 1.5 : 1.2,
          fillColor: baseColor,
          fillOpacity: isFocused ? 0.05 : isDimmed ? 0.01 : 0.03,
          clickable: false,
          zIndex: isFocused ? 5 : 2,
        })
      );

      // Anel intermediário estilo radar (sem preenchimento para manter o mapa limpo)
      overlays.push(
        new mapsLib.Circle({
          map,
          center,
          radius: midRadiusMeters,
          strokeColor: baseColor,
          strokeOpacity: isFocused ? 0.36 : isDimmed ? 0.08 : 0.2,
          strokeWeight: 1,
          fillOpacity: 0,
          clickable: false,
          zIndex: isFocused ? 4 : 1,
        })
      );

      // Anel interno estilo radar (sem preenchimento)
      overlays.push(
        new mapsLib.Circle({
          map,
          center,
          radius: innerRadiusMeters,
          strokeColor: baseColor,
          strokeOpacity: isFocused ? 0.28 : isDimmed ? 0.06 : 0.14,
          strokeWeight: 1,
          fillOpacity: 0,
          clickable: false,
          zIndex: isFocused ? 4 : 1,
        })
      );
    }

    return () => {
      for (const item of overlays) {
        item.setMap(null);
      }
    };
  }, [map, mapsLib, stores, focusedStoreId, coverageKm, visible]);

  return null;
};

interface StorePinProps {
  loja: Loja;
  isSelected: boolean;
  showRadar: boolean;
  coverageKm: number;
  dispatchKm: number;
  hasCustomCoverage: boolean;
  onSelect: (loja: Loja, marker: MarkerAnchor) => void;
}

const StorePin: React.FC<StorePinProps> = ({
  loja,
  isSelected,
  showRadar,
  coverageKm,
  dispatchKm,
  hasCustomCoverage,
  onSelect,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <AdvancedMarker
      ref={markerRef}
      position={{ lat: loja.lat, lng: loja.lng }}
      title={`${loja.nome} · Cobertura ${coverageKm} km · Entregador ${dispatchKm} km · ${loja.cidade || loja.endereco}`}
      onClick={() => onSelect(loja, marker)}
      zIndex={isSelected ? 40 : 25}
    >
      <div className="flex flex-col items-center -translate-y-1/2 cursor-pointer select-none">
        <div
          className={`px-2 py-0.5 rounded-md text-[10px] font-bold shadow mb-1 whitespace-nowrap flex items-center gap-1 border ${
            isSelected
              ? 'bg-neutral-900 text-white border-white'
              : 'bg-[#FF6A00] text-white border-white/85'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              loja.ativa ? 'bg-emerald-300' : 'bg-neutral-300'
            }`}
          />
          <span>{loja.nome}</span>
          {showRadar && (
            <span className="text-[9px] font-mono-num px-1 py-0.2 rounded bg-black/20 text-white/95">
              {coverageKm} km{hasCustomCoverage ? ' ★' : ''}
            </span>
          )}
        </div>
        <div className="relative flex items-center justify-center">
          {showRadar && loja.ativa && (
            <span className="pointer-events-none absolute w-11 h-11 rounded-full border border-[#FF6A00]/45 bg-[#FF6A00]/10 animate-ping" />
          )}
          <div
            className={`relative w-7 h-7 rounded-xl border-2 border-white shadow-md flex items-center justify-center text-white ${
              loja.ativa ? 'bg-[#FF6A00]' : 'bg-neutral-600'
            }`}
          >
            <Store className="w-3.5 h-3.5" />
          </div>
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
      zIndex={isSelected ? 45 : 30}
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

interface ClientPinProps {
  entry: AdmClientMapEntry;
  isSelected: boolean;
  onSelect: (entry: AdmClientMapEntry, marker: MarkerAnchor) => void;
}

const ClientPin: React.FC<ClientPinProps> = ({
  entry,
  isSelected,
  onSelect,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const firstName = entry.nome.split(/\s+/)[0] || entry.nome;

  return (
    <AdvancedMarker
      ref={markerRef}
      position={{ lat: entry.lat, lng: entry.lng }}
      title={`Cliente: ${entry.nome} · ${entry.endereco}`}
      onClick={() => onSelect(entry, marker)}
      zIndex={isSelected ? 42 : 18}
    >
      <div className="flex flex-col items-center -translate-y-1/2 cursor-pointer select-none">
        <div
          className={`px-2 py-0.5 rounded-md text-[10px] font-bold shadow mb-0.5 whitespace-nowrap flex items-center gap-1 border ${
            isSelected
              ? 'bg-blue-700 text-white border-white'
              : 'bg-white/95 text-blue-800 border-blue-400'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
              isSelected ? 'bg-white' : 'bg-blue-600'
            }`}
          />
          <span className="max-w-[96px] truncate">{firstName}</span>
        </div>
        <div
          className={`w-6 h-6 rounded-full border-2 border-white shadow-md flex items-center justify-center text-white ${
            isSelected ? 'bg-blue-700 scale-110' : 'bg-blue-600'
          } transition-transform`}
        >
          <Home className="w-3 h-3" />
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

  // Enquadra automaticamente todas as lojas, entregadores e clientes reais assim que carregam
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

    const listener = map.addListener('idle', () => {
      const z = map.getZoom();
      if (typeof z === 'number' && z > 16) {
        map.setZoom(16);
      }
      listener.remove();
    });
  }, [map, coreLib, points, fitTick]);

  // Foco manual ao clicar em uma loja, entregador ou cliente na lista
  useEffect(() => {
    if (!map || !focusTarget) return;
    map.panTo({ lat: focusTarget.lat, lng: focusTarget.lng });
    if (focusTarget.zoom) {
      map.setZoom(focusTarget.zoom);
    }
  }, [map, focusTarget]);

  return null;
};

const DEFAULT_VEHICLE_COVERAGE_KM: VehicleCoverageLimits = {
  veiculoKmBicicleta: 2,
  veiculoKmBikeEletrica: 4,
  veiculoKmMoto: 7,
  veiculoKmCarro: 9,
};

export const AdmLiveMap: React.FC<AdmLiveMapProps> = ({
  lojas,
  entregadores,
  clientes = [],
  coverageKm = MAX_DELIVERY_DISTANCE_KM,
  dispatchRadiusKm = MAX_DISPATCH_RADIUS_KM,
  vehicleCoverageKm = DEFAULT_VEHICLE_COVERAGE_KM,
  canEditCoverage = false,
  onSaveCoverageKm,
  onSaveStoreCoverageKm,
  onRefresh,
  onSyncStoreLocations,
}) => {
  // 0 = Todas as lojas cadastradas
  const [refLojaId, setRefLojaId] = useState<number>(0);
  const [sidebarTab, setSidebarTab] = useState<'LOJAS' | 'ENTREGADORES' | 'CLIENTES'>('LOJAS');
  const [showLojas, setShowLojas] = useState<boolean>(true);
  const [showEntregadores, setShowEntregadores] = useState<boolean>(true);
  const [showClientes, setShowClientes] = useState<boolean>(true);
  const [showRadar, setShowRadar] = useState<boolean>(true);
  const [clientSearch, setClientSearch] = useState<string>('');
  const [driverKmDraft, setDriverKmDraft] = useState<string>(() =>
    String(dispatchRadiusKm)
  );
  const [storeRadarKmDraft, setStoreRadarKmDraft] = useState<string>(() =>
    String(coverageKm)
  );
  const [bikeKmDraft, setBikeKmDraft] = useState<string>(() =>
    String(vehicleCoverageKm.veiculoKmBicicleta)
  );
  const [ebikeKmDraft, setEbikeKmDraft] = useState<string>(() =>
    String(vehicleCoverageKm.veiculoKmBikeEletrica)
  );
  const [motoKmDraft, setMotoKmDraft] = useState<string>(() =>
    String(vehicleCoverageKm.veiculoKmMoto)
  );
  const [carroKmDraft, setCarroKmDraft] = useState<string>(() =>
    String(vehicleCoverageKm.veiculoKmCarro)
  );
  const [savingCoverage, setSavingCoverage] = useState(false);
  const [coverageError, setCoverageError] = useState<string | null>(null);
  // Modal de confirmação de PIN ADM (4 dígitos) para salvar cobertura global
  const [globalPinModalOpen, setGlobalPinModalOpen] = useState(false);
  const [globalPinInput, setGlobalPinInput] = useState('');
  const [globalPinError, setGlobalPinError] = useState<string | null>(null);
  const [pendingGlobalCoverage, setPendingGlobalCoverage] = useState<{
    raioEntregadorKm: number;
    coberturaEntregaKm: number;
    veiculoKmBicicleta: number;
    veiculoKmBikeEletrica: number;
    veiculoKmMoto: number;
    veiculoKmCarro: number;
  } | null>(null);

  // Modal de edição de cobertura específica da loja (entregador + radar/entrega) com PIN ADM (4 dígitos)
  const [editingStoreCoverageId, setEditingStoreCoverageId] = useState<number | null>(null);
  const [storeUseCustomDriverKm, setStoreUseCustomDriverKm] = useState(true);
  const [storeDriverKmInput, setStoreDriverKmInput] = useState('');
  const [storeUseCustomRadarKm, setStoreUseCustomRadarKm] = useState(false);
  const [storeRadarKmInput, setStoreRadarKmInput] = useState('');
  const [storeCoveragePinInput, setStoreCoveragePinInput] = useState('');
  const [storeCoverageError, setStoreCoverageError] = useState<string | null>(null);
  const [savingStoreCoverage, setSavingStoreCoverage] = useState(false);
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
  const [selectedClient, setSelectedClient] = useState<{
    key: string;
    marker: MarkerAnchor;
  } | null>(null);
  const [firestoreDrivers, setFirestoreDrivers] = useState<
    Record<number, FirestoreDriverGpsDoc>
  >({});
  const [syncingGeo, setSyncingGeo] = useState(false);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const autoSyncedOnceRef = useRef(false);

  useEffect(() => {
    setDriverKmDraft(String(dispatchRadiusKm));
  }, [dispatchRadiusKm]);

  useEffect(() => {
    setStoreRadarKmDraft(String(coverageKm));
  }, [coverageKm]);

  useEffect(() => {
    setBikeKmDraft(String(vehicleCoverageKm.veiculoKmBicicleta));
    setEbikeKmDraft(String(vehicleCoverageKm.veiculoKmBikeEletrica));
    setMotoKmDraft(String(vehicleCoverageKm.veiculoKmMoto));
    setCarroKmDraft(String(vehicleCoverageKm.veiculoKmCarro));
  }, [
    vehicleCoverageKm.veiculoKmBicicleta,
    vehicleCoverageKm.veiculoKmBikeEletrica,
    vehicleCoverageKm.veiculoKmMoto,
    vehicleCoverageKm.veiculoKmCarro,
  ]);

  const effectiveDispatchKm = useMemo(() => {
    const parsed = Number(driverKmDraft.replace(',', '.').trim());
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 100) {
      return Math.round(parsed * 10) / 10;
    }
    return dispatchRadiusKm;
  }, [driverKmDraft, dispatchRadiusKm]);

  const effectiveCoverageKm = useMemo(() => {
    const parsed = Number(storeRadarKmDraft.replace(',', '.').trim());
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 100) {
      return Math.round(parsed * 10) / 10;
    }
    return coverageKm;
  }, [storeRadarKmDraft, coverageKm]);

  const effectiveVehicleLimits = useMemo<VehicleCoverageLimits>(
    () => ({
      veiculoKmBicicleta:
        normalizeVehicleCoverageKm(bikeKmDraft) ??
        vehicleCoverageKm.veiculoKmBicicleta,
      veiculoKmBikeEletrica:
        normalizeVehicleCoverageKm(ebikeKmDraft) ??
        vehicleCoverageKm.veiculoKmBikeEletrica,
      veiculoKmMoto:
        normalizeVehicleCoverageKm(motoKmDraft) ??
        vehicleCoverageKm.veiculoKmMoto,
      veiculoKmCarro:
        normalizeVehicleCoverageKm(carroKmDraft) ??
        vehicleCoverageKm.veiculoKmCarro,
    }),
    [
      bikeKmDraft,
      ebikeKmDraft,
      motoKmDraft,
      carroKmDraft,
      vehicleCoverageKm.veiculoKmBicicleta,
      vehicleCoverageKm.veiculoKmBikeEletrica,
      vehicleCoverageKm.veiculoKmMoto,
      vehicleCoverageKm.veiculoKmCarro,
    ]
  );

  const highestVehicleKm = Math.max(
    effectiveVehicleLimits.veiculoKmBicicleta,
    effectiveVehicleLimits.veiculoKmBikeEletrica,
    effectiveVehicleLimits.veiculoKmMoto,
    effectiveVehicleLimits.veiculoKmCarro
  );

  const coverageDirty =
    Math.abs(effectiveDispatchKm - dispatchRadiusKm) > 0.01 ||
    Math.abs(effectiveCoverageKm - coverageKm) > 0.01 ||
    Math.abs(
      effectiveVehicleLimits.veiculoKmBicicleta -
        vehicleCoverageKm.veiculoKmBicicleta
    ) > 0.01 ||
    Math.abs(
      effectiveVehicleLimits.veiculoKmBikeEletrica -
        vehicleCoverageKm.veiculoKmBikeEletrica
    ) > 0.01 ||
    Math.abs(
      effectiveVehicleLimits.veiculoKmMoto - vehicleCoverageKm.veiculoKmMoto
    ) > 0.01 ||
    Math.abs(
      effectiveVehicleLimits.veiculoKmCarro - vehicleCoverageKm.veiculoKmCarro
    ) > 0.01;

  const handleSaveCoverageForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSaveCoverageKm || savingCoverage) return;
    const entKm = Number(driverKmDraft.replace(',', '.').trim());
    const cobKm = Number(storeRadarKmDraft.replace(',', '.').trim());
    const bikeKm = normalizeVehicleCoverageKm(bikeKmDraft);
    const ebikeKm = normalizeVehicleCoverageKm(ebikeKmDraft);
    const motoKm = normalizeVehicleCoverageKm(motoKmDraft);
    const carroKm = normalizeVehicleCoverageKm(carroKmDraft);
    if (!Number.isFinite(entKm) || entKm < 1 || entKm > 100) {
      setCoverageError('Informe um teto geral do entregador válido entre 1 e 100 km.');
      return;
    }
    if (!Number.isFinite(cobKm) || cobKm < 1 || cobKm > 100) {
      setCoverageError('Informe uma distância de radar válida entre 1 e 100 km.');
      return;
    }
    if (
      bikeKm === null ||
      ebikeKm === null ||
      motoKm === null ||
      carroKm === null
    ) {
      setCoverageError(
        'Informe um alcance válido entre 0,5 e 100 km para cada veículo (Bicicleta, Bike elétrica, Moto e Carro).'
      );
      return;
    }
    setCoverageError(null);
    setPendingGlobalCoverage({
      raioEntregadorKm: Math.round(entKm * 10) / 10,
      coberturaEntregaKm: Math.round(cobKm * 10) / 10,
      veiculoKmBicicleta: bikeKm,
      veiculoKmBikeEletrica: ebikeKm,
      veiculoKmMoto: motoKm,
      veiculoKmCarro: carroKm,
    });
    setGlobalPinInput('');
    setGlobalPinError(null);
    setGlobalPinModalOpen(true);
  };

  const handleConfirmGlobalCoverageWithPin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSaveCoverageKm || !pendingGlobalCoverage || savingCoverage) return;
    const cleanPin = globalPinInput.replace(/\D/g, '').trim();
    if (!/^\d{4}$/.test(cleanPin)) {
      setGlobalPinError('Informe o PIN ADM de 4 dígitos numéricos para salvar.');
      return;
    }
    setGlobalPinError(null);
    setSavingCoverage(true);
    try {
      await onSaveCoverageKm({
        ...pendingGlobalCoverage,
        pin: cleanPin,
      });
      setGlobalPinModalOpen(false);
      setGlobalPinInput('');
      setPendingGlobalCoverage(null);
    } catch (err: unknown) {
      setGlobalPinError(
        err instanceof Error
          ? err.message
          : 'PIN ADM incorreto ou falha ao salvar cobertura.'
      );
    } finally {
      setSavingCoverage(false);
    }
  };

  const openStoreCoverageModal = useCallback(
    (loja: Loja) => {
      const customDriver = normalizeOptionalCoverageKm(loja.raioEntregadorKm);
      const customRadar = normalizeOptionalCoverageKm(loja.coberturaEntregaKm);
      setEditingStoreCoverageId(loja.id);
      setStoreUseCustomDriverKm(true);
      setStoreDriverKmInput(String(customDriver ?? dispatchRadiusKm));
      setStoreUseCustomRadarKm(customRadar !== null);
      setStoreRadarKmInput(String(customRadar ?? coverageKm));
      setStoreCoveragePinInput('');
      setStoreCoverageError(null);
    },
    [dispatchRadiusKm, coverageKm]
  );

  const editingStoreCoverageLoja = useMemo(
    () =>
      editingStoreCoverageId !== null
        ? lojas.find((l) => l.id === editingStoreCoverageId) ?? null
        : null,
    [editingStoreCoverageId, lojas]
  );

  const handleSaveStoreCoverageWithPin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSaveStoreCoverageKm || !editingStoreCoverageLoja || savingStoreCoverage) {
      return;
    }
    let nextDriverKm: number | null = null;
    if (storeUseCustomDriverKm) {
      const parsed = normalizeOptionalCoverageKm(storeDriverKmInput);
      if (parsed === null) {
        setStoreCoverageError(
          'Informe uma cobertura do entregador válida entre 1 e 100 km.'
        );
        return;
      }
      nextDriverKm = parsed;
    }
    let nextRadarKm: number | null = null;
    if (storeUseCustomRadarKm) {
      const parsed = normalizeOptionalCoverageKm(storeRadarKmInput);
      if (parsed === null) {
        setStoreCoverageError(
          'Informe um raio de cobertura da loja válido entre 1 e 100 km.'
        );
        return;
      }
      nextRadarKm = parsed;
    }
    const cleanPin = storeCoveragePinInput.replace(/\D/g, '').trim();
    if (!/^\d{4}$/.test(cleanPin)) {
      setStoreCoverageError('Informe o PIN ADM de 4 dígitos para confirmar e salvar.');
      return;
    }
    setStoreCoverageError(null);
    setSavingStoreCoverage(true);
    try {
      await onSaveStoreCoverageKm({
        lojaId: editingStoreCoverageLoja.id,
        lojaNome: editingStoreCoverageLoja.nome,
        raioEntregadorKm: nextDriverKm,
        coberturaEntregaKm: nextRadarKm,
        pin: cleanPin,
      });
      setEditingStoreCoverageId(null);
      setStoreCoveragePinInput('');
    } catch (err: unknown) {
      setStoreCoverageError(
        err instanceof Error
          ? err.message
          : 'PIN ADM incorreto ou falha ao salvar cobertura da loja.'
      );
    } finally {
      setSavingStoreCoverage(false);
    }
  };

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

  // Mantém lojas cadastradas, clientes e status dos entregadores em sincronia periódica
  useEffect(() => {
    if (!onRefresh) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void onRefresh().catch(() => {});
      }
    }, 10000);
    return () => window.clearInterval(id);
  }, [onRefresh]);

  // Separa lojas com coordenadas reais de lojas antigas com placeholder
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

  // Se houver lojas cadastradas ainda com placeholder antigo, geocodifica automaticamente 1x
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

  const activeLoja = useMemo(() => {
    if (refLojaId === 0) return null;
    return realLojas.find((l) => l.id === refLojaId) ?? null;
  }, [realLojas, refLojaId]);

  // Entregadores realmente ONLINE ou EM_ROTA com batimento recente de GPS
  const realOnlineDrivers = useMemo<AdmLiveDriverEntry[]>(() => {
    const list: AdmLiveDriverEntry[] = [];

    for (const ent of entregadores) {
      if (ent.status === 'RESERVA') continue;

      const live = firestoreDrivers[ent.id];
      const serverUpdatedMs = parseTimestampToMs(
        ent.gpsUpdatedAt ?? ent.ultimaAtividadeEm ?? null
      );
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
            gpsUpdatedAt: ent.gpsUpdatedAt ?? ent.ultimaAtividadeEm ?? null,
          })
      );

      const serverExplicitlyOffline =
        !ent.gpsAtivo &&
        ent.status === 'OFFLINE' &&
        (firestoreUpdatedMs === null ||
          (serverUpdatedMs !== null && serverUpdatedMs >= firestoreUpdatedMs - 3000));

      if (serverExplicitlyOffline) continue;

      const driverVehicleType = normalizeDriverVehicleType(
        ent.tipoVeiculo || ent.veiculo
      );
      const driverVehicleLabel = getDriverVehicleDisplayLabel(
        driverVehicleType,
        ent.veiculo
      );

      if (
        firestoreIsFresh &&
        live &&
        (!serverIsFresh || (firestoreUpdatedMs ?? 0) >= (serverUpdatedMs ?? 0))
      ) {
        list.push({
          id: ent.id,
          nome: ent.nome,
          veiculo: ent.veiculo || driverVehicleLabel,
          tipoVeiculo: driverVehicleType,
          vehicleLabel: driverVehicleLabel,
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
          veiculo: ent.veiculo || driverVehicleLabel,
          tipoVeiculo: driverVehicleType,
          vehicleLabel: driverVehicleLabel,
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

  // Endereços de clientes que possuem localização real cadastrada (enderecosSalvos + endereço padrão)
  const { mappedClients, clientsWithoutGeoCount } = useMemo(() => {
    const entries: AdmClientMapEntry[] = [];
    let withoutGeo = 0;

    const computeStoreRef = (lat: number, lng: number) => {
      if (activeLoja) {
        const d = haversineKm(activeLoja.lat, activeLoja.lng, lat, lng);
        const storeCovKm = getEffectiveLojaCoverageKm(
          activeLoja,
          undefined,
          effectiveCoverageKm
        );
        return {
          distKm: d,
          refLojaNome: activeLoja.nome,
          withinCoverage: d <= storeCovKm,
        };
      }
      if (realLojas.length === 0) {
        return { distKm: null, refLojaNome: null, withinCoverage: null };
      }
      let bestLoja = realLojas[0];
      let bestDist = haversineKm(bestLoja.lat, bestLoja.lng, lat, lng);
      for (let i = 1; i < realLojas.length; i += 1) {
        const d = haversineKm(realLojas[i].lat, realLojas[i].lng, lat, lng);
        if (d < bestDist) {
          bestDist = d;
          bestLoja = realLojas[i];
        }
      }
      const bestStoreCovKm = getEffectiveLojaCoverageKm(
        bestLoja,
        undefined,
        effectiveCoverageKm
      );
      return {
        distKm: bestDist,
        refLojaNome: bestLoja.nome,
        withinCoverage: bestDist <= bestStoreCovKm,
      };
    };

    for (const cli of clientes) {
      const clientPoints: Array<{
        key: string;
        apelido: string;
        endereco: string;
        lat: number;
        lng: number;
        estradaDeChao: boolean;
      }> = [];

      const saved = Array.isArray(cli.enderecosSalvos) ? cli.enderecosSalvos : [];
      for (const addr of saved) {
        if (
          isLegacyStorePlaceholderCoords({
            lat: addr.lat,
            lng: addr.lng,
            cidade: cli.cidade,
            endereco: addr.endereco || cli.enderecoPadrao,
          })
        ) {
          continue;
        }
        const alreadyNear = clientPoints.some(
          (p) => haversineKm(p.lat, p.lng, addr.lat, addr.lng) < 0.03
        );
        if (alreadyNear) continue;
        clientPoints.push({
          key: `cli-${cli.id}-addr-${addr.id || clientPoints.length}`,
          apelido: addr.apelido?.trim() || addr.tipo || 'Endereço salvo',
          endereco: (addr.endereco || cli.enderecoPadrao || '').trim() || 'Localização cadastrada',
          lat: addr.lat,
          lng: addr.lng,
          estradaDeChao: Boolean(addr.estradaDeChao),
        });
      }

      // Inclui endereço padrão do cliente caso tenha localização real e não esteja duplicado
      if (
        !isLegacyStorePlaceholderCoords({
          lat: cli.lat,
          lng: cli.lng,
          cidade: cli.cidade,
          endereco: cli.enderecoPadrao,
        })
      ) {
        const alreadyNear = clientPoints.some(
          (p) => haversineKm(p.lat, p.lng, cli.lat, cli.lng) < 0.03
        );
        if (!alreadyNear) {
          clientPoints.push({
            key: `cli-${cli.id}-main`,
            apelido: 'Endereço padrão',
            endereco: (cli.enderecoPadrao || '').trim() || 'Localização cadastrada',
            lat: cli.lat,
            lng: cli.lng,
            estradaDeChao: Boolean(cli.estradaDeChao),
          });
        }
      }

      if (clientPoints.length === 0) {
        withoutGeo += 1;
        continue;
      }

      for (const pt of clientPoints) {
        const ref = computeStoreRef(pt.lat, pt.lng);
        entries.push({
          key: pt.key,
          clienteId: cli.id,
          nome: cli.nome || `Cliente #${cli.id}`,
          telefone: cli.telefone || '',
          apelido: pt.apelido,
          endereco: pt.endereco,
          cidade: cli.cidade || '',
          estado: cli.estado || '',
          lat: pt.lat,
          lng: pt.lng,
          estradaDeChao: pt.estradaDeChao,
          distKm: ref.distKm,
          refLojaNome: ref.refLojaNome,
          withinCoverage: ref.withinCoverage,
        });
      }
    }

    entries.sort((a, b) => {
      if (a.distKm !== null && b.distKm !== null) return a.distKm - b.distKm;
      return a.nome.localeCompare(b.nome, 'pt-BR');
    });

    return { mappedClients: entries, clientsWithoutGeoCount: withoutGeo };
  }, [clientes, activeLoja, realLojas, effectiveCoverageKm]);

  const filteredClientsList = useMemo(() => {
    const q = clientSearch.trim().toLowerCase();
    if (!q) return mappedClients;
    return mappedClients.filter(
      (c) =>
        c.nome.toLowerCase().includes(q) ||
        c.endereco.toLowerCase().includes(q) ||
        c.cidade.toLowerCase().includes(q) ||
        c.apelido.toLowerCase().includes(q)
    );
  }, [mappedClients, clientSearch]);

  // Distância real dos entregadores até a loja selecionada (respeitando o alcance separado de cada veículo)
  const { visibleDrivers, outsideRadiusCount } = useMemo(() => {
    const vehicleRulesForCalc = {
      raioEntregadorKm: effectiveDispatchKm,
      ...effectiveVehicleLimits,
    };

    if (activeLoja) {
      const within: RankedDriverEntry[] = [];
      let outside = 0;
      for (const ent of realOnlineDrivers) {
        const reach = getEffectiveDriverMaxKm(
          ent,
          activeLoja,
          vehicleRulesForCalc,
          effectiveDispatchKm
        );
        const distKm = haversineKm(
          activeLoja.lat,
          activeLoja.lng,
          ent.lat,
          ent.lng
        );
        if (distKm <= reach.effectiveMaxKm) {
          within.push({
            entregador: ent,
            distKm,
            refLojaNome: activeLoja.nome,
            effectiveMaxKm: reach.effectiveMaxKm,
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
        const reach = getEffectiveDriverMaxKm(
          ent,
          null,
          vehicleRulesForCalc,
          effectiveDispatchKm
        );
        return {
          entregador: ent,
          distKm: null,
          refLojaNome: null,
          effectiveMaxKm: reach.effectiveMaxKm,
        };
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
      const reach = getEffectiveDriverMaxKm(
        ent,
        bestLoja,
        vehicleRulesForCalc,
        effectiveDispatchKm
      );
      return {
        entregador: ent,
        distKm: bestDist,
        refLojaNome: bestLoja.nome,
        effectiveMaxKm: reach.effectiveMaxKm,
      };
    });

    allRanked.sort((a, b) => {
      if (a.distKm === null && b.distKm === null) {
        return a.entregador.nome.localeCompare(b.entregador.nome);
      }
      if (a.distKm === null) return 1;
      if (b.distKm === null) return -1;
      return a.distKm - b.distKm;
    });

    return { visibleDrivers: allRanked, outsideRadiusCount: 0 };
  }, [
    realOnlineDrivers,
    activeLoja,
    realLojas,
    effectiveDispatchKm,
    effectiveVehicleLimits,
  ]);

  // Pontos reais usados para auto-enquadrar o mapa
  const allMapPoints = useMemo(() => {
    const pts: Array<{ lat: number; lng: number }> = [];
    if (showLojas) {
      if (activeLoja) {
        pts.push({ lat: activeLoja.lat, lng: activeLoja.lng });
      } else {
        for (const l of realLojas) {
          pts.push({ lat: l.lat, lng: l.lng });
        }
      }
    }
    if (showEntregadores) {
      for (const d of visibleDrivers) {
        pts.push({ lat: d.entregador.lat, lng: d.entregador.lng });
      }
    }
    if (showClientes) {
      for (const c of mappedClients) {
        pts.push({ lat: c.lat, lng: c.lng });
      }
    }
    return pts;
  }, [
    showLojas,
    showEntregadores,
    showClientes,
    activeLoja,
    realLojas,
    visibleDrivers,
    mappedClients,
  ]);

  const selectedLiveEntry = useMemo(() => {
    if (!selectedCourier) return null;
    return (
      visibleDrivers.find((item) => item.entregador.id === selectedCourier.id) ??
      null
    );
  }, [selectedCourier, visibleDrivers]);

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

  const selectedClientEntry = useMemo(() => {
    if (!selectedClient) return null;
    return mappedClients.find((c) => c.key === selectedClient.key) ?? null;
  }, [selectedClient, mappedClients]);

  const onlineCountNearStore = useCallback(
    (loja: Loja) => {
      const vehicleRulesForCalc = {
        raioEntregadorKm: effectiveDispatchKm,
        ...effectiveVehicleLimits,
      };
      return realOnlineDrivers.filter((d) => {
        const reach = getEffectiveDriverMaxKm(
          d,
          loja,
          vehicleRulesForCalc,
          effectiveDispatchKm
        );
        return haversineKm(loja.lat, loja.lng, d.lat, d.lng) <= reach.effectiveMaxKm;
      }).length;
    },
    [realOnlineDrivers, effectiveDispatchKm, effectiveVehicleLimits]
  );

  const clientsWithinStoreCoverage = useCallback(
    (loja: Loja) => {
      const storeCovKm = getEffectiveLojaCoverageKm(
        loja,
        undefined,
        effectiveCoverageKm
      );
      return mappedClients.filter(
        (c) => haversineKm(loja.lat, loja.lng, c.lat, c.lng) <= storeCovKm
      ).length;
    },
    [mappedClients, effectiveCoverageKm]
  );

  const initialCenter = useMemo(() => {
    if (activeLoja) return { lat: activeLoja.lat, lng: activeLoja.lng };
    if (realLojas.length > 0) return { lat: realLojas[0].lat, lng: realLojas[0].lng };
    if (realOnlineDrivers.length > 0) {
      return { lat: realOnlineDrivers[0].lat, lng: realOnlineDrivers[0].lng };
    }
    if (mappedClients.length > 0) {
      return { lat: mappedClients[0].lat, lng: mappedClients[0].lng };
    }
    return BRAZIL_NEUTRAL_CENTER;
  }, [activeLoja, realLojas, realOnlineDrivers, mappedClients]);

  const initialZoom = allMapPoints.length > 0 ? 13 : BRAZIL_NEUTRAL_ZOOM;

  return (
    <div className="bg-white border border-[#FFD6BA] rounded-2xl overflow-hidden shadow-xs">
      {/* Cabeçalho Operacional + Filtros de Camada */}
      <div className="px-4 sm:px-5 py-3.5 bg-gradient-to-r from-[#FFF4EB] via-[#FFF8F2] to-white border-b border-[#FFD6BA] space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                  realOnlineDrivers.length > 0
                    ? 'bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.18)]'
                    : 'bg-[#FF6A00]'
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
                  ? `${realOnlineDrivers.length} entregador(es) online`
                  : '0 entregadores online'}
              </span>
              {inRouteOnlineCount > 0 && (
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-orange-50 text-[#FF6A00] border border-orange-200">
                  {inRouteOnlineCount} em rota
                </span>
              )}
              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                {mappedClients.length} endereço(s) de cliente
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              {activeLoja
                ? `Foco em ${activeLoja.nome} (${activeLoja.cidade || activeLoja.endereco}) · Radar de cobertura de ${getEffectiveLojaCoverageKm(activeLoja, undefined, effectiveCoverageKm)} km e entregadores até ${getEffectiveLojaDispatchRadiusKm(activeLoja, undefined, effectiveDispatchKm)} km.`
                : `${realLojas.length} loja(s) com radar de cobertura (${effectiveCoverageKm} km padrão) · entregadores até ${effectiveDispatchKm} km · ${mappedClients.length} cliente(s) mapeado(s).`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto shrink-0">
            <div className="flex items-center gap-2 w-full sm:w-auto">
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
                  setSelectedClient(null);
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
                className="flex-1 sm:flex-none h-10 sm:h-9 px-3 rounded-xl border border-[#FFD6BA] text-xs font-semibold bg-white text-neutral-800 focus:outline-none focus:border-[#FF6A00] w-full sm:max-w-[230px]"
              >
                <option value={0}>
                  Todas as lojas ({realLojas.length})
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
                className="h-9 px-3 rounded-xl border border-[#FFD6BA] bg-white hover:bg-[#FFF8F2] text-xs font-bold text-neutral-700 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                title="Enquadrar todas as lojas, entregadores e clientes"
              >
                <Crosshair className="w-3.5 h-3.5 text-[#FF6A00]" />
                Enquadrar
              </button>
            )}

            <button
              type="button"
              onClick={() => void handleSyncNow()}
              disabled={syncingGeo}
              className="h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${syncingGeo ? 'animate-spin' : ''}`}
              />
              {syncingGeo ? 'Sincronizando...' : 'Sincronizar'}
            </button>
          </div>
        </div>

        {/* Controles rápidos de camadas + Legenda limpa */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#FFE6D4]">
          <span className="text-[11px] font-bold text-slate-500 mr-1">
            Camadas:
          </span>
          <button
            type="button"
            onClick={() => setShowLojas((v) => !v)}
            className={`h-7 px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
              showLojas
                ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Store className="w-3 h-3" />
            Lojas ({realLojas.length})
          </button>

          <button
            type="button"
            onClick={() => setShowRadar((v) => !v)}
            className={`h-7 px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
              showRadar
                ? 'bg-[#FFF0E6] text-[#FF6A00] border-[#FF6A00]/60'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
            title={`Anéis de radar de cobertura (${effectiveCoverageKm} km) nas lojas`}
          >
            <Radar className="w-3 h-3" />
            Radar cobertura ({effectiveCoverageKm} km)
          </button>

          <button
            type="button"
            onClick={() => setShowEntregadores((v) => !v)}
            className={`h-7 px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
              showEntregadores
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Navigation className="w-3 h-3" />
            Entregadores ({visibleDrivers.length})
          </button>

          <button
            type="button"
            onClick={() => setShowClientes((v) => !v)}
            className={`h-7 px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
              showClientes
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Users className="w-3 h-3" />
            Clientes ({mappedClients.length})
          </button>
        </div>

        {/* Controle direto de distância de cobertura do entregador, radar das lojas e alcance separado por veículo */}
        {canEditCoverage && onSaveCoverageKm && (
          <form
            onSubmit={handleSaveCoverageForm}
            className="pt-2.5 border-t border-[#FFE6D4] space-y-3"
          >
            <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-3">
              <div className="flex flex-wrap items-end gap-3">
                <div className="flex items-center gap-1.5 self-center text-[#FF6A00] pr-1">
                  <SlidersHorizontal className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-extrabold whitespace-nowrap">
                    Área de Cobertura Global:
                  </span>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-600 mb-1">
                    Teto geral entregador (km)
                  </label>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      min={1}
                      max={100}
                      step={0.5}
                      value={driverKmDraft}
                      onChange={(e) => {
                        setDriverKmDraft(e.target.value);
                        setCoverageError(null);
                      }}
                      className="w-24 h-8 px-2.5 rounded-lg border border-[#FFD6BA] bg-white text-xs font-mono-num font-bold text-slate-900 focus:outline-none focus:border-[#FF6A00]"
                    />
                    <span className="text-[11px] font-bold text-slate-500">km</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-600 mb-1">
                    Radar das lojas (km)
                  </label>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      min={1}
                      max={100}
                      step={0.5}
                      value={storeRadarKmDraft}
                      onChange={(e) => {
                        setStoreRadarKmDraft(e.target.value);
                        setCoverageError(null);
                      }}
                      className="w-24 h-8 px-2.5 rounded-lg border border-[#FFD6BA] bg-white text-xs font-mono-num font-bold text-slate-900 focus:outline-none focus:border-[#FF6A00]"
                    />
                    <span className="text-[11px] font-bold text-slate-500">km</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1">
                  {[5, 10, 12, 15, 20, 30].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setDriverKmDraft(String(preset));
                        setStoreRadarKmDraft(String(preset));
                        setCoverageError(null);
                      }}
                      className={`h-8 px-2 rounded-lg text-[11px] font-mono-num font-bold border transition-colors cursor-pointer ${
                        Math.abs(effectiveDispatchKm - preset) < 0.05 &&
                        Math.abs(effectiveCoverageKm - preset) < 0.05
                          ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                          : 'bg-white text-slate-700 border-[#FFD6BA] hover:bg-[#FFF0E6]'
                      }`}
                    >
                      {preset} km
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {coverageError && (
                  <span className="text-[11px] font-bold text-red-600">
                    {coverageError}
                  </span>
                )}
                <button
                  type="submit"
                  disabled={savingCoverage}
                  className={`h-8 px-3.5 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 ${
                    coverageDirty
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                      : 'bg-[#FF6A00] hover:bg-[#E55F00] text-white'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  {savingCoverage
                    ? 'Salvando...'
                    : coverageDirty
                      ? 'Salvar alterações (PIN)'
                      : 'Salvar cobertura (PIN)'}
                </button>
              </div>
            </div>

            {/* Alcance separado por tipo de veículo (Bicicleta, Bike elétrica, Moto, Carro) */}
            <div className="rounded-xl bg-white/90 border border-[#FFD6BA] p-3 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-slate-900">
                    Alcance separado por Veículo (km)
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500">
                    Cada veículo só recebe entregas dentro do seu limite (limitado ao teto da loja/global).
                  </span>
                </div>
                {highestVehicleKm > effectiveDispatchKm && (
                  <button
                    type="button"
                    onClick={() => {
                      setDriverKmDraft(String(highestVehicleKm));
                      setCoverageError(null);
                    }}
                    className="h-6 px-2.5 rounded-md bg-amber-100 hover:bg-amber-200 border border-amber-300 text-[10px] font-extrabold text-amber-900 cursor-pointer transition-colors"
                  >
                    Elevar teto geral para {highestVehicleKm} km
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {[
                  {
                    id: 'BICICLETA' as const,
                    label: 'Bicicleta',
                    value: bikeKmDraft,
                    setValue: setBikeKmDraft,
                    effective: effectiveVehicleLimits.veiculoKmBicicleta,
                    presets: [1, 2, 3, 4],
                    accent: 'text-emerald-700 bg-emerald-50 border-emerald-200',
                    Icon: Bike,
                  },
                  {
                    id: 'BIKE_ELETRICA' as const,
                    label: 'Bike elétrica',
                    value: ebikeKmDraft,
                    setValue: setEbikeKmDraft,
                    effective: effectiveVehicleLimits.veiculoKmBikeEletrica,
                    presets: [2, 4, 5, 6],
                    accent: 'text-sky-700 bg-sky-50 border-sky-200',
                    Icon: Zap,
                  },
                  {
                    id: 'MOTO' as const,
                    label: 'Moto',
                    value: motoKmDraft,
                    setValue: setMotoKmDraft,
                    effective: effectiveVehicleLimits.veiculoKmMoto,
                    presets: [5, 7, 10, 12],
                    accent: 'text-[#FF6A00] bg-orange-50 border-orange-200',
                    Icon: Motorbike,
                  },
                  {
                    id: 'CARRO' as const,
                    label: 'Carro',
                    value: carroKmDraft,
                    setValue: setCarroKmDraft,
                    effective: effectiveVehicleLimits.veiculoKmCarro,
                    presets: [7, 9, 12, 15],
                    accent: 'text-indigo-700 bg-indigo-50 border-indigo-200',
                    Icon: Car,
                  },
                ].map(({ id, label, value, setValue, effective, presets, accent, Icon }) => {
                  const isCappedByGlobal = effective > effectiveDispatchKm;
                  const realEffective = Math.min(effective, effectiveDispatchKm);
                  return (
                    <div
                      key={id}
                      className="rounded-lg border border-slate-200 bg-[#FFFDFB] p-2.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
                          <span
                            className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 ${accent}`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                          {label}
                        </span>
                        <span
                          className={`text-[10px] font-mono-num font-bold px-1.5 py-0.5 rounded ${
                            isCappedByGlobal
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                          title={
                            isCappedByGlobal
                              ? `Limitado pelo teto geral de ${effectiveDispatchKm} km`
                              : `Alcance efetivo de ${realEffective} km`
                          }
                        >
                          efetivo {realEffective} km
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          min={0.5}
                          max={100}
                          step={0.5}
                          value={value}
                          onChange={(e) => {
                            setValue(e.target.value);
                            setCoverageError(null);
                          }}
                          aria-label={`Alcance máximo ${label} em km`}
                          className="w-full h-8 px-2.5 rounded-lg border border-[#FFD6BA] bg-white text-xs font-mono-num font-extrabold text-slate-900 focus:outline-none focus:border-[#FF6A00]"
                        />
                        <span className="text-[11px] font-bold text-slate-500 shrink-0">
                          km
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1">
                        {presets.map((p) => (
                          <button
                            key={`${id}-${p}`}
                            type="button"
                            onClick={() => {
                              setValue(String(p));
                              setCoverageError(null);
                            }}
                            className={`h-6 px-1.5 rounded text-[10px] font-mono-num font-bold border transition-colors cursor-pointer ${
                              Math.abs(effective - p) < 0.05
                                ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-[#FFF0E6]'
                            }`}
                          >
                            {p}km
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </form>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Map Viewport */}
        <div className="lg:col-span-8 h-[380px] sm:h-[500px] lg:h-[600px] relative bg-[#FFF0E6]">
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

              {/* Circuito tipo radar mostrando a distância de cobertura das lojas sem bloquear a visibilidade */}
              <StoreRadarOverlay
                stores={activeLoja ? [activeLoja] : realLojas}
                focusedStoreId={selectedStoreEntry?.id ?? activeLoja?.id ?? null}
                coverageKm={effectiveCoverageKm}
                visible={showLojas && showRadar}
              />

              {/* Lojas cadastradas com localização real */}
              {showLojas &&
                realLojas.map((loja) => {
                  const storeCovKm = getEffectiveLojaCoverageKm(
                    loja,
                    undefined,
                    effectiveCoverageKm
                  );
                  const storeDispKm = getEffectiveLojaDispatchRadiusKm(
                    loja,
                    undefined,
                    effectiveDispatchKm
                  );
                  const hasCustom =
                    normalizeOptionalCoverageKm(loja.raioEntregadorKm) !== null ||
                    normalizeOptionalCoverageKm(loja.coberturaEntregaKm) !== null;
                  return (
                    <StorePin
                      key={`loja-${loja.id}`}
                      loja={loja}
                      isSelected={selectedStoreEntry?.id === loja.id}
                      showRadar={showRadar}
                      coverageKm={storeCovKm}
                      dispatchKm={storeDispKm}
                      hasCustomCoverage={hasCustom}
                      onSelect={(l, marker) => {
                        setSelectedCourier(null);
                        setSelectedClient(null);
                        setSelectedStore({ id: l.id, marker });
                      }}
                    />
                  );
                })}

              {/* Entregadores ONLINE com GPS real */}
              {showEntregadores &&
                visibleDrivers.map((entry) => (
                  <CourierPin
                    key={`ent-${entry.entregador.id}`}
                    entry={entry}
                    isSelected={
                      selectedLiveEntry?.entregador.id === entry.entregador.id
                    }
                    onSelect={(item, marker) => {
                      setSelectedStore(null);
                      setSelectedClient(null);
                      setSelectedCourier({ id: item.entregador.id, marker });
                    }}
                  />
                ))}

              {/* Endereços de clientes com localização cadastrada */}
              {showClientes &&
                mappedClients.map((entry) => (
                  <ClientPin
                    key={entry.key}
                    entry={entry}
                    isSelected={selectedClientEntry?.key === entry.key}
                    onSelect={(item, marker) => {
                      setSelectedStore(null);
                      setSelectedCourier(null);
                      setSelectedClient({ key: item.key, marker });
                    }}
                  />
                ))}

              {/* InfoWindow da Loja */}
              {selectedStoreEntry && selectedStore?.marker && (() => {
                const storeCovKm = getEffectiveLojaCoverageKm(
                  selectedStoreEntry,
                  undefined,
                  effectiveCoverageKm
                );
                const storeDispKm = getEffectiveLojaDispatchRadiusKm(
                  selectedStoreEntry,
                  undefined,
                  effectiveDispatchKm
                );
                const isCustomCov =
                  normalizeOptionalCoverageKm(selectedStoreEntry.coberturaEntregaKm) !== null;
                const isCustomDisp =
                  normalizeOptionalCoverageKm(selectedStoreEntry.raioEntregadorKm) !== null;
                return (
                  <InfoWindow
                    anchor={selectedStore.marker}
                    onCloseClick={() => setSelectedStore(null)}
                  >
                    <div className="p-1 min-w-[240px] max-w-[280px] space-y-1.5 text-xs text-neutral-800">
                      <p className="font-bold text-sm text-[#FF6A00]">
                        {selectedStoreEntry.nome}
                      </p>
                      <p className="text-neutral-600 leading-snug">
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
                      <div className="rounded-lg bg-[#FFF8F2] border border-[#FFD6BA] p-2 space-y-1">
                        <p className="font-mono-num text-[11px] text-neutral-700 flex items-center justify-between gap-2">
                          <span>Entregador até:</span>
                          <span className="inline-flex items-center gap-1">
                            <strong className="text-emerald-700">{storeDispKm} km</strong>
                            <span
                              className={`text-[9px] font-bold px-1 py-0.2 rounded ${
                                isCustomDisp
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {isCustomDisp ? 'Específica' : 'Global'}
                            </span>
                          </span>
                        </p>
                        <p className="font-mono-num text-[11px] text-neutral-700 flex items-center justify-between gap-2">
                          <span>Radar / entrega:</span>
                          <span className="inline-flex items-center gap-1">
                            <strong className="text-[#FF6A00]">{storeCovKm} km</strong>
                            <span
                              className={`text-[9px] font-bold px-1 py-0.2 rounded ${
                                isCustomCov
                                  ? 'bg-orange-100 text-[#FF6A00]'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {isCustomCov ? 'Específica' : 'Global'}
                            </span>
                          </span>
                        </p>
                      </div>
                      <p className="font-mono-num text-[11px] text-neutral-700">
                        Clientes no raio ({storeCovKm} km):{' '}
                        <strong className="text-blue-700">
                          {clientsWithinStoreCoverage(selectedStoreEntry)}
                        </strong>
                      </p>
                      <p className="font-mono-num text-[11px] text-neutral-700">
                        Entregadores ONLINE até {storeDispKm} km:{' '}
                        <strong className="text-emerald-700">
                          {onlineCountNearStore(selectedStoreEntry)}
                        </strong>
                      </p>
                      {canEditCoverage && onSaveStoreCoverageKm && (
                        <button
                          type="button"
                          onClick={() => openStoreCoverageModal(selectedStoreEntry)}
                          className="w-full mt-1.5 h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <SlidersHorizontal className="w-3.5 h-3.5" />
                          Editar cobertura desta loja (PIN)
                        </button>
                      )}
                    </div>
                  </InfoWindow>
                );
              })()}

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
                    <p className="text-[11px] text-slate-600 font-mono-num">
                      Veículo:{' '}
                      <strong className="text-slate-900">
                        {selectedLiveEntry.entregador.vehicleLabel}
                      </strong>{' '}
                      · alcance até{' '}
                      <strong className="text-emerald-700">
                        {selectedLiveEntry.effectiveMaxKm} km
                      </strong>
                    </p>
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

              {/* InfoWindow do Cliente */}
              {selectedClientEntry && selectedClient?.marker && (
                <InfoWindow
                  anchor={selectedClient.marker}
                  onCloseClick={() => setSelectedClient(null)}
                >
                  <div className="p-1 min-w-[235px] space-y-1 text-xs text-neutral-800">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-extrabold text-sm text-blue-700">
                        {selectedClientEntry.nome}
                      </p>
                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-blue-50 text-blue-700">
                        {selectedClientEntry.apelido}
                      </span>
                    </div>
                    <p className="text-neutral-700 leading-snug">
                      {selectedClientEntry.endereco}
                      {selectedClientEntry.cidade
                        ? ` · ${selectedClientEntry.cidade}`
                        : ''}
                      {selectedClientEntry.estado
                        ? `/${selectedClientEntry.estado}`
                        : ''}
                    </p>
                    {selectedClientEntry.telefone && (
                      <p className="text-[11px] text-neutral-500">
                        Tel: {selectedClientEntry.telefone}
                      </p>
                    )}
                    {selectedClientEntry.distKm !== null &&
                      selectedClientEntry.refLojaNome && (
                        <p className="font-mono-num text-[11px] text-neutral-700 pt-0.5">
                          Até <strong>{selectedClientEntry.refLojaNome}</strong>:{' '}
                          <strong
                            className={
                              selectedClientEntry.withinCoverage
                                ? 'text-emerald-700'
                                : 'text-red-600'
                            }
                          >
                            {selectedClientEntry.distKm.toFixed(2)} km
                          </strong>{' '}
                          <span className="text-[10px] text-neutral-500">
                            (
                            {selectedClientEntry.withinCoverage
                              ? 'dentro da cobertura'
                              : 'fora da cobertura'}
                            )
                          </span>
                        </p>
                      )}
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#FFF8F3] gap-2">
              <AlertCircle className="w-6 h-6 text-[#FF6A00]" />
              <p className="text-xs font-extrabold text-neutral-900">
                Google Maps indisponível neste ambiente.
              </p>
              <p className="text-[11px] text-neutral-600 max-w-xs">
                Configure a variável{' '}
                <span className="font-mono">VITE_GOOGLE_MAPS_API_KEY</span> para
                visualizar o mapa operacional em tempo real.
              </p>
            </div>
          )}

          {/* Legenda compacta no canto inferior esquerdo */}
          <div className="absolute left-3 bottom-3 pointer-events-none">
            <div className="bg-white/92 backdrop-blur-xs border border-[#FFD6BA] rounded-xl px-3 py-1.5 shadow-sm flex flex-wrap items-center gap-3 text-[10px] font-bold text-slate-700">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#FF6A00]" />
                Loja + Radar {effectiveCoverageKm} km
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Entregador
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                Cliente
              </span>
            </div>
          </div>
        </div>

        {/* Painel Lateral Sincronizado (Lojas + Entregadores + Clientes com localização) */}
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#FFD6BA] flex flex-col max-h-[520px] lg:max-h-[600px] bg-white">
          <div className="grid grid-cols-3 border-b border-[#FFD6BA] bg-[#FFF0E6]/70">
            <button
              type="button"
              onClick={() => setSidebarTab('LOJAS')}
              className={`px-2 py-2.5 text-[11px] font-bold transition-colors border-b-2 cursor-pointer ${
                sidebarTab === 'LOJAS'
                  ? 'border-[#FF6A00] text-[#FF6A00] bg-white'
                  : 'border-transparent text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Lojas ({realLojas.length})
            </button>
            <button
              type="button"
              onClick={() => setSidebarTab('ENTREGADORES')}
              className={`px-2 py-2.5 text-[11px] font-bold transition-colors border-b-2 cursor-pointer ${
                sidebarTab === 'ENTREGADORES'
                  ? 'border-[#FF6A00] text-[#FF6A00] bg-white'
                  : 'border-transparent text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Entreg. ({visibleDrivers.length})
            </button>
            <button
              type="button"
              onClick={() => setSidebarTab('CLIENTES')}
              className={`px-2 py-2.5 text-[11px] font-bold transition-colors border-b-2 cursor-pointer ${
                sidebarTab === 'CLIENTES'
                  ? 'border-blue-600 text-blue-700 bg-white'
                  : 'border-transparent text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Clientes ({mappedClients.length})
            </button>
          </div>

          {sidebarTab === 'CLIENTES' && (
            <div className="p-2.5 border-b border-[#FFF0E6] bg-slate-50/70">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-blue-600 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={clientSearch}
                  onChange={(e) => setClientSearch(e.target.value)}
                  placeholder="Buscar cliente ou endereço..."
                  className="w-full h-8 pl-8 pr-2.5 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          )}

          <div className="divide-y divide-[#FFF0E6] overflow-y-auto flex-1">
            {sidebarTab === 'LOJAS' ? (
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
                    const nearDrivers = onlineCountNearStore(loja);
                    const nearClients = clientsWithinStoreCoverage(loja);
                    const storeCovKm = getEffectiveLojaCoverageKm(
                      loja,
                      undefined,
                      effectiveCoverageKm
                    );
                    const storeDispKm = getEffectiveLojaDispatchRadiusKm(
                      loja,
                      undefined,
                      effectiveDispatchKm
                    );
                    const hasCustom =
                      normalizeOptionalCoverageKm(loja.raioEntregadorKm) !== null ||
                      normalizeOptionalCoverageKm(loja.coberturaEntregaKm) !== null;
                    return (
                      <div
                        key={loja.id}
                        className={`w-full px-4 py-3 flex items-center justify-between gap-2 text-sm hover:bg-[#FFF0E6]/50 transition-colors ${
                          activeLoja?.id === loja.id ? 'bg-[#FFF0E6]/70' : ''
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setRefLojaId(loja.id);
                            setFocusTarget({
                              lat: loja.lat,
                              lng: loja.lng,
                              zoom: 13,
                              tick: Date.now(),
                            });
                          }}
                          className="min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
                            <span className="font-bold text-neutral-900 truncate">
                              {loja.nome}
                            </span>
                            {hasCustom && (
                              <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-orange-100 text-[#FF6A00] shrink-0">
                                Específica
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-neutral-500 mt-0.5 pl-5 truncate">
                            {loja.endereco}
                            {loja.cidade ? ` · ${loja.cidade}` : ''}
                            {loja.estado ? `/${loja.estado}` : ''}
                          </p>
                          <p className="text-[10px] text-[#FF6A00] font-semibold mt-0.5 pl-5 font-mono-num">
                            Entreg. {storeDispKm} km · Radar {storeCovKm} km · {nearClients} cli · {nearDrivers} ent
                          </p>
                        </button>

                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                          <span
                            className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              loja.ativa
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-neutral-100 text-neutral-600'
                            }`}
                          >
                            {loja.ativa ? 'ABERTA' : 'FECHADA'}
                          </span>
                          {canEditCoverage && onSaveStoreCoverageKm && (
                            <button
                              type="button"
                              onClick={() => openStoreCoverageModal(loja)}
                              title="Editar cobertura específica desta loja (exige PIN ADM)"
                              className="h-6 px-2 rounded-md border border-[#FFD6BA] bg-white hover:bg-[#FFF0E6] text-[10px] font-bold text-[#FF6A00] inline-flex items-center gap-1 cursor-pointer"
                            >
                              <SlidersHorizontal className="w-3 h-3" />
                              Cobertura
                            </button>
                          )}
                        </div>
                      </div>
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
            ) : sidebarTab === 'ENTREGADORES' ? (
              <>
                {activeLoja && outsideRadiusCount > 0 && (
                  <div className="px-4 py-2 bg-amber-50 text-[11px] text-amber-800 font-semibold">
                    {outsideRadiusCount} entregador(es) ONLINE fora do raio de{' '}
                    {getEffectiveLojaDispatchRadiusKm(
                      activeLoja,
                      undefined,
                      effectiveDispatchKm
                    )}{' '}
                    km de {activeLoja.nome}.
                  </div>
                )}

                {visibleDrivers.length === 0 ? (
                  <div className="px-5 py-10 text-center space-y-2">
                    <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                      <Radio className="w-4 h-4" />
                    </div>
                    <p className="text-xs font-bold text-slate-700">
                      {activeLoja
                        ? `Nenhum entregador online até ${getEffectiveLojaDispatchRadiusKm(
                            activeLoja,
                            undefined,
                            effectiveDispatchKm
                          )} km de ${activeLoja.nome}.`
                        : 'Nenhum entregador online no momento.'}
                    </p>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Quando um entregador ligar o GPS no app, ele aparecerá aqui automaticamente e sairá assim que ficar offline.
                    </p>
                  </div>
                ) : (
                  visibleDrivers.map(
                    ({ entregador, distKm, refLojaNome, effectiveMaxKm }, idx) => {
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
                              <span className="font-semibold text-slate-700">
                                {entregador.vehicleLabel} (até {effectiveMaxKm} km)
                              </span>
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
                {filteredClientsList.length === 0 ? (
                  <div className="px-5 py-10 text-center space-y-2">
                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center mx-auto">
                      <Home className="w-4 h-4" />
                    </div>
                    <p className="text-xs font-bold text-slate-700">
                      {mappedClients.length === 0
                        ? 'Nenhum cliente com localização cadastrada ainda.'
                        : 'Nenhum cliente encontrado para a busca.'}
                    </p>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Assim que o cliente salvar o endereço com pino/localização no app, ele aparecerá aqui no mapa.
                    </p>
                  </div>
                ) : (
                  filteredClientsList.map((entry) => (
                    <button
                      key={entry.key}
                      type="button"
                      onClick={() =>
                        setFocusTarget({
                          lat: entry.lat,
                          lng: entry.lng,
                          zoom: 16,
                          tick: Date.now(),
                        })
                      }
                      className="w-full text-left px-4 py-3 flex items-center justify-between gap-2 text-sm hover:bg-blue-50/50 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <Home className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span className="font-bold text-slate-900 truncate">
                            {entry.nome}
                          </span>
                          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 shrink-0">
                            {entry.apelido}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 pl-5 truncate">
                          {entry.endereco}
                          {entry.cidade ? ` · ${entry.cidade}` : ''}
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        {entry.distKm !== null ? (
                          <>
                            <p
                              className={`font-mono-num font-bold text-xs ${
                                entry.withinCoverage
                                  ? 'text-emerald-700'
                                  : 'text-red-600'
                              }`}
                            >
                              {entry.distKm.toFixed(2)} km
                            </p>
                            {entry.refLojaNome && (
                              <p className="text-[10px] text-slate-500 max-w-[105px] truncate">
                                até {entry.refLojaNome}
                              </p>
                            )}
                          </>
                        ) : (
                          <span className="text-[10px] font-semibold text-blue-700">
                            No mapa
                          </span>
                        )}
                      </div>
                    </button>
                  ))
                )}

                {clientsWithoutGeoCount > 0 && (
                  <div className="px-4 py-2.5 bg-slate-50 text-[10px] text-slate-500">
                    {clientsWithoutGeoCount} cliente(s) cadastrado(s) ainda sem localização GPS definida no endereço.
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Modal: Confirmar alteração de cobertura global com PIN ADM (4 dígitos) */}
      {globalPinModalOpen && pendingGlobalCoverage && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-[1px] flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="w-full max-w-sm bg-white rounded-2xl border border-[#FFD6BA] shadow-2xl overflow-hidden apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span className="text-sm font-extrabold">
                  Confirmar Cobertura com PIN ADM
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!savingCoverage) {
                    setGlobalPinModalOpen(false);
                    setGlobalPinError(null);
                  }
                }}
                className="w-7 h-7 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => void handleConfirmGlobalCoverageWithPin(e)}
              className="p-4 sm:p-5 space-y-4 overflow-y-auto apk-modal-scroll"
            >
              <div className="rounded-xl bg-[#FFF8F2] border border-[#FFD6BA] p-3 text-xs space-y-1.5">
                <p className="font-bold text-slate-800">
                  Novos valores globais de cobertura:
                </p>
                <p className="font-mono-num text-slate-700">
                  Teto geral do entregador:{' '}
                  <strong className="text-emerald-700">
                    {pendingGlobalCoverage.raioEntregadorKm} km
                  </strong>
                </p>
                <p className="font-mono-num text-slate-700">
                  Radar / cobertura das lojas:{' '}
                  <strong className="text-[#FF6A00]">
                    {pendingGlobalCoverage.coberturaEntregaKm} km
                  </strong>
                </p>
                <div className="pt-1.5 border-t border-[#FFE2CC] grid grid-cols-2 gap-1.5 font-mono-num text-[11px]">
                  <p className="text-slate-700">
                    Bicicleta:{' '}
                    <strong className="text-emerald-700">
                      {pendingGlobalCoverage.veiculoKmBicicleta} km
                    </strong>
                  </p>
                  <p className="text-slate-700">
                    Bike elétrica:{' '}
                    <strong className="text-sky-700">
                      {pendingGlobalCoverage.veiculoKmBikeEletrica} km
                    </strong>
                  </p>
                  <p className="text-slate-700">
                    Moto:{' '}
                    <strong className="text-[#FF6A00]">
                      {pendingGlobalCoverage.veiculoKmMoto} km
                    </strong>
                  </p>
                  <p className="text-slate-700">
                    Carro:{' '}
                    <strong className="text-indigo-700">
                      {pendingGlobalCoverage.veiculoKmCarro} km
                    </strong>
                  </p>
                </div>
                <p className="text-[11px] text-slate-500 pt-1">
                  Lojas com cobertura individual configurada mantêm seus próprios tetos, respeitando o limite de cada veículo.
                </p>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#FF6A00]" />
                  PIN ADM (4 dígitos) *
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={4}
                  autoFocus
                  required
                  value={globalPinInput}
                  onChange={(e) => {
                    setGlobalPinInput(e.target.value.replace(/\D/g, '').slice(0, 4));
                    setGlobalPinError(null);
                  }}
                  placeholder="••••"
                  className="w-full h-11 px-4 rounded-xl border-2 border-[#FFD6BA] focus:border-[#FF6A00] focus:outline-none text-center text-lg font-mono-num font-extrabold tracking-[0.5em] text-slate-900 bg-white"
                />
              </div>

              {globalPinError && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700">
                  {globalPinError}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  disabled={savingCoverage}
                  onClick={() => {
                    setGlobalPinModalOpen(false);
                    setGlobalPinError(null);
                  }}
                  className="h-10 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={savingCoverage || globalPinInput.length !== 4}
                  className="h-10 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  {savingCoverage ? 'Validando...' : 'Confirmar e Salvar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Editar cobertura específica de uma loja (entregador + radar/entrega) com PIN ADM (4 dígitos) */}
      {editingStoreCoverageLoja && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-[1px] flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="w-full max-w-md bg-white rounded-2xl border border-[#FFD6BA] shadow-2xl overflow-hidden max-h-[92dvh] flex flex-col apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Store className="w-4 h-4 shrink-0" />
                  <span className="text-sm font-extrabold truncate">
                    Cobertura da Loja · {editingStoreCoverageLoja.nome}
                  </span>
                </div>
                <p className="text-[11px] text-white/85 truncate mt-0.5">
                  {editingStoreCoverageLoja.cidade || editingStoreCoverageLoja.endereco}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!savingStoreCoverage) {
                    setEditingStoreCoverageId(null);
                    setStoreCoverageError(null);
                  }
                }}
                className="w-7 h-7 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => void handleSaveStoreCoverageWithPin(e)}
              className="p-5 space-y-4 overflow-y-auto"
            >
              {/* Cobertura específica do Entregador para esta loja */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                    <Navigation className="w-3.5 h-3.5 text-emerald-600" />
                    Cobertura do Entregador nesta loja (km)
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!storeUseCustomDriverKm}
                      onChange={(e) => {
                        const useGlobal = e.target.checked;
                        setStoreUseCustomDriverKm(!useGlobal);
                        if (!useGlobal && !storeDriverKmInput) {
                          setStoreDriverKmInput(String(dispatchRadiusKm));
                        }
                        setStoreCoverageError(null);
                      }}
                      className="rounded border-slate-300 text-[#FF6A00] focus:ring-[#FF6A00]"
                    />
                    Usar global ({dispatchRadiusKm} km)
                  </label>
                </div>

                {storeUseCustomDriverKm ? (
                  <>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        max={100}
                        step={0.5}
                        required
                        value={storeDriverKmInput}
                        onChange={(e) => {
                          setStoreDriverKmInput(e.target.value);
                          setStoreCoverageError(null);
                        }}
                        className="w-28 h-9 px-3 rounded-lg border border-emerald-300 bg-white text-sm font-mono-num font-extrabold text-slate-900 focus:outline-none focus:border-emerald-600"
                      />
                      <span className="text-xs font-bold text-slate-600">km</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[3, 5, 8, 10, 12, 15, 20, 30].map((preset) => (
                        <button
                          key={`drv-${preset}`}
                          type="button"
                          onClick={() => {
                            setStoreUseCustomDriverKm(true);
                            setStoreDriverKmInput(String(preset));
                            setStoreCoverageError(null);
                          }}
                          className={`h-7 px-2 rounded-lg text-[11px] font-mono-num font-bold border transition-colors cursor-pointer ${
                            Number(storeDriverKmInput.replace(',', '.')) === preset
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-white text-slate-700 border-emerald-200 hover:bg-emerald-50'
                          }`}
                        >
                          {preset} km
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-[11px] text-slate-600">
                    Seguindo o padrão global do ADM:{' '}
                    <strong className="font-mono-num text-emerald-700">
                      {dispatchRadiusKm} km
                    </strong>
                    .
                  </p>
                )}

                {(() => {
                  const storeCapPreview = storeUseCustomDriverKm
                    ? normalizeOptionalCoverageKm(storeDriverKmInput) ?? dispatchRadiusKm
                    : dispatchRadiusKm;
                  return (
                    <div className="pt-2 border-t border-emerald-200/70 text-[10px] text-slate-600 font-mono-num">
                      <span className="font-sans font-bold text-slate-700">
                        Alcance efetivo por veículo nesta loja:{' '}
                      </span>
                      Bike {Math.min(storeCapPreview, effectiveVehicleLimits.veiculoKmBicicleta)} km ·
                      Bike elét. {Math.min(storeCapPreview, effectiveVehicleLimits.veiculoKmBikeEletrica)} km ·
                      Moto {Math.min(storeCapPreview, effectiveVehicleLimits.veiculoKmMoto)} km ·
                      Carro {Math.min(storeCapPreview, effectiveVehicleLimits.veiculoKmCarro)} km
                    </div>
                  );
                })()}
              </div>

              {/* Radar / cobertura de entrega específica desta loja */}
              <div className="rounded-xl border border-[#FFD6BA] bg-[#FFF8F2] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                    <Radar className="w-3.5 h-3.5 text-[#FF6A00]" />
                    Radar / Entrega desta loja (km)
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!storeUseCustomRadarKm}
                      onChange={(e) => {
                        const useGlobal = e.target.checked;
                        setStoreUseCustomRadarKm(!useGlobal);
                        if (!useGlobal && !storeRadarKmInput) {
                          setStoreRadarKmInput(String(coverageKm));
                        }
                        setStoreCoverageError(null);
                      }}
                      className="rounded border-slate-300 text-[#FF6A00] focus:ring-[#FF6A00]"
                    />
                    Usar global ({coverageKm} km)
                  </label>
                </div>

                {storeUseCustomRadarKm ? (
                  <>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        max={100}
                        step={0.5}
                        required
                        value={storeRadarKmInput}
                        onChange={(e) => {
                          setStoreRadarKmInput(e.target.value);
                          setStoreCoverageError(null);
                        }}
                        className="w-28 h-9 px-3 rounded-lg border border-[#FFD6BA] bg-white text-sm font-mono-num font-extrabold text-slate-900 focus:outline-none focus:border-[#FF6A00]"
                      />
                      <span className="text-xs font-bold text-slate-600">km</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[3, 5, 8, 10, 12, 15, 20, 30].map((preset) => (
                        <button
                          key={`rad-${preset}`}
                          type="button"
                          onClick={() => {
                            setStoreUseCustomRadarKm(true);
                            setStoreRadarKmInput(String(preset));
                            setStoreCoverageError(null);
                          }}
                          className={`h-7 px-2 rounded-lg text-[11px] font-mono-num font-bold border transition-colors cursor-pointer ${
                            Number(storeRadarKmInput.replace(',', '.')) === preset
                              ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                              : 'bg-white text-slate-700 border-[#FFD6BA] hover:bg-[#FFF0E6]'
                          }`}
                        >
                          {preset} km
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-[11px] text-slate-600">
                    Seguindo o padrão global do ADM:{' '}
                    <strong className="font-mono-num text-[#FF6A00]">
                      {coverageKm} km
                    </strong>
                    .
                  </p>
                )}
              </div>

              {(storeUseCustomDriverKm || storeUseCustomRadarKm) && (
                <button
                  type="button"
                  onClick={() => {
                    setStoreUseCustomDriverKm(false);
                    setStoreUseCustomRadarKm(false);
                    setStoreCoverageError(null);
                  }}
                  className="text-[11px] font-bold text-slate-600 hover:text-[#FF6A00] inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Restaurar ambos para o padrão global (requer PIN para salvar)
                </button>
              )}

              {/* Campo obrigatório do PIN ADM de 4 dígitos */}
              <div className="pt-1 border-t border-slate-100">
                <label className="block text-xs font-extrabold text-slate-800 mb-1.5 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#FF6A00]" />
                  PIN ADM (4 dígitos) para salvar *
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={4}
                  required
                  value={storeCoveragePinInput}
                  onChange={(e) => {
                    setStoreCoveragePinInput(
                      e.target.value.replace(/\D/g, '').slice(0, 4)
                    );
                    setStoreCoverageError(null);
                  }}
                  placeholder="••••"
                  className="w-full h-11 px-4 rounded-xl border-2 border-[#FFD6BA] focus:border-[#FF6A00] focus:outline-none text-center text-lg font-mono-num font-extrabold tracking-[0.5em] text-slate-900 bg-white"
                />
              </div>

              {storeCoverageError && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700">
                  {storeCoverageError}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  disabled={savingStoreCoverage}
                  onClick={() => {
                    setEditingStoreCoverageId(null);
                    setStoreCoverageError(null);
                  }}
                  className="h-10 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={savingStoreCoverage || storeCoveragePinInput.length !== 4}
                  className="h-10 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  {savingStoreCoverage ? 'Salvando...' : 'Salvar com PIN ADM'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
