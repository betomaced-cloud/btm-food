import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, MessageCircle, Send } from 'lucide-react';
import {
  PedidoClimaRegistro,
  PedidoMensagem,
  formatDateTime,
} from '../types/btm.ts';
import { OrderClimaProofCard } from './WeatherAccountabilityBanner.tsx';

interface OrderChatBoxProps {
  pedidoId: number;
  mensagens: PedidoMensagem[];
  remetenteTipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
  remetenteNome: string;
  climaRegistro?: PedidoClimaRegistro | null;
  onSendMessage?: (payload: {
    pedidoId: number;
    remetenteTipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
    remetenteNome: string;
    mensagem: string;
  }) => Promise<void>;
  readOnly?: boolean;
  defaultExpanded?: boolean;
}

export const OrderChatBox: React.FC<OrderChatBoxProps> = ({
  pedidoId,
  mensagens,
  remetenteTipo,
  remetenteNome,
  climaRegistro,
  onSendMessage,
  readOnly = false,
  defaultExpanded = false,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);

  const thread = useMemo(
    () =>
      mensagens
        .filter((m) => m.pedidoId === pedidoId)
        .sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        ),
    [mensagens, pedidoId]
  );

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSendMessage || !draft.trim() || sending) return;
    setSending(true);
    try {
      await onSendMessage({
        pedidoId,
        remetenteTipo,
        remetenteNome: remetenteNome || remetenteTipo,
        mensagem: draft.trim(),
      });
      setDraft('');
      setExpanded(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#FFF0E6]/60 transition-colors"
      >
        <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#FF6A00]">
          <MessageCircle className="w-4 h-4 shrink-0" />
          Diálogo do Pedido #{pedidoId}
          <span className="px-1.5 py-0.5 rounded-md bg-white border border-[#FFD6BA] text-[11px] font-mono-num">
            {thread.length}
          </span>
        </span>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-[#FF6A00]" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[#FF6A00]" />
        )}
      </button>

      {expanded && (
        <div className="border-t border-[#FFD6BA] p-3 space-y-2.5 bg-white">
          {climaRegistro && (
            <OrderClimaProofCard registro={climaRegistro} pedidoId={pedidoId} />
          )}
          <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
            {thread.length === 0 ? (
              <p className="text-[11px] text-neutral-500 text-center py-2">
                Nenhuma mensagem ainda. Converse com segurança sobre este pedido.
              </p>
            ) : (
              thread.map((msg) => {
                const isMine = msg.remetenteTipo === remetenteTipo;
                return (
                    <div
                      key={msg.id}
                      className={`rounded-xl px-3 py-2 text-xs min-w-0 ${
                        isMine
                          ? 'bg-[#FF6A00] text-white ml-3 sm:ml-6'
                          : 'bg-[#FFF0E6] text-neutral-800 mr-3 sm:mr-6'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] opacity-85 mb-0.5">
                        <span className="font-extrabold break-words">
                          {msg.remetenteNome} ({msg.remetenteTipo})
                        </span>
                        <span className="font-mono-num shrink-0">
                          {formatDateTime(msg.createdAt)}
                        </span>
                      </div>
                      <p className="leading-relaxed break-words">{msg.mensagem}</p>
                    </div>
                  );
                })
              )}
            </div>

            {!readOnly && onSendMessage && (
              <form onSubmit={handleSend} className="flex items-center gap-1.5 sm:gap-2 pt-1 min-w-0">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Digite uma mensagem..."
                  className="flex-1 min-w-0 h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs focus:outline-none focus:border-[#FF6A00]"
                />
                <button
                  type="submit"
                  disabled={sending || !draft.trim()}
                  className="h-10 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1 disabled:opacity-45 shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  Enviar
                </button>
              </form>
            )}
        </div>
      )}
    </div>
  );
};
