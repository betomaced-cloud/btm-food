import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import type { Messaging } from 'firebase/messaging';
import firebaseConfig from '../../firebase-applet-config.json';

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

export const auth = getAuth(app);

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
