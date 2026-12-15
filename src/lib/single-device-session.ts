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
  'Você foi desconectado porque sua conta foi acessada em outro dispositivo.';

/**
 * A Loja (LOJA) permite múltiplos dispositivos simultâneos sem limite e nunca derruba sessão.
 * Os demais portais (CLIENTE, ENTREGADOR, ADM) mantêm a trava de dispositivo único (último login ganha).
 */
export function isSingleDeviceEnforcedForPortal(
  portal: SingleSessionPortal
): boolean {
  return portal !== 'LOJA';
}

const SESSION_TOKEN_STORAGE_PREFIX = 'btm_single_session_token_v1_';
const SESSION_CLAIMED_AT_STORAGE_PREFIX = 'btm_single_session_claimed_at_v1_';

// Mantém token e timestamp também em memória para garantir funcionamento mesmo com storage restrito
const inMemorySessionTokens: Partial<Record<SingleSessionPortal, string>> = {};
const inMemoryClaimedAtMs: Partial<Record<SingleSessionPortal, number>> = {};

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

function getClaimedAtStorageKey(portal: SingleSessionPortal): string {
  return `${SESSION_CLAIMED_AT_STORAGE_PREFIX}${portal}`;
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
  if (!isSingleDeviceEnforcedForPortal(portal)) {
    return null;
  }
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
  token: string | null,
  claimedAtMs?: number | null
): void {
  if (!token) {
    delete inMemorySessionTokens[portal];
    delete inMemoryClaimedAtMs[portal];
  } else {
    inMemorySessionTokens[portal] = token;
    if (typeof claimedAtMs === 'number' && Number.isFinite(claimedAtMs) && claimedAtMs > 0) {
      inMemoryClaimedAtMs[portal] = claimedAtMs;
    }
  }
  if (typeof window === 'undefined') return;
  const key = getStorageKey(portal);
  const tsKey = getClaimedAtStorageKey(portal);
  for (const storage of [window.localStorage, window.sessionStorage]) {
    try {
      if (token) {
        storage.setItem(key, token);
        if (typeof claimedAtMs === 'number' && Number.isFinite(claimedAtMs) && claimedAtMs > 0) {
          storage.setItem(tsKey, String(claimedAtMs));
        }
      } else {
        storage.removeItem(key);
        storage.removeItem(tsKey);
      }
    } catch {
      // ignore storage errors
    }
  }
}

