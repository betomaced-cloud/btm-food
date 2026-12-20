import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  CheckCircle2,
  Lock,
  LogOut,
  MessageCircle,
  Phone,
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
  formatBrazilianWhatsappFull,
  normalizeWhatsappDigitsKey,
} from '../lib/whatsapp-otp-client';
import { FaceCameraCapture } from './FaceCameraCapture';
import { WhatsappOtpBox } from './WhatsappOtpBox';
import entregadorMotoboyBg from '../assets/images/entregador_motoboy_btm_1797771051444.jpg';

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

  // Etapa 1 obrigatória: código de 6 dígitos no WhatsApp (+55 28 99914-3389)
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

  const registeredTelefoneFormatted = useMemo(
    () => formatBrazilianWhatsappFull(registeredTelefone),
    [registeredTelefone]
  );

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

      // Bloqueio obrigatório: só entra se Etapa 1 (WhatsApp) + Etapa 2 (Facial) passarem juntas
      if (!isWhatsappStepDone || !whatsappLoginToken || !activeLoginWhatsapp) {
        setGeneralError(
          'Confirme primeiro o código de 6 dígitos enviado no seu WhatsApp.'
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

        // Cadastro antigo sem foto oficial salva: valida rosto, consome token WhatsApp e grava foto oficial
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

        // Comparação facial real entre a foto tirada agora e a foto salva no cadastro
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
    <div className="fixed inset-0 z-[95] min-h-[100dvh] w-full overflow-y-auto bg-[#2B1004] flex flex-col">
      {/* Fundo 4K de motoboy BTM com leve desfoque e contraste laranja */}
      <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden bg-gradient-to-br from-[#431407] via-[#9A3412] to-[#EA580C]">
        <img
          src={entregadorMotoboyBg}
          alt="Motoboy entregador da BTM Food"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center blur-[3px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B1004]/76 via-[#5A1E07]/58 to-[#240D04]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,106,0,0.28)_0%,rgba(24,9,3,0.44)_74%)]" />
      </div>

      {/* Cabeçalho BTM Food laranja */}
      <div className="relative z-10 w-full bg-gradient-to-br from-[#FF6A00]/95 via-[#F05A00]/95 to-[#D94A00]/95 backdrop-blur-md text-white px-5 pt-5 pb-4 border-b border-white/20 shadow-lg shadow-black/20 shrink-0">
        <div className="w-full max-w-lg mx-auto">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-orange-100">
              <ShieldCheck className="w-3.5 h-3.5" />
              BTM Food · Verificação em 2 Etapas
            </span>
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="text-xs font-bold text-white/90 hover:text-white inline-flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Voltar
              </button>
            )}
          </div>
          <h1 className="font-display text-2xl font-black tracking-tight">
            Confirme seu acesso
          </h1>
          <p className="text-xs text-orange-50/95 mt-1 leading-relaxed">
            {hasDriverRecord
              ? 'Faça as 2 verificações para entrar: 1º confirme o código no WhatsApp e 2º faça o reconhecimento facial.'
              : 'Complete seus dados, confirme o código no WhatsApp e tire sua foto oficial para acessar o App Entregador.'}
          </p>
        </div>
      </div>

      {/* Corpo com scroll seguro no celular (my-auto evita cortar o topo) */}
      <div className="relative z-10 flex-1 w-full flex flex-col px-4 py-5 sm:px-5 sm:py-8">
        <div className="w-full max-w-lg mx-auto my-auto bg-white/95 backdrop-blur-xl rounded-[28px] border border-white/80 shadow-2xl shadow-black/40 p-5 sm:p-6 flex flex-col gap-4">
          {statusLoading && !hasDriverRecord ? (
            <div className="py-12 text-center space-y-3">
              <RefreshCw className="w-8 h-8 text-[#FF6A00] animate-spin mx-auto" />
              <p className="text-sm font-extrabold text-neutral-800">
                Preparando verificação de segurança...
              </p>
            </div>
          ) : hasDriverRecord ? (
            <div className="space-y-4">
              {/* Cartão do entregador autenticado + WhatsApp cadastrado */}
              <div className="px-4 py-3 rounded-2xl bg-gradient-to-r from-[#FFF7F2] to-white border border-[#FFD6BA] space-y-1.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-extrabold text-[#C2410C] uppercase tracking-wide">
                      Entregador autenticado
                    </p>
                    <p className="text-sm font-black text-neutral-900 truncate mt-0.5">
                      {activeEntregadorNome}
                    </p>
                    <p className="text-[11px] font-medium text-neutral-600 truncate">
                      {userEmail}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFB88A] px-2.5 py-1 rounded-xl shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    2 Etapas
                  </span>
                </div>

                {registeredTelefoneFormatted && (
                  <div className="pt-2 mt-1 border-t border-[#FFD6BA]/60 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs">
                    <span className="font-bold text-neutral-800 inline-flex items-center gap-1.5 whitespace-nowrap">
                      <Phone className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
                      <span className="tabular-nums">
                        WhatsApp: {registeredTelefoneFormatted}
                      </span>
                    </span>
                    <span className="text-[10px] font-semibold text-neutral-500 whitespace-nowrap">
                      Oficial {BTM_WHATSAPP_OFFICIAL_DISPLAY}
                    </span>
                  </div>
                )}
              </div>

              {/* Progresso das 2 etapas */}
              <div className="grid grid-cols-2 gap-2.5">
                <div
                  className={`rounded-2xl border-2 px-3.5 py-2.5 flex items-center gap-2.5 ${
                    isWhatsappStepDone
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-[#FF6A00] bg-gradient-to-br from-[#FFF4EC] to-[#FFE8D6]/60 text-neutral-900'
                  }`}
                >
                  {isWhatsappStepDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <MessageCircle className="w-4 h-4 text-[#FF6A00] shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#C2410C]">
                      1ª Etapa
                    </p>
                    <p className="text-xs font-black truncate text-neutral-900">
                      Código WhatsApp
                    </p>
                  </div>
                </div>

                <div
                  className={`rounded-2xl border-2 px-3.5 py-2.5 flex items-center gap-2.5 ${
                    isWhatsappStepDone
                      ? 'border-[#FF6A00] bg-gradient-to-br from-[#FFF4EC] to-[#FFE8D6]/60 text-neutral-900'
                      : 'border-neutral-200 bg-neutral-50 text-neutral-500'
                  }`}
                >
                  {isWhatsappStepDone ? (
                    <Camera className="w-4 h-4 text-[#FF6A00] shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-neutral-400 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-wide opacity-80">
                      2ª Etapa
                    </p>
                    <p className="text-xs font-black truncate">
                      Reconhecimento Facial
                    </p>
                  </div>
                </div>
              </div>

              {/* ETAPA 1: Código no WhatsApp */}
              {!registeredTelefone && (
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#C2410C]">
                    Informe seu WhatsApp com DDD para receber o código *
                  </label>
                  <input
                    type="tel"
                    value={fallbackWhatsappPhone}
                    onChange={(e) => setFallbackWhatsappPhone(e.target.value)}
                    placeholder="(28) 99999-9999"
                    disabled={isWhatsappStepDone || verifying}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20"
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
                tone="orange"
                variant="driver-login"
                title="1ª Etapa · Código no WhatsApp"
                subtitle={`Envie e confirme o código de 6 dígitos enviado pelo WhatsApp oficial BTM Food (${BTM_WHATSAPP_OFFICIAL_DISPLAY}).`}
                confirmButtonLabel="Confirmar código"
              />

              {/* ETAPA 2: Reconhecimento Facial (só libera após Etapa 1 confirmada) */}
              {isWhatsappStepDone ? (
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
                    title={liveFoto ? '2ª Etapa · Foto capturada' : '2ª Etapa · Reconhecimento Facial'}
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
                          Validando WhatsApp e reconhecimento facial...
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
                        className="w-full h-11 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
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
                            className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <ShieldCheck className="w-4 h-4" />
                            Confirmar e Entrar
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={handleRetry}
                          className="w-full h-11 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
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
                        className="w-full h-12 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 cursor-pointer transition-colors"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        Confirmar e Entrar
                      </button>
                      <button
                        type="button"
                        onClick={handleRetry}
                        className="w-full h-11 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Tirar de novo
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-2xl border border-neutral-200 bg-neutral-50/90 px-4 py-3 flex items-center gap-3">
                  <Lock className="w-4 h-4 text-neutral-400 shrink-0" />
                  <p className="text-xs font-semibold text-neutral-600 leading-snug">
                    A câmera do reconhecimento facial será liberada assim que o código do WhatsApp for confirmado.
                  </p>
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
                tone="orange"
                title="1ª Etapa · Confirmação por WhatsApp *"
                subtitle={`Enviaremos um código de 6 dígitos pelo WhatsApp oficial BTM Food (${BTM_WHATSAPP_OFFICIAL_DISPLAY}).`}
              />

              <FaceCameraCapture
                value={regFoto}
                onChange={setRegFoto}
                title="2ª Etapa · Foto Oficial do Cadastro *"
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
                className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 cursor-pointer"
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
          <div className="mt-1 pt-3.5 border-t border-[#FFD6BA]/70 flex items-center justify-between">
            <span className="text-[11px] font-semibold text-neutral-500">
              Segurança BTM Food · WhatsApp + Biometria
            </span>
            <button
              type="button"
              onClick={onSignOut}
              className="text-xs font-extrabold text-[#EA580C] hover:text-red-600 inline-flex items-center gap-1 cursor-pointer transition-colors"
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
