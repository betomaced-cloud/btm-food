import { getFirebaseMessagingSafe } from './firebase.ts';

const DEVICE_ID_STORAGE_KEY = 'btm_push_device_id_v1';
const PUSH_ENABLED_STORAGE_KEY = 'btm_push_enabled_v1';
const PUSH_PROMPT_ANSWERED_KEY = 'btm_push_prompt_answered_v1';

export type PushPermissionState = 'granted' | 'denied' | 'default' | 'unsupported';

export function getOrCreatePushDeviceId(): string {
  try {
    const existing = window.localStorage.getItem(DEVICE_ID_STORAGE_KEY);
    if (existing && existing.trim().length >= 8) return existing.trim();
    const randomPart =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    const created = `btm-dev-${randomPart}`;
    window.localStorage.setItem(DEVICE_ID_STORAGE_KEY, created);
    return created;
  } catch {
    return `btm-dev-${Date.now().toString(36)}`;
  }
}

export function getPushPermissionState(): PushPermissionState {
  if (
    typeof window === 'undefined' ||
    !('Notification' in window) ||
    !('serviceWorker' in navigator)
  ) {
    return 'unsupported';
  }
  return Notification.permission;
}

export function isLocalPushEnabled(): boolean {
  try {
    const perm = getPushPermissionState();
    if (perm !== 'granted') return false;
    return window.localStorage.getItem(PUSH_ENABLED_STORAGE_KEY) !== 'false';
  } catch {
    return false;
  }
}

export function setLocalPushEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(
      PUSH_ENABLED_STORAGE_KEY,
      enabled ? 'true' : 'false'
    );
  } catch {
    // ignore
  }
}

export function markPushPromptAnswered(): void {
  try {
    window.localStorage.setItem(PUSH_PROMPT_ANSWERED_KEY, '1');
  } catch {
    // ignore
  }
}

export function shouldShowFirstVisitPushPrompt(): boolean {
  try {
    const perm = getPushPermissionState();
    if (perm !== 'default') return false;
    return window.localStorage.getItem(PUSH_PROMPT_ANSWERED_KEY) !== '1';
  } catch {
    return false;
  }
}

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i += 1) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

function buildAuthHeaders(bearerToken?: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (bearerToken && bearerToken.trim()) {
    headers.Authorization = `Bearer ${bearerToken.trim()}`;
  }
  return headers;
}

async function getReadyServiceWorkerRegistration(): Promise<ServiceWorkerRegistration | null> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return null;
  }
  try {
    let reg = await navigator.serviceWorker.getRegistration('/');
    if (!reg) {
      reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' });
    }
    const ready = await Promise.race([
      navigator.serviceWorker.ready,
      new Promise<ServiceWorkerRegistration | null>((resolve) =>
        window.setTimeout(() => resolve(reg ?? null), 4000)
      ),
    ]);
    return ready || reg;
  } catch {
    return null;
  }
}

type OptionalApiFetch = <T>(url: string, options?: RequestInit) => Promise<T>;

export async function enableClientPushNotifications(options?: {
  requestPermission?: boolean;
  bearerToken?: string | null;
  apiFetch?: OptionalApiFetch;
}): Promise<{
  ok: boolean;
  permission: PushPermissionState;
  error?: string;
}> {
  const permBefore = getPushPermissionState();
  if (permBefore === 'unsupported') {
    return {
      ok: false,
      permission: 'unsupported',
      error: 'Seu navegador não suporta notificações push.',
    };
  }

  let permission: PushPermissionState = permBefore;
  if (permission === 'default' && options?.requestPermission !== false) {
    try {
      permission = await Notification.requestPermission();
    } catch {
      permission = Notification.permission;
    }
  }

  markPushPromptAnswered();

  if (permission !== 'granted') {
    setLocalPushEnabled(false);
    return {
      ok: false,
      permission,
      error:
        permission === 'denied'
          ? 'As notificações estão bloqueadas nas configurações do navegador.'
          : 'Permissão de notificações não concedida.',
    };
  }

  const deviceId = getOrCreatePushDeviceId();
  let webPushPublicKey = '';
  let fcmVapidKey = String(
    (import.meta as unknown as { env?: Record<string, string> }).env
      ?.VITE_FIREBASE_VAPID_KEY ?? ''
  ).trim();

  try {
    const cfgRes = await fetch('/api/push/config', {
      credentials: 'include',
      cache: 'no-store',
    });
    if (cfgRes.ok) {
      const cfg = (await cfgRes.json()) as {
        webPushPublicKey?: string;
        fcmVapidKey?: string;
      };
      webPushPublicKey = String(cfg.webPushPublicKey ?? '').trim();
      if (!fcmVapidKey && cfg.fcmVapidKey) {
        fcmVapidKey = String(cfg.fcmVapidKey).trim();
      }
    }
  } catch {
    // continue with best effort
  }

  const registration = await getReadyServiceWorkerRegistration();
  let webPushSubscriptionJson: Record<string, unknown> | null = null;
  let fcmToken: string | null = null;

  // 1) Standard Web Push subscription via Service Worker (works on Android PWA with screen off)
  if (registration && 'pushManager' in registration && webPushPublicKey) {
    try {
      let existingSub = await registration.pushManager.getSubscription();
      if (!existingSub) {
        existingSub = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(webPushPublicKey) as BufferSource,
        });
      }
      if (existingSub) {
        webPushSubscriptionJson = existingSub.toJSON() as Record<string, unknown>;
      }
    } catch {
      // ignore and try FCM below
    }
  }

  // 2) Firebase Cloud Messaging (FCM) token when supported
  if (registration) {
    try {
      const messaging = await getFirebaseMessagingSafe();
      if (messaging) {
        const { getToken } = await import('firebase/messaging');
        const token = await getToken(messaging, {
          ...(fcmVapidKey ? { vapidKey: fcmVapidKey } : {}),
          serviceWorkerRegistration: registration,
        });
        if (token && token.trim()) {
          fcmToken = token.trim();
        }
      }
    } catch {
      // FCM VAPID may be optional when Web Push subscription succeeded
    }
  }

  setLocalPushEnabled(true);

  const subscribeBody = JSON.stringify({
    deviceId,
    enabled: true,
    fcmToken,
    webPushSubscription: webPushSubscriptionJson,
  });

  try {
    if (options?.apiFetch) {
      await options.apiFetch('/api/push/subscribe', {
        method: 'POST',
        body: subscribeBody,
      });
    } else {
      await fetch('/api/push/subscribe', {
        method: 'POST',
        credentials: 'include',
        headers: buildAuthHeaders(options?.bearerToken),
        body: subscribeBody,
      });
    }
  } catch {
    // non-fatal; preference stays locally enabled
  }

  return { ok: true, permission: 'granted' };
}

