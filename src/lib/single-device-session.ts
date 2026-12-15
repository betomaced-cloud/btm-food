import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  type DocumentData,
} from 'firebase/firestore';
import {
  auth,
  buildFirestoreErrorInfo,
  db,
  OperationType,
} from './firebase.ts';
import { getDeviceId, getDeviceInfoLabel } from './device-security.ts';

export type SingleSessionPortal = 'ADM' | 'LOJA' | 'CLIENTE' | 'ENTREGADOR';

export const SINGLE_DEVICE_KICKED_MESSAGE =
  'Você foi desconectado porque sua conta foi acessada em outro dispositivo. Não é permitido ficar logado em dois dispositivos ao mesmo tempo.';

/**
 * A Loja (LOJA) pode permanecer logada em vários dispositivos ao mesmo tempo.
 * Os demais portais continuam com trava de dispositivo único.
 */
export function isSingleDeviceEnforcedForPortal(
  portal: SingleSessionPortal
): boolean {
  return portal !== 'LOJA';
}

const SESSION_TOKEN_STORAGE_PREFIX = 'btm_single_session_token_v1_';

// Mantém o token também em memória para garantir funcionamento mesmo sem localStorage
const inMemorySessionTokens: Partial<Record<SingleSessionPortal, string>> = {};

export interface SingleDeviceSessionIdentity {
  portal: SingleSessionPortal;
  uid: string;
  targetId?: number | null;
  isSocio?: boolean;
}

interface SessionDocTarget {
  collectionName: string;
  docId: string;
  path: string;
  mode: 'PORTAL_DOC' | 'USER_DOC';
}

function getStorageKey(portal: SingleSessionPortal): string {
  return `${SESSION_TOKEN_STORAGE_PREFIX}${portal}`;
}

