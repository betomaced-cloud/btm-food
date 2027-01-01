import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Query,
  type QueryDocumentSnapshot,
  type DocumentData,
} from 'firebase/firestore';
import {
  auth,
  buildFirestoreErrorInfo,
  db,
  OperationType,
} from './firebase.ts';
import type { BootstrapData } from '../types/btm.ts';
import {
  canDriverSeeCustomerName,
  sanitizePedidoForDriver,
} from './delivery-pin.ts';
import {
  normalizeLojaOnlineStatus,
  persistExpiredLojasToFirestore,
} from './loja-presence.ts';
import { isRegisteredAdmInFirestore } from './firestore-adm.ts';
import { LAST_ACCESS_MIN_WRITE_INTERVAL_MS } from './last-access.ts';
import {
  mergeLojasByIdPreservingOwned,
  normalizeLojaId,
} from './loja-link-guard.ts';

type BootstrapCollectionKey =
  | 'lojas'
  | 'entregadores'
  | 'entregadorLogins'
  | 'clientes'
  | 'colaboradores'
  | 'pedidos'
  | 'pedidoMensagens'
  | 'cupons'
  | 'notificacoes'
  | 'feedbacks'
  | 'socios'
  | 'registros'
  | 'configuracoes'
  | 'chamadosSuporte';

export const FIRESTORE_BOOTSTRAP_COLLECTIONS: readonly BootstrapCollectionKey[] =
  [
    'lojas',
    'entregadores',
    'entregadorLogins',
    'clientes',
    'colaboradores',
    'pedidos',
    'pedidoMensagens',
    'cupons',
    'notificacoes',
    'feedbacks',
    'socios',
    'registros',
    'configuracoes',
    'chamadosSuporte',
  ];

const ADM_ONLY_BOOTSTRAP_COLLECTIONS = new Set<BootstrapCollectionKey>([
  'entregadorLogins',
  'colaboradores',
  'socios',
  'registros',
  'feedbacks',
]);

const SECRET_CONFIG_KEYS: string[] = [
  'btm_caixa_pin_hash_v1',
  'adm_master_senha_hash',
  'adm_master_email',
  'btm_caixa_pin_v1',
  'caixa_pin_seguranca',
  'pix_privacy_random_key_v1',
  'mp_access_token_test_enc',
  'mp_access_token_prod_enc',
];

const SENTINEL_DOC_ID = '_init';
const COLLECTION_READ_LIMIT = 500;

let initialCollectionsEnsured = false;
const linkedPortalCache = new Map<string, number>();
let lastLojasLoadError: string | null = null;

export function getLastLojasLoadError(): string | null {
  return lastLojasLoadError;
}

