/* Firebase Cloud Messaging (FCM) background Service Worker for BTMFood PWA */
importScripts('https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyB16juzN8T-MWM29op4a4IXOsFQ3_ehzw',
  authDomain: 'btm21-a163c.firebaseapp.com',
  projectId: 'btm21-a163c',
  storageBucket: 'btm21-a163c.firebasestorage.app',
  messagingSenderId: '1082445863077',
  appId: '1:1082445863077:web:424942ccca63c9bb0b176c',
  measurementId: 'G-E7K8ZZ6V81',
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notif = (payload && payload.notification) || {};
  const data = (payload && payload.data) || {};

  const title = notif.title || data.title || 'BTMFood - Bora tá na Mesa!';
  const body =
    notif.body ||
    data.body ||
    'Você tem uma atualização do seu pedido no BTMFood.';
  const pedidoId = data.pedidoId ? String(data.pedidoId) : '';
  const targetUrl =
    data.url ||
    (pedidoId ? `/cliente?pedido=${encodeURIComponent(pedidoId)}` : '/cliente');

  self.registration.showNotification(title, {
    body,
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    vibrate: [200, 100, 200],
    requireInteraction: true,
    renotify: true,
    tag: data.tag || (pedidoId ? `btm-pedido-${pedidoId}` : `btm-fcm-${Date.now()}`),
    data: {
      url: targetUrl,
      pedidoId,
      type: data.type || 'FCM',
    },
  });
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
              if ('focus' in client) await client.focus();
              client.postMessage({
                type: 'BTM_OPEN_ORDER',
                pedidoId,
                url: resolvedUrl,
              });
              return;
            } catch {
              // fallback to openWindow
            }
          }
        }
        if (self.clients.openWindow) {
          return self.clients.openWindow(resolvedUrl);
        }
      })
  );
});
