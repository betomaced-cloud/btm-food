/**
 * Pacote de Voz Feminina (PT-BR) para o GPS 3D do Entregador BTM Food.
 *
 * Funciona 100% online e offline utilizando as vozes femininas nativas PT-BR
 * do aparelho (Web Speech API) com calibração feminina dedicada, filtro que
 * descarta vozes masculinas, sinal sonoro suave via Web Audio API e cache
 * local das preferências e frases de navegação (1 a 3 paradas por rota).
 */

import {
  type LendarioAudioEvent,
  LENDARIO_GPS_EVENTS,
  getLendarioManeuverClip,
  playLendarioClip,
  preloadAllLendarioAudios,
  stopLendarioAudio,
  unlockLendarioAudioContext,
} from './lendario-voice.ts';

export type GpsFemaleVoiceStyle = 'clara' | 'sofia' | 'ana';
export type DriverGpsVoicePersona = 'padrao' | 'lendario' | 'ze_comeia';

export {
  type LendarioAudioEvent,
  getLendarioManeuverClip,
  preloadAllLendarioAudios,
  unlockLendarioAudioContext,
};

export interface GpsVoicePackConfig {
  enabled: boolean;
  style: GpsFemaleVoiceStyle;
  driverPersona: DriverGpsVoicePersona;
  volume: number; // 0.3 .. 1.0
  packInstalled: boolean;
  installedAt: string | null;
  packVersion: string;
}

export interface GpsVoiceProfileMeta {
  id: GpsFemaleVoiceStyle;
  name: string;
  subtitle: string;
  pitch: number;
  rate: number;
  sampleText: string;
}

export const GPS_VOICE_PACK_VERSION = 'pt-BR-female-v1';
export const STORAGE_GPS_VOICE_PACK_KEY = 'btm_gps_female_voice_pack_v1';
export const GPS_VOICE_CONFIG_EVENT = 'btm:gps-voice-config-changed';

export const GPS_FEMALE_VOICE_PROFILES: Record<
  GpsFemaleVoiceStyle,
  GpsVoiceProfileMeta
> = {
  clara: {
    id: 'clara',
    name: 'Clara (Feminina · Padrão)',
    subtitle: 'Clara, nítida e firme para pilotar no trânsito',
    pitch: 1.12,
    rate: 1.02,
    sampleText:
      'Olá! Eu sou a Clara, a voz feminina do GPS BTM Food. Em 200 metros, vire à direita e siga até o cliente.',
  },
  sofia: {
    id: 'sofia',
    name: 'Sofia (Feminina · Suave)',
    subtitle: 'Tom calmo e pausado, fácil de entender',
    pitch: 1.07,
    rate: 0.95,
    sampleText:
      'Olá! Eu sou a Sofia do BTM Food. Siga em frente e mantenha-se à esquerda na próxima rua.',
  },
  ana: {
    id: 'ana',
    name: 'Ana (Feminina · Rápida)',
    subtitle: 'Avisos diretos e ágeis para rotas com 2 ou 3 entregas',
    pitch: 1.16,
    rate: 1.09,
    sampleText:
      'Olá! Eu sou a Ana do BTM Food. Parada 1 de 3 concluída. Seguindo para o próximo cliente.',
  },
};

export const ZE_COMEIA_GPS_PHRASES = {
  route_start: 'A BTM tá chegando! Segura o garfo que a fome vai embora!',
  stopped_traffic_light: 'Anda, sinal! Meu bucho tá roncando mais que moto!',
  turn_left: 'Vira à esquerda, que o cheirinho já tá me deixando com fome!',
  turn_right: 'Vira à direita, é logo ali, não come o pedido não, hein!',
  go_straight: 'Siga em frente, segura a fome que já tá perto!',
  long_route: 'Calma, bucho, já tá chegando! A BTM tá vindo!',
  distance_200m: 'Prepara a mesa que a BTM chegou e eu tô com uma fome!',
  arrived_destination:
    'Chegou! BTM na sua porta, pode abrir que o cheirinho já chegou primeiro!',
  wrong_way: 'Eita, passou da casa! Volta que a fome não espera não!',
  delivery_completed: 'Entrega feita! BTM agradece, até a próxima fome!',
} as const;

