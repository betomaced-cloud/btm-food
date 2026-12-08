import { fetchSignInMethodsForEmail } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  buildFirestoreErrorInfo,
  db,
  OperationType,
} from './firebase.ts';

export const ACCOUNT_NOT_FOUND_FOR_RESET_MSG =
  'Esse e-mail não tem conta, faça seu cadastro';

export const PASSWORD_RESET_LINK_SENT_MSG =
  'Link para redefinir sua senha enviado para o seu e-mail. Abra o link recebido para criar uma nova senha.';

const LOCAL_REGISTERED_ACCOUNTS_KEY = 'btmfood_registered_accounts_v1';

export type AccountPortalKind = 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';

let suppressAutoSessionRestoreFlag = false;

export function setSuppressAutoSessionRestore(suppressed: boolean): void {
  suppressAutoSessionRestoreFlag = suppressed;
}

export function isAutoSessionRestoreSuppressed(): boolean {
  return suppressAutoSessionRestoreFlag;
}

function normalizeEmail(email: string): string {
  return String(email || '').trim().toLowerCase();
}

function fallbackHashHex(input: string): string {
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

export async function hashAccountEmailKey(email: string): Promise<string> {
  const clean = normalizeEmail(email);
  const input = `btmfood-account-email-v1::${clean}`;
  try {
    if (
      typeof crypto !== 'undefined' &&
      crypto.subtle &&
      typeof TextEncoder !== 'undefined'
    ) {
      const digest = await crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(input)
      );
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // fallback below
  }
  return fallbackHashHex(input);
}

function readLocalRegisteredMap(): Record<string, Record<string, boolean>> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(LOCAL_REGISTERED_ACCOUNTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Record<string, boolean>>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeLocalRegisteredMap(
  map: Record<string, Record<string, boolean>>
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      LOCAL_REGISTERED_ACCOUNTS_KEY,
      JSON.stringify(map)
    );
  } catch {
    // ignore storage quota errors
  }
}

export async function clearLocalRegisteredAccountsKeepingAdmin(
  adminEmails: string[]
): Promise<void> {
  const nextMap: Record<string, Record<string, boolean>> = {};
  for (const rawEmail of adminEmails) {
    const clean = normalizeEmail(rawEmail);
    if (!clean || !clean.includes('@')) continue;
    const hash = await hashAccountEmailKey(clean);
    nextMap[hash] = { ADM: true };
  }
  writeLocalRegisteredMap(nextMap);
}

/**
 * Registra o e-mail no índice de contas cadastradas SOMENTE após cadastro concluído
 * ou login autenticado com sucesso. NUNCA chamar em "Esqueci minha senha".
 */
export async function recordRegisteredAccountEmail(
  email: string,
  portal: AccountPortalKind
): Promise<void> {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail || !cleanEmail.includes('@')) return;

  const emailHash = await hashAccountEmailKey(cleanEmail);
  const localMap = readLocalRegisteredMap();
  localMap[emailHash] = {
    ...(localMap[emailHash] || {}),
    [portal]: true,
  };
  writeLocalRegisteredMap(localMap);

  if (!auth.currentUser) return;
  try {
    await setDoc(
      doc(db, 'accountEmails', emailHash),
      {
        exists: true,
        portals: {
          [portal]: true,
        },
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn(
      'Firestore accountEmails index write warning:',
      JSON.stringify(
        buildFirestoreErrorInfo(
          err,
          OperationType.WRITE,
          `accountEmails/${emailHash}`
        )
      )
    );
  }
}

async function queryCollectionHasEmail(
  collectionName: string,
  cleanEmail: string
): Promise<'found' | 'not_found' | 'denied'> {
  try {
    const exactSnap = await getDocs(
      query(
        collection(db, collectionName),
        where('email', '==', cleanEmail),
        limit(1)
      )
    );
    if (!exactSnap.empty) {
      return 'found';
    }
    const scanSnap = await getDocs(
      query(collection(db, collectionName), limit(300))
    );
    const matched = scanSnap.docs.some((d) => {
      if (d.id === '_init') return false;
      const raw = d.data();
      if (raw?._initialized === true) return false;
      return normalizeEmail(String(raw?.email ?? '')) === cleanEmail;
    });
    return matched ? 'found' : 'not_found';
  } catch {
    return 'denied';
  }
}

/**
 * Verificação 100% SOMENTE LEITURA se o e-mail possui conta real cadastrada.
 * NUNCA cria usuário no Firebase Authentication.
 * NUNCA cria ou altera documentos no Firestore.
 * NUNCA envia e-mail de verificação.
 */
export async function checkRegisteredAccountForPasswordReset(
  email: string,
  portal?: AccountPortalKind
): Promise<{ exists: boolean }> {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail || !cleanEmail.includes('@')) {
    return { exists: false };
  }

  const emailHash = await hashAccountEmailKey(cleanEmail);

  // 1. Checa Firebase Auth (somente leitura)
  try {
    const methods = await fetchSignInMethodsForEmail(auth, cleanEmail);
    if (Array.isArray(methods) && methods.length > 0) {
      return { exists: true };
    }
  } catch {
    // Firebase com Email Enumeration Protection ou erro de rede — continua verificação somente leitura
  }

  // 2. Checa índice leve de contas no Firestore (somente leitura)
  try {
    const indexSnap = await getDoc(doc(db, 'accountEmails', emailHash));
    if (indexSnap.exists() && indexSnap.data()?.exists === true) {
      return { exists: true };
    }
  } catch {
    // continua nas demais coleções
  }

  // 3. Checa coleções reais do Firestore (somente leitura — priorizando o portal ativo)
  const orderedCollections: string[] =
    portal === 'CLIENTE'
      ? ['clientes', 'users', 'lojas', 'entregadores', 'admins', 'colaboradores']
      : portal === 'LOJA'
      ? ['lojas', 'users', 'clientes', 'entregadores', 'admins', 'colaboradores']
      : portal === 'ENTREGADOR'
      ? ['entregadores', 'users', 'clientes', 'lojas', 'admins', 'colaboradores']
      : portal === 'ADM'
      ? ['admins', 'colaboradores', 'users', 'clientes', 'lojas', 'entregadores']
      : ['clientes', 'lojas', 'entregadores', 'admins', 'colaboradores', 'users'];

  const results = await Promise.all(
    orderedCollections.map((colName) =>
      queryCollectionHasEmail(colName, cleanEmail)
    )
  );
  if (results.includes('found')) {
    return { exists: true };
  }

  // 4. Checa settings/config.adminEmail (somente leitura)
  try {
    const cfgSnap = await getDoc(doc(db, 'settings', 'config'));
    if (cfgSnap.exists()) {
      const adminEmail = normalizeEmail(String(cfgSnap.data()?.adminEmail ?? ''));
      if (adminEmail && adminEmail === cleanEmail) {
        return { exists: true };
      }
    }
  } catch {
    // ignora
  }

  // 5. Checa registro local de contas autenticadas/cadastradas neste dispositivo (somente leitura)
  const localMap = readLocalRegisteredMap();
  if (localMap[emailHash] && Object.keys(localMap[emailHash]).length > 0) {
    return { exists: true };
  }

  return { exists: false };
}