export async function ensureUserPortalLink(
  portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR',
  targetId: number | null | undefined
): Promise<boolean> {
  const uid = auth.currentUser?.uid?.trim() || '';
  const cleanId = Number(targetId);
  if (!uid || !Number.isInteger(cleanId) || cleanId <= 0) {
    return false;
  }
  const cacheKey = `${uid}:${portal}`;
  if (linkedPortalCache.get(cacheKey) === cleanId) {
    return true;
  }
  try {
    await setDoc(
      doc(db, 'users', uid),
      {
        uid,
        portal,
        targetId: cleanId,
        portals: {
          [portal]: cleanId,
        },
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    linkedPortalCache.set(cacheKey, cleanId);
    return true;
  } catch (err) {
    console.warn(
      `Firestore ensureUserPortalLink(${portal}, ${cleanId}) warning:`,
      JSON.stringify(
        buildFirestoreErrorInfo(err, OperationType.WRITE, `users/${uid}`)
      )
    );
    return false;
  }
}

const syncedAuthEmailCache = new Map<string, number>();
const SYNC_AUTH_EMAIL_TTL_MS = 60_000;

function isScopedPortalAlias(email: string): boolean {
  return email.toLowerCase().endsWith('@portal.btmfood.app');
}

function normalizeEmailValue(val: unknown): string {
  return typeof val === 'string' ? val.trim().toLowerCase() : '';
}

function docBelongsToUid(data: Record<string, unknown>, uid: string): boolean {
  const docUid = typeof data.uid === 'string' ? data.uid.trim() : '';
  const docAuthUid = typeof data.authUid === 'string' ? data.authUid.trim() : '';
  return Boolean(uid && (docUid === uid || docAuthUid === uid));
}

/**
 * Sincronização automática do sistema: quando o usuário loga no Firebase Auth com um
 * e-mail real (não-alias), compara com os documentos do mesmo UID nas coleções
 * users, admins, clientes, lojas e entregadores e atualiza SOMENTE os campos de e-mail
 * (nunca senha, cargo, CPF, telefone, nome, saldo ou bloqueio).
 */
export async function syncAuthEmailToUserDocuments(
  fbUser: { uid: string; email?: string | null; emailVerified?: boolean } | null | undefined,
  hints?: { portal?: string | null; targetId?: number | null }
): Promise<{ updated: boolean; collectionsUpdated: string[] }> {
  const uid = String(fbUser?.uid ?? '').trim();
  const authEmail = normalizeEmailValue(fbUser?.email);
  if (!uid || !authEmail || !authEmail.includes('@') || isScopedPortalAlias(authEmail)) {
    return { updated: false, collectionsUpdated: [] };
  }

  const cacheKey = `${uid}:${authEmail}`;
  const lastSyncMs = syncedAuthEmailCache.get(cacheKey) ?? 0;
  if (Date.now() - lastSyncMs < SYNC_AUTH_EMAIL_TTL_MS) {
    return { updated: false, collectionsUpdated: [] };
  }

  const collectionsUpdated: string[] = [];
  let hadWriteFailure = false;
  let userPortalsHint: Record<string, unknown> = {};

  // 1. users/{uid}
  try {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      const data = userSnap.data() as Record<string, unknown>;
      if (data.portals && typeof data.portals === 'object') {
        userPortalsHint = data.portals as Record<string, unknown>;
      }
      const curEmail = normalizeEmailValue(data.email);
      const curAuthEmail = normalizeEmailValue(data.authEmail);
      const needsEmail = curEmail !== authEmail;
      const needsAuthEmail = Boolean(curAuthEmail) && curAuthEmail !== authEmail;
      if (needsEmail || needsAuthEmail) {
        const patch: Record<string, unknown> = {
          email: authEmail,
          updatedAt: serverTimestamp(),
        };
        if (needsAuthEmail || curAuthEmail === '') {
          patch.authEmail = authEmail;
        }
        await updateDoc(userRef, patch);
        collectionsUpdated.push('users');
      }
    }
  } catch {
    hadWriteFailure = true;
  }

  // 2. admins/{uid}
  try {
    const adminRef = doc(db, 'admins', uid);
    const adminSnap = await getDoc(adminRef);
    if (adminSnap.exists()) {
      const data = adminSnap.data() as Record<string, unknown>;
      if (data._initialized !== true) {
        const curEmail = normalizeEmailValue(data.email);
        if (curEmail !== authEmail) {
          await updateDoc(adminRef, {
            email: authEmail,
            updatedAt: serverTimestamp(),
          });
          collectionsUpdated.push('admins');
        }
      }
    }
  } catch {
    // Usuário comum pode não ter permissão de escrita em admins/{uid}
  }

  // 3. clientes, lojas e entregadores do mesmo UID (uid ou authUid)
  const syncOwnedCollection = async (
    colName: 'clientes' | 'lojas' | 'entregadores',
    includeAuthEmail: boolean
  ) => {
    const seen = new Map<string, Record<string, unknown>>();
    const candidateDocIds = new Set<string>();

    const portalHintId =
      colName === 'clientes'
        ? userPortalsHint.CLIENTE ?? (hints?.portal === 'CLIENTE' ? hints?.targetId : null)
        : colName === 'lojas'
        ? userPortalsHint.LOJA ?? (hints?.portal === 'LOJA' ? hints?.targetId : null)
        : userPortalsHint.ENTREGADOR ??
          (hints?.portal === 'ENTREGADOR' ? hints?.targetId : null);

    if (portalHintId !== null && portalHintId !== undefined) {
      const n = Number(portalHintId);
      if (Number.isInteger(n) && n > 0) candidateDocIds.add(String(n));
    }

    for (const field of ['uid', 'authUid'] as const) {
      try {
        const qSnap = await getDocs(
          query(collection(db, colName), where(field, '==', uid), limit(10))
        );
        for (const d of qSnap.docs) {
          if (d.id === SENTINEL_DOC_ID) continue;
          const raw = d.data() as Record<string, unknown>;
          if (raw._initialized === true) continue;
          if (docBelongsToUid(raw, uid)) {
            seen.set(d.id, raw);
          }
        }
      } catch {
        // Ignora erro de consulta individual
      }
    }

    for (const docId of candidateDocIds) {
      if (seen.has(docId)) continue;
      try {
        const snap = await getDoc(doc(db, colName, docId));
        if (!snap.exists()) continue;
        const raw = snap.data() as Record<string, unknown>;
        if (raw._initialized === true) continue;
        if (docBelongsToUid(raw, uid)) {
          seen.set(snap.id, raw);
        }
      } catch {
        // Ignora caso não tenha permissão ou doc não exista
      }
    }

    for (const [docId, data] of seen.entries()) {
      const curEmail = normalizeEmailValue(data.email);
      const curAuthEmail = normalizeEmailValue(data.authEmail);
      const needsEmail = curEmail !== authEmail;
      const needsAuthEmail =
        includeAuthEmail && Boolean(curAuthEmail) && curAuthEmail !== authEmail;
      const needsVerifyFlag =
        includeAuthEmail &&
        fbUser?.emailVerified === true &&
        data.emailVerificado === false;

      if (!needsEmail && !needsAuthEmail && !needsVerifyFlag) continue;

      const patch: Record<string, unknown> = {
        email: authEmail,
        updatedAt: serverTimestamp(),
      };
      if (includeAuthEmail && (needsAuthEmail || curAuthEmail !== authEmail)) {
        patch.authEmail = authEmail;
      }
      if (needsVerifyFlag) {
        patch.emailVerificado = true;
      }

      try {
        await updateDoc(doc(db, colName, docId), patch);
        if (!collectionsUpdated.includes(colName)) {
          collectionsUpdated.push(colName);
        }
      } catch {
        hadWriteFailure = true;
      }
    }
  };

  await Promise.all([
    syncOwnedCollection('clientes', true),
    syncOwnedCollection('lojas', false),
    syncOwnedCollection('entregadores', false),
  ]);

  if (!hadWriteFailure) {
    syncedAuthEmailCache.set(cacheKey, Date.now());
  }

  return {
    updated: collectionsUpdated.length > 0,
    collectionsUpdated,
  };
}

const lastAccessWriteCache = new Map<string, number>();

function stripLastAccess<T extends { ultimoAcesso?: string | null }>(rec: T): T {
  if (!('ultimoAcesso' in rec)) return rec;
  const copy = { ...rec };
  delete copy.ultimoAcesso;
  return copy;
}

/**
 * Registra `ultimoAcesso` (ISO string) no(s) documento(s) do usuário em `clientes`,
 * `lojas` e `entregadores` ao logar e periodicamente enquanto o app estiver aberto.
 * Atualiza SOMENTE `ultimoAcesso` e `updatedAt` — nunca toca em senha, cargo, CPF,
 * e-mail, saldo ou bloqueio.
 */
export async function touchUserLastAccess(
  fbUser: { uid: string; email?: string | null } | null | undefined,
  hints?: { portal?: PortalScope | string | null; targetId?: number | null },
  options?: { force?: boolean }
): Promise<boolean> {
  const uid = String(fbUser?.uid ?? '').trim();
  const portal = String(hints?.portal ?? '').trim().toUpperCase();
  if (!uid || (portal !== 'CLIENTE' && portal !== 'LOJA' && portal !== 'ENTREGADOR')) {
    return false;
  }

  const targetIdNum =
    hints?.targetId !== null && hints?.targetId !== undefined
      ? Number(hints.targetId)
      : NaN;
  const cleanTargetId =
    Number.isInteger(targetIdNum) && targetIdNum > 0 ? targetIdNum : null;

  const colName: 'clientes' | 'lojas' | 'entregadores' =
    portal === 'LOJA'
      ? 'lojas'
      : portal === 'ENTREGADOR'
      ? 'entregadores'
      : 'clientes';

  const cacheKey = `${uid}:${colName}:${cleanTargetId ?? 'auto'}`;
  const lastMs = lastAccessWriteCache.get(cacheKey) ?? 0;
  const nowMs = Date.now();
  if (!options?.force && nowMs - lastMs < LAST_ACCESS_MIN_WRITE_INTERVAL_MS) {
    return false;
  }

  const candidateIds = new Set<string>();
  if (cleanTargetId) {
    candidateIds.add(String(cleanTargetId));
  } else {
    try {
      const userSnap = await getDoc(doc(db, 'users', uid));
      if (userSnap.exists()) {
        const uData = userSnap.data() as Record<string, unknown>;
        const portals =
          uData.portals && typeof uData.portals === 'object'
            ? (uData.portals as Record<string, unknown>)
            : {};
        const hintedId = Number(portals[portal] ?? (uData.portal === portal ? uData.targetId : NaN));
        if (Number.isInteger(hintedId) && hintedId > 0) {
          candidateIds.add(String(hintedId));
        }
      }
    } catch {
      // Segue para busca por uid/authUid
    }
  }

  if (candidateIds.size === 0) {
    for (const field of ['uid', 'authUid'] as const) {
      try {
        const qSnap = await getDocs(
          query(collection(db, colName), where(field, '==', uid), limit(5))
        );
        for (const d of qSnap.docs) {
          if (d.id === SENTINEL_DOC_ID) continue;
          const raw = d.data() as Record<string, unknown>;
          if (raw._initialized === true) continue;
          candidateIds.add(d.id);
        }
      } catch {
        // Ignora erro de consulta individual
      }
    }
  }

  if (candidateIds.size === 0) {
    return false;
  }

  const isoNow = new Date(nowMs).toISOString();
  let updatedAny = false;

  await Promise.all(
    Array.from(candidateIds).map(async (docId) => {
      try {
        await updateDoc(doc(db, colName, docId), {
          ultimoAcesso: isoNow,
          updatedAt: serverTimestamp(),
        });
        updatedAny = true;
      } catch {
        // Nunca bloquear a sessão se a regra recusar ou doc não existir
      }
    })
  );

  if (updatedAny) {
    lastAccessWriteCache.set(cacheKey, nowMs);
  }
  return updatedAny;
}

function mergeDedupDocs(
  docArrays: QueryDocumentSnapshot<DocumentData>[][]
): QueryDocumentSnapshot<DocumentData>[] {
  const byId = new Map<string, QueryDocumentSnapshot<DocumentData>>();
  for (const docs of docArrays) {
    for (const d of docs) {
      if (!isSentinelDoc(d)) {
        byId.set(d.id, d);
      }
    }
  }
  return Array.from(byId.values());
}

function matchOwnedEntityId(
  records: Record<string, unknown>[],
  uid: string,
  email: string
): number | null {
  const emailNorm = email.trim().toLowerCase();
  for (const rec of records) {
    const idNum = Number(rec.id);
    if (!Number.isInteger(idNum) || idNum <= 0) continue;
    const recUid = String(rec.uid || '').trim();
    const recAuthUid = String(rec.authUid || '').trim();
    const recDono = String(rec.id_dono || '').trim();
    if (uid && (recUid === uid || recAuthUid === uid || recDono === uid)) {
      return idNum;
    }
    const recEmail = String(rec.email || '').trim().toLowerCase();
    const recAuthEmail = String(rec.authEmail || '').trim().toLowerCase();
    if (
      emailNorm &&
      (recEmail === emailNorm ||
        recAuthEmail === emailNorm ||
        recDono.toLowerCase() === emailNorm)
    ) {
      return idNum;
    }
  }
  return null;
}

export function createEmptyBootstrapData(
  maintenanceMode = false
): BootstrapData {
  return {
    maintenanceMode,
    lojas: [],
    entregadores: [],
    entregadorLogins: [],
    clientes: [],
    colaboradores: [],
    pedidos: [],
    pedidoMensagens: [],
    cupons: [],
    notificacoes: [],
    feedbacks: [],
    socios: [],
    registros: [],
    configuracoes: [],
    chamadosSuporte: [],
  };
}

function isSentinelDoc(snap: QueryDocumentSnapshot<DocumentData>): boolean {
  if (snap.id === SENTINEL_DOC_ID) return true;
  const raw = snap.data();
  return Boolean(raw && raw._initialized === true);
}

function mapCollectionDocs(
  docs: QueryDocumentSnapshot<DocumentData>[]
): Record<string, unknown>[] {
  const result: Record<string, unknown>[] = [];
  for (const snap of docs) {
    if (isSentinelDoc(snap)) continue;
    const raw = snap.data() as Record<string, unknown>;
    const numericDocId = Number(snap.id);
    const id =
      typeof raw.id === 'number' && Number.isFinite(raw.id)
        ? raw.id
        : Number.isInteger(numericDocId) && numericDocId > 0
        ? numericDocId
        : snap.id;
    result.push({
      ...raw,
      id,
    });
  }
  return result;
}

async function ensureInitialEmptyCollections(params: {
  configExists: boolean;
  collectionsInitialized: boolean;
  emptyCollections: BootstrapCollectionKey[];
}): Promise<void> {
  if (initialCollectionsEnsured) return;
  if (!auth.currentUser) return;
  if (params.collectionsInitialized && params.emptyCollections.length === 0) {
    initialCollectionsEnsured = true;
    return;
  }

  initialCollectionsEnsured = true;

  const configPayload: Record<string, unknown> = {
    collectionsInitialized: true,
    updatedAt: serverTimestamp(),
  };
  if (!params.configExists) {
    configPayload.maintenanceMode = false;
  }

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'settings', 'config'), configPayload, { merge: true });
    for (const colName of params.emptyCollections) {
      batch.set(
        doc(db, colName, SENTINEL_DOC_ID),
        {
          _initialized: true,
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );
    }
    await batch.commit();
    return;
  } catch (batchErr) {
    console.warn(
      'Firestore initial batch skipped, attempting per-collection init:',
      JSON.stringify(
        buildFirestoreErrorInfo(
          batchErr,
          OperationType.WRITE,
          'settings/config'
        )
      )
    );
  }

  // Fallback individual: cria cada coleção que tiver permissão sem bloquear o painel
  await Promise.allSettled([
    setDoc(doc(db, 'settings', 'config'), configPayload, { merge: true }),
    ...params.emptyCollections.map((colName) =>
      setDoc(
        doc(db, colName, SENTINEL_DOC_ID),
        {
          _initialized: true,
          createdAt: serverTimestamp(),
        },
        { merge: true }
      )
    ),
  ]);
}

