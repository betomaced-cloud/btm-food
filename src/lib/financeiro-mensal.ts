import {
  CaixaFormaPagamento,
  CaixaMovimentacao,
  DEFAULT_TAXA_LOJA_APP_PCT,
  GfoodPlatformRules,
  Loja,
  Pedido,
  calculateStoreFeeCents,
  formatBRL,
  getPedidoEffectiveTotalCents,
  isPedidoConfirmedPaid,
  toCents,
} from '../types/btm.ts';

export const FINANCEIRO_REPASSES_SUBCOLLECTION = 'financeiroRepasses';

export function normalizeFinanceiroTaxaPct(
  raw: unknown,
  fallback = DEFAULT_TAXA_LOJA_APP_PCT
): number {
  const parsed =
    typeof raw === 'string' ? Number(raw.trim().replace(',', '.')) : Number(raw);
  if (!Number.isFinite(parsed) || parsed < 0) return fallback;
  return Math.min(100, Math.round(parsed * 100) / 100);
}

export function formatFinanceiroTaxaPct(taxaPct: number): string {
  return String(normalizeFinanceiroTaxaPct(taxaPct)).replace('.', ',');
}

export const MONTH_LABELS_PT = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
] as const;

export type RepasseMensalStatus = 'PENDENTE' | 'PAGO';

export interface RepassePagamentoEntry {
  id: string;
  valorCents: number;
  subtotalCents: number;
  taxaCents: number;
  freteCents: number;
  vendidoCents: number;
  meuTotalCents: number;
  pedidosCount: number;
  taxaPct: number;
  dataPix: string; // YYYY-MM-DD
  paidAt: string; // ISO timestamp
  formaPagamento?: string;
  updatedBy?: string;
  caixaMovId?: string;
  pedidoIds?: number[];
}

export interface RepasseMensalRecord {
  lojaId: number;
  year: number;
  month: number; // 1..12
  periodKey: string; // YYYY-MM
  status: RepasseMensalStatus;
  dataPix: string | null; // YYYY-MM-DD
  updatedAt: string;
  updatedBy?: string;
  // Snapshot salvo no momento em que o repasse foi marcado como PAGO
  // para impedir recálculo retroativo caso a taxa configurada mude depois.
  taxaPct?: number;
  pedidosCount?: number;
  subtotalCents?: number;
  vendidoCents?: number;
  taxaCents?: number;
  freteCents?: number;
  repasseCents?: number;
  meuTotalCents?: number;
  // Campos opcionais de ciclo unificado (compatíveis com documentos antigos sem estes campos)
  pagamentos?: RepassePagamentoEntry[];
  paidPedidoIds?: number[];
  paidUpToAt?: string;
  caixaMovId?: string;
  formaPagamento?: string;
}

export type RepasseMensalMap = Record<string, RepasseMensalRecord>;

export interface FinanceiroLojaRow {
  lojaId: number;
  lojaNome: string;
  cidade: string;
  taxaPct: number;
  pedidosCount: number;
  subtotalCents: number; // Subtotal dos produtos (base da taxa configurada)
  vendidoCents: number; // Total que entrou (pedidos pagos, inclui frete)
  taxaCents: number; // Taxa (%) SOMENTE sobre subtotalCents
  freteCents: number; // Frete separado (não entra na conta da loja)
  repasseCents: number; // Total do mês (já pago + novo pendente)
  meuTotalCents: number; // Taxa + Frete
  status: RepasseMensalStatus;
  dataPix: string | null;
  snapshotSalvo?: boolean;
  // Detalhamento de ciclos (suporte a pagamento no meio do mês)
  paidRepasseCents?: number;
  paidPedidosCount?: number;
  paidDataPix?: string | null;
  pendingRepasseCents?: number;
  pendingSubtotalCents?: number;
  pendingTaxaCents?: number;
  pendingFreteCents?: number;
  pendingVendidoCents?: number;
  pendingMeuTotalCents?: number;
  pendingPedidosCount?: number;
  pendingPedidoIds?: number[];
  hasPartialPayout?: boolean;
  settlements?: RepassePagamentoEntry[];
}

export interface FinanceiroMensalTotals {
  pedidosCount: number;
  subtotalCents: number;
  vendidoCents: number;
  taxaCents: number;
  freteCents: number;
  repasseCents: number;
  meuTotalCents: number;
  pagoCount: number;
  pendenteCount: number;
  paidRepasseCents?: number;
  pendingRepasseCents?: number;
}

export interface FinanceiroMensalReport {
  year: number;
  month: number; // 1..12
  periodKey: string;
  label: string;
  taxaPct: number;
  rows: FinanceiroLojaRow[];
  totals: FinanceiroMensalTotals;
}

export interface LojaFinanceiroHistoricoRow {
  year: number;
  month: number; // 1..12
  periodKey: string;
  label: string;
  taxaPct: number;
  pedidosCount: number;
  subtotalCents: number;
  vendidoCents: number;
  taxaCents: number;
  freteCents: number;
  repasseCents: number;
  status: RepasseMensalStatus;
  dataPix: string | null;
  snapshotSalvo?: boolean;
  paidRepasseCents?: number;
  paidPedidosCount?: number;
  paidDataPix?: string | null;
  pendingRepasseCents?: number;
  pendingSubtotalCents?: number;
  pendingTaxaCents?: number;
  pendingPedidosCount?: number;
  hasPartialPayout?: boolean;
  settlements?: RepassePagamentoEntry[];
}

export interface StoreUnifiedPendingPeriod {
  year: number;
  month: number;
  periodKey: string;
  label: string;
  taxaPct: number;
  pendingCents: number;
  subtotalCents: number;
  taxaCents: number;
  freteCents: number;
  vendidoCents: number;
  meuTotalCents: number;
  pedidosCount: number;
  pedidoIds: number[];
}

export interface StoreUnifiedLastPaid {
  id: string;
  valorCents: number;
  dataPix: string | null;
  paidAt: string;
  periodKey: string;
  pedidosCount: number;
  formaPagamento?: string;
  caixaMovId?: string;
}

export interface StoreUnifiedRepasseSummary {
  lojaId: number;
  pendingCents: number;
  pendingSubtotalCents: number;
  pendingTaxaCents: number;
  pendingFreteCents: number;
  pendingVendidoCents: number;
  pendingMeuTotalCents: number;
  pendingPedidosCount: number;
  pendingPedidoIds: number[];
  pendingPeriods: StoreUnifiedPendingPeriod[];
  paidTotalCents: number;
  paidPedidosCount: number;
  lastPaid: StoreUnifiedLastPaid | null;
  settlements: Array<RepassePagamentoEntry & { periodKey: string }>;
  status: RepasseMensalStatus;
}

export function buildFinanceiroPeriodKey(year: number, month: number): string {
  return `${year}-${String(month).padStart(2, '0')}`;
}

export function buildRepasseRecordKey(
  year: number,
  month: number,
  lojaId: number
): string {
  return `${buildFinanceiroPeriodKey(year, month)}__${Number(lojaId)}`;
}

export function buildRepasseCaixaMovId(
  lojaId: number,
  periodKey: string,
  settlementId: string
): string {
  const safeSettlement = String(settlementId || 'legacy')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .slice(0, 64);
  return `cx-repasse-loja-${Number(lojaId)}-${periodKey}-${safeSettlement}`;
}

function getLocalEndOfDayMs(isoDate: string): number {
  const m = String(isoDate || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return 0;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 23, 59, 59, 999).getTime();
}

function getDateIsoDay(raw: unknown): string {
  const d = parseFinanceiroDate(raw);
  if (!d) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatFinanceiroMonthLabel(year: number, month: number): string {
  const name = MONTH_LABELS_PT[Math.max(0, Math.min(11, month - 1))] ?? '';
  return `${name}/${year}`;
}

export function formatIsoDateBR(isoDate: string | null | undefined): string {
  const raw = String(isoDate ?? '').trim();
  if (!raw) return '—';
  const match = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) return `${match[3]}/${match[2]}/${match[1]}`;
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('pt-BR');
}

export function getTodayIsoDateLocal(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseFinanceiroDate(raw: unknown): Date | null {
  if (!raw) return null;
  if (raw instanceof Date) {
    return Number.isNaN(raw.getTime()) ? null : raw;
  }
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    const d = new Date(raw < 1e12 ? raw * 1000 : raw);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    const d = new Date(trimmed);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if (typeof raw === 'object') {
    const obj = raw as {
      toDate?: () => Date;
      seconds?: number;
      _seconds?: number;
    };
    if (typeof obj.toDate === 'function') {
      try {
        const d = obj.toDate();
        return d instanceof Date && !Number.isNaN(d.getTime()) ? d : null;
      } catch {
        return null;
      }
    }
    const sec =
      typeof obj.seconds === 'number'
        ? obj.seconds
        : typeof obj._seconds === 'number'
          ? obj._seconds
          : NaN;
    if (Number.isFinite(sec)) {
      const d = new Date(sec * 1000);
      return Number.isNaN(d.getTime()) ? null : d;
    }
  }
  return null;
}

export function getFinanceiroOrderDate(pedido: Pedido): Date | null {
  return (
    parseFinanceiroDate(pedido.createdAt) ??
    parseFinanceiroDate(pedido.pagoEm) ??
    parseFinanceiroDate(pedido.updatedAt)
  );
}

export function isFinanceiroPaidOrder(pedido: Pedido): boolean {
  if (
    pedido.status === 'CANCELADO' ||
    pedido.status === 'REEMBOLSADO' ||
    pedido.status === 'DEVOLVIDO' ||
    pedido.status === 'NAO_DEVOLVIDO'
  ) {
    return false;
  }
  return isPedidoConfirmedPaid(pedido);
}

export interface PreservedPaidRepasseSpec {
  lojaId: number;
  periodKey: string;
  dataPix: string; // YYYY-MM-DD
  subtotalCents: number;
  taxaPct: number;
  taxaCents: number;
  repasseCents: number;
  pedidosCount: number;
}

/**
 * Repasses pagos históricos que nunca podem ser recalculados retroativamente
 * caso a taxa global da loja seja alterada depois.
 */
export const PRESERVED_PAID_REPASSES: Record<string, PreservedPaidRepasseSpec> = {
  '2026-12__46126422477': {
    lojaId: 46126422477,
    periodKey: '2026-12',
    dataPix: '2026-12-28',
    subtotalCents: 17000,
    taxaPct: 5,
    taxaCents: 850,
    repasseCents: 16150,
    pedidosCount: 2,
  },
};

function isBadRecalculatedFilialValue(
  valorCents: number | undefined,
  spec: PreservedPaidRepasseSpec
): boolean {
  if (valorCents === undefined || valorCents <= 0) return true;
  // Valores gerados erroneamente quando a taxa mudou para 7% (R$ 158,10) ou 6% (R$ 159,80)
  return valorCents === 15810 || valorCents === 15980 || (valorCents !== spec.repasseCents && valorCents === Math.round(spec.subtotalCents * 0.93));
}

export function getPreservedPaidRepasseSpec(
  lojaId: number,
  periodKey: string
): PreservedPaidRepasseSpec | null {
  const key = `${String(periodKey || '').trim()}__${Number(lojaId)}`;
  return PRESERVED_PAID_REPASSES[key] ?? null;
}

export function needsPreservedRepasseRepair(raw: unknown): boolean {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
  const rec = raw as Record<string, unknown>;
  const lojaId = Number(rec.lojaId);
  const periodKey = String(rec.periodKey || '').trim();
  const spec = getPreservedPaidRepasseSpec(lojaId, periodKey);
  if (!spec) return false;
  if (rec.status !== 'PAGO') return false;
  const rawPix = typeof rec.dataPix === 'string' ? rec.dataPix.trim().slice(0, 10) : '';
  if (rawPix && rawPix !== spec.dataPix && !Array.isArray(rec.pagamentos)) return false;

  const repasseRaw = Number(rec.repasseCents);
  const hasValidRepasse = Number.isFinite(repasseRaw) && repasseRaw > 0;
  if (Array.isArray(rec.pagamentos) && rec.pagamentos.length > 0) {
    return rec.pagamentos.some((item) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return false;
      const obj = item as Record<string, unknown>;
      const pgPix = typeof obj.dataPix === 'string' ? obj.dataPix.trim().slice(0, 10) : '';
      const pgVal = Number(obj.valorCents);
      const pgSub = Number(obj.subtotalCents);
      const matchesDay = !pgPix || pgPix === spec.dataPix;
      const matchesSub = !Number.isFinite(pgSub) || pgSub <= 0 || pgSub === spec.subtotalCents;
      return matchesDay && matchesSub && isBadRecalculatedFilialValue(Number.isFinite(pgVal) ? Math.round(pgVal) : undefined, spec);
    });
  }
  if (!hasValidRepasse) return true;
  if (rawPix && rawPix !== spec.dataPix) return false;
  return isBadRecalculatedFilialValue(Math.round(repasseRaw), spec);
}

