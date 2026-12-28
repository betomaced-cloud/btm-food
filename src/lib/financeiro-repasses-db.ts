import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  setDoc,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from './firebase.ts';
import type { Loja, Pedido } from '../types/btm.ts';
import {
  FINANCEIRO_REPASSES_SUBCOLLECTION,
  RepasseMensalMap,
  RepasseMensalRecord,
  RepasseMensalStatus,
  buildFinanceiroPeriodKey,
  buildRepasseRecordKey,
  normalizeRepasseDoc,
} from './financeiro-mensal.ts';

function buildRepasseDocPath(lojaId: number, periodKey: string): string {
  return `lojas/${lojaId}/${FINANCEIRO_REPASSES_SUBCOLLECTION}/${periodKey}`;
}

function isSentinel(docId: string, raw: Record<string, unknown> | undefined): boolean {
  return docId === '_init' || Boolean(raw && raw._initialized === true);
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
      const numericDocId = Number(docSnap.id);
      const id =
        typeof raw.id === 'number' && Number.isFinite(raw.id)
          ? raw.id
          : Number.isInteger(numericDocId) && numericDocId > 0
            ? numericDocId
            : docSnap.id;
      const rawLojaId = Number(raw.lojaId);
      pedidos.push({
        ...raw,
        id,
        lojaId: Number.isFinite(rawLojaId) ? rawLojaId : raw.lojaId,
      } as unknown as Pedido);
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
 * Atualiza (exclusivo ADM) o status de repasse de uma loja em um mês específico
 * na subcoleção isolada /lojas/{lojaId}/financeiroRepasses/{YYYY-MM}.
 */
export async function saveStoreRepasseStatus(params: {
  lojaId: number;
  year: number;
  month: number;
  status: RepasseMensalStatus;
  dataPix: string | null;
  updatedBy?: string;
}): Promise<RepasseMensalRecord> {
  const { lojaId, year, month, status, dataPix, updatedBy } = params;
  const periodKey = buildFinanceiroPeriodKey(year, month);
  const docPath = buildRepasseDocPath(lojaId, periodKey);
  const cleanPix =
    status === 'PAGO' && typeof dataPix === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dataPix.trim())
      ? dataPix.trim()
      : null;

  const payload: RepasseMensalRecord = {
    lojaId,
    year,
    month,
    periodKey,
    status,
    dataPix: cleanPix,
    updatedAt: new Date().toISOString(),
    ...(updatedBy && updatedBy.trim()
      ? { updatedBy: updatedBy.trim().slice(0, 120) }
      : {}),
  };

  try {
    await setDoc(
      doc(db, 'lojas', String(lojaId), FINANCEIRO_REPASSES_SUBCOLLECTION, periodKey),
      payload
    );
    return payload;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, docPath);
  }
}
