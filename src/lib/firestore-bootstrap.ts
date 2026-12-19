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
import {
  canDriverSeeCustomerName,
  sanitizePedidoForDriver,
} from './delivery-pin.ts';
import { normalizeLojaOnlineStatus } from './loja-presence.ts';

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
      const mappedDocs = mapCollectionDocs(snap.docs);
      (bootstrap as unknown as Record<string, unknown>)[colName] =
        colName === 'lojas'
          ? (mappedDocs as unknown as BootstrapData['lojas']).map((l) =>
              normalizeLojaOnlineStatus(l)
            )
          : mappedDocs;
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
    const rawLojas = mapCollectionDocs(
      snap.docs
    ) as unknown as BootstrapData['lojas'];
    return {
      ...empty,
      lojas: rawLojas.map((l) => normalizeLojaOnlineStatus(l)),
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
]);

function normIdentityEmail(v: unknown): string {
  return String(v ?? '').trim().toLowerCase();
}

function recordMatchesIdentity(
  rec: { id?: number; email?: string; authEmail?: string; uid?: string; authUid?: string },
  id: PortalSanitizeIdentity
): boolean {
  if (id.targetId && Number(rec.id) === Number(id.targetId)) return true;
  if (id.uid && (String(rec.uid || '') === id.uid || String(rec.authUid || '') === id.uid)) {
    return true;
  }
  const emailNorm = normIdentityEmail(id.email);
  if (
    emailNorm &&
    (normIdentityEmail(rec.email) === emailNorm || normIdentityEmail(rec.authEmail) === emailNorm)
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
    (c) => !INTERNAL_ADM_CONFIG_KEYS.has(String(c.chave || '').trim())
  );

  if (identity.portal === 'CLIENTE') {
    const ownedClientes = data.clientes.filter((c) =>
      recordMatchesIdentity(
        c as unknown as { id?: number; email?: string; authEmail?: string; uid?: string; authUid?: string },
        identity
      )
    );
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

    const publicLojas = data.lojas.map((l) => ({
      ...l,
      saldoReceber: '0.00',
      saldoDevedor: '0.00',
      totalPago: '0.00',
      pix: '',
      cnpj: '',
      cpf: '',
      comissaoPct: '',
    }));

    const publicEntregadores = data.entregadores.map((e) => ({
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
    }));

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
          l as unknown as { id?: number; email?: string; authEmail?: string; uid?: string; authUid?: string },
          identity
        )
      ) {
        ownedLojaIds.add(Number(l.id));
      }
    }
    if (identity.targetId) ownedLojaIds.add(Number(identity.targetId));

    const scopedLojas = data.lojas.map((l) => {
      if (ownedLojaIds.has(Number(l.id))) return l;
      return {
        ...l,
        saldoReceber: '0.00',
        saldoDevedor: '0.00',
        totalPago: '0.00',
        pix: '',
        cnpj: '',
        cpf: '',
        email: '',
        telefone: '',
      };
    });

    const scopedPedidos = data.pedidos.filter((p) => ownedLojaIds.has(Number(p.lojaId)));
    const scopedPedidoIds = new Set<number>(scopedPedidos.map((p) => Number(p.id)));
    const relatedClientIds = new Set<number>();
    for (const p of scopedPedidos) {
      if (p.clienteId) relatedClientIds.add(Number(p.clienteId));
    }

    const scopedClientes = data.clientes
      .filter((c) => relatedClientIds.has(Number(c.id)))
      .map((c) => ({
        ...c,
        cpf: '',
        saldoCreditos: '0.00',
      }));

    const scopedEntregadores = data.entregadores.map((e) => ({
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
    }));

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

  const scopedEntregadores = data.entregadores.filter((e) => ownedEntIds.has(Number(e.id)));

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

  const scopedLojas = data.lojas.map((l) => ({
    ...l,
    saldoReceber: '0.00',
    saldoDevedor: '0.00',
    totalPago: '0.00',
    pix: '',
    cnpj: '',
    cpf: '',
    comissaoPct: '',
    cardapio: [],
  }));

  const scopedClientes = data.clientes
    .filter((c) => relatedClientIds.has(Number(c.id)))
    .map((c) => {
      const canSee = revealedClientIds.has(Number(c.id));
      return {
        ...c,
        nome: canSee ? c.nome : '',
        telefone: canSee ? c.telefone : '',
        email: canSee ? c.email : '',
        cpf: '',
        saldoCreditos: '0.00',
      };
    });

  const scopedMensagens = data.pedidoMensagens
    .filter((m) => scopedPedidoIds.has(Number(m.pedidoId)))
    .map((m) =>
      m.remetenteTipo === 'CLIENTE' &&
      !revealedPedidoIds.has(Number(m.pedidoId))
        ? { ...m, remetenteNome: 'Cliente' }
        : m
    );

  return {
    ...data,
    lojas: scopedLojas,
    entregadores: scopedEntregadores,
    entregadorLogins: [],
    clientes: scopedClientes,
    colaboradores: [],
    pedidos: scopedPedidos,
    pedidoMensagens: scopedMensagens,
    socios: [],
    registros: [],
    configuracoes: safeConfigs,
  };
}

export interface RealtimeOrderSyncHandlers {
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

  if (handlers.onLojas) {
    const onLojas = handlers.onLojas;
    const q = query(collection(db, 'lojas'), limit(250));
    unsubs.push(
      onSnapshot(
        q,
        (snap) => {
          if (disposed) return;
          const rawLojas = mapCollectionDocs(
            snap.docs
          ) as unknown as BootstrapData['lojas'];
          onLojas(rawLojas.map((l) => normalizeLojaOnlineStatus(l)));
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

  if (handlers.onClientes) {
    const onClientes = handlers.onClientes;
    const q = query(collection(db, 'clientes'), limit(COLLECTION_READ_LIMIT));
    unsubs.push(
      onSnapshot(
        q,
        (snap) => {
          if (disposed) return;
          onClientes(
            mapCollectionDocs(snap.docs) as unknown as BootstrapData['clientes']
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

  if (handlers.onConfiguracoes) {
    const onConfiguracoes = handlers.onConfiguracoes;
    const q = query(collection(db, 'configuracoes'), limit(200));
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


