import { initializeApp, getApps } from 'firebase/app';
import {
  browserLocalPersistence,
  browserPopupRedirectResolver,
  browserSessionPersistence,
  getAuth,
  indexedDBLocalPersistence,
  initializeAuth,
  inMemoryPersistence,
  type Auth,
} from 'firebase/auth';
import {
  doc,
  enableNetwork,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  memoryLocalCache,
  type Firestore,
} from 'firebase/firestore';
import type { Messaging } from 'firebase/messaging';
import firebaseConfig from '../../firebase-applet-config.json';

// Garante que self.fetch / window.fetch nunca falhe com "Can only call Window.fetch on instances of Window"
// quando o Firebase Auth SDK (FetchProvider) invoca fetch desvinculado no iOS Safari / WebKit.
if (typeof window !== 'undefined' && typeof window.fetch === 'function') {
  try {
    const boundFetch = window.fetch.bind(window);
    const desc = Object.getOwnPropertyDescriptor(window, 'fetch');
    if (!desc || desc.writable) {
      window.fetch = boundFetch;
    }
  } catch {
    // ignora ambientes onde window.fetch é somente leitura
  }
}

function resolveFirebaseApiKey(): string {
  const runtimeKey =
    typeof window !== 'undefined' &&
    typeof window.__BTM_FIREBASE_API_KEY__ === 'string'
      ? window.__BTM_FIREBASE_API_KEY__.trim()
      : '';
  if (runtimeKey) return runtimeKey;

  const buildTimeKey =
    typeof import.meta.env?.VITE_FIREBASE_API_KEY === 'string'
      ? import.meta.env.VITE_FIREBASE_API_KEY.trim()
      : '';
  if (buildTimeKey) return buildTimeKey;

  return (firebaseConfig.apiKey || '').trim();
}

const resolvedFirebaseConfig = {
  ...firebaseConfig,
  apiKey: resolveFirebaseApiKey(),
};

export const FIREBASE_PROJECT_ID = (resolvedFirebaseConfig.projectId || '').trim();
export const FIREBASE_DATABASE_ID = (
  resolvedFirebaseConfig.firestoreDatabaseId || '(default)'
).trim();
export const FIREBASE_API_KEY = (resolvedFirebaseConfig.apiKey || '').trim();

export const app = getApps().length
  ? getApps()[0]
  : initializeApp(resolvedFirebaseConfig);

function createResilientFirestore(): Firestore {
  const databaseId = resolvedFirebaseConfig.firestoreDatabaseId || '(default)';
  if (typeof window === 'undefined') {
    return getFirestore(app, databaseId);
  }
  try {
    // Long-polling evita travamentos de 10s no WebChannel em proxies, Safari/iOS,
    // redes móveis e iframes, mantendo cache somente em memória (sem cache persistente).
    return initializeFirestore(
      app,
      {
        experimentalForceLongPolling: true,
        experimentalLongPollingOptions: {
          timeoutSeconds: 15,
        },
        localCache: memoryLocalCache(),
      },
      databaseId
    );
  } catch {
    return getFirestore(app, databaseId);
  }
}

export const db = createResilientFirestore();

if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    void enableNetwork(db).catch(() => {});
  });
}

function createSafeFirebaseAuth(): Auth {
  if (typeof window === 'undefined') {
    return getAuth(app);
  }
  try {
    // Mantém o login persistido no dispositivo (IndexedDB / localStorage) até o usuário clicar em "Sair"
    return initializeAuth(app, {
      persistence: [
        indexedDBLocalPersistence,
        browserLocalPersistence,
        browserSessionPersistence,
        inMemoryPersistence,
      ],
      popupRedirectResolver: browserPopupRedirectResolver,
    });
  } catch {
    return getAuth(app);
  }
}

