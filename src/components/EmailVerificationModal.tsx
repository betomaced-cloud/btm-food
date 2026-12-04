import React, { useState } from 'react';
import { CheckCircle2, Mail, RefreshCw, X } from 'lucide-react';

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
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [resentMsg, setResentMsg] = useState<string | null>(null);
  const [resending, setResending] = useState(false);

  if (!pending) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const clean = code.replace(/\D/g, '').slice(0, 6);
    if (clean.length !== 6) {
      setError('Digite o código de 6 dígitos enviado para o e-mail.');
      return;
    }
    const ok = await onVerifyCode({
      email: pending.email,
      tipo: pending.tipo,
      targetId: pending.targetId,
      code: clean,
    });
    if (ok) {
      setCode('');
      setError(null);
      setResentMsg(null);
      onClose();
    } else {
      setError('Código de confirmação inválido ou expirado.');
    }
  };

  const handleResend = async () => {
    setError(null);
    setResentMsg(null);
    setResending(true);
    const ok = await onResendCode({
      email: pending.email,
      tipo: pending.tipo,
      targetId: pending.targetId,
      nome: pending.nome,
    });
    setResending(false);
    if (ok) {
      setResentMsg('Novo código de 6 dígitos enviado!');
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
                Confirmação de E-mail
              </h3>
              <p className="text-[11px] sm:text-xs text-white/90 truncate">
                Ative o cadastro após confirmar
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar confirmação"
            className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-4 apk-modal-scroll">
          <div className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-4 space-y-1">
            <p className="text-sm font-extrabold text-[#FF6A00]">
              Verifique seu e-mail, enviamos um código de confirmação
            </p>
            <p className="text-xs text-neutral-700 break-all">
              E-mail: <strong>{pending.email}</strong>
            </p>
            {pending.nome && (
              <p className="text-[11px] text-neutral-600">
                Cadastro: {pending.nome} ({pending.tipo}) — ficará inativo até a
                confirmação do e-mail.
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-neutral-700">
              Código de confirmação (6 dígitos)
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              required
              placeholder="000000"
              value={code}
              onChange={(e) => {
                setCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                if (error) setError(null);
              }}
              className="w-full h-12 px-4 rounded-xl border-2 border-[#FFD6BA] bg-[#FFF0E6]/30 text-center text-2xl font-mono-num font-extrabold tracking-[0.4em] text-[#FF6A00] focus:outline-none focus:border-[#FF6A00]"
            />
          </div>

          {error && (
            <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
              {error}
            </div>
          )}

          {resentMsg && (
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
              {resentMsg}
            </div>
          )}

          <div className="space-y-2.5">
            <button
              type="submit"
              disabled={busy || code.replace(/\D/g, '').length !== 6}
              className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-40"
            >
              <CheckCircle2 className="w-4 h-4" />
              Confirmar Código
            </button>

            <button
              type="button"
              disabled={busy || resending}
              onClick={handleResend}
              className="w-full h-10 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors disabled:opacity-40"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`}
              />
              REENVIAR CÓDIGO
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
