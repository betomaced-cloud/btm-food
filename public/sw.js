const SHELL_CACHE = 'btmfood-shell-v29';
const MEDIA_CACHE = 'btmfood-media-v18';
const ACTIVE_CACHES = [SHELL_CACHE, MEDIA_CACHE];

const APP_SHELL_ASSETS = [
  '/',
  '/offline.html',
  '/manifest.json',
  '/manifest-cliente.json',
  '/manifest-entregador.json',
  '/manifest-adm.json',
  '/manifest-negocios.json',
  '/favicon.ico?v=20261206d',
  '/icon-192.png?v=20261206d',
  '/icon-512.png?v=20261206d',
  '/icon-maskable-192.png?v=20261206d',
  '/icon-maskable-512.png?v=20261206d',
  '/pwa-negocios-192x192.png?v=20261206c',
  '/pwa-negocios-512x512.png?v=20261206c',
  '/pwa-negocios-maskable-192x192.png?v=20261206c',
  '/pwa-negocios-maskable-512x512.png?v=20261206c',
  '/apple-touch-icon.png?v=20261206d',
];

// Mídias públicas não sensíveis armazenadas no dispositivo do usuário (imagens e áudio)
const STATIC_MEDIA_PRECACHE = [
  '/assets/aistudio/btm_c_d0abfd2d.png?v=20261206d',
  '/assets/aistudio/btm_L_c3ae68a6.png?v=20261206c',
  '/assets/aistudio/Btm_entregas_d62a1e12.png?v=20261206b',
  '/assets/aistudio/ADM_a5ef7976.png?v=20261206b',
  '/assets/aistudio/Battletoad_c67d5289.mp3',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(SHELL_CACHE).then((cache) =>
        Promise.all(
          APP_SHELL_ASSETS.map((url) =>
            cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
          )
        )
      ),
      caches.open(MEDIA_CACHE).then((cache) =>
        Promise.all(
          STATIC_MEDIA_PRECACHE.map((url) =>
            cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
          )
        )
      ),
    ]).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !ACTIVE_CACHES.includes(key))
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Background Push Notifications (Android PWA — works with app closed and screen off)
self.addEventListener('push', (event) => {
  let raw = {};
  try {
    raw = event.data ? event.data.json() : {};
  } catch {
    const fallbackText = event.data ? event.data.text() : '';
    raw = { title: 'BTMFood', body: fallbackText };
  }

  const fcmNotif = raw && typeof raw.notification === 'object' ? raw.notification : null;
  const dataObj = raw && typeof raw.data === 'object' ? raw.data : raw;

  const title =
    (fcmNotif && fcmNotif.title) ||
    dataObj.title ||
    raw.title ||
    'BTMFood - Bora tá na Mesa!';
  const body =
    (fcmNotif && fcmNotif.body) ||
    dataObj.body ||
    raw.body ||
    'Você tem uma atualização do seu pedido no BTMFood.';
  const pedidoId = dataObj.pedidoId || raw.pedidoId || '';
  const targetUrl =
    dataObj.url ||
    (raw.fcmOptions && raw.fcmOptions.link) ||
    (pedidoId ? `/cliente?pedido=${encodeURIComponent(String(pedidoId))}` : '/cliente');
  const tag =
    dataObj.tag ||
    raw.tag ||
    (pedidoId ? `btm-pedido-${pedidoId}` : `btm-push-${Date.now()}`);
  const type = dataObj.type || raw.type || 'GENERAL';

  event.waitUntil(
    Promise.all([
      self.registration.showNotification(title, {
        body,
        icon: '/icon-192.png',
        badge: '/icon-192.png',
        vibrate: [400, 150, 400, 150, 500],
        requireInteraction: true,
        renotify: true,
        silent: false,
        tag,
        data: {
          url: targetUrl,
          pedidoId: pedidoId ? String(pedidoId) : '',
          type,
        },
      }),
      self.clients
        .matchAll({ type: 'window', includeUncontrolled: true })
        .then((clientList) => {
          for (const client of clientList) {
            try {
              client.postMessage({
                type: 'BTM_PUSH_RECEIVED',
                title,
                body,
                pedidoId: pedidoId ? String(pedidoId) : '',
                url: targetUrl,
              });
            } catch {
              // ignore postMessage failure
            }
          }
        }),
    ])
  );
});