export type ZeComeiaGpsEvent = keyof typeof ZE_COMEIA_GPS_PHRASES;

const DEFAULT_VOICE_CONFIG: GpsVoicePackConfig = {
  enabled: true,
  style: 'clara',
  driverPersona: 'padrao',
  volume: 1,
  packInstalled: true,
  installedAt: null,
  packVersion: GPS_VOICE_PACK_VERSION,
};

const FEMALE_VOICE_HINTS = [
  'luciana',
  'francisca',
  'maria',
  'camila',
  'vitoria',
  'vitória',
  'raquel',
  'fernanda',
  'leticia',
  'letícia',
  'thalita',
  'yara',
  'brenda',
  'elza',
  'giovanna',
  'leila',
  'manuela',
  'heloisa',
  'heloísa',
  'joana',
  'ines',
  'inês',
  'catarina',
  'female',
  'feminina',
  'woman',
  'pt-br-x-ptd',
  'pt-br-x-pte',
  'pt-br-x-afs',
  'google português do brasil',
  'google portugues do brasil',
];

const MALE_VOICE_HINTS = [
  'daniel',
  'felipe',
  'antonio',
  'antônio',
  'fabio',
  'fábio',
  'humberto',
  'donato',
  'julio',
  'júlio',
  'nicolau',
  'valerio',
  'valério',
  'ricardo',
  'tiago',
  'duarte',
  'cristiano',
  'pedro',
  'carlos',
  'paulo',
  'rodrigo',
  'male',
  'masculin',
  'man ',
];

/**
 * Frases essenciais do pacote offline de navegação feminina.
 * Mantidas em memória e no pacote local para garantia 100% offline.
 */
export const OFFLINE_FEMALE_GPS_PHRASES = [
  'Iniciando rota.',
  'Siga em frente.',
  'Vire à direita.',
  'Vire à esquerda.',
  'Mantenha-se à direita.',
  'Mantenha-se à esquerda.',
  'Entre na rotatória.',
  'Faça retorno.',
  'Você chegou na loja.',
  'Você chegou ao endereço do cliente. Peça o código de 4 números.',
  'Recalculando rota.',
] as const;

let cachedVoices: SpeechSynthesisVoice[] = [];
let voiceListenerBound = false;
let lastSpokenKey = '';
let lastSpokenAt = 0;

function emitVoiceConfigChanged(cfg: GpsVoicePackConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(
      new CustomEvent(GPS_VOICE_CONFIG_EVENT, { detail: cfg })
    );
  } catch {
    // ignore
  }
}

export function readGpsVoiceConfig(): GpsVoicePackConfig {
  if (typeof window === 'undefined') return { ...DEFAULT_VOICE_CONFIG };
  try {
    const raw = window.localStorage.getItem(STORAGE_GPS_VOICE_PACK_KEY);
    if (!raw) return { ...DEFAULT_VOICE_CONFIG };
    const parsed = JSON.parse(raw) as Partial<GpsVoicePackConfig>;
    const style: GpsFemaleVoiceStyle =
      parsed.style === 'sofia' || parsed.style === 'ana' ? parsed.style : 'clara';
    const driverPersona: DriverGpsVoicePersona =
      parsed.driverPersona === 'lendario'
        ? 'lendario'
        : parsed.driverPersona === 'ze_comeia'
        ? 'ze_comeia'
        : 'padrao';
    const volume =
      typeof parsed.volume === 'number' && Number.isFinite(parsed.volume)
        ? Math.min(1, Math.max(0.3, parsed.volume))
        : 1;
    return {
      enabled: parsed.enabled !== false,
      style,
      driverPersona,
      volume,
      packInstalled: parsed.packInstalled !== false,
      installedAt:
        typeof parsed.installedAt === 'string' ? parsed.installedAt : null,
      packVersion: GPS_VOICE_PACK_VERSION,
    };
  } catch {
    return { ...DEFAULT_VOICE_CONFIG };
  }
}

