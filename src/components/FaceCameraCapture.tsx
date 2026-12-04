import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, CheckCircle2, RefreshCw, ShieldAlert } from 'lucide-react';

interface FaceCameraCaptureProps {
  value: string;
  onChange: (dataUrl: string) => void;
  title?: string;
  subtitle?: string;
  captureLabel?: string;
  autoStart?: boolean;
  disabled?: boolean;
}

export const FaceCameraCapture: React.FC<FaceCameraCaptureProps> = ({
  value,
  onChange,
  title = 'Reconhecimento Facial (Câmera Frontal)',
  subtitle = 'Olhe diretamente para a câmera frontal em um local iluminado.',
  captureLabel = 'Capturar Rosto',
  autoStart = true,
  disabled = false,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [starting, setStarting] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  }, []);

  const startCamera = useCallback(async () => {
    if (disabled) return;
    stopStream();
    setCameraError(null);
    setStarting(true);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError(
          'Seu navegador não suporta acesso à câmera frontal neste ambiente.'
        );
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
    } catch {
      setCameraError(
        'Não foi possível abrir a câmera frontal. Permita o acesso à câmera nas configurações do navegador.'
      );
      stopStream();
    } finally {
      setStarting(false);
    }
  }, [disabled, stopStream]);

  useEffect(() => {
    if (autoStart && !value && !disabled) {
      void startCamera();
    }
    return () => {
      stopStream();
    };
  }, [autoStart, value, disabled, startCamera, stopStream]);

  useEffect(() => {
    if (cameraActive && streamRef.current && videoRef.current) {
      if (videoRef.current.srcObject !== streamRef.current) {
        videoRef.current.srcObject = streamRef.current;
        void videoRef.current.play().catch(() => {});
      }
    }
  }, [cameraActive]);

  const handleCapture = () => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0 || video.videoHeight === 0) {
      setCameraError('Aguarde a imagem da câmera carregar antes de capturar.');
      return;
    }

    const maxWidth = 540;
    const scale = Math.min(1, maxWidth / video.videoWidth);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Espelha horizontalmente para combinar com a visualização frontal
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.85);
    stopStream();
    onChange(jpegDataUrl);
  };

  const handleRetake = () => {
    onChange('');
    void startCamera();
  };

  return (
    <div className="bg-[#FFF0E6]/65 border border-[#FFD6BA] rounded-2xl p-4 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-extrabold text-[#FF6A00] flex items-center gap-1.5">
            <Camera className="w-4 h-4" />
            {title}
          </p>
          <p className="text-[11px] text-neutral-600 mt-0.5">{subtitle}</p>
        </div>
        {value && (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md shrink-0">
            <CheckCircle2 className="w-3 h-3" />
            Foto capturada
          </span>
        )}
      </div>

      {value ? (
        <div className="space-y-2.5">
          <div className="relative w-full max-w-[260px] mx-auto aspect-[4/3] rounded-2xl overflow-hidden border-2 border-emerald-500 bg-black shadow-sm">
            <img
              src={value}
              alt="Foto do rosto capturada"
              className="w-full h-full object-cover"
            />
          </div>
          <button
            type="button"
            disabled={disabled}
            onClick={handleRetake}
            className="w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Tirar outra foto do rosto
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          <div className="relative w-full max-w-[300px] mx-auto aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-900 border-2 border-[#FF6A00]/40 flex items-center justify-center">
            {cameraActive ? (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover scale-x-[-1]"
                />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="w-36 h-44 rounded-full border-2 border-dashed border-white/80 shadow-[0_0_0_9999px_rgba(0,0,0,0.28)]" />
                </div>
              </>
            ) : (
              <div className="p-4 text-center text-white/80 text-xs space-y-2">
                <Camera className="w-7 h-7 mx-auto text-[#FF6A00]" />
                <p>
                  {starting
                    ? 'Abrindo câmera frontal...'
                    : 'Clique abaixo para abrir a câmera frontal'}
                </p>
              </div>
            )}
          </div>

          {cameraError && (
            <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{cameraError}</span>
            </div>
          )}

          {cameraActive ? (
            <button
              type="button"
              disabled={disabled}
              onClick={handleCapture}
              className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
            >
              <Camera className="w-4 h-4" />
              {captureLabel}
            </button>
          ) : (
            <button
              type="button"
              disabled={disabled || starting}
              onClick={() => void startCamera()}
              className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
            >
              <Camera className="w-4 h-4" />
              {starting ? 'Iniciando câmera...' : 'Abrir Câmera Frontal'}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