export const auth = createSafeFirebaseAuth();
auth.languageCode = 'pt-BR';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function buildFirestoreErrorInfo(
  error: unknown,
  operationType: OperationType,
  path: string | null
): FirestoreErrorInfo {
  return {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
}

export { isFirebaseSdkError, toFriendlyClientError } from './client-error-utils.ts';

function describePermissionTarget(
  operationType: OperationType,
  path: string | null
): string {
  const cleanPath = String(path || '').trim().toLowerCase();
  const col = cleanPath.split('/')[0] || '';
  const opVerb =
    operationType === OperationType.DELETE
      ? 'excluir'
      : operationType === OperationType.WRITE ||
        operationType === OperationType.CREATE ||
        operationType === OperationType.UPDATE
      ? 'alterar'
      : 'acessar';

  if (col === 'lojas') {
    if (cleanPath.includes('financeirorepasses')) {
      return 'acessar os dados financeiros da loja';
    }
    return `${opVerb} os dados da loja`;
  }
  if (col === 'pedidos') return `${opVerb} este pedido`;
  if (col === 'pedidomensagens') return `${opVerb} mensagens do chat do pedido`;
  if (col === 'notificacoes') return `${opVerb} notificações`;
  if (col === 'loja_historico') return `${opVerb} o histórico da loja`;
  if (
    col === 'loja_colaboradores' ||
    col === 'loja_colaborador_auth' ||
    col === 'loja_colaborador_usernames'
  ) {
    return `${opVerb} colaboradores da loja`;
  }
  if (
    col === 'loja_pins' ||
    col === 'loja_colaborador_pins' ||
    col === 'loja_colaborador_user_pins'
  ) {
    return `${opVerb} o PIN de proteção`;
  }
  if (col === 'financeiro' || col === 'repasses' || col === 'registros') {
    return 'acessar este recurso restrito';
  }
  return `${opVerb} este recurso`;
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo = buildFirestoreErrorInfo(error, operationType, path);
  const code =
    error && typeof error === 'object' && 'code' in error
      ? String((error as { code?: unknown }).code || '')
      : '';
  const isColaborador = Boolean(
    errInfo.authInfo.email?.toLowerCase().endsWith('.loja-colab@portal.btmfood.app')
  );
  console.error(
    'Firestore Error: ',
    JSON.stringify({ ...errInfo, code, isColaborador })
  );
  const rawMsg = String(errInfo.error || '').toLowerCase();
  if (
    code.toLowerCase().includes('permission') ||
    rawMsg.includes('permission') ||
    rawMsg.includes('insufficient') ||
    rawMsg.includes('permission_denied')
  ) {
    const targetDesc = describePermissionTarget(operationType, path);
    const tagged = new Error(`Você não tem permissão para ${targetDesc}.`);
    (tagged as Error & { code?: string; operationType?: string; path?: string | null }).code =
      'permission-denied';
    (tagged as Error & { code?: string; operationType?: string; path?: string | null }).operationType =
      operationType;
    (tagged as Error & { code?: string; operationType?: string; path?: string | null }).path =
      path;
    throw tagged;
  }
  if (rawMsg.includes('quota') || rawMsg.includes('resource-exhausted')) {
    throw new Error(
      'Limite temporário de uso do servidor atingido. Tente novamente mais tarde.'
    );
  }
  if (rawMsg.includes('unavailable') || rawMsg.includes('offline') || rawMsg.includes('network')) {
    throw new Error(
      'Sem conexão com o servidor no momento. Verifique sua internet e tente novamente.'
    );
  }
  throw new Error(
    'Não foi possível salvar agora. Verifique sua conexão e tente novamente.'
  );
}

async function probeFirestoreRestReachability(): Promise<
  'reachable' | 'misconfigured' | 'network-unreachable'
> {
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return 'reachable';
  }
  const projectId = (resolvedFirebaseConfig.projectId || '').trim();
  const databaseId = (
    resolvedFirebaseConfig.firestoreDatabaseId || '(default)'
  ).trim();
  const apiKey = (resolvedFirebaseConfig.apiKey || '').trim();
  if (!projectId || !apiKey) {
    return 'misconfigured';
  }

  const controller =
    typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = window.setTimeout(() => controller?.abort(), 5000);
  try {
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      projectId
    )}/databases/${encodeURIComponent(
      databaseId
    )}/documents/test/connection?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
      signal: controller?.signal,
    });
    if (res.status === 400) {
      return 'misconfigured';
    }
    if (res.status === 404) {
      const bodyText = await res.text().catch(() => '');
      if (
        bodyText.includes('database') &&
        bodyText.includes('does not exist')
      ) {
        return 'misconfigured';
      }
    }
    return 'reachable';
  } catch {
    return 'network-unreachable';
  } finally {
    window.clearTimeout(timer);
  }
}

async function testConnection(): Promise<void> {
  if (typeof window === 'undefined') return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;

  const probe = await probeFirestoreRestReachability();
  if (probe === 'misconfigured') {
    console.error('Please check your Firebase configuration.');
    return;
  }
  if (probe === 'network-unreachable') {
    return;
  }

  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.warn(
        'Firestore WebChannel demorou para responder na verificação inicial; reconectando automaticamente.'
      );
      void enableNetwork(db).catch(() => {});
    }
  }
}

if (typeof window !== 'undefined') {
  const scheduleConnectionTest = () => {
    window.setTimeout(() => {
      void testConnection();
    }, 1200);
  };
  if (document.readyState === 'complete') {
    scheduleConnectionTest();
  } else {
    window.addEventListener('load', scheduleConnectionTest, { once: true });
  }
}

let cachedMessagingPromise: Promise<Messaging | null> | null = null;

export function getFirebaseMessagingSafe(): Promise<Messaging | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (!cachedMessagingPromise) {
    cachedMessagingPromise = (async () => {
      try {
        const mod = await import('firebase/messaging');
        const supported = await mod.isSupported();
        if (!supported) return null;
        return mod.getMessaging(app);
      } catch {
        return null;
      }
    })();
  }
  return cachedMessagingPromise;
}
