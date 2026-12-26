import { useEffect, useRef } from 'react';

/**
 * Mantém uma tela cheia dedicada presa exatamente à altura visível do celular
 * (inclusive quando o teclado abre no Android/iOS) e trava a rolagem do fundo.
 * Em telas >= 640px (sm+), limpa os ajustes para funcionar como card centralizado.
 */
export function useMobileFullscreenOverlay<T extends HTMLElement = HTMLDivElement>(
  open: boolean,
  onEscape?: () => void
) {
  const overlayRef = useRef<T | null>(null);
  const onEscapeRef = useRef(onEscape);
  onEscapeRef.current = onEscape;

  useEffect(() => {
    if (!open || typeof window === 'undefined') return;

    const prevOverflow = document.body.style.overflow;
    const prevOverscroll = document.body.style.overscrollBehavior;
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';

    const syncViewport = () => {
      const el = overlayRef.current;
      if (!el) return;
      const isMobile = window.innerWidth < 640;
      const vv = window.visualViewport;
      if (isMobile && vv) {
        el.style.top = `${Math.max(0, Math.round(vv.offsetTop))}px`;
        el.style.height = `${Math.round(vv.height)}px`;
        el.style.bottom = 'auto';
      } else {
        el.style.top = '';
        el.style.height = '';
        el.style.bottom = '';
      }
    };

    syncViewport();
    const vv = window.visualViewport;
    window.addEventListener('resize', syncViewport);
    if (vv) {
      vv.addEventListener('resize', syncViewport);
      vv.addEventListener('scroll', syncViewport);
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onEscapeRef.current) {
        e.preventDefault();
        onEscapeRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.overscrollBehavior = prevOverscroll;
      window.removeEventListener('resize', syncViewport);
      if (vv) {
        vv.removeEventListener('resize', syncViewport);
        vv.removeEventListener('scroll', syncViewport);
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return overlayRef;
}
