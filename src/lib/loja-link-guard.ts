export const LAST_LOJA_HINT_STORAGE_KEY = 'btmfood_last_loja_hint_v1';

export interface LastLojaHint {
  portal: 'LOJA';
  targetId: number;
  uid: string;
  email: string;
  updatedAt: number;
}

export interface MinimalLojaLike {
  id?: number | string | null;
  uid?: string | null;
  authUid?: string | null;
  id_dono?: string | null;
  email?: string | null;
  authEmail?: string | null;
}

export function normalizeLojaId(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const num = Number(value);
  if (!Number.isFinite(num) || !Number.isInteger(num) || num <= 0) return null;
  return num;
}

export function isValidPositiveLojaId(value: unknown): value is number {
  return normalizeLojaId(value) !== null;
}

export function pickPreferredLojaId(
  stores: Array<{ id?: number | string | null }>,
  preferredIds: Array<number | string | null | undefined>
): number | null {
  const validIds: number[] = [];
  const idSet = new Set<number>();
  for (const store of stores) {
    const id = normalizeLojaId(store?.id);
    if (id !== null && !idSet.has(id)) {
      idSet.add(id);
      validIds.push(id);
    }
  }
  if (validIds.length === 0) return null;
  for (const rawPref of preferredIds) {
    const pref = normalizeLojaId(rawPref);
    if (pref !== null && idSet.has(pref)) {
      return pref;
    }
  }
  validIds.sort((a, b) => a - b);
  return validIds[0];
}

export function mergeLojasByIdPreservingOwned<T extends MinimalLojaLike>(
  base: T[] | null | undefined,
  incoming: T[] | null | undefined,
  options?: {
    targetId?: number | string | null;
    uid?: string | null;
    email?: string | null;
  }
): T[] {
  const baseList = Array.isArray(base) ? base : [];
  const incomingList = Array.isArray(incoming) ? incoming : [];
  const targetId = normalizeLojaId(options?.targetId);
  const uidNorm = String(options?.uid ?? '').trim();
  const emailNorm = String(options?.email ?? '').trim().toLowerCase();

  const merged = new Map<number, T>();
  for (const item of incomingList) {
    const id = normalizeLojaId(item?.id);
    if (id !== null) merged.set(id, item);
  }

  for (const prevItem of baseList) {
    const id = normalizeLojaId(prevItem?.id);
    if (id === null || merged.has(id)) continue;
    const isTarget = targetId !== null && id === targetId;
    const prevUid = String(prevItem?.uid ?? '').trim();
    const prevAuthUid = String(prevItem?.authUid ?? '').trim();
    const prevDono = String(prevItem?.id_dono ?? '').trim();
    const prevEmail = String(prevItem?.email ?? '').trim().toLowerCase();
    const prevAuthEmail = String(prevItem?.authEmail ?? '').trim().toLowerCase();
    const belongsToCaller =
      isTarget ||
      Boolean(
        uidNorm &&
          (prevUid === uidNorm || prevAuthUid === uidNorm || prevDono === uidNorm)
      ) ||
      Boolean(
        emailNorm &&
          (prevEmail === emailNorm ||
            prevAuthEmail === emailNorm ||
            prevDono.toLowerCase() === emailNorm)
      );
    if (belongsToCaller) {
      merged.set(id, prevItem);
    }
  }

  return Array.from(merged.values()).sort(
    (a, b) => (normalizeLojaId(a.id) ?? 0) - (normalizeLojaId(b.id) ?? 0)
  );
}

export interface ShouldShowLinkStoreInput {
  busy: boolean;
  retryingLoad: boolean;
  loadError: string | null | undefined;
  storesResolved: boolean;
  customSessionTargetId: number | string | null | undefined;
  ownerLojasCount: number;
  hasLoja: boolean;
}

export function shouldShowLinkStoreScreen(
  input: ShouldShowLinkStoreInput
): boolean {
  if (input.hasLoja) return false;
  if (input.ownerLojasCount > 0) return false;
  if (normalizeLojaId(input.customSessionTargetId) !== null) return false;
  if (input.busy || input.retryingLoad) return false;
  if (input.loadError) return false;
  if (!input.storesResolved) return false;
  return true;
}

