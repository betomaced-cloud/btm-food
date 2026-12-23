import { createRequire } from 'node:module';
import type webpushModule from 'web-push';
import { eq } from 'drizzle-orm';
import { db } from '../db/index.ts';
import { configuracoes, lojas, notificacoes } from '../db/schema.ts';
import { adminMessaging } from './firebase-admin.ts';

const require = createRequire(import.meta.url);
const webpush = require('web-push') as typeof webpushModule;

const VAPID_CONFIG_KEY = 'btm_webpush_vapid_v1';
const SUBSCRIPTIONS_CONFIG_KEY = 'btm_push_subscriptions_v1';

export interface WebPushSubData {
  endpoint: string;
  expirationTime?: number | null;
  keys: {
    p256dh: string;
    auth: string;
  };
}

export interface StoredPushSubscription {
  deviceId: string;
  portal?: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
  clienteId: number | null;
  entregadorId?: number | null;
  enabled: boolean;
  fcmToken?: string | null;
  webPushSubscription?: WebPushSubData | null;
  userAgent?: string;
  updatedAt: string;
}

interface StoredVapidKeys {
  publicKey: string;
  privateKey: string;
  subject: string;
}

let cachedVapid: StoredVapidKeys | null = null;
const recentEventDedupe = new Map<string, number>();

function cleanupEventDedupe() {
  const now = Date.now();
  for (const [k, ts] of recentEventDedupe.entries()) {
    if (now - ts > 60_000) recentEventDedupe.delete(k);
  }
}

async function readConfigJson<T>(chave: string, fallback: T): Promise<T> {
  try {
    const [row] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, chave))
      .limit(1);
    if (!row?.valor) return fallback;
    return JSON.parse(row.valor) as T;
  } catch {
    return fallback;
  }
}

async function writeConfigJson(
  chave: string,
  value: unknown,
  _descricao?: string
): Promise<void> {
  const serialized = JSON.stringify(value);
  await db
    .insert(configuracoes)
    .values({
      chave,
      valor: serialized,
    })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: {
        valor: serialized,
        updatedAt: new Date(),
      },
    });
}

async function ensureVapidKeys(): Promise<StoredVapidKeys> {
  const envPublic = String(process.env.VAPID_PUBLIC_KEY ?? '').trim();
  const envPrivate = String(process.env.VAPID_PRIVATE_KEY ?? '').trim();
  const envSubject =
    String(process.env.VAPID_SUBJECT ?? '').trim() ||
    'mailto:btmfoodcaparao@gmail.com';

  if (envPublic && envPrivate) {
    try {
      webpush.setVapidDetails(envSubject, envPublic, envPrivate);
      const keys: StoredVapidKeys = {
        publicKey: envPublic,
        privateKey: envPrivate,
        subject: envSubject,
      };
      cachedVapid = keys;
      return keys;
    } catch {
      // Invalid env VAPID key format — fall through to DB or freshly generated valid keys
    }
  }

  if (cachedVapid) {
    try {
      webpush.setVapidDetails(
        cachedVapid.subject,
        cachedVapid.publicKey,
        cachedVapid.privateKey
      );
      return cachedVapid;
    } catch {
      cachedVapid = null;
    }
  }

  const stored = await readConfigJson<StoredVapidKeys | null>(
    VAPID_CONFIG_KEY,
    null
  );
  if (stored?.publicKey && stored?.privateKey) {
    const subject = stored.subject || envSubject;
    try {
      webpush.setVapidDetails(subject, stored.publicKey, stored.privateKey);
      const keys: StoredVapidKeys = {
        publicKey: stored.publicKey,
        privateKey: stored.privateKey,
        subject,
      };
      cachedVapid = keys;
      return keys;
    } catch {
      // Stored VAPID key invalid — regenerate cleanly below
    }
  }

  const generated = webpush.generateVAPIDKeys();
  const created: StoredVapidKeys = {
    publicKey: generated.publicKey,
    privateKey: generated.privateKey,
    subject: envSubject,
  };
  await writeConfigJson(
    VAPID_CONFIG_KEY,
    created,
    'Chaves VAPID para Web Push PWA do BTMFood'
  ).catch(() => {});
  webpush.setVapidDetails(created.subject, created.publicKey, created.privateKey);
  cachedVapid = created;
  return created;
}

let memorySubscriptionsCache: StoredPushSubscription[] = [];

