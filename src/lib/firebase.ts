import { initializeApp, getApps } from 'firebase/app';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  getAuth,
  initializeAuth,
  inMemoryPersistence,
  type Auth,
} from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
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

export const app = getApps().length
  ? getApps()[0]
  : initializeApp(resolvedFirebaseConfig);

export const db = getFirestore(
  app,
  resolvedFirebaseConfig.firestoreDatabaseId || '(default)'
);

function createSafeFirebaseAuth(): Auth {
  if (typeof window === 'undefined') {
    return getAuth(app);
  }
  try {
    // Evita travamentos do IndexedDB e bloqueio de iframe cross-origin no iOS Safari / PWA
    return initializeAuth(app, {
      persistence: [
        browserLocalPersistence,
        browserSessionPersistence,
        inMemoryPersistence,
      ],
    });
  } catch {
    return getAuth(app);
  }
}

export const auth = createSafeFirebaseAuth();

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

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo = buildFirestoreErrorInfo(error, operationType, path);
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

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
