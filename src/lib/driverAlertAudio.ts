// Alerta sonoro leve e serviço de segundo plano do entregador BTM Food:
// - Usa Web Audio API (AudioContext + AudioBuffer decodificado uma única vez em RAM)
//   para tocar diretamente na thread de áudio do sistema — zero travamento e zero picote
// - Serviço em segundo plano (Wake Lock + áudio silencioso de keepalive + MediaSession)
//   para manter o canal de áudio e as chamadas ativos mesmo com a tela apagada / app minimizado
// - Toca continuamente em loop com vibração forte + notificação do Service Worker até o entregador aceitar/recusar

import { readGpsVoiceConfig, stopGpsVoiceSpeech } from './gps-voice-navigation.ts';
import {
  LENDARIO_AUDIO_FILES,
  setLendarioUrgentAlertLock,
  unlockLendarioAudioContext,
} from './lendario-voice.ts';

const DRIVER_ALERT_MP3_URL = '/assets/aistudio/Battletoads_aeeca68c.mp3';
const LENDARIO_NEW_DELIVERY_MP3_URL = LENDARIO_AUDIO_FILES.nova_entrega;
const DRIVER_VIBRATION_PATTERN = [600, 200, 600, 200, 800, 200, 600];
const DRIVER_NOTIF_TAG = 'btm-driver-ride-alert';

let activeRunId = 0;
let audioCtx: AudioContext | null = null;
let decodedBuffer: AudioBuffer | null = null;
let decodePromise: Promise<AudioBuffer | null> | null = null;
let rawArrayBufferPromise: Promise<ArrayBuffer | null> | null = null;

let decodedLendarioAlertBuffer: AudioBuffer | null = null;
let decodeLendarioAlertPromise: Promise<AudioBuffer | null> | null = null;
let rawLendarioAlertPromise: Promise<ArrayBuffer | null> | null = null;

let activeBufferSource: AudioBufferSourceNode | null = null;
let activeFallbackAudio: HTMLAudioElement | null = null;
let isRingingActive = false;

// Background keepalive state (tela apagada / app em segundo plano)
let keepAliveEnabled = false;
let keepAliveAudioEl: HTMLAudioElement | null = null;
let keepAliveBlobUrl: string | null = null;
let wakeLockSentinel: { release?: () => Promise<void>; released?: boolean } | null =
  null;
let wakeLockVisibilityAttached = false;

type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

type WakeLockNavigator = Navigator & {
  wakeLock?: {
    request: (type: 'screen') => Promise<{
      release?: () => Promise<void>;
      released?: boolean;
      addEventListener?: (ev: string, cb: () => void) => void;
    }>;
  };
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
 * Gera um arquivo WAV PCM silencioso minúsculo (1 segundo, 8kHz, 8-bit) em Blob URL
 * para manter a sessão de áudio ativa no Android/Chrome mesmo com a tela apagada.
 */
function getSilentKeepAliveWavUrl(): string | null {
  if (keepAliveBlobUrl) return keepAliveBlobUrl;
  if (typeof Blob === 'undefined' || typeof URL === 'undefined') return null;
  try {
    const sampleRate = 8000;
    const numSamples = sampleRate; // 1 segundo
    const buffer = new ArrayBuffer(44 + numSamples);
    const view = new DataView(buffer);
    const writeStr = (offset: number, s: string) => {
      for (let i = 0; i < s.length; i += 1) {
        view.setUint8(offset + i, s.charCodeAt(i));
      }
    };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + numSamples, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true); // PCM
    view.setUint16(20, 1, true); // linear PCM
    view.setUint16(22, 1, true); // mono
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate, true);
    view.setUint16(32, 1, true);
    view.setUint16(34, 8, true); // 8-bit unsigned
    writeStr(36, 'data');
    view.setUint32(40, numSamples, true);
    // 128 = silêncio absoluto em PCM 8-bit unsigned
    const bytes = new Uint8Array(buffer, 44);
    bytes.fill(128);
    const blob = new Blob([buffer], { type: 'audio/wav' });
    keepAliveBlobUrl = URL.createObjectURL(blob);
    return keepAliveBlobUrl;
  } catch {
    return null;
  }
}