/**
 * Carrega todos os dados do painel diretamente do Cloud Firestore (sem API de servidor).
 * Quando o Firestore está vazio, inicializa as coleções iniciais vazias e retorna arrays vazios normalmente.
 */
export async function loadBootstrapFromFirestore(
  portalHint?: PortalScope,
  targetId?: number | null
): Promise<BootstrapData> {
  if (!auth.currentUser) {
    return createEmptyBootstrapData(false);
  }
  const canTryAdm =
    portalHint === 'ADM' ||
    (await isRegisteredAdmInFirestore(
      auth.currentUser.uid,
      auth.currentUser.email || ''
    ).catch(() => false));

  let maintenanceMode = false;
  let configExists = false;
  let collectionsInitialized = false;

  try {
    const configSnap = await getDoc(doc(db, 'settings', 'config'));
    if (configSnap.exists()) {
      configExists = true;
      const cfg = configSnap.data();
      maintenanceMode = Boolean(cfg?.maintenanceMode);
      collectionsInitialized = cfg?.collectionsInitialized === true;
    }
  } catch (err) {
    console.warn(
      'Firestore read settings/config warning:',
      JSON.stringify(
        buildFirestoreErrorInfo(err, OperationType.GET, 'settings/config')
      )
    );
  }

  const bootstrap = createEmptyBootstrapData(maintenanceMode);
  const emptyCollections: BootstrapCollectionKey[] = [];
  const collectionsToRead = FIRESTORE_BOOTSTRAP_COLLECTIONS.filter(
    (colName) =>
      colName !== 'pedidos' &&
      (canTryAdm || !ADM_ONLY_BOOTSTRAP_COLLECTIONS.has(colName))
  );

  const curUid = auth.currentUser?.uid?.trim() || '';
  const curEmail = auth.currentUser?.email?.trim().toLowerCase() || '';

  const reads = await Promise.allSettled(
    collectionsToRead.map(async (colName) => {
      if (
        !canTryAdm &&
        (colName === 'pedidoMensagens' ||
          colName === 'notificacoes' ||
          colName === 'chamadosSuporte')
      ) {
        return { colName, snap: null };
      }
      if (colName === 'clientes' && !canTryAdm) {
        if (portalHint === 'LOJA' || portalHint === 'ENTREGADOR') {
          return { colName, snap: null };
        }
        if (curUid) {
          const byUid = await getDocs(
            query(collection(db, 'clientes'), where('uid', '==', curUid), limit(5))
          );
          if (!byUid.empty) {
            return { colName, snap: byUid };
          }
          const byAuthUid = await getDocs(
            query(collection(db, 'clientes'), where('authUid', '==', curUid), limit(5))
          );
          if (!byAuthUid.empty) {
            return { colName, snap: byAuthUid };
          }
        }
        if (curEmail) {
          const byEmail = await getDocs(
            query(collection(db, 'clientes'), where('email', '==', curEmail), limit(5))
          );
          return { colName, snap: byEmail };
        }
        return { colName, snap: null };
      }
      const q =
        colName === 'configuracoes' && !canTryAdm
          ? query(
              collection(db, colName),
              where('chave', 'not-in', SECRET_CONFIG_KEYS),
              limit(COLLECTION_READ_LIMIT)
            )
          : query(collection(db, colName), limit(COLLECTION_READ_LIMIT));
      const snap = await getDocs(q);
      return { colName, snap };
    })
  );

  for (let i = 0; i < reads.length; i++) {
    const colName = collectionsToRead[i];
    const settled = reads[i];
    if (settled.status === 'fulfilled') {
      const { snap } = settled.value;
      if (colName === 'lojas') {
        lastLojasLoadError = null;
      }
      if (!snap) {
        (bootstrap as unknown as Record<string, unknown>)[colName] = [];
        continue;
      }
      if (snap.empty) {
        emptyCollections.push(colName);
      }
      const mappedDocs = mapCollectionDocs(snap.docs);
      if (colName === 'lojas') {
        const rawLojasList = mappedDocs as unknown as BootstrapData['lojas'];
        persistExpiredLojasToFirestore(rawLojasList);
        (bootstrap as unknown as Record<string, unknown>)[colName] =
          rawLojasList.map((l) => normalizeLojaOnlineStatus(l));
      } else {
        (bootstrap as unknown as Record<string, unknown>)[colName] = mappedDocs;
      }
    } else {
      if (colName === 'lojas') {
        lastLojasLoadError = 'Não consegui carregar sua loja, tenta de novo';
      }
      if (!ADM_ONLY_BOOTSTRAP_COLLECTIONS.has(colName)) {
        console.warn(
          `Firestore read ${colName} warning:`,
          JSON.stringify(
            buildFirestoreErrorInfo(
              settled.reason,
              OperationType.LIST,
              colName
            )
          )
        );
      }
      (bootstrap as unknown as Record<string, unknown>)[colName] = [];
    }
  }

  // Para o portal LOJA: busca SEMPRE diretamente as lojas do próprio dono (por targetId, /users/{uid}.portals.LOJA, uid/authUid/id_dono/email/authEmail)
  // e mescla com bootstrap.lojas. Isso evita perder lojas por falha transitória ou limite de 500 documentos.
  if (portalHint === 'LOJA' && (curUid || curEmail || normalizeLojaId(targetId))) {
    const ownedDocs: QueryDocumentSnapshot<DocumentData>[] = [];
    const directLojaList: BootstrapData['lojas'] = [];
    let directFetchSucceeded = false;

    const isColabSession =
      Boolean(curEmail) && curEmail.endsWith('.loja-colab@portal.btmfood.app');
    const candidateDirectIds = new Set<number>();
    const passedId = normalizeLojaId(targetId);
    if (passedId && !isColabSession) candidateDirectIds.add(passedId);

    if (curUid && isColabSession) {
      try {
        const cAuthSnap = await getDoc(doc(db, 'loja_colaborador_auth', curUid));
        if (cAuthSnap.exists()) {
          const cAuthData = cAuthSnap.data() as {
            lojaId?: number;
            ativo?: boolean;
          };
          const colabLojaId = normalizeLojaId(cAuthData.lojaId);
          if (cAuthData.ativo === true && colabLojaId) {
            candidateDirectIds.add(colabLojaId);
          }
        }
      } catch {
        // segue sem acesso se não conseguir validar vínculo
      }
    } else if (curUid) {
      try {
        const uSnap = await getDoc(doc(db, 'users', curUid));
        if (uSnap.exists()) {
          const uData = uSnap.data() as Record<string, unknown>;
          const portalsObj = uData.portals as Record<string, unknown> | undefined;
          const cloudLojaId = normalizeLojaId(
            portalsObj?.LOJA ?? (uData.portal === 'LOJA' ? uData.targetId : null)
          );
          if (cloudLojaId) candidateDirectIds.add(cloudLojaId);
        }
      } catch {
        // segue com as demais consultas
      }
    }

    if (candidateDirectIds.size > 0) {
      const directSnaps = await Promise.allSettled(
        Array.from(candidateDirectIds).map((idNum) =>
          getDoc(doc(db, 'lojas', String(idNum)))
        )
      );
      for (const ds of directSnaps) {
        if (ds.status === 'fulfilled' && ds.value.exists() && ds.value.id !== SENTINEL_DOC_ID) {
          const d = ds.value;
          const raw = d.data() as Record<string, unknown>;
          if (raw._initialized === true) continue;
          const numericId = normalizeLojaId(raw.id) ?? normalizeLojaId(d.id);
          if (!numericId) continue;
          directFetchSucceeded = true;
          directLojaList.push(
            normalizeLojaOnlineStatus({
              ...raw,
              id: numericId,
            } as unknown as BootstrapData['lojas'][number])
          );
        }
      }
    }

    const ownerQueries: Query<DocumentData>[] = [];
    if (curUid && !isColabSession) {
      ownerQueries.push(
        query(collection(db, 'lojas'), where('uid', '==', curUid), limit(50)),
        query(collection(db, 'lojas'), where('authUid', '==', curUid), limit(50)),
        query(collection(db, 'lojas'), where('id_dono', '==', curUid), limit(50))
      );
    }
    if (curEmail && !isScopedPortalAlias(curEmail)) {
      ownerQueries.push(
        query(collection(db, 'lojas'), where('email', '==', curEmail), limit(50)),
        query(collection(db, 'lojas'), where('authEmail', '==', curEmail), limit(50)),
        query(collection(db, 'lojas'), where('id_dono', '==', curEmail), limit(50))
      );
    }
    if (ownerQueries.length > 0) {
      const ownerSettled = await Promise.allSettled(
        ownerQueries.map((q) => getDocs(q))
      );
      for (const res of ownerSettled) {
        if (res.status === 'fulfilled') {
          directFetchSucceeded = true;
          ownedDocs.push(...res.value.docs);
        }
      }
    }

    if (ownedDocs.length > 0) {
      const mappedOwned = mapCollectionDocs(
        mergeDedupDocs([ownedDocs])
      ) as unknown as BootstrapData['lojas'];
      for (const l of mappedOwned) {
        directLojaList.push(normalizeLojaOnlineStatus(l));
      }
    }

    if (directLojaList.length > 0) {
      persistExpiredLojasToFirestore(directLojaList);
      bootstrap.lojas = mergeLojasByIdPreservingOwned(
        bootstrap.lojas,
        directLojaList,
        {
          targetId: passedId,
          uid: curUid,
          email: curEmail,
        }
      );
      lastLojasLoadError = null;
    } else if (directFetchSucceeded && lastLojasLoadError) {
      // As consultas diretas responderam sem erro — apenas se a listagem principal também não trouxe nada
      // preservamos o estado sem erro falso apenas se realmente não há loja
      lastLojasLoadError = null;
    }
  }

  // Carrega `pedidos` com consultas isoladas por papel (single-field queries, sem índice composto)
  try {
    if (canTryAdm) {
      const pedSnap = await getDocs(
        query(collection(db, 'pedidos'), limit(COLLECTION_READ_LIMIT))
      );
      if (pedSnap.empty) {
        emptyCollections.push('pedidos');
      }
      bootstrap.pedidos = mapCollectionDocs(
        pedSnap.docs
      ) as unknown as BootstrapData['pedidos'];
    } else {
      const effectivePortal: PortalScope = portalHint || 'CLIENTE';
      const cleanPassedId =
        targetId !== null && targetId !== undefined && Number(targetId) > 0
          ? Number(targetId)
          : null;
      let resolvedTargetId = cleanPassedId;
      if (!resolvedTargetId) {
        if (effectivePortal === 'LOJA') {
          resolvedTargetId = matchOwnedEntityId(
            bootstrap.lojas as unknown as Record<string, unknown>[],
            curUid,
            curEmail
          );
        } else if (effectivePortal === 'ENTREGADOR') {
          resolvedTargetId = matchOwnedEntityId(
            bootstrap.entregadores as unknown as Record<string, unknown>[],
            curUid,
            curEmail
          );
        } else if (effectivePortal === 'CLIENTE') {
          resolvedTargetId = matchOwnedEntityId(
            bootstrap.clientes as unknown as Record<string, unknown>[],
            curUid,
            curEmail
          );
        }
      }

      const isColabPedidoSession =
        effectivePortal === 'LOJA' &&
        Boolean(curEmail) &&
        curEmail.endsWith('.loja-colab@portal.btmfood.app');
      if (isColabPedidoSession && curUid) {
        try {
          const cAuthSnap = await getDoc(doc(db, 'loja_colaborador_auth', curUid));
          if (cAuthSnap.exists()) {
            const cAuthData = cAuthSnap.data() as {
              lojaId?: number;
              ativo?: boolean;
            };
            const cid = normalizeLojaId(cAuthData.lojaId);
            if (cAuthData.ativo === true && cid) {
              resolvedTargetId = cid;
            }
          }
        } catch {
          resolvedTargetId = null;
        }
      }

      if (
        !isColabPedidoSession &&
        (effectivePortal === 'LOJA' ||
          effectivePortal === 'ENTREGADOR' ||
          effectivePortal === 'CLIENTE') &&
        resolvedTargetId
      ) {
        await ensureUserPortalLink(effectivePortal, resolvedTargetId);
      }

      const pedidoQueries: Query<DocumentData>[] = [];
      if (effectivePortal === 'LOJA') {
        if (resolvedTargetId) {
          pedidoQueries.push(
            query(
              collection(db, 'pedidos'),
              where('lojaId', '==', resolvedTargetId),
              limit(300)
            )
          );
        }
        if (curUid && !isColabPedidoSession) {
          pedidoQueries.push(
            query(
              collection(db, 'pedidos'),
              where('lojaUid', '==', curUid),
              limit(300)
            )
          );
        }
      } else if (effectivePortal === 'ENTREGADOR') {
        pedidoQueries.push(
          query(
            collection(db, 'pedidos'),
            where('status', '==', 'AGUARDANDO_ENTREGADOR'),
            limit(200)
          ),
          query(
            collection(db, 'pedidos'),
            where('disponivelEntregadorApp', '==', true),
            limit(200)
          )
        );
        if (resolvedTargetId) {
          pedidoQueries.push(
            query(
              collection(db, 'pedidos'),
              where('entregadorId', '==', resolvedTargetId),
              limit(200)
            )
          );
        }
        if (curUid) {
          pedidoQueries.push(
            query(
              collection(db, 'pedidos'),
              where('entregadorUid', '==', curUid),
              limit(200)
            )
          );
        }
      } else {
        if (curUid) {
          pedidoQueries.push(
            query(
              collection(db, 'pedidos'),
              where('clienteUid', '==', curUid),
              limit(200)
            )
          );
        }
        if (resolvedTargetId) {
          pedidoQueries.push(
            query(
              collection(db, 'pedidos'),
              where('clienteId', '==', resolvedTargetId),
              limit(200)
            )
          );
        }
      }

      const pedResults = await Promise.allSettled(
        pedidoQueries.map((q) => getDocs(q))
      );
      const docArrays: QueryDocumentSnapshot<DocumentData>[][] = [];
      for (const res of pedResults) {
        if (res.status === 'fulfilled') {
          docArrays.push(res.value.docs);
        }
      }
      bootstrap.pedidos = mapCollectionDocs(mergeDedupDocs(docArrays)).map(
        (raw) => {
          const rawLojaId = Number(raw.lojaId);
          return {
            ...raw,
            lojaId: Number.isFinite(rawLojaId) ? rawLojaId : raw.lojaId,
          };
        }
      ) as unknown as BootstrapData['pedidos'];

      // Carrega mensagens, notificações e chamados SOMENTE do próprio usuário (consultas isoladas por UID/targetId)
      const scopedAuxResults = await Promise.allSettled([
        curUid
          ? getDocs(
              query(
                collection(db, 'chamadosSuporte'),
                where('uid', '==', curUid),
                limit(100)
              )
            )
          : Promise.resolve(null),
        getDocs(
          query(
            collection(db, 'notificacoes'),
            where('portal', '==', 'ALL'),
            limit(100)
          )
        ),
        resolvedTargetId
          ? getDocs(
              query(
                collection(db, 'notificacoes'),
                where('targetId', '==', resolvedTargetId),
                limit(100)
              )
            )
          : Promise.resolve(null),
        ...(curUid
          ? [
              getDocs(
                query(
                  collection(db, 'pedidoMensagens'),
                  where(
                    effectivePortal === 'LOJA'
                      ? isColabPedidoSession && resolvedTargetId
                        ? 'lojaId'
                        : 'lojaUid'
                      : effectivePortal === 'ENTREGADOR'
                      ? 'entregadorUid'
                      : 'clienteUid',
                    '==',
                    effectivePortal === 'LOJA' && isColabPedidoSession && resolvedTargetId
                      ? resolvedTargetId
                      : curUid
                  ),
                  limit(200)
                )
              ),
              getDocs(
                query(
                  collection(db, 'pedidoMensagens'),
                  where('remetenteUid', '==', curUid),
                  limit(200)
                )
              ),
            ]
          : []),
      ]);

      const supRes = scopedAuxResults[0];
      if (supRes?.status === 'fulfilled' && supRes.value) {
        bootstrap.chamadosSuporte = mapCollectionDocs(
          supRes.value.docs
        ) as unknown as BootstrapData['chamadosSuporte'];
      }
      const notifArrays: QueryDocumentSnapshot<DocumentData>[][] = [];
      if (scopedAuxResults[1]?.status === 'fulfilled' && scopedAuxResults[1].value) {
        notifArrays.push(scopedAuxResults[1].value.docs);
      }
      if (scopedAuxResults[2]?.status === 'fulfilled' && scopedAuxResults[2].value) {
        notifArrays.push(scopedAuxResults[2].value.docs);
      }
      bootstrap.notificacoes = mapCollectionDocs(
        mergeDedupDocs(notifArrays)
      ) as unknown as BootstrapData['notificacoes'];

      const msgArrays: QueryDocumentSnapshot<DocumentData>[][] = [];
      for (const extra of scopedAuxResults.slice(3)) {
        if (extra.status === 'fulfilled' && extra.value) {
          msgArrays.push(extra.value.docs);
        }
      }
      bootstrap.pedidoMensagens = mapCollectionDocs(
        mergeDedupDocs(msgArrays)
      ) as unknown as BootstrapData['pedidoMensagens'];
    }
  } catch (err) {
    console.warn(
      'Firestore read pedidos warning:',
      JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, 'pedidos'))
    );
    bootstrap.pedidos = [];
  }

  if (
    canTryAdm &&
    auth.currentUser &&
    (!configExists || !collectionsInitialized || emptyCollections.length > 0)
  ) {
    void ensureInitialEmptyCollections({
      configExists,
      collectionsInitialized,
      emptyCollections,
    });
  }

  return bootstrap;
}

