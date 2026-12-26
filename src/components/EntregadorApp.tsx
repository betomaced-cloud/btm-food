import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BellRing,
  Bug,
  Camera,
  CheckCircle2,
  Clock,
  CloudRain,
  Compass,
  Download,
  Gift,
  Headphones,
  LocateFixed,
  LocateOff,
  Lock,
  Mail,
  MapPin,
  Navigation,
  RefreshCw,
  RotateCcw,
  Settings,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  User,
  Volume2,
  Wallet,
  Wifi,
  WifiOff,
  Wrench,
  X,
} from 'lucide-react';
import {
  BATCH_ROUTE_DRIVER_BONUS_REAIS,
  BTMFOOD_ICON_ENTREGADOR_URL,
  BootstrapData,
  DRIVER_CALL_TIMEOUT_MS,
  DRIVER_GPS_ACTION_RADIUS_METERS,
  DRIVER_GPS_CUSTOMER_BLOCKED_MSG,
  DRIVER_GPS_STORE_BLOCKED_MSG,
  DRIVER_RETRY_ALONE_MS,
  DRIVER_VEHICLE_OPTIONS,
  DriverVehicleType,
  Entregador,
  Loja,
  MAX_BATCH_DELIVERY_DISTANCE_KM,
  MAX_DISPATCH_RADIUS_KM,
  MAX_DRIVER_BATCH_ORDERS,
  Pedido,
  calculateBatchAdditionalOrderPayout,
  calculateStoreWaitFee,
  canDriverAcceptBatchOrder,
  formatBRL,
  formatDateTime,
  fromCents,
  getDriverActiveBatchOrders,
  getDriverVehicleDisplayLabel,
  getEffectiveDriverMaxKm,
  getPedidoAdmFinalizacaoInfo,
  getProximityDispatchQueue,
  getVehicleMaxKm,
  haversineKm,
  isPedidoConfirmedPaid,
  isSafeExternalUrl,
  isValidCpf,
  isValidEmail,
  maskCpf,
  normalizeDriverVehicleType,
  orderBatchDeliveriesByProximity,
  parseAtendimentoSaldoMovs,
  parseCaixaMovimentacoes,
  parseDispatchTimeoutRules,
  parseDriverVehicleChangeRequests,
  parseGfoodPlatformRules,
  stripDocumentDigits,
  toCents,
} from '../types/btm.ts';
import {
  playDriverNewRideAlert,
  preloadDriverAlertAudio,
  showDriverBackgroundNotification,
  startDriverBackgroundKeepAlive,
  stopDriverAlert,
  stopDriverBackgroundKeepAlive,
  unlockDriverAudio,
} from '../lib/driverAlertAudio.ts';
import {
  enableDriverPushNotifications,
  getPushPermissionState,
  pingDriverServiceWorkerKeepAlive,
  syncDriverPushSubscriptionIfAllowed,
} from '../lib/push-client.ts';
import { auth } from '../lib/firebase.ts';
import {
  ADMIN_EMAIL_LOCKED_MSG,
  isProtectedAdminEmailAccount,
  isProtectedAdminEmailSync,
} from '../lib/firestore-adm.ts';
import {
  EMPTY_MAINTENANCE_CONFIG,
  type MaintenanceConfig,
  resolveMaintenanceForLocation,
} from '../lib/maintenance-regions.ts';
import {
  type OfflineMapPackMeta,
  autoUpdateOutdatedMapPacksIfOnline,
  buildAvailableOfflineCities,
  isMapPackOutdated,
  listDownloadedMapPacks,
} from '../lib/offline-map-packs.ts';
import {
  EmailVerificationModal,
  PendingEmailVerification,
} from './EmailVerificationModal.tsx';
import {
  DeliverySuccessSummary,
  OfflineDeliveryPinModal,
} from './OfflineDeliveryPinModal.tsx';
import { GiftDoorPhotoModal } from './GiftDoorPhotoModal.tsx';
import {
  DELIVERY_PIN_ERROR_MSG,
  DRIVER_HIDDEN_CUSTOMER_LABEL,
  canDriverSeeCustomerName,
  extractPedidoPinHash,
} from '../lib/delivery-pin.ts';
import {
  OFFLINE_PACKAGE_UPDATED_EVENT,
  getOfflineDeliveryPackage,
  prefetchDeliveryOfflinePackage,
} from '../lib/offline-delivery-package.ts';
import { OrderChatBox } from './OrderChatBox.tsx';
import { EntregadorRunMap } from './EntregadorRunMap.tsx';
import { OfflineRegionMapModal } from './OfflineRegionMapModal.tsx';
import {
  getEffectiveDriverStatus,
  isDriverHeartbeatFresh,
  isValidNonZeroCoords,
} from '../lib/geo-validation.ts';
import {
  type DriverGpsVoicePersona,
  GPS_VOICE_CONFIG_EVENT,
  type GpsVoicePackConfig,
  preloadAllLendarioAudios,
  readGpsVoiceConfig,
  setDriverGpsVoicePersona,
  speakDriverPersonaDeliveryCompleted,
  speakDriverVoiceSample,
  speakLendarioDriverEvent,
  unlockLendarioAudioContext,
} from '../lib/gps-voice-navigation.ts';

interface SingleSwipeTrackProps {
  disabled?: boolean;
  variant: 'accept' | 'decline';
  label: string;
  onComplete: () => void;
}

