import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Capacitor } from '@capacitor/core';
import { SocialLogin } from '@capgo/capacitor-social-login';
import {
  GoogleAuthProvider,
  User,
  UserCredential,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
} from 'firebase/auth';
import firebaseAppletConfig from '../../firebase-applet-config.json';
import { auth } from '../lib/firebase.ts';
import {
  isRegisteredAdmInFirestore,
  registerAdmInFirestore,
} from '../lib/firestore-adm.ts';
import {
  clearFailedAttemptsForEmail,
  clearForcedPasswordResetState,
  hashPasswordForHistory,
  markForcedResetEmailSent,
  recordFailedPasswordAttempt,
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
  checkDuplicateInPortalCollection,
  executeFirestoreApi,
  findAdmStaffByEmail,
  findPortalTargetByEmail,
  PortalDuplicateAccountError,
  type ScopedAccountPortal,
} from '../lib/firestore-api.ts';
import { clearStaleBrowserSessionData } from '../lib/offline-sync.ts';
import { purgeAllBrowserCachesAndStorage } from '../lib/local-media-cache.ts';

const GOOGLE_WEB_CLIENT_ID = String(
  (firebaseAppletConfig as { oAuthClientId?: string }).oAuthClientId ||
    '1082445603077-o7ltl8b29iac1gdodsfccfufcupprdqc.apps.googleusercontent.com'
).trim();

let nativeGoogleInitialized = false;

async function ensureNativeGoogleInitialized(): Promise<void> {
  if (nativeGoogleInitialized || !Capacitor.isNativePlatform()) return;
  await SocialLogin.initialize({
    google: {
      webClientId: GOOGLE_WEB_CLIENT_ID,
      mode: 'online',
      skipAuthOnlyAuthorizationAfterSignIn: true,
    },
  });
  nativeGoogleInitialized = true;
}