/**
 * Carrega a vitrine pública de lojas diretamente do Firestore (somente leitura, sem API de servidor).
 */
export async function loadPublicCatalogFromFirestore(): Promise<BootstrapData> {
  const empty = createEmptyBootstrapData(false);
  if (!auth.currentUser) {
    return empty;
  }
  try {
    const [lojasRes, cfgsRes] = await Promise.allSettled([
      getDocs(query(collection(db, 'lojas'), limit(200))),
      getDocs(
        query(
          collection(db, 'configuracoes'),
          where('chave', 'not-in', SECRET_CONFIG_KEYS),
          limit(200)
        )
      ),
    ]);
    const rawLojas =
      lojasRes.status === 'fulfilled'
        ? (mapCollectionDocs(
            lojasRes.value.docs
          ) as unknown as BootstrapData['lojas'])
        : [];
    const rawConfigs =
      cfgsRes.status === 'fulfilled'
        ? (mapCollectionDocs(
            cfgsRes.value.docs
          ) as unknown as BootstrapData['configuracoes'])
        : [];
    persistExpiredLojasToFirestore(rawLojas);
    return {
      ...empty,
      lojas: rawLojas.map((l) =>
        stripLastAccess(
          normalizeLojaOnlineStatus({
            ...l,
            saldoReceber: '0.00',
            saldoDevedor: '0.00',
            totalPago: '0.00',
            chavePix: '',
            documento: '',
          })
        )
      ),
      configuracoes: rawConfigs.filter(
        (c) => !isSensitiveConfigKeyForNonAdm(String(c.chave || '').trim())
      ),
    };
  } catch (err) {
    console.warn(
      'Firestore public catalog warning:',
      JSON.stringify(
        buildFirestoreErrorInfo(err, OperationType.LIST, 'lojas')
      )
    );
    return empty;
  }
}

