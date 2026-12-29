import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  DollarSign,
  Download,
  FileSpreadsheet,
  FileText,
  Filter,
  KeyRound,
  Lock,
  MessageCircle,
  Motorbike,
  Radar,
  RefreshCw,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  Store,
  Trash2,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-react';
import {
  BootstrapData,
  CAIXA_AJUSTE_FINANCEIRO_CONFIG_KEY,
  CaixaAjusteFinanceiroConfig,
  CaixaMovimentacao,
  GfoodPlatformRules,
  Loja,
  Pedido,
  auditOrderFinancialSplit,
  calculateDriverDeliverySplitCents,
  calculateStoreFeeCents,
  computeCaixaFinancialSnapshot,
  didPedidoReceiveOnlinePayment,
  formatBRL,
  formatCaixaFormaFromPedido,
  formatCaixaMovimentacaoTipoLabel,
  formatDateTime,
  formatOrderStatusLabel,
  fromCents,
  generateRandomBtmPixKey,
  getCaixaProfitAdjustmentCents,
  getDevolucaoUnrecoveredLossCents,
  getPedidoAdmFinalizacaoInfo,
  getPedidoCaixaInflowCents,
  getPedidoCashDueCents,
  getPedidoEffectiveTotalCents,
  getPedidoRefundEligibility,
  isCaixaSaldoCompromissoTipo,
  isEmailLikePixKey,
  isPedidoCashInDriverHand,
  isPedidoConfirmedPaid,
  isPedidoDriverCashPending,
  isPedidoRevenueRealized,
  normalizeVehicleCoverageKm,
  parseCaixaAjusteFinanceiro,
  parseCaixaMovimentacoes,
  parseCaixaResetAtIso,
  parseCaixaResetAtMs,
  toCents,
} from '../types/btm.ts';

import {
  AdmOrderConversationsPanel,
  extractPedidoIdFromText,
} from './AdmOrderConversationsPanel.tsx';
import {
  RepasseMensalMap,
  StoreUnifiedRepasseSummary,
  buildRepasseRecordKey,
  buildSyncedStoreRepasseMovimentacoes,
  computeStoreUnifiedRepasseSummary,
  formatIsoDateBR,
  normalizePreservedCaixaMov,
} from '../lib/financeiro-mensal.ts';
import {
  fetchAllRepassesForStores,
  payStoreRepasseUnified,
  repairPreservedStoreRepassesIfNeeded,
} from '../lib/financeiro-repasses-db.ts';

type CaixaSubTab =
  | 'RESUMO'
  | 'PLANILHA'
  | 'LOJISTAS'
  | 'ENTREGADORES'
  | 'DEVOLUCOES'
  | 'EXTRATO'
  | 'ZERAR_SALDOS';
type PeriodFilter = 'TODOS' | 'HOJE' | '7D' | '30D';
type StatusPayFilter = 'TODOS' | 'A_PAGAR' | 'PAGOS';
type DevolucaoTabFilter = 'PENDENTES' | 'TODOS' | 'DEVOLVIDOS';
type ExtratoDirFilter = 'TODOS' | 'ENTRADA' | 'A_RECEBER' | 'SAIDA' | 'DEVOLUCAO';

export interface AdmCaixaTabProps {
  data: BootstrapData;
  admNome: string;
  isWorking: boolean;
  isMainAdmin: boolean;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  runAdmCall: <T>(fn: () => Promise<T>, okMsg?: string) => Promise<T | null>;
  onNotify: (type: 'ok' | 'err', text: string) => void;
  pixChaveInput: string;
  setPixChaveInput: (value: string) => void;
  pixRecebedorInput: string;
  setPixRecebedorInput: (value: string) => void;
  taxaEntregadorPctInput: string;
  setTaxaEntregadorPctInput: (value: string) => void;
  pisoMinimoEntregadorInput: string;
  setPisoMinimoEntregadorInput: (value: string) => void;
  taxaLojaPctInput: string;
  setTaxaLojaPctInput: (value: string) => void;
  parsedTaxaEntregadorPreview: number;
  parsedPisoMinimoEntregadorPreview: number;
  parsedTaxaLojaPreview: number;
  admPlatformRules: GfoodPlatformRules;
  mercadoPagoAndSecuritySlot: React.ReactNode;
  repasseSyncTick?: number;
  onRepasseChanged?: () => void;
  onLockCaixa: () => void;
}

