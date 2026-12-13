import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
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
  Images,
  KeyRound,
  Landmark,
  LayoutDashboard,
  Lock,
  Mail,
  MapPin,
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
  Store,
  Tag,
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
import { AdmSignatureReviewsPanel } from './SignatureReviewGate.tsx';
import { CepAddressInput } from './CepAddressFields.tsx';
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
} from '../lib/geo-validation.ts';
import {
  ADM_SIDEBAR_TABS,
  AdmSidebarTab,
  BootstrapData,
  Cliente,
  Colaborador,
  DEFAULT_TRANSITO_MENSAGENS,
  DRIVER_VEHICLE_OPTIONS,
  DriverVehicleType,
  Entregador,
  GiftCardBtm,
  Loja,
  MercadoPagoConfigSummary,
  MercadoPagoMode,
  MercadoPagoTestPixResult,
  Pedido,
  SOCIO_PERMISSION_TABS,
  STORE_CATEGORY_PRESETS,
  Socio,
  SocioCidadeRegra,
  formatBRL,
  formatDateTime,
  formatOrderStatusLabel,
  generateRandomBtmPixKey,
  getPlatformPixConfig,
  getVehicleMaxKm,
  isEmailLikePixKey,
  isSameDay,
  maskCpf,
  maskCpfOrCnpj,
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
import { AdmPeakChart, AdmPeakPoint } from './adm/AdmPeakChart.tsx';
import { AdmSpecialCouponsTab } from './adm/AdmSpecialCouponsTab.tsx';
import { AdmCarouselAdsTab } from './adm/AdmCarouselAdsTab.tsx';
import { BirthDateAgeFields, PasswordInput } from './PortalChrome.tsx';
import { AdmEditableTermsSection } from './AdmEditableTermsSection.tsx';
import { AdmLiveMap } from './AdmLiveMap.tsx';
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
  onRefresh: () => Promise<void>;
  onNotify: (type: 'ok' | 'err', text: string) => void;
}

const TAB_ICON_MAP: Record<AdmSidebarTab, React.ReactNode> = {
  'Meu Painel': <LayoutDashboard className="w-4 h-4 shrink-0" />,
  Loja: <Store className="w-4 h-4 shrink-0" />,
  Entregador: <Motorbike className="w-4 h-4 shrink-0" />,
  Cliente: <Users className="w-4 h-4 shrink-0" />,
  Pedidos: <ClipboardList className="w-4 h-4 shrink-0" />,
  'Cupom e Avisos': <Tag className="w-4 h-4 shrink-0" />,
  'Cupom Especial': <Sparkles className="w-4 h-4 shrink-0" />,
  'Carrossel Publicidade': <Images className="w-4 h-4 shrink-0" />,
  'Cartões Presente BTM': <Gift className="w-4 h-4 shrink-0" />,
  Sócios: <Briefcase className="w-4 h-4 shrink-0" />,
  Colaboradores: <UserCheck className="w-4 h-4 shrink-0" />,
  Financeiro: <Landmark className="w-4 h-4 shrink-0" />,
  Registros: <FileText className="w-4 h-4 shrink-0" />,
  Configurações: <Settings className="w-4 h-4 shrink-0" />,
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

function buildDailySeries(
  days: number,
  getItemsForDayKey: (dayKey: string) => number
): AdmPeakPoint[] {
  const result: AdmPeakPoint[] = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;
    const label = `${String(d.getDate()).padStart(2, '0')}/${String(
      d.getMonth() + 1
    ).padStart(2, '0')}`;
    result.push({ label, value: getItemsForDayKey(key) });
  }
  return result;
}

