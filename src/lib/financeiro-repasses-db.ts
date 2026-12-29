import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  runTransaction,
  setDoc,
  where,
} from 'firebase/firestore';
import { OperationType, auth, db, handleFirestoreError } from './firebase.ts';
import {
  CAIXA_MOVIMENTACOES_CONFIG_KEY,
  CaixaFormaPagamento,
  CaixaMovimentacao,
  DEFAULT_TAXA_LOJA_APP_PCT,
  Loja,
  Pedido,
  fromCents,
  getPedidoEffectiveTotalCents,
  parseCaixaMovimentacoes,
  parseGfoodPlatformRules,
} from '../types/btm.ts';
import {
  FINANCEIRO_REPASSES_SUBCOLLECTION,
  PRESERVED_PAID_REPASSES,
  RepasseMensalMap,
  RepasseMensalRecord,
  RepasseMensalStatus,
  RepassePagamentoEntry,
  applyPreservedRepasseGuard,
  buildFinanceiroPeriodKey,
  buildRepasseCaixaMovId,
  buildRepasseRecordKey,
  computePeriodUnifiedState,
  computeStoreUnifiedRepasseSummary,
  extractRecordSettlements,
  formatFinanceiroMonthLabel,
  getFinanceiroOrderDate,
  getTodayIsoDateLocal,
  isFinanceiroPaidOrder,
  needsPreservedRepasseRepair,
  normalizeFinanceiroTaxaPct,
  normalizePreservedCaixaMov,
  normalizeRepasseDoc,
} from './financeiro-mensal.ts';
import {
  appendRegistro,
  findDocById,
  getConfiguracoesFirestore,
  upsertConfiguracoesFirestore,
  verifyCaixaPinFirestore,
} from './firestore-api.ts';

function buildRepasseDocPath(lojaId: number, periodKey: string): string {
  return `lojas/${lojaId}/${FINANCEIRO_REPASSES_SUBCOLLECTION}/${periodKey}`;
}

function isSentinel(docId: string, raw: Record<string, unknown> | undefined): boolean {
  return docId === '_init' || Boolean(raw && raw._initialized === true);
}

function normalizePedidoDoc(docId: string, raw: Record<string, unknown>): Pedido {
  const numericDocId = Number(docId);
  const id =
    typeof raw.id === 'number' && Number.isFinite(raw.id)
      ? raw.id
      : Number.isInteger(numericDocId) && numericDocId > 0
        ? numericDocId
        : docId;
  const rawLojaId = Number(raw.lojaId);
  return {
    ...raw,
    id,
    lojaId: Number.isFinite(rawLojaId) ? rawLojaId : raw.lojaId,
  } as unknown as Pedido;
}

/**
 * Busca diretamente no Firestore (como ADM, sem orderBy para nunca omitir documentos)
 * todos os pedidos e lojas usados no relatório Financeiro.
 * Não altera, não apaga e não grava nenhum documento.
 */
export async function fetchAdmFinanceiroPedidosAndLojas(): Promise<{
  pedidos: Pedido[];
  lojas: Loja[];
}> {
  let pedidos: Pedido[] = [];
  let lojas: Loja[] = [];

  try {
    const [pedSnap, lojasSnap] = await Promise.all([
      getDocs(query(collection(db, 'pedidos'), limit(1000))),
      getDocs(query(collection(db, 'lojas'), limit(500))),
    ]);

    pedidos = [];
    pedSnap.forEach((docSnap) => {
      const raw = docSnap.data() as Record<string, unknown>;
      if (isSentinel(docSnap.id, raw)) return;
      pedidos.push(normalizePedidoDoc(docSnap.id, raw));
    });

    lojas = [];
    lojasSnap.forEach((docSnap) => {
      const raw = docSnap.data() as Record<string, unknown>;
      if (isSentinel(docSnap.id, raw)) return;
      const numericDocId = Number(docSnap.id);
      const id =
        typeof raw.id === 'number' && Number.isFinite(raw.id)
          ? raw.id
          : Number.isInteger(numericDocId) && numericDocId > 0
            ? numericDocId
            : docSnap.id;
      lojas.push({
        ...raw,
        id,
      } as unknown as Loja);
    });

    return { pedidos, lojas };
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'pedidos');
  }
}