async function loadSubscriptions(): Promise<StoredPushSubscription[]> {
  const list = await readConfigJson<StoredPushSubscription[]>(
    SUBSCRIPTIONS_CONFIG_KEY,
    []
  );
  if (Array.isArray(list) && list.length > 0) {
    memorySubscriptionsCache = list;
    return list;
  }
  return memorySubscriptionsCache;
}

async function saveSubscriptions(
  list: StoredPushSubscription[]
): Promise<void> {
  // Keep up to 1500 most recent subscriptions
  const trimmed = list
    .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
    .slice(0, 1500);
  memorySubscriptionsCache = trimmed;
  await writeConfigJson(
    SUBSCRIPTIONS_CONFIG_KEY,
    trimmed,
    'Assinaturas Push (FCM + Web Push PWA) dos usuários BTMFood'
  ).catch(() => {});
}

export async function getPublicPushConfig(): Promise<{
  webPushPublicKey: string;
  fcmVapidKey: string;
}> {
  const vapid = await ensureVapidKeys();
  const fcmVapidKey = String(
    process.env.VITE_FIREBASE_VAPID_KEY ?? process.env.FIREBASE_VAPID_KEY ?? ''
  ).trim();
  return {
    webPushPublicKey: vapid.publicKey,
    fcmVapidKey,
  };
}

export async function upsertPushSubscription(input: {
  deviceId: string;
  portal?: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
  clienteId?: number | null;
  entregadorId?: number | null;
  enabled?: boolean;
  fcmToken?: string | null;
  webPushSubscription?: WebPushSubData | null;
  userAgent?: string;
}): Promise<StoredPushSubscription> {
  const cleanDeviceId = String(input.deviceId || '').trim().slice(0, 140);
  if (!cleanDeviceId) {
    throw new Error('Identificador do dispositivo inválido.');
  }

  const cleanFcm =
    typeof input.fcmToken === 'string' && input.fcmToken.trim().length > 10
      ? input.fcmToken.trim()
      : undefined;

  const validWebPush =
    input.webPushSubscription &&
    typeof input.webPushSubscription.endpoint === 'string' &&
    input.webPushSubscription.endpoint.startsWith('https://') &&
    input.webPushSubscription.keys?.p256dh &&
    input.webPushSubscription.keys?.auth
      ? {
          endpoint: input.webPushSubscription.endpoint,
          expirationTime: input.webPushSubscription.expirationTime ?? null,
          keys: {
            p256dh: String(input.webPushSubscription.keys.p256dh),
            auth: String(input.webPushSubscription.keys.auth),
          },
        }
      : undefined;

  const list = await loadSubscriptions();
  const idx = list.findIndex(
    (s) =>
      s.deviceId === cleanDeviceId ||
      (validWebPush &&
        s.webPushSubscription?.endpoint === validWebPush.endpoint) ||
      (cleanFcm && s.fcmToken === cleanFcm)
  );

  const prev = idx >= 0 ? list[idx] : null;
  const resolvedPortal =
    input.portal ??
    (input.entregadorId ? 'ENTREGADOR' : undefined) ??
    prev?.portal ??
    'CLIENTE';
  const nextRecord: StoredPushSubscription = {
    deviceId: cleanDeviceId,
    portal: resolvedPortal,
    clienteId:
      input.clienteId !== undefined && input.clienteId !== null
        ? Number(input.clienteId)
        : prev?.clienteId ?? null,
    entregadorId:
      input.entregadorId !== undefined && input.entregadorId !== null
        ? Number(input.entregadorId)
        : prev?.entregadorId ?? null,
    enabled:
      typeof input.enabled === 'boolean'
        ? input.enabled
        : prev?.enabled ?? true,
    fcmToken: cleanFcm !== undefined ? cleanFcm : prev?.fcmToken ?? null,
    webPushSubscription:
      validWebPush !== undefined
        ? validWebPush
        : prev?.webPushSubscription ?? null,
    userAgent:
      typeof input.userAgent === 'string'
        ? input.userAgent.slice(0, 180)
        : prev?.userAgent,
    updatedAt: new Date().toISOString(),
  };

  if (idx >= 0) {
    list[idx] = nextRecord;
  } else {
    list.push(nextRecord);
  }

  await saveSubscriptions(list);
  return nextRecord;
}

