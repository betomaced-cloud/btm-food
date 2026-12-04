import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import type { Messaging } from 'firebase/messaging';
import firebaseConfig from '../../firebase-applet-config.json';

export const app = getApps().length
  ? getApps()[0]
  : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const firestore = getFirestore(app);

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