function toLocalDayKey(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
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
    if (isSocio) {
      const perms = new Set(customSession?.permissoes ?? []);
      const filtered = SOCIO_PERMISSION_TABS.filter((tab) => perms.has(tab));
      return filtered.length > 0 ? filtered : ['Meu Painel'];
    }
    const perms = new Set(customSession?.permissoes ?? []);
    const filtered = ADM_SIDEBAR_TABS.filter(
      (tab) => tab !== 'Configurações' && perms.has(tab)
    );
    return filtered.length > 0 ? filtered : ['Meu Painel'];
  }, [customSession, isMainAdmin, isSocio]);

  const [activeTab, setActiveTab] = useState<AdmSidebarTab>(
    () => allowedTabs[0] ?? 'Meu Painel'
  );
  const [sidebarOpen, setSidebarOpen] = useState(
    () => (typeof window !== 'undefined' ? window.innerWidth >= 1024 : false)
  );
  const sidebarRef = useRef<HTMLElement | null>(null);
  const [actionBusy, setActionBusy] = useState(false);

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
      setActiveTab(allowedTabs.includes('Meu Painel') ? 'Meu Painel' : allowedTabs[0]);
      setProfileModalOpen(false);
      setAddLojaOpen(false);
      setLojaGearId(null);
      setAddDriverOpen(false);
      setRemoveDriverOpen(false);
      setFinalizeOrderOpen(false);
      setDriverGearId(null);
      setUnreserveConfirmDriver(null);
      setEditingSocio(null);
      setClientGearId(null);
      setClientCouponTarget(null);
      setDeleteClientTarget(null);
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
  const [financeUnlockPassword, setFinanceUnlockPassword] = useState('');
  const [newAdmMasterPassword, setNewAdmMasterPassword] = useState('');
  const [confirmAdmMasterPassword, setConfirmAdmMasterPassword] = useState('');
  const [changeAdmCurrentPwd, setChangeAdmCurrentPwd] = useState('');
  const [changeAdmNewPwd, setChangeAdmNewPwd] = useState('');

  // Limpeza geral de usuários e CPFs (mantendo apenas o ADM)
  const [purgeUsersModalOpen, setPurgeUsersModalOpen] = useState(false);
  const [purgeUsersConfirmText, setPurgeUsersConfirmText] = useState('');
  const [purgeUsersBusy, setPurgeUsersBusy] = useState(false);
  const [purgeUsersError, setPurgeUsersError] = useState<string | null>(null);
  const [purgeUsersResult, setPurgeUsersResult] = useState<{
    totalRemoved: number;
    breakdown: Record<string, number>;
  } | null>(null);
  const [admPasswordValue, setAdmPasswordValue] = useState<string | null>(null);
  const [admPasswordEmail, setAdmPasswordEmail] = useState('beto.maced@gmail.com');
  const [admPasswordLoading, setAdmPasswordLoading] = useState(false);
  const [showAdmPassword, setShowAdmPassword] = useState(false);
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
        currentPassword: string | null;
        admEmail: string;
      }>('/api/adm/password-config');
      setAdmPasswordConfigured(Boolean(res.configured));
      setAdmPasswordValue(res.currentPassword ?? null);
      if (res.admEmail) setAdmPasswordEmail(res.admEmail);
    } catch {
      // ignore
    } finally {
      setAdmPasswordLoading(false);
    }
  }, [apiFetch, isMainAdmin]);

  // Mercado Pago (Modo Teste / Modo Real + Public Keys + Access Tokens criptografados no servidor)
  const [mpConfig, setMpConfig] = useState<MercadoPagoConfigSummary | null>(null);
  const [mpLoading, setMpLoading] = useState(false);
  const [mpSaving, setMpSaving] = useState(false);
  const [mpTestTokenInput, setMpTestTokenInput] = useState('');
  const [mpProdTokenInput, setMpProdTokenInput] = useState('');
  const [mpTestPublicKeyInput, setMpTestPublicKeyInput] = useState('');
  const [mpProdPublicKeyInput, setMpProdPublicKeyInput] = useState('');
  const [showMpTestToken, setShowMpTestToken] = useState(false);
  const [showMpProdToken, setShowMpProdToken] = useState(false);
  const [mpTestPixValor, setMpTestPixValor] = useState('1.00');
  const [mpTestPixBusy, setMpTestPixBusy] = useState(false);
  const [mpTestPixError, setMpTestPixError] = useState<string | null>(null);
  const [mpTestPixResult, setMpTestPixResult] = useState<MercadoPagoTestPixResult | null>(null);

  const mpTestInputError = useMemo(
    () => validateMercadoPagoTokenInput('TESTE', mpTestTokenInput),
    [mpTestTokenInput]
  );
  const mpProdInputError = useMemo(
    () => validateMercadoPagoTokenInput('REAL', mpProdTokenInput),
    [mpProdTokenInput]
  );
  const mpTestPubKeyInputError = useMemo(
    () => validateMercadoPagoPublicKeyInput('TESTE', mpTestPublicKeyInput),
    [mpTestPublicKeyInput]
  );
  const mpProdPubKeyInputError = useMemo(
    () => validateMercadoPagoPublicKeyInput('REAL', mpProdPublicKeyInput),
    [mpProdPublicKeyInput]
  );
  const mpDuplicateInputError = useMemo(() => {
    const t = mpTestTokenInput.trim();
    const p = mpProdTokenInput.trim();
    if (t && p && t === p) {
      return 'Não é permitido salvar o mesmo Access Token nos campos de TESTE e PRODUÇÃO.';
    }
    const pt = mpTestPublicKeyInput.trim();
    const pp = mpProdPublicKeyInput.trim();
    if (pt && pp && pt === pp) {
      return 'Não é permitido salvar a mesma Public Key nos campos de TESTE e PRODUÇÃO.';
    }
    return null;
  }, [mpTestTokenInput, mpProdTokenInput, mpTestPublicKeyInput, mpProdPublicKeyInput]);

  const loadMercadoPagoConfig = useCallback(async () => {
    if (!isMainAdmin) return;
    setMpLoading(true);
    try {
      const res = await apiFetch<MercadoPagoConfigSummary>('/api/adm/mercadopago/config');
      setMpConfig(res);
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

      setMpSaving(true);
      try {
        const res = await apiFetch<MercadoPagoConfigSummary>('/api/adm/mercadopago/config', {
          method: 'POST',
          body: JSON.stringify({
            mode: opts?.mode ?? mpConfig?.mode ?? 'TESTE',
            testToken: isModeOrClearOnly ? undefined : mpTestTokenInput.trim() || undefined,
            prodToken: isModeOrClearOnly ? undefined : mpProdTokenInput.trim() || undefined,
            clearTestToken: opts?.clearTestToken,
            clearProdToken: opts?.clearProdToken,
            testPublicKey: isModeOrClearOnly ? undefined : mpTestPublicKeyInput.trim() || undefined,
            prodPublicKey: isModeOrClearOnly ? undefined : mpProdPublicKeyInput.trim() || undefined,
            clearTestPublicKey: opts?.clearTestPublicKey,
            clearProdPublicKey: opts?.clearProdPublicKey,
          }),
        });
        setMpConfig(res);
        if (!isModeOrClearOnly) {
          if (mpTestTokenInput.trim()) setMpTestTokenInput('');
          if (mpProdTokenInput.trim()) setMpProdTokenInput('');
          if (mpTestPublicKeyInput.trim()) setMpTestPublicKeyInput('');
          if (mpProdPublicKeyInput.trim()) setMpProdPublicKeyInput('');
        }
        if (opts?.clearTestToken) {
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
                opts.mode === 'TESTE' ? 'MODO TESTE (usando só credenciais TEST-)' : 'MODO REAL (usando só credenciais APP_USR-)'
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
      apiFetch,
      isMainAdmin,
      mpConfig?.mode,
      mpDuplicateInputError,
      mpProdInputError,
      mpProdPubKeyInputError,
      mpProdPublicKeyInput,
      mpProdTokenInput,
      mpTestInputError,
      mpTestPubKeyInputError,
      mpTestPublicKeyInput,
      mpTestTokenInput,
      onNotify,
      onRefresh,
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

  useEffect(() => {
    void refreshAdmPasswordStatus();
  }, [refreshAdmPasswordStatus]);

  useEffect(() => {
    if (isMainAdmin && activeTab === 'Configurações' && configTabUnlocked) {
      void loadAdmPasswordConfig();
      void loadMercadoPagoConfig();
    }
  }, [isMainAdmin, activeTab, configTabUnlocked, loadAdmPasswordConfig, loadMercadoPagoConfig]);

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

  // Delete Client confirmation + ADM password gate
  const [deleteClientTarget, setDeleteClientTarget] = useState<Cliente | null>(null);
  const [deleteClientPwd, setDeleteClientPwd] = useState('');
  const [deleteClientError, setDeleteClientError] = useState<string | null>(null);
  const [deleteClientBusy, setDeleteClientBusy] = useState(false);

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
  const [ordersChartRange, setOrdersChartRange] = useState<'DIA' | 'SEMANA' | 'MES'>('DIA');
  const [emailVerifyTab, setEmailVerifyTab] = useState<'PENDENTES' | 'CONFIRMADOS'>(
    'PENDENTES'
  );

  const lojasNewSeries = useMemo(
    () =>
      buildDailySeries(14, (day) =>
        data.lojas.filter((l) => toLocalDayKey(l.createdAt) === day).length
      ),
    [data.lojas]
  );

  const driversNewSeries = useMemo(
    () =>
      buildDailySeries(14, (day) =>
        data.entregadores.filter((e) => toLocalDayKey(e.createdAt) === day).length
      ),
    [data.entregadores]
  );

  const ordersSeries = useMemo<AdmPeakPoint[]>(() => {
    if (ordersChartRange === 'DIA') {
      return buildDailySeries(14, (day) =>
        data.pedidos.filter((p) => toLocalDayKey(p.createdAt) === day).length
      );
    }
    if (ordersChartRange === 'SEMANA') {
      const weeks: AdmPeakPoint[] = [];
      const now = new Date();
      for (let w = 7; w >= 0; w -= 1) {
        const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() - w * 7);
        const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 6);
        const startMs = start.getTime();
        const endMs = end.getTime() + 86400000 - 1;
        const count = data.pedidos.filter((p) => {
          const t = new Date(p.createdAt).getTime();
          return t >= startMs && t <= endMs;
        }).length;
        const lbl = `${String(start.getDate()).padStart(2, '0')}/${String(
          start.getMonth() + 1
        ).padStart(2, '0')}`;
        weeks.push({ label: lbl, value: count });
      }
      return weeks;
    }
    // MES - last 6 months
    const months: AdmPeakPoint[] = [];
    const now = new Date();
    const monthNames = [
      'Jan',
      'Fev',
      'Mar',
      'Abr',
      'Mai',
      'Jun',
      'Jul',
      'Ago',
      'Set',
      'Out',
      'Nov',
      'Dez',
    ];
    for (let m = 5; m >= 0; m -= 1) {
      const ref = new Date(now.getFullYear(), now.getMonth() - m, 1);
      const count = data.pedidos.filter((p) => {
        const pd = new Date(p.createdAt);
        return pd.getFullYear() === ref.getFullYear() && pd.getMonth() === ref.getMonth();
      }).length;
      months.push({
        label: `${monthNames[ref.getMonth()]}/${String(ref.getFullYear()).slice(2)}`,
        value: count,
      });
    }
    return months;
  }, [data.pedidos, ordersChartRange]);

  const profitSeries = useMemo(
    () =>
      buildDailySeries(14, (day) => {
        const dayOrders = data.pedidos.filter(
          (p) => toLocalDayKey(p.createdAt) === day && p.status !== 'CANCELADO'
        );
        const cents = dayOrders.reduce(
          (acc, p) => acc + toCents(p.valorApp) - toCents(p.devolucaoValorAjuste),
          0
        );
        return Math.max(0, cents / 100);
      }),
    [data.pedidos]
  );

  const ordersTodayCount = useMemo(
    () => data.pedidos.filter((p) => isSameDay(p.createdAt)).length,
    [data.pedidos]
  );

  const totalProfitReais = useMemo(() => {
    const cents = data.pedidos
      .filter((p) => p.status !== 'CANCELADO')
      .reduce((acc, p) => acc + toCents(p.valorApp) - toCents(p.devolucaoValorAjuste), 0);
    return cents / 100;
  }, [data.pedidos]);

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
  const pendingOutroLojas = useMemo(
    () => data.lojas.filter((l) => l.categoria === 'Outro' && l.aprovadoAdm === false),
    [data.lojas]
  );

  // ========================
  // TAB 2: LOJA STATE
  // ========================
  const [lojaFilterNome, setLojaFilterNome] = useState('');
  const [lojaFilterCidade, setLojaFilterCidade] = useState('');
  const [lojaFilterEstado, setLojaFilterEstado] = useState('');
  const [lojaFilterDoc, setLojaFilterDoc] = useState('');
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
    comissaoPct: '5',
    usaEntregadorProprio: false,
    planoMensalista: false,
  });
  const [lojaGearId, setLojaGearId] = useState<number | null>(null);
  const [lojaGearMode, setLojaGearMode] = useState<
    'MENU' | 'TAXAS' | 'FINANCEIRO' | 'TESTES_SONS'
  >('MENU');
  const [admSoundTesting, setAdmSoundTesting] = useState<
    null | 'LOJA' | 'ENTREGADOR'
  >(null);
  const [lojaFinanceUnlockedPwd, setLojaFinanceUnlockedPwd] = useState<string | null>(
    null
  );
  const [lojaTaxInput, setLojaTaxInput] = useState('5');
  const [lojaCidadeInput, setLojaCidadeInput] = useState('');
  const [lojaEstadoInput, setLojaEstadoInput] = useState('');
  const [lojaSettleAmount, setLojaSettleAmount] = useState('');

  const filteredLojas = useMemo(() => {
    const nNome = normText(lojaFilterNome);
    const nCid = normText(lojaFilterCidade);
    const nEst = normText(lojaFilterEstado);
    const nDoc = onlyDigits(lojaFilterDoc);
    const rawDoc = normText(lojaFilterDoc);

    return data.lojas.filter((l) => {
      if (nNome && !normText(l.nome).includes(nNome)) return false;
      if (
        nCid &&
        !normText(l.cidade).includes(nCid) &&
        !normText(l.endereco).includes(nCid)
      ) {
        return false;
      }
      if (
        nEst &&
        !normText(l.estado).includes(nEst) &&
        !normText(l.endereco).includes(nEst)
      ) {
        return false;
      }
      if (nDoc || rawDoc) {
        const lDigits = onlyDigits(l.documento);
        const matchDigits = nDoc && lDigits.includes(nDoc);
        const matchRaw = normText(l.documento).includes(rawDoc);
        if (!matchDigits && !matchRaw) return false;
      }
      return true;
    });
  }, [data.lojas, lojaFilterNome, lojaFilterCidade, lojaFilterEstado, lojaFilterDoc]);

  const activeGearLoja = useMemo(
    () => data.lojas.find((l) => l.id === lojaGearId) ?? null,
    [data.lojas, lojaGearId]
  );

  // ========================
  // TAB 3: ENTREGADOR STATE
  // ========================
  const [driverFilterNome, setDriverFilterNome] = useState('');
  const [driverFilterCpf, setDriverFilterCpf] = useState('');
  const [driverFilterCidade, setDriverFilterCidade] = useState(() => lockedCity || '');
  const [driverCitySuggestionsOpen, setDriverCitySuggestionsOpen] = useState(false);
  const [unreserveConfirmDriver, setUnreserveConfirmDriver] = useState<Entregador | null>(
    null
  );
  const [addDriverOpen, setAddDriverOpen] = useState(false);
  const [removeDriverOpen, setRemoveDriverOpen] = useState(false);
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
    'MENU' | 'EDITAR' | 'FINANCEIRO' | 'SALDO'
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

  const [admLiveMapEnabled, setAdmLiveMapEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem('btmfood_adm_live_map_enabled') === 'true';
    } catch {
      return false;
    }
  });

  const handleToggleAdmLiveMap = (enabled: boolean) => {
    setAdmLiveMapEnabled(enabled);
    try {
      window.localStorage.setItem(
        'btmfood_adm_live_map_enabled',
        enabled ? 'true' : 'false'
      );
    } catch {
      // Ignora erro de armazenamento local
    }
  };

  const renderAdmLiveMapSection = () => (
    <div className="space-y-3">
      <label className="bg-white border border-[#FFD6BA] rounded-xl px-4 py-3 flex items-center justify-between gap-3 cursor-pointer select-none shadow-xs hover:bg-[#FFFBF8] transition-colors">
        <div className="flex items-center gap-3 min-w-0">
          <input
            type="checkbox"
            checked={admLiveMapEnabled}
            onChange={(e) => handleToggleAdmLiveMap(e.target.checked)}
            className="w-4 h-4 accent-[#FF6A00] rounded cursor-pointer shrink-0"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#FF6A00] shrink-0" />
              <span className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                Ativar mapa ao vivo (Entregadores e Lojas)
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {admLiveMapEnabled
                ? 'Mapa ativado · Desmarque a caixinha para deixar o ADM mais leve.'
                : 'Mapa desativado para deixar o painel leve · Marque a caixinha quando quiser visualizar.'}
            </p>
          </div>
        </div>
        <span
          className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wide shrink-0 ${
            admLiveMapEnabled
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          {admLiveMapEnabled ? 'Ativo' : 'Desativado'}
        </span>
      </label>

      {admLiveMapEnabled && (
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
          onRefresh={onRefresh}
          onSyncStoreLocations={() =>
            apiFetch<{
              syncedCount: number;
              unresolvedIds: number[];
              updatedLojaIds: number[];
            }>('/api/adm/sync-lojas-geo', { method: 'POST' }).catch(() => null)
          }
        />
      )}
    </div>
  );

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

  const driverCityOptions = useMemo(() => {
    if (lockedCity) return [lockedCity];
    const seen = new Map<string, string>();
    const addCity = (raw: string | null | undefined) => {
      const c = String(raw ?? '').trim();
      if (!c) return;
      const n = normText(c);
      if (n && !seen.has(n)) {
        seen.set(n, c);
      }
    };
    data.entregadores.forEach((e) => addCity(e.cidade));
    data.lojas.forEach((l) => addCity(l.cidade));
    return Array.from(seen.values()).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }, [data.entregadores, data.lojas, lockedCity]);

  const matchingDriverCities = useMemo(() => {
    if (lockedCity) return [];
    const q = normText(driverFilterCidade);
    if (!q) return [];
    const startsWith: string[] = [];
    const includes: string[] = [];
    for (const city of driverCityOptions) {
      const n = normText(city);
      if (n === q) continue;
      if (n.startsWith(q)) startsWith.push(city);
      else if (n.includes(q)) includes.push(city);
    }
    return [...startsWith, ...includes].slice(0, 6);
  }, [driverCityOptions, driverFilterCidade, lockedCity]);

  const filteredDrivers = useMemo(() => {
    const nNome = normText(driverFilterNome);
    const nCpf = onlyDigits(driverFilterCpf);
    const nCid = normText(driverFilterCidade);

    return data.entregadores.filter((e) => {
      if (lockedCity) {
        const matchesCity =
          isCityAllowedForSocio(lockedCity, e.cidade) ||
          isCityAllowedForSocio(lockedCity, e.endereco);
        if (!matchesCity) return false;
      }
      if (nNome && !normText(e.nome).includes(nNome)) return false;
      if (nCpf && !onlyDigits(e.cpf).includes(nCpf)) return false;
      if (
        nCid &&
        !normText(e.cidade).includes(nCid) &&
        !normText(e.endereco).includes(nCid)
      ) {
        return false;
      }
      return true;
    });
  }, [
    data.entregadores,
    driverFilterNome,
    driverFilterCpf,
    driverFilterCidade,
    lockedCity,
  ]);

  const activeGearDriver = useMemo(
    () => data.entregadores.find((e) => e.id === driverGearId) ?? null,
    [data.entregadores, driverGearId]
  );

  const openDeliverableOrders = useMemo(
    () =>
      data.pedidos.filter((p) =>
        [
          'AGUARDANDO_CONFIRMACAO',
          'NOVO',
          'ACEITO',
          'PRONTO',
          'AGUARDANDO_ENTREGADOR',
          'EM_ENTREGA',
        ].includes(
          p.status
        )
      ),
    [data.pedidos]
  );

  // ========================
  // TAB 4: CLIENTE STATE
  // ========================
  const [clientSearch, setClientSearch] = useState('');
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

  const filteredClientes = useMemo(() => {
    const q = normText(clientSearch);
    const qDigits = onlyDigits(clientSearch);
    if (!q && !qDigits) return data.clientes;
    return data.clientes.filter((c) => {
      if (q && normText(c.nome).includes(q)) return true;
      if (qDigits && onlyDigits(c.cpf).includes(qDigits)) return true;
      return false;
    });
  }, [data.clientes, clientSearch]);

  const activeGearCliente = useMemo(
    () => data.clientes.find((c) => c.id === clientGearId) ?? null,
    [data.clientes, clientGearId]
  );

  // ========================
  // TAB 5: PEDIDOS STATE
  // ========================
  const [orderFilterLojaId, setOrderFilterLojaId] = useState<string>('ALL');
  const [orderFilterCidade, setOrderFilterCidade] = useState('');
  const [orderFilterStatus, setOrderFilterStatus] = useState<
    'TODOS' | 'PREPARANDO' | 'A_CAMINHO' | 'ENTREGUE'
  >('TODOS');

  const filteredOrders = useMemo(() => {
    const nCid = normText(orderFilterCidade);
    return data.pedidos.filter((p) => {
      const loja = data.lojas.find((l) => l.id === p.lojaId);
      if (orderFilterLojaId !== 'ALL' && p.lojaId !== Number(orderFilterLojaId)) {
        return false;
      }
      if (nCid) {
        const cityStr = normText(getPedidoCidade(p, loja));
        const addrStr = normText(p.enderecoEntrega);
        if (!cityStr.includes(nCid) && !addrStr.includes(nCid)) return false;
      }
      if (orderFilterStatus === 'PREPARANDO') {
        return [
          'AGUARDANDO_CONFIRMACAO',
          'NOVO',
          'ACEITO',
          'PRONTO',
          'AGUARDANDO_ENTREGADOR',
        ].includes(p.status);
      }
      if (orderFilterStatus === 'A_CAMINHO') {
        return p.status === 'EM_ENTREGA';
      }
      if (orderFilterStatus === 'ENTREGUE') {
        return p.status === 'ENTREGUE';
      }
      return true;
    });
  }, [data.pedidos, data.lojas, orderFilterLojaId, orderFilterCidade, orderFilterStatus]);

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
    'Loja',
    'Entregador',
    'Cliente',
    'Pedidos',
    'Financeiro',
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
    setLojaFilterCidade(lockedCity);
    setDriverFilterCidade(lockedCity);
    setOrderFilterCidade(lockedCity);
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
      const validOrders = data.pedidos.filter((p) => p.status !== 'CANCELADO');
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
  const [colabPerms, setColabPerms] = useState<AdmSidebarTab[]>(['Meu Painel', 'Pedidos']);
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
    setTaxaLojaPctInput(
      String(admPlatformRules.taxaLojaAppPct).replace('.', ',')
    );
  }, [admPlatformRules.taxaEntregadorAppPct, admPlatformRules.taxaLojaAppPct]);

  const parsedTaxaEntregadorPreview = useMemo(() => {
    const n = Number(taxaEntregadorPctInput.replace(',', '.').trim());
    return Number.isFinite(n) && n >= 0 && n <= 100
      ? Math.round(n * 100) / 100
      : admPlatformRules.taxaEntregadorAppPct;
  }, [taxaEntregadorPctInput, admPlatformRules.taxaEntregadorAppPct]);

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

    for (const p of data.pedidos) {
      if (p.status === 'CANCELADO' || p.status === 'DEVOLVIDO' || p.status === 'NAO_DEVOLVIDO') {
        prejuizosCents += toCents(p.devolucaoValorAjuste) + toCents(p.taxaDevolucaoKm);
        continue;
      }
      const vApp = toCents(p.valorApp);
      const tLoja = toCents(p.taxaLoja);
      const tEntApp = Math.max(0, vApp - tLoja);
      const vLoja = toCents(p.valorLoja);
      const tEntrega = toCents(p.taxaEntrega);
      const vEntregador = toCents(p.valorEntregador);
      const subtotalPedidoCents = Math.max(0, vLoja + tLoja);

      taxaLojaCents += tLoja;
      taxaEntregaAppCents += tEntApp;
      totalPedidosValorCents += subtotalPedidoCents;
      totalRepasseLojasCents += vLoja;
      totalEntregasValorCents += tEntrega;
      totalRepasseEntregadoresCents += vEntregador;
      saidaMoedasCuponsCents += toCents(p.creditoUsado) + toCents(p.descontoCupom);
      const ajuste = toCents(p.devolucaoValorAjuste);
      if (ajuste > 0) prejuizosCents += ajuste;
    }

    const totalEntradasCents = taxaLojaCents + taxaEntregaAppCents;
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
  }, [data.pedidos]);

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
    entityType: 'LOJA' | 'ENTREGADOR' | 'COLABORADOR',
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

  const activeDrivers = useMemo(() => {
    const rank = (status: string) =>
      status === 'EM_ROTA' ? 0 : status === 'ONLINE' ? 1 : 2;
    return filteredDrivers
      .filter((e) => e.status !== 'RESERVA')
      .slice()
      .sort((a, b) => {
        const ra = rank(getEffectiveDriverStatus(a, presenceNowMs));
        const rb = rank(getEffectiveDriverStatus(b, presenceNowMs));
        if (ra !== rb) return ra - rb;
        return a.nome.localeCompare(b.nome, 'pt-BR');
      });
  }, [filteredDrivers, presenceNowMs]);

  const activeDriverStats = useMemo(() => {
    let online = 0;
    let inRoute = 0;
    let offline = 0;
    for (const ent of activeDrivers) {
      const effective = getEffectiveDriverStatus(ent, presenceNowMs);
      if (effective === 'ONLINE') online += 1;
      else if (effective === 'EM_ROTA') inRoute += 1;
      else offline += 1;
    }
    return { online, inRoute, offline };
  }, [activeDrivers, presenceNowMs]);

  const overviewOnlineDriversCount = useMemo(
    () =>
      data.entregadores.filter((e) => {
        const effective = getEffectiveDriverStatus(e, presenceNowMs);
        return effective === 'ONLINE' || effective === 'EM_ROTA';
      }).length,
    [data.entregadores, presenceNowMs]
  );

  const reserveDrivers = useMemo(
    () => filteredDrivers.filter((e) => e.status === 'RESERVA'),
    [filteredDrivers]
  );

  const renderDriverRow = (ent: Entregador) => {
    const effectiveStatus = getEffectiveDriverStatus(ent, presenceNowMs);
    const isReserve = effectiveStatus === 'RESERVA';
    const gpsFresh = Boolean(
      ent.gpsAtivo && isDriverHeartbeatFresh(ent.gpsUpdatedAt, presenceNowMs)
    );
    const gpsElapsed = formatGpsElapsed(ent.gpsUpdatedAt, presenceNowMs);

    return (
      <div
        key={ent.id}
        className="p-3.5 sm:px-4 flex flex-wrap items-center justify-between gap-3 hover:bg-[#FFF8F3] transition-colors"
      >
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-extrabold text-slate-900">{ent.nome}</span>
            <span className="text-xs text-slate-500">
              · {ent.veiculo || ent.tipoVeiculo || 'Moto'}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-md border ${
                effectiveStatus === 'ONLINE'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : effectiveStatus === 'EM_ROTA'
                  ? 'bg-orange-50 text-[#FF6A00] border-orange-200'
                  : effectiveStatus === 'RESERVA'
                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                  : 'bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  effectiveStatus === 'ONLINE'
                    ? 'bg-emerald-500'
                    : effectiveStatus === 'EM_ROTA'
                    ? 'bg-[#FF6A00]'
                    : effectiveStatus === 'RESERVA'
                    ? 'bg-amber-500'
                    : 'bg-slate-400'
                }`}
              />
              {effectiveStatus === 'EM_ROTA' ? 'EM ROTA' : effectiveStatus}
            </span>
            {effectiveStatus === 'ONLINE' && gpsElapsed && (
              <span className="text-[11px] font-semibold text-emerald-700">
                GPS ao vivo · {gpsElapsed}
              </span>
            )}
            {effectiveStatus === 'EM_ROTA' && gpsElapsed && (
              <span
                className={`text-[11px] font-semibold ${
                  gpsFresh ? 'text-[#FF6A00]' : 'text-amber-700'
                }`}
              >
                {gpsFresh ? `GPS ao vivo · ${gpsElapsed}` : `Sem sinal GPS · ${gpsElapsed}`}
              </span>
            )}
            {effectiveStatus === 'OFFLINE' && gpsElapsed && (
              <span className="text-[11px] text-slate-400">
                Último GPS {gpsElapsed}
              </span>
            )}
            {!ent.emailVerificado && (
              <span className="text-[11px] font-bold text-amber-700">
                • E-mail pendente
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 py-0.5">
            <span
              className={`w-3 h-3 rounded-full shrink-0 ${getCityDotClass(ent.cidade)}`}
              title={ent.cidade || 'Outra cidade'}
            />
            <span className="text-sm font-extrabold uppercase tracking-wide text-slate-900">
              {ent.cidade
                ? `${ent.cidade}${ent.estado ? `/${ent.estado}` : ''}`
                : 'CIDADE NÃO INFORMADA'}
            </span>
          </div>
          <div className="text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-0.5 font-mono-num tabular-nums">
            <span>CPF: {ent.cpf}</span>
            <span>Tel: {ent.telefone}</span>
            <span>Receber: {formatBRL(ent.saldoReceber)}</span>
            <span>Deve: {formatBRL(ent.saldoDevedor ?? '0')}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            type="button"
            disabled={isWorking || isReserve}
            onClick={() =>
              void runAdmCall(
                () =>
                  apiFetch(`/api/entregadores/${ent.id}/status`, {
                    method: 'PATCH',
                    body: JSON.stringify({ status: 'RESERVA' }),
                  }),
                `${ent.nome} colocado na reserva (não receberá pedidos).`
              )
            }
            className="h-9 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold whitespace-nowrap disabled:opacity-40 transition-colors"
          >
            Colocar na Reserva
          </button>

          <button
            type="button"
            disabled={isWorking || !isReserve}
            onClick={() => setUnreserveConfirmDriver(ent)}
            className="h-9 px-3 rounded-lg bg-[#EA580C] hover:bg-[#D44D06] text-white text-xs font-extrabold whitespace-nowrap disabled:opacity-40 transition-colors"
          >
            Tirar da Reserva
          </button>

          <button
            type="button"
            disabled={isWorking}
            onClick={() =>
              openAdmPwdPrompt({
                title: `Excluir Entregador — ${ent.nome}`,
                subtitle:
                  'Digite a senha do ADM para confirmar a exclusão deste entregador real. Um backup automático será salvo antes da exclusão.',
                confirmLabel: 'Confirmar Exclusão',
                onConfirm: async (admPassword) => {
                  await apiFetch(`/api/entregadores/${ent.id}`, {
                    method: 'DELETE',
                    headers: {
                      'X-Adm-Password': admPassword,
                      'X-Confirm-Delete': 'true',
                    },
                    body: JSON.stringify({
                      confirmDelete: true,
                      admPassword,
                    }),
                  });
                  writePersistentBootstrapCache(null);
                  await onRefresh();
                  onNotify('ok', `Entregador ${ent.nome} removido definitivamente.`);
                },
              })
            }
            className="h-9 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold whitespace-nowrap disabled:opacity-40 transition-colors"
          >
            Remover
          </button>

          <button
            type="button"
            aria-label={`Configurações de ${ent.nome}`}
            onClick={() => {
              setDriverGearId(ent.id);
              setDriverGearMode('MENU');
              setDriverFinanceUnlockedPwd(null);
              setDriverSettleAmount('');
              setEditDriverForm({
                nome: ent.nome,
                telefone: ent.telefone,
                cpf: ent.cpf,
                cidade: ent.cidade || '',
                estado: ent.estado || '',
                tipoVeiculo: (ent.tipoVeiculo as DriverVehicleType) || 'MOTO',
                cnh: ent.cnh || '',
                crlv: ent.crlv || '',
                pix: ent.pix || '',
                status: ent.status,
              });
            }}
            className="w-9 h-9 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white flex items-center justify-center transition-colors shrink-0"
            title="Engrenagem do Entregador"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-[calc(100vh-3rem)] bg-[#FFF8F3] text-slate-800 flex items-stretch">
      {/* Unified Left Orange Sidebar with Menu ADM toggle + Tabs */}
      <aside
        ref={sidebarRef}
        className={`shrink-0 bg-[#FF6A00] text-white border-r border-[#E55F00] flex flex-col sticky top-12 h-[calc(100vh-3rem)] transition-all duration-200 z-30 ${
          sidebarOpen ? 'w-52 sm:w-56 shadow-lg' : 'w-14'
        }`}
      >
        <div className="p-2 border-b border-white/20">
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-expanded={sidebarOpen}
            aria-label={sidebarOpen ? 'Fechar Menu ADM' : 'Abrir Menu ADM'}
            title={sidebarOpen ? 'Fechar Menu ADM' : 'Abrir Menu ADM'}
            className="w-full h-10 px-2 rounded-lg bg-[#D95300] hover:bg-[#C24A00] text-white border border-white/30 text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Menu className="w-4 h-4 shrink-0" />
            {sidebarOpen && <span>Menu ADM</span>}
          </button>
        </div>

        {sidebarOpen && (
          <>
            <div className="px-3.5 py-2.5 border-b border-white/20">
              <p className="text-xs font-extrabold text-white truncate">{admNome}</p>
              <p className="text-[10px] font-medium text-white/90 truncate">
                {isSocio
                  ? `Sócio · ${lockedCity || 'Cidade travada'}`
                  : customSession && !customSession.isAdmin
                  ? 'Colaborador'
                  : 'Administrador'}
              </p>
            </div>

            <nav
              className="flex-1 overflow-y-auto flex flex-col gap-1 p-2.5"
              aria-label="Menu Administrativo"
            >
              {allowedTabs.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-bold text-left transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#C24A00] text-white ring-1 ring-white/80 shadow-xs'
                        : 'text-white/95 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    {TAB_ICON_MAP[tab]}
                    <span className="truncate">{tab}</span>
                  </button>
                );
              })}
            </nav>
          </>
        )}
      </aside>

      {/* Main Content Area */}
      <section className="flex-1 min-w-0 p-4 sm:p-6 max-w-7xl mx-auto w-full space-y-5">
        {isSocio && lockedCity && (
          <div className="bg-[#FFF4EC] border border-[#FF6A00]/40 rounded-xl px-4 py-2.5 flex items-center gap-2.5 text-xs text-slate-900 shadow-xs">
            <Lock className="w-4 h-4 text-[#FF6A00] shrink-0" />
            <span>
              <strong>
                Acesso de Sócio travado na cidade: {lockedCity.toUpperCase()}
              </strong>{' '}
              — Você só tem permissão para visualizar e movimentar dados desta cidade.
            </span>
          </div>
        )}
        {/* ======================== TAB 1: MEU PAINEL ======================== */}
        {activeTab === 'Meu Painel' && (
          <div className="space-y-5">
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">Meu Painel</h1>
              <p className="text-xs text-slate-600">
                Visão geral de crescimento, pedidos e confirmações de cadastro.
              </p>
            </div>

            {pendingOutroLojas.length > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-amber-900 text-xs font-extrabold">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    Lojas com categoria &ldquo;Outro&rdquo; aguardando aprovação ({pendingOutroLojas.length})
                  </span>
                </div>
                <div className="space-y-2">
                  {pendingOutroLojas.map((l) => (
                    <div
                      key={l.id}
                      className="bg-white border border-amber-200 rounded-lg px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <strong className="text-slate-900">{l.nome}</strong> —{' '}
                        <span className="text-slate-600">
                          {l.categoriaOutro || 'Outro'} ({l.cidade || l.endereco})
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={isWorking}
                          onClick={() =>
                            void runAdmCall(
                              () =>
                                apiFetch(`/api/lojas/${l.id}/aprovar-outro`, {
                                  method: 'POST',
                                  body: JSON.stringify({ approved: true }),
                                }),
                              `Loja ${l.nome} aprovada!`
                            )
                          }
                          className="h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white font-bold"
                        >
                          Aprovar
                        </button>
                        <button
                          type="button"
                          disabled={isWorking}
                          onClick={() =>
                            void runAdmCall(
                              () =>
                                apiFetch(`/api/lojas/${l.id}/aprovar-outro`, {
                                  method: 'POST',
                                  body: JSON.stringify({ approved: false }),
                                }),
                              `Loja ${l.nome} mantida pausada.`
                            )
                          }
                          className="h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold"
                        >
                          Recusar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4 Peak Line Charts (iFood Orange) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AdmPeakChart
                title="Lojas novas"
                subtitle="últimos 14 dias"
                totalLabel={String(data.lojas.length)}
                data={lojasNewSeries}
                variant="orange"
              />

              <AdmPeakChart
                title="Entregadores novos"
                subtitle="últimos 14 dias"
                totalLabel={String(data.entregadores.length)}
                data={driversNewSeries}
                variant="orange"
              />

              <AdmPeakChart
                title="Pedidos"
                subtitle={
                  ordersChartRange === 'DIA'
                    ? 'por dia'
                    : ordersChartRange === 'SEMANA'
                    ? 'por semana'
                    : 'por mês'
                }
                totalLabel={String(data.pedidos.length)}
                data={ordersSeries}
                variant="orange"
                headerRight={
                  <div className="inline-flex rounded-lg border border-white/30 bg-[#D95300] p-0.5 text-[11px] font-bold">
                    {(
                      [
                        { id: 'DIA', label: 'Dia' },
                        { id: 'SEMANA', label: 'Semana' },
                        { id: 'MES', label: 'Mês' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setOrdersChartRange(opt.id)}
                        className={`px-2 py-1 rounded-md transition-colors ${
                          ordersChartRange === opt.id
                            ? 'bg-[#B34300] text-white ring-1 ring-white/75'
                            : 'text-white/90 hover:bg-white/10'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                }
              />

              <AdmPeakChart
                title="Lucro do Beto"
                subtitle="últimos 14 dias"
                totalLabel={formatBRL(totalProfitReais)}
                data={profitSeries}
                valueFormatter={(v) => formatBRL(v)}
                variant="orange"
              />
            </div>

            {/* 4 Big Orange KPI Boxes Below */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-[#FF6A00] to-[#EA580C] border border-[#E55F00] text-white rounded-xl p-5 shadow-xs">
                <div className="flex items-center justify-between text-white/90">
                  <span className="text-xs font-bold">Total de Lojas</span>
                  <Store className="w-4 h-4 text-white" />
                </div>
                <p className="text-3xl font-extrabold font-mono-num tabular-nums text-white mt-2">
                  {data.lojas.length}
                </p>
                <p className="text-[11px] text-white/85 mt-1">
                  {data.lojas.filter((l) => l.ativa).length} ativas no app
                </p>
              </div>

              <div className="bg-gradient-to-br from-[#FF6A00] to-[#EA580C] border border-[#E55F00] text-white rounded-xl p-5 shadow-xs">
                <div className="flex items-center justify-between text-white/90">
                  <span className="text-xs font-bold">Total de Entregadores</span>
                  <Motorbike className="w-4 h-4 text-white" />
                </div>
                <p className="text-3xl font-extrabold font-mono-num tabular-nums text-white mt-2">
                  {data.entregadores.length}
                </p>
                <p className="text-[11px] text-white/85 mt-1">
                  {overviewOnlineDriversCount} online agora
                </p>
              </div>

              <div className="bg-gradient-to-br from-[#FF6A00] to-[#EA580C] border border-[#E55F00] text-white rounded-xl p-5 shadow-xs">
                <div className="flex items-center justify-between text-white/90">
                  <span className="text-xs font-bold">Total de Clientes</span>
                  <Users className="w-4 h-4 text-white" />
                </div>
                <p className="text-3xl font-extrabold font-mono-num tabular-nums text-white mt-2">
                  {data.clientes.length}
                </p>
                <p className="text-[11px] text-white/85 mt-1">
                  {data.clientes.filter((c) => !c.bloqueado).length} ativos
                </p>
              </div>

              <div className="bg-gradient-to-br from-[#FF6A00] to-[#EA580C] border border-[#E55F00] text-white rounded-xl p-5 shadow-xs">
                <div className="flex items-center justify-between text-white/90">
                  <span className="text-xs font-bold">Total de Pedidos Hoje</span>
                  <ClipboardList className="w-4 h-4 text-white" />
                </div>
                <p className="text-3xl font-extrabold font-mono-num tabular-nums text-white mt-2">
                  {ordersTodayCount}
                </p>
                <p className="text-[11px] text-white/85 mt-1">
                  {data.pedidos.length} pedidos acumulados
                </p>
              </div>
            </div>

            {/* Mapa Real ao Vivo — Lojas Cadastradas e Entregadores ONLINE (com caixinha para ativar/desativar) */}
            {renderAdmLiveMapSection()}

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

        {/* ========================= TAB 2: LOJA ========================= */}
        {activeTab === 'Loja' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-lg font-extrabold text-slate-900">Lojas</h1>
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-300 text-emerald-800 text-[11px] font-extrabold"
                    title="Ambiente de produção protegido — apenas lojas reais cadastradas manualmente."
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    Dados Reais - Produção
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Cadastre, filtre e gerencie taxas, senhas e financeiro das lojas reais.
                </p>
              </div>
              <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto max-w-full">
                <button
                  type="button"
                  disabled={exportingBackup}
                  onClick={() => void handleExportLojasBackup()}
                  className="h-7 px-2.5 rounded-md bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-[10px] sm:text-[11px] font-extrabold inline-flex items-center gap-1 shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  {exportingBackup ? 'Exportando...' : 'Exportar Backup'}
                </button>
                <button
                  type="button"
                  onClick={() => setAddLojaOpen(true)}
                  className="h-7 px-2.5 rounded-md bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[10px] sm:text-[11px] font-extrabold inline-flex items-center gap-1 shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 shrink-0" />
                  Cadastrar Loja
                </button>
              </div>
            </div>

            {/* Análise de Assinatura e Documentos das Lojas */}
            <AdmSignatureReviewsPanel
              portalFilter="LOJA"
              apiFetch={apiFetch}
              onRefreshBootstrap={onRefresh}
              onNotify={onNotify}
            />

            {/* Filters: Cidade, Estado, Nome, CPF ou CNPJ */}
            <div className="bg-white border border-slate-200 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Nome da loja
                </label>
                <input
                  type="text"
                  value={lojaFilterNome}
                  onChange={(e) => setLojaFilterNome(e.target.value)}
                  placeholder="Buscar por nome..."
                  className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Cidade {lockedCity ? `(Travada: ${lockedCity})` : ''}
                </label>
                <input
                  type="text"
                  readOnly={Boolean(lockedCity)}
                  value={lojaFilterCidade}
                  onChange={(e) => {
                    if (lockedCity) {
                      onNotify('err', `Você só tem permissão para ${lockedCity}`);
                      return;
                    }
                    setLojaFilterCidade(e.target.value);
                  }}
                  onFocus={() => {
                    if (lockedCity) {
                      onNotify('err', `Você só tem permissão para ${lockedCity}`);
                    }
                  }}
                  placeholder="Filtrar por cidade..."
                  className={`w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00] ${
                    lockedCity ? 'bg-slate-100 text-slate-700 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Estado (UF)
                </label>
                <input
                  type="text"
                  value={lojaFilterEstado}
                  onChange={(e) => setLojaFilterEstado(e.target.value)}
                  placeholder="Ex: ES, MG..."
                  className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  CPF ou CNPJ
                </label>
                <input
                  type="text"
                  value={lojaFilterDoc}
                  onChange={(e) => setLojaFilterDoc(e.target.value)}
                  placeholder="Digite CPF ou CNPJ..."
                  className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
                />
              </div>
            </div>

            {/* Stores List */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs divide-y divide-slate-100">
              {filteredLojas.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500">
                  Nenhuma loja encontrada com os filtros atuais.
                </div>
              ) : (
                filteredLojas.map((l) => (
                  <div
                    key={l.id}
                    className="p-3.5 sm:px-4 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50"
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-extrabold text-slate-900">
                          {l.nome}
                        </span>
                        <span className="text-xs text-slate-500">
                          · {l.categoria === 'Outro' && l.categoriaOutro ? l.categoriaOutro : l.categoria}
                        </span>
                        <span
                          className={`text-[11px] font-bold ${
                            l.ativa ? 'text-emerald-700' : 'text-red-600'
                          }`}
                        >
                          {l.ativa ? '• Ativa' : '• Pausada'}
                        </span>
                        {!l.emailVerificado && (
                          <span className="text-[11px] font-bold text-amber-700">
                            • E-mail pendente
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-0.5 font-mono-num">
                        <span>Doc: {l.documento || '-'}</span>
                        <span>
                          {l.cidade || inferCityFromText(l.endereco) || '-'}
                          {l.estado ? `/${l.estado}` : ''}
                        </span>
                        <span>Taxa: {Number(l.comissaoPct || 5)}%</span>
                        <span>Receber: {formatBRL(l.saldoReceber)}</span>
                        <span>Deve: {formatBRL(l.saldoDevedor ?? '0')}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={isWorking}
                        onClick={() =>
                          void runAdmCall(
                            () =>
                              apiFetch(`/api/lojas/${l.id}`, {
                                method: 'PATCH',
                                body: JSON.stringify({ ativa: !l.ativa }),
                              }),
                            l.ativa ? 'Loja pausada.' : 'Loja ativada.'
                          )
                        }
                        className="h-9 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold transition-colors"
                      >
                        {l.ativa ? 'Pausar' : 'Ativar'}
                      </button>

                      <button
                        type="button"
                        aria-label={`Configurações de ${l.nome}`}
                        onClick={() => {
                          setLojaGearId(l.id);
                          setLojaGearMode('MENU');
                          setLojaFinanceUnlockedPwd(null);
                          setLojaTaxInput(String(Number(l.comissaoPct || 5)));
                          setLojaCidadeInput(l.cidade || '');
                          setLojaEstadoInput(l.estado || '');
                          setLojaSettleAmount('');
                        }}
                        className="w-9 h-9 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white flex items-center justify-center transition-colors"
                        title="Engrenagem da Loja"
                      >
                        <Settings className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ====================== TAB 3: ENTREGADOR ====================== */}
        {activeTab === 'Entregador' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div>
                <h1 className="text-lg font-extrabold text-slate-900">Entregadores</h1>
                <p className="text-xs text-slate-600">
                  Gerencie entregadores ativos, fila de reserva, repasses e destrave pedidos em rota.
                </p>
              </div>
              <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto max-w-full">
                <button
                  type="button"
                  onClick={() => setAddDriverOpen(true)}
                  className="h-7 px-2.5 rounded-md bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[10px] sm:text-[11px] font-extrabold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 shrink-0" />
                  Cadastrar Entregador
                </button>
                <button
                  type="button"
                  onClick={() => setRemoveDriverOpen(true)}
                  className="h-7 px-2.5 rounded-md bg-red-600 hover:bg-red-700 text-white text-[10px] sm:text-[11px] font-extrabold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5 shrink-0" />
                  Remover
                </button>
                <button
                  type="button"
                  onClick={() => setFinalizeOrderOpen(true)}
                  className="h-7 px-2.5 rounded-md bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[10px] sm:text-[11px] font-extrabold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                  Finalizar ({openDeliverableOrders.length})
                </button>
              </div>
            </div>

            <AdmSignatureReviewsPanel
              portalFilter="ENTREGADOR"
              apiFetch={apiFetch}
              onRefreshBootstrap={onRefresh}
              onNotify={onNotify}
            />

            {renderAdmLiveMapSection()}

            {/* Filters: Nome, CPF, Cidade (pesquisa com autocompletar) */}
            <div className="bg-white border border-[#FFD6BA] rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Nome do entregador
                </label>
                <input
                  type="text"
                  value={driverFilterNome}
                  onChange={(e) => setDriverFilterNome(e.target.value)}
                  placeholder="Filtrar por nome..."
                  className="w-full h-9 px-3 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  CPF
                </label>
                <input
                  type="text"
                  value={driverFilterCpf}
                  onChange={(e) => setDriverFilterCpf(e.target.value)}
                  placeholder="Filtrar por CPF..."
                  className="w-full h-9 px-3 rounded-lg border border-orange-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
                />
              </div>
              <div className="relative">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Cidade {lockedCity ? `(Travada: ${lockedCity})` : ''}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    readOnly={Boolean(lockedCity)}
                    value={driverFilterCidade}
                    onChange={(e) => {
                      if (lockedCity) {
                        onNotify('err', `Você só tem permissão para ${lockedCity}`);
                        return;
                      }
                      setDriverFilterCidade(e.target.value);
                      setDriverCitySuggestionsOpen(true);
                    }}
                    onFocus={() => {
                      if (lockedCity) {
                        onNotify('err', `Você só tem permissão para ${lockedCity}`);
                        return;
                      }
                      setDriverCitySuggestionsOpen(true);
                    }}
                    onBlur={() => {
                      window.setTimeout(() => setDriverCitySuggestionsOpen(false), 150);
                    }}
                    onKeyDown={(e) => {
                      if (
                        (e.key === 'Tab' || e.key === 'Enter') &&
                        matchingDriverCities.length > 0 &&
                        driverFilterCidade.trim().length > 0
                      ) {
                        e.preventDefault();
                        setDriverFilterCidade(matchingDriverCities[0]);
                        setDriverCitySuggestionsOpen(false);
                      }
                    }}
                    placeholder="Digite a cidade para pesquisar..."
                    autoComplete="off"
                    className={`w-full h-9 pl-3 pr-8 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00] ${
                      lockedCity ? 'bg-slate-100 text-slate-700 cursor-not-allowed' : ''
                    }`}
                  />
                  {!lockedCity && driverFilterCidade && (
                    <button
                      type="button"
                      aria-label="Limpar cidade"
                      onClick={() => {
                        setDriverFilterCidade('');
                        setDriverCitySuggestionsOpen(false);
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                {driverCitySuggestionsOpen && matchingDriverCities.length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-white border border-[#FFD6BA] rounded-xl shadow-lg overflow-hidden divide-y divide-orange-100">
                    {matchingDriverCities.map((city) => {
                      const count = data.entregadores.filter(
                        (e) =>
                          normText(e.cidade) === normText(city) ||
                          isCityAllowedForSocio(city, e.cidade)
                      ).length;
                      return (
                        <button
                          key={city}
                          type="button"
                          onMouseDown={(ev) => {
                            ev.preventDefault();
                            setDriverFilterCidade(city);
                            setDriverCitySuggestionsOpen(false);
                          }}
                          className="w-full px-3 py-2 text-left text-xs hover:bg-[#FFF4EC] flex items-center justify-between gap-2 transition-colors"
                        >
                          <span className="font-bold text-slate-800 inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
                            {city}
                          </span>
                          <span className="text-[11px] font-bold text-slate-500 font-mono-num">
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Pedidos pendentes de troca de veículo */}
            {pendingVehicleChangeRequests.length > 0 && (
              <div className="bg-amber-50 border-2 border-amber-400 rounded-xl overflow-hidden shadow-xs">
                <div className="bg-amber-500 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wide">
                    PEDIDOS DE TROCA DE VEÍCULO ({pendingVehicleChangeRequests.length})
                  </span>
                  <span className="text-[11px] text-white/95">
                    Enquanto pendente, o entregador continua no veículo antigo
                  </span>
                </div>
                <div className="divide-y divide-amber-200 bg-white">
                  {pendingVehicleChangeRequests.map((req) => {
                    const currentKm = getVehicleMaxKm(
                      req.veiculoAtualTipo,
                      admPlatformRules
                    );
                    const nextKm = getVehicleMaxKm(
                      req.veiculoSolicitadoTipo,
                      admPlatformRules
                    );
                    const isBusyReq = vehicleReqBusyId === req.id;
                    return (
                      <div
                        key={req.id}
                        className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1 text-xs min-w-0">
                          <p className="font-extrabold text-slate-900">
                            {req.entregadorNome}
                            {req.cidade ? ` · ${req.cidade}` : ''}
                          </p>
                          <p className="text-slate-700">
                            Trocar de{' '}
                            <strong>
                              {req.veiculoAtualLabel} (até {currentKm} km)
                            </strong>{' '}
                            para{' '}
                            <strong className="text-[#FF6A00]">
                              {req.veiculoSolicitadoLabel} (até {nextKm} km)
                            </strong>
                          </p>
                          {req.motivo && (
                            <p className="text-[11px] text-slate-600">
                              Motivo: {req.motivo}
                            </p>
                          )}
                          <p className="text-[10px] text-slate-400">
                            Solicitado em {formatDateTime(req.solicitadoEm)}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            disabled={isBusyReq || busy}
                            onClick={() =>
                              void handleDecideVehicleChange(req.id, 'APROVAR')
                            }
                            className="h-9 px-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold disabled:opacity-50"
                          >
                            {isBusyReq ? 'Salvando...' : 'Aprovar'}
                          </button>
                          <button
                            type="button"
                            disabled={isBusyReq || busy}
                            onClick={() =>
                              void handleDecideVehicleChange(req.id, 'NEGAR')
                            }
                            className="h-9 px-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold disabled:opacity-50"
                          >
                            Negar
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* List 1: ENTREGADORES ATIVOS */}
            <div className="bg-white border border-[#FFD6BA] rounded-xl overflow-hidden shadow-xs">
              <div className="bg-[#FF6A00] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wide">
                  ENTREGADORES ATIVOS ({activeDrivers.length})
                </span>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-white/95">
                  <span className="inline-flex items-center gap-1 bg-white/15 px-2 py-0.5 rounded">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
                    {activeDriverStats.online} online
                  </span>
                  {activeDriverStats.inRoute > 0 && (
                    <span className="inline-flex items-center gap-1 bg-white/15 px-2 py-0.5 rounded">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-200" />
                      {activeDriverStats.inRoute} em rota
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 bg-black/15 px-2 py-0.5 rounded">
                    {activeDriverStats.offline} offline
                  </span>
                </div>
              </div>
              <div className="divide-y divide-orange-100">
                {activeDrivers.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500">
                    Nenhum entregador ativo encontrado.
                  </div>
                ) : (
                  activeDrivers.map((ent) => renderDriverRow(ent))
                )}
              </div>
            </div>

            {/* List 2: ENTREGADORES NA RESERVA */}
            <div className="bg-white border border-[#FFD6BA] rounded-xl overflow-hidden shadow-xs">
              <div className="bg-[#EA580C] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wide">
                  ENTREGADORES NA RESERVA ({reserveDrivers.length})
                </span>
                <span className="text-[11px] text-white/90">
                  Não recebem pedidos enquanto estiverem na reserva
                </span>
              </div>
              <div className="divide-y divide-orange-100">
                {reserveDrivers.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500">
                    Nenhum entregador na reserva no momento.
                  </div>
                ) : (
                  reserveDrivers.map((ent) => renderDriverRow(ent))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ======================== TAB 4: CLIENTE ======================== */}
        {activeTab === 'Cliente' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h1 className="text-lg font-extrabold text-slate-900">Clientes</h1>
                <p className="text-xs text-slate-500">
                  Busque por CPF ou nome, envie cupons individuais ou gerencie bloqueios.
                </p>
              </div>
              {isMainAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setPurgeUsersConfirmText('');
                    setPurgeUsersError(null);
                    setPurgeUsersResult(null);
                    setPurgeUsersModalOpen(true);
                  }}
                  className="h-9 px-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Limpar todos usuários e CPFs
                </button>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-3.5">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={clientSearch}
                  onChange={(e) => setClientSearch(e.target.value)}
                  placeholder="Pesquisar cliente por CPF ou Nome..."
                  className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                />
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs divide-y divide-slate-100">
              {filteredClientes.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500">
                  Nenhum cliente encontrado.
                </div>
              ) : (
                filteredClientes.map((cli) => {
                  const ordersCount = data.pedidos.filter(
                    (p) => p.clienteId === cli.id
                  ).length;
                  return (
                    <div
                      key={cli.id}
                      className="p-3.5 sm:px-4 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50"
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-extrabold text-slate-900">
                            {cli.nome}
                          </span>
                          {cli.bloqueado && (
                            <span className="text-[11px] font-extrabold text-red-600">
                              • BLOQUEADO
                            </span>
                          )}
                          {!cli.emailVerificado && (
                            <span className="text-[11px] font-bold text-amber-700">
                              • E-mail pendente
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-0.5 font-mono-num">
                          <span>CPF: {cli.cpf}</span>
                          <span>Tel: {cli.telefone}</span>
                          <span>{cli.email}</span>
                          <span>{ordersCount} pedido(s)</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setClientCouponTarget(cli);
                            setClientCouponForm({
                              codigo: `VIP${cli.id}${Math.floor(10 + Math.random() * 89)}`,
                              tipo: 'PERCENTUAL',
                              valor: '15',
                              minSubtotal: '0',
                              validadeAte: '',
                            });
                          }}
                          className="h-9 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors"
                        >
                          <Award className="w-3.5 h-3.5" />
                          DAR CUPOM PARA ESSA PESSOA
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setDeleteClientTarget(cli);
                            setDeleteClientPwd('');
                            setDeleteClientError(null);
                          }}
                          className="h-9 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Excluir Cliente
                        </button>

                        <button
                          type="button"
                          aria-label={`Opções de ${cli.nome}`}
                          onClick={() => {
                            setClientGearId(cli.id);
                            setClientGearMode('MENU');
                          }}
                          className="w-9 h-9 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white flex items-center justify-center transition-colors"
                          title="Engrenagem do Cliente"
                        >
                          <Settings className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* ======================== TAB 5: PEDIDOS ======================== */}
        {activeTab === 'Pedidos' && (
          <div className="space-y-4">
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">Pedidos</h1>
              <p className="text-xs text-slate-500">
                Todos os pedidos com filtros por loja, cidade e status de entrega.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Filtrar por Loja
                </label>
                <select
                  value={orderFilterLojaId}
                  onChange={(e) => setOrderFilterLojaId(e.target.value)}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:border-[#FF6A00]"
                >
                  <option value="ALL">Todas as lojas ({data.lojas.length})</option>
                  {data.lojas.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Filtrar por Cidade {lockedCity ? `(Travada: ${lockedCity})` : ''}
                </label>
                <input
                  type="text"
                  readOnly={Boolean(lockedCity)}
                  value={orderFilterCidade}
                  onChange={(e) => {
                    if (lockedCity) {
                      onNotify('err', `Você só tem permissão para ${lockedCity}`);
                      return;
                    }
                    setOrderFilterCidade(e.target.value);
                  }}
                  onFocus={() => {
                    if (lockedCity) {
                      onNotify('err', `Você só tem permissão para ${lockedCity}`);
                    }
                  }}
                  placeholder="Digite a cidade..."
                  className={`w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00] ${
                    lockedCity ? 'bg-slate-100 text-slate-700 cursor-not-allowed' : ''
                  }`}
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Status
                </label>
                <select
                  value={orderFilterStatus}
                  onChange={(e) =>
                    setOrderFilterStatus(
                      e.target.value as
                        | 'TODOS'
                        | 'PREPARANDO'
                        | 'A_CAMINHO'
                        | 'ENTREGUE'
                    )
                  }
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:border-[#FF6A00]"
                >
                  <option value="TODOS">Todos os pedidos ({data.pedidos.length})</option>
                  <option value="PREPARANDO">Preparando</option>
                  <option value="A_CAMINHO">A caminho</option>
                  <option value="ENTREGUE">Entregue</option>
                </select>
              </div>
            </div>

            <div className="bg-white border border-[#FFD6BA] rounded-xl overflow-x-auto shadow-xs">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FF6A00] text-white text-[11px] font-bold uppercase">
                    <th className="py-2.5 px-3">Pedido</th>
                    <th className="py-2.5 px-3">Loja / Cidade</th>
                    <th className="py-2.5 px-3">Cliente</th>
                    <th className="py-2.5 px-3">Entregador</th>
                    <th className="py-2.5 px-3">Total / App</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Hora</th>
                    <th className="py-2.5 px-3 text-right">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-orange-100">
                  {filteredOrders.slice(0, 150).map((p) => {
                    const loja = data.lojas.find((l) => l.id === p.lojaId);
                    const driver = p.entregadorId
                      ? data.entregadores.find((e) => e.id === p.entregadorId)
                      : null;
                    const canAdmFinish = !['ENTREGUE', 'CANCELADO', 'DEVOLVIDO'].includes(
                      p.status
                    );
                    return (
                      <tr key={p.id} className="hover:bg-[#FFF8F3]">
                        <td className="py-2.5 px-3 font-mono-num tabular-nums font-extrabold text-slate-900">
                          #{p.id}
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-slate-900">
                            {loja?.nome || `Loja #${p.lojaId}`}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {getPedidoCidade(p, loja)}
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="font-medium text-slate-800">{p.clienteNome}</div>
                          <div className="text-[11px] text-slate-500 truncate max-w-[180px]">
                            {p.enderecoEntrega}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-slate-700">
                          {driver ? driver.nome : p.tipoEntrega === 'RETIRADA' ? 'Retirada' : '-'}
                        </td>
                        <td className="py-2.5 px-3 font-mono-num tabular-nums">
                          <div className="font-bold text-slate-900">
                            {formatBRL(p.valorTotal)}
                          </div>
                          <div className="text-[11px] text-[#FF6A00]">
                            App: {formatBRL(p.valorApp)}
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`font-bold ${
                              p.status === 'ENTREGUE'
                                ? 'text-emerald-700'
                                : p.status === 'EM_ENTREGA'
                                ? 'text-[#FF6A00]'
                                : p.status === 'CANCELADO'
                                ? 'text-red-600'
                                : 'text-amber-700'
                            }`}
                          >
                            {formatOrderStatusLabel(p.status)}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-mono-num tabular-nums text-slate-500 whitespace-nowrap">
                          {formatDateTime(p.createdAt)}
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          {canAdmFinish && (
                            <button
                              type="button"
                              disabled={isWorking}
                              onClick={() =>
                                void runAdmCall(
                                  () =>
                                    apiFetch(`/api/pedidos/${p.id}/adm-finalizar`, {
                                      method: 'POST',
                                    }),
                                  `Pedido #${p.id} finalizado pelo ADM!`
                                )
                              }
                              className="h-7 px-2.5 rounded-md bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-bold"
                            >
                              Finalizar
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-slate-500">
                        Nenhum pedido encontrado para os filtros selecionados.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ==================== TAB 6: CUPOM E AVISOS ==================== */}
        {activeTab === 'Cupom e Avisos' && (
          <div className="space-y-5">
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">Cupom e Avisos</h1>
              <p className="text-xs text-slate-500">
                Crie cupons segmentados e dispare avisos nos sininhos dos apps.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Gerar Cupom */}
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
                  <div className="grid grid-cols-3 gap-2">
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
                        className={`h-9 px-2 rounded-lg text-[11px] font-bold transition-colors ${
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

              {/* Disparar Notificação nos sininhos */}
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
            </div>

            <datalist id="btmfood-known-cities">
              {knownCities.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>

            {/* Existing Coupons List (Preserving BTM21) */}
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

            {/* Faixa de Educação no Trânsito — App Entregador */}
            {isMainAdmin && (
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
        {activeTab === 'Cupom Especial' && (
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
        {activeTab === 'Carrossel Publicidade' && (
          <AdmCarouselAdsTab
            data={data}
            isWorking={isWorking}
            apiFetch={apiFetch}
            runAdmCall={runAdmCall}
            onNotify={onNotify}
          />
        )}

        {/* ======================== TAB 6B: CARTÕES PRESENTE BTM ======================== */}
        {activeTab === 'Cartões Presente BTM' && (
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
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-white rounded-2xl border border-slate-200 p-4">
                <p className="text-[11px] font-bold text-slate-500 uppercase">Total gerados</p>
                <p className="text-2xl font-extrabold text-slate-900 font-mono-num mt-1">
                  {giftCardsList.length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-emerald-200 p-4">
                <p className="text-[11px] font-bold text-emerald-700 uppercase">Disponíveis</p>
                <p className="text-2xl font-extrabold text-emerald-700 font-mono-num mt-1">
                  {giftCardsList.filter((c) => !c.usado && c.ativo).length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-orange-200 p-4">
                <p className="text-[11px] font-bold text-[#FF6A00] uppercase">Já usados</p>
                <p className="text-2xl font-extrabold text-[#FF6A00] font-mono-num mt-1">
                  {giftCardsList.filter((c) => c.usado).length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-4">
                <p className="text-[11px] font-bold text-slate-500 uppercase">Valor resgatado</p>
                <p className="text-2xl font-extrabold text-slate-900 font-mono-num mt-1">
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
                <div className="overflow-x-auto">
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
              )}
            </div>

            {/* Modal de Impressão do Cartão Presente BTM */}
            {printingGiftCard && (
              <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl border-2 border-[#FF6A00] w-full max-w-md shadow-2xl overflow-hidden">
                  <div className="bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between print:hidden">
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
        {activeTab === 'Sócios' && (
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
                  setSocioPerms([
                    'Meu Painel',
                    'Loja',
                    'Entregador',
                    'Cliente',
                    'Pedidos',
                    'Financeiro',
                  ]);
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
                          disabled={isWorking || toCents(s.saldoReceber) <= 0}
                          onClick={() =>
                            void runAdmCall(
                              () =>
                                apiFetch(`/api/socios/${s.id}/pagar`, {
                                  method: 'POST',
                                }),
                              `Repasse para ${s.nome} registrado!`
                            )
                          }
                          className="h-9 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-40"
                        >
                          Pagar Saldo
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
        {activeTab === 'Colaboradores' && (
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
                  setColabPerms(['Meu Painel', 'Pedidos']);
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
                  {ADM_SIDEBAR_TABS.filter((tab) => tab !== 'Configurações').map((tab) => (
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
                          void handleGenerateTempPassword('COLABORADOR', c.id, c.nome)
                        }
                        className="h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-xs font-bold text-white"
                      >
                        Nova senha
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

        {/* ======================= TAB 9: FINANCEIRO ======================= */}
        {activeTab === 'Financeiro' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-lg font-extrabold text-slate-900">Financeiro</h1>
                <p className="text-xs text-slate-500">
                  Área protegida por senha ADM com chave PIX, lucros, taxas e descontos.
                </p>
              </div>
              {financeUnlocked && (
                <button
                  type="button"
                  onClick={() => setFinanceUnlocked(false)}
                  className="h-9 px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-xs font-bold text-white inline-flex items-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" />
                  Bloquear Financeiro
                </button>
              )}
            </div>

            {!financeUnlocked ? (
              <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4 mt-6">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#FFF4EC] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-slate-900">
                      {admPasswordConfigured === false
                        ? 'Criar Senha do Financeiro (ADM)'
                        : 'Digite a Senha do ADM'}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {admPasswordConfigured === false
                        ? 'Defina a senha master para proteger Financeiro, Pagar/Receber e Sócios.'
                        : 'Esta aba exige a senha administrativa do Beto para abrir.'}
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
                      className="w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold"
                    >
                      Salvar Senha ADM e Entrar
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
                      className="w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                    >
                      <Unlock className="w-4 h-4" />
                      Desbloquear Financeiro
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <>
                {/* 5 Financial Breakdown Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                    <p className="text-[11px] font-bold uppercase text-slate-500">
                      Lucros
                    </p>
                    <p className="text-2xl font-extrabold font-mono-num text-emerald-700 mt-1.5">
                      {(financeSummary.lucroLiquidoCents / 100).toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Resultado líquido BTMFood
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                    <p className="text-[11px] font-bold uppercase text-slate-500">
                      Prejuízos (se houver)
                    </p>
                    <p className="text-2xl font-extrabold font-mono-num text-red-600 mt-1.5">
                      {(financeSummary.prejuizosCents / 100).toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Devoluções e ajustes
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                    <p className="text-[11px] font-bold uppercase text-slate-500">
                      Taxa da Loja ({formatPctLabel(admPlatformRules.taxaLojaAppPct)}%)
                    </p>
                    <p className="text-2xl font-extrabold font-mono-num text-slate-900 mt-1.5">
                      {(financeSummary.taxaLojaCents / 100).toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Entrou das lojas
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                    <p className="text-[11px] font-bold uppercase text-slate-500">
                      Taxa da Entrega ({formatPctLabel(admPlatformRules.taxaEntregadorAppPct)}%)
                    </p>
                    <p className="text-2xl font-extrabold font-mono-num text-slate-900 mt-1.5">
                      {(financeSummary.taxaEntregaAppCents / 100).toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Entrou das entregas
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                    <p className="text-[11px] font-bold uppercase text-slate-500">
                      Moedas e Cupons
                    </p>
                    <p className="text-2xl font-extrabold font-mono-num text-[#FF6A00] mt-1.5">
                      {(financeSummary.saidaMoedasCuponsCents / 100).toLocaleString(
                        'pt-BR',
                        { style: 'currency', currency: 'BRL' }
                      )}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Saiu em descontos
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Configurar Chave PIX */}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const nextKey = pixChaveInput.trim();
                      const nextReceiver = pixRecebedorInput.trim();
                      if (isEmailLikePixKey(nextKey)) {
                        onNotify(
                          'err',
                          'Por privacidade, não use e-mail como Chave PIX. Gere uma chave aleatória do app.'
                        );
                        return;
                      }
                      if (isEmailLikePixKey(nextReceiver)) {
                        onNotify(
                          'err',
                          'Por privacidade, não use e-mail no nome do recebedor PIX.'
                        );
                        return;
                      }
                      await runAdmCall(
                        () =>
                          apiFetch('/api/configuracoes', {
                            method: 'POST',
                            body: JSON.stringify({
                              items: [
                                {
                                  chave: 'chave_pix_plataforma',
                                  valor: nextKey || generateRandomBtmPixKey(),
                                },
                                {
                                  chave: 'nome_recebedor_pix',
                                  valor: nextReceiver || 'BTMFood Delivery',
                                },
                              ],
                            }),
                          }),
                        'Chave PIX aleatória do BTMFood atualizada!'
                      );
                    }}
                    className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3.5 shadow-xs"
                  >
                    <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
                      <Wallet className="w-4 h-4 text-[#FF6A00]" />
                      <h2 className="text-sm font-extrabold text-slate-900">
                        CHAVE PIX Aleatória do BTMFood
                      </h2>
                    </div>

                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-[11px] text-emerald-900 font-semibold leading-snug">
                      Privacidade ativa: cada pagamento PIX exibe apenas uma chave aleatória gerada pelo app (ex: btmfood-8f3k-92md-pagamento) na tela, no QR Code e no Copia e Cola. O email do administrador fica oculto somente neste painel interno.
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Chave Aleatória Padrão do App *
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          required
                          value={pixChaveInput}
                          onChange={(e) => setPixChaveInput(e.target.value)}
                          placeholder="Ex: btmfood-8f3k-92md-pagamento"
                          className="flex-1 h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
                        />
                        <button
                          type="button"
                          onClick={() => setPixChaveInput(generateRandomBtmPixKey())}
                          className="h-9 px-3 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold shrink-0"
                        >
                          Gerar Aleatória
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Nome do Recebedor PIX *
                      </label>
                      <input
                        type="text"
                        required
                        value={pixRecebedorInput}
                        onChange={(e) => setPixRecebedorInput(e.target.value)}
                        placeholder="BTMFood Delivery"
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isWorking}
                      className="h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold"
                    >
                      Salvar Chave PIX
                    </button>
                  </form>

                  {/* Taxas do App (editável pelo ADM) */}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const entPct = Number(
                        taxaEntregadorPctInput.replace(',', '.').trim()
                      );
                      const lojaPct = Number(
                        taxaLojaPctInput.replace(',', '.').trim()
                      );
                      if (!Number.isFinite(entPct) || entPct < 0 || entPct > 100) {
                        onNotify(
                          'err',
                          'Informe um percentual válido entre 0 e 100 para o entregador.'
                        );
                        return;
                      }
                      if (!Number.isFinite(lojaPct) || lojaPct < 0 || lojaPct > 100) {
                        onNotify(
                          'err',
                          'Informe um percentual válido entre 0 e 100 para a loja.'
                        );
                        return;
                      }
                      const entRounded = Math.round(entPct * 100) / 100;
                      const lojaRounded = Math.round(lojaPct * 100) / 100;
                      await runAdmCall(
                        () =>
                          apiFetch('/api/configuracoes', {
                            method: 'POST',
                            body: JSON.stringify({
                              items: [
                                {
                                  chave: 'taxa_entregador_app_pct',
                                  valor: String(entRounded),
                                },
                                {
                                  chave: 'taxa_loja_app_pct',
                                  valor: String(lojaRounded),
                                },
                              ],
                            }),
                          }),
                        'Taxas do App atualizadas! Já valendo para os próximos pedidos.'
                      );
                    }}
                    className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3.5 shadow-xs"
                  >
                    <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
                      <DollarSign className="w-4 h-4 text-[#FF6A00]" />
                      <h2 className="text-sm font-extrabold text-slate-900">
                        Taxas do App
                      </h2>
                    </div>

                    <p className="text-[11px] text-slate-600 leading-snug">
                      Defina a porcentagem cobrada de entregadores e lojas. Ao salvar, os novos valores passam a valer imediatamente para os próximos pedidos.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          % do entregador para o app *
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            inputMode="decimal"
                            required
                            value={taxaEntregadorPctInput}
                            onChange={(e) =>
                              setTaxaEntregadorPctInput(
                                e.target.value.replace(/[^0-9.,]/g, '')
                              )
                            }
                            placeholder="25"
                            className="w-full h-9 pl-3 pr-8 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-500">
                            %
                          </span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          % da loja para o app *
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            inputMode="decimal"
                            required
                            value={taxaLojaPctInput}
                            onChange={(e) =>
                              setTaxaLojaPctInput(
                                e.target.value.replace(/[^0-9.,]/g, '')
                              )
                            }
                            placeholder="4,7"
                            className="w-full h-9 pl-3 pr-8 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-500">
                            %
                          </span>
                        </div>
                      </div>
                    </div>

                    {(() => {
                      const entregaAppCents = Math.round(
                        (1000 * parsedTaxaEntregadorPreview) / 100
                      );
                      const entregaDriverCents = Math.max(0, 1000 - entregaAppCents);
                      const pedidoAppCents = Math.round(
                        (10000 * parsedTaxaLojaPreview) / 100
                      );
                      const pedidoLojaCents = Math.max(0, 10000 - pedidoAppCents);
                      return (
                        <div className="rounded-lg bg-[#FFF8F3] border border-[#FFD6BA] p-3 space-y-1.5 text-[11px] text-slate-800">
                          <p className="font-extrabold text-[#FF6A00] uppercase tracking-wide text-[10px]">
                            Prévia do cálculo
                          </p>
                          <p>
                            Se a entrega for <strong>R$ 10,00</strong>, o app ganha{' '}
                            <strong className="font-mono-num text-[#FF6A00]">
                              {formatBRL(entregaAppCents / 100)}
                            </strong>{' '}
                            e o entregador fica com{' '}
                            <strong className="font-mono-num text-emerald-700">
                              {formatBRL(entregaDriverCents / 100)}
                            </strong>
                            .
                          </p>
                          <p>
                            Se o pedido for <strong>R$ 100,00</strong>, o app ganha{' '}
                            <strong className="font-mono-num text-[#FF6A00]">
                              {formatBRL(pedidoAppCents / 100)}
                            </strong>{' '}
                            e a loja fica com{' '}
                            <strong className="font-mono-num text-emerald-700">
                              {formatBRL(pedidoLojaCents / 100)}
                            </strong>
                            .
                          </p>
                        </div>
                      );
                    })()}

                    <button
                      type="submit"
                      disabled={isWorking}
                      className="h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold"
                    >
                      Salvar Taxas do App
                    </button>
                  </form>
                </div>

                {/* Extrato Financeiro — Lojas e Entregadores */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <div>
                      <h2 className="text-sm font-extrabold text-slate-900">
                        Extrato Financeiro — Lojas &amp; Entregadores
                      </h2>
                      <p className="text-[11px] text-slate-500">
                        Valor total, Taxa do App e Valor líquido recebido por loja e entregador em cada pedido.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] p-3.5 space-y-1.5">
                      <p className="text-[11px] font-extrabold uppercase text-[#FF6A00]">
                        Resumo Lojas ({formatPctLabel(admPlatformRules.taxaLojaAppPct)}% para o app)
                      </p>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Valor total dos pedidos</span>
                        <strong className="font-mono-num text-slate-900">
                          {formatBRL(financeSummary.totalPedidosValorCents / 100)}
                        </strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Taxa do App</span>
                        <strong className="font-mono-num text-[#FF6A00]">
                          - {formatBRL(financeSummary.taxaLojaCents / 100)}
                        </strong>
                      </div>
                      <div className="flex justify-between border-t border-[#FFD6BA] pt-1.5">
                        <span className="font-bold text-slate-800">Valor que as lojas recebem</span>
                        <strong className="font-mono-num text-emerald-700">
                          {formatBRL(financeSummary.totalRepasseLojasCents / 100)}
                        </strong>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
                      <p className="text-[11px] font-extrabold uppercase text-slate-700">
                        Resumo Entregadores ({formatPctLabel(admPlatformRules.taxaEntregadorAppPct)}% para o app)
                      </p>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Valor total das entregas</span>
                        <strong className="font-mono-num text-slate-900">
                          {formatBRL(financeSummary.totalEntregasValorCents / 100)}
                        </strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Taxa do App</span>
                        <strong className="font-mono-num text-[#FF6A00]">
                          - {formatBRL(financeSummary.taxaEntregaAppCents / 100)}
                        </strong>
                      </div>
                      <div className="flex justify-between border-t border-slate-200 pt-1.5">
                        <span className="font-bold text-slate-800">Valor que os entregadores recebem</span>
                        <strong className="font-mono-num text-emerald-700">
                          {formatBRL(financeSummary.totalRepasseEntregadoresCents / 100)}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {(() => {
                    const extratoRows = data.pedidos
                      .filter(
                        (p) =>
                          p.status !== 'CANCELADO' &&
                          p.status !== 'DEVOLVIDO' &&
                          p.status !== 'NAO_DEVOLVIDO'
                      )
                      .slice(0, 20);
                    if (extratoRows.length === 0) {
                      return (
                        <p className="text-xs text-slate-500 py-4 text-center">
                          Nenhum pedido ativo/concluído para exibir no extrato ainda.
                        </p>
                      );
                    }
                    return (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-50 text-slate-600 border-y border-slate-200">
                            <tr>
                              <th className="py-2 px-2.5 font-bold">Pedido</th>
                              <th className="py-2 px-2.5 font-bold text-right">Valor pedido</th>
                              <th className="py-2 px-2.5 font-bold text-right">Taxa App (Loja)</th>
                              <th className="py-2 px-2.5 font-bold text-right">Loja recebe</th>
                              <th className="py-2 px-2.5 font-bold text-right">Taxa entrega</th>
                              <th className="py-2 px-2.5 font-bold text-right">Taxa App (Entr.)</th>
                              <th className="py-2 px-2.5 font-bold text-right">Entregador recebe</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 font-mono-num">
                            {extratoRows.map((p) => {
                              const tLojaCents = toCents(p.taxaLoja);
                              const vLojaCents = toCents(p.valorLoja);
                              const subtotalPedidoCents = Math.max(0, vLojaCents + tLojaCents);
                              const taxaEntregaCents = toCents(p.taxaEntrega);
                              const vEntregadorCents = toCents(p.valorEntregador);
                              const taxaAppEntCents = Math.max(
                                0,
                                toCents(p.valorApp) - tLojaCents
                              );
                              const lojaNome =
                                data.lojas.find((l) => l.id === p.lojaId)?.nome ||
                                `Loja #${p.lojaId}`;
                              return (
                                <tr key={p.id} className="hover:bg-slate-50/70">
                                  <td className="py-2 px-2.5 font-sans">
                                    <strong className="text-slate-900">#{p.id}</strong>{' '}
                                    <span className="text-slate-500">{lojaNome}</span>
                                  </td>
                                  <td className="py-2 px-2.5 text-right text-slate-900">
                                    {formatBRL(subtotalPedidoCents / 100)}
                                  </td>
                                  <td className="py-2 px-2.5 text-right text-[#FF6A00] font-bold">
                                    {formatBRL(tLojaCents / 100)}
                                  </td>
                                  <td className="py-2 px-2.5 text-right text-emerald-700 font-bold">
                                    {formatBRL(vLojaCents / 100)}
                                  </td>
                                  <td className="py-2 px-2.5 text-right text-slate-900">
                                    {formatBRL(taxaEntregaCents / 100)}
                                  </td>
                                  <td className="py-2 px-2.5 text-right text-[#FF6A00] font-bold">
                                    {formatBRL(taxaAppEntCents / 100)}
                                  </td>
                                  <td className="py-2 px-2.5 text-right text-emerald-700 font-bold">
                                    {formatBRL(vEntregadorCents / 100)}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    );
                  })()}
                </div>
              </>
            )}
          </div>
        )}

        {/* ======================= TAB 10: REGISTROS ======================= */}
        {activeTab === 'Registros' && (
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

            <div className="bg-white border border-[#FFD6BA] rounded-xl overflow-x-auto shadow-xs">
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
        {/* ==================== TAB 11: CONFIGURAÇÕES ==================== */}
        {activeTab === 'Configurações' && isMainAdmin && (
          <div className="space-y-5">
            {!configTabUnlocked ? (
              <div className="max-w-md mx-auto mt-6 bg-white border-2 border-[#FFD6BA] rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#FFF4EC] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <h1 className="text-base font-extrabold text-slate-900 leading-snug">
                      {configForgotOpen
                        ? 'Criar nova senha do ADM'
                        : 'Digite a senha do ADM para entrar em Configurações'}
                    </h1>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {configForgotOpen
                        ? 'Defina uma nova senha administrativa para liberar o acesso.'
                        : 'Área protegida. A senha não será pedida novamente até você sair do App.'}
                    </p>
                  </div>
                </div>

                {!configForgotOpen ? (
                  <form onSubmit={handleUnlockConfigTab} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Senha do ADM *
                      </label>
                      <PasswordInput
                        required
                        autoFocus
                        value={configUnlockPassword}
                        onChange={(e) => {
                          setConfigUnlockPassword(e.target.value);
                          if (configUnlockError) setConfigUnlockError(null);
                        }}
                        placeholder="Digite a senha do ADM"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3]/60 text-sm focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>

                    {configUnlockInfo && (
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                        {configUnlockInfo}
                      </div>
                    )}

                    {configUnlockError && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-extrabold text-red-700">
                        {configUnlockError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={configUnlockBusy || !configUnlockPassword}
                      className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      <Unlock className="w-4 h-4" />
                      {configUnlockBusy ? 'Verificando...' : 'Entrar'}
                    </button>

                    <div className="text-center pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setConfigForgotOpen(true);
                          setConfigForgotStep('request');
                          setConfigForgotEmail('');
                          setConfigForgotCode('');
                          setConfigForgotInfo(null);
                          setConfigForgotNewPwd('');
                          setConfigForgotConfirmPwd('');
                          setConfigForgotError(null);
                          setConfigUnlockError(null);
                        }}
                        className="text-xs font-extrabold text-[#FF6A00] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <KeyRound className="w-3.5 h-3.5" />
                        Esqueci minha senha
                      </button>
                    </div>
                  </form>
                ) : (
                  <form
                    onSubmit={handleConfigForgotRequest}
                    className="space-y-3.5"
                  >
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        E-mail do ADM cadastrado *
                      </label>
                      <input
                        type="email"
                        required
                        autoFocus
                        value={configForgotEmail}
                        onChange={(e) => setConfigForgotEmail(e.target.value)}
                        placeholder="beto.maced@gmail.com"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3]/60 text-sm focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>

                    {configForgotInfo && (
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                        {configForgotInfo}
                      </div>
                    )}

                    {configForgotError && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                        {configForgotError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={configForgotBusy}
                      className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      {configForgotBusy
                        ? 'Enviando link...'
                        : 'Enviar link de recuperação por e-mail'}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setConfigForgotOpen(false);
                        setConfigForgotStep('request');
                        setConfigForgotCode('');
                        setConfigForgotInfo(null);
                        setConfigForgotError(null);
                      }}
                      className="w-full h-10 rounded-xl bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold cursor-pointer"
                    >
                      {isAiStudioEditMode()
                        ? 'Voltar para digitar a senha'
                        : 'Digitar a senha'}
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <>
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">Configurações</h1>
              <p className="text-xs text-slate-600">
                Configure o Mercado Pago (Modo Teste / Modo Real) e gerencie a senha do ADM.
              </p>
            </div>

            {/* Integração Mercado Pago (PIX Sandbox & Produção) */}
            <div className="bg-white border-2 border-[#FF6A00] rounded-2xl p-5 space-y-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-orange-100 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF4EC] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Wallet className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                      Mercado Pago — PIX Automático
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Gera QR Code PIX oficial do Mercado Pago e credita o Saldo BTM automaticamente após aprovação.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                  <button
                    type="button"
                    disabled={mpSaving || mpLoading}
                    onClick={() => void handleSaveMercadoPago({ mode: 'TESTE' })}
                    className={`h-9 px-3.5 rounded-lg text-xs font-extrabold transition-colors ${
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
                    className={`h-9 px-3.5 rounded-lg text-xs font-extrabold transition-colors ${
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
                          ? 'MODO TESTE (usa SOMENTE token TEST-)'
                          : 'MODO REAL (usa SOMENTE token APP_USR-)'}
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

                  {mpConfig?.tokensDuplicated && (
                    <div className="rounded-xl bg-red-50 border-2 border-red-300 px-3.5 py-2.5 text-xs font-bold text-red-800 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>
                        Atenção: o mesmo token estava salvo nos dois campos ({mpConfig.testTokenMasked}).
                        Não é permitido usar o mesmo token em TESTE e PRODUÇÃO. Clique em <strong>Limpar</strong> no campo errado e cole o token correto (<strong>TEST-</strong> em TESTE e <strong>APP_USR-</strong> em PRODUÇÃO).
                      </span>
                    </div>
                  )}

                  {mpDuplicateInputError && (
                    <div className="rounded-xl bg-red-50 border border-red-300 px-3.5 py-2 text-xs font-bold text-red-700 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{mpDuplicateInputError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* 1. Access Token PRODUÇÃO */}
                    <div
                      className={`rounded-xl border p-3.5 space-y-2 ${
                        mpProdInputError || (mpConfig?.hasProdToken && !mpConfig?.prodTokenValid)
                          ? 'border-red-300 bg-red-50/40'
                          : 'border-emerald-200 bg-emerald-50/40'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="text-xs font-extrabold text-slate-900">
                          1. Access Token PRODUÇÃO (começa com APP_USR-)
                        </label>
                        <div className="flex items-center gap-1.5">
                          {mpConfig?.hasProdToken ? (
                            <span
                              className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md font-mono-num ${
                                mpConfig.prodTokenValid
                                  ? 'text-emerald-700 bg-emerald-100'
                                  : 'text-red-700 bg-red-100'
                              }`}
                            >
                              {mpConfig.prodTokenValid ? 'Salvo' : 'Inválido'}: {mpConfig.prodTokenMasked}
                            </span>
                          ) : (
                            <span className="text-[10px] font-extrabold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                              Não configurado
                            </span>
                          )}
                          {(mpConfig?.hasProdToken || mpProdTokenInput) && (
                            <button
                              type="button"
                              disabled={mpSaving}
                              onClick={() => {
                                setMpProdTokenInput('');
                                if (mpConfig?.hasProdToken) {
                                  void handleSaveMercadoPago({ clearProdToken: true });
                                }
                              }}
                              className="h-6 px-2 rounded-md border border-red-200 bg-white hover:bg-red-50 text-[10px] font-extrabold text-red-700"
                              title="Remover token de PRODUÇÃO salvo"
                            >
                              Limpar
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <input
                          type={showMpProdToken ? 'text' : 'password'}
                          name="mp_prod_access_token_field"
                          value={mpProdTokenInput}
                          onChange={(e) => setMpProdTokenInput(e.target.value)}
                          placeholder={
                            mpConfig?.prodTokenValid
                              ? 'Cole um novo token APP_USR-... para substituir'
                              : 'Cole aqui: APP_USR-0000000000000000-...'
                          }
                          autoComplete="new-password"
                          spellCheck={false}
                          className={`flex-1 h-10 px-3 rounded-lg border bg-white text-xs font-mono-num ${
                            mpProdInputError ? 'border-red-400 text-red-900' : 'border-emerald-300'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowMpProdToken((v) => !v)}
                          className="h-10 w-10 rounded-lg border border-emerald-300 bg-white hover:bg-emerald-50 text-slate-700 flex items-center justify-center shrink-0"
                          title={showMpProdToken ? 'Ocultar' : 'Mostrar'}
                        >
                          {showMpProdToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {mpProdInputError && (
                        <p className="text-[11px] font-extrabold text-red-700 bg-red-100/80 border border-red-200 rounded-lg px-2.5 py-1.5">
                          {mpProdInputError}
                        </p>
                      )}
                      {!mpProdInputError && mpConfig?.prodTokenError && (
                        <p className="text-[11px] font-bold text-red-700 bg-red-100/70 border border-red-200 rounded-lg px-2.5 py-1.5">
                          {mpConfig.prodTokenError}
                        </p>
                      )}
                      <p className="text-[11px] text-slate-500">
                        Aceita somente token que começa com <code className="font-mono-num font-bold text-slate-700">APP_USR-</code>. Usado exclusivamente no <strong>MODO REAL</strong>.
                      </p>
                    </div>

                    {/* 2. Access Token TESTE */}
                    <div
                      className={`rounded-xl border p-3.5 space-y-2 ${
                        mpTestInputError || (mpConfig?.hasTestToken && !mpConfig?.testTokenValid)
                          ? 'border-red-300 bg-red-50/40'
                          : 'border-amber-200 bg-amber-50/40'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="text-xs font-extrabold text-slate-900">
                          2. Access Token TESTE (começa com TEST-)
                        </label>
                        <div className="flex items-center gap-1.5">
                          {mpConfig?.hasTestToken ? (
                            <span
                              className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md font-mono-num ${
                                mpConfig.testTokenValid
                                  ? 'text-emerald-700 bg-emerald-100'
                                  : 'text-red-700 bg-red-100'
                              }`}
                            >
                              {mpConfig.testTokenValid ? 'Salvo' : 'Inválido'}: {mpConfig.testTokenMasked}
                            </span>
                          ) : (
                            <span className="text-[10px] font-extrabold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">
                              Não configurado
                            </span>
                          )}
                          {(mpConfig?.hasTestToken || mpTestTokenInput) && (
                            <button
                              type="button"
                              disabled={mpSaving}
                              onClick={() => {
                                setMpTestTokenInput('');
                                if (mpConfig?.hasTestToken) {
                                  void handleSaveMercadoPago({ clearTestToken: true });
                                }
                              }}
                              className="h-6 px-2 rounded-md border border-red-200 bg-white hover:bg-red-50 text-[10px] font-extrabold text-red-700"
                              title="Remover token de TESTE salvo"
                            >
                              Limpar
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <input
                          type={showMpTestToken ? 'text' : 'password'}
                          name="mp_test_access_token_field"
                          value={mpTestTokenInput}
                          onChange={(e) => setMpTestTokenInput(e.target.value)}
                          placeholder={
                            mpConfig?.testTokenValid
                              ? 'Cole um novo token TEST-... para substituir'
                              : 'Cole aqui: TEST-0000000000000000-...'
                          }
                          autoComplete="new-password"
                          spellCheck={false}
                          className={`flex-1 h-10 px-3 rounded-lg border bg-white text-xs font-mono-num ${
                            mpTestInputError ? 'border-red-400 text-red-900' : 'border-amber-300'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowMpTestToken((v) => !v)}
                          className="h-10 w-10 rounded-lg border border-amber-300 bg-white hover:bg-amber-50 text-slate-700 flex items-center justify-center shrink-0"
                          title={showMpTestToken ? 'Ocultar' : 'Mostrar'}
                        >
                          {showMpTestToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {mpTestInputError && (
                        <p className="text-[11px] font-extrabold text-red-700 bg-red-100/80 border border-red-200 rounded-lg px-2.5 py-1.5">
                          {mpTestInputError}
                        </p>
                      )}
                      {!mpTestInputError && mpConfig?.testTokenError && (
                        <p className="text-[11px] font-bold text-red-700 bg-red-100/70 border border-red-200 rounded-lg px-2.5 py-1.5">
                          {mpConfig.testTokenError}
                        </p>
                      )}
                      <p className="text-[11px] text-slate-500">
                        Aceita somente token que começa com <code className="font-mono-num font-bold text-slate-700">TEST-</code>. Usado exclusivamente no <strong>MODO TESTE</strong>.
                      </p>
                    </div>
                  </div>

                  {/* Public Keys (para pagamento com Cartão dentro do app via SDK Mercado Pago) */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Public Key TESTE */}
                    <div
                      className={`rounded-xl border p-3.5 space-y-2 ${
                        mpTestPubKeyInputError || (mpConfig?.hasTestPublicKey && !mpConfig?.testPublicKeyValid)
                          ? 'border-red-300 bg-red-50/40'
                          : 'border-amber-200 bg-amber-50/30'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="text-xs font-extrabold text-slate-900">
                          Public Key TESTE (para Cartão em Teste)
                        </label>
                        <div className="flex items-center gap-1.5">
                          {mpConfig?.hasTestPublicKey ? (
                            <span
                              className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md font-mono-num ${
                                mpConfig.testPublicKeyValid
                                  ? 'text-emerald-700 bg-emerald-100'
                                  : 'text-red-700 bg-red-100'
                              }`}
                            >
                              {mpConfig.testPublicKeyValid ? 'Salva' : 'Inválida'}: {mpConfig.testPublicKeyMasked}
                            </span>
                          ) : (
                            <span className="text-[10px] font-extrabold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">
                              Não configurada
                            </span>
                          )}
                          {mpConfig?.hasTestPublicKey && (
                            <button
                              type="button"
                              disabled={mpSaving}
                              onClick={() => void handleSaveMercadoPago({ clearTestPublicKey: true })}
                              className="h-6 px-2 rounded-md border border-red-200 bg-white hover:bg-red-50 text-[10px] font-extrabold text-red-700"
                            >
                              Limpar
                            </button>
                          )}
                        </div>
                      </div>
                      <input
                        type="text"
                        value={mpTestPublicKeyInput}
                        onChange={(e) => setMpTestPublicKeyInput(e.target.value)}
                        placeholder={
                          mpConfig?.testPublicKeyValid
                            ? 'Cole uma nova Public Key TEST-... para substituir'
                            : 'Cole aqui: TEST-xxxxxxxx-xxxx-xxxx-...'
                        }
                        autoComplete="off"
                        className={`w-full h-10 px-3 rounded-lg border bg-white text-xs font-mono-num ${
                          mpTestPubKeyInputError ? 'border-red-400 text-red-900' : 'border-amber-300'
                        }`}
                      />
                      {mpTestPubKeyInputError && (
                        <p className="text-[11px] font-extrabold text-red-700 bg-red-100/80 border border-red-200 rounded-lg px-2.5 py-1.5">
                          {mpTestPubKeyInputError}
                        </p>
                      )}
                      {!mpTestPubKeyInputError && mpConfig?.testPublicKeyError && (
                        <p className="text-[11px] font-bold text-red-700 bg-red-100/70 border border-red-200 rounded-lg px-2.5 py-1.5">
                          {mpConfig.testPublicKeyError}
                        </p>
                      )}
                    </div>

                    {/* Public Key PRODUÇÃO */}
                    <div
                      className={`rounded-xl border p-3.5 space-y-2 ${
                        mpProdPubKeyInputError || (mpConfig?.hasProdPublicKey && !mpConfig?.prodPublicKeyValid)
                          ? 'border-red-300 bg-red-50/40'
                          : 'border-emerald-200 bg-emerald-50/30'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="text-xs font-extrabold text-slate-900">
                          Public Key PRODUÇÃO (para Cartão Real)
                        </label>
                        <div className="flex items-center gap-1.5">
                          {mpConfig?.hasProdPublicKey ? (
                            <span
                              className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md font-mono-num ${
                                mpConfig.prodPublicKeyValid
                                  ? 'text-emerald-700 bg-emerald-100'
                                  : 'text-red-700 bg-red-100'
                              }`}
                            >
                              {mpConfig.prodPublicKeyValid ? 'Salva' : 'Inválida'}: {mpConfig.prodPublicKeyMasked}
                            </span>
                          ) : (
                            <span className="text-[10px] font-extrabold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                              Não configurada
                            </span>
                          )}
                          {mpConfig?.hasProdPublicKey && (
                            <button
                              type="button"
                              disabled={mpSaving}
                              onClick={() => void handleSaveMercadoPago({ clearProdPublicKey: true })}
                              className="h-6 px-2 rounded-md border border-red-200 bg-white hover:bg-red-50 text-[10px] font-extrabold text-red-700"
                            >
                              Limpar
                            </button>
                          )}
                        </div>
                      </div>
                      <input
                        type="text"
                        value={mpProdPublicKeyInput}
                        onChange={(e) => setMpProdPublicKeyInput(e.target.value)}
                        placeholder={
                          mpConfig?.prodPublicKeyValid
                            ? 'Cole uma nova Public Key APP_USR-... para substituir'
                            : 'Cole aqui: APP_USR-xxxxxxxx-xxxx-xxxx-...'
                        }
                        autoComplete="off"
                        className={`w-full h-10 px-3 rounded-lg border bg-white text-xs font-mono-num ${
                          mpProdPubKeyInputError ? 'border-red-400 text-red-900' : 'border-emerald-300'
                        }`}
                      />
                      {mpProdPubKeyInputError && (
                        <p className="text-[11px] font-extrabold text-red-700 bg-red-100/80 border border-red-200 rounded-lg px-2.5 py-1.5">
                          {mpProdPubKeyInputError}
                        </p>
                      )}
                      {!mpProdPubKeyInputError && mpConfig?.prodPublicKeyError && (
                        <p className="text-[11px] font-bold text-red-700 bg-red-100/70 border border-red-200 rounded-lg px-2.5 py-1.5">
                          {mpConfig.prodPublicKeyError}
                        </p>
                      )}
                    </div>
                  </div>

                  {mpConfig?.webhookUrl && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-2">
                      {isAiStudioEditMode() ? (
                        <>
                          <div className="min-w-0">
                            <p className="text-[10px] font-extrabold uppercase text-slate-500">
                              URL do Webhook Mercado Pago (visível apenas no modo edição)
                            </p>
                            <code className="text-[11px] font-mono-num font-bold text-slate-800 break-all allow-text-select">
                              {mpConfig.webhookUrl}
                            </code>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              void navigator.clipboard?.writeText(mpConfig.webhookUrl);
                              onNotify('ok', 'URL do Webhook copiada!');
                            }}
                            className="h-8 px-3 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-700 inline-flex items-center gap-1 shrink-0"
                          >
                            <Copy className="w-3.5 h-3.5 text-[#FF6A00]" />
                            Copiar URL
                          </button>
                        </>
                      ) : (
                        <div className="min-w-0">
                          <p className="text-[10px] font-extrabold uppercase text-emerald-700">
                            Webhook Mercado Pago Automático
                          </p>
                          <p className="text-xs font-bold text-slate-700">
                            Ativo e configurado internamente em todos os pagamentos PIX e Cartão.
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] text-slate-500">
                      Access Tokens ficam criptografados no servidor; apenas a Public Key ativa é usada no navegador para tokenizar cartões.
                    </p>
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
                      className="h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold shadow-xs disabled:opacity-50"
                    >
                      {mpSaving ? 'Salvando...' : 'Salvar Configuração Mercado Pago'}
                    </button>
                  </div>

                  {/* Testar geração de PIX com o token ATIVO agora (PRODUÇÃO ou TESTE) e mostrar QR Code */}
                  <div className="rounded-xl border border-orange-200 bg-[#FFF9F4] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <QrCode className="w-4 h-4 text-[#FF6A00]" />
                        <div>
                          <h3 className="text-xs font-extrabold text-slate-900">
                            Testar geração de PIX ({mpConfig?.mode === 'REAL' ? 'MODO REAL · PRODUÇÃO' : 'MODO TESTE'})
                          </h3>
                          <p className="text-[11px] text-slate-500">
                            Gera um QR Code PIX usando o token ativo agora:{' '}
                            <strong className="text-slate-800">
                              {mpConfig?.activeEnvironmentLabel || 'TESTE'}
                            </strong>
                            {mpConfig?.activeTokenMasked ? (
                              <>
                                {' '}
                                (<code className="font-mono-num font-bold">{mpConfig.activeTokenMasked}</code>)
                              </>
                            ) : null}
                            .
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 bg-white border border-orange-200 rounded-lg px-2 h-9">
                          <span className="text-[11px] font-bold text-slate-500">R$</span>
                          <input
                            type="text"
                            inputMode="decimal"
                            value={mpTestPixValor}
                            onChange={(e) => setMpTestPixValor(e.target.value)}
                            className="w-16 text-xs font-extrabold font-mono-num text-slate-900 focus:outline-none"
                            aria-label="Valor do PIX de teste"
                          />
                        </div>
                        <button
                          type="button"
                          disabled={mpTestPixBusy || !mpConfig?.activeTokenReady}
                          onClick={() => void handleGenerateTestPix()}
                          className="h-9 px-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          {mpTestPixBusy ? 'Gerando PIX...' : 'Testar PIX e gerar QR Code'}
                        </button>
                      </div>
                    </div>

                    {!mpConfig?.activeTokenReady && (
                      <p className="text-[11px] font-bold text-amber-800">
                        {mpConfig?.mode === 'REAL'
                          ? 'Salve um Access Token PRODUÇÃO válido (começando com APP_USR-) para gerar PIX em MODO REAL.'
                          : 'Salve um Access Token TESTE válido (começando com TEST-) para gerar PIX em MODO TESTE.'}
                      </p>
                    )}

                    {mpTestPixError && (
                      <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700">
                        {mpTestPixError}
                      </div>
                    )}

                    {mpTestPixResult && (
                      <div className="rounded-xl bg-white border border-emerald-200 p-4 flex flex-col sm:flex-row items-center gap-4">
                        <div className="p-2.5 bg-white border border-slate-200 rounded-xl shrink-0">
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
                        <div className="flex-1 min-w-0 w-full space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-extrabold text-emerald-700">
                              PIX gerado com sucesso ({mpTestPixResult.mode === 'REAL' ? 'PRODUÇÃO' : 'TESTE'})!
                            </span>
                            <button
                              type="button"
                              onClick={() => setMpTestPixResult(null)}
                              className="text-[11px] font-bold text-slate-500 hover:text-slate-800"
                            >
                              Fechar
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-2 text-[11px] font-bold text-slate-700">
                            <span className="bg-slate-100 px-2 py-0.5 rounded-md font-mono-num">
                              ID MP: #{mpTestPixResult.mpPaymentId}
                            </span>
                            <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded-md">
                              Valor: {formatBRL(mpTestPixResult.amount)}
                            </span>
                            <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                              Status: {mpTestPixResult.status}
                            </span>
                            <span className="bg-slate-100 px-2 py-0.5 rounded-md font-mono-num">
                              Token ({mpTestPixResult.mode === 'REAL' ? 'PRODUÇÃO' : 'TESTE'}): {mpTestPixResult.tokenMasked}
                            </span>
                          </div>
                          {mpTestPixResult.qrCode && (
                            <div className="space-y-1.5">
                              <p className="text-[10px] font-extrabold uppercase text-slate-500">
                                PIX Copia e Cola ({mpTestPixResult.mode === 'REAL' ? 'Produção' : 'Teste'})
                              </p>
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="text"
                                  readOnly
                                  value={mpTestPixResult.qrCode}
                                  className="flex-1 h-9 px-2.5 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-mono-num text-slate-700"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    void navigator.clipboard?.writeText(mpTestPixResult.qrCode);
                                    onNotify('ok', 'Código PIX de teste copiado!');
                                  }}
                                  className="h-9 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1 shrink-0"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                  Copiar PIX
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Rodapé claro: qual token está ativo de verdade agora */}
                  <div
                    className={`rounded-xl px-4 py-3 border-2 flex flex-wrap items-center justify-between gap-2 ${
                      (mpConfig?.mode ?? 'TESTE') === 'REAL'
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                        : 'bg-amber-50 border-amber-400 text-amber-950'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                          mpConfig?.activeTokenReady
                            ? (mpConfig?.mode ?? 'TESTE') === 'REAL'
                              ? 'bg-emerald-500'
                              : 'bg-amber-500'
                            : 'bg-red-500'
                        }`}
                      />
                      <span className="text-sm font-black tracking-tight">
                        Ativo agora:{' '}
                        {(mpConfig?.mode ?? 'TESTE') === 'REAL' ? 'PRODUÇÃO' : 'TESTE'}
                      </span>
                    </div>
                    <span className="text-xs font-extrabold font-mono-num">
                      {mpConfig?.activeTokenReady
                        ? `Token em uso: ${mpConfig.activeTokenMasked}`
                        : (mpConfig?.mode ?? 'TESTE') === 'REAL'
                        ? 'Nenhum token APP_USR- válido ativo'
                        : 'Nenhum token TEST- válido ativo'}
                    </span>
                  </div>
                </form>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Visualizar Senha ADM Salva */}
              <div className="bg-white border border-[#FFD6BA] rounded-xl p-5 space-y-4 shadow-xs">
                <div className="flex items-center gap-2.5 border-b border-orange-100 pb-3">
                  <div className="w-9 h-9 rounded-lg bg-[#FFF4EC] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-slate-900">
                      Senha Atual do ADM
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Login principal: {admPasswordEmail}
                    </p>
                  </div>
                </div>

                {admPasswordLoading ? (
                  <p className="text-xs text-slate-500">Carregando senha salva...</p>
                ) : (
                  <div className="space-y-3">
                    <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-slate-600 uppercase">
                          Senha salva do ADM
                        </p>
                        <p className="text-lg font-extrabold font-mono-num text-slate-900 tracking-wider mt-0.5 break-all">
                          {admPasswordValue
                            ? showAdmPassword
                              ? admPasswordValue
                              : '•'.repeat(Math.max(8, admPasswordValue.length))
                            : admPasswordConfigured
                            ? 'Configurada (redefina ao lado)'
                            : 'Não configurada'}
                        </p>
                      </div>
                      {admPasswordValue && (
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setShowAdmPassword((v) => !v)}
                            className="h-9 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5"
                          >
                            {showAdmPassword ? (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                Ocultar
                              </>
                            ) : (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                Ver senha
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (navigator.clipboard && admPasswordValue) {
                                void navigator.clipboard.writeText(admPasswordValue);
                                onNotify('ok', 'Senha do ADM copiada!');
                              }
                            }}
                            className="h-9 px-3 rounded-lg border border-orange-200 bg-white hover:bg-orange-50 text-slate-800 text-xs font-bold inline-flex items-center gap-1"
                          >
                            <Copy className="w-3.5 h-3.5 text-[#FF6A00]" />
                            Copiar
                          </button>
                        </div>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Esta senha funciona tanto para entrar no painel do ADM quanto para
                      liberar Financeiro, Pagar e Receber e exclusão de sócios.
                    </p>
                  </div>
                )}
              </div>

              {/* Trocar Senha ADM (salva direto no Firestore + opção de link Firebase) */}
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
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
                          newPassword: configNewAdmPwd,
                        }),
                      }),
                    'Senha do ADM atualizada com sucesso!'
                  );
                  if (ok) {
                    setConfigChangeEmailCode('');
                    setConfigChangeCodeSentMsg(null);
                    setConfigNewAdmPwd('');
                    setConfigConfirmAdmPwd('');
                    setAdmPasswordConfigured(true);
                    void loadAdmPasswordConfig();
                  }
                }}
                className="bg-white border border-[#FFD6BA] rounded-xl p-5 space-y-3.5 shadow-xs"
              >
                <div className="flex items-center gap-2.5 border-b border-orange-100 pb-3">
                  <div className="w-9 h-9 rounded-lg bg-[#FFF4EC] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-slate-900">
                      Trocar Senha do ADM
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Salva a nova senha master do Financeiro e Configurações direto no Firestore, ou envie o link de redefinição do login pelo Firebase.
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    type="button"
                    disabled={configChangeSendingCode}
                    onClick={async () => {
                      const targetEmail = (admPasswordEmail || 'beto.maced@gmail.com')
                        .trim()
                        .toLowerCase();
                      setConfigChangeSendingCode(true);
                      setConfigChangeCodeSentMsg(null);
                      try {
                        const { exists } = await checkRegisteredAccountForPasswordReset(
                          targetEmail,
                          'ADM'
                        );
                        if (!exists) {
                          onNotify('err', ACCOUNT_NOT_FOUND_FOR_RESET_MSG);
                          return;
                        }
                        await sendPasswordResetEmail(auth, targetEmail);
                        setConfigChangeCodeSentMsg(
                          `Link para redefinir senha enviado para ${targetEmail}. Abra o link recebido no seu e-mail (ou spam) para criar uma nova senha.`
                        );
                      } catch {
                        onNotify(
                          'err',
                          'Não foi possível enviar o link de redefinição de senha pelo Firebase.'
                        );
                      } finally {
                        setConfigChangeSendingCode(false);
                      }
                    }}
                    className="w-full h-9 rounded-lg border border-[#FFD6BA] bg-[#FFF4EC] hover:bg-[#FFE8D6] text-[#FF6A00] text-xs font-extrabold disabled:opacity-50"
                  >
                    {configChangeSendingCode
                      ? 'Enviando link...'
                      : 'Enviar link de redefinição de senha (Firebase)'}
                  </button>
                  {configChangeCodeSentMsg && (
                    <p className="text-[11px] font-bold text-emerald-700">
                      {configChangeCodeSentMsg}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Nova Senha do ADM (mín. 8 caracteres, letras e números) *
                  </label>
                  <PasswordInput
                    required
                    minLength={8}
                    value={configNewAdmPwd}
                    onChange={(e) => setConfigNewAdmPwd(e.target.value)}
                    placeholder="Mín. 8 caracteres com letras e números"
                    className="w-full h-9 px-3 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Confirmar Nova Senha *
                  </label>
                  <PasswordInput
                    required
                    minLength={8}
                    value={configConfirmAdmPwd}
                    onChange={(e) => setConfigConfirmAdmPwd(e.target.value)}
                    placeholder="Repita a nova senha..."
                    className="w-full h-9 px-3 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isWorking}
                  className="w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-50"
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

            {/* Limpeza geral de usuários e CPFs (manter apenas ADM) */}
            <div className="bg-white border-2 border-red-200 rounded-2xl p-5 space-y-3 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <h2 className="text-sm font-extrabold text-red-700 flex items-center gap-1.5">
                    <Trash2 className="w-4 h-4" />
                    Limpar todos os usuários e CPFs (manter apenas o ADM)
                  </h2>
                  <p className="text-xs text-slate-600">
                    Apaga definitivamente do Firestore todos os Clientes, Entregadores, Lojas, Colaboradores, Sócios, pedidos antigos e CPFs cadastrados, mantendo apenas a conta do ADM e as configurações do sistema.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPurgeUsersConfirmText('');
                    setPurgeUsersError(null);
                    setPurgeUsersResult(null);
                    setPurgeUsersModalOpen(true);
                  }}
                  className="h-10 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Limpar usuários e CPFs agora
                </button>
              </div>
            </div>
              </>
            )}
          </div>
        )}
      </section>

      {/* =================================================================== */}
      {/* MODALS & POPOVERS                                                   */}
      {/* =================================================================== */}

      {/* Meu Perfil ADM Modal */}
      {profileModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="max-w-sm w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl">
            <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between">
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
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
            <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between shrink-0">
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
                        comissaoPct: Number(newLoja.comissaoPct) || 5,
                        usaEntregadorProprio:
                          newLoja.categoria === 'Água e Gás'
                            ? true
                            : newLoja.usaEntregadorProprio,
                        planoMensalista: newLoja.planoMensalista,
                      }),
                    }),
                  'Loja cadastrada com sucesso! Já liberada para entrar com e-mail e senha.'
                );
                if (res) {
                  setAddLojaOpen(false);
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
                    comissaoPct: '5',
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
                        ...(nextCat === 'Água e Gás'
                          ? { usaEntregadorProprio: true, comissaoPct: '4.7' }
                          : {}),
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
                    onCepResolved={(r) =>
                      setNewLoja((f) => ({ ...f, cidade: r.cidade || f.cidade }))
                    }
                    placeholder="Rua, número, bairro e cidade"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Taxa da Loja (%)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    max="50"
                    value={newLoja.comissaoPct}
                    onChange={(e) =>
                      setNewLoja((f) => ({ ...f, comissaoPct: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-1 text-xs font-bold text-slate-700">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={
                      newLoja.categoria === 'Água e Gás'
                        ? true
                        : newLoja.usaEntregadorProprio
                    }
                    disabled={newLoja.categoria === 'Água e Gás'}
                    onChange={(e) =>
                      setNewLoja((f) => ({
                        ...f,
                        usaEntregadorProprio: e.target.checked,
                      }))
                    }
                    className="accent-[#FF6A00]"
                  />
                  {newLoja.categoria === 'Água e Gás'
                    ? 'Entrega própria obrigatória (Água e Gás · comissão 4,5%)'
                    : 'Usa entregador próprio'}
                </label>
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
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl">
            <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs font-bold text-white/85">Engrenagem da Loja</p>
                <h3 className="text-sm font-extrabold truncate">
                  {activeGearLoja.nome}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLojaGearId(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3">
              {lojaGearMode === 'MENU' && (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setLojaGearMode('TAXAS')}
                    className="w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center justify-between"
                  >
                    <span>Editar taxas da loja (os 5%)</span>
                    <span className="font-mono-num text-[#FF6A00]">
                      {Number(activeGearLoja.comissaoPct || 5)}%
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
                    className="w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2"
                  >
                    <KeyRound className="w-4 h-4 text-[#FF6A00]" />
                    Gerar senha provisória para o lojista
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      openAdmPwdPrompt({
                        title: `Pagar e Receber — ${activeGearLoja.nome}`,
                        subtitle:
                          'Informe a senha do ADM para abrir os valores a pagar e receber.',
                        confirmLabel: 'Abrir Financeiro da Loja',
                        onConfirm: async (pwd) => {
                          await apiFetch('/api/adm/verify-password', {
                            method: 'POST',
                            body: JSON.stringify({ password: pwd }),
                          });
                          setLojaFinanceUnlockedPwd(pwd);
                          setLojaGearMode('FINANCEIRO');
                        },
                      });
                    }}
                    className="w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-[#FF6A00]" />
                      Pagar e Receber
                    </span>
                    <span className="text-[11px] text-slate-500">Exige senha ADM</span>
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
                    onClick={async () => {
                      const ok = await runAdmCall(
                        () =>
                          apiFetch(`/api/lojas/${activeGearLoja.id}`, {
                            method: 'DELETE',
                          }),
                        `Loja ${activeGearLoja.nome} excluída.`
                      );
                      if (ok) setLojaGearId(null);
                    }}
                    className="w-full h-10 px-3.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-left text-xs font-extrabold text-red-700 flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Excluir loja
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
                            comissaoPct: Number(lojaTaxInput),
                            cidade: lojaCidadeInput.trim(),
                            estado: lojaEstadoInput.trim().toUpperCase(),
                          }),
                        }),
                      'Taxas e localização da loja atualizadas!'
                    );
                    if (ok) setLojaGearMode('MENU');
                  }}
                  className="space-y-3"
                >
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Taxa da Loja (% sobre vendas)
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max="50"
                      required
                      value={lojaTaxInput}
                      onChange={(e) => setLojaTaxInput(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
                    />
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
                    {isAiStudioEditMode() && (
                      <button
                        type="button"
                        onClick={() => setLojaGearMode('MENU')}
                        className="flex-1 h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-700"
                      >
                        Voltar
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={isWorking}
                      className="flex-1 h-9 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold"
                    >
                      Salvar Taxa
                    </button>
                  </div>
                </form>
              )}

              {lojaGearMode === 'FINANCEIRO' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                      <p className="text-[11px] font-bold text-emerald-800">
                        Tem para receber
                      </p>
                      <p className="text-lg font-extrabold font-mono-num text-emerald-900 mt-0.5">
                        {formatBRL(activeGearLoja.saldoReceber)}
                      </p>
                    </div>
                    <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                      <p className="text-[11px] font-bold text-red-800">
                        Deve ao BTMFood
                      </p>
                      <p className="text-lg font-extrabold font-mono-num text-red-900 mt-0.5">
                        {formatBRL(activeGearLoja.saldoDevedor ?? '0')}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Valor específico (opcional — deixe vazio para liquidar tudo)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={lojaSettleAmount}
                      onChange={(e) => setLojaSettleAmount(e.target.value)}
                      placeholder="Ex: 50.00"
                      className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={
                        isWorking || toCents(activeGearLoja.saldoReceber) <= 0
                      }
                      onClick={() =>
                        void runAdmCall(
                          () =>
                            apiFetch('/api/adm/finance/settle', {
                              method: 'POST',
                              body: JSON.stringify({
                                tipo: 'LOJA',
                                id: activeGearLoja.id,
                                action: 'PAGAR',
                                amount: lojaSettleAmount
                                  ? Number(lojaSettleAmount)
                                  : undefined,
                                admPassword: lojaFinanceUnlockedPwd,
                              }),
                            }),
                          `Repasse pago para ${activeGearLoja.nome}!`
                        )
                      }
                      className="h-9 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold disabled:opacity-40"
                    >
                      Pagar Loja
                    </button>
                    <button
                      type="button"
                      disabled={
                        isWorking || toCents(activeGearLoja.saldoDevedor ?? '0') <= 0
                      }
                      onClick={() =>
                        void runAdmCall(
                          () =>
                            apiFetch('/api/adm/finance/settle', {
                              method: 'POST',
                              body: JSON.stringify({
                                tipo: 'LOJA',
                                id: activeGearLoja.id,
                                action: 'RECEBER',
                                amount: lojaSettleAmount
                                  ? Number(lojaSettleAmount)
                                  : undefined,
                                admPassword: lojaFinanceUnlockedPwd,
                              }),
                            }),
                          `Recebimento de ${activeGearLoja.nome} baixado!`
                        )
                      }
                      className="h-9 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-40"
                    >
                      Receber da Loja
                    </button>
                  </div>

                  {isAiStudioEditMode() && (
                    <button
                      type="button"
                      onClick={() => setLojaGearMode('MENU')}
                      className="w-full h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-700"
                    >
                      Voltar
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Driver Modal */}
      {addDriverOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
            <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between shrink-0">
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

      {/* Remove Driver Modal */}
      {removeDriverOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[85vh] flex flex-col">
            <div className="bg-red-600 text-white px-5 py-3.5 flex items-center justify-between shrink-0">
              <span className="text-sm font-extrabold">REMOVER ENTREGADOR</span>
              <button
                type="button"
                onClick={() => setRemoveDriverOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto divide-y divide-slate-100">
              {data.entregadores.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">
                  Nenhum entregador cadastrado.
                </p>
              ) : (
                data.entregadores.map((ent) => (
                  <div
                    key={ent.id}
                    className="py-2.5 flex items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{ent.nome}</p>
                      <p className="text-[11px] text-slate-500 font-mono-num">
                        CPF: {ent.cpf} · {ent.cidade || '-'}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={isWorking}
                      onClick={() =>
                        void runAdmCall(
                          () =>
                            apiFetch(`/api/entregadores/${ent.id}`, {
                              method: 'DELETE',
                            }),
                          `Entregador ${ent.nome} removido.`
                        )
                      }
                      className="h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold"
                    >
                      Remover
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Finalize Order Modal (Destravar entregador) */}
      {finalizeOrderOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-white rounded-2xl border border-[#FFD6BA] overflow-hidden shadow-2xl max-h-[85vh] flex flex-col">
            <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between shrink-0">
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
                          {formatOrderStatusLabel(p.status)} · {formatBRL(p.valorTotal)}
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
                              }),
                            `Pedido #${p.id} finalizado e entregador liberado!`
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
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
            <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between shrink-0">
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
                      openAdmPwdPrompt({
                        title: `Pagar e Receber — ${activeGearDriver.nome}`,
                        subtitle:
                          'Informe a senha do ADM para abrir os valores a pagar e receber.',
                        confirmLabel: 'Abrir Financeiro do Entregador',
                        onConfirm: async (pwd) => {
                          await apiFetch('/api/adm/verify-password', {
                            method: 'POST',
                            body: JSON.stringify({ password: pwd }),
                          });
                          setDriverFinanceUnlockedPwd(pwd);
                          setDriverGearMode('FINANCEIRO');
                        },
                      });
                    }}
                    className="w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-[#FF6A00]" />
                      Pagar e Receber
                    </span>
                    <span className="text-[11px] text-slate-500">Exige senha ADM</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setEditDriverSaldoReceber(
                        Number(activeGearDriver.saldoReceber || 0).toFixed(2)
                      );
                      setEditDriverLiberadoReceber(
                        Number(activeGearDriver.totalPago || 0).toFixed(2)
                      );
                      setDriverGearMode('SALDO');
                    }}
                    className="w-full h-10 px-3.5 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FFEEE0] text-left text-xs font-extrabold text-[#B84700] flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-[#FF6A00]" />
                      Editar saldo
                    </span>
                    <span className="text-[11px] text-[#FF6A00]">Sempre exige senha ADM</span>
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
                    onClick={async () => {
                      const ok = await runAdmCall(
                        () =>
                          apiFetch(`/api/entregadores/${activeGearDriver.id}`, {
                            method: 'DELETE',
                          }),
                        `Entregador ${activeGearDriver.nome} excluído.`
                      );
                      if (ok) setDriverGearId(null);
                    }}
                    className="w-full h-10 px-3.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-left text-xs font-extrabold text-red-700 flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Excluir entregador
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
                    {isAiStudioEditMode() && (
                      <button
                        type="button"
                        onClick={() => setDriverGearMode('MENU')}
                        className="flex-1 h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-700"
                      >
                        Voltar
                      </button>
                    )}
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

              {driverGearMode === 'FINANCEIRO' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                      <p className="text-[11px] font-bold text-emerald-800">
                        Saldo a receber
                      </p>
                      <p className="text-lg font-extrabold font-mono-num text-emerald-900 mt-0.5">
                        {formatBRL(activeGearDriver.saldoReceber)}
                      </p>
                    </div>
                    <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3">
                      <p className="text-[11px] font-bold text-[#B84700]">
                        Liberado para receber
                      </p>
                      <p className="text-lg font-extrabold font-mono-num text-[#FF6A00] mt-0.5">
                        {formatBRL(activeGearDriver.totalPago)}
                      </p>
                    </div>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold text-red-800">
                        Deve ao BTMFood
                      </p>
                      <p className="text-base font-extrabold font-mono-num text-red-900">
                        {formatBRL(activeGearDriver.saldoDevedor ?? '0')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditDriverSaldoReceber(
                          Number(activeGearDriver.saldoReceber || 0).toFixed(2)
                        );
                        setEditDriverLiberadoReceber(
                          Number(activeGearDriver.totalPago || 0).toFixed(2)
                        );
                        setDriverGearMode('SALDO');
                      }}
                      className="h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <Lock className="w-3 h-3" />
                      Editar saldo
                    </button>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Valor específico (opcional — deixe vazio para liquidar tudo)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={driverSettleAmount}
                      onChange={(e) => setDriverSettleAmount(e.target.value)}
                      placeholder="Ex: 40.00"
                      className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={
                        isWorking || toCents(activeGearDriver.saldoReceber) <= 0
                      }
                      onClick={() =>
                        void runAdmCall(
                          () =>
                            apiFetch('/api/adm/finance/settle', {
                              method: 'POST',
                              body: JSON.stringify({
                                tipo: 'ENTREGADOR',
                                id: activeGearDriver.id,
                                action: 'PAGAR',
                                amount: driverSettleAmount
                                  ? Number(driverSettleAmount)
                                  : undefined,
                                admPassword: driverFinanceUnlockedPwd,
                              }),
                            }),
                          `Repasse pago para ${activeGearDriver.nome}!`
                        )
                      }
                      className="h-9 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold disabled:opacity-40"
                    >
                      Pagar Entregador
                    </button>
                    <button
                      type="button"
                      disabled={
                        isWorking ||
                        toCents(activeGearDriver.saldoDevedor ?? '0') <= 0
                      }
                      onClick={() =>
                        void runAdmCall(
                          () =>
                            apiFetch('/api/adm/finance/settle', {
                              method: 'POST',
                              body: JSON.stringify({
                                tipo: 'ENTREGADOR',
                                id: activeGearDriver.id,
                                action: 'RECEBER',
                                amount: driverSettleAmount
                                  ? Number(driverSettleAmount)
                                  : undefined,
                                admPassword: driverFinanceUnlockedPwd,
                              }),
                            }),
                          `Recebimento de ${activeGearDriver.nome} baixado!`
                        )
                      }
                      className="h-9 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-40"
                    >
                      Receber Dele
                    </button>
                  </div>

                  {isAiStudioEditMode() && (
                    <button
                      type="button"
                      onClick={() => setDriverGearMode('MENU')}
                      className="w-full h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-700"
                    >
                      Voltar
                    </button>
                  )}
                </div>
              )}

              {driverGearMode === 'SALDO' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const parsedSaldo = Number(
                      editDriverSaldoReceber.replace(',', '.')
                    );
                    const parsedLiberado = Number(
                      editDriverLiberadoReceber.replace(',', '.')
                    );
                    if (
                      !Number.isFinite(parsedSaldo) ||
                      parsedSaldo < 0 ||
                      !Number.isFinite(parsedLiberado) ||
                      parsedLiberado < 0
                    ) {
                      onNotify(
                        'err',
                        'Informe valores numéricos válidos (maiores ou iguais a zero).'
                      );
                      return;
                    }
                    openAdmPwdPrompt({
                      title: `Confirmar edição de saldo — ${activeGearDriver.nome}`,
                      subtitle: `Saldo a receber: ${formatBRL(parsedSaldo)} · Liberado para receber: ${formatBRL(parsedLiberado)}. Digite a senha do ADM para confirmar.`,
                      confirmLabel: 'Confirmar alteração de saldo',
                      onConfirm: async (admPassword) => {
                        await apiFetch(
                          `/api/adm/entregadores/${activeGearDriver.id}/saldo`,
                          {
                            method: 'POST',
                            body: JSON.stringify({
                              saldoReceber: parsedSaldo,
                              liberadoReceber: parsedLiberado,
                              admPassword,
                            }),
                          }
                        );
                        await onRefresh();
                        onNotify(
                          'ok',
                          `Saldo de ${activeGearDriver.nome} atualizado com sucesso!`
                        );
                        setDriverGearMode('MENU');
                      },
                    });
                  }}
                  className="space-y-3"
                >
                  <div className="rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] p-3 text-[11px] text-[#7A2E00] flex items-start gap-2">
                    <Lock className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                    <span>
                      Por segurança, <strong>toda alteração de saldo</strong> solicita a senha do ADM antes de salvar.
                    </span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Saldo a receber (R$)
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      required
                      value={editDriverSaldoReceber}
                      onChange={(e) =>
                        setEditDriverSaldoReceber(
                          e.target.value.replace(/[^0-9.,]/g, '')
                        )
                      }
                      placeholder="0.00"
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Liberado para receber (R$)
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      required
                      value={editDriverLiberadoReceber}
                      onChange={(e) =>
                        setEditDriverLiberadoReceber(
                          e.target.value.replace(/[^0-9.,]/g, '')
                        )
                      }
                      placeholder="0.00"
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>

                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setDriverGearMode('MENU')}
                      className="h-10 px-4 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                    >
                      Voltar
                    </button>
                    <button
                      type="submit"
                      disabled={isWorking}
                      className="flex-1 h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      Salvar saldo (pede senha ADM)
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
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[88vh] flex flex-col">
            <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between shrink-0">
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
                              <span>{formatOrderStatusLabel(p.status)}</span>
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
                  {isAiStudioEditMode() && (
                    <button
                      type="button"
                      onClick={() => setClientGearMode('MENU')}
                      className="w-full h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-700"
                    >
                      Voltar
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Client Personal Coupon Modal */}
      {clientCouponTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl">
            <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between">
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
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl">
            <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between">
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
                {ADM_SIDEBAR_TABS.filter((tab) => tab !== 'Configurações').map((tab) => (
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
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl">
            <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between">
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
        <div className="fixed inset-0 z-50 bg-slate-900/55 flex items-center justify-center p-4">
          <div className="max-w-sm w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl">
            <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between">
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
                  <strong>Financeiro</strong> primeiro para criar sua senha.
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
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="max-w-sm w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl">
            <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between">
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
        <div className="fixed inset-0 z-50 bg-slate-900/55 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-[#FFD6BA] overflow-hidden shadow-2xl">
            <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between">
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
        <div className="fixed inset-0 z-50 bg-slate-900/55 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-[#FFD6BA] overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
            <div className="bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between shrink-0">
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

      {/* ======================== MODAL: EXCLUIR CLIENTE (CONFIRMAÇÃO + SENHA ADM) ======================== */}
      {deleteClientTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-red-200 overflow-hidden apk-modal-card">
            <div className="px-5 py-4 bg-red-600 text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold">Excluir Cliente</h3>
                  <p className="text-[11px] text-white/90 truncate">
                    {deleteClientTarget.nome} · CPF: {deleteClientTarget.cpf || 'Sem CPF'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={deleteClientBusy}
                onClick={() => {
                  setDeleteClientTarget(null);
                  setDeleteClientPwd('');
                  setDeleteClientError(null);
                }}
                className="p-1.5 rounded-lg hover:bg-white/15 shrink-0 disabled:opacity-40"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setDeleteClientError(null);
                if (!deleteClientPwd.trim()) {
                  setDeleteClientError('Digite a senha do ADM para confirmar a exclusão.');
                  return;
                }
                setDeleteClientBusy(true);
                try {
                  await apiFetch(`/api/clientes/${deleteClientTarget.id}`, {
                    method: 'DELETE',
                    headers: {
                      'X-Adm-Password': deleteClientPwd,
                      'X-Confirm-Delete': 'true',
                    },
                    body: JSON.stringify({
                      admPassword: deleteClientPwd,
                      confirmDelete: true,
                    }),
                  });
                  const removedName = deleteClientTarget.nome;
                  setDeleteClientTarget(null);
                  setDeleteClientPwd('');
                  setDeleteClientError(null);
                  writePersistentBootstrapCache(null);
                  await onRefresh();
                  onNotify(
                    'ok',
                    `Cliente ${removedName} excluído definitivamente do banco! O CPF está livre para um novo cadastro no App Cliente.`
                  );
                } catch (err: unknown) {
                  setDeleteClientError(
                    err instanceof Error ? err.message : 'Senha incorreta.'
                  );
                } finally {
                  setDeleteClientBusy(false);
                }
              }}
              className="p-5 space-y-4 apk-modal-scroll"
            >
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 space-y-1.5">
                <p className="text-sm font-extrabold text-red-900 leading-snug">
                  Tem certeza que quer excluir esse cliente? Isso vai apagar o CPF e ele vai poder fazer outro cadastro no App Cliente
                </p>
                <p className="text-xs text-red-700 font-semibold">
                  Cliente: <strong>{deleteClientTarget.nome}</strong> · CPF:{' '}
                  <span className="font-mono-num">{deleteClientTarget.cpf || '—'}</span>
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
                  value={deleteClientPwd}
                  onChange={(e) => {
                    setDeleteClientPwd(e.target.value);
                    if (deleteClientError) setDeleteClientError(null);
                  }}
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-red-500"
                />
              </div>

              {deleteClientError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                  {deleteClientError}
                </div>
              )}

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={deleteClientBusy}
                  onClick={() => {
                    setDeleteClientTarget(null);
                    setDeleteClientPwd('');
                    setDeleteClientError(null);
                  }}
                  className="flex-1 h-11 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={deleteClientBusy || !deleteClientPwd.trim()}
                  className="flex-1 h-11 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-40 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {deleteClientBusy ? 'Excluindo...' : 'Confirmar Exclusão'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Limpar todos os usuários e CPFs (deixar apenas ADM) */}
      {purgeUsersModalOpen && isMainAdmin && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-3 sm:p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border-2 border-red-300 shadow-2xl apk-modal-card">
            <div className="bg-red-600 text-white px-5 py-3.5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <Trash2 className="w-4 h-4 shrink-0" />
                <span className="text-sm font-extrabold truncate">
                  Limpar todos os usuários e CPFs
                </span>
              </div>
              <button
                type="button"
                disabled={purgeUsersBusy}
                onClick={() => setPurgeUsersModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 apk-modal-scroll">
              {purgeUsersResult ? (
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                    <p className="text-sm font-extrabold text-emerald-900">
                      Limpeza concluída! Apenas o ADM foi mantido no Firestore.
                    </p>
                    <p className="text-xs text-emerald-800">
                      Total de registros removidos: <strong>{purgeUsersResult.totalRemoved}</strong>
                    </p>
                    <p className="text-[11px] text-emerald-700">
                      Clientes: {purgeUsersResult.breakdown.clientes ?? 0} · Entregadores:{' '}
                      {purgeUsersResult.breakdown.entregadores ?? 0} · Lojas:{' '}
                      {purgeUsersResult.breakdown.lojas ?? 0} · Colaboradores:{' '}
                      {purgeUsersResult.breakdown.colaboradores ?? 0} · Sócios:{' '}
                      {purgeUsersResult.breakdown.socios ?? 0}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 space-y-1">
                    <p className="font-extrabold">
                      E os logins de e-mail/senha no Firebase Authentication?
                    </p>
                    <p>
                      Por segurança do Firebase, o navegador não pode apagar logins de terceiros no Authentication. Para remover também os e-mails antigos do Authentication (deixando só o ADM), abra o{' '}
                      <a
                        href="https://console.firebase.google.com/project/btm21-a163c/authentication/users"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-extrabold text-[#FF6A00]"
                      >
                        Firebase Console → Authentication → Users
                      </a>
                      .
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPurgeUsersModalOpen(false)}
                    className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold"
                  >
                    Fechar
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (purgeUsersConfirmText.trim().toUpperCase() !== 'LIMPAR') {
                      setPurgeUsersError('Digite LIMPAR para confirmar.');
                      return;
                    }
                    setPurgeUsersBusy(true);
                    setPurgeUsersError(null);
                    try {
                      const res = await apiFetch<{
                        ok: boolean;
                        totalRemoved: number;
                        breakdown: Record<string, number>;
                      }>('/api/adm/limpar-usuarios-e-cpfs', {
                        method: 'POST',
                      });
                      writePersistentBootstrapCache(null);
                      await onRefresh();
                      setPurgeUsersResult({
                        totalRemoved: res.totalRemoved ?? 0,
                        breakdown: res.breakdown ?? {},
                      });
                      onNotify(
                        'ok',
                        `Limpeza concluída! ${res.totalRemoved ?? 0} registros removidos — apenas o ADM foi mantido.`
                      );
                    } catch (err: unknown) {
                      setPurgeUsersError(
                        err instanceof Error
                          ? err.message
                          : 'Erro ao limpar usuários e CPFs no Firestore.'
                      );
                    } finally {
                      setPurgeUsersBusy(false);
                    }
                  }}
                  className="space-y-4"
                >
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 space-y-1.5 text-xs text-red-900">
                    <p className="font-extrabold text-sm">
                      Atenção: esta ação apaga TODOS os usuários e CPFs do banco!
                    </p>
                    <p>
                      Serão apagados do Firestore: <strong>Clientes, Entregadores, Lojas, Colaboradores, Sócios, todos os CPFs, históricos de senha e pedidos antigos</strong>.
                    </p>
                    <p className="font-extrabold text-emerald-800">
                      Apenas a conta do ADM e as configurações do sistema serão mantidas intactas.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                      Digite <span className="text-red-600">LIMPAR</span> para confirmar *
                    </label>
                    <input
                      type="text"
                      required
                      autoFocus
                      value={purgeUsersConfirmText}
                      onChange={(e) => {
                        setPurgeUsersConfirmText(e.target.value);
                        if (purgeUsersError) setPurgeUsersError(null);
                      }}
                      placeholder="LIMPAR"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm font-bold uppercase focus:outline-none focus:border-red-500"
                    />
                  </div>

                  {purgeUsersError && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                      {purgeUsersError}
                    </div>
                  )}

                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      disabled={purgeUsersBusy}
                      onClick={() => setPurgeUsersModalOpen(false)}
                      className="flex-1 h-11 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={
                        purgeUsersBusy ||
                        purgeUsersConfirmText.trim().toUpperCase() !== 'LIMPAR'
                      }
                      className="flex-1 h-11 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-40"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {purgeUsersBusy ? 'Limpando...' : 'Confirmar Limpeza'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
