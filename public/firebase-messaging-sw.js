/* eslint-disable no-undef */
// Firebase Cloud Messaging Background Service Worker — BTMFood (Cliente & Entregador)
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

const DRIVER_URGENT_VIBRATE = [600, 200, 600, 200, 800, 200, 600];

try {
  const params = new URL(self.location.href).searchParams;
  const firebaseConfig = {
    apiKey: params.get('apiKey') || '',
    authDomain: params.get('authDomain') || '',
    projectId: params.get('projectId') || '',
    storageBucket: params.get('storageBucket') || '',
    messagingSenderId: params.get('messagingSenderId') || '',
    appId: params.get('appId') || '',
  };

  if (firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.messagingSenderId) {
    firebase.initializeApp(firebaseConfig);
    const messaging = firebase.messaging();

    messaging.onBackgroundMessage((payload) => {
      const data = payload.data || {};
      const notif = payload.notification || {};
      const isDriverPush =
        data.portal === 'ENTREGADOR' ||
        data.type === 'ENTREGADOR_NOVO_PEDIDO' ||
        data.type === 'DRIVER_NEW_RIDE' ||
        data.urgent === 'true';

      const title =
        notif.title ||
        data.title ||
        (isDriverPush ? 'Novo pedido para entrega · BTMFood' : 'BTMFood');
      const body =
        notif.body ||
        data.body ||
        (isDriverPush
          ? 'Toque para abrir e aceitar o pedido.'
          : 'Você tem uma atualização no BTMFood.');
      const url =
        data.url ||
        (isDriverPush
          ? data.pedidoId
            ? `/entregador?pedido=${data.pedidoId}`
            : '/entregador'
          : '/cliente');

      self.registration.showNotification(title, {
        body,
        icon: isDriverPush ? '/pwa-entregador-192x192.png' : '/icon-192.png',
        badge: isDriverPush ? '/pwa-entregador-192x192.png' : '/icon-192.png',
        tag:
          data.tag ||
          (isDriverPush
            ? `btm-entregador-${data.pedidoId || Date.now()}`
            : 'btmfood-fcm'),
        renotify: true,
        requireInteraction: true,
        silent: false,
        vibrate: isDriverPush ? DRIVER_URGENT_VIBRATE : [200, 100, 200],
        actions: isDriverPush ? [{ action: 'open', title: 'Ver pedido' }] : undefined,
        data: {
          url,
          pedidoId: data.pedidoId || '',
          portal: isDriverPush ? 'ENTREGADOR' : data.portal || 'CLIENTE',
          type: data.type || 'FCM',
        },
      });

      if (isDriverPush) {
        self.clients
          .matchAll({ type: 'window', includeUncontrolled: true })
          .then((clientsList) => {
            for (const client of clientsList) {
              try {
                client.postMessage({
                  type: 'BTM_DRIVER_NEW_ORDER',
                  title,
                  body,
                  pedidoId: data.pedidoId || '',
                  url,
                });
              } catch {
                // ignore
              }
            }
          })
          .catch(() => {});
      }
    });
  }
} catch {
  // Ignore invalid init params
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  const isDriverNotif =
    data.portal === 'ENTREGADOR' ||
    data.type === 'ENTREGADOR_NOVO_PEDIDO' ||
    data.type === 'DRIVER_NEW_RIDE' ||
    String(data.url || '').includes('/entregador');
  const targetUrl = new URL(
    data.url || (isDriverNotif ? '/entregador' : '/cliente'),
    self.location.origin
  ).href;

  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientsList) => {
        for (const client of clientsList) {
          const matchesPortal = isDriverNotif
            ? client.url.includes('/entregador')
            : client.url.includes('/cliente') ||
              client.url === `${self.location.origin}/`;

          if (matchesPortal && 'focus' in client) {
            client.postMessage({
              type: isDriverNotif ? 'BTM_DRIVER_NEW_ORDER' : 'BTM_NOTIFICATION_CLICK',
              url: targetUrl,
              pedidoId: data.pedidoId || '',
              portal: isDriverNotif ? 'ENTREGADOR' : 'CLIENTE',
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