export async function disableClientPushNotifications(options?: {
  bearerToken?: string | null;
  apiFetch?: OptionalApiFetch;
}): Promise<{ ok: boolean }> {
  const deviceId = getOrCreatePushDeviceId();
  setLocalPushEnabled(false);

  try {
    const registration = await getReadyServiceWorkerRegistration();
    if (registration && 'pushManager' in registration) {
      const existingSub = await registration.pushManager.getSubscription();
      if (existingSub) {
        await existingSub.unsubscribe().catch(() => {});
      }
    }
  } catch {
    // ignore
  }

  const prefBody = JSON.stringify({
    deviceId,
    enabled: false,
  });

  try {
    if (options?.apiFetch) {
      await options.apiFetch('/api/push/preference', {
        method: 'POST',
        body: prefBody,
      });
    } else {
      await fetch('/api/push/preference', {
        method: 'POST',
        credentials: 'include',
        headers: buildAuthHeaders(options?.bearerToken),
        body: prefBody,
      });
    }
  } catch {
    // non-fatal
  }

  return { ok: true };
}

export async function syncPushSubscriptionIfAllowed(options?: {
  bearerToken?: string | null;
  apiFetch?: OptionalApiFetch;
}): Promise<void> {
  if (!isLocalPushEnabled()) return;
  await enableClientPushNotifications({
    requestPermission: false,
    bearerToken: options?.bearerToken,
    apiFetch: options?.apiFetch,
  }).catch(() => {});
}

export async function fetchServerPushPreference(options?: {
  bearerToken?: string | null;
  apiFetch?: OptionalApiFetch;
}): Promise<{ enabled: boolean; hasSubscription: boolean } | null> {
  try {
    const deviceId = getOrCreatePushDeviceId();
    const url = `/api/push/preference?deviceId=${encodeURIComponent(deviceId)}`;
    if (options?.apiFetch) {
      return await options.apiFetch<{
        enabled: boolean;
        hasSubscription: boolean;
      }>(url, { method: 'GET' });
    }
    const res = await fetch(url, {
      credentials: 'include',
      headers: buildAuthHeaders(options?.bearerToken),
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return (await res.json()) as { enabled: boolean; hasSubscription: boolean };
  } catch {
    return null;
  }
}

export function subscribeForegroundPushMessages(
  onMessageReceived: (payload: {
    title: string;
    body: string;
    pedidoId?: string;
    url?: string;
  }) => void
): () => void {
  let unsubscribeFcm: (() => void) | null = null;
  let cancelled = false;

  void (async () => {
    try {
      const messaging = await getFirebaseMessagingSafe();
      if (!messaging || cancelled) return;
      const { onMessage } = await import('firebase/messaging');
      unsubscribeFcm = onMessage(messaging, (payload) => {
        const title =
          payload.notification?.title ||
          payload.data?.title ||
          'BTMFood - Bora tá na Mesa!';
        const body =
          payload.notification?.body ||
          payload.data?.body ||
          'Você tem uma atualização no BTMFood.';
        const pedidoId = payload.data?.pedidoId || '';
        const url =
          payload.data?.url ||
          (pedidoId ? `/cliente?pedido=${pedidoId}` : '/cliente');

        if (isLocalPushEnabled() && 'serviceWorker' in navigator) {
          navigator.serviceWorker.ready
            .then((reg) =>
              reg.showNotification(title, {
                body,
                icon: '/pwa-192x192.png',
                badge: '/pwa-192x192.png',
                tag: pedidoId ? `btm-pedido-${pedidoId}` : `btm-fg-${Date.now()}`,
                data: { url, pedidoId },
              })
            )
            .catch(() => {});
        }
        onMessageReceived({ title, body, pedidoId, url });
      });
    } catch {
      // ignore if FCM foreground unsupported
    }
  })();

  const handleSwMessage = (event: MessageEvent) => {
    const data = event.data as {
      type?: string;
      title?: string;
      body?: string;
      pedidoId?: string;
      url?: string;
    } | null;
    if (data?.type === 'BTM_PUSH_RECEIVED') {
      onMessageReceived({
        title: data.title || 'BTMFood',
        body: data.body || '',
        pedidoId: data.pedidoId || '',
        url: data.url || '/cliente',
      });
    }
  };

  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', handleSwMessage);
  }

  return () => {
    cancelled = true;
    if (unsubscribeFcm) unsubscribeFcm();
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.removeEventListener('message', handleSwMessage);
    }
  };
}
