import React, { Component, ErrorInfo, ReactNode, Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';
import { APIProvider } from '@vis.gl/react-google-maps';
import {
  ArrowLeft,
  BellRing,
  Bike,
  CheckCircle2,
  ChevronRight,
  Clock,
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
import {
  compressSelfieDataUrl,
  validateDriverSelfieBrowser,
} from './lib/browser-face-match.ts';
import { validateLojaColaboradorUsername } from './lib/loja-colaboradores.ts';

const DRIVER_PHONE_EMAIL_MAP_KEY = 'btm_driver_phone_email_map_v1';

function normalizeDriverPhoneDigits(value: string): string {
  const digits = String(value ?? '').replace(/\D/g, '');
  if (digits.length === 13 && digits.startsWith('55')) return digits.slice(2);
  if (digits.length === 12 && digits.startsWith('55')) return digits.slice(2);
  return digits;
}

function rememberDriverPhoneEmail(phone: string, email: string): void {
  const digits = normalizeDriverPhoneDigits(phone);
  const cleanEmail = String(email ?? '').trim().toLowerCase();
  if (digits.length < 10 || !cleanEmail.includes('@')) return;
  try {
    const raw = window.localStorage.getItem(DRIVER_PHONE_EMAIL_MAP_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    const next = parsed && typeof parsed === 'object' ? { ...parsed } : {};
    next[digits] = cleanEmail;
    window.localStorage.setItem(DRIVER_PHONE_EMAIL_MAP_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
}

function resolveDriverEmailByPhone(phone: string): string | null {
  const digits = normalizeDriverPhoneDigits(phone);
  if (digits.length < 10) return null;
  try {
    const raw = window.localStorage.getItem(DRIVER_PHONE_EMAIL_MAP_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, string>;
    const matched = parsed?.[digits];
    return typeof matched === 'string' && matched.includes('@')
      ? matched.trim().toLowerCase()
      : null;
  } catch {
    return null;
  }
}

// Carregamento sob demanda (code-splitting): cada portal carrega apenas o próprio código,
// deixando o carregamento inicial muito mais leve e mantendo a resposta imediata ao toque/teclado.
const AdmApp = lazy(() =>
  import('./components/AdmApp.tsx').then((m) => ({ default: m.AdmApp }))
);
const LojaApp = lazy(() =>
  import('./components/LojaApp.tsx').then((m) => ({ default: m.LojaApp }))
);
const LojaPublicWelcomeScreen = lazy(() =>
  import('./components/LojaApp.tsx').then((m) => ({
    default: m.LojaPublicWelcomeScreen,
  }))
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
const EntregadorEmailGate = lazy(() =>
  import('./components/EntregadorEmailGate.tsx').then((m) => ({ default: m.EntregadorEmailGate }))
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
import admExcelHeroImg from './assets/images/adm_excel_hero_4k_1797684143666.jpg';
import admSpreadsheetPreviewImg from './assets/images/adm_spreadsheet_preview_4k_1797684145129.jpg';
import clienteLoginFeastImg from './assets/images/cliente_login_feast_1797767239152.jpg';
import entregadorMotoboyBg from './assets/images/entregador_motoboy_btm_1797771051444.jpg';
import lojaLoginBtmfoodBg from './assets/images/loja_login_btmfood_1797939813508.jpg';
import {
  AdmSupportMessagesModal,
  BirthDateAgeFields,
  ChangePasswordModal,
  CheckboxCaptcha,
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
import { OfflineIndicator } from './components/OfflineIndicator.tsx';
import { CepAddressInput } from './components/CepAddressFields.tsx';
import { AddressPinMap, PinCoords } from './components/AddressPinMap.tsx';
import { NativeGoogleAuthBridge } from './components/NativeGoogleAuthBridge.tsx';
import { isNativeGoogleAuthBridgePage } from './lib/native-google-custom-tab.ts';
import {
  buildPortalScopedAuthEmail,
  findPortalTargetByEmail,
  isPortalScopedAuthEmail,
  tryLinkStoreByOwnerContact,
} from './lib/firestore-api.ts';
import { isValidNonZeroCoords } from './lib/geo-validation.ts';
import {
  clearLastLojaHint,
  isRetryableAuthOrNetworkError,
  mergeLojasByIdPreservingOwned,
  normalizeLojaId,
} from './lib/loja-link-guard.ts';
import { validateStoreLogoImage } from './lib/logo-moderation.ts';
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
  prefetchDeliveryOfflinePackage,
  removeOfflineDeliveryPackage,
} from './lib/offline-delivery-package.ts';
import { purgeAllBrowserCachesAndStorage } from './lib/local-media-cache.ts';
import { syncDriverGpsToFirestore } from './lib/firestore-gps.ts';
import {
  getEffectiveDriverStatus,
  isDriverHeartbeatFresh,
} from './lib/geo-validation.ts';
import {
  closeLojaImmediatelyKeepalive,
  closeLojaNowFirestore,
  normalizeLojaOnlineStatus,
  persistExpiredLojasToFirestore,
  resolveLojaDocId,
} from './lib/loja-presence.ts';
import {
  isLojaBellEnabled,
  playLojaRestaurantBellTest,
  startLojaNewOrderBellAlert,
  stopLojaOrderBellAlert,
  unlockLojaBellAudio,
} from './lib/lojaOrderBellAudio.ts';
import {
  subscribeMaintenanceConfigFirestore,
} from './lib/firestore-maintenance.ts';
import {
  DEFAULT_GLOBAL_MAINTENANCE_MESSAGE,
  EMPTY_MAINTENANCE_CONFIG,
  type MaintenanceConfig,
} from './lib/maintenance-regions.ts';
import {
  getLastLojasLoadError,
  loadBootstrapFromFirestore,
  loadPublicCatalogFromFirestore,
  sanitizeBootstrapForPortal,
  subscribeRealtimeOrderSync,
} from './lib/firestore-bootstrap.ts';
import { checkHasAdmInFirestore } from './lib/firestore-adm.ts';
import {
  clearAccountLockoutAllPortals,
  clearForcedPasswordResetState,
  formatLockoutCountdown,
  getAccountLockoutMinutes,
  getAccountLockoutStatus,
  hashPasswordForHistory,
  isPasswordReusedInHistory,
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
import { auth, toFriendlyClientError } from './lib/firebase.ts';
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
  fromCents,
  getDriverActiveBatchOrders,
  getDriverVehicleDisplayLabel,
  orderBatchDeliveriesByProximity,
  resolveTermsClauses,
  isOwnerBypassEmail,
  isPedidoLockedByAppDriver,
  LOJA_LOCKED_BY_DRIVER_ERROR,
  isValidCpf,
  isValidCpfOrCnpj,
  isValidEmail,
  maskCpf,
  maskCpfOrCnpj,
  setMoneyValuesHidden,
  stripDocumentDigits,
  toCents,
  validateAdultBirthDate,
  validateStrongPassword,
} from './types/btm.ts';

export type PortalMenuSignalType =
  | 'ADM_HOME'
  | 'LOJA_HOME'
  | 'PERFIL'
  | 'PEDIDOS'
  | 'ENDERECO'
  | 'MEU_VEICULO'
  | 'GPS_3D'
  | 'BAIXAR_MAPAS'
  | 'CONFIGURACOES'
  | 'CARTOES'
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
    homeTitle: 'BTMFood',
    homeSubtitle: 'Pedir comida e entregas na sua região',
    loginTitle: 'BTMFood',
    loginBadge: 'BTMFOOD',
    loginDescription:
      'Escolha restaurantes e supermercados próximos, pague com PIX, cartão ou saldo e acompanhe ao vivo.',
    loginButton: 'Entrar no BTMFood',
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
      'Receba novos pedidos em tempo real, configure seu cardápio e acompanhe as entregas feitas pelos entregadores do app.',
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
    homeTitle: 'Administração',
    homeSubtitle: 'Gerenciar lojas, entregadores, taxas, sócios e operação',
    loginTitle: 'Administração',
    loginBadge: 'ADMINISTRAÇÃO',
    loginDescription:
      'Controle completo da plataforma: fluxo de caixa, relatórios, aprovações, taxas, sócios e mapa ao vivo.',
    loginButton: 'Entrar na Administração',
    headerLabel: '',
    appIconUrl: BTMFOOD_ICON_ADM_URL,
    routePath: '/administracaobtm1234567',
    manifestUrl: '/manifest-adm.json',
    icon: <LayoutDashboard className="w-4 h-4" />,
  },
];

const ADM_SECRET_PATH = '/administracaobtm1234567';

function isBlockedLegacyAdmPath(pathname: string, search = ''): boolean {
  const clean = (pathname || '/').replace(/\/+$/, '').toLowerCase();
  if (
    clean === '/adm' ||
    clean.startsWith('/adm/') ||
    clean === '/admin' ||
    clean.startsWith('/admin/') ||
    clean === '/painel' ||
    clean.startsWith('/painel/')
  ) {
    return true;
  }
  if (search) {
    try {
      const appParam = new URLSearchParams(search)
        .get('app')
        ?.trim()
        .toLowerCase();
      if (appParam === 'adm' || appParam === 'admin' || appParam === 'painel') {
        return true;
      }
    } catch {
      // ignore search parse errors
    }
  }
  return false;
}

function parseAppModeParam(value: string | null): AppMode | null {
  if (!value) return null;
  const upper = value.trim().toUpperCase();
  if (upper === 'CLIENTE' || upper === 'LOJA' || upper === 'ENTREGADOR') {
    return upper;
  }
  if (upper === 'BUSINESS' || upper === 'NEGOCIOS' || upper === 'NEGÓCIOS') return 'LOJA';
  if (upper === 'DELIVERY') return 'ENTREGADOR';
  if (upper === 'ADMINISTRACAOBTM1234567') return 'ADM';
  return null;
}

function getAppRoutePath(mode: AppMode): string {
  return PORTAL_ENTRIES.find((p) => p.id === mode)?.routePath ?? '/';
}

function resolveDedicatedAppFromLocation(): {
  app: AppMode | null;
  isLauncher: boolean;
  isNotFound: boolean;
} {
  if (typeof window === 'undefined') {
    return { app: 'CLIENTE', isLauncher: false, isNotFound: false };
  }
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (isBlockedLegacyAdmPath(path, window.location.search)) {
    return { app: null, isLauncher: false, isNotFound: true };
  }
  if (path === '/apps') {
    return { app: null, isLauncher: true, isNotFound: false };
  }
  if (path === '/business' || path === '/negocios' || path === '/loja') {
    return { app: 'LOJA', isLauncher: false, isNotFound: false };
  }
  if (path === '/delivery' || path === '/entregador') {
    return { app: 'ENTREGADOR', isLauncher: false, isNotFound: false };
  }
  if (path === ADM_SECRET_PATH || path.startsWith(`${ADM_SECRET_PATH}/`)) {
    return { app: 'ADM', isLauncher: false, isNotFound: false };
  }
  if (path === '/cliente') {
    return { app: 'CLIENTE', isLauncher: false, isNotFound: false };
  }
  if (
    path.includes('manutencao') ||
    path.includes('maintenance')
  ) {
    window.history.replaceState({}, '', '/');
    return { app: 'CLIENTE', isLauncher: false, isNotFound: false };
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
    return { app: queryApp, isLauncher: false, isNotFound: false };
  }
  return { app: 'CLIENTE', isLauncher: false, isNotFound: false };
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
    sessionKickedMessage,
    unverifiedEmailBlock,
    antiHackLockout,
    isEmailConfirmed,
    clearAuthError,
    clearSessionKickedMessage,
    clearUnverifiedEmailBlock,
    portalLogin,
    requestEmailOtpCode,
    verifyEmailOtpCode,
    consumeEmailOtpToken,
    resetPasswordWithEmailOtp,
    portalSignup,
    createFirstAdmAccount,
    applyCustomPortalSession,
    sendPasswordReset,
    resendFirebaseVerification,
    recheckPendingUnverifiedEmail,
    verifyFirebaseEmailActionCode,
    reloadFirebaseUser,
    refreshVerificationStatus,
    setPortalScope,
    signOut,
    apiFetch,
  } = useAuth();

  const isEditMode = isAiStudioEditMode();
  const [isNotFoundPage, setIsNotFoundPage] = useState<boolean>(
    () => resolveDedicatedAppFromLocation().isNotFound
  );
  const [dedicatedApp, setDedicatedApp] = useState<AppMode | null>(
    () => resolveDedicatedAppFromLocation().app
  );
  const [selectedPortal, setSelectedPortal] = useState<AppMode | null>(() => {
    const resolved = resolveDedicatedAppFromLocation();
    if (resolved.isLauncher || resolved.isNotFound) return null;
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
  const [showLojaLoginScreen, setShowLojaLoginScreen] = useState(false);
  useEffect(() => {
    if (selectedPortal !== 'LOJA') {
      setShowLojaLoginScreen(false);
    }
  }, [selectedPortal]);
  const pendingPortalRef = useRef<AppMode | null>(null);
  const [enteringSplashPortal, setEnteringSplashPortal] =
    useState<AppMode | null>(null);
  const enteringSplashTimerRef = useRef<number | null>(null);
  const [showStartupSplash, setShowStartupSplash] = useState<boolean>(true);

  useEffect(() => {
    if (Capacitor.isNativePlatform()) {
      void StatusBar.setBackgroundColor({ color: '#FF6A00' }).catch(() => {});
      void StatusBar.setStyle({ style: Style.Light }).catch(() => {});
      void SplashScreen.hide().catch(() => {});
    }
    const timer = window.setTimeout(() => {
      setShowStartupSplash(false);
    }, 3000);
    return () => {
      window.clearTimeout(timer);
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
  const [lojasLoadError, setLojasLoadError] = useState<string | null>(null);
  const [lojasLoadResolved, setLojasLoadResolved] = useState(false);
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
        if (
          isAuthenticated &&
          isEmailConfirmed &&
          customSession?.portal === 'CLIENTE'
        ) {
          setEnteredPortal('CLIENTE');
        } else {
          setEnteredPortal(null);
        }
      } else {
        setSelectedPortal(target);
        if (
          isAuthenticated &&
          isEmailConfirmed &&
          customSession?.portal === target
        ) {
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
      if (resolved.isNotFound) {
        setIsNotFoundPage(true);
        setDedicatedApp(null);
        setShowPortalLauncher(false);
        setSelectedPortal(null);
        setEnteredPortal(null);
        return;
      }
      setIsNotFoundPage(false);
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
        if (customSession?.portal !== resolved.app || !isEmailConfirmed) {
          setEnteredPortal(null);
        }
      } else {
        setSelectedPortal(null);
        if (
          customSession?.portal === 'CLIENTE' &&
          isAuthenticated &&
          isEmailConfirmed
        ) {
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

    document.title =
      meta && meta.id !== 'CLIENTE'
        ? meta.homeTitle
        : 'BTM Food - Delivery em todo Espírito Santo';

    const iconHref =
      meta && meta.id !== 'CLIENTE' ? meta.appIconUrl : '/icon-512.png?v=20261209';
    document
      .querySelectorAll<HTMLLinkElement>('link[rel="icon"], link[rel="shortcut icon"]')
      .forEach((el) => {
        if (meta && meta.id !== 'CLIENTE') {
          el.href = iconHref;
        } else if (el.rel === 'shortcut icon') {
          el.href = '/favicon.ico?v=20261209';
        } else if (el.getAttribute('sizes') === '192x192') {
          el.href = '/icon-192.png?v=20261209';
        } else {
          el.href = '/icon-512.png?v=20261209';
        }
      });
    const appleIcon = document.querySelector<HTMLLinkElement>(
      'link[rel="apple-touch-icon"]'
    );
    if (appleIcon) {
      appleIcon.href =
        meta && meta.id !== 'CLIENTE' ? iconHref : '/apple-touch-icon.png?v=20261209';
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

    if (typeof window !== 'undefined') {
      if (isNotFoundPage) {
        document.title = '404 - Página não encontrada';
      }
      const currentPath = window.location.pathname.replace(/\/+$/, '').toLowerCase();
      const host = (window.location.hostname || '').toLowerCase();
      const isOfficialHost = host === 'btmfood.com.br' || host === 'www.btmfood.com.br';
      const isPrivatePortal =
        isNotFoundPage ||
        activeAppMode === 'ADM' ||
        activeAppMode === 'ENTREGADOR' ||
        currentPath === ADM_SECRET_PATH ||
        currentPath.startsWith(`${ADM_SECRET_PATH}/`) ||
        currentPath === '/adm' ||
        currentPath.startsWith('/adm/') ||
        currentPath === '/admin' ||
        currentPath.startsWith('/admin/') ||
        currentPath === '/painel' ||
        currentPath.startsWith('/painel/') ||
        currentPath === '/entregador' ||
        currentPath.startsWith('/entregador/') ||
        currentPath === '/delivery' ||
        currentPath.startsWith('/delivery/');
      const desiredRobots =
        isOfficialHost && !isPrivatePortal ? 'index, follow' : 'noindex, nofollow';

      (['robots', 'googlebot'] as const).forEach((metaName) => {
        let tag = document.querySelector<HTMLMetaElement>(`meta[name="${metaName}"]`);
        if (!tag) {
          tag = document.createElement('meta');
          tag.name = metaName;
          document.head.appendChild(tag);
        }
        if (tag.getAttribute('content') !== desiredRobots) {
          tag.setAttribute('content', desiredRobots);
        }
      });
    }
  }, [enteredPortal, selectedPortal, dedicatedApp, isNotFoundPage]);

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
  useEffect(() => {
    const syncMoneyPrivacy = () => {
      const isDesktopLoja =
        enteredPortal === 'LOJA' &&
        typeof window !== 'undefined' &&
        window.innerWidth >= 1024;
      const portalMoneyHidden = isDesktopLoja
        ? false
        : enteredPortal === 'LOJA' || enteredPortal === 'ENTREGADOR'
        ? moneyHiddenByPortal[enteredPortal]
        : false;
      setMoneyValuesHidden(portalMoneyHidden);
    };
    syncMoneyPrivacy();
    window.addEventListener('resize', syncMoneyPrivacy);
    return () => window.removeEventListener('resize', syncMoneyPrivacy);
  }, [enteredPortal, moneyHiddenByPortal]);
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
  const [needsFirstAdmSetup, setNeedsFirstAdmSetup] = useState(false);
  const [firstAdmEmail, setFirstAdmEmail] = useState('beto.maced@gmail.com');
  const [firstAdmPassword, setFirstAdmPassword] = useState('');
  const [firstAdmConfirmPassword, setFirstAdmConfirmPassword] = useState('');
  const [firstAdmBirthDate, setFirstAdmBirthDate] = useState('');
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginNotRobot, setLoginNotRobot] = useState(false);
  const [signupNotRobot, setSignupNotRobot] = useState(false);
  const [firstAdmNotRobot, setFirstAdmNotRobot] = useState(false);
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

  // Confirmação de e-mail por código de 4 dígitos no Cadastro
  const [signupOtpDigits, setSignupOtpDigits] = useState<
    [string, string, string, string]
  >(['', '', '', '']);
  const [signupOtpChallengeToken, setSignupOtpChallengeToken] = useState('');
  const [signupOtpVerifiedToken, setSignupOtpVerifiedToken] = useState('');
  const [signupOtpVerifiedEmail, setSignupOtpVerifiedEmail] = useState('');
  const [signupOtpSentToEmail, setSignupOtpSentToEmail] = useState('');
  const [signupOtpSending, setSignupOtpSending] = useState(false);
  const [signupOtpVerifying, setSignupOtpVerifying] = useState(false);
  const [signupOtpCooldown, setSignupOtpCooldown] = useState(0);
  const [signupOtpError, setSignupOtpError] = useState<string | null>(null);
  const [signupOtpInfo, setSignupOtpInfo] = useState<string | null>(null);
  const signupOtpInputRefs = useRef<Array<HTMLInputElement | null>>([
    null,
    null,
    null,
    null,
  ]);

  useEffect(() => {
    if (signupOtpCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setSignupOtpCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [signupOtpCooldown > 0]);

  // Confirmação de código de 4 dígitos em "Esqueci minha senha" (todos os portais)
  const [resetOtpDigits, setResetOtpDigits] = useState<
    [string, string, string, string]
  >(['', '', '', '']);
  const [resetOtpChallengeToken, setResetOtpChallengeToken] = useState('');
  const [resetOtpVerifiedToken, setResetOtpVerifiedToken] = useState('');
  const [resetOtpVerifiedEmail, setResetOtpVerifiedEmail] = useState('');
  const [resetOtpSentToEmail, setResetOtpSentToEmail] = useState('');
  const [resetOtpSending, setResetOtpSending] = useState(false);
  const [resetOtpVerifying, setResetOtpVerifying] = useState(false);
  const [resetOtpSaving, setResetOtpSaving] = useState(false);
  const [resetOtpCooldown, setResetOtpCooldown] = useState(0);
  const [resetOtpInfo, setResetOtpInfo] = useState<string | null>(null);
  const resetOtpInputRefs = useRef<Array<HTMLInputElement | null>>([
    null,
    null,
    null,
    null,
  ]);

  useEffect(() => {
    if (resetOtpCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResetOtpCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resetOtpCooldown > 0]);

  // Reseta a confirmação "Não sou um robô" e passos de código ao trocar de tela, portal ou modo
  useEffect(() => {
    setLoginNotRobot(false);
    setSignupNotRobot(false);
    setFirstAdmNotRobot(false);
    if (portalAuthView !== 'cadastro' || enteredPortal) {
      setSignupOtpDigits(['', '', '', '']);
      setSignupOtpChallengeToken('');
      setSignupOtpVerifiedToken('');
      setSignupOtpVerifiedEmail('');
      setSignupOtpSentToEmail('');
      setSignupOtpError(null);
      setSignupOtpInfo(null);
    }
    if (portalAuthView !== 'esqueci' || enteredPortal) {
      setResetOtpDigits(['', '', '', '']);
      setResetOtpChallengeToken('');
      setResetOtpVerifiedToken('');
      setResetOtpVerifiedEmail('');
      setResetOtpSentToEmail('');
      setResetOtpInfo(null);
      setResetNewPassword('');
      setResetConfirmPassword('');
    }
  }, [portalAuthView, selectedPortal, enteredPortal]);

  // Atualiza contagem regressiva em tempo real quando a conta estiver bloqueada por 3 erros de senha (15 min no ADM, 5 min nos demais)
  const currentLoginLockedUntil = (() => {
    void forcedResetTick;
    if (portalAuthView !== 'login' || enteredPortal) return 0;
    const portalForLock: AppMode = selectedPortal ?? dedicatedApp ?? 'CLIENTE';
    const cleanEmail = loginIdentifier.trim().toLowerCase();
    if (portalForLock !== 'ADM' && !isValidEmail(cleanEmail)) return 0;
    const status = getAccountLockoutStatus(portalForLock, cleanEmail);
    return status.locked ? status.lockedUntil : 0;
  })();

  useEffect(() => {
    if (!currentLoginLockedUntil) return;
    const portalForLock: AppMode = selectedPortal ?? dedicatedApp ?? 'CLIENTE';
    const cleanEmail = loginIdentifier.trim().toLowerCase();

    const timer = window.setInterval(() => {
      const next = getAccountLockoutStatus(portalForLock, cleanEmail);
      setForcedResetTick((t) => t + 1);
      if (!next.locked) {
        clearAuthError();
        setPortalFormError(null);
        window.clearInterval(timer);
      }
    }, 1000);
    return () => {
      window.clearInterval(timer);
    };
  }, [
    currentLoginLockedUntil,
    selectedPortal,
    dedicatedApp,
    loginIdentifier,
    clearAuthError,
  ]);

  // Detecta link de redefinição de senha (?mode=resetPassword&oobCode=...) ou verificação de e-mail (?mode=verifyEmail&oobCode=...) do Firebase
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode');
    const oobCode = params.get('oobCode');
    if (!oobCode) return;

    if (mode === 'verifyEmail') {
      let active = true;
      void verifyFirebaseEmailActionCode(oobCode).then((res) => {
        if (!active) return;
        const cleanUrl = window.location.pathname || '/';
        window.history.replaceState({}, '', cleanUrl);
        if (res.ok) {
          clearUnverifiedEmailBlock();
          clearAuthError();
          setGateError(null);
          setGateInfo('E-mail confirmado com sucesso pelo Firebase!');
          setLoginSuccessMsg(
            'E-mail confirmado com sucesso pelo Firebase! Faça login para entrar.'
          );
        } else if (res.error) {
          setGateError(res.error);
        }
      });
      return () => {
        active = false;
      };
    }

    if (mode !== 'resetPassword') return;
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
  }, [verifyFirebaseEmailActionCode, clearUnverifiedEmailBlock, clearAuthError]);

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
      void clearAccountLockoutAllPortals(inAppResetEmail);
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

  // CLIENTE CPF conflict & Firebase Email Password Recovery
  const [loginSuccessMsg, setLoginSuccessMsg] = useState<string | null>(null);
  const [cpfConflictValue, setCpfConflictValue] = useState('');
  const [clienteResetEmail, setClienteResetEmail] = useState('');
  const [clienteResetBusy, setClienteResetBusy] = useState(false);
  const [clienteDeletingCpf, setClienteDeletingCpf] = useState(false);
  const [signupCpfDuplicateError, setSignupCpfDuplicateError] = useState<string | null>(null);
  const lastCheckedSignupCpfRef = useRef<string>('');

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
  const [signupLogoChecking, setSignupLogoChecking] = useState(false);
  const [signupLogoRejection, setSignupLogoRejection] = useState<string | null>(null);
  const [portalSubmitting, setPortalSubmitting] = useState(false);

  // Signature review status for LOJA & ENTREGADOR
  const [signatureReview, setSignatureReview] =
    useState<SignatureReviewRecord | null>(null);
  const [signatureReviewLoading, setSignatureReviewLoading] = useState(false);

  // Email verification gate (Firebase Authentication link)
  const [gateError, setGateError] = useState<string | null>(null);
  const [gateInfo, setGateInfo] = useState<string | null>(null);
  const [gateBusy, setGateBusy] = useState(false);
  const [gateResendCooldown, setGateResendCooldown] = useState(0);

  useEffect(() => {
    if (gateResendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setGateResendCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [gateResendCooldown > 0]);

  // Driver email OTP & facial recognition gates — NUNCA persistidos entre logins/recarregamentos
  const [entregadorEmailSessionOk, setEntregadorEmailSessionOk] =
    useState<boolean>(false);
  const [entregadorFaceSessionOk, setEntregadorFaceSessionOk] =
    useState<boolean>(false);
  const [verifiedEntregadorId, setVerifiedEntregadorId] = useState<number | null>(
    null
  );
  const [driverSignOutBlockedModalOpen, setDriverSignOutBlockedModalOpen] =
    useState<boolean>(false);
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
  const driverOnlineIntentRef = useRef<
    Record<number, { desired: boolean; seq: number; updatedAt: number }>
  >({});
  const driverIntentSeqRef = useRef<number>(0);
  const reconciledStaleDriverRef = useRef<Set<number>>(new Set());
  const simStepRef = useRef<number>(0);
  const silentFetchingRef = useRef<boolean>(false);
  const flushingOfflineRef = useRef<boolean>(false);
  const latestDataRef = useRef<BootstrapData | null>(null);

  const activeUserEmail = (customSession?.email || '').trim();
  const activeUserName = (customSession?.nome || '').trim();
  const [maintenanceConfig, setMaintenanceConfig] = useState<MaintenanceConfig>(
    EMPTY_MAINTENANCE_CONFIG
  );
  const maintenanceMode = maintenanceConfig.maintenanceMode;

  useEffect(() => {
    latestDataRef.current = data;
  }, [data]);

  const firebaseUid = user?.uid ?? null;

  useEffect(() => {
    if (loading || !firebaseUid) {
      setMaintenanceConfig(EMPTY_MAINTENANCE_CONFIG);
      return;
    }
    const unsubscribe = subscribeMaintenanceConfigFirestore((cfg) => {
      setMaintenanceConfig(cfg);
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
      customSession.isLojaColaborador ||
      (customSession.portal !== 'LOJA' &&
        customSession.portal !== 'ENTREGADOR') ||
      !customSession.targetId
    ) {
      setSignatureReview(null);
      return;
    }
    setSignatureReviewLoading(true);
    try {
      const qs = new URLSearchParams({
        portal: customSession.portal,
        targetId: String(customSession.targetId),
      });
      const review = await apiFetch<SignatureReviewRecord>(
        `/api/signature-review/me?${qs.toString()}`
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
      !customSession?.isLojaColaborador &&
      isEmailConfirmed
    ) {
      void refreshSignatureReview();
    } else if (!customSession || customSession.isLojaColaborador) {
      setSignatureReview(null);
    }
  }, [enteredPortal, customSession, isEmailConfirmed, refreshSignatureReview]);

  const notify = useCallback((type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 3600);
  }, []);

  // Verifica automaticamente no Firebase se o usuário clicou no link de confirmação ao voltar para a aba
  useEffect(() => {
    if (!isAuthenticated || isEmailConfirmed) return;
    let active = true;
    const checkSilently = async () => {
      try {
        const verified = await reloadFirebaseUser();
        if (!active || !verified) return;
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
        notify('ok', 'E-mail confirmado com sucesso pelo Firebase!');
      } catch {
        // silent background check
      }
    };
    const onFocus = () => {
      void checkSilently();
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        void checkSilently();
      }
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    const interval = window.setInterval(() => {
      void checkSilently();
    }, 4500);
    return () => {
      active = false;
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
      window.clearInterval(interval);
    };
  }, [
    isAuthenticated,
    isEmailConfirmed,
    reloadFirebaseUser,
    customSession?.portal,
    selectedPortal,
    enterPortalWithSplash,
    notify,
  ]);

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

  const isAdmSessionAuthorized = Boolean(
    customSession?.portal === 'ADM' &&
      (customSession.isAdmin === true ||
        (customSession.isSocio === true && Boolean(customSession.cidadeTravada)) ||
        (Array.isArray(customSession.permissoes) &&
          customSession.permissoes.length > 0))
  );
  const isCurrentPortalAuthorized = Boolean(
    isAuthenticated &&
      isEmailConfirmed &&
      customSession &&
      enteredPortal &&
      customSession.portal === enteredPortal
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
  const latestRealtimeSlicesRef = useRef<{
    pedidos?: BootstrapData['pedidos'];
    lojas?: BootstrapData['lojas'];
    entregadores?: BootstrapData['entregadores'];
    clientes?: BootstrapData['clientes'];
    configuracoes?: BootstrapData['configuracoes'];
    pedidoMensagens?: BootstrapData['pedidoMensagens'];
    notificacoes?: BootstrapData['notificacoes'];
  }>({});

  const scopeForActivePortal = useCallback(
    (raw: BootstrapData): BootstrapData =>
      sanitizeBootstrapForPortal(raw, {
        portal: enteredPortal ?? resolvedBootstrapPortal,
        uid: firebaseUid,
        email: customSession?.email || user?.email || null,
        targetId: customSession?.targetId ?? null,
      }),
    [
      enteredPortal,
      resolvedBootstrapPortal,
      firebaseUid,
      customSession?.email,
      customSession?.targetId,
      user?.email,
    ]
  );

  const refreshAll = useCallback(async () => {
    if (!isAuthenticated || !isEmailConfirmed) return;
    const reqSeq = ++bootstrapSeqRef.current;
    setFetching(true);
    try {
      const targetPortalForLoad = enteredPortal ?? resolvedBootstrapPortal;
      let payload: BootstrapData;
      try {
        payload = await loadBootstrapFromFirestore(
          targetPortalForLoad,
          customSession?.targetId ?? null
        );
      } catch (firstErr) {
        if (auth.currentUser && isRetryableAuthOrNetworkError(firstErr)) {
          await auth.currentUser.getIdToken(true).catch(() => {});
          payload = await loadBootstrapFromFirestore(
            targetPortalForLoad,
            customSession?.targetId ?? null
          );
        } else {
          throw firstErr;
        }
      }
      if (reqSeq < bootstrapSeqRef.current) return;
      const normalizedBase =
        normalizeBootstrapData(payload) ?? EMPTY_BOOTSTRAP_FALLBACK;
      const liveSlices = latestRealtimeSlicesRef.current;
      const mergedLojas = liveSlices.lojas
        ? mergeLojasByIdPreservingOwned(
            normalizedBase.lojas,
            liveSlices.lojas,
            {
              targetId: customSession?.targetId ?? null,
              uid: firebaseUid,
              email: customSession?.email || user?.email || null,
            }
          )
        : normalizedBase.lojas;
      const normalized: BootstrapData = {
        ...normalizedBase,
        ...(liveSlices.pedidos ? { pedidos: liveSlices.pedidos } : {}),
        lojas: mergedLojas,
        ...(liveSlices.entregadores
          ? { entregadores: liveSlices.entregadores }
          : {}),
        ...(liveSlices.clientes ? { clientes: liveSlices.clientes } : {}),
        ...(liveSlices.configuracoes
          ? { configuracoes: liveSlices.configuracoes }
          : {}),
        ...(liveSlices.pedidoMensagens
          ? { pedidoMensagens: liveSlices.pedidoMensagens }
          : {}),
        ...(liveSlices.notificacoes
          ? { notificacoes: liveSlices.notificacoes }
          : {}),
      };
      const scoped = scopeForActivePortal(normalized);
      const merged = applyOfflineQueueToBootstrap(scoped, readOfflineQueue());
      const loadErr = getLastLojasLoadError();
      setData(merged);
      setBootstrapError(null);
      const effectiveLoadErr =
        loadErr && merged.lojas.length === 0 ? loadErr : null;
      setLojasLoadError(effectiveLoadErr);
      setLojasLoadResolved(!effectiveLoadErr);
      setUsingFallbackData(false);
      writePersistentBootstrapCache(merged);
    } catch {
      if (reqSeq < bootstrapSeqRef.current) return;
      const cached = readPersistentBootstrapCache();
      setData(
        cached
          ? applyOfflineQueueToBootstrap(
              scopeForActivePortal(cached),
              readOfflineQueue()
            )
          : EMPTY_BOOTSTRAP_FALLBACK
      );
      setBootstrapError(null);
      setLojasLoadError('Não consegui carregar sua loja, tenta de novo');
      setLojasLoadResolved(false);
      setUsingFallbackData(false);
    } finally {
      setFetching(false);
    }
  }, [
    isAuthenticated,
    isEmailConfirmed,
    scopeForActivePortal,
    enteredPortal,
    resolvedBootstrapPortal,
    customSession?.targetId,
    customSession?.email,
    firebaseUid,
    user?.email,
  ]);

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
      const payload = await loadBootstrapFromFirestore(
        enteredPortal ?? resolvedBootstrapPortal,
        customSession?.targetId ?? null
      );
      if (reqSeq < bootstrapSeqRef.current) return;
      const normalized =
        normalizeBootstrapData(payload) ?? EMPTY_BOOTSTRAP_FALLBACK;
      const scoped = scopeForActivePortal(normalized);
      const merged = applyOfflineQueueToBootstrap(scoped, readOfflineQueue());
      setData(merged);
      setBootstrapError(null);
      setUsingFallbackData(false);
      writePersistentBootstrapCache(merged);
    } catch {
      // silent refresh mantém estado atual sem exibir erro
    } finally {
      silentFetchingRef.current = false;
    }
  }, [
    isAuthenticated,
    isEmailConfirmed,
    scopeForActivePortal,
    enteredPortal,
    resolvedBootstrapPortal,
    customSession?.targetId,
  ]);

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
    const onResume = () => {
      if (
        typeof document !== 'undefined' &&
        document.visibilityState === 'hidden'
      ) {
        return;
      }
      if (typeof navigator === 'undefined' || navigator.onLine !== false) {
        setIsOnline(true);
        void handleFlushOfflineQueue();
      }
    };
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener('focus', onResume);
    document.addEventListener('visibilitychange', onResume);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('focus', onResume);
      document.removeEventListener('visibilitychange', onResume);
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
      latestRealtimeSlicesRef.current = {};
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
      setLojasLoadError(null);
      setLojasLoadResolved(false);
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
    } else {
      // Usuário autenticado mas com e-mail NÃO verificado no Firebase: nunca abrir nenhum portal
      setEnteredPortal(null);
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

  // Auto-poll link verification via Firebase Auth when waiting on email confirmation gate
  useEffect(() => {
    if (!isAuthenticated || isEmailConfirmed) return;
    const onFocus = () => {
      void reloadFirebaseUser();
    };
    window.addEventListener('focus', onFocus);
    const intervalId = window.setInterval(() => {
      void reloadFirebaseUser();
    }, 4000);
    return () => {
      window.removeEventListener('focus', onFocus);
      window.clearInterval(intervalId);
    };
  }, [isAuthenticated, isEmailConfirmed, reloadFirebaseUser]);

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
          const driverBatch = getDriverActiveBatchOrders(ent.id, snapshot.pedidos);
          if (driverBatch.length === 0) return;
          const firstStore = snapshot.lojas.find((l) => l.id === driverBatch[0].lojaId);
          const orderedStops = orderBatchDeliveriesByProximity(driverBatch, firstStore ?? null);
          const activeStop =
            orderedStops.find((s) => !s.pedido.coletadoLojaEm) ?? orderedStops[0];
          const activeOrder = activeStop?.pedido;
          if (!activeOrder) return;

          const curLat = ent.lat as number;
          const curLng = ent.lng as number;
          const goingToStore = !activeOrder.coletadoLojaEm;
          const storeForOrder =
            firstStore && firstStore.id === activeOrder.lojaId
              ? firstStore
              : snapshot.lojas.find((l) => l.id === activeOrder.lojaId);
          const targetLat =
            goingToStore &&
            storeForOrder &&
            isValidNonZeroCoords(storeForOrder.lat, storeForOrder.lng)
              ? storeForOrder.lat
              : activeOrder.destinoLat;
          const targetLng =
            goingToStore &&
            storeForOrder &&
            isValidNonZeroCoords(storeForOrder.lat, storeForOrder.lng)
              ? storeForOrder.lng
              : activeOrder.destinoLng;
          if (!isValidNonZeroCoords(targetLat, targetLng)) return;

          const dLat = targetLat - curLat;
          const dLng = targetLng - curLng;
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

  const patchDriverLocalState = useCallback(
    (entregadorId: number, patch: Partial<Entregador>) => {
      if (latestRealtimeSlicesRef.current.entregadores) {
        latestRealtimeSlicesRef.current.entregadores =
          latestRealtimeSlicesRef.current.entregadores.map((ent) =>
            ent.id === entregadorId ? { ...ent, ...patch } : ent
          );
      }
      setData((prev) => {
        if (!prev) return prev;
        const next: BootstrapData = {
          ...prev,
          entregadores: prev.entregadores.map((ent) =>
            ent.id === entregadorId ? { ...ent, ...patch } : ent
          ),
        };
        latestDataRef.current = next;
        writePersistentBootstrapCache(next);
        return next;
      });
    },
    []
  );

  const isDriverIntentOffline = useCallback((entregadorId: number): boolean => {
    const intent = driverOnlineIntentRef.current[entregadorId];
    if (intent && intent.desired === false) return true;
    const currentEnt = latestDataRef.current?.entregadores.find(
      (e) => e.id === entregadorId
    );
    if (
      currentEnt &&
      !intent &&
      !currentEnt.gpsAtivo &&
      currentEnt.status === 'OFFLINE'
    ) {
      return true;
    }
    return false;
  }, []);

  const triggerFakeGpsLock = useCallback(
    (entregadorId: number) => {
      const nextSeq = ++driverIntentSeqRef.current;
      driverOnlineIntentRef.current[entregadorId] = {
        desired: false,
        seq: nextSeq,
        updatedAt: Date.now(),
      };
      stopGpsWatch(entregadorId);
      delete hardwareGpsActiveRef.current[entregadorId];
      lastRealGpsSampleRef.current = null;
      setSimulatingGpsForId((curr) => (curr === entregadorId ? null : curr));
      setFakeGpsModalOpen(true);

      const currentEnt = latestDataRef.current?.entregadores.find(
        (e) => e.id === entregadorId
      );
      patchDriverLocalState(entregadorId, {
        gpsAtivo: false,
        status: currentEnt?.status === 'RESERVA' ? 'RESERVA' : 'OFFLINE',
        ultimaAtividadeEm: new Date().toISOString(),
      });

      void syncDriverGpsToFirestore({
        entregadorId,
        online: false,
        nome: currentEnt?.nome,
      });

      if (typeof navigator === 'undefined' || navigator.onLine !== false) {
        void apiFetch(`/api/entregadores/${entregadorId}/gps`, {
          method: 'POST',
          body: JSON.stringify({ gpsAtivo: false }),
        }).catch(() => {});
      }
    },
    [stopGpsWatch, apiFetch, patchDriverLocalState]
  );

  const pushHardwareGpsPosition = useCallback(
    async (
      entregadorId: number,
      pos: GeolocationPosition,
      forceImmediate = false,
      expectedSeq?: number
    ) => {
      if (isDriverIntentOffline(entregadorId)) return;
      if (
        expectedSeq !== undefined &&
        driverOnlineIntentRef.current[entregadorId] &&
        driverOnlineIntentRef.current[entregadorId].seq !== expectedSeq
      ) {
        return;
      }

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
      if (!isValidNonZeroCoords(lat, lng)) return;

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
      if (isDriverIntentOffline(entregadorId)) return;

      hardwareGpsActiveRef.current[entregadorId] = now;
      lastGpsPushRef.current = now;
      const stampIso = new Date(now).toISOString();

      const currentEnt = latestDataRef.current?.entregadores.find(
        (e) => e.id === entregadorId
      );
      const hasActiveRun = (latestDataRef.current?.pedidos ?? []).some(
        (p) => p.entregadorId === entregadorId && p.status === 'EM_ENTREGA'
      );

      patchDriverLocalState(entregadorId, {
        gpsAtivo: true,
        status:
          currentEnt?.status === 'RESERVA'
            ? 'RESERVA'
            : hasActiveRun
            ? 'EM_ROTA'
            : 'ONLINE',
        lat,
        lng,
        gpsUpdatedAt: stampIso,
        ultimaAtividadeEm: stampIso,
      });

      // Salva localização em tempo real no canal local + Firestore (entregadores/{id})
      void syncDriverGpsToFirestore({
        entregadorId,
        online: true,
        lat,
        lng,
        nome: currentEnt?.nome,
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
      } catch (err: unknown) {
        if (isDriverIntentOffline(entregadorId)) return;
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
      isDriverIntentOffline,
      triggerFakeGpsLock,
      patchDriverLocalState,
      applyOfflineMutation,
      apiFetch,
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
        const msg = toFriendlyClientError(
          err,
          'Não foi possível concluir esta ação agora. Tente novamente.',
          'App:runAction'
        );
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
      if (driverOnlineIntentRef.current[entregadorId]?.desired === false) {
        stopGpsWatch(entregadorId);
        return;
      }
      const hasActiveRun = (latestDataRef.current?.pedidos ?? []).some(
        (p) => p.entregadorId === entregadorId && p.status === 'EM_ENTREGA'
      );
      const gpsMsg = 'Ligue o GPS para ficar ONLINE e receber pedidos';
      const nextSeq = ++driverIntentSeqRef.current;
      driverOnlineIntentRef.current[entregadorId] = {
        desired: false,
        seq: nextSeq,
        updatedAt: Date.now(),
      };
      stopGpsWatch(entregadorId);
      delete hardwareGpsActiveRef.current[entregadorId];
      lastRealGpsSampleRef.current = null;
      setGpsWarningMessage(gpsMsg);
      notify('err', gpsMsg);

      const currentEnt = latestDataRef.current?.entregadores.find(
        (e) => e.id === entregadorId
      );
      if (!hasActiveRun) {
        patchDriverLocalState(entregadorId, {
          gpsAtivo: false,
          status: currentEnt?.status === 'RESERVA' ? 'RESERVA' : 'OFFLINE',
          ultimaAtividadeEm: new Date().toISOString(),
        });
      }

      void syncDriverGpsToFirestore({
        entregadorId,
        online: false,
        nome: currentEnt?.nome,
      });

      if (typeof navigator !== 'undefined' && navigator.onLine !== false) {
        try {
          await apiFetch(`/api/entregadores/${entregadorId}/gps`, {
            method: 'POST',
            body: JSON.stringify({ gpsAtivo: false }),
          });
        } catch {
          // ignore
        }
      }
    },
    [stopGpsWatch, notify, apiFetch, patchDriverLocalState]
  );

  const sendDriverKeepAliveHeartbeat = useCallback(
    async (entregadorId: number, expectedSeq?: number) => {
      if (isDriverIntentOffline(entregadorId)) return;
      if (
        expectedSeq !== undefined &&
        driverOnlineIntentRef.current[entregadorId] &&
        driverOnlineIntentRef.current[entregadorId].seq !== expectedSeq
      ) {
        return;
      }
      const ent = latestDataRef.current?.entregadores.find(
        (e) => e.id === entregadorId
      );
      if (ent && ent.status === 'RESERVA') return;
      const candidateLat =
        lastLocalGpsRef.current?.lat ??
        (typeof ent?.lat === 'number' ? ent.lat : null);
      const candidateLng =
        lastLocalGpsRef.current?.lng ??
        (typeof ent?.lng === 'number' ? ent.lng : null);
      if (!isValidNonZeroCoords(candidateLat, candidateLng)) return;
      const fallbackLat = candidateLat as number;
      const fallbackLng = candidateLng as number;

      const now = Date.now();
      hardwareGpsActiveRef.current[entregadorId] = now;
      lastGpsPushRef.current = now;
      const stampIso = new Date(now).toISOString();
      const hasActiveRun = (latestDataRef.current?.pedidos ?? []).some(
        (p) => p.entregadorId === entregadorId && p.status === 'EM_ENTREGA'
      );

      patchDriverLocalState(entregadorId, {
        gpsAtivo: true,
        status: hasActiveRun ? 'EM_ROTA' : 'ONLINE',
        lat: fallbackLat,
        lng: fallbackLng,
        gpsUpdatedAt: stampIso,
        ultimaAtividadeEm: stampIso,
      });

      void syncDriverGpsToFirestore({
        entregadorId,
        online: true,
        lat: fallbackLat,
        lng: fallbackLng,
        nome: ent?.nome,
      });

      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        return;
      }

      try {
        await apiFetch(`/api/entregadores/${entregadorId}/gps`, {
          method: 'POST',
          body: JSON.stringify({
            gpsAtivo: true,
            lat: fallbackLat,
            lng: fallbackLng,
            mocked: false,
            isSimulated: false,
          }),
        });
      } catch {
        // Rede oscilando: tenta novamente no próximo batimento sem derrubar o entregador
      }
    },
    [apiFetch, isDriverIntentOffline, patchDriverLocalState]
  );

  const startRealGpsTracking = useCallback(
    (entregadorId: number, expectedSeq?: number) => {
      if (isDriverIntentOffline(entregadorId)) {
        stopGpsWatch(entregadorId);
        return;
      }
      if (typeof navigator === 'undefined' || !navigator.geolocation) {
        void forceOfflineDueToGpsUnavailable(entregadorId);
        return;
      }
      const watchSeq =
        expectedSeq ??
        driverOnlineIntentRef.current[entregadorId]?.seq ??
        ++driverIntentSeqRef.current;
      stopGpsWatch();

      const watchId = navigator.geolocation.watchPosition(
        (pos) => {
          void pushHardwareGpsPosition(entregadorId, pos, false, watchSeq);
        },
        (err) => {
          if (isDriverIntentOffline(entregadorId)) return;
          // Somente PERMISSION_DENIED (code === 1) derruba o entregador.
          // POSITION_UNAVAILABLE (2) e TIMEOUT (3) são quedas temporárias de satélite/ambiente fechado.
          if (err.code === 1) {
            void forceOfflineDueToGpsUnavailable(entregadorId);
          }
        },
        { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 }
      );
      gpsWatchRef.current = { entregadorId, watchId };

      // Garante atualização contínua a cada 20s (bem dentro do TTL de 5 min) com fallback de baixa precisão + keep-alive real
      // para que o entregador NUNCA apareça OFFLINE nos outros apps enquanto estiver ligado.
      const intervalId = window.setInterval(() => {
        if (isDriverIntentOffline(entregadorId)) {
          stopGpsWatch(entregadorId);
          return;
        }
        if (!navigator.geolocation) return;
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            void pushHardwareGpsPosition(entregadorId, pos, true, watchSeq);
          },
          (err) => {
            if (isDriverIntentOffline(entregadorId)) return;
            if (err.code === 1) {
              void forceOfflineDueToGpsUnavailable(entregadorId);
              return;
            }
            // Fallback rápido sem exigir satélite de alta precisão (Wi-Fi/torre de celular)
            navigator.geolocation.getCurrentPosition(
              (lowPos) => {
                void pushHardwareGpsPosition(entregadorId, lowPos, true, watchSeq);
              },
              () => {
                // Mantém o batimento ativo com a última coordenada real válida até o sinal voltar
                void sendDriverKeepAliveHeartbeat(entregadorId, watchSeq);
              },
              { enableHighAccuracy: false, maximumAge: 30000, timeout: 8000 }
            );
          },
          { enableHighAccuracy: true, maximumAge: 10000, timeout: 10000 }
        );
      }, 20_000);
      gpsHeartbeatRef.current = { entregadorId, intervalId };
    },
    [
      isDriverIntentOffline,
      stopGpsWatch,
      pushHardwareGpsPosition,
      forceOfflineDueToGpsUnavailable,
      sendDriverKeepAliveHeartbeat,
    ]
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
      const hasActiveRun = (
        latestDataRef.current?.pedidos ?? data?.pedidos ?? []
      ).some((p) => p.entregadorId === entregadorId && p.status === 'EM_ENTREGA');

      if (!active) {
        if (hasActiveRun) {
          notify(
            'err',
            'Você está em uma entrega ativa. Finalize a entrega antes de ficar OFFLINE.'
          );
          return;
        }
        const offSeq = ++driverIntentSeqRef.current;
        driverOnlineIntentRef.current[entregadorId] = {
          desired: false,
          seq: offSeq,
          updatedAt: Date.now(),
        };
        reconciledStaleDriverRef.current.add(entregadorId);
        stopGpsWatch(entregadorId);
        delete hardwareGpsActiveRef.current[entregadorId];
        lastRealGpsSampleRef.current = null;
        if (simulatingGpsForId === entregadorId) {
          setSimulatingGpsForId(null);
        }
        const offStamp = new Date().toISOString();
        patchDriverLocalState(entregadorId, {
          gpsAtivo: false,
          status: currentEnt?.status === 'RESERVA' ? 'RESERVA' : 'OFFLINE',
          ultimaAtividadeEm: offStamp,
        });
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
          notify('ok', 'Você ficou OFFLINE localmente (sincroniza ao voltar o sinal).');
          return;
        }
        try {
          setBusy(true);
          await apiFetch(`/api/entregadores/${entregadorId}/gps`, {
            method: 'POST',
            body: JSON.stringify({ gpsAtivo: false }),
          });
          if (driverOnlineIntentRef.current[entregadorId]?.seq === offSeq) {
            notify('ok', 'Você ficou OFFLINE. Todos os apps foram sincronizados.');
          }
        } catch (err: unknown) {
          if (isNetworkUnavailableError(err)) {
            applyOfflineMutation({
              type: 'GPS_UPDATE',
              entregadorId,
              gpsAtivo: false,
            });
            notify('ok', 'Você ficou OFFLINE localmente (sincroniza ao voltar o sinal).');
          } else {
            notify('err', err instanceof Error ? err.message : 'Erro ao ficar OFFLINE.');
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

      const onSeq = ++driverIntentSeqRef.current;
      driverOnlineIntentRef.current[entregadorId] = {
        desired: true,
        seq: onSeq,
        updatedAt: Date.now(),
      };
      reconciledStaleDriverRef.current.add(entregadorId);

      setBusy(true);
      let realPos: GeolocationPosition | null = null;
      let permissionDenied = false;
      try {
        realPos = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 8000,
            maximumAge: 10000,
          });
        });
      } catch (firstErr) {
        const geoErr = firstErr as GeolocationPositionError | undefined;
        if (geoErr && geoErr.code === 1) {
          permissionDenied = true;
        } else {
          try {
            realPos = await new Promise<GeolocationPosition>((resolve, reject) => {
              navigator.geolocation.getCurrentPosition(resolve, reject, {
                enableHighAccuracy: false,
                timeout: 8000,
                maximumAge: 60000,
              });
            });
          } catch (secondErr) {
            const secondGeoErr = secondErr as GeolocationPositionError | undefined;
            if (secondGeoErr && secondGeoErr.code === 1) {
              permissionDenied = true;
            }
          }
        }
      }

      // Se o entregador clicou em OFFLINE enquanto aguardávamos o GPS, aborta sem reativar
      if (
        driverOnlineIntentRef.current[entregadorId]?.seq !== onSeq ||
        driverOnlineIntentRef.current[entregadorId]?.desired !== true
      ) {
        setBusy(false);
        return;
      }

      if (permissionDenied) {
        driverOnlineIntentRef.current[entregadorId] = {
          desired: false,
          seq: ++driverIntentSeqRef.current,
          updatedAt: Date.now(),
        };
        setBusy(false);
        setGpsWarningMessage(gpsRequiredWarning);
        notify('err', gpsRequiredWarning);
        return;
      }

      let realLat: number | null = null;
      let realLng: number | null = null;
      let realAccuracy: number | undefined;
      let realMocked = false;

      if (realPos) {
        const spoof = evaluateGpsPositionForSpoofing(
          realPos,
          lastRealGpsSampleRef.current
        );
        if (spoof.isFake) {
          setBusy(false);
          triggerFakeGpsLock(entregadorId);
          return;
        }
        if (isValidNonZeroCoords(realPos.coords.latitude, realPos.coords.longitude)) {
          realLat = realPos.coords.latitude;
          realLng = realPos.coords.longitude;
          realAccuracy = Number.isFinite(realPos.coords.accuracy)
            ? realPos.coords.accuracy
            : undefined;
          realMocked = extractPositionMockFlag(realPos);
        }
      } else {
        // Sem permissão negada (apenas timeout de satélite em local fechado): usa última coordenada real válida até o watchPosition atualizar
        const fallbackLat =
          lastLocalGpsRef.current?.lat ??
          (typeof currentEnt?.lat === 'number' ? currentEnt.lat : null);
        const fallbackLng =
          lastLocalGpsRef.current?.lng ??
          (typeof currentEnt?.lng === 'number' ? currentEnt.lng : null);
        if (isValidNonZeroCoords(fallbackLat, fallbackLng)) {
          realLat = fallbackLat as number;
          realLng = fallbackLng as number;
        }
      }

      if (!isValidNonZeroCoords(realLat, realLng)) {
        driverOnlineIntentRef.current[entregadorId] = {
          desired: false,
          seq: ++driverIntentSeqRef.current,
          updatedAt: Date.now(),
        };
        setBusy(false);
        setGpsWarningMessage(gpsRequiredWarning);
        notify('err', gpsRequiredWarning);
        return;
      }

      const validLat = realLat as number;
      const validLng = realLng as number;
      const now = Date.now();
      const stampIso = new Date(now).toISOString();
      if (realPos) {
        lastRealGpsSampleRef.current = {
          lat: validLat,
          lng: validLng,
          accuracy: realAccuracy ?? null,
          timestamp: realPos.timestamp || now,
        };
      }
      lastLocalGpsRef.current = { lat: validLat, lng: validLng };
      hardwareGpsActiveRef.current[entregadorId] = now;
      lastGpsPushRef.current = now;
      setGpsWarningMessage(null);

      // Atualiza imediatamente o estado local para a chave virar ONLINE na hora sem piscar
      patchDriverLocalState(entregadorId, {
        gpsAtivo: true,
        status:
          currentEnt?.status === 'RESERVA'
            ? 'RESERVA'
            : hasActiveRun
            ? 'EM_ROTA'
            : 'ONLINE',
        lat: validLat,
        lng: validLng,
        gpsUpdatedAt: stampIso,
        ultimaAtividadeEm: stampIso,
      });

      // Sincroniza imediatamente no canal local + Firestore entregadores/{id}
      void syncDriverGpsToFirestore({
        entregadorId,
        online: true,
        lat: validLat,
        lng: validLng,
        nome: currentEnt?.nome,
      });

      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        applyOfflineMutation({
          type: 'GPS_UPDATE',
          entregadorId,
          gpsAtivo: true,
          lat: validLat,
          lng: validLng,
        });
        notify('ok', 'GPS real ligado no modo offline!');
        setBusy(false);
      } else {
        try {
          await apiFetch(`/api/entregadores/${entregadorId}/gps`, {
            method: 'POST',
            body: JSON.stringify({
              gpsAtivo: true,
              lat: validLat,
              lng: validLng,
              mocked: realMocked,
              ...(realAccuracy !== undefined ? { accuracy: realAccuracy } : {}),
              isSimulated: false,
              ...(climaDeclarado ? { climaDeclarado } : {}),
            }),
          });
          if (
            driverOnlineIntentRef.current[entregadorId]?.seq !== onSeq ||
            driverOnlineIntentRef.current[entregadorId]?.desired !== true
          ) {
            setBusy(false);
            return;
          }
          notify(
            'ok',
            climaDeclarado === 'MAU_TEMPO'
              ? 'Você está ONLINE! Mau tempo registrado e sincronizado na região.'
              : 'Você está ONLINE! GPS ativo e sincronizado em todos os apps.'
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
              lat: validLat,
              lng: validLng,
            });
            notify('ok', 'Você está ONLINE localmente (sincroniza ao voltar o sinal).');
          } else {
            driverOnlineIntentRef.current[entregadorId] = {
              desired: false,
              seq: ++driverIntentSeqRef.current,
              updatedAt: Date.now(),
            };
            patchDriverLocalState(entregadorId, {
              gpsAtivo: false,
              status: currentEnt?.status === 'RESERVA' ? 'RESERVA' : 'OFFLINE',
            });
            notify('err', err instanceof Error ? err.message : 'Erro ao ficar ONLINE.');
            setBusy(false);
            return;
          }
        } finally {
          setBusy(false);
        }
      }

      if (
        driverOnlineIntentRef.current[entregadorId]?.seq === onSeq &&
        driverOnlineIntentRef.current[entregadorId]?.desired === true
      ) {
        startRealGpsTracking(entregadorId, onSeq);
      }

      if (navigator.permissions?.query) {
        void navigator.permissions
          .query({ name: 'geolocation' })
          .then((perm) => {
            let wasGranted = perm.state === 'granted';
            perm.onchange = () => {
              if (
                wasGranted &&
                perm.state === 'denied' &&
                driverOnlineIntentRef.current[entregadorId]?.desired === true
              ) {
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
      triggerFakeGpsLock,
      patchDriverLocalState,
      data?.entregadores,
      data?.pedidos,
      isFakeGpsServerError,
      startRealGpsTracking,
      forceOfflineDueToGpsUnavailable,
    ]
  );

  // Sincronização automática do estado ONLINE/OFFLINE do entregador logado:
  // 1) Se abriu o app com registro velho/expirado (>5 min sem batimento) e sem corrida ativa, concilia para OFFLINE no Firestore.
  // 2) Se o ADM ou outra sessão colocou OFFLINE, interrompe o watch GPS imediatamente.
  // 3) Se está genuinamente ONLINE ou EM_ROTA, garante watch GPS + batimento imediato ativo.
  useEffect(() => {
    if (enteredPortal !== 'ENTREGADOR' || !data) {
      return;
    }
    const targetDriverId =
      verifiedEntregadorId ??
      (customSession?.portal === 'ENTREGADOR' ? customSession.targetId : null);
    const candidate =
      (targetDriverId
        ? data.entregadores.find((e) => e.id === targetDriverId)
        : null) ?? data.entregadores[0];
    if (!candidate || candidate.status === 'RESERVA') return;

    const hasRun = data.pedidos.some(
      (p) => p.entregadorId === candidate.id && p.status === 'EM_ENTREGA'
    );
    const intent = driverOnlineIntentRef.current[candidate.id];
    const effective = getEffectiveDriverStatus(candidate);

    // Se o entregador foi colocado OFFLINE (pelo ADM ou outra aba) enquanto o watch estava rodando, para o watch
    if (
      !hasRun &&
      !candidate.gpsAtivo &&
      candidate.status === 'OFFLINE' &&
      gpsWatchRef.current?.entregadorId === candidate.id &&
      (!intent || Date.now() - intent.updatedAt > 4000)
    ) {
      driverOnlineIntentRef.current[candidate.id] = {
        desired: false,
        seq: ++driverIntentSeqRef.current,
        updatedAt: Date.now(),
      };
      stopGpsWatch(candidate.id);
      return;
    }

    // Se veio do banco com status preso (ONLINE/EM_ROTA/gpsAtivo) de sessão antiga expirada (>5 min) e sem corrida ativa,
    // concilia automaticamente para OFFLINE para que a chave e todos os outros apps fiquem 100% iguais!
    const isStaleGhostOnline =
      !hasRun &&
      !intent &&
      (Boolean(candidate.gpsAtivo) ||
        candidate.status === 'ONLINE' ||
        candidate.status === 'EM_ROTA') &&
      (effective === 'OFFLINE' ||
        !isDriverHeartbeatFresh(
          candidate.gpsUpdatedAt ?? candidate.ultimaAtividadeEm ?? null
        ));

    if (isStaleGhostOnline) {
      if (!reconciledStaleDriverRef.current.has(candidate.id)) {
        reconciledStaleDriverRef.current.add(candidate.id);
        driverOnlineIntentRef.current[candidate.id] = {
          desired: false,
          seq: ++driverIntentSeqRef.current,
          updatedAt: Date.now(),
        };
        stopGpsWatch(candidate.id);
        patchDriverLocalState(candidate.id, {
          gpsAtivo: false,
          status: 'OFFLINE',
          ultimaAtividadeEm: new Date().toISOString(),
        });
        void syncDriverGpsToFirestore({
          entregadorId: candidate.id,
          online: false,
          nome: candidate.nome,
        });
        if (typeof navigator === 'undefined' || navigator.onLine !== false) {
          void apiFetch(`/api/entregadores/${candidate.id}/gps`, {
            method: 'POST',
            body: JSON.stringify({ gpsAtivo: false }),
          }).catch(() => {});
        }
      }
      return;
    }

    // Sessão ativa válida ou corrida em andamento: garante GPS rodando + batimento fresco
    const shouldTrack =
      (hasRun || effective === 'ONLINE' || effective === 'EM_ROTA') &&
      intent?.desired !== false;
    if (shouldTrack && gpsWatchRef.current === null && navigator.geolocation) {
      const resumeSeq =
        intent?.desired === true ? intent.seq : ++driverIntentSeqRef.current;
      driverOnlineIntentRef.current[candidate.id] = {
        desired: true,
        seq: resumeSeq,
        updatedAt: Date.now(),
      };
      startRealGpsTracking(candidate.id, resumeSeq);
      void sendDriverKeepAliveHeartbeat(candidate.id, resumeSeq);
    }
  }, [
    enteredPortal,
    data,
    verifiedEntregadorId,
    customSession?.portal,
    customSession?.targetId,
    startRealGpsTracking,
    stopGpsWatch,
    patchDriverLocalState,
    apiFetch,
    sendDriverKeepAliveHeartbeat,
  ]);

  // Ao voltar para o app do entregador (desbloquear tela, voltar de outro app ou reconectar rede),
  // dispara batimento imediato de GPS SOMENTE se o entregador realmente estiver ONLINE ou EM_ROTA.
  useEffect(() => {
    if (enteredPortal !== 'ENTREGADOR') return;

    const refreshHeartbeatNow = () => {
      const activeId =
        gpsWatchRef.current?.entregadorId ??
        verifiedEntregadorId ??
        (customSession?.portal === 'ENTREGADOR' ? customSession.targetId : null);
      if (!activeId) return;
      if (isDriverIntentOffline(activeId)) return;
      const currentEnt = latestDataRef.current?.entregadores.find(
        (e) => e.id === activeId
      );
      if (!currentEnt || currentEnt.status === 'RESERVA') return;
      const hasRun = (latestDataRef.current?.pedidos ?? []).some(
        (p) => p.entregadorId === activeId && p.status === 'EM_ENTREGA'
      );
      const eff = getEffectiveDriverStatus(currentEnt);
      if (!hasRun && eff === 'OFFLINE' && driverOnlineIntentRef.current[activeId]?.desired !== true) {
        return;
      }

      const seq = driverOnlineIntentRef.current[activeId]?.seq;
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            void pushHardwareGpsPosition(activeId, pos, true, seq);
          },
          () => {
            void sendDriverKeepAliveHeartbeat(activeId, seq);
          },
          { enableHighAccuracy: false, maximumAge: 20000, timeout: 8000 }
        );
      } else {
        void sendDriverKeepAliveHeartbeat(activeId, seq);
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        refreshHeartbeatNow();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', refreshHeartbeatNow);
    window.addEventListener('online', refreshHeartbeatNow);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', refreshHeartbeatNow);
      window.removeEventListener('online', refreshHeartbeatNow);
    };
  }, [
    enteredPortal,
    verifiedEntregadorId,
    customSession?.portal,
    customSession?.targetId,
    isDriverIntentOffline,
    pushHardwareGpsPosition,
    sendDriverKeepAliveHeartbeat,
  ]);

  // Callback estável para abrir/fechar a loja (evita recriar referência a cada render e zerar o cronômetro de inatividade)
  const handleToggleLoja = useCallback(
    async (
      id: number,
      ativa: boolean,
      climaDeclarado?: 'TEMPO_BOM' | 'MAU_TEMPO',
      options?: {
        abertaForaDoHorario?: boolean;
        pausaMotivo?: string;
        inatividadeMinutos?: number;
        inatividadeAteMs?: number | null;
      }
    ) => {
      const toastMessage = ativa
        ? options?.abertaForaDoHorario
          ? 'Loja aberta fora do horário normal!'
          : climaDeclarado === 'MAU_TEMPO'
          ? 'Loja aberta com aviso de MAU TEMPO sincronizado!'
          : 'Loja aberta com tempo registrado!'
        : options?.pausaMotivo || 'Loja pausada!';
      const res = await runAction(
        () =>
          apiFetch(`/api/lojas/${id}`, {
            method: 'PATCH',
            body: JSON.stringify({
              ativa,
              ...(climaDeclarado ? { climaDeclarado } : {}),
              ...(options?.abertaForaDoHorario !== undefined
                ? { abertaForaDoHorario: options.abertaForaDoHorario }
                : {}),
              ...(options?.pausaMotivo !== undefined
                ? { pausaMotivo: options.pausaMotivo }
                : {}),
              ...(options?.inatividadeMinutos !== undefined
                ? { inatividadeMinutos: options.inatividadeMinutos }
                : {}),
              ...(options?.inatividadeAteMs !== undefined
                ? { inatividadeAteMs: options.inatividadeAteMs }
                : {}),
            }),
          }),
        toastMessage
      );
      return Boolean(res);
    },
    [runAction, apiFetch]
  );

  // Sincronização em tempo real (< 1s) de pedidos, lojas, entregadores, chat e notificações
  // em TODOS os apps (Loja, Entregador, Cliente e ADM) via Firestore onSnapshot.
  const prevTerminalOrderStatusesRef = useRef<Map<number, string>>(new Map());
  useEffect(() => {
    if (!isAuthenticated || !isEmailConfirmed || !enteredPortal || !firebaseUid) {
      prevTerminalOrderStatusesRef.current.clear();
      return;
    }

    let financeRefreshTimer: number | null = null;
    const scheduleSecondarySync = () => {
      if (financeRefreshTimer !== null) {
        window.clearTimeout(financeRefreshTimer);
      }
      financeRefreshTimer = window.setTimeout(() => {
        financeRefreshTimer = null;
        void silentRefresh();
      }, 650);
    };

    const unsubscribeRealtime = subscribeRealtimeOrderSync({
      portalHint: enteredPortal,
      targetId: customSession?.targetId ?? null,
      isAdm: enteredPortal === 'ADM',
      onPedidos: (livePedidos) => {
        latestRealtimeSlicesRef.current.pedidos = livePedidos;
        let shouldSyncWalletAndTotals = false;
        const prevMap = prevTerminalOrderStatusesRef.current;
        const hadBaseline = prevMap.size > 0;
        const nextMap = new Map<number, string>();
        for (const p of livePedidos) {
          const idNum = Number(p.id);
          const statusStr = String(p.status || '');
          nextMap.set(idNum, statusStr);
          if (hadBaseline) {
            const oldStatus = prevMap.get(idNum);
            if (
              oldStatus !== statusStr &&
              (statusStr === 'ENTREGUE' ||
                statusStr === 'CANCELADO' ||
                statusStr === 'DEVOLVIDO' ||
                statusStr === 'NAO_DEVOLVIDO')
            ) {
              shouldSyncWalletAndTotals = true;
            }
          }
        }
        prevTerminalOrderStatusesRef.current = nextMap;

        setData((prev) => {
          if (!prev) return prev;
          const nextRaw: BootstrapData = scopeForActivePortal({
            ...prev,
            pedidos: livePedidos,
          });
          const merged = applyOfflineQueueToBootstrap(
            nextRaw,
            readOfflineQueue()
          );
          latestDataRef.current = merged;
          writePersistentBootstrapCache(merged);
          return merged;
        });

        if (shouldSyncWalletAndTotals) {
          scheduleSecondarySync();
        }
      },
      onLojas: (liveLojas) => {
        latestRealtimeSlicesRef.current.lojas = liveLojas;
        setData((prev) => {
          if (!prev) return prev;
          const preservedLojas = mergeLojasByIdPreservingOwned(
            prev.lojas,
            liveLojas,
            {
              targetId: customSession?.targetId ?? null,
              uid: firebaseUid,
              email: customSession?.email || user?.email || null,
            }
          );
          const nextRaw: BootstrapData = scopeForActivePortal({
            ...prev,
            lojas: preservedLojas,
          });
          const merged = applyOfflineQueueToBootstrap(
            nextRaw,
            readOfflineQueue()
          );
          latestDataRef.current = merged;
          writePersistentBootstrapCache(merged);
          return merged;
        });
      },
      onEntregadores: (liveEntregadores) => {
        latestRealtimeSlicesRef.current.entregadores = liveEntregadores;
        setData((prev) => {
          if (!prev) return prev;
          const nextRaw: BootstrapData = scopeForActivePortal({
            ...prev,
            entregadores: liveEntregadores,
          });
          const merged = applyOfflineQueueToBootstrap(
            nextRaw,
            readOfflineQueue()
          );
          latestDataRef.current = merged;
          writePersistentBootstrapCache(merged);
          return merged;
        });
      },
      onClientes: (liveClientes) => {
        latestRealtimeSlicesRef.current.clientes = liveClientes;
        setData((prev) => {
          if (!prev) return prev;
          const nextRaw: BootstrapData = scopeForActivePortal({
            ...prev,
            clientes: liveClientes,
          });
          const merged = applyOfflineQueueToBootstrap(
            nextRaw,
            readOfflineQueue()
          );
          latestDataRef.current = merged;
          writePersistentBootstrapCache(merged);
          return merged;
        });
      },
      onConfiguracoes:
        enteredPortal === 'ADM' || enteredPortal === 'LOJA'
          ? (liveConfigs) => {
              latestRealtimeSlicesRef.current.configuracoes = liveConfigs;
              setData((prev) => {
                if (!prev) return prev;
                const next: BootstrapData = {
                  ...prev,
                  configuracoes: liveConfigs,
                };
                latestDataRef.current = next;
                writePersistentBootstrapCache(next);
                return next;
              });
            }
          : undefined,
      onPedidoMensagens: (liveMensagens) => {
        latestRealtimeSlicesRef.current.pedidoMensagens = liveMensagens;
        setData((prev) => {
          if (!prev) return prev;
          const next: BootstrapData = scopeForActivePortal({
            ...prev,
            pedidoMensagens: liveMensagens,
          });
          latestDataRef.current = next;
          return next;
        });
      },
      onNotificacoes: (liveNotificacoes) => {
        latestRealtimeSlicesRef.current.notificacoes = liveNotificacoes;
        setData((prev) => {
          if (!prev) return prev;
          const next: BootstrapData = {
            ...prev,
            notificacoes: liveNotificacoes,
          };
          latestDataRef.current = next;
          return next;
        });
      },
    });

    return () => {
      if (financeRefreshTimer !== null) {
        window.clearTimeout(financeRefreshTimer);
      }
      unsubscribeRealtime();
    };
  }, [isAuthenticated, isEmailConfirmed, enteredPortal, firebaseUid, customSession?.targetId, silentRefresh, scopeForActivePortal]);

  // Avaliador de relógio local (sem leituras extras no Firestore): garante que,
  // assim que o cronômetro de inatividade (inatividadeAteMs) ou expediente de qualquer loja vencer
  // com o app da loja fechado, TODOS os apps (Cliente, ADM, Entregador e vitrine pública)
  // atualizem a loja para FECHADA na hora e persistam o fechamento no Firestore.
  useEffect(() => {
    const evaluateExpiredStoresNow = () => {
      const nowDate = new Date();
      const nowMs = nowDate.getTime();
      const currentLojas = latestDataRef.current?.lojas ?? [];
      if (currentLojas.length > 0) {
        persistExpiredLojasToFirestore(currentLojas, nowMs);
        let changed = false;
        const normalizedLojas = currentLojas.map((l) => {
          const next = normalizeLojaOnlineStatus(l, nowDate);
          if (next !== l) changed = true;
          return next;
        });
        if (changed) {
          setData((prev) => {
            if (!prev) return prev;
            const nextData: BootstrapData = {
              ...prev,
              lojas: normalizedLojas,
            };
            latestDataRef.current = nextData;
            writePersistentBootstrapCache(nextData);
            return nextData;
          });
        }
      }

      setPublicCatalogData((prev) => {
        if (!prev || prev.lojas.length === 0) return prev;
        let changed = false;
        const nextLojas = prev.lojas.map((l) => {
          const next = normalizeLojaOnlineStatus(l, nowDate);
          if (next !== l) changed = true;
          return next;
        });
        return changed ? { ...prev, lojas: nextLojas } : prev;
      });
    };

    evaluateExpiredStoresNow();
    const timer = window.setInterval(evaluateExpiredStoresNow, 5_000);
    const onResume = () => {
      if (document.visibilityState === 'visible') {
        evaluateExpiredStoresNow();
      }
    };
    document.addEventListener('visibilitychange', onResume);
    window.addEventListener('focus', evaluateExpiredStoresNow);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onResume);
      window.removeEventListener('focus', evaluateExpiredStoresNow);
    };
  }, []);

  const [selectedLojaId, setSelectedLojaId] = useState<number | null>(null);

  useEffect(() => {
    // O login da loja (customSession.targetId) sempre tem prioridade sobre qualquer seleção antiga salva no localStorage.
    setSelectedLojaId(null);
    if (enteredPortal !== 'LOJA' || customSession?.portal !== 'LOJA') {
      return;
    }
    if (typeof window !== 'undefined' && customSession?.targetId) {
      try {
        window.localStorage.removeItem('btm_selected_loja_id_v1');
      } catch {
        // ignora erro de storage
      }
    }
  }, [enteredPortal, customSession?.portal, customSession?.targetId]);

  const handleSelectOwnerLoja = useCallback((lojaId: number) => {
    const cleanId = normalizeLojaId(lojaId);
    if (!cleanId) return;
    setSelectedLojaId(cleanId);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('btm_selected_loja_id_v1', String(cleanId));
      } catch {
        // ignora erro de storage
      }
    }
  }, []);

  const ownerLojas = useMemo(() => {
    if (enteredPortal !== 'LOJA' || customSession?.portal !== 'LOJA') {
      return [] as Loja[];
    }
    const lojasList = data?.lojas ?? [];
    const sessionTargetId = normalizeLojaId(customSession.targetId);
    if (customSession.isLojaColaborador) {
      if (!sessionTargetId) return [] as Loja[];
      const linked = lojasList.find(
        (l) => normalizeLojaId(l.id) === sessionTargetId
      );
      return linked ? [linked] : ([] as Loja[]);
    }
    const emailNorm = String(
      activeUserEmail || customSession.email || ''
    )
      .trim()
      .toLowerCase();
    const uidNorm = String(auth.currentUser?.uid || '').trim();
    const primary = sessionTargetId
      ? lojasList.find((l) => normalizeLojaId(l.id) === sessionTargetId) ?? null
      : null;
    const ownerKeys = new Set<string>();
    if (uidNorm) ownerKeys.add(uidNorm);
    if (emailNorm) ownerKeys.add(emailNorm);
    if (primary?.id_dono) ownerKeys.add(String(primary.id_dono).trim());
    if (primary?.email) ownerKeys.add(primary.email.trim().toLowerCase());

    const matched = lojasList.filter((l) => {
      if (sessionTargetId && normalizeLojaId(l.id) === sessionTargetId) return true;
      const rawL = l as unknown as { uid?: string; authUid?: string; authEmail?: string };
      const lEmail = (l.email || '').trim().toLowerCase();
      const lAuthEmail = (rawL.authEmail || '').trim().toLowerCase();
      const lOwner = String(l.id_dono || '').trim();
      const lUid = String(rawL.uid || '').trim();
      const lAuthUid = String(rawL.authUid || '').trim();
      const lScopedAlias = lEmail
        ? buildPortalScopedAuthEmail(lEmail, 'LOJA').toLowerCase()
        : '';
      if (lEmail && ownerKeys.has(lEmail)) return true;
      if (lAuthEmail && ownerKeys.has(lAuthEmail)) return true;
      if (lScopedAlias && ownerKeys.has(lScopedAlias)) return true;
      if (lOwner && (ownerKeys.has(lOwner) || ownerKeys.has(lOwner.toLowerCase()))) return true;
      if (lUid && ownerKeys.has(lUid)) return true;
      if (lAuthUid && ownerKeys.has(lAuthUid)) return true;
      return false;
    });

    const uniqueById = new Map<number, Loja>();
    for (const item of matched) {
      const id = normalizeLojaId(item.id);
      if (id !== null) uniqueById.set(id, item);
    }
    return Array.from(uniqueById.values()).sort(
      (a, b) => (normalizeLojaId(a.id) ?? 0) - (normalizeLojaId(b.id) ?? 0)
    );
  }, [enteredPortal, customSession, data?.lojas, activeUserEmail]);

  // App Loja: permanece aberta inclusive em segundo plano enquanto estiver logada;
  // fecha automaticamente SOMENTE quando clicar em Sair ou não estiver logada.
  const activeLojaForPresence = useMemo(() => {
    if (enteredPortal !== 'LOJA' || customSession?.portal !== 'LOJA') {
      return null;
    }
    const selId = normalizeLojaId(selectedLojaId);
    if (selId) {
      const bySelected = ownerLojas.find((l) => normalizeLojaId(l.id) === selId);
      if (bySelected) return bySelected;
    }
    const targetId = normalizeLojaId(customSession.targetId);
    if (targetId) {
      const byId = ownerLojas.find((l) => normalizeLojaId(l.id) === targetId);
      if (byId) return byId;
    }
    return ownerLojas[0] ?? null;
  }, [enteredPortal, customSession, selectedLojaId, ownerLojas]);

  const activeLojaIdRef = useRef<number | null>(null);
  const activeLojaOpenRef = useRef<boolean>(false);
  const activeLojaDocIdRef = useRef<string | null>(null);
  const activeLojaIdTokenRef = useRef<string | null>(null);
  const seenLojaNewOrderIdsRef = useRef<Set<number>>(new Set());
  const lojaOrdersBootstrappedRef = useRef<boolean>(false);
  const lastProcessedBellTestAtRef = useRef<number>(0);

  // Toca a campainha automaticamente quando o ADM dispara um teste oculto para esta loja
  useEffect(() => {
    if (enteredPortal !== 'LOJA' || customSession?.portal !== 'LOJA') {
      lastProcessedBellTestAtRef.current = 0;
      return;
    }
    const bellTestAt = Number(activeLojaForPresence?.bellTestAt ?? 0);
    if (!bellTestAt || !Number.isFinite(bellTestAt)) return;
    if (lastProcessedBellTestAtRef.current === 0) {
      lastProcessedBellTestAtRef.current = bellTestAt;
      return;
    }
    if (
      bellTestAt > lastProcessedBellTestAtRef.current &&
      Date.now() - bellTestAt < 60_000
    ) {
      lastProcessedBellTestAtRef.current = bellTestAt;
      void playLojaRestaurantBellTest();
    }
  }, [enteredPortal, customSession?.portal, activeLojaForPresence?.id, activeLojaForPresence?.bellTestAt]);

  useEffect(() => {
    activeLojaIdRef.current = activeLojaForPresence?.id ?? null;
    activeLojaOpenRef.current = Boolean(activeLojaForPresence?.ativa);
  }, [activeLojaForPresence?.id, activeLojaForPresence?.ativa]);

  // Pré-carrega docId e renova token do Firebase periodicamente para keepalive ao fechar/sair
  useEffect(() => {
    const lojaId = activeLojaForPresence?.id ?? null;
    if (!lojaId || enteredPortal !== 'LOJA') {
      activeLojaDocIdRef.current = null;
      return;
    }
    let cancelled = false;
    void resolveLojaDocId(lojaId).then((docId) => {
      if (!cancelled) activeLojaDocIdRef.current = docId;
    });
    const refreshIdToken = () => {
      if (!auth.currentUser) return;
      void auth.currentUser
        .getIdToken()
        .then((tok) => {
          if (!cancelled) activeLojaIdTokenRef.current = tok;
        })
        .catch(() => {});
    };
    refreshIdToken();
    const tokenInterval = window.setInterval(refreshIdToken, 35 * 60 * 1000);
    return () => {
      cancelled = true;
      window.clearInterval(tokenInterval);
    };
  }, [activeLojaForPresence?.id, enteredPortal]);

  // Desbloqueia o áudio da campainha no primeiro gesto do lojista para tocar também em segundo plano
  useEffect(() => {
    if (enteredPortal !== 'LOJA') return;
    const handleUnlock = () => {
      unlockLojaBellAudio();
    };
    window.addEventListener('pointerdown', handleUnlock, { passive: true });
    window.addEventListener('keydown', handleUnlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleUnlock);
      window.removeEventListener('keydown', handleUnlock);
    };
  }, [enteredPortal]);

  // Reage em tempo real aos novos pedidos da loja (já sincronizados via subscribeRealtimeOrderSync)
  // e toca a campainha de 3 sininhos + notificação sem duplicar listeners do Firestore.
  useEffect(() => {
    if (
      !isAuthenticated ||
      !isEmailConfirmed ||
      enteredPortal !== 'LOJA' ||
      customSession?.portal !== 'LOJA'
    ) {
      seenLojaNewOrderIdsRef.current.clear();
      lojaOrdersBootstrappedRef.current = false;
      stopLojaOrderBellAlert();
      return;
    }

    seenLojaNewOrderIdsRef.current.clear();
    lojaOrdersBootstrappedRef.current = false;
    return () => {
      stopLojaOrderBellAlert();
    };
  }, [
    isAuthenticated,
    isEmailConfirmed,
    enteredPortal,
    customSession?.portal,
    activeLojaForPresence?.id,
  ]);

  useEffect(() => {
    if (
      !isAuthenticated ||
      !isEmailConfirmed ||
      enteredPortal !== 'LOJA' ||
      customSession?.portal !== 'LOJA'
    ) {
      return;
    }
    const lojaId = activeLojaForPresence?.id ?? null;
    if (!lojaId || !data) return;

    const lojaPedidosLive = data.pedidos.filter(
      (p) => Number(p.lojaId) === Number(lojaId)
    );
    const novos = lojaPedidosLive.filter(
      (p) =>
        p.status === 'NOVO' &&
        (Boolean(p.pixConfirmado) || p.formaPagamento === 'DINHEIRO')
    );

    if (!lojaOrdersBootstrappedRef.current) {
      lojaOrdersBootstrappedRef.current = true;
      novos.forEach((p) => seenLojaNewOrderIdsRef.current.add(p.id));
      return;
    }

    if (novos.length === 0) {
      stopLojaOrderBellAlert();
      return;
    }

    const brandNew = novos.filter(
      (p) => !seenLojaNewOrderIdsRef.current.has(p.id)
    );
    if (brandNew.length > 0) {
      brandNew.forEach((p) => seenLojaNewOrderIdsRef.current.add(p.id));
      const newest = brandNew[0];
      const subtitle = `Pedido #${newest.id} de ${newest.clienteNome || 'Cliente'} (${formatBRL(newest.valorTotal)}) aguardando aceite.`;
      if (isLojaBellEnabled()) {
        void startLojaNewOrderBellAlert({
          subtitle,
          pedidoId: newest.id,
        });
      }
      notify('ok', `Novo pedido #${newest.id} chegou!`);
    }
  }, [
    isAuthenticated,
    isEmailConfirmed,
    enteredPortal,
    customSession?.portal,
    activeLojaForPresence?.id,
    data?.pedidos,
    notify,
  ]);

  // Fecha a loja automaticamente SOMENTE se sair do portal LOJA ou deixar de estar logado
  useEffect(() => {
    if (!isAuthenticated && activeLojaIdRef.current && activeLojaOpenRef.current) {
      const closingId = activeLojaIdRef.current;
      activeLojaOpenRef.current = false;
      stopLojaOrderBellAlert();
      closeLojaImmediatelyKeepalive({
        lojaId: closingId,
        docId: activeLojaDocIdRef.current,
        idToken: activeLojaIdTokenRef.current,
      });
    }
  }, [isAuthenticated]);

  useEffect(() => {
    return () => {
      if (enteredPortal === 'LOJA' && activeLojaIdRef.current && activeLojaOpenRef.current) {
        activeLojaOpenRef.current = false;
        stopLojaOrderBellAlert();
        closeLojaImmediatelyKeepalive({
          lojaId: activeLojaIdRef.current,
          docId: activeLojaDocIdRef.current,
          idToken: activeLojaIdTokenRef.current,
        });
      }
    };
  }, [enteredPortal]);

  // Mantém a sessão salva no dispositivo ao atualizar/recarregar; limpeza total ocorre somente ao clicar em "Sair".

  const handlePortalLoginSubmit = async (
    e: React.FormEvent,
    portal: AppMode
  ) => {
    e.preventDefault();
    clearAuthError();
    setPortalFormError(null);
    setGateError(null);
    setGateInfo(null);
    let normalizedIdentifier = loginIdentifier.trim().toLowerCase();
    const isLojaColaboradorAttempt =
      portal === 'LOJA' && !normalizedIdentifier.includes('@');
    if (portal === 'ENTREGADOR' && !normalizedIdentifier.includes('@')) {
      const resolvedPhoneEmail = resolveDriverEmailByPhone(loginIdentifier);
      if (!resolvedPhoneEmail) {
        setPortalFormError(
          'Para o primeiro acesso neste aparelho, informe seu e-mail cadastrado. Depois você poderá entrar usando seu telefone e senha.'
        );
        return;
      }
      normalizedIdentifier = resolvedPhoneEmail;
    }
    if (isLojaColaboradorAttempt) {
      const colabUserCheck = validateLojaColaboradorUsername(loginIdentifier);
      if (!colabUserCheck.valid) {
        setPortalFormError(
          colabUserCheck.error || 'Nome de usuário inválido.'
        );
        return;
      }
      normalizedIdentifier = colabUserCheck.username;
    } else if (!isValidEmail(normalizedIdentifier)) {
      setPortalFormError(
        portal === 'ENTREGADOR'
          ? 'Informe seu telefone cadastrado ou um endereço de e-mail válido.'
          : 'Informe um endereço de e-mail válido.'
      );
      return;
    }
    if (!loginPassword) {
      setPortalFormError('Informe sua senha.');
      return;
    }
    if (!loginNotRobot) {
      setPortalFormError('Marque a caixinha "Não sou um robô" para entrar.');
      return;
    }

    const lockoutMinutes = getAccountLockoutMinutes(portal);
    const currentLockout = !isLojaColaboradorAttempt
      ? getAccountLockoutStatus(portal, normalizedIdentifier)
      : null;
    if (currentLockout && currentLockout.locked && currentLockout.remainingMs > 0) {
      setPortalFormError(
        portal === 'ADM'
          ? `Acesso bloqueado por ${lockoutMinutes} minutos devido a 3 tentativas de senha incorreta. Tente novamente em ${formatLockoutCountdown(currentLockout.remainingMs)}.`
          : `Conta inativa por ${lockoutMinutes} minutos devido a 3 erros seguidos de senha. Tente novamente em ${formatLockoutCountdown(currentLockout.remainingMs)}.`
      );
      setForcedResetTick((t) => t + 1);
      return;
    }

    setPortalSubmitting(true);
    pendingPortalRef.current = portal;

    const session: CustomPortalSessionInfo | null = await portalLogin({
      portal,
      identifier: normalizedIdentifier,
      password: loginPassword,
    });

    if (!session) {
      pendingPortalRef.current = null;
      setPortalSubmitting(false);
      setForcedResetTick((t) => t + 1);
      return;
    }

    setLoginPassword('');
    setLoginNotRobot(false);
    setForcedResetTick((t) => t + 1);

    if (portal === 'ENTREGADOR') {
      if (session.targetId) {
        setVerifiedEntregadorId(session.targetId);
      }
      const matchedDriver = latestDataRef.current?.entregadores.find(
        (ent) =>
          (session.targetId && ent.id === session.targetId) ||
          ent.email.trim().toLowerCase() === normalizedIdentifier
      );
      if (matchedDriver?.telefone) {
        rememberDriverPhoneEmail(matchedDriver.telefone, matchedDriver.email || normalizedIdentifier);
      }
      // Sempre exigir verificação por e-mail E reconhecimento facial a cada login
      setEntregadorEmailSessionOk(false);
      setEntregadorFaceSessionOk(false);
    }
    pendingPortalRef.current = null;
    setBootstrapError(null);
    setUsingFallbackData(false);
    enterPortalWithSplash(portal);
    setPortalSubmitting(false);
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
    if (!firstAdmNotRobot) {
      setPortalFormError(
        'Marque a caixinha "Não sou um robô" para criar a conta ADM.'
      );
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
    if (!signupNotRobot) {
      setPortalFormError(
        'Marque a caixinha "Não sou um robô" para se cadastrar.'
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
      !isOwnerBypassEmail(normalizedSignupEmail) &&
      (!signupOtpVerifiedToken || signupOtpVerifiedEmail !== normalizedSignupEmail)
    ) {
      setPortalFormError(
        'Confirme seu e-mail digitando o código de 4 dígitos enviado antes de finalizar o cadastro.'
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
        signupForm.tipoVeiculo !== 'MOTO'
      ) {
        setPortalFormError('Selecione o meio de entrega: Bicicleta ou Moto.');
        return;
      }
      if (signupForm.tipoVeiculo === 'MOTO') {
        if (!signupForm.cnhArquivoDataUrl) {
          setPortalFormError('Para entrega de Moto, envie a CNH.');
          return;
        }
        if (!signupForm.crlvArquivoDataUrl) {
          setPortalFormError('Para entrega de Moto, envie o CRLV do veículo.');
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
        setPortalFormError('Tire uma foto do rosto pela câmera frontal para reconhecimento facial.');
        return;
      }
    }

    setPortalSubmitting(true);
    pendingPortalRef.current = portal;

    let preparedDriverFoto: string | undefined = undefined;
    if (portal === 'ENTREGADOR') {
      preparedDriverFoto = await compressSelfieDataUrl(signupForm.fotoRosto, 420, 0.78);
      const faceValidation = await validateDriverSelfieBrowser(preparedDriverFoto);
      if (!faceValidation.faceDetected) {
        pendingPortalRef.current = null;
        setPortalSubmitting(false);
        setPortalFormError(
          faceValidation.reason ||
            'Não foi possível reconhecer seu rosto na foto. Tire uma nova foto em local bem iluminado.'
        );
        return;
      }
    }

    if (!isOwnerBypassEmail(normalizedSignupEmail)) {
      const consumed = await consumeEmailOtpToken({
        email: normalizedSignupEmail,
        purpose: 'SIGNUP',
        verificationToken: signupOtpVerifiedToken,
      });
      if (!consumed.ok) {
        pendingPortalRef.current = null;
        setPortalSubmitting(false);
        setSignupOtpVerifiedToken('');
        setSignupOtpVerifiedEmail('');
        setPortalFormError(
          consumed.error ||
            'A confirmação do e-mail expirou. Peça um novo código de 4 dígitos.'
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
      fotoRosto: portal === 'ENTREGADOR' ? preparedDriverFoto : undefined,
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

    if (portal === 'ENTREGADOR' && result.targetId) {
      rememberDriverPhoneEmail(signupForm.telefone, normalizedSignupEmail);
      selfRegisteredEntregadorRef.current = result.targetId;
      setVerifiedEntregadorId(result.targetId);
      // Foto facial oficial já foi validada e salva no cadastro em entregadores/{id}
      setEntregadorFaceSessionOk(true);
    }

    if (result.session) {
      enterPortalWithSplash(portal);
      pendingPortalRef.current = null;
    } else {
      pendingPortalRef.current = null;
      setEnteredPortal(null);
      if (result.error) {
        setPortalFormError(result.error);
      }
    }
    setPortalSubmitting(false);
  };

  const resetSignupEmailOtpState = () => {
    setSignupOtpDigits(['', '', '', '']);
    setSignupOtpChallengeToken('');
    setSignupOtpVerifiedToken('');
    setSignupOtpVerifiedEmail('');
    setSignupOtpSentToEmail('');
    setSignupOtpError(null);
    setSignupOtpInfo(null);
  };

  const handleSignupSendEmailOtp = async (portal: AppMode) => {
    setSignupOtpError(null);
    setSignupOtpInfo(null);
    setPortalFormError(null);
    clearAuthError();

    const cleanEmail = signupForm.email.trim().toLowerCase();
    const confirmClean = signupForm.confirmEmail.trim().toLowerCase();
    if (!isValidEmail(cleanEmail)) {
      setSignupOtpError('Digite um e-mail válido acima para enviar o código.');
      return;
    }
    if (confirmClean && confirmClean !== cleanEmail) {
      setSignupOtpError('O campo "Confirmar e-mail" precisa ser igual ao e-mail.');
      return;
    }

    setSignupOtpSending(true);
    try {
      const portalLabel =
        portal === 'LOJA'
          ? 'App Loja'
          : portal === 'ENTREGADOR'
          ? 'App Entregador'
          : 'App Cliente';
      const result = await requestEmailOtpCode({
        email: cleanEmail,
        purpose: 'SIGNUP',
        portalLabel,
      });
      if (!result.ok) {
        console.error('[BTMFood Signup OTP] Erro ao enviar código:', result.error);
        if (typeof result.retryAfterSeconds === 'number' && result.retryAfterSeconds > 0) {
          setSignupOtpCooldown(result.retryAfterSeconds);
        }
        setSignupOtpError(
          result.error || 'Não foi possível enviar agora, tente novamente'
        );
        return;
      }

      setSignupForm((f) => ({
        ...f,
        email: cleanEmail,
        confirmEmail: f.confirmEmail.trim() ? f.confirmEmail.trim().toLowerCase() : cleanEmail,
      }));
      setSignupOtpChallengeToken(result.challengeToken || '');
      setSignupOtpSentToEmail(cleanEmail);
      setSignupOtpVerifiedToken('');
      setSignupOtpVerifiedEmail('');
      setSignupOtpDigits(['', '', '', '']);
      setSignupOtpCooldown(result.resendCooldownSeconds || 60);
      setSignupOtpInfo(
        `Código de 4 dígitos enviado para ${cleanEmail}. Confira também a pasta de Spam.`
      );
      window.setTimeout(() => {
        signupOtpInputRefs.current[0]?.focus();
      }, 60);
    } finally {
      setSignupOtpSending(false);
    }
  };

  const handleSignupOtpDigitChange = (index: number, rawValue: string) => {
    const onlyDigits = rawValue.replace(/\D/g, '');
    if (signupOtpError) setSignupOtpError(null);
    if (portalFormError) setPortalFormError(null);

    if (!onlyDigits) {
      setSignupOtpDigits((prev) => {
        const next: [string, string, string, string] = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    if (onlyDigits.length > 1) {
      const chars = onlyDigits.slice(0, 4).split('');
      setSignupOtpDigits((prev) => {
        const next: [string, string, string, string] = [...prev];
        for (let i = 0; i < chars.length && index + i < 4; i++) {
          next[index + i] = chars[i];
        }
        return next;
      });
      const focusIdx = Math.min(3, index + chars.length);
      signupOtpInputRefs.current[focusIdx]?.focus();
      return;
    }

    setSignupOtpDigits((prev) => {
      const next: [string, string, string, string] = [...prev];
      next[index] = onlyDigits[0];
      return next;
    });
    if (index < 3) {
      signupOtpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleSignupOtpDigitKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace') {
      if (signupOtpDigits[index]) {
        setSignupOtpDigits((prev) => {
          const next: [string, string, string, string] = [...prev];
          next[index] = '';
          return next;
        });
      } else if (index > 0) {
        setSignupOtpDigits((prev) => {
          const next: [string, string, string, string] = [...prev];
          next[index - 1] = '';
          return next;
        });
        signupOtpInputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      signupOtpInputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 3) {
      signupOtpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleSignupOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    if (!pasted) return;
    e.preventDefault();
    if (signupOtpError) setSignupOtpError(null);
    const next: [string, string, string, string] = [
      pasted[0] || '',
      pasted[1] || '',
      pasted[2] || '',
      pasted[3] || '',
    ];
    setSignupOtpDigits(next);
    const focusIdx = Math.min(3, Math.max(0, pasted.length - 1));
    signupOtpInputRefs.current[focusIdx]?.focus();
  };

  const handleSignupVerifyEmailOtp = async () => {
    setSignupOtpError(null);
    setPortalFormError(null);
    clearAuthError();

    const cleanEmail = signupForm.email.trim().toLowerCase();
    const code = signupOtpDigits.join('').replace(/\D/g, '');
    if (!isValidEmail(cleanEmail)) {
      setSignupOtpError('Digite um e-mail válido.');
      return;
    }
    if (code.length !== 4) {
      setSignupOtpError('Digite os 4 dígitos do código enviado para o seu e-mail.');
      return;
    }

    setSignupOtpVerifying(true);
    try {
      const result = await verifyEmailOtpCode({
        email: cleanEmail,
        purpose: 'SIGNUP',
        code,
        challengeToken: signupOtpChallengeToken || undefined,
      });
      if (!result.ok || !result.verificationToken) {
        setSignupOtpError(
          result.error || 'Código inválido ou expirado. Tente novamente.'
        );
        if (result.expired || result.locked) {
          setSignupOtpDigits(['', '', '', '']);
        }
        return;
      }

      setSignupOtpVerifiedToken(result.verificationToken);
      setSignupOtpVerifiedEmail(cleanEmail);
      setSignupOtpInfo(`E-mail ${cleanEmail} confirmado com sucesso!`);
      setSignupOtpError(null);
    } finally {
      setSignupOtpVerifying(false);
    }
  };

  const resetPasswordOtpFlow = () => {
    setResetOtpDigits(['', '', '', '']);
    setResetOtpChallengeToken('');
    setResetOtpVerifiedToken('');
    setResetOtpVerifiedEmail('');
    setResetOtpSentToEmail('');
    setResetOtpInfo(null);
    setResetNewPassword('');
    setResetConfirmPassword('');
    setResetSentMsg(null);
    setResetStep('request');
    setResetCode('');
    setPortalFormError(null);
    clearAuthError();
  };

  const openClienteForgotPassword = (
    _prefillCpf = '',
    prefillEmail = ''
  ) => {
    const clean = prefillEmail.includes('@')
      ? prefillEmail.trim().toLowerCase()
      : '';
    setClienteResetEmail(clean);
    setResetEmail(clean);
    setClienteResetBusy(false);
    setLoginSuccessMsg(null);
    resetPasswordOtpFlow();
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

  const handlePasswordResetSendCode = async (
    portal: AppMode,
    e?: React.FormEvent
  ) => {
    if (e) e.preventDefault();
    clearAuthError();
    setPortalFormError(null);
    setResetSentMsg(null);
    setResetOtpInfo(null);

    if (portal === 'ADM') {
      setPortalFormError(
        'No App ADM a troca de senha é feita somente logado. Funcionário ou Sócio deve solicitar uma senha provisória ao ADM.'
      );
      return;
    }

    const rawEmail = portal === 'CLIENTE' ? clienteResetEmail || resetEmail : resetEmail;
    const cleanEmail = rawEmail.trim().toLowerCase();
    if (!isValidEmail(cleanEmail)) {
      setPortalFormError('Informe o e-mail cadastrado na sua conta.');
      return;
    }

    setResetOtpSending(true);
    try {
      const portalLabel =
        portal === 'LOJA'
          ? 'App Loja'
          : portal === 'ENTREGADOR'
          ? 'App Entregador'
          : 'App Cliente';
      const result = await requestEmailOtpCode({
        email: cleanEmail,
        purpose: 'PASSWORD_RESET',
        portalLabel,
      });
      if (!result.ok) {
        console.error('[BTMFood Password Reset OTP] Erro ao enviar código:', result.error);
        if (typeof result.retryAfterSeconds === 'number' && result.retryAfterSeconds > 0) {
          setResetOtpCooldown(result.retryAfterSeconds);
        }
        setPortalFormError(
          result.error || 'Não foi possível enviar agora, tente novamente'
        );
        return;
      }

      setResetEmail(cleanEmail);
      setClienteResetEmail(cleanEmail);
      setResetOtpChallengeToken(result.challengeToken || '');
      setResetOtpSentToEmail(cleanEmail);
      setResetOtpVerifiedToken('');
      setResetOtpVerifiedEmail('');
      setResetOtpDigits(['', '', '', '']);
      setResetOtpCooldown(result.resendCooldownSeconds || 60);
      setResetStep('confirm');
      setResetOtpInfo(
        `Código de 4 dígitos enviado para ${cleanEmail}. Digite abaixo (confira também o Spam).`
      );
      window.setTimeout(() => {
        resetOtpInputRefs.current[0]?.focus();
      }, 60);
    } finally {
      setResetOtpSending(false);
    }
  };

  const handleResetOtpDigitChange = (index: number, rawValue: string) => {
    const onlyDigits = rawValue.replace(/\D/g, '');
    if (portalFormError) setPortalFormError(null);
    if (authError) clearAuthError();

    if (!onlyDigits) {
      setResetOtpDigits((prev) => {
        const next: [string, string, string, string] = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    if (onlyDigits.length > 1) {
      const chars = onlyDigits.slice(0, 4).split('');
      setResetOtpDigits((prev) => {
        const next: [string, string, string, string] = [...prev];
        for (let i = 0; i < chars.length && index + i < 4; i++) {
          next[index + i] = chars[i];
        }
        return next;
      });
      const focusIdx = Math.min(3, index + chars.length);
      resetOtpInputRefs.current[focusIdx]?.focus();
      return;
    }

    setResetOtpDigits((prev) => {
      const next: [string, string, string, string] = [...prev];
      next[index] = onlyDigits[0];
      return next;
    });
    if (index < 3) {
      resetOtpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleResetOtpDigitKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace') {
      if (resetOtpDigits[index]) {
        setResetOtpDigits((prev) => {
          const next: [string, string, string, string] = [...prev];
          next[index] = '';
          return next;
        });
      } else if (index > 0) {
        setResetOtpDigits((prev) => {
          const next: [string, string, string, string] = [...prev];
          next[index - 1] = '';
          return next;
        });
        resetOtpInputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      resetOtpInputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 3) {
      resetOtpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleResetOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    if (!pasted) return;
    e.preventDefault();
    if (portalFormError) setPortalFormError(null);
    if (authError) clearAuthError();
    const next: [string, string, string, string] = [
      pasted[0] || '',
      pasted[1] || '',
      pasted[2] || '',
      pasted[3] || '',
    ];
    setResetOtpDigits(next);
    const focusIdx = Math.min(3, Math.max(0, pasted.length - 1));
    resetOtpInputRefs.current[focusIdx]?.focus();
  };

  const handlePasswordResetVerifyCode = async (
    portal: AppMode,
    e?: React.FormEvent
  ) => {
    if (e) e.preventDefault();
    clearAuthError();
    setPortalFormError(null);

    const rawEmail = portal === 'CLIENTE' ? clienteResetEmail || resetEmail : resetEmail;
    const cleanEmail = rawEmail.trim().toLowerCase();
    const code = resetOtpDigits.join('').replace(/\D/g, '');

    if (!isValidEmail(cleanEmail)) {
      setPortalFormError('Informe um e-mail válido.');
      return;
    }
    if (code.length !== 4) {
      setPortalFormError('Digite os 4 dígitos do código enviado para o seu e-mail.');
      return;
    }

    setResetOtpVerifying(true);
    try {
      const result = await verifyEmailOtpCode({
        email: cleanEmail,
        purpose: 'PASSWORD_RESET',
        code,
        challengeToken: resetOtpChallengeToken || undefined,
      });
      if (!result.ok || !result.verificationToken) {
        setPortalFormError(
          result.error || 'Código inválido ou expirado. Tente novamente.'
        );
        if (result.expired || result.locked) {
          setResetOtpDigits(['', '', '', '']);
        }
        return;
      }

      setResetOtpVerifiedToken(result.verificationToken);
      setResetOtpVerifiedEmail(cleanEmail);
      setResetCode(code);
      setResetOtpInfo(`Código confirmado para ${cleanEmail}! Agora defina sua nova senha.`);
    } finally {
      setResetOtpVerifying(false);
    }
  };

  const handlePasswordResetSaveNewPassword = async (
    portal: AppMode,
    e: React.FormEvent
  ) => {
    e.preventDefault();
    clearAuthError();
    setPortalFormError(null);

    const cleanEmail = (
      resetOtpVerifiedEmail ||
      (portal === 'CLIENTE' ? clienteResetEmail || resetEmail : resetEmail)
    )
      .trim()
      .toLowerCase();

    if (!resetOtpVerifiedToken || !isValidEmail(cleanEmail)) {
      setPortalFormError('Confirme o código de 4 dígitos primeiro.');
      return;
    }

    if (!resetNewPassword || resetNewPassword !== resetConfirmPassword) {
      setPortalFormError('A nova senha e a confirmação precisam ser iguais.');
      return;
    }

    const strengthError = validateStrongPassword(resetNewPassword);
    if (strengthError) {
      setPortalFormError(strengthError);
      return;
    }

    setResetOtpSaving(true);
    try {
      const result = await resetPasswordWithEmailOtp({
        email: cleanEmail,
        portal,
        resetToken: resetOtpVerifiedToken,
        newPassword: resetNewPassword,
        confirmPassword: resetConfirmPassword,
      });
      if (!result.ok) {
        setPortalFormError(
          result.error || 'Não foi possível salvar a nova senha. Peça um novo código.'
        );
        return;
      }

      setForcedResetTick((t) => t + 1);
      setResetSentMsg(
        result.message ||
          (result.directUpdated
            ? 'Senha alterada com sucesso! Você já pode entrar com a nova senha.'
            : PASSWORD_RESET_LINK_SENT_MSG)
      );
      setResetOtpVerifiedToken('');
      setResetNewPassword('');
      setResetConfirmPassword('');
    } finally {
      setResetOtpSaving(false);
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

  const handleResendGateCode = async () => {
    const targetEmail = activeUserEmail || unverifiedEmailBlock?.email || '';
    if (!targetEmail || gateResendCooldown > 0) return;
    setGateError(null);
    setGateInfo(null);
    setGateBusy(true);
    try {
      const res = await resendFirebaseVerification();
      if (res.alreadyVerified) {
        setGateBusy(false);
        await handleCheckLinkNow();
        return;
      }
      if (!res.ok) {
        setGateError(
          res.error ||
            'Falha ao enviar o link de verificação pelo Firebase Authentication (verifique o console).'
        );
        return;
      }
      setGateResendCooldown(60);
      setGateInfo(
        `Novo link de verificação enviado pelo Firebase para ${targetEmail}. Abra sua caixa de entrada ou spam e clique no link para confirmar.`
      );
    } catch (err: unknown) {
      setGateError(
        err instanceof Error
          ? err.message
          : 'Erro ao reenviar link de verificação pelo Firebase.'
      );
    } finally {
      setGateBusy(false);
    }
  };

  const handleCheckLinkNow = async () => {
    setGateError(null);
    setGateInfo(null);
    setGateBusy(true);
    try {
      if (isAuthenticated) {
        const verified = await reloadFirebaseUser();
        if (!verified) {
          setGateError(
            'Seu e-mail ainda não foi confirmado no Firebase. Verifique seu e-mail (Caixa de entrada ou Spam) e clique no link para confirmar.'
          );
        } else {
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
          notify('ok', 'E-mail confirmado com sucesso pelo Firebase!');
        }
        return;
      }

      const recheck = await recheckPendingUnverifiedEmail();
      if (recheck.ok && recheck.session) {
        if (recheck.session.portal === 'ENTREGADOR') {
          if (
            selfRegisteredEntregadorRef.current &&
            (!recheck.session.targetId ||
              selfRegisteredEntregadorRef.current === recheck.session.targetId)
          ) {
            setVerifiedEntregadorId(selfRegisteredEntregadorRef.current);
            setEntregadorFaceSessionOk(true);
            selfRegisteredEntregadorRef.current = null;
          } else {
            if (recheck.session.targetId) {
              setVerifiedEntregadorId(recheck.session.targetId);
            }
            setEntregadorFaceSessionOk(false);
          }
        }
        pendingPortalRef.current = null;
        setBootstrapError(null);
        setUsingFallbackData(false);
        enterPortalWithSplash(recheck.session.portal);
        notify('ok', 'E-mail confirmado com sucesso pelo Firebase!');
        return;
      }

      if (recheck.needsLogin) {
        const emailToPrefill = unverifiedEmailBlock?.email || '';
        const portalToOpen = unverifiedEmailBlock?.portal || selectedPortal;
        clearUnverifiedEmailBlock();
        setGateError(null);
        setGateInfo(null);
        if (emailToPrefill) {
          setLoginIdentifier(emailToPrefill);
        }
        if (portalToOpen && portalToOpen !== 'CLIENTE') {
          setSelectedPortal(portalToOpen);
        } else if (portalToOpen === 'CLIENTE') {
          setSelectedPortal('CLIENTE');
        }
        setLoginSuccessMsg(
          'Se você já clicou no link do seu e-mail, informe sua senha abaixo para entrar.'
        );
        setPortalAuthView('login');
        return;
      }

      setGateError(
        recheck.error ||
          'Seu e-mail ainda não foi confirmado no Firebase. Verifique seu e-mail (Caixa de entrada ou Spam) e clique no link para confirmar.'
      );
    } catch (err: unknown) {
      setGateError(
        err instanceof Error
          ? err.message
          : 'Erro ao verificar confirmação no Firebase.'
      );
    } finally {
      setGateBusy(false);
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
        notify('ok', 'E-mail confirmado com sucesso pelo Firebase!');
        return true;
      } catch (err: unknown) {
        notify(
          'err',
          err instanceof Error
            ? err.message
            : 'E-mail ainda não confirmado no Firebase.'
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
        notify('ok', `Link de verificação enviado pelo Firebase para ${payload.email}`);
        return true;
      } catch (err: unknown) {
        notify(
          'err',
          err instanceof Error
            ? err.message
            : 'Erro ao enviar link de verificação pelo Firebase.'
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

  const ENTREGADOR_SIGNOUT_BLOCKED_MSG =
    'Você não pode sair com pedido em rota. Finalize a entrega primeiro.';

  const activeEntregadorIdForSignOutCheck = useMemo(() => {
    if (enteredPortal !== 'ENTREGADOR') return null;
    if (verifiedEntregadorId) return verifiedEntregadorId;
    if (customSession?.portal === 'ENTREGADOR' && customSession.targetId) {
      return customSession.targetId;
    }
    const emailLower = activeUserEmail.trim().toLowerCase();
    if (emailLower && data?.entregadores) {
      const matched = data.entregadores.find(
        (ent) => ent.email.trim().toLowerCase() === emailLower
      );
      if (matched) return matched.id;
    }
    return null;
  }, [
    enteredPortal,
    verifiedEntregadorId,
    customSession,
    activeUserEmail,
    data?.entregadores,
  ]);

  const entregadorHasActiveOrderInRoute = useMemo(() => {
    if (
      enteredPortal !== 'ENTREGADOR' ||
      !activeEntregadorIdForSignOutCheck ||
      !data?.pedidos
    ) {
      return false;
    }
    return (
      getDriverActiveBatchOrders(
        activeEntregadorIdForSignOutCheck,
        data.pedidos
      ).length > 0
    );
  }, [enteredPortal, activeEntregadorIdForSignOutCheck, data?.pedidos]);

  const handleSignOutAll = async (
    options?: { bypassActiveOrderCheck?: boolean } | unknown
  ) => {
    const bypassActiveOrderCheck = Boolean(
      options &&
        typeof options === 'object' &&
        'bypassActiveOrderCheck' in options &&
        (options as { bypassActiveOrderCheck?: boolean }).bypassActiveOrderCheck
    );
    const activeDriverId =
      gpsWatchRef.current?.entregadorId ??
      (enteredPortal === 'ENTREGADOR'
        ? activeEntregadorIdForSignOutCheck ?? verifiedEntregadorId
        : null);

    // Regra obrigatória do App Entregador: bloquear saída enquanto houver pedido em rota / em entrega
    if (
      enteredPortal === 'ENTREGADOR' &&
      !bypassActiveOrderCheck &&
      activeDriverId
    ) {
      const currentPedidos = latestDataRef.current?.pedidos ?? data?.pedidos ?? [];
      const activeOrders = getDriverActiveBatchOrders(
        activeDriverId,
        currentPedidos
      );
      if (activeOrders.length > 0) {
        notify('err', ENTREGADOR_SIGNOUT_BLOCKED_MSG);
        setDriverSignOutBlockedModalOpen(true);
        return;
      }
    }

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

    if (enteredPortal === 'LOJA' && activeLojaIdRef.current && activeLojaOpenRef.current) {
      const closingLojaId = activeLojaIdRef.current;
      activeLojaOpenRef.current = false;
      stopLojaOrderBellAlert();
      closeLojaImmediatelyKeepalive({
        lojaId: closingLojaId,
        docId: activeLojaDocIdRef.current,
        idToken: activeLojaIdTokenRef.current,
      });
      if (typeof navigator === 'undefined' || navigator.onLine !== false) {
        await closeLojaNowFirestore(closingLojaId);
      }
    }

    const stayOnDedicatedApp =
      dedicatedApp && dedicatedApp !== 'CLIENTE' ? dedicatedApp : null;
    pendingPortalRef.current = null;
    selfRegisteredEntregadorRef.current = null;
    setEntregadorEmailSessionOk(false);
    setEntregadorFaceSessionOk(false);
    setVerifiedEntregadorId(null);
    setDriverSignOutBlockedModalOpen(false);
    writeCachedDriverSession(null, false);
    writeOfflineQueue([]);
    setPendingSyncCount(0);
    setEnteredPortal(null);
    setSelectedPortal(stayOnDedicatedApp);
    setShowLojaLoginScreen(false);
    setShowPortalLauncher(false);
    setPortalAuthView('login');
    setPortalFormError(null);
    setResetSentMsg(null);
    setGateError(null);
    setGateInfo(null);
    setTermsAccepted(false);
    setLoginIdentifier('');
    setLoginPassword('');
    setData(null);
    latestDataRef.current = null;
    setSelectedLojaId(null);
    setLojasLoadError(null);
    setLojasLoadResolved(false);
    clearLastLojaHint();
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem('btm_selected_loja_id_v1');
      } catch {
        // ignora erro de storage
      }
    }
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
      | 'GPS_3D'
      | 'BAIXAR_MAPAS'
      | 'CONFIGURACOES'
      | 'CARTOES'
      | 'TROCAR_SENHA'
      | 'CHAT'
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
  if (isNotFoundPage) {
    return (
      <div className="min-h-screen w-full bg-white text-neutral-900 flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center space-y-3">
          <p className="text-6xl font-black tracking-tight text-neutral-900 font-mono-num">
            404
          </p>
          <h1 className="text-xl font-bold text-neutral-900">
            Página não encontrada
          </h1>
          <p className="text-sm text-neutral-500">
            O endereço que você tentou acessar não existe ou foi removido.
          </p>
        </div>
      </div>
    );
  }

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

  // Tela de abertura (3 segundos): logo BTMFood centralizada, fundo #FF6A00, pulso, sem quadrado
  if (showStartupSplash || loading) {
    const startupPortalMeta =
      PORTAL_ENTRIES.find((p) => p.id === (enteredPortal || selectedPortal || dedicatedApp)) ??
      null;
    const startupIconUrl =
      startupPortalMeta && startupPortalMeta.id !== 'CLIENTE'
        ? startupPortalMeta.appIconUrl
        : BTMFOOD_LOGO_URL;
    const startupTitle = startupPortalMeta?.homeTitle ?? 'BTMFood';
    return (
      <div className="fixed inset-0 z-[200] bg-[#FF6A00] text-white flex flex-col items-center justify-center p-6 select-none">
        <div className="relative flex items-center justify-center">
          <div className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center btm-splash-logo">
            <img
              src={startupIconUrl}
              alt={startupTitle}
              className="w-full h-full object-contain"
            />
          </div>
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
      <div className="fixed inset-0 z-[100] bg-[#FF6A00] text-white flex flex-col items-center justify-center px-6 select-none">
        <div className="relative flex items-center justify-center">
          <div className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center btm-splash-logo">
            <img
              src={splashPortalMeta.appIconUrl}
              alt={splashPortalMeta.homeTitle}
              className="w-full h-full object-contain"
            />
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

  if (!isAuthenticated && sessionKickedMessage && activeRoutePortal !== 'LOJA') {
    return (
      <div className="min-h-screen w-full bg-[#FFF6EE] flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white rounded-3xl border-2 border-[#FFD6BA] shadow-xl p-6 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] mx-auto flex items-center justify-center">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-lg font-extrabold text-neutral-900 leading-tight">
              Sessão encerrada neste dispositivo
            </h1>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {sessionKickedMessage}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              clearSessionKickedMessage();
              clearAuthError();
              setPortalAuthView('login');
            }}
            className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold shadow-md shadow-[#FF6A00]/20 transition-colors cursor-pointer"
          >
            Entendi, fazer login novamente
          </button>
        </div>
      </div>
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
                  setPortalAuthView(selectedPortal === 'ADM' ? 'login' : 'esqueci');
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
                {maintenanceConfig.maintenanceMessage.trim() ||
                  DEFAULT_GLOBAL_MAINTENANCE_MESSAGE}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {PORTAL_ENTRIES.filter(
              (portal) => portal.id === 'CLIENTE' || portal.id === 'LOJA'
            ).map((portal) => {
              const publicHref = portal.id === 'LOJA' ? '/loja' : '/cliente';
              return (
                <a
                  key={portal.id}
                  href={publicHref}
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
                      {publicHref}
                    </span>
                    <span className="min-h-[42px] px-5 py-2 rounded-xl bg-[#FF6600] group-hover:bg-[#E55A00] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-sm shadow-[#FF6600]/25 transition-all whitespace-nowrap">
                      Acessar app
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </span>
                  </div>
                </a>
              );
            })}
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

  // Acesso liberado diretamente após autenticação válida sem tela de verificação de e-mail obrigatória.

  // Launcher & Portal Auth Screens
  if (
    !isAuthenticated ||
    !isEmailConfirmed ||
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
      const isLojaPortal = activePortalMeta.id === 'LOJA';
      const isEntregadorPortal = activePortalMeta.id === 'ENTREGADOR';
      const isShowcaseLoginPortal =
        isClientePortal || isLojaPortal || isEntregadorPortal;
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
                  {maintenanceConfig.maintenanceMessage.trim() ||
                    DEFAULT_GLOBAL_MAINTENANCE_MESSAGE}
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

      const hideLojaAuthOnPc = isLojaPortal && !showLojaLoginScreen;

      return (
        <>
          {hideLojaAuthOnPc && (
            <Suspense
              fallback={
                <div className="hidden lg:block min-h-screen w-full bg-[#23140B]" />
              }
            >
              <LojaPublicWelcomeScreen
                onEnterLogin={() => setShowLojaLoginScreen(true)}
              />
            </Suspense>
          )}
          <div
            className={
              isShowcaseLoginPortal
                ? `relative min-h-screen w-full max-w-full overflow-x-clip bg-[#1C120C] text-neutral-800 ${
                    hideLojaAuthOnPc ? 'flex lg:hidden' : 'flex'
                  } flex-col items-center justify-center px-4 py-6 sm:px-6 sm:py-10 lg:px-10 apk-keyboard-safe`
                : isUnifiedLoginPortal
                ? 'min-h-screen w-full max-w-full overflow-x-clip bg-white text-neutral-800 flex flex-col items-center justify-center px-5 py-8 sm:py-10 apk-keyboard-safe'
                : 'min-h-screen w-full max-w-full overflow-x-clip bg-gradient-to-br from-[#9A3412] via-[#EA580C] to-[#FF6A00] text-white flex items-center justify-center p-3 sm:p-6 lg:p-8 apk-keyboard-safe'
            }
          >
          {isClientePortal && (
            <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden bg-gradient-to-br from-[#23120B] via-[#2E160B] to-[#1A0D07]">
              <img
                src={clienteLoginFeastImg}
                alt="Mesa farta com açaí cremoso, hambúrguer artesanal, pizza, sushi, coxinhas e espetinhos do BTMFood"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#140A05]/80 via-[#1E0E07]/58 to-[#2D1206]/72" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,106,0,0.14)_0%,rgba(12,6,3,0.45)_75%)]" />
            </div>
          )}

          {isLojaPortal && (
            <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden bg-gradient-to-br from-[#2B1004] via-[#5C2008] to-[#1A0903]">
              <img
                src={lojaLoginBtmfoodBg}
                alt="Balcão moderno de restaurante parceiro BTMFood com iluminação laranja, pedidos prontos e tablet de gestão"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#1A0902]/82 via-[#431605]/56 to-[#7C2D12]/60" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,106,0,0.30)_0%,rgba(20,8,2,0.46)_72%)]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140702]/75 via-transparent to-[#EA580C]/15" />
            </div>
          )}

          {isEntregadorPortal && (
            <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden bg-gradient-to-br from-[#3D1405] via-[#7C2D12] to-[#1F0B04]">
              <img
                src={entregadorMotoboyBg}
                alt="Motoboy entregador parceiro da BTM Food"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center blur-[2px] scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#1C0A03]/82 via-[#4A1A06]/64 to-[#7C2D12]/66" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,106,0,0.24)_0%,rgba(15,6,2,0.5)_76%)]" />
            </div>
          )}

          <div
            className={
              isShowcaseLoginPortal
                ? portalAuthView === 'cadastro'
                  ? 'relative z-10 w-full max-w-xl mx-auto my-2'
                  : 'relative z-10 w-full max-w-md lg:max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 my-2'
                : isUnifiedLoginPortal
                ? `w-full ${
                    portalAuthView === 'cadastro' ? 'max-w-lg' : 'max-w-sm'
                  } mx-auto bg-white text-neutral-800 space-y-5`
                : 'max-w-5xl w-full bg-white text-neutral-800 rounded-3xl shadow-2xl shadow-black/25 border border-white/25 overflow-hidden grid grid-cols-1 lg:grid-cols-12 my-2 sm:my-4'
            }
          >
            {isClientePortal && portalAuthView !== 'cadastro' && (
              <div className="hidden lg:flex lg:col-span-6 flex-col justify-center space-y-6 text-white pr-2">
                <div className="flex items-center gap-3">
                  <img
                    src={activePortalMeta.appIconUrl}
                    alt="BTMFood"
                    className="w-12 h-12 rounded-2xl object-contain p-1.5 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-lg shadow-black/30 ring-1 ring-white/25 shrink-0"
                  />
                  <span className="font-display text-xl font-extrabold tracking-tight text-white">
                    BTMFood
                  </span>
                </div>

                <div className="space-y-3">
                  <h2 className="font-display text-4xl xl:text-[2.85rem] font-extrabold tracking-tight leading-[1.08] text-white [text-wrap:balance] drop-shadow-sm">
                    Mesa cheia de delícias na sua porta
                  </h2>
                  <p className="text-sm xl:text-base text-orange-50/90 leading-relaxed max-w-md font-medium">
                    Açaí cremoso, hambúrguer artesanal, pizza quentinha, sushi fresco e muito mais das melhores lojas da sua cidade.
                  </p>
                </div>

                <div className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-orange-100/90">
                  <span>Açaí</span>
                  <span aria-hidden="true">·</span>
                  <span>Hambúrguer</span>
                  <span aria-hidden="true">·</span>
                  <span>Pizza</span>
                  <span aria-hidden="true">·</span>
                  <span>Sushi</span>
                  <span aria-hidden="true">·</span>
                  <span>Churrasquinho</span>
                  <span aria-hidden="true">·</span>
                  <span>Salgados</span>
                </div>
              </div>
            )}

            {isLojaPortal && portalAuthView !== 'cadastro' && (
              <div className="hidden lg:flex lg:col-span-6 flex-col justify-center space-y-6 text-white pr-2">
                <div className="flex items-center gap-3">
                  <img
                    src={activePortalMeta.appIconUrl}
                    alt="BTMFood App Loja"
                    className="w-12 h-12 rounded-2xl object-contain p-1.5 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-lg shadow-[#FF6A00]/35 ring-1 ring-white/30 shrink-0"
                  />
                  <span className="font-display text-xl font-extrabold tracking-tight text-white">
                    BTMFood Negócios
                  </span>
                </div>

                <div className="space-y-3">
                  <h2 className="font-display text-4xl xl:text-[2.85rem] font-extrabold tracking-tight leading-[1.08] text-white [text-wrap:balance] drop-shadow-sm">
                    Sua loja vendendo mais todos os dias
                  </h2>
                  <p className="text-sm xl:text-base text-orange-50/90 leading-relaxed max-w-md font-medium">
                    Receba pedidos em tempo real, atualize seu cardápio com facilidade e acompanhe entregas e faturamento direto no painel da sua loja.
                  </p>
                </div>

                <div className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-orange-100/95">
                  <span>Pedidos ao vivo</span>
                  <span aria-hidden="true">·</span>
                  <span>Cardápio digital</span>
                  <span aria-hidden="true">·</span>
                  <span>Repasse Pix</span>
                  <span aria-hidden="true">·</span>
                  <span>Gestão completa</span>
                </div>
              </div>
            )}

            {isEntregadorPortal && portalAuthView !== 'cadastro' && (
              <div className="hidden lg:flex lg:col-span-6 flex-col justify-center space-y-6 text-white pr-2">
                <div className="flex items-center gap-3">
                  <img
                    src={activePortalMeta.appIconUrl}
                    alt="BTMFood Entregador"
                    className="w-12 h-12 rounded-2xl object-contain p-1.5 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-lg shadow-black/30 ring-1 ring-white/25 shrink-0"
                  />
                  <span className="font-display text-xl font-extrabold tracking-tight text-white">
                    BTMFood Entregador
                  </span>
                </div>

                <div className="space-y-3">
                  <h2 className="font-display text-4xl xl:text-[2.75rem] font-extrabold tracking-tight leading-[1.08] text-white [text-wrap:balance] drop-shadow-sm">
                    Entregue com liberdade e segurança
                  </h2>
                  <p className="text-sm xl:text-base text-orange-50/90 leading-relaxed max-w-md font-medium">
                    Receba entregas em tempo real, acompanhe suas rotas pelo GPS e controle seus ganhos direto no seu celular.
                  </p>
                </div>

                <div className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-orange-100/90">
                  <span>Rotas GPS</span>
                  <span aria-hidden="true">·</span>
                  <span>Repasse Pix</span>
                  <span aria-hidden="true">·</span>
                  <span>Reconhecimento Facial</span>
                </div>
              </div>
            )}

            {!isUnifiedLoginPortal && (
              <div className="relative lg:col-span-7 bg-gradient-to-br from-[#7C2D12] via-[#C2410C] to-[#EA580C] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 overflow-hidden">
                <img
                  src={admExcelHeroImg}
                  alt="Ambiente executivo da Administração BTMFood com planilhas financeiras"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C0A03]/95 via-[#7C2D12]/80 to-[#EA580C]/65" />

                <div className="relative z-10 flex items-center gap-3">
                  <img
                    src={activePortalMeta.appIconUrl}
                    alt="BTMFood Administração"
                    className="w-11 h-11 rounded-2xl object-contain p-1.5 bg-white/15 backdrop-blur-xs ring-1 ring-white/25 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange-200 leading-none">
                      BTMFood
                    </p>
                    <p className="text-base font-extrabold tracking-tight text-white mt-0.5 leading-tight">
                      Administração
                    </p>
                  </div>
                </div>

                <div className="relative z-10 space-y-4">
                  <div className="space-y-2">
                    <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.05rem] font-extrabold tracking-tight leading-[1.12] text-white [text-wrap:balance]">
                      Gestão financeira e operacional em um só acesso
                    </h2>
                  </div>

                  <div className="rounded-2xl overflow-hidden border border-white/20 bg-[#2A1106]/70 shadow-xl shadow-black/30">
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#9A3412] to-[#431407]">
                      <img
                        src={admSpreadsheetPreviewImg}
                        alt="Painel financeiro com planilhas e resultados administrativos"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 py-3 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-300">
                            Centro de Controle
                          </p>
                          <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                            Planilhas de caixa, taxas, repasses e operação
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/20 grid grid-cols-3 gap-3 text-left">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-orange-200/90">
                      Acesso Único
                    </p>
                    <p className="text-xs font-bold text-white mt-0.5 leading-snug">
                      Identificação por e-mail
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-orange-200/90">
                      Financeiro
                    </p>
                    <p className="text-xs font-bold text-white mt-0.5 leading-snug">
                      Caixa e planilhas
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-orange-200/90">
                      Permissões
                    </p>
                    <p className="text-xs font-bold text-white mt-0.5 leading-snug">
                      Perfis protegidos
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div
              className={
                isShowcaseLoginPortal
                  ? `${
                      portalAuthView === 'cadastro'
                        ? 'w-full'
                        : 'lg:col-span-6 w-full max-w-md mx-auto lg:ml-auto lg:mr-0'
                    } bg-white/95 backdrop-blur-xl text-neutral-900 rounded-[28px] shadow-2xl shadow-black/45 border border-white/80 ${
                      isLojaPortal ? 'ring-1 ring-[#FF6A00]/25' : ''
                    } p-5 sm:p-7 space-y-5`
                  : isUnifiedLoginPortal
                  ? 'space-y-5'
                  : 'lg:col-span-5 p-5 sm:p-8 lg:p-9 bg-white text-neutral-800 flex flex-col justify-center space-y-5'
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
                      ? 'inline-flex items-center gap-1.5 text-xs font-bold text-neutral-600 hover:text-[#FF6A00] transition-colors cursor-pointer'
                      : 'inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6A00] hover:underline cursor-pointer'
                  }
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                  Trocar de aplicativo
                </button>
              ) : (
                <span />
              )}
            </div>

            {isUnifiedLoginPortal ? (
              <div className="flex flex-col items-center justify-center pt-1 pb-1 text-center space-y-2.5">
                <img
                  src={activePortalMeta.appIconUrl}
                  alt={activePortalMeta.homeTitle}
                  className={
                    isShowcaseLoginPortal
                      ? 'w-20 h-20 sm:w-22 sm:h-22 rounded-3xl object-contain p-2 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-lg shadow-[#FF6600]/30 ring-1 ring-inset ring-white/25'
                      : 'w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-contain p-2.5 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-lg shadow-[#FF6600]/25 ring-1 ring-inset ring-white/20'
                  }
                />
                <div className="space-y-1">
                  {isClientePortal ? (
                    <p className="text-xs font-bold text-[#EA580C] tracking-wide">
                      BTMFood · App Cliente
                    </p>
                  ) : isLojaPortal ? (
                    <p className="text-xs font-bold text-[#EA580C] tracking-wide">
                      BTMFood · App Loja
                    </p>
                  ) : isEntregadorPortal ? (
                    <p className="text-xs font-bold text-[#EA580C] tracking-wide">
                      BTMFood · App Entregador
                    </p>
                  ) : (
                    <p className="text-xs font-bold text-[#EA580C] tracking-wide">
                      {activePortalMeta.loginBadge}
                    </p>
                  )}
                  <h1 className="font-display text-2xl sm:text-[1.7rem] font-black tracking-tight text-neutral-900 leading-tight">
                    {portalAuthView === 'cadastro'
                      ? 'Crie uma conta'
                      : portalAuthView === 'esqueci'
                      ? activePortalMeta.id === 'CLIENTE'
                        ? 'Esqueci minha senha'
                        : 'Esqueceu a senha'
                      : 'Fazer login'}
                  </h1>
                  <p className="text-xs sm:text-[13px] text-neutral-600 font-medium leading-relaxed max-w-xs mx-auto">
                    {portalAuthView === 'cadastro'
                      ? activePortalMeta.id === 'LOJA'
                        ? 'Cadastre sua loja, baixe e assine os termos para análise'
                        : activePortalMeta.id === 'ENTREGADOR'
                        ? 'Cadastre-se como entregador parceiro com reconhecimento facial'
                        : 'Preencha seus dados para pedir no BTMFood'
                      : portalAuthView === 'esqueci'
                      ? 'Recupere o acesso digitando o código de 4 dígitos enviado para o seu e-mail'
                      : activePortalMeta.id === 'LOJA'
                      ? 'Acesse o painel da sua loja ou acompanhe a análise de assinatura'
                      : activePortalMeta.id === 'ENTREGADOR'
                      ? 'Entre com seu telefone ou e-mail e confirme seu rosto para iniciar entregas'
                      : 'Entre com seu e-mail e senha para pedir no BTMFood'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-1.5">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#EA580C]">
                  Acesso Restrito
                </p>
                <h1 className="font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-tight text-neutral-900 leading-tight">
                  {portalAuthView === 'esqueci'
                    ? 'Recuperar acesso'
                    : portalAuthView === 'first_adm'
                    ? 'Criar Primeiro ADM'
                    : activePortalMeta.loginTitle}
                </h1>
                {(portalAuthView === 'esqueci' ||
                  portalAuthView === 'first_adm') && (
                  <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed">
                    {portalAuthView === 'esqueci'
                      ? 'Informe seu e-mail cadastrado, digite o código de 4 dígitos e defina sua nova senha.'
                      : 'Configure a conta principal da Administração no Firebase.'}
                  </p>
                )}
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
                    if (
                      customSession?.portal !== activePortalMeta.id ||
                      !isEmailConfirmed
                    ) {
                      setPortalFormError(
                        'Confirme seu e-mail pelo link do Firebase e faça login novamente.'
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
                {/* LOGIN DO CLIENTE (E-MAIL E SENHA) */}
                {portalAuthView === 'login' && activePortalMeta.id === 'CLIENTE' && (
                  <div className="space-y-4">
                    <form
                      onSubmit={(e) => handlePortalLoginSubmit(e, 'CLIENTE')}
                      className="space-y-4"
                    >
                        <div>
                          <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                            E-mail *
                          </label>
                          <input
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="seu@email.com"
                            value={loginIdentifier}
                            onChange={(e) => {
                              setLoginIdentifier(e.target.value);
                              if (portalFormError) setPortalFormError(null);
                              if (loginSuccessMsg) setLoginSuccessMsg(null);
                              if (authError) clearAuthError();
                            }}
                            className="w-full h-12 px-4 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition-all"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                            Senha *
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
                            className="w-full h-12 pl-4 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition-all"
                          />
                          <div className="mt-2 flex justify-end">
                            <button
                              type="button"
                              onClick={() =>
                                openClienteForgotPassword(
                                  '',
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
                          const lockoutMinutes =
                            getAccountLockoutMinutes('CLIENTE');
                          const lockoutStatus = isValidEmail(
                            normalizedEmailInput
                          )
                            ? getAccountLockoutStatus(
                                'CLIENTE',
                                normalizedEmailInput
                              )
                            : null;
                          const isAccountLocked = Boolean(
                            lockoutStatus?.locked &&
                              lockoutStatus.remainingMs > 0
                          );
                          const countdownLabel = isAccountLocked
                            ? formatLockoutCountdown(lockoutStatus!.remainingMs)
                            : '';

                          return (
                            <>
                              <CheckboxCaptcha
                                checked={loginNotRobot}
                                onChange={(checked) => {
                                  setLoginNotRobot(checked);
                                  if (portalFormError) setPortalFormError(null);
                                }}
                                disabled={portalSubmitting || isAccountLocked}
                              />

                              {isAccountLocked && (
                                <div className="p-3.5 rounded-2xl bg-red-50 border-2 border-red-300 text-xs text-red-800 space-y-2 text-center">
                                  <div className="flex items-center justify-center gap-1.5 font-extrabold text-red-700">
                                    <ShieldAlert className="w-4 h-4 shrink-0" />
                                    <span>
                                      Conta inativa por {lockoutMinutes} minutos
                                    </span>
                                  </div>
                                  <p className="font-semibold leading-relaxed">
                                    Você errou a senha 3 vezes seguidas. Aguarde o tempo acabar para tentar entrar novamente.
                                  </p>
                                  <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600 text-white font-black text-sm tabular-nums shadow-xs">
                                    <Clock className="w-4 h-4" />
                                    <span>Tempo restante: {countdownLabel}</span>
                                  </div>
                                  <div>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        openClienteForgotPassword(
                                          '',
                                          normalizedEmailInput
                                        )
                                      }
                                      className="px-3 py-1.5 rounded-xl bg-white border border-red-300 text-red-700 text-xs font-extrabold hover:bg-red-100 transition-colors cursor-pointer"
                                    >
                                      Esqueci minha senha
                                    </button>
                                  </div>
                                </div>
                              )}

                              {!isAccountLocked &&
                                (portalFormError || authError) && (
                                  <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold text-center">
                                    {portalFormError || authError}
                                  </div>
                                )}

                              <button
                                type="submit"
                                disabled={portalSubmitting || isAccountLocked}
                                className="w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FF6A00]/25 disabled:opacity-50 cursor-pointer"
                              >
                                {activePortalMeta.icon}
                                {isAccountLocked
                                  ? `Conta inativa (${countdownLabel})`
                                  : portalSubmitting
                                  ? 'Entrando...'
                                  : 'Fazer login'}
                              </button>
                            </>
                          );
                        })()}

                    </form>

                    <button
                      type="button"
                      disabled={portalSubmitting}
                      onClick={() => {
                        lastCheckedSignupCpfRef.current = '';
                        setSignupCpfDuplicateError(null);
                        setLoginSuccessMsg(null);
                        resetSignupEmailOtpState();
                        setPortalAuthView('cadastro');
                      }}
                      className="w-full h-12 rounded-full bg-[#FFF0E6] hover:bg-[#FFE3D1] border-2 border-[#FFD6BA] text-[#FF6A00] text-sm font-extrabold transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                    >
                      Crie uma conta
                    </button>
                  </div>
                )}

                {/* LOGIN FORM (LOJA, ENTREGADOR, ADM) */}
                {portalAuthView === 'login' && activePortalMeta.id !== 'CLIENTE' && (
                  <form
                    onSubmit={(e) =>
                      handlePortalLoginSubmit(e, activePortalMeta.id)
                    }
                    className="space-y-3.5"
                  >
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1">
                        {activePortalMeta.id === 'ENTREGADOR'
                          ? 'Telefone ou E-mail *'
                          : activePortalMeta.id === 'LOJA'
                          ? 'E-mail ou usuário *'
                          : 'E-mail *'}
                      </label>
                      <input
                        type={
                          activePortalMeta.id === 'ENTREGADOR' ||
                          activePortalMeta.id === 'LOJA'
                            ? 'text'
                            : 'email'
                        }
                        required
                        autoComplete={
                          activePortalMeta.id === 'ENTREGADOR' ||
                          activePortalMeta.id === 'LOJA'
                            ? 'username'
                            : 'email'
                        }
                        placeholder={
                          activePortalMeta.id === 'ENTREGADOR'
                            ? '(00) 00000-0000 ou seu@email.com'
                            : activePortalMeta.id === 'LOJA'
                            ? 'seu@email.com ou nome.usuario'
                            : 'seu@email.com'
                        }
                        value={loginIdentifier}
                        onChange={(e) => {
                          setLoginIdentifier(e.target.value);
                          if (portalFormError) setPortalFormError(null);
                          if (authError) clearAuthError();
                        }}
                        className={
                          isShowcaseLoginPortal
                            ? 'w-full h-12 px-4 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition-all'
                            : 'w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:bg-white focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 transition-all'
                        }
                      />
                    </div>

                    <div>
                      <label
                        className={
                          isShowcaseLoginPortal
                            ? 'block text-xs font-bold text-neutral-700 mb-1.5'
                            : 'block text-xs font-bold text-neutral-700 mb-1'
                        }
                      >
                        Senha *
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
                          isShowcaseLoginPortal
                            ? 'w-full h-12 pl-4 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition-all'
                            : 'w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]'
                        }
                      />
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
                      const lockoutMinutes = getAccountLockoutMinutes(
                        activePortalMeta.id
                      );
                      const lockoutStatus =
                        activePortalMeta.id === 'ADM' ||
                        isValidEmail(normalizedEmailInput)
                          ? getAccountLockoutStatus(
                              activePortalMeta.id,
                              normalizedEmailInput
                            )
                          : null;
                      const isAccountLocked = Boolean(
                        lockoutStatus?.locked && lockoutStatus.remainingMs > 0
                      );
                      const countdownLabel = isAccountLocked
                        ? formatLockoutCountdown(lockoutStatus!.remainingMs)
                        : '';

                      return (
                        <>
                          <CheckboxCaptcha
                            checked={loginNotRobot}
                            onChange={(checked) => {
                              setLoginNotRobot(checked);
                              if (portalFormError) setPortalFormError(null);
                            }}
                            disabled={portalSubmitting || isAccountLocked}
                          />

                          {isAccountLocked && (
                            <div className="p-3.5 rounded-2xl bg-red-50 border-2 border-red-300 text-xs text-red-800 space-y-2 text-center">
                              <div className="flex items-center justify-center gap-1.5 font-extrabold text-red-700">
                                <ShieldAlert className="w-4 h-4 shrink-0" />
                                <span>
                                  {activePortalMeta.id === 'ADM'
                                    ? `Bloqueado por ${lockoutMinutes} minutos`
                                    : `Conta inativa por ${lockoutMinutes} minutos`}
                                </span>
                              </div>
                              <p className="font-semibold leading-relaxed">
                                {activePortalMeta.id === 'ADM'
                                  ? `Você errou a senha 3 vezes seguidas. Por segurança, o acesso foi bloqueado por ${lockoutMinutes} minutos. Aguarde o tempo acabar para tentar novamente.`
                                  : 'Você errou a senha 3 vezes seguidas. Aguarde o tempo acabar para tentar entrar novamente.'}
                              </p>
                              <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600 text-white font-black text-sm tabular-nums shadow-xs">
                                <Clock className="w-4 h-4" />
                                <span>Tempo restante: {countdownLabel}</span>
                              </div>
                              {activePortalMeta.id !== 'ADM' ? (
                                <div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setResetEmail(normalizedEmailInput);
                                      setResetSentMsg(null);
                                      setPortalFormError(null);
                                      clearAuthError();
                                      setPortalAuthView('esqueci');
                                    }}
                                    className="px-3 py-1.5 rounded-xl bg-white border border-red-300 text-red-700 text-xs font-extrabold hover:bg-red-100 transition-colors cursor-pointer"
                                  >
                                    Esqueci minha senha
                                  </button>
                                </div>
                              ) : (
                                <p className="text-[11px] font-bold text-red-700">
                                  Funcionário ou Sócio: solicite uma senha provisória ao ADM.
                                </p>
                              )}
                            </div>
                          )}

                          {!isAccountLocked && (portalFormError || authError) && (
                            <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold text-center">
                              {portalFormError || authError}
                            </div>
                          )}

                          <button
                            type="submit"
                            disabled={portalSubmitting || isAccountLocked}
                            className={
                              isUnifiedLoginPortal
                                ? 'w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FF6A00]/25 disabled:opacity-50'
                                : 'w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 disabled:opacity-50'
                            }
                          >
                            {activePortalMeta.icon}
                            {isAccountLocked
                              ? `Conta inativa (${countdownLabel})`
                              : portalSubmitting
                              ? 'Entrando...'
                              : isUnifiedLoginPortal
                              ? 'Fazer login'
                              : activePortalMeta.loginButton}
                          </button>
                        </>
                      );
                    })()}

                    {isUnifiedLoginPortal && (
                      <button
                        type="button"
                        disabled={portalSubmitting}
                        onClick={() => {
                          lastCheckedSignupCpfRef.current = '';
                          setSignupCpfDuplicateError(null);
                          setLoginSuccessMsg(null);
                          setPortalAuthView('cadastro');
                          setPortalFormError(null);
                          clearAuthError();
                        }}
                        className="w-full h-12 rounded-full bg-[#FFF0E6] hover:bg-[#FFE3D1] border-2 border-[#FFD6BA] text-[#FF6A00] text-sm font-extrabold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        Crie uma conta
                      </button>
                    )}

                    {activePortalMeta.id === 'ADM' &&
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

                    {activePortalMeta.id === 'ADM' ? (
                      <div className="rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] px-3.5 py-2.5 text-center space-y-1">
                        <p className="text-[11px] font-bold text-neutral-700 leading-relaxed">
                          A troca de senha é feita somente logado no painel ADM.
                        </p>
                        <p className="text-[11px] text-neutral-600 leading-relaxed">
                          Funcionário ou Sócio que esquecer a senha deve solicitar uma{' '}
                          <strong className="text-[#EA580C]">senha provisória</strong> ao ADM.
                        </p>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            const prefill = loginIdentifier.includes('@')
                              ? loginIdentifier.trim().toLowerCase()
                              : '';
                            setResetEmail(prefill);
                            setClienteResetEmail(prefill);
                            resetPasswordOtpFlow();
                            setPortalAuthView('esqueci');
                          }}
                          className="text-xs sm:text-sm font-extrabold text-[#FF6A00] hover:underline inline-flex items-center gap-1"
                        >
                          <KeyRound className="w-3.5 h-3.5" />
                          Esqueceu a senha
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

                      <CheckboxCaptcha
                        checked={firstAdmNotRobot}
                        onChange={(checked) => {
                          setFirstAdmNotRobot(checked);
                          if (portalFormError) setPortalFormError(null);
                        }}
                        disabled={portalSubmitting}
                      />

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

                {/* ESQUECI MINHA SENHA (CLIENTE, LOJA E ENTREGADOR — BLOQUEADO NO ADM) */}
                {portalAuthView === 'esqueci' &&
                  activePortalMeta.id !== 'ADM' &&
                  (() => {
                    const activeResetEmail =
                      activePortalMeta.id === 'CLIENTE'
                        ? clienteResetEmail
                        : resetEmail;
                    const setActiveResetEmail = (nextVal: string) => {
                      setResetEmail(nextVal);
                      setClienteResetEmail(nextVal);
                      if (
                        resetOtpVerifiedEmail &&
                        nextVal.trim().toLowerCase() !== resetOtpVerifiedEmail
                      ) {
                        setResetOtpVerifiedToken('');
                        setResetOtpVerifiedEmail('');
                      }
                      if (portalFormError) setPortalFormError(null);
                      if (authError) clearAuthError();
                    };
                    const isResetCodeVerified = Boolean(
                      resetOtpVerifiedToken &&
                        resetOtpVerifiedEmail &&
                        resetOtpVerifiedEmail === activeResetEmail.trim().toLowerCase()
                    );
                    const resetCodeFilled =
                      resetOtpDigits.join('').replace(/\D/g, '').length === 4;

                    if (resetSentMsg) {
                      return (
                        <div className="space-y-4 text-center py-2">
                          <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                            <CheckCircle2 className="w-8 h-8" />
                          </div>
                          <div className="space-y-1.5">
                            <h3 className="text-lg font-extrabold text-neutral-900">
                              Recuperação confirmada
                            </h3>
                            <p className="text-xs text-neutral-600 leading-relaxed">
                              {resetSentMsg}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const prefill = activeResetEmail.trim().toLowerCase();
                              if (prefill) setLoginIdentifier(prefill);
                              resetPasswordOtpFlow();
                              setPortalAuthView('login');
                            }}
                            className="w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors shadow-md shadow-[#FF6A00]/25 cursor-pointer"
                          >
                            Voltar para o Login
                          </button>
                        </div>
                      );
                    }

                    return (
                      <div className="space-y-4">
                        <div className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-3.5 space-y-1">
                          <p className="text-xs sm:text-sm font-extrabold text-[#FF6A00] flex items-center gap-1.5">
                            <Mail className="w-4 h-4" />
                            Recuperar senha com código por e-mail
                          </p>
                          <p className="text-xs text-neutral-700 leading-relaxed">
                            Informe seu e-mail cadastrado, clique em <strong>Enviar código</strong> e digite os <strong>4 dígitos</strong> abaixo para liberar a nova senha.
                          </p>
                        </div>

                        {/* Passo 1: E-mail + Enviar código */}
                        <form
                          onSubmit={(e) =>
                            void handlePasswordResetSendCode(activePortalMeta.id, e)
                          }
                          className="space-y-2.5"
                        >
                          <div>
                            <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                              E-mail cadastrado *
                            </label>
                            <input
                              type="email"
                              required
                              autoFocus
                              autoComplete="email"
                              placeholder="seu@email.com"
                              value={activeResetEmail}
                              disabled={isResetCodeVerified}
                              onChange={(e) => setActiveResetEmail(e.target.value)}
                              className="w-full h-12 px-4 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition-all disabled:opacity-60"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={
                              resetOtpSending ||
                              resetOtpCooldown > 0 ||
                              isResetCodeVerified
                            }
                            className="w-full h-11 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50 shadow-sm shadow-[#FF6A00]/20 cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <Mail className="w-4 h-4" />
                            {resetOtpSending
                              ? 'Enviando código...'
                              : resetOtpCooldown > 0
                              ? `Reenviar código (${resetOtpCooldown}s)`
                              : resetOtpSentToEmail
                              ? 'Reenviar código'
                              : 'Enviar código'}
                          </button>
                        </form>

                        {resetOtpInfo && (
                          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold text-center">
                            {resetOtpInfo}
                          </div>
                        )}

                        {/* Passo 2: Local para colocar o código de 4 dígitos */}
                        {!isResetCodeVerified ? (
                          <form
                            onSubmit={(e) =>
                              void handlePasswordResetVerifyCode(
                                activePortalMeta.id,
                                e
                              )
                            }
                            className="space-y-3 rounded-2xl border border-[#FFD6BA] bg-[#FFF8F3] p-3.5"
                          >
                            <label className="block text-xs font-extrabold text-neutral-800 text-center">
                              Código de 4 dígitos enviado no e-mail
                            </label>
                            <div className="flex items-center justify-center gap-1.5">
                              {resetOtpDigits.map((digit, idx) => (
                                <input
                                  key={idx}
                                  ref={(el) => {
                                    resetOtpInputRefs.current[idx] = el;
                                  }}
                                  type="text"
                                  inputMode="numeric"
                                  pattern="[0-9]*"
                                  maxLength={1}
                                  autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                                  aria-label={`Dígito ${idx + 1} do código de recuperação`}
                                  value={digit}
                                  disabled={resetOtpVerifying}
                                  onChange={(e) =>
                                    handleResetOtpDigitChange(idx, e.target.value)
                                  }
                                  onKeyDown={(e) =>
                                    handleResetOtpDigitKeyDown(idx, e)
                                  }
                                  onPaste={handleResetOtpPaste}
                                  className="w-9 h-9 rounded-lg border border-[#FFD6BA] bg-white text-center text-sm font-extrabold text-neutral-900 tabular-nums focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition-all disabled:opacity-50"
                                />
                              ))}
                            </div>

                            <button
                              type="submit"
                              disabled={resetOtpVerifying || !resetCodeFilled}
                              className="w-full h-10 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold transition-colors disabled:opacity-50 shadow-sm shadow-[#FF6A00]/20 cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                              {resetOtpVerifying
                                ? 'Confirmando código...'
                                : 'Confirmar código'}
                            </button>
                          </form>
                        ) : (
                          /* Passo 3: Nova senha após confirmar o código de 4 dígitos */
                          <form
                            onSubmit={(e) =>
                              void handlePasswordResetSaveNewPassword(
                                activePortalMeta.id,
                                e
                              )
                            }
                            className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-3.5"
                          >
                            <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-emerald-700">
                              <span className="inline-flex items-center gap-1.5">
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                                Código confirmado!
                              </span>
                              <button
                                type="button"
                                onClick={resetPasswordOtpFlow}
                                className="text-[11px] text-neutral-600 hover:underline cursor-pointer"
                              >
                                Trocar e-mail
                              </button>
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-neutral-700 mb-1">
                                Nova senha (mín. 8 caracteres, letras e números) *
                              </label>
                              <PasswordInput
                                required
                                minLength={8}
                                placeholder="Digite sua nova senha"
                                value={resetNewPassword}
                                onChange={(e) => {
                                  setResetNewPassword(e.target.value);
                                  if (portalFormError) setPortalFormError(null);
                                }}
                                className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-neutral-700 mb-1">
                                Confirmar nova senha *
                              </label>
                              <PasswordInput
                                required
                                minLength={8}
                                placeholder="Repita sua nova senha"
                                value={resetConfirmPassword}
                                onChange={(e) => {
                                  setResetConfirmPassword(e.target.value);
                                  if (portalFormError) setPortalFormError(null);
                                }}
                                className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
                              />
                            </div>

                            <button
                              type="submit"
                              disabled={resetOtpSaving}
                              className="w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50 shadow-md shadow-[#FF6A00]/25 cursor-pointer"
                            >
                              {resetOtpSaving
                                ? 'Salvando nova senha...'
                                : 'Salvar nova senha'}
                            </button>
                          </form>
                        )}

                        {(portalFormError || authError) && (
                          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold space-y-2 text-center">
                            <p>{portalFormError || authError}</p>
                            {(portalFormError || authError || '')
                              .toLowerCase()
                              .includes('não tem conta') && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const pre = activeResetEmail.trim().toLowerCase();
                                    setSignupForm((f) => ({
                                      ...f,
                                      email: pre,
                                      confirmEmail: pre,
                                    }));
                                    resetPasswordOtpFlow();
                                    resetSignupEmailOtpState();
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
                          type="button"
                          onClick={() => {
                            resetPasswordOtpFlow();
                            setPortalAuthView('login');
                          }}
                          className="w-full h-11 rounded-full bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold cursor-pointer"
                        >
                          Voltar para o login
                        </button>
                      </div>
                    );
                  })()}

                {/* CADASTRO FORM */}
                {portalAuthView === 'cadastro' && (
                  <form
                    onSubmit={(e) =>
                      handlePortalSignupSubmit(e, activePortalMeta.id)
                    }
                    className="space-y-3"
                  >
                    {(portalFormError || authError) && (
                      <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-900 font-bold leading-relaxed">
                        {portalFormError || authError}
                      </div>
                    )}

                    <p className="text-xs text-neutral-600">
                      Preencha seus dados reais e aceite os termos para criar sua conta no BTMFood.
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
                          onChange={(e) => {
                            const nextEmail = e.target.value;
                            setSignupForm((f) => ({
                              ...f,
                              email: nextEmail,
                            }));
                            if (
                              (signupOtpVerifiedEmail &&
                                nextEmail.trim().toLowerCase() !== signupOtpVerifiedEmail) ||
                              (signupOtpSentToEmail &&
                                nextEmail.trim().toLowerCase() !== signupOtpSentToEmail)
                            ) {
                              resetSignupEmailOtpState();
                            }
                          }}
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

                      {/* Local de confirmação de e-mail para cadastro com código de 4 dígitos */}
                      {!isOwnerEntregadorTyped && (
                        <div className="sm:col-span-2 rounded-2xl border border-[#FFD6BA] bg-[#FFF8F3] p-3.5 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#FF6A00]">
                              <Mail className="w-4 h-4 shrink-0" />
                              <span>Confirmação de e-mail por código *</span>
                            </div>

                            {signupOtpVerifiedToken &&
                            signupOtpVerifiedEmail ===
                              signupForm.email.trim().toLowerCase() ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                E-mail confirmado
                              </span>
                            ) : (
                              <button
                                type="button"
                                disabled={
                                  signupOtpSending ||
                                  signupOtpCooldown > 0 ||
                                  !isValidEmail(signupForm.email.trim().toLowerCase())
                                }
                                onClick={() =>
                                  void handleSignupSendEmailOtp(activePortalMeta.id)
                                }
                                className="h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors disabled:opacity-50 cursor-pointer"
                              >
                                {signupOtpSending
                                  ? 'Enviando...'
                                  : signupOtpCooldown > 0
                                  ? `Reenviar em ${signupOtpCooldown}s`
                                  : signupOtpSentToEmail
                                  ? 'Reenviar código'
                                  : 'Enviar código'}
                              </button>
                            )}
                          </div>

                          {signupOtpVerifiedToken &&
                          signupOtpVerifiedEmail ===
                            signupForm.email.trim().toLowerCase() ? (
                            <p className="text-xs font-semibold text-emerald-700">
                              E-mail <strong>{signupOtpVerifiedEmail}</strong> confirmado com sucesso! Continue preenchendo os dados para finalizar seu cadastro.
                            </p>
                          ) : (
                            <>
                              <p className="text-[11px] text-neutral-600 leading-relaxed">
                                {signupOtpInfo ||
                                  'Clique em "Enviar código" para receber 4 dígitos no seu e-mail e digite o código abaixo para confirmar.'}
                              </p>

                              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
                                <div className="flex items-center justify-center gap-1.5">
                                  {signupOtpDigits.map((digit, idx) => (
                                    <input
                                      key={idx}
                                      ref={(el) => {
                                        signupOtpInputRefs.current[idx] = el;
                                      }}
                                      type="text"
                                      inputMode="numeric"
                                      pattern="[0-9]*"
                                      maxLength={1}
                                      autoComplete={
                                        idx === 0 ? 'one-time-code' : 'off'
                                      }
                                      aria-label={`Dígito ${idx + 1} da confirmação de e-mail`}
                                      value={digit}
                                      disabled={signupOtpVerifying}
                                      onChange={(e) =>
                                        handleSignupOtpDigitChange(
                                          idx,
                                          e.target.value
                                        )
                                      }
                                      onKeyDown={(e) =>
                                        handleSignupOtpDigitKeyDown(idx, e)
                                      }
                                      onPaste={handleSignupOtpPaste}
                                      className="w-9 h-9 rounded-lg border border-[#FFD6BA] bg-white text-center text-sm font-extrabold text-neutral-900 tabular-nums focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition-all disabled:opacity-50"
                                    />
                                  ))}
                                </div>

                                <button
                                  type="button"
                                  disabled={
                                    signupOtpVerifying ||
                                    signupOtpDigits.join('').replace(/\D/g, '')
                                      .length !== 4
                                  }
                                  onClick={() => void handleSignupVerifyEmailOtp()}
                                  className="w-full sm:w-auto h-9 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors disabled:opacity-45 cursor-pointer shrink-0 flex items-center justify-center gap-1.5"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  {signupOtpVerifying
                                    ? 'Confirmando...'
                                    : 'Confirmar código'}
                                </button>
                              </div>

                              {signupOtpError && (
                                <p className="text-xs font-bold text-red-600 text-center">
                                  {signupOtpError}
                                </p>
                              )}
                            </>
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
                              Telefone / Celular *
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
                              hideGpsButton
                              pinLabel="Sua casa aqui"
                              title="Marque sua casa no mapa (ajuste o alfinete se necessário)"
                              helperText="Se o endereço cair em local diferente, toque no ponto exato no mapa ou arraste o alfinete."
                              realLocationObtained={signupPinConfirmed}
                              locationSource={signupPinSource}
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
                              Telefone / Celular da Loja *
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
                                mantém o controle de peso automático (limite de 7 kg para entregas com entregador do app).
                              </>
                            )}
                            {signupForm.categoria === 'Farmácia' && (
                              <>
                                <strong className="text-[#FF6A00]">Farmácia:</strong>{' '}
                                mantém a regra de segurança com senha de confirmação obrigatória informada na entrega para liberar o pedido ao cliente.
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
                              <div>
                                <span className="text-xs font-extrabold text-[#FF6A00] flex items-center gap-1.5">
                                  <Upload className="w-3.5 h-3.5" />
                                  Logo da loja (imagem JPG, PNG ou WEBP) *
                                </span>
                                <p className="text-[11px] text-neutral-500 mt-0.5">
                                  Não use imagens com número de telefone/WhatsApp ou preços.
                                </p>
                              </div>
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
                              disabled={signupLogoChecking}
                              accept="image/jpeg,image/png,image/webp"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                e.target.value = '';
                                if (!file) return;
                                setPortalFormError(null);
                                setSignupLogoRejection(null);
                                setSignupLogoChecking(true);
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
                                  const msg =
                                    err instanceof Error
                                      ? err.message
                                      : 'Erro ao carregar a logo da loja.';
                                  setSignupForm((f) => ({
                                    ...f,
                                    logoDataUrl: '',
                                    logoNome: '',
                                  }));
                                  setSignupLogoRejection(msg);
                                  setPortalFormError(msg);
                                } finally {
                                  setSignupLogoChecking(false);
                                }
                              }}
                              className="block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold disabled:opacity-60"
                            />
                            {signupLogoChecking && (
                              <p className="text-[11px] font-bold text-[#FF6A00]">
                                Carregando imagem...
                              </p>
                            )}
                            {signupLogoRejection && (
                              <div className="rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-[11px] font-bold text-red-700 leading-relaxed">
                                {signupLogoRejection}
                              </div>
                            )}
                            {signupForm.logoNome && !signupLogoRejection && (
                              <p className="text-[11px] font-bold text-emerald-700">
                                Logomarca verificada e aprovada: {signupForm.logoNome}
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
                              <div className="grid grid-cols-2 gap-2">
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
                                title="Reconhecimento Facial do Cadastro *"
                                subtitle="Tire uma foto do seu rosto pela câmera frontal. Ela será salva para comparar no login."
                                captureLabel="Tirar Foto"
                                retakeLabel="Tirar de novo"
                                autoStart={false}
                                allowGalleryFallback={false}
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

                    <CheckboxCaptcha
                      checked={signupNotRobot}
                      onChange={(checked) => {
                        setSignupNotRobot(checked);
                        if (portalFormError) setPortalFormError(null);
                      }}
                      disabled={portalSubmitting}
                    />

                    {(portalFormError || authError) && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                        {portalFormError || authError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={portalSubmitting}
                      className="w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50 shadow-lg shadow-[#FF6A00]/25"
                    >
                      {portalSubmitting
                        ? 'Criando conta...'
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
        </div>
        </>
      );
    }

    // Tela inicial do Cliente antes do login: carrossel automático 4K em tela cheia com pratos em destaque
    if (!showPortalLauncher) {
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
                    {maintenanceConfig.maintenanceMessage.trim() ||
                      DEFAULT_GLOBAL_MAINTENANCE_MESSAGE}
                  </p>
                </div>
              </div>
            </main>
          ) : (
            <main className="flex-1 w-full">
              <ClientFoodCarousel
                variant="fullscreen-prelogin"
                configuracoes={data?.configuracoes ?? publicCatalogData?.configuracoes}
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

  const isEntregadorFaceGateActive =
    enteredPortal === 'ENTREGADOR' &&
    (!entregadorEmailSessionOk || !entregadorFaceSessionOk);

  return (
    <div
      className={`min-h-screen w-full max-w-full overflow-x-clip text-neutral-800 flex flex-col ${
        isEntregadorFaceGateActive
          ? 'bg-white'
          : isAdmPortal
          ? 'bg-[#FFF8F3]'
          : 'bg-[#FFF6EE]'
      }`}
    >
      {/* Continuous Orange Header ([LOGO] BTMFOOD for ADM) — oculto durante verificação por e-mail e reconhecimento facial do entregador */}
      {!isEntregadorFaceGateActive && (
      <header
        className={
          enteredPortal === 'LOJA'
            ? 'sticky top-0 z-40 w-full bg-[#FF6A00] text-white lg:hidden'
            : 'sticky top-0 z-40 w-full bg-[#FF6A00] text-white'
        }
      >
        {isAdmPortal ? (
          <div className="max-w-[1440px] mx-auto px-2.5 sm:px-5 h-12 sm:h-13 flex items-center justify-between gap-1.5 sm:gap-3">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <img
                src={BTMFOOD_ICON_ADM_URL}
                alt="BTM Área Administrativa"
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain drop-shadow-xs shrink-0"
              />
              <span className="font-display text-sm sm:text-base font-extrabold tracking-tight text-white truncate">
                <span className="sm:hidden">BTM ADM</span>
                <span className="hidden sm:inline">BTM Área Administrativa</span>
              </span>
            </div>

            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              {renderEditAppSwitcher()}
              <button
                type="button"
                aria-label="Voltar para Meu Painel"
                title="Meu Painel"
                onClick={() => setMenuSignal({ type: 'ADM_HOME', tick: Date.now() })}
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl sm:rounded-lg bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors shrink-0"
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
          <div className={`max-w-[1440px] mx-auto flex items-center justify-between ${
            enteredPortal === 'CLIENTE'
              ? 'px-2 sm:px-4 h-9 sm:h-10 gap-1.5 sm:gap-2.5'
              : enteredPortal === 'LOJA'
              ? 'px-3 sm:px-6 h-14 sm:h-16 gap-2 sm:gap-4 lg:relative lg:justify-center'
              : 'px-3 sm:px-6 h-14 sm:h-16 gap-2 sm:gap-4'
          }`}>
            <div className={`flex items-center min-w-0 ${enteredPortal === 'CLIENTE' ? 'gap-1 sm:gap-2' : 'gap-2 sm:gap-3'}`}>
              <span className={`font-display font-extrabold tracking-tight text-white min-w-0 flex items-center ${
                enteredPortal === 'CLIENTE'
                  ? 'text-xs sm:text-sm gap-1 sm:gap-1.5'
                  : 'text-xs sm:text-base gap-2'
              }`}>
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
                  className={
                    enteredPortal === 'CLIENTE'
                      ? 'w-6 h-6 sm:w-7 sm:h-7 object-contain drop-shadow-xs shrink-0'
                      : 'w-9 h-9 sm:w-10 sm:h-10 object-contain drop-shadow-xs shrink-0'
                  }
                />
                <span className="truncate">
                  {enteredPortal === 'CLIENTE'
                    ? (
                      <>
                        <span className="sm:hidden">BTM Food</span>
                        <span className="hidden sm:inline">BTMFood - Bora tá na Mesa!</span>
                      </>
                    )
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

            <div className={`flex items-center shrink-0 ${
              enteredPortal === 'CLIENTE'
                ? 'gap-1'
                : enteredPortal === 'LOJA'
                ? 'gap-1.5 lg:absolute lg:right-6'
                : 'gap-1.5'
            }`}>
              {renderEditAppSwitcher()}
              {enteredPortal === 'LOJA' && (
                <button
                  type="button"
                  aria-label="Voltar para o início da loja"
                  title="Início da Loja"
                  onClick={() => {
                    setMenuSignal({ type: 'LOJA_HOME', tick: Date.now() });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="lg:hidden w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 text-white flex items-center justify-center transition-all shrink-0 cursor-pointer"
                >
                  <Home className="w-5 h-5 text-white" />
                </button>
              )}
              {(enteredPortal === 'LOJA' ||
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
                    className={`${
                      enteredPortal === 'LOJA' ? 'lg:hidden ' : ''
                    }w-10 h-10 rounded-xl flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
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
                  className={`${enteredPortal === 'CLIENTE' ? 'w-7 h-7 sm:w-8 sm:h-8 rounded-lg' : 'w-10 h-10 rounded-xl'} bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer`}
                >
                  <Home className={`${enteredPortal === 'CLIENTE' ? 'w-3.5 h-3.5 sm:w-4 sm:h-4' : 'w-5 h-5'} text-white`} />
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
                  className={`relative cursor-pointer flex flex-col items-center justify-center transition-all shrink-0 ${
                    clientCartSummary.itemCount > 0
                      ? 'btm-bag-blink min-w-[48px] h-8 px-1.5 rounded-lg border border-white'
                      : 'w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white'
                  }`}
                >
                  <span className="relative flex items-center justify-center">
                    <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    {clientCartSummary.itemCount > 0 && (
                      <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-0.5 rounded-full bg-red-600 text-white text-[9px] font-black font-mono-num flex items-center justify-center shadow-sm border border-white">
                        {clientCartSummary.itemCount > 99
                          ? '99+'
                          : clientCartSummary.itemCount}
                      </span>
                    )}
                  </span>
                  {clientCartSummary.itemCount > 0 && (
                    <span className="text-[9px] font-black font-mono-num leading-none mt-0.5 whitespace-nowrap">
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
                compact={enteredPortal === 'CLIENTE'}
                hideMenuOnDesktop={enteredPortal === 'LOJA'}
                hideBellOnDesktop={enteredPortal === 'LOJA'}
                clienteProfile={
                  enteredPortal === 'CLIENTE'
                    ? (() => {
                        const matchedCliente =
                          (customSession?.targetId
                            ? data?.clientes.find(
                                (c) => c.id === customSession.targetId
                              )
                            : undefined) ??
                          data?.clientes.find(
                            (c) =>
                              (c.email || '').trim().toLowerCase() ===
                              activeUserEmail.trim().toLowerCase()
                          );
                        return {
                          nome:
                            matchedCliente?.nome ||
                            activeUserName ||
                            'Cliente BTMFood',
                          email: matchedCliente?.email || activeUserEmail || '',
                          fotoUrl: matchedCliente?.fotoUrl || '',
                        };
                      })()
                    : null
                }
                signOutBlocked={
                  enteredPortal === 'ENTREGADOR' &&
                  entregadorHasActiveOrderInRoute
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
      )}

      {driverSignOutBlockedModalOpen && (
        <div className="fixed inset-0 z-[80] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl border-2 border-red-200 shadow-2xl overflow-hidden">
            <div className="bg-red-600 text-white px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold leading-tight">
                  Saída bloqueada
                </h3>
                <p className="text-[11px] text-white/90">
                  Entrega em andamento
                </p>
              </div>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-sm font-bold text-neutral-800 leading-relaxed">
                {ENTREGADOR_SIGNOUT_BLOCKED_MSG}
              </p>
              <button
                type="button"
                onClick={() => setDriverSignOutBlockedModalOpen(false)}
                className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold cursor-pointer transition-colors"
              >
                Entendi, voltar para entrega
              </button>
            </div>
          </div>
        </div>
      )}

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
          isEntregadorFaceGateActive
            ? 'bg-white flex flex-col'
            : isAdmPortal
            ? 'bg-[#F8FAFC]'
            : 'bg-[#FFF6EE] pb-12 apk-keyboard-safe'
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
                  maintenanceConfig={maintenanceConfig}
                  onMaintenanceConfigChange={setMaintenanceConfig}
                  onRefresh={refreshAll}
                  onNotify={notify}
                />
              </>
            )}

            {enteredPortal === 'LOJA' &&
              customSession?.portal === 'LOJA' &&
              (!customSession.isLojaColaborador &&
              signatureReviewLoading &&
              !signatureReview ? (
                <div className="max-w-md mx-auto px-4 py-16 text-center space-y-3">
                  <RefreshCw className="w-8 h-8 text-[#FF6A00] animate-spin mx-auto" />
                  <p className="text-sm font-extrabold text-neutral-800">
                    Verificando análise de assinatura da sua loja...
                  </p>
                </div>
              ) : !customSession.isLojaColaborador &&
                signatureReview &&
                signatureReview.status !== 'APROVADO' ? (
                <SignatureReviewGate
                  review={signatureReview}
                  busy={signatureReviewLoading}
                  onRefresh={refreshSignatureReview}
                  onResubmit={async (payload) => {
                    const updated = await apiFetch<SignatureReviewRecord>(
                      '/api/signature-review/resubmit',
                      {
                        method: 'POST',
                        body: JSON.stringify({
                          ...payload,
                          portal: 'LOJA',
                          targetId: customSession.targetId,
                        }),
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
                <LojaApp
                  data={data}
                  busy={busy || fetching}
                  userEmail={activeUserEmail}
                  maintenanceConfig={maintenanceConfig}
                  apiFetch={apiFetch}
                  onOpenFeedback={() => setFeedbackModalOpen(true)}
                  onMarkNotificationsRead={async () => {
                    await apiFetch('/api/notificacoes/ler', {
                      method: 'POST',
                      body: JSON.stringify({ portal: 'LOJA' }),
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
                      await apiFetch('/api/notificacoes?portal=LOJA', {
                        method: 'DELETE',
                      });
                      await silentRefresh();
                    } catch {
                      // local dismissal already applied
                    }
                  }}
                  menuSignal={
                    menuSignal &&
                    (menuSignal.type === 'LOJA_HOME' ||
                      menuSignal.type === 'PERFIL' ||
                      menuSignal.type === 'PEDIDOS' ||
                      menuSignal.type === 'ENDERECO')
                      ? { type: menuSignal.type, tick: menuSignal.tick }
                      : null
                  }
                  customSessionTargetId={
                    activeLojaForPresence?.id ??
                    (customSession?.portal === 'LOJA'
                      ? customSession.targetId
                      : null)
                  }
                  ownerLojas={ownerLojas}
                  onSelectLoja={handleSelectOwnerLoja}
                  isLojaColaborador={Boolean(customSession?.isLojaColaborador)}
                  colaboradorId={customSession?.colaboradorId}
                  colaboradorNome={customSession?.colaboradorNome}
                  colaboradorUsername={customSession?.colaboradorUsername}
                  onCreateBranchLoja={async (payload) => {
                    const ownerUid = String(auth.currentUser?.uid || '').trim();
                    const ownerEmail = String(
                      activeUserEmail || customSession?.email || ''
                    )
                      .trim()
                      .toLowerCase();
                    const created = await apiFetch<Loja>('/api/lojas', {
                      method: 'POST',
                      body: JSON.stringify({
                        ...payload,
                        isAdditionalBranch: true,
                        id_dono:
                          activeLojaForPresence?.id_dono ||
                          ownerUid ||
                          ownerEmail,
                        email: ownerEmail,
                        uid: ownerUid,
                        documento: activeLojaForPresence?.documento || '',
                        chavePix:
                          payload.chavePix?.trim() ||
                          activeLojaForPresence?.chavePix ||
                          '',
                      }),
                    });
                    if (created && typeof created.id === 'number') {
                      setData((prev) => {
                        if (!prev) return prev;
                        const exists = prev.lojas.some(
                          (l) => l.id === created.id
                        );
                        const nextData: BootstrapData = {
                          ...prev,
                          lojas: exists
                            ? prev.lojas.map((l) =>
                                l.id === created.id ? created : l
                              )
                            : [...prev.lojas, created],
                        };
                        latestDataRef.current = nextData;
                        return nextData;
                      });
                    }
                    notify(
                      'ok',
                      `Nova loja "${payload.nome}" em ${payload.cidade} cadastrada!`
                    );
                    void silentRefresh();
                    return created;
                  }}
                  onRefresh={refreshAll}
                  onNotify={notify}
                  onUpdatePedidoStatus={async (
                    id,
                    status,
                    entregadorOrigem?: EntregadorOrigem
                  ) => {
                    const currentOrder = latestDataRef.current?.pedidos.find(
                      (p) => Number(p.id) === Number(id)
                    );
                    if (isPedidoLockedByAppDriver(currentOrder)) {
                      notify('err', LOJA_LOCKED_BY_DRIVER_ERROR);
                      throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
                    }
                    try {
                      const updated = await apiFetch<Pedido>(
                        `/api/pedidos/${id}/status`,
                        {
                          method: 'PATCH',
                          body: JSON.stringify({
                            status,
                            entregadorOrigem,
                            origem: 'LOJA',
                          }),
                        }
                      );
                      if (updated && typeof updated === 'object' && 'id' in updated) {
                        setData((prev) => {
                          if (!prev) return prev;
                          const nextData: BootstrapData = {
                            ...prev,
                            pedidos: prev.pedidos.map((p) =>
                              Number(p.id) === Number(id) ? { ...p, ...updated } : p
                            ),
                          };
                          latestDataRef.current = nextData;
                          return nextData;
                        });
                      }
                      if (
                        (status === 'AGUARDANDO_ENTREGADOR' ||
                          status === 'PRONTO') &&
                        entregadorOrigem !== 'PROPRIO'
                      ) {
                        const lojaObj = latestDataRef.current?.lojas.find(
                          (l) => l.id === (updated?.lojaId ?? currentOrder?.lojaId)
                        );
                        void fetch('/api/push/notify-driver-order', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          credentials: 'include',
                          body: JSON.stringify({
                            pedidoId: id,
                            lojaId: updated?.lojaId ?? currentOrder?.lojaId ?? null,
                            lojaNome: lojaObj?.nome ?? null,
                            bairro:
                              updated?.enderecoEntrega ??
                              currentOrder?.enderecoEntrega ??
                              null,
                            entregadorId: updated?.entregadorId ?? null,
                          }),
                        }).catch(() => {});
                      }
                      notify('ok', `Pedido #${id} atualizado!`);
                      void silentRefresh();
                    } catch (err: unknown) {
                      const msg =
                        err instanceof Error
                          ? err.message
                          : 'Erro ao atualizar status do pedido.';
                      notify('err', msg);
                      throw err;
                    }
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
                      const currentOrder = latestDataRef.current?.pedidos.find(
                        (p) => Number(p.id) === Number(id)
                      );
                      const lojaObj = latestDataRef.current?.lojas.find(
                        (l) => l.id === (updated?.lojaId ?? currentOrder?.lojaId)
                      );
                      void fetch('/api/push/notify-driver-order', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        credentials: 'include',
                        body: JSON.stringify({
                          pedidoId: id,
                          lojaId: updated?.lojaId ?? currentOrder?.lojaId ?? null,
                          lojaNome: lojaObj?.nome ?? null,
                          bairro:
                            updated?.enderecoEntrega ??
                            currentOrder?.enderecoEntrega ??
                            null,
                          entregadorId: updated?.entregadorId ?? null,
                        }),
                      }).catch(() => {});
                      setData((prev) => {
                        if (!prev) return prev;
                        const nextData: BootstrapData = {
                          ...prev,
                          pedidos: prev.pedidos.map((p) =>
                            Number(p.id) === Number(id)
                              ? {
                                  ...p,
                                  ...(updated && typeof updated === 'object'
                                    ? updated
                                    : {}),
                                  status: 'AGUARDANDO_ENTREGADOR',
                                }
                              : p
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
                  onExpirarChamadaEntregador={async (id, force = false) => {
                    try {
                      const updated = await apiFetch<Pedido>(
                        `/api/pedidos/${id}/expirar-chamada`,
                        {
                          method: 'POST',
                          body: JSON.stringify({ force }),
                        }
                      );
                      setData((prev) => {
                        if (!prev) return prev;
                        const nextData: BootstrapData = {
                          ...prev,
                          pedidos: prev.pedidos.map((p) =>
                            Number(p.id) === Number(id)
                              ? {
                                  ...p,
                                  ...(updated && typeof updated === 'object'
                                    ? updated
                                    : {}),
                                }
                              : p
                          ),
                        };
                        latestDataRef.current = nextData;
                        return nextData;
                      });
                      if (updated?.status === 'PRONTO') {
                        notify(
                          force ? 'ok' : 'err',
                          force
                            ? `Chamada do Pedido #${id} cancelada. Pronto para tentar novamente.`
                            : `Nenhum entregador aceitou o Pedido #${id} em 2 minutos. Você pode chamar novamente.`
                        );
                      }
                      void silentRefresh();
                    } catch (err: unknown) {
                      void silentRefresh();
                      if (force) {
                        const msg =
                          err instanceof Error
                            ? err.message
                            : 'Erro ao destravar chamada do entregador.';
                        notify('err', msg);
                        throw err;
                      }
                    }
                  }}
                  onConfirmPickup={async (id) => {
                    try {
                      const updated = await apiFetch<Pedido>(
                        `/api/pedidos/${id}/coletado`,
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
                            Number(p.id) === Number(id)
                              ? {
                                  ...p,
                                  ...(updated && typeof updated === 'object'
                                    ? updated
                                    : {}),
                                  status: 'EM_ENTREGA',
                                }
                              : p
                          ),
                        };
                        latestDataRef.current = nextData;
                        return nextData;
                      });
                      notify('ok', `Retirada do Pedido #${id} confirmada pela loja!`);
                      void silentRefresh();
                    } catch (err: unknown) {
                      const msg =
                        err instanceof Error
                          ? err.message
                          : 'Erro ao confirmar retirada do pedido.';
                      notify('err', msg);
                      throw err;
                    }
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
                  const currentOrder = latestDataRef.current?.pedidos.find(
                    (p) => Number(p.id) === Number(id)
                  );
                  if (isPedidoLockedByAppDriver(currentOrder)) {
                    notify('err', LOJA_LOCKED_BY_DRIVER_ERROR);
                    return;
                  }
                  await runAction(
                    () =>
                      apiFetch(`/api/pedidos/${id}`, {
                        method: 'DELETE',
                        body: JSON.stringify({ origem: 'LOJA' }),
                      }),
                    `Pedido #${id} excluído.`
                  );
                }}
                onToggleLoja={handleToggleLoja}
                onUpdateLojaConfig={async (id, payload) => {
                  setBusy(true);
                  try {
                    const updated = await apiFetch<Loja>(`/api/lojas/${id}`, {
                      method: 'PATCH',
                      body: JSON.stringify(payload),
                    });
                    if (updated && typeof updated === 'object' && Number(updated.id) === id) {
                      setData((prev) =>
                        prev
                          ? {
                              ...prev,
                              lojas: prev.lojas.map((l) =>
                                l.id === id ? { ...l, ...updated } : l
                              ),
                            }
                          : prev
                      );
                    }
                    await refreshAll();
                    notify('ok', 'Configuração da loja atualizada!');
                    return updated;
                  } finally {
                    setBusy(false);
                  }
                }}
                onVerifyEmailCode={handleVerifyEntityCode}
                onResendEmailCode={handleResendEntityCode}
                onOpenSupport={(nome) =>
                  setSupportModal({ open: true, origem: 'LOJA', nome })
                }
                loadError={lojasLoadError}
                storesResolved={lojasLoadResolved}
                onSignOut={handleSignOutAll}
                onStartStoreSignup={async () => {
                  const prefillEmail =
                    activeUserEmail && !isPortalScopedAuthEmail(activeUserEmail)
                      ? activeUserEmail
                      : '';
                  await handleSignOutAll({ bypassActiveOrderCheck: true });
                  setSelectedPortal('LOJA');
                  setPortalAuthView('cadastro');
                  if (prefillEmail) {
                    setSignupForm((f) => ({ ...f, email: prefillEmail }));
                  }
                }}
                onRefreshSession={async () => {
                  setLojasLoadError(null);
                  await refreshVerificationStatus();
                  await refreshAll();
                }}
                onTryLinkStore={tryLinkStoreByOwnerContact}
              />
              ))}

            {enteredPortal === 'CLIENTE' && customSession?.portal === 'CLIENTE' && (
              <ClienteApp
                data={data}
                busy={busy || fetching}
                userEmail={activeUserEmail}
                userName={activeUserName}
                maintenanceConfig={maintenanceConfig}
                userPhotoUrl={
                  (
                    (customSession?.targetId
                      ? data.clientes.find((c) => c.id === customSession.targetId)
                      : undefined) ??
                    data.clientes.find(
                      (c) =>
                        (c.email || '').trim().toLowerCase() ===
                        activeUserEmail.trim().toLowerCase()
                    )
                  )?.fotoUrl || ''
                }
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
              (!entregadorEmailSessionOk ? (
                <EntregadorEmailGate
                  userEmail={activeUserEmail}
                  userName={activeUserName}
                  onVerified={() => {
                    setEntregadorEmailSessionOk(true);
                  }}
                  onSignOut={() => {
                    void handleSignOutAll({ bypassActiveOrderCheck: true });
                  }}
                />
              ) : !entregadorFaceSessionOk ? (
                <EntregadorFaceGate
                  userEmail={activeUserEmail}
                  entregadores={data.entregadores}
                  apiFetch={apiFetch}
                  onVerified={(entId) => {
                    const matchedDriver = latestDataRef.current?.entregadores.find(
                      (e) => e.id === entId
                    );
                    if (matchedDriver?.telefone && matchedDriver?.email) {
                      rememberDriverPhoneEmail(
                        matchedDriver.telefone,
                        matchedDriver.email
                      );
                    }
                    setVerifiedEntregadorId(entId);
                    setEntregadorFaceSessionOk(true);
                    void refreshSignatureReview();
                  }}
                  onBackHome={
                    isEditMode
                      ? () => {
                          void handleSignOutAll({ bypassActiveOrderCheck: true });
                        }
                      : undefined
                  }
                  onSignOut={() => {
                    void handleSignOutAll({ bypassActiveOrderCheck: true });
                  }}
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
                        body: JSON.stringify({
                          ...payload,
                          portal: 'ENTREGADOR',
                          targetId: customSession.targetId,
                        }),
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
                    maintenanceConfig={maintenanceConfig}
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
                    menuSignal.type === 'MEU_VEICULO' ||
                    menuSignal.type === 'GPS_3D' ||
                    menuSignal.type === 'BAIXAR_MAPAS' ||
                    menuSignal.type === 'CONFIGURACOES')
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
                  const triggerOfflinePackagePrefetch = (pedidoObj?: Pedido) => {
                    const snapshot = latestDataRef.current;
                    const resolvedPedido =
                      pedidoObj ??
                      snapshot?.pedidos.find((p) => p.id === pedidoId);
                    if (!resolvedPedido) return;
                    const resolvedLoja = snapshot?.lojas.find(
                      (l) => l.id === resolvedPedido.lojaId
                    );
                    const driverRec = snapshot?.entregadores.find(
                      (e) => e.id === entregadorId
                    );
                    const driverCoords =
                      lastLocalGpsRef.current ??
                      (driverRec?.lat != null && driverRec?.lng != null
                        ? { lat: driverRec.lat, lng: driverRec.lng }
                        : null);
                    void prefetchDeliveryOfflinePackage({
                      pedido: resolvedPedido,
                      loja: resolvedLoja,
                      entregadorId,
                      driverCoords,
                    });
                  };

                  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
                    applyOfflineMutation({
                      type: 'ACCEPT_ORDER',
                      pedidoId,
                      entregadorId,
                    });
                    triggerOfflinePackagePrefetch();
                    notify('ok', acceptedMessage);
                    return;
                  }
                  setBusy(true);
                  try {
                    const acceptSnapshot = latestDataRef.current;
                    const acceptDriverRec = acceptSnapshot?.entregadores.find(
                      (e) => e.id === entregadorId
                    );
                    const acceptDriverCoords =
                      lastLocalGpsRef.current ??
                      (acceptDriverRec?.lat != null && acceptDriverRec?.lng != null
                        ? { lat: acceptDriverRec.lat, lng: acceptDriverRec.lng }
                        : null);
                    const updated = await apiFetch<Pedido>(
                      `/api/pedidos/${pedidoId}/status`,
                      {
                        method: 'PATCH',
                        body: JSON.stringify({
                          status: 'EM_ENTREGA',
                          entregadorId,
                          origem: 'ENTREGADOR',
                          ...(acceptDriverCoords
                            ? {
                                driverLat: acceptDriverCoords.lat,
                                driverLng: acceptDriverCoords.lng,
                              }
                            : {}),
                        }),
                      }
                    );
                    let totalRunCents = Math.max(0, toCents(updated.valorEntregador));
                    let totalRunCount = 1;
                    setData((prev) => {
                      if (!prev) return prev;
                      const nextPedidos = prev.pedidos.map((p) =>
                        p.id === updated.id ? { ...p, ...updated } : p
                      );
                      const activeForDriver = nextPedidos.filter(
                        (p) =>
                          p.entregadorId === entregadorId &&
                          p.status === 'EM_ENTREGA' &&
                          p.tipoEntrega !== 'RETIRADA' &&
                          p.entregadorOrigem !== 'PROPRIO'
                      );
                      if (activeForDriver.length > 0) {
                        totalRunCount = activeForDriver.length;
                        totalRunCents = activeForDriver.reduce(
                          (sum, p) => sum + Math.max(0, toCents(p.valorEntregador)),
                          0
                        );
                      }
                      const nextData: BootstrapData = {
                        ...prev,
                        pedidos: nextPedidos,
                        entregadores: prev.entregadores.map((e) =>
                          e.id === entregadorId ? { ...e, status: 'EM_ROTA' } : e
                        ),
                      };
                      latestDataRef.current = nextData;
                      writePersistentBootstrapCache(nextData);
                      return nextData;
                    });
                    // Baixa mapa, rota e endereço do cliente automaticamente para uso sem internet
                    triggerOfflinePackagePrefetch(updated);
                    const totalRunLabel = formatBRL(fromCents(totalRunCents));
                    notify(
                      'ok',
                      totalRunCount > 1
                        ? `Pedido #${pedidoId} adicionado à rota (${totalRunCount} pedidos)! Mapa e endereço salvos offline. Valor total: ${totalRunLabel}`
                        : `Pedido #${pedidoId} aceito! Mapa e endereço salvos no celular. Valor: ${totalRunLabel}`
                    );
                    void silentRefresh();
                  } catch (err: unknown) {
                    if (isNetworkUnavailableError(err)) {
                      applyOfflineMutation({
                        type: 'ACCEPT_ORDER',
                        pedidoId,
                        entregadorId,
                      });
                      triggerOfflinePackagePrefetch();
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
                    const updated = await apiFetch<Pedido>(
                      `/api/pedidos/${pedidoId}/timeout-aceite`,
                      {
                        method: 'POST',
                        body: JSON.stringify({ entregadorId }),
                      }
                    );
                    await silentRefresh();
                    notify(
                      'err',
                      updated?.proximaTentativaEm
                        ? `Tempo esgotado no Pedido #${pedidoId} — sem outro entregador, volta para você em 1 minuto.`
                        : `Tempo esgotado no Pedido #${pedidoId} — passou para o próximo.`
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
                  codigoConfirmacao,
                  liveLat,
                  liveLng,
                  brindeProof
                ) => {
                  const driverSnapshot = latestDataRef.current?.entregadores.find(
                    (e) => e.id === entregadorId
                  );
                  const fallbackCoords =
                    typeof brindeProof?.lat === 'number' &&
                    typeof brindeProof?.lng === 'number' &&
                    Number.isFinite(brindeProof.lat) &&
                    Number.isFinite(brindeProof.lng)
                      ? { lat: brindeProof.lat, lng: brindeProof.lng }
                      : typeof liveLat === 'number' &&
                        typeof liveLng === 'number' &&
                        Number.isFinite(liveLat) &&
                        Number.isFinite(liveLng)
                      ? { lat: liveLat, lng: liveLng }
                      : lastLocalGpsRef.current ??
                        (driverSnapshot?.lat != null && driverSnapshot?.lng != null
                          ? { lat: driverSnapshot.lat, lng: driverSnapshot.lng }
                          : undefined);

                  if (brindeProof?.fotoDataUrl) {
                    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
                      notify(
                        'err',
                        'Para entregar o brinde com foto na porta, conecte-se à internet.'
                      );
                      return false;
                    }
                    setBusy(true);
                    try {
                      await apiFetch(`/api/pedidos/${pedidoId}/status`, {
                        method: 'PATCH',
                        body: JSON.stringify({
                          status: 'ENTREGUE',
                          entregadorId,
                          codigoConfirmacao: '',
                          validarCodigo: false,
                          origem: 'ENTREGADOR',
                          brindeFotoEntrega: brindeProof.fotoDataUrl,
                          brindeFotoEntregaEm:
                            brindeProof.capturedAtIso || new Date().toISOString(),
                          ...(fallbackCoords
                            ? { lat: fallbackCoords.lat, lng: fallbackCoords.lng }
                            : {}),
                        }),
                      });
                      removeOfflineDeliveryPackage(pedidoId);
                      await refreshAll();
                      notify('ok', 'Brinde entregue com foto registrada!');
                      return true;
                    } catch (err: unknown) {
                      notify(
                        'err',
                        err instanceof Error
                          ? err.message
                          : 'Erro ao confirmar entrega do brinde.'
                      );
                      return false;
                    } finally {
                      setBusy(false);
                    }
                  }

                  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
                    applyOfflineMutation({
                      type: 'DELIVER_ORDER',
                      pedidoId,
                      entregadorId,
                      codigoConfirmacao,
                      lat: fallbackCoords?.lat,
                      lng: fallbackCoords?.lng,
                      entregueOffline: true,
                      entregueOfflineEm: new Date().toISOString(),
                    });
                    notify('ok', 'Entrega concluída offline! Será enviada automaticamente ao voltar a internet.');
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
                        origem: 'ENTREGADOR',
                        ...(fallbackCoords
                          ? { lat: fallbackCoords.lat, lng: fallbackCoords.lng }
                          : {}),
                      }),
                    });
                    removeOfflineDeliveryPackage(pedidoId);
                    await refreshAll();
                    notify('ok', 'Entrega concluída com sucesso!');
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
                        entregueOffline: true,
                        entregueOfflineEm: new Date().toISOString(),
                      });
                      notify('ok', 'Sinal caiu! Entrega concluída e salva no celular.');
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
                onArrivedAtCustomer={async (
                  pedidoId,
                  entregadorId,
                  liveLat,
                  liveLng
                ) => {
                  const driverSnapshot = latestDataRef.current?.entregadores.find(
                    (e) => e.id === entregadorId
                  );
                  const resolvedCoords =
                    typeof liveLat === 'number' &&
                    typeof liveLng === 'number' &&
                    Number.isFinite(liveLat) &&
                    Number.isFinite(liveLng)
                      ? { lat: liveLat, lng: liveLng }
                      : lastLocalGpsRef.current ??
                        (driverSnapshot?.lat != null && driverSnapshot?.lng != null
                          ? { lat: driverSnapshot.lat, lng: driverSnapshot.lng }
                          : undefined);
                  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
                    applyOfflineMutation({
                      type: 'ARRIVED_CUSTOMER',
                      pedidoId,
                      entregadorId,
                      ...(resolvedCoords
                        ? { lat: resolvedCoords.lat, lng: resolvedCoords.lng }
                        : {}),
                    });
                    notify('ok', 'Chegada registrada offline! Cronômetro iniciado.');
                    return;
                  }
                  setBusy(true);
                  try {
                    await apiFetch(`/api/pedidos/${pedidoId}/chegou-cliente`, {
                      method: 'POST',
                      body: JSON.stringify({
                        entregadorId,
                        ...(resolvedCoords
                          ? { lat: resolvedCoords.lat, lng: resolvedCoords.lng }
                          : {}),
                      }),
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
                        ...(resolvedCoords
                          ? { lat: resolvedCoords.lat, lng: resolvedCoords.lng }
                          : {}),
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
        userContext={(() => {
          const allLojas = data?.lojas ?? [];
          const allPedidos = data?.pedidos ?? [];
          const lojaNameById = new Map<number, string>(
            allLojas.map((l) => [l.id, l.nome])
          );
          if (supportModal.origem === 'ENTREGADOR') {
            const drv =
              data?.entregadores.find((e) => e.id === customSession?.targetId) ??
              data?.entregadores.find(
                (e) =>
                  e.nome.trim().toLowerCase() ===
                  supportModal.nome.trim().toLowerCase()
              );
            const drvPedidos = drv
              ? allPedidos
                  .filter((p) => p.entregadorId === drv.id)
                  .sort((a, b) => b.id - a.id)
                  .slice(0, 5)
              : [];
            return {
              origem: 'ENTREGADOR' as const,
              nome: drv?.nome || supportModal.nome || 'Entregador BTMFood',
              saldoReceber: drv?.saldoReceber,
              statusConta: drv?.status,
              veiculo: drv?.tipoVeiculo,
              pedidosRecentes: drvPedidos.map((p) => ({
                id: p.id,
                status: p.status,
                lojaNome: lojaNameById.get(p.lojaId),
                valorEntregador: p.valorEntregador,
                formaPagamento: p.formaPagamento,
                tipoEntrega: p.tipoEntrega,
                createdAt: p.createdAt,
              })),
            };
          }
          if (supportModal.origem === 'LOJA') {
            const store =
              allLojas.find((l) => l.id === customSession?.targetId) ??
              allLojas.find(
                (l) =>
                  l.nome.trim().toLowerCase() ===
                  supportModal.nome.trim().toLowerCase()
              );
            const storePedidos = store
              ? allPedidos
                  .filter((p) => p.lojaId === store.id)
                  .sort((a, b) => b.id - a.id)
                  .slice(0, 5)
              : [];
            return {
              origem: 'LOJA' as const,
              nome: store?.nome || supportModal.nome || 'Loja BTMFood',
              lojaNome: store?.nome,
              lojaAberta: store?.ativa,
              saldoReceber: store?.saldoReceber,
              pedidosRecentes: storePedidos.map((p) => ({
                id: p.id,
                status: p.status,
                lojaNome: store?.nome,
                valorTotal: p.valorTotal,
                formaPagamento: p.formaPagamento,
                tipoEntrega: p.tipoEntrega,
                createdAt: p.createdAt,
              })),
            };
          }
          const cli =
            data?.clientes.find((c) => c.id === customSession?.targetId) ??
            data?.clientes.find(
              (c) =>
                c.nome.trim().toLowerCase() ===
                supportModal.nome.trim().toLowerCase()
            );
          const cliPedidos = cli
            ? allPedidos
                .filter((p) => p.clienteId === cli.id)
                .sort((a, b) => b.id - a.id)
                .slice(0, 5)
            : [];
          return {
            origem: 'CLIENTE' as const,
            nome: cli?.nome || supportModal.nome || 'Cliente BTMFood',
            saldoCarteira: cli?.saldoCreditos,
            pedidosRecentes: cliPedidos.map((p) => ({
              id: p.id,
              status: p.status,
              lojaNome: lojaNameById.get(p.lojaId),
              valorTotal: p.valorTotal,
              formaPagamento: p.formaPagamento,
              tipoEntrega: p.tipoEntrega,
              createdAt: p.createdAt,
            })),
          };
        })()}
        myTickets={(data?.chamadosSuporte ?? []).filter((t) => {
          if (t.origem !== supportModal.origem) return false;
          if (t.uid && firebaseUid) return t.uid === firebaseUid;
          const targetName = supportModal.nome.trim().toLowerCase();
          if (!targetName) return false;
          return t.remetenteNome.trim().toLowerCase() === targetName;
        })}
        onSubmit={async (payload) => {
          await runAction(
            () =>
              apiFetch('/api/suporte', {
                method: 'POST',
                body: JSON.stringify(payload),
              }),
            payload.status === 'RESOLVIDO'
              ? 'Atendimento concluído pelo Robô BTMFood!'
              : 'Chamado organizado e enviado à equipe do BTMFood!'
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
        apiFetch={apiFetch}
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
          const enrichedPayload =
            payload.portal === 'LOJA' && activeLojaForPresence
              ? {
                  ...payload,
                  lojaId: activeLojaForPresence.id,
                  lojaNome: activeLojaForPresence.nome?.trim() || undefined,
                }
              : payload;
          const res = await runAction(
            () =>
              apiFetch('/api/feedbacks', {
                method: 'POST',
                body: JSON.stringify(enrichedPayload),
              }),
            'Obrigado pelo seu feedback!'
          );
          return Boolean(res);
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
  if (isNativeGoogleAuthBridgePage()) {
    return (
      <AppErrorBoundary>
        <NativeGoogleAuthBridge />
      </AppErrorBoundary>
    );
  }
  return <MainAppShell />;
}

function MainAppShell() {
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
      const skipAutoScroll =
        target.hasAttribute('data-no-autoscroll') ||
        Boolean(target.closest('[data-fullscreen-map="true"]'));
      window.setTimeout(() => {
        syncKeyboardOffset();
        if (skipAutoScroll) return;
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

  const rawGoogleMapsApiKey = (
    import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? ''
  ).trim();
  const googleMapsApiKey =
    rawGoogleMapsApiKey && rawGoogleMapsApiKey !== 'MY_GOOGLE_MAPS_API_KEY'
      ? rawGoogleMapsApiKey
      : '';

  const appTree = (
    <>
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2 text-xs text-center sticky top-0 z-50 shadow-sm flex items-center justify-center gap-3">
          <span>
            O serviço de mapas online está temporariamente sobrecarregado. As entregas e pedidos continuam funcionando normalmente.
          </span>
          <button
            type="button"
            onClick={() => setQuotaExceeded(false)}
            className="px-2 py-0.5 rounded-md bg-amber-200/70 hover:bg-amber-200 text-amber-950 font-bold text-[11px] shrink-0 cursor-pointer"
          >
            Fechar
          </button>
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
