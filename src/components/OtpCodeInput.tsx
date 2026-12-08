import React, { useRef } from 'react';

interface OtpCodeInputProps {
  value: string;
  onChange: (nextValue: string) => void;
  disabled?: boolean;
  hasError?: boolean;
  autoFocus?: boolean;
  onComplete?: (fullCode: string) => void;
}

export const OtpCodeInput: React.FC<OtpCodeInputProps> = ({
  value,
  onChange,
  disabled = false,
  hasError = false,
  autoFocus = false,
  onComplete,
}) => {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = value.replace(/\D/g, '').slice(0, 6);

  const setDigitAt = (index: number, raw: string) => {
    const onlyDigits = raw.replace(/\D/g, '');
    if (!onlyDigits) {
      const nextArr = Array.from({ length: 6 }, (_, i) => digits[i] ?? '');
      nextArr[index] = '';
      onChange(nextArr.join(''));
      return;
    }

    if (onlyDigits.length > 1) {
      const pasted = onlyDigits.slice(0, 6);
      onChange(pasted);
      const focusIdx = Math.min(pasted.length, 5);
      inputRefs.current[focusIdx]?.focus();
      if (pasted.length === 6) {
        onComplete?.(pasted);
      }
      return;
    }

    const nextArr = Array.from({ length: 6 }, (_, i) => digits[i] ?? '');
    nextArr[index] = onlyDigits[0];
    const nextValue = nextArr.join('');
    onChange(nextValue);

    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    if (nextValue.length === 6 && !nextArr.includes('')) {
      onComplete?.(nextValue);
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        const nextArr = Array.from({ length: 6 }, (_, i) => digits[i] ?? '');
        nextArr[index] = '';
        onChange(nextArr.join(''));
      } else if (index > 0) {
        const nextArr = Array.from({ length: 6 }, (_, i) => digits[i] ?? '');
        nextArr[index - 1] = '';
        onChange(nextArr.join(''));
        inputRefs.current[index - 1]?.focus();
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
      e.preventDefault();
    } else if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
      e.preventDefault();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    onChange(pasted);
    const focusIdx = Math.min(pasted.length, 5);
    inputRefs.current[focusIdx]?.focus();
    if (pasted.length === 6) {
      onComplete?.(pasted);
    }
  };

  return (
    <div
      className="grid grid-cols-6 gap-2 sm:gap-2.5"
      role="group"
      aria-label="Código de verificação de 6 números"
    >
      {Array.from({ length: 6 }).map((_, idx) => {
        const char = digits[idx] ?? '';
        return (
          <input
            key={idx}
            ref={(el) => {
              inputRefs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            autoFocus={autoFocus && idx === 0}
            autoComplete={idx === 0 ? 'one-time-code' : 'off'}
            disabled={disabled}
            value={char}
            aria-label={`Dígito ${idx + 1} do código`}
            onChange={(e) => setDigitAt(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onPaste={handlePaste}
            onFocus={(e) => e.currentTarget.select()}
            className={`w-full h-12 sm:h-14 text-center text-lg sm:text-xl font-extrabold font-mono-num rounded-xl border-2 transition-all focus:outline-none disabled:opacity-50 disabled:bg-neutral-100 ${
              hasError
                ? 'border-red-400 bg-red-50/40 text-red-700 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                : char
                ? 'border-[#FF6A00] bg-[#FFF8F3] text-neutral-900 focus:ring-2 focus:ring-[#FF6A00]/25'
                : 'border-[#FFD6BA] bg-white text-neutral-900 focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20'
            }`}
          />
        );
      })}
    </div>
  );
};
