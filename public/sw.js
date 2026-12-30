// BTMFood Unified PWA Service Worker — Offline Shell + Web Push Notifications (Cliente, Loja & Entregador)
const CACHE_NAME = 'btmfood-pwa-v10';

const APP_SHELL_URLS = [
  '/',
  '/cliente',
  '/entregador',
  '/icon-192.png',
  '/icon-512.png',
  '/pwa-entregador-192x192.png',
  '/pwa-entregador-512x512.png',
  '/assets/audios_btm/200m_direita.mp3',
  '/assets/audios_btm/200m_esquerda.mp3',
  '/assets/audios_btm/chegou_cliente.mp3',
  '/assets/audios_btm/chegou_loja.mp3',
  '/assets/audios_btm/entrega_feita.mp3',
  '/assets/audios_btm/errou_caminho.mp3',
  '/assets/audios_btm/ficou_online.mp3',
  '/assets/audios_btm/fim_turno.mp3',
  '/assets/audios_btm/nova_entrega.mp3',
  '/assets/audios_btm/radar.mp3',
  '/assets/audios_btm/retorno.mp3',
  '/assets/audios_btm/rotatoria.mp3',
  '/assets/audios_btm/saiu_entrega.mp3',
  '/assets/audios_btm/seguir_loja.mp3',
  '/assets/audios_btm/seguir_reto.mp3',
  '/assets/audios_btm/sem_entrega.mp3',
  '/assets/audios_btm/semaforo.mp3',
  '/assets/audios_btm/teste_lendario.mp3',
  '/assets/audios_btm/virar_direita.mp3',
  '/assets/audios_btm/virar_esquerda.mp3',
];

const DRIVER_URGENT_VIBRATE = [600, 200, 600, 200, 800, 200, 600];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL_URLS).catch(() => {}))
      .catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME && key.startsWith('btmfood-pwa-'))
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).catch(() => caches.match('/index.html').then((r) => r || caches.match('/')))
    );
    return;
  }

  // Network-first with cache fallback for JS/CSS bundles so published updates appear immediately
  if (url.pathname.endsWith('.js') || url.pathname.endsWith('.css') || url.pathname.endsWith('.mjs')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Cache-first with background refresh for immutable media/audio assets
  if (
    url.pathname.startsWith('/assets/') ||
    url.pathname.endsWith('.png') ||
    url.pathname.endsWith('.webp') ||
    url.pathname.endsWith('.jpg') ||
    url.pathname.endsWith('.svg') ||
    url.pathname.endsWith('.mp3')
  ) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const netFetch = fetch(req)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
            }
            return res;
          })
          .catch(() => cached);
        return cached || netFetch;
      })
    );
  }
});

const lojaInactivityTimers = new Map();

// Keepalive & explicit system notifications from App Entregador and App Loja
self.addEventListener('message', (event) => {
  const msg = event.data;
  if (!msg || typeof msg !== 'object') return;

  if (msg.type === 'KEEP_ALIVE') {
    if (event.ports && event.ports[0]) {
      try {
        event.ports[0].postMessage({ ok: true, ts: Date.now() });
      } catch {
        // ignore
      }
    }
    return;
  }

  if (msg.type === 'LOJA_INACTIVITY_CLEAR') {
    const key = String(msg.lojaId || '');
    const existingTimer = lojaInactivityTimers.get(key);
    if (existingTimer) {
      clearTimeout(existingTimer);
      lojaInactivityTimers.delete(key);
    }
    return;
  }

  if (msg.type === 'LOJA_INACTIVITY_SCHEDULE') {
    const key = String(msg.lojaId || '');
    const deadlineMs = Number(msg.deadlineMs || 0);
    const minutes = Math.max(1, Math.round(Number(msg.minutes || 15)));
    const lojaNome = String(msg.lojaNome || 'Sua loja');
    const existingTimer = lojaInactivityTimers.get(key);
    if (existingTimer) {
      clearTimeout(existingTimer);
      lojaInactivityTimers.delete(key);
    }
    if (!key || !Number.isFinite(deadlineMs) || deadlineMs <= Date.now()) {
      return;
    }
    const delayMs = Math.max(500, Math.min(deadlineMs - Date.now(), 6 * 60 * 60 * 1000));
    const timerId = setTimeout(() => {
      lojaInactivityTimers.delete(key);
      if (Date.now() + 1000 < deadlineMs) return;
      self.registration
        .showNotification('Loja fechada por inatividade · BTMFood', {
          body: `${lojaNome} foi fechada automaticamente após ${minutes} min sem atividade.`,
          icon: '/pwa-negocios-192x192.png',
          badge: '/pwa-negocios-192x192.png',
          tag: `btm-loja-inatividade-${key}`,
          renotify: true,
          requireInteraction: true,
          silent: false,
          vibrate: [400, 150, 400],
          data: {
            url: '/negocios',
            portal: 'LOJA',
            type: 'LOJA_INATIVIDADE_FECHADA',
          },
        })
        .catch(() => {});
    }, delayMs);
    lojaInactivityTimers.set(key, timerId);
    return;
  }

  if (msg.type === 'SHOW_DRIVER_ORDER_NOTIFICATION') {
    const title = msg.title || 'Novo pedido para entrega · BTMFood';
    const body = msg.body || 'Abra o app agora para aceitar ou recusar o pedido.';
    const pedidoId = msg.pedidoId ? String(msg.pedidoId) : '';
    const url = msg.url || (pedidoId ? `/entregador?pedido=${pedidoId}` : '/entregador');
    event.waitUntil(
      self.registration.showNotification(title, {
        body,
        icon: '/pwa-entregador-192x192.png',
        badge: '/pwa-entregador-192x192.png',
        tag: msg.tag || (pedidoId ? `btm-entregador-pedido-${pedidoId}` : 'btm-driver-ride-alert'),
        renotify: true,
        requireInteraction: true,
        silent: false,
        vibrate: DRIVER_URGENT_VIBRATE,
        actions: [{ action: 'open', title: 'Ver pedido' }],
        data: {
          url,
          pedidoId,
          portal: 'ENTREGADOR',
          type: 'ENTREGADOR_NOVO_PEDIDO',
        },
      })
    );
  }
});

