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
  ChevronLeft,
  ChevronRight,
  Clock,
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Droplets,
  Eye,
  EyeOff,
  History,
  Home,
  Image as ImageIcon,
  KeyRound,
  Link2,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Minus,
  MoreVertical,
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
  Search,
  ShieldCheck,
  ShoppingBag,
  Store,
  Sun,
  Thermometer,
  Trash2,
  Users,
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
  normalizeLojaId,
  shouldShowLinkStoreScreen,
} from '../lib/loja-link-guard.ts';
import {
  getLojaNotificationPermission,
  requestLojaNotificationPermission,
  stopLojaOrderBellAlert,
  unlockLojaBellAudio,
} from '../lib/lojaOrderBellAudio.ts';
import lojaDeliveryBackdrop from '../assets/images/loja_delivery_backdrop_1797469935563.jpg';
import lojaWelcomeHero from '../assets/images/loja_welcome_hero_1798671330126.jpg';
import {
  REAL_WEATHER_REFRESH_MS,
  RealWeatherIconKind,
  RealWeatherSnapshot,
  fetchRealWeatherForLoja,
  readCachedRealWeather,
} from '../lib/real-weather.ts';
import { StoreLogoCropModal } from './StoreLogoCropModal.tsx';
import { MenuCategoryPicker } from './MenuCategoryPicker.tsx';
import { LojaFinanceiroMensalCard } from './LojaFinanceiroMensalCard.tsx';
import {
  RepasseMensalMap,
  computeFinanceiroOrderSplit,
  computeStoreUnifiedRepasseSummary,
  formatIsoDateBR,
  getFinanceiroOrderDate,
  getTodayIsoDateLocal,
  isFinanceiroPaidOrder,
} from '../lib/financeiro-mensal.ts';
import {
  fetchStoreFinanceiroPedidos,
  subscribeStoreRepasses,
} from '../lib/financeiro-repasses-db.ts';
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
  getPedidoAdmFinalizacaoInfo,
  isDeliveryCategory,
  isFarmaciaCategory,
  isPedidoConfirmedPaid,
  isPedidoLockedByAppDriver,
  isSupermercadoCategory,
  normalizeStoreSignupCategory,
  parseGfoodPlatformRules,
  DEFAULT_LOJA_HORARIOS_SEMANA,
  LOJA_DIAS_SEMANA_LIST,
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
import { GfoodBellAndMenu, PasswordInput } from './PortalChrome.tsx';
import { CepAddressInput, geocodeBrazilianAddressClient } from './CepAddressFields.tsx';
import { AddressPinMap, PinCoords } from './AddressPinMap.tsx';
import {
  LojaPinModal,
  LojaPinModalMode,
  LojaPinStatusResponse,
} from './LojaPinModal.tsx';
import { LojaColaboradoresPanel } from './LojaColaboradoresPanel.tsx';
import { LojaHistoricoPanel } from './LojaHistoricoPanel.tsx';
import {
  appendLojaHistorico,
  COLAB_USER_PIN_NOT_CONFIGURED_MSG,
  DEFAULT_LOJA_COLABORADOR_PERMISSOES,
  getLojaColaboradorUserPinStatus,
  subscribeLojaColaboradorPermissoes,
  verifyLojaColaboradorUserPin,
  type LojaActorIdentity,
  type LojaColaboradorPermissoes,
} from '../lib/loja-colaboradores.ts';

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
  ) => Promise<void | boolean>;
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
  storesResolved?: boolean;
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
  onPcChromeHiddenChange?: (hidden: boolean) => void;
  onOpenFeedback?: () => void;
  onMarkNotificationsRead?: () => Promise<void>;
  onDeleteNotification?: (id: number) => Promise<void>;
  onDeleteAllNotifications?: () => Promise<void>;
  isLojaColaborador?: boolean;
  colaboradorId?: string;
  colaboradorNome?: string;
  colaboradorUsername?: string;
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
  storesResolved = false,
  onSignOut,
  onStartStoreSignup,
  onRefreshSession,
  onTryLinkStore,
  onPcChromeHiddenChange,
  onOpenFeedback,
  onMarkNotificationsRead,
  onDeleteNotification,
  onDeleteAllNotifications,
  isLojaColaborador = false,
  colaboradorId,
  colaboradorNome,
  colaboradorUsername,
}) => {
  const emailMatchedLoja = useMemo(() => {
    const norm = String(userEmail ?? '').trim().toLowerCase();
    if (!norm) return null;
    return (
      data.lojas.find((l) => (l.email || '').trim().toLowerCase() === norm) ??
      null
    );
  }, [data.lojas, userEmail]);

  const normalizedTargetId = normalizeLojaId(customSessionTargetId);

  const loja = useMemo(() => {
    if (normalizedTargetId) {
      const byTarget =
        data.lojas.find((l) => normalizeLojaId(l.id) === normalizedTargetId) ??
        ownerLojas?.find((l) => normalizeLojaId(l.id) === normalizedTargetId);
      if (byTarget) return byTarget;
    }
    return emailMatchedLoja ?? ownerLojas?.[0] ?? null;
  }, [data.lojas, normalizedTargetId, emailMatchedLoja, ownerLojas]);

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
  const [autoRetriedKey, setAutoRetriedKey] = useState<string | null>(null);
  const autoRetryKey = normalizedTargetId
    ? `target:${normalizedTargetId}`
    : userEmail
    ? `email:${userEmail.trim().toLowerCase()}`
    : null;

  // Se o usuário já tem uma loja vinculada (targetId conhecido) ou a busca inicial ainda não achou,
  // tenta recarregar automaticamente uma vez em vez de cair na tela de vincular loja.
  useEffect(() => {
    if (loja) {
      if (autoRetriedKey !== null) setAutoRetriedKey(null);
      return;
    }
    if (busy || retryingLoad || loadError || !autoRetryKey) return;
    if (!normalizedTargetId && storesResolved) return;
    if (autoRetriedKey === autoRetryKey) return;
    setAutoRetriedKey(autoRetryKey);
    let active = true;
    setRetryingLoad(true);
    const runner = onRefreshSession ? onRefreshSession() : onRefresh();
    void Promise.resolve(runner).finally(() => {
      if (active) setRetryingLoad(false);
    });
    return () => {
      active = false;
    };
  }, [
    loja,
    busy,
    retryingLoad,
    loadError,
    autoRetryKey,
    autoRetriedKey,
    normalizedTargetId,
    storesResolved,
    onRefreshSession,
    onRefresh,
  ]);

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
    | 'taxas'
    | 'clima'
    | 'perfil'
    | 'minhas_lojas';

  const [activeSection, setActiveSection] = useState<LojaSectionKey>('home');
  const [pedidosViewTab, setPedidosViewTab] = useState<'ativos' | 'historico'>(
    'ativos'
  );
  const [selectedCardapioCategoryKey, setSelectedCardapioCategoryKey] =
    useState<string>('');
  const [perfilTab, setPerfilTab] = useState<
    'perfil' | 'endereco' | 'senha' | 'colaboradores' | 'historico'
  >('perfil');
  const [showLogoEditorModal, setShowLogoEditorModal] = useState(false);
  const [pcSidebarCollapsed, setPcSidebarCollapsed] = useState(true);
  const [confirmSignOutOpen, setConfirmSignOutOpen] = useState(false);
  const pcSidebarRef = useRef<HTMLElement | null>(null);
  const pcReopenBtnRef = useRef<HTMLButtonElement | null>(null);
  const pcSidebarCloseTimerRef = useRef<number | null>(null);

  const clearPcSidebarCloseTimer = useCallback(() => {
    if (pcSidebarCloseTimerRef.current !== null) {
      window.clearTimeout(pcSidebarCloseTimerRef.current);
      pcSidebarCloseTimerRef.current = null;
    }
  }, []);

  const openPcSidebar = useCallback(() => {
    clearPcSidebarCloseTimer();
    setPcSidebarCollapsed(false);
  }, [clearPcSidebarCloseTimer]);

  const scheduleClosePcSidebar = useCallback(() => {
    clearPcSidebarCloseTimer();
    pcSidebarCloseTimerRef.current = window.setTimeout(() => {
      pcSidebarCloseTimerRef.current = null;
      setPcSidebarCollapsed(true);
    }, 150);
  }, [clearPcSidebarCloseTimer]);

  useEffect(() => {
    return () => {
      clearPcSidebarCloseTimer();
    };
  }, [clearPcSidebarCloseTimer]);

  useEffect(() => {
    onPcChromeHiddenChange?.(pcSidebarCollapsed);
  }, [pcSidebarCollapsed, onPcChromeHiddenChange]);

  useEffect(() => {
    return () => {
      onPcChromeHiddenChange?.(false);
    };
  }, [onPcChromeHiddenChange]);

  useEffect(() => {
    if (pcSidebarCollapsed) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (typeof window === 'undefined' || window.innerWidth < 1024) return;
      const target = event.target as Node | null;
      if (!target || !document.contains(target)) return;
      if (pcSidebarRef.current?.contains(target)) return;
      if (pcReopenBtnRef.current?.contains(target)) return;
      if (target instanceof Element) {
        if (target.closest('header, [role="dialog"], [aria-modal="true"]')) {
          return;
        }
      }
      clearPcSidebarCloseTimer();
      setPcSidebarCollapsed(true);
    };
    document.addEventListener('click', handleOutsideClick);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [pcSidebarCollapsed, clearPcSidebarCloseTimer]);

  const actorIdentity = useMemo<LojaActorIdentity>(
    () =>
      isLojaColaborador
        ? {
            tipo: 'COLABORADOR',
            nome: colaboradorNome?.trim() || colaboradorUsername?.trim() || 'Colaborador',
            username: colaboradorUsername?.trim() || undefined,
          }
        : {
            tipo: 'LOJA',
            nome: 'Loja',
          },
    [isLojaColaborador, colaboradorNome, colaboradorUsername]
  );

  // Permissões em tempo real do colaborador (padrão: todas ligadas para compatibilidade)
  const [colabPermissoes, setColabPermissoes] =
    useState<LojaColaboradorPermissoes>(DEFAULT_LOJA_COLABORADOR_PERMISSOES);

  useEffect(() => {
    if (!isLojaColaborador) {
      setColabPermissoes(DEFAULT_LOJA_COLABORADOR_PERMISSOES);
      return;
    }
    const uid = auth.currentUser?.uid?.trim() || '';
    if (!uid) return;
    return subscribeLojaColaboradorPermissoes(uid, (state) => {
      setColabPermissoes(
        state.ativo
          ? state.permissoes
          : {
              abrirFecharLoja: false,
              pausarLoja: false,
              pausarProdutos: false,
              gerenciarPedidos: false,
              usarChat: false,
              verNotificacoes: false,
            }
      );
    });
  }, [isLojaColaborador, colaboradorId]);

  const canAbrirFecharLoja = !isLojaColaborador || colabPermissoes.abrirFecharLoja;
  const canPausarLoja = !isLojaColaborador || colabPermissoes.pausarLoja;
  const canPausarProdutos = !isLojaColaborador || colabPermissoes.pausarProdutos;
  const canGerenciarPedidos = !isLojaColaborador || colabPermissoes.gerenciarPedidos;
  const canUsarChat = !isLojaColaborador || colabPermissoes.usarChat;
  const canVerNotificacoes = !isLojaColaborador || colabPermissoes.verNotificacoes;

  const isStorePausedManually =
    loja !== null &&
    !loja.ativa &&
    typeof loja.pausaMotivo === 'string' &&
    /pausad/i.test(loja.pausaMotivo);
  const canPauseStoreAction = canPausarLoja;
  const canOpenOrResumeStoreAction = isStorePausedManually
    ? canPausarLoja
    : canAbrirFecharLoja;

  const navigateToSection = useCallback(
    (next: LojaSectionKey) => {
      if (
        isLojaColaborador &&
        (next === 'perfil' || next === 'taxas' || next === 'minhas_lojas')
      ) {
        setActiveSection('pedidos');
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }
      setActiveSection(next);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [isLojaColaborador]
  );

  useEffect(() => {
    if (
      isLojaColaborador &&
      (activeSection === 'perfil' ||
        activeSection === 'taxas' ||
        activeSection === 'minhas_lojas')
    ) {
      setActiveSection('pedidos');
    }
  }, [isLojaColaborador, activeSection]);

  // PIN de 4 dígitos por loja para proteger funções (exceto Pedidos)
  const [hasStorePanelPin, setHasStorePanelPin] = useState<boolean>(
    Boolean(loja?.hasLojaPin)
  );
  const [storePanelPinLockedUntil, setStorePanelPinLockedUntil] = useState<
    string | null
  >(null);
  const [pinGateModal, setPinGateModal] = useState<{
    mode: LojaPinModalMode;
    pinScope?: 'owner' | 'colab';
    targetSection?: LojaSectionKey;
    targetLabel?: string;
    afterUnlock?: () => void;
  } | null>(null);
  const [openProductMenuId, setOpenProductMenuId] = useState<string | null>(null);
  const [deleteConfirmProduto, setDeleteConfirmProduto] = useState<{
    id: string;
    nome: string;
  } | null>(null);
  useEffect(() => {
    if (!openProductMenuId) return;
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest?.('[data-product-menu="true"]')) return;
      setOpenProductMenuId(null);
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenProductMenuId(null);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [openProductMenuId]);
  useEffect(() => {
    setOpenProductMenuId(null);
  }, [activeSection, selectedCardapioCategoryKey, loja?.id]);
  const [ajustesPasswordGate, setAjustesPasswordGate] = useState<{
    afterUnlock?: () => void;
    defaultTab?: 'perfil' | 'endereco' | 'senha';
    openForgotPin?: boolean;
  } | null>(null);
  const [ajustesGatePassword, setAjustesGatePassword] = useState('');
  const [ajustesGateBusy, setAjustesGateBusy] = useState(false);
  const [ajustesGateError, setAjustesGateError] = useState<string | null>(null);

  const [forgotPinModalOpen, setForgotPinModalOpen] = useState(false);
  const [forgotPinPassword, setForgotPinPassword] = useState('');
  const [forgotPinNew, setForgotPinNew] = useState('');
  const [forgotPinConfirm, setForgotPinConfirm] = useState('');
  const [forgotPinBusy, setForgotPinBusy] = useState(false);
  const [forgotPinError, setForgotPinError] = useState<string | null>(null);
  const [ganhosDoDiaVisible, setGanhosDoDiaVisible] = useState(false);
  useEffect(() => {
    if (activeSection !== 'pedidos') {
      setGanhosDoDiaVisible(false);
    }
  }, [activeSection]);
  useEffect(() => {
    setGanhosDoDiaVisible(false);
  }, [loja?.id]);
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
    if (isLojaColaborador) {
      setStorePanelPinLockedUntil(null);
      return;
    }
    setHasStorePanelPin(Boolean(loja.hasLojaPin));
    setStorePanelPinLockedUntil(null);
    void loadStorePanelPinStatus(loja.id);
  }, [loja?.id, loja?.hasLojaPin, isLojaColaborador, loadStorePanelPinStatus]);

  const handleToggleGanhosDoDiaVisibility = useCallback(async () => {
    if (ganhosDoDiaVisible) {
      setGanhosDoDiaVisible(false);
      return;
    }
    if (!loja?.id) return;
    const status = await loadStorePanelPinStatus(loja.id);
    setPinGateModal({
      mode: status.hasPin ? 'verify' : 'create',
      targetLabel: 'Ganhos do dia',
      afterUnlock: () => setGanhosDoDiaVisible(true),
    });
  }, [ganhosDoDiaVisible, loadStorePanelPinStatus, loja?.id]);

  const SECTION_PIN_LABELS: Partial<Record<LojaSectionKey, string>> = {
    perfil: 'Perfil da Loja',
    minhas_lojas: 'Minhas Lojas',
    taxas: 'Financeiro',
  };

  const openAjustesPasswordGate = useCallback(
    (options?: {
      afterUnlock?: () => void;
      defaultTab?: 'perfil' | 'endereco' | 'senha';
      openForgotPin?: boolean;
    }) => {
      setAjustesGatePassword('');
      setAjustesGateError(null);
      setAjustesPasswordGate(options ?? {});
    },
    []
  );

  const closeAjustesPasswordGate = useCallback(() => {
    if (ajustesGateBusy) return;
    setAjustesPasswordGate(null);
    setAjustesGatePassword('');
    setAjustesGateError(null);
  }, [ajustesGateBusy]);

  const handleSubmitAjustesPasswordGate = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!ajustesPasswordGate || ajustesGateBusy) return;
      const pwd = ajustesGatePassword;
      if (!pwd.trim()) {
        setAjustesGateError('Digite a senha de login da loja.');
        return;
      }
      setAjustesGateBusy(true);
      setAjustesGateError(null);
      try {
        await apiFetch<{ ok: boolean; verified: boolean }>(
          '/api/auth/verify-password',
          {
            method: 'POST',
            body: JSON.stringify({ currentPassword: pwd }),
          }
        );
        const gateData = ajustesPasswordGate;
        setAjustesPasswordGate(null);
        setAjustesGatePassword('');
        setAjustesGateError(null);
        navigateToSection('perfil');
        gateData.afterUnlock?.();
        if (gateData.openForgotPin) {
          setPerfilTab('senha');
          setForgotPinPassword('');
          setForgotPinNew('');
          setForgotPinConfirm('');
          setForgotPinError(null);
          setForgotPinModalOpen(true);
        }
      } catch (err: unknown) {
        setAjustesGateError(
          err instanceof Error && err.message
            ? err.message
            : 'Senha de login incorreta. Tente novamente.'
        );
      } finally {
        setAjustesGateBusy(false);
      }
    },
    [ajustesGateBusy, ajustesGatePassword, ajustesPasswordGate, apiFetch, navigateToSection]
  );

  const openForgotPinModal = useCallback(() => {
    setForgotPinPassword('');
    setForgotPinNew('');
    setForgotPinConfirm('');
    setForgotPinError(null);
    setForgotPinModalOpen(true);
  }, []);

  const closeForgotPinModal = useCallback(() => {
    if (forgotPinBusy) return;
    setForgotPinModalOpen(false);
    setForgotPinPassword('');
    setForgotPinNew('');
    setForgotPinConfirm('');
    setForgotPinError(null);
  }, [forgotPinBusy]);

  const handleSubmitForgotPin = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!loja?.id || forgotPinBusy) return;
      const pwd = forgotPinPassword;
      const cleanNew = forgotPinNew.replace(/\D/g, '').trim();
      const cleanConfirm = forgotPinConfirm.replace(/\D/g, '').trim();
      if (!pwd.trim()) {
        setForgotPinError('Informe a senha de login da loja.');
        return;
      }
      if (!/^\d{4}$/.test(cleanNew)) {
        setForgotPinError('O novo PIN deve ter exatamente 4 números.');
        return;
      }
      if (cleanNew !== cleanConfirm) {
        setForgotPinError('Os dois PINs digitados não coincidem.');
        return;
      }
      setForgotPinBusy(true);
      setForgotPinError(null);
      try {
        await apiFetch<{ ok: boolean; hasPin: boolean }>(
          `/api/lojas/${loja.id}/pin/reset-with-password`,
          {
            method: 'POST',
            body: JSON.stringify({
              currentPassword: pwd,
              newPin: cleanNew,
            }),
          }
        );
        setForgotPinModalOpen(false);
        setForgotPinPassword('');
        setForgotPinNew('');
        setForgotPinConfirm('');
        setForgotPinError(null);
        setHasStorePanelPin(true);
        setStorePanelPinLockedUntil(null);
        onNotify?.(
          'ok',
          `PIN da loja ${loja.nome} redefinido com sucesso! O bloqueio foi removido.`
        );
      } catch (err: unknown) {
        setForgotPinError(
          err instanceof Error && err.message
            ? err.message
            : 'Não foi possível redefinir o PIN. Confira a senha de login.'
        );
      } finally {
        setForgotPinBusy(false);
      }
    },
    [
      apiFetch,
      forgotPinBusy,
      forgotPinConfirm,
      forgotPinNew,
      forgotPinPassword,
      loja?.id,
      loja?.nome,
      onNotify,
    ]
  );

  const openActionPinGate = useCallback(
    async (targetLabel: string, afterUnlock: () => void) => {
      if (!loja?.id) return;
      if (isLojaColaborador) {
        if (!colaboradorId) {
          onNotify?.('err', COLAB_USER_PIN_NOT_CONFIGURED_MSG);
          return;
        }
        try {
          const status = await getLojaColaboradorUserPinStatus(colaboradorId);
          if (!status.hasPin) {
            onNotify?.('err', COLAB_USER_PIN_NOT_CONFIGURED_MSG);
            return;
          }
          setStorePanelPinLockedUntil(status.locked ? status.lockedUntil : null);
          setPinGateModal({
            mode: 'verify',
            pinScope: 'colab',
            targetLabel,
            afterUnlock,
          });
        } catch {
          onNotify?.('err', COLAB_USER_PIN_NOT_CONFIGURED_MSG);
        }
        return;
      }
      const status = await loadStorePanelPinStatus(loja.id);
      setPinGateModal({
        mode: status.hasPin ? 'verify' : 'create',
        pinScope: 'owner',
        targetLabel,
        afterUnlock,
      });
    },
    [colaboradorId, isLojaColaborador, loadStorePanelPinStatus, loja?.id, onNotify]
  );

  const requestProtectedSection = useCallback(
    async (next: LojaSectionKey, afterUnlock?: () => void) => {
      if (
        isLojaColaborador &&
        (next === 'perfil' || next === 'taxas' || next === 'minhas_lojas')
      ) {
        navigateToSection('pedidos');
        return;
      }
      // Pedidos, Cardápio, Horário, Clima Sincronizado e Home entram sem PIN
      if (
        next === 'home' ||
        next === 'pedidos' ||
        next === 'clima' ||
        next === 'cardapio' ||
        next === 'horario' ||
        !loja?.id
      ) {
        navigateToSection(next);
        afterUnlock?.();
        return;
      }
      // Ajustes pede a senha de login da loja (permite recuperar acesso se esquecer o PIN)
      if (next === 'perfil') {
        openAjustesPasswordGate({ afterUnlock });
        return;
      }
      const status = await loadStorePanelPinStatus(loja.id);
      setPinGateModal({
        mode: status.hasPin ? 'verify' : 'create',
        pinScope: 'owner',
        targetSection: next,
        targetLabel: SECTION_PIN_LABELS[next] || 'Função protegida',
        afterUnlock,
      });
    },
    [isLojaColaborador, loadStorePanelPinStatus, loja?.id, navigateToSection, openAjustesPasswordGate]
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
      if (isLojaColaborador) {
        navigateToSection('pedidos');
        return;
      }
      void requestProtectedSection('perfil', () => {
        if (menuSignal.type === 'ENDERECO') {
          setPerfilTab('endereco');
          window.setTimeout(() => {
            storeAddressSectionRef.current?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }, 120);
        } else {
          setPerfilTab('perfil');
        }
      });
    }
  }, [isLojaColaborador, menuSignal?.type, menuSignal?.tick, navigateToSection, requestProtectedSection]);

  const platformRules = useMemo(
    () => parseGfoodPlatformRules(data.configuracoes),
    [data.configuracoes]
  );

  const [openStoreWeatherModal, setOpenStoreWeatherModal] = useState(false);
  const [outOfHoursConfirmModal, setOutOfHoursConfirmModal] = useState(false);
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
  });

  const handleOpenAddBranchFromProfile = () => {
    setBranchError(null);
    setBranchGeoHint(null);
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
    setAddBranchOpen(true);
    navigateToSection('minhas_lojas');
  };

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
        usaEntregadorProprio: false,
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
  const [showAddProductModal, setShowAddProductModal] = useState(false);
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

  const requestSwitchLojaWithPin = async (target: Loja) => {
    if (!loja?.id || !target || target.id === loja.id) return;
    const status = await loadStorePanelPinStatus(loja.id);
    setPinGateModal({
      mode: status.hasPin ? 'verify' : 'create',
      targetLabel: `Trocar para ${target.nome}${target.cidade ? ` (${target.cidade})` : ''}`,
      afterUnlock: () => {
        handleRequestSwitchLoja(target);
      },
    });
  };

  useEffect(() => {
    if (!loja) return;
    const normalizedCat = normalizeStoreSignupCategory(loja.categoria);
    setConfigCategoria(normalizedCat);
    setConfigCategoriaOutro(loja.categoriaOutro || '');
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
          p.status === 'REEMBOLSADO' ||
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
      const isManualPause = !pausaMotivo || /pausada manualmente/i.test(pausaMotivo);
      if (isManualPause && !canPausarLoja) {
        onNotify?.('err', 'Você não tem permissão para pausar ou despausar a loja.');
        return;
      }
      const wasOpen = Boolean(loja.ativa);
      stopLojaOrderBellAlert();
      const motivoFinal = pausaMotivo || 'Loja pausada manualmente';
      setLocalPauseReason(motivoFinal);
      localOverrideOpenUntilRef.current = 0;
      clearStoredInactivityDeadline(loja.id);
      postLojaInactivityToSw(loja.id, null, inactivityDurationMinRef.current);
      ringWatchStartByOrderRef.current.clear();
      setOrderRingMinRemainingMs(null);
      let toggledOk = true;
      try {
        const res = await onToggleLoja(loja.id, false, undefined, {
          abertaForaDoHorario: false,
          pausaMotivo: motivoFinal,
          inatividadeAteMs: null,
        });
        if (res === false) {
          toggledOk = false;
        }
      } catch {
        toggledOk = false;
      }
      if (!toggledOk || !wasOpen) return;
      const now = new Date();
      const dateKey = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
      if (pausaMotivo === LOJA_PAUSA_MOTIVO_FORA_HORARIO) {
        const normalizedSchedule = sanitizeLojaHorariosSemana(loja.horariosSemana);
        const dayKey = String(now.getDay()) as keyof NonNullable<typeof normalizedSchedule>;
        const prevKey = String((now.getDay() + 6) % 7) as keyof NonNullable<typeof normalizedSchedule>;
        const todayCfg = normalizedSchedule?.[dayKey];
        const prevCfg = normalizedSchedule?.[prevKey];
        const fechaLabel =
          (todayCfg?.ativo && todayCfg.fecha) ||
          (prevCfg?.ativo && prevCfg.fecha) ||
          `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        void appendLojaHistorico({
          lojaId: loja.id,
          actor: { tipo: 'LOJA', nome: 'Loja' },
          acao: 'LOJA_FECHADA_AUTO',
          descricao: `Loja fechada automaticamente (horário de fechamento: ${fechaLabel})`,
          isAutomatic: true,
          dedupKey: `auto_close_${dateKey}_${fechaLabel.replace(':', '')}`,
        });
      } else if (pausaMotivo === LOJA_PAUSA_MOTIVO_NAO_ATENDEU) {
        void appendLojaHistorico({
          lojaId: loja.id,
          actor: { tipo: 'LOJA', nome: 'Loja' },
          acao: 'LOJA_PAUSADA_AUTO',
          descricao:
            'Loja pausada automaticamente (pedido não atendido no tempo limite)',
          isAutomatic: true,
        });
      } else if (pausaMotivo && /inatividade/i.test(pausaMotivo)) {
        void appendLojaHistorico({
          lojaId: loja.id,
          actor: { tipo: 'LOJA', nome: 'Loja' },
          acao: 'LOJA_PAUSADA_AUTO',
          descricao: 'Loja pausada automaticamente (inatividade)',
          isAutomatic: true,
        });
      } else {
        void appendLojaHistorico({
          lojaId: loja.id,
          actor: actorIdentity,
          acao: 'LOJA_FECHADA',
          descricao: 'pausou a loja',
        });
      }
    },
    [loja, onToggleLoja, clearStoredInactivityDeadline, postLojaInactivityToSw, actorIdentity, canPausarLoja, onNotify]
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
    if (!canOpenOrResumeStoreAction) {
      onNotify?.(
        'err',
        isStorePausedManually
          ? 'Você não tem permissão para pausar ou despausar a loja.'
          : 'Você não tem permissão para abrir ou fechar a loja.'
      );
      return;
    }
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
  }, [loja, notifPerm, canOpenOrResumeStoreAction, isStorePausedManually, onNotify]);

  const handleConfirmOpenOutOfHours = useCallback(async () => {
    if (!loja) return;
    if (!canOpenOrResumeStoreAction) {
      setOutOfHoursConfirmModal(false);
      onNotify?.(
        'err',
        isStorePausedManually
          ? 'Você não tem permissão para pausar ou despausar a loja.'
          : 'Você não tem permissão para abrir ou fechar a loja.'
      );
      return;
    }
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
    const wasOpen = Boolean(loja.ativa);
    const toggleRes = await onToggleLoja(
      loja.id,
      true,
      undefined,
      {
        abertaForaDoHorario: true,
        inatividadeMinutos: durationMin,
        inatividadeAteMs: nextDeadline,
      }
    );
    if (!wasOpen && toggleRes !== false) {
      void appendLojaHistorico({
        lojaId: loja.id,
        actor: actorIdentity,
        acao: 'LOJA_ABERTA',
        descricao: 'abriu a loja',
      });
    }
  }, [
    loja,
    canOpenOrResumeStoreAction,
    isStorePausedManually,
    onNotify,
    onToggleLoja,
    writeStoredInactivityDeadline,
    actorIdentity,
  ]);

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
      const wasOpen = Boolean(loja.ativa);
      const toggleRes = await onToggleLoja(loja.id, true, chosen, {
        abertaForaDoHorario: false,
        inatividadeMinutos: durationMin,
        inatividadeAteMs: nextDeadline,
      });
      if (!wasOpen && toggleRes !== false) {
        void appendLojaHistorico({
          lojaId: loja.id,
          actor: actorIdentity,
          acao: 'LOJA_ABERTA',
          descricao: 'abriu a loja',
        });
      }
    } else {
      await onToggleLoja(loja.id, true, chosen, {
        abertaForaDoHorario: Boolean(loja.abertaForaDoHorario),
      });
    }
  };

  const performSaveHorariosSemana = async () => {
    if (!loja || !onUpdateLojaConfig || horariosSaving) return;
    if (!canAbrirFecharLoja) {
      onNotify?.('err', 'Você não tem permissão para alterar o horário da loja.');
      return;
    }
    setHorariosSaving(true);
    try {
      const prevHorarios = loja.horariosSemana || {};
      const dayLabels: Record<string, string> = {
        seg: 'segunda',
        ter: 'terça',
        qua: 'quarta',
        qui: 'quinta',
        sex: 'sexta',
        sab: 'sábado',
        dom: 'domingo',
      };
      const changedDays: string[] = [];
      for (const k of Object.keys(dayLabels)) {
        const before = JSON.stringify((prevHorarios as Record<string, unknown>)[k] ?? null);
        const after = JSON.stringify((horariosDraft as Record<string, unknown>)[k] ?? null);
        if (before !== after) changedDays.push(dayLabels[k]);
      }
      await onUpdateLojaConfig(loja.id, {
        horariosSemana: horariosDraft,
      });
      void appendLojaHistorico({
        lojaId: loja.id,
        actor: actorIdentity,
        acao: 'HORARIO_SALVO',
        descricao:
          changedDays.length > 0
            ? `alterou o horário de ${changedDays.join(', ')}`
            : 'salvou o horário da loja',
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

  const handleSaveHorariosSemana = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loja || !onUpdateLojaConfig || horariosSaving) return;
    if (!canAbrirFecharLoja) {
      onNotify?.('err', 'Você não tem permissão para alterar o horário da loja.');
      return;
    }
    await openActionPinGate('Salvar Horário da Loja', () => {
      void performSaveHorariosSemana();
    });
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
  const [dismissedNewOrderAlertIds, setDismissedNewOrderAlertIds] = useState<
    number[]
  >([]);
  const [highlightedPedidoId, setHighlightedPedidoId] = useState<number | null>(
    null
  );
  const highlightTimerRef = useRef<number | null>(null);
  const [deleteConfirmPedido, setDeleteConfirmPedido] = useState<Pedido | null>(null);
  const [deletingPedidoId, setDeletingPedidoId] = useState<number | null>(null);
  const [dispatchNowMs, setDispatchNowMs] = useState<number>(() => Date.now());
  const expiredCallCooldownRef = useRef<Map<number, number>>(new Map());
  const lastStaleSyncRef = useRef<number>(0);
  const prevLojaOrdersRef = useRef<
    Map<number, { status: PedidoStatus; entregadorId: number | null }>
  >(new Map());
  const initializedOrdersWatchRef = useRef(false);

  useEffect(() => {
    setDismissedNewOrderAlertIds([]);
    setHighlightedPedidoId(null);
  }, [loja?.id]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const alertNewPedidos = useMemo(() => {
    const dismissedSet = new Set(dismissedNewOrderAlertIds);
    return pedidosNovos
      .filter((p) => !dismissedSet.has(p.id))
      .slice()
      .sort((a, b) => Number(b.id) - Number(a.id));
  }, [pedidosNovos, dismissedNewOrderAlertIds]);

  const handleDismissNewOrderAlert = useCallback(() => {
    if (alertNewPedidos.length === 0) return;
    setDismissedNewOrderAlertIds((prev) => {
      const next = new Set(prev);
      for (const p of alertNewPedidos) {
        next.add(p.id);
      }
      return Array.from(next);
    });
  }, [alertNewPedidos]);

  const handleOpenNewOrderFromAlert = useCallback(() => {
    if (alertNewPedidos.length === 0) return;
    const targetPedidoId = alertNewPedidos[0].id;
    setDismissedNewOrderAlertIds((prev) => {
      const next = new Set(prev);
      for (const p of alertNewPedidos) {
        next.add(p.id);
      }
      return Array.from(next);
    });
    setPedidosViewTab('ativos');
    navigateToSection('pedidos');
    setHighlightedPedidoId(targetPedidoId);
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    const scrollToOrder = () => {
      const el = document.getElementById(`loja-novo-pedido-${targetPedidoId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };
    window.setTimeout(scrollToOrder, 120);
    window.setTimeout(scrollToOrder, 380);
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedPedidoId((cur) => (cur === targetPedidoId ? null : cur));
    }, 4500);
  }, [alertNewPedidos, navigateToSection]);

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
    if (!canGerenciarPedidos) {
      onNotify?.('err', 'Você não tem permissão para gerenciar pedidos.');
      return;
    }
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
          p.status !== 'REEMBOLSADO' &&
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
          p.status !== 'REEMBOLSADO' &&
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
          found.status === 'CANCELADO' ||
          found.status === 'REEMBOLSADO'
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
          p.status === 'REEMBOLSADO' ||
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
    if (!canGerenciarPedidos) {
      onNotify?.('err', 'Você não tem permissão para gerenciar pedidos.');
      return;
    }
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
  const configIsFarmacia = isFarmaciaCategory(configCategoria);
  const isDeliveryMenuEnabled = isDeliveryCategory(
    configCategoria || loja?.categoria
  );
  const activeCommissionPct = platformRules.taxaLojaAppPct;

  // Repasse unificado em tempo real da loja ativa (mesma fonte do Fechamento Mensal e do Caixa ADM)
  const [storeRepassesMap, setStoreRepassesMap] = useState<RepasseMensalMap>({});
  const [directStoreFinanceiroPedidos, setDirectStoreFinanceiroPedidos] = useState<Pedido[]>([]);
  const activeLojaNumericId = loja ? Number(loja.id) : 0;

  useEffect(() => {
    if (
      isLojaColaborador ||
      !Number.isInteger(activeLojaNumericId) ||
      activeLojaNumericId <= 0
    ) {
      setStoreRepassesMap({});
      setDirectStoreFinanceiroPedidos([]);
      return;
    }
    let cancelled = false;
    fetchStoreFinanceiroPedidos(activeLojaNumericId)
      .then((rows) => {
        if (!cancelled) setDirectStoreFinanceiroPedidos(rows);
      })
      .catch(() => {
        // Mantém pedidos já carregados em memória se oscilar a conexão
      });
    const unsubscribe = subscribeStoreRepasses(
      activeLojaNumericId,
      (liveRepasses) => {
        if (!cancelled) setStoreRepassesMap(liveRepasses);
      },
      () => {
        // Ignora erro transitório sem limpar o estado já exibido
      }
    );
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [activeLojaNumericId, isLojaColaborador, lojaPedidos.length]);

  const lojaRepasseSummary = useMemo(() => {
    if (!Number.isInteger(activeLojaNumericId) || activeLojaNumericId <= 0) {
      return null;
    }
    const byId = new Map<string, Pedido>();
    for (const p of lojaPedidos) {
      if (Number(p.lojaId) === activeLojaNumericId) {
        byId.set(String(p.id), p);
      }
    }
    for (const p of directStoreFinanceiroPedidos) {
      if (Number(p.lojaId) === activeLojaNumericId) {
        byId.set(String(p.id), p);
      }
    }
    return computeStoreUnifiedRepasseSummary({
      lojaId: activeLojaNumericId,
      pedidos: Array.from(byId.values()),
      repassesMap: storeRepassesMap,
      taxaPct: activeCommissionPct,
    });
  }, [activeLojaNumericId, lojaPedidos, directStoreFinanceiroPedidos, storeRepassesMap, activeCommissionPct]);

  const lojaPendingRepasseCents = lojaRepasseSummary?.pendingCents ?? 0;
  const lojaLastPaidRepasse = lojaRepasseSummary?.lastPaid ?? null;

  const ganhosDoDia = useMemo(() => {
    if (!Number.isInteger(activeLojaNumericId) || activeLojaNumericId <= 0) {
      return { cents: 0, count: 0 };
    }
    const todayIso = getTodayIsoDateLocal();
    const byId = new Map<string, Pedido>();
    for (const p of lojaPedidos) {
      if (Number(p.lojaId) === activeLojaNumericId) {
        byId.set(String(p.id), p);
      }
    }
    for (const p of directStoreFinanceiroPedidos) {
      if (Number(p.lojaId) === activeLojaNumericId) {
        byId.set(String(p.id), p);
      }
    }
    let cents = 0;
    let count = 0;
    for (const p of byId.values()) {
      if (!isFinanceiroPaidOrder(p)) continue;
      const orderDate = getFinanceiroOrderDate(p);
      if (!orderDate) continue;
      const orderIso = `${orderDate.getFullYear()}-${String(
        orderDate.getMonth() + 1
      ).padStart(2, '0')}-${String(orderDate.getDate()).padStart(2, '0')}`;
      if (orderIso !== todayIso) continue;
      const split = computeFinanceiroOrderSplit(p, activeCommissionPct);
      cents += split.repasseCents;
      count += 1;
    }
    return { cents, count };
  }, [activeLojaNumericId, lojaPedidos, directStoreFinanceiroPedidos, activeCommissionPct]);

  const configSaveInFlightRef = useRef(false);

  const handleSaveLojaPesoConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loja || !onUpdateLojaConfig || configSaveInFlightRef.current) return;
    setConfigFeedback(null);
    const isRestricted = isSupermercadoCategory(
      configCategoria,
      weightRestrictedCats
    );
    const nextLimite = isRestricted ? maxSupermarketKg : null;

    configSaveInFlightRef.current = true;
    try {
      await onUpdateLojaConfig(loja.id, {
        categoria: configCategoria.trim() || loja.categoria,
        categoriaOutro: '',
        usaEntregadorProprio: false,
        limitePesoKg: nextLimite,
      });
      setConfigFeedback({
        type: 'ok',
        text: 'Configuração da loja e categoria salva com sucesso!',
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
      if (loja?.id) {
        void appendLojaHistorico({
          lojaId: loja.id,
          actor: actorIdentity,
          acao: 'PRODUTO_CRIADO',
          descricao: `adicionou o produto ${nome}`,
        });
      }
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
      setShowAddProductModal(false);
    }
  };

  const handleOpenAddCardapioModal = () => {
    setEditingItemId(null);
    setEditItemForm(null);
    setCardapioFeedback(null);
    setShowAddProductModal(true);
  };

  const handleCloseCardapioModal = () => {
    if (cardapioSaving) return;
    setShowAddProductModal(false);
    setEditingItemId(null);
    setEditItemForm(null);
    setCardapioFeedback(null);
  };

  const handleStartEditCardapioItem = (item: MenuItem) => {
    setShowAddProductModal(false);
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
    const previousItem = cardapioDraft.find((it) => it.id === editingItemId);
    const nextPreco = Math.round(preco * 100) / 100;
    const saved = await persistCardapioList(
      nextList,
      resolvedMenuCat
        ? `"${nome}" atualizado na categoria "${resolvedMenuCat}"!`
        : `"${nome}" atualizado no cardápio!`
    );
    if (saved) {
      if (loja?.id) {
        const priceChanged =
          previousItem &&
          Math.abs(Number(previousItem.preco || 0) - nextPreco) > 0.001;
        void appendLojaHistorico({
          lojaId: loja.id,
          actor: actorIdentity,
          acao: 'PRODUTO_EDITADO',
          descricao: priceChanged
            ? `editou o produto ${nome} (preço de ${formatBRL(
                Number(previousItem.preco || 0)
              )} para ${formatBRL(nextPreco)})`
            : `editou o produto ${nome}`,
        });
      }
      if (resolvedMenuCat) registerMenuCategory(resolvedMenuCat);
      setEditingItemId(null);
      setEditItemForm(null);
    }
  };

  const handleTogglePauseCardapioItem = async (item: MenuItem) => {
    if (!canPausarProdutos) {
      onNotify?.(
        'err',
        'Você não tem permissão para pausar ou despausar produtos do cardápio.'
      );
      return;
    }
    const nextPaused = !item.pausado;
    const nextList = cardapioDraft.map((it) =>
      it.id === item.id ? { ...it, pausado: nextPaused ? true : false } : it
    );
    const saved = await persistCardapioList(
      nextList,
      nextPaused
        ? `"${item.nome}" pausado e ocultado do cardápio dos clientes.`
        : `"${item.nome}" despausado e já voltou ao cardápio dos clientes!`
    );
    if (saved && loja?.id) {
      void appendLojaHistorico({
        lojaId: loja.id,
        actor: actorIdentity,
        acao: nextPaused ? 'PRODUTO_PAUSADO' : 'PRODUTO_DESPAUSADO',
        descricao: nextPaused
          ? `pausou ${item.nome}`
          : `despausou ${item.nome}`,
      });
    }
  };

  const handleDeleteCardapioItem = async (itemId: string, itemNome: string) => {
    if (editingItemId === itemId) {
      setEditingItemId(null);
      setEditItemForm(null);
    }
    const nextList = cardapioDraft.filter((it) => it.id !== itemId);
    const saved = await persistCardapioList(
      nextList,
      `"${itemNome}" removido do cardápio.`
    );
    if (saved && loja?.id) {
      void appendLojaHistorico({
        lojaId: loja.id,
        actor: actorIdentity,
        acao: 'PRODUTO_EXCLUIDO',
        descricao: `excluiu o produto ${itemNome}`,
      });
    }
  };

  const requestEditCardapioItemWithPin = async (item: MenuItem) => {
    setOpenProductMenuId(null);
    await openActionPinGate('Editar produto', () =>
      handleStartEditCardapioItem(item)
    );
  };

  const requestDeleteCardapioItemWithPin = async (item: MenuItem) => {
    setOpenProductMenuId(null);
    await openActionPinGate('Excluir produto', () =>
      setDeleteConfirmProduto({ id: item.id, nome: item.nome })
    );
  };

  const handleGenerateReturnCode = async (pedidoId: number) => {
    if (!canGerenciarPedidos) {
      onNotify?.('err', 'Você não tem permissão para gerenciar pedidos.');
      return;
    }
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
    if (!canUsarChat) {
      onNotify?.('err', 'Você não tem permissão para usar o chat do pedido.');
      return;
    }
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

    const canShowLinkScreen = shouldShowLinkStoreScreen({
      busy,
      retryingLoad,
      loadError,
      storesResolved,
      customSessionTargetId: normalizedTargetId,
      ownerLojasCount: ownerLojas?.length ?? 0,
      hasLoja: Boolean(loja),
    });
    const hasKnownLinkWaiting =
      !loadError && normalizedTargetId !== null && !canShowLinkScreen;
    const isLoadingInitial =
      !loadError && (busy || retryingLoad || !storesResolved);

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
          ) : loadError || hasKnownLinkWaiting ? (
            <div className="bg-white rounded-3xl border-2 border-amber-200 shadow-sm p-6 text-center space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
                <WifiOff className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h1 className="text-lg font-black text-neutral-900 leading-tight">
                  Não consegui carregar sua loja, tenta de novo
                </h1>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {normalizedTargetId
                    ? `Sua loja #${normalizedTargetId} continua vinculada à esta conta. Pode ser falha momentânea de internet.`
                    : 'Pode ser falha momentânea de internet. Sua loja e seus dados não foram apagados.'}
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
    taxas: {
      title: 'Financeiro',
      subtitle: `A receber ${formatBRL(lojaPendingRepasseCents / 100)} · Fechamento mensal`,
    },
    clima: {
      title: 'Clima Sincronizado',
      subtitle: 'Condição climática sincronizada na região da loja',
    },
    perfil: {
      title: 'Perfil da Loja',
      subtitle: `${loja.nome} · Dados, logo, endereço, senha, PIN e novas lojas`,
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
      className={`bg-[#FFF9F5] lg:bg-transparent ${
        pcSidebarCollapsed
          ? 'min-h-[calc(100vh-56px)] lg:min-h-screen'
          : 'min-h-[calc(100vh-56px)]'
      } lg:flex relative`}
    >
      {/* Margem vermelha larga piscando em volta de toda a tela no PC (estilo aviso de vida baixa) quando a loja estiver fechada/pausada */}
      {!loja.ativa && (
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none fixed inset-0 z-50 btm-loja-closed-vignette"
        />
      )}

      {/* Fundo escuro desfocado com a imagem da tela Início em todas as telas internas no PC */}
      <div
        aria-hidden="true"
        className="hidden lg:block fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
      >
        <img
          src={lojaWelcomeHero}
          alt=""
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 blur-[7px] saturate-[1.08] brightness-[0.82]"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/74 via-black/66 to-[#1A0C04]/78" />
      </div>

      {/* Alcinha discreta de três pontinhos verticais colada na borda esquerda no meio da altura da tela + área de hover em toda a beiradinha esquerda (PC) */}
      {pcSidebarCollapsed && (
        <div
          onMouseEnter={openPcSidebar}
          onMouseLeave={scheduleClosePcSidebar}
          className="hidden lg:block fixed top-0 left-0 bottom-0 w-5 z-40"
        >
          <button
            ref={pcReopenBtnRef}
            type="button"
            onMouseEnter={openPcSidebar}
            onFocus={openPcSidebar}
            onClick={openPcSidebar}
            aria-label="Abrir menu lateral"
            title="Passe o mouse na borda esquerda para abrir o menu"
            className="absolute top-1/2 -translate-y-1/2 left-0 w-7 h-20 bg-transparent border-0 p-0 inline-flex items-center justify-center text-white/65 hover:text-white/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] transition-colors cursor-pointer"
          >
            <svg
              width="14"
              height="38"
              viewBox="0 0 14 38"
              fill="currentColor"
              aria-hidden="true"
              className="pointer-events-none"
            >
              <circle cx="6" cy="7" r="3" />
              <circle cx="6" cy="19" r="3" />
              <circle cx="6" cy="31" r="3" />
            </svg>
          </button>
        </div>
      )}

      {/* Menu lateral flutuante de abas no PC (abre ao passar o mouse na borda esquerda e fecha ao tirar o mouse da lateral) */}
      <aside
        ref={pcSidebarRef}
        aria-label="Menu da Loja"
        onMouseEnter={openPcSidebar}
        onMouseLeave={scheduleClosePcSidebar}
        className={`hidden ${
          pcSidebarCollapsed ? 'lg:hidden' : 'lg:flex'
        } lg:flex-col lg:w-64 xl:w-[272px] lg:fixed lg:top-0 lg:left-0 lg:bottom-0 lg:h-screen bg-[rgba(120,45,0,0.55)] backdrop-blur-[16px] border-r border-[rgba(255,255,255,0.15)] text-white shadow-2xl shadow-black/35 z-40`}
      >
        <div className="px-3 py-3.5 border-b border-[rgba(255,255,255,0.15)] flex items-center gap-1.5">
          {isLojaColaborador ? (
            <div className="flex-1 min-w-0 flex items-center gap-2.5 p-1.5 -m-0.5 rounded-xl text-left">
              <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/30 p-0.5 flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
                {isSafeImageSrc(loja.imagemUrl) ? (
                  <img
                    src={loja.imagemUrl}
                    alt={loja.nome}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <img
                    src={BTMFOOD_ICON_LOJA_URL}
                    alt="BTM Para seus Negócios"
                    className="w-full h-full object-contain drop-shadow-sm"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold text-white truncate leading-tight">
                  {loja.nome}
                </p>
                <p className="text-[11px] font-medium text-white/75 truncate mt-0.5">
                  {colaboradorNome || colaboradorUsername || 'Colaborador'} ·{' '}
                  {loja.ativa ? 'Online' : 'Pausada'}
                </p>
              </div>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => void requestProtectedSection('perfil')}
                title="Abrir Perfil da Loja"
                aria-label={`Abrir Perfil da Loja ${loja.nome}`}
                className="flex-1 min-w-0 flex items-center gap-2.5 p-1.5 -m-0.5 rounded-xl hover:bg-white/10 active:bg-white/15 transition-colors text-left cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/30 p-0.5 flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
                  {isSafeImageSrc(loja.imagemUrl) ? (
                    <img
                      src={loja.imagemUrl}
                      alt={loja.nome}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <img
                      src={BTMFOOD_ICON_LOJA_URL}
                      alt="BTM Para seus Negócios"
                      className="w-full h-full object-contain drop-shadow-sm"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-extrabold text-white truncate leading-tight">
                    {loja.nome}
                  </p>
                  <p className="text-[11px] font-medium text-white/70 truncate mt-0.5">
                    {loja.cidade?.trim() || 'Menu da Loja'} ·{' '}
                    {loja.ativa ? 'Online' : 'Pausada'}
                  </p>
                </div>
              </button>

              {(() => {
                const hasMultipleStores = myOwnerLojas.length > 1;
                const currentIdx = myOwnerLojas.findIndex((l) => l.id === loja.id);
                const switchByOffset = (offset: number) => {
                  if (!hasMultipleStores) return;
                  const safeIdx = currentIdx >= 0 ? currentIdx : 0;
                  const nextIdx =
                    (safeIdx + offset + myOwnerLojas.length) % myOwnerLojas.length;
                  const target = myOwnerLojas[nextIdx];
                  if (target && target.id !== loja.id) {
                    void requestSwitchLojaWithPin(target);
                  }
                };
                return (
                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      disabled={!hasMultipleStores}
                      onClick={(e) => {
                        e.stopPropagation();
                        switchByOffset(-1);
                      }}
                      aria-label="Loja anterior"
                      title={
                        hasMultipleStores
                          ? 'Trocar para loja anterior'
                          : 'Você só tem 1 loja cadastrada'
                      }
                      className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={!hasMultipleStores}
                      onClick={(e) => {
                        e.stopPropagation();
                        switchByOffset(1);
                      }}
                      aria-label="Próxima loja"
                      title={
                        hasMultipleStores
                          ? 'Trocar para próxima loja'
                          : 'Você só tem 1 loja cadastrada'
                      }
                      className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                );
              })()}
            </>
          )}
        </div>

        <nav
          className="flex-1 overflow-y-auto flex flex-col gap-1 p-3"
          aria-label="Navegação da Loja"
        >
          {(
            [
              {
                key: 'home',
                label: 'Início',
                icon: <Home className="w-4 h-4 shrink-0" />,
                locked: false,
                active: activeSection === 'home',
                onClick: () => navigateToSection('home'),
              },
              {
                key: 'pedidos',
                label: 'Pedidos',
                icon: <ShoppingBag className="w-4 h-4 shrink-0" />,
                locked: false,
                badge: totalPedidosAtivos > 0 ? totalPedidosAtivos : null,
                active: activeSection === 'pedidos',
                onClick: () => {
                  setPedidosViewTab('ativos');
                  navigateToSection('pedidos');
                },
              },
              {
                key: 'cardapio',
                label: 'Cardápio',
                icon: <UtensilsCrossed className="w-4 h-4 shrink-0" />,
                locked: false,
                active: activeSection === 'cardapio',
                onClick: () => navigateToSection('cardapio'),
              },
              {
                key: 'taxas',
                label: 'Financeiro',
                icon: <Wallet className="w-4 h-4 shrink-0" />,
                locked: true,
                active: activeSection === 'taxas',
                onClick: () => void requestProtectedSection('taxas'),
              },
              {
                key: 'clima',
                label: 'Clima',
                icon: realWeather
                  ? renderRealWeatherIcon(realWeather.current.icon, 'w-4 h-4 shrink-0')
                  : <Sun className="w-4 h-4 shrink-0" />,
                locked: false,
                active: activeSection === 'clima',
                onClick: () => navigateToSection('clima'),
              },
              {
                key: 'horario',
                label: 'Horário',
                icon: <Clock className="w-4 h-4 shrink-0" />,
                locked: false,
                active: activeSection === 'horario',
                onClick: () => navigateToSection('horario'),
              },
              {
                key: 'feedback',
                label: 'Feedback',
                icon: <MessageSquare className="w-4 h-4 shrink-0" />,
                locked: false,
                active: false,
                onClick: () => onOpenFeedback?.(),
              },
              {
                key: 'suporte',
                label: 'Suporte',
                icon: <MessageCircle className="w-4 h-4 shrink-0" />,
                locked: false,
                active: false,
                onClick: () => onOpenSupport(loja.nome),
              },
            ].filter((item) => !isLojaColaborador || item.key !== 'taxas')
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={item.onClick}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-extrabold text-left transition-colors duration-200 whitespace-nowrap cursor-pointer border ${
                item.active
                  ? 'bg-[rgba(255,255,255,0.18)] border-[rgba(255,255,255,0.3)] text-white shadow-xs'
                  : 'border-transparent text-white hover:bg-[rgba(255,255,255,0.10)] hover:text-white'
              }`}
            >
              {item.icon}
              <span className="truncate flex-1">{item.label}</span>
              {'badge' in item && item.badge !== undefined && item.badge !== null && (
                <span className="px-1.5 py-0.5 rounded-full bg-white text-[#CC4100] text-[10px] font-black leading-none shadow-xs font-mono-num tabular-nums shrink-0">
                  {item.badge}
                </span>
              )}
              {item.locked && (
                <Lock className="w-3.5 h-3.5 text-white/75 shrink-0" />
              )}
            </button>
          ))}
        </nav>
      </aside>

      {/* Área de conteúdo ao lado das abas */}
      <div
        className={`relative z-10 flex-1 min-w-0 w-full ${
          activeSection === 'home'
            ? ''
            : activeSection === 'pedidos' && pedidosViewTab === 'ativos'
            ? 'btm-loja-home-no-orange-bar pb-8 lg:pb-0 lg:h-screen lg:flex lg:flex-col lg:overflow-hidden'
            : activeSection === 'pedidos'
            ? 'pb-8 lg:min-h-screen lg:flex lg:flex-col'
            : 'pb-8'
        }`}
      >
      {storeMaintenance.inMaintenance && hasActiveStoreOrders && (
        <div className="w-full bg-amber-50/95 backdrop-blur-xs border-b border-amber-300 px-3.5 py-2.5">
          <div className="max-w-5xl lg:max-w-6xl mx-auto flex items-start gap-2.5 text-amber-950">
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
        <div
          className="btm-loja-home-no-orange-bar relative min-h-[calc(100vh-56px)] lg:min-h-screen overflow-hidden bg-gradient-to-b from-[#FFE6D1] via-[#FFF4EA] to-[#FFEDE0] lg:bg-none lg:bg-[#23140B]"
        >
          {/* Imagem representativa de fundo no celular (delivery / lanche / moto) */}
          <div
            aria-hidden="true"
            className="lg:hidden pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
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

          {/* Imagem de restaurante de ponta a ponta como fundo da tela inicial no PC */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none select-none absolute inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#3A1E0C] via-[#6B3310] to-[#B44D00]"
          >
            <img
              src={lojaWelcomeHero}
              alt=""
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[55%_55%] saturate-[1.15] contrast-[1.04] brightness-[1.03]"
            />
            {/* Degradê escuro suave vindo da esquerda para destacar o título sem apagar a foto */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/78 via-black/42 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/16 to-black/58" />
          </div>

          <div className="relative z-10 pb-8 lg:min-h-screen lg:flex lg:flex-col lg:justify-between lg:pt-6 lg:pb-6 lg:pl-14 lg:pr-8 xl:pr-10">
            {/* Cabeçalho Principal Laranja Profissional (visível apenas no celular; no PC o nome já está na lateral e o saldo fica em Financeiro) */}
            <div className="lg:hidden bg-gradient-to-br from-[#FF6A00]/96 via-[#F25600]/96 to-[#CC3E00]/96 backdrop-blur-xs text-white pt-3 pb-5 sm:pb-6 px-3.5 sm:px-6 rounded-b-[28px] shadow-xl shadow-black/15 border-b border-white/15">
              <div className="max-w-5xl lg:max-w-none mx-auto space-y-3.5 lg:space-y-0 lg:flex lg:items-center lg:justify-between lg:gap-6">
                <div className="space-y-3.5 lg:space-y-1.5 min-w-0">
                  {/* Faixa informativa da cidade atual (sem botão, não clicável) */}
                  <div className="flex items-center gap-2 bg-black/25 border border-white/20 rounded-2xl lg:rounded-xl px-3 py-2 lg:py-1 lg:inline-flex">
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
                      <div className="w-13 h-13 sm:w-14 sm:h-14 lg:w-12 lg:h-12 rounded-2xl bg-white/15 border border-white/30 p-1.5 flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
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
                        <h1 className="text-lg sm:text-2xl lg:text-xl font-extrabold text-white truncate leading-tight">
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
                </div>

                {/* Resumo Rápido de Saldos e Fila (Cartão Premium A receber + Ativos agora) */}
                <div className="grid grid-cols-12 gap-2.5 sm:gap-3 pt-3 border-t border-white/20 lg:pt-0 lg:border-t-0 lg:shrink-0 lg:w-[295px] xl:w-[315px]">
                  {/* Card "A receber" em visual de cartão premium laranja (abre Financeiro da loja — oculto para colaboradores) */}
                  {!isLojaColaborador && (
                  <button
                    type="button"
                    onClick={() => void requestProtectedSection('taxas')}
                    className="col-span-7 lg:col-span-12 relative overflow-hidden text-left rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 lg:px-4 lg:py-3 bg-gradient-to-br from-[#FF8F26] via-[#FF5E00] to-[#B83200] border-2 border-white/80 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.45)] ring-1 ring-black/15 min-w-0 flex flex-col justify-between h-full cursor-pointer hover:brightness-105 active:scale-[0.98] transition-all"
                  >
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
                      <div className="w-8 h-8 lg:w-7 lg:h-7 rounded-xl bg-black/85 border border-white/30 text-[#FF8533] flex items-center justify-center shadow-sm shrink-0">
                        <Wallet className="w-4 h-4 lg:w-3.5 lg:h-3.5" />
                      </div>
                    </div>

                    <div className="relative z-10 mt-2 lg:mt-1.5">
                      <p className="text-lg sm:text-2xl lg:text-xl font-black text-white font-mono-num tabular-nums tracking-tight drop-shadow-xs truncate leading-tight">
                        {formatBRL(lojaPendingRepasseCents / 100)}
                      </p>
                      {lojaLastPaidRepasse && (
                        <p className="mt-1 inline-flex items-center gap-1 rounded-md bg-black/40 border border-white/25 px-2 py-0.5 text-[10px] font-extrabold text-emerald-100 font-mono-num max-w-full truncate">
                          Último pago: {formatBRL(lojaLastPaidRepasse.valorCents / 100)} · {formatIsoDateBR(lojaLastPaidRepasse.dataPix)}
                        </p>
                      )}
                      <div className="mt-2 lg:mt-1.5 flex items-center justify-between gap-2">
                        <div
                          aria-hidden="true"
                          className="h-1 w-10 rounded-full bg-white/85"
                        />
                        <span className="text-[10px] sm:text-[11px] font-extrabold text-white/95 whitespace-nowrap">
                          Ver Financeiro ›
                        </span>
                      </div>
                    </div>
                  </button>
                  )}

                  <button
                    type="button"
                    onClick={() => navigateToSection('pedidos')}
                    className="lg:hidden col-span-5 text-left bg-black/75 hover:bg-black/85 backdrop-blur-xs border border-white/25 rounded-2xl px-3.5 py-3.5 sm:px-4 sm:py-4 text-white shadow-lg shadow-black/25 transition-colors min-w-0 flex flex-col justify-between h-full cursor-pointer"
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

            {/* Conteúdo Central da Tela Inicial — Limpo, Laranja e Compatível com Celular e PC */}
            <div className="max-w-5xl lg:max-w-none mx-auto px-3.5 sm:px-6 lg:px-0 pt-4 sm:pt-5 lg:pt-0 space-y-4 lg:space-y-0 lg:flex-1 lg:flex lg:flex-col lg:justify-between lg:gap-8 w-full overflow-x-clip">
              {/* Versão PC: Status direto sobre a imagem quando aberta | Alerta elegante "Loja Fechada" sobre a imagem quando pausada */}
              {loja.ativa ? (
                <div className="hidden lg:block space-y-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] relative z-30">
                  <div
                    data-inactivity-control="true"
                    className="flex items-center justify-between gap-4 min-w-0"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600/80 backdrop-blur-md border border-white/25 px-2.5 py-1 text-xs font-extrabold tracking-tight text-white shadow-md shadow-black/20 whitespace-nowrap shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                        Loja Aberta
                      </span>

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
                            ? 'Retomar contador'
                            : 'Pausar contador'
                        }
                        className="h-7 px-2.5 rounded-lg bg-black/32 hover:bg-black/48 border border-white/28 backdrop-blur-md text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {inactivityTimerPaused ? (
                          <>
                            <PlayCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>Play</span>
                          </>
                        ) : (
                          <>
                            <PauseCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>Pause</span>
                          </>
                        )}
                      </button>

                      <div className="inline-flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleAdjustInactivityMinutes(-1)}
                          disabled={
                            inactivityDurationMin <= LOJA_INACTIVITY_MIN_MINUTES
                          }
                          aria-label="Diminuir tempo de inatividade em 1 minuto"
                          title="Diminuir 1 minuto"
                          className="w-7 h-7 rounded-lg bg-black/32 hover:bg-black/48 border border-white/28 backdrop-blur-md disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5 stroke-[2.75]" />
                        </button>

                        <div
                          role="progressbar"
                          aria-label="Tempo restante para fechamento por inatividade"
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuenow={Math.round(
                            Math.max(
                              0,
                              Math.min(
                                100,
                                (inactivityRemainingMs /
                                  Math.max(60_000, inactivityDurationMin * 60_000)) *
                                  100
                              )
                            )
                          )}
                          className="w-48 xl:w-80 2xl:w-96 h-1.5 rounded-full bg-white/30 backdrop-blur-md overflow-hidden shadow-inner"
                        >
                          <div
                            className={`h-full w-full rounded-full bg-gradient-to-r from-[#FF9933] to-[#FF5E00] origin-left transition-transform duration-300 ease-linear ${
                              inactivityTimerPaused ? 'opacity-55' : ''
                            }`}
                            style={{
                              transform: `scaleX(${Math.max(
                                0,
                                Math.min(
                                  1,
                                  inactivityRemainingMs /
                                    Math.max(
                                      60_000,
                                      inactivityDurationMin * 60_000
                                    )
                                )
                              )})`,
                            }}
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAdjustInactivityMinutes(1)}
                          disabled={
                            inactivityDurationMin >= LOJA_INACTIVITY_MAX_MINUTES
                          }
                          aria-label="Aumentar tempo de inatividade em 1 minuto"
                          title="Aumentar 1 minuto"
                          className="w-7 h-7 rounded-lg bg-black/32 hover:bg-black/48 border border-white/28 backdrop-blur-md disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[2.75]" />
                        </button>
                      </div>

                      {loja.abertaForaDoHorario && (
                        <span className="text-[11px] font-semibold text-white/90 whitespace-nowrap">
                          · Fora do horário normal
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {canVerNotificacoes && (
                        <GfoodBellAndMenu
                          portal="LOJA"
                          targetId={loja.id}
                          notificacoes={data.notificacoes ?? []}
                          cupons={data.cupons ?? []}
                          hideMenu
                          blinkWhenUnread
                          bellButtonClassName="bg-[rgba(15,15,15,0.55)] hover:bg-[rgba(30,30,30,0.68)] backdrop-blur-[14px] border border-[rgba(255,255,255,0.18)] text-white shadow-lg shadow-black/25"
                          onMarkNotificationsRead={
                            onMarkNotificationsRead ?? (async () => {})
                          }
                          onDeleteNotification={onDeleteNotification}
                          onDeleteAllNotifications={onDeleteAllNotifications}
                          onSelectMenuAction={() => {}}
                        />
                      )}

                      {canPauseStoreAction && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void handlePauseLoja()}
                          className="shrink-0 h-10 px-5 rounded-xl text-sm font-black tracking-wide inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer whitespace-nowrap shadow-lg shadow-black/25 bg-[rgba(15,15,15,0.55)] hover:bg-[rgba(30,30,30,0.68)] backdrop-blur-[14px] text-white border border-[rgba(255,255,255,0.18)]"
                        >
                          <PauseCircle className="w-4 h-4 text-[#FF7A00] shrink-0" />
                          <span>PAUSAR LOJA</span>
                        </button>
                      )}

                      {onSignOut && (
                        <div className="relative group shrink-0">
                          <button
                            type="button"
                            onClick={() => setConfirmSignOutOpen(true)}
                            aria-label="Sair"
                            title="Sair"
                            className="w-10 h-10 rounded-xl bg-black/32 hover:bg-black/48 backdrop-blur-md border border-white/28 text-white shadow-lg shadow-black/20 inline-flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <LogOut className="w-4 h-4 shrink-0" />
                          </button>
                          <span
                            role="tooltip"
                            className="pointer-events-none absolute top-full right-0 mt-1.5 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold whitespace-nowrap opacity-0 translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 shadow-lg z-40"
                          >
                            Sair
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="inline-flex flex-wrap items-center gap-2.5 px-3 py-1.5 rounded-xl bg-black/32 backdrop-blur-md border border-white/20 text-xs text-white/95">
                    <button
                      type="button"
                      onClick={() => void requestProtectedSection('horario')}
                      className="inline-flex items-center gap-1.5 font-semibold text-white/95 hover:text-white transition-colors cursor-pointer whitespace-nowrap min-w-0"
                    >
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{lojaTodayScheduleLabel}</span>
                    </button>

                    <span aria-hidden="true" className="text-white/50">
                      ·
                    </span>

                    <span className="leading-snug font-medium">
                      {inactivityTimerPaused ? (
                        <>
                          Fechamento por inatividade <strong className="font-bold text-white">pausado</strong> ({formatLojaCountdownMMSS(inactivityRemainingMs)})
                        </>
                      ) : (
                        <>
                          Fechamento por inatividade em{' '}
                          <strong className="font-mono-num tabular-nums font-bold text-white">
                            {formatLojaCountdownMMSS(inactivityRemainingMs)}
                          </strong>{' '}
                          (limite: {inactivityDurationMin} min)
                        </>
                      )}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="hidden lg:flex items-center justify-between gap-6 rounded-2xl px-6 py-4 bg-white/78 backdrop-blur-xl border border-red-200/80 shadow-xl shadow-black/20 relative z-30">
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <div className="w-11 h-11 rounded-2xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center shrink-0">
                      <PauseCircle className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-base font-extrabold text-neutral-900 tracking-tight leading-tight whitespace-nowrap">
                          Loja Fechada
                        </span>
                        <span aria-hidden="true" className="text-neutral-300 text-xs">
                          ·
                        </span>
                        <button
                          type="button"
                          onClick={() => void requestProtectedSection('horario')}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-[#E55F00] transition-colors cursor-pointer whitespace-nowrap min-w-0"
                        >
                          <Clock className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{lojaTodayScheduleLabel}</span>
                        </button>
                      </div>
                      <p className="text-sm text-neutral-700 leading-snug truncate">
                        Os clientes não estão vendo sua loja no momento.
                        {activePauseReason ? (
                          <span className="text-neutral-500 text-xs ml-1.5">
                            · {activePauseReason}
                          </span>
                        ) : null}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {canVerNotificacoes && (
                      <GfoodBellAndMenu
                        portal="LOJA"
                        targetId={loja.id}
                        notificacoes={data.notificacoes ?? []}
                        cupons={data.cupons ?? []}
                        hideMenu
                        blinkWhenUnread
                        bellButtonClassName="bg-[#FFF3EA] hover:bg-[#FFE4D1] border border-[#FFD6BA] text-[#E55F00] shadow-xs"
                        onMarkNotificationsRead={
                          onMarkNotificationsRead ?? (async () => {})
                        }
                        onDeleteNotification={onDeleteNotification}
                        onDeleteAllNotifications={onDeleteAllNotifications}
                        onSelectMenuAction={() => {}}
                      />
                    )}

                    {canOpenOrResumeStoreAction && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={handleRequestOpenLoja}
                        className="shrink-0 h-11 px-6 rounded-xl text-sm font-black tracking-wide inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer whitespace-nowrap bg-gradient-to-r from-[#FF6A00] via-[#FF5E00] to-[#E64D00] hover:from-[#F25C00] hover:to-[#D94500] text-white shadow-lg shadow-[#FF6A00]/30"
                      >
                        <PlayCircle className="w-4 h-4 text-white shrink-0" />
                        <span>ABRIR LOJA</span>
                      </button>
                    )}

                    {onSignOut && (
                      <div className="relative group shrink-0">
                        <button
                          type="button"
                          onClick={() => setConfirmSignOutOpen(true)}
                          aria-label="Sair"
                          title="Sair"
                          className="w-11 h-11 rounded-xl bg-[#FFF3EA] hover:bg-[#FFE4D1] border border-[#FFD6BA] text-[#E55F00] shadow-xs inline-flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <LogOut className="w-4 h-4 shrink-0" />
                        </button>
                        <span
                          role="tooltip"
                          className="pointer-events-none absolute top-full right-0 mt-1.5 px-2.5 py-1 rounded-lg bg-neutral-900/90 text-white text-[11px] font-bold whitespace-nowrap opacity-0 translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 shadow-lg z-40"
                        >
                          Sair
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Controle Principal no Celular: PAUSAR LOJA / ABRIR LOJA + Cronômetro de Inatividade (15 min) */}
              <div
                className={`lg:hidden rounded-3xl p-4 sm:p-5 bg-white/95 backdrop-blur-xs shadow-lg space-y-3.5 transition-colors ${
                  loja.ativa
                    ? 'border-2 border-[#FF6A00]/45 shadow-black/10'
                    : 'border-2 border-red-500 shadow-red-500/15'
                }`}
              >
              <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between lg:gap-5">
                <div className="min-w-0 flex-1 space-y-3.5 lg:space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between lg:justify-start gap-2 lg:gap-3">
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
                </div>

                {(loja.ativa ? canPauseStoreAction : canOpenOrResumeStoreAction) && (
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
                    className={`w-full lg:w-auto lg:min-w-[215px] lg:shrink-0 min-h-[58px] lg:min-h-[52px] py-3.5 lg:py-3 px-5 lg:px-7 rounded-2xl text-base sm:text-lg lg:text-base font-black tracking-wide flex items-center justify-center gap-2.5 transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer ${
                      loja.ativa
                        ? 'bg-white hover:bg-red-50/60 border-2 border-red-500 text-red-600 shadow-xs'
                        : 'bg-gradient-to-r from-[#FF6A00] via-[#FF5E00] to-[#E64D00] hover:from-[#F25C00] hover:to-[#D94500] text-white shadow-lg shadow-[#FF6A00]/30'
                    }`}
                  >
                    {loja.ativa ? (
                      <>
                        <PauseCircle className="w-6 h-6 lg:w-5 lg:h-5 text-red-600 shrink-0" />
                        <span>PAUSAR LOJA</span>
                      </>
                    ) : (
                      <>
                        <PlayCircle className="w-6 h-6 lg:w-5 lg:h-5 text-white shrink-0" />
                        <span>ABRIR LOJA</span>
                      </>
                    )}
                  </button>
                )}
              </div>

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



            <div className="lg:hidden space-y-4">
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
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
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

              {/* 2. Cardápio (ENTRADA SEM PIN; PIN só ao editar/excluir produto) */}
              <button
                type="button"
                onClick={() => navigateToSection('cardapio')}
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
                  <div className="w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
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

              {/* 3. Clima Sincronizado (DESTRAVADO — SEM PIN) */}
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

              {/* 5. Horário da Loja (ENTRADA SEM PIN; PIN só ao salvar) */}
              <button
                type="button"
                onClick={() => navigateToSection('horario')}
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
                  <div className="w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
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

              {/* 6. Minhas Lojas (MESMO TAMANHO/FORMATO/BORDA/SOMBRA, NO GRID 2 COLUNAS, COM PIN — oculto para colaboradores) */}
              {!isLojaColaborador && (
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
              )}
            </div>
            </div>

            {/* Versão PC: Boas-vindas diretamente sobre a imagem e Dicas rápidas em cartões brancos translúcidos */}
            <div className="hidden lg:flex lg:flex-col lg:flex-1 lg:justify-between lg:gap-10">
              <section
                aria-label="Boas-vindas à sua loja"
                className="flex-1 flex flex-col justify-center py-6 max-w-[740px] drop-shadow-[0_4px_18px_rgba(0,0,0,0.55)]"
              >
                <h2 className="text-4xl xl:text-[50px] font-black text-white tracking-[-0.02em] leading-[1.08] [text-wrap:balance]">
                  Bom trabalho hoje,{' '}
                  {isLojaColaborador
                    ? colaboradorNome?.trim() ||
                      colaboradorUsername?.trim() ||
                      loja.nome
                    : loja.nome}
                </h2>
                <p className="text-sm xl:text-[15px] font-medium text-white/70 leading-relaxed tracking-wide mt-4 max-w-[540px]">
                  Acompanhe seus pedidos, atualize o cardápio e gerencie sua loja pelo menu à esquerda.
                </p>
              </section>

              <LojaQuickTipsSection variant="glass" />
            </div>
          </div>
          </div>
        </div>
      ) : (
        <>
          {/* Barra Superior de Página Interna */}
          <div
            className="sticky top-0 lg:top-0 z-30 backdrop-blur-md border-b shadow-2xs shrink-0 bg-white/95 border-[#FFD6BA] lg:bg-[rgba(15,15,15,0.58)] lg:backdrop-blur-[14px] lg:border-[rgba(255,255,255,0.14)] lg:shadow-none"
          >
            <div className="max-w-5xl mx-auto px-3 sm:px-6 h-16 lg:h-14 flex items-center justify-between gap-3 lg:max-w-none lg:pl-14 lg:pr-6">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`min-w-0 ${
                    activeSection === 'cardapio' ? 'lg:hidden' : ''
                  }`}
                >
                  <h1 className="text-sm sm:text-base font-extrabold truncate leading-tight text-neutral-900 lg:text-white">
                    {currentPageMeta[activeSection].title}
                  </h1>
                  <p className="text-[11px] sm:text-xs truncate leading-tight mt-0.5 text-neutral-500 lg:text-white/70">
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
                    const isPedidosTop = true;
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
                            ? 'bg-amber-50 border-amber-400 text-amber-800 lg:bg-amber-500/20 lg:border-amber-400/50 lg:text-amber-200'
                            : compactAlert
                            ? 'bg-red-50 border-red-400 text-red-700 lg:bg-red-500/20 lg:border-red-400/50 lg:text-red-200'
                            : 'bg-[#FFF8F3] border-[#FFD6BA] text-[#FF6A00] lg:bg-[rgba(15,15,15,0.45)] lg:border-[rgba(255,255,255,0.18)] lg:text-white'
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
                              : isPedidosTop
                              ? 'bg-white border-amber-400 text-amber-700 hover:bg-amber-50 lg:bg-white/10 lg:border-white/20 lg:text-[#FF7A00] lg:hover:bg-white/20'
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
                          className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 disabled:opacity-40 cursor-pointer ${
                            isPedidosTop
                              ? 'bg-white hover:bg-[#FFF0E6] border-[#FF6A00]/40 text-[#FF6A00] lg:bg-white/10 lg:hover:bg-white/20 lg:border-white/20 lg:text-white'
                              : 'bg-white hover:bg-[#FFF0E6] border-[#FF6A00]/40 text-[#FF6A00]'
                          }`}
                        >
                          <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                        </button>
                        <div className="flex flex-col items-center justify-center min-w-[52px]">
                          <span className="font-mono-num tabular-nums text-[11px] font-black leading-none flex items-center gap-1">
                            <Clock className="w-3 h-3 shrink-0" />
                            {formatLojaCountdownMMSS(inactivityRemainingMs)}
                          </span>
                          <div
                            className={`w-full h-1.5 mt-1 rounded-full overflow-hidden ${
                              isPedidosTop
                                ? 'bg-[#FFE2CC] lg:bg-white/20'
                                : 'bg-[#FFE2CC]'
                            }`}
                          >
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
                          className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 disabled:opacity-40 cursor-pointer ${
                            isPedidosTop
                              ? 'bg-white hover:bg-[#FFF0E6] border-[#FF6A00]/40 text-[#FF6A00] lg:bg-white/10 lg:hover:bg-white/20 lg:border-white/20 lg:text-white'
                              : 'bg-white hover:bg-[#FFF0E6] border-[#FF6A00]/40 text-[#FF6A00]'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                        </button>
                      </div>
                    );
                  })()}

                {(loja.ativa ? canPauseStoreAction : canOpenOrResumeStoreAction) && (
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
                    className={`lg:hidden h-10 px-3 rounded-xl text-[11px] font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      loja.ativa
                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1]'
                    }`}
                  >
                    {loja.ativa ? 'Aberta · Pausar' : 'Pausada · Abrir'}
                  </button>
                )}
              </div>
            </div>
          </div>

          <div
            className={`max-w-5xl mx-auto px-3.5 sm:px-6 w-full overflow-x-clip lg:max-w-none lg:pl-14 lg:pr-6 ${
              activeSection === 'pedidos' && pedidosViewTab === 'ativos'
                ? 'pt-5 space-y-5 lg:pt-3.5 lg:pb-4 lg:space-y-3 lg:flex-1 lg:min-h-0 lg:flex lg:flex-col lg:overflow-hidden'
                : 'pt-5 space-y-5 lg:pr-8'
            }`}
          >
            {!loja.ativa && activePauseReason && (
              <div className="lg:hidden rounded-2xl px-4 py-3.5 bg-white border-2 border-red-500 text-red-700 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-bold shadow-xs">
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
                {canOpenOrResumeStoreAction && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleRequestOpenLoja}
                    className="h-10 px-4 rounded-xl bg-gradient-to-r from-[#FF6A00] to-[#E64D00] hover:from-[#F25C00] hover:to-[#D94500] text-white text-xs font-black tracking-wide inline-flex items-center gap-1.5 shrink-0 shadow-sm shadow-[#FF6A00]/25 cursor-pointer"
                  >
                    <PlayCircle className="w-4 h-4 shrink-0" />
                    <span>ABRIR LOJA</span>
                  </button>
                )}
              </div>
            )}
            {activeSection === 'clima' ? (
              <div className="space-y-4">
                {/* 1. Previsão Real da Cidade da Loja (Open-Meteo ao vivo, atualiza a cada 30 min) */}
                <div className="bg-white border-2 border-[#FFD6BA] lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border lg:border-[rgba(255,255,255,0.18)] lg:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] rounded-3xl lg:rounded-[20px] p-5 sm:p-6 space-y-5 shadow-2xs">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF6A00] lg:text-[#FF7A00]">
                        Previsão real · Ao vivo
                      </p>
                      <h2 className="text-base sm:text-lg font-extrabold text-neutral-900 lg:text-white flex items-center gap-1.5 mt-0.5 truncate">
                        <MapPin className="w-4 h-4 text-[#FF6A00] lg:text-[#FF7A00] shrink-0" />
                        <span className="truncate">
                          {realWeather?.cityLabel || 'Localização da loja'}
                        </span>
                      </h2>
                      {realWeather?.fetchedAtIso && (
                        <p className="text-[11px] text-neutral-500 lg:text-white/70 mt-0.5">
                          Atualizado em {formatDateTime(realWeather.fetchedAtIso)} ·
                          Atualiza automaticamente a cada 30 min
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      disabled={realWeatherLoading}
                      onClick={() => void loadRealWeather(true)}
                      className="min-h-[40px] px-3.5 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE2CC] border border-[#FFBE8F] text-[#CC4E00] lg:bg-white/10 lg:hover:bg-white/20 lg:border-white/20 lg:text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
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
                    <div className="flex items-start gap-2.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 lg:bg-amber-500/20 lg:border-amber-400/40 lg:text-amber-100 px-4 py-3">
                      <WifiOff className="w-4 h-4 text-amber-700 lg:text-amber-300 shrink-0 mt-0.5" />
                      <div className="text-xs leading-snug">
                        <p className="font-extrabold">
                          Sem conexão — mostrando última atualização
                        </p>
                        {realWeatherError && (
                          <p className="text-amber-800/90 lg:text-amber-100/85 mt-0.5">
                            {realWeatherError}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {!realWeather && realWeatherLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 animate-pulse">
                      <div className="h-28 rounded-2xl bg-[#FFF5EE] lg:bg-white/10" />
                      <div className="h-28 rounded-2xl bg-[#FFF5EE] lg:bg-white/10" />
                      <div className="h-28 rounded-2xl bg-[#FFF5EE] lg:bg-white/10" />
                    </div>
                  ) : !realWeather ? (
                    <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] lg:bg-white/8 lg:border-white/15 p-5 text-center space-y-3">
                      <WifiOff className="w-7 h-7 text-[#FF6A00] lg:text-[#FF7A00] mx-auto" />
                      <p className="text-sm font-extrabold text-neutral-900 lg:text-white">
                        Não foi possível carregar a previsão agora
                      </p>
                      <p className="text-xs text-neutral-600 lg:text-white/75">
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
                      {/* Temperatura atual + condição + indicadores reais (compacto e em laranja translúcido suave igual ao Financeiro/Sincronização) */}
                      <div className="rounded-2xl lg:max-w-[460px] bg-gradient-to-br from-[#FF6A00]/80 to-[#F25C00]/80 lg:bg-none lg:bg-[rgba(255,122,0,0.18)] lg:border lg:border-[#FF7A00]/35 lg:backdrop-blur-xs text-white p-3.5 sm:p-4 lg:p-3.5 shadow-sm lg:shadow-none">
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-white/85 truncate">
                              Agora em {realWeather.cityLabel}
                            </p>
                            <div className="flex items-baseline gap-2 mt-0.5">
                              <span className="text-3xl sm:text-4xl lg:text-3xl font-black font-mono-num tabular-nums leading-none">
                                {realWeather.current.tempC}°C
                              </span>
                              <span className="text-[11px] sm:text-xs font-bold text-white/90 whitespace-nowrap">
                                Sensação {realWeather.current.feelsLikeC}°C
                              </span>
                            </div>
                            <p className="text-xs font-extrabold text-white/95 mt-1 truncate">
                              {realWeather.current.conditionLabel}
                            </p>
                          </div>
                          <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-11 lg:h-11 rounded-xl bg-white/15 border border-white/25 lg:bg-[rgba(255,122,0,0.22)] lg:border-[#FF7A00]/35 flex items-center justify-center shrink-0">
                            {renderRealWeatherIcon(
                              realWeather.current.icon,
                              'w-7 h-7 sm:w-8 sm:h-8 lg:w-6 lg:h-6 text-white lg:text-[#FF9E57]'
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 mt-2.5 pt-2.5 border-t border-white/20 lg:border-[#FF7A00]/25">
                          <div className="bg-white/15 lg:bg-[rgba(255,122,0,0.12)] lg:border lg:border-[#FF7A00]/20 rounded-lg px-2.5 py-1.5">
                            <div className="flex items-center gap-1 text-[10px] font-semibold text-white/85">
                              <Droplets className="w-3 h-3 shrink-0 lg:text-[#FF9E57]" />
                              <span>Umidade</span>
                            </div>
                            <p className="text-sm sm:text-base lg:text-sm font-extrabold font-mono-num tabular-nums mt-0.5">
                              {realWeather.current.humidityPct}%
                            </p>
                          </div>

                          <div className="bg-white/15 lg:bg-[rgba(255,122,0,0.12)] lg:border lg:border-[#FF7A00]/20 rounded-lg px-2.5 py-1.5">
                            <div className="flex items-center gap-1 text-[10px] font-semibold text-white/85">
                              <Wind className="w-3 h-3 shrink-0 lg:text-[#FF9E57]" />
                              <span>Vento</span>
                            </div>
                            <p className="text-sm sm:text-base lg:text-sm font-extrabold font-mono-num tabular-nums mt-0.5">
                              {realWeather.current.windKmh} km/h
                            </p>
                          </div>

                          <div className="bg-white/15 lg:bg-[rgba(255,122,0,0.12)] lg:border lg:border-[#FF7A00]/20 rounded-lg px-2.5 py-1.5">
                            <div className="flex items-center gap-1 text-[10px] font-semibold text-white/85">
                              <CloudRain className="w-3 h-3 shrink-0 lg:text-[#FF9E57]" />
                              <span>Chuva hoje</span>
                            </div>
                            <p className="text-sm sm:text-base lg:text-sm font-extrabold font-mono-num tabular-nums mt-0.5">
                              {realWeather.rainOutlook.maxProbNext12hPct}%
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Alerta direto: Vai chover ou não hoje? */}
                      <div
                        className={`rounded-2xl p-4 border flex items-start gap-3 ${
                          realWeather.rainOutlook.severity === 'storm'
                            ? 'bg-red-50 border-red-300 text-red-900 lg:bg-red-500/20 lg:border-red-400/40 lg:text-red-100'
                            : realWeather.rainOutlook.severity === 'rain'
                              ? 'bg-amber-50 border-amber-300 text-amber-950 lg:bg-amber-500/20 lg:border-amber-400/40 lg:text-amber-100'
                              : realWeather.rainOutlook.severity === 'low'
                                ? 'bg-[#FFF8F3] border-[#FFD6BA] text-neutral-900 lg:bg-white/8 lg:border-white/15 lg:text-white'
                                : 'bg-emerald-50 border-emerald-200 text-emerald-950 lg:bg-emerald-500/20 lg:border-emerald-400/40 lg:text-emerald-100'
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
                          <p className="text-xs opacity-90 lg:text-white/85 mt-1 leading-relaxed">
                            {realWeather.rainOutlook.advice}
                          </p>
                        </div>
                      </div>

                      {/* Previsão de hoje e próximos dias */}
                      <div className="space-y-2.5">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-neutral-600 lg:text-white/75">
                          Previsão de hoje e próximos dias
                        </h3>
                        <div className="divide-y divide-[#FFE7D4] lg:divide-white/10 rounded-2xl border border-[#FFD6BA] lg:border-white/15 bg-[#FFFDFB] lg:bg-white/6 overflow-hidden">
                          {realWeather.daily.map((day, idx) => (
                            <div
                              key={day.dateIso}
                              className={`flex items-center justify-between gap-3 px-4 py-3 ${
                                idx === 0
                                  ? 'bg-[#FFF5EE] lg:bg-[rgba(255,122,0,0.14)]'
                                  : ''
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-9 h-9 rounded-xl bg-white border border-[#FFD6BA] text-[#FF6A00] lg:bg-[rgba(255,122,0,0.18)] lg:border-[#FF7A00]/30 lg:text-[#FF7A00] flex items-center justify-center shrink-0">
                                  {renderRealWeatherIcon(day.icon, 'w-5 h-5')}
                                </div>
                                <div className="min-w-0">
                                  <p className="text-xs sm:text-sm font-extrabold text-neutral-900 lg:text-white leading-tight">
                                    {day.dayLabel}
                                  </p>
                                  <p className="text-[11px] text-neutral-600 lg:text-white/70 truncate">
                                    {day.conditionLabel}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                                <span
                                  className={`inline-flex items-center gap-1 text-xs font-bold font-mono-num tabular-nums ${
                                    day.rainProbabilityPct >= 45
                                      ? 'text-blue-700 lg:text-sky-300'
                                      : 'text-neutral-500 lg:text-white/60'
                                  }`}
                                >
                                  <Droplets className="w-3.5 h-3.5" />
                                  {day.rainProbabilityPct}%
                                </span>
                                <div className="text-right font-mono-num tabular-nums text-xs sm:text-sm min-w-[66px]">
                                  <span className="font-extrabold text-[#FF6A00] lg:text-[#FF7A00]">
                                    {day.tempMaxC}°
                                  </span>
                                  <span className="text-neutral-400 lg:text-white/40 mx-1">/</span>
                                  <span className="font-semibold text-neutral-600 lg:text-white/80">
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
                  className={`rounded-3xl lg:rounded-[20px] p-5 sm:p-6 border space-y-4 shadow-2xs lg:backdrop-blur-[14px] lg:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] ${
                    loja.climaDeclarado === 'MAU_TEMPO' ||
                    regionalWeather.totalMauTempoDrivers > 0
                      ? 'bg-red-50 border-red-300 lg:bg-[rgba(80,15,15,0.62)] lg:border-red-400/35'
                      : 'bg-white border-[#FFD6BA] lg:bg-[rgba(15,15,15,0.55)] lg:border-[rgba(255,255,255,0.18)]'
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
                      <h2 className="text-base sm:text-lg font-extrabold text-neutral-900 lg:text-white">
                        Clima Sincronizado na Região da Loja
                      </h2>
                      <p className="text-xs text-neutral-600 lg:text-white/75">
                        {loja.climaDeclarado
                          ? `Marcação atual da loja: ${formatClimaDeclaracaoLabel(loja.climaDeclarado)}`
                          : 'Nenhuma marcação de clima registrada no momento.'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-[#FFF8F3] border border-[#FFD6BA] lg:bg-white/8 lg:border-white/15 rounded-2xl p-3.5">
                      <p className="text-[11px] text-neutral-500 lg:text-white/70 font-semibold">
                        Entregadores · Mau tempo
                      </p>
                      <p className="text-xl font-extrabold text-red-700 lg:text-red-300 font-mono-num tabular-nums mt-1">
                        {regionalWeather.totalMauTempoDrivers}
                      </p>
                    </div>
                    <div className="bg-[#FFF8F3] border border-[#FFD6BA] lg:bg-white/8 lg:border-white/15 rounded-2xl p-3.5">
                      <p className="text-[11px] text-neutral-500 lg:text-white/70 font-semibold">
                        Entregadores · Tempo bom
                      </p>
                      <p className="text-xl font-extrabold text-emerald-700 lg:text-emerald-300 font-mono-num tabular-nums mt-1">
                        {regionalWeather.totalTempoBomDrivers}
                      </p>
                    </div>
                    <div className="bg-[#FFF8F3] border border-[#FFD6BA] lg:bg-white/8 lg:border-white/15 rounded-2xl p-3.5">
                      <p className="text-[11px] text-neutral-500 lg:text-white/70 font-semibold">
                        Lojas · Mau tempo
                      </p>
                      <p className="text-xl font-extrabold text-neutral-900 lg:text-white font-mono-num tabular-nums mt-1">
                        {regionalWeather.totalMauTempoLojas}
                      </p>
                    </div>
                    <div className="bg-[#FFF8F3] border border-[#FFD6BA] lg:bg-white/8 lg:border-white/15 rounded-2xl p-3.5">
                      <p className="text-[11px] text-neutral-500 lg:text-white/70 font-semibold">
                        Lojas · Tempo bom
                      </p>
                      <p className="text-xl font-extrabold text-neutral-900 lg:text-white font-mono-num tabular-nums mt-1">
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
                    <p className="text-xs text-neutral-600 lg:text-white/85 bg-[#FFF5EE] border border-[#FFD6BA] lg:bg-white/8 lg:border-white/15 rounded-xl px-3.5 py-2.5">
                      Abra a loja para atualizar a marcação de clima sincronizado da região.
                    </p>
                  )}
                </div>
              </div>
            ) : activeSection === 'horario' ? (
              <form onSubmit={handleSaveHorariosSemana} className="space-y-4">
                <div className="bg-white border-2 border-[#FFD6BA] lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border lg:border-[rgba(255,255,255,0.18)] lg:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] rounded-3xl lg:rounded-[20px] p-5 sm:p-6 space-y-5 shadow-2xs">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] lg:bg-[rgba(255,122,0,0.18)] lg:border-[#FF7A00]/30 lg:text-[#FF7A00] flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base sm:text-lg font-extrabold text-neutral-900 lg:text-white">
                          Horário de Funcionamento
                        </h2>
                        <p className="text-xs text-neutral-600 lg:text-white/75 mt-0.5">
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
                      className="h-9 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] lg:bg-white/10 lg:hover:bg-white/20 lg:border-white/20 lg:text-white text-xs font-extrabold cursor-pointer transition-colors"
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
                                ? 'bg-[#FFF8F3] border-[#FF6A00]/60 lg:bg-[rgba(255,122,0,0.14)] lg:border-[#FF7A00]/55'
                                : 'bg-white border-[#FFD6BA] lg:bg-white/8 lg:border-white/15'
                              : 'bg-neutral-50 border-neutral-200 lg:bg-black/25 lg:border-white/10'
                          }`}
                        >
                          <div className="flex items-center justify-between sm:justify-start gap-3 min-w-[180px]">
                            <div>
                              <p className="text-sm font-extrabold text-neutral-900 lg:text-white flex items-center gap-1.5">
                                <span>{dia.label}</span>
                                {isToday && (
                                  <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-[#FF6A00] text-white">
                                    Hoje
                                  </span>
                                )}
                              </p>
                              <p className="text-[11px] text-neutral-500 lg:text-white/70">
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
                                  : 'bg-white border-neutral-300 text-neutral-600 hover:bg-neutral-100 lg:bg-white/10 lg:border-white/25 lg:text-white/80 lg:hover:bg-white/20'
                              }`}
                            >
                              {cfg.ativo ? 'Abre' : 'Fechado'}
                            </button>
                          </div>

                          {cfg.ativo && (
                            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
                              <label className="flex flex-col gap-1 text-[11px] font-bold text-neutral-600 lg:text-white/80">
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
                                  className="h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-extrabold text-neutral-900 lg:bg-black/40 lg:border-white/20 lg:text-white lg:[color-scheme:dark] font-mono-num focus:outline-none focus:border-[#FF6A00]"
                                />
                              </label>

                              <label className="flex flex-col gap-1 text-[11px] font-bold text-neutral-600 lg:text-white/80">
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
                                  className="h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-extrabold text-neutral-900 lg:bg-black/40 lg:border-white/20 lg:text-white lg:[color-scheme:dark] font-mono-num focus:outline-none focus:border-[#FF6A00]"
                                />
                              </label>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] text-neutral-700 lg:bg-white/8 lg:border-white/15 lg:text-white/85 p-3.5 text-xs space-y-1">
                    <p className="font-extrabold text-[#FF6A00] lg:text-[#FF7A00]">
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
                      className="h-11 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 lg:bg-white/10 lg:hover:bg-white/20 lg:text-white text-xs font-extrabold cursor-pointer"
                    >
                      Voltar
                    </button>
                    {canAbrirFecharLoja ? (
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
                    ) : (
                      <span className="h-11 px-4 rounded-xl bg-neutral-100 border border-neutral-200 text-neutral-500 lg:bg-white/10 lg:border-white/20 lg:text-white/70 text-xs font-bold inline-flex items-center">
                        Sem permissão para alterar o horário
                      </span>
                    )}
                  </div>
                </div>
              </form>
            ) : activeSection === 'minhas_lojas' && !isLojaColaborador ? (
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
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigateToSection('perfil')}
                        className="min-h-[44px] px-4 rounded-xl bg-[#FFF8F3] hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#CC4E00] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4 shrink-0" />
                        Voltar ao Perfil
                      </button>
                      <button
                        type="button"
                        onClick={handleOpenAddBranchForm}
                        className="min-h-[44px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm shadow-[#FF6A00]/20 cursor-pointer transition-colors"
                      >
                        <Plus className="w-4 h-4 shrink-0" />
                        {addBranchOpen ? 'Fechar formulário' : 'Adicionar nova loja'}
                      </button>
                    </div>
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
            ) : activeSection === 'perfil' && !isLojaColaborador ? (
          <div className="space-y-4">
            {/* Abas clicáveis no topo do Perfil da Loja: exibe apenas uma seção por vez */}
            <div className="overflow-x-auto pb-0.5">
              <div
                role="tablist"
                aria-label="Seções do Perfil da Loja"
                className="inline-flex items-center gap-1.5 min-w-max bg-white border border-[#FFD6BA] lg:bg-[rgba(15,15,15,0.58)] lg:backdrop-blur-[14px] lg:border-[rgba(255,255,255,0.18)] rounded-2xl p-1.5 shadow-sm"
              >
                {(
                  [
                    { key: 'perfil' as const, label: 'Perfil', icon: <Store className="w-3.5 h-3.5 shrink-0" /> },
                    { key: 'endereco' as const, label: 'Endereço e Mapa', icon: <MapPin className="w-3.5 h-3.5 shrink-0" /> },
                    { key: 'senha' as const, label: 'Trocar Senha', icon: <KeyRound className="w-3.5 h-3.5 shrink-0" /> },
                    { key: 'colaboradores' as const, label: 'Colaboradores', icon: <Users className="w-3.5 h-3.5 shrink-0" /> },
                    { key: 'historico' as const, label: 'Histórico', icon: <History className="w-3.5 h-3.5 shrink-0" /> },
                  ]
                ).map((tab) => {
                  const selected = perfilTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setPerfilTab(tab.key)}
                      className={`h-9 px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#FF6A00] text-white shadow-sm shadow-[#FF6A00]/30'
                          : 'text-neutral-700 hover:bg-[#FFF0E6] hover:text-[#FF6A00] lg:text-white/80 lg:hover:bg-white/10 lg:hover:text-white'
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {perfilTab === 'perfil' && (
              <>
            {/* Atalho rápido de Minhas Lojas / Adicionar outra loja dentro do Perfil (somente celular; no PC o botão + fica no card do Perfil) */}
            <div className="lg:hidden bg-gradient-to-r from-[#FFF5EE] to-white border-2 border-[#FFBE8F] rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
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
                onClick={handleOpenAddBranchFromProfile}
                className="min-h-[42px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4 shrink-0" />
                Adicionar outra loja
              </button>
            </div>

            <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFF0E6] pb-4">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      setLogoFeedback(null);
                      setShowLogoEditorModal(true);
                    }}
                    title="Clique para trocar a logo da loja"
                    aria-label="Trocar logo da loja"
                    className="w-12 h-12 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] hover:border-[#FF6A00] hover:ring-2 hover:ring-[#FF6A00]/20 text-[#FF6A00] flex items-center justify-center shrink-0 overflow-hidden cursor-pointer transition-all"
                  >
                    {isSafeImageSrc(loja.imagemUrl) ? (
                      <img
                        src={loja.imagemUrl}
                        alt={`Logo ${loja.nome}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Store className="w-6 h-6" />
                    )}
                  </button>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-extrabold text-neutral-900 truncate">
                        Perfil da Loja · {loja.nome}
                      </h2>
                      <button
                        type="button"
                        onClick={() => {
                          setLogoFeedback(null);
                          setShowLogoEditorModal(true);
                        }}
                        className="h-7 px-2.5 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-[11px] font-extrabold inline-flex items-center gap-1 shrink-0 cursor-pointer transition-colors"
                      >
                        <Camera className="w-3 h-3 shrink-0" />
                        Trocar logo
                      </button>
                    </div>
                    <p className="text-xs text-neutral-500 truncate mt-0.5">
                      {loja.categoria}
                      {loja.categoria === 'Outro' && loja.categoriaOutro
                        ? ` (${loja.categoriaOutro})`
                        : ''}{' '}
                      · {loja.endereco}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleOpenAddBranchFromProfile}
                    title="Adicionar nova loja"
                    aria-label="Adicionar nova loja"
                    className="h-9 px-3.5 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm shadow-[#FF6A00]/25 cursor-pointer transition-colors"
                  >
                    <Plus className="w-4 h-4 shrink-0 stroke-[2.5]" />
                    <span>Nova loja</span>
                  </button>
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
              </>
            )}

            {/* Modal de Trocar Logo (abre ao clicar na logo ou no botão pequeno "Trocar logo" no Perfil) */}
            {showLogoEditorModal &&
              typeof document !== 'undefined' &&
              createPortal(
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Trocar logo da loja"
                  onClick={() => {
                    if (!logoSaving) setShowLogoEditorModal(false);
                  }}
                  className="fixed inset-0 z-[1200] bg-black/65 backdrop-blur-[8px] flex items-center justify-center p-4"
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-md bg-white border-2 border-[#FFD6BA] rounded-3xl shadow-2xl overflow-hidden"
                  >
                    <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Camera className="w-5 h-5 shrink-0" />
                        <h3 className="text-base font-extrabold truncate">
                          Logo da Loja
                        </h3>
                      </div>
                      <button
                        type="button"
                        disabled={logoSaving}
                        onClick={() => setShowLogoEditorModal(false)}
                        aria-label="Fechar"
                        className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer disabled:opacity-50"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-5 space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-2xl border-2 border-[#FFD6BA] bg-[#FFF8F3] overflow-hidden flex items-center justify-center shrink-0 shadow-xs">
                          {isSafeImageSrc(logoDraft) ? (
                            <img
                              src={logoDraft}
                              alt={`Prévia logo ${loja.nome}`}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Store className="w-8 h-8 text-[#FF6A00]" />
                          )}
                        </div>
                        <div className="min-w-0 space-y-1">
                          <p className="text-sm font-extrabold text-neutral-900 truncate">
                            {loja.nome}
                          </p>
                          <p className="text-xs text-neutral-500 leading-relaxed">
                            Escolha uma imagem PNG, JPG ou WEBP para cortar e salvar.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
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
                            className="flex-1 h-10 px-3.5 rounded-xl border-2 border-dashed border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors disabled:opacity-60"
                          >
                            <Camera className="w-3.5 h-3.5 shrink-0" />
                            <span>Escolher e cortar novo logo</span>
                          </button>
                        ) : (
                          <label className="flex-1 h-10 px-3.5 rounded-xl border-2 border-dashed border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors">
                            <ImageIcon className="w-3.5 h-3.5 shrink-0" />
                            <span>Escolher e cortar novo logo</span>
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
                          className="h-10 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shadow-xs cursor-pointer transition-colors"
                        >
                          <Check className="w-3.5 h-3.5 shrink-0" />
                          {logoSaving ? 'Salvando...' : 'Salvar Novo Logo'}
                        </button>
                      </div>

                      {logoFeedback && (
                        <p
                          className={`text-xs font-bold px-3 py-2 rounded-xl border leading-relaxed ${
                            logoFeedback.type === 'ok'
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                              : 'bg-red-50 border-red-300 text-red-700'
                          }`}
                        >
                          {logoFeedback.text}
                        </p>
                      )}
                    </div>
                  </div>
                </div>,
                document.body
              )}

            {/* Endereço e Localização da Loja no Mapa */}
            {perfilTab === 'endereco' && (
            <div
              ref={storeAddressSectionRef}
              className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm"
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
            )}

            {/* Trocar Senha de Acesso + PIN de Proteção (um embaixo do outro) */}
            {perfilTab === 'senha' && (
              <div className="space-y-4">
            <form
              onSubmit={(e) => void handleChangeStorePassword(e)}
              className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-3.5 shadow-sm"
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
                  className="w-full sm:w-auto h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                >
                  <Lock className="w-4 h-4" />
                  {pwdSaving ? 'Atualizando senha...' : 'Atualizar Senha'}
                </button>
            </form>

            {/* PIN de 4 dígitos da Loja (embaixo de Trocar Senha) */}
            <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm">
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
                      Protege Cardápio, Horário da Loja, Perfil da Loja, Minhas Lojas e Financeiro. As abas Pedidos e Clima Sincronizado permanecem sempre liberadas.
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
                    ? 'Para trocar o PIN desta loja, informe o PIN atual de 4 dígitos. Se esqueceu o PIN, use "Esqueci meu PIN" para redefinir com a senha de login da loja.'
                    : 'Crie agora o PIN de 4 dígitos desta loja para proteger as configurações administrativas.'}
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
                  {hasStorePanelPin && (
                    <button
                      type="button"
                      onClick={openForgotPinModal}
                      className="w-full sm:w-auto min-h-[44px] px-4 rounded-xl bg-[#FFF8F3] hover:bg-[#FFF0E6] border-2 border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors"
                    >
                      Esqueci meu PIN
                    </button>
                  )}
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
            </div>
              </div>
            )}

            {perfilTab === 'colaboradores' && loja && (
              <LojaColaboradoresPanel
                lojaId={loja.id}
                lojaNome={loja.nome}
                onNotify={onNotify}
                onRequestOwnerPin={async ({ targetLabel, afterUnlock }) => {
                  const status = await loadStorePanelPinStatus(loja.id);
                  setPinGateModal({
                    mode: status.hasPin ? 'verify' : 'create',
                    pinScope: 'owner',
                    targetLabel,
                    afterUnlock: () => {
                      void afterUnlock();
                    },
                  });
                }}
              />
            )}

            {perfilTab === 'historico' && loja && (
              <LojaHistoricoPanel lojaId={loja.id} />
            )}
          </div>
        ) : activeSection === 'cardapio' ? (
          <div className="space-y-4">
            {/* Topo do Cardápio: título centralizado (PC) + botão redondo laranja "+ Novo produto" à direita */}
            <div className="flex flex-wrap items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center bg-white border border-[#FFD6BA] lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border-[rgba(255,255,255,0.18)] lg:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.4)] rounded-2xl px-4 sm:px-5 py-3">
              <div className="hidden lg:block" aria-hidden="true" />
              <div className="min-w-0 lg:text-center">
                <h2 className="text-base sm:text-lg font-extrabold text-neutral-900 lg:text-white leading-tight">
                  Produtos do Cardápio{' '}
                  <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-2 ml-1.5 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] lg:bg-[#FF7A00] lg:text-white text-xs font-black font-mono-num align-middle">
                    {cardapioDraft.length}
                  </span>
                </h2>
                <p className="text-xs text-neutral-500 lg:text-white/70 mt-0.5">
                  Gerencie os itens publicados para os clientes. Use Pausar no card ou os três pontinhos para editar e excluir.
                </p>
              </div>
              <div className="flex lg:justify-end shrink-0">
                <button
                  type="button"
                  onClick={handleOpenAddCardapioModal}
                  className="h-10 px-5 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.98] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-lg shadow-[#FF6A00]/30 transition-all cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <Plus className="w-4 h-4 stroke-[2.75] shrink-0" />
                  Novo produto
                </button>
              </div>
            </div>

            {cardapioFeedback && !showAddProductModal && !editingItemId && (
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

            {/* Lista de produtos cadastrados em cards brancos */}
            {cardapioDraft.length === 0 ? (
              <div className="bg-white border border-[#FFD6BA] rounded-3xl p-10 text-center space-y-3 shadow-sm">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center">
                  <UtensilsCrossed className="w-6 h-6" />
                </div>
                <p className="text-sm font-extrabold text-neutral-900">
                  Nenhum produto cadastrado ainda
                </p>
                <p className="text-xs text-neutral-500">
                  Clique em <strong>Novo produto</strong> no topo para adicionar o primeiro item ao seu cardápio.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleOpenAddCardapioModal}
                    className="h-11 px-5 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                  >
                    <Plus className="w-4 h-4 stroke-[2.75]" />
                    Novo produto
                  </button>
                </div>
              </div>
            ) : (
              (() => {
                const groups = isDeliveryMenuEnabled
                  ? groupedCardapio
                  : [{ category: '', key: '__all__', items: cardapioDraft }];
                const activeGroup =
                  groups.find((g) => g.key === selectedCardapioCategoryKey) ||
                  groups[0];
                return (
                  <div className="space-y-4">
                    {isDeliveryMenuEnabled && groups.length > 0 && (
                      <div className="overflow-x-auto pb-0.5">
                        <div
                          role="tablist"
                          aria-label="Categorias do cardápio"
                          className="inline-flex items-center gap-1.5 min-w-max bg-white border border-[#FFD6BA] lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border-[rgba(255,255,255,0.18)] rounded-2xl p-1.5 shadow-sm"
                        >
                          {groups.map((group) => {
                            const isSelected = activeGroup?.key === group.key;
                            return (
                              <button
                                key={group.key}
                                type="button"
                                role="tab"
                                aria-selected={isSelected}
                                onClick={() =>
                                  setSelectedCardapioCategoryKey(group.key)
                                }
                                className={`h-9 px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#FF6A00] text-white shadow-sm shadow-[#FF6A00]/30'
                                    : 'text-neutral-700 hover:bg-[#FFF0E6] hover:text-[#FF6A00] lg:text-white/85 lg:hover:bg-white/10 lg:hover:text-white'
                                }`}
                              >
                                <span>{group.category || 'Todos'}</span>
                                <span
                                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-black font-mono-num leading-none ${
                                    isSelected
                                      ? 'bg-white/25 text-white'
                                      : 'bg-[#FFF0E6] text-[#FF6A00] lg:bg-white/15 lg:text-white'
                                  }`}
                                >
                                  {group.items.length}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {activeGroup && (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {activeGroup.items.map((item) => {
                          const isItemPaused = Boolean(item.pausado);
                          const isMenuOpen = openProductMenuId === item.id;
                          return (
                            <div
                              key={item.id}
                              className={`relative rounded-xl p-3 flex flex-col justify-between gap-2.5 border transition-all shadow-md shadow-black/15 ${
                                isMenuOpen ? 'z-30' : 'z-0'
                              } ${
                                isItemPaused
                                  ? 'bg-white/90 border-neutral-300 opacity-85'
                                  : 'bg-white border-white/80 hover:shadow-lg hover:-translate-y-0.5'
                              }`}
                            >
                              <div className="flex items-start gap-2.5 min-w-0">
                                <div
                                  className={`w-16 h-16 rounded-lg bg-[#FFF8F3] border overflow-hidden flex items-center justify-center shrink-0 ${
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
                                <div className="min-w-0 flex-1 space-y-0.5">
                                  <div className="flex items-start justify-between gap-1">
                                    <p
                                      className={`text-[13px] font-extrabold leading-snug line-clamp-2 ${
                                        isItemPaused
                                          ? 'text-neutral-600'
                                          : 'text-neutral-900'
                                      }`}
                                    >
                                      {item.nome}
                                    </p>
                                    <div
                                      className="flex items-center gap-1 shrink-0"
                                      data-product-menu="true"
                                    >
                                      {isItemPaused && (
                                        <span className="px-1.5 py-0.5 rounded-full bg-neutral-200 text-neutral-700 text-[9px] font-black uppercase tracking-wide shrink-0">
                                          Pausado
                                        </span>
                                      )}
                                      <div className="relative">
                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setOpenProductMenuId((prev) =>
                                              prev === item.id ? null : item.id
                                            );
                                          }}
                                          aria-label={`Mais opções para ${item.nome}`}
                                          aria-haspopup="menu"
                                          aria-expanded={isMenuOpen}
                                          title="Editar ou excluir"
                                          className="w-7 h-7 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 inline-flex items-center justify-center transition-colors cursor-pointer"
                                        >
                                          <MoreVertical className="w-4 h-4" />
                                        </button>
                                        {isMenuOpen && (
                                          <div
                                            role="menu"
                                            className="absolute right-0 top-8 z-30 min-w-[148px] bg-white border border-[#FFD6BA] rounded-xl shadow-xl py-1 overflow-hidden"
                                          >
                                            <button
                                              type="button"
                                              role="menuitem"
                                              onClick={() =>
                                                void requestEditCardapioItemWithPin(item)
                                              }
                                              className="w-full px-3 py-2 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center justify-between gap-2 cursor-pointer transition-colors"
                                            >
                                              <span className="inline-flex items-center gap-2">
                                                <Pencil className="w-3.5 h-3.5 shrink-0" />
                                                Editar
                                              </span>
                                              <Lock className="w-3 h-3 opacity-45 shrink-0" />
                                            </button>
                                            <button
                                              type="button"
                                              role="menuitem"
                                              disabled={busy || cardapioSaving}
                                              onClick={() =>
                                                void requestDeleteCardapioItemWithPin(item)
                                              }
                                              className="w-full px-3 py-2 text-left text-xs font-bold text-red-600 hover:bg-red-50 flex items-center justify-between gap-2 cursor-pointer transition-colors disabled:opacity-50"
                                            >
                                              <span className="inline-flex items-center gap-2">
                                                <Trash2 className="w-3.5 h-3.5 shrink-0" />
                                                Excluir
                                              </span>
                                              <Lock className="w-3 h-3 opacity-45 shrink-0" />
                                            </button>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                  <p
                                    className={`text-sm font-black font-mono-num ${
                                      isItemPaused
                                        ? 'text-neutral-500'
                                        : 'text-[#FF6A00]'
                                    }`}
                                  >
                                    {formatBRL(item.preco)}
                                  </p>
                                  {item.descricao && (
                                    <p className="text-[11px] text-neutral-500 line-clamp-1 leading-snug">
                                      {item.descricao}
                                    </p>
                                  )}
                                  <div className="flex flex-wrap items-center gap-1 text-[10px] text-neutral-500 pt-0.5">
                                    {item.pesoKg ? (
                                      <span className="font-mono-num">
                                        {formatWeightKg(item.pesoKg)}
                                      </span>
                                    ) : null}
                                    {item.pesoKg ? <span aria-hidden="true">·</span> : null}
                                    <span>
                                      {item.modoMontagem === 'CLIENTE_MONTA'
                                        ? `Cliente monta (${(item.opcoesMontagem ?? []).length} opções)`
                                        : 'Já vem montado'}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center pt-2 border-t border-neutral-100">
                                {canPausarProdutos ? (
                                  <button
                                    type="button"
                                    disabled={busy || cardapioSaving}
                                    onClick={() => void handleTogglePauseCardapioItem(item)}
                                    className={`w-full min-h-[32px] px-2.5 rounded-lg border text-[11px] font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50 ${
                                      isItemPaused
                                        ? 'bg-emerald-600 hover:bg-emerald-700 border-emerald-700 text-white'
                                        : 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-800'
                                    }`}
                                  >
                                    {isItemPaused ? (
                                      <>
                                        <PlayCircle className="w-3.5 h-3.5 shrink-0" />
                                        Despausar
                                      </>
                                    ) : (
                                      <>
                                        <PauseCircle className="w-3.5 h-3.5 shrink-0" />
                                        Pausar
                                      </>
                                    )}
                                  </button>
                                ) : (
                                  <span className="w-full min-h-[32px] px-2.5 rounded-lg bg-neutral-100 border border-neutral-200 text-neutral-500 text-[11px] font-bold inline-flex items-center justify-center">
                                    Sem permissão para pausar
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })()
            )}

            {/* Painel sobreposto (Modal branco) para Adicionar Novo Produto ou Editar Produto */}
            {(showAddProductModal || (editingItemId && editItemForm)) &&
              typeof document !== 'undefined' &&
              createPortal(
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label={
                    editingItemId && editItemForm
                      ? `Editar produto ${editItemForm.nome}`
                      : 'Novo produto'
                  }
                  onClick={handleCloseCardapioModal}
                  className="fixed inset-0 z-[1300] bg-black/65 backdrop-blur-[8px] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
                >
                  {editingItemId && editItemForm ? (
                    <form
                      noValidate
                      onClick={(e) => e.stopPropagation()}
                      onSubmit={(e) => void handleSaveEditCardapioItem(e)}
                      className="w-full max-w-2xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-[#FFD6BA] flex flex-col overflow-hidden"
                    >
                      <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-[#FFF0E6] shrink-0">
                        <div className="min-w-0">
                          <h2 className="text-base sm:text-lg font-extrabold text-neutral-900 truncate">
                            Editar produto
                          </h2>
                          <p className="text-xs text-neutral-500 truncate mt-0.5">
                            {editItemForm.nome || 'Atualize as informações e salve as alterações.'}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={cardapioSaving}
                          onClick={handleCancelEditCardapioItem}
                          aria-label="Fechar sem salvar"
                          className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center cursor-pointer shrink-0 disabled:opacity-50"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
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
                              error={Boolean(
                                cardapioFeedback?.type === 'err' &&
                                  !cleanMenuCategoryName(editItemForm.categoriaCardapio)
                              )}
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
                              className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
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
                              value={editItemForm.preco}
                              onChange={(e) =>
                                setEditItemForm((prev) =>
                                  prev ? { ...prev, preco: e.target.value } : prev
                                )
                              }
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
                              value={editItemForm.pesoKg}
                              onChange={(e) =>
                                setEditItemForm((prev) =>
                                  prev ? { ...prev, pesoKg: e.target.value } : prev
                                )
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
                                value={editItemForm.imagemUrl}
                                onChange={(e) =>
                                  setEditItemForm((prev) =>
                                    prev ? { ...prev, imagemUrl: e.target.value } : prev
                                  )
                                }
                                className="flex-1 min-w-0 h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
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
                                  className="h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer shrink-0"
                                >
                                  <Camera className="w-4 h-4" />
                                  Foto
                                </button>
                              ) : (
                                <label className="h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer shrink-0">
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
                              className={`min-h-[42px] px-4 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${
                                editItemForm.modoMontagem === 'MONTADO'
                                  ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                                  : 'bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA]'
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
                              className={`min-h-[42px] px-4 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${
                                editItemForm.modoMontagem === 'CLIENTE_MONTA'
                                  ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                                  : 'bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA]'
                              }`}
                            >
                              Cliente monta
                            </button>
                          </div>
                        </div>

                        {editItemForm.modoMontagem === 'CLIENTE_MONTA' && (
                          <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5 space-y-3">
                            <p className="text-xs font-extrabold text-[#FF6A00]">
                              Opções / adicionais deste produto:
                            </p>
                            {editItemForm.opcoesMontagem.length > 0 && (
                              <div className="flex flex-wrap gap-1.5">
                                {editItemForm.opcoesMontagem.map((op, opIdx) => (
                                  <span
                                    key={op.id}
                                    className="inline-flex items-center gap-1.5 text-xs bg-white border border-[#FFD6BA] text-neutral-800 px-2.5 py-1 rounded-lg font-semibold"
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
                            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end">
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
                                  value={editOptDraft.precoAdicional}
                                  onChange={(e) =>
                                    setEditOptDraft((d) => ({
                                      ...d,
                                      precoAdicional: e.target.value,
                                    }))
                                  }
                                  className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                                />
                              </div>
                              <button
                                type="button"
                                onClick={handleAddEditItemOpt}
                                className="h-10 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold cursor-pointer transition-colors"
                              >
                                + Opção
                              </button>
                            </div>
                          </div>
                        )}

                        {cardapioFeedback && (
                          <div
                            className={`rounded-xl px-3.5 py-2.5 text-xs font-bold border ${
                              cardapioFeedback.type === 'ok'
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                : 'bg-red-50 border-red-200 text-red-700'
                            }`}
                          >
                            {cardapioFeedback.text}
                          </div>
                        )}
                      </div>

                      <div className="px-5 sm:px-6 py-4 border-t border-[#FFF0E6] bg-[#FFFCFA] flex items-center justify-end gap-2.5 shrink-0">
                        <button
                          type="submit"
                          disabled={busy || cardapioSaving}
                          className="w-full sm:w-auto min-h-[46px] px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-50"
                        >
                          <Check className="w-4 h-4 shrink-0" />
                          {cardapioSaving ? 'Salvando...' : 'Salvar alterações'}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <form
                      noValidate
                      onClick={(e) => e.stopPropagation()}
                      onSubmit={(e) => void handleAddCardapioItem(e)}
                      className="w-full max-w-2xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-[#FFD6BA] flex flex-col overflow-hidden"
                    >
                      <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-[#FFF0E6] shrink-0">
                        <div className="min-w-0">
                          <h2 className="text-base sm:text-lg font-extrabold text-neutral-900">
                            Novo produto
                          </h2>
                          <p className="text-xs text-neutral-500 mt-0.5">
                            Preencha os campos abaixo e clique em Adicionar ao Cardápio para publicar.
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={cardapioSaving}
                          onClick={handleCloseCardapioModal}
                          aria-label="Fechar sem salvar"
                          className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center cursor-pointer shrink-0 disabled:opacity-50"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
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
                              error={Boolean(
                                cardapioFeedback?.type === 'err' &&
                                  !cleanMenuCategoryName(newItemForm.categoriaCardapio)
                              )}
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

                        {cardapioFeedback && (
                          <div
                            className={`rounded-xl px-3.5 py-2.5 text-xs font-bold border ${
                              cardapioFeedback.type === 'ok'
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                : 'bg-red-50 border-red-200 text-red-700'
                            }`}
                          >
                            {cardapioFeedback.text}
                          </div>
                        )}
                      </div>

                      <div className="px-5 sm:px-6 py-4 border-t border-[#FFF0E6] bg-[#FFFCFA] flex items-center justify-end gap-2.5 shrink-0">
                        <button
                          type="submit"
                          disabled={busy || cardapioSaving}
                          className="w-full sm:w-auto min-h-[46px] px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.99] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer"
                        >
                          <Plus className="w-4 h-4 shrink-0" />
                          {cardapioSaving ? 'Salvando...' : 'Adicionar ao Cardápio'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>,
                document.body
              )}
          </div>
        ) : activeSection === 'taxas' && !isLojaColaborador ? (
          <div className="space-y-6">
            {loja && (
              <LojaFinanceiroMensalCard
                lojaId={loja.id}
                lojaNome={loja.nome}
                pedidos={lojaPedidos}
                taxaPct={activeCommissionPct}
              />
            )}
          </div>
        ) : (
          <>
            {/* Aviso bem visível na aba Pedidos (PC) quando a loja estiver fechada */}
            {!loja.ativa && (
              <div className="hidden lg:flex items-center justify-between gap-4 bg-[rgba(127,29,29,0.58)] backdrop-blur-[14px] border border-red-400/50 rounded-2xl px-5 py-3 shadow-lg shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-red-500/25 border border-red-400/40 text-red-200 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-4.5 h-4.5" />
                  </div>
                  <p className="text-sm font-extrabold text-white leading-snug">
                    Você não pode receber pedidos, a loja está fechada
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateToSection('home')}
                  className="shrink-0 h-9 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm cursor-pointer whitespace-nowrap transition-colors"
                >
                  <Home className="w-4 h-4 shrink-0" />
                  <span>Ir para Início abrir loja</span>
                </button>
              </div>
            )}

            {/* Barra de topo na aba Pedidos (PC): Ganhos do dia + Ativos/Histórico + Atualizar em vidro escuro */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-3 shrink-0">
              {/* Resumo "Ganhos do dia" no topo da tela de Pedidos (PC) — protegido pelo PIN da loja */}
              <div className="hidden lg:flex items-center justify-between gap-4 bg-[rgba(15,15,15,0.55)] backdrop-blur-[14px] border border-[rgba(255,255,255,0.18)] rounded-2xl px-4 py-2.5 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4)] flex-1 min-w-0 max-w-md">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[rgba(255,122,0,0.18)] border border-[#FF7A00]/30 text-[#FF7A00] flex items-center justify-center shrink-0">
                    <Wallet className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-white/75 leading-tight">
                      Ganhos do dia
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <p className="text-lg font-black text-white font-mono-num tabular-nums leading-tight">
                        {ganhosDoDiaVisible
                          ? (ganhosDoDia.cents / 100).toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL',
                            })
                          : '••••'}
                      </p>
                      <button
                        type="button"
                        onClick={() => void handleToggleGanhosDoDiaVisibility()}
                        aria-label={
                          ganhosDoDiaVisible
                            ? 'Esconder ganhos do dia'
                            : 'Mostrar ganhos do dia (requer PIN)'
                        }
                        title={
                          ganhosDoDiaVisible
                            ? 'Esconder valor'
                            : 'Mostrar valor (requer PIN)'
                        }
                        className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-[#FF7A00] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      >
                        {ganhosDoDiaVisible ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] font-semibold text-white/70 whitespace-nowrap shrink-0">
                  {ganhosDoDia.count === 1
                    ? '1 pedido pago hoje'
                    : `${ganhosDoDia.count} pedidos pagos hoje`}
                </p>
              </div>

              {/* Filtro interno de Pedidos: Ativos vs Histórico */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 bg-white border border-[#FFD6BA] rounded-2xl p-2 shadow-2xs lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border-[rgba(255,255,255,0.18)] lg:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4)] lg:p-1.5">
                <div className="grid grid-cols-2 flex-1 sm:flex-none sm:inline-flex gap-1 bg-[#FFF0E6] lg:bg-white/10 rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => setPedidosViewTab('ativos')}
                    className={`min-h-[40px] lg:min-h-[36px] px-4 rounded-lg text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer ${
                      pedidosViewTab === 'ativos'
                        ? 'bg-[#FF6A00] text-white shadow-xs'
                        : 'text-[#FF6A00] hover:bg-white/70 lg:text-white/80 lg:hover:bg-white/10 lg:hover:text-white'
                    }`}
                  >
                    Ativos ({totalPedidosAtivos})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPedidosViewTab('historico')}
                    className={`min-h-[40px] lg:min-h-[36px] px-4 rounded-lg text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer ${
                      pedidosViewTab === 'historico'
                        ? 'bg-[#FF6A00] text-white shadow-xs'
                        : 'text-[#FF6A00] hover:bg-white/70 lg:text-white/80 lg:hover:bg-white/10 lg:hover:text-white'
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
                  className="h-10 lg:h-9 px-3.5 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] lg:bg-white/10 lg:hover:bg-white/18 lg:border-white/18 lg:text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 whitespace-nowrap transition-colors"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${
                      manualRefreshingPedidos ? 'animate-spin' : ''
                    }`}
                  />
                  {manualRefreshingPedidos ? 'Atualizando...' : 'Atualizar'}
                </button>
              </div>
            </div>

            {driverAcceptedBanner && (
              <div className="bg-emerald-600/95 lg:backdrop-blur-[14px] text-white rounded-2xl p-4 lg:py-2.5 lg:px-4 shadow-md flex items-center justify-between gap-3 shrink-0">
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

            {(() => {
              const renderProntosOuHistoricoContent = () => (
                <>
                  {lastRetiradaReceipt && (
                    <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50 lg:bg-emerald-950/75 lg:border-emerald-400/60 p-4 shadow-sm flex items-start justify-between gap-3 shrink-0">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 lg:text-emerald-300 shrink-0 mt-0.5" />
                        <div className="space-y-1 text-xs text-emerald-950 lg:text-emerald-50">
                          <p className="font-extrabold text-sm text-emerald-800 lg:text-emerald-200">
                            Retirada #{lastRetiradaReceipt.pedidoId} confirmada ·{' '}
                            {lastRetiradaReceipt.clienteNome}
                          </p>
                          {lastRetiradaReceipt.cashDueCents > 0 ? (
                            <>
                              <p className="font-mono-num">
                                Recebido do cliente em dinheiro:{' '}
                                <strong className="text-neutral-900 lg:text-white">
                                  {formatCentsBRL(lastRetiradaReceipt.cashDueCents)}
                                </strong>{' '}
                                · Seu líquido:{' '}
                                <strong className="text-emerald-700 lg:text-emerald-300">
                                  {formatCentsBRL(lastRetiradaReceipt.valorLojaCents)}
                                </strong>
                              </p>
                              {lastRetiradaReceipt.feeDeductedFromSaldoCents > 0 ? (
                                <p className="font-bold text-[#B83200] lg:text-orange-300">
                                  Foi descontada uma taxa de{' '}
                                  <span className="font-mono-num">
                                    {formatCentsBRL(lastRetiradaReceipt.feeDeductedFromSaldoCents)}
                                  </span>{' '}
                                  no seu saldo.
                                </p>
                              ) : lastRetiradaReceipt.creditToSaldoCents > 0 ? (
                                <p className="font-bold text-emerald-800 lg:text-emerald-200">
                                  +{formatCentsBRL(lastRetiradaReceipt.creditToSaldoCents)} creditado no seu saldo (taxa de{' '}
                                  {formatCentsBRL(lastRetiradaReceipt.taxaLojaCents)} já descontada).
                                </p>
                              ) : null}
                            </>
                          ) : (
                            <p className="font-mono-num">
                              <strong>Pago</strong> · Entrou{' '}
                              <strong className="text-emerald-700 lg:text-emerald-300">
                                {formatCentsBRL(lastRetiradaReceipt.valorLojaCents)}
                              </strong>{' '}
                              no seu saldo.
                            </p>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLastRetiradaReceipt(null)}
                        className="p-1 rounded-lg text-emerald-700 hover:bg-emerald-100 lg:text-emerald-200 lg:hover:bg-white/10 shrink-0 cursor-pointer"
                        aria-label="Fechar resumo da retirada"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {(pedidosViewTab === 'ativos'
                    ? pedidosAtivosOutros
                    : pedidosHistoricoFinalizados
                  ).length === 0 ? (
                    <div className="bg-white border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-500 lg:flex-1 lg:flex lg:flex-col lg:items-center lg:justify-center lg:gap-2.5 lg:bg-transparent lg:border-0 lg:text-white/55 lg:py-12">
                      <PackageCheck className="hidden lg:block w-10 h-10 text-white/35" />
                      <span>
                        {pedidosViewTab === 'ativos'
                          ? 'Nenhum pedido pronto ou em rota por aqui.'
                          : 'Nenhum pedido finalizado no histórico ainda.'}
                      </span>
                    </div>
                  ) : (
                    <div
                      className={
                        pedidosViewTab === 'ativos'
                          ? 'bg-white border border-[#FFD6BA] rounded-2xl divide-y divide-[#FFF0E6] lg:bg-transparent lg:border-0 lg:divide-y-0 lg:space-y-3'
                          : 'bg-white border border-[#FFD6BA] rounded-2xl divide-y divide-[#FFF0E6] lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border-[rgba(255,255,255,0.18)] lg:divide-y-0 lg:space-y-3 lg:p-4 lg:rounded-[20px]'
                      }
                    >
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
                          !p.entregadorId && p.entregadorOrigem === 'PROPRIO';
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
                            className="p-4 space-y-3 hover:bg-[#FFF0E6]/40 lg:bg-[rgba(255,255,255,0.11)] lg:hover:bg-[rgba(255,255,255,0.14)] lg:border lg:border-[rgba(255,255,255,0.18)] lg:rounded-2xl lg:transition-colors"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5">
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2 text-sm">
                                  <span className="font-mono-num font-bold text-[#FF6A00] lg:text-[#FF9E42]">
                                    #{p.id}
                                  </span>
                                  <span className="text-neutral-300 lg:text-white/30">·</span>
                                  <span className="font-semibold text-neutral-900 lg:text-white lg:font-bold">
                                    {p.clienteNome}
                                  </span>
                                  <span className="text-neutral-300 lg:text-white/30">·</span>
                                  <span
                                    className={`text-xs font-bold ${
                                      effectiveStatus === 'ENTREGUE'
                                        ? 'text-emerald-600 lg:text-emerald-300'
                                        : effectiveStatus === 'NAO_DEVOLVIDO'
                                        ? 'text-red-600 lg:text-red-300'
                                        : effectiveStatus === 'DEVOLVIDO'
                                        ? 'text-amber-700 lg:text-amber-300'
                                        : effectiveStatus === 'AGUARDANDO_ENTREGADOR' ||
                                          (effectiveStatus === 'EM_ENTREGA' &&
                                            !isProprio &&
                                            !p.coletadoLojaEm)
                                        ? 'text-amber-600 lg:text-amber-300'
                                        : 'text-[#FF6A00] lg:text-[#FF9E42]'
                                    }`}
                                  >
                                    {formatOrderStatusLabel(effectiveStatus, p)}
                                  </span>
                                  <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md">
                                    Pago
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
                                      PEDIDO ANTIGO · ENTREGA PRÓPRIA
                                    </span>
                                  )}
                                  {p.isBrindeBtm && (
                                    <span className="text-[10px] font-extrabold bg-[#FF6A00] text-white px-2 py-0.5 rounded-md">
                                      🎁 BRINDE BTM · SEM CÓDIGO
                                    </span>
                                  )}
                                  {renderTipoEnderecoBadge(p)}
                                  {p.codigoEntrega && !p.isBrindeBtm && !isProprio && !isRetirada && (
                                    <>
                                      <span className="text-neutral-300 lg:text-white/30">·</span>
                                      <span className="text-xs font-mono-num font-bold bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] lg:bg-[#FF7A00]/20 lg:border-[#FF7A00]/45 lg:text-[#FFD2A6] px-2 py-0.5 rounded-md">
                                        Cód Entrega: {p.codigoEntrega}
                                      </span>
                                    </>
                                  )}
                                </div>
                                <p className="text-[11px] text-neutral-400 lg:text-white/60 mt-1">
                                  {formatDateTime(p.createdAt)}
                                </p>
                                <p className="text-xs text-neutral-500 lg:text-white/85 mt-1 leading-relaxed">
                                  {p.itens
                                    .map(
                                      (i) =>
                                        `${i.qtd}x ${i.nome}${i.montagemEscolha ? ` (${i.montagemEscolha})` : ''}`
                                    )
                                    .join(', ')}
                                </p>
                                {!isCashRetiradaPendingConfirm && (
                                  <p className="text-[11px] font-mono-num text-neutral-600 lg:text-white/75 mt-1">
                                    Loja recebe{' '}
                                    <strong className="text-emerald-700 lg:text-emerald-300">
                                      {formatBRL(p.valorLoja)}
                                    </strong>
                                  </p>
                                )}
                              </div>

                              {!isCashRetiradaPendingConfirm && !isPaidRetiradaPendingConfirm && (
                                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                                  <div className="text-right mr-1">
                                    <p className="font-mono-num font-bold text-sm text-emerald-700 lg:text-emerald-300">
                                      {formatBRL(p.valorLoja)}
                                    </p>
                                    <p className="text-[11px] text-neutral-500 lg:text-white/65">
                                      {p.pagoLoja
                                        ? 'Repasse pago'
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

                                {canGerenciarPedidos ? (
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
                                ) : (
                                  <span className="w-full min-h-[40px] px-3 rounded-xl bg-neutral-100 border border-neutral-200 text-neutral-500 text-xs font-bold inline-flex items-center justify-center">
                                    Sem permissão para gerenciar pedidos
                                  </span>
                                )}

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
                                      Pago · Não cobrar
                                    </span>
                                    <p className="text-xs text-emerald-950 mt-1 font-mono-num">
                                      Loja recebe:{' '}
                                      <strong className="text-emerald-700 text-sm">
                                        {formatCentsBRL(paySummary.valorLojaCents)}
                                      </strong>
                                    </p>
                                  </div>
                                  {canGerenciarPedidos ? (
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
                                              paymentMethodLabel: 'Pago',
                                              cashDueCents: 0,
                                              valorLojaCents: paySummary.valorLojaCents,
                                              feeDeductedFromSaldoCents: 0,
                                              creditToSaldoCents: paySummary.creditToSaldoCents,
                                              taxaLojaCents: paySummary.taxaLojaCents,
                                            });
                                            onNotify?.(
                                              'ok',
                                              `Retirada #${p.id} confirmada! Pago · ${formatCentsBRL(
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
                                        : 'Confirmar Retirada (Pago)'}
                                    </button>
                                  ) : (
                                    <span className="min-h-[36px] px-3 rounded-xl bg-neutral-100 border border-neutral-200 text-neutral-500 text-[11px] font-bold inline-flex items-center">
                                      Sem permissão para gerenciar pedidos
                                    </span>
                                  )}
                                </div>
                              </div>
                            )}

                            <div className="flex flex-wrap items-center gap-2.5">
                              {canGerenciarPedidos &&
                                effectiveStatus === 'PRONTO' &&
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
                                  {canGerenciarPedidos && (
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
                                  )}
                                </>
                              )}

                              {canGerenciarPedidos &&
                                p.status === 'PRONTO' &&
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

                              {canGerenciarPedidos &&
                                p.status === 'EM_ENTREGA' &&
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
                            </div>

                            {renderOrderActionError(p.id)}

                            {Boolean(p.chegouLojaEm) &&
                              !p.coletadoLojaEm &&
                              p.status !== 'ENTREGUE' &&
                              p.status !== 'CANCELADO' &&
                              p.status !== 'REEMBOLSADO' &&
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
                                    {canGerenciarPedidos && (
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
                                    )}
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
                                {p.enderecoEntrega} · <strong className="text-emerald-700">Pago</strong>
                              </div>
                            )}

                            {ent && <DriverAvatarCard entregador={ent} />}

                            {renderClimaProofAndUnlock(p)}

                            {canUsarChat ? (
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
                            ) : (
                              <p className="text-[11px] font-bold text-neutral-500 lg:text-white/60 bg-neutral-100/80 lg:bg-white/5 border border-neutral-200 lg:border-white/10 rounded-xl px-3 py-2 text-center">
                                Sem permissão para usar o chat
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              );

              if (pedidosViewTab === 'historico') {
                return (
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-lg font-extrabold text-[#FF6A00] lg:text-white">
                        Histórico de Pedidos
                      </h2>
                      <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] lg:bg-[#FF7A00] lg:text-white text-xs font-black font-mono-num">
                        {pedidosHistoricoFinalizados.length}
                      </span>
                    </div>
                    {renderProntosOuHistoricoContent()}
                  </section>
                );
              }

              return (
                <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-4 lg:flex-1 lg:min-h-0 lg:items-stretch">
                  {/* Coluna 1: Pedidos Novos */}
                  <section className="space-y-3 lg:space-y-0 lg:flex lg:flex-col lg:min-h-0 lg:overflow-hidden lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border lg:border-[rgba(255,255,255,0.18)] lg:rounded-[20px] lg:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 lg:flex-nowrap lg:px-4 lg:py-3.5 lg:border-b lg:border-white/12 lg:shrink-0">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <h2 className="text-lg lg:text-[15px] font-bold lg:font-extrabold text-[#FF6A00] lg:text-white truncate">
                          Pedidos Novos
                        </h2>
                        <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] lg:bg-[#FF7A00] lg:text-white text-xs font-black font-mono-num shrink-0">
                          {pedidosNovos.length}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                        {pedidosNovos.length > 0 && orderRingMinRemainingMs !== null && (
                          <span className="h-8 lg:h-7 px-3 lg:px-2.5 rounded-xl lg:rounded-lg bg-red-600 text-white text-xs lg:text-[11px] font-extrabold inline-flex items-center gap-1.5 font-mono-num tabular-nums">
                            <Clock className="w-3.5 h-3.5" />
                            Aceite em {formatLojaCountdownMMSS(orderRingMinRemainingMs)}
                          </span>
                        )}
                        {pedidosNovos.length > 0 && (
                          <button
                            type="button"
                            onClick={() => stopLojaOrderBellAlert()}
                            className="h-8 lg:h-7 px-3 lg:px-2.5 rounded-xl lg:rounded-lg bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] lg:bg-white/12 lg:hover:bg-white/20 lg:border-white/20 lg:text-white text-xs lg:text-[11px] font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <BellRing className="w-3.5 h-3.5" />
                            Silenciar campainha
                          </button>
                        )}
                        <span className="text-xs text-neutral-500 lg:hidden">
                          Entregas realizadas pelos entregadores do app BTMFood
                        </span>
                      </div>
                    </div>

                    <div className="lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:p-3.5 btm-pedidos-col-scroll lg:flex lg:flex-col">
                      {pedidosNovos.length === 0 ? (
                        <div className="bg-[#FFF0E6]/60 border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-600 lg:flex-1 lg:flex lg:flex-col lg:items-center lg:justify-center lg:gap-2.5 lg:bg-transparent lg:border-0 lg:text-white/55 lg:py-12">
                          <BellRing className="hidden lg:block w-10 h-10 text-white/35" />
                          <span>Nenhum pedido novo por aqui.</span>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-3">
                          {pedidosNovos.map((p) => {
                            const isRetirada = p.tipoEntrega === 'RETIRADA';
                            return (
                              <div
                                key={p.id}
                                id={`loja-novo-pedido-${p.id}`}
                                className={`bg-white border-2 rounded-2xl p-5 lg:p-4 space-y-4 lg:space-y-3 transition-all lg:bg-[rgba(255,255,255,0.11)] lg:hover:bg-[rgba(255,255,255,0.14)] lg:border ${
                                  highlightedPedidoId === p.id
                                    ? 'border-[#FF6A00] ring-4 ring-[#FF6A00]/45 shadow-lg shadow-[#FF6A00]/20 lg:border-[#FF7A00]'
                                    : 'border-[#FF6A00]/40 shadow-xs lg:border-[rgba(255,255,255,0.20)] lg:shadow-none'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span className="font-mono-num font-bold text-base text-[#FF6A00] lg:text-[#FF9E42]">
                                        Pedido #{p.id}
                                      </span>
                                      <span className="text-neutral-300 lg:text-white/30">·</span>
                                      <span className="text-xs font-bold px-2 py-0.5 rounded-md border text-emerald-800 bg-emerald-100 border-emerald-200">
                                        Pago
                                      </span>
                                      {p.isBrindeBtm && (
                                        <span className="text-xs font-extrabold text-white bg-[#FF6A00] px-2 py-0.5 rounded-md border border-[#EA580C]">
                                          🎁 BRINDE BTM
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
                                        Brinde enviado pelo BTM Food: a loja recebe {formatBRL(p.valorLoja)} normalmente.
                                      </p>
                                    )}
                                    <p className="text-xs text-neutral-600 lg:text-white/75 mt-1">
                                      <strong className="text-neutral-900 lg:text-white font-bold">
                                        Cliente: {p.clienteNome || 'Cliente'}
                                      </strong>{' '}
                                      · {formatDateTime(p.createdAt)}
                                    </p>
                                  </div>
                                  <div className="text-right shrink-0">
                                    <p className="font-mono-num font-bold text-base text-emerald-700 lg:text-emerald-300">
                                      {formatBRL(p.valorLoja)}
                                    </p>
                                    <p className="text-[11px] text-neutral-500 lg:text-white/65">
                                      Você recebe
                                    </p>
                                  </div>
                                </div>

                                <div className="border-t border-b border-[#FFF0E6] lg:border-white/12 py-3 space-y-1">
                                  {p.itens.map((it, idx) => (
                                    <div
                                      key={idx}
                                      className="flex justify-between text-sm text-neutral-700 lg:text-white/90 gap-2"
                                    >
                                      <span>
                                        <strong className="font-mono-num text-[#FF6A00] lg:text-[#FF9E42]">
                                          {it.qtd}x
                                        </strong>{' '}
                                        {it.nome}
                                        {it.montagemEscolha ? (
                                          <span className="block text-[11px] text-[#FF6A00] lg:text-[#FFB067] font-semibold">
                                            Montagem: {it.montagemEscolha}
                                          </span>
                                        ) : null}
                                        {it.pesoKg && it.pesoKg > 0 ? (
                                          <span className="text-[11px] text-neutral-500 lg:text-white/60 ml-1">
                                            ({formatWeightKg(it.pesoKg * it.qtd)})
                                          </span>
                                        ) : null}
                                      </span>
                                      <span className="font-mono-num shrink-0 lg:text-white">
                                        {formatBRL(it.preco * it.qtd)}
                                      </span>
                                    </div>
                                  ))}
                                  <div className="flex flex-wrap items-center gap-2 pt-1">
                                    <p className="text-xs text-neutral-500 lg:text-white/70">
                                      {isRetirada
                                        ? 'Retirada no balcão (sem entrega)'
                                        : `Entrega (${Number(p.distanciaKm ?? 0).toFixed(1)} km): ${p.enderecoEntrega}`}
                                    </p>
                                    {renderTipoEnderecoBadge(p)}
                                  </div>
                                </div>

                                <div className="flex items-center justify-between gap-2 bg-[#FFF0E6] border border-[#FFD6BA] lg:bg-black/25 lg:border-white/15 rounded-xl px-3 py-2.5 text-xs">
                                  <span className="inline-flex items-center gap-1.5 font-bold text-emerald-800 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded-md">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Pago
                                  </span>
                                  <div className="text-right">
                                    <span className="text-neutral-500 lg:text-white/70 mr-1.5">
                                      Loja recebe:
                                    </span>
                                    <strong className="font-mono-num text-sm text-emerald-700 lg:text-emerald-300">
                                      {formatBRL(p.valorLoja)}
                                    </strong>
                                  </div>
                                </div>

                                {renderOrderActionError(p.id)}

                                {!canGerenciarPedidos ? (
                                  <div className="rounded-xl bg-neutral-100 border border-neutral-200 text-neutral-500 lg:bg-white/8 lg:border-white/15 lg:text-white/70 px-3 py-2 text-xs font-bold text-center">
                                    Sem permissão para gerenciar pedidos
                                  </div>
                                ) : isRetirada ? (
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
                                              'APP'
                                            )
                                        )
                                      }
                                      className="w-full sm:flex-1 h-11 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-sm disabled:opacity-50"
                                    >
                                      <Check className="w-4 h-4 shrink-0" />
                                      {orderBusyById[p.id]
                                        ? 'Aceitando...'
                                        : 'ACEITAR PEDIDO'}
                                    </button>
                                  </div>
                                )}

                                {renderClimaProofAndUnlock(p)}

                                {canUsarChat ? (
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
                                ) : (
                                  <p className="text-[11px] font-bold text-neutral-500 lg:text-white/60 bg-neutral-100/80 lg:bg-white/5 border border-neutral-200 lg:border-white/10 rounded-xl px-3 py-2 text-center">
                                    Sem permissão para usar o chat
                                  </p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </section>

                  {/* Coluna 2: Em Preparo */}
                  <section className="space-y-3 lg:space-y-0 lg:flex lg:flex-col lg:min-h-0 lg:overflow-hidden lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border lg:border-[rgba(255,255,255,0.18)] lg:rounded-[20px] lg:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)]">
                    <div className="flex items-center justify-between gap-2 lg:px-4 lg:py-3.5 lg:border-b lg:border-white/12 lg:shrink-0">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <h2 className="text-lg lg:text-[15px] font-bold lg:font-extrabold text-[#FF6A00] lg:text-white truncate">
                          Em Preparo
                        </h2>
                        <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] lg:bg-[#FF7A00] lg:text-white text-xs font-black font-mono-num shrink-0">
                          {pedidosAceitos.length}
                        </span>
                      </div>
                    </div>

                    <div className="lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:p-3.5 btm-pedidos-col-scroll lg:flex lg:flex-col">
                      {pedidosAceitos.length === 0 ? (
                        <div className="bg-[#FFF0E6]/60 border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-600 lg:flex-1 lg:flex lg:flex-col lg:items-center lg:justify-center lg:gap-2.5 lg:bg-transparent lg:border-0 lg:text-white/55 lg:py-12">
                          <ChefHat className="hidden lg:block w-10 h-10 text-white/35" />
                          <span>Nenhum pedido em preparo por aqui.</span>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-3">
                          {pedidosAceitos.map((p) => {
                            const ent = p.entregadorId
                              ? entregadorById[p.entregadorId]
                              : null;
                            const isRetirada = p.tipoEntrega === 'RETIRADA';
                            const isProprio = p.entregadorOrigem === 'PROPRIO';
                            return (
                              <div
                                key={p.id}
                                className="bg-white border border-[#FFD6BA] rounded-2xl p-5 lg:p-4 space-y-4 lg:space-y-3 lg:bg-[rgba(255,255,255,0.11)] lg:hover:bg-[rgba(255,255,255,0.14)] lg:border-[rgba(255,255,255,0.20)] lg:transition-colors"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <ChefHat className="w-4 h-4 text-[#FF6A00] lg:text-[#FF9E42]" />
                                      <span className="font-mono-num font-bold text-[#FF6A00] lg:text-[#FF9E42]">
                                        Pedido #{p.id}
                                      </span>
                                      <span className="text-neutral-300 lg:text-white/30">·</span>
                                      <span className="text-xs font-bold text-[#FF6A00] lg:text-[#FFB067]">
                                        EM PREPARO
                                      </span>
                                      <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md">
                                        Pago
                                      </span>
                                      {isRetirada && (
                                        <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                                          RETIRADA · TAXA R$ 0,00
                                        </span>
                                      )}
                                      {isProprio && !isRetirada && (
                                        <span className="text-[10px] font-extrabold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md">
                                          PEDIDO ANTIGO · ENTREGA PRÓPRIA
                                        </span>
                                      )}
                                      {renderTipoEnderecoBadge(p)}
                                    </div>
                                    <p className="text-xs text-neutral-600 lg:text-white/75 mt-1">
                                      <strong className="text-neutral-900 lg:text-white font-bold">
                                        Cliente: {p.clienteNome || 'Cliente'}
                                      </strong>{' '}
                                      · {formatDateTime(p.createdAt)}
                                    </p>
                                  </div>
                                  <div className="text-right shrink-0">
                                    <span className="font-mono-num font-bold text-emerald-700 lg:text-emerald-300 block">
                                      {formatBRL(p.valorLoja)}
                                    </span>
                                    <span className="text-[10px] text-neutral-500 lg:text-white/65">
                                      Você recebe
                                    </span>
                                  </div>
                                </div>

                                <div className="text-sm text-neutral-700 lg:text-white/90 space-y-1 border-t border-b border-transparent lg:border-white/12 lg:py-2.5">
                                  {p.itens.map((it, idx) => (
                                    <div key={idx}>
                                      <strong className="font-mono-num text-[#FF6A00] lg:text-[#FF9E42]">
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
                                  <div className="bg-[#FFF0E6] border border-[#FF6A00]/40 lg:bg-[#FF7A00]/16 lg:border-[#FF7A00]/35 rounded-xl px-3 py-2 text-xs font-bold text-[#FF6A00] lg:text-[#FFD2A6]">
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
                                      Pedido histórico (entrega própria anterior)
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
                                      <span className="font-bold text-emerald-700">Pago</span>
                                    </p>
                                  </div>
                                )}

                                {ent && <DriverAvatarCard entregador={ent} />}

                                {renderClimaProofAndUnlock(p)}

                                {canUsarChat ? (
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
                                ) : (
                                  <p className="text-[11px] font-bold text-neutral-500 lg:text-white/60 bg-neutral-100/80 lg:bg-white/5 border border-neutral-200 lg:border-white/10 rounded-xl px-3 py-2 text-center">
                                    Sem permissão para usar o chat
                                  </p>
                                )}

                                {renderOrderActionError(p.id)}

                                {!canGerenciarPedidos ? (
                                  <div className="rounded-xl bg-neutral-100 border border-neutral-200 text-neutral-500 lg:bg-white/8 lg:border-white/15 lg:text-white/70 px-3 py-2 text-xs font-bold text-center">
                                    Sem permissão para gerenciar pedidos
                                  </div>
                                ) : !isPedidoLockedByAppDriver(p) ? (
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
                    </div>
                  </section>

                  {/* Coluna 3: Prontos e Em Rota */}
                  <section className="space-y-3 lg:space-y-0 lg:flex lg:flex-col lg:min-h-0 lg:overflow-hidden lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border lg:border-[rgba(255,255,255,0.18)] lg:rounded-[20px] lg:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)]">
                    <div className="flex items-center justify-between gap-2 lg:px-4 lg:py-3.5 lg:border-b lg:border-white/12 lg:shrink-0">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <h2 className="text-lg lg:text-[15px] font-bold lg:font-extrabold text-[#FF6A00] lg:text-white truncate">
                          Prontos & Em Rota
                        </h2>
                        <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] lg:bg-[#FF7A00] lg:text-white text-xs font-black font-mono-num shrink-0">
                          {pedidosAtivosOutros.length}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3 lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:p-3.5 btm-pedidos-col-scroll lg:flex lg:flex-col">
                      {renderProntosOuHistoricoContent()}
                    </div>
                  </section>
                </div>
              );
            })()}
          </>
        )}
          </div>
        </>
      )}
      </div>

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
                  <div className="lg:hidden">
                    <WeatherResponsibilityWarningBox />
                  </div>
                  <div className="hidden lg:flex items-center gap-2.5 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-800">
                    <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>
                      Marque a verdade: o sistema cruza as informações e mentir gera responsabilidade.
                    </span>
                  </div>

                  <div className="lg:hidden rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 text-xs space-y-1">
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
                      <strong>{deleteConfirmPedido.clienteNome}</strong> ({formatBRL(deleteConfirmPedido.valorLoja)}). Essa ação apaga o pedido permanentemente.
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

        {deleteConfirmProduto &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Excluir ${deleteConfirmProduto.nome}`}
              onClick={() => {
                if (!cardapioSaving) setDeleteConfirmProduto(null);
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
                      Excluir produto
                    </h3>
                  </div>
                  <button
                    type="button"
                    disabled={cardapioSaving}
                    onClick={() => setDeleteConfirmProduto(null)}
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
                      O produto <strong>{deleteConfirmProduto.nome}</strong> será removido do cardápio da sua loja.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      disabled={cardapioSaving}
                      onClick={() => setDeleteConfirmProduto(null)}
                      className="h-12 px-4 rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-sm font-extrabold cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      disabled={cardapioSaving}
                      onClick={() => {
                        const target = deleteConfirmProduto;
                        setDeleteConfirmProduto(null);
                        void handleDeleteCardapioItem(target.id, target.nome);
                      }}
                      className="h-12 px-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold disabled:opacity-50 cursor-pointer"
                    >
                      {cardapioSaving ? 'Excluindo...' : 'Sim, excluir'}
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
            customVerify={
              pinGateModal.pinScope === 'colab'
                ? (pin) => verifyLojaColaboradorUserPin(colaboradorId || '', pin)
                : undefined
            }
            customTitle={
              pinGateModal.pinScope === 'colab'
                ? 'PIN de colaborador'
                : undefined
            }
            hideForgotPin={pinGateModal.pinScope === 'colab'}
            lockoutLabelMinutes={pinGateModal.pinScope === 'colab' ? 10 : 5}
            onClose={() => setPinGateModal(null)}
            onForgotPin={() => {
              setPinGateModal(null);
              openAjustesPasswordGate({
                defaultTab: 'senha',
                openForgotPin: true,
              });
            }}
            onSuccess={({ mode }) => {
              const modalData = pinGateModal;
              setPinGateModal(null);
              if (modalData.pinScope !== 'colab') {
                setHasStorePanelPin(true);
              }
              setStorePanelPinLockedUntil(null);
              if (modalData.pinScope !== 'colab') {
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
              }
              if (modalData.targetSection) {
                navigateToSection(modalData.targetSection);
              }
              modalData.afterUnlock?.();
            }}
          />
        )}

        {ajustesPasswordGate &&
          loja &&
          createPortal(
            <div
              className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
              role="dialog"
              aria-modal="true"
              aria-label="Confirmar senha de login para entrar no Perfil da Loja"
              onClick={closeAjustesPasswordGate}
            >
              <div
                className="w-full max-w-md rounded-3xl bg-white border-2 border-[#FFD6BA] shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="bg-gradient-to-r from-[#FF6A00] to-[#FF8A00] px-5 py-4 text-white flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-extrabold truncate">
                      Perfil da Loja · {loja.nome}
                    </h3>
                    <p className="text-xs text-white/90 truncate">
                      Confirme a senha de login da loja
                    </p>
                  </div>
                </div>

                <form
                  onSubmit={(e) => void handleSubmitAjustesPasswordGate(e)}
                  className="p-5 space-y-4"
                >
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Para acessar o Perfil da Loja, digite a <strong>senha de login</strong> da conta desta loja. Se esqueceu seu PIN, dentro de <strong>Trocar senha</strong> você pode redefini-lo.
                  </p>

                  <div>
                    <label className="block text-xs font-bold text-[#FF6A00] mb-1.5">
                      Senha de login da loja
                    </label>
                    <PasswordInput
                      required
                      autoFocus
                      autoComplete="current-password"
                      disabled={ajustesGateBusy}
                      value={ajustesGatePassword}
                      onChange={(e) => {
                        setAjustesGatePassword(e.target.value);
                        if (ajustesGateError) setAjustesGateError(null);
                      }}
                      placeholder="Digite a senha de login da loja"
                      className="w-full h-11 px-3.5 rounded-xl border-2 border-[#FFD6BA] bg-[#FFF8F3] text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00] focus:bg-white"
                    />
                  </div>

                  {ajustesGateError && (
                    <p className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                      {ajustesGateError}
                    </p>
                  )}

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      disabled={ajustesGateBusy}
                      onClick={closeAjustesPasswordGate}
                      className="h-11 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-extrabold cursor-pointer transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={ajustesGateBusy}
                      className="h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-55 text-white text-xs font-extrabold cursor-pointer transition-colors inline-flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <KeyRound className="w-4 h-4 shrink-0" />
                      {ajustesGateBusy ? 'Verificando...' : 'Entrar no Perfil'}
                    </button>
                  </div>
                </form>
              </div>
            </div>,
            document.body
          )}

        {forgotPinModalOpen &&
          loja &&
          createPortal(
            <div
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
              role="dialog"
              aria-modal="true"
              aria-label="Redefinir PIN da loja com senha de login"
              onClick={closeForgotPinModal}
            >
              <div
                className="w-full max-w-md rounded-3xl bg-white border-2 border-[#FFD6BA] shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="bg-gradient-to-r from-[#FF6A00] to-[#FF8A00] px-5 py-4 text-white flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-extrabold truncate">
                      Esqueci meu PIN
                    </h3>
                    <p className="text-xs text-white/90 truncate">
                      Redefinir PIN de {loja.nome} com a senha da loja
                    </p>
                  </div>
                </div>

                <form
                  onSubmit={(e) => void handleSubmitForgotPin(e)}
                  className="p-5 space-y-3.5"
                >
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Confirme a <strong>senha de login da loja</strong> e escolha um novo PIN de 4 números. Qualquer bloqueio temporário do PIN será removido.
                  </p>

                  <div>
                    <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                      Senha de login da loja
                    </label>
                    <PasswordInput
                      required
                      autoFocus
                      autoComplete="current-password"
                      disabled={forgotPinBusy}
                      value={forgotPinPassword}
                      onChange={(e) => {
                        setForgotPinPassword(e.target.value);
                        if (forgotPinError) setForgotPinError(null);
                      }}
                      placeholder="Digite a senha de login da loja"
                      className="w-full h-11 px-3.5 rounded-xl border-2 border-[#FFD6BA] bg-[#FFF8F3] text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                        Novo PIN (4 números)
                      </label>
                      <input
                        type="password"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={4}
                        required
                        autoComplete="new-password"
                        disabled={forgotPinBusy}
                        value={forgotPinNew}
                        onChange={(e) => {
                          setForgotPinNew(e.target.value.replace(/\D/g, '').slice(0, 4));
                          if (forgotPinError) setForgotPinError(null);
                        }}
                        placeholder="0000"
                        className="w-full h-11 px-3 rounded-xl border-2 border-[#FFD6BA] bg-[#FFF8F3] text-center text-lg font-black font-mono-num tracking-[0.25em] text-neutral-900 focus:outline-none focus:border-[#FF6A00] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                        Confirmar novo PIN
                      </label>
                      <input
                        type="password"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={4}
                        required
                        autoComplete="new-password"
                        disabled={forgotPinBusy}
                        value={forgotPinConfirm}
                        onChange={(e) => {
                          setForgotPinConfirm(
                            e.target.value.replace(/\D/g, '').slice(0, 4)
                          );
                          if (forgotPinError) setForgotPinError(null);
                        }}
                        placeholder="0000"
                        className="w-full h-11 px-3 rounded-xl border-2 border-[#FFD6BA] bg-[#FFF8F3] text-center text-lg font-black font-mono-num tracking-[0.25em] text-neutral-900 focus:outline-none focus:border-[#FF6A00] focus:bg-white"
                      />
                    </div>
                  </div>

                  {forgotPinError && (
                    <p className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                      {forgotPinError}
                    </p>
                  )}

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      disabled={forgotPinBusy}
                      onClick={closeForgotPinModal}
                      className="h-11 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-extrabold cursor-pointer transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={forgotPinBusy}
                      className="h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-55 text-white text-xs font-extrabold cursor-pointer transition-colors shadow-xs"
                    >
                      {forgotPinBusy ? 'Salvando PIN...' : 'Salvar novo PIN'}
                    </button>
                  </div>
                </form>
              </div>
            </div>,
            document.body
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

        {alertNewPedidos.length > 0 &&
          createPortal(
            <div
              className="pointer-events-none fixed inset-x-3 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:left-auto sm:right-5 sm:bottom-5 sm:w-[348px] z-[9990] flex justify-center sm:justify-end"
              role="status"
              aria-live="polite"
            >
              <div className="pointer-events-auto w-full max-w-[380px] sm:max-w-none bg-white border-2 border-[#FF6A00] rounded-2xl shadow-2xl shadow-[#FF6A00]/25 overflow-hidden flex items-stretch">
                <button
                  type="button"
                  onClick={handleOpenNewOrderFromAlert}
                  className="flex-1 min-w-0 p-3.5 text-left flex items-center gap-3 hover:bg-[#FFF6EE] active:bg-[#FFEDE0] transition-colors cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#FF6A00] text-white flex items-center justify-center shrink-0 shadow-sm btm-bell-blink">
                    <BellRing className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-extrabold text-[#FF6A00] leading-tight">
                      {alertNewPedidos.length === 1
                        ? 'Novo pedido!'
                        : `${alertNewPedidos.length} novos pedidos!`}
                    </p>
                    <p className="text-xs font-extrabold text-neutral-900 font-mono-num truncate mt-0.5">
                      {alertNewPedidos.length === 1
                        ? `Pedido #${alertNewPedidos[0].id}`
                        : `Mais recente #${alertNewPedidos[0].id} · ${alertNewPedidos
                            .slice(0, 4)
                            .map((o) => `#${o.id}`)
                            .join(', ')}${alertNewPedidos.length > 4 ? '…' : ''}`}
                    </p>
                    <p className="text-[11px] font-semibold text-neutral-500 mt-0.5">
                      Clique para abrir direto em Pedidos
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={handleDismissNewOrderAlert}
                  aria-label="Fechar alerta de novo pedido"
                  title="Fechar"
                  className="w-10 shrink-0 border-l border-[#FFE2CC] text-neutral-500 hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>,
            document.body
          )}

        <EmailVerificationModal
          pending={pendingVerify}
          busy={busy}
          onClose={() => setPendingVerify(null)}
          onVerifyCode={onVerifyEmailCode}
          onResendCode={onResendEmailCode}
        />

        {confirmSignOutOpen &&
          onSignOut &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="loja-confirm-signout-title"
              onClick={() => setConfirmSignOutOpen(false)}
              className="fixed inset-0 z-[10050] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm rounded-2xl bg-white border border-[#FFD6BA] shadow-2xl p-6 space-y-5"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center shrink-0">
                    <LogOut className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3
                      id="loja-confirm-signout-title"
                      className="text-base font-extrabold text-neutral-900 leading-snug"
                    >
                      Quer sair da sua conta?
                    </h3>
                    <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                      Você precisará entrar novamente para acessar o painel da loja.
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmSignOutOpen(false)}
                    className="h-10 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmSignOutOpen(false);
                      void onSignOut();
                    }}
                    className="h-10 px-5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold transition-colors cursor-pointer"
                  >
                    Sair
                  </button>
                </div>
              </div>
            </div>,
            document.body
          )}
    </div>
  );
};

const LojaQuickTipsSection: React.FC<{ variant?: 'default' | 'glass' }> = ({
  variant = 'default',
}) => {
  const isGlass = variant === 'glass';
  const cardClass = isGlass
    ? 'bg-[rgba(15,15,15,0.55)] backdrop-blur-[14px] border border-[rgba(255,255,255,0.18)] rounded-[20px] p-5 xl:p-6 shadow-[0_10px_28px_-8px_rgba(0,0,0,0.35)] hover:shadow-[0_16px_34px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 flex flex-col gap-3 transition-all duration-300 ease-out'
    : 'bg-white/82 hover:bg-white/92 backdrop-blur-md border border-white/60 rounded-2xl p-4 xl:p-5 shadow-lg shadow-black/15 flex flex-col gap-2.5 transition-colors';
  const numberClass = isGlass
    ? 'text-xs font-black text-[#FF7A00] font-mono-num tabular-nums tracking-wider'
    : 'text-xs font-bold text-[#CC5200] font-mono-num tabular-nums';
  const iconWrapClass = isGlass
    ? 'w-11 h-11 rounded-full bg-[rgba(255,122,0,0.18)] text-[#FF7A00] flex items-center justify-center shrink-0'
    : 'w-8 h-8 rounded-xl bg-[#FFF3EA]/90 text-[#E55F00] flex items-center justify-center shrink-0';
  const iconClass = isGlass ? 'w-5 h-5' : 'w-[17px] h-[17px]';
  const titleClass = isGlass
    ? 'text-[17px] font-extrabold text-white leading-snug'
    : 'text-[15px] font-extrabold text-neutral-900 leading-snug';
  const bodyClass = isGlass
    ? 'text-[13.5px] text-[rgba(255,255,255,0.85)] leading-[1.6] mt-1.5'
    : 'text-[13px] text-neutral-700 leading-relaxed mt-1';

  return (
    <section aria-label="Dicas rápidas para sua loja" className="space-y-3.5">
      <div className="flex items-end justify-between gap-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
        <div>
          <h3 className="text-lg xl:text-xl font-extrabold text-white tracking-tight leading-tight">
            Dicas rápidas para vender melhor
          </h3>
          <p className="text-sm text-white/85 mt-0.5">
            Cuidados simples do dia a dia usando os recursos já disponíveis no app
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-3 gap-3.5 xl:gap-4">
        <article className={cardClass}>
          <div className="flex items-center justify-between gap-3">
            <span className={numberClass}>01.</span>
            <div className={iconWrapClass}>
              <Camera className={iconClass} />
            </div>
          </div>
          <div>
            <h4 className={titleClass}>Foto boa vende mais</h4>
            <p className={bodyClass}>
              No Cardápio, coloque fotos claras e bem enquadradas dos pratos. Imagens reais despertam o apetite e ajudam o cliente a escolher mais rápido.
            </p>
          </div>
        </article>

        <article className={cardClass}>
          <div className="flex items-center justify-between gap-3">
            <span className={numberClass}>02.</span>
            <div className={iconWrapClass}>
              <UtensilsCrossed className={iconClass} />
            </div>
          </div>
          <div>
            <h4 className={titleClass}>Mantenha o cardápio atualizado</h4>
            <p className={bodyClass}>
              Revise preços, descrições e produtos disponíveis no Cardápio sempre que mudar algo. Isso evita cancelamentos e mantém a vitrine confiável.
            </p>
          </div>
        </article>

        <article className={cardClass}>
          <div className="flex items-center justify-between gap-3">
            <span className={numberClass}>03.</span>
            <div className={iconWrapClass}>
              <ShoppingBag className={iconClass} />
            </div>
          </div>
          <div>
            <h4 className={titleClass}>Monte combos no cardápio</h4>
            <p className={bodyClass}>
              Cadastre um produto já reunindo lanche, acompanhamento e bebida em uma única opção. Combos facilitam a decisão e aumentam o valor do pedido.
            </p>
          </div>
        </article>

        <article className={cardClass}>
          <div className="flex items-center justify-between gap-3">
            <span className={numberClass}>04.</span>
            <div className={iconWrapClass}>
              <Clock className={iconClass} />
            </div>
          </div>
          <div>
            <h4 className={titleClass}>Confira o horário de funcionamento</h4>
            <p className={bodyClass}>
              Deixe os dias e horários ajustados na aba Horário da Loja para abrir e fechar no período certo, sem frustrar quem procura seu delivery.
            </p>
          </div>
        </article>

        <article className={cardClass}>
          <div className="flex items-center justify-between gap-3">
            <span className={numberClass}>05.</span>
            <div className={iconWrapClass}>
              <BellRing className={iconClass} />
            </div>
          </div>
          <div>
            <h4 className={titleClass}>Responda os pedidos rápido</h4>
            <p className={bodyClass}>
              Fique atento ao alerta sonoro na aba Pedidos e aceite assim que chegar. Responder no prazo evita a pausa automática e melhora a experiência do cliente.
            </p>
          </div>
        </article>

        <article className={cardClass}>
          <div className="flex items-center justify-between gap-3">
            <span className={numberClass}>06.</span>
            <div className={iconWrapClass}>
              <CloudSun className={iconClass} />
            </div>
          </div>
          <div>
            <h4 className={titleClass}>Acompanhe clima e repasses</h4>
            <p className={bodyClass}>
              Consulte o Clima Sincronizado para se preparar em dias de chuva ou calor e acompanhe seus valores a receber e pagos na aba Financeiro.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};

const LOJA_PUBLIC_HEADLINES = [
  'Sua loja vendendo mais, todo dia',
  'Pedido chegou, dinheiro entrou',
  'Cardápio bonito, cliente com fome',
  'Quem responde rápido, vende mais',
  'Sua vitrine aberta para a cidade toda',
  'Cadastre-se já e amplie seus negócios',
  'Hoje é dia de vender bem',
  'Sua loja no bolso do cliente',
  'Mais pedidos, menos complicação',
  'Transforme cada pedido em cliente fiel',
] as const;

export const LojaPublicWelcomeScreen: React.FC<{ onEnterLogin: () => void }> = ({
  onEnterLogin,
}) => {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [headlineVisible, setHeadlineVisible] = useState(true);

  useEffect(() => {
    let swapTimer: number | null = null;
    const interval = window.setInterval(() => {
      setHeadlineVisible(false);
      swapTimer = window.setTimeout(() => {
        setHeadlineIndex((prev) => (prev + 1) % LOJA_PUBLIC_HEADLINES.length);
        setHeadlineVisible(true);
      }, 450);
    }, 5000);
    return () => {
      window.clearInterval(interval);
      if (swapTimer !== null) {
        window.clearTimeout(swapTimer);
      }
    };
  }, []);

  return (
    <div className="hidden lg:block relative min-h-screen w-full overflow-hidden bg-[#23140B]">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#3A1E0C] via-[#6B3310] to-[#B44D00]"
      >
        <img
          src={lojaWelcomeHero}
          alt=""
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[55%_55%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/38 to-black/78" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/58 via-black/22 to-black/15" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col justify-between pt-6 pb-6 px-8 xl:px-10 gap-10">
        <div className="flex items-center justify-end drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
          <button
            type="button"
            onClick={onEnterLogin}
            className="shrink-0 h-10 px-6 rounded-xl text-sm font-black tracking-wide inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap shadow-xl shadow-black/30 bg-white/95 hover:bg-[#FFF3EA] text-[#E55F00] border border-white/80"
          >
            <LogIn className="w-4 h-4 text-[#E55F00] shrink-0" />
            <span>Entrar</span>
          </button>
        </div>

        <section
          aria-label="Boas-vindas ao BTMFood"
          className="flex-1 flex flex-col justify-center py-6 max-w-[680px] drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]"
        >
          <p className="text-xs font-semibold text-white/90 tracking-wide">
            BTMFood para seus negócios
          </p>
          <h1
            aria-live="polite"
            className={`text-3xl xl:text-[42px] font-extrabold text-white tracking-tight leading-[1.12] mt-2 min-h-[2.3em] [text-wrap:balance] transition-all duration-500 ease-in-out motion-reduce:transition-none motion-reduce:transform-none ${
              headlineVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-1.5'
            }`}
          >
            {LOJA_PUBLIC_HEADLINES[headlineIndex]}
          </h1>
          <p className="text-sm xl:text-[16px] text-white/92 leading-relaxed mt-3 max-w-[540px]">
            Acompanhe seus pedidos, atualize o cardápio e gerencie sua loja pelo painel BTMFood.
          </p>
        </section>

        <LojaQuickTipsSection />
      </div>
    </div>
  );
};
