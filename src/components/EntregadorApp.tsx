import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BellRing,
  Camera,
  CheckCircle2,
  Clock,
  CloudRain,
  ExternalLink,
  Headphones,
  KeyRound,
  LocateFixed,
  LocateOff,
  Lock,
  Mail,
  MapPin,
  Navigation,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sun,
  Volume2,
  VolumeX,
  Wallet,
  Wifi,
  WifiOff,
  Wrench,
  X,
} from 'lucide-react';
import {
  ALEGRE_ES_CENTER,
  BTMFOOD_ICON_ENTREGADOR_URL,
  BootstrapData,
  DRIVER_CALL_TIMEOUT_MS,
  DRIVER_VEHICLE_OPTIONS,
  DriverVehicleType,
  Entregador,
  Loja,
  MAX_DISPATCH_RADIUS_KM,
  Pedido,
  formatBRL,
  formatClimaDeclaracaoLabel,
  formatDateTime,
  formatOrderStatusLabel,
  fromCents,
  getDriverVehicleDisplayLabel,
  getProximityDispatchQueue,
  getVehicleMaxKm,
  haversineKm,
  isSafeExternalUrl,
  isValidCpf,
  isValidEmail,
  maskCpf,
  normalizeDriverVehicleType,
  parseDispatchTimeoutRules,
  parseDriverVehicleChangeRequests,
  parseGfoodPlatformRules,
  stripDocumentDigits,
  toCents,
} from '../types/btm.ts';
import { summarizeRegionalWeather } from '../lib/weather.ts';
import {
  playDriverAlertTest,
  playDriverNewRideAlert,
  preloadDriverAlertAudio,
  stopDriverAlert,
  unlockDriverAudio,
} from '../lib/driverAlertAudio.ts';
import {
  EmailVerificationModal,
  PendingEmailVerification,
} from './EmailVerificationModal.tsx';
import { OrderChatBox } from './OrderChatBox.tsx';
import { EntregadorRunMap } from './EntregadorRunMap.tsx';
import { WeatherResponsibilityWarningBox } from './WeatherAccountabilityBanner.tsx';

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
  onDecline: () => void;
}

const SwipeDecisionSlider: React.FC<SwipeDecisionSliderProps> = ({
  disabled,
  onAccept,
  onDecline,
}) => {
  return (
    <div className="space-y-3 select-none">
      <SingleSwipeTrack
        disabled={disabled}
        variant="accept"
        label=">>> DESLIZE PARA ACEITAR CORRIDA"
        onComplete={onAccept}
      />
      <SingleSwipeTrack
        disabled={disabled}
        variant="decline"
        label=">>> DESLIZE PARA RECUSAR"
        onComplete={onDecline}
      />
    </div>
  );
};

function buildExternalNavUrls(
  address: string | undefined,
  lat: number | undefined,
  lng: number | undefined
): { gmapsUrl: string; wazeUrl: string } {
  const cleanAddress = (address ?? '').trim();
  const hasValidCoords =
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    (Math.abs(lat) > 0.0001 || Math.abs(lng) > 0.0001);

  const isDefaultCenter =
    hasValidCoords &&
    Math.abs(lat - ALEGRE_ES_CENTER.lat) < 0.0001 &&
    Math.abs(lng - ALEGRE_ES_CENTER.lng) < 0.0001;

  // Usa endereço exato quando disponível e coordenadas forem genéricas;
  // quando há coordenadas reais (inclusive zona rural), manda o pino exato + endereço no Waze.
  if (hasValidCoords && (!isDefaultCenter || !cleanAddress)) {
    const coordStr = `${lat},${lng}`;
    const gmapsDestination = cleanAddress
      ? encodeURIComponent(cleanAddress)
      : coordStr;
    return {
      gmapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${gmapsDestination}&travelmode=driving`,
      wazeUrl: cleanAddress
        ? `https://waze.com/ul?ll=${coordStr}&q=${encodeURIComponent(cleanAddress)}&navigate=yes`
        : `https://waze.com/ul?ll=${coordStr}&navigate=yes`,
    };
  }

  if (cleanAddress) {
    const encoded = encodeURIComponent(cleanAddress);
    return {
      gmapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encoded}&travelmode=driving`,
      wazeUrl: `https://waze.com/ul?q=${encoded}&navigate=yes`,
    };
  }

  const fallback = `${ALEGRE_ES_CENTER.lat},${ALEGRE_ES_CENTER.lng}`;
  return {
    gmapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${fallback}&travelmode=driving`,
    wazeUrl: `https://waze.com/ul?ll=${fallback}&navigate=yes`,
  };
}

