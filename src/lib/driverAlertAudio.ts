// Alerta sonoro leve e sem falhas do entregador BTM Food:
// - Usa Web Audio API (AudioContext + AudioBuffer decodificado uma única vez em RAM)
//   para tocar diretamente na thread de áudio do sistema — zero travamento, zero picote e zero conflito de gesto
// - Arquivo MP3 leve (~87 KB mono normalizado) pré-carregado no cache local do PWA (sem inchar o bundle JS)
// - Fallback automático para HTMLAudioElement + toque sintetizado leve caso o navegador bloqueie decodificação
// - Repete a cada 3 segundos até aceitar ou recusar, com vibração e suporte a tela bloqueada / app minimizado

const DRIVER_ALERT_MP3_URL = '/assets/aistudio/Battletoad_c67d5289.mp3';
const REPEAT_DELAY_MS = 3000;
const DRIVER_VIBRATION_PATTERN = [350, 140, 350];
const DRIVER_NOTIF_TAG = 'btm-driver-ride-alert';

let activeRunId = 0;
let audioCtx: AudioContext | null = null;
let decodedBuffer: AudioBuffer | null = null;
let decodePromise: Promise<AudioBuffer | null> | null = null;
let rawArrayBufferPromise: Promise<ArrayBuffer | null> | null = null;

let activeBufferSource: AudioBufferSourceNode | null = null;
let activeFallbackAudio: HTMLAudioElement | null = null;
let repeatTimerId: number | null = null;
let isRingingActive = false;

type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const w = window as WebkitAudioWindow;
  return window.AudioContext || w.webkitAudioContext || null;
}

function ensureAudioContext(): AudioContext | null {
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
 * Baixa o MP3 leve (já em cache local do Service Worker / navegador) uma única vez em memória.
 */
function fetchMp3BytesOnce(): Promise<ArrayBuffer | null> {
  if (rawArrayBufferPromise) return rawArrayBufferPromise;
  if (typeof fetch !== 'function') return Promise.resolve(null);

  rawArrayBufferPromise = fetch(DRIVER_ALERT_MP3_URL, {
    method: 'GET',
    cache: 'force-cache',
  })
    .then(async (res) => {
      if (!res.ok) return null;
      return await res.arrayBuffer();
    })
    .catch(() => {
      rawArrayBufferPromise = null;
      return null;
    });

  return rawArrayBufferPromise;
}

/**
 * Decodifica o MP3 leve em um AudioBuffer em RAM uma única vez.
 * Depois de decodificado, cada toque inicia em < 2ms sem buffering e sem picotar.
 */
async function ensureDecodedAudioBuffer(): Promise<AudioBuffer | null> {
  if (decodedBuffer) return decodedBuffer;
  if (decodePromise) return decodePromise;

  const ctx = ensureAudioContext();
  if (!ctx) return null;

  decodePromise = (async () => {
    try {
      const bytes = await fetchMp3BytesOnce();
      if (!bytes || bytes.byteLength === 0) {
        decodePromise = null;
        return null;
      }
      // Usa uma cópia do ArrayBuffer para evitar detach caso precise decodificar de novo
      const copy = bytes.slice(0);
      const buffer = await ctx.decodeAudioData(copy);
      decodedBuffer = buffer;
      return buffer;
    } catch {
      decodePromise = null;
      return null;
    }
  })();

  return decodePromise;
}

/**
 * Pré-carrega os bytes do MP3 leve na memória em segundo plano (sem bloquear a interface).
 */
export function preloadDriverAlertAudio(): Promise<boolean> {
  return fetchMp3BytesOnce().then((bytes) => Boolean(bytes && bytes.byteLength > 0));
}

function clearRepeatTimer(): void {
  if (repeatTimerId !== null) {
    window.clearTimeout(repeatTimerId);
    repeatTimerId = null;
  }
}

function triggerDriverVibration(): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(DRIVER_VIBRATION_PATTERN);
    } catch {
      // Ignora se dispositivo bloquear vibração
    }
  }
}

function stopDriverVibration(): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(0);
    } catch {
      // Ignora
    }
  }
}