export function generateSingleDeviceSessionToken(): string {
  try {
    if (
      typeof crypto !== 'undefined' &&
      typeof crypto.randomUUID === 'function'
    ) {
      return `sess_${crypto.randomUUID()}`;
    }
    if (
      typeof crypto !== 'undefined' &&
      typeof crypto.getRandomValues === 'function'
    ) {
      const bytes = new Uint8Array(16);
      crypto.getRandomValues(bytes);
      const hex = Array.from(bytes)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      return `sess_${hex}`;
    }
  } catch {
    // fallback abaixo
  }
  return `sess_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
}

export function readLocalSingleSessionToken(
  portal: SingleSessionPortal
): string | null {
  const mem = inMemorySessionTokens[portal];
  if (mem) return mem;
  if (typeof window === 'undefined') return null;
  try {
    const raw =
      window.localStorage.getItem(getStorageKey(portal)) ||
      window.sessionStorage.getItem(getStorageKey(portal));
    const clean = String(raw ?? '').trim();
    if (clean) {
      inMemorySessionTokens[portal] = clean;
      return clean;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function writeLocalSingleSessionToken(
  portal: SingleSessionPortal,
  token: string | null
): void {
  if (!token) {
    delete inMemorySessionTokens[portal];
  } else {
    inMemorySessionTokens[portal] = token;
  }
  if (typeof window === 'undefined') return;
  const key = getStorageKey(portal);
  for (const storage of [window.localStorage, window.sessionStorage]) {
    try {
      if (token) {
        storage.setItem(key, token);
      } else {
        storage.removeItem(key);
      }
    } catch {
      // ignore storage errors
    }
  }
}

export function clearAllLocalSingleSessionTokens(): void {
  const portals: SingleSessionPortal[] = ['ADM', 'LOJA', 'CLIENTE', 'ENTREGADOR'];
  for (const p of portals) {
    writeLocalSingleSessionToken(p, null);
  }
}

function resolveSessionDocTarget(
  identity: SingleDeviceSessionIdentity
): SessionDocTarget | null {
  const uid = String(identity.uid || '').trim();
  const targetId =
    typeof identity.targetId === 'number' &&
    Number.isFinite(identity.targetId) &&
    identity.targetId > 0
      ? identity.targetId
      : null;

  if (identity.portal === 'CLIENTE' && targetId) {
    return {
      collectionName: 'clientes',
      docId: String(targetId),
      path: `clientes/${targetId}`,
      mode: 'PORTAL_DOC',
    };
  }
  if (identity.portal === 'ENTREGADOR' && targetId) {
    return {
      collectionName: 'entregadores',
      docId: String(targetId),
      path: `entregadores/${targetId}`,
      mode: 'PORTAL_DOC',
    };
  }
  if (identity.portal === 'LOJA' && targetId) {
    return {
      collectionName: 'lojas',
      docId: String(targetId),
      path: `lojas/${targetId}`,
      mode: 'PORTAL_DOC',
    };
  }
  if (identity.portal === 'ADM' && targetId) {
    const col = identity.isSocio ? 'socios' : 'colaboradores';
    return {
      collectionName: col,
      docId: String(targetId),
      path: `${col}/${targetId}`,
      mode: 'PORTAL_DOC',
    };
  }

  if (!uid) return null;
  return {
    collectionName: 'users',
    docId: uid,
    path: `users/${uid}`,
    mode: 'USER_DOC',
  };
}

function extractRemoteSessionToken(
  data: DocumentData | undefined,
  portal: SingleSessionPortal,
  mode: 'PORTAL_DOC' | 'USER_DOC'
): string | null {
  if (!data || typeof data !== 'object') return null;
  if (mode === 'PORTAL_DOC') {
    const raw = data.activeSessionToken;
    return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : null;
  }
  const sessions = data.activeSessions as
    | Record<string, { token?: unknown } | undefined>
    | undefined;
  const entry = sessions?.[portal];
  const raw = entry?.token;
  return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : null;
}

function extractRemoteDeviceId(
  data: DocumentData | undefined,
  portal: SingleSessionPortal,
  mode: 'PORTAL_DOC' | 'USER_DOC'
): string | null {
  if (!data || typeof data !== 'object') return null;
  if (mode === 'PORTAL_DOC') {
    const raw = data.activeDeviceId;
    return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : null;
  }
  const sessions = data.activeSessions as
    | Record<string, { deviceId?: unknown } | undefined>
    | undefined;
  const entry = sessions?.[portal];
  const raw = entry?.deviceId;
  return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : null;
}

/**
 * Registra uma nova sessão exclusiva para este dispositivo no Firestore.
 * Para LOJA, permite múltiplos dispositivos simultâneos (não substitui nem derruba outros aparelhos).
 */
export async function claimSingleDeviceSession(
  identity: SingleDeviceSessionIdentity
): Promise<string | null> {
  if (!auth.currentUser) return null;
  if (!isSingleDeviceEnforcedForPortal(identity.portal)) {
    writeLocalSingleSessionToken(identity.portal, null);
    return null;
  }
  const target = resolveSessionDocTarget(identity);
  if (!target) return null;

  const token = generateSingleDeviceSessionToken();
  writeLocalSingleSessionToken(identity.portal, token);

  const deviceId = getDeviceId();
  const deviceLabel = getDeviceInfoLabel();
  const nowIso = new Date().toISOString();

  const payload =
    target.mode === 'PORTAL_DOC'
      ? {
          activeSessionToken: token,
          activeDeviceId: deviceId,
          activeDeviceLabel: deviceLabel,
          activeSessionUpdatedAt: nowIso,
          activeSessionServerAt: serverTimestamp(),
        }
      : {
          uid: identity.uid,
          activeSessions: {
            [identity.portal]: {
              token,
              deviceId,
              deviceLabel,
              updatedAt: nowIso,
            },
          },
          updatedAt: nowIso,
        };

  try {
    await setDoc(doc(db, target.collectionName, target.docId), payload, {
      merge: true,
    });
    return token;
  } catch (err) {
    console.warn(
      'Single-device session claim warning:',
      JSON.stringify(
        buildFirestoreErrorInfo(err, OperationType.WRITE, target.path)
      )
    );
    return token;
  }
}

/**
 * Valida se a sessão local ainda é a sessão ativa no Firestore (usado ao restaurar sessão no reload).
 * - Se outro dispositivo já assumiu a conta (`remoteToken !== localToken`), retorna `{ valid: false }`.
 * - Se ainda não existe `remoteToken` no Firestore (conta antiga), assume a sessão neste dispositivo.
 */
export async function verifyRestoredSingleDeviceSession(
  identity: SingleDeviceSessionIdentity
): Promise<{ valid: boolean; token: string | null }> {
  if (!auth.currentUser) return { valid: false, token: null };
  if (!isSingleDeviceEnforcedForPortal(identity.portal)) {
    return { valid: true, token: null };
  }
  const target = resolveSessionDocTarget(identity);
  if (!target) return { valid: true, token: null };

  const localToken = readLocalSingleSessionToken(identity.portal);
  const currentDeviceId = getDeviceId();

  try {
    const snap = await getDoc(doc(db, target.collectionName, target.docId));
    const snapData = snap.exists() ? snap.data() : undefined;
    const remoteToken = snapData
      ? extractRemoteSessionToken(snapData, identity.portal, target.mode)
      : null;
    const remoteDeviceId = snapData
      ? extractRemoteDeviceId(snapData, identity.portal, target.mode)
      : null;

    if (remoteToken) {
      if (localToken && localToken === remoteToken) {
        return { valid: true, token: localToken };
      }
      if (
        remoteDeviceId &&
        currentDeviceId &&
        currentDeviceId !== 'fallback-device' &&
        remoteDeviceId === currentDeviceId
      ) {
        writeLocalSingleSessionToken(identity.portal, remoteToken);
        return { valid: true, token: remoteToken };
      }
      return { valid: false, token: null };
    }

    // Nenhum token registrado ainda no documento (ex: sessão anterior à atualização): registra agora
    const claimed = await claimSingleDeviceSession(identity);
    return { valid: true, token: claimed };
  } catch (err) {
    console.warn(
      'Single-device session verify warning:',
      JSON.stringify(
        buildFirestoreErrorInfo(err, OperationType.GET, target.path)
      )
    );
    return { valid: true, token: localToken };
  }
}

/**
 * Escuta em tempo real o documento da conta no Firestore.
 * Assim que outro dispositivo faz login e substitui `activeSessionToken`, dispara `onSessionRevoked()`.
 * Desativado para LOJA para permitir vários dispositivos conectados ao mesmo tempo.
 */
export function subscribeSingleDeviceSession(
  identity: SingleDeviceSessionIdentity,
  expectedToken: string,
  onSessionRevoked: () => void
): () => void {
  if (
    !auth.currentUser ||
    !expectedToken ||
    !isSingleDeviceEnforcedForPortal(identity.portal)
  ) {
    return () => {};
  }
  const target = resolveSessionDocTarget(identity);
  if (!target) {
    return () => {};
  }

  let revoked = false;
  const docRef = doc(db, target.collectionName, target.docId);

  const unsubscribe = onSnapshot(
    docRef,
    (snapshot) => {
      if (revoked) return;
      if (snapshot.metadata.hasPendingWrites) return;
      if (!snapshot.exists()) return;

      const remoteToken = extractRemoteSessionToken(
        snapshot.data(),
        identity.portal,
        target.mode
      );
      if (remoteToken && remoteToken !== expectedToken) {
        revoked = true;
        onSessionRevoked();
      }
    },
    (error) => {
      if (!auth.currentUser) return;
      console.warn(
        'Single-device session listener warning:',
        JSON.stringify(
          buildFirestoreErrorInfo(error, OperationType.GET, target.path)
        )
      );
    }
  );

  return () => {
    revoked = true;
    unsubscribe();
  };
}
