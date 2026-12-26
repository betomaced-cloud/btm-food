import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowLeftRight,
  Banknote,
  BellRing,
  Bike,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ChefHat,
  ChevronDown,
  ChevronRight,
  Clock,
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Droplets,
  Image as ImageIcon,
  KeyRound,
  Link2,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  PackageCheck,
  PauseCircle,
  Pencil,
  Phone,
  PlayCircle,
  Plus,
  PlusCircle,
  QrCode,
  RefreshCw,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  ShoppingBag,
  Store,
  Sun,
  Thermometer,
  Trash2,
  UtensilsCrossed,
  Wallet,
  WifiOff,
  Wind,
  Wrench,
  X,
} from 'lucide-react';
import {
  captureNativePhoto,
  isNativeCameraAvailable,
} from '../lib/native-camera.ts';
import {
  getLojaNotificationPermission,
  requestLojaNotificationPermission,
  stopLojaOrderBellAlert,
  unlockLojaBellAudio,
} from '../lib/lojaOrderBellAudio.ts';
import lojaDeliveryBackdrop from '../assets/images/loja_delivery_backdrop_1797469935563.jpg';
import {
  REAL_WEATHER_REFRESH_MS,
  RealWeatherIconKind,
  RealWeatherSnapshot,
  fetchRealWeatherForLoja,
  readCachedRealWeather,
} from '../lib/real-weather.ts';
import { StoreLogoCropModal } from './StoreLogoCropModal.tsx';
import { MenuCategoryPicker } from './MenuCategoryPicker.tsx';
import { useMobileFullscreenOverlay } from '../lib/use-mobile-fullscreen.ts';
import {
  cleanMenuCategoryName,
  collectStoreMenuCategories,
  groupMenuItemsByCategory,
  normalizeMenuCategoryKey,
  resolveCategoryChoice,
} from '../lib/menu-categories.ts';
import {
  EMPTY_MAINTENANCE_CONFIG,
  type MaintenanceConfig,
  isOrderInProgressStatus,
  resolveMaintenanceForLocation,
} from '../lib/maintenance-regions.ts';
import {
  ADMIN_EMAIL_LOCKED_MSG,
  isProtectedAdminEmailAccount,
  isProtectedAdminEmailSync,
} from '../lib/firestore-adm.ts';
import {
  ALEGRE_ES_CENTER,
  BTMFOOD_ICON_LOJA_URL,
  BootstrapData,
  Cliente,
  AGUA_E_GAS_COMMISSION_PCT,
  DRIVER_CALL_TIMEOUT_MS,
  Entregador,
  EntregadorOrigem,
  LOJA_LOCKED_BY_DRIVER_ERROR,
  LOJA_WAIT_OVER_15_MIN_WARNING,
  Loja,
  MenuCustomizationOption,
  MenuItem,
  Pedido,
  PedidoStatus,
  STORE_CATEGORY_PRESETS,
  calculateStoreWaitFee,
  computePedidoStorePaymentSummary,
  formatBRL,
  formatCentsBRL,
  formatClimaDeclaracaoLabel,
  formatDateTime,
  formatOrderStatusLabel,
  formatWeightKg,
  fromCents,
  getAvailableDriversForStore,
  getLojaFreteProprio,
  getPedidoAdmFinalizacaoInfo,
  isAguaEGasCategory,
  isDeliveryCategory,
  isFarmaciaCategory,
  isPedidoConfirmedPaid,
  isPedidoLockedByAppDriver,
  isSupermercadoCategory,
  normalizeStoreSignupCategory,
  parseAtendimentoSaldoMovs,
  parseCaixaMovimentacoes,
  parseGfoodPlatformRules,
  DEFAULT_LOJA_HORARIOS_SEMANA,
  LOJA_DIAS_SEMANA_LIST,
  LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS,
  LOJA_FORA_HORARIO_CONFIRM_MSG,
  LOJA_INACTIVITY_DEFAULT_MINUTES,
  LOJA_INACTIVITY_MAX_MINUTES,
  LOJA_INACTIVITY_MIN_MINUTES,
  LOJA_INACTIVITY_TIMEOUT_MS,
  LOJA_ORDER_RING_TIMEOUT_MS,
  LOJA_PAUSA_MOTIVO_FORA_HORARIO,
  LOJA_PAUSA_MOTIVO_NAO_ATENDEU,
  LojaHorariosSemana,
  buildLojaInactivityPauseReason,
  clampLojaInactivityMinutes,
  formatLojaCountdownMMSS,
  getLojaDeliverySwitchCooldown,
  getTodayLojaScheduleLabel,
  hasConfiguredLojaSchedule,
  isWithinLojaSchedule,
  sanitizeLojaHorariosSemana,
  sanitizePublicPixKey,
  toCents,
} from '../types/btm.ts';
import { auth } from '../lib/firebase.ts';
import {
  closeLojaNowFirestore,
  resolveLojaDocId,
  syncLojaInactivityDeadlineKeepalive,
} from '../lib/loja-presence.ts';
import { summarizeRegionalWeather } from '../lib/weather.ts';
import { isValidNonZeroCoords } from '../lib/geo-validation.ts';
import {
  EmailVerificationModal,
  PendingEmailVerification,
} from './EmailVerificationModal.tsx';
import { OrderChatBox } from './OrderChatBox.tsx';
import {
  OrderClimaProofCard,
  WeatherResponsibilityWarningBox,
} from './WeatherAccountabilityBanner.tsx';
import { PasswordInput } from './PortalChrome.tsx';
import { CepAddressInput, geocodeBrazilianAddressClient } from './CepAddressFields.tsx';
import { AddressPinMap, PinCoords } from './AddressPinMap.tsx';
import {
  LojaPinModal,
  LojaPinModalMode,
  LojaPinStatusResponse,
} from './LojaPinModal.tsx';

export interface LojaMenuSignal {
  type: 'LOJA_HOME' | 'PERFIL' | 'PEDIDOS' | 'ENDERECO';
  tick: number;
}

interface LojaAppProps {
  data: BootstrapData;
  busy: boolean;
  userEmail?: string;
  maintenanceConfig?: MaintenanceConfig;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  menuSignal?: LojaMenuSignal | null;
  customSessionTargetId?: number | null;
  ownerLojas?: Loja[];
  onSelectLoja?: (lojaId: number) => void;
  onCreateBranchLoja?: (payload: {
    nome: string;
    cidade: string;
    estado: string;
    endereco: string;
    telefone: string;
    categoria: string;
    categoriaOutro?: string;
    imagemUrl?: string;
    chavePix?: string;
    tempoEntrega?: string;
    usaEntregadorProprio?: boolean;
    lat?: number;
    lng?: number;
  }) => Promise<Loja | void>;
  onRefresh: () => Promise<void>;
  onNotify?: (type: 'ok' | 'err', text: string) => void;
  onUpdatePedidoStatus: (
    id: number,
    status: PedidoStatus,
    entregadorOrigem?: EntregadorOrigem
  ) => Promise<void>;
  onChamarEntregador?: (id: number) => Promise<void>;
  onExpirarChamadaEntregador?: (id: number, force?: boolean) => Promise<void>;
  onConfirmPickup?: (id: number) => Promise<void>;
  onResolveOrderReturn?: (
    pedidoId: number,
    resultado: 'DEVOLVIDO' | 'NAO_DEVOLVIDO'
  ) => Promise<void>;
  onDeletePedido: (id: number) => Promise<void>;
  onToggleLoja: (
    id: number,
    ativa: boolean,
    climaDeclarado?: 'TEMPO_BOM' | 'MAU_TEMPO',
    options?: {
      abertaForaDoHorario?: boolean;
      pausaMotivo?: string;
      inatividadeMinutos?: number;
      inatividadeAteMs?: number | null;
    }
  ) => Promise<void>;
  onUpdateLojaConfig?: (
    id: number,
    payload: {
      imagemUrl?: string;
      endereco?: string;
      lat?: number;
      lng?: number;
      categoria?: string;
      categoriaOutro?: string;
      usaEntregadorProprio?: boolean;
      limitePesoKg?: number | null;
      planoMensalista?: boolean;
      valor_inicial?: number;
      valor_por_km?: number;
      taxaEntregaModo?: 'FIXO';
      taxaEntregaValor?: number;
      cardapio?: MenuItem[];
      horariosSemana?: LojaHorariosSemana | null;
      abertaForaDoHorario?: boolean;
    }
  ) => Promise<Loja | void>;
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
  onOpenSupport: (lojaNome: string) => void;
  loadError?: string | null;
  onSignOut?: () => void | Promise<void>;
  onStartStoreSignup?: () => void | Promise<void>;
  onRefreshSession?: () => Promise<void>;
  onTryLinkStore?: (params: {
    phone?: string;
    email?: string;
    lojaNome?: string;
  }) => Promise<
    | { status: 'linked'; lojaId: number; lojaNome: string }
    | { status: 'needs_support'; lojaId: number; lojaNome: string; maskedEmail: string }
    | { status: 'not_found' }
    | { status: 'error'; message: string }
  >;
}

const DriverAvatarCard: React.FC<{ entregador: Entregador }> = ({
  entregador,
}) => (
  <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-2.5 flex items-center gap-3">
    <div className="w-11 h-11 rounded-full border-2 border-[#FF6A00] bg-[#FFF0E6] overflow-hidden flex items-center justify-center shrink-0">
      {isSafeImageSrc(entregador.fotoRosto) ? (
        <img
          src={entregador.fotoRosto}
          alt={entregador.nome}
          className="w-full h-full object-cover"
        />
      ) : (
        <Bike className="w-5 h-5 text-[#FF6A00]" />
      )}
    </div>
    <div className="min-w-0">
      <p className="text-[10px] font-bold text-[#FF6A00] uppercase tracking-wide">
        Entregador designado
      </p>
      <p className="text-xs sm:text-sm font-extrabold text-neutral-900 truncate">
        {entregador.nome}
      </p>
      <p className="text-[11px] text-neutral-500 truncate">
        {entregador.veiculo}
        {entregador.telefone ? ` · ${entregador.telefone}` : ''}
      </p>
    </div>
  </div>
);

function isSafeImageSrc(url: string | undefined): boolean {
  const s = String(url ?? '').trim();
  if (!s) return false;
  return (
    s.startsWith('/') ||
    s.startsWith('https://') ||
    s.startsWith('http://') ||
    s.startsWith('data:image/')
  );
}

function compressImageFileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Não foi possível ler a imagem.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Formato de imagem inválido.'));
      img.onload = () => {
        const maxSide = 480;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height, 1));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Erro ao processar imagem.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

export const LojaApp: React.FC<LojaAppProps> = ({
  data,
  busy,
  userEmail,
  maintenanceConfig = EMPTY_MAINTENANCE_CONFIG,
  apiFetch,
  menuSignal,
  customSessionTargetId,
  ownerLojas,
  onSelectLoja,
  onCreateBranchLoja,
  onRefresh,
  onNotify,
  onUpdatePedidoStatus,
  onChamarEntregador,
  onExpirarChamadaEntregador,
  onConfirmPickup,
  onResolveOrderReturn,
  onDeletePedido,
  onToggleLoja,
  onUpdateLojaConfig,
  onVerifyEmailCode,
  onResendEmailCode,
  onOpenSupport,
  loadError,
  onSignOut,
  onStartStoreSignup,
  onRefreshSession,
  onTryLinkStore,
}) => {
  const emailMatchedLoja = useMemo(() => {
    const norm = String(userEmail ?? '').trim().toLowerCase();
    if (!norm) return null;
    return (
      data.lojas.find((l) => (l.email || '').trim().toLowerCase() === norm) ??
      null
    );
  }, [data.lojas, userEmail]);

  const loja = useMemo(() => {
    if (customSessionTargetId) {
      const byTarget = data.lojas.find((l) => l.id === customSessionTargetId);
      if (byTarget) return byTarget;
    }
    return emailMatchedLoja ?? ownerLojas?.[0] ?? null;
  }, [data.lojas, customSessionTargetId, emailMatchedLoja, ownerLojas]);

  const myOwnerLojas = useMemo(() => {
    if (ownerLojas && ownerLojas.length > 0) return ownerLojas;
    return loja ? [loja] : [];
  }, [ownerLojas, loja]);

  const [isProtectedAdminEmailAsync, setIsProtectedAdminEmailAsync] = useState(false);
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [linkPhone, setLinkPhone] = useState('');
  const [linkEmail, setLinkEmail] = useState(() =>
    String(userEmail || '').trim().toLowerCase()
  );
  const [linkLojaNome, setLinkLojaNome] = useState('');
  const [linkBusy, setLinkBusy] = useState(false);
  const [linkFeedback, setLinkFeedback] = useState<{
    type: 'ok' | 'warn' | 'err';
    text: string;
  } | null>(null);
  const [retryingLoad, setRetryingLoad] = useState(false);

  const isProtectedAdminEmail = useMemo(() => {
    const candidateEmail = (loja?.email || userEmail || auth.currentUser?.email || '')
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
    loja?.email,
    userEmail,
    data.colaboradores,
    data.socios,
  ]);

  useEffect(() => {
    let active = true;
    const candidateEmail = (loja?.email || userEmail || auth.currentUser?.email || '')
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
  }, [loja?.email, userEmail]);

  type LojaSectionKey =
    | 'home'
    | 'pedidos'
    | 'horario'
    | 'cardapio'
    | 'entrega'
    | 'taxas'
    | 'clima'
    | 'perfil'
    | 'minhas_lojas';

  const [activeSection, setActiveSection] = useState<LojaSectionKey>('home');
  const [pedidosViewTab, setPedidosViewTab] = useState<'ativos' | 'historico'>(
    'ativos'
  );

  const navigateToSection = useCallback((next: LojaSectionKey) => {
    setActiveSection(next);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // PIN de 4 dígitos por loja para proteger funções (exceto Pedidos)
  const [hasStorePanelPin, setHasStorePanelPin] = useState<boolean>(
    Boolean(loja?.hasLojaPin)
  );
  const [storePanelPinLockedUntil, setStorePanelPinLockedUntil] = useState<
    string | null
  >(null);
  const [pinGateModal, setPinGateModal] = useState<{
    mode: LojaPinModalMode;
    targetSection?: LojaSectionKey;
    targetLabel?: string;
    afterUnlock?: () => void;
  } | null>(null);
  const [lastRetiradaReceipt, setLastRetiradaReceipt] = useState<{
    pedidoId: number;
    clienteNome: string;
    paymentMethodLabel: string;
    cashDueCents: number;
    valorLojaCents: number;
    feeDeductedFromSaldoCents: number;
    creditToSaldoCents: number;
    taxaLojaCents: number;
  } | null>(null);

  const loadStorePanelPinStatus = useCallback(
    async (targetLojaId: number): Promise<LojaPinStatusResponse> => {
      try {
        const res = await apiFetch<LojaPinStatusResponse>(
          `/api/lojas/${targetLojaId}/pin-status`
        );
        setHasStorePanelPin(Boolean(res.hasPin));
        setStorePanelPinLockedUntil(res.locked ? res.lockedUntil ?? null : null);
        return res;
      } catch {
        const fallbackHasPin = Boolean(loja?.hasLojaPin);
        setHasStorePanelPin(fallbackHasPin);
        return { hasPin: fallbackHasPin, locked: false, lockedUntil: null };
      }
    },
    [apiFetch, loja?.hasLojaPin]
  );

  useEffect(() => {
    if (!loja?.id) return;
    setHasStorePanelPin(Boolean(loja.hasLojaPin));
    setStorePanelPinLockedUntil(null);
    void loadStorePanelPinStatus(loja.id);
  }, [loja?.id, loja?.hasLojaPin, loadStorePanelPinStatus]);

  const SECTION_PIN_LABELS: Partial<Record<LojaSectionKey, string>> = {
    cardapio: 'Cardápio',
    entrega: 'Entrega e Frete',
    horario: 'Horário da Loja',
    perfil: 'Perfil da Loja',
    minhas_lojas: 'Minhas Lojas',
    taxas: 'Financeiro',
  };

  const requestProtectedSection = useCallback(
    async (next: LojaSectionKey, afterUnlock?: () => void) => {
      // Pedidos, Clima Sincronizado e Home nunca pedem PIN
      if (
        next === 'home' ||
        next === 'pedidos' ||
        next === 'clima' ||
        !loja?.id
      ) {
        navigateToSection(next);
        afterUnlock?.();
        return;
      }
      const status = await loadStorePanelPinStatus(loja.id);
      setPinGateModal({
        mode: status.hasPin ? 'verify' : 'create',
        targetSection: next,
        targetLabel: SECTION_PIN_LABELS[next] || 'Função protegida',
        afterUnlock,
      });
    },
    [loadStorePanelPinStatus, loja?.id, navigateToSection]
  );

  const handleOpenChangeStorePinModal = useCallback(async () => {
    if (!loja?.id) return;
    const status = await loadStorePanelPinStatus(loja.id);
    setPinGateModal({
      mode: status.hasPin ? 'change' : 'create',
      targetLabel: 'Perfil da Loja',
    });
  }, [loadStorePanelPinStatus, loja?.id]);

  const lastProcessedMenuTickRef = useRef<number | null>(null);
  const storeAddressSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuSignal) return;
    if (lastProcessedMenuTickRef.current === menuSignal.tick) return;
    lastProcessedMenuTickRef.current = menuSignal.tick;
    if (menuSignal.type === 'LOJA_HOME') {
      navigateToSection('home');
    } else if (menuSignal.type === 'PEDIDOS') {
      navigateToSection('pedidos');
    } else if (menuSignal.type === 'PERFIL' || menuSignal.type === 'ENDERECO') {
      void requestProtectedSection('perfil', () => {
        if (menuSignal.type === 'ENDERECO') {
          window.setTimeout(() => {
            storeAddressSectionRef.current?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }, 120);
        }
      });
    }
  }, [menuSignal?.type, menuSignal?.tick, navigateToSection, requestProtectedSection]);

  const platformRules = useMemo(
    () => parseGfoodPlatformRules(data.configuracoes),
    [data.configuracoes]
  );

  const [openStoreWeatherModal, setOpenStoreWeatherModal] = useState(false);
  const [outOfHoursConfirmModal, setOutOfHoursConfirmModal] = useState(false);
  const [pendingDeliverySwitchOwnDriver, setPendingDeliverySwitchOwnDriver] =
    useState<boolean | null>(null);
  const [horariosDraft, setHorariosDraft] = useState<LojaHorariosSemana>(() => ({
    ...DEFAULT_LOJA_HORARIOS_SEMANA,
  }));
  const [horariosSaving, setHorariosSaving] = useState(false);
  const [localPauseReason, setLocalPauseReason] = useState<string | null>(null);
  const [inactivityDurationMin, setInactivityDurationMin] = useState<number>(
    LOJA_INACTIVITY_DEFAULT_MINUTES
  );
  const [inactivityRemainingMs, setInactivityRemainingMs] = useState<number>(
    LOJA_INACTIVITY_TIMEOUT_MS
  );
  const [inactivityTimerPaused, setInactivityTimerPaused] = useState(false);
  const [logoCropModal, setLogoCropModal] = useState<{
    src: string;
    target: 'main' | 'branch';
  } | null>(null);
  const [orderRingMinRemainingMs, setOrderRingMinRemainingMs] = useState<
    number | null
  >(null);
  const [scheduleClockNowMs, setScheduleClockNowMs] = useState<number>(() =>
    Date.now()
  );
  const inactivityDurationMinRef = useRef<number>(
    LOJA_INACTIVITY_DEFAULT_MINUTES
  );
  const inactivityDeadlineMsRef = useRef<number>(
    Date.now() + LOJA_INACTIVITY_TIMEOUT_MS
  );
  const inactivityTimerPausedRef = useRef<boolean>(false);
  const inactivityPausedRemainingRef = useRef<number>(LOJA_INACTIVITY_TIMEOUT_MS);
  const lastRemoteInactivitySyncRef = useRef<{
    syncedAtMs: number;
    deadlineMs: number;
  }>({ syncedAtMs: 0, deadlineMs: 0 });
  const inactivityAdjustDebounceRef = useRef<number | null>(null);
  const storeOpenedLocalMsRef = useRef<number>(0);
  const localOverrideOpenUntilRef = useRef<number>(0);
  const autoPauseInFlightRef = useRef<boolean>(false);
  const prevAtivaRef = useRef<boolean>(false);
  const ringWatchStartByOrderRef = useRef<Map<number, number>>(new Map());
  const [selectedStoreClima, setSelectedStoreClima] = useState<
    '' | 'TEMPO_BOM' | 'MAU_TEMPO'
  >('');
  const [unlockClientModal, setUnlockClientModal] = useState<{
    clienteId: number;
    clienteNome: string;
    pedidoId?: number;
  } | null>(null);
  const [unlockProvaInput, setUnlockProvaInput] = useState('');
  const [unlockBusy, setUnlockBusy] = useState(false);
  const weatherOverlayRef = useMobileFullscreenOverlay<HTMLDivElement>(
    openStoreWeatherModal,
    () => setOpenStoreWeatherModal(false)
  );
  const unlockClientOverlayRef = useMobileFullscreenOverlay<HTMLDivElement>(
    Boolean(unlockClientModal),
    () => {
      if (!unlockBusy) setUnlockClientModal(null);
    }
  );
  const [pendingVerify, setPendingVerify] =
    useState<PendingEmailVerification | null>(null);
  const [returnCodeBusyId, setReturnCodeBusyId] = useState<number | null>(null);
  const [notifPerm, setNotifPerm] = useState<
    'granted' | 'denied' | 'default' | 'unsupported'
  >(() => getLojaNotificationPermission());

  const [addBranchOpen, setAddBranchOpen] = useState(false);
  const [branchSaving, setBranchSaving] = useState(false);
  const [branchGeoBusy, setBranchGeoBusy] = useState(false);
  const [branchLogoBusy, setBranchLogoBusy] = useState(false);
  const [branchError, setBranchError] = useState<string | null>(null);
  const [branchGeoHint, setBranchGeoHint] = useState<string | null>(null);
  const [branchPinCoords, setBranchPinCoords] = useState<PinCoords>({
    lat: ALEGRE_ES_CENTER.lat,
    lng: ALEGRE_ES_CENTER.lng,
  });
  const [branchPinConfirmed, setBranchPinConfirmed] = useState(false);
  const [branchPinSource, setBranchPinSource] = useState<
    'gps' | 'cep' | 'address' | 'pin' | null
  >(null);
  const [branchForm, setBranchForm] = useState({
    nome: '',
    cidade: '',
    estado: 'ES',
    endereco: '',
    telefone: '',
    categoria: 'Delivery',
    categoriaOutro: '',
    tempoEntrega: '30-45 min',
    chavePix: '',
    imagemUrl: '',
    usaEntregadorProprio: false,
  });

  const handleOpenAddBranchForm = () => {
    setBranchError(null);
    setBranchGeoHint(null);
    setAddBranchOpen((prev) => {
      const next = !prev;
      if (next) {
        const baseLat =
          loja && isValidNonZeroCoords(loja.lat, loja.lng)
            ? loja.lat
            : ALEGRE_ES_CENTER.lat;
        const baseLng =
          loja && isValidNonZeroCoords(loja.lat, loja.lng)
            ? loja.lng
            : ALEGRE_ES_CENTER.lng;
        setBranchPinCoords({ lat: baseLat, lng: baseLng });
        setBranchPinConfirmed(false);
        setBranchPinSource(null);
        setBranchForm((f) => ({
          ...f,
          chavePix: f.chavePix || loja?.chavePix || '',
          telefone: f.telefone || loja?.telefone || '',
        }));
      }
      return next;
    });
  };

  const handleBranchLogoUpload = async (file: File | null | undefined) => {
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/jpg', 'image/webp'].includes(file.type)) {
      setBranchError('Escolha uma imagem no formato PNG, JPG ou WEBP.');
      return;
    }
    setBranchLogoBusy(true);
    setBranchError(null);
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      setLogoCropModal({ src: dataUrl, target: 'branch' });
    } catch (err: unknown) {
      setBranchError(
        err instanceof Error
          ? err.message
          : 'Não foi possível processar a imagem da loja.'
      );
    } finally {
      setBranchLogoBusy(false);
    }
  };

  const handleLocateBranchOnMap = async () => {
    const cidade = branchForm.cidade.trim();
    const estado = branchForm.estado.trim().toUpperCase() || 'ES';
    const endereco = branchForm.endereco.trim();
    if (!cidade && !endereco) {
      setBranchError('Informe o endereço ou a cidade antes de localizar no mapa.');
      return;
    }
    setBranchError(null);
    setBranchGeoHint(null);
    setBranchGeoBusy(true);
    try {
      const geo = await geocodeBrazilianAddressClient({
        endereco,
        cidade,
        estado,
      });
      if (geo && isValidNonZeroCoords(geo.lat, geo.lng)) {
        setBranchPinCoords({ lat: geo.lat, lng: geo.lng });
        setBranchPinConfirmed(true);
        setBranchPinSource('address');
        setBranchGeoHint(
          'Localização encontrada! Arraste o alfinete no mapa se precisar ajustar até a porta exata da loja.'
        );
        return;
      }
      if (cidade) {
        const geoResp = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            cidade
          )}&count=5&language=pt&format=json`
        );
        if (geoResp.ok) {
          const geoJson = (await geoResp.json()) as {
            results?: Array<{
              latitude?: number;
              longitude?: number;
              country_code?: string;
            }>;
          };
          const best =
            geoJson.results?.find((r) => r.country_code === 'BR') ??
            geoJson.results?.[0];
          if (
            best &&
            typeof best.latitude === 'number' &&
            typeof best.longitude === 'number' &&
            isValidNonZeroCoords(best.latitude, best.longitude)
          ) {
            setBranchPinCoords({ lat: best.latitude, lng: best.longitude });
            setBranchPinConfirmed(false);
            setBranchPinSource(null);
            setBranchGeoHint(
              `Mapa centralizado em ${cidade}. Toque ou arraste o alfinete até o ponto exato da loja para confirmar a localização.`
            );
            return;
          }
        }
      }
      setBranchError(
        'Não encontramos esse endereço automaticamente. Toque diretamente no mapa ou arraste o alfinete para marcar o ponto exato.'
      );
    } catch {
      setBranchError(
        'Erro ao consultar o mapa. Você pode usar o botão de GPS ou arrastar o alfinete manualmente.'
      );
    } finally {
      setBranchGeoBusy(false);
    }
  };

  const handleCreateNewBranch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onCreateBranchLoja) return;
    setBranchError(null);
    const nome = branchForm.nome.trim();
    const cidade = branchForm.cidade.trim();
    const estado = branchForm.estado.trim().toUpperCase() || 'ES';
    const endereco = branchForm.endereco.trim();
    const telefone = branchForm.telefone.trim();
    const categoria = branchForm.categoria.trim() || 'Delivery';
    const categoriaOutro =
      categoria === 'Outro' ? branchForm.categoriaOutro.trim() : '';

    if (!nome || !cidade || !endereco || !telefone) {
      setBranchError(
        'Preencha nome da loja, cidade, endereço completo e telefone/WhatsApp.'
      );
      return;
    }
    if (categoria === 'Outro' && !categoriaOutro) {
      setBranchError('Informe o ramo da loja quando a categoria for "Outro".');
      return;
    }

    setBranchSaving(true);
    try {
      let resolvedLat: number = branchPinCoords.lat;
      let resolvedLng: number = branchPinCoords.lng;
      let hasConfirmedCoords =
        branchPinConfirmed && isValidNonZeroCoords(resolvedLat, resolvedLng);

      if (!hasConfirmedCoords) {
        const directGeo = await geocodeBrazilianAddressClient({
          endereco,
          cidade,
          estado,
        });
        if (directGeo && isValidNonZeroCoords(directGeo.lat, directGeo.lng)) {
          resolvedLat = directGeo.lat;
          resolvedLng = directGeo.lng;
          setBranchPinCoords({ lat: directGeo.lat, lng: directGeo.lng });
          setBranchPinConfirmed(true);
          hasConfirmedCoords = true;
        }
      }

      if (!hasConfirmedCoords) {
        setBranchError(
          'Marque a localização exata da nova loja no mapa (use o CEP, o botão Localizar no Mapa, o GPS ou arraste o alfinete até o local da loja).'
        );
        setBranchSaving(false);
        return;
      }

      // Impede salvar duas lojas com endereços diferentes exatamente na mesma coordenada (ex.: alfinete herdado da loja 1)
      const normNewAddr = endereco.toLowerCase().replace(/\s+/g, ' ').trim();
      const existingOwnerStores =
        ownerLojas && ownerLojas.length > 0 ? ownerLojas : loja ? [loja] : [];
      const duplicatePinStore = existingOwnerStores.find((other) => {
        if (!isValidNonZeroCoords(other.lat, other.lng)) return false;
        const sameSpot =
          Math.abs(Number(other.lat) - resolvedLat) < 0.00022 &&
          Math.abs(Number(other.lng) - resolvedLng) < 0.00022;
        if (!sameSpot) return false;
        const otherAddr = String(other.endereco || '')
          .toLowerCase()
          .replace(/\s+/g, ' ')
          .trim();
        return Boolean(otherAddr && otherAddr !== normNewAddr);
      });
      if (duplicatePinStore) {
        setBranchError(
          `O alfinete está no mesmo ponto da loja "${duplicatePinStore.nome}". Arraste o alfinete no mapa ou clique em "Localizar no Mapa" para marcar o endereço real desta nova loja.`
        );
        setBranchSaving(false);
        return;
      }

      const isAguaGasCat = isAguaEGasCategory(categoria);
      await onCreateBranchLoja({
        nome,
        cidade,
        estado,
        endereco,
        telefone,
        categoria,
        categoriaOutro: categoriaOutro || undefined,
        imagemUrl: branchForm.imagemUrl.trim() || undefined,
        chavePix: branchForm.chavePix.trim() || undefined,
        tempoEntrega: branchForm.tempoEntrega.trim() || '30-45 min',
        usaEntregadorProprio: isAguaGasCat
          ? true
          : branchForm.usaEntregadorProprio,
        lat: resolvedLat,
        lng: resolvedLng,
      });

      setBranchForm({
        nome: '',
        cidade: '',
        estado: 'ES',
        endereco: '',
        telefone: '',
        categoria: 'Delivery',
        categoriaOutro: '',
        tempoEntrega: '30-45 min',
        chavePix: '',
        imagemUrl: '',
        usaEntregadorProprio: false,
      });
      setBranchPinConfirmed(false);
      setBranchPinSource(null);
      setBranchGeoHint(null);
      setAddBranchOpen(false);
      navigateToSection('home');
    } catch (err: unknown) {
      setBranchError(
        err instanceof Error
          ? err.message
          : 'Não foi possível cadastrar a nova loja.'
      );
    } finally {
      setBranchSaving(false);
    }
  };

  const [realWeather, setRealWeather] = useState<RealWeatherSnapshot | null>(
    null
  );
  const [realWeatherLoading, setRealWeatherLoading] = useState(false);
  const [realWeatherOffline, setRealWeatherOffline] = useState(false);
  const [realWeatherError, setRealWeatherError] = useState<string | null>(null);

  const loadRealWeather = useCallback(
    async (notifyUser = false) => {
      if (!loja) return;
      setRealWeatherLoading(true);
      try {
        const fresh = await fetchRealWeatherForLoja({
          lojaId: loja.id,
          lat: loja.lat,
          lng: loja.lng,
          endereco: loja.endereco,
        });
        setRealWeather(fresh);
        setRealWeatherOffline(false);
        setRealWeatherError(null);
        if (notifyUser) {
          onNotify?.('ok', `Previsão atualizada para ${fresh.cityLabel}.`);
        }
      } catch (err: unknown) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Não foi possível consultar a previsão do tempo.';
        setRealWeatherOffline(true);
        setRealWeatherError(msg);
        if (notifyUser) {
          onNotify?.('err', 'Sem conexão com o serviço de clima no momento.');
        }
      } finally {
        setRealWeatherLoading(false);
      }
    },
    [loja?.id, loja?.lat, loja?.lng, loja?.endereco, onNotify]
  );

  useEffect(() => {
    if (!loja) {
      setRealWeather(null);
      return;
    }
    const cached = readCachedRealWeather(loja.id);
    if (cached) {
      setRealWeather(cached);
    }
    void loadRealWeather(false);

    const intervalId = window.setInterval(() => {
      void loadRealWeather(false);
    }, REAL_WEATHER_REFRESH_MS);

    const handleOnline = () => {
      void loadRealWeather(false);
    };
    window.addEventListener('online', handleOnline);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('online', handleOnline);
    };
  }, [loja?.id, loadRealWeather]);

  useEffect(() => {
    if (activeSection !== 'clima' || !loja) return;
    const fetchedMs = realWeather?.fetchedAtIso
      ? Date.parse(realWeather.fetchedAtIso)
      : 0;
    const isStale = !fetchedMs || Date.now() - fetchedMs > 5 * 60 * 1000;
    if (isStale && !realWeatherLoading) {
      void loadRealWeather(false);
    }
  }, [activeSection, loja?.id, realWeather?.fetchedAtIso, loadRealWeather]);

  const renderRealWeatherIcon = (
    kind: RealWeatherIconKind,
    className = 'w-6 h-6'
  ) => {
    switch (kind) {
      case 'sun':
        return <Sun className={className} />;
      case 'partly-cloudy':
        return <CloudSun className={className} />;
      case 'cloudy':
        return <Cloud className={className} />;
      case 'fog':
        return <CloudFog className={className} />;
      case 'drizzle':
        return <CloudDrizzle className={className} />;
      case 'rain':
        return <CloudRain className={className} />;
      case 'storm':
        return <CloudLightning className={className} />;
      default:
        return <CloudSun className={className} />;
    }
  };

  const [configCategoria, setConfigCategoria] = useState('Delivery');
  const [configCategoriaOutro, setConfigCategoriaOutro] = useState('');
  const [configProprio, setConfigProprio] = useState(false);
  const [configLimitePeso, setConfigLimitePeso] = useState('');
  const [configValorInicial, setConfigValorInicial] = useState('3,00');
  const [configValorPorKm, setConfigValorPorKm] = useState('1,50');
  const [cardapioDraft, setCardapioDraft] = useState<MenuItem[]>([]);
  const [customMenuCategories, setCustomMenuCategories] = useState<string[]>([]);
  const [newItemForm, setNewItemForm] = useState<{
    nome: string;
    descricao: string;
    preco: string;
    categoriaCardapio: string;
    pesoKg: string;
    imagemUrl: string;
    modoMontagem: 'MONTADO' | 'CLIENTE_MONTA';
    opcoesMontagem: MenuCustomizationOption[];
  }>({
    nome: '',
    descricao: '',
    preco: '',
    categoriaCardapio: '',
    pesoKg: '0.5',
    imagemUrl: '',
    modoMontagem: 'MONTADO',
    opcoesMontagem: [],
  });
  const [newOptDraft, setNewOptDraft] = useState({
    nome: '',
    precoAdicional: '0',
    pesoKg: '0.1',
  });
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editItemForm, setEditItemForm] = useState<{
    nome: string;
    descricao: string;
    preco: string;
    categoriaCardapio: string;
    pesoKg: string;
    imagemUrl: string;
    modoMontagem: 'MONTADO' | 'CLIENTE_MONTA';
    opcoesMontagem: MenuCustomizationOption[];
  } | null>(null);
  const [editOptDraft, setEditOptDraft] = useState({
    nome: '',
    precoAdicional: '0',
    pesoKg: '0.1',
  });
  const [cardapioFeedback, setCardapioFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [cardapioSaving, setCardapioSaving] = useState(false);
  const [showAppFeesDetails, setShowAppFeesDetails] = useState(false);
  const [configFeedback, setConfigFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [deliverySwitchNotice, setDeliverySwitchNotice] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [logoDraft, setLogoDraft] = useState<string>('');
  const [logoSaving, setLogoSaving] = useState(false);
  const [logoValidating, setLogoValidating] = useState(false);
  const [logoFeedback, setLogoFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [pwdCurrent, setPwdCurrent] = useState('');
  const [pwdNew, setPwdNew] = useState('');
  const [pwdConfirm, setPwdConfirm] = useState('');
  const [pwdSaving, setPwdSaving] = useState(false);
  const [pwdFeedback, setPwdFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  const [storeAddressDraft, setStoreAddressDraft] = useState('');
  const [storePinCoords, setStorePinCoords] =
    useState<PinCoords>(ALEGRE_ES_CENTER);
  const [storePinConfirmed, setStorePinConfirmed] = useState(false);
  const [storePinSource, setStorePinSource] = useState<
    'gps' | 'cep' | 'address' | 'pin' | null
  >(null);
  const [storePinTouchedAfterEdit, setStorePinTouchedAfterEdit] = useState(false);
  const [storeGeoBusy, setStoreGeoBusy] = useState(false);
  const [storeAddressSaving, setStoreAddressSaving] = useState(false);
  const [storeAddressFeedback, setStoreAddressFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!loja) return;
    setLogoDraft(loja.imagemUrl || '');
    setLogoFeedback(null);
    setStoreAddressDraft(loja.endereco || '');
    const hasCoords = isValidNonZeroCoords(loja.lat, loja.lng);
    setStorePinCoords(
      hasCoords
        ? { lat: Number(loja.lat), lng: Number(loja.lng) }
        : ALEGRE_ES_CENTER
    );
    setStorePinConfirmed(hasCoords);
    setStorePinSource(hasCoords ? 'address' : null);
    setStorePinTouchedAfterEdit(false);
    setStoreAddressFeedback(null);
  }, [loja?.id, loja?.imagemUrl, loja?.endereco, loja?.lat, loja?.lng]);

  const handleLocateStoreProfileOnMap = async () => {
    if (!loja) return;
    const cleaned = storeAddressDraft.trim();
    if (!cleaned) {
      setStoreAddressFeedback({
        type: 'err',
        text: 'Informe o endereço completo da loja antes de localizar no mapa.',
      });
      return;
    }
    setStoreGeoBusy(true);
    setStoreAddressFeedback(null);
    try {
      const geo = await geocodeBrazilianAddressClient({
        endereco: cleaned,
        cidade: loja.cidade || undefined,
        estado: loja.estado || undefined,
      });
      if (geo && isValidNonZeroCoords(geo.lat, geo.lng)) {
        setStorePinCoords({ lat: geo.lat, lng: geo.lng });
        setStorePinConfirmed(true);
        setStorePinSource('address');
        setStorePinTouchedAfterEdit(true);
        setStoreAddressFeedback({
          type: 'ok',
          text: 'Endereço localizado no mapa! Se precisar, ajuste o alfinete e clique em Salvar.',
        });
      } else {
        setStoreAddressFeedback({
          type: 'err',
          text: 'Não foi possível localizar esse endereço automaticamente. Toque no mapa ou arraste o alfinete até o local exato.',
        });
      }
    } catch {
      setStoreAddressFeedback({
        type: 'err',
        text: 'Erro ao localizar no mapa. Arraste o alfinete manualmente ou use o GPS.',
      });
    } finally {
      setStoreGeoBusy(false);
    }
  };

  const handleSaveStoreAddress = async () => {
    if (!loja || !onUpdateLojaConfig) return;
    const cleaned = storeAddressDraft.trim();
    if (!cleaned) {
      setStoreAddressFeedback({
        type: 'err',
        text: 'Informe o endereço completo da loja antes de salvar.',
      });
      return;
    }
    setStoreAddressSaving(true);
    setStoreAddressFeedback(null);
    try {
      let finalLat = storePinCoords.lat;
      let finalLng = storePinCoords.lng;
      const addressTextChanged =
        cleaned.toLowerCase() !== String(loja.endereco || '').trim().toLowerCase();

      // Se o lojista alterou o texto do endereço sem mexer no alfinete, geocodifica automaticamente o novo endereço
      if (addressTextChanged && !storePinTouchedAfterEdit) {
        const geo = await geocodeBrazilianAddressClient({
          endereco: cleaned,
          cidade: loja.cidade || undefined,
          estado: loja.estado || undefined,
        });
        if (geo && isValidNonZeroCoords(geo.lat, geo.lng)) {
          finalLat = geo.lat;
          finalLng = geo.lng;
          setStorePinCoords({ lat: geo.lat, lng: geo.lng });
          setStorePinSource('address');
        }
      }

      if (!isValidNonZeroCoords(finalLat, finalLng)) {
        setStoreAddressFeedback({
          type: 'err',
          text: 'Posição no mapa inválida. Clique em "Localizar no Mapa", use o GPS ou arraste o alfinete.',
        });
        setStoreAddressSaving(false);
        return;
      }

      await onUpdateLojaConfig(loja.id, {
        endereco: cleaned,
        lat: finalLat,
        lng: finalLng,
      });
      setStorePinConfirmed(true);
      setStorePinTouchedAfterEdit(false);
      setStoreAddressFeedback({
        type: 'ok',
        text: `Endereço e coordenadas exatas (${finalLat.toFixed(5)}, ${finalLng.toFixed(5)}) salvos com sucesso!`,
      });
    } catch (err: unknown) {
      setStoreAddressFeedback({
        type: 'err',
        text:
          err instanceof Error
            ? err.message
            : 'Erro ao salvar endereço e localização da loja.',
      });
    } finally {
      setStoreAddressSaving(false);
    }
  };

  const validateAndStageStoreLogo = async (dataUrl: string) => {
    setLogoFeedback(null);
    setLogoCropModal({ src: dataUrl, target: 'main' });
  };

  const handleConfirmLogoCrop = (croppedDataUrl: string) => {
    if (!logoCropModal) return;
    if (logoCropModal.target === 'branch') {
      setBranchForm((f) => ({ ...f, imagemUrl: croppedDataUrl }));
      setBranchError(null);
    } else {
      setLogoDraft(croppedDataUrl);
      setLogoFeedback({
        type: 'ok',
        text: 'Corte confirmado! Clique em "Salvar Nova Logo" para atualizar a imagem da loja.',
      });
    }
    setLogoCropModal(null);
  };

  const handleSelectStoreLogoFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/jpg', 'image/webp'].includes(file.type)) {
      setLogoFeedback({
        type: 'err',
        text: 'Escolha uma imagem no formato PNG, JPG ou WEBP.',
      });
      return;
    }
    setLogoFeedback(null);
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      setLogoCropModal({ src: dataUrl, target: 'main' });
    } catch (err: unknown) {
      setLogoFeedback({
        type: 'err',
        text:
          err instanceof Error
            ? err.message
            : 'Não foi possível preparar a imagem da logo.',
      });
    }
  };

  const handleSaveStoreLogo = async () => {
    if (!loja || !onUpdateLojaConfig) return;
    if (!logoDraft.trim()) {
      setLogoFeedback({
        type: 'err',
        text: 'Selecione e corte uma nova imagem para a logo antes de salvar.',
      });
      return;
    }
    setLogoSaving(true);
    setLogoFeedback(null);
    try {
      await onUpdateLojaConfig(loja.id, { imagemUrl: logoDraft.trim() });
      setLogoFeedback({
        type: 'ok',
        text: 'Logo da loja atualizada com sucesso!',
      });
    } catch (err: unknown) {
      setLogoFeedback({
        type: 'err',
        text:
          err instanceof Error
            ? err.message
            : 'Erro ao salvar a nova logo da loja.',
      });
    } finally {
      setLogoSaving(false);
    }
  };

  const handleChangeStorePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdFeedback(null);
    if (!pwdCurrent.trim()) {
      setPwdFeedback({ type: 'err', text: 'Informe sua senha atual.' });
      return;
    }
    if (pwdNew.length < 8 || !/[A-Za-zÀ-ÿ]/.test(pwdNew) || !/\d/.test(pwdNew)) {
      setPwdFeedback({
        type: 'err',
        text: 'A nova senha deve ter no mínimo 8 caracteres com letras e números.',
      });
      return;
    }
    if (pwdNew !== pwdConfirm) {
      setPwdFeedback({
        type: 'err',
        text: 'A confirmação da nova senha não confere.',
      });
      return;
    }
    setPwdSaving(true);
    try {
      await apiFetch('/api/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({
          currentPassword: pwdCurrent,
          newPassword: pwdNew,
        }),
      });
      setPwdCurrent('');
      setPwdNew('');
      setPwdConfirm('');
      setPwdFeedback({
        type: 'ok',
        text: 'Senha de acesso da loja alterada com sucesso!',
      });
      onNotify?.('ok', 'Senha de acesso da loja alterada com sucesso!');
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Erro ao alterar a senha da loja.';
      setPwdFeedback({ type: 'err', text: msg });
      onNotify?.('err', msg);
    } finally {
      setPwdSaving(false);
    }
  };

  const handleRequestSwitchLoja = (target: Loja) => {
    onSelectLoja?.(target.id);
    onNotify?.(
      'ok',
      `Você trocou para ${target.nome}${target.cidade ? ` (${target.cidade})` : ''}!`
    );
    navigateToSection('home');
  };

  useEffect(() => {
    if (!loja) return;
    const normalizedCat = normalizeStoreSignupCategory(loja.categoria);
    const lojaAguaGas = isAguaEGasCategory(loja.categoria);
    setConfigCategoria(normalizedCat);
    setConfigCategoriaOutro(loja.categoriaOutro || '');
    setConfigProprio(lojaAguaGas ? true : Boolean(loja.usaEntregadorProprio));
    setConfigLimitePeso(
      loja.limitePesoKg !== null && loja.limitePesoKg !== undefined
        ? String(loja.limitePesoKg)
        : ''
    );
    const freteCfg = getLojaFreteProprio(loja);
    setConfigValorInicial(freteCfg.valor_inicial.toFixed(2).replace('.', ','));
    setConfigValorPorKm(freteCfg.valor_por_km.toFixed(2).replace('.', ','));
    setCardapioDraft(
      Array.isArray(loja.cardapio)
        ? loja.cardapio.map((item) => ({
            ...item,
            modoMontagem: item.modoMontagem ?? 'MONTADO',
            opcoesMontagem: Array.isArray(item.opcoesMontagem)
              ? item.opcoesMontagem.map((op) => ({ ...op }))
              : [],
          }))
        : []
    );
    setConfigFeedback(null);
  }, [
    loja?.id,
    loja?.categoria,
    loja?.categoriaOutro,
    loja?.usaEntregadorProprio,
    loja?.limitePesoKg,
    loja?.taxaEntrega,
    loja?.taxaEntregaModo,
    loja?.taxaEntregaValor,
    loja?.valor_inicial,
    loja?.valor_por_km,
    loja?.cardapio,
  ]);

  // Ao trocar de loja, limpa categorias temporárias e categoria selecionada no form
  useEffect(() => {
    setCustomMenuCategories([]);
    setNewItemForm((prev) => ({
      ...prev,
      categoriaCardapio: '',
    }));
  }, [loja?.id]);

  const storeMenuCategories = useMemo(
    () => collectStoreMenuCategories(cardapioDraft, customMenuCategories),
    [cardapioDraft, customMenuCategories]
  );

  const groupedCardapio = useMemo(
    () => groupMenuItemsByCategory(cardapioDraft),
    [cardapioDraft]
  );

  const registerMenuCategory = useCallback(
    (raw: string): string => {
      const resolved = resolveCategoryChoice(raw, storeMenuCategories);
      if (!resolved) return '';
      const key = normalizeMenuCategoryKey(resolved);
      setCustomMenuCategories((prev) => {
        if (prev.some((cat) => normalizeMenuCategoryKey(cat) === key)) {
          return prev;
        }
        return [...prev, resolved];
      });
      return resolved;
    },
    [storeMenuCategories]
  );


  const lojaPedidos = useMemo(() => {
    if (!loja) return [];
    const targetLojaId = Number(loja.id);
    // Pedidos com pagamento ainda pendente (AGUARDANDO_CONFIRMACAO) não aparecem para a loja
    // antes do cliente pagar e o pagamento ser realmente confirmado, evitando envio sem pagamento e prejuízo.
    return data.pedidos.filter(
      (p) =>
        Number(p.lojaId) === targetLojaId &&
        p.status !== 'AGUARDANDO_CONFIRMACAO' &&
        (p.status === 'CANCELADO' ||
          p.status === 'DEVOLVIDO' ||
          p.status === 'NAO_DEVOLVIDO' ||
          isPedidoConfirmedPaid(p))
    );
  }, [data.pedidos, loja]);

  const entregadorById = useMemo(() => {
    const map: Record<number, Entregador> = {};
    for (const e of data.entregadores) map[e.id] = e;
    return map;
  }, [data.entregadores]);

  const clienteById = useMemo(() => {
    const map: Record<number, Cliente> = {};
    for (const c of data.clientes) map[c.id] = c;
    return map;
  }, [data.clientes]);

  const regionalWeather = useMemo(() => {
    if (!loja) {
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
        cidade: loja.endereco,
        lat: loja.lat,
        lng: loja.lng,
      },
    });
  }, [data.entregadores, data.lojas, loja]);

  const getInactivityMinutesStorageKey = useCallback(
    (lojaId: number) => `btm_loja_inactivity_min_v1_${lojaId}`,
    []
  );
  const getInactivityDeadlineStorageKey = useCallback(
    (lojaId: number) => `btm_loja_inactivity_deadline_v1_${lojaId}`,
    []
  );

  const readStoredInactivityMinutes = useCallback(
    (lojaId: number, fallbackDb?: number | null): number => {
      if (typeof window !== 'undefined') {
        try {
          const raw = window.localStorage.getItem(
            getInactivityMinutesStorageKey(lojaId)
          );
          if (raw !== null) {
            const parsed = Number(raw);
            if (Number.isFinite(parsed) && parsed > 0) {
              return clampLojaInactivityMinutes(parsed);
            }
          }
        } catch {
          // ignora erro de localStorage
        }
      }
      return clampLojaInactivityMinutes(fallbackDb);
    },
    [getInactivityMinutesStorageKey]
  );

  const writeStoredInactivityMinutes = useCallback(
    (lojaId: number, minutes: number) => {
      if (typeof window === 'undefined') return;
      try {
        window.localStorage.setItem(
          getInactivityMinutesStorageKey(lojaId),
          String(clampLojaInactivityMinutes(minutes))
        );
      } catch {
        // ignora erro de localStorage
      }
    },
    [getInactivityMinutesStorageKey]
  );

  const readStoredInactivityDeadline = useCallback(
    (lojaId: number): number | null => {
      if (typeof window === 'undefined') return null;
      try {
        const raw = window.localStorage.getItem(
          getInactivityDeadlineStorageKey(lojaId)
        );
        if (!raw) return null;
        const parsed = Number(raw);
        return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
      } catch {
        return null;
      }
    },
    [getInactivityDeadlineStorageKey]
  );

  const writeStoredInactivityDeadline = useCallback(
    (lojaId: number, deadlineMs: number) => {
      if (typeof window === 'undefined') return;
      try {
        window.localStorage.setItem(
          getInactivityDeadlineStorageKey(lojaId),
          String(Math.round(deadlineMs))
        );
      } catch {
        // ignora erro de localStorage
      }
    },
    [getInactivityDeadlineStorageKey]
  );

  const clearStoredInactivityDeadline = useCallback(
    (lojaId: number) => {
      if (typeof window === 'undefined') return;
      try {
        window.localStorage.removeItem(getInactivityDeadlineStorageKey(lojaId));
      } catch {
        // ignora erro de localStorage
      }
    },
    [getInactivityDeadlineStorageKey]
  );

  const apiFetchRef = useRef(apiFetch);
  useEffect(() => {
    apiFetchRef.current = apiFetch;
  }, [apiFetch]);

  const lojaDocIdRef = useRef<string | null>(null);
  const lojaIdTokenRef = useRef<string | null>(null);
  const lojaNomeRef = useRef<string>('');
  useEffect(() => {
    lojaNomeRef.current = loja?.nome || 'Sua loja';
  }, [loja?.nome]);

  // Mantém docId e token Firebase sempre prontos para gravação keepalive ao fechar/minimizar o app
  useEffect(() => {
    const lojaId = loja?.id;
    if (!lojaId) {
      lojaDocIdRef.current = null;
      return;
    }
    let cancelled = false;
    void resolveLojaDocId(lojaId).then((docId) => {
      if (!cancelled) lojaDocIdRef.current = docId;
    });
    const refreshTok = () => {
      if (!auth.currentUser) return;
      void auth.currentUser
        .getIdToken()
        .then((tok) => {
          if (!cancelled) lojaIdTokenRef.current = tok;
        })
        .catch(() => {});
    };
    refreshTok();
    const interval = window.setInterval(refreshTok, 35 * 60 * 1000);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [loja?.id]);

  const postLojaInactivityToSw = useCallback(
    (lojaId: number, deadlineMs: number | null, minutes: number) => {
      if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
      const sendMsg = (ctrl: ServiceWorker | null | undefined) => {
        if (!ctrl) return;
        try {
          if (deadlineMs && Number.isFinite(deadlineMs) && deadlineMs > Date.now()) {
            ctrl.postMessage({
              type: 'LOJA_INACTIVITY_SCHEDULE',
              lojaId,
              lojaNome: lojaNomeRef.current || 'Sua loja',
              deadlineMs: Math.round(deadlineMs),
              minutes: clampLojaInactivityMinutes(minutes),
            });
          } else {
            ctrl.postMessage({
              type: 'LOJA_INACTIVITY_CLEAR',
              lojaId,
            });
          }
        } catch {
          // ignora erro de postMessage do SW
        }
      };
      if (navigator.serviceWorker.controller) {
        sendMsg(navigator.serviceWorker.controller);
      } else {
        void navigator.serviceWorker.ready
          .then((reg) => sendMsg(reg.active))
          .catch(() => {});
      }
    },
    []
  );

  const syncInactivityToFirestore = useCallback(
    (lojaId: number, minutes: number, deadlineMs: number | null, force = false) => {
      const now = Date.now();
      const prev = lastRemoteInactivitySyncRef.current;
      const elapsedSinceSync = now - prev.syncedAtMs;
      const shouldSync =
        force ||
        elapsedSinceSync >= 45_000 ||
        (elapsedSinceSync >= 15_000 &&
          prev.deadlineMs > 0 &&
          prev.deadlineMs - now <= 150_000);
      if (!shouldSync) return;
      lastRemoteInactivitySyncRef.current = {
        syncedAtMs: now,
        deadlineMs: deadlineMs ?? 0,
      };
      postLojaInactivityToSw(lojaId, deadlineMs, minutes);
      void apiFetchRef
        .current(`/api/lojas/${lojaId}`, {
          method: 'PATCH',
          body: JSON.stringify({
            inatividadeMinutos: clampLojaInactivityMinutes(minutes),
            inatividadeAteMs: deadlineMs === null ? null : Math.round(deadlineMs),
          }),
        })
        .catch(() => {
          // Mantém o cronômetro local funcionando mesmo em oscilação de rede
        });
    },
    [postLojaInactivityToSw]
  );

  const handlePauseLoja = useCallback(
    async (pausaMotivo?: string) => {
      if (!loja) return;
      stopLojaOrderBellAlert();
      const motivoFinal = pausaMotivo || 'Loja pausada manualmente';
      setLocalPauseReason(motivoFinal);
      localOverrideOpenUntilRef.current = 0;
      clearStoredInactivityDeadline(loja.id);
      postLojaInactivityToSw(loja.id, null, inactivityDurationMinRef.current);
      ringWatchStartByOrderRef.current.clear();
      setOrderRingMinRemainingMs(null);
      try {
        await onToggleLoja(loja.id, false, undefined, {
          abertaForaDoHorario: false,
          pausaMotivo: motivoFinal,
          inatividadeAteMs: null,
        });
      } catch {
        await closeLojaNowFirestore(loja.id, motivoFinal);
      }
    },
    [loja, onToggleLoja, clearStoredInactivityDeadline, postLojaInactivityToSw]
  );

  const handlePauseLojaRef = useRef(handlePauseLoja);
  useEffect(() => {
    handlePauseLojaRef.current = handlePauseLoja;
  }, [handlePauseLoja]);

  const handleAdjustInactivityMinutes = useCallback(
    (deltaMin: number) => {
      if (!loja?.id) return;
      const currentMin = inactivityDurationMinRef.current;
      const nextMin = clampLojaInactivityMinutes(currentMin + deltaMin);
      const nextDurationMs = nextMin * 60 * 1000;
      const now = Date.now();
      const currentRemaining = inactivityTimerPausedRef.current
        ? Math.max(0, inactivityPausedRemainingRef.current)
        : Math.max(0, inactivityDeadlineMsRef.current - now);

      let nextRemaining: number;
      if (deltaMin < 0) {
        if (nextMin < currentMin) {
          nextRemaining = Math.max(
            15_000,
            Math.min(nextDurationMs, currentRemaining - 60_000)
          );
        } else {
          nextRemaining = Math.max(15_000, currentRemaining);
        }
      } else {
        if (nextMin > currentMin) {
          nextRemaining = Math.min(nextDurationMs, currentRemaining + 60_000);
        } else {
          nextRemaining = Math.min(nextDurationMs, currentRemaining);
        }
      }

      const nextDeadline = now + nextRemaining;
      inactivityDurationMinRef.current = nextMin;
      inactivityDeadlineMsRef.current = nextDeadline;
      if (inactivityTimerPausedRef.current) {
        inactivityPausedRemainingRef.current = nextRemaining;
      }
      setInactivityDurationMin(nextMin);
      setInactivityRemainingMs(nextRemaining);
      writeStoredInactivityMinutes(loja.id, nextMin);
      if (loja.ativa && !inactivityTimerPausedRef.current) {
        writeStoredInactivityDeadline(loja.id, nextDeadline);
      }

      if (inactivityAdjustDebounceRef.current !== null) {
        window.clearTimeout(inactivityAdjustDebounceRef.current);
      }
      const targetLojaId = loja.id;
      const isOpenNow = Boolean(loja.ativa);
      inactivityAdjustDebounceRef.current = window.setTimeout(() => {
        inactivityAdjustDebounceRef.current = null;
        if (isOpenNow) {
          syncInactivityToFirestore(targetLojaId, nextMin, nextDeadline, true);
        } else {
          void apiFetchRef
            .current(`/api/lojas/${targetLojaId}`, {
              method: 'PATCH',
              body: JSON.stringify({ inatividadeMinutos: nextMin }),
            })
            .catch(() => {});
        }
      }, 600);
    },
    [
      loja?.id,
      loja?.ativa,
      writeStoredInactivityMinutes,
      writeStoredInactivityDeadline,
      syncInactivityToFirestore,
    ]
  );

  const handleRequestOpenLoja = useCallback(() => {
    if (!loja) return;
    unlockLojaBellAudio();
    if (notifPerm === 'default') {
      void requestLojaNotificationPermission().then((perm) => setNotifPerm(perm));
    }
    const outsideSchedule =
      hasConfiguredLojaSchedule(loja.horariosSemana) &&
      !isWithinLojaSchedule(loja.horariosSemana, new Date());
    if (outsideSchedule) {
      setOutOfHoursConfirmModal(true);
      return;
    }
    setSelectedStoreClima('');
    setOpenStoreWeatherModal(true);
  }, [loja, notifPerm]);

  const handleConfirmOpenOutOfHours = useCallback(async () => {
    if (!loja) return;
    setOutOfHoursConfirmModal(false);
    unlockLojaBellAudio();
    const now = Date.now();
    const durationMin = inactivityDurationMinRef.current;
    const durationMs = durationMin * 60 * 1000;
    const nextDeadline = now + durationMs;
    localOverrideOpenUntilRef.current = now + 10_000;
    storeOpenedLocalMsRef.current = now;
    inactivityDeadlineMsRef.current = nextDeadline;
    writeStoredInactivityDeadline(loja.id, nextDeadline);
    lastRemoteInactivitySyncRef.current = {
      syncedAtMs: now,
      deadlineMs: nextDeadline,
    };
    ringWatchStartByOrderRef.current.clear();
    inactivityTimerPausedRef.current = false;
    setInactivityTimerPaused(false);
    setInactivityRemainingMs(durationMs);
    setLocalPauseReason(null);
    await onToggleLoja(
      loja.id,
      true,
      loja.climaDeclarado || 'TEMPO_BOM',
      {
        abertaForaDoHorario: true,
        inatividadeMinutos: durationMin,
        inatividadeAteMs: nextDeadline,
      }
    );
  }, [loja, onToggleLoja, writeStoredInactivityDeadline]);

  const handleTogglePauseInactivityTimer = useCallback(() => {
    if (!loja?.id || !loja.ativa) return;
    const now = Date.now();
    if (!inactivityTimerPausedRef.current) {
      const remaining = Math.max(1000, inactivityDeadlineMsRef.current - now);
      const safetyDeadline = now + remaining;
      inactivityPausedRemainingRef.current = remaining;
      inactivityDeadlineMsRef.current = safetyDeadline;
      inactivityTimerPausedRef.current = true;
      setInactivityTimerPaused(true);
      setInactivityRemainingMs(remaining);
      // Mantém um prazo finito salvo (nunca null) para garantir fechamento automático se o app for fechado/morto
      writeStoredInactivityDeadline(loja.id, safetyDeadline);
      syncInactivityToFirestore(
        loja.id,
        inactivityDurationMinRef.current,
        safetyDeadline,
        true
      );
      onNotify?.(
        'ok',
        'Contador pausado enquanto o app estiver aberto. Se fechar o app, a contagem continua sozinha.'
      );
    } else {
      const remaining = Math.max(
        1000,
        inactivityPausedRemainingRef.current || inactivityDurationMinRef.current * 60 * 1000
      );
      const nextDeadline = now + remaining;
      inactivityTimerPausedRef.current = false;
      inactivityDeadlineMsRef.current = nextDeadline;
      setInactivityTimerPaused(false);
      setInactivityRemainingMs(remaining);
      writeStoredInactivityDeadline(loja.id, nextDeadline);
      syncInactivityToFirestore(
        loja.id,
        inactivityDurationMinRef.current,
        nextDeadline,
        true
      );
      onNotify?.('ok', 'Contador de inatividade retomado.');
    }
  }, [loja?.id, loja?.ativa, writeStoredInactivityDeadline, syncInactivityToFirestore, onNotify]);

  const handleConfirmOpenStoreWithWeather = async () => {
    if (!loja || !selectedStoreClima) return;
    const chosen = selectedStoreClima;
    setOpenStoreWeatherModal(false);
    setSelectedStoreClima('');
    if (!loja.ativa) {
      const now = Date.now();
      const durationMin = inactivityDurationMinRef.current;
      const durationMs = durationMin * 60 * 1000;
      const nextDeadline = now + durationMs;
      storeOpenedLocalMsRef.current = now;
      inactivityDeadlineMsRef.current = nextDeadline;
      inactivityTimerPausedRef.current = false;
      setInactivityTimerPaused(false);
      writeStoredInactivityDeadline(loja.id, nextDeadline);
      lastRemoteInactivitySyncRef.current = {
        syncedAtMs: now,
        deadlineMs: nextDeadline,
      };
      ringWatchStartByOrderRef.current.clear();
      setInactivityRemainingMs(durationMs);
      setLocalPauseReason(null);
      await onToggleLoja(loja.id, true, chosen, {
        abertaForaDoHorario: false,
        inatividadeMinutos: durationMin,
        inatividadeAteMs: nextDeadline,
      });
    } else {
      await onToggleLoja(loja.id, true, chosen, {
        abertaForaDoHorario: Boolean(loja.abertaForaDoHorario),
      });
    }
  };

  const handleSaveHorariosSemana = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loja || !onUpdateLojaConfig || horariosSaving) return;
    setHorariosSaving(true);
    try {
      await onUpdateLojaConfig(loja.id, {
        horariosSemana: horariosDraft,
      });
      onNotify?.('ok', 'Horário da loja salvo com sucesso!');
    } catch (err: unknown) {
      onNotify?.(
        'err',
        err instanceof Error ? err.message : 'Erro ao salvar horário da loja.'
      );
    } finally {
      setHorariosSaving(false);
    }
  };

  const handleUnlockClientEstradaChao = async () => {
    if (!loja || !unlockClientModal || unlockBusy) return;
    const prova = unlockProvaInput.trim();
    if (prova.length < 5) {
      onNotify?.(
        'err',
        'Informe a prova/justificativa (mínimo 5 caracteres) para corrigir o endereço do cliente.'
      );
      return;
    }
    setUnlockBusy(true);
    try {
      await apiFetch(
        `/api/clientes/${unlockClientModal.clienteId}/corrigir-estrada-chao`,
        {
          method: 'POST',
          body: JSON.stringify({
            lojaNome: loja.nome,
            prova,
            pedidoId: unlockClientModal.pedidoId,
          }),
        }
      );
      await onRefresh();
      setUnlockClientModal(null);
      setUnlockProvaInput('');
      onNotify?.(
        'ok',
        `Endereço de ${unlockClientModal.clienteNome} corrigido para Estrada pavimentada com prova registrada.`
      );
    } catch (err: unknown) {
      onNotify?.(
        'err',
        err instanceof Error
          ? err.message
          : 'Erro ao corrigir trava de Estrada de chão.'
      );
    } finally {
      setUnlockBusy(false);
    }
  };

  const renderTipoEnderecoBadge = (p: Pedido) => {
    if (p.tipoEntrega === 'RETIRADA') return null;
    const cli = p.clienteId ? clienteById[p.clienteId] : null;
    const isEstradaChao = Boolean(cli?.estradaDeChao);
    const isTravada = Boolean(cli?.estradaDeChaoTravada);
    return (
      <span
        className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${
          isTravada
            ? 'bg-red-100 text-red-900 border-red-400'
            : isEstradaChao
            ? 'bg-amber-100 text-amber-900 border-amber-300'
            : 'bg-emerald-50 text-emerald-800 border-emerald-200'
        }`}
      >
        {isTravada ? (
          <Lock className="w-3 h-3 shrink-0" />
        ) : (
          <MapPin className="w-3 h-3 shrink-0" />
        )}
        {isTravada
          ? 'Estrada de chão (TRAVADO)'
          : isEstradaChao
          ? 'Estrada de chão'
          : 'Estrada pavimentada'}
      </span>
    );
  };

  const renderClimaProofAndUnlock = (p: Pedido) => {
    if (p.tipoEntrega === 'RETIRADA') return null;
    const cli = p.clienteId ? clienteById[p.clienteId] : null;
    const hasProof = Boolean(p.climaRegistro);
    const isTravada = Boolean(cli?.estradaDeChaoTravada);
    if (!hasProof && !isTravada) return null;
    return (
      <div className="space-y-2">
        {hasProof && (
          <OrderClimaProofCard registro={p.climaRegistro} pedidoId={p.id} />
        )}
        {isTravada && cli && (
          <div className="rounded-xl bg-red-50 border border-red-300 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-red-900 font-bold">
              Cliente travado em Estrada de chão por ocorrência de barro. Só a loja pode corrigir com prova.
            </span>
            <button
              type="button"
              onClick={() => {
                setUnlockProvaInput('');
                setUnlockClientModal({
                  clienteId: cli.id,
                  clienteNome: cli.nome,
                  pedidoId: p.id,
                });
              }}
              className="h-8 px-3 rounded-lg bg-red-700 hover:bg-red-800 text-white text-[11px] font-extrabold whitespace-nowrap"
            >
              Corrigir Estrada de chão (com prova)
            </button>
          </div>
        )}
      </div>
    );
  };

  const [driverPresenceTick, setDriverPresenceTick] = useState<number>(() =>
    Date.now()
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setDriverPresenceTick(Date.now());
      }
    }, 15_000);
    return () => window.clearInterval(id);
  }, []);

  const availableDrivers = useMemo(() => {
    void driverPresenceTick;
    return loja
      ? getAvailableDriversForStore(
          loja,
          data.entregadores,
          [],
          platformRules
        )
      : [];
  }, [loja, data.entregadores, platformRules, driverPresenceTick]);

  const pedidosNovos = lojaPedidos.filter(
    (p) => p.status === 'NOVO' && isPedidoConfirmedPaid(p)
  );
  const pedidosAceitos = lojaPedidos.filter((p) => p.status === 'ACEITO');
  const pedidosProntosOuHistorico = lojaPedidos.filter(
    (p) =>
      p.status !== 'AGUARDANDO_CONFIRMACAO' &&
      p.status !== 'NOVO' &&
      p.status !== 'ACEITO'
  );

  // Estado otimista imediato (<50ms) para "Chamar Entregador", aviso de aceite, erros por pedido e trava de segurança
  const [callingDriverMap, setCallingDriverMap] = useState<Record<number, number>>({});
  const [driverCallNoticeByPedido, setDriverCallNoticeByPedido] = useState<
    Record<number, string>
  >({});
  const [orderBusyById, setOrderBusyById] = useState<Record<number, boolean>>({});
  const [orderErrorById, setOrderErrorById] = useState<
    Record<number, { message: string; retryLabel?: string; retry?: () => Promise<void> }>
  >({});
  const [manualRefreshingPedidos, setManualRefreshingPedidos] = useState(false);
  const [driverAcceptedBanner, setDriverAcceptedBanner] = useState<{
    pedidoId: number;
    message: string;
  } | null>(null);
  const [deleteConfirmPedido, setDeleteConfirmPedido] = useState<Pedido | null>(null);
  const [deletingPedidoId, setDeletingPedidoId] = useState<number | null>(null);
  const [dispatchNowMs, setDispatchNowMs] = useState<number>(() => Date.now());
  const expiredCallCooldownRef = useRef<Map<number, number>>(new Map());
  const lastStaleSyncRef = useRef<number>(0);
  const prevLojaOrdersRef = useRef<
    Map<number, { status: PedidoStatus; entregadorId: number | null }>
  >(new Map());
  const initializedOrdersWatchRef = useRef(false);

  // Sincroniza o rascunho de horários semanais ao carregar/trocar de loja
  useEffect(() => {
    if (!loja) return;
    const saved = sanitizeLojaHorariosSemana(loja.horariosSemana);
    setHorariosDraft(
      saved
        ? {
            '0': { ...saved['0'] },
            '1': { ...saved['1'] },
            '2': { ...saved['2'] },
            '3': { ...saved['3'] },
            '4': { ...saved['4'] },
            '5': { ...saved['5'] },
            '6': { ...saved['6'] },
          }
        : {
            '0': { ...DEFAULT_LOJA_HORARIOS_SEMANA['0'] },
            '1': { ...DEFAULT_LOJA_HORARIOS_SEMANA['1'] },
            '2': { ...DEFAULT_LOJA_HORARIOS_SEMANA['2'] },
            '3': { ...DEFAULT_LOJA_HORARIOS_SEMANA['3'] },
            '4': { ...DEFAULT_LOJA_HORARIOS_SEMANA['4'] },
            '5': { ...DEFAULT_LOJA_HORARIOS_SEMANA['5'] },
            '6': { ...DEFAULT_LOJA_HORARIOS_SEMANA['6'] },
          }
    );
  }, [loja?.id, loja?.horariosSemana]);

  // Carrega a preferência de minutos de inatividade da loja (padrão 15 min) ao selecionar a filial
  useEffect(() => {
    if (!loja?.id) return;
    const resolvedMin = readStoredInactivityMinutes(
      loja.id,
      loja.inatividadeMinutos
    );
    inactivityDurationMinRef.current = resolvedMin;
    setInactivityDurationMin(resolvedMin);
    if (!loja.ativa) {
      setInactivityRemainingMs(resolvedMin * 60 * 1000);
    }
  }, [loja?.id, loja?.inatividadeMinutos, loja?.ativa, readStoredInactivityMinutes]);

  // Limpa debounce pendente ao desmontar
  useEffect(() => {
    return () => {
      if (inactivityAdjustDebounceRef.current !== null) {
        window.clearTimeout(inactivityAdjustDebounceRef.current);
      }
    };
  }, []);

  // Reinicia cronômetro de inatividade e marca abertura apenas na transição fechada -> aberta
  useEffect(() => {
    const isOpen = Boolean(loja?.ativa);
    if (isOpen && !prevAtivaRef.current && loja?.id) {
      const now = Date.now();
      const durationMs = inactivityDurationMinRef.current * 60 * 1000;
      const existingStored = readStoredInactivityDeadline(loja.id);
      const existingDb =
        typeof loja.inatividadeAteMs === 'number' &&
        Number.isFinite(loja.inatividadeAteMs) &&
        loja.inatividadeAteMs > 0
          ? loja.inatividadeAteMs
          : null;
      const candidateDeadline =
        storeOpenedLocalMsRef.current > 0 &&
        now - storeOpenedLocalMsRef.current < 15_000
          ? inactivityDeadlineMsRef.current
          : existingStored ?? existingDb ?? now + durationMs;

      inactivityDeadlineMsRef.current = candidateDeadline;
      writeStoredInactivityDeadline(loja.id, candidateDeadline);
      ringWatchStartByOrderRef.current.clear();
      setInactivityRemainingMs(Math.max(0, candidateDeadline - now));
      setLocalPauseReason(null);
      autoPauseInFlightRef.current = false;
    } else if (!isOpen && prevAtivaRef.current) {
      if (loja?.id) {
        clearStoredInactivityDeadline(loja.id);
      }
      ringWatchStartByOrderRef.current.clear();
      setOrderRingMinRemainingMs(null);
      autoPauseInFlightRef.current = false;
    }
    prevAtivaRef.current = isOpen;
  }, [
    loja?.id,
    loja?.ativa,
    loja?.inatividadeAteMs,
    readStoredInactivityDeadline,
    writeStoredInactivityDeadline,
    clearStoredInactivityDeadline,
  ]);

  // Cronômetro regressivo de inatividade (padrão 15 min, ajustável com - e +)
  // Continua contando por relógio real (`inatividadeAteMs` no Firestore + localStorage) mesmo com o app fechado.
  useEffect(() => {
    const lojaId = loja?.id;
    const isOpen = Boolean(loja?.ativa);
    if (!lojaId || !isOpen) {
      setInactivityRemainingMs(inactivityDurationMinRef.current * 60 * 1000);
      if (lojaId) {
        clearStoredInactivityDeadline(lojaId);
        postLojaInactivityToSw(lojaId, null, inactivityDurationMinRef.current);
      }
      // Se o prazo expirou enquanto o celular/app estava fechado ou em segundo plano, persiste o fechamento no Firestore
      if (
        lojaId &&
        !isOpen &&
        typeof loja?.inatividadeAteMs === 'number' &&
        Number.isFinite(loja.inatividadeAteMs) &&
        loja.inatividadeAteMs > 0 &&
        Date.now() >= loja.inatividadeAteMs
      ) {
        const bgReason = buildLojaInactivityPauseReason(
          loja.inatividadeMinutos ?? inactivityDurationMinRef.current
        );
        setLocalPauseReason(bgReason);
        void closeLojaNowFirestore(lojaId, bgReason);
      }
      return;
    }

    const nowInit = Date.now();
    const durationMsInit = inactivityDurationMinRef.current * 60 * 1000;
    const openedFromDbMs = Date.parse(loja?.abertaEm || '') || 0;
    const rawStoredDeadline = readStoredInactivityDeadline(lojaId);
    const validStoredDeadline =
      rawStoredDeadline && (!openedFromDbMs || rawStoredDeadline > openedFromDbMs)
        ? rawStoredDeadline
        : null;
    const dbDeadline =
      typeof loja?.inatividadeAteMs === 'number' &&
      Number.isFinite(loja.inatividadeAteMs) &&
      loja.inatividadeAteMs > 0
        ? loja.inatividadeAteMs
        : null;

    let initialDeadline: number;
    if (
      storeOpenedLocalMsRef.current > 0 &&
      nowInit - storeOpenedLocalMsRef.current < 15_000 &&
      inactivityDeadlineMsRef.current > nowInit
    ) {
      initialDeadline = inactivityDeadlineMsRef.current;
    } else if (dbDeadline) {
      if (dbDeadline <= nowInit) {
        initialDeadline = dbDeadline;
      } else if (validStoredDeadline && validStoredDeadline <= nowInit) {
        initialDeadline = validStoredDeadline;
      } else if (validStoredDeadline) {
        initialDeadline = Math.min(validStoredDeadline, dbDeadline);
      } else {
        initialDeadline = dbDeadline;
      }
    } else {
      initialDeadline = validStoredDeadline ?? nowInit + durationMsInit;
    }

    inactivityDeadlineMsRef.current = initialDeadline;
    writeStoredInactivityDeadline(lojaId, initialDeadline);
    setInactivityRemainingMs(Math.max(0, initialDeadline - nowInit));

    // Se a loja estava aberta sem `inatividadeAteMs` gravado no Firestore, grava agora imediatamente
    if (!dbDeadline && initialDeadline > nowInit) {
      syncInactivityToFirestore(
        lojaId,
        inactivityDurationMinRef.current,
        initialDeadline,
        true
      );
    } else if (initialDeadline > nowInit) {
      postLojaInactivityToSw(
        lojaId,
        initialDeadline,
        inactivityDurationMinRef.current
      );
    }

    const flushDeadlineBeforeBackgroundOrClose = () => {
      const now = Date.now();
      const durationMin = inactivityDurationMinRef.current;
      let deadlineToPersist = inactivityDeadlineMsRef.current;

      // Se o lojista pausou na tela e depois fechou/minimizou o app, retoma a contagem automaticamente
      // para que a loja NUNCA fique aberta se ele esquecer.
      if (inactivityTimerPausedRef.current) {
        const remaining = Math.max(
          1000,
          inactivityPausedRemainingRef.current || durationMin * 60 * 1000
        );
        deadlineToPersist = now + remaining;
        inactivityTimerPausedRef.current = false;
        inactivityDeadlineMsRef.current = deadlineToPersist;
        setInactivityTimerPaused(false);
        setInactivityRemainingMs(remaining);
      }

      if (!Number.isFinite(deadlineToPersist) || deadlineToPersist <= 0) {
        deadlineToPersist = now + durationMin * 60 * 1000;
        inactivityDeadlineMsRef.current = deadlineToPersist;
      }

      writeStoredInactivityDeadline(lojaId, deadlineToPersist);
      postLojaInactivityToSw(lojaId, deadlineToPersist, durationMin);

      if (deadlineToPersist > now) {
        lastRemoteInactivitySyncRef.current = {
          syncedAtMs: now,
          deadlineMs: deadlineToPersist,
        };
        syncLojaInactivityDeadlineKeepalive({
          lojaId,
          docId: lojaDocIdRef.current,
          idToken: lojaIdTokenRef.current,
          inatividadeMinutos: durationMin,
          inatividadeAteMs: deadlineToPersist,
        });
      }
    };

    let lastPausedKeepaliveAt = 0;
    const triggerAutoCloseIfExpired = (): boolean => {
      const now = Date.now();
      if (inactivityTimerPausedRef.current) {
        const pausedRemaining = Math.max(1000, inactivityPausedRemainingRef.current);
        setInactivityRemainingMs(pausedRemaining);
        // Enquanto o app estiver ABERTO e visível em modo pausado, renova silenciosamente
        // o prazo de segurança no Firestore (~1 min). Se o app fechar/morrer sem aviso,
        // a loja fecha sozinha quando esse prazo vencer.
        if (
          document.visibilityState === 'visible' &&
          now - lastPausedKeepaliveAt >= 55_000
        ) {
          lastPausedKeepaliveAt = now;
          const safetyDeadline = now + pausedRemaining;
          inactivityDeadlineMsRef.current = safetyDeadline;
          writeStoredInactivityDeadline(lojaId, safetyDeadline);
          syncInactivityToFirestore(
            lojaId,
            inactivityDurationMinRef.current,
            safetyDeadline,
            true
          );
        }
        return false;
      }
      const remaining = Math.max(0, inactivityDeadlineMsRef.current - now);
      setInactivityRemainingMs(remaining);
      if (remaining <= 0) {
        if (!autoPauseInFlightRef.current) {
          autoPauseInFlightRef.current = true;
          clearStoredInactivityDeadline(lojaId);
          postLojaInactivityToSw(lojaId, null, inactivityDurationMinRef.current);
          const reason = buildLojaInactivityPauseReason(
            inactivityDurationMinRef.current
          );
          onNotify?.('err', reason);
          void handlePauseLojaRef.current(reason).finally(() => {
            window.setTimeout(() => {
              autoPauseInFlightRef.current = false;
            }, 2500);
          });
        }
        return true;
      }
      return false;
    };

    // Se a tela voltou depois de já ter expirado o tempo, fecha na hora!
    if (triggerAutoCloseIfExpired()) {
      return;
    }

    const isInsideInactivityControl = (ev: Event): boolean => {
      const target = ev.target;
      if (target instanceof Element) {
        return Boolean(target.closest('[data-inactivity-control="true"]'));
      }
      return false;
    };

    let lastResetThrottleAt = 0;
    const resetActivityOnUserAction = (ev: Event) => {
      // Nunca reseta o cronômetro quando o lojista clica nos botões da própria barra ou está pausado
      if (isInsideInactivityControl(ev) || inactivityTimerPausedRef.current) return;
      // Nunca revive uma loja cujo prazo já expirou
      if (triggerAutoCloseIfExpired()) return;

      const now = Date.now();
      if (ev.type === 'wheel' && now - lastResetThrottleAt < 600) return;
      lastResetThrottleAt = now;

      const durationMin = inactivityDurationMinRef.current;
      const nextDeadline = now + durationMin * 60 * 1000;
      inactivityDeadlineMsRef.current = nextDeadline;
      writeStoredInactivityDeadline(lojaId, nextDeadline);
      setInactivityRemainingMs(durationMin * 60 * 1000);
      syncInactivityToFirestore(lojaId, durationMin, nextDeadline, false);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushDeadlineBeforeBackgroundOrClose();
      } else if (document.visibilityState === 'visible') {
        triggerAutoCloseIfExpired();
      }
    };

    const handleWindowFocus = () => {
      triggerAutoCloseIfExpired();
    };

    const handlePageHideOrUnload = () => {
      flushDeadlineBeforeBackgroundOrClose();
    };

    const activityEvents: Array<keyof WindowEventMap> = [
      'pointerdown',
      'touchstart',
      'keydown',
      'input',
      'wheel',
    ];
    activityEvents.forEach((ev) =>
      window.addEventListener(ev, resetActivityOnUserAction, { passive: true })
    );
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleWindowFocus);
    window.addEventListener('pagehide', handlePageHideOrUnload);
    window.addEventListener('beforeunload', handlePageHideOrUnload);

    const timer = window.setInterval(() => {
      triggerAutoCloseIfExpired();
    }, 250);

    return () => {
      window.clearInterval(timer);
      activityEvents.forEach((ev) =>
        window.removeEventListener(ev, resetActivityOnUserAction)
      );
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleWindowFocus);
      window.removeEventListener('pagehide', handlePageHideOrUnload);
      window.removeEventListener('beforeunload', handlePageHideOrUnload);
    };
  }, [
    loja?.id,
    loja?.ativa,
    readStoredInactivityDeadline,
    writeStoredInactivityDeadline,
    clearStoredInactivityDeadline,
    syncInactivityToFirestore,
    postLojaInactivityToSw,
  ]);

  // Controle automático de horário cadastrado: fecha sozinha fora do horário (exceto quando confirmada fora do horário)
  useEffect(() => {
    if (!loja?.id) return;
    const checkSchedule = () => {
      const now = new Date();
      setScheduleClockNowMs(now.getTime());
      if (!loja.ativa || !hasConfiguredLojaSchedule(loja.horariosSemana)) {
        return;
      }
      const withinSchedule = isWithinLojaSchedule(loja.horariosSemana, now);
      if (!withinSchedule) {
        if (
          !loja.abertaForaDoHorario &&
          Date.now() > localOverrideOpenUntilRef.current &&
          !autoPauseInFlightRef.current
        ) {
          autoPauseInFlightRef.current = true;
          void handlePauseLoja(LOJA_PAUSA_MOTIVO_FORA_HORARIO).finally(() => {
            window.setTimeout(() => {
              autoPauseInFlightRef.current = false;
            }, 2000);
          });
        }
      } else if (
        loja.abertaForaDoHorario &&
        Date.now() > localOverrideOpenUntilRef.current
      ) {
        // Entrou no horário normal: limpa a flag silenciosamente para que feche normalmente no fim do expediente
        void apiFetch(`/api/lojas/${loja.id}`, {
          method: 'PATCH',
          body: JSON.stringify({ abertaForaDoHorario: false }),
        }).catch(() => {});
      }
    };

    checkSchedule();
    const interval = window.setInterval(checkSchedule, 5000);
    const onFocusOrVisible = () => {
      if (document.visibilityState === 'visible') {
        setScheduleClockNowMs(Date.now());
      }
    };
    window.addEventListener('focus', onFocusOrVisible);
    document.addEventListener('visibilitychange', onFocusOrVisible);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', onFocusOrVisible);
      document.removeEventListener('visibilitychange', onFocusOrVisible);
    };
  }, [
    loja?.id,
    loja?.ativa,
    loja?.abertaForaDoHorario,
    loja?.horariosSemana,
    apiFetch,
    handlePauseLoja,
  ]);

  // Auto-pausa se tocar pedido novo e a loja não atender/aceitar no tempo do toque
  useEffect(() => {
    if (!loja?.id || !loja.ativa || pedidosNovos.length === 0) {
      ringWatchStartByOrderRef.current.clear();
      setOrderRingMinRemainingMs(null);
      return;
    }

    const activeIds = new Set(pedidosNovos.map((p) => p.id));
    for (const existingId of Array.from(ringWatchStartByOrderRef.current.keys())) {
      if (!activeIds.has(existingId)) {
        ringWatchStartByOrderRef.current.delete(existingId);
      }
    }

    const openedFromDbMs = Date.parse(loja.abertaEm || '') || 0;
    const effectiveOpenedMs = Math.max(
      openedFromDbMs,
      storeOpenedLocalMsRef.current
    );

    const evaluateUnansweredOrders = () => {
      const now = Date.now();
      let minRemaining = LOJA_ORDER_RING_TIMEOUT_MS;
      for (const p of pedidosNovos) {
        let startMs = ringWatchStartByOrderRef.current.get(p.id);
        if (startMs === undefined) {
          const createdMs = Date.parse(p.createdAt || '') || now;
          startMs = Math.max(createdMs, effectiveOpenedMs || now);
          ringWatchStartByOrderRef.current.set(p.id, startMs);
        }
        const rem = Math.max(0, LOJA_ORDER_RING_TIMEOUT_MS - (now - startMs));
        if (rem < minRemaining) {
          minRemaining = rem;
        }
      }
      setOrderRingMinRemainingMs(minRemaining);
      if (minRemaining <= 0 && !autoPauseInFlightRef.current) {
        autoPauseInFlightRef.current = true;
        onNotify?.('err', LOJA_PAUSA_MOTIVO_NAO_ATENDEU);
        void handlePauseLoja(LOJA_PAUSA_MOTIVO_NAO_ATENDEU).finally(() => {
          window.setTimeout(() => {
            autoPauseInFlightRef.current = false;
          }, 2000);
        });
      }
    };

    evaluateUnansweredOrders();
    const timer = window.setInterval(evaluateUnansweredOrders, 1000);
    return () => window.clearInterval(timer);
  }, [loja?.id, loja?.ativa, loja?.abertaEm, pedidosNovos, handlePauseLoja, onNotify]);

  const runOrderAction = async (
    pedidoId: number,
    retryLabel: string,
    fn: () => Promise<void>
  ) => {
    if (orderBusyById[pedidoId]) return;
    setOrderBusyById((prev) => ({ ...prev, [pedidoId]: true }));
    setOrderErrorById((prev) => {
      if (!prev[pedidoId]) return prev;
      const next = { ...prev };
      delete next[pedidoId];
      return next;
    });
    try {
      await fn();
    } catch (err: unknown) {
      const realMessage =
        err instanceof Error && err.message.trim()
          ? err.message.trim()
          : 'Não foi possível atualizar o pedido. Tente novamente.';
      setOrderErrorById((prev) => ({
        ...prev,
        [pedidoId]: {
          message: realMessage,
          retryLabel,
          retry: () => runOrderAction(pedidoId, retryLabel, fn),
        },
      }));
    } finally {
      setOrderBusyById((prev) => {
        const next = { ...prev };
        delete next[pedidoId];
        return next;
      });
    }
  };

  const renderOrderActionError = (pedidoId: number) => {
    const errInfo = orderErrorById[pedidoId];
    if (!errInfo) return null;
    const isBusy = Boolean(orderBusyById[pedidoId]);
    return (
      <div className="bg-red-50 border border-red-300 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-red-900">
        <div className="flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-extrabold text-red-800">
              Erro ao processar pedido #{pedidoId}
            </p>
            <p className="mt-0.5 text-red-700 break-words">{errInfo.message}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {errInfo.retry && (
            <button
              type="button"
              disabled={isBusy}
              onClick={() => void errInfo.retry?.()}
              className="h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isBusy ? 'animate-spin' : ''}`} />
              {errInfo.retryLabel || 'Tentar novamente'}
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              setOrderErrorById((prev) => {
                const next = { ...prev };
                delete next[pedidoId];
                return next;
              })
            }
            aria-label="Fechar erro"
            className="w-8 h-8 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 inline-flex items-center justify-center"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  };

  const hasAwaitingDriverOrders = useMemo(
    () =>
      lojaPedidos.some(
        (p) =>
          p.status === 'AGUARDANDO_ENTREGADOR' || Boolean(callingDriverMap[p.id])
      ),
    [lojaPedidos, callingDriverMap]
  );

  const hasDriverWaitingAtStoreOrders = useMemo(
    () =>
      lojaPedidos.some(
        (p) =>
          Boolean(p.chegouLojaEm) &&
          !p.coletadoLojaEm &&
          p.status !== 'ENTREGUE' &&
          p.status !== 'CANCELADO' &&
          p.status !== 'DEVOLVIDO' &&
          p.status !== 'NAO_DEVOLVIDO'
      ),
    [lojaPedidos]
  );

  const hasActiveOrders = useMemo(
    () =>
      lojaPedidos.some(
        (p) =>
          p.status !== 'ENTREGUE' &&
          p.status !== 'CANCELADO' &&
          p.status !== 'DEVOLVIDO' &&
          p.status !== 'NAO_DEVOLVIDO'
      ),
    [lojaPedidos]
  );

  useEffect(() => {
    if (!hasAwaitingDriverOrders && !hasDriverWaitingAtStoreOrders) return;
    setDispatchNowMs(Date.now());
    const id = window.setInterval(() => {
      setDispatchNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [hasAwaitingDriverOrders, hasDriverWaitingAtStoreOrders]);

  useEffect(() => {
    if (!deleteConfirmPedido) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && deletingPedidoId === null) {
        setDeleteConfirmPedido(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deleteConfirmPedido, deletingPedidoId]);

  // Limpa estado otimista quando servidor confirma status e avisa a loja quando entregador aceita
  useEffect(() => {
    setCallingDriverMap((prev) => {
      const keys = Object.keys(prev);
      if (keys.length === 0) return prev;
      let changed = false;
      const next: Record<number, number> = { ...prev };
      for (const k of keys) {
        const pid = Number(k);
        const found = lojaPedidos.find((p) => Number(p.id) === pid);
        if (
          !found ||
          found.status === 'AGUARDANDO_ENTREGADOR' ||
          found.status === 'EM_ENTREGA' ||
          found.status === 'ENTREGUE' ||
          found.status === 'CANCELADO'
        ) {
          delete next[pid];
          changed = true;
        }
      }
      return changed ? next : prev;
    });

    const prevMap = prevLojaOrdersRef.current;
    if (initializedOrdersWatchRef.current) {
      for (const p of lojaPedidos) {
        const prev = prevMap.get(p.id);
        if (
          prev &&
          prev.status !== 'EM_ENTREGA' &&
          p.status === 'EM_ENTREGA' &&
          p.entregadorId &&
          p.entregadorOrigem !== 'PROPRIO'
        ) {
          const driver = entregadorById[p.entregadorId];
          const driverFirstName =
            driver?.nome?.trim().split(/\s+/)[0] || 'O entregador';
          const acceptedMsg = `${driverFirstName} aceitou sua entrega e está a caminho da loja!`;
          setDriverAcceptedBanner({ pedidoId: p.id, message: acceptedMsg });
          onNotify?.('ok', acceptedMsg);
          try {
            const AudioCtx =
              window.AudioContext ||
              (window as unknown as { webkitAudioContext?: typeof AudioContext })
                .webkitAudioContext;
            if (AudioCtx) {
              const ctx = new AudioCtx();
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(784, ctx.currentTime);
              osc.frequency.setValueAtTime(1046.5, ctx.currentTime + 0.12);
              gain.gain.setValueAtTime(0.08, ctx.currentTime);
              gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start();
              osc.stop(ctx.currentTime + 0.35);
            }
          } catch {
            // Ignora bloqueio de áudio
          }
        }
      }
    } else {
      initializedOrdersWatchRef.current = true;
    }

    const nextMap = new Map<
      number,
      { status: PedidoStatus; entregadorId: number | null }
    >();
    for (const p of lojaPedidos) {
      nextMap.set(p.id, { status: p.status, entregadorId: p.entregadorId });
    }
    prevLojaOrdersRef.current = nextMap;
  }, [lojaPedidos, entregadorById, onNotify]);

  // Trava de segurança 1: se nenhum entregador aceitar em 2 minutos, reverte automaticamente para PRONTO (com retry automático a cada 45s se falhar)
  useEffect(() => {
    if (!hasAwaitingDriverOrders) return;
    const now = Date.now();
    for (const p of lojaPedidos) {
      if (p.status !== 'AGUARDANDO_ENTREGADOR' || p.entregadorId !== null) {
        continue;
      }
      const startedIso = p.chamadaIniciadaEm ?? p.updatedAt ?? p.createdAt;
      const startedMs = new Date(startedIso).getTime();
      if (!Number.isFinite(startedMs)) continue;
      if (dispatchNowMs - startedMs >= DRIVER_CALL_TIMEOUT_MS) {
        const lastTryMs = expiredCallCooldownRef.current.get(p.id) ?? 0;
        if (now - lastTryMs >= 45_000) {
          expiredCallCooldownRef.current.set(p.id, now);
          if (onExpirarChamadaEntregador) {
            void onExpirarChamadaEntregador(p.id, false);
          } else {
            void onRefresh();
          }
        }
      }
    }
  }, [
    hasAwaitingDriverOrders,
    lojaPedidos,
    dispatchNowMs,
    onExpirarChamadaEntregador,
    onRefresh,
  ]);

  // Trava de segurança 2: se qualquer pedido ativo ficar > 3 minutos sem atualizar status, sincroniza automaticamente em segundo plano
  useEffect(() => {
    if (!hasActiveOrders) return;
    const STALE_ORDER_MS = 3 * 60 * 1000;
    const checkStaleOrders = () => {
      const now = Date.now();
      if (now - lastStaleSyncRef.current < 60_000) return;
      const hasStale = lojaPedidos.some((p) => {
        if (
          p.status === 'ENTREGUE' ||
          p.status === 'CANCELADO' ||
          p.status === 'DEVOLVIDO' ||
          p.status === 'NAO_DEVOLVIDO'
        ) {
          return false;
        }
        const refIso = p.updatedAt || p.createdAt;
        const refMs = Date.parse(refIso || '');
        return Number.isFinite(refMs) && now - refMs >= STALE_ORDER_MS;
      });
      if (hasStale) {
        lastStaleSyncRef.current = now;
        void onRefresh().catch(() => {});
      }
    };
    const intervalId = window.setInterval(checkStaleOrders, 30_000);
    return () => window.clearInterval(intervalId);
  }, [hasActiveOrders, lojaPedidos, onRefresh]);

  const handleChamarEntregadorClick = async (pedido: Pedido) => {
    if (
      pedido.status === 'AGUARDANDO_ENTREGADOR' ||
      Boolean(callingDriverMap[pedido.id]) ||
      Boolean(orderBusyById[pedido.id])
    ) {
      return;
    }
    const clickTs = Date.now();
    setCallingDriverMap((prev) => ({ ...prev, [pedido.id]: clickTs }));
    setDriverCallNoticeByPedido((prev) => ({
      ...prev,
      [pedido.id]: 'Entregador chamado! Aguardando ele aceitar.',
    }));
    setDispatchNowMs(clickTs);
    await runOrderAction(pedido.id, 'Chamar novamente', async () => {
      try {
        if (onChamarEntregador) {
          await onChamarEntregador(pedido.id);
        } else {
          await onUpdatePedidoStatus(pedido.id, 'AGUARDANDO_ENTREGADOR');
          onNotify?.('ok', 'Entregador chamado! Aguardando ele aceitar.');
        }
      } catch (err) {
        setCallingDriverMap((prev) => {
          const next = { ...prev };
          delete next[pedido.id];
          return next;
        });
        setDriverCallNoticeByPedido((prev) => {
          const next = { ...prev };
          delete next[pedido.id];
          return next;
        });
        throw err;
      }
    });
  };

  const handleConfirmDeletePedido = async () => {
    if (!deleteConfirmPedido || deletingPedidoId !== null) return;
    if (isPedidoLockedByAppDriver(deleteConfirmPedido)) {
      onNotify?.('err', LOJA_LOCKED_BY_DRIVER_ERROR);
      setDeleteConfirmPedido(null);
      return;
    }
    const targetId = deleteConfirmPedido.id;
    setDeletingPedidoId(targetId);
    try {
      await onDeletePedido(targetId);
      setDeleteConfirmPedido(null);
    } finally {
      setDeletingPedidoId(null);
    }
  };

  const maxSupermarketKg = platformRules.limitePesoSupermercadoKg;
  const weightRestrictedCats = platformRules.categoriasLimitePeso;
  const lojaIsAguaGas = isAguaEGasCategory(loja?.categoria);
  const lojaIsDelivery = isDeliveryCategory(loja?.categoria);
  const lojaIsDeliveryOwnDriver =
    !lojaIsAguaGas && Boolean(loja?.usaEntregadorProprio);
  const lojaUsesCustomOwnDelivery = lojaIsAguaGas || lojaIsDeliveryOwnDriver;
  const configIsAguaGas = isAguaEGasCategory(configCategoria);
  const configIsDelivery = isDeliveryCategory(configCategoria);
  const configIsFarmacia = isFarmaciaCategory(configCategoria);
  const configUsesCustomOwnDelivery = configIsAguaGas || configProprio;
  const isDeliveryMenuEnabled = isDeliveryCategory(
    configCategoria || loja?.categoria
  );
  const activeCommissionPct = lojaIsAguaGas
    ? AGUA_E_GAS_COMMISSION_PCT
    : platformRules.taxaLojaAppPct;
  const deliverySwitchCooldown = useMemo(
    () => getLojaDeliverySwitchCooldown(loja, scheduleClockNowMs),
    [loja, scheduleClockNowMs]
  );
  const podeTrocarEntregaAgora = !deliverySwitchCooldown.locked;
  const proximaTrocaEntregaTexto =
    deliverySwitchCooldown.nextAllowedLabel || 'daqui a 36 horas';

  const executeToggleDeliveryMode = async (nextOwnDriver: boolean) => {
    if (!loja || !onUpdateLojaConfig || lojaIsAguaGas) return;
    const currentOwn = Boolean(loja.usaEntregadorProprio);
    if (currentOwn === nextOwnDriver) return;
    setDeliverySwitchNotice(null);
    const nowBefore = Date.now();
    setScheduleClockNowMs(nowBefore);
    const liveCooldown = getLojaDeliverySwitchCooldown(loja, nowBefore);
    if (liveCooldown.locked) {
      const msg = `Troca travada por ${LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS} horas! Liberado em ${liveCooldown.remainingLabel} (até ${liveCooldown.nextAllowedLabel}). Só o ADM pode liberar antes.`;
      setDeliverySwitchNotice({ type: 'err', text: msg });
      onNotify?.('err', msg);
      return;
    }
    try {
      const updatedLoja = await onUpdateLojaConfig(loja.id, {
        usaEntregadorProprio: nextOwnDriver,
      });
      const nowAfter = Date.now();
      setScheduleClockNowMs(nowAfter);
      const savedCooldown = getLojaDeliverySwitchCooldown(
        updatedLoja ?? null,
        nowAfter
      );
      if (updatedLoja && !savedCooldown.locked) {
        const errMsg =
          'O modo foi alterado, mas a trava de 36 horas não foi confirmada pelo servidor. Atualize a tela e avise o ADM.';
        setDeliverySwitchNotice({ type: 'err', text: errMsg });
        onNotify?.('err', errMsg);
        return;
      }
      setConfigProprio(nextOwnDriver);
      if (savedCooldown.locked) {
        const okMsg = nextOwnDriver
          ? `Modo alterado para Entrega PRÓPRIA! Trava de ${LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS} horas ativada · Liberado em ${savedCooldown.remainingLabel}. Só o ADM pode liberar antes.`
          : `Modo alterado para Entrega do APP! Trava de ${LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS} horas ativada · Liberado em ${savedCooldown.remainingLabel}. Só o ADM pode liberar antes.`;
        setDeliverySwitchNotice({ type: 'ok', text: okMsg });
      } else {
        setDeliverySwitchNotice({
          type: 'ok',
          text: nextOwnDriver
            ? 'Modo alterado para Entrega PRÓPRIA! Recarregando status da trava...'
            : 'Modo alterado para Entrega do APP! Recarregando status da trava...',
        });
      }
    } catch (err: unknown) {
      const errMsg =
        err instanceof Error
          ? err.message
          : `Não foi possível trocar o modo de entrega. A trava de ${LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS} horas continua ativa.`;
      setDeliverySwitchNotice({ type: 'err', text: errMsg });
      onNotify?.('err', errMsg);
    }
  };

  const handleQuickToggleDeliveryMode = (nextOwnDriver: boolean) => {
    if (!loja || !onUpdateLojaConfig || lojaIsAguaGas) return;
    const currentOwn = Boolean(loja.usaEntregadorProprio);
    if (currentOwn === nextOwnDriver) return;
    setDeliverySwitchNotice(null);
    const nowClick = Date.now();
    setScheduleClockNowMs(nowClick);
    const liveCooldown = getLojaDeliverySwitchCooldown(loja, nowClick);
    if (liveCooldown.locked) {
      const msg = `Troca travada por ${LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS} horas! Liberado em ${liveCooldown.remainingLabel} (até ${liveCooldown.nextAllowedLabel}). Só o ADM pode liberar antes.`;
      setDeliverySwitchNotice({ type: 'err', text: msg });
      onNotify?.('err', msg);
      return;
    }
    setPendingDeliverySwitchOwnDriver(nextOwnDriver);
  };

  const configSaveInFlightRef = useRef(false);

  const handleSaveQuickOwnDeliveryFee = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loja || !onUpdateLojaConfig || configSaveInFlightRef.current) return;
    const parsedInicial = parseDecimalBr(configValorInicial);
    const parsedPorKm = parseDecimalBr(configValorPorKm);
    if (!Number.isFinite(parsedInicial) || parsedInicial < 0 || parsedInicial > 500) {
      setDeliverySwitchNotice({
        type: 'err',
        text: 'Informe um Frete inicial válido em R$ (entre R$ 0,00 e R$ 500,00).',
      });
      return;
    }
    if (!Number.isFinite(parsedPorKm) || parsedPorKm < 0 || parsedPorKm > 500) {
      setDeliverySwitchNotice({
        type: 'err',
        text: 'Informe um Valor por Km válido em R$ (entre R$ 0,00 e R$ 500,00).',
      });
      return;
    }
    const valorInicial = Math.round(parsedInicial * 100) / 100;
    const valorPorKm = Math.round(parsedPorKm * 100) / 100;
    configSaveInFlightRef.current = true;
    try {
      await onUpdateLojaConfig(loja.id, {
        valor_inicial: valorInicial,
        valor_por_km: valorPorKm,
        taxaEntregaModo: 'FIXO',
        taxaEntregaValor: valorInicial,
      });
      setDeliverySwitchNotice({
        type: 'ok',
        text: 'Frete de entrega própria atualizado com sucesso!',
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Erro ao atualizar frete de entrega própria.';
      setDeliverySwitchNotice({ type: 'err', text: msg });
      onNotify?.('err', msg);
    } finally {
      configSaveInFlightRef.current = false;
    }
  };

  const handleSaveLojaPesoConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loja || !onUpdateLojaConfig || configSaveInFlightRef.current) return;
    setConfigFeedback(null);
    const isRestricted = isSupermercadoCategory(
      configCategoria,
      weightRestrictedCats
    );
    const isAguaGasNext = isAguaEGasCategory(configCategoria);
    const isDeliveryNext = isDeliveryCategory(configCategoria);
    const nextProprio = isAguaGasNext ? true : configProprio;

    const nowSave = Date.now();
    setScheduleClockNowMs(nowSave);
    const liveCooldown = getLojaDeliverySwitchCooldown(loja, nowSave);
    if (
      !isAguaGasNext &&
      nextProprio !== Boolean(loja.usaEntregadorProprio) &&
      liveCooldown.locked
    ) {
      const msg = `Troca travada! Liberado em ${liveCooldown.remainingLabel} (em ${liveCooldown.nextAllowedLabel}). Só o ADM pode liberar antes das ${LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS} horas.`;
      setConfigFeedback({ type: 'err', text: msg });
      onNotify?.('err', msg);
      return;
    }

    const parsedLimit = Number(configLimitePeso.replace(',', '.'));
    const nextLimite =
      isRestricted && nextProprio
        ? Number.isFinite(parsedLimit) && parsedLimit > 0
          ? Math.round(parsedLimit * 100) / 100
          : null
        : isRestricted && !nextProprio
        ? maxSupermarketKg
        : null;

    const usesCustomFeeNext = isAguaGasNext || (isDeliveryNext && nextProprio);
    const parsedInicial = parseDecimalBr(configValorInicial);
    const parsedPorKm = parseDecimalBr(configValorPorKm);
    if (usesCustomFeeNext) {
      if (!Number.isFinite(parsedInicial) || parsedInicial < 0 || parsedInicial > 500) {
        setConfigFeedback({
          type: 'err',
          text: 'Informe um Frete inicial válido em R$ (entre R$ 0,00 e R$ 500,00).',
        });
        return;
      }
      if (!Number.isFinite(parsedPorKm) || parsedPorKm < 0 || parsedPorKm > 500) {
        setConfigFeedback({
          type: 'err',
          text: 'Informe um Valor por Km válido em R$ (entre R$ 0,00 e R$ 500,00).',
        });
        return;
      }
    }

    const valorInicial = Math.round(parsedInicial * 100) / 100;
    const valorPorKm = Math.round(parsedPorKm * 100) / 100;

    configSaveInFlightRef.current = true;
    try {
      const switchedDeliveryMode =
        !isAguaGasNext && nextProprio !== Boolean(loja.usaEntregadorProprio);
      const updatedLoja = await onUpdateLojaConfig(loja.id, {
        categoria: configCategoria.trim() || loja.categoria,
        categoriaOutro: '',
        usaEntregadorProprio: nextProprio,
        limitePesoKg: nextLimite,
        ...(usesCustomFeeNext
          ? {
              valor_inicial: valorInicial,
              valor_por_km: valorPorKm,
              taxaEntregaModo: 'FIXO',
              taxaEntregaValor: valorInicial,
            }
          : {}),
      });
      const nowAfter = Date.now();
      setScheduleClockNowMs(nowAfter);
      if (switchedDeliveryMode) {
        const savedCooldown = getLojaDeliverySwitchCooldown(
          updatedLoja ?? null,
          nowAfter
        );
        if (updatedLoja && !savedCooldown.locked) {
          setConfigFeedback({
            type: 'err',
            text: 'Configuração salva, mas a trava de 36 horas não foi confirmada pelo servidor. Atualize a tela e avise o ADM.',
          });
          return;
        }
      }
      setConfigFeedback({
        type: 'ok',
        text: isAguaGasNext
          ? 'Configuração de Água e Gás (entrega própria e frete) salva!'
          : isDeliveryNext && nextProprio
          ? 'Configuração de Entrega PRÓPRIA e frete salva!'
          : 'Configuração da loja, categoria e peso salva!',
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Erro ao salvar configuração da loja.';
      setConfigFeedback({ type: 'err', text: msg });
      onNotify?.('err', msg);
    } finally {
      configSaveInFlightRef.current = false;
    }
  };

  const parseDecimalBr = (raw: string): number => {
    const cleaned = String(raw || '')
      .replace(/R\$/gi, '')
      .replace(/\s+/g, '')
      .replace(',', '.')
      .trim();
    if (!cleaned) return NaN;
    return Number(cleaned);
  };

  const handleAddNewItemOpt = () => {
    const nome = newOptDraft.nome.trim();
    if (!nome) {
      setCardapioFeedback({
        type: 'err',
        text: 'Digite o nome da opção antes de adicionar.',
      });
      return;
    }
    const precoAdicional = parseDecimalBr(newOptDraft.precoAdicional);
    const pesoKg = parseDecimalBr(newOptDraft.pesoKg);
    setNewItemForm((f) => ({
      ...f,
      opcoesMontagem: [
        ...f.opcoesMontagem,
        {
          id: `opt-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          nome,
          precoAdicional:
            Number.isFinite(precoAdicional) && precoAdicional >= 0
              ? Math.round(precoAdicional * 100) / 100
              : 0,
          pesoKg:
            Number.isFinite(pesoKg) && pesoKg > 0
              ? Math.round(pesoKg * 1000) / 1000
              : 0,
        },
      ],
    }));
    setNewOptDraft({ nome: '', precoAdicional: '0', pesoKg: '0.1' });
    setCardapioFeedback(null);
  };

  const handleAddEditItemOpt = () => {
    if (!editItemForm) return;
    const nome = editOptDraft.nome.trim();
    if (!nome) {
      setCardapioFeedback({
        type: 'err',
        text: 'Digite o nome da opção antes de adicionar.',
      });
      return;
    }
    const precoAdicional = parseDecimalBr(editOptDraft.precoAdicional);
    const pesoKg = parseDecimalBr(editOptDraft.pesoKg);
    setEditItemForm((prev) =>
      prev
        ? {
            ...prev,
            opcoesMontagem: [
              ...prev.opcoesMontagem,
              {
                id: `opt-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                nome,
                precoAdicional:
                  Number.isFinite(precoAdicional) && precoAdicional >= 0
                    ? Math.round(precoAdicional * 100) / 100
                    : 0,
                pesoKg:
                  Number.isFinite(pesoKg) && pesoKg > 0
                    ? Math.round(pesoKg * 1000) / 1000
                    : 0,
              },
            ],
          }
        : prev
    );
    setEditOptDraft({ nome: '', precoAdicional: '0', pesoKg: '0.1' });
    setCardapioFeedback(null);
  };

  const persistCardapioList = async (
    nextList: MenuItem[],
    successMsg: string
  ): Promise<boolean> => {
    const prevList = cardapioDraft;
    if (!loja || !onUpdateLojaConfig) {
      setCardapioFeedback({
        type: 'err',
        text: 'Não foi possível salvar no servidor agora. Tente novamente.',
      });
      onNotify?.(
        'err',
        'Não foi possível salvar no servidor agora. Tente novamente.'
      );
      return false;
    }
    setCardapioFeedback(null);
    setCardapioSaving(true);
    try {
      await onUpdateLojaConfig(loja.id, { cardapio: nextList });
      setCardapioDraft(nextList);
      setCardapioFeedback({ type: 'ok', text: successMsg });
      onNotify?.('ok', successMsg);
      return true;
    } catch (err: unknown) {
      setCardapioDraft(prevList);
      const msg =
        err instanceof Error
          ? err.message
          : 'Não foi possível salvar o produto. Tente novamente.';
      setCardapioFeedback({ type: 'err', text: msg });
      onNotify?.('err', msg);
      return false;
    } finally {
      setCardapioSaving(false);
    }
  };

  const handleAddCardapioItem = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setCardapioFeedback(null);
    const nome = newItemForm.nome.trim();
    const preco = parseDecimalBr(newItemForm.preco);
    const peso = parseDecimalBr(newItemForm.pesoKg);
    if (!nome) {
      setCardapioFeedback({
        type: 'err',
        text: 'Informe o nome do produto para adicionar ao cardápio.',
      });
      return;
    }
    if (!Number.isFinite(preco) || preco <= 0) {
      setCardapioFeedback({
        type: 'err',
        text: 'Informe um preço válido maior que zero (ex: 25,90).',
      });
      return;
    }

    const resolvedMenuCat = isDeliveryMenuEnabled
      ? cleanMenuCategoryName(newItemForm.categoriaCardapio)
      : '';
    if (isDeliveryMenuEnabled && !resolvedMenuCat) {
      setCardapioFeedback({
        type: 'err',
        text: 'Escolha ou crie uma categoria para o produto (ex: Marmitas, Bebidas, Sobremesas).',
      });
      return;
    }

    const item: MenuItem = {
      id: `item-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      nome,
      descricao: newItemForm.descricao.trim() || 'Item do cardápio da loja.',
      preco: Math.round(preco * 100) / 100,
      ...(resolvedMenuCat ? { categoriaCardapio: resolvedMenuCat } : {}),
      pesoKg:
        Number.isFinite(peso) && peso > 0 ? Math.round(peso * 1000) / 1000 : 0,
      imagemUrl: newItemForm.imagemUrl.trim() || undefined,
      modoMontagem: newItemForm.modoMontagem,
      opcoesMontagem:
        newItemForm.modoMontagem === 'CLIENTE_MONTA'
          ? newItemForm.opcoesMontagem
          : [],
    };
    const nextList = [...cardapioDraft, item];
    const saved = await persistCardapioList(
      nextList,
      resolvedMenuCat
        ? `"${nome}" adicionado na categoria "${resolvedMenuCat}"!`
        : `"${nome}" adicionado e publicado no cardápio!`
    );
    if (saved) {
      if (resolvedMenuCat) registerMenuCategory(resolvedMenuCat);
      setNewItemForm((prev) => ({
        nome: '',
        descricao: '',
        preco: '',
        categoriaCardapio: resolvedMenuCat || prev.categoriaCardapio,
        pesoKg: '0.5',
        imagemUrl: '',
        modoMontagem: 'MONTADO',
        opcoesMontagem: [],
      }));
    }
  };

  const handleStartEditCardapioItem = (item: MenuItem) => {
    setCardapioFeedback(null);
    setEditingItemId(item.id);
    setEditItemForm({
      nome: item.nome || '',
      descricao: item.descricao || '',
      preco: String(item.preco ?? '').replace('.', ','),
      categoriaCardapio: cleanMenuCategoryName(item.categoriaCardapio || ''),
      pesoKg: String(item.pesoKg ?? 0).replace('.', ','),
      imagemUrl: item.imagemUrl || '',
      modoMontagem: item.modoMontagem === 'CLIENTE_MONTA' ? 'CLIENTE_MONTA' : 'MONTADO',
      opcoesMontagem: Array.isArray(item.opcoesMontagem)
        ? item.opcoesMontagem.map((op) => ({ ...op }))
        : [],
    });
    setEditOptDraft({ nome: '', precoAdicional: '0', pesoKg: '0.1' });
  };

  const handleCancelEditCardapioItem = () => {
    setEditingItemId(null);
    setEditItemForm(null);
    setCardapioFeedback(null);
  };

  const handleSaveEditCardapioItem = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!editingItemId || !editItemForm) return;
    setCardapioFeedback(null);
    const nome = editItemForm.nome.trim();
    const preco = parseDecimalBr(editItemForm.preco);
    const peso = parseDecimalBr(editItemForm.pesoKg);
    if (!nome) {
      setCardapioFeedback({
        type: 'err',
        text: 'Informe o nome do produto para salvar a edição.',
      });
      return;
    }
    if (!Number.isFinite(preco) || preco <= 0) {
      setCardapioFeedback({
        type: 'err',
        text: 'Informe um preço válido maior que zero (ex: 25,90).',
      });
      return;
    }
    const resolvedMenuCat = isDeliveryMenuEnabled
      ? cleanMenuCategoryName(editItemForm.categoriaCardapio)
      : '';
    if (isDeliveryMenuEnabled && !resolvedMenuCat) {
      setCardapioFeedback({
        type: 'err',
        text: 'Escolha ou crie uma categoria para o produto (ex: Marmitas, Bebidas, Sobremesas).',
      });
      return;
    }

    const nextList = cardapioDraft.map((it) =>
      it.id === editingItemId
        ? {
            ...it,
            nome,
            descricao: editItemForm.descricao.trim() || 'Item do cardápio da loja.',
            preco: Math.round(preco * 100) / 100,
            ...(resolvedMenuCat ? { categoriaCardapio: resolvedMenuCat } : {}),
            pesoKg:
              Number.isFinite(peso) && peso > 0
                ? Math.round(peso * 1000) / 1000
                : 0,
            imagemUrl: editItemForm.imagemUrl.trim() || undefined,
            modoMontagem: editItemForm.modoMontagem,
            opcoesMontagem:
              editItemForm.modoMontagem === 'CLIENTE_MONTA'
                ? editItemForm.opcoesMontagem
                : [],
          }
        : it
    );
    const saved = await persistCardapioList(
      nextList,
      resolvedMenuCat
        ? `"${nome}" atualizado na categoria "${resolvedMenuCat}"!`
        : `"${nome}" atualizado no cardápio!`
    );
    if (saved) {
      if (resolvedMenuCat) registerMenuCategory(resolvedMenuCat);
      setEditingItemId(null);
      setEditItemForm(null);
    }
  };

  const handleTogglePauseCardapioItem = async (item: MenuItem) => {
    const nextPaused = !item.pausado;
    const nextList = cardapioDraft.map((it) =>
      it.id === item.id ? { ...it, pausado: nextPaused ? true : false } : it
    );
    await persistCardapioList(
      nextList,
      nextPaused
        ? `"${item.nome}" pausado e ocultado do cardápio dos clientes.`
        : `"${item.nome}" despausado e já voltou ao cardápio dos clientes!`
    );
  };

  const handleDeleteCardapioItem = async (itemId: string, itemNome: string) => {
    if (editingItemId === itemId) {
      setEditingItemId(null);
      setEditItemForm(null);
    }
    const nextList = cardapioDraft.filter((it) => it.id !== itemId);
    await persistCardapioList(nextList, `"${itemNome}" removido do cardápio.`);
  };

  const handleSaveCardapio = async () => {
    await persistCardapioList(
      cardapioDraft,
      'Cardápio atualizado e publicado com sucesso!'
    );
  };

  const handleGenerateReturnCode = async (pedidoId: number) => {
    setReturnCodeBusyId(pedidoId);
    try {
      await apiFetch(`/api/pedidos/${pedidoId}/gerar-codigo-devolucao`, {
        method: 'POST',
      });
      await onRefresh();
      onNotify?.(
        'ok',
        `Código de devolução de 4 dígitos gerado para o Pedido #${pedidoId}!`
      );
    } catch (err: unknown) {
      onNotify?.(
        'err',
        err instanceof Error
          ? err.message
          : 'Erro ao gerar código de devolução.'
      );
    } finally {
      setReturnCodeBusyId(null);
    }
  };

  const handleSendChatMessage = async (payload: {
    pedidoId: number;
    remetenteTipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
    remetenteNome: string;
    mensagem: string;
  }) => {
    try {
      await apiFetch(`/api/pedidos/${payload.pedidoId}/mensagens`, {
        method: 'POST',
        body: JSON.stringify({
          remetenteTipo: payload.remetenteTipo,
          remetenteNome: payload.remetenteNome,
          mensagem: payload.mensagem,
        }),
      });
      await onRefresh();
    } catch (err: unknown) {
      onNotify?.(
        'err',
        err instanceof Error ? err.message : 'Erro ao enviar mensagem.'
      );
    }
  };

  if (!loja) {
    const handleRetryLoadStore = async () => {
      setRetryingLoad(true);
      try {
        if (onRefreshSession) {
          await onRefreshSession();
        } else {
          await onRefresh();
        }
      } finally {
        setRetryingLoad(false);
      }
    };

    const handleSubmitLinkStore = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!onTryLinkStore) return;
      setLinkBusy(true);
      setLinkFeedback(null);
      try {
        const res = await onTryLinkStore({
          phone: linkPhone,
          email: linkEmail || userEmail || '',
          lojaNome: linkLojaNome,
        });
        if (res.status === 'linked') {
          setLinkFeedback({
            type: 'ok',
            text: `Loja "${res.lojaNome}" vinculada com sucesso! Abrindo seu painel...`,
          });
          onNotify?.('ok', `Loja "${res.lojaNome}" vinculada!`);
          if (onRefreshSession) {
            await onRefreshSession();
          } else {
            await onRefresh();
          }
        } else if (res.status === 'needs_support') {
          setLinkFeedback({
            type: 'warn',
            text: `Encontramos a loja "${res.lojaNome}"${
              res.maskedEmail ? ` (e-mail cadastrado: ${res.maskedEmail})` : ''
            }. Seu pedido de vínculo foi enviado para a BTM aprovar dentro do sistema.`,
          });
        } else if (res.status === 'not_found') {
          setLinkFeedback({
            type: 'err',
            text: 'Não encontramos uma loja com esse telefone ou e-mail. Confira os dados, crie sua loja ou abra um chamado de suporte pelo app.',
          });
        } else {
          setLinkFeedback({
            type: 'err',
            text: res.message,
          });
        }
      } finally {
        setLinkBusy(false);
      }
    };

    const isLoadingInitial = !loadError && (busy || retryingLoad);

    return (
      <div className="min-h-[82vh] pb-8 bg-[#FFF7F1]">
        <div className="bg-[#FF6A00] text-white pt-3 pb-6 px-4 sm:px-6 rounded-b-3xl shadow-md shadow-[#FF6A00]/15">
          <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={BTMFOOD_ICON_LOJA_URL}
                alt="BTM Para seus Negócios"
                className="w-11 h-11 object-contain drop-shadow-sm shrink-0"
              />
              <div className="min-w-0">
                <p className="text-sm font-black text-white truncate">
                  BTM Para seus Negócios
                </p>
                {userEmail && (
                  <p className="text-[11px] font-medium text-white/85 truncate">
                    {userEmail}
                  </p>
                )}
              </div>
            </div>
            {onSignOut && (
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="h-9 px-3 rounded-xl bg-white/18 hover:bg-white/28 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sair
              </button>
            )}
          </div>
        </div>

        <div className="max-w-xl mx-auto px-4 pt-6">
          {isLoadingInitial ? (
            <div className="bg-white rounded-3xl border border-[#FFD6BA] shadow-sm p-8 text-center space-y-3">
              <RefreshCw className="w-8 h-8 text-[#FF6A00] animate-spin mx-auto" />
              <h2 className="text-base font-black text-neutral-900">
                Carregando sua loja...
              </h2>
              <p className="text-xs text-neutral-500">
                Estamos buscando seus dados com segurança.
              </p>
            </div>
          ) : loadError ? (
            <div className="bg-white rounded-3xl border-2 border-amber-200 shadow-sm p-6 text-center space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
                <WifiOff className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h1 className="text-lg font-black text-neutral-900 leading-tight">
                  Não consegui carregar sua loja, tenta de novo
                </h1>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Pode ser falha momentânea de internet. Sua loja e seus dados
                  não foram apagados.
                </p>
              </div>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => void handleRetryLoadStore()}
                  disabled={retryingLoad}
                  className="w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-black inline-flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/20 cursor-pointer disabled:opacity-60"
                >
                  <RefreshCw
                    className={`w-4 h-4 ${retryingLoad ? 'animate-spin' : ''}`}
                  />
                  Tentar de novo
                </button>
                <button
                  type="button"
                  onClick={() => onOpenSupport(userEmail || 'Lojista')}
                  className="w-full h-11 rounded-2xl bg-[#FFF3E8] hover:bg-[#FFE6D1] border border-[#FFD0AD] text-[#CC5200] text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Abrir chamado de suporte pelo app
                </button>
                {onSignOut && (
                  <button
                    type="button"
                    onClick={() => void onSignOut()}
                    className="w-full h-11 rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Sair e entrar com outra conta
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#FFD6BA] shadow-sm p-6 space-y-5">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-2xl bg-[#FFF0E5] text-[#FF6A00] flex items-center justify-center mx-auto">
                  <Store className="w-7 h-7" />
                </div>
                <h1 className="text-xl font-black text-neutral-900 leading-tight">
                  Você ainda não tem uma loja aqui
                </h1>
                <p className="text-xs text-neutral-600 leading-relaxed max-w-sm mx-auto">
                  {userEmail
                    ? `A conta ${userEmail} ainda não está ligada a uma loja. Crie sua loja agora ou vincule um cadastro existente.`
                    : 'Esta conta ainda não está ligada a uma loja. Escolha como deseja continuar.'}
                </p>
              </div>

              <div className="space-y-2.5">
                {onStartStoreSignup && (
                  <button
                    type="button"
                    onClick={() => void onStartStoreSignup()}
                    className="w-full h-13 py-3.5 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-black inline-flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 cursor-pointer active:scale-[0.99] transition-all"
                  >
                    <PlusCircle className="w-5 h-5 shrink-0" />
                    Criar minha loja
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setLinkModalOpen((v) => !v);
                    setLinkFeedback(null);
                  }}
                  className="w-full h-12 px-4 rounded-2xl bg-[#FFF3E8] hover:bg-[#FFE6D1] border border-[#FFD0AD] text-[#CC5200] text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Link2 className="w-4 h-4 shrink-0" />
                  Já tenho loja, vincular minha conta
                </button>

                {linkModalOpen && (
                  <form
                    onSubmit={handleSubmitLinkStore}
                    className="rounded-2xl bg-[#FFF9F4] border border-[#FFDCC2] p-4 space-y-3"
                  >
                    <p className="text-xs font-extrabold text-neutral-800">
                      Informe os dados usados no cadastro da sua loja:
                    </p>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-700">
                        Telefone da loja
                      </label>
                      <input
                        type="tel"
                        value={linkPhone}
                        onChange={(e) => setLinkPhone(e.target.value)}
                        placeholder="(28) 99999-9999"
                        className="w-full h-10 px-3 rounded-xl bg-white border border-[#FFD6BA] text-sm font-medium focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-700">
                        E-mail do dono / loja
                      </label>
                      <input
                        type="email"
                        value={linkEmail}
                        onChange={(e) => setLinkEmail(e.target.value)}
                        placeholder="dono@minhaloja.com"
                        className="w-full h-10 px-3 rounded-xl bg-white border border-[#FFD6BA] text-sm font-medium focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-700">
                        Nome da loja (opcional)
                      </label>
                      <input
                        type="text"
                        value={linkLojaNome}
                        onChange={(e) => setLinkLojaNome(e.target.value)}
                        placeholder="Ex: Pizzaria do João"
                        className="w-full h-10 px-3 rounded-xl bg-white border border-[#FFD6BA] text-sm font-medium focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={linkBusy || (!linkPhone.trim() && !linkEmail.trim())}
                      className="w-full h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-black inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {linkBusy ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Search className="w-4 h-4" />
                      )}
                      {linkBusy ? 'Procurando sua loja...' : 'Buscar e vincular loja'}
                    </button>

                    {linkFeedback && (
                      <div
                        className={`rounded-xl p-3 text-xs font-semibold space-y-2 ${
                          linkFeedback.type === 'ok'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : linkFeedback.type === 'warn'
                            ? 'bg-amber-50 text-amber-900 border border-amber-200'
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        <p className="leading-relaxed">{linkFeedback.text}</p>
                      </div>
                    )}
                  </form>
                )}

                {onSignOut && (
                  <button
                    type="button"
                    onClick={() => void onSignOut()}
                    className="w-full h-11 px-4 rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <LogOut className="w-4 h-4 shrink-0" />
                    Sair e entrar com outra conta
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onOpenSupport(userEmail || 'Lojista')}
                  className="w-full h-11 px-4 rounded-2xl bg-[#FFF3E8] hover:bg-[#FFE6D1] border border-[#FFD0AD] text-[#CC5200] text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  Abrir chamado de suporte pelo app
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  const pedidosAtivosOutros = pedidosProntosOuHistorico.filter(
    (p) =>
      p.status === 'PRONTO' ||
      p.status === 'AGUARDANDO_ENTREGADOR' ||
      p.status === 'EM_ENTREGA'
  );
  const pedidosHistoricoFinalizados = pedidosProntosOuHistorico.filter(
    (p) =>
      p.status !== 'PRONTO' &&
      p.status !== 'AGUARDANDO_ENTREGADOR' &&
      p.status !== 'EM_ENTREGA'
  );
  const totalPedidosAtivos =
    pedidosNovos.length +
    pedidosAceitos.length +
    pedidosAtivosOutros.length;
  const totalPedidosAcaoUrgente = pedidosNovos.length;

  const currentPageMeta: Record<
    Exclude<typeof activeSection, 'home'>,
    { title: string; subtitle: string }
  > = {
    pedidos: {
      title: `Pedidos (${lojaPedidos.length})`,
      subtitle:
        totalPedidosAtivos > 0
          ? `${totalPedidosAtivos} em andamento · Atualização em tempo real`
          : 'Acompanhe e gerencie os pedidos da loja',
    },
    horario: {
      title: 'Horário da Loja',
      subtitle: 'Defina o horário de abrir e fechar de cada dia da semana',
    },
    cardapio: {
      title: `Cardápio (${cardapioDraft.length})`,
      subtitle: 'Adicione, edite preços e organize seus produtos',
    },
    entrega: {
      title: 'Entrega e Frete',
      subtitle: loja.usaEntregadorProprio
        ? 'Entrega PRÓPRIA ativa · Configure valor inicial e por km'
        : 'Entrega do APP ativa · Alterne o modo de entrega',
    },
    taxas: {
      title: 'Financeiro',
      subtitle: `A receber ${formatBRL(loja.saldoReceber)} · Extrato e repasses`,
    },
    clima: {
      title: 'Clima Sincronizado',
      subtitle: 'Condição climática sincronizada na região da loja',
    },
    perfil: {
      title: 'Perfil da Loja',
      subtitle: `${loja.nome} · Endereço, categoria, PIX e dados`,
    },
    minhas_lojas: {
      title: 'Minhas Lojas',
      subtitle: 'Troque de cidade ou adicione outra loja da sua rede',
    },
  };

  const lojaScheduleConfigured = hasConfiguredLojaSchedule(loja.horariosSemana);
  const lojaWithinScheduleNow = lojaScheduleConfigured
    ? isWithinLojaSchedule(loja.horariosSemana, new Date(scheduleClockNowMs))
    : true;
  const lojaTodayScheduleLabel = getTodayLojaScheduleLabel(
    loja.horariosSemana,
    new Date(scheduleClockNowMs)
  );
  const activePauseReason = !loja.ativa
    ? localPauseReason || loja.pausaMotivo || null
    : null;

  const freteAtualHome = getLojaFreteProprio(loja);
  const storeMaintenance = resolveMaintenanceForLocation(maintenanceConfig, {
    city: loja.cidade,
    state: loja.estado,
    addressText: loja.endereco,
  });
  const hasActiveStoreOrders = lojaPedidos.some((p) =>
    isOrderInProgressStatus(p.status)
  );

  if (storeMaintenance.inMaintenance && !hasActiveStoreOrders) {
    return (
      <div className="min-h-[calc(100vh-56px)] w-full bg-[#FFF6EE] flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-md w-full bg-white rounded-3xl border border-[#FFD6BA] shadow-xl p-6 sm:p-8 text-center space-y-5">
          <div className="flex flex-col items-center gap-3">
            <img
              src={BTMFOOD_ICON_LOJA_URL}
              alt="BTMFood Loja"
              className="w-18 h-18 rounded-2xl object-contain p-2 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-md"
            />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-extrabold">
              <Wrench className="w-3.5 h-3.5" />
              Em manutenção
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-xl sm:text-2xl font-black text-neutral-900 leading-tight">
              {storeMaintenance.scope === 'CITY' && storeMaintenance.cityName
                ? `Manutenção em ${storeMaintenance.cityName}`
                : storeMaintenance.scope === 'STATE' && storeMaintenance.stateCode
                ? `Manutenção em ${storeMaintenance.stateCode}`
                : 'BTMFood em manutenção'}
            </h1>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {storeMaintenance.message}
            </p>
            <p className="text-xs font-semibold text-neutral-500 pt-1">
              Novos pedidos estão pausados nesta região e voltam automaticamente assim que a manutenção terminar.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={
        activeSection === 'home'
          ? 'bg-[#FFF9F5] min-h-[calc(100vh-56px)]'
          : 'pb-8 bg-[#FFF9F5] min-h-[calc(100vh-56px)]'
      }
    >
      {storeMaintenance.inMaintenance && hasActiveStoreOrders && (
        <div className="w-full bg-amber-50 border-b border-amber-300 px-3.5 py-2.5">
          <div className="max-w-5xl mx-auto flex items-start gap-2.5 text-amber-950">
            <Wrench className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
            <div className="min-w-0 text-xs leading-snug">
              <p className="font-extrabold">
                Manutenção ativa — novos pedidos estão pausados na sua região.
              </p>
              <p className="mt-0.5">{storeMaintenance.message}</p>
              <p className="mt-0.5 text-[11px] font-semibold text-amber-800">
                Finalize normalmente os pedidos já em andamento.
              </p>
            </div>
          </div>
        </div>
      )}
      {activeSection === 'home' ? (
        <div className="relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-b from-[#FFE6D1] via-[#FFF4EA] to-[#FFEDE0]">
          {/* Imagem representativa de fundo (delivery / lanche / moto) com filtro laranja suave */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
          >
            <img
              src={lojaDeliveryBackdrop}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center scale-[1.02]"
            />
            {/* Filtro laranja suave + véu claro translúcido para manter leitura perfeita */}
            <div className="absolute inset-0 bg-[#FF6A00]/22" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#FFF3E8]/68 via-[#FFF6EE]/76 to-[#FFF4EA]/86 backdrop-blur-[1px]" />
          </div>

          <div className="relative z-10 pb-8">
            {/* Cabeçalho Principal Laranja Profissional */}
            <div className="bg-gradient-to-br from-[#FF6A00]/96 via-[#F25600]/96 to-[#CC3E00]/96 backdrop-blur-xs text-white pt-3 pb-5 sm:pb-6 px-3.5 sm:px-6 rounded-b-[28px] shadow-xl shadow-black/15 border-b border-white/15">
              <div className="max-w-5xl mx-auto space-y-3.5">
                {/* Faixa informativa da cidade atual (sem botão, não clicável) */}
                <div className="flex items-center gap-2 bg-black/25 border border-white/20 rounded-2xl px-3 py-2">
                  <MapPin className="w-3.5 h-3.5 text-white shrink-0" />
                  <p className="text-[11px] sm:text-xs font-bold text-white/95 truncate">
                    Você está em{' '}
                    <strong className="font-extrabold text-white">
                      {loja.cidade?.trim() || loja.nome}
                    </strong>
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-white/15 border border-white/30 p-1.5 flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
                      {isSafeImageSrc(loja.imagemUrl) ? (
                        <img
                          src={loja.imagemUrl}
                          alt={loja.nome}
                          className="w-full h-full object-cover rounded-xl"
                        />
                      ) : (
                        <img
                          src={BTMFOOD_ICON_LOJA_URL}
                          alt="BTM Para seus Negócios"
                          className="w-full h-full object-contain drop-shadow-sm"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h1 className="text-lg sm:text-2xl font-extrabold text-white truncate leading-tight">
                        {loja.nome}
                      </h1>
                      <p className="text-[11px] font-semibold text-white/90 truncate mt-0.5">
                        {loja.ativa
                          ? 'Loja online'
                          : 'Loja pausada · Use o botão abaixo para abrir'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Resumo Rápido de Saldos e Fila (Cartão Premium A receber + Ativos agora) */}
                <div className="grid grid-cols-12 gap-2.5 sm:gap-3 pt-3 border-t border-white/20">
                  {/* Card "A receber" em visual de cartão premium laranja */}
                  <div className="col-span-7 relative overflow-hidden text-left rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 bg-gradient-to-br from-[#FF8F26] via-[#FF5E00] to-[#B83200] border-2 border-white/80 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.45)] ring-1 ring-black/15 min-w-0 flex flex-col justify-between h-full">
                    {/* Reflexos sutis de cartão premium */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 -right-8 w-28 h-28 rounded-full bg-white/25 blur-xl"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-10 -left-8 w-28 h-28 rounded-full bg-black/25 blur-lg"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/15 via-white/10 to-white/20"
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="text-[11px] sm:text-xs uppercase tracking-wider text-white/95 font-black truncate">
                        A receber
                      </span>
                      <div className="w-8 h-8 rounded-xl bg-black/85 border border-white/30 text-[#FF8533] flex items-center justify-center shadow-sm shrink-0">
                        <Wallet className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="relative z-10 mt-2">
                      <p className="text-lg sm:text-2xl font-black text-white font-mono-num tabular-nums tracking-tight drop-shadow-xs truncate leading-tight">
                        {formatBRL(loja.saldoReceber)}
                      </p>
                      {toCents(loja.saldoDevedor) > 0 && (
                        <p className="mt-1 inline-flex items-center gap-1 rounded-md bg-black/45 border border-amber-300/60 px-2 py-0.5 text-[10px] font-extrabold text-amber-200 font-mono-num">
                          Taxa a descontar: -{formatBRL(loja.saldoDevedor)}
                        </p>
                      )}
                      <div
                        aria-hidden="true"
                        className="mt-2 h-1 w-10 rounded-full bg-white/85"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigateToSection('pedidos')}
                    className="col-span-5 text-left bg-black/75 hover:bg-black/85 backdrop-blur-xs border border-white/25 rounded-2xl px-3.5 py-3.5 sm:px-4 sm:py-4 text-white shadow-lg shadow-black/25 transition-colors min-w-0 flex flex-col justify-between h-full cursor-pointer"
                  >
                    <p className="text-[11px] sm:text-xs text-white/85 font-bold truncate">
                      Ativos agora
                    </p>
                    <p className="text-lg sm:text-2xl font-black text-white font-mono-num tabular-nums mt-2 leading-tight">
                      {totalPedidosAtivos}
                      <span className="block sm:inline text-[11px] sm:text-xs font-semibold text-[#FF8533] sm:ml-1.5">
                        {totalPedidosAtivos === 1 ? 'pedido' : 'pedidos'}
                      </span>
                    </p>
                  </button>
                </div>
              </div>
            </div>

            {/* Conteúdo Central da Tela Inicial — Limpo, Laranja e Compatível com Celular */}
            <div className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-4 sm:pt-5 space-y-4 w-full overflow-x-clip">
              {/* Controle Principal: PAUSAR LOJA / ABRIR LOJA + Cronômetro de Inatividade (15 min) */}
              <div
                className={`rounded-3xl p-4 sm:p-5 bg-white/95 backdrop-blur-xs shadow-lg space-y-3.5 transition-colors ${
                  loja.ativa
                    ? 'border-2 border-[#FF6A00]/45 shadow-black/10'
                    : 'border-2 border-red-500 shadow-red-500/15'
                }`}
              >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-3 h-3 rounded-full shrink-0 ${
                      loja.ativa ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'
                    }`}
                  />
                  <p className="text-sm sm:text-base font-extrabold text-neutral-900">
                    {loja.ativa ? 'Loja Aberta' : 'Loja Pausada'}
                  </p>
                  {loja.ativa && loja.abertaForaDoHorario && (
                    <span className="px-2 py-0.5 rounded-lg bg-[#FFF0E6] border border-[#FF6A00]/40 text-[#CC5200] text-[11px] font-extrabold">
                      Fora do horário normal
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => void requestProtectedSection('horario')}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FF6A00] hover:text-[#E55F00] bg-[#FFF5EE] hover:bg-[#FFE6D4] border border-[#FFC69E] px-3 py-1.5 rounded-xl cursor-pointer transition-colors max-w-full"
                >
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{lojaTodayScheduleLabel}</span>
                  <Lock className="w-3 h-3 text-[#FF6A00]/75 shrink-0" />
                </button>
              </div>

              {!loja.ativa && activePauseReason && (
                <div className="rounded-2xl px-4 py-3 bg-white border-2 border-red-500 text-red-700 flex items-start gap-2.5 text-xs sm:text-sm font-bold">
                  <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="font-extrabold text-red-700 leading-snug">
                      {activePauseReason}
                    </p>
                    <p className="text-[11px] text-neutral-600 font-semibold mt-0.5">
                      Para voltar a receber pedidos, aperte em ABRIR LOJA abaixo.
                    </p>
                  </div>
                </div>
              )}

              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  if (loja.ativa) {
                    void handlePauseLoja();
                  } else {
                    handleRequestOpenLoja();
                  }
                }}
                className={`w-full min-h-[58px] py-3.5 px-5 rounded-2xl text-base sm:text-lg font-black tracking-wide flex items-center justify-center gap-2.5 transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer ${
                  loja.ativa
                    ? 'bg-white hover:bg-red-50/60 border-2 border-red-500 text-red-600 shadow-xs'
                    : 'bg-gradient-to-r from-[#FF6A00] via-[#FF5E00] to-[#E64D00] hover:from-[#F25C00] hover:to-[#D94500] text-white shadow-lg shadow-[#FF6A00]/30'
                }`}
              >
                {loja.ativa ? (
                  <>
                    <PauseCircle className="w-6 h-6 text-red-600 shrink-0" />
                    <span>PAUSAR LOJA</span>
                  </>
                ) : (
                  <>
                    <PlayCircle className="w-6 h-6 text-white shrink-0" />
                    <span>ABRIR LOJA</span>
                  </>
                )}
              </button>

              {loja.ativa ? (
                (() => {
                  const totalDurationMs = Math.max(
                    60_000,
                    inactivityDurationMin * 60 * 1000
                  );
                  const progressRatio = Math.max(
                    0,
                    Math.min(1, inactivityRemainingMs / totalDurationMs)
                  );
                  const isAlertZone =
                    inactivityRemainingMs <=
                    Math.min(2 * 60 * 1000, Math.round(totalDurationMs * 0.2));
                  return (
                    <div
                      data-inactivity-control="true"
                      className={`rounded-2xl px-3.5 sm:px-4 py-3.5 border space-y-3 transition-colors ${
                        isAlertZone
                          ? 'bg-red-50/70 border-2 border-red-500 text-red-900'
                          : 'bg-[#FFF9F4] border-[#FFD6BA] text-neutral-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-extrabold flex items-center gap-1.5 text-neutral-900">
                            <Clock
                              className={`w-4 h-4 shrink-0 ${
                                inactivityTimerPaused
                                  ? 'text-amber-600'
                                  : isAlertZone
                                  ? 'text-red-600'
                                  : 'text-[#FF6A00]'
                              }`}
                            />
                            <span className="truncate">
                              Fechamento por inatividade
                              {inactivityTimerPaused ? ' (Pausado)' : ''}
                            </span>
                          </p>
                          <p className="text-[11px] text-neutral-600 mt-0.5 leading-snug">
                            {inactivityTimerPaused ? (
                              <>
                                Cronômetro <strong className="text-amber-800">pausado</strong> · Toque em Play para retomar a contagem
                              </>
                            ) : (
                              <>
                                Fecha automaticamente em{' '}
                                <strong className="font-mono-num text-neutral-900">
                                  {formatLojaCountdownMMSS(inactivityRemainingMs)}
                                </strong>{' '}
                                sem atividade (limite: {inactivityDurationMin} min)
                              </>
                            )}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={handleTogglePauseInactivityTimer}
                            aria-label={
                              inactivityTimerPaused
                                ? 'Retomar contagem de inatividade'
                                : 'Pausar contagem de inatividade'
                            }
                            title={
                              inactivityTimerPaused
                                ? 'Play — Retomar contador'
                                : 'Pause — Pausar contador'
                            }
                            className={`h-10 px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border-2 transition-all active:scale-95 cursor-pointer shadow-2xs ${
                              inactivityTimerPaused
                                ? 'bg-emerald-600 hover:bg-emerald-700 border-emerald-700 text-white'
                                : 'bg-white hover:bg-amber-50 border-amber-400 text-amber-800'
                            }`}
                          >
                            {inactivityTimerPaused ? (
                              <>
                                <PlayCircle className="w-4 h-4 shrink-0" />
                                <span>Play</span>
                              </>
                            ) : (
                              <>
                                <PauseCircle className="w-4 h-4 shrink-0" />
                                <span>Pause</span>
                              </>
                            )}
                          </button>
                          <div
                            className={`px-3 py-1.5 rounded-xl font-mono-num tabular-nums text-lg sm:text-xl font-black shrink-0 ${
                              inactivityTimerPaused
                                ? 'bg-amber-500 text-white shadow-xs'
                                : isAlertZone
                                ? 'bg-red-600 text-white shadow-xs'
                                : 'bg-[#FF6A00] text-white shadow-xs shadow-[#FF6A00]/25'
                            }`}
                          >
                            {formatLojaCountdownMMSS(inactivityRemainingMs)}
                          </div>
                        </div>
                      </div>

                      {/* Barrinha laranja correndo com botões - e + para diminuir/aumentar o tempo */}
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => handleAdjustInactivityMinutes(-1)}
                          disabled={
                            inactivityDurationMin <= LOJA_INACTIVITY_MIN_MINUTES
                          }
                          aria-label="Diminuir tempo de inatividade em 1 minuto"
                          title="Diminuir 1 minuto"
                          className="w-11 h-11 rounded-xl bg-white hover:bg-[#FFF0E6] active:scale-95 border-2 border-[#FF6A00]/60 text-[#FF6A00] flex items-center justify-center shrink-0 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-2xs"
                        >
                          <Minus className="w-5 h-5 stroke-[2.75]" />
                        </button>

                        <div
                          role="progressbar"
                          aria-label="Tempo restante de inatividade da loja"
                          aria-valuemin={0}
                          aria-valuemax={inactivityDurationMin}
                          aria-valuenow={Math.ceil(inactivityRemainingMs / 60_000)}
                          className="flex-1 min-w-0 space-y-1"
                        >
                          <div className="h-4 w-full rounded-full bg-[#FFE2CC] overflow-hidden relative border border-[#FF6A00]/20">
                            <div
                              className={`h-full w-full rounded-full origin-left transition-transform duration-200 ease-linear ${
                                inactivityTimerPaused
                                  ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400'
                                  : isAlertZone
                                  ? 'bg-gradient-to-r from-red-600 via-red-500 to-orange-500'
                                  : 'bg-gradient-to-r from-[#FF4800] via-[#FF6A00] to-[#FF9238]'
                              }`}
                              style={{
                                transform: `scaleX(${progressRatio})`,
                              }}
                            />
                          </div>
                          <div className="flex items-center justify-between text-[10px] font-semibold text-neutral-500 px-0.5">
                            <span>−1 min</span>
                            <span className="font-mono-num tabular-nums text-[#D94E00] font-bold">
                              {inactivityTimerPaused
                                ? 'PAUSADO'
                                : `${Math.round(progressRatio * 100)}% restante`}
                            </span>
                            <span>+1 min</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAdjustInactivityMinutes(1)}
                          disabled={
                            inactivityDurationMin >= LOJA_INACTIVITY_MAX_MINUTES
                          }
                          aria-label="Aumentar tempo de inatividade em 1 minuto"
                          title="Aumentar 1 minuto"
                          className="w-11 h-11 rounded-xl bg-white hover:bg-[#FFF0E6] active:scale-95 border-2 border-[#FF6A00]/60 text-[#FF6A00] flex items-center justify-center shrink-0 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-2xs"
                        >
                          <Plus className="w-5 h-5 stroke-[2.75]" />
                        </button>
                      </div>

                    </div>
                  );
                })()
              ) : (
                <p className="text-xs text-neutral-600 text-center font-medium">
                  Enquanto pausada, sua loja não recebe pedidos.
                </p>
              )}
            </div>

            {totalPedidosAcaoUrgente > 0 && (
              <button
                type="button"
                onClick={() => {
                  setPedidosViewTab('ativos');
                  navigateToSection('pedidos');
                }}
                className="w-full bg-gradient-to-r from-[#FF6A00] to-[#F25C00] hover:from-[#F25C00] hover:to-[#E05000] text-white rounded-2xl p-4 shadow-md shadow-[#FF6A00]/20 flex items-center justify-between gap-3 text-left transition-all active:scale-[0.99] cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <BellRing className="w-5 h-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-extrabold leading-tight">
                      {totalPedidosAcaoUrgente === 1
                        ? '1 pedido aguardando sua ação'
                        : `${totalPedidosAcaoUrgente} pedidos aguardando sua ação`}
                    </p>
                    <p className="text-xs text-white/90 mt-0.5">
                      {orderRingMinRemainingMs !== null
                        ? `Aceite em ${formatLojaCountdownMMSS(orderRingMinRemainingMs)} ou a loja será pausada automaticamente`
                        : 'Toque aqui para abrir Pedidos e aceitar agora'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-white shrink-0" />
              </button>
            )}

            {loja.aprovadoAdm === false && (
              <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-950">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-amber-900">
                    Loja aguardando aprovação do ADM
                  </p>
                  <p className="mt-0.5">
                    Categoria informada:{' '}
                    <strong>
                      {loja.categoriaOutro || loja.categoria || 'Delivery'}
                    </strong>
                    . Assim que aprovada, sua loja aparecerá automaticamente para os clientes.
                  </p>
                </div>
              </div>
            )}



            <div className="flex items-center justify-between pt-2">
              <div className="border-l-4 border-[#FF6A00] pl-3">
                <h2 className="text-base sm:text-lg font-black text-neutral-950 tracking-tight leading-tight">
                  Menu da Loja
                </h2>
                <p className="text-xs font-semibold text-neutral-800 mt-0.5">
                  Escolha uma opção para abrir em tela dedicada
                </p>
              </div>
            </div>

            {/* Grade de Páginas Separadas — Cards Laranja, Branco e Preto com Sombra, Cantos Arredondados e Ícones Maiores */}
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {/* 1. Pedidos (SEM PIN) */}
              <button
                type="button"
                onClick={() => {
                  setPedidosViewTab('ativos');
                  navigateToSection('pedidos');
                }}
                className="group relative overflow-hidden bg-white/95 hover:bg-white border-2 border-[#FF6A00]/25 hover:border-[#FF6A00] rounded-3xl p-4 sm:p-5 text-left shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[#FF6A00]/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[148px] sm:min-h-[156px] cursor-pointer"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#FF6A00]/10 group-hover:bg-[#FF6A00]/16 transition-colors"
                />
                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6A00] via-[#F25C00] to-[#CC4100] text-white flex items-center justify-center shadow-md shadow-[#FF6A00]/35 ring-1 ring-black/5 group-hover:scale-105 transition-transform shrink-0">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
                <div className="relative z-10 min-w-0">
                  <p className="text-[15px] sm:text-base font-black text-neutral-950 tracking-tight leading-tight">
                    Pedidos
                  </p>
                  <p className="text-xs text-neutral-600 font-medium mt-1 leading-snug">
                    <strong className="text-[#FF6A00] font-extrabold font-mono-num tabular-nums">
                      {totalPedidosAtivos}
                    </strong>{' '}
                    ativos ·{' '}
                    <span className="text-neutral-900 font-bold font-mono-num tabular-nums">
                      {lojaPedidos.length}
                    </span>{' '}
                    no total
                  </p>
                </div>
              </button>

              {/* 2. Cardápio (COM PIN) */}
              <button
                type="button"
                onClick={() => void requestProtectedSection('cardapio')}
                className="group relative overflow-hidden bg-white/95 hover:bg-white border-2 border-[#FF6A00]/25 hover:border-[#FF6A00] rounded-3xl p-4 sm:p-5 text-left shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[#FF6A00]/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[148px] sm:min-h-[156px] cursor-pointer"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#FF6A00]/10 group-hover:bg-[#FF6A00]/16 transition-colors"
                />
                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6A00] via-[#F25C00] to-[#CC4100] text-white flex items-center justify-center shadow-md shadow-[#FF6A00]/35 ring-1 ring-black/5 group-hover:scale-105 transition-transform shrink-0">
                    <UtensilsCrossed className="w-7 h-7" />
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Lock className="w-3.5 h-3.5 text-neutral-900/65" />
                    <div className="w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors">
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
                <div className="relative z-10 min-w-0">
                  <p className="text-[15px] sm:text-base font-black text-neutral-950 tracking-tight leading-tight">
                    Cardápio
                  </p>
                  <p className="text-xs text-neutral-600 font-medium mt-1 leading-snug">
                    <strong className="text-[#FF6A00] font-extrabold font-mono-num tabular-nums">
                      {cardapioDraft.length}
                    </strong>{' '}
                    {cardapioDraft.length === 1 ? 'produto' : 'produtos'} · Adicionar e editar
                  </p>
                </div>
              </button>

              {/* 3. Entrega e Frete (COM PIN) */}
              <button
                type="button"
                onClick={() => void requestProtectedSection('entrega')}
                className="group relative overflow-hidden bg-white/95 hover:bg-white border-2 border-[#FF6A00]/25 hover:border-[#FF6A00] rounded-3xl p-4 sm:p-5 text-left shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[#FF6A00]/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[148px] sm:min-h-[156px] cursor-pointer"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#FF6A00]/10 group-hover:bg-[#FF6A00]/16 transition-colors"
                />
                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6A00] via-[#F25C00] to-[#CC4100] text-white flex items-center justify-center shadow-md shadow-[#FF6A00]/35 ring-1 ring-black/5 group-hover:scale-105 transition-transform shrink-0">
                    <Bike className="w-7 h-7" />
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Lock className="w-3.5 h-3.5 text-neutral-900/65" />
                    <div className="w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors">
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
                <div className="relative z-10 min-w-0">
                  <p className="text-[15px] sm:text-base font-black text-neutral-950 tracking-tight leading-tight">
                    Entrega e Frete
                  </p>
                  <p className="text-xs text-neutral-600 font-medium mt-1 leading-snug truncate">
                    {lojaIsDeliveryOwnDriver
                      ? `Própria · ${formatBRL(freteAtualHome.valor_inicial)} + ${formatBRL(freteAtualHome.valor_por_km)}/km`
                      : lojaIsAguaGas
                      ? 'Entrega Própria · Água e Gás'
                      : 'Entrega do APP ativa'}
                  </p>
                </div>
              </button>

              {/* 4. Clima Sincronizado (DESTRAVADO — SEM PIN) */}
              <button
                type="button"
                onClick={() => navigateToSection('clima')}
                className="group relative overflow-hidden bg-white/95 hover:bg-white border-2 border-[#FF6A00]/25 hover:border-[#FF6A00] rounded-3xl p-4 sm:p-5 text-left shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[#FF6A00]/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[148px] sm:min-h-[156px] cursor-pointer"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#FF6A00]/10 group-hover:bg-[#FF6A00]/16 transition-colors"
                />
                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6A00] via-[#F25C00] to-[#CC4100] text-white flex items-center justify-center shadow-md shadow-[#FF6A00]/35 ring-1 ring-black/5 group-hover:scale-105 transition-transform shrink-0">
                    {realWeather ? (
                      renderRealWeatherIcon(realWeather.current.icon, 'w-7 h-7')
                    ) : loja.climaDeclarado === 'MAU_TEMPO' ||
                      regionalWeather.totalMauTempoDrivers > 0 ? (
                      <CloudRain className="w-7 h-7" />
                    ) : (
                      <Sun className="w-7 h-7" />
                    )}
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
                <div className="relative z-10 min-w-0">
                  <p className="text-[15px] sm:text-base font-black text-neutral-950 tracking-tight leading-tight">
                    Clima Sincronizado
                  </p>
                  <p className="text-xs text-neutral-600 font-medium mt-1 leading-snug truncate">
                    {realWeather ? (
                      <>
                        <strong className="text-[#FF6A00] font-extrabold font-mono-num tabular-nums">
                          {realWeather.current.tempC}°C
                        </strong>{' '}
                        · {realWeather.current.conditionLabel}
                      </>
                    ) : loja.climaDeclarado ? (
                      formatClimaDeclaracaoLabel(loja.climaDeclarado)
                    ) : (
                      'Ver previsão real'
                    )}
                  </p>
                </div>
              </button>

              {/* 5. Horário da Loja (TRAVADO COM PIN) */}
              <button
                type="button"
                onClick={() => void requestProtectedSection('horario')}
                className="group relative overflow-hidden bg-white/95 hover:bg-white border-2 border-[#FF6A00]/25 hover:border-[#FF6A00] rounded-3xl p-4 sm:p-5 text-left shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[#FF6A00]/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[148px] sm:min-h-[156px] cursor-pointer"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#FF6A00]/10 group-hover:bg-[#FF6A00]/16 transition-colors"
                />
                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6A00] via-[#F25C00] to-[#CC4100] text-white flex items-center justify-center shadow-md shadow-[#FF6A00]/35 ring-1 ring-black/5 group-hover:scale-105 transition-transform shrink-0">
                    <Clock className="w-7 h-7" />
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Lock className="w-3.5 h-3.5 text-neutral-900/65" />
                    <div className="w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors">
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
                <div className="relative z-10 min-w-0">
                  <p className="text-[15px] sm:text-base font-black text-neutral-950 tracking-tight leading-tight">
                    Horário da Loja
                  </p>
                  <p className="text-xs text-neutral-600 font-medium mt-1 leading-snug truncate">
                    {lojaScheduleConfigured
                      ? lojaWithinScheduleNow
                        ? `${lojaTodayScheduleLabel} · No horário`
                        : `${lojaTodayScheduleLabel} · Fora do horário`
                      : 'Configurar dias e horários'}
                  </p>
                </div>
              </button>

              {/* 6. Minhas Lojas (MESMO TAMANHO/FORMATO/BORDA/SOMBRA, NO GRID 2 COLUNAS, COM PIN) */}
              <button
                type="button"
                onClick={() => void requestProtectedSection('minhas_lojas')}
                className="group relative overflow-hidden bg-white/95 hover:bg-white border-2 border-[#FF6A00]/25 hover:border-[#FF6A00] rounded-3xl p-4 sm:p-5 text-left shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[#FF6A00]/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[148px] sm:min-h-[156px] cursor-pointer"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#FF6A00]/10 group-hover:bg-[#FF6A00]/16 transition-colors"
                />
                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6A00] via-[#F25C00] to-[#CC4100] text-white flex items-center justify-center shadow-md shadow-[#FF6A00]/35 ring-1 ring-black/5 group-hover:scale-105 transition-transform shrink-0">
                    <Building2 className="w-7 h-7" />
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Lock className="w-3.5 h-3.5 text-neutral-900/65" />
                    <div className="w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors">
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
                <div className="relative z-10 min-w-0">
                  <p className="text-[15px] sm:text-base font-black text-neutral-950 tracking-tight leading-tight">
                    Minhas Lojas
                  </p>
                  <p className="text-xs text-neutral-600 font-medium mt-1 leading-snug">
                    <strong className="text-[#FF6A00] font-extrabold font-mono-num tabular-nums">
                      {myOwnerLojas.length}
                    </strong>{' '}
                    {myOwnerLojas.length === 1
                      ? 'loja cadastrada'
                      : 'lojas cadastradas'}{' '}
                    - Adicionar outra
                  </p>
                </div>
              </button>
            </div>
          </div>
          </div>
        </div>
      ) : (
        <>
          {/* Barra Superior de Página Interna */}
          <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#FFD6BA] shadow-2xs">
            <div className="max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="min-w-0">
                  <h1 className="text-sm sm:text-base font-extrabold text-neutral-900 truncate leading-tight">
                    {currentPageMeta[activeSection].title}
                  </h1>
                  <p className="text-[11px] sm:text-xs text-neutral-500 truncate leading-tight mt-0.5">
                    {currentPageMeta[activeSection].subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {loja.ativa &&
                  (() => {
                    const compactTotalMs = Math.max(
                      60_000,
                      inactivityDurationMin * 60 * 1000
                    );
                    const compactRatio = Math.max(
                      0,
                      Math.min(1, inactivityRemainingMs / compactTotalMs)
                    );
                    const compactAlert =
                      inactivityRemainingMs <=
                      Math.min(2 * 60 * 1000, Math.round(compactTotalMs * 0.2));
                    return (
                      <div
                        data-inactivity-control="true"
                        title={
                          inactivityTimerPaused
                            ? `Contador pausado (${formatLojaCountdownMMSS(inactivityRemainingMs)})`
                            : `Fecha por inatividade em ${formatLojaCountdownMMSS(inactivityRemainingMs)} (${inactivityDurationMin} min)`
                        }
                        className={`h-10 px-1.5 rounded-xl border inline-flex items-center gap-1.5 ${
                          inactivityTimerPaused
                            ? 'bg-amber-50 border-amber-400 text-amber-800'
                            : compactAlert
                            ? 'bg-red-50 border-red-400 text-red-700'
                            : 'bg-[#FFF8F3] border-[#FFD6BA] text-[#FF6A00]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={handleTogglePauseInactivityTimer}
                          aria-label={
                            inactivityTimerPaused
                              ? 'Retomar contador de inatividade'
                              : 'Pausar contador de inatividade'
                          }
                          title={inactivityTimerPaused ? 'Play' : 'Pause'}
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 cursor-pointer border ${
                            inactivityTimerPaused
                              ? 'bg-emerald-600 border-emerald-700 text-white'
                              : 'bg-white border-amber-400 text-amber-700 hover:bg-amber-50'
                          }`}
                        >
                          {inactivityTimerPaused ? (
                            <PlayCircle className="w-3.5 h-3.5" />
                          ) : (
                            <PauseCircle className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAdjustInactivityMinutes(-1)}
                          disabled={
                            inactivityDurationMin <= LOJA_INACTIVITY_MIN_MINUTES
                          }
                          aria-label="Diminuir 1 minuto de inatividade"
                          className="w-7 h-7 rounded-lg bg-white hover:bg-[#FFF0E6] border border-[#FF6A00]/40 text-[#FF6A00] flex items-center justify-center shrink-0 disabled:opacity-40 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                        </button>
                        <div className="flex flex-col items-center justify-center min-w-[52px]">
                          <span className="font-mono-num tabular-nums text-[11px] font-black leading-none flex items-center gap-1">
                            <Clock className="w-3 h-3 shrink-0" />
                            {formatLojaCountdownMMSS(inactivityRemainingMs)}
                          </span>
                          <div className="w-full h-1.5 mt-1 rounded-full bg-[#FFE2CC] overflow-hidden">
                            <div
                              className={`h-full w-full rounded-full origin-left transition-transform duration-200 ease-linear ${
                                inactivityTimerPaused
                                  ? 'bg-amber-500'
                                  : compactAlert
                                  ? 'bg-red-600'
                                  : 'bg-[#FF6A00]'
                              }`}
                              style={{ transform: `scaleX(${compactRatio})` }}
                            />
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAdjustInactivityMinutes(1)}
                          disabled={
                            inactivityDurationMin >= LOJA_INACTIVITY_MAX_MINUTES
                          }
                          aria-label="Aumentar 1 minuto de inatividade"
                          className="w-7 h-7 rounded-lg bg-white hover:bg-[#FFF0E6] border border-[#FF6A00]/40 text-[#FF6A00] flex items-center justify-center shrink-0 disabled:opacity-40 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                        </button>
                      </div>
                    );
                  })()}

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    if (loja.ativa) {
                      void handlePauseLoja();
                    } else {
                      handleRequestOpenLoja();
                    }
                  }}
                  className={`h-10 px-3 rounded-xl text-[11px] font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    loja.ativa
                      ? 'bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                      : 'bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1]'
                  }`}
                >
                  {loja.ativa ? 'Aberta · Pausar' : 'Pausada · Abrir'}
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-5 space-y-5 w-full overflow-x-clip">
            {!loja.ativa && activePauseReason && (
              <div className="rounded-2xl px-4 py-3.5 bg-white border-2 border-red-500 text-red-700 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-bold shadow-xs">
                <div className="flex items-start gap-2.5 min-w-0">
                  <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="font-extrabold text-red-700 leading-snug">
                      {activePauseReason}
                    </p>
                    <p className="text-[11px] text-neutral-600 font-semibold mt-0.5">
                      Para abrir de novo, aperte em ABRIR LOJA.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleRequestOpenLoja}
                  className="h-10 px-4 rounded-xl bg-gradient-to-r from-[#FF6A00] to-[#E64D00] hover:from-[#F25C00] hover:to-[#D94500] text-white text-xs font-black tracking-wide inline-flex items-center gap-1.5 shrink-0 shadow-sm shadow-[#FF6A00]/25 cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4 shrink-0" />
                  <span>ABRIR LOJA</span>
                </button>
              </div>
            )}
            {activeSection === 'entrega' ? (
              <div className="space-y-4">
                <div className="bg-white border border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-5 shadow-2xs">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                      <Bike className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base sm:text-lg font-extrabold text-neutral-900">
                        Modo de Entrega da Loja
                      </h2>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        Escolha se deseja usar entregadores do aplicativo ou entregador próprio da loja.
                      </p>
                    </div>
                  </div>

                  {!lojaIsAguaGas && onUpdateLojaConfig ? (
                    <div className="space-y-3">
                      <div
                        className={`grid grid-cols-2 p-1.5 rounded-2xl border gap-1.5 ${
                          !podeTrocarEntregaAgora
                            ? 'bg-neutral-100 border-neutral-300'
                            : 'bg-[#FFF0E6] border-[#FFD6BA]'
                        }`}
                      >
                        <button
                          type="button"
                          disabled={busy || !podeTrocarEntregaAgora}
                          aria-disabled={busy || !podeTrocarEntregaAgora}
                          onClick={() => handleQuickToggleDeliveryMode(false)}
                          className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap inline-flex items-center justify-center gap-1.5 ${
                            !podeTrocarEntregaAgora
                              ? !loja.usaEntregadorProprio
                                ? 'bg-neutral-400 text-white opacity-60 cursor-not-allowed pointer-events-none'
                                : 'bg-neutral-200 text-neutral-500 opacity-50 cursor-not-allowed pointer-events-none'
                              : !loja.usaEntregadorProprio
                              ? 'bg-[#FF6A00] text-white shadow-sm cursor-default'
                              : 'text-neutral-700 hover:bg-white/80 cursor-pointer'
                          }`}
                        >
                          {!podeTrocarEntregaAgora && <Lock className="w-3.5 h-3.5 shrink-0" />}
                          <span>Entrega do APP</span>
                        </button>
                        <button
                          type="button"
                          disabled={busy || !podeTrocarEntregaAgora}
                          aria-disabled={busy || !podeTrocarEntregaAgora}
                          onClick={() => handleQuickToggleDeliveryMode(true)}
                          className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap inline-flex items-center justify-center gap-1.5 ${
                            !podeTrocarEntregaAgora
                              ? loja.usaEntregadorProprio
                                ? 'bg-neutral-400 text-white opacity-60 cursor-not-allowed pointer-events-none'
                                : 'bg-neutral-200 text-neutral-500 opacity-50 cursor-not-allowed pointer-events-none'
                              : loja.usaEntregadorProprio
                              ? 'bg-[#FF6A00] text-white shadow-sm cursor-default'
                              : 'text-neutral-700 hover:bg-white/80 cursor-pointer'
                          }`}
                        >
                          {!podeTrocarEntregaAgora && <Lock className="w-3.5 h-3.5 shrink-0" />}
                          <span>Entrega PRÓPRIA</span>
                        </button>
                      </div>

                      {!podeTrocarEntregaAgora ? (
                        <div className="rounded-2xl bg-red-50 border-2 border-red-400 px-4 py-3 flex items-start gap-2.5 text-xs">
                          <Lock className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                          <div className="space-y-1">
                            <p className="font-extrabold text-red-700">
                              Troca travada por {LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS} horas
                            </p>
                            <p className="text-red-900 font-extrabold text-sm font-mono-num">
                              Liberado em {deliverySwitchCooldown.remainingLabel}
                            </p>
                            <p className="text-neutral-700 font-semibold leading-snug">
                              Modo atual:{' '}
                              <strong className="text-neutral-900">
                                {loja.usaEntregadorProprio ? 'Entrega PRÓPRIA' : 'Entrega do APP'}
                              </strong>
                              . Liberação automática em{' '}
                              <strong className="text-neutral-900">{proximaTrocaEntregaTexto}</strong>. Só o ADM consegue liberar antes das {LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS} horas.
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFB885] px-4 py-3 flex items-start gap-2.5 text-xs">
                          <AlertTriangle className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                          <p className="text-neutral-700 font-semibold leading-snug">
                            <strong className="text-[#CC5200]">Aviso importante:</strong>{' '}
                            se você trocar o modo de entrega, os dois botões ficam travados por{' '}
                            <strong className="text-[#FF6A00]">
                              {LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS} horas
                            </strong>
                            . Passado esse prazo, libera sozinho. Só o ADM consegue liberar antes.
                            {!loja.usaEntregadorProprio && availableDrivers.length > 0
                              ? ` (${availableDrivers.length} entregador(es) online no raio agora.)`
                              : ''}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl px-4 py-3 text-xs font-bold text-[#FF6A00]">
                      {lojaIsAguaGas
                        ? 'Água e Gás · Entrega Própria Obrigatória'
                        : loja.usaEntregadorProprio
                        ? 'Entregador Próprio da Loja ativo'
                        : 'Entrega do APP ativa'}
                    </div>
                  )}

                  {deliverySwitchNotice && (
                    <div
                      className={`rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-xs font-bold border ${
                        deliverySwitchNotice.type === 'err'
                          ? 'bg-red-50 border-red-300 text-red-900'
                          : 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      }`}
                    >
                      <span>{deliverySwitchNotice.text}</span>
                      <button
                        type="button"
                        onClick={() => setDeliverySwitchNotice(null)}
                        className={`font-extrabold px-2.5 py-1 rounded-lg shrink-0 cursor-pointer ${
                          deliverySwitchNotice.type === 'err'
                            ? 'text-red-800 hover:text-red-950 bg-red-100'
                            : 'text-emerald-800 hover:text-emerald-950 bg-emerald-100'
                        }`}
                      >
                        OK
                      </button>
                    </div>
                  )}
                </div>

                {lojaIsDeliveryOwnDriver && (() => {
                  const freteAtual = getLojaFreteProprio(loja);
                  const previewInicial = parseDecimalBr(configValorInicial);
                  const previewKm = parseDecimalBr(configValorPorKm);
                  const preview4Km =
                    Number.isFinite(previewInicial) &&
                    previewInicial >= 0 &&
                    Number.isFinite(previewKm) &&
                    previewKm >= 0
                      ? previewInicial + 4 * previewKm
                      : null;
                  return (
                    <div className="bg-white border border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xs">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#FFF0E6]">
                        <div className="space-y-0.5">
                          <p className="text-sm font-extrabold text-[#FF6A00]">
                            Entrega PRÓPRIA ativa
                          </p>
                          <p className="text-xs font-bold text-neutral-700 font-mono-num tabular-nums">
                            Frete: {formatBRL(freteAtual.valor_inicial)} inicial +{' '}
                            {formatBRL(freteAtual.valor_por_km)} por km
                          </p>
                        </div>
                      </div>

                      {onUpdateLojaConfig && (
                        <form
                          noValidate
                          onSubmit={(e) => void handleSaveQuickOwnDeliveryFee(e)}
                          className="space-y-4"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                                Frete inicial (R$)
                              </label>
                              <input
                                type="text"
                                name="valor_inicial"
                                inputMode="decimal"
                                placeholder="Ex: 3,00"
                                value={configValorInicial}
                                onChange={(e) =>
                                  setConfigValorInicial(e.target.value)
                                }
                                className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFFDFB] text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                                Valor por Km (R$)
                              </label>
                              <input
                                type="text"
                                name="valor_por_km"
                                inputMode="decimal"
                                placeholder="Ex: 1,50"
                                value={configValorPorKm}
                                onChange={(e) =>
                                  setConfigValorPorKm(e.target.value)
                                }
                                className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFFDFB] text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                              />
                            </div>
                          </div>

                          {preview4Km !== null && (
                            <div className="bg-[#FFF5EE] border border-[#FFD6BA] rounded-2xl px-4 py-3 text-xs text-neutral-800 flex items-center justify-between gap-2">
                              <span className="font-semibold">
                                Simulação para cliente a 4 km:
                              </span>
                              <strong className="text-sm font-mono-num tabular-nums text-[#FF6A00]">
                                {formatBRL(preview4Km)}
                              </strong>
                            </div>
                          )}

                          <button
                            type="submit"
                            disabled={busy}
                            className="w-full sm:w-auto min-h-[44px] px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold shadow-sm shadow-[#FF6A00]/20 cursor-pointer disabled:opacity-50"
                          >
                            Salvar Frete
                          </button>
                        </form>
                      )}
                    </div>
                  );
                })()}
              </div>
            ) : activeSection === 'clima' ? (
              <div className="space-y-4">
                {/* 1. Previsão Real da Cidade da Loja (Open-Meteo ao vivo, atualiza a cada 30 min) */}
                <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-5 shadow-2xs">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF6A00]">
                        Previsão real · Ao vivo
                      </p>
                      <h2 className="text-base sm:text-lg font-extrabold text-neutral-900 flex items-center gap-1.5 mt-0.5 truncate">
                        <MapPin className="w-4 h-4 text-[#FF6A00] shrink-0" />
                        <span className="truncate">
                          {realWeather?.cityLabel || 'Localização da loja'}
                        </span>
                      </h2>
                      {realWeather?.fetchedAtIso && (
                        <p className="text-[11px] text-neutral-500 mt-0.5">
                          Atualizado em {formatDateTime(realWeather.fetchedAtIso)} ·
                          Atualiza automaticamente a cada 30 min
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      disabled={realWeatherLoading}
                      onClick={() => void loadRealWeather(true)}
                      className="min-h-[40px] px-3.5 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE2CC] border border-[#FFBE8F] text-[#CC4E00] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${
                          realWeatherLoading ? 'animate-spin' : ''
                        }`}
                      />
                      {realWeatherLoading ? 'Atualizando...' : 'Atualizar'}
                    </button>
                  </div>

                  {realWeatherOffline && (
                    <div className="flex items-start gap-2.5 rounded-2xl bg-amber-50 border border-amber-300 px-4 py-3 text-amber-900">
                      <WifiOff className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <div className="text-xs leading-snug">
                        <p className="font-extrabold">
                          Sem conexão — mostrando última atualização
                        </p>
                        {realWeatherError && (
                          <p className="text-amber-800/90 mt-0.5">
                            {realWeatherError}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {!realWeather && realWeatherLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 animate-pulse">
                      <div className="h-28 rounded-2xl bg-[#FFF5EE]" />
                      <div className="h-28 rounded-2xl bg-[#FFF5EE]" />
                      <div className="h-28 rounded-2xl bg-[#FFF5EE]" />
                    </div>
                  ) : !realWeather ? (
                    <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-5 text-center space-y-3">
                      <WifiOff className="w-7 h-7 text-[#FF6A00] mx-auto" />
                      <p className="text-sm font-extrabold text-neutral-900">
                        Não foi possível carregar a previsão agora
                      </p>
                      <p className="text-xs text-neutral-600">
                        Verifique sua internet e toque em tentar novamente. A tela continua operando normalmente.
                      </p>
                      <button
                        type="button"
                        onClick={() => void loadRealWeather(true)}
                        className="min-h-[42px] px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer"
                      >
                        Tentar novamente
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Temperatura atual + condição + indicadores reais */}
                      <div className="rounded-2xl bg-gradient-to-br from-[#FF6A00] to-[#F25C00] text-white p-5 shadow-md shadow-[#FF6A00]/20">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="text-xs font-bold text-white/85">
                              Agora em {realWeather.cityLabel}
                            </p>
                            <div className="flex items-baseline gap-2 mt-1">
                              <span className="text-4xl sm:text-5xl font-black font-mono-num tabular-nums leading-none">
                                {realWeather.current.tempC}°C
                              </span>
                              <span className="text-xs sm:text-sm font-bold text-white/90">
                                Sensação {realWeather.current.feelsLikeC}°C
                              </span>
                            </div>
                            <p className="text-sm font-extrabold text-white mt-1.5">
                              {realWeather.current.conditionLabel}
                            </p>
                          </div>
                          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                            {renderRealWeatherIcon(
                              realWeather.current.icon,
                              'w-9 h-9 sm:w-11 sm:h-11 text-white'
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-4 pt-4 border-t border-white/20">
                          <div className="bg-white/15 rounded-xl px-3 py-2.5">
                            <div className="flex items-center gap-1 text-[11px] font-semibold text-white/85">
                              <Droplets className="w-3.5 h-3.5 shrink-0" />
                              <span>Umidade</span>
                            </div>
                            <p className="text-base sm:text-lg font-extrabold font-mono-num tabular-nums mt-0.5">
                              {realWeather.current.humidityPct}%
                            </p>
                          </div>

                          <div className="bg-white/15 rounded-xl px-3 py-2.5">
                            <div className="flex items-center gap-1 text-[11px] font-semibold text-white/85">
                              <Wind className="w-3.5 h-3.5 shrink-0" />
                              <span>Vento</span>
                            </div>
                            <p className="text-base sm:text-lg font-extrabold font-mono-num tabular-nums mt-0.5">
                              {realWeather.current.windKmh} km/h
                            </p>
                          </div>

                          <div className="bg-white/15 rounded-xl px-3 py-2.5">
                            <div className="flex items-center gap-1 text-[11px] font-semibold text-white/85">
                              <CloudRain className="w-3.5 h-3.5 shrink-0" />
                              <span>Chuva hoje</span>
                            </div>
                            <p className="text-base sm:text-lg font-extrabold font-mono-num tabular-nums mt-0.5">
                              {realWeather.rainOutlook.maxProbNext12hPct}%
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Alerta direto: Vai chover ou não hoje? */}
                      <div
                        className={`rounded-2xl p-4 border flex items-start gap-3 ${
                          realWeather.rainOutlook.severity === 'storm'
                            ? 'bg-red-50 border-red-300 text-red-900'
                            : realWeather.rainOutlook.severity === 'rain'
                              ? 'bg-amber-50 border-amber-300 text-amber-950'
                              : realWeather.rainOutlook.severity === 'low'
                                ? 'bg-[#FFF8F3] border-[#FFD6BA] text-neutral-900'
                                : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            realWeather.rainOutlook.severity === 'storm'
                              ? 'bg-red-600 text-white'
                              : realWeather.rainOutlook.severity === 'rain'
                                ? 'bg-amber-500 text-white'
                                : realWeather.rainOutlook.severity === 'low'
                                  ? 'bg-[#FF6A00] text-white'
                                  : 'bg-emerald-600 text-white'
                          }`}
                        >
                          {realWeather.rainOutlook.willRainToday ? (
                            <CloudRain className="w-5 h-5" />
                          ) : (
                            <Thermometer className="w-5 h-5" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-extrabold leading-snug">
                            {realWeather.rainOutlook.headline}
                          </p>
                          <p className="text-xs opacity-90 mt-1 leading-relaxed">
                            {realWeather.rainOutlook.advice}
                          </p>
                        </div>
                      </div>

                      {/* Previsão de hoje e próximos dias */}
                      <div className="space-y-2.5">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-neutral-600">
                          Previsão de hoje e próximos dias
                        </h3>
                        <div className="divide-y divide-[#FFE7D4] rounded-2xl border border-[#FFD6BA] bg-[#FFFDFB] overflow-hidden">
                          {realWeather.daily.map((day, idx) => (
                            <div
                              key={day.dateIso}
                              className={`flex items-center justify-between gap-3 px-4 py-3 ${
                                idx === 0 ? 'bg-[#FFF5EE]' : ''
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-9 h-9 rounded-xl bg-white border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                                  {renderRealWeatherIcon(day.icon, 'w-5 h-5')}
                                </div>
                                <div className="min-w-0">
                                  <p className="text-xs sm:text-sm font-extrabold text-neutral-900 leading-tight">
                                    {day.dayLabel}
                                  </p>
                                  <p className="text-[11px] text-neutral-600 truncate">
                                    {day.conditionLabel}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                                <span
                                  className={`inline-flex items-center gap-1 text-xs font-bold font-mono-num tabular-nums ${
                                    day.rainProbabilityPct >= 45
                                      ? 'text-blue-700'
                                      : 'text-neutral-500'
                                  }`}
                                >
                                  <Droplets className="w-3.5 h-3.5" />
                                  {day.rainProbabilityPct}%
                                </span>
                                <div className="text-right font-mono-num tabular-nums text-xs sm:text-sm min-w-[66px]">
                                  <span className="font-extrabold text-[#FF6A00]">
                                    {day.tempMaxC}°
                                  </span>
                                  <span className="text-neutral-400 mx-1">/</span>
                                  <span className="font-semibold text-neutral-600">
                                    {day.tempMinC}°
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* 2. Clima Sincronizado na Região da Loja (marcações dos entregadores e lojas) */}
                <div
                  className={`rounded-3xl p-5 sm:p-6 border space-y-4 shadow-2xs ${
                    loja.climaDeclarado === 'MAU_TEMPO' ||
                    regionalWeather.totalMauTempoDrivers > 0
                      ? 'bg-red-50 border-red-300'
                      : 'bg-white border-[#FFD6BA]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        loja.climaDeclarado === 'MAU_TEMPO' ||
                        regionalWeather.totalMauTempoDrivers > 0
                          ? 'bg-red-600 text-white'
                          : 'bg-[#FF6A00] text-white'
                      }`}
                    >
                      {loja.climaDeclarado === 'MAU_TEMPO' ||
                      regionalWeather.totalMauTempoDrivers > 0 ? (
                        <CloudRain className="w-6 h-6" />
                      ) : (
                        <Sun className="w-6 h-6" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <h2 className="text-base sm:text-lg font-extrabold text-neutral-900">
                        Clima Sincronizado na Região da Loja
                      </h2>
                      <p className="text-xs text-neutral-600">
                        {loja.climaDeclarado
                          ? `Marcação atual da loja: ${formatClimaDeclaracaoLabel(loja.climaDeclarado)}`
                          : 'Nenhuma marcação de clima registrada no momento.'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5">
                      <p className="text-[11px] text-neutral-500 font-semibold">
                        Entregadores · Mau tempo
                      </p>
                      <p className="text-xl font-extrabold text-red-700 font-mono-num tabular-nums mt-1">
                        {regionalWeather.totalMauTempoDrivers}
                      </p>
                    </div>
                    <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5">
                      <p className="text-[11px] text-neutral-500 font-semibold">
                        Entregadores · Tempo bom
                      </p>
                      <p className="text-xl font-extrabold text-emerald-700 font-mono-num tabular-nums mt-1">
                        {regionalWeather.totalTempoBomDrivers}
                      </p>
                    </div>
                    <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5">
                      <p className="text-[11px] text-neutral-500 font-semibold">
                        Lojas · Mau tempo
                      </p>
                      <p className="text-xl font-extrabold text-neutral-900 font-mono-num tabular-nums mt-1">
                        {regionalWeather.totalMauTempoLojas}
                      </p>
                    </div>
                    <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5">
                      <p className="text-[11px] text-neutral-500 font-semibold">
                        Lojas · Tempo bom
                      </p>
                      <p className="text-xl font-extrabold text-neutral-900 font-mono-num tabular-nums mt-1">
                        {regionalWeather.totalTempoBomLojas}
                      </p>
                    </div>
                  </div>

                  {loja.ativa ? (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        setSelectedStoreClima('');
                        setOpenStoreWeatherModal(true);
                      }}
                      className="w-full sm:w-auto min-h-[44px] py-2 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold shadow-sm shadow-[#FF6A00]/20 cursor-pointer"
                    >
                      Atualizar Clima da Loja
                    </button>
                  ) : (
                    <p className="text-xs text-neutral-600 bg-[#FFF5EE] border border-[#FFD6BA] rounded-xl px-3.5 py-2.5">
                      Abra a loja para atualizar a marcação de clima sincronizado da região.
                    </p>
                  )}
                </div>
              </div>
            ) : activeSection === 'horario' ? (
              <form onSubmit={handleSaveHorariosSemana} className="space-y-4">
                <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-5 shadow-2xs">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base sm:text-lg font-extrabold text-neutral-900">
                          Horário de Funcionamento
                        </h2>
                        <p className="text-xs text-neutral-600 mt-0.5">
                          Edite o horário de abrir e fechar de cada dia da semana. Fora desse horário, a loja fecha automaticamente.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const seg = horariosDraft['1'];
                        setHorariosDraft({
                          '0': { ...seg },
                          '1': { ...seg },
                          '2': { ...seg },
                          '3': { ...seg },
                          '4': { ...seg },
                          '5': { ...seg },
                          '6': { ...seg },
                        });
                      }}
                      className="h-9 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold cursor-pointer transition-colors"
                    >
                      Copiar Segunda para todos
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {LOJA_DIAS_SEMANA_LIST.map((dia) => {
                      const cfg = horariosDraft[dia.key];
                      const isToday =
                        String(new Date(scheduleClockNowMs).getDay()) === dia.key;
                      return (
                        <div
                          key={dia.key}
                          className={`rounded-2xl border p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                            cfg.ativo
                              ? isToday
                                ? 'bg-[#FFF8F3] border-[#FF6A00]/60'
                                : 'bg-white border-[#FFD6BA]'
                              : 'bg-neutral-50 border-neutral-200'
                          }`}
                        >
                          <div className="flex items-center justify-between sm:justify-start gap-3 min-w-[180px]">
                            <div>
                              <p className="text-sm font-extrabold text-neutral-900 flex items-center gap-1.5">
                                <span>{dia.label}</span>
                                {isToday && (
                                  <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-[#FF6A00] text-white">
                                    Hoje
                                  </span>
                                )}
                              </p>
                              <p className="text-[11px] text-neutral-500">
                                {cfg.ativo
                                  ? `${cfg.abre} às ${cfg.fecha}`
                                  : 'Fechada neste dia'}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                setHorariosDraft((prev) => ({
                                  ...prev,
                                  [dia.key]: {
                                    ...prev[dia.key],
                                    ativo: !prev[dia.key].ativo,
                                  },
                                }))
                              }
                              className={`h-9 px-3 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer shrink-0 ${
                                cfg.ativo
                                  ? 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
                                  : 'bg-white border-neutral-300 text-neutral-600 hover:bg-neutral-100'
                              }`}
                            >
                              {cfg.ativo ? 'Abre' : 'Fechado'}
                            </button>
                          </div>

                          {cfg.ativo && (
                            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
                              <label className="flex flex-col gap-1 text-[11px] font-bold text-neutral-600">
                                <span>Abre às</span>
                                <input
                                  type="time"
                                  required
                                  value={cfg.abre}
                                  onChange={(ev) => {
                                    const val = ev.target.value;
                                    setHorariosDraft((prev) => ({
                                      ...prev,
                                      [dia.key]: {
                                        ...prev[dia.key],
                                        abre: val,
                                      },
                                    }));
                                  }}
                                  className="h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-extrabold text-neutral-900 font-mono-num focus:outline-none focus:border-[#FF6A00]"
                                />
                              </label>

                              <label className="flex flex-col gap-1 text-[11px] font-bold text-neutral-600">
                                <span>Fecha às</span>
                                <input
                                  type="time"
                                  required
                                  value={cfg.fecha}
                                  onChange={(ev) => {
                                    const val = ev.target.value;
                                    setHorariosDraft((prev) => ({
                                      ...prev,
                                      [dia.key]: {
                                        ...prev[dia.key],
                                        fecha: val,
                                      },
                                    }));
                                  }}
                                  className="h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-extrabold text-neutral-900 font-mono-num focus:outline-none focus:border-[#FF6A00]"
                                />
                              </label>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 text-xs text-neutral-700 space-y-1">
                    <p className="font-extrabold text-[#FF6A00]">
                      Como funciona o controle automático:
                    </p>
                    <p>
                      • Fora do horário cadastrado acima, a loja fecha automaticamente.
                    </p>
                    <p>
                      • Se quiser abrir fora do horário normal, basta apertar <strong>ABRIR LOJA</strong> e confirmar o aviso.
                    </p>
                    <p>
                      • O cronômetro de inatividade ({inactivityDurationMin} min, ajustável com − e +) continua valendo sempre que a loja estiver aberta.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => navigateToSection('home')}
                      className="h-11 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-extrabold cursor-pointer"
                    >
                      Voltar
                    </button>
                    <button
                      type="submit"
                      disabled={busy || horariosSaving || !onUpdateLojaConfig}
                      className="h-11 px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold shadow-sm shadow-[#FF6A00]/20 disabled:opacity-50 inline-flex items-center gap-2 cursor-pointer"
                    >
                      {horariosSaving ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Check className="w-4 h-4" />
                      )}
                      <span>Salvar Horário da Loja</span>
                    </button>
                  </div>
                </div>
              </form>
            ) : activeSection === 'minhas_lojas' ? (
              <div className="space-y-4">
                <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xs">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF6A00]">
                        Rede de Lojas por Cidade
                      </p>
                      <h2 className="text-base sm:text-lg font-extrabold text-neutral-900">
                        Minhas Lojas ({myOwnerLojas.length})
                      </h2>
                      <p className="text-xs text-neutral-600 mt-0.5">
                        Cada loja funciona exclusivamente na sua cidade, com cardápio, pedidos, financeiro e status aberta/fechada totalmente separados.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleOpenAddBranchForm}
                      className="min-h-[44px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm shadow-[#FF6A00]/20 cursor-pointer transition-colors"
                    >
                      <Plus className="w-4 h-4 shrink-0" />
                      {addBranchOpen ? 'Fechar formulário' : 'Adicionar nova loja'}
                    </button>
                  </div>

                  {addBranchOpen && (
                    <form
                      onSubmit={(e) => void handleCreateNewBranch(e)}
                      className="rounded-3xl bg-white border-2 border-[#FFBE8F] overflow-hidden shadow-md"
                    >
                      {/* Cabeçalho profissional da Nova Loja */}
                      <div className="bg-gradient-to-r from-[#FF6A00] to-[#FF8533] px-5 py-4 flex items-center justify-between gap-3 text-white">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
                            <Store className="w-5 h-5 text-white" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-sm sm:text-base font-extrabold leading-tight">
                              Cadastrar Nova Loja
                            </h3>
                            <p className="text-[11px] sm:text-xs text-white/90 truncate">
                              Preencha os dados, marque o alfinete exato no mapa e comece a vender.
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAddBranchOpen(false)}
                          aria-label="Fechar cadastro de nova loja"
                          className="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="p-4 sm:p-6 space-y-6 bg-[#FFFDFB]">
                        {branchError && (
                          <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-bold text-red-700 flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{branchError}</span>
                          </div>
                        )}

                        {/* ETAPA 1: Identidade e Contato */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-2.5 pb-2 border-b border-[#FFE5D4]">
                            <span className="w-6 h-6 rounded-full bg-[#FF6A00] text-white text-xs font-black flex items-center justify-center shrink-0">
                              1
                            </span>
                            <div>
                              <h4 className="text-xs sm:text-sm font-extrabold text-neutral-900">
                                Identidade e Dados da Loja
                              </h4>
                              <p className="text-[11px] text-neutral-500">
                                Nome comercial, logo opcional, categoria e contato da nova unidade.
                              </p>
                            </div>
                          </div>

                          {/* Upload opcional da logo da nova loja */}
                          <div className="flex flex-wrap items-center gap-4 p-3.5 rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA]">
                            <div className="w-16 h-16 rounded-2xl bg-white border-2 border-[#FFD6BA] overflow-hidden flex items-center justify-center shrink-0 shadow-2xs">
                              {isSafeImageSrc(branchForm.imagemUrl) ? (
                                <img
                                  src={branchForm.imagemUrl}
                                  alt="Prévia da logo"
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <Store className="w-7 h-7 text-[#FF6A00]/60" />
                              )}
                            </div>
                            <div className="flex-1 min-w-[180px] space-y-1.5">
                              <p className="text-xs font-extrabold text-neutral-900">
                                Logo ou foto da fachada (opcional)
                              </p>
                              <p className="text-[11px] text-neutral-500">
                                Destaca sua nova loja na vitrine para os clientes da região.
                              </p>
                              <div className="flex flex-wrap items-center gap-2">
                                <label className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFBE8F] text-[#FF6A00] text-xs font-extrabold cursor-pointer transition-colors">
                                  <Camera className="w-3.5 h-3.5" />
                                  {branchLogoBusy
                                    ? 'Processando...'
                                    : branchForm.imagemUrl
                                    ? 'Trocar logo'
                                    : 'Enviar logo'}
                                  <input
                                    type="file"
                                    accept="image/*"
                                    disabled={branchLogoBusy}
                                    onChange={(e) => {
                                      void handleBranchLogoUpload(e.target.files?.[0]);
                                      e.target.value = '';
                                    }}
                                    className="hidden"
                                  />
                                </label>
                                {branchForm.imagemUrl && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setBranchForm((f) => ({ ...f, imagemUrl: '' }))
                                    }
                                    className="h-9 px-3 rounded-xl text-[11px] font-bold text-neutral-600 hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
                                  >
                                    Remover
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <div>
                              <label className="block text-[11px] font-extrabold text-neutral-700 mb-1">
                                Nome da nova loja *
                              </label>
                              <input
                                type="text"
                                required
                                value={branchForm.nome}
                                onChange={(e) =>
                                  setBranchForm((f) => ({ ...f, nome: e.target.value }))
                                }
                                placeholder="Ex: Pizzaria Central - Unidade 2"
                                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-semibold text-neutral-900"
                              />
                            </div>

                            <div>
                              <label className="block text-[11px] font-extrabold text-neutral-700 mb-1">
                                Categoria *
                              </label>
                              <select
                                value={branchForm.categoria}
                                onChange={(e) => {
                                  const nextCat = e.target.value;
                                  setBranchForm((f) => ({
                                    ...f,
                                    categoria: nextCat,
                                    usaEntregadorProprio: isAguaEGasCategory(nextCat)
                                      ? true
                                      : f.usaEntregadorProprio,
                                  }));
                                }}
                                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-bold text-neutral-800"
                              >
                                {STORE_CATEGORY_PRESETS.map((cat) => (
                                  <option key={cat} value={cat}>
                                    {cat}
                                  </option>
                                ))}
                              </select>
                            </div>

                            {branchForm.categoria === 'Outro' && (
                              <div className="sm:col-span-2">
                                <label className="block text-[11px] font-extrabold text-neutral-700 mb-1">
                                  Qual o segmento da loja? *
                                </label>
                                <input
                                  type="text"
                                  required
                                  value={branchForm.categoriaOutro}
                                  onChange={(e) =>
                                    setBranchForm((f) => ({
                                      ...f,
                                      categoriaOutro: e.target.value,
                                    }))
                                  }
                                  placeholder="Ex: Floricultura, Pet Shop, Papelaria..."
                                  className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-medium"
                                />
                              </div>
                            )}

                            <div>
                              <label className="block text-[11px] font-extrabold text-neutral-700 mb-1">
                                Telefone / WhatsApp *
                              </label>
                              <input
                                type="tel"
                                required
                                value={branchForm.telefone}
                                onChange={(e) =>
                                  setBranchForm((f) => ({
                                    ...f,
                                    telefone: e.target.value,
                                  }))
                                }
                                placeholder="(28) 99999-0000"
                                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-medium"
                              />
                            </div>

                            <div>
                              <label className="block text-[11px] font-extrabold text-neutral-700 mb-1">
                                Tempo médio de preparo/entrega
                              </label>
                              <select
                                value={branchForm.tempoEntrega}
                                onChange={(e) =>
                                  setBranchForm((f) => ({
                                    ...f,
                                    tempoEntrega: e.target.value,
                                  }))
                                }
                                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-bold text-neutral-800"
                              >
                                <option value="15-25 min">15-25 min</option>
                                <option value="25-35 min">25-35 min</option>
                                <option value="30-45 min">30-45 min</option>
                                <option value="45-60 min">45-60 min</option>
                                <option value="60-80 min">60-80 min</option>
                              </select>
                            </div>

                            <div className="sm:col-span-2">
                              <label className="block text-[11px] font-extrabold text-neutral-700 mb-1">
                                Chave PIX para repasses desta loja (opcional)
                              </label>
                              <input
                                type="text"
                                value={branchForm.chavePix}
                                onChange={(e) =>
                                  setBranchForm((f) => ({
                                    ...f,
                                    chavePix: e.target.value,
                                  }))
                                }
                                placeholder="CPF, CNPJ, telefone, e-mail ou chave aleatória"
                                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-mono-num"
                              />
                            </div>
                          </div>
                        </div>

                        {/* ETAPA 2: Endereço e Localização Exata com Alfinete no Mapa */}
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#FFE5D4]">
                            <div className="flex items-center gap-2.5">
                              <span className="w-6 h-6 rounded-full bg-[#FF6A00] text-white text-xs font-black flex items-center justify-center shrink-0">
                                2
                              </span>
                              <div>
                                <h4 className="text-xs sm:text-sm font-extrabold text-neutral-900">
                                  Endereço e Localização Exata no Mapa
                                </h4>
                                <p className="text-[11px] text-neutral-500">
                                  Busque pelo CEP ou endereço e posicione o alfinete na porta da nova loja.
                                </p>
                              </div>
                            </div>
                            {branchPinConfirmed && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-extrabold">
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                Ponto confirmado no mapa
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                            <div className="sm:col-span-6">
                              <label className="block text-[11px] font-extrabold text-neutral-700 mb-1">
                                Cidade *
                              </label>
                              <input
                                type="text"
                                required
                                value={branchForm.cidade}
                                onChange={(e) =>
                                  setBranchForm((f) => ({
                                    ...f,
                                    cidade: e.target.value,
                                  }))
                                }
                                placeholder="Ex: Ibatiba"
                                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-medium"
                              />
                            </div>

                            <div className="sm:col-span-2">
                              <label className="block text-[11px] font-extrabold text-neutral-700 mb-1">
                                UF *
                              </label>
                              <input
                                type="text"
                                maxLength={2}
                                value={branchForm.estado}
                                onChange={(e) =>
                                  setBranchForm((f) => ({
                                    ...f,
                                    estado: e.target.value.toUpperCase(),
                                  }))
                                }
                                placeholder="ES"
                                className="w-full h-11 px-3 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-bold uppercase text-center"
                              />
                            </div>

                            <div className="sm:col-span-4 flex items-end">
                              <button
                                type="button"
                                disabled={branchGeoBusy}
                                onClick={() => void handleLocateBranchOnMap()}
                                className="w-full h-11 px-3.5 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFBE8F] text-[#CC4E00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 transition-colors"
                              >
                                {branchGeoBusy ? (
                                  <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                                ) : (
                                  <Search className="w-4 h-4 shrink-0" />
                                )}
                                {branchGeoBusy ? 'Buscando...' : 'Localizar no Mapa'}
                              </button>
                            </div>

                            <div className="sm:col-span-12">
                              <CepAddressInput
                                label="CEP e endereço completo da loja *"
                                required
                                value={branchForm.endereco}
                                onChange={(val) =>
                                  setBranchForm((f) => ({ ...f, endereco: val }))
                                }
                                onCepResolved={(r) => {
                                  setBranchForm((f) => ({
                                    ...f,
                                    cidade: r.cidade || f.cidade,
                                    estado: r.uf || f.estado,
                                  }));
                                  if (
                                    typeof r.lat === 'number' &&
                                    typeof r.lng === 'number' &&
                                    isValidNonZeroCoords(r.lat, r.lng)
                                  ) {
                                    setBranchPinCoords({ lat: r.lat, lng: r.lng });
                                    setBranchPinConfirmed(true);
                                    setBranchPinSource('cep');
                                    setBranchGeoHint(
                                      'CEP localizado no mapa! Se precisar, arraste o alfinete até o ponto exato da fachada.'
                                    );
                                  }
                                }}
                                onLocationResolved={({ lat, lng, source }) => {
                                  if (!isValidNonZeroCoords(lat, lng)) return;
                                  setBranchPinCoords({ lat, lng });
                                  setBranchPinConfirmed(true);
                                  setBranchPinSource(source);
                                  setBranchError(null);
                                  setBranchGeoHint(
                                    'Endereço marcado no mapa! Ajuste o alfinete se necessário.'
                                  );
                                }}
                                placeholder="Rua, número, bairro e cidade"
                              />
                            </div>
                          </div>

                          {branchGeoHint && (
                            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-[11px] font-bold text-emerald-800 flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                              <span>{branchGeoHint}</span>
                            </div>
                          )}

                          {/* Mapa Interativo com Alfinete Arrastável */}
                          <div className="rounded-2xl border-2 border-[#FFD6BA] bg-white p-3.5 sm:p-4 shadow-2xs">
                            <AddressPinMap
                              value={branchPinCoords}
                              pinLabel={branchForm.nome.trim() || 'Nova loja aqui'}
                              title="Marque o local exato da nova loja com o alfinete"
                              helperText="Digite o CEP, clique em Localizar no Mapa, use o GPS ou toque/arraste o alfinete até a porta exata da loja."
                              requireRealLocation={true}
                              realLocationObtained={branchPinConfirmed}
                              locationSource={branchPinSource}
                              onRealLocationObtained={(coords) => {
                                setBranchPinCoords(coords);
                                setBranchPinConfirmed(true);
                                setBranchPinSource('gps');
                                setBranchError(null);
                                setBranchGeoHint(
                                  'Localização obtida pelo GPS! Arraste o alfinete se quiser fazer um ajuste fino.'
                                );
                              }}
                              onManualPinChange={(coords) => {
                                setBranchPinCoords(coords);
                                setBranchPinConfirmed(true);
                                setBranchPinSource('pin');
                                setBranchError(null);
                                setBranchGeoHint(
                                  'Alfinete posicionado manualmente no ponto exato da nova loja.'
                                );
                              }}
                              onChange={(coords) => {
                                setBranchPinCoords(coords);
                              }}
                            />
                          </div>
                        </div>

                        {/* ETAPA 3: Operação e Entrega */}
                        <div className="space-y-3">
                          <div className="flex items-center gap-2.5 pb-2 border-b border-[#FFE5D4]">
                            <span className="w-6 h-6 rounded-full bg-[#FF6A00] text-white text-xs font-black flex items-center justify-center shrink-0">
                              3
                            </span>
                            <div>
                              <h4 className="text-xs sm:text-sm font-extrabold text-neutral-900">
                                Operação e Logística de Entrega
                              </h4>
                              <p className="text-[11px] text-neutral-500">
                                Escolha como os pedidos desta nova loja serão entregues (pode ajustar depois).
                              </p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <button
                              type="button"
                              disabled={isAguaEGasCategory(branchForm.categoria)}
                              onClick={() =>
                                setBranchForm((f) => ({
                                  ...f,
                                  usaEntregadorProprio: false,
                                }))
                              }
                              className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer disabled:opacity-50 ${
                                !branchForm.usaEntregadorProprio &&
                                !isAguaEGasCategory(branchForm.categoria)
                                  ? 'bg-[#FFF5EE] border-[#FF6A00] shadow-xs'
                                  : 'bg-white border-[#FFD6BA] hover:bg-[#FFF8F3]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-extrabold text-neutral-900 inline-flex items-center gap-1.5">
                                  <Bike className="w-4 h-4 text-[#FF6A00]" />
                                  Entregadores do App
                                </span>
                                {!branchForm.usaEntregadorProprio &&
                                  !isAguaEGasCategory(branchForm.categoria) && (
                                    <CheckCircle2 className="w-4 h-4 text-[#FF6A00] shrink-0" />
                                  )}
                              </div>
                              <p className="text-[11px] text-neutral-600 mt-1">
                                Rede de entregadores parceiros disponíveis na cidade da loja.
                              </p>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setBranchForm((f) => ({
                                  ...f,
                                  usaEntregadorProprio: true,
                                }))
                              }
                              className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                                branchForm.usaEntregadorProprio ||
                                isAguaEGasCategory(branchForm.categoria)
                                  ? 'bg-[#FFF5EE] border-[#FF6A00] shadow-xs'
                                  : 'bg-white border-[#FFD6BA] hover:bg-[#FFF8F3]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-extrabold text-neutral-900 inline-flex items-center gap-1.5">
                                  <Store className="w-4 h-4 text-[#FF6A00]" />
                                  Entregador Próprio
                                </span>
                                {(branchForm.usaEntregadorProprio ||
                                  isAguaEGasCategory(branchForm.categoria)) && (
                                  <CheckCircle2 className="w-4 h-4 text-[#FF6A00] shrink-0" />
                                )}
                              </div>
                              <p className="text-[11px] text-neutral-600 mt-1">
                                {isAguaEGasCategory(branchForm.categoria)
                                  ? 'Obrigatório para Água e Gás — entrega pela sua equipe.'
                                  : 'Você usa seus próprios entregadores e configura seu frete.'}
                              </p>
                            </button>
                          </div>
                        </div>

                        {/* Rodapé com ações */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#FFE5D4]">
                          <p className="text-[11px] text-neutral-500">
                            A nova loja já nasce vinculada à sua conta e pronta para cadastrar cardápio.
                          </p>
                          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
                            <button
                              type="button"
                              onClick={() => setAddBranchOpen(false)}
                              className="h-11 px-4 rounded-xl border border-[#FFD6BA] bg-white text-xs font-bold text-neutral-700 hover:bg-[#FFF5EE] cursor-pointer"
                            >
                              Cancelar
                            </button>
                            <button
                              type="submit"
                              disabled={branchSaving}
                              className="h-11 px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 cursor-pointer disabled:opacity-50 transition-all"
                            >
                              {branchSaving ? (
                                <>
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                  Salvando nova loja...
                                </>
                              ) : (
                                <>
                                  <Check className="w-4 h-4" />
                                  Salvar Nova Loja
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
                  )}

                  {/* Lista das lojas do dono */}
                  <div className="space-y-2.5">
                    {myOwnerLojas.map((item) => {
                      const isCurrent = item.id === loja.id;
                      return (
                        <div
                          key={item.id}
                          className={`rounded-2xl p-4 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                            isCurrent
                              ? 'bg-[#FFF5EE] border-[#FF6A00]'
                              : 'bg-white border-[#FFD6BA] hover:border-[#FFBE8F]'
                          }`}
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <div className="w-12 h-12 rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] overflow-hidden flex items-center justify-center shrink-0">
                              {isSafeImageSrc(item.imagemUrl) ? (
                                <img
                                  src={item.imagemUrl}
                                  alt={item.nome}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <Store className="w-5 h-5 text-[#FF6A00]" />
                              )}
                            </div>
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="text-sm sm:text-base font-extrabold text-neutral-900 truncate">
                                  {item.nome}
                                </p>
                                {isCurrent && (
                                  <span className="px-2 py-0.5 rounded-lg bg-[#FF6A00] text-white text-[10px] font-extrabold uppercase">
                                    Loja atual
                                  </span>
                                )}
                                <span
                                  className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold ${
                                    item.ativa
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-neutral-100 text-neutral-600'
                                  }`}
                                >
                                  {item.ativa ? 'Aberta' : 'Fechada'}
                                </span>
                              </div>
                              <p className="text-xs text-neutral-600 flex flex-wrap items-center gap-x-3 gap-y-1">
                                <span className="inline-flex items-center gap-1 font-bold text-[#CC4E00]">
                                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                                  {item.cidade || 'Cidade não informada'}
                                  {item.estado ? ` - ${item.estado}` : ''}
                                </span>
                                <span>{item.categoria}</span>
                                {item.telefone && (
                                  <span className="inline-flex items-center gap-1">
                                    <Phone className="w-3 h-3 shrink-0" />
                                    {item.telefone}
                                  </span>
                                )}
                              </p>
                              {item.endereco && (
                                <p className="text-[11px] text-neutral-500 truncate">
                                  {item.endereco}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="shrink-0">
                            {isCurrent ? (
                              <button
                                type="button"
                                onClick={() => navigateToSection('home')}
                                className="w-full sm:w-auto h-10 px-4 rounded-xl bg-white border border-[#FF6A00] text-[#FF6A00] text-xs font-extrabold cursor-pointer"
                              >
                                Abrir painel
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleRequestSwitchLoja(item)}
                                className="w-full sm:w-auto h-10 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                              >
                                <ArrowLeftRight className="w-3.5 h-3.5" />
                                Entrar nesta loja
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : activeSection === 'perfil' ? (
          <div className="space-y-6">
            {/* Atalho rápido de Minhas Lojas / Adicionar outra loja dentro do Perfil */}
            <div className="bg-gradient-to-r from-[#FFF5EE] to-white border-2 border-[#FFBE8F] rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-[#FF6A00] text-white flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-neutral-900">
                    Minhas Lojas ({myOwnerLojas.length})
                  </p>
                  <p className="text-xs text-neutral-600">
                    Tem loja em outra cidade? Adicione e troque por aqui com pedidos separados.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAddBranchOpen(true);
                  navigateToSection('minhas_lojas');
                }}
                className="min-h-[42px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4 shrink-0" />
                Adicionar outra loja
              </button>
            </div>

            <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFF0E6] pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0 overflow-hidden">
                    {isSafeImageSrc(loja.imagemUrl) ? (
                      <img
                        src={loja.imagemUrl}
                        alt={`Logo ${loja.nome}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Store className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-neutral-900">
                      Perfil da Loja · {loja.nome}
                    </h2>
                    <p className="text-xs text-neutral-500">
                      {loja.categoria}
                      {loja.categoria === 'Outro' && loja.categoriaOutro
                        ? ` (${loja.categoriaOutro})`
                        : ''}{' '}
                      · {loja.endereco}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-xl text-xs font-extrabold ${
                    loja.ativa
                      ? 'bg-emerald-600 text-white'
                      : 'bg-neutral-600 text-white'
                  }`}
                >
                  {loja.ativa ? 'ABERTA' : 'PAUSADA'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3">
                  <span className="text-neutral-500 block">CPF / CNPJ</span>
                  <strong className="font-mono-num text-neutral-900">
                    {loja.documento || 'Não informado'}
                  </strong>
                </div>
                <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3 space-y-1">
                  <span className="text-neutral-500 block">E-mail</span>
                  <strong className="text-neutral-900 break-all block">
                    {loja.email || 'Não informado'}
                  </strong>
                  {isProtectedAdminEmail && (
                    <p className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1 flex items-center gap-1 mt-1">
                      <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                      {ADMIN_EMAIL_LOCKED_MSG}
                    </p>
                  )}
                </div>
                <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3">
                  <span className="text-neutral-500 block">Chave PIX</span>
                  <strong className="font-mono-num text-[#FF6A00]">
                    {loja.chavePix || 'Não informada'}
                  </strong>
                </div>
                <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3">
                  <span className="text-neutral-500 block">Tempo médio</span>
                  <strong className="text-neutral-900">
                    {loja.tempoEntrega}
                  </strong>
                </div>
              </div>
            </div>

            {/* Endereço e Localização da Loja no Mapa */}
            <div
              ref={storeAddressSectionRef}
              className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-xs"
            >
              <div className="flex items-center gap-2.5 border-b border-[#FFF0E6] pb-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-neutral-900">
                    Endereço e Localização da Loja no Mapa
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Atualize o endereço e espete o alfinete no ponto exato da sua loja se cair em local diferente.
                  </p>
                </div>
              </div>

              <CepAddressInput
                label="Endereço completo da loja *"
                required
                value={storeAddressDraft}
                onChange={(nextVal) => {
                  setStoreAddressDraft(nextVal);
                  setStorePinTouchedAfterEdit(false);
                  if (storeAddressFeedback) setStoreAddressFeedback(null);
                }}
                onLocationResolved={({ lat, lng, source }) => {
                  if (!isValidNonZeroCoords(lat, lng)) return;
                  setStorePinCoords({ lat, lng });
                  setStorePinConfirmed(true);
                  setStorePinSource(source);
                  setStorePinTouchedAfterEdit(true);
                  setStoreAddressFeedback(null);
                }}
                headerRight={
                  <button
                    type="button"
                    disabled={storeGeoBusy || !storeAddressDraft.trim()}
                    onClick={() => void handleLocateStoreProfileOnMap()}
                    className="h-8 px-2.5 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFBE8F] text-[#CC4E00] text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50 transition-colors"
                  >
                    {storeGeoBusy ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                    ) : (
                      <Search className="w-3.5 h-3.5 shrink-0" />
                    )}
                    {storeGeoBusy ? 'Localizando...' : 'Localizar no Mapa'}
                  </button>
                }
                placeholder="Rua, número, bairro e cidade"
              />

              <AddressPinMap
                value={storePinCoords}
                pinLabel="Sua loja aqui"
                title="Localização exata da loja no mapa"
                helperText="Se o endereço cair em local diferente, toque no mapa ou arraste o alfinete até a porta da sua loja."
                realLocationObtained={storePinConfirmed}
                locationSource={storePinSource}
                onRealLocationObtained={(coords) => {
                  setStorePinCoords(coords);
                  setStorePinConfirmed(true);
                  setStorePinSource('gps');
                  setStorePinTouchedAfterEdit(true);
                  setStoreAddressFeedback(null);
                }}
                onManualPinChange={(coords) => {
                  setStorePinCoords(coords);
                  setStorePinConfirmed(true);
                  setStorePinSource('pin');
                  setStorePinTouchedAfterEdit(true);
                  setStoreAddressFeedback(null);
                }}
                onChange={(coords) => {
                  setStorePinCoords(coords);
                  setStorePinTouchedAfterEdit(true);
                }}
              />

              <p className="text-[11px] font-semibold text-neutral-500 font-mono-num">
                Coordenadas da loja usadas na rota de entrega: {storePinCoords.lat.toFixed(5)},{' '}
                {storePinCoords.lng.toFixed(5)}
              </p>

              {storeAddressFeedback && (
                <p
                  className={`text-xs font-bold px-3 py-2 rounded-xl border ${
                    storeAddressFeedback.type === 'ok'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-red-50 border-red-200 text-red-700'
                  }`}
                >
                  {storeAddressFeedback.text}
                </p>
              )}

              <button
                type="button"
                disabled={
                  busy ||
                  storeAddressSaving ||
                  !onUpdateLojaConfig ||
                  !storeAddressDraft.trim()
                }
                onClick={() => void handleSaveStoreAddress()}
                className="w-full sm:w-auto h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-colors"
              >
                <Check className="w-4 h-4" />
                {storeAddressSaving
                  ? 'Salvando localização...'
                  : 'Salvar Endereço e Localização da Loja'}
              </button>
            </div>

            {/* Trocar Logo da Loja & Trocar Senha de Acesso */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Trocar Logo */}
              <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 space-y-4 shadow-xs">
                <div className="flex items-center gap-2.5 border-b border-[#FFF0E6] pb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-neutral-900">
                      Logo da Loja
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Envie ou atualize a imagem da sua loja. Você poderá cortar e ajustar antes de salvar.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-24 h-24 rounded-2xl border-2 border-[#FFD6BA] bg-[#FFF8F3] overflow-hidden flex items-center justify-center shrink-0 shadow-xs">
                    {isSafeImageSrc(logoDraft) ? (
                      <img
                        src={logoDraft}
                        alt={`Prévia logo ${loja.nome}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Store className="w-9 h-9 text-[#FF6A00]" />
                    )}
                  </div>
                  <div className="flex-1 w-full space-y-2.5">
                    {isNativeCameraAvailable() ? (
                      <button
                        type="button"
                        disabled={logoValidating || logoSaving}
                        onClick={async () => {
                          try {
                            const dataUrl = await captureNativePhoto({
                              source: 'prompt',
                              direction: 'rear',
                              maxWidth: 720,
                            });
                            if (dataUrl) {
                              await validateAndStageStoreLogo(dataUrl);
                            }
                          } catch (err) {
                            setLogoFeedback({
                              type: 'err',
                              text:
                                err instanceof Error
                                  ? err.message
                                  : 'Não foi possível abrir a câmera ou galeria.',
                            });
                          }
                        }}
                        className="w-full h-10 px-3.5 rounded-xl border-2 border-dashed border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-60"
                      >
                        <Camera className="w-4 h-4 shrink-0" />
                        <span>Tirar foto ou escolher e cortar logo</span>
                      </button>
                    ) : (
                      <label className="w-full h-10 px-3.5 rounded-xl border-2 border-dashed border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors">
                        <ImageIcon className="w-4 h-4 shrink-0" />
                        <span>Escolher e cortar nova logo (PNG, JPG ou WEBP)</span>
                        <input
                          type="file"
                          disabled={logoValidating || logoSaving}
                          accept="image/png,image/jpeg,image/webp"
                          onChange={(e) => void handleSelectStoreLogoFile(e)}
                          className="hidden"
                        />
                      </label>
                    )}
                    <button
                      type="button"
                      disabled={
                        busy ||
                        logoSaving ||
                        logoValidating ||
                        !onUpdateLojaConfig ||
                        !logoDraft.trim() ||
                        logoDraft.trim() === (loja.imagemUrl || '').trim()
                      }
                      onClick={() => void handleSaveStoreLogo()}
                      className="w-full h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                    >
                      <Check className="w-4 h-4" />
                      {logoSaving ? 'Salvando logo...' : 'Salvar Nova Logo'}
                    </button>
                  </div>
                </div>

                {logoFeedback && (
                  <p
                    className={`text-xs font-bold px-3 py-2.5 rounded-xl border leading-relaxed ${
                      logoFeedback.type === 'ok'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-red-50 border-red-300 text-red-700'
                    }`}
                  >
                    {logoFeedback.text}
                  </p>
                )}
              </div>

              {/* Trocar Senha */}
              <form
                onSubmit={(e) => void handleChangeStorePassword(e)}
                className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 space-y-3.5 shadow-xs"
              >
                <div className="flex items-center gap-2.5 border-b border-[#FFF0E6] pb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-neutral-900">
                      Trocar Senha de Acesso
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Altere sua senha de login do painel da loja com segurança.
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div>
                    <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                      Senha Atual
                    </label>
                    <PasswordInput
                      required
                      value={pwdCurrent}
                      onChange={(e) => setPwdCurrent(e.target.value)}
                      placeholder="Digite sua senha atual"
                      className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                        Nova Senha
                      </label>
                      <PasswordInput
                        required
                        minLength={8}
                        value={pwdNew}
                        onChange={(e) => setPwdNew(e.target.value)}
                        placeholder="Mín. 8 chars (letras e números)"
                        className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                        Confirmar Nova Senha
                      </label>
                      <PasswordInput
                        required
                        minLength={8}
                        value={pwdConfirm}
                        onChange={(e) => setPwdConfirm(e.target.value)}
                        placeholder="Repita a nova senha"
                        className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                  </div>
                </div>

                {pwdFeedback && (
                  <p
                    className={`text-xs font-bold px-3 py-2 rounded-xl border ${
                      pwdFeedback.type === 'ok'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-red-50 border-red-200 text-red-700'
                    }`}
                  >
                    {pwdFeedback.text}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={pwdSaving || busy}
                  className="w-full h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                >
                  <Lock className="w-4 h-4" />
                  {pwdSaving ? 'Atualizando senha...' : 'Atualizar Senha'}
                </button>
              </form>
            </div>

            {/* PIN de 4 dígitos da Loja (proteção de Cardápio, Entrega e Frete, Clima, Perfil e Minhas Lojas) */}
            <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFF0E6] pb-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-extrabold text-neutral-900">
                      PIN de Proteção da Loja ({loja.nome})
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Protege Cardápio, Entrega e Frete, Horário da Loja, Perfil da Loja e Minhas Lojas. As abas Pedidos e Clima Sincronizado permanecem sempre liberadas.
                    </p>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-extrabold shrink-0 ${
                    hasStorePanelPin
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {hasStorePanelPin ? 'PIN ativo nesta loja' : 'PIN ainda não criado'}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {hasStorePanelPin
                    ? 'Para trocar o PIN desta loja, será solicitado o PIN atual de 4 dígitos antes de definir o novo. Após 3 erros seguidos, o acesso bloqueia por 5 minutos.'
                    : 'Crie agora o PIN de 4 dígitos desta loja para proteger as configurações administrativas.'}
                </p>
                <button
                  type="button"
                  onClick={() => void handleOpenChangeStorePinModal()}
                  className="w-full sm:w-auto min-h-[44px] px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-xs shrink-0 cursor-pointer transition-colors"
                >
                  <KeyRound className="w-4 h-4 shrink-0" />
                  {hasStorePanelPin ? 'Trocar PIN da Loja' : 'Criar PIN da Loja'}
                </button>
              </div>
            </div>

            {/* Controle de Peso por Categoria & Tipo de Entregador */}
            <form
              onSubmit={handleSaveLojaPesoConfig}
              className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FFF0E6] pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-neutral-900">
                      Categoria, Limite de Peso &amp; Tipo de Entregador
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Regras automáticas aplicadas no carrinho e no servidor do
                      BTMFood.
                    </p>
                  </div>
                </div>
                <span
                  className={`text-xs font-extrabold px-3 py-1 rounded-xl ${
                    configUsesCustomOwnDelivery
                      ? 'bg-emerald-100 text-emerald-800'
                      : !isSupermercadoCategory(
                          configCategoria,
                          weightRestrictedCats
                        )
                      ? 'bg-neutral-100 text-neutral-700'
                      : configProprio
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-[#FFF0E6] text-[#FF6A00]'
                  }`}
                >
                  {configIsAguaGas
                    ? 'Água e Gás · Entrega própria'
                    : configIsDelivery && configProprio
                    ? 'Delivery · Entrega própria'
                    : !isSupermercadoCategory(
                        configCategoria,
                        weightRestrictedCats
                      )
                    ? 'Sem limite de peso'
                    : configProprio
                    ? configLimitePeso.trim()
                      ? `Entregador próprio · Limite ${configLimitePeso} kg`
                      : 'Entregador próprio · Sem limite'
                    : `Entregador BTMFood · Limite ${maxSupermarketKg} kg`}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                    Categoria do Estabelecimento
                  </label>
                  <select
                    value={configCategoria}
                    onChange={(e) => {
                      const nextCat = e.target.value;
                      setConfigCategoria(nextCat);
                      if (isAguaEGasCategory(nextCat)) {
                        setConfigProprio(true);
                      }
                    }}
                    className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm font-medium focus:outline-none focus:border-[#FF6A00]"
                  >
                    {STORE_CATEGORY_PRESETS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                    Modelo de Entregador Padrão{' '}
                    {!configIsAguaGas
                      ? `(trava de ${LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS}h após trocar)`
                      : ''}
                  </label>
                  {configIsAguaGas ? (
                    <div className="min-h-[44px] py-2 px-3 rounded-xl border-2 border-emerald-500 bg-emerald-50 text-emerald-900 text-xs font-extrabold flex items-center justify-center text-center">
                      Entrega Própria Obrigatória (Sem entregador do app)
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          disabled={!podeTrocarEntregaAgora}
                          aria-disabled={!podeTrocarEntregaAgora}
                          onClick={() => {
                            if (!podeTrocarEntregaAgora) return;
                            setConfigProprio(false);
                          }}
                          className={`min-h-[44px] py-1.5 px-2.5 rounded-xl border text-xs font-extrabold leading-tight text-center transition-colors inline-flex items-center justify-center gap-1.5 ${
                            !podeTrocarEntregaAgora
                              ? !loja.usaEntregadorProprio
                                ? 'bg-neutral-400 text-white border-neutral-400 opacity-60 cursor-not-allowed pointer-events-none'
                                : 'bg-neutral-200 text-neutral-500 border-neutral-300 opacity-50 cursor-not-allowed pointer-events-none'
                              : !configProprio
                              ? 'bg-[#FF6A00] text-white border-[#FF6A00] cursor-pointer'
                              : 'bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA] cursor-pointer'
                          }`}
                        >
                          {!podeTrocarEntregaAgora && <Lock className="w-3.5 h-3.5 shrink-0" />}
                          <span>Entrega do APP</span>
                        </button>
                        <button
                          type="button"
                          disabled={!podeTrocarEntregaAgora}
                          aria-disabled={!podeTrocarEntregaAgora}
                          onClick={() => {
                            if (!podeTrocarEntregaAgora) return;
                            setConfigProprio(true);
                          }}
                          className={`min-h-[44px] py-1.5 px-2.5 rounded-xl border text-xs font-extrabold leading-tight text-center transition-colors inline-flex items-center justify-center gap-1.5 ${
                            !podeTrocarEntregaAgora
                              ? loja.usaEntregadorProprio
                                ? 'bg-neutral-400 text-white border-neutral-400 opacity-60 cursor-not-allowed pointer-events-none'
                                : 'bg-neutral-200 text-neutral-500 border-neutral-300 opacity-50 cursor-not-allowed pointer-events-none'
                              : configProprio
                              ? 'bg-emerald-600 text-white border-emerald-600 cursor-pointer'
                              : 'bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA] cursor-pointer'
                          }`}
                        >
                          {!podeTrocarEntregaAgora && <Lock className="w-3.5 h-3.5 shrink-0" />}
                          <span>Entrega PRÓPRIA</span>
                        </button>
                      </div>
                      {!podeTrocarEntregaAgora ? (
                        <div className="rounded-xl bg-red-50 border border-red-300 px-3 py-2.5 space-y-1 text-[11px]">
                          <p className="font-extrabold text-red-700 font-mono-num">
                            Liberado em {deliverySwitchCooldown.remainingLabel}
                          </p>
                          <p className="font-semibold text-neutral-700">
                            Modo ativo:{' '}
                            <strong className="text-neutral-900">
                              {loja.usaEntregadorProprio ? 'Entrega PRÓPRIA' : 'Entrega do APP'}
                            </strong>{' '}
                            · Libera automaticamente em {proximaTrocaEntregaTexto}. Só o ADM pode liberar antes das {LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS}h.
                          </p>
                        </div>
                      ) : (
                        <p className="text-[11px] font-semibold text-neutral-600">
                          Atenção: ao trocar o modo de entrega, os dois botões ficam travados por {LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS} horas. Depois libera sozinho; só o ADM consegue liberar antes.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {configUsesCustomOwnDelivery ? (
                <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-4 space-y-3 text-xs text-emerald-950">
                  <div className="space-y-1">
                    <p className="font-extrabold text-emerald-900 text-sm">
                      {configIsAguaGas
                        ? 'Água e Gás — Entrega Própria da Loja'
                        : 'Entrega Própria da Loja'}
                    </p>
                    <p className="text-emerald-900/90 leading-relaxed">
                      Configure o frete inicial e o valor por quilômetro rodado:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-emerald-900 mb-1">
                        Frete inicial (R$)
                      </label>
                      <input
                        type="text"
                        name="valor_inicial"
                        inputMode="decimal"
                        value={configValorInicial}
                        onChange={(e) => setConfigValorInicial(e.target.value)}
                        placeholder="Ex: 3,00"
                        className="w-full h-10 px-3 rounded-xl border border-emerald-300 bg-white text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-emerald-600"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-emerald-900 mb-1">
                        Valor por Km (R$)
                      </label>
                      <input
                        type="text"
                        name="valor_por_km"
                        inputMode="decimal"
                        value={configValorPorKm}
                        onChange={(e) => setConfigValorPorKm(e.target.value)}
                        placeholder="Ex: 1,50"
                        className="w-full h-10 px-3 rounded-xl border border-emerald-300 bg-white text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                  </div>
                  {(() => {
                    const pIni = parseDecimalBr(configValorInicial);
                    const pKm = parseDecimalBr(configValorPorKm);
                    if (
                      Number.isFinite(pIni) &&
                      pIni >= 0 &&
                      Number.isFinite(pKm) &&
                      pKm >= 0
                    ) {
                      return (
                        <p className="text-[11px] text-emerald-800 font-semibold">
                          Exemplo para cliente a 4 km:{' '}
                          <strong className="font-mono-num">
                            {formatBRL(pIni + 4 * pKm)}
                          </strong>
                        </p>
                      );
                    }
                    return null;
                  })()}
                </div>
              ) : !isSupermercadoCategory(
                configCategoria,
                weightRestrictedCats
              ) ? (
                <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-3.5 text-xs text-neutral-700">
                  {configIsFarmacia ? (
                    <>
                      <strong>Farmácia:</strong> sem limite de peso por pedido e
                      com a regra de segurança ativa — o entregador informa a{' '}
                      <strong>senha de confirmação</strong> ao cliente para
                      liberar/receber o pedido.
                    </>
                  ) : (
                    <>
                      <strong>Delivery:</strong> sem limite de peso por pedido.
                      As categorias dos produtos do seu cardápio (Marmitas,
                      Bebidas, Sobremesas, etc.) são criadas e escolhidas no{' '}
                      <strong>Cardápio / Produtos</strong>.
                    </>
                  )}
                </div>
              ) : !configProprio ? (
                <div className="bg-[#FFF0E6] border-2 border-[#FF6A00]/40 rounded-2xl p-3.5 text-xs text-neutral-800 space-y-1">
                  <p className="font-extrabold text-[#FF6A00]">
                    Supermercado com entregador do BTMFood: Limite fixo de{' '}
                    {maxSupermarketKg} KG por pedido
                  </p>
                  <p>
                    Se o pedido passar de <strong>{maxSupermarketKg} kg</strong>,
                    o checkout trava automaticamente e o cliente precisa retirar
                    algum item para finalizar.
                  </p>
                </div>
              ) : (
                <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 space-y-3 text-xs text-emerald-950">
                  <p className="font-extrabold text-emerald-800">
                    Supermercado com entregador PRÓPRIO: o BTMFood não trava em{' '}
                    {maxSupermarketKg} kg — você define o seu limite!
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="font-bold text-emerald-900">
                      Limite máximo por pedido (kg):
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      placeholder="Ex: 10, 15, 20 (vazio = sem limite)"
                      value={configLimitePeso}
                      onChange={(e) => setConfigLimitePeso(e.target.value)}
                      className="w-full sm:w-52 h-10 px-3 rounded-xl border border-emerald-300 bg-white text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-emerald-600"
                    />
                    {['10', '15', '20'].map((kg) => (
                      <button
                        key={kg}
                        type="button"
                        onClick={() => setConfigLimitePeso(kg)}
                        className={`h-9 px-3 rounded-xl border text-xs font-extrabold transition-colors ${
                          configLimitePeso === kg
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                        }`}
                      >
                        {kg} KG
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setConfigLimitePeso('')}
                      className={`h-9 px-3 rounded-xl border text-xs font-extrabold transition-colors ${
                        configLimitePeso.trim() === ''
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-white text-neutral-700 border-emerald-300 hover:bg-emerald-100'
                      }`}
                    >
                      Sem limite
                    </button>
                  </div>
                </div>
              )}

              {configFeedback && (
                <div
                  className={`text-xs font-bold px-3.5 py-2.5 rounded-xl border ${
                    configFeedback.type === 'err'
                      ? 'bg-red-50 border-red-200 text-red-700'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  }`}
                >
                  {configFeedback.text}
                </div>
              )}

              {onUpdateLojaConfig && (
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full sm:w-auto h-11 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors"
                  >
                    Salvar Regra da Loja
                  </button>
                </div>
              )}
            </form>
          </div>
        ) : activeSection === 'cardapio' ? (
          <div className="space-y-6">
            {cardapioFeedback && (
              <div
                className={`rounded-2xl px-4 py-3 text-xs font-bold border flex items-center justify-between gap-2 ${
                  cardapioFeedback.type === 'ok'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-red-50 border-red-200 text-red-700'
                }`}
              >
                <span>{cardapioFeedback.text}</span>
                <button
                  type="button"
                  onClick={() => setCardapioFeedback(null)}
                  className="text-xs font-extrabold opacity-75 hover:opacity-100 px-2 py-0.5 cursor-pointer"
                >
                  OK
                </button>
              </div>
            )}

            {/* 1. ADICIONAR NOVO PRODUTO AO CARDÁPIO */}
            <form
              noValidate
              onSubmit={(e) => void handleAddCardapioItem(e)}
              className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-4 sm:p-6 space-y-4 shadow-xs"
            >
              <div className="border-b border-[#FFF0E6] pb-3">
                <h2 className="text-base sm:text-lg font-extrabold text-neutral-900">
                  Adicionar Produto ao Cardápio
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Preencha os campos abaixo e clique em Adicionar ao Cardápio para publicar direto para os clientes.
                </p>
              </div>

              {isDeliveryMenuEnabled && (
                <div className="space-y-1">
                  <label
                    htmlFor="new-item-categoria-btn"
                    className="block text-[11px] font-bold text-neutral-600"
                  >
                    Categoria do produto no cardápio *
                  </label>
                  <MenuCategoryPicker
                    id="new-item-categoria-btn"
                    value={newItemForm.categoriaCardapio}
                    existingCategories={storeMenuCategories}
                    disabled={busy || cardapioSaving}
                    error={
                      Boolean(
                        cardapioFeedback?.type === 'err' &&
                          !cleanMenuCategoryName(newItemForm.categoriaCardapio)
                      )
                    }
                    placeholder="Toque para escolher ou criar (ex: Marmitas, Bebidas)"
                    onChange={(nextCategory) => {
                      const resolved = registerMenuCategory(nextCategory);
                      setNewItemForm((f) => ({
                        ...f,
                        categoriaCardapio: resolved,
                      }));
                      if (cardapioFeedback?.type === 'err') {
                        setCardapioFeedback(null);
                      }
                    }}
                  />
                  <p className="text-[11px] text-neutral-500">
                    Escolha uma categoria do seu cardápio ou crie uma nova digitando o nome.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                    Nome do produto *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: X-Bacon Artesanal, Açaí 500ml..."
                    value={newItemForm.nome}
                    onChange={(e) => {
                      setNewItemForm((f) => ({ ...f, nome: e.target.value }));
                      if (cardapioFeedback?.type === 'err') setCardapioFeedback(null);
                    }}
                    className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                    Descrição / ingredientes
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Pão brioche, carne 160g, queijo e bacon"
                    value={newItemForm.descricao}
                    onChange={(e) =>
                      setNewItemForm((f) => ({
                        ...f,
                        descricao: e.target.value,
                      }))
                    }
                    className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                    Preço de venda (R$) *
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    required
                    placeholder="Ex: 25,90"
                    value={newItemForm.preco}
                    onChange={(e) => {
                      setNewItemForm((f) => ({ ...f, preco: e.target.value }));
                      if (cardapioFeedback?.type === 'err') setCardapioFeedback(null);
                    }}
                    className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                    Peso aproximado (kg)
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="Ex: 0,5"
                    value={newItemForm.pesoKg}
                    onChange={(e) =>
                      setNewItemForm((f) => ({ ...f, pesoKg: e.target.value }))
                    }
                    className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                    Foto do produto (link ou galeria)
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      placeholder="Link da foto (opcional)"
                      value={newItemForm.imagemUrl}
                      onChange={(e) =>
                        setNewItemForm((f) => ({
                          ...f,
                          imagemUrl: e.target.value,
                        }))
                      }
                      className="flex-1 min-w-0 h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                    />
                    {isNativeCameraAvailable() ? (
                      <button
                        type="button"
                        title="Tirar foto com a câmera ou escolher da galeria"
                        onClick={async () => {
                          try {
                            const dataUrl = await captureNativePhoto({
                              source: 'prompt',
                              direction: 'rear',
                              maxWidth: 960,
                            });
                            if (dataUrl) {
                              setNewItemForm((f) => ({
                                ...f,
                                imagemUrl: dataUrl,
                              }));
                            }
                          } catch (err) {
                            onNotify?.(
                              'err',
                              err instanceof Error
                                ? err.message
                                : 'Erro ao abrir câmera ou galeria.'
                            );
                          }
                        }}
                        className="h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer shrink-0"
                      >
                        <Camera className="w-4 h-4" />
                        Foto
                      </button>
                    ) : (
                      <label
                        title="Enviar foto do dispositivo"
                        className="h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer shrink-0"
                      >
                        <ImageIcon className="w-4 h-4" />
                        Foto
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            e.target.value = '';
                            if (!file) return;
                            try {
                              const dataUrl = await compressImageFileToDataUrl(file);
                              setNewItemForm((f) => ({
                                ...f,
                                imagemUrl: dataUrl,
                              }));
                            } catch (err) {
                              onNotify?.(
                                'err',
                                err instanceof Error
                                  ? err.message
                                  : 'Erro ao carregar foto.'
                              );
                            }
                          }}
                        />
                      </label>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold text-neutral-600">
                  Tipo de montagem do produto
                </label>
                <div className="grid grid-cols-2 sm:inline-flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setNewItemForm((f) => ({
                        ...f,
                        modoMontagem: 'MONTADO',
                      }))
                    }
                    className={`min-h-[42px] px-4 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${
                      newItemForm.modoMontagem === 'MONTADO'
                        ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                        : 'bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA]'
                    }`}
                  >
                    Já vem montado
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setNewItemForm((f) => ({
                        ...f,
                        modoMontagem: 'CLIENTE_MONTA',
                      }))
                    }
                    className={`min-h-[42px] px-4 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${
                      newItemForm.modoMontagem === 'CLIENTE_MONTA'
                        ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                        : 'bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA]'
                    }`}
                  >
                    Cliente monta
                  </button>
                </div>
              </div>

              {newItemForm.modoMontagem === 'CLIENTE_MONTA' && (
                <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5 space-y-3">
                  <p className="text-xs font-extrabold text-[#FF6A00]">
                    Adicionais / ingredientes para o cliente escolher:
                  </p>
                  {newItemForm.opcoesMontagem.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {newItemForm.opcoesMontagem.map((op, i) => (
                        <span
                          key={op.id}
                          className="inline-flex items-center gap-1.5 text-xs bg-white border border-[#FFD6BA] px-2.5 py-1 rounded-lg font-semibold text-neutral-800"
                        >
                          {op.nome}
                          {op.precoAdicional > 0
                            ? ` (+${formatBRL(op.precoAdicional)})`
                            : ''}
                          <button
                            type="button"
                            onClick={() =>
                              setNewItemForm((f) => ({
                                ...f,
                                opcoesMontagem: f.opcoesMontagem.filter(
                                  (_, idx) => idx !== i
                                ),
                              }))
                            }
                            className="text-red-600 font-bold ml-0.5 cursor-pointer"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end">
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                        Nome do adicional / opção
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Morango, Leite condensado, Bacon"
                        value={newOptDraft.nome}
                        onChange={(e) =>
                          setNewOptDraft((d) => ({
                            ...d,
                            nome: e.target.value,
                          }))
                        }
                        className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                        Valor adicional (+ R$)
                      </label>
                      <input
                        type="text"
                        inputMode="decimal"
                        placeholder="0,00"
                        value={newOptDraft.precoAdicional}
                        onChange={(e) =>
                          setNewOptDraft((d) => ({
                            ...d,
                            precoAdicional: e.target.value,
                          }))
                        }
                        className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleAddNewItemOpt}
                      className="h-10 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold cursor-pointer transition-colors"
                    >
                      + Adicionar opção
                    </button>
                  </div>
                </div>
              )}

              <div className="pt-1 space-y-2">
                {cardapioFeedback && !editingItemId && (
                  <p
                    className={`text-xs font-bold ${
                      cardapioFeedback.type === 'ok'
                        ? 'text-emerald-700'
                        : 'text-red-600'
                    }`}
                  >
                    {cardapioFeedback.text}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={busy || cardapioSaving}
                  className="w-full sm:w-auto min-h-[48px] px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.99] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer relative z-10"
                >
                  <Plus className="w-4 h-4 shrink-0" />
                  {cardapioSaving ? 'Salvando...' : 'Adicionar ao Cardápio'}
                </button>
              </div>
            </form>

            {/* 2. EDITAR CARDÁPIO — LISTA DE PRODUTOS CADASTRADOS */}
            <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-4 sm:p-6 space-y-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#FFF0E6] pb-3">
                <div className="min-w-0">
                  <h2 className="text-base sm:text-lg font-extrabold text-neutral-900">
                    Editar Cardápio ({cardapioDraft.length})
                  </h2>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Toque em <strong>Editar</strong> em qualquer produto para alterar nome, descrição, preço, foto ou adicionais.
                  </p>
                </div>
                {onUpdateLojaConfig && cardapioDraft.length > 0 && (
                  <button
                    type="button"
                    disabled={busy || cardapioSaving}
                    onClick={() => void handleSaveCardapio()}
                    className="w-full sm:w-auto min-h-[42px] px-4 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold transition-colors cursor-pointer"
                  >
                    Salvar Cardápio
                  </button>
                )}
              </div>

              {cardapioDraft.length === 0 ? (
                <div className="text-center py-8 text-xs text-neutral-500">
                  Nenhum produto cadastrado ainda. Use o formulário acima para adicionar seu primeiro item ao cardápio.
                </div>
              ) : (
                <div className="space-y-5">
                  {(isDeliveryMenuEnabled
                    ? groupedCardapio
                    : [{ category: '', key: '__all__', items: cardapioDraft }]
                  ).map((group) => (
                    <div key={group.key} className="space-y-2.5">
                      {isDeliveryMenuEnabled && (
                        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA]">
                          <h3 className="text-xs sm:text-sm font-extrabold text-[#FF6A00] truncate">
                            {group.category}
                          </h3>
                          <span className="text-[11px] font-extrabold text-neutral-700 bg-white border border-[#FFD6BA] px-2 py-0.5 rounded-lg shrink-0">
                            {group.items.length}{' '}
                            {group.items.length === 1 ? 'item' : 'itens'}
                          </span>
                        </div>
                      )}
                      <div className="space-y-3">
                        {group.items.map((item) => {
                          const isEditing = editingItemId === item.id && editItemForm !== null;

                    if (isEditing && editItemForm) {
                      return (
                        <form
                          key={item.id}
                          noValidate
                          onSubmit={(e) => void handleSaveEditCardapioItem(e)}
                          className="bg-[#FFF8F3] border-2 border-[#FF6A00] rounded-2xl p-4 space-y-3.5"
                        >
                          <div className="flex items-center justify-between gap-2 border-b border-[#FFD6BA] pb-2.5">
                            <p className="text-xs font-extrabold text-[#FF6A00]">
                              Editando produto: {item.nome}
                            </p>
                            <button
                              type="button"
                              onClick={handleCancelEditCardapioItem}
                              className="text-xs font-bold text-neutral-500 hover:text-neutral-800 px-2 py-1 cursor-pointer"
                            >
                              Cancelar
                            </button>
                          </div>

                          {isDeliveryMenuEnabled && (
                            <div className="space-y-1">
                              <label className="block text-[11px] font-bold text-neutral-600">
                                Categoria do produto no cardápio *
                              </label>
                              <MenuCategoryPicker
                                compact
                                value={editItemForm.categoriaCardapio}
                                existingCategories={storeMenuCategories}
                                disabled={busy || cardapioSaving}
                                error={
                                  Boolean(
                                    cardapioFeedback?.type === 'err' &&
                                      !cleanMenuCategoryName(
                                        editItemForm.categoriaCardapio
                                      )
                                  )
                                }
                                placeholder="Toque para escolher ou criar categoria"
                                onChange={(nextCategory) => {
                                  const resolved = registerMenuCategory(nextCategory);
                                  setEditItemForm((prev) =>
                                    prev
                                      ? {
                                          ...prev,
                                          categoriaCardapio: resolved,
                                        }
                                      : prev
                                  );
                                  if (cardapioFeedback?.type === 'err') {
                                    setCardapioFeedback(null);
                                  }
                                }}
                              />
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                                Nome do produto *
                              </label>
                              <input
                                type="text"
                                required
                                value={editItemForm.nome}
                                onChange={(e) =>
                                  setEditItemForm((prev) =>
                                    prev ? { ...prev, nome: e.target.value } : prev
                                  )
                                }
                                className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                                Descrição / ingredientes
                              </label>
                              <input
                                type="text"
                                value={editItemForm.descricao}
                                onChange={(e) =>
                                  setEditItemForm((prev) =>
                                    prev ? { ...prev, descricao: e.target.value } : prev
                                  )
                                }
                                className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                                Preço de venda (R$) *
                              </label>
                              <input
                                type="text"
                                inputMode="decimal"
                                required
                                value={editItemForm.preco}
                                onChange={(e) =>
                                  setEditItemForm((prev) =>
                                    prev ? { ...prev, preco: e.target.value } : prev
                                  )
                                }
                                className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                                Peso aproximado (kg)
                              </label>
                              <input
                                type="text"
                                inputMode="decimal"
                                value={editItemForm.pesoKg}
                                onChange={(e) =>
                                  setEditItemForm((prev) =>
                                    prev ? { ...prev, pesoKg: e.target.value } : prev
                                  )
                                }
                                className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                                Foto do produto (link ou galeria)
                              </label>
                              <div className="flex gap-1.5">
                                <input
                                  type="text"
                                  placeholder="Link da foto (opcional)"
                                  value={editItemForm.imagemUrl}
                                  onChange={(e) =>
                                    setEditItemForm((prev) =>
                                      prev ? { ...prev, imagemUrl: e.target.value } : prev
                                    )
                                  }
                                  className="flex-1 min-w-0 h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs text-neutral-900"
                                />
                                {isNativeCameraAvailable() ? (
                                  <button
                                    type="button"
                                    onClick={async () => {
                                      try {
                                        const dataUrl = await captureNativePhoto({
                                          source: 'prompt',
                                          direction: 'rear',
                                          maxWidth: 960,
                                        });
                                        if (dataUrl) {
                                          setEditItemForm((prev) =>
                                            prev ? { ...prev, imagemUrl: dataUrl } : prev
                                          );
                                        }
                                      } catch (err) {
                                        onNotify?.(
                                          'err',
                                          err instanceof Error
                                            ? err.message
                                            : 'Erro ao abrir câmera ou galeria.'
                                        );
                                      }
                                    }}
                                    className="h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer shrink-0"
                                  >
                                    <Camera className="w-3.5 h-3.5" />
                                    Foto
                                  </button>
                                ) : (
                                  <label className="h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer shrink-0">
                                    <ImageIcon className="w-3.5 h-3.5" />
                                    Foto
                                    <input
                                      type="file"
                                      accept="image/*"
                                      className="hidden"
                                      onChange={async (e) => {
                                        const file = e.target.files?.[0];
                                        e.target.value = '';
                                        if (!file) return;
                                        try {
                                          const dataUrl = await compressImageFileToDataUrl(file);
                                          setEditItemForm((prev) =>
                                            prev ? { ...prev, imagemUrl: dataUrl } : prev
                                          );
                                        } catch (err) {
                                          onNotify?.(
                                            'err',
                                            err instanceof Error
                                              ? err.message
                                              : 'Erro ao carregar foto.'
                                          );
                                        }
                                      }}
                                    />
                                  </label>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-[11px] font-bold text-neutral-600">
                              Tipo de montagem do produto
                            </label>
                            <div className="grid grid-cols-2 sm:inline-flex gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setEditItemForm((prev) =>
                                    prev ? { ...prev, modoMontagem: 'MONTADO' } : prev
                                  )
                                }
                                className={`min-h-[40px] px-4 rounded-xl text-xs font-extrabold border cursor-pointer ${
                                  editItemForm.modoMontagem === 'MONTADO'
                                    ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                                    : 'bg-white text-neutral-700 border-[#FFD6BA]'
                                }`}
                              >
                                Já vem montado
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setEditItemForm((prev) =>
                                    prev ? { ...prev, modoMontagem: 'CLIENTE_MONTA' } : prev
                                  )
                                }
                                className={`min-h-[40px] px-4 rounded-xl text-xs font-extrabold border cursor-pointer ${
                                  editItemForm.modoMontagem === 'CLIENTE_MONTA'
                                    ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                                    : 'bg-white text-neutral-700 border-[#FFD6BA]'
                                }`}
                              >
                                Cliente monta
                              </button>
                            </div>
                          </div>

                          {editItemForm.modoMontagem === 'CLIENTE_MONTA' && (
                            <div className="bg-white border border-[#FFD6BA] rounded-xl p-3 space-y-2.5">
                              <p className="text-[11px] font-extrabold text-[#FF6A00]">
                                Opções / adicionais deste produto:
                              </p>
                              {editItemForm.opcoesMontagem.length > 0 && (
                                <div className="flex flex-wrap gap-1.5">
                                  {editItemForm.opcoesMontagem.map((op, opIdx) => (
                                    <span
                                      key={op.id}
                                      className="inline-flex items-center gap-1.5 text-[11px] bg-[#FFF0E6] border border-[#FFD6BA] text-neutral-800 px-2.5 py-1 rounded-lg font-semibold"
                                    >
                                      {op.nome}
                                      {op.precoAdicional > 0
                                        ? ` (+${formatBRL(op.precoAdicional)})`
                                        : ''}
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setEditItemForm((prev) =>
                                            prev
                                              ? {
                                                  ...prev,
                                                  opcoesMontagem: prev.opcoesMontagem.filter(
                                                    (_, j) => j !== opIdx
                                                  ),
                                                }
                                              : prev
                                          )
                                        }
                                        className="text-red-600 font-bold ml-0.5 cursor-pointer"
                                      >
                                        ×
                                      </button>
                                    </span>
                                  ))}
                                </div>
                              )}
                              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-end">
                                <div className="sm:col-span-2">
                                  <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                                    Nome do adicional / opção
                                  </label>
                                  <input
                                    type="text"
                                    placeholder="Ex: Morango, Bacon"
                                    value={editOptDraft.nome}
                                    onChange={(e) =>
                                      setEditOptDraft((d) => ({
                                        ...d,
                                        nome: e.target.value,
                                      }))
                                    }
                                    className="w-full h-9 px-2.5 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3] text-xs"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[11px] font-bold text-neutral-600 mb-1">
                                    Valor adicional (+ R$)
                                  </label>
                                  <input
                                    type="text"
                                    inputMode="decimal"
                                    placeholder="0,00"
                                    value={editOptDraft.precoAdicional}
                                    onChange={(e) =>
                                      setEditOptDraft((d) => ({
                                        ...d,
                                        precoAdicional: e.target.value,
                                      }))
                                    }
                                    className="w-full h-9 px-2.5 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3] text-xs font-mono-num"
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={handleAddEditItemOpt}
                                  className="h-9 px-3 rounded-lg bg-[#FF6A00] text-white text-xs font-bold cursor-pointer"
                                >
                                  + Opção
                                </button>
                              </div>
                            </div>
                          )}

                          <div className="flex flex-col sm:flex-row gap-2 pt-1">
                            <button
                              type="submit"
                              disabled={busy || cardapioSaving}
                              className="w-full sm:w-auto min-h-[44px] px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                            >
                              <Check className="w-4 h-4" />
                              {cardapioSaving ? 'Salvando...' : 'Salvar edição'}
                            </button>
                            <button
                              type="button"
                              onClick={handleCancelEditCardapioItem}
                              className="w-full sm:w-auto min-h-[44px] px-4 rounded-xl bg-white border border-neutral-300 text-neutral-700 text-xs font-bold cursor-pointer"
                            >
                              Cancelar
                            </button>
                          </div>
                        </form>
                      );
                    }

                    const isItemPaused = Boolean(item.pausado);
                    return (
                      <div
                        key={item.id}
                        className={`rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border transition-colors ${
                          isItemPaused
                            ? 'bg-neutral-100 border-neutral-300 opacity-75'
                            : 'bg-[#FFF8F3] border-[#FFD6BA]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div
                            className={`w-14 h-14 rounded-xl bg-white border overflow-hidden flex items-center justify-center shrink-0 ${
                              isItemPaused
                                ? 'border-neutral-300 grayscale'
                                : 'border-[#FFD6BA]'
                            }`}
                          >
                            {isSafeImageSrc(item.imagemUrl) ? (
                              <img
                                src={item.imagemUrl}
                                alt={item.nome}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <ImageIcon className="w-5 h-5 text-[#FF6A00]/60" />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <p
                                className={`text-sm font-extrabold truncate ${
                                  isItemPaused ? 'text-neutral-600' : 'text-neutral-900'
                                }`}
                              >
                                {item.nome}
                              </p>
                              {isItemPaused && (
                                <span className="px-2 py-0.5 rounded-md bg-neutral-300 text-neutral-800 text-[10px] font-black uppercase tracking-wide shrink-0">
                                  Pausado
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-neutral-500 truncate mt-0.5">
                              {item.descricao}
                            </p>
                            <div className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-600 mt-1">
                              <strong
                                className={`font-mono-num ${
                                  isItemPaused ? 'text-neutral-500' : 'text-[#FF6A00]'
                                }`}
                              >
                                {formatBRL(item.preco)}
                              </strong>
                              {item.pesoKg ? (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono-num">
                                    {formatWeightKg(item.pesoKg)}
                                  </span>
                                </>
                              ) : null}
                              {isDeliveryMenuEnabled && item.categoriaCardapio && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>{item.categoriaCardapio}</span>
                                </>
                              )}
                              <span aria-hidden="true">·</span>
                              <span>
                                {item.modoMontagem === 'CLIENTE_MONTA'
                                  ? `Cliente monta (${(item.opcoesMontagem ?? []).length} opções)`
                                  : 'Já vem montado'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 flex-wrap sm:flex-nowrap">
                          <button
                            type="button"
                            disabled={busy || cardapioSaving}
                            onClick={() => void handleTogglePauseCardapioItem(item)}
                            className={`flex-1 sm:flex-initial min-h-[42px] px-3 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50 ${
                              isItemPaused
                                ? 'bg-emerald-600 hover:bg-emerald-700 border-emerald-700 text-white'
                                : 'bg-white hover:bg-amber-50 border-amber-300 text-amber-800'
                            }`}
                          >
                            {isItemPaused ? (
                              <>
                                <PlayCircle className="w-3.5 h-3.5" />
                                Despausar
                              </>
                            ) : (
                              <>
                                <PauseCircle className="w-3.5 h-3.5" />
                                Pausar
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleStartEditCardapioItem(item)}
                            className="flex-1 sm:flex-initial min-h-[42px] px-3.5 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            Editar
                          </button>
                          <button
                            type="button"
                            disabled={busy || cardapioSaving}
                            onClick={() =>
                              void handleDeleteCardapioItem(item.id, item.nome)
                            }
                            aria-label={`Remover ${item.nome}`}
                            className="min-h-[42px] px-3 rounded-xl bg-white border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold inline-flex items-center justify-center cursor-pointer transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : activeSection === 'taxas' ? (
          <div className="space-y-6">
            {/* Extrato Financeiro da Loja */}
            {(() => {
              const validPedidos = lojaPedidos.filter(
                (p) =>
                  p.status !== 'CANCELADO' &&
                  p.status !== 'DEVOLVIDO' &&
                  p.status !== 'NAO_DEVOLVIDO' &&
                  isPedidoConfirmedPaid(p)
              );
              const totalValorCents = validPedidos.reduce(
                (acc, p) => acc + Math.max(0, toCents(p.valorLoja) + toCents(p.taxaLoja)),
                0
              );
              const totalTaxaAppCents = validPedidos.reduce(
                (acc, p) => acc + toCents(p.taxaLoja),
                0
              );
              const saldoAReceberCaixaCents = Math.max(0, toCents(loja?.saldoReceber));
              const saldoDevedorCaixaCents = Math.max(0, toCents(loja?.saldoDevedor));
              const totalJaPagoCaixaCents = Math.max(0, toCents(loja?.totalPago));
              const totalReceberLojaCents = validPedidos.reduce(
                (acc, p) => acc + toCents(p.valorLoja),
                0
              );
              const pctLabel = String(activeCommissionPct).replace('.', ',');
              const exAppCents = Math.round((10000 * activeCommissionPct) / 100);
              const exLojaCents = Math.max(0, 10000 - exAppCents);
              const lojaAtdMovs = loja
                ? parseAtendimentoSaldoMovs(data.configuracoes).filter(
                    (m) => m.alvoTipo === 'LOJA' && m.alvoId === loja.id
                  )
                : [];
              const lojaCaixaMovs = loja
                ? parseCaixaMovimentacoes(data.configuracoes).filter(
                    (m) =>
                      (m.tipo === 'PAGAMENTO_LOJA' || m.tipo === 'RECEBIMENTO_LOJA') &&
                      (m.lojaId === loja.id || (m.alvoTipo === 'LOJA' && m.alvoId === loja.id))
                  )
                : [];

              type StoreStatementEntry = {
                id: string;
                dataHora: string;
                titulo: string;
                subtitulo: string;
                detalheDireita: React.ReactNode;
              };

              const statementEntries: StoreStatementEntry[] = [
                ...lojaAtdMovs.map((m) => {
                  const deltaCents = toCents(m.valorDelta);
                  const isPositive = deltaCents >= 0;
                  return {
                    id: `atd-${m.id}`,
                    dataHora: m.dataHora,
                    titulo:
                      m.operacao === 'DAR'
                        ? 'Saldo adicionado pelo ADM'
                        : m.operacao === 'ZERAR'
                        ? 'Saldo zerado pelo ADM'
                        : 'Ajuste de saldo pelo ADM',
                    subtitulo: `${formatDateTime(m.dataHora)} · ${m.motivo} · Antes: ${formatBRL(
                      m.saldoAntes
                    )} → Agora: ${formatBRL(m.saldoDepois)}`,
                    detalheDireita: (
                      <strong
                        className={`font-mono-num text-xs ${
                          isPositive ? 'text-emerald-700' : 'text-red-600'
                        }`}
                      >
                        {isPositive ? '+ ' : '− '}
                        {formatCentsBRL(Math.abs(deltaCents))}
                      </strong>
                    ),
                  };
                }),
                ...lojaCaixaMovs.map((cm) => {
                  const isPay = cm.tipo === 'PAGAMENTO_LOJA';
                  return {
                    id: `cx-${cm.id}`,
                    dataHora: cm.dataHora,
                    titulo: isPay ? 'Repasse Pix pago à loja' : 'Acerto de débito com o Caixa',
                    subtitulo: `${formatDateTime(cm.dataHora)} · ${cm.motivo} · Forma: ${cm.formaPagamento}`,
                    detalheDireita: (
                      <strong
                        className={`font-mono-num text-xs ${
                          isPay ? 'text-neutral-900' : 'text-emerald-700'
                        }`}
                      >
                        {isPay ? '− ' : '+ '}
                        {formatBRL(cm.valor)}
                      </strong>
                    ),
                  };
                }),
                ...validPedidos.map((p) => {
                  const ps = computePedidoStorePaymentSummary(p);
                  return {
                    id: `ext-loja-${p.id}`,
                    dataHora: p.createdAt,
                    titulo: `Pedido #${p.id} · ${p.clienteNome}`,
                    subtitulo: `${formatDateTime(p.createdAt)} · ${formatOrderStatusLabel(p.status, p)} · ${ps.paymentMethodLabel}${
                      p.tipoEntrega === 'RETIRADA' ? ' (Retirada)' : ''
                    }`,
                    detalheDireita: (
                      <div className="flex flex-wrap items-center gap-3 font-mono-num text-[11px]">
                        <span>
                          Total:{' '}
                          <strong className="text-neutral-900">
                            {formatCentsBRL(ps.totalPedidoCents)}
                          </strong>
                        </span>
                        {ps.isStoreDirectCash && ps.feeDeductedFromSaldoCents > 0 ? (
                          <>
                            <span>
                              Cobrado em dinheiro:{' '}
                              <strong className="text-amber-700">
                                {formatCentsBRL(ps.cashDueCents)}
                              </strong>
                            </span>
                            <span>
                              Taxa descontada no saldo:{' '}
                              <strong className="text-red-600">
                                - {formatCentsBRL(ps.feeDeductedFromSaldoCents)}
                              </strong>
                            </span>
                            <span>
                              Líquido loja:{' '}
                              <strong className="text-emerald-700">
                                {formatCentsBRL(ps.valorLojaCents)}
                              </strong>
                            </span>
                          </>
                        ) : (
                          <>
                            <span>
                              Taxa App:{' '}
                              <strong className="text-[#FF6A00]">
                                - {formatBRL(p.taxaLoja)}
                              </strong>
                            </span>
                            <span>
                              Loja recebe:{' '}
                              <strong className="text-emerald-700">
                                {formatBRL(p.valorLoja)}
                              </strong>
                            </span>
                          </>
                        )}
                      </div>
                    ),
                  };
                }),
              ].sort((a, b) => Date.parse(b.dataHora || '') - Date.parse(a.dataHora || ''));

              return (
                <div className="space-y-4">
                  <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl overflow-hidden shadow-xs">
                    <div className="bg-[#FF6A00] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <ShieldCheck className="w-5 h-5 shrink-0" />
                        <div>
                          <h2 className="text-base font-extrabold">
                            Extrato Financeiro da Loja
                          </h2>
                          <p className="text-xs text-white/90">
                            Pedidos pagos, créditos/ajustes do ADM e repasses sincronizados com o Caixa.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-3.5 sm:p-5 space-y-3.5">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 text-xs">
                        <div className="rounded-xl sm:rounded-2xl border border-[#FFD6BA] bg-[#FFF8F3] px-2.5 py-2 sm:p-3 min-w-0">
                          <span className="text-[10px] sm:text-[11px] text-neutral-500 font-bold block truncate">
                            Vendas pagas
                          </span>
                          <strong className="text-sm sm:text-lg font-extrabold font-mono-num tabular-nums text-neutral-900 mt-0.5 block truncate">
                            {formatCentsBRL(totalValorCents)}
                          </strong>
                        </div>
                        <div className="rounded-xl sm:rounded-2xl border border-[#FFD6BA] bg-[#FFF8F3] px-2.5 py-2 sm:p-3 min-w-0">
                          <span className="text-[10px] sm:text-[11px] text-neutral-500 font-bold block truncate">
                            Taxa app
                          </span>
                          <strong className="text-sm sm:text-lg font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-0.5 block truncate">
                            - {formatCentsBRL(totalTaxaAppCents)}
                          </strong>
                        </div>
                        <div className="rounded-xl sm:rounded-2xl border border-emerald-200 bg-emerald-50 px-2.5 py-2 sm:p-3 min-w-0">
                          <span className="text-[10px] sm:text-[11px] text-emerald-800 font-bold block truncate">
                            A receber (Caixa)
                          </span>
                          <strong className="text-sm sm:text-lg font-extrabold font-mono-num tabular-nums text-emerald-700 mt-0.5 block truncate">
                            {formatCentsBRL(saldoAReceberCaixaCents)}
                          </strong>
                        </div>
                        <div className="rounded-xl sm:rounded-2xl border border-neutral-200 bg-neutral-50 px-2.5 py-2 sm:p-3 min-w-0">
                          <span className="text-[10px] sm:text-[11px] text-neutral-600 font-bold block truncate">
                            Já pago · Total líq.
                          </span>
                          <strong className="text-sm sm:text-lg font-extrabold font-mono-num tabular-nums text-neutral-900 mt-0.5 block truncate">
                            {formatCentsBRL(totalJaPagoCaixaCents)}
                          </strong>
                          <span className="text-[10px] text-neutral-500 font-mono-num block truncate">
                            Pedidos: {formatCentsBRL(totalReceberLojaCents)}
                          </span>
                        </div>
                      </div>

                      {saldoDevedorCaixaCents > 0 && (
                        <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2 text-amber-950">
                            <AlertTriangle className="w-4 h-4 text-[#FF6A00] shrink-0" />
                            <span>
                              <strong>Taxa pendente de pedidos em dinheiro:</strong>{' '}
                              será descontada automaticamente dos próximos pedidos pagos no app.
                            </span>
                          </div>
                          <strong className="font-mono-num text-sm font-black text-red-700">
                            - {formatCentsBRL(saldoDevedorCaixaCents)}
                          </strong>
                        </div>
                      )}

                      {statementEntries.length > 0 ? (
                        <div className="divide-y divide-[#FFE5D4] border border-[#FFD6BA] rounded-2xl overflow-hidden">
                          {statementEntries.slice(0, 25).map((entry) => (
                            <div
                              key={entry.id}
                              className="p-3 bg-white hover:bg-[#FFF8F3] flex flex-wrap items-center justify-between gap-2 text-xs"
                            >
                              <div className="min-w-0">
                                <p className="font-extrabold text-neutral-900">{entry.titulo}</p>
                                <p className="text-[11px] text-neutral-500">{entry.subtitulo}</p>
                              </div>
                              <div>{entry.detalheDireita}</div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-neutral-500 text-center py-3">
                          Assim que novos pedidos, créditos ou repasses chegarem, o extrato completo aparecerá aqui.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Detalhes de taxas e comissões (recolhido por padrão) */}
                  <div className="bg-white border border-[#FFD6BA] rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setShowAppFeesDetails((v) => !v)}
                      className="w-full px-4 py-3.5 flex items-center justify-between gap-2 text-left text-xs font-extrabold text-neutral-700 hover:bg-[#FFF8F3] transition-colors cursor-pointer"
                    >
                      <span>Detalhes de taxas e comissões do aplicativo</span>
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-500 transition-transform ${
                          showAppFeesDetails ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {showAppFeesDetails && (
                      <div className="px-4 pb-4 pt-1 border-t border-[#FFF0E6] text-xs text-neutral-700 space-y-2">
                        <p className="font-bold text-neutral-900">
                          {lojaIsAguaGas
                            ? `Comissão vigente (Água e Gás): ${pctLabel}% sobre a venda`
                            : lojaIsDeliveryOwnDriver
                            ? `Taxa de serviço vigente (Entrega Própria): ${pctLabel}% sobre o pedido`
                            : `Taxa vigente do aplicativo: ${pctLabel}% sobre o pedido`}
                        </p>
                        <p className="text-neutral-600 leading-relaxed">
                          Simulação em um pedido de R$ 100,00: taxa do app{' '}
                          <strong className="font-mono-num text-[#FF6A00]">
                            {formatCentsBRL(exAppCents)}
                          </strong>{' '}
                          · sua loja recebe{' '}
                          <strong className="font-mono-num text-emerald-700">
                            {formatCentsBRL(exLojaCents)}
                          </strong>
                          .
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        ) : (
          <>
            {/* Filtro interno de Pedidos: Ativos vs Histórico */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 bg-white border border-[#FFD6BA] rounded-2xl p-2 shadow-2xs">
              <div className="grid grid-cols-2 flex-1 sm:flex-none sm:inline-flex gap-1 bg-[#FFF0E6] rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => setPedidosViewTab('ativos')}
                  className={`min-h-[40px] px-4 rounded-lg text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer ${
                    pedidosViewTab === 'ativos'
                      ? 'bg-[#FF6A00] text-white shadow-xs'
                      : 'text-[#FF6A00] hover:bg-white/70'
                  }`}
                >
                  Ativos ({totalPedidosAtivos})
                </button>
                <button
                  type="button"
                  onClick={() => setPedidosViewTab('historico')}
                  className={`min-h-[40px] px-4 rounded-lg text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer ${
                    pedidosViewTab === 'historico'
                      ? 'bg-[#FF6A00] text-white shadow-xs'
                      : 'text-[#FF6A00] hover:bg-white/70'
                  }`}
                >
                  Histórico ({pedidosHistoricoFinalizados.length})
                </button>
              </div>
              <button
                type="button"
                disabled={manualRefreshingPedidos}
                onClick={async () => {
                  setManualRefreshingPedidos(true);
                  try {
                    await onRefresh();
                  } finally {
                    setManualRefreshingPedidos(false);
                  }
                }}
                className="h-10 px-3.5 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${
                    manualRefreshingPedidos ? 'animate-spin' : ''
                  }`}
                />
                {manualRefreshingPedidos ? 'Atualizando...' : 'Atualizar'}
              </button>
            </div>

            {driverAcceptedBanner && (
              <div className="bg-emerald-600 text-white rounded-2xl p-4 shadow-md flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <BellRing className="w-5 h-5 shrink-0" />
                  <p className="text-sm font-extrabold leading-snug">
                    {driverAcceptedBanner.message}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDriverAcceptedBanner(null)}
                  aria-label="Fechar aviso"
                  className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Pedidos Novos (apenas pedidos com pagamento realmente aprovado ou Retirada em Dinheiro) */}
            {pedidosViewTab === 'ativos' && (
            <>
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-[#FF6A00]">
                  Pedidos Novos ({pedidosNovos.length})
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  {pedidosNovos.length > 0 && orderRingMinRemainingMs !== null && (
                    <span className="h-8 px-3 rounded-xl bg-red-600 text-white text-xs font-extrabold inline-flex items-center gap-1.5 font-mono-num tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      Aceite em {formatLojaCountdownMMSS(orderRingMinRemainingMs)}
                    </span>
                  )}
                  {pedidosNovos.length > 0 && (
                    <button
                      type="button"
                      onClick={() => stopLojaOrderBellAlert()}
                      className="h-8 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <BellRing className="w-3.5 h-3.5" />
                      Silenciar campainha
                    </button>
                  )}
                  <span className="text-xs text-neutral-500">
                    Modo de entrega definido previamente em Entrega e Frete
                  </span>
                </div>
              </div>

              {pedidosNovos.length === 0 ? (
                <div className="bg-[#FFF0E6]/60 border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-600">
                  Nenhum pedido novo aguardando aceite.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pedidosNovos.map((p) => {
                    const isRetirada = p.tipoEntrega === 'RETIRADA';
                    const storeConfiguredOwnDriver =
                      lojaUsesCustomOwnDelivery || Boolean(loja.usaEntregadorProprio);
                    const paySummary = computePedidoStorePaymentSummary(p);
                    return (
                      <div
                        key={p.id}
                        className="bg-white border-2 border-[#FF6A00]/40 rounded-2xl p-5 space-y-4 shadow-xs"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono-num font-bold text-base text-[#FF6A00]">
                                Pedido #{p.id}
                              </span>
                              <span className="text-neutral-300">·</span>
                              {p.isBrindeBtm ? (
                                <span className="text-xs font-extrabold text-white bg-[#FF6A00] px-2.5 py-0.5 rounded-md border border-[#EA580C]">
                                  🎁 BRINDE PAGO PELO BTM · Cliente R$ 0,00
                                </span>
                              ) : (
                                <span
                                  className={`text-xs font-bold px-2 py-0.5 rounded-md border ${
                                    paySummary.cashDueCents > 0
                                      ? 'text-amber-900 bg-amber-100 border-amber-300'
                                      : 'text-emerald-800 bg-emerald-100 border-emerald-200'
                                  }`}
                                >
                                  {paySummary.cashDueCents > 0
                                    ? `Cobrar na Retirada: ${formatCentsBRL(paySummary.cashDueCents)} (Dinheiro)`
                                    : paySummary.paidByFullCredit
                                    ? 'Pago com Saldo BTM (Não cobrar)'
                                    : p.pixConfirmado
                                    ? `Pago via ${paySummary.paymentMethodLabel}`
                                    : 'NOVO'}
                                </span>
                              )}
                              {isRetirada && (
                                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                                  RETIRAR NA LOJA · TAXA R$ 0,00
                                </span>
                              )}
                            </div>
                            {p.isBrindeBtm && (
                              <p className="text-xs font-bold text-[#C24A00] bg-[#FFF4EC] border border-[#FFD6BA] rounded-lg px-2.5 py-1.5 mt-1.5">
                                Brinde enviado pelo BTM Food: a loja recebe o valor integral normalmente ({formatBRL(p.valorLoja)}). Não cobrar nada do cliente.
                              </p>
                            )}
                            <p className="text-xs text-neutral-600 mt-1">
                              <strong className="text-neutral-900 font-bold">
                                Cliente: {p.clienteNome || 'Cliente'}
                              </strong>{' '}
                              · {formatDateTime(p.createdAt)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-mono-num font-bold text-base text-[#FF6A00]">
                              {isRetirada && paySummary.cashDueCents > 0
                                ? formatCentsBRL(paySummary.cashDueCents)
                                : formatBRL(p.valorLoja)}
                            </p>
                            <p className="text-[11px] text-neutral-500">
                              {isRetirada && paySummary.cashDueCents > 0
                                ? 'Cobrar em dinheiro'
                                : paySummary.paymentMethodLabel}
                            </p>
                          </div>
                        </div>

                        <div className="border-t border-b border-[#FFF0E6] py-3 space-y-1">
                          {p.itens.map((it, idx) => (
                            <div
                              key={idx}
                              className="flex justify-between text-sm text-neutral-700 gap-2"
                            >
                              <span>
                                <strong className="font-mono-num text-[#FF6A00]">
                                  {it.qtd}x
                                </strong>{' '}
                                {it.nome}
                                {it.montagemEscolha ? (
                                  <span className="block text-[11px] text-[#FF6A00] font-semibold">
                                    Montagem: {it.montagemEscolha}
                                  </span>
                                ) : null}
                                {it.pesoKg && it.pesoKg > 0 ? (
                                  <span className="text-[11px] text-neutral-500 ml-1">
                                    ({formatWeightKg(it.pesoKg * it.qtd)})
                                  </span>
                                ) : null}
                              </span>
                              <span className="font-mono-num shrink-0">
                                {formatBRL(it.preco * it.qtd)}
                              </span>
                            </div>
                          ))}
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <p className="text-xs text-neutral-500">
                              {isRetirada
                                ? 'Retirada no balcão (sem entrega)'
                                : `Entrega (${Number(p.distanciaKm ?? 0).toFixed(1)} km): ${p.enderecoEntrega}`}
                            </p>
                            {renderTipoEnderecoBadge(p)}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 bg-[#FFF0E6] border border-[#FFD6BA] rounded-xl p-2.5 text-[11px]">
                          <div>
                            <span className="text-neutral-500 block">
                              Valor do pedido
                            </span>
                            <strong className="font-mono-num text-neutral-900">
                              {formatCentsBRL(paySummary.totalPedidoCents)}
                            </strong>
                          </div>
                          <div>
                            <span className="text-neutral-500 block">
                              Loja recebe líquido
                            </span>
                            <strong className="font-mono-num text-emerald-700">
                              {formatBRL(p.valorLoja)}
                            </strong>
                          </div>
                        </div>

                        {renderOrderActionError(p.id)}

                        {isRetirada ? (
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                            <button
                              type="button"
                              disabled={Boolean(orderBusyById[p.id])}
                              onClick={() =>
                                void runOrderAction(p.id, 'Aceitar pedido', () =>
                                  onUpdatePedidoStatus(p.id, 'ACEITO', 'APP')
                                )
                              }
                              className="w-full sm:flex-1 min-h-[44px] py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 text-center leading-tight transition-colors disabled:opacity-50"
                            >
                              <Check className="w-4 h-4 shrink-0" />
                              {orderBusyById[p.id]
                                ? 'Aceitando...'
                                : 'ACEITAR PEDIDO (RETIRADA - SEM TAXA)'}
                            </button>

                            <button
                              type="button"
                              disabled={Boolean(orderBusyById[p.id])}
                              onClick={() =>
                                void runOrderAction(p.id, 'Rejeitar pedido', () =>
                                  onUpdatePedidoStatus(p.id, 'CANCELADO')
                                )
                              }
                              className="w-full sm:w-auto h-11 px-4 rounded-xl bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
                            >
                              Rejeitar Pedido
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                            <button
                              type="button"
                              disabled={Boolean(orderBusyById[p.id])}
                              onClick={() =>
                                void runOrderAction(
                                  p.id,
                                  'Aceitar pedido',
                                  () =>
                                    onUpdatePedidoStatus(
                                      p.id,
                                      'ACEITO',
                                      storeConfiguredOwnDriver ? 'PROPRIO' : 'APP'
                                    )
                                )
                              }
                              className="w-full sm:flex-1 h-11 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-sm disabled:opacity-50"
                            >
                              <Check className="w-4 h-4 shrink-0" />
                              {orderBusyById[p.id]
                                ? 'Aceitando...'
                                : storeConfiguredOwnDriver
                                ? 'ACEITAR PEDIDO (ENTREGA PRÓPRIA)'
                                : 'ACEITAR PEDIDO'}
                            </button>

                            <button
                              type="button"
                              disabled={Boolean(orderBusyById[p.id])}
                              onClick={() =>
                                void runOrderAction(p.id, 'Rejeitar pedido', () =>
                                  onUpdatePedidoStatus(p.id, 'CANCELADO')
                                )
                              }
                              className="w-full sm:w-auto h-11 px-4 rounded-xl bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
                            >
                              Rejeitar Pedido
                            </button>
                          </div>
                        )}

                        {renderClimaProofAndUnlock(p)}

                        <OrderChatBox
                          pedidoId={p.id}
                          mensagens={data.pedidoMensagens ?? []}
                          remetenteTipo="LOJA"
                          remetenteNome={loja.nome}
                          clienteFotoUrl={
                            data.clientes.find((c) => c.id === p.clienteId)?.fotoUrl
                          }
                          onSendMessage={handleSendChatMessage}
                          climaRegistro={p.climaRegistro}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Em Preparo -> Marcar Pronto / Chamar Entregador */}
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#FF6A00]">
                Em Preparo ({pedidosAceitos.length})
              </h2>

              {pedidosAceitos.length === 0 ? (
                <div className="bg-[#FFF0E6]/60 border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-600">
                  Nenhum pedido em preparo no momento.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pedidosAceitos.map((p) => {
                    const ent = p.entregadorId
                      ? entregadorById[p.entregadorId]
                      : null;
                    const isRetirada = p.tipoEntrega === 'RETIRADA';
                    const isProprio =
                      lojaUsesCustomOwnDelivery || p.entregadorOrigem === 'PROPRIO';
                    return (
                      <div
                        key={p.id}
                        className="bg-white border border-[#FFD6BA] rounded-2xl p-5 space-y-4"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <ChefHat className="w-4 h-4 text-[#FF6A00]" />
                              <span className="font-mono-num font-bold text-[#FF6A00]">
                                Pedido #{p.id}
                              </span>
                              <span className="text-neutral-300">·</span>
                              <span className="text-xs font-bold text-[#FF6A00]">
                                EM PREPARO
                              </span>
                              {isRetirada && (
                                <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                                  RETIRADA · TAXA R$ 0,00
                                </span>
                              )}
                              {isProprio && !isRetirada && (
                                <span className="text-[10px] font-extrabold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md">
                                  {lojaIsAguaGas
                                    ? 'ÁGUA E GÁS · ENTREGA PRÓPRIA'
                                    : lojaIsDeliveryOwnDriver
                                    ? 'ENTREGA PRÓPRIA · FRETE P/ LOJA'
                                    : 'ENTREGADOR PRÓPRIO DA LOJA'}
                                </span>
                              )}
                              {renderTipoEnderecoBadge(p)}
                            </div>
                            <p className="text-xs text-neutral-600 mt-1">
                              <strong className="text-neutral-900 font-bold">
                                Cliente: {p.clienteNome || 'Cliente'}
                              </strong>{' '}
                              · {p.formaPagamento}
                            </p>
                          </div>
                          <span className="font-mono-num font-bold text-[#FF6A00]">
                            {formatBRL(p.valorLoja)}
                          </span>
                        </div>

                        <div className="text-sm text-neutral-700 space-y-1">
                          {p.itens.map((it, idx) => (
                            <div key={idx}>
                              <strong className="font-mono-num text-[#FF6A00]">
                                {it.qtd}x
                              </strong>{' '}
                              {it.nome}
                              {it.montagemEscolha
                                ? ` (${it.montagemEscolha})`
                                : ''}
                            </div>
                          ))}
                        </div>

                        {!isRetirada && !isProprio && (
                          <div className="bg-[#FFF0E6] border border-[#FF6A00]/40 rounded-xl px-3 py-2 text-xs font-bold text-[#FF6A00]">
                            Ao clicar em &ldquo;Chamar Entregador&rdquo;, o pedido
                            toca para o entregador mais próximo e ele informará
                            o número{' '}
                            <span className="font-mono-num">#{p.id}</span> e o
                            nome <strong>{p.clienteNome}</strong> no balcão.
                          </div>
                        )}

                        {isProprio && !isRetirada && (
                          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-950 space-y-1">
                            <p className="font-extrabold text-emerald-800">
                              {lojaIsAguaGas
                                ? 'Entrega Própria da Loja (Água e Gás)'
                                : lojaIsDeliveryOwnDriver
                                ? 'Entrega Própria da Loja · Frete 100% seu'
                                : 'Entregador Próprio da Loja'}
                            </p>
                            <p className="flex items-start gap-1">
                              <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                              <span>
                                <strong>Endereço:</strong> {p.enderecoEntrega}{' '}
                                ({Number(p.distanciaKm ?? 0).toFixed(1)} km)
                              </span>
                            </p>
                            <p>
                              <strong>Cliente:</strong> {p.clienteNome} ·{' '}
                              <strong>Pagamento:</strong> {p.formaPagamento}
                            </p>
                          </div>
                        )}

                        {ent && <DriverAvatarCard entregador={ent} />}

                        {renderClimaProofAndUnlock(p)}

                        <OrderChatBox
                          pedidoId={p.id}
                          mensagens={data.pedidoMensagens ?? []}
                          remetenteTipo="LOJA"
                          remetenteNome={loja.nome}
                          clienteFotoUrl={
                            data.clientes.find((c) => c.id === p.clienteId)?.fotoUrl
                          }
                          onSendMessage={handleSendChatMessage}
                          climaRegistro={p.climaRegistro}
                        />

                        {renderOrderActionError(p.id)}

                        {!isPedidoLockedByAppDriver(p) ? (
                          <div className="flex flex-col sm:flex-row sm:items-center flex-wrap gap-2">
                            {isProprio && !isRetirada ? (
                              <button
                                type="button"
                                disabled={Boolean(orderBusyById[p.id])}
                                onClick={() =>
                                  void runOrderAction(
                                    p.id,
                                    'Enviar para entrega',
                                    () =>
                                      onUpdatePedidoStatus(
                                        p.id,
                                        'EM_ENTREGA',
                                        'PROPRIO'
                                      )
                                  )
                                }
                                className="w-full sm:flex-1 min-h-[44px] py-2 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 text-center leading-tight transition-colors disabled:opacity-50"
                              >
                                <Bike className="w-4 h-4 text-white shrink-0" />
                                {orderBusyById[p.id]
                                  ? 'Atualizando...'
                                  : 'Saiu para entrega (Meu Entregador)'}
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={
                                  Boolean(orderBusyById[p.id]) ||
                                  (!isRetirada && Boolean(callingDriverMap[p.id]))
                                }
                                onClick={() =>
                                  isRetirada
                                    ? void runOrderAction(
                                        p.id,
                                        'Marcar pronto',
                                        () => onUpdatePedidoStatus(p.id, 'PRONTO')
                                      )
                                    : void handleChamarEntregadorClick(p)
                                }
                                className={`w-full sm:flex-1 min-h-[44px] py-2 px-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 text-center leading-tight transition-colors disabled:opacity-50 ${
                                  !isRetirada && Boolean(callingDriverMap[p.id])
                                    ? 'bg-neutral-200 border border-neutral-300 text-neutral-500 cursor-not-allowed'
                                    : 'bg-[#FF6A00] hover:bg-[#E55F00] text-white'
                                }`}
                              >
                                {!isRetirada && Boolean(callingDriverMap[p.id]) ? (
                                  <>
                                    <Clock className="w-4 h-4 shrink-0" />
                                    Aguardando Entregador...
                                  </>
                                ) : (
                                  <>
                                    <PackageCheck className="w-4 h-4 text-white shrink-0" />
                                    {isRetirada
                                      ? 'MARCAR PRONTO P/ RETIRADA'
                                      : 'Chamar Entregador'}
                                  </>
                                )}
                              </button>
                            )}
                            <button
                              type="button"
                              disabled={Boolean(orderBusyById[p.id])}
                              onClick={() =>
                                void runOrderAction(p.id, 'Cancelar pedido', () =>
                                  onUpdatePedidoStatus(p.id, 'CANCELADO')
                                )
                              }
                              className="w-full sm:w-auto h-11 px-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 disabled:opacity-50"
                            >
                              Cancelar
                            </button>
                            <button
                              type="button"
                              disabled={Boolean(orderBusyById[p.id])}
                              onClick={() => setDeleteConfirmPedido(p)}
                              className="w-full sm:w-auto h-11 px-4 rounded-xl bg-[#FFF0E6] border border-[#FF6A00]/30 text-[#FF6A00] hover:bg-[#FFE3D1] text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 disabled:opacity-50"
                            >
                              <Trash2 className="w-4 h-4 shrink-0" />
                              Excluir
                            </button>
                          </div>
                        ) : (
                          <div
                            className={`rounded-xl px-3 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 border ${
                              p.coletadoLojaEm
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                : 'bg-amber-50 border-amber-300 text-amber-900'
                            }`}
                          >
                            <Bike className="w-4 h-4 shrink-0" />
                            {p.coletadoLojaEm
                              ? 'Com o entregador — saiu para entrega'
                              : p.chegouLojaEm
                              ? 'Entregador chegou na loja — aguardando retirada'
                              : 'Entregador indo buscar na loja'}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
            </>
            )}

            {/* Prontos / Em Rota (Ativos) ou Histórico */}
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#FF6A00]">
                {pedidosViewTab === 'ativos'
                  ? `Prontos & Em Rota (${pedidosAtivosOutros.length})`
                  : `Histórico de Pedidos (${pedidosHistoricoFinalizados.length})`}
              </h2>

              {lastRetiradaReceipt && (
                <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-4 shadow-sm flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-xs text-emerald-950">
                      <p className="font-extrabold text-sm text-emerald-800">
                        Retirada #{lastRetiradaReceipt.pedidoId} confirmada ·{' '}
                        {lastRetiradaReceipt.clienteNome}
                      </p>
                      {lastRetiradaReceipt.cashDueCents > 0 ? (
                        <>
                          <p className="font-mono-num">
                            Recebido do cliente em dinheiro:{' '}
                            <strong className="text-neutral-900">
                              {formatCentsBRL(lastRetiradaReceipt.cashDueCents)}
                            </strong>{' '}
                            · Seu líquido:{' '}
                            <strong className="text-emerald-700">
                              {formatCentsBRL(lastRetiradaReceipt.valorLojaCents)}
                            </strong>
                          </p>
                          {lastRetiradaReceipt.feeDeductedFromSaldoCents > 0 ? (
                            <p className="font-bold text-[#B83200]">
                              Foi descontada uma taxa de{' '}
                              <span className="font-mono-num">
                                {formatCentsBRL(lastRetiradaReceipt.feeDeductedFromSaldoCents)}
                              </span>{' '}
                              no seu saldo.
                            </p>
                          ) : lastRetiradaReceipt.creditToSaldoCents > 0 ? (
                            <p className="font-bold text-emerald-800">
                              +{formatCentsBRL(lastRetiradaReceipt.creditToSaldoCents)} creditado no seu saldo (taxa de{' '}
                              {formatCentsBRL(lastRetiradaReceipt.taxaLojaCents)} já descontada).
                            </p>
                          ) : null}
                        </>
                      ) : (
                        <p className="font-mono-num">
                          Pedido já pago via{' '}
                          <strong>{lastRetiradaReceipt.paymentMethodLabel}</strong> · Entrou{' '}
                          <strong className="text-emerald-700">
                            {formatCentsBRL(lastRetiradaReceipt.valorLojaCents)}
                          </strong>{' '}
                          líquido no seu saldo.
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLastRetiradaReceipt(null)}
                    className="p-1 rounded-lg text-emerald-700 hover:bg-emerald-100 shrink-0 cursor-pointer"
                    aria-label="Fechar resumo da retirada"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="bg-white border border-[#FFD6BA] rounded-2xl divide-y divide-[#FFF0E6]">
                {(pedidosViewTab === 'ativos'
                  ? pedidosAtivosOutros
                  : pedidosHistoricoFinalizados
                ).map((p) => {
                  const ent = p.entregadorId
                    ? entregadorById[p.entregadorId]
                    : null;
                  const isRetirada = p.tipoEntrega === 'RETIRADA';
                  const paySummary = computePedidoStorePaymentSummary(p);
                  const isCashRetiradaPendingConfirm =
                    p.status === 'PRONTO' && isRetirada && paySummary.cashDueCents > 0;
                  const isPaidRetiradaPendingConfirm =
                    p.status === 'PRONTO' && isRetirada && paySummary.cashDueCents === 0;
                  const isProprio =
                    !p.entregadorId &&
                    (p.entregadorOrigem === 'PROPRIO' ||
                      (lojaUsesCustomOwnDelivery && p.entregadorOrigem !== 'APP'));
                  const optimisticCallTs = callingDriverMap[p.id];
                  const isAwaitingDriver =
                    !isRetirada &&
                    !isProprio &&
                    !p.entregadorId &&
                    !p.chegouLojaEm &&
                    (p.status === 'AGUARDANDO_ENTREGADOR' ||
                      (p.status === 'PRONTO' && Boolean(optimisticCallTs)));
                  const effectiveStatus: PedidoStatus = isAwaitingDriver
                    ? 'AGUARDANDO_ENTREGADOR'
                    : p.status;
                  const callStartMs = isAwaitingDriver
                    ? optimisticCallTs ??
                      new Date(
                        p.chamadaIniciadaEm ?? p.updatedAt ?? p.createdAt
                      ).getTime()
                    : 0;
                  const remainingCallSec = isAwaitingDriver
                    ? Math.max(
                        0,
                        Math.ceil(
                          (DRIVER_CALL_TIMEOUT_MS -
                            Math.max(0, dispatchNowMs - callStartMs)) /
                            1000
                        )
                      )
                    : 0;
                  const remMin = Math.floor(remainingCallSec / 60);
                  const remSec = String(remainingCallSec % 60).padStart(2, '0');
                  return (
                    <div
                      key={p.id}
                      className="p-4 space-y-3 hover:bg-[#FFF0E6]/40"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-sm">
                            <span className="font-mono-num font-bold text-[#FF6A00]">
                              #{p.id}
                            </span>
                            <span className="text-neutral-300">·</span>
                            <span className="font-semibold text-neutral-900">
                              {p.clienteNome}
                            </span>
                            <span className="text-neutral-300">·</span>
                            <span
                              className={`text-xs font-bold ${
                                effectiveStatus === 'ENTREGUE'
                                  ? 'text-emerald-600'
                                  : effectiveStatus === 'NAO_DEVOLVIDO'
                                  ? 'text-red-600'
                                  : effectiveStatus === 'DEVOLVIDO'
                                  ? 'text-amber-700'
                                  : effectiveStatus === 'AGUARDANDO_ENTREGADOR' ||
                                    (effectiveStatus === 'EM_ENTREGA' &&
                                      !isProprio &&
                                      !p.coletadoLojaEm)
                                  ? 'text-amber-600'
                                  : 'text-[#FF6A00]'
                              }`}
                            >
                              {formatOrderStatusLabel(effectiveStatus, p)}
                            </span>
                            {getPedidoAdmFinalizacaoInfo(p, data.registros).finalizadoPorAdm && (
                              <span className="text-[10px] font-extrabold bg-amber-100 border border-amber-300 text-amber-900 px-2 py-0.5 rounded-md">
                                Finalizado pelo ADM
                              </span>
                            )}
                            {isRetirada && (
                              <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                                RETIRAR NA LOJA · TAXA R$ 0,00
                              </span>
                            )}
                            {isProprio && !isRetirada && (
                              <span className="text-[10px] font-extrabold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md">
                                ENTREGA PRÓPRIA · TAXA APP{' '}
                                {String(activeCommissionPct).replace('.', ',')}% · SEM CÓDIGO 4
                                DÍGITOS
                              </span>
                            )}
                            {p.isBrindeBtm && (
                              <span className="text-[10px] font-extrabold bg-[#FF6A00] text-white px-2 py-0.5 rounded-md">
                                🎁 BRINDE BTM · PAGO PELO APP · SEM CÓDIGO
                              </span>
                            )}
                            {renderTipoEnderecoBadge(p)}
                            {p.codigoEntrega && !p.isBrindeBtm && !isProprio && !isRetirada && (
                              <>
                                <span className="text-neutral-300">·</span>
                                <span className="text-xs font-mono-num font-bold bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] px-2 py-0.5 rounded-md">
                                  Cód Entrega: {p.codigoEntrega}
                                </span>
                              </>
                            )}
                          </div>
                          <p className="text-xs text-neutral-500 mt-0.5">
                            {p.itens
                              .map(
                                (i) =>
                                  `${i.qtd}x ${i.nome}${i.montagemEscolha ? ` (${i.montagemEscolha})` : ''}`
                              )
                              .join(', ')}
                          </p>
                          {!isCashRetiradaPendingConfirm && (
                            <p className="text-[11px] font-mono-num text-neutral-600 mt-1">
                              Valor do pedido{' '}
                              <strong className="text-neutral-900">
                                {formatCentsBRL(paySummary.totalPedidoCents)}
                              </strong>{' '}
                              · {paySummary.paymentMethodLabel} · Loja recebe{' '}
                              <strong className="text-emerald-700">
                                {formatBRL(p.valorLoja)}
                              </strong>
                              {effectiveStatus === 'ENTREGUE' &&
                                isRetirada &&
                                paySummary.cashDueCents > 0 &&
                                paySummary.feeDeductedFromSaldoCents > 0 && (
                                  <>
                                    {' '}
                                    · Taxa descontada no saldo:{' '}
                                    <strong className="text-red-600">
                                      -{formatCentsBRL(paySummary.feeDeductedFromSaldoCents)}
                                    </strong>
                                  </>
                                )}
                            </p>
                          )}
                        </div>

                        {!isCashRetiradaPendingConfirm && !isPaidRetiradaPendingConfirm && (
                          <div className="flex flex-wrap items-center gap-2.5">
                            <div className="text-right mr-1">
                              <p className="font-mono-num font-bold text-sm text-emerald-700">
                                {formatBRL(p.valorLoja)}
                              </p>
                              <p className="text-[11px] text-neutral-500">
                                {p.pagoLoja
                                  ? isRetirada && paySummary.cashDueCents > 0
                                    ? 'Cobrado na retirada'
                                    : 'Repasse pago'
                                  : 'Valor que a loja recebe'}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {isCashRetiradaPendingConfirm && (
                        <div className="rounded-2xl border-2 border-[#FF6A00] bg-gradient-to-br from-[#FFF4EB] via-amber-50 to-orange-100/80 p-4 space-y-3 shadow-md ring-2 ring-[#FF6A00]/25">
                          <div className="animate-pulse rounded-xl bg-[#FF6A00] text-white px-4 py-3.5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <span className="relative flex h-3.5 w-3.5 shrink-0">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-90" />
                                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-200" />
                              </span>
                              <div>
                                <p className="text-[11px] font-black uppercase tracking-wider text-amber-100">
                                  Cobrar do cliente no dinheiro
                                </p>
                                <p className="text-xs text-white/95 font-semibold">
                                  {paySummary.hasPartialCredit
                                    ? `Saldo BTM já pago: ${formatCentsBRL(paySummary.creditoUsadoCents)} · Receba o restante no caixa`
                                    : 'Receba este valor do cliente antes de entregar'}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 sm:text-right">
                              <Banknote className="w-6 h-6 text-amber-200 shrink-0" />
                              <span className="font-mono-num tabular-nums text-2xl sm:text-3xl font-black tracking-tight text-white">
                                {formatCentsBRL(paySummary.cashDueCents)}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            disabled={Boolean(orderBusyById[p.id])}
                            onClick={() =>
                              void runOrderAction(
                                p.id,
                                'Confirmar retirada',
                                async () => {
                                  await onUpdatePedidoStatus(p.id, 'ENTREGUE');
                                  setLastRetiradaReceipt({
                                    pedidoId: p.id,
                                    clienteNome: p.clienteNome || 'Cliente',
                                    paymentMethodLabel: paySummary.paymentMethodLabel,
                                    cashDueCents: paySummary.cashDueCents,
                                    valorLojaCents: paySummary.valorLojaCents,
                                    feeDeductedFromSaldoCents:
                                      paySummary.feeDeductedFromSaldoCents,
                                    creditToSaldoCents: paySummary.creditToSaldoCents,
                                    taxaLojaCents: paySummary.taxaLojaCents,
                                  });
                                  onNotify?.(
                                    'ok',
                                    paySummary.feeDeductedFromSaldoCents > 0
                                      ? `Retirada #${p.id} confirmada! Recebido ${formatCentsBRL(
                                          paySummary.cashDueCents
                                        )} em dinheiro · Líquido ${formatCentsBRL(
                                          paySummary.valorLojaCents
                                        )} (taxa de ${formatCentsBRL(
                                          paySummary.feeDeductedFromSaldoCents
                                        )} descontada do seu saldo).`
                                      : `Retirada #${p.id} confirmada! Recebido ${formatCentsBRL(
                                          paySummary.cashDueCents
                                        )} em dinheiro · Líquido ${formatCentsBRL(
                                          paySummary.valorLojaCents
                                        )}.`
                                  );
                                }
                              )
                            }
                            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-sm sm:text-base font-black inline-flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer"
                          >
                            <CheckCircle2 className="w-5 h-5 shrink-0" />
                            {orderBusyById[p.id]
                              ? 'Finalizando retirada...'
                              : `Confirmar Retirada · ${formatCentsBRL(paySummary.cashDueCents)}`}
                          </button>

                          <div className="rounded-xl bg-white/90 border border-[#FFD6BA] px-3 py-2 text-[11px] text-neutral-700 leading-relaxed">
                            {paySummary.feeDeductedFromSaldoCents > 0 ? (
                              <p>
                                Após confirmar: seu valor líquido será{' '}
                                <strong className="font-mono-num text-emerald-700">
                                  {formatCentsBRL(paySummary.valorLojaCents)}
                                </strong>{' '}
                                e será descontada uma taxa de{' '}
                                <strong className="font-mono-num text-[#FF6A00]">
                                  {formatCentsBRL(paySummary.feeDeductedFromSaldoCents)}
                                </strong>{' '}
                                no seu saldo.
                              </p>
                            ) : paySummary.creditToSaldoCents > 0 ? (
                              <p>
                                Após confirmar: você recebe{' '}
                                <strong className="font-mono-num text-neutral-900">
                                  {formatCentsBRL(paySummary.cashDueCents)}
                                </strong>{' '}
                                em dinheiro e entra{' '}
                                <strong className="font-mono-num text-emerald-700">
                                  +{formatCentsBRL(paySummary.creditToSaldoCents)}
                                </strong>{' '}
                                no seu saldo (líquido{' '}
                                <strong className="font-mono-num text-emerald-700">
                                  {formatCentsBRL(paySummary.valorLojaCents)}
                                </strong>
                                , taxa de {formatCentsBRL(paySummary.taxaLojaCents)} já descontada).
                              </p>
                            ) : (
                              <p>
                                Após confirmar: seu valor líquido será{' '}
                                <strong className="font-mono-num text-emerald-700">
                                  {formatCentsBRL(paySummary.valorLojaCents)}
                                </strong>{' '}
                                (sem desconto adicional no saldo).
                              </p>
                            )}
                          </div>
                        </div>
                      )}

                      {isPaidRetiradaPendingConfirm && (
                        <div className="rounded-2xl border border-emerald-300 bg-emerald-50/90 p-3.5 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wide text-emerald-800 bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 rounded-md">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Já pago no app ({paySummary.paymentMethodLabel}) · Não cobrar
                              </span>
                              <p className="text-xs text-emerald-950 mt-1 font-mono-num">
                                Entra líquido no seu saldo:{' '}
                                <strong className="text-emerald-700 text-sm">
                                  {formatCentsBRL(paySummary.valorLojaCents)}
                                </strong>
                              </p>
                            </div>
                            <button
                              type="button"
                              disabled={Boolean(orderBusyById[p.id])}
                              onClick={() =>
                                void runOrderAction(
                                  p.id,
                                  'Confirmar retirada',
                                  async () => {
                                    await onUpdatePedidoStatus(p.id, 'ENTREGUE');
                                    setLastRetiradaReceipt({
                                      pedidoId: p.id,
                                      clienteNome: p.clienteNome || 'Cliente',
                                      paymentMethodLabel: paySummary.paymentMethodLabel,
                                      cashDueCents: 0,
                                      valorLojaCents: paySummary.valorLojaCents,
                                      feeDeductedFromSaldoCents: 0,
                                      creditToSaldoCents: paySummary.creditToSaldoCents,
                                      taxaLojaCents: paySummary.taxaLojaCents,
                                    });
                                    onNotify?.(
                                      'ok',
                                      `Retirada #${p.id} confirmada! Pedido já pago via ${paySummary.paymentMethodLabel} · ${formatCentsBRL(
                                        paySummary.valorLojaCents
                                      )} creditado no seu saldo.`
                                    );
                                  }
                                )
                              }
                              className="min-h-[42px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                            >
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              {orderBusyById[p.id]
                                ? 'Finalizando...'
                                : 'Confirmar Retirada (Já Pago)'}
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2.5">

                          {effectiveStatus === 'PRONTO' &&
                            !isRetirada &&
                            !isProprio && (
                              <button
                                type="button"
                                disabled={Boolean(orderBusyById[p.id])}
                                onClick={() => void handleChamarEntregadorClick(p)}
                                className="h-9 px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.98] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs transition-all disabled:opacity-50"
                              >
                                <Bike className="w-3.5 h-3.5 shrink-0" />
                                Chamar Entregador
                              </button>
                            )}

                          {isAwaitingDriver && (
                            <>
                              <span className="h-9 px-3 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 text-xs font-extrabold inline-flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5 shrink-0" />
                                Aguardando ({remMin}:{remSec})
                              </span>
                              <button
                                type="button"
                                disabled={Boolean(orderBusyById[p.id])}
                                onClick={() =>
                                  void runOrderAction(
                                    p.id,
                                    'Destravar chamada',
                                    async () => {
                                      setCallingDriverMap((prev) => {
                                        const next = { ...prev };
                                        delete next[p.id];
                                        return next;
                                      });
                                      if (onExpirarChamadaEntregador) {
                                        await onExpirarChamadaEntregador(
                                          p.id,
                                          true
                                        );
                                      } else {
                                        await onUpdatePedidoStatus(p.id, 'PRONTO');
                                      }
                                    }
                                  )
                                }
                                className="h-9 px-3 rounded-lg bg-white hover:bg-[#FFF0E6] border border-[#FF6A00]/40 text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50"
                              >
                                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                                Cancelar Chamada
                              </button>
                            </>
                          )}

                          {p.status === 'PRONTO' &&
                            isProprio &&
                            !isRetirada && (
                              <button
                                type="button"
                                disabled={Boolean(orderBusyById[p.id])}
                                onClick={() =>
                                  void runOrderAction(
                                    p.id,
                                    'Saiu para entrega',
                                    () =>
                                      onUpdatePedidoStatus(
                                        p.id,
                                        'EM_ENTREGA',
                                        'PROPRIO'
                                      )
                                  )
                                }
                                className="min-h-[36px] py-1.5 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold disabled:opacity-50"
                              >
                                Saiu para entrega
                              </button>
                            )}

                          {p.status === 'EM_ENTREGA' &&
                            isProprio &&
                            !isRetirada &&
                            !isPedidoLockedByAppDriver(p) && (
                              <button
                                type="button"
                                disabled={Boolean(orderBusyById[p.id])}
                                onClick={() =>
                                  void runOrderAction(
                                    p.id,
                                    'Finalizar entrega',
                                    () =>
                                      onUpdatePedidoStatus(
                                        p.id,
                                        'ENTREGUE',
                                        'PROPRIO'
                                      )
                                  )
                                }
                                className="min-h-[36px] py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold disabled:opacity-50"
                              >
                                {orderBusyById[p.id]
                                  ? 'Finalizando...'
                                  : 'Finalizar Entrega (Sem Senha)'}
                              </button>
                            )}

                          {isPedidoLockedByAppDriver(p) && (
                            <span
                              className={`h-9 px-3 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 border ${
                                p.coletadoLojaEm
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                  : 'bg-amber-50 border-amber-300 text-amber-900'
                              }`}
                            >
                              <Bike className="w-3.5 h-3.5 shrink-0" />
                              {p.coletadoLojaEm
                                ? 'Saiu para entrega (com entregador)'
                                : p.chegouLojaEm
                                ? 'Entregador chegou na loja'
                                : 'Entregador indo buscar na loja'}
                            </span>
                          )}

                          {(p.status === 'PRONTO' ||
                            p.status === 'AGUARDANDO_ENTREGADOR' ||
                            (p.status === 'EM_ENTREGA' && isProprio)) &&
                            !isPedidoLockedByAppDriver(p) && (
                            <button
                              type="button"
                              disabled={Boolean(orderBusyById[p.id])}
                              onClick={() =>
                                void runOrderAction(p.id, 'Cancelar pedido', () =>
                                  onUpdatePedidoStatus(p.id, 'CANCELADO')
                                )
                              }
                              className="h-9 px-3 rounded-lg bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 text-xs font-extrabold disabled:opacity-50"
                            >
                              Cancelar
                            </button>
                          )}

                          {!isPedidoLockedByAppDriver(p) && (
                            <button
                              type="button"
                              disabled={Boolean(orderBusyById[p.id])}
                              onClick={() => setDeleteConfirmPedido(p)}
                              className="h-9 px-3 rounded-lg bg-[#FFF0E6] border border-[#FF6A00]/30 text-[#FF6A00] hover:bg-[#FFE3D1] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-50"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Excluir
                            </button>
                          )}
                      </div>

                      {renderOrderActionError(p.id)}

                      {Boolean(p.chegouLojaEm) &&
                        !p.coletadoLojaEm &&
                        p.status !== 'ENTREGUE' &&
                        p.status !== 'CANCELADO' &&
                        calculateStoreWaitFee(p.chegouLojaEm, dispatchNowMs).overFreeLimit && (
                          <div className="bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2.5 text-xs font-extrabold text-amber-900 flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>{LOJA_WAIT_OVER_15_MIN_WARNING}</span>
                          </div>
                        )}

                      {isAwaitingDriver && (
                        <div className="bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2.5 text-xs text-amber-950 space-y-1">
                          <p className="font-extrabold text-amber-900 flex items-center gap-1.5">
                            <BellRing className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
                            {driverCallNoticeByPedido[p.id] ||
                              'Entregador chamado! Aguardando ele aceitar.'}
                          </p>
                          <p className="text-[11px] text-amber-800">
                            Se nenhum entregador aceitar em{' '}
                            <strong className="font-mono-num">
                              {remMin}:{remSec}
                            </strong>
                            , o botão &ldquo;Chamar Entregador&rdquo; volta automaticamente para tentar de novo.
                          </p>
                        </div>
                      )}

                      {effectiveStatus === 'PRONTO' && !isRetirada && !isProprio && (
                        <div className="bg-[#FFF0E6] border border-[#FF6A00]/40 rounded-xl px-3 py-2 text-xs font-bold text-[#FF6A00]">
                          Pedido pronto para coleta — clique em &ldquo;Chamar Entregador&rdquo; para avisar o entregador mais próximo (ele falará{' '}
                          <span className="font-mono-num">#{p.id}</span> e{' '}
                          <strong>{p.clienteNome}</strong> no balcão).
                        </div>
                      )}

                      {p.status === 'EM_ENTREGA' &&
                        !isRetirada &&
                        !isProprio && (
                          <div
                            className={`rounded-xl px-3 py-2 text-xs font-bold border ${
                              p.coletadoLojaEm
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                : 'bg-amber-50 border-amber-300 text-amber-900'
                            }`}
                          >
                            {p.coletadoLojaEm
                              ? 'Pedido coletado na loja — entregador a caminho do cliente.'
                              : p.chegouLojaEm
                              ? `Entregador chegou na loja! Confirme o número #${p.id} (${p.clienteNome}) ao entregar a sacola.`
                              : `Entregador aceitou e está indo buscar na loja — ainda não retirou o pedido #${p.id} (${p.clienteNome}).`}
                          </div>
                        )}

                      {/* Código de devolução de 4 dígitos para a loja receber de volta (somente após o entregador coletar) */}
                      {p.status === 'EM_ENTREGA' &&
                        !isProprio &&
                        !isRetirada &&
                        (Boolean(p.coletadoLojaEm) || Boolean(p.codigoDevolucaoLoja)) && (
                          <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3 space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-extrabold text-[#FF6A00] inline-flex items-center gap-1.5">
                                <RotateCcw className="w-4 h-4 shrink-0" />
                                Devolução na Loja (Código de 4 dígitos)
                              </span>
                              <button
                                type="button"
                                disabled={busy || returnCodeBusyId === p.id}
                                onClick={() =>
                                  void handleGenerateReturnCode(p.id)
                                }
                                className="min-h-[34px] py-1.5 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold text-center leading-tight disabled:opacity-50"
                              >
                                {returnCodeBusyId === p.id
                                  ? 'Gerando...'
                                  : p.codigoDevolucaoLoja
                                  ? 'Ver / Manter Código'
                                  : 'Gerar Código de Devolução (4 dígitos)'}
                              </button>
                            </div>
                            {p.codigoDevolucaoLoja && (
                              <div className="bg-white border-2 border-[#FF6A00] rounded-lg px-3 py-2 flex items-center justify-between gap-2 text-xs">
                                <span className="font-bold text-neutral-700">
                                  Informe este código ao entregador somente ao
                                  receber a encomenda de volta:
                                </span>
                                <span className="font-mono-num text-lg font-extrabold tracking-widest text-[#FF6A00]">
                                  {p.codigoDevolucaoLoja}
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                      {p.status === 'EM_ENTREGA' &&
                        p.trocaVeiculoStatus === 'PENDENTE' && (
                          <div className="bg-amber-50 border border-amber-300 rounded-xl px-3 py-2 text-xs font-bold text-amber-900 inline-flex items-center gap-2">
                            <Wrench className="w-4 h-4 text-[#FF6A00] shrink-0" />
                            Entregador informou veículo quebrado e pediu repasse
                            ao Suporte. Aguardando decisão do Suporte.
                          </div>
                        )}

                      {p.status === 'EM_ENTREGA' &&
                        !isProprio &&
                        !isRetirada &&
                        (p.devolucaoStatus === 'AGUARDANDO_DEVOLUCAO' ||
                          Boolean(p.chegouClienteEm)) &&
                        onResolveOrderReturn && (
                          <div className="bg-red-50 border border-red-300 rounded-xl p-3 space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <span className="font-extrabold text-red-800 inline-flex items-center gap-1.5">
                                <RotateCcw className="w-4 h-4 shrink-0" />
                                {p.devolucaoStatus === 'AGUARDANDO_DEVOLUCAO'
                                  ? 'Cliente não localizado após 15 min — Devolução em andamento'
                                  : 'Entregador chegou no endereço e aguarda cliente (15 min)'}
                              </span>
                              <span className="font-mono-num font-bold text-emerald-800">
                                Taxa 75%:{' '}
                                {formatBRL(
                                  fromCents(
                                    Math.round(
                                      (toCents(p.valorEntregador) * 75) / 100
                                    )
                                  )
                                )}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() =>
                                  onResolveOrderReturn(p.id, 'DEVOLVIDO')
                                }
                                className="h-9 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold"
                              >
                                Confirmar Encomenda Devolvida
                              </button>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() =>
                                  onResolveOrderReturn(p.id, 'NAO_DEVOLVIDO')
                                }
                                className="h-9 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold"
                              >
                                Reportar: Entregador Não Devolveu
                              </button>
                            </div>
                          </div>
                        )}

                      {p.status === 'DEVOLVIDO' && (
                        <div className="bg-amber-50 border border-amber-300 rounded-xl px-3 py-2 text-xs font-bold text-amber-900">
                          Encomenda devolvida à loja — pagamento do entregador
                          calculado ({formatBRL(p.valorEntregador)}).
                        </div>
                      )}

                      {p.status === 'NAO_DEVOLVIDO' && (
                        <div className="bg-red-50 border border-red-300 rounded-xl px-3 py-2 text-xs font-bold text-red-800">
                          Devolução não realizada pelo entregador — ocorrência
                          registrada com desconto e suspensão.
                        </div>
                      )}

                      {isProprio && !isRetirada && !isPedidoLockedByAppDriver(p) && p.status !== 'ENTREGUE' && (
                        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-xs text-emerald-900">
                          <strong>
                            Entrega Própria (Taxa App {String(activeCommissionPct).replace('.', ',')}%{' '}
                            · 100% do frete é da loja · Sem código de 4 dígitos):
                          </strong>{' '}
                          {p.enderecoEntrega} · Pagamento: {p.formaPagamento}
                        </div>
                      )}

                      {ent && <DriverAvatarCard entregador={ent} />}

                      {renderClimaProofAndUnlock(p)}

                      <OrderChatBox
                        pedidoId={p.id}
                        mensagens={data.pedidoMensagens ?? []}
                        remetenteTipo="LOJA"
                        remetenteNome={loja.nome}
                        clienteFotoUrl={
                          data.clientes.find((c) => c.id === p.clienteId)?.fotoUrl
                        }
                        onSendMessage={handleSendChatMessage}
                        climaRegistro={p.climaRegistro}
                      />
                    </div>
                  );
                })}
                {(pedidosViewTab === 'ativos'
                  ? pedidosAtivosOutros
                  : pedidosHistoricoFinalizados
                ).length === 0 && (
                  <div className="p-6 text-center text-sm text-neutral-500">
                    {pedidosViewTab === 'ativos'
                      ? 'Nenhum pedido pronto ou em rota no momento.'
                      : 'Nenhum pedido finalizado no histórico ainda.'}
                  </div>
                )}
              </div>
            </section>
          </>
        )}
          </div>
        </>
      )}

        {/* Tela cheia dedicada no celular: Clima na Região ao Abrir Loja */}
        {openStoreWeatherModal &&
          loja &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              ref={weatherOverlayRef}
              role="dialog"
              aria-modal="true"
              aria-label="Clima na Região da Loja"
              className="fixed inset-0 z-[1350] bg-white sm:bg-black/60 sm:backdrop-blur-xs flex flex-col sm:items-center sm:justify-center sm:p-4 overflow-hidden"
              onClick={() => setOpenStoreWeatherModal(false)}
            >
              <div
                className="w-full h-full sm:h-auto sm:max-h-[90dvh] sm:max-w-lg bg-white sm:border-2 sm:border-[#FF6A00] sm:rounded-3xl sm:shadow-2xl flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <header className="bg-[#FF6A00] px-4 sm:px-5 pt-[max(env(safe-area-inset-top),14px)] pb-3.5 flex items-center gap-3 text-white shrink-0">
                  <button
                    type="button"
                    onClick={() => setOpenStoreWeatherModal(false)}
                    aria-label="Voltar"
                    className="min-h-[44px] px-3 rounded-xl bg-white/20 hover:bg-white/30 text-white text-sm font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer touch-manipulation"
                  >
                    <ArrowLeft className="w-4 h-4 shrink-0" />
                    <span>Voltar</span>
                  </button>
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <CloudRain className="w-5 h-5 shrink-0" />
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-extrabold leading-tight truncate">
                        {loja.ativa
                          ? 'Atualizar Clima na Região'
                          : 'Antes de abrir a loja'}
                      </h3>
                      <p className="text-[11px] text-white/90 truncate">
                        Sincronizado com entregadores e clientes
                      </p>
                    </div>
                  </div>
                </header>

                <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-5 space-y-4">
                  <WeatherResponsibilityWarningBox />

                  <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 text-xs space-y-1">
                    <p className="font-extrabold text-[#FF6A00]">
                      Situação sincronizada na sua região agora:
                    </p>
                    <p className="text-neutral-700">
                      Entregadores:{' '}
                      <strong className="text-red-700">
                        {regionalWeather.totalMauTempoDrivers} marcaram Mau tempo
                      </strong>{' '}
                      ·{' '}
                      <strong className="text-emerald-700">
                        {regionalWeather.totalTempoBomDrivers} marcaram Tempo bom
                      </strong>
                      .
                    </p>
                    <p className="text-neutral-700">
                      Outras lojas: <strong>{regionalWeather.totalMauTempoLojas}</strong> Mau tempo ·{' '}
                      <strong>{regionalWeather.totalTempoBomLojas}</strong> Tempo bom.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-xs sm:text-sm font-extrabold text-neutral-900">
                      Como está o tempo na sua região? (escolha obrigatória)
                    </p>

                    <label
                      className={`flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-colors touch-manipulation ${
                        selectedStoreClima === 'TEMPO_BOM'
                          ? 'bg-emerald-50 border-emerald-600'
                          : 'bg-white border-neutral-200 hover:border-[#FF6A00]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="loja-clima-abrir"
                        checked={selectedStoreClima === 'TEMPO_BOM'}
                        onChange={() => setSelectedStoreClima('TEMPO_BOM')}
                        className="w-5 h-5 accent-emerald-600 shrink-0"
                      />
                      <Sun className="w-5 h-5 text-emerald-600 shrink-0" />
                      <div className="text-xs sm:text-sm">
                        <span className="font-extrabold text-neutral-900 block">
                          Tempo bom na minha região
                        </span>
                        <span className="text-xs text-neutral-600">
                          Condições normais para entregas.
                        </span>
                      </div>
                    </label>

                    <label
                      className={`flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-colors touch-manipulation ${
                        selectedStoreClima === 'MAU_TEMPO'
                          ? 'bg-red-50 border-red-600'
                          : 'bg-white border-neutral-200 hover:border-red-400'
                      }`}
                    >
                      <input
                        type="radio"
                        name="loja-clima-abrir"
                        checked={selectedStoreClima === 'MAU_TEMPO'}
                        onChange={() => setSelectedStoreClima('MAU_TEMPO')}
                        className="w-5 h-5 accent-red-600 shrink-0"
                      />
                      <CloudRain className="w-5 h-5 text-red-600 shrink-0" />
                      <div className="text-xs sm:text-sm">
                        <span className="font-extrabold text-red-900 block">
                          Mau tempo na minha região
                        </span>
                        <span className="text-xs text-red-800">
                          Chuva forte, barro ou estradas ruins na região.
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="shrink-0 bg-white border-t border-[#FFE5D4] px-5 pt-3 pb-[max(env(safe-area-inset-bottom),16px)] flex items-center gap-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
                  <button
                    type="button"
                    onClick={() => setOpenStoreWeatherModal(false)}
                    className="min-h-[50px] px-4 rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-sm font-bold cursor-pointer touch-manipulation"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    disabled={!selectedStoreClima || busy}
                    onClick={handleConfirmOpenStoreWithWeather}
                    className="flex-1 min-h-[50px] px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold disabled:opacity-45 cursor-pointer touch-manipulation"
                  >
                    {loja.ativa
                      ? 'Confirmar clima'
                      : 'Confirmar e abrir loja'}
                  </button>
                </div>
              </div>
            </div>,
            document.body
          )}

        {/* Modal de Confirmação: Abrir Loja fora do horário normal */}
        {outOfHoursConfirmModal &&
          loja &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Fora do horário normal"
              className="fixed inset-0 z-[1350] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
              onClick={() => setOutOfHoursConfirmModal(false)}
            >
              <div
                className="w-full max-w-md bg-white border-2 border-[#FF6A00] rounded-3xl shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="bg-[#FF6A00] px-5 py-4 flex items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Clock className="w-5 h-5 shrink-0" />
                    <h3 className="text-sm sm:text-base font-extrabold leading-tight">
                      Fora do horário normal
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOutOfHoursConfirmModal(false)}
                    aria-label="Fechar"
                    className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 space-y-4">
                  <p className="text-sm sm:text-base font-extrabold text-neutral-900 leading-snug">
                    {LOJA_FORA_HORARIO_CONFIRM_MSG}
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Horário cadastrado ({lojaTodayScheduleLabel}). O cronômetro de inatividade ({inactivityDurationMin} min) continuará valendo normalmente.
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setOutOfHoursConfirmModal(false)}
                      className="h-12 rounded-2xl bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 text-neutral-800 text-sm font-black cursor-pointer"
                    >
                      NÃO
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handleConfirmOpenOutOfHours()}
                      className="h-12 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-black shadow-sm disabled:opacity-50 cursor-pointer"
                    >
                      SIM
                    </button>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )}

        {/* Modal de Confirmação: Troca do Modo de Entrega (trava de 36 horas) */}
        {pendingDeliverySwitchOwnDriver !== null &&
          loja &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Atenção antes de trocar"
              className="fixed inset-0 z-[1350] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
              onClick={() => setPendingDeliverySwitchOwnDriver(null)}
            >
              <div
                className="w-full max-w-md bg-white border-2 border-[#FF6A00] rounded-3xl shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="bg-[#FF6A00] px-5 py-4 flex items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <AlertTriangle className="w-5 h-5 shrink-0" />
                    <h3 className="text-sm sm:text-base font-extrabold leading-tight">
                      Atenção antes de trocar
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingDeliverySwitchOwnDriver(null)}
                    aria-label="Fechar"
                    className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 space-y-4">
                  <p className="text-sm sm:text-base font-extrabold text-neutral-900 leading-snug">
                    Se você trocar para{' '}
                    <span className="text-[#FF6A00]">
                      {pendingDeliverySwitchOwnDriver
                        ? 'Entrega PRÓPRIA'
                        : 'Entrega do APP'}
                    </span>
                    , você só poderá trocar novamente daqui a{' '}
                    <span className="text-[#FF6A00]">
                      {LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS} horas
                    </span>
                    .
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Deseja confirmar a troca do modo de entrega agora? Os dois botões ficarão travados por {LOJA_DELIVERY_SWITCH_COOLDOWN_HOURS} horas e depois liberam sozinhos. Só o ADM consegue liberar antes.
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setPendingDeliverySwitchOwnDriver(null)}
                      className="h-12 rounded-2xl bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 text-neutral-800 text-sm font-black cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        const target = pendingDeliverySwitchOwnDriver;
                        setPendingDeliverySwitchOwnDriver(null);
                        void executeToggleDeliveryMode(target);
                      }}
                      className="h-12 rounded-2xl bg-gradient-to-r from-[#FF6A00] to-[#E64D00] hover:from-[#F25C00] hover:to-[#D94500] text-white text-sm font-black shadow-sm disabled:opacity-50 cursor-pointer"
                    >
                      Sim, trocar
                    </button>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )}

        {/* Tela cheia dedicada no celular: Loja corrige Estrada de chão travada do Cliente (com prova) */}
        {unlockClientModal &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              ref={unlockClientOverlayRef}
              role="dialog"
              aria-modal="true"
              aria-label="Corrigir Estrada de chão com Prova"
              className="fixed inset-0 z-[1350] bg-white sm:bg-black/60 sm:backdrop-blur-xs flex flex-col sm:items-center sm:justify-center sm:p-4 overflow-hidden"
              onClick={() => {
                if (!unlockBusy) setUnlockClientModal(null);
              }}
            >
              <div
                className="w-full h-full sm:h-auto sm:max-h-[90dvh] sm:max-w-md bg-white sm:border-2 sm:border-red-500 sm:rounded-3xl sm:shadow-2xl flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <header className="bg-red-700 px-4 sm:px-5 pt-[max(env(safe-area-inset-top),14px)] pb-3.5 flex items-center gap-3 text-white shrink-0">
                  <button
                    type="button"
                    disabled={unlockBusy}
                    onClick={() => setUnlockClientModal(null)}
                    aria-label="Voltar"
                    className="min-h-[44px] px-3 rounded-xl bg-white/20 hover:bg-white/30 text-white text-sm font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-50 touch-manipulation"
                  >
                    <ArrowLeft className="w-4 h-4 shrink-0" />
                    <span>Voltar</span>
                  </button>
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <Lock className="w-4 h-4 shrink-0" />
                    <h3 className="text-sm sm:text-base font-extrabold leading-tight truncate">
                      Corrigir Estrada de chão
                    </h3>
                  </div>
                </header>

                <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-6 space-y-4">
                  <p className="text-sm text-neutral-700 leading-relaxed">
                    Cliente: <strong>{unlockClientModal.clienteNome}</strong>. Esta correção destrava o endereço do cliente para <strong>Estrada pavimentada</strong> e fica registrada com sua prova no histórico imutável.
                  </p>
                  <div className="space-y-1.5">
                    <label className="block text-sm font-extrabold text-neutral-800">
                      Descreva a prova
                    </label>
                    <textarea
                      rows={4}
                      value={unlockProvaInput}
                      onChange={(e) => setUnlockProvaInput(e.target.value)}
                      placeholder="Ex: foto do calçamento / rua asfaltada confirmada pelo cliente..."
                      className="w-full p-4 rounded-2xl border-2 border-neutral-300 text-base focus:outline-none focus:border-red-600 resize-none"
                    />
                  </div>
                </div>

                <div className="shrink-0 bg-white border-t border-neutral-200 px-5 pt-3 pb-[max(env(safe-area-inset-bottom),16px)] flex items-center gap-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
                  <button
                    type="button"
                    disabled={unlockBusy}
                    onClick={() => setUnlockClientModal(null)}
                    className="min-h-[50px] px-4 rounded-2xl bg-neutral-100 text-neutral-700 text-sm font-bold cursor-pointer touch-manipulation"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    disabled={unlockBusy || unlockProvaInput.trim().length < 5}
                    onClick={handleUnlockClientEstradaChao}
                    className="flex-1 min-h-[50px] px-4 rounded-2xl bg-red-700 hover:bg-red-800 text-white text-sm font-extrabold disabled:opacity-45 cursor-pointer touch-manipulation"
                  >
                    {unlockBusy ? 'Salvando...' : 'Confirmar correção'}
                  </button>
                </div>
              </div>
            </div>,
            document.body
          )}

        {deleteConfirmPedido &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Excluir Pedido ${deleteConfirmPedido.id}`}
              onClick={() => {
                if (deletingPedidoId === null) setDeleteConfirmPedido(null);
              }}
              className="fixed inset-0 z-[1350] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="bg-white border-2 border-red-600 rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden"
              >
                <div className="bg-red-600 text-white px-5 py-4 flex items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <Trash2 className="w-4 h-4 shrink-0" />
                    <h3 className="text-sm font-extrabold truncate">
                      Excluir Pedido #{deleteConfirmPedido.id}
                    </h3>
                  </div>
                  <button
                    type="button"
                    disabled={deletingPedidoId !== null}
                    onClick={() => setDeleteConfirmPedido(null)}
                    aria-label="Fechar confirmação"
                    className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-base font-extrabold text-neutral-900">
                      Tem certeza que quer excluir?
                    </p>
                    <p className="text-xs text-neutral-600">
                      Pedido <strong className="font-mono-num">#{deleteConfirmPedido.id}</strong> de{' '}
                      <strong>{deleteConfirmPedido.clienteNome}</strong> ({formatBRL(deleteConfirmPedido.valorTotal)}). Essa ação apaga o pedido permanentemente.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      disabled={deletingPedidoId !== null}
                      onClick={() => setDeleteConfirmPedido(null)}
                      className="h-12 px-4 rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-sm font-extrabold cursor-pointer"
                    >
                      Não, voltar
                    </button>
                    <button
                      type="button"
                      disabled={deletingPedidoId !== null}
                      onClick={() => void handleConfirmDeletePedido()}
                      className="h-12 px-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold disabled:opacity-50 cursor-pointer"
                    >
                      {deletingPedidoId !== null ? 'Excluindo...' : 'Sim, excluir'}
                    </button>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )}

        {pinGateModal && loja && (
          <LojaPinModal
            open={Boolean(pinGateModal)}
            mode={pinGateModal.mode}
            lojaId={loja.id}
            lojaNome={loja.nome}
            targetLabel={pinGateModal.targetLabel}
            initialLockedUntil={storePanelPinLockedUntil}
            apiFetch={apiFetch}
            onClose={() => setPinGateModal(null)}
            onSuccess={({ mode }) => {
              const modalData = pinGateModal;
              setPinGateModal(null);
              setHasStorePanelPin(true);
              setStorePanelPinLockedUntil(null);
              if (mode === 'create') {
                onNotify?.(
                  'ok',
                  `PIN de 4 dígitos da loja ${loja.nome} criado com sucesso!`
                );
              } else if (mode === 'change') {
                onNotify?.(
                  'ok',
                  `PIN da loja ${loja.nome} alterado com sucesso!`
                );
              }
              if (modalData.targetSection) {
                navigateToSection(modalData.targetSection);
                modalData.afterUnlock?.();
              }
            }}
          />
        )}

        <StoreLogoCropModal
          open={Boolean(logoCropModal)}
          imageSrc={logoCropModal?.src ?? null}
          title={
            logoCropModal?.target === 'branch'
              ? 'Ajustar e cortar logo da nova loja'
              : 'Ajustar e cortar logo da loja'
          }
          onCancel={() => setLogoCropModal(null)}
          onConfirm={handleConfirmLogoCrop}
        />

        <EmailVerificationModal
          pending={pendingVerify}
          busy={busy}
          onClose={() => setPendingVerify(null)}
          onVerifyCode={onVerifyEmailCode}
          onResendCode={onResendEmailCode}
        />
    </div>
  );
};
