import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../lib/firebase.ts';
import { clearStaleBrowserSessionData } from '../lib/offline-sync.ts';
import {
  isBackendApiUnavailable,
  markBackendApiUnavailable,
} from '../lib/runtime-mode.ts';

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

interface AuthContextValue {
  user: User | null;
  customSession: CustomPortalSessionInfo | null;
  isAuthenticated: boolean;
  loading: boolean;
  authError: string | null;
  antiHackLockout: AntiHackLockoutState | null;
  verificationStatus: AuthVerificationStatus | null;
  checkingVerification: boolean;
  isEmailConfirmed: boolean;
  clearAuthError: () => void;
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
  }) => Promise<CustomPortalSessionInfo | null>;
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
  sendPasswordReset: (email: string) => Promise<boolean>;
  resendFirebaseVerification: () => Promise<boolean>;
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

function translateFirebaseError(err: unknown): string {
  const code = getFirebaseErrorCode(err);
  const rawMessage = err instanceof Error ? err.message : String(err ?? '');
  if (
    code.includes('api-key-not-valid') ||
    rawMessage.toLowerCase().includes('api-key-not-valid') ||
    rawMessage.toLowerCase().includes('api_key_invalid')
  ) {
    return 'A chave de API do Firebase (apiKey) está inválida no firebase-applet-config.json. Atualize a configuração do projeto Firebase.';
  }
  switch (code) {
    case 'auth/invalid-email':
      return 'O endereço de e-mail informado é inválido.';
    case 'auth/user-disabled':
      return 'Esta conta foi desativada.';
    case 'auth/user-not-found':
      return 'Conta não encontrada para este e-mail. Verifique o endereço ou crie sua conta.';
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'E-mail ou senha incorretos. Verifique seus dados ou clique em Esqueci a senha.';
    case 'auth/email-already-in-use':
      return 'Este e-mail já está cadastrado. Faça login ou clique em Esqueci a senha.';
    case 'auth/weak-password':
      return 'A senha deve ter no mínimo 6 caracteres (recomendado 8 caracteres com letras e números).';
    case 'auth/too-many-requests':
      return 'Muitas tentativas em sequência. Aguarde alguns instantes e tente novamente.';
    case 'auth/network-request-failed':
      return 'Não foi possível conectar ao Firebase Authentication. Verifique sua internet ou se este domínio está autorizado no Firebase.';
    case 'auth/popup-closed-by-user':
      return 'Login cancelado antes da conclusão.';
    case 'auth/operation-not-allowed':
      return 'Login por e-mail/senha ainda não está ativado no Firebase Authentication.';
    case 'auth/unauthorized-domain':
      return 'Este domínio ainda não foi autorizado no Firebase Authentication.';
    default:
      return err instanceof Error ? err.message : 'Falha na autenticação.';
  }
}

const AuthContext = createContext<AuthContextValue | null>(null);
const AUTH_VERIFICATION_CACHE_KEY = 'btmfood_auth_verification_cache_v1';
const LEGACY_AUTH_TOKEN_STORAGE_KEY = 'btmfood_auth_token_v1';
const FIREBASE_PORTAL_STORAGE_KEY = 'btmfood_firebase_active_portal_v1';

type PortalType = CustomPortalSessionInfo['portal'];

function resolvePortalFromPathname(): PortalType {
  if (typeof window === 'undefined') return 'CLIENTE';
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (path === '/adm' || path === '/admin') return 'ADM';
  if (path === '/business' || path === '/negocios' || path === '/loja') return 'LOJA';
  if (path === '/delivery' || path === '/entregador') return 'ENTREGADOR';
  if (path === '/cliente') return 'CLIENTE';
  try {
    const appParam = new URLSearchParams(window.location.search)
      .get('app')
      ?.trim()
      .toLowerCase();
    if (appParam === 'adm' || appParam === 'admin') return 'ADM';
    if (appParam === 'business' || appParam === 'negocios' || appParam === 'loja') return 'LOJA';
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
    const raw = window.localStorage.getItem(key);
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
    if (!token || !token.trim()) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, token.trim());
    }
  } catch {
    // ignore storage errors
  }
}

function readLastFirebasePortal(): PortalType | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(FIREBASE_PORTAL_STORAGE_KEY);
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
    } else {
      window.localStorage.setItem(FIREBASE_PORTAL_STORAGE_KEY, portal);
    }
  } catch {
    // ignore storage errors
  }
}

function writeCachedVerificationStatus(
  status: AuthVerificationStatus | null
): void {
  if (typeof window === 'undefined') return;
  try {
    if (!status) {
      window.localStorage.removeItem(AUTH_VERIFICATION_CACHE_KEY);
    } else {
      window.localStorage.setItem(
        AUTH_VERIFICATION_CACHE_KEY,
        JSON.stringify(status)
      );
    }
  } catch {
    // ignore storage errors
  }
}

