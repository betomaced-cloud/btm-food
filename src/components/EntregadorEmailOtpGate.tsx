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
import { OtpCodeInput } from './OtpCodeInput.tsx';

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
  const cleanEmail = userEmail.trim().toLowerCase();
  const [code, setCode] = useState('');
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [locked, setLocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [verifiedSuccess, setVerifiedSuccess] = useState(false);

  const mountedRef = useRef(true);
  const autoSentEmailRef = useRef<string>('');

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

  const sendCode = useCallback(async () => {
    if (!cleanEmail) {
      setErrorMsg('E-mail do entregador não encontrado. Faça login novamente.');
      return;
    }
    setSending(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      const resp = await fetch('/api/auth/email-otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleanEmail,
          purpose: 'ENTREGADOR_LOGIN',
          portalLabel: 'Entregador',
        }),
      });
      const body = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        retryAfterSeconds?: number;
        resendCooldownSeconds?: number;
      };
      if (!mountedRef.current) return;

      if (!resp.ok || !body.ok) {
        if (resp.status === 429 && typeof body.retryAfterSeconds === 'number') {
          setCooldown(body.retryAfterSeconds);
          setCodeSent(true);
        }
        setErrorMsg(
          body.error ||
            'Não foi possível enviar o código para o seu e-mail. Tente novamente.'
        );
        return;
      }

      setCodeSent(true);
      setCode('');
      setLocked(false);
      setCooldown(body.resendCooldownSeconds ?? 60);
      setInfoMsg(
        `Código de 6 números enviado para ${cleanEmail}. Válido por 10 minutos.`
      );
    } catch {
      if (!mountedRef.current) return;
      setErrorMsg(
        'Erro de conexão ao enviar o código de verificação por e-mail.'
      );
    } finally {
      if (mountedRef.current) {
        setSending(false);
      }
    }
  }, [cleanEmail]);

  useEffect(() => {
    if (!cleanEmail) return;
    if (autoSentEmailRef.current === cleanEmail) return;
    autoSentEmailRef.current = cleanEmail;
    void sendCode();
  }, [cleanEmail, sendCode]);

  const handleVerifyCode = useCallback(
    async (codeOverride?: string) => {
      if (verifying || verifiedSuccess) return;
      const cleanCode = (codeOverride ?? code).replace(/\D/g, '').slice(0, 6);
      if (cleanCode.length !== 6) {
        setErrorMsg('Digite os 6 números do código enviado ao seu e-mail.');
        return;
      }

      setVerifying(true);
      setErrorMsg(null);
      try {
        const resp = await fetch('/api/auth/email-otp/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: cleanEmail,
            purpose: 'ENTREGADOR_LOGIN',
            code: cleanCode,
          }),
        });
        const body = (await resp.json().catch(() => ({}))) as {
          ok?: boolean;
          verificationToken?: string;
          locked?: boolean;
          expired?: boolean;
          error?: string;
        };
        if (!mountedRef.current) return;

        if (!resp.ok || !body.ok || !body.verificationToken) {
          if (body.locked) {
            setLocked(true);
            setCooldown(0);
          }
          setErrorMsg(body.error || 'Código incorreto. Tente novamente.');
          return;
        }

        const consumeResp = await fetch('/api/auth/email-otp/consume', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: cleanEmail,
            purpose: 'ENTREGADOR_LOGIN',
            verificationToken: body.verificationToken,
          }),
        });
        const consumeBody = (await consumeResp.json().catch(() => ({}))) as {
          ok?: boolean;
          error?: string;
        };
        if (!mountedRef.current) return;

        if (!consumeResp.ok || !consumeBody.ok) {
          setErrorMsg(
            consumeBody.error ||
              'A confirmação expirou. Peça um novo código por e-mail.'
          );
          return;
        }

        setVerifiedSuccess(true);
        setErrorMsg(null);
        setInfoMsg(
          'Código confirmado com sucesso! Avançando para o reconhecimento facial...'
        );
        window.setTimeout(() => {
          if (mountedRef.current) {
            onVerified();
          }
        }, 450);
      } catch {
        if (!mountedRef.current) return;
        setErrorMsg(
          'Erro de conexão ao verificar o código. Tente novamente.'
        );
      } finally {
        if (mountedRef.current) {
          setVerifying(false);
        }
      }
    },
    [cleanEmail, code, onVerified, verifiedSuccess, verifying]
  );

  return (
    <div className="fixed inset-0 z-[95] min-h-[100dvh] w-full overflow-y-auto bg-white flex flex-col">
      {/* Cabeçalho em tela cheia */}
      <div className="w-full bg-gradient-to-br from-[#FF6A00] to-[#E55F00] text-white px-5 pt-6 pb-5 shadow-sm shrink-0">
        <div className="w-full max-w-lg mx-auto">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded-lg">
              <Mail className="w-3.5 h-3.5" />
              Verificação por E-mail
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
            Confirme seu login
          </h1>
          <p className="text-xs text-white/90 mt-1">
            Por segurança, enviamos um código de 6 números no seu e-mail toda vez que você entra no App Entregador.
          </p>
        </div>
      </div>

      {/* Corpo em tela cheia */}
      <div className="flex-1 w-full flex flex-col">
        <div className="flex-1 w-full max-w-lg mx-auto px-5 py-5 flex flex-col gap-4">
          {/* Dados do entregador */}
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
                Digite o código enviado para seu e-mail
              </p>
              <p className="text-xs text-neutral-600">
                Verifique sua caixa de entrada e também a pasta de spam ou lixo eletrônico.
              </p>
            </div>

            {sending && !codeSent && (
              <div className="p-3 rounded-xl bg-white border border-[#FFD6BA] flex items-center justify-center gap-2 text-xs font-bold text-[#FF6A00]">
                <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
                <span>Enviando código para {cleanEmail}...</span>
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
                <span>{errorMsg}</span>
              </div>
            )}

            <OtpCodeInput
              value={code}
              onChange={(val) => {
                setCode(val);
                if (errorMsg) setErrorMsg(null);
              }}
              disabled={sending || verifying || verifiedSuccess || locked}
              hasError={Boolean(errorMsg)}
              autoFocus={true}
              onComplete={(fullCode) => {
                if (!locked && !verifying && !verifiedSuccess) {
                  void handleVerifyCode(fullCode);
                }
              }}
            />

            <button
              type="button"
              disabled={
                verifying ||
                verifiedSuccess ||
                sending ||
                locked ||
                code.replace(/\D/g, '').length !== 6
              }
              onClick={() => void handleVerifyCode()}
              className="w-full h-12 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 cursor-pointer"
            >
              {verifying ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Validando código...
                </>
              ) : verifiedSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Código confirmado!
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  Confirmar código e continuar
                </>
              )}
            </button>

            <button
              type="button"
              disabled={sending || verifying || verifiedSuccess || cooldown > 0}
              onClick={() => void sendCode()}
              className="w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${sending ? 'animate-spin' : ''}`}
              />
              {sending
                ? 'Enviando novo código...'
                : cooldown > 0
                ? `Reenviar código em ${cooldown}s`
                : codeSent
                ? 'Reenviar código por e-mail'
                : 'Enviar código por e-mail'}
            </button>
          </div>

          {/* Rodapé: sair */}
          <div className="mt-auto pt-4 border-t border-neutral-100 flex items-center justify-between">
            <span className="text-[11px] text-neutral-400">
              Verificação de segurança BTM Food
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
