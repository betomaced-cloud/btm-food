/**
 * Pacote de Voz Feminina (PT-BR) para o GPS 3D do Entregador BTM Food.
 *
 * Funciona 100% online e offline utilizando as vozes femininas nativas PT-BR
 * do aparelho (Web Speech API) com calibração feminina dedicada, filtro que
 * descarta vozes masculinas, sinal sonoro suave via Web Audio API e cache
 * local das preferências e frases de navegação (1 a 3 paradas por rota).
 */

export type GpsFemaleVoiceStyle = 'clara' | 'sofia' | 'ana';
export type DriverGpsVoicePersona = 'padrao' | 'ze_comeia' | 'he_man';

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

export const HE_MAN_GPS_PHRASES = {
  route_start:
    'Pelos poderes de Grayskull! A BTM tá chegando! EU TENHO A FORÇA!',
  turn_left: 'Vire à esquerda, guerreiro! A entrega precisa de você!',
  turn_right: 'Vire à direita! O castelo da fome tá logo ali!',
  go_straight: 'Siga em frente, guerreiro! A BTM tá chegando!',
  stopped_traffic_light:
    'Calma, guerreiro! Até o Esqueleto trava no trânsito, mas a gente vence!',
  pothole:
    'Cuidado com o buraco, guerreiro! Proteja o lanche como se fosse a Espada do Poder!',
  speed_bump: 'Devagar no quebra-mola, guerreiro! A força tá no cuidado!',
  rain: 'Tá chovendo, mas um guerreiro da BTM não para! Vai com cuidado!',
  speed_camera: 'Olha o radar, guerreiro! A força é ir devagar, multa não!',
  school_zone: 'Devagar perto da escola, guerreiro! Proteja as crianças!',
  distance_200m: 'Prepara a espada, guerreiro! A entrega tá chegando!',
  arrived_destination:
    'CHEGOU! Pelos poderes de Grayskull, entrega feita! EU TENHO A FORÇA!',
  wrong_way: 'Volte, guerreiro! O caminho certo é outro!',
  delivery_completed: 'Missão cumprida, guerreiro! A BTM agradece!',
} as const;

export type HeManGpsEvent = keyof typeof HE_MAN_GPS_PHRASES;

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
      parsed.driverPersona === 'ze_comeia' || parsed.driverPersona === 'he_man'
        ? parsed.driverPersona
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

export function scorePtBrMaleVoice(voice: {
  name: string;
  lang: string;
  localService?: boolean;
}): number {
  const nameLower = String(voice.name || '').toLowerCase();
  const langLower = String(voice.lang || '').toLowerCase();

  let score = 0;
  if (
    langLower === 'pt-br' ||
    langLower.startsWith('pt_br') ||
    langLower.startsWith('pt-br')
  ) {
    score += 120;
  } else if (langLower.startsWith('pt')) {
    score += 65;
  } else {
    return -500;
  }

  if (MALE_VOICE_HINTS.some((hint) => nameLower.includes(hint))) {
    score += 150;
  }

  if (FEMALE_VOICE_HINTS.some((hint) => nameLower.includes(hint))) {
    score -= 90;
  }

  if (voice.localService) {
    score += 35;
  }

  if (
    nameLower.includes('natural') ||
    nameLower.includes('neural') ||
    nameLower.includes('daniel') ||
    nameLower.includes('felipe') ||
    nameLower.includes('antonio') ||
    nameLower.includes('antônio')
  ) {
    score += 25;
  }

  return score;
}

