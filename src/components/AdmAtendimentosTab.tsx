import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ClienteAvatar } from './ClienteAvatar';
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  Award,
  Ban,
  Bike,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  Copy,
  CreditCard,
  Download,
  Edit3,
  FileText,
  MapPin,
  MessageCircle,
  Motorbike,
  Package,
  Phone,
  Plus,
  Receipt,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Star,
  Store,
  Trash2,
  Unlock,
  User,
  Users,
  Utensils,
  Wallet,
  X,
} from 'lucide-react';
import {
  AtendimentoAlvoTipo,
  AtendimentoSaldoMov,
  AtendimentoSaldoOperacao,
  BootstrapData,
  Cliente,
  Entregador,
  GfoodPlatformRules,
  Loja,
  Pedido,
  auditOrderFinancialSplit,
  formatBRL,
  formatDateTime,
  formatOrderStatusLabel,
  fromCents,
  getDriverVehicleDisplayLabel,
  getPedidoAdmFinalizacaoInfo,
  getVehicleMaxKm,
  isPedidoConfirmedPaid,
  isSameDay,
  parseAtendimentoSaldoMovs,
  parseCaixaMovimentacoes,
  parseDriverVehicleChangeRequests,
  toCents,
} from '../types/btm.ts';
import { isLojaOnlineAndOpen } from '../lib/loja-presence.ts';
import { getEffectiveDriverStatus } from '../lib/geo-validation.ts';
import {
  AdmFinalizacaoBanner,
  AdmOrderConversationsPanel,
  extractPedidoIdFromText,
} from './AdmOrderConversationsPanel.tsx';
import {
  compareByLastAccess,
  getLastAccessInfo,
  matchesLastAccessFilter,
  type LastAccessFilterMode,
  type LastAccessSortMode,
} from '../lib/last-access.ts';
import {
  AdmLastAccessControls,
  AdmLastAccessLine,
} from './AdmLastAccessLine.tsx';

export type AtendimentosSection = 'LOJAS' | 'CLIENTES' | 'ENTREGADORES' | 'PEDIDOS';

export type AtendimentosDetailView =
  | { type: 'LOJA'; id: number }
  | { type: 'CLIENTE'; id: number }
  | { type: 'ENTREGADOR'; id: number }
  | { type: 'PEDIDO'; id: number }
  | null;

interface ClientLedgerEntry {
  id: string;
  tipo: string;
  valorDelta: number;
  saldoAntes?: number;
  saldoDepois?: number;
  descricao: string;
  quemMexeu?: string;
  dataHora: string;
  pedidoId?: number | null;
}

export interface AdmAtendimentosTabProps {
  data: BootstrapData;
  admNome: string;
  isMainAdmin: boolean;
  isWorking: boolean;
  lockedCity: string;
  presenceNowMs: number;
  admPlatformRules: GfoodPlatformRules;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  runAdmCall: <T>(fn: () => Promise<T>, okMsg?: string) => Promise<T | null>;
  onRefresh: () => Promise<void>;
  onNotify: (type: 'ok' | 'err', text: string) => void;
  // Existing ADM action callbacks preserved inside the 4 sections
  onOpenAddLoja: () => void;
  onExportLojasBackup: () => void;
  exportingBackup: boolean;
  onOpenLojaGear: (loja: Loja) => void;
  onOpenAddDriver: () => void;
  onOpenFinalizeOrder: () => void;
  openDeliverableOrdersCount: number;
  onOpenDriverGear: (driver: Entregador) => void;
  onDecideVehicleChange: (reqId: string, decision: 'APROVAR' | 'NEGAR') => Promise<void>;
  vehicleReqBusyId: string | null;
  onOpenClientCoupon: (cli: Cliente) => void;
  onOpenDeleteClient: (cli: Cliente) => void;
  onOpenDeleteLoja: (loja: Loja) => void;
  onOpenDeleteDriver: (driver: Entregador) => void;
  onOpenClientGear: (cli: Cliente) => void;
  initialSection?: AtendimentosSection;
  resetDetailSignal?: number;
}

