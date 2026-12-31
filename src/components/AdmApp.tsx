import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import admMobileBg from '../assets/images/adm_mobile_bg_1798078834800.jpg';
import admPainelHeroImg from '../assets/images/adm_painel_hero.webp';
import admCardLojasImg from '../assets/images/adm_card_lojas.webp';
import admCardEntregadoresImg from '../assets/images/adm_card_entregadores.webp';
import admCardClientesImg from '../assets/images/adm_card_clientes.webp';
import admCardPedidosImg from '../assets/images/adm_card_pedidos.webp';
import admCardPendenciasImg from '../assets/images/adm_card_pendencias.webp';
import marketingPromocoesBg from '../assets/images/marketing_promocoes_bg.webp';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bell,
  BellRing,
  Briefcase,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  DollarSign,
  Download,
  Eye,
  EyeOff,
  FileText,
  Gift,
  Headset,
  IdCard,
  Images,
  KeyRound,
  Landmark,
  LayoutDashboard,
  Lock,
  Mail,
  Map as MapIcon,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  Motorbike,
  Plus,
  Printer,
  QrCode,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Tag,
  TicketPercent,
  Trash2,
  Unlock,
  UserCheck,
  Users,
  Volume2,
  Wallet,
  X,
} from 'lucide-react';
import {
  playLojaRestaurantBellTest,
  stopLojaOrderBellAlert,
} from '../lib/lojaOrderBellAudio.ts';
import {
  playDriverAlertTest,
  stopDriverAlert,
} from '../lib/driverAlertAudio.ts';
import { QRCodeSVG } from 'qrcode.react';
import { AdmCadastrosTab } from './AdmCadastrosTab.tsx';
import { AdmBrindesTab } from './adm/AdmBrindesTab.tsx';
import { AdmStuckOrdersSafetyNet } from './adm/AdmStuckOrdersSafetyNet.tsx';
import {
  CepAddressInput,
  geocodeBrazilianAddressClient,
} from './CepAddressFields.tsx';
import { AddressPinMap, PinCoords } from './AddressPinMap.tsx';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../lib/firebase.ts';
import {
  ACCOUNT_NOT_FOUND_FOR_RESET_MSG,
  checkRegisteredAccountForPasswordReset,
  PASSWORD_RESET_LINK_SENT_MSG,
} from '../lib/firestore-account-lookup.ts';
import { isAiStudioEditMode } from '../lib/runtime-mode.ts';
import {
  formatGpsElapsed,
  getEffectiveDriverStatus,
  isDriverHeartbeatFresh,
  isValidNonZeroCoords,
} from '../lib/geo-validation.ts';
import {
  ALEGRE_ES_CENTER,
  ADM_SIDEBAR_TABS,
  MARKETING_PROMOCOES_TABS,
  type MarketingPromocoesTab,
  AdmSidebarTab,
  BootstrapData,
  Cliente,
  Colaborador,
  DEFAULT_TRANSITO_MENSAGENS,
  DRIVER_VEHICLE_OPTIONS,
  DriverVehicleType,
  Entregador,
  FeedbackItem,
  GiftCardBtm,
  LEGACY_ATENDIMENTOS_TABS,
  Loja,
  MercadoPagoConfigSummary,
  MercadoPagoMode,
  MercadoPagoPublicConfig,
  MercadoPagoTestPixResult,
  Pedido,
  SOCIO_PERMISSION_TABS,
  STORE_CATEGORY_PRESETS,
  Socio,
  SocioCidadeRegra,
  evaluatePedidoTravado,
  formatBRL,
  formatDateTime,
  formatOrderStatusLabel,
  generateRandomBtmPixKey,
  getCaixaProfitAdjustmentCents,
  getDevolucaoNetProfitImpactCents,
  getDevolucaoUnrecoveredLossCents,
  getPlatformPixConfig,
  getVehicleMaxKm,
  isEmailLikePixKey,
  isPedidoConfirmedPaid,
  isPedidoRevenueRealized,
  isSameDay,
  maskCpf,
  maskCpfOrCnpj,
  maskMercadoPagoCredentialDisplay,
  parseCaixaMovimentacoes,
  parseCaixaResetAtMs,
  parseDriverVehicleChangeRequests,
  parseGfoodPlatformRules,
  parseGiftCardsBtm,
  toCents,
  validateAdultBirthDate,
  validateMercadoPagoPublicKeyInput,
  validateMercadoPagoTokenInput,
  validateStrongPassword,
} from '../types/btm.ts';
import { CustomPortalSessionInfo } from '../context/AuthContext.tsx';
import { AdmSpecialCouponsTab } from './adm/AdmSpecialCouponsTab.tsx';
import { AdmCarouselAdsTab } from './adm/AdmCarouselAdsTab.tsx';
import { BirthDateAgeFields, PasswordInput } from './PortalChrome.tsx';
import { AdmEditableTermsSection } from './AdmEditableTermsSection.tsx';
import { AdmLiveMap } from './AdmLiveMap.tsx';
import { AdmCaixaTab } from './AdmCaixaTab.tsx';
import {
  AdmAtendimentosTab,
  type AtendimentosSection,
} from './AdmAtendimentosTab.tsx';
import { AdmAjustesTab } from './AdmAjustesTab.tsx';
import { AdmFinanceiroTab } from './AdmFinanceiroTab.tsx';
import { AdmFeedbacksTab } from './adm/AdmFeedbacksTab.tsx';
import {
  EMPTY_MAINTENANCE_CONFIG,
  type MaintenanceConfig,
} from '../lib/maintenance-regions.ts';
import { writePersistentBootstrapCache } from '../lib/offline-sync.ts';

export interface AdmAppProps {
  data: BootstrapData;
  busy: boolean;
  admNome: string;
  customSession?: CustomPortalSessionInfo | null;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  menuSignal?: {
    type: 'ADM_HOME' | 'PERFIL' | 'PEDIDOS' | 'ENDERECO';
    tick: number;
  } | null;
  autoMoveOnline?: boolean;
  onToggleAutoMove?: () => void;
  maintenanceConfig?: MaintenanceConfig;
  onMaintenanceConfigChange?: (next: MaintenanceConfig) => void;
  onRefresh: () => Promise<void>;
  onNotify: (type: 'ok' | 'err', text: string) => void;
}

const TAB_ICON_MAP: Record<AdmSidebarTab, React.ReactNode> = {
  'Meu Painel': <LayoutDashboard className="w-4 h-4 shrink-0" />,
  Atendimentos: <Headset className="w-4 h-4 shrink-0" />,
  Cadastros: <IdCard className="w-4 h-4 shrink-0" />,
  Caixa: <Wallet className="w-4 h-4 shrink-0" />,
  Financeiro: <Landmark className="w-4 h-4 shrink-0" />,
  'Cupom e Avisos': <Tag className="w-4 h-4 shrink-0" />,
  'Cupom Especial': <Sparkles className="w-4 h-4 shrink-0" />,
  'Carrossel Publicidade': <Images className="w-4 h-4 shrink-0" />,
  'Cartões Presente BTM': <Gift className="w-4 h-4 shrink-0" />,
  Sócios: <Briefcase className="w-4 h-4 shrink-0" />,
  Colaboradores: <UserCheck className="w-4 h-4 shrink-0" />,
  Registros: <FileText className="w-4 h-4 shrink-0" />,
  Feedbacks: <Star className="w-4 h-4 shrink-0" />,
  Map: <MapIcon className="w-4 h-4 shrink-0" />,
  Ajustes: <Settings className="w-4 h-4 shrink-0" />,
};

type AdmMenuEntry = AdmSidebarTab | 'Marketing e Promoções';

const MARKETING_CARD_META: Record<
  MarketingPromocoesTab,
  { description: string; badge: string; iconBg: string }
> = {
  'Cupom e Avisos': {
    description:
      'Crie cupons segmentados por cidade ou loja e dispare avisos nos sininhos dos apps.',
    badge: 'Cupons e notificações',
    iconBg: 'from-[#FF8A33] to-[#FF6A00]',
  },
  'Cupom Especial': {
    description:
      'Emita cupons exclusivos de uso único para campanhas e clientes selecionados.',
    badge: 'Uso único',
    iconBg: 'from-[#FB923C] to-[#EA580C]',
  },
  'Carrossel Publicidade': {
    description:
      'Gerencie os banners rotativos de publicidade exibidos no início do app Cliente.',
    badge: 'Banners do app',
    iconBg: 'from-[#F97316] to-[#C2410C]',
  },
  'Cartões Presente BTM': {
    description:
      'Gere códigos exclusivos de 9 dígitos para vender ou presentear saldo no BTMFood.',
    badge: 'Códigos de 9 dígitos',
    iconBg: 'from-[#FF7A1A] to-[#D94F00]',
  },
};

