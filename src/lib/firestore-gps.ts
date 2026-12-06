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

const GPS_CHANNEL_NAME = 'btmfood_live_driver_gps_v1';
const localDriversById: Record<number, FirestoreDriverGpsDoc> = {};
const onlineListeners = new Set<
  (driversById: Record<number, FirestoreDriverGpsDoc>) => void
>();
const singleDriverListeners = new Map<
  number,
  Set<(docData: FirestoreDriverGpsDoc | null) => void>
>();

let broadcastChannel: BroadcastChannel | null = null;

function getOnlineSnapshot(): Record<number, FirestoreDriverGpsDoc> {
  const next: Record<number, FirestoreDriverGpsDoc> = {};
  for (const doc of Object.values(localDriversById)) {
    if (doc.online) {
      next[doc.id] = doc;
    }
  }
  return next;
}

function notifyAllSubscribers(updatedId?: number): void {
  if (onlineListeners.size > 0) {
    const snapshot = getOnlineSnapshot();
    onlineListeners.forEach((cb) => cb(snapshot));
  }
  if (typeof updatedId === 'number') {
    const set = singleDriverListeners.get(updatedId);
    if (set && set.size > 0) {
      const current = localDriversById[updatedId] ?? null;
      set.forEach((cb) => cb(current));
    }
  }
}

function applyIncomingGpsDoc(doc: FirestoreDriverGpsDoc): void {
  if (!Number.isInteger(doc.id) || doc.id <= 0) return;
  if (!Number.isFinite(doc.lat) || !Number.isFinite(doc.lng)) return;
  localDriversById[doc.id] = doc;
  notifyAllSubscribers(doc.id);
}

function ensureBroadcastChannel(): BroadcastChannel | null {
  if (typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') {
    return null;
  }
  if (!broadcastChannel) {
    try {
      broadcastChannel = new BroadcastChannel(GPS_CHANNEL_NAME);
      broadcastChannel.onmessage = (event: MessageEvent<unknown>) => {
        const payload = event.data as Partial<FirestoreDriverGpsDoc> | null;
        if (
          payload &&
          typeof payload.id === 'number' &&
          typeof payload.lat === 'number' &&
          typeof payload.lng === 'number'
        ) {
          applyIncomingGpsDoc({
            id: payload.id,
            lat: payload.lat,
            lng: payload.lng,
            geohash:
              typeof payload.geohash === 'string' && payload.geohash
                ? payload.geohash
                : encodeGeohash(payload.lat, payload.lng, 9),
            online: Boolean(payload.online),
            atualizadoEmMs:
              typeof payload.atualizadoEmMs === 'number'
                ? payload.atualizadoEmMs
                : Date.now(),
            nome: typeof payload.nome === 'string' ? payload.nome : undefined,
          });
        }
      };
    } catch {
      broadcastChannel = null;
    }
  }
  return broadcastChannel;
}

/**
 * Broadcasts driver live location locally across same-origin tabs alongside the
 * authoritative PostgreSQL backend (/api/entregadores/:id/gps).
 * Does not call Cloud Firestore (Firestore API is not provisioned on this Cloud SQL project).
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

  const existing = localDriversById[entregadorId];
  const hasCoords =
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    Number.isFinite(lat) &&
    Number.isFinite(lng);

  const nextLat = hasCoords ? lat : existing?.lat;
  const nextLng = hasCoords ? lng : existing?.lng;
  if (typeof nextLat !== 'number' || typeof nextLng !== 'number') {
    if (!online && existing) {
      const offlineDoc: FirestoreDriverGpsDoc = {
        ...existing,
        online: false,
        atualizadoEmMs: Date.now(),
      };
      applyIncomingGpsDoc(offlineDoc);
      try {
        ensureBroadcastChannel()?.postMessage(offlineDoc);
      } catch {
        // Ignore cross-tab channel errors
      }
    }
    return;
  }

  const nextDoc: FirestoreDriverGpsDoc = {
    id: entregadorId,
    lat: nextLat,
    lng: nextLng,
    geohash: encodeGeohash(nextLat, nextLng, 9),
    online: Boolean(online),
    atualizadoEmMs: Date.now(),
    ...(nome ? { nome } : existing?.nome ? { nome: existing.nome } : {}),
  };

  applyIncomingGpsDoc(nextDoc);
  try {
    ensureBroadcastChannel()?.postMessage(nextDoc);
  } catch {
    // Ignore cross-tab channel errors
  }
}

/**
 * Subscribes to same-origin live driver GPS broadcasts (cross-device updates
 * come continuously from the PostgreSQL backend polling).
 */
export function subscribeOnlineDriversFirestore(
  onUpdate: (driversById: Record<number, FirestoreDriverGpsDoc>) => void
): () => void {
  ensureBroadcastChannel();
  onlineListeners.add(onUpdate);
  onUpdate(getOnlineSnapshot());
  return () => {
    onlineListeners.delete(onUpdate);
  };
}

/**
 * Subscribes to a single driver's same-origin live GPS updates (cross-device
 * updates come continuously from the PostgreSQL backend polling).
 */
export function subscribeDriverGpsFirestore(
  entregadorId: number | null | undefined,
  onUpdate: (docData: FirestoreDriverGpsDoc | null) => void
): () => void {
  if (!entregadorId || !Number.isInteger(entregadorId) || entregadorId <= 0) {
    onUpdate(null);
    return () => {};
  }

  ensureBroadcastChannel();
  let set = singleDriverListeners.get(entregadorId);
  if (!set) {
    set = new Set();
    singleDriverListeners.set(entregadorId, set);
  }
  set.add(onUpdate);
  onUpdate(localDriversById[entregadorId] ?? null);

  return () => {
    const currentSet = singleDriverListeners.get(entregadorId);
    if (!currentSet) return;
    currentSet.delete(onUpdate);
    if (currentSet.size === 0) {
      singleDriverListeners.delete(entregadorId);
    }
  };
}
