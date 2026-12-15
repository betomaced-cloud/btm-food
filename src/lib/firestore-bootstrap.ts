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
  writeBatch,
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

const SENTINEL_DOC_ID = '_init';
const COLLECTION_READ_LIMIT = 500;

let initialCollectionsEnsured = false;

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
export async function loadBootstrapFromFirestore(): Promise<BootstrapData> {
  if (!auth.currentUser) {
    return createEmptyBootstrapData(false);
  }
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

  const reads = await Promise.allSettled(
    FIRESTORE_BOOTSTRAP_COLLECTIONS.map(async (colName) => {
      const q = query(collection(db, colName), limit(COLLECTION_READ_LIMIT));
      const snap = await getDocs(q);
      return { colName, snap };
    })
  );

  for (let i = 0; i < reads.length; i++) {
    const colName = FIRESTORE_BOOTSTRAP_COLLECTIONS[i];
    const settled = reads[i];
    if (settled.status === 'fulfilled') {
      const { snap } = settled.value;
      if (snap.empty) {
        emptyCollections.push(colName);
      }
      (bootstrap as unknown as Record<string, unknown>)[colName] =
        mapCollectionDocs(snap.docs);
    } else {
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
      (bootstrap as unknown as Record<string, unknown>)[colName] = [];
    }
  }

  if (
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
    const q = query(collection(db, 'lojas'), limit(200));
    const snap = await getDocs(q);
    return {
      ...empty,
      lojas: mapCollectionDocs(snap.docs) as unknown as BootstrapData['lojas'],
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

export interface RealtimeOrderSyncHandlers {
  onPedidos?: (pedidos: BootstrapData['pedidos']) => void;
  onEntregadores?: (entregadores: BootstrapData['entregadores']) => void;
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
 * (pedidos, entregadores, pedidoMensagens e notificacoes) para sincronização
 * instantânea (< 1s) entre App Loja, App Entregador, App Cliente e Painel ADM.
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
    const attachPedidos = (useOrderBy: boolean) => {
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
            attachPedidos(false);
          }
        }
      );
      unsubs.push(unsub);
    };
    attachPedidos(true);
  }

  if (handlers.onEntregadores) {
    const onEntregadores = handlers.onEntregadores;
    const q = query(collection(db, 'entregadores'), limit(250));
    unsubs.push(
      onSnapshot(
        q,
        (snap) => {
          if (disposed) return;
          onEntregadores(
            mapCollectionDocs(snap.docs) as unknown as BootstrapData['entregadores']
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

  if (handlers.onPedidoMensagens) {
    const onPedidoMensagens = handlers.onPedidoMensagens;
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
  }

  if (handlers.onNotificacoes) {
    const onNotificacoes = handlers.onNotificacoes;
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

