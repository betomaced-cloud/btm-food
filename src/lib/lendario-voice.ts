/**
 * Pacote de Voz "Lendário" — exclusivo do App Entregador BTM Food.
 *
 * Todos os 19 arquivos MP3 ficam empacotados localmente dentro do app em
 * `/assets/audios_btm/<arquivo>.mp3` (incluídos no bundle dist/, no APK Capacitor
 * e no pré-cache offline do Service Worker), tocando direto da memória local
 * sem baixar da internet na hora de reproduzir.
 */

export const LENDARIO_AUDIO_FILES = {
  ficou_online: '/assets/audios_btm/ficou_online.mp3',
  nova_entrega: '/assets/audios_btm/nova_entrega.mp3',
  seguir_loja: '/assets/audios_btm/seguir_loja.mp3',
  chegou_loja: '/assets/audios_btm/chegou_loja.mp3',
  saiu_entrega: '/assets/audios_btm/saiu_entrega.mp3',
  virar_direita: '/assets/audios_btm/virar_direita.mp3',
  virar_esquerda: '/assets/audios_btm/virar_esquerda.mp3',
  seguir_reto: '/assets/audios_btm/seguir_reto.mp3',
  errou_caminho: '/assets/audios_btm/errou_caminho.mp3',
  chegou_cliente: '/assets/audios_btm/chegou_cliente.mp3',
  entrega_feita: '/assets/audios_btm/entrega_feita.mp3',
  sem_entrega: '/assets/audios_btm/sem_entrega.mp3',
  fim_turno: '/assets/audios_btm/fim_turno.mp3',
  radar: '/assets/audios_btm/radar.mp3',
  '200m_direita': '/assets/audios_btm/200m_direita.mp3',
  '200m_esquerda': '/assets/audios_btm/200m_esquerda.mp3',
  rotatoria: '/assets/audios_btm/rotatoria.mp3',
  retorno: '/assets/audios_btm/retorno.mp3',
  semaforo: '/assets/audios_btm/semaforo.mp3',
  teste_lendario: '/assets/audios_btm/teste_lendario.mp3',
} as const;

export type LendarioAudioEvent = keyof typeof LENDARIO_AUDIO_FILES;

export const LENDARIO_ALL_AUDIO_URLS: readonly string[] = Object.values(
  LENDARIO_AUDIO_FILES
);

export const LENDARIO_GPS_EVENTS = new Set<LendarioAudioEvent>([
  'virar_direita',
  'virar_esquerda',
  'seguir_reto',
  'errou_caminho',
  '200m_direita',
  '200m_esquerda',
  'rotatoria',
  'retorno',
  'radar',
  'semaforo',
]);

const GPS_REPEAT_COOLDOWN_MS = 20_000;

type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

let audioCtx: AudioContext | null = null;
const rawBytesCache = new Map<LendarioAudioEvent, ArrayBuffer>();
const rawBytesPending = new Map<LendarioAudioEvent, Promise<ArrayBuffer | null>>();
const decodedBufferCache = new Map<LendarioAudioEvent, AudioBuffer>();
const decodedBufferPending = new Map<LendarioAudioEvent, Promise<AudioBuffer | null>>();

let activeSource: AudioBufferSourceNode | null = null;
let activeHtmlAudio: HTMLAudioElement | null = null;
let activeEvent: LendarioAudioEvent | null = null;
let activePriority: 'gps' | 'lifecycle' | 'urgent' | null = null;
let playbackSeq = 0;
let urgentAlertLock = false;
let preloadStarted = false;

const lastGpsEventAt = new Map<LendarioAudioEvent, number>();
const lastDedupeAt = new Map<string, number>();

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

export function unlockLendarioAudioContext(): void {
  const ctx = ensureAudioContext();
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }
}

export function setLendarioUrgentAlertLock(locked: boolean): void {
  urgentAlertLock = locked;
  if (locked && activePriority !== 'urgent') {
    stopLendarioAudio();
  }
}