export async function setPushPreference(input: {
  deviceId?: string | null;
  clienteId?: number | null;
  enabled: boolean;
}): Promise<{ enabled: boolean; updatedCount: number }> {
  const cleanDeviceId = String(input.deviceId || '').trim();
  const cleanClienteId =
    input.clienteId !== undefined && input.clienteId !== null
      ? Number(input.clienteId)
      : null;

  const list = await loadSubscriptions();
  let updatedCount = 0;
  const nowIso = new Date().toISOString();

  for (let i = 0; i < list.length; i += 1) {
    const item = list[i];
    const matchesDevice = cleanDeviceId && item.deviceId === cleanDeviceId;
    const matchesCliente =
      cleanClienteId !== null && item.clienteId === cleanClienteId;
    if (matchesDevice || matchesCliente) {
      list[i] = {
        ...item,
        clienteId:
          cleanClienteId !== null ? cleanClienteId : item.clienteId ?? null,
        enabled: input.enabled,
        updatedAt: nowIso,
      };
      updatedCount += 1;
    }
  }

  if (updatedCount === 0 && (cleanDeviceId || cleanClienteId !== null)) {
    list.push({
      deviceId: cleanDeviceId || `cliente-${cleanClienteId}`,
      clienteId: cleanClienteId,
      enabled: input.enabled,
      fcmToken: null,
      webPushSubscription: null,
      updatedAt: nowIso,
    });
    updatedCount = 1;
  }

  await saveSubscriptions(list);
  return { enabled: input.enabled, updatedCount };
}

export async function getPushPreference(input: {
  deviceId?: string | null;
  clienteId?: number | null;
}): Promise<{ enabled: boolean; hasSubscription: boolean }> {
  const cleanDeviceId = String(input.deviceId || '').trim();
  const cleanClienteId =
    input.clienteId !== undefined && input.clienteId !== null
      ? Number(input.clienteId)
      : null;

  const list = await loadSubscriptions();
  const matched = list.filter(
    (s) =>
      (cleanDeviceId && s.deviceId === cleanDeviceId) ||
      (cleanClienteId !== null && s.clienteId === cleanClienteId)
  );
  if (matched.length === 0) {
    return { enabled: false, hasSubscription: false };
  }
  const hasSubscription = matched.some(
    (s) => Boolean(s.fcmToken) || Boolean(s.webPushSubscription?.endpoint)
  );
  const enabled = matched.some((s) => s.enabled);
  return { enabled, hasSubscription };
}

