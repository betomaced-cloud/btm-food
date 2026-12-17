import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import {
  auth,
  buildFirestoreErrorInfo,
  db,
  OperationType,
} from './firebase.ts';

export const PASSWORD_REUSED_ERROR =
  'Essa senha já foi usada, escolha uma senha diferente das 2 últimas.';

export const PASSWORD_CANCELLED_ERROR =
  'Você errou a senha 3 vezes seguidas. Se não lembrar sua senha, clique em Esqueci a senha para redefinir por e-mail.';

const LEGACY_FAILED_ATTEMPTS_KEY_V2 = 'btmfood_failed_pwd_attempts_v2';
const LEGACY_FORCED_RESET_KEY_V2 = 'btmfood_forced_pwd_reset_v2';
const FAILED_ATTEMPTS_KEY = 'btmfood_failed_pwd_attempts_v3';
const FORCED_RESET_KEY = 'btmfood_forced_pwd_reset_v3';
const LOCAL_HASH_MIRROR_KEY = 'btmfood_pwd_hash_mirror_v2';

function purgeLegacyV2Locks(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(LEGACY_FAILED_ATTEMPTS_KEY_V2);
    window.localStorage.removeItem(LEGACY_FORCED_RESET_KEY_V2);
  } catch {
    // ignore storage errors
  }
}

export interface ForcedPasswordResetState {
  locked: boolean;
  resetEmailSent: boolean;
  lockedAt: number;
}

function normalizeEmail(email: string): string {
  return String(email || '').trim().toLowerCase();
}

function readJsonMap<T>(key: string): Record<string, T> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, T>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeJsonMap<T>(key: string, map: Record<string, T>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

function fallbackShaLikeHex(input: string): string {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 =
    Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
    Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 =
    Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
    Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (
    (h2 >>> 0).toString(16).padStart(8, '0') +
    (h1 >>> 0).toString(16).padStart(8, '0')
  );
}

async function sha256Hex(input: string): Promise<string> {
  try {
    if (
      typeof crypto !== 'undefined' &&
      crypto.subtle &&
      typeof TextEncoder !== 'undefined'
    ) {
      const encoded = new TextEncoder().encode(input);
      const digest = await crypto.subtle.digest('SHA-256', encoded);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // fallback below
  }
  return fallbackShaLikeHex(input);
}

/**
 * Gera o hash SHA-256 determinístico da senha associado ao e-mail do usuário.
 * Nunca armazena a senha em texto puro.
 */
export async function hashPasswordForHistory(
  email: string,
  password: string
): Promise<string> {
  const cleanEmail = normalizeEmail(email);
  return sha256Hex(`btmfood-pwd-history-v1::${cleanEmail}::${password}`);
}

async function getEmailMirrorKey(email: string): Promise<string> {
  return sha256Hex(`btmfood-email-key-v1::${normalizeEmail(email)}`);
}

export async function readLocalRecentPasswordHashes(
  email: string
): Promise<string[]> {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) return [];
  const key = await getEmailMirrorKey(cleanEmail);
  const map = readJsonMap<string[]>(LOCAL_HASH_MIRROR_KEY);
  const list = map[key];
  return Array.isArray(list) ? list.slice(0, 2) : [];
}

export async function writeLocalRecentPasswordHashes(
  email: string,
  hashes: string[]
): Promise<void> {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) return;
  const key = await getEmailMirrorKey(cleanEmail);
  const map = readJsonMap<string[]>(LOCAL_HASH_MIRROR_KEY);
  const deduped: string[] = [];
  for (const h of hashes) {
    if (typeof h === 'string' && h && !deduped.includes(h)) {
      deduped.push(h);
    }
    if (deduped.length >= 2) break;
  }
  map[key] = deduped;
  writeJsonMap(LOCAL_HASH_MIRROR_KEY, map);
}

export function getForcedPasswordResetState(
  email: string
): ForcedPasswordResetState | null {
  purgeLegacyV2Locks();
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) return null;
  const map = readJsonMap<ForcedPasswordResetState>(FORCED_RESET_KEY);
  const entry = map[cleanEmail];
  return entry && entry.locked ? entry : null;
}

export function markForcedPasswordReset(email: string): ForcedPasswordResetState {
  purgeLegacyV2Locks();
  const cleanEmail = normalizeEmail(email);
  const state: ForcedPasswordResetState = {
    locked: true,
    resetEmailSent: false,
    lockedAt: Date.now(),
  };
  if (!cleanEmail) return state;
  const map = readJsonMap<ForcedPasswordResetState>(FORCED_RESET_KEY);
  map[cleanEmail] = state;
  writeJsonMap(FORCED_RESET_KEY, map);
  clearFailedAttemptsForEmail(cleanEmail);
  return state;
}

