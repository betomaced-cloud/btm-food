import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  FileSpreadsheet,
  FileText,
  Landmark,
  RefreshCw,
} from 'lucide-react';
import {
  BootstrapData,
  Loja,
  Pedido,
  formatBRL,
  parseGfoodPlatformRules,
} from '../types/btm.ts';
import {
  FinanceiroLojaRow,
  MONTH_LABELS_PT,
  RepasseMensalMap,
  buildFinanceiroMensalReport,
  buildRepasseRecordKey,
  exportFinanceiroExcel,
  exportFinanceiroPdf,
  formatFinanceiroTaxaPct,
  formatIsoDateBR,
  getAvailableFinanceiroYears,
  getTodayIsoDateLocal,
} from '../lib/financeiro-mensal.ts';
import {
  fetchAdmFinanceiroPedidosAndLojas,
  fetchMonthRepassesForStores,
  payStoreRepasseUnified,
  repairPreservedStoreRepassesIfNeeded,
} from '../lib/financeiro-repasses-db.ts';

export interface AdmFinanceiroTabProps {
  data: BootstrapData;
  admNome: string;
  isMainAdmin: boolean;
  taxaPct?: number;
  repasseSyncTick?: number;
  onRepasseChanged?: () => void;
  onNotify: (type: 'ok' | 'err', text: string) => void;
}

