import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  CheckCircle2,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import {
  type DriverVehicleType,
  type Entregador,
  getDriverVehicleDisplayLabel,
} from '../types/btm';
import {
  compareDriverSelfiesBrowser,
  compressSelfieDataUrl,
  FACE_MISMATCH_MESSAGE,
  preloadFaceModels,
  validateDriverSelfieBrowser,
} from '../lib/browser-face-match';
import {
  BTM_WHATSAPP_OFFICIAL_DISPLAY,
  consumeWhatsappOtpToken,
  normalizeWhatsappDigitsKey,
} from '../lib/whatsapp-otp-client';
import { FaceCameraCapture } from './FaceCameraCapture';
import { WhatsappOtpBox } from './WhatsappOtpBox';

const VEHICLE_OPTIONS: Array<{ id: DriverVehicleType; label: string }> = [
  { id: 'MOTO', label: 'Moto' },
  { id: 'CARRO', label: 'Carro' },
  { id: 'BIKE_ELETRICA', label: 'Bike elétrica' },
  { id: 'BICICLETA', label: 'Bicicleta' },
];

interface EntregadorFaceGateProps {
  userEmail: string;
  entregadores: Entregador[];
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  onVerified: (entregadorId: number) => void;
  onBackHome?: () => void;
  onSignOut: () => void;
}

interface SecuritySessionStatus {
  hasEntregador: boolean;
  entregadorId: number | null;
  entregadorNome?: string;
  entregadorEmail?: string;
  entregadorTelefone?: string;
  hasOfficialFace?: boolean;
  hasFotoRosto?: boolean;
  fotoRosto?: string;
  entregadoresDisponiveis?: Array<{ id: number; nome: string }>;
}

const DEVICE_STORAGE_KEY = 'btm_entregador_device_id';
const STATUS_LOAD_TIMEOUT_MS = 10000;
const VERIFY_TOTAL_TIMEOUT_MS = 28000;

function getOrCreateDeviceId(): string {
  try {
    const existing = localStorage.getItem(DEVICE_STORAGE_KEY);
    if (existing && existing.length >= 8) return existing;
    const generated = `dev_${Date.now().toString(36)}_${Math.random()
      .toString(36)
      .slice(2, 10)}`;
    localStorage.setItem(DEVICE_STORAGE_KEY, generated);
    return generated;
  } catch {
    return `dev_session_${Date.now().toString(36)}`;
  }
}

function getDeviceInfoLabel(): string {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : 'Desconhecido';
  const platform =
    typeof navigator !== 'undefined'
      ? (navigator as Navigator & { userAgentData?: { platform?: string } })
          .userAgentData?.platform ||
        navigator.platform ||
        'Web'
      : 'Web';
  return `${platform} | ${ua.slice(0, 80)}`;
}

function formatFriendlyFaceError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err ?? '');
  const lower = raw.toLowerCase();
  if (
    lower.includes('missing or insufficient permissions') ||
    lower.includes('permission-denied')
  ) {
    return 'Não foi possível salvar a verificação da sua conta agora. Toque em "Confirmar e Entrar" ou saia e entre novamente.';
  }
  if (lower.includes('network') || lower.includes('failed to fetch') || lower.includes('offline')) {
    return 'Sem conexão com a internet no momento. Verifique seu sinal e toque em "Confirmar e Entrar" novamente.';
  }
  if (raw.trim().startsWith('{') && raw.trim().endsWith('}')) {
    try {
      const parsed = JSON.parse(raw) as { error?: string; message?: string };
      if (parsed.message) return parsed.message;
      if (parsed.error && !parsed.error.toLowerCase().includes('missing or insufficient')) {
        return parsed.error;
      }
      return 'Não foi possível concluir a verificação facial agora. Tente de novo.';
    } catch {
      return 'Não foi possível concluir a verificação facial agora. Tente de novo.';
    }
  }
  return raw || 'Não foi possível concluir a comparação facial. Tente de novo.';
}

function runWithTimeout<T>(promise: Promise<T>, ms: number, timeoutMessage: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      reject(new Error(timeoutMessage));
    }, ms);
    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        window.clearTimeout(timer);
        reject(error);
      }
    );
  });
}