export function applyPreservedRepasseGuard(rec: RepasseMensalRecord): RepasseMensalRecord {
  const spec = getPreservedPaidRepasseSpec(rec.lojaId, rec.periodKey);
  if (!spec || rec.status !== 'PAGO') return rec;

  const hasPagamentos = Array.isArray(rec.pagamentos) && rec.pagamentos.length > 0;
  if (hasPagamentos && rec.pagamentos) {
    let changed = false;
    const repairedPagamentos = rec.pagamentos.map((entry) => {
      const matchesDay = !entry.dataPix || entry.dataPix === spec.dataPix;
      const matchesSub = !entry.subtotalCents || entry.subtotalCents === spec.subtotalCents;
      if (matchesDay && matchesSub && isBadRecalculatedFilialValue(entry.valorCents, spec)) {
        changed = true;
        const frete = entry.freteCents ?? 0;
        return {
          ...entry,
          valorCents: spec.repasseCents,
          subtotalCents: spec.subtotalCents,
          taxaCents: spec.taxaCents,
          taxaPct: spec.taxaPct,
          pedidosCount: entry.pedidosCount > 0 ? entry.pedidosCount : spec.pedidosCount,
          vendidoCents: entry.vendidoCents > 0 ? entry.vendidoCents : spec.subtotalCents + frete,
          meuTotalCents: spec.taxaCents + frete,
          dataPix: spec.dataPix,
        };
      }
      return entry;
    });
    if (!changed) return rec;
    let sumSubtotal = 0;
    let sumVendido = 0;
    let sumTaxa = 0;
    let sumFrete = 0;
    let sumRepasse = 0;
    let sumMeuTotal = 0;
    let sumPedidos = 0;
    for (const s of repairedPagamentos) {
      sumSubtotal += s.subtotalCents;
      sumVendido += s.vendidoCents;
      sumTaxa += s.taxaCents;
      sumFrete += s.freteCents;
      sumRepasse += s.valorCents;
      sumMeuTotal += s.meuTotalCents;
      sumPedidos += s.pedidosCount;
    }
    return {
      ...rec,
      subtotalCents: sumSubtotal,
      vendidoCents: sumVendido,
      taxaCents: sumTaxa,
      freteCents: sumFrete,
      repasseCents: sumRepasse,
      meuTotalCents: sumMeuTotal,
      pedidosCount: sumPedidos,
      taxaPct: repairedPagamentos.length === 1 ? spec.taxaPct : rec.taxaPct,
      pagamentos: repairedPagamentos,
    };
  }

  const matchesDay = !rec.dataPix || rec.dataPix === spec.dataPix;
  if (!matchesDay) return rec;
  if (!isBadRecalculatedFilialValue(rec.repasseCents, spec)) return rec;

  const frete = rec.freteCents ?? 0;
  return {
    ...rec,
    dataPix: spec.dataPix,
    taxaPct: spec.taxaPct,
    pedidosCount: spec.pedidosCount,
    subtotalCents: spec.subtotalCents,
    taxaCents: spec.taxaCents,
    repasseCents: spec.repasseCents,
    vendidoCents: rec.vendidoCents ?? spec.subtotalCents + frete,
    meuTotalCents: spec.taxaCents + frete,
  };
}

export function normalizePreservedCaixaMov(mov: CaixaMovimentacao): {
  mov: CaixaMovimentacao;
  changed: boolean;
} {
  if (mov.tipo !== 'PAGAMENTO_LOJA') return { mov, changed: false };
  const lojaId = Number(mov.alvoId ?? mov.lojaId);
  const movDay = getDateIsoDay(mov.dataHora);
  const spec = Object.values(PRESERVED_PAID_REPASSES).find(
    (s) => s.lojaId === lojaId && movDay === s.dataPix
  );
  if (!spec) return { mov, changed: false };
  const valCents = toCents(mov.valor);
  if (!isBadRecalculatedFilialValue(valCents, spec)) return { mov, changed: false };
  const valorStr = (spec.repasseCents / 100).toFixed(2);
  const valorBr = valorStr.replace('.', ',');
  const periodLabel = formatFinanceiroMonthLabel(
    Number(spec.periodKey.slice(0, 4)),
    Number(spec.periodKey.slice(5, 7))
  );
  return {
    changed: true,
    mov: {
      ...mov,
      valor: valorStr,
      motivo: `Saída - Repasse Lojista (${periodLabel}) - R$ ${valorBr}`,
    },
  };
}

/**
 * Regra aprovada:
 * - Taxa da loja incide SOMENTE sobre o subtotal dos produtos (SEM o frete).
 * - Pedidos já formados preservam a própria `taxaLoja` gravada no momento da criação
 *   (trocar a taxa configurada nunca recalcula repasse já pago nem pendente já formado).
 * - A taxa configurada (`taxaLojaAppPct`) vale apenas como fallback para pedidos sem `taxaLoja`.
 * - Repasse da loja = Subtotal dos produtos - Taxa do pedido.
 * - O frete fica separado, não entra na conta da loja.
 * - Total que é do ADM (BTM) = Taxa + Frete.
 */
export function computeFinanceiroOrderSplit(
  pedido: Pedido,
  taxaPct: number = DEFAULT_TAXA_LOJA_APP_PCT
): {
  subtotalCents: number;
  vendidoCents: number;
  taxaCents: number;
  freteCents: number;
  repasseCents: number;
  meuTotalCents: number;
  taxaPct: number;
  usesFrozenTaxa: boolean;
} {
  const safeTaxaPct = normalizeFinanceiroTaxaPct(taxaPct);
  const freteCents = Math.max(0, toCents(pedido.taxaEntrega));
  const rawSubtotalCents = Math.max(0, toCents(pedido.subtotal));
  const effectiveTotalCents = Math.max(0, getPedidoEffectiveTotalCents(pedido));
  const subtotalCents =
    rawSubtotalCents > 0
      ? rawSubtotalCents
      : Math.max(0, effectiveTotalCents - freteCents);
  const vendidoCents =
    effectiveTotalCents > 0 ? effectiveTotalCents : subtotalCents + freteCents;

  // Respeita a taxa congelada no próprio pedido (criada junto com o pedido em firestore-api.ts)
  const rawTaxaLoja = (pedido as { taxaLoja?: unknown }).taxaLoja;
  const parsedRawTaxa =
    typeof rawTaxaLoja === 'number'
      ? rawTaxaLoja
      : typeof rawTaxaLoja === 'string' && rawTaxaLoja.trim() !== ''
        ? Number(rawTaxaLoja.trim().replace(',', '.'))
        : NaN;
  const usesFrozenTaxa = Number.isFinite(parsedRawTaxa) && parsedRawTaxa >= 0;

  const taxaCents = usesFrozenTaxa
    ? Math.min(subtotalCents, Math.max(0, toCents(parsedRawTaxa)))
    : calculateStoreFeeCents({
        subtotalCents,
        platformRules: { taxaLojaAppPct: safeTaxaPct } as GfoodPlatformRules,
      });
  const repasseCents = Math.max(0, subtotalCents - taxaCents);
  const meuTotalCents = taxaCents + freteCents;
  const effectiveTaxaPct =
    subtotalCents > 0
      ? Math.round((taxaCents / subtotalCents) * 10000) / 100
      : safeTaxaPct;
  return {
    subtotalCents,
    vendidoCents,
    taxaCents,
    freteCents,
    repasseCents,
    meuTotalCents,
    taxaPct: effectiveTaxaPct,
    usesFrozenTaxa,
  };
}

function hasRepasseSnapshot(rec: RepasseMensalRecord | undefined): boolean {
  return Boolean(
    rec &&
      rec.status === 'PAGO' &&
      typeof rec.repasseCents === 'number' &&
      Number.isFinite(rec.repasseCents) &&
      rec.repasseCents > 0
  );
}