function setMediaSessionPlaying(active: boolean, subtitle?: string): void {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
  try {
    if (active) {
      if (typeof MediaMetadata !== 'undefined') {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: 'Novo pedido BTM Food',
          artist: subtitle || 'Abra o app para aceitar ou recusar',
          album: 'BTM Food Entregador',
          artwork: [
            { src: '/pwa-entregador-192x192.png', sizes: '192x192', type: 'image/png' },
            { src: '/pwa-entregador-512x512.png', sizes: '512x512', type: 'image/png' },
          ],
        });
      }
      navigator.mediaSession.playbackState = 'playing';
    } else {
      navigator.mediaSession.playbackState = 'none';
    }
  } catch {
    // Ignora se MediaSession não suportar
  }
}

async function showDriverBackgroundNotification(subtitle?: string): Promise<void> {
  if (
    typeof window === 'undefined' ||
    !('Notification' in window) ||
    Notification.permission !== 'granted'
  ) {
    return;
  }
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready;
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification('Novo pedido para coleta · BTM Food', {
          body: subtitle || 'Toque aqui para aceitar ou recusar o pedido.',
          icon: '/pwa-entregador-192x192.png',
          badge: '/pwa-entregador-192x192.png',
          vibrate: DRIVER_VIBRATION_PATTERN,
          requireInteraction: true,
          renotify: true,
          silent: false,
          tag: DRIVER_NOTIF_TAG,
          data: {
            url: '/entregador',
            type: 'DRIVER_NEW_RIDE',
          },
        } as NotificationOptions);
        return;
      }
    }
    new Notification('Novo pedido para coleta · BTM Food', {
      body: subtitle || 'Toque aqui para aceitar ou recusar o pedido.',
      icon: '/pwa-entregador-192x192.png',
      tag: DRIVER_NOTIF_TAG,
    });
  } catch {
    // Ignora erro de notificação
  }
}

function clearDriverBackgroundNotifications(): void {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  void navigator.serviceWorker.ready
    .then(async (reg) => {
      if (!reg || typeof reg.getNotifications !== 'function') return;
      const list = await reg.getNotifications({ tag: DRIVER_NOTIF_TAG });
      list.forEach((n) => n.close());
    })
    .catch(() => {});
}

function stopActiveSoundNodes(): void {
  if (activeBufferSource) {
    try {
      activeBufferSource.onended = null;
      activeBufferSource.stop();
      activeBufferSource.disconnect();
    } catch {
      // Já encerrado
    }
    activeBufferSource = null;
  }

  if (activeFallbackAudio) {
    try {
      activeFallbackAudio.onended = null;
      activeFallbackAudio.onerror = null;
      activeFallbackAudio.pause();
      activeFallbackAudio.currentTime = 0;
    } catch {
      // Ignora
    }
    activeFallbackAudio = null;
  }
}

/**
 * Desbloqueia o AudioContext no primeiro toque do entregador sem nunca conflitar,
 * mutar ou pausar o som caso o toque já tenha sido acionado.
 */
export function unlockDriverAudio(): void {
  const ctx = ensureAudioContext();
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }
  if (!decodedBuffer) {
    void ensureDecodedAudioBuffer();
  }
}

/**
 * Para imediatamente o som, a repetição, a vibração e a notificação.
 */
export function stopDriverAlert(): void {
  activeRunId += 1;
  isRingingActive = false;
  clearRepeatTimer();
  stopActiveSoundNodes();
  stopDriverVibration();
  setMediaSessionPlaying(false);
  clearDriverBackgroundNotifications();
}

/**
 * Fallback ultraleve sintetizado via Web Audio caso o arquivo MP3 não possa ser carregado.
 */
function playSynthChimeOnce(ctx: AudioContext, runId: number): Promise<boolean> {
  return new Promise((resolve) => {
    if (runId !== activeRunId) {
      resolve(false);
      return;
    }
    try {
      const now = ctx.currentTime;
      const notes = [880, 1174.66, 1318.51];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.14;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.45, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.13);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.14);
      });
      window.setTimeout(() => resolve(runId === activeRunId), 550);
    } catch {
      resolve(false);
    }
  });
}

/**
 * Fallback com HTMLAudioElement limpo (sempre uma instância dedicada sem conflito de unlock).
 */