export type PortalScope = 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';

export interface PortalSanitizeIdentity {
  portal: PortalScope;
  uid?: string | null;
  email?: string | null;
  targetId?: number | null;
}

const INTERNAL_ADM_CONFIG_KEYS = new Set<string>([
  'caixa_movimentacoes',
  'caixa_pin_seguranca',
  'caixa_reset_at',
  'atendimento_saldo_movs',
  'cartoes_presente_btm',
  'wallet_topups_mp',
  'order_mp_payments',
  'driver_vehicle_change_requests',
  'btm_cartoes_presente_v1',
  'btm_recargas_saldo_v1',
  'btm_caixa_pin_v1',
  'pix_privacy_random_key_v1',
]);

export function isSensitiveConfigKeyForNonAdm(rawKey: string): boolean {
  const k = String(rawKey ?? '').trim().toLowerCase();
  if (!k) return true;
  if (INTERNAL_ADM_CONFIG_KEYS.has(k)) return true;
  return (
    k.startsWith('adm_') ||
    k.startsWith('caixa_') ||
    k.startsWith('mp_') ||
    k.startsWith('btm_caixa_pin') ||
    k.startsWith('btm_cartoes_presente') ||
    k.startsWith('btm_recargas_saldo') ||
    k.startsWith('cliente_active_session_') ||
    k.startsWith('signature_review_') ||
    k.startsWith('auto_backup_') ||
    k.startsWith('login_lockout_')
  );
}

function normIdentityEmail(v: unknown): string {
  return String(v ?? '').trim().toLowerCase();
}

function recordMatchesIdentity(
  rec: {
    id?: number;
    email?: string;
    authEmail?: string;
    uid?: string;
    authUid?: string;
    id_dono?: string;
  },
  id: PortalSanitizeIdentity
): boolean {
  if (id.targetId && Number(rec.id) === Number(id.targetId)) return true;
  const recDono = String(rec.id_dono || '').trim();
  if (
    id.uid &&
    (String(rec.uid || '').trim() === id.uid ||
      String(rec.authUid || '').trim() === id.uid ||
      recDono === id.uid)
  ) {
    return true;
  }
  const emailNorm = normIdentityEmail(id.email);
  if (
    emailNorm &&
    (normIdentityEmail(rec.email) === emailNorm ||
      normIdentityEmail(rec.authEmail) === emailNorm ||
      normIdentityEmail(recDono) === emailNorm)
  ) {
    return true;
  }
  return false;
}

/**
 * Isolamento estrito de dados por portal (Cliente / Loja / Entregador / ADM):
 * - ADM: acesso completo.
 * - Cliente: só vê próprio saldo/pedidos; remove financeiro/Pix/CPF de lojas e entregadores e dados internos do ADM.
 * - Loja: só vê saldo/pedidos das próprias filiais; remove saldo/Pix/CPF de outras lojas, clientes e entregadores.
 * - Entregador: só vê próprio saldo/perfil e pedidos atribuídos/disponíveis; remove COMPLETAMENTE
 *   valorApp, taxaLoja, taxaEntrega e valorLoja para nunca vazar quanto o app ganha nem em memória.
 */
