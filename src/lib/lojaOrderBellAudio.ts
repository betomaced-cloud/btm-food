// Campainha de restaurante (3 sininhos: DING! DING! DING!) + notificação em segundo plano do App Loja.
// - Suporta ligar/desligar persistente (localStorage) com reação imediata
// - Motor duplo de áudio: Web Audio API + fallback em <audio> WAV sintetizado em memória
//   para garantir som confiável no celular, navegador, PWA e retorno de segundo plano
// - Funciona com tela bloqueada / app em segundo plano via Service Worker Notification + vibração + MediaSession

const LOJA_NOTIF_TAG = 'btm-loja-new-order-bell';
const LOJA_BELL_ENABLED_STORAGE_KEY = 'btm_loja_bell_enabled_v1';
const LOJA_BELL_REPEAT_MS = 6500;
const LOJA_BELL_VIBRATION = [220, 100, 220, 100, 280];

let audioCtx: AudioContext | null = null;
let htmlAudioEl: HTMLAudioElement | null = null;
let cachedBellWavUrl: string | null = null;
let activeRunId = 0;
let repeatTimerId: number | null = null;
let ringingActive = false;
let activeNodes: AudioNode[] = [];
const enabledListeners = new Set<(enabled: boolean) => void>();

type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

/**
 * Lê se a campainha do App da Loja está ativada (padrão: ativada).
 */
export function isLojaBellEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(LOJA_BELL_ENABLED_STORAGE_KEY);
    if (raw === null) return true;
    return raw !== '0' && raw !== 'false';
  } catch {
    return true;
  }
}

/**
 * Ativa ou desativa a campainha do App da Loja de verdade.
 * Ao desativar, interrompe imediatamente qualquer som/vibração/notificação em andamento.
 */
export function setLojaBellEnabled(enabled: boolean): boolean {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        LOJA_BELL_ENABLED_STORAGE_KEY,
        enabled ? '1' : '0'
      );
    } catch {
      // ignora erro de storage
    }
  }
  if (!enabled) {
    stopLojaOrderBellAlert();
  } else {
    unlockLojaBellAudio();
  }
  enabledListeners.forEach((cb) => {
    try {
      cb(enabled);
    } catch {
      // ignora
    }
  });
  return enabled;
}

export function subscribeLojaBellEnabled(
  listener: (enabled: boolean) => void
): () => void {
  enabledListeners.add(listener);
  return () => {
    enabledListeners.delete(listener);
  };
}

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
 * Gera em memória um WAV PCM real da campainha de restaurante de 3 sininhos (DING! DING! DING!)
 * para o fallback HTML5 <audio> funcionar mesmo se o AudioContext for bloqueado ou suspenso.
 */
function getOrCreateBellWavUrl(): string | null {
  if (cachedBellWavUrl) return cachedBellWavUrl;
  if (typeof window === 'undefined' || typeof Blob === 'undefined') return null;
  try {
    const sampleRate = 22050;
    const durationSec = 2.05;
    const numSamples = Math.floor(sampleRate * durationSec);
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    const writeStr = (offset: number, str: string) => {
      for (let i = 0; i < str.length; i += 1) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // mono
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, numSamples * 2, true);

    const bellHz = 1975.53; // B6 — sininho clássico de balcão de restaurante
    const strikes = [
      { start: 0.0, decay: 0.45 },
      { start: 0.30, decay: 0.45 },
      { start: 0.60, decay: 1.25 },
    ];
    const partials = [
      { ratio: 1.0, amp: 0.45, decayScale: 1.0 },
      { ratio: 2.0, amp: 0.22, decayScale: 0.62 },
      { ratio: 2.756, amp: 0.17, decayScale: 0.44 },
      { ratio: 4.07, amp: 0.09, decayScale: 0.26 },
    ];

    for (let i = 0; i < numSamples; i += 1) {
      const t = i / sampleRate;
      let sample = 0;
      for (const s of strikes) {
        const dt = t - s.start;
        if (dt < 0) continue;
        const attack = Math.min(1, dt / 0.004);
        for (const p of partials) {
          const tau = Math.max(0.03, s.decay * p.decayScale * 0.36);
          const env = attack * Math.exp(-dt / tau);
          if (env > 0.0005) {
            sample += p.amp * env * Math.sin(2 * Math.PI * bellHz * p.ratio * dt);
          }
        }
      }
      const clamped = Math.max(-0.98, Math.min(0.98, sample));
      view.setInt16(44 + i * 2, Math.round(clamped * 32767), true);
    }

    const blob = new Blob([buffer], { type: 'audio/wav' });
    cachedBellWavUrl = URL.createObjectURL(blob);
    return cachedBellWavUrl;
  } catch {
    return null;
  }
}

function ensureHtmlBellAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  const url = getOrCreateBellWavUrl();
  if (!url) return null;
  if (!htmlAudioEl) {
    htmlAudioEl = new Audio(url);
    htmlAudioEl.preload = 'auto';
    htmlAudioEl.volume = 1.0;
  }
  return htmlAudioEl;
}