interface EntregadorAppProps {
  data: BootstrapData;
  busy: boolean;
  isOnline?: boolean;
  pendingSyncCount?: number;
  verifiedEntregadorId?: number | null;
  simulatingGpsForId: number | null;
  gpsWarningMessage?: string | null;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  menuSignal?: { type: 'PERFIL' | 'PEDIDOS' | 'ENDERECO'; tick: number } | null;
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
  onArrivedAtCustomer?: (pedidoId: number, entregadorId: number) => Promise<void>;
  onInitiateReturn?: (pedidoId: number, entregadorId: number) => Promise<void>;
  onDeliverOrder: (
    pedidoId: number,
    entregadorId: number,
    codigoConfirmacao: string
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
  const [codigoInput, setCodigoInput] = useState('');
  const [codigoErro, setCodigoErro] = useState<string | null>(null);
  const [entregaConfirmadaInfo, setEntregaConfirmadaInfo] = useState<{
    pedidoId: number;
    valor: string;
    offlinePending?: boolean;
  } | null>(null);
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

  // Sistema de Responsabilidade por Tempo / Estrada
  const [onlineWeatherModalOpen, setOnlineWeatherModalOpen] = useState(false);
  const [selectedClimaOnline, setSelectedClimaOnline] = useState<
    '' | 'TEMPO_BOM' | 'MAU_TEMPO'
  >('');
  const [mudReportOpen, setMudReportOpen] = useState(false);
  const [mudReportMensagem, setMudReportMensagem] = useState(
    'Agarrei no barro a caminho do cliente.'
  );
  const [mudReportClienteMentiu, setMudReportClienteMentiu] = useState(false);
  const [mudReportBusy, setMudReportBusy] = useState(false);

  // Painel de veículo do entregador (CPF e Foto são pedidos apenas no cadastro inicial)
  const [securityPanelOpen, setSecurityPanelOpen] = useState(false);

  const platformRules = useMemo(
    () => parseGfoodPlatformRules(data.configuracoes),
    [data.configuracoes]
  );

  const activeEntregador = useMemo(
    () =>
      data.entregadores.find((e) => e.id === lockedDriverId) ??
      data.entregadores[0] ??
      null,
    [data.entregadores, lockedDriverId]
  );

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

  const maxDriverKm = useMemo(
    () =>
      activeEntregador
        ? getVehicleMaxKm(
            activeEntregador.tipoVeiculo || activeEntregador.veiculo,
            platformRules
          )
        : platformRules.veiculoKmMoto,
    [activeEntregador, platformRules]
  );

  const [runMinimizedToHome, setRunMinimizedToHome] = useState(false);
  const [runMapExpandTick, setRunMapExpandTick] = useState(0);
  const [driverStoreModalOpen, setDriverStoreModalOpen] = useState(false);

  const lojaById = useMemo(() => {
    const map: Record<number, Loja> = {};
    for (const l of data.lojas) map[l.id] = l;
    return map;
  }, [data.lojas]);

  const activeRun = useMemo(() => {
    if (!activeEntregador) return null;
    return (
      data.pedidos.find(
        (p) =>
          p.entregadorId === activeEntregador.id && p.status === 'EM_ENTREGA'
      ) ?? null
    );
  }, [data.pedidos, activeEntregador]);

  const activeRunRef = useRef<Pedido | null>(null);
  activeRunRef.current = activeRun;

  useEffect(() => {
    setRunMinimizedToHome(false);
  }, [activeRun?.id]);

  const isShowingDeliveryScreen = Boolean(activeRun) && !runMinimizedToHome;

  useEffect(() => {
    if (!menuSignal) return;
    if (menuSignal.type === 'PERFIL' || menuSignal.type === 'ENDERECO') {
      if (activeRunRef.current) {
        setRunMinimizedToHome(true);
      }
      setSecurityPanelOpen(true);
      window.setTimeout(() => {
        document
          .getElementById('entregador-security-section')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else if (menuSignal.type === 'PEDIDOS') {
      setSecurityPanelOpen(false);
      if (activeRunRef.current) {
        setRunMinimizedToHome(true);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [menuSignal]);

  const regionalWeather = useMemo(() => {
    if (!activeEntregador) {
      return {
        peerMauTempoDrivers: 0,
        peerTempoBomDrivers: 0,
        totalMauTempoDrivers: 0,
        totalTempoBomDrivers: 0,
        totalMauTempoLojas: 0,
        totalTempoBomLojas: 0,
        allOtherDriversMarkedBadWeather: false,
      };
    }
    return summarizeRegionalWeather({
      entregadores: data.entregadores,
      lojas: data.lojas,
      region: {
        cidade: activeEntregador.cidade,
        lat: activeEntregador.lat,
        lng: activeEntregador.lng,
      },
      excludeEntregadorId: activeEntregador.id,
    });
  }, [data.entregadores, data.lojas, activeEntregador]);

  const openOnlineWeatherModal = () => {
    setSelectedClimaOnline('');
    setOnlineWeatherModalOpen(true);
  };

  const handleConfirmOnlineWithWeather = async () => {
    if (!activeEntregador || !selectedClimaOnline) return;
    if (
      selectedClimaOnline === 'TEMPO_BOM' &&
      regionalWeather.allOtherDriversMarkedBadWeather
    ) {
      onNotify?.(
        'err',
        'Todos os outros entregadores da sua região marcaram Mau tempo. Não é permitido marcar Tempo bom sozinho.'
      );
      return;
    }
    const chosen = selectedClimaOnline;
    setOnlineWeatherModalOpen(false);
    setSelectedClimaOnline('');
    // Pré-carrega e desbloqueia o MP3 local na memória assim que o entregador fica ONLINE
    void preloadDriverAlertAudio();
    unlockDriverAudio();
    await onToggleGps(activeEntregador.id, true, chosen);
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
    setCodigoInput('');
    setCodigoErro(null);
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
      'CARRO';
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

  const handleArrivedAtStore = async () => {
    if (!activeRun || !activeEntregador || arrivingStoreBusy) return;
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
          lat: activeEntregador.lat,
          lng: activeEntregador.lng,
        }),
      });
      setArrivedStoreInfo(res);
      onNotify?.(
        'ok',
        `Chegada na loja confirmada! Pedido #${res.pedidoId} · Cliente: ${res.clienteNome}`
      );
    } catch (err: unknown) {
      onNotify?.(
        'err',
        err instanceof Error
          ? err.message
          : 'Aproxime-se a até 50m da loja para confirmar chegada.'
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
        `Devolução do Pedido #${activeRun.id} confirmada pela loja (${formatBRL(fromCents(platformRules.taxaDevolucaoPorKmCents))}/km).`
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
          p.entregadorOrigem !== 'PROPRIO'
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
    }> = [];
    const waitingOtherOrFar: Array<{
      pedido: (typeof readyOrders)[0];
      loja?: Loja;
      reason: string;
      queueSummary: string;
    }> = [];

    if (!activeEntregador) {
      return { ringingForMe, waitingOtherOrFar };
    }

    for (const pedido of readyOrders) {
      const loja = lojaById[pedido.lojaId];
      if (!loja) continue;

      // Regra estrita de raio de 12 km: quem estiver fora de 12 km da loja ou do cliente NÃO vê o pedido
      if (
        !activeEntregador.gpsAtivo ||
        activeEntregador.status !== 'ONLINE' ||
        activeEntregador.lat === null ||
        activeEntregador.lng === null
      ) {
        continue;
      }

      const myDistStore = haversineKm(
        loja.lat,
        loja.lng,
        activeEntregador.lat,
        activeEntregador.lng
      );
      if (myDistStore > MAX_DISPATCH_RADIUS_KM) {
        continue;
      }

      const hasValidDestino =
        typeof pedido.destinoLat === 'number' &&
        Number.isFinite(pedido.destinoLat) &&
        typeof pedido.destinoLng === 'number' &&
        Number.isFinite(pedido.destinoLng) &&
        (pedido.destinoLat !== 0 || pedido.destinoLng !== 0);
      if (hasValidDestino) {
        const myDistCustomer = haversineKm(
          pedido.destinoLat,
          pedido.destinoLng,
          activeEntregador.lat,
          activeEntregador.lng
        );
        if (myDistCustomer > MAX_DISPATCH_RADIUS_KM) {
          continue;
        }
      }

      const queue = getProximityDispatchQueue(
        pedido,
        loja,
        data.entregadores,
        platformRules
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
          : `Nenhum entregador ONLINE no raio de ${MAX_DISPATCH_RADIUS_KM} km`;

      if (first && first.entregador.id === activeEntregador.id) {
        ringingForMe.push({
          pedido,
          loja,
          distanciaKm: first.distanciaKm,
          queueLength: queue.length,
        });
      } else {
        let reason = `Aguardando fila no raio de ${MAX_DISPATCH_RADIUS_KM} km.`;
        if (
          activeEntregador.id &&
          Array.isArray(pedido.recusadoPorIds) &&
          pedido.recusadoPorIds.includes(activeEntregador.id)
        ) {
          reason =
            'Tempo esgotado ou recusado — pedido repassado para o próximo entregador mais próximo.';
        } else if (first) {
          reason = `Tocando primeiro para ${first.entregador.nome} (${first.distanciaKm.toFixed(2)} km — mais próximo da loja).`;
        }
        waitingOtherOrFar.push({ pedido, loja, reason, queueSummary });
      }
    }

    return { ringingForMe, waitingOtherOrFar };
  }, [data.pedidos, data.entregadores, lojaById, activeEntregador, platformRules]);

  const dispatchTimeouts = useMemo(
    () => parseDispatchTimeoutRules(data.configuracoes),
    [data.configuracoes]
  );

  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const needsLiveTicker =
    dispatchOverview.ringingForMe.length > 0 ||
    Boolean(activeRun && (!activeRun.coletadoLojaEm || activeRun.chegouClienteEm));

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
    for (const { pedido, queueLength } of dispatchOverview.ringingForMe) {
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

  const pickupTimeoutRefreshRef = useRef<Set<number>>(new Set());
  useEffect(() => {
    if (!activeRun || activeRun.coletadoLojaEm || !isOnline) return;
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

  const [soundAlertEnabled, setSoundAlertEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const saved = window.localStorage.getItem('btmfood_driver_sound_enabled');
      if (saved === 'false') return false;
      return true;
    } catch {
      return true;
    }
  });
  const [testingAlertSound, setTestingAlertSound] = useState(false);

  const handleSetSoundAlertEnabled = (enabled: boolean) => {
    setSoundAlertEnabled(enabled);
    if (!enabled) {
      stopDriverAlert();
      setTestingAlertSound(false);
    } else {
      unlockDriverAudio();
      if (
        typeof window !== 'undefined' &&
        'Notification' in window &&
        Notification.permission === 'default'
      ) {
        void Notification.requestPermission().catch(() => {});
      }
    }
    try {
      window.localStorage.setItem(
        'btmfood_driver_sound_enabled',
        enabled ? 'true' : 'false'
      );
    } catch {
      // Ignora erro de armazenamento local
    }
  };

  const handleTestDriverSound = async () => {
    if (testingAlertSound) {
      stopDriverAlert();
      setTestingAlertSound(false);
      return;
    }
    setTestingAlertSound(true);
    try {
      await playDriverAlertTest();
    } finally {
      setTestingAlertSound(false);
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
    };
  }, []);

  // Pré-carrega o som na memória e solicita permissão de notificação assim que o entregador fica ONLINE
  useEffect(() => {
    if (activeEntregador?.gpsAtivo || activeEntregador?.status === 'ONLINE') {
      void preloadDriverAlertAudio();
    }
    if (
      activeEntregador?.gpsAtivo &&
      soundAlertEnabled &&
      typeof window !== 'undefined' &&
      'Notification' in window &&
      Notification.permission === 'default'
    ) {
      void Notification.requestPermission().catch(() => {});
    }
  }, [activeEntregador?.gpsAtivo, activeEntregador?.status, soundAlertEnabled]);

  const prevRingingKeyRef = useRef<string>('');
  useEffect(() => {
    const key = dispatchOverview.ringingForMe
      .map((r) => `${r.pedido.id}:${r.pedido.chamadaIniciadaEm ?? ''}`)
      .join(',');

    if (!key || !soundAlertEnabled) {
      stopDriverAlert();
      prevRingingKeyRef.current = key;
      return;
    }

    if (key !== prevRingingKeyRef.current) {
      const firstRide = dispatchOverview.ringingForMe[0];
      const subtitle = firstRide
        ? `Pedido #${firstRide.pedido.id} · ${firstRide.loja?.nome ?? 'Coleta disponível'}`
        : undefined;
      void playDriverNewRideAlert(subtitle);
    }
    prevRingingKeyRef.current = key;
  }, [dispatchOverview.ringingForMe, soundAlertEnabled]);

  const deliveredByMe = useMemo(() => {
    if (!activeEntregador) return [];
    return data.pedidos.filter(
      (p) =>
        p.entregadorId === activeEntregador.id &&
        (p.status === 'ENTREGUE' ||
          p.status === 'DEVOLVIDO' ||
          p.status === 'NAO_DEVOLVIDO')
    );
  }, [data.pedidos, activeEntregador]);

  const isSimulating =
    activeEntregador !== null && simulatingGpsForId === activeEntregador.id;

  return (
    <div className="pb-4">
      {/* Top Switcher - Laranja #FF6A00 contínuo com o cabeçalho, sem faixa branca */}
      <div className="bg-[#FF6A00] text-white pt-2 pb-6 px-4 sm:px-6 rounded-b-3xl shadow-md shadow-[#FF6A00]/15">
        <div className="max-w-4xl mx-auto space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={BTMFOOD_ICON_ENTREGADOR_URL}
              alt="BTM para Entregador"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover bg-[#FF6A00] border-2 border-white/45 shadow-md shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-white/90">
                BTM para Entregador · Onde você estiver
              </p>
              {activeEntregador ? (
                (() => {
                  const isDriverOnline =
                    activeEntregador.status === 'ONLINE' ||
                    activeEntregador.status === 'EM_ROTA' ||
                    Boolean(activeEntregador.gpsAtivo);
                  const isDriverCooldownPaused = Boolean(
                    activeEntregador.inativoAte &&
                      new Date(activeEntregador.inativoAte).getTime() >
                        Date.now()
                  );
                  const isToggleDisabled =
                    busy ||
                    activeEntregador.status === 'RESERVA' ||
                    (!isDriverOnline && isDriverCooldownPaused);
                  return (
                    <div className="mt-0.5 space-y-1.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <h1 className="text-lg font-bold text-white truncate">
                          {activeEntregador.nome}
                        </h1>
                        <span
                          aria-label={isDriverOnline ? 'Online' : 'Offline'}
                          className={`w-3 h-3 rounded-full shrink-0 ring-2 ${
                            isDriverOnline
                              ? 'bg-emerald-400 ring-white shadow-xs'
                              : 'bg-neutral-300 ring-white/60'
                          }`}
                        />
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={isDriverOnline}
                        aria-label={
                          isDriverOnline
                            ? 'Desligar status do entregador'
                            : 'Ligar status do entregador'
                        }
                        disabled={isToggleDisabled}
                        onClick={() => {
                          if (isDriverOnline) {
                            void onToggleGps(activeEntregador.id, false);
                          } else {
                            openOnlineWeatherModal();
                          }
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-white/95 hover:bg-white pl-1.5 pr-2.5 py-1 shadow-xs transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                      >
                        <span
                          className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                            isDriverOnline
                              ? 'bg-emerald-500'
                              : 'bg-neutral-400'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                              isDriverOnline
                                ? 'translate-x-4.5'
                                : 'translate-x-0.5'
                            }`}
                          />
                        </span>
                        <span
                          className={`text-[11px] font-black tracking-wide ${
                            isDriverOnline
                              ? 'text-emerald-700'
                              : 'text-neutral-600'
                          }`}
                        >
                          {isDriverOnline ? 'ON' : 'OFF'}
                        </span>
                      </button>
                    </div>
                  );
                })()
              ) : (
                <h1 className="text-lg font-bold text-white">
                  Painel do Entregador
                </h1>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() =>
                onOpenSupport(activeEntregador?.nome || 'Entregador BTMFood')
              }
              className="w-full sm:w-auto h-10 px-4 rounded-xl bg-white hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Headphones className="w-4 h-4 shrink-0" />
              Fale com Suporte
            </button>
          </div>
        </div>

        {/* Saldo + Status + Nível & GPS (oculto durante tela focada da entrega) */}
        {mode === 'painel' && activeEntregador && !isShowingDeliveryScreen && (
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-white/20">
            <div className="bg-white rounded-2xl p-4 text-neutral-800">
              <div className="flex items-center justify-between text-xs text-neutral-500 font-semibold">
                <span>Saldo a receber</span>
                <Wallet className="w-4 h-4 text-[#FF6A00]" />
              </div>
              <p className="text-2xl font-bold text-[#FF6A00] font-mono-num mt-1">
                {formatBRL(activeEntregador.saldoReceber)}
              </p>
            </div>

            <div className="bg-[#FFF0E6] rounded-2xl p-4 text-neutral-800">
              <p className="text-xs text-neutral-600 font-semibold">
                Já recebido (Pix)
              </p>
              <p className="text-2xl font-bold text-[#FF6A00] font-mono-num mt-1">
                {formatBRL(activeEntregador.totalPago)}
              </p>
            </div>

            <div className="bg-[#FFF0E6] rounded-2xl p-4 text-neutral-800">
              <p className="text-xs text-neutral-600 font-semibold">
                Status & Localização
              </p>
              <p
                className={`text-lg font-bold mt-1 ${
                  activeEntregador.status === 'ONLINE'
                    ? 'text-emerald-600'
                    : activeEntregador.status === 'EM_ROTA'
                    ? 'text-[#FF6A00]'
                    : activeEntregador.status === 'OFFLINE'
                    ? 'text-neutral-500'
                    : 'text-amber-600'
                }`}
              >
                {activeEntregador.status}
              </p>
              <p className="text-[11px] text-neutral-600 font-medium">
                {activeEntregador.gpsAtivo ? 'GPS Ligado' : 'GPS Desligado'}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-4 text-neutral-800">
              <p className="text-xs text-neutral-500 font-semibold">
                Nível & Desempenho
              </p>
              <p
                className={`text-lg font-extrabold mt-1 ${
                  (activeEntregador.nivel ?? 1) === 1
                    ? 'text-emerald-600'
                    : (activeEntregador.nivel ?? 1) === 2
                    ? 'text-amber-600'
                    : 'text-red-600'
                }`}
              >
                NÍVEL {activeEntregador.nivel ?? 1}
              </p>
              <p className="text-[11px] text-neutral-600 font-medium">
                Recusas: {activeEntregador.recusasSeguidas ?? 0}/3
                {(activeEntregador.nivel ?? 1) > 1
                  ? ` · Aceites: ${activeEntregador.aceitesSeguidos ?? 0}/7`
                  : ''}
              </p>
            </div>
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
                  📦 Entrega em andamento - Pedido #{activeRun.id} - Toque aqui para voltar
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

      {!isOnline ? (
        <div className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-4 flex items-start gap-3">
          <WifiOff className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-950 space-y-0.5">
            <p className="font-extrabold text-[#FF6A00]">
              Sinal fraco / Sem cobertura — Sua entrega continua aberta
            </p>
            <p>
              Você continua vendo pedido, endereço, nome do cliente e mapa normalmente. Pode finalizar a entrega sem sinal — quando a conexão voltar, localização, status e entrega atualizam sozinhos
              {pendingSyncCount > 0 ? ` (${pendingSyncCount} na fila).` : '.'}
            </p>
          </div>
        </div>
      ) : (
        pendingSyncCount > 0 && (
          <div className="bg-emerald-50 border border-emerald-300 rounded-2xl px-4 py-3 flex items-center gap-3 text-xs text-emerald-900 font-bold">
            <Wifi className="w-4 h-4 text-emerald-600 shrink-0 animate-pulse" />
            <span>
              Sinal restabelecido! Atualizando {pendingSyncCount} registro(s) salvo(s) offline...
            </span>
          </div>
        )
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
        new Date(activeEntregador.inativoAte).getTime() > Date.now() && (() => {
          const remMs = Math.max(
            0,
            new Date(activeEntregador.inativoAte).getTime() - Date.now()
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

      {/* Controle Obrigatório de GPS (oculto durante tela focada da entrega) */}
      {mode === 'painel' &&
        activeEntregador &&
        !isShowingDeliveryScreen &&
        activeEntregador.status !== 'RESERVA' && (() => {
          const isCooldownPaused = Boolean(
            activeEntregador.inativoAte &&
              new Date(activeEntregador.inativoAte).getTime() > Date.now()
          );
          return (
            <div
              className={`rounded-3xl p-5 border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
                activeEntregador.gpsAtivo
                  ? 'bg-[#FFF0E6] border-[#FF6A00]/30'
                  : 'bg-[#FFF0E6]/60 border-[#FFD6BA]'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                    activeEntregador.gpsAtivo
                      ? 'bg-[#FF6A00] text-white'
                      : 'bg-white text-[#FF6A00] border border-[#FFD6BA]'
                  }`}
                >
                  {activeEntregador.gpsAtivo ? (
                    <LocateFixed className="w-5 h-5" />
                  ) : (
                    <LocateOff className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#FF6A00]">
                    {activeEntregador.gpsAtivo
                      ? 'Localização GPS Real Ligada — Você está ONLINE'
                      : 'Localização GPS Desligada — Você está OFFLINE'}
                  </h2>
                  <p className="text-xs text-neutral-700 mt-0.5">
                    {activeEntregador.gpsAtivo
                      ? `GPS real atualizando a cada 10 segundos. Você recebe pedidos no raio de ${MAX_DISPATCH_RADIUS_KM} km da loja e do cliente (mais próximo toca primeiro).`
                      : 'Ligue o GPS para ficar ONLINE e receber pedidos'}
                  </p>
                  {gpsWarningMessage && !activeEntregador.gpsAtivo && (
                    <div className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-red-50 border border-red-200 px-3 py-1.5 text-xs font-extrabold text-red-700">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{gpsWarningMessage}</span>
                    </div>
                  )}
                  {activeEntregador.lat !== null && activeEntregador.lng !== null && (
                    <p className="text-[11px] font-mono-num text-[#FF6A00] font-semibold mt-1">
                      Posição atual: {activeEntregador.lat.toFixed(5)},{' '}
                      {activeEntregador.lng.toFixed(5)}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto shrink-0">
                <button
                  type="button"
                  disabled={busy || (!activeEntregador.gpsAtivo && isCooldownPaused)}
                  onClick={() => {
                    if (activeEntregador.gpsAtivo) {
                      void onToggleGps(activeEntregador.id, false);
                    } else {
                      openOnlineWeatherModal();
                    }
                  }}
                  className="w-full sm:w-auto min-h-[44px] py-2 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold text-center leading-tight transition-colors disabled:opacity-45"
                >
                  {isCooldownPaused && !activeEntregador.gpsAtivo
                    ? 'Suspenso / Inativo'
                    : activeEntregador.gpsAtivo
                    ? 'Desligar GPS (Ficar OFFLINE)'
                    : 'Ligar GPS (Ficar ONLINE)'}
                </button>

                {activeEntregador.gpsAtivo && (
                  <button
                    type="button"
                    onClick={() => onToggleSimulatingGps(activeEntregador.id)}
                    className={`w-full sm:w-auto min-h-[44px] py-2 px-4 rounded-xl text-xs font-bold text-center leading-tight border transition-colors ${
                      isSimulating
                        ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                        : 'bg-white text-[#FF6A00] border-[#FF6A00]/40 hover:bg-[#FFF0E6]'
                    }`}
                  >
                    {isSimulating
                      ? 'Movendo na sua região...'
                      : 'Simular Movimento GPS'}
                  </button>
                )}
              </div>
            </div>
          );
        })()}

      {/* Configuração de Som de Aviso (oculto durante tela focada da entrega) */}
      {mode === 'painel' && activeEntregador && !isShowingDeliveryScreen && (
        <div className="bg-white border border-[#FFD6BA] rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                soundAlertEnabled
                  ? 'bg-[#FF6A00] text-white'
                  : 'bg-neutral-100 text-neutral-500'
              }`}
            >
              {soundAlertEnabled ? (
                <Volume2 className="w-5 h-5" />
              ) : (
                <VolumeX className="w-5 h-5" />
              )}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-neutral-900">
                Som de aviso
              </h3>
              <p className="text-xs text-neutral-600 mt-0.5">
                {soundAlertEnabled
                  ? 'Ligado · Toca o toque oficial do entregador no volume máximo com vibração (repete a cada 3s até aceitar ou recusar).'
                  : 'Desligado · Nenhum som será tocado ao chegar corrida.'}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto shrink-0">
            <div className="grid grid-cols-2 rounded-xl bg-[#FFF0E6] p-1 border border-[#FFD6BA]">
              <button
                type="button"
                onClick={() => handleSetSoundAlertEnabled(true)}
                className={`min-h-[38px] px-3.5 rounded-lg text-xs font-extrabold transition-colors ${
                  soundAlertEnabled
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-neutral-700 hover:text-[#FF6A00]'
                }`}
              >
                Ligado
              </button>
              <button
                type="button"
                onClick={() => handleSetSoundAlertEnabled(false)}
                className={`min-h-[38px] px-3.5 rounded-lg text-xs font-extrabold transition-colors ${
                  !soundAlertEnabled
                    ? 'bg-neutral-700 text-white shadow-xs'
                    : 'text-neutral-700 hover:text-neutral-900'
                }`}
              >
                Desligado
              </button>
            </div>

            <button
              type="button"
              onClick={() => void handleTestDriverSound()}
              className="min-h-[44px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.99] text-white text-xs sm:text-sm font-extrabold transition-all shadow-xs"
            >
              {testingAlertSound ? '⏹ PARAR SOM' : '🔊 TESTAR SOM'}
            </button>
          </div>
        </div>
      )}

      {/* Clima Sincronizado da Região (oculto durante tela focada da entrega) */}
      {mode === 'painel' && activeEntregador && !isShowingDeliveryScreen && (
        <div
          className={`rounded-3xl p-4 sm:p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            activeEntregador.climaDeclarado === 'MAU_TEMPO' ||
            regionalWeather.totalMauTempoDrivers > 0
              ? 'bg-red-50 border-red-300'
              : 'bg-emerald-50/70 border-emerald-200'
          }`}
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              {activeEntregador.climaDeclarado === 'MAU_TEMPO' ||
              regionalWeather.totalMauTempoDrivers > 0 ? (
                <CloudRain className="w-4 h-4 text-red-700 shrink-0" />
              ) : (
                <Sun className="w-4 h-4 text-emerald-700 shrink-0" />
              )}
              <span className="text-xs font-extrabold uppercase tracking-wide text-neutral-900">
                Clima Sincronizado na Sua Região{' '}
                {activeEntregador.cidade ? `(${activeEntregador.cidade})` : ''}
              </span>
              {activeEntregador.climaDeclarado && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                    activeEntregador.climaDeclarado === 'MAU_TEMPO'
                      ? 'bg-red-600 text-white'
                      : 'bg-emerald-600 text-white'
                  }`}
                >
                  Sua marcação:{' '}
                  {formatClimaDeclaracaoLabel(activeEntregador.climaDeclarado)}
                </span>
              )}
            </div>

            {activeEntregador.climaDeclarado === 'MAU_TEMPO' ? (
              <p className="text-xs font-extrabold text-red-900">
                Você e mais {regionalWeather.peerMauTempoDrivers} entregadores marcaram Mau tempo na sua região
              </p>
            ) : regionalWeather.peerMauTempoDrivers > 0 ? (
              <p className="text-xs font-bold text-red-800">
                Atenção: {regionalWeather.peerMauTempoDrivers} entregador(es) na sua região marcaram Mau tempo agora.
              </p>
            ) : (
              <p className="text-xs text-neutral-700">
                Sua marcação de clima fica visível para todos os outros entregadores da região, para a loja e para o sistema.
              </p>
            )}

            <p className="text-[11px] text-neutral-600">
              Região agora: <strong>{regionalWeather.totalMauTempoDrivers}</strong> entregador(es) em Mau tempo ·{' '}
              <strong>{regionalWeather.totalTempoBomDrivers}</strong> em Tempo bom · Lojas:{' '}
              <strong>{regionalWeather.totalMauTempoLojas}</strong> Mau tempo /{' '}
              <strong>{regionalWeather.totalTempoBomLojas}</strong> Tempo bom.
            </p>
          </div>

          {activeEntregador.gpsAtivo && (
            <button
              type="button"
              disabled={busy}
              onClick={openOnlineWeatherModal}
              className="w-full sm:w-auto h-9 px-3.5 rounded-xl bg-white border border-neutral-300 hover:border-[#FF6A00] text-xs font-extrabold text-neutral-800 shrink-0"
            >
              Atualizar Clima
            </button>
          )}
        </div>
      )}

      {/* Veículo Travado (oculto durante tela focada da entrega) */}
      {mode === 'painel' && activeEntregador && !isShowingDeliveryScreen && (
        <div className="bg-white border border-[#FFD6BA] rounded-2xl px-4 py-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs sm:text-sm font-bold text-neutral-800 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
              <span>
                Seu veículo:{' '}
                <strong className="text-[#FF6A00]">{activeVehicleLabel}</strong> -
                Raio: <strong className="font-mono-num">até {maxDriverKm} km</strong>
              </span>
            </p>
            <button
              type="button"
              disabled={vehicleBusy || busy}
              onClick={openVehicleChangeRequestModal}
              className="h-8 px-3 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-[11px] font-extrabold transition-colors disabled:opacity-50"
            >
              Pedir para trocar veículo
            </button>
          </div>
          {myPendingVehicleRequest && (
            <p className="text-[11px] font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5">
              Pedido enviado ao Admin: troca para{' '}
              <strong>{myPendingVehicleRequest.veiculoSolicitadoLabel}</strong>{' '}
              aguardando aprovação. Enquanto não for aprovado, você continua recebendo corridas de{' '}
              <strong>{activeVehicleLabel}</strong>.
            </p>
          )}
        </div>
      )}

      {/* Aviso quando perfil do entregador ainda está sincronizando */}
      {!activeEntregador && (
        <div className="bg-white border border-[#FFD6BA] rounded-3xl p-6 text-center space-y-3">
          <img
            src={BTMFOOD_ICON_ENTREGADOR_URL}
            alt="BTM para Entregador"
            className="w-16 h-16 rounded-2xl object-cover bg-[#FF6A00] mx-auto shadow-md border border-[#FFD6BA] btm-splash-logo"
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

            {!activeEntregador.emailVerificado && (
              <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-start gap-2.5 text-xs text-amber-900">
                  <Mail className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-extrabold text-[#FF6A00]">
                      Verifique seu e-mail, enviamos um código de confirmação
                    </p>
                    <p className="mt-0.5">
                      E-mail cadastrado:{' '}
                      <strong>{activeEntregador.email || 'Não informado'}</strong>.
                      Seu cadastro só pode ser ativado após confirmar o e-mail.
                    </p>
                  </div>
                </div>
                {activeEntregador.email && (
                  <button
                    type="button"
                    onClick={() =>
                      setPendingVerify({
                        email: activeEntregador.email,
                        tipo: 'ENTREGADOR',
                        targetId: activeEntregador.id,
                        nome: activeEntregador.nome,
                      })
                    }
                    className="h-9 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold whitespace-nowrap shrink-0"
                  >
                    Confirmar E-mail
                  </button>
                )}
              </div>
            )}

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
                    void onToggleGps(activeEntregador.id, false);
                  } else {
                    openOnlineWeatherModal();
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
            {/* Mensagem de Entrega Confirmada após finalizar corrida */}
            {!isShowingDeliveryScreen && entregaConfirmadaInfo && (
              <div className="bg-emerald-50 border-2 border-emerald-500 text-emerald-900 rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  <div>
                    <p className="text-sm font-bold">Entrega Confirmada</p>
                    <p className="text-xs text-emerald-800">
                      Pedido #{entregaConfirmadaInfo.pedidoId} finalizado (+{' '}
                      {formatBRL(entregaConfirmadaInfo.valor)} no seu saldo).{' '}
                      {entregaConfirmadaInfo.offlinePending
                        ? 'Salvo no celular e será enviado automaticamente assim que o sinal voltar!'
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
              const chegouNoCliente = Boolean(activeRun.chegouClienteEm);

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

              const { gmapsUrl, wazeUrl } = buildExternalNavUrls(
                destinoAddressRaw,
                indoParaLoja ? lojaAtual?.lat : activeRun.destinoLat,
                indoParaLoja ? lojaAtual?.lng : activeRun.destinoLng
              );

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

              return (
                <div className="space-y-4">
                  <div className="bg-white border-2 border-[#FF6A00] rounded-3xl p-5 sm:p-6 space-y-5 shadow-md">
                    {/* 1. DESTINO ÚNICO EM LETRA GRANDE */}
                    <div className="space-y-2">
                      <p className="text-sm sm:text-base font-black uppercase tracking-wider text-[#FF6A00]">
                        VOCÊ ESTÁ INDO PARA:
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-black text-neutral-950 leading-tight break-words">
                        {destinoHeadline}
                      </h2>
                      <p className="text-sm font-bold text-neutral-600">
                        {indoParaLoja
                          ? `Pedido #${activeRun.id}`
                          : `${activeRun.clienteNome} · Pedido #${activeRun.id}`}
                      </p>
                    </div>

                    {/* Mapa em tempo real com rota até a loja e até o cliente */}
                    <EntregadorRunMap
                      pedido={activeRun}
                      loja={lojaAtual}
                      entregador={activeEntregador}
                      isOnline={isOnline}
                      expandSignal={runMapExpandTick}
                    />

                    {/* 2. NAVEGAÇÃO 100% DENTRO DO APP (SEM ABRIR NAVEGADOR EXTERNO) */}
                    <div>
                      <button
                        type="button"
                        onClick={() => setRunMapExpandTick((n) => n + 1)}
                        className="w-full min-h-[60px] px-4 py-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.99] text-white text-base sm:text-lg font-extrabold tracking-wide flex items-center justify-center gap-2 text-center shadow-md border-2 border-[#E55F00] transition-all cursor-pointer"
                      >
                        <Navigation className="w-5 h-5 shrink-0" />
                        VER ROTA EM TELA CHEIA NO APP
                      </button>
                    </div>

                    {/* 3. BOTÃO DE AÇÃO DA ETAPA ATUAL */}
                    {indoParaLoja ? (
                      <button
                        type="button"
                        disabled={busy || arrivingStoreBusy}
                        onClick={async () => {
                          if (onConfirmPickup) {
                            await onConfirmPickup(activeRun.id, activeEntregador.id);
                          } else {
                            await handleArrivedAtStore();
                          }
                        }}
                        className="w-full min-h-[64px] px-5 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-lg font-black uppercase tracking-wide flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-50"
                      >
                        <CheckCircle2 className="w-6 h-6 shrink-0" />
                        {busy || arrivingStoreBusy
                          ? 'CONFIRMANDO...'
                          : 'CHEGUEI NA LOJA'}
                      </button>
                    ) : !chegouNoCliente ? (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => {
                          if (onArrivedAtCustomer) {
                            void onArrivedAtCustomer(
                              activeRun.id,
                              activeEntregador.id
                            );
                          }
                        }}
                        className="w-full min-h-[64px] px-5 py-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.99] text-white text-lg font-black uppercase tracking-wide flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-50"
                      >
                        <MapPin className="w-6 h-6 shrink-0" />
                        {busy ? 'REGISTRANDO...' : 'CHEGUEI NO CLIENTE'}
                      </button>
                    ) : (
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          const trimmed = codigoInput.trim();
                          if (
                            activeRun.codigoEntrega &&
                            (trimmed.length !== 4 ||
                              trimmed !== activeRun.codigoEntrega)
                          ) {
                            setCodigoErro(
                              'Código errado, peça o código de 4 dígitos ao cliente'
                            );
                            return;
                          }
                          setCodigoErro(null);
                          const ok = await onDeliverOrder(
                            activeRun.id,
                            activeEntregador.id,
                            trimmed
                          );
                          if (ok) {
                            setEntregaConfirmadaInfo({
                              pedidoId: activeRun.id,
                              valor: activeRun.valorEntregador,
                              offlinePending: !isOnline,
                            });
                            setCodigoInput('');
                            setCodigoErro(null);
                          } else {
                            setCodigoErro(
                              'Código errado, peça o código de 4 dígitos ao cliente'
                            );
                          }
                        }}
                        className="space-y-3"
                      >
                        {activeRun.codigoEntrega && (
                          <input
                            type="text"
                            inputMode="numeric"
                            maxLength={4}
                            value={codigoInput}
                            onChange={(e) => {
                              setCodigoInput(
                                e.target.value.replace(/\D/g, '').slice(0, 4)
                              );
                              if (codigoErro) setCodigoErro(null);
                            }}
                            placeholder="Código de 4 dígitos do cliente"
                            className="w-full h-14 px-4 rounded-2xl border-2 border-[#FFD6BA] bg-[#FFF8F3] text-center text-xl font-mono-num font-black tracking-[0.25em] text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                          />
                        )}
                        {codigoErro && (
                          <p className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2 text-center">
                            {codigoErro}
                          </p>
                        )}
                        <button
                          type="submit"
                          disabled={busy}
                          className="w-full min-h-[64px] px-5 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-lg font-black uppercase tracking-wide flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-50"
                        >
                          <CheckCircle2 className="w-6 h-6 shrink-0" />
                          {busy ? 'FINALIZANDO...' : 'ENTREGA CONCLUÍDA'}
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Opções secundárias recolhidas (só abre se precisar de Chat ou relatar problema) */}
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setDeliveryToolsOpen((v) => !v)}
                      className="text-xs font-bold text-neutral-500 hover:text-[#FF6A00] underline underline-offset-2 py-1"
                    >
                      {deliveryToolsOpen
                        ? 'Ocultar opções extras'
                        : 'Chat / Relatar problema'}
                    </button>
                  </div>

                  {deliveryToolsOpen && (
                    <div className="space-y-3">
                      <OrderChatBox
                        pedidoId={activeRun.id}
                        mensagens={data.pedidoMensagens ?? []}
                        remetenteTipo="ENTREGADOR"
                        remetenteNome={activeEntregador.nome}
                        onSendMessage={handleSendOrderChatMessage}
                        climaRegistro={activeRun.climaRegistro}
                      />

                      {activeRun.devolucaoStatus === 'AGUARDANDO_DEVOLUCAO' ? (
                        <div className="bg-amber-50 border-2 border-amber-500 rounded-2xl p-4 space-y-3 text-xs text-amber-950">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-extrabold text-amber-900 inline-flex items-center gap-1.5">
                              <RotateCcw className="w-4 h-4 text-amber-700 shrink-0" />
                              Devolução à Loja em Andamento
                            </span>
                            <span className="font-mono-num font-extrabold text-emerald-700 bg-white border border-emerald-300 px-2.5 py-0.5 rounded-lg">
                              Taxa: {formatBRL(fromCents(platformRules.taxaDevolucaoPorKmCents))}/km (Est. {formatBRL(fromCents(returnKmPayoutCents))})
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
                                Devolver à Loja (75% · {formatBRL(fromCents(fee75Cents))})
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
                                    await onRequestVehicleHandoff(
                                      activeRun.id,
                                      activeEntregador.id,
                                      clean
                                    );
                                    setBreakdownOpen(false);
                                    setBreakdownMotivo('');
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
                </div>
              );
            })()}

            {/* Chamada de Corrida por Proximidade (Raio do Veículo, Mais Próximo Primeiro) */}
            {!activeRun && (
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-[#FF6A00]">
                    Chamadas para Você (Raio {maxDriverKm} km ·{' '}
                    {dispatchOverview.ringingForMe.length})
                  </h2>
                  <button
                    type="button"
                    onClick={onRefresh}
                    className="text-xs font-bold text-[#FF6A00] inline-flex items-center gap-1 hover:underline"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Atualizar
                  </button>
                </div>

                {activeEntregador.status === 'OFFLINE' ||
                !activeEntregador.gpsAtivo ? (
                  <div className="bg-[#FFF0E6]/60 border border-[#FFD6BA] rounded-2xl p-6 text-center space-y-2">
                    <LocateOff className="w-6 h-6 text-[#FF6A00] mx-auto" />
                    <p className="text-sm font-bold text-[#FF6A00]">
                      Ligue o GPS para ficar ONLINE e receber pedidos
                    </p>
                    <p className="text-xs text-neutral-600">
                      Ative a permissão de localização GPS acima para entrar no radar de {MAX_DISPATCH_RADIUS_KM} km das lojas e clientes na sua região.
                    </p>
                  </div>
                ) : dispatchOverview.ringingForMe.length === 0 ? (
                  <div className="bg-[#FFF0E6]/60 border border-[#FFD6BA] rounded-2xl p-6 text-center space-y-2">
                    <Clock className="w-6 h-6 text-[#FF6A00] mx-auto" />
                    <p className="text-sm font-semibold text-neutral-700">
                      Nenhuma corrida tocando para você neste instante.
                    </p>
                    <p className="text-xs text-neutral-500">
                      Pedidos novos aparecem apenas no raio de {MAX_DISPATCH_RADIUS_KM} km da loja e do cliente, tocando primeiro para quem está mais perto.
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
                                Pedido #{pedido.id} aguardando você aceitar. Total entrega:{' '}
                                <strong className="text-neutral-900 font-mono-num">
                                  {formatBRL(pedido.taxaEntrega)}
                                </strong>{' '}
                                · Você recebe:{' '}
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
                                <p className="text-[10px] font-mono-num text-neutral-500">
                                  Total {formatBRL(pedido.taxaEntrega)}
                                </p>
                              </div>
                            </div>

                            <div className="bg-[#FFF0E6] rounded-xl p-3 text-xs space-y-1.5">
                              <div className="px-2.5 py-1.5 rounded-lg bg-white border border-[#FF6A00]/30 font-extrabold text-[#FF6A00]">
                                Para pegar o pedido na loja, fale o NÚMERO DO PEDIDO: #{pedido.id}
                              </div>
                              <div className="flex items-start gap-1.5 text-neutral-800">
                                <MapPin className="w-3.5 h-3.5 text-[#FF6A00] shrink-0 mt-0.5" />
                                <span>
                                  <strong>Endereço do cliente:</strong>{' '}
                                  {pedido.enderecoEntrega} ({pedido.clienteNome})
                                </span>
                              </div>
                              <p className="text-neutral-600 pl-5">
                                Pagamento: {pedido.formaPagamento} · Distância:{' '}
                                <strong className="font-mono-num">
                                  {Number(pedido.distanciaKm ?? 0).toFixed(1)} km
                                </strong>
                              </p>
                            </div>

                            <SwipeDecisionSlider
                              disabled={busy || remainingSec <= 0}
                              onAccept={() => {
                                stopDriverAlert();
                                void onAcceptOrder(pedido.id, activeEntregador.id);
                              }}
                              onDecline={() => {
                                stopDriverAlert();
                                void onDeclineOrder(pedido.id, activeEntregador.id);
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
                      Outros pedidos prontos no raio de {MAX_DISPATCH_RADIUS_KM} km (tocando para entregador mais próximo):
                    </p>
                    {dispatchOverview.waitingOtherOrFar.map(
                      ({ pedido, loja, reason, queueSummary }) => (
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
                            <span className="text-neutral-600">{reason}</span>
                          </div>
                          <p className="text-[11px] font-mono-num text-neutral-500">
                            Ordem por proximidade: {queueSummary}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                )}
              </section>
            )}

            {/* Histórico e Extrato de Entregas (oculto durante tela focada da entrega) */}
            {!isShowingDeliveryScreen && (() => {
              const validDelivered = deliveredByMe.filter(
                (p) => p.status !== 'NAO_DEVOLVIDO'
              );
              const totalEntregaCents = validDelivered.reduce(
                (acc, p) => acc + toCents(p.taxaEntrega),
                0
              );
              const totalEntregadorCents = validDelivered.reduce(
                (acc, p) => acc + toCents(p.valorEntregador),
                0
              );
              return (
                <section className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-[#FF6A00]">
                      Extrato e Entregas Concluídas ({deliveredByMe.length})
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="bg-white border border-[#FFD6BA] rounded-2xl p-3">
                      <span className="text-neutral-500 font-semibold block">
                        Valor total das entregas
                      </span>
                      <strong className="text-base font-extrabold font-mono-num text-neutral-900 mt-0.5 block">
                        {formatBRL(fromCents(totalEntregaCents))}
                      </strong>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
                      <span className="text-emerald-800 font-semibold block">
                        Valor que o entregador recebe
                      </span>
                      <strong className="text-base font-extrabold font-mono-num text-emerald-700 mt-0.5 block">
                        {formatBRL(fromCents(totalEntregadorCents))}
                      </strong>
                    </div>
                  </div>

                  <div className="bg-white border border-[#FFD6BA] rounded-2xl divide-y divide-[#FFF0E6]">
                    {deliveredByMe.map((p) => {
                      const totalCents = toCents(p.taxaEntrega);
                      const driverCents = toCents(p.valorEntregador);
                      return (
                        <div
                          key={p.id}
                          className="p-4 flex flex-wrap items-center justify-between gap-2 text-sm hover:bg-[#FFF0E6]/40"
                        >
                          <div>
                            <p className="font-semibold text-neutral-900">
                              Pedido #{p.id} · {lojaById[p.lojaId]?.nome ?? 'Loja'}{' '}
                              {p.status !== 'ENTREGUE' && (
                                <span
                                  className={`ml-1.5 text-[11px] font-bold px-2 py-0.5 rounded-md ${
                                    p.status === 'DEVOLVIDO'
                                      ? 'bg-amber-100 text-amber-800'
                                      : 'bg-red-100 text-red-700'
                                  }`}
                                >
                                  {formatOrderStatusLabel(p.status)}
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-neutral-500">
                              {p.clienteNome} · {formatDateTime(p.updatedAt)}
                            </p>
                            {p.status !== 'NAO_DEVOLVIDO' && (
                              <p className="text-[11px] font-mono-num text-neutral-600 mt-1">
                                Total: <strong className="text-neutral-900">{formatBRL(fromCents(totalCents))}</strong>{' '}
                                · Você recebe: <strong className="text-emerald-700">{formatBRL(fromCents(driverCents))}</strong>
                              </p>
                            )}
                          </div>
                          <div className="text-right">
                            {p.status === 'NAO_DEVOLVIDO' ? (
                              <p className="font-mono-num font-bold text-red-600">
                                - {formatBRL(p.devolucaoValorAjuste ?? 0)}
                              </p>
                            ) : (
                              <p className="font-mono-num font-bold text-emerald-700">
                                + {formatBRL(p.valorEntregador)}
                              </p>
                            )}
                            <p className="text-[11px] text-neutral-500">
                              {p.status === 'DEVOLVIDO'
                                ? '75% pago (devolução)'
                                : p.status === 'NAO_DEVOLVIDO'
                                ? 'Desconto não devolução'
                                : p.pagoEntregador
                                ? 'Pago via Pix'
                                : 'No saldo'}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                    {deliveredByMe.length === 0 && (
                      <div className="p-6 text-center text-xs text-neutral-500">
                        Nenhuma entrega concluída ainda com este entregador.
                      </div>
                    )}
                  </div>
                </section>
              );
            })()}
          </div>
        )}

      {/* Meu Veículo (sem campos de CPF ou Foto dentro do app) */}
      {mode === 'painel' && activeEntregador && !isShowingDeliveryScreen && (
        <section
          id="entregador-security-section"
          className="bg-white border border-[#FFD6BA] rounded-3xl p-5 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-[#FF6A00] flex items-center gap-1.5">
                  <Lock className="w-4 h-4" />
                  Meu Veículo
                </h2>
                <p className="text-xs text-neutral-600">
                  {activeVehicleLabel} · Raio de entrega: até {maxDriverKm} km.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSecurityPanelOpen((o) => !o)}
              className="w-full sm:w-auto min-h-[40px] py-2 px-4 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold text-center"
            >
              {securityPanelOpen ? 'Fechar Detalhes' : 'Ver / Trocar Veículo'}
            </button>
          </div>

          {securityPanelOpen && (
            <div className="border-t border-[#FFF0E6] pt-4 space-y-4">
              <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-extrabold text-neutral-800 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#FF6A00]" />
                    Veículo cadastrado (travado)
                  </label>
                  <button
                    type="button"
                    onClick={openVehicleChangeRequestModal}
                    className="text-[11px] font-extrabold text-[#FF6A00] hover:underline"
                  >
                    Pedir para trocar veículo
                  </button>
                </div>
                <input
                  type="text"
                  readOnly
                  value={`${activeVehicleLabel} - Raio: até ${maxDriverKm} km`}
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
                  className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-neutral-100 text-neutral-700 text-xs font-bold cursor-not-allowed"
                />
                {profileVehicleLockWarning && (
                  <p className="text-xs font-extrabold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                    Veículo travado. Peça para o Admin trocar.
                  </p>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Loja do Entregador (oculta durante tela focada da entrega) */}
      {!isShowingDeliveryScreen && (
      <section className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#FF6A00] text-white flex items-center justify-center shrink-0">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-[#FF6A00]">
              Loja do Entregador BTMFood
            </h3>
            <p className="text-xs text-neutral-600">
              Bags térmicas, jaquetas e equipamentos oficiais para entregadores.
            </p>
          </div>
        </div>
        {isSafeExternalUrl(platformRules.lojaEntregadorUrl) ? (
          <button
            type="button"
            onClick={() => setDriverStoreModalOpen(true)}
            className="w-full sm:w-auto min-h-[40px] py-2 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 text-center cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            Acessar Loja do Entregador
          </button>
        ) : (
          <span className="h-10 px-4 rounded-xl bg-white border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center shrink-0">
            Em breve
          </span>
        )}
      </section>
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

      {/* Modal Obrigatório: Clima na Região ao Ficar ONLINE */}
      {onlineWeatherModalOpen && activeEntregador && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
          onClick={() => setOnlineWeatherModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white border-2 border-[#FF6A00] rounded-3xl shadow-2xl apk-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#FF6A00] px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 text-white shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <CloudRain className="w-5 h-5 shrink-0" />
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold leading-tight">
                    Obrigatório antes de ficar ONLINE
                  </h3>
                  <p className="text-[11px] text-white/90">
                    Informe como está o tempo e a estrada na sua região agora.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOnlineWeatherModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 apk-modal-scroll">
              <WeatherResponsibilityWarningBox />

              {/* Status sincronizado da região */}
              <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3 text-xs space-y-1">
                <p className="font-extrabold text-[#FF6A00]">
                  Situação sincronizada na sua região{' '}
                  {activeEntregador.cidade ? `(${activeEntregador.cidade})` : ''}:
                </p>
                <p className="text-neutral-700">
                  Outros entregadores: <strong>{regionalWeather.peerMauTempoDrivers}</strong> marcaram{' '}
                  <strong className="text-red-700">Mau tempo</strong> ·{' '}
                  <strong>{regionalWeather.peerTempoBomDrivers}</strong> marcaram{' '}
                  <strong className="text-emerald-700">Tempo bom</strong>.
                </p>
                <p className="text-neutral-700">
                  Lojas abertas: <strong>{regionalWeather.totalMauTempoLojas}</strong> Mau tempo ·{' '}
                  <strong>{regionalWeather.totalTempoBomLojas}</strong> Tempo bom.
                </p>
                {regionalWeather.allOtherDriversMarkedBadWeather && (
                  <p className="text-red-800 font-extrabold bg-red-100 border border-red-300 rounded-xl px-2.5 py-2 mt-1.5">
                    Todos os entregadores ativos da sua região marcaram Mau tempo ({regionalWeather.peerMauTempoDrivers}). O sistema bloqueou marcar Tempo bom sozinho para pegar corrida.
                  </p>
                )}
              </div>

              {/* Opções obrigatórias (rádio) */}
              <div className="space-y-2">
                <p className="text-xs font-extrabold text-neutral-900">
                  Como está o tempo agora? (escolha obrigatória)
                </p>

                <label
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border-2 transition-colors ${
                    regionalWeather.allOtherDriversMarkedBadWeather
                      ? 'bg-neutral-100 border-neutral-200 opacity-60 cursor-not-allowed'
                      : selectedClimaOnline === 'TEMPO_BOM'
                      ? 'bg-emerald-50 border-emerald-600 cursor-pointer'
                      : 'bg-white border-neutral-200 hover:border-[#FF6A00] cursor-pointer'
                  }`}
                >
                  <input
                    type="radio"
                    name="entregador-clima-online"
                    disabled={regionalWeather.allOtherDriversMarkedBadWeather}
                    checked={selectedClimaOnline === 'TEMPO_BOM'}
                    onChange={() => setSelectedClimaOnline('TEMPO_BOM')}
                    className="w-4 h-4 accent-emerald-600"
                  />
                  <Sun className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div className="text-xs">
                    <span className="font-extrabold text-neutral-900 block">
                      Tempo bom
                    </span>
                    <span className="text-[11px] text-neutral-600">
                      {regionalWeather.allOtherDriversMarkedBadWeather
                        ? 'Bloqueado: todos os outros entregadores da região marcaram Mau tempo.'
                        : 'Sem chuva forte e estradas transitáveis.'}
                    </span>
                  </div>
                </label>

                <label
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border-2 cursor-pointer transition-colors ${
                    selectedClimaOnline === 'MAU_TEMPO'
                      ? 'bg-red-50 border-red-600'
                      : 'bg-white border-neutral-200 hover:border-red-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="entregador-clima-online"
                    checked={selectedClimaOnline === 'MAU_TEMPO'}
                    onChange={() => setSelectedClimaOnline('MAU_TEMPO')}
                    className="w-4 h-4 accent-red-600"
                  />
                  <CloudRain className="w-5 h-5 text-red-600 shrink-0" />
                  <div className="text-xs">
                    <span className="font-extrabold text-red-900 block">
                      Mau tempo - chuva / barro / estrada ruim
                    </span>
                    <span className="text-[11px] text-red-800">
                      {`Vai sincronizar como: "Você e mais ${regionalWeather.peerMauTempoDrivers} entregadores marcaram Mau tempo na sua região"`}
                    </span>
                  </div>
                </label>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setOnlineWeatherModalOpen(false)}
                  className="h-11 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  disabled={!selectedClimaOnline || busy}
                  onClick={handleConfirmOnlineWithWeather}
                  className="flex-1 h-11 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-45"
                >
                  {activeEntregador.gpsAtivo
                    ? 'Confirmar e Atualizar Clima'
                    : 'Confirmar Clima e Ficar ONLINE'}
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
                <strong className="text-[#FF6A00]">
                  {activeVehicleLabel} (até {maxDriverKm} km)
                </strong>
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
                      {opt.label} (até {getVehicleMaxKm(opt.id, platformRules)} km)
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