export async function sendPushNotificationToSubscribers(params: {
  clienteIds?: number[] | null;
  entregadorIds?: number[] | null;
  broadcastAllClientes?: boolean;
  broadcastAllEntregadores?: boolean;
  portal?: 'CLIENTE' | 'ENTREGADOR';
  urgent?: boolean;
  title: string;
  body: string;
  url: string;
  pedidoId?: number | null;
  tag?: string;
  type: string;
}): Promise<{ sent: number; failed: number }> {
  const list = await loadSubscriptions();
  if (list.length === 0) return { sent: 0, failed: 0 };

  const targetIds = Array.isArray(params.clienteIds)
    ? new Set(params.clienteIds.map((id) => Number(id)).filter((id) => id > 0))
    : null;
  const targetDriverIds = Array.isArray(params.entregadorIds)
    ? new Set(params.entregadorIds.map((id) => Number(id)).filter((id) => id > 0))
    : null;

  const recipients = list.filter((sub) => {
    if (!sub.enabled) return false;
    if (!sub.fcmToken && !sub.webPushSubscription?.endpoint) return false;
    if (params.broadcastAllEntregadores) {
      return sub.portal === 'ENTREGADOR' || Boolean(sub.entregadorId);
    }
    if (targetDriverIds && targetDriverIds.size > 0) {
      return (
        sub.entregadorId !== undefined &&
        sub.entregadorId !== null &&
        targetDriverIds.has(Number(sub.entregadorId))
      );
    }
    if (params.broadcastAllClientes) {
      return !sub.portal || sub.portal === 'CLIENTE';
    }
    if (targetIds && targetIds.size > 0) {
      return sub.clienteId !== null && targetIds.has(Number(sub.clienteId));
    }
    return false;
  });

  if (recipients.length === 0) return { sent: 0, failed: 0 };

  await ensureVapidKeys();

  const isDriverPush = params.portal === 'ENTREGADOR' || Boolean(params.urgent);
  const payload = {
    title: params.title,
    body: params.body,
    url: params.url,
    pedidoId: params.pedidoId ? String(params.pedidoId) : '',
    tag: params.tag || `btm-${params.type.toLowerCase()}`,
    type: params.type,
    portal: isDriverPush ? 'ENTREGADOR' : 'CLIENTE',
    urgent: isDriverPush,
    vibrate: isDriverPush ? [600, 200, 600, 200, 800, 200, 600] : [220, 100, 220],
    icon: isDriverPush ? '/pwa-entregador-192x192.png' : '/icon-192.png',
    badge: isDriverPush ? '/pwa-entregador-192x192.png' : '/icon-192.png',
  };

  let sent = 0;
  let failed = 0;
  let listMutated = false;

  await Promise.all(
    recipients.map(async (sub) => {
      let delivered = false;

      // 1) Try Firebase Cloud Messaging (FCM) when token is registered
      if (sub.fcmToken) {
        try {
          await adminMessaging.send({
            token: sub.fcmToken,
            notification: {
              title: payload.title,
              body: payload.body,
            },
            data: {
              title: payload.title,
              body: payload.body,
              url: payload.url,
              pedidoId: payload.pedidoId,
              tag: payload.tag,
              type: payload.type,
              portal: payload.portal,
              urgent: isDriverPush ? 'true' : 'false',
            },
            android: isDriverPush
              ? {
                  priority: 'high',
                  ttl: 120 * 1000,
                  notification: {
                    sound: 'default',
                    priority: 'max',
                    defaultVibrateTimings: false,
                    vibrateTimingsMillis: [600, 200, 600, 200, 800],
                  },
                }
              : undefined,
            webpush: {
              headers: {
                Urgency: 'high',
                TTL: isDriverPush ? '120' : '86400',
              },
              notification: {
                title: payload.title,
                body: payload.body,
                icon: payload.icon,
                badge: payload.badge,
                tag: payload.tag,
                requireInteraction: true,
                renotify: true,
                silent: false,
              },
              fcmOptions: {
                link: payload.url,
              },
            },
          });
          delivered = true;
        } catch (err: unknown) {
          const code =
            typeof err === 'object' && err !== null && 'code' in err
              ? String((err as { code?: unknown }).code ?? '')
              : '';
          if (
            code.includes('registration-token-not-registered') ||
            code.includes('invalid-registration-token')
          ) {
            sub.fcmToken = null;
            listMutated = true;
          }
        }
      }

      // 2) Standard Web Push via VAPID (works on Android PWA even with screen off / app closed)
      if (!delivered && sub.webPushSubscription?.endpoint) {
        try {
          await webpush.sendNotification(
            sub.webPushSubscription,
            JSON.stringify(payload),
            {
              TTL: isDriverPush ? 120 : 86400,
              urgency: 'high',
            }
          );
          delivered = true;
        } catch (err: unknown) {
          const statusCode =
            typeof err === 'object' && err !== null && 'statusCode' in err
              ? Number((err as { statusCode?: unknown }).statusCode)
              : 0;
          if (statusCode === 404 || statusCode === 410) {
            sub.webPushSubscription = null;
            listMutated = true;
          }
        }
      }

      if (delivered) {
        sent += 1;
      } else {
        failed += 1;
      }
    })
  );

  if (listMutated) {
    const cleaned = list.filter(
      (s) => Boolean(s.fcmToken) || Boolean(s.webPushSubscription?.endpoint) || !s.enabled
    );
    await saveSubscriptions(cleaned).catch(() => {});
  }

  return { sent, failed };
}