export function markForcedResetEmailSent(email: string): void {
  purgeLegacyV2Locks();
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) return;
  const map = readJsonMap<ForcedPasswordResetState>(FORCED_RESET_KEY);
  const existing = map[cleanEmail];
  if (existing && existing.locked) {
    map[cleanEmail] = {
      ...existing,
      resetEmailSent: true,
    };
    writeJsonMap(FORCED_RESET_KEY, map);
  }
}

export function clearForcedPasswordResetState(email: string): void {
  purgeLegacyV2Locks();
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) return;
  const map = readJsonMap<ForcedPasswordResetState>(FORCED_RESET_KEY);
  if (cleanEmail in map) {
    delete map[cleanEmail];
    writeJsonMap(FORCED_RESET_KEY, map);
  }
  clearFailedAttemptsForEmail(cleanEmail);
}

export function recordFailedPasswordAttempt(email: string): {
  attempts: number;
  locked: boolean;
} {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) return { attempts: 1, locked: false };
  const map = readJsonMap<number>(FAILED_ATTEMPTS_KEY);
  const nextAttempts = (Number(map[cleanEmail]) || 0) + 1;
  if (nextAttempts >= 3) {
    markForcedPasswordReset(cleanEmail);
    return { attempts: 3, locked: true };
  }
  map[cleanEmail] = nextAttempts;
  writeJsonMap(FAILED_ATTEMPTS_KEY, map);
  return { attempts: nextAttempts, locked: false };
}

export function clearFailedAttemptsForEmail(email: string): void {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) return;
  const map = readJsonMap<number>(FAILED_ATTEMPTS_KEY);
  if (cleanEmail in map) {
    delete map[cleanEmail];
    writeJsonMap(FAILED_ATTEMPTS_KEY, map);
  }
}

export const MAX_WRONG_PASSWORD_ATTEMPTS = 3;
export const ACCOUNT_LOCKOUT_DURATION_MS = 5 * 60 * 1000; // 5 minutos (padrão)
export const ADM_ACCOUNT_LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutos (ADM)
export const ACCOUNT_LOCKOUT_STORAGE_KEY = 'btmfood_login_lockout_v4';
const ADM_GLOBAL_LOCKOUT_KEY = 'ADM:__global__';
const ATTEMPT_WINDOW_MS = 15 * 60 * 1000; // reinicia contagem antiga se passar 15 min sem errar

export type LockoutPortal = 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';

export function getAccountLockoutDurationMs(portal: LockoutPortal): number {
  return portal === 'ADM'
    ? ADM_ACCOUNT_LOCKOUT_DURATION_MS
    : ACCOUNT_LOCKOUT_DURATION_MS;
}

export function getAccountLockoutMinutes(portal: LockoutPortal): number {
  return Math.round(getAccountLockoutDurationMs(portal) / (60 * 1000));
}

interface AccountLockoutRecord {
  attempts: number;
  lockedUntil: number;
  updatedAt: number;
}

export interface AccountLockoutStatus {
  locked: boolean;
  attempts: number;
  remainingAttempts: number;
  lockedUntil: number;
  remainingMs: number;
}

function buildLockoutStorageKey(portal: LockoutPortal, email: string): string {
  return `${portal}:${normalizeEmail(email)}`;
}

async function buildRemoteLockoutDocId(
  portal: LockoutPortal,
  email: string
): Promise<string> {
  const hash = await sha256Hex(
    `btmfood-lockout-v1::${portal}::${normalizeEmail(email)}`
  );
  return `login_lockout_${hash.slice(0, 32)}`;
}

