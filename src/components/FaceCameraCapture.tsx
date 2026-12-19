import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, CheckCircle2, ImagePlus, RefreshCw, ShieldAlert } from 'lucide-react';
import {
  captureNativePhoto,
  isNativeCameraAvailable,
} from '../lib/native-camera.ts';

interface FaceCameraCaptureProps {
  value: string;
  onChange: (dataUrl: string) => void;
  title?: string;
  subtitle?: string;
  captureLabel?: string;
  retakeLabel?: string;
  autoStart?: boolean;
  disabled?: boolean;
  hideRetakeButton?: boolean;
  allowGalleryFallback?: boolean;
}

function fileToCompressedJpeg(file: File, maxWidth = 560): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Não foi possível ler a imagem selecionada.'));
    reader.onload = () => {
      const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawDataUrl) {
        reject(new Error('Arquivo de imagem inválido.'));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('Formato de imagem não suportado.'));
      img.onload = () => {
        const natW = img.naturalWidth || img.width || 480;
        const natH = img.naturalHeight || img.height || 480;
        const scale = Math.min(1, maxWidth / Math.max(natW, natH));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(64, Math.round(natW * scale));
        canvas.height = Math.max(64, Math.round(natH * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawDataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export const FaceCameraCapture: React.FC<FaceCameraCaptureProps> = ({
  value,
  onChange,
  title = 'Reconhecimento Facial (Câmera Frontal)',
  subtitle = 'Olhe diretamente para a câmera frontal em um local iluminado.',
  captureLabel = 'Capturar Rosto',
  retakeLabel = 'Tirar outra foto do rosto',
  autoStart = true,
  disabled = false,
  hideRetakeButton = false,
  allowGalleryFallback = true,
}) => {
  const isNative = isNativeCameraAvailable();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [starting, setStarting] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraUnsupported, setCameraUnsupported] = useState(false);
  const [processingFile, setProcessingFile] = useState(false);

  const startingRef = useRef(false);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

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

  const openNativeCamera = useCallback(async () => {
    if (disabled || startingRef.current) return;
    startingRef.current = true;
    setCameraError(null);
    setStarting(true);
    try {
      const dataUrl = await captureNativePhoto({
        source: 'camera',
        direction: 'front',
        maxWidth: 560,
        quality: 85,
      });
      if (dataUrl) {
        onChangeRef.current(dataUrl);
      }
    } catch (err) {
      setCameraError(
        err instanceof Error
          ? err.message
          : 'Não foi possível abrir a câmera nativa do celular.'
      );
    } finally {
      startingRef.current = false;
      setStarting(false);
    }
  }, [disabled]);

  const startCamera = useCallback(async () => {
    if (disabled || startingRef.current) return;
    if (isNative) {
      await openNativeCamera();
      return;
    }
    startingRef.current = true;
    stopStream();
    setCameraError(null);
    setStarting(true);
    try {
      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        typeof navigator.mediaDevices.getUserMedia !== 'function'
      ) {
        setCameraUnsupported(true);
        setCameraError(
          allowGalleryFallback
            ? 'Seu navegador não suporta a câmera frontal. Use o botão "Enviar foto da galeria" abaixo.'
            : 'Seu navegador não liberou acesso à câmera frontal. Verifique se o site está em HTTPS e toque em "Permitir Câmera e Tentar de Novo".'
        );
        return;
      }

      const streamPromise = navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'user' },
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      });

      const stream = await new Promise<MediaStream>((resolve, reject) => {
        const timer = window.setTimeout(() => {
          reject(new Error('CAMERA_TIMEOUT'));
        }, 12000);
        streamPromise.then(
          (s) => {
            window.clearTimeout(timer);
            resolve(s);
          },
          (e) => {
            window.clearTimeout(timer);
            reject(e);
          }
        );
      });

      setCameraUnsupported(false);
      streamRef.current = stream;
      setCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
    } catch (err: unknown) {
      const errName =
        err && typeof err === 'object' && 'name' in err
          ? String((err as { name?: unknown }).name ?? '')
          : '';
      const errMsg = err instanceof Error ? err.message : '';
      const isPermissionDenied =
        errName === 'NotAllowedError' ||
        errName === 'PermissionDeniedError' ||
        errName === 'SecurityError';
      const isNotFound =
        errName === 'NotFoundError' || errName === 'DevicesNotFoundError';
      const isBusy =
        errName === 'NotReadableError' || errName === 'TrackStartError';

      setCameraUnsupported(true);
      if (errMsg === 'CAMERA_TIMEOUT') {
        setCameraError(
          'A câmera demorou para responder. Permita o uso da câmera no celular e toque em "Permitir Câmera e Tentar de Novo".'
        );
      } else if (isPermissionDenied) {
        setCameraError(
          'Permissão da câmera bloqueada. Permita o acesso à câmera no celular ou navegador e toque em "Permitir Câmera e Tentar de Novo".'
        );
      } else if (isNotFound) {
        setCameraError(
          'Nenhuma câmera frontal foi encontrada neste aparelho. Verifique a câmera e tente de novo.'
        );
      } else if (isBusy) {
        setCameraError(
          'A câmera está sendo usada por outro aplicativo. Feche o outro app e toque em tentar de novo.'
        );
      } else {
        setCameraError(
          allowGalleryFallback
            ? 'Não foi possível abrir a câmera frontal. Permita o acesso ou clique em "Enviar foto da galeria".'
            : 'Não foi possível abrir a câmera frontal. Libere a permissão da câmera no celular e toque em "Permitir Câmera e Tentar de Novo".'
        );
      }
      stopStream();
    } finally {
      startingRef.current = false;
      setStarting(false);
    }
  }, [allowGalleryFallback, disabled, isNative, openNativeCamera, stopStream]);

  useEffect(() => {
    // No APK nativo, só pede permissão e abre a câmera nativa quando o usuário tocar no botão.
    if (!isNative && autoStart && !value && !disabled) {
      void startCamera();
    }
    return () => {
      stopStream();
    };
  }, [isNative, autoStart, value, disabled, startCamera, stopStream]);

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

  const handleGalleryFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!allowGalleryFallback) {
      event.target.value = '';
      return;
    }
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setCameraError('Selecione um arquivo de imagem válido (JPG ou PNG).');
      return;
    }
    setCameraError(null);
    setProcessingFile(true);
    try {
      const jpegDataUrl = await fileToCompressedJpeg(file, 560);
      stopStream();
      onChange(jpegDataUrl);
    } catch (err) {
      setCameraError(
        err instanceof Error
          ? err.message
          : 'Não foi possível carregar a foto da galeria.'
      );
    } finally {
      setProcessingFile(false);
    }
  };

  const handleRetake = () => {
    setCameraError(null);
    setCameraUnsupported(false);
    onChange('');
    if (isNative) {
      void openNativeCamera();
      return;
    }
    void startCamera();
  };

  const openGalleryPicker = async () => {
    if (!allowGalleryFallback || disabled || processingFile) return;
    if (isNative) {
      setCameraError(null);
      setProcessingFile(true);
      try {
        const dataUrl = await captureNativePhoto({
          source: 'photos',
          maxWidth: 560,
          quality: 85,
        });
        if (dataUrl) {
          onChange(dataUrl);
        }
      } catch (err) {
        setCameraError(
          err instanceof Error
            ? err.message
            : 'Não foi possível abrir a galeria do celular.'
        );
      } finally {
        setProcessingFile(false);
      }
      return;
    }
    galleryInputRef.current?.click();
  };

  return (
    <div className="bg-[#FFF0E6]/65 border border-[#FFD6BA] rounded-2xl p-4 space-y-3">
      {allowGalleryFallback && (
        <input
          ref={galleryInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => void handleGalleryFileChange(e)}
          className="hidden"
        />
      )}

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
          {!hideRetakeButton && (
            <button
              type="button"
              disabled={disabled || starting}
              onClick={handleRetake}
              className="w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {starting ? 'Abrindo câmera...' : retakeLabel}
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-2.5">
          <div className="relative w-full max-w-[300px] mx-auto aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-900 border-2 border-[#FF6A00]/40 flex items-center justify-center">
            {cameraActive && !isNative ? (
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
              <div className="p-4 text-center text-white/85 text-xs space-y-2">
                <Camera className="w-7 h-7 mx-auto text-[#FF6A00]" />
                <p>
                  {starting
                    ? 'Abrindo câmera do celular...'
                    : isNative
                    ? 'Toque abaixo para liberar a permissão e abrir a câmera nativa do celular'
                    : cameraUnsupported
                    ? 'Câmera frontal indisponível neste navegador'
                    : 'Clique abaixo para abrir a câmera frontal'}
                </p>
              </div>
            )}
          </div>

          {cameraError && (
            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <span>{cameraError}</span>
            </div>
          )}

          {cameraActive && !isNative ? (
            <div className="space-y-2">
              <button
                type="button"
                disabled={disabled}
                onClick={handleCapture}
                className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
              >
                <Camera className="w-4 h-4" />
                {captureLabel}
              </button>
              {allowGalleryFallback && (
                <button
                  type="button"
                  disabled={disabled || processingFile}
                  onClick={() => void openGalleryPicker()}
                  className="w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-neutral-700 text-xs font-bold inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <ImagePlus className="w-4 h-4 text-[#FF6A00]" />
                  {processingFile ? 'Carregando foto...' : 'Enviar foto da galeria'}
                </button>
              )}
            </div>
          ) : !isNative && cameraUnsupported && allowGalleryFallback ? (
            <div className="space-y-2">
              <button
                type="button"
                disabled={disabled || processingFile}
                onClick={() => void openGalleryPicker()}
                className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
              >
                <ImagePlus className="w-4 h-4" />
                {processingFile ? 'Carregando foto...' : 'Enviar foto da galeria'}
              </button>
              <button
                type="button"
                disabled={disabled || starting}
                onClick={() => void startCamera()}
                className="w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Camera className="w-4 h-4" />
                {starting ? 'Iniciando câmera...' : 'Tentar abrir câmera frontal'}
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <button
                type="button"
                disabled={disabled || starting}
                onClick={() => void startCamera()}
                className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
              >
                <Camera className="w-4 h-4" />
                {starting
                  ? 'Abrindo câmera...'
                  : cameraError
                  ? 'Permitir Câmera e Tentar de Novo'
                  : isNative
                  ? 'Abrir Câmera do Celular'
                  : 'Abrir Câmera Frontal'}
              </button>
              {allowGalleryFallback && (
                <button
                  type="button"
                  disabled={disabled || processingFile}
                  onClick={() => void openGalleryPicker()}
                  className="w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-neutral-700 text-xs font-bold inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <ImagePlus className="w-4 h-4 text-[#FF6A00]" />
                  {processingFile ? 'Carregando foto...' : 'Enviar foto da galeria'}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
