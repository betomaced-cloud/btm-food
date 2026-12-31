import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MessageSquare,
  Motorbike,
  ShoppingBag,
  Star,
  Store,
  Trash2,
} from 'lucide-react';
import { FeedbackItem, formatDateTime } from '../../types/btm.ts';

export interface AdmFeedbacksTabProps {
  feedbacks: FeedbackItem[];
  loading?: boolean;
  busy?: boolean;
  onMarkRead: (id: number) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

type StatusFilter = 'TODOS' | 'NAO_LIDOS' | 'LIDOS';
type PortalFilter = 'TODOS' | 'LOJA' | 'CLIENTE' | 'ENTREGADOR';

const PORTAL_META: Record<
  FeedbackItem['portal'],
  { label: string; badgeClass: string; icon: React.ReactNode }
> = {
  LOJA: {
    label: 'App Loja',
    badgeClass: 'bg-orange-50 text-[#CC5200] border-orange-200',
    icon: <Store className="w-3.5 h-3.5 shrink-0" />,
  },
  CLIENTE: {
    label: 'App Cliente',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: <ShoppingBag className="w-3.5 h-3.5 shrink-0" />,
  },
  ENTREGADOR: {
    label: 'App Entregador',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    icon: <Motorbike className="w-3.5 h-3.5 shrink-0" />,
  },
};

const renderStars = (nota: number, sizeClass = 'w-4 h-4') => {
  const safeNota = Math.min(5, Math.max(0, Math.round(Number(nota) || 0)));
  return (
    <div
      className="inline-flex items-center gap-0.5 shrink-0"
      aria-label={`Nota ${safeNota} de 5 estrelas`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${sizeClass} ${
            star <= safeNota
              ? 'text-amber-500 fill-amber-400'
              : 'text-neutral-300 fill-neutral-100'
          }`}
        />
      ))}
    </div>
  );
};

export const AdmFeedbacksTab: React.FC<AdmFeedbacksTabProps> = ({
  feedbacks,
  loading = false,
  busy = false,
  onMarkRead,
  onDelete,
}) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('TODOS');
  const [portalFilter, setPortalFilter] = useState<PortalFilter>('TODOS');
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [pendingId, setPendingId] = useState<number | null>(null);

  const sortedFeedbacks = useMemo(() => {
    return [...feedbacks].sort((a, b) => {
      const ta = new Date(a.createdAt || 0).getTime() || 0;
      const tb = new Date(b.createdAt || 0).getTime() || 0;
      if (tb !== ta) return tb - ta;
      return Number(b.id || 0) - Number(a.id || 0);
    });
  }, [feedbacks]);

  const stats = useMemo(() => {
    const total = sortedFeedbacks.length;
    const sum = sortedFeedbacks.reduce(
      (acc, fb) => acc + Math.min(5, Math.max(1, Number(fb.nota) || 0)),
      0
    );
    const average = total > 0 ? sum / total : 0;
    const unread = sortedFeedbacks.filter((fb) => fb.lido !== true).length;
    const byPortal = {
      LOJA: sortedFeedbacks.filter((fb) => fb.portal === 'LOJA').length,
      CLIENTE: sortedFeedbacks.filter((fb) => fb.portal === 'CLIENTE').length,
      ENTREGADOR: sortedFeedbacks.filter((fb) => fb.portal === 'ENTREGADOR')
        .length,
    };
    return { total, average, unread, byPortal };
  }, [sortedFeedbacks]);

  const filteredFeedbacks = useMemo(() => {
    return sortedFeedbacks.filter((fb) => {
      const isRead = fb.lido === true;
      if (statusFilter === 'NAO_LIDOS' && isRead) return false;
      if (statusFilter === 'LIDOS' && !isRead) return false;
      if (portalFilter !== 'TODOS' && fb.portal !== portalFilter) return false;
      return true;
    });
  }, [sortedFeedbacks, statusFilter, portalFilter]);

  const handleMarkRead = async (id: number) => {
    setPendingId(id);
    try {
      await onMarkRead(id);
    } finally {
      setPendingId(null);
    }
  };

  const handleConfirmDelete = async (id: number) => {
    setPendingId(id);
    try {
      await onDelete(id);
      setConfirmDeleteId(null);
    } finally {
      setPendingId(null);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Cabeçalho e resumo geral */}
      <div className="bg-white rounded-2xl border border-[#FFD6BA] shadow-xs p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-black text-neutral-900 tracking-tight flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#FF6A00] shrink-0" />
              <span>Feedbacks</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">
              Avaliações enviadas pelos apps Loja, Cliente e Entregador (exclusivo do ADM principal)
            </p>
          </div>
          {stats.unread > 0 && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-black shadow-xs shrink-0">
              {stats.unread} não {stats.unread === 1 ? 'lido' : 'lidos'}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-[#FFF7F0] border border-[#FFD6BA] p-3.5 sm:p-4">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[#CC5200]">
              Nota média geral
            </p>
            <div className="flex items-center gap-2.5 mt-1.5">
              <span className="text-2xl sm:text-3xl font-black text-neutral-900 font-mono-num tabular-nums leading-none">
                {stats.total > 0 ? stats.average.toFixed(1).replace('.', ',') : '—'}
              </span>
              <div className="space-y-0.5">
                {renderStars(Math.round(stats.average), 'w-4 h-4')}
                <p className="text-[11px] font-semibold text-neutral-500">
                  {stats.total > 0 ? 'de 5 estrelas' : 'sem avaliações ainda'}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-neutral-200 p-3.5 sm:p-4">
            <p className="text-[11px] font-bold uppercase tracking-wide text-neutral-500">
              Total de feedbacks
            </p>
            <p className="text-2xl sm:text-3xl font-black text-neutral-900 font-mono-num tabular-nums leading-none mt-1.5">
              {stats.total}
            </p>
            <p className="text-[11px] font-semibold text-neutral-500 mt-1.5">
              Loja: {stats.byPortal.LOJA} · Cliente: {stats.byPortal.CLIENTE} · Entregador: {stats.byPortal.ENTREGADOR}
            </p>
          </div>

          <div
            className={`rounded-xl border p-3.5 sm:p-4 ${
              stats.unread > 0
                ? 'bg-red-50/70 border-red-200'
                : 'bg-emerald-50/60 border-emerald-200'
            }`}
          >
            <p
              className={`text-[11px] font-bold uppercase tracking-wide ${
                stats.unread > 0 ? 'text-red-700' : 'text-emerald-700'
              }`}
            >
              Aguardando leitura
            </p>
            <p
              className={`text-2xl sm:text-3xl font-black font-mono-num tabular-nums leading-none mt-1.5 ${
                stats.unread > 0 ? 'text-red-700' : 'text-emerald-700'
              }`}
            >
              {stats.unread}
            </p>
            <p
              className={`text-[11px] font-semibold mt-1.5 ${
                stats.unread > 0 ? 'text-red-700/80' : 'text-emerald-700/80'
              }`}
            >
              {stats.unread > 0
                ? 'Destacados na lista abaixo'
                : 'Tudo em dia por aqui'}
            </p>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'TODOS', label: `Todos (${stats.total})` },
              { id: 'NAO_LIDOS', label: `Não lidos (${stats.unread})` },
              {
                id: 'LIDOS',
                label: `Lidos (${Math.max(0, stats.total - stats.unread)})`,
              },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setStatusFilter(opt.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                statusFilter === opt.id
                  ? 'bg-[#FF6A00] border-[#FF6A00] text-white shadow-xs'
                  : 'bg-white border-neutral-200 text-neutral-700 hover:border-[#FF6A00]/60'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="inline-flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'TODOS', label: 'Todos os apps' },
              { id: 'LOJA', label: 'Loja' },
              { id: 'CLIENTE', label: 'Cliente' },
              { id: 'ENTREGADOR', label: 'Entregador' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setPortalFilter(opt.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                portalFilter === opt.id
                  ? 'bg-neutral-900 border-neutral-900 text-white'
                  : 'bg-white border-neutral-200 text-neutral-700 hover:border-neutral-400'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de feedbacks */}
      {loading && sortedFeedbacks.length === 0 ? (
        <div className="bg-white rounded-2xl border border-neutral-200 p-8 text-center text-sm font-semibold text-neutral-500">
          Carregando feedbacks...
        </div>
      ) : filteredFeedbacks.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-[#FFD6BA] p-8 sm:p-10 text-center space-y-2">
          <MessageSquare className="w-8 h-8 text-[#FF6A00]/60 mx-auto" />
          <p className="text-sm font-extrabold text-neutral-800">
            Nenhum feedback encontrado
          </p>
          <p className="text-xs text-neutral-500">
            {sortedFeedbacks.length === 0
              ? 'Assim que lojistas, clientes ou entregadores enviarem avaliações, elas aparecerão aqui.'
              : 'Tente trocar os filtros acima para ver outros feedbacks.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredFeedbacks.map((fb) => {
            const isRead = fb.lido === true;
            const meta = PORTAL_META[fb.portal] ?? PORTAL_META.CLIENTE;
            const isRowBusy = busy || pendingId === fb.id;
            const isConfirmingDelete = confirmDeleteId === fb.id;
            const safeNota = Math.min(5, Math.max(1, Math.round(Number(fb.nota) || 5)));

            return (
              <article
                key={fb.id}
                className={`rounded-2xl p-4 sm:p-5 transition-colors shadow-xs ${
                  isRead
                    ? 'bg-white border border-neutral-200'
                    : 'bg-[#FFF7F0] border-2 border-[#FF6A00]/70 border-l-[6px] border-l-[#FF6A00]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {!isRead && (
                        <span className="px-2 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-black uppercase tracking-wide shrink-0">
                          Não lido
                        </span>
                      )}
                      <h3 className="text-sm sm:text-base font-extrabold text-neutral-900 break-words">
                        {fb.autorNome || 'Usuário BTMFood'}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-bold whitespace-nowrap ${meta.badgeClass}`}
                      >
                        {meta.icon}
                        <span>{meta.label}</span>
                      </span>
                    </div>

                    {fb.portal === 'LOJA' && fb.lojaNome && (
                      <p className="text-xs font-bold text-[#CC5200] flex items-center gap-1.5">
                        <Store className="w-3.5 h-3.5 shrink-0" />
                        <span className="break-words">Loja: {fb.lojaNome}</span>
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                      <div className="inline-flex items-center gap-1.5">
                        {renderStars(safeNota, 'w-4 h-4')}
                        <span className="text-xs font-black text-neutral-800 font-mono-num tabular-nums">
                          {safeNota}/5
                        </span>
                      </div>
                      <span className="text-neutral-300" aria-hidden="true">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-500 font-mono-num">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        {formatDateTime(fb.createdAt)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {!isRead ? (
                      <button
                        type="button"
                        disabled={isRowBusy}
                        onClick={() => void handleMarkRead(fb.id)}
                        className="h-9 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Marcar como lido</span>
                      </button>
                    ) : (
                      <span className="h-9 px-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Lido</span>
                      </span>
                    )}

                    {isConfirmingDelete ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isRowBusy}
                          onClick={() => void handleConfirmDelete(fb.id)}
                          className="h-9 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
                        >
                          Confirmar
                        </button>
                        <button
                          type="button"
                          disabled={isRowBusy}
                          onClick={() => setConfirmDeleteId(null)}
                          className="h-9 px-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
                        >
                          Cancelar
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={isRowBusy}
                        onClick={() => setConfirmDeleteId(fb.id)}
                        className="h-9 px-3 rounded-xl bg-white hover:bg-red-50 border border-red-200 text-red-600 text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
                      >
                        <Trash2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Apagar</span>
                      </button>
                    )}
                  </div>
                </div>

                <p className="mt-3 pt-3 border-t border-neutral-200/75 text-sm text-neutral-800 leading-relaxed whitespace-pre-wrap break-words">
                  {fb.comentario}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