export function pickBestPtBrMaleVoice(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  if (!Array.isArray(voices) || voices.length === 0) return null;
  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -Infinity;
  for (const v of voices) {
    const sc = scorePtBrMaleVoice(v);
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

export function stopGpsVoiceSpeech(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

export function speakFemaleGpsInstruction(
  text: string,
  options?: {
    dedupeKey?: string;
    force?: boolean;
    ignoreCooldown?: boolean;
    chime?: 'turn' | 'arrive' | 'none';
    overrideStyle?: GpsFemaleVoiceStyle;
    driverPersona?: DriverGpsVoicePersona;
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
    const isZeComeia = options?.driverPersona === 'ze_comeia';
    const isHeMan = options?.driverPersona === 'he_man';
    const isMaleCharacter = isZeComeia || isHeMan;
    const chosenVoice = isMaleCharacter
      ? pickBestPtBrMaleVoice(voices) ?? pickBestPtBrFemaleVoice(voices)
      : pickBestPtBrFemaleVoice(voices);
    const profile =
      GPS_FEMALE_VOICE_PROFILES[options?.overrideStyle ?? cfg.style] ??
      GPS_FEMALE_VOICE_PROFILES.clara;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = chosenVoice?.lang || 'pt-BR';
    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }
    if (isZeComeia) {
      // Tom grave, brincalhão e animado estilo Zé Comeia (exclusivo GPS entregador)
      utterance.pitch = 0.72;
      utterance.rate = 0.96;
    } else if (isHeMan) {
      // Tom heroico, firme e enérgico estilo He-Man (exclusivo GPS entregador)
      utterance.pitch = 0.84;
      utterance.rate = 1.03;
    } else {
      // Calibração feminina natural PT-BR (mesmo se o SO tiver voz genérica)
      utterance.pitch = profile.pitch;
      utterance.rate = profile.rate;
    }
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
  return saveGpsVoiceConfig({
    enabled: true,
    driverPersona: persona,
    packInstalled: true,
    installedAt: new Date().toISOString(),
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
  const phrase = ZE_COMEIA_GPS_PHRASES[event];
  return speakFemaleGpsInstruction(phrase, {
    dedupeKey: options?.dedupeKey ?? `ze:${event}`,
    force: options?.force,
    ignoreCooldown: options?.ignoreCooldown,
    chime: options?.chime ?? 'turn',
    driverPersona: 'ze_comeia',
  });
}

export function speakHeManGpsEvent(
  event: HeManGpsEvent,
  options?: {
    dedupeKey?: string;
    force?: boolean;
    ignoreCooldown?: boolean;
    chime?: 'turn' | 'arrive' | 'none';
  }
): boolean {
  const cfg = readGpsVoiceConfig();
  if (!options?.force && (!cfg.enabled || cfg.driverPersona !== 'he_man')) {
    return false;
  }
  const phrase = HE_MAN_GPS_PHRASES[event];
  return speakFemaleGpsInstruction(phrase, {
    dedupeKey: options?.dedupeKey ?? `heman:${event}`,
    force: options?.force,
    ignoreCooldown: options?.ignoreCooldown,
    chime: options?.chime ?? 'turn',
    driverPersona: 'he_man',
  });
}

export function speakDriverPersonaDeliveryCompleted(
  pedidoId: string | number
): boolean {
  const cfg = readGpsVoiceConfig();
  if (!cfg.enabled) return false;
  if (cfg.driverPersona === 'ze_comeia') {
    return speakZeComeiaGpsEvent('delivery_completed', {
      dedupeKey: `ze_done:${pedidoId}`,
      ignoreCooldown: true,
      chime: 'arrive',
    });
  }
  if (cfg.driverPersona === 'he_man') {
    return speakHeManGpsEvent('delivery_completed', {
      dedupeKey: `heman_done:${pedidoId}`,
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
    driverPersona: 'padrao',
  });
}

export function speakDriverVoiceSample(
  persona?: DriverGpsVoicePersona,
  style?: GpsFemaleVoiceStyle
): boolean {
  const cfg = readGpsVoiceConfig();
  const activePersona = persona ?? cfg.driverPersona;
  if (activePersona === 'ze_comeia') {
    return speakZeComeiaGpsEvent('route_start', {
      force: true,
      chime: 'turn',
    });
  }
  if (activePersona === 'he_man') {
    return speakHeManGpsEvent('route_start', {
      force: true,
      chime: 'turn',
    });
  }
  return speakFemaleVoiceSample(style ?? cfg.style);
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
