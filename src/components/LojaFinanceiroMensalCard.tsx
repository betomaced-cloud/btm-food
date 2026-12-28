import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock } from 'lucide-react';
import { Pedido, formatBRL } from '../types/btm.ts';
import {
  FINANCEIRO_TAXA_PCT,
  RepasseMensalMap,
  buildLojaFinanceiroMensalHistory,
  formatIsoDateBR,
} from '../lib/financeiro-mensal.ts';
import { fetchStoreRepasses } from '../lib/financeiro-repasses-db.ts';

export interface LojaFinanceiroMensalCardProps {
  lojaId: number;
  pedidos: Pedido[];
}

export const LojaFinanceiroMensalCard: React.FC<LojaFinanceiroMensalCardProps> = ({
  lojaId,
  pedidos,
}) => {
  const [repassesMap, setRepassesMap] = useState<RepasseMensalMap>({});
  const [loadingStatus, setLoadingStatus] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoadingStatus(true);
    fetchStoreRepasses(lojaId)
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
  }, [lojaId]);

  const history = useMemo(
    () =>
      buildLojaFinanceiroMensalHistory({
        lojaId,
        pedidos,
        repassesMap,
      }),
    [lojaId, pedidos, repassesMap]
  );

  const currentMonthRow = history[0];
  const previousMonths = history.slice(1);

  return (
    <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl overflow-hidden shadow-xs">
      <div className="bg-[#FFF4EC] border-b border-[#FFD6BA] px-5 py-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Calendar className="w-5 h-5 text-[#FF6A00] shrink-0" />
          <div>
            <h2 className="text-base font-extrabold text-neutral-900">
              Fechamento Mensal ({currentMonthRow?.label})
            </h2>
            <p className="text-xs text-neutral-600">
              Taxa de {FINANCEIRO_TAXA_PCT}% calculada apenas sobre o subtotal dos produtos (frete separado).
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
            Pago em {formatIsoDateBR(currentMonthRow.dataPix)}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-100 text-amber-800 border border-amber-200 text-xs font-extrabold">
            <Clock className="w-3.5 h-3.5" />
            Pendente
          </span>
        )}
      </div>

      {currentMonthRow && (
        <div className="p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
            <div className="rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] p-3">
              <span className="text-[10px] font-bold uppercase text-neutral-500 block">
                Vendido no mês
              </span>
              <strong className="text-sm sm:text-base font-extrabold font-mono-num text-neutral-900 mt-0.5 block">
                {formatBRL(currentMonthRow.subtotalCents / 100)}
              </strong>
              <span className="text-[10px] text-neutral-500 block mt-0.5">
                Subtotal produtos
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
                Status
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
              <div className="overflow-x-auto border border-[#FFD6BA] rounded-2xl">
                <table className="w-full text-left border-collapse text-xs min-w-[620px]">
                  <thead>
                    <tr className="bg-[#FFF4EC] text-neutral-700 text-[10px] font-extrabold uppercase border-b border-[#FFD6BA]">
                      <th className="py-2.5 px-3">Mês / Ano</th>
                      <th className="py-2.5 px-3 text-right">Subtotal (prod.)</th>
                      <th className="py-2.5 px-3 text-right">Taxa ({FINANCEIRO_TAXA_PCT}%)</th>
                      <th className="py-2.5 px-3 text-right">Frete (sep.)</th>
                      <th className="py-2.5 px-3 text-right">Repasse</th>
                      <th className="py-2.5 px-3 text-center">Status</th>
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
            )}
          </div>
        </div>
      )}
    </div>
  );
};
