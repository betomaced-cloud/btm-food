import {
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { firestore } from './firebase.ts';
import { encodeGeohash } from './geohash.ts';

export interface FirestoreDriverGpsDoc {
  id: number;
  lat: number;
  lng: number;
  geohash: string;
  online: boolean;
  atualizadoEmMs: number | null;
  nome?: string;
}

function parseTimestampMs(raw: unknown): number | null {
  if (!raw) return null;
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
  if (typeof raw === 'string') {
    const parsed = Date.parse(raw);
    return Number.isFinite(parsed) ? parsed : null;
  }
  if (
    typeof raw === 'object' &&
    raw !== null &&
    'toMillis' in raw &&
    typeof (raw as Timestamp).toMillis === 'function'
  ) {
    return (raw as Timestamp).toMillis();
  }
  return null;
}

/**
 * Persists driver live location in Firestore at entregadores/{id}
 * with fields: lat, lng, geohash, atualizadoEm, online.
 */
export async function syncDriverGpsToFirestore(params: {
  entregadorId: number;
  online: boolean;
  lat?: number | null;
  lng?: number | null;
  nome?: string;
}): Promise<void> {
  const { entregadorId, online, lat, lng, nome } = params;
  if (!Number.isInteger(entregadorId) || entregadorId <= 0) return;

  try {
    const ref = doc(firestore, 'entregadores', String(entregadorId));
    if (
      online &&
      typeof lat === 'number' &&
      typeof lng === 'number' &&
      Number.isFinite(lat) &&
      Number.isFinite(lng)
    ) {
      await setDoc(
        ref,
        {
          lat,
          lng,
          geohash: encodeGeohash(lat, lng, 9),
          atualizadoEm: serverTimestamp(),
          online: true,
          ...(nome ? { nome } : {}),
        },
        { merge: true }
      );
    } else {
      await setDoc(
        ref,
        {
          online: false,
          atualizadoEm: serverTimestamp(),
          ...(typeof lat === 'number' &&
          typeof lng === 'number' &&
          Number.isFinite(lat) &&
          Number.isFinite(lng)
            ? {
                lat,
                lng,
                geohash: encodeGeohash(lat, lng, 9),
              }
            : {}),
          ...(nome ? { nome } : {}),
        },
        { merge: true }
      );
    }
  } catch (err) {
    // Non-fatal fallback: PostgreSQL backend GPS update remains active even if Firestore rules block writes
    console.warn('[Firestore GPS] Não foi possível sincronizar entregadores/' + entregadorId, err);
  }
}

/**
 * Subscribes in real time to all ONLINE drivers stored in Firestore entregadores/{id}.
 */
export function subscribeOnlineDriversFirestore(
  onUpdate: (driversById: Record<number, FirestoreDriverGpsDoc>) => void
): () => void {
  try {
    const q = query(
      collection(firestore, 'entregadores'),
      where('online', '==', true)
    );
    return onSnapshot(
      q,
      (snapshot) => {
        const next: Record<number, FirestoreDriverGpsDoc> = {};
        snapshot.forEach((snap) => {
          const id = Number(snap.id);
          const data = snap.data() as Record<string, unknown>;
          const lat = Number(data.lat);
          const lng = Number(data.lng);
          if (
            Number.isInteger(id) &&
            id > 0 &&
            Number.isFinite(lat) &&
            Number.isFinite(lng)
          ) {
            next[id] = {
              id,
              lat,
              lng,
              geohash:
                typeof data.geohash === 'string' && data.geohash
                  ? data.geohash
                  : encodeGeohash(lat, lng, 9),
              online: Boolean(data.online),
              atualizadoEmMs: parseTimestampMs(data.atualizadoEm),
              nome: typeof data.nome === 'string' ? data.nome : undefined,
            };
          }
        });
        onUpdate(next);
      },
      (err) => {
        console.warn('[Firestore GPS] Listener online indisponível:', err);
      }
    );
  } catch {
    return () => {};
  }
}

/**
 * Subscribes in real time to a single driver's location in Firestore entregadores/{id}.
 */
export function subscribeDriverGpsFirestore(
  entregadorId: number | null | undefined,
  onUpdate: (docData: FirestoreDriverGpsDoc | null) => void
): () => void {
  if (!entregadorId || !Number.isInteger(entregadorId) || entregadorId <= 0) {
    onUpdate(null);
    return () => {};
  }

  try {
    const ref = doc(firestore, 'entregadores', String(entregadorId));
    return onSnapshot(
      ref,
      (snap) => {
        if (!snap.exists()) {
          onUpdate(null);
          return;
        }
        const data = snap.data() as Record<string, unknown>;
        const lat = Number(data.lat);
        const lng = Number(data.lng);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
          onUpdate(null);
          return;
        }
        onUpdate({
          id: entregadorId,
          lat,
          lng,
          geohash:
            typeof data.geohash === 'string' && data.geohash
              ? data.geohash
              : encodeGeohash(lat, lng, 9),
          online: Boolean(data.online),
          atualizadoEmMs: parseTimestampMs(data.atualizadoEm),
          nome: typeof data.nome === 'string' ? data.nome : undefined,
        });
      },
      (err) => {
        console.warn(
          '[Firestore GPS] Listener do entregador #' + entregadorId + ' indisponível:',
          err
        );
      }
    );
  } catch {
    return () => {};
  }
}
