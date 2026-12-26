import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, MessageCircle, Send } from 'lucide-react';
import {
  PedidoClimaRegistro,
  PedidoMensagem,
  formatDateTime,
} from '../types/btm.ts';
import { OrderClimaProofCard } from './WeatherAccountabilityBanner.tsx';
import { ClienteAvatar } from './ClienteAvatar.tsx';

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
  title?: string;
  subtitle?: string;
  placeholder?: string;
  quickMessages?: string[];
  hideCustomerName?: boolean;
  clienteFotoUrl?: string | null;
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
  title,
  subtitle,
  placeholder,
  quickMessages,
  hideCustomerName = false,
  clienteFotoUrl,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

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

  useEffect(() => {
    if (expanded) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [expanded, thread.length]);

  const sendText = async (rawText: string) => {
    const cleaned = rawText.trim().slice(0, 1000);
    if (!onSendMessage || !cleaned || sending) return;
    setSending(true);
    setSendError(null);
    try {
      await onSendMessage({
        pedidoId,
        remetenteTipo,
        remetenteNome: remetenteNome || remetenteTipo,
        mensagem: cleaned,
      });
      setDraft('');
      setExpanded(true);
    } catch (err: unknown) {
      setSendError(
        err instanceof Error && err.message
          ? err.message
          : 'Não foi possível enviar a mensagem. Tente novamente.'
      );
    } finally {
      setSending(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendText(draft);
  };

  return (
    <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#FFF0E6]/60 transition-colors cursor-pointer"
      >
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#FF6A00]">
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{title || `Diálogo do Pedido #${pedidoId}`}</span>
            <span className="px-1.5 py-0.5 rounded-md bg-white border border-[#FFD6BA] text-[11px] font-mono-num">
              {thread.length}
            </span>
          </span>
          {subtitle && (
            <p className="text-[11px] text-neutral-600 mt-0.5 leading-snug">
              {subtitle}
            </p>
          )}
        </div>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-[#FF6A00] shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[#FF6A00] shrink-0" />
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
                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] opacity-95 mb-1">
                      <span className="inline-flex items-center gap-1.5 font-extrabold break-words min-w-0">
                        {msg.remetenteTipo === 'CLIENTE' && (
                          <ClienteAvatar
                            src={hideCustomerName ? null : clienteFotoUrl}
                            name={hideCustomerName ? 'Cliente' : msg.remetenteNome}
                            size="xs"
                            shape="circle"
                            ring={isMine ? 'white' : 'none'}
                          />
                        )}
                        <span className="truncate">
                          {hideCustomerName && msg.remetenteTipo === 'CLIENTE'
                            ? 'Cliente'
                            : msg.remetenteNome}{' '}
                          ({msg.remetenteTipo})
                        </span>
                      </span>
                      <span className="font-mono-num shrink-0 opacity-85">
                        {formatDateTime(msg.createdAt)}
                      </span>
                    </div>
                    <p className="leading-relaxed break-words">{msg.mensagem}</p>
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {!readOnly && onSendMessage && quickMessages && quickMessages.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {quickMessages.map((qMsg) => (
                <button
                  key={qMsg}
                  type="button"
                  disabled={sending}
                  onClick={() => void sendText(qMsg)}
                  className="px-2.5 py-1.5 rounded-lg bg-[#FFF4EC] hover:bg-[#FFE4D1] border border-[#FFD6BA] text-[11px] font-bold text-[#B84700] transition-colors disabled:opacity-50 cursor-pointer text-left"
                >
                  {qMsg}
                </button>
              ))}
            </div>
          )}

          {sendError && (
            <p className="text-[11px] font-bold text-red-600 bg-red-50 border border-red-200 rounded-xl px-2.5 py-1.5">
              {sendError}
            </p>
          )}

          {!readOnly && onSendMessage && (
            <form onSubmit={handleSend} className="flex items-center gap-1.5 sm:gap-2 pt-1 min-w-0">
              <input
                type="text"
                value={draft}
                maxLength={1000}
                onChange={(e) => {
                  setDraft(e.target.value);
                  if (sendError) setSendError(null);
                }}
                placeholder={placeholder || 'Digite uma mensagem...'}
                className="flex-1 min-w-0 h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs focus:outline-none focus:border-[#FF6A00]"
              />
              <button
                type="submit"
                disabled={sending || !draft.trim()}
                className="h-10 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1 disabled:opacity-45 shrink-0 cursor-pointer"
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