export function isLendarioPlaying(): boolean {
  return Boolean(activeSource || activeHtmlAudio);
}

export function stopLendarioAudio(): void {
  playbackSeq += 1;
  activeEvent = null;
  activePriority = null;

  if (activeSource) {
    try {
      activeSource.onended = null;
      activeSource.stop();
      activeSource.disconnect();
    } catch {
      // already stopped
    }
    activeSource = null;
  }

  if (activeHtmlAudio) {
    try {
      activeHtmlAudio.onended = null;
      activeHtmlAudio.onerror = null;
      activeHtmlAudio.pause();
      activeHtmlAudio.currentTime = 0;
    } catch {
      // ignore
    }
    activeHtmlAudio = null;
  }
}

function fetchLocalMp3Bytes(event: LendarioAudioEvent): Promise<ArrayBuffer | null> {
  const cached = rawBytesCache.get(event);
  if (cached) return Promise.resolve(cached);

  const pending = rawBytesPending.get(event);
  if (pending) return pending;

  if (typeof fetch !== 'function') return Promise.resolve(null);

  const url = LENDARIO_AUDIO_FILES[event];
  const task = fetch(url, { method: 'GET', cache: 'force-cache' })
    .then(async (res) => {
      if (!res.ok) return null;
      const buf = await res.arrayBuffer();
      if (!buf || buf.byteLength < 64) return null;
      rawBytesCache.set(event, buf);
      return buf;
    })
    .catch(() => null)
    .finally(() => {
      rawBytesPending.delete(event);
    });

  rawBytesPending.set(event, task);
  return task;
}

async function ensureDecodedBuffer(
  event: LendarioAudioEvent
): Promise<AudioBuffer | null> {
  const cached = decodedBufferCache.get(event);
  if (cached) return cached;

  const pending = decodedBufferPending.get(event);
  if (pending) return pending;

  const ctx = ensureAudioContext();
  if (!ctx) return null;

  const task = (async () => {
    try {
      const bytes = await fetchLocalMp3Bytes(event);
      if (!bytes || bytes.byteLength < 64) return null;
      const copy = bytes.slice(0);
      const decoded = await ctx.decodeAudioData(copy);
      decodedBufferCache.set(event, decoded);
      return decoded;
    } catch {
      return null;
    } finally {
      decodedBufferPending.delete(event);
    }
  })();

  decodedBufferPending.set(event, task);
  return task;
}

/**
 * Pré-carrega em memória os 19 MP3s locais empacotados em `/assets/audios_btm/`
 * para reprodução instantânea e 100% offline.
 */
export async function preloadAllLendarioAudios(): Promise<void> {
  if (typeof window === 'undefined' || preloadStarted) return;
  preloadStarted = true;
  const events = Object.keys(LENDARIO_AUDIO_FILES) as LendarioAudioEvent[];
  // Carrega primeiro os eventos críticos de ciclo e chamada
  const priorityOrder: LendarioAudioEvent[] = [
    'nova_entrega',
    'ficou_online',
    'seguir_loja',
    'chegou_loja',
    'saiu_entrega',
    'chegou_cliente',
    'entrega_feita',
    'fim_turno',
    ...events.filter(
      (e) =>
        ![
          'nova_entrega',
          'ficou_online',
          'seguir_loja',
          'chegou_loja',
          'saiu_entrega',
          'chegou_cliente',
          'entrega_feita',
          'fim_turno',
        ].includes(e)
    ),
  ];

  for (const ev of priorityOrder) {
    try {
      await fetchLocalMp3Bytes(ev);
    } catch {
      // ignora erro individual para não interromper o pré-carregamento dos demais
    }
  }
}