async function getCurrentCoords(): Promise<{ lat: number | null; lng: number | null }> {
  if (typeof navigator === 'undefined' || !navigator.geolocation) {
    return { lat: null, lng: null };
  }
  return new Promise((resolve) => {
    const timer = window.setTimeout(() => resolve({ lat: null, lng: null }), 2000);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        window.clearTimeout(timer);
        resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => {
        window.clearTimeout(timer);
        resolve({ lat: null, lng: null });
      },
      { enableHighAccuracy: false, timeout: 1800, maximumAge: 60000 }
    );
  });
}

export const EntregadorFaceGate: React.FC<EntregadorFaceGateProps> = ({
  userEmail,
  entregadores,
  apiFetch,
  onVerified,
  onBackHome,
  onSignOut,
}) => {
  const deviceId = useMemo(() => getOrCreateDeviceId(), []);
  const [statusLoading, setStatusLoading] = useState(true);
  const [status, setStatus] = useState<SecuritySessionStatus | null>(null);
  const [selectedEntregadorId, setSelectedEntregadorId] = useState<number | null>(null);

  // Etapa 1 obrigatória em TODO login do entregador: código de 6 dígitos no WhatsApp
  const [fallbackWhatsappPhone, setFallbackWhatsappPhone] = useState('');
  const [whatsappLoginToken, setWhatsappLoginToken] = useState<string | null>(null);
  const [whatsappLoginPhoneKey, setWhatsappLoginPhoneKey] = useState<string | null>(null);

  // Etapa 2 obrigatória: reconhecimento facial
  const [liveFoto, setLiveFoto] = useState('');
  const [captureSessionKey, setCaptureSessionKey] = useState(0);
  const [verifying, setVerifying] = useState(false);
  const [mismatchError, setMismatchError] = useState<string | null>(null);
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Cadastro rápido caso o usuário autenticado ainda não tenha documento em `entregadores`
  const [regNome, setRegNome] = useState('');
  const [regTelefone, setRegTelefone] = useState('');
  const [regWhatsappToken, setRegWhatsappToken] = useState<string | null>(null);
  const [regWhatsappPhoneKey, setRegWhatsappPhoneKey] = useState<string | null>(null);
  const [regCpf, setRegCpf] = useState('');
  const [regCidade, setRegCidade] = useState('');
  const [regTipoVeiculo, setRegTipoVeiculo] = useState<DriverVehicleType>('MOTO');
  const [regPix, setRegPix] = useState('');
  const [regFoto, setRegFoto] = useState('');
  const [regSubmitting, setRegSubmitting] = useState(false);

  const mountedRef = useRef(true);
  const verifyingRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    void preloadFaceModels().catch(() => {});
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const matchedLocalEntregador = useMemo(() => {
    const emailNorm = userEmail.trim().toLowerCase();
    if (selectedEntregadorId) {
      const byId = entregadores.find((e) => e.id === selectedEntregadorId);
      if (byId) return byId;
    }
    return (
      entregadores.find((e) => e.email.trim().toLowerCase() === emailNorm) ?? null
    );
  }, [entregadores, selectedEntregadorId, userEmail]);

  const activeEntregadorId =
    selectedEntregadorId ?? status?.entregadorId ?? matchedLocalEntregador?.id ?? null;

  const registeredFoto = useMemo(() => {
    const fromStatus = String(status?.fotoRosto ?? '').trim();
    if (fromStatus) return fromStatus;
    return String(matchedLocalEntregador?.fotoRosto ?? '').trim();
  }, [status?.fotoRosto, matchedLocalEntregador?.fotoRosto]);

  const registeredTelefone = useMemo(() => {
    const fromStatus = String(status?.entregadorTelefone ?? '').trim();
    if (fromStatus) return fromStatus;
    return String(matchedLocalEntregador?.telefone ?? '').trim();
  }, [status?.entregadorTelefone, matchedLocalEntregador?.telefone]);

  const activeLoginWhatsapp = registeredTelefone || fallbackWhatsappPhone.trim();
  const activeLoginWhatsappKey = normalizeWhatsappDigitsKey(activeLoginWhatsapp);
  const isWhatsappStepDone = Boolean(
    whatsappLoginToken &&
      whatsappLoginPhoneKey &&
      activeLoginWhatsappKey &&
      whatsappLoginPhoneKey === activeLoginWhatsappKey
  );

  const activeEntregadorNome =
    status?.entregadorNome || matchedLocalEntregador?.nome || userEmail;

  const loadStatus = useCallback(
    async (explicitEntregadorId?: number | null) => {
      setStatusLoading(true);
      setGeneralError(null);
      try {
        const params = new URLSearchParams({ deviceId });
        if (explicitEntregadorId) {
          params.set('entregadorId', String(explicitEntregadorId));
        }
        const res = await runWithTimeout(
          apiFetch<SecuritySessionStatus>(
            `/api/entregador/security/session-status?${params.toString()}`
          ),
          STATUS_LOAD_TIMEOUT_MS,
          'Tempo esgotado ao carregar dados de segurança do entregador.'
        );
        if (!mountedRef.current) return;
        setStatus(res);
        if (res.entregadorId) {
          setSelectedEntregadorId(res.entregadorId);
        }
      } catch (err) {
        if (!mountedRef.current) return;
        if (!matchedLocalEntregador) {
          setGeneralError(formatFriendlyFaceError(err));
        }
      } finally {
        if (mountedRef.current) {
          setStatusLoading(false);
        }
      }
    },
    [apiFetch, deviceId, matchedLocalEntregador]
  );

  useEffect(() => {
    void loadStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deviceId]);

  const runFaceComparison = useCallback(
    async (capturedPhoto: string) => {
      if (!activeEntregadorId || !capturedPhoto || verifyingRef.current) return;

      // Bloqueio rígido: não permite concluir o login sem a Etapa 1 (WhatsApp) confirmada
      if (!isWhatsappStepDone || !whatsappLoginToken || !activeLoginWhatsapp) {
        setGeneralError(
          'Confirme primeiro o código de 6 dígitos enviado no seu WhatsApp para liberar o reconhecimento facial.'
        );
        return;
      }

      verifyingRef.current = true;
      setVerifying(true);
      setMismatchError(null);
      setGeneralError(null);
      setSuccessMsg(null);

      try {
        const compactPhoto = await compressSelfieDataUrl(capturedPhoto, 420, 0.78);
        if (!mountedRef.current) return;

        // Etapa 2A: Cadastro antigo sem foto oficial no Firebase — valida rosto, consome token WhatsApp e salva foto oficial
        if (!registeredFoto) {
          const faceCheck = await runWithTimeout(
            validateDriverSelfieBrowser(compactPhoto),
            VERIFY_TOTAL_TIMEOUT_MS,
            'A validação facial demorou demais. Tente de novo.'
          );
          if (!mountedRef.current) return;
          if (!faceCheck.faceDetected) {
            setMismatchError(FACE_MISMATCH_MESSAGE);
            return;
          }

          const whatsappConsume = await consumeWhatsappOtpToken({
            phone: activeLoginWhatsapp,
            portal: 'ENTREGADOR',
            purpose: 'ENTREGADOR_LOGIN',
            verificationToken: whatsappLoginToken,
          });
          if (!mountedRef.current) return;
          if (!whatsappConsume.ok) {
            setWhatsappLoginToken(null);
            setWhatsappLoginPhoneKey(null);
            setGeneralError(
              whatsappConsume.message ||
                'A confirmação do WhatsApp expirou. Peça e confirme um novo código.'
            );
            return;
          }

          await runWithTimeout(
            apiFetch<{ ok: boolean; entregador: Entregador }>(
              '/api/entregador/security/save-official-face',
              {
                method: 'POST',
                body: JSON.stringify({
                  entregadorId: activeEntregadorId,
                  fotoRosto: compactPhoto,
                  deviceId,
                  deviceInfo: getDeviceInfoLabel(),
                }),
              }
            ),
            15000,
            'Tempo esgotado ao salvar sua foto de verificação. Tente de novo.'
          );
          if (!mountedRef.current) return;
          setSuccessMsg('WhatsApp e reconhecimento facial confirmados! Entrando no app...');
          window.setTimeout(() => {
            if (mountedRef.current) onVerified(activeEntregadorId);
          }, 300);
          return;
        }

        // Etapa 2B: Comparação facial real no navegador entre a foto capturada agora e a foto salva no cadastro
        const comparison = await runWithTimeout(
          compareDriverSelfiesBrowser(registeredFoto, compactPhoto),
          VERIFY_TOTAL_TIMEOUT_MS,
          'A comparação facial demorou demais. Toque em "Confirmar e Entrar" ou tire outra foto.'
        );
        if (!mountedRef.current) return;

        const coords = await getCurrentCoords();
        if (!mountedRef.current) return;

        if (!comparison.matched) {
          void apiFetch('/api/entregador/security/verify-face', {
            method: 'POST',
            body: JSON.stringify({
              entregadorId: activeEntregadorId,
              matched: false,
              distance: comparison.distance,
              reason: FACE_MISMATCH_MESSAGE,
              deviceId,
              deviceInfo: getDeviceInfoLabel(),
              lat: coords.lat,
              lng: coords.lng,
            }),
          }).catch(() => {});

          setMismatchError(FACE_MISMATCH_MESSAGE);
          return;
        }

        // Somente após o rosto bater, consome o token de uso único da Etapa 1 (WhatsApp) no servidor
        const whatsappConsume = await consumeWhatsappOtpToken({
          phone: activeLoginWhatsapp,
          portal: 'ENTREGADOR',
          purpose: 'ENTREGADOR_LOGIN',
          verificationToken: whatsappLoginToken,
        });
        if (!mountedRef.current) return;
        if (!whatsappConsume.ok) {
          setWhatsappLoginToken(null);
          setWhatsappLoginPhoneKey(null);
          setGeneralError(
            whatsappConsume.message ||
              'A confirmação do WhatsApp expirou. Confirme um novo código de 6 dígitos para entrar.'
          );
          return;
        }

        const res = await runWithTimeout(
          apiFetch<{ verified: boolean; entregador?: Entregador }>(
            '/api/entregador/security/verify-face',
            {
              method: 'POST',
              body: JSON.stringify({
                entregadorId: activeEntregadorId,
                matched: true,
                distance: comparison.distance,
                fotoRosto: compactPhoto,
                deviceId,
                deviceInfo: getDeviceInfoLabel(),
                lat: coords.lat,
                lng: coords.lng,
              }),
            }
          ),
          15000,
          'Tempo esgotado ao registrar sua verificação. Toque em "Confirmar e Entrar" novamente.'
        );

        if (!mountedRef.current) return;
        if (res.verified) {
          setSuccessMsg('WhatsApp e reconhecimento facial confirmados! Entrando no app...');
          window.setTimeout(() => {
            if (mountedRef.current) {
              onVerified(res.entregador?.id ?? activeEntregadorId);
            }
          }, 300);
        } else {
          setMismatchError(FACE_MISMATCH_MESSAGE);
        }
      } catch (err) {
        if (!mountedRef.current) return;
        setGeneralError(formatFriendlyFaceError(err));
      } finally {
        verifyingRef.current = false;
        if (mountedRef.current) {
          setVerifying(false);
        }
      }
    },
    [
      activeEntregadorId,
      activeLoginWhatsapp,
      apiFetch,
      deviceId,
      isWhatsappStepDone,
      onVerified,
      registeredFoto,
      whatsappLoginToken,
    ]
  );

  const handlePhotoCaptured = (dataUrl: string) => {
    setLiveFoto(dataUrl);
    setMismatchError(null);
    setGeneralError(null);
    setSuccessMsg(null);
  };

  const handleRetry = () => {
    verifyingRef.current = false;
    setVerifying(false);
    setLiveFoto('');
    setMismatchError(null);
    setGeneralError(null);
    setSuccessMsg(null);
    setCaptureSessionKey((k) => k + 1);
  };

  const handleCompleteMissingProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError(null);
    setMismatchError(null);

    if (!regNome.trim() || !regTelefone.trim()) {
      setGeneralError('Preencha seu nome completo e WhatsApp.');
      return;
    }

    const regPhoneKey = normalizeWhatsappDigitsKey(regTelefone);
    if (
      !regWhatsappToken ||
      !regWhatsappPhoneKey ||
      !regPhoneKey ||
      regWhatsappPhoneKey !== regPhoneKey
    ) {
      setGeneralError(
        'Confirme primeiro o código de 6 dígitos enviado no seu WhatsApp para continuar.'
      );
      return;
    }

    if (!regFoto) {
      setGeneralError('Tire uma foto do rosto na hora com a câmera frontal para continuar.');
      return;
    }

    setRegSubmitting(true);
    try {
      const compactRegFoto = await compressSelfieDataUrl(regFoto, 420, 0.78);
      const faceCheck = await runWithTimeout(
        validateDriverSelfieBrowser(compactRegFoto),
        VERIFY_TOTAL_TIMEOUT_MS,
        'A análise facial demorou demais. Tire a foto de novo.'
      );
      if (!faceCheck.faceDetected) {
        setGeneralError(
          faceCheck.reason ||
            'Nenhum rosto foi detectado na foto. Centralize seu rosto e tente de novo.'
        );
        return;
      }

      const whatsappConsume = await consumeWhatsappOtpToken({
        phone: regTelefone.trim(),
        portal: 'ENTREGADOR',
        purpose: 'SIGNUP',
        verificationToken: regWhatsappToken,
      });
      if (!whatsappConsume.ok) {
        setRegWhatsappToken(null);
        setRegWhatsappPhoneKey(null);
        setGeneralError(
          whatsappConsume.message ||
            'Confirme novamente o código de 6 dígitos no seu WhatsApp.'
        );
        return;
      }

      const res = await runWithTimeout(
        apiFetch<{ verified: boolean; entregador: Entregador }>(
          '/api/entregadores/self-register',
          {
            method: 'POST',
            body: JSON.stringify({
              nome: regNome.trim(),
              telefone: regTelefone.trim(),
              cpf: regCpf.trim(),
              cidade: regCidade.trim(),
              tipoVeiculo: regTipoVeiculo,
              veiculo: getDriverVehicleDisplayLabel(regTipoVeiculo),
              pix: regPix.trim(),
              fotoRosto: compactRegFoto,
              deviceId,
              deviceInfo: getDeviceInfoLabel(),
            }),
          }
        ),
        15000,
        'Tempo esgotado ao salvar seu cadastro. Tente novamente.'
      );

      if (!mountedRef.current) return;
      if (res.verified && res.entregador?.id) {
        setSuccessMsg('WhatsApp, cadastro e foto confirmados! Entrando no app...');
        window.setTimeout(() => {
          if (mountedRef.current) onVerified(res.entregador.id);
        }, 300);
      }
    } catch (err) {
      if (!mountedRef.current) return;
      setGeneralError(formatFriendlyFaceError(err));
    } finally {
      if (mountedRef.current) {
        setRegSubmitting(false);
      }
    }
  };

  const hasDriverRecord = Boolean(activeEntregadorId);

  return (
    <div className="fixed inset-0 z-[95] min-h-[100dvh] w-full overflow-y-auto bg-white flex flex-col">
      {/* Cabeçalho em tela cheia */}
      <div className="w-full bg-gradient-to-br from-[#FF6A00] to-[#E55F00] text-white px-5 pt-6 pb-5 shadow-sm shrink-0">
        <div className="w-full max-w-lg mx-auto">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded-lg">
              <ShieldCheck className="w-3.5 h-3.5" />
              Dupla Verificação Obrigatória
            </span>
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="text-xs font-bold text-white/90 hover:text-white inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Voltar
              </button>
            )}
          </div>
          <h1 className="text-2xl font-black tracking-tight">
            Confirme seu acesso
          </h1>
          <p className="text-xs text-white/90 mt-1">
            {hasDriverRecord
              ? 'Em todo login de entregador, confirme primeiro o código no WhatsApp e depois faça o reconhecimento facial.'
              : 'Complete seus dados, confirme seu WhatsApp e tire sua foto oficial para acessar o App Entregador.'}
          </p>
        </div>
      </div>

      {/* Corpo em tela cheia */}
      <div className="flex-1 w-full flex flex-col">
        <div className="flex-1 w-full max-w-lg mx-auto px-5 py-5 flex flex-col gap-4">
          {statusLoading && !hasDriverRecord ? (
            <div className="py-12 text-center space-y-3">
              <RefreshCw className="w-8 h-8 text-[#FF6A00] animate-spin mx-auto" />
              <p className="text-sm font-extrabold text-neutral-800">
                Preparando verificação de segurança...
              </p>
            </div>
          ) : hasDriverRecord ? (
            <div className="space-y-4">
              {/* Identificação do entregador autenticado */}
              <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-neutral-50 border border-neutral-200">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-wide">
                    Entregador autenticado
                  </p>
                  <p className="text-sm font-extrabold text-neutral-900 truncate">
                    {activeEntregadorNome}
                  </p>
                  <p className="text-[11px] text-neutral-500 truncate">{userEmail}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFD6BA] px-2.5 py-1 rounded-lg shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  2 Etapas
                </span>
              </div>

              {/* Indicador das 2 verificações obrigatórias */}
              <div className="grid grid-cols-2 gap-2.5">
                <div
                  className={`rounded-xl border-2 px-3 py-2.5 flex items-center gap-2 ${
                    isWhatsappStepDone
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-[#FF6A00] bg-[#FFF4EC] text-neutral-900'
                  }`}
                >
                  {isWhatsappStepDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <MessageCircle className="w-4 h-4 text-[#FF6A00] shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide opacity-75">
                      1ª Etapa
                    </p>
                    <p className="text-xs font-black truncate">Código WhatsApp</p>
                  </div>
                </div>

                <div
                  className={`rounded-xl border-2 px-3 py-2.5 flex items-center gap-2 ${
                    isWhatsappStepDone
                      ? 'border-[#FF6A00] bg-[#FFF4EC] text-neutral-900'
                      : 'border-neutral-200 bg-neutral-50 text-neutral-400'
                  }`}
                >
                  {isWhatsappStepDone ? (
                    <Camera className="w-4 h-4 text-[#FF6A00] shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-neutral-400 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide opacity-75">
                      2ª Etapa
                    </p>
                    <p className="text-xs font-black truncate">Reconhecimento Facial</p>
                  </div>
                </div>
              </div>

              {/* ETAPA 1: Código no WhatsApp */}
              <div className="space-y-2.5">
                {registeredTelefone ? (
                  <div className="rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] font-extrabold uppercase tracking-wide text-emerald-700">
                        WhatsApp cadastrado
                      </p>
                      <p className="text-sm font-black text-neutral-900 truncate">
                        {registeredTelefone}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-neutral-500 shrink-0">
                      Envio por {BTM_WHATSAPP_OFFICIAL_DISPLAY}
                    </span>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-[#FF6A00]">
                      Informe seu WhatsApp com DDD para receber o código *
                    </label>
                    <input
                      type="tel"
                      value={fallbackWhatsappPhone}
                      onChange={(e) => setFallbackWhatsappPhone(e.target.value)}
                      placeholder="(28) 99999-9999"
                      disabled={isWhatsappStepDone || verifying}
                      className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>
                )}

                <WhatsappOtpBox
                  phone={activeLoginWhatsapp}
                  portal="ENTREGADOR"
                  purpose="ENTREGADOR_LOGIN"
                  verifiedToken={whatsappLoginToken}
                  verifiedPhoneKey={whatsappLoginPhoneKey}
                  onVerified={({ verificationToken, phoneKey }) => {
                    setWhatsappLoginToken(verificationToken);
                    setWhatsappLoginPhoneKey(phoneKey);
                    setGeneralError(null);
                  }}
                  onResetVerification={() => {
                    setWhatsappLoginToken(null);
                    setWhatsappLoginPhoneKey(null);
                  }}
                  disabled={verifying || Boolean(successMsg)}
                  title="1º Código no WhatsApp *"
                  subtitle={`Clique abaixo para receber o código de 6 dígitos pelo WhatsApp oficial BTM Food (${BTM_WHATSAPP_OFFICIAL_DISPLAY}).`}
                  confirmButtonLabel="Confirmar código"
                />
              </div>

              {/* ETAPA 2: Reconhecimento Facial (só libera após Etapa 1) */}
              {!isWhatsappStepDone ? (
                <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 flex items-start gap-3">
                  <Lock className="w-5 h-5 text-neutral-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-extrabold text-neutral-700">
                      2º Reconhecimento Facial bloqueado
                    </p>
                    <p className="text-[11px] text-neutral-500 mt-0.5 leading-relaxed">
                      Digite e confirme primeiro o código de 6 dígitos enviado no seu WhatsApp para liberar a câmera do reconhecimento facial.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {!registeredFoto && !statusLoading && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900">
                      Seu cadastro ainda não tinha uma foto salva. Tire uma foto nítida do seu rosto agora com a câmera frontal e toque em <strong>Confirmar e Entrar</strong>.
                    </div>
                  )}

                  <FaceCameraCapture
                    key={captureSessionKey}
                    value={liveFoto}
                    onChange={handlePhotoCaptured}
                    title={liveFoto ? '2º Foto capturada agora' : '2º Reconhecimento Facial'}
                    subtitle={
                      liveFoto
                        ? 'Confira sua foto abaixo e toque em "Confirmar e Entrar" ou em "Tirar de novo".'
                        : 'Centralize seu rosto em um local bem iluminado, sem óculos escuros ou boné.'
                    }
                    captureLabel="Tirar Foto"
                    autoStart={true}
                    disabled={verifying || Boolean(successMsg)}
                    hideRetakeButton={true}
                    allowGalleryFallback={false}
                  />

                  {verifying && (
                    <div className="p-4 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] flex items-center gap-3">
                      <RefreshCw className="w-5 h-5 text-[#FF6A00] animate-spin shrink-0" />
                      <div>
                        <p className="text-xs font-extrabold text-[#FF6A00]">
                          Validando código do WhatsApp e reconhecimento facial...
                        </p>
                        <p className="text-[11px] text-neutral-600">
                          Aguarde alguns segundos enquanto confirmamos sua identidade.
                        </p>
                      </div>
                    </div>
                  )}

                  {successMsg && (
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <p className="text-xs font-extrabold text-emerald-800">{successMsg}</p>
                    </div>
                  )}

                  {mismatchError && !verifying && (
                    <div className="p-4 rounded-2xl bg-red-50 border-2 border-red-300 space-y-3">
                      <div className="flex items-start gap-2.5">
                        <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-black text-red-700">
                            {mismatchError}
                          </p>
                          <p className="text-xs text-red-600 mt-0.5">
                            Tire uma nova foto em local bem iluminado olhando diretamente para a câmera.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleRetry}
                        className="w-full h-11 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Tirar de novo
                      </button>
                    </div>
                  )}

                  {generalError && !mismatchError && !verifying && (
                    <div className="p-4 rounded-2xl bg-red-50 border border-red-200 space-y-3">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <p className="text-xs font-bold text-red-700">{generalError}</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {liveFoto && (
                          <button
                            type="button"
                            onClick={() => void runFaceComparison(liveFoto)}
                            className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2"
                          >
                            <ShieldCheck className="w-4 h-4" />
                            Confirmar e Entrar
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={handleRetry}
                          className="w-full h-11 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2"
                        >
                          <RefreshCw className="w-4 h-4" />
                          Tirar de novo
                        </button>
                      </div>
                    </div>
                  )}

                  {liveFoto && !verifying && !mismatchError && !generalError && !successMsg && (
                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => void runFaceComparison(liveFoto)}
                        className="w-full h-12 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        Confirmar e Entrar
                      </button>
                      <button
                        type="button"
                        onClick={handleRetry}
                        className="w-full h-11 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Tirar de novo
                      </button>
                    </div>
                  )}
                </div>
              )}

              {generalError && !isWhatsappStepDone && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                  {generalError}
                </div>
              )}
            </div>
          ) : (
            /* Caso o usuário autenticado ainda não possua perfil na coleção entregadores */
            <form onSubmit={handleCompleteMissingProfile} className="space-y-3">
              <div className="p-3 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-xs font-semibold text-neutral-800 flex items-start gap-2">
                <UserPlus className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                <span>
                  Complete seu perfil de entregador para <strong>{userEmail}</strong>, confirme seu WhatsApp e tire sua foto oficial.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  required
                  value={regNome}
                  onChange={(e) => setRegNome(e.target.value)}
                  placeholder="Nome completo *"
                  className="h-10 px-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                />
                <input
                  type="tel"
                  required
                  value={regTelefone}
                  onChange={(e) => setRegTelefone(e.target.value)}
                  placeholder="WhatsApp com DDD *"
                  className="h-10 px-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                />
                <input
                  type="text"
                  value={regCpf}
                  onChange={(e) => setRegCpf(e.target.value)}
                  placeholder="CPF"
                  className="h-10 px-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                />
                <input
                  type="text"
                  value={regCidade}
                  onChange={(e) => setRegCidade(e.target.value)}
                  placeholder="Cidade"
                  className="h-10 px-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                />
                <select
                  value={regTipoVeiculo}
                  onChange={(e) =>
                    setRegTipoVeiculo(e.target.value as DriverVehicleType)
                  }
                  className="h-10 px-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 bg-white focus:outline-none focus:border-[#FF6A00]"
                >
                  {VEHICLE_OPTIONS.map((vt) => (
                    <option key={vt.id} value={vt.id}>
                      {vt.label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={regPix}
                  onChange={(e) => setRegPix(e.target.value)}
                  placeholder="Chave Pix"
                  className="h-10 px-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                />
              </div>

              <WhatsappOtpBox
                phone={regTelefone}
                portal="ENTREGADOR"
                purpose="SIGNUP"
                verifiedToken={regWhatsappToken}
                verifiedPhoneKey={regWhatsappPhoneKey}
                onVerified={({ verificationToken, phoneKey }) => {
                  setRegWhatsappToken(verificationToken);
                  setRegWhatsappPhoneKey(phoneKey);
                  setGeneralError(null);
                }}
                onResetVerification={() => {
                  setRegWhatsappToken(null);
                  setRegWhatsappPhoneKey(null);
                }}
                disabled={regSubmitting}
                title="1º Confirmação por WhatsApp *"
                subtitle={`Enviaremos um código de 6 dígitos pelo WhatsApp oficial BTM Food (${BTM_WHATSAPP_OFFICIAL_DISPLAY}).`}
              />

              <FaceCameraCapture
                value={regFoto}
                onChange={setRegFoto}
                title="2º Foto Oficial do Cadastro *"
                subtitle="Tire a foto na hora com a câmera frontal. Esta foto será salva para confirmar sua identidade nos próximos logins."
                captureLabel="Tirar Foto"
                retakeLabel="Tirar de novo"
                autoStart={false}
                disabled={regSubmitting}
                allowGalleryFallback={false}
              />

              {generalError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                  {generalError}
                </div>
              )}

              {successMsg && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
                  {successMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={regSubmitting || !regFoto || !regWhatsappToken}
                className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
              >
                {regSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Salvando cadastro...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    Confirmar e Entrar
                  </>
                )}
              </button>
            </form>
          )}

          {/* Rodapé: sair */}
          <div className="mt-auto pt-4 border-t border-neutral-100 flex items-center justify-between">
            <span className="text-[11px] text-neutral-400">
              Segurança BTM Food · WhatsApp + Biometria
            </span>
            <button
              type="button"
              onClick={onSignOut}
              className="text-xs font-bold text-neutral-500 hover:text-red-600 inline-flex items-center gap-1 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sair
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