function isStaticOrMissingApiResponse(
  response: Response,
  rawText?: string
): boolean {
  if (response.status === 404 || response.status === 405) {
    markBackendApiUnavailable();
    return true;
  }
  const ct = (response.headers.get('content-type') || '').toLowerCase();
  if (ct.includes('text/html')) {
    markBackendApiUnavailable();
    return true;
  }
  if (rawText && rawText.trimStart().startsWith('<')) {
    markBackendApiUnavailable();
    return true;
  }
  return false;
}

function buildFirebasePortalSession(
  fbUser: User,
  portal: PortalType,
  overrides?: Partial<CustomPortalSessionInfo>
): CustomPortalSessionInfo {
  const email = (fbUser.email || overrides?.email || '').trim().toLowerCase();
  const defaultName =
    fbUser.displayName?.trim() ||
    overrides?.nome?.trim() ||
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
    emailVerificado: true,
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

  const setPortalScope = useCallback((nextPortal: PortalType) => {
    if (portalScopeRef.current === nextPortal) return;
    portalScopeRef.current = nextPortal;
    sessionTokenRef.current = readStoredSessionToken(nextPortal);
    activePortalRef.current = null;
    setCustomSession(null);
    setVerificationStatus(null);
    setAuthError(null);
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
      setUser(fbUser);
      setAuthError(null);
      clearStaleBrowserSessionData();
      activePortalRef.current = session.portal;
      writeLastFirebasePortal(session.portal);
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

  const syncFirebaseUserWithBackend = useCallback(
    async (
      fbUser: User,
      portal: PortalType,
      admSubMode?: 'ADMINISTRATIVO' | 'COLABORADOR'
    ): Promise<
      | {
          status: 'ok';
          session: CustomPortalSessionInfo;
          token?: string | null;
          smtpConfigured?: boolean;
        }
      | { status: 'forbidden'; error: string }
      | { status: 'unavailable' }
    > => {
      if (isBackendApiUnavailable()) {
        return { status: 'unavailable' };
      }
      try {
        const idToken = await fbUser.getIdToken();
        const response = await fetch('/api/auth/firebase-session', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
            'X-BTM-Portal': portal,
          },
          credentials: 'include',
          body: JSON.stringify({ portal, admSubMode }),
        });
        const rawText = await response.text().catch(() => '');
        if (isStaticOrMissingApiResponse(response, rawText)) {
          return { status: 'unavailable' };
        }
        let parsed: Record<string, unknown> = {};
        try {
          parsed = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : {};
        } catch {
          return { status: 'unavailable' };
        }
        if (response.status === 403) {
          return {
            status: 'forbidden',
            error:
              typeof parsed.error === 'string' && parsed.error.trim()
                ? parsed.error.trim()
                : 'Esta conta não tem permissão para acessar este portal.',
          };
        }
        if (!response.ok || !parsed.session) {
          return { status: 'unavailable' };
        }
        return {
          status: 'ok',
          session: parsed.session as CustomPortalSessionInfo,
          token: typeof parsed.token === 'string' ? parsed.token : null,
          smtpConfigured: Boolean(parsed.smtpConfigured),
        };
      } catch {
        return { status: 'unavailable' };
      }
    },
    []
  );

  const expireSessionAndForceLogin = useCallback(
    (message = 'Sessão expirada, entre novamente') => {
      const scoped = activePortalRef.current ?? portalScopeRef.current;
      clearStaleBrowserSessionData();
      activePortalRef.current = null;
      persistSessionToken(null, scoped);
      writeLastFirebasePortal(null);
      writeCachedVerificationStatus(null);
      setCustomSession(null);
      setVerificationStatus(null);
      setAuthError(message);
    },
    [persistSessionToken]
  );

  const triggerAntiHackLockout = useCallback(
    (
      portal: PortalType,
      message?: string,
      retryAfterSeconds?: number
    ) => {
      const targetPortal = portal || activePortalRef.current || portalScopeRef.current;
      const activeToken =
        sessionTokenRef.current || readStoredSessionToken(targetPortal);
      clearStaleBrowserSessionData();
      activePortalRef.current = null;
      persistSessionToken(null, targetPortal);
      writeLastFirebasePortal(null);
      writeCachedVerificationStatus(null);
      setCustomSession(null);
      setVerificationStatus(null);
      setAuthError(null);
      setAntiHackLockout({
        active: true,
        code: 'ERR_ANTI_HACK_3X',
        portal: targetPortal,
        message:
          message ||
          'Você errou a senha 3 vezes seguidas. Por segurança (anti-hack), sua sessão foi encerrada e esta página foi bloqueada. Reinicie o aplicativo.',
        retryAfterSeconds:
          typeof retryAfterSeconds === 'number' && retryAfterSeconds > 0
            ? retryAfterSeconds
            : undefined,
      });
      try {
        void firebaseSignOut(auth).catch(() => {});
        const headers: Record<string, string> = {
          'X-BTM-Portal': targetPortal,
        };
        if (activeToken) {
          headers.Authorization = `Bearer ${activeToken}`;
        }
        void fetch(`/api/auth/logout?portal=${encodeURIComponent(targetPortal)}`, {
          method: 'POST',
          headers,
          credentials: 'include',
        }).catch(() => {});
      } catch {
        // ignore network error during forced kick-out
      }
    },
    [persistSessionToken]
  );

  const clearAuthError = useCallback(() => setAuthError(null), []);
  const setAuthErrorMessage = useCallback(
    (msg: string | null) => setAuthError(msg),
    []
  );

  const apiFetch = useCallback(
    async <T,>(url: string, options: RequestInit = {}): Promise<T> => {
      const headers = new Headers(options.headers);
      if (options.body && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
      }
      const currentPortal = activePortalRef.current ?? portalScopeRef.current;
      if (!headers.has('X-BTM-Portal')) {
        headers.set('X-BTM-Portal', currentPortal);
      }
      let activeToken =
        sessionTokenRef.current || readStoredSessionToken(currentPortal);
      if (!activeToken && auth.currentUser) {
        try {
          activeToken = await auth.currentUser.getIdToken();
        } catch {
          activeToken = null;
        }
      }
      if (activeToken && !headers.has('Authorization')) {
        headers.set('Authorization', `Bearer ${activeToken}`);
      }

      const response = await fetch(url, {
        cache: 'no-store',
        ...options,
        headers,
        credentials: 'include',
      });

      const contentType = response.headers.get('content-type') || '';
      if (!response.ok) {
        const rawErrText = await response.text().catch(() => '');
        if (isStaticOrMissingApiResponse(response, rawErrText)) {
          const err = new Error('API do servidor indisponível neste ambiente estático.') as Error & {
            code?: string;
            status?: number;
          };
          err.code = 'STATIC_API_UNAVAILABLE';
          err.status = response.status;
          throw err;
        }
        let errPayload: Record<string, unknown> = {};
        try {
          errPayload = rawErrText ? (JSON.parse(rawErrText) as Record<string, unknown>) : {};
        } catch {
          errPayload = {};
        }
        if (
          response.status === 429 &&
          errPayload?.code === 'ANTI_HACK_LOCKOUT'
        ) {
          const lockoutMsg =
            typeof errPayload?.error === 'string' && errPayload.error.trim()
              ? errPayload.error.trim()
              : 'Você errou a senha 3 vezes seguidas. Por segurança (anti-hack), sua sessão foi encerrada. Reinicie o aplicativo.';
          triggerAntiHackLockout(
            currentPortal,
            lockoutMsg,
            Number(errPayload?.retryAfterSeconds || 0)
          );
          const err = new Error(lockoutMsg) as Error & {
            code?: string;
            status?: number;
          };
          err.code = 'ANTI_HACK_LOCKOUT';
          err.status = 429;
          throw err;
        }
        if (response.status === 401) {
          const isReplacedOtherDevice =
            errPayload?.code === 'SESSION_REPLACED_OTHER_DEVICE';
          const expiredMsg = isReplacedOtherDevice
            ? typeof errPayload?.error === 'string' && errPayload.error.trim()
              ? errPayload.error.trim()
              : 'Sua conta foi conectada em outro dispositivo. Faça login novamente.'
            : 'Sessão expirada, entre novamente';
          expireSessionAndForceLogin(expiredMsg);
          const err = new Error(expiredMsg) as Error & {
            code?: string;
            status?: number;
          };
          err.code = isReplacedOtherDevice
            ? 'SESSION_REPLACED_OTHER_DEVICE'
            : 'SESSION_EXPIRED';
          err.status = 401;
          throw err;
        }
        const err = new Error(
          typeof errPayload?.error === 'string'
            ? errPayload.error
            : `Erro HTTP ${response.status}`
        ) as Error & { code?: string; status?: number };
        if (errPayload?.code) err.code = String(errPayload.code);
        err.status = response.status;
        throw err;
      }
      if (response.status === 204) {
        return {} as T;
      }
      const rawText = await response.text();
      if (!rawText.trim()) {
        return {} as T;
      }
      if (contentType.includes('text/html') || rawText.trimStart().startsWith('<')) {
        const err = new Error('API do servidor indisponível neste ambiente estático.') as Error & {
          code?: string;
          status?: number;
        };
        err.code = 'STATIC_API_UNAVAILABLE';
        err.status = 404;
        throw err;
      }
      try {
        const parsed = JSON.parse(rawText) as T & { token?: unknown };
        if (
          parsed &&
          typeof parsed === 'object' &&
          typeof (parsed as { token?: unknown }).token === 'string' &&
          (parsed as { token: string }).token.trim()
        ) {
          persistSessionToken((parsed as { token: string }).token);
        }
        return parsed as T;
      } catch {
        throw new Error('Resposta inválida do servidor. Tente novamente.');
      }
    },
    [expireSessionAndForceLogin, persistSessionToken, triggerAntiHackLockout]
  );

  const refreshVerificationStatus =
    useCallback(async (): Promise<AuthVerificationStatus | null> => {
      setCheckingVerification(true);
      try {
        const status = await apiFetch<AuthVerificationStatus>('/api/auth/status');
        const nextPortal = status.customSession?.portal ?? null;
        activePortalRef.current = nextPortal;
        if (typeof status.token === 'string' && status.token.trim()) {
          persistSessionToken(status.token, nextPortal);
        }
        setVerificationStatus(status);
        setCustomSession(status.customSession ?? null);
        writeCachedVerificationStatus(
          status.customSession && nextPortal !== 'ENTREGADOR' ? status : null
        );
        return status;
      } catch (err: unknown) {
        const code =
          typeof err === 'object' && err !== null && 'code' in err
            ? String((err as { code?: string }).code)
            : '';
        if (code === 'STATIC_API_UNAVAILABLE' && auth.currentUser) {
          const portal = activePortalRef.current ?? portalScopeRef.current;
          const fbSession = buildFirebasePortalSession(auth.currentUser, portal);
          const fallbackStatus: AuthVerificationStatus = {
            uid: auth.currentUser.uid,
            email: fbSession.email,
            emailVerificado: true,
            portal,
            smtpConfigured: false,
            customSession: fbSession,
          };
          setVerificationStatus(fallbackStatus);
          setCustomSession(fbSession);
          return fallbackStatus;
        }
        const statusCode =
          typeof err === 'object' && err !== null && 'status' in err
            ? Number((err as { status?: number }).status)
            : 0;
        if (statusCode === 401) {
          return null;
        }
        if (statusCode === 403) {
          clearStaleBrowserSessionData();
          persistSessionToken(null);
          setCustomSession(null);
          setVerificationStatus(null);
          writeCachedVerificationStatus(null);
          return null;
        }
        return null;
      } finally {
        setCheckingVerification(false);
      }
    }, [apiFetch, persistSessionToken]);

  useEffect(() => {
    let active = true;
    const targetPortal = portalScope;
    portalScopeRef.current = targetPortal;
    clearLegacySharedAuthToken();

    const restoreExpressSession = async () => {
      if (isBackendApiUnavailable()) {
        activePortalRef.current = null;
        setCustomSession(null);
        setVerificationStatus(null);
        return;
      }
      const storedToken = readStoredSessionToken(targetPortal);
      sessionTokenRef.current = storedToken;
      const hadCachedSession = Boolean(storedToken);
      const bootController = new AbortController();
      const bootTimeoutId = window.setTimeout(() => bootController.abort(), 4500);
      try {
        const headers: Record<string, string> = {
          'X-BTM-Portal': targetPortal,
        };
        if (storedToken) {
          headers.Authorization = `Bearer ${storedToken}`;
        }
        const response = await fetch(
          `/api/auth/status?portal=${encodeURIComponent(targetPortal)}`,
          {
            headers,
            credentials: 'include',
            signal: bootController.signal,
          }
        );
        if (!active) return;
        const rawText = await response.text().catch(() => '');
        if (isStaticOrMissingApiResponse(response, rawText)) {
          activePortalRef.current = null;
          setCustomSession(null);
          setVerificationStatus(null);
          return;
        }
        if (response.ok) {
          let parsed: AuthVerificationStatus | null = null;
          try {
            parsed = rawText ? (JSON.parse(rawText) as AuthVerificationStatus) : null;
          } catch {
            parsed = null;
          }
          if (
            parsed?.customSession &&
            parsed.customSession.portal === targetPortal
          ) {
            activePortalRef.current = parsed.customSession.portal;
            if (typeof parsed.token === 'string' && parsed.token.trim()) {
              persistSessionToken(parsed.token, parsed.customSession.portal);
            }
            setCustomSession(parsed.customSession);
            setVerificationStatus(parsed);
            writeCachedVerificationStatus(null);
          } else {
            activePortalRef.current = null;
            persistSessionToken(null, targetPortal);
            setCustomSession(null);
            setVerificationStatus(null);
            writeCachedVerificationStatus(null);
          }
        } else if (response.status === 401 && hadCachedSession) {
          let errJson: Record<string, unknown> = {};
          try {
            errJson = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : {};
          } catch {
            errJson = {};
          }
          const isReplacedOtherDevice =
            errJson?.code === 'SESSION_REPLACED_OTHER_DEVICE';
          expireSessionAndForceLogin(
            isReplacedOtherDevice
              ? typeof errJson?.error === 'string' && errJson.error.trim()
                ? errJson.error.trim()
                : 'Sua conta foi conectada em outro dispositivo. Faça login novamente.'
              : 'Sessão expirada, entre novamente'
          );
        } else {
          activePortalRef.current = null;
          persistSessionToken(null, targetPortal);
          setCustomSession(null);
          setVerificationStatus(null);
          writeCachedVerificationStatus(null);
        }
      } catch {
        if (!active) return;
        setCustomSession(null);
        setVerificationStatus(null);
      } finally {
        window.clearTimeout(bootTimeoutId);
      }
    };

    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (!active) return;
      setUser(fbUser);

      // App Entregador nunca restaura sessão automaticamente — exige login + verificação facial
      if (targetPortal === 'ENTREGADOR') {
        sessionTokenRef.current = null;
        activePortalRef.current = null;
        setCustomSession(null);
        setVerificationStatus(null);
        setLoading(false);
        return;
      }

      if (fbUser) {
        const lastPortal = readLastFirebasePortal();
        const emailNorm = (fbUser.email || '').trim().toLowerCase();
        const isPortalAllowedForAutoRestore =
          !lastPortal ||
          lastPortal === targetPortal ||
          (targetPortal === 'ADM' && emailNorm === 'beto.maced@gmail.com');

        if (!isPortalAllowedForAutoRestore) {
          setCustomSession(null);
          setVerificationStatus(null);
          setLoading(false);
          return;
        }

        const synced = await syncFirebaseUserWithBackend(fbUser, targetPortal);
        if (!active) return;
        if (synced.status === 'ok') {
          applyFirebaseSession(
            fbUser,
            synced.session,
            Boolean(synced.smtpConfigured),
            synced.token
          );
        } else if (synced.status === 'forbidden') {
          activePortalRef.current = null;
          setCustomSession(null);
          setVerificationStatus(null);
        } else {
          const fbSession = buildFirebasePortalSession(fbUser, targetPortal);
          applyFirebaseSession(fbUser, fbSession, false, null);
        }
        setLoading(false);
        return;
      }

      // Sem usuário no Firebase Auth: tenta restaurar sessão Express (preview / login por CPF)
      await restoreExpressSession();
      if (active) setLoading(false);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [
    portalScope,
    applyFirebaseSession,
    expireSessionAndForceLogin,
    persistSessionToken,
    syncFirebaseUserWithBackend,
  ]);

  // Single-device enforcement check for CLIENTE when Express backend is present
  useEffect(() => {
    if (customSession?.portal !== 'CLIENTE') return;
    let lastCheckMs = Date.now();
    const verifyStillActiveDevice = async () => {
      const now = Date.now();
      if (now - lastCheckMs < 12000) return;
      lastCheckMs = now;
      const activeToken =
        sessionTokenRef.current || readStoredSessionToken('CLIENTE');
      if (!activeToken) return;
      try {
        const res = await fetch('/api/auth/status?portal=CLIENTE', {
          headers: {
            Authorization: `Bearer ${activeToken}`,
            'X-BTM-Portal': 'CLIENTE',
          },
          credentials: 'include',
        });
        if (res.status === 401) {
          const errJson = await res.json().catch(() => ({}));
          const isReplaced = errJson?.code === 'SESSION_REPLACED_OTHER_DEVICE';
          expireSessionAndForceLogin(
            isReplaced
              ? 'Sua conta foi conectada em outro dispositivo. Faça login novamente.'
              : 'Sessão expirada, entre novamente'
          );
        }
      } catch {
        // ignore transient offline error
      }
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void verifyStillActiveDevice();
      }
    };
    window.addEventListener('focus', verifyStillActiveDevice);
    document.addEventListener('visibilitychange', handleVisibility);
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void verifyStillActiveDevice();
      }
    }, 30000);
    return () => {
      window.removeEventListener('focus', verifyStillActiveDevice);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.clearInterval(intervalId);
    };
  }, [customSession?.portal, expireSessionAndForceLogin]);

  const signIn = useCallback(async (): Promise<User | null> => {
    setAuthError(
      'Entre utilizando seu E-mail e Senha cadastrados no BTMFood.'
    );
    return null;
  }, []);

  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<User | null> => {
      setAuthError(null);
      try {
        const cred = await signInWithEmailAndPassword(
          auth,
          email.trim().toLowerCase(),
          password
        );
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
        const cred = await createUserWithEmailAndPassword(
          auth,
          email.trim().toLowerCase(),
          password
        );
        if (displayName.trim()) {
          await updateProfile(cred.user, {
            displayName: displayName.trim(),
          }).catch(() => {});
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

  const portalLogin = useCallback(
    async (payload: {
      portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
      identifier: string;
      password: string;
      admSubMode?: 'ADMINISTRATIVO' | 'COLABORADOR';
    }): Promise<CustomPortalSessionInfo | null> => {
      setAuthError(null);
      const cleanIdentifier = String(payload.identifier ?? '').trim().toLowerCase();
      const isEmailLogin = cleanIdentifier.includes('@');

      // 1. Login por E-mail e Senha usa Firebase Authentication de verdade (funciona no site publicado e na prévia)
      if (isEmailLogin) {
        let fbErr: unknown = null;
        try {
          const cred = await signInWithEmailAndPassword(
            auth,
            cleanIdentifier,
            payload.password
          );
          wrongPasswordCountRef.current = 0;

          const synced = await syncFirebaseUserWithBackend(
            cred.user,
            payload.portal,
            payload.admSubMode
          );
          if (synced.status === 'forbidden') {
            await firebaseSignOut(auth).catch(() => {});
            setAuthError(synced.error);
            return null;
          }
          if (synced.status === 'ok') {
            applyFirebaseSession(
              cred.user,
              synced.session,
              Boolean(synced.smtpConfigured),
              synced.token
            );
            return synced.session;
          }
          // Ambiente estático publicado (sem backend Express): autentica diretamente com a sessão do Firebase Auth
          const fbSession = buildFirebasePortalSession(cred.user, payload.portal);
          applyFirebaseSession(cred.user, fbSession, false, null);
          return fbSession;
        } catch (err: unknown) {
          fbErr = err;
          const fbCode = getFirebaseErrorCode(err);
          if (
            fbCode === 'auth/too-many-requests' ||
            fbCode === 'auth/user-disabled' ||
            fbCode === 'auth/invalid-email' ||
            fbCode === 'auth/network-request-failed'
          ) {
            setAuthError(translateFirebaseError(err));
            return null;
          }
        }

        // Em hospedagem estática (sem backend Express), retorna direto o erro real do Firebase sem tentar /api/auth/portal-login
        if (isBackendApiUnavailable()) {
          const fbCode = getFirebaseErrorCode(fbErr);
          const baseMsg = translateFirebaseError(fbErr);
          if (
            payload.portal === 'ADM' &&
            (fbCode === 'auth/user-not-found' ||
              fbCode === 'auth/invalid-credential')
          ) {
            setAuthError(
              `${baseMsg} Se o primeiro ADM ainda não foi criado, clique em "Criar Primeiro ADM".`
            );
          } else {
            setAuthError(baseMsg);
          }
          return null;
        }

        // Fallback de migração transparente: se a conta só existia no banco Express da prévia, autentica e sincroniza com o Firebase Auth
        try {
          const response = await fetch('/api/auth/portal-login', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-BTM-Portal': payload.portal,
            },
            credentials: 'include',
            body: JSON.stringify({
              ...payload,
              identifier: cleanIdentifier,
            }),
          });
          const rawText = await response.text().catch(() => '');
          if (isStaticOrMissingApiResponse(response, rawText)) {
            const fbCode = getFirebaseErrorCode(fbErr);
            const baseMsg = translateFirebaseError(fbErr);
            if (
              payload.portal === 'ADM' &&
              (fbCode === 'auth/user-not-found' ||
                fbCode === 'auth/invalid-credential')
            ) {
              setAuthError(
                `${baseMsg} Se o primeiro ADM ainda não foi criado, clique em "Criar Primeiro ADM".`
              );
            } else {
              setAuthError(baseMsg);
            }
            return null;
          }

          let data: Record<string, unknown> = {};
          try {
            data = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : {};
          } catch {
            data = {};
          }

          if (response.ok && data.session) {
            wrongPasswordCountRef.current = 0;
            const session = data.session as CustomPortalSessionInfo;
            // Migra automaticamente a conta legada para o Firebase Auth em segundo plano
            void createUserWithEmailAndPassword(
              auth,
              cleanIdentifier,
              payload.password
            )
              .then((newCred) => {
                setUser(newCred.user);
                if (session.nome) {
                  void updateProfile(newCred.user, {
                    displayName: session.nome,
                  }).catch(() => {});
                }
              })
              .catch(() => {});

            clearStaleBrowserSessionData();
            activePortalRef.current = session.portal;
            if (typeof data.token === 'string' && data.token.trim()) {
              persistSessionToken(data.token, session.portal);
            }
            setCustomSession(session);
            setVerificationStatus({
              uid: `portal:${session.portal}:${session.targetId ?? session.email}`,
              email: session.email,
              emailVerificado: session.emailVerificado,
              portal: session.portal,
              smtpConfigured: Boolean(data.smtpConfigured),
              customSession: session,
            });
            writeCachedVerificationStatus(null);
            return session;
          }

          if (
            response.status === 429 ||
            data?.code === 'ANTI_HACK_LOCKOUT'
          ) {
            wrongPasswordCountRef.current = 3;
            triggerAntiHackLockout(
              payload.portal,
              typeof data?.error === 'string' && data.error.trim()
                ? data.error.trim()
                : undefined,
              Number(data?.retryAfterSeconds || 0)
            );
            return null;
          }

          setAuthError(
            typeof data?.error === 'string' && data.error.trim()
              ? data.error.trim()
              : translateFirebaseError(fbErr)
          );
          return null;
        } catch {
          setAuthError(translateFirebaseError(fbErr));
          return null;
        }
      }

      // 2. Login por CPF / CNPJ / Usuário (apenas quando o backend Express está disponível)
      try {
        const response = await fetch('/api/auth/portal-login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-BTM-Portal': payload.portal,
          },
          credentials: 'include',
          body: JSON.stringify({
            ...payload,
            identifier: cleanIdentifier,
          }),
        });
        const rawText = await response.text().catch(() => '');
        if (isStaticOrMissingApiResponse(response, rawText)) {
          setAuthError(
            'No site publicado, entre utilizando o seu E-mail e Senha cadastrados.'
          );
          return null;
        }
        let data: Record<string, unknown> = {};
        try {
          data = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : {};
        } catch {
          data = {};
        }
        if (!response.ok) {
          if (
            response.status === 429 ||
            data?.code === 'ANTI_HACK_LOCKOUT'
          ) {
            wrongPasswordCountRef.current = 3;
            triggerAntiHackLockout(
              payload.portal,
              typeof data?.error === 'string' && data.error.trim()
                ? data.error.trim()
                : undefined,
              Number(data?.retryAfterSeconds || 0)
            );
            return null;
          }
          if (data?.code === 'WRONG_PASSWORD') {
            const nextCount = Math.max(
              wrongPasswordCountRef.current + 1,
              Number(data?.failedAttempts || 0)
            );
            wrongPasswordCountRef.current = nextCount;
            if (nextCount >= 3) {
              triggerAntiHackLockout(
                payload.portal,
                'Você errou a senha 3 vezes seguidas. Por segurança (anti-hack), sua sessão foi encerrada e esta página foi bloqueada. Reinicie o aplicativo.'
              );
              return null;
            }
          }
          setAuthError(
            typeof data?.error === 'string' && data.error.trim()
              ? data.error.trim()
              : 'E-mail ou senha incorretos. Verifique seus dados e tente novamente.'
          );
          return null;
        }
        wrongPasswordCountRef.current = 0;
        const session = data.session as CustomPortalSessionInfo;
        clearStaleBrowserSessionData();
        activePortalRef.current = session.portal;
        if (typeof data.token === 'string' && data.token.trim()) {
          persistSessionToken(data.token, session.portal);
        }
        setCustomSession(session);
        const statusObj: AuthVerificationStatus = {
          uid: `portal:${session.portal}:${session.targetId ?? session.email}`,
          email: session.email,
          emailVerificado: session.emailVerificado,
          portal: session.portal,
          smtpConfigured: Boolean(data.smtpConfigured),
          customSession: session,
        };
        setVerificationStatus(statusObj);
        writeCachedVerificationStatus(null);
        return session;
      } catch (err: unknown) {
        setAuthError(
          err instanceof Error ? err.message : 'Erro ao efetuar login.'
        );
        return null;
      }
    },
    [
      applyFirebaseSession,
      persistSessionToken,
      syncFirebaseUserWithBackend,
      triggerAntiHackLockout,
    ]
  );

  const applyCustomPortalSession = useCallback(
    (
      session: CustomPortalSessionInfo,
      smtpConfigured = false,
      token?: string | null
    ) => {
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
        const cred = await createUserWithEmailAndPassword(
          auth,
          cleanEmail,
          payload.password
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

      // Sincroniza também com o backend Express quando disponível (sem falhar em hospedagem estática)
      if (!isBackendApiUnavailable()) {
        try {
          const response = await fetch('/api/auth/adm-first-setup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            email: cleanEmail,
            password: payload.password,
            dataNascimento: payload.dataNascimento || '1990-01-01',
          }),
        });
        const rawText = await response.text().catch(() => '');
        if (!isStaticOrMissingApiResponse(response, rawText) && response.ok) {
          const json = JSON.parse(rawText) as {
            session?: CustomPortalSessionInfo;
            token?: string;
            smtpConfigured?: boolean;
          };
          if (json?.session) {
            applyFirebaseSession(
              fbUser,
              json.session,
              Boolean(json.smtpConfigured),
              typeof json.token === 'string' ? json.token : null
            );
            return { ok: true, session: json.session };
          }
        }
        } catch {
          // Ambiente estático publicado: segue normalmente com a conta criada no Firebase Auth
        }
      }

      const fbSession = buildFirebasePortalSession(fbUser, 'ADM', {
        email: cleanEmail,
        nome: 'Administrador BTMFood',
        isAdmin: true,
        canManageMaintenance: true,
        emailVerificado: true,
      });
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

      let fbUser: User | null = null;
      if (email && password) {
        try {
          const cred = await createUserWithEmailAndPassword(
            auth,
            email,
            password
          );
          fbUser = cred.user;
          if (nome) {
            await updateProfile(cred.user, { displayName: nome }).catch(() => {});
          }
        } catch (err: unknown) {
          const fbCode = getFirebaseErrorCode(err);
          if (fbCode !== 'auth/email-already-in-use') {
            setAuthError(translateFirebaseError(err));
            return null;
          }
        }
      }

      if (isBackendApiUnavailable()) {
        if (!fbUser) {
          setAuthError(
            'Este e-mail já está cadastrado. Faça login ou clique em Esqueci a senha.'
          );
          return null;
        }
        const fbSession = buildFirebasePortalSession(fbUser, portal, {
          email,
          nome: nome || fbUser.displayName || email.split('@')[0],
          emailVerificado: true,
        });
        applyFirebaseSession(fbUser, fbSession, false, null);
        return {
          session: fbSession,
          email,
          targetId: null,
          smtpConfigured: false,
          sent: false,
          needsEmailVerification: false,
        };
      }

      try {
        const response = await fetch('/api/auth/portal-signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(payload),
        });
        const rawText = await response.text().catch(() => '');
        if (isStaticOrMissingApiResponse(response, rawText)) {
          if (!fbUser) {
            setAuthError(
              'Este e-mail já está cadastrado. Faça login ou clique em Esqueci a senha.'
            );
            return null;
          }
          const fbSession = buildFirebasePortalSession(fbUser, portal, {
            email,
            nome: nome || fbUser.displayName || email.split('@')[0],
            emailVerificado: true,
          });
          applyFirebaseSession(fbUser, fbSession, false, null);
          return {
            session: fbSession,
            email,
            targetId: null,
            smtpConfigured: false,
            sent: false,
            needsEmailVerification: false,
          };
        }
        let data: Record<string, unknown> = {};
        try {
          data = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : {};
        } catch {
          data = {};
        }
        if (!response.ok) {
          if (data?.code === 'CPF_ALREADY_EXISTS' && portal === 'CLIENTE') {
            return {
              errorCode: 'CPF_ALREADY_EXISTS',
              error:
                typeof data?.error === 'string'
                  ? data.error
                  : 'Este CPF já está cadastrado no app cliente.',
            };
          }
          setAuthError(
            typeof data?.error === 'string'
              ? data.error
              : 'Erro ao criar cadastro.'
          );
          return null;
        }
        if (data.session) {
          if (fbUser) {
            applyFirebaseSession(
              fbUser,
              data.session as CustomPortalSessionInfo,
              Boolean(data.smtpConfigured),
              typeof data.token === 'string' ? data.token : null
            );
          } else {
            applyCustomPortalSession(
              data.session as CustomPortalSessionInfo,
              Boolean(data.smtpConfigured),
              typeof data.token === 'string' ? data.token : null
            );
          }
        }
        return data as {
          session?: CustomPortalSessionInfo | null;
          email?: string;
          targetId?: number | null;
          smtpConfigured?: boolean;
          sent?: boolean;
          needsEmailVerification?: boolean;
        };
      } catch (err: unknown) {
        if (fbUser) {
          const fbSession = buildFirebasePortalSession(fbUser, portal, {
            email,
            nome: nome || fbUser.displayName || email.split('@')[0],
            emailVerificado: true,
          });
          applyFirebaseSession(fbUser, fbSession, false, null);
          return {
            session: fbSession,
            email,
            targetId: null,
            smtpConfigured: false,
            sent: false,
            needsEmailVerification: false,
          };
        }
        setAuthError(
          err instanceof Error ? err.message : 'Erro ao criar conta.'
        );
        return null;
      }
    },
    [applyCustomPortalSession, applyFirebaseSession]
  );

  const sendPasswordReset = useCallback(
    async (email: string): Promise<boolean> => {
      setAuthError(null);
      const cleanEmail = String(email ?? '').trim().toLowerCase();
      if (!cleanEmail || !cleanEmail.includes('@')) {
        setAuthError('Informe um endereço de e-mail válido.');
        return false;
      }
      try {
        await sendPasswordResetEmail(auth, cleanEmail);
        return true;
      } catch (err: unknown) {
        setAuthError(translateFirebaseError(err));
        return false;
      }
    },
    []
  );

  const resendFirebaseVerification = useCallback(async () => {
    if (!auth.currentUser) return false;
    try {
      await sendEmailVerification(auth.currentUser);
      return true;
    } catch {
      return false;
    }
  }, []);

  const reloadFirebaseUser = useCallback(async () => {
    if (auth.currentUser) {
      await auth.currentUser.reload().catch(() => {});
    }
    const status = await refreshVerificationStatus();
    return Boolean(status?.emailVerificado || auth.currentUser?.emailVerified);
  }, [refreshVerificationStatus]);

  const signOut = useCallback(async () => {
    const currentPortal = activePortalRef.current ?? portalScopeRef.current;
    const activeToken =
      sessionTokenRef.current || readStoredSessionToken(currentPortal);
    try {
      const headers: Record<string, string> = {
        'X-BTM-Portal': currentPortal,
      };
      if (activeToken) {
        headers.Authorization = `Bearer ${activeToken}`;
      }
      await fetch(`/api/auth/logout?portal=${encodeURIComponent(currentPortal)}`, {
        method: 'POST',
        headers,
        credentials: 'include',
      });
    } catch {
      // ignore network errors on logout
    }
    try {
      await firebaseSignOut(auth);
    } catch {
      // ignore if only custom session
    }
    clearStaleBrowserSessionData();
    activePortalRef.current = null;
    persistSessionToken(null, currentPortal);
    writeLastFirebasePortal(null);
    writeCachedVerificationStatus(null);
    setUser(null);
    setCustomSession(null);
    setVerificationStatus(null);
    setAuthError(null);
  }, [persistSessionToken]);

  const isAuthenticated = Boolean(customSession);
  const isEmailConfirmed = Boolean(
    customSession &&
      (customSession.emailVerificado || verificationStatus?.emailVerificado)
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        customSession,
        isAuthenticated,
        loading,
        authError,
        antiHackLockout,
        verificationStatus,
        checkingVerification,
        isEmailConfirmed,
        clearAuthError,
        setAuthErrorMessage,
        signIn,
        signInWithEmail,
        signUpWithEmail,
        portalLogin,
        portalSignup,
        createFirstAdmAccount,
        applyCustomPortalSession,
        sendPasswordReset,
        resendFirebaseVerification,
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
