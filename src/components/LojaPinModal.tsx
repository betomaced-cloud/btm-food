import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Delete, KeyRound, Lock, ShieldCheck, X } from 'lucide-react';
import { useMobileFullscreenOverlay } from '../lib/use-mobile-fullscreen.ts';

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
  onForgotPin?: () => void;
  customVerify?: (pin: string) => Promise<LojaPinVerifyResponse>;
  customTitle?: string;
  hideForgotPin?: boolean;
  lockoutLabelMinutes?: number;
}

type PinSlots = [string, string, string, string];
const EMPTY_SLOTS: PinSlots = ['', '', '', ''];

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
  onForgotPin,
  customVerify,
  customTitle,
  hideForgotPin,
  lockoutLabelMinutes = 5,
}) => {
  // Steps:
  // create: 'new' -> 'confirm'
  // verify: 'verify'
  // change: 'current' -> 'new' -> 'confirm'
  const [effectiveMode, setEffectiveMode] = useState<LojaPinModalMode>(mode);
  const [step, setStep] = useState<'verify' | 'current' | 'new' | 'confirm'>(
    mode === 'create' ? 'new' : mode === 'change' ? 'current' : 'verify'
  );
  const [pinSlots, setPinSlots] = useState<PinSlots>(EMPTY_SLOTS);
  const [currentPinSaved, setCurrentPinSaved] = useState('');
  const [firstNewPin, setFirstNewPin] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [attemptsLeft, setAttemptsLeft] = useState<number | null>(null);
  const [lockedUntilMs, setLockedUntilMs] = useState<number | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const pinOverlayRef = useMobileFullscreenOverlay<HTMLDivElement>(open, () => {
    if (!busy) onClose();
  });

  const inputRefs = useRef<Array<HTMLInputElement | null>>([null, null, null, null]);
  const pinSlotsRef = useRef<PinSlots>(EMPTY_SLOTS);
  const submittingRef = useRef(false);

  const digits = pinSlots.join('');
  const filledCount = digits.length;

  const updateSlots = useCallback((next: PinSlots) => {
    pinSlotsRef.current = next;
    setPinSlots(next);
  }, []);

  const focusSlot = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(3, index));
    window.requestAnimationFrame(() => {
      const el = inputRefs.current[clamped];
      if (el && !el.disabled) {
        el.focus();
        try {
          el.select();
        } catch {
          // ignore selection errors on restricted input types
        }
      }
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    submittingRef.current = false;
    setEffectiveMode(mode);
    setStep(mode === 'create' ? 'new' : mode === 'change' ? 'current' : 'verify');
    updateSlots([...EMPTY_SLOTS] as PinSlots);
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
  }, [open, mode, lojaId, initialLockedUntil, updateSlots]);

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

  useEffect(() => {
    if (!open || busy || isLocked) return;
    if (pinSlotsRef.current.every((slot) => !slot)) {
      const timer = window.setTimeout(() => {
        const el = inputRefs.current[0];
        if (el && !el.disabled) {
          el.focus();
        }
      }, 40);
      return () => window.clearTimeout(timer);
    }
  }, [open, busy, isLocked, step, digits]);

  const submitFourDigits = useCallback(
    async (pinValue: string) => {
      if (submittingRef.current || busy || isLocked || pinValue.length !== 4) return;
      submittingRef.current = true;
      setErrorMsg(null);

      try {
        if (effectiveMode === 'create') {
          if (step === 'new') {
            setFirstNewPin(pinValue);
            updateSlots([...EMPTY_SLOTS] as PinSlots);
            setStep('confirm');
            focusSlot(0);
            return;
          }
          if (pinValue !== firstNewPin) {
            setErrorMsg('Os dois PINs não coincidem. Digite o novo PIN novamente.');
            setFirstNewPin('');
            updateSlots([...EMPTY_SLOTS] as PinSlots);
            setStep('new');
            focusSlot(0);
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
            updateSlots([...EMPTY_SLOTS] as PinSlots);
            focusSlot(0);
          } finally {
            setBusy(false);
          }
          return;
        }

        if (effectiveMode === 'verify') {
          setBusy(true);
          try {
            const res = customVerify
              ? await customVerify(pinValue)
              : await apiFetch<LojaPinVerifyResponse>(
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
            if (!customVerify && res.needsSetup) {
              setEffectiveMode('create');
              setStep('new');
              updateSlots([...EMPTY_SLOTS] as PinSlots);
              focusSlot(0);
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
            updateSlots([...EMPTY_SLOTS] as PinSlots);
            if (!res.locked) focusSlot(0);
          } catch (err: unknown) {
            setErrorMsg(
              err instanceof Error ? err.message : 'PIN incorreto, tente novamente'
            );
            updateSlots([...EMPTY_SLOTS] as PinSlots);
            focusSlot(0);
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
              updateSlots([...EMPTY_SLOTS] as PinSlots);
              setAttemptsLeft(null);
              setErrorMsg(null);
              setStep('new');
              focusSlot(0);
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
            updateSlots([...EMPTY_SLOTS] as PinSlots);
            if (!res.locked) focusSlot(0);
          } catch (err: unknown) {
            setErrorMsg(
              err instanceof Error ? err.message : 'PIN incorreto, tente novamente'
            );
            updateSlots([...EMPTY_SLOTS] as PinSlots);
            focusSlot(0);
          } finally {
            setBusy(false);
          }
          return;
        }

        if (step === 'new') {
          setFirstNewPin(pinValue);
          updateSlots([...EMPTY_SLOTS] as PinSlots);
          setStep('confirm');
          focusSlot(0);
          return;
        }

        if (pinValue !== firstNewPin) {
          setErrorMsg('Os novos PINs não coincidem. Digite o novo PIN novamente.');
          setFirstNewPin('');
          updateSlots([...EMPTY_SLOTS] as PinSlots);
          setStep('new');
          focusSlot(0);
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
          updateSlots([...EMPTY_SLOTS] as PinSlots);
          setStep('current');
          if (!res.locked) focusSlot(0);
        } catch (err: unknown) {
          setErrorMsg(
            err instanceof Error ? err.message : 'Erro ao trocar o PIN da loja.'
          );
          updateSlots([...EMPTY_SLOTS] as PinSlots);
          focusSlot(0);
        } finally {
          setBusy(false);
        }
      } finally {
        submittingRef.current = false;
      }
    },
    [
      apiFetch,
      busy,
      currentPinSaved,
      customVerify,
      effectiveMode,
      firstNewPin,
      focusSlot,
      isLocked,
      lojaId,
      onSuccess,
      step,
      updateSlots,
    ]
  );

  const scheduleSubmitIfComplete = useCallback(
    (next: PinSlots) => {
      if (next.every((d) => d.length === 1)) {
        const fullPin = next.join('');
        window.setTimeout(() => {
          void submitFourDigits(fullPin);
        }, 80);
      }
    },
    [submitFourDigits]
  );

  const setDigitAt = useCallback(
    (index: number, digit: string, shouldFocusNext = true) => {
      if (busy || isLocked || !/^[0-9]$/.test(digit)) return;
      if (errorMsg && !isLocked) setErrorMsg(null);
      const next: PinSlots = [...pinSlotsRef.current] as PinSlots;
      next[index] = digit;
      updateSlots(next);

      if (next.every((d) => d.length === 1)) {
        scheduleSubmitIfComplete(next);
        return;
      }

      if (shouldFocusNext) {
        if (index < 3) {
          focusSlot(index + 1);
        } else {
          const firstEmpty = next.findIndex((d) => !d);
          if (firstEmpty !== -1) focusSlot(firstEmpty);
        }
      }
    },
    [busy, errorMsg, focusSlot, isLocked, scheduleSubmitIfComplete, updateSlots]
  );

  const applyPastedText = useCallback(
    (rawText: string, startIndex = 0) => {
      if (busy || isLocked) return;
      const cleaned = rawText.replace(/\D/g, '').slice(0, 4);
      if (!cleaned) return;
      if (errorMsg && !isLocked) setErrorMsg(null);

      const next: PinSlots = [...pinSlotsRef.current] as PinSlots;
      const origin = cleaned.length >= 4 ? 0 : startIndex;
      for (let i = 0; i < cleaned.length && origin + i < 4; i++) {
        next[origin + i] = cleaned[i];
      }
      updateSlots(next);

      if (next.every((d) => d.length === 1)) {
        focusSlot(3);
        scheduleSubmitIfComplete(next);
      } else {
        const nextFocusIdx = Math.min(3, origin + cleaned.length);
        focusSlot(nextFocusIdx);
      }
    },
    [busy, errorMsg, focusSlot, isLocked, scheduleSubmitIfComplete, updateSlots]
  );

  const handleDigitPress = useCallback(
    (d: string) => {
      if (busy || isLocked) return;
      const firstEmpty = pinSlotsRef.current.findIndex((slot) => !slot);
      if (firstEmpty === -1) return;
      setDigitAt(firstEmpty, d, false);
    },
    [busy, isLocked, setDigitAt]
  );

  const handleBackspace = useCallback(() => {
    if (busy || isLocked) return;
    const next: PinSlots = [...pinSlotsRef.current] as PinSlots;
    for (let i = 3; i >= 0; i--) {
      if (next[i]) {
        next[i] = '';
        updateSlots(next);
        return;
      }
    }
  }, [busy, isLocked, updateSlots]);

  const handleClear = useCallback(() => {
    if (busy || isLocked) return;
    updateSlots([...EMPTY_SLOTS] as PinSlots);
    focusSlot(0);
  }, [busy, focusSlot, isLocked, updateSlots]);

  const handleSlotChange = useCallback(
    (index: number, rawValue: string) => {
      if (busy || isLocked) return;
      const cleaned = rawValue.replace(/\D/g, '');
      const prevVal = pinSlotsRef.current[index];

      if (cleaned.length === 0) {
        const next: PinSlots = [...pinSlotsRef.current] as PinSlots;
        next[index] = '';
        updateSlots(next);
        return;
      }

      if (cleaned.length >= 3) {
        applyPastedText(cleaned, 0);
        return;
      }

      if (cleaned.length === 2) {
        const newChar =
          prevVal && cleaned[0] === prevVal
            ? cleaned[1]
            : prevVal && cleaned[1] === prevVal
            ? cleaned[0]
            : cleaned[cleaned.length - 1];
        setDigitAt(index, newChar, true);
        return;
      }

      setDigitAt(index, cleaned[0], true);
    },
    [applyPastedText, busy, isLocked, setDigitAt, updateSlots]
  );

  const handleSlotKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Escape' && !busy) {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }

      if (busy || isLocked) {
        if (e.key !== 'Tab') e.preventDefault();
        return;
      }

      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        setDigitAt(index, e.key, true);
        return;
      }

      if (e.key === 'Backspace' || e.keyCode === 8) {
        e.preventDefault();
        const next: PinSlots = [...pinSlotsRef.current] as PinSlots;
        if (next[index]) {
          next[index] = '';
          updateSlots(next);
        } else if (index > 0) {
          next[index - 1] = '';
          updateSlots(next);
          focusSlot(index - 1);
        }
        return;
      }

      if (e.key === 'Delete') {
        e.preventDefault();
        const next: PinSlots = [...pinSlotsRef.current] as PinSlots;
        next[index] = '';
        updateSlots(next);
        return;
      }

      if (e.key === 'ArrowLeft' && index > 0) {
        e.preventDefault();
        focusSlot(index - 1);
        return;
      }

      if (e.key === 'ArrowRight' && index < 3) {
        e.preventDefault();
        focusSlot(index + 1);
        return;
      }

      if (e.key.length === 1) {
        e.preventDefault();
      }
    },
    [busy, focusSlot, isLocked, onClose, setDigitAt, updateSlots]
  );

  const handleSlotPaste = useCallback(
    (index: number, e: React.ClipboardEvent<HTMLInputElement>) => {
      const text = e.clipboardData?.getData('text') || '';
      const cleaned = text.replace(/\D/g, '');
      if (!cleaned) return;
      e.preventDefault();
      applyPastedText(cleaned, index);
    },
    [applyPastedText]
  );

  useEffect(() => {
    if (!open) return;

    const onWindowKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !busy) {
        e.preventDefault();
        onClose();
        return;
      }

      const target = e.target as Node | null;
      if (target && inputRefs.current.some((el) => el === target)) {
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey || busy || isLocked) return;

      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        const firstEmpty = pinSlotsRef.current.findIndex((slot) => !slot);
        const targetIndex = firstEmpty === -1 ? 3 : firstEmpty;
        setDigitAt(targetIndex, e.key, true);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        const next: PinSlots = [...pinSlotsRef.current] as PinSlots;
        for (let i = 3; i >= 0; i--) {
          if (next[i]) {
            next[i] = '';
            updateSlots(next);
            focusSlot(i);
            return;
          }
        }
        focusSlot(0);
      }
    };

    const onWindowPaste = (e: ClipboardEvent) => {
      if (e.defaultPrevented || busy || isLocked) return;
      const text = e.clipboardData?.getData('text') || '';
      const cleaned = text.replace(/\D/g, '');
      if (!cleaned) return;
      e.preventDefault();
      applyPastedText(cleaned, 0);
    };

    window.addEventListener('keydown', onWindowKeyDown);
    window.addEventListener('paste', onWindowPaste);
    return () => {
      window.removeEventListener('keydown', onWindowKeyDown);
      window.removeEventListener('paste', onWindowPaste);
    };
  }, [open, busy, isLocked, onClose, setDigitAt, updateSlots, focusSlot, applyPastedText]);

  if (!open) return null;

  const modalTitle =
    effectiveMode === 'create'
      ? 'Criar PIN da loja'
      : effectiveMode === 'change'
      ? 'Trocar PIN da loja'
      : customTitle || 'PIN da loja';

  const promptSubtitle =
    effectiveMode === 'verify'
      ? targetLabel
        ? `${targetLabel} · ${lojaNome}`
        : `Digite os 4 números de ${lojaNome}`
      : effectiveMode === 'create'
      ? step === 'new'
        ? `Crie um PIN de 4 dígitos para proteger ${lojaNome}`
        : 'Repita os mesmos 4 números para confirmar'
      : step === 'current'
      ? `Digite o PIN atual de ${lojaNome}`
      : step === 'new'
      ? 'Escolha 4 números para o novo PIN'
      : 'Repita o novo PIN para concluir';

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={pinOverlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={modalTitle}
      onClick={() => {
        if (!busy) onClose();
      }}
      className="fixed inset-0 z-[1350] bg-black/72 backdrop-blur-[10px] flex items-center justify-center p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[360px] bg-[rgba(15,15,15,0.68)] backdrop-blur-[18px] border border-[rgba(255,255,255,0.18)] rounded-[28px] shadow-[0_24px_60px_rgba(0,0,0,0.6)] text-white px-6 pt-6 pb-6 space-y-5"
      >
        <button
          type="button"
          disabled={busy}
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white/85 flex items-center justify-center cursor-pointer transition-colors disabled:opacity-50"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Cabeçalho central minimalista */}
        <div className="flex flex-col items-center text-center gap-2 pt-1">
          <div className="w-12 h-12 rounded-full bg-[rgba(255,122,0,0.2)] border border-[#FF7A00]/45 text-[#FF7A00] flex items-center justify-center shadow-[0_0_24px_rgba(255,122,0,0.25)]">
            {effectiveMode === 'create' ? (
              <ShieldCheck className="w-5 h-5" />
            ) : effectiveMode === 'change' ? (
              <KeyRound className="w-5 h-5" />
            ) : (
              <Lock className="w-5 h-5" />
            )}
          </div>
          <h3 className="text-xl font-black tracking-tight text-white">
            {modalTitle}
          </h3>
          <p className="text-xs font-medium text-white/70 leading-snug max-w-[260px]">
            {promptSubtitle}
          </p>
        </div>

        {/* 4 bolinhas do PIN (com inputs numéricos acessíveis para digitação/colagem direta) */}
        <div className="flex items-center justify-center gap-4 py-1">
          {[0, 1, 2, 3].map((idx) => {
            const value = pinSlots[idx];
            const filled = value.length > 0;
            return (
              <div
                key={idx}
                onClick={() => focusSlot(idx)}
                className={`relative w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all cursor-text ${
                  isLocked
                    ? 'border-red-400/70 bg-red-500/20'
                    : filled
                    ? 'border-[#FF7A00] bg-[rgba(255,122,0,0.22)] shadow-[0_0_16px_rgba(255,122,0,0.45)] scale-105'
                    : 'border-white/30 bg-white/8 hover:border-white/50'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 rounded-full transition-all duration-150 ${
                    isLocked
                      ? 'bg-red-400 scale-75'
                      : filled
                      ? 'bg-white scale-100 shadow-[0_0_8px_rgba(255,255,255,0.85)]'
                      : 'bg-white/20 scale-50'
                  }`}
                />
                <input
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="password"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                  enterKeyHint={idx === 3 ? 'done' : 'next'}
                  maxLength={4}
                  value={value}
                  disabled={busy || isLocked}
                  aria-label={`Dígito ${idx + 1} do PIN`}
                  onFocus={(e) => {
                    try {
                      e.currentTarget.select();
                    } catch {
                      // ignore
                    }
                  }}
                  onChange={(e) => handleSlotChange(idx, e.target.value)}
                  onKeyDown={(e) => handleSlotKeyDown(idx, e)}
                  onPaste={(e) => handleSlotPaste(idx, e)}
                  className="absolute inset-0 w-full h-full rounded-full opacity-0 cursor-text disabled:cursor-not-allowed"
                />
              </div>
            );
          })}
        </div>

        {errorMsg && (
          <div className="rounded-2xl bg-red-500/20 border border-red-400/45 px-3.5 py-2.5 text-center space-y-1">
            <p className="text-xs font-extrabold text-red-100">{errorMsg}</p>
            {isLocked ? (
              <p className="text-[11px] font-bold text-red-200 font-mono-num">
                Bloqueado por {lockoutLabelMinutes} minutos · Tente novamente em{' '}
                {formatCountdown(remainingLockMs)}
              </p>
            ) : attemptsLeft !== null && attemptsLeft > 0 ? (
              <p className="text-[11px] font-semibold text-red-200">
                {attemptsLeft === 1
                  ? `Resta 1 tentativa antes do bloqueio de ${lockoutLabelMinutes} minutos.`
                  : `Restam ${attemptsLeft} tentativas antes do bloqueio de ${lockoutLabelMinutes} minutos.`}
              </p>
            ) : null}
          </div>
        )}

        {/* Teclado numérico padrão: 1 a 9 e 0 centralizado, botões redondos claros com número escuro */}
        <div className="grid grid-cols-3 gap-3.5 place-items-center pt-1 select-none max-w-[260px] mx-auto w-full">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <button
              key={num}
              type="button"
              disabled={busy || isLocked}
              onClick={() => handleDigitPress(num)}
              className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-white/92 hover:bg-white active:scale-95 text-neutral-900 font-mono-num text-2xl font-black transition-all shadow-[0_6px_18px_rgba(0,0,0,0.3)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center touch-manipulation"
            >
              {num}
            </button>
          ))}

          <button
            type="button"
            disabled={busy || isLocked || filledCount === 0}
            onClick={handleClear}
            className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 text-white/85 text-[11px] font-extrabold transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center touch-manipulation"
          >
            Limpar
          </button>

          <button
            type="button"
            disabled={busy || isLocked}
            onClick={() => handleDigitPress('0')}
            className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-white/92 hover:bg-white active:scale-95 text-neutral-900 font-mono-num text-2xl font-black transition-all shadow-[0_6px_18px_rgba(0,0,0,0.3)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center touch-manipulation"
          >
            0
          </button>

          <button
            type="button"
            disabled={busy || isLocked || filledCount === 0}
            onClick={handleBackspace}
            aria-label="Apagar último dígito"
            className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 text-white/85 flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer touch-manipulation"
          >
            <Delete className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2 pt-1">
          {busy && (
            <p className="text-center text-xs font-bold text-[#FFB067]">
              Verificando PIN...
            </p>
          )}
          {!hideForgotPin && onForgotPin && (step === 'verify' || step === 'current') && (
            <button
              type="button"
              disabled={busy}
              onClick={onForgotPin}
              className="w-full min-h-[40px] rounded-full bg-white/8 hover:bg-white/16 border border-white/15 text-[#FFB067] text-xs font-extrabold cursor-pointer transition-colors touch-manipulation"
            >
              Esqueci meu PIN (entrar com senha da loja)
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
