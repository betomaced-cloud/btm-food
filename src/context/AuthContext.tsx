import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Capacitor } from '@capacitor/core';
import {
  GoogleAuthProvider,
  User,
  UserCredential,
  applyActionCode,
  createUserWithEmailAndPassword,
  getAdditionalUserInfo,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../lib/firebase.ts';
import {
  formatFirebaseAuthError,
  sendFirebaseEmailVerificationLink,
} from '../lib/firebase-auth-errors.ts';
import { authenticateGoogleViaCustomTab } from '../lib/native-google-custom-tab.ts';
import {
  isRegisteredAdmInFirestore,
  registerAdmInFirestore,
} from '../lib/firestore-adm.ts';
import {
  checkAccountLockoutWithRemote,
  clearAccountLockout,
  clearFailedAttemptsForEmail,
  clearForcedPasswordResetState,
  formatLockoutCountdown,
  getAccountLockoutMinutes,
  hashPasswordForHistory,
  markForcedResetEmailSent,
  recordAccountPasswordFailure,
  savePasswordHashToFirestore,
  setUserPasswordResetRequiredFirestore,
} from '../lib/firestore-password-history.ts';
import {
  ACCOUNT_NOT_FOUND_FOR_RESET_MSG,
  checkRegisteredAccountForPasswordReset,
  isAutoSessionRestoreSuppressed,
  recordRegisteredAccountEmail,
  setSuppressAutoSessionRestore,
  type AccountPortalKind,
} from '../lib/firestore-account-lookup.ts';
import {
  buildPortalScopedAuthEmail,
  checkDuplicateInPortalCollection,
  executeFirestoreApi,
  findAdmStaffByEmail,
  findPortalTargetByEmail,
  getPortalLabel,
  isPortalScopedAuthEmail,
  markPortalEmailVerifiedInFirestore,
  PortalDuplicateAccountError,
  type ScopedAccountPortal,
} from '../lib/firestore-api.ts';
import { clearStaleBrowserSessionData } from '../lib/offline-sync.ts';
import { purgeAllBrowserCachesAndStorage } from '../lib/local-media-cache.ts';
import {
  SINGLE_DEVICE_KICKED_MESSAGE,
  claimSingleDeviceSession,
  clearAllLocalSingleSessionTokens,
  subscribeSingleDeviceSession,
  verifyRestoredSingleDeviceSession,
  writeLocalSingleSessionToken,
} from '../lib/single-device-session.ts';

async function authenticateWithGoogleInApp(
  portal: string = 'CLIENTE'
): Promise<UserCredential> {
  if (Capacitor.isNativePlatform()) {
    // No APK nativo Android: abre Chrome Custom Tab (Firebase Auth Web) e volta via deep link
    const { idToken, accessToken } = await authenticateGoogleViaCustomTab(portal);
    const credential = GoogleAuthProvider.credential(idToken, accessToken);
    return signInWithCredential(auth, credential);
  }

  const provider = new GoogleAuthProvider();
  provider.addScope('email');
  provider.addScope('profile');
  provider.setCustomParameters({ prompt: 'select_account' });
  return signInWithPopup(auth, provider);
}

export interface CustomPortalSessionInfo {
  portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
  targetId: number | null;
  email: string;
  nome: string;
  isAdmin: boolean;
  isSocio?: boolean;
  cidadeTravada?: string;
  username?: string;
  permissoes?: string[];
  emailVerificado: boolean;
  canManageMaintenance?: boolean;
  dispensaReconhecimentoFacial?: boolean;
  senhaNumeric6Changed?: boolean;
}

export interface AuthVerificationStatus {
  uid: string;
  email: string;
  emailVerificado: boolean;
  portal: string;
  smtpConfigured: boolean;
  token?: string;
  customSession?: CustomPortalSessionInfo | null;
}

export interface AntiHackLockoutState {
  active: boolean;
  code: string;
  message: string;
  portal: CustomPortalSessionInfo['portal'];
  retryAfterSeconds?: number;
}

export interface UnverifiedEmailBlockInfo {
  email: string;
  portal: CustomPortalSessionInfo['portal'];
  message: string;
  sent: boolean;
  sendError?: string | null;
}

interface AuthContextValue {
  user: User | null;
  customSession: CustomPortalSessionInfo | null;
  isAuthenticated: boolean;
  loading: boolean;
  authError: string | null;
  sessionKickedMessage: string | null;
  unverifiedEmailBlock: UnverifiedEmailBlockInfo | null;
  antiHackLockout: AntiHackLockoutState | null;
  verificationStatus: AuthVerificationStatus | null;
  checkingVerification: boolean;
  isEmailConfirmed: boolean;
  clearAuthError: () => void;
  clearSessionKickedMessage: () => void;
  clearUnverifiedEmailBlock: () => void;
  setAuthErrorMessage: (msg: string | null) => void;
  signIn: () => Promise<User | null>;
  signInWithEmail: (email: string, password: string) => Promise<User | null>;
  signUpWithEmail: (
    email: string,
    password: string,
    displayName: string
  ) => Promise<User | null>;
  portalLogin: (payload: {
    portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
    identifier: string;
    password: string;
    admSubMode?: 'ADMINISTRATIVO' | 'COLABORADOR';
    skipAutoResend?: boolean;
  }) => Promise<CustomPortalSessionInfo | null>;
  portalGoogleLogin: (payload: {
    portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
    admSubMode?: 'ADMINISTRATIVO' | 'COLABORADOR';
  }) => Promise<{
    session: CustomPortalSessionInfo | null;
    requiresSignup?: boolean;
    email?: string;
    nome?: string;
    message?: string;
  }>;
  portalSignup: (payload: Record<string, unknown>) => Promise<{
    session?: CustomPortalSessionInfo | null;
    email?: string;
    targetId?: number | null;
    smtpConfigured?: boolean;
    sent?: boolean;
    needsEmailVerification?: boolean;
    errorCode?: string;
    error?: string;
  } | null>;
  createFirstAdmAccount: (payload: {
    email: string;
    password: string;
    dataNascimento?: string;
  }) => Promise<{
    ok: boolean;
    session?: CustomPortalSessionInfo | null;
    alreadyExists?: boolean;
    error?: string;
  }>;
  applyCustomPortalSession: (
    session: CustomPortalSessionInfo,
    smtpConfigured?: boolean,
    token?: string | null
  ) => void;
  sendPasswordReset: (
    email: string,
    portal?: AccountPortalKind
  ) => Promise<boolean>;
  resendFirebaseVerification: () => Promise<{
    ok: boolean;
    alreadyVerified?: boolean;
    needsLogin?: boolean;
    error?: string;
  }>;
  recheckPendingUnverifiedEmail: () => Promise<{
    ok: boolean;
    session?: CustomPortalSessionInfo | null;
    needsLogin?: boolean;
    error?: string;
  }>;
  verifyFirebaseEmailActionCode: (
    rawCodeOrLink: string
  ) => Promise<{ ok: boolean; requiresRelogin?: boolean; error?: string }>;
  reloadFirebaseUser: () => Promise<boolean>;
  refreshVerificationStatus: () => Promise<AuthVerificationStatus | null>;
  setPortalScope: (portal: CustomPortalSessionInfo['portal']) => void;
  signOut: () => Promise<void>;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
}

const ADM_DEFAULT_TABS = [
  'dashboard',
  'lojas',
  'pedidos',
  'entregadores',
  'clientes',
  'financeiro',
  'saques',
  'suporte',
  'cupons',
  'feedback',
  'notificacoes',
  'mensagens',
  'usuarios',
  'socios',
  'mapa',
  'config',
];

function getFirebaseErrorCode(err: unknown): string {
  return typeof err === 'object' && err !== null && 'code' in err
    ? String((err as { code?: string }).code ?? '')
    : '';
}

async function buildScopedAuthEmail(
  portal: ScopedAccountPortal,
  realEmail: string,
  suffix?: string
): Promise<string> {
  const cleanEmail = realEmail.trim().toLowerCase();
  const hash = (
    await hashPasswordForHistory(
      'btmfood-portal-scope',
      `${portal}::${cleanEmail}`
    )
  ).slice(0, 20);
  const extra = suffix ? `.${suffix}` : '';
  return `${portal.toLowerCase()}.${hash}${extra}@accounts.btmfood.com.br`;
}

async function withAuthNetworkRetry<T>(
  operation: () => Promise<T>,
  maxRetries = 2
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await operation();
    } catch (err: unknown) {
      lastError = err;
      const code = getFirebaseErrorCode(err);
      if (code !== 'auth/network-request-failed' || attempt >= maxRetries) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 450 * (attempt + 1)));
    }
  }
  throw lastError;
}

function translateFirebaseError(err: unknown): string {
  return formatFirebaseAuthError(err, 'Firebase Auth');
}

function extractFirebaseActionCode(rawInput: string): string {
  const trimmed = String(rawInput ?? '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed) || trimmed.includes('oobCode=')) {
    try {
      const normalized = /^https?:\/\//i.test(trimmed)
        ? trimmed
        : `https://btmfood.com.br/?${trimmed.replace(/^\?/, '')}`;
      const url = new URL(normalized);
      const fromQuery = url.searchParams.get('oobCode');
      if (fromQuery && fromQuery.trim()) return fromQuery.trim();
    } catch {
      const match = trimmed.match(/oobCode=([^&\s]+)/i);
      if (match?.[1]) {
        try {
          return decodeURIComponent(match[1]).trim();
        } catch {
          return match[1].trim();
        }
      }
    }
  }
  return trimmed.replace(/\s+/g, '');
}

const AuthContext = createContext<AuthContextValue | null>(null);
const AUTH_VERIFICATION_CACHE_KEY = 'btmfood_auth_verification_cache_v1';
const LEGACY_AUTH_TOKEN_STORAGE_KEY = 'btmfood_auth_token_v1';
const FIREBASE_PORTAL_STORAGE_KEY = 'btmfood_firebase_active_portal_v1';

