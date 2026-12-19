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
  where,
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
import { isRegisteredAdmInFirestore } from './firestore-adm.ts';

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
]);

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
export async function loadBootstrapFromFirestore(
  portalHint?: PortalScope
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
    (colName) => canTryAdm || !ADM_ONLY_BOOTSTRAP_COLLECTIONS.has(colName)
  );

  const curUid = auth.currentUser?.uid?.trim() || '';
  const curEmail = auth.currentUser?.email?.trim().toLowerCase() || '';

  const reads = await Promise.allSettled(
    collectionsToRead.map(async (colName) => {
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
      const q = query(collection(db, colName), limit(COLLECTION_READ_LIMIT));
      const snap = await getDocs(q);
      return { colName, snap };
    })
  );

  for (let i = 0; i < reads.length; i++) {
    const colName = collectionsToRead[i];
    const settled = reads[i];
    if (settled.status === 'fulfilled') {
      const { snap } = settled.value;
      if (!snap) {
        (bootstrap as unknown as Record<string, unknown>)[colName] = [];
        continue;
      }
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
      getDocs(query(collection(db, 'configuracoes'), limit(200))),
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
    return {
      ...empty,
      lojas: rawLojas.map((l) =>
        normalizeLojaOnlineStatus({
          ...l,
          saldoReceber: '0.00',
          saldoDevedor: '0.00',
          totalPago: '0.00',
          chavePix: '',
          documento: '',
        })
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
    (c) => !isSensitiveConfigKeyForNonAdm(String(c.chave || '').trim())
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
      chavePix: '',
      documento: '',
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
        chavePix: '',
        documento: '',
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
    chavePix: '',
    documento: '',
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