export function sanitizeBootstrapForPortal(
  data: BootstrapData,
  identity: PortalSanitizeIdentity
): BootstrapData {
  if (identity.portal === 'ADM') {
    return data;
  }

  const safeConfigs = data.configuracoes.filter(
    (c) => !isSensitiveConfigKeyForNonAdm(String(c.chave || '').trim())
  );

  if (identity.portal === 'CLIENTE') {
    const ownedClientes = data.clientes
      .filter((c) =>
        recordMatchesIdentity(
          c as unknown as { id?: number; email?: string; authEmail?: string; uid?: string; authUid?: string },
          identity
        )
      )
      .map((c) => stripLastAccess(c));
    const ownedCliIds = new Set<number>(ownedClientes.map((c) => Number(c.id)));
    if (identity.targetId) ownedCliIds.add(Number(identity.targetId));

    const scopedPedidos = data.pedidos
      .filter((p) => p.clienteId !== null && p.clienteId !== undefined && ownedCliIds.has(Number(p.clienteId)))
      .map((p) => ({
        ...p,
        valorApp: '0.00',
        taxaLoja: '0.00',
        valorLoja: '0.00',
        valorEntregador: '0.00',
      }));
    const scopedPedidoIds = new Set<number>(scopedPedidos.map((p) => Number(p.id)));

    const publicLojas = data.lojas.map((l) =>
      stripLastAccess({
        ...l,
        saldoReceber: '0.00',
        saldoDevedor: '0.00',
        totalPago: '0.00',
        pix: '',
        chavePix: '',
        documento: '',
        cnpj: '',
        cpf: '',
        comissaoPct: '',
      })
    );

    const publicEntregadores = data.entregadores.map((e) =>
      stripLastAccess({
        ...e,
        cpf: '',
        telefone: '',
        email: '',
        pix: '',
        cnh: '',
        crlv: '',
        fotoRosto: '',
        dispositivosConfiaveis: [],
        saldoReceber: '0.00',
        saldoDevedor: '0.00',
        totalPago: '0.00',
      })
    );

    const scopedCupons = data.cupons.filter(
      (c) => c.clienteId == null || ownedCliIds.has(Number(c.clienteId))
    );
    const scopedNotifs = data.notificacoes.filter((n) => {
      if (n.portal !== 'ALL' && n.portal !== 'CLIENTE') return false;
      return n.targetId == null || ownedCliIds.has(Number(n.targetId));
    });

    return {
      ...data,
      lojas: publicLojas,
      entregadores: publicEntregadores,
      entregadorLogins: [],
      clientes: ownedClientes,
      colaboradores: [],
      pedidos: scopedPedidos,
      pedidoMensagens: data.pedidoMensagens.filter((m) =>
        scopedPedidoIds.has(Number(m.pedidoId))
      ),
      cupons: scopedCupons,
      notificacoes: scopedNotifs,
      chamadosSuporte: data.chamadosSuporte.filter((ch) => ch.origem === 'CLIENTE'),
      socios: [],
      registros: [],
      configuracoes: safeConfigs,
    };
  }

  if (identity.portal === 'LOJA') {
    const ownedLojaIds = new Set<number>();
    for (const l of data.lojas) {
      if (
        recordMatchesIdentity(
          l as unknown as {
            id?: number;
            email?: string;
            authEmail?: string;
            uid?: string;
            authUid?: string;
            id_dono?: string;
          },
          identity
        )
      ) {
        ownedLojaIds.add(Number(l.id));
      }
    }
    if (identity.targetId) ownedLojaIds.add(Number(identity.targetId));

    const scopedLojas = data.lojas.map((l) => {
      if (ownedLojaIds.has(Number(l.id))) return stripLastAccess(l);
      return stripLastAccess({
        ...l,
        saldoReceber: '0.00',
        saldoDevedor: '0.00',
        totalPago: '0.00',
        pix: '',
        chavePix: '',
        documento: '',
        cnpj: '',
        cpf: '',
        email: '',
        telefone: '',
      });
    });

    const scopedPedidos = data.pedidos.filter((p) => ownedLojaIds.has(Number(p.lojaId)));
    const scopedPedidoIds = new Set<number>(scopedPedidos.map((p) => Number(p.id)));
    const relatedClientIds = new Set<number>();
    for (const p of scopedPedidos) {
      if (p.clienteId) relatedClientIds.add(Number(p.clienteId));
    }

    const scopedClientes = data.clientes
      .filter((c) => relatedClientIds.has(Number(c.id)))
      .map((c) =>
        stripLastAccess({
          ...c,
          cpf: '',
          saldoCreditos: '0.00',
        })
      );

    const scopedEntregadores = data.entregadores.map((e) =>
      stripLastAccess({
        ...e,
        cpf: '',
        pix: '',
        cnh: '',
        crlv: '',
        fotoRosto: '',
        dispositivosConfiaveis: [],
        saldoReceber: '0.00',
        saldoDevedor: '0.00',
        totalPago: '0.00',
      })
    );

    const scopedCupons = data.cupons.filter(
      (c) => c.lojaId == null || ownedLojaIds.has(Number(c.lojaId))
    );
    const scopedNotifs = data.notificacoes.filter((n) => {
      if (n.portal !== 'ALL' && n.portal !== 'LOJA') return false;
      return n.targetId == null || ownedLojaIds.has(Number(n.targetId));
    });

    return {
      ...data,
      lojas: scopedLojas,
      entregadores: scopedEntregadores,
      entregadorLogins: [],
      clientes: scopedClientes,
      colaboradores: [],
      pedidos: scopedPedidos,
      pedidoMensagens: data.pedidoMensagens.filter((m) =>
        scopedPedidoIds.has(Number(m.pedidoId))
      ),
      cupons: scopedCupons,
      notificacoes: scopedNotifs,
      chamadosSuporte: data.chamadosSuporte.filter((ch) => ch.origem === 'LOJA'),
      socios: [],
      registros: [],
      configuracoes: safeConfigs,
    };
  }

  // ENTREGADOR: isola perfil próprio e remove completamente qualquer valor de lucro/taxa do app nos pedidos
  const ownedEntIds = new Set<number>();
  for (const e of data.entregadores) {
    if (
      recordMatchesIdentity(
        e as unknown as { id?: number; email?: string; authEmail?: string; uid?: string; authUid?: string },
        identity
      )
    ) {
      ownedEntIds.add(Number(e.id));
    }
  }
  if (identity.targetId) ownedEntIds.add(Number(identity.targetId));

  const scopedEntregadores = data.entregadores
    .filter((e) => ownedEntIds.has(Number(e.id)))
    .map((e) => stripLastAccess(e));

  const scopedPedidos = data.pedidos
    .filter((p) => {
      if (p.entregadorId && ownedEntIds.has(Number(p.entregadorId))) return true;
      if (p.chamadaEntregadorId && ownedEntIds.has(Number(p.chamadaEntregadorId))) return true;
      if (
        p.entregadorOrigem !== 'PROPRIO' &&
        !p.entregadorId &&
        (p.status === 'AGUARDANDO_ENTREGADOR' || p.status === 'PRONTO')
      ) {
        return true;
      }
      return false;
    })
    .map((p) =>
      sanitizePedidoForDriver({
        ...p,
        valorApp: '0.00',
        taxaLoja: '0.00',
        taxaEntrega: '0.00',
        valorLoja: '0.00',
        subtotal: '0.00',
        valorTotal: p.formaPagamento === 'DINHEIRO' ? p.valorTotal : '0.00',
      })
    );

  const scopedPedidoIds = new Set<number>(scopedPedidos.map((p) => Number(p.id)));
  const revealedPedidoIds = new Set<number>();
  const relatedClientIds = new Set<number>();
  const revealedClientIds = new Set<number>();
  for (const p of scopedPedidos) {
    const pid = Number(p.id);
    const cid = p.clienteId ? Number(p.clienteId) : 0;
    if (cid) relatedClientIds.add(cid);
    if (canDriverSeeCustomerName(p)) {
      revealedPedidoIds.add(pid);
      if (cid) revealedClientIds.add(cid);
    }
  }

  const scopedLojas = data.lojas.map((l) =>
    stripLastAccess({
      ...l,
      saldoReceber: '0.00',
      saldoDevedor: '0.00',
      totalPago: '0.00',
      pix: '',
      chavePix: '',
      documento: '',
      cnpj: '',
      cpf: '',
      comissaoPct: '',
      cardapio: [],
    })
  );

  const scopedClientes = data.clientes
    .filter((c) => relatedClientIds.has(Number(c.id)))
    .map((c) => {
      const canSee = revealedClientIds.has(Number(c.id));
      return stripLastAccess({
        ...c,
        nome: canSee ? c.nome : '',
        telefone: canSee ? c.telefone : '',
        email: canSee ? c.email : '',
        cpf: '',
        saldoCreditos: '0.00',
      });
    });

  const scopedMensagens = data.pedidoMensagens
    .filter((m) => scopedPedidoIds.has(Number(m.pedidoId)))
    .map((m) =>
      m.remetenteTipo === 'CLIENTE' &&
      !revealedPedidoIds.has(Number(m.pedidoId))
        ? { ...m, remetenteNome: 'Cliente' }
        : m
    );

  const scopedNotifs = data.notificacoes.filter((n) => {
    if (n.portal !== 'ALL' && n.portal !== 'ENTREGADOR') return false;
    return n.targetId == null || ownedEntIds.has(Number(n.targetId));
  });

  return {
    ...data,
    lojas: scopedLojas,
    entregadores: scopedEntregadores,
    entregadorLogins: [],
    clientes: scopedClientes,
    colaboradores: [],
    pedidos: scopedPedidos,
    pedidoMensagens: scopedMensagens,
    cupons: [],
    notificacoes: scopedNotifs,
    chamadosSuporte: data.chamadosSuporte.filter((ch) => ch.origem === 'ENTREGADOR'),
    socios: [],
    registros: [],
    configuracoes: safeConfigs,
  };
}

