import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { auth } from '../lib/firebase.ts';
import { isPortalScopedAuthEmail } from '../lib/firestore-api.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface EntregadorEmailOtpGateProps {
  userEmail: string;
  userName?: string;
  onVerified: () => void;
  onBackHome?: () => void;
  onSignOut: () => void;
}

export const EntregadorEmailOtpGate: React.FC<EntregadorEmailOtpGateProps> = ({
  userEmail,
  userName,
  onVerified,
  onBackHome,
  onSignOut,
}) => {
  const {
    resendFirebaseVerification,
    verifyFirebaseEmailActionCode,
    reloadFirebaseUser,
  } = useAuth();

  const cleanEmail = userEmail.trim().toLowerCase();
  const [codeInput, setCodeInput] = useState('');
  const [sending, setSending] = useState(false);
  const [checking, setChecking] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [verifiedSuccess, setVerifiedSuccess] = useState(false);

  const mountedRef = useRef(true);
  const initializedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const sendFirebaseEmail = useCallback(async () => {
    setSending(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      const res = await resendFirebaseVerification();
      if (!mountedRef.current) return;
      if (!res.ok) {
        setErrorMsg(
          res.error ||
            'Falha ao enviar o e-mail de confirmação pelo Firebase Authentication.'
        );
        return;
      }
      setEmailSent(true);
      setCooldown(60);
      setInfoMsg(
        `Confirmação enviada pelo Firebase para ${cleanEmail}. Abra o e-mail (Caixa de entrada ou Spam) e clique no link ou cole o código abaixo.`
      );
    } catch (err) {
      if (!mountedRef.current) return;
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Erro ao enviar e-mail de confirmação pelo Firebase.'
      );
    } finally {
      if (mountedRef.current) {
        setSending(false);
      }
    }
  }, [cleanEmail, resendFirebaseVerification]);

  // Verifica no Firebase Auth se o e-mail já está confirmado; se não estiver, dispara a confirmação real do Firebase
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    void (async () => {
      const fbUser = auth.currentUser;
      if (!fbUser) {
        setErrorMsg('Sessão expirada. Faça login novamente.');
        return;
      }
      await fbUser.reload().catch(() => {});
      if (!mountedRef.current) return;

      const fbEmail = (fbUser.email || '').trim().toLowerCase();
      if (fbUser.emailVerified || isPortalScopedAuthEmail(fbEmail)) {
        setVerifiedSuccess(true);
        onVerified();
        return;
      }

      await sendFirebaseEmail();
    })();
  }, [onVerified, sendFirebaseEmail]);

  const handleCheckConfirmed = useCallback(
    async (silent = false) => {
      if (verifiedSuccess) return;
      if (!silent) {
        setChecking(true);
        setErrorMsg(null);
      }
      try {
        const verified = await reloadFirebaseUser();
        if (!mountedRef.current) return;
        if (verified) {
          setVerifiedSuccess(true);
          setErrorMsg(null);
          setInfoMsg(
            'E-mail confirmado pelo Firebase! Avançando para o reconhecimento facial...'
          );
          window.setTimeout(() => {
            if (mountedRef.current) {
              onVerified();
            }
          }, 350);
          return;
        }
        if (!silent) {
          setErrorMsg(
            'Seu e-mail ainda não foi confirmado no Firebase. Abra o e-mail enviado e clique no link de confirmação (ou cole o código abaixo).'
          );
        }
      } catch (err) {
        if (!mountedRef.current || silent) return;
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Erro ao consultar confirmação no Firebase.'
        );
      } finally {
        if (mountedRef.current && !silent) {
          setChecking(false);
        }
      }
    },
    [onVerified, reloadFirebaseUser, verifiedSuccess]
  );

  // Checa automaticamente ao voltar para a aba ou a cada 4 segundos
  useEffect(() => {
    if (verifiedSuccess) return;
    const onFocus = () => {
      void handleCheckConfirmed(true);
    };
    window.addEventListener('focus', onFocus);
    const interval = window.setInterval(() => {
      void handleCheckConfirmed(true);
    }, 4000);
    return () => {
      window.removeEventListener('focus', onFocus);
      window.clearInterval(interval);
    };
  }, [handleCheckConfirmed, verifiedSuccess]);

  const handleApplyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (checking || verifiedSuccess) return;
    setChecking(true);
    setErrorMsg(null);
    try {
      const res = await verifyFirebaseEmailActionCode(codeInput);
      if (!mountedRef.current) return;
      if (!res.ok) {
        setErrorMsg(
          res.error || 'Código ou link inválido no Firebase Authentication.'
        );
        return;
      }
      setVerifiedSuccess(true);
      setInfoMsg(
        'E-mail confirmado com sucesso! Avançando para o reconhecimento facial...'
      );
      window.setTimeout(() => {
        if (mountedRef.current) {
          onVerified();
        }
      }, 350);
    } finally {
      if (mountedRef.current) {
        setChecking(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[95] min-h-[100dvh] w-full overflow-y-auto bg-white flex flex-col">
      {/* Cabeçalho em tela cheia */}
      <div className="w-full bg-gradient-to-br from-[#FF6A00] to-[#E55F00] text-white px-5 pt-6 pb-5 shadow-sm shrink-0">
        <div className="w-full max-w-lg mx-auto">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded-lg">
              <Mail className="w-3.5 h-3.5" />
              Verificação Firebase
            </span>
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="text-xs font-bold text-white/90 hover:text-white inline-flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Voltar
              </button>
            )}
          </div>
          <h1 className="text-2xl font-black tracking-tight">
            Confirme seu e-mail
          </h1>
          <p className="text-xs text-white/90 mt-1">
            Confirmação obrigatória pelo Firebase Authentication antes de liberar o reconhecimento facial.
          </p>
        </div>
      </div>

      {/* Corpo em tela cheia */}
      <div className="flex-1 w-full flex flex-col">
        <div className="flex-1 w-full max-w-lg mx-auto px-5 py-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-neutral-50 border border-neutral-200">
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-wide">
                Entregador autenticado
              </p>
              <p className="text-sm font-extrabold text-neutral-900 truncate">
                {userName || cleanEmail}
              </p>
              <p className="text-[11px] text-neutral-500 truncate">
                {cleanEmail}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFD6BA] px-2.5 py-1 rounded-lg shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
              Etapa 1 de 2
            </span>
          </div>

          <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="space-y-1 text-center">
              <p className="text-sm font-extrabold text-neutral-900">
                Confirme seu e-mail pelo link do Firebase
              </p>
              <p className="text-xs text-neutral-600">
                Verifique sua caixa de entrada e também a pasta de spam ou lixo eletrônico.
              </p>
            </div>

            {sending && !emailSent && (
              <div className="p-3 rounded-xl bg-white border border-[#FFD6BA] flex items-center justify-center gap-2 text-xs font-bold text-[#FF6A00]">
                <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
                <span>Enviando confirmação via Firebase para {cleanEmail}...</span>
              </div>
            )}

            {infoMsg && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{infoMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span className="break-words">{errorMsg}</span>
              </div>
            )}

            <button
              type="button"
              disabled={checking || verifiedSuccess}
              onClick={() => void handleCheckConfirmed(false)}
              className="w-full h-12 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 cursor-pointer"
            >
              {checking ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Verificando no Firebase...
                </>
              ) : verifiedSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  E-mail confirmado!
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  Já confirmei no e-mail — Continuar
                </>
              )}
            </button>

            <button
              type="button"
              disabled={sending || checking || verifiedSuccess || cooldown > 0}
              onClick={() => void sendFirebaseEmail()}
              className="w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${sending ? 'animate-spin' : ''}`}
              />
              {sending
                ? 'Reenviando...'
                : cooldown > 0
                ? `Reenviar em ${cooldown}s`
                : 'Reenviar e-mail de confirmação'}
            </button>

            <form
              onSubmit={handleApplyCode}
              className="space-y-2 pt-3 border-t border-[#FFD6BA]/70"
            >
              <label className="block text-[11px] font-bold text-neutral-600">
                Ou cole o código / link recebido no e-mail do Firebase:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => {
                    setCodeInput(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="Cole o código ou link"
                  disabled={checking || verifiedSuccess}
                  className="flex-1 h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs font-bold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                />
                <button
                  type="submit"
                  disabled={checking || verifiedSuccess || !codeInput.trim()}
                  className="h-10 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-extrabold disabled:opacity-40 cursor-pointer"
                >
                  Confirmar
                </button>
              </div>
            </form>
          </div>

          {/* Rodapé: sair */}
          <div className="mt-auto pt-4 border-t border-neutral-100 flex items-center justify-between">
            <span className="text-[11px] text-neutral-400">
              Confirmação obrigatória · Firebase Auth
            </span>
            <button
              type="button"
              onClick={onSignOut}
              className="text-xs font-bold text-neutral-500 hover:text-red-600 inline-flex items-center gap-1 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sair
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