export function formatLockoutCountdown(remainingMs: number): string {
  const totalSeconds = Math.max(0, Math.ceil(remainingMs / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function evaluateSingleLockoutKey(
  map: Record<string, AccountLockoutRecord>,
  key: string,
  nowMs: number
): { status: AccountLockoutStatus; dirty: boolean } {
  const entry = map[key];
  if (!entry || typeof entry !== 'object') {
    return {
      status: {
        locked: false,
        attempts: 0,
        remainingAttempts: MAX_WRONG_PASSWORD_ATTEMPTS,
        lockedUntil: 0,
        remainingMs: 0,
      },
      dirty: false,
    };
  }

  const lockedUntil = Number(entry.lockedUntil) || 0;
  const updatedAt = Number(entry.updatedAt) || 0;
  const attempts = Number(entry.attempts) || 0;

  if (lockedUntil > 0 && lockedUntil <= nowMs) {
    delete map[key];
    return {
      status: {
        locked: false,
        attempts: 0,
        remainingAttempts: MAX_WRONG_PASSWORD_ATTEMPTS,
        lockedUntil: 0,
        remainingMs: 0,
      },
      dirty: true,
    };
  }

  if (lockedUntil > nowMs) {
    return {
      status: {
        locked: true,
        attempts: MAX_WRONG_PASSWORD_ATTEMPTS,
        remainingAttempts: 0,
        lockedUntil,
        remainingMs: lockedUntil - nowMs,
      },
      dirty: false,
    };
  }

  if (updatedAt > 0 && nowMs - updatedAt > ATTEMPT_WINDOW_MS) {
    delete map[key];
    return {
      status: {
        locked: false,
        attempts: 0,
        remainingAttempts: MAX_WRONG_PASSWORD_ATTEMPTS,
        lockedUntil: 0,
        remainingMs: 0,
      },
      dirty: true,
    };
  }

  return {
    status: {
      locked: false,
      attempts,
      remainingAttempts: Math.max(0, MAX_WRONG_PASSWORD_ATTEMPTS - attempts),
      lockedUntil: 0,
      remainingMs: 0,
    },
    dirty: false,
  };
}

export function getAccountLockoutStatus(
  portal: LockoutPortal,
  email: string,
  nowMs = Date.now()
): AccountLockoutStatus {
  const cleanEmail = normalizeEmail(email);
  const map = readJsonMap<AccountLockoutRecord>(ACCOUNT_LOCKOUT_STORAGE_KEY);
  const keysToCheck: string[] = [];

  if (cleanEmail) {
    keysToCheck.push(buildLockoutStorageKey(portal, cleanEmail));
  }
  if (portal === 'ADM') {
    keysToCheck.push(ADM_GLOBAL_LOCKOUT_KEY);
  }

  if (keysToCheck.length === 0) {
    return {
      locked: false,
      attempts: 0,
      remainingAttempts: MAX_WRONG_PASSWORD_ATTEMPTS,
      lockedUntil: 0,
      remainingMs: 0,
    };
  }

  let dirty = false;
  let bestLocked: AccountLockoutStatus | null = null;
  let maxAttempts = 0;

  for (const key of keysToCheck) {
    const res = evaluateSingleLockoutKey(map, key, nowMs);
    if (res.dirty) dirty = true;
    if (res.status.locked) {
      if (!bestLocked || res.status.lockedUntil > bestLocked.lockedUntil) {
        bestLocked = res.status;
      }
    } else if (res.status.attempts > maxAttempts) {
      maxAttempts = res.status.attempts;
    }
  }

  if (dirty) {
    writeJsonMap(ACCOUNT_LOCKOUT_STORAGE_KEY, map);
  }

  if (bestLocked) {
    return bestLocked;
  }

  return {
    locked: false,
    attempts: maxAttempts,
    remainingAttempts: Math.max(0, MAX_WRONG_PASSWORD_ATTEMPTS - maxAttempts),
    lockedUntil: 0,
    remainingMs: 0,
  };
}

export async function checkAccountLockoutWithRemote(
  portal: LockoutPortal,
  email: string
): Promise<AccountLockoutStatus> {
  const now = Date.now();
  const local = getAccountLockoutStatus(portal, email, now);
  if (local.locked) return local;

  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) return local;

  try {
    const docId = await buildRemoteLockoutDocId(portal, cleanEmail);
    const snap = await getDoc(doc(db, 'configuracoes', docId));
    if (snap.exists()) {
      const data = snap.data() as {
        lockedUntil?: number;
        attempts?: number;
        updatedAt?: number;
      };
      const remoteLockedUntil = Number(data?.lockedUntil) || 0;
      if (remoteLockedUntil > now) {
        const key = buildLockoutStorageKey(portal, cleanEmail);
        const map = readJsonMap<AccountLockoutRecord>(
          ACCOUNT_LOCKOUT_STORAGE_KEY
        );
        const lockRec: AccountLockoutRecord = {
          attempts: MAX_WRONG_PASSWORD_ATTEMPTS,
          lockedUntil: remoteLockedUntil,
          updatedAt: Number(data?.updatedAt) || now,
        };
        map[key] = lockRec;
        if (portal === 'ADM') {
          map[ADM_GLOBAL_LOCKOUT_KEY] = lockRec;
        }
        writeJsonMap(ACCOUNT_LOCKOUT_STORAGE_KEY, map);
        return {
          locked: true,
          attempts: MAX_WRONG_PASSWORD_ATTEMPTS,
          remainingAttempts: 0,
          lockedUntil: remoteLockedUntil,
          remainingMs: remoteLockedUntil - now,
        };
      }
    }
  } catch {
    // Fallback silencioso para bloqueio local
  }

  return local;
}

export async function recordAccountPasswordFailure(
  portal: LockoutPortal,
  email: string
): Promise<AccountLockoutStatus> {
  const cleanEmail = normalizeEmail(email);
  const now = Date.now();
  if (!cleanEmail && portal !== 'ADM') {
    return {
      locked: false,
      attempts: 1,
      remainingAttempts: MAX_WRONG_PASSWORD_ATTEMPTS - 1,
      lockedUntil: 0,
      remainingMs: 0,
    };
  }

  const current = getAccountLockoutStatus(portal, cleanEmail, now);
  if (current.locked) {
    return current;
  }

  const durationMs = getAccountLockoutDurationMs(portal);
  const nextAttempts = current.attempts + 1;
  const map = readJsonMap<AccountLockoutRecord>(ACCOUNT_LOCKOUT_STORAGE_KEY);
  const keysToWrite: string[] = [];
  if (cleanEmail) {
    keysToWrite.push(buildLockoutStorageKey(portal, cleanEmail));
  }
  if (portal === 'ADM') {
    keysToWrite.push(ADM_GLOBAL_LOCKOUT_KEY);
  }

  if (nextAttempts >= MAX_WRONG_PASSWORD_ATTEMPTS) {
    const lockedUntil = now + durationMs;
    const lockRec: AccountLockoutRecord = {
      attempts: MAX_WRONG_PASSWORD_ATTEMPTS,
      lockedUntil,
      updatedAt: now,
    };
    for (const key of keysToWrite) {
      map[key] = lockRec;
    }
    writeJsonMap(ACCOUNT_LOCKOUT_STORAGE_KEY, map);

    if (cleanEmail) {
      try {
        const docId = await buildRemoteLockoutDocId(portal, cleanEmail);
        await setDoc(
          doc(db, 'configuracoes', docId),
          {
            attempts: MAX_WRONG_PASSWORD_ATTEMPTS,
            lockedUntil,
            updatedAt: now,
          },
          { merge: true }
        );
      } catch {
        // Fallback silencioso caso regras impeçam escrita sem sessão
      }
    }

    return {
      locked: true,
      attempts: MAX_WRONG_PASSWORD_ATTEMPTS,
      remainingAttempts: 0,
      lockedUntil,
      remainingMs: durationMs,
    };
  }

  const attemptRec: AccountLockoutRecord = {
    attempts: nextAttempts,
    lockedUntil: 0,
    updatedAt: now,
  };
  for (const key of keysToWrite) {
    map[key] = attemptRec;
  }
  writeJsonMap(ACCOUNT_LOCKOUT_STORAGE_KEY, map);

  return {
    locked: false,
    attempts: nextAttempts,
    remainingAttempts: Math.max(0, MAX_WRONG_PASSWORD_ATTEMPTS - nextAttempts),
    lockedUntil: 0,
    remainingMs: 0,
  };
}

export async function clearAccountLockout(
  portal: LockoutPortal,
  email: string
): Promise<void> {
  const cleanEmail = normalizeEmail(email);
  const map = readJsonMap<AccountLockoutRecord>(ACCOUNT_LOCKOUT_STORAGE_KEY);
  let changed = false;
  if (cleanEmail) {
    const key = buildLockoutStorageKey(portal, cleanEmail);
    if (key in map) {
      delete map[key];
      changed = true;
    }
  }
  if (portal === 'ADM' && ADM_GLOBAL_LOCKOUT_KEY in map) {
    delete map[ADM_GLOBAL_LOCKOUT_KEY];
    changed = true;
  }
  if (changed) {
    writeJsonMap(ACCOUNT_LOCKOUT_STORAGE_KEY, map);
  }
  if (cleanEmail) {
    try {
      const docId = await buildRemoteLockoutDocId(portal, cleanEmail);
      await deleteDoc(doc(db, 'configuracoes', docId));
    } catch {
      // ignore remote cleanup error
    }
  }
}

export async function clearAccountLockoutAllPortals(
  email: string
): Promise<void> {
  const portals: LockoutPortal[] = ['CLIENTE', 'LOJA', 'ENTREGADOR', 'ADM'];
  await Promise.allSettled(
    portals.map((portal) => clearAccountLockout(portal, email))
  );
}

/**
 * Lê do Firestore os hashes das 2 últimas senhas em `users/{uid}/passwordHistory`.
 */
export async function getRecentPasswordHashesFirestore(
  uid: string
): Promise<string[]> {
  if (!uid || !auth.currentUser) return [];
  const path = `users/${uid}/passwordHistory`;
  try {
    const q = query(
      collection(db, 'users', uid, 'passwordHistory'),
      orderBy('createdAtMs', 'desc'),
      limit(2)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => String(d.data()?.hash || ''))
      .filter((h) => h.length > 0);
  } catch (err) {
    console.warn(
      'Firestore read passwordHistory warning:',
      JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, path))
    );
    return [];
  }
}