export function normalizeRepasseDoc(
  raw: unknown,
  fallbackLojaId?: number,
  fallbackPeriodKey?: string
): RepasseMensalRecord | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const rec = raw as Record<string, unknown>;
  const recLojaIdNum = Number(rec.lojaId);
  const fallbackLojaIdNum = Number(fallbackLojaId);
  const lojaId =
    Number.isInteger(recLojaIdNum) && recLojaIdNum > 0
      ? recLojaIdNum
      : Number.isInteger(fallbackLojaIdNum) && fallbackLojaIdNum > 0
        ? fallbackLojaIdNum
        : NaN;
  const periodRaw =
    typeof rec.periodKey === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(rec.periodKey.trim())
      ? rec.periodKey.trim()
      : typeof fallbackPeriodKey === 'string' &&
          /^\d{4}-(0[1-9]|1[0-2])$/.test(fallbackPeriodKey.trim())
        ? fallbackPeriodKey.trim()
        : '';
  let year = Number(rec.year);
  let month = Number(rec.month);
  if ((!Number.isInteger(year) || !Number.isInteger(month)) && periodRaw) {
    const parts = periodRaw.split('-');
    year = Number(parts[0]);
    month = Number(parts[1]);
  }
  if (
    !Number.isInteger(lojaId) ||
    lojaId <= 0 ||
    !Number.isInteger(year) ||
    year < 2020 ||
    year > 2100 ||
    !Number.isInteger(month) ||
    month < 1 ||
    month > 12
  ) {
    return null;
  }
  const periodKey = buildFinanceiroPeriodKey(year, month);
  const status: RepasseMensalStatus = rec.status === 'PAGO' ? 'PAGO' : 'PENDENTE';
  const rawPix = typeof rec.dataPix === 'string' ? rec.dataPix.trim().slice(0, 10) : '';
  const dataPix =
    status === 'PAGO' && /^\d{4}-\d{2}-\d{2}$/.test(rawPix) ? rawPix : null;
  const optNum = (val: unknown): number | undefined => {
    if (typeof val === 'number' && Number.isFinite(val)) return val;
    if (typeof val === 'string' && val.trim() !== '') {
      const parsed = Number(val);
      if (Number.isFinite(parsed)) return parsed;
    }
    return undefined;
  };
  const optCents = (val: unknown): number | undefined => {
    const n = optNum(val);
    return n !== undefined ? Math.max(0, Math.round(n)) : undefined;
  };
  const rawTaxaPct = optNum(rec.taxaPct);
  const taxaPct =
    rawTaxaPct !== undefined && rawTaxaPct >= 0 && rawTaxaPct <= 100
      ? Math.round(rawTaxaPct * 100) / 100
      : undefined;
  const pedidosCount = optCents(rec.pedidosCount);
  const subtotalCents = optCents(rec.subtotalCents);
  const vendidoCents = optCents(rec.vendidoCents);
  const taxaCents = optCents(rec.taxaCents);
  const freteCents = optCents(rec.freteCents);
  const repasseCents = optCents(rec.repasseCents);
  const meuTotalCents = optCents(rec.meuTotalCents);

  const pagamentos: RepassePagamentoEntry[] = [];
  if (Array.isArray(rec.pagamentos)) {
    for (const item of rec.pagamentos) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
      const obj = item as Record<string, unknown>;
      const valCents = optCents(obj.valorCents);
      if (valCents === undefined) continue;
      const itemPixRaw = typeof obj.dataPix === 'string' ? obj.dataPix.trim().slice(0, 10) : '';
      const itemPix = /^\d{4}-\d{2}-\d{2}$/.test(itemPixRaw) ? itemPixRaw : dataPix || getTodayIsoDateLocal();
      const itemTaxaPctRaw = optNum(obj.taxaPct);
      const itemSubtotal = optCents(obj.subtotalCents) ?? valCents;
      const itemTaxa = optCents(obj.taxaCents) ?? 0;
      const itemFrete = optCents(obj.freteCents) ?? 0;
      const itemVendido = optCents(obj.vendidoCents) ?? itemSubtotal + itemFrete;
      const itemMeuTotal = optCents(obj.meuTotalCents) ?? itemTaxa + itemFrete;
      const itemPedidoIds = Array.isArray(obj.pedidoIds)
        ? obj.pedidoIds
            .map((x) => Number(x))
            .filter((n) => Number.isInteger(n) && n > 0)
            .slice(0, 500)
        : undefined;
      pagamentos.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim().slice(0, 80)
            : `pg-${periodKey}-${pagamentos.length + 1}`,
        valorCents: valCents,
        subtotalCents: itemSubtotal,
        taxaCents: itemTaxa,
        freteCents: itemFrete,
        vendidoCents: itemVendido,
        meuTotalCents: itemMeuTotal,
        pedidosCount: optCents(obj.pedidosCount) ?? (itemPedidoIds ? itemPedidoIds.length : 0),
        taxaPct:
          itemTaxaPctRaw !== undefined && itemTaxaPctRaw >= 0 && itemTaxaPctRaw <= 100
            ? Math.round(itemTaxaPctRaw * 100) / 100
            : taxaPct ?? DEFAULT_TAXA_LOJA_APP_PCT,
        dataPix: itemPix,
        paidAt:
          typeof obj.paidAt === 'string' && obj.paidAt.trim()
            ? obj.paidAt.trim().slice(0, 64)
            : `${itemPix}T12:00:00.000Z`,
        ...(typeof obj.formaPagamento === 'string' && obj.formaPagamento.trim()
          ? { formaPagamento: obj.formaPagamento.trim().slice(0, 40) }
          : {}),
        ...(typeof obj.updatedBy === 'string' && obj.updatedBy.trim()
          ? { updatedBy: obj.updatedBy.trim().slice(0, 120) }
          : {}),
        ...(typeof obj.caixaMovId === 'string' && obj.caixaMovId.trim()
          ? { caixaMovId: obj.caixaMovId.trim().slice(0, 160) }
          : {}),
        ...(itemPedidoIds ? { pedidoIds: itemPedidoIds } : {}),
      });
    }
  }

  const paidPedidoIds = Array.isArray(rec.paidPedidoIds)
    ? Array.from(
        new Set(
          rec.paidPedidoIds
            .map((x) => Number(x))
            .filter((n) => Number.isInteger(n) && n > 0)
        )
      ).slice(0, 500)
    : undefined;

  return applyPreservedRepasseGuard({
    lojaId,
    year,
    month,
    periodKey,
    status,
    dataPix,
    updatedAt: typeof rec.updatedAt === 'string' ? rec.updatedAt.slice(0, 64) : '',
    ...(typeof rec.updatedBy === 'string' && rec.updatedBy.trim()
      ? { updatedBy: rec.updatedBy.trim().slice(0, 120) }
      : {}),
    ...(taxaPct !== undefined ? { taxaPct } : {}),
    ...(pedidosCount !== undefined ? { pedidosCount } : {}),
    ...(subtotalCents !== undefined ? { subtotalCents } : {}),
    ...(vendidoCents !== undefined ? { vendidoCents } : {}),
    ...(taxaCents !== undefined ? { taxaCents } : {}),
    ...(freteCents !== undefined ? { freteCents } : {}),
    ...(repasseCents !== undefined ? { repasseCents } : {}),
    ...(meuTotalCents !== undefined ? { meuTotalCents } : {}),
    ...(pagamentos.length > 0 ? { pagamentos } : {}),
    ...(paidPedidoIds && paidPedidoIds.length > 0 ? { paidPedidoIds } : {}),
    ...(typeof rec.paidUpToAt === 'string' && rec.paidUpToAt.trim()
      ? { paidUpToAt: rec.paidUpToAt.trim().slice(0, 64) }
      : {}),
    ...(typeof rec.caixaMovId === 'string' && rec.caixaMovId.trim()
      ? { caixaMovId: rec.caixaMovId.trim().slice(0, 160) }
      : {}),
    ...(typeof rec.formaPagamento === 'string' && rec.formaPagamento.trim()
      ? { formaPagamento: rec.formaPagamento.trim().slice(0, 40) }
      : {}),
  });
}

export function getAvailableFinanceiroYears(
  pedidos: Pedido[],
  fallbackYear = new Date().getFullYear()
): number[] {
  const years = new Set<number>([fallbackYear]);
  for (const p of pedidos) {
    const d = getFinanceiroOrderDate(p);
    if (d) {
      const y = d.getFullYear();
      if (y >= 2020 && y <= 2100) years.add(y);
    }
  }
  return Array.from(years).sort((a, b) => b - a);
}

export function extractRecordSettlements(
  rec: RepasseMensalRecord | undefined,
  fallbackSums?: {
    pedidosCount: number;
    subtotalCents: number;
    vendidoCents: number;
    taxaCents: number;
    freteCents: number;
    repasseCents: number;
    meuTotalCents: number;
    taxaPct: number;
  }
): RepassePagamentoEntry[] {
  if (!rec) return [];
  const safeRec = applyPreservedRepasseGuard(rec);
  if (Array.isArray(safeRec.pagamentos) && safeRec.pagamentos.length > 0) {
    return [...safeRec.pagamentos].sort((a, b) => {
      const am = Date.parse(a.paidAt || '') || getLocalEndOfDayMs(a.dataPix);
      const bm = Date.parse(b.paidAt || '') || getLocalEndOfDayMs(b.dataPix);
      return bm - am;
    });
  }
  if (safeRec.status !== 'PAGO') return [];
  const hasSavedRepasse =
    typeof safeRec.repasseCents === 'number' &&
    Number.isFinite(safeRec.repasseCents) &&
    safeRec.repasseCents > 0;
  const repasseCents = hasSavedRepasse
    ? safeRec.repasseCents!
    : fallbackSums?.repasseCents ?? 0;
  const subtotalCents =
    typeof safeRec.subtotalCents === 'number' &&
    Number.isFinite(safeRec.subtotalCents) &&
    safeRec.subtotalCents > 0
      ? safeRec.subtotalCents
      : fallbackSums?.subtotalCents && fallbackSums.subtotalCents >= repasseCents
        ? fallbackSums.subtotalCents
        : repasseCents;
  const taxaCents =
    typeof safeRec.taxaCents === 'number' && Number.isFinite(safeRec.taxaCents)
      ? safeRec.taxaCents
      : hasSavedRepasse
        ? Math.max(0, subtotalCents - repasseCents)
        : fallbackSums?.taxaCents ?? Math.max(0, subtotalCents - repasseCents);
  const freteCents = safeRec.freteCents ?? fallbackSums?.freteCents ?? 0;
  const vendidoCents = safeRec.vendidoCents ?? subtotalCents + freteCents;
  const meuTotalCents = safeRec.meuTotalCents ?? taxaCents + freteCents;
  const taxaPct =
    safeRec.taxaPct !== undefined
      ? normalizeFinanceiroTaxaPct(
          safeRec.taxaPct,
          fallbackSums?.taxaPct ?? DEFAULT_TAXA_LOJA_APP_PCT
        )
      : subtotalCents > 0
        ? Math.round((taxaCents / subtotalCents) * 10000) / 100
        : fallbackSums?.taxaPct ?? DEFAULT_TAXA_LOJA_APP_PCT;
  const dataPix = safeRec.dataPix || getDateIsoDay(safeRec.updatedAt) || getTodayIsoDateLocal();
  const paidAt = safeRec.paidUpToAt || safeRec.updatedAt || `${dataPix}T12:00:00.000Z`;
  const id = `legacy-${safeRec.lojaId}-${safeRec.periodKey}`;
  return [
    {
      id,
      valorCents: repasseCents,
      subtotalCents,
      taxaCents,
      freteCents,
      vendidoCents,
      meuTotalCents,
      pedidosCount: safeRec.pedidosCount ?? fallbackSums?.pedidosCount ?? 0,
      taxaPct,
      dataPix,
      paidAt,
      formaPagamento: safeRec.formaPagamento || 'Pix',
      ...(safeRec.updatedBy ? { updatedBy: safeRec.updatedBy } : {}),
      caixaMovId: safeRec.caixaMovId || buildRepasseCaixaMovId(safeRec.lojaId, safeRec.periodKey, id),
    },
  ];
}

function getLegacyCutoffMs(rec: RepasseMensalRecord): number {
  const paidUpToDate = parseFinanceiroDate(rec.paidUpToAt);
  if (paidUpToDate) return paidUpToDate.getTime();
  const updatedDate = parseFinanceiroDate(rec.updatedAt);
  if (updatedDate) return updatedDate.getTime();
  if (rec.dataPix) return getLocalEndOfDayMs(rec.dataPix);
  return 0;
}

export interface PeriodUnifiedState {
  year: number;
  month: number;
  periodKey: string;
  taxaPct: number;
  status: RepasseMensalStatus;
  dataPix: string | null;
  snapshotSalvo: boolean;
  // Totals combining frozen paid settlements + new pending orders
  pedidosCount: number;
  subtotalCents: number;
  vendidoCents: number;
  taxaCents: number;
  freteCents: number;
  repasseCents: number;
  meuTotalCents: number;
  // Breakdown between already-paid cycles and new pending orders
  paidRepasseCents: number;
  paidSubtotalCents: number;
  paidTaxaCents: number;
  paidFreteCents: number;
  paidVendidoCents: number;
  paidMeuTotalCents: number;
  paidPedidosCount: number;
  paidDataPix: string | null;
  pendingRepasseCents: number;
  pendingSubtotalCents: number;
  pendingTaxaCents: number;
  pendingFreteCents: number;
  pendingVendidoCents: number;
  pendingMeuTotalCents: number;
  pendingPedidosCount: number;
  pendingPedidoIds: number[];
  pendingTaxaPct: number;
  hasPartialPayout: boolean;
  settlements: RepassePagamentoEntry[];
}

