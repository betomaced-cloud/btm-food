/**
 * Detecta se o aplicativo está rodando no modo de edição/preview do AI Studio
 * ou como aplicativo publicado (ais-pre-..., domínio próprio, PWA instalado ou Android WebView).
 *
 * - Modo de edição do AI Studio (ais-dev-..., localhost): retorna `true`
 *   (mantém botões "Voltar" visíveis apenas para o desenvolvedor).
 * - App publicado (ais-pre-..., produção, standalone/PWA, Android WebView): retorna `false`
 *   (oculta botões "Voltar" e bloqueia saída/troca de portal sem clicar em Sair).
 */
export function isAiStudioEditMode(input?: {
  hostname?: string;
  search?: string;
  isStandalone?: boolean;
  userAgent?: string;
}): boolean {
  const host = (
    input?.hostname ??
    (typeof window !== 'undefined' ? window.location.hostname : '')
  ).toLowerCase();

  const search =
    input?.search ??
    (typeof window !== 'undefined' ? window.location.search : '');

  const params = new URLSearchParams(search);
  if (params.get('published') === '1' || params.get('modo') === 'publicado') {
    return false;
  }

  const isStandalone =
    input?.isStandalone ??
    (typeof window !== 'undefined'
      ? Boolean(
          window.matchMedia?.('(display-mode: standalone)').matches ||
            window.matchMedia?.('(display-mode: fullscreen)').matches ||
            (window.navigator as Navigator & { standalone?: boolean })
              .standalone === true
        )
      : false);
  if (isStandalone) {
    return false;
  }

  const ua = (
    input?.userAgent ??
    (typeof navigator !== 'undefined' ? navigator.userAgent : '')
  ).toLowerCase();
  if (ua.includes('; wv)') || ua.includes('wv)')) {
    return false;
  }

  // URL pública/compartilhada do AI Studio (ais-pre-...) é SEMPRE app publicado
  if (host.startsWith('ais-pre-')) {
    return false;
  }

  // URL de edição do AI Studio (ais-dev-...) ou ambiente local de desenvolvimento
  if (
    host.startsWith('ais-dev-') ||
    host === 'localhost' ||
    host === '127.0.0.1'
  ) {
    return true;
  }

  return false;
}

export interface PortalHistoryState {
  btmLockedPortal?: string | null;
  guard?: boolean;
  lockedAt?: number;
}

/**
 * Limpa a entrada anterior do histórico (substituindo login/escolha de app pela rota do portal)
 * e empilha uma entrada de guarda para interceptar o botão Voltar físico/gesto do Android.
 */
export function lockPortalNavigationHistory(
  portalPath: string,
  portalId: string
): void {
  if (typeof window === 'undefined' || !window.history) return;
  try {
    const baseState: PortalHistoryState = {
      btmLockedPortal: portalId,
      guard: false,
      lockedAt: Date.now(),
    };
    const guardState: PortalHistoryState = {
      btmLockedPortal: portalId,
      guard: true,
      lockedAt: Date.now(),
    };
    window.history.replaceState(baseState, '', portalPath);
    window.history.pushState(guardState, '', portalPath);
  } catch {
    // Ignora caso o ambiente restrinja history.replaceState/pushState
  }
}

/**
 * Mantém o usuário travado na rota do portal após o botão Voltar do Android/navegador.
 */
export function reinforcePortalHistoryGuard(
  portalPath: string,
  portalId: string
): void {
  if (typeof window === 'undefined' || !window.history) return;
  try {
    const guardState: PortalHistoryState = {
      btmLockedPortal: portalId,
      guard: true,
      lockedAt: Date.now(),
    };
    window.history.pushState(guardState, '', portalPath);
  } catch {
    // Ignora restrições de histórico
  }
}

/**
 * Limpa o estado de bloqueio do histórico ao clicar explicitamente em Sair.
 */
export function resetPortalNavigationHistory(targetPath: string): void {
  if (typeof window === 'undefined' || !window.history) return;
  try {
    window.history.replaceState(
      { btmLockedPortal: null, guard: false },
      '',
      targetPath
    );
  } catch {
    // Ignora restrições de histórico
  }
}

let backendApiUnavailable = false;

export function isStaticHostingWithoutBackend(): boolean {
  if (typeof window === 'undefined') return false;
  const host = (window.location.hostname || '').toLowerCase();
  return (
    host === 'btmfood.com.br' ||
    host === 'www.btmfood.com.br' ||
    host.endsWith('.github.io')
  );
}

export function markBackendApiUnavailable(): void {
  backendApiUnavailable = true;
}

export function isBackendApiUnavailable(): boolean {
  return backendApiUnavailable || isStaticHostingWithoutBackend();
}


