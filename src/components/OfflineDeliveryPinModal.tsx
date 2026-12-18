import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Delete,
  Lock,
  MapPin,
  ShieldCheck,
  WifiOff,
  X,
} from 'lucide-react';
import { formatBRL, type Pedido } from '../types/btm.ts';
import {
  DELIVERY_PIN_ERROR_MSG,
  extractPedidoPinHash,
  normalizeDeliveryPin4,
  verifyDeliveryPinHash,
} from '../lib/delivery-pin.ts';
import { getOfflineDeliveryPackage } from '../lib/offline-delivery-package.ts';

export interface DeliverySuccessSummary {
  pedidoId: number;
  clienteNome: string;
  valorEntregador: string;
  taxaEsperaLoja?: string;
  totalRecebido: string;
  offlinePending: boolean;
  remainingStopsCount: number;
}

interface OfflineDeliveryPinModalProps {
  open: boolean;
  pedido: Pedido | null;
  isOnline: boolean;
  busy?: boolean;
  onClose: () => void;
  onConfirmDelivery: (
    pin4: string
  ) => Promise<{ ok: boolean; summary?: DeliverySuccessSummary; error?: string }>;
}

export const OfflineDeliveryPinModal: React.FC<OfflineDeliveryPinModalProps> = ({
  open,
  pedido,
  isOnline,
  busy = false,
  onClose,
  onConfirmDelivery,
}) => {
  const [digits, setDigits] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [shakeTick, setShakeTick] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [successSummary, setSuccessSummary] =
    useState<DeliverySuccessSummary | null>(null);

  useEffect(() => {
    if (open) {
      setDigits('');
      setErrorMsg(null);
      setSubmitting(false);
      setSuccessSummary(null);
    }
  }, [open, pedido?.id]);

  const resolveHiddenPinHash = useCallback((): string => {
    if (!pedido) return '';
    const fromPedido = extractPedidoPinHash(pedido);
    if (fromPedido) return fromPedido;
    const savedPkg = getOfflineDeliveryPackage(pedido.id);
    return savedPkg?.codigoEntregaHash || '';
  }, [pedido]);

  const triggerPinError = useCallback((msg = DELIVERY_PIN_ERROR_MSG) => {
    setErrorMsg(msg);
    setShakeTick((n) => n + 1);
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate([70, 50, 70]);
      } catch {
        // ignore
      }
    }
  }, []);

  const handleSubmitPin = useCallback(
    async (candidateRaw?: string) => {
      if (!pedido || submitting || busy) return;
      const pin4 = normalizeDeliveryPin4(candidateRaw ?? digits);
      if (pin4.length !== 4) {
        triggerPinError(DELIVERY_PIN_ERROR_MSG);
        return;
      }

      const expectedHash = resolveHiddenPinHash();
      if (expectedHash && !verifyDeliveryPinHash(pedido.id, pin4, expectedHash)) {
        triggerPinError(DELIVERY_PIN_ERROR_MSG);
        setDigits('');
        return;
      }

      setSubmitting(true);
      setErrorMsg(null);
      try {
        const result = await onConfirmDelivery(pin4);
        if (result.ok && result.summary) {
          if (
            typeof navigator !== 'undefined' &&
            typeof navigator.vibrate === 'function'
          ) {
            try {
              navigator.vibrate(120);
            } catch {
              // ignore
            }
          }
          setSuccessSummary(result.summary);
        } else {
          triggerPinError(result.error || DELIVERY_PIN_ERROR_MSG);
          setDigits('');
        }
      } catch (err: unknown) {
        triggerPinError(
          err instanceof Error && err.message
            ? err.message
            : DELIVERY_PIN_ERROR_MSG
        );
        setDigits('');
      } finally {
        setSubmitting(false);
      }
    },
    [
      pedido,
      submitting,
      busy,
      digits,
      resolveHiddenPinHash,
      onConfirmDelivery,
      triggerPinError,
    ]
  );

  const handleDigitPress = useCallback(
    (d: string) => {
      if (submitting || busy || successSummary) return;
      setErrorMsg(null);
      setDigits((prev) => {
        if (prev.length >= 4) return prev;
        return prev + d;
      });
    },
    [submitting, busy, successSummary]
  );

  const handleBackspace = useCallback(() => {
    if (submitting || busy || successSummary) return;
    setErrorMsg(null);
    setDigits((prev) => prev.slice(0, -1));
  }, [submitting, busy, successSummary]);

  const handleClear = useCallback(() => {
    if (submitting || busy || successSummary) return;
    setErrorMsg(null);
    setDigits('');
  }, [submitting, busy, successSummary]);

  // Suporte a teclado físico sem perder o fluxo tátil com uma mão
  useEffect(() => {
    if (!open || successSummary) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        handleDigitPress(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Enter' && digits.length === 4) {
        e.preventDefault();
        void handleSubmitPin(digits);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    open,
    successSummary,
    digits,
    handleDigitPress,
    handleBackspace,
    handleSubmitPin,
    onClose,
  ]);

  if (!open) return null;

  // Tela verde de sucesso imediato após validar o código de 4 dígitos
  if (successSummary) {
    return (
      <div
        className="fixed inset-0 z-[90] bg-emerald-600 text-white flex flex-col justify-between px-5 pt-8 pb-8 sm:px-8"
        role="dialog"
        aria-modal="true"
        aria-label="Entrega concluída com sucesso"
      >
        <div className="max-w-md mx-auto w-full flex items-center justify-between text-emerald-100 text-xs font-bold">
          <span>BTM Food · Pedido #{successSummary.pedidoId}</span>
          <span>
            {successSummary.offlinePending ? 'Salvo no celular' : 'Sincronizado'}
          </span>
        </div>

        <div className="max-w-md mx-auto w-full flex flex-col items-center text-center space-y-5 my-auto py-6">
          <div className="w-24 h-24 rounded-full bg-white/15 border-2 border-white/40 flex items-center justify-center shadow-lg">
            <CheckCircle2 className="w-14 h-14 text-white" strokeWidth={2.4} />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Entrega concluída com sucesso!
            </h2>
            <p className="text-sm sm:text-base text-emerald-50 font-medium">
              Código confirmado com {successSummary.clienteNome}.
            </p>
          </div>

          <div className="w-full rounded-2xl bg-emerald-700/60 border border-white/20 px-5 py-4 space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-100">
              Valor adicionado ao seu saldo
            </p>
            <p className="text-3xl font-black font-mono-num text-white">
              + {formatBRL(successSummary.totalRecebido)}
            </p>
            {Number(successSummary.taxaEsperaLoja ?? 0) > 0 && (
              <p className="text-xs text-emerald-100 font-medium">
                Entrega {formatBRL(successSummary.valorEntregador)} + espera{' '}
                {formatBRL(successSummary.taxaEsperaLoja ?? '0.00')}
              </p>
            )}
          </div>

          <p className="text-xs sm:text-sm text-emerald-50/95 max-w-xs leading-relaxed font-medium">
            {successSummary.offlinePending
              ? 'Sem sinal no momento: a conclusão foi salva com segurança no celular e será enviada automaticamente assim que a internet voltar.'
              : successSummary.remainingStopsCount > 0
              ? `Você ainda tem ${successSummary.remainingStopsCount} ${
                  successSummary.remainingStopsCount === 1
                    ? 'entrega restante'
                    : 'entregas restantes'
                } nesta rota.`
              : 'Entrega registrada no sistema. Você já está liberado para o próximo pedido.'}
          </p>
        </div>

        <div className="max-w-md mx-auto w-full">
          <button
            type="button"
            onClick={onClose}
            className="w-full h-14 rounded-2xl bg-white hover:bg-emerald-50 active:scale-[0.99] text-emerald-800 text-base font-black shadow-lg transition-all cursor-pointer"
          >
            {successSummary.remainingStopsCount > 0
              ? 'Ir para próxima entrega'
              : 'Continuar'}
          </button>
        </div>
      </div>
    );
  }

  if (!pedido) return null;

  const isCashPayment = pedido.formaPagamento === 'DINHEIRO';
  const canConfirm = digits.length === 4 && !submitting && !busy;

  return (
    <div
      className="fixed inset-0 z-[90] bg-[#FFF8F3] flex flex-col justify-between overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Código de entrega do cliente"
    >
      {/* Topo compacto: faixa vermelha se sem internet + cabeçalho laranja BTM Food */}
      <div className="shrink-0">
        {!isOnline && (
          <div className="bg-red-600 text-white px-4 py-2 flex items-center justify-center gap-2 text-xs font-bold leading-snug">
            <WifiOff className="w-3.5 h-3.5 shrink-0" />
            <span>
              Você está sem internet. Conclua a entrega e volte para área com
              cobertura.
            </span>
          </div>
        )}

        <div className="bg-gradient-to-br from-[#FF7D1F] via-[#FF6A00] to-[#D94D00] text-white px-4 pt-4 pb-5 shadow-md">
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <ShieldCheck className="w-5 h-5 text-white shrink-0" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-white/95 truncate">
                  Código de Entrega · Pedido #{pedido.id}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                aria-label="Voltar para entrega"
                className="w-11 h-11 -mr-2 rounded-full hover:bg-white/15 active:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="mt-2 space-y-1">
              <h2 className="text-xl font-black leading-tight truncate">
                {pedido.clienteNome || 'Cliente'}
              </h2>
              <p className="text-xs text-white/90 font-medium flex items-start gap-1.5 leading-snug">
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span className="line-clamp-2">{pedido.enderecoEntrega}</span>
              </p>
              {isCashPayment && Number(pedido.valorTotal) > 0 && (
                <p className="text-xs font-black text-amber-100 pt-1">
                  Cobrar em dinheiro: {formatBRL(pedido.valorTotal)}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Centro: 4 quadrados de código + feedback instantâneo */}
      <div className="flex-1 flex flex-col justify-center px-5 py-4 max-w-md mx-auto w-full">
        <div className="text-center space-y-1.5 mb-5">
          <p className="text-base sm:text-lg font-black text-neutral-900">
            Peça o código de 4 números ao cliente
          </p>
          <p className="text-xs font-medium text-neutral-600 flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
            <span>O código fica visível apenas na tela do cliente</span>
          </p>
        </div>

        <div
          key={shakeTick}
          className="grid grid-cols-4 gap-3 max-w-[280px] mx-auto w-full"
          aria-live="polite"
        >
          {[0, 1, 2, 3].map((slot) => {
            const char = digits[slot] ?? '';
            const isActive = slot === digits.length && !errorMsg;
            return (
              <div
                key={slot}
                className={`h-16 rounded-2xl border-2 flex items-center justify-center font-mono-num text-3xl font-black transition-all select-none ${
                  errorMsg
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : char
                    ? 'border-[#FF6A00] bg-white text-neutral-950 shadow-sm'
                    : isActive
                    ? 'border-[#FF6A00] bg-white ring-4 ring-[#FF6A00]/15 text-neutral-400'
                    : 'border-[#FFD6BA] bg-white/80 text-neutral-300'
                }`}
              >
                {char || '•'}
              </div>
            );
          })}
        </div>

        <div className="min-h-[32px] mt-3 flex items-center justify-center text-center">
          {errorMsg ? (
            <p
              role="alert"
              className="text-sm font-extrabold text-red-600 px-3 py-1"
            >
              {errorMsg}
            </p>
          ) : (
            <p className="text-xs font-semibold text-neutral-500">
              {digits.length === 4
                ? 'Toque em Confirmar Entrega abaixo'
                : `Digite os 4 números (${digits.length}/4)`}
            </p>
          )}
        </div>
      </div>

      {/* Zona inferior para uma mão só: teclado numérico grande + botão laranja BTM Food */}
      <div className="shrink-0 bg-white border-t border-[#FFE2CC] px-4 pt-3 pb-6 shadow-[0_-8px_24px_rgba(255,106,0,0.06)]">
        <div className="max-w-md mx-auto space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
              <button
                key={num}
                type="button"
                disabled={submitting || busy}
                onClick={() => handleDigitPress(num)}
                className="h-14 rounded-2xl bg-[#FFF6EF] hover:bg-[#FFEBDD] active:bg-[#FFD9BD] active:scale-[0.97] text-neutral-950 font-mono-num text-2xl font-black transition-all cursor-pointer select-none disabled:opacity-50"
              >
                {num}
              </button>
            ))}

            <button
              type="button"
              disabled={submitting || busy || digits.length === 0}
              onClick={handleClear}
              className="h-14 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-[0.97] text-neutral-700 text-xs font-extrabold uppercase tracking-wide transition-all cursor-pointer select-none disabled:opacity-40"
            >
              Limpar
            </button>

            <button
              type="button"
              disabled={submitting || busy}
              onClick={() => handleDigitPress('0')}
              className="h-14 rounded-2xl bg-[#FFF6EF] hover:bg-[#FFEBDD] active:bg-[#FFD9BD] active:scale-[0.97] text-neutral-950 font-mono-num text-2xl font-black transition-all cursor-pointer select-none disabled:opacity-50"
            >
              0
            </button>

            <button
              type="button"
              disabled={submitting || busy || digits.length === 0}
              onClick={handleBackspace}
              aria-label="Apagar último número"
              className="h-14 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-[0.97] text-neutral-800 flex items-center justify-center transition-all cursor-pointer select-none disabled:opacity-40"
            >
              <Delete className="w-6 h-6" />
            </button>
          </div>

          <button
            type="button"
            disabled={!canConfirm}
            onClick={() => void handleSubmitPin(digits)}
            className="w-full h-14 rounded-2xl bg-[#FF6A00] hover:bg-[#E65F00] active:scale-[0.99] text-white text-base font-black shadow-md shadow-[#FF6A00]/25 transition-all disabled:opacity-45 disabled:shadow-none cursor-pointer flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            {submitting || busy ? 'Validando...' : 'Confirmar Entrega'}
          </button>
        </div>
      </div>
    </div>
  );
};