function stopHtmlBellAudio(): void {
  if (!htmlAudioEl) return;
  try {
    htmlAudioEl.pause();
    htmlAudioEl.currentTime = 0;
  } catch {
    // ignora
  }
}

/**
 * Desbloqueia o AudioContext e o elemento <audio> no primeiro gesto/toque do lojista.
 */
export function unlockLojaBellAudio(): void {
  const ctx = ensureLojaAudioContext();
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }
  const el = ensureHtmlBellAudio();
  if (el) {
    try {
      el.load();
    } catch {
      // ignora
    }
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
  if (!isLojaBellEnabled()) return;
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
        reg = await navigator.serviceWorker
          .register('/sw.js', { scope: '/' })
          .catch(() => undefined);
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

function scheduleSingleServiceBellStrike(
  ctx: AudioContext,
  masterGain: GainNode,
  startTime: number,
  fundamentalHz: number,
  tailSeconds: number
): void {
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

async function playHtmlAudioFallbackOnce(runId: number): Promise<boolean> {
  if (runId !== activeRunId) return false;
  const el = ensureHtmlBellAudio();
  if (!el) return false;
  try {
    el.pause();
    el.currentTime = 0;
    el.volume = 1.0;
    await el.play();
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
 * Toca a campainha clássica de restaurante com 3 sininhos (DING! DING! DING!).
 * Tenta primeiro via HTML5 <audio> WAV (mais confiável em mobile/segundo plano) com fallback Web Audio API.
 */
async function playThreeBellChimeOnce(runId: number): Promise<boolean> {
  if (runId !== activeRunId) return false;

  // Tenta Web Audio API primeiro (latência zero); se suspenso/bloqueado, usa WAV <audio>
  const ctx = ensureLojaAudioContext();
  if (ctx) {
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // segue para fallback HTML5 <audio>
      }
    }
    if (runId === activeRunId && ctx.state === 'running') {
      try {
        disconnectActiveNodes();
        stopHtmlBellAudio();

        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.95, ctx.currentTime);
        masterGain.connect(ctx.destination);
        activeNodes.push(masterGain);

        const now = ctx.currentTime + 0.02;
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
        // segue para fallback HTML5 <audio>
      }
    }
  }

  return await playHtmlAudioFallbackOnce(runId);
}

/**
 * Toca a campainha de 3 sininhos 1 vez (ao ativar ou testar a campainha).
 */
export async function playLojaRestaurantBellTest(): Promise<boolean> {
  stopLojaOrderBellAlert();
  unlockLojaBellAudio();
  const runId = activeRunId;
  ringingActive = true;
  const played = await playThreeBellChimeOnce(runId);
  if (runId === activeRunId) {
    ringingActive = false;
  }
  return played;
}

/**
 * Para a campainha, vibração e limpa notificações pendentes.
 */
export function stopLojaOrderBellAlert(): void {
  activeRunId += 1;
  ringingActive = false;
  clearRepeatTimer();
  disconnectActiveNodes();
  stopHtmlBellAudio();
  stopLojaVibration();
  setLojaMediaSession(false);
  clearLojaNotifications();
}

/**
 * Dispara o alerta de novo pedido da loja (somente se a campainha estiver ativada):
 * - Toca a campainha de restaurante de 3 sininhos (DING! DING! DING!)
 * - Envia notificação nativa/Service Worker (funciona em segundo plano / tela bloqueada)
 * - Vibra e repete a cada 6,5 segundos até o lojista aceitar, recusar ou silenciar
 */
export async function startLojaNewOrderBellAlert(params: {
  subtitle: string;
  pedidoId?: number;
}): Promise<void> {
  if (!isLojaBellEnabled()) {
    stopLojaOrderBellAlert();
    return;
  }
  stopLojaOrderBellAlert();
  unlockLojaBellAudio();

  const runId = activeRunId;
  ringingActive = true;
  setLojaMediaSession(true, params.subtitle);

  void showLojaNewOrderNotification({
    body: params.subtitle,
    pedidoId: params.pedidoId,
  });

  while (runId === activeRunId && isLojaBellEnabled()) {
    await playThreeBellChimeOnce(runId);
    if (runId !== activeRunId || !isLojaBellEnabled()) break;

    const shouldContinue = await new Promise<boolean>((resolve) => {
      if (runId !== activeRunId || !isLojaBellEnabled()) {
        resolve(false);
        return;
      }
      clearRepeatTimer();
      repeatTimerId = window.setTimeout(() => {
        repeatTimerId = null;
        resolve(runId === activeRunId && isLojaBellEnabled());
      }, LOJA_BELL_REPEAT_MS);
    });
    if (!shouldContinue || runId !== activeRunId || !isLojaBellEnabled()) break;
  }
}

export function isLojaBellRinging(): boolean {
  return ringingActive;
}