async function acquireScreenWakeLock(): Promise<void> {
  if (!keepAliveEnabled || typeof navigator === 'undefined') return;
  const nav = navigator as WakeLockNavigator;
  if (!nav.wakeLock || typeof nav.wakeLock.request !== 'function') return;
  if (typeof document !== 'undefined' && document.visibilityState !== 'visible') {
    return;
  }
  try {
    if (wakeLockSentinel && !wakeLockSentinel.released) return;
    const sentinel = await nav.wakeLock.request('screen');
    wakeLockSentinel = sentinel;
    sentinel.addEventListener?.('release', () => {
      if (wakeLockSentinel === sentinel) {
        wakeLockSentinel = null;
      }
    });
  } catch {
    // Dispositivo/navegador pode recusar wakeLock — keepalive de áudio continua ativo
  }
}

function handleKeepAliveVisibilityChange(): void {
  if (!keepAliveEnabled) return;
  if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
    void acquireScreenWakeLock();
  }
  if (keepAliveAudioEl && keepAliveAudioEl.paused) {
    void keepAliveAudioEl.play().catch(() => {});
  }
}

function ensureSilentKeepAliveAudioPlaying(): void {
  if (!keepAliveEnabled || typeof Audio === 'undefined') return;
  const url = getSilentKeepAliveWavUrl();
  if (!url) return;
  try {
    if (!keepAliveAudioEl) {
      const audio = new Audio(url);
      audio.loop = true;
      audio.volume = 0.01;
      audio.preload = 'auto';
      keepAliveAudioEl = audio;
    }
    if (keepAliveAudioEl.paused) {
      const p = keepAliveAudioEl.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Aguarda próximo gesto de toque para desbloquear
        });
      }
    }
    if (
      !isRingingActive &&
      typeof navigator !== 'undefined' &&
      'mediaSession' in navigator
    ) {
      try {
        if (typeof MediaMetadata !== 'undefined') {
          navigator.mediaSession.metadata = new MediaMetadata({
            title: 'BTMFood Entregador · Online',
            artist: 'Aguardando novos pedidos em segundo plano',
            album: 'BTMFood',
            artwork: [
              {
                src: '/pwa-entregador-192x192.png',
                sizes: '192x192',
                type: 'image/png',
              },
            ],
          });
        }
        navigator.mediaSession.playbackState = 'playing';
      } catch {
        // ignore
      }
    }
  } catch {
    // ignore
  }
}

/**
 * Mantém o serviço de alertas ativo em segundo plano (tela apagada / app minimizado)
 * enquanto o entregador estiver ONLINE ou EM ROTA.
 */
export function startDriverBackgroundKeepAlive(): void {
  keepAliveEnabled = true;
  if (typeof document !== 'undefined' && !wakeLockVisibilityAttached) {
    wakeLockVisibilityAttached = true;
    document.addEventListener('visibilitychange', handleKeepAliveVisibilityChange);
  }
  void acquireScreenWakeLock();
  ensureSilentKeepAliveAudioPlaying();
}

/**
 * Encerra o serviço de segundo plano quando o entregador fica OFFLINE ou sai do app.
 */
