import React from 'react';
import { ArrowLeft, Bot, X } from 'lucide-react';
import { type ChamadoSuporte } from '../types/btm.ts';
import { isAiStudioEditMode } from '../lib/runtime-mode.ts';
import {
  type SupportPortalOrigin,
  type SupportUserContext,
} from '../lib/support-triage.ts';
import {
  SupportRobotChat,
  type SupportTicketSubmission,
} from './SupportRobotChat.tsx';

interface SupportModalProps {
  open: boolean;
  onClose: () => void;
  origem: SupportPortalOrigin;
  defaultNome: string;
  userContext?: SupportUserContext;
  myTickets?: ChamadoSuporte[];
  onSubmit: (data: SupportTicketSubmission) => Promise<void>;
}

export const SupportModal: React.FC<SupportModalProps> = ({
  open,
  onClose,
  origem,
  defaultNome,
  userContext,
  myTickets = [],
  onSubmit,
}) => {
  if (!open) return null;

  const portalSubtitle =
    origem === 'ENTREGADOR'
      ? 'Atendimento inteligente para Entregadores'
      : origem === 'LOJA'
      ? 'Atendimento inteligente para Lojas Parceiras'
      : 'Atendimento inteligente para Clientes';

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#FF6A00]/25 backdrop-blur-xs p-0 sm:p-4">
      <div className="w-full sm:max-w-lg h-[92dvh] sm:h-[82vh] max-h-[760px] bg-white rounded-t-3xl sm:rounded-2xl border border-[#FFD6BA] shadow-2xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between gap-2 px-4 sm:px-5 py-3.5 bg-[#FF6A00] text-white shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            {isAiStudioEditMode() && (
              <button
                type="button"
                onClick={onClose}
                className="h-8 px-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Voltar
              </button>
            )}
            <div className="w-8 h-8 rounded-full bg-white/20 border border-white/35 flex items-center justify-center shrink-0">
              <Bot className="w-4.5 h-4.5 text-white" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold truncate leading-tight">
                Suporte BTMFood · Robô
              </h3>
              <p className="text-[11px] font-semibold text-white/90 truncate">
                {portalSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar suporte"
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <SupportRobotChat
          origem={origem}
          remetenteNome={defaultNome || userContext?.nome || 'Usuário BTMFood'}
          userContext={userContext}
          myTickets={myTickets}
          onSubmitTicket={onSubmit}
          onClose={onClose}
        />
      </div>
    </div>
  );
};