export function computePeriodUnifiedState(params: {
  year: number;
  month: number;
  orders: Pedido[];
  rec: RepasseMensalRecord | undefined;
  activeTaxaPct: number;
}): PeriodUnifiedState {
  const { year, month, orders, activeTaxaPct } = params;
  const rec = params.rec ? applyPreservedRepasseGuard(params.rec) : undefined;
  const periodKey = buildFinanceiroPeriodKey(year, month);

  // Soma cada pedido preservando sua própria taxa congelada (nunca multiplica tudo pela taxa atual)
  let allSubtotalCents = 0;
  let allVendidoCents = 0;
  let allFreteCents = 0;
  let allTaxaCents = 0;
  let allRepasseCents = 0;
  let allMeuTotalCents = 0;
  for (const p of orders) {
    const s = computeFinanceiroOrderSplit(p, activeTaxaPct);
    allSubtotalCents += s.subtotalCents;
    allVendidoCents += s.vendidoCents;
    allFreteCents += s.freteCents;
    allTaxaCents += s.taxaCents;
    allRepasseCents += s.repasseCents;
    allMeuTotalCents += s.meuTotalCents;
  }
  const allTaxaPct =
    allSubtotalCents > 0
      ? Math.round((allTaxaCents / allSubtotalCents) * 10000) / 100
      : activeTaxaPct;

  const hasExplicitPaidIds = Boolean(
    rec && Array.isArray(rec.paidPedidoIds) && rec.paidPedidoIds.length > 0
  );
  const explicitPaidSet = new Set<number>(
    hasExplicitPaidIds && rec?.paidPedidoIds
      ? rec.paidPedidoIds.map((id) => Number(id)).filter((n) => Number.isInteger(n) && n > 0)
      : []
  );
  const hasPagamentos = Boolean(
    rec && Array.isArray(rec.pagamentos) && rec.pagamentos.length > 0
  );
  if (hasPagamentos && rec?.pagamentos) {
    for (const pg of rec.pagamentos) {
      if (Array.isArray(pg.pedidoIds)) {
        for (const id of pg.pedidoIds) {
          const n = Number(id);
          if (Number.isInteger(n) && n > 0) explicitPaidSet.add(n);
        }
      }
    }
  }

  const isLegacyPaid = Boolean(rec && rec.status === 'PAGO' && !hasExplicitPaidIds && !hasPagamentos);
  const legacyCutoffMs = isLegacyPaid && rec ? getLegacyCutoffMs(rec) : 0;

  const pendingOrders: Pedido[] = [];
  for (const p of orders) {
    const pid = Number(p.id);
    if (explicitPaidSet.size > 0) {
      if (explicitPaidSet.has(pid)) continue;
      pendingOrders.push(p);
    } else if (isLegacyPaid && rec) {
      const orderDate = getFinanceiroOrderDate(p);
      const orderMs = orderDate ? orderDate.getTime() : 0;
      const orderDay = orderDate ? getDateIsoDay(orderDate) : '';
      const paidDay = rec.dataPix || '';
      // Any order created strictly before the payout date or at/before the payout timestamp
      // belongs to the already-paid settlement and MUST NEVER return as pending!
      if (
        (paidDay && orderDay && orderDay <= paidDay && getPreservedPaidRepasseSpec(rec.lojaId, periodKey)) ||
        (paidDay && orderDay && orderDay < paidDay) ||
        (legacyCutoffMs > 0 && orderMs > 0 && orderMs <= legacyCutoffMs) ||
        (legacyCutoffMs === 0 && !hasRepasseSnapshot(rec))
      ) {
        continue;
      }
      pendingOrders.push(p);
    } else {
      pendingOrders.push(p);
    }
  }

  const settlements = extractRecordSettlements(rec, {
    pedidosCount: orders.length,
    subtotalCents: allSubtotalCents,
    vendidoCents: allVendidoCents,
    taxaCents: allTaxaCents,
    freteCents: allFreteCents,
    repasseCents: allRepasseCents,
    meuTotalCents: allMeuTotalCents,
    taxaPct: allTaxaPct,
  });

  let paidRepasseCents = 0;
  let paidSubtotalCents = 0;
  let paidTaxaCents = 0;
  let paidFreteCents = 0;
  let paidVendidoCents = 0;
  let paidMeuTotalCents = 0;
  let paidPedidosCount = 0;
  for (const s of settlements) {
    paidRepasseCents += s.valorCents;
    paidSubtotalCents += s.subtotalCents;
    paidTaxaCents += s.taxaCents;
    paidFreteCents += s.freteCents;
    paidVendidoCents += s.vendidoCents;
    paidMeuTotalCents += s.meuTotalCents;
    paidPedidosCount += s.pedidosCount;
  }
  const latestSettlement = settlements[0] ?? null;

  // Pedidos pendentes já formados mantêm sua própria taxaLoja gravada no pedido;
  // alterar taxaLojaAppPct só afeta pedidos novos criados depois da alteração.
  let pendingSubtotalCents = 0;
  let pendingVendidoCents = 0;
  let pendingFreteCents = 0;
  let pendingTaxaCents = 0;
  let pendingRepasseCents = 0;
  let pendingMeuTotalCents = 0;
  const pendingPedidoIds: number[] = [];
  for (const p of pendingOrders) {
    const split = computeFinanceiroOrderSplit(p, activeTaxaPct);
    pendingSubtotalCents += split.subtotalCents;
    pendingVendidoCents += split.vendidoCents;
    pendingFreteCents += split.freteCents;
    pendingTaxaCents += split.taxaCents;
    pendingRepasseCents += split.repasseCents;
    pendingMeuTotalCents += split.meuTotalCents;
    const pid = Number(p.id);
    if (Number.isInteger(pid) && pid > 0) pendingPedidoIds.push(pid);
  }
  const pendingTaxaPct =
    pendingSubtotalCents > 0
      ? Math.round((pendingTaxaCents / pendingSubtotalCents) * 10000) / 100
      : activeTaxaPct;

  const hasPaid = settlements.length > 0;
  const hasPending = pendingOrders.length > 0 && (pendingSubtotalCents > 0 || pendingRepasseCents > 0);
  const hasPartialPayout = hasPaid && hasPending;
  const status: RepasseMensalStatus = hasPaid && !hasPending ? 'PAGO' : 'PENDENTE';

  const totalSubtotalCents = paidSubtotalCents + pendingSubtotalCents;
  const totalTaxaCents = paidTaxaCents + pendingTaxaCents;

  // Display taxaPct: preserva sempre a taxa efetiva dos repasses pagos / pedidos já formados
  const effectiveTaxaPct =
    status === 'PAGO' && latestSettlement
      ? normalizeFinanceiroTaxaPct(latestSettlement.taxaPct, activeTaxaPct)
      : pendingSubtotalCents > 0 && paidSubtotalCents === 0
        ? pendingTaxaPct
        : totalSubtotalCents > 0
          ? Math.round((totalTaxaCents / totalSubtotalCents) * 10000) / 100
          : activeTaxaPct;

  return {
    year,
    month,
    periodKey,
    taxaPct: effectiveTaxaPct,
    status,
    dataPix: latestSettlement?.dataPix ?? (status === 'PAGO' ? rec?.dataPix ?? null : null),
    snapshotSalvo: hasPaid && !hasPending,
    pedidosCount: paidPedidosCount + pendingOrders.length,
    subtotalCents: totalSubtotalCents,
    vendidoCents: paidVendidoCents + pendingVendidoCents,
    taxaCents: totalTaxaCents,
    freteCents: paidFreteCents + pendingFreteCents,
    repasseCents: paidRepasseCents + pendingRepasseCents,
    meuTotalCents: paidMeuTotalCents + pendingMeuTotalCents,
    paidRepasseCents,
    paidSubtotalCents,
    paidTaxaCents,
    paidFreteCents,
    paidVendidoCents,
    paidMeuTotalCents,
    paidPedidosCount,
    paidDataPix: latestSettlement?.dataPix ?? null,
    pendingRepasseCents,
    pendingSubtotalCents,
    pendingTaxaCents,
    pendingFreteCents,
    pendingVendidoCents,
    pendingMeuTotalCents,
    pendingPedidosCount: pendingOrders.length,
    pendingPedidoIds,
    pendingTaxaPct,
    hasPartialPayout,
    settlements,
  };
}

export function buildFinanceiroMensalReport(params: {
  lojas: Loja[];
  pedidos: Pedido[];
  repassesMap: RepasseMensalMap;
  year: number;
  month: number;
  taxaPct?: number;
}): FinanceiroMensalReport {
  const { lojas, pedidos, repassesMap, year, month } = params;
  const activeTaxaPct = normalizeFinanceiroTaxaPct(params.taxaPct);
  const periodKey = buildFinanceiroPeriodKey(year, month);
  const lojaMap = new Map<number, Loja>();
  for (const l of lojas) {
    lojaMap.set(Number(l.id), l);
  }

  const ordersByLoja = new Map<number, Pedido[]>();
  for (const p of pedidos) {
    if (!isFinanceiroPaidOrder(p)) continue;
    const d = getFinanceiroOrderDate(p);
    if (!d) continue;
    if (d.getFullYear() !== year || d.getMonth() + 1 !== month) continue;
    const orderLojaId = Number(p.lojaId);
    if (!Number.isInteger(orderLojaId) || orderLojaId <= 0) continue;
    const list = ordersByLoja.get(orderLojaId) ?? [];
    list.push(p);
    ordersByLoja.set(orderLojaId, list);
  }

  // Also include any store that already has a PAGO record for this month (e.g., Filial #46126422477)
  const storeIds = new Set<number>(ordersByLoja.keys());
  for (const rec of Object.values(repassesMap)) {
    if (
      rec &&
      rec.year === year &&
      rec.month === month &&
      (rec.status === 'PAGO' || (Array.isArray(rec.pagamentos) && rec.pagamentos.length > 0))
    ) {
      storeIds.add(Number(rec.lojaId));
    }
  }

  const rows: FinanceiroLojaRow[] = [];
  for (const lojaId of storeIds) {
    const loja = lojaMap.get(lojaId);
    const rec = repassesMap[buildRepasseRecordKey(year, month, lojaId)];
    const state = computePeriodUnifiedState({
      year,
      month,
      orders: ordersByLoja.get(lojaId) ?? [],
      rec,
      activeTaxaPct,
    });
    if (state.pedidosCount === 0 && state.repasseCents === 0 && state.paidRepasseCents === 0) {
      continue;
    }
    rows.push({
      lojaId,
      lojaNome: loja?.nome || `Loja #${lojaId}`,
      cidade: loja?.cidade || '',
      taxaPct: state.taxaPct,
      pedidosCount: state.pedidosCount,
      subtotalCents: state.subtotalCents,
      vendidoCents: state.vendidoCents,
      taxaCents: state.taxaCents,
      freteCents: state.freteCents,
      repasseCents: state.repasseCents,
      meuTotalCents: state.meuTotalCents,
      status: state.status,
      dataPix: state.dataPix,
      snapshotSalvo: state.snapshotSalvo,
      paidRepasseCents: state.paidRepasseCents,
      paidPedidosCount: state.paidPedidosCount,
      paidDataPix: state.paidDataPix,
      pendingRepasseCents: state.pendingRepasseCents,
      pendingSubtotalCents: state.pendingSubtotalCents,
      pendingTaxaCents: state.pendingTaxaCents,
      pendingFreteCents: state.pendingFreteCents,
      pendingVendidoCents: state.pendingVendidoCents,
      pendingMeuTotalCents: state.pendingMeuTotalCents,
      pendingPedidosCount: state.pendingPedidosCount,
      pendingPedidoIds: state.pendingPedidoIds,
      hasPartialPayout: state.hasPartialPayout,
      settlements: state.settlements,
    });
  }

  rows.sort((a, b) => {
    if (b.subtotalCents !== a.subtotalCents) return b.subtotalCents - a.subtotalCents;
    return a.lojaNome.localeCompare(b.lojaNome, 'pt-BR');
  });

  const totals: FinanceiroMensalTotals = rows.reduce(
    (sum, r) => ({
      pedidosCount: sum.pedidosCount + r.pedidosCount,
      subtotalCents: sum.subtotalCents + r.subtotalCents,
      vendidoCents: sum.vendidoCents + r.vendidoCents,
      taxaCents: sum.taxaCents + r.taxaCents,
      freteCents: sum.freteCents + r.freteCents,
      repasseCents: sum.repasseCents + r.repasseCents,
      meuTotalCents: sum.meuTotalCents + r.meuTotalCents,
      pagoCount: sum.pagoCount + (r.status === 'PAGO' ? 1 : 0),
      pendenteCount: sum.pendenteCount + (r.status === 'PENDENTE' ? 1 : 0),
      paidRepasseCents: (sum.paidRepasseCents ?? 0) + (r.paidRepasseCents ?? 0),
      pendingRepasseCents: (sum.pendingRepasseCents ?? 0) + (r.pendingRepasseCents ?? 0),
    }),
    {
      pedidosCount: 0,
      subtotalCents: 0,
      vendidoCents: 0,
      taxaCents: 0,
      freteCents: 0,
      repasseCents: 0,
      meuTotalCents: 0,
      pagoCount: 0,
      pendenteCount: 0,
      paidRepasseCents: 0,
      pendingRepasseCents: 0,
    }
  );

  return {
    year,
    month,
    periodKey,
    label: formatFinanceiroMonthLabel(year, month),
    taxaPct: activeTaxaPct,
    rows,
    totals,
  };
}