export function stopDriverBackgroundKeepAlive(): void {
  keepAliveEnabled = false;
  if (typeof document !== 'undefined' && wakeLockVisibilityAttached) {
    wakeLockVisibilityAttached = false;
    document.removeEventListener('visibilitychange', handleKeepAliveVisibilityChange);
  }
  if (wakeLockSentinel) {
    try {
      void wakeLockSentinel.release?.();
    } catch {
      // ignore
    }
    wakeLockSentinel = null;
  }
  if (keepAliveAudioEl) {
    try {
      keepAliveAudioEl.pause();
      keepAliveAudioEl.currentTime = 0;
    } catch {
      // ignore
    }
  }
  if (!isRingingActive) {
    setMediaSessionPlaying(false);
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

function fetchLendarioAlertBytesOnce(): Promise<ArrayBuffer | null> {
  if (rawLendarioAlertPromise) return rawLendarioAlertPromise;
  if (typeof fetch !== 'function') return Promise.resolve(null);

  rawLendarioAlertPromise = fetch(LENDARIO_NEW_DELIVERY_MP3_URL, {
    method: 'GET',
    cache: 'force-cache',
  })
    .then(async (res) => {
      if (!res.ok) return null;
      return await res.arrayBuffer();
    })
    .catch(() => {
      rawLendarioAlertPromise = null;
      return null;
    });

  return rawLendarioAlertPromise;
}

async function ensureDecodedLendarioAlertBuffer(): Promise<AudioBuffer | null> {
  if (decodedLendarioAlertBuffer) return decodedLendarioAlertBuffer;
  if (decodeLendarioAlertPromise) return decodeLendarioAlertPromise;

  const ctx = ensureAudioContext();
  if (!ctx) return null;

  decodeLendarioAlertPromise = (async () => {
    try {
      const bytes = await fetchLendarioAlertBytesOnce();
      if (!bytes || bytes.byteLength === 0) {
        decodeLendarioAlertPromise = null;
        return null;
      }
      const copy = bytes.slice(0);
      const buffer = await ctx.decodeAudioData(copy);
      decodedLendarioAlertBuffer = buffer;
      return buffer;
    } catch {
      decodeLendarioAlertPromise = null;
      return null;
    }
  })();

  return decodeLendarioAlertPromise;
}

/**
 * Pré-carrega os bytes do MP3 leve na memória em segundo plano (sem bloquear a interface).
 */
export function preloadDriverAlertAudio(): Promise<boolean> {
  if (readGpsVoiceConfig().driverPersona === 'lendario') {
    void fetchLendarioAlertBytesOnce();
  }
  return fetchMp3BytesOnce().then((bytes) => Boolean(bytes && bytes.byteLength > 0));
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
    } else if (keepAliveEnabled) {
      ensureSilentKeepAliveAudioPlaying();
    } else {
      navigator.mediaSession.playbackState = 'none';
    }
  } catch {
    // Ignora se MediaSession não suportar
  }
}