async function authenticateWithGoogleInApp(): Promise<UserCredential> {
  if (Capacitor.isNativePlatform()) {
    await ensureNativeGoogleInitialized();
    let loginRes;
    try {
      // Abre a janelinha nativa (bottom sheet) de seleção de conta Google dentro do app
      loginRes = await SocialLogin.login({
        provider: 'google',
        options: {
          scopes: ['email', 'profile'],
          style: 'bottom',
          filterByAuthorizedAccounts: false,
          autoSelectEnabled: false,
        },
      });
    } catch (bottomErr: unknown) {
      const msg = String(
        bottomErr instanceof Error ? bottomErr.message : bottomErr ?? ''
      ).toLowerCase();
      if (
        msg.includes('cancel') ||
        msg.includes('dismiss') ||
        msg.includes('user_canceled')
      ) {
        throw { code: 'auth/popup-closed-by-user' };
      }
      // Fallback para o diálogo padrão nativo do Google dentro do app
      loginRes = await SocialLogin.login({
        provider: 'google',
        options: {
          scopes: ['email', 'profile'],
          style: 'standard',
        },
      });
    }

    const result = loginRes?.result;
    const idToken =
      result && result.responseType === 'online' ? result.idToken : null;
    const accessToken =
      result && result.responseType === 'online'
        ? result.accessToken?.token ?? undefined
        : undefined;

    if (!idToken) {
      throw new Error(
        'Não foi possível validar sua conta Google. Tente novamente.'
      );
    }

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
  portalGoogleLogin: (payload: {
    portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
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
  sendPasswordReset: (
    email: string,
    portal?: AccountPortalKind
  ) => Promise<boolean>;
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
  const code = getFirebaseErrorCode(err);
  const rawMessage = err instanceof Error ? err.message : String(err ?? '');
  if (code === 'auth/network-request-failed') {
    console.warn('[BTMFood Auth] network-request-failed:', err);
  }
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
      return 'Esse e-mail não tem conta.';
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'E-mail ou senha incorretos';
    case 'auth/email-already-in-use':
      return 'Este e-mail já está cadastrado. Faça login ou clique em Esqueci minha senha.';
    case 'auth/weak-password':
      return 'A senha deve ter no mínimo 6 caracteres (recomendado 8 caracteres com letras e números).';
    case 'auth/too-many-requests':
      return 'Muitas tentativas em sequência. Aguarde alguns instantes e tente novamente.';
    case 'auth/network-request-failed':
      return 'Falha temporária de conexão com o servidor de cadastro/login. Verifique sua internet (Wi-Fi/4G), desative VPN ou bloqueador se houver e toque novamente.';
    case 'auth/popup-closed-by-user':
      return 'Login com Google cancelado antes da conclusão.';
    case 'auth/cancelled-popup-request':
      return 'Uma janela de login com Google já está aberta. Conclua ou feche a janela e tente novamente.';
    case 'auth/popup-blocked':
      return 'O navegador bloqueou a janela do Google. Permita pop-ups para este site e toque novamente em Continuar com Google.';
    case 'auth/account-exists-with-different-credential':
      return 'Este e-mail já está cadastrado com outro método de entrada. Entre com seu e-mail e senha.';
    case 'auth/operation-not-allowed':
      return 'Este método de login ainda não está ativado no Firebase Authentication.';
    case 'auth/unauthorized-domain':
      return 'Este domínio ainda não foi autorizado no Firebase Authentication (adicione o domínio em Authentication → Settings → Authorized domains).';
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
    window.localStorage.removeItem(FIREBASE_PORTAL_STORAGE_KEY);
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
    window.localStorage.removeItem(FIREBASE_PORTAL_STORAGE_KEY);
    const raw = window.sessionStorage.getItem(FIREBASE_PORTAL_STORAGE_KEY);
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
    window.localStorage.removeItem(FIREBASE_PORTAL_STORAGE_KEY);
    if (!portal || portal === 'ENTREGADOR') {
      window.sessionStorage.removeItem(FIREBASE_PORTAL_STORAGE_KEY);
    } else {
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

  const clearAuthError = useCallback(() => setAuthError(null), []);
  const setAuthErrorMessage = useCallback(
    (msg: string | null) => setAuthError(msg),
    []
  );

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
        const portal = activePortalRef.current ?? portalScopeRef.current;
        const emailNorm = (fbUser.email || '').trim().toLowerCase();
        let overrides: Partial<CustomPortalSessionInfo> | undefined;
        if (portal === 'CLIENTE' || portal === 'LOJA' || portal === 'ENTREGADOR') {
          const resolved = await findPortalTargetByEmail(portal, emailNorm);
          if (resolved) {
            overrides = {
              targetId: resolved.id,
              email: resolved.email || emailNorm,
              nome: resolved.nome || undefined,
            };
          }
        }
        const fbSession = buildFirebasePortalSession(fbUser, portal, overrides);
        const status: AuthVerificationStatus = {
          uid: fbUser.uid,
          email: fbSession.email,
          emailVerificado: true,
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
          lastPortal === targetPortal ||
          (targetPortal === 'ADM' && emailNorm === 'beto.maced@gmail.com');

        if (!isPortalAllowedForAutoRestore || !emailNorm) {
          setCustomSession(null);
          setVerificationStatus(null);
          setLoading(false);
          return;
        }

        void (async () => {
          try {
            if (targetPortal === 'CLIENTE' || targetPortal === 'LOJA') {
              const resolved = await findPortalTargetByEmail(
                targetPortal,
                emailNorm
              ).catch(() => null);
              if (!active) return;
              const fbSession = buildFirebasePortalSession(fbUser, targetPortal, {
                targetId: resolved?.id ?? null,
                email: emailNorm,
                nome:
                  resolved?.nome ||
                  fbUser.displayName ||
                  emailNorm.split('@')[0],
                emailVerificado: true,
              });
              applyFirebaseSession(fbUser, fbSession, false, null);
              setLoading(false);
              return;
            }

            if (targetPortal === 'ADM') {
              const isAdm = await isRegisteredAdmInFirestore(
                fbUser.uid,
                emailNorm
              );
              if (!active) return;
              if (isAdm) {
                const fbSession = buildFirebasePortalSession(fbUser, 'ADM');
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
        return;
      }

      activePortalRef.current = null;
      setCustomSession(null);
      setVerificationStatus(null);
      setLoading(false);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [portalScope, applyFirebaseSession]);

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
        const cred = await withAuthNetworkRetry(() =>
          signInWithEmailAndPassword(
            auth,
            email.trim().toLowerCase(),
            password
          )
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
        const cred = await withAuthNetworkRetry(() =>
          createUserWithEmailAndPassword(
            auth,
            email.trim().toLowerCase(),
            password
          )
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
      const cleanEmail = String(payload.identifier ?? '').trim().toLowerCase();
      if (!cleanEmail || !cleanEmail.includes('@')) {
        setAuthError('Informe um endereço de e-mail válido.');
        return null;
      }

      // Login 100% sincronizado com Firebase Auth — NUNCA verifica Firestore antes de autenticar
      setSuppressAutoSessionRestore(true);
      try {
        const cred = await withAuthNetworkRetry(() =>
          signInWithEmailAndPassword(auth, cleanEmail, payload.password)
        );
        const fbUser = cred.user;

        let sessionOverrides: Partial<CustomPortalSessionInfo> = {
          email: cleanEmail,
          nome: fbUser.displayName || cleanEmail.split('@')[0],
          emailVerificado: true,
        };

        if (
          payload.portal === 'CLIENTE' ||
          payload.portal === 'LOJA' ||
          payload.portal === 'ENTREGADOR'
        ) {
          // Carrega apenas metadados opcionais (targetId/nome) após o login sem jamais bloquear o acesso
          const profile = await findPortalTargetByEmail(
            payload.portal,
            cleanEmail
          ).catch(() => null);
          if (profile) {
            sessionOverrides = {
              targetId: profile.id,
              email: cleanEmail,
              nome:
                profile.nome ||
                fbUser.displayName ||
                cleanEmail.split('@')[0],
              emailVerificado: true,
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
        applyFirebaseSession(fbUser, fbSession, false, null);
        return fbSession;
      } catch (err: unknown) {
        const fbCode = getFirebaseErrorCode(err);
        if (
          fbCode === 'auth/invalid-credential' ||
          fbCode === 'auth/wrong-password'
        ) {
          setAuthError('E-mail ou senha incorretos');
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
    }): Promise<CustomPortalSessionInfo | null> => {
      setAuthError(null);
      setSuppressAutoSessionRestore(true);
      try {
        const cred = await authenticateWithGoogleInApp();
        const fbUser = cred.user;
        const googleEmail = String(fbUser.email ?? '').trim().toLowerCase();
        if (!googleEmail || !googleEmail.includes('@')) {
          await firebaseSignOut(auth).catch(() => {});
          setAuthError(
            'Não foi possível obter o e-mail da sua conta Google. Tente novamente.'
          );
          return null;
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

        if (scopedPortal === 'CLIENTE') {
          let resolvedTarget = await findPortalTargetByEmail(
            'CLIENTE',
            googleEmail
          );
          if (!resolvedTarget) {
            try {
              const created = await executeFirestoreApi<{ id?: number }>(
                '/api/clientes',
                {
                  method: 'POST',
                  body: JSON.stringify({
                    uid: fbUser.uid,
                    nome: displayName,
                    email: googleEmail,
                    authEmail: googleEmail,
                    telefone: '',
                    cpf: '',
                    endereco: '',
                    cidade: '',
                    termosAceitos: true,
                    emailVerificado: true,
                  }),
                }
              );
              const createdId =
                typeof created?.id === 'number' && created.id > 0
                  ? created.id
                  : null;
              resolvedTarget = {
                id: createdId ?? 0,
                nome: displayName,
                email: googleEmail,
                authEmail: googleEmail,
                emailVerificado: true,
              };
            } catch (createErr: unknown) {
              if (createErr instanceof PortalDuplicateAccountError) {
                resolvedTarget = await findPortalTargetByEmail(
                  'CLIENTE',
                  googleEmail
                );
              } else {
                throw createErr;
              }
            }
          }

          sessionOverrides = {
            targetId:
              resolvedTarget && resolvedTarget.id > 0
                ? resolvedTarget.id
                : null,
            email: resolvedTarget?.email || googleEmail,
            nome: resolvedTarget?.nome || displayName,
            emailVerificado: true,
          };
        } else if (scopedPortal === 'LOJA' || scopedPortal === 'ENTREGADOR') {
          const resolvedTarget = await findPortalTargetByEmail(
            scopedPortal,
            googleEmail
          );
          if (!resolvedTarget) {
            await firebaseSignOut(auth).catch(() => {});
            activePortalRef.current = null;
            setUser(null);
            setCustomSession(null);
            setVerificationStatus(null);
            setAuthError(
              scopedPortal === 'LOJA'
                ? 'Esta conta Google ainda não tem loja cadastrada no BTM Negócios. Clique em "Crie uma conta" para cadastrar sua loja.'
                : 'Esta conta Google ainda não tem cadastro no App Entregador. Clique em "Crie uma conta" para fazer seu cadastro.'
            );
            return null;
          }
          sessionOverrides = {
            targetId: resolvedTarget.id,
            email: resolvedTarget.email || googleEmail,
            nome: resolvedTarget.nome || displayName,
            emailVerificado: true,
          };
        } else if (
          payload.portal === 'ADM' &&
          payload.admSubMode === 'COLABORADOR'
        ) {
          const staff = await findAdmStaffByEmail(googleEmail);
          if (!staff) {
            await firebaseSignOut(auth).catch(() => {});
            activePortalRef.current = null;
            setUser(null);
            setCustomSession(null);
            setVerificationStatus(null);
            setAuthError(
              'Esta conta Google não está cadastrada como Colaborador ou Sócio ativo.'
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
            googleEmail
          );
          if (!isAdm) {
            await firebaseSignOut(auth).catch(() => {});
            activePortalRef.current = null;
            setUser(null);
            setCustomSession(null);
            setVerificationStatus(null);
            setAuthError(
              'Esta conta Google não possui permissão de Administrador no BTMFood.'
            );
            return null;
          }
          sessionOverrides = {
            emailVerificado: true,
          };
        }

        clearForcedPasswordResetState(googleEmail);
        clearFailedAttemptsForEmail(googleEmail);
        wrongPasswordCountRef.current = 0;

        const fbSession = buildFirebasePortalSession(
          fbUser,
          payload.portal,
          sessionOverrides
        );
        void recordRegisteredAccountEmail(googleEmail, payload.portal);
        applyFirebaseSession(fbUser, fbSession, false, null);
        return fbSession;
      } catch (err: unknown) {
        setAuthError(translateFirebaseError(err));
        return null;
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

      setSuppressAutoSessionRestore(true);
      try {
        // 1. Cria a conta diretamente no Firebase Auth com o e-mail em minúsculo
        let fbUser: User | null = null;
        try {
          const cred = await withAuthNetworkRetry(() =>
            createUserWithEmailAndPassword(auth, email, password)
          );
          fbUser = cred.user;
        } catch (err: unknown) {
          setAuthError(translateFirebaseError(err));
          return null;
        }

        if (nome) {
          await updateProfile(fbUser, { displayName: nome }).catch(() => {});
        }
        clearForcedPasswordResetState(email);

        // 2. Depois de criar no Firebase Auth, salva no Firestore com o MESMO UID e MESMO e-mail em minúsculo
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
                  authEmail: email,
                  nome,
                  emailVerificado: true,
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
                  authEmail: email,
                  nome,
                  emailVerificado: true,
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
                  authEmail: email,
                  nome,
                  emailVerificado: true,
                }),
              }
            );
            createdTargetId =
              typeof created?.id === 'number' ? created.id : null;
          }
        } catch (err: unknown) {
          await fbUser.delete().catch(() => {});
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

        void recordRegisteredAccountEmail(email, portal);

        const fbSession = buildFirebasePortalSession(fbUser, portal, {
          targetId: createdTargetId,
          email,
          nome: nome || fbUser.displayName || email.split('@')[0],
          emailVerificado: true,
        });
        applyFirebaseSession(fbUser, fbSession, false, null);
        return {
          session: fbSession,
          email,
          targetId: createdTargetId,
          smtpConfigured: false,
          sent: false,
          needsEmailVerification: false,
        };
      } finally {
        setSuppressAutoSessionRestore(false);
      }
    },
    [applyFirebaseSession]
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
        // Recuperação 100% pelo Firebase Auth — NÃO verifica Firestore
        await withAuthNetworkRetry(() =>
          sendPasswordResetEmail(auth, cleanEmail)
        );
        markForcedResetEmailSent(cleanEmail);
        return true;
      } catch (err: unknown) {
        const fbCode = getFirebaseErrorCode(err);
        if (fbCode === 'auth/user-not-found') {
          setAuthError('Esse e-mail não tem conta.');
        } else {
          setAuthError(translateFirebaseError(err));
        }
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
    try {
      await firebaseSignOut(auth);
    } catch {
      // ignore sign-out error
    }
    if (Capacitor.isNativePlatform()) {
      await SocialLogin.logout({ provider: 'google' }).catch(() => {});
    }
    clearStaleBrowserSessionData();
    activePortalRef.current = null;
    persistSessionToken(null, currentPortal);
    writeLastFirebasePortal(null);
    writeCachedVerificationStatus(null);
    await purgeAllBrowserCachesAndStorage();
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
        portalGoogleLogin,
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