/**
 * Busca diretamente na coleção /pedidos (sem orderBy, igual ao ADM) os pedidos da loja ativa
 * — inclusive filiais do mesmo dono — aceitando lojaId numérico ou string e lojaUid.
 * Deduplica por ID do documento e normaliza lojaId via Number(...), sem gravar nada.
 */
export async function fetchStoreFinanceiroPedidos(
  lojaId: number
): Promise<Pedido[]> {
  const safeLojaId = Number(lojaId);
  if (!Number.isInteger(safeLojaId) || safeLojaId <= 0) return [];
  const uid = auth.currentUser?.uid?.trim() || '';

  const queries = [
    query(
      collection(db, 'pedidos'),
      where('lojaId', '==', safeLojaId),
      limit(1000)
    ),
    query(
      collection(db, 'pedidos'),
      where('lojaId', '==', String(safeLojaId)),
      limit(1000)
    ),
  ];
  if (uid) {
    queries.push(
      query(collection(db, 'pedidos'), where('lojaUid', '==', uid), limit(1000))
    );
  }

  const results = await Promise.allSettled(queries.map((q) => getDocs(q)));
  const byDocId = new Map<string, Pedido>();
  let anyFulfilled = false;
  let firstError: unknown = null;

  for (const res of results) {
    if (res.status === 'fulfilled') {
      anyFulfilled = true;
      res.value.forEach((docSnap) => {
        const raw = docSnap.data() as Record<string, unknown>;
        if (isSentinel(docSnap.id, raw)) return;
        const normalized = normalizePedidoDoc(docSnap.id, raw);
        if (Number(normalized.lojaId) === safeLojaId) {
          byDocId.set(docSnap.id, normalized);
        }
      });
    } else if (firstError === null) {
      firstError = res.reason;
    }
  }

  if (!anyFulfilled && firstError !== null) {
    handleFirestoreError(firstError, OperationType.LIST, 'pedidos');
  }

  return Array.from(byDocId.values());
}

/**
 * Busca apenas os repasses mensais da própria loja (subcoleção isolada por loja no Firestore).
 * Regras do Firestore garantem que outra loja, cliente ou entregador não consigam ler.
 */
export async function fetchStoreRepasses(
  lojaId: number
): Promise<RepasseMensalMap> {
  const safeLojaId = Number(lojaId);
  if (!Number.isInteger(safeLojaId) || safeLojaId <= 0) return {};
  const colPath = `lojas/${safeLojaId}/${FINANCEIRO_REPASSES_SUBCOLLECTION}`;
  try {
    const snap = await getDocs(
      collection(db, 'lojas', String(safeLojaId), FINANCEIRO_REPASSES_SUBCOLLECTION)
    );
    const out: RepasseMensalMap = {};
    snap.forEach((docSnap) => {
      const normalized = normalizeRepasseDoc(docSnap.data(), safeLojaId, docSnap.id);
      if (normalized) {
        out[buildRepasseRecordKey(normalized.year, normalized.month, normalized.lojaId)] =
          normalized;
      }
    });
    return out;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, colPath);
  }
}

/**
 * Escuta em tempo real os repasses mensais da própria loja, para atualizar
 * instantaneamente o card "A RECEBER" e o "Fechamento Mensal" quando o ADM pagar.
 */
