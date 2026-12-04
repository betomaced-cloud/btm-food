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
  onAuthStateChanged,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { auth } from '../lib/firebase.ts';
import { clearStaleBrowserSessionData } from '../lib/offline-sync.ts';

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

function translateFirebaseError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: string }).code ?? '')
      : '';
  switch (code) {
    case 'auth/invalid-email':
      return 'O endereço de e-mail informado é inválido.';
    case 'auth/user-disabled':
      return 'Esta conta foi desativada.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'E-mail ou senha incorretos.';
    case 'auth/email-already-in-use':
      return 'Este e-mail já está cadastrado. Faça login ou clique em Esqueci a senha.';
    case 'auth/weak-password':
      return 'A senha deve ter no mínimo 8 caracteres, com letras e números.';
    case 'auth/too-many-requests':
      return 'Muitas tentativas em sequência. Aguarde alguns instantes e tente novamente.';
    case 'auth/popup-closed-by-user':
      return 'Login cancelado antes da conclusão.';
    case 'auth/operation-not-allowed':
      return 'Login por e-mail/senha não está habilitado no Firebase Auth.';
    default:
      return err instanceof Error ? err.message : 'Falha na autenticação.';
  }
}

const AuthContext = createContext<AuthContextValue | null>(null);
const AUTH_VERIFICATION_CACHE_KEY = 'btmfood_auth_verification_cache_v1';
const LEGACY_AUTH_TOKEN_STORAGE_KEY = 'btmfood_auth_token_v1';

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

function readCachedVerificationStatus(
  uid?: string
): AuthVerificationStatus | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(AUTH_VERIFICATION_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthVerificationStatus;
    if (!parsed) return null;
    if (uid && parsed.uid !== uid) return null;
    return parsed;
  } catch {
    return null;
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

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [portalScope, setPortalScopeState] = useState<PortalType>(() =>
    resolvePortalFromPathname()
  );
  const portalScopeRef = useRef<PortalType>(portalScope);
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

  const expireSessionAndForceLogin = useCallback(
    (message = 'Sessão expirada, entre novamente') => {
      const scoped = activePortalRef.current ?? portalScopeRef.current;
      clearStaleBrowserSessionData();
      activePortalRef.current = null;
      persistSessionToken(null, scoped);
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
      // Garante remoção de cookie no servidor caso existisse sessão anterior
      try {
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
      const activeToken =
        sessionTokenRef.current || readStoredSessionToken(currentPortal);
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
        const errPayload = await response.json().catch(() => ({}));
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
          errPayload?.error || `Erro HTTP ${response.status}`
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
        throw new Error('Servidor reiniciando. Recarregando dados...');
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

    // Immediately purge any old cached Google/Firebase browser login so it can never authenticate
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        void firebaseSignOut(auth).catch(() => {});
      }
    });

    const loadPortalSession = async () => {
      // App Entregador nunca restaura sessão automaticamente — exige login + verificação facial
      if (targetPortal === 'ENTREGADOR') {
        sessionTokenRef.current = null;
        activePortalRef.current = null;
        if (active) {
          setCustomSession(null);
          setVerificationStatus(null);
          setLoading(false);
        }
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
        if (response.ok) {
          const parsed = (await response.json().catch(() => null)) as
            | AuthVerificationStatus
            | null;
          // ISOLAMENTO ESTRITO: só aceita sessão se pertencer EXATAMENTE ao app aberto na URL atual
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
          const errJson = await response.json().catch(() => ({}));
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
        // Never restore stale role/profile from browser localStorage when server check fails
        setCustomSession(null);
        setVerificationStatus(null);
      } finally {
        window.clearTimeout(bootTimeoutId);
        if (active) setLoading(false);
      }
    };

    void loadPortalSession();

    return () => {
      active = false;
      unsubscribe();
    };
  }, [portalScope, expireSessionAndForceLogin, persistSessionToken]);

  // Single-device enforcement check for CLIENTE: detect immediately if another device logged in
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
      'Login com Google foi desativado. Entre com E-mail ou CPF e Senha cadastrados.'
    );
    return null;
  }, []);

  const signInWithEmail = useCallback(async (): Promise<User | null> => {
    setAuthError('Use o formulário de E-mail ou CPF e Senha cadastrados.');
    return null;
  }, []);

  const signUpWithEmail = useCallback(async (): Promise<User | null> => {
    setAuthError('Use a aba Criar Conta para se cadastrar.');
    return null;
  }, []);

  const portalLogin = useCallback(
    async (payload: {
      portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
      identifier: string;
      password: string;
      admSubMode?: 'ADMINISTRATIVO' | 'COLABORADOR';
    }): Promise<CustomPortalSessionInfo | null> => {
      setAuthError(null);
      try {
        const normalizedPayload = {
          ...payload,
          identifier: String(payload.identifier ?? '').trim().toLowerCase(),
        };
        const response = await fetch('/api/auth/portal-login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-BTM-Portal': payload.portal,
          },
          credentials: 'include',
          body: JSON.stringify(normalizedPayload),
        });
        const data = await response.json().catch(() => ({}));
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
              : 'Erro ao entrar. Verifique seus dados e tente novamente.'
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
    [persistSessionToken, triggerAntiHackLockout]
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
      if (typeof token === 'string' && token.trim()) {
        persistSessionToken(token, session.portal);
      }
      setCustomSession(session);
      const statusObj: AuthVerificationStatus = {
        uid: `portal:${session.portal}:${session.targetId ?? session.email}`,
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

  const portalSignup = useCallback(async (payload: Record<string, unknown>) => {
    setAuthError(null);
    try {
      const response = await fetch('/api/auth/portal-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (data?.code === 'CPF_ALREADY_EXISTS' && payload?.portal === 'CLIENTE') {
          return {
            errorCode: 'CPF_ALREADY_EXISTS',
            error: data?.error || 'Este CPF já está cadastrado no app cliente.',
          };
        }
        setAuthError(data?.error || 'Erro ao criar cadastro.');
        return null;
      }
      if (data.session) {
        applyCustomPortalSession(
          data.session as CustomPortalSessionInfo,
          Boolean(data.smtpConfigured),
          typeof data.token === 'string' ? data.token : null
        );
      }
      return data;
    } catch (err: unknown) {
      setAuthError(
        err instanceof Error ? err.message : 'Erro ao criar conta.'
      );
      return null;
    }
  }, [applyCustomPortalSession, persistSessionToken]);

  const sendPasswordReset = useCallback(async () => {
    return false;
  }, []);

  const resendFirebaseVerification = useCallback(async () => {
    return false;
  }, []);

  const reloadFirebaseUser = useCallback(async () => {
    const status = await refreshVerificationStatus();
    return Boolean(status?.emailVerificado);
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
    writeCachedVerificationStatus(null);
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
        user: null,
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