// Web Push Notifications (works with screen off / app closed on Android & PWA)
self.addEventListener('push', (event) => {
  let data = {};
  try {
    if (event.data) {
      data = event.data.json();
    }
  } catch {
    try {
      data = { body: event.data ? event.data.text() : '' };
    } catch {
      data = {};
    }
  }

  const isDriverPush =
    data.portal === 'ENTREGADOR' ||
    data.type === 'ENTREGADOR_NOVO_PEDIDO' ||
    data.type === 'DRIVER_NEW_RIDE' ||
    Boolean(data.urgent);

  const title =
    data.title ||
    (isDriverPush ? 'Novo pedido para entrega · BTMFood' : 'BTMFood - Atualização do pedido');
  const body =
    data.body ||
    (isDriverPush
      ? 'Toque aqui para abrir e aceitar o pedido.'
      : 'Toque para acompanhar seu pedido em tempo real.');
  const targetUrl =
    data.url ||
    (isDriverPush
      ? data.pedidoId
        ? `/entregador?pedido=${data.pedidoId}`
        : '/entregador'
      : '/cliente');
  const tag =
    data.tag ||
    (isDriverPush
      ? `btm-entregador-${data.pedidoId || Date.now()}`
      : 'btmfood-notification');
  const icon =
    data.icon ||
    (isDriverPush ? '/pwa-entregador-192x192.png' : '/icon-192.png');
  const badge =
    data.badge ||
    (isDriverPush ? '/pwa-entregador-192x192.png' : '/icon-192.png');
  const vibrate = Array.isArray(data.vibrate)
    ? data.vibrate
    : isDriverPush
    ? DRIVER_URGENT_VIBRATE
    : [220, 100, 220];

  event.waitUntil(
    Promise.all([
      self.registration.showNotification(title, {
        body,
        icon,
        badge,
        tag,
        renotify: true,
        requireInteraction: true,
        silent: false,
        vibrate,
        actions: isDriverPush ? [{ action: 'open', title: 'Ver pedido' }] : undefined,
        data: {
          url: targetUrl,
          pedidoId: data.pedidoId || '',
          portal: isDriverPush ? 'ENTREGADOR' : data.portal || 'CLIENTE',
          type: data.type || 'GENERAL',
        },
      }),
      isDriverPush
        ? self.clients
            .matchAll({ type: 'window', includeUncontrolled: true })
            .then((clientsList) => {
              for (const client of clientsList) {
                try {
                  client.postMessage({
                    type: 'BTM_DRIVER_NEW_ORDER',
                    title,
                    body,
                    pedidoId: data.pedidoId || '',
                    url: targetUrl,
                  });
                } catch {
                  // ignore
                }
              }
            })
            .catch(() => {})
        : Promise.resolve(),
    ])
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const payload = event.notification.data || {};
  const isDriverNotif =
    payload.portal === 'ENTREGADOR' ||
    payload.type === 'ENTREGADOR_NOVO_PEDIDO' ||
    payload.type === 'DRIVER_NEW_RIDE' ||
    String(payload.url || '').includes('/entregador');

  const isLojaNotif =
    payload.portal === 'LOJA' ||
    payload.type === 'LOJA_INATIVIDADE_FECHADA' ||
    String(payload.url || '').includes('/negocios');

  const rawUrl =
    payload.url ||
    (isDriverNotif ? '/entregador' : isLojaNotif ? '/negocios' : '/cliente');
  const targetUrl = new URL(rawUrl, self.location.origin).href;

  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientsList) => {
        for (const client of clientsList) {
          const matchesPortal = isDriverNotif
            ? client.url.includes('/entregador')
            : isLojaNotif
            ? client.url.includes('/negocios')
            : client.url.includes('/cliente') ||
              client.url === `${self.location.origin}/`;

          if (matchesPortal && 'focus' in client) {
            client.postMessage({
              type: isDriverNotif ? 'BTM_DRIVER_NEW_ORDER' : 'BTM_NOTIFICATION_CLICK',
              url: targetUrl,
              pedidoId: payload.pedidoId || '',
              portal: isDriverNotif ? 'ENTREGADOR' : isLojaNotif ? 'LOJA' : 'CLIENTE',
            });
            return client.focus();
          }
        }
        if (self.clients.openWindow) {
          return self.clients.openWindow(targetUrl);
        }
        return undefined;
      })
  );
});
