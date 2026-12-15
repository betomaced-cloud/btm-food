import React, { useCallback, useEffect, useState } from 'react';
import { Delete, KeyRound, Lock, ShieldCheck, X } from 'lucide-react';

export type LojaPinModalMode = 'create' | 'verify' | 'change';

export interface LojaPinStatusResponse {
  hasPin: boolean;
  failedAttempts?: number;
  locked?: boolean;
  lockedUntil?: string | null;
  remainingLockMs?: number;
}

interface LojaPinVerifyResponse {
  ok: boolean;
  verified?: boolean;
  hasPin?: boolean;
  needsSetup?: boolean;
  locked?: boolean;
  lockedUntil?: string | null;
  remainingLockMs?: number;
  attemptsLeft?: number;
  error?: string;
}

export interface LojaPinModalProps {
  open: boolean;
  mode: LojaPinModalMode;
  lojaId: number;
  lojaNome: string;
  targetLabel?: string;
  initialLockedUntil?: string | null;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  onClose: () => void;
  onSuccess: (result: { mode: LojaPinModalMode }) => void;
}

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const LojaPinModal: React.FC<LojaPinModalProps> = ({
  open,
  mode,
  lojaId,
  lojaNome,
  targetLabel,
  initialLockedUntil,
  apiFetch,
  onClose,
  onSuccess,
}) => {
  // Steps:
  // create: 'new' -> 'confirm'
  // verify: 'verify'
  // change: 'current' -> 'new' -> 'confirm'
  const [effectiveMode, setEffectiveMode] = useState<LojaPinModalMode>(mode);
  const [step, setStep] = useState<'verify' | 'current' | 'new' | 'confirm'>(
    mode === 'create' ? 'new' : mode === 'change' ? 'current' : 'verify'
  );
  const [digits, setDigits] = useState('');
  const [currentPinSaved, setCurrentPinSaved] = useState('');
  const [firstNewPin, setFirstNewPin] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [attemptsLeft, setAttemptsLeft] = useState<number | null>(null);
  const [lockedUntilMs, setLockedUntilMs] = useState<number | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (!open) return;
    setEffectiveMode(mode);
    setStep(mode === 'create' ? 'new' : mode === 'change' ? 'current' : 'verify');
    setDigits('');
    setCurrentPinSaved('');
    setFirstNewPin('');
    setBusy(false);
    setErrorMsg(null);
    setAttemptsLeft(null);
    const parsedLock = initialLockedUntil ? Date.parse(initialLockedUntil) : NaN;
    if (Number.isFinite(parsedLock) && parsedLock > Date.now()) {
      setLockedUntilMs(parsedLock);
      setErrorMsg('PIN incorreto, tente novamente');
    } else {
      setLockedUntilMs(null);
    }
    setNowMs(Date.now());
  }, [open, mode, lojaId, initialLockedUntil]);

  useEffect(() => {
    if (!open || !lockedUntilMs) return;
    const timer = window.setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      if (current >= lockedUntilMs) {
        setLockedUntilMs(null);
        setErrorMsg(null);
        setAttemptsLeft(null);
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [open, lockedUntilMs]);

  const remainingLockMs =
    lockedUntilMs && lockedUntilMs > nowMs ? lockedUntilMs - nowMs : 0;
  const isLocked = remainingLockMs > 0;

  const submitFourDigits = useCallback(
    async (pinValue: string) => {
      if (busy || isLocked || pinValue.length !== 4) return;
      setErrorMsg(null);

      if (effectiveMode === 'create') {
        if (step === 'new') {
          setFirstNewPin(pinValue);
          setDigits('');
          setStep('confirm');
          return;
        }
        if (pinValue !== firstNewPin) {
          setErrorMsg('Os dois PINs não coincidem. Digite o novo PIN novamente.');
          setFirstNewPin('');
          setDigits('');
          setStep('new');
          return;
        }
        setBusy(true);
        try {
          await apiFetch<{ ok: boolean; hasPin: boolean }>(
            `/api/lojas/${lojaId}/pin/create`,
            {
              method: 'POST',
              body: JSON.stringify({ pin: pinValue }),
            }
          );
          onSuccess({ mode: 'create' });
        } catch (err: unknown) {
          setErrorMsg(
            err instanceof Error ? err.message : 'Erro ao criar o PIN da loja.'
          );
          setDigits('');
        } finally {
          setBusy(false);
        }
        return;
      }

      if (effectiveMode === 'verify') {
        setBusy(true);
        try {
          const res = await apiFetch<LojaPinVerifyResponse>(
            `/api/lojas/${lojaId}/pin/verify`,
            {
              method: 'POST',
              body: JSON.stringify({ pin: pinValue }),
            }
          );
          if (res.ok && res.verified) {
            onSuccess({ mode: 'verify' });
            return;
          }
          if (res.needsSetup) {
            setEffectiveMode('create');
            setStep('new');
            setDigits('');
            return;
          }
          if (res.locked && res.lockedUntil) {
            const parsed = Date.parse(res.lockedUntil);
            if (Number.isFinite(parsed)) {
              setLockedUntilMs(parsed);
              setNowMs(Date.now());
            }
          }
          setAttemptsLeft(
            typeof res.attemptsLeft === 'number' ? res.attemptsLeft : null
          );
          setErrorMsg(res.error || 'PIN incorreto, tente novamente');
          setDigits('');
        } catch (err: unknown) {
          setErrorMsg(
            err instanceof Error ? err.message : 'PIN incorreto, tente novamente'
          );
          setDigits('');
        } finally {
          setBusy(false);
        }
        return;
      }

      // mode === 'change'
      if (step === 'current') {
        setBusy(true);
        try {
          const res = await apiFetch<LojaPinVerifyResponse>(
            `/api/lojas/${lojaId}/pin/verify`,
            {
              method: 'POST',
              body: JSON.stringify({ pin: pinValue }),
            }
          );
          if (res.ok && res.verified) {
            setCurrentPinSaved(pinValue);
            setDigits('');
            setAttemptsLeft(null);
            setErrorMsg(null);
            setStep('new');
            return;
          }
          if (res.locked && res.lockedUntil) {
            const parsed = Date.parse(res.lockedUntil);
            if (Number.isFinite(parsed)) {
              setLockedUntilMs(parsed);
              setNowMs(Date.now());
            }
          }
          setAttemptsLeft(
            typeof res.attemptsLeft === 'number' ? res.attemptsLeft : null
          );
          setErrorMsg(res.error || 'PIN incorreto, tente novamente');
          setDigits('');
        } catch (err: unknown) {
          setErrorMsg(
            err instanceof Error ? err.message : 'PIN incorreto, tente novamente'
          );
          setDigits('');
        } finally {
          setBusy(false);
        }
        return;
      }

      if (step === 'new') {
        setFirstNewPin(pinValue);
        setDigits('');
        setStep('confirm');
        return;
      }

      if (pinValue !== firstNewPin) {
        setErrorMsg('Os novos PINs não coincidem. Digite o novo PIN novamente.');
        setFirstNewPin('');
        setDigits('');
        setStep('new');
        return;
      }

      setBusy(true);
      try {
        const res = await apiFetch<LojaPinVerifyResponse>(
          `/api/lojas/${lojaId}/pin/change`,
          {
            method: 'POST',
            body: JSON.stringify({
              currentPin: currentPinSaved,
              newPin: pinValue,
            }),
          }
        );
        if (res.ok) {
          onSuccess({ mode: 'change' });
          return;
        }
        if (res.locked && res.lockedUntil) {
          const parsed = Date.parse(res.lockedUntil);
          if (Number.isFinite(parsed)) {
            setLockedUntilMs(parsed);
            setNowMs(Date.now());
          }
        }
        setErrorMsg(res.error || 'PIN incorreto, tente novamente');
        setDigits('');
        setStep('current');
      } catch (err: unknown) {
        setErrorMsg(
          err instanceof Error ? err.message : 'Erro ao trocar o PIN da loja.'
        );
        setDigits('');
      } finally {
        setBusy(false);
      }
    },
    [apiFetch, busy, currentPinSaved, firstNewPin, isLocked, lojaId, mode, onSuccess, step]
  );

  const handleDigitPress = useCallback(
    (d: string) => {
      if (busy || isLocked) return;
      if (errorMsg && !isLocked) setErrorMsg(null);
      setDigits((prev) => {
        if (prev.length >= 4) return prev;
        const next = `${prev}${d}`;
        if (next.length === 4) {
          window.setTimeout(() => {
            void submitFourDigits(next);
          }, 80);
        }
        return next;
      });
    },
    [busy, errorMsg, isLocked, submitFourDigits]
  );

  const handleBackspace = useCallback(() => {
    if (busy || isLocked) return;
    setDigits((prev) => prev.slice(0, -1));
  }, [busy, isLocked]);

  const handleClear = useCallback(() => {
    if (busy || isLocked) return;
    setDigits('');
  }, [busy, isLocked]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !busy) {
        e.preventDefault();
        onClose();
        return;
      }
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleDigitPress(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, busy, onClose, handleDigitPress, handleBackspace]);

  if (!open) return null;

  const headerTitle =
    mode === 'create'
      ? 'Criar PIN da Loja'
      : mode === 'change'
      ? 'Trocar PIN da Loja'
      : 'PIN de Proteção da Loja';

  const promptTitle =
    mode === 'verify'
      ? 'Digite o PIN da loja para continuar'
      : mode === 'create'
      ? step === 'new'
        ? 'Crie o PIN de 4 dígitos da loja'
        : 'Confirme o PIN de 4 dígitos'
      : step === 'current'
      ? 'Digite o PIN atual da loja'
      : step === 'new'
      ? 'Digite o novo PIN de 4 dígitos'
      : 'Confirme o novo PIN de 4 dígitos';

  const promptSubtitle =
    mode === 'verify'
      ? targetLabel
        ? `${targetLabel} · ${lojaNome}`
        : lojaNome
      : mode === 'create'
      ? step === 'new'
        ? `Primeiro acesso protegido em ${lojaNome}. O PIN protege todas as funções, menos Pedidos.`
        : 'Repita os mesmos 4 números para salvar o PIN da loja.'
      : step === 'current'
      ? `Confirme o PIN atual de ${lojaNome} antes de definir um novo.`
      : step === 'new'
      ? 'Escolha 4 números para o novo PIN desta loja.'
      : 'Repita o novo PIN para concluir a alteração.';

  return (
    <div
      onClick={() => {
        if (!busy) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden apk-modal-card"
      >
        <div className="bg-gradient-to-r from-[#FF6A00] to-[#E64D00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            {mode === 'create' ? (
              <ShieldCheck className="w-4 h-4 shrink-0" />
            ) : mode === 'change' ? (
              <KeyRound className="w-4 h-4 shrink-0" />
            ) : (
              <Lock className="w-4 h-4 shrink-0" />
            )}
            <h3 className="text-sm font-extrabold truncate">{headerTitle}</h3>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={onClose}
            aria-label="Fechar"
            className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4 apk-modal-scroll">
          <div className="text-center space-y-1">
            <p className="text-sm sm:text-base font-extrabold text-neutral-900 leading-snug">
              {promptTitle}
            </p>
            <p className="text-xs text-neutral-500 leading-relaxed">
              {promptSubtitle}
            </p>
          </div>

          {/* 4 bolinhas indicadoras do PIN */}
          <div className="flex items-center justify-center gap-3.5 py-1">
            {[0, 1, 2, 3].map((idx) => {
              const filled = idx < digits.length;
              return (
                <div
                  key={idx}
                  className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-all ${
                    isLocked
                      ? 'border-red-300 bg-red-50'
                      : filled
                      ? 'border-[#FF6A00] bg-[#FFF0E6] shadow-xs'
                      : 'border-[#FFD6BA] bg-[#FFF8F3]'
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full transition-transform ${
                      filled ? 'bg-[#FF6A00] scale-100' : 'bg-transparent scale-50'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {errorMsg && (
            <div className="rounded-2xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-center space-y-1">
              <p className="text-xs font-extrabold text-red-700">{errorMsg}</p>
              {isLocked ? (
                <p className="text-[11px] font-bold text-red-600 font-mono-num">
                  Bloqueado por 5 minutos · Tente novamente em{' '}
                  {formatCountdown(remainingLockMs)}
                </p>
              ) : attemptsLeft !== null && attemptsLeft > 0 ? (
                <p className="text-[11px] font-semibold text-red-600">
                  {attemptsLeft === 1
                    ? 'Resta 1 tentativa antes do bloqueio de 5 minutos.'
                    : `Restam ${attemptsLeft} tentativas antes do bloqueio de 5 minutos.`}
                </p>
              ) : null}
            </div>
          )}

          {/* Teclado Numérico */}
          <div className="grid grid-cols-3 gap-2.5 pt-1 select-none">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
              <button
                key={num}
                type="button"
                disabled={busy || isLocked}
                onClick={() => handleDigitPress(num)}
                className="h-13 rounded-2xl bg-[#FFF8F3] hover:bg-[#FFF0E6] active:scale-95 active:bg-[#FFD6BA] border border-[#FFD6BA] text-neutral-900 font-mono-num text-xl font-extrabold transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer shadow-2xs"
              >
                {num}
              </button>
            ))}

            <button
              type="button"
              disabled={busy || isLocked || digits.length === 0}
              onClick={handleClear}
              className="h-13 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-95 text-neutral-700 text-xs font-extrabold transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              Limpar
            </button>

            <button
              type="button"
              disabled={busy || isLocked}
              onClick={() => handleDigitPress('0')}
              className="h-13 rounded-2xl bg-[#FFF8F3] hover:bg-[#FFF0E6] active:scale-95 active:bg-[#FFD6BA] border border-[#FFD6BA] text-neutral-900 font-mono-num text-xl font-extrabold transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer shadow-2xs"
            >
              0
            </button>

            <button
              type="button"
              disabled={busy || isLocked || digits.length === 0}
              onClick={handleBackspace}
              aria-label="Apagar último dígito"
              className="h-13 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-95 text-neutral-700 flex items-center justify-center transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              <Delete className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              disabled={busy}
              onClick={onClose}
              className="w-full h-11 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-extrabold cursor-pointer transition-colors"
            >
              {busy ? 'Verificando PIN...' : 'Cancelar'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