export function buildLojaFinanceiroMensalHistory(params: {
  lojaId: number;
  pedidos: Pedido[];
  repassesMap: RepasseMensalMap;
  currentYear?: number;
  currentMonth?: number;
  taxaPct?: number;
}): LojaFinanceiroHistoricoRow[] {
  const { lojaId, pedidos, repassesMap } = params;
  const activeTaxaPct = normalizeFinanceiroTaxaPct(params.taxaPct);
  const safeLojaId = Number(lojaId);
  const now = new Date();
  const curY = params.currentYear ?? now.getFullYear();
  const curM = params.currentMonth ?? now.getMonth() + 1;

  const byPeriod = new Map<string, { year: number; month: number; orders: Pedido[] }>();

  // Always include current month even if 0 sales yet
  byPeriod.set(buildFinanceiroPeriodKey(curY, curM), {
    year: curY,
    month: curM,
    orders: [],
  });

  for (const p of pedidos) {
    if (Number(p.lojaId) !== safeLojaId) continue;
    if (!isFinanceiroPaidOrder(p)) continue;
    const d = getFinanceiroOrderDate(p);
    if (!d) continue;
    const y = d.getFullYear();
    const m = d.getMonth() + 1;
    const key = buildFinanceiroPeriodKey(y, m);
    const cur = byPeriod.get(key) ?? { year: y, month: m, orders: [] };
    cur.orders.push(p);
    byPeriod.set(key, cur);
  }

  // Also include months present in repassesMap for this store (e.g., paid snapshot)
  for (const rec of Object.values(repassesMap)) {
    if (!rec || Number(rec.lojaId) !== safeLojaId) continue;
    if (rec.status !== 'PAGO' && !(Array.isArray(rec.pagamentos) && rec.pagamentos.length > 0)) {
      continue;
    }
    const key = buildFinanceiroPeriodKey(rec.year, rec.month);
    if (!byPeriod.has(key)) {
      byPeriod.set(key, { year: rec.year, month: rec.month, orders: [] });
    }
  }

  return Array.from(byPeriod.entries())
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([periodKey, item]) => {
      const rec = repassesMap[buildRepasseRecordKey(item.year, item.month, safeLojaId)];
      const state = computePeriodUnifiedState({
        year: item.year,
        month: item.month,
        orders: item.orders,
        rec,
        activeTaxaPct,
      });
      return {
        year: item.year,
        month: item.month,
        periodKey,
        label: formatFinanceiroMonthLabel(item.year, item.month),
        taxaPct: state.taxaPct,
        pedidosCount: state.pedidosCount,
        subtotalCents: state.subtotalCents,
        vendidoCents: state.vendidoCents,
        taxaCents: state.taxaCents,
        freteCents: state.freteCents,
        repasseCents: state.repasseCents,
        status: state.status,
        dataPix: state.dataPix,
        snapshotSalvo: state.snapshotSalvo,
        paidRepasseCents: state.paidRepasseCents,
        paidPedidosCount: state.paidPedidosCount,
        paidDataPix: state.paidDataPix,
        pendingRepasseCents: state.pendingRepasseCents,
        pendingSubtotalCents: state.pendingSubtotalCents,
        pendingTaxaCents: state.pendingTaxaCents,
        pendingPedidosCount: state.pendingPedidosCount,
        hasPartialPayout: state.hasPartialPayout,
        settlements: state.settlements,
      };
    });
}

/**
 * Fonte única da verdade para o repasse do lojista em TODOS os lugares:
 * Fechamento Mensal ADM, Caixa ADM (Pagar Lojista / Resumo), Fechamento Mensal da Loja
 * e card "A RECEBER" da tela inicial da Loja.
 */
export function computeStoreUnifiedRepasseSummary(params: {
  lojaId: number;
  pedidos: Pedido[];
  repassesMap: RepasseMensalMap;
  taxaPct?: number;
}): StoreUnifiedRepasseSummary {
  const safeLojaId = Number(params.lojaId);
  const { repassesMap } = params;
  const activeTaxaPct = normalizeFinanceiroTaxaPct(params.taxaPct);

  const byPeriod = new Map<string, { year: number; month: number; orders: Pedido[] }>();
  for (const p of params.pedidos) {
    if (Number(p.lojaId) !== safeLojaId) continue;
    if (!isFinanceiroPaidOrder(p)) continue;
    const d = getFinanceiroOrderDate(p);
    if (!d) continue;
    const y = d.getFullYear();
    const m = d.getMonth() + 1;
    const key = buildFinanceiroPeriodKey(y, m);
    const cur = byPeriod.get(key) ?? { year: y, month: m, orders: [] };
    cur.orders.push(p);
    byPeriod.set(key, cur);
  }
  for (const rec of Object.values(repassesMap)) {
    if (!rec || Number(rec.lojaId) !== safeLojaId) continue;
    const key = buildFinanceiroPeriodKey(rec.year, rec.month);
    if (!byPeriod.has(key)) {
      byPeriod.set(key, { year: rec.year, month: rec.month, orders: [] });
    }
  }

  let pendingCents = 0;
  let pendingSubtotalCents = 0;
  let pendingTaxaCents = 0;
  let pendingFreteCents = 0;
  let pendingVendidoCents = 0;
  let pendingMeuTotalCents = 0;
  let pendingPedidosCount = 0;
  const pendingPedidoIds: number[] = [];
  const pendingPeriods: StoreUnifiedPendingPeriod[] = [];
  let paidTotalCents = 0;
  let paidPedidosCount = 0;
  const allSettlements: Array<RepassePagamentoEntry & { periodKey: string }> = [];

  for (const [, item] of Array.from(byPeriod.entries()).sort((a, b) => a[0].localeCompare(b[0]))) {
    const rec = repassesMap[buildRepasseRecordKey(item.year, item.month, safeLojaId)];
    const state = computePeriodUnifiedState({
      year: item.year,
      month: item.month,
      orders: item.orders,
      rec,
      activeTaxaPct,
    });
    paidTotalCents += state.paidRepasseCents;
    paidPedidosCount += state.paidPedidosCount;
    for (const s of state.settlements) {
      allSettlements.push({ ...s, periodKey: state.periodKey });
    }
    if (state.pendingPedidosCount > 0 && (state.pendingRepasseCents > 0 || state.pendingSubtotalCents > 0)) {
      pendingCents += state.pendingRepasseCents;
      pendingSubtotalCents += state.pendingSubtotalCents;
      pendingTaxaCents += state.pendingTaxaCents;
      pendingFreteCents += state.pendingFreteCents;
      pendingVendidoCents += state.pendingVendidoCents;
      pendingMeuTotalCents += state.pendingMeuTotalCents;
      pendingPedidosCount += state.pendingPedidosCount;
      pendingPedidoIds.push(...state.pendingPedidoIds);
      pendingPeriods.push({
        year: state.year,
        month: state.month,
        periodKey: state.periodKey,
        label: formatFinanceiroMonthLabel(state.year, state.month),
        taxaPct: state.pendingTaxaPct,
        pendingCents: state.pendingRepasseCents,
        subtotalCents: state.pendingSubtotalCents,
        taxaCents: state.pendingTaxaCents,
        freteCents: state.pendingFreteCents,
        vendidoCents: state.pendingVendidoCents,
        meuTotalCents: state.pendingMeuTotalCents,
        pedidosCount: state.pendingPedidosCount,
        pedidoIds: state.pendingPedidoIds,
      });
    }
  }

  allSettlements.sort((a, b) => {
    const am = Date.parse(a.paidAt || '') || getLocalEndOfDayMs(a.dataPix);
    const bm = Date.parse(b.paidAt || '') || getLocalEndOfDayMs(b.dataPix);
    return bm - am;
  });

  const latest = allSettlements[0] ?? null;
  const lastPaid: StoreUnifiedLastPaid | null = latest
    ? {
        id: latest.id,
        valorCents: latest.valorCents,
        dataPix: latest.dataPix,
        paidAt: latest.paidAt,
        periodKey: latest.periodKey,
        pedidosCount: latest.pedidosCount,
        formaPagamento: latest.formaPagamento,
        caixaMovId: latest.caixaMovId,
      }
    : null;

  return {
    lojaId: safeLojaId,
    pendingCents,
    pendingSubtotalCents,
    pendingTaxaCents,
    pendingFreteCents,
    pendingVendidoCents,
    pendingMeuTotalCents,
    pendingPedidosCount,
    pendingPedidoIds,
    pendingPeriods,
    paidTotalCents,
    paidPedidosCount,
    lastPaid,
    settlements: allSettlements,
    status: pendingCents > 0 ? 'PENDENTE' : lastPaid ? 'PAGO' : 'PENDENTE',
  };
}

