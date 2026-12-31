import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Delete, KeyRound, Lock, ShieldCheck } from 'lucide-react';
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
}

type PinSlots = [string, string, string, string];
const EMPTY_SLOTS: PinSlots = ['', '', '', ''];
const DESKTOP_DIGIT_PAIRS: ReadonlyArray<{ label: string; pair: string }> = [
  { label: '1  •  2', pair: '12' },
  { label: '3  •  4', pair: '34' },
  { label: '5  •  6', pair: '56' },
  { label: '7  •  8', pair: '78' },
  { label: '9  •  0', pair: '90' },
];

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
  const [pinPairs, setPinPairs] = useState<string[]>([]);
  const [currentPinSaved, setCurrentPinSaved] = useState('');
  const [currentPinPairsSaved, setCurrentPinPairsSaved] = useState<string[] | null>(null);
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
  const pinPairsRef = useRef<string[]>([]);
  const submittingRef = useRef(false);

  const digits = pinSlots.join('');
  const isUsingPairs = pinPairs.length > 0;
  const filledCount = isUsingPairs ? pinPairs.length : digits.length;

  const updateSlots = useCallback((next: PinSlots) => {
    pinSlotsRef.current = next;
    setPinSlots(next);
  }, []);

  const updatePairs = useCallback((next: string[]) => {
    pinPairsRef.current = next;
    setPinPairs(next);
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
    updatePairs([]);
    setCurrentPinSaved('');
    setCurrentPinPairsSaved(null);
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
  }, [open, mode, lojaId, initialLockedUntil, updateSlots, updatePairs]);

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
              body: JSON.stringify(
                currentPinPairsSaved && currentPinPairsSaved.length === 4
                  ? {
                      currentPinPairs: currentPinPairsSaved,
                      newPin: pinValue,
                    }
                  : {
                      currentPin: currentPinSaved,
                      newPin: pinValue,
                    }
              ),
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
      currentPinPairsSaved,
      currentPinSaved,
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

  const submitFourPairs = useCallback(
    async (pairs: string[]) => {
      if (submittingRef.current || busy || isLocked || pairs.length !== 4) return;
      submittingRef.current = true;
      setErrorMsg(null);
      setBusy(true);
      try {
        const res = await apiFetch<LojaPinVerifyResponse>(
          `/api/lojas/${lojaId}/pin/verify`,
          {
            method: 'POST',
            body: JSON.stringify({ digitPairs: pairs }),
          }
        );
        if (effectiveMode === 'verify') {
          if (res.ok && res.verified) {
            onSuccess({ mode: 'verify' });
            return;
          }
          if (res.needsSetup) {
            setEffectiveMode('create');
            setStep('new');
            updatePairs([]);
            updateSlots([...EMPTY_SLOTS] as PinSlots);
            focusSlot(0);
            return;
          }
        } else if (effectiveMode === 'change' && step === 'current') {
          if (res.ok && res.verified) {
            setCurrentPinSaved('');
            setCurrentPinPairsSaved(pairs);
            updatePairs([]);
            updateSlots([...EMPTY_SLOTS] as PinSlots);
            setAttemptsLeft(null);
            setErrorMsg(null);
            setStep('new');
            focusSlot(0);
            return;
          }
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
        updatePairs([]);
        updateSlots([...EMPTY_SLOTS] as PinSlots);
      } catch (err: unknown) {
        setErrorMsg(
          err instanceof Error ? err.message : 'PIN incorreto, tente novamente'
        );
        updatePairs([]);
        updateSlots([...EMPTY_SLOTS] as PinSlots);
      } finally {
        setBusy(false);
        submittingRef.current = false;
      }
    },
    [
      apiFetch,
      busy,
      effectiveMode,
      focusSlot,
      isLocked,
      lojaId,
      onSuccess,
      step,
      updatePairs,
      updateSlots,
    ]
  );

  const handleDesktopPairPress = useCallback(
    (pair: string) => {
      if (busy || isLocked) return;
      if (errorMsg && !isLocked) setErrorMsg(null);
      if (pinPairsRef.current.length >= 4) return;
      // If user had typed raw digits, clear them so pairs stay consistent
      if (pinSlotsRef.current.some((s) => s.length > 0)) {
        updateSlots([...EMPTY_SLOTS] as PinSlots);
      }
      const next = [...pinPairsRef.current, pair].slice(0, 4);
      updatePairs(next);
      if (next.length === 4) {
        window.setTimeout(() => {
          void submitFourPairs(next);
        }, 80);
      }
    },
    [busy, errorMsg, isLocked, submitFourPairs, updatePairs, updateSlots]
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
      if (pinPairsRef.current.length > 0) updatePairs([]);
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
    [busy, errorMsg, focusSlot, isLocked, scheduleSubmitIfComplete, updatePairs, updateSlots]
  );

  const applyPastedText = useCallback(
    (rawText: string, startIndex = 0) => {
      if (busy || isLocked) return;
      const cleaned = rawText.replace(/\D/g, '').slice(0, 4);
      if (!cleaned) return;
      if (pinPairsRef.current.length > 0) updatePairs([]);
      if (errorMsg && !isLocked) setErrorMsg(null);

      const next: PinSlots = [...pinSlotsRef.current] as PinSlots;
      // Ao colar 4 dígitos (PIN completo), sempre preenche os 4 quadradinhos a partir do primeiro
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
    [busy, errorMsg, focusSlot, isLocked, scheduleSubmitIfComplete, updatePairs, updateSlots]
  );

  const handleDigitPress = useCallback(
    (d: string) => {
      if (busy || isLocked) return;
      if (pinPairsRef.current.length > 0) updatePairs([]);
      const firstEmpty = pinSlotsRef.current.findIndex((slot) => !slot);
      if (firstEmpty === -1) return;
      setDigitAt(firstEmpty, d, false);
    },
    [busy, isLocked, setDigitAt, updatePairs]
  );

  const handleBackspace = useCallback(() => {
    if (busy || isLocked) return;
    if (pinPairsRef.current.length > 0) {
      updatePairs(pinPairsRef.current.slice(0, -1));
      return;
    }
    const next: PinSlots = [...pinSlotsRef.current] as PinSlots;
    for (let i = 3; i >= 0; i--) {
      if (next[i]) {
        next[i] = '';
        updateSlots(next);
        return;
      }
    }
  }, [busy, isLocked, updatePairs, updateSlots]);

  const handleClear = useCallback(() => {
    if (busy || isLocked) return;
    updatePairs([]);
    updateSlots([...EMPTY_SLOTS] as PinSlots);
    focusSlot(0);
  }, [busy, focusSlot, isLocked, updatePairs, updateSlots]);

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
        // Caso o usuário digite por cima de um dígito já preenchido (teclado mobile)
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

      // Permitir atalhos do sistema (Ctrl+V / Cmd+V / Ctrl+A / Ctrl+C)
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

      // Bloqueia letras e símbolos inválidos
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

      // Se o foco já está em um dos 4 quadradinhos do PIN, o próprio input trata o evento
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

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={pinOverlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={headerTitle}
      onClick={() => {
        if (!busy) onClose();
      }}
      className="fixed inset-0 z-[1350] bg-white sm:bg-black/55 sm:backdrop-blur-xs flex flex-col sm:items-center sm:justify-center sm:p-4 overflow-hidden"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full h-full sm:h-auto sm:max-h-[92dvh] sm:max-w-md bg-white sm:border-2 sm:border-[#FF6A00] sm:rounded-3xl sm:shadow-2xl flex flex-col overflow-hidden"
      >
        <header className="bg-gradient-to-r from-[#FF6A00] to-[#E64D00] text-white px-4 sm:px-5 pt-[max(env(safe-area-inset-top),14px)] pb-3.5 flex items-center gap-3 shrink-0">
          <button
            type="button"
            disabled={busy}
            onClick={onClose}
            aria-label="Voltar"
            className="min-h-[44px] px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-50 touch-manipulation"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Voltar</span>
          </button>
          <div className="flex items-center gap-2 min-w-0 flex-1">
            {mode === 'create' ? (
              <ShieldCheck className="w-4 h-4 shrink-0" />
            ) : mode === 'change' ? (
              <KeyRound className="w-4 h-4 shrink-0" />
            ) : (
              <Lock className="w-4 h-4 shrink-0" />
            )}
            <h3 className="text-base font-extrabold truncate">{headerTitle}</h3>
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-5 space-y-4">
          <div className="text-center space-y-1">
            <p className="text-sm sm:text-base font-extrabold text-neutral-900 leading-snug">
              {promptTitle}
            </p>
            <p className="text-xs text-neutral-500 leading-relaxed">
              {promptSubtitle}
            </p>
          </div>

          {/* 4 quadradinhos interativos do PIN — digitação direta pelo teclado, auto-avanço, Backspace e Ctrl+V */}
          <div className="flex items-center justify-center gap-3 sm:gap-3.5 py-1.5">
            {[0, 1, 2, 3].map((idx) => {
              const pairValue = pinPairs[idx];
              const value = pairValue ? '•' : pinSlots[idx];
              const filled = value.length > 0;
              return (
                <input
                  key={idx}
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
                  onClick={(e) => {
                    e.currentTarget.focus();
                    try {
                      e.currentTarget.select();
                    } catch {
                      // ignore
                    }
                  }}
                  onChange={(e) => handleSlotChange(idx, e.target.value)}
                  onKeyDown={(e) => handleSlotKeyDown(idx, e)}
                  onPaste={(e) => handleSlotPaste(idx, e)}
                  className={`w-15 h-16 sm:w-16 sm:h-17 rounded-2xl border-2 text-center text-2xl sm:text-3xl font-black font-mono-num caret-[#FF6A00] outline-none transition-all cursor-text disabled:cursor-not-allowed ${
                    isLocked
                      ? 'border-red-300 bg-red-50 text-red-500'
                      : filled
                      ? 'border-[#FF6A00] bg-[#FFF0E6] text-[#FF6A00] shadow-sm focus:bg-white focus:ring-4 focus:ring-[#FF6A00]/20'
                      : 'border-[#FFD6BA] bg-[#FFF8F3] text-neutral-900 hover:border-[#FF6A00]/65 focus:border-[#FF6A00] focus:bg-white focus:ring-4 focus:ring-[#FF6A00]/20'
                  }`}
                />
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

          {/* Teclado Numérico CELULAR (inalterado) */}
          <div className="grid md:hidden grid-cols-3 gap-2.5 pt-1 select-none">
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
              disabled={busy || isLocked || filledCount === 0}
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
              disabled={busy || isLocked || filledCount === 0}
              onClick={handleBackspace}
              aria-label="Apagar último dígito"
              className="h-13 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-95 text-neutral-700 flex items-center justify-center transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              <Delete className="w-5 h-5" />
            </button>
          </div>

          {/* Teclado Numérico PC / DESKTOP: 2 números por botão (privacidade anti-curioso) e botões maiores */}
          {step === 'verify' || step === 'current' ? (
            <div className="hidden md:block space-y-2.5 pt-1 select-none">
              <p className="text-[11px] font-bold text-neutral-500 text-center">
                Toque no quadrado que contém o número do seu PIN (2 números por tecla para privacidade).
              </p>
              <div className="grid grid-cols-2 gap-3">
                {DESKTOP_DIGIT_PAIRS.map((item) => (
                  <button
                    key={item.pair}
                    type="button"
                    disabled={busy || isLocked}
                    onClick={() => handleDesktopPairPress(item.pair)}
                    className="h-16 rounded-2xl bg-[#FFF8F3] hover:bg-[#FFF0E6] hover:border-[#FF6A00] active:scale-[0.98] active:bg-[#FFD6BA] border-2 border-[#FFD6BA] text-neutral-900 font-mono-num text-2xl font-black tracking-wide transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer shadow-xs"
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={busy || isLocked || filledCount === 0}
                  onClick={handleBackspace}
                  aria-label="Apagar último dígito"
                  className="h-16 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-[0.98] border border-neutral-200 text-neutral-800 text-sm font-extrabold flex items-center justify-center gap-2 transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Delete className="w-5 h-5" />
                  Apagar
                </button>
              </div>
              <button
                type="button"
                disabled={busy || isLocked || filledCount === 0}
                onClick={handleClear}
                className="w-full h-12 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-[0.99] text-neutral-700 text-sm font-extrabold transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                Limpar tudo
              </button>
            </div>
          ) : (
            <div className="hidden md:grid grid-cols-3 gap-3 pt-1 select-none">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
                <button
                  key={num}
                  type="button"
                  disabled={busy || isLocked}
                  onClick={() => handleDigitPress(num)}
                  className="h-16 rounded-2xl bg-[#FFF8F3] hover:bg-[#FFF0E6] hover:border-[#FF6A00] active:scale-[0.98] active:bg-[#FFD6BA] border-2 border-[#FFD6BA] text-neutral-900 font-mono-num text-2xl font-black transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer shadow-xs"
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                disabled={busy || isLocked || filledCount === 0}
                onClick={handleClear}
                className="h-16 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-[0.98] text-neutral-700 text-sm font-extrabold transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                Limpar
              </button>
              <button
                type="button"
                disabled={busy || isLocked}
                onClick={() => handleDigitPress('0')}
                className="h-16 rounded-2xl bg-[#FFF8F3] hover:bg-[#FFF0E6] hover:border-[#FF6A00] active:scale-[0.98] active:bg-[#FFD6BA] border-2 border-[#FFD6BA] text-neutral-900 font-mono-num text-2xl font-black transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer shadow-xs"
              >
                0
              </button>
              <button
                type="button"
                disabled={busy || isLocked || filledCount === 0}
                onClick={handleBackspace}
                aria-label="Apagar último dígito"
                className="h-16 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-[0.98] text-neutral-700 flex items-center justify-center transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <Delete className="w-6 h-6" />
              </button>
            </div>
          )}

          <div className="space-y-2 pt-1 pb-[max(env(safe-area-inset-bottom),12px)]">
            {onForgotPin && (step === 'verify' || step === 'current') && (
              <button
                type="button"
                disabled={busy}
                onClick={onForgotPin}
                className="w-full min-h-[42px] rounded-2xl bg-[#FFF8F3] hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold cursor-pointer transition-colors touch-manipulation"
              >
                Esqueci meu PIN (entrar com senha da loja)
              </button>
            )}
            <button
              type="button"
              disabled={busy}
              onClick={onClose}
              className="w-full min-h-[48px] rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-sm font-extrabold cursor-pointer transition-colors touch-manipulation"
            >
              {busy ? 'Verificando PIN...' : 'Cancelar'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