/**
 * Verifica se o hash informado já está entre as 2 últimas senhas (Firestore + espelho local).
 */
export async function isPasswordReusedInHistory(params: {
  uid?: string | null;
  email: string;
  passwordHash: string;
}): Promise<boolean> {
  const [firestoreHashes, localHashes] = await Promise.all([
    params.uid ? getRecentPasswordHashesFirestore(params.uid) : Promise.resolve([]),
    readLocalRecentPasswordHashes(params.email),
  ]);
  const combined = Array.from(new Set([...firestoreHashes, ...localHashes])).slice(
    0,
    2
  );
  if (firestoreHashes.length > 0) {
    await writeLocalRecentPasswordHashes(params.email, firestoreHashes);
  }
  return combined.includes(params.passwordHash);
}

/**
 * Salva o hash da senha atual em `users/{uid}/passwordHistory` mantendo apenas os 2 últimos hashes.
 */
export async function savePasswordHashToFirestore(
  uid: string,
  email: string,
  passwordHash: string
): Promise<void> {
  const cleanEmail = normalizeEmail(email);
  const existingLocal = await readLocalRecentPasswordHashes(cleanEmail);
  const nextLocal = [
    passwordHash,
    ...existingLocal.filter((h) => h !== passwordHash),
  ].slice(0, 2);
  await writeLocalRecentPasswordHashes(cleanEmail, nextLocal);

  if (!uid || !auth.currentUser) return;
  const path = `users/${uid}/passwordHistory`;
  try {
    const colRef = collection(db, 'users', uid, 'passwordHistory');
    const existingSnap = await getDocs(
      query(colRef, orderBy('createdAtMs', 'desc'), limit(10))
    );
    const newestHash =
      existingSnap.docs.length > 0
        ? String(existingSnap.docs[0].data()?.hash || '')
        : '';

    if (newestHash !== passwordHash) {
      await addDoc(colRef, {
        hash: passwordHash,
        createdAtMs: Date.now(),
        createdAt: serverTimestamp(),
      });

      const refreshedSnap = await getDocs(
        query(colRef, orderBy('createdAtMs', 'desc'), limit(10))
      );
      const staleDocs = refreshedSnap.docs.slice(2);
      if (staleDocs.length > 0) {
        await Promise.allSettled(staleDocs.map((d) => deleteDoc(d.ref)));
      }
      const latestHashes = refreshedSnap.docs
        .slice(0, 2)
        .map((d) => String(d.data()?.hash || ''))
        .filter(Boolean);
      await writeLocalRecentPasswordHashes(cleanEmail, latestHashes);
    }
  } catch (err) {
    console.warn(
      'Firestore write passwordHistory warning:',
      JSON.stringify(buildFirestoreErrorInfo(err, OperationType.WRITE, path))
    );
  }
}

export async function getUserPasswordResetRequiredFirestore(
  uid: string
): Promise<boolean> {
  if (!uid || !auth.currentUser) return false;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    return snap.exists() && snap.data()?.passwordResetRequired === true;
  } catch (err) {
    console.warn(
      'Firestore read users/{uid} warning:',
      JSON.stringify(
        buildFirestoreErrorInfo(err, OperationType.GET, `users/${uid}`)
      )
    );
    return false;
  }
}

export async function setUserPasswordResetRequiredFirestore(
  uid: string,
  email: string,
  required: boolean,
  onlyIfExists = false
): Promise<void> {
  if (!uid || !auth.currentUser) return;
  try {
    const userRef = doc(db, 'users', uid);
    if (onlyIfExists) {
      const existing = await getDoc(userRef);
      if (!existing.exists()) return;
    }
    await setDoc(
      userRef,
      {
        email: normalizeEmail(email),
        passwordResetRequired: required,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn(
      'Firestore write users/{uid} warning:',
      JSON.stringify(
        buildFirestoreErrorInfo(err, OperationType.WRITE, `users/${uid}`)
      )
    );
  }
}
