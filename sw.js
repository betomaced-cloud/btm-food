// Service Worker sem cache — BTMFood nunca armazena dados ou arquivos em Cache Storage.
// Mantém apenas suporte a notificações push e limpa qualquer cache antigo automaticamente.

async function clearAllCaches() {
  try {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
  } catch {
    // ignore cache cleanup errors
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(clearAllCaches().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clearAllCaches().then(() => self.clients.claim()));
});

self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (event.data.type === 'CLEAR_ALL_CACHES') {
    event.waitUntil(clearAllCaches());
  }
});

// Background Push Notifications (sem armazenamento em cache)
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

// Sem interceptação de fetch para cache: todas as requisições vão direto para a rede.