// Clicking a notification opens directly inside the order (/cliente?pedido=<id>) or /entregador
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  const data = (event.notification && event.notification.data) || {};
  const pedidoId = data.pedidoId ? String(data.pedidoId) : '';
  const rawUrl =
    typeof data.url === 'string' && data.url.trim()
      ? data.url.trim()
      : pedidoId
      ? `/cliente?pedido=${encodeURIComponent(pedidoId)}`
      : '/cliente';

  const resolvedUrl = new URL(rawUrl, self.location.origin).href;

  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then(async (clientList) => {
        for (const client of clientList) {
          if (client.url && client.url.startsWith(self.location.origin)) {
            try {
              if ('focus' in client) {
                await client.focus();
              }
              client.postMessage({
                type: 'BTM_OPEN_ORDER',
                pedidoId,
                url: resolvedUrl,
              });
              if ('navigate' in client) {
                const current = new URL(client.url);
                const target = new URL(resolvedUrl);
                if (pedidoId && !current.pathname.startsWith('/cliente')) {
                  await client.navigate(resolvedUrl);
                } else if (!pedidoId && target.pathname !== current.pathname) {
                  await client.navigate(resolvedUrl);
                }
              }
              return;
            } catch {
              // fallback to openWindow below
            }
          }
        }
        if (self.clients.openWindow) {
          return self.clients.openWindow(resolvedUrl);
        }
      })
  );
});

function fetchWithTimeout(request, timeoutMs) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('SW_TIMEOUT')), timeoutMs);
    fetch(request)
      .then((res) => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // SEGURANÇA: Dados sigilosos (/api/*) e /.well-known/* (Play Store Digital Asset Links) NUNCA ficam em cache no SW
  if (
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/.well-known/') ||
    url.pathname.startsWith('/@vite') ||
    url.pathname.startsWith('/@react-refresh') ||
    url.pathname.startsWith('/@id/') ||
    url.pathname.startsWith('/@fs/') ||
    url.pathname.startsWith('/node_modules')
  ) {
    return;
  }

  // Ignora módulos TypeScript/TSX em dev mode, mas PERMITE cachear imagens em /src/assets/images/
  if (url.pathname.startsWith('/src/') && !url.pathname.startsWith('/src/assets/')) {
    return;
  }

  // Navegação: rede com timeout curto (3.5s) para nunca travar no "Carregando...", com fallback imediato ao shell local
  if (request.mode === 'navigate') {
    event.respondWith(
      fetchWithTimeout(request, 3500)
        .then((response) => {
          if (response && response.ok && url.pathname === '/') {
            const copy = response.clone();
            caches
              .open(SHELL_CACHE)
              .then((cache) => cache.put('/', copy))
              .catch(() => {});
          }
          return response;
        })
        .catch(async () => {
          const cachedRoot = await caches.match('/');
          if (cachedRoot) return cachedRoot;
          const offlinePage = await caches.match('/offline.html');
          return offlinePage || Response.error();
        })
    );
    return;
  }

  // CACHE-FIRST no dispositivo para mídias não sensíveis (imagens, áudios, fontes)
  // Carrega instantaneamente da memória local sem depender de internet lenta
  if (/\.(jpg|jpeg|png|webp|gif|svg|ico|mp3|ogg|wav|woff2?)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response && response.ok) {
          cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      })
    );
    return;
  }

  // CACHE-FIRST para bundles versionados do Vite (/assets/*.js e /assets/*.css)
  if (
    url.pathname.startsWith('/assets/') &&
    /\.(js|css)$/i.test(url.pathname)
  ) {
    event.respondWith(
      caches.open(SHELL_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response && response.ok) {
          cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      })
    );
    return;
  }

  // Stale-while-revalidate leve para manifests e outros JSON estáticos públicos
  if (/\.(json|webmanifest)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(SHELL_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((response) => {
            if (response && response.ok) {
              cache.put(request, response.clone()).catch(() => {});
            }
            return response;
          })
          .catch(() => cached || Response.error());
        return cached || networkPromise;
      })
    );
  }
});