function normStr(v: string | null | undefined): string {
  return String(v ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

function digitsOnly(v: string | null | undefined): string {
  return String(v ?? '').replace(/\D/g, '');
}

function getInitials(name: string | null | undefined): string {
  const parts = String(name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'BT';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function isDriverBlocked(ent: Entregador, nowMs: number): boolean {
  if (ent.bloqueado) return true;
  if (ent.bloqueadoAte) {
    const until = Date.parse(ent.bloqueadoAte);
    if (Number.isFinite(until) && until > nowMs) return true;
  }
  return false;
}

function isLojaBlocked(loja: Loja): boolean {
  return Boolean(loja.bloqueadaAdm || (loja as { bloqueado?: boolean }).bloqueado);
}

function isWithinLastDays(iso: string | null | undefined, days: number, nowMs: number): boolean {
  if (!iso) return false;
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return false;
  return nowMs - ts <= days * 24 * 60 * 60 * 1000;
}

function isSameMonth(iso: string | null | undefined, now: Date): boolean {
  if (!iso) return false;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return false;
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
}

function formatMoneyInputValue(raw: string): number {
  const cleaned = raw
    .replace(/R\$/gi, '')
    .replace(/\s+/g, '')
    .replace(/\./g, '')
    .replace(',', '.');
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : NaN;
}

function AvatarFrame({
  src,
  name,
  fallbackIcon,
  size = 'md',
  onOrange = false,
}: {
  src?: string | null;
  name: string;
  fallbackIcon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  onOrange?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const sizeClass =
    size === 'lg'
      ? 'w-16 h-16 sm:w-20 sm:h-20 text-xl rounded-2xl'
      : size === 'sm'
      ? 'w-10 h-10 text-xs rounded-xl'
      : 'w-12 h-12 text-sm rounded-xl';

  const trimmedSrc = typeof src === 'string' ? src.trim() : '';
  const isSafeAvatar =
    trimmedSrc.length > 4 &&
    (trimmedSrc.startsWith('https://') ||
      trimmedSrc.startsWith('http://') ||
      trimmedSrc.startsWith('data:image/') ||
      trimmedSrc.startsWith('/'));
  const validSrc = isSafeAvatar && !failed;
  if (validSrc) {
    return (
      <img
        src={trimmedSrc}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${sizeClass} object-cover shrink-0 border-2 ${
          onOrange ? 'border-white/70 bg-white' : 'border-orange-100 bg-orange-50'
        }`}
      />
    );
  }
  return (
    <div
      className={`${sizeClass} shrink-0 flex items-center justify-center font-extrabold tracking-tight ${
        onOrange
          ? 'bg-white/20 text-white border-2 border-white/40'
          : 'bg-[#FFF0E5] text-[#FF6A00] border border-orange-200'
      }`}
    >
      {fallbackIcon ?? getInitials(name)}
    </div>
  );
}

export function AdmAtendimentosTab({
  data,
  admNome,
  isMainAdmin,
  isWorking,
  lockedCity,
  presenceNowMs,
  admPlatformRules,
  apiFetch,
  runAdmCall,
  onRefresh,
  onNotify,
  onOpenAddLoja,
  onExportLojasBackup,
  exportingBackup,
  onOpenLojaGear,
  onOpenAddDriver,
  onOpenFinalizeOrder,
  openDeliverableOrdersCount,
  onOpenDriverGear,
  onDecideVehicleChange,
  vehicleReqBusyId,
  onOpenClientCoupon,
  onOpenDeleteClient,
  onOpenDeleteLoja,
  onOpenDeleteDriver,
  onOpenClientGear,
  initialSection = 'LOJAS',
  resetDetailSignal,
}: AdmAtendimentosTabProps) {
  const [section, setSection] = useState<AtendimentosSection>(initialSection);
  const [detail, setDetail] = useState<AtendimentosDetailView>(null);
  const [globalQuery, setGlobalQuery] = useState('');

  // Extra quick filters for Pedidos section
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('TODOS');
  const [orderLojaFilter, setOrderLojaFilter] = useState<string>('ALL');

  // Último acesso / inatividade filter & sort (shared across Lojas, Clientes, Entregadores)
  const [accessSortMode, setAccessSortMode] = useState<LastAccessSortMode>('PADRAO');
  const [accessFilterMode, setAccessFilterMode] = useState<LastAccessFilterMode>('TODOS');

  // Detail sub-tabs
  const [clienteTab, setClienteTab] = useState<'PEDIDOS' | 'EXTRATO' | 'ENDERECOS'>('PEDIDOS');
  const [lojaTab, setLojaTab] = useState<'PEDIDOS' | 'EXTRATO' | 'CARDAPIO'>('PEDIDOS');
  const [entregadorTab, setEntregadorTab] = useState<'ENTREGAS' | 'EXTRATO' | 'AVALIACAO'>(
    'ENTREGAS'
  );
  const [pedidoExtratoOpen, setPedidoExtratoOpen] = useState(false);

  // Live Firestore client extrato
  const [clientLedger, setClientLedger] = useState<ClientLedgerEntry[]>([]);
  const [clientLedgerLoading, setClientLedgerLoading] = useState(false);

  // Balance action modal (Editar Saldo / Dar Saldo / Zerar Saldo) with mandatory 2-step confirmation
  const [saldoModal, setSaldoModal] = useState<{
    alvoTipo: AtendimentoAlvoTipo;
    alvoId: number;
    alvoNome: string;
    saldoAtualCents: number;
    operacao: AtendimentoSaldoOperacao;
  } | null>(null);
  const [saldoValorInput, setSaldoValorInput] = useState('');
  const [saldoMotivoInput, setSaldoMotivoInput] = useState('');
  const [saldoConfirmStep, setSaldoConfirmStep] = useState(false);
  const [saldoBusy, setSaldoBusy] = useState(false);

  // Pay modal (Pagar Loja / Pagar Entregador) with mandatory confirmation & Pix copy
  const [payModal, setPayModal] = useState<{
    tipo: 'LOJA' | 'ENTREGADOR';
    id: number;
    nome: string;
    pix: string;
    saldoReceberCents: number;
  } | null>(null);
  const [payValorInput, setPayValorInput] = useState('');
  const [payPinInput, setPayPinInput] = useState('');
  const [payConfirmStep, setPayConfirmStep] = useState(false);
  const [payBusy, setPayBusy] = useState(false);
  const [copiedPix, setCopiedPix] = useState(false);

  // Block confirmation modal
  const [blockModal, setBlockModal] = useState<{
    tipo: AtendimentoAlvoTipo;
    id: number;
    nome: string;
    currentlyBlocked: boolean;
  } | null>(null);
  const [blockBusy, setBlockBusy] = useState(false);

  useEffect(() => {
    if (resetDetailSignal && resetDetailSignal > 0) {
      setDetail(null);
    }
  }, [resetDetailSignal]);

  const loadClientExtrato = useCallback(
    async (clienteId: number) => {
      setClientLedgerLoading(true);
      try {
        const res = await apiFetch<{ items?: ClientLedgerEntry[] }>(
          `/api/adm/atendimentos/extrato-cliente/${clienteId}`
        );
        setClientLedger(Array.isArray(res?.items) ? res.items : []);
      } catch {
        setClientLedger([]);
      } finally {
        setClientLedgerLoading(false);
      }
    },
    [apiFetch]
  );

  useEffect(() => {
    if (detail?.type === 'CLIENTE') {
      void loadClientExtrato(detail.id);
    } else {
      setClientLedger([]);
    }
  }, [detail, loadClientExtrato]);

  // Parsed ledgers from BootstrapData configuracoes
  const atendimentoSaldoMovs = useMemo<AtendimentoSaldoMov[]>(
    () => parseAtendimentoSaldoMovs(data.configuracoes),
    [data.configuracoes]
  );
  const caixaMovs = useMemo(
    () => parseCaixaMovimentacoes(data.configuracoes),
    [data.configuracoes]
  );
  const pendingVehicleRequests = useMemo(
    () =>
      parseDriverVehicleChangeRequests(data.configuracoes).filter(
        (r) => r.status === 'PENDENTE'
      ),
    [data.configuracoes]
  );

  // Maps for fast lookups
  const lojasById = useMemo(() => {
    const map = new Map<number, Loja>();
    for (const l of data.lojas) map.set(l.id, l);
    return map;
  }, [data.lojas]);

  const clientesById = useMemo(() => {
    const map = new Map<number, Cliente>();
    for (const c of data.clientes) map.set(c.id, c);
    return map;
  }, [data.clientes]);

  const entregadoresById = useMemo(() => {
    const map = new Map<number, Entregador>();
    for (const e of data.entregadores) map.set(e.id, e);
    return map;
  }, [data.entregadores]);

  const pedidosById = useMemo(() => {
    const map = new Map<number, Pedido>();
    for (const p of data.pedidos) map.set(p.id, p);
    return map;
  }, [data.pedidos]);

  const mensagensCountByPedidoId = useMemo(() => {
    const map = new Map<number, number>();
    for (const m of data.pedidoMensagens ?? []) {
      const pid = Number(m.pedidoId);
      if (pid > 0) map.set(pid, (map.get(pid) ?? 0) + 1);
    }
    return map;
  }, [data.pedidoMensagens]);

  const handleAdmSendOrderMessage = useCallback(
    async (payload: {
      pedidoId: number;
      remetenteTipo: 'ADM';
      remetenteNome: string;
      mensagem: string;
    }) => {
      await apiFetch(`/api/pedidos/${payload.pedidoId}/mensagens`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      await onRefresh();
    },
    [apiFetch, onRefresh]
  );

  // Search matching across all 4 sections (nome, telefone, número do pedido, CPF, cidade)
  const qNorm = normStr(globalQuery);
  const qDigits = digitsOnly(globalQuery);

  const cityMatches = useCallback(
    (candidate: string | null | undefined) => {
      if (!lockedCity) return true;
      const nLocked = normStr(lockedCity);
      const nCand = normStr(candidate);
      return Boolean(nCand && (nCand === nLocked || nCand.includes(nLocked) || nLocked.includes(nCand)));
    },
    [lockedCity]
  );

  const filteredLojas = useMemo(() => {
    const list = data.lojas
      .filter((l) => cityMatches(l.cidade || l.endereco))
      .filter((l) => {
        if (accessFilterMode !== 'TODOS') {
          if (!matchesLastAccessFilter(getLastAccessInfo(l.ultimoAcesso, presenceNowMs), accessFilterMode)) {
            return false;
          }
        }
        if (!qNorm && !qDigits) return true;
        const hay = normStr(`${l.nome} ${l.categoria} ${l.cidade ?? ''} ${l.endereco} ${l.email}`);
        const numHay = digitsOnly(`${l.telefone ?? ''} ${l.documento ?? ''} ${l.id}`);
        return (qNorm && hay.includes(qNorm)) || (qDigits.length >= 2 && numHay.includes(qDigits));
      });
    if (accessSortMode === 'PADRAO') return list;
    return [...list].sort((a, b) =>
      compareByLastAccess(
        getLastAccessInfo(a.ultimoAcesso, presenceNowMs),
        getLastAccessInfo(b.ultimoAcesso, presenceNowMs),
        accessSortMode
      )
    );
  }, [data.lojas, cityMatches, accessFilterMode, accessSortMode, presenceNowMs, qNorm, qDigits]);

  const filteredClientes = useMemo(() => {
    const list = data.clientes
      .filter((c) => cityMatches(c.cidade || c.enderecoPadrao))
      .filter((c) => {
        if (accessFilterMode !== 'TODOS') {
          if (!matchesLastAccessFilter(getLastAccessInfo(c.ultimoAcesso, presenceNowMs), accessFilterMode)) {
            return false;
          }
        }
        if (!qNorm && !qDigits) return true;
        const hay = normStr(`${c.nome} ${c.email} ${c.cidade ?? ''} ${c.enderecoPadrao}`);
        const numHay = digitsOnly(`${c.telefone ?? ''} ${c.cpf ?? ''} ${c.id}`);
        return (qNorm && hay.includes(qNorm)) || (qDigits.length >= 2 && numHay.includes(qDigits));
      });
    if (accessSortMode === 'PADRAO') return list;
    return [...list].sort((a, b) =>
      compareByLastAccess(
        getLastAccessInfo(a.ultimoAcesso, presenceNowMs),
        getLastAccessInfo(b.ultimoAcesso, presenceNowMs),
        accessSortMode
      )
    );
  }, [data.clientes, cityMatches, accessFilterMode, accessSortMode, presenceNowMs, qNorm, qDigits]);

  const filteredEntregadores = useMemo(() => {
    const list = data.entregadores
      .filter((e) => cityMatches(e.cidade || e.endereco))
      .filter((e) => {
        if (accessFilterMode !== 'TODOS') {
          if (!matchesLastAccessFilter(getLastAccessInfo(e.ultimoAcesso, presenceNowMs), accessFilterMode)) {
            return false;
          }
        }
        if (!qNorm && !qDigits) return true;
        const hay = normStr(`${e.nome} ${e.email} ${e.veiculo} ${e.cidade ?? ''}`);
        const numHay = digitsOnly(`${e.telefone ?? ''} ${e.cpf ?? ''} ${e.id}`);
        return (qNorm && hay.includes(qNorm)) || (qDigits.length >= 2 && numHay.includes(qDigits));
      });
    if (accessSortMode === 'PADRAO') return list;
    return [...list].sort((a, b) =>
      compareByLastAccess(
        getLastAccessInfo(a.ultimoAcesso, presenceNowMs),
        getLastAccessInfo(b.ultimoAcesso, presenceNowMs),
        accessSortMode
      )
    );
  }, [data.entregadores, cityMatches, accessFilterMode, accessSortMode, presenceNowMs, qNorm, qDigits]);

  const filteredPedidos = useMemo(() => {
    return [...data.pedidos]
      .sort((a, b) => Date.parse(b.createdAt || '') - Date.parse(a.createdAt || ''))
      .filter((p) => {
        const loja = lojasById.get(p.lojaId);
        if (!cityMatches(loja?.cidade || p.enderecoEntrega)) return false;
        if (orderLojaFilter !== 'ALL' && String(p.lojaId) !== orderLojaFilter) return false;
        if (orderStatusFilter !== 'TODOS' && p.status !== orderStatusFilter) return false;
        if (!qNorm && !qDigits) return true;
        const cli = p.clienteId ? clientesById.get(p.clienteId) : undefined;
        const ent = p.entregadorId ? entregadoresById.get(p.entregadorId) : undefined;
        const hay = normStr(
          `#${p.id} ${p.clienteNome} ${loja?.nome ?? ''} ${ent?.nome ?? ''} ${p.enderecoEntrega} ${formatOrderStatusLabel(p.status, p)}`
        );
        const numHay = digitsOnly(
          `${p.id} ${cli?.telefone ?? ''} ${loja?.telefone ?? ''} ${ent?.telefone ?? ''}`
        );
        return (qNorm && hay.includes(qNorm)) || (qDigits.length >= 1 && numHay.includes(qDigits));
      });
  }, [
    data.pedidos,
    lojasById,
    clientesById,
    entregadoresById,
    cityMatches,
    orderLojaFilter,
    orderStatusFilter,
    qNorm,
    qDigits,
  ]);

  // Open detail helpers
  const openClienteDetail = (id: number) => {
    setClienteTab('PEDIDOS');
    setDetail({ type: 'CLIENTE', id });
  };
  const openLojaDetail = (id: number) => {
    setLojaTab('PEDIDOS');
    setDetail({ type: 'LOJA', id });
  };
  const openEntregadorDetail = (id: number) => {
    setEntregadorTab('ENTREGAS');
    setDetail({ type: 'ENTREGADOR', id });
  };
  const openPedidoDetail = (id: number) => {
    setPedidoExtratoOpen(false);
    setDetail({ type: 'PEDIDO', id });
  };

  // Open balance modal
  const openSaldoAction = (
    alvoTipo: AtendimentoAlvoTipo,
    alvoId: number,
    alvoNome: string,
    saldoAtualCents: number,
    operacao: AtendimentoSaldoOperacao
  ) => {
    setSaldoModal({ alvoTipo, alvoId, alvoNome, saldoAtualCents, operacao });
    setSaldoValorInput(
      operacao === 'EDITAR'
        ? fromCents(saldoAtualCents).toFixed(2).replace('.', ',')
        : ''
    );
    setSaldoMotivoInput('');
    setSaldoConfirmStep(operacao === 'ZERAR');
  };

  const handleProceedSaldoConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!saldoModal) return;
    if (saldoModal.operacao !== 'ZERAR') {
      const parsed = formatMoneyInputValue(saldoValorInput);
      if (!Number.isFinite(parsed) || parsed < 0) {
        onNotify('err', 'Informe um valor válido em reais.');
        return;
      }
      if (saldoModal.operacao === 'DAR' && parsed <= 0) {
        onNotify('err', 'Informe um valor maior que R$ 0,00 para dar saldo.');
        return;
      }
    }
    setSaldoConfirmStep(true);
  };

  const handleExecuteSaldoAction = async () => {
    if (!saldoModal || saldoBusy) return;
    const valorNum =
      saldoModal.operacao === 'ZERAR' ? 0 : formatMoneyInputValue(saldoValorInput);
    if (saldoModal.operacao !== 'ZERAR' && (!Number.isFinite(valorNum) || valorNum < 0)) {
      onNotify('err', 'Valor inválido.');
      return;
    }

    setSaldoBusy(true);
    try {
      const res = await runAdmCall(
        () =>
          apiFetch<{ ok: boolean; saldoDepois: string }>('/api/adm/atendimentos/saldo', {
            method: 'POST',
            body: JSON.stringify({
              alvoTipo: saldoModal.alvoTipo,
              alvoId: saldoModal.alvoId,
              operacao: saldoModal.operacao,
              valor: valorNum,
              motivo: saldoMotivoInput.trim(),
              admNome,
            }),
          }),
        saldoModal.operacao === 'DAR'
          ? `Saldo adicionado para ${saldoModal.alvoNome} e registrado no extrato!`
          : saldoModal.operacao === 'ZERAR'
          ? `Saldo de ${saldoModal.alvoNome} zerado e registrado no extrato!`
          : `Saldo de ${saldoModal.alvoNome} atualizado e registrado no extrato!`
      );
      if (res) {
        const targetType = saldoModal.alvoTipo;
        const targetId = saldoModal.alvoId;
        setSaldoModal(null);
        setSaldoConfirmStep(false);
        setSaldoValorInput('');
        setSaldoMotivoInput('');
        if (targetType === 'CLIENTE') {
          void loadClientExtrato(targetId);
        }
      }
    } finally {
      setSaldoBusy(false);
    }
  };

  // Pay Loja / Entregador modal
  const openPayAction = (
    tipo: 'LOJA' | 'ENTREGADOR',
    id: number,
    nome: string,
    pix: string,
    saldoReceberCents: number,
    saldoDevedorCents = 0
  ) => {
    const netPayableCents = Math.max(0, saldoReceberCents - Math.max(0, saldoDevedorCents));
    if (netPayableCents <= 0) {
      onNotify(
        'err',
        saldoReceberCents > 0 && saldoDevedorCents > 0
          ? `${nome} possui saldo devedor (${formatBRL(fromCents(saldoDevedorCents))}) que compensa o saldo a receber.`
          : `${nome} não possui saldo líquido a receber no momento.`
      );
      return;
    }
    setPayModal({ tipo, id, nome, pix, saldoReceberCents: netPayableCents });
    setPayValorInput(fromCents(netPayableCents).toFixed(2).replace('.', ','));
    setPayPinInput('');
    setPayConfirmStep(false);
    setCopiedPix(false);
  };

  const handleCopyPayPix = async (pix: string) => {
    const clean = pix.trim();
    if (!clean) return;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(clean);
      } else {
        const ta = document.createElement('textarea');
        ta.value = clean;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedPix(true);
      onNotify('ok', 'Chave Pix copiada!');
      window.setTimeout(() => setCopiedPix(false), 2000);
    } catch {
      onNotify('err', 'Não foi possível copiar a chave Pix.');
    }
  };

  const handleExecutePayAction = async () => {
    if (!payModal || payBusy) return;
    const amount = formatMoneyInputValue(payValorInput);
    if (!Number.isFinite(amount) || amount <= 0) {
      onNotify('err', 'Informe um valor válido maior que R$ 0,00.');
      return;
    }
    const cleanPin = payPinInput.replace(/\D/g, '');
    if (cleanPin.length !== 4) {
      onNotify('err', 'Digite o PIN de 4 dígitos do Caixa para confirmar o pagamento.');
      return;
    }
    const payAmount = Math.min(amount, fromCents(payModal.saldoReceberCents));
    setPayBusy(true);
    try {
      const res = await runAdmCall(
        () =>
          apiFetch('/api/adm/finance/settle', {
            method: 'POST',
            body: JSON.stringify({
              tipo: payModal.tipo,
              id: payModal.id,
              action: 'PAGAR',
              amount: payAmount,
              pin: cleanPin,
              admNome,
            }),
          }),
        `Pagamento de ${formatBRL(payAmount)} registrado para ${payModal.nome}!`
      );
      if (res) {
        setPayModal(null);
        setPayPinInput('');
        setPayConfirmStep(false);
      }
    } finally {
      setPayBusy(false);
    }
  };

  // Block / Unblock action
  const handleExecuteBlock = async () => {
    if (!blockModal || blockBusy) return;
    setBlockBusy(true);
    try {
      const nextBlocked = !blockModal.currentlyBlocked;
      if (blockModal.tipo === 'CLIENTE') {
        const ok = await runAdmCall(
          () =>
            apiFetch(`/api/clientes/${blockModal.id}/bloquear`, {
              method: 'PATCH',
              body: JSON.stringify({ bloqueado: nextBlocked }),
            }),
          nextBlocked
            ? `Cliente ${blockModal.nome} bloqueado.`
            : `Cliente ${blockModal.nome} desbloqueado.`
        );
        if (ok) setBlockModal(null);
      } else if (blockModal.tipo === 'LOJA') {
        const ok = await runAdmCall(
          () =>
            apiFetch(`/api/lojas/${blockModal.id}`, {
              method: 'PATCH',
              body: JSON.stringify({
                ativa: !nextBlocked,
                bloqueadaAdm: nextBlocked,
                bloqueado: nextBlocked,
              }),
            }),
          nextBlocked
            ? `Loja ${blockModal.nome} bloqueada e fechada.`
            : `Loja ${blockModal.nome} desbloqueada.`
        );
        if (ok) setBlockModal(null);
      } else {
        const farFuture = new Date(Date.now() + 10 * 365 * 24 * 60 * 60 * 1000).toISOString();
        const ok = await runAdmCall(
          () =>
            apiFetch(`/api/entregadores/${blockModal.id}`, {
              method: 'PATCH',
              body: JSON.stringify({
                bloqueado: nextBlocked,
                bloqueadoAte: nextBlocked ? farFuture : null,
                status: nextBlocked ? 'RESERVA' : 'OFFLINE',
                gpsAtivo: false,
                motivoSuspensao: nextBlocked ? `Bloqueado por ${admNome}` : '',
              }),
            }),
          nextBlocked
            ? `Entregador ${blockModal.nome} bloqueado.`
            : `Entregador ${blockModal.nome} desbloqueado.`
        );
        if (ok) setBlockModal(null);
      }
    } finally {
      setBlockBusy(false);
    }
  };

  // =========================================================================
  // RENDER: PÁGINA DO CLIENTE
  // =========================================================================
  const renderClienteDetail = (cliente: Cliente) => {
    const saldoCents = Math.max(
      0,
      toCents(
        cliente.saldoBTM !== undefined && Number.isFinite(Number(cliente.saldoBTM))
          ? cliente.saldoBTM
          : cliente.saldoCreditos
      )
    );
    const clientePedidos = data.pedidos
      .filter((p) => p.clienteId === cliente.id)
      .sort((a, b) => Date.parse(b.createdAt || '') - Date.parse(a.createdAt || ''));

    // Unified Extrato (Atendimento manual adjustments + Firestore transacoesSaldo + Orders with wallet use + Refunds)
    type UnifiedClientMov = {
      id: string;
      dataHora: string;
      titulo: string;
      detalhe: string;
      quemMexeu?: string;
      deltaCents: number;
      saldoDepoisCents?: number;
      pedidoId?: number | null;
    };
    const movMap = new Map<string, UnifiedClientMov>();

    for (const m of atendimentoSaldoMovs) {
      if (m.alvoTipo !== 'CLIENTE' || m.alvoId !== cliente.id) continue;
      movMap.set(m.id, {
        id: m.id,
        dataHora: m.dataHora,
        titulo:
          m.operacao === 'DAR'
            ? 'Saldo adicionado pelo ADM'
            : m.operacao === 'ZERAR'
            ? 'Saldo zerado pelo ADM'
            : 'Saldo editado pelo ADM',
        detalhe: `${m.motivo} · Antes: ${formatBRL(m.saldoAntes)} → Agora: ${formatBRL(m.saldoDepois)}`,
        quemMexeu: m.quemMexeu,
        deltaCents: toCents(m.valorDelta),
        saldoDepoisCents: toCents(m.saldoDepois),
      });
    }

    for (const entry of clientLedger) {
      if (movMap.has(entry.id)) continue;
      movMap.set(entry.id, {
        id: entry.id,
        dataHora: entry.dataHora,
        titulo:
          entry.tipo === 'pedido_saldo'
            ? `Pagamento de Pedido${entry.pedidoId ? ` #${entry.pedidoId}` : ''}`
            : entry.tipo === 'gorjeta'
            ? `Gorjeta Entregador${entry.pedidoId ? ` #${entry.pedidoId}` : ''}`
            : entry.valorDelta >= 0
            ? 'Crédito na Carteira'
            : 'Débito na Carteira',
        detalhe: entry.descricao,
        quemMexeu: entry.quemMexeu,
        deltaCents: toCents(entry.valorDelta),
        saldoDepoisCents:
          entry.saldoDepois !== undefined ? toCents(entry.saldoDepois) : undefined,
        pedidoId: entry.pedidoId ?? null,
      });
    }

    // Also include wallet uses from pedidos if not already present in transacoesSaldo
    for (const p of clientePedidos) {
      const usedCents = Math.max(0, toCents(p.creditoUsado));
      if (usedCents > 0 && !movMap.has(`pedido_${p.id}`)) {
        movMap.set(`pedido_fallback_${p.id}`, {
          id: `pedido_fallback_${p.id}`,
          dataHora: p.createdAt,
          titulo: `Compra com Saldo BTM — Pedido #${p.id}`,
          detalhe: `${lojasById.get(p.lojaId)?.nome || `Loja #${p.lojaId}`} · Total ${formatBRL(p.valorTotal)}`,
          deltaCents: -usedCents,
          pedidoId: p.id,
        });
      }
    }

    const clienteExtrato = Array.from(movMap.values()).sort(
      (a, b) => Date.parse(b.dataHora || '') - Date.parse(a.dataHora || '')
    );

    const enderecosSalvos = Array.isArray(cliente.enderecosSalvos)
      ? cliente.enderecosSalvos
      : [];

    return (
      <div className="space-y-4">
        {/* Topo Laranja Profissional */}
        <div className="bg-[#FF6A00] text-white rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setDetail(null)}
              className="h-9 px-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar para Atendimentos
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white/90">
                Cliente #{cliente.id} ·{' '}
                {cliente.bloqueado ? 'BLOQUEADO' : 'Ativo'}
              </span>
              {isMainAdmin && (
                <button
                  type="button"
                  onClick={() => onOpenDeleteClient(cliente)}
                  title="Excluir apenas este cliente (com senha do ADM)"
                  className="h-8 px-3 rounded-xl bg-red-600/90 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Excluir</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <ClienteAvatar
              src={cliente.fotoUrl}
              name={cliente.nome}
              size="lg"
              shape="rounded"
              ring="white"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <h1 className="text-xl sm:text-2xl font-extrabold text-white leading-tight truncate">
                {cliente.nome}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-white/95">
                <span className="inline-flex items-center gap-1.5 font-mono-num">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  {cliente.telefone || 'Sem telefone'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  {cliente.cidade || 'Cidade não informada'}
                  {cliente.estado ? `/${cliente.estado}` : ''}
                </span>
              </div>
              <p className="text-xs text-white/90 break-words">
                {cliente.enderecoPadrao || 'Sem endereço padrão cadastrado'}
              </p>
              <AdmLastAccessLine
                ultimoAcesso={cliente.ultimoAcesso}
                nowMs={presenceNowMs}
                variant="onOrange"
              />
            </div>
          </div>

          {/* Card Branco Grande de Saldo */}
          <div className="bg-white text-slate-900 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-slate-500">Saldo atual na carteira BTM</p>
              <p className="text-3xl sm:text-4xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-0.5">
                {formatBRL(fromCents(saldoCents))}
              </p>
            </div>
            <div className="text-xs text-slate-600 space-y-0.5 sm:text-right">
              <p>
                CPF: <strong className="font-mono-num text-slate-800">{cliente.cpf || '-'}</strong>
              </p>
              <p className="truncate max-w-[260px]">{cliente.email}</p>
              <p>{clientePedidos.length} pedido(s) realizados</p>
            </div>
          </div>

          {/* Botões Arredondados Organizados */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() =>
                openSaldoAction('CLIENTE', cliente.id, cliente.nome, saldoCents, 'EDITAR')
              }
              className="min-h-[44px] px-3 py-2.5 rounded-xl bg-white hover:bg-orange-50 text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Edit3 className="w-4 h-4 shrink-0" />
              <span>Editar Saldo</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setBlockModal({
                  tipo: 'CLIENTE',
                  id: cliente.id,
                  nome: cliente.nome,
                  currentlyBlocked: Boolean(cliente.bloqueado),
                })
              }
              className={`min-h-[44px] px-3 py-2.5 rounded-xl text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer ${
                cliente.bloqueado
                  ? 'bg-slate-800 hover:bg-slate-900'
                  : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              {cliente.bloqueado ? (
                <Unlock className="w-4 h-4 shrink-0" />
              ) : (
                <Ban className="w-4 h-4 shrink-0" />
              )}
              <span>{cliente.bloqueado ? 'Desbloquear' : 'Bloquear Cliente'}</span>
            </button>
          </div>
        </div>

        {/* Abas Internas do Cliente */}
        <div className="bg-white border border-orange-200 rounded-2xl p-1.5 flex items-center gap-1.5 overflow-x-auto">
          {(
            [
              { id: 'PEDIDOS', label: `Pedidos (${clientePedidos.length})` },
              { id: 'EXTRATO', label: `Extrato (${clienteExtrato.length})` },
              {
                id: 'ENDERECOS',
                label: `Endereços salvos (${enderecosSalvos.length + (cliente.enderecoPadrao ? 1 : 0)})`,
              },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setClienteTab(t.id)}
              className={`flex-1 min-w-[120px] h-10 px-3 rounded-xl text-xs font-extrabold whitespace-nowrap transition-colors cursor-pointer ${
                clienteTab === t.id
                  ? 'bg-[#FF6A00] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-orange-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Conteúdo da Aba Selecionada */}
        {clienteTab === 'PEDIDOS' && (
          <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100">
            {clientePedidos.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                Este cliente ainda não fez nenhum pedido.
              </div>
            ) : (
              clientePedidos.map((p) => {
                const loja = lojasById.get(p.lojaId);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => openPedidoDetail(p.id)}
                    className="w-full text-left p-4 hover:bg-[#FFF8F3] transition-colors flex flex-wrap items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono-num font-extrabold text-slate-900">
                          Pedido #{p.id}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className="font-bold text-slate-700 truncate">
                          {loja?.nome || `Loja #${p.lojaId}`}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span
                          className={`font-extrabold ${
                            p.status === 'ENTREGUE'
                              ? 'text-emerald-700'
                              : p.status === 'CANCELADO' || p.status === 'DEVOLVIDO'
                              ? 'text-red-600'
                              : 'text-[#FF6A00]'
                          }`}
                        >
                          {formatOrderStatusLabel(p.status, p)}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 font-mono-num">
                        {formatDateTime(p.createdAt)} · {p.formaPagamento}
                        {toCents(p.creditoUsado) > 0
                          ? ` · Saldo usado: ${formatBRL(p.creditoUsado)}`
                          : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-sm font-extrabold font-mono-num tabular-nums text-slate-900">
                        {formatBRL(p.valorTotal)}
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#FF6A00]" />
                    </div>
                  </button>
                );
              })
            )}
          </div>
        )}

        {clienteTab === 'EXTRATO' && (
          <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs">
            <div className="px-4 py-3 border-b border-orange-100 flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">
                  Extrato de Saldo do Cliente
                </h2>
                <p className="text-[11px] text-slate-500">
                  Todas as entradas, saídas e alterações de saldo com data, hora e responsável.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void loadClientExtrato(cliente.id)}
                className="h-8 px-3 rounded-lg border border-orange-200 text-[#FF6A00] hover:bg-orange-50 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${clientLedgerLoading ? 'animate-spin' : ''}`} />
                Atualizar
              </button>
            </div>
            {clientLedgerLoading && clienteExtrato.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">Carregando extrato...</div>
            ) : clienteExtrato.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                Nenhuma movimentação de saldo registrada para este cliente.
              </div>
            ) : (
              <div className="divide-y divide-orange-100">
                {clienteExtrato.map((item) => {
                  const isPos = item.deltaCents >= 0;
                  const linkedPedidoId =
                    item.pedidoId ??
                    extractPedidoIdFromText(item.titulo) ??
                    extractPedidoIdFromText(item.detalhe);
                  const linkedPedido = linkedPedidoId
                    ? pedidosById.get(linkedPedidoId) ?? null
                    : null;
                  const msgCount = linkedPedido
                    ? mensagensCountByPedidoId.get(linkedPedido.id) ?? 0
                    : 0;
                  const admFin = linkedPedido
                    ? getPedidoAdmFinalizacaoInfo(linkedPedido, data.registros)
                    : null;
                  return (
                    <div
                      key={item.id}
                      onClick={
                        linkedPedido ? () => openPedidoDetail(linkedPedido.id) : undefined
                      }
                      role={linkedPedido ? 'button' : undefined}
                      tabIndex={linkedPedido ? 0 : undefined}
                      onKeyDown={
                        linkedPedido
                          ? (e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                openPedidoDetail(linkedPedido.id);
                              }
                            }
                          : undefined
                      }
                      className={`p-4 flex flex-wrap items-start justify-between gap-3 ${
                        linkedPedido
                          ? 'hover:bg-[#FFF8F3] transition-colors cursor-pointer'
                          : ''
                      }`}
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          {isPos ? (
                            <ArrowDownLeft className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <ArrowUpRight className="w-4 h-4 text-red-600 shrink-0" />
                          )}
                          <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                            {item.titulo}
                          </span>
                          {admFin?.finalizadoPorAdm && (
                            <span className="px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-[10px] font-extrabold text-amber-900">
                              Finalizado pelo ADM
                            </span>
                          )}
                          {linkedPedido && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF0E6] border border-orange-200 text-[10px] font-extrabold text-[#FF6A00]">
                              <MessageCircle className="w-3 h-3" />
                              {msgCount > 0 ? `${msgCount} msg · Ver conversas` : 'Ver pedido e conversas'}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 break-words">{item.detalhe}</p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-500 font-mono-num">
                          <span>{formatDateTime(item.dataHora)}</span>
                          {item.quemMexeu && (
                            <span className="font-sans font-bold text-[#FF6A00]">
                              Alterado por: {item.quemMexeu}
                            </span>
                          )}
                          {item.saldoDepoisCents !== undefined && (
                            <span>Saldo após: {formatBRL(fromCents(item.saldoDepoisCents))}</span>
                          )}
                        </div>
                      </div>
                      <span
                        className={`text-sm font-extrabold font-mono-num tabular-nums shrink-0 ${
                          isPos ? 'text-emerald-700' : 'text-red-600'
                        }`}
                      >
                        {isPos ? '+' : '-'}
                        {formatBRL(fromCents(Math.abs(item.deltaCents)))}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {clienteTab === 'ENDERECOS' && (
          <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100">
            {cliente.enderecoPadrao && (
              <div className="p-4 space-y-1">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#FF6A00]">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Endereço Principal</span>
                  {cliente.estradaDeChao && (
                    <span className="text-amber-700">· Estrada de chão</span>
                  )}
                </div>
                <p className="text-sm font-semibold text-slate-900 break-words">
                  {cliente.enderecoPadrao}
                </p>
                <p className="text-xs text-slate-500">
                  {cliente.cidade || '-'}
                  {cliente.estado ? `/${cliente.estado}` : ''}
                </p>
              </div>
            )}
            {enderecosSalvos.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500">
                Nenhum endereço adicional salvo pelo cliente.
              </div>
            ) : (
              enderecosSalvos.map((end) => (
                <div key={end.id} className="p-4 space-y-1">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                    <MapPin className="w-4 h-4 text-[#FF6A00] shrink-0" />
                    <span>{end.apelido || end.tipo || 'Endereço salvo'}</span>
                    {end.estradaDeChao && (
                      <span className="text-amber-700">· Estrada de chão</span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 break-words">{end.endereco}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // RENDER: PÁGINA DA LOJA
  // =========================================================================
  const renderLojaDetail = (loja: Loja) => {
    const saldoReceberCents = Math.max(0, toCents(loja.saldoReceber));
    const totalPagoCents = Math.max(0, toCents(loja.totalPago));
    const saldoDevedorCents = Math.max(0, toCents(loja.saldoDevedor));
    const isBlocked = isLojaBlocked(loja);
    const isOpenNow = !isBlocked && isLojaOnlineAndOpen(loja);

    const lojaPedidos = data.pedidos
      .filter((p) => p.lojaId === loja.id)
      .sort((a, b) => Date.parse(b.createdAt || '') - Date.parse(a.createdAt || ''));

    const confirmedLojaPedidos = lojaPedidos.filter(
      (p) =>
        isPedidoConfirmedPaid(p) &&
        p.status !== 'CANCELADO' &&
        p.status !== 'DEVOLVIDO' &&
        p.status !== 'NAO_DEVOLVIDO'
    );
    const totalVendidoCents = confirmedLojaPedidos.reduce(
      (s, p) => s + Math.max(0, toCents(p.subtotal)),
      0
    );
    const totalTaxaBtmCents = confirmedLojaPedidos.reduce(
      (s, p) => s + Math.max(0, toCents(p.taxaLoja || p.valorApp)),
      0
    );

    type LojaExtratoItem = {
      id: string;
      dataHora: string;
      titulo: string;
      detalhe: string;
      quemMexeu?: string;
      deltaCents: number;
      pedidoId?: number;
    };
    const lojaExtrato: LojaExtratoItem[] = [];

    for (const m of atendimentoSaldoMovs) {
      if (m.alvoTipo !== 'LOJA' || m.alvoId !== loja.id) continue;
      lojaExtrato.push({
        id: m.id,
        dataHora: m.dataHora,
        titulo:
          m.operacao === 'DAR'
            ? 'Crédito adicionado pelo ADM'
            : m.operacao === 'ZERAR'
            ? 'Saldo zerado pelo ADM'
            : 'Saldo editado pelo ADM',
        detalhe: `${m.motivo} · Antes: ${formatBRL(m.saldoAntes)} → Agora: ${formatBRL(m.saldoDepois)}`,
        quemMexeu: m.quemMexeu,
        deltaCents: toCents(m.valorDelta),
      });
    }

    for (const cm of caixaMovs) {
      if (
        (cm.tipo === 'PAGAMENTO_LOJA' || cm.tipo === 'RECEBIMENTO_LOJA') &&
        (cm.lojaId === loja.id || (cm.alvoTipo === 'LOJA' && cm.alvoId === loja.id))
      ) {
        lojaExtrato.push({
          id: cm.id,
          dataHora: cm.dataHora,
          titulo:
            cm.tipo === 'PAGAMENTO_LOJA'
              ? 'Repasse pago à loja'
              : 'Débito quitado pela loja',
          detalhe: `${cm.motivo} · Forma: ${cm.formaPagamento}`,
          quemMexeu: cm.quemFez,
          deltaCents: cm.tipo === 'PAGAMENTO_LOJA' ? -toCents(cm.valor) : toCents(cm.valor),
        });
      }
    }

    for (const p of confirmedLojaPedidos) {
      lojaExtrato.push({
        id: `venda-loja-${p.id}`,
        dataHora: p.createdAt,
        titulo: `Venda — Pedido #${p.id}`,
        detalhe: `Cliente ${p.clienteNome} · Venda: ${formatBRL(p.subtotal)} · Taxa BTM: ${formatBRL(p.taxaLoja || p.valorApp)}`,
        deltaCents: Math.max(0, toCents(p.valorLoja)),
        pedidoId: p.id,
      });
    }

    lojaExtrato.sort((a, b) => Date.parse(b.dataHora || '') - Date.parse(a.dataHora || ''));
    const cardapio = Array.isArray(loja.cardapio) ? loja.cardapio : [];

    return (
      <div className="space-y-4">
        {/* Topo Laranja */}
        <div className="bg-[#FF6A00] text-white rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setDetail(null)}
              className="h-9 px-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar para Atendimentos
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-white/95">
                Loja #{loja.id} ·{' '}
                {isBlocked ? 'BLOQUEADA' : isOpenNow ? 'Aberta' : 'Fechada'}
              </span>
              {isMainAdmin && (
                <button
                  type="button"
                  onClick={() => onOpenDeleteLoja(loja)}
                  title="Excluir apenas esta loja (com senha do ADM)"
                  className="h-8 px-3 rounded-xl bg-red-600/90 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Excluir</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <AvatarFrame
              src={loja.imagemUrl}
              name={loja.nome}
              fallbackIcon={<Store className="w-7 h-7" />}
              size="lg"
              onOrange
            />
            <div className="min-w-0 flex-1 space-y-1">
              <h1 className="text-xl sm:text-2xl font-extrabold text-white leading-tight truncate">
                {loja.nome}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-white/95">
                <span className="inline-flex items-center gap-1.5 font-mono-num">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  {loja.telefone || 'Sem telefone'}
                </span>
                <span>
                  {loja.categoria === 'Outro' && loja.categoriaOutro
                    ? loja.categoriaOutro
                    : loja.categoria}
                </span>
                <span className="font-extrabold">
                  {isBlocked ? 'Bloqueada pelo ADM' : isOpenNow ? 'Aberta agora' : 'Fechada'}
                </span>
              </div>
              <p className="text-xs text-white/90 break-words">
                {loja.endereco}
                {loja.cidade ? ` · ${loja.cidade}${loja.estado ? `/${loja.estado}` : ''}` : ''}
              </p>
              <AdmLastAccessLine
                ultimoAcesso={loja.ultimoAcesso}
                nowMs={presenceNowMs}
                variant="onOrange"
              />
            </div>
          </div>

          {/* Card Branco Grande de Saldo */}
          <div className="bg-white text-slate-900 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-slate-500">Saldo atual da loja (a receber)</p>
              <p className="text-3xl sm:text-4xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-0.5">
                {formatBRL(fromCents(saldoReceberCents))}
              </p>
            </div>
            <div className="text-xs text-slate-600 space-y-0.5 sm:text-right font-mono-num">
              <p>
                Já recebido: <strong className="text-emerald-700">{formatBRL(fromCents(totalPagoCents))}</strong>
              </p>
              {saldoDevedorCents > 0 && (
                <p>
                  Saldo devedor: <strong className="text-red-600">{formatBRL(fromCents(saldoDevedorCents))}</strong>
                </p>
              )}
              <p className="font-sans">
                Pix: <strong className="font-mono-num text-slate-800">{loja.chavePix || 'Não cadastrado'}</strong>
              </p>
            </div>
          </div>

          {/* Botões Arredondados */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() =>
                openSaldoAction('LOJA', loja.id, loja.nome, saldoReceberCents, 'EDITAR')
              }
              className="min-h-[44px] px-3 py-2.5 rounded-xl bg-white hover:bg-orange-50 text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Edit3 className="w-4 h-4 shrink-0" />
              <span>Editar Saldo</span>
            </button>
            <button
              type="button"
              onClick={() =>
                openPayAction(
                  'LOJA',
                  loja.id,
                  loja.nome,
                  loja.chavePix || '',
                  saldoReceberCents,
                  saldoDevedorCents
                )
              }
              className="min-h-[44px] px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Wallet className="w-4 h-4 shrink-0" />
              <span>Pagar Loja</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setBlockModal({
                  tipo: 'LOJA',
                  id: loja.id,
                  nome: loja.nome,
                  currentlyBlocked: isBlocked,
                })
              }
              className={`col-span-2 sm:col-span-1 min-h-[44px] px-3 py-2.5 rounded-xl text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer ${
                isBlocked ? 'bg-amber-600 hover:bg-amber-700' : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              {isBlocked ? (
                <Unlock className="w-4 h-4 shrink-0" />
              ) : (
                <Ban className="w-4 h-4 shrink-0" />
              )}
              <span>{isBlocked ? 'Desbloquear' : 'Bloquear Loja'}</span>
            </button>
          </div>
        </div>

        {/* Abas Internas da Loja */}
        <div className="bg-white border border-orange-200 rounded-2xl p-1.5 flex items-center gap-1.5 overflow-x-auto">
          {(
            [
              { id: 'PEDIDOS', label: `Pedidos (${lojaPedidos.length})` },
              { id: 'EXTRATO', label: `Extrato (${lojaExtrato.length})` },
              { id: 'CARDAPIO', label: `Cardápio (${cardapio.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setLojaTab(t.id)}
              className={`flex-1 min-w-[110px] h-10 px-3 rounded-xl text-xs font-extrabold whitespace-nowrap transition-colors cursor-pointer ${
                lojaTab === t.id
                  ? 'bg-[#FF6A00] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-orange-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {lojaTab === 'PEDIDOS' && (
          <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100">
            {lojaPedidos.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                Esta loja ainda não possui pedidos.
              </div>
            ) : (
              lojaPedidos.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => openPedidoDetail(p.id)}
                  className="w-full text-left p-4 hover:bg-[#FFF8F3] transition-colors flex flex-wrap items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono-num font-extrabold text-slate-900">
                        Pedido #{p.id}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="font-bold text-slate-700">{p.clienteNome}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span
                        className={`font-extrabold ${
                          p.status === 'ENTREGUE'
                            ? 'text-emerald-700'
                            : p.status === 'CANCELADO'
                            ? 'text-red-600'
                            : 'text-[#FF6A00]'
                        }`}
                      >
                        {formatOrderStatusLabel(p.status, p)}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-mono-num">
                      {formatDateTime(p.createdAt)} · Repasse loja: {formatBRL(p.valorLoja)} · Taxa App: {formatBRL(p.valorApp)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-sm font-extrabold font-mono-num tabular-nums text-slate-900">
                      {formatBRL(p.valorTotal)}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#FF6A00]" />
                  </div>
                </button>
              ))
            )}
          </div>
        )}

        {lojaTab === 'EXTRATO' && (
          <div className="space-y-4">
            {/* Resumo Financeiro da Loja */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white border border-orange-100 rounded-2xl p-4 shadow-xs">
                <p className="text-xs font-bold text-slate-500">Quanto vendeu</p>
                <p className="text-xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1">
                  {formatBRL(fromCents(totalVendidoCents))}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {confirmedLojaPedidos.length} pedido(s) confirmados
                </p>
              </div>
              <div className="bg-white border border-orange-100 rounded-2xl p-4 shadow-xs">
                <p className="text-xs font-bold text-slate-500">Quanto é taxa BTM</p>
                <p className="text-xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-1">
                  {formatBRL(fromCents(totalTaxaBtmCents))}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Taxa configurada: {Number(loja.comissaoPct || admPlatformRules.taxaLojaAppPct)}%
                </p>
              </div>
              <div className="bg-white border border-orange-100 rounded-2xl p-4 shadow-xs">
                <p className="text-xs font-bold text-slate-500">Quanto já recebeu</p>
                <p className="text-xl font-extrabold font-mono-num tabular-nums text-emerald-700 mt-1">
                  {formatBRL(fromCents(totalPagoCents))}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  A receber agora: {formatBRL(fromCents(saldoReceberCents))}
                </p>
              </div>
            </div>

            <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100">
              {lojaExtrato.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500">
                  Nenhuma movimentação no extrato desta loja.
                </div>
              ) : (
                lojaExtrato.map((item) => {
                  const isPos = item.deltaCents >= 0;
                  const linkedPedidoId =
                    item.pedidoId ??
                    extractPedidoIdFromText(item.titulo) ??
                    extractPedidoIdFromText(item.detalhe);
                  const linkedPedido = linkedPedidoId
                    ? pedidosById.get(linkedPedidoId) ?? null
                    : null;
                  const msgCount = linkedPedido
                    ? mensagensCountByPedidoId.get(linkedPedido.id) ?? 0
                    : 0;
                  const admFin = linkedPedido
                    ? getPedidoAdmFinalizacaoInfo(linkedPedido, data.registros)
                    : null;
                  return (
                    <div
                      key={item.id}
                      onClick={
                        linkedPedido ? () => openPedidoDetail(linkedPedido.id) : undefined
                      }
                      role={linkedPedido ? 'button' : undefined}
                      tabIndex={linkedPedido ? 0 : undefined}
                      onKeyDown={
                        linkedPedido
                          ? (e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                openPedidoDetail(linkedPedido.id);
                              }
                            }
                          : undefined
                      }
                      className={`p-4 flex flex-wrap items-start justify-between gap-3 ${
                        linkedPedido
                          ? 'hover:bg-[#FFF8F3] transition-colors cursor-pointer'
                          : ''
                      }`}
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          {isPos ? (
                            <ArrowDownLeft className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <ArrowUpRight className="w-4 h-4 text-[#FF6A00] shrink-0" />
                          )}
                          <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                            {item.titulo}
                          </span>
                          {admFin?.finalizadoPorAdm && (
                            <span className="px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-[10px] font-extrabold text-amber-900">
                              Finalizado pelo ADM
                            </span>
                          )}
                          {linkedPedido && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF0E6] border border-orange-200 text-[10px] font-extrabold text-[#FF6A00]">
                              <MessageCircle className="w-3 h-3" />
                              {msgCount > 0 ? `${msgCount} msg · Ver conversas` : 'Ver pedido e conversas'}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 break-words">{item.detalhe}</p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-500 font-mono-num">
                          <span>{formatDateTime(item.dataHora)}</span>
                          {item.quemMexeu && (
                            <span className="font-sans font-bold text-[#FF6A00]">
                              Responsável: {item.quemMexeu}
                            </span>
                          )}
                        </div>
                      </div>
                      <span
                        className={`text-sm font-extrabold font-mono-num tabular-nums shrink-0 ${
                          isPos ? 'text-emerald-700' : 'text-[#FF6A00]'
                        }`}
                      >
                        {isPos ? '+' : '-'}
                        {formatBRL(fromCents(Math.abs(item.deltaCents)))}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {lojaTab === 'CARDAPIO' && (
          <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100">
            {cardapio.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                Esta loja ainda não cadastrou itens no cardápio.
              </div>
            ) : (
              cardapio.map((item) => (
                <div
                  key={item.id}
                  className="p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <AvatarFrame
                      src={item.imagemUrl}
                      name={item.nome}
                      fallbackIcon={<Utensils className="w-5 h-5" />}
                      size="sm"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-extrabold text-slate-900 truncate">
                        {item.nome}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {item.categoriaCardapio || 'Cardápio'}
                        {item.descricao ? ` · ${item.descricao}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-extrabold font-mono-num tabular-nums text-[#FF6A00]">
                      {formatBRL(item.preco)}
                    </p>
                    <p className="text-[11px] font-bold text-emerald-700">
                      {item.modoMontagem === 'CLIENTE_MONTA' ? 'Montável' : 'Ativo'}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // RENDER: PÁGINA DO ENTREGADOR
  // =========================================================================
  const renderEntregadorDetail = (ent: Entregador) => {
    const saldoReceberCents = Math.max(0, toCents(ent.saldoReceber));
    const totalPagoCents = Math.max(0, toCents(ent.totalPago));
    const isBlocked = isDriverBlocked(ent, presenceNowMs);
    const effStatus = getEffectiveDriverStatus(ent, presenceNowMs);
    const statusLabel = isBlocked
      ? 'BLOQUEADO'
      : effStatus === 'EM_ROTA'
      ? 'Em rota'
      : effStatus === 'ONLINE'
      ? 'Online'
      : ent.status === 'RESERVA'
      ? 'Na Reserva'
      : 'Offline';

    const entPedidos = data.pedidos
      .filter((p) => p.entregadorId === ent.id)
      .sort((a, b) => Date.parse(b.createdAt || '') - Date.parse(a.createdAt || ''));

    const deliveredPedidos = entPedidos.filter((p) => p.status === 'ENTREGUE');
    const nowDate = new Date(presenceNowMs);
    const entregasHoje = deliveredPedidos.filter((p) =>
      isSameDay(p.entregueEm || p.createdAt)
    ).length;
    const entregasSemana = deliveredPedidos.filter((p) =>
      isWithinLastDays(p.entregueEm || p.createdAt, 7, presenceNowMs)
    ).length;
    const entregasMes = deliveredPedidos.filter((p) =>
      isSameMonth(p.entregueEm || p.createdAt, nowDate)
    ).length;

    // Ratings
    const ratedPedidos = entPedidos.filter(
      (p) => Number(p.avaliacaoEntregador ?? 0) >= 1 && Number(p.avaliacaoEntregador ?? 0) <= 5
    );
    const avgRating =
      ratedPedidos.length > 0
        ? ratedPedidos.reduce((s, p) => s + Number(p.avaliacaoEntregador ?? 0), 0) /
          ratedPedidos.length
        : 0;

    type DriverExtratoItem = {
      id: string;
      dataHora: string;
      titulo: string;
      detalhe: string;
      quemMexeu?: string;
      deltaCents: number;
      pedidoId?: number;
    };
    const driverExtrato: DriverExtratoItem[] = [];

    for (const m of atendimentoSaldoMovs) {
      if (m.alvoTipo !== 'ENTREGADOR' || m.alvoId !== ent.id) continue;
      driverExtrato.push({
        id: m.id,
        dataHora: m.dataHora,
        titulo:
          m.operacao === 'DAR'
            ? 'Crédito adicionado pelo ADM'
            : m.operacao === 'ZERAR'
            ? 'Saldo zerado pelo ADM'
            : 'Saldo editado pelo ADM',
        detalhe: `${m.motivo} · Antes: ${formatBRL(m.saldoAntes)} → Agora: ${formatBRL(m.saldoDepois)}`,
        quemMexeu: m.quemMexeu,
        deltaCents: toCents(m.valorDelta),
      });
    }

    for (const cm of caixaMovs) {
      if (
        (cm.tipo === 'PAGAMENTO_ENTREGADOR' || cm.tipo === 'RECEBIMENTO_ENTREGADOR') &&
        cm.alvoTipo === 'ENTREGADOR' &&
        cm.alvoId === ent.id
      ) {
        driverExtrato.push({
          id: cm.id,
          dataHora: cm.dataHora,
          titulo:
            cm.tipo === 'PAGAMENTO_ENTREGADOR'
              ? 'Repasse pago ao entregador'
              : 'Acerto de dinheiro recebido',
          detalhe: `${cm.motivo} · Forma: ${cm.formaPagamento}`,
          quemMexeu: cm.quemFez,
          deltaCents:
            cm.tipo === 'PAGAMENTO_ENTREGADOR' ? -toCents(cm.valor) : toCents(cm.valor),
        });
      }
    }

    for (const p of deliveredPedidos) {
      const esperaCents = Math.max(0, toCents(p.taxaEsperaLoja));
      const ganhoCents =
        Math.max(0, toCents(p.valorEntregador)) +
        esperaCents +
        Math.max(0, toCents(p.gorjetaEntregador));
      if (ganhoCents > 0) {
        driverExtrato.push({
          id: `corrida-${p.id}`,
          dataHora: p.entregueEm || p.updatedAt || p.createdAt,
          titulo: `Entrega concluída — Pedido #${p.id}`,
          detalhe: `${lojasById.get(p.lojaId)?.nome || `Loja #${p.lojaId}`} · Corrida: ${formatBRL(p.valorEntregador)}${
            esperaCents > 0 ? ` + Espera loja: ${formatBRL(p.taxaEsperaLoja)}` : ''
          }${
            toCents(p.gorjetaEntregador) > 0
              ? ` + Gorjeta: ${formatBRL(p.gorjetaEntregador)}`
              : ''
          }`,
          deltaCents: ganhoCents,
          pedidoId: p.id,
        });
      }
    }

    driverExtrato.sort((a, b) => Date.parse(b.dataHora || '') - Date.parse(a.dataHora || ''));

    return (
      <div className="space-y-4">
        {/* Topo Laranja */}
        <div className="bg-[#FF6A00] text-white rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setDetail(null)}
              className="h-9 px-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar para Atendimentos
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-white/95">
                Entregador #{ent.id} · {statusLabel}
              </span>
              {isMainAdmin && (
                <button
                  type="button"
                  onClick={() => onOpenDeleteDriver(ent)}
                  title="Excluir apenas este entregador (com senha do ADM)"
                  className="h-8 px-3 rounded-xl bg-red-600/90 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Excluir</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <AvatarFrame
              src={ent.fotoRosto}
              name={ent.nome}
              fallbackIcon={<Motorbike className="w-7 h-7" />}
              size="lg"
              onOrange
            />
            <div className="min-w-0 flex-1 space-y-1">
              <h1 className="text-xl sm:text-2xl font-extrabold text-white leading-tight truncate">
                {ent.nome}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-white/95">
                <span className="inline-flex items-center gap-1.5 font-mono-num">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  {ent.telefone || 'Sem telefone'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Bike className="w-3.5 h-3.5 shrink-0" />
                  {ent.veiculo || getDriverVehicleDisplayLabel(ent.tipoVeiculo || 'MOTO')}
                </span>
                <span className="font-extrabold">{statusLabel}</span>
              </div>
              <p className="text-xs text-white/90">
                {ent.cidade ? `${ent.cidade}${ent.estado ? `/${ent.estado}` : ''} · ` : ''}
                Pix: <span className="font-mono-num">{ent.pix || 'Não cadastrado'}</span>
              </p>
              <AdmLastAccessLine
                ultimoAcesso={ent.ultimoAcesso}
                nowMs={presenceNowMs}
                variant="onOrange"
              />
            </div>
          </div>

          {/* Card Branco Grande de Saldo */}
          <div className="bg-white text-slate-900 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-slate-500">Saldo atual do entregador</p>
              <p className="text-3xl sm:text-4xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-0.5">
                {formatBRL(fromCents(saldoReceberCents))}
              </p>
            </div>
            <div className="text-xs text-slate-600 space-y-0.5 sm:text-right font-mono-num">
              <p>
                Já recebido: <strong className="text-emerald-700">{formatBRL(fromCents(totalPagoCents))}</strong>
              </p>
              <p className="font-sans">
                Avaliação:{' '}
                <strong className="text-amber-600 font-mono-num">
                  {ratedPedidos.length > 0 ? `${avgRating.toFixed(1)} ★ (${ratedPedidos.length})` : 'Sem notas ainda'}
                </strong>
              </p>
              <p>{deliveredPedidos.length} entrega(s) concluída(s)</p>
            </div>
          </div>

          {/* Botões Arredondados */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() =>
                openSaldoAction('ENTREGADOR', ent.id, ent.nome, saldoReceberCents, 'EDITAR')
              }
              className="min-h-[44px] px-3 py-2.5 rounded-xl bg-white hover:bg-orange-50 text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Edit3 className="w-4 h-4 shrink-0" />
              <span>Editar Saldo</span>
            </button>
            <button
              type="button"
              onClick={() =>
                openPayAction(
                  'ENTREGADOR',
                  ent.id,
                  ent.nome,
                  ent.pix || '',
                  saldoReceberCents,
                  toCents(ent.saldoDevedor)
                )
              }
              className="min-h-[44px] px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Wallet className="w-4 h-4 shrink-0" />
              <span>Pagar Entregador</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setBlockModal({
                  tipo: 'ENTREGADOR',
                  id: ent.id,
                  nome: ent.nome,
                  currentlyBlocked: isBlocked,
                })
              }
              className={`col-span-2 sm:col-span-1 min-h-[44px] px-3 py-2.5 rounded-xl text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer ${
                isBlocked ? 'bg-amber-600 hover:bg-amber-700' : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              {isBlocked ? (
                <Unlock className="w-4 h-4 shrink-0" />
              ) : (
                <Ban className="w-4 h-4 shrink-0" />
              )}
              <span>{isBlocked ? 'Desbloquear' : 'Bloquear Entregador'}</span>
            </button>
          </div>
        </div>

        {/* Abas Internas do Entregador */}
        <div className="bg-white border border-orange-200 rounded-2xl p-1.5 flex items-center gap-1.5 overflow-x-auto">
          {(
            [
              { id: 'ENTREGAS', label: `Entregas (${entPedidos.length})` },
              { id: 'EXTRATO', label: `Extrato (${driverExtrato.length})` },
              { id: 'AVALIACAO', label: `Avaliação (${ratedPedidos.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setEntregadorTab(t.id)}
              className={`flex-1 min-w-[110px] h-10 px-3 rounded-xl text-xs font-extrabold whitespace-nowrap transition-colors cursor-pointer ${
                entregadorTab === t.id
                  ? 'bg-[#FF6A00] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-orange-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {entregadorTab === 'ENTREGAS' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <div className="bg-white border border-orange-100 rounded-2xl p-2.5 sm:p-4 text-center shadow-xs">
                <p className="text-[10px] sm:text-[11px] font-bold text-slate-500">Hoje</p>
                <p className="text-xl sm:text-2xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-0.5">
                  {entregasHoje}
                </p>
              </div>
              <div className="bg-white border border-orange-100 rounded-2xl p-2.5 sm:p-4 text-center shadow-xs">
                <p className="text-[10px] sm:text-[11px] font-bold text-slate-500">Essa semana</p>
                <p className="text-xl sm:text-2xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-0.5">
                  {entregasSemana}
                </p>
              </div>
              <div className="bg-white border border-orange-100 rounded-2xl p-2.5 sm:p-4 text-center shadow-xs">
                <p className="text-[10px] sm:text-[11px] font-bold text-slate-500">Esse mês</p>
                <p className="text-xl sm:text-2xl font-extrabold font-mono-num tabular-nums text-emerald-700 mt-0.5">
                  {entregasMes}
                </p>
              </div>
            </div>

            <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100">
              {entPedidos.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500">
                  Nenhuma entrega vinculada a este entregador.
                </div>
              ) : (
                entPedidos.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => openPedidoDetail(p.id)}
                    className="w-full text-left p-4 hover:bg-[#FFF8F3] transition-colors flex flex-wrap items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono-num font-extrabold text-slate-900">
                          Pedido #{p.id}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className="font-bold text-slate-700">
                          {lojasById.get(p.lojaId)?.nome || `Loja #${p.lojaId}`}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span
                          className={`font-extrabold ${
                            p.status === 'ENTREGUE' ? 'text-emerald-700' : 'text-[#FF6A00]'
                          }`}
                        >
                          {formatOrderStatusLabel(p.status, p)}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 font-mono-num">
                        {formatDateTime(p.entregueEm || p.createdAt)} · Cliente: {p.clienteNome}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-sm font-extrabold font-mono-num tabular-nums text-emerald-700">
                        +{formatBRL(p.valorEntregador)}
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#FF6A00]" />
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        )}

        {entregadorTab === 'EXTRATO' && (
          <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100">
            {driverExtrato.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                Nenhuma movimentação financeira registrada para este entregador.
              </div>
            ) : (
              driverExtrato.map((item) => {
                const isPos = item.deltaCents >= 0;
                const linkedPedidoId =
                  item.pedidoId ??
                  extractPedidoIdFromText(item.titulo) ??
                  extractPedidoIdFromText(item.detalhe);
                const linkedPedido = linkedPedidoId
                  ? pedidosById.get(linkedPedidoId) ?? null
                  : null;
                const msgCount = linkedPedido
                  ? mensagensCountByPedidoId.get(linkedPedido.id) ?? 0
                  : 0;
                const admFin = linkedPedido
                  ? getPedidoAdmFinalizacaoInfo(linkedPedido, data.registros)
                  : null;
                return (
                  <div
                    key={item.id}
                    onClick={
                      linkedPedido ? () => openPedidoDetail(linkedPedido.id) : undefined
                    }
                    role={linkedPedido ? 'button' : undefined}
                    tabIndex={linkedPedido ? 0 : undefined}
                    onKeyDown={
                      linkedPedido
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              openPedidoDetail(linkedPedido.id);
                            }
                          }
                        : undefined
                    }
                    className={`p-4 flex flex-wrap items-start justify-between gap-3 ${
                      linkedPedido
                        ? 'hover:bg-[#FFF8F3] transition-colors cursor-pointer'
                        : ''
                    }`}
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {isPos ? (
                          <ArrowDownLeft className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <ArrowUpRight className="w-4 h-4 text-[#FF6A00] shrink-0" />
                        )}
                        <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                          {item.titulo}
                        </span>
                        {admFin?.finalizadoPorAdm && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-[10px] font-extrabold text-amber-900">
                            Finalizado pelo ADM
                          </span>
                        )}
                        {linkedPedido && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF0E6] border border-orange-200 text-[10px] font-extrabold text-[#FF6A00]">
                            <MessageCircle className="w-3 h-3" />
                            {msgCount > 0 ? `${msgCount} msg · Ver conversas` : 'Ver pedido e conversas'}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 break-words">{item.detalhe}</p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-500 font-mono-num">
                        <span>{formatDateTime(item.dataHora)}</span>
                        {item.quemMexeu && (
                          <span className="font-sans font-bold text-[#FF6A00]">
                            Responsável: {item.quemMexeu}
                          </span>
                        )}
                      </div>
                    </div>
                    <span
                      className={`text-sm font-extrabold font-mono-num tabular-nums shrink-0 ${
                        isPos ? 'text-emerald-700' : 'text-[#FF6A00]'
                      }`}
                    >
                      {isPos ? '+' : '-'}
                      {formatBRL(fromCents(Math.abs(item.deltaCents)))}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        )}

        {entregadorTab === 'AVALIACAO' && (
          <div className="space-y-4">
            <div className="bg-white border border-orange-100 rounded-2xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="text-center sm:text-left sm:pr-6 sm:border-r border-orange-100">
                <p className="text-xs font-bold text-slate-500">Nota Média</p>
                <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-1">
                  <Star className="w-7 h-7 text-amber-400 fill-amber-400" />
                  <span className="text-3xl font-extrabold font-mono-num tabular-nums text-slate-900">
                    {ratedPedidos.length > 0 ? avgRating.toFixed(1) : '—'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {ratedPedidos.length} avaliação(ões)
                </p>
              </div>
              <div className="flex-1 space-y-1.5">
                {[5, 4, 3, 2, 1].map((stars) => {
                  const count = ratedPedidos.filter(
                    (p) => Math.round(Number(p.avaliacaoEntregador ?? 0)) === stars
                  ).length;
                  const pct = ratedPedidos.length > 0 ? (count / ratedPedidos.length) * 100 : 0;
                  return (
                    <div key={stars} className="flex items-center gap-2 text-xs">
                      <span className="w-8 font-mono-num font-bold text-slate-700">{stars}★</span>
                      <div className="flex-1 h-2 bg-orange-50 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#FF6A00] rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-8 text-right font-mono-num text-slate-500">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100">
              {ratedPedidos.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500">
                  Este entregador ainda não recebeu avaliações de clientes.
                </div>
              ) : (
                ratedPedidos.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-extrabold text-slate-900">
                        Pedido #{p.id} · {p.clienteNome}
                      </p>
                      <p className="text-[11px] text-slate-500 font-mono-num">
                        {formatDateTime(p.avaliadoEm || p.entregueEm || p.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 font-mono-num font-extrabold text-amber-600 text-sm">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span>{Number(p.avaliacaoEntregador).toFixed(1)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // RENDER: PÁGINA DO PEDIDO
  // =========================================================================
  const renderPedidoDetail = (pedido: Pedido) => {
    const loja = lojasById.get(pedido.lojaId);
    const cliente = pedido.clienteId ? clientesById.get(pedido.clienteId) : undefined;
    const entregador = pedido.entregadorId
      ? entregadoresById.get(pedido.entregadorId)
      : undefined;
    const audit = auditOrderFinancialSplit(pedido);

    const statusOrder = [
      'AGUARDANDO_CONFIRMACAO',
      'NOVO',
      'ACEITO',
      'PRONTO',
      'AGUARDANDO_ENTREGADOR',
      'EM_ENTREGA',
      'ENTREGUE',
    ];
    const currentIdx = statusOrder.indexOf(pedido.status);
    const isCancelledOrReturned =
      pedido.status === 'CANCELADO' ||
      pedido.status === 'DEVOLVIDO' ||
      pedido.status === 'NAO_DEVOLVIDO';

    const admFinInfo = getPedidoAdmFinalizacaoInfo(pedido, data.registros);
    const isColetadoOuProprio =
      Boolean(pedido.coletadoLojaEm) ||
      pedido.entregadorOrigem === 'PROPRIO' ||
      pedido.status === 'ENTREGUE';

    const timelineSteps = [
      {
        label: 'Pedido Criado',
        done: true,
        time: formatDateTime(pedido.createdAt),
      },
      {
        label: 'Aceito pela Loja',
        done: !isCancelledOrReturned && currentIdx >= statusOrder.indexOf('ACEITO'),
        time:
          !isCancelledOrReturned && currentIdx >= statusOrder.indexOf('ACEITO')
            ? 'Confirmado'
            : 'Aguardando',
      },
      {
        label: isColetadoOuProprio
          ? 'Saiu para entrega'
          : pedido.status === 'EM_ENTREGA'
          ? pedido.chegouLojaEm
            ? 'Entregador na loja'
            : 'Entregador indo à loja'
          : 'Saiu para entrega',
        done: !isCancelledOrReturned && isColetadoOuProprio,
        time: pedido.coletadoLojaEm
          ? formatDateTime(pedido.coletadoLojaEm)
          : !isCancelledOrReturned && pedido.status === 'EM_ENTREGA'
          ? pedido.entregadorOrigem === 'PROPRIO'
            ? 'Em rota (próprio)'
            : pedido.chegouLojaEm
            ? `Na loja (${formatDateTime(pedido.chegouLojaEm)})`
            : pedido.aceitoEntregadorEm
            ? `Indo buscar (${formatDateTime(pedido.aceitoEntregadorEm)})`
            : 'Indo buscar na loja'
          : 'Aguardando',
      },
      {
        label: isCancelledOrReturned
          ? formatOrderStatusLabel(pedido.status, pedido)
          : admFinInfo.finalizadoPorAdm
          ? 'Finalizado pelo ADM'
          : 'Entregue',
        done: isCancelledOrReturned || pedido.status === 'ENTREGUE',
        isAlert: isCancelledOrReturned,
        time: admFinInfo.finalizadoPorAdm
          ? `${admFinInfo.admNome || 'ADM'} · ${
              admFinInfo.finalizadoEm
                ? formatDateTime(admFinInfo.finalizadoEm)
                : pedido.entregueEm
                ? formatDateTime(pedido.entregueEm)
                : 'Registrado'
            }`
          : pedido.entregueEm
          ? formatDateTime(pedido.entregueEm)
          : isCancelledOrReturned
          ? formatDateTime(pedido.updatedAt)
          : 'Pendente',
      },
    ];

    const pedidoCaixaMovs = caixaMovs.filter((m) => m.pedidoId === pedido.id);
    const pedidoRegistros = data.registros.filter((r) =>
      String(r.descricao || '').includes(`#${pedido.id}`)
    );

    return (
      <div className="space-y-4">
        {/* Topo Laranja */}
        <div className="bg-[#FF6A00] text-white rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setDetail(null)}
              className="h-9 px-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar para Atendimentos
            </button>
            <span className="text-xs font-mono-num text-white/95">
              {formatDateTime(pedido.createdAt)}
            </span>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-white/85">Detalhes do Pedido</p>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-mono-num text-white">
                Pedido #{pedido.id}
              </h1>
              <p className="text-xs text-white/95 mt-1 font-bold">
                Status atual: {formatOrderStatusLabel(pedido.status, pedido)} · {pedido.formaPagamento} ·{' '}
                {pedido.tipoEntrega === 'RETIRADA' ? 'Retirada' : 'Entrega'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPedidoExtratoOpen((prev) => !prev)}
              className="min-h-[44px] px-4 rounded-xl bg-white hover:bg-orange-50 text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Receipt className="w-4 h-4 shrink-0" />
              <span>{pedidoExtratoOpen ? 'Ocultar Extrato do Pedido' : 'Ver Extrato do Pedido'}</span>
            </button>
          </div>

          {/* 3 Atalhos Clicáveis: Loja, Cliente, Entregador */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => loja && openLojaDetail(loja.id)}
              className="bg-white/15 hover:bg-white/25 rounded-xl p-3 text-left transition-colors cursor-pointer"
            >
              <p className="text-[11px] text-white/80 font-bold">Loja</p>
              <p className="text-sm font-extrabold text-white truncate">
                {loja?.nome || `Loja #${pedido.lojaId}`}
              </p>
            </button>
            <button
              type="button"
              onClick={() => cliente && openClienteDetail(cliente.id)}
              disabled={!cliente}
              className="bg-white/15 hover:bg-white/25 disabled:opacity-80 rounded-xl p-3 text-left transition-colors cursor-pointer flex items-center gap-2.5"
            >
              <ClienteAvatar
                src={cliente?.fotoUrl}
                name={pedido.clienteNome}
                size="sm"
                shape="circle"
                ring="white"
              />
              <div className="min-w-0">
                <p className="text-[11px] text-white/80 font-bold">Cliente</p>
                <p className="text-sm font-extrabold text-white truncate">
                  {pedido.clienteNome}
                </p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => entregador && openEntregadorDetail(entregador.id)}
              disabled={!entregador}
              className="bg-white/15 hover:bg-white/25 disabled:opacity-80 rounded-xl p-3 text-left transition-colors cursor-pointer"
            >
              <p className="text-[11px] text-white/80 font-bold">Entregador</p>
              <p className="text-sm font-extrabold text-white truncate">
                {entregador
                  ? entregador.nome
                  : pedido.tipoEntrega === 'RETIRADA'
                  ? 'Retirada na loja'
                  : pedido.entregadorOrigem === 'PROPRIO'
                  ? 'Entregador próprio da loja'
                  : 'Não atribuído'}
              </p>
            </button>
          </div>
        </div>

        {/* Registro de Finalização Manual pelo ADM (se aplicável) */}
        <AdmFinalizacaoBanner pedido={pedido} registros={data.registros} />

        {/* Linha do Tempo Completa */}
        <div className="bg-white border border-orange-100 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
          <h2 className="text-sm font-extrabold text-slate-900">
            Linha do tempo do pedido
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            {timelineSteps.map((step, idx) => (
              <div
                key={step.label}
                className={`rounded-xl p-3 border ${
                  step.isAlert
                    ? 'bg-red-50 border-red-200'
                    : step.done
                    ? 'bg-[#FFF4EC] border-orange-200'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-6 h-6 rounded-full text-[11px] font-extrabold inline-flex items-center justify-center shrink-0 ${
                      step.isAlert
                        ? 'bg-red-600 text-white'
                        : step.done
                        ? 'bg-[#FF6A00] text-white'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {step.done ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                  </span>
                  <span className="text-xs font-extrabold text-slate-900">{step.label}</span>
                </div>
                <p className="text-[11px] font-mono-num text-slate-500 mt-1.5">{step.time}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-600 break-words">
            <strong className="text-slate-800">Endereço de entrega:</strong> {pedido.enderecoEntrega}
          </p>
        </div>

        {/* Divisão Financeira: Quanto ficou para BTM, Loja e Entregador */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white border border-orange-200 rounded-2xl p-4 shadow-xs">
            <p className="text-xs font-bold text-slate-500">Ficou para BTM (App)</p>
            <p className="text-2xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-1">
              {formatBRL(pedido.valorApp)}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Taxa loja: {formatBRL(pedido.taxaLoja)}
            </p>
          </div>
          <div className="bg-white border border-orange-100 rounded-2xl p-4 shadow-xs">
            <p className="text-xs font-bold text-slate-500">Ficou para a Loja</p>
            <p className="text-2xl font-extrabold font-mono-num tabular-nums text-emerald-700 mt-1">
              {formatBRL(pedido.valorLoja)}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {pedido.pagoLoja ? 'Repasse liquidado' : 'No saldo da loja'}
            </p>
          </div>
          <div className="bg-white border border-orange-100 rounded-2xl p-4 shadow-xs">
            <p className="text-xs font-bold text-slate-500">Ficou para o Entregador</p>
            <p className="text-2xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1">
              {formatBRL(pedido.valorEntregador)}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {toCents(pedido.gorjetaEntregador) > 0
                ? `+ Gorjeta ${formatBRL(pedido.gorjetaEntregador)}`
                : pedido.pagoEntregador
                ? 'Repasse liquidado'
                : 'Corrida de entrega'}
            </p>
          </div>
        </div>

        {/* Registro de Conversas entre Cliente, Entregador, Loja e ADM */}
        <AdmOrderConversationsPanel
          pedido={pedido}
          clienteFotoUrl={cliente?.fotoUrl}
          mensagens={data.pedidoMensagens ?? []}
          registros={data.registros}
          admNome={admNome}
          onSendMessage={handleAdmSendOrderMessage}
          showAdmFinalizacaoBanner={false}
        />

        {/* Card de Produtos e Totais */}
        <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs">
          <div className="px-4 py-3 border-b border-orange-100">
            <h2 className="text-sm font-extrabold text-slate-900">
              Produtos e Valores ({pedido.itens?.length ?? 0} item(ns))
            </h2>
          </div>
          <div className="divide-y divide-orange-50">
            {(pedido.itens ?? []).map((it, idx) => (
              <div
                key={`${it.nome}-${idx}`}
                className="px-4 py-3 flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0 flex-1">
                  <span className="font-mono-num font-extrabold text-[#FF6A00] mr-2">
                    {it.qtd}×
                  </span>
                  <span className="font-bold text-slate-900">{it.nome}</span>
                  {it.montagemEscolha && (
                    <span className="block text-[11px] text-slate-500 mt-0.5">
                      {it.montagemEscolha}
                    </span>
                  )}
                </div>
                <span className="font-mono-num font-bold text-slate-800 shrink-0">
                  {formatBRL(Number(it.preco || 0) * Number(it.qtd || 1))}
                </span>
              </div>
            ))}
          </div>
          <div className="bg-[#FFF8F3] px-4 py-3.5 border-t border-orange-100 space-y-1.5 text-xs font-mono-num">
            <div className="flex justify-between text-slate-600">
              <span className="font-sans">Subtotal produtos</span>
              <span>{formatBRL(pedido.subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span className="font-sans">Frete</span>
              <span>{formatBRL(pedido.taxaEntrega)}</span>
            </div>
            {toCents(pedido.descontoCupom) > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span className="font-sans">
                  Cupom {pedido.cupomCodigo ? `(${pedido.cupomCodigo})` : ''}
                </span>
                <span>-{formatBRL(pedido.descontoCupom)}</span>
              </div>
            )}
            {toCents(pedido.creditoUsado) > 0 && (
              <div className="flex justify-between text-[#FF6A00]">
                <span className="font-sans">Pago com Saldo BTM</span>
                <span>{formatBRL(pedido.creditoUsado)}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-orange-200 text-base font-extrabold text-slate-900">
              <span className="font-sans">Total do Pedido</span>
              <span>{formatBRL(pedido.valorTotal)}</span>
            </div>
          </div>
        </div>

        {/* Extrato Completo do Pedido (aberto pelo botão Ver Extrato do Pedido) */}
        {pedidoExtratoOpen && (
          <div className="bg-white border-2 border-[#FF6A00] rounded-2xl overflow-hidden shadow-sm">
            <div className="bg-[#FFF4EC] px-4 py-3 border-b border-orange-200 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Receipt className="w-4 h-4 text-[#FF6A00]" />
                <h3 className="text-sm font-extrabold text-slate-900">
                  Extrato Completo do Pedido #{pedido.id}
                </h3>
              </div>
              <span
                className={`text-xs font-extrabold ${
                  audit.ok ? 'text-emerald-700' : 'text-red-600'
                }`}
              >
                {audit.ok ? 'Conferência OK (0,00 diferença)' : `Divergência: ${formatBRL(fromCents(audit.diferencaCents))}`}
              </span>
            </div>

            <div className="p-4 space-y-4 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono-num">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-[11px] font-sans text-slate-500">Pago pelo Cliente</p>
                  <p className="font-extrabold text-slate-900 mt-0.5">
                    {formatBRL(fromCents(audit.totalClienteCents))}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-[11px] font-sans text-slate-500">Repasse Loja</p>
                  <p className="font-extrabold text-emerald-700 mt-0.5">
                    {formatBRL(fromCents(audit.valorLojaCents))}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-[11px] font-sans text-slate-500">Repasse Entregador</p>
                  <p className="font-extrabold text-slate-900 mt-0.5">
                    {formatBRL(fromCents(audit.valorEntregadorCents + audit.gorjetaCents))}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-orange-50 border border-orange-200">
                  <p className="text-[11px] font-sans text-slate-600">Taxa BTM (App)</p>
                  <p className="font-extrabold text-[#FF6A00] mt-0.5">
                    {formatBRL(fromCents(audit.valorAppCents))}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-extrabold text-slate-800 mb-2">
                  Movimentações no Caixa ({pedidoCaixaMovs.length})
                </p>
                {pedidoCaixaMovs.length === 0 ? (
                  <p className="text-slate-500">
                    Nenhuma movimentação separada no Caixa para este pedido ainda.
                  </p>
                ) : (
                  <div className="divide-y divide-orange-100 border border-orange-100 rounded-xl overflow-hidden">
                    {pedidoCaixaMovs.map((cm) => (
                      <div
                        key={cm.id}
                        className="p-3 flex flex-wrap items-center justify-between gap-2"
                      >
                        <div>
                          <p className="font-bold text-slate-900">{cm.motivo}</p>
                          <p className="text-[11px] text-slate-500 font-mono-num">
                            {formatDateTime(cm.dataHora)} · {cm.quemFez} · {cm.formaPagamento}
                          </p>
                        </div>
                        <span className="font-mono-num font-extrabold text-slate-900">
                          {formatBRL(cm.valor)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {pedidoRegistros.length > 0 && (
                <div>
                  <p className="font-extrabold text-slate-800 mb-2">
                    Histórico de Auditoria ({pedidoRegistros.length})
                  </p>
                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                    {pedidoRegistros.slice(0, 15).map((reg) => (
                      <div key={reg.id} className="p-2.5 flex justify-between gap-2">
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
        )}
      </div>
    );
  };

  // =========================================================================
  // RENDER: DETAIL SWITCH OR MAIN ATENDIMENTOS HUB
  // =========================================================================
  const activeDetailNode = (() => {
    if (!detail) return null;
    if (detail.type === 'CLIENTE') {
      const cli = clientesById.get(detail.id);
      return cli ? renderClienteDetail(cli) : null;
    }
    if (detail.type === 'LOJA') {
      const loja = lojasById.get(detail.id);
      return loja ? renderLojaDetail(loja) : null;
    }
    if (detail.type === 'ENTREGADOR') {
      const ent = entregadoresById.get(detail.id);
      return ent ? renderEntregadorDetail(ent) : null;
    }
    if (detail.type === 'PEDIDO') {
      const ped = pedidosById.get(detail.id);
      return ped ? renderPedidoDetail(ped) : null;
    }
    return null;
  })();

  const saldoPreviewNum =
    saldoModal?.operacao === 'ZERAR'
      ? 0
      : formatMoneyInputValue(saldoValorInput);
  const saldoNovoCents =
    saldoModal && Number.isFinite(saldoPreviewNum)
      ? saldoModal.operacao === 'DAR'
        ? saldoModal.saldoAtualCents + Math.max(0, toCents(saldoPreviewNum))
        : saldoModal.operacao === 'ZERAR'
        ? 0
        : Math.max(0, toCents(saldoPreviewNum))
      : 0;

  return (
    <div className="space-y-4">
      {activeDetailNode ? (
        activeDetailNode
      ) : (
        <>
          {/* Topo Laranja de Atendimentos + Pesquisa Global */}
          <div className="bg-[#FF6A00] text-white rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  Atendimentos
                </h1>
                <p className="text-xs sm:text-sm text-white/90 mt-0.5">
                  Central única de Lojas, Clientes, Entregadores e Pedidos — toque em qualquer cadastro para abrir a página completa.
                </p>
              </div>
              <button
                type="button"
                disabled={isWorking}
                onClick={() => void onRefresh()}
                className="h-9 px-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isWorking ? 'animate-spin' : ''}`} />
                Atualizar
              </button>
            </div>

            {/* Pesquisa no Topo de Atendimentos */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#FF6A00] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Pesquisar por nome, telefone ou número do pedido..."
                className="w-full h-11 pl-10 pr-10 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-sm font-medium shadow-xs focus:outline-none focus:ring-2 focus:ring-white/80"
              />
              {globalQuery && (
                <button
                  type="button"
                  onClick={() => setGlobalQuery('')}
                  aria-label="Limpar pesquisa"
                  className="w-8 h-8 rounded-lg hover:bg-orange-50 text-slate-400 hover:text-slate-700 flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* 4 Seções Dentro de Atendimentos */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(
                [
                  {
                    id: 'LOJAS',
                    label: 'Lojas',
                    count: filteredLojas.length,
                    icon: <Store className="w-4 h-4 shrink-0" />,
                  },
                  {
                    id: 'CLIENTES',
                    label: 'Clientes',
                    count: filteredClientes.length,
                    icon: <Users className="w-4 h-4 shrink-0" />,
                  },
                  {
                    id: 'ENTREGADORES',
                    label: 'Entregadores',
                    count: filteredEntregadores.length,
                    icon: <Motorbike className="w-4 h-4 shrink-0" />,
                  },
                  {
                    id: 'PEDIDOS',
                    label: 'Pedidos',
                    count: filteredPedidos.length,
                    icon: <ClipboardList className="w-4 h-4 shrink-0" />,
                  },
                ] as const
              ).map((tab) => {
                const isActive = section === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSection(tab.id)}
                    className={`min-h-[44px] px-3 py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#FF6A00] shadow-xs'
                        : 'bg-white/15 hover:bg-white/25 text-white'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                    <span className="font-mono-num opacity-90">({tab.count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ==================== SEÇÃO 1: LOJAS ==================== */}
          {section === 'LOJAS' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    Lojas ({filteredLojas.length})
                  </h2>
                  <span className="text-xs text-emerald-700 font-bold inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Produção
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={exportingBackup}
                    onClick={onExportLojasBackup}
                    className="h-9 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {exportingBackup ? 'Exportando...' : 'Exportar Backup'}
                  </button>
                  <button
                    type="button"
                    onClick={onOpenAddLoja}
                    className="h-9 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Cadastrar Loja
                  </button>
                </div>
              </div>

              <AdmLastAccessControls
                sortMode={accessSortMode}
                onSortChange={setAccessSortMode}
                filterMode={accessFilterMode}
                onFilterChange={setAccessFilterMode}
              />

              <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100">
                {filteredLojas.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500">
                    Nenhuma loja encontrada.
                  </div>
                ) : (
                  filteredLojas.map((l) => {
                    const blocked = isLojaBlocked(l);
                    const openNow = !blocked && isLojaOnlineAndOpen(l);
                    return (
                      <div
                        key={l.id}
                        className="p-4 hover:bg-[#FFF8F3] transition-colors flex flex-wrap items-center justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => openLojaDetail(l.id)}
                          className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <AvatarFrame
                            src={l.imagemUrl}
                            name={l.nome}
                            fallbackIcon={<Store className="w-5 h-5" />}
                            size="md"
                          />
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-extrabold text-slate-900 truncate">
                                {l.nome}
                              </span>
                              <span
                                className={`text-xs font-bold ${
                                  blocked
                                    ? 'text-red-600'
                                    : openNow
                                    ? 'text-emerald-700'
                                    : 'text-slate-500'
                                }`}
                              >
                                · {blocked ? 'Bloqueada' : openNow ? 'Aberta' : 'Fechada'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 truncate">
                              {l.telefone ? `${l.telefone} · ` : ''}
                              {l.cidade || l.endereco}
                            </p>
                            <p className="text-xs font-mono-num text-slate-700">
                              Saldo:{' '}
                              <strong className="text-[#FF6A00]">
                                {formatBRL(l.saldoReceber)}
                              </strong>{' '}
                              · Taxa {Number(l.comissaoPct || admPlatformRules.taxaLojaAppPct)}%
                            </p>
                            <AdmLastAccessLine
                              ultimoAcesso={l.ultimoAcesso}
                              nowMs={presenceNowMs}
                              variant="inline"
                            />
                          </div>
                        </button>

                        <div className="flex items-center justify-end gap-2 w-full sm:w-auto shrink-0 pt-1 sm:pt-0 border-t sm:border-t-0 border-orange-100/70">
                          <button
                            type="button"
                            onClick={() => openLojaDetail(l.id)}
                            className="flex-1 sm:flex-none h-10 sm:h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <span>Abrir</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Configurações de ${l.nome}`}
                            onClick={() => onOpenLojaGear(l)}
                            className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl border border-orange-200 text-[#FF6A00] hover:bg-orange-50 flex items-center justify-center cursor-pointer"
                            title="Configurações avançadas da loja"
                          >
                            <Settings className="w-4 h-4" />
                          </button>
                          {isMainAdmin && (
                            <button
                              type="button"
                              aria-label={`Excluir ${l.nome}`}
                              title="Excluir apenas esta loja (1 por vez)"
                              onClick={() => onOpenDeleteLoja(l)}
                              className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* ==================== SEÇÃO 2: CLIENTES ==================== */}
          {section === 'CLIENTES' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <h2 className="text-base font-extrabold text-slate-900">
                  Clientes ({filteredClientes.length})
                </h2>
                <span className="text-[11px] font-semibold text-slate-500">
                  Exclusão individual protegida por senha do ADM (1 por vez)
                </span>
              </div>

              <AdmLastAccessControls
                sortMode={accessSortMode}
                onSortChange={setAccessSortMode}
                filterMode={accessFilterMode}
                onFilterChange={setAccessFilterMode}
              />

              <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100">
                {filteredClientes.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500">
                    Nenhum cliente encontrado.
                  </div>
                ) : (
                  filteredClientes.map((cli) => {
                    const ordersCount = data.pedidos.filter(
                      (p) => p.clienteId === cli.id
                    ).length;
                    const saldoCli =
                      cli.saldoBTM !== undefined && Number.isFinite(Number(cli.saldoBTM))
                        ? cli.saldoBTM
                        : cli.saldoCreditos;
                    return (
                      <div
                        key={cli.id}
                        className="p-4 hover:bg-[#FFF8F3] transition-colors flex flex-wrap items-center justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => openClienteDetail(cli.id)}
                          className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <ClienteAvatar
                            src={cli.fotoUrl}
                            name={cli.nome}
                            size="md"
                            shape="rounded"
                            ring="orange"
                          />
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-extrabold text-slate-900 truncate">
                                {cli.nome}
                              </span>
                              {cli.bloqueado && (
                                <span className="text-xs font-extrabold text-red-600">
                                  · BLOQUEADO
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-600 font-mono-num truncate">
                              {cli.telefone || 'Sem tel'} · {cli.cidade || cli.enderecoPadrao || '-'}
                            </p>
                            <p className="text-xs font-mono-num text-slate-700">
                              Saldo:{' '}
                              <strong className="text-[#FF6A00]">
                                {formatBRL(saldoCli)}
                              </strong>{' '}
                              · {ordersCount} pedido(s)
                            </p>
                            <AdmLastAccessLine
                              ultimoAcesso={cli.ultimoAcesso}
                              nowMs={presenceNowMs}
                              variant="inline"
                            />
                          </div>
                        </button>

                        <div className="flex items-center justify-end gap-2 w-full sm:w-auto shrink-0 pt-1 sm:pt-0 border-t sm:border-t-0 border-orange-100/70">
                          <button
                            type="button"
                            onClick={() => openClienteDetail(cli.id)}
                            className="flex-1 sm:flex-none h-10 sm:h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <span>Abrir</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            title="Dar Cupom para este cliente"
                            onClick={() => onOpenClientCoupon(cli)}
                            className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl border border-orange-200 text-[#FF6A00] hover:bg-orange-50 flex items-center justify-center cursor-pointer"
                          >
                            <Award className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            title="Opções avançadas do cliente"
                            onClick={() => onOpenClientGear(cli)}
                            className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl border border-orange-200 text-[#FF6A00] hover:bg-orange-50 flex items-center justify-center cursor-pointer"
                          >
                            <Settings className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            title="Excluir cliente"
                            onClick={() => onOpenDeleteClient(cli)}
                            className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* ==================== SEÇÃO 3: ENTREGADORES ==================== */}
          {section === 'ENTREGADORES' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <h2 className="text-base font-extrabold text-slate-900">
                  Entregadores ({filteredEntregadores.length})
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={onOpenAddDriver}
                    className="h-9 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Cadastrar Entregador
                  </button>
                  <button
                    type="button"
                    onClick={onOpenFinalizeOrder}
                    className="h-9 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Finalizar ({openDeliverableOrdersCount})
                  </button>
                </div>
              </div>

              <AdmLastAccessControls
                sortMode={accessSortMode}
                onSortChange={setAccessSortMode}
                filterMode={accessFilterMode}
                onFilterChange={setAccessFilterMode}
              />

              {pendingVehicleRequests.length > 0 && (
                <div className="bg-amber-50 border border-amber-300 rounded-2xl overflow-hidden shadow-xs">
                  <div className="bg-amber-500 text-white px-4 py-2.5 text-xs font-extrabold">
                    Pedidos de troca de veículo ({pendingVehicleRequests.length})
                  </div>
                  <div className="divide-y divide-amber-200 bg-white">
                    {pendingVehicleRequests.map((req) => {
                      const currentKm = getVehicleMaxKm(req.veiculoAtualTipo, admPlatformRules);
                      const nextKm = getVehicleMaxKm(req.veiculoSolicitadoTipo, admPlatformRules);
                      const busyReq = vehicleReqBusyId === req.id;
                      return (
                        <div
                          key={req.id}
                          className="p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs"
                        >
                          <div>
                            <p className="font-extrabold text-slate-900">{req.entregadorNome}</p>
                            <p className="text-slate-600">
                              {req.veiculoAtualLabel} ({currentKm} km) →{' '}
                              <strong className="text-[#FF6A00]">
                                {req.veiculoSolicitadoLabel} ({nextKm} km)
                              </strong>
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              disabled={busyReq}
                              onClick={() => void onDecideVehicleChange(req.id, 'APROVAR')}
                              className="h-8 px-3 rounded-lg bg-emerald-600 text-white font-extrabold cursor-pointer"
                            >
                              Aprovar
                            </button>
                            <button
                              type="button"
                              disabled={busyReq}
                              onClick={() => void onDecideVehicleChange(req.id, 'NEGAR')}
                              className="h-8 px-3 rounded-lg bg-red-600 text-white font-extrabold cursor-pointer"
                            >
                              Negar
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100">
                {filteredEntregadores.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500">
                    Nenhum entregador encontrado.
                  </div>
                ) : (
                  filteredEntregadores.map((ent) => {
                    const blocked = isDriverBlocked(ent, presenceNowMs);
                    const eff = getEffectiveDriverStatus(ent, presenceNowMs);
                    const label = blocked
                      ? 'Bloqueado'
                      : eff === 'EM_ROTA'
                      ? 'Em rota'
                      : eff === 'ONLINE'
                      ? 'Online'
                      : ent.status === 'RESERVA'
                      ? 'Reserva'
                      : 'Offline';
                    return (
                      <div
                        key={ent.id}
                        className="p-4 hover:bg-[#FFF8F3] transition-colors flex flex-wrap items-center justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => openEntregadorDetail(ent.id)}
                          className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <AvatarFrame
                            src={ent.fotoRosto}
                            name={ent.nome}
                            fallbackIcon={<Motorbike className="w-5 h-5" />}
                            size="md"
                          />
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-extrabold text-slate-900 truncate">
                                {ent.nome}
                              </span>
                              <span
                                className={`text-xs font-bold ${
                                  blocked
                                    ? 'text-red-600'
                                    : eff === 'ONLINE'
                                    ? 'text-emerald-700'
                                    : eff === 'EM_ROTA'
                                    ? 'text-[#FF6A00]'
                                    : 'text-slate-500'
                                }`}
                              >
                                · {label}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 truncate">
                              {ent.telefone || 'Sem tel'} · {ent.veiculo || 'Moto'}
                              {ent.cidade ? ` · ${ent.cidade}` : ''}
                            </p>
                            <p className="text-xs font-mono-num text-slate-700">
                              Saldo:{' '}
                              <strong className="text-[#FF6A00]">
                                {formatBRL(ent.saldoReceber)}
                              </strong>{' '}
                              · Recebido: {formatBRL(ent.totalPago)}
                            </p>
                            <AdmLastAccessLine
                              ultimoAcesso={ent.ultimoAcesso}
                              nowMs={presenceNowMs}
                              variant="inline"
                            />
                          </div>
                        </button>

                        <div className="flex items-center justify-end gap-2 w-full sm:w-auto shrink-0 pt-1 sm:pt-0 border-t sm:border-t-0 border-orange-100/70">
                          <button
                            type="button"
                            onClick={() => openEntregadorDetail(ent.id)}
                            className="flex-1 sm:flex-none h-10 sm:h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <span>Abrir</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Opções de ${ent.nome}`}
                            onClick={() => onOpenDriverGear(ent)}
                            className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl border border-orange-200 text-[#FF6A00] hover:bg-orange-50 flex items-center justify-center cursor-pointer"
                            title="Opções avançadas do entregador"
                          >
                            <Settings className="w-4 h-4" />
                          </button>
                          {isMainAdmin && (
                            <button
                              type="button"
                              aria-label={`Excluir ${ent.nome}`}
                              title="Excluir apenas este entregador (1 por vez)"
                              onClick={() => onOpenDeleteDriver(ent)}
                              className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* ==================== SEÇÃO 4: PEDIDOS ==================== */}
          {section === 'PEDIDOS' && (
            <div className="space-y-4">
              <div className="bg-white border border-orange-100 rounded-2xl p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 shadow-xs">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Filtrar por Loja
                  </label>
                  <select
                    value={orderLojaFilter}
                    onChange={(e) => setOrderLojaFilter(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-xl border border-orange-200 text-xs bg-white focus:outline-none focus:border-[#FF6A00]"
                  >
                    <option value="ALL">Todas as lojas ({data.lojas.length})</option>
                    {data.lojas.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.nome}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Filtrar por Status
                  </label>
                  <select
                    value={orderStatusFilter}
                    onChange={(e) => setOrderStatusFilter(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-xl border border-orange-200 text-xs bg-white focus:outline-none focus:border-[#FF6A00]"
                  >
                    <option value="TODOS">Todos os status</option>
                    <option value="NOVO">Novo</option>
                    <option value="ACEITO">Aceito</option>
                    <option value="PRONTO">Pronto</option>
                    <option value="EM_ENTREGA">Em entrega</option>
                    <option value="ENTREGUE">Entregue</option>
                    <option value="CANCELADO">Cancelado</option>
                    <option value="DEVOLVIDO">Devolvido</option>
                  </select>
                </div>
              </div>

              <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100">
                {filteredPedidos.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500">
                    Nenhum pedido encontrado.
                  </div>
                ) : (
                  filteredPedidos.slice(0, 150).map((p) => {
                    const loja = lojasById.get(p.lojaId);
                    const ent = p.entregadorId
                      ? entregadoresById.get(p.entregadorId)
                      : undefined;
                    const canAdmFinish = !['ENTREGUE', 'CANCELADO', 'DEVOLVIDO'].includes(
                      p.status
                    );
                    return (
                      <div
                        key={p.id}
                        className="p-4 hover:bg-[#FFF8F3] transition-colors flex flex-wrap items-center justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => openPedidoDetail(p.id)}
                          className="min-w-0 flex-1 text-left space-y-1 cursor-pointer"
                        >
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-mono-num font-extrabold text-slate-900 text-sm">
                              Pedido #{p.id}
                            </span>
                            <span
                              className={`font-extrabold ${
                                p.status === 'ENTREGUE'
                                  ? 'text-emerald-700'
                                  : p.status === 'CANCELADO' || p.status === 'DEVOLVIDO'
                                  ? 'text-red-600'
                                  : 'text-[#FF6A00]'
                              }`}
                            >
                              · {formatOrderStatusLabel(p.status, p)}
                            </span>
                            <span className="text-slate-400 font-mono-num">
                              · {formatDateTime(p.createdAt)}
                            </span>
                            {getPedidoAdmFinalizacaoInfo(p, data.registros).finalizadoPorAdm && (
                              <span className="px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-[10px] font-extrabold text-amber-900">
                                Finalizado pelo ADM
                              </span>
                            )}
                            {(mensagensCountByPedidoId.get(p.id) ?? 0) > 0 && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF0E6] border border-orange-200 text-[10px] font-extrabold text-[#FF6A00]">
                                <MessageCircle className="w-3 h-3" />
                                {mensagensCountByPedidoId.get(p.id)}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-700 truncate">
                            <strong>{loja?.nome || `Loja #${p.lojaId}`}</strong> · Cliente:{' '}
                            {p.clienteNome}
                            {ent ? ` · Entregador: ${ent.nome}` : ''}
                          </p>
                          <p className="text-xs font-mono-num text-slate-600">
                            Total:{' '}
                            <strong className="text-slate-900">
                              {formatBRL(p.valorTotal)}
                            </strong>{' '}
                            · BTM: <strong className="text-[#FF6A00]">{formatBRL(p.valorApp)}</strong>{' '}
                            · Loja: {formatBRL(p.valorLoja)}
                          </p>
                        </button>

                        <div className="flex items-center gap-2 shrink-0">
                          {canAdmFinish && (
                            <button
                              type="button"
                              disabled={isWorking}
                              onClick={() =>
                                void runAdmCall(
                                  () =>
                                    apiFetch(`/api/pedidos/${p.id}/adm-finalizar`, {
                                      method: 'POST',
                                      body: JSON.stringify({ admNome }),
                                    }),
                                  `Pedido #${p.id} finalizado pelo ADM (${admNome}) e registrado!`
                                )
                              }
                              className="h-9 px-3 rounded-xl border border-orange-200 text-[#FF6A00] hover:bg-orange-50 text-xs font-extrabold cursor-pointer"
                            >
                              Finalizar
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => openPedidoDetail(p.id)}
                            className="h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>Abrir</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </>
      )}

      {/* ==================== MODAL: EDITAR / DAR / ZERAR SALDO (COM CONFIRMAÇÃO OBRIGATÓRIA) ==================== */}
      {saldoModal && (
        <div
          className="fixed inset-0 z-50 bg-black/55 flex items-end sm:items-center justify-center p-2 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-xl border border-orange-200 apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <h3 className="text-base font-extrabold">
                  {saldoModal.operacao === 'DAR'
                    ? 'Dar Saldo'
                    : saldoModal.operacao === 'ZERAR'
                    ? 'Zerar Saldo'
                    : 'Editar Saldo'}
                </h3>
                <p className="text-xs text-white/90 truncate">{saldoModal.alvoNome}</p>
              </div>
              <button
                type="button"
                onClick={() => setSaldoModal(null)}
                className="w-9 h-9 sm:w-8 sm:h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!saldoConfirmStep ? (
              <form onSubmit={handleProceedSaldoConfirm} className="p-4 sm:p-5 space-y-4 overflow-y-auto apk-modal-scroll">
                <div className="rounded-xl bg-[#FFF8F3] border border-orange-100 p-3 flex items-center justify-between text-xs">
                  <span className="text-slate-600 font-semibold">Saldo atual:</span>
                  <span className="text-base font-extrabold font-mono-num text-[#FF6A00]">
                    {formatBRL(fromCents(saldoModal.saldoAtualCents))}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {saldoModal.operacao === 'DAR'
                      ? 'Valor para adicionar (R$) *'
                      : 'Novo saldo total (R$) *'}
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    required
                    autoFocus
                    value={saldoValorInput}
                    onChange={(e) => setSaldoValorInput(e.target.value)}
                    placeholder="Ex: 25,00"
                    className="w-full h-11 px-3.5 rounded-xl border border-orange-200 text-base font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Motivo / Observação (fica registrado no Extrato)
                  </label>
                  <input
                    type="text"
                    value={saldoMotivoInput}
                    onChange={(e) => setSaldoMotivoInput(e.target.value)}
                    placeholder="Ex: Estorno de atendimento, bonificação..."
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setSaldoModal(null)}
                    className="h-10 px-4 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer"
                  >
                    Continuar para Confirmação
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-4 sm:p-5 space-y-4 overflow-y-auto apk-modal-scroll">
                <div className="rounded-xl bg-amber-50 border border-amber-300 p-4 space-y-2">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-sm font-extrabold text-slate-900 leading-snug">
                      {saldoModal.operacao === 'DAR'
                        ? `Tem certeza que quer dar ${formatBRL(saldoPreviewNum)} para ${saldoModal.alvoNome}?`
                        : saldoModal.operacao === 'ZERAR'
                        ? `Tem certeza que quer zerar o saldo de ${saldoModal.alvoNome}?`
                        : `Tem certeza que quer alterar o saldo de ${saldoModal.alvoNome} para ${formatBRL(saldoPreviewNum)}?`}
                    </p>
                  </div>
                  <div className="text-xs text-slate-700 font-mono-num pt-1 space-y-1">
                    <p>
                      Saldo antes: <strong>{formatBRL(fromCents(saldoModal.saldoAtualCents))}</strong>
                    </p>
                    <p>
                      Saldo depois:{' '}
                      <strong className="text-[#FF6A00]">
                        {formatBRL(fromCents(saldoNovoCents))}
                      </strong>
                    </p>
                    <p className="font-sans text-[11px] text-slate-500">
                      Será registrado como feito por <strong>{admNome}</strong> agora (data e hora atuais).
                    </p>
                  </div>
                </div>

                {saldoModal.operacao === 'ZERAR' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Motivo (opcional)
                    </label>
                    <input
                      type="text"
                      value={saldoMotivoInput}
                      onChange={(e) => setSaldoMotivoInput(e.target.value)}
                      placeholder="Ex: Acerto manual de conta..."
                      className="w-full h-10 px-3 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>
                )}

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    disabled={saldoBusy}
                    onClick={() =>
                      saldoModal.operacao === 'ZERAR'
                        ? setSaldoModal(null)
                        : setSaldoConfirmStep(false)
                    }
                    className="h-10 px-4 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    Voltar
                  </button>
                  <button
                    type="button"
                    disabled={saldoBusy}
                    onClick={() => void handleExecuteSaldoAction()}
                    className="h-10 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer"
                  >
                    {saldoBusy ? 'Salvando...' : 'Sim, confirmar'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== MODAL: PAGAR LOJA / ENTREGADOR ==================== */}
      {payModal && (
        <div
          className="fixed inset-0 z-50 bg-black/55 flex items-end sm:items-center justify-center p-2 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-xl border border-orange-200 apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <h3 className="text-base font-extrabold">
                  {payModal.tipo === 'LOJA' ? 'Pagar Loja' : 'Pagar Entregador'}
                </h3>
                <p className="text-xs text-white/90 truncate">{payModal.nome}</p>
              </div>
              <button
                type="button"
                onClick={() => setPayModal(null)}
                className="w-9 h-9 sm:w-8 sm:h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 overflow-y-auto apk-modal-scroll">
              <div className="rounded-xl bg-[#FFF8F3] border border-orange-200 p-3.5 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-600">Chave Pix:</span>
                  {payModal.pix ? (
                    <button
                      type="button"
                      onClick={() => void handleCopyPayPix(payModal.pix)}
                      className="h-7 px-2.5 rounded-lg bg-[#FF6A00] text-white font-extrabold inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedPix ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedPix ? 'Copiado' : 'Copiar'}
                    </button>
                  ) : null}
                </div>
                <p className="font-mono-num font-extrabold text-slate-900 break-all">
                  {payModal.pix || 'Pix: Não cadastrado'}
                </p>
                <p className="text-[11px] text-amber-800 font-semibold">
                  {payModal.tipo === 'LOJA'
                    ? 'Pix só será pago para titular com nome da loja'
                    : 'Pix só será pago para titular no nome do entregador'}
                </p>
              </div>

              {!payConfirmStep ? (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Valor a pagar (máx {formatBRL(fromCents(payModal.saldoReceberCents))})
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={payValorInput}
                      onChange={(e) => setPayValorInput(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl border border-orange-200 text-base font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      PIN de 4 dígitos do Caixa *
                    </label>
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      value={payPinInput}
                      onChange={(e) =>
                        setPayPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))
                      }
                      placeholder="••••"
                      className="w-full h-11 px-3.5 rounded-xl border border-orange-200 text-base font-mono-num font-extrabold tracking-widest focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setPayModal(null)}
                      className="h-10 px-4 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (payPinInput.replace(/\D/g, '').length !== 4) {
                          onNotify('err', 'Digite o PIN de 4 dígitos do Caixa para continuar.');
                          return;
                        }
                        setPayConfirmStep(true);
                      }}
                      className="h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer"
                    >
                      Continuar
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="rounded-xl bg-amber-50 border border-amber-300 p-3.5 text-sm font-extrabold text-slate-900">
                    Tem certeza que quer registrar o pagamento de{' '}
                    {formatBRL(formatMoneyInputValue(payValorInput) || 0)} para {payModal.nome}?
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      disabled={payBusy}
                      onClick={() => setPayConfirmStep(false)}
                      className="h-10 px-4 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      Voltar
                    </button>
                    <button
                      type="button"
                      disabled={payBusy}
                      onClick={() => void handleExecutePayAction()}
                      className="h-10 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                    >
                      {payBusy ? 'Pagando...' : 'Sim, confirmar pagamento'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL: CONFIRMAR BLOQUEIO ==================== */}
      {blockModal && (
        <div
          className="fixed inset-0 z-50 bg-black/55 flex items-end sm:items-center justify-center p-2 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-xl border border-orange-200 apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between shrink-0">
              <h3 className="text-base font-extrabold">
                {blockModal.currentlyBlocked ? 'Desbloquear cadastro' : 'Bloquear cadastro'}
              </h3>
              <button
                type="button"
                onClick={() => setBlockModal(null)}
                className="w-9 h-9 sm:w-8 sm:h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-5 space-y-4 overflow-y-auto apk-modal-scroll">
              <p className="text-sm font-bold text-slate-800">
                Tem certeza que quer{' '}
                {blockModal.currentlyBlocked ? 'desbloquear' : 'bloquear'}{' '}
                <strong className="text-[#FF6A00]">{blockModal.nome}</strong>?
              </p>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  disabled={blockBusy}
                  onClick={() => setBlockModal(null)}
                  className="h-10 px-4 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  disabled={blockBusy}
                  onClick={() => void handleExecuteBlock()}
                  className={`h-10 px-5 rounded-xl text-white text-xs font-extrabold cursor-pointer ${
                    blockModal.currentlyBlocked
                      ? 'bg-emerald-600 hover:bg-emerald-700'
                      : 'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  {blockBusy ? 'Salvando...' : 'Sim, confirmar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