export function subscribeStoreRepasses(
  lojaId: number,
  onUpdate: (repassesMap: RepasseMensalMap) => void,
  onError?: (err: unknown) => void
): () => void {
  const safeLojaId = Number(lojaId);
  if (!Number.isInteger(safeLojaId) || safeLojaId <= 0) {
    onUpdate({});
    return () => {};
  }
  const colRef = collection(db, 'lojas', String(safeLojaId), FINANCEIRO_REPASSES_SUBCOLLECTION);
  return onSnapshot(
    colRef,
    (snap) => {
      const out: RepasseMensalMap = {};
      snap.forEach((docSnap) => {
        const normalized = normalizeRepasseDoc(docSnap.data(), safeLojaId, docSnap.id);
        if (normalized) {
          out[buildRepasseRecordKey(normalized.year, normalized.month, normalized.lojaId)] =
            normalized;
        }
      });
      onUpdate(out);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

/**
 * Busca (como ADM) TODOS os repasses mensais de uma lista de lojas.
 * Usado pelo Caixa ADM ("Pagar Lojista", "Extrato" e "Resumo") para manter
 * sincronização exata com o Fechamento Mensal.
 */
export async function fetchAllRepassesForStores(
  lojaIds: number[]
): Promise<RepasseMensalMap> {
  const uniqueIds = Array.from(
    new Set(
      lojaIds
        .map((id) => Number(id))
        .filter((id) => Number.isInteger(id) && id > 0)
    )
  );
  if (uniqueIds.length === 0) return {};

  const out: RepasseMensalMap = {};
  await Promise.all(
    uniqueIds.map(async (lojaId) => {
      try {
        const snap = await getDocs(
          query(
            collection(db, 'lojas', String(lojaId), FINANCEIRO_REPASSES_SUBCOLLECTION),
            limit(120)
          )
        );
        snap.forEach((docSnap) => {
          const normalized = normalizeRepasseDoc(docSnap.data(), lojaId, docSnap.id);
          if (normalized) {
            out[buildRepasseRecordKey(normalized.year, normalized.month, normalized.lojaId)] =
              normalized;
          }
        });
      } catch {
        // Ignora erro isolado de uma loja sem bloquear as demais
      }
    })
  );
  return out;
}

/**
 * Busca (como ADM) o status de repasse do mês selecionado apenas para as lojas listadas no relatório.
 * Evita collectionGroup e mantém leituras mínimas.
 */
export async function fetchMonthRepassesForStores(
  year: number,
  month: number,
  lojaIds: number[]
): Promise<RepasseMensalMap> {
  const periodKey = buildFinanceiroPeriodKey(year, month);
  const uniqueIds = Array.from(
    new Set(
      lojaIds
        .map((id) => Number(id))
        .filter((id) => Number.isInteger(id) && id > 0)
    )
  );
  if (uniqueIds.length === 0) return {};

  const out: RepasseMensalMap = {};
  await Promise.all(
    uniqueIds.map(async (lojaId) => {
      const docPath = buildRepasseDocPath(lojaId, periodKey);
      try {
        const snap = await getDoc(
          doc(db, 'lojas', String(lojaId), FINANCEIRO_REPASSES_SUBCOLLECTION, periodKey)
        );
        if (!snap.exists()) return;
        const normalized = normalizeRepasseDoc(snap.data(), lojaId, periodKey);
        if (normalized) {
          out[buildRepasseRecordKey(normalized.year, normalized.month, normalized.lojaId)] =
            normalized;
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, docPath);
      }
    })
  );
  return out;
}

/**
 * Atualiza (exclusivo ADM) o status de repasse de uma loja em um mês específico.
 * Mantida para compatibilidade; novos pagamentos usam `payStoreRepasseUnified`.
 */
export async function saveStoreRepasseStatus(params: {
  lojaId: number;
  year: number;
  month: number;
  status: RepasseMensalStatus;
  dataPix: string | null;
  updatedBy?: string;
  snapshot?: {
    taxaPct: number;
    pedidosCount: number;
    subtotalCents: number;
    vendidoCents: number;
    taxaCents: number;
    freteCents: number;
    repasseCents: number;
    meuTotalCents: number;
  };
}): Promise<RepasseMensalRecord> {
  const { lojaId, year, month, status, dataPix, updatedBy, snapshot } = params;
  const safeLojaId = Number(lojaId);
  const periodKey = buildFinanceiroPeriodKey(year, month);
  const docPath = buildRepasseDocPath(safeLojaId, periodKey);
  const cleanPix =
    status === 'PAGO' && typeof dataPix === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dataPix.trim())
      ? dataPix.trim()
      : null;

  const payload: RepasseMensalRecord = {
    lojaId: safeLojaId,
    year,
    month,
    periodKey,
    status,
    dataPix: cleanPix,
    updatedAt: new Date().toISOString(),
    ...(updatedBy && updatedBy.trim()
      ? { updatedBy: updatedBy.trim().slice(0, 120) }
      : {}),
    ...(status === 'PAGO' && snapshot
      ? {
          taxaPct: Math.min(100, Math.max(0, Math.round(snapshot.taxaPct * 100) / 100)),
          pedidosCount: Math.max(0, Math.round(snapshot.pedidosCount)),
          subtotalCents: Math.max(0, Math.round(snapshot.subtotalCents)),
          vendidoCents: Math.max(0, Math.round(snapshot.vendidoCents)),
          taxaCents: Math.max(0, Math.round(snapshot.taxaCents)),
          freteCents: Math.max(0, Math.round(snapshot.freteCents)),
          repasseCents: Math.max(0, Math.round(snapshot.repasseCents)),
          meuTotalCents: Math.max(0, Math.round(snapshot.meuTotalCents)),
        }
      : {}),
  };

  try {
    await setDoc(
      doc(db, 'lojas', String(safeLojaId), FINANCEIRO_REPASSES_SUBCOLLECTION, periodKey),
      payload
    );
    return payload;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, docPath);
  }
}

export interface PayStoreRepasseUnifiedParams {
  lojaId: number;
  lojaNome?: string;
  cidade?: string;
  year?: number; // Se informado, fecha somente o pendente desse mês; se omitido, fecha todos os meses pendentes
  month?: number;
  dataPix?: string; // YYYY-MM-DD (default: hoje local)
  formaPagamento?: CaixaFormaPagamento;
  motivo?: string;
  admNome?: string;
  taxaPct?: number;
  pin?: string; // Opcional (exigido quando pago pela aba Caixa)
  requirePin?: boolean;
}

export interface PayStoreRepasseUnifiedResult {
  savedRecords: RepasseMensalRecord[];
  movimentacoes: CaixaMovimentacao[];
  totalPaidCents: number;
  remainingPendingCents: number;
  paidTotalAfterCents: number;
  dataPix: string;
}

/**
 * Pagamento unificado do lojista — fonte única usada TANTO pelo Fechamento Mensal ADM
 * quanto pela aba Pagar Lojista do Caixa ADM.
 *
 * Em uma única operação protegida contra pagamento duplicado:
 * 1. Lê pedidos e repasses frescos no Firestore;
 * 2. Fecha apenas o saldo pendente acumulado até agora (suporta pagamento no meio do mês);
 * 3. Grava o novo ciclo pago em /lojas/{lojaId}/financeiroRepasses/{YYYY-MM};
 * 4. Lança a saída PAGAMENTO_LOJA determinística em configuracoes/btm_caixa_movimentacoes_v1;
 * 5. Atualiza lojas/{lojaId}.saldoReceber e totalPago;
 * 6. Registra no histórico de auditoria (registros).
 */
export async function payStoreRepasseUnified(
  params: PayStoreRepasseUnifiedParams
): Promise<PayStoreRepasseUnifiedResult> {
  const safeLojaId = Number(params.lojaId);
  if (!Number.isInteger(safeLojaId) || safeLojaId <= 0) {
    throw new Error('Loja inválida para pagamento do repasse.');
  }

  if (params.requirePin) {
    const pinOk = await verifyCaixaPinFirestore(params.pin);
    if (!pinOk) {
      throw new Error('PIN de pagamento (4 dígitos) incorreto.');
    }
  }

  const todayIso =
    typeof params.dataPix === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(params.dataPix.trim())
      ? params.dataPix.trim()
      : getTodayIsoDateLocal();
  const formaRaw = String(params.formaPagamento ?? 'Pix').trim();
  const formaPagamento: CaixaFormaPagamento =
    formaRaw === 'Dinheiro' || formaRaw === 'Transferência' ? formaRaw : 'Pix';
  const admNome = String(
    params.admNome || auth.currentUser?.displayName || auth.currentUser?.email || 'ADM'
  )
    .trim()
    .slice(0, 120);
  const nowIso = new Date().toISOString();

  // Busca dados frescos diretamente do Firestore (nunca confia apenas em cache da tela)
  const [foundLoja, allStorePedidos, existingRepasses, cfgs] = await Promise.all([
    findDocById<{
      id: number;
      nome: string;
      cidade?: string;
      saldoReceber?: string;
      totalPago?: string;
    }>('lojas', safeLojaId),
    fetchStoreFinanceiroPedidos(safeLojaId),
    fetchStoreRepasses(safeLojaId),
    getConfiguracoesFirestore(),
  ]);

  const activeTaxaPct =
    typeof params.taxaPct === 'number' && Number.isFinite(params.taxaPct) && params.taxaPct >= 0
      ? normalizeFinanceiroTaxaPct(params.taxaPct)
      : normalizeFinanceiroTaxaPct(
          parseGfoodPlatformRules(cfgs).taxaLojaAppPct ?? DEFAULT_TAXA_LOJA_APP_PCT
        );

  const lojaNome = (foundLoja?.data.nome || params.lojaNome || `Loja #${safeLojaId}`).trim();
  const cidade = (foundLoja?.data.cidade || params.cidade || '').trim();

  // Agrupa os pedidos pagos por mês
  const ordersByPeriod = new Map<string, { year: number; month: number; orders: Pedido[] }>();
  for (const p of allStorePedidos) {
    if (Number(p.lojaId) !== safeLojaId) continue;
    if (!isFinanceiroPaidOrder(p)) continue;
    const d = getFinanceiroOrderDate(p);
    if (!d) continue;
    const y = d.getFullYear();
    const m = d.getMonth() + 1;
    const key = buildFinanceiroPeriodKey(y, m);
    const cur = ordersByPeriod.get(key) ?? { year: y, month: m, orders: [] };
    cur.orders.push(p);
    ordersByPeriod.set(key, cur);
  }

  // Se foi passado ano/mês específico (Fechamento Mensal ADM), fecha somente aquele mês
  let targetPeriodKeys: string[];
  if (
    typeof params.year === 'number' &&
    Number.isInteger(params.year) &&
    typeof params.month === 'number' &&
    Number.isInteger(params.month)
  ) {
    targetPeriodKeys = [buildFinanceiroPeriodKey(params.year, params.month)];
  } else {
    targetPeriodKeys = Array.from(ordersByPeriod.keys()).sort((a, b) => a.localeCompare(b));
  }

  const savedRecords: RepasseMensalRecord[] = [];
  const createdMovs: CaixaMovimentacao[] = [];
  let totalPaidCents = 0;

  for (const periodKey of targetPeriodKeys) {
    const bucket = ordersByPeriod.get(periodKey);
    if (!bucket || bucket.orders.length === 0) continue;
    const { year, month, orders } = bucket;
    const repasseRef = doc(
      db,
      'lojas',
      String(safeLojaId),
      FINANCEIRO_REPASSES_SUBCOLLECTION,
      periodKey
    );

    const txOutcome = await runTransaction(db, async (tx) => {
      const freshSnap = await tx.get(repasseRef);
      const freshRec = freshSnap.exists()
        ? normalizeRepasseDoc(freshSnap.data(), safeLojaId, periodKey) ?? undefined
        : undefined;

      const state = computePeriodUnifiedState({
        year,
        month,
        orders,
        rec: freshRec,
        activeTaxaPct,
      });

      if (state.pendingPedidosCount <= 0 || state.pendingRepasseCents <= 0) {
        return null;
      }

      const settlementId = `pg-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`;
      const caixaMovId = buildRepasseCaixaMovId(safeLojaId, periodKey, settlementId);

      // Preserva liquidações anteriores (inclusive documento legado como o da Filial em 28/12/2026)
      const prevSettlements = extractRecordSettlements(freshRec);
      const newEntry: RepassePagamentoEntry = {
        id: settlementId,
        valorCents: state.pendingRepasseCents,
        subtotalCents: state.pendingSubtotalCents,
        taxaCents: state.pendingTaxaCents,
        freteCents: state.pendingFreteCents,
        vendidoCents: state.pendingVendidoCents,
        meuTotalCents: state.pendingMeuTotalCents,
        pedidosCount: state.pendingPedidosCount,
        taxaPct: state.pendingTaxaPct,
        dataPix: todayIso,
        paidAt: nowIso,
        formaPagamento,
        updatedBy: admNome,
        caixaMovId,
        pedidoIds: state.pendingPedidoIds.slice(0, 500),
      };

      const mergedSettlements = [newEntry, ...prevSettlements].slice(0, 100);
      const prevPaidIds = Array.isArray(freshRec?.paidPedidoIds) ? freshRec.paidPedidoIds : [];
      const mergedPaidIds = Array.from(
        new Set([...prevPaidIds, ...state.pendingPedidoIds].map((n) => Number(n)).filter((n) => Number.isInteger(n) && n > 0))
      ).slice(0, 500);

      let sumSubtotal = 0;
      let sumVendido = 0;
      let sumTaxa = 0;
      let sumFrete = 0;
      let sumRepasse = 0;
      let sumMeuTotal = 0;
      let sumPedidos = 0;
      for (const s of mergedSettlements) {
        sumSubtotal += s.subtotalCents;
        sumVendido += s.vendidoCents;
        sumTaxa += s.taxaCents;
        sumFrete += s.freteCents;
        sumRepasse += s.valorCents;
        sumMeuTotal += s.meuTotalCents;
        sumPedidos += s.pedidosCount;
      }

      const payload: RepasseMensalRecord = {
        lojaId: safeLojaId,
        year,
        month,
        periodKey,
        status: 'PAGO',
        dataPix: todayIso,
        updatedAt: nowIso,
        updatedBy: admNome,
        taxaPct: state.pendingTaxaPct,
        pedidosCount: sumPedidos,
        subtotalCents: sumSubtotal,
        vendidoCents: sumVendido,
        taxaCents: sumTaxa,
        freteCents: sumFrete,
        repasseCents: sumRepasse,
        meuTotalCents: sumMeuTotal,
        pagamentos: mergedSettlements,
        paidPedidoIds: mergedPaidIds,
        paidUpToAt: nowIso,
        caixaMovId,
        formaPagamento,
      };

      tx.set(repasseRef, payload);
      return { payload, newEntry };
    });

    if (!txOutcome) continue;

    savedRecords.push(txOutcome.payload);
    totalPaidCents += txOutcome.newEntry.valorCents;

    const valorStr = fromCents(txOutcome.newEntry.valorCents).toFixed(2);
    const valorBr = valorStr.replace('.', ',');
    const periodLabel = formatFinanceiroMonthLabel(year, month);
    const finalMotivo =
      params.motivo && params.motivo.trim()
        ? `${params.motivo.trim()} (${periodLabel})`
        : `Saída - Repasse Lojista (${periodLabel}) - R$ ${valorBr}`;

    createdMovs.push({
      id: txOutcome.newEntry.caixaMovId || buildRepasseCaixaMovId(safeLojaId, periodKey, txOutcome.newEntry.id),
      tipo: 'PAGAMENTO_LOJA',
      direcao: 'SAIDA',
      valor: valorStr,
      dataHora: nowIso,
      quemFez: admNome,
      paraQuem: lojaNome,
      motivo: finalMotivo,
      formaPagamento,
      status: 'PAGO',
      alvoId: safeLojaId,
      alvoTipo: 'LOJA',
      lojaId: safeLojaId,
      cidade,
      pedidosRef: orders
        .filter((o) => txOutcome.newEntry.pedidoIds?.includes(Number(o.id)))
        .slice(0, 10)
        .map((o) => ({
          pedidoId: Number(o.id),
          clienteNome: String(o.clienteNome || 'Cliente').trim() || 'Cliente',
          valorTotal: fromCents(getPedidoEffectiveTotalCents(o)).toFixed(2),
          formaPagamento: String(o.formaPagamento || formaPagamento),
          entrouNoCaixa: true,
        })),
    });
  }

  if (savedRecords.length === 0 || totalPaidCents <= 0) {
    throw new Error('Este repasse já foi pago e não há novo valor pendente.');
  }

  // Persiste a(s) saída(s) PAGAMENTO_LOJA no Extrato/Resumo do Caixa sem duplicar
  const freshCfgs = await getConfiguracoesFirestore();
  const existingMovs = parseCaixaMovimentacoes(freshCfgs);
  const existingIds = new Set(existingMovs.map((m) => m.id));
  const uniqueNewMovs = createdMovs.filter((m) => !existingIds.has(m.id));
  if (uniqueNewMovs.length > 0) {
    const nextList = [...uniqueNewMovs, ...existingMovs].slice(0, 1500);
    await upsertConfiguracoesFirestore([
      { chave: CAIXA_MOVIMENTACOES_CONFIG_KEY, valor: JSON.stringify(nextList) },
    ]);
  }

  // Recalcula o resumo unificado da loja após o pagamento para sincronizar lojas/{id}
  const updatedRepassesMap: RepasseMensalMap = { ...existingRepasses };
  for (const rec of savedRecords) {
    updatedRepassesMap[buildRepasseRecordKey(rec.year, rec.month, rec.lojaId)] = rec;
  }
  const afterSummary = computeStoreUnifiedRepasseSummary({
    lojaId: safeLojaId,
    pedidos: allStorePedidos,
    repassesMap: updatedRepassesMap,
    taxaPct: activeTaxaPct,
  });

  if (foundLoja) {
    const lojaRef = doc(db, 'lojas', foundLoja.docId);
    await setDoc(
      lojaRef,
      {
        saldoReceber: fromCents(afterSummary.pendingCents).toFixed(2),
        totalPago: fromCents(afterSummary.paidTotalCents).toFixed(2),
      },
      { merge: true }
    );
  }

  const totalPaidStr = fromCents(totalPaidCents).toFixed(2);
  await appendRegistro(
    'CAIXA_PAGAMENTO_LOJA',
    `${admNome} pagou repasse de R$ ${totalPaidStr} para ${lojaNome} (#${safeLojaId}) via ${formaPagamento} (sincronizado entre Fechamento Mensal, Caixa e Loja).`,
    totalPaidStr
  );

  return {
    savedRecords,
    movimentacoes: createdMovs,
    totalPaidCents,
    remainingPendingCents: afterSummary.pendingCents,
    paidTotalAfterCents: afterSummary.paidTotalCents,
    dataPix: todayIso,
  };
}

let preservedRepairPromise: Promise<boolean> | null = null;

/**
 * Restaura de forma idempotente (somente ADM, sem zerar saldo nem apagar histórico)
 * qualquer repasse histórico protegido que tenha sido gravado sem snapshot ou com
 * valor recalculado errado (ex.: Filial #46126422477 2026-12 em R$ 158,10 -> R$ 161,50).
 */
export function repairPreservedStoreRepassesIfNeeded(): Promise<boolean> {
  if (preservedRepairPromise) return preservedRepairPromise;
  preservedRepairPromise = (async () => {
    let anyChanged = false;
    try {
      for (const spec of Object.values(PRESERVED_PAID_REPASSES)) {
        const ref = doc(
          db,
          'lojas',
          String(spec.lojaId),
          FINANCEIRO_REPASSES_SUBCOLLECTION,
          spec.periodKey
        );
        const snap = await getDoc(ref);
        if (!snap.exists()) continue;
        const raw = snap.data() as Record<string, unknown>;
        if (!needsPreservedRepasseRepair(raw)) continue;
        const normalized = normalizeRepasseDoc(raw, spec.lojaId, spec.periodKey);
        if (!normalized) continue;
        const repaired = applyPreservedRepasseGuard(normalized);
        await setDoc(ref, {
          ...repaired,
          updatedAt: new Date().toISOString(),
        });
        anyChanged = true;
      }

      // Se existir saída PAGAMENTO_LOJA em caixa_movimentacoes gravada como R$ 158,10/159,80
      // para a Filial em 28/12/2026, corrige apenas o valor/motivo preservando o ID e o histórico.
      const cfgs = await getConfiguracoesFirestore();
      const movs = parseCaixaMovimentacoes(cfgs);
      let movChanged = false;
      const repairedMovs = movs.map((m) => {
        const res = normalizePreservedCaixaMov(m);
        if (res.changed) movChanged = true;
        return res.mov;
      });
      if (movChanged) {
        await upsertConfiguracoesFirestore([
          { chave: CAIXA_MOVIMENTACOES_CONFIG_KEY, valor: JSON.stringify(repairedMovs) },
        ]);
        anyChanged = true;
      }
      return anyChanged;
    } catch {
      return false;
    } finally {
      // Permite nova verificação se houver atualização manual posterior
      window.setTimeout(() => {
        preservedRepairPromise = null;
      }, 30000);
    }
  })();
  return preservedRepairPromise;
}
