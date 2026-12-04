import React, { useEffect, useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { isAiStudioEditMode } from '../lib/runtime-mode.ts';

interface SupportModalProps {
  open: boolean;
  onClose: () => void;
  origem: 'ENTREGADOR' | 'LOJA' | 'CLIENTE';
  defaultNome: string;
  onSubmit: (data: {
    origem: 'ENTREGADOR' | 'LOJA' | 'CLIENTE';
    remetenteNome: string;
    assunto: string;
    mensagem: string;
  }) => Promise<void>;
}

export const SupportModal: React.FC<SupportModalProps> = ({
  open,
  onClose,
  origem,
  defaultNome,
  onSubmit,
}) => {
  const [remetenteNome, setRemetenteNome] = useState(defaultNome);
  const [assunto, setAssunto] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setRemetenteNome(defaultNome);
    }
  }, [open, defaultNome]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!remetenteNome.trim() || !assunto.trim() || !mensagem.trim()) return;
    setSubmitting(true);
    try {
      await onSubmit({
        origem,
        remetenteNome: remetenteNome.trim(),
        assunto: assunto.trim(),
        mensagem: mensagem.trim(),
      });
      setAssunto('');
      setMensagem('');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#FF6A00]/25 backdrop-blur-xs p-2 sm:p-4">
      <div className="w-full sm:max-w-md bg-white rounded-3xl sm:rounded-2xl border border-[#FFD6BA] shadow-2xl apk-modal-card">
        <div className="flex items-center justify-between gap-2 px-4 sm:px-5 py-3.5 sm:py-4 bg-[#FF6A00] text-white shrink-0">
          {isAiStudioEditMode() && (
            <button
              type="button"
              onClick={onClose}
              className="h-8 px-2.5 sm:px-3 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Voltar
            </button>
          )}
          <h3 className="text-sm font-extrabold truncate">Chat de Suporte BTMFood</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar suporte"
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-4 apk-modal-scroll">
          <div>
            <label className="block text-xs font-semibold text-[#FF6A00] mb-1.5">
              Seu Nome ({origem})
            </label>
            <input
              type="text"
              required
              value={remetenteNome}
              onChange={(e) => setRemetenteNome(e.target.value)}
              placeholder="Nome completo"
              className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/40 text-sm focus:outline-none focus:border-[#FF6A00]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#FF6A00] mb-1.5">
              Assunto
            </label>
            <input
              type="text"
              required
              value={assunto}
              onChange={(e) => setAssunto(e.target.value)}
              placeholder="Ex: Liberação de cadastro, dúvida de repasse..."
              className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/40 text-sm focus:outline-none focus:border-[#FF6A00]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#FF6A00] mb-1.5">
              Mensagem para o Suporte
            </label>
            <textarea
              required
              rows={4}
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              placeholder="Descreva sua solicitação..."
              className="w-full p-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/40 text-sm focus:outline-none focus:border-[#FF6A00] resize-none"
            />
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-bold transition-colors disabled:opacity-50"
            >
              {submitting ? 'Enviando...' : 'Enviar Chamado'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
