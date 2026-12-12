// Campainha de restaurante (3 sininhos: DING! DING! DING!) + notificação em segundo plano do App Loja.
// - Sintetiza via Web Audio API o timbre metálico autêntico de sininho de balcão de restaurante (3 toques claros)
// - Funciona com tela bloqueada / app em segundo plano via Service Worker Notification + vibração + MediaSession
// - Desbloqueia automaticamente o AudioContext no primeiro toque do lojista

const LOJA_NOTIF_TAG = 'btm-loja-new-order-bell';
const LOJA_BELL_REPEAT_MS = 6500;
const LOJA_BELL_VIBRATION = [220, 100, 220, 100, 280];

let audioCtx: AudioContext | null = null;
let activeRunId = 0;
let repeatTimerId: number | null = null;
let ringingActive = false;
let activeNodes: AudioNode[] = [];

type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const w = window as WebkitAudioWindow;
  return window.AudioContext || w.webkitAudioContext || null;
}

function ensureLojaAudioContext(): AudioContext | null {
  if (audioCtx && audioCtx.state !== 'closed') {
    return audioCtx;
  }
  const Ctx = getAudioContextConstructor();
  if (!Ctx) return null;
  try {
    audioCtx = new Ctx();
    return audioCtx;
  } catch {
    return null;
  }
}

/**
 * Desbloqueia o AudioContext no primeiro gesto/toque do lojista para permitir toque em segundo plano.
 */
export function unlockLojaBellAudio(): void {
  const ctx = ensureLojaAudioContext();
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }
}

function clearRepeatTimer(): void {
  if (repeatTimerId !== null) {
    window.clearTimeout(repeatTimerId);
    repeatTimerId = null;
  }
}

function disconnectActiveNodes(): void {
  for (const node of activeNodes) {
    try {
      if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
        (node as OscillatorNode).stop();
      }
      node.disconnect();
    } catch {
      // ignora nós já encerrados
    }
  }
  activeNodes = [];
}

function triggerLojaVibration(): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(LOJA_BELL_VIBRATION);
    } catch {
      // ignora se dispositivo bloquear vibração
    }
  }
}

function stopLojaVibration(): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(0);
    } catch {
      // ignora
    }
  }
}

function setLojaMediaSession(active: boolean, subtitle?: string): void {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
  try {
    if (active) {
      if (typeof MediaMetadata !== 'undefined') {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: 'Novo pedido chegou! · BTMFood Loja',
          artist: subtitle || 'Abra o App Loja para aceitar o pedido',
          album: 'BTMFood Negócios',
          artwork: [
            { src: '/pwa-negocios-192x192.png', sizes: '192x192', type: 'image/png' },
            { src: '/pwa-negocios-512x512.png', sizes: '512x512', type: 'image/png' },
          ],
        });
      }
      navigator.mediaSession.playbackState = 'playing';
    } else {
      navigator.mediaSession.playbackState = 'none';
    }
  } catch {
    // ignora
  }
}

/**
 * Solicita permissão de notificação do navegador/PWA para avisos em segundo plano.
 */
export async function requestLojaNotificationPermission(): Promise<
  'granted' | 'denied' | 'default' | 'unsupported'
> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  if (Notification.permission === 'granted') {
    return 'granted';
  }
  try {
    return await Notification.requestPermission();
  } catch {
    return Notification.permission;
  }
}

export function getLojaNotificationPermission():
  | 'granted'
  | 'denied'
  | 'default'
  | 'unsupported' {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

/**
 * Exibe notificação nativa/Service Worker mesmo quando o App Loja está em segundo plano.
 */
export async function showLojaNewOrderNotification(params: {
  title?: string;
  body: string;
  pedidoId?: number;
}): Promise<void> {
  if (
    typeof window === 'undefined' ||
    !('Notification' in window) ||
    Notification.permission !== 'granted'
  ) {
    return;
  }

  const title = params.title || 'Novo pedido chegou! · BTMFood Loja';
  const tag = params.pedidoId
    ? `${LOJA_NOTIF_TAG}-${params.pedidoId}`
    : LOJA_NOTIF_TAG;

  try {
    if ('serviceWorker' in navigator) {
      let reg = await navigator.serviceWorker.getRegistration('/');
      if (!reg) {
        reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => undefined);
      }
      const ready = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise<ServiceWorkerRegistration | undefined>((resolve) =>
          window.setTimeout(() => resolve(reg), 2000)
        ),
      ]);
      const targetReg = ready || reg;
      if (targetReg && typeof targetReg.showNotification === 'function') {
        await targetReg.showNotification(title, {
          body: params.body,
          icon: '/pwa-negocios-192x192.png',
          badge: '/pwa-negocios-192x192.png',
          vibrate: LOJA_BELL_VIBRATION,
          requireInteraction: true,
          renotify: true,
          silent: false,
          tag,
          data: {
            url: '/negocios',
            type: 'LOJA_NEW_ORDER',
            pedidoId: params.pedidoId,
          },
        } as NotificationOptions);
        return;
      }
    }

    new Notification(title, {
      body: params.body,
      icon: '/pwa-negocios-192x192.png',
      tag,
    });
  } catch {
    // ignora erro de notificação
  }
}

function clearLojaNotifications(): void {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  void navigator.serviceWorker.ready
    .then(async (reg) => {
      if (!reg || typeof reg.getNotifications !== 'function') return;
      const list = await reg.getNotifications();
      list
        .filter((n) => typeof n.tag === 'string' && n.tag.startsWith(LOJA_NOTIF_TAG))
        .forEach((n) => n.close());
    })
    .catch(() => {});
}