type PortalType = CustomPortalSessionInfo['portal'];

function resolvePortalFromPathname(): PortalType {
  if (typeof window === 'undefined') return 'CLIENTE';
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (
    path === '/administracaobtm1234567' ||
    path.startsWith('/administracaobtm1234567/')
  ) {
    return 'ADM';
  }
  if (path === '/business' || path === '/negocios' || path === '/loja') return 'LOJA';
  if (path === '/delivery' || path === '/entregador') return 'ENTREGADOR';
  if (path === '/cliente') return 'CLIENTE';
  try {
    const appParam = new URLSearchParams(window.location.search)
      .get('app')
      ?.trim()
      .toLowerCase();
    if (appParam === 'administracaobtm1234567') return 'ADM';
    if (
      appParam === 'business' ||
      appParam === 'negocios' ||
      appParam === 'negócios' ||
      appParam === 'loja'
    ) {
      return 'LOJA';
    }
    if (appParam === 'delivery' || appParam === 'entregador') return 'ENTREGADOR';
  } catch {
    // ignore URL parse errors
  }
  return 'CLIENTE';
}

function getScopedTokenStorageKey(portal: PortalType): string | null {
  if (portal === 'ENTREGADOR') return null;
  return `btmfood_auth_token_${portal.toLowerCase()}_v2`;
}

function clearLegacySharedAuthToken(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(LEGACY_AUTH_TOKEN_STORAGE_KEY);
    window.localStorage.removeItem(AUTH_VERIFICATION_CACHE_KEY);
  } catch {
    // ignore storage errors
  }
}

function readStoredSessionToken(portal: PortalType): string | null {
  if (typeof window === 'undefined') return null;
  const key = getScopedTokenStorageKey(portal);
  if (!key) return null;
  try {
    window.localStorage.removeItem(key);
    const raw = window.sessionStorage.getItem(key);
    return raw && raw.trim() ? raw.trim() : null;
  } catch {
    return null;
  }
}

function writeStoredSessionToken(
  portal: PortalType | null,
  token: string | null
): void {
  if (typeof window === 'undefined' || !portal) return;
  const key = getScopedTokenStorageKey(portal);
  if (!key) return;
  try {
    window.localStorage.removeItem(key);
    if (!token || !token.trim()) {
      window.sessionStorage.removeItem(key);
    } else {
      window.sessionStorage.setItem(key, token.trim());
    }
  } catch {
    // ignore storage errors
  }
}

function readLastFirebasePortal(): PortalType | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw =
      window.localStorage.getItem(FIREBASE_PORTAL_STORAGE_KEY) ||
      window.sessionStorage.getItem(FIREBASE_PORTAL_STORAGE_KEY);
    if (
      raw === 'CLIENTE' ||
      raw === 'LOJA' ||
      raw === 'ENTREGADOR' ||
      raw === 'ADM'
    ) {
      return raw;
    }
    return null;
  } catch {
    return null;
  }
}

function writeLastFirebasePortal(portal: PortalType | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!portal || portal === 'ENTREGADOR') {
      window.localStorage.removeItem(FIREBASE_PORTAL_STORAGE_KEY);
      window.sessionStorage.removeItem(FIREBASE_PORTAL_STORAGE_KEY);
    } else {
      window.localStorage.setItem(FIREBASE_PORTAL_STORAGE_KEY, portal);
      window.sessionStorage.setItem(FIREBASE_PORTAL_STORAGE_KEY, portal);
    }
  } catch {
    // ignore storage errors
  }
}

function writeCachedVerificationStatus(
  _status: AuthVerificationStatus | null
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(AUTH_VERIFICATION_CACHE_KEY);
    window.sessionStorage.removeItem(AUTH_VERIFICATION_CACHE_KEY);
  } catch {
    // ignore storage errors
  }
}

const PERSISTED_PORTAL_SESSION_PREFIX = 'btmfood_persisted_portal_session_v1_';

interface PersistedPortalSessionSnapshot {
  uid: string;
  portal: 'CLIENTE' | 'LOJA';
  targetId: number | null;
  email: string;
  nome: string;
}

function isPersistentLoginPortal(
  portal: PortalType
): portal is 'CLIENTE' | 'LOJA' {
  return portal === 'CLIENTE' || portal === 'LOJA';
}

function readPersistedPortalSession(
  portal: PortalType,
  uid: string
): PersistedPortalSessionSnapshot | null {
  if (typeof window === 'undefined' || !isPersistentLoginPortal(portal)) {
    return null;
  }
  const cleanUid = String(uid || '').trim();
  if (!cleanUid) return null;
  try {
    const raw = window.localStorage.getItem(
      `${PERSISTED_PORTAL_SESSION_PREFIX}${portal}`
    );
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedPortalSessionSnapshot>;
    if (
      !parsed ||
      parsed.portal !== portal ||
      String(parsed.uid || '').trim() !== cleanUid
    ) {
      return null;
    }
    const targetId =
      typeof parsed.targetId === 'number' &&
      Number.isFinite(parsed.targetId) &&
      parsed.targetId > 0
        ? parsed.targetId
        : null;
    return {
      uid: cleanUid,
      portal,
      targetId,
      email: String(parsed.email || '').trim().toLowerCase(),
      nome: String(parsed.nome || '').trim(),
    };
  } catch {
    return null;
  }
}

function writePersistedPortalSession(
  portal: PortalType,
  uid: string,
  session: CustomPortalSessionInfo | null
): void {
  if (typeof window === 'undefined' || !isPersistentLoginPortal(portal)) {
    return;
  }
  const key = `${PERSISTED_PORTAL_SESSION_PREFIX}${portal}`;
  try {
    if (!session || !uid) {
      window.localStorage.removeItem(key);
      return;
    }
    const snapshot: PersistedPortalSessionSnapshot = {
      uid: String(uid).trim(),
      portal,
      targetId:
        typeof session.targetId === 'number' &&
        Number.isFinite(session.targetId) &&
        session.targetId > 0
          ? session.targetId
          : null,
      email: String(session.email || '').trim().toLowerCase(),
      nome: String(session.nome || '').trim(),
    };
    window.localStorage.setItem(key, JSON.stringify(snapshot));
  } catch {
    // ignore storage errors
  }
}

function clearPersistedPortalSession(portal?: PortalType | null): void {
  if (typeof window === 'undefined') return;
  const targets: Array<'CLIENTE' | 'LOJA'> =
    portal && isPersistentLoginPortal(portal) ? [portal] : ['CLIENTE', 'LOJA'];
  for (const p of targets) {
    try {
      window.localStorage.removeItem(`${PERSISTED_PORTAL_SESSION_PREFIX}${p}`);
    } catch {
      // ignore storage errors
    }
  }
}



