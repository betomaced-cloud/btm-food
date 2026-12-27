import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  MessageCircle,
  Motorbike,
  Phone,
  RotateCcw,
  ShieldAlert,
  Store,
  Trash2,
  User,
  Volume2,
} from 'lucide-react';
import { playDriverAlertTest } from '../../lib/driverAlertAudio.ts';
import {
  BootstrapData,
  Entregador,
  Pedido,
  PedidoTravadoEvaluation,
  evaluatePedidoTravado,
  formatBRL,
  formatDateTime,
  formatOrderStatusLabel,
  formatStuckDuration,
} from '../../types/btm.ts';

export interface AdmStuckOrdersSafetyNetProps {
  data: BootstrapData;
  isMainAdmin: boolean;
  admNome: string;
  lockedCity?: string;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  onRefresh: () => Promise<void>;
  onNotify: (type: 'ok' | 'err', text: string) => void;
  enableSideEffects?: boolean;
}

interface StuckOrderEntry {
  pedido: Pedido;
  evalInfo: PedidoTravadoEvaluation;
  clienteTelefone: string;
  lojaNome: string;
  lojaCidade: string;
}

function onlyDigits(v: string | null | undefined): string {
  return String(v ?? '').replace(/\D/g, '');
}

function buildWhatsAppHref(phone: string, pedidoId: number, clienteNome: string): string | null {
  const digits = onlyDigits(phone);
  if (digits.length < 10) return null;
  const brDigits = digits.startsWith('55') ? digits : `55${digits}`;
  const msg = encodeURIComponent(
    `Olá ${clienteNome || ''}, aqui é do suporte BTMFood sobre seu pedido pago #${pedidoId}. Estamos resolvendo a sua entrega agora.`
  );
  return `https://wa.me/${brDigits}?text=${msg}`;
}