/**
 * Gera entradas determinísticas de PAGAMENTO_LOJA para qualquer repasse já marcado
 * como PAGO em financeiroRepasses que ainda não esteja registrado em caixa_movimentacoes
 * (ex.: Filial #46126422477 paga em 28/12/2026 — R$ 161,50), evitando duplicidade e
 * mantendo Extrato e Resumo do Caixa 100% sincronizados.
 */
export function buildSyncedStoreRepasseMovimentacoes(params: {
  lojas: Loja[];
  repassesMap: RepasseMensalMap;
  existingMovs: CaixaMovimentacao[];
}): CaixaMovimentacao[] {
  const { lojas, repassesMap, existingMovs } = params;
  const lojaMap = new Map<number, Loja>();
  for (const l of lojas) {
    lojaMap.set(Number(l.id), l);
  }

  const existingIds = new Set<string>(existingMovs.map((m) => String(m.id || '')));
  const synthetic: CaixaMovimentacao[] = [];

  for (const rec of Object.values(repassesMap)) {
    if (!rec) continue;
    const safeLojaId = Number(rec.lojaId);
    const loja = lojaMap.get(safeLojaId);
    const lojaNome = loja?.nome || `Loja #${safeLojaId}`;
    const periodLabel = formatFinanceiroMonthLabel(rec.year, rec.month);
    const settlements = extractRecordSettlements(rec);

    for (const s of settlements) {
      if (s.valorCents <= 0) continue;
      const deterministicId =
        s.caixaMovId || buildRepasseCaixaMovId(safeLojaId, rec.periodKey, s.id);
      if (existingIds.has(deterministicId)) continue;

      // Deduplica também por (loja + valor + data) contra pagamentos já lançados pelo Caixa
      const alreadyRecorded = existingMovs.some(
        (m) =>
          m.tipo === 'PAGAMENTO_LOJA' &&
          Number(m.alvoId ?? m.lojaId) === safeLojaId &&
          toCents(m.valor) === s.valorCents &&
          getDateIsoDay(m.dataHora) === s.dataPix
      );
      if (alreadyRecorded) continue;

      existingIds.add(deterministicId);
      const valorStr = (s.valorCents / 100).toFixed(2);
      const valorBr = valorStr.replace('.', ',');
      const formaRaw = String(s.formaPagamento || 'Pix').trim();
      const formaPagamento: CaixaFormaPagamento =
        formaRaw === 'Dinheiro' || formaRaw === 'Transferência' ? formaRaw : 'Pix';

      synthetic.push({
        id: deterministicId,
        tipo: 'PAGAMENTO_LOJA',
        direcao: 'SAIDA',
        valor: valorStr,
        dataHora: s.paidAt || `${s.dataPix}T12:00:00.000Z`,
        quemFez: s.updatedBy || 'ADM',
        paraQuem: lojaNome,
        motivo: `Saída - Repasse Lojista (${periodLabel}) - R$ ${valorBr}`,
        formaPagamento,
        status: 'PAGO',
        alvoId: safeLojaId,
        alvoTipo: 'LOJA',
        lojaId: safeLojaId,
        cidade: loja?.cidade || '',
      });
    }
  }

  return synthetic;
}