function buildFirebasePortalSession(
  fbUser: User,
  portal: PortalType,
  overrides?: Partial<CustomPortalSessionInfo>
): CustomPortalSessionInfo {
  const email = (overrides?.email || fbUser.email || '').trim().toLowerCase();
  const defaultName =
    overrides?.nome?.trim() ||
    fbUser.displayName?.trim() ||
    (portal === 'ADM' ? 'Administrador BTMFood' : email.split('@')[0] || 'Usuário BTMFood');
  const isAdmin = portal === 'ADM';
  return {
    portal,
    targetId: overrides?.targetId ?? null,
    email,
    nome: defaultName,
    isAdmin,
    isSocio: false,
    canManageMaintenance: isAdmin,
    permissoes: isAdmin ? [...ADM_DEFAULT_TABS] : overrides?.permissoes,
    emailVerificado: isAdmin ? true : Boolean(fbUser.emailVerified),
    ...overrides,
  };
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [portalScope, setPortalScopeState] = useState<PortalType>(() =>
    resolvePortalFromPathname()
  );
  const portalScopeRef = useRef<PortalType>(portalScope);
  const [user, setUser] = useState<User | null>(null);
  const [customSession, setCustomSession] =
    useState<CustomPortalSessionInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [sessionKickedMessage, setSessionKickedMessage] = useState<
    string | null
  >(null);
  const [unverifiedEmailBlock, setUnverifiedEmailBlock] =
    useState<UnverifiedEmailBlockInfo | null>(null);
  const [activeSingleSessionToken, setActiveSingleSessionToken] = useState<
    string | null
  >(null);
  const [antiHackLockout, setAntiHackLockout] =
    useState<AntiHackLockoutState | null>(null);
  const [verificationStatus, setVerificationStatus] =
    useState<AuthVerificationStatus | null>(null);
  const [checkingVerification, setCheckingVerification] = useState(false);
  const sessionTokenRef = useRef<string | null>(
    readStoredSessionToken(portalScope)
  );
  const activePortalRef = useRef<PortalType | null>(null);
  const wrongPasswordCountRef = useRef<number>(0);
  // Credenciais mantidas SOMENTE em memória React (nunca em localStorage/sessionStorage) apenas para o botão "Reenviar link" e "Já cliquei no link"
  const pendingUnverifiedCredsRef = useRef<{
    email: string;
    authEmail: string;
    password: string;
    portal: PortalType;
  } | null>(null);

  const setPortalScope = useCallback((nextPortal: PortalType) => {
    if (portalScopeRef.current === nextPortal) return;
    portalScopeRef.current = nextPortal;
    sessionTokenRef.current = readStoredSessionToken(nextPortal);
    activePortalRef.current = null;
    setCustomSession(null);
    setVerificationStatus(null);
    setAuthError(null);
    if (nextPortal === 'LOJA') {
      setSessionKickedMessage(null);
      setActiveSingleSessionToken(null);
    }
    setPortalScopeState(nextPortal);
  }, []);

  const persistSessionToken = useCallback(
    (
      token: string | null | undefined,
      portalOverride?: CustomPortalSessionInfo['portal'] | null
    ) => {
      const clean =
        typeof token === 'string' && token.trim() ? token.trim() : null;
      const effectivePortal =
        portalOverride ?? activePortalRef.current ?? portalScopeRef.current;
      sessionTokenRef.current = clean;
      if (!clean || effectivePortal === 'ENTREGADOR') {
        writeStoredSessionToken(effectivePortal, null);
      } else {
        writeStoredSessionToken(effectivePortal, clean);
      }
    },
    []
  );

  const applyFirebaseSession = useCallback(
    (
      fbUser: User,
      session: CustomPortalSessionInfo,
      smtpConfigured = false,
      token?: string | null
    ) => {
      // Trava de segurança absoluta: nunca aplica sessão para Cliente/Loja/Entregador se emailVerified !== true no Firebase
      if (session.portal !== 'ADM' && !fbUser.emailVerified) {
        console.warn(
          '[BTMFood Auth] Sessão bloqueada: user.emailVerified é false no Firebase.'
        );
        void firebaseSignOut(auth).catch(() => {});
        clearStaleBrowserSessionData();
        activePortalRef.current = null;
        persistSessionToken(null, session.portal);
        writeLastFirebasePortal(null);
        writeCachedVerificationStatus(null);
        setActiveSingleSessionToken(null);
        setUser(null);
        setCustomSession(null);
        setVerificationStatus(null);
        return;
      }
      pendingUnverifiedCredsRef.current = null;
      setUnverifiedEmailBlock(null);
      setUser(fbUser);
      setAuthError(null);
      setSessionKickedMessage(null);
      clearStaleBrowserSessionData();
      activePortalRef.current = session.portal;
      writeLastFirebasePortal(session.portal);
      if (session.portal === 'CLIENTE' || session.portal === 'LOJA') {
        writePersistedPortalSession(session.portal, fbUser.uid, session);
      }
      if (session.portal === 'LOJA') {
        setActiveSingleSessionToken(null);
      }
      if (typeof token === 'string' && token.trim()) {
        persistSessionToken(token, session.portal);
      }
      setCustomSession(session);
      setVerificationStatus({
        uid: fbUser.uid,
        email: session.email,
        emailVerificado: session.emailVerificado,
        portal: session.portal,
        smtpConfigured: Boolean(smtpConfigured),
        customSession: session,
      });
      writeCachedVerificationStatus(null);
    },
    [persistSessionToken]
  );

  const clearAuthError = useCallback(() => setAuthError(null), []);
  const clearSessionKickedMessage = useCallback(
    () => setSessionKickedMessage(null),
    []
  );
  const clearUnverifiedEmailBlock = useCallback(() => {
    pendingUnverifiedCredsRef.current = null;
    setUnverifiedEmailBlock(null);
  }, []);
  const setAuthErrorMessage = useCallback(
    (msg: string | null) => setAuthError(msg),
    []
  );

  const forceDisconnectDueToAnotherDevice = useCallback(async () => {
    const currentPortal = activePortalRef.current ?? portalScopeRef.current;
    // LOJA permite múltiplos dispositivos simultâneos: nunca encerrar sessão por login em outro aparelho
    if (currentPortal === 'LOJA') {
      return;
    }
    setSuppressAutoSessionRestore(true);
    try {
      await firebaseSignOut(auth).catch(() => {});
    } finally {
      clearStaleBrowserSessionData();
      activePortalRef.current = null;
      persistSessionToken(null, currentPortal);
      writeLocalSingleSessionToken(currentPortal, null);
      clearPersistedPortalSession(currentPortal);
      writeLastFirebasePortal(null);
      writeCachedVerificationStatus(null);
      setActiveSingleSessionToken(null);
      setUser(null);
      setCustomSession(null);
      setVerificationStatus(null);
      setSessionKickedMessage(SINGLE_DEVICE_KICKED_MESSAGE);
      setAuthError(SINGLE_DEVICE_KICKED_MESSAGE);
      setSuppressAutoSessionRestore(false);
    }
  }, [persistSessionToken]);

  // Todas as operações rodam diretamente no Cloud Firestore e Firebase Auth no navegador (sem fetch /api)
  const apiFetch = useCallback(
    async <T,>(url: string, options: RequestInit = {}): Promise<T> => {
      return executeFirestoreApi<T>(url, options);
    },
    []
  );

  const refreshVerificationStatus =
    useCallback(async (): Promise<AuthVerificationStatus | null> => {
      setCheckingVerification(true);
      try {
        const fbUser = auth.currentUser;
        if (!fbUser) {
          setCustomSession(null);
          setVerificationStatus(null);
          return null;
        }
        await fbUser.reload().catch(() => {});
        const portal = activePortalRef.current ?? portalScopeRef.current;
        const emailNorm = (fbUser.email || '').trim().toLowerCase();
        const emailVerificadoReal = Boolean(
          portal === 'ADM' || fbUser.emailVerified
        );
        let overrides: Partial<CustomPortalSessionInfo> | undefined;

        if (portal === 'CLIENTE' || portal === 'LOJA' || portal === 'ENTREGADOR') {
          const resolved = await findPortalTargetByEmail(portal, emailNorm);
          if (resolved) {
            if (fbUser.emailVerified && resolved.emailVerificado === false) {
              void markPortalEmailVerifiedInFirestore(portal, resolved.id);
            }
            overrides = {
              targetId: resolved.id,
              email: resolved.email || emailNorm,
              nome: resolved.nome || undefined,
              emailVerificado: emailVerificadoReal,
            };
          } else {
            overrides = {
              emailVerificado: emailVerificadoReal,
            };
          }
        }
        const fbSession = buildFirebasePortalSession(fbUser, portal, overrides);
        const status: AuthVerificationStatus = {
          uid: fbUser.uid,
          email: fbSession.email,
          emailVerificado: fbSession.emailVerificado,
          portal,
          smtpConfigured: false,
          customSession: fbSession,
        };
        setVerificationStatus(status);
        setCustomSession(fbSession);
        return status;
      } finally {
        setCheckingVerification(false);
      }
    }, []);

  useEffect(() => {
    let active = true;
    const targetPortal = portalScope;
    portalScopeRef.current = targetPortal;
    clearLegacySharedAuthToken();

    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (!active) return;
      if (isAutoSessionRestoreSuppressed()) return;

      if (!fbUser) {
        activePortalRef.current = null;
        setUser(null);
        setCustomSession(null);
        setVerificationStatus(null);
        setLoading(false);
        return;
      }

      const emailNorm = (fbUser.email || '').trim().toLowerCase();

      // RESTAURAÇÃO DE SESSÃO (Cliente, Loja e Entregador):
      // SEMPRE faz fbUser.reload() e checa fbUser.emailVerified no Firebase ANTES de qualquer coisa.
      // Se emailVerified for false (ou reload falhar), faz signOut() imediato e bloqueia na tela de verificação.
      if (targetPortal !== 'ADM') {
        void (async () => {
          try {
            let reloadSucceeded = false;
            try {
              await fbUser.reload();
              reloadSucceeded = true;
            } catch (reloadErr) {
              console.error(
                '[BTMFood Auth] Falha no user.reload() ao restaurar sessão:',
                reloadErr
              );
            }
            if (!active) return;

            const freshUser = auth.currentUser || fbUser;
            // ENTREGADOR: sempre exige reload() bem-sucedido + emailVerified === true ao abrir o app.
            // CLIENTE e LOJA: uma vez que emailVerified virou true no Firebase (no cadastro), nunca pede novamente.
            const isVerifiedOnFirebase =
              targetPortal === 'ENTREGADOR'
                ? Boolean(reloadSucceeded && freshUser.emailVerified === true)
                : Boolean(freshUser.emailVerified === true);

            if (!isVerifiedOnFirebase) {
              const resolvedForDisplay = emailNorm
                ? await findPortalTargetByEmail(targetPortal, emailNorm).catch(
                    () => null
                  )
                : null;
              await firebaseSignOut(auth).catch(() => {});
              clearStaleBrowserSessionData();
              activePortalRef.current = null;
              sessionTokenRef.current = null;
              persistSessionToken(null, targetPortal);
              clearAllLocalSingleSessionTokens();
              writeLastFirebasePortal(null);
              writeCachedVerificationStatus(null);
              if (!active) return;
              setActiveSingleSessionToken(null);
              setUser(null);
              setCustomSession(null);
              setVerificationStatus(null);
              setAuthError('Confirme seu email antes de entrar.');
              setUnverifiedEmailBlock({
                email: resolvedForDisplay?.email || emailNorm || '',
                portal: targetPortal,
                message: 'Confirme seu email antes de entrar',
                sent: false,
              });
              setLoading(false);
              return;
            }

            // App Entregador nunca restaura sessão automaticamente — exige login + reconhecimento facial
            if (targetPortal === 'ENTREGADOR') {
              await firebaseSignOut(auth).catch(() => {});
              sessionTokenRef.current = null;
              activePortalRef.current = null;
              writeLastFirebasePortal(null);
              if (!active) return;
              setUser(null);
              setCustomSession(null);
              setVerificationStatus(null);
              setLoading(false);
              return;
            }

            const lastPortal = readLastFirebasePortal();
            const persistedSnapshot = readPersistedPortalSession(
              targetPortal,
              freshUser.uid
            );
            if (
              !emailNorm ||
              (lastPortal &&
                lastPortal !== targetPortal &&
                !persistedSnapshot)
            ) {
              activePortalRef.current = null;
              setUser(null);
              setCustomSession(null);
              setVerificationStatus(null);
              setLoading(false);
              return;
            }

            const resolved = await findPortalTargetByEmail(
              targetPortal,
              emailNorm
            ).catch(() => null);
            if (!active) return;
            // Se não havia portal salvo ou for alias de OUTRO portal, só restaura se o cadastro existir neste portal (ou snapshot salvo neste aparelho)
            if (
              (!lastPortal || isPortalScopedAuthEmail(emailNorm)) &&
              !resolved &&
              !persistedSnapshot
            ) {
              activePortalRef.current = null;
              setUser(null);
              setCustomSession(null);
              setVerificationStatus(null);
              setLoading(false);
              return;
            }

            if (
              resolved &&
              resolved.emailVerificado === false &&
              freshUser.emailVerified === true
            ) {
              void markPortalEmailVerifiedInFirestore(
                targetPortal,
                resolved.id
              );
            }

            const displayEmail =
              resolved?.email || persistedSnapshot?.email || emailNorm;
            const fbSession = buildFirebasePortalSession(freshUser, targetPortal, {
              targetId: resolved?.id ?? persistedSnapshot?.targetId ?? null,
              email: displayEmail,
              nome:
                resolved?.nome ||
                persistedSnapshot?.nome ||
                freshUser.displayName ||
                displayEmail.split('@')[0],
              emailVerificado: Boolean(freshUser.emailVerified),
            });

            // LOJA: login múltiplo liberado sem trava de dispositivo único (nunca derruba nem valida token exclusivo)
            if (targetPortal === 'LOJA') {
              writeLocalSingleSessionToken('LOJA', null);
              setActiveSingleSessionToken(null);
              applyFirebaseSession(freshUser, fbSession, false, null);
              setLoading(false);
              return;
            }

            // CLIENTE: apenas 1 dispositivo ativo por vez (o último login ganha)
            const check = await verifyRestoredSingleDeviceSession({
              portal: targetPortal,
              uid: freshUser.uid,
              targetId: fbSession.targetId,
            });
            if (!active) return;
            if (!check.valid) {
              await forceDisconnectDueToAnotherDevice();
              setLoading(false);
              return;
            }
            setActiveSingleSessionToken(check.token);
            applyFirebaseSession(freshUser, fbSession, false, null);
            setLoading(false);
          } catch {
            if (!active) return;
            activePortalRef.current = null;
            setUser(null);
            setCustomSession(null);
            setVerificationStatus(null);
            setLoading(false);
          }
        })();
        return;
      }

      // Fluxo ADM
      setUser(fbUser);
      const lastPortal = readLastFirebasePortal();
      const isPortalAllowedForAutoRestore =
        lastPortal === 'ADM' ||
        lastPortal === null ||
        emailNorm === 'beto.maced@gmail.com';
      if (!isPortalAllowedForAutoRestore || !emailNorm) {
        setCustomSession(null);
        setVerificationStatus(null);
        setLoading(false);
        return;
      }

      void (async () => {
        try {

            if (targetPortal === 'ADM') {
              if (isPortalScopedAuthEmail(emailNorm)) {
                activePortalRef.current = null;
                setCustomSession(null);
                setVerificationStatus(null);
                setLoading(false);
                return;
              }
              const isAdm = await isRegisteredAdmInFirestore(
                fbUser.uid,
                emailNorm
              );
              if (!active) return;
              if (isAdm) {
                const fbSession = buildFirebasePortalSession(fbUser, 'ADM');
                const check = await verifyRestoredSingleDeviceSession({
                  portal: 'ADM',
                  uid: fbUser.uid,
                  targetId: fbSession.targetId,
                  isSocio: fbSession.isSocio,
                });
                if (!active) return;
                if (!check.valid) {
                  await forceDisconnectDueToAnotherDevice();
                  setLoading(false);
                  return;
                }
                setActiveSingleSessionToken(check.token);
                applyFirebaseSession(fbUser, fbSession, false, null);
                setLoading(false);
                return;
              }
              const staff = await findAdmStaffByEmail(emailNorm);
              if (!active) return;
              if (staff) {
                const fbSession = buildFirebasePortalSession(fbUser, 'ADM', {
                  targetId: staff.id > 0 ? staff.id : null,
                  nome: staff.nome,
                  isAdmin: staff.isAdmin,
                  isSocio: staff.isSocio,
                  canManageMaintenance: staff.isAdmin,
                  cidadeTravada: staff.cidadeTravada,
                  permissoes: staff.permissoes,
                });
                const check = await verifyRestoredSingleDeviceSession({
                  portal: 'ADM',
                  uid: fbUser.uid,
                  targetId: fbSession.targetId,
                  isSocio: fbSession.isSocio,
                });
                if (!active) return;
                if (!check.valid) {
                  await forceDisconnectDueToAnotherDevice();
                  setLoading(false);
                  return;
                }
                setActiveSingleSessionToken(check.token);
                applyFirebaseSession(fbUser, fbSession, false, null);
                setLoading(false);
                return;
              }
              activePortalRef.current = null;
              setCustomSession(null);
              setVerificationStatus(null);
              setLoading(false);
              return;
            }
          } catch {
            if (!active) return;
            activePortalRef.current = null;
            setCustomSession(null);
            setVerificationStatus(null);
            setLoading(false);
          }
        })();
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [portalScope, applyFirebaseSession, forceDisconnectDueToAnotherDevice]);

  // Monitoramento em tempo real: se a mesma conta logar em outro dispositivo, desloga este imediatamente
  // (Exceto LOJA, que pode ficar logada em vários dispositivos ao mesmo tempo)
  useEffect(() => {
    const uid = user?.uid ?? '';
    const portal = customSession?.portal ?? null;
    const targetId = customSession?.targetId ?? null;
    const isSocio = Boolean(customSession?.isSocio);
    if (!uid || !portal || portal === 'LOJA' || !activeSingleSessionToken) {
      return;
    }

    const unsubscribe = subscribeSingleDeviceSession(
      { portal, uid, targetId, isSocio },
      activeSingleSessionToken,
      () => {
        void forceDisconnectDueToAnotherDevice();
      }
    );

    return () => {
      unsubscribe();
    };
  }, [
    user?.uid,
    customSession?.portal,
    customSession?.targetId,
    customSession?.isSocio,
    activeSingleSessionToken,
    forceDisconnectDueToAnotherDevice,
  ]);

  const signIn = useCallback(async (): Promise<User | null> => {
    setAuthError(null);
    try {
      const cred = await authenticateWithGoogleInApp();
      setUser(cred.user);
      return cred.user;
    } catch (err: unknown) {
      setAuthError(translateFirebaseError(err));
      return null;
    }
  }, []);

  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<User | null> => {
      setAuthError(null);
      try {
        const cleanEmail = email.trim().toLowerCase();
        const cred = await withAuthNetworkRetry(() =>
          signInWithEmailAndPassword(auth, cleanEmail, password)
        );
        await cred.user.reload();
        if (!cred.user.emailVerified) {
          const sendRes = await sendFirebaseEmailVerificationLink(cred.user);
          await firebaseSignOut(auth).catch(() => {});
          setUser(null);
          setCustomSession(null);
          setVerificationStatus(null);
          setAuthError('Confirme seu email antes de entrar.');
          setUnverifiedEmailBlock({
            email: cleanEmail,
            portal: portalScopeRef.current,
            message: 'Confirme seu email antes de entrar',
            sent: sendRes.ok,
            sendError: sendRes.ok ? undefined : sendRes.error,
          });
          return null;
        }
        setUser(cred.user);
        return cred.user;
      } catch (err: unknown) {
        setAuthError(translateFirebaseError(err));
        return null;
      }
    },
    []
  );

  const signUpWithEmail = useCallback(
    async (
      email: string,
      password: string,
      displayName: string
    ): Promise<User | null> => {
      setAuthError(null);
      try {
        const cleanEmail = email.trim().toLowerCase();
        const cred = await withAuthNetworkRetry(() =>
          createUserWithEmailAndPassword(auth, cleanEmail, password)
        );
        if (displayName.trim()) {
          await updateProfile(cred.user, {
            displayName: displayName.trim(),
          }).catch(() => {});
        }
        const sendRes = await sendFirebaseEmailVerificationLink(cred.user);
        await firebaseSignOut(auth).catch(() => {});
        setUser(null);
        setCustomSession(null);
        setVerificationStatus(null);
        setUnverifiedEmailBlock({
          email: cleanEmail,
          portal: portalScopeRef.current,
          message: 'Verifique seu email e clique no link para confirmar',
          sent: sendRes.ok,
          sendError: sendRes.ok ? undefined : sendRes.error,
        });
        return null;
      } catch (err: unknown) {
        setAuthError(translateFirebaseError(err));
        return null;
      }
    },
    []
  );

  const portalLogin = useCallback(
    async (payload: {
      portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
      identifier: string;
      password: string;
      admSubMode?: 'ADMINISTRATIVO' | 'COLABORADOR';
      skipAutoResend?: boolean;
    }): Promise<CustomPortalSessionInfo | null> => {
      setAuthError(null);
      const cleanEmail = String(payload.identifier ?? '').trim().toLowerCase();
      if (!cleanEmail || !cleanEmail.includes('@')) {
        setAuthError('Informe um endereço de e-mail válido.');
        return null;
      }

      // Verifica se a conta está bloqueada após 3 erros seguidos de senha (15 min no ADM, 5 min nos demais)
      const lockoutMinutes = getAccountLockoutMinutes(payload.portal);
      const activeLock = await checkAccountLockoutWithRemote(
        payload.portal,
        cleanEmail
      );
      if (activeLock.locked && activeLock.remainingMs > 0) {
        setAuthError(
          payload.portal === 'ADM'
            ? `Acesso bloqueado por ${lockoutMinutes} minutos devido a 3 tentativas de senha incorreta. Tente novamente em ${formatLockoutCountdown(activeLock.remainingMs)}.`
            : `Conta inativa por ${lockoutMinutes} minutos devido a 3 erros seguidos de senha. Tente novamente em ${formatLockoutCountdown(activeLock.remainingMs)}.`
        );
        return null;
      }

      // Login 100% sincronizado com Firebase Auth — suporta e-mail real e alias exclusivo do portal
      setSuppressAutoSessionRestore(true);
      try {
        const scopedPortalForLogin: ScopedAccountPortal | null =
          payload.portal === 'CLIENTE' ||
          payload.portal === 'LOJA' ||
          payload.portal === 'ENTREGADOR'
            ? payload.portal
            : null;

        let cred: UserCredential;
        try {
          cred = await withAuthNetworkRetry(() =>
            signInWithEmailAndPassword(auth, cleanEmail, payload.password)
          );
        } catch (primaryErr: unknown) {
          const primaryCode = getFirebaseErrorCode(primaryErr);
          const shouldTryScopedAlias =
            scopedPortalForLogin !== null &&
            (primaryCode === 'auth/invalid-credential' ||
              primaryCode === 'auth/wrong-password' ||
              primaryCode === 'auth/user-not-found');
          if (!shouldTryScopedAlias) {
            throw primaryErr;
          }
          const scopedAlias = buildPortalScopedAuthEmail(
            cleanEmail,
            scopedPortalForLogin
          );
          cred = await withAuthNetworkRetry(() =>
            signInWithEmailAndPassword(auth, scopedAlias, payload.password)
          );
        }
        const fbUser = cred.user;
        let loginReloadOk = false;
        try {
          await fbUser.reload();
          loginReloadOk = true;
        } catch (reloadErr) {
          console.error(
            '[BTMFood Auth] Falha no user.reload() durante login:',
            reloadErr
          );
        }
        const refreshedUser = auth.currentUser || fbUser;
        const loggedAuthEmail = (refreshedUser.email || '').trim().toLowerCase();
        const isSyntheticAliasLogin = isPortalScopedAuthEmail(loggedAuthEmail);

        // Regra final de verificação:
        // - ENTREGADOR: verifica TODA VEZ que loga (exige reload() + emailVerified === true; se false, signOut imediato).
        // - CLIENTE e LOJA: verifica só no cadastro; uma vez emailVerified === true no Firebase, login normal sem pedir de novo.
        const isLoginEmailVerified =
          scopedPortalForLogin === 'ENTREGADOR'
            ? Boolean(loginReloadOk && refreshedUser.emailVerified === true)
            : Boolean(refreshedUser.emailVerified === true);

        if (scopedPortalForLogin && !isLoginEmailVerified) {
          let resentOk = false;
          let sendErrorMsg: string | null = null;
          if (!isSyntheticAliasLogin && !payload.skipAutoResend) {
            const sendRes = await sendFirebaseEmailVerificationLink(refreshedUser);
            if (sendRes.ok) {
              resentOk = true;
            } else {
              sendErrorMsg = sendRes.error;
            }
          }
          // Guarda credenciais SOMENTE em memória para permitir "Reenviar link" e "Já cliquei no link" sem salvar sessão
          pendingUnverifiedCredsRef.current = {
            email: cleanEmail,
            authEmail: loggedAuthEmail || cleanEmail,
            password: payload.password,
            portal: payload.portal,
          };
          // Faz logout automático IMEDIATAMENTE e limpa qualquer sessão/storage
          await firebaseSignOut(auth).catch(() => {});
          clearStaleBrowserSessionData();
          activePortalRef.current = null;
          sessionTokenRef.current = null;
          persistSessionToken(null, payload.portal);
          clearAllLocalSingleSessionTokens();
          writeLastFirebasePortal(null);
          writeCachedVerificationStatus(null);
          setActiveSingleSessionToken(null);
          setUser(null);
          setCustomSession(null);
          setVerificationStatus(null);
          setAuthError('Confirme seu email antes de entrar');
          setUnverifiedEmailBlock({
            email: cleanEmail,
            portal: payload.portal,
            message: 'Confirme seu email antes de entrar',
            sent: resentOk,
            sendError: sendErrorMsg,
          });
          return null;
        }

        pendingUnverifiedCredsRef.current = null;
        setUnverifiedEmailBlock(null);

        let sessionOverrides: Partial<CustomPortalSessionInfo> = {
          email: cleanEmail,
          nome: fbUser.displayName || cleanEmail.split('@')[0],
          emailVerificado:
            payload.portal === 'ADM' ? true : Boolean(fbUser.emailVerified),
        };

        if (scopedPortalForLogin) {
          // Carrega metadados do perfil neste portal (usando sempre o e-mail real na sessão)
          const profile = await findPortalTargetByEmail(
            scopedPortalForLogin,
            cleanEmail
          ).catch(() => null);
          if (profile) {
            if (profile.emailVerificado === false && fbUser.emailVerified) {
              void markPortalEmailVerifiedInFirestore(
                scopedPortalForLogin,
                profile.id
              );
            }
            sessionOverrides = {
              targetId: profile.id,
              email: profile.email || cleanEmail,
              nome:
                profile.nome ||
                fbUser.displayName ||
                cleanEmail.split('@')[0],
              emailVerificado: Boolean(fbUser.emailVerified),
            };
          }
        } else if (
          payload.portal === 'ADM' &&
          payload.admSubMode === 'COLABORADOR'
        ) {
          const staff = await findAdmStaffByEmail(cleanEmail);
          if (!staff) {
            await firebaseSignOut(auth).catch(() => {});
            activePortalRef.current = null;
            setUser(null);
            setCustomSession(null);
            setVerificationStatus(null);
            setAuthError(
              'Esta conta não está cadastrada como Colaborador ou Sócio ativo. Se você é administrador, selecione "Sou Administrativo".'
            );
            return null;
          }
          sessionOverrides = {
            targetId: staff.id > 0 ? staff.id : null,
            nome: staff.nome,
            isAdmin: staff.isAdmin,
            isSocio: staff.isSocio,
            canManageMaintenance: staff.isAdmin,
            cidadeTravada: staff.cidadeTravada,
            permissoes: staff.permissoes,
            emailVerificado: true,
          };
        } else if (payload.portal === 'ADM') {
          const isAdm = await isRegisteredAdmInFirestore(
            fbUser.uid,
            cleanEmail
          );
          if (!isAdm) {
            await firebaseSignOut(auth).catch(() => {});
            activePortalRef.current = null;
            setUser(null);
            setCustomSession(null);
            setVerificationStatus(null);
            setAuthError(
              'Este e-mail não possui permissão de Administrador no BTMFood.'
            );
            return null;
          }
        }

        clearForcedPasswordResetState(cleanEmail);
        clearFailedAttemptsForEmail(cleanEmail);
        void clearAccountLockout(payload.portal, cleanEmail);
        wrongPasswordCountRef.current = 0;

        const fbSession = buildFirebasePortalSession(
          fbUser,
          payload.portal,
          sessionOverrides
        );
        if (payload.portal === 'ADM' && payload.admSubMode !== 'COLABORADOR') {
          void registerAdmInFirestore({
            uid: fbUser.uid,
            email: cleanEmail,
            nome: fbSession.nome,
          });
        }
        if (payload.portal === 'LOJA') {
          writeLocalSingleSessionToken('LOJA', null);
          setActiveSingleSessionToken(null);
        } else {
          const claimedToken = await claimSingleDeviceSession({
            portal: payload.portal,
            uid: fbUser.uid,
            targetId: fbSession.targetId,
            isSocio: fbSession.isSocio,
          });
          setActiveSingleSessionToken(claimedToken);
        }
        applyFirebaseSession(fbUser, fbSession, false, null);
        return fbSession;
      } catch (err: unknown) {
        const fbCode = getFirebaseErrorCode(err);
        const lockoutMinutes = getAccountLockoutMinutes(payload.portal);
        if (
          fbCode === 'auth/invalid-credential' ||
          fbCode === 'auth/wrong-password' ||
          (payload.portal === 'ADM' && fbCode === 'auth/user-not-found')
        ) {
          const failureStatus = await recordAccountPasswordFailure(
            payload.portal,
            cleanEmail
          );
          if (failureStatus.locked) {
            setAuthError(
              payload.portal === 'ADM'
                ? `Você errou a senha 3 vezes seguidas. Por segurança, o acesso foi bloqueado por ${lockoutMinutes} minutos. Tente novamente em ${formatLockoutCountdown(failureStatus.remainingMs)}.`
                : `Você errou a senha 3 vezes seguidas. Sua conta ficou inativa por ${lockoutMinutes} minutos. Tente novamente em ${formatLockoutCountdown(failureStatus.remainingMs)}.`
            );
          } else if (failureStatus.remainingAttempts === 1) {
            setAuthError(
              `E-mail ou senha incorretos. Atenção: resta apenas 1 tentativa antes do bloqueio de ${lockoutMinutes} minutos.`
            );
          } else {
            setAuthError(
              `E-mail ou senha incorretos. Restam ${failureStatus.remainingAttempts} tentativas antes do bloqueio de ${lockoutMinutes} minutos.`
            );
          }
          return null;
        }
        setAuthError(translateFirebaseError(err));
        return null;
      } finally {
        setSuppressAutoSessionRestore(false);
      }
    },
    [applyFirebaseSession]
  );

  const portalGoogleLogin = useCallback(
    async (payload: {
      portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
      admSubMode?: 'ADMINISTRATIVO' | 'COLABORADOR';
    }): Promise<{
      session: CustomPortalSessionInfo | null;
      requiresSignup?: boolean;
      email?: string;
      nome?: string;
      message?: string;
    }> => {
      setAuthError(null);
      setSuppressAutoSessionRestore(true);
      try {
        const cred = await authenticateWithGoogleInApp(payload.portal);
        const fbUser = cred.user;
        const isNewAuthUser = Boolean(getAdditionalUserInfo(cred)?.isNewUser);
        const googleEmail = String(fbUser.email ?? '').trim().toLowerCase();
        if (!googleEmail || !googleEmail.includes('@')) {
          if (isNewAuthUser) {
            await fbUser.delete().catch(() => {});
          }
          await firebaseSignOut(auth).catch(() => {});
          const msg =
            'Não foi possível obter o e-mail da sua conta Google. Tente novamente.';
          setAuthError(msg);
          return { session: null, message: msg };
        }

        // Respeita bloqueio temporário após 3 erros seguidos de senha (15 min no ADM, 5 min nos demais)
        const googleLockoutMinutes = getAccountLockoutMinutes(payload.portal);
        const activeGoogleLock = await checkAccountLockoutWithRemote(
          payload.portal,
          googleEmail
        );
        if (activeGoogleLock.locked && activeGoogleLock.remainingMs > 0) {
          await firebaseSignOut(auth).catch(() => {});
          const msg =
            payload.portal === 'ADM'
              ? `Acesso bloqueado por ${googleLockoutMinutes} minutos devido a 3 tentativas de senha incorreta. Tente novamente em ${formatLockoutCountdown(activeGoogleLock.remainingMs)}.`
              : `Conta inativa por ${googleLockoutMinutes} minutos devido a 3 erros seguidos de senha. Tente novamente em ${formatLockoutCountdown(activeGoogleLock.remainingMs)}.`;
          setAuthError(msg);
          return { session: null, message: msg };
        }

        const displayName =
          String(fbUser.displayName ?? '').trim() || googleEmail.split('@')[0];
        const scopedPortal: ScopedAccountPortal | null =
          payload.portal === 'CLIENTE' ||
          payload.portal === 'ENTREGADOR' ||
          payload.portal === 'LOJA'
            ? payload.portal
            : null;

        let sessionOverrides: Partial<CustomPortalSessionInfo> = {};

        if (scopedPortal) {
          // Regra: verifica se o e-mail já existe cadastrado no banco de dados.
          // NUNCA cria conta automática vazia pelo Google.
          const resolvedTarget = await findPortalTargetByEmail(
            scopedPortal,
            googleEmail
          );
          if (!resolvedTarget) {
            if (isNewAuthUser) {
              // Remove usuário recém-criado automaticamente pelo provedor Google no Firebase Auth
              // para não deixar conta vazia nem travar o cadastro com e-mail e senha logo em seguida.
              await fbUser.delete().catch(() => {});
            }
            await firebaseSignOut(auth).catch(() => {});
            activePortalRef.current = null;
            setUser(null);
            setCustomSession(null);
            setVerificationStatus(null);
            const msg =
              'Você ainda não tem cadastro. Crie sua conta primeiro.';
            setAuthError(msg);
            return {
              session: null,
              requiresSignup: true,
              email: googleEmail,
              nome: displayName,
              message: msg,
            };
          }

          let googleReloadOk = true;
          try {
            await fbUser.reload();
          } catch (reloadErr) {
            googleReloadOk = false;
            console.error(
              '[Firebase Auth] Falha ao recarregar usuário Google no servidor:',
              reloadErr
            );
          }
          const freshGoogleUser = auth.currentUser ?? fbUser;
          if (!googleReloadOk || freshGoogleUser.emailVerified !== true) {
            let sent = false;
            let sendError: string | undefined;
            const sendRes = await sendFirebaseEmailVerificationLink(freshGoogleUser);
            if (sendRes.ok) {
              sent = true;
            } else {
              sendError = sendRes.error;
            }
            await firebaseSignOut(auth).catch(() => {});
            clearStaleBrowserSessionData();
            persistSessionToken(null);
            clearAllLocalSingleSessionTokens();
            writeLastFirebasePortal(null);
            writeCachedVerificationStatus(null);
            activePortalRef.current = null;
            setUser(null);
            setCustomSession(null);
            setVerificationStatus(null);
            setAuthError('Confirme seu email antes de entrar.');
            setUnverifiedEmailBlock({
              email: resolvedTarget.email || googleEmail,
              portal: scopedPortal,
              message: 'Confirme seu email antes de entrar',
              sent,
              sendError,
            });
            return { session: null, message: 'Confirme seu email antes de entrar.' };
          }

          sessionOverrides = {
            targetId: resolvedTarget.id,
            email: resolvedTarget.email || googleEmail,
            nome: resolvedTarget.nome || displayName,
            emailVerificado: Boolean(fbUser.emailVerified),
          };
        } else if (
          payload.portal === 'ADM' &&
          payload.admSubMode === 'COLABORADOR'
        ) {
          const staff = await findAdmStaffByEmail(googleEmail);
          if (!staff) {
            if (isNewAuthUser) {
              await fbUser.delete().catch(() => {});
            }
            await firebaseSignOut(auth).catch(() => {});
            activePortalRef.current = null;
            setUser(null);
            setCustomSession(null);
            setVerificationStatus(null);
            const msg =
              'Esta conta Google não está cadastrada como Colaborador ou Sócio ativo.';
            setAuthError(msg);
            return { session: null, message: msg };
          }
          sessionOverrides = {
            targetId: staff.id > 0 ? staff.id : null,
            nome: staff.nome,
            isAdmin: staff.isAdmin,
            isSocio: staff.isSocio,
            canManageMaintenance: staff.isAdmin,
            cidadeTravada: staff.cidadeTravada,
            permissoes: staff.permissoes,
            emailVerificado: true,
          };
        } else if (payload.portal === 'ADM') {
          const isAdm = await isRegisteredAdmInFirestore(
            fbUser.uid,
            googleEmail
          );
          if (!isAdm) {
            if (isNewAuthUser) {
              await fbUser.delete().catch(() => {});
            }
            await firebaseSignOut(auth).catch(() => {});
            activePortalRef.current = null;
            setUser(null);
            setCustomSession(null);
            setVerificationStatus(null);
            const msg =
              'Esta conta Google não possui permissão de Administrador no BTMFood.';
            setAuthError(msg);
            return { session: null, message: msg };
          }
          sessionOverrides = {
            emailVerificado: true,
          };
        }

        clearForcedPasswordResetState(googleEmail);
        clearFailedAttemptsForEmail(googleEmail);
        void clearAccountLockout(payload.portal, googleEmail);
        wrongPasswordCountRef.current = 0;

        const fbSession = buildFirebasePortalSession(
          fbUser,
          payload.portal,
          sessionOverrides
        );
        void recordRegisteredAccountEmail(googleEmail, payload.portal);
        if (payload.portal === 'LOJA') {
          writeLocalSingleSessionToken('LOJA', null);
          setActiveSingleSessionToken(null);
        } else {
          const claimedToken = await claimSingleDeviceSession({
            portal: payload.portal,
            uid: fbUser.uid,
            targetId: fbSession.targetId,
            isSocio: fbSession.isSocio,
          });
          setActiveSingleSessionToken(claimedToken);
        }
        applyFirebaseSession(fbUser, fbSession, false, null);
        return { session: fbSession };
      } catch (err: unknown) {
        const msg = translateFirebaseError(err);
        setAuthError(msg);
        return { session: null, message: msg };
      } finally {
        setSuppressAutoSessionRestore(false);
      }
    },
    [applyFirebaseSession]
  );

  const applyCustomPortalSession = useCallback(
    (
      session: CustomPortalSessionInfo,
      smtpConfigured = false,
      token?: string | null
    ) => {
      if (
        session.portal !== 'ADM' &&
        (!auth.currentUser || auth.currentUser.emailVerified !== true)
      ) {
        console.warn(
          '[BTMFood Auth] applyCustomPortalSession bloqueado: e-mail não verificado no Firebase.'
        );
        void firebaseSignOut(auth).catch(() => {});
        clearStaleBrowserSessionData();
        activePortalRef.current = null;
        persistSessionToken(null, session.portal);
        writeLastFirebasePortal(null);
        setUser(null);
        setCustomSession(null);
        setVerificationStatus(null);
        return;
      }
      setAuthError(null);
      clearStaleBrowserSessionData();
      activePortalRef.current = session.portal;
      writeLastFirebasePortal(session.portal);
      if (typeof token === 'string' && token.trim()) {
        persistSessionToken(token, session.portal);
      }
      setCustomSession(session);
      const statusObj: AuthVerificationStatus = {
        uid: auth.currentUser?.uid || `portal:${session.portal}:${session.targetId ?? session.email}`,
        email: session.email,
        emailVerificado: session.emailVerificado,
        portal: session.portal,
        smtpConfigured: Boolean(smtpConfigured),
        customSession: session,
      };
      setVerificationStatus(statusObj);
      writeCachedVerificationStatus(null);
    },
    [persistSessionToken]
  );

  const createFirstAdmAccount = useCallback(
    async (payload: {
      email: string;
      password: string;
      dataNascimento?: string;
    }): Promise<{
      ok: boolean;
      session?: CustomPortalSessionInfo | null;
      alreadyExists?: boolean;
      error?: string;
    }> => {
      setAuthError(null);
      const cleanEmail = payload.email.trim().toLowerCase();
      let fbUser: User | null = null;
      try {
        const cred = await withAuthNetworkRetry(() =>
          createUserWithEmailAndPassword(
            auth,
            cleanEmail,
            payload.password
          )
        );
        fbUser = cred.user;
        await updateProfile(cred.user, {
          displayName: 'Administrador BTMFood',
        }).catch(() => {});
      } catch (err: unknown) {
        const fbCode = getFirebaseErrorCode(err);
        if (fbCode === 'auth/email-already-in-use') {
          const msg =
            'Este e-mail já possui uma conta cadastrada no Firebase. Faça login ou clique em ESQUECI A SENHA.';
          setAuthError(msg);
          return { ok: false, alreadyExists: true, error: msg };
        }
        const msg = translateFirebaseError(err);
        setAuthError(msg);
        return { ok: false, error: msg };
      }

      await registerAdmInFirestore({
        uid: fbUser.uid,
        email: cleanEmail,
        nome: 'Administrador BTMFood',
      });
      void recordRegisteredAccountEmail(cleanEmail, 'ADM');
      const initialAdmHash = await hashPasswordForHistory(
        cleanEmail,
        payload.password
      );
      await savePasswordHashToFirestore(fbUser.uid, cleanEmail, initialAdmHash);
      await setUserPasswordResetRequiredFirestore(fbUser.uid, cleanEmail, false);
      clearForcedPasswordResetState(cleanEmail);

      const fbSession = buildFirebasePortalSession(fbUser, 'ADM', {
        email: cleanEmail,
        nome: 'Administrador BTMFood',
        isAdmin: true,
        canManageMaintenance: true,
        emailVerificado: true,
      });
      const claimedToken = await claimSingleDeviceSession({
        portal: 'ADM',
        uid: fbUser.uid,
        targetId: fbSession.targetId,
        isSocio: fbSession.isSocio,
      });
      setActiveSingleSessionToken(claimedToken);
      applyFirebaseSession(fbUser, fbSession, false, null);
      return { ok: true, session: fbSession };
    },
    [applyFirebaseSession]
  );

  const portalSignup = useCallback(
    async (payload: Record<string, unknown>) => {
      setAuthError(null);
      const portalRaw = String(payload?.portal ?? 'CLIENTE').toUpperCase();
      const portal: PortalType =
        portalRaw === 'LOJA' ||
        portalRaw === 'ENTREGADOR' ||
        portalRaw === 'ADM'
          ? portalRaw
          : 'CLIENTE';
      const email = String(payload?.email ?? '').trim().toLowerCase();
      const password = String(payload?.password ?? '');
      const nome = String(payload?.nome ?? '').trim();

      if (!email || !email.includes('@')) {
        setAuthError('Informe um endereço de e-mail válido.');
        return null;
      }
      if (!password) {
        setAuthError('Informe uma senha válida.');
        return null;
      }

      const scopedPortal: ScopedAccountPortal | null =
        portal === 'CLIENTE' || portal === 'LOJA' || portal === 'ENTREGADOR'
          ? portal
          : null;
      const cpfOrDoc =
        portal === 'LOJA'
          ? String(payload?.documento ?? '')
          : String(payload?.cpf ?? '');

      setSuppressAutoSessionRestore(true);
      try {
        // 0. Verifica duplicidade APENAS dentro do app atual (nunca bloqueia por existir em outro app)
        if (scopedPortal) {
          const preDup = await checkDuplicateInPortalCollection({
            portal: scopedPortal,
            email,
            cpfOrDoc,
          });
          if (preDup.duplicate) {
            const dupMsg =
              preDup.message ||
              `Este e-mail já está cadastrado no ${getPortalLabel(scopedPortal)}.`;
            setAuthError(dupMsg);
            return {
              session: null,
              email,
              errorCode: preDup.code,
              error: dupMsg,
            };
          }
        }

        // 1. Cria/obtém credencial no Firebase Auth permitindo o MESMO e-mail em Cliente, Entregador e Loja.
        // Se o e-mail já existir no Firebase Auth por causa de outro app, tenta autenticar ou cria alias exclusivo do app atual.
        let fbUser: User | null = null;
        let authEmailUsed = email;
        let createdNewAuthUser = false;

        try {
          const cred = await withAuthNetworkRetry(() =>
            createUserWithEmailAndPassword(auth, email, password)
          );
          fbUser = cred.user;
          authEmailUsed = email;
          createdNewAuthUser = true;
        } catch (err: unknown) {
          const fbCode = getFirebaseErrorCode(err);
          if (fbCode !== 'auth/email-already-in-use' || !scopedPortal) {
            setAuthError(translateFirebaseError(err));
            return null;
          }

          // O e-mail já existe no Firebase Auth (por ex: conta já criada em Cliente, Loja ou Google).
          // Primeiro tenta entrar com a mesma senha no e-mail principal.
          try {
            const signInCred = await withAuthNetworkRetry(() =>
              signInWithEmailAndPassword(auth, email, password)
            );
            fbUser = signInCred.user;
            authEmailUsed = email;
            createdNewAuthUser = false;
          } catch {
            // Senha diferente ou conta principal criada via Google em outro app:
            // cria uma credencial separada exclusiva para o portal atual sem conflitar com os outros apps.
            const scopedAlias = buildPortalScopedAuthEmail(email, scopedPortal);
            try {
              const aliasCred = await withAuthNetworkRetry(() =>
                createUserWithEmailAndPassword(auth, scopedAlias, password)
              );
              fbUser = aliasCred.user;
              authEmailUsed = scopedAlias;
              createdNewAuthUser = true;
            } catch (aliasErr: unknown) {
              const aliasCode = getFirebaseErrorCode(aliasErr);
              if (aliasCode === 'auth/email-already-in-use') {
                // Tenta autenticar no alias caso um cadastro anterior deste mesmo portal tenha sido interrompido antes de salvar no Firestore
                try {
                  const aliasSignIn = await withAuthNetworkRetry(() =>
                    signInWithEmailAndPassword(auth, scopedAlias, password)
                  );
                  fbUser = aliasSignIn.user;
                  authEmailUsed = scopedAlias;
                  createdNewAuthUser = false;
                } catch {
                  const appLabel = getPortalLabel(scopedPortal);
                  const dupMsg = `Este e-mail já possui uma conta cadastrada no ${appLabel}. Faça login ou clique em Esqueci a senha.`;
                  setAuthError(dupMsg);
                  return {
                    session: null,
                    email,
                    errorCode: 'EMAIL_ALREADY_EXISTS_IN_APP',
                    error: dupMsg,
                  };
                }
              } else {
                setAuthError(translateFirebaseError(aliasErr));
                return null;
              }
            }
          }
        }

        // 2. Já autenticado no Firebase Auth, valida duplicidade SOMENTE na coleção do app atual
        // (garante que 1 pessoa possa ter 1 Cliente + 1 Entregador + 1 Loja com o mesmo e-mail, mas não 2 contas no mesmo app).
        if (scopedPortal) {
          const postDup = await checkDuplicateInPortalCollection({
            portal: scopedPortal,
            email,
            cpfOrDoc,
          });
          if (postDup.duplicate) {
            if (createdNewAuthUser) {
              await fbUser.delete().catch(() => {});
            }
            await firebaseSignOut(auth).catch(() => {});
            const dupMsg =
              postDup.message ||
              `Este e-mail já está cadastrado no ${getPortalLabel(scopedPortal)}.`;
            setAuthError(dupMsg);
            return {
              session: null,
              email,
              errorCode: postDup.code,
              error: dupMsg,
            };
          }
        }

        if (nome && createdNewAuthUser) {
          await updateProfile(fbUser, { displayName: nome }).catch(() => {});
        }
        clearForcedPasswordResetState(email);

        await fbUser.reload().catch(() => {});
        const isSyntheticAliasSignup = isPortalScopedAuthEmail(authEmailUsed);
        const needsFirebaseVerification = !fbUser.emailVerified;
        const initialEmailVerified = Boolean(fbUser.emailVerified);

        // 3. Salva o novo perfil no Firestore na coleção exclusiva do app atual, sempre guardando o e-mail real + authEmail usado
        let createdTargetId: number | null = null;
        try {
          if (portal === 'CLIENTE') {
            const created = await executeFirestoreApi<{ id?: number }>(
              '/api/clientes',
              {
                method: 'POST',
                body: JSON.stringify({
                  ...payload,
                  uid: fbUser.uid,
                  email,
                  authEmail: authEmailUsed,
                  nome,
                  emailVerificado: initialEmailVerified,
                }),
              }
            );
            createdTargetId =
              typeof created?.id === 'number' ? created.id : null;
          } else if (portal === 'LOJA') {
            const created = await executeFirestoreApi<{ id?: number }>(
              '/api/lojas',
              {
                method: 'POST',
                body: JSON.stringify({
                  ...payload,
                  uid: fbUser.uid,
                  email,
                  authEmail: authEmailUsed,
                  nome,
                  emailVerificado: initialEmailVerified,
                }),
              }
            );
            createdTargetId =
              typeof created?.id === 'number' ? created.id : null;
          } else if (portal === 'ENTREGADOR') {
            const created = await executeFirestoreApi<{ id?: number }>(
              '/api/entregadores',
              {
                method: 'POST',
                body: JSON.stringify({
                  ...payload,
                  uid: fbUser.uid,
                  email,
                  authEmail: authEmailUsed,
                  nome,
                  emailVerificado: initialEmailVerified,
                }),
              }
            );
            createdTargetId =
              typeof created?.id === 'number' ? created.id : null;
          }
        } catch (err: unknown) {
          if (createdNewAuthUser) {
            await fbUser.delete().catch(() => {});
          }
          await firebaseSignOut(auth).catch(() => {});
          const msg =
            err instanceof Error && err.message
              ? err.message
              : 'Não foi possível salvar seu cadastro. Tente novamente.';
          setAuthError(msg);
          return {
            session: null,
            email,
            errorCode: 'SIGNUP_SAVE_FAILED',
            error: msg,
          };
        }

        // 4. Envia link de verificação real pelo Firebase Authentication (sem SMTP, sem backend Node)
        let verificationSent = false;
        let verificationSendError: string | undefined;
        if (needsFirebaseVerification) {
          if (isSyntheticAliasSignup) {
            verificationSendError = `Confirme seu email antes de entrar. Para receber o link de verificação do Firebase em ${email}, use a mesma senha da sua conta principal neste e-mail.`;
          } else {
            const sendRes = await sendFirebaseEmailVerificationLink(fbUser);
            if (sendRes.ok) {
              verificationSent = true;
            } else {
              verificationSendError = sendRes.error;
            }
          }
        }

        void recordRegisteredAccountEmail(email, portal);

        // BLOQUEIO OBRIGATÓRIO APÓS CADASTRO:
        // Se emailVerified !== true no Firebase, faz signOut() IMEDIATO, não salva sessão e mostra a tela de verificação!
        if (scopedPortal && fbUser.emailVerified !== true) {
          pendingUnverifiedCredsRef.current = {
            email,
            authEmail: authEmailUsed,
            password,
            portal,
          };
          await firebaseSignOut(auth).catch(() => {});
          clearStaleBrowserSessionData();
          activePortalRef.current = null;
          sessionTokenRef.current = null;
          persistSessionToken(null, portal);
          clearAllLocalSingleSessionTokens();
          writeLastFirebasePortal(null);
          writeCachedVerificationStatus(null);
          setActiveSingleSessionToken(null);
          setUser(null);
          setCustomSession(null);
          setVerificationStatus(null);
          setAuthError(null);
          setUnverifiedEmailBlock({
            email,
            portal,
            message: 'Verifique seu email e clique no link para confirmar',
            sent: verificationSent,
            sendError: verificationSendError,
          });
          return {
            session: null,
            email,
            targetId: createdTargetId,
            smtpConfigured: false,
            sent: verificationSent,
            needsEmailVerification: true,
            error: verificationSendError,
          };
        }

        const fbSession = buildFirebasePortalSession(fbUser, portal, {
          targetId: createdTargetId,
          email,
          nome: nome || fbUser.displayName || email.split('@')[0],
          emailVerificado: Boolean(fbUser.emailVerified),
        });
        if (portal === 'LOJA') {
          writeLocalSingleSessionToken('LOJA', null);
          setActiveSingleSessionToken(null);
        } else {
          const claimedToken = await claimSingleDeviceSession({
            portal,
            uid: fbUser.uid,
            targetId: fbSession.targetId,
            isSocio: fbSession.isSocio,
          });
          setActiveSingleSessionToken(claimedToken);
        }
        applyFirebaseSession(fbUser, fbSession, false, null);
        return {
          session: fbSession,
          email,
          targetId: createdTargetId,
          smtpConfigured: false,
          sent: verificationSent,
          needsEmailVerification: false,
          error: verificationSendError,
        };
      } finally {
        setSuppressAutoSessionRestore(false);
      }
    },
    [applyFirebaseSession, persistSessionToken]
  );

  const sendPasswordReset = useCallback(
    async (email: string, _portal?: AccountPortalKind): Promise<boolean> => {
      setAuthError(null);
      const cleanEmail = String(email ?? '').trim().toLowerCase();
      if (!cleanEmail || !cleanEmail.includes('@')) {
        setAuthError('Informe um endereço de e-mail válido.');
        return false;
      }
      try {
        // Recuperação 100% pelo Firebase Auth (sendPasswordResetEmail) para Cliente, Loja, Entregador e ADM
        await withAuthNetworkRetry(() =>
          sendPasswordResetEmail(auth, cleanEmail)
        );
        markForcedResetEmailSent(cleanEmail);
        return true;
      } catch (err: unknown) {
        console.error('[Firebase Auth] Falha em sendPasswordResetEmail:', err);
        const fbCode = getFirebaseErrorCode(err);
        if (fbCode === 'auth/user-not-found') {
          setAuthError('Esse e-mail não tem conta.');
        } else {
          setAuthError(
            formatFirebaseAuthError(err, 'enviar link para redefinir senha')
          );
        }
        return false;
      }
    },
    []
  );

  const resendFirebaseVerification = useCallback(async (): Promise<{
    ok: boolean;
    alreadyVerified?: boolean;
    needsLogin?: boolean;
    error?: string;
  }> => {
    if (auth.currentUser) {
      await auth.currentUser.reload().catch(() => {});
      if (auth.currentUser.emailVerified) {
        return { ok: true, alreadyVerified: true };
      }
      const sendRes = await sendFirebaseEmailVerificationLink(auth.currentUser);
      if (sendRes.ok) {
        return { ok: true };
      }
      return { ok: false, error: sendRes.error };
    }

    const pending = pendingUnverifiedCredsRef.current;
    if (!pending) {
      return {
        ok: false,
        needsLogin: true,
        error:
          'Faça login com seu e-mail e senha novamente para reenviar o link de verificação pelo Firebase.',
      };
    }

    setSuppressAutoSessionRestore(true);
    try {
      const cred = await withAuthNetworkRetry(() =>
        signInWithEmailAndPassword(auth, pending.authEmail, pending.password)
      );
      await cred.user.reload().catch(() => {});
      if (cred.user.emailVerified === true) {
        await firebaseSignOut(auth).catch(() => {});
        return { ok: true, alreadyVerified: true };
      }
      const sendRes = await sendFirebaseEmailVerificationLink(cred.user);
      await firebaseSignOut(auth).catch(() => {});
      if (sendRes.ok) {
        setUnverifiedEmailBlock((prev) =>
          prev
            ? { ...prev, sent: true, sendError: null }
            : {
                email: pending.email,
                portal: pending.portal,
                message: 'Verifique seu email e clique no link para confirmar',
                sent: true,
                sendError: null,
              }
        );
        return { ok: true };
      }
      return { ok: false, error: sendRes.error };
    } catch (err: unknown) {
      await firebaseSignOut(auth).catch(() => {});
      return { ok: false, error: translateFirebaseError(err) };
    } finally {
      setSuppressAutoSessionRestore(false);
    }
  }, []);

  const recheckPendingUnverifiedEmail = useCallback(async (): Promise<{
    ok: boolean;
    session?: CustomPortalSessionInfo | null;
    needsLogin?: boolean;
    error?: string;
  }> => {
    const pending = pendingUnverifiedCredsRef.current;
    if (!pending) {
      return {
        ok: false,
        needsLogin: true,
        error: 'Volte para o login e entre com seu e-mail e senha após clicar no link.',
      };
    }
    const session = await portalLogin({
      portal: pending.portal,
      identifier: pending.email,
      password: pending.password,
      skipAutoResend: true,
    });
    if (session && session.emailVerificado) {
      return { ok: true, session };
    }
    return {
      ok: false,
      error:
        'Seu e-mail ainda não foi confirmado no Firebase. Abra o e-mail enviado (Caixa de entrada ou Spam) e clique no link para confirmar.',
    };
  }, [portalLogin]);

  const verifyFirebaseEmailActionCode = useCallback(
    async (
      rawCodeOrLink: string
    ): Promise<{ ok: boolean; requiresRelogin?: boolean; error?: string }> => {
      const code = extractFirebaseActionCode(rawCodeOrLink);
      if (!code) {
        return {
          ok: false,
          error:
            'Link de confirmação inválido. Clique no link enviado pelo Firebase no seu e-mail.',
        };
      }
      try {
        await withAuthNetworkRetry(() => applyActionCode(auth, code));
        if (auth.currentUser) {
          await auth.currentUser.reload().catch(() => {});
          const status = await refreshVerificationStatus();
          if (status?.emailVerificado && auth.currentUser.emailVerified) {
            pendingUnverifiedCredsRef.current = null;
            setUnverifiedEmailBlock(null);
            return { ok: true };
          }
          return {
            ok: false,
            error:
              'O link foi processado, mas o Firebase ainda não confirmou o e-mail desta conta.',
          };
        }
        // Usuário deslogado (bloqueado no login/cadastro): applyActionCode já confirmou o e-mail no servidor do Firebase
        setUnverifiedEmailBlock(null);
        return { ok: true, requiresRelogin: true };
      } catch (err: unknown) {
        return { ok: false, error: translateFirebaseError(err) };
      }
    },
    [refreshVerificationStatus]
  );

  const reloadFirebaseUser = useCallback(async () => {
    if (!auth.currentUser) return false;
    await auth.currentUser.reload().catch(() => {});
    const status = await refreshVerificationStatus();
    return Boolean(auth.currentUser.emailVerified && status?.emailVerificado);
  }, [refreshVerificationStatus]);

  const signOut = useCallback(async () => {
    const currentPortal = activePortalRef.current ?? portalScopeRef.current;
    pendingUnverifiedCredsRef.current = null;
    try {
      await firebaseSignOut(auth);
    } catch {
      // ignore sign-out error
    }
    clearStaleBrowserSessionData();
    activePortalRef.current = null;
    persistSessionToken(null, currentPortal);
    clearAllLocalSingleSessionTokens();
    clearPersistedPortalSession();
    writeLastFirebasePortal(null);
    writeCachedVerificationStatus(null);
    await purgeAllBrowserCachesAndStorage();
    setActiveSingleSessionToken(null);
    setUser(null);
    setCustomSession(null);
    setVerificationStatus(null);
    setAuthError(null);
    setSessionKickedMessage(null);
    setUnverifiedEmailBlock(null);
  }, [persistSessionToken]);

  const isAuthenticated = Boolean(customSession);
  const isEmailConfirmed = Boolean(
    customSession &&
      customSession.emailVerificado &&
      (customSession.portal === 'ADM' ||
        Boolean(user?.emailVerified === true && auth.currentUser?.emailVerified === true))
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        customSession,
        isAuthenticated,
        loading,
        authError,
        sessionKickedMessage,
        unverifiedEmailBlock,
        antiHackLockout,
        verificationStatus,
        checkingVerification,
        isEmailConfirmed,
        clearAuthError,
        clearSessionKickedMessage,
        clearUnverifiedEmailBlock,
        setAuthErrorMessage,
        signIn,
        signInWithEmail,
        signUpWithEmail,
        portalLogin,
        portalGoogleLogin,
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
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
