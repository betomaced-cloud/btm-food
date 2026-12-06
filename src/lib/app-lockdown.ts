import { isAiStudioEditMode } from './runtime-mode.ts';

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return true;
  if ((target as HTMLElement).isContentEditable) return true;
  return Boolean(target.closest('input, textarea, [contenteditable="true"]'));
}

function containsProtectedAppUrl(text: string): boolean {
  const lower = text.toLowerCase();
  if (!lower) return false;
  const host =
    typeof window !== 'undefined' ? window.location.hostname.toLowerCase() : '';
  if (host && host !== 'localhost' && host !== '127.0.0.1' && lower.includes(host)) {
    return true;
  }
  return (
    lower.includes('btm-food.ai.studio') ||
    lower.includes('.ai.studio') ||
    lower.includes('ais-pre-') ||
    lower.includes('ais-dev-') ||
    lower.includes('.run.app') ||
    lower.includes('.github.io') ||
    lower.includes('.web.app') ||
    lower.includes('.firebaseapp.com')
  );
}

/**
 * Protege o aplicativo publicado / PWA / Play Store TWA contra vazamento da URL original:
 * - Desativa o menu de compartilhar nativo do navegador (navigator.share / canShare)
 * - Bloqueia abrir abas/navegador externo (window.open e links target="_blank")
 * - Bloqueia menu de contexto / toque longo para copiar ou compartilhar link
 * - Impede copiar a URL do aplicativo via seleção ou clipboard (preservando códigos PIX/cartão)
 */
export function installAppLinkLockdown(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const isEdit = isAiStudioEditMode();

  // 1. Desativa Web Share API (menu compartilhar do navegador)
  try {
    Object.defineProperty(navigator, 'share', {
      configurable: true,
      value: undefined,
    });
    Object.defineProperty(navigator, 'canShare', {
      configurable: true,
      value: () => false,
    });
  } catch {
    // ignore if browser locks navigator properties
  }

  // 2. Intercepta window.open para manter tudo dentro do app e não abrir navegador externo
  try {
    window.open = ((url?: string | URL) => {
      if (url) {
        try {
          const parsed = new URL(String(url), window.location.origin);
          if (parsed.origin === window.location.origin) {
            const inAppPath = `${parsed.pathname}${parsed.search}${parsed.hash}`;
            window.history.replaceState({}, '', inAppPath);
            window.dispatchEvent(new PopStateEvent('popstate'));
          }
        } catch {
          // ignora URL inválida
        }
      }
      return null;
    }) as typeof window.open;
  } catch {
    // ignore
  }

  // 3. Intercepta cliques em <a> para impedir abertura no navegador externo (exceto download de arquivo local blob/data)
  document.addEventListener(
    'click',
    (ev) => {
      const target = ev.target instanceof Element ? ev.target.closest('a[href]') : null;
      if (!target) return;
      const anchor = target as HTMLAnchorElement;
      const href = (anchor.getAttribute('href') || '').trim();
      if (!href || href.startsWith('#')) return;

      // Permite download local de PDF/arquivo gerado dentro do app
      if (anchor.hasAttribute('download') && (href.startsWith('blob:') || href.startsWith('data:'))) {
        return;
      }

      anchor.removeAttribute('target');

      try {
        const parsed = new URL(href, window.location.origin);
        if (parsed.origin === window.location.origin) {
          ev.preventDefault();
          const inAppPath = `${parsed.pathname}${parsed.search}${parsed.hash}`;
          window.history.replaceState({}, '', inAppPath);
          window.dispatchEvent(new PopStateEvent('popstate'));
          return;
        }
        // Impede abrir navegador externo
        ev.preventDefault();
      } catch {
        ev.preventDefault();
      }
    },
    true
  );

  // 4. Desativa menu de contexto / toque longo ("Copiar link", "Compartilhar", "Abrir no Chrome")
  document.addEventListener(
    'contextmenu',
    (ev) => {
      if (isEditableElement(ev.target)) return;
      ev.preventDefault();
    },
    true
  );

  // 5. Impede arrastar links ou imagens para fora do app
  document.addEventListener(
    'dragstart',
    (ev) => {
      if (ev.target instanceof Element && ev.target.closest('a, img')) {
        ev.preventDefault();
      }
    },
    true
  );

  // 6. Bloqueia cópia da URL do app via Ctrl+C / seleção (preservando códigos PIX e inputs)
  document.addEventListener(
    'copy',
    (ev) => {
      if (isEdit) return;
      const selection = window.getSelection?.()?.toString() || '';
      if (containsProtectedAppUrl(selection)) {
        ev.preventDefault();
      }
    },
    true
  );

  // 7. Protege navigator.clipboard.writeText contra escrita da URL do app no modo publicado
  if (!isEdit && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    const origWriteText = navigator.clipboard.writeText.bind(navigator.clipboard);
    try {
      navigator.clipboard.writeText = (text: string) => {
        if (containsProtectedAppUrl(text)) {
          return Promise.resolve();
        }
        return origWriteText(text);
      };
    } catch {
      // ignore if clipboard is read-only
    }
  }
}
