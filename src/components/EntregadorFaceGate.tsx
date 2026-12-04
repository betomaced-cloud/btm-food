import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  UserPlus,
} from 'lucide-react';
import {
  Entregador,
  isValidCpf,
  maskCpf,
  stripDocumentDigits,
} from '../types/btm.ts';
import {
  getCurrentGpsOptional,
  getDeviceId,
  getDeviceInfoLabel,
} from '../lib/device-security.ts';
import { FaceCameraCapture } from './FaceCameraCapture.tsx';

interface SecuritySessionStatus {
  locked: boolean;
  lockedUntil: string | null;
  remainingMinutes: number;
  tentativasFalhas: number;
  hasEntregador: boolean;
  entregadorId: number | null;
  entregadorNome: string | null;
  entregadorEmail: string;
  hasOfficialFace: boolean;
  isNewDevice: boolean;
  deviceAlreadyConfirmed: boolean;
}

interface EntregadorFaceGateProps {
  userEmail: string;
  entregadores: Entregador[];
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  onVerified: (entregadorId: number) => void;
  onBackHome?: () => void;
  onSignOut: () => Promise<void>;
}

export const EntregadorFaceGate: React.FC<EntregadorFaceGateProps> = ({
  userEmail,
  entregadores,
  apiFetch,
  onVerified,
  onBackHome,
  onSignOut,
}) => {
  const [deviceId] = useState(() => getDeviceId());
  const [deviceInfo] = useState(() => getDeviceInfoLabel());
  const [selectedEntregadorId, setSelectedEntregadorId] = useState<number | null>(
    null
  );
  const [status, setStatus] = useState<SecuritySessionStatus | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(true);

  const [gateTab, setGateTab] = useState<'cadastro' | 'entrar'>('cadastro');

  // Cadastro rápido do entregador (Nome, Telefone, CPF + Selfie)
  const [selfNome, setSelfNome] = useState('');
  const [selfTelefone, setSelfTelefone] = useState('');
  const [selfCpf, setSelfCpf] = useState('');
  const [selfFoto, setSelfFoto] = useState('');

  // Login com selfie para entregador já cadastrado
  const [deviceCodeSent, setDeviceCodeSent] = useState(false);
  const [deviceCodeInput, setDeviceCodeInput] = useState('');
  const [deviceCodeConfirmed, setDeviceCodeConfirmed] = useState(false);
  const [liveFoto, setLiveFoto] = useState('');

  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const fetchStatus = useCallback(
    async (overrideEntId?: number | null) => {
      setLoadingStatus(true);
      setErrorMsg(null);
      try {
        const params = new URLSearchParams({ deviceId });
        const targetId = overrideEntId ?? selectedEntregadorId;
        if (targetId) {
          params.set('entregadorId', String(targetId));
        }
        const res = await apiFetch<SecuritySessionStatus>(
          `/api/entregador/security/session-status?${params.toString()}`
        );
        setStatus(res);
        if (res.entregadorId && !selectedEntregadorId) {
          setSelectedEntregadorId(res.entregadorId);
        }
        if (res.hasEntregador && overrideEntId === undefined) {
          setGateTab('entrar');
        }
        if (res.deviceAlreadyConfirmed) {
          setDeviceCodeConfirmed(true);
        }
      } catch (err: unknown) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Erro ao carregar acesso do entregador.'
        );
      } finally {
        setLoadingStatus(false);
      }
    },
    [apiFetch, deviceId, selectedEntregadorId]
  );

  useEffect(() => {
    void fetchStatus();
  }, [fetchStatus]);

  const handleSelectFallbackDriver = (id: number) => {
    setSelectedEntregadorId(id);
    setDeviceCodeConfirmed(false);
    setDeviceCodeSent(false);
    setLiveFoto('');
    setErrorMsg(null);
    void fetchStatus(id);
  };

  const handleSelfRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    if (!selfNome.trim() || !selfTelefone.trim()) {
      setErrorMsg('Informe seu nome completo e telefone.');
      return;
    }

    const cpfDigits = stripDocumentDigits(selfCpf);
    if (!cpfDigits || !isValidCpf(cpfDigits)) {
      setErrorMsg('Informe um CPF válido (000.000.000-00).');
      return;
    }

    if (!selfFoto) {
      setErrorMsg(
        'Tire uma SELFIE pela câmera frontal para confirmar que é você mesmo.'
      );
      return;
    }

    setBusy(true);
    try {
      const res = await apiFetch<{ verified: boolean; entregador: Entregador }>(
        '/api/entregadores/self-register',
        {
          method: 'POST',
          body: JSON.stringify({
            nome: selfNome.trim(),
            telefone: selfTelefone.trim(),
            cpf: maskCpf(cpfDigits),
            fotoRosto: selfFoto,
            deviceId,
          }),
        }
      );
      if (res.entregador?.id) {
        onVerified(res.entregador.id);
      }
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Não foi possível concluir seu cadastro. Tente novamente.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleSendDeviceCode = async () => {
    setBusy(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      await apiFetch('/api/entregador/security/send-device-code', {
        method: 'POST',
        body: JSON.stringify({
          entregadorId: status?.entregadorId ?? selectedEntregadorId,
        }),
      });
      setDeviceCodeSent(true);
      setInfoMsg(
        `Código de 6 dígitos enviado para ${status?.entregadorEmail || userEmail}.`
      );
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Erro ao enviar código por e-mail.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyDeviceCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = deviceCodeInput.replace(/\D/g, '').slice(0, 6);
    if (clean.length !== 6) {
      setErrorMsg('Digite o código de 6 dígitos enviado para o seu e-mail.');
      return;
    }
    setBusy(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      await apiFetch('/api/entregador/security/verify-device-code', {
        method: 'POST',
        body: JSON.stringify({
          entregadorId: status?.entregadorId ?? selectedEntregadorId,
          deviceId,
          code: clean,
        }),
      });
      setDeviceCodeConfirmed(true);
      setDeviceCodeInput('');
      setInfoMsg('Celular confirmado! Agora tire uma selfie abaixo para entrar.');
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Código inválido ou expirado.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyFace = async () => {
    if (!liveFoto) {
      setErrorMsg('Tire uma SELFIE pela câmera frontal para entrar.');
      return;
    }
    setBusy(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      const coords = await getCurrentGpsOptional();
      const res = await apiFetch<{ verified: boolean; entregador: Entregador }>(
        '/api/entregador/security/verify-face',
        {
          method: 'POST',
          body: JSON.stringify({
            entregadorId: status?.entregadorId ?? selectedEntregadorId,
            deviceId,
            deviceInfo,
            lat: coords.lat,
            lng: coords.lng,
            liveFotoBase64: liveFoto,
          }),
        }
      );
      if (res.verified && res.entregador) {
        onVerified(res.entregador.id);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Rosto não reconhecido';
      setErrorMsg(msg);
      if (msg === 'Rosto não reconhecido') {
        setLiveFoto('');
      }
    } finally {
      setBusy(false);
    }
  };

  const needsNewDeviceOtp =
    Boolean(status?.isNewDevice) &&
    !deviceCodeConfirmed &&
    !status?.deviceAlreadyConfirmed;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF6A00] to-[#FF8533] text-white flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-white text-neutral-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl border border-[#FFF0E6]">
        <div className="flex items-center justify-between gap-2">
          {onBackHome ? (
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6A00] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar ao Início
            </button>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={() => void onSignOut()}
            className="inline-flex items-center gap-1 text-xs font-bold text-neutral-500 hover:text-red-600 ml-auto"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sair
          </button>
        </div>

        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <span className="inline-block text-[11px] font-extrabold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFD6BA] px-2.5 py-0.5 rounded-lg">
              BTMFOOD PARA ENTREGADOR
            </span>
            <h1 className="text-lg font-extrabold text-neutral-900 mt-1 leading-tight">
              Cadastro e Entrada com Selfie
            </h1>
            <p className="text-xs text-neutral-600 mt-0.5">
              Entre sozinho fazendo seu cadastro e tirando uma selfie. Não precisa de código nem de aprovação do ADM.
            </p>
          </div>
        </div>

        {loadingStatus && (
          <div className="py-8 text-center text-xs font-bold text-[#FF6A00] flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4 animate-spin" />
            Carregando acesso do entregador...
          </div>
        )}

        {!loadingStatus && status?.locked && (
          <div className="bg-red-50 border-2 border-red-400 rounded-2xl p-5 space-y-3 text-center">
            <Lock className="w-10 h-10 text-red-600 mx-auto" />
            <h2 className="text-base font-extrabold text-red-700">
              Conta bloqueada temporariamente (30 minutos)
            </h2>
            <p className="text-xs text-red-800 leading-relaxed">
              Detectamos 3 tentativas seguidas de senha incorreta. Aguarde{' '}
              <strong>{status.remainingMinutes} minuto(s)</strong> para tentar novamente.
            </p>
          </div>
        )}

        {!loadingStatus && !status?.locked && (
          <>
            <div className="grid grid-cols-2 gap-2 bg-[#FFF0E6] p-1 rounded-2xl border border-[#FFD6BA]">
              <button
                type="button"
                onClick={() => {
                  setGateTab('cadastro');
                  setErrorMsg(null);
                  setInfoMsg(null);
                }}
                className={`h-10 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors ${
                  gateTab === 'cadastro'
                    ? 'bg-[#FF6A00] text-white shadow-xs'
                    : 'text-[#FF6A00] hover:bg-white/60'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                Fazer Cadastro
              </button>
              <button
                type="button"
                onClick={() => {
                  setGateTab('entrar');
                  setErrorMsg(null);
                  setInfoMsg(null);
                }}
                className={`h-10 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors ${
                  gateTab === 'entrar'
                    ? 'bg-[#FF6A00] text-white shadow-xs'
                    : 'text-[#FF6A00] hover:bg-white/60'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                Já Tenho Cadastro
              </button>
            </div>

            {gateTab === 'cadastro' && (
              <form onSubmit={handleSelfRegister} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={selfNome}
                      onChange={(e) => {
                        setSelfNome(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder="Seu nome completo"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                      Telefone / WhatsApp *
                    </label>
                    <input
                      type="text"
                      required
                      value={selfTelefone}
                      onChange={(e) => {
                        setSelfTelefone(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder="(00) 99999-9999"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#FF6A00] mb-1">
                      CPF *
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={14}
                      required
                      value={selfCpf}
                      onChange={(e) => {
                        setSelfCpf(maskCpf(e.target.value));
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder="000.000.000-00"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm font-mono-num focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>
                </div>

                <FaceCameraCapture
                  value={selfFoto}
                  onChange={(img) => {
                    setSelfFoto(img);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  title="Tire uma SELFIE para confirmar que é você mesmo *"
                  subtitle="Depois da selfie, você já entra direto no app sem esperar o ADM liberar."
                  captureLabel="Tirar Selfie"
                  autoStart={false}
                  disabled={busy}
                />

                <button
                  type="submit"
                  disabled={busy || !selfFoto}
                  className="w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 disabled:opacity-45"
                >
                  {busy ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Validando selfie e liberando acesso...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Confirmar Selfie e Entrar
                    </>
                  )}
                </button>
              </form>
            )}

            {gateTab === 'entrar' && (
              <div className="space-y-4">
                {!status?.hasEntregador && entregadores.length > 0 && (
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-neutral-700">
                      Selecione seu cadastro *
                    </label>
                    <select
                      value={selectedEntregadorId ?? ''}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val > 0) handleSelectFallbackDriver(val);
                      }}
                      className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                    >
                      <option value="">Escolha seu nome...</option>
                      {entregadores.map((ent) => (
                        <option key={ent.id} value={ent.id}>
                          {ent.nome} ({ent.cpf})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {!status?.hasEntregador && entregadores.length === 0 && (
                  <div className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-4 text-xs text-neutral-700">
                    Nenhum entregador cadastrado ainda. Clique na aba{' '}
                    <strong className="text-[#FF6A00]">Fazer Cadastro</strong>{' '}
                    acima para preencher seu nome, telefone, CPF e tirar uma selfie.
                  </div>
                )}

                {status?.hasEntregador && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs bg-neutral-50 border border-neutral-200 rounded-xl px-3.5 py-2.5">
                      <span>
                        Entregador:{' '}
                        <strong className="text-neutral-900">
                          {status.entregadorNome}
                        </strong>
                      </span>
                      <span
                        className={`font-bold ${
                          status.hasOfficialFace
                            ? 'text-emerald-700'
                            : 'text-amber-700'
                        }`}
                      >
                        {status.hasOfficialFace
                          ? 'Selfie cadastrada'
                          : '1º acesso: tirar selfie'}
                      </span>
                    </div>

                    {needsNewDeviceOtp && (
                      <div className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-4 space-y-3">
                        <div className="flex items-start gap-2.5">
                          <Smartphone className="w-5 h-5 text-[#FF6A00] shrink-0 mt-0.5" />
                          <div className="text-xs text-amber-950 space-y-1">
                            <p className="font-extrabold text-[#FF6A00]">
                              Celular diferente detectado!
                            </p>
                            <p>
                              Confirme o código enviado para{' '}
                              <strong>{status.entregadorEmail}</strong> e depois
                              tire uma selfie.
                            </p>
                          </div>
                        </div>

                        {!deviceCodeSent ? (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => void handleSendDeviceCode()}
                            className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-50"
                          >
                            <Mail className="w-4 h-4" />
                            {busy
                              ? 'Enviando código...'
                              : 'Enviar Código para Meu E-mail'}
                          </button>
                        ) : (
                          <form
                            onSubmit={handleVerifyDeviceCode}
                            className="space-y-2.5"
                          >
                            <input
                              type="text"
                              inputMode="numeric"
                              maxLength={6}
                              required
                              placeholder="000000"
                              value={deviceCodeInput}
                              onChange={(e) => {
                                setDeviceCodeInput(
                                  e.target.value.replace(/\D/g, '').slice(0, 6)
                                );
                                if (errorMsg) setErrorMsg(null);
                              }}
                              className="w-full h-11 px-3 rounded-xl border-2 border-[#FFD6BA] bg-white text-center text-xl font-mono-num font-extrabold tracking-[0.35em] text-[#FF6A00] focus:outline-none focus:border-[#FF6A00]"
                            />
                            <div className="flex gap-2">
                              <button
                                type="submit"
                                disabled={busy || deviceCodeInput.length !== 6}
                                className="flex-1 h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-50"
                              >
                                Confirmar Código do E-mail
                              </button>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => void handleSendDeviceCode()}
                                className="h-10 px-3 rounded-xl bg-white border border-[#FFD6BA] text-[#FF6A00] text-xs font-bold"
                              >
                                Reenviar
                              </button>
                            </div>
                          </form>
                        )}
                      </div>
                    )}

                    {!needsNewDeviceOtp && (
                      <div className="space-y-3">
                        <FaceCameraCapture
                          value={liveFoto}
                          onChange={(img) => {
                            setLiveFoto(img);
                            if (errorMsg) setErrorMsg(null);
                          }}
                          title="Tire uma SELFIE para confirmar que é você mesmo"
                          subtitle="Depois da selfie, você já entra direto na tela de entregas."
                          captureLabel="Tirar Selfie"
                          autoStart={true}
                          disabled={busy}
                        />

                        <button
                          type="button"
                          disabled={busy || !liveFoto}
                          onClick={() => void handleVerifyFace()}
                          className="w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 disabled:opacity-45"
                        >
                          {busy ? (
                            <>
                              <RefreshCw className="w-4 h-4 animate-spin" />
                              Confirmando selfie...
                            </>
                          ) : (
                            <>
                              <Camera className="w-4 h-4" />
                              Confirmar Selfie e Entrar
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {errorMsg && (
          <div className="p-3.5 rounded-2xl bg-red-50 border-2 border-red-300 text-xs font-extrabold text-red-700 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {infoMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>{infoMsg}</span>
          </div>
        )}
      </div>
    </div>
  );
};
