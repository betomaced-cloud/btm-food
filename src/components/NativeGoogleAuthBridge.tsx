import React, { useEffect, useState } from 'react';
import { BTMFOOD_LOGO_URL } from '../types/btm.ts';
import {
  buildNativeGoogleCallbackUrl,
  processCustomTabGoogleRedirectResult,
  startCustomTabGoogleRedirect,
} from '../lib/native-google-custom-tab.ts';

export const NativeGoogleAuthBridge: React.FC = () => {
  const [statusText, setStatusText] = useState(
    'Conectando sua conta Google com o BTMFood...'
  );
  const [errorText, setErrorText] = useState<string | null>(null);
  const [showManualButton, setShowManualButton] = useState(false);
  const [pendingCallbackUrl, setPendingCallbackUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let fallbackTimer: number | null = null;

    void (async () => {
      const res = await processCustomTabGoogleRedirectResult();
      if (!active) return;

      if (res.callbackUrl && res.status === 'redirected_to_app') {
        setStatusText('Conta Google confirmada! Voltando para o BTMFood...');
        fallbackTimer = window.setTimeout(() => {
          if (active) {
            setPendingCallbackUrl(res.callbackUrl ?? null);
          }
        }, 700);
        return;
      }

      if (res.status === 'needs_login') {
        setStatusText('Toque no botão abaixo para continuar com sua conta Google.');
        setShowManualButton(true);
      } else if (res.status === 'error') {
        setErrorText(
          res.message || 'Não foi possível concluir o login com Google.'
        );
        setShowManualButton(true);
      }
    })();

    return () => {
      active = false;
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
      }
    };
  }, []);

  const handleRetryGoogle = async () => {
    setErrorText(null);
    setPendingCallbackUrl(null);
    setStatusText('Abrindo seleção de conta Google...');
    try {
      await startCustomTabGoogleRedirect();
    } catch {
      setErrorText('Não foi possível abrir o login com Google. Tente novamente.');
      setShowManualButton(true);
    }
  };

  const handleCancel = () => {
    window.location.replace(
      buildNativeGoogleCallbackUrl({ cancelled: true })
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#FF6A00] text-white flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="w-full max-w-xs flex flex-col items-center space-y-5">
        <div className="w-36 h-36 flex items-center justify-center btm-splash-logo">
          <img
            src={BTMFOOD_LOGO_URL}
            alt="BTMFood"
            className="w-full h-full object-contain"
          />
        </div>

        <p className="text-sm font-extrabold text-white/95 leading-relaxed">
          {statusText}
        </p>

        {errorText && (
          <div className="w-full rounded-2xl bg-white/15 border border-white/30 px-4 py-3 text-xs font-bold text-white">
            {errorText}
          </div>
        )}

        {pendingCallbackUrl && (
          <div className="w-full space-y-2.5 pt-1">
            <a
              href={pendingCallbackUrl}
              className="w-full h-12 rounded-full bg-white text-[#FF6A00] text-sm font-black shadow-md active:scale-[0.98] transition-all inline-flex items-center justify-center"
            >
              Voltar para o BTMFood
            </a>
          </div>
        )}

        {showManualButton && !pendingCallbackUrl && (
          <div className="w-full space-y-2.5 pt-1">
            <button
              type="button"
              onClick={() => void handleRetryGoogle()}
              className="w-full h-12 rounded-full bg-white text-[#FF6A00] text-sm font-black shadow-md active:scale-[0.98] transition-all cursor-pointer"
            >
              Continuar com Google
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="w-full h-11 rounded-full bg-white/15 border border-white/30 text-white text-xs font-extrabold cursor-pointer"
            >
              Voltar para o BTMFood
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
