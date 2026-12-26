import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Gift,
  Loader2,
  MapPin,
  Phone,
  Search,
  Store,
  Trash2,
  User,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  formatBRL,
  fromCents,
  toCents,
  type BootstrapData,
  type Cliente,
  type Loja,
  type MenuItem,
  type Pedido,
} from '../../types/btm.ts';
import { isLojaOnlineAndOpen } from '../../lib/loja-presence.ts';
import { ClienteAvatar } from '../ClienteAvatar.tsx';

interface AdmBrindesTabProps {
  data: BootstrapData;
  admNome: string;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  onRefreshBootstrap: () => Promise<void>;
  onNotify: (type: 'ok' | 'err', text: string) => void;
}

interface BrindeCalcResult {
  subtotal: number;
  taxaEntrega: number;
  custoTotalBtm: number;
  distanciaKm: number;
  foraAreaEntrega: boolean;
  maxAllowedKm: number;
  isOwnDriver: boolean;
  lojaAberta: boolean;
  produtoDisponivel: boolean;
  mesAtualGasto: number;
  mesAtualGastoCents: number;
}

function onlyDigits(v: string | null | undefined): string {
  return String(v ?? '').replace(/\D/g, '');
}

function normText(v: string | null | undefined): string {
  return String(v ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

function getMonthKey(isoOrDate?: string | Date | null): string {
  const d =
    isoOrDate instanceof Date
      ? isoOrDate
      : new Date(isoOrDate || Date.now());
  if (Number.isNaN(d.getTime())) {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function formatMonthLabel(monthKey: string): string {
  if (monthKey === 'TODOS') return 'Todos os meses';
  const [y, m] = monthKey.split('-');
  const date = new Date(Number(y), Number(m) - 1, 1);
  if (Number.isNaN(date.getTime())) return monthKey;
  return date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
}

function formatDateTimePt(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getBrindeCostCents(p: Pedido): number {
  const saved = toCents(p.brindeCustoBtm);
  if (saved > 0) return saved;
  return Math.max(0, toCents(p.subtotal)) + Math.max(0, toCents(p.taxaEntrega));
}

function getBrindeStatusBadge(status: Pedido['status']): {
  label: string;
  className: string;
} {
  switch (status) {
    case 'NOVO':
      return {
        label: 'Aguardando loja aceitar',
        className: 'bg-amber-50 text-amber-800 border-amber-200',
      };
    case 'ACEITO':
      return {
        label: 'Em preparo',
        className: 'bg-sky-50 text-sky-800 border-sky-200',
      };
    case 'PRONTO':
    case 'AGUARDANDO_ENTREGADOR':
      return {
        label: 'Pronto / Chamando entregador',
        className: 'bg-orange-50 text-[#C24A00] border-orange-200',
      };
    case 'EM_ENTREGA':
      return {
        label: 'Em entrega',
        className: 'bg-indigo-50 text-indigo-800 border-indigo-200',
      };
    case 'ENTREGUE':
      return {
        label: 'Entregue',
        className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      };
    case 'DEVOLVIDO':
      return {
        label: 'Cliente ausente · Devolvido à loja',
        className: 'bg-amber-100 text-amber-900 border-amber-300',
      };
    case 'NAO_DEVOLVIDO':
      return {
        label: 'Cliente ausente · Não devolvido',
        className: 'bg-red-50 text-red-700 border-red-200',
      };
    case 'CANCELADO':
      return {
        label: 'Cancelado / Recusado',
        className: 'bg-slate-100 text-slate-600 border-slate-300',
      };
    default:
      return {
        label: status,
        className: 'bg-slate-100 text-slate-700 border-slate-200',
      };
  }
}

export const AdmBrindesTab: React.FC<AdmBrindesTabProps> = ({
  data,
  admNome,
  apiFetch,
  onRefreshBootstrap,
  onNotify,
}) => {
  const [clientSearch, setClientSearch] = useState('');
  const [selectedClienteId, setSelectedClienteId] = useState<number | null>(null);
  const [selectedLojaId, setSelectedLojaId] = useState<number | null>(null);
  const [selectedProdutoId, setSelectedProdutoId] = useState<string>('');
  const [quantidade, setQuantidade] = useState<number>(1);
  const [observacao, setObservacao] = useState('');

  const [calcResult, setCalcResult] = useState<BrindeCalcResult | null>(null);
  const [calcLoading, setCalcLoading] = useState(false);
  const [calcError, setCalcError] = useState<string | null>(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const sendLockRef = useRef(false);
  const requestIdRef = useRef<string>('');

  const currentMonthKey = useMemo(() => getMonthKey(new Date()), []);
  const [monthFilter, setMonthFilter] = useState<string>(currentMonthKey);

  const [cancelTarget, setCancelTarget] = useState<Pedido | null>(null);
  const [cancelBusy, setCancelBusy] = useState(false);
  const [photoLightbox, setPhotoLightbox] = useState<{
    title: string;
    src: string;
    subtitle?: string;
  } | null>(null);

  const selectedCliente = useMemo<Cliente | null>(
    () => data.clientes.find((c) => c.id === selectedClienteId) ?? null,
    [data.clientes, selectedClienteId]
  );

  const clienteHasAddress = Boolean(
    selectedCliente && String(selectedCliente.enderecoPadrao || '').trim().length > 0
  );

  const matchedClientes = useMemo(() => {
    const q = clientSearch.trim();
    const qNorm = normText(q);
    const qDigits = onlyDigits(q);
    return data.clientes
      .filter((c) => {
        if (!q) return true;
        if (qDigits.length >= 2 && onlyDigits(c.cpf).includes(qDigits)) return true;
        if (qDigits.length >= 2 && onlyDigits(c.telefone).includes(qDigits)) return true;
        return normText(c.nome).includes(qNorm);
      })
      .slice(0, 20);
  }, [data.clientes, clientSearch]);

  const openLojas = useMemo<Loja[]>(
    () => data.lojas.filter((l) => isLojaOnlineAndOpen(l)),
    [data.lojas]
  );

  const selectedLoja = useMemo<Loja | null>(
    () => openLojas.find((l) => l.id === selectedLojaId) ?? null,
    [openLojas, selectedLojaId]
  );

  const availableProdutos = useMemo<MenuItem[]>(() => {
    if (!selectedLoja) return [];
    const menu = Array.isArray(selectedLoja.cardapio) ? selectedLoja.cardapio : [];
    return menu.filter((m) => !m.pausado && Number(m.preco) > 0);
  }, [selectedLoja]);

  const selectedProduto = useMemo<MenuItem | null>(
    () => availableProdutos.find((p) => String(p.id) === selectedProdutoId) ?? null,
    [availableProdutos, selectedProdutoId]
  );

  // Reset produto when loja changes
  useEffect(() => {
    if (!selectedLoja) {
      setSelectedProdutoId('');
      return;
    }
    if (!availableProdutos.some((p) => String(p.id) === selectedProdutoId)) {
      setSelectedProdutoId('');
    }
  }, [selectedLoja, availableProdutos, selectedProdutoId]);

  // All brinde orders
  const brindeOrders = useMemo(
    () =>
      data.pedidos
        .filter((p) => Boolean(p.isBrindeBtm))
        .sort((a, b) => Date.parse(b.createdAt || '') - Date.parse(a.createdAt || '')),
    [data.pedidos]
  );

  const monthOptions = useMemo(() => {
    const set = new Set<string>([currentMonthKey]);
    for (const p of brindeOrders) {
      set.add(getMonthKey(p.createdAt));
    }
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [brindeOrders, currentMonthKey]);

  const filteredBrindes = useMemo(() => {
    if (monthFilter === 'TODOS') return brindeOrders;
    return brindeOrders.filter((p) => getMonthKey(p.createdAt) === monthFilter);
  }, [brindeOrders, monthFilter]);

  const currentMonthSpentCents = useMemo(() => {
    return brindeOrders.reduce((sum, p) => {
      if (
        p.status === 'CANCELADO' ||
        p.status === 'DEVOLVIDO' ||
        p.status === 'NAO_DEVOLVIDO'
      ) {
        return sum;
      }
      if (getMonthKey(p.createdAt) !== currentMonthKey) return sum;
      return sum + getBrindeCostCents(p);
    }, 0);
  }, [brindeOrders, currentMonthKey]);

  const filteredSpentCents = useMemo(() => {
    return filteredBrindes.reduce((sum, p) => {
      if (
        p.status === 'CANCELADO' ||
        p.status === 'DEVOLVIDO' ||
        p.status === 'NAO_DEVOLVIDO'
      ) {
        return sum;
      }
      return sum + getBrindeCostCents(p);
    }, 0);
  }, [filteredBrindes]);

  // Recalculate cost whenever cliente, loja, produto, or quantidade changes
  useEffect(() => {
    if (!selectedCliente || !clienteHasAddress || !selectedLoja || !selectedProduto) {
      setCalcResult(null);
      setCalcError(null);
      return;
    }

    let cancelled = false;
    setCalcLoading(true);
    setCalcError(null);

    apiFetch<BrindeCalcResult>('/api/adm/brindes/calcular', {
      method: 'POST',
      body: JSON.stringify({
        clienteId: selectedCliente.id,
        lojaId: selectedLoja.id,
        produtoId: String(selectedProduto.id),
        produtoNome: selectedProduto.nome,
        quantidade,
      }),
    })
      .then((res) => {
        if (!cancelled) {
          setCalcResult(res);
          setCalcError(
            res.foraAreaEntrega
              ? `Endereço do cliente está fora da área de entrega desta loja (limite ${res.maxAllowedKm} km).`
              : null
          );
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setCalcResult(null);
          setCalcError(
            err instanceof Error
              ? err.message
              : 'Não foi possível calcular o custo deste brinde.'
          );
        }
      })
      .finally(() => {
        if (!cancelled) setCalcLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [
    apiFetch,
    selectedCliente,
    clienteHasAddress,
    selectedLoja,
    selectedProduto,
    quantidade,
  ]);

  const canOpenConfirm = Boolean(
    selectedCliente &&
      clienteHasAddress &&
      selectedLoja &&
      selectedProduto &&
      calcResult &&
      !calcLoading &&
      !calcError &&
      !calcResult.foraAreaEntrega &&
      calcResult.lojaAberta &&
      calcResult.produtoDisponivel &&
      !sending
  );

  const handleOpenConfirm = () => {
    if (!canOpenConfirm) return;
    requestIdRef.current = `brinde-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    setConfirmOpen(true);
  };

  const handleConfirmSendBrinde = async () => {
    if (!selectedCliente || !selectedLoja || !selectedProduto || !calcResult) return;
    if (sendLockRef.current || sending) return;

    // Re-check locally before request
    const latestLoja = data.lojas.find((l) => l.id === selectedLoja.id);
    if (!latestLoja || !isLojaOnlineAndOpen(latestLoja)) {
      setConfirmOpen(false);
      setCalcError('Esta loja fechou ou ficou indisponível. Escolha outra loja aberta.');
      onNotify('err', 'Esta loja fechou antes de confirmar. Nenhum brinde foi criado.');
      return;
    }
    const latestProd = (latestLoja.cardapio || []).find(
      (m) => String(m.id) === String(selectedProduto.id)
    );
    if (!latestProd || latestProd.pausado) {
      setConfirmOpen(false);
      setCalcError('Este produto acabou ou foi pausado na loja.');
      onNotify('err', 'O produto ficou indisponível antes de confirmar. Nenhum brinde foi criado.');
      return;
    }

    sendLockRef.current = true;
    setSending(true);
    try {
      const created = await apiFetch<Pedido>('/api/adm/brindes', {
        method: 'POST',
        body: JSON.stringify({
          clienteId: selectedCliente.id,
          lojaId: selectedLoja.id,
          produtoId: String(selectedProduto.id),
          produtoNome: selectedProduto.nome,
          quantidade,
          observacao: observacao.trim(),
          admNome,
          clientRequestId: requestIdRef.current,
        }),
      });
      setConfirmOpen(false);
      setSelectedProdutoId('');
      setQuantidade(1);
      setObservacao('');
      setCalcResult(null);
      setSelectedClienteId(null);
      setSelectedLojaId(null);
      setClientSearch('');
      setMonthFilter(currentMonthKey);
      await onRefreshBootstrap();
      onNotify(
        'ok',
        `Brinde #${created.id} enviado para ${selectedCliente.nome}! A loja já foi avisada.`
      );
    } catch (err: unknown) {
      setConfirmOpen(false);
      const msg =
        err instanceof Error
          ? err.message
          : 'Não foi possível enviar o brinde agora.';
      setCalcError(msg);
      onNotify('err', msg);
    } finally {
      setSending(false);
      sendLockRef.current = false;
    }
  };

  const handleConfirmCancelBrinde = async () => {
    if (!cancelTarget || cancelBusy) return;
    setCancelBusy(true);
    try {
      await apiFetch(`/api/pedidos/${cancelTarget.id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'CANCELADO', origem: 'ADM' }),
      });
      setCancelTarget(null);
      await onRefreshBootstrap();
      onNotify(
        'ok',
        `Brinde #${cancelTarget.id} cancelado e removido do total de gastos do mês.`
      );
    } catch (err: unknown) {
      onNotify(
        'err',
        err instanceof Error ? err.message : 'Erro ao cancelar brinde.'
      );
    } finally {
      setCancelBusy(false);
    }
  };

  const lojaMap = useMemo(() => {
    const map = new Map<number, Loja>();
    for (const l of data.lojas) map.set(l.id, l);
    return map;
  }, [data.lojas]);

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="rounded-3xl bg-gradient-to-r from-[#FF6A00] via-[#FF7A1A] to-[#EA580C] p-5 sm:p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
            <Gift className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-black leading-tight">
              Enviar Brinde
            </h1>
            <p className="text-xs sm:text-sm text-white/90 mt-0.5">
              O BTM Food paga tudo (despesa de marketing). Cliente paga R$ 0,00, loja e entregador recebem integralmente.
            </p>
          </div>
        </div>
        <div className="bg-white/15 border border-white/25 rounded-2xl px-4 py-2.5 shrink-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-white/85">
            Gasto com brindes neste mês
          </p>
          <p className="text-xl sm:text-2xl font-black font-mono-num">
            {formatBRL(fromCents(currentMonthSpentCents))}
          </p>
        </div>
      </div>

      {/* Formulário de envio */}
      <div className="bg-white border border-[#FFD6BA] rounded-3xl p-4 sm:p-6 shadow-xs space-y-5">
        <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
          <Gift className="w-4 h-4 text-[#FF6A00]" />
          Novo Brinde Pago pelo BTM
        </h2>

        {/* 1. Escolher Cliente */}
        <div className="space-y-3">
          <label className="text-xs font-extrabold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#FF6A00]" />
            1. Buscar e selecionar o cliente (nome ou CPF)
          </label>

          {selectedCliente ? (
            <div className="rounded-2xl border-2 border-[#FF6A00] bg-[#FFF8F3] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <ClienteAvatar
                  src={selectedCliente.fotoUrl}
                  name={selectedCliente.nome}
                  size="md"
                  shape="circle"
                  ring="orange"
                />
                <div className="min-w-0 space-y-0.5 text-xs">
                  <p className="text-sm font-black text-slate-900 truncate">
                    {selectedCliente.nome}
                  </p>
                  <p className="text-slate-600 font-mono-num flex flex-wrap items-center gap-x-3 gap-y-0.5">
                    <span>CPF: {selectedCliente.cpf || 'Não informado'}</span>
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3 h-3 text-[#FF6A00]" />
                      {selectedCliente.telefone || 'Sem telefone'}
                    </span>
                  </p>
                  {clienteHasAddress ? (
                    <p className="text-slate-700 font-semibold flex items-start gap-1 pt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{selectedCliente.enderecoPadrao}</span>
                    </p>
                  ) : (
                    <p className="text-red-700 font-extrabold flex items-center gap-1.5 pt-1 bg-red-50 border border-red-200 rounded-xl px-2.5 py-1.5 w-fit">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      Cliente sem endereço de entrega.
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedClienteId(null);
                  setCalcResult(null);
                  setCalcError(null);
                }}
                className="h-9 px-3 rounded-xl bg-white border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold hover:bg-[#FFF0E6] shrink-0 cursor-pointer"
              >
                Trocar cliente
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={clientSearch}
                  onChange={(e) => setClientSearch(e.target.value)}
                  placeholder="Digite o nome ou CPF do cliente..."
                  className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-300 focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 text-sm outline-none"
                />
              </div>
              <div className="max-h-60 overflow-y-auto divide-y divide-orange-100 rounded-2xl border border-slate-200 bg-white">
                {matchedClientes.length === 0 ? (
                  <p className="p-4 text-xs text-slate-500 text-center">
                    Nenhum cliente encontrado para essa busca.
                  </p>
                ) : (
                  matchedClientes.map((cli) => {
                    const hasAddr = Boolean(String(cli.enderecoPadrao || '').trim());
                    return (
                      <button
                        key={cli.id}
                        type="button"
                        onClick={() => setSelectedClienteId(cli.id)}
                        className="w-full p-3 hover:bg-[#FFF8F3] text-left flex items-center gap-3 transition-colors cursor-pointer"
                      >
                        <ClienteAvatar
                          src={cli.fotoUrl}
                          name={cli.nome}
                          size="sm"
                          shape="circle"
                          ring="orange"
                        />
                        <div className="min-w-0 flex-1 text-xs">
                          <p className="font-extrabold text-slate-900 truncate">
                            {cli.nome}
                          </p>
                          <p className="text-slate-500 truncate font-mono-num">
                            {cli.cpf || 'Sem CPF'} · {cli.telefone || 'Sem tel'}
                          </p>
                          <p
                            className={`truncate text-[11px] font-semibold ${
                              hasAddr ? 'text-slate-600' : 'text-red-600'
                            }`}
                          >
                            {hasAddr
                              ? cli.enderecoPadrao
                              : 'Cliente sem endereço de entrega.'}
                          </p>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* 2. Escolher Loja Aberta e Produto Disponível */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="sm:col-span-2 space-y-1.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
              <Store className="w-3.5 h-3.5 text-[#FF6A00]" />
              2. Loja aberta ({openLojas.length})
            </label>
            <select
              value={selectedLojaId ?? ''}
              onChange={(e) => setSelectedLojaId(e.target.value ? Number(e.target.value) : null)}
              disabled={!clienteHasAddress}
              className="w-full h-11 px-3 rounded-xl border border-slate-300 focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 text-sm bg-white outline-none disabled:bg-slate-100 disabled:text-slate-400"
            >
              <option value="">
                {openLojas.length === 0
                  ? 'Nenhuma loja aberta no momento'
                  : 'Selecione uma loja aberta...'}
              </option>
              {openLojas.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.nome} {l.cidade ? `(${l.cidade})` : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-1 space-y-1.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              Produto disponível
            </label>
            <select
              value={selectedProdutoId}
              onChange={(e) => setSelectedProdutoId(e.target.value)}
              disabled={!selectedLoja || availableProdutos.length === 0}
              className="w-full h-11 px-3 rounded-xl border border-slate-300 focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 text-sm bg-white outline-none disabled:bg-slate-100 disabled:text-slate-400"
            >
              <option value="">
                {!selectedLoja
                  ? 'Escolha a loja primeiro'
                  : availableProdutos.length === 0
                  ? 'Sem produtos disponíveis'
                  : 'Selecione o produto...'}
              </option>
              {availableProdutos.map((prod) => (
                <option key={prod.id} value={String(prod.id)}>
                  {prod.nome} — {formatBRL(prod.preco)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              Quantidade
            </label>
            <input
              type="number"
              min={1}
              max={20}
              value={quantidade}
              onChange={(e) =>
                setQuantidade(Math.min(20, Math.max(1, Number(e.target.value) || 1)))
              }
              disabled={!selectedProduto}
              className="w-full h-11 px-3 rounded-xl border border-slate-300 focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 text-sm font-mono-num bg-white outline-none disabled:bg-slate-100 disabled:text-slate-400"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
            Observação interna / motivo (opcional)
          </label>
          <input
            type="text"
            maxLength={300}
            value={observacao}
            onChange={(e) => setObservacao(e.target.value)}
            placeholder="Ex: Cliente fiel do mês, cortesia por atraso anterior..."
            className="w-full h-10 px-3 rounded-xl border border-slate-300 focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 text-sm outline-none"
          />
        </div>

        {/* Erros de validação */}
        {calcError && (
          <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-bold text-red-700 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{calcError}</span>
          </div>
        )}

        {/* Resumo do Custo pro BTM */}
        {(calcLoading || calcResult) && (
          <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-4 space-y-3">
            {calcLoading ? (
              <div className="flex items-center gap-2 text-xs font-bold text-[#C24A00]">
                <Loader2 className="w-4 h-4 animate-spin" />
                Calculando custo total do brinde para o BTM...
              </div>
            ) : (
              calcResult && (
                <>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                    <div className="bg-white rounded-xl p-3 border border-orange-100">
                      <p className="text-[10px] font-bold uppercase text-slate-500">
                        Produto ({quantidade}x)
                      </p>
                      <p className="text-base font-black font-mono-num text-slate-900 mt-0.5">
                        {formatBRL(calcResult.subtotal)}
                      </p>
                    </div>
                    <div className="bg-white rounded-xl p-3 border border-orange-100">
                      <p className="text-[10px] font-bold uppercase text-slate-500">
                        Taxa de entrega ({calcResult.distanciaKm.toFixed(1)} km)
                      </p>
                      <p className="text-base font-black font-mono-num text-slate-900 mt-0.5">
                        {formatBRL(calcResult.taxaEntrega)}
                      </p>
                    </div>
                    <div className="bg-[#FF6A00] text-white rounded-xl p-3 shadow-xs">
                      <p className="text-[10px] font-bold uppercase text-white/85">
                        Custo total pro BTM
                      </p>
                      <p className="text-base font-black font-mono-num mt-0.5">
                        {formatBRL(calcResult.custoTotalBtm)}
                      </p>
                    </div>
                    <div className="bg-white rounded-xl p-3 border border-orange-100">
                      <p className="text-[10px] font-bold uppercase text-slate-500">
                        Já gasto neste mês
                      </p>
                      <p className="text-base font-black font-mono-num text-[#C24A00] mt-0.5">
                        {formatBRL(calcResult.mesAtualGasto)}
                      </p>
                    </div>
                  </div>
                  <p className="text-[11px] font-semibold text-slate-600">
                    Despesa de marketing · Não conta como venda nem como lucro. Cliente paga <strong>R$ 0,00</strong>.{' '}
                    {calcResult.isOwnDriver
                      ? 'Loja com entrega própria recebe produto + entrega integralmente.'
                      : 'Loja recebe 100% do produto e entregador recebe 100% da taxa de entrega.'}
                  </p>
                </>
              )
            )}
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="button"
            disabled={!canOpenConfirm}
            onClick={handleOpenConfirm}
            className="min-h-[46px] px-6 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-black inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Gift className="w-4 h-4" />
            Revisar e Enviar Brinde
          </button>
        </div>
      </div>

      {/* Histórico Completo de Brindes */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs">
        <div className="p-4 sm:p-5 border-b border-orange-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-black text-slate-900">
              Histórico de Brindes (Despesas de Marketing)
            </h2>
            <p className="text-xs text-slate-500">
              {filteredBrindes.length} brinde(s) · Total no filtro (exceto cancelados):{' '}
              <strong className="font-mono-num text-[#C24A00]">
                {formatBRL(fromCents(filteredSpentCents))}
              </strong>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#FF6A00] shrink-0" />
            <select
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
              className="h-9 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs font-extrabold text-slate-800 outline-none"
            >
              {monthOptions.map((mk) => (
                <option key={mk} value={mk}>
                  {formatMonthLabel(mk)}
                </option>
              ))}
              <option value="TODOS">Todos os meses</option>
            </select>
          </div>
        </div>

        {filteredBrindes.length === 0 ? (
          <div className="p-10 text-center space-y-1.5">
            <Gift className="w-8 h-8 text-orange-200 mx-auto" />
            <p className="text-xs font-bold text-slate-700">
              Nenhum brinde registrado neste período.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-orange-50">
            {filteredBrindes.map((p) => {
              const loja = lojaMap.get(p.lojaId);
              const costCents = getBrindeCostCents(p);
              const badge = getBrindeStatusBadge(p.status);
              const itemSummary = (p.itens || [])
                .map((it) => `${it.qtd}x ${it.nome}`)
                .join(', ');
              const canCancel = p.status === 'NOVO';
              return (
                <div
                  key={p.id}
                  className="p-4 hover:bg-[#FFFDFB] flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0 flex-1 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-num font-black text-[#FF6A00]">
                        Brinde #{p.id}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {formatDateTimePt(p.createdAt)}
                      </span>
                    </div>
                    <p className="text-slate-900 font-bold">
                      Cliente: {p.clienteNome} · Loja: {loja?.nome || `#${p.lojaId}`}
                    </p>
                    <p className="text-slate-700">
                      Produto: <strong>{itemSummary || '—'}</strong> · Enviado por:{' '}
                      <strong>{p.brindeEnviadoPor || 'Admin'}</strong>
                    </p>
                    {p.brindeObservacao && (
                      <p className="text-[11px] text-slate-500 italic">
                        Obs: {p.brindeObservacao}
                      </p>
                    )}
                    {p.brindeFotoEntregaEm && (
                      <p className="text-[11px] text-emerald-700 font-semibold">
                        Entregue com foto em {formatDateTimePt(p.brindeFotoEntregaEm)}
                        {p.brindeEntregaLat != null && p.brindeEntregaLng != null
                          ? ` · GPS (${p.brindeEntregaLat.toFixed(5)}, ${p.brindeEntregaLng.toFixed(5)})`
                          : ''}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <div className="text-right">
                      <p className="text-[10px] font-bold uppercase text-slate-500">
                        Custo BTM
                      </p>
                      <p
                        className={`text-sm font-black font-mono-num ${
                          p.status === 'CANCELADO' ||
                          p.status === 'DEVOLVIDO' ||
                          p.status === 'NAO_DEVOLVIDO'
                            ? 'text-slate-400 line-through'
                            : 'text-[#C24A00]'
                        }`}
                      >
                        {formatBRL(fromCents(costCents))}
                      </p>
                      {(p.status === 'CANCELADO' ||
                        p.status === 'DEVOLVIDO' ||
                        p.status === 'NAO_DEVOLVIDO') && (
                        <p className="text-[10px] font-semibold text-slate-500">
                          Fora do total do mês
                        </p>
                      )}
                    </div>

                    {p.brindeFotoEntrega && (
                      <button
                        type="button"
                        onClick={() =>
                          setPhotoLightbox({
                            title: `Comprovante de entrega · Brinde #${p.id}`,
                            src: p.brindeFotoEntrega!,
                            subtitle: `${p.clienteNome} · ${formatDateTimePt(p.brindeFotoEntregaEm || p.entregueEm)}`,
                          })
                        }
                        className="relative w-12 h-12 rounded-xl overflow-hidden border-2 border-emerald-400 shrink-0 cursor-pointer group"
                        title="Ver foto da entrega"
                      >
                        <img
                          src={p.brindeFotoEntrega}
                          alt="Foto da entrega do brinde"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <ZoomIn className="w-4 h-4 text-white" />
                        </span>
                      </button>
                    )}

                    {canCancel && (
                      <button
                        type="button"
                        onClick={() => setCancelTarget(p)}
                        className="h-9 px-3 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Cancelar brinde
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal de Confirmação de Envio */}
      {confirmOpen && selectedCliente && selectedLoja && selectedProduto && calcResult && (
        <div
          className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => !sending && setConfirmOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md bg-white rounded-3xl border border-[#FFD6BA] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Gift className="w-5 h-5 shrink-0" />
                <h3 className="text-sm font-black truncate">
                  Confirmar Envio de Brinde
                </h3>
              </div>
              <button
                type="button"
                disabled={sending}
                onClick={() => setConfirmOpen(false)}
                className="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs">
              <p className="text-sm font-black text-slate-900 leading-snug">
                Enviar brinde para {selectedCliente.nome} custando{' '}
                <span className="text-[#FF6A00] font-mono-num">
                  {formatBRL(calcResult.custoTotalBtm)}
                </span>{' '}
                para o BTM?
              </p>
              <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 space-y-1 text-slate-700">
                <p>
                  <strong>Loja:</strong> {selectedLoja.nome}
                </p>
                <p>
                  <strong>Produto:</strong> {quantidade}x {selectedProduto.nome}
                </p>
                <p>
                  <strong>Entrega:</strong> {selectedCliente.enderecoPadrao}
                </p>
                <p>
                  <strong>Cliente paga:</strong> R$ 0,00 (Grátis)
                </p>
              </div>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  disabled={sending}
                  onClick={() => setConfirmOpen(false)}
                  className="h-10 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold cursor-pointer disabled:opacity-50"
                >
                  Voltar
                </button>
                <button
                  type="button"
                  disabled={sending}
                  onClick={() => void handleConfirmSendBrinde()}
                  className="h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-black inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {sending ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Confirmar e Enviar
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Cancelamento */}
      {cancelTarget && (
        <div
          className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => !cancelBusy && setCancelTarget(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-red-600 text-white px-5 py-4 flex items-center justify-between gap-2">
              <h3 className="text-sm font-black">
                Cancelar brinde #{cancelTarget.id}?
              </h3>
              <button
                type="button"
                disabled={cancelBusy}
                onClick={() => setCancelTarget(null)}
                className="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs text-slate-700">
              <p>
                A loja ainda não aceitou este brinde para{' '}
                <strong>{cancelTarget.clienteNome}</strong>. Ao cancelar, o valor de{' '}
                <strong className="font-mono-num">
                  {formatBRL(fromCents(getBrindeCostCents(cancelTarget)))}
                </strong>{' '}
                sai do total gasto com brindes no mês.
              </p>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  disabled={cancelBusy}
                  onClick={() => setCancelTarget(null)}
                  className="h-9 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold cursor-pointer"
                >
                  Manter
                </button>
                <button
                  type="button"
                  disabled={cancelBusy}
                  onClick={() => void handleConfirmCancelBrinde()}
                  className="h-9 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {cancelBusy ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Cancelando...
                    </>
                  ) : (
                    'Sim, cancelar brinde'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox da Foto de Entrega */}
      {photoLightbox && (
        <div
          className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPhotoLightbox(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#FF6A00] text-white px-5 py-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-black truncate">{photoLightbox.title}</p>
                {photoLightbox.subtitle && (
                  <p className="text-[11px] text-white/90 truncate">
                    {photoLightbox.subtitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setPhotoLightbox(null)}
                className="h-8 px-3 rounded-lg bg-white text-[#FF6A00] text-xs font-extrabold cursor-pointer shrink-0"
              >
                Fechar
              </button>
            </div>
            <div className="p-4 bg-slate-100 flex items-center justify-center">
              <img
                src={photoLightbox.src}
                alt={photoLightbox.title}
                className="max-h-[70vh] w-auto rounded-2xl border border-slate-200 bg-white object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