export async function showDriverBackgroundNotification(
  subtitle?: string,
  pedidoId?: number | string | null
): Promise<void> {
  if (
    typeof window === 'undefined' ||
    !('Notification' in window) ||
    Notification.permission !== 'granted'
  ) {
    return;
  }
  const title = 'Novo pedido para coleta · BTMFood';
  const body = subtitle || 'Toque aqui para aceitar ou recusar o pedido.';
  const url = pedidoId ? `/entregador?pedido=${pedidoId}` : '/entregador';
  const tag = pedidoId ? `btm-entregador-pedido-${pedidoId}` : DRIVER_NOTIF_TAG;

  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready;
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, {
          body,
          icon: '/pwa-entregador-192x192.png',
          badge: '/pwa-entregador-192x192.png',
          vibrate: DRIVER_VIBRATION_PATTERN,
          requireInteraction: true,
          renotify: true,
          silent: false,
          tag,
          actions: [{ action: 'open', title: 'Ver pedido' }],
          data: {
            url,
            pedidoId: pedidoId ? String(pedidoId) : '',
            portal: 'ENTREGADOR',
            type: 'ENTREGADOR_NOVO_PEDIDO',
          },
        } as NotificationOptions);
        return;
      }
      const worker = reg?.active || navigator.serviceWorker.controller;
      if (worker) {
        worker.postMessage({
          type: 'SHOW_DRIVER_ORDER_NOTIFICATION',
          title,
          body,
          pedidoId: pedidoId ? String(pedidoId) : '',
          url,
          tag,
        });
        return;
      }
    }
    new Notification(title, {
      body,
      icon: '/pwa-entregador-192x192.png',
      tag,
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
      const list = await reg.getNotifications();
      list.forEach((n) => {
        if (
          n.tag === DRIVER_NOTIF_TAG ||
          (typeof n.tag === 'string' && n.tag.startsWith('btm-entregador-'))
        ) {
          n.close();
        }
      });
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
 * Desbloqueia o AudioContext e o keepalive silencioso no primeiro toque do entregador
 * sem nunca conflitar, mutar ou pausar o toque ativo.
 */
export function unlockDriverAudio(): void {
  unlockLendarioAudioContext();
  const ctx = ensureAudioContext();
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }
  if (!decodedBuffer) {
    void ensureDecodedAudioBuffer();
  }
  if (readGpsVoiceConfig().driverPersona === 'lendario' && !decodedLendarioAlertBuffer) {
    void ensureDecodedLendarioAlertBuffer();
  }
  if (keepAliveEnabled) {
    ensureSilentKeepAliveAudioPlaying();
    void acquireScreenWakeLock();
  }
}

/**
 * Para imediatamente o som, a repetição, a vibração e a notificação.
 */
export function stopDriverAlert(): void {
  activeRunId += 1;
  isRingingActive = false;
  setLendarioUrgentAlertLock(false);
  stopActiveSoundNodes();
  stopDriverVibration();
  setMediaSessionPlaying(false);
  clearDriverBackgroundNotifications();
}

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

function playFallbackHtmlAudioOnce(
  runId: number,
  url: string = DRIVER_ALERT_MP3_URL
): Promise<boolean> {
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

    const audio = new Audio(url);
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

async function playAlertSoundOnce(runId: number): Promise<boolean> {
  if (runId !== activeRunId) return false;

  const useLendarioAlert = readGpsVoiceConfig().driverPersona === 'lendario';
  const ctx = ensureAudioContext();
  if (ctx) {
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Continua para fallback se necessário
      }
    }
    if (runId !== activeRunId) return false;

    const buffer = useLendarioAlert
      ? (decodedLendarioAlertBuffer || (await ensureDecodedLendarioAlertBuffer())) ??
        (decodedBuffer || (await ensureDecodedAudioBuffer()))
      : decodedBuffer || (await ensureDecodedAudioBuffer());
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

  triggerDriverVibration();
  if (useLendarioAlert) {
    const lendarioHtmlOk = await playFallbackHtmlAudioOnce(
      runId,
      LENDARIO_NEW_DELIVERY_MP3_URL
    );
    if (lendarioHtmlOk || runId !== activeRunId) return lendarioHtmlOk;
  }

  const htmlPlayed = await playFallbackHtmlAudioOnce(runId, DRIVER_ALERT_MP3_URL);
  if (htmlPlayed || runId !== activeRunId) return htmlPlayed;

  if (ctx && ctx.state === 'running') {
    return await playSynthChimeOnce(ctx, runId);
  }
  return false;
}

/**
 * Toca o som de aviso 1 vez completa (botão TESTAR SOM).
 */
export async function playDriverAlertTest(): Promise<void> {
  stopDriverAlert();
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

function waitMs(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

/**
 * Toca o toque de chamada de novo pedido continuamente (com vibração e notificação
 * mesmo com a tela apagada / app em segundo plano) até stopDriverAlert() ser chamado.
 */
export async function playDriverNewRideAlert(
  subtitle?: string,
  pedidoId?: number | string | null
): Promise<void> {
  stopDriverAlert();
  // Nova entrega tem prioridade máxima: interrompe qualquer áudio de GPS imediatamente
  stopGpsVoiceSpeech();
  setLendarioUrgentAlertLock(true);

  const ctx = ensureAudioContext();
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }

  const runId = activeRunId;
  isRingingActive = true;
  setMediaSessionPlaying(true, subtitle);

  // Sempre dispara notificação do sistema via Service Worker quando a tela estiver apagada / app em segundo plano
  if (
    typeof document !== 'undefined' &&
    (document.hidden || document.visibilityState !== 'visible')
  ) {
    void showDriverBackgroundNotification(subtitle, pedidoId);
  }

  // Repete toque + vibração continuamente (até 12 ciclos ~60s) enquanto a chamada não for aceita/recusada
  const maxCycles = 12;
  for (let cycle = 0; cycle < maxCycles; cycle += 1) {
    if (runId !== activeRunId) break;
    const played = await playAlertSoundOnce(runId);
    if (runId !== activeRunId) break;
    if (!played) {
      triggerDriverVibration();
      await waitMs(1800);
    } else {
      await waitMs(900);
    }
    if (
      runId === activeRunId &&
      cycle > 0 &&
      cycle % 3 === 0 &&
      typeof document !== 'undefined' &&
      (document.hidden || document.visibilityState !== 'visible')
    ) {
      void showDriverBackgroundNotification(subtitle, pedidoId);
    }
  }

  if (runId === activeRunId) {
    isRingingActive = false;
    setLendarioUrgentAlertLock(false);
    setMediaSessionPlaying(false);
  }
}

export function isDriverAlertPlaying(): boolean {
  return isRingingActive;
}
