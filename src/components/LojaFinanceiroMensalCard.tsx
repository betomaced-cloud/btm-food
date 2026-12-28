import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Wallet } from 'lucide-react';
import { Pedido, formatBRL, toCents } from '../types/btm.ts';
import {
  FINANCEIRO_TAXA_PCT,
  RepasseMensalMap,
  buildLojaFinanceiroMensalHistory,
  formatIsoDateBR,
} from '../lib/financeiro-mensal.ts';
import { fetchStoreRepasses } from '../lib/financeiro-repasses-db.ts';

export interface LojaFinanceiroMensalCardProps {
  lojaId: number;
  lojaNome?: string;
  pedidos: Pedido[];
  saldoCaixaReceber?: string | number | null;
  saldoCaixaDevedor?: string | number | null;
}

export const LojaFinanceiroMensalCard: React.FC<LojaFinanceiroMensalCardProps> = ({
  lojaId,
  lojaNome,
  pedidos,
  saldoCaixaReceber = '0.00',
  saldoCaixaDevedor = '0.00',
}) => {
  const safeLojaId = Number(lojaId);
  const [repassesMap, setRepassesMap] = useState<RepasseMensalMap>({});
  const [loadingStatus, setLoadingStatus] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoadingStatus(true);
    fetchStoreRepasses(safeLojaId)
      .then((loaded) => {
        if (!cancelled) setRepassesMap(loaded);
      })
      .catch(() => {
        // Erro já registrado no console pelo helper; mantém UI segura sem dados de outras lojas.
        if (!cancelled) setRepassesMap({});
      })
      .finally(() => {
        if (!cancelled) setLoadingStatus(false);
      });
    return () => {
      cancelled = true;
    };
  }, [safeLojaId]);

  const history = useMemo(
    () =>
      buildLojaFinanceiroMensalHistory({
        lojaId: safeLojaId,
        pedidos,
        repassesMap,
      }),
    [safeLojaId, pedidos, repassesMap]
  );

  const currentMonthRow = history[0];
  const previousMonths = history.slice(1);
  const devedorCents = Math.max(0, toCents(saldoCaixaDevedor));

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

      {/* BLOCO 2: Fechamento Mensal (pedidos pagos do mês, taxa 6% sobre subtotal, repasse e status do Pix) */}
      <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl overflow-hidden shadow-xs">
        <div className="bg-[#FFF4EC] border-b border-[#FFD6BA] px-5 py-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-5 h-5 text-[#FF6A00] shrink-0" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-extrabold text-neutral-900">
                  Fechamento Mensal ({currentMonthRow?.label})
                </h2>
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white border border-[#FFD6BA] text-[11px] font-extrabold text-neutral-800">
                  {lojaNome ? `${lojaNome} · #${lojaId}` : `Loja #${lojaId}`}
                </span>
              </div>
              <p className="text-xs text-neutral-600">
                Taxa de {FINANCEIRO_TAXA_PCT}% calculada apenas sobre o subtotal dos produtos (frete separado). Somente leitura.
              </p>
            </div>
          </div>
          {loadingStatus ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-neutral-100 text-neutral-600 border border-neutral-200 text-xs font-bold">
              Carregando...
            </span>
          ) : currentMonthRow?.status === 'PAGO' ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-extrabold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Pix pago em {formatIsoDateBR(currentMonthRow.dataPix)}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-100 text-amber-800 border border-amber-200 text-xs font-extrabold">
              <Clock className="w-3.5 h-3.5" />
              Pix pendente
            </span>
          )}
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
                  Taxa ({FINANCEIRO_TAXA_PCT}%)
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
                  Subtotal − {FINANCEIRO_TAXA_PCT}%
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
              <h3 className="text-xs font-extrabold uppercase tracking-wide text-neutral-600">
                Histórico dos meses anteriores
              </h3>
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
                          <span className="text-neutral-600">Subtotal: <strong className="text-neutral-900">{formatBRL(row.subtotalCents / 100)}</strong></span>
                          <span className="text-[#FF6A00]">Taxa ({FINANCEIRO_TAXA_PCT}%): <strong>{formatBRL(row.taxaCents / 100)}</strong></span>
                          <span className="text-neutral-600">Frete (sep.): <strong>{formatBRL(row.freteCents / 100)}</strong></span>
                          <span className="text-emerald-700">Repasse: <strong>{formatBRL(row.repasseCents / 100)}</strong></span>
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
                        <th className="py-2.5 px-3 text-right">Taxa ({FINANCEIRO_TAXA_PCT}%)</th>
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