function normStr(v: string | null | undefined): string {
  return String(v ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

function formatPctLabel(value: number): string {
  return Number.isInteger(value)
    ? String(value)
    : value.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
}

function formatRefundWaitTime(refIso: string | null | undefined, nowMs: number): string {
  const refMs = refIso ? Date.parse(refIso) : Number.NaN;
  if (!Number.isFinite(refMs)) return '—';
  const totalMin = Math.max(0, Math.floor((nowMs - refMs) / 60000));
  if (totalMin < 1) return 'agora mesmo';
  if (totalMin < 60) return `${totalMin} min`;
  const totalHours = Math.floor(totalMin / 60);
  const remMin = totalMin % 60;
  if (totalHours < 24) {
    return remMin > 0 ? `${totalHours}h ${remMin}min` : `${totalHours}h`;
  }
  const days = Math.floor(totalHours / 24);
  const remHours = totalHours % 24;
  return remHours > 0 ? `${days}d ${remHours}h` : `${days}d`;
}

function resolveRefundReasonLabel(p: Pedido): string {
  const raw = p as unknown as Record<string, unknown>;
  const motivoCancel = String(raw.motivoCancelamento ?? '').trim();
  if (motivoCancel) return motivoCancel;
  if (p.motivoTravamento === 'LOJA_NAO_ACEITOU_10MIN') {
    return 'Loja não aceitou o pedido pago em 10 min';
  }
  if (p.motivoTravamento === 'SEM_ENTREGADOR_15MIN') {
    return 'Sem entregador disponível há mais de 15 min';
  }
  if (p.motivoTravamento) return String(p.motivoTravamento);
  if (p.status === 'DEVOLVIDO') return 'Pedido devolvido à loja';
  if (p.status === 'NAO_DEVOLVIDO') return 'Pedido não devolvido / extraviado';
  if (p.devolucaoStatus === 'AGUARDANDO_DEVOLUCAO') return 'Aguardando devolução à loja';
  if (p.status === 'CANCELADO') return 'Pedido pago cancelado aguardando reembolso';
  return formatOrderStatusLabel(p.status, p);
}

function isInPeriod(iso: string | null | undefined, period: PeriodFilter, nowMs: number): boolean {
  if (period === 'TODOS') return true;
  if (!iso) return false;
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return false;
  const now = new Date(nowMs);
  if (period === 'HOJE') {
    const d = new Date(t);
    return (
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate()
    );
  }
  if (period === '7D') {
    return nowMs - t <= 7 * 24 * 60 * 60 * 1000;
  }
  if (period === '30D') {
    return nowMs - t <= 30 * 24 * 60 * 60 * 1000;
  }
  return true;
}

function isSameCalendarMonth(iso: string | null | undefined, now: Date): boolean {
  if (!iso) return false;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return false;
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
}

interface UnifiedExtratoRow {
  id: string;
  dataHora: string;
  tipoLabel: string;
  direcao: 'ENTRADA' | 'A_RECEBER' | 'SAIDA' | 'DEVOLUCAO';
  quemFez: string;
  paraQuem: string;
  formaPagamento: string;
  motivo: string;
  clienteInfo?: string;
  valorCents: number;
  pedidoId?: number | null;
}

interface TargetCustomerPaySummary {
  totalClientePagoCents: number;
  totalEmCaixaCents: number;
  totalDinheiroEntregadorCents: number;
  confirmedCount: number;
  unconfirmedCount: number;
  jaEntrouNoCaixa: boolean;
  somenteDinheiro: boolean;
  recentOrders: Array<{
    pedidoId: number;
    clienteNome: string;
    valorTotalCents: number;
    formaPagamento: string;
    confirmed: boolean;
    entrouNoCaixa: boolean;
    isCash: boolean;
  }>;
}

export const AdmCaixaTab: React.FC<AdmCaixaTabProps> = ({
  data,
  admNome,
  isWorking,
  isMainAdmin,
  apiFetch,
  runAdmCall,
  onNotify,
  pixChaveInput,
  setPixChaveInput,
  pixRecebedorInput,
  setPixRecebedorInput,
  taxaEntregadorPctInput,
  setTaxaEntregadorPctInput,
  pisoMinimoEntregadorInput,
  setPisoMinimoEntregadorInput,
  taxaLojaPctInput,
  setTaxaLojaPctInput,
  parsedTaxaEntregadorPreview,
  parsedPisoMinimoEntregadorPreview,
  parsedTaxaLojaPreview,
  admPlatformRules,
  mercadoPagoAndSecuritySlot,
  repasseSyncTick = 0,
  onRepasseChanged,
  onLockCaixa,
}) => {
  const [subTab, setSubTab] = useState<CaixaSubTab>('RESUMO');
  const [ajusteOpen, setAjusteOpen] = useState(false);

  // Filters - Lojistas
  const [lojaStatusFilter, setLojaStatusFilter] = useState<StatusPayFilter>('TODOS');
  const [lojaSearch, setLojaSearch] = useState('');
  const [lojaCityFilter, setLojaCityFilter] = useState('TODAS');
  const [lojaPeriodFilter, setLojaPeriodFilter] = useState<PeriodFilter>('TODOS');

  // Filters - Entregadores
  const [driverStatusFilter, setDriverStatusFilter] = useState<StatusPayFilter>('TODOS');
  const [driverSearch, setDriverSearch] = useState('');
  const [driverPeriodFilter, setDriverPeriodFilter] = useState<PeriodFilter>('TODOS');

  // Filters - Devoluções
  const [devolucaoFilter, setDevolucaoFilter] = useState<DevolucaoTabFilter>('PENDENTES');
  const [devolucaoSearch, setDevolucaoSearch] = useState('');

  // Filters - Extrato
  const [extratoDirFilter, setExtratoDirFilter] = useState<ExtratoDirFilter>('TODOS');
  const [extratoPeriodFilter, setExtratoPeriodFilter] = useState<PeriodFilter>('TODOS');
  const [extratoSearch, setExtratoSearch] = useState('');
  const [selectedExtratoPedidoId, setSelectedExtratoPedidoId] = useState<number | null>(null);

  const mensagensCountByPedidoId = useMemo(() => {
    const map = new Map<number, number>();
    for (const m of data.pedidoMensagens ?? []) {
      const pid = Number(m.pedidoId);
      if (pid > 0) map.set(pid, (map.get(pid) ?? 0) + 1);
    }
    return map;
  }, [data.pedidoMensagens]);

  const handleAdmExtratoSendMessage = async (payload: {
    pedidoId: number;
    remetenteTipo: 'ADM';
    remetenteNome: string;
    mensagem: string;
  }) => {
    await runAdmCall(
      () =>
        apiFetch(`/api/pedidos/${payload.pedidoId}/mensagens`, {
          method: 'POST',
          body: JSON.stringify(payload),
        }),
      'Mensagem enviada no diálogo do pedido!'
    );
  };

  // Modal: Pagar Lojista / Entregador
  const [payModal, setPayModal] = useState<{
    tipo: 'LOJA' | 'ENTREGADOR';
    id: number;
    nome: string;
    cidade?: string;
    chavePix?: string;
    saldoReceberCents: number;
  } | null>(null);
  const [payValorInput, setPayValorInput] = useState('');
  const [payForma, setPayForma] = useState<'Pix' | 'Dinheiro' | 'Transferência'>('Pix');
  const [payMotivo, setPayMotivo] = useState('');
  const [payPinInput, setPayPinInput] = useState('');
  const [copiedPixKeyId, setCopiedPixKeyId] = useState<string | null>(null);
  const copiedPixTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copiedPixTimerRef.current !== null) {
        window.clearTimeout(copiedPixTimerRef.current);
      }
    };
  }, []);

  const normalizeValidPixKey = (raw?: string | null): string => {
    const trimmed = String(raw ?? '').trim();
    if (!trimmed) return '';
    const lower = trimmed
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
    if (
      lower === 'nao informado' ||
      lower === 'nao informada' ||
      lower === 'nao cadastrado' ||
      lower === 'nao cadastrada'
    ) {
      return '';
    }
    return trimmed;
  };

  const handleCopyPixKey = async (rawKey: string, copyId: string) => {
    const key = normalizeValidPixKey(rawKey);
    if (!key) return;
    let copied = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(key);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = key;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }
    if (copied) {
      setCopiedPixKeyId(copyId);
      if (copiedPixTimerRef.current !== null) {
        window.clearTimeout(copiedPixTimerRef.current);
      }
      copiedPixTimerRef.current = window.setTimeout(() => {
        setCopiedPixKeyId(null);
      }, 2200);
      onNotify('ok', 'Chave Pix copiada!');
    } else {
      onNotify('err', 'Não foi possível copiar a chave Pix.');
    }
  };

  // Modal: Devolver para Cliente
  const [refundModalPedido, setRefundModalPedido] = useState<Pedido | null>(null);
  const [refundValorInput, setRefundValorInput] = useState('');
  const [refundForma, setRefundForma] = useState<'Pix' | 'Estorno' | 'Crédito no App'>('Pix');
  const [refundMotivo, setRefundMotivo] = useState('');
  const [refundPinInput, setRefundPinInput] = useState('');

  // Modal: Remover / Estornar Devolução Indevida (pedido sem pagamento concluído)
  const [reverseRefundModal, setReverseRefundModal] = useState<CaixaMovimentacao | null>(null);
  const [reverseRefundPinInput, setReverseRefundPinInput] = useState('');

  // Modal: Receber Débito (Saldo Devedor de Loja / Entregador — Dinheiro ou Reembolso)
  const [receiveDebtModal, setReceiveDebtModal] = useState<{
    tipo: 'LOJA' | 'ENTREGADOR';
    id: number;
    nome: string;
    cidade?: string;
    saldoDevedorCents: number;
  } | null>(null);
  const [receiveDebtValorInput, setReceiveDebtValorInput] = useState('');
  const [receiveDebtForma, setReceiveDebtForma] = useState<'Pix' | 'Dinheiro' | 'Transferência'>('Pix');
  const [receiveDebtMotivo, setReceiveDebtMotivo] = useState('');
  const [receiveDebtPinInput, setReceiveDebtPinInput] = useState('');

  // Filtro da Planilha & Fórmulas
  const [planilhaSearch, setPlanilhaSearch] = useState('');
  const [planilhaOnlyDivergent, setPlanilhaOnlyDivergent] = useState(false);

  // Trocar PIN de 4 dígitos do Caixa (Ajuste Financeiro)
  const [caixaPinConfigured, setCaixaPinConfigured] = useState(true);
  const [pinAtualInput, setPinAtualInput] = useState('');
  const [pinNovoInput, setPinNovoInput] = useState('');
  const [pinConfirmInput, setPinConfirmInput] = useState('');

  useEffect(() => {
    let active = true;
    void apiFetch<{ configured: boolean }>('/api/adm/caixa/pin-status')
      .then((res) => {
        if (active && typeof res?.configured === 'boolean') {
          setCaixaPinConfigured(res.configured);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Exclusivo: Limpar / Zerar Saldos para começar do zero
  const [resetConfirmText, setResetConfirmText] = useState('');
  const [resetPinInput, setResetPinInput] = useState('');
  const [resetZerarClientes, setResetZerarClientes] = useState(false);

  const [caixaNowMs, setCaixaNowMs] = useState<number>(() => Date.now());
  const [mpRefundingPedidoId, setMpRefundingPedidoId] = useState<number | null>(null);
  const [mpConfirmRefundId, setMpConfirmRefundId] = useState<number | null>(null);
  const [mpRefundErrorByPedido, setMpRefundErrorByPedido] = useState<Record<number, string>>({});
  const [syncingMpRefunds, setSyncingMpRefunds] = useState(false);
  const lastAutoMpSyncRef = useRef<number>(0);
  useEffect(() => {
    const id = window.setInterval(() => setCaixaNowMs(Date.now()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  // Distância de cobertura do entregador / loja e alcance por veículo (sincronizado com a aba Map)
  const [raioEntregadorKmInput, setRaioEntregadorKmInput] = useState(
    String(admPlatformRules.raioEntregadorKm)
  );
  const [coberturaEntregaKmInput, setCoberturaEntregaKmInput] = useState(
    String(admPlatformRules.coberturaEntregaKm)
  );
  const [veiculoKmBicicletaInput, setVeiculoKmBicicletaInput] = useState(
    String(admPlatformRules.veiculoKmBicicleta)
  );
  const [veiculoKmMotoInput, setVeiculoKmMotoInput] = useState(
    String(admPlatformRules.veiculoKmMoto)
  );
  const [coveragePinInput, setCoveragePinInput] = useState('');

  useEffect(() => {
    setRaioEntregadorKmInput(String(admPlatformRules.raioEntregadorKm));
    setCoberturaEntregaKmInput(String(admPlatformRules.coberturaEntregaKm));
    setVeiculoKmBicicletaInput(String(admPlatformRules.veiculoKmBicicleta));
    setVeiculoKmMotoInput(String(admPlatformRules.veiculoKmMoto));
  }, [
    admPlatformRules.raioEntregadorKm,
    admPlatformRules.coberturaEntregaKm,
    admPlatformRules.veiculoKmBicicleta,
    admPlatformRules.veiculoKmMoto,
  ]);

  // Taxa do Entregador do App (Taxa inicial + Valor por Km, igual ao app da loja)
  const [entregadorAppTaxaInicialInput, setEntregadorAppTaxaInicialInput] = useState(
    admPlatformRules.entregadorAppTaxaInicial.toFixed(2).replace('.', ',')
  );
  const [entregadorAppValorKmInput, setEntregadorAppValorKmInput] = useState(
    admPlatformRules.entregadorAppValorKm.toFixed(2).replace('.', ',')
  );

  useEffect(() => {
    setEntregadorAppTaxaInicialInput(
      admPlatformRules.entregadorAppTaxaInicial.toFixed(2).replace('.', ',')
    );
    setEntregadorAppValorKmInput(
      admPlatformRules.entregadorAppValorKm.toFixed(2).replace('.', ',')
    );
  }, [
    admPlatformRules.entregadorAppTaxaInicial,
    admPlatformRules.entregadorAppValorKm,
  ]);

  // Auditoria e correção retroativa de Saldo BTM (pedidos antigos sem baixa no banco)
  const [saldoAuditBusy, setSaldoAuditBusy] = useState(false);
  const [saldoAuditZerarAbusadores, setSaldoAuditZerarAbusadores] = useState(false);
  const [saldoAuditResult, setSaldoAuditResult] = useState<{
    dryRun: boolean;
    totalClientesAfetados: number;
    totalPedidosSemBaixa: number;
    totalValorCorrigido: number;
    detalhes: Array<{
      clienteId: number | string;
      clienteNome: string;
      saldoAntes: number;
      totalNaoDescontado: number;
      saldoDepois: number;
      valorDescontadoAgora: number;
      pedidosAfetados: number[];
    }>;
  } | null>(null);

  const handleRunSaldoAudit = async (dryRun: boolean) => {
    if (saldoAuditBusy) return;
    setSaldoAuditBusy(true);
    try {
      const execAudit = () =>
        apiFetch<{
          ok: boolean;
          dryRun: boolean;
          totalClientesAfetados: number;
          totalPedidosSemBaixa: number;
          totalValorCorrigido: number;
          detalhes: Array<{
            clienteId: number | string;
            clienteNome: string;
            saldoAntes: number;
            totalNaoDescontado: number;
            saldoDepois: number;
            valorDescontadoAgora: number;
            pedidosAfetados: number[];
          }>;
        }>('/api/adm/clientes/auditar-saldo-retroativo', {
          method: 'POST',
          body: JSON.stringify({
            dryRun,
            zerarAbusadores: saldoAuditZerarAbusadores,
          }),
        });
      const res = dryRun ? await execAudit() : await runAdmCall(execAudit);
      if (!res) return;
      setSaldoAuditResult(res);
      if (!dryRun) {
        onNotify(
          'ok',
          res.totalClientesAfetados > 0
            ? `Correção aplicada em ${res.totalClientesAfetados} cliente(s): ${formatBRL(res.totalValorCorrigido)} descontados retroativamente.`
            : 'Nenhum saldo pendente de correção encontrado.'
        );
      } else {
        onNotify(
          'ok',
          res.totalClientesAfetados > 0
            ? `Auditoria encontrou ${res.totalPedidosSemBaixa} pedido(s) sem baixa em ${res.totalClientesAfetados} cliente(s).`
            : 'Tudo certo! Nenhum pedido antigo sem baixa de saldo foi encontrado.'
        );
      }
    } catch (err: unknown) {
      onNotify(
        'err',
        err instanceof Error
          ? err.message
          : 'Erro ao auditar/corrigir saldos retroativos.'
      );
    } finally {
      setSaldoAuditBusy(false);
    }
  };

  // Ajuste Financeiro config state
  const savedAjuste = useMemo(
    () => parseCaixaAjusteFinanceiro(data.configuracoes),
    [data.configuracoes]
  );
  const [ajusteForm, setAjusteForm] = useState<CaixaAjusteFinanceiroConfig>(savedAjuste);

  useEffect(() => {
    setAjusteForm(savedAjuste);
  }, [savedAjuste]);

  const rawMovimentacoes = useMemo(
    () =>
      parseCaixaMovimentacoes(data.configuracoes).map(
        (m) => normalizePreservedCaixaMov(m).mov
      ),
    [data.configuracoes]
  );

  // Repasses unificados (mesma fonte do Fechamento Mensal ADM e da tela da Loja)
  const [repassesMap, setRepassesMap] = useState<RepasseMensalMap>({});
  const lojasIdsSignature = useMemo(
    () =>
      data.lojas
        .map((l) => Number(l.id))
        .filter((n) => Number.isInteger(n) && n > 0)
        .sort((a, b) => a - b)
        .join(','),
    [data.lojas]
  );

  useEffect(() => {
    if (!isMainAdmin) return;
    const ids = lojasIdsSignature
      ? lojasIdsSignature.split(',').map((s) => Number(s)).filter((n) => n > 0)
      : [];
    if (ids.length === 0) {
      setRepassesMap({});
      return;
    }
    let cancelled = false;
    fetchAllRepassesForStores(ids)
      .then((loaded) => {
        if (!cancelled) setRepassesMap(loaded);
      })
      .catch(() => {
        // Mantém estado atual em caso de oscilação de rede
      });
    void repairPreservedStoreRepassesIfNeeded();
    return () => {
      cancelled = true;
    };
  }, [isMainAdmin, lojasIdsSignature, repasseSyncTick]);

  // Inclui saídas determinísticas de repasses já pagos (ex.: Filial R$ 161,50 em 28/12/2026)
  // sem duplicar pagamentos já registrados em caixa_movimentacoes.
  const movimentacoes = useMemo(() => {
    const synced = buildSyncedStoreRepasseMovimentacoes({
      lojas: data.lojas,
      repassesMap,
      existingMovs: rawMovimentacoes,
    });
    if (synced.length === 0) return rawMovimentacoes;
    return [...rawMovimentacoes, ...synced].sort(
      (a, b) => (Date.parse(b.dataHora || '') || 0) - (Date.parse(a.dataHora || '') || 0)
    );
  }, [rawMovimentacoes, data.lojas, repassesMap]);

  // Resumo unificado por loja (mesmo valor, status e data do Fechamento Mensal ADM)
  const lojaRepasseSummaryMap = useMemo(() => {
    const map = new Map<number, StoreUnifiedRepasseSummary>();
    const activeTaxaPct = admPlatformRules.taxaLojaAppPct;
    for (const l of data.lojas) {
      const safeId = Number(l.id);
      if (!Number.isInteger(safeId) || safeId <= 0) continue;
      map.set(
        safeId,
        computeStoreUnifiedRepasseSummary({
          lojaId: safeId,
          pedidos: data.pedidos,
          repassesMap,
          taxaPct: activeTaxaPct,
        })
      );
    }
    return map;
  }, [data.lojas, data.pedidos, repassesMap, admPlatformRules.taxaLojaAppPct]);

  const unifiedTotalPagarLojistasCents = useMemo(() => {
    let sum = 0;
    for (const s of lojaRepasseSummaryMap.values()) {
      sum += s.pendingCents;
    }
    return sum;
  }, [lojaRepasseSummaryMap]);

  const caixaResetAtIso = useMemo(
    () => parseCaixaResetAtIso(data.configuracoes),
    [data.configuracoes]
  );
  const caixaResetAtMs = useMemo(
    () => parseCaixaResetAtMs(data.configuracoes),
    [data.configuracoes]
  );

  const activeCaixaPedidos = useMemo(() => {
    if (caixaResetAtMs <= 0) return data.pedidos;
    return data.pedidos.filter((p) => {
      const pMs = Date.parse(p.createdAt || '');
      return !Number.isFinite(pMs) || pMs > caixaResetAtMs;
    });
  }, [data.pedidos, caixaResetAtMs]);

  const lojasById = useMemo(() => {
    const map = new Map<number, Loja>();
    for (const l of data.lojas) map.set(l.id, l);
    return map;
  }, [data.lojas]);

  const refundedPedidoIds = useMemo(() => {
    const set = new Set<number>();
    for (const m of movimentacoes) {
      if (m.tipo === 'DEVOLUCAO_CLIENTE' && m.pedidoId) {
        set.add(m.pedidoId);
      }
    }
    return set;
  }, [movimentacoes]);

  // =========================================================================
  // CONTABILIDADE DO CAIXA (Entradas − Saídas − Devoluções = Saldo em Caixa)
  // =========================================================================
  const pedidosByIdAll = useMemo(() => {
    const map = new Map<number, Pedido>();
    for (const p of data.pedidos) {
      map.set(p.id, p);
    }
    return map;
  }, [data.pedidos]);

  const persistedEntradaPedidoIds = useMemo(() => {
    const set = new Set<number>();
    for (const m of movimentacoes) {
      if (
        (m.tipo === 'ENTRADA_PEDIDO' || m.tipo === 'A_RECEBER_ENTREGADOR') &&
        m.pedidoId
      ) {
        const linked = pedidosByIdAll.get(Number(m.pedidoId));
        if (
          linked &&
          linked.status === 'CANCELADO' &&
          !(m.tipo === 'ENTRADA_PEDIDO' && didPedidoReceiveOnlinePayment(linked))
        ) {
          continue;
        }
        set.add(Number(m.pedidoId));
      }
    }
    return set;
  }, [movimentacoes, pedidosByIdAll]);

  // Detecta devoluções já lançadas em pedidos cujo pagamento nunca foi concluído (para correção imediata do Caixa)
  const invalidUnpaidRefundMovs = useMemo(() => {
    const paidEntradaIds = new Set<number>();
    for (const m of movimentacoes) {
      if (m.tipo === 'ENTRADA_PEDIDO' && m.pedidoId) {
        paidEntradaIds.add(Number(m.pedidoId));
      }
    }
    return movimentacoes.filter((m) => {
      if (m.tipo !== 'DEVOLUCAO_CLIENTE') return false;
      const linked = m.pedidoId ? pedidosByIdAll.get(Number(m.pedidoId)) : undefined;
      if (!linked) {
        return !m.pedidoId || !paidEntradaIds.has(Number(m.pedidoId));
      }
      const elig = getPedidoRefundEligibility(linked);
      if (!elig.wasPaid) return true;
      if (linked.status === 'CANCELADO' && !elig.canRefund) return true;
      return false;
    });
  }, [movimentacoes, pedidosByIdAll]);

  const unmigratedPaidOrdersCount = useMemo(() => {
    let count = 0;
    for (const p of activeCaixaPedidos) {
      if (p.status === 'CANCELADO') continue;
      if (persistedEntradaPedidoIds.has(p.id)) continue;
      if (!isPedidoConfirmedPaid(p)) continue;
      if (getPedidoEffectiveTotalCents(p) <= 0) continue;
      count += 1;
    }
    return count;
  }, [activeCaixaPedidos, persistedEntradaPedidoIds]);

  const metrics = useMemo(() => {
    const snap = computeCaixaFinancialSnapshot({
      pedidos: data.pedidos,
      lojas: data.lojas,
      entregadores: data.entregadores,
      movimentacoes,
      resetAtMs: caixaResetAtMs,
    });

    let totalVendidoBrutoCents = 0;
    for (const p of activeCaixaPedidos) {
      if (!isPedidoRevenueRealized(p) || snap.refundedPedidoIds.has(p.id)) continue;
      totalVendidoBrutoCents += getPedidoEffectiveTotalCents(p);
    }

    const lojasDeltaCents =
      snap.totalPagarLojistasCents - unifiedTotalPagarLojistasCents;

    return {
      lucroHojeCents: snap.lucroHojeCents,
      lucroSemanaCents: snap.lucroSemanaCents,
      lucroMesCents: snap.lucroMesCents,
      lucroLiquidoTotalCents: snap.lucroLiquidoTotalCents,
      totalVendidoBrutoCents,
      totalTaxaAppCents: snap.totalTaxaAppCents,
      custoBonificacoesSaldosCents: -snap.ajusteLucroManualCents,
      totalPagarLojistasCents: unifiedTotalPagarLojistasCents,
      totalPagarEntregadoresCents: snap.totalPagarEntregadoresCents,
      totalSaldoDevedorLojasCents: snap.totalSaldoDevedorLojasCents,
      totalSaldoDevedorEntregadoresCents: snap.totalSaldoDevedorEntregadoresCents,
      totalSaldoDevedorCents: snap.totalSaldoDevedorCents,
      reservadoPedidosEmAndamentoCents: snap.reservadoPedidosEmAndamentoCents,
      reservadoDevolucoesPendentesCents: snap.reservadoDevolucoesPendentesCents,
      totalPagoSociosCents: snap.totalPagoSociosCents,
      saldoLiquidoLivreCaixaCents: snap.saldoLiquidoLivreCaixaCents + lojasDeltaCents,
      patrimonioLiquidoEsperadoCents: snap.patrimonioLiquidoEsperadoCents,
      reconciliacaoDiferencaCents: snap.reconciliacaoDiferencaCents + lojasDeltaCents,
      totalDevolucoesCents: snap.devolucoesCents,
      entradasCents: snap.entradasCents,
      aReceberEntregadorCents: snap.aReceberEntregadorCents,
      saidasCents: snap.saidasCents,
      saldoEmCaixaCents: snap.saldoEmCaixaCents,
    };
  }, [
    activeCaixaPedidos,
    data.pedidos,
    data.lojas,
    data.entregadores,
    movimentacoes,
    caixaResetAtMs,
    unifiedTotalPagarLojistasCents,
  ]);

  // Resumo de pagamento do cliente por Loja e por Entregador (para exibir + travar pagamento)
  const { lojaCustomerPayMap, driverCustomerPayMap } = useMemo(() => {
    const lojaMap = new Map<number, TargetCustomerPaySummary>();
    const driverMap = new Map<number, TargetCustomerPaySummary>();

    const empty = (): TargetCustomerPaySummary => ({
      totalClientePagoCents: 0,
      totalEmCaixaCents: 0,
      totalDinheiroEntregadorCents: 0,
      confirmedCount: 0,
      unconfirmedCount: 0,
      jaEntrouNoCaixa: false,
      somenteDinheiro: false,
      recentOrders: [],
    });

    const sortedPedidos = [...activeCaixaPedidos].sort(
      (a, b) => Date.parse(b.createdAt || '') - Date.parse(a.createdAt || '')
    );

    const record = (map: Map<number, TargetCustomerPaySummary>, keyId: number, p: Pedido) => {
      const cur = map.get(keyId) ?? empty();
      const confirmed = isPedidoConfirmedPaid(p);
      const totalCents = getPedidoEffectiveTotalCents(p);
      const inflowCents = getPedidoCaixaInflowCents(p);
      const cashDueCents = getPedidoCashDueCents(p);
      const isCashOnly = inflowCents === 0 && cashDueCents > 0;
      const entrouNoCaixa = confirmed && inflowCents > 0;

      if (confirmed) {
        cur.confirmedCount += 1;
        cur.totalClientePagoCents += totalCents;
        if (inflowCents > 0) {
          cur.totalEmCaixaCents += inflowCents;
        }
        if (cashDueCents > 0 && isPedidoDriverCashPending(p)) {
          cur.totalDinheiroEntregadorCents += cashDueCents;
        }
      } else {
        cur.unconfirmedCount += 1;
      }

      if (cur.recentOrders.length < 6) {
        cur.recentOrders.push({
          pedidoId: p.id,
          clienteNome: String(p.clienteNome || 'Cliente').trim() || 'Cliente',
          valorTotalCents: totalCents,
          formaPagamento: formatCaixaFormaFromPedido(p),
          confirmed,
          entrouNoCaixa,
          isCash: isCashOnly,
        });
      }

      cur.jaEntrouNoCaixa = cur.totalEmCaixaCents > 0;
      cur.somenteDinheiro =
        cur.confirmedCount > 0 &&
        cur.totalEmCaixaCents === 0 &&
        cur.totalDinheiroEntregadorCents > 0;
      map.set(keyId, cur);
    };

    for (const p of sortedPedidos) {
      if (p.status === 'CANCELADO') continue;
      record(lojaMap, p.lojaId, p);
      if (p.entregadorId) {
        record(driverMap, p.entregadorId, p);
      }
    }

    return { lojaCustomerPayMap: lojaMap, driverCustomerPayMap: driverMap };
  }, [activeCaixaPedidos]);

  // Last payment lookup per target
  const lastPayByLojaId = useMemo(() => {
    const map = new Map<number, CaixaMovimentacao>();
    for (const m of movimentacoes) {
      if (m.tipo === 'PAGAMENTO_LOJA' && m.alvoId && !map.has(m.alvoId)) {
        map.set(m.alvoId, m);
      }
    }
    return map;
  }, [movimentacoes]);

  const lastPayByDriverId = useMemo(() => {
    const map = new Map<number, CaixaMovimentacao>();
    for (const m of movimentacoes) {
      if (m.tipo === 'PAGAMENTO_ENTREGADOR' && m.alvoId && !map.has(m.alvoId)) {
        map.set(m.alvoId, m);
      }
    }
    return map;
  }, [movimentacoes]);

  // Driver deliveries + gorjetas summary
  const driverEarningsBreakdown = useMemo(() => {
    const map = new Map<number, { corridas: number; entregasCents: number; gorjetasCents: number }>();
    for (const p of activeCaixaPedidos) {
      if (!p.entregadorId || p.status === 'CANCELADO') continue;
      const cur = map.get(p.entregadorId) ?? { corridas: 0, entregasCents: 0, gorjetasCents: 0 };
      cur.corridas += 1;
      cur.entregasCents += Math.max(0, toCents(p.valorEntregador));
      cur.gorjetasCents += Math.max(0, toCents(p.gorjetaEntregador));
      map.set(p.entregadorId, cur);
    }
    return map;
  }, [activeCaixaPedidos]);

  // Cities available for Lojistas filter
  const cidadesLojas = useMemo(() => {
    const set = new Set<string>();
    for (const l of data.lojas) {
      const c = String(l.cidade ?? '').trim();
      if (c) set.add(c);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }, [data.lojas]);

  const filteredLojistas = useMemo(() => {
    const q = normStr(lojaSearch);
    const nowMs = caixaNowMs;
    return data.lojas
      .filter((l) => {
        const rep = lojaRepasseSummaryMap.get(Number(l.id));
        const aReceberCents = rep ? rep.pendingCents : 0;
        const pagoCents = rep ? rep.paidTotalCents : 0;
        const hasLastPay = Boolean(rep?.lastPaid || lastPayByLojaId.has(Number(l.id)));
        if (lojaStatusFilter === 'A_PAGAR' && aReceberCents <= 0) return false;
        if (lojaStatusFilter === 'PAGOS' && pagoCents <= 0 && !hasLastPay) {
          return false;
        }
        if (lojaCityFilter !== 'TODAS' && normStr(l.cidade) !== normStr(lojaCityFilter)) {
          return false;
        }
        if (q) {
          const hay = normStr(`${l.nome} #${l.id} ${l.cidade} ${l.email} ${l.chavePix}`);
          if (!hay.includes(q)) return false;
        }
        if (lojaPeriodFilter !== 'TODOS') {
          const lastPay = lastPayByLojaId.get(Number(l.id));
          const hasPedidoInPeriod = activeCaixaPedidos.some(
            (p) => Number(p.lojaId) === Number(l.id) && isInPeriod(p.createdAt, lojaPeriodFilter, nowMs)
          );
          const hasPayInPeriod = Boolean(
            (lastPay && isInPeriod(lastPay.dataHora, lojaPeriodFilter, nowMs)) ||
              (rep?.lastPaid?.paidAt && isInPeriod(rep.lastPaid.paidAt, lojaPeriodFilter, nowMs))
          );
          if (!hasPedidoInPeriod && !hasPayInPeriod) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const sa = lojaRepasseSummaryMap.get(Number(a.id))?.pendingCents ?? 0;
        const sb = lojaRepasseSummaryMap.get(Number(b.id))?.pendingCents ?? 0;
        if (sb !== sa) return sb - sa;
        const pa = lojaRepasseSummaryMap.get(Number(a.id))?.paidTotalCents ?? 0;
        const pb = lojaRepasseSummaryMap.get(Number(b.id))?.paidTotalCents ?? 0;
        return pb - pa;
      });
  }, [
    data.lojas,
    activeCaixaPedidos,
    lojaSearch,
    lojaStatusFilter,
    lojaCityFilter,
    lojaPeriodFilter,
    lastPayByLojaId,
    lojaRepasseSummaryMap,
    caixaNowMs,
  ]);

  const filteredLojistaPagamentos = useMemo(() => {
    const q = normStr(lojaSearch);
    const nowMs = caixaNowMs;
    return movimentacoes.filter((m) => {
      if (m.tipo !== 'PAGAMENTO_LOJA') return false;
      if (lojaCityFilter !== 'TODAS' && normStr(m.cidade) !== normStr(lojaCityFilter)) {
        return false;
      }
      if (!isInPeriod(m.dataHora, lojaPeriodFilter, nowMs)) return false;
      if (q) {
        const hay = normStr(`${m.paraQuem} ${m.cidade} ${m.motivo} ${m.formaPagamento}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [movimentacoes, lojaSearch, lojaCityFilter, lojaPeriodFilter, caixaNowMs]);

  const filteredEntregadores = useMemo(() => {
    const q = normStr(driverSearch);
    const nowMs = caixaNowMs;
    return data.entregadores
      .filter((e) => {
        const aReceberCents = Math.max(0, toCents(e.saldoReceber));
        const pagoCents = Math.max(0, toCents(e.totalPago));
        if (driverStatusFilter === 'A_PAGAR' && aReceberCents <= 0) return false;
        if (driverStatusFilter === 'PAGOS' && pagoCents <= 0 && !lastPayByDriverId.has(e.id)) {
          return false;
        }
        if (q) {
          const hay = normStr(`${e.nome} ${e.cidade} ${e.email} ${e.pix} ${e.telefone}`);
          if (!hay.includes(q)) return false;
        }
        if (driverPeriodFilter !== 'TODOS') {
          const lastPay = lastPayByDriverId.get(e.id);
          const hasPedidoInPeriod = activeCaixaPedidos.some(
            (p) => p.entregadorId === e.id && isInPeriod(p.createdAt, driverPeriodFilter, nowMs)
          );
          const hasPayInPeriod = Boolean(
            lastPay && isInPeriod(lastPay.dataHora, driverPeriodFilter, nowMs)
          );
          if (!hasPedidoInPeriod && !hasPayInPeriod) return false;
        }
        return true;
      })
      .sort((a, b) => toCents(b.saldoReceber) - toCents(a.saldoReceber));
  }, [
    data.entregadores,
    activeCaixaPedidos,
    driverSearch,
    driverStatusFilter,
    driverPeriodFilter,
    lastPayByDriverId,
    caixaNowMs,
  ]);

  const filteredDriverPagamentos = useMemo(() => {
    const q = normStr(driverSearch);
    const nowMs = caixaNowMs;
    return movimentacoes.filter((m) => {
      if (m.tipo !== 'PAGAMENTO_ENTREGADOR') return false;
      if (!isInPeriod(m.dataHora, driverPeriodFilter, nowMs)) return false;
      if (q) {
        const hay = normStr(`${m.paraQuem} ${m.motivo} ${m.formaPagamento}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [movimentacoes, driverSearch, driverPeriodFilter, caixaNowMs]);

  // Devoluções list (NUNCA pede devolução para pedidos sem pagamento concluído)
  const pedidosDevolucao = useMemo(() => {
    const q = normStr(devolucaoSearch);
    return activeCaixaPedidos
      .filter((p) => {
        const alreadyRefunded =
          refundedPedidoIds.has(p.id) ||
          p.status === 'REEMBOLSADO' ||
          Boolean(p.reembolsoId);
        const elig = getPedidoRefundEligibility(p, alreadyRefunded);
        const isPending = !alreadyRefunded && elig.isPendingRefund;
        if (devolucaoFilter === 'PENDENTES' && !isPending) return false;
        if (devolucaoFilter === 'DEVOLVIDOS' && !alreadyRefunded) return false;
        if (devolucaoFilter === 'TODOS' && !alreadyRefunded && !elig.canRefund) {
          // Oculta pedidos não pagos da lista de devolução para evitar devolução por engano
          return false;
        }
        if (q) {
          const lojaNome = lojasById.get(p.lojaId)?.nome ?? '';
          const motivo = resolveRefundReasonLabel(p);
          const hay = normStr(`#${p.id} ${p.clienteNome} ${lojaNome} ${p.status} ${motivo}`);
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => Date.parse(a.updatedAt || a.createdAt) - Date.parse(b.updatedAt || b.createdAt));
  }, [activeCaixaPedidos, devolucaoFilter, devolucaoSearch, refundedPedidoIds, lojasById]);

  const { pendingDevolucoesCount, pendingDevolucoesTotalCents } = useMemo(() => {
    let count = 0;
    let totalCents = 0;
    for (const p of activeCaixaPedidos) {
      const alreadyRefunded =
        refundedPedidoIds.has(p.id) ||
        p.status === 'REEMBOLSADO' ||
        Boolean(p.reembolsoId);
      if (alreadyRefunded) continue;
      const elig = getPedidoRefundEligibility(p, false);
      if (!elig.isPendingRefund) continue;
      count += 1;
      totalCents += Math.max(0, elig.refundableCents);
    }
    return { pendingDevolucoesCount: count, pendingDevolucoesTotalCents: totalCents };
  }, [activeCaixaPedidos, refundedPedidoIds]);

  const pendingDevolucoesCardCents =
    pendingDevolucoesTotalCents > 0
      ? pendingDevolucoesTotalCents
      : metrics.reservadoDevolucoesPendentesCents;
  const hasPendingDevolucoes =
    pendingDevolucoesCardCents > 0 || pendingDevolucoesCount > 0;

  const handleSyncMpRefunds = async (silent: boolean) => {
    if (!isMainAdmin || syncingMpRefunds) return;
    setSyncingMpRefunds(true);
    try {
      const res = await apiFetch<{
        checkedCount: number;
        syncedCount: number;
        syncedPedidoIds: number[];
        errors: string[];
      }>('/api/adm/pedidos/sync-mp-reembolsos', {
        method: 'POST',
      });
      if (res && res.syncedCount > 0) {
        await runAdmCall(async () => res, '');
        onNotify(
          'ok',
          `Sincronizado com o Mercado Pago: ${res.syncedCount} pedido(s) (${res.syncedPedidoIds
            .map((id) => `#${id}`)
            .join(', ')}) atualizado(s) para Reembolsado.`
        );
      } else if (!silent) {
        onNotify(
          'ok',
          res && res.checkedCount > 0
            ? `Sincronização concluída (${res.checkedCount} pagamento(s) verificado(s) no Mercado Pago). Nenhum reembolso pendente de baixa.`
            : 'Nenhum pagamento online pendente para sincronizar com o Mercado Pago.'
        );
      }
    } catch (err: unknown) {
      if (!silent) {
        onNotify(
          'err',
          err instanceof Error
            ? err.message
            : 'Erro ao sincronizar reembolsos com o Mercado Pago.'
        );
      }
    } finally {
      setSyncingMpRefunds(false);
    }
  };

  // Sincroniza automaticamente devoluções pendentes com o Mercado Pago ao abrir o Caixa/Devoluções
  useEffect(() => {
    if (!isMainAdmin) return;
    if (!hasPendingDevolucoes && subTab !== 'DEVOLUCOES') return;
    const now = Date.now();
    if (now - lastAutoMpSyncRef.current < 60_000) return;
    lastAutoMpSyncRef.current = now;
    void handleSyncMpRefunds(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMainAdmin, hasPendingDevolucoes, subTab]);

  const handleRealMpRefundNow = async (pedido: Pedido) => {
    if (!isMainAdmin) return;
    setMpRefundingPedidoId(pedido.id);
    setMpRefundErrorByPedido((prev) => ({ ...prev, [pedido.id]: '' }));
    try {
      const res = await runAdmCall(
        () =>
          apiFetch<{
            pedido: Pedido;
            refundId: string;
            refundedAmount: string;
            isSimulation: boolean;
            alreadyRefunded?: boolean;
          }>(`/api/adm/pedidos/${pedido.id}/cancelar-reembolsar`, {
            method: 'POST',
            body: JSON.stringify({
              admNome,
              motivo: resolveRefundReasonLabel(pedido),
            }),
          }),
        ''
      );
      if (res) {
        setMpConfirmRefundId(null);
        onNotify(
          'ok',
          res.alreadyRefunded
            ? `Pedido #${pedido.id} já estava reembolsado no Mercado Pago (${formatBRL(res.refundedAmount)}) — status sincronizado para Reembolsado · ID: ${res.refundId}`
            : `Reembolso do pedido #${pedido.id} confirmado (${formatBRL(res.refundedAmount)}) · ID: ${res.refundId}${
                res.isSimulation ? ' [SIMULAÇÃO]' : ''
              }`
        );
      } else {
        setMpRefundErrorByPedido((prev) => ({
          ...prev,
          [pedido.id]:
            'Não foi possível confirmar o reembolso no Mercado Pago. Confira o aviso no topo e tente novamente.',
        }));
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Erro ao solicitar reembolso real no Mercado Pago.';
      setMpRefundErrorByPedido((prev) => ({ ...prev, [pedido.id]: msg }));
      onNotify('err', msg);
    } finally {
      setMpRefundingPedidoId(null);
    }
  };

  // Unified Extrato (Entradas de pedidos deduplicadas + Movimentações do Caixa)
  const extratoRows = useMemo<UnifiedExtratoRow[]>(() => {
    const rows: UnifiedExtratoRow[] = [];

    // 1. Movimentações já persistidas no Caixa
    for (const m of movimentacoes) {
      const isCashAReceber = m.tipo === 'A_RECEBER_ENTREGADOR';
      const tipoLabel = formatCaixaMovimentacaoTipoLabel(m.tipo);
      const isBonusCompromisso =
        m.tipo === 'BONUS_SALDO_LOJA' || m.tipo === 'BONUS_SALDO_ENTREGADOR';
      const isEstornoCompromisso =
        m.tipo === 'AJUSTE_SALDO_LOJA' || m.tipo === 'AJUSTE_SALDO_ENTREGADOR';
      const clienteInfo =
        m.clienteNome && m.valorClientePago
          ? `Cliente ${m.clienteNome} pagou ${formatBRL(m.valorClientePago)}`
          : isBonusCompromisso
          ? 'Contabilizado no saldo a receber e abatido do Lucro do App (sai do Caixa físico ao pagar o Pix)'
          : isEstornoCompromisso
          ? 'Ajustado no saldo a receber e recomposto no Lucro do App'
          : m.tipo === 'BONUS_SALDO_CLIENTE'
          ? 'Abatido imediatamente do Caixa e do Lucro do App'
          : m.tipo === 'AJUSTE_SALDO_CLIENTE'
          ? 'Estornado ao Caixa e recomposto no Lucro do App'
          : undefined;
      rows.push({
        id: m.id,
        dataHora: m.dataHora,
        tipoLabel,
        direcao: isCashAReceber ? 'A_RECEBER' : m.direcao,
        quemFez: m.quemFez || 'ADM',
        paraQuem: m.paraQuem,
        formaPagamento: m.formaPagamento,
        motivo: m.motivo,
        clienteInfo,
        valorCents: Math.max(0, toCents(m.valor)),
        pedidoId: m.pedidoId ?? extractPedidoIdFromText(m.motivo),
      });
    }

    // 2. Pedidos pagos após a última limpeza ainda não migrados (sem duplicar com movimentacoes)
    for (const p of activeCaixaPedidos) {
      if (persistedEntradaPedidoIds.has(p.id)) continue;
      if (!isPedidoConfirmedPaid(p)) continue;
      const inflowCents = getPedidoCaixaInflowCents(p);
      const driverCashPending = isPedidoDriverCashPending(p);
      if (inflowCents <= 0 && !driverCashPending) continue;
      const brutoCents = getPedidoEffectiveTotalCents(p);
      const lojaNome = lojasById.get(p.lojaId)?.nome || `Loja #${p.lojaId}`;
      const isCashAReceber = inflowCents === 0 && driverCashPending;
      const rowCents = isCashAReceber ? getPedidoCashDueCents(p) : inflowCents;
      const clienteNome = p.clienteNome || 'Cliente';
      rows.push({
        id: `pedido-${p.id}`,
        dataHora: p.createdAt,
        tipoLabel: isCashAReceber ? 'A receber do entregador' : 'Entrada (Pedido Pago)',
        direcao: isCashAReceber ? 'A_RECEBER' : 'ENTRADA',
        quemFez: clienteNome,
        paraQuem: isCashAReceber ? `Entregador / ${lojaNome}` : `Caixa BTMFood / ${lojaNome}`,
        formaPagamento: formatCaixaFormaFromPedido(p),
        motivo: isCashAReceber
          ? `A receber do entregador - Pedido #${p.id} - Cliente ${clienteNome} - ${formatBRL(rowCents / 100)}`
          : `Entrada - Pedido #${p.id} - Cliente ${clienteNome} - ${formatBRL(rowCents / 100)}`,
        clienteInfo: `Cliente ${clienteNome} pagou ${formatBRL(brutoCents / 100)}`,
        valorCents: rowCents,
        pedidoId: p.id,
      });
    }

    rows.sort((a, b) => Date.parse(b.dataHora || '') - Date.parse(a.dataHora || ''));

    const q = normStr(extratoSearch);
    const nowMs = caixaNowMs;
    return rows.filter((r) => {
      if (extratoDirFilter !== 'TODOS' && r.direcao !== extratoDirFilter) return false;
      if (!isInPeriod(r.dataHora, extratoPeriodFilter, nowMs)) return false;
      if (q) {
        const hay = normStr(
          `${r.tipoLabel} ${r.quemFez} ${r.paraQuem} ${r.formaPagamento} ${r.motivo} ${r.clienteInfo ?? ''}`
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    activeCaixaPedidos,
    movimentacoes,
    persistedEntradaPedidoIds,
    lojasById,
    extratoDirFilter,
    extratoPeriodFilter,
    extratoSearch,
    caixaNowMs,
  ]);

  const handleMigrarEntradasAntigas = async () => {
    const res = await runAdmCall(
      () =>
        apiFetch<{ ok: boolean; migrados: number; totalMigrado: string }>(
          '/api/adm/caixa/migrar-entradas',
          {
            method: 'POST',
            body: JSON.stringify({ admNome }),
          }
        )
    );
    if (res) {
      if (res.migrados > 0) {
        onNotify(
          'ok',
          `${res.migrados} pedido(s) antigo(s) migrado(s) para Entradas do Caixa (${formatBRL(res.totalMigrado)})!`
        );
      } else {
        onNotify('ok', 'Todos os pedidos pagos já estão registrados como Entradas no Caixa.');
      }
    }
  };

  const openPayModal = (
    tipo: 'LOJA' | 'ENTREGADOR',
    target: {
      id: number;
      nome: string;
      cidade?: string;
      chavePix?: string;
      pix?: string;
      saldoReceber: string;
    }
  ) => {
    const saldoCents = Math.max(0, toCents(target.saldoReceber));
    const maxPayableCents = Math.max(0, Math.min(saldoCents, metrics.saldoEmCaixaCents));
    setPayModal({
      tipo,
      id: target.id,
      nome: target.nome,
      cidade: target.cidade,
      chavePix: normalizeValidPixKey(target.chavePix ?? target.pix ?? ''),
      saldoReceberCents: saldoCents,
    });
    const suggested =
      tipo === 'LOJA'
        ? saldoCents
        : maxPayableCents > 0
          ? maxPayableCents
          : saldoCents;
    setPayValorInput((suggested / 100).toFixed(2).replace('.', ','));
    setPayForma('Pix');
    setPayMotivo(
      tipo === 'LOJA'
        ? `Saída - Repasse Lojista (${target.nome})`
        : `Saída - Repasse Entregador (${target.nome})`
    );
    setPayPinInput('');
  };

  const payInFlightRef = useRef(false);
  const refundInFlightRef = useRef(false);
  const reverseRefundInFlightRef = useRef(false);
  const receiveDebtInFlightRef = useRef(false);

  const openReceiveDebtModal = (
    tipo: 'LOJA' | 'ENTREGADOR',
    target: {
      id: number;
      nome: string;
      cidade?: string;
      saldoDevedor?: string;
    }
  ) => {
    const devCents = Math.max(0, toCents(target.saldoDevedor));
    setReceiveDebtModal({
      tipo,
      id: target.id,
      nome: target.nome,
      cidade: target.cidade,
      saldoDevedorCents: devCents,
    });
    setReceiveDebtValorInput((devCents / 100).toFixed(2).replace('.', ','));
    setReceiveDebtForma('Pix');
    setReceiveDebtMotivo(
      tipo === 'LOJA'
        ? `Recebimento de débito - Lojista (${target.nome})`
        : `Recebimento de débito - Entregador (${target.nome})`
    );
    setReceiveDebtPinInput('');
  };

  const handleConfirmReceiveDebt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!receiveDebtModal || receiveDebtInFlightRef.current) return;
    const parsedValor = Number(receiveDebtValorInput.replace(/\./g, '').replace(',', '.').trim());
    if (!Number.isFinite(parsedValor) || parsedValor <= 0) {
      onNotify('err', 'Informe um valor válido maior que zero.');
      return;
    }
    const cleanPin = receiveDebtPinInput.replace(/\D/g, '');
    if (cleanPin.length !== 4) {
      onNotify('err', 'Digite o PIN de 4 dígitos para confirmar o recebimento.');
      return;
    }
    receiveDebtInFlightRef.current = true;
    try {
      const ok = await runAdmCall(
        () =>
          apiFetch('/api/adm/caixa/receber-debito', {
            method: 'POST',
            body: JSON.stringify({
              tipo: receiveDebtModal.tipo,
              id: receiveDebtModal.id,
              valor: parsedValor,
              formaPagamento: receiveDebtForma,
              motivo: receiveDebtMotivo.trim(),
              admNome,
              pin: cleanPin,
            }),
          }),
        `Recebimento de ${formatBRL(parsedValor)} via ${receiveDebtForma} lançado como ENTRADA no Caixa!`
      );
      if (ok) {
        setReceiveDebtPinInput('');
        setReceiveDebtModal(null);
      }
    } finally {
      receiveDebtInFlightRef.current = false;
    }
  };

  const handleConfirmPay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payModal || payInFlightRef.current) return;
    const cleanPin = payPinInput.replace(/\D/g, '');
    if (cleanPin.length !== 4) {
      onNotify('err', 'Digite o PIN de 4 dígitos para confirmar o pagamento.');
      return;
    }

    if (payModal.tipo === 'LOJA') {
      if (payModal.saldoReceberCents <= 0) {
        onNotify('err', 'Este repasse já foi pago e não há novo saldo pendente.');
        setPayModal(null);
        return;
      }
      payInFlightRef.current = true;
      try {
        const result = await runAdmCall(
          () =>
            payStoreRepasseUnified({
              lojaId: payModal.id,
              lojaNome: payModal.nome,
              cidade: payModal.cidade,
              formaPagamento: payForma,
              motivo: payMotivo.trim(),
              admNome,
              taxaPct: admPlatformRules.taxaLojaAppPct,
              pin: cleanPin,
              requirePin: true,
            })
        );
        if (result) {
          setRepassesMap((prev) => {
            const next = { ...prev };
            for (const rec of result.savedRecords) {
              next[buildRepasseRecordKey(rec.year, rec.month, rec.lojaId)] = rec;
            }
            return next;
          });
          onRepasseChanged?.();
          onNotify(
            'ok',
            `Repasse de ${formatBRL(result.totalPaidCents / 100)} para ${payModal.nome} via ${payForma} registrado como PAGO e sincronizado com Fechamento Mensal e Loja!`
          );
          setPayPinInput('');
          setPayModal(null);
        }
      } finally {
        payInFlightRef.current = false;
      }
      return;
    }

    const parsedValor = Number(payValorInput.replace(/\./g, '').replace(',', '.').trim());
    if (!Number.isFinite(parsedValor) || parsedValor <= 0) {
      onNotify('err', 'Informe um valor válido maior que zero.');
      return;
    }
    payInFlightRef.current = true;
    try {
      const ok = await runAdmCall(
        () =>
          apiFetch('/api/adm/caixa/pagar', {
            method: 'POST',
            body: JSON.stringify({
              tipo: payModal.tipo,
              id: payModal.id,
              valor: parsedValor,
              formaPagamento: payForma,
              motivo: payMotivo.trim(),
              admNome,
              pin: cleanPin,
            }),
          }),
        `Pagamento de ${formatBRL(parsedValor)} via ${payForma} registrado como PAGO!`
      );
      if (ok) {
        setPayPinInput('');
        setPayModal(null);
      }
    } finally {
      payInFlightRef.current = false;
    }
  };

  const openRefundModal = (pedido: Pedido) => {
    const elig = getPedidoRefundEligibility(pedido);
    if (!elig.canRefund || elig.refundableCents <= 0) {
      onNotify(
        'err',
        elig.blockedReason ||
          'Este pedido não teve pagamento concluído pelo cliente e não pode gerar devolução.'
      );
      return;
    }
    setRefundModalPedido(pedido);
    setRefundValorInput((elig.refundableCents / 100).toFixed(2).replace('.', ','));
    setRefundForma('Pix');
    setRefundMotivo('');
    setRefundPinInput('');
  };

  const handleConfirmRefund = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!refundModalPedido || refundInFlightRef.current) return;
    const elig = getPedidoRefundEligibility(refundModalPedido);
    if (!elig.canRefund || elig.refundableCents <= 0) {
      onNotify(
        'err',
        elig.blockedReason ||
          'Este pedido não teve pagamento concluído pelo cliente e não pode gerar devolução.'
      );
      setRefundModalPedido(null);
      return;
    }
    const parsedValor = Number(refundValorInput.replace(/\./g, '').replace(',', '.').trim());
    if (!Number.isFinite(parsedValor) || parsedValor <= 0) {
      onNotify('err', 'Informe um valor de devolução maior que zero.');
      return;
    }
    if (toCents(parsedValor) > elig.refundableCents) {
      onNotify(
        'err',
        `O valor máximo elegível para devolução neste pedido é ${formatBRL(elig.refundableCents / 100)}.`
      );
      return;
    }
    if (refundMotivo.trim().length < 3) {
      onNotify('err', 'Informe o motivo da devolução para o cliente.');
      return;
    }
    const cleanPin = refundPinInput.replace(/\D/g, '');
    if (cleanPin.length !== 4) {
      onNotify('err', 'Digite o PIN de 4 dígitos para confirmar a devolução.');
      return;
    }
    refundInFlightRef.current = true;
    try {
      const ok = await runAdmCall(
        () =>
          apiFetch('/api/adm/caixa/devolver-cliente', {
            method: 'POST',
            body: JSON.stringify({
              pedidoId: refundModalPedido.id,
              valor: parsedValor,
              formaDevolucao: refundForma,
              motivo: refundMotivo.trim(),
              admNome,
              pin: cleanPin,
            }),
          }),
        `Devolução de ${formatBRL(parsedValor)} (${refundForma}) registrada e abatida do lojista e entregador!`
      );
      if (ok) {
        setRefundPinInput('');
        setRefundModalPedido(null);
      }
    } finally {
      refundInFlightRef.current = false;
    }
  };

  const handleConfirmReverseInvalidRefund = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reverseRefundModal || reverseRefundInFlightRef.current) return;
    const cleanPin = reverseRefundPinInput.replace(/\D/g, '');
    if (cleanPin.length !== 4) {
      onNotify('err', 'Digite o PIN de 4 dígitos para remover esta devolução indevida.');
      return;
    }
    reverseRefundInFlightRef.current = true;
    try {
      const valorLabel = formatBRL(reverseRefundModal.valor);
      const ok = await runAdmCall(
        () =>
          apiFetch('/api/adm/caixa/estornar-devolucao-indevida', {
            method: 'POST',
            body: JSON.stringify({
              movId: reverseRefundModal.id,
              pedidoId: reverseRefundModal.pedidoId ?? undefined,
              admNome,
              pin: cleanPin,
            }),
          }),
        `Devolução indevida de ${valorLabel} removida! Saldo do Caixa restaurado.`
      );
      if (ok) {
        setReverseRefundPinInput('');
        setReverseRefundModal(null);
      }
    } finally {
      reverseRefundInFlightRef.current = false;
    }
  };

  const handleChangeCaixaPin = async (e: React.FormEvent) => {
    e.preventDefault();
    const cur = pinAtualInput.replace(/\D/g, '');
    const next = pinNovoInput.replace(/\D/g, '');
    const conf = pinConfirmInput.replace(/\D/g, '');
    if (caixaPinConfigured && cur.length !== 4) {
      onNotify('err', 'Informe o PIN atual de 4 dígitos.');
      return;
    }
    if (next.length !== 4) {
      onNotify('err', 'O novo PIN deve conter exatamente 4 dígitos numéricos.');
      return;
    }
    if (next !== conf) {
      onNotify('err', 'A confirmação do novo PIN não confere.');
      return;
    }
    const ok = await runAdmCall(
      () =>
        apiFetch('/api/adm/caixa/pin', {
          method: 'POST',
          body: JSON.stringify({
            currentPin: cur,
            newPin: next,
            confirmPin: conf,
            admNome,
          }),
        }),
      caixaPinConfigured
        ? 'PIN de pagamento do Caixa alterado com sucesso!'
        : 'PIN de pagamento do Caixa cadastrado com sucesso!'
    );
    if (ok) {
      setCaixaPinConfigured(true);
      setPinAtualInput('');
      setPinNovoInput('');
      setPinConfirmInput('');
    }
  };

  const handleSaveAjusteGeral = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanConfig: CaixaAjusteFinanceiroConfig = {
      taxaEntregaPadrao: Math.max(0, Math.round(ajusteForm.taxaEntregaPadrao * 100) / 100),
      valorMinimoPedido: Math.max(0, Math.round(ajusteForm.valorMinimoPedido * 100) / 100),
      taxaCancelamento: Math.max(0, Math.round(ajusteForm.taxaCancelamento * 100) / 100),
      formasPagamentoAceitas: {
        pix: Boolean(ajusteForm.formasPagamentoAceitas.pix),
        cartao: Boolean(ajusteForm.formasPagamentoAceitas.cartao),
        dinheiro: Boolean(ajusteForm.formasPagamentoAceitas.dinheiro),
        saldo: Boolean(ajusteForm.formasPagamentoAceitas.saldo),
      },
      repasseModo: ajusteForm.repasseModo === 'AUTOMATICO' ? 'AUTOMATICO' : 'MANUAL',
      repassePrazoDias: Math.max(1, Math.min(60, Math.round(ajusteForm.repassePrazoDias || 7))),
    };
    await runAdmCall(
      () =>
        apiFetch('/api/configuracoes', {
          method: 'POST',
          body: JSON.stringify({
            items: [
              {
                chave: CAIXA_AJUSTE_FINANCEIRO_CONFIG_KEY,
                valor: JSON.stringify(cleanConfig),
              },
            ],
          }),
        }),
      'Ajustes financeiros salvos com sucesso!'
    );
  };

  const handleSaveCoverageKm = async (e: React.FormEvent) => {
    e.preventDefault();
    const entKm = Number(raioEntregadorKmInput.replace(',', '.').trim());
    const cobKm = Number(coberturaEntregaKmInput.replace(',', '.').trim());
    const bikeKm = normalizeVehicleCoverageKm(veiculoKmBicicletaInput);
    const motoKm = normalizeVehicleCoverageKm(veiculoKmMotoInput);
    if (!Number.isFinite(entKm) || entKm < 1 || entKm > 100) {
      onNotify('err', 'Informe uma distância válida para o entregador entre 1 e 100 km.');
      return;
    }
    if (!Number.isFinite(cobKm) || cobKm < 1 || cobKm > 100) {
      onNotify('err', 'Informe uma distância de cobertura válida entre 1 e 100 km.');
      return;
    }
    if (bikeKm === null || motoKm === null) {
      onNotify(
        'err',
        'Informe um alcance válido entre 0,5 e 100 km para Bicicleta e Moto.'
      );
      return;
    }
    const cleanPin = coveragePinInput.replace(/\D/g, '').trim();
    if (!/^\d{4}$/.test(cleanPin)) {
      onNotify('err', 'Informe o PIN ADM de 4 dígitos para salvar a distância de cobertura.');
      return;
    }
    const roundedEnt = Math.round(entKm * 10) / 10;
    const roundedCob = Math.round(cobKm * 10) / 10;
    const saved = await runAdmCall(
      () =>
        apiFetch('/api/configuracoes', {
          method: 'POST',
          body: JSON.stringify({
            pin: cleanPin,
            items: [
              {
                chave: 'raio_entregador_km',
                valor: String(roundedEnt),
              },
              {
                chave: 'cobertura_entrega_km',
                valor: String(roundedCob),
              },
              {
                chave: 'veiculo_km_bicicleta',
                valor: String(bikeKm),
              },
              {
                chave: 'veiculo_km_moto',
                valor: String(motoKm),
              },
            ],
          }),
        }),
      `Cobertura atualizada: teto ${roundedEnt} km · radar ${roundedCob} km · Bicicleta ${bikeKm} km · Moto ${motoKm} km.`
    );
    if (saved) {
      setCoveragePinInput('');
    }
  };

  const handleLimparSaldos = async (e: React.FormEvent) => {
    e.preventDefault();
    if (resetConfirmText.trim().toUpperCase() !== 'ZERAR') {
      onNotify('err', 'Digite ZERAR no campo de confirmação para limpar os saldos.');
      return;
    }
    const cleanPin = resetPinInput.replace(/\D/g, '').trim();
    if (!/^\d{4}$/.test(cleanPin)) {
      onNotify('err', 'Informe o PIN de 4 dígitos do Caixa para confirmar.');
      return;
    }
    const res = await runAdmCall(
      () =>
        apiFetch<{
          ok: boolean;
          lojasZeradas: number;
          entregadoresZerados: number;
          clientesZerados: number;
        }>('/api/adm/caixa/limpar-saldos', {
          method: 'POST',
          body: JSON.stringify({
            pin: cleanPin,
            confirmacao: resetConfirmText.trim().toUpperCase(),
            zerarClientes: resetZerarClientes,
            admNome,
          }),
        }),
      'Saldos zerados com sucesso! Tudo pronto para começar do zero.'
    );
    if (res) {
      setResetConfirmText('');
      setResetPinInput('');
      setResetZerarClientes(false);
      setSubTab('RESUMO');
    }
  };

  const totalClientesCreditosCents = useMemo(
    () =>
      data.clientes.reduce((sum, c) => {
        const rawSaldo =
          c.saldoBTM !== undefined && Number.isFinite(Number(c.saldoBTM))
            ? c.saldoBTM
            : c.saldoCreditos;
        return sum + Math.max(0, toCents(rawSaldo));
      }, 0),
    [data.clientes]
  );

  // Auditoria contábil completa para a aba Planilha & Fórmulas (Prova dos 9 — Zero Prejuízo)
  const financialAudit = useMemo(() => {
    const totalSaldoDevedorLojasCents = metrics.totalSaldoDevedorLojasCents;
    const totalSaldoDevedorEntregadoresCents = metrics.totalSaldoDevedorEntregadoresCents;
    const totalSaldoDevedorCents = metrics.totalSaldoDevedorCents;
    const totalCompromissosPagarCents =
      metrics.totalPagarLojistasCents +
      metrics.totalPagarEntregadoresCents +
      metrics.reservadoPedidosEmAndamentoCents +
      metrics.reservadoDevolucoesPendentesCents;
    const saldoLiquidoLivreCaixaCents = metrics.saldoLiquidoLivreCaixaCents;

    const rows = [...activeCaixaPedidos]
      .filter((p) => isPedidoRevenueRealized(p) && !refundedPedidoIds.has(p.id))
      .sort((a, b) => Date.parse(b.createdAt || '') - Date.parse(a.createdAt || ''))
      .map((p) => {
        const audit = auditOrderFinancialSplit(p);
        const lojaNome = lojasById.get(p.lojaId)?.nome || `Loja #${p.lojaId}`;
        return {
          pedido: p,
          lojaNome,
          forma: formatCaixaFormaFromPedido(p),
          subtotalCents: Math.max(0, toCents(p.subtotal)),
          freteCents: Math.max(0, toCents(p.taxaEntrega)),
          cupomCents: Math.max(0, toCents(p.descontoCupom)),
          audit,
        };
      });

    const divergentRows = rows.filter((r) => !r.audit.ok);
    const auditedOkCount = rows.length - divergentRows.length;

    const q = normStr(planilhaSearch);
    const filteredRows = rows.filter((r) => {
      if (planilhaOnlyDivergent && r.audit.ok) return false;
      if (q) {
        const hay = normStr(
          `#${r.pedido.id} ${r.lojaNome} ${r.pedido.clienteNome} ${r.forma} ${r.pedido.status}`
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const totals = filteredRows.reduce(
      (acc, r) => {
        acc.subtotalCents += r.subtotalCents;
        acc.freteCents += r.freteCents;
        acc.cupomCents += r.cupomCents;
        acc.totalClienteCents += r.audit.totalClienteCents;
        acc.valorLojaCents += r.audit.valorLojaCents;
        acc.valorEntregadorCents += r.audit.valorEntregadorCents;
        acc.gorjetaCents += r.audit.gorjetaCents;
        acc.valorAppCents += r.audit.valorAppCents;
        return acc;
      },
      {
        subtotalCents: 0,
        freteCents: 0,
        cupomCents: 0,
        totalClienteCents: 0,
        valorLojaCents: 0,
        valorEntregadorCents: 0,
        gorjetaCents: 0,
        valorAppCents: 0,
      }
    );

    return {
      totalSaldoDevedorLojasCents,
      totalSaldoDevedorEntregadoresCents,
      totalSaldoDevedorCents,
      totalCompromissosPagarCents,
      reservadoPedidosEmAndamentoCents: metrics.reservadoPedidosEmAndamentoCents,
      reservadoDevolucoesPendentesCents: metrics.reservadoDevolucoesPendentesCents,
      totalPagoSociosCents: metrics.totalPagoSociosCents,
      saldoLiquidoLivreCaixaCents,
      patrimonioLiquidoEsperadoCents: metrics.patrimonioLiquidoEsperadoCents,
      reconciliacaoDiferencaCents: metrics.reconciliacaoDiferencaCents,
      allRowsCount: rows.length,
      auditedOkCount,
      divergentRows,
      filteredRows,
      totals,
    };
  }, [
    activeCaixaPedidos,
    lojasById,
    metrics,
    refundedPedidoIds,
    planilhaSearch,
    planilhaOnlyDivergent,
  ]);

  const handleExportPlanilhaCsv = () => {
    const csvCell = (val: string | number) => {
      const s = String(val ?? '').replace(/"/g, '""');
      return `"${s}"`;
    };
    const fmtNum = (cents: number) => fromCents(cents).toFixed(2).replace('.', ',');
    const headers = [
      'Pedido',
      'Data/Hora',
      'Loja',
      'Cliente',
      'Status',
      'Pagamento',
      'Entrega',
      'Subtotal (R$)',
      'Frete (R$)',
      'Cupom (R$)',
      'Total Cliente (R$)',
      'Repasse Loja (R$)',
      'Repasse Entregador (R$)',
      'Gorjeta (R$)',
      'Taxa BTM (R$)',
      'Diferenca (R$)',
      'Conferencia',
    ];
    const lines = [headers.map(csvCell).join(';')];
    for (const r of financialAudit.filteredRows) {
      lines.push(
        [
          `#${r.pedido.id}`,
          formatDateTime(r.pedido.createdAt),
          r.lojaNome,
          r.pedido.clienteNome || 'Cliente',
          formatOrderStatusLabel(r.pedido.status, r.pedido),
          r.forma,
          r.pedido.tipoEntrega === 'RETIRADA'
            ? 'Retirada'
            : r.pedido.entregadorOrigem === 'PROPRIO'
            ? 'Entregador Loja'
            : 'Entregador App',
          fmtNum(r.subtotalCents),
          fmtNum(r.freteCents),
          fmtNum(r.cupomCents),
          fmtNum(r.audit.totalClienteCents),
          fmtNum(r.audit.valorLojaCents),
          fmtNum(r.audit.valorEntregadorCents),
          fmtNum(r.audit.gorjetaCents),
          fmtNum(r.audit.valorAppCents),
          fmtNum(r.audit.diferencaCents),
          r.audit.ok ? 'OK (Fecha 100%)' : r.audit.motivo || 'Divergente',
        ]
          .map(csvCell)
          .join(';')
      );
    }
    const t = financialAudit.totals;
    lines.push(
      [
        'TOTAL',
        `${financialAudit.filteredRows.length} pedido(s)`,
        '',
        '',
        '',
        '',
        '',
        fmtNum(t.subtotalCents),
        fmtNum(t.freteCents),
        fmtNum(t.cupomCents),
        fmtNum(t.totalClienteCents),
        fmtNum(t.valorLojaCents),
        fmtNum(t.valorEntregadorCents),
        fmtNum(t.gorjetaCents),
        fmtNum(t.valorAppCents),
        fmtNum(
          t.valorLojaCents + t.valorEntregadorCents + t.valorAppCents - t.totalClienteCents
        ),
        financialAudit.divergentRows.length === 0 ? 'CONFERIDO 100%' : 'VERIFICAR',
      ]
        .map(csvCell)
        .join(';')
    );

    const blob = new Blob([`\uFEFF${lines.join('\r\n')}`], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const today = new Date().toISOString().slice(0, 10);
    link.download = `Planilha_Financeira_BTMFood_${today}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify('ok', 'Planilha CSV exportada com sucesso (pronta para Excel)!');
  };

  if (!isMainAdmin) return null;

  // =========================================================================
  // VIEW: AJUSTE FINANCEIRO (ENGREANGEM NO CANTO SUPERIOR DIREITO DO CAIXA)
  // =========================================================================
  if (ajusteOpen) {
    const entregaPreviewSplit = calculateDriverDeliverySplitCents({
      freteCents: 1000,
      taxaEntregadorAppPct: parsedTaxaEntregadorPreview,
      pisoMinimoEntregador: parsedPisoMinimoEntregadorPreview,
    });
    const entregaAppCents = entregaPreviewSplit.ganhoAppEntregaCents;
    const entregaDriverCents = entregaPreviewSplit.valorEntregadorCents;
    const pedidoAppCents = calculateStoreFeeCents({
      subtotalCents: 10000,
      platformRules: {
        ...admPlatformRules,
        taxaLojaAppPct: parsedTaxaLojaPreview,
      },
    });
    const pedidoLojaCents = Math.max(0, 10000 - pedidoAppCents);

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-orange-200">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setAjusteOpen(false)}
              className="h-9 px-3 rounded-lg bg-[#FFF4EC] hover:bg-[#FFE6D4] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar ao Caixa
            </button>
            <div>
              <h1 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Settings className="w-4 h-4 text-[#FF6A00]" />
                Ajuste Financeiro
              </h1>
              <p className="text-xs text-slate-500">
                Taxas da BTM, frete padrão, valor mínimo, Pix, formas de pagamento, repasses e Mercado Pago.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLockCaixa}
            className="h-9 px-3.5 rounded-lg border border-orange-200 bg-white hover:bg-orange-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 text-[#FF6A00]" />
            Bloquear Caixa
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* 1. Taxa do App / % da BTM por pedido */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const entPct = Number(taxaEntregadorPctInput.replace(',', '.').trim());
              const rawPisoStr = pisoMinimoEntregadorInput.replace(',', '.').trim();
              const pisoMinimo = rawPisoStr === '' ? Number.NaN : Number(rawPisoStr);
              const lojaPct = Number(taxaLojaPctInput.replace(',', '.').trim());
              if (!Number.isFinite(entPct) || entPct < 0 || entPct > 100) {
                onNotify('err', 'Informe um percentual válido entre 0 e 100 para o entregador.');
                return;
              }
              if (!Number.isFinite(pisoMinimo) || pisoMinimo < 0 || pisoMinimo > 500) {
                onNotify('err', 'Informe um piso mínimo do entregador válido entre R$ 0,00 e R$ 500,00.');
                return;
              }
              if (!Number.isFinite(lojaPct) || lojaPct < 0 || lojaPct > 100) {
                onNotify('err', 'Informe um percentual válido entre 0 e 100 para a loja.');
                return;
              }
              await runAdmCall(
                () =>
                  apiFetch('/api/configuracoes', {
                    method: 'POST',
                    body: JSON.stringify({
                      items: [
                        {
                          chave: 'taxa_entregador_app_pct',
                          valor: String(Math.round(entPct * 100) / 100),
                        },
                        {
                          chave: 'piso_minimo_entregador',
                          valor: (Math.round(pisoMinimo * 100) / 100).toFixed(2),
                        },
                        {
                          chave: 'taxa_loja_app_pct',
                          valor: String(Math.round(lojaPct * 100) / 100),
                        },
                      ],
                    }),
                  }),
                'Taxas do App atualizadas! Já valendo para os próximos pedidos.'
              );
            }}
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5 shadow-xs"
          >
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <DollarSign className="w-4 h-4 text-[#FF6A00]" />
              <h2 className="text-sm font-extrabold text-slate-900">
                Taxa do App (% da BTM por pedido)
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex flex-col justify-between">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  % da loja para o app *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    inputMode="decimal"
                    required
                    value={taxaLojaPctInput}
                    onChange={(e) => setTaxaLojaPctInput(e.target.value.replace(/[^0-9.,]/g, ''))}
                    className="w-full h-9 pl-3 pr-8 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-500">
                    %
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-between">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  % do entregador para o app *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    inputMode="decimal"
                    required
                    value={taxaEntregadorPctInput}
                    onChange={(e) =>
                      setTaxaEntregadorPctInput(e.target.value.replace(/[^0-9.,]/g, ''))
                    }
                    className="w-full h-9 pl-3 pr-8 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-500">
                    %
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-between">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Piso mínimo do entregador (R$)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-400">
                    R$
                  </span>
                  <input
                    type="text"
                    inputMode="decimal"
                    required
                    placeholder="5,00"
                    value={pisoMinimoEntregadorInput}
                    onChange={(e) =>
                      setPisoMinimoEntregadorInput(e.target.value.replace(/[^0-9.,]/g, ''))
                    }
                    className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-[#FFF8F3] border border-[#FFD6BA] p-3 space-y-1 text-[11px] text-slate-800">
              <p className="font-extrabold text-[#FF6A00] uppercase tracking-wide text-[10px]">
                Prévia em tempo real
              </p>
              <p>
                Pedido de <strong>R$ 100,00</strong> (taxa{' '}
                <strong className="font-mono-num text-[#FF6A00]">
                  {formatPctLabel(parsedTaxaLojaPreview)}%
                </strong>
                ): BTM ganha{' '}
                <strong className="font-mono-num text-[#FF6A00]">
                  {formatBRL(pedidoAppCents / 100)}
                </strong>{' '}
                · Loja recebe{' '}
                <strong className="font-mono-num text-emerald-700">
                  {formatBRL(pedidoLojaCents / 100)}
                </strong>
                .
              </p>
              <p>
                Entrega de <strong>R$ 10,00</strong>: BTM ganha{' '}
                <strong className="font-mono-num text-[#FF6A00]">
                  {formatBRL(entregaAppCents / 100)}
                </strong>{' '}
                · Entregador recebe{' '}
                <strong className="font-mono-num text-emerald-700">
                  {formatBRL(entregaDriverCents / 100)}
                </strong>
                .
              </p>
            </div>

            <button
              type="submit"
              disabled={isWorking}
              className="h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
            >
              Salvar Taxas do App
            </button>
          </form>

          {/* 1B. Taxa do Entregador do App (Taxa inicial + Valor por Km — igual ao app da loja) */}
          {(() => {
            const parsedInicial = Number(
              entregadorAppTaxaInicialInput.replace(',', '.').trim()
            );
            const parsedKm = Number(
              entregadorAppValorKmInput.replace(',', '.').trim()
            );
            const validPreview =
              Number.isFinite(parsedInicial) &&
              parsedInicial >= 0 &&
              Number.isFinite(parsedKm) &&
              parsedKm >= 0;
            const simKms = [1, 2, 4];
            return (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const taxaInicial = Number(
                    entregadorAppTaxaInicialInput.replace(',', '.').trim()
                  );
                  const valorKm = Number(
                    entregadorAppValorKmInput.replace(',', '.').trim()
                  );
                  if (!Number.isFinite(taxaInicial) || taxaInicial < 0) {
                    onNotify(
                      'err',
                      'Informe uma Taxa inicial válida (R$ 0,00 ou maior).'
                    );
                    return;
                  }
                  if (!Number.isFinite(valorKm) || valorKm < 0) {
                    onNotify(
                      'err',
                      'Informe um Valor por Km válido (R$ 0,00 ou maior).'
                    );
                    return;
                  }
                  await runAdmCall(
                    () =>
                      apiFetch('/api/configuracoes', {
                        method: 'POST',
                        body: JSON.stringify({
                          items: [
                            {
                              chave: 'entregador_app_taxa_inicial',
                              valor: String(Math.round(taxaInicial * 100) / 100),
                            },
                            {
                              chave: 'entregador_app_valor_km',
                              valor: String(Math.round(valorKm * 100) / 100),
                            },
                          ],
                        }),
                      }),
                    'Taxa do Entregador do App atualizada! Já valendo para os próximos pedidos.'
                  );
                }}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div className="space-y-0.5">
                    <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                      <Motorbike className="w-4 h-4 text-[#FF6A00] shrink-0" />
                      Taxa do Entregador do App (Taxa Inicial + Km)
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Mesmo modelo da loja: Taxa inicial + (Km × Valor por Km). Atual:{' '}
                      <strong className="font-mono-num text-[#FF6A00]">
                        {formatBRL(admPlatformRules.entregadorAppTaxaInicial)} +{' '}
                        {formatBRL(admPlatformRules.entregadorAppValorKm)}/km
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Taxa inicial (R$) *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-400">
                        R$
                      </span>
                      <input
                        type="text"
                        inputMode="decimal"
                        required
                        placeholder="Ex: 3,50"
                        value={entregadorAppTaxaInicialInput}
                        onChange={(e) =>
                          setEntregadorAppTaxaInicialInput(
                            e.target.value.replace(/[^0-9.,]/g, '')
                          )
                        }
                        className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Valor por Km (R$) *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-400">
                        R$
                      </span>
                      <input
                        type="text"
                        inputMode="decimal"
                        required
                        placeholder="Ex: 1,50"
                        value={entregadorAppValorKmInput}
                        onChange={(e) =>
                          setEntregadorAppValorKmInput(
                            e.target.value.replace(/[^0-9.,]/g, '')
                          )
                        }
                        className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                  </div>
                </div>

                {validPreview && (
                  <div className="rounded-lg bg-[#FFF8F3] border border-[#FFD6BA] p-3 space-y-1.5 text-[11px] text-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <p className="font-extrabold text-[#FF6A00] uppercase tracking-wide text-[10px]">
                        Simulação em tempo real (Frete cliente → BTM / Entregador)
                      </p>
                      <span className="text-[10px] font-bold text-slate-600 font-mono-num">
                        {parsedPisoMinimoEntregadorPreview > 0
                          ? `Piso mínimo: ${formatBRL(parsedPisoMinimoEntregadorPreview)}`
                          : 'Piso mínimo: desativado (R$ 0,00)'}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {simKms.map((km) => {
                        const freteCents = Math.round(
                          (parsedInicial + km * parsedKm) * 100
                        );
                        const split = calculateDriverDeliverySplitCents({
                          freteCents,
                          taxaEntregadorAppPct: parsedTaxaEntregadorPreview,
                          pisoMinimoEntregador: parsedPisoMinimoEntregadorPreview,
                        });
                        const appPartCents = split.ganhoAppEntregaCents;
                        const driverPartCents = split.valorEntregadorCents;
                        return (
                          <div
                            key={km}
                            className="flex flex-wrap items-center justify-between gap-1.5"
                          >
                            <span>
                              Entrega de <strong>{km} km</strong>:{' '}
                              <strong className="font-mono-num text-slate-900">
                                {formatBRL(freteCents / 100)}
                              </strong>
                            </span>
                            <span className="font-mono-num text-[10px] sm:text-[11px]">
                              BTM{' '}
                              <strong className="text-[#FF6A00]">
                                {formatBRL(appPartCents / 100)}
                              </strong>{' '}
                              · Entregador{' '}
                              <strong className="text-emerald-700">
                                {formatBRL(driverPartCents / 100)}
                              </strong>
                              {split.pisoAplicado ? (
                                <span className="ml-1 text-[10px] font-bold text-emerald-700">
                                  (piso)
                                </span>
                              ) : null}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isWorking}
                  className="h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
                >
                  Salvar Taxa do Entregador do App
                </button>
              </form>
            );
          })()}

          {/* 2. Chave PIX da BTM */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const nextKey = pixChaveInput.trim();
              const nextReceiver = pixRecebedorInput.trim();
              if (isEmailLikePixKey(nextKey)) {
                onNotify('err', 'Não use e-mail como Chave PIX. Gere uma chave aleatória do app.');
                return;
              }
              if (isEmailLikePixKey(nextReceiver)) {
                onNotify('err', 'Não use e-mail no nome do recebedor PIX.');
                return;
              }
              await runAdmCall(
                () =>
                  apiFetch('/api/configuracoes', {
                    method: 'POST',
                    body: JSON.stringify({
                      items: [
                        {
                          chave: 'chave_pix_plataforma',
                          valor: nextKey || generateRandomBtmPixKey(),
                        },
                        {
                          chave: 'nome_recebedor_pix',
                          valor: nextReceiver || 'BTMFood Delivery',
                        },
                      ],
                    }),
                  }),
                'Chave PIX da BTM atualizada!'
              );
            }}
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5 shadow-xs lg:col-span-2"
          >
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <Wallet className="w-4 h-4 text-[#FF6A00]" />
              <h2 className="text-sm font-extrabold text-slate-900">Configurar Pix da BTM</h2>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Chave Pix da BTM *
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  required
                  value={pixChaveInput}
                  onChange={(e) => setPixChaveInput(e.target.value)}
                  placeholder="Ex: btmfood-8f3k-92md-pagamento"
                  className="flex-1 h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
                />
                <button
                  type="button"
                  onClick={() => setPixChaveInput(generateRandomBtmPixKey())}
                  className="h-9 px-3 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Gerar Aleatória
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Nome do Recebedor PIX *
              </label>
              <input
                type="text"
                required
                value={pixRecebedorInput}
                onChange={(e) => setPixRecebedorInput(e.target.value)}
                placeholder="BTMFood Delivery"
                className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <button
              type="submit"
              disabled={isWorking}
              className="h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
            >
              Salvar Pix da BTM
            </button>
          </form>
        </div>

        {/* 3. Regras Financeiras: Mínimo, Cancelamento, Formas Aceitas e Repasse */}
        <form
          onSubmit={handleSaveAjusteGeral}
          className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-xs"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
            <CreditCard className="w-4 h-4 text-[#FF6A00]" />
            <h2 className="text-sm font-extrabold text-slate-900">
              Regras de Pedido, Formas de Pagamento e Repasse
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Valor Mínimo de Pedido (R$)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={ajusteForm.valorMinimoPedido}
                onChange={(e) =>
                  setAjusteForm((prev) => ({
                    ...prev,
                    valorMinimoPedido: Number(e.target.value) || 0,
                  }))
                }
                className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Taxa de Cancelamento (R$)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={ajusteForm.taxaCancelamento}
                onChange={(e) =>
                  setAjusteForm((prev) => ({
                    ...prev,
                    taxaCancelamento: Number(e.target.value) || 0,
                  }))
                }
                className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1">
            {/* Formas de pagamento aceitas */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5">
              <p className="text-[11px] font-extrabold uppercase text-slate-700">
                Formas de Pagamento Aceitas no App
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { key: 'pix', label: 'Pix' },
                    { key: 'cartao', label: 'Cartão' },
                    { key: 'dinheiro', label: 'Dinheiro (só retirada)' },
                    { key: 'saldo', label: 'Saldo BTM' },
                  ] as const
                ).map((item) => (
                  <label
                    key={item.key}
                    className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={ajusteForm.formasPagamentoAceitas[item.key]}
                      onChange={(e) =>
                        setAjusteForm((prev) => ({
                          ...prev,
                          formasPagamentoAceitas: {
                            ...prev.formasPagamentoAceitas,
                            [item.key]: e.target.checked,
                          },
                        }))
                      }
                      className="accent-[#FF6A00] w-4 h-4"
                    />
                    {item.label}
                  </label>
                ))}
              </div>
            </div>

            {/* Repasse automático ou manual + prazo */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5">
              <p className="text-[11px] font-extrabold uppercase text-slate-700">
                Regra e Prazo de Repasse (Lojistas e Entregadores)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Modo de Repasse
                  </label>
                  <select
                    value={ajusteForm.repasseModo}
                    onChange={(e) =>
                      setAjusteForm((prev) => ({
                        ...prev,
                        repasseModo: e.target.value === 'AUTOMATICO' ? 'AUTOMATICO' : 'MANUAL',
                      }))
                    }
                    className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:border-[#FF6A00]"
                  >
                    <option value="MANUAL">Manual (ADM paga no Caixa)</option>
                    <option value="AUTOMATICO">Automático (programado)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Prazo de Repasse (dias)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={ajusteForm.repassePrazoDias}
                    onChange={(e) =>
                      setAjusteForm((prev) => ({
                        ...prev,
                        repassePrazoDias: Math.max(1, Math.min(60, Number(e.target.value) || 1)),
                      }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isWorking}
            className="h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
          >
            Salvar Regras Financeiras
          </button>
        </form>

        {/* 3.5 PIN de 4 dígitos para Pagamentos no Caixa */}
        <form
          onSubmit={handleChangeCaixaPin}
          className="bg-white border border-orange-200 rounded-xl p-5 space-y-3.5 shadow-xs"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
            <KeyRound className="w-4 h-4 text-[#FF6A00]" />
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">
                PIN de Pagamento do Caixa (4 dígitos)
              </h2>
              <p className="text-[11px] text-slate-500">
                Exigido sempre que o ADM realizar pagamentos para lojistas, entregadores ou devoluções.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                {caixaPinConfigured
                  ? 'PIN Atual (4 dígitos) *'
                  : 'PIN Atual (Primeiro cadastro — deixe em branco)'}
              </label>
              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                required={caixaPinConfigured}
                disabled={!caixaPinConfigured}
                value={pinAtualInput}
                onChange={(e) => setPinAtualInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder={caixaPinConfigured ? '••••' : 'Primeiro PIN'}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold tracking-widest focus:outline-none focus:border-[#FF6A00] disabled:bg-slate-50 disabled:text-slate-400"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Novo PIN (4 dígitos) *
              </label>
              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                required
                value={pinNovoInput}
                onChange={(e) => setPinNovoInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="••••"
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold tracking-widest focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Confirmar Novo PIN *
              </label>
              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                required
                value={pinConfirmInput}
                onChange={(e) =>
                  setPinConfirmInput(e.target.value.replace(/\D/g, '').slice(0, 4))
                }
                placeholder="••••"
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold tracking-widest focus:outline-none focus:border-[#FF6A00]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isWorking}
            className="h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
          >
            Trocar PIN do Caixa
          </button>
        </form>

        {/* 3.6 Distância de Cobertura do Entregador e Radar das Lojas */}
        <form
          onSubmit={handleSaveCoverageKm}
          className="bg-white border border-orange-200 rounded-xl p-5 space-y-3.5 shadow-xs"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
            <Radar className="w-4 h-4 text-[#FF6A00]" />
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">
                Distância de Cobertura do Entregador (km)
              </h2>
              <p className="text-[11px] text-slate-500">
                Define até quantos quilômetros o entregador recebe/entrega pedidos e o raio do radar no mapa das lojas.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Teto geral máximo do entregador (km) *
              </label>
              <input
                type="number"
                step="0.5"
                min="1"
                max="100"
                required
                value={raioEntregadorKmInput}
                onChange={(e) => setRaioEntregadorKmInput(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Raio de cobertura das lojas no radar do Mapa (km) *
              </label>
              <input
                type="number"
                step="0.5"
                min="1"
                max="100"
                required
                value={coberturaEntregaKmInput}
                onChange={(e) => setCoberturaEntregaKmInput(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <div className="sm:col-span-2 rounded-xl border border-orange-100 bg-[#FFF8F2] p-3.5 space-y-2.5">
              <div>
                <p className="text-xs font-extrabold text-slate-900">
                  Alcance separado por Veículo (km)
                </p>
                <p className="text-[11px] text-slate-500">
                  Separa a distância máxima de entrega para Bicicleta e Moto (sincronizado com a aba Map).
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-emerald-800 mb-1">
                    Bicicleta (km) *
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    max="100"
                    required
                    value={veiculoKmBicicletaInput}
                    onChange={(e) => setVeiculoKmBicicletaInput(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-lg border border-emerald-200 bg-white text-sm font-mono-num font-extrabold focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#C84A00] mb-1">
                    Moto (km) *
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    max="100"
                    required
                    value={veiculoKmMotoInput}
                    onChange={(e) => setVeiculoKmMotoInput(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-lg border border-orange-200 bg-white text-sm font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                PIN ADM (4 dígitos) obrigatório para salvar cobertura *
              </label>
              <input
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={4}
                required
                value={coveragePinInput}
                onChange={(e) =>
                  setCoveragePinInput(e.target.value.replace(/\D/g, '').slice(0, 4))
                }
                placeholder="Digite o PIN de 4 dígitos"
                className="w-full sm:w-56 h-10 px-3 rounded-lg border border-orange-200 text-sm font-mono-num font-extrabold tracking-[0.35em] focus:outline-none focus:border-[#FF6A00]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isWorking || coveragePinInput.length !== 4}
            className="h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
          >
            Salvar Cobertura e Alcance por Veículo (com PIN)
          </button>
        </form>

        {/* 3.7 Auditoria e Correção Retroativa de Saldos BTM */}
        <div className="bg-white border border-orange-200 rounded-xl p-5 space-y-3.5 shadow-xs">
          <div className="flex items-start gap-2.5 border-b border-slate-100 pb-2.5">
            <AlertTriangle className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">
                Auditoria e Correção Retroativa de Saldo BTM
              </h2>
              <p className="text-[11px] text-slate-500">
                Verifica pedidos antigos pagos com Saldo BTM que ainda não possuem registro de baixa em{' '}
                <code className="font-mono-num text-slate-700">transacoesSaldo</code> e desconta retroativamente de forma atômica (sem descontar 2x).
              </p>
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={saldoAuditZerarAbusadores}
              onChange={(e) => setSaldoAuditZerarAbusadores(e.target.checked)}
              className="w-4 h-4 accent-[#FF6A00] cursor-pointer"
            />
            <span>
              Zerar completamente o saldo dos clientes que tiveram pedidos sem baixa
            </span>
          </label>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={isWorking || saldoAuditBusy}
              onClick={() => void handleRunSaldoAudit(true)}
              className="h-10 px-4 rounded-lg bg-[#FFF4EC] hover:bg-[#FFE6D4] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold cursor-pointer disabled:opacity-50"
            >
              {saldoAuditBusy ? 'Verificando...' : 'Verificar Pedidos sem Baixa'}
            </button>
            <button
              type="button"
              disabled={isWorking || saldoAuditBusy}
              onClick={() => void handleRunSaldoAudit(false)}
              className="h-10 px-4 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
            >
              {saldoAuditBusy ? 'Aplicando...' : 'Aplicar Desconto Retroativo'}
            </button>
          </div>

          {saldoAuditResult && (
            <div className="rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 space-y-2 text-xs">
              <p className="font-extrabold text-[#FF6A00]">
                {saldoAuditResult.dryRun
                  ? 'Prévia da Auditoria (nenhum saldo alterado ainda)'
                  : 'Correção Retroativa Aplicada no Firestore'}
              </p>
              <p className="text-slate-700">
                Clientes afetados: <strong>{saldoAuditResult.totalClientesAfetados}</strong> · Pedidos sem baixa:{' '}
                <strong>{saldoAuditResult.totalPedidosSemBaixa}</strong> · Total a descontar/descontado:{' '}
                <strong className="font-mono-num text-[#FF6A00]">
                  {formatBRL(saldoAuditResult.totalValorCorrigido)}
                </strong>
              </p>
              {saldoAuditResult.detalhes.length > 0 && (
                <div className="space-y-1.5 max-h-52 overflow-y-auto pt-1">
                  {saldoAuditResult.detalhes.map((item) => (
                    <div
                      key={String(item.clienteId)}
                      className="bg-white border border-[#FFE5D4] rounded-lg px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px]"
                    >
                      <div>
                        <p className="font-extrabold text-slate-900">
                          {item.clienteNome}
                        </p>
                        <p className="text-slate-500">
                          Pedidos: {item.pedidosAfetados.map((pid) => `#${pid}`).join(', ')}
                        </p>
                      </div>
                      <div className="text-right font-mono-num">
                        <p className="text-slate-700">
                          Antes: <strong>{formatBRL(item.saldoAntes)}</strong> → Depois:{' '}
                          <strong className="text-emerald-700">
                            {formatBRL(item.saldoDepois)}
                          </strong>
                        </p>
                        <p className="text-red-600 font-bold">
                          Desconto: -{formatBRL(item.valorDescontadoAgora)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* 4. Mercado Pago + Senha ADM + Termos + Limpeza (migrados da antiga Configurações) */}
        {mercadoPagoAndSecuritySlot}
      </div>
    );
  }

  // =========================================================================
  // VIEW PRINCIPAL: ABA CAIXA
  // =========================================================================
  return (
    <div className="space-y-5">
      {/* Header da aba Caixa com engrenagem "Ajuste Financeiro" no canto superior direito */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <Wallet className="w-5 h-5 text-[#FF6A00]" />
            Caixa
          </h1>
          <p className="text-xs text-slate-500">
            Central única de lucros, pagamentos a lojistas e entregadores, devoluções e extrato.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setAjusteOpen(true)}
            className="flex-1 sm:flex-none min-h-[42px] sm:h-9 px-3.5 rounded-lg bg-[#FFF4EC] hover:bg-[#FFE6D4] border border-[#FF6A00]/40 text-xs font-extrabold text-[#FF6A00] inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Settings className="w-4 h-4" />
            Ajuste Financeiro
          </button>

          <button
            type="button"
            onClick={onLockCaixa}
            className="flex-1 sm:flex-none min-h-[42px] sm:h-9 px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-xs font-bold text-white inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            Bloquear
          </button>
        </div>
      </div>

      {/* Sub-abas do Caixa */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-orange-200">
        {(
          [
            { id: 'RESUMO', label: 'Resumo & Lucros', icon: <TrendingUp className="w-3.5 h-3.5" /> },
            {
              id: 'PLANILHA',
              label:
                financialAudit.divergentRows.length > 0
                  ? `Planilha & Fórmulas (${financialAudit.divergentRows.length})`
                  : 'Planilha & Fórmulas',
              icon: <FileSpreadsheet className="w-3.5 h-3.5" />,
            },
            { id: 'LOJISTAS', label: 'Pagar Lojista', icon: <Store className="w-3.5 h-3.5" /> },
            { id: 'ENTREGADORES', label: 'Pagar Entregador', icon: <Motorbike className="w-3.5 h-3.5" /> },
            {
              id: 'DEVOLUCOES',
              label:
                pendingDevolucoesCount > 0
                  ? `Devoluções (${pendingDevolucoesCount})`
                  : 'Devoluções',
              icon: <RotateCcw className="w-3.5 h-3.5" />,
            },
            { id: 'EXTRATO', label: 'Extrato', icon: <FileText className="w-3.5 h-3.5" /> },
            {
              id: 'ZERAR_SALDOS',
              label: 'Zerar Saldos',
              icon: <Trash2 className="w-3.5 h-3.5" />,
            },
          ] as Array<{ id: CaixaSubTab; label: string; icon: React.ReactNode }>
        ).map((tab) => {
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`h-9 px-3.5 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#FF6A00] text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-orange-200 hover:bg-[#FFF4EC] hover:text-[#FF6A00]'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ==================== A) RESUMO DO CAIXA / LUCROS ==================== */}
      {subTab === 'RESUMO' && (
        <div className="space-y-4">
          {/* Alerta imediato se existir devolução registrada em pedido que nunca foi pago */}
          {invalidUnpaidRefundMovs.length > 0 && (
            <div className="rounded-xl bg-red-50 border-2 border-red-300 p-4 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1 flex-1">
                  <p className="font-extrabold text-red-900">
                    {invalidUnpaidRefundMovs.length} devolução(ões) indevida(s) em pedido(s) sem pagamento concluído detectada(s)
                  </p>
                  <p className="text-red-800">
                    Esses lançamentos foram registrados antes da trava de pagamento confirmado e estão deixando o Caixa/Lucro negativo indevidamente. Clique em corrigir para estornar e restaurar o saldo real.
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                {invalidUnpaidRefundMovs.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-lg bg-white border border-red-200 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-extrabold text-slate-900">
                        Pedido #{m.pedidoId ?? '—'} · {m.paraQuem}
                      </span>{' '}
                      <span className="font-mono-num font-black text-red-700">
                        − {formatBRL(m.valor)}
                      </span>{' '}
                      <span className="text-slate-500">
                        ({m.formaPagamento} · pagamento nunca concluído)
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={isWorking}
                      onClick={() => {
                        setReverseRefundModal(m);
                        setReverseRefundPinInput('');
                      }}
                      className="h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-50"
                    >
                      Remover Devolução e Corrigir Caixa
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Aviso de migração para pedidos antigos ainda não gravados como Entrada */}
          {unmigratedPaidOrdersCount > 0 && (
            <div className="rounded-xl bg-[#FFF8F3] border border-[#FF6A00]/40 p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-extrabold text-slate-900">
                    {unmigratedPaidOrdersCount} pedido(s) pago(s) antigo(s) aguardando gravação definitiva no Extrato
                  </p>
                  <p className="text-slate-600">
                    Os valores já estão somados no Saldo acima. Clique para gravar cada entrada no histórico do Caixa sem duplicar.
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={isWorking}
                onClick={() => void handleMigrarEntradasAntigas()}
                className="h-9 px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Migrar Entradas Antigas
              </button>
            </div>
          )}

          {/* Barra principal de conciliação contábil: Saldo em Caixa vs Lucro BTM */}
          <div className="rounded-2xl bg-gradient-to-r from-[#FF6A00] to-[#EA580C] text-white p-4 sm:p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-orange-100">
                  Saldo Disponível em Caixa
                </p>
                <p className="text-2xl sm:text-3xl font-black font-mono-num tabular-nums mt-0.5">
                  {formatBRL(metrics.saldoEmCaixaCents / 100)}
                </p>
                <p className="text-[11px] text-orange-100 mt-0.5">
                  Dinheiro em caixa (inclui repasses pendentes a lojistas e entregadores)
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs">
                <div>
                  <p className="text-orange-100 text-[10px] font-bold uppercase">
                    Entradas (Pedidos Pagos)
                  </p>
                  <p className="font-mono-num tabular-nums font-extrabold text-sm">
                    + {formatBRL(metrics.entradasCents / 100)}
                  </p>
                </div>
                <span className="text-orange-200 font-bold">−</span>
                <div>
                  <p className="text-orange-100 text-[10px] font-bold uppercase">
                    Saídas (Repasses e Créditos)
                  </p>
                  <p className="font-mono-num tabular-nums font-extrabold text-sm">
                    {formatBRL(metrics.saidasCents / 100)}
                  </p>
                </div>
                <span className="text-orange-200 font-bold">−</span>
                <div>
                  <p className="text-orange-100 text-[10px] font-bold uppercase">Devoluções</p>
                  <p className="font-mono-num tabular-nums font-extrabold text-sm">
                    {formatBRL(metrics.totalDevolucoesCents / 100)}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/20 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                <span>
                  Lucro do App (Líquido):{' '}
                  <strong className="font-mono-num tabular-nums text-white text-sm">
                    {formatBRL(metrics.lucroLiquidoTotalCents / 100)}
                  </strong>
                </span>
                {metrics.custoBonificacoesSaldosCents !== 0 && (
                  <span className="px-2.5 py-1 rounded-lg bg-white/15 font-bold">
                    Saldos / Bonificações ADM:{' '}
                    <strong className="font-mono-num tabular-nums">
                      {metrics.custoBonificacoesSaldosCents > 0 ? '− ' : '+ '}
                      {formatBRL(Math.abs(metrics.custoBonificacoesSaldosCents) / 100)}
                    </strong>
                  </span>
                )}
                {metrics.reservadoPedidosEmAndamentoCents > 0 && (
                  <span className="px-2.5 py-1 rounded-lg bg-white/15 font-bold">
                    Reservado em andamento:{' '}
                    <strong className="font-mono-num tabular-nums">
                      {formatBRL(metrics.reservadoPedidosEmAndamentoCents / 100)}
                    </strong>
                  </span>
                )}
                {hasPendingDevolucoes && (
                  <button
                    type="button"
                    onClick={() => {
                      setDevolucaoFilter('PENDENTES');
                      setSubTab('DEVOLUCOES');
                    }}
                    className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white font-extrabold inline-flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      Devoluções pendentes:{' '}
                      <strong className="font-mono-num tabular-nums">
                        {formatBRL(pendingDevolucoesCardCents / 100)}
                      </strong>
                    </span>
                  </button>
                )}
                {metrics.aReceberEntregadorCents > 0 && (
                  <span className="px-2.5 py-1 rounded-lg bg-white/15 font-bold">
                    A receber do entregador (Dinheiro):{' '}
                    <strong className="font-mono-num tabular-nums">
                      {formatBRL(metrics.aReceberEntregadorCents / 100)}
                    </strong>
                  </span>
                )}
              </div>
              <span className="text-[11px] text-orange-100">
                Lucro do App já desconta repasses, devoluções e saldos dados pelo ADM.
              </span>
            </div>
          </div>

          {/* Lucro por período: Hoje / Semana / Mês */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase text-slate-500">Lucro do App Hoje</p>
              <p
                className={`text-2xl font-extrabold font-mono-num tabular-nums mt-1 ${
                  metrics.lucroHojeCents >= 0 ? 'text-emerald-700' : 'text-red-600'
                }`}
              >
                {formatBRL(metrics.lucroHojeCents / 100)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Taxas do dia descontando devoluções e saldos dados
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase text-slate-500">
                Lucro do App na Semana
              </p>
              <p
                className={`text-2xl font-extrabold font-mono-num tabular-nums mt-1 ${
                  metrics.lucroSemanaCents >= 0 ? 'text-emerald-700' : 'text-red-600'
                }`}
              >
                {formatBRL(metrics.lucroSemanaCents / 100)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">Últimos 7 dias</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase text-slate-500">Lucro do App no Mês</p>
              <p
                className={`text-2xl font-extrabold font-mono-num tabular-nums mt-1 ${
                  metrics.lucroMesCents >= 0 ? 'text-emerald-700' : 'text-red-600'
                }`}
              >
                {formatBRL(metrics.lucroMesCents / 100)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">Mês atual</p>
            </div>
          </div>

          {/* 6 indicadores operacionais do Caixa */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase text-slate-500">
                Total Vendido (Bruto)
              </p>
              <p className="text-xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1">
                {formatBRL(metrics.totalVendidoBrutoCents / 100)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">Valor pago pelos clientes</p>
            </div>

            <div className="bg-white border border-amber-200 rounded-xl p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase text-amber-700">
                A Receber Entregador
              </p>
              <p className="text-xl font-extrabold font-mono-num tabular-nums text-amber-700 mt-1">
                {formatBRL(metrics.aReceberEntregadorCents / 100)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">Pedidos pagos em Dinheiro</p>
            </div>

            <div className="bg-white border border-[#FFD6BA] rounded-xl p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase text-[#FF6A00]">
                Total de Taxa do App
              </p>
              <p className="text-xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-1">
                {formatBRL(metrics.totalTaxaAppCents / 100)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Loja {formatPctLabel(admPlatformRules.taxaLojaAppPct)}% · Entrega{' '}
                {formatPctLabel(admPlatformRules.taxaEntregadorAppPct)}%
              </p>
              <p className="text-[10px] text-slate-500 mt-0.5 font-mono-num">
                Frete App: {formatBRL(admPlatformRules.entregadorAppTaxaInicial)} +{' '}
                {formatBRL(admPlatformRules.entregadorAppValorKm)}/km
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setLojaStatusFilter('A_PAGAR');
                setSubTab('LOJISTAS');
              }}
              className="text-left bg-white hover:bg-[#FFF9F4] border border-slate-200 hover:border-[#FF6A00] rounded-xl p-4 shadow-xs transition-colors cursor-pointer"
            >
              <p className="text-[11px] font-bold uppercase text-slate-500">
                A Pagar para Lojistas
              </p>
              <p className="text-xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1">
                {formatBRL(metrics.totalPagarLojistasCents / 100)}
              </p>
              <p className="text-[11px] text-[#FF6A00] font-bold mt-1">Abrir lista →</p>
            </button>

            <button
              type="button"
              onClick={() => {
                setDriverStatusFilter('A_PAGAR');
                setSubTab('ENTREGADORES');
              }}
              className="text-left bg-white hover:bg-[#FFF9F4] border border-slate-200 hover:border-[#FF6A00] rounded-xl p-4 shadow-xs transition-colors cursor-pointer"
            >
              <p className="text-[11px] font-bold uppercase text-slate-500">
                A Pagar Entregadores
              </p>
              <p className="text-xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1">
                {formatBRL(metrics.totalPagarEntregadoresCents / 100)}
              </p>
              <p className="text-[11px] text-[#FF6A00] font-bold mt-1">Abrir lista →</p>
            </button>

            <button
              type="button"
              onClick={() => {
                setDevolucaoFilter('PENDENTES');
                setSubTab('DEVOLUCOES');
              }}
              className={`text-left rounded-xl p-4 transition-all cursor-pointer ${
                hasPendingDevolucoes
                  ? 'bg-red-50 hover:bg-red-100/90 border-2 border-red-500 shadow-md ring-2 ring-red-200/70'
                  : 'bg-white hover:bg-[#FFF9F4] border border-slate-200 hover:border-[#FF6A00] shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <p
                  className={`text-[11px] font-extrabold uppercase ${
                    hasPendingDevolucoes ? 'text-red-700' : 'text-slate-500'
                  }`}
                >
                  Devoluções Pendentes
                </p>
                {hasPendingDevolucoes && (
                  <span className="px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-black leading-none shrink-0">
                    {pendingDevolucoesCount}
                  </span>
                )}
              </div>
              <p
                className={`text-xl font-extrabold font-mono-num tabular-nums mt-1 ${
                  hasPendingDevolucoes ? 'text-red-700' : 'text-slate-900'
                }`}
              >
                {formatBRL(pendingDevolucoesCardCents / 100)}
              </p>
              <p
                className={`text-[11px] font-bold mt-1 ${
                  hasPendingDevolucoes ? 'text-red-700' : 'text-[#FF6A00]'
                }`}
              >
                {hasPendingDevolucoes
                  ? `${pendingDevolucoesCount} aguardando reembolso · Abrir lista →`
                  : 'Nenhuma pendência · Abrir lista →'}
              </p>
            </button>
          </div>
        </div>
      )}

      {/* ==================== A2) PLANILHA FINANCEIRA & FÓRMULAS (ZERO PREJUÍZO) ==================== */}
      {subTab === 'PLANILHA' && (
        <div className="space-y-4">
          {/* Balanço Contábil — Prova dos 9 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase text-slate-500">
                Saldo em Caixa (Bruto)
              </p>
              <p className="text-xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1">
                {formatBRL(metrics.saldoEmCaixaCents / 100)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Entradas − Saídas − Devoluções
              </p>
            </div>

            <div className="bg-white border border-orange-200 rounded-xl p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase text-[#FF6A00]">
                Compromissos + Reservas
              </p>
              <p className="text-xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-1">
                {formatBRL(financialAudit.totalCompromissosPagarCents / 100)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Lojas {formatBRL(metrics.totalPagarLojistasCents / 100)} · Entreg.{' '}
                {formatBRL(metrics.totalPagarEntregadoresCents / 100)}
                {financialAudit.reservadoPedidosEmAndamentoCents +
                  financialAudit.reservadoDevolucoesPendentesCents >
                0
                  ? ` · Reservas ${formatBRL(
                      (financialAudit.reservadoPedidosEmAndamentoCents +
                        financialAudit.reservadoDevolucoesPendentesCents) /
                        100
                    )}`
                  : ''}
              </p>
            </div>

            <div className="bg-white border border-emerald-200 rounded-xl p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase text-emerald-700">
                Saldo Líquido Livre do App
              </p>
              <p
                className={`text-xl font-extrabold font-mono-num tabular-nums mt-1 ${
                  financialAudit.saldoLiquidoLivreCaixaCents >= 0
                    ? 'text-emerald-700'
                    : 'text-red-600'
                }`}
              >
                {formatBRL(financialAudit.saldoLiquidoLivreCaixaCents / 100)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Caixa livre após quitar lojas, entregadores, andamento e reembolsos
              </p>
            </div>

            <div className="bg-white border border-amber-200 rounded-xl p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase text-amber-700">
                Débitos a Receber (Saldo Devedor)
              </p>
              <p className="text-xl font-extrabold font-mono-num tabular-nums text-amber-700 mt-1">
                {formatBRL(financialAudit.totalSaldoDevedorCents / 100)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Lojas {formatBRL(financialAudit.totalSaldoDevedorLojasCents / 100)} · Entreg.{' '}
                {formatBRL(financialAudit.totalSaldoDevedorEntregadoresCents / 100)}
              </p>
            </div>
          </div>

          {/* Selo de Auditoria Contábil Automática */}
          <div
            className={`rounded-xl border p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs ${
              financialAudit.divergentRows.length === 0 &&
              financialAudit.reconciliacaoDiferencaCents === 0
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-300 text-amber-900'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {financialAudit.divergentRows.length === 0 &&
              financialAudit.reconciliacaoDiferencaCents === 0 ? (
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-extrabold">
                  {financialAudit.divergentRows.length === 0
                    ? `Prova dos 9 aprovada: ${financialAudit.auditedOkCount}/${financialAudit.allRowsCount} pedido(s) pago(s) fecham centavo por centavo (Zero Prejuízo).`
                    : `Atenção: ${financialAudit.divergentRows.length} pedido(s) histórico(s) com diferença de centavos em relação ao Total Pago.`}
                </p>
                <p className="text-[11px] opacity-90">
                  Balanço do Caixa: Livre ({formatBRL(financialAudit.saldoLiquidoLivreCaixaCents / 100)}) + Devedor ({formatBRL(financialAudit.totalSaldoDevedorCents / 100)}) ={' '}
                  <strong>{formatBRL((financialAudit.saldoLiquidoLivreCaixaCents + financialAudit.totalSaldoDevedorCents) / 100)}</strong>{' '}
                  · Lucro Líquido − Sócios ={' '}
                  <strong>{formatBRL(financialAudit.patrimonioLiquidoEsperadoCents / 100)}</strong>
                  {financialAudit.reconciliacaoDiferencaCents === 0
                    ? ' · Diferença R$ 0,00'
                    : ` · Diferença ${formatBRL(financialAudit.reconciliacaoDiferencaCents / 100)}`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleExportPlanilhaCsv}
              className="h-9 px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Exportar Planilha CSV (Excel)
            </button>
          </div>

          {/* Planilha de Fórmulas Ativas (Organizada) */}
          <div className="bg-white border border-orange-200 rounded-xl overflow-hidden shadow-xs">
            <div className="bg-[#FFF8F3] border-b border-orange-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-[#FF6A00]" />
                  Planilha de Fórmulas Financeiras Ativas
                </h2>
                <p className="text-[11px] text-slate-600">
                  Regras exatas aplicadas automaticamente em cada pedido para garantir que App, Loja, Entregador e Cliente nunca tomem prejuízo.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAjusteOpen(true)}
                className="h-8 px-3 rounded-lg bg-white hover:bg-orange-50 border border-orange-300 text-[#FF6A00] text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" />
                Editar Taxas
              </button>
            </div>
            {/* Lista vertical no celular (Regras e Fórmulas) */}
            <div className="md:hidden divide-y divide-slate-200 text-xs">
              <div className="p-3 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-extrabold text-slate-900">Comissão sobre Pedido (Loja)</p>
                  <span className="font-mono-num font-extrabold text-[#FF6A00] text-[11px] shrink-0">
                    {formatPctLabel(admPlatformRules.taxaLojaAppPct)}% BTM / {formatPctLabel(Math.max(0, 100 - admPlatformRules.taxaLojaAppPct))}% Loja
                  </span>
                </div>
                <p className="font-mono-num text-[11px] text-slate-700">
                  Taxa Loja = Subtotal × {formatPctLabel(admPlatformRules.taxaLojaAppPct)}%
                </p>
                <p className="text-[11px] text-slate-500">
                  Cálculo em centavos inteiros; soma fecha 100% sem sobra nem falta.
                </p>
              </div>
              <div className="p-3 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-extrabold text-slate-900">Entrega pelo App (Frete + Split)</p>
                  <span className="font-mono-num font-extrabold text-[#FF6A00] text-[11px] text-right shrink-0">
                    {formatBRL(admPlatformRules.entregadorAppTaxaInicial)} + {formatBRL(admPlatformRules.entregadorAppValorKm)}/km · {formatPctLabel(admPlatformRules.taxaEntregadorAppPct)}% BTM
                  </span>
                </div>
                <p className="font-mono-num text-[11px] text-slate-700">
                  Entregador = Frete × {formatPctLabel(Math.max(0, 100 - admPlatformRules.taxaEntregadorAppPct))}% · App = Frete × {formatPctLabel(admPlatformRules.taxaEntregadorAppPct)}%
                </p>
                <p className="text-[11px] text-slate-500">
                  Calculado pela distância real de rota GPS; taxa do App fica oculta no App do Entregador.
                </p>
              </div>
              <div className="p-3 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-extrabold text-slate-900">Frete Grátis c/ Entregador do App</p>
                  <span className="font-bold text-emerald-700 text-[11px] shrink-0">Subsidiado pela Loja</span>
                </div>
                <p className="font-mono-num text-[11px] text-slate-700">
                  Cliente paga Frete R$ 0,00 · Loja absorve o frete real
                </p>
                <p className="text-[11px] text-slate-500">
                  Entregador recebe 100% da corrida normalmente e o App nunca fica negativo.
                </p>
              </div>
              <div className="p-3 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-extrabold text-slate-900">Cupom de Desconto</p>
                  <span className="font-bold text-slate-800 text-[11px] shrink-0">Teto de Segurança</span>
                </div>
                <p className="font-mono-num text-[11px] text-slate-700">
                  Desconto ≤ (Subtotal + Frete) − Repasse Entregador
                </p>
                <p className="text-[11px] text-slate-500">
                  Cupom alto nunca zera o pagamento do entregador nem gera saldo negativo.
                </p>
              </div>
              <div className="p-3 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-extrabold text-slate-900">Retirada / Histórico antigo</p>
                  <span className="font-bold text-slate-800 text-[11px] shrink-0">Sem frete App</span>
                </div>
                <p className="font-mono-num text-[11px] text-slate-700">
                  Taxa App incide sobre Subtotal · Pedidos novos sempre via entregador do App
                </p>
                <p className="text-[11px] text-slate-500">
                  Repasse Entregador App = R$ 0,00; loja recebe líquido corretamente.
                </p>
              </div>
              <div className="p-3 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-extrabold text-slate-900">Pagamento em Dinheiro</p>
                  <span className="font-bold text-amber-700 text-[11px] shrink-0">Acerto por Saldo Devedor</span>
                </div>
                <p className="font-mono-num text-[11px] text-slate-700">
                  Débito = Dinheiro Recebido − Parte Própria (Loja ou Entreg.)
                </p>
                <p className="text-[11px] text-slate-500">
                  Impede pagar dobrado quem já recebeu em espécie; baixa em &quot;Receber Débito&quot; entra no Caixa.
                </p>
              </div>
              <div className="p-3 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-extrabold text-slate-900">Gorjeta do Entregador</p>
                  <span className="font-bold text-emerald-700 text-[11px] shrink-0">100% Entregador</span>
                </div>
                <p className="font-mono-num text-[11px] text-slate-700">
                  Carteira BTM do Cliente → +100% Saldo Entregador
                </p>
                <p className="text-[11px] text-slate-500">
                  Debita da carteira do cliente em transação atômica antes de creditar o entregador.
                </p>
              </div>
              <div className="p-3 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-extrabold text-slate-900">Devolução / Reembolso</p>
                  <span className="font-bold text-red-700 text-[11px] shrink-0">Rateio Exato + 75% Retorno</span>
                </div>
                <p className="font-mono-num text-[11px] text-slate-700">
                  Estorno ≤ Valor Devolvido · Devolução na loja paga 75% ao entreg.
                </p>
                <p className="text-[11px] text-slate-500">
                  Nunca desconta gorjeta nem cobra dobrado; se já foi pago, lança em Saldo Devedor.
                </p>
              </div>
            </div>

            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-900 text-white text-[11px] font-bold uppercase">
                    <th className="py-2.5 px-3">Operação / Regra</th>
                    <th className="py-2.5 px-3">Parâmetro Atual</th>
                    <th className="py-2.5 px-3">Fórmula Aplicada</th>
                    <th className="py-2.5 px-3">Proteção Contra Prejuízo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-orange-50/20">
                    <td className="py-2.5 px-3 font-extrabold text-slate-900">
                      Comissão sobre Pedido (Loja)
                    </td>
                    <td className="py-2.5 px-3 font-mono-num font-extrabold text-[#FF6A00]">
                      {formatPctLabel(admPlatformRules.taxaLojaAppPct)}% BTM /{' '}
                      {formatPctLabel(Math.max(0, 100 - admPlatformRules.taxaLojaAppPct))}% Loja
                    </td>
                    <td className="py-2.5 px-3 text-slate-700 font-mono-num text-[11px]">
                      Taxa Loja = Subtotal × {formatPctLabel(admPlatformRules.taxaLojaAppPct)}%
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 text-[11px]">
                      Cálculo em centavos inteiros; soma fecha 100% sem sobra nem falta.
                    </td>
                  </tr>
                  <tr className="hover:bg-orange-50/20">
                    <td className="py-2.5 px-3 font-extrabold text-slate-900">
                      Entrega pelo App (Frete + Split)
                    </td>
                    <td className="py-2.5 px-3 font-mono-num font-extrabold text-[#FF6A00]">
                      {formatBRL(admPlatformRules.entregadorAppTaxaInicial)} +{' '}
                      {formatBRL(admPlatformRules.entregadorAppValorKm)}/km ·{' '}
                      {formatPctLabel(admPlatformRules.taxaEntregadorAppPct)}% BTM
                    </td>
                    <td className="py-2.5 px-3 text-slate-700 font-mono-num text-[11px]">
                      Entregador = Frete ×{' '}
                      {formatPctLabel(Math.max(0, 100 - admPlatformRules.taxaEntregadorAppPct))}% · App = Frete ×{' '}
                      {formatPctLabel(admPlatformRules.taxaEntregadorAppPct)}%
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 text-[11px]">
                      Calculado pela distância real de rota GPS; taxa do App fica oculta no App do Entregador.
                    </td>
                  </tr>
                  <tr className="hover:bg-orange-50/20">
                    <td className="py-2.5 px-3 font-extrabold text-slate-900">
                      Frete Grátis c/ Entregador do App
                    </td>
                    <td className="py-2.5 px-3 font-bold text-emerald-700">Subsidiado pela Loja</td>
                    <td className="py-2.5 px-3 text-slate-700 font-mono-num text-[11px]">
                      Cliente paga Frete R$ 0,00 · Loja absorve o frete real
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 text-[11px]">
                      Entregador recebe 100% da corrida normalmente e o App nunca fica negativo.
                    </td>
                  </tr>
                  <tr className="hover:bg-orange-50/20">
                    <td className="py-2.5 px-3 font-extrabold text-slate-900">
                      Cupom de Desconto
                    </td>
                    <td className="py-2.5 px-3 font-bold text-slate-800">Teto de Segurança</td>
                    <td className="py-2.5 px-3 text-slate-700 font-mono-num text-[11px]">
                      Desconto ≤ (Subtotal + Frete) − Repasse Entregador
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 text-[11px]">
                      Cupom alto nunca zera o pagamento do entregador nem gera saldo negativo.
                    </td>
                  </tr>
                  <tr className="hover:bg-orange-50/20">
                    <td className="py-2.5 px-3 font-extrabold text-slate-900">
                      Retirada / Histórico antigo
                    </td>
                    <td className="py-2.5 px-3 font-bold text-slate-800">Sem frete App</td>
                    <td className="py-2.5 px-3 text-slate-700 font-mono-num text-[11px]">
                      Taxa App incide sobre Subtotal · Pedidos novos sempre via entregador do App
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 text-[11px]">
                      Repasse Entregador App = R$ 0,00; loja recebe líquido corretamente.
                    </td>
                  </tr>
                  <tr className="hover:bg-orange-50/20">
                    <td className="py-2.5 px-3 font-extrabold text-slate-900">
                      Pagamento em Dinheiro
                    </td>
                    <td className="py-2.5 px-3 font-bold text-amber-700">Acerto por Saldo Devedor</td>
                    <td className="py-2.5 px-3 text-slate-700 font-mono-num text-[11px]">
                      Débito = Dinheiro Recebido − Parte Própria (Loja ou Entreg.)
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 text-[11px]">
                      Impede pagar dobrado quem já recebeu em espécie; baixa em &quot;Receber Débito&quot; entra no Caixa.
                    </td>
                  </tr>
                  <tr className="hover:bg-orange-50/20">
                    <td className="py-2.5 px-3 font-extrabold text-slate-900">
                      Gorjeta do Entregador
                    </td>
                    <td className="py-2.5 px-3 font-bold text-emerald-700">100% Entregador</td>
                    <td className="py-2.5 px-3 text-slate-700 font-mono-num text-[11px]">
                      Carteira BTM do Cliente → +100% Saldo Entregador
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 text-[11px]">
                      Debita da carteira do cliente em transação atômica antes de creditar o entregador.
                    </td>
                  </tr>
                  <tr className="hover:bg-orange-50/20">
                    <td className="py-2.5 px-3 font-extrabold text-slate-900">
                      Devolução / Reembolso
                    </td>
                    <td className="py-2.5 px-3 font-bold text-red-700">Rateio Exato + 75% Retorno</td>
                    <td className="py-2.5 px-3 text-slate-700 font-mono-num text-[11px]">
                      Estorno ≤ Valor Devolvido · Devolução na loja paga 75% ao entreg.
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 text-[11px]">
                      Nunca desconta gorjeta nem cobra dobrado; se já foi pago, lança em Saldo Devedor.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Planilha de Conferência de Repasses por Pedido */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
            <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Planilha de Conferência por Pedido ({financialAudit.filteredRows.length})
                </h3>
                <p className="text-[11px] text-slate-500">
                  Pedidos pagos confirmados — conferência automática de cada centavo distribuído.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#FF6A00] absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={planilhaSearch}
                    onChange={(e) => setPlanilhaSearch(e.target.value)}
                    placeholder="Buscar #pedido, loja, cliente..."
                    className="h-8 pl-8 pr-2.5 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-700 cursor-pointer select-none px-2.5 h-8 rounded-lg border border-slate-200 bg-slate-50">
                  <input
                    type="checkbox"
                    checked={planilhaOnlyDivergent}
                    onChange={(e) => setPlanilhaOnlyDivergent(e.target.checked)}
                    className="accent-[#FF6A00]"
                  />
                  Só divergentes ({financialAudit.divergentRows.length})
                </label>
              </div>
            </div>

            {/* Lista vertical no celular (Planilha de Conferência) */}
            <div className="md:hidden divide-y divide-slate-200 text-xs">
              {financialAudit.filteredRows.slice(0, 120).map((r) => (
                <div
                  key={r.pedido.id}
                  className={`p-3.5 space-y-2 ${r.audit.ok ? '' : 'bg-red-50/60'}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-extrabold text-slate-900 break-words">
                        #{r.pedido.id} · {r.lojaNome}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {r.pedido.clienteNome || 'Cliente'} · {r.forma} · {formatOrderStatusLabel(r.pedido.status, r.pedido)}
                      </p>
                      <p className="text-[10px] font-mono-num text-slate-400">
                        {formatDateTime(r.pedido.createdAt)}
                      </p>
                    </div>
                    {r.audit.ok ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        OK
                      </span>
                    ) : (
                      <span
                        title={r.audit.motivo}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-100 text-red-700 text-[10px] font-extrabold shrink-0"
                      >
                        <AlertTriangle className="w-3 h-3" />
                        {formatBRL(r.audit.diferencaCents / 100)}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[11px] bg-slate-50 border border-slate-100 rounded-lg p-2 font-mono-num">
                    <span className="text-slate-600">Subtotal: <strong className="text-slate-900">{formatBRL(r.subtotalCents / 100)}</strong></span>
                    <span className="text-slate-600">Frete: <strong className="text-slate-900">{formatBRL(r.freteCents / 100)}</strong></span>
                    <span className="text-amber-700">Cupom: <strong>{r.cupomCents > 0 ? `-${formatBRL(r.cupomCents / 100)}` : 'R$ 0,00'}</strong></span>
                    <span className="text-slate-900">Cliente: <strong>{formatBRL(r.audit.totalClienteCents / 100)}</strong></span>
                    <span className="text-slate-700">Loja: <strong className="text-slate-900">{formatBRL(r.audit.valorLojaCents / 100)}</strong></span>
                    <span className="text-slate-700">Entreg.: <strong className="text-slate-900">{formatBRL(r.audit.valorEntregadorCents / 100)}</strong></span>
                    <span className="text-emerald-700">Gorjeta: <strong>{formatBRL(r.audit.gorjetaCents / 100)}</strong></span>
                    <span className="text-[#FF6A00]">Taxa BTM: <strong>{formatBRL(r.audit.valorAppCents / 100)}</strong></span>
                  </div>
                </div>
              ))}
              {financialAudit.filteredRows.length === 0 && (
                <p className="py-8 px-4 text-center text-xs text-slate-500">
                  Nenhum pedido pago encontrado para os filtros aplicados.
                </p>
              )}
              {financialAudit.filteredRows.length > 0 && (
                <div className="p-3.5 bg-slate-100 border-t-2 border-slate-300 space-y-1.5 text-[11px] font-mono-num">
                  <div className="flex items-center justify-between font-extrabold text-slate-900">
                    <span className="uppercase">TOTAIS ({financialAudit.filteredRows.length} pedidos)</span>
                    <span className="text-emerald-700">
                      {financialAudit.divergentRows.length === 0 ? '100% OK' : 'AUDITAR'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    <span>Subtotal: <strong>{formatBRL(financialAudit.totals.subtotalCents / 100)}</strong></span>
                    <span>Frete: <strong>{formatBRL(financialAudit.totals.freteCents / 100)}</strong></span>
                    <span className="text-amber-700">Cupom: <strong>-{formatBRL(financialAudit.totals.cupomCents / 100)}</strong></span>
                    <span>Cliente: <strong>{formatBRL(financialAudit.totals.totalClienteCents / 100)}</strong></span>
                    <span>Loja: <strong>{formatBRL(financialAudit.totals.valorLojaCents / 100)}</strong></span>
                    <span>Entreg.: <strong>{formatBRL(financialAudit.totals.valorEntregadorCents / 100)}</strong></span>
                    <span className="text-emerald-700">Gorjeta: <strong>{formatBRL(financialAudit.totals.gorjetaCents / 100)}</strong></span>
                    <span className="text-[#FF6A00]">Taxa BTM: <strong>{formatBRL(financialAudit.totals.valorAppCents / 100)}</strong></span>
                  </div>
                </div>
              )}
            </div>

            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FF6A00] text-white text-[11px] font-bold uppercase">
                    <th className="py-2.5 px-3">#Pedido</th>
                    <th className="py-2.5 px-3">Loja / Cliente</th>
                    <th className="py-2.5 px-3">Pagto</th>
                    <th className="py-2.5 px-3 text-right">Subtotal</th>
                    <th className="py-2.5 px-3 text-right">Frete</th>
                    <th className="py-2.5 px-3 text-right">Cupom</th>
                    <th className="py-2.5 px-3 text-right">Total Cliente</th>
                    <th className="py-2.5 px-3 text-right">Repasse Loja</th>
                    <th className="py-2.5 px-3 text-right">Entregador</th>
                    <th className="py-2.5 px-3 text-right">Gorjeta</th>
                    <th className="py-2.5 px-3 text-right">Taxa BTM</th>
                    <th className="py-2.5 px-3 text-center">Conferência</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {financialAudit.filteredRows.slice(0, 120).map((r) => (
                    <tr
                      key={r.pedido.id}
                      className={r.audit.ok ? 'hover:bg-orange-50/20' : 'bg-red-50/60'}
                    >
                      <td className="py-2 px-3 font-mono-num font-extrabold text-slate-900 whitespace-nowrap">
                        <div>#{r.pedido.id}</div>
                        <div className="text-[10px] font-normal text-slate-500">
                          {formatDateTime(r.pedido.createdAt)}
                        </div>
                      </td>
                      <td className="py-2 px-3">
                        <div className="font-bold text-slate-900">{r.lojaNome}</div>
                        <div className="text-[11px] text-slate-500">
                          {r.pedido.clienteNome || 'Cliente'} · {formatOrderStatusLabel(r.pedido.status, r.pedido)}
                        </div>
                      </td>
                      <td className="py-2 px-3 font-bold text-slate-700 whitespace-nowrap">
                        {r.forma}
                      </td>
                      <td className="py-2 px-3 text-right font-mono-num tabular-nums text-slate-700 whitespace-nowrap">
                        {formatBRL(r.subtotalCents / 100)}
                      </td>
                      <td className="py-2 px-3 text-right font-mono-num tabular-nums text-slate-700 whitespace-nowrap">
                        {formatBRL(r.freteCents / 100)}
                      </td>
                      <td className="py-2 px-3 text-right font-mono-num tabular-nums text-amber-700 whitespace-nowrap">
                        {r.cupomCents > 0 ? `-${formatBRL(r.cupomCents / 100)}` : 'R$ 0,00'}
                      </td>
                      <td className="py-2 px-3 text-right font-mono-num tabular-nums font-extrabold text-slate-900 whitespace-nowrap">
                        {formatBRL(r.audit.totalClienteCents / 100)}
                      </td>
                      <td className="py-2 px-3 text-right font-mono-num tabular-nums font-bold text-slate-800 whitespace-nowrap">
                        {formatBRL(r.audit.valorLojaCents / 100)}
                      </td>
                      <td className="py-2 px-3 text-right font-mono-num tabular-nums font-bold text-slate-800 whitespace-nowrap">
                        {formatBRL(r.audit.valorEntregadorCents / 100)}
                      </td>
                      <td className="py-2 px-3 text-right font-mono-num tabular-nums font-bold text-emerald-700 whitespace-nowrap">
                        {formatBRL(r.audit.gorjetaCents / 100)}
                      </td>
                      <td className="py-2 px-3 text-right font-mono-num tabular-nums font-extrabold text-[#FF6A00] whitespace-nowrap">
                        {formatBRL(r.audit.valorAppCents / 100)}
                      </td>
                      <td className="py-2 px-3 text-center whitespace-nowrap">
                        {r.audit.ok ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                            <CheckCircle2 className="w-3 h-3" />
                            OK
                          </span>
                        ) : (
                          <span
                            title={r.audit.motivo}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-100 text-red-700 text-[10px] font-extrabold"
                          >
                            <AlertTriangle className="w-3 h-3" />
                            {formatBRL(r.audit.diferencaCents / 100)}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {financialAudit.filteredRows.length === 0 && (
                    <tr>
                      <td colSpan={12} className="py-8 text-center text-slate-500">
                        Nenhum pedido pago encontrado para os filtros aplicados.
                      </td>
                    </tr>
                  )}
                </tbody>
                {financialAudit.filteredRows.length > 0 && (
                  <tfoot>
                    <tr className="bg-slate-100 border-t-2 border-slate-300 font-extrabold text-slate-900">
                      <td colSpan={3} className="py-2.5 px-3 uppercase text-[11px]">
                        TOTAIS ({financialAudit.filteredRows.length} pedidos)
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums whitespace-nowrap">
                        {formatBRL(financialAudit.totals.subtotalCents / 100)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums whitespace-nowrap">
                        {formatBRL(financialAudit.totals.freteCents / 100)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums text-amber-700 whitespace-nowrap">
                        -{formatBRL(financialAudit.totals.cupomCents / 100)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums whitespace-nowrap">
                        {formatBRL(financialAudit.totals.totalClienteCents / 100)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums whitespace-nowrap">
                        {formatBRL(financialAudit.totals.valorLojaCents / 100)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums whitespace-nowrap">
                        {formatBRL(financialAudit.totals.valorEntregadorCents / 100)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums text-emerald-700 whitespace-nowrap">
                        {formatBRL(financialAudit.totals.gorjetaCents / 100)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums text-[#FF6A00] whitespace-nowrap">
                        {formatBRL(financialAudit.totals.valorAppCents / 100)}
                      </td>
                      <td className="py-2.5 px-3 text-center text-[10px] font-extrabold text-emerald-700">
                        {financialAudit.divergentRows.length === 0 ? '100% OK' : 'AUDITAR'}
                      </td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ==================== B) PAGAMENTOS — PAGAR LOJISTA ==================== */}
      {subTab === 'LOJISTAS' && (
        <div className="space-y-4">
          {/* Filtros */}
          <div className="bg-white border border-orange-200 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-[#FF6A00] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={lojaSearch}
                onChange={(e) => setLojaSearch(e.target.value)}
                placeholder="Filtrar por loja ou chave Pix..."
                className="w-full h-9 pl-9 pr-3 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <select
              value={lojaStatusFilter}
              onChange={(e) => setLojaStatusFilter(e.target.value as StatusPayFilter)}
              className="h-9 px-2.5 rounded-lg border border-orange-200 bg-white text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF6A00]"
            >
              <option value="TODOS">Status: Todos</option>
              <option value="A_PAGAR">A pagar (com saldo)</option>
              <option value="PAGOS">Pagos</option>
            </select>

            <select
              value={lojaCityFilter}
              onChange={(e) => setLojaCityFilter(e.target.value)}
              className="h-9 px-2.5 rounded-lg border border-orange-200 bg-white text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF6A00]"
            >
              <option value="TODAS">Cidade: Todas</option>
              {cidadesLojas.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={lojaPeriodFilter}
              onChange={(e) => setLojaPeriodFilter(e.target.value as PeriodFilter)}
              className="h-9 px-2.5 rounded-lg border border-orange-200 bg-white text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF6A00]"
            >
              <option value="TODOS">Período: Todo o histórico</option>
              <option value="HOJE">Hoje</option>
              <option value="7D">Últimos 7 dias</option>
              <option value="30D">Últimos 30 dias</option>
            </select>
          </div>

          {/* Lista vertical no celular (Pagar Lojista) */}
          <div className="md:hidden bg-white border border-slate-200 rounded-xl shadow-xs divide-y divide-slate-200 overflow-hidden">
            {filteredLojistas.map((l) => {
              const rep = lojaRepasseSummaryMap.get(Number(l.id));
              const saldoCents = rep ? rep.pendingCents : 0;
              const pagoTotalCents = rep ? rep.paidTotalCents : 0;
              const lastPaidRep = rep?.lastPaid ?? null;
              const lastPay = lastPayByLojaId.get(Number(l.id));
              const custInfo = lojaCustomerPayMap.get(Number(l.id));
              const hasOrders = Boolean(
                custInfo && (custInfo.confirmedCount > 0 || custInfo.unconfirmedCount > 0)
              );
              const canPay = saldoCents > 0;
              const latestOrder = custInfo?.recentOrders[0];
              const pixKey = normalizeValidPixKey(l.chavePix);
              const copyId = `loja-mob-${l.id}`;
              return (
                <div key={l.id} className="p-3.5 space-y-2.5 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="font-extrabold text-sm text-slate-900 break-words">{l.nome}</p>
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-extrabold font-mono-num text-slate-700">
                          #{l.id}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        {l.cidade || '-'}
                        {rep && rep.pendingPedidosCount > 0
                          ? ` · ${rep.pendingPedidosCount} pedido(s) pendente(s)`
                          : ''}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[10px] font-bold uppercase text-slate-500">A receber</p>
                      <p className="font-mono-num tabular-nums font-extrabold text-sm text-[#FF6A00]">
                        {formatBRL(saldoCents / 100)}
                      </p>
                      {toCents(l.saldoDevedor) > 0 && (
                        <p className="text-[10px] font-extrabold text-red-600">
                          Débito: {formatBRL(l.saldoDevedor)}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1.5">
                    <span className="text-slate-600">
                      Já pago:{' '}
                      <strong className="font-mono-num text-emerald-700">
                        {formatBRL(pagoTotalCents / 100)}
                      </strong>
                    </span>
                    {lastPaidRep ? (
                      <span className="text-slate-600">
                        Último: <strong className="text-emerald-700">Pago</strong> · {formatIsoDateBR(lastPaidRep.dataPix)} ({formatBRL(lastPaidRep.valorCents / 100)})
                      </span>
                    ) : lastPay ? (
                      <span className="text-slate-600">
                        Último: <strong className="text-emerald-700">Pago</strong> · {formatDateTime(lastPay.dataHora)}
                      </span>
                    ) : (
                      <span className="text-slate-400">Sem pagamento registrado</span>
                    )}
                  </div>

                  <div className="text-[11px] text-slate-700">
                    {custInfo && custInfo.totalClientePagoCents > 0 ? (
                      <div className="space-y-0.5">
                        <p className="font-bold text-slate-800">
                          Cliente:{' '}
                          <span className="font-mono-num">
                            {formatBRL(custInfo.totalClientePagoCents / 100)}
                          </span>{' '}
                          — No caixa:{' '}
                          {custInfo.jaEntrouNoCaixa ? (
                            <strong className="text-emerald-700">SIM</strong>
                          ) : custInfo.somenteDinheiro ? (
                            <strong className="text-amber-700">Dinheiro c/ entregador</strong>
                          ) : (
                            <strong className="text-red-600">NÃO</strong>
                          )}
                        </p>
                        {latestOrder && (
                          <p className="text-slate-600">
                            {latestOrder.clienteNome} pagou{' '}
                            <strong className="font-mono-num">
                              {formatBRL(latestOrder.valorTotalCents / 100)}
                            </strong>{' '}
                            ({latestOrder.formaPagamento})
                            {custInfo.confirmedCount > 1
                              ? ` · +${custInfo.confirmedCount - 1} pedido(s)`
                              : ''}
                          </p>
                        )}
                      </div>
                    ) : hasOrders ? (
                      <span className="text-red-600 font-extrabold">
                        Já entrou no caixa: NÃO (aguardando pagamento do cliente)
                      </span>
                    ) : (
                      <span className="text-slate-400">Sem pedidos vinculados</span>
                    )}
                  </div>

                  <div className="text-[11px] text-slate-600 space-y-0.5">
                    {pixKey ? (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="break-all">
                          Pix: <strong className="font-mono-num text-slate-900">{pixKey}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => void handleCopyPixKey(pixKey, copyId)}
                          className="h-6 px-2 rounded-md border border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FF6A00] hover:text-white text-[#FF6A00] text-[10px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedPixKeyId === copyId ? (
                            <>
                              <Check className="w-3 h-3" />
                              Copiado
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              Copiar
                            </>
                          )}
                        </button>
                      </div>
                    ) : (
                      <p className="font-mono-num text-slate-500">Pix: Não cadastrado</p>
                    )}
                    <p className="text-[10px] text-amber-800 font-bold">
                      Titular: {l.nome} (Pix só para titular com nome da loja)
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-0.5">
                    {toCents(l.saldoDevedor) > 0 && (
                      <button
                        type="button"
                        disabled={isWorking}
                        onClick={() => openReceiveDebtModal('LOJA', l)}
                        className="flex-1 h-9 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold cursor-pointer disabled:opacity-40"
                      >
                        Receber Débito
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={isWorking || !canPay}
                      title={
                        saldoCents <= 0
                          ? 'Repasse já quitado — sem novo saldo pendente'
                          : 'Pagar repasse pendente da loja (exige PIN de 4 dígitos)'
                      }
                      onClick={() =>
                        openPayModal('LOJA', {
                          ...l,
                          saldoReceber: (saldoCents / 100).toFixed(2),
                        })
                      }
                      className="flex-1 h-9 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {saldoCents <= 0 ? 'Quitado' : `Pagar ${formatBRL(saldoCents / 100)}`}
                    </button>
                  </div>
                </div>
              );
            })}
            {filteredLojistas.length === 0 && (
              <p className="py-8 px-4 text-center text-xs text-slate-500">
                Nenhum lojista encontrado com os filtros selecionados.
              </p>
            )}
          </div>

          {/* Tabela de Lojistas (desktop) */}
          <div className="hidden md:block bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-xs">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FF6A00] text-white text-[11px] font-bold uppercase">
                  <th className="py-2.5 px-3">Lojista</th>
                  <th className="py-2.5 px-3">Pagamento do Cliente no Caixa</th>
                  <th className="py-2.5 px-3">Chave Pix</th>
                  <th className="py-2.5 px-3 text-right">A Receber</th>
                  <th className="py-2.5 px-3 text-right">Já Pago</th>
                  <th className="py-2.5 px-3">Último Pagamento</th>
                  <th className="py-2.5 px-3 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLojistas.map((l) => {
                  const rep = lojaRepasseSummaryMap.get(Number(l.id));
                  const saldoCents = rep ? rep.pendingCents : 0;
                  const pagoTotalCents = rep ? rep.paidTotalCents : 0;
                  const lastPaidRep = rep?.lastPaid ?? null;
                  const lastPay = lastPayByLojaId.get(Number(l.id));
                  const custInfo = lojaCustomerPayMap.get(Number(l.id));
                  const hasOrders = Boolean(
                    custInfo && (custInfo.confirmedCount > 0 || custInfo.unconfirmedCount > 0)
                  );
                  const canPay = saldoCents > 0;
                  const latestOrder = custInfo?.recentOrders[0];
                  return (
                    <tr key={l.id} className="hover:bg-orange-50/30">
                      <td className="py-2.5 px-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="font-extrabold text-slate-900">{l.nome}</p>
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-extrabold font-mono-num text-slate-700">
                            #{l.id}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {l.cidade || '-'}
                          {rep && rep.pendingPedidosCount > 0
                            ? ` · ${rep.pendingPedidosCount} ped. pendente(s)`
                            : ''}
                        </p>
                      </td>
                      <td className="py-2.5 px-3 text-[11px]">
                        {custInfo && custInfo.totalClientePagoCents > 0 ? (
                          <div className="space-y-0.5">
                            <p className="font-bold text-slate-800">
                              Valor do pedido do cliente:{' '}
                              <span className="font-mono-num">
                                {formatBRL(custInfo.totalClientePagoCents / 100)}
                              </span>{' '}
                              — Já entrou no caixa:{' '}
                              {custInfo.jaEntrouNoCaixa ? (
                                <strong className="text-emerald-700">SIM</strong>
                              ) : custInfo.somenteDinheiro ? (
                                <strong className="text-amber-700">Dinheiro c/ entregador</strong>
                              ) : (
                                <strong className="text-red-600">NÃO</strong>
                              )}
                            </p>
                            {latestOrder && (
                              <p className="text-slate-600">
                                Cliente <strong>{latestOrder.clienteNome}</strong> pagou{' '}
                                <strong className="font-mono-num">
                                  {formatBRL(latestOrder.valorTotalCents / 100)}
                                </strong>{' '}
                                ({latestOrder.formaPagamento})
                                {custInfo.confirmedCount > 1
                                  ? ` · +${custInfo.confirmedCount - 1} pedido(s)`
                                  : ''}
                              </p>
                            )}
                          </div>
                        ) : hasOrders ? (
                          <span className="text-red-600 font-extrabold">
                            Já entrou no caixa: NÃO (aguardando pagamento do cliente)
                          </span>
                        ) : (
                          <span className="text-slate-400">Sem pedidos vinculados</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-[11px] text-slate-600">
                        {(() => {
                          const pixKey = normalizeValidPixKey(l.chavePix);
                          const copyId = `loja-row-${l.id}`;
                          return (
                            <div className="space-y-1 min-w-[200px]">
                              {pixKey ? (
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="text-slate-600">
                                    Chave Pix:{' '}
                                    <strong className="font-mono-num text-slate-900 break-all">
                                      {pixKey}
                                    </strong>
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => void handleCopyPixKey(pixKey, copyId)}
                                    className="h-6 px-2 rounded-md border border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FF6A00] hover:text-white hover:border-[#FF6A00] text-[#FF6A00] text-[10px] font-extrabold inline-flex items-center gap-1 transition-colors cursor-pointer"
                                  >
                                    {copiedPixKeyId === copyId ? (
                                      <>
                                        <Check className="w-3 h-3" />
                                        Copiado
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-3 h-3" />
                                        Copiar
                                      </>
                                    )}
                                  </button>
                                </div>
                              ) : (
                                <p className="font-mono-num text-slate-500">
                                  Pix: Não cadastrado
                                </p>
                              )}
                              <p className="text-[11px] text-slate-700">
                                Titular do Pix: <strong className="text-slate-900">{l.nome}</strong>
                              </p>
                              <p className="text-[10px] font-bold text-amber-800">
                                Pix só será pago para titular com nome da loja
                              </p>
                            </div>
                          );
                        })()}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums font-extrabold text-[#FF6A00]">
                        <div>{formatBRL(saldoCents / 100)}</div>
                        {toCents(l.saldoDevedor) > 0 && (
                          <div className="text-[10px] font-extrabold text-red-600 mt-0.5">
                            Débito: {formatBRL(l.saldoDevedor)}
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums font-bold text-emerald-700">
                        {formatBRL(pagoTotalCents / 100)}
                      </td>
                      <td className="py-2.5 px-3 text-[11px] text-slate-600">
                        {lastPaidRep ? (
                          <div className="space-y-0.5">
                            <p>
                              <strong className="text-emerald-700">Pago</strong> ·{' '}
                              {lastPaidRep.formaPagamento || 'Pix'} · {formatIsoDateBR(lastPaidRep.dataPix)}
                            </p>
                            <p className="text-[11px] font-bold text-emerald-700 font-mono-num">
                              {formatBRL(lastPaidRep.valorCents / 100)}
                            </p>
                          </div>
                        ) : lastPay ? (
                          <div className="space-y-0.5">
                            <p>
                              <strong className="text-emerald-700">Pago</strong> ·{' '}
                              {lastPay.formaPagamento} · {formatDateTime(lastPay.dataHora)}
                            </p>
                            <p className="text-[11px] font-bold text-emerald-700 font-mono-num">
                              {formatBRL(lastPay.valor)}
                            </p>
                          </div>
                        ) : (
                          <span className="text-slate-400">Nenhum registrado</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <div className="inline-flex items-center justify-end gap-1.5 flex-wrap">
                          {toCents(l.saldoDevedor) > 0 && (
                            <button
                              type="button"
                              disabled={isWorking}
                              onClick={() => openReceiveDebtModal('LOJA', l)}
                              className="h-8 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-40"
                            >
                              Receber Débito
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={isWorking || !canPay}
                            title={
                              saldoCents <= 0
                                ? 'Repasse já quitado — sem novo saldo pendente'
                                : 'Pagar repasse pendente da loja (exige PIN de 4 dígitos)'
                            }
                            onClick={() =>
                              openPayModal('LOJA', {
                                ...l,
                                saldoReceber: (saldoCents / 100).toFixed(2),
                              })
                            }
                            className="h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            {saldoCents <= 0 ? 'Quitado' : 'Pagar'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filteredLojistas.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-500">
                      Nenhum lojista encontrado com os filtros selecionados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagamentos já realizados para Lojistas */}
          {filteredLojistaPagamentos.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5 shadow-xs">
              <h3 className="text-xs font-extrabold uppercase text-slate-700">
                Pagamentos Efetuados para Lojistas ({filteredLojistaPagamentos.length})
              </h3>
              <div className="divide-y divide-slate-100 text-xs">
                {filteredLojistaPagamentos.slice(0, 20).map((m) => {
                  const fallbackInfo = m.alvoId ? lojaCustomerPayMap.get(m.alvoId)?.recentOrders[0] : undefined;
                  return (
                    <div
                      key={m.id}
                      className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                    >
                      <div className="space-y-0.5">
                        <div>
                          <span className="font-extrabold text-slate-900">{m.paraQuem}</span>
                          {m.cidade ? <span className="text-slate-500"> · {m.cidade}</span> : null}
                          <span className="text-slate-500"> · {m.formaPagamento}</span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {formatDateTime(m.dataHora)} · Pago por {m.quemFez} · {m.motivo}
                        </p>
                        {m.pedidosRef && m.pedidosRef.length > 0 ? (
                          <p className="text-[11px] font-bold text-emerald-700">
                            {m.pedidosRef
                              .slice(0, 3)
                              .map(
                                (ref) =>
                                  `Cliente ${ref.clienteNome} pagou ${formatBRL(ref.valorTotal)} (Pedido #${ref.pedidoId})`
                              )
                              .join(' · ')}
                          </p>
                        ) : m.clienteNome && m.valorClientePago ? (
                          <p className="text-[11px] font-bold text-emerald-700">
                            Cliente {m.clienteNome} pagou {formatBRL(m.valorClientePago)}
                          </p>
                        ) : fallbackInfo ? (
                          <p className="text-[11px] font-bold text-emerald-700">
                            Cliente {fallbackInfo.clienteNome} pagou{' '}
                            {formatBRL(fallbackInfo.valorTotalCents / 100)} (Pedido #{fallbackInfo.pedidoId})
                          </p>
                        ) : null}
                      </div>
                      <div className="text-right">
                        <span className="font-mono-num tabular-nums font-extrabold text-emerald-700">
                          {formatBRL(m.valor)}
                        </span>
                        <p className="text-[10px] font-bold uppercase text-emerald-700">Pago</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== C) PAGAMENTOS — PAGAR ENTREGADOR ==================== */}
      {subTab === 'ENTREGADORES' && (
        <div className="space-y-4">
          {/* Filtros */}
          <div className="bg-white border border-orange-200 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-[#FF6A00] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={driverSearch}
                onChange={(e) => setDriverSearch(e.target.value)}
                placeholder="Filtrar por entregador ou chave Pix..."
                className="w-full h-9 pl-9 pr-3 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <select
              value={driverStatusFilter}
              onChange={(e) => setDriverStatusFilter(e.target.value as StatusPayFilter)}
              className="h-9 px-2.5 rounded-lg border border-orange-200 bg-white text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF6A00]"
            >
              <option value="TODOS">Status: Todos</option>
              <option value="A_PAGAR">A pagar (com saldo)</option>
              <option value="PAGOS">Pagos</option>
            </select>

            <select
              value={driverPeriodFilter}
              onChange={(e) => setDriverPeriodFilter(e.target.value as PeriodFilter)}
              className="h-9 px-2.5 rounded-lg border border-orange-200 bg-white text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF6A00]"
            >
              <option value="TODOS">Período: Todo o histórico</option>
              <option value="HOJE">Hoje</option>
              <option value="7D">Últimos 7 dias</option>
              <option value="30D">Últimos 30 dias</option>
            </select>
          </div>

          {/* Lista vertical no celular (Pagar Entregador) */}
          <div className="md:hidden bg-white border border-slate-200 rounded-xl shadow-xs divide-y divide-slate-200 overflow-hidden">
            {filteredEntregadores.map((e) => {
              const saldoCents = Math.max(0, toCents(e.saldoReceber));
              const lastPay = lastPayByDriverId.get(e.id);
              const brk = driverEarningsBreakdown.get(e.id) ?? {
                corridas: 0,
                entregasCents: 0,
                gorjetasCents: 0,
              };
              const custInfo = driverCustomerPayMap.get(e.id);
              const hasOrders = Boolean(
                custInfo && (custInfo.confirmedCount > 0 || custInfo.unconfirmedCount > 0)
              );
              const hasManualBonus = movimentacoes.some(
                (m) =>
                  m.tipo === 'BONUS_SALDO_ENTREGADOR' &&
                  m.alvoTipo === 'ENTREGADOR' &&
                  m.alvoId === e.id
              );
              const paymentConfirmed =
                !hasOrders || Boolean(custInfo && custInfo.confirmedCount > 0) || hasManualBonus;
              const caixaHasSaldo = metrics.saldoEmCaixaCents > 0;
              const canPay = saldoCents > 0 && paymentConfirmed && caixaHasSaldo;
              const latestOrder = custInfo?.recentOrders[0];
              const pixKey = normalizeValidPixKey(e.pix);
              const copyId = `driver-mob-${e.id}`;
              return (
                <div key={e.id} className="p-3.5 space-y-2.5 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-extrabold text-sm text-slate-900 break-words">{e.nome}</p>
                      <p className="text-[11px] text-slate-500">
                        {e.cidade || '-'} · {brk.corridas} corrida(s)
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[10px] font-bold uppercase text-slate-500">A receber</p>
                      <p className="font-mono-num tabular-nums font-extrabold text-sm text-[#FF6A00]">
                        {formatBRL(saldoCents / 100)}
                      </p>
                      {toCents(e.saldoDevedor) > 0 && (
                        <p className="text-[10px] font-extrabold text-red-600">
                          Débito: {formatBRL(e.saldoDevedor)}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1.5 font-mono-num">
                    <span className="text-slate-700">
                      Entregas: <strong>{formatBRL(brk.entregasCents / 100)}</strong>
                    </span>
                    <span className="text-emerald-700 font-bold">
                      Gorjetas: {formatBRL(brk.gorjetasCents / 100)}
                    </span>
                    <span className="text-emerald-700 font-bold">
                      Já pago: {formatBRL(e.totalPago)}
                    </span>
                  </div>

                  <div className="text-[11px] text-slate-700">
                    {custInfo && custInfo.totalClientePagoCents > 0 ? (
                      <div className="space-y-0.5">
                        <p className="font-bold text-slate-800">
                          Cliente:{' '}
                          <span className="font-mono-num">
                            {formatBRL(custInfo.totalClientePagoCents / 100)}
                          </span>{' '}
                          — No caixa:{' '}
                          {custInfo.jaEntrouNoCaixa ? (
                            <strong className="text-emerald-700">SIM</strong>
                          ) : custInfo.somenteDinheiro ? (
                            <strong className="text-amber-700">Dinheiro c/ entregador</strong>
                          ) : (
                            <strong className="text-red-600">NÃO</strong>
                          )}
                        </p>
                        {latestOrder && (
                          <p className="text-slate-600">
                            {latestOrder.clienteNome} pagou{' '}
                            <strong className="font-mono-num">
                              {formatBRL(latestOrder.valorTotalCents / 100)}
                            </strong>{' '}
                            ({latestOrder.formaPagamento})
                          </p>
                        )}
                      </div>
                    ) : hasOrders ? (
                      <span className="text-red-600 font-extrabold">
                        Já entrou no caixa: NÃO
                      </span>
                    ) : (
                      <span className="text-slate-400">Sem entregas vinculadas</span>
                    )}
                  </div>

                  <div className="text-[11px] text-slate-600 space-y-0.5">
                    {pixKey ? (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="break-all">
                          Pix: <strong className="font-mono-num text-slate-900">{pixKey}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => void handleCopyPixKey(pixKey, copyId)}
                          className="h-6 px-2 rounded-md border border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FF6A00] hover:text-white text-[#FF6A00] text-[10px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedPixKeyId === copyId ? (
                            <>
                              <Check className="w-3 h-3" />
                              Copiado
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              Copiar
                            </>
                          )}
                        </button>
                      </div>
                    ) : (
                      <p className="font-mono-num text-slate-500">Pix: Não cadastrado</p>
                    )}
                    <p className="text-[10px] text-amber-800 font-bold">
                      Titular: {e.nome} (Pix só para titular com nome do entregador)
                    </p>
                    {lastPay ? (
                      <p className="text-[11px] text-slate-600">
                        Último: <strong className="text-emerald-700">Pago</strong> · {lastPay.formaPagamento} · {formatDateTime(lastPay.dataHora)}
                      </p>
                    ) : (
                      <p className="text-[11px] text-slate-400">Sem pagamento registrado</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-0.5">
                    {toCents(e.saldoDevedor) > 0 && (
                      <button
                        type="button"
                        disabled={isWorking}
                        onClick={() => openReceiveDebtModal('ENTREGADOR', e)}
                        className="flex-1 h-9 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold cursor-pointer disabled:opacity-40"
                      >
                        Receber Débito
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={isWorking || !canPay}
                      title={
                        saldoCents <= 0
                          ? 'Sem saldo pendente'
                          : !paymentConfirmed
                          ? 'Travado: pagamento do cliente ainda não entrou no Caixa'
                          : !caixaHasSaldo
                          ? 'Travado: saldo confirmado em Caixa insuficiente'
                          : 'Pagar entregador (exige PIN de 4 dígitos)'
                      }
                      onClick={() => openPayModal('ENTREGADOR', e)}
                      className="flex-1 h-9 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {saldoCents <= 0
                        ? 'Quitado'
                        : !paymentConfirmed
                        ? 'Aguard. Cliente'
                        : !caixaHasSaldo
                        ? 'Sem Saldo'
                        : 'Pagar'}
                    </button>
                  </div>
                </div>
              );
            })}
            {filteredEntregadores.length === 0 && (
              <p className="py-8 px-4 text-center text-xs text-slate-500">
                Nenhum entregador encontrado com os filtros selecionados.
              </p>
            )}
          </div>

          {/* Tabela de Entregadores (desktop) */}
          <div className="hidden md:block bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-xs">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FF6A00] text-white text-[11px] font-bold uppercase">
                  <th className="py-2.5 px-3">Entregador</th>
                  <th className="py-2.5 px-3">Pagamento do Cliente no Caixa</th>
                  <th className="py-2.5 px-3 text-right">Entregas + Gorjetas</th>
                  <th className="py-2.5 px-3 text-right">A Receber</th>
                  <th className="py-2.5 px-3 text-right">Já Pago</th>
                  <th className="py-2.5 px-3">Último Pagamento</th>
                  <th className="py-2.5 px-3 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredEntregadores.map((e) => {
                  const saldoCents = Math.max(0, toCents(e.saldoReceber));
                  const lastPay = lastPayByDriverId.get(e.id);
                  const brk = driverEarningsBreakdown.get(e.id) ?? {
                    corridas: 0,
                    entregasCents: 0,
                    gorjetasCents: 0,
                  };
                  const custInfo = driverCustomerPayMap.get(e.id);
                  const hasOrders = Boolean(
                    custInfo && (custInfo.confirmedCount > 0 || custInfo.unconfirmedCount > 0)
                  );
                  const hasManualBonus = movimentacoes.some(
                    (m) =>
                      m.tipo === 'BONUS_SALDO_ENTREGADOR' &&
                      m.alvoTipo === 'ENTREGADOR' &&
                      m.alvoId === e.id
                  );
                  const paymentConfirmed =
                    !hasOrders || Boolean(custInfo && custInfo.confirmedCount > 0) || hasManualBonus;
                  const caixaHasSaldo = metrics.saldoEmCaixaCents > 0;
                  const canPay = saldoCents > 0 && paymentConfirmed && caixaHasSaldo;
                  const latestOrder = custInfo?.recentOrders[0];
                  return (
                    <tr key={e.id} className="hover:bg-orange-50/30">
                      <td className="py-2.5 px-3">
                        {(() => {
                          const pixKey = normalizeValidPixKey(e.pix);
                          const copyId = `driver-row-${e.id}`;
                          return (
                            <div className="space-y-1 min-w-[210px]">
                              <p className="font-extrabold text-slate-900">{e.nome}</p>
                              <p className="text-[11px] text-slate-500">
                                {e.cidade || '-'} · {brk.corridas} corrida(s)
                              </p>
                              {pixKey ? (
                                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                                  <span className="text-slate-600">
                                    Chave Pix:{' '}
                                    <strong className="font-mono-num text-slate-900 break-all">
                                      {pixKey}
                                    </strong>
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => void handleCopyPixKey(pixKey, copyId)}
                                    className="h-6 px-2 rounded-md border border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FF6A00] hover:text-white hover:border-[#FF6A00] text-[#FF6A00] text-[10px] font-extrabold inline-flex items-center gap-1 transition-colors cursor-pointer"
                                  >
                                    {copiedPixKeyId === copyId ? (
                                      <>
                                        <Check className="w-3 h-3" />
                                        Copiado
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-3 h-3" />
                                        Copiar
                                      </>
                                    )}
                                  </button>
                                </div>
                              ) : (
                                <p className="text-[11px] font-mono-num text-slate-500">
                                  Pix: Não cadastrado
                                </p>
                              )}
                              <p className="text-[11px] text-slate-700">
                                Titular do Pix: <strong className="text-slate-900">{e.nome}</strong>
                              </p>
                              <p className="text-[10px] font-bold text-amber-800">
                                Pix só será pago para titular com nome do entregador
                              </p>
                            </div>
                          );
                        })()}
                      </td>
                      <td className="py-2.5 px-3 text-[11px]">
                        {custInfo && custInfo.totalClientePagoCents > 0 ? (
                          <div className="space-y-0.5">
                            <p className="font-bold text-slate-800">
                              Pedido cliente:{' '}
                              <span className="font-mono-num">
                                {formatBRL(custInfo.totalClientePagoCents / 100)}
                              </span>{' '}
                              — Entrou no caixa:{' '}
                              {custInfo.jaEntrouNoCaixa ? (
                                <strong className="text-emerald-700">SIM</strong>
                              ) : custInfo.somenteDinheiro ? (
                                <strong className="text-amber-700">Dinheiro c/ entregador</strong>
                              ) : (
                                <strong className="text-red-600">NÃO</strong>
                              )}
                            </p>
                            {latestOrder && (
                              <p className="text-slate-600">
                                Cliente <strong>{latestOrder.clienteNome}</strong> pagou{' '}
                                <strong className="font-mono-num">
                                  {formatBRL(latestOrder.valorTotalCents / 100)}
                                </strong>{' '}
                                ({latestOrder.formaPagamento})
                              </p>
                            )}
                          </div>
                        ) : hasOrders ? (
                          <span className="text-red-600 font-extrabold">
                            Já entrou no caixa: NÃO
                          </span>
                        ) : (
                          <span className="text-slate-400">Sem entregas vinculadas</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums text-[11px] text-slate-700">
                        <div>Entregas: {formatBRL(brk.entregasCents / 100)}</div>
                        <div className="text-emerald-700 font-bold">
                          Gorjetas: {formatBRL(brk.gorjetasCents / 100)}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums font-extrabold text-[#FF6A00]">
                        <div>{formatBRL(saldoCents / 100)}</div>
                        {toCents(e.saldoDevedor) > 0 && (
                          <div className="text-[10px] font-extrabold text-red-600 mt-0.5">
                            Débito: {formatBRL(e.saldoDevedor)}
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-num tabular-nums font-bold text-emerald-700">
                        {formatBRL(e.totalPago)}
                      </td>
                      <td className="py-2.5 px-3 text-[11px] text-slate-600">
                        {lastPay ? (
                          <div className="space-y-0.5">
                            <p>
                              <strong className="text-emerald-700">Pago</strong> ·{' '}
                              {lastPay.formaPagamento} · {formatDateTime(lastPay.dataHora)}
                            </p>
                            {lastPay.clienteNome && lastPay.valorClientePago ? (
                              <p className="text-[11px] font-bold text-slate-700">
                                Cliente {lastPay.clienteNome} pagou {formatBRL(lastPay.valorClientePago)}
                              </p>
                            ) : latestOrder ? (
                              <p className="text-[11px] font-bold text-slate-700">
                                Cliente {latestOrder.clienteNome} pagou{' '}
                                {formatBRL(latestOrder.valorTotalCents / 100)}
                              </p>
                            ) : null}
                          </div>
                        ) : (
                          <span className="text-slate-400">Nenhum registrado</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <div className="inline-flex items-center justify-end gap-1.5 flex-wrap">
                          {toCents(e.saldoDevedor) > 0 && (
                            <button
                              type="button"
                              disabled={isWorking}
                              onClick={() => openReceiveDebtModal('ENTREGADOR', e)}
                              className="h-8 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-40"
                            >
                              Receber Débito
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={isWorking || !canPay}
                            title={
                              saldoCents <= 0
                                ? 'Sem saldo pendente'
                                : !paymentConfirmed
                                ? 'Travado: pagamento do cliente ainda não entrou no Caixa'
                                : !caixaHasSaldo
                                ? 'Travado: saldo confirmado em Caixa insuficiente'
                                : 'Pagar entregador (exige PIN de 4 dígitos)'
                            }
                            onClick={() => openPayModal('ENTREGADOR', e)}
                            className="h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            {saldoCents <= 0
                              ? 'Quitado'
                              : !paymentConfirmed
                              ? 'Aguard. Cliente'
                              : !caixaHasSaldo
                              ? 'Sem Saldo'
                              : 'Pagar'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filteredEntregadores.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-500">
                      Nenhum entregador encontrado com os filtros selecionados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagamentos já realizados para Entregadores */}
          {filteredDriverPagamentos.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5 shadow-xs">
              <h3 className="text-xs font-extrabold uppercase text-slate-700">
                Pagamentos Efetuados para Entregadores ({filteredDriverPagamentos.length})
              </h3>
              <div className="divide-y divide-slate-100 text-xs">
                {filteredDriverPagamentos.slice(0, 20).map((m) => {
                  const fallbackInfo = m.alvoId ? driverCustomerPayMap.get(m.alvoId)?.recentOrders[0] : undefined;
                  return (
                    <div
                      key={m.id}
                      className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                    >
                      <div className="space-y-0.5">
                        <div>
                          <span className="font-extrabold text-slate-900">{m.paraQuem}</span>
                          <span className="text-slate-500"> · {m.formaPagamento}</span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {formatDateTime(m.dataHora)} · Pago por {m.quemFez} · {m.motivo}
                        </p>
                        {m.pedidosRef && m.pedidosRef.length > 0 ? (
                          <p className="text-[11px] font-bold text-emerald-700">
                            {m.pedidosRef
                              .slice(0, 3)
                              .map(
                                (ref) =>
                                  `Cliente ${ref.clienteNome} pagou ${formatBRL(ref.valorTotal)} (Pedido #${ref.pedidoId})`
                              )
                              .join(' · ')}
                          </p>
                        ) : m.clienteNome && m.valorClientePago ? (
                          <p className="text-[11px] font-bold text-emerald-700">
                            Cliente {m.clienteNome} pagou {formatBRL(m.valorClientePago)}
                          </p>
                        ) : fallbackInfo ? (
                          <p className="text-[11px] font-bold text-emerald-700">
                            Cliente {fallbackInfo.clienteNome} pagou{' '}
                            {formatBRL(fallbackInfo.valorTotalCents / 100)} (Pedido #{fallbackInfo.pedidoId})
                          </p>
                        ) : null}
                      </div>
                      <div className="text-right">
                        <span className="font-mono-num tabular-nums font-extrabold text-emerald-700">
                          {formatBRL(m.valor)}
                        </span>
                        <p className="text-[10px] font-bold uppercase text-emerald-700">Pago</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== D) DEVOLUÇÃO / REEMBOLSO PARA CLIENTE ==================== */}
      {subTab === 'DEVOLUCOES' && (
        <div className="space-y-4">
          {invalidUnpaidRefundMovs.length > 0 && (
            <div className="rounded-xl bg-red-50 border-2 border-red-300 p-3.5 space-y-2">
              <p className="text-xs font-extrabold text-red-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                Atenção: existe(m) {invalidUnpaidRefundMovs.length} devolução(ões) lançada(s) em pedido(s) sem pagamento concluído. Remova para restaurar o Caixa:
              </p>
              <div className="space-y-1.5">
                {invalidUnpaidRefundMovs.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-lg bg-white border border-red-200 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <span>
                      <strong>Pedido #{m.pedidoId ?? '—'}</strong> · {m.paraQuem} ·{' '}
                      <strong className="text-red-700 font-mono-num">− {formatBRL(m.valor)}</strong>
                    </span>
                    <button
                      type="button"
                      disabled={isWorking}
                      onClick={() => {
                        setReverseRefundModal(m);
                        setReverseRefundPinInput('');
                      }}
                      className="h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
                    >
                      Estornar Lançamento Indevido
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white border border-orange-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'PENDENTES', label: `Pendentes (${pendingDevolucoesCount})` },
                  { id: 'TODOS', label: 'Todos Pagos' },
                  { id: 'DEVOLVIDOS', label: 'Já Devolvidos' },
                ] as Array<{ id: DevolucaoTabFilter; label: string }>
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setDevolucaoFilter(f.id)}
                  className={`h-8 px-3 rounded-lg text-xs font-extrabold whitespace-nowrap cursor-pointer ${
                    devolucaoFilter === f.id
                      ? 'bg-[#FF6A00] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-orange-50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 flex-1 justify-end">
              {isMainAdmin && (
                <button
                  type="button"
                  disabled={syncingMpRefunds || isWorking}
                  onClick={() => void handleSyncMpRefunds(false)}
                  className="h-9 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${syncingMpRefunds ? 'animate-spin' : ''}`} />
                  {syncingMpRefunds ? 'Sincronizando MP...' : 'Sincronizar Mercado Pago'}
                </button>
              )}
              <div className="relative flex-1 min-w-0 w-full sm:min-w-[220px] max-w-sm">
                <Search className="w-4 h-4 text-[#FF6A00] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={devolucaoSearch}
                  onChange={(e) => setDevolucaoSearch(e.target.value)}
                  placeholder="Buscar pedido #, cliente ou loja..."
                  className="w-full h-9 pl-9 pr-3 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                />
              </div>
            </div>
          </div>

          {/* Lista vertical no celular (Devoluções) */}
          <div className="md:hidden bg-white border border-slate-200 rounded-xl shadow-xs divide-y divide-slate-200 overflow-hidden">
            {pedidosDevolucao.slice(0, 60).map((p) => {
              const loja = lojasById.get(p.lojaId);
              const mov = movimentacoes.find(
                (m) => m.tipo === 'DEVOLUCAO_CLIENTE' && m.pedidoId === p.id
              );
              const isMpRefunded =
                p.status === 'REEMBOLSADO' || Boolean(p.reembolsoId);
              const isRefunded = Boolean(mov) || isMpRefunded;
              const elig = getPedidoRefundEligibility(p, isRefunded);
              const isInvalidUnpaidRefund = Boolean(mov) && !elig.wasPaid;
              const rawP = p as unknown as Record<string, unknown>;
              const waitRefIso = String(
                rawP.canceladoEm ||
                  p.devolucaoResolvidaEm ||
                  p.devolucaoIniciadaEm ||
                  p.travadoDesde ||
                  p.updatedAt ||
                  p.createdAt ||
                  ''
              );
              const motivoLabel = resolveRefundReasonLabel(p);
              const isBusyMp = mpRefundingPedidoId === p.id || isWorking;
              const isConfirmingMp = mpConfirmRefundId === p.id;
              const mpErr = mpRefundErrorByPedido[p.id] || '';
              const valorReembolsarCents = isRefunded
                ? toCents(p.reembolsoValor || mov?.valor || p.valorTotal)
                : elig.refundableCents;

              return (
                <div
                  key={p.id}
                  className={`p-3.5 space-y-2.5 text-xs ${
                    !isRefunded && elig.isPendingRefund ? 'bg-red-50/40' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-mono-num font-extrabold text-sm text-slate-900">
                        #{p.id} · {p.clienteNome}
                      </p>
                      <p className="text-[11px] text-slate-500 break-words">
                        {loja?.nome || `Loja #${p.lojaId}`} · {p.formaPagamento}
                      </p>
                      {p.mpPaymentId && (
                        <p className="text-[10px] font-mono-num text-slate-400">
                          MP #{p.mpPaymentId}
                        </p>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[10px] font-bold uppercase text-slate-500">Valor</p>
                      <p
                        className={`font-mono-num tabular-nums font-extrabold text-sm ${
                          !isRefunded && elig.isPendingRefund ? 'text-red-700' : 'text-slate-900'
                        }`}
                      >
                        {formatBRL(valorReembolsarCents / 100)}
                      </p>
                    </div>
                  </div>

                  <div className="text-[11px] space-y-1">
                    {isInvalidUnpaidRefund ? (
                      <span className="text-red-700 font-extrabold">
                        Devolução indevida (não pago)
                      </span>
                    ) : isRefunded ? (
                      <div className="space-y-0.5">
                        <span className="text-emerald-700 font-extrabold block">
                          {isMpRefunded
                            ? 'Reembolsado via Mercado Pago'
                            : `Devolvido${mov ? ` (${mov.formaPagamento})` : ''}`}
                        </span>
                        {p.reembolsoId && (
                          <span className="text-[10px] font-mono-num text-slate-500 block">
                            ID: {p.reembolsoId}
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <p className="font-bold text-red-800">{motivoLabel}</p>
                        <span className="inline-block text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                          {formatOrderStatusLabel(p.status, p)}
                        </span>
                      </div>
                    )}
                    {mpErr && (
                      <p className="rounded bg-red-100 border border-red-300 px-2 py-1 text-[11px] font-bold text-red-900">
                        {mpErr}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1.5">
                    {isRefunded ? (
                      <span className="font-mono-num text-slate-600">
                        Em: {formatDateTime(p.reembolsadoEm || mov?.dataHora || p.updatedAt)}
                      </span>
                    ) : (
                      <>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-100 text-red-800 font-extrabold">
                          <Clock className="w-3 h-3 shrink-0" />
                          {formatRefundWaitTime(waitRefIso, caixaNowMs)}
                        </span>
                        <span className="font-mono-num text-[10px] text-slate-500">
                          Desde {formatDateTime(waitRefIso)}
                        </span>
                      </>
                    )}
                  </div>

                  <div>
                    {isInvalidUnpaidRefund && mov ? (
                      <button
                        type="button"
                        disabled={isWorking}
                        onClick={() => {
                          setReverseRefundModal(mov);
                          setReverseRefundPinInput('');
                        }}
                        className="w-full h-9 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-40"
                      >
                        Remover Indevida
                      </button>
                    ) : isRefunded ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Reembolsado
                      </span>
                    ) : !elig.canRefund ? (
                      <span className="text-[11px] font-bold text-slate-400">
                        Pagamento não concluído
                      </span>
                    ) : (
                      <div className="space-y-2">
                        {!isConfirmingMp ? (
                          <button
                            type="button"
                            disabled={isBusyMp}
                            onClick={() => {
                              setMpRefundErrorByPedido((prev) => ({ ...prev, [p.id]: '' }));
                              setMpConfirmRefundId(p.id);
                            }}
                            className="w-full h-9 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 shadow-xs"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Reembolsar agora
                          </button>
                        ) : (
                          <div className="flex flex-wrap items-center justify-between gap-1.5 bg-red-100 border border-red-400 rounded-lg p-2">
                            <span className="text-[11px] font-black text-red-900">
                              Confirmar {formatBRL(valorReembolsarCents / 100)}?
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={isBusyMp}
                                onClick={() => void handleRealMpRefundNow(p)}
                                className="h-8 px-3 rounded-md bg-red-700 hover:bg-red-800 text-white text-[11px] font-black cursor-pointer disabled:opacity-50"
                              >
                                {mpRefundingPedidoId === p.id ? 'Reembolsando...' : 'Sim'}
                              </button>
                              <button
                                type="button"
                                disabled={isBusyMp}
                                onClick={() => setMpConfirmRefundId(null)}
                                className="h-8 px-2.5 rounded-md bg-white border border-slate-300 text-slate-700 text-[11px] font-bold cursor-pointer"
                              >
                                Não
                              </button>
                            </div>
                          </div>
                        )}
                        <button
                          type="button"
                          disabled={isBusyMp}
                          onClick={() => openRefundModal(p)}
                          className="w-full text-center text-[11px] font-bold text-slate-500 hover:text-slate-800 underline cursor-pointer disabled:opacity-40"
                        >
                          Baixa manual (Caixa)
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {pedidosDevolucao.length === 0 && (
              <p className="py-8 px-4 text-center text-xs text-slate-500">
                Nenhuma devolução pendente no momento.
              </p>
            )}
          </div>

          <div className="hidden md:block bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-xs">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FF6A00] text-white text-[11px] font-bold uppercase">
                  <th className="py-2.5 px-3">Pedido</th>
                  <th className="py-2.5 px-3">Cliente</th>
                  <th className="py-2.5 px-3">Motivo</th>
                  <th className="py-2.5 px-3 text-right">Valor</th>
                  <th className="py-2.5 px-3">Tempo Esperando</th>
                  <th className="py-2.5 px-3 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pedidosDevolucao.slice(0, 60).map((p) => {
                  const loja = lojasById.get(p.lojaId);
                  const mov = movimentacoes.find(
                    (m) => m.tipo === 'DEVOLUCAO_CLIENTE' && m.pedidoId === p.id
                  );
                  const isMpRefunded =
                    p.status === 'REEMBOLSADO' || Boolean(p.reembolsoId);
                  const isRefunded = Boolean(mov) || isMpRefunded;
                  const elig = getPedidoRefundEligibility(p, isRefunded);
                  const isInvalidUnpaidRefund = Boolean(mov) && !elig.wasPaid;
                  const rawP = p as unknown as Record<string, unknown>;
                  const waitRefIso = String(
                    rawP.canceladoEm ||
                      p.devolucaoResolvidaEm ||
                      p.devolucaoIniciadaEm ||
                      p.travadoDesde ||
                      p.updatedAt ||
                      p.createdAt ||
                      ''
                  );
                  const motivoLabel = resolveRefundReasonLabel(p);
                  const isBusyMp = mpRefundingPedidoId === p.id || isWorking;
                  const isConfirmingMp = mpConfirmRefundId === p.id;
                  const mpErr = mpRefundErrorByPedido[p.id] || '';
                  const valorReembolsarCents = isRefunded
                    ? toCents(p.reembolsoValor || mov?.valor || p.valorTotal)
                    : elig.refundableCents;

                  return (
                    <tr
                      key={p.id}
                      className={
                        !isRefunded && elig.isPendingRefund
                          ? 'bg-red-50/35 hover:bg-red-50/70'
                          : 'hover:bg-orange-50/30'
                      }
                    >
                      <td className="py-3 px-3 align-top">
                        <p className="font-mono-num font-extrabold text-slate-900">#{p.id}</p>
                        <p className="text-[11px] text-slate-500">
                          {loja?.nome || `Loja #${p.lojaId}`}
                        </p>
                        {p.mpPaymentId && (
                          <p className="text-[10px] font-mono-num text-slate-400">
                            MP #{p.mpPaymentId}
                          </p>
                        )}
                      </td>
                      <td className="py-3 px-3 align-top">
                        <p className="font-bold text-slate-900">{p.clienteNome}</p>
                        <p className="text-[11px] text-slate-500">{p.formaPagamento}</p>
                      </td>
                      <td className="py-3 px-3 align-top max-w-[260px]">
                        {isInvalidUnpaidRefund ? (
                          <span className="text-red-700 font-extrabold">
                            Devolução indevida (não pago)
                          </span>
                        ) : isRefunded ? (
                          <div className="space-y-0.5">
                            <span className="text-emerald-700 font-extrabold block">
                              {isMpRefunded
                                ? `Reembolsado via Mercado Pago`
                                : `Devolvido${mov ? ` (${mov.formaPagamento})` : ''}`}
                            </span>
                            {p.reembolsoId && (
                              <span className="text-[10px] font-mono-num text-slate-500 block">
                                ID: {p.reembolsoId}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="space-y-0.5">
                            <p className="font-bold text-red-800">{motivoLabel}</p>
                            <span className="inline-block text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                              {formatOrderStatusLabel(p.status, p)}
                            </span>
                          </div>
                        )}
                        {mpErr && (
                          <p className="mt-1.5 rounded bg-red-100 border border-red-300 px-2 py-1 text-[11px] font-bold text-red-900">
                            {mpErr}
                          </p>
                        )}
                      </td>
                      <td className="py-3 px-3 align-top text-right font-mono-num tabular-nums font-extrabold text-slate-900 whitespace-nowrap">
                        <span className={!isRefunded && elig.isPendingRefund ? 'text-red-700' : ''}>
                          {formatBRL(valorReembolsarCents / 100)}
                        </span>
                      </td>
                      <td className="py-3 px-3 align-top whitespace-nowrap">
                        {isRefunded ? (
                          <span className="font-mono-num text-[11px] text-slate-500">
                            {formatDateTime(p.reembolsadoEm || mov?.dataHora || p.updatedAt)}
                          </span>
                        ) : (
                          <div className="space-y-0.5">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-100 text-red-800 font-extrabold text-[11px]">
                              <Clock className="w-3 h-3 shrink-0" />
                              {formatRefundWaitTime(waitRefIso, caixaNowMs)}
                            </span>
                            <p className="font-mono-num text-[10px] text-slate-400">
                              Desde {formatDateTime(waitRefIso)}
                            </p>
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-3 align-top text-right">
                        {isInvalidUnpaidRefund && mov ? (
                          <button
                            type="button"
                            disabled={isWorking}
                            onClick={() => {
                              setReverseRefundModal(mov);
                              setReverseRefundPinInput('');
                            }}
                            className="h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-40"
                          >
                            Remover Indevida
                          </button>
                        ) : isRefunded ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Reembolsado
                          </span>
                        ) : !elig.canRefund ? (
                          <span className="text-[11px] font-bold text-slate-400">
                            Pagamento não concluído
                          </span>
                        ) : (
                          <div className="inline-flex flex-col items-end gap-1.5">
                            {!isConfirmingMp ? (
                              <button
                                type="button"
                                disabled={isBusyMp}
                                onClick={() => {
                                  setMpRefundErrorByPedido((prev) => ({ ...prev, [p.id]: '' }));
                                  setMpConfirmRefundId(p.id);
                                }}
                                className="h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-40 shadow-xs"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reembolsar agora
                              </button>
                            ) : (
                              <div className="flex items-center gap-1.5 bg-red-100 border border-red-400 rounded-lg px-2 py-1">
                                <span className="text-[11px] font-black text-red-900 whitespace-nowrap">
                                  Confirmar {formatBRL(valorReembolsarCents / 100)}?
                                </span>
                                <button
                                  type="button"
                                  disabled={isBusyMp}
                                  onClick={() => void handleRealMpRefundNow(p)}
                                  className="h-7 px-2.5 rounded-md bg-red-700 hover:bg-red-800 text-white text-[11px] font-black whitespace-nowrap cursor-pointer disabled:opacity-50"
                                >
                                  {mpRefundingPedidoId === p.id ? 'Reembolsando...' : 'Sim'}
                                </button>
                                <button
                                  type="button"
                                  disabled={isBusyMp}
                                  onClick={() => setMpConfirmRefundId(null)}
                                  className="h-7 px-2 rounded-md bg-white border border-slate-300 text-slate-700 text-[11px] font-bold cursor-pointer"
                                >
                                  Não
                                </button>
                              </div>
                            )}
                            <button
                              type="button"
                              disabled={isBusyMp}
                              onClick={() => openRefundModal(p)}
                              className="text-[10px] font-bold text-slate-500 hover:text-slate-800 underline cursor-pointer disabled:opacity-40"
                            >
                              Baixa manual (Caixa)
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {pedidosDevolucao.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-500">
                      Nenhuma devolução pendente no momento.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== E) HISTÓRICO / EXTRATO COMPLETO ==================== */}
      {subTab === 'EXTRATO' && (
        <div className="space-y-4">
          {/* Barra de conferência contábil */}
          <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span>
                Entradas:{' '}
                <strong className="font-mono-num tabular-nums text-emerald-700">
                  + {formatBRL(metrics.entradasCents / 100)}
                </strong>
              </span>
              <span className="text-slate-400">−</span>
              <span>
                Saídas:{' '}
                <strong className="font-mono-num tabular-nums text-slate-900">
                  {formatBRL(metrics.saidasCents / 100)}
                </strong>
              </span>
              <span className="text-slate-400">−</span>
              <span>
                Devoluções:{' '}
                <strong className="font-mono-num tabular-nums text-red-600">
                  {formatBRL(metrics.totalDevolucoesCents / 100)}
                </strong>
              </span>
              <span className="text-slate-400">=</span>
              <span>
                Saldo em Caixa:{' '}
                <strong className="font-mono-num tabular-nums text-[#FF6A00] text-sm">
                  {formatBRL(metrics.saldoEmCaixaCents / 100)}
                </strong>
              </span>
              {metrics.aReceberEntregadorCents > 0 && (
                <span className="text-amber-700 font-bold">
                  · A receber entregador: {formatBRL(metrics.aReceberEntregadorCents / 100)}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={isWorking}
                onClick={() => void handleMigrarEntradasAntigas()}
                className="h-8 px-3 rounded-lg bg-white hover:bg-orange-50 border border-orange-300 text-[#FF6A00] text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className="w-3 h-3" />
                Sincronizar Entradas
              </button>
              <span className="text-[11px] font-bold text-slate-500">
                {extratoRows.length} lançamento(s)
              </span>
            </div>
          </div>

          {/* Filtros do Extrato */}
          <div className="bg-white border border-orange-200 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-[#FF6A00] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={extratoSearch}
                onChange={(e) => setExtratoSearch(e.target.value)}
                placeholder="Buscar por cliente, loja, motivo, forma..."
                className="w-full h-9 pl-9 pr-3 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <div className="relative flex items-center">
              <Filter className="w-3.5 h-3.5 text-[#FF6A00] absolute left-3 pointer-events-none" />
              <select
                value={extratoDirFilter}
                onChange={(e) => setExtratoDirFilter(e.target.value as ExtratoDirFilter)}
                className="w-full h-9 pl-8 pr-2.5 rounded-lg border border-orange-200 bg-white text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF6A00]"
              >
                <option value="TODOS">Tipo: Todas movimentações</option>
                <option value="ENTRADA">Somente Entradas em Caixa</option>
                <option value="A_RECEBER">Somente A receber do entregador</option>
                <option value="SAIDA">Somente Saídas (Repasses e Saldos)</option>
                <option value="DEVOLUCAO">Somente Devoluções</option>
              </select>
            </div>

            <select
              value={extratoPeriodFilter}
              onChange={(e) => setExtratoPeriodFilter(e.target.value as PeriodFilter)}
              className="h-9 px-2.5 rounded-lg border border-orange-200 bg-white text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF6A00]"
            >
              <option value="TODOS">Período: Todo o histórico</option>
              <option value="HOJE">Hoje</option>
              <option value="7D">Últimos 7 dias</option>
              <option value="30D">Últimos 30 dias</option>
            </select>
          </div>

          {/* Lista vertical no celular (Extrato) */}
          <div className="md:hidden bg-white border border-slate-200 rounded-xl shadow-xs divide-y divide-slate-200 overflow-hidden">
            {extratoRows.slice(0, 120).map((row) => {
              const isIn = row.direcao === 'ENTRADA';
              const isCashRecv = row.direcao === 'A_RECEBER';
              const isDev = row.direcao === 'DEVOLUCAO';
              const linkedPedido = row.pedidoId
                ? pedidosByIdAll.get(Number(row.pedidoId)) ?? null
                : null;
              const msgCount = linkedPedido
                ? mensagensCountByPedidoId.get(linkedPedido.id) ?? 0
                : 0;
              const admFin = linkedPedido
                ? getPedidoAdmFinalizacaoInfo(linkedPedido, data.registros)
                : null;
              return (
                <div
                  key={row.id}
                  onClick={
                    linkedPedido
                      ? () => setSelectedExtratoPedidoId(linkedPedido.id)
                      : undefined
                  }
                  className={`p-3.5 space-y-1.5 text-xs ${
                    linkedPedido ? 'active:bg-[#FFF4EC] cursor-pointer' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span
                        className={`inline-flex items-center gap-1 font-extrabold text-[11px] ${
                          isIn
                            ? 'text-emerald-700'
                            : isCashRecv
                            ? 'text-amber-700'
                            : isDev
                            ? 'text-red-600'
                            : 'text-[#FF6A00]'
                        }`}
                      >
                        {isIn || isCashRecv ? (
                          <ArrowDownLeft className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        )}
                        {row.tipoLabel}
                      </span>
                      <p className="text-[10px] font-mono-num text-slate-500 mt-0.5">
                        {formatDateTime(row.dataHora)} · {row.formaPagamento}
                      </p>
                    </div>
                    <span
                      className={`font-mono-num tabular-nums font-extrabold text-sm shrink-0 ${
                        isIn
                          ? 'text-emerald-700'
                          : isCashRecv
                          ? 'text-amber-700'
                          : isDev
                          ? 'text-red-600'
                          : 'text-slate-900'
                      }`}
                    >
                      {isIn ? '+ ' : isCashRecv ? '⏳ ' : '− '}
                      {formatBRL(row.valorCents / 100)}
                    </span>
                  </div>

                  <p className="text-[12px] text-slate-900 break-words">
                    <span className="font-bold text-slate-800">{row.quemFez}</span>
                    <span className="text-slate-400"> → </span>
                    <span className="font-bold text-slate-900">{row.paraQuem}</span>
                  </p>

                  <p className="text-[11px] text-slate-600 break-words">{row.motivo}</p>

                  {row.clienteInfo && !isIn && !isCashRecv && (
                    <p className="text-[11px] font-bold text-emerald-700 break-words">
                      {row.clienteInfo}
                    </p>
                  )}

                  {linkedPedido && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {admFin?.finalizadoPorAdm && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-[10px] font-extrabold text-amber-900">
                          Finalizado pelo ADM
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF0E6] border border-orange-200 text-[10px] font-extrabold text-[#FF6A00]">
                        <MessageCircle className="w-3 h-3" />
                        {msgCount > 0
                          ? `${msgCount} msg · Ver conversas`
                          : 'Ver detalhes e conversas'}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
            {extratoRows.length === 0 && (
              <p className="py-8 px-4 text-center text-xs text-slate-500">
                Nenhuma movimentação encontrada para os filtros escolhidos.
              </p>
            )}
          </div>

          <div className="hidden md:block bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-xs">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FF6A00] text-white text-[11px] font-bold uppercase">
                  <th className="py-2.5 px-3">Data / Hora</th>
                  <th className="py-2.5 px-3">Tipo</th>
                  <th className="py-2.5 px-3">Quem fez → Para quem</th>
                  <th className="py-2.5 px-3">Forma</th>
                  <th className="py-2.5 px-3">Motivo / Descrição</th>
                  <th className="py-2.5 px-3 text-right">Valor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {extratoRows.slice(0, 120).map((row) => {
                  const isIn = row.direcao === 'ENTRADA';
                  const isCashRecv = row.direcao === 'A_RECEBER';
                  const isDev = row.direcao === 'DEVOLUCAO';
                  const linkedPedido = row.pedidoId
                    ? pedidosByIdAll.get(Number(row.pedidoId)) ?? null
                    : null;
                  const msgCount = linkedPedido
                    ? mensagensCountByPedidoId.get(linkedPedido.id) ?? 0
                    : 0;
                  const admFin = linkedPedido
                    ? getPedidoAdmFinalizacaoInfo(linkedPedido, data.registros)
                    : null;
                  return (
                    <tr
                      key={row.id}
                      onClick={
                        linkedPedido
                          ? () => setSelectedExtratoPedidoId(linkedPedido.id)
                          : undefined
                      }
                      className={
                        linkedPedido
                          ? 'hover:bg-[#FFF4EC] transition-colors cursor-pointer'
                          : 'hover:bg-slate-50/80'
                      }
                    >
                      <td className="py-2.5 px-3 font-mono-num text-[11px] text-slate-500 whitespace-nowrap">
                        {formatDateTime(row.dataHora)}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 font-extrabold ${
                            isIn
                              ? 'text-emerald-700'
                              : isCashRecv
                              ? 'text-amber-700'
                              : isDev
                              ? 'text-red-600'
                              : 'text-[#FF6A00]'
                          }`}
                        >
                          {isIn || isCashRecv ? (
                            <ArrowDownLeft className="w-3.5 h-3.5" />
                          ) : (
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          )}
                          {row.tipoLabel}
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="font-bold text-slate-800">{row.quemFez}</span>
                        <span className="text-slate-400"> → </span>
                        <span className="font-bold text-slate-900">{row.paraQuem}</span>
                      </td>
                      <td className="py-2.5 px-3 font-bold text-slate-700 whitespace-nowrap">
                        {row.formaPagamento}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600">
                        <div>{row.motivo}</div>
                        {row.clienteInfo && !isIn && !isCashRecv && (
                          <div className="text-[11px] font-bold text-emerald-700">
                            {row.clienteInfo}
                          </div>
                        )}
                        {linkedPedido && (
                          <div className="flex flex-wrap items-center gap-1.5 mt-1">
                            {admFin?.finalizadoPorAdm && (
                              <span className="px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-[10px] font-extrabold text-amber-900">
                                Finalizado pelo ADM
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF0E6] border border-orange-200 text-[10px] font-extrabold text-[#FF6A00]">
                              <MessageCircle className="w-3 h-3" />
                              {msgCount > 0
                                ? `${msgCount} msg · Ver conversas`
                                : 'Ver detalhes e conversas'}
                            </span>
                          </div>
                        )}
                      </td>
                      <td
                        className={`py-2.5 px-3 text-right font-mono-num tabular-nums font-extrabold whitespace-nowrap ${
                          isIn
                            ? 'text-emerald-700'
                            : isCashRecv
                            ? 'text-amber-700'
                            : isDev
                            ? 'text-red-600'
                            : 'text-slate-900'
                        }`}
                      >
                        {isIn ? '+ ' : isCashRecv ? '⏳ ' : '− '}
                        {formatBRL(row.valorCents / 100)}
                      </td>
                    </tr>
                  );
                })}
                {extratoRows.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-500">
                      Nenhuma movimentação encontrada para os filtros escolhidos.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== F) ÁREA EXCLUSIVA: ZERAR / LIMPAR SALDOS ==================== */}
      {subTab === 'ZERAR_SALDOS' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-red-600 to-[#FF6A00] text-white rounded-2xl p-5 shadow-md space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Trash2 className="w-5 h-5" />
                <h2 className="text-base font-extrabold">
                  Área Exclusiva · Limpar Saldos e Começar do Zero
                </h2>
              </div>
              {caixaResetAtIso && (
                <span className="text-[11px] font-bold bg-white/15 px-2.5 py-1 rounded-lg">
                  Última limpeza: {formatDateTime(caixaResetAtIso)}
                </span>
              )}
            </div>
            <p className="text-xs text-white/90 max-w-3xl leading-relaxed">
              Use este espaço exclusivo para zerar todos os saldos financeiros acumulados (Caixa,
              extrato, valores a pagar/pagos de lojistas e entregadores) e iniciar um novo ciclo
              limpo em <strong>R$ 0,00</strong>.
            </p>
          </div>

          {/* Resumo do que será zerado agora */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white border border-orange-200 rounded-xl p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase text-slate-500">Saldo atual em Caixa</p>
              <p className="text-xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-1">
                {formatBRL(metrics.saldoEmCaixaCents / 100)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {movimentacoes.length} lançamento(s) no extrato serão limpos
              </p>
            </div>

            <div className="bg-white border border-orange-200 rounded-xl p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase text-slate-500">Saldos das Lojas</p>
              <p className="text-xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1">
                {formatBRL(metrics.totalPagarLojistasCents / 100)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {data.lojas.length} loja(s) terão saldo e total pago zerados
              </p>
            </div>

            <div className="bg-white border border-orange-200 rounded-xl p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase text-slate-500">Saldos dos Entregadores</p>
              <p className="text-xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1">
                {formatBRL(metrics.totalPagarEntregadoresCents / 100)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {data.entregadores.length} entregador(es) terão saldo e total pago zerados
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase text-slate-500">
                Créditos dos Clientes (opcional)
              </p>
              <p className="text-xl font-extrabold font-mono-num tabular-nums text-blue-700 mt-1">
                {formatBRL(totalClientesCreditosCents / 100)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {data.clientes.length} cliente(s) · só zera se você marcar abaixo
              </p>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-xs text-emerald-900 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              <strong>Seus cadastros continuam intactos:</strong> nenhuma loja, entregador,
              cliente, cardápio ou conta será apagada. Somente os valores financeiros do Caixa e
              saldos são zerados para começar do zero.
            </span>
          </div>

          <form
            onSubmit={handleLimparSaldos}
            className="bg-white border-2 border-red-200 rounded-2xl p-5 space-y-4 shadow-xs"
          >
            <div className="flex items-center gap-2 border-b border-red-100 pb-2.5">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              <h3 className="text-sm font-extrabold text-red-700">
                Confirmar Limpeza dos Saldos (Exclusivo ADM)
              </h3>
            </div>

            <label className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={resetZerarClientes}
                onChange={(e) => setResetZerarClientes(e.target.checked)}
                className="w-4 h-4 accent-[#FF6A00]"
              />
              <span>
                Também zerar saldo de créditos/carteira dos clientes (
                {formatBRL(totalClientesCreditosCents / 100)})
              </span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Digite <span className="text-red-600 font-extrabold">ZERAR</span> para confirmar *
                </label>
                <input
                  type="text"
                  required
                  value={resetConfirmText}
                  onChange={(e) => setResetConfirmText(e.target.value)}
                  placeholder="ZERAR"
                  className="w-full h-10 px-3 rounded-lg border border-red-200 text-xs font-extrabold uppercase tracking-wider focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  PIN de 4 dígitos do Caixa *
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  required
                  value={resetPinInput}
                  onChange={(e) =>
                    setResetPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))
                  }
                  placeholder="••••"
                  className="w-full h-10 px-3 rounded-lg border border-red-200 text-sm font-mono-num font-extrabold tracking-widest focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={
                isWorking ||
                resetConfirmText.trim().toUpperCase() !== 'ZERAR' ||
                resetPinInput.length !== 4
              }
              className="h-11 px-6 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer disabled:opacity-45"
            >
              <Trash2 className="w-4 h-4" />
              Limpar Saldos e Começar do Zero
            </button>
          </form>
        </div>
      )}

      {/* ==================== MODAL: PAGAR LOJISTA / ENTREGADOR ==================== */}
      {payModal && (() => {
        const custInfo =
          payModal.tipo === 'LOJA'
            ? lojaCustomerPayMap.get(payModal.id)
            : driverCustomerPayMap.get(payModal.id);
        return (
          <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
            <div className="max-w-md w-full bg-white rounded-2xl border border-orange-200 overflow-hidden shadow-2xl max-h-[92dvh] overflow-y-auto apk-modal-card">
              <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
                <span className="text-sm font-extrabold">
                  {payModal.tipo === 'LOJA' ? 'Pagar Lojista' : 'Pagar Entregador'}
                </span>
                <button
                  type="button"
                  onClick={() => setPayModal(null)}
                  className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleConfirmPay} className="p-5 space-y-3.5">
                <div className="rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] p-3 text-xs space-y-1.5">
                  <p className="font-extrabold text-slate-900">{payModal.nome}</p>
                  {payModal.cidade && <p className="text-slate-600">Cidade: {payModal.cidade}</p>}
                  {(() => {
                    const modalPixKey = normalizeValidPixKey(payModal.chavePix);
                    const modalCopyId = `pay-modal-${payModal.tipo}-${payModal.id}`;
                    return (
                      <div className="rounded-lg bg-white border border-[#FFD6BA] p-2.5 space-y-1">
                        {modalPixKey ? (
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-slate-700 min-w-0 break-all">
                              Chave Pix:{' '}
                              <strong className="font-mono-num text-slate-900">
                                {modalPixKey}
                              </strong>
                            </p>
                            <button
                              type="button"
                              onClick={() => void handleCopyPixKey(modalPixKey, modalCopyId)}
                              className="h-7 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-extrabold inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
                            >
                              {copiedPixKeyId === modalCopyId ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  Copiado
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  Copiar
                                </>
                              )}
                            </button>
                          </div>
                        ) : (
                          <p className="text-slate-600 font-mono-num">
                            Pix: Não cadastrado
                          </p>
                        )}
                        <p className="text-slate-700">
                          Titular do Pix:{' '}
                          <strong className="text-slate-900">{payModal.nome}</strong>
                        </p>
                        <p className="text-[11px] font-bold text-amber-800 pt-0.5">
                          Pix só será pago para titular com nome da loja
                        </p>
                      </div>
                    );
                  })()}
                  <p className="font-bold text-[#FF6A00]">
                    Saldo a pagar: {formatBRL(payModal.saldoReceberCents / 100)}
                  </p>
                  <p className="text-[11px] text-slate-700">
                    Saldo disponível no Caixa:{' '}
                    <strong className="font-mono-num text-emerald-700">
                      {formatBRL(metrics.saldoEmCaixaCents / 100)}
                    </strong>
                  </p>
                </div>

                {/* Confirmação visual do pagamento do cliente */}
                {custInfo && custInfo.recentOrders.length > 0 && (
                  <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3 text-xs space-y-1">
                    <p className="font-extrabold text-emerald-800">
                      Valor do pedido do cliente:{' '}
                      {formatBRL(custInfo.totalClientePagoCents / 100)} — Já entrou no caixa:{' '}
                      {custInfo.jaEntrouNoCaixa ? 'SIM' : 'NÃO'}
                    </p>
                    {custInfo.recentOrders.slice(0, 3).map((ord) => (
                      <p key={ord.pedidoId} className="text-[11px] text-slate-700">
                        • Cliente <strong>{ord.clienteNome}</strong> pagou{' '}
                        <strong className="font-mono-num">
                          {formatBRL(ord.valorTotalCents / 100)}
                        </strong>{' '}
                        (Pedido #{ord.pedidoId} · {ord.formaPagamento})
                      </p>
                    ))}
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Valor a pagar (R$) *
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    required
                    readOnly={payModal.tipo === 'LOJA'}
                    value={payValorInput}
                    onChange={(e) => {
                      if (payModal.tipo === 'LOJA') return;
                      setPayValorInput(e.target.value.replace(/[^0-9.,]/g, ''));
                    }}
                    className={`w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00] ${
                      payModal.tipo === 'LOJA' ? 'bg-slate-50 text-slate-800 cursor-not-allowed' : ''
                    }`}
                  />
                  {payModal.tipo === 'LOJA' && (
                    <p className="text-[10px] text-slate-500 mt-1">
                      Fecha exatamente o repasse pendente acumulado (mesmo valor do Fechamento Mensal). Novos pedidos após o pagamento formam um novo pendente.
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Forma de pagamento *
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Pix', 'Dinheiro', 'Transferência'] as const).map((forma) => (
                      <button
                        key={forma}
                        type="button"
                        onClick={() => setPayForma(forma)}
                        className={`h-9 rounded-lg text-xs font-extrabold border transition-colors cursor-pointer ${
                          payForma === forma
                            ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-orange-50'
                        }`}
                      >
                        {forma}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Observação / Motivo
                  </label>
                  <input
                    type="text"
                    value={payMotivo}
                    onChange={(e) => setPayMotivo(e.target.value)}
                    placeholder="Ex: Saída - Repasse Lojista via Pix"
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                <div className="rounded-xl bg-slate-50 border border-orange-200 p-3 space-y-1.5">
                  <label className="block text-[11px] font-extrabold text-slate-800 flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-[#FF6A00]" />
                    PIN de Pagamento do ADM (4 dígitos) *
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    required
                    value={payPinInput}
                    onChange={(e) =>
                      setPayPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))
                    }
                    placeholder="Digite os 4 dígitos"
                    className="w-full h-10 px-3 rounded-lg border border-orange-300 bg-white text-base font-mono-num font-black tracking-[0.4em] text-center focus:outline-none focus:border-[#FF6A00]"
                  />
                  <p className="text-[10px] text-slate-500">
                    Você pode alterar este PIN em Ajuste Financeiro.
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setPayModal(null)}
                    className="h-10 px-4 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isWorking || payPinInput.length !== 4}
                    className="h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
                  >
                    Confirmar Pagamento
                  </button>
                </div>
              </form>
            </div>
          </div>
        );
      })()}

      {/* ==================== MODAL: DEVOLVER PARA CLIENTE ==================== */}
      {refundModalPedido && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-red-200 overflow-hidden shadow-2xl max-h-[92dvh] overflow-y-auto apk-modal-card">
            <div className="bg-red-600 text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <span className="text-sm font-extrabold">
                Devolver para Cliente — Pedido #{refundModalPedido.id}
              </span>
              <button
                type="button"
                onClick={() => setRefundModalPedido(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmRefund} className="p-5 space-y-3.5">
              <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs space-y-1">
                <p className="font-extrabold text-slate-900">
                  Cliente: {refundModalPedido.clienteNome}
                </p>
                <p className="text-slate-700">
                  Loja: {lojasById.get(refundModalPedido.lojaId)?.nome || `#${refundModalPedido.lojaId}`}
                </p>
                <p className="font-bold text-red-700">
                  Valor confirmado pago pelo cliente:{' '}
                  {formatBRL(getPedidoRefundEligibility(refundModalPedido).refundableCents / 100)}
                </p>
                <p className="text-[11px] text-red-800 pt-1">
                  Ao confirmar, o valor devolvido será descontado do Caixa e abatido automaticamente do repasse do lojista e do entregador (se ainda não foi pago).
                </p>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Valor a devolver (R$) *
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  required
                  value={refundValorInput}
                  onChange={(e) => setRefundValorInput(e.target.value.replace(/[^0-9.,]/g, ''))}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Forma de devolução *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Pix', 'Estorno', 'Crédito no App'] as const).map((forma) => (
                    <button
                      key={forma}
                      type="button"
                      onClick={() => setRefundForma(forma)}
                      className={`h-9 rounded-lg text-xs font-extrabold border transition-colors cursor-pointer ${
                        refundForma === forma
                          ? 'bg-red-600 text-white border-red-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-red-50'
                      }`}
                    >
                      {forma}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Motivo da devolução *
                </label>
                <textarea
                  required
                  rows={2}
                  value={refundMotivo}
                  onChange={(e) => setRefundMotivo(e.target.value)}
                  placeholder="Ex: Pedido veio errado / cliente não recebeu..."
                  className="w-full p-2.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="rounded-xl bg-red-50/60 border border-red-200 p-3 space-y-1.5">
                <label className="block text-[11px] font-extrabold text-red-900 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-red-600" />
                  PIN de Pagamento do ADM (4 dígitos) *
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  required
                  value={refundPinInput}
                  onChange={(e) =>
                    setRefundPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))
                  }
                  placeholder="Digite os 4 dígitos"
                  className="w-full h-10 px-3 rounded-lg border border-red-300 bg-white text-base font-mono-num font-black tracking-[0.4em] text-center focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setRefundModalPedido(null)}
                  className="h-10 px-4 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isWorking || refundPinInput.length !== 4}
                  className="h-10 px-5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
                >
                  Confirmar Devolução
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: REMOVER DEVOLUÇÃO INDEVIDA ==================== */}
      {reverseRefundModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-red-200 overflow-hidden shadow-2xl max-h-[92dvh] overflow-y-auto apk-modal-card">
            <div className="bg-red-600 text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <span className="text-sm font-extrabold">
                Remover Devolução Indevida — Pedido #{reverseRefundModal.pedidoId ?? '—'}
              </span>
              <button
                type="button"
                onClick={() => setReverseRefundModal(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmReverseInvalidRefund} className="p-5 space-y-3.5">
              <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs space-y-1">
                <p className="font-extrabold text-slate-900">
                  Cliente: {reverseRefundModal.paraQuem}
                </p>
                <p className="font-bold text-red-700">
                  Valor a remover do Caixa: {formatBRL(reverseRefundModal.valor)} ({reverseRefundModal.formaPagamento})
                </p>
                <p className="text-[11px] text-red-800 pt-1">
                  O cliente não concluiu o pagamento deste pedido. Ao confirmar, o lançamento será removido do Caixa, o saldo e o Lucro do App serão restaurados imediatamente e eventual Crédito no App lançado por engano será estornado.
                </p>
              </div>

              <div className="rounded-xl bg-red-50/60 border border-red-200 p-3 space-y-1.5">
                <label className="block text-[11px] font-extrabold text-red-900 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-red-600" />
                  PIN de Pagamento do ADM (4 dígitos) *
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  required
                  value={reverseRefundPinInput}
                  onChange={(e) =>
                    setReverseRefundPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))
                  }
                  placeholder="Digite os 4 dígitos"
                  className="w-full h-10 px-3 rounded-lg border border-red-300 bg-white text-base font-mono-num font-black tracking-[0.4em] text-center focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setReverseRefundModal(null)}
                  className="h-10 px-4 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isWorking || reverseRefundPinInput.length !== 4}
                  className="h-10 px-5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
                >
                  Confirmar e Corrigir Caixa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: RECEBER DÉBITO (SALDO DEVEDOR → ENTRADA NO CAIXA) ==================== */}
      {receiveDebtModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-emerald-200 overflow-hidden shadow-2xl max-h-[92dvh] overflow-y-auto apk-modal-card">
            <div className="bg-emerald-600 text-white px-4 sm:px-5 py-3.5 flex items-center justify-between shrink-0">
              <span className="text-sm font-extrabold">
                Receber Débito —{' '}
                {receiveDebtModal.tipo === 'LOJA' ? 'Lojista' : 'Entregador'}
              </span>
              <button
                type="button"
                onClick={() => setReceiveDebtModal(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmReceiveDebt} className="p-5 space-y-3.5">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs space-y-1">
                <p className="font-extrabold text-slate-900">{receiveDebtModal.nome}</p>
                {receiveDebtModal.cidade && (
                  <p className="text-slate-600">Cidade: {receiveDebtModal.cidade}</p>
                )}
                <p className="font-bold text-red-700">
                  Saldo devedor atual: {formatBRL(receiveDebtModal.saldoDevedorCents / 100)}
                </p>
                <p className="text-[11px] text-emerald-900 pt-0.5">
                  Ao confirmar, o valor recebido baixa do saldo devedor e entra automaticamente como{' '}
                  <strong>ENTRADA</strong> no Saldo Disponível em Caixa.
                </p>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Valor recebido (R$) *
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  required
                  value={receiveDebtValorInput}
                  onChange={(e) =>
                    setReceiveDebtValorInput(e.target.value.replace(/[^0-9.,]/g, ''))
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Forma de recebimento *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Pix', 'Dinheiro', 'Transferência'] as const).map((forma) => (
                    <button
                      key={forma}
                      type="button"
                      onClick={() => setReceiveDebtForma(forma)}
                      className={`h-9 rounded-lg text-xs font-extrabold border transition-colors cursor-pointer ${
                        receiveDebtForma === forma
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50'
                      }`}
                    >
                      {forma}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Observação / Motivo
                </label>
                <input
                  type="text"
                  value={receiveDebtMotivo}
                  onChange={(e) => setReceiveDebtMotivo(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3 space-y-1.5">
                <label className="block text-[11px] font-extrabold text-emerald-900 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-emerald-600" />
                  PIN de Pagamento do ADM (4 dígitos) *
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  required
                  value={receiveDebtPinInput}
                  onChange={(e) =>
                    setReceiveDebtPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))
                  }
                  placeholder="Digite os 4 dígitos"
                  className="w-full h-10 px-3 rounded-lg border border-emerald-300 bg-white text-base font-mono-num font-black tracking-[0.4em] text-center focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setReceiveDebtModal(null)}
                  className="h-10 px-4 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isWorking || receiveDebtPinInput.length !== 4}
                  className="h-10 px-5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
                >
                  Confirmar Recebimento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: DETALHES E CONVERSAS DO PEDIDO (CLIQUE NO EXTRATO) ==================== */}
      {selectedExtratoPedidoId !== null && (() => {
        const selectedPedido = pedidosByIdAll.get(selectedExtratoPedidoId);
        if (!selectedPedido) return null;
        const selectedLoja = lojasById.get(selectedPedido.lojaId);
        const selectedEnt = selectedPedido.entregadorId
          ? data.entregadores.find((e) => e.id === selectedPedido.entregadorId) ?? null
          : null;
        const pedidoAuditRegistros = (data.registros ?? []).filter((r) =>
          new RegExp(`#${selectedPedido.id}(?!\\d)`).test(String(r.descricao || ''))
        );
        return (
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
            onClick={() => setSelectedExtratoPedidoId(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-hidden shadow-2xl border border-orange-200 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-white/85 uppercase tracking-wide">
                    Registro do Pedido no Extrato
                  </p>
                  <h3 className="text-lg font-extrabold font-mono-num">
                    Pedido #{selectedPedido.id} · {formatOrderStatusLabel(selectedPedido.status, selectedPedido)}
                  </h3>
                  <p className="text-xs text-white/90 truncate mt-0.5">
                    {selectedLoja?.nome || `Loja #${selectedPedido.lojaId}`} · Cliente: {selectedPedido.clienteNome}
                    {selectedEnt ? ` · Entregador: ${selectedEnt.nome}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedExtratoPedidoId(null)}
                  className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono-num">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[11px] font-sans text-slate-500">Total Pedido</p>
                    <p className="font-extrabold text-slate-900 mt-0.5">
                      {formatBRL(selectedPedido.valorTotal)}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[11px] font-sans text-slate-500">Loja</p>
                    <p className="font-extrabold text-emerald-700 mt-0.5">
                      {formatBRL(selectedPedido.valorLoja)}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[11px] font-sans text-slate-500">Entregador</p>
                    <p className="font-extrabold text-slate-900 mt-0.5">
                      {formatBRL(selectedPedido.valorEntregador)}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-orange-50 border border-orange-200">
                    <p className="text-[11px] font-sans text-slate-600">BTM (App)</p>
                    <p className="font-extrabold text-[#FF6A00] mt-0.5">
                      {formatBRL(selectedPedido.valorApp)}
                    </p>
                  </div>
                </div>

                <AdmOrderConversationsPanel
                  pedido={selectedPedido}
                  clienteFotoUrl={
                    data.clientes.find((c) => c.id === selectedPedido.clienteId)?.fotoUrl
                  }
                  mensagens={data.pedidoMensagens ?? []}
                  registros={data.registros}
                  admNome={admNome}
                  onSendMessage={handleAdmExtratoSendMessage}
                />

                {pedidoAuditRegistros.length > 0 && (
                  <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                    <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200">
                      <h4 className="text-xs font-extrabold text-slate-800">
                        Registros de Auditoria do Pedido ({pedidoAuditRegistros.length})
                      </h4>
                    </div>
                    <div className="divide-y divide-slate-100 max-h-44 overflow-y-auto text-xs">
                      {pedidoAuditRegistros.slice(0, 15).map((reg) => (
                        <div key={reg.id} className="px-4 py-2.5 flex justify-between gap-2">
                          <span className="text-slate-700 break-words">{reg.descricao}</span>
                          <span className="text-[11px] font-mono-num text-slate-400 shrink-0">
                            {formatDateTime(reg.createdAt)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