export function readLocalSessionClaimedAtMs(
  portal: SingleSessionPortal
): number {
  const mem = inMemoryClaimedAtMs[portal];
  if (typeof mem === 'number' && Number.isFinite(mem) && mem > 0) return mem;
  if (typeof window === 'undefined') return 0;
  try {
    const raw =
      window.localStorage.getItem(getClaimedAtStorageKey(portal)) ||
      window.sessionStorage.getItem(getClaimedAtStorageKey(portal));
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed > 0) {
      inMemoryClaimedAtMs[portal] = parsed;
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return 0;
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
  // LOJA nunca entra no controle de dispositivo único
  if (!isSingleDeviceEnforcedForPortal(identity.portal)) {
    return null;
  }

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

function extractRemoteClaimedAtMs(
  data: DocumentData | undefined,
  portal: SingleSessionPortal,
  mode: 'PORTAL_DOC' | 'USER_DOC'
): number {
  if (!data || typeof data !== 'object') return 0;
  if (mode === 'PORTAL_DOC') {
    const rawMs = Number(data.activeSessionClaimedAtMs);
    if (Number.isFinite(rawMs) && rawMs > 0) return rawMs;
    const rawIso = typeof data.activeSessionUpdatedAt === 'string'
      ? Date.parse(data.activeSessionUpdatedAt)
      : NaN;
    return Number.isFinite(rawIso) && rawIso > 0 ? rawIso : 0;
  }
  const sessions = data.activeSessions as
    | Record<string, { claimedAtMs?: unknown; updatedAt?: unknown } | undefined>
    | undefined;
  const entry = sessions?.[portal];
  const rawMs = Number(entry?.claimedAtMs);
  if (Number.isFinite(rawMs) && rawMs > 0) return rawMs;
  const rawIso =
    typeof entry?.updatedAt === 'string' ? Date.parse(entry.updatedAt) : NaN;
  return Number.isFinite(rawIso) && rawIso > 0 ? rawIso : 0;
}

export interface RestoredSessionDecision {
  valid: boolean;
  action: 'KEEP_LOCAL' | 'SYNC_REMOTE' | 'CLAIM_NEW' | 'KICK' | 'BYPASS_MULTI_DEVICE';
  token: string | null;
}

/**
 * Regra pura de decisão ao restaurar sessão (reload / reabertura após fechar app ou reiniciar celular):
 * - LOJA: sempre `valid: true` (múltiplos dispositivos liberados).
 * - CLIENTE (e demais): último login ganha; o dispositivo ativo permanece logado e o antigo cai.
 */
export function evaluateRestoredSessionDecision(params: {
  portal: SingleSessionPortal;
  localToken: string | null;
  currentDeviceId: string | null;
  remoteToken: string | null;
  remoteDeviceId: string | null;
}): RestoredSessionDecision {
  if (!isSingleDeviceEnforcedForPortal(params.portal)) {
    return { valid: true, action: 'BYPASS_MULTI_DEVICE', token: null };
  }

  if (params.remoteToken) {
    if (params.localToken && params.localToken === params.remoteToken) {
      return { valid: true, action: 'KEEP_LOCAL', token: params.localToken };
    }
    if (
      params.remoteDeviceId &&
      params.currentDeviceId &&
      params.currentDeviceId !== 'fallback-device' &&
      params.remoteDeviceId === params.currentDeviceId
    ) {
      return { valid: true, action: 'SYNC_REMOTE', token: params.remoteToken };
    }
    return { valid: false, action: 'KICK', token: null };
  }

  return { valid: true, action: 'CLAIM_NEW', token: params.localToken };
}

export type RealtimeSnapshotDecision =
  | 'IGNORE'
  | 'CONFIRMED_ACTIVE'
  | 'KICK_ANOTHER_DEVICE';

/**
 * Regra pura de decisão para snapshot em tempo real da sessão:
 * - LOJA: sempre IGNORE (nunca derruba sessão).
 * - Ignora snapshots locais em cache (`fromCache`) ou escritas pendentes (`hasPendingWrites`).
 * - Ignora snapshot antigo pré-claim do dispositivo anterior para o celular NOVO nunca cair sozinho.
 * - Derruba imediatamente o dispositivo ANTIGO quando outro dispositivo assume a conta.
 */
export function evaluateRealtimeSessionSnapshot(params: {
  portal: SingleSessionPortal;
  expectedToken: string;
  currentDeviceId: string | null;
  localClaimedAtMs: number;
  seenExpectedToken: boolean;
  fromCache: boolean;
  hasPendingWrites: boolean;
  remoteToken: string | null;
  remoteDeviceId: string | null;
  remoteClaimedAtMs: number;
}): RealtimeSnapshotDecision {
  if (!isSingleDeviceEnforcedForPortal(params.portal)) {
    return 'IGNORE';
  }
  if (params.hasPendingWrites || params.fromCache) {
    return 'IGNORE';
  }
  if (!params.remoteToken) {
    return 'IGNORE';
  }
  if (params.remoteToken === params.expectedToken) {
    return 'CONFIRMED_ACTIVE';
  }
  if (
    params.remoteDeviceId &&
    params.currentDeviceId &&
    params.currentDeviceId !== 'fallback-device' &&
    params.remoteDeviceId === params.currentDeviceId
  ) {
    return 'IGNORE';
  }
  if (
    !params.seenExpectedToken &&
    params.localClaimedAtMs > 0 &&
    params.remoteClaimedAtMs > 0 &&
    params.remoteClaimedAtMs < params.localClaimedAtMs
  ) {
    return 'IGNORE';
  }
  return 'KICK_ANOTHER_DEVICE';
}

/**
 * Registra uma nova sessão exclusiva para este dispositivo no Firestore.
 * Para LOJA, permite múltiplos dispositivos simultâneos: não escreve nem substitui nada.
 */
export async function claimSingleDeviceSession(
  identity: SingleDeviceSessionIdentity
): Promise<string | null> {
  if (!isSingleDeviceEnforcedForPortal(identity.portal)) {
    writeLocalSingleSessionToken(identity.portal, null);
    return null;
  }
  if (!auth.currentUser) return null;
  const target = resolveSessionDocTarget(identity);
  if (!target) return null;

  const token = generateSingleDeviceSessionToken();
  const claimedAtMs = Date.now();
  writeLocalSingleSessionToken(identity.portal, token, claimedAtMs);

  const deviceId = getDeviceId();
  const deviceLabel = getDeviceInfoLabel();
  const nowIso = new Date(claimedAtMs).toISOString();

  const payload =
    target.mode === 'PORTAL_DOC'
      ? {
          activeSessionToken: token,
          activeDeviceId: deviceId,
          activeDeviceLabel: deviceLabel,
          activeSessionUpdatedAt: nowIso,
          activeSessionClaimedAtMs: claimedAtMs,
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
              claimedAtMs,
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
 * Valida se a sessão local ainda é a sessão ativa no Firestore (usado ao restaurar sessão no reload/reabertura).
 * - Para LOJA: sempre válida (login múltiplo liberado sem trava).
 * - Para CLIENTE (e demais): se outro dispositivo assumiu a conta, retorna `{ valid: false }`.
 */
export async function verifyRestoredSingleDeviceSession(
  identity: SingleDeviceSessionIdentity
): Promise<{ valid: boolean; token: string | null }> {
  if (!isSingleDeviceEnforcedForPortal(identity.portal)) {
    return { valid: true, token: null };
  }
  if (!auth.currentUser) return { valid: false, token: null };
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
    const remoteClaimedAtMs = snapData
      ? extractRemoteClaimedAtMs(snapData, identity.portal, target.mode)
      : 0;

    const decision = evaluateRestoredSessionDecision({
      portal: identity.portal,
      localToken,
      currentDeviceId,
      remoteToken,
      remoteDeviceId,
    });

    if (decision.action === 'KEEP_LOCAL') {
      return { valid: true, token: decision.token };
    }
    if (decision.action === 'SYNC_REMOTE' && decision.token) {
      writeLocalSingleSessionToken(
        identity.portal,
        decision.token,
        remoteClaimedAtMs || Date.now()
      );
      return { valid: true, token: decision.token };
    }
    if (decision.action === 'KICK') {
      return { valid: false, token: null };
    }

    // Nenhum token registrado ainda no documento: assume a sessão neste dispositivo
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
 * Totalmente desativado para LOJA (vários dispositivos podem ficar logados ao mesmo tempo).
 */
export function subscribeSingleDeviceSession(
  identity: SingleDeviceSessionIdentity,
  expectedToken: string,
  onSessionRevoked: () => void
): () => void {
  if (
    !isSingleDeviceEnforcedForPortal(identity.portal) ||
    !auth.currentUser ||
    !expectedToken
  ) {
    return () => {};
  }
  const target = resolveSessionDocTarget(identity);
  if (!target) {
    return () => {};
  }

  let revoked = false;
  let seenExpectedToken = false;
  const currentDeviceId = getDeviceId();
  const localClaimedAtMs = readLocalSessionClaimedAtMs(identity.portal);
  const docRef = doc(db, target.collectionName, target.docId);

  const unsubscribe = onSnapshot(
    docRef,
    (snapshot) => {
      if (revoked) return;
      if (!snapshot.exists()) return;

      const data = snapshot.data();
      const remoteToken = extractRemoteSessionToken(
        data,
        identity.portal,
        target.mode
      );
      const remoteDeviceId = extractRemoteDeviceId(
        data,
        identity.portal,
        target.mode
      );
      const remoteClaimedAtMs = extractRemoteClaimedAtMs(
        data,
        identity.portal,
        target.mode
      );

      const decision = evaluateRealtimeSessionSnapshot({
        portal: identity.portal,
        expectedToken,
        currentDeviceId,
        localClaimedAtMs,
        seenExpectedToken,
        fromCache: snapshot.metadata.fromCache,
        hasPendingWrites: snapshot.metadata.hasPendingWrites,
        remoteToken,
        remoteDeviceId,
        remoteClaimedAtMs,
      });

      if (decision === 'CONFIRMED_ACTIVE') {
        seenExpectedToken = true;
        return;
      }
      if (decision === 'KICK_ANOTHER_DEVICE') {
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
