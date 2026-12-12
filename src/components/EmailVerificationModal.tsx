import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Mail, RefreshCw, X } from 'lucide-react';

export interface PendingEmailVerification {
  email: string;
  tipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
  targetId: number;
  nome?: string;
}

interface EmailVerificationModalProps {
  pending: PendingEmailVerification | null;
  busy: boolean;
  onClose: () => void;
  onVerifyCode: (payload: {
    email: string;
    tipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
    targetId: number;
    code: string;
  }) => Promise<boolean>;
  onResendCode: (payload: {
    email: string;
    tipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
    targetId: number;
    nome?: string;
  }) => Promise<boolean>;
}

export const EmailVerificationModal: React.FC<EmailVerificationModalProps> = ({
  pending,
  busy,
  onClose,
  onVerifyCode,
  onResendCode,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [resentMsg, setResentMsg] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [resending, setResending] = useState(false);

  if (!pending) return null;

  const handleCheckConfirmed = async () => {
    setError(null);
    setChecking(true);
    try {
      const ok = await onVerifyCode({
        email: pending.email,
        tipo: pending.tipo,
        targetId: pending.targetId,
        code: '',
      });
      if (ok) {
        setError(null);
        setResentMsg(null);
        onClose();
      } else {
        setError(
          'Seu e-mail ainda não foi confirmado no Firebase. Abra o e-mail enviado e clique no link para confirmar.'
        );
      }
    } finally {
      setChecking(false);
    }
  };

  const handleResend = async () => {
    setError(null);
    setResentMsg(null);
    setResending(true);
    try {
      const ok = await onResendCode({
        email: pending.email,
        tipo: pending.tipo,
        targetId: pending.targetId,
        nome: pending.nome,
      });
      if (ok) {
        setResentMsg(
          `Link de verificação enviado pelo Firebase para ${pending.email}. Confira também a pasta de Spam.`
        );
      }
    } finally {
      setResending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border-2 border-[#FF6A00] rounded-3xl max-w-md w-full shadow-2xl apk-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-extrabold leading-tight truncate">
                Confirmação de E-mail · Firebase
              </h3>
              <p className="text-[11px] sm:text-xs text-white/90 truncate">
                Verifique seu e-mail pelo link oficial
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar confirmação"
            className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4 apk-modal-scroll">
          <div className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-4 space-y-1.5">
            <p className="text-sm font-extrabold text-[#FF6A00]">
              Verifique seu email e clique no link para confirmar
            </p>
            <p className="text-xs text-neutral-700 break-all">
              E-mail: <strong>{pending.email}</strong>
            </p>
            <p className="text-[11px] text-neutral-600 leading-relaxed">
              Abra o e-mail enviado pelo Firebase Authentication (verifique também a pasta de <strong>Spam</strong>), clique no link de confirmação e depois clique no botão abaixo.
            </p>
          </div>

          {error && (
            <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span className="break-words">{error}</span>
            </div>
          )}

          {resentMsg && (
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
              {resentMsg}
            </div>
          )}

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={busy || checking}
              onClick={() => void handleCheckConfirmed()}
              className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-40 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              {checking ? 'Verificando no Firebase...' : 'Já cliquei no link — Confirmar'}
            </button>

            <button
              type="button"
              disabled={busy || resending}
              onClick={() => void handleResend()}
              className="w-full h-10 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors disabled:opacity-40 cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`}
              />
              {resending ? 'Enviando link...' : 'REENVIAR LINK DE VERIFICAÇÃO'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
