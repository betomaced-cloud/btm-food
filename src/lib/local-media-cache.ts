// Política de ZERO CACHE no navegador e no app:
// Nenhuma mídia, dado ou token é mantido em Cache Storage ou localStorage.
// Ao abrir, fechar ou deslogar, todos os caches locais são apagados automaticamente.

export const LOCAL_MEDIA_CACHE_NAME = 'btmfood-no-cache';

const KNOWN_IDB_NAMES = [
  'firebaseLocalStorageDb',
  'firebase-heartbeat-database',
  'firebase-installations-database',
  'firebase-messaging-database',
];

function clearAllCookies(): void {
  if (typeof document === 'undefined' || !document.cookie) return;
  try {
    const cookies = document.cookie.split(';');
    const hostParts =
      typeof window !== 'undefined' && window.location?.hostname
        ? window.location.hostname.split('.')
        : [];
    for (const rawCookie of cookies) {
      const eqPos = rawCookie.indexOf('=');
      const name = (eqPos > -1 ? rawCookie.slice(0, eqPos) : rawCookie).trim();
      if (!name) continue;
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
      if (hostParts.length >= 2) {
        const rootDomain = `.${hostParts.slice(-2).join('.')}`;
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=${rootDomain}`;
      }
    }
  } catch {
    // ignore cookie errors
  }
}

function deleteIndexedDbByName(name: string): Promise<void> {
  return new Promise((resolve) => {
    try {
      if (typeof indexedDB === 'undefined' || !name) {
        resolve();
        return;
      }
      const req = indexedDB.deleteDatabase(name);
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
      req.onblocked = () => resolve();
    } catch {
      resolve();
    }
  });
}

/**
 * Limpeza síncrona rápida para eventos de fechamento (pagehide / beforeunload):
 * apaga localStorage, sessionStorage, cookies e dispara limpeza de Cache Storage e SW.
 */
const PRESERVED_LOCKOUT_STORAGE_KEY = 'btmfood_login_lockout_v4';

function readActiveLockoutSnapshot(): string | null {
  try {
    const raw = window.localStorage.getItem(PRESERVED_LOCKOUT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<
      string,
      { attempts?: number; lockedUntil?: number; updatedAt?: number }
    >;
    if (!parsed || typeof parsed !== 'object') return null;
    const now = Date.now();
    const active: Record<
      string,
      { attempts: number; lockedUntil: number; updatedAt: number }
    > = {};
    for (const [k, entry] of Object.entries(parsed)) {
      if (!entry || typeof entry !== 'object') continue;
      const lockedUntil = Number(entry.lockedUntil) || 0;
      const attempts = Number(entry.attempts) || 0;
      const updatedAt = Number(entry.updatedAt) || 0;
      const isLocked = lockedUntil > now;
      const hasRecentAttempt =
        attempts > 0 && updatedAt > 0 && now - updatedAt < 15 * 60 * 1000;
      if (isLocked || hasRecentAttempt) {
        active[k] = {
          attempts,
          lockedUntil: isLocked ? lockedUntil : 0,
          updatedAt,
        };
      }
    }
    return Object.keys(active).length > 0 ? JSON.stringify(active) : null;
  } catch {
    return null;
  }
}

export function purgeBrowserStorageSync(): void {
  if (typeof window === 'undefined') return;
  try {
    const preservedLockout = readActiveLockoutSnapshot();
    window.localStorage.clear();
    if (preservedLockout) {
      window.localStorage.setItem(
        PRESERVED_LOCKOUT_STORAGE_KEY,
        preservedLockout
      );
    }
  } catch {
    // ignore
  }
  try {
    window.sessionStorage.clear();
  } catch {
    // ignore
  }
  clearAllCookies();
  try {
    if ('caches' in window) {
      void window.caches
        .keys()
        .then((keys) => Promise.all(keys.map((k) => window.caches.delete(k))))
        .catch(() => {});
    }
  } catch {
    // ignore
  }
  try {
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({
        type: 'CLEAR_ALL_CACHES',
      });
    }
  } catch {
    // ignore
  }
}

/**
 * Limpeza completa assíncrona (logout e encerramento):
 * apaga localStorage, sessionStorage, Cache Storage, cookies e bancos IndexedDB.
 */
export async function purgeAllBrowserCachesAndStorage(): Promise<void> {
  if (typeof window === 'undefined') return;
  purgeBrowserStorageSync();

  try {
    if ('caches' in window) {
      const keys = await window.caches.keys();
      await Promise.allSettled(keys.map((k) => window.caches.delete(k)));
    }
  } catch {
    // ignore
  }

  try {
    if (typeof indexedDB !== 'undefined') {
      const names = new Set<string>(KNOWN_IDB_NAMES);
      const idbWithList = indexedDB as IDBFactory & {
        databases?: () => Promise<Array<{ name?: string }>>;
      };
      if (typeof idbWithList.databases === 'function') {
        try {
          const dbs = await idbWithList.databases();
          for (const dbInfo of dbs) {
            if (dbInfo?.name) names.add(dbInfo.name);
          }
        } catch {
          // Safari/private mode fallback uses KNOWN_IDB_NAMES
        }
      }
      await Promise.allSettled(
        Array.from(names).map((dbName) => deleteIndexedDbByName(dbName))
      );
    }
  } catch {
    // ignore
  }
}

/**
 * Não grava nenhum cache local; apenas remove qualquer Cache Storage antigo do dispositivo.
 */
export function warmNonSensitiveLocalMediaCache(): void {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  void window.caches
    .keys()
    .then((keys) => Promise.all(keys.map((k) => window.caches.delete(k))))
    .catch(() => {});
}
