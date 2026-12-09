import React, { Component, ErrorInfo, ReactNode, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import {
  ArrowLeft,
  BellRing,
  Bike,
  CheckCircle2,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  FileText,
  Home,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Mail,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Store,
  Upload,
  Wrench,
  X,
} from 'lucide-react';
import {
  AuthProvider,
  CustomPortalSessionInfo,
  useAuth,
} from './context/AuthContext.tsx';

// Carregamento sob demanda (code-splitting): cada portal carrega apenas o próprio código,
// deixando o carregamento inicial muito mais leve e mantendo a resposta imediata ao toque/teclado.
const AdmApp = lazy(() =>
  import('./components/AdmApp.tsx').then((m) => ({ default: m.AdmApp }))
);
const LojaApp = lazy(() =>
  import('./components/LojaApp.tsx').then((m) => ({ default: m.LojaApp }))
);
const ClienteApp = lazy(() =>
  import('./components/ClienteApp.tsx').then((m) => ({ default: m.ClienteApp }))
);
const EntregadorApp = lazy(() =>
  import('./components/EntregadorApp.tsx').then((m) => ({ default: m.EntregadorApp }))
);
const EntregadorFaceGate = lazy(() =>
  import('./components/EntregadorFaceGate.tsx').then((m) => ({ default: m.EntregadorFaceGate }))
);
const FaceCameraCapture = lazy(() =>
  import('./components/FaceCameraCapture.tsx').then((m) => ({ default: m.FaceCameraCapture }))
);
const SignatureReviewGate = lazy(() =>
  import('./components/SignatureReviewGate.tsx').then((m) => ({ default: m.SignatureReviewGate }))
);
const SupportModal = lazy(() =>
  import('./components/SupportModal.tsx').then((m) => ({ default: m.SupportModal }))
);
import { ClientFoodCarousel } from './components/ClientFoodCarousel.tsx';
import {
  AdmSupportMessagesModal,
  BirthDateAgeFields,
  ChangePasswordModal,
  FeedbackModal,
  GfoodBellAndMenu,
  PasswordInput,
  TermsChecklistBox,
} from './components/PortalChrome.tsx';
import {
  DeviceSecurityBlocker,
  FakeGpsModal,
} from './components/DeviceSecurityOverlays.tsx';
import { WeatherResponsibilityWarningBox } from './components/WeatherAccountabilityBanner.tsx';
import { PWAInstallButton } from './components/PWAInstallButton.tsx';
import { OfflineIndicator } from './components/OfflineIndicator.tsx';
import { CepAddressInput } from './components/CepAddressFields.tsx';
import { AddressPinMap, PinCoords } from './components/AddressPinMap.tsx';
import { OtpCodeInput } from './components/OtpCodeInput.tsx';
import { findPortalTargetByEmail } from './lib/firestore-api.ts';
import { isValidNonZeroCoords } from './lib/geo-validation.ts';
import {
  enableClientPushNotifications,
  getPushPermissionState,
  isLocalPushEnabled,
  markPushPromptAnswered,
  shouldShowFirstVisitPushPrompt,
  subscribeForegroundPushMessages,
  syncPushSubscriptionIfAllowed,
} from './lib/push-client.ts';
import {
  DeviceBlockIssue,
  GpsSample,
  evaluateGpsPositionForSpoofing,
  extractPositionMockFlag,
  getDeviceId,
  inspectDeviceSecurity,
  isFakeGpsBridgeActive,
} from './lib/device-security.ts';
import {
  downloadTermsPdf,
  readValidatedUploadFile,
} from './lib/termsPdf.ts';
import {
  isAiStudioEditMode,
  lockPortalNavigationHistory,
  reinforcePortalHistoryGuard,
  resetPortalNavigationHistory,
} from './lib/runtime-mode.ts';
import {
  applyOfflineQueueToBootstrap,
  enqueueOfflineAction,
  flushOfflineQueue,
  isNetworkUnavailableError,
  normalizeBootstrapData,
  readOfflineQueue,
  readPersistentBootstrapCache,
  writeCachedDriverSession,
  writeOfflineQueue,
  writePersistentBootstrapCache,
} from './lib/offline-sync.ts';
import {
  purgeAllBrowserCachesAndStorage,
  purgeBrowserStorageSync,
} from './lib/local-media-cache.ts';
import { syncDriverGpsToFirestore } from './lib/firestore-gps.ts';
import {
  setMaintenanceModeFirestore,
  subscribeMaintenanceModeFirestore,
} from './lib/firestore-maintenance.ts';
import {
  loadBootstrapFromFirestore,
  loadPublicCatalogFromFirestore,
} from './lib/firestore-bootstrap.ts';
import { checkHasAdmInFirestore } from './lib/firestore-adm.ts';
import {
  clearForcedPasswordResetState,
  getForcedPasswordResetState,
  hashPasswordForHistory,
  isPasswordReusedInHistory,
  PASSWORD_CANCELLED_ERROR,
  PASSWORD_REUSED_ERROR,
  savePasswordHashToFirestore,
  setUserPasswordResetRequiredFirestore,
} from './lib/firestore-password-history.ts';
import {
  ACCOUNT_NOT_FOUND_FOR_RESET_MSG,
  PASSWORD_RESET_LINK_SENT_MSG,
  setSuppressAutoSessionRestore,
} from './lib/firestore-account-lookup.ts';
import {
  confirmPasswordReset,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  verifyPasswordResetCode,
} from 'firebase/auth';
import { auth } from './lib/firebase.ts';
import {
  ALEGRE_ES_CENTER,
  AppMode,
  BootstrapData,
  ClientPricingQuote,
  Cliente,
  Pedido,
  BTMFOOD_ICON_ADM_URL,
  BTMFOOD_ICON_CLIENTE_URL,
  BTMFOOD_ICON_ENTREGADOR_URL,
  BTMFOOD_ICON_LOJA_URL,
  BTMFOOD_LOGO_URL,
  BTMFOOD_TERMO_CLIENTE,
  DRIVER_SIGNUP_VEHICLE_OPTIONS,
  DriverVehicleType,
  Entregador,
  EntregadorOrigem,
  Loja,
  STORE_CATEGORY_PRESETS,
  TERMS_CONFIG_KEY_CLIENTE,
  TERMS_CONFIG_KEY_ENTREGADOR,
  TERMS_CONFIG_KEY_LOJA,
  type SignatureReviewRecord,
  formatBRL,
  getDriverVehicleDisplayLabel,
  resolveTermsClauses,
  isOwnerBypassEmail,
  isValidCpf,
  isValidCpfOrCnpj,
  isValidEmail,
  maskCpf,
  maskCpfOrCnpj,
  setMoneyValuesHidden,
  stripDocumentDigits,
  validateAdultBirthDate,
  validateStrongPassword,
} from './types/btm.ts';

export type PortalMenuSignalType =
  | 'ADM_HOME'
  | 'PERFIL'
  | 'PEDIDOS'
  | 'ENDERECO'
  | 'MEU_VEICULO'
  | 'CARTOES'
  | 'FIDELIDADE'
  | 'SACOLA'
  | 'CHAT';
export interface PortalMenuSignal {
  type: PortalMenuSignalType;
  tick: number;
  pedidoId?: number;
}

interface PortalEntryMeta {
  id: AppMode;
  homeTitle: string;
  homeSubtitle: string;
  loginTitle: string;
  loginBadge: string;
  loginDescription: string;
  loginButton: string;
  headerLabel: string;
  appIconUrl: string;
  icon: React.ReactNode;
}

const PORTAL_ENTRIES: (PortalEntryMeta & {
  routePath: string;
  manifestUrl: string;
})[] = [
  {
    id: 'CLIENTE',
    homeTitle: 'BTM Food',
    homeSubtitle: 'Pedir comida e entregas na sua região',
    loginTitle: 'BTM Food',
    loginBadge: 'BTM FOOD',
    loginDescription:
      'Escolha restaurantes e supermercados próximos, pague com PIX, cartão ou saldo e acompanhe ao vivo.',
    loginButton: 'Entrar no BTM Food',
    headerLabel: '',
    appIconUrl: BTMFOOD_ICON_CLIENTE_URL,
    routePath: '/',
    manifestUrl: '/manifest-cliente.json',
    icon: <ShoppingBag className="w-4 h-4" />,
  },
  {
    id: 'LOJA',
    homeTitle: 'BTM Para seus Negócios',
    homeSubtitle: 'Receber pedidos, montar cardápio e gerenciar sua loja',
    loginTitle: 'BTM Para seus Negócios',
    loginBadge: 'BTM PARA SEUS NEGÓCIOS',
    loginDescription:
      'Receba novos pedidos em tempo real, configure seu cardápio e gerencie entregadores próprios ou do app.',
    loginButton: 'Entrar no BTM Para seus Negócios',
    headerLabel: '',
    appIconUrl: BTMFOOD_ICON_LOJA_URL,
    routePath: '/business',
    manifestUrl: '/manifest-negocios.json',
    icon: <Store className="w-4 h-4" />,
  },
  {
    id: 'ENTREGADOR',
    homeTitle: 'BTM para Entregador',
    homeSubtitle: 'Entregar pedidos próximos e acompanhar ganhos',
    loginTitle: 'BTM para Entregador',
    loginBadge: 'BTM PARA ENTREGADOR',
    loginDescription:
      'Ligue seu GPS real, receba pedidos compatíveis com seu veículo e finalize entregas com código de 4 dígitos.',
    loginButton: 'Entrar no BTM para Entregador',
    headerLabel: '',
    appIconUrl: BTMFOOD_ICON_ENTREGADOR_URL,
    routePath: '/delivery',
    manifestUrl: '/manifest-entregador.json',
    icon: <Bike className="w-4 h-4" />,
  },
  {
    id: 'ADM',
    homeTitle: 'BTM Área Administrativa',
    homeSubtitle: 'Gerenciar lojas, entregadores, taxas, cupons e operação',
    loginTitle: 'BTM Área Administrativa',
    loginBadge: 'BTM ÁREA ADMINISTRATIVA',
    loginDescription:
      'Controle completo da plataforma: aprovações, tabela de taxas, clima, cupons, sócios, chats e mapa ao vivo.',
    loginButton: 'Entrar na BTM Área Administrativa',
    headerLabel: '',
    appIconUrl: BTMFOOD_ICON_ADM_URL,
    routePath: '/admin',
    manifestUrl: '/manifest-adm.json',
    icon: <LayoutDashboard className="w-4 h-4" />,
  },
];

function parseAppModeParam(value: string | null): AppMode | null {
  if (!value) return null;
  const upper = value.trim().toUpperCase();
  if (
    upper === 'CLIENTE' ||
    upper === 'LOJA' ||
    upper === 'ENTREGADOR' ||
    upper === 'ADM'
  ) {
    return upper;
  }
  if (upper === 'BUSINESS' || upper === 'NEGOCIOS' || upper === 'NEGÓCIOS') return 'LOJA';
  if (upper === 'DELIVERY') return 'ENTREGADOR';
  if (upper === 'ADMIN') return 'ADM';
  return null;
}

function getAppRoutePath(mode: AppMode): string {
  return PORTAL_ENTRIES.find((p) => p.id === mode)?.routePath ?? '/';
}

function resolveDedicatedAppFromLocation(): {
  app: AppMode | null;
  isLauncher: boolean;
} {
  if (typeof window === 'undefined') {
    return { app: 'CLIENTE', isLauncher: false };
  }
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (path === '/apps') {
    return { app: null, isLauncher: true };
  }
  if (path === '/business' || path === '/negocios' || path === '/loja') {
    return { app: 'LOJA', isLauncher: false };
  }
  if (path === '/delivery' || path === '/entregador') {
    return { app: 'ENTREGADOR', isLauncher: false };
  }
  if (path === '/adm' || path === '/admin') {
    return { app: 'ADM', isLauncher: false };
  }
  if (path === '/cliente') {
    return { app: 'CLIENTE', isLauncher: false };
  }
  if (
    path.includes('manutencao') ||
    path.includes('maintenance')
  ) {
    window.history.replaceState({}, '', '/');
    return { app: 'CLIENTE', isLauncher: false };
  }
  const params = new URLSearchParams(window.location.search);
  if (params.has('manutencao') || params.has('maintenance')) {
    params.delete('manutencao');
    params.delete('maintenance');
    const cleanSearch = params.toString();
    window.history.replaceState(
      {},
      '',
      `${window.location.pathname}${cleanSearch ? `?${cleanSearch}` : ''}`
    );
  }
  const queryApp = parseAppModeParam(params.get('app'));
  if (queryApp) {
    return { app: queryApp, isLauncher: false };
  }
  return { app: 'CLIENTE', isLauncher: false };
}

const EMPTY_BOOTSTRAP_FALLBACK: BootstrapData = {
  lojas: [],
  entregadores: [],
  entregadorLogins: [],
  clientes: [],
  colaboradores: [],
  pedidos: [],
  pedidoMensagens: [],
  cupons: [],
  notificacoes: [],
  feedbacks: [],
  socios: [],
  registros: [],
  configuracoes: [],
  chamadosSuporte: [],
};

const BtmfoodWorkspace: React.FC = () => {
  const {
    user,
    customSession,
    isAuthenticated,
    loading,
    authError,
    antiHackLockout,
    isEmailConfirmed,
    clearAuthError,
    portalLogin,
    portalGoogleLogin,
    portalSignup,
    createFirstAdmAccount,
    applyCustomPortalSession,
    sendPasswordReset,
    refreshVerificationStatus,
    setPortalScope,
    signOut,
    apiFetch,
  } = useAuth();

  const isEditMode = isAiStudioEditMode();
  const [dedicatedApp, setDedicatedApp] = useState<AppMode | null>(
    () => resolveDedicatedAppFromLocation().app
  );
  const [selectedPortal, setSelectedPortal] = useState<AppMode | null>(() => {
    const resolved = resolveDedicatedAppFromLocation();
    if (resolved.isLauncher) return null;
    if (
      resolved.app === 'LOJA' ||
      resolved.app === 'ENTREGADOR' ||
      resolved.app === 'ADM'
    ) {
      return resolved.app;
    }
    return null;
  });
  const [enteredPortal, setEnteredPortal] = useState<AppMode | null>(null);
  const pendingPortalRef = useRef<AppMode | null>(null);
  const [enteringSplashPortal, setEnteringSplashPortal] =
    useState<AppMode | null>(null);
  const enteringSplashTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (enteringSplashTimerRef.current !== null) {
        window.clearTimeout(enteringSplashTimerRef.current);
      }
    };
  }, []);

  const enterPortalWithSplash = useCallback((portal: AppMode) => {
    if (enteringSplashTimerRef.current !== null) {
      window.clearTimeout(enteringSplashTimerRef.current);
      enteringSplashTimerRef.current = null;
    }
    setDedicatedApp(portal);
    setShowPortalLauncher(false);
    setSelectedPortal(portal === 'CLIENTE' ? null : portal);
    setEnteringSplashPortal(null);
    setEnteredPortal(portal);
    lockPortalNavigationHistory(getAppRoutePath(portal), portal);
  }, []);
  const [data, setData] = useState<BootstrapData | null>(null);
  const [publicCatalogData, setPublicCatalogData] =
    useState<BootstrapData | null>(null);
  const [publicCatalogLoading, setPublicCatalogLoading] = useState(false);
  const [showPortalLauncher, setShowPortalLauncher] = useState<boolean>(
    () => resolveDedicatedAppFromLocation().isLauncher
  );
  const [fetching, setFetching] = useState(false);
  const [busy, setBusy] = useState(false);
  const [bootstrapError, setBootstrapError] = useState<string | null>(null);
  const [usingFallbackData, setUsingFallbackData] = useState(false);

  const activeRoutePortal: AppMode = dedicatedApp ?? 'CLIENTE';
  const lockedPortal: AppMode | null =
    isAuthenticated &&
    isEmailConfirmed &&
    customSession?.portal === activeRoutePortal
      ? enteredPortal ?? customSession.portal
      : null;

  // Mantém o escopo de sessão isolado por aplicativo individual (/, /cliente, /negocios, /entregador, /adm)
  useEffect(() => {
    setPortalScope(activeRoutePortal);
  }, [activeRoutePortal, setPortalScope]);

  // Limpa o histórico e ativa guarda do botão Voltar assim que o usuário entra no portal autenticado
  useEffect(() => {
    if (!lockedPortal) return;
    lockPortalNavigationHistory(getAppRoutePath(lockedPortal), lockedPortal);
  }, [lockedPortal]);

  // Navega para cada um dos 4 apps separados (/, /business, /delivery, /admin) ou /apps
  const navigateToSeparatedApp = useCallback(
    (target: AppMode | 'APPS') => {
      // No app publicado (fora do hub /apps), após fazer login o usuário não troca de tipo sem clicar em Sair
      if (
        !isEditMode &&
        !showPortalLauncher &&
        target !== 'APPS' &&
        isAuthenticated &&
        isEmailConfirmed &&
        customSession?.portal &&
        target !== customSession.portal
      ) {
        const current = customSession.portal;
        setDedicatedApp(current);
        setShowPortalLauncher(false);
        setSelectedPortal(current === 'CLIENTE' ? null : current);
        setEnteredPortal(current);
        lockPortalNavigationHistory(getAppRoutePath(current), current);
        return;
      }

      if (typeof window !== 'undefined') {
        const nextPath =
          target === 'APPS' ? '/apps' : getAppRoutePath(target);
        if (window.location.pathname !== nextPath || window.location.search) {
          if (isEditMode || showPortalLauncher || target === 'APPS') {
            window.history.pushState({}, '', nextPath);
          } else {
            window.history.replaceState({}, '', nextPath);
          }
        }
      }
      if (target === 'APPS') {
        setDedicatedApp(null);
        setShowPortalLauncher(true);
        setSelectedPortal(null);
        setEnteredPortal(null);
        return;
      }
      setDedicatedApp(target);
      setShowPortalLauncher(false);
      setPortalAuthView('login');
      setPortalFormError(null);
      setTermsAccepted(false);
      clearAuthError();
      if (target === 'CLIENTE') {
        setSelectedPortal(null);
        if (isAuthenticated && customSession?.portal === 'CLIENTE') {
          setEnteredPortal('CLIENTE');
        } else {
          setEnteredPortal(null);
        }
      } else {
        setSelectedPortal(target);
        if (isAuthenticated && customSession?.portal === target) {
          setEnteredPortal(target);
        } else {
          setEnteredPortal(null);
        }
      }
    },
    [clearAuthError, isAuthenticated, isEmailConfirmed, customSession?.portal, isEditMode, showPortalLauncher]
  );

  // Bloqueia botão Voltar do navegador/Android após login (e no app publicado impede voltar à tela de login ou trocar de tipo)
  useEffect(() => {
    const handlePopState = () => {
      if (lockedPortal) {
        const lockedPath = getAppRoutePath(lockedPortal);
        reinforcePortalHistoryGuard(lockedPath, lockedPortal);
        setDedicatedApp(lockedPortal);
        setShowPortalLauncher(false);
        setSelectedPortal(lockedPortal === 'CLIENTE' ? null : lockedPortal);
        setEnteredPortal(lockedPortal);
        return;
      }

      const resolved = resolveDedicatedAppFromLocation();
      if (!isEditMode && !resolved.isLauncher && !showPortalLauncher) {
        if (typeof window !== 'undefined' && window.history) {
          const currentPath =
            window.location.pathname + window.location.search;
          window.history.pushState({}, '', currentPath);
        }
        return;
      }
      setDedicatedApp(resolved.app);
      setShowPortalLauncher(resolved.isLauncher);
      if (resolved.isLauncher) {
        setSelectedPortal(null);
        setEnteredPortal(null);
      } else if (resolved.app && resolved.app !== 'CLIENTE') {
        setSelectedPortal(resolved.app);
        if (customSession?.portal !== resolved.app) {
          setEnteredPortal(null);
        }
      } else {
        setSelectedPortal(null);
        if (customSession?.portal === 'CLIENTE' && isAuthenticated) {
          setEnteredPortal('CLIENTE');
        } else {
          setEnteredPortal(null);
        }
      }
    };

    const handleAndroidBackButton = (ev: Event) => {
      if (lockedPortal || !isEditMode) {
        ev.preventDefault();
        ev.stopPropagation();
        if (lockedPortal) {
          reinforcePortalHistoryGuard(
            getAppRoutePath(lockedPortal),
            lockedPortal
          );
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    document.addEventListener('backbutton', handleAndroidBackButton, false);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('backbutton', handleAndroidBackButton, false);
    };
  }, [customSession?.portal, isAuthenticated, isEditMode, lockedPortal, showPortalLauncher]);

  // Atualiza título da aba, ícone e manifest PWA para cada um dos 4 apps separados
  useEffect(() => {
    const activeAppMode: AppMode | null =
      enteredPortal ?? selectedPortal ?? dedicatedApp ?? null;
    const meta = activeAppMode
      ? PORTAL_ENTRIES.find((p) => p.id === activeAppMode) ?? null
      : null;

    document.title = meta ? meta.homeTitle : 'BTM Food';

    const iconHref =
      meta && meta.id !== 'CLIENTE' ? meta.appIconUrl : '/icon-512.png?v=20261206d';
    document
      .querySelectorAll<HTMLLinkElement>('link[rel="icon"], link[rel="shortcut icon"]')
      .forEach((el) => {
        if (meta && meta.id !== 'CLIENTE') {
          el.href = iconHref;
        } else if (el.rel === 'shortcut icon') {
          el.href = '/favicon.ico?v=20261206d';
        } else if (el.getAttribute('sizes') === '192x192') {
          el.href = '/icon-192.png?v=20261206d';
        } else {
          el.href = '/icon-512.png?v=20261206d';
        }
      });
    const appleIcon = document.querySelector<HTMLLinkElement>(
      'link[rel="apple-touch-icon"]'
    );
    if (appleIcon) {
      appleIcon.href =
        meta && meta.id !== 'CLIENTE' ? iconHref : '/apple-touch-icon.png?v=20261206d';
    }

    if (meta) {
      const currentPath =
        typeof window !== 'undefined'
          ? window.location.pathname.replace(/\/+$/, '').toLowerCase()
          : '';
      const resolvedManifestUrl =
        meta.id === 'CLIENTE' && currentPath === '/cliente'
          ? '/manifest-cliente.json'
          : meta.manifestUrl;
      let manifestLink = document.querySelector<HTMLLinkElement>(
        'link[rel="manifest"]'
      );
      if (!manifestLink) {
        manifestLink = document.createElement('link');
        manifestLink.rel = 'manifest';
        document.head.appendChild(manifestLink);
      }
      if (manifestLink.getAttribute('href') !== resolvedManifestUrl) {
        manifestLink.setAttribute('href', resolvedManifestUrl);
      }
    }
  }, [enteredPortal, selectedPortal, dedicatedApp]);

  // Chrome & menu signals across portals
  const [menuSignal, setMenuSignal] = useState<PortalMenuSignal | null>(null);
  const [moneyHiddenByPortal, setMoneyHiddenByPortal] = useState<
    Record<'CLIENTE' | 'LOJA' | 'ENTREGADOR', boolean>
  >(() => {
    const readFlag = (key: string) => {
      try {
        return typeof window !== 'undefined' && window.localStorage.getItem(key) === '1';
      } catch {
        return false;
      }
    };
    return {
      CLIENTE: readFlag('btm_hide_money_CLIENTE'),
      LOJA: readFlag('btm_hide_money_LOJA'),
      ENTREGADOR: readFlag('btm_hide_money_ENTREGADOR'),
    };
  });
  const toggleMoneyPrivacy = useCallback((portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR') => {
    setMoneyHiddenByPortal((prev) => {
      const nextVal = !prev[portal];
      try {
        window.localStorage.setItem(`btm_hide_money_${portal}`, nextVal ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      return { ...prev, [portal]: nextVal };
    });
  }, []);
  const [clientCartSummary, setClientCartSummary] = useState<{
    itemCount: number;
    total: number;
  }>({ itemCount: 0, total: 0 });
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [admSupportModalOpen, setAdmSupportModalOpen] = useState(false);
  const [supportModal, setSupportModal] = useState<{
    open: boolean;
    origem: 'ENTREGADOR' | 'LOJA' | 'CLIENTE';
    nome: string;
  }>({ open: false, origem: 'CLIENTE', nome: '' });

  const [autoMoveOnline, setAutoMoveOnline] = useState(false);
  const [simulatingGpsForId, setSimulatingGpsForId] = useState<number | null>(
    null
  );
  const [toast, setToast] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [pendingDeepLinkOrderId, setPendingDeepLinkOrderId] = useState<
    number | null
  >(() => {
    try {
      const raw = new URLSearchParams(window.location.search).get('pedido');
      const parsed = raw ? Number(raw) : NaN;
      return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
    } catch {
      return null;
    }
  });
  const [showPushPrompt, setShowPushPrompt] = useState(false);
  const [pushPromptBusy, setPushPromptBusy] = useState(false);
  const [editAppSwitcherOpen, setEditAppSwitcherOpen] = useState(false);
  const editAppSwitcherRef = useRef<HTMLDivElement | null>(null);

  // Auth views per portal
  const [portalAuthView, setPortalAuthView] = useState<
    'login' | 'cadastro' | 'esqueci' | 'cpf_existe' | 'cpf_excluir_confirm' | 'first_adm'
  >('login');
  const [admSubMode, setAdmSubMode] = useState<'ADMINISTRATIVO' | 'COLABORADOR'>(
    'ADMINISTRATIVO'
  );
  const [needsFirstAdmSetup, setNeedsFirstAdmSetup] = useState(false);
  const [firstAdmEmail, setFirstAdmEmail] = useState('beto.maced@gmail.com');
  const [firstAdmPassword, setFirstAdmPassword] = useState('');
  const [firstAdmConfirmPassword, setFirstAdmConfirmPassword] = useState('');
  const [firstAdmBirthDate, setFirstAdmBirthDate] = useState('');
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [forcedResetTick, setForcedResetTick] = useState(0);
  const [inAppResetOobCode, setInAppResetOobCode] = useState<string | null>(
    null
  );
  const [inAppResetEmail, setInAppResetEmail] = useState<string>('');
  const [inAppResetNewPassword, setInAppResetNewPassword] = useState('');
  const [inAppResetConfirmPassword, setInAppResetConfirmPassword] =
    useState('');
  const [inAppResetBusy, setInAppResetBusy] = useState(false);
  const [inAppResetError, setInAppResetError] = useState<string | null>(null);
  const [inAppResetDone, setInAppResetDone] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Detecta link de redefinição de senha do Firebase (?mode=resetPassword&oobCode=...) dentro do app
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode');
    const oobCode = params.get('oobCode');
    if (mode !== 'resetPassword' || !oobCode) return;
    let active = true;
    setInAppResetBusy(true);
    setInAppResetError(null);
    void verifyPasswordResetCode(auth, oobCode)
      .then((email) => {
        if (!active) return;
        setInAppResetOobCode(oobCode);
        setInAppResetEmail(email.trim().toLowerCase());
      })
      .catch(() => {
        if (!active) return;
        setInAppResetOobCode(null);
        setInAppResetError(
          'Este link de redefinição de senha é inválido ou expirou. Solicite um novo link por e-mail.'
        );
      })
      .finally(() => {
        if (active) setInAppResetBusy(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleInAppOobPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inAppResetOobCode || !inAppResetEmail) return;
    setInAppResetError(null);

    if (inAppResetNewPassword.length < 6) {
      setInAppResetError('A nova senha deve ter no mínimo 6 caracteres.');
      return;
    }
    if (inAppResetNewPassword !== inAppResetConfirmPassword) {
      setInAppResetError('As duas senhas digitadas não conferem.');
      return;
    }

    setInAppResetBusy(true);
    try {
      const candidateHash = await hashPasswordForHistory(
        inAppResetEmail,
        inAppResetNewPassword
      );
      const reusedLocal = await isPasswordReusedInHistory({
        uid: auth.currentUser?.uid ?? null,
        email: inAppResetEmail,
        passwordHash: candidateHash,
      });
      if (reusedLocal) {
        setInAppResetError(PASSWORD_REUSED_ERROR);
        return;
      }

      await confirmPasswordReset(auth, inAppResetOobCode, inAppResetNewPassword);

      // Autentica brevemente com restauração de sessão bloqueada apenas para sincronizar histórico e limpar qualquer flag antiga de reset
      setSuppressAutoSessionRestore(true);
      try {
        const cred = await signInWithEmailAndPassword(
          auth,
          inAppResetEmail,
          inAppResetNewPassword
        );
        await savePasswordHashToFirestore(
          cred.user.uid,
          inAppResetEmail,
          candidateHash
        );
        await setUserPasswordResetRequiredFirestore(
          cred.user.uid,
          inAppResetEmail,
          false,
          true
        );
        await firebaseSignOut(auth).catch(() => {});
      } catch {
        // O login seguinte sincroniza o histórico normalmente
      } finally {
        setSuppressAutoSessionRestore(false);
      }

      clearForcedPasswordResetState(inAppResetEmail);
      setForcedResetTick((t) => t + 1);
      setLoginIdentifier(inAppResetEmail);
      setLoginPassword('');
      setInAppResetDone(true);
      setInAppResetNewPassword('');
      setInAppResetConfirmPassword('');
      if (typeof window !== 'undefined') {
        const cleanUrl = window.location.pathname || '/';
        window.history.replaceState({}, '', cleanUrl);
      }
    } catch {
      setInAppResetError(
        'Não foi possível redefinir a senha. O link pode ter expirado — solicite um novo por e-mail.'
      );
    } finally {
      setInAppResetBusy(false);
    }
  };
  const [editableTerms, setEditableTerms] = useState<{
    cliente: string;
    loja: string;
    entregador: string;
  }>({ cliente: '', loja: '', entregador: '' });

  // Termos customizados são sincronizados automaticamente do Firestore em `data.configuracoes` abaixo.

  useEffect(() => {
    const cfgs = data?.configuracoes;
    if (!cfgs || cfgs.length === 0) return;
    const cli = cfgs.find((c) => c.chave === TERMS_CONFIG_KEY_CLIENTE)?.valor;
    const loj = cfgs.find((c) => c.chave === TERMS_CONFIG_KEY_LOJA)?.valor;
    const ent = cfgs.find((c) => c.chave === TERMS_CONFIG_KEY_ENTREGADOR)?.valor;
    if (cli !== undefined || loj !== undefined || ent !== undefined) {
      setEditableTerms((prev) => ({
        cliente: cli !== undefined ? cli : prev.cliente,
        loja: loj !== undefined ? loj : prev.loja,
        entregador: ent !== undefined ? ent : prev.entregador,
      }));
    }
  }, [data?.configuracoes]);

  // Password Recovery (general portals)
  const [resetEmail, setResetEmail] = useState('');
  const [resetStep, setResetStep] = useState<'request' | 'confirm'>('request');
  const [resetCode, setResetCode] = useState('');
  const [resetNewPassword, setResetNewPassword] = useState('');
  const [resetConfirmPassword, setResetConfirmPassword] = useState('');
  const [resetSentMsg, setResetSentMsg] = useState<string | null>(null);

  // CLIENTE CPF conflict, 6-digit Signup Email OTP & 3-step Email Password Recovery
  const [loginSuccessMsg, setLoginSuccessMsg] = useState<string | null>(null);
  const [cpfConflictValue, setCpfConflictValue] = useState('');
  const [clienteResetStep, setClienteResetStep] = useState<
    'email' | 'code' | 'new_password'
  >('email');
  const [clienteResetCpf, setClienteResetCpf] = useState('');
  const [clienteResetEmail, setClienteResetEmail] = useState('');
  const [clienteResetAuthEmail, setClienteResetAuthEmail] = useState('');
  const [clienteResetCode, setClienteResetCode] = useState('');
  const [clienteResetToken, setClienteResetToken] = useState('');
  const [clienteResetNewPassword, setClienteResetNewPassword] = useState('');
  const [clienteResetConfirmPassword, setClienteResetConfirmPassword] =
    useState('');
  const [clienteResetCooldown, setClienteResetCooldown] = useState(0);
  const [clienteResetLocked, setClienteResetLocked] = useState(false);
  const [clienteResetBusy, setClienteResetBusy] = useState(false);
  const [clienteDeletingCpf, setClienteDeletingCpf] = useState(false);
  const [signupCpfDuplicateError, setSignupCpfDuplicateError] = useState<string | null>(null);
  const lastCheckedSignupCpfRef = useRef<string>('');

  // CLIENTE Cadastro: Verificação de e-mail com código de 6 números
  const [clienteSignupOtpSent, setClienteSignupOtpSent] = useState(false);
  const [clienteSignupOtpEmail, setClienteSignupOtpEmail] = useState('');
  const [clienteSignupOtpCode, setClienteSignupOtpCode] = useState('');
  const [clienteSignupOtpVerified, setClienteSignupOtpVerified] =
    useState(false);
  const [clienteSignupOtpToken, setClienteSignupOtpToken] = useState('');
  const [clienteSignupOtpCooldown, setClienteSignupOtpCooldown] = useState(0);
  const [clienteSignupOtpLocked, setClienteSignupOtpLocked] = useState(false);
  const [clienteSignupOtpBusy, setClienteSignupOtpBusy] = useState(false);
  const [clienteSignupOtpError, setClienteSignupOtpError] = useState<
    string | null
  >(null);
  const [clienteSignupOtpInfo, setClienteSignupOtpInfo] = useState<
    string | null
  >(null);

  useEffect(() => {
    if (clienteSignupOtpCooldown <= 0 && clienteResetCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setClienteSignupOtpCooldown((prev) => (prev > 0 ? prev - 1 : 0));
      setClienteResetCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [clienteSignupOtpCooldown > 0, clienteResetCooldown > 0]);

  // Signup form
  const [signupForm, setSignupForm] = useState({
    nome: '',
    proprietarioNome: '',
    email: '',
    confirmEmail: '',
    password: '',
    telefone: '',
    cpf: '',
    documento: '',
    dataNascimento: '',
    categoria: 'Delivery',
    categoriaOutro: '',
    endereco: '',
    cidade: '',
    estradaDeChao: false,
    cidadeCapital: false,
    chavePix: '',
    tipoVeiculo: 'MOTO' as DriverVehicleType,
    fotoRosto: '',
    logoDataUrl: '',
    logoNome: '',
    termoAssinadoDataUrl: '',
    termoAssinadoNome: '',
    rgIdentidadeDataUrl: '',
    rgIdentidadeNome: '',
    cnhArquivoDataUrl: '',
    cnhArquivoNome: '',
    crlvArquivoDataUrl: '',
    crlvArquivoNome: '',
  });
  const [signupPinCoords, setSignupPinCoords] =
    useState<PinCoords>(ALEGRE_ES_CENTER);
  const [signupPinConfirmed, setSignupPinConfirmed] = useState(false);
  const [signupPinSource, setSignupPinSource] = useState<
    'gps' | 'cep' | 'address' | 'pin' | null
  >(null);
  const [portalFormError, setPortalFormError] = useState<string | null>(null);
  const [portalSubmitting, setPortalSubmitting] = useState(false);
  const [googleLoginBusy, setGoogleLoginBusy] = useState(false);

  // Signature review status for LOJA & ENTREGADOR
  const [signatureReview, setSignatureReview] =
    useState<SignatureReviewRecord | null>(null);
  const [signatureReviewLoading, setSignatureReviewLoading] = useState(false);

  // Email verification gate
  const [gateOtpCode, setGateOtpCode] = useState('');
  const [gateError, setGateError] = useState<string | null>(null);
  const [gateInfo, setGateInfo] = useState<string | null>(null);
  const [gateBusy, setGateBusy] = useState(false);

  // Driver face session — NUNCA persistida entre recarregamentos (exige reconhecimento facial a cada login)
  const [entregadorFaceSessionOk, setEntregadorFaceSessionOk] =
    useState<boolean>(false);
  const [verifiedEntregadorId, setVerifiedEntregadorId] = useState<number | null>(
    null
  );
  const selfRegisteredEntregadorRef = useRef<number | null>(null);

  // Device security & offline sync
  const [deviceBlockIssue, setDeviceBlockIssue] =
    useState<DeviceBlockIssue | null>(() => inspectDeviceSecurity());
  const [fakeGpsModalOpen, setFakeGpsModalOpen] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [pendingSyncCount, setPendingSyncCount] = useState<number>(
    () => readOfflineQueue().length
  );

  const gpsWatchRef = useRef<{ entregadorId: number; watchId: number } | null>(
    null
  );
  const gpsHeartbeatRef = useRef<{
    entregadorId: number;
    intervalId: number;
  } | null>(null);
  const [gpsWarningMessage, setGpsWarningMessage] = useState<string | null>(
    null
  );
  const lastGpsPushRef = useRef<number>(0);
  const lastRealGpsSampleRef = useRef<GpsSample | null>(null);
  const lastLocalGpsRef = useRef<{ lat: number; lng: number } | null>(null);
  const hardwareGpsActiveRef = useRef<Record<number, number>>({});
  const simStepRef = useRef<number>(0);
  const silentFetchingRef = useRef<boolean>(false);
  const flushingOfflineRef = useRef<boolean>(false);
  const latestDataRef = useRef<BootstrapData | null>(null);

  const activeUserEmail = (customSession?.email || '').trim();
  const activeUserName = (customSession?.nome || '').trim();
  const [maintenanceMode, setMaintenanceMode] = useState<boolean>(false);
  const [maintenanceBusy, setMaintenanceBusy] = useState<boolean>(false);

  useEffect(() => {
    latestDataRef.current = data;
  }, [data]);

  const firebaseUid = user?.uid ?? null;

  useEffect(() => {
    if (loading || !firebaseUid) {
      setMaintenanceMode(false);
      return;
    }
    const unsubscribe = subscribeMaintenanceModeFirestore((active) => {
      setMaintenanceMode(active);
    });
    return () => {
      unsubscribe();
    };
  }, [loading, firebaseUid]);

  useEffect(() => {
    // Sempre limpa sessão salva do entregador no navegador — entregador nunca fica logado
    writeCachedDriverSession(null, false);
  }, []);

  const refreshSignatureReview = useCallback(async () => {
    if (
      !customSession ||
      (customSession.portal !== 'LOJA' &&
        customSession.portal !== 'ENTREGADOR') ||
      !customSession.targetId
    ) {
      setSignatureReview(null);
      return;
    }
    setSignatureReviewLoading(true);
    try {
      const review = await apiFetch<SignatureReviewRecord>(
        '/api/signature-review/me'
      );
      setSignatureReview(review);
    } catch {
      // keep existing review state on transient network glitch
    } finally {
      setSignatureReviewLoading(false);
    }
  }, [apiFetch, customSession]);

  useEffect(() => {
    if (
      (enteredPortal === 'LOJA' || enteredPortal === 'ENTREGADOR') &&
      customSession?.portal === enteredPortal &&
      isEmailConfirmed
    ) {
      void refreshSignatureReview();
    } else if (!customSession) {
      setSignatureReview(null);
    }
  }, [enteredPortal, customSession, isEmailConfirmed, refreshSignatureReview]);

  const notify = useCallback((type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 3600);
  }, []);

  const recheckDeviceSecurity = useCallback(() => {
    const issue = inspectDeviceSecurity();
    setDeviceBlockIssue(issue);
    return issue;
  }, []);

  useEffect(() => {
    const checkNow = () => {
      setDeviceBlockIssue(inspectDeviceSecurity());
    };
    checkNow();
    window.addEventListener('focus', checkNow);
    const onVis = () => {
      if (document.visibilityState === 'visible') checkNow();
    };
    document.addEventListener('visibilitychange', onVis);
    const intervalId = window.setInterval(checkNow, 5000);
    return () => {
      window.removeEventListener('focus', checkNow);
      document.removeEventListener('visibilitychange', onVis);
      window.clearInterval(intervalId);
    };
  }, []);

  const isAdmSessionAuthorized = customSession?.portal === 'ADM';
  const isCurrentPortalAuthorized = Boolean(
    customSession && enteredPortal && customSession.portal === enteredPortal
  );

  const resolvedBootstrapPortal: AppMode =
    customSession?.portal ?? 'CLIENTE';

  const forceEnterAdm = useCallback(() => {
    if (customSession?.portal !== 'ADM') return;
    const cached = readPersistentBootstrapCache();
    setData(
      cached
        ? applyOfflineQueueToBootstrap(cached, readOfflineQueue())
        : EMPTY_BOOTSTRAP_FALLBACK
    );
    setBootstrapError(null);
    setUsingFallbackData(false);
    setFetching(false);
  }, [customSession?.portal]);

  const bootstrapSeqRef = useRef<number>(0);

  const refreshAll = useCallback(async () => {
    if (!isAuthenticated || !isEmailConfirmed) return;
    const reqSeq = ++bootstrapSeqRef.current;
    setFetching(true);
    try {
      const payload = await loadBootstrapFromFirestore();
      if (reqSeq < bootstrapSeqRef.current) return;
      const normalized =
        normalizeBootstrapData(payload) ?? EMPTY_BOOTSTRAP_FALLBACK;
      const merged = applyOfflineQueueToBootstrap(normalized, readOfflineQueue());
      setData(merged);
      setBootstrapError(null);
      setUsingFallbackData(false);
      writePersistentBootstrapCache(merged);
    } catch {
      if (reqSeq < bootstrapSeqRef.current) return;
      const cached = readPersistentBootstrapCache();
      setData(
        cached
          ? applyOfflineQueueToBootstrap(cached, readOfflineQueue())
          : EMPTY_BOOTSTRAP_FALLBACK
      );
      setBootstrapError(null);
      setUsingFallbackData(false);
    } finally {
      setFetching(false);
    }
  }, [isAuthenticated, isEmailConfirmed]);

  const reloadDataWithFreshToken = useCallback(async () => {
    await refreshAll();
  }, [refreshAll]);

  const silentRefresh = useCallback(async () => {
    if (!isAuthenticated || !isEmailConfirmed || silentFetchingRef.current)
      return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    const reqSeq = ++bootstrapSeqRef.current;
    silentFetchingRef.current = true;
    try {
      const payload = await loadBootstrapFromFirestore();
      if (reqSeq < bootstrapSeqRef.current) return;
      const normalized =
        normalizeBootstrapData(payload) ?? EMPTY_BOOTSTRAP_FALLBACK;
      const merged = applyOfflineQueueToBootstrap(normalized, readOfflineQueue());
      setData(merged);
      setBootstrapError(null);
      setUsingFallbackData(false);
      writePersistentBootstrapCache(merged);
    } catch {
      // silent refresh mantém estado atual sem exibir erro
    } finally {
      silentFetchingRef.current = false;
    }
  }, [isAuthenticated, isEmailConfirmed]);

  const handleFlushOfflineQueue = useCallback(async () => {
    if (flushingOfflineRef.current || !isAuthenticated || !isEmailConfirmed)
      return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    if (readOfflineQueue().length === 0) {
      setPendingSyncCount(0);
      return;
    }
    flushingOfflineRef.current = true;
    try {
      const res = await flushOfflineQueue(apiFetch);
      setPendingSyncCount(res.remainingCount);
      if (res.syncedCount > 0) {
        await refreshAll();
        notify(
          'ok',
          res.syncedDeliveries > 0
            ? 'Sinal restabelecido! Entrega, localização e status sincronizados automaticamente.'
            : 'Sinal restabelecido! Localização e status sincronizados automaticamente.'
        );
      }
    } finally {
      flushingOfflineRef.current = false;
    }
  }, [isAuthenticated, isEmailConfirmed, apiFetch, refreshAll, notify]);

  useEffect(() => {
    const onOnline = () => {
      setIsOnline(true);
      void handleFlushOfflineQueue();
    };
    const onOffline = () => {
      setIsOnline(false);
    };
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, [handleFlushOfflineQueue]);

  useEffect(() => {
    if (
      !isAuthenticated ||
      !isEmailConfirmed ||
      !isOnline ||
      pendingSyncCount === 0
    ) {
      return;
    }
    const id = window.setInterval(() => {
      void handleFlushOfflineQueue();
    }, 5000);
    return () => window.clearInterval(id);
  }, [
    isAuthenticated,
    isEmailConfirmed,
    isOnline,
    pendingSyncCount,
    handleFlushOfflineQueue,
  ]);

  const activeSessionIdentity = customSession
    ? `${customSession.portal}:${customSession.targetId ?? customSession.email}`
    : '';
  const prevSessionIdentityRef = useRef<string>('');
  const wasAuthenticatedRef = useRef<boolean>(false);

  useEffect(() => {
    if (prevSessionIdentityRef.current !== activeSessionIdentity) {
      prevSessionIdentityRef.current = activeSessionIdentity;
      setData(null);
      setBootstrapError(null);
      setUsingFallbackData(false);
      setEntregadorFaceSessionOk(false);
      setVerifiedEntregadorId(null);
    }
  }, [activeSessionIdentity]);

  // Verifica no Firestore APENAS depois do login se já existe algum ADM cadastrado.
  // Antes do login, ou se já existir ADM / usuário já tiver conta, mantém o botão oculto.
  useEffect(() => {
    if (loading || !firebaseUid) {
      setNeedsFirstAdmSetup(false);
      return;
    }
    let active = true;
    void checkHasAdmInFirestore()
      .then((hasAdm) => {
        if (!active) return;
        const alreadyHasAdmAccount = Boolean(
          customSession?.portal === 'ADM' || customSession?.isAdmin
        );
        setNeedsFirstAdmSetup(!hasAdm && !alreadyHasAdmAccount);
      })
      .catch(() => {
        if (active) setNeedsFirstAdmSetup(false);
      });
    return () => {
      active = false;
    };
  }, [loading, firebaseUid, customSession?.portal, customSession?.isAdmin]);

  useEffect(() => {
    if (isAuthenticated && isEmailConfirmed) {
      wasAuthenticatedRef.current = true;
      if (selfRegisteredEntregadorRef.current) {
        setVerifiedEntregadorId(selfRegisteredEntregadorRef.current);
        setEntregadorFaceSessionOk(true);
        selfRegisteredEntregadorRef.current = null;
      }
      const targetPortal =
        pendingPortalRef.current ??
        enteredPortal ??
        customSession?.portal ??
        null;
      if (targetPortal === 'ENTREGADOR') {
        if (customSession?.portal === 'ENTREGADOR' && customSession.targetId) {
          setVerifiedEntregadorId(customSession.targetId);
        }
      }
      if (enteredPortal && customSession?.portal !== enteredPortal) {
        setEnteredPortal(null);
        setSelectedPortal(enteredPortal);
        setPortalAuthView('login');
        return;
      }
      if (pendingPortalRef.current) {
        const target = pendingPortalRef.current;
        pendingPortalRef.current = null;
        if (customSession?.portal === target) {
          setShowPortalLauncher(false);
          setDedicatedApp(target);
          setSelectedPortal(target === 'CLIENTE' ? null : target);
          setEnteredPortal(target);
          lockPortalNavigationHistory(getAppRoutePath(target), target);
        } else {
          setEnteredPortal(null);
          setSelectedPortal(target);
          setPortalAuthView('login');
        }
      } else if (!isEditMode && customSession?.portal) {
        // ISOLAMENTO ESTRITO POR LINK INDIVIDUAL:
        // Cada link (/ ou /cliente, /negocios, /entregador, /adm) pertence a UM único aplicativo.
        // Uma sessão de ADM nunca pode redirecionar ou invadir btm-food.ai.studio ou /cliente.
        const activeRouteApp: AppMode = dedicatedApp ?? 'CLIENTE';
        if (showPortalLauncher) {
          setShowPortalLauncher(false);
        }
        if (customSession.portal === activeRouteApp) {
          if (
            !enteredPortal &&
            enteringSplashPortal !== customSession.portal
          ) {
            setSelectedPortal(
              customSession.portal === 'CLIENTE' ? null : customSession.portal
            );
            setEnteredPortal(customSession.portal);
          }
          lockPortalNavigationHistory(
            getAppRoutePath(customSession.portal),
            customSession.portal
          );
        }
      } else if (!enteredPortal && customSession?.portal && !showPortalLauncher) {
        const activeRouteApp: AppMode = dedicatedApp ?? 'CLIENTE';
        if (customSession.portal === activeRouteApp) {
          setEnteredPortal(customSession.portal);
        } else if (activeRouteApp !== 'CLIENTE') {
          setSelectedPortal(activeRouteApp);
        }
      }
      void refreshAll();
      void handleFlushOfflineQueue();
    } else if (!isAuthenticated) {
      setEnteredPortal(null);
      if (wasAuthenticatedRef.current) {
        wasAuthenticatedRef.current = false;
        setPortalAuthView('login');
      }
      setEntregadorFaceSessionOk(false);
      setVerifiedEntregadorId(null);
      writeCachedDriverSession(null, false);
      writeOfflineQueue([]);
      setPendingSyncCount(0);
      selfRegisteredEntregadorRef.current = null;
      setData(null);
      setBootstrapError(null);
      setUsingFallbackData(false);
      writePersistentBootstrapCache(null);
      setSimulatingGpsForId(null);
      if (gpsWatchRef.current !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(gpsWatchRef.current.watchId);
        gpsWatchRef.current = null;
      }
      if (gpsHeartbeatRef.current !== null) {
        window.clearInterval(gpsHeartbeatRef.current.intervalId);
        gpsHeartbeatRef.current = null;
      }
    }
  }, [
    isAuthenticated,
    isEmailConfirmed,
    customSession,
    activeUserEmail,
    enteredPortal,
    dedicatedApp,
    showPortalLauncher,
    refreshAll,
    handleFlushOfflineQueue,
  ]);

  // Carrega catálogo público diretamente do Firestore para a vitrine aberta antes do login
  useEffect(() => {
    if (isAuthenticated && (!isEditMode || enteredPortal)) return;
    let active = true;
    const loadPublicCatalog = async () => {
      setPublicCatalogLoading(true);
      try {
        const catalog = await loadPublicCatalogFromFirestore();
        const normalized = normalizeBootstrapData(catalog);
        if (active && normalized) {
          setPublicCatalogData(normalized);
        }
      } catch {
        // segue com estado vazio/cache se offline
      } finally {
        if (active) setPublicCatalogLoading(false);
      }
    };
    void loadPublicCatalog();
    return () => {
      active = false;
    };
  }, [isAuthenticated, isEditMode, enteredPortal]);

  const openClienteLoginModal = useCallback(
    (initialView: 'login' | 'cadastro' = 'login') => {
      setEnteredPortal(null);
      setShowPortalLauncher(false);
      setSelectedPortal('CLIENTE');
      setPortalAuthView(initialView);
      setPortalFormError(null);
      setTermsAccepted(false);
      clearAuthError();
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [clearAuthError]
  );

  // ADM non-blocking 3-second auto-entry fallback (only with verified ADM session)
  useEffect(() => {
    if (
      !isAuthenticated ||
      !isEmailConfirmed ||
      enteredPortal !== 'ADM' ||
      !isAdmSessionAuthorized ||
      data
    ) {
      return;
    }
    const timerId = window.setTimeout(() => {
      setBootstrapError((prev) =>
        prev ??
        'Carregamento demorou mais de 3 segundos — painel liberado automaticamente.'
      );
      forceEnterAdm();
    }, 3000);
    return () => window.clearTimeout(timerId);
  }, [
    isAuthenticated,
    isEmailConfirmed,
    enteredPortal,
    isAdmSessionAuthorized,
    data,
    forceEnterAdm,
  ]);

  // Auto-poll link verification when waiting on email confirmation gate
  useEffect(() => {
    if (!isAuthenticated || isEmailConfirmed) return;
    const intervalId = window.setInterval(() => {
      void refreshVerificationStatus();
    }, 4000);
    return () => window.clearInterval(intervalId);
  }, [isAuthenticated, isEmailConfirmed, refreshVerificationStatus]);

  useEffect(() => {
    return () => {
      if (gpsWatchRef.current !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(gpsWatchRef.current.watchId);
        gpsWatchRef.current = null;
      }
      if (gpsHeartbeatRef.current !== null) {
        window.clearInterval(gpsHeartbeatRef.current.intervalId);
        gpsHeartbeatRef.current = null;
      }
    };
  }, []);

  // Somente GPS real do aparelho é sincronizado (sem simulação de exemplo em Alegre)
  useEffect(() => {
    if (
      !isAuthenticated ||
      !isEmailConfirmed ||
      !isOnline ||
      simulatingGpsForId === null
    ) {
      return;
    }

    const intervalId = window.setInterval(async () => {
      const snapshot = latestDataRef.current;
      if (!snapshot) return;

      simStepRef.current += 1;
      const now = Date.now();

      const targets = snapshot.entregadores.filter((ent) => {
        if (!ent.gpsAtivo) return false;
        if (ent.status !== 'ONLINE' && ent.status !== 'EM_ROTA') return false;
        if (ent.id !== simulatingGpsForId) return false;
        if (typeof ent.lat !== 'number' || typeof ent.lng !== 'number') return false;
        const lastHardwareFix = hardwareGpsActiveRef.current[ent.id] ?? 0;
        if (now - lastHardwareFix < 15000) return false;
        return true;
      });

      if (targets.length === 0) return;

      await Promise.all(
        targets.map(async (ent) => {
          const activeOrder = snapshot.pedidos.find(
            (p) => p.entregadorId === ent.id && p.status === 'EM_ENTREGA'
          );
          if (!activeOrder) return;

          const curLat = ent.lat as number;
          const curLng = ent.lng as number;
          const dLat = activeOrder.destinoLat - curLat;
          const dLng = activeOrder.destinoLng - curLng;
          if (Math.hypot(dLat, dLng) <= 0.00035) return;

          const nextLat = curLat + dLat * 0.18;
          const nextLng = curLng + dLng * 0.18;

          try {
            void syncDriverGpsToFirestore({
              entregadorId: ent.id,
              online: true,
              lat: nextLat,
              lng: nextLng,
              nome: ent.nome,
            });
            await apiFetch(`/api/entregadores/${ent.id}/gps`, {
              method: 'POST',
              body: JSON.stringify({
                gpsAtivo: true,
                lat: nextLat,
                lng: nextLng,
                isSimulated: true,
              }),
            });
          } catch {
            // ignore telemetry error
          }
        })
      );

      await silentRefresh();
    }, 2600);

    return () => window.clearInterval(intervalId);
  }, [
    isAuthenticated,
    isEmailConfirmed,
    isOnline,
    simulatingGpsForId,
    apiFetch,
    silentRefresh,
  ]);

  const stopGpsWatch = useCallback((entregadorId?: number) => {
    if (
      gpsWatchRef.current &&
      (entregadorId === undefined ||
        gpsWatchRef.current.entregadorId === entregadorId)
    ) {
      if (navigator.geolocation) {
        navigator.geolocation.clearWatch(gpsWatchRef.current.watchId);
      }
      gpsWatchRef.current = null;
    }
    if (
      gpsHeartbeatRef.current &&
      (entregadorId === undefined ||
        gpsHeartbeatRef.current.entregadorId === entregadorId)
    ) {
      window.clearInterval(gpsHeartbeatRef.current.intervalId);
      gpsHeartbeatRef.current = null;
    }
  }, []);

  const isFakeGpsServerError = useCallback((err: unknown): boolean => {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: string }).code ?? '')
        : '';
    if (code === 'FAKE_GPS_DETECTED') return true;
    const msg = err instanceof Error ? err.message.toLowerCase() : '';
    return (
      msg.includes('gps fake') ||
      msg.includes('fake gps') ||
      msg.includes('localização falsa') ||
      msg.includes('gps joystick')
    );
  }, []);

  const applyOfflineMutation = useCallback(
    (
      item: Parameters<typeof enqueueOfflineAction>[0]
    ): BootstrapData | null => {
      const nextQueue = enqueueOfflineAction(item);
      setPendingSyncCount(nextQueue.length);
      const base = latestDataRef.current ?? readPersistentBootstrapCache();
      if (!base) return null;
      const merged = applyOfflineQueueToBootstrap(base, nextQueue);
      setData(merged);
      writePersistentBootstrapCache(merged);
      return merged;
    },
    []
  );

  const triggerFakeGpsLock = useCallback(
    (entregadorId: number) => {
      stopGpsWatch(entregadorId);
      delete hardwareGpsActiveRef.current[entregadorId];
      lastRealGpsSampleRef.current = null;
      setSimulatingGpsForId((curr) => (curr === entregadorId ? null : curr));
      setFakeGpsModalOpen(true);

      setData((prev) => {
        if (!prev) return prev;
        const next: BootstrapData = {
          ...prev,
          entregadores: prev.entregadores.map((ent) =>
            ent.id === entregadorId
              ? {
                  ...ent,
                  gpsAtivo: false,
                  status: ent.status === 'RESERVA' ? 'RESERVA' : 'OFFLINE',
                }
              : ent
          ),
        };
        writePersistentBootstrapCache(next);
        return next;
      });

      const driverNome = latestDataRef.current?.entregadores.find(
        (e) => e.id === entregadorId
      )?.nome;
      void syncDriverGpsToFirestore({
        entregadorId,
        online: false,
        nome: driverNome,
      });

      if (typeof navigator === 'undefined' || navigator.onLine !== false) {
        void apiFetch(`/api/entregadores/${entregadorId}/gps`, {
          method: 'POST',
          body: JSON.stringify({ gpsAtivo: false }),
        }).catch(() => {});
      }
    },
    [stopGpsWatch, apiFetch]
  );

  const pushHardwareGpsPosition = useCallback(
    async (
      entregadorId: number,
      pos: GeolocationPosition,
      forceImmediate = false
    ) => {
      const spoof = evaluateGpsPositionForSpoofing(
        pos,
        lastRealGpsSampleRef.current
      );
      if (spoof.isFake) {
        triggerFakeGpsLock(entregadorId);
        return;
      }

      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      lastRealGpsSampleRef.current = {
        lat,
        lng,
        accuracy: Number.isFinite(pos.coords.accuracy)
          ? pos.coords.accuracy
          : null,
        timestamp: pos.timestamp || Date.now(),
      };
      lastLocalGpsRef.current = { lat, lng };
      setGpsWarningMessage(null);

      const now = Date.now();
      if (!forceImmediate && now - lastGpsPushRef.current < 10_000) return;

      hardwareGpsActiveRef.current[entregadorId] = now;
      lastGpsPushRef.current = now;

      const driverNome = latestDataRef.current?.entregadores.find(
        (e) => e.id === entregadorId
      )?.nome;

      // Salva localização em tempo real no Firestore (entregadores/{id})
      void syncDriverGpsToFirestore({
        entregadorId,
        online: true,
        lat,
        lng,
        nome: driverNome,
      });

      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        applyOfflineMutation({
          type: 'GPS_UPDATE',
          entregadorId,
          gpsAtivo: true,
          lat,
          lng,
        });
        return;
      }

      try {
        await apiFetch(`/api/entregadores/${entregadorId}/gps`, {
          method: 'POST',
          body: JSON.stringify({
            gpsAtivo: true,
            lat,
            lng,
            mocked: extractPositionMockFlag(pos),
            accuracy: pos.coords.accuracy,
            isSimulated: false,
          }),
        });
        await silentRefresh();
      } catch (err: unknown) {
        if (isFakeGpsServerError(err)) {
          triggerFakeGpsLock(entregadorId);
        } else if (isNetworkUnavailableError(err)) {
          applyOfflineMutation({
            type: 'GPS_UPDATE',
            entregadorId,
            gpsAtivo: true,
            lat,
            lng,
          });
        }
      }
    },
    [
      triggerFakeGpsLock,
      applyOfflineMutation,
      apiFetch,
      silentRefresh,
      isFakeGpsServerError,
    ]
  );

  const runAction = useCallback(
    async <T,>(
      fn: () => Promise<T>,
      successMessage?: string
    ): Promise<T | undefined> => {
      setBusy(true);
      try {
        const res = await fn();
        await refreshAll();
        if (successMessage) notify('ok', successMessage);
        return res;
      } catch (err: unknown) {
        const msg =
          err instanceof Error ? err.message : 'Erro ao executar operação.';
        notify('err', msg);
        return undefined;
      } finally {
        setBusy(false);
      }
    },
    [refreshAll, notify]
  );

  const forceOfflineDueToGpsUnavailable = useCallback(
    async (entregadorId: number) => {
      const gpsMsg = 'Ligue o GPS para ficar ONLINE e receber pedidos';
      stopGpsWatch(entregadorId);
      delete hardwareGpsActiveRef.current[entregadorId];
      lastRealGpsSampleRef.current = null;
      setGpsWarningMessage(gpsMsg);
      notify('err', gpsMsg);

      const driverNome = latestDataRef.current?.entregadores.find(
        (e) => e.id === entregadorId
      )?.nome;
      void syncDriverGpsToFirestore({
        entregadorId,
        online: false,
        nome: driverNome,
      });

      if (typeof navigator !== 'undefined' && navigator.onLine !== false) {
        try {
          await apiFetch(`/api/entregadores/${entregadorId}/gps`, {
            method: 'POST',
            body: JSON.stringify({ gpsAtivo: false }),
          });
          await silentRefresh();
        } catch {
          // ignore
        }
      }
    },
    [stopGpsWatch, notify, apiFetch, silentRefresh]
  );

  const startRealGpsTracking = useCallback(
    (entregadorId: number) => {
      if (typeof navigator === 'undefined' || !navigator.geolocation) {
        void forceOfflineDueToGpsUnavailable(entregadorId);
        return;
      }
      stopGpsWatch();

      const watchId = navigator.geolocation.watchPosition(
        (pos) => {
          void pushHardwareGpsPosition(entregadorId, pos);
        },
        (err) => {
          if (err.code === 1 || err.code === 2) {
            void forceOfflineDueToGpsUnavailable(entregadorId);
          }
        },
        { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 }
      );
      gpsWatchRef.current = { entregadorId, watchId };

      // Garante atualização contínua a cada 10 segundos mesmo com o app aberto parado
      const intervalId = window.setInterval(() => {
        if (!navigator.geolocation) return;
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            void pushHardwareGpsPosition(entregadorId, pos, true);
          },
          (err) => {
            if (err.code === 1 || err.code === 2) {
              void forceOfflineDueToGpsUnavailable(entregadorId);
            }
          },
          { enableHighAccuracy: true, maximumAge: 8000, timeout: 10000 }
        );
      }, 10_000);
      gpsHeartbeatRef.current = { entregadorId, intervalId };
    },
    [stopGpsWatch, pushHardwareGpsPosition, forceOfflineDueToGpsUnavailable]
  );

  const handleToggleGps = useCallback(
    async (
      entregadorId: number,
      active: boolean,
      climaDeclarado?: 'TEMPO_BOM' | 'MAU_TEMPO'
    ) => {
      const gpsRequiredWarning =
        'Ligue o GPS para ficar ONLINE e receber pedidos';
      const currentEnt = (
        latestDataRef.current?.entregadores ?? data?.entregadores ?? []
      ).find((e) => e.id === entregadorId);

      if (!active) {
        stopGpsWatch(entregadorId);
        delete hardwareGpsActiveRef.current[entregadorId];
        lastRealGpsSampleRef.current = null;
        if (simulatingGpsForId === entregadorId) {
          setSimulatingGpsForId(null);
        }
        void syncDriverGpsToFirestore({
          entregadorId,
          online: false,
          nome: currentEnt?.nome,
        });
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          applyOfflineMutation({
            type: 'GPS_UPDATE',
            entregadorId,
            gpsAtivo: false,
          });
          notify('ok', 'GPS desligado localmente (atualizará ao voltar o sinal).');
          return;
        }
        try {
          setBusy(true);
          await apiFetch(`/api/entregadores/${entregadorId}/gps`, {
            method: 'POST',
            body: JSON.stringify({ gpsAtivo: false }),
          });
          await refreshAll();
          notify('ok', 'GPS desligado — entregador ficou OFFLINE.');
        } catch (err: unknown) {
          if (isNetworkUnavailableError(err)) {
            applyOfflineMutation({
              type: 'GPS_UPDATE',
              entregadorId,
              gpsAtivo: false,
            });
            notify('ok', 'GPS desligado localmente (sincroniza ao voltar o sinal).');
          } else {
            notify('err', err instanceof Error ? err.message : 'Erro ao desligar GPS.');
          }
        } finally {
          setBusy(false);
        }
        return;
      }

      if (isFakeGpsBridgeActive()) {
        triggerFakeGpsLock(entregadorId);
        return;
      }

      if (typeof navigator === 'undefined' || !navigator.geolocation) {
        setGpsWarningMessage(gpsRequiredWarning);
        notify('err', gpsRequiredWarning);
        return;
      }

      setBusy(true);
      let realPos: GeolocationPosition;
      try {
        realPos = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 12000,
            maximumAge: 5000,
          });
        });
      } catch {
        setBusy(false);
        setGpsWarningMessage(gpsRequiredWarning);
        notify('err', gpsRequiredWarning);
        return;
      }

      const spoof = evaluateGpsPositionForSpoofing(
        realPos,
        lastRealGpsSampleRef.current
      );
      if (spoof.isFake) {
        setBusy(false);
        triggerFakeGpsLock(entregadorId);
        return;
      }

      const realLat = realPos.coords.latitude;
      const realLng = realPos.coords.longitude;
      const now = Date.now();
      lastRealGpsSampleRef.current = {
        lat: realLat,
        lng: realLng,
        accuracy: Number.isFinite(realPos.coords.accuracy)
          ? realPos.coords.accuracy
          : null,
        timestamp: realPos.timestamp || now,
      };
      lastLocalGpsRef.current = { lat: realLat, lng: realLng };
      hardwareGpsActiveRef.current[entregadorId] = now;
      lastGpsPushRef.current = now;
      setGpsWarningMessage(null);

      // Persiste imediatamente no Firestore entregadores/{id} com lat, lng, geohash, atualizadoEm e online = true
      void syncDriverGpsToFirestore({
        entregadorId,
        online: true,
        lat: realLat,
        lng: realLng,
        nome: currentEnt?.nome,
      });

      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        applyOfflineMutation({
          type: 'GPS_UPDATE',
          entregadorId,
          gpsAtivo: true,
          lat: realLat,
          lng: realLng,
        });
        notify('ok', 'GPS real ligado no modo offline!');
        setBusy(false);
      } else {
        try {
          await apiFetch(`/api/entregadores/${entregadorId}/gps`, {
            method: 'POST',
            body: JSON.stringify({
              gpsAtivo: true,
              lat: realLat,
              lng: realLng,
              mocked: extractPositionMockFlag(realPos),
              accuracy: realPos.coords.accuracy,
              isSimulated: false,
              ...(climaDeclarado ? { climaDeclarado } : {}),
            }),
          });
          await refreshAll();
          notify(
            'ok',
            climaDeclarado === 'MAU_TEMPO'
              ? 'GPS real ligado! Mau tempo registrado e sincronizado na região.'
              : 'GPS real ligado! Você está ONLINE (atualizando a cada 10s no raio de 12 km).'
          );
        } catch (err: unknown) {
          if (isFakeGpsServerError(err)) {
            triggerFakeGpsLock(entregadorId);
            setBusy(false);
            return;
          }
          if (isNetworkUnavailableError(err)) {
            applyOfflineMutation({
              type: 'GPS_UPDATE',
              entregadorId,
              gpsAtivo: true,
              lat: realLat,
              lng: realLng,
            });
            notify('ok', 'GPS real ligado localmente (sincroniza ao voltar o sinal).');
          } else {
            notify('err', err instanceof Error ? err.message : 'Erro ao ligar GPS.');
            setBusy(false);
            return;
          }
        } finally {
          setBusy(false);
        }
      }

      startRealGpsTracking(entregadorId);

      if (navigator.permissions?.query) {
        void navigator.permissions
          .query({ name: 'geolocation' })
          .then((perm) => {
            let wasGranted = perm.state === 'granted';
            perm.onchange = () => {
              if (wasGranted && perm.state === 'denied') {
                void forceOfflineDueToGpsUnavailable(entregadorId);
              }
              wasGranted = perm.state === 'granted';
            };
          })
          .catch(() => {});
      }
    },
    [
      stopGpsWatch,
      simulatingGpsForId,
      applyOfflineMutation,
      notify,
      apiFetch,
      refreshAll,
      triggerFakeGpsLock,
      data?.entregadores,
      isFakeGpsServerError,
      startRealGpsTracking,
      forceOfflineDueToGpsUnavailable,
    ]
  );

  useEffect(() => {
    if (
      enteredPortal !== 'ENTREGADOR' ||
      !data ||
      !navigator.geolocation ||
      gpsWatchRef.current !== null
    ) {
      return;
    }
    const candidate =
      data.entregadores.find((e) => e.id === verifiedEntregadorId) ??
      data.entregadores.find((e) =>
        data.pedidos.some((p) => p.entregadorId === e.id && p.status === 'EM_ENTREGA')
      ) ??
      data.entregadores.find((e) => e.gpsAtivo);
    if (!candidate) return;
    const hasRun = data.pedidos.some(
      (p) => p.entregadorId === candidate.id && p.status === 'EM_ENTREGA'
    );
    if (!candidate.gpsAtivo && !hasRun) return;

    startRealGpsTracking(candidate.id);
  }, [enteredPortal, data, verifiedEntregadorId, startRealGpsTracking]);

  // Ao fechar a aba ou sair do app do entregador, envia sinal imediato para ficar OFFLINE
  // (exceto quando o entregador está EM_ROTA em uma entrega ativa).
  useEffect(() => {
    if (enteredPortal !== 'ENTREGADOR') return;

    const handleDriverPageHide = () => {
      const activeId =
        gpsWatchRef.current?.entregadorId ?? verifiedEntregadorId ?? null;
      if (!activeId) return;
      const currentEnt = latestDataRef.current?.entregadores.find(
        (e) => e.id === activeId
      );
      if (!currentEnt || !currentEnt.gpsAtivo || currentEnt.status === 'EM_ROTA') {
        return;
      }

      void syncDriverGpsToFirestore({
        entregadorId: activeId,
        online: false,
        nome: currentEnt.nome,
      });
    };

    window.addEventListener('pagehide', handleDriverPageHide);
    return () => {
      window.removeEventListener('pagehide', handleDriverPageHide);
    };
  }, [enteredPortal, verifiedEntregadorId]);

  // Política de zero cache: ao fechar o navegador/app, apaga localStorage, sessionStorage, cookies e Cache Storage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleAppCloseCleanup = () => {
      purgeBrowserStorageSync();
    };
    window.addEventListener('pagehide', handleAppCloseCleanup);
    window.addEventListener('beforeunload', handleAppCloseCleanup);
    return () => {
      window.removeEventListener('pagehide', handleAppCloseCleanup);
      window.removeEventListener('beforeunload', handleAppCloseCleanup);
    };
  }, []);

  const handlePortalLoginSubmit = async (
    e: React.FormEvent,
    portal: AppMode
  ) => {
    e.preventDefault();
    clearAuthError();
    setPortalFormError(null);
    const normalizedIdentifier = loginIdentifier.trim().toLowerCase();
    if (!isValidEmail(normalizedIdentifier)) {
      setPortalFormError('Informe um endereço de e-mail válido.');
      return;
    }
    if (!loginPassword) {
      setPortalFormError('Informe sua senha.');
      return;
    }

    setPortalSubmitting(true);
    pendingPortalRef.current = portal;

    const session: CustomPortalSessionInfo | null = await portalLogin({
      portal,
      identifier: normalizedIdentifier,
      password: loginPassword,
      ...(portal === 'ADM' ? { admSubMode } : {}),
    });

    if (!session) {
      pendingPortalRef.current = null;
      setPortalSubmitting(false);
      setForcedResetTick((t) => t + 1);
      return;
    }

    setLoginPassword('');
    setForcedResetTick((t) => t + 1);

    if (portal === 'ENTREGADOR') {
      if (session.targetId) {
        setVerifiedEntregadorId(session.targetId);
      }
      // Sempre exigir reconhecimento facial ("Confirme sua identidade") após digitar e-mail e senha
      setEntregadorFaceSessionOk(false);
    }
    if (session.emailVerificado) {
      pendingPortalRef.current = null;
      setBootstrapError(null);
      setUsingFallbackData(false);
      enterPortalWithSplash(portal);
    } else {
      setGateOtpCode('');
      setGateError(null);
      setGateInfo('Verifique seu e-mail e clique no link para confirmar.');
    }
    setPortalSubmitting(false);
  };

  const handlePortalGoogleLogin = async (portal: AppMode) => {
    clearAuthError();
    setPortalFormError(null);
    setLoginSuccessMsg(null);
    setGoogleLoginBusy(true);
    pendingPortalRef.current = portal;

    try {
      const session = await portalGoogleLogin({
        portal,
        ...(portal === 'ADM' ? { admSubMode } : {}),
      });

      if (!session) {
        pendingPortalRef.current = null;
        return;
      }

      if (portal === 'ENTREGADOR') {
        if (session.targetId) {
          setVerifiedEntregadorId(session.targetId);
        }
        setEntregadorFaceSessionOk(false);
      }

      pendingPortalRef.current = null;
      setBootstrapError(null);
      setUsingFallbackData(false);
      enterPortalWithSplash(portal);
    } finally {
      setGoogleLoginBusy(false);
    }
  };

  const handleCreateFirstAdmSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAuthError();
    setPortalFormError(null);

    const cleanEmail = firstAdmEmail.trim().toLowerCase();
    if (!isValidEmail(cleanEmail)) {
      setPortalFormError('Informe um e-mail válido para o primeiro ADM.');
      return;
    }

    let isoBirthDate: string | undefined = undefined;
    if (firstAdmBirthDate.trim()) {
      const birthCheck = validateAdultBirthDate(firstAdmBirthDate);
      if (!birthCheck.ok) {
        setPortalFormError(birthCheck.error);
        return;
      }
      isoBirthDate = birthCheck.isoDate;
    }

    const firstAdmPwdErr = validateStrongPassword(firstAdmPassword, {
      dataNascimento: isoBirthDate,
    });
    if (firstAdmPwdErr) {
      setPortalFormError(firstAdmPwdErr);
      return;
    }
    if (firstAdmPassword !== firstAdmConfirmPassword) {
      setPortalFormError('As duas senhas não coincidem.');
      return;
    }

    setPortalSubmitting(true);
    try {
      const result = await createFirstAdmAccount({
        email: cleanEmail,
        password: firstAdmPassword,
        dataNascimento: isoBirthDate,
      });
      if (!result.ok) {
        if (result.alreadyExists) {
          setNeedsFirstAdmSetup(false);
          setLoginIdentifier(cleanEmail);
          setPortalAuthView('login');
        }
        setPortalFormError(
          result.error || 'Não foi possível criar o primeiro ADM.'
        );
        return;
      }

      setNeedsFirstAdmSetup(false);
      setFirstAdmPassword('');
      setFirstAdmConfirmPassword('');
      setFirstAdmBirthDate('');
      setLoginIdentifier(cleanEmail);
      setLoginPassword('');
      setPortalAuthView('login');
      if (result.session) {
        setBootstrapError(null);
        setUsingFallbackData(false);
        enterPortalWithSplash('ADM');
      }
      notify('ok', 'Primeiro ADM criado com sucesso no Firebase Auth!');
    } catch {
      setPortalFormError('Erro de conexão ao criar o primeiro ADM.');
    } finally {
      setPortalSubmitting(false);
    }
  };

  const resetClienteSignupOtpState = useCallback(() => {
    setClienteSignupOtpSent(false);
    setClienteSignupOtpEmail('');
    setClienteSignupOtpCode('');
    setClienteSignupOtpVerified(false);
    setClienteSignupOtpToken('');
    setClienteSignupOtpCooldown(0);
    setClienteSignupOtpLocked(false);
    setClienteSignupOtpBusy(false);
    setClienteSignupOtpError(null);
    setClienteSignupOtpInfo(null);
  }, []);

  // Se o cliente alterar o e-mail após enviar/confirmar o código, exige nova confirmação
  useEffect(() => {
    const currentEmail = signupForm.email.trim().toLowerCase();
    if (clienteSignupOtpEmail && currentEmail !== clienteSignupOtpEmail) {
      resetClienteSignupOtpState();
    }
  }, [signupForm.email, clienteSignupOtpEmail, resetClienteSignupOtpState]);

  const handleSendClienteSignupOtp = async () => {
    clearAuthError();
    setPortalFormError(null);
    setClienteSignupOtpError(null);
    setClienteSignupOtpInfo(null);

    const emailClean = signupForm.email.trim().toLowerCase();
    if (!isValidEmail(emailClean)) {
      setClienteSignupOtpError(
        'Digite um e-mail válido antes de enviar o código.'
      );
      return;
    }
    if (
      signupForm.confirmEmail.trim() &&
      signupForm.confirmEmail.trim().toLowerCase() !== emailClean
    ) {
      setClienteSignupOtpError(
        'Os dois campos de e-mail precisam ser iguais.'
      );
      return;
    }

    setClienteSignupOtpBusy(true);
    try {
      const resp = await fetch('/api/auth/cliente-email-otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailClean, purpose: 'SIGNUP' }),
      });
      const body = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        retryAfterSeconds?: number;
        resendCooldownSeconds?: number;
      };

      if (!resp.ok || !body.ok) {
        if (resp.status === 429 && typeof body.retryAfterSeconds === 'number') {
          setClienteSignupOtpCooldown(body.retryAfterSeconds);
          setClienteSignupOtpSent(true);
          setClienteSignupOtpEmail(emailClean);
        }
        setClienteSignupOtpError(
          body.error || 'Não foi possível enviar o código para seu e-mail.'
        );
        return;
      }

      setClienteSignupOtpSent(true);
      setClienteSignupOtpEmail(emailClean);
      setClienteSignupOtpCode('');
      setClienteSignupOtpVerified(false);
      setClienteSignupOtpToken('');
      setClienteSignupOtpLocked(false);
      setClienteSignupOtpCooldown(body.resendCooldownSeconds ?? 60);
      setClienteSignupOtpInfo(
        'Código de 6 números enviado para seu e-mail. Válido por 10 minutos.'
      );
    } catch {
      setClienteSignupOtpError(
        'Erro de conexão ao enviar o código de verificação.'
      );
    } finally {
      setClienteSignupOtpBusy(false);
    }
  };

  const handleVerifyClienteSignupOtp = async (codeOverride?: string) => {
    const emailClean = (
      clienteSignupOtpEmail || signupForm.email
    ).trim().toLowerCase();
    const cleanCode = (codeOverride ?? clienteSignupOtpCode)
      .replace(/\D/g, '')
      .slice(0, 6);

    if (!isValidEmail(emailClean)) {
      setClienteSignupOtpError('Informe um e-mail válido.');
      return;
    }
    if (cleanCode.length !== 6) {
      setClienteSignupOtpError('Digite os 6 números do código recebido.');
      return;
    }

    setClienteSignupOtpBusy(true);
    setClienteSignupOtpError(null);
    try {
      const resp = await fetch('/api/auth/cliente-email-otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailClean,
          purpose: 'SIGNUP',
          code: cleanCode,
        }),
      });
      const body = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        verificationToken?: string;
        locked?: boolean;
        expired?: boolean;
        error?: string;
      };

      if (!resp.ok || !body.ok || !body.verificationToken) {
        if (body.locked) {
          setClienteSignupOtpLocked(true);
          setClienteSignupOtpCooldown(0);
        }
        setClienteSignupOtpVerified(false);
        setClienteSignupOtpToken('');
        setClienteSignupOtpError(
          body.error || 'Código incorreto. Tente novamente.'
        );
        return;
      }

      setClienteSignupOtpVerified(true);
      setClienteSignupOtpToken(body.verificationToken);
      setClienteSignupOtpLocked(false);
      setClienteSignupOtpError(null);
      setClienteSignupOtpInfo(
        'E-mail confirmado com sucesso! Agora você pode concluir seu cadastro.'
      );
    } catch {
      setClienteSignupOtpError(
        'Erro de conexão ao verificar o código. Tente novamente.'
      );
    } finally {
      setClienteSignupOtpBusy(false);
    }
  };

  const handlePortalSignupSubmit = async (
    e: React.FormEvent,
    portal: AppMode
  ) => {
    e.preventDefault();
    clearAuthError();
    setPortalFormError(null);

    if (portal === 'ADM') {
      setPortalFormError(
        'Acesso negado. Não é permitido criar conta de ADM pelo login.'
      );
      return;
    }

    if (portal === 'CLIENTE' && !termsAccepted) {
      setPortalFormError(
        'Marque todas as caixinhas do Termo e clique em ACEITAR antes de finalizar o cadastro.'
      );
      return;
    }

    if (!signupForm.nome.trim()) {
      setPortalFormError(
        portal === 'LOJA' ? 'Informe o nome da loja.' : 'Informe seu nome completo.'
      );
      return;
    }
    if (!isValidEmail(signupForm.email)) {
      setPortalFormError('Informe um e-mail válido para confirmação.');
      return;
    }
    if (
      signupForm.email.trim().toLowerCase() !==
      signupForm.confirmEmail.trim().toLowerCase()
    ) {
      setPortalFormError(
        'Os e-mails digitados não conferem. Confirme seu e-mail corretamente.'
      );
      return;
    }
    const normalizedSignupEmail = signupForm.email.trim().toLowerCase();
    if (
      portal === 'CLIENTE' &&
      (!clienteSignupOtpVerified ||
        !clienteSignupOtpToken ||
        clienteSignupOtpEmail !== normalizedSignupEmail)
    ) {
      setPortalFormError(
        'Confirme o código de 6 números enviado para seu e-mail antes de concluir o cadastro.'
      );
      return;
    }
    const signupBirthCheck = validateAdultBirthDate(signupForm.dataNascimento);
    if (!signupBirthCheck.ok) {
      setPortalFormError(signupBirthCheck.error);
      return;
    }
    const signupPwdErr = validateStrongPassword(signupForm.password, {
      cpf: signupForm.cpf || signupForm.documento,
      dataNascimento: signupBirthCheck.isoDate,
      telefone: signupForm.telefone,
    });
    if (signupPwdErr) {
      setPortalFormError(signupPwdErr);
      return;
    }

    if (portal === 'CLIENTE') {
      const cpfDigits = stripDocumentDigits(signupForm.cpf);
      if (!cpfDigits || !isValidCpf(cpfDigits)) {
        setPortalFormError('CPF verdadeiro e válido obrigatório (000.000.000-00).');
        return;
      }
      if (!signupForm.telefone.trim() || !signupForm.endereco.trim()) {
        setPortalFormError('Informe telefone e endereço.');
        return;
      }
    } else if (portal === 'LOJA') {
      if (!signupForm.proprietarioNome.trim()) {
        setPortalFormError('Informe o nome do proprietário ou representante da loja.');
        return;
      }
      const docDigits = stripDocumentDigits(signupForm.documento);
      if (!docDigits || !isValidCpfOrCnpj(docDigits)) {
        setPortalFormError('CPF ou CNPJ obrigatório e válido.');
        return;
      }
      if (!signupForm.telefone.trim()) {
        setPortalFormError('Informe o telefone da loja.');
        return;
      }
      if (!signupForm.endereco.trim()) {
        setPortalFormError('Informe o endereço da loja.');
        return;
      }
      if (!signupForm.logoDataUrl) {
        setPortalFormError('Envie a logo da sua loja para continuar.');
        return;
      }
      if (!signupForm.termoAssinadoDataUrl) {
        setPortalFormError(
          'Baixe os termos em PDF, assine e envie o termo assinado.'
        );
        return;
      }
      if (!signupForm.rgIdentidadeDataUrl) {
        setPortalFormError(
          'Envie o RG ou Identidade do proprietário/representante para conferir a assinatura.'
        );
        return;
      }
    } else if (portal === 'ENTREGADOR') {
      const cpfDigits = stripDocumentDigits(signupForm.cpf);
      if (!cpfDigits || !isValidCpf(cpfDigits)) {
        setPortalFormError('CPF obrigatório e válido (000.000.000-00).');
        return;
      }
      if (!signupForm.telefone.trim() || !signupForm.endereco.trim() || !signupForm.cidade.trim()) {
        setPortalFormError('Informe telefone, endereço completo e cidade.');
        return;
      }
      if (
        signupForm.tipoVeiculo !== 'BICICLETA' &&
        signupForm.tipoVeiculo !== 'BIKE_ELETRICA' &&
        signupForm.tipoVeiculo !== 'MOTO'
      ) {
        setPortalFormError(
          'Selecione o meio de entrega: Bicicleta, Bike elétrica ou Moto.'
        );
        return;
      }
      if (signupForm.tipoVeiculo === 'MOTO') {
        if (!signupForm.cnhArquivoDataUrl) {
          setPortalFormError('Para entrega de Moto, envie a CNH.');
          return;
        }
        if (!signupForm.crlvArquivoDataUrl) {
          setPortalFormError('Para entrega de Moto, envie o CRLV da moto.');
          return;
        }
      }
      if (!signupForm.termoAssinadoDataUrl) {
        setPortalFormError(
          'Baixe o termo em PDF, assine e envie o termo assinado.'
        );
        return;
      }
      if (!signupForm.fotoRosto) {
        setPortalFormError('Tire uma SELFIE pela câmera frontal para reconhecimento facial.');
        return;
      }
    }

    setPortalSubmitting(true);
    pendingPortalRef.current = portal;

    // Para Cliente, consome o token de uso único gerado na confirmação do código de 6 dígitos
    if (portal === 'CLIENTE') {
      try {
        const consumeResp = await fetch(
          '/api/auth/cliente-email-otp/consume-signup',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: normalizedSignupEmail,
              verificationToken: clienteSignupOtpToken,
            }),
          }
        );
        const consumeBody = (await consumeResp.json().catch(() => ({}))) as {
          ok?: boolean;
          error?: string;
        };
        if (!consumeResp.ok || !consumeBody.ok) {
          pendingPortalRef.current = null;
          setPortalSubmitting(false);
          setClienteSignupOtpVerified(false);
          setClienteSignupOtpToken('');
          setPortalFormError(
            consumeBody.error ||
              'Sua confirmação de e-mail expirou. Envie e confirme um novo código de 6 números.'
          );
          return;
        }
      } catch {
        pendingPortalRef.current = null;
        setPortalSubmitting(false);
        setPortalFormError(
          'Erro de conexão ao validar a confirmação de e-mail. Tente novamente.'
        );
        return;
      }
    }

    const result = await portalSignup({
      portal,
      nome: signupForm.nome.trim(),
      proprietarioNome:
        portal === 'LOJA' ? signupForm.proprietarioNome.trim() : undefined,
      email: normalizedSignupEmail,
      password: signupForm.password,
      telefone: signupForm.telefone.trim(),
      cpf: signupForm.cpf ? maskCpf(signupForm.cpf) : '',
      documento: signupForm.documento ? maskCpfOrCnpj(signupForm.documento) : '',
      dataNascimento: signupBirthCheck.isoDate,
      categoria: signupForm.categoria,
      categoriaOutro: '',
      endereco: signupForm.endereco.trim(),
      cidade: signupForm.cidade.trim(),
      lat:
        portal === 'CLIENTE' || portal === 'LOJA'
          ? signupPinCoords.lat
          : undefined,
      lng:
        portal === 'CLIENTE' || portal === 'LOJA'
          ? signupPinCoords.lng
          : undefined,
      estradaDeChao: signupForm.estradaDeChao,
      cidadeCapital: signupForm.cidadeCapital,
      chavePix: signupForm.chavePix.trim(),
      tipoVeiculo: signupForm.tipoVeiculo,
      fotoRosto: portal === 'ENTREGADOR' ? signupForm.fotoRosto : undefined,
      logoDataUrl: portal === 'LOJA' ? signupForm.logoDataUrl : undefined,
      termoAssinadoDataUrl:
        portal === 'LOJA' || portal === 'ENTREGADOR'
          ? signupForm.termoAssinadoDataUrl
          : undefined,
      termoAssinadoNome:
        portal === 'LOJA' || portal === 'ENTREGADOR'
          ? signupForm.termoAssinadoNome
          : undefined,
      rgIdentidadeDataUrl:
        portal === 'LOJA' ? signupForm.rgIdentidadeDataUrl : undefined,
      rgIdentidadeNome:
        portal === 'LOJA' ? signupForm.rgIdentidadeNome : undefined,
      cnhArquivoDataUrl:
        portal === 'ENTREGADOR' && signupForm.tipoVeiculo === 'MOTO'
          ? signupForm.cnhArquivoDataUrl
          : undefined,
      cnhArquivoNome:
        portal === 'ENTREGADOR' && signupForm.tipoVeiculo === 'MOTO'
          ? signupForm.cnhArquivoNome
          : undefined,
      crlvArquivoDataUrl:
        portal === 'ENTREGADOR' && signupForm.tipoVeiculo === 'MOTO'
          ? signupForm.crlvArquivoDataUrl
          : undefined,
      crlvArquivoNome:
        portal === 'ENTREGADOR' && signupForm.tipoVeiculo === 'MOTO'
          ? signupForm.crlvArquivoNome
          : undefined,
      deviceId: portal === 'ENTREGADOR' ? getDeviceId() : undefined,
      termosAceitos: portal === 'CLIENTE' ? termsAccepted : true,
      emailVerificado: portal === 'CLIENTE' ? true : undefined,
    });

    if (!result) {
      pendingPortalRef.current = null;
      setPortalSubmitting(false);
      return;
    }

    if (
      result.errorCode === 'CPF_ALREADY_EXISTS' ||
      result.errorCode === 'EMAIL_ALREADY_EXISTS_IN_APP'
    ) {
      pendingPortalRef.current = null;
      setPortalSubmitting(false);
      const dupMsg =
        result.error ||
        (result.errorCode === 'CPF_ALREADY_EXISTS'
          ? 'Este CPF já está cadastrado neste app.'
          : 'Este e-mail já está cadastrado neste app.');
      if (result.errorCode === 'CPF_ALREADY_EXISTS') {
        setSignupCpfDuplicateError(dupMsg);
      }
      setPortalFormError(dupMsg);
      clearAuthError();
      return;
    }

    if (portal === 'CLIENTE') {
      resetClienteSignupOtpState();
    }

    if (portal === 'ENTREGADOR' && result.targetId) {
      selfRegisteredEntregadorRef.current = result.targetId;
      setVerifiedEntregadorId(result.targetId);
      // Já tirou a selfie oficial neste cadastro; no próximo login exigirá reconhecimento facial
      setEntregadorFaceSessionOk(true);
    }

    if (result.session?.emailVerificado) {
      enterPortalWithSplash(portal);
      pendingPortalRef.current = null;
    } else {
      setGateOtpCode('');
      setGateError(null);
      setGateInfo(
        'Verifique seu e-mail e clique no link para confirmar.'
      );
    }
    setPortalSubmitting(false);
  };

  const openClienteForgotPassword = (
    prefillCpf = '',
    prefillEmail = ''
  ) => {
    const cleanCpf = stripDocumentDigits(prefillCpf);
    setClienteResetCpf(cleanCpf.length === 11 ? maskCpf(cleanCpf) : '');
    setClienteResetEmail(
      prefillEmail.includes('@') ? prefillEmail.trim().toLowerCase() : ''
    );
    setClienteResetAuthEmail('');
    setClienteResetCode('');
    setClienteResetToken('');
    setClienteResetNewPassword('');
    setClienteResetConfirmPassword('');
    setClienteResetCooldown(0);
    setClienteResetLocked(false);
    setClienteResetBusy(false);
    setClienteResetStep('email');
    setLoginSuccessMsg(null);
    setResetSentMsg(null);
    setPortalFormError(null);
    clearAuthError();
    setPortalAuthView('esqueci');
  };

  const checkSignupClienteCpfDuplicate = async (rawCpf: string) => {
    const digits = stripDocumentDigits(rawCpf);
    if (digits.length !== 11 || !isValidCpf(digits)) {
      setSignupCpfDuplicateError(null);
      return;
    }
    if (lastCheckedSignupCpfRef.current === digits) return;
    lastCheckedSignupCpfRef.current = digits;
    const existsInLoaded = Boolean(
      data?.clientes.some((c) => stripDocumentDigits(c.cpf) === digits)
    );
    if (existsInLoaded) {
      const dupMsg = 'Este CPF já está cadastrado.';
      setSignupCpfDuplicateError(dupMsg);
      setPortalFormError(dupMsg);
      clearAuthError();
    } else {
      setSignupCpfDuplicateError(null);
    }
  };

  const handleClienteEmailResetRequest = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    clearAuthError();
    setPortalFormError(null);
    setResetSentMsg(null);

    const emailClean = clienteResetEmail.trim().toLowerCase();
    if (!isValidEmail(emailClean)) {
      setPortalFormError('Informe o e-mail cadastrado na sua conta.');
      return;
    }

    setClienteResetBusy(true);
    try {
      // Confirma se o e-mail existe na coleção de clientes
      let foundAuthEmail = '';
      let accountExists = false;

      const localMatch = data?.clientes.find(
        (c) => String(c.email ?? '').trim().toLowerCase() === emailClean
      );
      if (localMatch) {
        accountExists = true;
      }

      const firestoreMatch = await findPortalTargetByEmail(
        'CLIENTE',
        emailClean
      );
      if (firestoreMatch) {
        accountExists = true;
        foundAuthEmail = firestoreMatch.authEmail || emailClean;
      }

      if (!accountExists) {
        setPortalFormError(ACCOUNT_NOT_FOUND_FOR_RESET_MSG);
        return;
      }

      const resp = await fetch('/api/auth/cliente-email-otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailClean,
          purpose: 'PASSWORD_RESET',
        }),
      });
      const body = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        retryAfterSeconds?: number;
        resendCooldownSeconds?: number;
      };

      if (!resp.ok || !body.ok) {
        if (resp.status === 429 && typeof body.retryAfterSeconds === 'number') {
          setClienteResetCooldown(body.retryAfterSeconds);
          setClienteResetEmail(emailClean);
          setClienteResetAuthEmail(foundAuthEmail || emailClean);
          setClienteResetStep('code');
        }
        setPortalFormError(
          body.error || 'Não foi possível enviar o código para seu e-mail.'
        );
        return;
      }

      setClienteResetEmail(emailClean);
      setClienteResetAuthEmail(foundAuthEmail || emailClean);
      setClienteResetCode('');
      setClienteResetToken('');
      setClienteResetLocked(false);
      setClienteResetCooldown(body.resendCooldownSeconds ?? 60);
      setClienteResetStep('code');
      setResetSentMsg(
        'Código de 6 números enviado para seu e-mail. Válido por 10 minutos.'
      );
    } catch {
      setPortalFormError(
        'Erro de conexão ao enviar o código de recuperação.'
      );
    } finally {
      setClienteResetBusy(false);
    }
  };

  const handleClienteEmailResetVerifyCode = async (
    e?: React.FormEvent,
    codeOverride?: string
  ) => {
    if (e) e.preventDefault();
    clearAuthError();
    setPortalFormError(null);

    const emailClean = clienteResetEmail.trim().toLowerCase();
    const cleanCode = (codeOverride ?? clienteResetCode)
      .replace(/\D/g, '')
      .slice(0, 6);

    if (cleanCode.length !== 6) {
      setPortalFormError('Digite os 6 números do código enviado ao seu e-mail.');
      return;
    }

    setClienteResetBusy(true);
    try {
      const resp = await fetch('/api/auth/cliente-email-otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailClean,
          purpose: 'PASSWORD_RESET',
          code: cleanCode,
        }),
      });
      const body = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        verificationToken?: string;
        locked?: boolean;
        error?: string;
      };

      if (!resp.ok || !body.ok || !body.verificationToken) {
        if (body.locked) {
          setClienteResetLocked(true);
          setClienteResetCooldown(0);
        }
        setPortalFormError(
          body.error || 'Código incorreto. Tente novamente.'
        );
        return;
      }

      setClienteResetToken(body.verificationToken);
      setClienteResetLocked(false);
      setClienteResetNewPassword('');
      setClienteResetConfirmPassword('');
      setResetSentMsg(null);
      setClienteResetStep('new_password');
    } catch {
      setPortalFormError('Erro de conexão ao verificar o código.');
    } finally {
      setClienteResetBusy(false);
    }
  };

  const handleClienteEmailResetConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAuthError();
    setPortalFormError(null);

    const emailClean = clienteResetEmail.trim().toLowerCase();
    if (!clienteResetToken) {
      setPortalFormError(
        'Confirme o código de 6 números antes de criar a nova senha.'
      );
      setClienteResetStep('email');
      return;
    }
    if (clienteResetNewPassword !== clienteResetConfirmPassword) {
      setPortalFormError('As duas senhas digitadas não conferem.');
      return;
    }
    const pwdErr = validateStrongPassword(clienteResetNewPassword);
    if (pwdErr) {
      setPortalFormError(pwdErr);
      return;
    }

    setClienteResetBusy(true);
    try {
      const resp = await fetch('/api/auth/cliente-email-otp/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailClean,
          authEmail: clienteResetAuthEmail || emailClean,
          resetToken: clienteResetToken,
          newPassword: clienteResetNewPassword,
          confirmPassword: clienteResetConfirmPassword,
        }),
      });
      const body = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!resp.ok || !body.ok) {
        setPortalFormError(
          body.error || 'Não foi possível salvar a nova senha.'
        );
        return;
      }

      clearForcedPasswordResetState(emailClean);
      setForcedResetTick((t) => t + 1);
      setLoginIdentifier(emailClean);
      setLoginPassword('');
      setClienteResetCode('');
      setClienteResetToken('');
      setClienteResetNewPassword('');
      setClienteResetConfirmPassword('');
      setClienteResetStep('email');
      setResetSentMsg(null);
      setPortalFormError(null);
      setLoginSuccessMsg('Senha alterada com sucesso');
      setPortalAuthView('login');
    } catch {
      setPortalFormError('Erro de conexão ao salvar a nova senha.');
    } finally {
      setClienteResetBusy(false);
    }
  };

  const handleConfirmDeleteClienteByCpf = async () => {
    if (!cpfConflictValue) return;
    setClienteDeletingCpf(true);
    setPortalFormError(null);
    clearAuthError();
    try {
      const formatted = maskCpf(cpfConflictValue);
      lastCheckedSignupCpfRef.current = '';
      setSignupForm((f) => ({
        ...f,
        nome: '',
        email: '',
        password: '',
        telefone: '',
        cpf: formatted,
        endereco: '',
      }));
      setTermsAccepted(false);
      setPortalAuthView('cadastro');
      notify(
        'ok',
        'Preencha os dados para criar sua nova conta ou faça login com seu e-mail.'
      );
    } finally {
      setClienteDeletingCpf(false);
    }
  };

  const handleRequestPasswordRecovery = async (
    e: React.FormEvent,
    portal: AppMode
  ) => {
    e.preventDefault();
    clearAuthError();
    setPortalFormError(null);
    setResetSentMsg(null);

    const cleanResetEmail = resetEmail.trim().toLowerCase();
    if (!isValidEmail(cleanResetEmail)) {
      setPortalFormError(
        portal === 'ADM'
          ? 'Informe o e-mail do ADM cadastrado.'
          : 'Informe o e-mail cadastrado.'
      );
      return;
    }
    setPortalSubmitting(true);
    try {
      const ok = await sendPasswordReset(cleanResetEmail, portal);
      if (ok) {
        setResetEmail(cleanResetEmail);
        setPortalFormError(null);
        setForcedResetTick((t) => t + 1);
        setResetSentMsg(PASSWORD_RESET_LINK_SENT_MSG);
      }
    } finally {
      setPortalSubmitting(false);
    }
  };

  const handleConfirmPasswordRecovery = async (
    e: React.FormEvent,
    _portal: AppMode
  ) => {
    e.preventDefault();
    setPortalFormError(
      'Acesse o link oficial de redefinição enviado pelo Firebase para o seu e-mail.'
    );
  };

  const handleVerifyGateOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeUserEmail) return;
    setGateError(null);
    setGateInfo(null);
    const clean = gateOtpCode.replace(/\D/g, '').slice(0, 6);
    if (clean.length !== 6) {
      setGateError('Digite o código de 6 dígitos enviado para o seu e-mail.');
      return;
    }
    setGateBusy(true);
    try {
      if (customSession) {
        const portalTipo = customSession.portal;
        await apiFetch('/api/auth/portal-verify-email', {
          method: 'POST',
          body: JSON.stringify({
            email: activeUserEmail,
            tipo: portalTipo,
            code: clean,
          }),
        });
        await refreshVerificationStatus();
      }
      setGateOtpCode('');
      if (selfRegisteredEntregadorRef.current) {
        setVerifiedEntregadorId(selfRegisteredEntregadorRef.current);
        setEntregadorFaceSessionOk(true);
        selfRegisteredEntregadorRef.current = null;
      }
      const nextPortal =
        customSession?.portal || pendingPortalRef.current || selectedPortal;
      if (nextPortal && customSession?.portal === nextPortal) {
        enterPortalWithSplash(nextPortal);
        pendingPortalRef.current = null;
      } else {
        pendingPortalRef.current = null;
      }
      notify('ok', 'E-mail confirmado com sucesso!');
    } catch (err: unknown) {
      setGateError(
        err instanceof Error ? err.message : 'Código inválido ou expirado.'
      );
    } finally {
      setGateBusy(false);
    }
  };

  const handleResendGateCode = async () => {
    if (!activeUserEmail || !customSession) return;
    setGateError(null);
    setGateInfo(null);
    setGateBusy(true);
    try {
      await apiFetch('/api/auth/portal-resend-otp', {
        method: 'POST',
        body: JSON.stringify({
          email: activeUserEmail,
          tipo: customSession.portal,
          nome: activeUserName,
        }),
      });
      setGateInfo(
        'Reenviamos o e-mail de confirmação com o botão CONFIRMAR E-MAIL.'
      );
    } catch (err: unknown) {
      setGateError(
        err instanceof Error
          ? err.message
          : 'Não foi possível reenviar o e-mail agora.'
      );
    } finally {
      setGateBusy(false);
    }
  };

  const handleCheckLinkNow = async () => {
    setGateError(null);
    setGateInfo(null);
    setGateBusy(true);
    const status = await refreshVerificationStatus();
    const verified = Boolean(status?.emailVerificado);
    setGateBusy(false);
    if (!verified) {
      setGateError('Verifique seu e-mail e clique no link para confirmar.');
    } else {
      const nextPortal =
        customSession?.portal || pendingPortalRef.current || selectedPortal;
      if (nextPortal && customSession?.portal === nextPortal) {
        enterPortalWithSplash(nextPortal);
        pendingPortalRef.current = null;
      } else {
        pendingPortalRef.current = null;
      }
    }
  };

  const handleVerifyEntityCode = useCallback(
    async (payload: {
      email: string;
      tipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
      targetId: number;
      code: string;
    }) => {
      try {
        await apiFetch('/api/auth/verify-code', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        await refreshAll();
        notify('ok', 'E-mail do cadastro confirmado com sucesso!');
        return true;
      } catch (err: unknown) {
        notify(
          'err',
          err instanceof Error ? err.message : 'Código de confirmação inválido.'
        );
        return false;
      }
    },
    [apiFetch, refreshAll, notify]
  );

  const handleResendEntityCode = useCallback(
    async (payload: {
      email: string;
      tipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
      targetId: number;
      nome?: string;
    }) => {
      try {
        await apiFetch('/api/auth/send-verification', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        notify('ok', `Novo código enviado para ${payload.email}`);
        return true;
      } catch (err: unknown) {
        notify(
          'err',
          err instanceof Error ? err.message : 'Erro ao reenviar código.'
        );
        return false;
      }
    },
    [apiFetch, notify]
  );

  const handleBackToHomeGate = () => {
    if (!isEditMode && isAuthenticated) {
      return;
    }
    const activeApp = selectedPortal ?? enteredPortal ?? dedicatedApp;
    pendingPortalRef.current = null;
    selfRegisteredEntregadorRef.current = null;
    setEntregadorFaceSessionOk(false);
    setVerifiedEntregadorId(null);
    writeCachedDriverSession(null, false);
    setEnteredPortal(null);
    setSelectedPortal(null);
    setPortalAuthView('login');
    setPortalFormError(null);
    setResetSentMsg(null);
    setTermsAccepted(false);
    clearAuthError();
    if (!isEditMode) {
      setShowPortalLauncher(false);
    } else {
      navigateToSeparatedApp('APPS');
    }
  };

  const handleSignOutAll = async () => {
    const activeDriverId =
      gpsWatchRef.current?.entregadorId ??
      (enteredPortal === 'ENTREGADOR' ? verifiedEntregadorId : null);
    stopGpsWatch();
    if (activeDriverId) {
      const driverObj = latestDataRef.current?.entregadores.find(
        (e) => e.id === activeDriverId
      );
      void syncDriverGpsToFirestore({
        entregadorId: activeDriverId,
        online: false,
        nome: driverObj?.nome,
      });
      if (typeof navigator === 'undefined' || navigator.onLine !== false) {
        try {
          await apiFetch(`/api/entregadores/${activeDriverId}/gps`, {
            method: 'POST',
            body: JSON.stringify({ gpsAtivo: false }),
          });
        } catch {
          // ignore offline/network errors during sign out
        }
      }
    }

    const stayOnDedicatedApp =
      dedicatedApp && dedicatedApp !== 'CLIENTE' ? dedicatedApp : null;
    pendingPortalRef.current = null;
    selfRegisteredEntregadorRef.current = null;
    setEntregadorFaceSessionOk(false);
    setVerifiedEntregadorId(null);
    writeCachedDriverSession(null, false);
    writeOfflineQueue([]);
    setPendingSyncCount(0);
    setEnteredPortal(null);
    setSelectedPortal(stayOnDedicatedApp);
    setShowPortalLauncher(false);
    setPortalAuthView('login');
    setPortalFormError(null);
    setResetSentMsg(null);
    setGateOtpCode('');
    setGateError(null);
    setGateInfo(null);
    setTermsAccepted(false);
    setLoginIdentifier('');
    setLoginPassword('');
    setData(null);
    latestDataRef.current = null;
    resetPortalNavigationHistory(
      stayOnDedicatedApp ? getAppRoutePath(stayOnDedicatedApp) : '/'
    );
    await signOut();
    await purgeAllBrowserCachesAndStorage();
  };

  const handleMenuAction = (
    action:
      | 'PERFIL'
      | 'PEDIDOS'
      | 'ENDERECO'
      | 'MEU_VEICULO'
      | 'CARTOES'
      | 'TROCAR_SENHA'
      | 'CHAT'
      | 'FIDELIDADE'
      | 'FEEDBACK'
      | 'SUPORTE'
      | 'MENSAGENS_SUPORTE'
      | 'SAIR'
  ) => {
    if (action === 'SAIR') {
      void handleSignOutAll();
      return;
    }
    if (action === 'TROCAR_SENHA') {
      setChangePasswordOpen(true);
      return;
    }
    if (action === 'MENSAGENS_SUPORTE') {
      setAdmSupportModalOpen(true);
      return;
    }
    if (action === 'FEEDBACK') {
      if (enteredPortal === 'ADM') {
        setMenuSignal({ type: 'PERFIL', tick: Date.now() });
      } else {
        setFeedbackModalOpen(true);
      }
      return;
    }
    if (action === 'SUPORTE') {
      const origem: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' =
        enteredPortal === 'LOJA'
          ? 'LOJA'
          : enteredPortal === 'ENTREGADOR'
          ? 'ENTREGADOR'
          : 'CLIENTE';
      setSupportModal({
        open: true,
        origem,
        nome: activeUserName || 'Usuário BTMFood',
      });
      return;
    }
    setMenuSignal({ type: action, tick: Date.now() });
  };

  // First-visit notification permission prompt on /cliente (guest or logged-in)
  useEffect(() => {
    const isClienteContext =
      enteredPortal === 'CLIENTE' ||
      (!enteredPortal && !showPortalLauncher);
    if (!isClienteContext) return;
    if (!shouldShowFirstVisitPushPrompt()) return;
    const timer = window.setTimeout(() => {
      if (shouldShowFirstVisitPushPrompt()) {
        setShowPushPrompt(true);
      }
    }, 700);
    return () => window.clearTimeout(timer);
  }, [enteredPortal, showPortalLauncher]);

  // Sync device push subscription with logged-in Cliente account
  useEffect(() => {
    if (enteredPortal !== 'CLIENTE' || customSession?.portal !== 'CLIENTE') {
      return;
    }
    void syncPushSubscriptionIfAllowed({ apiFetch });
  }, [enteredPortal, customSession?.portal, customSession?.targetId, apiFetch]);

  // Listen for Service Worker notification clicks (BTM_OPEN_ORDER) and foreground push updates
  useEffect(() => {
    const unsubscribeFg = subscribeForegroundPushMessages(({ title }) => {
      if (enteredPortal === 'CLIENTE') {
        void silentRefresh();
      }
      if (title) {
        notify('ok', title);
      }
    });

    const handleSwOrderClick = (event: MessageEvent) => {
      const payload = event.data as {
        type?: string;
        pedidoId?: string | number;
      } | null;
      if (payload?.type !== 'BTM_OPEN_ORDER') return;
      const parsed = Number(payload.pedidoId);
      if (Number.isInteger(parsed) && parsed > 0) {
        setPendingDeepLinkOrderId(parsed);
        if (enteredPortal === 'CLIENTE' && customSession?.portal === 'CLIENTE') {
          setMenuSignal({
            type: 'PEDIDOS',
            pedidoId: parsed,
            tick: Date.now(),
          });
          setPendingDeepLinkOrderId(null);
          void silentRefresh();
        } else if (!enteredPortal) {
          openClienteLoginModal('login');
        }
      }
    };

    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', handleSwOrderClick);
    }
    return () => {
      unsubscribeFg();
      if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener(
          'message',
          handleSwOrderClick
        );
      }
    };
  }, [enteredPortal, customSession?.portal]);

  // Open deep-linked order (?pedido=123) automatically once Cliente is logged in
  useEffect(() => {
    if (!pendingDeepLinkOrderId) return;
    if (enteredPortal === 'CLIENTE' && customSession?.portal === 'CLIENTE') {
      setMenuSignal({
        type: 'PEDIDOS',
        pedidoId: pendingDeepLinkOrderId,
        tick: Date.now(),
      });
      setPendingDeepLinkOrderId(null);
      try {
        const cleanUrl = new URL(window.location.href);
        cleanUrl.searchParams.delete('pedido');
        window.history.replaceState(
          null,
          '',
          `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`
        );
      } catch {
        // ignore URL cleanup error
      }
    }
  }, [pendingDeepLinkOrderId, enteredPortal, customSession?.portal]);

  // Close AI Studio edit-mode app switcher popover on outside click
  useEffect(() => {
    if (!editAppSwitcherOpen) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (
        editAppSwitcherRef.current &&
        !editAppSwitcherRef.current.contains(e.target as Node)
      ) {
        setEditAppSwitcherOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [editAppSwitcherOpen]);

  // Seletor rápido de aplicativos exibido EXCLUSIVAMENTE no preview de edição do AI Studio (nunca no app publicado / Play Store)
  const renderEditAppSwitcher = () => {
    if (!isEditMode) return null;
    const activeAppId: AppMode | null =
      enteredPortal ?? selectedPortal ?? dedicatedApp ?? 'CLIENTE';
    return (
      <div ref={editAppSwitcherRef} className="relative">
        <button
          type="button"
          onClick={() => setEditAppSwitcherOpen((prev) => !prev)}
          aria-label="Trocar de aplicativo (Preview)"
          title="Trocar de aplicativo"
          className="h-9 sm:h-10 px-2.5 sm:px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer whitespace-nowrap"
        >
          <LayoutDashboard className="w-4 h-4 shrink-0" />
          <span className="hidden xs:inline sm:inline">Trocar app</span>
        </button>

        {editAppSwitcherOpen && (
          <div className="fixed left-3 right-3 top-16 sm:absolute sm:left-auto sm:right-0 sm:top-12 sm:w-64 max-w-[calc(100vw-1.5rem)] bg-white text-neutral-800 rounded-2xl border border-[#FFD6BA] shadow-2xl overflow-hidden z-50">
            <div className="bg-[#FF6A00] text-white px-3.5 py-2.5 flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold">
                Trocar de aplicativo
              </span>
              <button
                type="button"
                onClick={() => setEditAppSwitcherOpen(false)}
                aria-label="Fechar seletor de aplicativos"
                className="w-6 h-6 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-2 space-y-1">
              {PORTAL_ENTRIES.map((portal) => {
                const isActive = activeAppId === portal.id && !showPortalLauncher;
                return (
                  <button
                    key={portal.id}
                    type="button"
                    onClick={() => {
                      setEditAppSwitcherOpen(false);
                      navigateToSeparatedApp(portal.id);
                    }}
                    className={`w-full px-2.5 py-2 rounded-xl text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#FFF0E6] text-[#FF6A00] font-extrabold'
                        : 'hover:bg-neutral-50 text-neutral-800 font-bold'
                    }`}
                  >
                    <img
                      src={portal.appIconUrl}
                      alt={portal.homeTitle}
                      className="w-8 h-8 rounded-lg object-contain p-1 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs leading-tight truncate">
                        {portal.homeTitle}
                      </p>
                      <p className="text-[10px] text-neutral-500 font-semibold truncate">
                        {portal.routePath}
                      </p>
                    </div>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#FF6A00] shrink-0" />
                    )}
                  </button>
                );
              })}

              <div className="pt-1 mt-1 border-t border-[#FFE5D4]">
                <button
                  type="button"
                  onClick={() => {
                    setEditAppSwitcherOpen(false);
                    navigateToSeparatedApp('APPS');
                  }}
                  className="w-full px-2.5 py-2 rounded-xl text-xs font-extrabold text-[#FF6A00] hover:bg-[#FFF0E6] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  Ver tela com os 4 apps
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const handleAllowPushPrompt = async () => {
    if (pushPromptBusy) return;
    setPushPromptBusy(true);
    try {
      const res = await enableClientPushNotifications({
        requestPermission: true,
        apiFetch: enteredPortal === 'CLIENTE' ? apiFetch : undefined,
      });
      setShowPushPrompt(false);
      if (res.ok) {
        notify(
          'ok',
          'Notificações do BTMFood ativadas! Você receberá avisos de pedidos e promoções.'
        );
      } else if (res.error) {
        notify('err', res.error);
      }
    } finally {
      setPushPromptBusy(false);
    }
  };

  const handleDismissPushPrompt = () => {
    markPushPromptAnswered();
    setShowPushPrompt(false);
  };

  // Proteção Anti-Hack: ao errar a senha 3 vezes, joga o usuário para fora e trava o histórico na tela de erro até reiniciar o app
  useEffect(() => {
    if (!antiHackLockout?.active) return;
    setEnteredPortal(null);
    setData(null);
    setLoginPassword('');
    setChangePasswordOpen(false);
    setPortalSubmitting(false);

    const trapBack = () => {
      try {
        window.history.pushState({ btmAntiHackLocked: true }, '', window.location.pathname);
      } catch {
        // ignore history error
      }
    };
    trapBack();
    const handlePop = () => {
      trapBack();
    };
    const handleAndroidBack = (event: Event) => {
      event.preventDefault();
      trapBack();
    };
    window.addEventListener('popstate', handlePop);
    document.addEventListener('backbutton', handleAndroidBack, false);
    return () => {
      window.removeEventListener('popstate', handlePop);
      document.removeEventListener('backbutton', handleAndroidBack, false);
    };
  }, [antiHackLockout?.active]);

  // Tela cheia de erro na página (Proteção Anti-Hack — obriga reiniciar o app)
  if (antiHackLockout?.active) {
    const handleForceRestartApp = () => {
      try {
        const targetPath = window.location.pathname || '/';
        window.location.replace(targetPath);
        window.setTimeout(() => {
          window.location.reload();
        }, 120);
      } catch {
        window.location.reload();
      }
    };

    return (
      <div className="min-h-screen w-full bg-[#111318] text-white flex flex-col items-center justify-center p-5 select-none">
        <div className="w-full max-w-md rounded-3xl bg-[#1A1D24] border border-red-500/40 shadow-2xl p-6 sm:p-8 space-y-5 text-center">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-red-600/20 border border-red-500/50 text-red-400 flex items-center justify-center">
            <ShieldAlert className="w-9 h-9" />
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] font-mono font-bold tracking-wider uppercase text-red-400">
              HTTP 429 · {antiHackLockout.code}
            </p>
            <h1 className="text-xl sm:text-2xl font-black text-white leading-tight">
              Erro na página — Acesso bloqueado
            </h1>
          </div>

          <div className="rounded-2xl bg-red-950/50 border border-red-500/30 p-4 text-xs sm:text-sm text-red-100 leading-relaxed space-y-2">
            <p className="font-bold text-red-200">
              Proteção Anti-Hack ativada
            </p>
            <p>
              Você errou a senha 3 vezes seguidas. Por segurança, sua sessão foi encerrada e esta página foi bloqueada.
            </p>
            <p className="text-red-200/90 font-semibold">
              Feche e abra o aplicativo novamente ou clique no botão abaixo para reiniciar o app.
            </p>
          </div>

          <button
            type="button"
            onClick={handleForceRestartApp}
            className="w-full h-12 rounded-2xl bg-red-600 hover:bg-red-700 active:scale-[0.99] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Reiniciar aplicativo
          </button>
        </div>
      </div>
    );
  }

  // Loading Gate (no white flash)
  if (loading) {
    const loadingPortalMeta =
      PORTAL_ENTRIES.find((p) => p.id === (enteredPortal || selectedPortal)) ??
      null;
    const loadingIconUrl = loadingPortalMeta?.appIconUrl ?? BTMFOOD_LOGO_URL;
    const loadingTitle = loadingPortalMeta?.homeTitle ?? 'BTMFood';
    return (
      <div className="min-h-screen bg-[#FF4D00] text-white flex flex-col items-center justify-center p-6 select-none">
        <div className="relative flex items-center justify-center">
          <div className="relative z-10 w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center btm-splash-logo">
            <img
              src={loadingIconUrl}
              alt={loadingTitle}
              className="w-full h-full object-contain"
            />
          </div>
        </div>
        <div className="mt-7 flex flex-col items-center gap-2.5 w-full max-w-[220px] text-center">
          <p className="text-lg font-extrabold tracking-tight text-white">
            {loadingTitle}
          </p>
          <p className="text-xs font-bold text-white/90">Carregando...</p>
        </div>
      </div>
    );
  }

  // Device security block (Dev Mode / Lucky Patcher)
  const isProtectedPortal =
    selectedPortal === 'ENTREGADOR' ||
    selectedPortal === 'LOJA' ||
    enteredPortal === 'ENTREGADOR' ||
    enteredPortal === 'LOJA';

  if (enteringSplashPortal) {
    const splashPortalMeta =
      PORTAL_ENTRIES.find((p) => p.id === enteringSplashPortal) ??
      PORTAL_ENTRIES[0];
    return (
      <div className="fixed inset-0 z-[100] bg-[#FF4D00] text-white flex flex-col items-center justify-center px-6 select-none">
        <div className="relative flex items-center justify-center">
          <div className="relative z-10 w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center btm-splash-logo">
            <img
              src={splashPortalMeta.appIconUrl}
              alt={splashPortalMeta.homeTitle}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-2.5 w-full max-w-[260px] text-center">
          <p className="text-lg sm:text-xl font-extrabold tracking-tight text-white leading-tight">
            {splashPortalMeta.homeTitle}
          </p>
          <p className="text-sm font-bold text-white/90">
            Carregando...
          </p>
          <div className="w-full max-w-[220px] h-1.5 rounded-full bg-white/25 overflow-hidden mt-1">
            <div className="h-full rounded-full bg-white btm-splash-bar" />
          </div>
        </div>
      </div>
    );
  }

  if (deviceBlockIssue && isProtectedPortal) {
    return (
      <DeviceSecurityBlocker
        issue={deviceBlockIssue}
        onRecheck={recheckDeviceSecurity}
        onBackHome={isEditMode ? handleBackToHomeGate : undefined}
        onSignOut={isAuthenticated ? handleSignOutAll : undefined}
      />
    );
  }

  if (inAppResetOobCode || inAppResetDone || inAppResetError) {
    return (
      <div className="min-h-screen w-full bg-[#FFF6EE] flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white rounded-3xl border border-[#FFD6BA] shadow-xl p-6 space-y-4">
          <div className="text-center space-y-1">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] mx-auto flex items-center justify-center mb-2">
              <KeyRound className="w-6 h-6" />
            </div>
            <h1 className="text-lg font-extrabold text-neutral-900">
              Redefinir senha
            </h1>
            {inAppResetEmail && (
              <p className="text-xs font-semibold text-neutral-600">
                Conta: {inAppResetEmail}
              </p>
            )}
          </div>

          {inAppResetDone ? (
            <div className="space-y-4 text-center">
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                Senha redefinida com sucesso! Seu login foi liberado — entre agora com a sua nova senha.
              </div>
              <button
                type="button"
                onClick={() => {
                  setInAppResetOobCode(null);
                  setInAppResetDone(false);
                  setInAppResetError(null);
                  setPortalAuthView('login');
                  setPortalFormError(null);
                  clearAuthError();
                }}
                className="w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors"
              >
                Ir para o Login
              </button>
            </div>
          ) : inAppResetOobCode ? (
            <form
              onSubmit={(e) => void handleInAppOobPasswordReset(e)}
              className="space-y-3"
            >
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  Nova senha (diferente das 2 últimas) *
                </label>
                <PasswordInput
                  required
                  minLength={6}
                  placeholder="Digite sua nova senha"
                  value={inAppResetNewPassword}
                  onChange={(e) => setInAppResetNewPassword(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  Confirmar nova senha *
                </label>
                <PasswordInput
                  required
                  minLength={6}
                  placeholder="Repita sua nova senha"
                  value={inAppResetConfirmPassword}
                  onChange={(e) => setInAppResetConfirmPassword(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                />
              </div>

              {inAppResetError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                  {inAppResetError}
                </div>
              )}

              <button
                type="submit"
                disabled={inAppResetBusy}
                className="w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50"
              >
                {inAppResetBusy ? 'Salvando nova senha...' : 'Salvar nova senha'}
              </button>
            </form>
          ) : (
            <div className="space-y-4 text-center">
              <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                {inAppResetError}
              </div>
              <button
                type="button"
                onClick={() => {
                  setInAppResetError(null);
                  setPortalAuthView('esqueci');
                  if (typeof window !== 'undefined') {
                    window.history.replaceState({}, '', window.location.pathname || '/');
                  }
                }}
                className="w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors"
              >
                Solicitar novo link por e-mail
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Hub público dos 4 Aplicativos (/apps) — acessível em qualquer momento sem alterar a página inicial (/)
  if (showPortalLauncher) {
    const portalOrderLabels: Record<AppMode, string> = {
      CLIENTE: '1 · Pedir comida',
      LOJA: '2 · Para lojas e restaurantes',
      ENTREGADOR: '3 · Para entregadores',
      ADM: '4 · Gestão da plataforma',
    };

    const handleHubCardClick = (
      e: React.MouseEvent<HTMLAnchorElement>,
      portalId: AppMode
    ) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      e.preventDefault();
      if (portalId === 'ENTREGADOR' || portalId === 'LOJA') {
        recheckDeviceSecurity();
      }
      navigateToSeparatedApp(portalId);
    };

    return (
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#FFF7F0] flex flex-col">
        {/* Cabeçalho Hero Laranja BTM Food */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#D94A00] text-white px-4 sm:px-6 pt-5 pb-20 sm:pt-7 sm:pb-24 rounded-b-[2rem] sm:rounded-b-[2.75rem] shadow-xl shadow-[#FF6600]/25">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-amber-300/20 blur-3xl"
          />

          <div className="relative max-w-5xl mx-auto">
            <div className="flex items-center justify-between gap-4 pb-6 sm:pb-8">
              <a
                href="/"
                onClick={(e) => handleHubCardClick(e, 'CLIENTE')}
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-bold text-white/95 hover:text-white bg-white/15 hover:bg-white/25 px-4 py-2 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                Voltar ao BTM Food
              </a>
              <PWAInstallButton />
            </div>

            <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
              <img
                src={BTMFOOD_LOGO_URL}
                alt="BTM Food"
                referrerPolicy="no-referrer"
                className="w-28 h-28 sm:w-36 sm:h-36 object-contain mb-3 sm:mb-4"
              />
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
                Central BTM Food
              </h1>
              <p className="mt-2.5 text-sm sm:text-base font-medium text-white/92 max-w-xl leading-relaxed">
                Escolha o aplicativo ideal para pedir, vender, entregar ou administrar — todos integrados em tempo real.
              </p>
            </div>
          </div>
        </section>

        {/* Grade clicável dos 4 Aplicativos */}
        <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 -mt-12 sm:-mt-16 pb-10">
          {maintenanceMode && (
            <div className="mb-5 p-4 sm:p-5 rounded-2xl bg-red-50 border border-red-200 text-center space-y-1 shadow-sm">
              <p className="text-sm font-extrabold text-red-700">
                BTMFood em manutenção, voltamos já!
              </p>
              <p className="text-xs sm:text-sm text-red-600 font-medium">
                Cliente, Loja e Entregador estão pausados temporariamente. Apenas a BTM Área Administrativa está liberada.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {PORTAL_ENTRIES.map((portal) => (
              <a
                key={portal.id}
                href={portal.routePath}
                onClick={(e) => handleHubCardClick(e, portal.id)}
                className="group rounded-3xl bg-white border border-[#FF6600]/15 hover:border-[#FF6600] shadow-lg shadow-[#FF6600]/10 hover:shadow-xl hover:shadow-[#FF6600]/20 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between p-5 sm:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6600]"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] p-2 shrink-0 shadow-md shadow-[#FF6600]/25 ring-1 ring-inset ring-white/20 flex items-center justify-center">
                    <img
                      src={portal.appIconUrl}
                      alt={portal.homeTitle}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <p className="text-xs font-bold text-[#FF6600] tracking-wide">
                      {portalOrderLabels[portal.id]}
                    </p>
                    <h2 className="mt-1 font-display text-lg sm:text-xl font-extrabold tracking-tight text-neutral-900 leading-snug group-hover:text-[#FF6600] transition-colors">
                      {portal.homeTitle}
                    </h2>
                    <p className="mt-1.5 text-sm text-neutral-600 leading-relaxed">
                      {portal.homeSubtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                  <span className="text-xs font-mono font-bold text-[#FF6600]/80 bg-[#FFF0E6] px-2.5 py-1 rounded-lg">
                    {portal.routePath}
                  </span>
                  <span className="min-h-[42px] px-5 py-2 rounded-xl bg-[#FF6600] group-hover:bg-[#E55A00] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-sm shadow-[#FF6600]/25 transition-all whitespace-nowrap">
                    Acessar app
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <footer className="mt-8 pt-5 border-t border-[#FF6600]/15 text-center">
            <p className="text-xs font-semibold text-neutral-500">
              BTM Food · Bora Tá na Mesa!
            </p>
          </footer>
        </main>
      </div>
    );
  }

  // Mandatory email verification gate (SOMENTE no cadastro — NUNCA no "Esqueci minha senha")
  const emailGateMatchesActiveApp = Boolean(
    isAuthenticated &&
      !isEmailConfirmed &&
      portalAuthView !== 'esqueci' &&
      !showPortalLauncher &&
      (!selectedPortal || customSession?.portal === selectedPortal) &&
      (!dedicatedApp || customSession?.portal === dedicatedApp)
  );
  if (emailGateMatchesActiveApp) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FF6A00] to-[#FF8533] text-white flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white text-neutral-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl border border-[#FFF0E6]">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
              <Mail className="w-7 h-7" />
            </div>
            <div>
              <span className="inline-block text-[11px] font-extrabold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFD6BA] px-2.5 py-0.5 rounded-lg">
                CONFIRMAÇÃO POR E-MAIL
              </span>
              <h1 className="text-lg font-extrabold text-neutral-900 mt-1 leading-tight">
                Verifique seu e-mail e clique no link para confirmar
              </h1>
            </div>
          </div>

          <div className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-4 space-y-1.5 text-xs text-neutral-700">
            <p>
              E-mail cadastrado:{' '}
              <strong className="text-neutral-900 break-all">
                {activeUserEmail || 'Sem e-mail'}
              </strong>
            </p>
            <p>
              Enviamos um e-mail de <strong>btmfoodcaparao@gmail.com</strong> com o
              assunto <strong>&ldquo;Confirme seu cadastro no BTMFood&rdquo;</strong>.
              Clique no botão <strong>CONFIRMAR E-MAIL</strong> dentro dele para
              liberar seu acesso.
            </p>
          </div>

          {gateError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
              {gateError}
            </div>
          )}

          {gateInfo && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
              {gateInfo}
            </div>
          )}

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={gateBusy}
              onClick={handleCheckLinkNow}
              className="w-full h-12 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-40"
            >
              <CheckCircle2 className="w-4 h-4" />
              Já cliquei no link — Entrar no BTMFood
            </button>

            <button
              type="button"
              disabled={gateBusy}
              onClick={handleResendGateCode}
              className="w-full h-11 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-40"
            >
              <RefreshCw className={`w-4 h-4 ${gateBusy ? 'animate-spin' : ''}`} />
              REENVIAR E-MAIL DE CONFIRMAÇÃO
            </button>
          </div>

          <form
            onSubmit={handleVerifyGateOtp}
            className="space-y-2.5 pt-3 border-t border-[#FFF0E6]"
          >
            <label className="block text-[11px] font-bold text-neutral-600">
              Ou digite o código de 6 dígitos enviado no mesmo e-mail:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="000000"
                value={gateOtpCode}
                onChange={(e) => {
                  setGateOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                  if (gateError) setGateError(null);
                }}
                className="flex-1 h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-center text-base font-mono-num font-extrabold tracking-[0.3em] text-[#FF6A00] focus:outline-none focus:border-[#FF6A00]"
              />
              <button
                type="submit"
                disabled={gateBusy || gateOtpCode.replace(/\D/g, '').length !== 6}
                className="h-10 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-extrabold disabled:opacity-40"
              >
                Confirmar
              </button>
            </div>
          </form>

          <button
            type="button"
            onClick={handleSignOutAll}
            className="w-full h-9 rounded-xl text-xs font-bold text-neutral-500 hover:text-[#FF6A00] inline-flex items-center justify-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sair e usar outro e-mail
          </button>
        </div>
      </div>
    );
  }

  // Launcher & Portal Auth Screens
  if (
    !isAuthenticated ||
    !enteredPortal ||
    !isCurrentPortalAuthorized
  ) {
    const activePortalMeta = selectedPortal
      ? PORTAL_ENTRIES.find((p) => p.id === selectedPortal) ?? null
      : null;

    if (activePortalMeta) {
      const isOwnerEntregadorTyped = false;
      const canQuickEnterPortal = Boolean(
        customSession &&
          customSession.portal === activePortalMeta.id &&
          isEmailConfirmed
      );

      const isClientePortal = activePortalMeta.id === 'CLIENTE';
      const isUnifiedLoginPortal =
        activePortalMeta.id === 'CLIENTE' ||
        activePortalMeta.id === 'LOJA' ||
        activePortalMeta.id === 'ENTREGADOR';

      if (maintenanceMode && activePortalMeta.id !== 'ADM') {
        return (
          <div className="min-h-screen w-full bg-[#FF6A00] text-white flex flex-col items-center justify-center p-6 text-center">
            <div className="max-w-md w-full bg-white text-neutral-900 rounded-3xl p-7 shadow-2xl space-y-5">
              <div className="flex flex-col items-center gap-3">
                <img
                  src={activePortalMeta.appIconUrl}
                  alt={activePortalMeta.homeTitle}
                  className="w-20 h-20 rounded-3xl object-contain p-2 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-md shadow-[#FF6600]/25 ring-1 ring-inset ring-white/20"
                />
                <div className="w-12 h-12 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center">
                  <Wrench className="w-6 h-6" />
                </div>
              </div>
              <div className="space-y-2">
                <h1 className="text-2xl font-black text-[#FF6A00] leading-tight">
                  BTMFOOD em manutenção, voltamos já!
                </h1>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Estamos fazendo melhorias no aplicativo. Pedidos, entregas e novos cadastros voltam automaticamente assim que terminarmos.
                </p>
              </div>
              {isEditMode && (
                <button
                  type="button"
                  onClick={handleBackToHomeGate}
                  className="w-full h-11 rounded-2xl bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] text-xs font-extrabold transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Voltar aos aplicativos BTMFood
                </button>
              )}
            </div>
          </div>
        );
      }

      return (
        <div
          className={
            isUnifiedLoginPortal
              ? 'min-h-screen w-full max-w-full overflow-x-clip bg-white text-neutral-800 flex flex-col items-center justify-center px-5 py-8 sm:py-10 apk-keyboard-safe'
              : 'min-h-screen w-full max-w-full overflow-x-clip bg-gradient-to-br from-[#FF6A00] to-[#FF8533] text-white flex items-center justify-center p-3 sm:p-4 apk-keyboard-safe'
          }
        >
          <div
            className={
              isUnifiedLoginPortal
                ? `w-full ${
                    portalAuthView === 'cadastro' ? 'max-w-lg' : 'max-w-sm'
                  } mx-auto bg-white text-neutral-800 space-y-5`
                : 'max-w-lg w-full bg-white text-neutral-800 rounded-3xl p-4 sm:p-8 space-y-4 sm:space-y-5 shadow-2xl border border-[#FFF0E6] my-2 sm:my-4 overflow-hidden'
            }
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              {isClientePortal ? (
                <button
                  type="button"
                  onClick={() => {
                    setShowPortalLauncher(false);
                    setSelectedPortal(null);
                    setPortalFormError(null);
                    clearAuthError();
                  }}
                  aria-label="Voltar para a tela principal do app Cliente"
                  title="Voltar para a tela principal"
                  className="w-10 h-10 rounded-full bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shadow-xs transition-all active:scale-95 cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5 shrink-0" />
                </button>
              ) : isEditMode ? (
                <button
                  type="button"
                  onClick={() => {
                    navigateToSeparatedApp('APPS');
                  }}
                  className={
                    isUnifiedLoginPortal
                      ? 'inline-flex items-center gap-1.5 text-xs font-bold text-neutral-500 hover:text-[#FF6A00] transition-colors'
                      : 'inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6A00] hover:underline'
                  }
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                  Trocar de aplicativo
                </button>
              ) : (
                <span />
              )}
              <PWAInstallButton />
            </div>

            {isUnifiedLoginPortal ? (
              <div className="flex flex-col items-center justify-center pt-1 pb-1 text-center space-y-2">
                <img
                  src={activePortalMeta.appIconUrl}
                  alt={activePortalMeta.homeTitle}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-contain p-2.5 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-lg shadow-[#FF6600]/25 ring-1 ring-inset ring-white/20"
                />
                <div className="space-y-0.5">
                  <span className="inline-block text-[11px] font-extrabold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFD6BA] px-2.5 py-0.5 rounded-full">
                    {activePortalMeta.loginBadge}
                  </span>
                  <h1 className="text-2xl font-black tracking-tight text-neutral-900">
                    {portalAuthView === 'cadastro'
                      ? 'Crie uma conta'
                      : portalAuthView === 'esqueci'
                      ? activePortalMeta.id === 'CLIENTE'
                        ? 'Esqueci minha senha'
                        : 'Esqueceu a senha'
                      : 'Fazer login'}
                  </h1>
                  <p className="text-xs text-neutral-500 font-medium">
                    {portalAuthView === 'cadastro'
                      ? activePortalMeta.id === 'LOJA'
                        ? 'Cadastre sua loja, baixe e assine os termos para análise'
                        : activePortalMeta.id === 'ENTREGADOR'
                        ? 'Cadastre-se como entregador parceiro com reconhecimento facial'
                        : 'Preencha seus dados para pedir no BTMFood'
                      : portalAuthView === 'esqueci'
                      ? 'Recupere o acesso com confirmação no seu e-mail'
                      : activePortalMeta.id === 'LOJA'
                      ? 'Acesse o painel da sua loja ou acompanhe a análise de assinatura'
                      : activePortalMeta.id === 'ENTREGADOR'
                      ? 'Entre com e-mail/CPF e confirme seu rosto para iniciar entregas'
                      : 'Entre para pedir nas lojas e aproveitar promoções'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={activePortalMeta.appIconUrl}
                  alt={activePortalMeta.loginTitle}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-contain p-1.5 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shrink-0 shadow-sm shadow-[#FF6600]/20 ring-1 ring-inset ring-white/20"
                />
                <div className="min-w-0">
                  <span className="inline-block text-[11px] font-extrabold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFD6BA] px-2.5 py-0.5 rounded-lg mb-1">
                    {activePortalMeta.loginBadge}
                  </span>
                  <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-neutral-900 leading-tight">
                    {activePortalMeta.loginTitle}
                  </h1>
                </div>
              </div>
            )}

            {canQuickEnterPortal && activePortalMeta.id !== 'ENTREGADOR' ? (
              <div className="space-y-4">
                {!isUnifiedLoginPortal && (
                  <div className="bg-[#FFF0E6] p-3.5 sm:p-4 rounded-2xl border border-[#FF6A00]/20">
                    <p className="text-sm text-neutral-700 leading-relaxed">
                      {activePortalMeta.loginDescription}
                    </p>
                  </div>
                )}

                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-3 text-xs text-emerald-800 flex items-center justify-between gap-2">
                  <span className="truncate">
                    Conectado como{' '}
                    <strong>{activeUserEmail || activeUserName}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={handleSignOutAll}
                    className="font-bold text-[#FF6A00] hover:underline shrink-0"
                  >
                    Trocar conta
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (customSession?.portal !== activePortalMeta.id) {
                      setPortalFormError(
                        'Faça login com sua conta cadastrada neste aplicativo.'
                      );
                      return;
                    }
                    enterPortalWithSplash(activePortalMeta.id);
                  }}
                  className={
                    isUnifiedLoginPortal
                      ? 'w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FF6A00]/25'
                      : 'w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25'
                  }
                >
                  {activePortalMeta.icon}
                  {activePortalMeta.loginButton}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {activePortalMeta.id === 'ADM' && (
                  <div className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-xl px-3.5 py-2.5 text-xs text-neutral-700 font-semibold leading-relaxed">
                    Acesso restrito com E-mail e Senha cadastrados no sistema.
                  </div>
                )}

                {/* ADM: Sou Administrativo vs Sou Colaborador */}
                {portalAuthView !== 'esqueci' &&
                  portalAuthView !== 'first_adm' &&
                  activePortalMeta.id === 'ADM' && (
                  <div className="grid grid-cols-2 gap-2 bg-[#FFF0E6] p-1 rounded-2xl border border-[#FFD6BA]">
                    <button
                      type="button"
                      onClick={() => {
                        setAdmSubMode('ADMINISTRATIVO');
                        setPortalFormError(null);
                        clearAuthError();
                      }}
                      className={`h-10 rounded-xl text-xs font-extrabold transition-colors ${
                        admSubMode === 'ADMINISTRATIVO'
                          ? 'bg-[#FF6A00] text-white shadow-xs'
                          : 'text-[#FF6A00] hover:bg-white/60'
                      }`}
                    >
                      Sou Administrativo
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAdmSubMode('COLABORADOR');
                        setPortalFormError(null);
                        clearAuthError();
                      }}
                      className={`h-10 rounded-xl text-xs font-extrabold transition-colors ${
                        admSubMode === 'COLABORADOR'
                          ? 'bg-[#FF6A00] text-white shadow-xs'
                          : 'text-[#FF6A00] hover:bg-white/60'
                      }`}
                    >
                      Sou Colaborador / Sócio
                    </button>
                  </div>
                )}

                {/* LOGIN FORM */}
                {portalAuthView === 'login' && (
                  <form
                    onSubmit={(e) =>
                      handlePortalLoginSubmit(e, activePortalMeta.id)
                    }
                    className={isClientePortal ? 'space-y-4' : 'space-y-3'}
                  >
                    <div>
                      <label
                        className={
                          isClientePortal
                            ? 'block text-xs font-bold text-neutral-700 mb-1.5 text-center'
                            : 'block text-xs font-bold text-neutral-700 mb-1'
                        }
                      >
                        {activePortalMeta.id === 'ADM' &&
                        admSubMode === 'COLABORADOR'
                          ? 'E-mail (Colaborador/Sócio) *'
                          : activePortalMeta.id === 'ADM'
                          ? 'E-mail Administrativo *'
                          : 'E-mail *'}
                      </label>
                      <input
                        type="email"
                        required
                        autoComplete="email"
                        placeholder={
                          activePortalMeta.id === 'ADM' &&
                          admSubMode === 'ADMINISTRATIVO'
                            ? 'E-mail do administrador'
                            : 'seu@email.com'
                        }
                        value={loginIdentifier}
                        onChange={(e) => {
                          setLoginIdentifier(e.target.value);
                          if (portalFormError) setPortalFormError(null);
                          if (authError) clearAuthError();
                        }}
                        className={
                          isClientePortal
                            ? 'w-full h-12 px-4 rounded-2xl border border-neutral-200 bg-neutral-50 text-sm text-center placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 transition-all'
                            : 'w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]'
                        }
                      />
                    </div>

                    <div>
                      <label
                        className={
                          isClientePortal
                            ? 'block text-xs font-bold text-neutral-700 mb-1.5 text-center'
                            : 'block text-xs font-bold text-neutral-700 mb-1'
                        }
                      >
                        {activePortalMeta.id === 'ADM' &&
                        admSubMode === 'COLABORADOR'
                          ? 'Senha do Colaborador ou Sócio *'
                          : 'Senha *'}
                      </label>
                      <PasswordInput
                        required
                        placeholder="Sua senha"
                        value={loginPassword}
                        onChange={(e) => {
                          setLoginPassword(e.target.value);
                          if (portalFormError) setPortalFormError(null);
                          if (loginSuccessMsg) setLoginSuccessMsg(null);
                          if (authError) clearAuthError();
                        }}
                        className={
                          isClientePortal
                            ? 'w-full h-12 pl-11 rounded-2xl border border-neutral-200 bg-neutral-50 text-sm text-center placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 transition-all'
                            : 'w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]'
                        }
                      />
                      {activePortalMeta.id === 'CLIENTE' && (
                        <div className="mt-2 flex justify-center">
                          <button
                            type="button"
                            onClick={() =>
                              openClienteForgotPassword(
                                loginIdentifier.includes('@')
                                  ? ''
                                  : loginIdentifier,
                                loginIdentifier.includes('@')
                                  ? loginIdentifier
                                  : ''
                              )
                            }
                            className="text-xs sm:text-sm font-extrabold text-[#FF6A00] hover:underline inline-flex items-center gap-1 cursor-pointer"
                          >
                            <KeyRound className="w-3.5 h-3.5" />
                            Esqueci minha senha
                          </button>
                        </div>
                      )}
                    </div>

                    {loginSuccessMsg && (
                      <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800 font-extrabold text-center flex items-center justify-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{loginSuccessMsg}</span>
                      </div>
                    )}

                    {(() => {
                      void forcedResetTick;
                      const normalizedEmailInput = loginIdentifier
                        .trim()
                        .toLowerCase();
                      const lockState = isValidEmail(normalizedEmailInput)
                        ? getForcedPasswordResetState(normalizedEmailInput)
                        : null;
                      const showForgotSuggestion = Boolean(
                        lockState?.locked && !lockState.resetEmailSent
                      );

                      return (
                        <>
                          {(portalFormError || authError) && (
                            <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold text-center">
                              {portalFormError || authError}
                            </div>
                          )}

                          {showForgotSuggestion && (
                            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-900 font-semibold text-center space-y-2">
                              <p>{PASSWORD_CANCELLED_ERROR}</p>
                              <button
                                type="button"
                                onClick={() => {
                                  if (activePortalMeta.id === 'CLIENTE') {
                                    openClienteForgotPassword(
                                      '',
                                      normalizedEmailInput
                                    );
                                  } else {
                                    setResetEmail(normalizedEmailInput);
                                    setResetSentMsg(null);
                                    setPortalFormError(null);
                                    clearAuthError();
                                    setPortalAuthView('esqueci');
                                  }
                                }}
                                className="px-3 py-1.5 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold hover:bg-[#E55F00] transition-colors"
                              >
                                Redefinir senha por e-mail
                              </button>
                            </div>
                          )}

                          <button
                            type="submit"
                            disabled={portalSubmitting}
                            className={
                              isUnifiedLoginPortal
                                ? 'w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FF6A00]/25 disabled:opacity-50'
                                : 'w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 disabled:opacity-50'
                            }
                          >
                            {activePortalMeta.icon}
                            {portalSubmitting
                              ? 'Entrando...'
                              : isUnifiedLoginPortal
                              ? 'Fazer login'
                              : activePortalMeta.loginButton}
                          </button>
                        </>
                      );
                    })()}

                    {isUnifiedLoginPortal && (
                      <>
                        <div className="relative flex items-center py-0.5">
                          <div className="flex-grow border-t border-neutral-200" />
                          <span className="mx-3 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                            ou
                          </span>
                          <div className="flex-grow border-t border-neutral-200" />
                        </div>

                        <button
                          type="button"
                          disabled={portalSubmitting || googleLoginBusy}
                          onClick={() =>
                            void handlePortalGoogleLogin(activePortalMeta.id)
                          }
                          className="w-full h-12 rounded-full bg-white hover:bg-neutral-50 active:scale-[0.99] border border-neutral-300 text-neutral-800 text-sm font-extrabold transition-all flex items-center justify-center gap-2.5 shadow-xs disabled:opacity-50 cursor-pointer"
                        >
                          <svg
                            className="w-5 h-5 shrink-0"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              fill="#4285F4"
                              d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64z"
                            />
                            <path
                              fill="#34A853"
                              d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.09A12 12 0 0 0 12 24z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.56.38-2.29V6.62H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l4-3.09z"
                            />
                            <path
                              fill="#EA4335"
                              d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l4 3.09c.94-2.84 3.59-4.95 6.71-4.95z"
                            />
                          </svg>
                          <span>
                            {googleLoginBusy
                              ? 'Conectando com Google...'
                              : 'Continuar com Google'}
                          </span>
                        </button>

                        <button
                          type="button"
                          disabled={portalSubmitting || googleLoginBusy}
                          onClick={() => {
                            lastCheckedSignupCpfRef.current = '';
                            setSignupCpfDuplicateError(null);
                            setLoginSuccessMsg(null);
                            resetClienteSignupOtpState();
                            setPortalAuthView('cadastro');
                            setPortalFormError(null);
                            clearAuthError();
                          }}
                          className="w-full h-12 rounded-full bg-[#FFF0E6] hover:bg-[#FFE3D1] border-2 border-[#FFD6BA] text-[#FF6A00] text-sm font-extrabold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                          Crie uma conta
                        </button>
                      </>
                    )}

                    {activePortalMeta.id === 'ADM' &&
                      admSubMode === 'ADMINISTRATIVO' &&
                      Boolean(firebaseUid) &&
                      !isAuthenticated &&
                      needsFirstAdmSetup && (
                        <button
                          type="button"
                          onClick={() => {
                            setFirstAdmEmail(
                              loginIdentifier.includes('@')
                                ? loginIdentifier.trim().toLowerCase()
                                : 'beto.maced@gmail.com'
                            );
                            setFirstAdmPassword('');
                            setFirstAdmConfirmPassword('');
                            setFirstAdmBirthDate('');
                            setPortalFormError(null);
                            clearAuthError();
                            setPortalAuthView('first_adm');
                          }}
                          className="w-full h-12 rounded-2xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border-2 border-[#FF6A00] text-[#FF6A00] text-sm font-extrabold transition-colors flex items-center justify-center gap-2"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          Criar Primeiro ADM
                        </button>
                      )}

                    {activePortalMeta.id !== 'CLIENTE' && (
                      <div className="flex items-center justify-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setResetEmail(
                              loginIdentifier.includes('@')
                                ? loginIdentifier.trim().toLowerCase()
                                : ''
                            );
                            setResetCode('');
                            setResetNewPassword('');
                            setResetStep('request');
                            setResetSentMsg(null);
                            setPortalFormError(null);
                            clearAuthError();
                            setPortalAuthView('esqueci');
                          }}
                          className="text-xs sm:text-sm font-extrabold text-[#FF6A00] hover:underline inline-flex items-center gap-1"
                        >
                          <KeyRound className="w-3.5 h-3.5" />
                          {isUnifiedLoginPortal
                            ? 'Esqueceu a senha'
                            : 'ESQUECI A SENHA'}
                        </button>
                      </div>
                    )}
                  </form>
                )}

                {/* CRIAR PRIMEIRO ADM VIA FIREBASE AUTH */}
                {portalAuthView === 'first_adm' &&
                  activePortalMeta.id === 'ADM' && (
                    <form
                      onSubmit={handleCreateFirstAdmSubmit}
                      className="space-y-3"
                    >
                      <div className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-3.5 space-y-1">
                        <p className="text-sm font-extrabold text-neutral-900">
                          Criar Primeiro ADM
                        </p>
                        <p className="text-xs text-neutral-700 leading-relaxed">
                          Crie sua conta administrativa diretamente no Firebase Authentication com e-mail e senha.
                        </p>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-700 mb-1">
                          E-mail do ADM *
                        </label>
                        <input
                          type="email"
                          required
                          value={firstAdmEmail}
                          onChange={(e) => setFirstAdmEmail(e.target.value)}
                          placeholder="beto.maced@gmail.com"
                          className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm font-bold text-neutral-800 focus:outline-none focus:border-[#FF6A00]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-700 mb-1">
                          Crie sua Senha ADM (mín. 8 caracteres, letras e números) *
                        </label>
                        <PasswordInput
                          required
                          minLength={8}
                          placeholder="Mín. 8 caracteres com letras e números"
                          value={firstAdmPassword}
                          onChange={(e) => setFirstAdmPassword(e.target.value)}
                          className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                        />
                        <p className="text-[11px] text-neutral-500 mt-1">
                          Use letras e números para manter sua conta protegida.
                        </p>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-neutral-700 mb-1">
                          Confirme sua Senha ADM *
                        </label>
                        <PasswordInput
                          required
                          minLength={8}
                          placeholder="Digite a senha novamente"
                          value={firstAdmConfirmPassword}
                          onChange={(e) =>
                            setFirstAdmConfirmPassword(e.target.value)
                          }
                          className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                        />
                      </div>

                      {(portalFormError || authError) && (
                        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                          {portalFormError || authError}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={portalSubmitting}
                        className="w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 disabled:opacity-50"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        {portalSubmitting
                          ? 'Criando ADM...'
                          : 'Criar Conta ADM e Entrar'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setPortalFormError(null);
                          clearAuthError();
                          setPortalAuthView('login');
                        }}
                        className="w-full h-10 rounded-xl text-xs font-bold text-neutral-600 hover:text-[#FF6A00]"
                      >
                        {isEditMode ? 'Voltar ao Login' : 'Ir para o Login'}
                      </button>
                    </form>
                  )}

                {/* CLIENTE: CPF JÁ TEM CONTA — TELA DE ESCOLHA */}
                {portalAuthView === 'cpf_existe' &&
                  activePortalMeta.id === 'CLIENTE' && (
                    <div className="space-y-4">
                      <div className="bg-[#FFF0E6] border-2 border-[#FF6A00] rounded-2xl p-4 text-center space-y-2">
                        <p className="text-base font-extrabold text-neutral-900 leading-snug">
                          Esse CPF já tem conta no BTMFOOD. O que você quer fazer?
                        </p>
                        {cpfConflictValue && (
                          <p className="inline-block px-3 py-1 rounded-xl bg-white border border-[#FFD6BA] font-mono-num text-sm font-extrabold text-[#FF6A00]">
                            CPF: {cpfConflictValue}
                          </p>
                        )}
                      </div>

                      <div className="space-y-3">
                        <button
                          type="button"
                          onClick={() => {
                            setLoginIdentifier(cpfConflictValue);
                            setLoginPassword('');
                            setPortalFormError(null);
                            clearAuthError();
                            setPortalAuthView('login');
                          }}
                          className="w-full h-14 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold shadow-md shadow-[#FF6A00]/20 transition-colors"
                        >
                          ENTRAR COM ESSA CONTA
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            openClienteForgotPassword(cpfConflictValue)
                          }
                          className="w-full h-14 px-4 rounded-2xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border-2 border-[#FF6A00] text-[#FF6A00] text-sm font-extrabold transition-colors"
                        >
                          ESQUECI MINHA SENHA
                        </button>

                        <p className="text-xs text-center text-neutral-600 bg-neutral-50 border border-neutral-200 rounded-2xl px-4 py-3 font-semibold">
                          Para proteger seus dados reais, a exclusão de conta só pode ser feita pelo Administrador do BTMFood.
                        </p>
                      </div>
                    </div>
                  )}

                {/* ESQUECI MINHA SENHA — CLIENTE (CÓDIGO DE 6 NÚMEROS POR E-MAIL) */}
                {portalAuthView === 'esqueci' &&
                  activePortalMeta.id === 'CLIENTE' && (
                    <div className="space-y-4">
                      {/* Etapa 1: Informar e-mail cadastrado */}
                      {clienteResetStep === 'email' && (
                        <form
                          onSubmit={(e) => void handleClienteEmailResetRequest(e)}
                          className="space-y-3.5"
                        >
                          <div className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-4 space-y-1">
                            <p className="text-sm font-extrabold text-[#FF6A00] flex items-center gap-1.5">
                              <Mail className="w-4 h-4" />
                              Recuperar senha por e-mail
                            </p>
                            <p className="text-xs text-neutral-700 leading-relaxed">
                              Informe o <strong>e-mail cadastrado</strong> na sua conta. Enviaremos um <strong>código de 6 números</strong> válido por 10 minutos.
                            </p>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-neutral-700 mb-1">
                              E-mail cadastrado *
                            </label>
                            <input
                              type="email"
                              required
                              autoFocus
                              placeholder="seu@email.com"
                              value={clienteResetEmail}
                              onChange={(e) => {
                                setClienteResetEmail(e.target.value);
                                if (portalFormError) setPortalFormError(null);
                              }}
                              className="w-full h-12 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                            />
                          </div>

                          {(portalFormError || authError) && (
                            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold space-y-2">
                              <p>{portalFormError || authError}</p>
                              {(portalFormError || authError) ===
                                ACCOUNT_NOT_FOUND_FOR_RESET_MSG && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSignupForm((f) => ({
                                      ...f,
                                      email: clienteResetEmail
                                        .trim()
                                        .toLowerCase(),
                                      confirmEmail: clienteResetEmail
                                        .trim()
                                        .toLowerCase(),
                                    }));
                                    resetClienteSignupOtpState();
                                    setPortalFormError(null);
                                    setResetSentMsg(null);
                                    clearAuthError();
                                    setPortalAuthView('cadastro');
                                  }}
                                  className="w-full h-9 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors cursor-pointer"
                                >
                                  Fazer meu cadastro
                                </button>
                              )}
                            </div>
                          )}

                          <button
                            type="submit"
                            disabled={clienteResetBusy}
                            className="w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50 shadow-md shadow-[#FF6A00]/25"
                          >
                            {clienteResetBusy
                              ? 'Enviando código...'
                              : 'Enviar código de 6 dígitos'}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setPortalAuthView('login');
                              setPortalFormError(null);
                              setResetSentMsg(null);
                              clearAuthError();
                            }}
                            className="w-full h-11 rounded-full bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold"
                          >
                            Voltar para o login
                          </button>
                        </form>
                      )}

                      {/* Etapa 2: Digitar código de 6 números */}
                      {clienteResetStep === 'code' && (
                        <form
                          onSubmit={(e) =>
                            void handleClienteEmailResetVerifyCode(e)
                          }
                          className="space-y-4"
                        >
                          <div className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-4 space-y-1 text-center">
                            <p className="text-sm font-extrabold text-[#FF6A00]">
                              Digite o código de 6 números
                            </p>
                            <p className="text-xs text-neutral-700 leading-relaxed">
                              Enviamos o código para{' '}
                              <strong className="text-neutral-900">
                                {clienteResetEmail}
                              </strong>
                              . Ele vale por <strong>10 minutos</strong> (máximo 3 tentativas).
                            </p>
                          </div>

                          <OtpCodeInput
                            value={clienteResetCode}
                            onChange={(nextVal) => {
                              setClienteResetCode(nextVal);
                              if (portalFormError) setPortalFormError(null);
                            }}
                            disabled={clienteResetBusy || clienteResetLocked}
                            hasError={Boolean(portalFormError)}
                            autoFocus
                            onComplete={(fullCode) => {
                              if (!clienteResetBusy && !clienteResetLocked) {
                                void handleClienteEmailResetVerifyCode(
                                  undefined,
                                  fullCode
                                );
                              }
                            }}
                          />

                          {resetSentMsg && !portalFormError && (
                            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold text-center">
                              {resetSentMsg}
                            </div>
                          )}

                          {(portalFormError || authError) && (
                            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold text-center">
                              {portalFormError || authError}
                            </div>
                          )}

                          <button
                            type="submit"
                            disabled={
                              clienteResetBusy ||
                              clienteResetLocked ||
                              clienteResetCode.replace(/\D/g, '').length !== 6
                            }
                            className="w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50 shadow-md shadow-[#FF6A00]/25"
                          >
                            {clienteResetBusy
                              ? 'Verificando...'
                              : 'Confirmar código'}
                          </button>

                          <div className="flex flex-col gap-2">
                            <button
                              type="button"
                              disabled={
                                clienteResetBusy ||
                                (!clienteResetLocked &&
                                  clienteResetCooldown > 0)
                              }
                              onClick={() =>
                                void handleClienteEmailResetRequest()
                              }
                              className="w-full h-11 rounded-full bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold transition-colors disabled:opacity-50 inline-flex items-center justify-center gap-1.5"
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                              {!clienteResetLocked && clienteResetCooldown > 0
                                ? `Reenviar código (${clienteResetCooldown}s)`
                                : 'Reenviar código'}
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setClienteResetStep('email');
                                setClienteResetCode('');
                                setClienteResetLocked(false);
                                setPortalFormError(null);
                                setResetSentMsg(null);
                              }}
                              className="w-full h-10 rounded-full text-xs font-bold text-neutral-600 hover:text-[#FF6A00]"
                            >
                              Alterar e-mail
                            </button>
                          </div>
                        </form>
                      )}

                      {/* Etapa 3: Criar nova senha */}
                      {clienteResetStep === 'new_password' && (
                        <form
                          onSubmit={(e) =>
                            void handleClienteEmailResetConfirm(e)
                          }
                          className="space-y-3.5"
                        >
                          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-1">
                            <p className="text-sm font-extrabold text-emerald-800 flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              Criar nova senha
                            </p>
                            <p className="text-xs text-emerald-900/80 leading-relaxed">
                              Código confirmado para{' '}
                              <strong>{clienteResetEmail}</strong>. Escolha sua nova senha abaixo.
                            </p>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-neutral-700 mb-1">
                              Nova senha *
                            </label>
                            <PasswordInput
                              required
                              minLength={8}
                              placeholder="Mín. 8 caracteres, letras e números"
                              value={clienteResetNewPassword}
                              onChange={(e) => {
                                setClienteResetNewPassword(e.target.value);
                                if (portalFormError) setPortalFormError(null);
                              }}
                              className="w-full h-12 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-neutral-700 mb-1">
                              Confirmar nova senha *
                            </label>
                            <PasswordInput
                              required
                              minLength={8}
                              placeholder="Digite a nova senha novamente"
                              value={clienteResetConfirmPassword}
                              onChange={(e) => {
                                setClienteResetConfirmPassword(e.target.value);
                                if (portalFormError) setPortalFormError(null);
                              }}
                              className="w-full h-12 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                            />
                          </div>

                          {(portalFormError || authError) && (
                            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                              {portalFormError || authError}
                            </div>
                          )}

                          {resetSentMsg && (
                            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold">
                              {resetSentMsg}
                            </div>
                          )}

                          <button
                            type="submit"
                            disabled={clienteResetBusy}
                            className="w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50 shadow-md shadow-[#FF6A00]/25"
                          >
                            {clienteResetBusy
                              ? 'Salvando nova senha...'
                              : 'Salvar nova senha'}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setPortalAuthView('login');
                              setPortalFormError(null);
                              setResetSentMsg(null);
                              clearAuthError();
                            }}
                            className="w-full h-11 rounded-full bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold"
                          >
                            Voltar para o login
                          </button>
                        </form>
                      )}
                    </div>
                  )}

                {/* ESQUECI A SENHA (ADM, LOJA, ENTREGADOR) — FIREBASE sendPasswordResetEmail */}
                {portalAuthView === 'esqueci' &&
                  activePortalMeta.id !== 'CLIENTE' && (
                  <form
                    onSubmit={(e) =>
                      handleRequestPasswordRecovery(e, activePortalMeta.id)
                    }
                    className="space-y-3.5"
                  >
                    <div className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-3.5 space-y-1">
                      <p className="text-xs font-extrabold text-[#FF6A00]">
                        Recuperar senha por e-mail
                      </p>
                      <p className="text-xs text-neutral-700 leading-relaxed">
                        {activePortalMeta.id === 'ADM'
                          ? 'Informe o e-mail cadastrado para receber o link de redefinição de senha do Firebase no seu e-mail.'
                          : 'Digite o e-mail cadastrado para receber o link de redefinição de senha no seu e-mail.'}
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1">
                        {activePortalMeta.id === 'ADM'
                          ? 'E-mail do ADM cadastrado *'
                          : 'E-mail cadastrado *'}
                      </label>
                      <input
                        type="email"
                        required
                        autoFocus
                        placeholder={
                          activePortalMeta.id === 'ADM'
                            ? 'beto.maced@gmail.com'
                            : 'seu@email.com'
                        }
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>

                    {(portalFormError || authError) && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold space-y-2">
                        <p>{portalFormError || authError}</p>
                        {(portalFormError || authError) ===
                          ACCOUNT_NOT_FOUND_FOR_RESET_MSG &&
                          activePortalMeta.id !== 'ADM' && (
                            <button
                              type="button"
                              onClick={() => {
                                setSignupForm((f) => ({
                                  ...f,
                                  email: resetEmail.trim().toLowerCase(),
                                }));
                                setPortalFormError(null);
                                setResetSentMsg(null);
                                clearAuthError();
                                setPortalAuthView('cadastro');
                              }}
                              className="w-full h-9 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors cursor-pointer"
                            >
                              Fazer meu cadastro
                            </button>
                          )}
                      </div>
                    )}

                    {resetSentMsg && (
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold leading-relaxed">
                        {resetSentMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={portalSubmitting}
                      className="w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50"
                    >
                      {portalSubmitting
                        ? 'Enviando link...'
                        : 'Enviar link de recuperação por e-mail'}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setPortalAuthView('login');
                        setPortalFormError(null);
                        setResetSentMsg(null);
                        setResetStep('request');
                        clearAuthError();
                      }}
                      className="w-full h-10 rounded-xl bg-[#FFF0E6] text-[#FF6A00] text-xs font-bold"
                    >
                      {isEditMode ? 'Voltar para Login' : 'Ir para o Login'}
                    </button>
                  </form>
                )}

                {/* CADASTRO FORM */}
                {portalAuthView === 'cadastro' && (
                  <form
                    onSubmit={(e) =>
                      handlePortalSignupSubmit(e, activePortalMeta.id)
                    }
                    className="space-y-3"
                  >
                    <p className="text-xs text-neutral-600">
                      Preencha seus dados reais, aceite os termos e confirme o
                      código de 6 dígitos enviado para seu e-mail.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {!isOwnerEntregadorTyped && (
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                            {activePortalMeta.id === 'LOJA'
                              ? 'Nome da Loja *'
                              : 'Nome Completo *'}
                          </label>
                          <input
                            type="text"
                            required
                            value={signupForm.nome}
                            onChange={(e) =>
                              setSignupForm((f) => ({
                                ...f,
                                nome: e.target.value,
                              }))
                            }
                            placeholder={
                              activePortalMeta.id === 'LOJA'
                                ? 'Ex: Lanchonete do Centro'
                                : 'Seu nome completo'
                            }
                            className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                          />
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                          E-mail *
                        </label>
                        <input
                          type="email"
                          required
                          value={signupForm.email}
                          onChange={(e) =>
                            setSignupForm((f) => ({
                              ...f,
                              email: e.target.value,
                            }))
                          }
                          placeholder="seu@email.com"
                          className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                          Confirmar e-mail *
                        </label>
                        <input
                          type="email"
                          required
                          value={signupForm.confirmEmail}
                          onChange={(e) =>
                            setSignupForm((f) => ({
                              ...f,
                              confirmEmail: e.target.value,
                            }))
                          }
                          placeholder="Repita seu e-mail"
                          className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                        />
                      </div>

                      {activePortalMeta.id === 'CLIENTE' && (
                        <div className="sm:col-span-2 rounded-2xl border-2 border-[#FFD6BA] bg-[#FFF8F3] p-3.5 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-xs font-extrabold text-[#FF6A00] flex items-center gap-1.5">
                                <Mail className="w-3.5 h-3.5 shrink-0" />
                                Verificação do e-mail (obrigatória) *
                              </p>
                              <p className="text-[11px] text-neutral-600 mt-0.5">
                                {clienteSignupOtpVerified
                                  ? 'Seu e-mail foi confirmado com sucesso.'
                                  : 'Envie o código de 6 números para o seu e-mail para liberar o cadastro.'}
                              </p>
                            </div>

                            {clienteSignupOtpVerified ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-extrabold">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                E-mail confirmado
                              </span>
                            ) : !clienteSignupOtpSent ? (
                              <button
                                type="button"
                                disabled={
                                  clienteSignupOtpBusy ||
                                  !isValidEmail(signupForm.email)
                                }
                                onClick={() => void handleSendClienteSignupOtp()}
                                className="h-9 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors disabled:opacity-50 shrink-0 cursor-pointer"
                              >
                                {clienteSignupOtpBusy
                                  ? 'Enviando...'
                                  : 'Enviar código'}
                              </button>
                            ) : null}
                          </div>

                          {clienteSignupOtpSent && !clienteSignupOtpVerified && (
                            <div className="space-y-3 pt-1">
                              <OtpCodeInput
                                value={clienteSignupOtpCode}
                                onChange={(nextVal) => {
                                  setClienteSignupOtpCode(nextVal);
                                  if (clienteSignupOtpError) {
                                    setClienteSignupOtpError(null);
                                  }
                                }}
                                disabled={
                                  clienteSignupOtpBusy ||
                                  clienteSignupOtpLocked
                                }
                                hasError={Boolean(clienteSignupOtpError)}
                                onComplete={(fullCode) => {
                                  if (
                                    !clienteSignupOtpBusy &&
                                    !clienteSignupOtpLocked
                                  ) {
                                    void handleVerifyClienteSignupOtp(fullCode);
                                  }
                                }}
                              />

                              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                                <button
                                  type="button"
                                  disabled={
                                    clienteSignupOtpBusy ||
                                    clienteSignupOtpLocked ||
                                    clienteSignupOtpCode.replace(/\D/g, '')
                                      .length !== 6
                                  }
                                  onClick={() =>
                                    void handleVerifyClienteSignupOtp()
                                  }
                                  className="flex-1 h-10 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors disabled:opacity-50 cursor-pointer"
                                >
                                  {clienteSignupOtpBusy
                                    ? 'Validando...'
                                    : 'Confirmar código'}
                                </button>

                                <button
                                  type="button"
                                  disabled={
                                    clienteSignupOtpBusy ||
                                    (!clienteSignupOtpLocked &&
                                      clienteSignupOtpCooldown > 0)
                                  }
                                  onClick={() =>
                                    void handleSendClienteSignupOtp()
                                  }
                                  className="h-10 px-4 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold transition-colors disabled:opacity-50 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                                >
                                  <RefreshCw className="w-3.5 h-3.5" />
                                  {!clienteSignupOtpLocked &&
                                  clienteSignupOtpCooldown > 0
                                    ? `Reenviar código (${clienteSignupOtpCooldown}s)`
                                    : 'Reenviar código'}
                                </button>
                              </div>

                              <p className="text-[11px] text-neutral-500 text-center">
                                Código válido por 10 minutos • Máximo de 3 tentativas erradas.
                              </p>
                            </div>
                          )}

                          {clienteSignupOtpInfo && !clienteSignupOtpError && (
                            <p className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                              {clienteSignupOtpInfo}
                            </p>
                          )}

                          {clienteSignupOtpError && (
                            <p className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                              {clienteSignupOtpError}
                            </p>
                          )}
                        </div>
                      )}

                      {!isOwnerEntregadorTyped && (
                        <>
                          <div>
                            <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                              Senha (mín. 8 caracteres, letras e números) *
                            </label>
                            <PasswordInput
                              required
                              minLength={8}
                              value={signupForm.password}
                              onChange={(e) =>
                                setSignupForm((f) => ({
                                  ...f,
                                  password: e.target.value,
                                }))
                              }
                              placeholder="Mín. 8 caracteres, letras e números"
                              className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                            />
                            <p className="text-[10px] text-neutral-500 mt-1 leading-snug">
                              Não pode conter CPF, data de nascimento ou telefone.
                            </p>
                          </div>

                          <div className="sm:col-span-2">
                            <BirthDateAgeFields
                              value={signupForm.dataNascimento}
                              onChange={(val) =>
                                setSignupForm((f) => ({
                                  ...f,
                                  dataNascimento: val,
                                }))
                              }
                            />
                          </div>
                        </>
                      )}

                      {(activePortalMeta.id === 'CLIENTE' ||
                        (activePortalMeta.id === 'ENTREGADOR' &&
                          !isOwnerEntregadorTyped)) && (
                        <>
                          <div>
                            <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                              CPF verdadeiro *
                            </label>
                            <input
                              type="text"
                              inputMode="numeric"
                              maxLength={14}
                              required
                              value={signupForm.cpf}
                                onChange={(e) => {
                                  const masked = maskCpf(e.target.value);
                                  setSignupForm((f) => ({
                                    ...f,
                                    cpf: masked,
                                  }));
                                  if (activePortalMeta.id === 'CLIENTE') {
                                    setSignupCpfDuplicateError(null);
                                    setPortalFormError((prev) =>
                                      prev === 'Este CPF já está cadastrado.' ? null : prev
                                    );
                                    const d = stripDocumentDigits(masked);
                                    if (d.length < 11) {
                                      lastCheckedSignupCpfRef.current = '';
                                    } else if (d.length === 11) {
                                      void checkSignupClienteCpfDuplicate(masked);
                                    }
                                  }
                                }}
                                onBlur={() => {
                                  if (activePortalMeta.id === 'CLIENTE') {
                                    void checkSignupClienteCpfDuplicate(
                                      signupForm.cpf
                                    );
                                  }
                                }}
                                placeholder="000.000.000-00"
                                className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm font-mono-num focus:outline-none focus:border-[#FF6A00]"
                              />
                              {activePortalMeta.id === 'CLIENTE' &&
                                signupCpfDuplicateError && (
                                  <p className="mt-1 text-xs font-bold text-red-600">
                                    {signupCpfDuplicateError}
                                  </p>
                                )}
                            </div>

                          <div>
                            <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                              {activePortalMeta.id === 'CLIENTE'
                                ? 'Telefone *'
                                : 'Telefone / WhatsApp *'}
                            </label>
                            <input
                              type="text"
                              required
                              value={signupForm.telefone}
                              onChange={(e) =>
                                setSignupForm((f) => ({
                                  ...f,
                                  telefone: e.target.value,
                                }))
                              }
                              placeholder="(28) 99999-9999"
                              className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                            />
                          </div>
                        </>
                      )}

                      {activePortalMeta.id === 'CLIENTE' && (
                        <>
                          <div className="sm:col-span-2 space-y-2.5">
                            <CepAddressInput
                              label="Endereço completo *"
                              required
                              value={signupForm.endereco}
                              onChange={(nextVal) =>
                                setSignupForm((f) => ({
                                  ...f,
                                  endereco: nextVal,
                                }))
                              }
                              onCepResolved={(r) =>
                                setSignupForm((f) => ({
                                  ...f,
                                  cidade: r.cidade || f.cidade,
                                }))
                              }
                              onLocationResolved={({ lat, lng, source }) => {
                                if (!isValidNonZeroCoords(lat, lng)) return;
                                setSignupPinCoords({ lat, lng });
                                setSignupPinConfirmed(true);
                                setSignupPinSource(source);
                              }}
                              placeholder="Rua, número e bairro"
                            />

                            <AddressPinMap
                              value={signupPinCoords}
                              pinLabel="Sua casa aqui"
                              title="Marque sua casa no mapa (ajuste o alfinete se necessário)"
                              helperText="Se o endereço cair em local diferente, toque no ponto exato no mapa ou arraste o alfinete."
                              realLocationObtained={signupPinConfirmed}
                              locationSource={signupPinSource}
                              onRealLocationObtained={(coords) => {
                                setSignupPinCoords(coords);
                                setSignupPinConfirmed(true);
                                setSignupPinSource('gps');
                              }}
                              onManualPinChange={(coords) => {
                                setSignupPinCoords(coords);
                                setSignupPinConfirmed(true);
                                setSignupPinSource('pin');
                              }}
                              onChange={(coords) => {
                                setSignupPinCoords(coords);
                              }}
                            />
                          </div>

                          <div className="sm:col-span-2 w-full min-w-0 bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3 space-y-2.5 text-xs">
                            <WeatherResponsibilityWarningBox compact />
                            <p className="font-extrabold text-[#FF6A00]">
                              Meu endereço atual está localizado em:
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                              <label className="flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-2.5 rounded-lg bg-white border border-[#FFD6BA] cursor-pointer hover:border-[#FF6A00] text-center min-w-0">
                                <input
                                  type="radio"
                                  name="signup-localizacao-endereco"
                                  checked={signupForm.estradaDeChao === true}
                                  onChange={() =>
                                    setSignupForm((f) => ({
                                      ...f,
                                      estradaDeChao: true,
                                      cidadeCapital: false,
                                    }))
                                  }
                                  className="w-4 h-4 accent-[#FF6A00] shrink-0"
                                />
                                <span className="font-bold text-neutral-800 text-[11px] sm:text-xs leading-tight">
                                  Estrada de chão
                                </span>
                              </label>
                              <label className="flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-2.5 rounded-lg bg-white border border-[#FFD6BA] cursor-pointer hover:border-[#FF6A00] text-center min-w-0">
                                <input
                                  type="radio"
                                  name="signup-localizacao-endereco"
                                  checked={signupForm.estradaDeChao === false}
                                  onChange={() =>
                                    setSignupForm((f) => ({
                                      ...f,
                                      estradaDeChao: false,
                                      cidadeCapital: false,
                                    }))
                                  }
                                  className="w-4 h-4 accent-[#FF6A00] shrink-0"
                                />
                                <span className="font-bold text-neutral-800 text-[11px] sm:text-xs leading-tight">
                                  Estrada pavimentada
                                </span>
                              </label>
                            </div>
                          </div>
                        </>
                      )}

                      {activePortalMeta.id === 'LOJA' && (
                        <>
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                              Nome do proprietário ou representante *
                            </label>
                            <input
                              type="text"
                              required
                              value={signupForm.proprietarioNome}
                              onChange={(e) =>
                                setSignupForm((f) => ({
                                  ...f,
                                  proprietarioNome: e.target.value,
                                }))
                              }
                              placeholder="Nome completo do responsável legal"
                              className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                              CPF ou CNPJ *
                            </label>
                            <input
                              type="text"
                              inputMode="numeric"
                              maxLength={18}
                              required
                              value={signupForm.documento}
                              onChange={(e) =>
                                setSignupForm((f) => ({
                                  ...f,
                                  documento: maskCpfOrCnpj(e.target.value),
                                }))
                              }
                              placeholder="CPF ou CNPJ"
                              className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm font-mono-num focus:outline-none focus:border-[#FF6A00]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                              Telefone / WhatsApp *
                            </label>
                            <input
                              type="text"
                              required
                              value={signupForm.telefone}
                              onChange={(e) =>
                                setSignupForm((f) => ({
                                  ...f,
                                  telefone: e.target.value,
                                }))
                              }
                              placeholder="(28) 99999-9999"
                              className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                              Categoria *
                            </label>
                            <select
                              value={signupForm.categoria}
                              onChange={(e) =>
                                setSignupForm((f) => ({
                                  ...f,
                                  categoria: e.target.value,
                                  categoriaOutro: '',
                                }))
                              }
                              className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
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
                              Chave PIX da Loja
                            </label>
                            <input
                              type="text"
                              value={signupForm.chavePix}
                              onChange={(e) =>
                                setSignupForm((f) => ({
                                  ...f,
                                  chavePix: e.target.value,
                                }))
                              }
                              placeholder="Chave PIX para repasses"
                              className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                            />
                          </div>

                          <div className="sm:col-span-2 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] px-3 py-2 text-[11px] text-neutral-700 leading-relaxed">
                            {signupForm.categoria === 'Delivery' && (
                              <>
                                <strong className="text-[#FF6A00]">Delivery:</strong>{' '}
                                no cadastro você escolhe apenas <strong>Delivery</strong>. Depois, ao cadastrar os produtos no cardápio, você escolhe a categoria de cada item (Restaurante, Pizzas, Hambúrgueres, Lanchonete, Açaí, Japonesa, etc.).
                              </>
                            )}
                            {signupForm.categoria === 'Supermercado' && (
                              <>
                                <strong className="text-[#FF6A00]">Supermercado:</strong>{' '}
                                mantém o controle de peso automático (limite de 7 kg com entregador do app ou limite livre com entregador próprio).
                              </>
                            )}
                            {signupForm.categoria === 'Farmácia' && (
                              <>
                                <strong className="text-[#FF6A00]">Farmácia:</strong>{' '}
                                mantém a regra de segurança com senha de confirmação obrigatória informada na entrega para liberar o pedido ao cliente.
                              </>
                            )}
                            {signupForm.categoria === 'Água e Gás' && (
                              <>
                                <strong className="text-emerald-700">Água e Gás (Entrega Própria):</strong>{' '}
                                o app apenas repassa o pedido para a loja e <strong>não usa entregador do app</strong>. A entrega é feita pelo entregador da própria loja, você define sua taxa de entrega (valor fixo R$ ou %) no painel da loja e o app cobra apenas <strong>4,5% de comissão</strong> sobre a venda.
                              </>
                            )}
                          </div>

                          <div className="sm:col-span-2 space-y-2.5">
                            <CepAddressInput
                              label="Endereço completo da loja *"
                              required
                              value={signupForm.endereco}
                              onChange={(nextVal) =>
                                setSignupForm((f) => ({
                                  ...f,
                                  endereco: nextVal,
                                }))
                              }
                              onCepResolved={(r) =>
                                setSignupForm((f) => ({
                                  ...f,
                                  cidade: r.cidade || f.cidade,
                                }))
                              }
                              onLocationResolved={({ lat, lng, source }) => {
                                if (!isValidNonZeroCoords(lat, lng)) return;
                                setSignupPinCoords({ lat, lng });
                                setSignupPinConfirmed(true);
                                setSignupPinSource(source);
                              }}
                              placeholder="Rua, número, bairro e cidade"
                            />

                            <AddressPinMap
                              value={signupPinCoords}
                              pinLabel="Sua loja aqui"
                              title="Marque a localização exata da loja no mapa"
                              helperText="Se o endereço cair em local diferente, toque no mapa ou arraste o alfinete até a porta da sua loja."
                              realLocationObtained={signupPinConfirmed}
                              locationSource={signupPinSource}
                              onRealLocationObtained={(coords) => {
                                setSignupPinCoords(coords);
                                setSignupPinConfirmed(true);
                                setSignupPinSource('gps');
                              }}
                              onManualPinChange={(coords) => {
                                setSignupPinCoords(coords);
                                setSignupPinConfirmed(true);
                                setSignupPinSource('pin');
                              }}
                              onChange={(coords) => {
                                setSignupPinCoords(coords);
                              }}
                            />
                          </div>

                          {/* Upload da Logo da Loja */}
                          <div className="sm:col-span-2 rounded-2xl border border-[#FFD6BA] bg-[#FFF8F3] p-3.5 space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-extrabold text-[#FF6A00] flex items-center gap-1.5">
                                <Upload className="w-3.5 h-3.5" />
                                Logo da loja (imagem JPG, PNG ou WEBP) *
                              </span>
                              {signupForm.logoDataUrl && (
                                <img
                                  src={signupForm.logoDataUrl}
                                  alt="Prévia da logo"
                                  className="w-12 h-12 rounded-xl object-cover border border-[#FFD6BA] bg-white shrink-0"
                                />
                              )}
                            </div>
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                setPortalFormError(null);
                                try {
                                  const uploaded = await readValidatedUploadFile(
                                    file,
                                    {
                                      allowPdf: false,
                                      preserveTransparency: true,
                                      maxImageDim: 720,
                                    }
                                  );
                                  setSignupForm((f) => ({
                                    ...f,
                                    logoDataUrl: uploaded.dataUrl,
                                    logoNome: uploaded.fileName,
                                  }));
                                } catch (err: unknown) {
                                  setPortalFormError(
                                    err instanceof Error
                                      ? err.message
                                      : 'Erro ao carregar logo da loja.'
                                  );
                                }
                              }}
                              className="block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
                            />
                            {signupForm.logoNome && (
                              <p className="text-[11px] font-bold text-emerald-700">
                                Logo enviada: {signupForm.logoNome}
                              </p>
                            )}
                          </div>

                          {/* Baixar Termos PDF + Subir Termo Assinado + RG / Identidade */}
                          <div className="sm:col-span-2 rounded-2xl border-2 border-[#FFD6BA] bg-[#FFF6EE] p-4 space-y-3">
                            <div className="space-y-1">
                              <p className="text-xs font-extrabold text-neutral-900 flex items-center gap-1.5">
                                <FileText className="w-4 h-4 text-[#FF6A00]" />
                                Contrato e Conferência de Assinatura *
                              </p>
                              <p className="text-[11px] text-neutral-600 leading-relaxed">
                                1. Baixe os termos em PDF, assine conforme o RG/Identidade e envie o termo assinado junto com o RG/Identidade abaixo.
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                downloadTermsPdf({
                                  type: 'LOJA',
                                  nome: signupForm.nome,
                                  proprietarioNome: signupForm.proprietarioNome,
                                  documento: signupForm.documento,
                                  email: signupForm.email,
                                  telefone: signupForm.telefone,
                                  customTermsText: editableTerms.loja,
                                })
                              }
                              className="w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border-2 border-[#FF6A00] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
                            >
                              <Download className="w-4 h-4" />
                              Baixar Termos da Loja em PDF
                            </button>

                            <div className="space-y-2.5">
                              <label className="block space-y-1">
                                <span className="text-[11px] font-bold text-[#FF6A00]">
                                  2. Subir Termo Assinado (PDF ou foto) *
                                </span>
                                <input
                                  type="file"
                                  accept="application/pdf,image/jpeg,image/png,image/webp"
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    setPortalFormError(null);
                                    try {
                                      const uploaded =
                                        await readValidatedUploadFile(file, {
                                          allowPdf: true,
                                        });
                                      setSignupForm((f) => ({
                                        ...f,
                                        termoAssinadoDataUrl: uploaded.dataUrl,
                                        termoAssinadoNome: uploaded.fileName,
                                      }));
                                    } catch (err: unknown) {
                                      setPortalFormError(
                                        err instanceof Error
                                          ? err.message
                                          : 'Erro ao carregar termo assinado.'
                                      );
                                    }
                                  }}
                                  className="block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
                                />
                                {signupForm.termoAssinadoNome && (
                                  <p className="text-[11px] font-bold text-emerald-700">
                                    Termo assinado: {signupForm.termoAssinadoNome}
                                  </p>
                                )}
                              </label>

                              <label className="block space-y-1">
                                <span className="text-[11px] font-bold text-[#FF6A00]">
                                  3. Subir RG ou Identidade (para conferir assinatura) *
                                </span>
                                <input
                                  type="file"
                                  accept="application/pdf,image/jpeg,image/png,image/webp"
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    setPortalFormError(null);
                                    try {
                                      const uploaded =
                                        await readValidatedUploadFile(file, {
                                          allowPdf: true,
                                        });
                                      setSignupForm((f) => ({
                                        ...f,
                                        rgIdentidadeDataUrl: uploaded.dataUrl,
                                        rgIdentidadeNome: uploaded.fileName,
                                      }));
                                    } catch (err: unknown) {
                                      setPortalFormError(
                                        err instanceof Error
                                          ? err.message
                                          : 'Erro ao carregar RG ou Identidade.'
                                      );
                                    }
                                  }}
                                  className="block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
                                />
                                {signupForm.rgIdentidadeNome && (
                                  <p className="text-[11px] font-bold text-emerald-700">
                                    Documento: {signupForm.rgIdentidadeNome}
                                  </p>
                                )}
                              </label>
                            </div>
                          </div>
                        </>
                      )}

                      {activePortalMeta.id === 'ENTREGADOR' &&
                        !isOwnerEntregadorTyped && (
                          <>
                            <div className="sm:col-span-2">
                              <CepAddressInput
                                label="Endereço *"
                                required
                                value={signupForm.endereco}
                                onChange={(nextVal) =>
                                  setSignupForm((f) => ({
                                    ...f,
                                    endereco: nextVal,
                                  }))
                                }
                                onCepResolved={(r) =>
                                  setSignupForm((f) => ({
                                    ...f,
                                    cidade: r.cidade || f.cidade,
                                  }))
                                }
                                placeholder="Rua, número e bairro"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                                Cidade *
                              </label>
                              <input
                                type="text"
                                required
                                value={signupForm.cidade}
                                onChange={(e) =>
                                  setSignupForm((f) => ({
                                    ...f,
                                    cidade: e.target.value,
                                  }))
                                }
                                placeholder="Sua cidade"
                                className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm"
                              />
                            </div>

                            <div className="sm:col-span-2 space-y-1.5">
                              <label className="block text-xs font-bold text-[#FF6A00]">
                                Selecione o meio de entrega *
                              </label>
                              <div className="grid grid-cols-3 gap-2">
                                {DRIVER_SIGNUP_VEHICLE_OPTIONS.map((opt) => {
                                  const selected =
                                    signupForm.tipoVeiculo === opt.id;
                                  return (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      onClick={() =>
                                        setSignupForm((f) => ({
                                          ...f,
                                          tipoVeiculo: opt.id,
                                        }))
                                      }
                                      className={`h-11 px-2 rounded-xl border-2 text-xs font-extrabold transition-all ${
                                        selected
                                          ? 'bg-[#FF6A00] text-white border-[#FF6A00] shadow-xs'
                                          : 'bg-[#FFF8F3] text-neutral-800 border-[#FFD6BA] hover:border-[#FF6A00]'
                                      }`}
                                    >
                                      {opt.label}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {signupForm.tipoVeiculo === 'MOTO' && (
                              <div className="sm:col-span-2 rounded-2xl border-2 border-[#FFD6BA] bg-[#FFF8F3] p-3.5 space-y-2.5">
                                <p className="text-xs font-extrabold text-[#FF6A00]">
                                  Documentos obrigatórios para Moto (CNH e CRLV) *
                                </p>
                                <label className="block space-y-1">
                                  <span className="text-[11px] font-bold text-neutral-700">
                                    Subir CNH (foto ou PDF) *
                                  </span>
                                  <input
                                    type="file"
                                    accept="application/pdf,image/jpeg,image/png,image/webp"
                                    onChange={async (e) => {
                                      const file = e.target.files?.[0];
                                      if (!file) return;
                                      setPortalFormError(null);
                                      try {
                                        const uploaded =
                                          await readValidatedUploadFile(file, {
                                            allowPdf: true,
                                          });
                                        setSignupForm((f) => ({
                                          ...f,
                                          cnhArquivoDataUrl: uploaded.dataUrl,
                                          cnhArquivoNome: uploaded.fileName,
                                        }));
                                      } catch (err: unknown) {
                                        setPortalFormError(
                                          err instanceof Error
                                            ? err.message
                                            : 'Erro ao carregar CNH.'
                                        );
                                      }
                                    }}
                                    className="block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
                                  />
                                  {signupForm.cnhArquivoNome && (
                                    <p className="text-[11px] font-bold text-emerald-700">
                                      CNH enviada: {signupForm.cnhArquivoNome}
                                    </p>
                                  )}
                                </label>

                                <label className="block space-y-1">
                                  <span className="text-[11px] font-bold text-neutral-700">
                                    Subir CRLV da Moto (foto ou PDF) *
                                  </span>
                                  <input
                                    type="file"
                                    accept="application/pdf,image/jpeg,image/png,image/webp"
                                    onChange={async (e) => {
                                      const file = e.target.files?.[0];
                                      if (!file) return;
                                      setPortalFormError(null);
                                      try {
                                        const uploaded =
                                          await readValidatedUploadFile(file, {
                                            allowPdf: true,
                                          });
                                        setSignupForm((f) => ({
                                          ...f,
                                          crlvArquivoDataUrl: uploaded.dataUrl,
                                          crlvArquivoNome: uploaded.fileName,
                                        }));
                                      } catch (err: unknown) {
                                        setPortalFormError(
                                          err instanceof Error
                                            ? err.message
                                            : 'Erro ao carregar CRLV.'
                                        );
                                      }
                                    }}
                                    className="block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
                                  />
                                  {signupForm.crlvArquivoNome && (
                                    <p className="text-[11px] font-bold text-emerald-700">
                                      CRLV enviado: {signupForm.crlvArquivoNome}
                                    </p>
                                  )}
                                </label>
                              </div>
                            )}

                            {/* Baixar Termo PDF + Subir Termo Assinado (Entregador) */}
                            <div className="sm:col-span-2 rounded-2xl border-2 border-[#FFD6BA] bg-[#FFF6EE] p-4 space-y-3">
                              <div className="space-y-1">
                                <p className="text-xs font-extrabold text-neutral-900 flex items-center gap-1.5">
                                  <FileText className="w-4 h-4 text-[#FF6A00]" />
                                  Termo de Adesão do Entregador *
                                </p>
                                <p className="text-[11px] text-neutral-600 leading-relaxed">
                                  Baixe o termo em PDF, assine e envie o documento assinado abaixo para análise.
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  downloadTermsPdf({
                                    type: 'ENTREGADOR',
                                    nome: signupForm.nome,
                                    documento: signupForm.cpf,
                                    email: signupForm.email,
                                    telefone: signupForm.telefone,
                                    tipoVeiculo: getDriverVehicleDisplayLabel(
                                      signupForm.tipoVeiculo
                                    ),
                                    customTermsText: editableTerms.entregador,
                                  })
                                }
                                className="w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border-2 border-[#FF6A00] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
                              >
                                <Download className="w-4 h-4" />
                                Baixar Termo do Entregador em PDF
                              </button>

                              <label className="block space-y-1">
                                <span className="text-[11px] font-bold text-[#FF6A00]">
                                  Subir Termo Assinado (PDF ou foto) *
                                </span>
                                <input
                                  type="file"
                                  accept="application/pdf,image/jpeg,image/png,image/webp"
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    setPortalFormError(null);
                                    try {
                                      const uploaded =
                                        await readValidatedUploadFile(file, {
                                          allowPdf: true,
                                        });
                                      setSignupForm((f) => ({
                                        ...f,
                                        termoAssinadoDataUrl: uploaded.dataUrl,
                                        termoAssinadoNome: uploaded.fileName,
                                      }));
                                    } catch (err: unknown) {
                                      setPortalFormError(
                                        err instanceof Error
                                          ? err.message
                                          : 'Erro ao carregar termo assinado.'
                                      );
                                    }
                                  }}
                                  className="block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
                                />
                                {signupForm.termoAssinadoNome && (
                                  <p className="text-[11px] font-bold text-emerald-700">
                                    Termo assinado: {signupForm.termoAssinadoNome}
                                  </p>
                                )}
                              </label>
                            </div>

                            <div className="sm:col-span-2">
                              <FaceCameraCapture
                                value={signupForm.fotoRosto}
                                onChange={(img) =>
                                  setSignupForm((f) => ({ ...f, fotoRosto: img }))
                                }
                                title="Selfie para Reconhecimento Facial *"
                                subtitle="Esta selfie será usada para confirmar seu rosto sempre que você entrar no App Entregador."
                                captureLabel="Tirar Selfie"
                                autoStart={false}
                              />
                            </div>
                          </>
                        )}
                    </div>

                    {activePortalMeta.id === 'CLIENTE' && (
                      <TermsChecklistBox
                        title="BTMFOOD - TERMO DO CLIENTE"
                        items={resolveTermsClauses(
                          editableTerms.cliente,
                          BTMFOOD_TERMO_CLIENTE
                        )}
                        accepted={termsAccepted}
                        onAcceptChange={setTermsAccepted}
                      />
                    )}

                    {(portalFormError || authError) && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                        {portalFormError || authError}
                      </div>
                    )}

                    {activePortalMeta.id === 'CLIENTE' &&
                      !clienteSignupOtpVerified && (
                        <p className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-center">
                          Confirme o código de 6 números enviado ao seu e-mail acima para liberar o cadastro.
                        </p>
                      )}

                    <button
                      type="submit"
                      disabled={
                        portalSubmitting ||
                        (activePortalMeta.id === 'CLIENTE' &&
                          !clienteSignupOtpVerified)
                      }
                      className="w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50 shadow-lg shadow-[#FF6A00]/25"
                    >
                      {portalSubmitting
                        ? 'Enviando cadastro...'
                        : activePortalMeta.id === 'LOJA' ||
                          activePortalMeta.id === 'ENTREGADOR'
                        ? 'Concluir e Confirmar E-mail'
                        : 'Finalizar Cadastro'}
                    </button>

                    {isUnifiedLoginPortal && (
                      <div className="text-center pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setPortalAuthView('login');
                            setPortalFormError(null);
                            clearAuthError();
                          }}
                          className="text-xs font-extrabold text-[#FF6A00] hover:underline"
                        >
                          Já tem conta? Fazer login
                        </button>
                      </div>
                    )}
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      );
    }

    // Tela inicial do Cliente antes do login: carrossel automático 4K em tela cheia com pratos em destaque
    if (!showPortalLauncher) {
      setMoneyValuesHidden(false);

      return (
        <div className="min-h-screen w-full max-w-full overflow-x-clip bg-neutral-950 text-white flex flex-col">
          <header className="sticky top-0 z-40 w-full bg-[#FF6A00] text-white shadow-sm">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={BTMFOOD_LOGO_URL}
                  alt="BTMFood"
                  className="w-9 h-9 sm:w-10 sm:h-10 object-contain drop-shadow-xs shrink-0"
                />
                <span className="font-display text-xs sm:text-base font-extrabold tracking-tight text-white truncate">
                  BTMFood - Bora tá na Mesa!
                </span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {renderEditAppSwitcher()}
                <PWAInstallButton />

                <button
                  type="button"
                  onClick={() => openClienteLoginModal('login')}
                  className="h-9 sm:h-10 px-3 sm:px-4 rounded-xl bg-white hover:bg-[#FFF0E6] text-[#FF6A00] text-xs sm:text-sm font-black shadow-sm transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  Faça seu login
                </button>
              </div>
            </div>
          </header>

          {showPushPrompt && (
            <div className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 sm:p-4 text-neutral-800">
              <div className="bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden">
                <div className="bg-[#FF6A00] text-white px-5 py-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                    <BellRing className="w-5 h-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-black leading-tight">
                      Permitir notificações do BTMFood?
                    </h3>
                    <p className="text-[11px] text-white/90 font-semibold mt-0.5">
                      Avisos em tempo real mesmo com o app fechado
                    </p>
                  </div>
                </div>
                <div className="p-5 space-y-4">
                  <p className="text-xs text-neutral-700 leading-relaxed font-medium">
                    Receba alertas quando a loja aceitar seu pedido, quando ele sair para entrega, quando o entregador chegar e quando houver promoções novas.
                  </p>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={pushPromptBusy}
                      onClick={() => void handleAllowPushPrompt()}
                      className="flex-1 h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-black shadow-sm cursor-pointer disabled:opacity-50"
                    >
                      {pushPromptBusy ? 'Ativando...' : 'Permitir'}
                    </button>
                    <button
                      type="button"
                      disabled={pushPromptBusy}
                      onClick={handleDismissPushPrompt}
                      className="h-11 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold cursor-pointer"
                    >
                      Agora não
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {authError && (
            <div className="max-w-7xl mx-auto w-full px-3 sm:px-6 pt-3">
              <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-4 py-3 text-xs sm:text-sm font-bold text-amber-900 flex flex-wrap items-center justify-between gap-2">
                <span>{authError}</span>
                <button
                  type="button"
                  onClick={() => openClienteLoginModal('login')}
                  className="px-3 py-1.5 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold cursor-pointer"
                >
                  Fazer login
                </button>
              </div>
            </div>
          )}

          {maintenanceMode ? (
            <main className="flex-1 w-full bg-[#FFF6EE] flex items-center justify-center p-6">
              <div className="max-w-md w-full bg-white text-neutral-900 rounded-3xl p-7 shadow-xl border border-amber-200 text-center space-y-5">
                <div className="flex flex-col items-center gap-3">
                  <img
                    src={BTMFOOD_LOGO_URL}
                    alt="BTMFood"
                    className="w-20 h-20 rounded-3xl object-contain p-2 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-md shadow-[#FF6600]/25 ring-1 ring-inset ring-white/20"
                  />
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-800 text-xs font-extrabold">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                    Em manutenção
                  </div>
                </div>
                <div className="space-y-2">
                  <h1 className="text-2xl font-black text-[#FF6A00] leading-tight">
                    BTMFOOD em manutenção, voltamos já!
                  </h1>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Pedidos, entregas e cadastros estão pausados temporariamente. Assim que a manutenção terminar, o aplicativo volta ao normal automaticamente.
                  </p>
                </div>
              </div>
            </main>
          ) : (
            <main className="flex-1 w-full">
              <ClientFoodCarousel
                variant="fullscreen-prelogin"
                onOrderNow={() => openClienteLoginModal('login')}
              />
            </main>
          )}
        </div>
      );
    }

    return null;
  }

  const currentPortalMeta =
    PORTAL_ENTRIES.find((p) => p.id === enteredPortal) ?? PORTAL_ENTRIES[0];

  const isAdmPortal = enteredPortal === 'ADM';

  if (maintenanceMode && !isAdmPortal) {
    return (
      <div className="min-h-screen w-full bg-[#FF6A00] text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md w-full bg-white text-neutral-900 rounded-3xl p-7 shadow-2xl space-y-5">
          <div className="flex flex-col items-center gap-3">
            <img
              src={currentPortalMeta.appIconUrl}
              alt={currentPortalMeta.homeTitle}
              className="w-20 h-20 rounded-3xl object-contain p-2 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-md shadow-[#FF6600]/25 ring-1 ring-inset ring-white/20"
            />
            <div className="w-12 h-12 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center">
              <Wrench className="w-6 h-6" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-black text-[#FF6A00] leading-tight">
              BTMFOOD em manutenção, voltamos já!
            </h1>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Pedidos, entregas e cadastros estão pausados temporariamente. Assim que a manutenção terminar, o aplicativo volta ao normal automaticamente.
            </p>
          </div>
          {isEditMode && (
            <button
              type="button"
              onClick={handleBackToHomeGate}
              className="w-full h-11 rounded-2xl bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] text-xs font-extrabold transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar ao início
            </button>
          )}
        </div>
      </div>
    );
  }

  const canManageMaintenance = Boolean(
    isAuthenticated &&
      isEmailConfirmed &&
      customSession?.portal === 'ADM' &&
      !customSession?.isSocio &&
      customSession?.canManageMaintenance === true
  );

  const handleToggleMaintenance = async () => {
    if (!canManageMaintenance || maintenanceBusy) return;
    setMaintenanceBusy(true);
    try {
      const nextActive = !maintenanceMode;
      const savedActive = await setMaintenanceModeFirestore(nextActive);
      setMaintenanceMode(savedActive);
      notify(
        'ok',
        savedActive
          ? 'Modo MANUTENÇÃO ATIVADO em todos os celulares!'
          : 'Modo MANUTENÇÃO DESATIVADO — BTMFood voltou ao normal!'
      );
    } catch (err: unknown) {
      const rawMsg =
        err instanceof Error ? err.message : 'Erro ao alterar modo manutenção.';
      const friendlyMsg = rawMsg.toLowerCase().includes('permission')
        ? 'Permissão negada no Firestore ao salvar settings/config. Libere a escrita em settings/config nas Regras do Firestore.'
        : rawMsg;
      notify('err', friendlyMsg);
    } finally {
      setMaintenanceBusy(false);
    }
  };

  const activePortalMoneyHidden =
    enteredPortal === 'CLIENTE' ||
    enteredPortal === 'LOJA' ||
    enteredPortal === 'ENTREGADOR'
      ? moneyHiddenByPortal[enteredPortal]
      : false;
  setMoneyValuesHidden(activePortalMoneyHidden);

  return (
    <div
      className={`min-h-screen w-full max-w-full overflow-x-clip text-neutral-800 flex flex-col ${
        isAdmPortal ? 'bg-[#FFF8F3]' : 'bg-[#FFF6EE]'
      }`}
    >
      {/* Continuous Orange Header ([LOGO] BTMFOOD for ADM) */}
      <header className="sticky top-0 z-40 w-full bg-[#FF6A00] text-white">
        {isAdmPortal ? (
          <div className="max-w-[1440px] mx-auto px-3 sm:px-5 h-12 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={BTMFOOD_ICON_ADM_URL}
                alt="BTM Área Administrativa"
                className="w-9 h-9 object-contain drop-shadow-xs shrink-0"
              />
              <span className="font-display text-sm sm:text-base font-extrabold tracking-tight text-white truncate">
                BTM Área Administrativa
              </span>
              {canManageMaintenance && (
                <button
                  type="button"
                  disabled={maintenanceBusy}
                  aria-pressed={maintenanceMode}
                  aria-label={
                    maintenanceMode
                      ? 'App em manutenção (ON). Clique para voltar ao normal'
                      : 'App funcionando normalmente (OFF). Clique para ativar manutenção'
                  }
                  onClick={() => void handleToggleMaintenance()}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white hover:bg-white/95 active:scale-95 transition-all text-[11px] font-black tracking-wide shrink-0 shadow-xs cursor-pointer disabled:opacity-60 ${
                    maintenanceMode ? 'text-amber-700' : 'text-emerald-700'
                  }`}
                  title={
                    maintenanceMode
                      ? 'Em manutenção (ON) — Clique para voltar ao normal'
                      : 'Tudo funcionando (OFF) — Clique para colocar em manutenção'
                  }
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full inline-block shrink-0 ${
                      maintenanceMode
                        ? 'bg-amber-400 animate-pulse'
                        : 'bg-emerald-500'
                    }`}
                  />
                  {maintenanceBusy ? '...' : maintenanceMode ? 'ON' : 'OFF'}
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {renderEditAppSwitcher()}
              <button
                type="button"
                aria-label="Voltar para Meu Painel"
                title="Meu Painel"
                onClick={() => setMenuSignal({ type: 'ADM_HOME', tick: Date.now() })}
                className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors"
              >
                <Home className="w-4 h-4 text-white" />
              </button>

              <GfoodBellAndMenu
                portal={enteredPortal}
                targetId={customSession?.targetId ?? null}
                notificacoes={data?.notificacoes ?? []}
                cupons={data?.cupons ?? []}
                admSupportCount={
                  (data?.chamadosSuporte ?? []).filter(
                    (c) => c.status !== 'RESOLVIDO'
                  ).length
                }
                onMarkNotificationsRead={async () => {
                  await apiFetch('/api/notificacoes/ler', {
                    method: 'POST',
                    body: JSON.stringify({ portal: enteredPortal }),
                  });
                  await silentRefresh();
                }}
                onDeleteNotification={async (id) => {
                  try {
                    await apiFetch(`/api/notificacoes/${id}`, {
                      method: 'DELETE',
                    });
                    await silentRefresh();
                  } catch {
                    // local dismissal already applied
                  }
                }}
                onDeleteAllNotifications={async () => {
                  try {
                    await apiFetch(
                      `/api/notificacoes?portal=${encodeURIComponent(enteredPortal)}`,
                      { method: 'DELETE' }
                    );
                    await silentRefresh();
                  } catch {
                    // local dismissal already applied
                  }
                }}
                onSelectMenuAction={handleMenuAction}
              />
            </div>
          </div>
        ) : (
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <span className="font-display text-xs sm:text-base font-extrabold tracking-tight text-white min-w-0 flex items-center gap-2">
                <img
                  src={
                    enteredPortal === 'CLIENTE'
                      ? BTMFOOD_LOGO_URL
                      : enteredPortal === 'LOJA' ||
                        enteredPortal === 'ENTREGADOR'
                      ? currentPortalMeta.appIconUrl
                      : BTMFOOD_LOGO_URL
                  }
                  alt={currentPortalMeta.homeTitle}
                  className="w-9 h-9 sm:w-10 sm:h-10 object-contain drop-shadow-xs shrink-0"
                />
                <span className="truncate">
                  {enteredPortal === 'CLIENTE'
                    ? 'BTMFood - Bora tá na Mesa!'
                    : currentPortalMeta.homeTitle}
                </span>
              </span>
              {currentPortalMeta.headerLabel && (
                <span className="hidden sm:inline-flex items-center gap-1.5 bg-white text-[#FF6A00] px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 shadow-xs">
                  {currentPortalMeta.icon}
                  {currentPortalMeta.headerLabel}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {renderEditAppSwitcher()}
              <PWAInstallButton />
              {(enteredPortal === 'CLIENTE' ||
                enteredPortal === 'LOJA' ||
                enteredPortal === 'ENTREGADOR') && (() => {
                const isHidden = moneyHiddenByPortal[enteredPortal];
                return (
                  <button
                    type="button"
                    aria-label={
                      isHidden
                        ? 'Mostrar valores em dinheiro'
                        : 'Esconder valores em dinheiro'
                    }
                    title={isHidden ? 'Mostrar valores' : 'Esconder valores'}
                    onClick={() => toggleMoneyPrivacy(enteredPortal)}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                      isHidden
                        ? 'bg-white text-[#FF6A00] shadow-xs'
                        : 'bg-white/15 hover:bg-white/25 text-white'
                    }`}
                  >
                    {isHidden ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                );
              })()}
              {enteredPortal === 'CLIENTE' || enteredPortal === 'ENTREGADOR' ? (
                <button
                  type="button"
                  aria-label="Voltar para a tela inicial"
                  title="Início"
                  onClick={() => {
                    setMenuSignal({ type: 'PEDIDOS', tick: -Date.now() });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <Home className="w-5 h-5 text-white" />
                </button>
              ) : isEditMode ? (
                <button
                  type="button"
                  onClick={() => {
                    handleBackToHomeGate();
                  }}
                  className="h-10 px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-white" />
                  Início
                </button>
              ) : null}

              {enteredPortal === 'CLIENTE' && (
                <button
                  type="button"
                  aria-label="Abrir sacola"
                  title="Sacola"
                  onClick={() => {
                    setMenuSignal({ type: 'SACOLA', tick: Date.now() });
                  }}
                  className={`relative cursor-pointer rounded-xl flex flex-col items-center justify-center transition-all shrink-0 ${
                    clientCartSummary.itemCount > 0
                      ? 'btm-bag-blink min-w-[66px] h-12 px-2 border border-white'
                      : 'w-11 h-10 bg-white/15 hover:bg-white/25 text-white'
                  }`}
                >
                  <span className="relative flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5 shrink-0" />
                    {clientCartSummary.itemCount > 0 && (
                      <span className="absolute -top-2 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-black font-mono-num flex items-center justify-center shadow-sm border border-white">
                        {clientCartSummary.itemCount > 99
                          ? '99+'
                          : clientCartSummary.itemCount}
                      </span>
                    )}
                  </span>
                  {clientCartSummary.itemCount > 0 && (
                    <span className="text-[10px] font-black font-mono-num leading-none mt-0.5 whitespace-nowrap">
                      {formatBRL(clientCartSummary.total)}
                    </span>
                  )}
                </button>
              )}

              <GfoodBellAndMenu
                portal={enteredPortal}
                targetId={customSession?.targetId ?? null}
                notificacoes={data?.notificacoes ?? []}
                cupons={data?.cupons ?? []}
                admSupportCount={0}
                onMarkNotificationsRead={async () => {
                  await apiFetch('/api/notificacoes/ler', {
                    method: 'POST',
                    body: JSON.stringify({ portal: enteredPortal }),
                  });
                  await silentRefresh();
                }}
                onDeleteNotification={async (id) => {
                  try {
                    await apiFetch(`/api/notificacoes/${id}`, {
                      method: 'DELETE',
                    });
                    await silentRefresh();
                  } catch {
                    // local dismissal already applied
                  }
                }}
                onDeleteAllNotifications={async () => {
                  try {
                    await apiFetch(
                      `/api/notificacoes?portal=${encodeURIComponent(enteredPortal)}`,
                      { method: 'DELETE' }
                    );
                    await silentRefresh();
                  } catch {
                    // local dismissal already applied
                  }
                }}
                onOpenOrder={
                  enteredPortal === 'CLIENTE'
                    ? (pedidoId) => {
                        setMenuSignal({
                          type: 'PEDIDOS',
                          pedidoId,
                          tick: Date.now(),
                        });
                      }
                    : undefined
                }
                onSelectMenuAction={handleMenuAction}
              />
            </div>
          </div>
        )}
      </header>

      {showPushPrompt && enteredPortal === 'CLIENTE' && (
        <div className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 sm:p-4">
          <div className="bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden">
            <div className="bg-[#FF6A00] text-white px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                <BellRing className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-black leading-tight">
                  Permitir notificações do BTMFood?
                </h3>
                <p className="text-[11px] text-white/90 font-semibold mt-0.5">
                  Avisos em tempo real mesmo com o app fechado
                </p>
              </div>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-xs text-neutral-700 leading-relaxed font-medium">
                Receba alertas quando a loja aceitar seu pedido, quando ele sair para entrega, quando o entregador chegar e quando houver promoções novas.
              </p>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={pushPromptBusy}
                  onClick={() => void handleAllowPushPrompt()}
                  className="flex-1 h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-black shadow-sm cursor-pointer disabled:opacity-50"
                >
                  {pushPromptBusy ? 'Ativando...' : 'Permitir'}
                </button>
                <button
                  type="button"
                  disabled={pushPromptBusy}
                  onClick={handleDismissPushPrompt}
                  className="h-11 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold cursor-pointer"
                >
                  Agora não
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-4 left-3 right-3 sm:left-auto sm:right-5 sm:max-w-sm z-50 pointer-events-none">
          <div
            className={`px-4 py-3 rounded-xl text-xs font-bold shadow-lg border break-words pointer-events-auto ${
              toast.type === 'ok'
                ? 'bg-[#FF6A00] text-white border-[#E55F00]'
                : 'bg-red-600 text-white border-red-700'
            }`}
          >
            {toast.text}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main
        className={`flex-1 w-full max-w-full overflow-x-clip ${
          isAdmPortal ? 'bg-[#F8FAFC]' : 'bg-[#FFF6EE] pb-12 apk-keyboard-safe'
        }`}
      >
        {!data ? (
          isAdmPortal ? (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 space-y-4">
              <div className="bg-white border-2 border-[#FFD6BA] rounded-2xl p-6 text-center space-y-4 shadow-sm">
                <p className="text-base font-extrabold text-neutral-900">
                  {bootstrapError
                    ? 'Aviso ao carregar painel administrativo'
                    : 'Carregando painel administrativo...'}
                </p>
                {bootstrapError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-300 text-xs font-bold text-red-700 text-left break-words">
                    Erro detectado: {bootstrapError}
                  </div>
                )}
                <p className="text-xs text-neutral-600">
                  Se demorar mais de 3 segundos, o painel entra automaticamente ou você pode clicar em FORÇAR CARREGAMENTO.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => void refreshAll()}
                    className="h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-2 transition-colors"
                  >
                    <RefreshCw className={`w-4 h-4 ${fetching ? 'animate-spin' : ''}`} />
                    Atualizar Dados
                  </button>
                  <button
                    type="button"
                    onClick={forceEnterAdm}
                    className="h-10 px-5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-extrabold inline-flex items-center gap-2 transition-colors"
                  >
                    FORÇAR CARREGAMENTO
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="h-24 rounded-xl bg-slate-200/70 animate-pulse" />
                <div className="h-24 rounded-xl bg-slate-200/70 animate-pulse" />
                <div className="h-24 rounded-xl bg-slate-200/70 animate-pulse" />
                <div className="h-24 rounded-xl bg-slate-200/70 animate-pulse" />
              </div>
            </div>
          ) : (
            <div>
              <div className="bg-[#FF6A00] pt-4 pb-8 px-4 sm:px-6 rounded-b-3xl shadow-md shadow-[#FF6A00]/15">
                <div className="max-w-5xl mx-auto flex flex-col items-center text-center text-white space-y-3">
                  <div className="w-24 h-24 flex items-center justify-center btm-splash-logo">
                    <img
                      src={currentPortalMeta.appIconUrl}
                      alt={currentPortalMeta.homeTitle}
                      className="w-full h-full object-contain drop-shadow-md"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-base font-extrabold text-white">
                      {currentPortalMeta.homeTitle}
                    </p>
                    <p className="text-xs font-semibold text-white/90">
                      Carregando dados...
                    </p>
                  </div>
                </div>
              </div>
              <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 space-y-4">
                <div className="h-24 rounded-3xl bg-[#FFE7D4]/70 animate-pulse" />
                <div className="h-44 rounded-3xl bg-[#FFE7D4]/55 animate-pulse" />
                {!fetching && (
                  <div className="bg-white border border-[#FFD6BA] rounded-2xl p-5 text-center space-y-3 shadow-xs">
                    <img
                      src={currentPortalMeta.appIconUrl}
                      alt={currentPortalMeta.homeTitle}
                      className="w-14 h-14 rounded-2xl object-contain p-1.5 bg-[#FF6A00] mx-auto shadow-sm border border-[#FFD6BA]"
                    />
                    <p className="text-sm font-bold text-neutral-800">
                      Carregando lojas e dados do BTMFood...
                    </p>
                    {bootstrapError && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700 break-words">
                        Erro: {bootstrapError}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => void reloadDataWithFreshToken()}
                      className="h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Conectar e Atualizar Lojas
                    </button>
                  </div>
                )}
              </div>
            </div>
          )
        ) : (
          <>
            {enteredPortal === 'ADM' && isAdmSessionAuthorized && (
              <>
                {bootstrapError && (
                  <div className="max-w-[1440px] mx-auto px-4 sm:px-5 pt-3">
                    <div className="p-3 rounded-xl bg-red-50 border border-red-300 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs font-bold text-red-700 break-words">
                        Erro ao sincronizar dados: {bootstrapError}
                      </p>
                      <button
                        type="button"
                        onClick={() => void reloadDataWithFreshToken()}
                        className="h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${fetching ? 'animate-spin' : ''}`} />
                        Recarregar Dados
                      </button>
                    </div>
                  </div>
                )}
                <AdmApp
                  data={data}
                  busy={busy || fetching}
                  admNome={
                    activeUserName && !isOwnerBypassEmail(activeUserEmail)
                      ? activeUserName
                      : 'Gilberto Macedo'
                  }
                  customSession={customSession}
                  apiFetch={apiFetch}
                  menuSignal={
                    menuSignal &&
                    (menuSignal.type === 'ADM_HOME' ||
                      menuSignal.type === 'PERFIL' ||
                      menuSignal.type === 'PEDIDOS' ||
                      menuSignal.type === 'ENDERECO')
                      ? { type: menuSignal.type, tick: menuSignal.tick }
                      : null
                  }
                  autoMoveOnline={autoMoveOnline}
                  onToggleAutoMove={() => setAutoMoveOnline((v) => !v)}
                  onRefresh={refreshAll}
                  onNotify={notify}
                />
              </>
            )}

            {enteredPortal === 'LOJA' &&
              customSession?.portal === 'LOJA' &&
              (signatureReviewLoading && !signatureReview ? (
                <div className="max-w-md mx-auto px-4 py-16 text-center space-y-3">
                  <RefreshCw className="w-8 h-8 text-[#FF6A00] animate-spin mx-auto" />
                  <p className="text-sm font-extrabold text-neutral-800">
                    Verificando análise de assinatura da sua loja...
                  </p>
                </div>
              ) : signatureReview && signatureReview.status !== 'APROVADO' ? (
                <SignatureReviewGate
                  review={signatureReview}
                  busy={signatureReviewLoading}
                  onRefresh={refreshSignatureReview}
                  onResubmit={async (payload) => {
                    const updated = await apiFetch<SignatureReviewRecord>(
                      '/api/signature-review/resubmit',
                      {
                        method: 'POST',
                        body: JSON.stringify(payload),
                      }
                    );
                    setSignatureReview(updated);
                    notify(
                      'ok',
                      'Documentos reenviados! Status atualizado para Em análise.'
                    );
                  }}
                  onSignOut={handleSignOutAll}
                  customTermsText={editableTerms.loja}
                />
              ) : (
                <>
                  <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-3">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Pronto para uso · Assinatura aprovada
                    </div>
                  </div>
                  <LojaApp
                    data={data}
                    busy={busy || fetching}
                    userEmail={activeUserEmail}
                    apiFetch={apiFetch}
                    menuSignal={
                      menuSignal &&
                      (menuSignal.type === 'PERFIL' ||
                        menuSignal.type === 'PEDIDOS' ||
                        menuSignal.type === 'ENDERECO')
                        ? { type: menuSignal.type, tick: menuSignal.tick }
                        : null
                    }
                    customSessionTargetId={customSession?.portal === 'LOJA' ? customSession.targetId : null}
                    onRefresh={refreshAll}
                    onNotify={notify}
                onConfirmPix={async (id) => {
                  await runAction(
                    () =>
                      apiFetch(`/api/pedidos/${id}/confirmar-pix`, {
                        method: 'POST',
                      }),
                    `PIX do Pedido #${id} confirmado!`
                  );
                }}
                onUpdatePedidoStatus={async (
                  id,
                  status,
                  entregadorOrigem?: EntregadorOrigem
                ) => {
                  await runAction(
                    () =>
                      apiFetch(`/api/pedidos/${id}/status`, {
                        method: 'PATCH',
                        body: JSON.stringify({ status, entregadorOrigem }),
                      }),
                    `Pedido #${id} atualizado!`
                  );
                }}
                onChamarEntregador={async (id) => {
                  try {
                    const updated = await apiFetch<Pedido>(
                      `/api/pedidos/${id}/chamar-entregador`,
                      {
                        method: 'POST',
                        body: JSON.stringify({}),
                      }
                    );
                    setData((prev) => {
                      if (!prev) return prev;
                      const nextData: BootstrapData = {
                        ...prev,
                        pedidos: prev.pedidos.map((p) =>
                          p.id === updated.id ? { ...p, ...updated } : p
                        ),
                      };
                      latestDataRef.current = nextData;
                      return nextData;
                    });
                    notify('ok', 'Entregador chamado! Aguardando ele aceitar.');
                    void silentRefresh();
                  } catch (err: unknown) {
                    notify(
                      'err',
                      err instanceof Error
                        ? err.message
                        : 'Erro ao chamar entregador.'
                    );
                    throw err;
                  }
                }}
                onExpirarChamadaEntregador={async (id) => {
                  try {
                    const updated = await apiFetch<Pedido>(
                      `/api/pedidos/${id}/expirar-chamada`,
                      {
                        method: 'POST',
                        body: JSON.stringify({}),
                      }
                    );
                    setData((prev) => {
                      if (!prev) return prev;
                      const nextData: BootstrapData = {
                        ...prev,
                        pedidos: prev.pedidos.map((p) =>
                          p.id === updated.id ? { ...p, ...updated } : p
                        ),
                      };
                      latestDataRef.current = nextData;
                      return nextData;
                    });
                    if (updated.status === 'PRONTO') {
                      notify(
                        'err',
                        `Nenhum entregador aceitou o Pedido #${id} em 2 minutos. Você pode chamar novamente.`
                      );
                    }
                    void silentRefresh();
                  } catch {
                    void silentRefresh();
                  }
                }}
                onConfirmPickup={async (id) => {
                  await runAction(
                    () =>
                      apiFetch(`/api/pedidos/${id}/coletado`, {
                        method: 'POST',
                        body: JSON.stringify({}),
                      }),
                    `Retirada do Pedido #${id} confirmada pela loja!`
                  );
                }}
                onResolveOrderReturn={async (pedidoId, resultado) => {
                  await runAction(
                    () =>
                      apiFetch(`/api/pedidos/${pedidoId}/resolver-devolucao`, {
                        method: 'POST',
                        body: JSON.stringify({ resultado }),
                      }),
                    resultado === 'DEVOLVIDO'
                      ? `Devolução do Pedido #${pedidoId} confirmada!`
                      : `Pedido #${pedidoId}: não devolução registrada.`
                  );
                }}
                onDeletePedido={async (id) => {
                  await runAction(
                    () => apiFetch(`/api/pedidos/${id}`, { method: 'DELETE' }),
                    `Pedido #${id} excluído.`
                  );
                }}
                onToggleLoja={async (id, ativa, climaDeclarado) => {
                  await runAction(
                    () =>
                      apiFetch(`/api/lojas/${id}`, {
                        method: 'PATCH',
                        body: JSON.stringify({
                          ativa,
                          ...(climaDeclarado ? { climaDeclarado } : {}),
                        }),
                      }),
                    ativa
                      ? climaDeclarado === 'MAU_TEMPO'
                        ? 'Loja aberta com aviso de MAU TEMPO sincronizado!'
                        : 'Loja aberta com tempo registrado!'
                      : 'Loja fechada!'
                  );
                }}
                onUpdateLojaConfig={async (id, payload) => {
                  await runAction(
                    () =>
                      apiFetch(`/api/lojas/${id}`, {
                        method: 'PATCH',
                        body: JSON.stringify(payload),
                      }),
                    'Configuração da loja atualizada!'
                  );
                }}
                onVerifyEmailCode={handleVerifyEntityCode}
                onResendEmailCode={handleResendEntityCode}
                onOpenSupport={(nome) =>
                  setSupportModal({ open: true, origem: 'LOJA', nome })
                }
              />
                </>
              ))}

            {enteredPortal === 'CLIENTE' && customSession?.portal === 'CLIENTE' && (
              <ClienteApp
                data={data}
                busy={busy || fetching}
                userEmail={activeUserEmail}
                userName={activeUserName}
                userPhotoUrl=""
                customSessionTargetId={customSession?.portal === 'CLIENTE' ? customSession.targetId : null}
                menuSignal={
                  menuSignal && menuSignal.type !== 'ADM_HOME'
                    ? {
                        type: menuSignal.type,
                        tick: menuSignal.tick,
                        pedidoId: menuSignal.pedidoId,
                      }
                    : null
                }
                onCartSummaryChange={setClientCartSummary}
                apiFetch={apiFetch}
                onNotify={notify}
                onSignOut={handleSignOutAll}
                onOpenSupport={(nome) =>
                  setSupportModal({ open: true, origem: 'CLIENTE', nome })
                }
                onRefresh={refreshAll}
                onCalculatePedido={async (payload) => {
                  return await apiFetch<ClientPricingQuote>(
                    '/api/pedidos/calcular',
                    {
                      method: 'POST',
                      body: JSON.stringify(payload),
                    }
                  );
                }}
                onCreatePedido={async (payload) => {
                  const created = await runAction(
                    () =>
                      apiFetch<Pedido>('/api/pedidos', {
                        method: 'POST',
                        body: JSON.stringify(payload),
                      }),
                    payload.formaPagamento === 'DINHEIRO' || payload.status === 'NOVO'
                      ? 'Pedido enviado para a loja!'
                      : undefined
                  );
                  return created ?? null;
                }}
                onCreateCliente={async (payload) => {
                  return await runAction(
                    () =>
                      apiFetch<Cliente>('/api/clientes', {
                        method: 'POST',
                        body: JSON.stringify(payload),
                      }),
                    'Cadastro salvo!'
                  );
                }}
                onUpdateCliente={async (id, payload) => {
                  return await runAction(
                    () =>
                      apiFetch<Cliente>(`/api/clientes/${id}`, {
                        method: 'PATCH',
                        body: JSON.stringify(payload),
                      }),
                    'Cadastro atualizado!'
                  );
                }}
                onVerifyEmailCode={handleVerifyEntityCode}
                onResendEmailCode={handleResendEntityCode}
              />
            )}

            {enteredPortal === 'ENTREGADOR' &&
              customSession?.portal === 'ENTREGADOR' &&
              (!entregadorFaceSessionOk ? (
                <EntregadorFaceGate
                  userEmail={activeUserEmail}
                  entregadores={data.entregadores}
                  apiFetch={apiFetch}
                  onVerified={(entId) => {
                    setVerifiedEntregadorId(entId);
                    setEntregadorFaceSessionOk(true);
                    void refreshSignatureReview();
                  }}
                  onBackHome={
                    isEditMode
                      ? () => {
                          void handleSignOutAll();
                        }
                      : undefined
                  }
                  onSignOut={handleSignOutAll}
                />
              ) : signatureReviewLoading && !signatureReview ? (
                <div className="max-w-md mx-auto px-4 py-16 text-center space-y-3">
                  <RefreshCw className="w-8 h-8 text-[#FF6A00] animate-spin mx-auto" />
                  <p className="text-sm font-extrabold text-neutral-800">
                    Verificando análise de assinatura...
                  </p>
                </div>
              ) : signatureReview && signatureReview.status !== 'APROVADO' ? (
                <SignatureReviewGate
                  review={signatureReview}
                  busy={signatureReviewLoading}
                  onRefresh={refreshSignatureReview}
                  onResubmit={async (payload) => {
                    const updated = await apiFetch<SignatureReviewRecord>(
                      '/api/signature-review/resubmit',
                      {
                        method: 'POST',
                        body: JSON.stringify(payload),
                      }
                    );
                    setSignatureReview(updated);
                    notify(
                      'ok',
                      'Documentos reenviados! Status atualizado para Em análise.'
                    );
                  }}
                  onSignOut={handleSignOutAll}
                  customTermsText={editableTerms.entregador}
                />
              ) : (
                <>
                  <EntregadorApp
                    data={data}
                    busy={busy || fetching}
                    isOnline={isOnline}
                    pendingSyncCount={pendingSyncCount}
                    verifiedEntregadorId={
                      verifiedEntregadorId ??
                      (customSession?.portal === 'ENTREGADOR'
                        ? customSession.targetId
                        : null)
                    }
                simulatingGpsForId={simulatingGpsForId}
                gpsWarningMessage={gpsWarningMessage}
                apiFetch={apiFetch}
                menuSignal={
                  menuSignal &&
                  (menuSignal.type === 'PERFIL' ||
                    menuSignal.type === 'PEDIDOS' ||
                    menuSignal.type === 'ENDERECO' ||
                    menuSignal.type === 'MEU_VEICULO')
                    ? { type: menuSignal.type, tick: menuSignal.tick }
                    : null
                }
                onNotify={notify}
                onToggleSimulatingGps={(id) =>
                  setSimulatingGpsForId((curr) => (curr === id ? null : id))
                }
                onToggleGps={handleToggleGps}
                onRefresh={refreshAll}
                onCreateEntregador={async (payload) => {
                  return await runAction(
                    () =>
                      apiFetch<Entregador>('/api/entregadores', {
                        method: 'POST',
                        body: JSON.stringify({
                          ...payload,
                          selfRegister: true,
                          deviceId: getDeviceId(),
                        }),
                      }),
                    'Cadastro com selfie confirmado!'
                  );
                }}
                onRequestSecurityChange={async (
                  entregadorId,
                  campo,
                  novoValor
                ) => {
                  return await apiFetch<{
                    pending: boolean;
                    email: string;
                    campo: 'CPF' | 'FOTO_ROSTO';
                  }>(`/api/entregadores/${entregadorId}/security/request-change`, {
                    method: 'POST',
                    body: JSON.stringify({ campo, novoValor }),
                  });
                }}
                onConfirmSecurityChange={async (entregadorId, campo, code) => {
                  const updated = await runAction(
                    () =>
                      apiFetch<Entregador>(
                        `/api/entregadores/${entregadorId}/security/confirm-change`,
                        {
                          method: 'POST',
                          body: JSON.stringify({ campo, code }),
                        }
                      ),
                    campo === 'CPF'
                      ? 'CPF atualizado!'
                      : 'Foto do rosto atualizada!'
                  );
                  return Boolean(updated);
                }}
                onAcceptOrder={async (pedidoId, entregadorId) => {
                  const acceptedMessage = `Você aceitou! Vá até a loja buscar o pedido #${pedidoId}`;
                  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
                    applyOfflineMutation({
                      type: 'ACCEPT_ORDER',
                      pedidoId,
                      entregadorId,
                    });
                    notify('ok', acceptedMessage);
                    return;
                  }
                  setBusy(true);
                  try {
                    const updated = await apiFetch<Pedido>(
                      `/api/pedidos/${pedidoId}/status`,
                      {
                        method: 'PATCH',
                        body: JSON.stringify({
                          status: 'EM_ENTREGA',
                          entregadorId,
                        }),
                      }
                    );
                    setData((prev) => {
                      if (!prev) return prev;
                      const nextData: BootstrapData = {
                        ...prev,
                        pedidos: prev.pedidos.map((p) =>
                          p.id === updated.id ? { ...p, ...updated } : p
                        ),
                      };
                      latestDataRef.current = nextData;
                      return nextData;
                    });
                    notify('ok', acceptedMessage);
                    void silentRefresh();
                  } catch (err: unknown) {
                    if (isNetworkUnavailableError(err)) {
                      applyOfflineMutation({
                        type: 'ACCEPT_ORDER',
                        pedidoId,
                        entregadorId,
                      });
                      notify('ok', acceptedMessage);
                    } else {
                      notify(
                        'err',
                        err instanceof Error ? err.message : 'Erro ao aceitar corrida.'
                      );
                    }
                  } finally {
                    setBusy(false);
                  }
                }}
                onDeclineOrder={async (pedidoId, entregadorId) => {
                  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
                    applyOfflineMutation({
                      type: 'DECLINE_ORDER',
                      pedidoId,
                      entregadorId,
                    });
                    notify('ok', `Corrida #${pedidoId} recusada offline!`);
                    return;
                  }
                  setBusy(true);
                  try {
                    await apiFetch(`/api/pedidos/${pedidoId}/recusar`, {
                      method: 'POST',
                      body: JSON.stringify({ entregadorId }),
                    });
                    await refreshAll();
                    notify(
                      'ok',
                      `Corrida #${pedidoId} recusada e repassada.`
                    );
                  } catch (err: unknown) {
                    if (isNetworkUnavailableError(err)) {
                      applyOfflineMutation({
                        type: 'DECLINE_ORDER',
                        pedidoId,
                        entregadorId,
                      });
                      notify('ok', `Corrida #${pedidoId} recusada offline!`);
                    } else {
                      notify(
                        'err',
                        err instanceof Error ? err.message : 'Erro ao recusar corrida.'
                      );
                    }
                  } finally {
                    setBusy(false);
                  }
                }}
                onTimeoutOrder={async (pedidoId, entregadorId) => {
                  if (typeof navigator !== 'undefined' && navigator.onLine === false)
                    return;
                  try {
                    await apiFetch(`/api/pedidos/${pedidoId}/timeout-aceite`, {
                      method: 'POST',
                      body: JSON.stringify({ entregadorId }),
                    });
                    await silentRefresh();
                    notify(
                      'err',
                      `Tempo esgotado no Pedido #${pedidoId} — passou para o próximo.`
                    );
                  } catch {
                    // server sweep handles fallback
                  }
                }}
                onConfirmPickup={async (pedidoId, entregadorId) => {
                  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
                    applyOfflineMutation({
                      type: 'CONFIRM_PICKUP',
                      pedidoId,
                      entregadorId,
                    });
                    notify('ok', 'Retirada salva offline!');
                    return;
                  }
                  setBusy(true);
                  try {
                    await apiFetch(`/api/pedidos/${pedidoId}/coletado`, {
                      method: 'POST',
                      body: JSON.stringify({ entregadorId }),
                    });
                    await refreshAll();
                    notify('ok', `Pedido #${pedidoId} coletado na loja! Boa entrega.`);
                  } catch (err: unknown) {
                    if (isNetworkUnavailableError(err)) {
                      applyOfflineMutation({
                        type: 'CONFIRM_PICKUP',
                        pedidoId,
                        entregadorId,
                      });
                      notify('ok', 'Sinal caiu! Retirada salva no celular.');
                    } else {
                      notify(
                        'err',
                        err instanceof Error
                          ? err.message
                          : 'Erro ao confirmar retirada.'
                      );
                    }
                  } finally {
                    setBusy(false);
                  }
                }}
                onDeliverOrder={async (
                  pedidoId,
                  entregadorId,
                  codigoConfirmacao
                ) => {
                  const driverSnapshot = latestDataRef.current?.entregadores.find(
                    (e) => e.id === entregadorId
                  );
                  const fallbackCoords =
                    lastLocalGpsRef.current ??
                    (driverSnapshot?.lat != null && driverSnapshot?.lng != null
                      ? { lat: driverSnapshot.lat, lng: driverSnapshot.lng }
                      : undefined);

                  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
                    applyOfflineMutation({
                      type: 'DELIVER_ORDER',
                      pedidoId,
                      entregadorId,
                      codigoConfirmacao,
                      lat: fallbackCoords?.lat,
                      lng: fallbackCoords?.lng,
                    });
                    notify('ok', 'Entrega salva offline! Sincroniza ao voltar o sinal.');
                    return true;
                  }

                  setBusy(true);
                  try {
                    await apiFetch(`/api/pedidos/${pedidoId}/status`, {
                      method: 'PATCH',
                      body: JSON.stringify({
                        status: 'ENTREGUE',
                        entregadorId,
                        codigoConfirmacao,
                        validarCodigo: true,
                      }),
                    });
                    await refreshAll();
                    notify('ok', 'Entrega Confirmada');
                    return true;
                  } catch (err: unknown) {
                    if (isNetworkUnavailableError(err)) {
                      applyOfflineMutation({
                        type: 'DELIVER_ORDER',
                        pedidoId,
                        entregadorId,
                        codigoConfirmacao,
                        lat: fallbackCoords?.lat,
                        lng: fallbackCoords?.lng,
                      });
                      notify('ok', 'Sinal caiu! Entrega confirmada localmente.');
                      return true;
                    }
                    notify(
                      'err',
                      err instanceof Error ? err.message : 'Erro ao confirmar entrega.'
                    );
                    return false;
                  } finally {
                    setBusy(false);
                  }
                }}
                onRequestVehicleHandoff={async (
                  pedidoId,
                  entregadorId,
                  motivo
                ) => {
                  await runAction(
                    () =>
                      apiFetch(`/api/pedidos/${pedidoId}/solicitar-troca-veiculo`, {
                        method: 'POST',
                        body: JSON.stringify({ entregadorId, motivo }),
                      }),
                    `Solicitação de repasse do Pedido #${pedidoId} enviada ao Suporte!`
                  );
                }}
                onArrivedAtCustomer={async (pedidoId, entregadorId) => {
                  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
                    applyOfflineMutation({
                      type: 'ARRIVED_CUSTOMER',
                      pedidoId,
                      entregadorId,
                    });
                    notify('ok', 'Chegada registrada offline! Cronômetro iniciado.');
                    return;
                  }
                  setBusy(true);
                  try {
                    await apiFetch(`/api/pedidos/${pedidoId}/chegou-cliente`, {
                      method: 'POST',
                      body: JSON.stringify({ entregadorId }),
                    });
                    await refreshAll();
                    notify(
                      'ok',
                      'Chegada registrada! Aguarde 15 min para entregar ou devolver.'
                    );
                  } catch (err: unknown) {
                    if (isNetworkUnavailableError(err)) {
                      applyOfflineMutation({
                        type: 'ARRIVED_CUSTOMER',
                        pedidoId,
                        entregadorId,
                      });
                      notify('ok', 'Chegada registrada no celular.');
                    } else {
                      notify(
                        'err',
                        err instanceof Error
                          ? err.message
                          : 'Erro ao registrar chegada.'
                      );
                    }
                  } finally {
                    setBusy(false);
                  }
                }}
                onInitiateReturn={async (pedidoId, entregadorId) => {
                  await runAction(
                    () =>
                      apiFetch(`/api/pedidos/${pedidoId}/iniciar-devolucao`, {
                        method: 'POST',
                        body: JSON.stringify({ entregadorId }),
                      }),
                    `Devolução do Pedido #${pedidoId} iniciada! Peça o código da loja ao chegar lá.`
                  );
                }}
                onVerifyEmailCode={handleVerifyEntityCode}
                onResendEmailCode={handleResendEntityCode}
                onOpenSupport={(nome) =>
                  setSupportModal({ open: true, origem: 'ENTREGADOR', nome })
                }
              />
                </>
              ))}
          </>
        )}
      </main>

      <SupportModal
        open={supportModal.open}
        onClose={() => setSupportModal((s) => ({ ...s, open: false }))}
        origem={supportModal.origem}
        defaultNome={supportModal.nome}
        onSubmit={async (payload) => {
          await runAction(
            () =>
              apiFetch('/api/suporte', {
                method: 'POST',
                body: JSON.stringify(payload),
              }),
            'Chamado enviado ao suporte do BTMFood!'
          );
        }}
      />

      {enteredPortal === 'ADM' && (
        <AdmSupportMessagesModal
          open={admSupportModalOpen}
          chamados={data?.chamadosSuporte ?? []}
          busy={busy || fetching}
          onClose={() => setAdmSupportModalOpen(false)}
          onReply={async (id, status, respostaAdm) => {
            await runAction(
              () =>
                apiFetch(`/api/suporte/${id}`, {
                  method: 'PATCH',
                  body: JSON.stringify({ status, respostaAdm }),
                }),
              status === 'RESOLVIDO'
                ? 'Resposta enviada e chamado resolvido!'
                : 'Resposta enviada ao remetente!'
            );
          }}
        />
      )}

      <ChangePasswordModal
        open={changePasswordOpen}
        portal={enteredPortal}
        targetId={customSession?.targetId ?? null}
        email={activeUserEmail}
        onClose={() => setChangePasswordOpen(false)}
        onSubmit={async (payload) => {
          await apiFetch('/api/auth/change-password', {
            method: 'POST',
            body: JSON.stringify(payload),
          });
          notify('ok', 'Senha alterada com sucesso!');
          return true;
        }}
      />

      <FeedbackModal
        open={feedbackModalOpen}
        portal={
          enteredPortal === 'LOJA' || enteredPortal === 'ENTREGADOR'
            ? enteredPortal
            : 'CLIENTE'
        }
        defaultNome={activeUserName || 'Usuário BTMFood'}
        onClose={() => setFeedbackModalOpen(false)}
        onSubmit={async (payload) => {
          await runAction(
            () =>
              apiFetch('/api/feedbacks', {
                method: 'POST',
                body: JSON.stringify(payload),
              }),
            'Obrigado pelo seu feedback!'
          );
          return true;
        }}
      />

      <FakeGpsModal
        open={fakeGpsModalOpen}
        onAcknowledge={() => setFakeGpsModalOpen(false)}
      />
    </div>
  );
};

class AppErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Erro inesperado.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('BTMFood UI recovery:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FFF6EE] flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white border-2 border-[#FFD6BA] rounded-3xl p-6 text-center space-y-4 shadow-lg">
            <h2 className="text-lg font-extrabold text-[#FF6A00]">
              BTMFood · Reconectando
            </h2>
            <p className="text-xs text-neutral-600">
              Ocorreu uma falha ao exibir a tela. Detalhe do erro abaixo:
            </p>
            {this.state.message && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-300 text-xs font-bold text-red-700 text-left break-words">
                {this.state.message}
              </div>
            )}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                }}
                className="h-11 px-5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-extrabold"
              >
                Tentar Entrar Mesmo Assim
              </button>
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                  window.location.reload();
                }}
                className="h-11 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold"
              >
                Recarregar BTMFood
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handler = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  // Mobile APK virtual keyboard handler: tracks visualViewport height so Save/Submit
  // buttons and active inputs are never hidden behind the soft keyboard.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const root = document.documentElement;
    const vv = window.visualViewport;
    let baselineHeight = window.innerHeight;

    const syncKeyboardOffset = () => {
      if (!vv) {
        root.style.setProperty('--app-keyboard-offset', '0px');
        return;
      }
      if (vv.height > baselineHeight) {
        baselineHeight = vv.height;
      }
      const layoutDiff = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      const baselineDiff = Math.max(0, baselineHeight - vv.height);
      const rawOffset = Math.max(layoutDiff, baselineDiff > 120 ? baselineDiff : 0);
      const offset = rawOffset > 90 ? Math.min(rawOffset, 420) : 0;
      root.style.setProperty('--app-keyboard-offset', `${Math.round(offset)}px`);
    };

    const handleFocusIn = (ev: FocusEvent) => {
      const target = ev.target as HTMLElement | null;
      if (!target) return;
      const tag = target.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') return;
      window.setTimeout(() => {
        syncKeyboardOffset();
        try {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } catch {
          // ignore unsupported smooth option in older WebViews
        }
      }, 280);
    };

    const handleFocusOut = () => {
      window.setTimeout(syncKeyboardOffset, 180);
    };

    syncKeyboardOffset();
    vv?.addEventListener('resize', syncKeyboardOffset);
    vv?.addEventListener('scroll', syncKeyboardOffset);
    window.addEventListener('orientationchange', syncKeyboardOffset);
    document.addEventListener('focusin', handleFocusIn, true);
    document.addEventListener('focusout', handleFocusOut, true);
    return () => {
      vv?.removeEventListener('resize', syncKeyboardOffset);
      vv?.removeEventListener('scroll', syncKeyboardOffset);
      window.removeEventListener('orientationchange', syncKeyboardOffset);
      document.removeEventListener('focusin', handleFocusIn, true);
      document.removeEventListener('focusout', handleFocusOut, true);
      root.style.setProperty('--app-keyboard-offset', '0px');
    };
  }, []);

  const googleMapsApiKey = (
    import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? ''
  ).trim();

  const appTree = (
    <>
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <AuthProvider>
        <Suspense
          fallback={
            <div className="min-h-screen bg-[#FFF6EE] flex flex-col items-center justify-center p-6 text-center select-none">
              <div className="w-10 h-10 rounded-full border-4 border-[#FFD6BA] border-t-[#FF6A00] animate-spin" />
              <p className="mt-3 text-xs font-bold text-[#FF6A00]">
                Abrindo BTM Food...
              </p>
            </div>
          }
        >
          <BtmfoodWorkspace />
        </Suspense>
        <OfflineIndicator />
      </AuthProvider>
    </>
  );

  return (
    <AppErrorBoundary>
      {googleMapsApiKey ? (
        <APIProvider
          apiKey={googleMapsApiKey}
          language="pt-BR"
          region="BR"
          libraries={['marker', 'routes']}
        >
          {appTree}
        </APIProvider>
      ) : (
        appTree
      )}
    </AppErrorBoundary>
  );
}
