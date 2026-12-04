import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Lock,
  LogOut,
  MapPinOff,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import type { DeviceBlockIssue } from '../lib/device-security.ts';

interface FakeGpsModalProps {
  open: boolean;
  onAcknowledge: () => void;
}

export const FakeGpsModal: React.FC<FakeGpsModalProps> = ({
  open,
  onAcknowledge,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="max-w-md w-full bg-white border-2 border-red-500 rounded-3xl p-5 sm:p-7 space-y-5 shadow-2xl text-neutral-800 max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-red-100 border border-red-300 text-red-600 flex items-center justify-center shrink-0">
            <MapPinOff className="w-7 h-7" />
          </div>
          <div>
            <span className="inline-block text-[11px] font-extrabold text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-lg">
              SEGURANÇA GPS
            </span>
            <h2 className="text-lg font-extrabold text-neutral-900 mt-1 leading-tight">
              Localização Falsa Detectada
            </h2>
          </div>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 space-y-2 text-sm text-red-950 leading-relaxed">
          <p className="font-semibold">
            Detectamos que você está usando um app de GPS Fake, tipo Fake GPS ou GPS Joystick.
          </p>
          <p>
            Desligue o app de localização falsa e use só o GPS real do seu celular para continuar entregando.
          </p>
        </div>

        <button
          type="button"
          onClick={onAcknowledge}
          className="w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors shadow-md shadow-[#FF6A00]/20"
        >
          Entendi, vou desligar
        </button>
      </div>
    </div>
  );
};

interface DeviceSecurityBlockerProps {
  issue: DeviceBlockIssue;
  onRecheck: () => void;
  onSignOut?: () => Promise<void> | void;
  onBackHome?: () => void;
}

export const DeviceSecurityBlocker: React.FC<DeviceSecurityBlockerProps> = ({
  issue,
  onRecheck,
  onSignOut,
  onBackHome,
}) => {
  const [showInstructions, setShowInstructions] = useState(false);

  const isDevMode = issue.kind === 'DEVELOPER_MODE';

  return (
    <div className="min-h-screen bg-[#FF6A00] text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white text-neutral-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl border-2 border-red-400">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-red-100 border border-red-300 text-red-600 flex items-center justify-center shrink-0">
            {isDevMode ? (
              <Lock className="w-7 h-7" />
            ) : (
              <ShieldAlert className="w-7 h-7" />
            )}
          </div>
          <div>
            <span className="inline-block text-[11px] font-extrabold text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-lg">
              SEGURANÇA BTMFOOD
            </span>
            <h1 className="text-xl font-extrabold text-neutral-900 mt-1 leading-tight">
              {isDevMode ? 'Aparelho Bloqueado' : 'App Bloqueado'}
            </h1>
          </div>
        </div>

        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex items-start gap-3 text-sm text-red-950 leading-relaxed">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <p className="font-semibold">
            {isDevMode
              ? 'Seu celular está com Modo Desenvolvedor ligado. Desligue o Modo Desenvolvedor para usar o app BTMFood.'
              : 'Detectamos um app de burlar o sistema instalado no seu celular. Remova o app para continuar usando o BTMFood.'}
          </p>
        </div>

        {isDevMode && (
          <>
            <button
              type="button"
              onClick={() => setShowInstructions((v) => !v)}
              className="w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-md shadow-[#FF6A00]/20"
            >
              <HelpCircle className="w-4 h-4" />
              Como desligar
            </button>

            {showInstructions && (
              <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-4 space-y-2 text-xs text-neutral-800">
                <p className="font-extrabold text-[#FF6A00]">
                  Passo a passo para desligar o Modo Desenvolvedor:
                </p>
                <ol className="list-decimal pl-4 space-y-1.5 leading-relaxed">
                  <li>
                    Abra as <strong>Configurações</strong> do seu celular.
                  </li>
                  <li>
                    Toque em <strong>Sistema</strong> (ou role até o final em{' '}
                    <strong>Opções do desenvolvedor</strong>).
                  </li>
                  <li>
                    Entre em <strong>Opções do desenvolvedor</strong> e desative a chave no topo da tela.
                  </li>
                  <li>
                    Feche outros apps de localização/depuração e toque em{' '}
                    <strong>Verificar novamente</strong> abaixo.
                  </li>
                </ol>
              </div>
            )}
          </>
        )}

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={onRecheck}
            className="w-full h-11 rounded-2xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <CheckCircle2 className="w-4 h-4" />
            Verificar novamente
          </button>

          <div className="flex items-center justify-between gap-2 pt-1">
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="text-xs font-bold text-neutral-600 hover:text-[#FF6A00]"
              >
                Voltar ao início
              </button>
            )}
            {onSignOut && (
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:underline ml-auto"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sair da conta
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