function playFallbackHtmlAudioOnce(runId: number): Promise<boolean> {
  if (runId !== activeRunId || typeof Audio === 'undefined') {
    return Promise.resolve(false);
  }
  return new Promise((resolve) => {
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      if (activeFallbackAudio === audio) {
        activeFallbackAudio = null;
      }
      audio.onended = null;
      audio.onerror = null;
      resolve(ok && runId === activeRunId);
    };

    const audio = new Audio(DRIVER_ALERT_MP3_URL);
    audio.volume = 1.0;
    audio.preload = 'auto';
    activeFallbackAudio = audio;

    audio.onended = () => finish(true);
    audio.onerror = () => finish(false);

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => finish(false));
    }
  });
}

/**
 * Toca o áudio 1 vez completa diretamente da RAM via Web Audio API (zero engasgo / zero falha).
 */
async function playAlertSoundOnce(runId: number): Promise<boolean> {
  if (runId !== activeRunId) return false;

  const ctx = ensureAudioContext();
  if (ctx) {
    // Retoma o AudioContext imediatamente (preservando gesto de clique no celular)
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Continua para tentar fallback se necessário
      }
    }
    if (runId !== activeRunId) return false;

    const buffer = decodedBuffer || (await ensureDecodedAudioBuffer());
    if (runId !== activeRunId) return false;

    if (buffer && ctx.state === 'running') {
      return await new Promise<boolean>((resolve) => {
        if (runId !== activeRunId) {
          resolve(false);
          return;
        }
        try {
          stopActiveSoundNodes();
          const source = ctx.createBufferSource();
          const gain = ctx.createGain();
          gain.gain.value = 1.0;
          source.buffer = buffer;
          source.connect(gain);
          gain.connect(ctx.destination);
          activeBufferSource = source;

          source.onended = () => {
            if (activeBufferSource === source) {
              activeBufferSource = null;
            }
            try {
              source.disconnect();
              gain.disconnect();
            } catch {
              // Ignora
            }
            resolve(runId === activeRunId);
          };

          triggerDriverVibration();
          source.start(0);
        } catch {
          resolve(false);
        }
      });
    }
  }

  // Fallback HTMLAudioElement caso Web Audio não esteja disponível
  triggerDriverVibration();
  const htmlPlayed = await playFallbackHtmlAudioOnce(runId);
  if (htmlPlayed || runId !== activeRunId) return htmlPlayed;

  // Último fallback ultraleve: toque sintetizado para nunca falhar silenciosamente
  if (ctx && ctx.state === 'running') {
    return await playSynthChimeOnce(ctx, runId);
  }
  return false;
}

function waitRepeatGap(ms: number, runId: number): Promise<boolean> {
  return new Promise((resolve) => {
    if (runId !== activeRunId) {
      resolve(false);
      return;
    }
    clearRepeatTimer();
    repeatTimerId = window.setTimeout(() => {
      repeatTimerId = null;
      resolve(runId === activeRunId);
    }, ms);
  });
}

/**
 * Toca o som de aviso 1 vez completa (botão TESTAR SOM) — rápido, leve e sem falhas.
 */
export async function playDriverAlertTest(): Promise<void> {
  stopDriverAlert();
  // Retoma o AudioContext SINCRONAMENTE dentro do evento de clique (exigência do Android/iOS)
  const ctx = ensureAudioContext();
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }

  const runId = activeRunId;
  isRingingActive = true;
  await playAlertSoundOnce(runId);
  if (runId === activeRunId) {
    isRingingActive = false;
  }
}

/**
 * Toca o som de alerta no volume máximo com vibração e repete a cada 3 segundos
 * até o entregador aceitar ou recusar a corrida.
 */
export async function playDriverNewRideAlert(subtitle?: string): Promise<void> {
  stopDriverAlert();
  const ctx = ensureAudioContext();
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }

  const runId = activeRunId;
  isRingingActive = true;
  setMediaSessionPlaying(true, subtitle);

  if (typeof document !== 'undefined' && document.hidden) {
    void showDriverBackgroundNotification(subtitle);
  }

  while (runId === activeRunId) {
    const played = await playAlertSoundOnce(runId);
    if (runId !== activeRunId) break;

    if (typeof document !== 'undefined' && document.hidden) {
      void showDriverBackgroundNotification(subtitle);
    }

    const shouldContinue = await waitRepeatGap(REPEAT_DELAY_MS, runId);
    if (!shouldContinue || runId !== activeRunId) break;

    if (!played) {
      triggerDriverVibration();
    }
  }
}

export function isDriverAlertPlaying(): boolean {
  return isRingingActive;
}