function normText(v: string | null | undefined): string {
  return String(v ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

function getCityDotClass(cidade: string | null | undefined): string {
  const n = normText(cidade);
  if (n === 'irupi') return 'bg-[#FF6A00]';
  if (n === 'iuna') return 'bg-emerald-500';
  return 'bg-blue-500';
}

function isCityAllowedForSocio(
  lockedCity: string,
  candidateCity: string | null | undefined
): boolean {
  if (!lockedCity) return true;
  const nLocked = normText(lockedCity);
  const nCand = normText(candidateCity);
  if (!nLocked) return true;
  return Boolean(
    nCand &&
      (nCand === nLocked || nCand.includes(nLocked) || nLocked.includes(nCand))
  );
}

function onlyDigits(v: string | null | undefined): string {
  return String(v ?? '').replace(/\D/g, '');
}

function inferCityFromText(text: string | null | undefined): string {
  const raw = String(text ?? '').trim();
  if (!raw) return '';
  const parts = raw.split(/[-–,/]/).map((p) => p.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return parts[parts.length - 1].length <= 3 && parts.length >= 3
      ? parts[parts.length - 2]
      : parts[parts.length - 1];
  }
  return raw;
}

function getPedidoCidade(p: Pedido, loja?: Loja): string {
  if (loja?.cidade?.trim()) return loja.cidade.trim();
  return inferCityFromText(p.enderecoEntrega) || '-';
}

export const AdmApp: React.FC<AdmAppProps> = ({
  data,
  busy,
  admNome,
  customSession,
  apiFetch,
  menuSignal,
  autoMoveOnline = false,
  onToggleAutoMove = () => {},
  maintenanceConfig = EMPTY_MAINTENANCE_CONFIG,
  onMaintenanceConfigChange = () => {},
  onRefresh,
  onNotify,
}) => {
  const isSocio = Boolean(customSession?.isSocio);
  const isMainAdmin = Boolean(
    customSession &&
      customSession.portal === 'ADM' &&
      customSession.isAdmin &&
      !isSocio
  );
  const lockedCity = isSocio ? String(customSession?.cidadeTravada ?? '').trim() : '';

  const allowedTabs = useMemo<AdmSidebarTab[]>(() => {
    if (isMainAdmin) {
      return [...ADM_SIDEBAR_TABS];
    }
    const rawPerms = customSession?.permissoes ?? [];
    const perms = new Set<string>(rawPerms);
    if (
      LEGACY_ATENDIMENTOS_TABS.some((legacy) => perms.has(legacy))
    ) {
      perms.add('Atendimentos');
    }
    if (isSocio) {
      const filtered = SOCIO_PERMISSION_TABS.filter((tab) => perms.has(tab));
      return filtered.length > 0 ? filtered : ['Meu Painel'];
    }
    const filtered = ADM_SIDEBAR_TABS.filter(
      (tab) =>
        tab !== 'Caixa' &&
        tab !== 'Financeiro' &&
        tab !== 'Ajustes' &&
        tab !== 'Feedbacks' &&
        perms.has(tab)
    );
    return filtered.length > 0 ? filtered : ['Meu Painel'];
  }, [customSession, isMainAdmin, isSocio]);

  const allowedMarketingTabs = useMemo<MarketingPromocoesTab[]>(() => {
    return MARKETING_PROMOCOES_TABS.filter((t) => allowedTabs.includes(t));
  }, [allowedTabs]);

  const sidebarMenuItems = useMemo<AdmMenuEntry[]>(() => {
    const marketingSet = new Set<string>(MARKETING_PROMOCOES_TABS);
    const items: AdmMenuEntry[] = [];
    let addedMarketing = false;
    for (const tab of allowedTabs) {
      if (marketingSet.has(tab)) {
        if (!addedMarketing) {
          items.push('Marketing e Promoções');
          addedMarketing = true;
        }
        continue;
      }
      items.push(tab);
    }
    return items;
  }, [allowedTabs]);

  const [activeTab, setActiveTab] = useState<AdmSidebarTab>(
    () => allowedTabs[0] ?? 'Meu Painel'
  );
  const [marketingHubOpen, setMarketingHubOpen] = useState(false);
  const [brindesOpen, setBrindesOpen] = useState(false);
  const [cupomAvisosSection, setCupomAvisosSection] = useState<'BOTH' | 'CUPONS' | 'AVISOS'>('BOTH');
  const [ajustesUnlocked, setAjustesUnlocked] = useState(false);
  const [ajustesPwdModalOpen, setAjustesPwdModalOpen] = useState(false);
  const [ajustesPendingMobileOpen, setAjustesPendingMobileOpen] = useState(false);
  const [ajustesPwdInput, setAjustesPwdInput] = useState('');
  const [ajustesPwdError, setAjustesPwdError] = useState<string | null>(null);
  const [ajustesPwdBusy, setAjustesPwdBusy] = useState(false);
  const [atendimentosResetTick, setAtendimentosResetTick] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileTabOpen, setMobileTabOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement | null>(null);
  const [actionBusy, setActionBusy] = useState(false);

  const isMarketingSubTab = useMemo(
    () =>
      (MARKETING_PROMOCOES_TABS as readonly string[]).includes(activeTab),
    [activeTab]
  );

  const handleSelectAdmMenuEntry = useCallback(
    (entry: AdmMenuEntry, fromMobile: boolean) => {
      if (entry === 'Marketing e Promoções') {
        setMarketingHubOpen(true);
        setBrindesOpen(false);
        setSidebarOpen(false);
        if (fromMobile) {
          setMobileTabOpen(true);
        }
        window.scrollTo({ top: 0 });
        return;
      }
      if (entry === 'Ajustes' && !ajustesUnlocked) {
        setAjustesPendingMobileOpen(fromMobile);
        setAjustesPwdInput('');
        setAjustesPwdError(null);
        setAjustesPwdModalOpen(true);
        setSidebarOpen(false);
        return;
      }
      if (entry === 'Atendimentos') {
        setAtendimentosResetTick((t) => t + 1);
      }
      setMarketingHubOpen(false);
      setBrindesOpen(false);
      setActiveTab(entry);
      setSidebarOpen(false);
      if (fromMobile) {
        setMobileTabOpen(true);
        window.scrollTo({ top: 0 });
      }
    },
    [ajustesUnlocked]
  );

  const handleUnlockAjustesSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAjustesPwdError(null);
    if (!ajustesPwdInput.trim()) {
      setAjustesPwdError('Digite a senha do administrador.');
      return;
    }
    setAjustesPwdBusy(true);
    try {
      await apiFetch('/api/adm/verify-login-password', {
        method: 'POST',
        body: JSON.stringify({ password: ajustesPwdInput }),
      });
      setAjustesUnlocked(true);
      setAjustesPwdModalOpen(false);
      setAjustesPwdInput('');
      setAjustesPwdError(null);
      setActiveTab('Ajustes');
      if (ajustesPendingMobileOpen) {
        setMobileTabOpen(true);
        window.scrollTo({ top: 0 });
      }
    } catch (err: unknown) {
      setAjustesPwdError(
        err instanceof Error ? err.message : 'Senha do administrador incorreta.'
      );
    } finally {
      setAjustesPwdBusy(false);
    }
  };

  // Fecha o Menu ADM automaticamente ao clicar/tocar fora dele ou pressionar Esc
  useEffect(() => {
    if (!sidebarOpen) return;

    const handleOutsideClick = (ev: MouseEvent | TouchEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(ev.target as Node)
      ) {
        setSidebarOpen(false);
      }
    };
    const handleKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        setSidebarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [sidebarOpen]);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [presenceNowMs, setPresenceNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setPresenceNowMs(Date.now());
      }
    }, 10_000);
    return () => window.clearInterval(id);
  }, []);

  // Sync active tab if allowedTabs changes
  useEffect(() => {
    if (!allowedTabs.includes(activeTab)) {
      setActiveTab(allowedTabs[0] ?? 'Meu Painel');
    }
  }, [allowedTabs, activeTab]);

  const lastProcessedMenuTickRef = useRef<number | null>(null);

  // Listen to header casinha (ADM_HOME) and 3-dots menu signal (PERFIL)
  useEffect(() => {
    if (!menuSignal || menuSignal.tick <= 0) return;
    if (lastProcessedMenuTickRef.current === menuSignal.tick) return;
    lastProcessedMenuTickRef.current = menuSignal.tick;
    if (menuSignal.type === 'PERFIL') {
      setProfileModalOpen(true);
      return;
    }
    if (menuSignal.type === 'ADM_HOME') {
      setMarketingHubOpen(false);
      setBrindesOpen(false);
      setActiveTab(allowedTabs.includes('Meu Painel') ? 'Meu Painel' : allowedTabs[0]);
      setMobileTabOpen(false);
      setProfileModalOpen(false);
      setAddLojaOpen(false);
      setLojaGearId(null);
      setAddDriverOpen(false);
      setFinalizeOrderOpen(false);
      setDriverGearId(null);
      setUnreserveConfirmDriver(null);
      setEditingSocio(null);
      setClientGearId(null);
      setClientCouponTarget(null);
      setDeleteEntityTarget(null);
      setEditPermsColab(null);
      setNotifyTargetModal(null);
      setPwdModal(null);
      setTempPwdDialog(null);
    }
  }, [menuSignal?.type, menuSignal?.tick, allowedTabs]);

  // ADM master password state
  const [admPasswordConfigured, setAdmPasswordConfigured] = useState<boolean | null>(
    null
  );
  const [financeUnlocked, setFinanceUnlocked] = useState(false);
  const [repasseSyncTick, setRepasseSyncTick] = useState(0);
  const handleRepasseChanged = useCallback(() => {
    setRepasseSyncTick((n) => n + 1);
    void onRefresh();
  }, [onRefresh]);
  const [financeUnlockPassword, setFinanceUnlockPassword] = useState('');
  const [newAdmMasterPassword, setNewAdmMasterPassword] = useState('');
  const [confirmAdmMasterPassword, setConfirmAdmMasterPassword] = useState('');
  const [changeAdmCurrentPwd, setChangeAdmCurrentPwd] = useState('');
  const [changeAdmNewPwd, setChangeAdmNewPwd] = useState('');

  const [admPasswordEmail, setAdmPasswordEmail] = useState('beto.maced@gmail.com');
  const [admPasswordLoading, setAdmPasswordLoading] = useState(false);
  const [configCurrentAdmPwd, setConfigCurrentAdmPwd] = useState('');
  const [configNewAdmPwd, setConfigNewAdmPwd] = useState('');
  const [configConfirmAdmPwd, setConfigConfirmAdmPwd] = useState('');
  const [configTabUnlocked, setConfigTabUnlocked] = useState(false);
  const [configUnlockPassword, setConfigUnlockPassword] = useState('');
  const [configUnlockError, setConfigUnlockError] = useState<string | null>(null);
  const [configUnlockInfo, setConfigUnlockInfo] = useState<string | null>(null);
  const [configUnlockBusy, setConfigUnlockBusy] = useState(false);
  const [configForgotOpen, setConfigForgotOpen] = useState(false);
  const [configForgotStep, setConfigForgotStep] = useState<'request' | 'confirm'>('request');
  const [configForgotEmail, setConfigForgotEmail] = useState('');
  const [configForgotCode, setConfigForgotCode] = useState('');
  const [configForgotInfo, setConfigForgotInfo] = useState<string | null>(null);
  const [configForgotNewPwd, setConfigForgotNewPwd] = useState('');
  const [configForgotConfirmPwd, setConfigForgotConfirmPwd] = useState('');
  const [configChangeEmailCode, setConfigChangeEmailCode] = useState('');
  const [configChangeCodeSentMsg, setConfigChangeCodeSentMsg] = useState<string | null>(null);
  const [configChangeSendingCode, setConfigChangeSendingCode] = useState(false);
  const [configForgotError, setConfigForgotError] = useState<string | null>(null);
  const [configForgotBusy, setConfigForgotBusy] = useState(false);

  const refreshAdmPasswordStatus = useCallback(async () => {
    try {
      const res = await apiFetch<{ configured: boolean }>('/api/adm/password-status');
      setAdmPasswordConfigured(Boolean(res.configured));
    } catch {
      setAdmPasswordConfigured(null);
    }
  }, [apiFetch]);

  const loadAdmPasswordConfig = useCallback(async () => {
    if (!isMainAdmin) return;
    setAdmPasswordLoading(true);
    try {
      const res = await apiFetch<{
        configured: boolean;
        admEmail: string;
      }>('/api/adm/password-config');
      setAdmPasswordConfigured(Boolean(res.configured));
      if (res.admEmail) setAdmPasswordEmail(res.admEmail);
    } catch {
      // ignore
    } finally {
      setAdmPasswordLoading(false);
    }
  }, [apiFetch, isMainAdmin]);

  // Mercado Pago (Modo Teste / Modo Real + Public Keys + Access Tokens criptografados no servidor)
  const [mpConfig, setMpConfig] = useState<MercadoPagoConfigSummary | null>(null);
  const [mpPublicLiveConfig, setMpPublicLiveConfig] = useState<MercadoPagoPublicConfig | null>(null);
  const [mpLoading, setMpLoading] = useState(false);
  const [mpSaving, setMpSaving] = useState(false);
  const [accessTokenProducao, setAccessTokenProducao] = useState('');
  const [accessTokenTeste, setAccessTokenTeste] = useState('');
  const [publicKeyProducao, setPublicKeyProducao] = useState('');
  const [publicKeyTeste, setPublicKeyTeste] = useState('');
  const [showAccessTokenProducao, setShowAccessTokenProducao] = useState(false);
  const [showAccessTokenTeste, setShowAccessTokenTeste] = useState(false);
  const [mpTestPixValor, setMpTestPixValor] = useState('1.00');
  const [mpTestPixBusy, setMpTestPixBusy] = useState(false);
  const [mpTestPixError, setMpTestPixError] = useState<string | null>(null);
  const [mpTestPixResult, setMpTestPixResult] = useState<MercadoPagoTestPixResult | null>(null);

  const mpTestInputError = useMemo(
    () => validateMercadoPagoTokenInput('TESTE', accessTokenTeste),
    [accessTokenTeste]
  );
  const mpProdInputError = useMemo(
    () => validateMercadoPagoTokenInput('REAL', accessTokenProducao),
    [accessTokenProducao]
  );
  const mpTestPubKeyInputError = useMemo(
    () => validateMercadoPagoPublicKeyInput('TESTE', publicKeyTeste),
    [publicKeyTeste]
  );
  const mpProdPubKeyInputError = useMemo(
    () => validateMercadoPagoPublicKeyInput('REAL', publicKeyProducao),
    [publicKeyProducao]
  );
  const mpDuplicateInputError = useMemo(() => {
    const t = accessTokenTeste.trim();
    const p = accessTokenProducao.trim();
    if (t && p && t === p) {
      return 'Não é permitido salvar o mesmo Access Token nos campos de TESTE e PRODUÇÃO.';
    }
    const pt = publicKeyTeste.trim();
    const pp = publicKeyProducao.trim();
    if (pt && pp && pt === pp) {
      return 'Não é permitido salvar a mesma Public Key nos campos de TESTE e PRODUÇÃO.';
    }
    return null;
  }, [accessTokenTeste, accessTokenProducao, publicKeyTeste, publicKeyProducao]);

  const loadMercadoPagoConfig = useCallback(async () => {
    if (!isMainAdmin) return;
    setMpLoading(true);
    try {
      const [res, pubRes] = await Promise.all([
        apiFetch<MercadoPagoConfigSummary>('/api/adm/mercadopago/config'),
        apiFetch<MercadoPagoPublicConfig>('/api/mercadopago/public-config').catch(() => null),
      ]);
      setMpConfig(res);
      setMpPublicLiveConfig(pubRes);
    } catch {
      // ignore
    } finally {
      setMpLoading(false);
    }
  }, [apiFetch, isMainAdmin]);

  const handleSaveMercadoPago = useCallback(
    async (opts?: {
      mode?: MercadoPagoMode;
      clearTestToken?: boolean;
      clearProdToken?: boolean;
      clearTestPublicKey?: boolean;
      clearProdPublicKey?: boolean;
    }) => {
      if (!isMainAdmin) return;
      const isModeOrClearOnly = Boolean(
        opts?.mode ||
          opts?.clearTestToken ||
          opts?.clearProdToken ||
          opts?.clearTestPublicKey ||
          opts?.clearProdPublicKey
      );

      if (!isModeOrClearOnly) {
        if (mpTestInputError) {
          onNotify('err', mpTestInputError);
          return;
        }
        if (mpProdInputError) {
          onNotify('err', mpProdInputError);
          return;
        }
        if (mpTestPubKeyInputError) {
          onNotify('err', mpTestPubKeyInputError);
          return;
        }
        if (mpProdPubKeyInputError) {
          onNotify('err', mpProdPubKeyInputError);
          return;
        }
        if (mpDuplicateInputError) {
          onNotify('err', mpDuplicateInputError);
          return;
        }
      }

      const prodTokenToSend = isModeOrClearOnly
        ? undefined
        : accessTokenProducao.trim() || undefined;
      const testTokenToSend = isModeOrClearOnly
        ? undefined
        : accessTokenTeste.trim() || undefined;
      const prodPublicKeyToSend = isModeOrClearOnly
        ? undefined
        : publicKeyProducao.trim() || undefined;
      const testPublicKeyToSend = isModeOrClearOnly
        ? undefined
        : publicKeyTeste.trim() || undefined;

      setMpSaving(true);
      try {
        const res = await apiFetch<MercadoPagoConfigSummary>('/api/adm/mercadopago/config', {
          method: 'POST',
          body: JSON.stringify({
            mode: opts?.mode ?? mpConfig?.mode ?? 'TESTE',
            prodToken: prodTokenToSend,
            testToken: testTokenToSend,
            prodPublicKey: prodPublicKeyToSend,
            testPublicKey: testPublicKeyToSend,
            clearTestToken: opts?.clearTestToken,
            clearProdToken: opts?.clearProdToken,
            clearTestPublicKey: opts?.clearTestPublicKey,
            clearProdPublicKey: opts?.clearProdPublicKey,
          }),
        });
        setMpConfig(res);
        apiFetch<MercadoPagoPublicConfig>('/api/mercadopago/public-config')
          .then((pubRes) => setMpPublicLiveConfig(pubRes))
          .catch(() => undefined);
        if (!isModeOrClearOnly) {
          if (prodTokenToSend) setAccessTokenProducao('');
          if (testTokenToSend) setAccessTokenTeste('');
          if (prodPublicKeyToSend) setPublicKeyProducao('');
          if (testPublicKeyToSend) setPublicKeyTeste('');
        }
        if (opts?.clearTestToken || opts?.clearProdToken) {
          setMpTestPixResult(null);
          setMpTestPixError(null);
        }
        await onRefresh();
        onNotify(
          'ok',
          opts?.clearTestToken
            ? 'Access Token de TESTE removido.'
            : opts?.clearProdToken
            ? 'Access Token de PRODUÇÃO removido.'
            : opts?.clearTestPublicKey
            ? 'Public Key de TESTE removida.'
            : opts?.clearProdPublicKey
            ? 'Public Key de PRODUÇÃO removida.'
            : opts?.mode
            ? `Mercado Pago alterado para ${
                opts.mode === 'TESTE'
                  ? 'MODO TESTE (usando as credenciais de TESTE)'
                  : 'MODO REAL (usando as credenciais de PRODUÇÃO)'
              }!`
            : 'Configuração do Mercado Pago salva com segurança!'
        );
      } catch (err: unknown) {
        onNotify(
          'err',
          err instanceof Error ? err.message : 'Erro ao salvar configuração do Mercado Pago.'
        );
      } finally {
        setMpSaving(false);
      }
    },
    [
      accessTokenProducao,
      accessTokenTeste,
      apiFetch,
      isMainAdmin,
      mpConfig?.mode,
      mpDuplicateInputError,
      mpProdInputError,
      mpProdPubKeyInputError,
      mpTestInputError,
      mpTestPubKeyInputError,
      onNotify,
      onRefresh,
      publicKeyProducao,
      publicKeyTeste,
    ]
  );

  const handleGenerateTestPix = useCallback(async () => {
    if (!isMainAdmin) return;
    setMpTestPixError(null);
    setMpTestPixResult(null);
    const parsedValor = Number(String(mpTestPixValor).replace(',', '.'));
    if (!Number.isFinite(parsedValor) || parsedValor < 1 || parsedValor > 500) {
      setMpTestPixError('Informe um valor entre R$ 1,00 e R$ 500,00 para testar.');
      return;
    }
    setMpTestPixBusy(true);
    try {
      const res = await apiFetch<MercadoPagoTestPixResult>('/api/adm/mercadopago/test-pix', {
        method: 'POST',
        body: JSON.stringify({ valor: parsedValor }),
      });
      setMpTestPixResult(res);
      onNotify('ok', `QR Code PIX de teste gerado com sucesso (MP #${res.mpPaymentId})!`);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Erro ao gerar PIX de teste no Mercado Pago.';
      setMpTestPixError(msg);
      onNotify('err', msg);
    } finally {
      setMpTestPixBusy(false);
    }
  }, [apiFetch, isMainAdmin, mpTestPixValor, onNotify]);

  // Reconhecimento automático do pagamento do PIX de teste direto na API do Mercado Pago
  useEffect(() => {
    if (!isMainAdmin || !mpTestPixResult) return;
    const st = String(mpTestPixResult.status || '').toLowerCase();
    if (
      mpTestPixResult.approved ||
      st === 'approved' ||
      st === 'cancelled' ||
      st === 'rejected' ||
      st === 'refunded'
    ) {
      return;
    }
    const targetPaymentId = String(mpTestPixResult.mpPaymentId || '').trim();
    if (!/^\d{1,30}$/.test(targetPaymentId)) return;

    let cancelled = false;
    const poll = async () => {
      try {
        const res = await apiFetch<{
          mpPaymentId: string;
          status: string;
          statusDetail: string;
          approved: boolean;
          amount: number;
          dateApproved: string | null;
        }>(`/api/adm/mercadopago/test-pix/${encodeURIComponent(targetPaymentId)}/status`, {
          method: 'GET',
        });
        if (cancelled) return;
        const nextStatus = String(res.status || '').toLowerCase();
        if (res.approved || nextStatus === 'approved') {
          setMpTestPixResult((prev) =>
            prev && prev.mpPaymentId === targetPaymentId
              ? {
                  ...prev,
                  status: 'approved',
                  statusDetail: res.statusDetail || 'accredited',
                  approved: true,
                  dateApproved: res.dateApproved || new Date().toISOString(),
                }
              : prev
          );
          onNotify(
            'ok',
            `PIX de teste #${targetPaymentId} PAGO e reconhecido automaticamente pelo Mercado Pago!`
          );
        } else if (
          nextStatus === 'cancelled' ||
          nextStatus === 'rejected' ||
          nextStatus === 'refunded'
        ) {
          setMpTestPixResult((prev) =>
            prev && prev.mpPaymentId === targetPaymentId
              ? {
                  ...prev,
                  status: nextStatus,
                  statusDetail: res.statusDetail || prev.statusDetail,
                  approved: false,
                }
              : prev
          );
        }
      } catch {
        // Silencioso em falhas transitórias durante polling
      }
    };

    const timer = window.setInterval(() => {
      void poll();
    }, 3500);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [apiFetch, isMainAdmin, mpTestPixResult, onNotify]);

  useEffect(() => {
    void refreshAdmPasswordStatus();
  }, [refreshAdmPasswordStatus]);

  useEffect(() => {
    if (isMainAdmin && activeTab === 'Caixa' && financeUnlocked) {
      void loadAdmPasswordConfig();
      void loadMercadoPagoConfig();
    }
  }, [isMainAdmin, activeTab, financeUnlocked, loadAdmPasswordConfig, loadMercadoPagoConfig]);

  const handleUnlockConfigTab = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setConfigUnlockError(null);
      setConfigUnlockInfo(null);
      if (!configUnlockPassword.trim()) {
        setConfigUnlockError('Senha incorreta');
        return;
      }
      setConfigUnlockBusy(true);
      try {
        await apiFetch('/api/adm/verify-password', {
          method: 'POST',
          body: JSON.stringify({ password: configUnlockPassword }),
        });
        setConfigTabUnlocked(true);
        setConfigUnlockPassword('');
        setConfigUnlockError(null);
        setConfigUnlockInfo(null);
        setConfigForgotOpen(false);
      } catch {
        setConfigUnlockError('Senha incorreta');
      } finally {
        setConfigUnlockBusy(false);
      }
    },
    [apiFetch, configUnlockPassword]
  );

  const handleConfigForgotRequest = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setConfigForgotError(null);
      setConfigForgotInfo(null);
      const emailNorm = configForgotEmail.trim().toLowerCase();
      if (!emailNorm || !emailNorm.includes('@')) {
        setConfigForgotError('Informe o e-mail do ADM cadastrado.');
        return;
      }
      setConfigForgotBusy(true);
      try {
        const { exists } = await checkRegisteredAccountForPasswordReset(
          emailNorm,
          'ADM'
        );
        if (!exists) {
          setConfigForgotError(ACCOUNT_NOT_FOUND_FOR_RESET_MSG);
          return;
        }
        await sendPasswordResetEmail(auth, emailNorm);
        setConfigForgotEmail(emailNorm);
        setConfigForgotInfo(PASSWORD_RESET_LINK_SENT_MSG);
      } catch (err: unknown) {
        const code =
          typeof err === 'object' && err !== null && 'code' in err
            ? String((err as { code?: string }).code ?? '')
            : '';
        if (code === 'auth/user-not-found') {
          setConfigForgotError(ACCOUNT_NOT_FOUND_FOR_RESET_MSG);
        } else if (code === 'auth/invalid-email') {
          setConfigForgotError('O endereço de e-mail informado é inválido.');
        } else if (code === 'auth/too-many-requests') {
          setConfigForgotError('Muitas tentativas em sequência. Aguarde alguns minutos.');
        } else {
          setConfigForgotError('Não foi possível enviar o e-mail de redefinição de senha.');
        }
      } finally {
        setConfigForgotBusy(false);
      }
    },
    [configForgotEmail]
  );

  const handleConfigForgotReset = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setConfigForgotError(
        'Clique no link oficial enviado pelo Firebase para o seu e-mail para redefinir a senha.'
      );
    },
    []
  );

  const runAdmCall = useCallback(
    async <T,>(fn: () => Promise<T>, successMsg?: string): Promise<T | null> => {
      setActionBusy(true);
      try {
        const res = await fn();
        await onRefresh();
        if (successMsg) onNotify('ok', successMsg);
        return res;
      } catch (err: unknown) {
        onNotify('err', err instanceof Error ? err.message : 'Falha ao executar ação.');
        return null;
      } finally {
        setActionBusy(false);
      }
    },
    [onRefresh, onNotify]
  );

  const [exportingBackup, setExportingBackup] = useState(false);

  const handleExportLojasBackup = useCallback(async () => {
    if (exportingBackup) return;
    setExportingBackup(true);
    try {
      const res = await apiFetch<{
        filename: string;
        csv: string;
        totalLojas: number;
        ambiente: string;
        generatedAt: string;
      }>('/api/adm/backup-lojas');
      const blob = new Blob([res.csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = res.filename || 'btmfood-backup-lojas-producao.csv';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      onNotify(
        'ok',
        `Backup exportado em Excel/CSV com sucesso (${res.totalLojas} loja${res.totalLojas === 1 ? '' : 's'} reais).`
      );
    } catch (err: unknown) {
      onNotify(
        'err',
        err instanceof Error ? err.message : 'Erro ao exportar backup das lojas.'
      );
    } finally {
      setExportingBackup(false);
    }
  }, [apiFetch, exportingBackup, onNotify]);

  // Reusable ADM Password Gate Modal (for Pagar e Receber / Excluir Sócio)
  const [pwdModal, setPwdModal] = useState<{
    open: boolean;
    title: string;
    subtitle: string;
    confirmLabel: string;
    onConfirm: (password: string) => Promise<void>;
  } | null>(null);
  const [pwdModalInput, setPwdModalInput] = useState('');
  const [pwdModalError, setPwdModalError] = useState<string | null>(null);

  const openAdmPwdPrompt = (cfg: {
    title: string;
    subtitle: string;
    confirmLabel: string;
    onConfirm: (password: string) => Promise<void>;
  }) => {
    setPwdModalInput('');
    setPwdModalError(null);
    setPwdModal({ open: true, ...cfg });
  };

  // Exclusão individual (1 por vez) com confirmação + senha do ADM (Cliente, Loja ou Entregador)
  const [deleteEntityTarget, setDeleteEntityTarget] = useState<{
    tipo: 'CLIENTE' | 'LOJA' | 'ENTREGADOR';
    id: number;
    nome: string;
    docLabel: string;
  } | null>(null);
  const [deleteEntityPwd, setDeleteEntityPwd] = useState('');
  const [deleteEntityError, setDeleteEntityError] = useState<string | null>(null);
  const [deleteEntityBusy, setDeleteEntityBusy] = useState(false);

  // Temp password display modal
  const [tempPwdDialog, setTempPwdDialog] = useState<{
    open: boolean;
    label: string;
    password: string;
  } | null>(null);

  // Notification send modal (used from Store / Driver / Client gears)
  const [notifyTargetModal, setNotifyTargetModal] = useState<{
    open: boolean;
    portal: 'LOJA' | 'ENTREGADOR' | 'CLIENTE';
    targetId: number;
    targetName: string;
  } | null>(null);
  const [notifyTitulo, setNotifyTitulo] = useState('');
  const [notifyMsg, setNotifyMsg] = useState('');

  // ========================
  // TAB: CARTÕES PRESENTE BTM STATE
  // ========================
  const [giftGenValor, setGiftGenValor] = useState<number>(50);
  const [giftGenQty, setGiftGenQty] = useState<number>(1);
  const [giftGenBusy, setGiftGenBusy] = useState(false);
  const [lastGeneratedGifts, setLastGeneratedGifts] = useState<GiftCardBtm[]>([]);
  const [giftFilterStatus, setGiftFilterStatus] = useState<
    'TODOS' | 'DISPONIVEIS' | 'USADOS' | 'DESATIVADOS'
  >('TODOS');
  const [copiedGiftId, setCopiedGiftId] = useState<string | null>(null);
  const [printingGiftCard, setPrintingGiftCard] = useState<GiftCardBtm | null>(null);

  const giftCardsList = useMemo<GiftCardBtm[]>(
    () => parseGiftCardsBtm(data.configuracoes),
    [data.configuracoes]
  );

  const filteredGiftCards = useMemo(() => {
    return giftCardsList.filter((card) => {
      if (giftFilterStatus === 'DISPONIVEIS') return !card.usado && card.ativo;
      if (giftFilterStatus === 'USADOS') return card.usado;
      if (giftFilterStatus === 'DESATIVADOS') return !card.usado && !card.ativo;
      return true;
    });
  }, [giftCardsList, giftFilterStatus]);

  const handleGenerateGiftCards = async () => {
    setGiftGenBusy(true);
    try {
      const res = await apiFetch<{ created: GiftCardBtm[]; all: GiftCardBtm[] }>(
        '/api/cartoes-presente/gerar',
        {
          method: 'POST',
          body: JSON.stringify({
            valor: giftGenValor,
            quantidade: giftGenQty,
          }),
        }
      );
      setLastGeneratedGifts(res.created ?? []);
      await onRefresh();
      onNotify(
        'ok',
        `${res.created.length} Cartão(ões) Presente BTM de ${formatBRL(giftGenValor)} gerado(s)!`
      );
    } catch (err: unknown) {
      onNotify(
        'err',
        err instanceof Error ? err.message : 'Erro ao gerar códigos de Cartão Presente.'
      );
    } finally {
      setGiftGenBusy(false);
    }
  };

  const handleToggleGiftCard = async (card: GiftCardBtm) => {
    setGiftGenBusy(true);
    try {
      await apiFetch(`/api/cartoes-presente/${encodeURIComponent(card.id)}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ ativo: !card.ativo }),
      });
      await onRefresh();
      onNotify(
        'ok',
        `Código ${card.codigo} ${card.ativo ? 'desativado' : 'reativado'}.`
      );
    } catch (err: unknown) {
      onNotify(
        'err',
        err instanceof Error ? err.message : 'Erro ao alterar status do código.'
      );
    } finally {
      setGiftGenBusy(false);
    }
  };

  const buildGiftShareText = (card: GiftCardBtm) =>
    `🎁 Você ganhou um Cartão Presente BTM Food de ${formatBRL(
      card.valor
    )}!\n\nCódigo de 9 dígitos: *${card.codigo}*\n\nComo usar:\n1. Abra o app BTM Food\n2. Toque em "Adicionar Saldo"\n3. Em "Tem um cartão presente?", digite o código *${card.codigo}* e clique em RESGATAR CÓDIGO!`;

  // ========================
  // TAB 1: MEU PAINEL STATE
  // ========================
  const [atendimentosInitialSection, setAtendimentosInitialSection] =
    useState<AtendimentosSection>('LOJAS');
  const [emailVerifyTab, setEmailVerifyTab] = useState<'PENDENTES' | 'CONFIRMADOS'>(
    'PENDENTES'
  );

  const ordersTodayCount = useMemo(
    () =>
      data.pedidos.filter(
        (p) => isSameDay(p.createdAt) && p.status !== 'CANCELADO' && !p.isBrindeBtm
      ).length,
    [data.pedidos]
  );

  // Memos usados exclusivamente pela aba Caixa (não exibidos em Meu Painel)
  const caixaMovsForPanel = useMemo(
    () => parseCaixaMovimentacoes(data.configuracoes),
    [data.configuracoes]
  );

  const caixaResetAtMsPanel = useMemo(
    () => parseCaixaResetAtMs(data.configuracoes),
    [data.configuracoes]
  );

  const refundedPedidoIdsPanel = useMemo(() => {
    const set = new Set<number>();
    for (const m of caixaMovsForPanel) {
      if (m.tipo === 'DEVOLUCAO_CLIENTE' && m.pedidoId) {
        set.add(Number(m.pedidoId));
      }
    }
    return set;
  }, [caixaMovsForPanel]);

  const validPaidPedidosPanel = useMemo(() => {
    return data.pedidos.filter((p) => {
      if (caixaResetAtMsPanel > 0) {
        const pMs = Date.parse(p.createdAt || '');
        if (Number.isFinite(pMs) && pMs <= caixaResetAtMsPanel) return false;
      }
      if (
        p.status === 'CANCELADO' ||
        p.status === 'DEVOLVIDO' ||
        p.status === 'NAO_DEVOLVIDO'
      ) {
        return false;
      }
      if (p.isBrindeBtm) return false;
      if (refundedPedidoIdsPanel.has(p.id)) return false;
      return isPedidoRevenueRealized(p);
    });
  }, [data.pedidos, caixaResetAtMsPanel, refundedPedidoIdsPanel]);

  const pedidosByIdPanel = useMemo(() => {
    const map = new Map<number, Pedido>();
    for (const p of data.pedidos) {
      map.set(p.id, p);
    }
    return map;
  }, [data.pedidos]);

  const activeLojasCount = useMemo(
    () => data.lojas.filter((l) => l.ativa).length,
    [data.lojas]
  );

  const activeClientesCount = useMemo(
    () => data.clientes.filter((c) => !c.bloqueado).length,
    [data.clientes]
  );

  const painelGreeting = useMemo(() => {
    const hour = new Date().getHours();
    const salute =
      hour >= 5 && hour < 12
        ? 'Bom dia'
        : hour >= 12 && hour < 18
        ? 'Boa tarde'
        : 'Boa noite';
    const firstName = String(admNome || '')
      .trim()
      .split(/\s+/)[0];
    return firstName ? `${salute}, ${firstName}!` : `${salute}!`;
  }, [admNome]);

  const openAtendimentosAt = useCallback(
    (section: AtendimentosSection) => {
      if (!allowedTabs.includes('Atendimentos')) return;
      setAtendimentosInitialSection(section);
      setAtendimentosResetTick((t) => t + 1);
      setActiveTab('Atendimentos');
    },
    [allowedTabs]
  );

  const emailVerificationEntries = useMemo(() => {
    const list: Array<{
      portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR';
      id: number;
      nome: string;
      email: string;
      verificado: boolean;
      createdAt: string;
    }> = [];
    data.clientes.forEach((c) => {
      list.push({
        portal: 'CLIENTE',
        id: c.id,
        nome: c.nome,
        email: c.email,
        verificado: Boolean(c.emailVerificado),
        createdAt: c.createdAt,
      });
    });
    data.lojas.forEach((l) => {
      list.push({
        portal: 'LOJA',
        id: l.id,
        nome: l.nome,
        email: l.email,
        verificado: Boolean(l.emailVerificado),
        createdAt: l.createdAt,
      });
    });
    data.entregadores.forEach((e) => {
      list.push({
        portal: 'ENTREGADOR',
        id: e.id,
        nome: e.nome,
        email: e.email,
        verificado: Boolean(e.emailVerificado),
        createdAt: e.createdAt,
      });
    });
    return list.sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1));
  }, [data.clientes, data.lojas, data.entregadores]);

  const pendingEmailCount = emailVerificationEntries.filter((x) => !x.verificado).length;
  const confirmedEmailCount = emailVerificationEntries.filter((x) => x.verificado).length;
  const fallbackPendingCadastrosCount = useMemo(
    () =>
      data.lojas.filter((l) => l.aprovadoAdm === false).length +
      data.entregadores.filter((e) => e.aprovadoAdm === false).length,
    [data.lojas, data.entregadores]
  );
  const [livePendingCadastrosCount, setLivePendingCadastrosCount] = useState<number | null>(null);
  const pendingCadastrosCount = livePendingCadastrosCount ?? fallbackPendingCadastrosCount;

  useEffect(() => {
    if (!allowedTabs.includes('Cadastros')) return;
    let active = true;
    void apiFetch<Array<{ status?: string }>>('/api/adm/signature-reviews')
      .then((list) => {
        if (!active || !Array.isArray(list)) return;
        const emAnalise = list.filter((item) => item?.status === 'EM_ANALISE').length;
        setLivePendingCadastrosCount(emAnalise);
      })
      .catch(() => {
        // fallback já cobre lojas/entregadores com aprovadoAdm === false
      });
    return () => {
      active = false;
    };
  }, [apiFetch, allowedTabs, data.lojas.length, data.entregadores.length]);

  const [liveFeedbacks, setLiveFeedbacks] = useState<FeedbackItem[] | null>(null);
  const [feedbacksLoading, setFeedbacksLoading] = useState(false);

  const loadFeedbacks = useCallback(async () => {
    if (!isMainAdmin) return;
    setFeedbacksLoading(true);
    try {
      const list = await apiFetch<FeedbackItem[]>('/api/feedbacks');
      if (Array.isArray(list)) {
        setLiveFeedbacks(list);
      }
    } catch {
      // mantém fallback de data.feedbacks se houver falha transitória
    } finally {
      setFeedbacksLoading(false);
    }
  }, [apiFetch, isMainAdmin]);

  useEffect(() => {
    if (!isMainAdmin) return;
    void loadFeedbacks();
  }, [isMainAdmin, data.feedbacks.length, loadFeedbacks]);

  useEffect(() => {
    if (isMainAdmin && activeTab === 'Feedbacks') {
      void loadFeedbacks();
    }
  }, [isMainAdmin, activeTab, loadFeedbacks]);

  const feedbacksList = useMemo<FeedbackItem[]>(() => {
    return liveFeedbacks ?? data.feedbacks ?? [];
  }, [liveFeedbacks, data.feedbacks]);

  const unreadFeedbacksCount = useMemo(
    () =>
      isMainAdmin ? feedbacksList.filter((fb) => fb.lido !== true).length : 0,
    [isMainAdmin, feedbacksList]
  );

  const handleMarkFeedbackRead = useCallback(
    async (id: number) => {
      try {
        const updated = await apiFetch<FeedbackItem>(`/api/feedbacks/${id}`, {
          method: 'PATCH',
          body: JSON.stringify({ lido: true }),
        });
        setLiveFeedbacks((prev) => {
          const base = prev ?? data.feedbacks ?? [];
          return base.map((fb) =>
            fb.id === id ? { ...fb, ...updated, lido: true } : fb
          );
        });
        onNotify('ok', 'Feedback marcado como lido.');
      } catch (err) {
        onNotify(
          'err',
          err instanceof Error
            ? err.message
            : 'Não foi possível marcar o feedback como lido.'
        );
      }
    },
    [apiFetch, data.feedbacks, onNotify]
  );

  const handleDeleteFeedback = useCallback(
    async (id: number) => {
      try {
        await apiFetch(`/api/feedbacks/${id}`, { method: 'DELETE' });
        setLiveFeedbacks((prev) => {
          const base = prev ?? data.feedbacks ?? [];
          return base.filter((fb) => fb.id !== id);
        });
        onNotify('ok', 'Feedback apagado.');
      } catch (err) {
        onNotify(
          'err',
          err instanceof Error
            ? err.message
            : 'Não foi possível apagar o feedback.'
        );
      }
    },
    [apiFetch, data.feedbacks, onNotify]
  );

  // ========================
  // MODAIS DE LOJA (ACIONADOS VIA ATENDIMENTOS)
  // ========================
  const [addLojaOpen, setAddLojaOpen] = useState(false);
  const [newLoja, setNewLoja] = useState({
    nome: '',
    categoria: 'Delivery',
    documento: '',
    email: '',
    senha: '',
    endereco: '',
    cidade: '',
    estado: '',
    chavePix: '',
    comissaoPct: '',
    usaEntregadorProprio: false,
    planoMensalista: false,
  });
  const [newLojaPinCoords, setNewLojaPinCoords] = useState<PinCoords>({
    lat: ALEGRE_ES_CENTER.lat,
    lng: ALEGRE_ES_CENTER.lng,
  });
  const [newLojaPinConfirmed, setNewLojaPinConfirmed] = useState(false);
  const [newLojaPinSource, setNewLojaPinSource] = useState<
    'gps' | 'cep' | 'address' | 'pin' | null
  >(null);
  const [lojaGearId, setLojaGearId] = useState<number | null>(null);
  const [lojaGearMode, setLojaGearMode] = useState<
    'MENU' | 'TAXAS' | 'TESTES_SONS'
  >('MENU');
  const [admSoundTesting, setAdmSoundTesting] = useState<
    null | 'LOJA' | 'ENTREGADOR'
  >(null);
  const [lojaFinanceUnlockedPwd, setLojaFinanceUnlockedPwd] = useState<string | null>(
    null
  );
  const [lojaCidadeInput, setLojaCidadeInput] = useState('');
  const [lojaEstadoInput, setLojaEstadoInput] = useState('');
  const [lojaSettleAmount, setLojaSettleAmount] = useState('');

  const activeGearLoja = useMemo(
    () => data.lojas.find((l) => l.id === lojaGearId) ?? null,
    [data.lojas, lojaGearId]
  );

  // ========================
  // MODAIS DE ENTREGADOR (ACIONADOS VIA ATENDIMENTOS)
  // ========================
  const [unreserveConfirmDriver, setUnreserveConfirmDriver] = useState<Entregador | null>(
    null
  );
  const [addDriverOpen, setAddDriverOpen] = useState(false);
  const [finalizeOrderOpen, setFinalizeOrderOpen] = useState(false);
  const [newDriver, setNewDriver] = useState({
    nome: '',
    telefone: '',
    email: '',
    cpf: '',
    senha: '',
    cnh: '',
    crlv: '',
    pix: '',
    cidade: '',
    estado: '',
    endereco: '',
    tipoVeiculo: 'MOTO' as DriverVehicleType,
  });
  const [driverGearId, setDriverGearId] = useState<number | null>(null);
  const [driverGearMode, setDriverGearMode] = useState<
    'MENU' | 'EDITAR'
  >('MENU');
  const [driverFinanceUnlockedPwd, setDriverFinanceUnlockedPwd] = useState<string | null>(
    null
  );
  const [driverSettleAmount, setDriverSettleAmount] = useState('');
  const [editDriverSaldoReceber, setEditDriverSaldoReceber] = useState('');
  const [editDriverLiberadoReceber, setEditDriverLiberadoReceber] = useState('');
  const [editDriverForm, setEditDriverForm] = useState({
    nome: '',
    telefone: '',
    cpf: '',
    cidade: '',
    estado: '',
    tipoVeiculo: 'MOTO' as DriverVehicleType,
    cnh: '',
    crlv: '',
    pix: '',
    status: 'OFFLINE' as Entregador['status'],
  });
  const [vehicleReqBusyId, setVehicleReqBusyId] = useState<string | null>(null);

  const admPlatformRules = useMemo(
    () => parseGfoodPlatformRules(data.configuracoes),
    [data.configuracoes]
  );

  const [transitoAtivoInput, setTransitoAtivoInput] = useState<boolean>(
    admPlatformRules.transitoMensagensAtivo
  );
  const [transitoMensagensInput, setTransitoMensagensInput] = useState<string>(
    admPlatformRules.transitoMensagens.join('\n')
  );
  const transitoMensagensDirtyRef = useRef(false);

  useEffect(() => {
    setTransitoAtivoInput(admPlatformRules.transitoMensagensAtivo);
    if (!transitoMensagensDirtyRef.current) {
      setTransitoMensagensInput(admPlatformRules.transitoMensagens.join('\n'));
    }
  }, [
    admPlatformRules.transitoMensagensAtivo,
    admPlatformRules.transitoMensagens,
  ]);

  const pendingVehicleChangeRequests = useMemo(() => {
    const all = parseDriverVehicleChangeRequests(data.configuracoes).filter(
      (r) => r.status === 'PENDENTE'
    );
    if (!lockedCity) return all;
    return all.filter((req) => {
      const ent = data.entregadores.find((e) => e.id === req.entregadorId);
      return isCityAllowedForSocio(lockedCity, ent?.cidade || req.cidade);
    });
  }, [data.configuracoes, data.entregadores, lockedCity]);

  const handleDecideVehicleChange = async (
    requestId: string,
    decisao: 'APROVAR' | 'NEGAR'
  ) => {
    setVehicleReqBusyId(requestId);
    try {
      await apiFetch(
        `/api/entregadores/troca-veiculo-pedidos/${encodeURIComponent(requestId)}/decidir`,
        {
          method: 'POST',
          body: JSON.stringify({ decisao }),
        }
      );
      await onRefresh();
      onNotify(
        'ok',
        decisao === 'APROVAR'
          ? 'Troca de veículo aprovada e atualizada no cadastro do entregador!'
          : 'Pedido de troca de veículo negado. O entregador permanece com o veículo antigo.'
      );
    } catch (err: unknown) {
      onNotify(
        'err',
        err instanceof Error
          ? err.message
          : 'Erro ao decidir pedido de troca de veículo.'
      );
    } finally {
      setVehicleReqBusyId(null);
    }
  };

  const activeGearDriver = useMemo(
    () => data.entregadores.find((e) => e.id === driverGearId) ?? null,
    [data.entregadores, driverGearId]
  );

  const openDeliverableOrders = useMemo(
    () =>
      data.pedidos.filter(
        (p) =>
          [
            'NOVO',
            'ACEITO',
            'PRONTO',
            'AGUARDANDO_ENTREGADOR',
            'EM_ENTREGA',
          ].includes(p.status) && isPedidoConfirmedPaid(p)
      ),
    [data.pedidos]
  );

  // ========================
  // MODAIS DE CLIENTE (ACIONADOS VIA ATENDIMENTOS)
  // ========================
  const [clientGearId, setClientGearId] = useState<number | null>(null);
  const [clientGearMode, setClientGearMode] = useState<'MENU' | 'PEDIDOS'>('MENU');
  const [clientCouponTarget, setClientCouponTarget] = useState<Cliente | null>(null);
  const [clientCouponForm, setClientCouponForm] = useState({
    codigo: '',
    tipo: 'PERCENTUAL' as 'PERCENTUAL' | 'FRETE_GRATIS',
    valor: '10',
    minSubtotal: '0',
    validadeAte: '',
  });

  const activeGearCliente = useMemo(
    () => data.clientes.find((c) => c.id === clientGearId) ?? null,
    [data.clientes, clientGearId]
  );

  // =============================
  // TAB 6: CUPOM E AVISOS STATE
  // =============================
  const [couponScopeMode, setCouponScopeMode] = useState<'ALL' | 'SELECTED' | 'CITY'>(
    'ALL'
  );
  const [couponSelectedLojaIds, setCouponSelectedLojaIds] = useState<number[]>([]);
  const [couponCidade, setCouponCidade] = useState('');
  const [couponCodigo, setCouponCodigo] = useState('');
  const [couponTipo, setCouponTipo] = useState<'PERCENTUAL' | 'FRETE_GRATIS'>(
    'PERCENTUAL'
  );
  const [couponValor, setCouponValor] = useState('10');
  const [couponMinSubtotal, setCouponMinSubtotal] = useState('0');
  const [couponMaxUsos, setCouponMaxUsos] = useState('100');
  const [couponValidade, setCouponValidade] = useState('');

  const [bellPortals, setBellPortals] = useState<{
    LOJA: boolean;
    ENTREGADOR: boolean;
    CLIENTE: boolean;
  }>({ LOJA: true, ENTREGADOR: true, CLIENTE: true });
  const [bellCityScope, setBellCityScope] = useState<'ALL' | 'SPECIFIC'>('ALL');
  const [bellCityName, setBellCityName] = useState('');
  const [bellDurationDays, setBellDurationDays] = useState<'1' | '3' | '7' | '30'>('7');
  const [bellTitulo, setBellTitulo] = useState('');
  const [bellMensagem, setBellMensagem] = useState('');

  const knownCities = useMemo(() => {
    const set = new Set<string>();
    data.lojas.forEach((l) => {
      if (l.cidade?.trim()) set.add(l.cidade.trim());
    });
    data.entregadores.forEach((e) => {
      if (e.cidade?.trim()) set.add(e.cidade.trim());
    });
    data.clientes.forEach((c) => {
      if (c.cidade?.trim()) set.add(c.cidade.trim());
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }, [data.lojas, data.entregadores, data.clientes]);

  // ========================
  // TAB 7: SÓCIOS STATE
  // ========================
  const [socioForm, setSocioForm] = useState({
    nome: '',
    cpfCnpj: '',
    email: '',
    dataNascimento: '',
    participacaoPct: '10',
    cidadeTravada: '',
    password: '',
  });
  const [socioPerms, setSocioPerms] = useState<AdmSidebarTab[]>([
    'Meu Painel',
    'Atendimentos',
  ]);
  const [socioCidades, setSocioCidades] = useState<SocioCidadeRegra[]>([
    { cidade: '', pct: 10 },
  ]);
  const [editingSocio, setEditingSocio] = useState<Socio | null>(null);
  const [editSocioForm, setEditSocioForm] = useState<{
    cidadeTravada: string;
    permissoes: string[];
    participacaoPct: string;
    ativo: boolean;
    password: string;
  }>({
    cidadeTravada: '',
    permissoes: [],
    participacaoPct: '10',
    ativo: true,
    password: '',
  });

  useEffect(() => {
    if (!lockedCity) return;
    setCouponScopeMode('CITY');
    setCouponCidade(lockedCity);
    setBellCityScope('SPECIFIC');
    setBellCityName(lockedCity);
    setNewLoja((prev) => ({ ...prev, cidade: lockedCity }));
    setNewDriver((prev) => ({ ...prev, cidade: lockedCity }));
  }, [lockedCity]);

  const computeSocioEarnedCents = useCallback(
    (socio: Socio) => {
      const regras = Array.isArray(socio.cidadesRegras) ? socio.cidadesRegras : [];
      // Só contabiliza lucro de sócio em pedidos efetivamente ENTREGUES e com pagamento confirmado
      const validOrders = data.pedidos.filter(
        (p) =>
          p.status === 'ENTREGUE' &&
          isPedidoConfirmedPaid(p) &&
          !p.isBrindeBtm
      );
      if (regras.length === 0) {
        const pct = Number(socio.participacaoPct) || 0;
        const appTotalCents = validOrders.reduce((acc, p) => acc + toCents(p.valorApp), 0);
        return Math.round((appTotalCents * pct) / 100);
      }
      let sumCents = 0;
      for (const p of validOrders) {
        const loja = data.lojas.find((l) => l.id === p.lojaId);
        const orderCity = normText(getPedidoCidade(p, loja));
        const matchedRule = regras.find(
          (r) => normText(r.cidade) && orderCity.includes(normText(r.cidade))
        );
        if (matchedRule) {
          sumCents += Math.round((toCents(p.valorApp) * Number(matchedRule.pct || 0)) / 100);
        }
      }
      return sumCents;
    },
    [data.pedidos, data.lojas]
  );

  // ============================
  // TAB 8: COLABORADORES STATE
  // ============================
  const [colabForm, setColabForm] = useState({
    nome: '',
    endereco: '',
    email: '',
    cpf: '',
    dataNascimento: '',
    username: '',
    password: '',
  });
  const [colabPerms, setColabPerms] = useState<AdmSidebarTab[]>(['Meu Painel', 'Atendimentos']);
  const [editPermsColab, setEditPermsColab] = useState<Colaborador | null>(null);
  const [editPermsSelection, setEditPermsSelection] = useState<AdmSidebarTab[]>([]);

  // ==========================
  // TAB 9: FINANCEIRO STATE
  // ==========================
  const pixConfig = useMemo(
    () => getPlatformPixConfig(data.configuracoes),
    [data.configuracoes]
  );
  const [pixChaveInput, setPixChaveInput] = useState(pixConfig.chavePix);
  const [pixRecebedorInput, setPixRecebedorInput] = useState(pixConfig.nomeRecebedor);

  const [taxaEntregadorPctInput, setTaxaEntregadorPctInput] = useState(
    String(admPlatformRules.taxaEntregadorAppPct).replace('.', ',')
  );
  const [pisoMinimoEntregadorInput, setPisoMinimoEntregadorInput] = useState(
    admPlatformRules.pisoMinimoEntregador.toFixed(2).replace('.', ',')
  );
  const [taxaLojaPctInput, setTaxaLojaPctInput] = useState(
    String(admPlatformRules.taxaLojaAppPct).replace('.', ',')
  );

  useEffect(() => {
    setPixChaveInput(pixConfig.chavePix);
    setPixRecebedorInput(pixConfig.nomeRecebedor);
  }, [pixConfig.chavePix, pixConfig.nomeRecebedor]);

  useEffect(() => {
    setTaxaEntregadorPctInput(
      String(admPlatformRules.taxaEntregadorAppPct).replace('.', ',')
    );
    setPisoMinimoEntregadorInput(
      admPlatformRules.pisoMinimoEntregador.toFixed(2).replace('.', ',')
    );
    setTaxaLojaPctInput(
      String(admPlatformRules.taxaLojaAppPct).replace('.', ',')
    );
  }, [
    admPlatformRules.taxaEntregadorAppPct,
    admPlatformRules.pisoMinimoEntregador,
    admPlatformRules.taxaLojaAppPct,
  ]);

  const parsedTaxaEntregadorPreview = useMemo(() => {
    const n = Number(taxaEntregadorPctInput.replace(',', '.').trim());
    return Number.isFinite(n) && n >= 0 && n <= 100
      ? Math.round(n * 100) / 100
      : admPlatformRules.taxaEntregadorAppPct;
  }, [taxaEntregadorPctInput, admPlatformRules.taxaEntregadorAppPct]);

  const parsedPisoMinimoEntregadorPreview = useMemo(() => {
    const raw = pisoMinimoEntregadorInput.replace(',', '.').trim();
    if (!raw) return admPlatformRules.pisoMinimoEntregador;
    const n = Number(raw);
    return Number.isFinite(n) && n >= 0 && n <= 500
      ? Math.round(n * 100) / 100
      : admPlatformRules.pisoMinimoEntregador;
  }, [pisoMinimoEntregadorInput, admPlatformRules.pisoMinimoEntregador]);

  const parsedTaxaLojaPreview = useMemo(() => {
    const n = Number(taxaLojaPctInput.replace(',', '.').trim());
    return Number.isFinite(n) && n >= 0 && n <= 100
      ? Math.round(n * 100) / 100
      : admPlatformRules.taxaLojaAppPct;
  }, [taxaLojaPctInput, admPlatformRules.taxaLojaAppPct]);

  const formatPctLabel = (val: number) =>
    Number.isInteger(val) ? String(val) : val.toFixed(2).replace(/0+$/, '').replace('.', ',');

  const financeSummary = useMemo(() => {
    let taxaLojaCents = 0;
    let taxaEntregaAppCents = 0;
    let saidaMoedasCuponsCents = 0;
    let prejuizosCents = 0;
    let totalPedidosValorCents = 0;
    let totalRepasseLojasCents = 0;
    let totalEntregasValorCents = 0;
    let totalRepasseEntregadoresCents = 0;

    for (const p of validPaidPedidosPanel) {
      const vApp = Math.max(0, toCents(p.valorApp));
      const tLoja = Math.max(0, toCents(p.taxaLoja));
      const tEntApp = Math.max(0, vApp - tLoja);
      const vLoja = Math.max(0, toCents(p.valorLoja));
      const tEntrega = Math.max(0, toCents(p.taxaEntrega));
      const vEntregador = Math.max(0, toCents(p.valorEntregador));
      const subtotalPedidoCents = Math.max(0, vLoja + tLoja);

      taxaLojaCents += tLoja;
      taxaEntregaAppCents += tEntApp;
      totalPedidosValorCents += subtotalPedidoCents;
      totalRepasseLojasCents += vLoja;
      totalEntregasValorCents += tEntrega;
      totalRepasseEntregadoresCents += vEntregador;
      saidaMoedasCuponsCents += toCents(p.creditoUsado) + toCents(p.descontoCupom);
    }

    let ajustePositivoCents = 0;
    for (const m of caixaMovsForPanel) {
      const adj = getCaixaProfitAdjustmentCents(m);
      if (adj < 0) {
        prejuizosCents += Math.abs(adj);
      } else if (adj > 0) {
        ajustePositivoCents += adj;
      }
      if (m.direcao === 'DEVOLUCAO') {
        const linkedP = m.pedidoId ? pedidosByIdPanel.get(Number(m.pedidoId)) : undefined;
        const impact = getDevolucaoNetProfitImpactCents(m, linkedP);
        if (impact < 0) {
          prejuizosCents += Math.abs(impact);
        } else if (impact > 0) {
          ajustePositivoCents += impact;
        }
      }
    }

    const totalEntradasCents = taxaLojaCents + taxaEntregaAppCents + ajustePositivoCents;
    const lucroLiquidoCents = totalEntradasCents - prejuizosCents;
    return {
      taxaLojaCents,
      taxaEntregaAppCents,
      saidaMoedasCuponsCents,
      prejuizosCents,
      lucroLiquidoCents,
      totalPedidosValorCents,
      totalRepasseLojasCents,
      totalEntregasValorCents,
      totalRepasseEntregadoresCents,
    };
  }, [validPaidPedidosPanel, caixaMovsForPanel, pedidosByIdPanel]);

  // ========================
  // TAB 10: REGISTROS STATE
  // ========================
  const [registroSearch, setRegistroSearch] = useState('');

  const filteredRegistros = useMemo(() => {
    const q = normText(registroSearch);
    if (!q) return data.registros;
    return data.registros.filter(
      (r) =>
        normText(r.admNome).includes(q) ||
        normText(r.tipo).includes(q) ||
        normText(r.descricao).includes(q)
    );
  }, [data.registros, registroSearch]);

  // ========================
  // HANDLERS
  // ========================
  const handleVerifyMasterPwdAndUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!financeUnlockPassword) return;
    setActionBusy(true);
    try {
      await apiFetch('/api/adm/verify-password', {
        method: 'POST',
        body: JSON.stringify({ password: financeUnlockPassword }),
      });
      setFinanceUnlocked(true);
      setFinanceUnlockPassword('');
      onNotify('ok', 'Financeiro desbloqueado.');
    } catch (err: unknown) {
      onNotify('err', err instanceof Error ? err.message : 'Senha ADM incorreta.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleSetInitialMasterPwd = async (e: React.FormEvent) => {
    e.preventDefault();
    const initialPwdErr = validateStrongPassword(newAdmMasterPassword);
    if (initialPwdErr) {
      onNotify('err', initialPwdErr);
      return;
    }
    if (newAdmMasterPassword !== confirmAdmMasterPassword) {
      onNotify('err', 'A confirmação da senha não confere.');
      return;
    }
    const res = await runAdmCall(
      () =>
        apiFetch('/api/adm/set-master-password', {
          method: 'POST',
          body: JSON.stringify({ newPassword: newAdmMasterPassword }),
        }),
      'Senha master do ADM configurada!'
    );
    if (res) {
      setAdmPasswordConfigured(true);
      setFinanceUnlocked(true);
      setNewAdmMasterPassword('');
      setConfirmAdmMasterPassword('');
      void loadAdmPasswordConfig();
    }
  };

  const handleChangeMasterPwd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (admPasswordConfigured && !changeAdmCurrentPwd.trim()) {
      onNotify('err', 'Informe a senha atual do ADM para alterar.');
      return;
    }
    const changePwdErr = validateStrongPassword(changeAdmNewPwd);
    if (changePwdErr) {
      onNotify('err', changePwdErr);
      return;
    }
    const res = await runAdmCall(
      () =>
        apiFetch('/api/adm/set-master-password', {
          method: 'POST',
          body: JSON.stringify({
            currentPassword: changeAdmCurrentPwd,
            newPassword: changeAdmNewPwd,
          }),
        }),
      'Senha master do ADM alterada!'
    );
    if (res) {
      setChangeAdmCurrentPwd('');
      setChangeAdmNewPwd('');
      void loadAdmPasswordConfig();
    }
  };

  const handleGenerateTempPassword = async (
    entityType: 'LOJA' | 'ENTREGADOR' | 'COLABORADOR' | 'SOCIO',
    id: number,
    label: string
  ) => {
    const res = await runAdmCall(() =>
      apiFetch<{ tempPassword: string }>('/api/adm/reset-temp-password', {
        method: 'POST',
        body: JSON.stringify({ entityType, id }),
      })
    );
    if (res?.tempPassword) {
      setTempPwdDialog({
        open: true,
        label,
        password: res.tempPassword,
      });
    }
  };

  const isWorking = busy || actionBusy;

  const overviewOnlineDriversCount = useMemo(
    () =>
      data.entregadores.filter((e) => {
        const effective = getEffectiveDriverStatus(e, presenceNowMs);
        return effective === 'ONLINE' || effective === 'EM_ROTA';
      }).length,
    [data.entregadores, presenceNowMs]
  );

  const stuckOrdersCount = useMemo(() => {
    const normLocked = lockedCity.trim().toLowerCase();
    const lojaCityMap = new Map<number, string>();
    for (const l of data.lojas) {
      lojaCityMap.set(l.id, (l.cidade || '').toLowerCase());
    }
    let count = 0;
    for (const p of data.pedidos) {
      if (!evaluatePedidoTravado(p).isTravado) continue;
      const city = lojaCityMap.get(p.lojaId) || '';
      if (normLocked && city && !city.includes(normLocked)) continue;
      count += 1;
    }
    return count;
  }, [data.pedidos, data.lojas, lockedCity]);

  return (
    <div className="min-h-[calc(100dvh-3rem)] bg-[#FFF8F3] text-slate-800 flex flex-col items-stretch overflow-x-clip">
      {/* Rede de Segurança: renderizada UMA ÚNICA VEZ no topo (só aparece quando houver pedido pago travado) */}
      <AdmStuckOrdersSafetyNet
        data={data}
        isMainAdmin={isMainAdmin}
        admNome={admNome}
        lockedCity={lockedCity}
        apiFetch={apiFetch}
        onRefresh={onRefresh}
        onNotify={onNotify}
        enableSideEffects={true}
      />

      {/* Mobile-Only Clean Tabs Hub (< lg): só as abas; ao clicar abre a tela inteira */}
      {!mobileTabOpen && (
        <div className="lg:hidden relative flex-1 w-full p-3.5 sm:p-5 overflow-hidden">
          <img
            src={admMobileBg}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#FFF8F3]/72 via-[#FFF8F3]/40 to-[#FFF3E8]/68 pointer-events-none"
          />
          <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-white/75 backdrop-blur-md border border-white/70 shadow-sm">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-expanded={sidebarOpen}
                aria-label="Abrir Menu ADM"
                title="Abrir Menu ADM"
                className="w-10 h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white inline-flex items-center justify-center shadow-xs shrink-0 cursor-pointer transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF6A00] truncate">
                  {isSocio
                    ? `Sócio · ${lockedCity || 'Cidade travada'}`
                    : customSession && !customSession.isAdmin
                    ? 'Colaborador'
                    : 'Administrador'}
                </p>
                <h1 className="text-lg font-extrabold text-slate-900 truncate">
                  {admNome}
                </h1>
              </div>
            </div>
            {pendingCadastrosCount > 0 && allowedTabs.includes('Cadastros') && (
              <button
                type="button"
                onClick={() => {
                  setActiveTab('Cadastros');
                  setMobileTabOpen(true);
                  window.scrollTo({ top: 0 });
                }}
                className="min-h-[38px] px-3 rounded-xl bg-red-600 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs shrink-0 cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{pendingCadastrosCount} na fila</span>
              </button>
            )}
          </div>

          {isSocio && lockedCity && (
            <div className="bg-[#FFF4EC]/92 backdrop-blur-md border border-[#FF6A00]/40 rounded-xl px-3.5 py-2.5 flex items-center gap-2 text-xs text-slate-900 shadow-sm">
              <Lock className="w-4 h-4 text-[#FF6A00] shrink-0" />
              <span>
                <strong>Cidade travada: {lockedCity.toUpperCase()}</strong>
              </span>
            </div>
          )}

          <nav
            aria-label="Abas do ADM"
            className="grid grid-cols-2 gap-3"
          >
            {sidebarMenuItems.map((entry) => {
              const isAtendimentos = entry === 'Atendimentos';
              const isMarketing = entry === 'Marketing e Promoções';
              const hasPending = entry === 'Cadastros' && pendingCadastrosCount > 0;
              const hasUnreadFeedbacks =
                entry === 'Feedbacks' && unreadFeedbacksCount > 0;
              return (
                <button
                  key={`mob-tab-${entry}`}
                  type="button"
                  onClick={() => handleSelectAdmMenuEntry(entry, true)}
                  className={`relative min-h-[96px] p-4 rounded-2xl border text-left flex flex-col justify-between gap-2.5 shadow-sm active:scale-[0.98] transition-all cursor-pointer ${
                    isAtendimentos
                      ? 'bg-[#FF6A00] border-[#E55F00] text-white'
                      : 'bg-white/88 backdrop-blur-md border-white/80 hover:border-[#FF6A00] text-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isAtendimentos
                          ? 'bg-white/20 text-white'
                          : 'bg-[#FFF0E6] text-[#FF6A00]'
                      }`}
                    >
                      {isMarketing ? (
                        <Megaphone className="w-4 h-4 shrink-0" />
                      ) : (
                        TAB_ICON_MAP[entry]
                      )}
                    </span>
                    {hasPending && (
                      <span className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-red-600 text-white text-[11px] font-black inline-flex items-center justify-center shadow-xs">
                        {pendingCadastrosCount}
                      </span>
                    )}
                    {hasUnreadFeedbacks && (
                      <span className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-red-600 text-white text-[11px] font-black inline-flex items-center justify-center shadow-xs">
                        {unreadFeedbacksCount}
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-extrabold leading-tight">
                    {entry}
                  </span>
                </button>
              );
            })}
          </nav>
          </div>
        </div>
      )}

      {/* Fundo escurecido ao abrir o Menu ADM */}
      <div
        aria-hidden="true"
        onClick={() => setSidebarOpen(false)}
        className={`fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-[1px] transition-opacity duration-200 ${
          sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Menu lateral em gaveta sobreposta (escondido por padrão em todas as páginas) */}
      <aside
        ref={sidebarRef}
        aria-hidden={!sidebarOpen}
        className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-[#FF6A00] text-white shadow-2xl flex flex-col transform transition-transform duration-200 ease-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full pointer-events-none'
        }`}
      >
        <div className="px-4 py-3.5 border-b border-white/20 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-white truncate">Menu ADM</p>
            <p className="text-[11px] font-medium text-white/90 truncate">
              {admNome} ·{' '}
              {isSocio
                ? `Sócio (${lockedCity || 'Cidade travada'})`
                : customSession && !customSession.isAdmin
                ? 'Colaborador'
                : 'Administrador'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Fechar Menu ADM"
            title="Fechar Menu ADM"
            className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav
          className="flex-1 overflow-y-auto flex flex-col gap-1 p-3"
          aria-label="Menu Administrativo"
        >
          {sidebarMenuItems.map((entry) => {
            const isMarketing = entry === 'Marketing e Promoções';
            const isActive = isMarketing
              ? marketingHubOpen || isMarketingSubTab || brindesOpen
              : !marketingHubOpen && !brindesOpen && activeTab === entry;
            const isAtendimentos = entry === 'Atendimentos';
            return (
              <button
                key={entry}
                type="button"
                tabIndex={sidebarOpen ? 0 : -1}
                onClick={() =>
                  handleSelectAdmMenuEntry(
                    entry,
                    typeof window !== 'undefined' && window.innerWidth < 1024
                  )
                }
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-extrabold text-left transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? isAtendimentos
                      ? 'bg-white text-[#FF6A00] shadow-sm ring-2 ring-white'
                      : 'bg-[#C24A00] text-white ring-1 ring-white/80 shadow-xs'
                    : isAtendimentos
                    ? 'bg-white/20 text-white ring-1 ring-white/70 hover:bg-white hover:text-[#FF6A00]'
                    : 'text-white/95 hover:bg-white/15 hover:text-white'
                }`}
              >
                {isMarketing ? (
                  <Megaphone className="w-4 h-4 shrink-0" />
                ) : (
                  TAB_ICON_MAP[entry]
                )}
                <span className="truncate flex-1">{entry}</span>
                {entry === 'Cadastros' && pendingCadastrosCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-black leading-none shadow-xs">
                    {pendingCadastrosCount}
                  </span>
                )}
                {entry === 'Feedbacks' && unreadFeedbacksCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-black leading-none shadow-xs">
                    {unreadFeedbacksCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Selo discreto da Rede de Segurança apenas dentro do Menu ADM */}
        <div className="px-3.5 py-2.5 border-t border-white/20 flex items-center justify-between gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-white/90 truncate">
            {stuckOrdersCount > 0 ? (
              <ShieldAlert className="w-3.5 h-3.5 text-yellow-200 shrink-0" />
            ) : (
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-200 shrink-0" />
            )}
            <span className="truncate">Rede de Segurança</span>
          </span>
          {stuckOrdersCount > 0 ? (
            <span className="px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-black leading-none shrink-0">
              {stuckOrdersCount} travado{stuckOrdersCount > 1 ? 's' : ''}
            </span>
          ) : (
            <span className="text-[10px] font-bold text-emerald-100 shrink-0">
              OK
            </span>
          )}
        </div>
      </aside>

      {/* Main Content Area — usa toda a largura da tela quando o menu está fechado */}
      <section
        className={`${
          mobileTabOpen ? 'block' : 'hidden lg:block'
        } flex-1 min-w-0 w-full relative overflow-x-hidden ${
          marketingHubOpen && allowedMarketingTabs.length > 0
            ? 'min-h-[calc(100dvh-56px)] flex flex-col bg-[#1F0E06]'
            : 'p-3 sm:p-5 lg:p-6 space-y-4 sm:space-y-5'
        }`}
      >
        {marketingHubOpen && allowedMarketingTabs.length > 0 && (
          <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
            <img
              src={marketingPromocoesBg}
              alt="Fundo temático de marketing e delivery BTM Food"
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/38 to-black/62"
            />
          </div>
        )}

        {/* Barra superior com botão ☰ visível em todas as páginas do Admin */}
        <div
          className={`relative z-10 flex items-center justify-between gap-2.5 ${
            marketingHubOpen && allowedMarketingTabs.length > 0
              ? 'px-4 pt-4 sm:px-6 sm:pt-5 pb-2 border-b border-white/15'
              : 'pb-2 border-b border-[#FFD6BA]'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-expanded={sidebarOpen}
              aria-label="Abrir Menu ADM"
              title="Abrir Menu ADM"
              className="h-10 w-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white inline-flex items-center justify-center shadow-sm shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileTabOpen(false);
                window.scrollTo({ top: 0 });
              }}
              className={`lg:hidden min-h-[40px] px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs shrink-0 cursor-pointer transition-colors ${
                marketingHubOpen && allowedMarketingTabs.length > 0
                  ? 'bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white'
                  : 'bg-white border border-[#FFD6BA] hover:bg-[#FFF0E6] text-[#FF6A00]'
              }`}
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Abas</span>
            </button>
            <div
              className={`min-w-0 flex-1 flex items-center gap-2 ${
                marketingHubOpen && allowedMarketingTabs.length > 0
                  ? 'text-white'
                  : 'text-slate-900'
              }`}
            >
              <span
                className={`shrink-0 ${
                  marketingHubOpen && allowedMarketingTabs.length > 0
                    ? 'text-orange-300'
                    : 'text-[#FF6A00]'
                }`}
              >
                {brindesOpen ? (
                  <Gift className="w-4 h-4 shrink-0" />
                ) : marketingHubOpen ? (
                  <Megaphone className="w-4 h-4 shrink-0" />
                ) : (
                  TAB_ICON_MAP[activeTab]
                )}
              </span>
              <span className="text-sm font-extrabold truncate">
                {brindesOpen
                  ? 'Enviar Brinde'
                  : marketingHubOpen
                  ? 'Marketing e Promoções'
                  : activeTab === 'Cupom e Avisos' && cupomAvisosSection === 'CUPONS'
                  ? 'Cupons'
                  : activeTab === 'Cupom e Avisos' && cupomAvisosSection === 'AVISOS'
                  ? 'Avisos'
                  : activeTab}
              </span>
            </div>
          </div>
        </div>
        {isSocio && lockedCity && (
          <div
            className={`relative z-10 rounded-xl px-4 py-2.5 flex items-center gap-2.5 text-xs shadow-xs ${
              marketingHubOpen && allowedMarketingTabs.length > 0
                ? 'mx-4 mt-3 sm:mx-6 bg-black/40 backdrop-blur-md border border-white/25 text-white'
                : 'bg-[#FFF4EC] border border-[#FF6A00]/40 text-slate-900'
            }`}
          >
            <Lock
              className={`w-4 h-4 shrink-0 ${
                marketingHubOpen && allowedMarketingTabs.length > 0
                  ? 'text-orange-300'
                  : 'text-[#FF6A00]'
              }`}
            />
            <span>
              <strong>
                Acesso de Sócio travado na cidade: {lockedCity.toUpperCase()}
              </strong>{' '}
              — Você só tem permissão para visualizar e movimentar dados desta cidade.
            </span>
          </div>
        )}
        {/* ======================== HUB: MARKETING E PROMOÇÕES ======================== */}
        {marketingHubOpen && allowedMarketingTabs.length > 0 && (
          <div className="relative z-10 flex-1 flex flex-col px-4 py-6 sm:px-8 sm:py-10">
            <header className="text-center pt-1 pb-6 sm:pt-2 sm:pb-8">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] [text-wrap:balance]">
                Marketing e Promoções
              </h1>
            </header>

            <div className="flex-1 flex items-center justify-center pb-8 sm:pb-12">
              <div className="w-full max-w-4xl grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">
                {allowedMarketingTabs.includes('Cupom e Avisos') && (
                  <>
                    {/* 1. Cupons */}
                    <button
                      type="button"
                      onClick={() => {
                        setCupomAvisosSection('CUPONS');
                        setActiveTab('Cupom e Avisos');
                        setMarketingHubOpen(false);
                        window.scrollTo({ top: 0 });
                      }}
                      className="group w-full min-h-[136px] sm:min-h-[156px] p-4 sm:p-5 rounded-2xl bg-white/15 hover:bg-white/24 backdrop-blur-md border border-white/30 hover:border-white/60 shadow-[0_8px_28px_rgba(0,0,0,0.28)] flex flex-col items-center justify-center gap-3 text-center text-white cursor-pointer transition-all duration-150 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
                    >
                      <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600 ring-2 ring-white/45 shadow-[0_8px_22px_rgba(16,185,129,0.5)] flex items-center justify-center text-white transition-transform duration-150 group-hover:scale-105 shrink-0">
                        <TicketPercent className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />
                      </span>
                      <span className="text-[13px] sm:text-sm font-bold leading-snug text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)] [text-wrap:balance]">
                        Cupons
                      </span>
                    </button>

                    {/* 2. Avisos */}
                    <button
                      type="button"
                      onClick={() => {
                        setCupomAvisosSection('AVISOS');
                        setActiveTab('Cupom e Avisos');
                        setMarketingHubOpen(false);
                        window.scrollTo({ top: 0 });
                      }}
                      className="group w-full min-h-[136px] sm:min-h-[156px] p-4 sm:p-5 rounded-2xl bg-white/15 hover:bg-white/24 backdrop-blur-md border border-white/30 hover:border-white/60 shadow-[0_8px_28px_rgba(0,0,0,0.28)] flex flex-col items-center justify-center gap-3 text-center text-white cursor-pointer transition-all duration-150 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
                    >
                      <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 ring-2 ring-white/45 shadow-[0_8px_22px_rgba(59,130,246,0.5)] flex items-center justify-center text-white transition-transform duration-150 group-hover:scale-105 shrink-0">
                        <Megaphone className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />
                      </span>
                      <span className="text-[13px] sm:text-sm font-bold leading-snug text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)] [text-wrap:balance]">
                        Avisos
                      </span>
                    </button>
                  </>
                )}

                {/* 3. Cupom Especial (ticket dourado com estrela) */}
                {allowedMarketingTabs.includes('Cupom Especial') && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('Cupom Especial');
                      setMarketingHubOpen(false);
                      window.scrollTo({ top: 0 });
                    }}
                    className="group w-full min-h-[136px] sm:min-h-[156px] p-4 sm:p-5 rounded-2xl bg-white/15 hover:bg-white/24 backdrop-blur-md border border-white/30 hover:border-white/60 shadow-[0_8px_28px_rgba(0,0,0,0.28)] flex flex-col items-center justify-center gap-3 text-center text-white cursor-pointer transition-all duration-150 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
                  >
                    <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-yellow-300 via-amber-400 to-orange-500 ring-2 ring-white/50 shadow-[0_8px_22px_rgba(245,158,11,0.55)] flex items-center justify-center text-white transition-transform duration-150 group-hover:scale-105 shrink-0">
                      <svg
                        viewBox="0 0 32 32"
                        className="w-8 h-8 sm:w-9 sm:h-9"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M5 10.5A2.5 2.5 0 0 1 7.5 8h17A2.5 2.5 0 0 1 27 10.5v2.8a2.7 2.7 0 0 0 0 5.4v2.8a2.5 2.5 0 0 1-2.5 2.5h-17A2.5 2.5 0 0 1 5 21.5v-2.8a2.7 2.7 0 0 0 0-5.4v-2.8Z"
                          fill="#FEF08A"
                          stroke="#92400E"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <path
                          d="m16 11.4 1.35 2.74 3.02.44-2.18 2.13.52 3.01L16 18.3l-2.71 1.42.52-3.01-2.18-2.13 3.02-.44L16 11.4Z"
                          fill="#D97706"
                          stroke="#92400E"
                          strokeWidth="1.1"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-[13px] sm:text-sm font-bold leading-snug text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)] [text-wrap:balance]">
                      Cupom Especial
                    </span>
                  </button>
                )}

                {/* 4. Carrossel Publicidade (imagens deslizando) */}
                {allowedMarketingTabs.includes('Carrossel Publicidade') && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('Carrossel Publicidade');
                      setMarketingHubOpen(false);
                      window.scrollTo({ top: 0 });
                    }}
                    className="group w-full min-h-[136px] sm:min-h-[156px] p-4 sm:p-5 rounded-2xl bg-white/15 hover:bg-white/24 backdrop-blur-md border border-white/30 hover:border-white/60 shadow-[0_8px_28px_rgba(0,0,0,0.28)] flex flex-col items-center justify-center gap-3 text-center text-white cursor-pointer transition-all duration-150 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
                  >
                    <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-fuchsia-400 via-purple-500 to-violet-700 ring-2 ring-white/45 shadow-[0_8px_22px_rgba(168,85,247,0.5)] flex items-center justify-center text-white transition-transform duration-150 group-hover:scale-105 shrink-0">
                      <svg
                        viewBox="0 0 32 32"
                        className="w-8 h-8 sm:w-9 sm:h-9"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect
                          x="3.5"
                          y="10"
                          width="5"
                          height="12"
                          rx="1.8"
                          fill="white"
                          fillOpacity="0.45"
                        />
                        <rect
                          x="23.5"
                          y="10"
                          width="5"
                          height="12"
                          rx="1.8"
                          fill="white"
                          fillOpacity="0.45"
                        />
                        <rect
                          x="9.5"
                          y="7.5"
                          width="13"
                          height="17"
                          rx="2.6"
                          fill="white"
                        />
                        <circle cx="13.5" cy="12" r="1.6" fill="#A855F7" />
                        <path
                          d="M11 21.2 14.3 17l2.6 2.8 1.9-2.2 2.2 3.6H11Z"
                          fill="#7C3AED"
                        />
                      </svg>
                    </span>
                    <span className="text-[13px] sm:text-sm font-bold leading-snug text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)] [text-wrap:balance]">
                      Carrossel Publicidade
                    </span>
                  </button>
                )}

                {/* 5. Cartões Presente BTM (cartão com laço de presente) */}
                {allowedMarketingTabs.includes('Cartões Presente BTM') && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('Cartões Presente BTM');
                      setMarketingHubOpen(false);
                      window.scrollTo({ top: 0 });
                    }}
                    className="group w-full min-h-[136px] sm:min-h-[156px] p-4 sm:p-5 rounded-2xl bg-white/15 hover:bg-white/24 backdrop-blur-md border border-white/30 hover:border-white/60 shadow-[0_8px_28px_rgba(0,0,0,0.28)] flex flex-col items-center justify-center gap-3 text-center text-white cursor-pointer transition-all duration-150 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
                  >
                    <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-pink-400 via-rose-500 to-red-500 ring-2 ring-white/45 shadow-[0_8px_22px_rgba(244,63,94,0.5)] flex items-center justify-center text-white transition-transform duration-150 group-hover:scale-105 shrink-0">
                      <svg
                        viewBox="0 0 32 32"
                        className="w-8 h-8 sm:w-9 sm:h-9"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect
                          x="4"
                          y="10"
                          width="24"
                          height="15"
                          rx="3"
                          fill="white"
                        />
                        <rect x="4" y="15.8" width="24" height="3.2" fill="#F43F5E" />
                        <rect x="14.2" y="10" width="3.6" height="15" fill="#F43F5E" />
                        <path
                          d="M16 10.6c-2.6-3.6-6.2-3.4-5.4-.5.4 1.3 2.7 1.3 5.4.5Zm0 0c2.6-3.6 6.2-3.4 5.4-.5-.4 1.3-2.7 1.3-5.4.5Z"
                          fill="#FFE4E6"
                          stroke="#BE123C"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        />
                        <circle cx="16" cy="10.4" r="1.7" fill="#BE123C" />
                      </svg>
                    </span>
                    <span className="text-[13px] sm:text-sm font-bold leading-snug text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)] [text-wrap:balance]">
                      Cartões Presente BTM
                    </span>
                  </button>
                )}

                {/* 6. Enviar Brinde (caixa de presente — exclusivo Admin principal) */}
                {isMainAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      setBrindesOpen(true);
                      setMarketingHubOpen(false);
                      window.scrollTo({ top: 0 });
                    }}
                    className="group w-full min-h-[136px] sm:min-h-[156px] p-4 sm:p-5 rounded-2xl bg-white/15 hover:bg-white/24 backdrop-blur-md border border-white/30 hover:border-white/60 shadow-[0_8px_28px_rgba(0,0,0,0.28)] flex flex-col items-center justify-center gap-3 text-center text-white cursor-pointer transition-all duration-150 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
                  >
                    <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-orange-300 via-[#FF6A00] to-red-600 ring-2 ring-white/50 shadow-[0_8px_22px_rgba(255,106,0,0.58)] flex items-center justify-center text-white transition-transform duration-150 group-hover:scale-105 shrink-0">
                      <Gift className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />
                    </span>
                    <span className="text-[13px] sm:text-sm font-bold leading-snug text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)] [text-wrap:balance]">
                      Enviar Brinde
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
        {/* ======================== ENVIAR BRINDE (EXCLUSIVO ADMIN) ======================== */}
        {brindesOpen && isMainAdmin && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => {
                setBrindesOpen(false);
                setMarketingHubOpen(true);
                window.scrollTo({ top: 0 });
              }}
              className="min-h-[40px] px-3.5 rounded-xl bg-[#FFF4EC] hover:bg-[#FFE6D4] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Voltar para Marketing e Promoções</span>
            </button>
            <AdmBrindesTab
              data={data}
              admNome={admNome}
              apiFetch={apiFetch}
              onRefreshBootstrap={onRefresh}
              onNotify={onNotify}
            />
          </div>
        )}
        {/* Voltar para Marketing e Promoções quando dentro de uma das 4 abas */}
        {!marketingHubOpen && !brindesOpen && isMarketingSubTab && (
          <div>
            <button
              type="button"
              onClick={() => {
                setMarketingHubOpen(true);
                window.scrollTo({ top: 0 });
              }}
              className="min-h-[40px] px-3.5 rounded-xl bg-[#FFF4EC] hover:bg-[#FFE6D4] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Voltar para Marketing e Promoções</span>
            </button>
          </div>
        )}
        {/* ======================== TAB 1: MEU PAINEL ======================== */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Meu Painel' && (
          <div className="space-y-3 sm:space-y-4">
            {/* Banner Principal Laranja compacto (~metade da altura anterior) */}
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FF6A00] via-[#EA580C] to-[#9A3412] shadow-md min-h-[104px] sm:min-h-[118px] lg:min-h-[130px] flex items-center">
              <img
                src={admPainelHeroImg}
                alt="Administração de delivery BTM Food com pedidos, loja e entregador"
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#2B1002]/92 via-[#7C2D12]/72 to-[#FF6A00]/22"
              />
              <div className="relative z-10 w-full px-4 py-3 sm:px-6 sm:py-4 lg:px-7 max-w-2xl space-y-0.5 sm:space-y-1">
                <p className="text-[11px] sm:text-xs font-semibold text-orange-100 leading-tight">
                  {painelGreeting}
                </p>
                <h1 className="text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold tracking-tight text-white leading-tight [text-wrap:balance]">
                  Meu Painel
                </h1>
                <p className="text-[11px] sm:text-xs text-orange-50/95 leading-snug max-w-xl">
                  Acompanhe lojas, entregadores, clientes, pedidos de hoje e pendências em um só lugar.
                </p>
              </div>
            </section>

            {/* 5 Cards compactos com número visível sobre a imagem (2 por linha no celular, todos visíveis no PC) */}
            <section
              aria-label="Resumo operacional"
              className="grid grid-cols-2 lg:grid-cols-6 gap-2.5 sm:gap-3.5"
            >
              {(
                [
                  {
                    id: 'lojas',
                    title: 'Lojas',
                    value: data.lojas.length,
                    subtitle: `${activeLojasCount} ${activeLojasCount === 1 ? 'ativa agora' : 'ativas agora'}`,
                    image: admCardLojasImg,
                    alt: 'Balcão de restaurante com pedidos prontos para entrega',
                    colSpan: 'lg:col-span-2',
                    heightClass: 'h-[124px] sm:h-[144px] lg:h-[164px]',
                    enabled: allowedTabs.includes('Atendimentos'),
                    onClick: () => openAtendimentosAt('LOJAS'),
                  },
                  {
                    id: 'entregadores',
                    title: 'Entregadores',
                    value: data.entregadores.length,
                    subtitle: `${overviewOnlineDriversCount} online agora`,
                    image: admCardEntregadoresImg,
                    alt: 'Entregador com mochila térmica laranja ao lado da moto',
                    colSpan: 'lg:col-span-2',
                    heightClass: 'h-[124px] sm:h-[144px] lg:h-[164px]',
                    enabled: allowedTabs.includes('Atendimentos'),
                    onClick: () => openAtendimentosAt('ENTREGADORES'),
                  },
                  {
                    id: 'clientes',
                    title: 'Clientes',
                    value: data.clientes.length,
                    subtitle: `${activeClientesCount} ${activeClientesCount === 1 ? 'ativo' : 'ativos'}`,
                    image: admCardClientesImg,
                    alt: 'Clientes reunidos à mesa aproveitando refeições entregues',
                    colSpan: 'lg:col-span-2',
                    heightClass: 'h-[124px] sm:h-[144px] lg:h-[164px]',
                    enabled: allowedTabs.includes('Atendimentos'),
                    onClick: () => openAtendimentosAt('CLIENTES'),
                  },
                  {
                    id: 'pedidos',
                    title: 'Pedidos de hoje',
                    value: ordersTodayCount,
                    subtitle:
                      ordersTodayCount === 0
                        ? 'nenhum hoje'
                        : ordersTodayCount === 1
                        ? 'pedido hoje'
                        : 'pedidos hoje',
                    image: admCardPedidosImg,
                    alt: 'Sacolas e embalagens de delivery organizadas no balcão',
                    colSpan: 'lg:col-span-3',
                    heightClass: 'h-[124px] sm:h-[144px] lg:h-[154px]',
                    enabled: allowedTabs.includes('Atendimentos'),
                    onClick: () => openAtendimentosAt('PEDIDOS'),
                  },
                  {
                    id: 'pendencias',
                    title: 'Pendências',
                    value: pendingCadastrosCount,
                    subtitle:
                      pendingCadastrosCount === 0
                        ? 'nenhum aguardando'
                        : 'aguardando aprovação',
                    image: admCardPendenciasImg,
                    alt: 'Mesa de análise com pasta laranja para aprovação de cadastros',
                    colSpan: 'col-span-2 lg:col-span-3',
                    heightClass: 'h-[112px] sm:h-[136px] lg:h-[154px]',
                    enabled: allowedTabs.includes('Cadastros'),
                    onClick: () => {
                      if (allowedTabs.includes('Cadastros')) {
                        setActiveTab('Cadastros');
                      }
                    },
                  },
                ] as const
              ).map((card) => (
                <button
                  key={card.id}
                  type="button"
                  disabled={!card.enabled}
                  onClick={card.onClick}
                  className={`${card.colSpan} ${card.heightClass} group relative w-full text-left rounded-2xl overflow-hidden border ${
                    card.id === 'pendencias' && card.value > 0
                      ? 'border-amber-300 ring-1 ring-amber-300/60'
                      : 'border-orange-200/80'
                  } shadow-sm bg-gradient-to-br from-[#FF6A00] via-[#EA580C] to-[#9A3412] transition-all duration-200 ${
                    card.enabled
                      ? 'cursor-pointer hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2'
                      : 'opacity-80 cursor-default'
                  }`}
                >
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E0A02]/92 via-[#2B1002]/52 to-black/15"
                  />

                  <div className="relative z-10 h-full w-full p-2.5 sm:p-4 flex flex-col justify-end gap-0.5 sm:gap-1 min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 min-w-0">
                      <span className="text-[13px] sm:text-base lg:text-lg font-extrabold text-white leading-tight drop-shadow-sm truncate">
                        {card.title}
                      </span>
                      <span className="text-2xl sm:text-3xl lg:text-4xl font-black font-mono-num tabular-nums text-[#FFBA82] leading-none drop-shadow-sm shrink-0">
                        {card.value}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 min-w-0">
                      <span
                        className={`text-[11px] sm:text-xs font-semibold leading-tight truncate ${
                          card.id === 'pendencias' && card.value > 0
                            ? 'text-amber-200'
                            : 'text-orange-50/95'
                        }`}
                      >
                        {card.subtitle}
                      </span>
                      {card.enabled && (
                        <ArrowRight
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-200 shrink-0 group-hover:translate-x-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </section>

            {/* Email Confirmation Box */}
            <div className="bg-white border border-[#FFD6BA] rounded-xl overflow-hidden shadow-xs">
              <div className="bg-[#FF6A00] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-white" />
                  <div>
                    <h2 className="text-sm font-extrabold text-white">
                      Confirmação de E-mail nos Cadastros
                    </h2>
                    <p className="text-[11px] text-white/90">
                      Acompanhe quem já clicou no link de confirmação e quem ainda está pendente.
                    </p>
                  </div>
                </div>
                <div className="inline-flex rounded-lg border border-white/30 bg-[#D95300] p-0.5 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setEmailVerifyTab('PENDENTES')}
                    className={`px-3 py-1.5 rounded-md transition-colors ${
                      emailVerifyTab === 'PENDENTES'
                        ? 'bg-[#B34300] text-white ring-1 ring-white/75'
                        : 'text-white/90 hover:bg-white/10'
                    }`}
                  >
                    Não confirmaram ({pendingEmailCount})
                  </button>
                  <button
                    type="button"
                    onClick={() => setEmailVerifyTab('CONFIRMADOS')}
                    className={`px-3 py-1.5 rounded-md transition-colors ${
                      emailVerifyTab === 'CONFIRMADOS'
                        ? 'bg-[#B34300] text-white ring-1 ring-white/75'
                        : 'text-white/90 hover:bg-white/10'
                    }`}
                  >
                    Já confirmaram ({confirmedEmailCount})
                  </button>
                </div>
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-orange-100">
                {emailVerificationEntries
                  .filter((item) =>
                    emailVerifyTab === 'PENDENTES' ? !item.verificado : item.verificado
                  )
                  .slice(0, 60)
                  .map((item) => (
                    <div
                      key={`${item.portal}-${item.id}`}
                      className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs hover:bg-[#FFF8F3]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono-num text-[11px] font-bold text-[#FF6A00]">
                            [{item.portal}]
                          </span>
                          <span className="font-bold text-slate-900">{item.nome}</span>
                          <span className="text-slate-500">{item.email}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {item.verificado ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Confirmado
                          </span>
                        ) : (
                          <>
                            <button
                              type="button"
                              disabled={isWorking}
                              onClick={() =>
                                void runAdmCall(
                                  () =>
                                    apiFetch('/api/auth/send-verification', {
                                      method: 'POST',
                                      body: JSON.stringify({
                                        email: item.email,
                                        tipo: item.portal,
                                        targetId: item.id,
                                        nome: item.nome,
                                      }),
                                    }),
                                  `E-mail de confirmação reenviado para ${item.email}`
                                )
                              }
                              className="h-8 px-2.5 rounded-lg bg-[#EA580C] hover:bg-[#D44D06] text-white font-bold"
                            >
                              Reenviar link
                            </button>
                            <button
                              type="button"
                              disabled={isWorking}
                              onClick={() =>
                                void runAdmCall(
                                  () =>
                                    apiFetch('/api/adm/confirm-user-email', {
                                      method: 'POST',
                                      body: JSON.stringify({
                                        portal: item.portal,
                                        targetId: item.id,
                                      }),
                                    }),
                                  `E-mail de ${item.nome} liberado pelo ADM!`
                                )
                              }
                              className="h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white font-bold"
                            >
                              Confirmar agora
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                {emailVerificationEntries.filter((item) =>
                  emailVerifyTab === 'PENDENTES' ? !item.verificado : item.verificado
                ).length === 0 && (
                  <div className="p-6 text-center text-xs text-slate-500">
                    Nenhum cadastro nesta lista.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ===================== TAB 2: ATENDIMENTOS ===================== */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Atendimentos' && (
          <AdmAtendimentosTab
            key={`${atendimentosInitialSection}-${atendimentosResetTick}`}
            initialSection={atendimentosInitialSection}
            data={data}
            admNome={admNome}
            isMainAdmin={isMainAdmin}
            isWorking={isWorking}
            lockedCity={lockedCity}
            presenceNowMs={presenceNowMs}
            admPlatformRules={admPlatformRules}
            apiFetch={apiFetch}
            runAdmCall={runAdmCall}
            onRefresh={onRefresh}
            onNotify={onNotify}
            onOpenAddLoja={() => {
              setNewLoja((f) => ({
                ...f,
                comissaoPct: String(admPlatformRules.taxaLojaAppPct),
              }));
              setAddLojaOpen(true);
            }}
            onExportLojasBackup={() => void handleExportLojasBackup()}
            exportingBackup={exportingBackup}
            onOpenLojaGear={(l) => {
              setLojaGearId(l.id);
              setLojaGearMode('MENU');
              setLojaFinanceUnlockedPwd(null);
              setLojaCidadeInput(l.cidade || '');
              setLojaEstadoInput(l.estado || '');
              setLojaSettleAmount('');
            }}
            onOpenAddDriver={() => setAddDriverOpen(true)}
            onOpenFinalizeOrder={() => setFinalizeOrderOpen(true)}
            openDeliverableOrdersCount={openDeliverableOrders.length}
            onOpenDriverGear={(ent) => {
              setDriverGearId(ent.id);
              setDriverGearMode('MENU');
              setDriverFinanceUnlockedPwd(null);
              setDriverSettleAmount('');
            }}
            onDecideVehicleChange={handleDecideVehicleChange}
            vehicleReqBusyId={vehicleReqBusyId}
            onOpenClientCoupon={(cli) => {
              setClientCouponTarget(cli);
              setClientCouponForm({
                codigo: `VIP${cli.id}${Math.floor(10 + Math.random() * 89)}`,
                tipo: 'PERCENTUAL',
                valor: '15',
                minSubtotal: '0',
                validadeAte: '',
              });
            }}
            onOpenDeleteClient={(cli) => {
              setDeleteEntityTarget({
                tipo: 'CLIENTE',
                id: cli.id,
                nome: cli.nome,
                docLabel: cli.cpf ? `CPF: ${cli.cpf}` : cli.email || 'Sem CPF',
              });
              setDeleteEntityPwd('');
              setDeleteEntityError(null);
            }}
            onOpenDeleteLoja={(loja) => {
              setDeleteEntityTarget({
                tipo: 'LOJA',
                id: loja.id,
                nome: loja.nome,
                docLabel: loja.documento
                  ? `CPF/CNPJ: ${loja.documento}`
                  : loja.email || 'Sem documento',
              });
              setDeleteEntityPwd('');
              setDeleteEntityError(null);
            }}
            onOpenDeleteDriver={(ent) => {
              setDeleteEntityTarget({
                tipo: 'ENTREGADOR',
                id: ent.id,
                nome: ent.nome,
                docLabel: ent.cpf ? `CPF: ${ent.cpf}` : ent.email || 'Sem CPF',
              });
              setDeleteEntityPwd('');
              setDeleteEntityError(null);
            }}
            onOpenClientGear={(cli) => {
              setClientGearId(cli.id);
              setClientGearMode('MENU');
            }}
            resetDetailSignal={atendimentosResetTick}
          />
        )}

        {/* ===================== TAB 3: CADASTROS ===================== */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Cadastros' && (
          <AdmCadastrosTab
            data={data}
            lockedCity={lockedCity}
            presenceNowMs={presenceNowMs}
            canDeleteClientePhoto={isMainAdmin}
            apiFetch={apiFetch}
            onRefreshBootstrap={onRefresh}
            onNotify={onNotify}
            onPendingCountChange={setLivePendingCadastrosCount}
          />
        )}

        {/* ==================== TAB 6: CUPOM E AVISOS ==================== */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Cupom e Avisos' && (
          <div className="space-y-5">
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">
                {cupomAvisosSection === 'CUPONS'
                  ? 'Cupons'
                  : cupomAvisosSection === 'AVISOS'
                  ? 'Avisos'
                  : 'Cupom e Avisos'}
              </h1>
              <p className="text-xs text-slate-500">
                {cupomAvisosSection === 'CUPONS'
                  ? 'Crie e gerencie cupons segmentados por cidade ou loja.'
                  : cupomAvisosSection === 'AVISOS'
                  ? 'Dispare avisos nos sininhos dos apps e mensagens de educação no trânsito.'
                  : 'Crie cupons segmentados e dispare avisos nos sininhos dos apps.'}
              </p>
            </div>

            <div
              className={`grid grid-cols-1 gap-5 ${
                cupomAvisosSection === 'BOTH' ? 'lg:grid-cols-2' : 'max-w-3xl'
              }`}
            >
              {/* Gerar Cupom */}
              {cupomAvisosSection !== 'AVISOS' && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!couponCodigo.trim()) {
                    onNotify('err', 'Informe o código do cupom.');
                    return;
                  }
                  if (couponScopeMode === 'SELECTED' && couponSelectedLojaIds.length === 0) {
                    onNotify('err', 'Selecione pelo menos uma loja.');
                    return;
                  }
                  if (couponScopeMode === 'CITY' && !couponCidade.trim()) {
                    onNotify('err', 'Informe a cidade do cupom.');
                    return;
                  }
                  const ok = await runAdmCall(
                    () =>
                      apiFetch('/api/cupons', {
                        method: 'POST',
                        body: JSON.stringify({
                          codigo: couponCodigo.trim().toUpperCase(),
                          tipo: couponTipo,
                          valor: couponTipo === 'FRETE_GRATIS' ? 0 : Number(couponValor) || 0,
                          minSubtotal: Number(couponMinSubtotal) || 0,
                          maxUsos: couponMaxUsos ? Number(couponMaxUsos) : null,
                          validadeAte: couponValidade || null,
                          lojaScope: couponScopeMode,
                          lojasIds:
                            couponScopeMode === 'SELECTED'
                              ? couponSelectedLojaIds
                              : undefined,
                          cidade:
                            couponScopeMode === 'CITY' ? couponCidade.trim() : undefined,
                        }),
                      }),
                    `Cupom ${couponCodigo.trim().toUpperCase()} criado com sucesso!`
                  );
                  if (ok) {
                    setCouponCodigo('');
                    setCouponSelectedLojaIds([]);
                    setCouponCidade('');
                  }
                }}
                className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3.5 shadow-xs"
              >
                <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
                  <Tag className="w-4 h-4 text-[#FF6A00]" />
                  <h2 className="text-sm font-extrabold text-slate-900">Gerar Cupom</h2>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Alcance do Cupom *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'ALL', label: 'Todas as lojas' },
                        { id: 'SELECTED', label: 'Só lojas selecionadas' },
                        { id: 'CITY', label: 'Só uma cidade' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          if (lockedCity && opt.id === 'ALL') {
                            onNotify('err', `Você só tem permissão para ${lockedCity}`);
                            return;
                          }
                          setCouponScopeMode(opt.id);
                        }}
                        className={`min-h-[40px] sm:h-9 px-3 sm:px-2 rounded-lg text-xs sm:text-[11px] font-bold transition-colors ${
                          couponScopeMode === opt.id
                            ? 'bg-[#C24A00] text-white ring-2 ring-[#FF6A00]'
                            : 'bg-[#FF6A00]/85 hover:bg-[#FF6A00] text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {couponScopeMode === 'SELECTED' && (
                  <div className="border border-slate-200 rounded-lg p-2.5 max-h-36 overflow-y-auto space-y-1.5 bg-slate-50">
                    <p className="text-[11px] font-bold text-slate-600">
                      Escolha as lojas ({couponSelectedLojaIds.length} selecionadas):
                    </p>
                    {data.lojas.map((l) => {
                      const checked = couponSelectedLojaIds.includes(l.id);
                      return (
                        <label
                          key={l.id}
                          className="flex items-center gap-2 text-xs text-slate-800 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              setCouponSelectedLojaIds((prev) =>
                                e.target.checked
                                  ? [...prev, l.id]
                                  : prev.filter((id) => id !== l.id)
                              );
                            }}
                            className="accent-[#FF6A00]"
                          />
                          <span>
                            {l.nome} {l.cidade ? `(${l.cidade})` : ''}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                )}

                {couponScopeMode === 'CITY' && (
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Cidade * {lockedCity ? `(Travada: ${lockedCity})` : ''}
                    </label>
                    <input
                      type="text"
                      list="btmfood-known-cities"
                      readOnly={Boolean(lockedCity)}
                      value={couponCidade}
                      onChange={(e) => {
                        if (lockedCity) {
                          onNotify('err', `Você só tem permissão para ${lockedCity}`);
                          return;
                        }
                        setCouponCidade(e.target.value);
                      }}
                      placeholder="Ex: Alegre, Guaçuí..."
                      className={`w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00] ${
                        lockedCity ? 'bg-slate-100 text-slate-700 cursor-not-allowed' : ''
                      }`}
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Código do Cupom *
                    </label>
                    <input
                      type="text"
                      required
                      value={couponCodigo}
                      onChange={(e) => setCouponCodigo(e.target.value.toUpperCase())}
                      placeholder="Ex: BTMFOOD10"
                      className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num uppercase focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Tipo de Cupom *
                    </label>
                    <select
                      value={couponTipo}
                      onChange={(e) =>
                        setCouponTipo(e.target.value as 'PERCENTUAL' | 'FRETE_GRATIS')
                      }
                      className="w-full h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:border-[#FF6A00]"
                    >
                      <option value="PERCENTUAL">Porcentagem %</option>
                      <option value="FRETE_GRATIS">Frete Grátis</option>
                    </select>
                  </div>

                  {couponTipo === 'PERCENTUAL' && (
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Porcentagem de Desconto (%) *
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="100"
                        step="1"
                        required
                        value={couponValor}
                        onChange={(e) => setCouponValor(e.target.value)}
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Pedido Mínimo (R$)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={couponMinSubtotal}
                      onChange={(e) => setCouponMinSubtotal(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Limite de Usos
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={couponMaxUsos}
                      onChange={(e) => setCouponMaxUsos(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Validade até
                    </label>
                    <input
                      type="date"
                      value={couponValidade}
                      onChange={(e) => setCouponValidade(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isWorking}
                  className="w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-50"
                >
                  Criar Cupom
                </button>
              </form>
              )}

              {/* Disparar Notificação nos sininhos */}
              {cupomAvisosSection !== 'CUPONS' && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const selectedPortals = (
                    ['LOJA', 'ENTREGADOR', 'CLIENTE'] as const
                  ).filter((k) => bellPortals[k]);
                  if (selectedPortals.length === 0) {
                    onNotify(
                      'err',
                      'Marque pelo menos um app (Loja, Entregador ou Cliente).'
                    );
                    return;
                  }
                  if (bellCityScope === 'SPECIFIC' && !bellCityName.trim()) {
                    onNotify('err', 'Informe a cidade para o aviso.');
                    return;
                  }
                  const ok = await runAdmCall(
                    () =>
                      apiFetch('/api/notificacoes', {
                        method: 'POST',
                        body: JSON.stringify({
                          portals: selectedPortals,
                          cidade:
                            bellCityScope === 'SPECIFIC' ? bellCityName.trim() : '',
                          durationDays: Number(bellDurationDays),
                          titulo: bellTitulo.trim(),
                          mensagem: bellMensagem.trim(),
                        }),
                      }),
                    'Notificação disparada nos sininhos selecionados!'
                  );
                  if (ok) {
                    setBellTitulo('');
                    setBellMensagem('');
                  }
                }}
                className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3.5 shadow-xs"
              >
                <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
                  <Bell className="w-4 h-4 text-[#FF6A00]" />
                  <h2 className="text-sm font-extrabold text-slate-900">
                    Disparar Notificação nos Sininho dos Apps
                  </h2>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1.5">
                    Onde vai aparecer *
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {(
                      [
                        { id: 'LOJA', label: 'App da Loja' },
                        { id: 'ENTREGADOR', label: 'App do Entregador' },
                        { id: 'CLIENTE', label: 'App do Cliente' },
                      ] as const
                    ).map((opt) => (
                      <label
                        key={opt.id}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={bellPortals[opt.id]}
                          onChange={(e) =>
                            setBellPortals((prev) => ({
                              ...prev,
                              [opt.id]: e.target.checked,
                            }))
                          }
                          className="accent-[#FF6A00]"
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Cidades
                    </label>
                    <select
                      value={bellCityScope}
                      onChange={(e) => {
                        const next = e.target.value as 'ALL' | 'SPECIFIC';
                        if (lockedCity && next === 'ALL') {
                          onNotify('err', `Você só tem permissão para ${lockedCity}`);
                          return;
                        }
                        setBellCityScope(next);
                      }}
                      className="w-full h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:border-[#FF6A00]"
                    >
                      {!lockedCity && <option value="ALL">Todas as cidades</option>}
                      <option value="SPECIFIC">Só uma cidade</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Tempo que vai ficar no ar
                    </label>
                    <select
                      value={bellDurationDays}
                      onChange={(e) =>
                        setBellDurationDays(
                          e.target.value as '1' | '3' | '7' | '30'
                        )
                      }
                      className="w-full h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:border-[#FF6A00]"
                    >
                      <option value="1">1 dia</option>
                      <option value="3">3 dias</option>
                      <option value="7">7 dias</option>
                      <option value="30">30 dias</option>
                    </select>
                  </div>
                </div>

                {bellCityScope === 'SPECIFIC' && (
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Qual cidade? * {lockedCity ? `(Travada: ${lockedCity})` : ''}
                    </label>
                    <input
                      type="text"
                      list="btmfood-known-cities"
                      readOnly={Boolean(lockedCity)}
                      value={bellCityName}
                      onChange={(e) => {
                        if (lockedCity) {
                          onNotify('err', `Você só tem permissão para ${lockedCity}`);
                          return;
                        }
                        setBellCityName(e.target.value);
                      }}
                      placeholder="Nome da cidade..."
                      className={`w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00] ${
                        lockedCity ? 'bg-slate-100 text-slate-700 cursor-not-allowed' : ''
                      }`}
                    />
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Título do Aviso *
                  </label>
                  <input
                    type="text"
                    required
                    value={bellTitulo}
                    onChange={(e) => setBellTitulo(e.target.value)}
                    placeholder="Ex: Promoção de Fim de Semana!"
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Mensagem *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={bellMensagem}
                    onChange={(e) => setBellMensagem(e.target.value)}
                    placeholder="Digite o aviso que aparecerá no sininho..."
                    className="w-full p-2.5 rounded-lg border border-slate-200 text-xs resize-none focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isWorking}
                  className="w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-50"
                >
                  Disparar Aviso nos Sininho
                </button>
              </form>
              )}
            </div>

            <datalist id="btmfood-known-cities">
              {knownCities.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>

            {/* Existing Coupons List (Preserving BTM21) */}
            {cupomAvisosSection !== 'AVISOS' && (
            <div className="bg-white border border-[#FFD6BA] rounded-xl overflow-hidden shadow-xs">
              <div className="px-4 py-3 bg-[#FF6A00] text-white flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase text-white">
                  Cupons Cadastrados ({data.cupons.filter((c) => !c.especial).length})
                </h3>
              </div>
              <div className="divide-y divide-slate-100">
                {data.cupons.filter((c) => !c.especial).map((cp) => {
                  const targetLoja = cp.lojaId
                    ? data.lojas.find((l) => l.id === cp.lojaId)?.nome
                    : null;
                  const multiNames =
                    Array.isArray(cp.lojasIds) && cp.lojasIds.length > 0
                      ? `${cp.lojasIds.length} lojas selecionadas`
                      : null;
                  const targetCliente = cp.clienteId
                    ? data.clientes.find((c) => c.id === cp.clienteId)?.nome
                    : null;
                  const scopeTxt = targetCliente
                    ? `Cliente: ${targetCliente}`
                    : cp.cidade
                    ? `Cidade: ${cp.cidade}`
                    : multiNames
                    ? multiNames
                    : targetLoja
                    ? `Loja: ${targetLoja}`
                    : 'Todas as lojas';
                  const descTxt =
                    cp.tipo === 'FRETE_GRATIS'
                      ? 'Frete Grátis'
                      : cp.tipo === 'PERCENTUAL'
                      ? `${Number(cp.valor)}% OFF`
                      : `${formatBRL(cp.valor)} OFF`;

                  return (
                    <div
                      key={cp.id}
                      className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs hover:bg-slate-50"
                    >
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-num font-extrabold text-sm text-[#FF6A00]">
                            {cp.codigo}
                          </span>
                          <span className="font-bold text-slate-800">{descTxt}</span>
                          <span className="text-slate-500">· {scopeTxt}</span>
                          <span
                            className={`font-bold ${
                              cp.ativo ? 'text-emerald-700' : 'text-red-600'
                            }`}
                          >
                            {cp.ativo ? '• Ativo' : '• Pausado'}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono-num">
                          Mín: {formatBRL(cp.minSubtotal)} · Usos: {cp.usos}
                          {cp.maxUsos ? `/${cp.maxUsos}` : ''}
                          {cp.validadeAte
                            ? ` · Validade: ${new Date(cp.validadeAte).toLocaleDateString('pt-BR')}`
                            : ''}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={isWorking}
                          onClick={() =>
                            void runAdmCall(
                              () =>
                                apiFetch(`/api/cupons/${cp.id}`, {
                                  method: 'PATCH',
                                  body: JSON.stringify({ ativo: !cp.ativo }),
                                }),
                              cp.ativo ? 'Cupom pausado.' : 'Cupom reativado.'
                            )
                          }
                          className="h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] font-bold text-white"
                        >
                          {cp.ativo ? 'Pausar' : 'Ativar'}
                        </button>
                        <button
                          type="button"
                          disabled={isWorking}
                          onClick={() =>
                            void runAdmCall(
                              () =>
                                apiFetch(`/api/cupons/${cp.id}`, {
                                  method: 'DELETE',
                                }),
                              `Cupom ${cp.codigo} removido.`
                            )
                          }
                          className="h-8 px-2.5 rounded-lg bg-red-600 hover:bg-red-700 font-bold text-white"
                        >
                          Excluir
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            )}

            {/* Faixa de Educação no Trânsito — App Entregador */}
            {cupomAvisosSection !== 'CUPONS' && isMainAdmin && (
              <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#FFF4EC] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm font-extrabold text-slate-900">
                        Educação no Trânsito — App Entregador
                      </h2>
                      <p className="text-[11px] text-slate-500">
                        Mensagens educativas que passam na parte inferior da tela dos entregadores.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={transitoAtivoInput}
                    disabled={isWorking}
                    onClick={async () => {
                      const next = !transitoAtivoInput;
                      setTransitoAtivoInput(next);
                      const ok = await runAdmCall(
                        () =>
                          apiFetch('/api/configuracoes', {
                            method: 'POST',
                            body: JSON.stringify({
                              items: [
                                {
                                  chave: 'transito_mensagens_ativo',
                                  valor: next ? 'true' : 'false',
                                },
                              ],
                            }),
                          }),
                        next
                          ? 'Mensagens de educação no trânsito LIGADAS no App Entregador.'
                          : 'Mensagens de educação no trânsito DESLIGADAS no App Entregador.'
                      );
                      if (!ok) {
                        setTransitoAtivoInput(!next);
                      }
                    }}
                    className={`inline-flex items-center gap-2 rounded-full pl-1.5 pr-3 h-9 border transition-colors cursor-pointer disabled:opacity-50 shrink-0 ${
                      transitoAtivoInput
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : 'bg-slate-100 border-slate-300 text-slate-600'
                    }`}
                  >
                    <span
                      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                        transitoAtivoInput ? 'bg-emerald-500' : 'bg-slate-400'
                      }`}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-xs transition-transform ${
                          transitoAtivoInput ? 'translate-x-4.5' : 'translate-x-1'
                        }`}
                      />
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-wide">
                      {transitoAtivoInput ? 'Ligado' : 'Desligado'}
                    </span>
                  </button>
                </div>

                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const cleanedLines = transitoMensagensInput
                      .split(/\r?\n/)
                      .map((line) => line.trim())
                      .filter(Boolean);
                    if (cleanedLines.length === 0) {
                      onNotify(
                        'err',
                        'Escreva pelo menos 1 mensagem de educação no trânsito (ou clique em Restaurar padrão).'
                      );
                      return;
                    }
                    const payloadValue = cleanedLines.join('\n');
                    const ok = await runAdmCall(
                      () =>
                        apiFetch('/api/configuracoes', {
                          method: 'POST',
                          body: JSON.stringify({
                            items: [
                              {
                                chave: 'transito_mensagens_ativo',
                                valor: transitoAtivoInput ? 'true' : 'false',
                              },
                              {
                                chave: 'transito_mensagens_lista',
                                valor: payloadValue,
                              },
                            ],
                          }),
                        }),
                      'Mensagens de educação no trânsito atualizadas no App Entregador!'
                    );
                    if (ok) {
                      transitoMensagensDirtyRef.current = false;
                      setTransitoMensagensInput(payloadValue);
                    }
                  }}
                  className="space-y-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <label className="block text-[11px] font-bold text-slate-700">
                        Mensagens passando para motoqueiros (1 mensagem por linha)
                      </label>
                      <span className="text-[11px] font-bold text-[#FF6A00] font-mono-num">
                        {
                          transitoMensagensInput
                            .split(/\r?\n/)
                            .map((l) => l.trim())
                            .filter(Boolean).length
                        }{' '}
                        mensagens
                      </span>
                    </div>
                    <textarea
                      rows={6}
                      value={transitoMensagensInput}
                      onChange={(e) => {
                        transitoMensagensDirtyRef.current = true;
                        setTransitoMensagensInput(e.target.value);
                      }}
                      placeholder="Escreva uma mensagem educativa por linha..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF6A00] focus:bg-white resize-y"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      disabled={isWorking}
                      onClick={() => {
                        transitoMensagensDirtyRef.current = true;
                        setTransitoMensagensInput(DEFAULT_TRANSITO_MENSAGENS.join('\n'));
                      }}
                      className="h-9 px-3.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                    >
                      Restaurar padrão
                    </button>
                    <button
                      type="submit"
                      disabled={isWorking}
                      className="h-9 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-50"
                    >
                      Salvar mensagens
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 6A: CUPOM ESPECIAL (USO ÚNICO) ==================== */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Cupom Especial' && (
          <AdmSpecialCouponsTab
            data={data}
            isWorking={isWorking}
            isSocio={isSocio}
            lockedCity={lockedCity}
            apiFetch={apiFetch}
            runAdmCall={runAdmCall}
            onNotify={onNotify}
          />
        )}

        {/* ================= TAB 6A-2: CARROSSEL DE PUBLICIDADE (APP CLIENTE) ================= */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Carrossel Publicidade' && (
          <AdmCarouselAdsTab
            data={data}
            isWorking={isWorking}
            apiFetch={apiFetch}
            runAdmCall={runAdmCall}
            onNotify={onNotify}
          />
        )}

        {/* ======================== TAB 6B: CARTÕES PRESENTE BTM ======================== */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Cartões Presente BTM' && (
          <div className="space-y-5">
            <div>
              <h1 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Gift className="w-5 h-5 text-[#FF6A00]" />
                Cartões Presente BTM
              </h1>
              <p className="text-xs text-slate-500">
                Gere códigos exclusivos de 9 dígitos para vender ou presentear saldo no BTMFood. Cada código só pode ser usado uma única vez.
              </p>
            </div>

            {/* Resumo KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
              <div className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-4">
                <p className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase">Total gerados</p>
                <p className="text-xl sm:text-2xl font-extrabold text-slate-900 font-mono-num mt-1">
                  {giftCardsList.length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-emerald-200 p-3 sm:p-4">
                <p className="text-[10px] sm:text-[11px] font-bold text-emerald-700 uppercase">Disponíveis</p>
                <p className="text-xl sm:text-2xl font-extrabold text-emerald-700 font-mono-num mt-1">
                  {giftCardsList.filter((c) => !c.usado && c.ativo).length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-orange-200 p-3 sm:p-4">
                <p className="text-[10px] sm:text-[11px] font-bold text-[#FF6A00] uppercase">Já usados</p>
                <p className="text-xl sm:text-2xl font-extrabold text-[#FF6A00] font-mono-num mt-1">
                  {giftCardsList.filter((c) => c.usado).length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-4">
                <p className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase">Valor resgatado</p>
                <p className="text-xl sm:text-2xl font-extrabold text-slate-900 font-mono-num mt-1">
                  {formatBRL(
                    giftCardsList
                      .filter((c) => c.usado)
                      .reduce((acc, c) => acc + Number(c.valor || 0), 0)
                  )}
                </p>
              </div>
            </div>

            {/* Gerador de Códigos */}
            <div className="bg-white rounded-2xl border-2 border-[#FFD6BA] p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="text-sm font-extrabold text-slate-900">
                  Gerar novos códigos de Cartão Presente (9 dígitos)
                </h2>
                <span className="text-[11px] font-bold text-[#FF6A00] bg-[#FFF0E6] px-2.5 py-1 rounded-lg">
                  Formato: BTM9A2K7X
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div className="space-y-1.5">
                  <p className="text-xs font-extrabold text-slate-700">1. Escolha o valor:</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[20, 50, 100].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setGiftGenValor(val)}
                        className={`h-11 rounded-xl border text-xs font-extrabold transition-colors ${
                          giftGenValor === val
                            ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                            : 'bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA] hover:bg-[#FFE3CE]'
                        }`}
                      >
                        R$ {val}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-extrabold text-slate-700">2. Quantidade de códigos:</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 5, 10].map((qty) => (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => setGiftGenQty(qty)}
                        className={`h-11 rounded-xl border text-xs font-extrabold transition-colors ${
                          giftGenQty === qty
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {qty} {qty === 1 ? 'código' : 'códigos'}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={giftGenBusy || isWorking}
                  onClick={() => void handleGenerateGiftCards()}
                  className="h-11 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-50"
                >
                  <Plus className="w-4 h-4 shrink-0" />
                  {giftGenBusy ? 'Gerando...' : '+ Gerar novo código'}
                </button>
              </div>

              {lastGeneratedGifts.length > 0 && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-extrabold text-emerald-800">
                      Códigos recém-gerados ({lastGeneratedGifts.length}):
                    </p>
                    <button
                      type="button"
                      onClick={() => setLastGeneratedGifts([])}
                      className="text-[11px] font-bold text-emerald-700 hover:underline"
                    >
                      Limpar destaque
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {lastGeneratedGifts.map((card) => (
                      <div
                        key={card.id}
                        className="bg-white rounded-xl border border-emerald-200 p-3 flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="text-sm font-mono-num font-extrabold tracking-widest text-slate-900">
                            {card.codigo}
                          </p>
                          <p className="text-[11px] font-bold text-emerald-700">
                            {formatBRL(card.valor)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            title="Copiar código"
                            onClick={() => {
                              void navigator.clipboard?.writeText(card.codigo);
                              setCopiedGiftId(card.id);
                              window.setTimeout(() => setCopiedGiftId(null), 2000);
                            }}
                            className="h-8 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold inline-flex items-center gap-1"
                          >
                            {copiedGiftId === card.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              void navigator.clipboard?.writeText(buildGiftShareText(card));
                              onNotify('ok', 'Mensagem do Cartão Presente copiada!');
                            }}
                            title="Copiar mensagem do cartão"
                            className="h-8 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold inline-flex items-center gap-1"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            title="Imprimir cartão"
                            onClick={() => setPrintingGiftCard(card)}
                            className="h-8 px-2 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-bold inline-flex items-center gap-1"
                          >
                            <Printer className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Lista / Tabela de Códigos */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-extrabold text-slate-900">
                  Lista de Cartões Presente ({filteredGiftCards.length})
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'TODOS', label: 'Todos' },
                      { id: 'DISPONIVEIS', label: 'Disponíveis' },
                      { id: 'USADOS', label: 'Usados' },
                      { id: 'DESATIVADOS', label: 'Desativados' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setGiftFilterStatus(f.id)}
                      className={`h-8 px-3 rounded-lg text-xs font-extrabold transition-colors ${
                        giftFilterStatus === f.id
                          ? 'bg-[#FF6A00] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredGiftCards.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-500">
                  Nenhum Cartão Presente BTM encontrado neste filtro. Clique em &ldquo;+ Gerar novo código&rdquo; acima para criar.
                </div>
              ) : (
                <>
                  {/* Lista vertical no celular (Cartões Presente) */}
                  <div className="md:hidden divide-y divide-slate-200 text-xs">
                    {filteredGiftCards.map((card) => (
                      <div key={card.id} className="p-3.5 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-mono-num font-extrabold text-sm tracking-wider text-slate-900 break-all">
                              {card.codigo}
                            </p>
                            <p className="font-mono-num font-extrabold text-emerald-700 text-xs mt-0.5">
                              {formatBRL(card.valor)}
                            </p>
                          </div>
                          {card.usado ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-orange-100 text-[#FF6A00] font-extrabold text-[11px] shrink-0">
                              Sim (Usado)
                            </span>
                          ) : card.ativo ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 font-extrabold text-[11px] shrink-0">
                              Disponível
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-red-100 text-red-700 font-extrabold text-[11px] shrink-0">
                              Desativado
                            </span>
                          )}
                        </div>
                        {(card.usadoPorNome || card.usadoEm) && (
                          <p className="text-[11px] text-slate-600">
                            Usado por: <strong className="text-slate-800">{card.usadoPorNome || '—'}</strong>
                            {card.usadoEm ? ` · ${formatDateTime(card.usadoEm)}` : ''}
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              void navigator.clipboard?.writeText(card.codigo);
                              setCopiedGiftId(card.id);
                              window.setTimeout(() => setCopiedGiftId(null), 2000);
                            }}
                            className="h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold inline-flex items-center gap-1"
                          >
                            {copiedGiftId === card.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            {copiedGiftId === card.id ? 'Copiado' : 'Copiar'}
                          </button>
                          {!card.usado && card.ativo && (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  void navigator.clipboard?.writeText(buildGiftShareText(card));
                                  onNotify('ok', 'Mensagem do Cartão Presente copiada!');
                                }}
                                className="h-8 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                Mensagem
                              </button>
                              <button
                                type="button"
                                onClick={() => setPrintingGiftCard(card)}
                                className="h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white font-bold inline-flex items-center gap-1"
                              >
                                <Printer className="w-3.5 h-3.5" />
                                Imprimir
                              </button>
                            </>
                          )}
                          {!card.usado && (
                            <button
                              type="button"
                              disabled={giftGenBusy}
                              onClick={() => void handleToggleGiftCard(card)}
                              className={`h-8 px-2.5 rounded-lg font-bold text-white disabled:opacity-50 ${
                                card.ativo
                                  ? 'bg-red-600 hover:bg-red-700'
                                  : 'bg-slate-700 hover:bg-slate-800'
                              }`}
                            >
                              {card.ativo ? 'Desativar' : 'Reativar'}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[720px]">
                    <thead>
                      <tr className="border-b border-slate-200 text-[11px] uppercase text-slate-500 font-extrabold">
                        <th className="py-2.5 px-3">Código</th>
                        <th className="py-2.5 px-3">Valor</th>
                        <th className="py-2.5 px-3">Usado?</th>
                        <th className="py-2.5 px-3">Quem usou</th>
                        <th className="py-2.5 px-3">Data que usou</th>
                        <th className="py-2.5 px-3 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredGiftCards.map((card) => (
                        <tr key={card.id} className="hover:bg-slate-50/70">
                          <td className="py-2.5 px-3">
                            <span className="font-mono-num font-extrabold text-sm tracking-wider text-slate-900">
                              {card.codigo}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 font-mono-num font-extrabold text-emerald-700">
                            {formatBRL(card.valor)}
                          </td>
                          <td className="py-2.5 px-3">
                            {card.usado ? (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-orange-100 text-[#FF6A00] font-extrabold text-[11px]">
                                Sim (Usado)
                              </span>
                            ) : card.ativo ? (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 font-extrabold text-[11px]">
                                Não (Disponível)
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-red-100 text-red-700 font-extrabold text-[11px]">
                                Desativado
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 px-3 font-bold text-slate-700">
                            {card.usadoPorNome || '—'}
                          </td>
                          <td className="py-2.5 px-3 text-slate-600 font-mono-num">
                            {card.usadoEm ? formatDateTime(card.usadoEm) : '—'}
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="flex items-center justify-end gap-1.5 flex-wrap">
                              <button
                                type="button"
                                onClick={() => {
                                  void navigator.clipboard?.writeText(card.codigo);
                                  setCopiedGiftId(card.id);
                                  window.setTimeout(() => setCopiedGiftId(null), 2000);
                                }}
                                className="h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold inline-flex items-center gap-1"
                              >
                                {copiedGiftId === card.id ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                                {copiedGiftId === card.id ? 'Copiado' : 'Copiar'}
                              </button>

                              {!card.usado && card.ativo && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      void navigator.clipboard?.writeText(buildGiftShareText(card));
                                      onNotify('ok', 'Mensagem do Cartão Presente copiada!');
                                    }}
                                    className="h-8 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1"
                                  >
                                    <MessageCircle className="w-3.5 h-3.5" />
                                    Mensagem
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setPrintingGiftCard(card)}
                                    className="h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white font-bold inline-flex items-center gap-1"
                                  >
                                    <Printer className="w-3.5 h-3.5" />
                                    Imprimir
                                  </button>
                                </>
                              )}

                              {!card.usado && (
                                <button
                                  type="button"
                                  disabled={giftGenBusy}
                                  onClick={() => void handleToggleGiftCard(card)}
                                  className={`h-8 px-2.5 rounded-lg font-bold text-white disabled:opacity-50 ${
                                    card.ativo
                                      ? 'bg-red-600 hover:bg-red-700'
                                      : 'bg-slate-700 hover:bg-slate-800'
                                  }`}
                                >
                                  {card.ativo ? 'Desativar' : 'Reativar'}
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                </>
              )}
            </div>

            {/* Modal de Impressão do Cartão Presente BTM */}
            {printingGiftCard && (
              <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4">
                <div className="bg-white rounded-3xl border-2 border-[#FF6A00] w-full max-w-md shadow-2xl overflow-hidden apk-modal-card">
                  <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between print:hidden shrink-0">
                    <div className="flex items-center gap-2">
                      <Gift className="w-5 h-5" />
                      <h3 className="text-sm font-extrabold">
                        Cartão Presente BTMFood — Impressão
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPrintingGiftCard(null)}
                      className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-6 text-center space-y-4">
                    <div className="rounded-2xl border-2 border-dashed border-[#FF6A00] bg-[#FFF8F2] p-5 space-y-3">
                      <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF6A00]">
                        Cartão Presente Oficial BTMFood
                      </p>
                      <p className="text-3xl font-extrabold text-slate-900 font-mono-num">
                        {formatBRL(printingGiftCard.valor)}
                      </p>
                      <div className="bg-white border-2 border-[#FF6A00] rounded-xl py-3 px-4">
                        <p className="text-[10px] font-bold uppercase text-slate-500">
                          Código de resgate (9 dígitos)
                        </p>
                        <p className="text-2xl font-mono-num font-extrabold tracking-[0.25em] text-slate-900 mt-1">
                          {printingGiftCard.codigo}
                        </p>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        Abra o app <strong>BTMFood</strong>, toque em{' '}
                        <strong>Adicionar Saldo</strong>, digite o código acima em{' '}
                        <strong>Tem um cartão presente?</strong> e clique em{' '}
                        <strong>Resgatar Código</strong>.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 print:hidden">
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="flex-1 h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                      >
                        <Printer className="w-4 h-4" />
                        Imprimir agora
                      </button>
                      <button
                        type="button"
                        onClick={() => setPrintingGiftCard(null)}
                        className="h-11 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold"
                      >
                        Fechar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ======================== TAB 7: SÓCIOS ======================== */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Sócios' && (
          <div className="space-y-5">
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">Sócios</h1>
              <p className="text-xs text-slate-500">
                Cadastre sócios com cidade travada obrigatória, senha de acesso e permissões por aba.
              </p>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const cleanedCities = socioCidades
                  .map((c) => ({
                    cidade: c.cidade.trim(),
                    pct: Number(c.pct) || 0,
                  }))
                  .filter((c) => c.cidade.length > 0 && c.pct > 0);
                const travada =
                  socioForm.cidadeTravada.trim() || cleanedCities[0]?.cidade || '';
                if (!travada) {
                  onNotify('err', 'Informe a cidade travada do sócio.');
                  return;
                }
                if (socioPerms.length === 0) {
                  onNotify('err', 'Selecione pelo menos uma aba de permissão para o sócio.');
                  return;
                }
                const finalCidades =
                  cleanedCities.length > 0
                    ? cleanedCities
                    : [
                        {
                          cidade: travada,
                          pct: Number(socioForm.participacaoPct) || 10,
                        },
                      ];
                const birthCheck = validateAdultBirthDate(socioForm.dataNascimento);
                if (!birthCheck.ok) {
                  onNotify('err', birthCheck.error);
                  return;
                }
                const socioPwdErr = validateStrongPassword(socioForm.password.trim(), {
                  cpf: socioForm.cpfCnpj,
                  dataNascimento: birthCheck.isoDate,
                });
                if (socioPwdErr) {
                  onNotify('err', socioPwdErr);
                  return;
                }
                const ok = await runAdmCall(
                  () =>
                    apiFetch('/api/socios', {
                      method: 'POST',
                      body: JSON.stringify({
                        nome: socioForm.nome.trim(),
                        cpfCnpj: maskCpf(socioForm.cpfCnpj),
                        email: socioForm.email.trim(),
                        dataNascimento: birthCheck.isoDate,
                        participacaoPct: Number(socioForm.participacaoPct) || 0,
                        cidadeTravada: travada,
                        permissoes: socioPerms,
                        password: socioForm.password.trim(),
                        cidadesRegras: finalCidades,
                      }),
                    }),
                  `Sócio cadastrado e travado na cidade ${travada}!`
                );
                if (ok) {
                  setSocioForm({
                    nome: '',
                    cpfCnpj: '',
                    email: '',
                    dataNascimento: '',
                    participacaoPct: '10',
                    cidadeTravada: '',
                    password: '',
                  });
                  setSocioPerms(['Meu Painel', 'Atendimentos']);
                  setSocioCidades([{ cidade: '', pct: 10 }]);
                }
              }}
              className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4 shadow-xs"
            >
              <h2 className="text-sm font-extrabold text-slate-900">
                Cadastrar Novo Sócio (Trava por Cidade)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={socioForm.nome}
                    onChange={(e) =>
                      setSocioForm((f) => ({ ...f, nome: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    CPF *
                  </label>
                  <input
                    type="text"
                    required
                    value={socioForm.cpfCnpj}
                    onChange={(e) =>
                      setSocioForm((f) => ({
                        ...f,
                        cpfCnpj: maskCpfOrCnpj(e.target.value),
                      }))
                    }
                    placeholder="000.000.000-00"
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    required
                    value={socioForm.email}
                    onChange={(e) =>
                      setSocioForm((f) => ({ ...f, email: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Cidade travada * (só verá essa cidade)
                  </label>
                  <input
                    type="text"
                    required
                    list="btmfood-known-cities"
                    value={socioForm.cidadeTravada}
                    onChange={(e) =>
                      setSocioForm((f) => ({ ...f, cidadeTravada: e.target.value }))
                    }
                    placeholder="Ex: Iúna, Irupi..."
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Senha de acesso (mín. 8 caracteres, letras e números) *
                  </label>
                  <PasswordInput
                    required
                    minLength={8}
                    value={socioForm.password}
                    onChange={(e) =>
                      setSocioForm((f) => ({ ...f, password: e.target.value }))
                    }
                    placeholder="Mín. 8 caracteres, letras e números"
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Porcentagem de Lucro (%) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    required
                    value={socioForm.participacaoPct}
                    onChange={(e) =>
                      setSocioForm((f) => ({
                        ...f,
                        participacaoPct: e.target.value,
                      }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <BirthDateAgeFields
                    compact
                    value={socioForm.dataNascimento}
                    onChange={(val) =>
                      setSocioForm((f) => ({ ...f, dataNascimento: val }))
                    }
                    labelClassName="block text-[11px] font-bold text-slate-700 mb-1"
                    inputClassName="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1.5">
                  Abas liberadas para o sócio *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                  {SOCIO_PERMISSION_TABS.map((tab) => (
                    <label
                      key={tab}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={socioPerms.includes(tab)}
                        onChange={(e) => {
                          setSocioPerms((prev) =>
                            e.target.checked
                              ? [...prev, tab]
                              : prev.filter((item) => item !== tab)
                          );
                        }}
                        className="accent-[#FF6A00]"
                      />
                      <span className="truncate">{tab}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">
                    Regras de comissão por cidade (opcional)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSocioCidades((prev) => [...prev, { cidade: '', pct: 10 }])
                    }
                    className="h-7 px-2.5 rounded-md bg-[#FF6A00] hover:bg-[#E55F00] text-xs font-bold text-white inline-flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Adicionar Cidade
                  </button>
                </div>

                <div className="space-y-2">
                  {socioCidades.map((row, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        list="btmfood-known-cities"
                        value={row.cidade}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSocioCidades((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, cidade: val } : item
                            )
                          );
                        }}
                        placeholder="Nome da cidade (ex: Iúna)"
                        className="flex-1 h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                      />
                      <div className="w-28 relative">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="0.5"
                          value={row.pct}
                          onChange={(e) => {
                            const val = Number(e.target.value) || 0;
                            setSocioCidades((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, pct: val } : item
                              )
                            );
                          }}
                          className="w-full h-9 px-2.5 pr-6 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
                        />
                        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-slate-400">
                          %
                        </span>
                      </div>
                      {socioCidades.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setSocioCidades((prev) => prev.filter((_, i) => i !== idx))
                          }
                          className="w-9 h-9 rounded-lg border border-slate-200 text-red-600 hover:bg-red-50 flex items-center justify-center"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isWorking}
                className="h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold"
              >
                Cadastrar Sócio
              </button>
            </form>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs divide-y divide-slate-100">
              {data.socios.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500">
                  Nenhum sócio cadastrado ainda.
                </div>
              ) : (
                data.socios.map((s) => {
                  const earnedCents = computeSocioEarnedCents(s);
                  const paidCents = toCents(s.totalPago);
                  const dueCents = Math.max(
                    0,
                    earnedCents - paidCents + toCents(s.saldoReceber)
                  );
                  const regras = Array.isArray(s.cidadesRegras) ? s.cidadesRegras : [];
                  const lockedDisplay =
                    s.cidadeTravada || regras[0]?.cidade || 'Não definida';

                  return (
                    <div
                      key={s.id}
                      className="p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-extrabold text-slate-900">
                            {s.nome}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#FFF4EC] border border-[#FFD6BA] text-[11px] font-extrabold text-[#C24A00] uppercase">
                            <span
                              className={`w-2 h-2 rounded-full ${getCityDotClass(
                                lockedDisplay
                              )}`}
                            />
                            Cidade travada: {lockedDisplay}
                          </span>
                          <span className="text-xs font-mono-num font-bold text-[#FF6A00]">
                            {Number(s.participacaoPct)}% geral
                          </span>
                          <span
                            className={`text-[11px] font-bold ${
                              s.ativo ? 'text-emerald-700' : 'text-red-600'
                            }`}
                          >
                            {s.ativo ? '• Acesso ativo' : '• Permissão suspensa'}
                          </span>
                        </div>
                        <div className="text-xs text-slate-600 font-mono-num flex flex-wrap gap-x-3">
                          <span>CPF: {s.cpfCnpj || '-'}</span>
                          <span>{s.email || '-'}</span>
                          <span>
                            Calculado:{' '}
                            {(earnedCents / 100).toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL',
                            })}
                          </span>
                          <span>Pago: {formatBRL(s.totalPago)}</span>
                          <span className="font-bold text-emerald-700">
                            A receber:{' '}
                            {(dueCents / 100).toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL',
                            })}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Abas: {(s.permissoes ?? []).join(', ') || 'Nenhuma'}
                          {regras.length > 0 &&
                            ` · Regras: ${regras
                              .map((r) => `${r.cidade} (${r.pct}%)`)
                              .join(', ')}`}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          disabled={isWorking}
                          onClick={() => {
                            setEditingSocio(s);
                            setEditSocioForm({
                              cidadeTravada:
                                s.cidadeTravada || regras[0]?.cidade || '',
                              permissoes: Array.isArray(s.permissoes)
                                ? s.permissoes
                                : ['Meu Painel'],
                              participacaoPct: String(Number(s.participacaoPct) || 10),
                              ativo: Boolean(s.ativo),
                              password: '',
                            });
                          }}
                          className="h-9 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold"
                        >
                          Editar Cidade / Permissões
                        </button>
                        <button
                          type="button"
                          disabled={isWorking}
                          onClick={() =>
                            void handleGenerateTempPassword('SOCIO', s.id, `Sócio ${s.nome}`)
                          }
                          className="h-9 px-3 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#EA580C] text-xs font-bold inline-flex items-center gap-1"
                        >
                          <KeyRound className="w-3.5 h-3.5" />
                          Senha provisória
                        </button>
                        <button
                          type="button"
                          disabled={isWorking}
                          onClick={() =>
                            void runAdmCall(
                              () =>
                                apiFetch(`/api/socios/${s.id}`, {
                                  method: 'PATCH',
                                  body: JSON.stringify({ ativo: !s.ativo }),
                                }),
                              s.ativo
                                ? `Permissão de ${s.nome} suspensa!`
                                : `Acesso de ${s.nome} liberado!`
                            )
                          }
                          className={`h-9 px-3 rounded-lg text-white text-xs font-bold ${
                            s.ativo
                              ? 'bg-amber-600 hover:bg-amber-700'
                              : 'bg-emerald-600 hover:bg-emerald-700'
                          }`}
                        >
                          {s.ativo ? 'Tirar Permissão' : 'Liberar Acesso'}
                        </button>
                        <button
                          type="button"
                          disabled={isWorking}
                          onClick={() => {
                            openAdmPwdPrompt({
                              title: `Excluir Sócio: ${s.nome}`,
                              subtitle:
                                'Para excluir um sócio, confirme sua senha do ADM.',
                              confirmLabel: 'Confirmar Exclusão',
                              onConfirm: async (admPassword) => {
                                await apiFetch(`/api/socios/${s.id}`, {
                                  method: 'DELETE',
                                  body: JSON.stringify({ admPassword }),
                                });
                                await onRefresh();
                                onNotify('ok', `Sócio ${s.nome} excluído.`);
                              },
                            });
                          }}
                          className="h-9 px-3 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Excluir sócio
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 8: COLABORADORES ==================== */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Colaboradores' && (
          <div className="space-y-5">
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">Colaboradores</h1>
              <p className="text-xs text-slate-500">
                Crie usuários e senhas provisórias escolhendo exatamente quais abas cada colaborador pode ver.
              </p>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (colabPerms.length === 0) {
                  onNotify('err', 'Marque pelo menos uma aba de permissão.');
                  return;
                }
                const colabBirthCheck = validateAdultBirthDate(colabForm.dataNascimento);
                if (!colabBirthCheck.ok) {
                  onNotify('err', colabBirthCheck.error);
                  return;
                }
                const colabPwdErr = validateStrongPassword(colabForm.password.trim(), {
                  cpf: colabForm.cpf,
                  dataNascimento: colabBirthCheck.isoDate,
                });
                if (colabPwdErr) {
                  onNotify('err', colabPwdErr);
                  return;
                }
                const ok = await runAdmCall(
                  () =>
                    apiFetch('/api/colaboradores', {
                      method: 'POST',
                      body: JSON.stringify({
                        nome: colabForm.nome.trim(),
                        endereco: colabForm.endereco.trim(),
                        email: colabForm.email.trim(),
                        cpf: maskCpf(colabForm.cpf),
                        dataNascimento: colabBirthCheck.isoDate,
                        username: colabForm.username.trim(),
                        password: colabForm.password.trim(),
                        permissoes: colabPerms,
                      }),
                    }),
                  'Colaborador cadastrado com sucesso!'
                );
                if (ok) {
                  setColabForm({
                    nome: '',
                    endereco: '',
                    email: '',
                    cpf: '',
                    dataNascimento: '',
                    username: '',
                    password: '',
                  });
                  setColabPerms(['Meu Painel', 'Atendimentos']);
                }
              }}
              className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4 shadow-xs"
            >
              <h2 className="text-sm font-extrabold text-slate-900">
                Cadastrar Colaborador
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Nome *
                  </label>
                  <input
                    type="text"
                    required
                    value={colabForm.nome}
                    onChange={(e) =>
                      setColabForm((f) => ({ ...f, nome: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <CepAddressInput
                    variant="slate"
                    compact
                    label="Endereço *"
                    required
                    value={colabForm.endereco}
                    onChange={(nextVal) =>
                      setColabForm((f) => ({ ...f, endereco: nextVal }))
                    }
                    placeholder="Rua, número, bairro e cidade"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    required
                    value={colabForm.email}
                    onChange={(e) =>
                      setColabForm((f) => ({ ...f, email: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    CPF *
                  </label>
                  <input
                    type="text"
                    required
                    value={colabForm.cpf}
                    onChange={(e) =>
                      setColabForm((f) => ({ ...f, cpf: maskCpf(e.target.value) }))
                    }
                    placeholder="000.000.000-00"
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    USUÁRIO *
                  </label>
                  <input
                    type="text"
                    required
                    value={colabForm.username}
                    onChange={(e) =>
                      setColabForm((f) => ({ ...f, username: e.target.value }))
                    }
                    placeholder="Ex: joao.suporte"
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    SENHA PROVISÓRIA (mín. 8 caracteres, letras e números) *
                  </label>
                  <PasswordInput
                    required
                    minLength={8}
                    value={colabForm.password}
                    onChange={(e) =>
                      setColabForm((f) => ({ ...f, password: e.target.value }))
                    }
                    placeholder="Mín. 8 caracteres, letras e números"
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <BirthDateAgeFields
                    compact
                    value={colabForm.dataNascimento}
                    onChange={(val) =>
                      setColabForm((f) => ({ ...f, dataNascimento: val }))
                    }
                    labelClassName="block text-[11px] font-bold text-slate-700 mb-1"
                    inputClassName="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1.5">
                  O que ele pode acessar no ADM *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                  {ADM_SIDEBAR_TABS.filter((tab) => tab !== 'Caixa' && tab !== 'Financeiro' && tab !== 'Ajustes').map((tab) => (
                    <label
                      key={tab}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={colabPerms.includes(tab)}
                        onChange={(e) => {
                          setColabPerms((prev) =>
                            e.target.checked
                              ? [...prev, tab]
                              : prev.filter((item) => item !== tab)
                          );
                        }}
                        className="accent-[#FF6A00]"
                      />
                      <span className="truncate">{tab}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isWorking}
                className="h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold"
              >
                Cadastrar Colaborador
              </button>
            </form>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs divide-y divide-slate-100">
              {data.colaboradores.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500">
                  Nenhum colaborador cadastrado.
                </div>
              ) : (
                data.colaboradores.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50"
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-extrabold text-slate-900">
                          {c.nome}
                        </span>
                        {c.username && (
                          <span className="text-xs font-mono-num text-[#FF6A00] font-bold">
                            @{c.username}
                          </span>
                        )}
                        <span
                          className={`text-[11px] font-bold ${
                            c.ativo ? 'text-emerald-700' : 'text-red-600'
                          }`}
                        >
                          {c.ativo ? '• Ativo' : '• Desativado'}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 flex flex-wrap gap-x-3 font-mono-num">
                        <span>CPF: {c.cpf || '-'}</span>
                        <span>{c.email}</span>
                        {c.endereco && <span>{c.endereco}</span>}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Permissões:{' '}
                        {c.isAdmin
                          ? 'Acesso Total (ADM)'
                          : (c.permissoes ?? []).join(', ') || 'Nenhuma'}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditPermsColab(c);
                          setEditPermsSelection(
                            (c.permissoes ?? []).filter((p): p is AdmSidebarTab =>
                              (ADM_SIDEBAR_TABS as readonly string[]).includes(p)
                            )
                          );
                        }}
                        className="h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-xs font-bold text-white"
                      >
                        Editar permissões
                      </button>
                      <button
                        type="button"
                        disabled={isWorking}
                        onClick={() =>
                          void handleGenerateTempPassword('COLABORADOR', c.id, `Funcionário ${c.nome}`)
                        }
                        className="h-8 px-2.5 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-xs font-bold text-[#EA580C] inline-flex items-center gap-1"
                      >
                        <KeyRound className="w-3.5 h-3.5" />
                        Senha provisória
                      </button>
                      <button
                        type="button"
                        disabled={isWorking}
                        onClick={() =>
                          void runAdmCall(
                            () =>
                              apiFetch(`/api/colaboradores/${c.id}`, {
                                method: 'PATCH',
                                body: JSON.stringify({ ativo: !c.ativo }),
                              }),
                            c.ativo ? 'Colaborador desativado.' : 'Colaborador ativado.'
                          )
                        }
                        className="h-8 px-2.5 rounded-lg bg-[#EA580C] hover:bg-[#D44D06] text-xs font-bold text-white"
                      >
                        {c.ativo ? 'Desativar' : 'Ativar'}
                      </button>
                      <button
                        type="button"
                        disabled={isWorking}
                        onClick={() =>
                          void runAdmCall(
                            () =>
                              apiFetch(`/api/colaboradores/${c.id}`, {
                                method: 'DELETE',
                              }),
                            `Colaborador ${c.nome} excluído.`
                          )
                        }
                        className="h-8 px-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-xs font-bold text-white"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ======================= TAB 2B: FINANCEIRO MENSAL (SOMENTE ADM) ======================= */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Financeiro' && isMainAdmin && (
          <AdmFinanceiroTab
            data={data}
            admNome={admNome}
            isMainAdmin={isMainAdmin}
            taxaPct={admPlatformRules.taxaLojaAppPct}
            repasseSyncTick={repasseSyncTick}
            onRepasseChanged={handleRepasseChanged}
            onNotify={onNotify}
          />
        )}

        {/* ======================= TAB 2: CAIXA (SOMENTE ADM) ======================= */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Caixa' && isMainAdmin && (
          !financeUnlocked ? (
            <div className="space-y-5">
              <div>
                <h1 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-[#FF6A00]" />
                  Caixa
                </h1>
                <p className="text-xs text-slate-500">
                  Área exclusiva do ADM protegida por senha: lucros, pagamentos, devoluções, extrato e Ajuste Financeiro.
                </p>
              </div>
              <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4 mt-6">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#FFF4EC] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-slate-900">
                      {admPasswordConfigured === false
                        ? 'Criar Senha do Caixa (ADM)'
                        : 'Digite a Senha do ADM'}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {admPasswordConfigured === false
                        ? 'Defina a senha master para proteger o Caixa, Ajuste Financeiro e ações administrativas.'
                        : 'Esta aba exige a senha administrativa para abrir o Caixa.'}
                    </p>
                  </div>
                </div>

                {admPasswordConfigured === false ? (
                  <form onSubmit={handleSetInitialMasterPwd} className="space-y-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Nova Senha ADM (mín. 8 caracteres, letras e números) *
                      </label>
                      <PasswordInput
                        required
                        minLength={8}
                        value={newAdmMasterPassword}
                        onChange={(e) => setNewAdmMasterPassword(e.target.value)}
                        className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Confirmar Senha ADM *
                      </label>
                      <PasswordInput
                        required
                        minLength={8}
                        value={confirmAdmMasterPassword}
                        onChange={(e) => setConfirmAdmMasterPassword(e.target.value)}
                        className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isWorking}
                      className="w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer"
                    >
                      Salvar Senha ADM e Entrar no Caixa
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyMasterPwdAndUnlock} className="space-y-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Senha do ADM *
                      </label>
                      <PasswordInput
                        required
                        value={financeUnlockPassword}
                        onChange={(e) => setFinanceUnlockPassword(e.target.value)}
                        placeholder="Digite a senha ADM..."
                        className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isWorking || !financeUnlockPassword}
                      className="w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Unlock className="w-4 h-4" />
                      Desbloquear Caixa
                    </button>
                  </form>
                )}
              </div>
            </div>
          ) : (
            <AdmCaixaTab
              data={data}
              admNome={admNome}
              isWorking={isWorking}
              isMainAdmin={isMainAdmin}
              apiFetch={apiFetch}
              runAdmCall={runAdmCall}
              onNotify={onNotify}
              pixChaveInput={pixChaveInput}
              setPixChaveInput={setPixChaveInput}
              pixRecebedorInput={pixRecebedorInput}
              setPixRecebedorInput={setPixRecebedorInput}
              taxaEntregadorPctInput={taxaEntregadorPctInput}
              setTaxaEntregadorPctInput={setTaxaEntregadorPctInput}
              pisoMinimoEntregadorInput={pisoMinimoEntregadorInput}
              setPisoMinimoEntregadorInput={setPisoMinimoEntregadorInput}
              taxaLojaPctInput={taxaLojaPctInput}
              setTaxaLojaPctInput={setTaxaLojaPctInput}
              parsedTaxaEntregadorPreview={parsedTaxaEntregadorPreview}
              parsedPisoMinimoEntregadorPreview={parsedPisoMinimoEntregadorPreview}
              parsedTaxaLojaPreview={parsedTaxaLojaPreview}
              admPlatformRules={admPlatformRules}
              repasseSyncTick={repasseSyncTick}
              onRepasseChanged={handleRepasseChanged}
              onLockCaixa={() => setFinanceUnlocked(false)}
              mercadoPagoAndSecuritySlot={
                <div className="space-y-5">
                  {/* Integração Mercado Pago (PIX Sandbox & Produção) */}
                  <div className="bg-white border-2 border-[#FF6A00] rounded-2xl p-5 space-y-4 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-orange-100 pb-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-xl bg-[#FFF4EC] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                          <Wallet className="w-5 h-5" />
                        </div>
                        <div>
                          <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                            Mercado Pago — PIX &amp; Cartão Automático
                          </h2>
                          <p className="text-[11px] text-slate-500">
                            Configure o ambiente (Modo Teste / Modo Real) e as credenciais oficiais do Mercado Pago.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                        <button
                          type="button"
                          disabled={mpSaving || mpLoading}
                          onClick={() => void handleSaveMercadoPago({ mode: 'TESTE' })}
                          className={`h-9 px-3.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                            (mpConfig?.mode ?? 'TESTE') === 'TESTE'
                              ? 'bg-[#FF6A00] text-white shadow-xs'
                              : 'text-slate-600 hover:bg-white'
                          }`}
                        >
                          MODO TESTE
                        </button>
                        <button
                          type="button"
                          disabled={mpSaving || mpLoading}
                          onClick={() => void handleSaveMercadoPago({ mode: 'REAL' })}
                          className={`h-9 px-3.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                            mpConfig?.mode === 'REAL'
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'text-slate-600 hover:bg-white'
                          }`}
                        >
                          MODO REAL
                        </button>
                      </div>
                    </div>

                    {mpLoading && !mpConfig ? (
                      <p className="text-xs text-slate-500">Carregando configuração do Mercado Pago...</p>
                    ) : (
                      <form
                        autoComplete="off"
                        onSubmit={(e) => {
                          e.preventDefault();
                          void handleSaveMercadoPago();
                        }}
                        className="space-y-4"
                      >
                        <div
                          className={`rounded-xl px-3.5 py-2.5 text-xs font-bold flex flex-wrap items-center justify-between gap-2 border ${
                            (mpConfig?.mode ?? 'TESTE') === 'TESTE'
                              ? 'bg-amber-50 border-amber-200 text-amber-900'
                              : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          }`}
                        >
                          <span>
                            Ambiente selecionado:{' '}
                            <strong>
                              {(mpConfig?.mode ?? 'TESTE') === 'TESTE'
                                ? 'MODO TESTE (usa as credenciais salvas em TESTE)'
                                : 'MODO REAL (usa as credenciais salvas em PRODUÇÃO)'}
                            </strong>
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold ${
                              mpConfig?.activeTokenReady
                                ? 'bg-emerald-600 text-white'
                                : 'bg-red-600 text-white'
                            }`}
                          >
                            {mpConfig?.activeTokenReady ? 'Token ativo pronto' : 'Token ativo pendente / inválido'}
                          </span>
                        </div>

                        {mpDuplicateInputError && (
                          <div className="rounded-xl bg-red-50 border border-red-300 px-3.5 py-2 text-xs font-bold text-red-700 flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                            <span>{mpDuplicateInputError}</span>
                          </div>
                        )}

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                          {/* BLOCO 1: PRODUÇÃO (MODO REAL) */}
                          <div
                            className={`rounded-2xl border-2 p-4 space-y-3.5 ${
                              mpConfig?.mode === 'REAL'
                                ? 'border-emerald-500 bg-emerald-50/40'
                                : 'border-emerald-200 bg-emerald-50/20'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/80 pb-2.5">
                              <div>
                                <p className="text-xs font-black uppercase tracking-wide text-emerald-900">
                                  PRODUÇÃO (Modo Real)
                                </p>
                                <p className="text-[11px] text-emerald-800/80">
                                  Public Key + Access Token usados quando MODO REAL está ativo
                                </p>
                              </div>
                              {mpConfig?.mode === 'REAL' && (
                                <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-extrabold uppercase">
                                  Ativo agora
                                </span>
                              )}
                            </div>

                            {/* Public Key PRODUÇÃO */}
                            <div
                              className={`rounded-xl border p-3 space-y-2 ${
                                mpProdPubKeyInputError ||
                                (mpConfig?.hasProdPublicKey && !mpConfig?.prodPublicKeyValid)
                                  ? 'border-red-300 bg-red-50/50'
                                  : 'border-emerald-200 bg-white/80'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-1.5">
                                <label
                                  htmlFor="mp-public-key-producao"
                                  className="text-xs font-extrabold text-slate-900"
                                >
                                  Public Key PRODUÇÃO
                                </label>
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono-num font-bold ${
                                      mpConfig?.prodPublicKeyValid
                                        ? 'bg-emerald-100 text-emerald-900'
                                        : 'bg-slate-100 text-slate-500'
                                    }`}
                                  >
                                    {mpConfig?.hasProdPublicKey && mpConfig?.prodPublicKeyMasked
                                      ? `Salva: ${mpConfig.prodPublicKeyMasked}`
                                      : 'Não salva'}
                                  </span>
                                  {(mpConfig?.hasProdPublicKey || publicKeyProducao) && (
                                    <button
                                      type="button"
                                      disabled={mpSaving}
                                      onClick={() => {
                                        setPublicKeyProducao('');
                                        if (mpConfig?.hasProdPublicKey) {
                                          void handleSaveMercadoPago({ clearProdPublicKey: true });
                                        }
                                      }}
                                      className="h-6 px-2 rounded-md border border-red-200 bg-white hover:bg-red-50 text-[10px] font-extrabold text-red-700 cursor-pointer"
                                    >
                                      Limpar
                                    </button>
                                  )}
                                </div>
                              </div>
                              <input
                                key="mp-public-key-producao"
                                id="mp-public-key-producao"
                                name="mp_public_key_producao"
                                type="text"
                                value={publicKeyProducao}
                                onChange={(e) => setPublicKeyProducao(e.target.value)}
                                placeholder={
                                  mpConfig?.prodPublicKeyValid
                                    ? 'Cole uma nova Public Key de PRODUÇÃO para substituir'
                                    : 'APP_USR-xxxxxxxx-xxxx-xxxx-...'
                                }
                                autoComplete="off"
                                autoCorrect="off"
                                autoCapitalize="none"
                                spellCheck={false}
                                data-lpignore="true"
                                data-1p-ignore="true"
                                data-form-type="other"
                                className="w-full h-10 px-3 rounded-lg border border-emerald-300 bg-white text-xs font-mono-num"
                              />
                              {mpProdPubKeyInputError && (
                                <p className="text-[11px] font-bold text-red-700">{mpProdPubKeyInputError}</p>
                              )}
                              {!mpProdPubKeyInputError && mpConfig?.prodPublicKeyError && (
                                <p className="text-[11px] font-bold text-red-700">{mpConfig.prodPublicKeyError}</p>
                              )}
                            </div>

                            {/* Access Token PRODUÇÃO */}
                            <div
                              className={`rounded-xl border p-3 space-y-2 ${
                                mpProdInputError || (mpConfig?.hasProdToken && !mpConfig?.prodTokenValid)
                                  ? 'border-red-300 bg-red-50/50'
                                  : 'border-emerald-200 bg-white/80'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-1.5">
                                <label
                                  htmlFor="mp-access-token-producao"
                                  className="text-xs font-extrabold text-slate-900"
                                >
                                  Access Token PRODUÇÃO
                                </label>
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono-num font-bold ${
                                      mpConfig?.prodTokenValid
                                        ? 'bg-emerald-100 text-emerald-900'
                                        : 'bg-slate-100 text-slate-500'
                                    }`}
                                  >
                                    {mpConfig?.hasProdToken && mpConfig?.prodTokenMasked
                                      ? `Salvo: ${mpConfig.prodTokenMasked}`
                                      : 'Não salvo'}
                                  </span>
                                  {(mpConfig?.hasProdToken || accessTokenProducao) && (
                                    <button
                                      type="button"
                                      disabled={mpSaving}
                                      onClick={() => {
                                        setAccessTokenProducao('');
                                        if (mpConfig?.hasProdToken) {
                                          void handleSaveMercadoPago({ clearProdToken: true });
                                        }
                                      }}
                                      className="h-6 px-2 rounded-md border border-red-200 bg-white hover:bg-red-50 text-[10px] font-extrabold text-red-700 cursor-pointer"
                                    >
                                      Limpar
                                    </button>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <input
                                  key="mp-access-token-producao"
                                  id="mp-access-token-producao"
                                  name="mp_access_token_producao"
                                  type="text"
                                  data-revealed={showAccessTokenProducao ? 'true' : 'false'}
                                  value={accessTokenProducao}
                                  onChange={(e) => setAccessTokenProducao(e.target.value)}
                                  placeholder={
                                    mpConfig?.prodTokenValid
                                      ? 'Cole um novo Access Token de PRODUÇÃO para substituir'
                                      : 'APP_USR-0000000000000000-...'
                                  }
                                  autoComplete="off"
                                  autoCorrect="off"
                                  autoCapitalize="none"
                                  spellCheck={false}
                                  data-lpignore="true"
                                  data-1p-ignore="true"
                                  data-form-type="other"
                                  className="flex-1 h-10 px-3 rounded-lg border border-emerald-300 bg-white text-xs font-mono-num [&:not([data-revealed='true'])]:[-webkit-text-security:disc]"
                                />
                                <button
                                  type="button"
                                  aria-label={
                                    showAccessTokenProducao
                                      ? 'Ocultar Access Token de Produção'
                                      : 'Mostrar Access Token de Produção'
                                  }
                                  onClick={() => setShowAccessTokenProducao((v) => !v)}
                                  className="h-10 w-10 rounded-lg border border-emerald-300 bg-white text-slate-700 flex items-center justify-center shrink-0 cursor-pointer"
                                >
                                  {showAccessTokenProducao ? (
                                    <EyeOff className="w-4 h-4" />
                                  ) : (
                                    <Eye className="w-4 h-4" />
                                  )}
                                </button>
                              </div>
                              {mpProdInputError && (
                                <p className="text-[11px] font-bold text-red-700">{mpProdInputError}</p>
                              )}
                              {!mpProdInputError && mpConfig?.prodTokenError && (
                                <p className="text-[11px] font-bold text-red-700">{mpConfig.prodTokenError}</p>
                              )}
                            </div>
                          </div>

                          {/* BLOCO 2: TESTE (MODO TESTE / SANDBOX) */}
                          <div
                            className={`rounded-2xl border-2 p-4 space-y-3.5 ${
                              (mpConfig?.mode ?? 'TESTE') === 'TESTE'
                                ? 'border-amber-500 bg-amber-50/40'
                                : 'border-amber-200 bg-amber-50/20'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/80 pb-2.5">
                              <div>
                                <p className="text-xs font-black uppercase tracking-wide text-amber-950">
                                  TESTE (Sandbox)
                                </p>
                                <p className="text-[11px] text-amber-900/80">
                                  Public Key + Access Token usados quando MODO TESTE está ativo
                                </p>
                              </div>
                              {(mpConfig?.mode ?? 'TESTE') === 'TESTE' && (
                                <span className="px-2 py-0.5 rounded-md bg-amber-600 text-white text-[10px] font-extrabold uppercase">
                                  Ativo agora
                                </span>
                              )}
                            </div>

                            {/* Public Key TESTE */}
                            <div
                              className={`rounded-xl border p-3 space-y-2 ${
                                mpTestPubKeyInputError ||
                                (mpConfig?.hasTestPublicKey && !mpConfig?.testPublicKeyValid)
                                  ? 'border-red-300 bg-red-50/50'
                                  : 'border-amber-200 bg-white/80'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-1.5">
                                <label
                                  htmlFor="mp-public-key-teste"
                                  className="text-xs font-extrabold text-slate-900"
                                >
                                  Public Key TESTE
                                </label>
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono-num font-bold ${
                                      mpConfig?.testPublicKeyValid
                                        ? 'bg-amber-100 text-amber-950'
                                        : 'bg-slate-100 text-slate-500'
                                    }`}
                                  >
                                    {mpConfig?.hasTestPublicKey && mpConfig?.testPublicKeyMasked
                                      ? `Salva: ${mpConfig.testPublicKeyMasked}`
                                      : 'Não salva'}
                                  </span>
                                  {(mpConfig?.hasTestPublicKey || publicKeyTeste) && (
                                    <button
                                      type="button"
                                      disabled={mpSaving}
                                      onClick={() => {
                                        setPublicKeyTeste('');
                                        if (mpConfig?.hasTestPublicKey) {
                                          void handleSaveMercadoPago({ clearTestPublicKey: true });
                                        }
                                      }}
                                      className="h-6 px-2 rounded-md border border-red-200 bg-white hover:bg-red-50 text-[10px] font-extrabold text-red-700 cursor-pointer"
                                    >
                                      Limpar
                                    </button>
                                  )}
                                </div>
                              </div>
                              <input
                                key="mp-public-key-teste"
                                id="mp-public-key-teste"
                                name="mp_public_key_teste"
                                type="text"
                                value={publicKeyTeste}
                                onChange={(e) => setPublicKeyTeste(e.target.value)}
                                placeholder={
                                  mpConfig?.testPublicKeyValid
                                    ? 'Cole uma nova Public Key de TESTE para substituir'
                                    : 'APP_USR-xxxxxxxx-xxxx-xxxx-... (ou TEST-...)'
                                }
                                autoComplete="off"
                                autoCorrect="off"
                                autoCapitalize="none"
                                spellCheck={false}
                                data-lpignore="true"
                                data-1p-ignore="true"
                                data-form-type="other"
                                className="w-full h-10 px-3 rounded-lg border border-amber-300 bg-white text-xs font-mono-num"
                              />
                              {mpTestPubKeyInputError && (
                                <p className="text-[11px] font-bold text-red-700">{mpTestPubKeyInputError}</p>
                              )}
                              {!mpTestPubKeyInputError && mpConfig?.testPublicKeyError && (
                                <p className="text-[11px] font-bold text-red-700">{mpConfig.testPublicKeyError}</p>
                              )}
                            </div>

                            {/* Access Token TESTE */}
                            <div
                              className={`rounded-xl border p-3 space-y-2 ${
                                mpTestInputError || (mpConfig?.hasTestToken && !mpConfig?.testTokenValid)
                                  ? 'border-red-300 bg-red-50/50'
                                  : 'border-amber-200 bg-white/80'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-1.5">
                                <label
                                  htmlFor="mp-access-token-teste"
                                  className="text-xs font-extrabold text-slate-900"
                                >
                                  Access Token TESTE
                                </label>
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono-num font-bold ${
                                      mpConfig?.testTokenValid
                                        ? 'bg-amber-100 text-amber-950'
                                        : 'bg-slate-100 text-slate-500'
                                    }`}
                                  >
                                    {mpConfig?.hasTestToken && mpConfig?.testTokenMasked
                                      ? `Salvo: ${mpConfig.testTokenMasked}`
                                      : 'Não salvo'}
                                  </span>
                                  {(mpConfig?.hasTestToken || accessTokenTeste) && (
                                    <button
                                      type="button"
                                      disabled={mpSaving}
                                      onClick={() => {
                                        setAccessTokenTeste('');
                                        if (mpConfig?.hasTestToken) {
                                          void handleSaveMercadoPago({ clearTestToken: true });
                                        }
                                      }}
                                      className="h-6 px-2 rounded-md border border-red-200 bg-white hover:bg-red-50 text-[10px] font-extrabold text-red-700 cursor-pointer"
                                    >
                                      Limpar
                                    </button>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <input
                                  key="mp-access-token-teste"
                                  id="mp-access-token-teste"
                                  name="mp_access_token_teste"
                                  type="text"
                                  data-revealed={showAccessTokenTeste ? 'true' : 'false'}
                                  value={accessTokenTeste}
                                  onChange={(e) => setAccessTokenTeste(e.target.value)}
                                  placeholder={
                                    mpConfig?.testTokenValid
                                      ? 'Cole um novo Access Token de TESTE para substituir'
                                      : 'APP_USR-0000000000000000-... (ou TEST-...)'
                                  }
                                  autoComplete="off"
                                  autoCorrect="off"
                                  autoCapitalize="none"
                                  spellCheck={false}
                                  data-lpignore="true"
                                  data-1p-ignore="true"
                                  data-form-type="other"
                                  className="flex-1 h-10 px-3 rounded-lg border border-amber-300 bg-white text-xs font-mono-num [&:not([data-revealed='true'])]:[-webkit-text-security:disc]"
                                />
                                <button
                                  type="button"
                                  aria-label={
                                    showAccessTokenTeste
                                      ? 'Ocultar Access Token de Teste'
                                      : 'Mostrar Access Token de Teste'
                                  }
                                  onClick={() => setShowAccessTokenTeste((v) => !v)}
                                  className="h-10 w-10 rounded-lg border border-amber-300 bg-white text-slate-700 flex items-center justify-center shrink-0 cursor-pointer"
                                >
                                  {showAccessTokenTeste ? (
                                    <EyeOff className="w-4 h-4" />
                                  ) : (
                                    <Eye className="w-4 h-4" />
                                  )}
                                </button>
                              </div>
                              {mpTestInputError && (
                                <p className="text-[11px] font-bold text-red-700">{mpTestInputError}</p>
                              )}
                              {!mpTestInputError && mpConfig?.testTokenError && (
                                <p className="text-[11px] font-bold text-red-700">{mpConfig.testTokenError}</p>
                              )}
                            </div>
                          </div>
                        </div>

                        {(accessTokenProducao.trim() ||
                          accessTokenTeste.trim() ||
                          publicKeyProducao.trim() ||
                          publicKeyTeste.trim()) && (
                          <div className="rounded-xl bg-orange-50 border border-orange-200 px-3.5 py-2 text-[11px] font-bold text-orange-900">
                            Há credenciais digitadas acima ainda não salvas — clique em{' '}
                            <strong>Salvar Mercado Pago</strong> para gravar no servidor.
                          </div>
                        )}

                        {/* Diagnóstico mascarado do servidor: public-config + slot do backend */}
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2.5 text-[11px]">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-extrabold text-slate-800 uppercase tracking-wide text-[10px]">
                              Diagnóstico ativo do servidor (somente identificação mascarada)
                            </span>
                            <button
                              type="button"
                              disabled={mpLoading}
                              onClick={() => void loadMercadoPagoConfig()}
                              className="h-6 px-2 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-[10px] font-bold text-slate-700 cursor-pointer"
                            >
                              {mpLoading ? 'Atualizando...' : 'Atualizar diagnóstico'}
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            <div className="rounded-lg border border-slate-200 bg-white p-2.5 space-y-1">
                              <p className="font-extrabold text-slate-700">
                                Public Key entregue por <code>/api/mercadopago/public-config</code>
                              </p>
                              <p className="font-mono-num text-slate-900 font-bold">
                                {mpPublicLiveConfig?.publicKey
                                  ? mpPublicLiveConfig.publicKeyMasked ||
                                    maskMercadoPagoCredentialDisplay(mpPublicLiveConfig.publicKey)
                                  : 'Nenhuma Public Key ativa'}
                              </p>
                              <p className="text-slate-600">
                                Modo entregue: <strong>{mpPublicLiveConfig?.mode ?? mpConfig?.mode ?? 'TESTE'}</strong>
                                {' · '}Slot:{' '}
                                <strong>
                                  {mpPublicLiveConfig?.publicKeySlot ??
                                    mpConfig?.activePublicKeySlot ??
                                    (mpConfig?.mode === 'REAL' ? 'PRODUÇÃO' : 'TESTE')}
                                </strong>
                                {' · '}Cartão:{' '}
                                <strong>{mpPublicLiveConfig?.cardReady ? 'Pronto' : 'Pendente'}</strong>
                              </p>
                            </div>

                            <div className="rounded-lg border border-slate-200 bg-white p-2.5 space-y-1">
                              <p className="font-extrabold text-slate-700">
                                Access Token usado pelo backend nos pagamentos
                              </p>
                              <p className="font-mono-num text-slate-900 font-bold">
                                {mpConfig?.activeTokenMasked || 'Nenhum Access Token ativo'}
                              </p>
                              <p className="text-slate-600">
                                Slot lido:{' '}
                                <strong>
                                  {mpConfig?.activeTokenSlot ??
                                    (mpConfig?.mode === 'REAL' ? 'PRODUÇÃO' : 'TESTE')}
                                </strong>{' '}
                                (<code>{mpConfig?.activeTokenDbKey ?? (mpConfig?.mode === 'REAL' ? 'mp_access_token_prod_enc' : 'mp_access_token_test_enc')}</code>)
                                {mpConfig?.activeTokenAccountType &&
                                  mpConfig.activeTokenAccountType !== 'DESCONHECIDO' && (
                                    <>
                                      {' · '}Conta MP:{' '}
                                      <strong
                                        className={
                                          mpConfig.mode === 'TESTE' &&
                                          mpConfig.activeTokenAccountType === 'CONTA_REAL'
                                            ? 'text-red-700'
                                            : 'text-emerald-700'
                                        }
                                      >
                                        {mpConfig.activeTokenAccountType === 'CONTA_TESTE'
                                          ? 'Conta de Teste'
                                          : 'Conta Real (Live)'}
                                      </strong>
                                      {mpConfig.activeTokenUserIdMasked
                                        ? ` (ID ${mpConfig.activeTokenUserIdMasked})`
                                        : ''}
                                    </>
                                  )}
                              </p>
                            </div>
                          </div>

                          {mpConfig?.mode === 'TESTE' &&
                            mpConfig.activeTokenAccountType === 'CONTA_REAL' && (
                              <div className="rounded-lg bg-red-50 border border-red-300 px-3 py-2 text-red-800 font-bold flex items-start gap-2">
                                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                <span>
                                  Atenção: o Access Token salvo no slot <strong>TESTE</strong> (
                                  <span className="font-mono-num">{mpConfig.activeTokenMasked}</span>) é
                                  identificado pelo Mercado Pago como <strong>Conta Real (Live)</strong>, não
                                  como Conta de Teste. Ao tentar pagar com cartão de teste, o Mercado Pago
                                  retorna <code>[7] Unauthorized use of live credentials</code>. Para testar
                                  cartões de teste no Mercado Pago, use as credenciais geradas a partir de uma{' '}
                                  <strong>Conta de Teste (Vendedor de Teste)</strong> no painel Developers.
                                </span>
                              </div>
                            )}

                          {mpConfig?.lastCardPaymentDiagnostic && (
                            <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-slate-700 space-y-0.5">
                              <p className="font-extrabold text-slate-800">
                                Última tentativa de cartão no backend (
                                {formatDateTime(mpConfig.lastCardPaymentDiagnostic.timestamp)})
                              </p>
                              <p>
                                Slot Access Token:{' '}
                                <strong>{mpConfig.lastCardPaymentDiagnostic.tokenSlot}</strong> (
                                <span className="font-mono-num font-bold">
                                  {mpConfig.lastCardPaymentDiagnostic.tokenMasked || 'vazio'}
                                </span>
                                ){' · '}Public Key:{' '}
                                <span className="font-mono-num font-bold">
                                  {mpConfig.lastCardPaymentDiagnostic.publicKeyMasked || 'vazia'}
                                </span>
                                {' · '}Resultado:{' '}
                                <strong>{mpConfig.lastCardPaymentDiagnostic.outcome}</strong>
                              </p>
                              {mpConfig.lastCardPaymentDiagnostic.mpErrorSummary && (
                                <p className="text-red-700 font-semibold">
                                  {mpConfig.lastCardPaymentDiagnostic.mpErrorSummary}
                                </p>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              inputMode="decimal"
                              value={mpTestPixValor}
                              onChange={(e) => setMpTestPixValor(e.target.value)}
                              className="w-20 h-9 px-2.5 rounded-lg border border-orange-200 text-xs font-mono-num font-bold"
                              aria-label="Valor PIX teste"
                            />
                            <button
                              type="button"
                              disabled={mpTestPixBusy || !mpConfig?.activeTokenReady}
                              onClick={() => void handleGenerateTestPix()}
                              className="h-9 px-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                            >
                              <QrCode className="w-3.5 h-3.5" />
                              {mpTestPixBusy ? 'Gerando...' : 'Testar PIX'}
                            </button>
                          </div>
                          <button
                            type="submit"
                            disabled={
                              mpSaving ||
                              Boolean(mpTestInputError) ||
                              Boolean(mpProdInputError) ||
                              Boolean(mpTestPubKeyInputError) ||
                              Boolean(mpProdPubKeyInputError) ||
                              Boolean(mpDuplicateInputError)
                            }
                            className="h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold shadow-xs disabled:opacity-50 cursor-pointer"
                          >
                            {mpSaving ? 'Salvando...' : 'Salvar Mercado Pago'}
                          </button>
                        </div>

                        {!mpConfig?.activeTokenReady && (
                          <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs font-bold text-amber-900">
                            Nenhum Access Token ativo salvo no servidor para o modo{' '}
                            <span className="uppercase">{mpConfig?.activeEnvironmentLabel || 'ATUAL'}</span>.
                            Cole seu Access Token {mpConfig?.mode === 'REAL' ? 'de PRODUÇÃO' : 'de TESTE'} acima e clique em{' '}
                            <span className="underline">Salvar Mercado Pago</span> antes de testar o PIX.
                          </div>
                        )}

                        {mpTestPixError && (
                          <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-3 text-xs font-bold text-red-800 space-y-1">
                            <p className="font-extrabold text-red-700">
                              Erro retornado pelo Mercado Pago (nenhum QR Code gerado):
                            </p>
                            <p className="leading-snug">{mpTestPixError}</p>
                          </div>
                        )}

                        {mpTestPixResult && (
                          <div
                            className={`rounded-xl bg-white border p-4 flex flex-col sm:flex-row items-center sm:items-start gap-4 ${
                              mpTestPixResult.approved || mpTestPixResult.status === 'approved'
                                ? 'border-emerald-400 bg-emerald-50/40'
                                : 'border-emerald-200'
                            }`}
                          >
                            <div className="p-2 bg-white border border-slate-200 rounded-xl shrink-0">
                              {mpTestPixResult.qrCodeBase64 ? (
                                <img
                                  src={`data:image/png;base64,${mpTestPixResult.qrCodeBase64}`}
                                  alt="QR Code PIX Mercado Pago"
                                  className="w-40 h-40 object-contain"
                                />
                              ) : mpTestPixResult.qrCode ? (
                                <QRCodeSVG value={mpTestPixResult.qrCode} size={160} />
                              ) : null}
                            </div>
                            <div className="flex-1 min-w-0 w-full space-y-2.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-extrabold text-slate-900">
                                  PIX Mercado Pago #{mpTestPixResult.mpPaymentId} ·{' '}
                                  {mpTestPixResult.mode === 'REAL' ? 'PRODUÇÃO' : 'TESTE'}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setMpTestPixResult(null)}
                                  className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
                                >
                                  Fechar
                                </button>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs">
                                <div>
                                  <span className="text-[10px] font-bold uppercase text-slate-500 block">
                                    Valor
                                  </span>
                                  <span className="font-extrabold text-slate-900 font-mono-num">
                                    {formatBRL(mpTestPixResult.amount)}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-[10px] font-bold uppercase text-slate-500 block">
                                    Quem recebe
                                  </span>
                                  <span className="font-extrabold text-slate-900 break-words">
                                    {mpTestPixResult.receiverName || 'Conta Mercado Pago ativa'}
                                  </span>
                                </div>
                              </div>

                              {mpTestPixResult.approved || mpTestPixResult.status === 'approved' ? (
                                <div className="rounded-lg bg-emerald-100 border border-emerald-300 px-3 py-2 text-xs font-extrabold text-emerald-900">
                                  PAGO · Pagamento confirmado automaticamente pelo Mercado Pago!
                                </div>
                              ) : mpTestPixResult.status === 'cancelled' ||
                                mpTestPixResult.status === 'rejected' ||
                                mpTestPixResult.status === 'refunded' ? (
                                <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700">
                                  Pagamento {mpTestPixResult.status === 'rejected' ? 'recusado' : 'cancelado ou expirado'} no Mercado Pago.
                                </div>
                              ) : (
                                <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs font-bold text-amber-900">
                                  Aguardando pagamento... Assim que você pagar no banco, o sistema reconhece e marca como PAGO sozinho.
                                </div>
                              )}

                              {mpTestPixResult.qrCode && (
                                <div className="space-y-1">
                                  <span className="text-[10px] font-extrabold uppercase text-slate-500 block">
                                    Código PIX Copia e Cola (exato retornado pelo Mercado Pago)
                                  </span>
                                  <div className="flex items-center gap-1.5">
                                    <input
                                      type="text"
                                      readOnly
                                      value={mpTestPixResult.qrCode}
                                      className="flex-1 h-9 px-2.5 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-mono-num"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => {
                                        void navigator.clipboard?.writeText(mpTestPixResult.qrCode);
                                        onNotify('ok', 'Código PIX copiado!');
                                      }}
                                      className="h-9 px-3 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                                    >
                                      <Copy className="w-3.5 h-3.5" />
                                      Copiar
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </form>
                    )}
                  </div>

                  {/* Senha Master do ADM */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="bg-white border border-[#FFD6BA] rounded-xl p-5 space-y-3 shadow-xs">
                      <div className="flex items-center gap-2 border-b border-orange-100 pb-2.5">
                        <KeyRound className="w-4 h-4 text-[#FF6A00]" />
                        <h2 className="text-sm font-extrabold text-slate-900">
                          Status da Senha Master ({admPasswordEmail})
                        </h2>
                      </div>
                      {admPasswordLoading ? (
                        <p className="text-xs text-slate-500">Carregando...</p>
                      ) : (
                        <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3 flex items-center justify-between gap-2">
                          <span className="text-sm font-extrabold text-slate-900">
                            {admPasswordConfigured
                              ? 'Protegida por hash criptográfico (nunca exibida)'
                              : 'Não configurada'}
                          </span>
                        </div>
                      )}
                    </div>

                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        if (admPasswordConfigured && !configCurrentAdmPwd.trim()) {
                          onNotify('err', 'Informe a senha atual do ADM para confirmar a alteração.');
                          return;
                        }
                        const cfgPwdErr = validateStrongPassword(configNewAdmPwd);
                        if (cfgPwdErr) {
                          onNotify('err', cfgPwdErr);
                          return;
                        }
                        if (configNewAdmPwd !== configConfirmAdmPwd) {
                          onNotify('err', 'A confirmação da senha não confere.');
                          return;
                        }
                        const ok = await runAdmCall(
                          () =>
                            apiFetch('/api/adm/set-master-password', {
                              method: 'POST',
                              body: JSON.stringify({
                                currentPassword: configCurrentAdmPwd,
                                newPassword: configNewAdmPwd,
                              }),
                            }),
                          'Senha do ADM atualizada com sucesso!'
                        );
                        if (ok) {
                          setConfigCurrentAdmPwd('');
                          setConfigNewAdmPwd('');
                          setConfigConfirmAdmPwd('');
                          setAdmPasswordConfigured(true);
                          void loadAdmPasswordConfig();
                        }
                      }}
                      className="bg-white border border-[#FFD6BA] rounded-xl p-5 space-y-3 shadow-xs"
                    >
                      <div className="flex items-center gap-2 border-b border-orange-100 pb-2.5">
                        <ShieldCheck className="w-4 h-4 text-[#FF6A00]" />
                        <h2 className="text-sm font-extrabold text-slate-900">
                          Alterar Senha do ADM
                        </h2>
                      </div>
                      {admPasswordConfigured && (
                        <PasswordInput
                          required
                          value={configCurrentAdmPwd}
                          onChange={(e) => setConfigCurrentAdmPwd(e.target.value)}
                          placeholder="Senha atual do ADM"
                          className="w-full h-9 px-3 rounded-lg border border-orange-200 text-xs"
                        />
                      )}
                      <PasswordInput
                        required
                        minLength={8}
                        value={configNewAdmPwd}
                        onChange={(e) => setConfigNewAdmPwd(e.target.value)}
                        placeholder="Nova senha (mín. 8 caracteres, letras e números)"
                        className="w-full h-9 px-3 rounded-lg border border-orange-200 text-xs"
                      />
                      <PasswordInput
                        required
                        minLength={8}
                        value={configConfirmAdmPwd}
                        onChange={(e) => setConfigConfirmAdmPwd(e.target.value)}
                        placeholder="Confirmar nova senha"
                        className="w-full h-9 px-3 rounded-lg border border-orange-200 text-xs"
                      />
                      <button
                        type="submit"
                        disabled={isWorking}
                        className="h-9 px-4 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer"
                      >
                        Salvar nova senha
                      </button>
                    </form>
                  </div>

                  <AdmEditableTermsSection
                    configuracoes={data.configuracoes}
                    apiFetch={apiFetch}
                    onRefresh={onRefresh}
                    onNotify={onNotify}
                  />
                </div>
              }
            />
          )
        )}

        {/* ======================= TAB 10: REGISTROS ======================= */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Registros' && (
          <div className="space-y-4">
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">Registros</h1>
              <p className="text-xs text-slate-600">
                Auditoria completa de tudo que foi mexido no sistema: quem mexeu, o que mexeu, valor e horário.
              </p>
            </div>

            <div className="bg-white border border-[#FFD6BA] rounded-xl p-3.5">
              <div className="relative">
                <Search className="w-4 h-4 text-[#FF6A00] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={registroSearch}
                  onChange={(e) => setRegistroSearch(e.target.value)}
                  placeholder="Filtrar por quem mexeu, tipo ou descrição..."
                  className="w-full h-9 pl-9 pr-3 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                />
              </div>
            </div>

            {/* Lista vertical no celular (Registros) */}
            <div className="md:hidden bg-white border border-[#FFD6BA] rounded-xl shadow-xs divide-y divide-orange-100 text-xs overflow-hidden">
              {filteredRegistros.map((r) => (
                <div key={r.id} className="p-3 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-slate-900 break-words">
                      {r.admNome || 'Sistema / ADM'}
                    </p>
                    <span className="font-mono-num font-bold text-slate-800 shrink-0">
                      {r.valor !== null && r.valor !== undefined && r.valor !== ''
                        ? formatBRL(r.valor)
                        : '-'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-700 break-words">
                    <span className="font-mono-num font-bold text-[#FF6A00] mr-1">
                      [{r.tipo}]
                    </span>
                    {r.descricao}
                  </p>
                  <p className="font-mono-num text-[10px] text-slate-500">
                    {formatDateTime(r.createdAt)}
                  </p>
                </div>
              ))}
              {filteredRegistros.length === 0 && (
                <p className="py-8 px-4 text-center text-xs text-slate-500">
                  Nenhum registro encontrado.
                </p>
              )}
            </div>

            <div className="hidden md:block bg-white border border-[#FFD6BA] rounded-xl overflow-x-auto shadow-xs">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FF6A00] text-white text-[11px] font-bold uppercase">
                    <th className="py-2.5 px-3">Quem mexeu</th>
                    <th className="py-2.5 px-3">O que mexeu</th>
                    <th className="py-2.5 px-3">Valor</th>
                    <th className="py-2.5 px-3">Que horas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-orange-100">
                  {filteredRegistros.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-bold text-slate-900 whitespace-nowrap">
                        {r.admNome || 'Sistema / ADM'}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="font-mono-num text-[11px] font-bold text-[#FF6A00] mr-1.5">
                          [{r.tipo}]
                        </span>
                        <span className="text-slate-700">{r.descricao}</span>
                      </td>
                      <td className="py-2.5 px-3 font-mono-num font-bold text-slate-800 whitespace-nowrap">
                        {r.valor !== null && r.valor !== undefined && r.valor !== ''
                          ? formatBRL(r.valor)
                          : '-'}
                      </td>
                      <td className="py-2.5 px-3 font-mono-num text-slate-500 whitespace-nowrap">
                        {formatDateTime(r.createdAt)}
                      </td>
                    </tr>
                  ))}
                  {filteredRegistros.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-slate-500">
                        Nenhum registro encontrado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ======================= TAB 11: MAP ======================= */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Map' && (
          <div className="space-y-4">
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">Map</h1>
              <p className="text-xs text-slate-600">
                Visualização centralizada de lojas com radar de cobertura, entregadores online e endereços de clientes com localização cadastrada.
              </p>
            </div>

            <AdmLiveMap
              lojas={
                lockedCity
                  ? data.lojas.filter((l) =>
                      isCityAllowedForSocio(lockedCity, l.cidade || l.endereco)
                    )
                  : data.lojas
              }
              entregadores={
                lockedCity
                  ? data.entregadores.filter(
                      (e) =>
                        isCityAllowedForSocio(lockedCity, e.cidade) ||
                        isCityAllowedForSocio(lockedCity, e.endereco)
                    )
                  : data.entregadores
              }
              clientes={
                lockedCity
                  ? data.clientes.filter(
                      (c) =>
                        isCityAllowedForSocio(lockedCity, c.cidade) ||
                        isCityAllowedForSocio(lockedCity, c.enderecoPadrao)
                    )
                  : data.clientes
              }
              coverageKm={admPlatformRules.coberturaEntregaKm}
              dispatchRadiusKm={admPlatformRules.raioEntregadorKm}
              vehicleCoverageKm={{
                veiculoKmBicicleta: admPlatformRules.veiculoKmBicicleta,
                veiculoKmMoto: admPlatformRules.veiculoKmMoto,
              }}
              canEditCoverage={isMainAdmin}
              onSaveCoverageKm={async ({
                raioEntregadorKm,
                coberturaEntregaKm,
                veiculoKmBicicleta,
                veiculoKmMoto,
                pin,
              }) => {
                await apiFetch('/api/configuracoes', {
                  method: 'POST',
                  body: JSON.stringify({
                    pin,
                    items: [
                      {
                        chave: 'raio_entregador_km',
                        valor: String(raioEntregadorKm),
                      },
                      {
                        chave: 'cobertura_entrega_km',
                        valor: String(coberturaEntregaKm),
                      },
                      {
                        chave: 'veiculo_km_bicicleta',
                        valor: String(veiculoKmBicicleta),
                      },
                      {
                        chave: 'veiculo_km_moto',
                        valor: String(veiculoKmMoto),
                      },
                    ],
                  }),
                });
                await onRefresh();
                onNotify(
                  'ok',
                  `Cobertura salva: teto ${raioEntregadorKm} km · radar ${coberturaEntregaKm} km · Bicicleta ${veiculoKmBicicleta} km · Moto ${veiculoKmMoto} km.`
                );
              }}
              onSaveStoreCoverageKm={async ({
                lojaId,
                lojaNome,
                raioEntregadorKm,
                coberturaEntregaKm,
                pin,
              }) => {
                await apiFetch(`/api/lojas/${lojaId}`, {
                  method: 'PATCH',
                  body: JSON.stringify({
                    raioEntregadorKm,
                    coberturaEntregaKm,
                    pin,
                  }),
                });
                await onRefresh();
                const entLabel =
                  raioEntregadorKm !== null
                    ? `${raioEntregadorKm} km`
                    : `global (${admPlatformRules.raioEntregadorKm} km)`;
                const cobLabel =
                  coberturaEntregaKm !== null
                    ? `${coberturaEntregaKm} km`
                    : `global (${admPlatformRules.coberturaEntregaKm} km)`;
                onNotify(
                  'ok',
                  `Cobertura da loja ${lojaNome} atualizada: entregador ${entLabel} · radar ${cobLabel}.`
                );
              }}
              onRefresh={onRefresh}
              onSyncStoreLocations={() =>
                apiFetch<{
                  syncedCount: number;
                  unresolvedIds: number[];
                  updatedLojaIds: number[];
                }>('/api/adm/sync-lojas-geo', { method: 'POST' }).catch(() => null)
              }
            />
          </div>
        )}

        {/* ======================= TAB: FEEDBACKS (ADM PRINCIPAL) ======================= */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Feedbacks' && isMainAdmin && (
          <AdmFeedbacksTab
            feedbacks={feedbacksList}
            loading={feedbacksLoading}
            busy={busy}
            onMarkRead={handleMarkFeedbackRead}
            onDelete={handleDeleteFeedback}
          />
        )}

        {/* ======================= TAB 12: AJUSTES ======================= */}
        {!marketingHubOpen && !brindesOpen && activeTab === 'Ajustes' && isMainAdmin && ajustesUnlocked && (
          <AdmAjustesTab
            lojas={data.lojas}
            maintenanceConfig={maintenanceConfig}
            onMaintenanceConfigChange={onMaintenanceConfigChange}
            onNotify={onNotify}
            isMainAdmin={isMainAdmin}
            pedidos={data.pedidos}
            apiFetch={apiFetch}
            onRefresh={onRefresh}
          />
        )}
      </section>

      {/* =================================================================== */}
      {/* MODALS & POPOVERS                                                   */}
      {/* =================================================================== */}

      {/* Meu Perfil ADM Modal */}
      {profileModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-sm w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <span className="text-sm font-extrabold">Meu Perfil</span>
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 text-center space-y-3">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">{admNome}</h3>
                <p className="text-xs text-slate-500">
                  {customSession?.email || 'beto.maced@gmail.com'}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-left text-xs space-y-1">
                <p>
                  <strong>Função:</strong>{' '}
                  {isSocio
                    ? `Sócio (${lockedCity || 'Cidade travada'})`
                    : customSession && !customSession.isAdmin
                    ? 'Colaborador BTMFood'
                    : 'Administrador Principal (Beto)'}
                </p>
                {isSocio && lockedCity && (
                  <p>
                    <strong>Cidade travada:</strong> {lockedCity}
                  </p>
                )}
                <p>
                  <strong>Abas liberadas:</strong> {allowedTabs.join(', ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Store Modal */}
      {addLojaOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[92dvh] flex flex-col apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <span className="text-sm font-extrabold">ADICIONAR LOJA</span>
              <button
                type="button"
                onClick={() => setAddLojaOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (newLoja.senha.trim().length < 6) {
                  onNotify(
                    'err',
                    'Informe uma senha com pelo menos 6 caracteres para a loja.'
                  );
                  return;
                }
                const cleanDoc = newLoja.documento.trim();
                let resolvedCoords: { lat: number; lng: number } | null =
                  newLojaPinConfirmed &&
                  isValidNonZeroCoords(newLojaPinCoords.lat, newLojaPinCoords.lng)
                    ? { lat: newLojaPinCoords.lat, lng: newLojaPinCoords.lng }
                    : null;
                if (!resolvedCoords && (newLoja.endereco.trim() || newLoja.cidade.trim())) {
                  const geo = await geocodeBrazilianAddressClient({
                    endereco: newLoja.endereco.trim(),
                    cidade: newLoja.cidade.trim(),
                    estado: newLoja.estado.trim().toUpperCase(),
                  });
                  if (geo && isValidNonZeroCoords(geo.lat, geo.lng)) {
                    resolvedCoords = { lat: geo.lat, lng: geo.lng };
                  }
                }
                const res = await runAdmCall(
                  () =>
                    apiFetch('/api/lojas', {
                      method: 'POST',
                      body: JSON.stringify({
                        nome: newLoja.nome.trim(),
                        categoria: newLoja.categoria,
                        documento: cleanDoc ? maskCpfOrCnpj(cleanDoc) : '',
                        email: newLoja.email.trim(),
                        senha: newLoja.senha.trim(),
                        endereco: newLoja.endereco.trim(),
                        cidade: newLoja.cidade.trim(),
                        estado: newLoja.estado.trim().toUpperCase(),
                        chavePix: newLoja.chavePix.trim(),
                        comissaoPct: admPlatformRules.taxaLojaAppPct,
                        usaEntregadorProprio: false,
                        planoMensalista: newLoja.planoMensalista,
                        ...(resolvedCoords
                          ? {
                              lat: resolvedCoords.lat,
                              lng: resolvedCoords.lng,
                            }
                          : {}),
                      }),
                    }),
                  'Loja cadastrada com sucesso! Já liberada para entrar com e-mail e senha.'
                );
                if (res) {
                  setAddLojaOpen(false);
                  setNewLojaPinCoords({
                    lat: ALEGRE_ES_CENTER.lat,
                    lng: ALEGRE_ES_CENTER.lng,
                  });
                  setNewLojaPinConfirmed(false);
                  setNewLojaPinSource(null);
                  setNewLoja({
                    nome: '',
                    categoria: 'Delivery',
                    documento: '',
                    email: '',
                    senha: '',
                    endereco: '',
                    cidade: lockedCity || '',
                    estado: '',
                    chavePix: '',
                    comissaoPct: String(admPlatformRules.taxaLojaAppPct),
                    usaEntregadorProprio: false,
                    planoMensalista: false,
                  });
                }
              }}
              className="p-5 space-y-3 overflow-y-auto"
            >
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-[11px] text-emerald-900 font-semibold">
                Cadastro rápido pelo ADM: defina a senha de acesso agora. Campos opcionais deixados em branco ficam como <strong>&quot;Não informado&quot;</strong>, e o lojista pode trocar a logo e a senha depois no painel dele.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Nome da Loja *
                  </label>
                  <input
                    type="text"
                    required
                    value={newLoja.nome}
                    onChange={(e) =>
                      setNewLoja((f) => ({ ...f, nome: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Categoria *
                  </label>
                  <select
                    value={newLoja.categoria}
                    onChange={(e) => {
                      const nextCat = e.target.value;
                      setNewLoja((f) => ({
                        ...f,
                        categoria: nextCat,
                      }));
                    }}
                    className="w-full h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white"
                  >
                    {STORE_CATEGORY_PRESETS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    required
                    value={newLoja.email}
                    onChange={(e) =>
                      setNewLoja((f) => ({ ...f, email: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Senha de acesso da Loja *
                  </label>
                  <PasswordInput
                    required
                    minLength={6}
                    value={newLoja.senha}
                    onChange={(e) =>
                      setNewLoja((f) => ({ ...f, senha: e.target.value }))
                    }
                    placeholder="Mín. 6 caracteres"
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    CPF ou CNPJ (opcional)
                  </label>
                  <input
                    type="text"
                    value={newLoja.documento}
                    onChange={(e) =>
                      setNewLoja((f) => ({
                        ...f,
                        documento: maskCpfOrCnpj(e.target.value),
                      }))
                    }
                    placeholder="Não informado"
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Cidade (opcional) {lockedCity ? `(Travada: ${lockedCity})` : ''}
                  </label>
                  <input
                    type="text"
                    readOnly={Boolean(lockedCity)}
                    value={newLoja.cidade}
                    onChange={(e) => {
                      if (lockedCity) {
                        onNotify('err', `Você só tem permissão para ${lockedCity}`);
                        return;
                      }
                      setNewLoja((f) => ({ ...f, cidade: e.target.value }));
                    }}
                    placeholder="Não informado"
                    className={`w-full h-9 px-3 rounded-lg border border-slate-200 text-xs ${
                      lockedCity ? 'bg-slate-100 text-slate-700 cursor-not-allowed' : ''
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Estado / UF (opcional)
                  </label>
                  <input
                    type="text"
                    maxLength={2}
                    value={newLoja.estado}
                    onChange={(e) =>
                      setNewLoja((f) => ({
                        ...f,
                        estado: e.target.value.toUpperCase(),
                      }))
                    }
                    placeholder="Não informado"
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs uppercase"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Chave PIX (opcional)
                  </label>
                  <input
                    type="text"
                    value={newLoja.chavePix}
                    onChange={(e) =>
                      setNewLoja((f) => ({ ...f, chavePix: e.target.value }))
                    }
                    placeholder="Não informado"
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <CepAddressInput
                    variant="slate"
                    compact
                    label="Endereço Completo (opcional)"
                    value={newLoja.endereco}
                    onChange={(nextVal) =>
                      setNewLoja((f) => ({ ...f, endereco: nextVal }))
                    }
                    onCepResolved={(r) => {
                      setNewLoja((f) => ({
                        ...f,
                        cidade: r.cidade || f.cidade,
                        estado: r.uf || f.estado,
                      }));
                      if (
                        typeof r.lat === 'number' &&
                        typeof r.lng === 'number' &&
                        isValidNonZeroCoords(r.lat, r.lng)
                      ) {
                        setNewLojaPinCoords({ lat: r.lat, lng: r.lng });
                        setNewLojaPinConfirmed(true);
                        setNewLojaPinSource('cep');
                      }
                    }}
                    onLocationResolved={({ lat, lng, source }) => {
                      if (!isValidNonZeroCoords(lat, lng)) return;
                      setNewLojaPinCoords({ lat, lng });
                      setNewLojaPinConfirmed(true);
                      setNewLojaPinSource(source);
                    }}
                    placeholder="Rua, número, bairro e cidade"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Taxa global ativa (%)
                  </label>
                  <div className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-slate-50 text-xs font-mono-num font-bold text-slate-800 flex items-center justify-between">
                    <span>{formatPctLabel(admPlatformRules.taxaLojaAppPct)}%</span>
                    <span className="text-[10px] font-semibold text-slate-500">Global</span>
                  </div>
                  <p className="mt-1 text-[10px] text-slate-500">
                    Definida em Caixa → Ajuste Financeiro.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                <AddressPinMap
                  value={newLojaPinCoords}
                  pinLabel={newLoja.nome.trim() || 'Nova loja aqui'}
                  title="Localização exata da loja no mapa (alfinete)"
                  helperText="Busque pelo CEP acima, use o GPS ou toque/arraste o alfinete no ponto exato da loja."
                  realLocationObtained={newLojaPinConfirmed}
                  locationSource={newLojaPinSource}
                  onRealLocationObtained={(coords) => {
                    setNewLojaPinCoords(coords);
                    setNewLojaPinConfirmed(true);
                    setNewLojaPinSource('gps');
                  }}
                  onManualPinChange={(coords) => {
                    setNewLojaPinCoords(coords);
                    setNewLojaPinConfirmed(true);
                    setNewLojaPinSource('pin');
                  }}
                  onChange={(coords) => setNewLojaPinCoords(coords)}
                />
              </div>

              <div className="flex flex-wrap gap-4 pt-1 text-xs font-bold text-slate-700">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newLoja.planoMensalista}
                    onChange={(e) =>
                      setNewLoja((f) => ({
                        ...f,
                        planoMensalista: e.target.checked,
                      }))
                    }
                    className="accent-[#FF6A00]"
                  />
                  Plano Mensalista
                </label>
              </div>

              <button
                type="submit"
                disabled={isWorking}
                className="w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer"
              >
                Salvar Nova Loja
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Store Gear Modal */}
      {activeGearLoja && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[92dvh] flex flex-col apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-bold text-white/85">Engrenagem da Loja</p>
                <h3 className="text-sm font-extrabold truncate">
                  {activeGearLoja.nome}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLojaGearId(null)}
                className="w-9 h-9 sm:w-8 sm:h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-3 overflow-y-auto apk-modal-scroll">
              {lojaGearMode === 'MENU' && (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setLojaGearMode('TAXAS')}
                    className="w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center justify-between"
                  >
                    <span>Editar cidade e ver taxa da loja</span>
                    <span className="font-mono-num text-[#FF6A00]">
                      {formatPctLabel(admPlatformRules.taxaLojaAppPct)}%
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={isWorking}
                    onClick={() =>
                      void handleGenerateTempPassword(
                        'LOJA',
                        activeGearLoja.id,
                        activeGearLoja.nome
                      )
                    }
                    className="w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2 cursor-pointer"
                  >
                    <KeyRound className="w-4 h-4 text-[#FF6A00]" />
                    Gerar senha provisória para o lojista
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setNotifyTargetModal({
                        open: true,
                        portal: 'LOJA',
                        targetId: activeGearLoja.id,
                        targetName: activeGearLoja.nome,
                      });
                      setNotifyTitulo('');
                      setNotifyMsg('');
                    }}
                    className="w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2"
                  >
                    <Bell className="w-4 h-4 text-[#FF6A00]" />
                    Notificar essa loja (no sininho dela)
                  </button>

                  <button
                    type="button"
                    onClick={() => setLojaGearMode('TESTES_SONS')}
                    className="w-full h-10 px-3.5 rounded-lg border border-dashed border-slate-300 bg-slate-50/70 hover:bg-slate-100 text-left text-xs font-bold text-slate-700 flex items-center justify-between cursor-pointer"
                    title="Área oculta exclusiva do ADM para testar sons da loja e do entregador"
                  >
                    <span className="flex items-center gap-2">
                      <Volume2 className="w-4 h-4 text-[#FF6A00]" />
                      Testes / Sons
                    </span>
                    <span className="text-[10px] font-extrabold uppercase tracking-wide text-slate-500">
                      Oculto · Só ADM
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={isWorking}
                    onClick={() => {
                      setDeleteEntityTarget({
                        tipo: 'LOJA',
                        id: activeGearLoja.id,
                        nome: activeGearLoja.nome,
                        docLabel: activeGearLoja.documento
                          ? `CPF/CNPJ: ${activeGearLoja.documento}`
                          : activeGearLoja.email || 'Sem documento',
                      });
                      setDeleteEntityPwd('');
                      setDeleteEntityError(null);
                      setLojaGearId(null);
                    }}
                    className="w-full h-10 px-3.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-left text-xs font-extrabold text-red-700 flex items-center gap-2 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    Excluir loja (com senha do ADM)
                  </button>
                </div>
              )}

              {lojaGearMode === 'TESTES_SONS' && (
                <div className="space-y-3">
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF6A00]">
                      Área oculta · Testes / Sons (Somente ADM)
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Teste a campainha da loja{' '}
                      <strong className="text-slate-900">
                        {activeGearLoja.nome}
                      </strong>{' '}
                      (toca aqui e dispara o teste na loja selecionada) e o toque
                      de alerta do entregador. Estes botões não aparecem para a
                      loja nem para o entregador.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={async () => {
                      stopDriverAlert();
                      setAdmSoundTesting('LOJA');
                      try {
                        await playLojaRestaurantBellTest();
                        await apiFetch(`/api/lojas/${activeGearLoja.id}`, {
                          method: 'PATCH',
                          body: JSON.stringify({ bellTestAt: Date.now() }),
                        }).catch(() => {});
                        onNotify?.(
                          'ok',
                          `Campainha testada na loja ${activeGearLoja.nome}!`
                        );
                      } finally {
                        setAdmSoundTesting((cur) =>
                          cur === 'LOJA' ? null : cur
                        );
                      }
                    }}
                    className="w-full min-h-[44px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-all active:scale-[0.99]"
                  >
                    <BellRing className="w-4 h-4 shrink-0" />
                    {admSoundTesting === 'LOJA'
                      ? 'Tocando campainha da loja...'
                      : 'Testar Campainha da Loja'}
                  </button>

                  <button
                    type="button"
                    onClick={async () => {
                      if (admSoundTesting === 'ENTREGADOR') {
                        stopDriverAlert();
                        setAdmSoundTesting(null);
                        return;
                      }
                      stopLojaOrderBellAlert();
                      setAdmSoundTesting('ENTREGADOR');
                      try {
                        await playDriverAlertTest();
                        onNotify?.(
                          'ok',
                          'Toque de nova corrida do entregador testado!'
                        );
                      } finally {
                        setAdmSoundTesting((cur) =>
                          cur === 'ENTREGADOR' ? null : cur
                        );
                      }
                    }}
                    className="w-full min-h-[44px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-all active:scale-[0.99]"
                  >
                    <Motorbike className="w-4 h-4 shrink-0" />
                    {admSoundTesting === 'ENTREGADOR'
                      ? 'Parar Toque do Entregador'
                      : 'Testar Toque do Entregador'}
                  </button>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        stopLojaOrderBellAlert();
                        stopDriverAlert();
                        setAdmSoundTesting(null);
                      }}
                      className="flex-1 h-9 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                    >
                      Parar sons
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        stopLojaOrderBellAlert();
                        stopDriverAlert();
                        setAdmSoundTesting(null);
                        setLojaGearMode('MENU');
                      }}
                      className="flex-1 h-9 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                    >
                      Voltar
                    </button>
                  </div>
                </div>
              )}

              {lojaGearMode === 'TAXAS' && (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const ok = await runAdmCall(
                      () =>
                        apiFetch(`/api/lojas/${activeGearLoja.id}`, {
                          method: 'PATCH',
                          body: JSON.stringify({
                            cidade: lojaCidadeInput.trim(),
                            estado: lojaEstadoInput.trim().toUpperCase(),
                          }),
                        }),
                      'Localização da loja atualizada!'
                    );
                    if (ok) setLojaGearMode('MENU');
                  }}
                  className="space-y-3"
                >
                  <div className="rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-slate-700">
                        Taxa global ativa (% sobre subtotal)
                      </span>
                      <span className="text-sm font-extrabold font-mono-num text-[#FF6A00]">
                        {formatPctLabel(admPlatformRules.taxaLojaAppPct)}%
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-600">
                      Campo único de edição: <strong>Caixa → Ajuste Financeiro → % da loja para o app</strong>. Vale apenas para pedidos novos (não recalcula pagos nem pendentes já formados).
                    </p>
                    {isMainAdmin && (
                      <button
                        type="button"
                        onClick={() => {
                          setLojaGearId(null);
                          setActiveTab('Caixa');
                        }}
                        className="w-full h-8 rounded-lg bg-white border border-[#FFD6BA] hover:bg-[#FFF4EC] text-[11px] font-extrabold text-[#C24A00] cursor-pointer"
                      >
                        Ir para Caixa → Ajuste Financeiro
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Cidade
                      </label>
                      <input
                        type="text"
                        value={lojaCidadeInput}
                        onChange={(e) => setLojaCidadeInput(e.target.value)}
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Estado (UF)
                      </label>
                      <input
                        type="text"
                        maxLength={2}
                        value={lojaEstadoInput}
                        onChange={(e) =>
                          setLojaEstadoInput(e.target.value.toUpperCase())
                        }
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs uppercase"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setLojaGearMode('MENU')}
                      className="flex-1 h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-700"
                    >
                      Voltar
                    </button>
                    <button
                      type="submit"
                      disabled={isWorking}
                      className="flex-1 h-9 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold"
                    >
                      Salvar Cidade
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Driver Modal */}
      {addDriverOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[92dvh] flex flex-col apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <span className="text-sm font-extrabold">CADASTRAR ENTREGADOR</span>
              <button
                type="button"
                onClick={() => setAddDriverOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!newDriver.cidade.trim()) {
                  onNotify('err', 'Informe a cidade do entregador.');
                  return;
                }
                if (newDriver.senha.trim().length < 6) {
                  onNotify(
                    'err',
                    'Cadastre uma senha para o entregador com pelo menos 6 caracteres.'
                  );
                  return;
                }
                const selectedVehicleObj = DRIVER_VEHICLE_OPTIONS.find(
                  (v) => v.id === newDriver.tipoVeiculo
                );
                const res = await runAdmCall(
                  () =>
                    apiFetch('/api/entregadores', {
                      method: 'POST',
                      body: JSON.stringify({
                        ...newDriver,
                        cidade: newDriver.cidade.trim(),
                        cpf: maskCpf(newDriver.cpf),
                        estado: newDriver.estado.trim().toUpperCase(),
                        veiculo: selectedVehicleObj?.label || 'Moto',
                      }),
                    }),
                  'Entregador cadastrado pelo ADM (sem exigência de reconhecimento facial)!'
                );
                if (res) {
                  setAddDriverOpen(false);
                  setNewDriver({
                    nome: '',
                    telefone: '',
                    email: '',
                    cpf: '',
                    senha: '',
                    cnh: '',
                    crlv: '',
                    pix: '',
                    cidade: lockedCity || '',
                    estado: '',
                    endereco: '',
                    tipoVeiculo: 'MOTO',
                  });
                }
              }}
              className="p-5 space-y-3 overflow-y-auto"
            >
              <div className="rounded-xl bg-[#FFF6EE] border border-[#FFD6BA] px-3 py-2 text-[11px] font-semibold text-slate-700 leading-relaxed">
                Cadastro feito pelo ADM <strong className="text-[#FF6A00]">não exige reconhecimento facial</strong> no cadastro nem no login deste entregador. Campos opcionais deixados em branco ficam como <strong>Não informado</strong>.
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={newDriver.nome}
                    onChange={(e) =>
                      setNewDriver((f) => ({ ...f, nome: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    CPF *
                  </label>
                  <input
                    type="text"
                    required
                    value={newDriver.cpf}
                    onChange={(e) =>
                      setNewDriver((f) => ({
                        ...f,
                        cpf: maskCpf(e.target.value),
                      }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    required
                    value={newDriver.email}
                    onChange={(e) =>
                      setNewDriver((f) => ({ ...f, email: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Telefone / WhatsApp *
                  </label>
                  <input
                    type="text"
                    required
                    value={newDriver.telefone}
                    onChange={(e) =>
                      setNewDriver((f) => ({ ...f, telefone: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Senha de Acesso do Entregador * (mínimo 6 caracteres)
                  </label>
                  <PasswordInput
                    required
                    minLength={6}
                    value={newDriver.senha}
                    onChange={(e) =>
                      setNewDriver((f) => ({ ...f, senha: e.target.value }))
                    }
                    placeholder="Digite a senha para o entregador entrar no app"
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Cidade * {lockedCity ? `(Travada: ${lockedCity})` : ''}
                  </label>
                  <input
                    type="text"
                    required
                    readOnly={Boolean(lockedCity)}
                    list="btmfood-known-cities"
                    value={newDriver.cidade}
                    onChange={(e) => {
                      if (lockedCity) {
                        onNotify('err', `Você só tem permissão para ${lockedCity}`);
                        return;
                      }
                      setNewDriver((f) => ({ ...f, cidade: e.target.value }));
                    }}
                    placeholder="Ex: Iúna, Irupi..."
                    className={`w-full h-9 px-3 rounded-lg border border-slate-200 text-xs ${
                      lockedCity ? 'bg-slate-100 text-slate-700 cursor-not-allowed' : ''
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Estado (UF)
                  </label>
                  <input
                    type="text"
                    maxLength={2}
                    placeholder="Não informado"
                    value={newDriver.estado}
                    onChange={(e) =>
                      setNewDriver((f) => ({
                        ...f,
                        estado: e.target.value.toUpperCase(),
                      }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs uppercase"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Veículo *
                  </label>
                  <select
                    value={newDriver.tipoVeiculo}
                    onChange={(e) =>
                      setNewDriver((f) => ({
                        ...f,
                        tipoVeiculo: e.target.value as DriverVehicleType,
                      }))
                    }
                    className="w-full h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white"
                  >
                    {DRIVER_VEHICLE_OPTIONS.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.label} (até {v.defaultMaxKm} km)
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Chave PIX
                  </label>
                  <input
                    type="text"
                    placeholder="Não informado"
                    value={newDriver.pix}
                    onChange={(e) =>
                      setNewDriver((f) => ({ ...f, pix: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    CNH / RG
                  </label>
                  <input
                    type="text"
                    placeholder="Não informado"
                    value={newDriver.cnh}
                    onChange={(e) =>
                      setNewDriver((f) => ({ ...f, cnh: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    CRLV / Documento do Veículo
                  </label>
                  <input
                    type="text"
                    placeholder="Não informado"
                    value={newDriver.crlv}
                    onChange={(e) =>
                      setNewDriver((f) => ({ ...f, crlv: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <CepAddressInput
                    variant="slate"
                    compact
                    label="Endereço"
                    placeholder="Rua, número, bairro e cidade"
                    value={newDriver.endereco}
                    onChange={(nextVal) =>
                      setNewDriver((f) => ({ ...f, endereco: nextVal }))
                    }
                    onCepResolved={(r) =>
                      setNewDriver((f) => ({ ...f, cidade: r.cidade || f.cidade }))
                    }
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={isWorking}
                className="w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer"
              >
                Salvar Entregador
              </button>
            </form>
          </div>
        </div>
      )}


      {/* Finalize Order Modal (Destravar entregador) */}
      {finalizeOrderOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-lg w-full bg-white rounded-2xl border border-[#FFD6BA] overflow-hidden shadow-2xl max-h-[92dvh] flex flex-col apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <div>
                <h3 className="text-sm font-extrabold">FINALIZAR PEDIDO</h3>
                <p className="text-[11px] text-white/90">
                  Finalize manualmente caso o app do entregador trave para liberar novas corridas.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFinalizeOrderOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto space-y-2.5">
              {openDeliverableOrders.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">
                  Nenhum pedido em aberto no momento.
                </p>
              ) : (
                openDeliverableOrders.map((p) => {
                  const loja = data.lojas.find((l) => l.id === p.lojaId);
                  const driver = p.entregadorId
                    ? data.entregadores.find((e) => e.id === p.entregadorId)
                    : null;
                  return (
                    <div
                      key={p.id}
                      className="border border-orange-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div className="space-y-0.5">
                        <p className="font-extrabold text-slate-900">
                          Pedido #{p.id} · {loja?.nome || `Loja #${p.lojaId}`}
                        </p>
                        <p className="text-slate-600">
                          Entregador:{' '}
                          <strong>{driver?.nome || 'Ainda sem entregador'}</strong> ·
                          Cliente: {p.clienteNome}
                        </p>
                        <p className="text-[11px] text-[#FF6A00] font-bold">
                          {formatOrderStatusLabel(p.status, p)} · {formatBRL(p.valorTotal)}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={isWorking}
                        onClick={() =>
                          void runAdmCall(
                            () =>
                              apiFetch(`/api/pedidos/${p.id}/adm-finalizar`, {
                                method: 'POST',
                                body: JSON.stringify({ admNome }),
                              }),
                            `Pedido #${p.id} finalizado pelo ADM (${admNome}) e registrado no histórico!`
                          )
                        }
                        className="h-9 px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white font-extrabold"
                      >
                        Finalizar Agora
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Driver Gear Modal */}
      {activeGearDriver && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[92dvh] flex flex-col apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-bold text-white/85">
                  Engrenagem do Entregador
                </p>
                <h3 className="text-sm font-extrabold truncate">
                  {activeGearDriver.nome}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDriverGearId(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3 overflow-y-auto">
              {driverGearMode === 'MENU' && (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setDriverGearMode('EDITAR')}
                    className="w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800"
                  >
                    Editar dados do entregador
                  </button>

                  <button
                    type="button"
                    disabled={isWorking}
                    onClick={() =>
                      void handleGenerateTempPassword(
                        'ENTREGADOR',
                        activeGearDriver.id,
                        activeGearDriver.nome
                      )
                    }
                    className="w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2"
                  >
                    <KeyRound className="w-4 h-4 text-[#FF6A00]" />
                    Gerar senha provisória
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setNotifyTargetModal({
                        open: true,
                        portal: 'ENTREGADOR',
                        targetId: activeGearDriver.id,
                        targetName: activeGearDriver.nome,
                      });
                      setNotifyTitulo('');
                      setNotifyMsg('');
                    }}
                    className="w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2"
                  >
                    <Bell className="w-4 h-4 text-[#FF6A00]" />
                    Notificar no sininho dele
                  </button>

                  <button
                    type="button"
                    disabled={isWorking}
                    onClick={() => {
                      setDeleteEntityTarget({
                        tipo: 'ENTREGADOR',
                        id: activeGearDriver.id,
                        nome: activeGearDriver.nome,
                        docLabel: activeGearDriver.cpf
                          ? `CPF: ${activeGearDriver.cpf}`
                          : activeGearDriver.email || 'Sem CPF',
                      });
                      setDeleteEntityPwd('');
                      setDeleteEntityError(null);
                      setDriverGearId(null);
                    }}
                    className="w-full h-10 px-3.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-left text-xs font-extrabold text-red-700 flex items-center gap-2 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    Excluir entregador (com senha do ADM)
                  </button>
                </div>
              )}

              {driverGearMode === 'EDITAR' && (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!editDriverForm.cidade.trim()) {
                      onNotify('err', 'A cidade do entregador é obrigatória.');
                      return;
                    }
                    const ok = await runAdmCall(
                      () =>
                        apiFetch(`/api/entregadores/${activeGearDriver.id}`, {
                          method: 'PATCH',
                          body: JSON.stringify(editDriverForm),
                        }),
                      'Dados do entregador atualizados!'
                    );
                    if (ok) setDriverGearMode('MENU');
                  }}
                  className="space-y-2.5"
                >
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Nome
                    </label>
                    <input
                      type="text"
                      required
                      value={editDriverForm.nome}
                      onChange={(e) =>
                        setEditDriverForm((f) => ({ ...f, nome: e.target.value }))
                      }
                      className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Telefone
                      </label>
                      <input
                        type="text"
                        value={editDriverForm.telefone}
                        onChange={(e) =>
                          setEditDriverForm((f) => ({
                            ...f,
                            telefone: e.target.value,
                          }))
                        }
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        CPF
                      </label>
                      <input
                        type="text"
                        value={editDriverForm.cpf}
                        onChange={(e) =>
                          setEditDriverForm((f) => ({
                            ...f,
                            cpf: maskCpf(e.target.value),
                          }))
                        }
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Cidade * {lockedCity ? `(Travada: ${lockedCity})` : ''}
                      </label>
                      <input
                        type="text"
                        required
                        readOnly={Boolean(lockedCity)}
                        value={editDriverForm.cidade}
                        onChange={(e) => {
                          if (lockedCity) {
                            onNotify('err', `Você só tem permissão para ${lockedCity}`);
                            return;
                          }
                          setEditDriverForm((f) => ({
                            ...f,
                            cidade: e.target.value,
                          }));
                        }}
                        className={`w-full h-9 px-3 rounded-lg border border-slate-200 text-xs ${
                          lockedCity ? 'bg-slate-100 text-slate-700 cursor-not-allowed' : ''
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Estado (UF)
                      </label>
                      <input
                        type="text"
                        maxLength={2}
                        value={editDriverForm.estado}
                        onChange={(e) =>
                          setEditDriverForm((f) => ({
                            ...f,
                            estado: e.target.value.toUpperCase(),
                          }))
                        }
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs uppercase"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Veículo
                      </label>
                      <select
                        value={editDriverForm.tipoVeiculo}
                        onChange={(e) =>
                          setEditDriverForm((f) => ({
                            ...f,
                            tipoVeiculo: e.target.value as DriverVehicleType,
                          }))
                        }
                        className="w-full h-9 px-2 rounded-lg border border-slate-200 text-xs bg-white"
                      >
                        {DRIVER_VEHICLE_OPTIONS.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Status
                      </label>
                      <select
                        value={editDriverForm.status}
                        onChange={(e) =>
                          setEditDriverForm((f) => ({
                            ...f,
                            status: e.target.value as Entregador['status'],
                          }))
                        }
                        className="w-full h-9 px-2 rounded-lg border border-slate-200 text-xs bg-white"
                      >
                        <option value="ONLINE">ONLINE</option>
                        <option value="OFFLINE">OFFLINE</option>
                        <option value="RESERVA">RESERVA</option>
                        <option value="EM_ROTA">EM_ROTA</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Chave PIX
                    </label>
                    <input
                      type="text"
                      value={editDriverForm.pix}
                      onChange={(e) =>
                        setEditDriverForm((f) => ({ ...f, pix: e.target.value }))
                      }
                      className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                    />
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setDriverGearMode('MENU')}
                      className="flex-1 h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-700"
                    >
                      Voltar
                    </button>
                    <button
                      type="submit"
                      disabled={isWorking}
                      className="flex-1 h-9 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold"
                    >
                      Salvar Alterações
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Client Gear Modal */}
      {activeGearCliente && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[92dvh] flex flex-col apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-bold text-white/85">Opções do Cliente</p>
                <h3 className="text-sm font-extrabold truncate">
                  {activeGearCliente.nome}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setClientGearId(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-2.5 overflow-y-auto">
              {clientGearMode === 'MENU' ? (
                <>
                  <button
                    type="button"
                    onClick={() => setClientGearMode('PEDIDOS')}
                    className="w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4 text-[#FF6A00]" />
                    Ver pedidos dele
                  </button>

                  <button
                    type="button"
                    disabled={isWorking}
                    onClick={() =>
                      void runAdmCall(
                        () =>
                          apiFetch(`/api/clientes/${activeGearCliente.id}/bloquear`, {
                            method: 'PATCH',
                            body: JSON.stringify({
                              bloqueado: !activeGearCliente.bloqueado,
                            }),
                          }),
                        activeGearCliente.bloqueado
                          ? `Cliente ${activeGearCliente.nome} desbloqueado!`
                          : `Cliente ${activeGearCliente.nome} bloqueado!`
                      )
                    }
                    className={`w-full h-10 px-3.5 rounded-lg border text-left text-xs font-extrabold flex items-center gap-2 ${
                      activeGearCliente.bloqueado
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : 'border-red-200 bg-red-50 text-red-700'
                    }`}
                  >
                    <ShieldAlert className="w-4 h-4" />
                    {activeGearCliente.bloqueado
                      ? 'Desbloquear cliente'
                      : 'Bloquear cliente'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setNotifyTargetModal({
                        open: true,
                        portal: 'CLIENTE',
                        targetId: activeGearCliente.id,
                        targetName: activeGearCliente.nome,
                      });
                      setNotifyTitulo('');
                      setNotifyMsg('');
                    }}
                    className="w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2"
                  >
                    <Bell className="w-4 h-4 text-[#FF6A00]" />
                    Notificar no sininho dele
                  </button>
                </>
              ) : (
                <div className="space-y-3">
                  <div className="max-h-72 overflow-y-auto space-y-2">
                    {data.pedidos
                      .filter((p) => p.clienteId === activeGearCliente.id)
                      .map((p) => {
                        const loja = data.lojas.find((l) => l.id === p.lojaId);
                        return (
                          <div
                            key={p.id}
                            className="border border-slate-200 rounded-xl p-3 text-xs space-y-1"
                          >
                            <div className="flex justify-between font-bold">
                              <span>
                                #{p.id} · {loja?.nome || `Loja #${p.lojaId}`}
                              </span>
                              <span className="font-mono-num">
                                {formatBRL(p.valorTotal)}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500 flex justify-between">
                              <span>{formatOrderStatusLabel(p.status, p)}</span>
                              <span className="font-mono-num">
                                {formatDateTime(p.createdAt)}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    {data.pedidos.filter((p) => p.clienteId === activeGearCliente.id)
                      .length === 0 && (
                      <p className="text-xs text-slate-500 text-center py-4">
                        Este cliente ainda não possui pedidos.
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setClientGearMode('MENU')}
                    className="w-full h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-700"
                  >
                    Voltar
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Client Personal Coupon Modal */}
      {clientCouponTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[92dvh] flex flex-col apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <div>
                <p className="text-[11px] font-bold text-white/85">
                  Cupom Individual
                </p>
                <h3 className="text-sm font-extrabold">{clientCouponTarget.nome}</h3>
              </div>
              <button
                type="button"
                onClick={() => setClientCouponTarget(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const ok = await runAdmCall(
                  () =>
                    apiFetch('/api/cupons', {
                      method: 'POST',
                      body: JSON.stringify({
                        codigo: clientCouponForm.codigo.trim().toUpperCase(),
                        tipo: clientCouponForm.tipo,
                        valor:
                          clientCouponForm.tipo === 'FRETE_GRATIS'
                            ? 0
                            : Number(clientCouponForm.valor) || 0,
                        minSubtotal: Number(clientCouponForm.minSubtotal) || 0,
                        maxUsos: 1,
                        validadeAte: clientCouponForm.validadeAte || null,
                        lojaScope: 'ALL',
                        clienteId: clientCouponTarget.id,
                      }),
                    }),
                  `Cupom enviado para ${clientCouponTarget.nome}!`
                );
                if (ok) setClientCouponTarget(null);
              }}
              className="p-5 space-y-3"
            >
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Código do Cupom *
                </label>
                <input
                  type="text"
                  required
                  value={clientCouponForm.codigo}
                  onChange={(e) =>
                    setClientCouponForm((f) => ({
                      ...f,
                      codigo: e.target.value.toUpperCase(),
                    }))
                  }
                  className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num uppercase"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Tipo de Cupom
                  </label>
                  <select
                    value={clientCouponForm.tipo}
                    onChange={(e) =>
                      setClientCouponForm((f) => ({
                        ...f,
                        tipo: e.target.value as 'PERCENTUAL' | 'FRETE_GRATIS',
                      }))
                    }
                    className="w-full h-9 px-2 rounded-lg border border-slate-200 text-xs bg-white"
                  >
                    <option value="PERCENTUAL">Porcentagem %</option>
                    <option value="FRETE_GRATIS">Frete Grátis</option>
                  </select>
                </div>
                {clientCouponForm.tipo === 'PERCENTUAL' && (
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Desconto (%)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      required
                      value={clientCouponForm.valor}
                      onChange={(e) =>
                        setClientCouponForm((f) => ({ ...f, valor: e.target.value }))
                      }
                      className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Pedido Mínimo (R$)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={clientCouponForm.minSubtotal}
                    onChange={(e) =>
                      setClientCouponForm((f) => ({
                        ...f,
                        minSubtotal: e.target.value,
                      }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Validade até
                  </label>
                  <input
                    type="date"
                    value={clientCouponForm.validadeAte}
                    onChange={(e) =>
                      setClientCouponForm((f) => ({
                        ...f,
                        validadeAte: e.target.value,
                      }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={isWorking}
                className="w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold"
              >
                Enviar Cupom para {clientCouponTarget.nome}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Edit Collaborator Permissions Modal */}
      {editPermsColab && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[92dvh] flex flex-col apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <span className="text-sm font-extrabold">
                Permissões — {editPermsColab.nome}
              </span>
              <button
                type="button"
                onClick={() => setEditPermsColab(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {ADM_SIDEBAR_TABS.filter((tab) => tab !== 'Caixa' && tab !== 'Financeiro' && tab !== 'Ajustes').map((tab) => (
                  <label
                    key={tab}
                    className="flex items-center gap-2 px-2.5 py-2 rounded-lg border border-slate-200 text-xs font-bold cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={editPermsSelection.includes(tab)}
                      onChange={(e) => {
                        setEditPermsSelection((prev) =>
                          e.target.checked
                            ? [...prev, tab]
                            : prev.filter((item) => item !== tab)
                        );
                      }}
                      className="accent-[#FF6A00]"
                    />
                    {tab}
                  </label>
                ))}
              </div>
              <button
                type="button"
                disabled={isWorking || editPermsSelection.length === 0}
                onClick={async () => {
                  const ok = await runAdmCall(
                    () =>
                      apiFetch(`/api/colaboradores/${editPermsColab.id}`, {
                        method: 'PATCH',
                        body: JSON.stringify({ permissoes: editPermsSelection }),
                      }),
                    'Permissões atualizadas!'
                  );
                  if (ok) setEditPermsColab(null);
                }}
                className="w-full h-10 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold disabled:opacity-40"
              >
                Salvar Permissões
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Targeted Notification Modal (from Gear) */}
      {notifyTargetModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[92dvh] flex flex-col apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-white/85">
                  Enviar no Sininho ({notifyTargetModal.portal})
                </p>
                <h3 className="text-sm font-extrabold truncate">
                  {notifyTargetModal.targetName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setNotifyTargetModal(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const ok = await runAdmCall(
                  () =>
                    apiFetch('/api/notificacoes', {
                      method: 'POST',
                      body: JSON.stringify({
                        portal: notifyTargetModal.portal,
                        targetId: notifyTargetModal.targetId,
                        titulo: notifyTitulo.trim(),
                        mensagem: notifyMsg.trim(),
                      }),
                    }),
                  `Notificação enviada para ${notifyTargetModal.targetName}!`
                );
                if (ok) setNotifyTargetModal(null);
              }}
              className="p-5 space-y-3"
            >
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Título *
                </label>
                <input
                  type="text"
                  required
                  value={notifyTitulo}
                  onChange={(e) => setNotifyTitulo(e.target.value)}
                  placeholder="Ex: Aviso importante do BTMFood"
                  className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Mensagem *
                </label>
                <textarea
                  rows={3}
                  required
                  value={notifyMsg}
                  onChange={(e) => setNotifyMsg(e.target.value)}
                  placeholder="Escreva a mensagem..."
                  className="w-full p-2.5 rounded-lg border border-slate-200 text-xs resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={isWorking}
                className="w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold"
              >
                Enviar no Sininho
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ADM Password Prompt Modal (for sensitive gear / socio delete) */}
      {pwdModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-sm w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <span className="text-sm font-extrabold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-white" />
                Confirmação do ADM
              </span>
              <button
                type="button"
                onClick={() => setPwdModal(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setPwdModalError(null);
                setActionBusy(true);
                try {
                  await pwdModal.onConfirm(pwdModalInput);
                  setPwdModal(null);
                } catch (err: unknown) {
                  setPwdModalError(
                    err instanceof Error ? err.message : 'Senha ADM incorreta.'
                  );
                } finally {
                  setActionBusy(false);
                }
              }}
              className="p-5 space-y-3"
            >
              <div>
                <h4 className="text-sm font-extrabold text-slate-900">
                  {pwdModal.title}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">{pwdModal.subtitle}</p>
              </div>
              {admPasswordConfigured === false ? (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  Você ainda não criou a senha master do ADM. Abra a aba{' '}
                  <strong>Caixa</strong> primeiro para criar sua senha.
                </div>
              ) : (
                <>
                  <PasswordInput
                    required
                    autoFocus
                    value={pwdModalInput}
                    onChange={(e) => setPwdModalInput(e.target.value)}
                    placeholder="Digite a senha do ADM..."
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                  {pwdModalError && (
                    <p className="text-xs font-bold text-red-600">{pwdModalError}</p>
                  )}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setPwdModal(null)}
                      className="flex-1 h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-700"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={isWorking || !pwdModalInput}
                      className="flex-1 h-9 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold disabled:opacity-40"
                    >
                      {pwdModal.confirmLabel}
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Temp Password Generated Modal */}
      {tempPwdDialog && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-sm w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <span className="text-sm font-extrabold">Senha Provisória Gerada</span>
              <button
                type="button"
                onClick={() => setTempPwdDialog(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-center">
              <p className="text-xs text-slate-600">
                Repasse esta senha provisória para <strong>{tempPwdDialog.label}</strong>:
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 font-mono-num text-xl font-extrabold tracking-widest text-[#FF6A00]">
                {tempPwdDialog.password}
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Após entrar no painel, oriente a trocar a senha pelo menu <strong>Trocar senha</strong>.
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.clipboard) {
                      void navigator.clipboard.writeText(tempPwdDialog.password);
                      onNotify('ok', 'Senha copiada!');
                    }
                  }}
                  className="flex-1 h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-800 inline-flex items-center justify-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copiar
                </button>
                <button
                  type="button"
                  onClick={() => setTempPwdDialog(null)}
                  className="flex-1 h-9 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Tirar da Reserva Confirmation Modal */}
      {unreserveConfirmDriver && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-[#FFD6BA] overflow-hidden shadow-2xl apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <span className="text-sm font-extrabold">
                Confirmar Liberação da Reserva
              </span>
              <button
                type="button"
                onClick={() => setUnreserveConfirmDriver(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-2.5 bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3">
                <span
                  className={`w-3.5 h-3.5 rounded-full shrink-0 ${getCityDotClass(
                    unreserveConfirmDriver.cidade
                  )}`}
                />
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-slate-900 truncate">
                    {unreserveConfirmDriver.nome}
                  </p>
                  <p className="text-xs font-extrabold uppercase text-[#FF6A00]">
                    Cidade:{' '}
                    {unreserveConfirmDriver.cidade || 'CIDADE NÃO INFORMADA'}
                  </p>
                </div>
              </div>
              <p className="text-sm font-bold text-slate-800 leading-relaxed">
                Esse entregador é de{' '}
                <strong className="text-[#FF6A00] uppercase">
                  {unreserveConfirmDriver.cidade || 'CIDADE NÃO INFORMADA'}
                </strong>
                . Você quer tirar ele da reserva para atender{' '}
                <strong className="text-[#FF6A00] uppercase">
                  {unreserveConfirmDriver.cidade || 'ESSA CIDADE'}
                </strong>
                ?
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={isWorking}
                  onClick={() => setUnreserveConfirmDriver(null)}
                  className="h-10 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-extrabold"
                >
                  NÃO
                </button>
                <button
                  type="button"
                  disabled={isWorking}
                  onClick={async () => {
                    const target = unreserveConfirmDriver;
                    const ok = await runAdmCall(
                      () =>
                        apiFetch(`/api/entregadores/${target.id}/status`, {
                          method: 'PATCH',
                          body: JSON.stringify({ status: 'ONLINE' }),
                        }),
                      `${target.nome} tirado da reserva para atender ${
                        target.cidade || 'a cidade'
                      }!`
                    );
                    if (ok) setUnreserveConfirmDriver(null);
                  }}
                  className="h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold"
                >
                  SIM
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Sócio Modal (Cidade Travada & Permissões) */}
      {editingSocio && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-[#FFD6BA] overflow-hidden shadow-2xl max-h-[92dvh] flex flex-col apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-white/85">
                  Permissões e Cidade do Sócio
                </p>
                <h3 className="text-sm font-extrabold truncate">
                  {editingSocio.nome}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingSocio(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!editSocioForm.cidadeTravada.trim()) {
                  onNotify('err', 'Informe a cidade travada do sócio.');
                  return;
                }
                if (editSocioForm.permissoes.length === 0) {
                  onNotify('err', 'Marque pelo menos uma aba para o sócio.');
                  return;
                }
                const payload: Record<string, unknown> = {
                  cidadeTravada: editSocioForm.cidadeTravada.trim(),
                  permissoes: editSocioForm.permissoes,
                  participacaoPct: Number(editSocioForm.participacaoPct) || 0,
                  ativo: editSocioForm.ativo,
                };
                if (editSocioForm.password.trim()) {
                  const editSocioPwdErr = validateStrongPassword(
                    editSocioForm.password.trim(),
                    {
                      cpf: editingSocio.cpfCnpj,
                      telefone: editingSocio.telefone,
                    }
                  );
                  if (editSocioPwdErr) {
                    onNotify('err', editSocioPwdErr);
                    return;
                  }
                  payload.password = editSocioForm.password.trim();
                }
                const ok = await runAdmCall(
                  () =>
                    apiFetch(`/api/socios/${editingSocio.id}`, {
                      method: 'PATCH',
                      body: JSON.stringify(payload),
                    }),
                  `Permissões de ${editingSocio.nome} atualizadas!`
                );
                if (ok) setEditingSocio(null);
              }}
              className="p-5 space-y-3 overflow-y-auto"
            >
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Cidade travada * (só verá esta cidade)
                </label>
                <input
                  type="text"
                  required
                  list="btmfood-known-cities"
                  value={editSocioForm.cidadeTravada}
                  onChange={(e) =>
                    setEditSocioForm((f) => ({
                      ...f,
                      cidadeTravada: e.target.value,
                    }))
                  }
                  className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Participação (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    required
                    value={editSocioForm.participacaoPct}
                    onChange={(e) =>
                      setEditSocioForm((f) => ({
                        ...f,
                        participacaoPct: e.target.value,
                      }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Nova senha (opcional · mín. 8 caracteres)
                  </label>
                  <PasswordInput
                    value={editSocioForm.password}
                    onChange={(e) =>
                      setEditSocioForm((f) => ({ ...f, password: e.target.value }))
                    }
                    placeholder="Deixe vazio para manter"
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editSocioForm.ativo}
                  onChange={(e) =>
                    setEditSocioForm((f) => ({ ...f, ativo: e.target.checked }))
                  }
                  className="accent-[#FF6A00]"
                />
                Sócio com acesso ativo (desmarque para tirar permissão)
              </label>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1.5">
                  Abas liberadas *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {SOCIO_PERMISSION_TABS.map((tab) => (
                    <label
                      key={tab}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-lg border border-slate-200 text-xs font-bold cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={editSocioForm.permissoes.includes(tab)}
                        onChange={(e) => {
                          setEditSocioForm((f) => ({
                            ...f,
                            permissoes: e.target.checked
                              ? [...f.permissoes, tab]
                              : f.permissoes.filter((item) => item !== tab),
                          }));
                        }}
                        className="accent-[#FF6A00]"
                      />
                      {tab}
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setEditingSocio(null)}
                  className="flex-1 h-10 rounded-lg border border-slate-200 text-xs font-bold text-slate-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isWorking}
                  className="flex-1 h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-40"
                >
                  Salvar Sócio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================== MODAL: EXCLUSÃO INDIVIDUAL 1 POR VEZ (CONFIRMAÇÃO + SENHA ADM) ======================== */}
      {deleteEntityTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-red-200 overflow-hidden apk-modal-card">
            <div className="px-4 sm:px-5 py-3.5 sm:py-4 bg-red-600 text-white flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold">
                    {deleteEntityTarget.tipo === 'CLIENTE'
                      ? 'Excluir Cliente (1 por vez)'
                      : deleteEntityTarget.tipo === 'LOJA'
                      ? 'Excluir Loja (1 por vez)'
                      : 'Excluir Entregador (1 por vez)'}
                  </h3>
                  <p className="text-[11px] text-white/90 truncate">
                    {deleteEntityTarget.nome} · {deleteEntityTarget.docLabel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={deleteEntityBusy}
                onClick={() => {
                  setDeleteEntityTarget(null);
                  setDeleteEntityPwd('');
                  setDeleteEntityError(null);
                }}
                className="p-1.5 rounded-lg hover:bg-white/15 shrink-0 disabled:opacity-40 cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setDeleteEntityError(null);
                if (!deleteEntityPwd.trim()) {
                  setDeleteEntityError('Digite a senha do ADM para confirmar a exclusão.');
                  return;
                }
                setDeleteEntityBusy(true);
                try {
                  const endpoint =
                    deleteEntityTarget.tipo === 'CLIENTE'
                      ? `/api/clientes/${deleteEntityTarget.id}`
                      : deleteEntityTarget.tipo === 'LOJA'
                      ? `/api/lojas/${deleteEntityTarget.id}`
                      : `/api/entregadores/${deleteEntityTarget.id}`;

                  await apiFetch(endpoint, {
                    method: 'DELETE',
                    headers: {
                      'X-Adm-Password': deleteEntityPwd,
                      'X-Confirm-Delete': 'true',
                    },
                    body: JSON.stringify({
                      admPassword: deleteEntityPwd,
                      confirmDelete: true,
                    }),
                  });
                  const removedName = deleteEntityTarget.nome;
                  const removedTipo = deleteEntityTarget.tipo;
                  setDeleteEntityTarget(null);
                  setDeleteEntityPwd('');
                  setDeleteEntityError(null);
                  setAtendimentosResetTick((t) => t + 1);
                  writePersistentBootstrapCache(null);
                  await onRefresh();
                  onNotify(
                    'ok',
                    removedTipo === 'CLIENTE'
                      ? `Cliente ${removedName} excluído com segurança. Os demais dados do sistema foram mantidos intactos.`
                      : removedTipo === 'LOJA'
                      ? `Loja ${removedName} excluída com segurança. Os demais cadastros e dados foram mantidos intactos.`
                      : `Entregador ${removedName} excluído com segurança. Os demais cadastros e dados foram mantidos intactos.`
                  );
                } catch (err: unknown) {
                  setDeleteEntityError(
                    err instanceof Error ? err.message : 'Senha incorreta.'
                  );
                } finally {
                  setDeleteEntityBusy(false);
                }
              }}
              className="p-5 space-y-4 apk-modal-scroll"
            >
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 space-y-1.5">
                <p className="text-sm font-extrabold text-red-900 leading-snug">
                  {deleteEntityTarget.tipo === 'CLIENTE'
                    ? 'Tem certeza que deseja excluir este cliente? Apenas este cadastro será removido e o CPF ficará livre para novo cadastro.'
                    : deleteEntityTarget.tipo === 'LOJA'
                    ? 'Tem certeza que deseja excluir esta loja? Apenas este cadastro será removido — todos os demais usuários e dados financeiros continuam preservados.'
                    : 'Tem certeza que deseja excluir este entregador? Apenas este cadastro será removido — todos os demais usuários e dados financeiros continuam preservados.'}
                </p>
                <p className="text-xs text-red-700 font-semibold">
                  Cadastro: <strong>{deleteEntityTarget.nome}</strong> ·{' '}
                  <span className="font-mono-num">{deleteEntityTarget.docLabel}</span>
                </p>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  Digite a senha do ADM para confirmar a exclusão *
                </label>
                <PasswordInput
                  required
                  autoFocus
                  placeholder="Senha do ADM"
                  value={deleteEntityPwd}
                  onChange={(e) => {
                    setDeleteEntityPwd(e.target.value);
                    if (deleteEntityError) setDeleteEntityError(null);
                  }}
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-red-500"
                />
              </div>

              {deleteEntityError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                  {deleteEntityError}
                </div>
              )}

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={deleteEntityBusy}
                  onClick={() => {
                    setDeleteEntityTarget(null);
                    setDeleteEntityPwd('');
                    setDeleteEntityError(null);
                  }}
                  className="flex-1 h-11 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={deleteEntityBusy || !deleteEntityPwd.trim()}
                  className="flex-1 h-11 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {deleteEntityBusy ? 'Excluindo...' : 'Confirmar Exclusão'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Senha do Administrador para abrir a aba Ajustes */}
      {ajustesPwdModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl border border-[#FFD6BA] overflow-hidden apk-modal-card">
            <div className="px-4 sm:px-5 py-3.5 bg-[#FF6A00] text-white flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <Lock className="w-4 h-4 shrink-0" />
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold">Acessar Ajustes</h3>
                  <p className="text-[11px] text-white/90 truncate">
                    Confirme a senha de login do administrador
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={ajustesPwdBusy}
                onClick={() => {
                  setAjustesPwdModalOpen(false);
                  setAjustesPwdInput('');
                  setAjustesPwdError(null);
                }}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-40"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleUnlockAjustesSubmit}
              className="p-4 sm:p-5 space-y-4 apk-modal-scroll"
            >
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  Senha do administrador *
                </label>
                <PasswordInput
                  required
                  autoFocus
                  placeholder="Digite sua senha de login do ADM"
                  value={ajustesPwdInput}
                  onChange={(e) => {
                    setAjustesPwdInput(e.target.value);
                    if (ajustesPwdError) setAjustesPwdError(null);
                  }}
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#FF6A00]"
                />
              </div>

              {ajustesPwdError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                  {ajustesPwdError}
                </div>
              )}

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={ajustesPwdBusy}
                  onClick={() => {
                    setAjustesPwdModalOpen(false);
                    setAjustesPwdInput('');
                    setAjustesPwdError(null);
                  }}
                  className="flex-1 h-11 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={ajustesPwdBusy || !ajustesPwdInput.trim()}
                  className="flex-1 h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors disabled:opacity-40 cursor-pointer"
                >
                  {ajustesPwdBusy ? 'Verificando...' : 'Entrar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
