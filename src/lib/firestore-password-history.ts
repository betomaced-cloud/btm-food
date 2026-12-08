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