const SingleSwipeTrack: React.FC<SingleSwipeTrackProps> = ({
  disabled,
  variant,
  label,
  onComplete,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const currentOffsetRef = useRef(0);
  const maxTravelRef = useRef(200);
  const [offsetPx, setOffsetPx] = useState(0);
  const [maxTravelPx, setMaxTravelPx] = useState(200);
  const [isDragging, setIsDragging] = useState(false);

  const THUMB_WIDTH = 56;
  const PADDING = 4;

  const measureMaxTravel = () => {
    const width = trackRef.current?.clientWidth ?? 280;
    return Math.max(80, width - THUMB_WIDTH - PADDING * 2);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    // Garante que só arrasta a partir da alça ou início do trilho, nunca por clique acidental
    const measured = measureMaxTravel();
    maxTravelRef.current = measured;
    setMaxTravelPx(measured);
    draggingRef.current = true;
    setIsDragging(true);
    startXRef.current = e.clientX - currentOffsetRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || disabled) return;
    const raw = e.clientX - startXRef.current;
    const clamped = Math.max(0, Math.min(maxTravelRef.current, raw));
    currentOffsetRef.current = clamped;
    setOffsetPx(clamped);
  };

  const finishDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    const ratio =
      maxTravelRef.current > 0
        ? currentOffsetRef.current / maxTravelRef.current
        : 0;
    currentOffsetRef.current = 0;
    setOffsetPx(0);
    if (disabled) return;
    // Só dispara se deslizar praticamente até o final (>= 88%) para evitar toque acidental no bolso
    if (ratio >= 0.88) {
      onComplete();
    }
  };

  const progressPct =
    maxTravelPx > 0 ? Math.min(100, Math.max(0, (offsetPx / maxTravelPx) * 100)) : 0;
  const isAccept = variant === 'accept';

  return (
    <div
      ref={trackRef}
      role="slider"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progressPct)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      className={`relative h-14 w-full rounded-2xl border-2 overflow-hidden flex items-center select-none touch-none cursor-grab active:cursor-grabbing ${
        isAccept
          ? 'bg-emerald-600 border-emerald-700 text-white shadow-sm'
          : 'bg-red-50 border-red-300 text-red-700'
      } ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
    >
      {/* Preenchimento visual conforme o dedo arrasta */}
      <div
        style={{
          width: `${Math.max(0, offsetPx + THUMB_WIDTH + PADDING)}px`,
          transition: isDragging ? 'none' : 'width 200ms ease',
        }}
        className={`absolute inset-y-0 left-0 pointer-events-none ${
          isAccept ? 'bg-emerald-700/80' : 'bg-red-200/85'
        }`}
      />

      {/* Texto centralizado no trilho */}
      <div className="relative z-10 w-full pl-16 pr-3 text-center pointer-events-none">
        <span
          className={`text-xs sm:text-sm font-extrabold tracking-wide block truncate ${
            isAccept ? 'text-white' : 'text-red-700'
          }`}
        >
          {label}
        </span>
      </div>

      {/* Alça deslizável */}
      <div
        style={{
          transform: `translateX(${offsetPx}px)`,
          transition: isDragging ? 'none' : 'transform 200ms ease',
        }}
        className={`absolute left-1 z-20 w-14 h-11 rounded-xl shadow-md flex items-center justify-center font-extrabold pointer-events-none ${
          isAccept
            ? 'bg-white text-emerald-700'
            : 'bg-red-500 text-white'
        }`}
      >
        <ArrowRight className="w-5 h-5" />
      </div>
    </div>
  );
};

interface SwipeDecisionSliderProps {
  disabled?: boolean;
  onAccept: () => void;
}

const SwipeDecisionSlider: React.FC<SwipeDecisionSliderProps> = ({
  disabled,
  onAccept,
}) => {
  return (
    <div className="select-none">
      <SingleSwipeTrack
        disabled={disabled}
        variant="accept"
        label=">>> DESLIZE PARA ACEITAR CORRIDA"
        onComplete={onAccept}
      />
    </div>
  );
};

function isValidGeoCoord(
  lat: number | null | undefined,
  lng: number | null | undefined
): boolean {
  return (
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    (Math.abs(lat) > 0.0001 || Math.abs(lng) > 0.0001)
  );
}

interface EntregadorAppProps {
  data: BootstrapData;
  busy: boolean;
  isOnline?: boolean;
  pendingSyncCount?: number;
  maintenanceConfig?: MaintenanceConfig;
  verifiedEntregadorId?: number | null;
  simulatingGpsForId: number | null;
  gpsWarningMessage?: string | null;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  menuSignal?: {
    type:
      | 'PERFIL'
      | 'PEDIDOS'
      | 'ENDERECO'
      | 'MEU_VEICULO'
      | 'GPS_3D'
      | 'BAIXAR_MAPAS'
      | 'CONFIGURACOES';
    tick: number;
  } | null;
  onNotify?: (type: 'ok' | 'err', text: string) => void;
  onToggleSimulatingGps: (entregadorId: number) => void;
  onToggleGps: (
    entregadorId: number,
    active: boolean,
    climaDeclarado?: 'TEMPO_BOM' | 'MAU_TEMPO'
  ) => Promise<void>;
  onRefresh: () => Promise<void>;
  onCreateEntregador: (payload: {
    nome: string;
    telefone: string;
    email?: string;
    cpf: string;
    cnh?: string;
    crlv?: string;
    pix?: string;
    veiculo?: string;
    tipoVeiculo?: string;
    endereco?: string;
    cidade?: string;
    fotoRosto: string;
    selfRegister?: boolean;
  }) => Promise<Entregador | void>;
  onRequestSecurityChange: (
    entregadorId: number,
    campo: 'CPF' | 'FOTO_ROSTO',
    novoValor: string
  ) => Promise<{ pending: boolean; email: string; campo: 'CPF' | 'FOTO_ROSTO' }>;
  onConfirmSecurityChange: (
    entregadorId: number,
    campo: 'CPF' | 'FOTO_ROSTO',
    code: string
  ) => Promise<boolean>;
  onAcceptOrder: (pedidoId: number, entregadorId: number) => Promise<void>;
  onDeclineOrder: (pedidoId: number, entregadorId: number) => Promise<void>;
  onTimeoutOrder?: (pedidoId: number, entregadorId: number) => Promise<void>;
  onConfirmPickup?: (pedidoId: number, entregadorId: number) => Promise<void>;
  onRequestVehicleHandoff?: (
    pedidoId: number,
    entregadorId: number,
    motivo: string
  ) => Promise<void>;
  onArrivedAtCustomer?: (
    pedidoId: number,
    entregadorId: number,
    lat?: number | null,
    lng?: number | null
  ) => Promise<void>;
  onInitiateReturn?: (pedidoId: number, entregadorId: number) => Promise<void>;
  onDeliverOrder: (
    pedidoId: number,
    entregadorId: number,
    codigoConfirmacao: string,
    lat?: number | null,
    lng?: number | null,
    brindeProof?: {
      fotoDataUrl: string;
      capturedAtIso: string;
      lat: number | null;
      lng: number | null;
    }
  ) => Promise<boolean>;
  onVerifyEmailCode: (payload: {
    email: string;
    tipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
    targetId: number;
    code: string;
  }) => Promise<boolean>;
  onResendEmailCode: (payload: {
    email: string;
    tipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
    targetId: number;
    nome?: string;
  }) => Promise<boolean>;
  onOpenSupport: (entregadorNome: string) => void;
}

export const EntregadorApp: React.FC<EntregadorAppProps> = ({
  data,
  busy,
  isOnline = true,
  pendingSyncCount = 0,
  maintenanceConfig = EMPTY_MAINTENANCE_CONFIG,
  verifiedEntregadorId,
  simulatingGpsForId,
  gpsWarningMessage = null,
  apiFetch,
  menuSignal,
  onNotify,
  onToggleSimulatingGps,
  onToggleGps,
  onRefresh,
  onCreateEntregador,
  onRequestSecurityChange,
  onConfirmSecurityChange,
  onAcceptOrder,
  onDeclineOrder,
  onTimeoutOrder,
  onConfirmPickup,
  onRequestVehicleHandoff,
  onArrivedAtCustomer,
  onInitiateReturn,
  onDeliverOrder,
  onVerifyEmailCode,
  onResendEmailCode,
  onOpenSupport,
}) => {
  const lockedDriverId =
    verifiedEntregadorId ??
    data.entregadores.find((e) => e.status !== 'RESERVA')?.id ??
    data.entregadores[0]?.id ??
    0;

  const mode = 'painel' as const;
  const [pendingVerify, setPendingVerify] =
    useState<PendingEmailVerification | null>(null);
  const [pinModalPedido, setPinModalPedido] = useState<Pedido | null>(null);
  const [giftPhotoPedido, setGiftPhotoPedido] = useState<Pedido | null>(null);
  const [offlinePkgVersion, setOfflinePkgVersion] = useState(0);
  const [entregaConfirmadaInfo, setEntregaConfirmadaInfo] = useState<{
    pedidoId: number;
    valor: string;
    taxaEsperaLoja?: string;
    totalRecebido?: string;
    offlinePending?: boolean;
  } | null>(null);
  const [liveDriverGps, setLiveDriverGps] = useState<{
    lat: number;
    lng: number;
    accuracy: number;
    heading: number | null;
    speed: number | null;
    updatedAt: number;
  } | null>(null);
  const [offlineMapsModalOpen, setOfflineMapsModalOpen] = useState(false);
  const [runMapFullscreen, setRunMapFullscreen] = useState(false);
  const [standaloneMapOpen, setStandaloneMapOpen] = useState(false);
  const [downloadedMapPacks, setDownloadedMapPacks] = useState<OfflineMapPackMeta[]>([]);
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const [breakdownMotivo, setBreakdownMotivo] = useState('');
  const [breakdownErro, setBreakdownErro] = useState<string | null>(null);
  const [arrivedStoreInfo, setArrivedStoreInfo] = useState<{
    pedidoId: number;
    clienteNome: string;
    lojaNome?: string;
    distanciaMetros?: number | null;
  } | null>(null);
  const [arrivingStoreBusy, setArrivingStoreBusy] = useState(false);
  const [returnCodeInput, setReturnCodeInput] = useState('');
  const [returnCodeBusy, setReturnCodeBusy] = useState(false);
  const [deliveryToolsOpen, setDeliveryToolsOpen] = useState(false);
  const [vehicleBusy, setVehicleBusy] = useState(false);
  const [vehicleReqModalOpen, setVehicleReqModalOpen] = useState(false);
  const [vehicleReqTarget, setVehicleReqTarget] = useState<DriverVehicleType>('MOTO');
  const [vehicleReqMotivo, setVehicleReqMotivo] = useState('');
  const [vehicleReqError, setVehicleReqError] = useState<string | null>(null);
  const [profileVehicleLockWarning, setProfileVehicleLockWarning] = useState(false);

  // Sistema de ocorrência em estrada / barro durante a entrega
  const [mudReportOpen, setMudReportOpen] = useState(false);
  const [mudReportMensagem, setMudReportMensagem] = useState(
    'Agarrei no barro a caminho do cliente.'
  );
  const [mudReportClienteMentiu, setMudReportClienteMentiu] = useState(false);
  const [mudReportBusy, setMudReportBusy] = useState(false);

  // Modais do menu do entregador (Meu Perfil / Meu Veículo) e relato de erro
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [profileModalSection, setProfileModalSection] = useState<'PERFIL' | 'ENDERECO'>('PERFIL');
  const [securityPanelOpen, setSecurityPanelOpen] = useState(false);
  const [extratoModalOpen, setExtratoModalOpen] = useState(false);
  const [bugReportOpen, setBugReportOpen] = useState(false);
  const [bugReportText, setBugReportText] = useState('');
  const [bugReportBusy, setBugReportBusy] = useState(false);
  const [presenceNowMs, setPresenceNowMs] = useState<number>(() => Date.now());
  const [togglePendingTarget, setTogglePendingTarget] = useState<
    'ONLINE' | 'OFFLINE' | null
  >(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setPresenceNowMs(Date.now());
      }
    }, 10_000);
    return () => window.clearInterval(id);
  }, []);

  const platformRules = useMemo(
    () => parseGfoodPlatformRules(data.configuracoes),
    [data.configuracoes]
  );

  const dispatchRadiusKm = platformRules.raioEntregadorKm || MAX_DISPATCH_RADIUS_KM;

  const activeEntregador = useMemo(
    () =>
      data.entregadores.find((e) => e.id === lockedDriverId) ??
      data.entregadores[0] ??
      null,
    [data.entregadores, lockedDriverId]
  );

  const [isProtectedAdminEmailAsync, setIsProtectedAdminEmailAsync] = useState(false);

  const isProtectedAdminEmail = useMemo(() => {
    const candidateEmail = (
      activeEntregador?.email ||
      auth.currentUser?.email ||
      ''
    )
      .trim()
      .toLowerCase();
    return (
      isProtectedAdminEmailAsync ||
      isProtectedAdminEmailSync(candidateEmail, null, {
        colaboradores: data.colaboradores,
        socios: data.socios,
      })
    );
  }, [
    isProtectedAdminEmailAsync,
    activeEntregador?.email,
    data.colaboradores,
    data.socios,
  ]);

  useEffect(() => {
    let active = true;
    const candidateEmail = (
      activeEntregador?.email ||
      auth.currentUser?.email ||
      ''
    )
      .trim()
      .toLowerCase();
    if (!candidateEmail && !auth.currentUser) {
      setIsProtectedAdminEmailAsync(false);
      return () => {
        active = false;
      };
    }
    void isProtectedAdminEmailAccount(auth.currentUser?.uid || '', candidateEmail).then(
      (protectedFlag) => {
        if (active) setIsProtectedAdminEmailAsync(protectedFlag);
      }
    );
    return () => {
      active = false;
    };
  }, [activeEntregador?.email]);

  const activeVehicleType = useMemo<DriverVehicleType>(
    () =>
      normalizeDriverVehicleType(
        activeEntregador?.tipoVeiculo || activeEntregador?.veiculo
      ),
    [activeEntregador]
  );

  const activeVehicleLabel = useMemo(
    () =>
      activeEntregador
        ? getDriverVehicleDisplayLabel(
            activeEntregador.tipoVeiculo,
            activeEntregador.veiculo
          )
        : 'Moto',
    [activeEntregador]
  );

  const activeVehicleMaxKm = useMemo(
    () => getVehicleMaxKm(activeVehicleType, platformRules),
    [activeVehicleType, platformRules]
  );

  const activeEffectiveRadiusKm = useMemo(
    () => Math.min(dispatchRadiusKm, activeVehicleMaxKm),
    [dispatchRadiusKm, activeVehicleMaxKm]
  );

  const myVehicleRequests = useMemo(() => {
    if (!activeEntregador) return [];
    return parseDriverVehicleChangeRequests(data.configuracoes).filter(
      (req) => req.entregadorId === activeEntregador.id
    );
  }, [data.configuracoes, activeEntregador]);

  const myPendingVehicleRequest = useMemo(
    () => myVehicleRequests.find((r) => r.status === 'PENDENTE') ?? null,
    [myVehicleRequests]
  );

  const [runMinimizedToHome, setRunMinimizedToHome] = useState(false);
  const [driverStoreModalOpen, setDriverStoreModalOpen] = useState(false);

  const lojaById = useMemo(() => {
    const map: Record<number, Loja> = {};
    for (const l of data.lojas) map[l.id] = l;
    return map;
  }, [data.lojas]);

  const [selectedRunId, setSelectedRunId] = useState<number | null>(null);
  const [batchPickupBusy, setBatchPickupBusy] = useState(false);

  const activeBatchOrders = useMemo(() => {
    if (!activeEntregador) return [] as Pedido[];
    return getDriverActiveBatchOrders(activeEntregador.id, data.pedidos);
  }, [data.pedidos, activeEntregador]);

  const activeBatchStops = useMemo(() => {
    if (activeBatchOrders.length === 0) return [];
    const batchLoja = lojaById[activeBatchOrders[0].lojaId];
    return orderBatchDeliveriesByProximity(activeBatchOrders, batchLoja);
  }, [activeBatchOrders, lojaById]);

  useEffect(() => {
    if (activeBatchStops.length === 0) {
      setSelectedRunId(null);
      return;
    }
    if (
      selectedRunId === null ||
      !activeBatchStops.some((s) => s.pedido.id === selectedRunId)
    ) {
      setSelectedRunId(activeBatchStops[0].pedido.id);
    }
  }, [activeBatchStops, selectedRunId]);

  const activeRun = useMemo(() => {
    if (activeBatchStops.length === 0) return null;
    if (selectedRunId !== null) {
      const found = activeBatchStops.find((s) => s.pedido.id === selectedRunId);
      if (found) return found.pedido;
    }
    return activeBatchStops[0].pedido;
  }, [activeBatchStops, selectedRunId]);

  const activeStopMeta = useMemo(() => {
    if (!activeRun) return null;
    return activeBatchStops.find((s) => s.pedido.id === activeRun.id) ?? null;
  }, [activeBatchStops, activeRun]);

  const activeRunRef = useRef<Pedido | null>(null);
  activeRunRef.current = activeRun;

  useEffect(() => {
    setRunMinimizedToHome(false);
  }, [activeRun?.id]);

  const isShowingDeliveryScreen = Boolean(activeRun) && !runMinimizedToHome;
  const isShowingDeliveryScreenRef = useRef<boolean>(false);
  isShowingDeliveryScreenRef.current = isShowingDeliveryScreen;

  const lastProcessedMenuTickRef = useRef<number | null>(null);

  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [driverVoiceConfig, setDriverVoiceConfig] = useState<GpsVoicePackConfig>(() =>
    readGpsVoiceConfig()
  );
  const [driverVoiceTestBusy, setDriverVoiceTestBusy] = useState(false);
  const idleNoDeliveryPlayedRef = useRef(false);

  useEffect(() => {
    const syncVoice = () => setDriverVoiceConfig(readGpsVoiceConfig());
    window.addEventListener(GPS_VOICE_CONFIG_EVENT, syncVoice);
    if (readGpsVoiceConfig().driverPersona === 'lendario') {
      void preloadAllLendarioAudios();
    }
    return () => {
      window.removeEventListener(GPS_VOICE_CONFIG_EVENT, syncVoice);
    };
  }, []);

  const handleSelectDriverVoiceSetting = (persona: DriverGpsVoicePersona) => {
    const updated = setDriverGpsVoicePersona(persona);
    setDriverVoiceConfig(updated);
    if (persona === 'lendario') {
      unlockLendarioAudioContext();
      void speakLendarioDriverEvent('teste_lendario', {
        force: true,
        ignoreCooldown: true,
        priority: 'lifecycle',
        fallbackText: 'Eu sou o Lendário, seu guia GPS da BTM Food.',
      });
    }
    onNotify?.(
      'ok',
      persona === 'lendario'
        ? 'Voz do entregador alterada para Lendário (áudios offline salvos no app).'
        : 'Voz do entregador alterada para Padrão.'
    );
  };

  const handleTestDriverVoiceSetting = async () => {
    setDriverVoiceTestBusy(true);
    try {
      unlockLendarioAudioContext();
      await speakDriverVoiceSample(driverVoiceConfig.driverPersona, driverVoiceConfig.style);
    } finally {
      setDriverVoiceTestBusy(false);
    }
  };

  useEffect(() => {
    if (!menuSignal) return;
    if (lastProcessedMenuTickRef.current === menuSignal.tick) return;
    lastProcessedMenuTickRef.current = menuSignal.tick;
    if (menuSignal.type === 'PERFIL') {
      setSecurityPanelOpen(false);
      setSettingsModalOpen(false);
      setProfileModalSection('PERFIL');
      setProfileModalOpen(true);
    } else if (menuSignal.type === 'ENDERECO') {
      setSecurityPanelOpen(false);
      setSettingsModalOpen(false);
      setProfileModalSection('ENDERECO');
      setProfileModalOpen(true);
    } else if (menuSignal.type === 'MEU_VEICULO') {
      setProfileModalOpen(false);
      setSettingsModalOpen(false);
      setProfileVehicleLockWarning(false);
      setSecurityPanelOpen(true);
    } else if (menuSignal.type === 'PEDIDOS') {
      setProfileModalOpen(false);
      setSecurityPanelOpen(false);
      setSettingsModalOpen(false);
      if (activeRunRef.current) {
        setRunMinimizedToHome(true);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (menuSignal.type === 'GPS_3D') {
      setProfileModalOpen(false);
      setSecurityPanelOpen(false);
      setSettingsModalOpen(false);
      setOfflineMapsModalOpen(false);
      if (isShowingDeliveryScreenRef.current) {
        setRunMapFullscreen(true);
      } else {
        setStandaloneMapOpen(true);
      }
    } else if (menuSignal.type === 'BAIXAR_MAPAS') {
      setProfileModalOpen(false);
      setSecurityPanelOpen(false);
      setSettingsModalOpen(false);
      setOfflineMapsModalOpen(true);
    } else if (menuSignal.type === 'CONFIGURACOES') {
      setProfileModalOpen(false);
      setSecurityPanelOpen(false);
      setOfflineMapsModalOpen(false);
      setDriverVoiceConfig(readGpsVoiceConfig());
      setSettingsModalOpen(true);
    }
  }, [menuSignal?.type, menuSignal?.tick]);

  useEffect(() => {
    if (!profileModalOpen && !securityPanelOpen && !bugReportOpen && !settingsModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProfileModalOpen(false);
        setSecurityPanelOpen(false);
        setBugReportOpen(false);
        setSettingsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [profileModalOpen, securityPanelOpen, bugReportOpen, settingsModalOpen]);

  const handleSubmitBugReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeEntregador || bugReportBusy) return;
    const msg = bugReportText.trim();
    if (msg.length < 4) {
      onNotify?.('err', 'Descreva brevemente o erro encontrado.');
      return;
    }
    setBugReportBusy(true);
    try {
      await apiFetch('/api/suporte', {
        method: 'POST',
        body: JSON.stringify({
          origem: 'ENTREGADOR',
          remetenteNome: activeEntregador.nome || 'Entregador BTMFood',
          assunto: 'Relato de erro no App Entregador',
          mensagem: msg,
        }),
      });
      setBugReportText('');
      setBugReportOpen(false);
      onNotify?.('ok', 'Erro relatado com sucesso! Nossa equipe vai verificar.');
    } catch (err: unknown) {
      onNotify?.(
        'err',
        err instanceof Error ? err.message : 'Não foi possível enviar o relato.'
      );
    } finally {
      setBugReportBusy(false);
    }
  };

  const handleGoOnlineDirect = async () => {
    if (!activeEntregador || togglePendingTarget !== null) return;
    void preloadDriverAlertAudio();
    unlockDriverAudio();
    startDriverBackgroundKeepAlive();
    setTogglePendingTarget('ONLINE');
    try {
      await onToggleGps(activeEntregador.id, true);
      setPresenceNowMs(Date.now());
      idleNoDeliveryPlayedRef.current = false;
      void speakLendarioDriverEvent('ficou_online', {
        dedupeKey: `lendario_online:${activeEntregador.id}`,
        priority: 'lifecycle',
        ignoreCooldown: true,
      });
      void enableDriverPushNotifications({
        entregadorId: activeEntregador.id,
        requestPermission: true,
      }).then((res) => {
        setDriverNotifPermission(res.permission);
      });
    } catch (err: unknown) {
      onNotify?.(
        'err',
        err instanceof Error ? err.message : 'Não foi possível ficar online agora.'
      );
    } finally {
      setTogglePendingTarget(null);
    }
  };

  const handleGoOfflineDirect = async () => {
    if (!activeEntregador || togglePendingTarget !== null) return;
    setTogglePendingTarget('OFFLINE');
    try {
      await onToggleGps(activeEntregador.id, false);
      setPresenceNowMs(Date.now());
      idleNoDeliveryPlayedRef.current = false;
      void speakLendarioDriverEvent('fim_turno', {
        dedupeKey: `lendario_offline:${activeEntregador.id}`,
        priority: 'lifecycle',
        ignoreCooldown: true,
      });
    } catch (err: unknown) {
      onNotify?.(
        'err',
        err instanceof Error ? err.message : 'Não foi possível ficar offline agora.'
      );
    } finally {
      setTogglePendingTarget(null);
    }
  };

  const handleReportMudIncident = async () => {
    if (!activeEntregador || !activeRun || mudReportBusy) return;
    const msg = mudReportMensagem.trim();
    if (!msg) {
      onNotify?.('err', 'Escreva o que aconteceu no barro / estrada.');
      return;
    }
    setMudReportBusy(true);
    try {
      const resp = await apiFetch<{
        incidenteBarro?: {
          resumoResponsabilidade?: string;
          responsavel?: string;
        } | null;
      }>(`/api/pedidos/${activeRun.id}/incidente-barro`, {
        method: 'POST',
        body: JSON.stringify({
          autorNome: activeEntregador.nome,
          mensagem: msg,
          clienteMentiuEstradaDeChao: mudReportClienteMentiu,
        }),
      });
      await onRefresh();
      setMudReportOpen(false);
      setMudReportClienteMentiu(false);
      onNotify?.(
        'ok',
        resp?.incidenteBarro?.resumoResponsabilidade ||
          'Ocorrência de barro registrada no histórico imutável e enviada ao chat.'
      );
    } catch (err: unknown) {
      onNotify?.(
        'err',
        err instanceof Error
          ? err.message
          : 'Erro ao registrar ocorrência de barro.'
      );
    } finally {
      setMudReportBusy(false);
    }
  };

  useEffect(() => {
    setBreakdownOpen(false);
    setBreakdownMotivo('');
    setBreakdownErro(null);
    setArrivedStoreInfo(null);
    setReturnCodeInput('');
    setDeliveryToolsOpen(false);
    setMudReportOpen(false);
    setMudReportClienteMentiu(false);
  }, [activeRun?.id]);

  const openVehicleChangeRequestModal = () => {
    if (!activeEntregador) return;
    const firstDifferent =
      DRIVER_VEHICLE_OPTIONS.find((opt) => opt.id !== activeVehicleType)?.id ??
      (activeVehicleType === 'MOTO' ? 'BICICLETA' : 'MOTO');
    setVehicleReqTarget(firstDifferent);
    setVehicleReqMotivo('');
    setVehicleReqError(null);
    setVehicleReqModalOpen(true);
  };

  const handleSubmitVehicleChangeRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeEntregador || vehicleBusy) return;
    if (vehicleReqTarget === activeVehicleType) {
      setVehicleReqError(
        'Escolha um veículo diferente do seu veículo atual cadastrado.'
      );
      return;
    }
    setVehicleBusy(true);
    setVehicleReqError(null);
    try {
      const resp = await apiFetch<{ message?: string }>(
        `/api/entregadores/${activeEntregador.id}/solicitar-troca-veiculo-cadastro`,
        {
          method: 'POST',
          body: JSON.stringify({
            novoTipoVeiculo: vehicleReqTarget,
            motivo: vehicleReqMotivo.trim(),
          }),
        }
      );
      await onRefresh();
      setVehicleReqModalOpen(false);
      setVehicleReqMotivo('');
      onNotify?.(
        'ok',
        resp?.message ||
          'Pedido de troca de veículo enviado ao Admin para aprovação.'
      );
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Erro ao enviar pedido de troca de veículo.';
      setVehicleReqError(msg);
      onNotify?.('err', msg);
    } finally {
      setVehicleBusy(false);
    }
  };

  const availableOfflineCities = useMemo(
    () => buildAvailableOfflineCities(data.lojas),
    [data.lojas]
  );

  const outdatedMapPacks = useMemo(
    () => downloadedMapPacks.filter((pack) => isMapPackOutdated(pack)),
    [downloadedMapPacks]
  );

  // Carrega pacotes offline salvos e atualiza automaticamente 1x por semana quando houver internet
  useEffect(() => {
    let cancelled = false;
    const syncOfflinePacks = async () => {
      try {
        const current = await listDownloadedMapPacks();
        if (!cancelled) {
          setDownloadedMapPacks(current);
        }
        if (isOnline && current.some((p) => isMapPackOutdated(p))) {
          const { updatedCities } = await autoUpdateOutdatedMapPacksIfOnline(availableOfflineCities);
          if (!cancelled) {
            const refreshed = await listDownloadedMapPacks();
            setDownloadedMapPacks(refreshed);
            if (updatedCities.length > 0) {
              onNotify?.(
                'ok',
                `Mapa offline atualizado automaticamente (${updatedCities.length} ${
                  updatedCities.length === 1 ? 'cidade' : 'cidades'
                }).`
              );
            }
          }
        }
      } catch {
        // Ignora caso IndexedDB esteja indisponível
      }
    };
    void syncOfflinePacks();
    return () => {
      cancelled = true;
    };
  }, [isOnline, availableOfflineCities, onNotify]);

  // GPS do celular em tempo real para medir distância de até 100m e girar a motinha 3D no mapa
  useEffect(() => {
    if (
      (!activeRun && !standaloneMapOpen) ||
      typeof navigator === 'undefined' ||
      !('geolocation' in navigator)
    ) {
      return;
    }
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        if (isValidGeoCoord(lat, lng)) {
          setLiveDriverGps({
            lat,
            lng,
            accuracy: pos.coords.accuracy ?? 0,
            heading:
              typeof pos.coords.heading === 'number' && Number.isFinite(pos.coords.heading)
                ? pos.coords.heading
                : null,
            speed:
              typeof pos.coords.speed === 'number' && Number.isFinite(pos.coords.speed)
                ? pos.coords.speed
                : null,
            updatedAt: Date.now(),
          });
        }
      },
      () => {
        // Mantém última coordenada válida disponível se o GPS oscilar momentaneamente
      },
      {
        enableHighAccuracy: true,
        maximumAge: 2000,
        timeout: 10000,
      }
    );
    return () => {
      try {
        navigator.geolocation.clearWatch(watchId);
      } catch {
        // ignore
      }
    };
  }, [activeRun?.id, standaloneMapOpen]);

  const handleArrivedAtStore = async (latOverride?: number | null, lngOverride?: number | null) => {
    if (!activeRun || !activeEntregador || arrivingStoreBusy) return;
    const reqLat = isValidGeoCoord(latOverride, lngOverride)
      ? latOverride
      : liveDriverGps?.lat ?? activeEntregador.lat;
    const reqLng = isValidGeoCoord(latOverride, lngOverride)
      ? lngOverride
      : liveDriverGps?.lng ?? activeEntregador.lng;
    setArrivingStoreBusy(true);
    try {
      const res = await apiFetch<{
        chegou: boolean;
        pedidoId: number;
        clienteNome: string;
        lojaNome?: string;
        distanciaMetros?: number | null;
      }>(`/api/pedidos/${activeRun.id}/cheguei-loja`, {
        method: 'POST',
        body: JSON.stringify({
          entregadorId: activeEntregador.id,
          lat: reqLat,
          lng: reqLng,
        }),
      });
      setArrivedStoreInfo(res);
      void speakLendarioDriverEvent('chegou_loja', {
        dedupeKey: `lendario_chegou_loja:${res.pedidoId}`,
        priority: 'lifecycle',
        fallbackText: 'Você chegou na loja. Confirme a retirada do pedido.',
        chime: 'arrive',
      });
      await onRefresh();
      onNotify?.(
        'ok',
        `Chegada na loja confirmada! Pedido #${res.pedidoId} · Cliente: ${res.clienteNome}`
      );
    } catch (err: unknown) {
      onNotify?.(
        'err',
        err instanceof Error ? err.message : DRIVER_GPS_STORE_BLOCKED_MSG
      );
    } finally {
      setArrivingStoreBusy(false);
    }
  };

  const handleReturnWithCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRun || !activeEntregador || returnCodeBusy) return;
    const codeClean = returnCodeInput.replace(/\D/g, '').slice(0, 4);
    if (codeClean.length !== 4) {
      onNotify?.('err', 'Digite o código de 4 dígitos fornecido pela loja.');
      return;
    }
    setReturnCodeBusy(true);
    try {
      await apiFetch(`/api/pedidos/${activeRun.id}/devolver-com-codigo`, {
        method: 'POST',
        body: JSON.stringify({
          entregadorId: activeEntregador.id,
          codigo: codeClean,
        }),
      });
      setReturnCodeInput('');
      await onRefresh();
      onNotify?.(
        'ok',
        `Devolução do Pedido #${activeRun.id} confirmada pela loja.`
      );
    } catch (err: unknown) {
      onNotify?.(
        'err',
        err instanceof Error ? err.message : 'Código de devolução incorreto.'
      );
    } finally {
      setReturnCodeBusy(false);
    }
  };

  const handleSendOrderChatMessage = async (payload: {
    pedidoId: number;
    remetenteTipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
    remetenteNome: string;
    mensagem: string;
  }) => {
    await apiFetch(`/api/pedidos/${payload.pedidoId}/mensagens`, {
      method: 'POST',
      body: JSON.stringify({
        remetenteTipo: payload.remetenteTipo,
        remetenteNome: payload.remetenteNome,
        mensagem: payload.mensagem,
      }),
    });
    await onRefresh();
  };

  // Calcula despacho dinâmico por distância do veículo (2km, 4km, 7km, 9km)
  const dispatchOverview = useMemo(() => {
    const readyOrders = data.pedidos
      .filter(
        (p) =>
          (p.status === 'AGUARDANDO_ENTREGADOR' || p.status === 'PRONTO') &&
          p.entregadorId === null &&
          p.tipoEntrega !== 'RETIRADA' &&
          p.entregadorOrigem !== 'PROPRIO' &&
          isPedidoConfirmedPaid(p)
      )
      .sort((a, b) => {
        if (a.status === 'AGUARDANDO_ENTREGADOR' && b.status !== 'AGUARDANDO_ENTREGADOR') {
          return -1;
        }
        if (b.status === 'AGUARDANDO_ENTREGADOR' && a.status !== 'AGUARDANDO_ENTREGADOR') {
          return 1;
        }
        return b.id - a.id;
      });
    const ringingForMe: Array<{
      pedido: (typeof readyOrders)[0];
      loja?: Loja;
      distanciaKm: number;
      queueLength: number;
      batchPreview?: {
        legKm: number;
        maxPairDistanceKm: number;
        valorEntregadorCents: number;
        bonusRotaCents: number;
        nextStopNumber: number;
      } | null;
    }> = [];
    const waitingOtherOrFar: Array<{
      pedido: (typeof readyOrders)[0];
      loja?: Loja;
      reason: string;
      queueSummary: string;
      retryAtMs: number | null;
    }> = [];

    const driverMaintCheck = activeEntregador
      ? resolveMaintenanceForLocation(maintenanceConfig, {
          city: activeEntregador.cidade,
          state: activeEntregador.estado,
          addressText: activeEntregador.endereco,
        })
      : { inMaintenance: false, scope: 'NONE' as const, message: '' };

    if (!activeEntregador || driverMaintCheck.inMaintenance) {
      return { ringingForMe, waitingOtherOrFar };
    }

    const canAcceptBatchMore =
      activeEntregador.status === 'EM_ROTA' &&
      activeBatchOrders.length > 0 &&
      activeBatchOrders.length < MAX_DRIVER_BATCH_ORDERS &&
      !activeBatchOrders.some((o) => Boolean(o.coletadoLojaEm));

    for (const pedido of readyOrders) {
      const loja = lojaById[pedido.lojaId];
      if (!loja) continue;

      const orderMaintCheck = resolveMaintenanceForLocation(maintenanceConfig, {
        city: loja.cidade,
        state: loja.estado,
        addressText: pedido.enderecoEntrega || loja.endereco,
      });
      if (orderMaintCheck.inMaintenance) {
        continue;
      }

      const isBatchCandidate = canAcceptBatchMore
        ? canDriverAcceptBatchOrder(pedido, activeBatchOrders)
        : null;

      // Regra de raio configurável pelo ADM: quem estiver offline, sem batimento fresco ou fora da cobertura não vê o pedido
      const driverHeartbeatOk = isDriverHeartbeatFresh(
        activeEntregador.gpsUpdatedAt ?? activeEntregador.ultimaAtividadeEm ?? null,
        presenceNowMs
      );
      if (
        !activeEntregador.gpsAtivo ||
        !driverHeartbeatOk ||
        (activeEntregador.status !== 'ONLINE' &&
          !(isBatchCandidate && isBatchCandidate.allowed)) ||
        activeEntregador.lat === null ||
        activeEntregador.lng === null ||
        !isValidNonZeroCoords(activeEntregador.lat, activeEntregador.lng)
      ) {
        continue;
      }

      const myReach = getEffectiveDriverMaxKm(
        activeEntregador,
        loja,
        platformRules
      );
      const myMaxKm = myReach.effectiveMaxKm;

      const myDistStore = haversineKm(
        loja.lat,
        loja.lng,
        activeEntregador.lat,
        activeEntregador.lng
      );
      if (myDistStore > myMaxKm) {
        continue;
      }

      const hasValidDestino =
        typeof pedido.destinoLat === 'number' &&
        Number.isFinite(pedido.destinoLat) &&
        typeof pedido.destinoLng === 'number' &&
        Number.isFinite(pedido.destinoLng) &&
        (pedido.destinoLat !== 0 || pedido.destinoLng !== 0);
      const pedidoRouteKm =
        typeof pedido.distanciaKm === 'number' &&
        Number.isFinite(pedido.distanciaKm) &&
        pedido.distanciaKm > 0
          ? pedido.distanciaKm
          : hasValidDestino
          ? haversineKm(loja.lat, loja.lng, pedido.destinoLat, pedido.destinoLng)
          : 0;
      if (pedidoRouteKm > 0 && pedidoRouteKm > myMaxKm) {
        continue;
      }
      if (hasValidDestino) {
        const myDistCustomer = haversineKm(
          pedido.destinoLat,
          pedido.destinoLng,
          activeEntregador.lat,
          activeEntregador.lng
        );
        if (myDistCustomer > myMaxKm) {
          continue;
        }
      }

      const queue = getProximityDispatchQueue(
        pedido,
        loja,
        data.entregadores,
        platformRules,
        data.pedidos
      );
      const first = queue[0];
      const queueSummary =
        queue.length > 0
          ? queue
              .map(
                (q, idx) =>
                  `${idx + 1}º ${q.entregador.nome.split(' ')[0]} (${q.distanciaKm.toFixed(2)} km)`
              )
              .join(' · ')
          : `Nenhum entregador ONLINE compatível no raio de ${myMaxKm} km`;

      const inQueueAsBatch =
        Boolean(isBatchCandidate?.allowed) &&
        queue.some((q) => q.entregador.id === activeEntregador.id) &&
        (pedido.chamadaEntregadorId === null ||
          pedido.chamadaEntregadorId === undefined ||
          pedido.chamadaEntregadorId === activeEntregador.id);

      if ((first && first.entregador.id === activeEntregador.id) || inQueueAsBatch) {
        const myQueueEntry =
          queue.find((q) => q.entregador.id === activeEntregador.id) ?? first;
        let batchPreview: {
          legKm: number;
          maxPairDistanceKm: number;
          valorEntregadorCents: number;
          bonusRotaCents: number;
          nextStopNumber: number;
        } | null = null;
        if (isBatchCandidate?.allowed && activeBatchOrders.length > 0) {
          const calc = calculateBatchAdditionalOrderPayout({
            originalValorEntregadorCents: toCents(pedido.valorEntregador),
            originalValorAppCents: toCents(pedido.valorApp),
            legKm: isBatchCandidate.legKm,
            includeRouteBonus: true,
            platformRules,
          });
          batchPreview = {
            legKm: calc.legKm,
            maxPairDistanceKm: isBatchCandidate.maxPairDistanceKm,
            valorEntregadorCents: calc.valorEntregadorCents,
            bonusRotaCents: calc.bonusRotaCents,
            nextStopNumber: activeBatchOrders.length + 1,
          };
        }
        ringingForMe.push({
          pedido,
          loja,
          distanciaKm: myQueueEntry?.distanciaKm ?? myDistStore,
          queueLength: queue.length,
          batchPreview,
        });
      } else {
        let reason = `Aguardando fila no alcance de ${myReach.vehicleLabel} (${myMaxKm} km).`;
        let retryAtMs: number | null = null;
        if (
          activeEntregador.id &&
          Array.isArray(pedido.recusadoPorIds) &&
          pedido.recusadoPorIds.includes(activeEntregador.id)
        ) {
          if (!first) {
            const explicitRetryMs = pedido.proximaTentativaEm
              ? new Date(pedido.proximaTentativaEm).getTime()
              : NaN;
            const fallbackBaseMs = new Date(
              pedido.updatedAt ?? pedido.createdAt
            ).getTime();
            retryAtMs = Number.isFinite(explicitRetryMs)
              ? explicitRetryMs
              : Number.isFinite(fallbackBaseMs)
              ? fallbackBaseMs + DRIVER_RETRY_ALONE_MS
              : Date.now() + DRIVER_RETRY_ALONE_MS;
            reason =
              'Sem outro entregador disponível — volta para você automaticamente em 1 minuto.';
          } else {
            reason =
              'Tempo esgotado — pedido repassado para o próximo entregador mais próximo.';
          }
        } else if (first) {
          reason = `Tocando primeiro para ${first.entregador.nome} (${first.distanciaKm.toFixed(2)} km — mais próximo da loja).`;
        }
        waitingOtherOrFar.push({ pedido, loja, reason, queueSummary, retryAtMs });
      }
    }

    return { ringingForMe, waitingOtherOrFar };
  }, [
    data.pedidos,
    data.entregadores,
    lojaById,
    activeEntregador,
    platformRules,
    activeBatchOrders,
    presenceNowMs,
    maintenanceConfig,
  ]);

  const dispatchTimeouts = useMemo(
    () => parseDispatchTimeoutRules(data.configuracoes),
    [data.configuracoes]
  );

  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const hasPendingAloneRetry = dispatchOverview.waitingOtherOrFar.some(
    (item) => item.retryAtMs !== null
  );
  const needsLiveTicker =
    dispatchOverview.ringingForMe.length > 0 ||
    hasPendingAloneRetry ||
    activeBatchStops.some(
      (s) => !s.pedido.coletadoLojaEm || Boolean(s.pedido.chegouClienteEm)
    );

  useEffect(() => {
    if (!needsLiveTicker) return;
    setNowMs(Date.now());
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [needsLiveTicker]);

  const triggeredTimeoutKeysRef = useRef<Set<string>>(new Set());
  useEffect(() => {
    if (!activeEntregador || !isOnline || !onTimeoutOrder) return;
    for (const { pedido, queueLength, batchPreview } of dispatchOverview.ringingForMe) {
      // Oferta extra de rota múltipla que não está tocando exclusivamente para este entregador não sofre auto-recusa silenciosa
      if (batchPreview && pedido.chamadaEntregadorId !== activeEntregador.id) {
        continue;
      }
      const startedIso = pedido.chamadaIniciadaEm ?? pedido.updatedAt ?? pedido.createdAt;
      const startedMs = new Date(startedIso).getTime();
      if (!Number.isFinite(startedMs)) continue;
      const totalSec =
        pedido.status === 'AGUARDANDO_ENTREGADOR' && queueLength <= 1
          ? Math.round(DRIVER_CALL_TIMEOUT_MS / 1000)
          : dispatchTimeouts.acceptSeconds;
      const elapsedSec = Math.floor((nowMs - startedMs) / 1000);
      const remainingSec = Math.max(0, totalSec - elapsedSec);
      const offerKey = `${pedido.id}:${startedIso}:${activeEntregador.id}`;
      if (remainingSec <= 0 && !triggeredTimeoutKeysRef.current.has(offerKey)) {
        triggeredTimeoutKeysRef.current.add(offerKey);
        void onTimeoutOrder(pedido.id, activeEntregador.id);
      }
    }
  }, [
    dispatchOverview.ringingForMe,
    nowMs,
    dispatchTimeouts.acceptSeconds,
    activeEntregador,
    isOnline,
    onTimeoutOrder,
  ]);

  // Se o entregador não atender e não houver outro entregador, o pedido volta automaticamente em 1 minuto
  const triggeredRetryKeysRef = useRef<Set<string>>(new Set());
  useEffect(() => {
    if (!activeEntregador || !isOnline) return;
    for (const { pedido, retryAtMs } of dispatchOverview.waitingOtherOrFar) {
      if (retryAtMs === null) continue;
      if (nowMs < retryAtMs) continue;
      const retryKey = `${pedido.id}:${retryAtMs}:${activeEntregador.id}`;
      if (triggeredRetryKeysRef.current.has(retryKey)) continue;
      triggeredRetryKeysRef.current.add(retryKey);
      void apiFetch(`/api/pedidos/${pedido.id}/reconvocar-entregador`, {
        method: 'POST',
        body: JSON.stringify({ entregadorId: activeEntregador.id }),
      })
        .then(() => onRefresh())
        .catch(() => {
          triggeredRetryKeysRef.current.delete(retryKey);
        });
    }
  }, [
    dispatchOverview.waitingOtherOrFar,
    nowMs,
    activeEntregador,
    isOnline,
    apiFetch,
    onRefresh,
  ]);

  const pickupTimeoutRefreshRef = useRef<Set<number>>(new Set());
  useEffect(() => {
    if (!activeRun || activeRun.chegouLojaEm || activeRun.coletadoLojaEm || !isOnline) return;
    const acceptedIso =
      activeRun.aceitoEntregadorEm ?? activeRun.updatedAt ?? activeRun.createdAt;
    const acceptedMs = new Date(acceptedIso).getTime();
    if (!Number.isFinite(acceptedMs)) return;
    const maxPickupMs = dispatchTimeouts.pickupMinutes * 60 * 1000;
    if (
      nowMs - acceptedMs >= maxPickupMs &&
      !pickupTimeoutRefreshRef.current.has(activeRun.id)
    ) {
      pickupTimeoutRefreshRef.current.add(activeRun.id);
      void onRefresh();
    }
  }, [activeRun, nowMs, dispatchTimeouts.pickupMinutes, isOnline, onRefresh]);

  const [driverNotifPermission, setDriverNotifPermission] = useState<
    NotificationPermission | 'unsupported'
  >(() => getPushPermissionState());
  const [driverNotifBusy, setDriverNotifBusy] = useState(false);
  const autoNotifRequestedRef = useRef(false);

  const handleEnableDriverBackgroundAlerts = async () => {
    if (driverNotifBusy) return;
    setDriverNotifBusy(true);
    try {
      unlockDriverAudio();
      void preloadDriverAlertAudio();
      const res = await enableDriverPushNotifications({
        entregadorId: activeEntregador?.id ?? null,
        requestPermission: true,
      });
      setDriverNotifPermission(res.permission);
      if (res.ok) {
        if (isDriverEffectivelyOnline) {
          startDriverBackgroundKeepAlive();
        }
        onNotify?.(
          'ok',
          'Alertas com tela apagada ativados! Você receberá som, vibração e notificação a cada novo pedido.'
        );
      } else if (res.error) {
        onNotify?.('err', res.error);
      }
    } finally {
      setDriverNotifBusy(false);
    }
  };

  useEffect(() => {
    // Mantém o MP3 local já pré-carregado na memória do aparelho
    void preloadDriverAlertAudio();
    const onPointer = () => unlockDriverAudio();
    window.addEventListener('pointerdown', onPointer, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onPointer);
      stopDriverAlert();
      stopDriverBackgroundKeepAlive();
    };
  }, []);

  // Ao abrir o App Entregador: pedir permissão de notificação imediatamente e registrar Push em segundo plano
  useEffect(() => {
    const perm = getPushPermissionState();
    setDriverNotifPermission(perm);

    if (perm === 'granted') {
      void syncDriverPushSubscriptionIfAllowed(activeEntregador?.id ?? null);
      return;
    }

    if (perm === 'default' && !autoNotifRequestedRef.current) {
      autoNotifRequestedRef.current = true;
      void enableDriverPushNotifications({
        entregadorId: activeEntregador?.id ?? null,
        requestPermission: true,
      })
        .then((res) => {
          setDriverNotifPermission(res.permission);
        })
        .catch(() => {});
    }
  }, [activeEntregador?.id]);

  // Escuta mensagens do Service Worker quando um pedido chega por Push com tela apagada / app minimizado
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }
    const handleSwMessage = (event: MessageEvent) => {
      const msg = event.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'BTM_DRIVER_NEW_ORDER') {
        void playDriverNewRideAlert(
          typeof msg.body === 'string' && msg.body.trim()
            ? msg.body
            : 'Novo pedido disponível para entrega',
          msg.pedidoId || undefined
        );
        void onRefresh();
      }
    };
    navigator.serviceWorker.addEventListener('message', handleSwMessage);
    return () => {
      navigator.serviceWorker.removeEventListener('message', handleSwMessage);
    };
  }, [onRefresh]);

  // Fonte única de verdade de presença (idêntica ao Painel ADM e App da Loja)
  const effectiveDriverStatus = useMemo(() => {
    if (!activeEntregador) return 'OFFLINE' as const;
    if (activeEntregador.status === 'RESERVA') return 'RESERVA' as const;
    if (activeBatchOrders.length > 0) return 'EM_ROTA' as const;
    // Se não há corrida ativa, um status EM_ROTA antigo é avaliado pelas mesmas regras reais de ONLINE + GPS fresco
    const normalizedEnt =
      activeEntregador.status === 'EM_ROTA'
        ? { ...activeEntregador, status: 'ONLINE' }
        : activeEntregador;
    return getEffectiveDriverStatus(normalizedEnt, presenceNowMs);
  }, [activeEntregador, activeBatchOrders.length, presenceNowMs]);

  const isDriverEffectivelyOnline =
    effectiveDriverStatus === 'ONLINE' || effectiveDriverStatus === 'EM_ROTA';

  // Mantém serviço em segundo plano ativo (Wake Lock + áudio silencioso + SW heartbeat + sincronização de Push) enquanto ONLINE/EM ROTA
  useEffect(() => {
    if (!isDriverEffectivelyOnline) {
      stopDriverBackgroundKeepAlive();
      return;
    }

    void preloadDriverAlertAudio();
    startDriverBackgroundKeepAlive();
    pingDriverServiceWorkerKeepAlive();

    if (getPushPermissionState() === 'granted') {
      void syncDriverPushSubscriptionIfAllowed(activeEntregador?.id ?? null);
    }

    const keepAliveTimer = window.setInterval(() => {
      pingDriverServiceWorkerKeepAlive();
      // Garante busca de novos pedidos mesmo se a tela estiver apagada / app minimizado
      if (typeof document !== 'undefined' && document.hidden) {
        void onRefresh();
      }
    }, 10_000);

    return () => {
      window.clearInterval(keepAliveTimer);
    };
  }, [isDriverEffectivelyOnline, activeEntregador?.id, onRefresh]);

  const ringingKey = dispatchOverview.ringingForMe
    .map((r) => `${r.pedido.id}:${r.pedido.chamadaIniciadaEm ?? ''}`)
    .join(',');
  const firstRingingRide = dispatchOverview.ringingForMe[0];
  const firstRingingSubtitle = firstRingingRide
    ? `Pedido #${firstRingingRide.pedido.id} · ${firstRingingRide.loja?.nome ?? 'Coleta disponível'}`
    : undefined;

  const prevRingingKeyRef = useRef<string>('');
  useEffect(() => {
    if (!ringingKey) {
      if (prevRingingKeyRef.current) {
        stopDriverAlert();
      }
      prevRingingKeyRef.current = '';
      return;
    }

    if (ringingKey !== prevRingingKeyRef.current) {
      void playDriverNewRideAlert(
        firstRingingSubtitle,
        firstRingingRide?.pedido.id
      );
      if (
        typeof document !== 'undefined' &&
        (document.hidden || document.visibilityState !== 'visible')
      ) {
        void showDriverBackgroundNotification(
          firstRingingSubtitle,
          firstRingingRide?.pedido.id
        );
      }
    }
    prevRingingKeyRef.current = ringingKey;
  }, [ringingKey, firstRingingSubtitle, firstRingingRide?.pedido.id]);

  // Pacote Lendário: se ficar 5 minutos online sem cair entrega, toca sem_entrega.mp3 uma única vez
  useEffect(() => {
    const isIdleOnline =
      isDriverEffectivelyOnline &&
      !activeRun &&
      !ringingKey &&
      driverVoiceConfig.driverPersona === 'lendario';

    if (!isDriverEffectivelyOnline || Boolean(activeRun) || Boolean(ringingKey)) {
      idleNoDeliveryPlayedRef.current = false;
      return;
    }

    if (!isIdleOnline || idleNoDeliveryPlayedRef.current) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (idleNoDeliveryPlayedRef.current) return;
      idleNoDeliveryPlayedRef.current = true;
      void speakLendarioDriverEvent('sem_entrega', {
        dedupeKey: `lendario_sem_entrega:${activeEntregador?.id ?? 0}`,
        priority: 'lifecycle',
        ignoreCooldown: true,
      });
    }, 5 * 60 * 1000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    isDriverEffectivelyOnline,
    activeRun,
    ringingKey,
    driverVoiceConfig.driverPersona,
    activeEntregador?.id,
  ]);

  useEffect(() => {
    const onPkgUpdate = () => setOfflinePkgVersion((v) => v + 1);
    window.addEventListener(OFFLINE_PACKAGE_UPDATED_EVENT, onPkgUpdate);
    return () => {
      window.removeEventListener(OFFLINE_PACKAGE_UPDATED_EVENT, onPkgUpdate);
    };
  }, []);

  // Garante que qualquer entrega ativa tenha mapa, rota, endereço e hash do código salvos no celular
  useEffect(() => {
    if (!activeEntregador || activeBatchOrders.length === 0) return;
    const driverCoords =
      liveDriverGps && isValidGeoCoord(liveDriverGps.lat, liveDriverGps.lng)
        ? { lat: liveDriverGps.lat, lng: liveDriverGps.lng }
        : typeof activeEntregador.lat === 'number' &&
          typeof activeEntregador.lng === 'number' &&
          isValidGeoCoord(activeEntregador.lat, activeEntregador.lng)
        ? { lat: activeEntregador.lat, lng: activeEntregador.lng }
        : null;
    for (const order of activeBatchOrders) {
      const loja = lojaById[order.lojaId];
      void prefetchDeliveryOfflinePackage({
        pedido: order,
        loja,
        entregadorId: activeEntregador.id,
        driverCoords,
      });
    }
  }, [activeEntregador, activeBatchOrders, lojaById, liveDriverGps, isOnline]);

  void simulatingGpsForId;
  void onToggleSimulatingGps;
  void onDeclineOrder;
  void offlinePkgVersion;

  const driverMaintenance = resolveMaintenanceForLocation(maintenanceConfig, {
    city: activeEntregador?.cidade,
    state: activeEntregador?.estado,
    addressText: activeEntregador?.endereco,
  });

  if (driverMaintenance.inMaintenance && activeBatchOrders.length === 0) {
    return (
      <div className="min-h-[calc(100vh-4rem)] w-full bg-[#FFF6EE] flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-md w-full bg-white rounded-3xl border border-[#FFD6BA] shadow-xl p-6 sm:p-8 text-center space-y-5">
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center shadow-xs">
              <Wrench className="w-8 h-8" />
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-extrabold">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Em manutenção
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-xl sm:text-2xl font-black text-neutral-900 leading-tight">
              {driverMaintenance.scope === 'CITY' && driverMaintenance.cityName
                ? `Manutenção em ${driverMaintenance.cityName}`
                : driverMaintenance.scope === 'STATE' && driverMaintenance.stateCode
                ? `Manutenção em ${driverMaintenance.stateCode}`
                : 'BTMFood em manutenção'}
            </h1>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {driverMaintenance.message}
            </p>
            <p className="text-xs font-semibold text-neutral-500 pt-1">
              Novas entregas estão pausadas nesta região e voltam automaticamente assim que a manutenção terminar.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#FFF1E5] via-[#FFF7F0] to-[#FFECDD] pb-16">
      {driverMaintenance.inMaintenance && activeBatchOrders.length > 0 && (
        <div className="w-full bg-amber-50 border-b border-amber-300 px-3.5 py-2.5">
          <div className="max-w-4xl mx-auto flex items-start gap-2.5 text-amber-950">
            <Wrench className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
            <div className="min-w-0 text-xs leading-snug">
              <p className="font-extrabold">
                Manutenção ativa — novas entregas estão pausadas na sua região.
              </p>
              <p className="mt-0.5">{driverMaintenance.message}</p>
              <p className="mt-0.5 text-[11px] font-semibold text-amber-800">
                Conclua normalmente sua entrega em andamento.
              </p>
            </div>
          </div>
        </div>
      )}
      {/* Faixa compacta VERMELHA no topo quando o sinal sumir — não trava o app */}
      {!isOnline && (
        <div
          role="status"
          aria-live="polite"
          className="sticky top-0 z-40 w-full bg-red-600 text-white px-3.5 py-2 shadow-sm border-b border-red-700/60"
        >
          <div className="max-w-4xl mx-auto flex items-center justify-center gap-2 text-center">
            <WifiOff className="w-4 h-4 text-white shrink-0" />
            <p className="text-xs sm:text-[13px] font-extrabold leading-snug tracking-tight">
              Você está sem internet. Conclua a entrega e volte para área com
              cobertura.
            </p>
          </div>
        </div>
      )}

      {/* Aviso de permissão de notificação para chamar pedidos com a tela apagada */}
      {driverNotifPermission !== 'granted' &&
        driverNotifPermission !== 'unsupported' && (
          <div className="w-full bg-amber-50 border-b border-amber-200 px-3.5 py-2.5">
            <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <BellRing className="w-4 h-4 text-[#FF6A00] shrink-0" />
                <p className="text-xs font-bold text-amber-950 leading-snug">
                  {driverNotifPermission === 'denied'
                    ? 'Notificações bloqueadas. Libere nas configurações do navegador para tocar novos pedidos com a tela apagada.'
                    : 'Ative as notificações para tocar e vibrar novos pedidos mesmo com a tela apagada.'}
                </p>
              </div>
              {driverNotifPermission === 'default' && (
                <button
                  type="button"
                  disabled={driverNotifBusy}
                  onClick={() => void handleEnableDriverBackgroundAlerts()}
                  className="shrink-0 h-8 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold shadow-xs transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {driverNotifBusy ? 'Ativando...' : 'Ativar alertas'}
                </button>
              )}
            </div>
          </div>
        )}

      {/* Cabeçalho do Entregador — vibrante, compacto e profissional para celular */}
      <div className="bg-gradient-to-br from-[#FF7D1F] via-[#FF6A00] to-[#D94D00] text-white pt-3.5 pb-5 px-4 sm:px-6 rounded-b-[28px] shadow-lg shadow-[#FF6A00]/25 border-b border-[#FF9447]/35">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="flex items-start sm:items-center justify-between gap-3">
            <div className="flex items-center min-w-0 flex-1">
              <div className="min-w-0 flex-1">
                {activeEntregador ? (
                  (() => {
                    const isDriverOnline = isDriverEffectivelyOnline;
                    const isInActiveRoute = activeBatchOrders.length > 0;
                    const isDriverCooldownPaused = Boolean(
                      activeEntregador.inativoAte &&
                        new Date(activeEntregador.inativoAte).getTime() >
                          presenceNowMs
                    );
                    const isSwitching = togglePendingTarget !== null;
                    const displaySwitchOn =
                      togglePendingTarget === 'ONLINE'
                        ? true
                        : togglePendingTarget === 'OFFLINE'
                        ? false
                        : isDriverOnline;
                    const isToggleDisabled =
                      busy ||
                      isSwitching ||
                      activeEntregador.status === 'RESERVA' ||
                      (!isDriverOnline && isDriverCooldownPaused);
                    return (
                      <div className="space-y-1.5">
                        <div className="flex items-baseline gap-1.5 min-w-0">
                          <h1 className="text-base sm:text-lg font-extrabold text-white truncate leading-tight">
                            {activeEntregador.nome}
                          </h1>
                          <span className="text-[10px] font-semibold text-white/85 whitespace-nowrap shrink-0">
                            · Nível {activeEntregador.nivel ?? 1}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                          <button
                            type="button"
                            role="switch"
                            aria-checked={displaySwitchOn}
                            aria-label={
                              isInActiveRoute
                                ? 'Em rota ativa'
                                : displaySwitchOn
                                ? 'Desligar status do entregador'
                                : 'Ligar status do entregador'
                            }
                            disabled={isToggleDisabled}
                            onClick={() => {
                              if (isInActiveRoute) {
                                onNotify?.(
                                  'err',
                                  'Finalize a entrega em andamento antes de ficar OFFLINE.'
                                );
                                return;
                              }
                              if (isDriverOnline) {
                                void handleGoOfflineDirect();
                              } else {
                                void handleGoOnlineDirect();
                              }
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-white/95 hover:bg-white pl-1 pr-2.5 h-7 shadow-xs transition-all active:scale-95 disabled:opacity-60 cursor-pointer shrink-0"
                          >
                            <span
                              className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                                isInActiveRoute
                                  ? 'bg-[#FF6A00]'
                                  : displaySwitchOn
                                  ? 'bg-emerald-500'
                                  : 'bg-neutral-400'
                              }`}
                            >
                              <span
                                className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                                  displaySwitchOn
                                    ? 'translate-x-[18px]'
                                    : 'translate-x-[2px]'
                                }`}
                              />
                            </span>
                            <span
                              className={`text-[10px] font-black tracking-wide inline-flex items-center gap-1 ${
                                isInActiveRoute
                                  ? 'text-[#D94D00]'
                                  : displaySwitchOn
                                  ? 'text-emerald-700'
                                  : 'text-neutral-600'
                              }`}
                            >
                              {togglePendingTarget === 'ONLINE'
                                ? 'LIGANDO...'
                                : togglePendingTarget === 'OFFLINE'
                                ? 'DESLIGANDO...'
                                : isInActiveRoute
                                ? 'EM ROTA'
                                : displaySwitchOn
                                ? 'ONLINE'
                                : 'OFFLINE'}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  <h1 className="text-base sm:text-lg font-extrabold text-white">
                    Painel do Entregador
                  </h1>
                )}
              </div>
            </div>
          </div>

          {/* Caixinhas compactas de Saldo a receber e Já recebido (ocultas durante tela focada da entrega) */}
          {mode === 'painel' && activeEntregador && !isShowingDeliveryScreen && (
            <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-white/20">
              <button
                type="button"
                onClick={() => setExtratoModalOpen(true)}
                className="text-left bg-gradient-to-br from-white to-[#FFF4EB] hover:brightness-98 rounded-2xl px-3.5 py-2.5 text-neutral-900 shadow-sm border border-white/70 cursor-pointer transition-all"
              >
                <div className="flex items-center justify-between gap-1 text-[11px] text-[#B84700] font-bold">
                  <span className="truncate">Saldo a receber</span>
                  <Wallet className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
                </div>
                <p className="text-base sm:text-lg font-extrabold text-[#FF6A00] font-mono-num leading-tight mt-0.5 truncate">
                  {formatBRL(activeEntregador.saldoReceber)}
                </p>
                <p className="text-[10px] font-bold text-[#B84700]/80 mt-0.5 truncate">
                  Ver extrato →
                </p>
              </button>

              <button
                type="button"
                onClick={() => setExtratoModalOpen(true)}
                className="text-left bg-gradient-to-br from-white/95 to-[#FFF7F0] hover:brightness-98 rounded-2xl px-3.5 py-2.5 text-neutral-900 shadow-sm border border-white/60 cursor-pointer transition-all"
              >
                <div className="flex items-center justify-between gap-1 text-[11px] text-neutral-600 font-bold">
                  <span className="truncate">Liberado para receber</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                </div>
                <p className="text-base sm:text-lg font-extrabold text-emerald-700 font-mono-num leading-tight mt-0.5 truncate">
                  {formatBRL(activeEntregador.totalPago)}
                </p>
                <p className="text-[10px] font-bold text-neutral-500 mt-0.5 truncate">
                  Ver repasses →
                </p>
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-3 sm:px-6 pt-4 sm:pt-5 space-y-5 sm:space-y-6 w-full overflow-x-clip">
        {mode === 'painel' && activeEntregador && activeRun && runMinimizedToHome && (
          <div className="sticky top-16 z-30">
            <button
              type="button"
              onClick={() => {
                setRunMinimizedToHome(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.99] text-white border-2 border-white shadow-lg shadow-[#FF6A00]/30 px-4 py-3.5 text-left flex items-center justify-between gap-3 transition-all"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm sm:text-base font-black leading-snug">
                  {activeBatchStops.length > 1
                    ? `📦 Rota Múltipla (${activeBatchStops.length} pedidos) · Total: ${formatBRL(
                        fromCents(
                          activeBatchStops.reduce(
                            (sum, s) => sum + Math.max(0, toCents(s.pedido.valorEntregador)),
                            0
                          )
                        )
                      )} · Toque para voltar`
                    : `📦 Entrega em andamento (#${activeRun.id}) · Total: ${formatBRL(
                        activeRun.valorEntregador
                      )} · Toque para voltar`}
                </p>
                <p className="text-[11px] font-semibold text-white/90 mt-0.5 truncate">
                  {!activeRun.coletadoLojaEm
                    ? 'Indo para a loja · GPS e cronômetro ativos'
                    : activeRun.chegouClienteEm
                    ? 'No cliente · GPS e cronômetro ativos'
                    : 'Indo para o cliente · GPS e cronômetro ativos'}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-white shrink-0" />
            </button>
          </div>
        )}

      {isOnline && pendingSyncCount > 0 && (
        <div className="bg-emerald-50 border border-emerald-300 rounded-2xl px-4 py-3 flex items-center gap-3 text-xs text-emerald-900 font-bold">
          <Wifi className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            Internet restabelecida! Enviando automaticamente {pendingSyncCount}{' '}
            registro(s) concluído(s) offline...
          </span>
        </div>
      )}

      {outdatedMapPacks.length > 0 && (
        <button
          type="button"
          onClick={() => setOfflineMapsModalOpen(true)}
          className="w-full text-left bg-amber-50 hover:bg-amber-100/80 border-2 border-amber-400 rounded-2xl p-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer"
        >
          <div className="flex items-start gap-2.5 min-w-0">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-950 space-y-0.5 min-w-0">
              <p className="font-black text-[#D94D00]">
                Mapa desatualizado, atualizar
              </p>
              <p className="text-[11px] font-semibold text-amber-900/90">
                {outdatedMapPacks.length === 1
                  ? `O mapa de ${outdatedMapPacks[0].name} tem mais de 7 dias.`
                  : `${outdatedMapPacks.length} pacotes de mapa da sua região têm mais de 7 dias.`}{' '}
                Toque para atualizar agora.
              </p>
            </div>
          </div>
          <span className="shrink-0 px-3 py-1.5 rounded-xl bg-[#FF6A00] text-white text-[11px] font-extrabold">
            Atualizar
          </span>
        </button>
      )}

      {/* Aviso de inatividade de 30 dias antes de voltar para RESERVA */}
      {mode === 'painel' &&
        activeEntregador &&
        activeEntregador.avisoInatividadeEm && (
          <div className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-4 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-950 space-y-1">
              <p className="font-extrabold text-[#FF6A00]">
                Aviso de Inatividade (30 dias)
              </p>
              <p>
                Sua conta ficou 30 dias inativa. Ligue o GPS ou realize uma entrega para evitar o retorno automático para a <strong>RESERVA</strong>.
              </p>
            </div>
          </div>
        )}

      {/* Suspensão / Pausa temporária (recusas seguidas ou não devolução 3h/6h/24h) */}
      {mode === 'painel' &&
        activeEntregador &&
        activeEntregador.inativoAte &&
        new Date(activeEntregador.inativoAte).getTime() > presenceNowMs && (() => {
          const remMs = Math.max(
            0,
            new Date(activeEntregador.inativoAte).getTime() - presenceNowMs
          );
          const remMin = Math.max(1, Math.ceil(remMs / 60000));
          const remLabel =
            remMin >= 60
              ? `${Math.floor(remMin / 60)}h ${remMin % 60}min`
              : `${remMin} minuto(s)`;
          const isNaoDevolucao =
            Boolean(activeEntregador.motivoSuspensao) &&
            activeEntregador.motivoSuspensao!.toLowerCase().includes('devolver');
          return (
            <div className="bg-red-50 border-2 border-red-400 rounded-2xl p-4 flex items-start gap-3">
              <Lock className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div className="text-xs text-red-900 space-y-1">
                <p className="font-extrabold text-red-700">
                  {isNaoDevolucao
                    ? 'Conta SUSPENSA por falta de devolução de encomenda'
                    : 'Conta INATIVA por 30 minutos (Recusas seguidas)'}
                </p>
                <p>
                  Motivo:{' '}
                  <strong>
                    {activeEntregador.motivoSuspensao ||
                      '30 minutos devido a recusas seguidas'}
                  </strong>
                  . Libera em <strong>{formatDateTime(activeEntregador.inativoAte)}</strong>{' '}
                  (faltam <strong>{remLabel}</strong>).
                  {isNaoDevolucao
                    ? ' Regra de suspensão por não devolução: 1ª vez 3h · 2ª vez 6h · 3ª vez 24h.'
                    : ' A cada 7 pedidos aceitos seguidos, você recupera 1 nível.'}
                </p>
              </div>
            </div>
          );
        })()}

      {/* Aviso de recuperação de nível quando estiver no Nível 2 ou 3 */}
      {mode === 'painel' &&
        activeEntregador &&
        activeEntregador.status !== 'RESERVA' &&
        (activeEntregador.nivel ?? 1) > 1 && (
          <div className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl px-4 py-3 text-xs text-neutral-800 flex flex-wrap items-center justify-between gap-2">
            <span>
              Você está no <strong className="text-[#FF6A00]">NÍVEL {activeEntregador.nivel}</strong>.
              Se recusar 3 vezes cai de nível (e no Nível 3 fica INATIVO por 30 minutos).
            </span>
            <strong className="text-emerald-700 font-mono-num">
              Aceites seguidos: {activeEntregador.aceitesSeguidos ?? 0}/7 para recuperar 1 nível
            </strong>
          </div>
        )}

      {/* Alerta compacto caso a permissão de GPS seja bloqueada ao ativar o modo ONLINE */}
      {mode === 'painel' &&
        activeEntregador &&
        !isShowingDeliveryScreen &&
        gpsWarningMessage &&
        !activeEntregador.gpsAtivo && (
          <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 flex items-center gap-2.5 text-xs font-extrabold text-red-700">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{gpsWarningMessage}</span>
          </div>
        )}

      {/* Faixa animada de Educação no Trânsito para motoqueiros (editável e ligável/desligável no ADM) */}
      {mode === 'painel' &&
        activeEntregador &&
        !isShowingDeliveryScreen &&
        platformRules.transitoMensagensAtivo &&
        platformRules.transitoMensagens.length > 0 && (() => {
          const totalChars = platformRules.transitoMensagens.reduce(
            (acc, msg) => acc + msg.length,
            0
          );
          const durationSec = Math.max(24, Math.min(110, Math.round(totalChars * 0.14)));
          return (
            <section
              aria-label="Mensagens de educação no trânsito"
              className="rounded-2xl bg-gradient-to-r from-[#FFF0E4] via-white to-[#FFF0E4] border border-[#FFBE8C] shadow-xs overflow-hidden"
            >
              <div className="flex items-center">
                <div className="bg-gradient-to-r from-[#FF6A00] to-[#E55600] text-white px-3 py-2.5 flex items-center gap-1.5 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[10px] font-black uppercase tracking-wider whitespace-nowrap">
                    Trânsito Seguro
                  </span>
                </div>
                <div className="btm-traffic-marquee-wrap flex-1 min-w-0 overflow-hidden py-2.5">
                  <div
                    className="btm-traffic-marquee-track"
                    style={
                      {
                        '--btm-marquee-duration': `${durationSec}s`,
                      } as React.CSSProperties
                    }
                  >
                    {[0, 1].map((dupIdx) => (
                      <div
                        key={dupIdx}
                        aria-hidden={dupIdx === 1}
                        className="inline-flex items-center shrink-0"
                      >
                        {platformRules.transitoMensagens.map((msg, idx) => (
                          <span
                            key={`${dupIdx}-${idx}`}
                            className="inline-flex items-center text-xs font-bold text-[#7A2E00] whitespace-nowrap pr-8"
                          >
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FF6A00] mr-2.5 shrink-0" />
                            {msg}
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })()}



      {/* Aviso quando perfil do entregador ainda está sincronizando */}
      {!activeEntregador && (
        <div className="bg-white border border-[#FFD6BA] rounded-3xl p-6 text-center space-y-3">
          <img
            src={BTMFOOD_ICON_ENTREGADOR_URL}
            alt="BTM para Entregador"
            className="w-16 h-16 rounded-2xl object-contain p-1 bg-[#FF6A00] mx-auto shadow-md border border-[#FFD6BA] btm-splash-logo"
          />
          <h2 className="text-base font-bold text-[#FF6A00]">
            Carregando seu perfil de entregador...
          </h2>
          <p className="text-xs text-neutral-600">
            Se precisar de ajuda com seu cadastro, fale com o suporte no botão acima.
          </p>
        </div>
      )}

      {/* Estado RESERVA */}
      {mode === 'painel' &&
        activeEntregador &&
        activeEntregador.status === 'RESERVA' && (
          <div className="bg-white border border-[#FFD6BA] rounded-3xl p-6 space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center shrink-0">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#FF6A00]">
                  Cadastro na RESERVA
                </h2>
                <p className="text-sm text-neutral-700 mt-1">
                  Olá, <strong>{activeEntregador.nome}</strong>! Você está na
                  fila de <strong>RESERVA</strong> aguardando aprovação do ADM.
                  Você já pode deixar seu GPS pré-ativado para entrar{' '}
                  <strong>ONLINE</strong> assim que for liberado.
                </p>
              </div>
            </div>



            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#FFF0E6] rounded-2xl p-4 text-xs font-mono-num">
              <div>
                <span className="text-neutral-500 block">CNH / RG</span>
                <strong className="text-neutral-900">
                  {activeEntregador.cnh}
                </strong>
              </div>
              <div>
                <span className="text-neutral-500 block">CRLV</span>
                <strong className="text-neutral-900">
                  {activeEntregador.crlv}
                </strong>
              </div>
              <div>
                <span className="text-neutral-500 block">Pix</span>
                <strong className="text-[#FF6A00]">
                  {activeEntregador.pix}
                </strong>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  if (activeEntregador.gpsAtivo) {
                    void handleGoOfflineDirect();
                  } else {
                    void handleGoOnlineDirect();
                  }
                }}
                className="h-11 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-bold inline-flex items-center gap-2"
              >
                <LocateFixed className="w-4 h-4" />
                {activeEntregador.gpsAtivo
                  ? 'GPS Pré-Ligado'
                  : 'Ligar GPS Agora'}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={onRefresh}
                className="h-11 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-bold inline-flex items-center gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} />
                Verificar Liberação
              </button>
              <button
                type="button"
                onClick={() => onOpenSupport(activeEntregador.nome)}
                className="h-11 px-5 rounded-xl bg-[#FFF0E6] border border-[#FF6A00]/30 text-sm font-bold text-[#FF6A00] hover:bg-[#FFE3D1] inline-flex items-center gap-2"
              >
                <Headphones className="w-4 h-4 text-[#FF6A00]" />
                Fale com Suporte
              </button>
            </div>
          </div>
        )}

      {/* Estado ONLINE / OFFLINE / EM_ROTA */}
      {mode === 'painel' &&
        activeEntregador &&
        activeEntregador.status !== 'RESERVA' && (
          <div className="space-y-6">
            {/* Mensagem de Entrega Confirmada após finalizar parada/corrida (visível também entre paradas de rota múltipla) */}
            {entregaConfirmadaInfo && (
              <div className="bg-emerald-50 border-2 border-emerald-500 text-emerald-900 rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  <div>
                    <p className="text-sm font-bold">
                      {activeBatchStops.length > 0
                        ? `Parada #${entregaConfirmadaInfo.pedidoId} Entregue!`
                        : 'Entrega Confirmada'}
                    </p>
                    <p className="text-xs text-emerald-800">
                      Pedido #{entregaConfirmadaInfo.pedidoId} finalizado (
                      {toCents(entregaConfirmadaInfo.taxaEsperaLoja) > 0
                        ? `Entrega: ${formatBRL(entregaConfirmadaInfo.valor)} + Taxa de espera: ${formatBRL(entregaConfirmadaInfo.taxaEsperaLoja)} = + ${formatBRL(entregaConfirmadaInfo.totalRecebido ?? entregaConfirmadaInfo.valor)}`
                        : `+ ${formatBRL(entregaConfirmadaInfo.valor)}`}{' '}
                      no seu saldo).{' '}
                      {entregaConfirmadaInfo.offlinePending
                        ? 'Salvo no celular e será enviado automaticamente assim que o sinal voltar!'
                        : activeBatchStops.length > 0
                        ? `Faltam ${activeBatchStops.length} ${activeBatchStops.length === 1 ? 'entrega' : 'entregas'} nesta rota — próxima parada selecionada abaixo!`
                        : 'Você já está liberado para o próximo pedido!'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setEntregaConfirmadaInfo(null)}
                  className="text-xs font-bold text-emerald-700 hover:underline shrink-0"
                >
                  Fechar
                </button>
              </div>
            )}

            {/* Tela de Entrega SUPER LIMPA para ler pilotando */}
            {isShowingDeliveryScreen && activeRun && (() => {
              const lojaAtual = lojaById[activeRun.lojaId];
              const indoParaLoja = !activeRun.coletadoLojaEm;
              const chegouNaLoja = Boolean(activeRun.chegouLojaEm);
              const chegouNoCliente = Boolean(activeRun.chegouClienteEm);

              const liveLat =
                liveDriverGps?.lat ??
                (isValidGeoCoord(activeEntregador.lat, activeEntregador.lng)
                  ? activeEntregador.lat
                  : null);
              const liveLng =
                liveDriverGps?.lng ??
                (isValidGeoCoord(activeEntregador.lat, activeEntregador.lng)
                  ? activeEntregador.lng
                  : null);
              const hasLiveDriverCoords = isValidGeoCoord(liveLat, liveLng);

              const storeCoordsValid =
                lojaAtual !== undefined && isValidGeoCoord(lojaAtual.lat, lojaAtual.lng);
              const storeDistanceMeters =
                hasLiveDriverCoords && storeCoordsValid && liveLat !== null && liveLng !== null
                  ? Math.round(haversineKm(liveLat, liveLng, lojaAtual.lat, lojaAtual.lng) * 1000)
                  : null;
              const canMarkArrivedAtStore =
                !storeCoordsValid ||
                (storeDistanceMeters !== null &&
                  storeDistanceMeters <= DRIVER_GPS_ACTION_RADIUS_METERS);

              const customerCoordsValid = isValidGeoCoord(
                activeRun.destinoLat,
                activeRun.destinoLng
              );
              const customerDistanceMeters =
                hasLiveDriverCoords &&
                customerCoordsValid &&
                liveLat !== null &&
                liveLng !== null
                  ? Math.round(
                      haversineKm(liveLat, liveLng, activeRun.destinoLat, activeRun.destinoLng) *
                        1000
                    )
                  : null;
              const savedOfflinePkg = getOfflineDeliveryPackage(activeRun.id);
              const hasHiddenDeliveryPin = Boolean(
                activeRun.temCodigoEntrega ||
                  extractPedidoPinHash(activeRun) ||
                  savedOfflinePkg?.codigoEntregaHash
              );
              const canMarkAtCustomer =
                !customerCoordsValid ||
                (!isOnline && hasHiddenDeliveryPin) ||
                (customerDistanceMeters !== null &&
                  customerDistanceMeters <= DRIVER_GPS_ACTION_RADIUS_METERS);

              // Cronômetro de espera na loja (só aparece no app do entregador; sem exibir valor durante a espera)
              const storeWaitStartMs = activeRun.chegouLojaEm
                ? new Date(activeRun.chegouLojaEm).getTime()
                : null;
              const storeWaitElapsedSec =
                storeWaitStartMs !== null && Number.isFinite(storeWaitStartMs)
                  ? Math.max(0, Math.floor((nowMs - storeWaitStartMs) / 1000))
                  : 0;
              const storeWaitMin = Math.floor(storeWaitElapsedSec / 60);
              const storeWaitSec = storeWaitElapsedSec % 60;
              const storeWaitClock = `${String(storeWaitMin).padStart(2, '0')}:${String(storeWaitSec).padStart(2, '0')}`;

              const destinoAddressRaw = indoParaLoja
                ? lojaAtual?.endereco || lojaAtual?.nome || 'Endereço da loja'
                : activeRun.enderecoEntrega;
              const destinoHeadline = indoParaLoja
                ? `LOJA - ${
                    lojaAtual?.nome &&
                    lojaAtual?.endereco &&
                    !lojaAtual.endereco
                      .toLowerCase()
                      .includes(lojaAtual.nome.toLowerCase())
                      ? `${lojaAtual.nome}, ${lojaAtual.endereco}`
                      : destinoAddressRaw
                  }`
                : `CLIENTE - ${activeRun.enderecoEntrega}`;

              const waitTotalMs =
                dispatchTimeouts.customerWaitMinutes * 60 * 1000;
              const arrivedMs = activeRun.chegouClienteEm
                ? new Date(activeRun.chegouClienteEm).getTime()
                : null;
              const elapsedWaitMs =
                arrivedMs !== null && Number.isFinite(arrivedMs)
                  ? Math.max(0, nowMs - arrivedMs)
                  : 0;
              const remainingWaitMs = Math.max(0, waitTotalMs - elapsedWaitMs);
              const waitMin = Math.floor(remainingWaitMs / 60000);
              const waitSec = Math.floor((remainingWaitMs % 60000) / 1000);
              const waitClock = `${String(waitMin).padStart(2, '0')}:${String(waitSec).padStart(2, '0')}`;
              const fee75Cents = Math.round(
                (toCents(activeRun.valorEntregador) * 75) / 100
              );
              const returnKmPayoutCents = Math.round(
                Math.max(0, Number(activeRun.distanciaKm ?? 0)) *
                  platformRules.taxaDevolucaoPorKmCents
              );
              const waitCompleted = arrivedMs !== null && remainingWaitMs <= 0;

              const isMultiBatch = activeBatchStops.length > 1;
              const uncollectedBatchStops = activeBatchStops.filter(
                (s) => !s.pedido.coletadoLojaEm
              );
              const batchTotalDriverCents = activeBatchStops.reduce(
                (sum, s) => sum + Math.max(0, toCents(s.pedido.valorEntregador)),
                0
              );
              const batchTotalBonusCents = activeBatchStops.reduce(
                (sum, s) => sum + Math.max(0, toCents(s.pedido.rotaBonusEntregador)),
                0
              );
              const compatibleBatchOffers = dispatchOverview.ringingForMe.filter(
                (offer) => Boolean(offer.batchPreview)
              );

              return (
                <div className="space-y-3.5">
                  {/* PAINEL FIXO: SEMPRE MOSTRA O VALOR TOTAL DA CORRIDA ASSIM QUE O ENTREGADOR PEGAR A ENTREGA */}
                  <div className="bg-neutral-950 text-white rounded-3xl p-4 space-y-3 border-2 border-[#FF6A00] shadow-md">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-black uppercase tracking-wider text-[#FF8C3B]">
                          {isMultiBatch
                            ? `Rota Múltipla · Mesma Loja (${activeBatchStops.length}/${MAX_DRIVER_BATCH_ORDERS} pedidos)`
                            : `Corrida Ativa · Pedido #${activeRun.id} (1/${MAX_DRIVER_BATCH_ORDERS})`}
                        </p>
                        <p className="text-xs text-neutral-300 font-semibold mt-0.5">
                          {isMultiBatch
                            ? 'Siga a ordem das paradas abaixo para não confundir as sacolas.'
                            : indoParaLoja
                            ? 'Você pode levar até 3 pedidos desta loja (até 3 km) com +R$ 2,00 em cada parada extra.'
                            : `Loja: ${lojaAtual?.nome ?? 'Loja'} · Entrega em andamento`}
                        </p>
                      </div>
                      <div className="text-right bg-[#FF6A00]/20 border border-[#FF6A00]/60 rounded-2xl px-3.5 py-2 shrink-0">
                        <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#FFB076]">
                          Valor total da corrida
                        </p>
                        <p className="text-xl sm:text-2xl font-black font-mono-num text-white leading-tight">
                          {formatBRL(fromCents(batchTotalDriverCents))}
                        </p>
                        {batchTotalBonusCents > 0 && (
                          <p className="text-[10px] font-extrabold text-emerald-300 mt-0.5">
                            Inclui +{formatBRL(fromCents(batchTotalBonusCents))} bônus de rota
                          </p>
                        )}
                      </div>
                    </div>

                    {isMultiBatch && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {activeBatchStops.map((stop) => {
                          const isSelected = stop.pedido.id === activeRun.id;
                          const stopStageLabel = !stop.pedido.coletadoLojaEm
                            ? stop.pedido.chegouLojaEm
                              ? 'Na loja · Coletar'
                              : 'Ir à loja'
                            : stop.pedido.chegouClienteEm
                            ? 'No cliente · Entregar'
                            : 'A caminho';
                          const stopBonusCents = Math.max(
                            0,
                            toCents(stop.pedido.rotaBonusEntregador)
                          );
                          return (
                            <button
                              key={stop.pedido.id}
                              type="button"
                              onClick={() => {
                                setSelectedRunId(stop.pedido.id);
                              }}
                              className={`text-left rounded-2xl p-3 border-2 transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-[#FF6A00] border-white text-white shadow-sm'
                                  : 'bg-white/10 border-white/15 text-neutral-100 hover:bg-white/15'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-1.5">
                                <span
                                  className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-lg ${
                                    isSelected
                                      ? 'bg-neutral-950/30 text-white'
                                      : 'bg-[#FF6A00]/25 text-[#FF9B52]'
                                  }`}
                                >
                                  {stop.stopNumber}ª Parada · #{stop.pedido.id}
                                </span>
                                <span className="text-[11px] font-mono-num font-black">
                                  {formatBRL(stop.pedido.valorEntregador)}
                                </span>
                              </div>
                              <p className="text-sm font-black mt-1.5 truncate">
                                {canDriverSeeCustomerName(stop.pedido)
                                  ? stop.pedido.clienteNome || 'Cliente'
                                  : DRIVER_HIDDEN_CUSTOMER_LABEL}
                              </p>
                              <p
                                className={`text-[11px] font-semibold truncate mt-0.5 ${
                                  isSelected ? 'text-white/90' : 'text-neutral-300'
                                }`}
                              >
                                {stop.pedido.enderecoEntrega}
                              </p>
                              <div className="flex items-center justify-between gap-1 mt-1.5 text-[10px] font-extrabold">
                                <span
                                  className={
                                    isSelected ? 'text-white' : 'text-emerald-300'
                                  }
                                >
                                  {stopStageLabel}
                                  {stopBonusCents > 0 ? ' · +R$ 2' : ''}
                                </span>
                                <span className="opacity-85">
                                  {stop.stopNumber === 1
                                    ? `${stop.legKm.toFixed(1)} km`
                                    : `+${stop.legKm.toFixed(1)} km`}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="bg-white border-2 border-[#FF6A00] rounded-3xl p-4 sm:p-5 space-y-4 shadow-md">
                    {/* 1. ENDEREÇO + BOTÃO ÚNICO DE ABRIR GPS */}
                    <div className="space-y-2.5">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-[11px] font-black uppercase tracking-wider text-[#FF6A00]">
                            {isMultiBatch
                              ? `Parada ${activeStopMeta?.stopNumber ?? 1} de ${activeBatchStops.length} · ${
                                  indoParaLoja ? 'Coleta na Loja' : 'Entrega ao Cliente'
                                }`
                              : indoParaLoja
                              ? 'Coleta na Loja'
                              : 'Entrega ao Cliente'}
                          </p>
                          <span className="text-xs font-mono-num font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-lg">
                            Ganho: {formatBRL(activeRun.valorEntregador)}
                          </span>
                        </div>
                        <h2 className="text-lg sm:text-xl font-black text-neutral-950 leading-snug break-words">
                          Endereço: {destinoHeadline}
                        </h2>
                        <p className="text-xs sm:text-sm font-bold text-neutral-700">
                          {canDriverSeeCustomerName(activeRun)
                            ? `Cliente: ${activeRun.clienteNome || 'Cliente'} · Pedido #${activeRun.id}`
                            : `Pedido #${activeRun.id} · Nome do cliente liberado ao chegar na coleta`}
                        </p>
                      </div>

                      {/* CONFERÊNCIA DA SACOLA (evita troca de pedido em entregas múltiplas) */}
                      <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-black uppercase tracking-wider text-[#E55600] inline-flex items-center gap-1.5">
                            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                            Conferir Sacola · Pedido #{activeRun.id}
                            {canDriverSeeCustomerName(activeRun)
                              ? ` (${activeRun.clienteNome || 'Cliente'})`
                              : ' · Nome liberado na coleta'}
                          </span>
                          <span
                            className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${
                              activeRun.formaPagamento === 'DINHEIRO'
                                ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                            }`}
                          >
                            {activeRun.formaPagamento === 'DINHEIRO'
                              ? `Cobrar Dinheiro: ${formatBRL(
                                  Math.max(
                                    0,
                                    fromCents(
                                      Math.max(
                                        0,
                                        toCents(activeRun.valorTotal) -
                                          toCents(activeRun.creditoUsado)
                                      )
                                    )
                                  )
                                )}`
                              : 'Pago no App (Não cobrar)'}
                          </span>
                        </div>
                        {Array.isArray(activeRun.itens) && activeRun.itens.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-0.5">
                            {activeRun.itens.map((it, idx) => (
                              <span
                                key={`${activeRun.id}-item-${idx}`}
                                className="text-xs font-bold text-neutral-900 bg-white border border-[#FFE2CC] rounded-lg px-2 py-0.5"
                              >
                                {it.qtd}x {it.nome}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setRunMapFullscreen(true)}
                          className="relative z-20 w-full h-11 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.99] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                        >
                          <Compass className="w-4 h-4 shrink-0" />
                          Navegar no Mapa 3D
                        </button>
                        <button
                          type="button"
                          onClick={() => setOfflineMapsModalOpen(true)}
                          className={`relative z-20 w-full h-11 px-4 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                            outdatedMapPacks.length > 0
                              ? 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-400'
                              : 'bg-[#FFF5EC] hover:bg-[#FFEAD8] text-[#B84700] border-[#FFD6BA]'
                          }`}
                        >
                          <Download className="w-4 h-4 shrink-0" />
                          {outdatedMapPacks.length > 0
                            ? 'Mapa desatualizado, atualizar'
                            : downloadedMapPacks.length > 0
                            ? `Mapas offline (${downloadedMapPacks.length})`
                            : 'Baixar mapa da minha região'}
                        </button>
                      </div>
                    </div>

                    {/* 2. MAPA 3D INTERNO ESTILO 99 (TEMA LARANJA + MOTINHA + OFFLINE) */}
                    <EntregadorRunMap
                      pedido={activeRun}
                      loja={lojaAtual}
                      batchStops={activeBatchStops}
                      entregador={
                        hasLiveDriverCoords && liveLat !== null && liveLng !== null
                          ? { ...activeEntregador, lat: liveLat, lng: liveLng }
                          : activeEntregador
                      }
                      isOnline={isOnline}
                      driverHeading={liveDriverGps?.heading ?? null}
                      driverSpeed={liveDriverGps?.speed ?? null}
                      fullscreen={runMapFullscreen}
                      onFullscreenChange={setRunMapFullscreen}
                      hasOutdatedMapPack={outdatedMapPacks.length > 0}
                      downloadedPacksCount={downloadedMapPacks.length}
                      onOpenOfflineMaps={() => setOfflineMapsModalOpen(true)}
                    />

                    {/* 3. BOTÃO DE AÇÃO EMBAIXO, MENOR */}
                    {indoParaLoja && !chegouNaLoja ? (
                      <div className="space-y-2">
                        <button
                          type="button"
                          disabled={busy || arrivingStoreBusy || !canMarkArrivedAtStore}
                          onClick={async () => {
                            if (!canMarkArrivedAtStore) return;
                            await handleArrivedAtStore(liveLat, liveLng);
                          }}
                          className="w-full h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          {busy || arrivingStoreBusy
                            ? 'Confirmando...'
                            : isMultiBatch
                            ? `Cheguei na Loja (${activeBatchStops.length} pedidos)`
                            : 'Cheguei na Loja'}
                        </button>
                        {!canMarkArrivedAtStore && (
                          <p className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-center">
                            {DRIVER_GPS_STORE_BLOCKED_MSG}
                          </p>
                        )}
                      </div>
                    ) : indoParaLoja && chegouNaLoja ? (
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA]">
                          <span className="text-xs font-extrabold text-[#FF6A00] inline-flex items-center gap-1.5">
                            <Clock className="w-4 h-4 shrink-0" />
                            Tempo de espera na loja
                          </span>
                          <span className="text-base font-mono-num font-black text-neutral-950">
                            {storeWaitClock}
                          </span>
                        </div>
                        {uncollectedBatchStops.length > 1 ? (
                          <div className="space-y-2">
                            <button
                              type="button"
                              disabled={busy || batchPickupBusy}
                              onClick={async () => {
                                if (!onConfirmPickup || batchPickupBusy) return;
                                setBatchPickupBusy(true);
                                try {
                                  for (const stop of uncollectedBatchStops) {
                                    await onConfirmPickup(
                                      stop.pedido.id,
                                      activeEntregador.id
                                    );
                                  }
                                  void speakLendarioDriverEvent('saiu_entrega', {
                                    dedupeKey: `lendario_saiu_entrega:${activeRun.id}`,
                                    priority: 'lifecycle',
                                    fallbackText: 'Pedido coletado. Saindo para entrega.',
                                  });
                                } catch (err: unknown) {
                                  onNotify?.(
                                    'err',
                                    err instanceof Error
                                      ? err.message
                                      : 'Erro ao confirmar coleta do lote.'
                                  );
                                } finally {
                                  setBatchPickupBusy(false);
                                }
                              }}
                              className="w-full h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer"
                            >
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              {busy || batchPickupBusy
                                ? 'Confirmando coleta...'
                                : `Coletar Todos os ${uncollectedBatchStops.length} Pedidos e Sair`}
                            </button>
                            <button
                              type="button"
                              disabled={busy || batchPickupBusy}
                              onClick={async () => {
                                if (onConfirmPickup) {
                                  await onConfirmPickup(
                                    activeRun.id,
                                    activeEntregador.id
                                  );
                                  void speakLendarioDriverEvent('saiu_entrega', {
                                    dedupeKey: `lendario_saiu_entrega:${activeRun.id}`,
                                    priority: 'lifecycle',
                                    fallbackText: 'Pedido coletado. Saindo para entrega.',
                                  });
                                }
                              }}
                              className="w-full h-10 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-extrabold flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
                            >
                              Coletar só Pedido #{activeRun.id}
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={async () => {
                              if (onConfirmPickup) {
                                await onConfirmPickup(
                                  activeRun.id,
                                  activeEntregador.id
                                );
                                void speakLendarioDriverEvent('saiu_entrega', {
                                  dedupeKey: `lendario_saiu_entrega:${activeRun.id}`,
                                  priority: 'lifecycle',
                                  fallbackText: 'Pedido coletado. Saindo para entrega.',
                                });
                              }
                            }}
                            className="w-full h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            {busy ? 'Confirmando...' : 'Pedido Coletado · Sair para Entrega'}
                          </button>
                        )}
                      </div>
                    ) : !chegouNoCliente ? (
                      <div className="space-y-2.5">
                        {activeRun.isBrindeBtm && (
                          <div className="rounded-xl bg-gradient-to-r from-[#FFF4EC] to-[#FFEDD5] border-2 border-[#FF6A00]/60 px-3 py-2.5 flex items-start gap-2 text-xs text-[#7C2D12]">
                            <Gift className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                            <p className="leading-snug">
                              <strong className="font-black text-[#C24A00]">
                                BRINDE PAGO PELO BTM FOOD
                              </strong>{' '}
                              · Sem código. Ao chegar, tire uma foto na porta do cliente e toque em &quot;Entreguei o brinde&quot;. Você recebe a corrida normalmente.
                            </p>
                          </div>
                        )}
                        <button
                          type="button"
                          disabled={busy || !canMarkAtCustomer}
                          onClick={async () => {
                            if (!canMarkAtCustomer) return;
                            if (onArrivedAtCustomer) {
                              await onArrivedAtCustomer(
                                activeRun.id,
                                activeEntregador.id,
                                liveLat,
                                liveLng
                              );
                            }
                            void speakLendarioDriverEvent('chegou_cliente', {
                              dedupeKey: `lendario_chegou_cliente:${activeRun.id}`,
                              priority: 'lifecycle',
                              fallbackText:
                                'Você chegou ao endereço do cliente. Peça o código de 4 números.',
                              chime: 'arrive',
                            });
                            if (activeRun.isBrindeBtm) {
                              setGiftPhotoPedido(activeRun);
                            } else if (hasHiddenDeliveryPin) {
                              setPinModalPedido(activeRun);
                            }
                          }}
                          className="w-full h-14 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E65F00] active:scale-[0.99] text-white text-base font-black flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <CheckCircle2 className="w-5 h-5 shrink-0" />
                          {busy ? 'Registrando...' : 'Cheguei no Cliente'}
                        </button>
                        {savedOfflinePkg && !activeRun.isBrindeBtm && (
                          <p className="text-[11px] font-semibold text-neutral-600 text-center">
                            {savedOfflinePkg.mapReady
                              ? 'Mapa e endereço salvos no celular para entrega sem internet'
                              : 'Endereço salvo no celular · preparando mapa offline...'}
                          </p>
                        )}
                        {!canMarkAtCustomer && (
                          <p className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-center">
                            {DRIVER_GPS_CUSTOMER_BLOCKED_MSG}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {activeRun.isBrindeBtm ? (
                          <>
                            <div className="rounded-xl bg-gradient-to-r from-[#FFF4EC] to-[#FFEDD5] border-2 border-[#FF6A00]/60 px-3 py-2.5 flex items-start gap-2 text-xs text-[#7C2D12]">
                              <Gift className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                              <p className="leading-snug">
                                <strong className="font-black text-[#C24A00]">
                                  BRINDE PAGO PELO BTM FOOD
                                </strong>{' '}
                                · Não exige código. Tire uma foto obrigatória na porta do cliente e confirme.
                              </p>
                            </div>
                            <button
                              type="button"
                              disabled={busy || !canMarkAtCustomer}
                              onClick={() => {
                                if (!canMarkAtCustomer) return;
                                setGiftPhotoPedido(activeRun);
                              }}
                              className="w-full h-14 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E65F00] active:scale-[0.99] text-white text-base font-black flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                            >
                              <Camera className="w-5 h-5 shrink-0" />
                              Tirar foto e entregar o brinde
                            </button>
                          </>
                        ) : hasHiddenDeliveryPin ? (
                          <button
                            type="button"
                            disabled={busy || !canMarkAtCustomer}
                            onClick={() => {
                              if (!canMarkAtCustomer) return;
                              setPinModalPedido(activeRun);
                            }}
                            className="w-full h-14 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E65F00] active:scale-[0.99] text-white text-base font-black flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <Lock className="w-5 h-5 shrink-0" />
                            Digitar Código de 4 Números
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={busy || !canMarkAtCustomer}
                            onClick={async () => {
                              if (!canMarkAtCustomer) return;
                              const ok = await onDeliverOrder(
                                activeRun.id,
                                activeEntregador.id,
                                '',
                                liveLat,
                                liveLng
                              );
                              if (!ok) {
                                onNotify?.(
                                  'err',
                                  'Não foi possível concluir a entrega agora. Verifique sua conexão e tente novamente.'
                                );
                                return;
                              }
                              if (ok) {
                                const isSecondaryStop =
                                  Number(activeRun.rotaOrdem ?? 1) > 1;
                                const waitFeeCents = isSecondaryStop
                                  ? 0
                                  : toCents(activeRun.taxaEsperaLoja) > 0
                                  ? toCents(activeRun.taxaEsperaLoja)
                                  : activeRun.chegouLojaEm &&
                                    activeRun.coletadoLojaEm
                                  ? calculateStoreWaitFee(
                                      activeRun.chegouLojaEm,
                                      activeRun.coletadoLojaEm
                                    ).feeCents
                                  : 0;
                                const totalCents =
                                  Math.max(
                                    0,
                                    toCents(activeRun.valorEntregador)
                                  ) + Math.max(0, waitFeeCents);
                                setEntregaConfirmadaInfo({
                                  pedidoId: activeRun.id,
                                  valor: activeRun.valorEntregador,
                                  taxaEsperaLoja:
                                    fromCents(waitFeeCents).toFixed(2),
                                  totalRecebido:
                                    fromCents(totalCents).toFixed(2),
                                  offlinePending: !isOnline,
                                });
                                speakDriverPersonaDeliveryCompleted(
                                  activeRun.id
                                );
                              }
                            }}
                            className="w-full h-14 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-base font-black flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <CheckCircle2 className="w-5 h-5 shrink-0" />
                            {busy ? 'Finalizando...' : 'Entrega Concluída'}
                          </button>
                        )}
                        <p className="text-[11px] font-semibold text-neutral-600 text-center">
                          {activeRun.isBrindeBtm
                            ? 'Foto na porta do cliente obrigatória (sem código). Se ninguém atender, use o fluxo normal de devolução.'
                            : hasHiddenDeliveryPin
                            ? 'Peça os 4 números na tela do cliente para liberar a entrega — funciona mesmo sem internet.'
                            : 'Confirme ao entregar o pedido ao cliente.'}
                        </p>
                        {!canMarkAtCustomer && (
                          <p className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-center">
                            {DRIVER_GPS_CUSTOMER_BLOCKED_MSG}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Chat direto com o cliente (destacado e aberto automaticamente ao sair da loja) */}
                  <div className="space-y-1.5">
                    <OrderChatBox
                      key={`driver-chat-${activeRun.id}-${Boolean(activeRun.coletadoLojaEm)}`}
                      pedidoId={activeRun.id}
                      mensagens={data.pedidoMensagens ?? []}
                      remetenteTipo="ENTREGADOR"
                      remetenteNome={activeEntregador.nome}
                      clienteFotoUrl={
                        canDriverSeeCustomerName(activeRun)
                          ? data.clientes.find((c) => c.id === activeRun.clienteId)?.fotoUrl
                          : null
                      }
                      onSendMessage={handleSendOrderChatMessage}
                      climaRegistro={activeRun.climaRegistro}
                      defaultExpanded={Boolean(activeRun.coletadoLojaEm)}
                      hideCustomerName={!canDriverSeeCustomerName(activeRun)}
                      title={
                        activeRun.coletadoLojaEm && canDriverSeeCustomerName(activeRun)
                          ? `Chat com o Cliente (${activeRun.clienteNome || 'Cliente'}) — Pedido #${activeRun.id}`
                          : `Chat do Pedido #${activeRun.id}`
                      }
                      subtitle={
                        activeRun.coletadoLojaEm
                          ? 'Você já saiu da loja com a entrega. Envie uma mensagem ou toque em um aviso rápido abaixo.'
                          : 'Se precisar, envie uma mensagem para o cliente sobre a retirada.'
                      }
                      placeholder={
                        canDriverSeeCustomerName(activeRun)
                          ? `Mensagem para ${activeRun.clienteNome || 'o cliente'}...`
                          : `Mensagem para o cliente do pedido #${activeRun.id}...`
                      }
                      quickMessages={
                        activeRun.coletadoLojaEm
                          ? [
                              'Já saí da loja e estou a caminho!',
                              'Estou chegando no seu endereço!',
                              'Cheguei! Estou na frente / portaria.',
                            ]
                          : [
                              'Estou indo buscar seu pedido na loja.',
                              'Já estou na loja aguardando o pedido ficar pronto.',
                            ]
                      }
                    />
                  </div>

                  {/* Opções secundárias recolhidas (devolução / espera / troca de veículo) */}
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setDeliveryToolsOpen((v) => !v)}
                      className="text-xs font-bold text-neutral-500 hover:text-[#FF6A00] underline underline-offset-2 py-1 cursor-pointer"
                    >
                      {deliveryToolsOpen
                        ? 'Ocultar opções de ocorrência'
                        : 'Relatar problema / Devolução'}
                    </button>
                  </div>

                  {deliveryToolsOpen && (
                    <div className="space-y-3">

                      {activeRun.devolucaoStatus === 'AGUARDANDO_DEVOLUCAO' ? (
                        <div className="bg-amber-50 border-2 border-amber-500 rounded-2xl p-4 space-y-3 text-xs text-amber-950">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-extrabold text-amber-900 inline-flex items-center gap-1.5">
                              <RotateCcw className="w-4 h-4 text-amber-700 shrink-0" />
                              Devolução à Loja em Andamento
                            </span>
                            <span className="font-mono-num font-extrabold text-emerald-700 bg-white border border-emerald-300 px-2.5 py-0.5 rounded-lg">
                              Você recebe: {formatBRL(fromCents(returnKmPayoutCents))}
                            </span>
                          </div>
                          <form
                            onSubmit={handleReturnWithCode}
                            className="flex flex-col sm:flex-row gap-2"
                          >
                            <input
                              type="text"
                              inputMode="numeric"
                              maxLength={4}
                              value={returnCodeInput}
                              onChange={(e) =>
                                setReturnCodeInput(
                                  e.target.value.replace(/\D/g, '').slice(0, 4)
                                )
                              }
                              placeholder="Código de 4 dígitos da loja"
                              className="flex-1 h-10 px-3 rounded-xl border border-amber-400 bg-white font-mono-num font-bold tracking-widest text-neutral-900"
                            />
                            <button
                              type="submit"
                              disabled={
                                returnCodeBusy || returnCodeInput.length !== 4
                              }
                              className="w-full sm:w-auto min-h-[40px] py-2 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold disabled:opacity-50"
                            >
                              {returnCodeBusy
                                ? 'Validando...'
                                : 'Confirmar Devolução na Loja'}
                            </button>
                          </form>
                        </div>
                      ) : (
                        chegouNoCliente && (
                          <div className="bg-white border border-[#FFD6BA] rounded-2xl p-3.5 space-y-2 text-xs">
                            <div className="flex items-center justify-between gap-2 font-extrabold text-[#FF6A00]">
                              <span className="inline-flex items-center gap-1.5">
                                <Clock className="w-4 h-4 shrink-0" />
                                {waitCompleted
                                  ? `Espera de ${dispatchTimeouts.customerWaitMinutes} min concluída`
                                  : `Espera no local: ${waitClock}`}
                              </span>
                            </div>
                            {waitCompleted && onInitiateReturn && (
                              <button
                                type="button"
                                disabled={busy || !isOnline}
                                onClick={() =>
                                  onInitiateReturn(
                                    activeRun.id,
                                    activeEntregador.id
                                  )
                                }
                                className="w-full h-10 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-50"
                              >
                                <RotateCcw className="w-4 h-4" />
                                Devolver à Loja ({formatBRL(fromCents(fee75Cents))})
                              </button>
                            )}
                          </div>
                        )
                      )}

                      <div className="bg-red-50/70 border border-red-200 rounded-2xl p-3 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-red-900 inline-flex items-center gap-1.5">
                            <CloudRain className="w-4 h-4 text-red-700 shrink-0" />
                            Barro / Estrada ruim
                          </span>
                          <button
                            type="button"
                            onClick={() => setMudReportOpen((v) => !v)}
                            className="h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-extrabold"
                          >
                            {mudReportOpen ? 'Fechar' : 'Registrar Barro'}
                          </button>
                        </div>
                        {mudReportOpen && (
                          <div className="space-y-2 pt-1 border-t border-red-200 text-xs">
                            <textarea
                              rows={2}
                              value={mudReportMensagem}
                              onChange={(e) => setMudReportMensagem(e.target.value)}
                              placeholder="Descreva o ocorrido no barro / estrada..."
                              className="w-full p-2.5 rounded-xl border border-red-300 bg-white text-xs text-neutral-900"
                            />
                            <label className="flex items-start gap-2 bg-white border border-red-200 rounded-xl p-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={mudReportClienteMentiu}
                                onChange={(e) =>
                                  setMudReportClienteMentiu(e.target.checked)
                                }
                                className="w-4 h-4 mt-0.5 accent-red-600"
                              />
                              <span className="text-[11px] font-bold text-red-900">
                                Endereço do cliente é Estrada de chão (travar cadastro como Estrada de chão)
                              </span>
                            </label>
                            <button
                              type="button"
                              disabled={mudReportBusy || !mudReportMensagem.trim()}
                              onClick={handleReportMudIncident}
                              className="w-full h-10 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold disabled:opacity-50"
                            >
                              {mudReportBusy ? 'Registrando...' : 'Enviar Ocorrência'}
                            </button>
                          </div>
                        )}
                      </div>

                      {onRequestVehicleHandoff &&
                        activeRun.trocaVeiculoStatus !== 'PENDENTE' && (
                          <div className="bg-white border border-[#FFD6BA] rounded-2xl p-3 space-y-2 text-xs">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-bold text-neutral-900 inline-flex items-center gap-1.5">
                                <Wrench className="w-3.5 h-3.5 text-[#FF6A00]" />
                                Veículo quebrou?
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setBreakdownOpen((o) => !o);
                                  setBreakdownErro(null);
                                }}
                                className="h-8 px-3 rounded-lg bg-[#FFF0E6] border border-[#FF6A00]/30 text-[#FF6A00] text-[11px] font-extrabold"
                              >
                                {breakdownOpen ? 'Fechar' : 'Pedir Repasse'}
                              </button>
                            </div>
                            {breakdownOpen && (
                              <div className="space-y-2 pt-1">
                                <input
                                  type="text"
                                  value={breakdownMotivo}
                                  onChange={(e) => {
                                    setBreakdownMotivo(e.target.value);
                                    if (breakdownErro) setBreakdownErro(null);
                                  }}
                                  placeholder="Descreva o problema e onde você está"
                                  className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] text-xs"
                                />
                                {breakdownErro && (
                                  <p className="text-xs font-bold text-red-600">
                                    {breakdownErro}
                                  </p>
                                )}
                                <button
                                  type="button"
                                  disabled={busy || !isOnline}
                                  onClick={async () => {
                                    const clean = breakdownMotivo.trim();
                                    if (clean.length < 4) {
                                      setBreakdownErro(
                                        'Informe o problema e seu local.'
                                      );
                                      return;
                                    }
                                    setBreakdownErro(null);
                                    try {
                                      await onRequestVehicleHandoff(
                                        activeRun.id,
                                        activeEntregador.id,
                                        clean
                                      );
                                      setBreakdownOpen(false);
                                      setBreakdownMotivo('');
                                    } catch (err: unknown) {
                                      setBreakdownErro(
                                        err instanceof Error
                                          ? err.message
                                          : 'Não foi possível enviar o aviso ao suporte.'
                                      );
                                    }
                                  }}
                                  className="w-full h-10 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold disabled:opacity-50"
                                >
                                  Enviar ao Suporte
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                    </div>
                  )}

                  {/* OFERTA DE ROTA MÚLTIPLA: MESMA LOJA + ATÉ 3 KM (ANTES DE SAIR DA LOJA) */}
                  {activeBatchStops.length < MAX_DRIVER_BATCH_ORDERS &&
                    !activeBatchStops.some((s) => Boolean(s.pedido.coletadoLojaEm)) &&
                    compatibleBatchOffers.length > 0 && (
                      <section className="bg-[#FFF8F3] border-2 border-[#FF6A00] rounded-3xl p-4 space-y-3 shadow-sm">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-xs font-black uppercase tracking-wider text-[#FF6A00] inline-flex items-center gap-1.5">
                              <BellRing className="w-4 h-4 shrink-0" />
                              Adicionar à Rota · Mesma Loja (até {MAX_BATCH_DELIVERY_DISTANCE_KM} km)
                            </p>
                            <p className="text-[11px] font-semibold text-neutral-700 mt-0.5">
                              Você pode levar até {MAX_DRIVER_BATCH_ORDERS} pedidos desta loja. Ganha os kms extras +{' '}
                              {formatBRL(BATCH_ROUTE_DRIVER_BONUS_REAIS)} de bônus na 2ª e na 3ª parada.
                            </p>
                          </div>
                          <span className="text-xs font-black px-2.5 py-1 rounded-xl bg-[#FF6A00] text-white shrink-0">
                            {activeBatchStops.length}/{MAX_DRIVER_BATCH_ORDERS}
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          {compatibleBatchOffers.map(({ pedido, batchPreview }) => {
                            const projectedTotalCents =
                              batchTotalDriverCents +
                              (batchPreview?.valorEntregadorCents ?? 0);
                            return (
                            <div
                              key={`batch-offer-${pedido.id}`}
                              className="bg-white border border-[#FFD6BA] rounded-2xl p-3.5 space-y-2.5 shadow-xs"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <p className="text-sm font-black text-neutral-950 truncate">
                                    Pedido #{pedido.id} ·{' '}
                                    {canDriverSeeCustomerName(pedido)
                                      ? pedido.clienteNome || 'Cliente'
                                      : DRIVER_HIDDEN_CUSTOMER_LABEL}
                                  </p>
                                  <p className="text-xs font-semibold text-neutral-600 mt-0.5 break-words">
                                    {pedido.enderecoEntrega}
                                  </p>
                                  {batchPreview && (
                                    <p className="text-[11px] font-bold text-[#E55600] mt-1">
                                      Trecho extra: +{batchPreview.legKm.toFixed(1)} km · Máx. entre entregas:{' '}
                                      {batchPreview.maxPairDistanceKm.toFixed(1)} km
                                    </p>
                                  )}
                                </div>
                                {batchPreview && (
                                  <div className="text-right shrink-0">
                                    <p className="text-[10px] font-bold uppercase text-neutral-500">
                                      Você ganha +
                                    </p>
                                    <p className="text-base font-black font-mono-num text-emerald-700">
                                      {formatBRL(fromCents(batchPreview.valorEntregadorCents))}
                                    </p>
                                    {batchPreview.bonusRotaCents > 0 && (
                                      <p className="text-[10px] font-extrabold text-[#FF6A00]">
                                        inclui +{formatBRL(fromCents(batchPreview.bonusRotaCents))} bônus
                                      </p>
                                    )}
                                    <p className="text-[10px] font-black text-neutral-900 mt-0.5">
                                      Total corrida: {formatBRL(fromCents(projectedTotalCents))}
                                    </p>
                                  </div>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => {
                                    void onAcceptOrder(pedido.id, activeEntregador.id).then(() => {
                                      void speakLendarioDriverEvent('seguir_loja', {
                                        dedupeKey: `lendario_seguir_loja:${pedido.id}`,
                                        priority: 'lifecycle',
                                        fallbackText: 'Iniciando rota para a loja.',
                                      });
                                    });
                                  }}
                                  className="flex-1 h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm transition-all disabled:opacity-50 cursor-pointer"
                                >
                                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                                  Adicionar {batchPreview ? `${batchPreview.nextStopNumber}ª Parada` : 'à Rota'}
                                </button>
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => {
                                    void onDeclineOrder(pedido.id, activeEntregador.id);
                                  }}
                                  className="h-10 px-3.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-extrabold transition-colors disabled:opacity-50 cursor-pointer"
                                >
                                  Recusar
                                </button>
                              </div>
                            </div>
                          );
                          })}
                        </div>
                      </section>
                    )}
                </div>
              );
            })()}

            {/* Chamada de Corrida por Proximidade (Raio do Veículo, Mais Próximo Primeiro) */}
            {!activeRun && (
              <section className="bg-white/95 border border-[#FFC496] rounded-3xl p-4 sm:p-5 shadow-sm shadow-[#FF6A00]/10 space-y-3.5">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#FFE2CC]">
                  <h2 className="text-base sm:text-lg font-extrabold text-[#E55600]">
                    Chamadas para Você ({dispatchOverview.ringingForMe.length})
                  </h2>
                  <button
                    type="button"
                    onClick={onRefresh}
                    className="h-8 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3CE] border border-[#FFC99E] text-xs font-extrabold text-[#FF6A00] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Atualizar
                  </button>
                </div>

                {!isDriverEffectivelyOnline ? (
                  <div className="bg-gradient-to-br from-[#FFF1E5] to-[#FFE4CE] border border-[#FFBE8C] rounded-2xl p-6 text-center space-y-2">
                    <div className="w-11 h-11 rounded-2xl bg-[#FF6A00] text-white flex items-center justify-center mx-auto shadow-sm shadow-[#FF6A00]/30">
                      <LocateOff className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-extrabold text-[#D94E00]">
                      Você está OFFLINE
                    </p>
                    <p className="text-xs text-neutral-700 max-w-xs mx-auto">
                      Ative a chave ONLINE no topo da tela para começar a receber corridas na sua região.
                    </p>
                  </div>
                ) : dispatchOverview.ringingForMe.length === 0 ? (
                  <div className="bg-gradient-to-br from-[#FFF3E8] to-[#FFE8D6] border border-[#FFC496] rounded-2xl p-6 text-center space-y-2">
                    <div className="w-11 h-11 rounded-2xl bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto">
                      <Clock className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-bold text-[#C84A00]">
                      Nenhuma corrida tocando para você neste instante.
                    </p>
                    <p className="text-xs text-neutral-600 max-w-sm mx-auto">
                      Seu veículo (<strong>{activeVehicleLabel}</strong>) recebe pedidos no alcance de até{' '}
                      <strong className="font-mono-num">{activeEffectiveRadiusKm} km</strong>{' '}
                      da loja e do cliente, tocando primeiro para quem está mais perto.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {dispatchOverview.ringingForMe.map(
                      ({ pedido, loja, distanciaKm, queueLength }) => {
                        const startedIso =
                          pedido.chamadaIniciadaEm ??
                          pedido.updatedAt ??
                          pedido.createdAt;
                        const startedMs = new Date(startedIso).getTime();
                        const elapsedSec = Number.isFinite(startedMs)
                          ? Math.max(0, Math.floor((nowMs - startedMs) / 1000))
                          : 0;
                        const totalSec =
                          pedido.status === 'AGUARDANDO_ENTREGADOR' &&
                          queueLength <= 1
                            ? Math.round(DRIVER_CALL_TIMEOUT_MS / 1000)
                            : dispatchTimeouts.acceptSeconds;
                        const remainingSec = Math.max(0, totalSec - elapsedSec);
                        const progressPct = Math.min(
                          100,
                          Math.max(0, Math.round((remainingSec / totalSec) * 100))
                        );
                        const isLowTime = remainingSec <= 15;
                        const timerLabel =
                          remainingSec >= 60
                            ? `${Math.floor(remainingSec / 60)}:${String(remainingSec % 60).padStart(2, '0')}`
                            : `${remainingSec}s`;

                        return (
                          <div
                            key={pedido.id}
                            className="bg-white border-2 border-[#FF6A00] rounded-2xl p-4 sm:p-5 space-y-4 shadow-md"
                          >
                            <div
                              className={`rounded-xl px-3.5 py-2.5 border space-y-2 ${
                                isLowTime
                                  ? 'bg-red-50 border-red-300'
                                  : 'bg-[#FFF0E6] border-[#FFD6BA]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`text-sm font-extrabold inline-flex items-center gap-1.5 ${
                                    isLowTime ? 'text-red-700' : 'text-[#FF6A00]'
                                  }`}
                                >
                                  <BellRing className="w-4 h-4 animate-bounce shrink-0" />
                                  Novo pedido para coleta
                                </span>
                                <span
                                  className={`px-2.5 py-0.5 rounded-lg text-xs font-mono-num font-extrabold text-white shrink-0 ${
                                    isLowTime ? 'bg-red-600' : 'bg-[#FF6A00]'
                                  }`}
                                >
                                  {timerLabel}
                                </span>
                              </div>
                              <div className="w-full h-2 rounded-full bg-white/90 overflow-hidden">
                                <div
                                  className={`h-full transition-all duration-500 ${
                                    isLowTime ? 'bg-red-600' : 'bg-[#FF6A00]'
                                  }`}
                                  style={{ width: `${progressPct}%` }}
                                />
                              </div>
                              <p className="text-[11px] font-semibold text-neutral-700">
                                Pedido #{pedido.id} aguardando você aceitar. Você recebe:{' '}
                                <strong className="text-emerald-700 font-mono-num">
                                  {formatBRL(pedido.valorEntregador)}
                                </strong>
                              </p>
                            </div>

                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="text-[11px] font-extrabold text-[#FF6A00] uppercase tracking-wide">
                                  Coleta na Loja · #{pedido.id}
                                </p>
                                <h3 className="text-base font-extrabold text-neutral-900 mt-0.5">
                                  {loja?.nome ?? 'Loja'}
                                </h3>
                                <p className="text-xs text-neutral-600 mt-0.5">
                                  <strong>Endereço da loja:</strong>{' '}
                                  {loja?.endereco || 'Endereço não informado'}
                                </p>
                                <p className="text-xs font-mono-num font-bold text-emerald-600 mt-1">
                                  Você está a {distanciaKm.toFixed(2)} km da loja
                                </p>
                              </div>
                              <div className="text-right shrink-0 bg-[#FFF0E6] border border-[#FFD6BA] rounded-xl px-3 py-2">
                                <p className="text-[10px] font-bold text-neutral-600">
                                  Você recebe
                                </p>
                                <p className="text-lg font-extrabold font-mono-num text-emerald-700">
                                  {formatBRL(pedido.valorEntregador)}
                                </p>
                              </div>
                            </div>

                            <div className="bg-[#FFF0E6] rounded-xl p-3 text-xs space-y-2">
                              <div className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-white border border-[#FFD6BA]">
                                <User className="w-4 h-4 text-[#FF6A00] shrink-0" />
                                <div className="min-w-0">
                                  <span className="block text-[10px] font-bold uppercase tracking-wide text-neutral-500 leading-none">
                                    Cliente
                                  </span>
                                  <span className="block text-sm sm:text-base font-black text-neutral-950 truncate leading-tight mt-0.5">
                                    {canDriverSeeCustomerName(pedido)
                                      ? pedido.clienteNome || 'Cliente'
                                      : DRIVER_HIDDEN_CUSTOMER_LABEL}
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-start gap-1.5 text-neutral-800">
                                <MapPin className="w-3.5 h-3.5 text-[#FF6A00] shrink-0 mt-0.5" />
                                <span>
                                  <strong>Endereço do cliente:</strong>{' '}
                                  {pedido.enderecoEntrega}
                                </span>
                              </div>
                              <p className="text-neutral-600 pl-5">
                                Pagamento: {pedido.formaPagamento} · Distância:{' '}
                                <strong className="font-mono-num">
                                  {Number(pedido.distanciaKm ?? 0).toFixed(1)} km
                                </strong>
                              </p>
                              <p className="text-[10px] font-medium text-neutral-500 leading-snug pt-0.5">
                                Para pegar o pedido na loja, fale o número do pedido (#{pedido.id}).
                              </p>
                            </div>

                            <SwipeDecisionSlider
                              disabled={busy || remainingSec <= 0}
                              onAccept={() => {
                                stopDriverAlert();
                                void onAcceptOrder(pedido.id, activeEntregador.id).then(() => {
                                  void speakLendarioDriverEvent('seguir_loja', {
                                    dedupeKey: `lendario_seguir_loja:${pedido.id}`,
                                    priority: 'lifecycle',
                                    fallbackText: 'Iniciando rota para a loja.',
                                  });
                                });
                              }}
                            />
                          </div>
                        );
                      }
                    )}
                  </div>
                )}

                {dispatchOverview.waitingOtherOrFar.length > 0 && (
                  <div className="bg-[#FFF0E6]/70 border border-[#FFD6BA] rounded-2xl p-4 space-y-2.5">
                    <p className="text-xs font-bold text-[#FF6A00]">
                      Outros pedidos prontos no alcance de {activeVehicleLabel} (até {activeEffectiveRadiusKm} km · tocando para entregador mais próximo):
                    </p>
                    {dispatchOverview.waitingOtherOrFar.map(
                      ({ pedido, loja, reason, queueSummary, retryAtMs }) => {
                        const retryRemainingSec =
                          retryAtMs !== null
                            ? Math.max(0, Math.ceil((retryAtMs - nowMs) / 1000))
                            : null;
                        const displayReason =
                          retryRemainingSec !== null
                            ? retryRemainingSec > 0
                              ? `Sem outro entregador disponível — volta para você em ${retryRemainingSec}s.`
                              : 'Retornando pedido para você agora...'
                            : reason;
                        return (
                          <div
                            key={pedido.id}
                            className="text-xs text-neutral-700 space-y-0.5 border-t border-[#FFD6BA] pt-2 first:border-t-0 first:pt-0"
                          >
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                              <span>
                                <strong className="text-[#FF6A00]">
                                  #{pedido.id} {loja?.nome}
                                </strong>
                              </span>
                              <span className="text-neutral-600">
                                {displayReason}
                              </span>
                            </div>
                            <p className="text-[11px] font-mono-num text-neutral-500">
                              Ordem por proximidade: {queueSummary}
                            </p>
                          </div>
                        );
                      }
                    )}
                  </div>
                )}
              </section>
            )}

          </div>
        )}

      {/* Modal Meu Veículo (aberto pela aba Meu veículo no menu) */}
      {securityPanelOpen && activeEntregador && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
          onClick={() => setSecurityPanelOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white border border-[#FFD6BA] rounded-3xl shadow-2xl overflow-hidden apk-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#FF6A00] px-4 sm:px-5 py-3.5 text-white flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold leading-tight">
                    Meu Veículo
                  </h3>
                  <p className="text-[11px] text-white/90 truncate">
                    {activeVehicleLabel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Fechar Meu Veículo"
                onClick={() => setSecurityPanelOpen(false)}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 apk-modal-scroll">
              <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 space-y-2.5">
                <label className="text-xs font-extrabold text-neutral-800 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#FF6A00]" />
                  Veículo cadastrado (travado)
                </label>
                <input
                  type="text"
                  readOnly
                  value={activeVehicleLabel}
                  onClick={() => {
                    setProfileVehicleLockWarning(true);
                    onNotify?.('err', 'Veículo travado. Peça para o Admin trocar.');
                  }}
                  onFocus={() => {
                    setProfileVehicleLockWarning(true);
                  }}
                  onKeyDown={(e) => {
                    e.preventDefault();
                    setProfileVehicleLockWarning(true);
                    onNotify?.('err', 'Veículo travado. Peça para o Admin trocar.');
                  }}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-neutral-100 text-neutral-800 text-sm font-bold cursor-not-allowed"
                />
                {profileVehicleLockWarning && (
                  <p className="text-xs font-extrabold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                    Veículo travado. Peça para o Admin trocar.
                  </p>
                )}
              </div>

              {myPendingVehicleRequest && (
                <p className="text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-2xl px-3.5 py-2.5 leading-relaxed">
                  Pedido enviado ao Admin: troca para{' '}
                  <strong>{myPendingVehicleRequest.veiculoSolicitadoLabel}</strong>{' '}
                  aguardando aprovação. Enquanto não for aprovado, você continua usando{' '}
                  <strong>{activeVehicleLabel}</strong>.
                </p>
              )}

              <button
                type="button"
                disabled={vehicleBusy || busy}
                onClick={() => {
                  setSecurityPanelOpen(false);
                  openVehicleChangeRequestModal();
                }}
                className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors disabled:opacity-50 cursor-pointer"
              >
                Pedir para trocar veículo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loja do Entregador (oculta durante tela focada da entrega) */}
      {!isShowingDeliveryScreen && (
      <section className="bg-gradient-to-r from-[#FF7A1A] via-[#FF6A00] to-[#DE5000] text-white border border-[#FF9B52]/40 rounded-3xl p-5 shadow-md shadow-[#FF6A00]/25 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/20 border border-white/25 text-white flex items-center justify-center shrink-0">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-white">
              Loja do Entregador BTMFood
            </h3>
            <p className="text-xs text-white/90">
              Bags térmicas, jaquetas e equipamentos oficiais para entregadores.
            </p>
          </div>
        </div>
        {isSafeExternalUrl(platformRules.lojaEntregadorUrl) ? (
          <button
            type="button"
            onClick={() => setDriverStoreModalOpen(true)}
            className="w-full sm:w-auto min-h-[42px] py-2 px-4 rounded-xl bg-white hover:bg-[#FFF4EB] text-[#E55600] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 text-center shadow-xs transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            Acessar Loja do Entregador
          </button>
        ) : (
          <span className="h-10 px-4 rounded-xl bg-white/20 border border-white/30 text-white text-xs font-extrabold inline-flex items-center justify-center shrink-0">
            Em breve
          </span>
        )}
      </section>
      )}

      {/* Som de aviso do entregador fica sempre ativo em segundo plano; teste movido para área oculta do ADM */}

      {/* Botão discreto no canto inferior direito para relatar erro */}
      {mode === 'painel' && activeEntregador && (
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={() => setBugReportOpen(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold text-[#B84700]/80 hover:text-[#FF6A00] hover:bg-[#FFE6D3]/80 transition-colors cursor-pointer"
            title="Relatar erro no aplicativo"
          >
            <Bug className="w-3 h-3 shrink-0" />
            <span>Relatar erro</span>
          </button>
        </div>
      )}

      {/* Modal de Extrato Financeiro do Entregador (entregas, créditos ADM e repasses) */}
      {extratoModalOpen && activeEntregador && (() => {
        const entAtdMovs = parseAtendimentoSaldoMovs(data.configuracoes).filter(
          (m) => m.alvoTipo === 'ENTREGADOR' && m.alvoId === activeEntregador.id
        );
        const entCaixaMovs = parseCaixaMovimentacoes(data.configuracoes).filter(
          (m) =>
            (m.tipo === 'PAGAMENTO_ENTREGADOR' || m.tipo === 'RECEBIMENTO_ENTREGADOR') &&
            m.alvoTipo === 'ENTREGADOR' &&
            m.alvoId === activeEntregador.id
        );
        const entDelivered = data.pedidos.filter(
          (p) => p.entregadorId === activeEntregador.id && p.status === 'ENTREGUE'
        );

        const entries = [
          ...entAtdMovs.map((m) => ({
            id: `atd-${m.id}`,
            dataHora: m.dataHora,
            titulo:
              m.operacao === 'DAR'
                ? 'Saldo adicionado pelo ADM'
                : m.operacao === 'ZERAR'
                ? 'Saldo zerado pelo ADM'
                : 'Ajuste de saldo pelo ADM',
            detalhe: `${m.motivo} · Antes: ${formatBRL(m.saldoAntes)} → Agora: ${formatBRL(m.saldoDepois)}`,
            deltaCents: toCents(m.valorDelta),
          })),
          ...entCaixaMovs.map((cm) => ({
            id: `cx-${cm.id}`,
            dataHora: cm.dataHora,
            titulo:
              cm.tipo === 'PAGAMENTO_ENTREGADOR'
                ? 'Repasse Pix pago pelo Caixa'
                : 'Acerto de dinheiro com o Caixa',
            detalhe: `${cm.motivo} · Forma: ${cm.formaPagamento}`,
            deltaCents:
              cm.tipo === 'PAGAMENTO_ENTREGADOR' ? -toCents(cm.valor) : toCents(cm.valor),
          })),
          ...entDelivered.map((p) => {
            const esperaCents = Math.max(0, toCents(p.taxaEsperaLoja));
            const ganhoCents =
              Math.max(0, toCents(p.valorEntregador)) +
              esperaCents +
              Math.max(0, toCents(p.gorjetaEntregador));
            const lojaNome = lojaById[p.lojaId]?.nome || `Loja #${p.lojaId}`;
            const admFin = getPedidoAdmFinalizacaoInfo(p, data.registros);
            return {
              id: `run-${p.id}`,
              dataHora: p.entregueEm || p.updatedAt || p.createdAt,
              titulo: admFin.finalizadoPorAdm
                ? `Entrega concluída (Finalizado pelo ADM) — Pedido #${p.id}`
                : `Entrega concluída — Pedido #${p.id}`,
              detalhe: `${lojaNome} · Corrida: ${formatBRL(p.valorEntregador)}${
                esperaCents > 0
                  ? ` + Taxa de espera: ${formatBRL(p.taxaEsperaLoja)}`
                  : ''
              }${
                toCents(p.gorjetaEntregador) > 0
                  ? ` + Gorjeta: ${formatBRL(p.gorjetaEntregador)}`
                  : ''
              }${
                admFin.finalizadoPorAdm
                  ? ` · Finalizado manualmente pelo ADM (${admFin.admNome || 'ADM'})`
                  : ''
              }`,
              deltaCents: ganhoCents,
            };
          }),
        ].sort((a, b) => Date.parse(b.dataHora || '') - Date.parse(a.dataHora || ''));

        return (
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
            onClick={() => setExtratoModalOpen(false)}
          >
            <div
              className="w-full max-w-lg max-h-[85vh] bg-white border border-[#FFBE8C] rounded-3xl shadow-2xl overflow-hidden flex flex-col apk-modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gradient-to-r from-[#FF7518] to-[#E55600] px-4 py-3.5 text-white flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                  <Wallet className="w-4 h-4 shrink-0" />
                  <h3 className="text-sm font-extrabold truncate">
                    Extrato Financeiro do Entregador
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Fechar"
                  onClick={() => setExtratoModalOpen(false)}
                  className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4 space-y-3 overflow-y-auto flex-1">
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] p-3">
                    <span className="text-[11px] font-bold text-[#B84700] block">
                      Saldo a receber
                    </span>
                    <strong className="text-lg font-extrabold font-mono-num text-[#FF6A00]">
                      {formatBRL(activeEntregador.saldoReceber)}
                    </strong>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                    <span className="text-[11px] font-bold text-emerald-800 block">
                      Já recebido
                    </span>
                    <strong className="text-lg font-extrabold font-mono-num text-emerald-700">
                      {formatBRL(activeEntregador.totalPago)}
                    </strong>
                  </div>
                </div>

                {entries.length > 0 ? (
                  <div className="divide-y divide-[#FFE5D4] border border-[#FFD6BA] rounded-2xl overflow-hidden">
                    {entries.slice(0, 35).map((item) => (
                      <div
                        key={item.id}
                        className="p-3 bg-white flex items-start justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-extrabold text-neutral-900">{item.titulo}</p>
                          <p className="text-[11px] text-neutral-500 mt-0.5">{item.detalhe}</p>
                          <p className="text-[10px] text-neutral-400 font-mono-num mt-0.5">
                            {formatDateTime(item.dataHora)}
                          </p>
                        </div>
                        <strong
                          className={`font-mono-num shrink-0 ${
                            item.deltaCents >= 0 ? 'text-emerald-700' : 'text-neutral-900'
                          }`}
                        >
                          {item.deltaCents >= 0 ? '+ ' : '− '}
                          {formatBRL(fromCents(Math.abs(item.deltaCents)))}
                        </strong>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-neutral-500 text-center py-6">
                    Nenhuma movimentação registrada ainda.
                  </p>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Modal discreto: Relatar erro */}
      {bugReportOpen && activeEntregador && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
          onClick={() => setBugReportOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white border border-[#FFBE8C] rounded-3xl shadow-2xl overflow-hidden apk-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#FF7518] to-[#E55600] px-4 py-3 text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Bug className="w-4 h-4 shrink-0" />
                <h3 className="text-sm font-extrabold truncate">Relatar erro</h3>
              </div>
              <button
                type="button"
                aria-label="Fechar"
                onClick={() => setBugReportOpen(false)}
                className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSubmitBugReport} className="p-4 space-y-3">
              <p className="text-xs text-neutral-600">
                Encontrou algum problema no app? Escreva abaixo para nossa equipe corrigir rápido.
              </p>
              <textarea
                rows={3}
                value={bugReportText}
                onChange={(e) => setBugReportText(e.target.value)}
                placeholder="Ex: tela travou ao aceitar pedido, som não tocou..."
                className="w-full rounded-xl border border-[#FFC496] bg-[#FFFBF8] px-3 py-2.5 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#FF6A00] resize-none"
                required
              />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setBugReportOpen(false)}
                  className="h-10 px-3.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={bugReportBusy || bugReportText.trim().length < 4}
                  className="flex-1 h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55600] text-white text-xs font-extrabold disabled:opacity-45 cursor-pointer"
                >
                  {bugReportBusy ? 'Enviando...' : 'Enviar relato'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {driverStoreModalOpen && isSafeExternalUrl(platformRules.lojaEntregadorUrl) && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
          onClick={() => setDriverStoreModalOpen(false)}
        >
          <div
            className="w-full max-w-3xl h-[82vh] bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#FFD6BA] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 bg-[#FF6A00] text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span className="text-sm font-extrabold truncate">
                  Loja do Entregador BTM Food
                </span>
              </div>
              <button
                type="button"
                aria-label="Fechar"
                onClick={() => setDriverStoreModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
            <iframe
              src={platformRules.lojaEntregadorUrl}
              title="Loja do Entregador BTM Food"
              className="w-full flex-1 border-0 bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms"
            />
          </div>
        </div>
      )}

      {/* Modal Meu Perfil / Meu Endereço (aberto pelo menu 3 pontinhos) */}
      {profileModalOpen && activeEntregador && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
          onClick={() => setProfileModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white border border-[#FFD6BA] rounded-3xl shadow-2xl overflow-hidden apk-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#FF6A00] px-4 sm:px-5 py-3.5 text-white flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  {profileModalSection === 'ENDERECO' ? (
                    <MapPin className="w-5 h-5" />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-extrabold leading-tight truncate">
                    {profileModalSection === 'ENDERECO' ? 'Meu Endereço' : 'Meu Perfil'}
                  </h3>
                  <p className="text-[11px] text-white/90 truncate">
                    {activeEntregador.nome} · Nível {activeEntregador.nivel ?? 1}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Fechar Meu Perfil"
                onClick={() => setProfileModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-3.5 apk-modal-scroll">
              {/* Dados principais */}
              <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#FF6A00]">
                    Dados do Entregador
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black tracking-wide ${
                      effectiveDriverStatus === 'ONLINE' ||
                      effectiveDriverStatus === 'EM_ROTA'
                        ? 'bg-emerald-100 text-emerald-700'
                        : effectiveDriverStatus === 'RESERVA'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-neutral-200 text-neutral-700'
                    }`}
                  >
                    {effectiveDriverStatus === 'EM_ROTA'
                      ? 'EM ROTA'
                      : effectiveDriverStatus}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 text-xs">
                  <div className="flex items-center justify-between gap-2 py-1 border-b border-[#FFE5D4]">
                    <span className="text-neutral-500 font-semibold">Nome</span>
                    <strong className="text-neutral-900 text-right truncate">
                      {activeEntregador.nome}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-1 border-b border-[#FFE5D4]">
                    <span className="text-neutral-500 font-semibold">Telefone</span>
                    <strong className="text-neutral-900 font-mono-num text-right">
                      {activeEntregador.telefone || 'Não informado'}
                    </strong>
                  </div>
                  <div className="py-1 border-b border-[#FFE5D4] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-neutral-500 font-semibold">E-mail</span>
                      <strong className="text-neutral-900 text-right truncate">
                        {activeEntregador.email || 'Não informado'}
                      </strong>
                    </div>
                    {isProtectedAdminEmail && (
                      <p className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1 flex items-center gap-1">
                        <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                        {ADMIN_EMAIL_LOCKED_MSG}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 py-1 border-b border-[#FFE5D4]">
                    <span className="text-neutral-500 font-semibold">CPF</span>
                    <strong className="text-neutral-900 font-mono-num text-right">
                      {activeEntregador.cpf ? maskCpf(activeEntregador.cpf) : 'Não informado'}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-1">
                    <span className="text-neutral-500 font-semibold">Chave PIX</span>
                    <strong className="text-[#FF6A00] font-mono-num text-right truncate">
                      {activeEntregador.pix || 'Não informada'}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Endereço e Região */}
              <div
                className={`rounded-2xl p-3.5 space-y-2 border ${
                  profileModalSection === 'ENDERECO'
                    ? 'bg-[#FFF0E6] border-[#FF6A00]'
                    : 'bg-white border-[#FFD6BA]'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-[#FF6A00]">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>Endereço cadastrado</span>
                </div>
                <p className="text-xs font-bold text-neutral-900 leading-relaxed">
                  {activeEntregador.endereco || 'Endereço não informado no cadastro.'}
                </p>
                {(activeEntregador.cidade || activeEntregador.estado) && (
                  <p className="text-[11px] font-semibold text-neutral-600">
                    {[activeEntregador.cidade, activeEntregador.estado]
                      .filter(Boolean)
                      .join(' - ')}
                  </p>
                )}
              </div>

              {/* Documentos e Veículo */}
              <div className="rounded-2xl bg-white border border-[#FFD6BA] p-3.5 grid grid-cols-2 gap-2.5 text-xs">
                <div>
                  <span className="text-[11px] text-neutral-500 font-semibold block">
                    CNH / RG
                  </span>
                  <strong className="text-neutral-900 font-mono-num">
                    {activeEntregador.cnh || '—'}
                  </strong>
                </div>
                <div>
                  <span className="text-[11px] text-neutral-500 font-semibold block">
                    CRLV
                  </span>
                  <strong className="text-neutral-900 font-mono-num">
                    {activeEntregador.crlv || '—'}
                  </strong>
                </div>
                <div className="col-span-2 pt-2 border-t border-[#FFE5D4] flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] text-neutral-500 font-semibold block">
                      Veículo cadastrado
                    </span>
                    <strong className="text-neutral-900">{activeVehicleLabel}</strong>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileModalOpen(false);
                      setProfileVehicleLockWarning(false);
                      setSecurityPanelOpen(true);
                    }}
                    className="h-8 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-[11px] font-extrabold cursor-pointer"
                  >
                    Meu Veículo
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setProfileModalOpen(false);
                    onOpenSupport(activeEntregador.nome);
                  }}
                  className="flex-1 h-10 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Headphones className="w-3.5 h-3.5" />
                  Suporte
                </button>
                <button
                  type="button"
                  onClick={() => setProfileModalOpen(false)}
                  className="flex-1 h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Pedir para o Admin trocar veículo */}
      {vehicleReqModalOpen && activeEntregador && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
          onClick={() => setVehicleReqModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white border-2 border-[#FF6A00] rounded-3xl shadow-2xl apk-modal-card overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#FF6A00] px-4 py-3.5 flex items-center justify-between gap-2 text-white">
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold">
                  Pedir para trocar veículo
                </h3>
                <p className="text-[11px] text-white/90">
                  A troca só vale depois que o Admin aprovar.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setVehicleReqModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleSubmitVehicleChangeRequest}
              className="p-4 sm:p-5 space-y-4 apk-modal-scroll"
            >
              <div className="rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] px-3 py-2.5 text-xs text-neutral-800">
                Veículo atual travado:{' '}
                <strong className="text-[#FF6A00]">{activeVehicleLabel}</strong>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-extrabold text-neutral-800">
                  Para qual veículo você quer trocar? *
                </label>
                <select
                  value={vehicleReqTarget}
                  onChange={(e) => {
                    setVehicleReqTarget(e.target.value as DriverVehicleType);
                    setVehicleReqError(null);
                  }}
                  className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                >
                  {DRIVER_VEHICLE_OPTIONS.filter(
                    (opt) => opt.id !== activeVehicleType
                  ).map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-extrabold text-neutral-800">
                  Motivo / Detalhes (opcional)
                </label>
                <textarea
                  rows={2}
                  value={vehicleReqMotivo}
                  onChange={(e) => setVehicleReqMotivo(e.target.value)}
                  placeholder="Ex: Comprei moto nova, troquei de bicicleta para moto..."
                  className="w-full p-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3]/60 text-xs text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                />
              </div>

              <p className="text-[11px] text-neutral-600">
                Enquanto o Admin não aprovar, você continua recebendo somente as corridas de{' '}
                <strong>{activeVehicleLabel}</strong>.
              </p>

              {vehicleReqError && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                  {vehicleReqError}
                </div>
              )}

              <button
                type="submit"
                disabled={vehicleBusy || busy}
                className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-50"
              >
                {vehicleBusy ? 'Enviando pedido...' : 'Enviar pedido ao Admin'}
              </button>
            </form>
          </div>
        </div>
      )}

      {standaloneMapOpen && activeEntregador && !isShowingDeliveryScreen && (
        <EntregadorRunMap
          pedido={activeRun ?? null}
          loja={
            activeRun
              ? data.lojas.find((l) => l.id === activeRun.lojaId)
              : undefined
          }
          batchStops={activeBatchStops}
          entregador={
            liveDriverGps && isValidGeoCoord(liveDriverGps.lat, liveDriverGps.lng)
              ? {
                  ...activeEntregador,
                  lat: liveDriverGps.lat,
                  lng: liveDriverGps.lng,
                }
              : activeEntregador
          }
          isOnline={isOnline}
          driverHeading={liveDriverGps?.heading ?? null}
          driverSpeed={liveDriverGps?.speed ?? null}
          fullscreen={true}
          onFullscreenChange={(open) => {
            if (!open) setStandaloneMapOpen(false);
          }}
          hasOutdatedMapPack={outdatedMapPacks.length > 0}
          downloadedPacksCount={downloadedMapPacks.length}
          onOpenOfflineMaps={() => setOfflineMapsModalOpen(true)}
        />
      )}

      <OfflineDeliveryPinModal
        open={Boolean(pinModalPedido)}
        pedido={pinModalPedido}
        isOnline={isOnline}
        busy={busy}
        onClose={() => setPinModalPedido(null)}
        onConfirmDelivery={async (pin4) => {
          if (!pinModalPedido || !activeEntregador) {
            return { ok: false, error: DELIVERY_PIN_ERROR_MSG };
          }
          const deliveryLat =
            liveDriverGps?.lat ??
            (isValidGeoCoord(activeEntregador.lat, activeEntregador.lng)
              ? activeEntregador.lat
              : null);
          const deliveryLng =
            liveDriverGps?.lng ??
            (isValidGeoCoord(activeEntregador.lat, activeEntregador.lng)
              ? activeEntregador.lng
              : null);
          const ok = await onDeliverOrder(
            pinModalPedido.id,
            activeEntregador.id,
            pin4,
            deliveryLat,
            deliveryLng
          );
          if (!ok) {
            return { ok: false, error: DELIVERY_PIN_ERROR_MSG };
          }
          const isSecondaryStop = Number(pinModalPedido.rotaOrdem ?? 1) > 1;
          const waitFeeCents = isSecondaryStop
            ? 0
            : toCents(pinModalPedido.taxaEsperaLoja) > 0
            ? toCents(pinModalPedido.taxaEsperaLoja)
            : pinModalPedido.chegouLojaEm && pinModalPedido.coletadoLojaEm
            ? calculateStoreWaitFee(
                pinModalPedido.chegouLojaEm,
                pinModalPedido.coletadoLojaEm
              ).feeCents
            : 0;
          const totalCents =
            Math.max(0, toCents(pinModalPedido.valorEntregador)) +
            Math.max(0, waitFeeCents);
          const remainingStopsCount = activeBatchStops.filter(
            (s) => s.pedido.id !== pinModalPedido.id
          ).length;
          const summary: DeliverySuccessSummary = {
            pedidoId: pinModalPedido.id,
            clienteNome: pinModalPedido.clienteNome || 'Cliente',
            valorEntregador: pinModalPedido.valorEntregador,
            taxaEsperaLoja: fromCents(waitFeeCents).toFixed(2),
            totalRecebido: fromCents(totalCents).toFixed(2),
            offlinePending: !isOnline,
            remainingStopsCount,
          };
          speakDriverPersonaDeliveryCompleted(pinModalPedido.id);
          return { ok: true, summary };
        }}
      />

      <GiftDoorPhotoModal
        open={Boolean(giftPhotoPedido)}
        pedido={giftPhotoPedido}
        busy={busy}
        lat={
          liveDriverGps?.lat ??
          (activeEntregador &&
          isValidGeoCoord(activeEntregador.lat, activeEntregador.lng)
            ? activeEntregador.lat
            : null)
        }
        lng={
          liveDriverGps?.lng ??
          (activeEntregador &&
          isValidGeoCoord(activeEntregador.lat, activeEntregador.lng)
            ? activeEntregador.lng
            : null)
        }
        onClose={() => setGiftPhotoPedido(null)}
        onConfirmDelivered={async (proof) => {
          if (!giftPhotoPedido || !activeEntregador) return false;
          const ok = await onDeliverOrder(
            giftPhotoPedido.id,
            activeEntregador.id,
            '',
            proof.lat,
            proof.lng,
            proof
          );
          if (!ok) return false;
          const isSecondaryStop = Number(giftPhotoPedido.rotaOrdem ?? 1) > 1;
          const waitFeeCents = isSecondaryStop
            ? 0
            : toCents(giftPhotoPedido.taxaEsperaLoja) > 0
            ? toCents(giftPhotoPedido.taxaEsperaLoja)
            : giftPhotoPedido.chegouLojaEm && giftPhotoPedido.coletadoLojaEm
            ? calculateStoreWaitFee(
                giftPhotoPedido.chegouLojaEm,
                giftPhotoPedido.coletadoLojaEm
              ).feeCents
            : 0;
          const totalCents =
            Math.max(0, toCents(giftPhotoPedido.valorEntregador)) +
            Math.max(0, waitFeeCents);
          setEntregaConfirmadaInfo({
            pedidoId: giftPhotoPedido.id,
            valor: giftPhotoPedido.valorEntregador,
            taxaEsperaLoja: fromCents(waitFeeCents).toFixed(2),
            totalRecebido: fromCents(totalCents).toFixed(2),
            offlinePending: false,
          });
          speakDriverPersonaDeliveryCompleted(giftPhotoPedido.id);
          setGiftPhotoPedido(null);
          return true;
        }}
      />

      <OfflineRegionMapModal
        open={offlineMapsModalOpen}
        onClose={() => setOfflineMapsModalOpen(false)}
        isOnline={isOnline}
        lojas={data.lojas}
        driverLat={liveDriverGps?.lat ?? activeEntregador?.lat}
        driverLng={liveDriverGps?.lng ?? activeEntregador?.lng}
        onPacksChanged={setDownloadedMapPacks}
      />

      {settingsModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSettingsModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl border border-[#FFD6BA] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#FF6A00] to-[#FF8533] text-white px-5 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <Settings className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-black leading-tight truncate">
                    Configurações
                  </h2>
                  <p className="text-[11px] font-semibold text-white/90 truncate">
                    App do Entregador BTM Food
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSettingsModalOpen(false)}
                aria-label="Fechar configurações"
                className="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-[#FF6A00] shrink-0" />
                  <h3 className="text-sm font-black text-neutral-900">
                    Voz do entregador
                  </h3>
                </div>
                <p className="text-xs font-medium text-neutral-600 leading-relaxed">
                  Escolha a voz usada nos avisos de entrega e na navegação GPS do entregador.
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleSelectDriverVoiceSetting('padrao')}
                    className={`rounded-2xl border-2 px-3.5 py-3 text-left transition-all cursor-pointer ${
                      driverVoiceConfig.driverPersona !== 'lendario'
                        ? 'bg-[#FFF4EC] border-[#FF6A00] shadow-sm'
                        : 'bg-white border-neutral-200 hover:border-[#FFD6BA]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-sm font-black text-neutral-900">
                        Padrão
                      </span>
                      {driverVoiceConfig.driverPersona !== 'lendario' && (
                        <CheckCircle2 className="w-4 h-4 text-[#FF6A00] shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] font-semibold text-neutral-500 mt-1 leading-snug">
                      Voz e alertas padrão do app
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectDriverVoiceSetting('lendario')}
                    className={`rounded-2xl border-2 px-3.5 py-3 text-left transition-all cursor-pointer ${
                      driverVoiceConfig.driverPersona === 'lendario'
                        ? 'bg-[#FFF4EC] border-[#FF6A00] shadow-sm'
                        : 'bg-white border-neutral-200 hover:border-[#FFD6BA]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-sm font-black text-neutral-900">
                        Lendário
                      </span>
                      {driverVoiceConfig.driverPersona === 'lendario' && (
                        <CheckCircle2 className="w-4 h-4 text-[#FF6A00] shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] font-semibold text-neutral-500 mt-1 leading-snug">
                      19 áudios salvos no app · offline
                    </p>
                  </button>
                </div>

                {driverVoiceConfig.driverPersona === 'lendario' && (
                  <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] px-3.5 py-3 text-xs text-neutral-700 leading-relaxed">
                    <p className="font-black text-[#CC5200]">
                      Pacote de voz do Lendário ativo
                    </p>
                    <p className="font-medium mt-0.5">
                      Os 19 áudios ficam guardados dentro do próprio aplicativo para tocar sem atraso e funcionar até sem internet.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={driverVoiceTestBusy}
                  onClick={() => void handleTestDriverVoiceSetting()}
                  className="flex-1 h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-black inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 shrink-0" />
                  {driverVoiceTestBusy ? 'Tocando...' : 'Testar voz'}
                </button>
                <button
                  type="button"
                  onClick={() => setSettingsModalOpen(false)}
                  className="h-11 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold transition-colors cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <EmailVerificationModal
        pending={pendingVerify}
        busy={busy}
        onClose={() => setPendingVerify(null)}
        onVerifyCode={onVerifyEmailCode}
        onResendCode={onResendEmailCode}
      />
      </div>
    </div>
  );
};