export interface PlayLendarioOptions {
  volume?: number;
  dedupeKey?: string;
  /** Ignora cooldown de 20s (usado apenas em testes manuais ou eventos não-GPS). */
  ignoreCooldown?: boolean;
  /** Prioridade do áudio: 'urgent' (nova_entrega) interrompe tudo; 'lifecycle' interrompe GPS; 'gps' não interrompe 'urgent' nem 'lifecycle'. */
  priority?: 'gps' | 'lifecycle' | 'urgent';
  /** Callback executado antes de tocar para parar TTS/Zé Comeia e evitar 2 áudios simultâneos. */
  onBeforePlay?: () => void;
  /** Callback de fallback para voz padrão caso o MP3 falhe ao carregar/tocar. */
  onFallback?: () => void;
}

function playHtmlFallback(
  url: string,
  volume: number,
  seq: number,
  event: LendarioAudioEvent,
  priority: 'gps' | 'lifecycle' | 'urgent'
): Promise<boolean> {
  if (typeof Audio === 'undefined' || seq !== playbackSeq) {
    return Promise.resolve(false);
  }
  return new Promise((resolve) => {
    let settled = false;
    let audio: HTMLAudioElement | null = null;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      if (audio && activeHtmlAudio === audio) {
        activeHtmlAudio = null;
        if (activeEvent === event) {
          activeEvent = null;
          activePriority = null;
        }
      }
      if (audio) {
        audio.onended = null;
        audio.onerror = null;
      }
      resolve(ok);
    };

    try {
      audio = new Audio(url);
      audio.volume = Math.min(1, Math.max(0.2, volume));
      audio.preload = 'auto';
      activeHtmlAudio = audio;
      activeEvent = event;
      activePriority = priority;

      audio.onended = () => finish(true);
      audio.onerror = () => finish(false);

      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => finish(false));
      }
    } catch {
      finish(false);
    }
  });
}

/**
 * Toca um dos 19 áudios locais do pacote Lendário com controle estrito de:
 * - prioridade (nova_entrega interrompe GPS e impede sobreposição)
 * - canal único (nunca 2 áudios ao mesmo tempo)
 * - cooldown mínimo de 20 segundos para repetir o mesmo aviso de GPS
 * - fallback silencioso e seguro para a voz padrão caso algum MP3 falhe
 */
