import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  MessageCircle,
  Phone,
  RefreshCw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  BTM_WHATSAPP_OFFICIAL_DISPLAY,
  type WhatsappOtpPortal,
  type WhatsappOtpPurpose,
  formatBrazilianWhatsappFull,
  normalizeWhatsappDigitsKey,
  sendWhatsappOtpCode,
  verifyWhatsappOtpCode,
} from '../lib/whatsapp-otp-client';

interface WhatsappOtpBoxProps {
  phone: string;
  portal: WhatsappOtpPortal;
  purpose: WhatsappOtpPurpose;
  verifiedToken: string | null;
  verifiedPhoneKey: string | null;
  onVerified: (result: {
    verificationToken: string;
    phoneKey: string;
    phoneDisplay: string;
  }) => void;
  onResetVerification: () => void;
  disabled?: boolean;
  title?: string;
  subtitle?: string;
  confirmButtonLabel?: string;
  tone?: 'emerald' | 'orange';
  variant?: 'default' | 'driver-login';
}

export const WhatsappOtpBox: React.FC<WhatsappOtpBoxProps> = ({
  phone,
  portal,
  purpose,
  verifiedToken,
  verifiedPhoneKey,
  onVerified,
  onResetVerification,
  disabled = false,
  title = 'Confirmação por WhatsApp *',
  subtitle,
  confirmButtonLabel = 'Confirmar código',
  tone = 'emerald',
  variant = 'default',
}) => {
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [digitBoxes, setDigitBoxes] = useState<string[]>(['', '', '', '', '', '']);
  const [cooldown, setCooldown] = useState(0);
  const [sentPhoneDisplay, setSentPhoneDisplay] = useState('');
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isDriverLoginVariant = variant === 'driver-login';
  const boxRefs = useRef<Array<HTMLInputElement | null>>([]);
  const verifyingRef = useRef(false);

  const currentPhoneKey = normalizeWhatsappDigitsKey(phone);
  const fullFormattedPhone = formatBrazilianWhatsappFull(phone);
  const isVerifiedForCurrentPhone = Boolean(
    verifiedToken &&
      verifiedPhoneKey &&
      currentPhoneKey &&
      verifiedPhoneKey === currentPhoneKey
  );

  const prevPhoneKeyRef = useRef(currentPhoneKey);

  useEffect(() => {
    if (prevPhoneKeyRef.current !== currentPhoneKey) {
      prevPhoneKeyRef.current = currentPhoneKey;
      setCodeSent(false);
      setCodeInput('');
      setDigitBoxes(['', '', '', '', '', '']);
      setInfoMsg(null);
      setErrorMsg(null);
      setCooldown(0);
      if (verifiedToken || verifiedPhoneKey) {
        onResetVerification();
      }
    }
  }, [currentPhoneKey, verifiedToken, verifiedPhoneKey, onResetVerification]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown > 0]);

  const handleSendCode = async () => {
    if (disabled || sending || cooldown > 0) return;
    setErrorMsg(null);
    setInfoMsg(null);

    if (!currentPhoneKey || currentPhoneKey.length < 12) {
      if (!isDriverLoginVariant) {
        setErrorMsg(
          'Digite um número de WhatsApp válido com DDD antes de enviar o código (ex.: (28) 99999-9999).'
        );
      }
      return;
    }

    setSending(true);
    try {
      const res = await sendWhatsappOtpCode({
        phone,
        portal,
        purpose,
      });

      if (!res.ok) {
        if (!isDriverLoginVariant) {
          setErrorMsg(
            res.message || 'Não foi possível enviar o código no WhatsApp.'
          );
        }
        if (res.resendAfterSeconds && res.resendAfterSeconds > 0) {
          setCooldown(res.resendAfterSeconds);
        }
        return;
      }

      setCodeSent(true);
      setCodeInput('');
      setDigitBoxes(['', '', '', '', '', '']);
      setSentPhoneDisplay(res.phoneDisplay || fullFormattedPhone || phone);
      setCooldown(res.resendAfterSeconds ?? 60);
      if (!isDriverLoginVariant) {
        setInfoMsg(
          res.message ||
            `Código de 6 dígitos enviado pelo WhatsApp ${BTM_WHATSAPP_OFFICIAL_DISPLAY}.`
        );
      }
      if (isDriverLoginVariant) {
        window.setTimeout(() => {
          boxRefs.current[0]?.focus();
        }, 50);
      }
    } catch {
      if (!isDriverLoginVariant) {
        setErrorMsg(
          'Erro de conexão ao enviar o código no WhatsApp. Tente novamente.'
        );
      }
    } finally {
      setSending(false);
    }
  };

  const handleVerifyCode = async (overrideCode?: string) => {
    if (disabled || verifying || verifyingRef.current) return;
    setErrorMsg(null);

    const cleanCode = (overrideCode ?? codeInput).replace(/\D/g, '');
    if (cleanCode.length !== 6) {
      if (!isDriverLoginVariant) {
        setErrorMsg('Digite os 6 números recebidos no seu WhatsApp.');
      }
      return;
    }

    verifyingRef.current = true;
    setVerifying(true);
    try {
      const res = await verifyWhatsappOtpCode({
        phone,
        portal,
        purpose,
        code: cleanCode,
      });

      if (!res.ok || !res.verified || !res.verificationToken) {
        if (!isDriverLoginVariant) {
          setErrorMsg(
            res.message || 'Código incorreto ou expirado. Tente novamente.'
          );
        }
        return;
      }

      setErrorMsg(null);
      setInfoMsg(res.message || 'WhatsApp confirmado com sucesso!');
      onVerified({
        verificationToken: res.verificationToken,
        phoneKey: res.phoneCanonical || currentPhoneKey,
        phoneDisplay:
          res.phoneDisplay || sentPhoneDisplay || fullFormattedPhone || phone,
      });
    } catch {
      if (!isDriverLoginVariant) {
        setErrorMsg('Erro de conexão ao validar o código. Tente novamente.');
      }
    } finally {
      verifyingRef.current = false;
      setVerifying(false);
    }
  };

  const handleDigitBoxChange = (index: number, rawValue: string) => {
    const onlyDigits = rawValue.replace(/\D/g, '');
    const nextBoxes = [...digitBoxes];

    if (!onlyDigits) {
      nextBoxes[index] = '';
      setDigitBoxes(nextBoxes);
      setCodeInput(nextBoxes.join(''));
      return;
    }

    if (onlyDigits.length > 1) {
      const chars = onlyDigits.slice(0, 6 - index).split('');
      chars.forEach((ch, offset) => {
        nextBoxes[index + offset] = ch;
      });
      setDigitBoxes(nextBoxes);
      const joined = nextBoxes.join('');
      setCodeInput(joined);
      const nextFocusIndex = Math.min(index + chars.length, 5);
      boxRefs.current[nextFocusIndex]?.focus();
      if (nextBoxes.every((d) => d.length === 1)) {
        void handleVerifyCode(joined);
      }
      return;
    }

    nextBoxes[index] = onlyDigits;
    setDigitBoxes(nextBoxes);
    const joined = nextBoxes.join('');
    setCodeInput(joined);

    if (index < 5) {
      boxRefs.current[index + 1]?.focus();
    }
    if (nextBoxes.every((d) => d.length === 1)) {
      void handleVerifyCode(joined);
    }
  };

  const handleDigitBoxKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace') {
      if (digitBoxes[index]) {
        const nextBoxes = [...digitBoxes];
        nextBoxes[index] = '';
        setDigitBoxes(nextBoxes);
        setCodeInput(nextBoxes.join(''));
      } else if (index > 0) {
        e.preventDefault();
        const nextBoxes = [...digitBoxes];
        nextBoxes[index - 1] = '';
        setDigitBoxes(nextBoxes);
        setCodeInput(nextBoxes.join(''));
        boxRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      boxRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      e.preventDefault();
      boxRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitBoxPaste = (
    index: number,
    e: React.ClipboardEvent<HTMLInputElement>
  ) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '');
    if (!pasted) return;
    e.preventDefault();
    const nextBoxes = [...digitBoxes];
    const startIdx = pasted.length >= 6 ? 0 : index;
    const chars = pasted.slice(0, 6 - startIdx).split('');
    chars.forEach((ch, offset) => {
      nextBoxes[startIdx + offset] = ch;
    });
    setDigitBoxes(nextBoxes);
    const joined = nextBoxes.join('');
    setCodeInput(joined);
    const focusIdx = Math.min(startIdx + chars.length, 5);
    boxRefs.current[focusIdx]?.focus();
    if (nextBoxes.every((d) => d.length === 1)) {
      void handleVerifyCode(joined);
    }
  };

  const isOrangeTone = tone === 'orange';

  return (
    <div
      className={`rounded-2xl border p-4 space-y-3 transition-colors ${
        isVerifiedForCurrentPhone
          ? 'border-emerald-300 bg-emerald-50/80'
          : isOrangeTone
          ? 'border-[#FFD6BA] bg-[#FFF8F3]'
          : 'border-emerald-200 bg-[#F4FBF6]'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p
            className={`text-xs font-extrabold flex items-center gap-1.5 ${
              isVerifiedForCurrentPhone
                ? 'text-emerald-900'
                : isOrangeTone
                ? 'text-[#C2410C]'
                : 'text-emerald-900'
            }`}
          >
            <MessageCircle
              className={`w-4 h-4 shrink-0 ${
                isVerifiedForCurrentPhone
                  ? 'text-emerald-600'
                  : isOrangeTone
                  ? 'text-[#FF6A00]'
                  : 'text-emerald-600'
              }`}
            />
            <span>{title}</span>
          </p>
          <p className="text-[11px] text-neutral-600 mt-0.5 leading-relaxed">
            {subtitle ||
              `Enviaremos um código de 6 dígitos pelo WhatsApp oficial da BTM Food (${BTM_WHATSAPP_OFFICIAL_DISPLAY}) para confirmar seu número.`}
          </p>
        </div>
        {isVerifiedForCurrentPhone && (
          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 shrink-0">
            <CheckCircle2 className="w-4 h-4" />
            Confirmado
          </span>
        )}
      </div>

      {isVerifiedForCurrentPhone ? (
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white border border-emerald-200 px-3.5 py-2.5">
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-emerald-800">
              Código do WhatsApp confirmado!
            </p>
            <p className="text-[11px] text-neutral-600">
              Número validado: {fullFormattedPhone || sentPhoneDisplay || phone}
            </p>
          </div>
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
        </div>
      ) : (
        <>
          {isDriverLoginVariant && fullFormattedPhone && (
            <div className="rounded-xl bg-[#FFF0E5] border border-[#FFB88A] px-3.5 py-2.5 flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#FF6B00] shrink-0" />
              <p className="text-xs font-bold text-[#9A3412] leading-snug break-words">
                Enviar para WhatsApp:{' '}
                <span className="font-black text-neutral-900 tabular-nums">
                  {fullFormattedPhone}
                </span>
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              onClick={() => void handleSendCode()}
              disabled={disabled || sending || cooldown > 0}
              className={`flex-1 h-11 px-4 rounded-xl text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition-colors disabled:opacity-50 cursor-pointer ${
                isOrangeTone
                  ? 'bg-[#FF6A00] hover:bg-[#E55F00]'
                  : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              {sending ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Enviando código...
                </>
              ) : cooldown > 0 ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reenviar código em {cooldown}s
                </>
              ) : codeSent ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reenviar código no WhatsApp
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  Enviar código no WhatsApp
                </>
              )}
            </button>
          </div>

          {isDriverLoginVariant ? (
            <div className="space-y-2 pt-1">
              <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
                {digitBoxes.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      boxRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete={index === 0 ? 'one-time-code' : 'off'}
                    maxLength={1}
                    aria-label={`Dígito ${index + 1} do código`}
                    value={digit}
                    onChange={(e) => handleDigitBoxChange(index, e.target.value)}
                    onKeyDown={(e) => handleDigitBoxKeyDown(index, e)}
                    onPaste={(e) => handleDigitBoxPaste(index, e)}
                    onFocus={(e) => e.currentTarget.select()}
                    disabled={disabled || verifying}
                    className="w-full h-12 sm:h-13 rounded-xl border-2 border-[#FF6B00] bg-white text-center text-xl sm:text-2xl font-black text-black tabular-nums transition-all focus:outline-none focus:border-[#D94E00] focus:ring-2 focus:ring-[#FF6B00]/25 focus:shadow-[0_0_12px_rgba(255,107,0,0.3)] disabled:opacity-60"
                  />
                ))}
              </div>
              <p className="text-[11px] font-medium text-neutral-500 text-center">
                Digite o código de 6 dígitos enviado para o seu WhatsApp
              </p>
            </div>
          ) : (
            <>
              {codeSent && (
                <div className="space-y-2 pt-1">
                  <label
                    className={`block text-[11px] font-bold ${
                      isOrangeTone ? 'text-neutral-800' : 'text-emerald-900'
                    }`}
                  >
                    Digite o código de 6 dígitos recebido no WhatsApp:
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      value={codeInput}
                      onChange={(e) => {
                        const onlyDigits = e.target.value
                          .replace(/\D/g, '')
                          .slice(0, 6);
                        setCodeInput(onlyDigits);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder="000000"
                      disabled={disabled || verifying}
                      className={`flex-1 h-11 px-4 rounded-xl border bg-white text-center text-lg font-mono tabular-nums font-black tracking-[0.35em] text-neutral-900 focus:outline-none ${
                        isOrangeTone
                          ? 'border-[#FFB88A] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20'
                          : 'border-emerald-300 focus:border-emerald-600'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => void handleVerifyCode()}
                      disabled={
                        disabled ||
                        verifying ||
                        codeInput.replace(/\D/g, '').length !== 6
                      }
                      className="h-11 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors disabled:opacity-50 cursor-pointer shrink-0"
                    >
                      {verifying ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          Validando...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          {confirmButtonLabel}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {infoMsg && !errorMsg && (
                <div className="rounded-xl bg-white border border-emerald-200 px-3 py-2 text-[11px] font-semibold text-emerald-800">
                  {infoMsg}
                </div>
              )}

              {errorMsg && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2.5 text-[11px] font-semibold text-red-700 flex items-start gap-2 leading-relaxed">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};

