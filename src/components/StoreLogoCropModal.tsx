import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Check, Crop, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { useMobileFullscreenOverlay } from '../lib/use-mobile-fullscreen.ts';

export interface StoreLogoCropModalProps {
  open: boolean;
  imageSrc: string | null;
  title?: string;
  onCancel: () => void;
  onConfirm: (croppedDataUrl: string) => void;
}

const CROP_VIEW_SIZE = 280;
const OUTPUT_SIZE = 512;

export const StoreLogoCropModal: React.FC<StoreLogoCropModalProps> = ({
  open,
  imageSrc,
  title = 'Ajustar e cortar logo da loja',
  onCancel,
  onConfirm,
}) => {
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const cropOverlayRef = useMobileFullscreenOverlay<HTMLDivElement>(open, onCancel);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!open || !imageSrc) {
      setImgEl(null);
      setLoadError(null);
      setZoom(1);
      setOffset({ x: 0, y: 0 });
      return;
    }
    let cancelled = false;
    setLoadError(null);
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      if (!img.naturalWidth || !img.naturalHeight) {
        setLoadError('Não foi possível ler as dimensões dessa imagem.');
        return;
      }
      setImgEl(img);
    };
    img.onerror = () => {
      if (cancelled) return;
      setLoadError('Não foi possível carregar a imagem selecionada.');
    };
    img.src = imageSrc;
    return () => {
      cancelled = true;
    };
  }, [open, imageSrc]);

  const getBaseScale = useCallback(
    (img: HTMLImageElement, viewSize: number) => {
      return Math.max(viewSize / img.naturalWidth, viewSize / img.naturalHeight);
    },
    []
  );

  const clampOffset = useCallback(
    (img: HTMLImageElement, nextZoom: number, rawX: number, rawY: number) => {
      const baseScale = getBaseScale(img, CROP_VIEW_SIZE);
      const drawW = img.naturalWidth * baseScale * nextZoom;
      const drawH = img.naturalHeight * baseScale * nextZoom;
      const maxX = Math.max(0, (drawW - CROP_VIEW_SIZE) / 2);
      const maxY = Math.max(0, (drawH - CROP_VIEW_SIZE) / 2);
      return {
        x: Math.max(-maxX, Math.min(maxX, rawX)),
        y: Math.max(-maxY, Math.min(maxY, rawY)),
      };
    },
    [getBaseScale]
  );

  useEffect(() => {
    if (!open || !imgEl) return;
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(CROP_VIEW_SIZE * dpr);
    canvas.height = Math.round(CROP_VIEW_SIZE * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, CROP_VIEW_SIZE, CROP_VIEW_SIZE);

    const baseScale = getBaseScale(imgEl, CROP_VIEW_SIZE);
    const drawW = imgEl.naturalWidth * baseScale * zoom;
    const drawH = imgEl.naturalHeight * baseScale * zoom;
    const clamped = clampOffset(imgEl, zoom, offset.x, offset.y);
    const dx = (CROP_VIEW_SIZE - drawW) / 2 + clamped.x;
    const dy = (CROP_VIEW_SIZE - drawH) / 2 + clamped.y;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(imgEl, dx, dy, drawW, drawH);
  }, [open, imgEl, zoom, offset, getBaseScale, clampOffset]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!imgEl) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      ox: offset.x,
      oy: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDragging || !dragStartRef.current || !imgEl) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset(
      clampOffset(imgEl, zoom, dragStartRef.current.ox + dx, dragStartRef.current.oy + dy)
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (dragStartRef.current) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }
    }
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleZoomChange = (nextZoomRaw: number) => {
    const nextZoom = Math.max(1, Math.min(3, Number(nextZoomRaw.toFixed(2))));
    setZoom(nextZoom);
    if (imgEl) {
      setOffset((prev) => clampOffset(imgEl, nextZoom, prev.x, prev.y));
    }
  };

  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handleConfirm = () => {
    if (!imgEl) return;
    const outCanvas = document.createElement('canvas');
    outCanvas.width = OUTPUT_SIZE;
    outCanvas.height = OUTPUT_SIZE;
    const ctx = outCanvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);

    const ratio = OUTPUT_SIZE / CROP_VIEW_SIZE;
    const baseScale = getBaseScale(imgEl, CROP_VIEW_SIZE);
    const drawW = imgEl.naturalWidth * baseScale * zoom * ratio;
    const drawH = imgEl.naturalHeight * baseScale * zoom * ratio;
    const clamped = clampOffset(imgEl, zoom, offset.x, offset.y);
    const dx = (OUTPUT_SIZE - drawW) / 2 + clamped.x * ratio;
    const dy = (OUTPUT_SIZE - drawH) / 2 + clamped.y * ratio;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(imgEl, dx, dy, drawW, drawH);

    const webp = outCanvas.toDataURL('image/webp', 0.9);
    const finalUrl = webp.startsWith('data:image/webp')
      ? webp
      : outCanvas.toDataURL('image/jpeg', 0.92);
    onConfirm(finalUrl);
  };

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={cropOverlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[1350] bg-white sm:bg-black/70 sm:backdrop-blur-xs flex flex-col sm:items-center sm:justify-center sm:p-4 overflow-hidden"
      onClick={onCancel}
    >
      <div
        className="w-full h-full sm:h-auto sm:max-h-[92dvh] sm:max-w-md bg-white sm:rounded-3xl sm:border-2 sm:border-[#FF6A00] sm:shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="bg-gradient-to-r from-[#FF6A00] to-[#E64D00] text-white px-4 pt-[max(env(safe-area-inset-top),14px)] pb-3.5 flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onCancel}
            aria-label="Voltar"
            className="min-h-[44px] px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0 touch-manipulation"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Voltar</span>
          </button>
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <Crop className="w-4 h-4 shrink-0" />
            <h3 className="text-base font-extrabold truncate">{title}</h3>
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-5 space-y-4">
          <p className="text-xs sm:text-sm text-neutral-600 text-center">
            Arraste a imagem para centralizar e use o zoom para ajustar. A logo só será salva depois que você confirmar o corte.
          </p>

          {loadError ? (
            <div className="rounded-2xl bg-red-50 border border-red-200 p-4 text-center text-xs font-bold text-red-700">
              {loadError}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div
                className="relative rounded-2xl overflow-hidden border-2 border-[#FF6A00]/70 shadow-inner bg-neutral-100 touch-none select-none"
                style={{ width: CROP_VIEW_SIZE, height: CROP_VIEW_SIZE }}
              >
                <canvas
                  ref={previewCanvasRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  style={{ width: CROP_VIEW_SIZE, height: CROP_VIEW_SIZE }}
                  className={isDragging ? 'cursor-grabbing block' : 'cursor-grab block'}
                />
                {/* Guia circular discreta para mostrar como fica no perfil */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-white/85 shadow-[0_0_0_999px_rgba(0,0,0,0.22)]"
                />
              </div>

              <div className="w-full max-w-[280px] flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleZoomChange(zoom - 0.15)}
                  disabled={!imgEl || zoom <= 1}
                  aria-label="Diminuir zoom"
                  className="w-9 h-9 rounded-xl bg-neutral-100 hover:bg-neutral-200 disabled:opacity-40 flex items-center justify-center text-neutral-700 cursor-pointer shrink-0"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.05}
                  value={zoom}
                  onChange={(e) => handleZoomChange(Number(e.target.value))}
                  disabled={!imgEl}
                  aria-label="Zoom da logo"
                  className="flex-1 accent-[#FF6A00] cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => handleZoomChange(zoom + 0.15)}
                  disabled={!imgEl || zoom >= 3}
                  aria-label="Aumentar zoom"
                  className="w-9 h-9 rounded-xl bg-neutral-100 hover:bg-neutral-200 disabled:opacity-40 flex items-center justify-center text-neutral-700 cursor-pointer shrink-0"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={!imgEl}
                  title="Centralizar novamente"
                  aria-label="Centralizar novamente"
                  className="w-9 h-9 rounded-xl bg-neutral-100 hover:bg-neutral-200 disabled:opacity-40 flex items-center justify-center text-neutral-700 cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
              <span className="text-[11px] font-bold text-neutral-500">
                Zoom: {Math.round(zoom * 100)}%
              </span>
            </div>
          )}

        </div>

        <div className="shrink-0 bg-white border-t border-[#FFE5D4] px-5 pt-3 pb-[max(env(safe-area-inset-bottom),16px)] grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[48px] rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-sm font-extrabold cursor-pointer transition-colors touch-manipulation"
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={!imgEl || Boolean(loadError)}
            onClick={handleConfirm}
            className="min-h-[48px] rounded-2xl bg-[#FF6A00] hover:bg-[#E64D00] disabled:opacity-50 text-white text-sm font-extrabold cursor-pointer transition-colors flex items-center justify-center gap-1.5 shadow-sm touch-manipulation"
          >
            <Check className="w-4 h-4" />
            Confirmar
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