export async function playLendarioClip(
  event: LendarioAudioEvent,
  options?: PlayLendarioOptions
): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  const isGps = LENDARIO_GPS_EVENTS.has(event);
  const priority: 'gps' | 'lifecycle' | 'urgent' =
    options?.priority ??
    (event === 'nova_entrega' ? 'urgent' : isGps ? 'gps' : 'lifecycle');

  // Nunca tocar GPS enquanto uma nova entrega está chamando
  if (urgentAlertLock && priority !== 'urgent') {
    return false;
  }

  // GPS nunca interrompe evento de ciclo de entrega (ex.: acabou de aceitar, chegou na loja, saiu pra entrega)
  if (
    priority === 'gps' &&
    isLendarioPlaying() &&
    (activePriority === 'urgent' || activePriority === 'lifecycle')
  ) {
    return false;
  }

  const now = Date.now();

  // Regra de ouro: não repetir o mesmo áudio de GPS em menos de 20 segundos
  if (isGps && !options?.ignoreCooldown) {
    const prevEventAt = lastGpsEventAt.get(event) ?? 0;
    if (now - prevEventAt < GPS_REPEAT_COOLDOWN_MS) {
      return false;
    }
  }

  if (options?.dedupeKey && !options?.ignoreCooldown) {
    const prevDedupeAt = lastDedupeAt.get(options.dedupeKey) ?? 0;
    const windowMs = isGps ? GPS_REPEAT_COOLDOWN_MS : 60_000;
    if (now - prevDedupeAt < windowMs) {
      return false;
    }
  }

  // Marca timestamp antes de iniciar para evitar disparo duplicado concorrente
  if (isGps) {
    lastGpsEventAt.set(event, now);
  }
  if (options?.dedupeKey) {
    lastDedupeAt.set(options.dedupeKey, now);
  }

  // Garante canal único: interrompe qualquer áudio anterior (Lendário, Zé Comeia ou TTS)
  stopLendarioAudio();
  options?.onBeforePlay?.();
  const seq = playbackSeq;

  const volume =
    typeof options?.volume === 'number' && Number.isFinite(options.volume)
      ? Math.min(1, Math.max(0.2, options.volume))
      : 1;

  try {
    const ctx = ensureAudioContext();
    if (ctx) {
      if (ctx.state === 'suspended') {
        try {
          await ctx.resume();
        } catch {
          // tenta fallback HTML Audio abaixo
        }
      }
      if (seq !== playbackSeq) return false;

      const buffer = await ensureDecodedBuffer(event);
      if (seq !== playbackSeq) return false;

      if (buffer && ctx.state === 'running') {
        const played = await new Promise<boolean>((resolve) => {
          if (seq !== playbackSeq) {
            resolve(false);
            return;
          }
          try {
            const source = ctx.createBufferSource();
            const gain = ctx.createGain();
            gain.gain.value = volume;
            source.buffer = buffer;
            source.connect(gain);
            gain.connect(ctx.destination);

            activeSource = source;
            activeEvent = event;
            activePriority = priority;

            source.onended = () => {
              if (activeSource === source) {
                activeSource = null;
                activeEvent = null;
                activePriority = null;
              }
              try {
                source.disconnect();
                gain.disconnect();
              } catch {
                // ignore
              }
              resolve(true);
            };

            source.start(0);
          } catch {
            resolve(false);
          }
        });

        if (played) return true;
        if (seq !== playbackSeq) return false;
      }
    }

    // Fallback local via HTMLAudioElement usando o mesmo arquivo empacotado em /assets/audios_btm/
    const htmlOk = await playHtmlFallback(
      LENDARIO_AUDIO_FILES[event],
      volume,
      seq,
      event,
      priority
    );
    if (htmlOk) return true;
    if (seq !== playbackSeq) return false;
  } catch {
    // cai no fallback padrão abaixo sem travar o app
  }

  // Se falhar ao carregar ou tocar o MP3, cai para voz padrão sem travar o app
  try {
    options?.onFallback?.();
  } catch {
    // nunca travar
  }
  return false;
}

/**
 * Traduz a manobra real do GPS para o áudio exato do pacote Lendário.
 */
export function getLendarioManeuverClip(
  maneuverType: string,
  modifier: string,
  instruction = '',
  phase: 'advance_200m' | 'now' = 'now'
): LendarioAudioEvent | null {
  const type = String(maneuverType || '').toLowerCase();
  const mod = String(modifier || '').toLowerCase();
  const instr = String(instruction || '').toLowerCase();

  const isRoundabout =
    type === 'roundabout' ||
    type === 'rotary' ||
    type === 'roundabout turn' ||
    type === 'exit roundabout' ||
    type === 'exit rotary' ||
    instr.includes('rotatória') ||
    instr.includes('rotatoria');

  const isUturn =
    mod === 'uturn' ||
    instr.includes('retorno');

  const isRight =
    mod.includes('right') ||
    instr.includes('direita');

  const isLeft =
    mod.includes('left') ||
    instr.includes('esquerda');

  if (phase === 'advance_200m') {
    if (isRight && !isRoundabout && !isUturn) return '200m_direita';
    if (isLeft && !isRoundabout && !isUturn) return '200m_esquerda';
    if (isRoundabout) return 'rotatoria';
    if (isUturn) return 'retorno';
    return null;
  }

  if (isRoundabout) return 'rotatoria';
  if (isUturn) return 'retorno';
  if (isRight) return 'virar_direita';
  if (isLeft) return 'virar_esquerda';
  return 'seguir_reto';
}
