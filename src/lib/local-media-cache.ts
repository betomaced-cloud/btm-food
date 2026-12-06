// Armazenamento local no dispositivo APENAS para mídias públicas não sensíveis
// (imagens de interface, ícones, banners e áudio de toque).
// Dados sigilosos (CPF, PIX, senhas, pedidos, chats, tokens) ficam SEMPRE exclusivamente na nuvem.

export const LOCAL_MEDIA_CACHE_NAME = 'btmfood-media-v18';

const NON_SENSITIVE_PUBLIC_MEDIA_URLS: readonly string[] = [
  '/assets/aistudio/btm_c_d0abfd2d.png?v=20261206d',
  '/assets/aistudio/btm_L_c3ae68a6.png?v=20261206c',
  '/assets/aistudio/Btm_entregas_d62a1e12.png?v=20261206b',
  '/assets/aistudio/ADM_a5ef7976.png?v=20261206b',
  '/assets/aistudio/Battletoad_c67d5289.mp3',
  '/icon-192.png?v=20261206d',
  '/icon-512.png?v=20261206d',
  '/pwa-entregador-192x192.png?v=20261206b',
  '/apple-touch-icon.png?v=20261206d',
  '/src/assets/images/btmfood_promo_combo_1795731802683.jpg',
  '/src/assets/images/btmfood_promo_pizza_1795731803698.jpg',
  '/src/assets/images/store_burger_hero_1795286544284.jpg',
  '/src/assets/images/store_pizza_hero_1795286544724.jpg',
  '/src/assets/images/store_acai_hero_1795286544887.jpg',
  '/src/assets/images/store_sushi_hero_1795286543973.jpg',
];

let warmScheduled = false;

/**
 * Pré-armazena mídias estáticas não sensíveis (imagens e áudio) no Cache Storage do aparelho
 * em segundo plano (idle), sem travar o carregamento inicial nem bloquear teclas/toques.
 */
export function warmNonSensitiveLocalMediaCache(): void {
  if (warmScheduled) return;
  if (typeof window === 'undefined' || !('caches' in window)) return;
  warmScheduled = true;

  const runWarm = async () => {
    try {
      const cache = await window.caches.open(LOCAL_MEDIA_CACHE_NAME);
      for (const url of NON_SENSITIVE_PUBLIC_MEDIA_URLS) {
        try {
          const existing = await cache.match(url);
          if (existing) continue;
          const res = await fetch(url, { cache: 'force-cache' });
          if (res && res.ok) {
            await cache.put(url, res);
          }
        } catch {
          // Ignora falha individual de rede sem afetar o app
        }
      }
    } catch {
      // Cache Storage indisponível (modo privado restrito)
    }
  };

  const ric = (
    window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number;
    }
  ).requestIdleCallback;

  if (typeof ric === 'function') {
    ric(() => {
      void runWarm();
    }, { timeout: 4000 });
  } else {
    window.setTimeout(() => {
      void runWarm();
    }, 2200);
  }
}