export async function notifyClientePedidoEvent(
  event: 'NOVO' | 'ACEITO' | 'EM_ENTREGA' | 'CHEGOU' | 'ENTREGUE',
  pedido: {
    id: number;
    clienteId?: number | null;
    lojaId?: number | null;
    lojaNome?: string | null;
  }
): Promise<void> {
  if (!pedido?.id || !pedido?.clienteId) return;

  cleanupEventDedupe();
  const dedupeKey = `${pedido.id}:${event}`;
  if (recentEventDedupe.has(dedupeKey)) return;
  recentEventDedupe.set(dedupeKey, Date.now());

  let lojaNome = String(pedido.lojaNome ?? '').trim();
  if (!lojaNome && pedido.lojaId) {
    try {
      const [loja] = await db
        .select({ nome: lojas.nome })
        .from(lojas)
        .where(eq(lojas.id, pedido.lojaId))
        .limit(1);
      if (loja?.nome) lojaNome = loja.nome;
    } catch {
      // ignore lookup error
    }
  }
  const storeLabel = lojaNome || 'a loja';

  let title = '';
  let body = '';
  if (event === 'NOVO') {
    title = `Novo pedido #${pedido.id} enviado!`;
    body = `Seu pedido em ${storeLabel} foi recebido. Acompanhe o status em tempo real.`;
  } else if (event === 'ACEITO') {
    title = `Pedido #${pedido.id} aceito!`;
    body = `${storeLabel} aceitou seu pedido e começou o preparo.`;
  } else if (event === 'EM_ENTREGA') {
    title = `Pedido #${pedido.id} saiu para entrega!`;
    body = `Seu pedido de ${storeLabel} está a caminho do seu endereço.`;
  } else if (event === 'CHEGOU') {
    title = `Seu pedido #${pedido.id} chegou!`;
    body = `O entregador chegou no seu endereço com seu pedido de ${storeLabel}.`;
  } else {
    title = `Pedido #${pedido.id} entregue!`;
    body = `Seu pedido de ${storeLabel} foi entregue. Bom apetite!`;
  }

  // Create in-app notification so the red bell badge updates immediately
  try {
    await db.insert(notificacoes).values({
      portal: 'CLIENTE',
      targetId: Number(pedido.clienteId),
      cidade: '',
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      titulo: title,
      mensagem: body,
      lida: false,
    });
  } catch {
    // non-fatal
  }

  // Send real background push (FCM + Web Push)
  try {
    await sendPushNotificationToSubscribers({
      clienteIds: [Number(pedido.clienteId)],
      title,
      body,
      url: `/cliente?pedido=${pedido.id}`,
      pedidoId: pedido.id,
      tag: `btm-pedido-${pedido.id}-${event.toLowerCase()}`,
      type: `PEDIDO_${event}`,
    });
  } catch {
    // non-fatal
  }
}

export async function notifyClientesPromocao(input: {
  titulo: string;
  mensagem: string;
  clienteId?: number | null;
}): Promise<void> {
  const title = String(input.titulo || '').trim() || 'Nova promoção no BTMFood!';
  const body =
    String(input.mensagem || '').trim() ||
    'Confira as novas ofertas disponíveis agora no BTMFood.';

  try {
    if (input.clienteId && Number(input.clienteId) > 0) {
      await sendPushNotificationToSubscribers({
        clienteIds: [Number(input.clienteId)],
        title,
        body,
        url: '/cliente',
        tag: `btm-promo-${Date.now()}`,
        type: 'PROMOCAO',
      });
    } else {
      await sendPushNotificationToSubscribers({
        broadcastAllClientes: true,
        title,
        body,
        url: '/cliente',
        tag: `btm-promo-${Date.now()}`,
        type: 'PROMOCAO',
      });
    }
  } catch {
    // non-fatal
  }
}

export async function notifyEntregadoresNovoPedido(pedido: {
  id: number;
  lojaId?: number | null;
  lojaNome?: string | null;
  entregadorId?: number | null;
  bairro?: string | null;
}): Promise<{ sent: number; failed: number }> {
  if (!pedido?.id) return { sent: 0, failed: 0 };

  cleanupEventDedupe();
  const dedupeKey = `driver-order:${pedido.id}:${pedido.entregadorId ?? 'all'}`;
  if (recentEventDedupe.has(dedupeKey)) return { sent: 0, failed: 0 };
  recentEventDedupe.set(dedupeKey, Date.now());

  let lojaNome = String(pedido.lojaNome ?? '').trim();
  if (!lojaNome && pedido.lojaId) {
    try {
      const [loja] = await db
        .select({ nome: lojas.nome })
        .from(lojas)
        .where(eq(lojas.id, pedido.lojaId))
        .limit(1);
      if (loja?.nome) lojaNome = loja.nome;
    } catch {
      // ignore lookup error
    }
  }

  const storeLabel = lojaNome || 'Nova coleta disponível';
  const bairroPart = pedido.bairro ? ` · ${String(pedido.bairro).trim()}` : '';
  const title = `Novo pedido #${pedido.id} para entrega!`;
  const body = `${storeLabel}${bairroPart} — Abra o app agora para aceitar.`;

  try {
    return await sendPushNotificationToSubscribers({
      entregadorIds:
        pedido.entregadorId && Number(pedido.entregadorId) > 0
          ? [Number(pedido.entregadorId)]
          : undefined,
      broadcastAllEntregadores: !pedido.entregadorId,
      portal: 'ENTREGADOR',
      urgent: true,
      title,
      body,
      url: `/entregador?pedido=${pedido.id}`,
      pedidoId: pedido.id,
      tag: `btm-entregador-pedido-${pedido.id}`,
      type: 'ENTREGADOR_NOVO_PEDIDO',
    });
  } catch {
    return { sent: 0, failed: 0 };
  }
}

