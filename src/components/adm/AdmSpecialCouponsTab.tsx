import React, { useMemo, useState } from 'react';
import {
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Lock,
  PauseCircle,
  PlayCircle,
  Receipt,
  Search,
  Sparkles,
  Ticket,
  Trash2,
  UserCheck,
  Wand2,
} from 'lucide-react';
import {
  BootstrapData,
  Cupom,
  formatBRL,
} from '../../types/btm.ts';

export interface AdmSpecialCouponsTabProps {
  data: BootstrapData;
  isWorking: boolean;
  isSocio: boolean;
  lockedCity: string;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  runAdmCall: <T>(fn: () => Promise<T>, okMsg: string) => Promise<T | null>;
  onNotify: (type: 'ok' | 'err', text: string) => void;
}

type SpecialCouponFilter = 'ALL' | 'AVAILABLE' | 'USED' | 'INACTIVE';

function generateUniqueSpecialCode(existingCodes: Set<string>): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (let attempt = 0; attempt < 25; attempt++) {
    let suffix = '';
    for (let i = 0; i < 6; i++) {
      suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    const candidate = `VIP-${suffix}`;
    if (!existingCodes.has(candidate)) {
      return candidate;
    }
  }
  return `VIP-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

function isCouponExpired(validadeAte?: string | null): boolean {
  if (!validadeAte) return false;
  const raw = String(validadeAte).trim();
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(raw)
    ? new Date(`${raw}T23:59:59.999`)
    : new Date(raw);
  if (Number.isNaN(parsed.getTime())) return false;
  return Date.now() > parsed.getTime();
}

function formatDateTimePtBr(iso?: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return `${d.toLocaleDateString('pt-BR')} às ${d.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })}`;
}

export const AdmSpecialCouponsTab: React.FC<AdmSpecialCouponsTabProps> = ({
  data,
  isWorking,
  isSocio,
  lockedCity,
  apiFetch,
  runAdmCall,
  onNotify,
}) => {
  const [codigo, setCodigo] = useState('');
  const [tipo, setTipo] = useState<'FIXO' | 'PERCENTUAL' | 'FRETE_GRATIS'>('FIXO');
  const [valor, setValor] = useState('15');
  const [minSubtotal, setMinSubtotal] = useState('30');
  const [scope, setScope] = useState<'ALL' | 'CITY' | 'STORE'>(
    isSocio ? 'CITY' : 'ALL'
  );
  const [cidade, setCidade] = useState(isSocio ? lockedCity : '');
  const [lojaId, setLojaId] = useState('');
  const [validadeAte, setValidadeAte] = useState('');
  const [descricao, setDescricao] = useState('');

  const [filter, setFilter] = useState<SpecialCouponFilter>('ALL');
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const existingCodeSet = useMemo(
    () => new Set(data.cupons.map((c) => c.codigo.trim().toUpperCase())),
    [data.cupons]
  );

  // Lista somente cupons marcados como Cupom Especial (uso único)
  const specialCoupons = useMemo(() => {
    return data.cupons
      .filter((c) => Boolean(c.especial))
      .sort((a, b) => {
        const ta = new Date(a.createdAt || 0).getTime();
        const tb = new Date(b.createdAt || 0).getTime();
        return tb - ta;
      });
  }, [data.cupons]);

  // Enriquece cada cupom especial com auditoria completa (incluindo fallback por pedidos caso necessário)
  const enrichedCoupons = useMemo(() => {
    return specialCoupons.map((cp) => {
      const codeUpper = cp.codigo.trim().toUpperCase();
      const matchingPedido = data.pedidos.find(
        (p) => (p.cupomCodigo || '').trim().toUpperCase() === codeUpper
      );
      const used = Boolean(
        (cp.usos || 0) >= 1 || cp.usadoPorNome || cp.usadoPedidoId || matchingPedido
      );
      const expired = !used && isCouponExpired(cp.validadeAte);
      const paused = !used && !expired && !cp.ativo;
      const available = !used && !expired && cp.ativo;

      const resolvedClienteFromId = cp.usadoPorClienteId
        ? data.clientes.find((c) => c.id === cp.usadoPorClienteId)
        : matchingPedido?.clienteId
        ? data.clientes.find((c) => c.id === matchingPedido.clienteId)
        : null;

      const usedByName =
        cp.usadoPorNome?.trim() ||
        resolvedClienteFromId?.nome ||
        matchingPedido?.clienteNome ||
        null;
      const usedByEmail =
        cp.usadoPorEmail?.trim() || resolvedClienteFromId?.email || null;
      const usedAt = cp.usadoEm || matchingPedido?.createdAt || null;
      const usedPedidoId = cp.usadoPedidoId || matchingPedido?.id || null;

      const targetLoja = cp.lojaId
        ? data.lojas.find((l) => l.id === cp.lojaId)?.nome ?? null
        : null;
      const scopeLabel = cp.cidade
        ? `Cidade: ${cp.cidade}`
        : targetLoja
        ? `Loja: ${targetLoja}`
        : 'Todas as lojas';

      const discountLabel =
        cp.tipo === 'FRETE_GRATIS'
          ? 'Frete Grátis'
          : cp.tipo === 'PERCENTUAL'
          ? `${Number(cp.valor)}% OFF`
          : `${formatBRL(cp.valor)} OFF`;

      const status: 'USED' | 'AVAILABLE' | 'EXPIRED' | 'PAUSED' = used
        ? 'USED'
        : available
        ? 'AVAILABLE'
        : expired
        ? 'EXPIRED'
        : 'PAUSED';

      return {
        cupom: cp,
        status,
        used,
        available,
        expired,
        paused,
        usedByName,
        usedByEmail,
        usedAt,
        usedPedidoId,
        scopeLabel,
        discountLabel,
      };
    });
  }, [specialCoupons, data.pedidos, data.clientes, data.lojas]);

  const metrics = useMemo(() => {
    const total = enrichedCoupons.length;
    const available = enrichedCoupons.filter((x) => x.available).length;
    const used = enrichedCoupons.filter((x) => x.used).length;
    const inactive = enrichedCoupons.filter((x) => x.expired || x.paused).length;
    const conversionPct = total > 0 ? Math.round((used / total) * 100) : 0;
    return { total, available, used, inactive, conversionPct };
  }, [enrichedCoupons]);

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enrichedCoupons.filter((item) => {
      if (filter === 'AVAILABLE' && !item.available) return false;
      if (filter === 'USED' && !item.used) return false;
      if (filter === 'INACTIVE' && !(item.expired || item.paused)) return false;

      if (!q) return true;
      const haystack = [
        item.cupom.codigo,
        item.cupom.descricao || '',
        item.usedByName || '',
        item.usedByEmail || '',
        item.scopeLabel,
        item.discountLabel,
        item.usedPedidoId ? `#${item.usedPedidoId}` : '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [enrichedCoupons, filter, search]);

  const handleGenerateCode = () => {
    setCodigo(generateUniqueSpecialCode(existingCodeSet));
  };

  const handleCopyCode = async (cp: Cupom) => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(cp.codigo);
      } else {
        const ta = document.createElement('textarea');
        ta.value = cp.codigo;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedId(cp.id);
      onNotify('ok', `Código ${cp.codigo} copiado!`);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === cp.id ? null : prev));
      }, 2000);
    } catch {
      onNotify('err', 'Não foi possível copiar o código automaticamente.');
    }
  };

  const handleCreateSpecialCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = codigo.trim().toUpperCase().replace(/\s+/g, '');
    if (cleanCode.length < 3) {
      onNotify('err', 'Informe um código de cupom com pelo menos 3 caracteres.');
      return;
    }
    if (existingCodeSet.has(cleanCode)) {
      onNotify('err', `O código ${cleanCode} já existe. Gere ou digite outro.`);
      return;
    }
    if (tipo !== 'FRETE_GRATIS' && (Number(valor) <= 0 || Number.isNaN(Number(valor)))) {
      onNotify('err', 'Informe um valor de desconto maior que zero.');
      return;
    }
    if (tipo === 'PERCENTUAL' && Number(valor) > 100) {
      onNotify('err', 'O desconto percentual não pode ultrapassar 100%.');
      return;
    }
    if (scope === 'CITY' && !cidade.trim()) {
      onNotify('err', 'Informe a cidade válida para este cupom especial.');
      return;
    }
    if (scope === 'STORE' && !lojaId) {
      onNotify('err', 'Selecione a loja válida para este cupom especial.');
      return;
    }

    const res = await runAdmCall(
      () =>
        apiFetch('/api/cupons', {
          method: 'POST',
          body: JSON.stringify({
            codigo: cleanCode,
            tipo,
            valor: tipo === 'FRETE_GRATIS' ? 0 : Number(valor) || 0,
            minSubtotal: Number(minSubtotal) || 0,
            lojaScope: scope === 'ALL' ? 'ALL' : scope === 'CITY' ? 'CITY' : Number(lojaId),
            lojaId: scope === 'STORE' ? Number(lojaId) : null,
            cidade: scope === 'CITY' ? cidade.trim() : '',
            maxUsos: 1,
            validadeAte: validadeAte || null,
            especial: true,
            descricao: descricao.trim(),
          }),
        }),
      `Cupom Especial ${cleanCode} (uso único) criado com sucesso!`
    );

    if (res) {
      setCodigo('');
      setDescricao('');
      setValidadeAte('');
    }
  };

  const availableStores = useMemo(() => {
    return data.lojas.filter((l) => {
      if (!isSocio || !lockedCity) return true;
      return (l.cidade || '')
        .toLowerCase()
        .includes(lockedCity.trim().toLowerCase());
    });
  }, [data.lojas, isSocio, lockedCity]);

  return (
    <div className="space-y-5">
      {/* Cabeçalho Executivo */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FF6A00] text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-900 leading-tight">
                Cupom Especial
              </h1>
              <p className="text-xs text-slate-600">
                Cupons exclusivos de <strong>uso único (1x)</strong> com rastreamento completo do cliente que utilizou.
              </p>
            </div>
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFF0E6] border border-[#FFD6BA] text-[#CC5500] text-[11px] font-extrabold">
          <Lock className="w-3.5 h-3.5 text-[#FF6A00]" />
          Trava automática após 1 uso
        </div>
      </div>

      {/* Painel de Indicadores (KPIs) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
            Total Emitidos
          </p>
          <p className="mt-1 text-2xl font-extrabold font-mono-num text-slate-900">
            {metrics.total}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Cupons de uso único
          </p>
        </div>

        <div className="bg-white border border-emerald-200 rounded-xl p-3.5 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-700">
            Disponíveis
          </p>
          <p className="mt-1 text-2xl font-extrabold font-mono-num text-emerald-700">
            {metrics.available}
          </p>
          <p className="text-[11px] text-emerald-700/80 mt-0.5">
            Prontos para resgate
          </p>
        </div>

        <div className="bg-white border border-indigo-200 rounded-xl p-3.5 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wide text-indigo-700">
            Já Utilizados
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <p className="text-2xl font-extrabold font-mono-num text-indigo-700">
              {metrics.used}
            </p>
            <span className="text-xs font-bold text-indigo-600/90 font-mono-num">
              ({metrics.conversionPct}%)
            </span>
          </div>
          <p className="text-[11px] text-indigo-700/80 mt-0.5">
            Com nome registrado
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
            Pausados / Expirados
          </p>
          <p className="mt-1 text-2xl font-extrabold font-mono-num text-slate-700">
            {metrics.inactive}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Fora de circulação
          </p>
        </div>
      </div>

      {/* Formulário de Emissão de Novo Cupom Especial */}
      <form
        onSubmit={(e) => void handleCreateSpecialCoupon(e)}
        className="bg-white border border-[#FFD6BA] rounded-xl overflow-hidden shadow-xs"
      >
        <div className="px-4 py-3 bg-[#FFF6EE] border-b border-[#FFD6BA] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Ticket className="w-4 h-4 text-[#FF6A00]" />
            <h2 className="text-sm font-extrabold text-slate-900">
              Emitir Novo Cupom Especial
            </h2>
          </div>
          <span className="text-[11px] font-bold text-[#CC5500]">
            Limite fixo: 1 uso por código
          </span>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Código + Gerador */}
            <div className="md:col-span-5">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Código do Cupom Especial *
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  placeholder="Ex: VIP-BTM20"
                  value={codigo}
                  onChange={(e) =>
                    setCodigo(e.target.value.toUpperCase().replace(/\s+/g, ''))
                  }
                  className="flex-1 min-w-0 h-10 px-3 rounded-lg border border-slate-300 text-xs font-mono-num font-extrabold uppercase tracking-wider focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15"
                />
                <button
                  type="button"
                  onClick={handleGenerateCode}
                  className="h-10 px-3 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE2CC] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
                  title="Gerar código aleatório único"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  Gerar
                </button>
              </div>
            </div>

            {/* Tipo */}
            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Tipo de Desconto *
              </label>
              <select
                value={tipo}
                onChange={(e) =>
                  setTipo(
                    e.target.value as 'FIXO' | 'PERCENTUAL' | 'FRETE_GRATIS'
                  )
                }
                className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:border-[#FF6A00]"
              >
                <option value="FIXO">Valor Fixo (R$)</option>
                <option value="PERCENTUAL">Percentual (% OFF)</option>
                <option value="FRETE_GRATIS">Frete Grátis</option>
              </select>
            </div>

            {/* Valor */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {tipo === 'PERCENTUAL'
                  ? 'Desconto (%)'
                  : tipo === 'FRETE_GRATIS'
                  ? 'Desconto'
                  : 'Valor (R$)'}
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max={tipo === 'PERCENTUAL' ? '100' : undefined}
                disabled={tipo === 'FRETE_GRATIS'}
                required={tipo !== 'FRETE_GRATIS'}
                placeholder={tipo === 'FRETE_GRATIS' ? 'Frete' : '15.00'}
                value={tipo === 'FRETE_GRATIS' ? '' : valor}
                onChange={(e) => setValor(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs font-mono-num font-bold disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            {/* Pedido Mínimo */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Pedido Mínimo (R$)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={minSubtotal}
                onChange={(e) => setMinSubtotal(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Alcance */}
            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Onde vale
              </label>
              <select
                value={scope}
                onChange={(e) =>
                  setScope(e.target.value as 'ALL' | 'CITY' | 'STORE')
                }
                className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-xs font-semibold focus:outline-none focus:border-[#FF6A00]"
              >
                {!isSocio && <option value="ALL">Todas as lojas</option>}
                <option value="CITY">Cidade específica</option>
                <option value="STORE">Loja específica</option>
              </select>
            </div>

            {scope === 'CITY' && (
              <div className="md:col-span-3">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cidade *
                </label>
                <input
                  type="text"
                  required
                  readOnly={isSocio && Boolean(lockedCity)}
                  placeholder="Ex: Irupi"
                  value={cidade}
                  onChange={(e) => setCidade(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#FF6A00] read-only:bg-slate-100"
                />
              </div>
            )}

            {scope === 'STORE' && (
              <div className="md:col-span-3">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Loja *
                </label>
                <select
                  required
                  value={lojaId}
                  onChange={(e) => setLojaId(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:border-[#FF6A00]"
                >
                  <option value="">Selecione a loja...</option>
                  {availableStores.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.nome} {l.cidade ? `(${l.cidade})` : ''}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Validade */}
            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Válido até (opcional)
              </label>
              <input
                type="date"
                value={validadeAte}
                onChange={(e) => setValidadeAte(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            {/* Descrição / Motivo */}
            <div
              className={
                scope === 'ALL' ? 'md:col-span-6' : 'md:col-span-3'
              }
            >
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Motivo / Identificação (opcional)
              </label>
              <input
                type="text"
                maxLength={140}
                placeholder="Ex: Cortesia cliente VIP, Sorteio Instagram..."
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#FF6A00]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-[11px] text-slate-600 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              Após o primeiro pedido concluído com este código, ele é bloqueado
              automaticamente e exibe o nome de quem usou.
            </p>
            <button
              type="submit"
              disabled={isWorking}
              className="h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-xs cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Emitir Cupom Especial (1 uso)
            </button>
          </div>
        </div>
      </form>

      {/* Tabela / Auditoria de Cupons Especiais */}
      <div className="bg-white border border-[#FFD6BA] rounded-xl overflow-hidden shadow-xs">
        <div className="px-4 py-3 bg-[#FF6A00] text-white flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wide flex items-center gap-1.5">
            <UserCheck className="w-4 h-4" />
            Controle de Cupons Especiais e Quem Utilizou ({filteredList.length})
          </h3>
        </div>

        {/* Barra de Filtros e Busca */}
        <div className="p-3.5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'ALL', label: `Todos (${metrics.total})` },
                { id: 'AVAILABLE', label: `Disponíveis (${metrics.available})` },
                { id: 'USED', label: `Utilizados (${metrics.used})` },
                { id: 'INACTIVE', label: `Pausados/Exp. (${metrics.inactive})` },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`h-8 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FF6A00] text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-[#FFF0E6] hover:text-[#FF6A00]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative sm:w-72">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por código, nome de quem usou..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-9 pl-8 pr-3 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:border-[#FF6A00]"
            />
          </div>
        </div>

        {/* Lista de Cupons Especiais */}
        {filteredList.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <div className="w-11 h-11 rounded-xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center mx-auto">
              <Ticket className="w-5 h-5" />
            </div>
            <p className="text-sm font-extrabold text-slate-800">
              {specialCoupons.length === 0
                ? 'Nenhum cupom especial emitido ainda'
                : 'Nenhum cupom encontrado com esse filtro'}
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              {specialCoupons.length === 0
                ? 'Use o formulário acima para emitir seu primeiro cupom de uso único. Assim que um cliente resgatar, o nome dele aparecerá automaticamente aqui.'
                : 'Tente limpar a busca ou selecionar outro filtro de status.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredList.map((item) => {
              const { cupom } = item;
              const isCopied = copiedId === cupom.id;
              return (
                <div
                  key={cupom.id}
                  className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 hover:bg-slate-50/70 transition-colors"
                >
                  {/* Coluna Esquerda: Código, Benefício e Detalhes */}
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-num font-extrabold text-base tracking-wide text-[#FF6A00]">
                        {cupom.codigo}
                      </span>

                      <button
                        type="button"
                        onClick={() => void handleCopyCode(cupom)}
                        className="h-6 px-2 rounded-md border border-slate-200 bg-white hover:bg-[#FFF0E6] hover:border-[#FFD6BA] text-[11px] font-bold text-slate-600 hover:text-[#FF6A00] inline-flex items-center gap-1 cursor-pointer transition-colors"
                        title="Copiar código"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700">Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>

                      <span className="px-2 py-0.5 rounded-md bg-slate-900 text-white text-[11px] font-extrabold font-mono-num">
                        {item.discountLabel}
                      </span>

                      {item.status === 'USED' && (
                        <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 border border-indigo-200 text-[11px] font-extrabold">
                          UTILIZADO (1/1)
                        </span>
                      )}
                      {item.status === 'AVAILABLE' && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-extrabold">
                          DISPONÍVEL (0/1)
                        </span>
                      )}
                      {item.status === 'EXPIRED' && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-extrabold">
                          EXPIRADO
                        </span>
                      )}
                      {item.status === 'PAUSED' && (
                        <span className="px-2 py-0.5 rounded-md bg-red-100 text-red-700 border border-red-200 text-[11px] font-extrabold">
                          PAUSADO
                        </span>
                      )}
                    </div>

                    {cupom.descricao && (
                      <p className="text-xs font-semibold text-slate-700">
                        {cupom.descricao}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
                      <span>{item.scopeLabel}</span>
                      <span className="font-mono-num">
                        Mín: {formatBRL(cupom.minSubtotal)}
                      </span>
                      {cupom.validadeAte && (
                        <span className="font-mono-num">
                          Validade:{' '}
                          {new Date(
                            /^\d{4}-\d{2}-\d{2}$/.test(cupom.validadeAte)
                              ? `${cupom.validadeAte}T12:00:00`
                              : cupom.validadeAte
                          ).toLocaleDateString('pt-BR')}
                        </span>
                      )}
                      <span className="font-mono-num">
                        Criado em:{' '}
                        {new Date(cupom.createdAt).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </div>

                  {/* Coluna Central: Auditoria de Quem Usou */}
                  <div className="lg:w-80 shrink-0">
                    {item.used ? (
                      <div className="rounded-xl bg-indigo-50/80 border border-indigo-200 px-3.5 py-2.5 space-y-1">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-indigo-700">
                          <UserCheck className="w-3.5 h-3.5 shrink-0" />
                          <span>Utilizado por</span>
                        </div>
                        <p className="text-sm font-extrabold text-slate-900 truncate">
                          {item.usedByName || 'Cliente identificado no pedido'}
                        </p>
                        {item.usedByEmail && (
                          <p className="text-[11px] text-slate-600 truncate">
                            {item.usedByEmail}
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 pt-0.5 text-[11px] text-indigo-900/80 font-mono-num">
                          <span className="inline-flex items-center gap-1">
                            <CalendarClock className="w-3 h-3 shrink-0" />
                            {formatDateTimePtBr(item.usedAt)}
                          </span>
                          {item.usedPedidoId && (
                            <span className="inline-flex items-center gap-1 font-bold">
                              <Receipt className="w-3 h-3 shrink-0" />
                              Pedido #{item.usedPedidoId}
                            </span>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl bg-slate-50 border border-dashed border-slate-300 px-3.5 py-2.5 flex items-center gap-2 text-xs text-slate-600">
                        <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                        <div>
                          <p className="font-bold text-slate-700">
                            Aguardando utilização
                          </p>
                          <p className="text-[11px] text-slate-500">
                            O nome do cliente aparecerá aqui assim que usar.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Coluna Direita: Ações */}
                  <div className="flex items-center gap-2 shrink-0">
                    {item.used ? (
                      <span className="h-8 px-2.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 text-[11px] font-bold inline-flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        Encerrado
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={isWorking}
                        onClick={() =>
                          void runAdmCall(
                            () =>
                              apiFetch(`/api/cupons/${cupom.id}`, {
                                method: 'PATCH',
                                body: JSON.stringify({ ativo: !cupom.ativo }),
                              }),
                            cupom.ativo
                              ? `Cupom Especial ${cupom.codigo} pausado.`
                              : `Cupom Especial ${cupom.codigo} reativado.`
                          )
                        }
                        className={`h-8 px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-50 ${
                          cupom.ativo
                            ? 'bg-amber-500 hover:bg-amber-600 text-white'
                            : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        }`}
                      >
                        {cupom.ativo ? (
                          <>
                            <PauseCircle className="w-3.5 h-3.5" />
                            Pausar
                          </>
                        ) : (
                          <>
                            <PlayCircle className="w-3.5 h-3.5" />
                            Ativar
                          </>
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={isWorking}
                      onClick={() =>
                        void runAdmCall(
                          () =>
                            apiFetch(`/api/cupons/${cupom.id}`, {
                              method: 'DELETE',
                            }),
                          `Cupom Especial ${cupom.codigo} removido.`
                        )
                      }
                      className="h-8 px-2.5 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                      title="Excluir cupom especial"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Excluir
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