export interface RealtimeOrderSyncHandlers {
  portalHint?: PortalScope;
  targetId?: number | null;
  isAdm?: boolean;
  onPedidos?: (pedidos: BootstrapData['pedidos']) => void;
  onLojas?: (lojas: BootstrapData['lojas']) => void;
  onEntregadores?: (entregadores: BootstrapData['entregadores']) => void;
  onClientes?: (clientes: BootstrapData['clientes']) => void;
  onConfiguracoes?: (configuracoes: BootstrapData['configuracoes']) => void;
  onPedidoMensagens?: (mensagens: BootstrapData['pedidoMensagens']) => void;
  onNotificacoes?: (notificacoes: BootstrapData['notificacoes']) => void;
}

function normalizeRealtimePedidos(
  docs: QueryDocumentSnapshot<DocumentData>[]
): BootstrapData['pedidos'] {
  const mapped = mapCollectionDocs(docs).map((raw) => {
    const rawLojaId = Number(raw.lojaId);
    const rawEntregadorId =
      raw.entregadorId !== null && raw.entregadorId !== undefined
        ? Number(raw.entregadorId)
        : null;
    return {
      ...raw,
      lojaId: Number.isFinite(rawLojaId) ? rawLojaId : raw.lojaId,
      entregadorId:
        rawEntregadorId !== null && Number.isFinite(rawEntregadorId)
          ? rawEntregadorId
          : null,
    };
  }) as unknown as BootstrapData['pedidos'];

  mapped.sort((a, b) => {
    const ta = Date.parse(String(a.createdAt || '')) || 0;
    const tb = Date.parse(String(b.createdAt || '')) || 0;
    return tb - ta;
  });
  return mapped;
}

/**
 * Assina em tempo real (Firestore onSnapshot) as coleções críticas de operação
 * (pedidos, lojas, entregadores, clientes, configuracoes, pedidoMensagens e notificacoes)
 * para sincronização instantânea (< 1s) entre App Loja, App Entregador, App Cliente e Painel ADM.
 */