function csvCell(v: string | number): string {
  const s = String(v ?? '');
  if (s.includes(';') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function fmtCsvMoney(cents: number): string {
  return (cents / 100).toFixed(2).replace('.', ',');
}

export function buildFinanceiroCsvContent(report: FinanceiroMensalReport): string {
  const taxaLabel = formatFinanceiroTaxaPct(report.taxaPct);
  const headers = [
    'Loja',
    'ID Loja',
    'Pedidos Pagos',
    'Subtotal Produtos (R$)',
    `Taxa BTM (%)`,
    `Taxa BTM (R$)`,
    'Frete Separado (R$)',
    'Total que Entrou (R$)',
    'Repasse Loja (R$)',
    'Total BTM Taxa+Frete (R$)',
    'Status do Repasse',
    'Data do Pix',
  ];
  const lines = [
    [`Relatório Financeiro BTMFood - ${report.label} (Taxa padrão: ${taxaLabel}%)`].map(csvCell).join(';'),
    headers.map(csvCell).join(';'),
  ];
  for (const r of report.rows) {
    lines.push(
      [
        r.lojaNome,
        `#${r.lojaId}`,
        r.pedidosCount,
        fmtCsvMoney(r.subtotalCents),
        `${formatFinanceiroTaxaPct(r.taxaPct)}%`,
        fmtCsvMoney(r.taxaCents),
        fmtCsvMoney(r.freteCents),
        fmtCsvMoney(r.vendidoCents),
        fmtCsvMoney(r.repasseCents),
        fmtCsvMoney(r.meuTotalCents),
        r.status === 'PAGO' ? 'Pago' : 'Pendente',
        r.status === 'PAGO' ? formatIsoDateBR(r.dataPix) : '',
      ]
        .map(csvCell)
        .join(';')
    );
  }
  const t = report.totals;
  lines.push(
    [
      'TOTAL',
      t.pedidosCount,
      fmtCsvMoney(t.subtotalCents),
      fmtCsvMoney(t.taxaCents),
      fmtCsvMoney(t.freteCents),
      fmtCsvMoney(t.vendidoCents),
      fmtCsvMoney(t.repasseCents),
      fmtCsvMoney(t.meuTotalCents),
      `${t.pagoCount} paga(s) / ${t.pendenteCount} pendente(s)`,
      '',
    ]
      .map(csvCell)
      .join(';')
  );
  return `\uFEFF${lines.join('\r\n')}`;
}

export function exportFinanceiroExcel(report: FinanceiroMensalReport): void {
  const csv = buildFinanceiroCsvContent(report);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Financeiro_BTMFood_${report.periodKey}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// =========================================================================
// A4 LANDSCAPE PDF EXPORT (Type1 Helvetica WinAnsi — Zero External Deps)
// =========================================================================
const HELVETICA_WIDTHS: Record<string, number> = {
  ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667, "'": 191,
  '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
  '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556,
  '8': 556, '9': 556, ':': 278, ';': 278, '<': 584, '=': 584, '>': 584, '?': 556,
  '@': 1015, 'A': 667, 'B': 667, 'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778,
  'H': 722, 'I': 278, 'J': 500, 'K': 667, 'L': 556, 'M': 833, 'N': 722, 'O': 778,
  'P': 667, 'Q': 778, 'R': 722, 'S': 667, 'T': 611, 'U': 722, 'V': 667, 'W': 944,
  'X': 667, 'Y': 667, 'Z': 611, '[': 278, '\\': 278, ']': 278, '^': 469, '_': 556,
  'a': 556, 'b': 556, 'c': 500, 'd': 556, 'e': 556, 'f': 278, 'g': 556, 'h': 556,
  'i': 222, 'j': 222, 'k': 500, 'l': 222, 'm': 833, 'n': 556, 'o': 556, 'p': 556,
  'q': 556, 'r': 333, 's': 500, 't': 278, 'u': 556, 'v': 500, 'w': 722, 'x': 500,
  'y': 500, 'z': 500, '|': 260, 'ª': 370, 'º': 365,
  'À': 667, 'Á': 667, 'Â': 667, 'Ã': 667, 'Ç': 722, 'É': 667, 'Ê': 667, 'Í': 278,
  'Ó': 778, 'Ô': 778, 'Õ': 778, 'Ú': 722, 'à': 556, 'á': 556, 'â': 556, 'ã': 556,
  'ç': 500, 'é': 556, 'ê': 556, 'í': 222, 'ó': 556, 'ô': 556, 'õ': 556, 'ú': 556,
};

function encodePdfWinAnsi(text: string): string {
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    if (code === 0x5c) out += '\\\\';
    else if (code === 0x28) out += '\\(';
    else if (code === 0x29) out += '\\)';
    else if (code >= 0x20 && code <= 0x7e) out += text[i];
    else if (code >= 0xa0 && code <= 0xff) out += `\\${code.toString(8).padStart(3, '0')}`;
    else if (code === 0x2013 || code === 0x2014 || code === 0x2212) out += '-';
    else if (code === 0x201c || code === 0x201d) out += '"';
    else if (code === 0x2018 || code === 0x2019) out += "'";
    else if (code === 0x2022 || code === 0xb7) out += '-';
    else out += ' ';
  }
  return out;
}

function measurePdfText(text: string, size: number, bold = false): number {
  let units = 0;
  for (let i = 0; i < text.length; i += 1) {
    units += HELVETICA_WIDTHS[text[i]] ?? 556;
  }
  return (units / 1000) * size * (bold ? 1.06 : 1.01);
}

function truncateToWidth(text: string, maxW: number, size: number, bold = false): string {
  if (measurePdfText(text, size, bold) <= maxW) return text;
  let out = text;
  while (out.length > 3 && measurePdfText(`${out}...`, size, bold) > maxW) {
    out = out.slice(0, -1);
  }
  return `${out}...`;
}

export function buildFinanceiroPdfBytes(report: FinanceiroMensalReport): Uint8Array {
  const pageW = 841.89; // A4 landscape
  const pageH = 595.28;
  const marginX = 34;
  const tableW = pageW - marginX * 2; // 773.89
  const emittedStr = new Date().toLocaleDateString('pt-BR');

  // Column definitions summing to tableW (773.89)
  const cols: Array<{
    key: string;
    label: string;
    w: number;
    align: 'left' | 'right' | 'center';
  }> = [
    { key: 'loja', label: 'Loja', w: 196, align: 'left' },
    { key: 'subtotal', label: 'Subtotal Prod.', w: 100, align: 'right' },
    { key: 'taxa', label: `Taxa (${formatFinanceiroTaxaPct(report.taxaPct)}%)`, w: 86, align: 'right' },
    { key: 'frete', label: 'Frete (sep.)', w: 86, align: 'right' },
    { key: 'repasse', label: 'Repasse Loja', w: 104, align: 'right' },
    { key: 'status', label: 'Status', w: 96, align: 'center' },
    { key: 'dataPix', label: 'Data do Pix', w: tableW - 668, align: 'center' },
  ];

  const colX: number[] = [];
  let cx = marginX;
  for (const c of cols) {
    colX.push(cx);
    cx += c.w;
  }

  const drawCellText = (
    text: string,
    colIdx: number,
    y: number,
    size: number,
    bold: boolean,
    color = '0.1 0.1 0.1'
  ): string => {
    const col = cols[colIdx];
    const pad = 6;
    const clipped = truncateToWidth(text, col.w - pad * 2, size, bold);
    const tw = measurePdfText(clipped, size, bold);
    let x = colX[colIdx] + pad;
    if (col.align === 'right') x = colX[colIdx] + col.w - pad - tw;
    else if (col.align === 'center') x = colX[colIdx] + (col.w - tw) / 2;
    const fontKey = bold ? 'F2' : 'F1';
    return `BT /${fontKey} ${size} Tf ${color} rg 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(
      2
    )} Tm (${encodePdfWinAnsi(clipped)}) Tj 0 0 0 rg ET\n`;
  };

  const drawHeader = (pageIndex: number): { stream: string; y: number } => {
    let s = '';
    // Top orange brand bar
    s += `1 0.416 0 rg ${marginX} ${(pageH - 42).toFixed(2)} ${tableW.toFixed(
      2
    )} 4 re f 0 0 0 rg\n`;
    s += `BT /F2 15 Tf 0.08 0.09 0.11 rg 1 0 0 1 ${marginX} ${(pageH - 64).toFixed(
      2
    )} Tm (${encodePdfWinAnsi(`BTMFood - Relatório Financeiro (${report.label})`)}) Tj ET\n`;
    s += `BT /F1 8.5 Tf 0.35 0.39 0.45 rg 1 0 0 1 ${marginX} ${(pageH - 78).toFixed(
      2
    )} Tm (${encodePdfWinAnsi(
      `Emitido em ${emittedStr} | Taxa atual (pedidos novos): ${formatFinanceiroTaxaPct(report.taxaPct)}% | Repasses pagos e pendentes preservam a taxa original (frete separado)`
    )}) Tj ET\n`;

    let y = pageH - 96;
    if (pageIndex === 0) {
      const boxGap = 10;
      const boxW = (tableW - boxGap * 2) / 3;
      const boxH = 44;
      const boxY = y - boxH;
      const kpis = [
        {
          title: 'TOTAL QUE ENTROU (SUBTOTAL + FRETE)',
          value: formatBRL(report.totals.vendidoCents / 100),
          sub: `${report.totals.pedidosCount} pedido(s) · Subtotal ${formatBRL(report.totals.subtotalCents / 100)}`,
          bg: '0.97 0.98 0.99',
          border: '0.82 0.85 0.89',
          valColor: '0.07 0.09 0.14',
        },
        {
          title: 'TOTAL DE REPASSE (LOJAS)',
          value: formatBRL(report.totals.repasseCents / 100),
          sub: `${report.totals.pagoCount} paga(s) · ${report.totals.pendenteCount} pendente(s)`,
          bg: '0.93 0.99 0.96',
          border: '0.65 0.91 0.78',
          valColor: '0.02 0.47 0.34',
        },
        {
          title: `TOTAL BTM (TAXA ${formatFinanceiroTaxaPct(report.taxaPct)}% + FRETE)`,
          value: formatBRL(report.totals.meuTotalCents / 100),
          sub: `Taxa ${formatBRL(report.totals.taxaCents / 100)} + Frete ${formatBRL(report.totals.freteCents / 100)}`,
          bg: '1 0.96 0.93',
          border: '1 0.84 0.73',
          valColor: '0.85 0.33 0.0',
        },
      ];
      kpis.forEach((k, idx) => {
        const bx = marginX + idx * (boxW + boxGap);
        s += `${k.bg} rg ${k.border} RG 0.8 w ${bx.toFixed(2)} ${boxY.toFixed(
          2
        )} ${boxW.toFixed(2)} ${boxH} re B 0 0 0 rg\n`;
        s += `BT /F2 7 Tf 0.35 0.39 0.45 rg 1 0 0 1 ${(bx + 10).toFixed(2)} ${(
          boxY + 30
        ).toFixed(2)} Tm (${encodePdfWinAnsi(k.title)}) Tj ET\n`;
        s += `BT /F2 13 Tf ${k.valColor} rg 1 0 0 1 ${(bx + 10).toFixed(2)} ${(
          boxY + 14
        ).toFixed(2)} Tm (${encodePdfWinAnsi(k.value)}) Tj ET\n`;
        s += `BT /F1 7 Tf 0.4 0.44 0.5 rg 1 0 0 1 ${(bx + 10).toFixed(2)} ${(
          boxY + 5
        ).toFixed(2)} Tm (${encodePdfWinAnsi(k.sub)}) Tj ET\n`;
      });
      y = boxY - 14;
    }

    // Table header bar
    const hdrH = 22;
    const hdrY = y - hdrH;
    s += `0.06 0.09 0.16 rg ${marginX} ${hdrY.toFixed(2)} ${tableW.toFixed(
      2
    )} ${hdrH} re f 0 0 0 rg\n`;
    cols.forEach((c, idx) => {
      s += drawCellText(c.label, idx, hdrY + 7.5, 8.2, true, '1 1 1');
    });

    return { stream: s, y: hdrY };
  };

  const pages: string[] = [];
  let pageState = drawHeader(0);
  const rowH = 20;
  const bottomLimit = 52;

  if (report.rows.length === 0) {
    const ry = pageState.y - 28;
    pageState.stream += `0.98 0.98 0.99 rg ${marginX} ${ry.toFixed(
      2
    )} ${tableW.toFixed(2)} 28 re f\n`;
    pageState.stream += `BT /F1 9 Tf 0.4 0.44 0.5 rg 1 0 0 1 ${(marginX + 12).toFixed(
      2
    )} ${(ry + 10).toFixed(2)} Tm (${encodePdfWinAnsi(
      `Nenhum pedido pago encontrado em ${report.label}.`
    )}) Tj ET\n`;
    pageState.y = ry;
  } else {
    report.rows.forEach((r, idx) => {
      if (pageState.y - rowH < bottomLimit + rowH) {
        pages.push(pageState.stream);
        pageState = drawHeader(pages.length);
      }
      const ry = pageState.y - rowH;
      if (idx % 2 === 1) {
        pageState.stream += `0.97 0.98 0.99 rg ${marginX} ${ry.toFixed(
          2
        )} ${tableW.toFixed(2)} ${rowH} re f\n`;
      }
      pageState.stream += `0.88 0.9 0.92 RG 0.4 w ${marginX} ${ry.toFixed(
        2
      )} m ${(marginX + tableW).toFixed(2)} ${ry.toFixed(2)} l S\n`;

      pageState.stream += drawCellText(`${r.lojaNome} #${r.lojaId}`, 0, ry + 6.5, 8.0, true, '0.1 0.12 0.16');
      pageState.stream += drawCellText(
        formatBRL(r.subtotalCents / 100),
        1,
        ry + 6.5,
        8.2,
        false
      );
      pageState.stream += drawCellText(
        r.taxaPct !== report.taxaPct
          ? `${formatBRL(r.taxaCents / 100)} (${formatFinanceiroTaxaPct(r.taxaPct)}%)`
          : formatBRL(r.taxaCents / 100),
        2,
        ry + 6.5,
        r.taxaPct !== report.taxaPct ? 7.4 : 8.2,
        false,
        '0.85 0.33 0.0'
      );
      pageState.stream += drawCellText(
        formatBRL(r.freteCents / 100),
        3,
        ry + 6.5,
        8.2,
        false
      );
      pageState.stream += drawCellText(
        formatBRL(r.repasseCents / 100),
        4,
        ry + 6.5,
        8.2,
        true,
        '0.02 0.47 0.34'
      );
      pageState.stream += drawCellText(
        r.status === 'PAGO' ? 'Pago' : 'Pendente',
        5,
        ry + 6.5,
        8,
        true,
        r.status === 'PAGO' ? '0.02 0.47 0.34' : '0.72 0.38 0.0'
      );
      pageState.stream += drawCellText(
        r.status === 'PAGO' ? formatIsoDateBR(r.dataPix) : '-',
        6,
        ry + 6.5,
        8,
        false
      );
      pageState.y = ry;
    });
  }

  // Totals row
  if (pageState.y - 26 < bottomLimit) {
    pages.push(pageState.stream);
    pageState = drawHeader(pages.length);
  }
  const ty = pageState.y - 24;
  pageState.stream += `1 0.96 0.93 rg 1 0.416 0 RG 1 w ${marginX} ${ty.toFixed(
    2
  )} ${tableW.toFixed(2)} 24 re B 0 0 0 rg\n`;
  pageState.stream += drawCellText(
    `TOTAL (${report.rows.length} loja${report.rows.length === 1 ? '' : 's'})`,
    0,
    ty + 8,
    8.6,
    true,
    '0.07 0.09 0.14'
  );
  pageState.stream += drawCellText(
    formatBRL(report.totals.subtotalCents / 100),
    1,
    ty + 8,
    8.5,
    true,
    '0.07 0.09 0.14'
  );
  pageState.stream += drawCellText(
    formatBRL(report.totals.taxaCents / 100),
    2,
    ty + 8,
    8.5,
    true,
    '0.85 0.33 0.0'
  );
  pageState.stream += drawCellText(
    formatBRL(report.totals.freteCents / 100),
    3,
    ty + 8,
    8.5,
    true,
    '0.07 0.09 0.14'
  );
  pageState.stream += drawCellText(
    formatBRL(report.totals.repasseCents / 100),
    4,
    ty + 8,
    8.5,
    true,
    '0.02 0.47 0.34'
  );
  pageState.stream += drawCellText(
    `BTM: ${formatBRL(report.totals.meuTotalCents / 100)}`,
    5,
    ty + 8,
    7.8,
    true,
    '0.85 0.33 0.0'
  );
  pageState.stream += drawCellText(
    `${report.totals.pagoCount}P / ${report.totals.pendenteCount}Pd`,
    6,
    ty + 8,
    7.6,
    true,
    '0.35 0.39 0.45'
  );
  pages.push(pageState.stream);

  // Assemble PDF 1.4
  const objects: string[] = [];
  const pageObjNums = pages.map((_, i) => 5 + i * 2);
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjNums
      .map((n) => `${n} 0 R`)
      .join(' ')}] /Count ${pageObjNums.length} >>\nendobj\n`
  );
  objects.push(
    '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n'
  );
  objects.push(
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n'
  );

  for (let i = 0; i < pages.length; i += 1) {
    const pageNum = 5 + i * 2;
    const contentNum = 6 + i * 2;
    const footer = `BT /F1 7.5 Tf 0.4 0.44 0.5 rg 1 0 0 1 ${marginX} 22 Tm (${encodePdfWinAnsi(
      `BTMFood - Financeiro Mensal (${report.label}) | Total que entrou: ${formatBRL(
        report.totals.vendidoCents / 100
      )} | Total repasse: ${formatBRL(
        report.totals.repasseCents / 100
      )} | Total BTM (taxa + frete): ${formatBRL(
        report.totals.meuTotalCents / 100
      )} | Página ${i + 1} de ${pages.length}`
    )}) Tj 0 0 0 rg ET\n`;
    const fullStream = pages[i] + footer;
    objects.push(
      `${pageNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentNum} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentNum} 0 obj\n<< /Length ${fullStream.length} >>\nstream\n${fullStream}endstream\nendobj\n`
    );
  }

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i += 1) {
    bytes[i] = pdf.charCodeAt(i) & 0xff;
  }
  return bytes;
}

export function exportFinanceiroPdf(report: FinanceiroMensalReport): void {
  const bytes = buildFinanceiroPdfBytes(report);
  const pdfBuffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(pdfBuffer).set(bytes);
  const blob = new Blob([pdfBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Financeiro_BTMFood_${report.periodKey}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// =========================================================================
// LOJA — A4 PORTRAIT PDF & PRINT (ONLY CURRENT MONTH CLOSING)
// =========================================================================
export interface LojaFechamentoExportParams {
  lojaId: number;
  lojaNome?: string;
  row: LojaFinanceiroHistoricoRow;
  saldoCaixaReceber?: string | number | null;
  saldoCaixaDevedor?: string | number | null;
}

export function buildLojaFinanceiroPdfBytes(
  params: LojaFechamentoExportParams
): Uint8Array {
  const { lojaId, lojaNome, row } = params;
  const pageW = 595.28; // A4 portrait
  const pageH = 841.89;
  const marginX = 42;
  const contentW = pageW - marginX * 2; // 511.28
  const emittedStr = new Date().toLocaleDateString('pt-BR');
  const storeTitle = lojaNome ? `${lojaNome} (#${lojaId})` : `Loja #${lojaId}`;
  const taxaLabel = formatFinanceiroTaxaPct(row.taxaPct);
  const statusLabel = row.status === 'PAGO' ? 'Pago' : 'Pendente';
  const pixDateLabel = row.status === 'PAGO' ? formatIsoDateBR(row.dataPix) : '-';

  let s = '';
  // Orange top brand bar
  s += `1 0.416 0 rg ${marginX} ${(pageH - 46).toFixed(2)} ${contentW.toFixed(2)} 5 re f 0 0 0 rg\n`;
  s += `BT /F2 17 Tf 0.08 0.09 0.11 rg 1 0 0 1 ${marginX} ${(pageH - 74).toFixed(2)} Tm (${encodePdfWinAnsi(
    'BTMFood - Fechamento Mensal da Loja'
  )}) Tj ET\n`;
  s += `BT /F2 12 Tf 0.85 0.33 0 rg 1 0 0 1 ${marginX} ${(pageH - 94).toFixed(2)} Tm (${encodePdfWinAnsi(
    truncateToWidth(`${storeTitle} - ${row.label}`, contentW, 12, true)
  )}) Tj ET\n`;
  s += `BT /F1 9 Tf 0.35 0.39 0.45 rg 1 0 0 1 ${marginX} ${(pageH - 110).toFixed(2)} Tm (${encodePdfWinAnsi(
    `Emitido em ${emittedStr} | Apenas pedidos pagos | Taxa (${taxaLabel}%) sobre subtotal dos produtos`
  )}) Tj ET\n`;

  // Divider
  s += `0.88 0.9 0.92 RG 0.8 w ${marginX} ${(pageH - 122).toFixed(2)} m ${(marginX + contentW).toFixed(2)} ${(pageH - 122).toFixed(2)} l S\n`;

  // Summary table of the single closing month
  let y = pageH - 144;
  const hdrH = 26;
  s += `0.06 0.09 0.16 rg ${marginX} ${(y - hdrH).toFixed(2)} ${contentW.toFixed(2)} ${hdrH} re f 0 0 0 rg\n`;
  s += `BT /F2 9.5 Tf 1 1 1 rg 1 0 0 1 ${(marginX + 12).toFixed(2)} ${(y - 16.5).toFixed(2)} Tm (${encodePdfWinAnsi(
    `Resumo do Fechamento - ${row.label}`
  )}) Tj ET\n`;
  y -= hdrH;

  const lines: Array<{ label: string; value: string; color?: string; bg?: string; bold?: boolean }> = [
    { label: 'Loja / ID', value: storeTitle, bold: true },
    { label: 'Período de referência', value: row.label },
    { label: 'Pedidos pagos no mês', value: String(row.pedidosCount) },
    { label: 'Subtotal dos produtos', value: formatBRL(row.subtotalCents / 100), bold: true },
    { label: `Taxa BTM (${taxaLabel}% sobre subtotal)`, value: `- ${formatBRL(row.taxaCents / 100)}`, color: '0.85 0.33 0.0' },
    {
      label: `Repasse da loja (Subtotal - ${taxaLabel}%)`,
      value: formatBRL(row.repasseCents / 100),
      color: '0.02 0.47 0.34',
      bg: '0.93 0.99 0.96',
      bold: true,
    },
    {
      label: 'Status do Pix',
      value: statusLabel,
      color: row.status === 'PAGO' ? '0.02 0.47 0.34' : '0.72 0.38 0.0',
      bold: true,
    },
    { label: 'Data do Pix', value: pixDateLabel },
  ];

  const rowH = 30;
  lines.forEach((item, idx) => {
    const ry = y - rowH;
    const bg = item.bg ?? (idx % 2 === 1 ? '0.97 0.98 0.99' : '1 1 1');
    s += `${bg} rg 0.85 0.88 0.91 RG 0.6 w ${marginX} ${ry.toFixed(2)} ${contentW.toFixed(2)} ${rowH} re B 0 0 0 rg\n`;
    const valColor = item.color ?? '0.08 0.09 0.12';
    const fontVal = item.bold ? 'F2' : 'F1';
    const clippedVal = truncateToWidth(item.value, contentW * 0.46, 10, Boolean(item.bold));
    const valW = measurePdfText(clippedVal, 10, Boolean(item.bold));
    s += `BT /${item.bold ? 'F2' : 'F1'} 9.5 Tf 0.25 0.29 0.35 rg 1 0 0 1 ${(marginX + 12).toFixed(2)} ${(ry + 11).toFixed(2)} Tm (${encodePdfWinAnsi(
      item.label
    )}) Tj ET\n`;
    s += `BT /${fontVal} 10 Tf ${valColor} rg 1 0 0 1 ${(marginX + contentW - 12 - valW).toFixed(2)} ${(ry + 11).toFixed(2)} Tm (${encodePdfWinAnsi(
      clippedVal
    )}) Tj ET\n`;
    y = ry;
  });

  // Note block
  const noteY = y - 62;
  s += `1 0.97 0.94 rg 1 0.84 0.73 RG 0.8 w ${marginX} ${noteY.toFixed(2)} ${contentW.toFixed(2)} 44 re B 0 0 0 rg\n`;
  s += `BT /F2 8.5 Tf 0.76 0.29 0.0 rg 1 0 0 1 ${(marginX + 12).toFixed(2)} ${(noteY + 27).toFixed(2)} Tm (${encodePdfWinAnsi(
    'Observação importante:'
  )}) Tj ET\n`;
  s += `BT /F1 8 Tf 0.35 0.39 0.45 rg 1 0 0 1 ${(marginX + 12).toFixed(2)} ${(noteY + 13).toFixed(2)} Tm (${encodePdfWinAnsi(
    `Este documento exibe apenas o fechamento mensal de ${row.label}. Repasses já marcados como Pago não são recalculados.`
  )}) Tj ET\n`;

  // Footer
  s += `BT /F1 8 Tf 0.45 0.49 0.55 rg 1 0 0 1 ${marginX} 28 Tm (${encodePdfWinAnsi(
    `BTMFood - ${storeTitle} | Fechamento ${row.label} | Página 1 de 1`
  )}) Tj ET\n`;

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [5 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n',
    `5 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents 6 0 R >>\nendobj\n`,
    `6 0 obj\n<< /Length ${s.length} >>\nstream\n${s}endstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i += 1) {
    bytes[i] = pdf.charCodeAt(i) & 0xff;
  }
  return bytes;
}

export function exportLojaFinanceiroPdf(params: LojaFechamentoExportParams): void {
  const bytes = buildLojaFinanceiroPdfBytes(params);
  const pdfBuffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(pdfBuffer).set(bytes);
  const blob = new Blob([pdfBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Fechamento_Loja_${params.lojaId}_${params.row.periodKey}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function escapePrintHtml(text: string): string {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function printLojaFinanceiroClosing(params: LojaFechamentoExportParams): void {
  const { lojaId, lojaNome, row } = params;
  const storeTitle = lojaNome ? `${lojaNome} · #${lojaId}` : `Loja #${lojaId}`;
  const taxaLabel = formatFinanceiroTaxaPct(row.taxaPct);
  const statusLabel = row.status === 'PAGO' ? 'Pago' : 'Pendente';
  const pixDateLabel = row.status === 'PAGO' ? formatIsoDateBR(row.dataPix) : '—';
  const emittedStr = new Date().toLocaleDateString('pt-BR');

  const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>${escapePrintHtml(`Fechamento ${row.label} - ${storeTitle}`)}</title>
  <style>
    @page { size: A4 portrait; margin: 14mm; }
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #111827; margin: 0; padding: 0; background: #fff; }
    .bar { height: 5px; background: #FF6A00; margin-bottom: 18px; }
    h1 { font-size: 20px; margin: 0 0 4px; color: #0f172a; }
    .store { font-size: 14px; font-weight: bold; color: #C24A00; margin: 0 0 6px; }
    .meta { font-size: 11px; color: #64748b; margin: 0 0 18px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 13px; }
    th { background: #0f172a; color: #fff; text-align: left; padding: 10px 12px; font-size: 12px; }
    td { border: 1px solid #e2e8f0; padding: 10px 12px; }
    td.val { text-align: right; font-variant-numeric: tabular-nums; font-weight: bold; }
    tr.alt td { background: #f8fafc; }
    tr.highlight td { background: #ecfdf5; color: #047857; font-weight: bold; }
    .taxa { color: #C24A00; }
    .status-pago { color: #047857; }
    .status-pend { color: #b45309; }
    .note { background: #fff7ed; border: 1px solid #fed7aa; border-radius: 6px; padding: 10px 12px; font-size: 11px; color: #7c2d12; }
    .footer { margin-top: 24px; font-size: 10px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 8px; }
  </style>
</head>
<body>
  <div class="bar"></div>
  <h1>BTMFood — Fechamento Mensal da Loja</h1>
  <p class="store">${escapePrintHtml(storeTitle)} · ${escapePrintHtml(row.label)}</p>
  <p class="meta">Emitido em ${escapePrintHtml(emittedStr)} · Apenas pedidos pagos · Taxa (${escapePrintHtml(taxaLabel)}%) sobre o subtotal dos produtos</p>
  <table>
    <thead>
      <tr><th colspan="2">Resumo do Fechamento — ${escapePrintHtml(row.label)}</th></tr>
    </thead>
    <tbody>
      <tr><td>Loja / ID</td><td class="val">${escapePrintHtml(storeTitle)}</td></tr>
      <tr class="alt"><td>Pedidos pagos no mês</td><td class="val">${escapePrintHtml(String(row.pedidosCount))}</td></tr>
      <tr><td>Subtotal dos produtos</td><td class="val">${escapePrintHtml(formatBRL(row.subtotalCents / 100))}</td></tr>
      <tr class="alt"><td>Taxa BTM (${escapePrintHtml(taxaLabel)}% sobre subtotal)</td><td class="val taxa">- ${escapePrintHtml(formatBRL(row.taxaCents / 100))}</td></tr>
      <tr class="highlight"><td>Repasse da loja (Subtotal − ${escapePrintHtml(taxaLabel)}%)</td><td class="val">${escapePrintHtml(formatBRL(row.repasseCents / 100))}</td></tr>
      <tr><td>Status do Pix</td><td class="val ${row.status === 'PAGO' ? 'status-pago' : 'status-pend'}">${escapePrintHtml(statusLabel)}</td></tr>
      <tr class="alt"><td>Data do Pix</td><td class="val">${escapePrintHtml(pixDateLabel)}</td></tr>
    </tbody>
  </table>
  <div class="note">
    <strong>Observação:</strong> Este impresso exibe somente o fechamento de ${escapePrintHtml(row.label)}. Repasses já marcados como Pago não são recalculados caso a taxa mude depois.
  </div>
  <div class="footer">BTMFood · ${escapePrintHtml(storeTitle)} · Fechamento ${escapePrintHtml(row.label)}</div>
</body>
</html>`;

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(iframe);

  const doc = iframe.contentDocument || iframe.contentWindow?.document;
  if (!doc || !iframe.contentWindow) {
    document.body.removeChild(iframe);
    exportLojaFinanceiroPdf(params);
    return;
  }
  doc.open();
  doc.write(html);
  doc.close();
  window.setTimeout(() => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } catch {
      exportLojaFinanceiroPdf(params);
    } finally {
      window.setTimeout(() => {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      }, 2000);
    }
  }, 250);
}
