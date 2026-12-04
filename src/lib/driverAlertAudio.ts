// Alerta sonoro exclusivo do entregador BTM Food:
// - MP3 comprimido (< 200KB, ~172KB, 96kbps 44.1kHz) embutido DENTRO do app via asset local (?inline)
// - Zero streaming / zero download por internet: convertido uma única vez para Blob em memória (RAM)
// - Pré-carregado na memória assim que o entregador fica ONLINE, pronto para tocar instantaneamente
// - Toca liso no volume máximo (1.0), sem picotar e sem cortar início/fim, mesmo sem internet ou em 4G fraco
// - Repete a cada 3 segundos até aceitar ou recusar, com vibração e suporte a tela bloqueada / app minimizado

import { DRIVER_ORDER_ALERT_MP3_BASE64 } from '../assets/driverOrderAlertMp3Base64.ts';

const REPEAT_DELAY_MS = 3000;
const DRIVER_VIBRATION_PATTERN = [400, 150, 400, 150, 500];
const DRIVER_NOTIF_TAG = 'btm-driver-ride-alert';

let activeRunId = 0;
let activeAudio: HTMLAudioElement | null = null;
let repeatTimerId: number | null = null;
let localBlobUrl: string | null = null;
let preloadReadyPromise: Promise<HTMLAudioElement | null> | null = null;
let audioBufferedInMemory = false;
let audioUnlocked = false;
let unlockInProgress = false;
let isRingingActive = false;

/**
 * Converte o asset MP3 embutido DENTRO do app diretamente em um Blob local na memória RAM
 * — sem nenhuma chamada de rede, sem URL externa, sem streaming e sem baixar de novo a cada pedido.
 */
function ensureLocalMemoryBlobUrl(): string | null {
  if (localBlobUrl) return localBlobUrl;
  if (typeof window === 'undefined' || typeof Blob === 'undefined') {
    return null;
  }

  try {
    const binaryString = window.atob(DRIVER_ORDER_ALERT_MP3_BASE64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i += 1) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: 'audio/mpeg' });
    localBlobUrl = URL.createObjectURL(blob);
    return localBlobUrl;
  } catch {
    return `data:audio/mpeg;base64,${DRIVER_ORDER_ALERT_MP3_BASE64}`;
  }
}

/**
 * Retorna a instância única de HTMLAudioElement já apontada para o Blob em memória.
 */
function getOrCreateMemoryAudioElement(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') {
    return null;
  }

  const memorySrc = ensureLocalMemoryBlobUrl();
  if (!memorySrc) return null;

  if (!activeAudio) {
    const el = new Audio();
    el.preload = 'auto';
    el.volume = 1.0;
    el.loop = false;
    el.src = memorySrc;
    activeAudio = el;
  } else if (activeAudio.src !== memorySrc && !isRingingActive) {
    activeAudio.src = memorySrc;
    audioBufferedInMemory = false;
  }

  return activeAudio;
}

/**
 * Pré-carrega o MP3 local na memória do aparelho assim que o entregador fica ONLINE
 * (ou abre o painel), deixando-o 100% pronto (HAVE_ENOUGH_DATA) para tocar na hora,
 * sem atraso e sem depender da internet quando o pedido chegar.
 */
export function preloadDriverAlertAudio(): Promise<HTMLAudioElement | null> {
  const el = getOrCreateMemoryAudioElement();
  if (!el) return Promise.resolve(null);

  if (audioBufferedInMemory && el.readyState >= 3) {
    return Promise.resolve(el);
  }

  if (preloadReadyPromise) {
    return preloadReadyPromise;
  }

  preloadReadyPromise = new Promise<HTMLAudioElement | null>((resolve) => {
    if (el.readyState >= 3) {
      audioBufferedInMemory = true;
      resolve(el);
      return;
    }

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      el.removeEventListener('canplaythrough', finish);
      el.removeEventListener('loadeddata', finish);
      el.removeEventListener('error', onError);
      if (el.readyState >= 2) {
        audioBufferedInMemory = true;
      }
      resolve(el);
    };

    const onError = () => {
      if (done) return;
      done = true;
      el.removeEventListener('canplaythrough', finish);
      el.removeEventListener('loadeddata', finish);
      el.removeEventListener('error', onError);
      preloadReadyPromise = null;
      resolve(el);
    };

    el.addEventListener('canplaythrough', finish, { once: true });
    el.addEventListener('loadeddata', finish, { once: true });
    el.addEventListener('error', onError, { once: true });

    // Timeout de segurança para nunca travar a promise em navegadores lentos
    window.setTimeout(finish, 2000);

    try {
      if (!isRingingActive && el.readyState === 0) {
        el.load();
      }
    } catch {
      finish();
    }
  });

  return preloadReadyPromise;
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
      // Ignora caso o dispositivo bloqueie vibração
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

/**
 * Desbloqueia o elemento de áudio em memória no primeiro toque do entregador (ex.: ao ficar ONLINE)
 * sem nunca interromper, mutar ou pausar um toque que já esteja tocando.
 */