export function subscribeRealtimeOrderSync(
  handlers: RealtimeOrderSyncHandlers
): () => void {
  if (!auth.currentUser) {
    return () => {};
  }

  let disposed = false;
  const unsubs: Array<() => void> = [];

  if (handlers.onPedidos) {
    const onPedidos = handlers.onPedidos;
    const isAdmRealtime = handlers.isAdm === true || handlers.portalHint === 'ADM';
    const uid = auth.currentUser?.uid?.trim() || '';
    const email = auth.currentUser?.email?.trim().toLowerCase() || '';

    if (isAdmRealtime) {
      const attachAdmPedidos = (useOrderBy: boolean) => {
        if (disposed) return;
        const q = useOrderBy
          ? query(
              collection(db, 'pedidos'),
              orderBy('createdAt', 'desc'),
              limit(COLLECTION_READ_LIMIT)
            )
          : query(collection(db, 'pedidos'), limit(COLLECTION_READ_LIMIT));
        const unsub = onSnapshot(
          q,
          (snap) => {
            if (disposed) return;
            onPedidos(normalizeRealtimePedidos(snap.docs));
          },
          (err) => {
            console.warn(
              'Firestore realtime pedidos listener warning:',
              JSON.stringify(
                buildFirestoreErrorInfo(err, OperationType.LIST, 'pedidos')
              )
            );
            if (useOrderBy && !disposed) {
              attachAdmPedidos(false);
            }
          }
        );
        unsubs.push(unsub);
      };
      attachAdmPedidos(true);
    } else {
      const portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' =
        handlers.portalHint === 'LOJA' || handlers.portalHint === 'ENTREGADOR'
          ? handlers.portalHint
          : 'CLIENTE';
      const snapshotsByStream = new Map<string, QueryDocumentSnapshot<DocumentData>[]>();
      const emitMerged = () => {
        if (disposed) return;
        const mergedDocs = mergeDedupDocs(Array.from(snapshotsByStream.values()));
        onPedidos(normalizeRealtimePedidos(mergedDocs));
      };

      void (async () => {
        let resolvedTargetId =
          handlers.targetId !== null &&
          handlers.targetId !== undefined &&
          Number(handlers.targetId) > 0
            ? Number(handlers.targetId)
            : null;

        if (!resolvedTargetId && (uid || email)) {
          try {
            if (portal === 'LOJA') {
              const s = await getDocs(
                query(collection(db, 'lojas'), limit(COLLECTION_READ_LIMIT))
              );
              resolvedTargetId = matchOwnedEntityId(
                mapCollectionDocs(s.docs),
                uid,
                email
              );
            } else if (portal === 'ENTREGADOR') {
              const s = await getDocs(
                query(collection(db, 'entregadores'), limit(250))
              );
              resolvedTargetId = matchOwnedEntityId(
                mapCollectionDocs(s.docs),
                uid,
                email
              );
            } else if (portal === 'CLIENTE' && uid) {
              const s = await getDocs(
                query(collection(db, 'clientes'), where('uid', '==', uid), limit(5))
              );
              resolvedTargetId = matchOwnedEntityId(
                mapCollectionDocs(s.docs),
                uid,
                email
              );
            }
          } catch {
            // segue com filtro por uid
          }
        }

        if (disposed) return;
        if (resolvedTargetId) {
          await ensureUserPortalLink(portal, resolvedTargetId);
        }
        if (disposed) return;

        const streams: Array<{ key: string; q: Query<DocumentData> }> = [];
        if (portal === 'LOJA') {
          if (resolvedTargetId) {
            streams.push({
              key: `lojaId:${resolvedTargetId}`,
              q: query(
                collection(db, 'pedidos'),
                where('lojaId', '==', resolvedTargetId),
                limit(300)
              ),
            });
          }
          if (uid) {
            streams.push({
              key: `lojaUid:${uid}`,
              q: query(
                collection(db, 'pedidos'),
                where('lojaUid', '==', uid),
                limit(300)
              ),
            });
          }
        } else if (portal === 'ENTREGADOR') {
          streams.push(
            {
              key: 'openStatus',
              q: query(
                collection(db, 'pedidos'),
                where('status', '==', 'AGUARDANDO_ENTREGADOR'),
                limit(200)
              ),
            },
            {
              key: 'openFlag',
              q: query(
                collection(db, 'pedidos'),
                where('disponivelEntregadorApp', '==', true),
                limit(200)
              ),
            }
          );
          if (resolvedTargetId) {
            streams.push({
              key: `entId:${resolvedTargetId}`,
              q: query(
                collection(db, 'pedidos'),
                where('entregadorId', '==', resolvedTargetId),
                limit(200)
              ),
            });
          }
          if (uid) {
            streams.push({
              key: `entUid:${uid}`,
              q: query(
                collection(db, 'pedidos'),
                where('entregadorUid', '==', uid),
                limit(200)
              ),
            });
          }
        } else {
          if (uid) {
            streams.push({
              key: `cliUid:${uid}`,
              q: query(
                collection(db, 'pedidos'),
                where('clienteUid', '==', uid),
                limit(200)
              ),
            });
          }
          if (resolvedTargetId) {
            streams.push({
              key: `cliId:${resolvedTargetId}`,
              q: query(
                collection(db, 'pedidos'),
                where('clienteId', '==', resolvedTargetId),
                limit(200)
              ),
            });
          }
        }

        for (const stream of streams) {
          if (disposed) break;
          const unsub = onSnapshot(
            stream.q,
            (snap) => {
              if (disposed) return;
              snapshotsByStream.set(stream.key, snap.docs);
              emitMerged();
            },
            (err) => {
              console.warn(
                `Firestore realtime pedidos (${stream.key}) warning:`,
                JSON.stringify(
                  buildFirestoreErrorInfo(err, OperationType.LIST, 'pedidos')
                )
              );
            }
          );
          unsubs.push(unsub);
        }
      })();
    }
  }

  if (handlers.onLojas) {
    const onLojas = handlers.onLojas;
    const isAdmRealtime = handlers.isAdm === true || handlers.portalHint === 'ADM';
    const q = query(collection(db, 'lojas'), limit(COLLECTION_READ_LIMIT));
    unsubs.push(
      onSnapshot(
        q,
        (snap) => {
          if (disposed) return;
          const rawLojas = mapCollectionDocs(
            snap.docs
          ) as unknown as BootstrapData['lojas'];
          persistExpiredLojasToFirestore(rawLojas);
          onLojas(
            rawLojas.map((l) => {
              const normalized = normalizeLojaOnlineStatus(l);
              return isAdmRealtime ? normalized : stripLastAccess(normalized);
            })
          );
        },
        (err) => {
          console.warn(
            'Firestore realtime lojas listener warning:',
            JSON.stringify(
              buildFirestoreErrorInfo(err, OperationType.LIST, 'lojas')
            )
          );
        }
      )
    );
  }

  if (handlers.onEntregadores) {
    const onEntregadores = handlers.onEntregadores;
    const isAdmRealtime = handlers.isAdm === true || handlers.portalHint === 'ADM';
    const q = query(collection(db, 'entregadores'), limit(250));
    unsubs.push(
      onSnapshot(
        q,
        (snap) => {
          if (disposed) return;
          const list = mapCollectionDocs(
            snap.docs
          ) as unknown as BootstrapData['entregadores'];
          onEntregadores(
            isAdmRealtime ? list : list.map((e) => stripLastAccess(e))
          );
        },
        (err) => {
          console.warn(
            'Firestore realtime entregadores listener warning:',
            JSON.stringify(
              buildFirestoreErrorInfo(err, OperationType.LIST, 'entregadores')
            )
          );
        }
      )
    );
  }

  if (handlers.onClientes) {
    const onClientes = handlers.onClientes;
    const uid = auth.currentUser?.uid?.trim() || '';
    const isAdmRealtime = handlers.isAdm === true || handlers.portalHint === 'ADM';
    const skipClientesListener =
      !isAdmRealtime &&
      (handlers.portalHint === 'LOJA' || handlers.portalHint === 'ENTREGADOR' || !uid);
    if (!skipClientesListener) {
      const q = isAdmRealtime
        ? query(collection(db, 'clientes'), limit(COLLECTION_READ_LIMIT))
        : query(collection(db, 'clientes'), where('uid', '==', uid), limit(5));
      unsubs.push(
        onSnapshot(
          q,
          (snap) => {
            if (disposed) return;
            const list = mapCollectionDocs(
              snap.docs
            ) as unknown as BootstrapData['clientes'];
            onClientes(
              isAdmRealtime ? list : list.map((c) => stripLastAccess(c))
            );
          },
          (err) => {
            console.warn(
              'Firestore realtime clientes listener warning:',
              JSON.stringify(
                buildFirestoreErrorInfo(err, OperationType.LIST, 'clientes')
              )
            );
          }
        )
      );
    }
  }

  if (handlers.onConfiguracoes) {
    const onConfiguracoes = handlers.onConfiguracoes;
    const isAdmCfg = handlers.isAdm === true || handlers.portalHint === 'ADM';
    const q = isAdmCfg
      ? query(collection(db, 'configuracoes'), limit(200))
      : query(
          collection(db, 'configuracoes'),
          where('chave', 'not-in', SECRET_CONFIG_KEYS),
          limit(200)
        );
    unsubs.push(
      onSnapshot(
        q,
        (snap) => {
          if (disposed) return;
          onConfiguracoes(
            mapCollectionDocs(snap.docs) as unknown as BootstrapData['configuracoes']
          );
        },
        (err) => {
          console.warn(
            'Firestore realtime configuracoes listener warning:',
            JSON.stringify(
              buildFirestoreErrorInfo(err, OperationType.LIST, 'configuracoes')
            )
          );
        }
      )
    );
  }

  if (handlers.onPedidoMensagens) {
    const onPedidoMensagens = handlers.onPedidoMensagens;
    const isAdmRealtime = handlers.isAdm === true || handlers.portalHint === 'ADM';
    const uid = auth.currentUser?.uid?.trim() || '';

    if (isAdmRealtime) {
      const q = query(collection(db, 'pedidoMensagens'), limit(300));
      unsubs.push(
        onSnapshot(
          q,
          (snap) => {
            if (disposed) return;
            onPedidoMensagens(
              mapCollectionDocs(snap.docs) as unknown as BootstrapData['pedidoMensagens']
            );
          },
          (err) => {
            console.warn(
              'Firestore realtime pedidoMensagens listener warning:',
              JSON.stringify(
                buildFirestoreErrorInfo(
                  err,
                  OperationType.LIST,
                  'pedidoMensagens'
                )
              )
            );
          }
        )
      );
    } else if (uid) {
      const roleUidField =
        handlers.portalHint === 'LOJA'
          ? 'lojaUid'
          : handlers.portalHint === 'ENTREGADOR'
          ? 'entregadorUid'
          : 'clienteUid';
      const buckets = new Map<string, QueryDocumentSnapshot<DocumentData>[]>();
      const emitMergedMsgs = () => {
        if (disposed) return;
        const merged = mergeDedupDocs(Array.from(buckets.values()));
        const list = mapCollectionDocs(merged) as unknown as BootstrapData['pedidoMensagens'];
        list.sort((a, b) => (Date.parse(a.createdAt || '') || 0) - (Date.parse(b.createdAt || '') || 0));
        onPedidoMensagens(list);
      };
      const queries: Array<[string, Query<DocumentData>]> = [
        [roleUidField, query(collection(db, 'pedidoMensagens'), where(roleUidField, '==', uid), limit(200))],
        ['remetenteUid', query(collection(db, 'pedidoMensagens'), where('remetenteUid', '==', uid), limit(200))],
      ];
      for (const [key, q] of queries) {
        unsubs.push(
          onSnapshot(
            q,
            (snap) => {
              buckets.set(key, snap.docs);
              emitMergedMsgs();
            },
            (err) => {
              console.warn(
                'Firestore realtime pedidoMensagens scoped listener warning:',
                JSON.stringify(
                  buildFirestoreErrorInfo(err, OperationType.LIST, 'pedidoMensagens')
                )
              );
            }
          )
        );
      }
    }
  }

  if (handlers.onNotificacoes) {
    const onNotificacoes = handlers.onNotificacoes;
    const isAdmRealtime = handlers.isAdm === true || handlers.portalHint === 'ADM';
    if (isAdmRealtime) {
      const q = query(collection(db, 'notificacoes'), limit(150));
      unsubs.push(
        onSnapshot(
          q,
          (snap) => {
            if (disposed) return;
            onNotificacoes(
              mapCollectionDocs(snap.docs) as unknown as BootstrapData['notificacoes']
            );
          },
          (err) => {
            console.warn(
              'Firestore realtime notificacoes listener warning:',
              JSON.stringify(
                buildFirestoreErrorInfo(err, OperationType.LIST, 'notificacoes')
              )
            );
          }
        )
      );
    } else {
      const buckets = new Map<string, QueryDocumentSnapshot<DocumentData>[]>();
      const emitMergedNotifs = () => {
        if (disposed) return;
        const merged = mergeDedupDocs(Array.from(buckets.values()));
        onNotificacoes(
          mapCollectionDocs(merged) as unknown as BootstrapData['notificacoes']
        );
      };
      const queries: Array<[string, Query<DocumentData>]> = [
        ['all', query(collection(db, 'notificacoes'), where('portal', '==', 'ALL'), limit(100))],
      ];
      const cleanTargetId = Number(handlers.targetId);
      if (Number.isInteger(cleanTargetId) && cleanTargetId > 0) {
        queries.push([
          `target_${cleanTargetId}`,
          query(collection(db, 'notificacoes'), where('targetId', '==', cleanTargetId), limit(100)),
        ]);
      }
      for (const [key, q] of queries) {
        unsubs.push(
          onSnapshot(
            q,
            (snap) => {
              buckets.set(key, snap.docs);
              emitMergedNotifs();
            },
            (err) => {
              console.warn(
                'Firestore realtime notificacoes scoped listener warning:',
                JSON.stringify(
                  buildFirestoreErrorInfo(err, OperationType.LIST, 'notificacoes')
                )
              );
            }
          )
        );
      }
    }
  }

  return () => {
    disposed = true;
    for (const unsub of unsubs) {
      try {
        unsub();
      } catch {
        // ignora erro ao encerrar listener
      }
    }
  };
}