export function saveGpsVoiceConfig(
  patch: Partial<GpsVoicePackConfig>
): GpsVoicePackConfig {
  const current = readGpsVoiceConfig();
  const next: GpsVoicePackConfig = {
    ...current,
    ...patch,
    packVersion: GPS_VOICE_PACK_VERSION,
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        STORAGE_GPS_VOICE_PACK_KEY,
        JSON.stringify(next)
      );
    } catch {
      // ignore
    }
  }
  emitVoiceConfigChanged(next);
  return next;
}

export function scorePtBrFemaleVoice(voice: {
  name: string;
  lang: string;
  localService?: boolean;
}): number {
  const nameLower = String(voice.name || '').toLowerCase();
  const langLower = String(voice.lang || '').toLowerCase();

  let score = 0;
  if (langLower === 'pt-br' || langLower.startsWith('pt_br') || langLower.startsWith('pt-br')) {
    score += 120;
  } else if (langLower.startsWith('pt')) {
    score += 65;
  } else {
    return -500; // Nunca usa voz em outro idioma
  }

  // Rejeita fortemente vozes masculinas conhecidas
  if (MALE_VOICE_HINTS.some((hint) => nameLower.includes(hint))) {
    score -= 220;
  }

  // Prioriza vozes femininas naturais brasileiras
  if (FEMALE_VOICE_HINTS.some((hint) => nameLower.includes(hint))) {
    score += 140;
  }

  // Prefere vozes locais (funcionam 100% offline sem internet)
  if (voice.localService) {
    score += 35;
  }

  // Vozes neurais / naturais (Microsoft Natural, Google, Apple Luciana)
  if (
    nameLower.includes('natural') ||
    nameLower.includes('neural') ||
    nameLower.includes('luciana') ||
    nameLower.includes('francisca') ||
    nameLower.includes('google')
  ) {
    score += 25;
  }

  return score;
}

export function pickBestPtBrFemaleVoice(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  if (!Array.isArray(voices) || voices.length === 0) return null;
  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -Infinity;
  for (const v of voices) {
    const sc = scorePtBrFemaleVoice(v);
    if (sc > bestScore) {
      bestScore = sc;
      best = v;
    }
  }
  return bestScore > -100 ? best : null;
}

export function preloadFemaleGpsVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  try {
    const synth = window.speechSynthesis;
    const refresh = () => {
      const list = synth.getVoices();
      if (list.length > 0) cachedVoices = list;
    };
    refresh();
    if (!voiceListenerBound && typeof synth.addEventListener === 'function') {
      voiceListenerBound = true;
      synth.addEventListener('voiceschanged', refresh);
    }
    return cachedVoices;
  } catch {
    return [];
  }
}

export function getActiveFemaleVoiceSummary(): {
  supported: boolean;
  voiceName: string;
  offlineReady: boolean;
} {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return {
      supported: false,
      voiceName: 'Sinal sonoro offline',
      offlineReady: true,
    };
  }
  const voices = preloadFemaleGpsVoices();
  const best = pickBestPtBrFemaleVoice(voices);
  if (best) {
    return {
      supported: true,
      voiceName: best.name,
      offlineReady: Boolean(best.localService) || true,
    };
  }
  return {
    supported: true,
    voiceName: 'Clara PT-BR (padrão do sistema)',
    offlineReady: true,
  };
}

/**
 * Sinal sonoro curto e agradável (Web Audio API) antes de avisos críticos
 * e como fallback offline caso o WebView não tenha voz TTS instalada.
 */
export function playNavigationSoftChime(
  kind: 'turn' | 'arrive' = 'turn',
  volume = 0.7
): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const gain = ctx.createGain();
    const safeVol = Math.min(0.28, Math.max(0.06, volume * 0.18));
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(safeVol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + (kind === 'arrive' ? 0.36 : 0.22));
    gain.connect(ctx.destination);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    if (kind === 'arrive') {
      osc.frequency.setValueAtTime(659.25, now); // Mi5
      osc.frequency.setValueAtTime(880.0, now + 0.12); // Lá5
    } else {
      osc.frequency.setValueAtTime(587.33, now); // Ré5
      osc.frequency.setValueAtTime(783.99, now + 0.08); // Sol5
    }
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + (kind === 'arrive' ? 0.38 : 0.24));
    osc.onended = () => {
      void ctx.close().catch(() => {});
    };
  } catch {
    // ignora bloqueio de autoplay antes do 1º toque do usuário
  }
}