export function unlockDriverAudio(): void {
  void preloadDriverAlertAudio();

  if (audioUnlocked || isRingingActive || unlockInProgress) return;
  const el = getOrCreateMemoryAudioElement();
  if (!el) return;

  unlockInProgress = true;
  try {
    el.muted = true;
    el.volume = 1.0;
    const p = el.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        unlockInProgress = false;
        audioUnlocked = true;
        // Nunca interrompe se um pedido ou teste começou a tocar durante o unlock
        if (!isRingingActive) {
          el.pause();
          el.currentTime = 0;
          el.muted = false;
          el.volume = 1.0;
        }
      }).catch(() => {
        unlockInProgress = false;
        if (!isRingingActive) {
          el.muted = false;
          el.volume = 1.0;
        }
      });
    } else {
      unlockInProgress = false;
      audioUnlocked = true;
      if (!isRingingActive) {
        el.pause();
        el.currentTime = 0;
        el.muted = false;
        el.volume = 1.0;
      }
    }
  } catch {
    unlockInProgress = false;
    if (!isRingingActive) {
      el.muted = false;
      el.volume = 1.0;
    }
  }
}

/**
 * Para imediatamente o som MP3, a repetição de 3 segundos, a vibração e a notificação,
 * mantendo o áudio carregado em memória e pronto no instante 0.00s para o próximo pedido.
 */
export function stopDriverAlert(): void {
  activeRunId += 1;
  isRingingActive = false;
  clearRepeatTimer();
  stopDriverVibration();
  setMediaSessionPlaying(false);
  clearDriverBackgroundNotifications();

  if (activeAudio) {
    try {
      activeAudio.onended = null;
      activeAudio.onerror = null;
      activeAudio.pause();
      activeAudio.currentTime = 0;
      activeAudio.muted = false;
      activeAudio.volume = 1.0;
    } catch {
      // Ignora erro ao pausar
    }
  }
}

/**
 * Toca o arquivo MP3 local da memória RAM do início (0.00s) até o fim natural (`ended`),
 * no volume máximo (1.0), sem download, sem buffering e sem cortar início nem fim.
 */
async function playFullMp3Once(runId: number): Promise<boolean> {
  if (runId !== activeRunId) return false;
  const el = await preloadDriverAlertAudio();
  if (!el || runId !== activeRunId) return false;

  return new Promise<boolean>((resolve) => {
    let settled = false;
    const finish = (completed: boolean) => {
      if (settled) return;
      settled = true;
      el.onended = null;
      el.onerror = null;
      resolve(completed && runId === activeRunId);
    };

    try {
      el.onended = () => finish(true);
      el.onerror = () => finish(false);

      if (!el.paused) {
        el.pause();
      }
      el.muted = false;
      el.volume = 1.0;
      el.loop = false;
      el.currentTime = 0;

      triggerDriverVibration();

      const startPlayback = () => {
        if (runId !== activeRunId) {
          finish(false);
          return;
        }
        el.muted = false;
        el.volume = 1.0;
        try {
          el.currentTime = 0;
        } catch {
          // Ignora se currentTime ainda estiver em 0
        }
        const playPromise = el.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              audioUnlocked = true;
            })
            .catch(() => {
              finish(false);
            });
        } else {
          audioUnlocked = true;
        }
      };

      // Como o Blob já está em RAM, readyState >= 2 é imediato; aguarda canplay se for o 1º uso absoluto
      if (el.readyState >= 2) {
        startPlayback();
      } else {
        const onReady = () => {
          el.removeEventListener('canplaythrough', onReady);
          el.removeEventListener('canplay', onReady);
          audioBufferedInMemory = true;
          startPlayback();
        };
        el.addEventListener('canplaythrough', onReady, { once: true });
        el.addEventListener('canplay', onReady, { once: true });
        el.load();
      }
    } catch {
      finish(false);
    }
  });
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
 * Toca o MP3 local da memória 1 vez completa no volume máximo (botão TESTAR SOM).
 */
export async function playDriverAlertTest(): Promise<void> {
  stopDriverAlert();
  const runId = activeRunId;
  isRingingActive = true;
  setMediaSessionPlaying(true, 'Teste de som de pedido');
  await playFullMp3Once(runId);
  if (runId === activeRunId) {
    isRingingActive = false;
    setMediaSessionPlaying(false);
  }
}

/**
 * Toca o MP3 local da memória do início ao fim no volume máximo com vibração
 * e repete a cada 3 segundos até o entregador aceitar (deslizar verde) ou recusar (deslizar vermelho).
 * Funciona liso sem internet/4G fraco e continua tocando com o app minimizado e a tela bloqueada.
 */
export async function playDriverNewRideAlert(subtitle?: string): Promise<void> {
  stopDriverAlert();
  const runId = activeRunId;
  isRingingActive = true;
  setMediaSessionPlaying(true, subtitle);

  if (typeof document !== 'undefined' && document.hidden) {
    void showDriverBackgroundNotification(subtitle);
  }

  while (runId === activeRunId) {
    const played = await playFullMp3Once(runId);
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