/**
 * Agenda UM toque metálico de campainha de restaurante (sininho de balcão) em `startTime`.
 * Usa parciais inarmônicos reais de sino de latão/aço + transiente brilhante de martelinho.
 */
function scheduleSingleServiceBellStrike(
  ctx: AudioContext,
  masterGain: GainNode,
  startTime: number,
  fundamentalHz: number,
  tailSeconds: number
): void {
  // Parciais característicos de sininho de balcão de restaurante
  const partials: Array<{ ratio: number; gain: number; decay: number }> = [
    { ratio: 1.0, gain: 0.48, decay: tailSeconds },
    { ratio: 2.0, gain: 0.24, decay: tailSeconds * 0.62 },
    { ratio: 2.756, gain: 0.19, decay: tailSeconds * 0.45 },
    { ratio: 4.07, gain: 0.11, decay: tailSeconds * 0.28 },
    { ratio: 5.404, gain: 0.06, decay: tailSeconds * 0.15 },
  ];

  for (const p of partials) {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(fundamentalHz * p.ratio, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(p.gain, startTime + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + p.decay);

    osc.connect(env);
    env.connect(masterGain);

    osc.start(startTime);
    osc.stop(startTime + p.decay + 0.03);
    activeNodes.push(osc, env);
  }

  // Transiente metálico curto do pino batendo na cúpula do sininho
  const strikeOsc = ctx.createOscillator();
  const strikeGain = ctx.createGain();
  strikeOsc.type = 'triangle';
  strikeOsc.frequency.setValueAtTime(fundamentalHz * 3.15, startTime);
  strikeOsc.frequency.exponentialRampToValueAtTime(
    fundamentalHz * 1.6,
    startTime + 0.018
  );
  strikeGain.gain.setValueAtTime(0.0001, startTime);
  strikeGain.gain.linearRampToValueAtTime(0.28, startTime + 0.0015);
  strikeGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.024);

  strikeOsc.connect(strikeGain);
  strikeGain.connect(masterGain);
  strikeOsc.start(startTime);
  strikeOsc.stop(startTime + 0.03);
  activeNodes.push(strikeOsc, strikeGain);
}

/**
 * Toca a campainha clássica de restaurante com 3 sininhos (DING! DING! DING!).
 */
async function playThreeBellChimeOnce(runId: number): Promise<boolean> {
  if (runId !== activeRunId) return false;
  const ctx = ensureLojaAudioContext();
  if (!ctx) return false;

  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      return false;
    }
  }
  if (runId !== activeRunId || ctx.state !== 'running') return false;

  try {
    disconnectActiveNodes();

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.95, ctx.currentTime);
    masterGain.connect(ctx.destination);
    activeNodes.push(masterGain);

    const now = ctx.currentTime + 0.02;
    // 3 sininhos seguidos de campainha de restaurante (B6 = 1975.5 Hz, último com cauda longa)
    const bellHz = 1975.53;
    scheduleSingleServiceBellStrike(ctx, masterGain, now + 0.0, bellHz, 0.55);
    scheduleSingleServiceBellStrike(ctx, masterGain, now + 0.30, bellHz, 0.55);
    scheduleSingleServiceBellStrike(ctx, masterGain, now + 0.60, bellHz, 1.35);

    triggerLojaVibration();

    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, 2050);
    });
    return runId === activeRunId;
  } catch {
    return false;
  }
}

/**
 * Toca a campainha de 3 sininhos 1 vez (para o botão "Testar Campainha").
 */
export async function playLojaRestaurantBellTest(): Promise<void> {
  stopLojaOrderBellAlert();
  unlockLojaBellAudio();
  const runId = activeRunId;
  ringingActive = true;
  await playThreeBellChimeOnce(runId);
  if (runId === activeRunId) {
    ringingActive = false;
  }
}

/**
 * Para a campainha, vibração e limpa notificações pendentes.
 */
export function stopLojaOrderBellAlert(): void {
  activeRunId += 1;
  ringingActive = false;
  clearRepeatTimer();
  disconnectActiveNodes();
  stopLojaVibration();
  setLojaMediaSession(false);
  clearLojaNotifications();
}

/**
 * Dispara o alerta de novo pedido da loja:
 * - Toca a campainha de restaurante de 3 sininhos (DING! DING! DING!)
 * - Envia notificação nativa/Service Worker (funciona em segundo plano)
 * - Vibra e repete a cada 6,5 segundos até o lojista aceitar, recusar ou silenciar
 */
export async function startLojaNewOrderBellAlert(params: {
  subtitle: string;
  pedidoId?: number;
}): Promise<void> {
  stopLojaOrderBellAlert();
  unlockLojaBellAudio();

  const runId = activeRunId;
  ringingActive = true;
  setLojaMediaSession(true, params.subtitle);

  void showLojaNewOrderNotification({
    body: params.subtitle,
    pedidoId: params.pedidoId,
  });

  while (runId === activeRunId) {
    await playThreeBellChimeOnce(runId);
    if (runId !== activeRunId) break;

    const shouldContinue = await new Promise<boolean>((resolve) => {
      if (runId !== activeRunId) {
        resolve(false);
        return;
      }
      clearRepeatTimer();
      repeatTimerId = window.setTimeout(() => {
        repeatTimerId = null;
        resolve(runId === activeRunId);
      }, LOJA_BELL_REPEAT_MS);
    });
    if (!shouldContinue || runId !== activeRunId) break;
  }
}

export function isLojaBellRinging(): boolean {
  return ringingActive;
}
