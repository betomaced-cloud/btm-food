import React, { useEffect, useRef, useState } from 'react';
import { Camera, CheckCircle2, Gift, Loader2, MapPin, RefreshCw, X } from 'lucide-react';
import type { Pedido } from '../types/btm.ts';
import {
  captureNativePhoto,
  isNativeCameraAvailable,
} from '../lib/native-camera.ts';

interface GiftDoorPhotoModalProps {
  open: boolean;
  pedido: Pedido | null;
  busy: boolean;
  lat: number | null;
  lng: number | null;
  onClose: () => void;
  onConfirmDelivered: (payload: {
    fotoDataUrl: string;
    capturedAtIso: string;
    lat: number | null;
    lng: number | null;
  }) => Promise<boolean>;
}

function compressImageFileToJpeg(file: File, maxWidth = 720): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Não foi possível ler a imagem da câmera.'));
    reader.onload = () => {
      const src = typeof reader.result === 'string' ? reader.result : '';
      if (!src) {
        reject(new Error('Imagem vazia.'));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('Não foi possível processar a foto tirada.'));
      img.onload = () => {
        const natW = img.naturalWidth || img.width || 640;
        const natH = img.naturalHeight || img.height || 640;
        const scale = Math.min(1, maxWidth / Math.max(natW, natH));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(64, Math.round(natW * scale));
        canvas.height = Math.max(64, Math.round(natH * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Navegador sem suporte para compactar a foto.'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        let dataUrl = canvas.toDataURL('image/jpeg', 0.72);
        if (dataUrl.length > 260000) {
          dataUrl = canvas.toDataURL('image/jpeg', 0.55);
        }
        if (dataUrl.length > 280000) {
          dataUrl = canvas.toDataURL('image/jpeg', 0.42);
        }
        resolve(dataUrl);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

function ensureCompactJpeg(dataUrl: string, maxWidth = 720): Promise<string> {
  if (dataUrl.length <= 260000) return Promise.resolve(dataUrl);
  return new Promise((resolve) => {
    const img = new Image();
    img.onerror = () => resolve(dataUrl);
    img.onload = () => {
      const natW = img.naturalWidth || img.width || 640;
      const natH = img.naturalHeight || img.height || 640;
      const scale = Math.min(1, maxWidth / Math.max(natW, natH));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(64, Math.round(natW * scale));
      canvas.height = Math.max(64, Math.round(natH * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      let next = canvas.toDataURL('image/jpeg', 0.55);
      if (next.length > 270000) next = canvas.toDataURL('image/jpeg', 0.4);
      resolve(next);
    };
    img.src = dataUrl;
  });
}

export const GiftDoorPhotoModal: React.FC<GiftDoorPhotoModalProps> = ({
  open,
  pedido,
  busy,
  lat,
  lng,
  onClose,
  onConfirmDelivered,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const submitLockRef = useRef(false);
  const [photoDataUrl, setPhotoDataUrl] = useState<string>('');
  const [capturedAtIso, setCapturedAtIso] = useState<string>('');
  const [photoBusy, setPhotoBusy] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setPhotoDataUrl('');
      setCapturedAtIso('');
      setPhotoBusy(false);
      setSubmitting(false);
      setError(null);
      submitLockRef.current = false;
    }
  }, [open, pedido?.id]);

  if (!open || !pedido) return null;

  const handleTakePhoto = async () => {
    setError(null);
    if (isNativeCameraAvailable()) {
      setPhotoBusy(true);
      try {
        const raw = await captureNativePhoto({
          source: 'camera',
          direction: 'rear',
          maxWidth: 720,
          quality: 75,
        });
        if (raw) {
          const compact = await ensureCompactJpeg(raw, 720);
          setPhotoDataUrl(compact);
          setCapturedAtIso(new Date().toISOString());
        }
      } catch (err: unknown) {
        setError(
          err instanceof Error
            ? err.message
            : 'Não foi possível abrir a câmera.'
        );
      } finally {
        setPhotoBusy(false);
      }
      return;
    }
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError(null);
    setPhotoBusy(true);
    try {
      const compact = await compressImageFileToJpeg(file, 720);
      setPhotoDataUrl(compact);
      setCapturedAtIso(new Date().toISOString());
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Erro ao processar a foto selecionada.'
      );
    } finally {
      setPhotoBusy(false);
    }
  };

  const handleSubmit = async () => {
    if (!photoDataUrl) {
      setError('Tire uma foto na porta do cliente antes de confirmar a entrega.');
      return;
    }
    if (submitLockRef.current || submitting || busy) return;
    submitLockRef.current = true;
    setSubmitting(true);
    setError(null);
    try {
      const ok = await onConfirmDelivered({
        fotoDataUrl: photoDataUrl,
        capturedAtIso: capturedAtIso || new Date().toISOString(),
        lat,
        lng,
      });
      if (!ok) {
        setError('Não foi possível confirmar a entrega do brinde agora. Tente novamente.');
        submitLockRef.current = false;
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Erro ao enviar a foto da entrega.'
      );
      submitLockRef.current = false;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => !submitting && !busy && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md bg-white rounded-3xl border border-[#FFD6BA] shadow-2xl overflow-hidden max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#FF6A00] to-[#EA580C] text-white px-5 py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Gift className="w-5 h-5 shrink-0" />
            <div className="min-w-0">
              <h3 className="text-sm font-black truncate">
                Entregar Brinde BTM · Pedido #{pedido.id}
              </h3>
              <p className="text-[11px] text-white/90 truncate">
                Sem código · Foto obrigatória na porta do cliente
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={submitting || busy}
            onClick={onClose}
            aria-label="Fechar"
            className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto">
          <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 text-xs text-slate-800 space-y-1">
            <p className="font-extrabold text-[#C24A00]">
              Brinde pago pelo BTM Food (cliente não paga nada)
            </p>
            <p className="text-slate-600">
              Tire uma foto nítida na porta/portão do cliente mostrando o local da entrega.
              A foto, o horário e sua localização serão registrados automaticamente.
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => void handleFileChange(e)}
          />

          {photoDataUrl ? (
            <div className="space-y-2.5">
              <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-400 bg-slate-100">
                <img
                  src={photoDataUrl}
                  alt="Foto da entrega na porta"
                  className="w-full max-h-64 object-cover"
                />
                <span className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold inline-flex items-center gap-1 shadow-xs">
                  <CheckCircle2 className="w-3 h-3" />
                  Foto registrada
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#FF6A00]" />
                  {lat !== null && lng !== null
                    ? `GPS: ${lat.toFixed(5)}, ${lng.toFixed(5)}`
                    : 'Localização atual será anexada'}
                </span>
                <button
                  type="button"
                  disabled={photoBusy || submitting || busy}
                  onClick={() => void handleTakePhoto()}
                  className="text-[#FF6A00] font-extrabold inline-flex items-center gap-1 hover:underline cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className="w-3 h-3" />
                  Tirar outra
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              disabled={photoBusy || submitting || busy}
              onClick={() => void handleTakePhoto()}
              className="w-full py-9 rounded-2xl border-2 border-dashed border-[#FF6A00]/60 bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {photoBusy ? (
                <>
                  <Loader2 className="w-8 h-8 animate-spin" />
                  <span className="text-xs font-extrabold">Abrindo câmera...</span>
                </>
              ) : (
                <>
                  <Camera className="w-9 h-9" />
                  <span className="text-sm font-black">
                    Tirar Foto na Porta do Cliente
                  </span>
                  <span className="text-[11px] text-slate-600 font-semibold">
                    Obrigatória para concluir o brinde
                  </span>
                </>
              )}
            </button>
          )}

          {error && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700">
              {error}
            </div>
          )}

          <button
            type="button"
            disabled={!photoDataUrl || photoBusy || submitting || busy}
            onClick={() => void handleSubmit()}
            className="w-full h-13 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-black inline-flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting || busy ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Confirmando entrega...
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                Entreguei o brinde
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