export interface ShouldRestoreLojaInput {
  emailNorm: string;
  isScopedAliasOfOtherPortal: boolean;
  lastPortal: string | null;
  hasPersistedSnapshot: boolean;
  hasResolvedFromFirestore: boolean;
  hasFirestoreError: boolean;
  hasMatchingHint: boolean;
}

/**
 * Permite restaurar a sessão do portal LOJA com segurança após atualização,
 * fechamento/reabertura, troca ADM -> LOJA -> ADM ou renovação de sessão.
 * Nunca permite que um alias exclusivo de outro portal (ex.: CLIENTE/ENTREGADOR)
 * restaure o portal LOJA sem vínculo real confirmado.
 */
export function shouldRestoreLojaSessionOnAuthChange(
  input: ShouldRestoreLojaInput
): boolean {
  if (!input.emailNorm) return false;
  if (input.isScopedAliasOfOtherPortal) return false;
  if (input.hasResolvedFromFirestore) return true;
  if (input.hasPersistedSnapshot) return true;
  if (input.hasFirestoreError && input.hasMatchingHint) return true;
  if (input.lastPortal === 'LOJA' && !input.hasFirestoreError) return false;
  return false;
}

export function isRetryableAuthOrNetworkError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const record = err as { code?: unknown; message?: unknown };
  const code = String(record.code ?? '').toLowerCase();
  const msg = String(record.message ?? '').toLowerCase();
  return (
    code === 'permission-denied' ||
    code === 'unauthenticated' ||
    code === 'unavailable' ||
    code === 'deadline-exceeded' ||
    code === 'resource-exhausted' ||
    code === 'aborted' ||
    code === 'auth/id-token-expired' ||
    code === 'auth/user-token-expired' ||
    code === 'auth/network-request-failed' ||
    msg.includes('permission') ||
    msg.includes('unauthenticated') ||
    msg.includes('token') ||
    msg.includes('network') ||
    msg.includes('unavailable') ||
    msg.includes('offline') ||
    msg.includes('failed to fetch')
  );
}

export function saveLastLojaHint(params: {
  targetId: number | string | null | undefined;
  uid?: string | null;
  email?: string | null;
}): void {
  if (typeof window === 'undefined') return;
  const targetId = normalizeLojaId(params.targetId);
  if (targetId === null) return;
  const uid = String(params.uid ?? '').trim();
  const email = String(params.email ?? '').trim().toLowerCase();
  if (!uid && !email) return;
  const payload: LastLojaHint = {
    portal: 'LOJA',
    targetId,
    uid,
    email,
    updatedAt: Date.now(),
  };
  try {
    window.localStorage.setItem(
      LAST_LOJA_HINT_STORAGE_KEY,
      JSON.stringify(payload)
    );
  } catch {
    // ignore storage errors
  }
}

export function readLastLojaHint(match?: {
  uid?: string | null;
  email?: string | null;
}): LastLojaHint | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LAST_LOJA_HINT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LastLojaHint>;
    const targetId = normalizeLojaId(parsed?.targetId);
    if (parsed?.portal !== 'LOJA' || targetId === null) return null;
    const hintUid = String(parsed?.uid ?? '').trim();
    const hintEmail = String(parsed?.email ?? '').trim().toLowerCase();
    const reqUid = String(match?.uid ?? '').trim();
    const reqEmail = String(match?.email ?? '').trim().toLowerCase();
    if (reqUid || reqEmail) {
      const uidMatches = Boolean(reqUid && hintUid && reqUid === hintUid);
      const emailMatches = Boolean(
        reqEmail && hintEmail && reqEmail === hintEmail
      );
      if (!uidMatches && !emailMatches) return null;
    }
    return {
      portal: 'LOJA',
      targetId,
      uid: hintUid,
      email: hintEmail,
      updatedAt: Number(parsed?.updatedAt) || 0,
    };
  } catch {
    return null;
  }
}

export function clearLastLojaHint(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(LAST_LOJA_HINT_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}
