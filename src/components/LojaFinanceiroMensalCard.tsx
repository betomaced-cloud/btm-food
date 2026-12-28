import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Printer,
  RefreshCw,
  Wallet,
} from 'lucide-react';
import {
  DEFAULT_TAXA_LOJA_APP_PCT,
  Pedido,
  formatBRL,
  toCents,
} from '../types/btm.ts';
import {
  RepasseMensalMap,
  buildLojaFinanceiroMensalHistory,
  exportLojaFinanceiroPdf,
  formatFinanceiroTaxaPct,
  formatIsoDateBR,
  normalizeFinanceiroTaxaPct,
  printLojaFinanceiroClosing,
} from '../lib/financeiro-mensal.ts';
import {
  fetchStoreFinanceiroPedidos,
  fetchStoreRepasses,
} from '../lib/financeiro-repasses-db.ts';

export interface LojaFinanceiroMensalCardProps {
  lojaId: number;
  lojaNome?: string;
  pedidos: Pedido[];
  taxaPct?: number;
  saldoCaixaReceber?: string | number | null;
  saldoCaixaDevedor?: string | number | null;
}

export const LojaFinanceiroMensalCard: React.FC<LojaFinanceiroMensalCardProps> = ({
  lojaId,
  lojaNome,
  pedidos,
  taxaPct = DEFAULT_TAXA_LOJA_APP_PCT,
  saldoCaixaReceber = '0.00',
  saldoCaixaDevedor = '0.00',
}) => {
  const safeLojaId = Number(lojaId);
  const activeTaxaPct = normalizeFinanceiroTaxaPct(taxaPct);
  const [directPedidos, setDirectPedidos] = useState<Pedido[] | null>(null);
  const [loadingPedidos, setLoadingPedidos] = useState(false);
  const [repassesMap, setRepassesMap] = useState<RepasseMensalMap>({});
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  // Busca direta na coleção /pedidos (mesma fonte e sem orderBy, igual ao ADM)
  // e repasses isolados da loja selecionada (inclusive filiais do mesmo dono).
  const loadStoreFinanceiroData = useCallback(async () => {
    if (!Number.isInteger(safeLojaId) || safeLojaId <= 0) {
      setDirectPedidos([]);
      setRepassesMap({});
      return;
    }
    setLoadingPedidos(true);
    setLoadingStatus(true);
    try {
      const [ordersRes, repassesRes] = await Promise.allSettled([
        fetchStoreFinanceiroPedidos(safeLojaId),
        fetchStoreRepasses(safeLojaId),
      ]);
      if (ordersRes.status === 'fulfilled') {
        setDirectPedidos(ordersRes.value);
      }
      if (repassesRes.status === 'fulfilled') {
        setRepassesMap(repassesRes.value);
      }
    } finally {
      setLoadingPedidos(false);
      setLoadingStatus(false);
    }
  }, [safeLojaId]);

  useEffect(() => {
    setDirectPedidos(null);
    setRepassesMap({});
    void loadStoreFinanceiroData();
  }, [loadStoreFinanceiroData]);

  // Mescla a busca direta com os pedidos recebidos via props (preferindo a busca direta),
  // garantindo que nunca apague pedidos já carregados com uma lista vazia.
  const effectivePedidos = useMemo<Pedido[]>(() => {
    const byId = new Map<string, Pedido>();
    for (const p of pedidos) {
      if (Number(p.lojaId) === safeLojaId) {
        byId.set(String(p.id), p);
      }
    }
    if (directPedidos && directPedidos.length > 0) {
      for (const p of directPedidos) {
        if (Number(p.lojaId) === safeLojaId) {
          byId.set(String(p.id), p);
        }
      }
    }
    return Array.from(byId.values());
  }, [directPedidos, pedidos, safeLojaId]);

  const history = useMemo(
    () =>
      buildLojaFinanceiroMensalHistory({
        lojaId: safeLojaId,
        pedidos: effectivePedidos,
        repassesMap,
        taxaPct: activeTaxaPct,
      }),
    [safeLojaId, effectivePedidos, repassesMap, activeTaxaPct]
  );

  const currentMonthRow = history[0];
  const previousMonths = history.slice(1);
  const devedorCents = Math.max(0, toCents(saldoCaixaDevedor));
  const currentTaxaLabel = currentMonthRow
    ? formatFinanceiroTaxaPct(currentMonthRow.taxaPct)
    : formatFinanceiroTaxaPct(activeTaxaPct);
  const isLoading = loadingStatus || loadingPedidos;

  return (
    <div className="space-y-4">
      {/* BLOCO 1: Saldo do Caixa (atual) — separado do fechamento mensal */}
      <div className="bg-white border border-neutral-200 rounded-3xl p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-10 h-10 rounded-2xl bg-neutral-900 text-[#FF8533] flex items-center justify-center shrink-0">
            <Wallet className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-wide text-neutral-500">
              Saldo do Caixa (atual)
            </p>
            <p className="text-xl sm:text-2xl font-black font-mono-num tabular-nums text-neutral-900 leading-tight mt-0.5">
              {formatBRL(saldoCaixaReceber)}
            </p>
            <p className="text-[11px] text-neutral-500 mt-1">
              Saldo acumulado de entregas já finalizadas e liquidadas no Caixa. É separado do fechamento mensal abaixo.
            </p>
            {devedorCents > 0 && (
              <p className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-amber-50 border border-amber-200 px-2 py-0.5 text-[11px] font-extrabold text-amber-800 font-mono-num">
                Taxa a descontar no Caixa: -{formatBRL(saldoCaixaDevedor)}
              </p>
            )}
          </div>
        </div>
        <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-neutral-100 text-neutral-600 border border-neutral-200 text-[11px] font-bold">
          Somente leitura
        </span>
      </div>

      {/* BLOCO 2: Fechamento Mensal (pedidos pagos do mês, taxa dinâmica sobre subtotal, repasse e status do Pix) */}
      <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl overflow-hidden shadow-xs">
        <div className="bg-[#FFF4EC] border-b border-[#FFD6BA] px-4 sm:px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Calendar className="w-5 h-5 text-[#FF6A00] shrink-0" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-extrabold text-neutral-900">
                  Fechamento Mensal ({currentMonthRow?.label})
                </h2>
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white border border-[#FFD6BA] text-[11px] font-extrabold text-neutral-800">
                  {lojaNome ? `${lojaNome} · #${lojaId}` : `Loja #${lojaId}`}
                </span>
              </div>
              <p className="text-xs text-neutral-600">
                Taxa de {currentTaxaLabel}% calculada apenas sobre o subtotal dos produtos (frete separado). Somente leitura.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isLoading ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-100 text-neutral-600 border border-neutral-200 text-xs font-bold">
                Carregando...
              </span>
            ) : currentMonthRow?.status === 'PAGO' ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-extrabold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Pix pago em {formatIsoDateBR(currentMonthRow.dataPix)}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-100 text-amber-800 border border-amber-200 text-xs font-extrabold">
                <Clock className="w-3.5 h-3.5" />
                Pix pendente
              </span>
            )}

            <button
              type="button"
              disabled={isLoading}
              onClick={() => void loadStoreFinanceiroData()}
              className="h-9 px-2.5 rounded-lg bg-white border border-[#FFD6BA] hover:bg-[#FFF9F4] text-neutral-700 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              title="Recarregar pedidos pagos diretamente do banco"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Atualizar</span>
            </button>

            {currentMonthRow && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setExportOpen((v) => !v)}
                  className="h-9 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                  title="Imprimir ou baixar o fechamento do mês em A4"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Exportar</span>
                </button>
                {exportOpen && (
                  <>
                    <button
                      type="button"
                      aria-label="Fechar menu de exportação"
                      className="fixed inset-0 z-20 cursor-default"
                      onClick={() => setExportOpen(false)}
                    />
                    <div className="absolute right-0 mt-1.5 w-52 bg-white border border-neutral-200 rounded-xl shadow-lg z-30 py-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setExportOpen(false);
                          printLojaFinanceiroClosing({
                            lojaId: safeLojaId,
                            lojaNome,
                            row: currentMonthRow,
                            saldoCaixaReceber,
                            saldoCaixaDevedor,
                          });
                        }}
                        className="w-full px-3.5 py-2 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF4EC] hover:text-[#C24A00] inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Printer className="w-4 h-4 text-[#FF6A00] shrink-0" />
                        Imprimir fechamento (A4)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setExportOpen(false);
                          exportLojaFinanceiroPdf({
                            lojaId: safeLojaId,
                            lojaNome,
                            row: currentMonthRow,
                            saldoCaixaReceber,
                            saldoCaixaDevedor,
                          });
                        }}
                        className="w-full px-3.5 py-2 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF4EC] hover:text-[#C24A00] inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Download className="w-4 h-4 text-emerald-600 shrink-0" />
                        Baixar PDF (A4)
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {currentMonthRow && (
          <div className="p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
              <div className="rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] p-3">
                <span className="text-[10px] font-bold uppercase text-neutral-500 block">
                  Subtotal dos produtos
                </span>
                <strong className="text-sm sm:text-base font-extrabold font-mono-num text-neutral-900 mt-0.5 block">
                  {formatBRL(currentMonthRow.subtotalCents / 100)}
                </strong>
                <span className="text-[10px] text-neutral-500 block mt-0.5">
                  {currentMonthRow.pedidosCount} pedido(s) pago(s)
                </span>
              </div>
              <div className="rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] p-3">
                <span className="text-[10px] font-bold uppercase text-neutral-500 block">
                  Taxa ({currentTaxaLabel}%)
                </span>
                <strong className="text-sm sm:text-base font-extrabold font-mono-num text-[#FF6A00] mt-0.5 block">
                  - {formatBRL(currentMonthRow.taxaCents / 100)}
                </strong>
                <span className="text-[10px] text-neutral-500 block mt-0.5">
                  Sobre o subtotal
                </span>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3">
                <span className="text-[10px] font-bold uppercase text-neutral-500 block">
                  Frete
                </span>
                <strong className="text-sm sm:text-base font-extrabold font-mono-num text-neutral-700 mt-0.5 block">
                  {formatBRL(currentMonthRow.freteCents / 100)}
                </strong>
                <span className="text-[10px] text-neutral-500 block mt-0.5">
                  Separado (BTM)
                </span>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                <span className="text-[10px] font-bold uppercase text-emerald-800 block">
                  Repasse
                </span>
                <strong className="text-sm sm:text-base font-extrabold font-mono-num text-emerald-700 mt-0.5 block">
                  {formatBRL(currentMonthRow.repasseCents / 100)}
                </strong>
                <span className="text-[10px] text-emerald-700/80 block mt-0.5">
                  Subtotal − {currentTaxaLabel}%
                </span>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white p-3">
                <span className="text-[10px] font-bold uppercase text-neutral-500 block">
                  Status do Pix
                </span>
                <strong
                  className={`text-sm font-extrabold mt-0.5 block ${
                    currentMonthRow.status === 'PAGO'
                      ? 'text-emerald-700'
                      : 'text-amber-700'
                  }`}
                >
                  {currentMonthRow.status === 'PAGO' ? 'Pago' : 'Pendente'}
                </strong>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white p-3">
                <span className="text-[10px] font-bold uppercase text-neutral-500 block">
                  Data do Pix
                </span>
                <strong className="text-sm font-extrabold font-mono-num text-neutral-900 mt-0.5 block">
                  {currentMonthRow.status === 'PAGO'
                    ? formatIsoDateBR(currentMonthRow.dataPix)
                    : '—'}
                </strong>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wide text-neutral-600">
                  Histórico dos meses anteriores
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    exportLojaFinanceiroPdf({
                      lojaId: safeLojaId,
                      lojaNome,
                      row: currentMonthRow,
                      saldoCaixaReceber,
                      saldoCaixaDevedor,
                    })
                  }
                  className="text-[11px] font-bold text-[#C24A00] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Baixar fechamento de {currentMonthRow.label} (PDF A4)
                </button>
              </div>
              {previousMonths.length === 0 ? (
                <p className="text-xs text-neutral-500 bg-neutral-50 border border-neutral-200 rounded-xl p-3 text-center">
                  Ainda não há fechamentos de meses anteriores para sua loja.
                </p>
              ) : (
                <>
                  {/* Lista vertical no celular */}
                  <div className="md:hidden border border-[#FFD6BA] rounded-2xl divide-y divide-[#FFE5D4] overflow-hidden bg-white">
                    {previousMonths.map((row) => (
                      <div key={row.periodKey} className="p-3 space-y-2 text-xs">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-extrabold text-neutral-900">{row.label}</p>
                            <p className="text-[10px] font-semibold text-neutral-500">
                              {row.pedidosCount} pedido(s) pago(s)
                            </p>
                          </div>
                          {row.status === 'PAGO' ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                              Pago · {formatIsoDateBR(row.dataPix)}
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-extrabold">
                              Pendente
                            </span>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 text-[11px] bg-[#FFF8F3] border border-[#FFE5D4] rounded-lg p-2 font-mono-num">
                          <span className="text-neutral-600">
                            Subtotal: <strong className="text-neutral-900">{formatBRL(row.subtotalCents / 100)}</strong>
                          </span>
                          <span className="text-[#FF6A00]">
                            Taxa ({formatFinanceiroTaxaPct(row.taxaPct)}%): <strong>{formatBRL(row.taxaCents / 100)}</strong>
                          </span>
                          <span className="text-neutral-600">
                            Frete (sep.): <strong>{formatBRL(row.freteCents / 100)}</strong>
                          </span>
                          <span className="text-emerald-700">
                            Repasse: <strong>{formatBRL(row.repasseCents / 100)}</strong>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="hidden md:block overflow-x-auto border border-[#FFD6BA] rounded-2xl">
                    <table className="w-full text-left border-collapse text-xs min-w-[620px]">
                      <thead>
                        <tr className="bg-[#FFF4EC] text-neutral-700 text-[10px] font-extrabold uppercase border-b border-[#FFD6BA]">
                          <th className="py-2.5 px-3">Mês / Ano</th>
                          <th className="py-2.5 px-3 text-right">Subtotal (prod.)</th>
                          <th className="py-2.5 px-3 text-right">Taxa</th>
                          <th className="py-2.5 px-3 text-right">Frete (sep.)</th>
                          <th className="py-2.5 px-3 text-right">Repasse</th>
                          <th className="py-2.5 px-3 text-center">Status do Pix</th>
                          <th className="py-2.5 px-3 text-center">Data do Pix</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#FFE5D4]">
                        {previousMonths.map((row) => (
                          <tr key={row.periodKey} className="bg-white">
                            <td className="py-2.5 px-3 font-extrabold text-neutral-900">
                              {row.label}
                              <span className="block text-[10px] font-semibold text-neutral-500">
                                {row.pedidosCount} pedido(s) pago(s)
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono-num font-bold text-neutral-900">
                              {formatBRL(row.subtotalCents / 100)}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono-num font-bold text-[#FF6A00]">
                              {formatBRL(row.taxaCents / 100)}
                              <span className="block text-[10px] font-semibold text-neutral-500">
                                ({formatFinanceiroTaxaPct(row.taxaPct)}%)
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono-num text-neutral-600">
                              {formatBRL(row.freteCents / 100)}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono-num font-extrabold text-emerald-700">
                              {formatBRL(row.repasseCents / 100)}
                            </td>
                            <td className="py-2.5 px-3 text-center">
                              {row.status === 'PAGO' ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                                  Pago
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-extrabold">
                                  Pendente
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-center font-mono-num text-neutral-700">
                              {row.status === 'PAGO'
                                ? formatIsoDateBR(row.dataPix)
                                : '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