export const AdmFinanceiroTab: React.FC<AdmFinanceiroTabProps> = ({
  data,
  admNome,
  isMainAdmin,
  taxaPct,
  repasseSyncTick = 0,
  onRepasseChanged,
  onNotify,
}) => {
  const now = useMemo(() => new Date(), []);
  const [selectedMonth, setSelectedMonth] = useState<number>(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState<number>(now.getFullYear());
  const [directPedidos, setDirectPedidos] = useState<Pedido[] | null>(null);
  const [directLojas, setDirectLojas] = useState<Loja[] | null>(null);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [ordersLoadError, setOrdersLoadError] = useState<string | null>(null);
  const [repassesMap, setRepassesMap] = useState<RepasseMensalMap>({});
  const [loadingRepasses, setLoadingRepasses] = useState(false);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [exportOpen, setExportOpen] = useState(false);

  const onNotifyRef = useRef(onNotify);
  onNotifyRef.current = onNotify;

  // Busca direta e isolada de pedidos e lojas (sem orderBy), para nunca zerar após recarregar a página
  // caso o carregamento geral ainda esteja terminando ou receba lista vazia do listener.
  const loadDirectOrdersAndStores = useCallback(async () => {
    if (!isMainAdmin) return;
    setLoadingOrders(true);
    setOrdersLoadError(null);
    try {
      const res = await fetchAdmFinanceiroPedidosAndLojas();
      setDirectPedidos(res.pedidos);
      setDirectLojas(res.lojas);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Não foi possível carregar os pedidos pagos do banco de dados.';
      setOrdersLoadError(msg);
      onNotifyRef.current('err', msg);
    } finally {
      setLoadingOrders(false);
    }
  }, [isMainAdmin]);

  useEffect(() => {
    void loadDirectOrdersAndStores();
    if (isMainAdmin) {
      void repairPreservedStoreRepassesIfNeeded().then((repaired) => {
        if (repaired) onRepasseChanged?.();
      });
    }
  }, [isMainAdmin, loadDirectOrdersAndStores, onRepasseChanged]);

  // Prefere o resultado da busca direta quando ela retorna dados; nunca deixa lista vazia
  // apagar pedidos já carregados em memória pelo painel.
  const effectivePedidos = useMemo<Pedido[]>(() => {
    if (directPedidos && directPedidos.length > 0) return directPedidos;
    if (data.pedidos && data.pedidos.length > 0) return data.pedidos;
    return directPedidos ?? data.pedidos ?? [];
  }, [directPedidos, data.pedidos]);

  const effectiveLojas = useMemo<Loja[]>(() => {
    if (directLojas && directLojas.length > 0) return directLojas;
    if (data.lojas && data.lojas.length > 0) return data.lojas;
    return directLojas ?? data.lojas ?? [];
  }, [directLojas, data.lojas]);

  const availableYears = useMemo(
    () => getAvailableFinanceiroYears(effectivePedidos, now.getFullYear()),
    [effectivePedidos, now]
  );

  const configuredTaxaPct = useMemo(() => {
    if (typeof taxaPct === 'number' && Number.isFinite(taxaPct) && taxaPct >= 0) {
      return taxaPct;
    }
    return parseGfoodPlatformRules(data.configuracoes).taxaLojaAppPct;
  }, [taxaPct, data.configuracoes]);

  // Descobre apenas as lojas com pedido pago no mês/ano selecionado
  const baseReport = useMemo(
    () =>
      buildFinanceiroMensalReport({
        lojas: effectiveLojas,
        pedidos: effectivePedidos,
        repassesMap: {},
        year: selectedYear,
        month: selectedMonth,
        taxaPct: configuredTaxaPct,
      }),
    [effectiveLojas, effectivePedidos, selectedYear, selectedMonth, configuredTaxaPct]
  );

  const storeIdsSignature = useMemo(() => {
    const idSet = new Set<number>();
    for (const r of baseReport.rows) {
      if (Number(r.lojaId) > 0) idSet.add(Number(r.lojaId));
    }
    for (const l of effectiveLojas) {
      const id = Number(l.id);
      if (Number.isInteger(id) && id > 0) idSet.add(id);
    }
    return Array.from(idSet)
      .sort((a, b) => a - b)
      .join(',');
  }, [baseReport.rows, effectiveLojas]);

  useEffect(() => {
    if (!isMainAdmin) return;
    const ids = storeIdsSignature
      ? storeIdsSignature.split(',').map((s) => Number(s)).filter((n) => n > 0)
      : [];
    if (ids.length === 0) {
      setRepassesMap({});
      setLoadingRepasses(false);
      return;
    }
    let cancelled = false;
    setLoadingRepasses(true);
    fetchMonthRepassesForStores(selectedYear, selectedMonth, ids)
      .then((loaded) => {
        if (!cancelled) setRepassesMap(loaded);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          onNotifyRef.current(
            'err',
            err instanceof Error
              ? err.message
              : 'Não foi possível carregar o status de repasse das lojas.'
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingRepasses(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isMainAdmin, selectedYear, selectedMonth, storeIdsSignature, repasseSyncTick]);

  const report = useMemo(
    () =>
      buildFinanceiroMensalReport({
        lojas: effectiveLojas,
        pedidos: effectivePedidos,
        repassesMap,
        year: selectedYear,
        month: selectedMonth,
        taxaPct: configuredTaxaPct,
      }),
    [effectiveLojas, effectivePedidos, repassesMap, selectedYear, selectedMonth, configuredTaxaPct]
  );

  const handlePayRepasse = async (row: FinanceiroLojaRow) => {
    const key = buildRepasseRecordKey(selectedYear, selectedMonth, row.lojaId);
    if (savingKey === key) return;
    const pendingCents = row.pendingRepasseCents ?? (row.status === 'PAGO' ? 0 : row.repasseCents);
    if (pendingCents <= 0) {
      onNotifyRef.current('err', `O repasse de ${row.lojaNome} já está pago e não há novo saldo pendente.`);
      return;
    }
    setSavingKey(key);
    try {
      const todayIso = getTodayIsoDateLocal();
      const result = await payStoreRepasseUnified({
        lojaId: row.lojaId,
        lojaNome: row.lojaNome,
        cidade: row.cidade,
        year: selectedYear,
        month: selectedMonth,
        dataPix: todayIso,
        formaPagamento: 'Pix',
        admNome: admNome || 'ADM',
        taxaPct: configuredTaxaPct,
      });
      setRepassesMap((prev) => {
        const next = { ...prev };
        for (const rec of result.savedRecords) {
          next[buildRepasseRecordKey(rec.year, rec.month, rec.lojaId)] = rec;
        }
        return next;
      });
      onRepasseChanged?.();
      onNotifyRef.current(
        'ok',
        `Repasse de ${formatBRL(result.totalPaidCents / 100)} para ${row.lojaNome} (${report.label}) pago em ${formatIsoDateBR(todayIso)} e sincronizado com Caixa e Loja.`
      );
    } catch (err: unknown) {
      onNotifyRef.current(
        'err',
        err instanceof Error
          ? err.message
          : 'Não foi possível registrar o pagamento do repasse.'
      );
    } finally {
      setSavingKey(null);
    }
  };

  if (!isMainAdmin) return null;

  return (
    <div className="space-y-5">
      {/* Cabeçalho + Filtros Mês/Ano + Atualizar + Exportar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-orange-200">
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Landmark className="w-5 h-5 text-[#FF6A00]" />
            Financeiro
          </h1>
          <p className="text-xs text-slate-500">
            Fechamento mensal por loja considerando apenas pedidos pagos já salvos no sistema.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-2.5 h-9">
            <label htmlFor="fin-month" className="text-[11px] font-bold text-slate-500">
              Mês:
            </label>
            <select
              id="fin-month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              className="text-xs font-extrabold text-slate-900 bg-transparent focus:outline-none cursor-pointer"
            >
              {MONTH_LABELS_PT.map((label, idx) => (
                <option key={label} value={idx + 1}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-2.5 h-9">
            <label htmlFor="fin-year" className="text-[11px] font-bold text-slate-500">
              Ano:
            </label>
            <select
              id="fin-year"
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="text-xs font-extrabold text-slate-900 bg-transparent focus:outline-none cursor-pointer font-mono-num"
            >
              {availableYears.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            disabled={loadingOrders}
            onClick={() => void loadDirectOrdersAndStores()}
            className="h-9 px-3 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            title="Recarregar pedidos pagos diretamente do banco"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingOrders ? 'animate-spin' : ''}`} />
            Atualizar
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setExportOpen((v) => !v)}
              className="h-9 px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              Exportar
            </button>
            {exportOpen && (
              <>
                <button
                  type="button"
                  aria-label="Fechar menu de exportação"
                  className="fixed inset-0 z-20 cursor-default"
                  onClick={() => setExportOpen(false)}
                />
                <div className="absolute right-0 mt-1.5 w-48 bg-white border border-slate-200 rounded-xl shadow-lg z-30 py-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      exportFinanceiroExcel(report);
                      setExportOpen(false);
                      onNotifyRef.current('ok', `Planilha Excel de ${report.label} baixada!`);
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs font-bold text-slate-800 hover:bg-[#FFF4EC] hover:text-[#C24A00] inline-flex items-center gap-2 cursor-pointer"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-emerald-600 shrink-0" />
                    Exportar Excel (.csv)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      exportFinanceiroPdf(report);
                      setExportOpen(false);
                      onNotifyRef.current('ok', `Relatório PDF de ${report.label} baixado!`);
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs font-bold text-slate-800 hover:bg-[#FFF4EC] hover:text-[#C24A00] inline-flex items-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#FF6A00] shrink-0" />
                    Exportar PDF (.pdf)
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {ordersLoadError && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700 flex flex-wrap items-center justify-between gap-2">
          <span>{ordersLoadError}</span>
          <button
            type="button"
            onClick={() => void loadDirectOrdersAndStores()}
            className="h-7 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-extrabold cursor-pointer"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {/* 3 Cards de Resumo do Mês */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
            Total que entrou
          </p>
          <p className="text-2xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1">
            {formatBRL(report.totals.vendidoCents / 100)}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            {loadingOrders && effectivePedidos.length === 0
              ? 'Carregando pedidos...'
              : `${report.totals.pedidosCount} pedido(s) pago(s) · Subtotal `}
            {!(loadingOrders && effectivePedidos.length === 0) && (
              <span className="font-mono-num font-bold text-slate-700">
                {formatBRL(report.totals.subtotalCents / 100)}
              </span>
            )}
          </p>
        </div>

        <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-800">
            Total de repasse (Lojas)
          </p>
          <p className="text-2xl font-extrabold font-mono-num tabular-nums text-emerald-700 mt-1">
            {formatBRL(report.totals.repasseCents / 100)}
          </p>
          <p className="text-[11px] text-emerald-800/80 mt-1">
            {loadingRepasses
              ? 'Atualizando status...'
              : `${report.totals.pagoCount} paga(s) · ${report.totals.pendenteCount} pendente(s)`}
          </p>
        </div>

        <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-4 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#C24A00]">
            Total que é meu (Taxa {formatFinanceiroTaxaPct(report.taxaPct)}% + Frete)
          </p>
          <p className="text-2xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-1">
            {formatBRL(report.totals.meuTotalCents / 100)}
          </p>
          <p className="text-[11px] text-slate-600 font-mono-num mt-1">
            Taxa {formatBRL(report.totals.taxaCents / 100)} + Frete{' '}
            {formatBRL(report.totals.freteCents / 100)}
          </p>
        </div>
      </div>

      {/* Tabela por Loja */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        {/* Lista vertical no celular (Financeiro por Loja) */}
        <div className="md:hidden divide-y divide-slate-200 text-xs">
          {loadingOrders && report.rows.length === 0 ? (
            <p className="py-10 px-4 text-center text-slate-500">
              Carregando pedidos pagos de <strong>{report.label}</strong>...
            </p>
          ) : report.rows.length === 0 ? (
            <p className="py-10 px-4 text-center text-slate-500">
              Nenhum pedido pago encontrado em <strong>{report.label}</strong>.
            </p>
          ) : (
            report.rows.map((row) => {
              const rowKey = buildRepasseRecordKey(
                selectedYear,
                selectedMonth,
                row.lojaId
              );
              const isBusy = savingKey === rowKey;
              const isPago = row.status === 'PAGO';
              return (
                <div key={rowKey} className="p-3.5 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="font-extrabold text-sm text-slate-900 break-words">
                          {row.lojaNome}
                        </p>
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-extrabold font-mono-num text-slate-700">
                          #{row.lojaId}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        {row.pedidosCount} pedido(s) pago(s)
                        {row.cidade ? ` · ${row.cidade}` : ''}
                      </p>
                    </div>
                    {isPago ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-extrabold shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        Pago
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-extrabold shrink-0">
                        <Clock className="w-3 h-3" />
                        Pendente
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-[11px] bg-slate-50 border border-slate-100 rounded-lg p-2.5 font-mono-num">
                    <span className="text-slate-600">
                      Subtotal: <strong className="text-slate-900">{formatBRL(row.subtotalCents / 100)}</strong>
                    </span>
                    <span className="text-[#FF6A00]">
                      Taxa ({formatFinanceiroTaxaPct(row.taxaPct)}%): <strong>{formatBRL(row.taxaCents / 100)}</strong>
                    </span>
                    <span className="text-slate-600">
                      Frete (sep.): <strong className="text-slate-800">{formatBRL(row.freteCents / 100)}</strong>
                    </span>
                    <span className="text-emerald-700">
                      Repasse: <strong>{formatBRL(row.repasseCents / 100)}</strong>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-[11px] text-slate-500 font-mono-num space-y-0.5">
                      <p>
                        Pix: {row.dataPix ? formatIsoDateBR(row.dataPix) : '—'}
                      </p>
                      {row.hasPartialPayout && (row.paidRepasseCents ?? 0) > 0 && (
                        <p className="text-[10px] font-bold text-emerald-700">
                          Já pago: {formatBRL((row.paidRepasseCents ?? 0) / 100)} · Novo pendente: {formatBRL((row.pendingRepasseCents ?? 0) / 100)}
                        </p>
                      )}
                    </div>
                    {isPago ? (
                      <span className="h-8 px-3 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 text-[11px] font-extrabold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Quitado
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={isBusy || loadingRepasses}
                        onClick={() => void handlePayRepasse(row)}
                        className="h-8 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50 whitespace-nowrap"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isBusy
                          ? 'Salvando...'
                          : row.hasPartialPayout
                            ? `Pagar ${formatBRL((row.pendingRepasseCents ?? 0) / 100)}`
                            : 'Marcar como pago'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
          <div className="p-3.5 bg-[#FFF4EC] border-t-2 border-[#FF6A00] space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between font-extrabold text-slate-900">
              <span>TOTAL ({report.rows.length} loja{report.rows.length === 1 ? '' : 's'})</span>
              <span className="font-mono-num">{formatBRL(report.totals.vendidoCents / 100)}</span>
            </div>
            <div className="grid grid-cols-2 gap-1 font-mono-num">
              <span>Subtotal: <strong>{formatBRL(report.totals.subtotalCents / 100)}</strong></span>
              <span className="text-[#FF6A00]">Taxa: <strong>{formatBRL(report.totals.taxaCents / 100)}</strong></span>
              <span>Frete: <strong>{formatBRL(report.totals.freteCents / 100)}</strong></span>
              <span className="text-emerald-700">Repasse: <strong>{formatBRL(report.totals.repasseCents / 100)}</strong></span>
            </div>
            <p className="font-bold text-[#C24A00] font-mono-num">
              Total BTM (Taxa + Frete): {formatBRL(report.totals.meuTotalCents / 100)}
            </p>
          </div>
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs min-w-[820px]">
            <thead>
              <tr className="bg-slate-900 text-white text-[11px] font-bold uppercase">
                <th className="py-3 px-4">Loja</th>
                <th className="py-3 px-3 text-right">Subtotal (produtos)</th>
                <th className="py-3 px-3 text-right">Taxa (atual {formatFinanceiroTaxaPct(report.taxaPct)}%)</th>
                <th className="py-3 px-3 text-right">Frete (separado)</th>
                <th className="py-3 px-3 text-right">Repasse</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-3 text-center">Data do Pix</th>
                <th className="py-3 px-4 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loadingOrders && report.rows.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 px-4 text-center text-slate-500">
                    Carregando pedidos pagos de <strong>{report.label}</strong>...
                  </td>
                </tr>
              ) : report.rows.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 px-4 text-center text-slate-500">
                    Nenhum pedido pago encontrado em <strong>{report.label}</strong>.
                  </td>
                </tr>
              ) : (
                report.rows.map((row) => {
                  const rowKey = buildRepasseRecordKey(
                    selectedYear,
                    selectedMonth,
                    row.lojaId
                  );
                  const isBusy = savingKey === rowKey;
                  const isPago = row.status === 'PAGO';
                  return (
                    <tr
                      key={rowKey}
                      className="hover:bg-[#FFF9F4] transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="font-extrabold text-slate-900">
                            {row.lojaNome}
                          </p>
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-extrabold font-mono-num text-slate-700">
                            #{row.lojaId}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {row.pedidosCount} pedido(s) pago(s)
                          {row.cidade ? ` · ${row.cidade}` : ''}
                        </p>
                      </td>
                      <td className="py-3 px-3 text-right font-mono-num font-bold text-slate-900">
                        {formatBRL(row.subtotalCents / 100)}
                      </td>
                      <td className="py-3 px-3 text-right font-mono-num font-bold text-[#FF6A00]">
                        {formatBRL(row.taxaCents / 100)}
                        {row.taxaPct !== report.taxaPct && (
                          <span className="block text-[10px] font-semibold text-slate-500">
                            ({formatFinanceiroTaxaPct(row.taxaPct)}%)
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-right font-mono-num font-semibold text-slate-600">
                        {formatBRL(row.freteCents / 100)}
                      </td>
                      <td className="py-3 px-3 text-right font-mono-num font-extrabold text-emerald-700">
                        {formatBRL(row.repasseCents / 100)}
                        {row.hasPartialPayout && (row.paidRepasseCents ?? 0) > 0 && (
                          <span className="block text-[10px] font-bold text-amber-700">
                            Pend.: {formatBRL((row.pendingRepasseCents ?? 0) / 100)}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-center">
                        {isPago ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-extrabold">
                            <CheckCircle2 className="w-3 h-3" />
                            Pago
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-extrabold">
                            <Clock className="w-3 h-3" />
                            {row.hasPartialPayout ? 'Novo pend.' : 'Pendente'}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-center font-mono-num text-slate-700">
                        {row.dataPix ? formatIsoDateBR(row.dataPix) : '—'}
                        {row.hasPartialPayout && (row.paidRepasseCents ?? 0) > 0 && (
                          <span className="block text-[10px] font-bold text-emerald-700">
                            Pago: {formatBRL((row.paidRepasseCents ?? 0) / 100)}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        {isPago ? (
                          <span className="h-8 px-2.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 text-[11px] font-extrabold inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Quitado
                          </span>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy || loadingRepasses}
                            onClick={() => void handlePayRepasse(row)}
                            className="h-8 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50 whitespace-nowrap"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {isBusy
                              ? 'Salvando...'
                              : row.hasPartialPayout
                                ? `Pagar ${formatBRL((row.pendingRepasseCents ?? 0) / 100)}`
                                : 'Marcar como pago'}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
            <tfoot>
              <tr className="bg-[#FFF4EC] border-t-2 border-[#FF6A00] text-slate-900 font-extrabold">
                <td className="py-3.5 px-4">
                  TOTAL ({report.rows.length} loja{report.rows.length === 1 ? '' : 's'})
                  <span className="block text-[10px] font-semibold text-slate-600">
                    Total que entrou:{' '}
                    <strong className="font-mono-num text-slate-900">
                      {formatBRL(report.totals.vendidoCents / 100)}
                    </strong>
                  </span>
                </td>
                <td className="py-3.5 px-3 text-right font-mono-num text-sm">
                  {formatBRL(report.totals.subtotalCents / 100)}
                </td>
                <td className="py-3.5 px-3 text-right font-mono-num text-sm text-[#FF6A00]">
                  {formatBRL(report.totals.taxaCents / 100)}
                </td>
                <td className="py-3.5 px-3 text-right font-mono-num text-sm text-slate-700">
                  {formatBRL(report.totals.freteCents / 100)}
                </td>
                <td className="py-3.5 px-3 text-right font-mono-num text-sm text-emerald-700">
                  {formatBRL(report.totals.repasseCents / 100)}
                </td>
                <td colSpan={3} className="py-3.5 px-4 text-right text-[11px] font-bold text-[#C24A00]">
                  Total BTM (Taxa + Frete): {formatBRL(report.totals.meuTotalCents / 100)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 text-[11px] text-slate-500 flex flex-wrap items-center justify-between gap-2">
          <span>
            Fórmula: <strong>Repasse = Subtotal dos produtos − Taxa do pedido</strong> · Taxa atual para <strong>pedidos novos: {formatFinanceiroTaxaPct(report.taxaPct)}%</strong> ·{' '}
            <strong>Frete separado (não entra na conta da loja)</strong> ·{' '}
            <strong>Total BTM = Taxa + Frete</strong> · Repasses pagos e pendentes já formados não são recalculados.
          </span>
          <span>Status de repasse salvo separadamente por loja no banco de dados.</span>
        </div>
      </div>
    </div>
  );
};