export const AdmStuckOrdersSafetyNet: React.FC<AdmStuckOrdersSafetyNetProps> = ({
  data,
  isMainAdmin,
  admNome,
  lockedCity = '',
  apiFetch,
  onRefresh,
  onNotify,
  enableSideEffects = true,
}) => {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [selectedDriverByOrder, setSelectedDriverByOrder] = useState<Record<number, string>>({});
  const [confirmRefundId, setConfirmRefundId] = useState<number | null>(null);
  const [actionBusyId, setActionBusyId] = useState<number | null>(null);
  const [errorByOrder, setErrorByOrder] = useState<Record<number, string>>({});
  const [soundMuted, setSoundMuted] = useState<boolean>(false);

  const alertedOrderIdsRef = useRef<Set<number>>(new Set());
  const lastSyncMsRef = useRef<number>(0);
  const legacySimCleanupRanRef = useRef<boolean>(false);

  // Atualiza cronômetro de tempo parado a cada 15 segundos
  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 15000);
    return () => window.clearInterval(id);
  }, []);

  const lojasById = useMemo(() => {
    const map = new Map<number, { nome: string; cidade: string }>();
    for (const l of data.lojas) {
      map.set(l.id, { nome: l.nome, cidade: l.cidade || '' });
    }
    return map;
  }, [data.lojas]);

  const clientesById = useMemo(() => {
    const map = new Map<number, { nome: string; telefone: string }>();
    for (const c of data.clientes) {
      map.set(c.id, { nome: c.nome, telefone: c.telefone || '' });
    }
    return map;
  }, [data.clientes]);

  const eligibleDrivers = useMemo<Entregador[]>(() => {
    return data.entregadores
      .filter(
        (e) =>
          e.aprovadoAdm !== false &&
          !e.bloqueado &&
          e.status !== 'RESERVA'
      )
      .sort((a, b) => {
        const aScore = a.status === 'ONLINE' ? 0 : 1;
        const bScore = b.status === 'ONLINE' ? 0 : 1;
        if (aScore !== bScore) return aScore - bScore;
        return a.nome.localeCompare(b.nome, 'pt-BR');
      });
  }, [data.entregadores]);

  const stuckOrders = useMemo<StuckOrderEntry[]>(() => {
    const normLocked = lockedCity.trim().toLowerCase();
    const list: StuckOrderEntry[] = [];
    for (const p of data.pedidos) {
      const evalInfo = evaluatePedidoTravado(p, nowMs);
      if (!evalInfo.isTravado) continue;
      const lojaInfo = lojasById.get(p.lojaId);
      const lojaCidade = lojaInfo?.cidade || '';
      if (normLocked && lojaCidade.toLowerCase() && !lojaCidade.toLowerCase().includes(normLocked)) {
        continue;
      }
      const cliInfo = p.clienteId ? clientesById.get(p.clienteId) : undefined;
      list.push({
        pedido: p,
        evalInfo,
        clienteTelefone: cliInfo?.telefone || '',
        lojaNome: lojaInfo?.nome || `Loja #${p.lojaId}`,
        lojaCidade,
      });
    }
    return list.sort((a, b) => b.evalInfo.minutosParado - a.evalInfo.minutosParado);
  }, [data.pedidos, nowMs, lojasById, clientesById, lockedCity]);

  const lastMpRefundSyncRef = useRef<number>(0);

  // Limpeza automática única de pedido fictício de simulação anterior que tenha ficado travado na tela
  useEffect(() => {
    if (!enableSideEffects || !isMainAdmin || legacySimCleanupRanRef.current) return;
    const hasLegacySim = stuckOrders.some(
      (entry) =>
        Boolean(entry.pedido.isSimulacaoTeste) ||
        String(entry.pedido.mpPaymentId ?? '').startsWith('SIM_TEST_')
    );
    if (!hasLegacySim) return;
    try {
      if (window.localStorage.getItem('btm_cleaned_legacy_sim_stuck_v1') === '1') {
        return;
      }
      window.localStorage.setItem('btm_cleaned_legacy_sim_stuck_v1', '1');
    } catch {
      // ignora se localStorage estiver indisponível
    }
    legacySimCleanupRanRef.current = true;
    void apiFetch<{ removedCount?: number }>('/api/adm/pedidos-travados/limpar-simulacoes', {
      method: 'POST',
      body: JSON.stringify({}),
    })
      .then((res) => {
        if (res && Number(res.removedCount) > 0) {
          return onRefresh();
        }
      })
      .catch(() => {});
  }, [enableSideEffects, isMainAdmin, stuckOrders, apiFetch, onRefresh]);

  // Persiste flag pedidoTravado no Firestore automaticamente quando detectado pelo ADM
  useEffect(() => {
    if (!enableSideEffects || !isMainAdmin) return;
    const needsSync = stuckOrders.some((entry) => entry.evalInfo.precisaPersistirFlag);
    if (!needsSync) return;
    const now = Date.now();
    if (now - lastSyncMsRef.current < 20000) return;
    lastSyncMsRef.current = now;
    void apiFetch('/api/adm/pedidos-travados/sync', { method: 'POST' })
      .then(() => onRefresh())
      .catch(() => {});
  }, [enableSideEffects, isMainAdmin, stuckOrders, apiFetch, onRefresh]);

  // Sincroniza automaticamente com o Mercado Pago pedidos pagos travados ou com devolução pendente
  useEffect(() => {
    if (!enableSideEffects || !isMainAdmin) return;
    const hasPendingOnlineToCheck =
      stuckOrders.length > 0 ||
      data.pedidos.some(
        (p) =>
          p.status !== 'REEMBOLSADO' &&
          (p.status === 'CANCELADO' || p.status === 'DEVOLVIDO' || p.status === 'NAO_DEVOLVIDO') &&
          Boolean(p.pixConfirmado) &&
          String(p.formaPagamento ?? '').toUpperCase() !== 'DINHEIRO'
      );
    if (!hasPendingOnlineToCheck) return;
    const now = Date.now();
    if (now - lastMpRefundSyncRef.current < 60_000) return;
    lastMpRefundSyncRef.current = now;
    void apiFetch<{ syncedCount?: number; syncedPedidoIds?: number[] }>(
      '/api/adm/pedidos/sync-mp-reembolsos',
      { method: 'POST' }
    )
      .then((res) => {
        if (res && Number(res.syncedCount) > 0) {
          onNotify(
            'ok',
            `Sincronizado com o Mercado Pago: ${res.syncedCount} pedido(s) (${(
              res.syncedPedidoIds ?? []
            )
              .map((id) => `#${id}`)
              .join(', ')}) atualizado(s) para Reembolsado.`
          );
          return onRefresh();
        }
      })
      .catch(() => {});
  }, [enableSideEffects, isMainAdmin, stuckOrders.length, data.pedidos, apiFetch, onRefresh, onNotify]);

  // Dispara som + notificação do navegador quando surgir novo pedido pago travado
  useEffect(() => {
    if (!enableSideEffects) return;
    const newlyDetected = stuckOrders.filter(
      (entry) => !alertedOrderIdsRef.current.has(entry.pedido.id)
    );
    if (newlyDetected.length === 0) return;

    for (const entry of newlyDetected) {
      alertedOrderIdsRef.current.add(entry.pedido.id);
    }

    if (!soundMuted) {
      try {
        void playDriverAlertTest();
      } catch {
        // navegador pode exigir interação prévia para áudio
      }
    }

    if (typeof window !== 'undefined' && 'Notification' in window) {
      const first = newlyDetected[0];
      const bodyText = `Pedido #${first.pedido.id} (${first.pedido.clienteNome}) · ${first.evalInfo.motivoLabel} · ${formatBRL(
        first.pedido.valorTotal
      )}`;
      if (Notification.permission === 'granted') {
        try {
          new Notification(
            `🚨 ${stuckOrders.length} pedido(s) pago(s) travado(s) no BTMFood`,
            { body: bodyText }
          );
        } catch {
          // ignora restrição de contexto
        }
      }
    }
  }, [stuckOrders, soundMuted]);

  const handleAssignDriver = async (pedidoId: number) => {
    if (!isMainAdmin) return;
    const driverId = Number(selectedDriverByOrder[pedidoId] || 0);
    if (!driverId) {
      setErrorByOrder((prev) => ({
        ...prev,
        [pedidoId]: 'Selecione um entregador aprovado antes de atribuir.',
      }));
      return;
    }
    setActionBusyId(pedidoId);
    setErrorByOrder((prev) => ({ ...prev, [pedidoId]: '' }));
    try {
      await apiFetch(`/api/adm/pedidos/${pedidoId}/atribuir-entregador`, {
        method: 'POST',
        body: JSON.stringify({ entregadorId: driverId }),
      });
      onNotify('ok', `Entregador atribuído manualmente ao pedido #${pedidoId}.`);
      await onRefresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro ao atribuir entregador.';
      setErrorByOrder((prev) => ({ ...prev, [pedidoId]: msg }));
      onNotify('err', msg);
    } finally {
      setActionBusyId(null);
    }
  };

  const handleCancelAndRefund = async (pedidoId: number) => {
    if (!isMainAdmin) return;
    setActionBusyId(pedidoId);
    setErrorByOrder((prev) => ({ ...prev, [pedidoId]: '' }));
    try {
      const res = await apiFetch<{
        pedido: Pedido;
        refundId: string;
        refundedAmount: string;
        isSimulation: boolean;
        alreadyRefunded?: boolean;
      }>(`/api/adm/pedidos/${pedidoId}/cancelar-reembolsar`, {
        method: 'POST',
        body: JSON.stringify({
          admNome,
          motivo: 'Cancelado e reembolsado pelo ADM (pedido pago travado)',
        }),
      });
      setConfirmRefundId(null);
      onNotify(
        'ok',
        res.alreadyRefunded
          ? `Pedido #${pedidoId} já estava reembolsado no Mercado Pago (${formatBRL(res.refundedAmount)}) — status sincronizado · ID: ${res.refundId}`
          : `Pedido #${pedidoId} cancelado e reembolsado (${formatBRL(res.refundedAmount)}) · ID: ${
              res.refundId
            }${res.isSimulation ? ' [SIMULAÇÃO]' : ''}`
      );
      await onRefresh();
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Falha ao reembolsar no Mercado Pago. Alerta mantido.';
      setErrorByOrder((prev) => ({ ...prev, [pedidoId]: msg }));
      onNotify('err', msg);
    } finally {
      setActionBusyId(null);
    }
  };

  const handleMarkResolved = async (pedidoId: number) => {
    if (!isMainAdmin) return;
    setActionBusyId(pedidoId);
    setErrorByOrder((prev) => ({ ...prev, [pedidoId]: '' }));
    try {
      await apiFetch(`/api/adm/pedidos/${pedidoId}/marcar-resolvido`, {
        method: 'POST',
      });
      onNotify('ok', `Alerta do pedido #${pedidoId} marcado como resolvido.`);
      await onRefresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro ao marcar como resolvido.';
      setErrorByOrder((prev) => ({ ...prev, [pedidoId]: msg }));
      onNotify('err', msg);
    } finally {
      setActionBusyId(null);
    }
  };

  const handleRemoveSimulation = async (pedidoId: number) => {
    if (!isMainAdmin) return;
    setActionBusyId(pedidoId);
    setErrorByOrder((prev) => ({ ...prev, [pedidoId]: '' }));
    try {
      await apiFetch('/api/adm/pedidos-travados/limpar-simulacoes', {
        method: 'POST',
        body: JSON.stringify({ pedidoId }),
      });
      onNotify('ok', `Simulação de teste #${pedidoId} removida.`);
      await onRefresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro ao remover simulação.';
      setErrorByOrder((prev) => ({ ...prev, [pedidoId]: msg }));
      onNotify('err', msg);
    } finally {
      setActionBusyId(null);
    }
  };

  // Sem pedido pago travado: não exibe faixa nenhuma na tela (a detecção e sincronização acima continuam ativas em segundo plano)
  if (stuckOrders.length === 0) {
    return null;
  }

  return (
    <div className="relative z-20 px-3 pt-3 sm:px-5 lg:px-6">
      <div
        role="alert"
        className="rounded-2xl border-2 border-red-600 bg-red-50 shadow-lg overflow-hidden"
      >
        {/* Cabeçalho vermelho de alerta crítico */}
        <div className="bg-red-600 text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0 animate-pulse">
              <ShieldAlert className="w-5 h-5 text-white" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-sm sm:text-base font-black tracking-tight">
                  REDE DE SEGURANÇA: PEDIDOS PAGOS TRAVADOS
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-white text-red-700 text-xs font-black">
                  {stuckOrders.length} travado{stuckOrders.length > 1 ? 's' : ''}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-red-100 font-medium">
                Pedidos pagos parados há mais de 10 min na loja ou 15 min sem entregador. Resolva ou reembolse sem excluir o pedido.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setSoundMuted((v) => !v)}
              className="h-8 px-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              title={soundMuted ? 'Reativar som de alerta' : 'Silenciar som de alerta'}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{soundMuted ? 'Som mudo' : 'Alerta sonoro'}</span>
            </button>
          </div>
        </div>

          {/* Lista de pedidos travados */}
          <div className="p-3 sm:p-4 space-y-3">
            {stuckOrders.map(({ pedido: p, evalInfo, clienteTelefone, lojaNome, lojaCidade }) => {
              const isBusy = actionBusyId === p.id;
              const waHref = buildWhatsAppHref(clienteTelefone, p.id, p.clienteNome);
              const errMsg = errorByOrder[p.id] || '';
              const isConfirmingRefund = confirmRefundId === p.id;

              return (
                <div
                  key={`stuck-${p.id}`}
                  className="rounded-xl bg-white border-2 border-red-300 p-3.5 shadow-xs space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono font-black text-base text-red-700">
                          Pedido #{p.id}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-red-600 text-white text-[11px] font-black inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Parado há {formatStuckDuration(evalInfo.minutosParado)}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-bold">
                          {formatOrderStatusLabel(p.status, p)}
                        </span>
                        {p.isSimulacaoTeste && (
                          <span className="px-2 py-0.5 rounded-md bg-purple-100 text-purple-900 border border-purple-300 text-[10px] font-black uppercase">
                            Simulação Teste (sem dinheiro real)
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-extrabold text-red-800 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-red-600" />
                        <span>{evalInfo.motivoLabel}</span>
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-base font-black text-slate-900 font-mono">
                        {formatBRL(p.valorTotal)}
                      </p>
                      <p className="text-[11px] font-bold text-slate-600">
                        {p.formaPagamento} · Pago {p.mpPaymentId ? `· MP #${p.mpPaymentId}` : ''}
                      </p>
                    </div>
                  </div>

                  {/* Dados completos (ADM): Cliente, WhatsApp/Telefone e Loja */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs bg-red-50/60 border border-red-200 rounded-lg p-2.5">
                    <div className="flex items-start gap-2 min-w-0">
                      <User className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase text-slate-500">Cliente</p>
                        <p className="font-extrabold text-slate-900 truncate">{p.clienteNome}</p>
                        {clienteTelefone ? (
                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <a
                              href={`tel:${onlyDigits(clienteTelefone)}`}
                              className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-800 hover:underline"
                            >
                              <Phone className="w-3 h-3 text-slate-600" />
                              {clienteTelefone}
                            </a>
                            {waHref && (
                              <a
                                href={waHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-extrabold"
                              >
                                <MessageCircle className="w-3 h-3" />
                                WhatsApp
                              </a>
                            )}
                          </div>
                        ) : (
                          <p className="text-[11px] text-slate-500">Telefone não cadastrado</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start gap-2 min-w-0">
                      <Store className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase text-slate-500">Loja</p>
                        <p className="font-extrabold text-slate-900 truncate">{lojaNome}</p>
                        {lojaCidade && (
                          <p className="text-[11px] text-slate-600 truncate">{lojaCidade}</p>
                        )}
                      </div>
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase text-slate-500">Detalhes</p>
                      <p className="text-[11px] text-slate-700 truncate" title={p.enderecoEntrega}>
                        {p.enderecoEntrega}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        Pago/criado: {formatDateTime(p.pagoEm || p.createdAt)}
                      </p>
                    </div>
                  </div>

                  {errMsg && (
                    <div className="rounded-lg bg-red-100 border border-red-400 px-3 py-2 text-xs font-bold text-red-900">
                      Erro: {errMsg}
                    </div>
                  )}

                  {/* Ações exclusivas do ADM */}
                  {isMainAdmin ? (
                    <div className="pt-1 border-t border-red-100 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          aria-label={`Selecionar entregador para pedido #${p.id}`}
                          value={selectedDriverByOrder[p.id] ?? ''}
                          onChange={(e) =>
                            setSelectedDriverByOrder((prev) => ({
                              ...prev,
                              [p.id]: e.target.value,
                            }))
                          }
                          disabled={isBusy}
                          className="h-9 flex-1 min-w-[190px] rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-900"
                        >
                          <option value="">Selecionar entregador aprovado...</option>
                          {eligibleDrivers.map((ent) => (
                            <option key={ent.id} value={String(ent.id)}>
                              {ent.nome} ({ent.status === 'ONLINE' ? 'Online' : ent.status}
                              {ent.cidade ? ` · ${ent.cidade}` : ''})
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleAssignDriver(p.id)}
                          className="h-9 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          <Motorbike className="w-4 h-4" />
                          <span>Atribuir entregador manualmente</span>
                        </button>

                        {!isConfirmingRefund ? (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => setConfirmRefundId(p.id)}
                            className="h-9 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Cancelar e reembolsar</span>
                          </button>
                        ) : (
                          <div className="flex items-center gap-1.5 bg-red-100 border border-red-400 rounded-lg px-2 py-1">
                            <span className="text-[11px] font-black text-red-900">
                              Confirmar reembolso {formatBRL(p.valorTotal)}?
                            </span>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleCancelAndRefund(p.id)}
                              className="h-7 px-2.5 rounded-md bg-red-700 hover:bg-red-800 text-white text-[11px] font-black cursor-pointer disabled:opacity-50"
                            >
                              {isBusy ? 'Reembolsando...' : 'Sim, reembolsar'}
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setConfirmRefundId(null)}
                              className="h-7 px-2 rounded-md bg-white border border-slate-300 text-slate-700 text-[11px] font-bold cursor-pointer"
                            >
                              Voltar
                            </button>
                          </div>
                        )}

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleMarkResolved(p.id)}
                          className="h-9 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Marcar como resolvido</span>
                        </button>

                        {(p.isSimulacaoTeste || String(p.mpPaymentId ?? '').startsWith('SIM_TEST_')) && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleRemoveSimulation(p.id)}
                            className="h-9 px-3 rounded-lg bg-purple-700 hover:bg-purple-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remover simulação</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <p className="text-[11px] font-bold text-red-700">
                      Somente o ADM principal pode atribuir entregador manualmente, reembolsar ou resolver este alerta.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
    </div>
  );
};
