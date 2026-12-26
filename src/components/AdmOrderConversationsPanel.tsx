import React, { useMemo, useState } from 'react';
import { MessageCircle, Send, ShieldCheck } from 'lucide-react';
import {
  Pedido,
  PedidoMensagem,
  Registro,
  formatDateTime,
  getPedidoAdmFinalizacaoInfo,
} from '../types/btm.ts';
import { ClienteAvatar } from './ClienteAvatar.tsx';

export function extractPedidoIdFromText(text?: string | null): number | null {
  if (!text) return null;
  const match = String(text).match(/(?:Pedido\s*#|#)(\d+)/i);
  if (!match) return null;
  const id = Number(match[1]);
  return Number.isInteger(id) && id > 0 ? id : null;
}

const ROLE_BADGE_CLASS: Record<PedidoMensagem['remetenteTipo'], string> = {
  CLIENTE: 'bg-sky-100 text-sky-800 border-sky-200',
  ENTREGADOR: 'bg-orange-100 text-[#B84700] border-orange-200',
  LOJA: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  ADM: 'bg-violet-100 text-violet-800 border-violet-200',
};

const ROLE_LABEL: Record<PedidoMensagem['remetenteTipo'], string> = {
  CLIENTE: 'Cliente',
  ENTREGADOR: 'Entregador',
  LOJA: 'Loja',
  ADM: 'ADM',
};

interface AdmFinalizacaoBannerProps {
  pedido: Pedido;
  registros?: Registro[];
}

export const AdmFinalizacaoBanner: React.FC<AdmFinalizacaoBannerProps> = ({
  pedido,
  registros,
}) => {
  const info = useMemo(
    () => getPedidoAdmFinalizacaoInfo(pedido, registros),
    [pedido, registros]
  );

  if (!info.finalizadoPorAdm) return null;

  return (
    <div className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-3.5 sm:p-4 flex items-start gap-3 text-xs">
      <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 mt-0.5">
        <ShieldCheck className="w-4 h-4" />
      </div>
      <div className="min-w-0 flex-1 space-y-0.5">
        <p className="font-extrabold text-amber-950 text-xs sm:text-sm">
          Finalizado manualmente pelo ADM ({info.admNome || 'ADM'})
        </p>
        {info.finalizadoEm && (
          <p className="text-[11px] font-mono-num text-amber-800">
            Registrado em: {formatDateTime(info.finalizadoEm)}
          </p>
        )}
        {info.descricao && (
          <p className="text-[11px] text-amber-900/90 break-words leading-relaxed">
            {info.descricao}
          </p>
        )}
      </div>
    </div>
  );
};

interface AdmOrderConversationsPanelProps {
  pedido: Pedido;
  mensagens: PedidoMensagem[];
  registros?: Registro[];
  admNome?: string;
  onSendMessage?: (payload: {
    pedidoId: number;
    remetenteTipo: 'ADM';
    remetenteNome: string;
    mensagem: string;
  }) => Promise<void>;
  showAdmFinalizacaoBanner?: boolean;
  clienteFotoUrl?: string | null;
}

export const AdmOrderConversationsPanel: React.FC<AdmOrderConversationsPanelProps> = ({
  pedido,
  mensagens,
  registros,
  admNome = 'ADM',
  onSendMessage,
  showAdmFinalizacaoBanner = true,
  clienteFotoUrl,
}) => {
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const thread = useMemo(
    () =>
      (mensagens ?? [])
        .filter((m) => Number(m.pedidoId) === Number(pedido.id))
        .sort(
          (a, b) =>
            new Date(a.createdAt || 0).getTime() -
            new Date(b.createdAt || 0).getTime()
        ),
    [mensagens, pedido.id]
  );

  const participantsSummary = useMemo(() => {
    const counts: Record<PedidoMensagem['remetenteTipo'], number> = {
      CLIENTE: 0,
      ENTREGADOR: 0,
      LOJA: 0,
      ADM: 0,
    };
    for (const msg of thread) {
      if (counts[msg.remetenteTipo] !== undefined) {
        counts[msg.remetenteTipo] += 1;
      }
    }
    return counts;
  }, [thread]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim().slice(0, 1000);
    if (!onSendMessage || !cleaned || sending) return;
    setSending(true);
    setSendError(null);
    try {
      await onSendMessage({
        pedidoId: pedido.id,
        remetenteTipo: 'ADM',
        remetenteNome: admNome || 'ADM',
        mensagem: cleaned,
      });
      setDraft('');
    } catch (err: unknown) {
      setSendError(
        err instanceof Error && err.message
          ? err.message
          : 'Não foi possível enviar a mensagem.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-3">
      {showAdmFinalizacaoBanner && (
        <AdmFinalizacaoBanner pedido={pedido} registros={registros} />
      )}

      <div className="bg-white border border-orange-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="bg-[#FFF4EC] px-4 py-3 border-b border-orange-200 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <MessageCircle className="w-4 h-4 text-[#FF6A00] shrink-0" />
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                Registro de Conversas do Pedido #{pedido.id}
              </h3>
              <p className="text-[11px] text-slate-600">
                Mensagens trocadas entre Cliente, Entregador, Loja e ADM
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-white border border-orange-200 text-xs font-mono-num font-extrabold text-[#FF6A00] shrink-0">
            {thread.length} {thread.length === 1 ? 'mensagem' : 'mensagens'}
          </span>
        </div>

        {thread.length > 0 && (
          <div className="px-4 py-2 bg-orange-50/40 border-b border-orange-100 flex flex-wrap items-center gap-2 text-[11px]">
            {(['CLIENTE', 'ENTREGADOR', 'LOJA', 'ADM'] as const).map((role) =>
              participantsSummary[role] > 0 ? (
                <span
                  key={role}
                  className={`px-2 py-0.5 rounded-md border font-bold ${ROLE_BADGE_CLASS[role]}`}
                >
                  {ROLE_LABEL[role]}: {participantsSummary[role]}
                </span>
              ) : null
            )}
          </div>
        )}

        <div className="p-4 space-y-2.5 max-h-80 overflow-y-auto bg-slate-50/40">
          {thread.length === 0 ? (
            <div className="py-6 text-center space-y-1">
              <p className="text-xs font-bold text-slate-600">
                Nenhuma conversa registrada neste pedido.
              </p>
              <p className="text-[11px] text-slate-400">
                Quando cliente, entregador ou loja trocarem mensagens no chat, o histórico aparecerá aqui automaticamente.
              </p>
            </div>
          ) : (
            thread.map((msg) => (
              <div
                key={msg.id}
                className="bg-white border border-slate-200 rounded-xl p-3 space-y-1 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                    {msg.remetenteTipo === 'CLIENTE' && (
                      <ClienteAvatar
                        src={clienteFotoUrl}
                        name={msg.remetenteNome || pedido.clienteNome || 'Cliente'}
                        size="xs"
                        shape="circle"
                        ring="orange"
                      />
                    )}
                    <span
                      className={`px-2 py-0.5 rounded-md border text-[10px] font-extrabold uppercase tracking-wide ${
                        ROLE_BADGE_CLASS[msg.remetenteTipo] ||
                        'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {ROLE_LABEL[msg.remetenteTipo] || msg.remetenteTipo}
                    </span>
                    <span className="text-xs font-extrabold text-slate-900 break-words">
                      {msg.remetenteNome || ROLE_LABEL[msg.remetenteTipo]}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono-num text-slate-400 shrink-0">
                    {formatDateTime(msg.createdAt)}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed break-words">
                  {msg.mensagem}
                </p>
              </div>
            ))
          )}
        </div>

        {onSendMessage && (
          <div className="p-3 border-t border-orange-100 bg-white space-y-2">
            {sendError && (
              <p className="text-[11px] font-bold text-red-600 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5">
                {sendError}
              </p>
            )}
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={draft}
                maxLength={1000}
                onChange={(e) => {
                  setDraft(e.target.value);
                  if (sendError) setSendError(null);
                }}
                placeholder="Enviar mensagem oficial do ADM neste pedido..."
                className="flex-1 min-w-0 h-9 px-3 rounded-xl border border-orange-200 bg-[#FFF8F3] text-xs focus:outline-none focus:border-[#FF6A00]"
              />
              <button
                type="submit"
                disabled={sending || !draft.trim()}
                className="h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-45 shrink-0 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Enviar
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
