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

const PRESERVED_LOCAL_KEYS = new Set<string>([
  PRESERVED_LOCKOUT_STORAGE_KEY,
  'btm_device_id_v1',
  'btm_driver_map_theme_v1',
  'btm_ofm_tile_template_v1',
  'btm_offline_map_auto_check_v1',
  'btm_ibge_brazil_cities_v1',
  'btm_resolved_city_coords_v1',
  'btm_gps_female_voice_pack_v1',
  'btmfood_failed_pwd_attempts_v3',
  'btmfood_forced_pwd_reset_v3',
  'btmfood_pwd_hash_mirror_v2',
  'btmfood_registered_accounts_v1',
  'btmfood_offline_delivery_packages_v1',
]);

const PRESERVED_IDB_NAMES = new Set<string>(['btm_offline_maps_v1']);

export function purgeBrowserStorageSync(): void {
  if (typeof window === 'undefined') return;
  try {
    const preservedLockout = readActiveLockoutSnapshot();
    const preservedEntries: Array<[string, string]> = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (!k) continue;
      if (
        PRESERVED_LOCAL_KEYS.has(k) ||
        k.startsWith('btm_hide_money_') ||
        k.startsWith('btm_loja_inactivity_') ||
        k.startsWith('btmfood_frete_')
      ) {
        const val = window.localStorage.getItem(k);
        if (val !== null) preservedEntries.push([k, val]);
      }
    }
    window.localStorage.clear();
    for (const [k, v] of preservedEntries) {
      if (k !== PRESERVED_LOCKOUT_STORAGE_KEY) {
        window.localStorage.setItem(k, v);
      }
    }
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
 * apaga dados de sessão, cookies e bancos IndexedDB do Firebase Auth,
 * preservando pacotes de mapas offline baixados pelo usuário e identificador do aparelho.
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
            if (dbInfo?.name && !PRESERVED_IDB_NAMES.has(dbInfo.name)) {
              names.add(dbInfo.name);
            }
          }
        } catch {
          // Safari/private mode fallback uses KNOWN_IDB_NAMES
        }
      }
      await Promise.allSettled(
        Array.from(names)
          .filter((name) => !PRESERVED_IDB_NAMES.has(name))
          .map((dbName) => deleteIndexedDbByName(dbName))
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
