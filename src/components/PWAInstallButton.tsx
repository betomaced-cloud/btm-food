import React, { useState } from 'react';
import { Download, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          void install();
        }}
        className="h-9 px-3 rounded-xl bg-neutral-950 hover:bg-neutral-900 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm transition-colors shrink-0 cursor-pointer whitespace-nowrap"
        title="Instalar BTM Food em tela cheia"
      >
        <Download className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
        <span>Instalar App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="h-9 px-3 rounded-xl bg-neutral-950 hover:bg-neutral-900 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm transition-colors shrink-0 cursor-pointer whitespace-nowrap"
          title="Instalar BTM Food no iPhone"
        >
          <Download className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
          <span>Instalar App</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4">
            <div className="w-full max-w-sm rounded-3xl bg-neutral-950 text-white border border-[#FF6A00]/40 p-6 shadow-2xl">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-base font-extrabold text-[#FF6A00]">
                  Instalar BTM Food no iPhone
                </h3>
                <button
                  type="button"
                  aria-label="Fechar"
                  onClick={() => setShowIOSGuide(false)}
                  className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
              <p className="text-sm text-neutral-200 leading-relaxed">
                1. Toque no botão <strong>Compartilhar</strong> na barra inferior do Safari.
                <br />
                2. Role para baixo e toque em{' '}
                <strong>Adicionar à Tela de Início</strong> para abrir o BTM Food em tela cheia, sem barra do navegador.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-[#FF6A00] hover:bg-[#e86000] py-2.5 text-sm font-extrabold text-white transition-colors cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