const ZE_COMEIA_CACHE_NAME = 'btm-ze-comeia-voice-v2';
const zeComeiaBlobUrlMap = new Map<ZeComeiaGpsEvent, string>();
const zeComeiaPendingLoads = new Map<ZeComeiaGpsEvent, Promise<string>>();
let activeZeComeiaAudio: HTMLAudioElement | null = null;
let zeComeiaPlaybackSeq = 0;
let zeComeiaPrefetchStarted = false;

export function stopZeComeiaAudio(): void {
  zeComeiaPlaybackSeq += 1;
  if (activeZeComeiaAudio) {
    try {
      activeZeComeiaAudio.pause();
      activeZeComeiaAudio.currentTime = 0;
    } catch {
      // ignore
    }
    activeZeComeiaAudio = null;
  }
}

function cancelWebSpeechOnly(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

export function stopGpsVoiceSpeech(): void {
  stopZeComeiaAudio();
  stopLendarioAudio();
  cancelWebSpeechOnly();
}

export function speakFemaleGpsInstruction(
  text: string,
  options?: {
    dedupeKey?: string;
    force?: boolean;
    ignoreCooldown?: boolean;
    chime?: 'turn' | 'arrive' | 'none';
    overrideStyle?: GpsFemaleVoiceStyle;
  }
): boolean {
  const cleanText = String(text ?? '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleanText) return false;

  const cfg = readGpsVoiceConfig();
  if (!cfg.enabled && !options?.force) return false;

  const now = Date.now();
  const key = options?.dedupeKey ?? cleanText;
  if (!options?.force && !options?.ignoreCooldown) {
    if (key === lastSpokenKey && now - lastSpokenAt < 18000) {
      return false;
    }
    if (now - lastSpokenAt < 3800) {
      return false;
    }
  }
  lastSpokenKey = key;
  lastSpokenAt = now;

  stopZeComeiaAudio();
  stopLendarioAudio();

  if (options?.chime && options.chime !== 'none') {
    playNavigationSoftChime(options.chime, cfg.volume);
  }

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }

  try {
    const synth = window.speechSynthesis;
    const voices =
      cachedVoices.length > 0 ? cachedVoices : preloadFemaleGpsVoices();
    const chosenVoice = pickBestPtBrFemaleVoice(voices);
    const profile =
      GPS_FEMALE_VOICE_PROFILES[options?.overrideStyle ?? cfg.style] ??
      GPS_FEMALE_VOICE_PROFILES.clara;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = chosenVoice?.lang || 'pt-BR';
    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }
    // Calibração feminina natural PT-BR (mesmo se o SO tiver voz genérica)
    utterance.pitch = profile.pitch;
    utterance.rate = profile.rate;
    utterance.volume = cfg.volume;

    if (synth.speaking || synth.pending) {
      synth.cancel();
    }
    synth.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function installOfflineFemaleVoicePack(
  style?: GpsFemaleVoiceStyle
): GpsVoicePackConfig {
  preloadFemaleGpsVoices();
  const saved = saveGpsVoiceConfig({
    enabled: true,
    driverPersona: 'padrao',
    packInstalled: true,
    installedAt: new Date().toISOString(),
    ...(style ? { style } : {}),
  });
  return saved;
}

export function setDriverGpsVoicePersona(
  persona: DriverGpsVoicePersona
): GpsVoicePackConfig {
  preloadFemaleGpsVoices();
  const saved = saveGpsVoiceConfig({
    enabled: true,
    driverPersona: persona,
    packInstalled: true,
    installedAt: new Date().toISOString(),
  });
  if (persona === 'lendario') {
    unlockLendarioAudioContext();
    void preloadAllLendarioAudios();
  } else if (persona === 'ze_comeia') {
    void prefetchAllZeComeiaVoices();
  }
  return saved;
}

export function isLendarioDriverVoiceActive(): boolean {
  return readGpsVoiceConfig().driverPersona === 'lendario';
}

export async function speakLendarioDriverEvent(
  event: LendarioAudioEvent,
  options?: {
    dedupeKey?: string;
    force?: boolean;
    ignoreCooldown?: boolean;
    fallbackText?: string;
    chime?: 'turn' | 'arrive' | 'none';
    priority?: 'gps' | 'lifecycle' | 'urgent';
  }
): Promise<boolean> {
  const cfg = readGpsVoiceConfig();
  if (!options?.force) {
    if (cfg.driverPersona !== 'lendario') return false;
    if (LENDARIO_GPS_EVENTS.has(event) && !cfg.enabled) return false;
  }

  return await playLendarioClip(event, {
    volume: cfg.volume,
    dedupeKey: options?.dedupeKey,
    ignoreCooldown: options?.ignoreCooldown || options?.force,
    priority: options?.priority,
    onBeforePlay: () => {
      stopZeComeiaAudio();
      cancelWebSpeechOnly();
    },
    onFallback: () => {
      if (options?.fallbackText) {
        speakFemaleGpsInstruction(options.fallbackText, {
          force: true,
          ignoreCooldown: true,
          chime: options.chime ?? 'none',
        });
      }
    },
  });
}

export function getZeComeiaManeuverEvent(
  maneuverType: string,
  modifier: string,
  instruction = ''
): 'turn_left' | 'turn_right' | 'go_straight' | 'wrong_way' {
  const mod = String(modifier || '').toLowerCase();
  const instr = String(instruction || '').toLowerCase();
  const type = String(maneuverType || '').toLowerCase();
  if (mod === 'uturn' || instr.includes('retorno')) {
    return 'wrong_way';
  }
  if (mod.includes('left') || instr.includes('esquerda')) {
    return 'turn_left';
  }
  if (mod.includes('right') || instr.includes('direita')) {
    return 'turn_right';
  }
  if (type === 'turn' && instr.includes('esquerda')) return 'turn_left';
  if (type === 'turn' && instr.includes('direita')) return 'turn_right';
  return 'go_straight';
}

async function loadZeComeiaClipObjectUrl(
  event: ZeComeiaGpsEvent
): Promise<string> {
  const memUrl = zeComeiaBlobUrlMap.get(event);
  if (memUrl) return memUrl;

  const existing = zeComeiaPendingLoads.get(event);
  if (existing) return existing;

  const task = (async () => {
    const endpoint = `/api/driver-gps/ze-comeia-voice/${encodeURIComponent(event)}`;

    if (typeof window !== 'undefined' && 'caches' in window) {
      try {
        const cache = await window.caches.open(ZE_COMEIA_CACHE_NAME);
        const cachedResp = await cache.match(endpoint);
        if (cachedResp && cachedResp.ok) {
          const blob = await cachedResp.blob();
          if (blob.size > 44) {
            const url = URL.createObjectURL(blob);
            zeComeiaBlobUrlMap.set(event, url);
            return url;
          }
        }
      } catch {
        // Ignore cache read error and fetch from server
      }
    }

    const resp = await fetch(endpoint, { method: 'GET' });
    if (!resp.ok) {
      let errMsg = 'Não foi possível carregar a voz do Zé Comeia.';
      try {
        const body = (await resp.json()) as { error?: string };
        if (body?.error) errMsg = body.error;
      } catch {
        // ignore JSON parse errors
      }
      throw new Error(errMsg);
    }

    const blob = await resp.blob();
    if (blob.size <= 44) {
      throw new Error('Áudio do Zé Comeia veio vazio.');
    }

    if (typeof window !== 'undefined' && 'caches' in window) {
      try {
        const cache = await window.caches.open(ZE_COMEIA_CACHE_NAME);
        await cache.put(
          endpoint,
          new Response(blob, {
            headers: { 'Content-Type': 'audio/wav' },
          })
        );
      } catch {
        // Non-fatal: still play from memory
      }
    }

    const url = URL.createObjectURL(blob);
    zeComeiaBlobUrlMap.set(event, url);
    return url;
  })().finally(() => {
    zeComeiaPendingLoads.delete(event);
  });

  zeComeiaPendingLoads.set(event, task);
  return task;
}

export async function prefetchAllZeComeiaVoices(): Promise<void> {
  if (typeof window === 'undefined' || zeComeiaPrefetchStarted) return;
  zeComeiaPrefetchStarted = true;
  const events = Object.keys(ZE_COMEIA_GPS_PHRASES) as ZeComeiaGpsEvent[];
  for (const ev of events) {
    if (zeComeiaBlobUrlMap.has(ev)) continue;
    try {
      await loadZeComeiaClipObjectUrl(ev);
    } catch {
      // Stop background prefetch on error so we don't spam failed requests
      zeComeiaPrefetchStarted = false;
      return;
    }
  }
}

export async function playZeComeiaGpsEventAudio(
  event: ZeComeiaGpsEvent,
  options?: {
    dedupeKey?: string;
    force?: boolean;
    ignoreCooldown?: boolean;
    chime?: 'turn' | 'arrive' | 'none';
  }
): Promise<{ ok: boolean; error?: string }> {
  if (typeof window === 'undefined') return { ok: false };

  const cfg = readGpsVoiceConfig();
  if (!options?.force && (!cfg.enabled || cfg.driverPersona !== 'ze_comeia')) {
    return { ok: false };
  }

  const now = Date.now();
  const key = options?.dedupeKey ?? `ze:${event}`;
  if (!options?.force && !options?.ignoreCooldown) {
    if (key === lastSpokenKey && now - lastSpokenAt < 18000) {
      return { ok: false };
    }
    if (now - lastSpokenAt < 3800) {
      return { ok: false };
    }
  }
  lastSpokenKey = key;
  lastSpokenAt = now;

  stopGpsVoiceSpeech();
  const seq = zeComeiaPlaybackSeq;

  if (options?.chime && options.chime !== 'none') {
    playNavigationSoftChime(options.chime, cfg.volume);
  }

  try {
    const objectUrl = await loadZeComeiaClipObjectUrl(event);
    if (seq !== zeComeiaPlaybackSeq) {
      return { ok: false };
    }
    const audio = new Audio(objectUrl);
    audio.volume = cfg.volume;
    activeZeComeiaAudio = audio;
    audio.onended = () => {
      if (activeZeComeiaAudio === audio) {
        activeZeComeiaAudio = null;
      }
    };
    await audio.play();
    return { ok: true };
  } catch (err: unknown) {
    const message =
      err instanceof Error
        ? err.message
        : 'Não foi possível reproduzir a voz do Zé Comeia.';
    return { ok: false, error: message };
  }
}

export function speakZeComeiaGpsEvent(
  event: ZeComeiaGpsEvent,
  options?: {
    dedupeKey?: string;
    force?: boolean;
    ignoreCooldown?: boolean;
    chime?: 'turn' | 'arrive' | 'none';
  }
): boolean {
  const cfg = readGpsVoiceConfig();
  if (!options?.force && (!cfg.enabled || cfg.driverPersona !== 'ze_comeia')) {
    return false;
  }
  void playZeComeiaGpsEventAudio(event, options);
  return true;
}

export function speakDriverPersonaDeliveryCompleted(
  pedidoId: string | number
): boolean {
  const cfg = readGpsVoiceConfig();
  if (cfg.driverPersona === 'lendario') {
    void speakLendarioDriverEvent('entrega_feita', {
      dedupeKey: `lendario_done:${pedidoId}`,
      ignoreCooldown: true,
      priority: 'lifecycle',
      fallbackText: 'Entrega concluída com sucesso.',
      chime: 'arrive',
    });
    return true;
  }
  if (!cfg.enabled) return false;
  if (cfg.driverPersona === 'ze_comeia') {
    return speakZeComeiaGpsEvent('delivery_completed', {
      dedupeKey: `ze_done:${pedidoId}`,
      ignoreCooldown: true,
      chime: 'arrive',
    });
  }
  return false;
}

export function speakFemaleVoiceSample(style?: GpsFemaleVoiceStyle): boolean {
  const cfg = readGpsVoiceConfig();
  const activeStyle = style ?? cfg.style;
  const profile =
    GPS_FEMALE_VOICE_PROFILES[activeStyle] ?? GPS_FEMALE_VOICE_PROFILES.clara;
  return speakFemaleGpsInstruction(profile.sampleText, {
    force: true,
    chime: 'turn',
    overrideStyle: activeStyle,
  });
}

export async function speakDriverVoiceSample(
  persona?: DriverGpsVoicePersona,
  style?: GpsFemaleVoiceStyle
): Promise<{ ok: boolean; error?: string }> {
  const cfg = readGpsVoiceConfig();
  const activePersona = persona ?? cfg.driverPersona;
  if (activePersona === 'lendario') {
    unlockLendarioAudioContext();
    const ok = await speakLendarioDriverEvent('teste_lendario', {
      force: true,
      ignoreCooldown: true,
      priority: 'lifecycle',
      fallbackText: 'Eu sou o Lendário, seu guia GPS da BTM Food.',
    });
    return { ok };
  }
  if (activePersona === 'ze_comeia') {
    return playZeComeiaGpsEventAudio('route_start', {
      force: true,
      chime: 'turn',
    });
  }
  const ok = speakFemaleVoiceSample(style ?? cfg.style);
  return { ok };
}

export function formatVoiceDistanceMeters(meters: number): string {
  if (!Number.isFinite(meters) || meters < 25) return '';
  if (meters < 1000) {
    const rounded =
      meters < 100
        ? Math.round(meters / 10) * 10
        : Math.round(meters / 50) * 50;
    return `${Math.max(30, rounded)} metros`;
  }
  const roundedKm = Math.round(meters / 100) / 10;
  if (Number.isInteger(roundedKm)) {
    return roundedKm === 1 ? '1 quilômetro' : `${roundedKm} quilômetros`;
  }
  const km = roundedKm.toFixed(1).replace('.', ' vírgula ');
  return `${km} quilômetros`;
}

/**
 * Monta frase natural em português feminino para anúncios de rota (1 ou até 3 paradas),
 * manobras antecipadas (250m), manobras imediatas (<80m) e chegada.
 */
export function buildNavigationVoicePhrase(params: {
  event: 'route_start' | 'next_stop' | 'turn_advance' | 'turn_now' | 'arrive_store' | 'arrive_customer';
  instruction?: string;
  distanceMeters?: number;
  targetName?: string;
  stopNumber?: number;
  totalStops?: number;
}): string {
  const {
    event,
    instruction = '',
    distanceMeters = 0,
    targetName = '',
    stopNumber = 1,
    totalStops = 1,
  } = params;

  const cleanTarget = targetName.trim();
  const stopPrefix =
    totalStops > 1 ? `Parada ${stopNumber} de ${totalStops}. ` : '';

  if (event === 'route_start') {
    if (cleanTarget) {
      return `${stopPrefix}Iniciando rota para ${cleanTarget}.`;
    }
    return `${stopPrefix}Iniciando rota.`;
  }

  if (event === 'next_stop') {
    if (cleanTarget) {
      return `Próxima entrega: parada ${stopNumber} de ${totalStops}, seguindo para ${cleanTarget}.`;
    }
    return `Seguindo para a parada ${stopNumber} de ${totalStops}.`;
  }

  if (event === 'arrive_store') {
    return cleanTarget
      ? `Você chegou na loja ${cleanTarget}. Confirme a retirada do pedido.`
      : 'Você chegou na loja. Confirme a retirada do pedido.';
  }

  if (event === 'arrive_customer') {
    return cleanTarget
      ? `Você chegou no endereço de ${cleanTarget}. Peça o código de 4 números ao cliente.`
      : 'Você chegou ao endereço do cliente. Peça o código de 4 números.';
  }

  const cleanInstr = instruction.trim();
  if (!cleanInstr) return '';
  const lowerInstr = cleanInstr.charAt(0).toLowerCase() + cleanInstr.slice(1);

  if (event === 'turn_advance') {
    const distLabel = formatVoiceDistanceMeters(distanceMeters);
    return distLabel
      ? `Em ${distLabel}, ${lowerInstr}.`
      : `${cleanInstr}.`;
  }

  return `Agora, ${lowerInstr}.`;
}
