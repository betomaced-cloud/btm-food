// src/lib/lendario-voice.ts
/**
* Pacote de Voz "Lendário" — exclusivo do App Entregador BTM Food.
*
* Todos os 19 arquivos MP3 ficam empacotados localmente dentro do app em
* `/assets/audios_btm/<arquivo>.mp3` (incluídos no bundle dist/, no APK Capacitor
* e no pré-cache offline do Service Worker), tocando direto da memória local
* sem baixar da internet na hora de reproduzir.
*/
var LENDARIO_AUDIO_FILES = {
	ficou_online: "/assets/audios_btm/ficou_online.mp3",
	nova_entrega: "/assets/audios_btm/nova_entrega.mp3",
	seguir_loja: "/assets/audios_btm/seguir_loja.mp3",
	chegou_loja: "/assets/audios_btm/chegou_loja.mp3",
	saiu_entrega: "/assets/audios_btm/saiu_entrega.mp3",
	virar_direita: "/assets/audios_btm/virar_direita.mp3",
	virar_esquerda: "/assets/audios_btm/virar_esquerda.mp3",
	seguir_reto: "/assets/audios_btm/seguir_reto.mp3",
	errou_caminho: "/assets/audios_btm/errou_caminho.mp3",
	chegou_cliente: "/assets/audios_btm/chegou_cliente.mp3",
	entrega_feita: "/assets/audios_btm/entrega_feita.mp3",
	sem_entrega: "/assets/audios_btm/sem_entrega.mp3",
	fim_turno: "/assets/audios_btm/fim_turno.mp3",
	radar: "/assets/audios_btm/radar.mp3",
	"200m_direita": "/assets/audios_btm/200m_direita.mp3",
	"200m_esquerda": "/assets/audios_btm/200m_esquerda.mp3",
	rotatoria: "/assets/audios_btm/rotatoria.mp3",
	retorno: "/assets/audios_btm/retorno.mp3",
	semaforo: "/assets/audios_btm/semaforo.mp3",
	teste_lendario: "/assets/audios_btm/teste_lendario.mp3"
};
Object.values(LENDARIO_AUDIO_FILES);
var LENDARIO_GPS_EVENTS = /* @__PURE__ */ new Set([
	"virar_direita",
	"virar_esquerda",
	"seguir_reto",
	"errou_caminho",
	"200m_direita",
	"200m_esquerda",
	"rotatoria",
	"retorno",
	"radar",
	"semaforo"
]);
var GPS_REPEAT_COOLDOWN_MS = 2e4;
var audioCtx = null;
var rawBytesCache = /* @__PURE__ */ new Map();
var rawBytesPending = /* @__PURE__ */ new Map();
var decodedBufferCache = /* @__PURE__ */ new Map();
var decodedBufferPending = /* @__PURE__ */ new Map();
var activeSource = null;
var activeHtmlAudio = null;
var activeEvent = null;
var activePriority = null;
var playbackSeq = 0;
var urgentAlertLock = false;
var preloadStarted = false;
var lastGpsEventAt = /* @__PURE__ */ new Map();
var lastDedupeAt = /* @__PURE__ */ new Map();
function getAudioContextConstructor() {
	if (typeof window === "undefined") return null;
	const w = window;
	return window.AudioContext || w.webkitAudioContext || null;
}
function ensureAudioContext() {
	if (audioCtx && audioCtx.state !== "closed") return audioCtx;
	const Ctx = getAudioContextConstructor();
	if (!Ctx) return null;
	try {
		audioCtx = new Ctx();
		return audioCtx;
	} catch {
		return null;
	}
}
function unlockLendarioAudioContext() {
	const ctx = ensureAudioContext();
	if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
}
function setLendarioUrgentAlertLock(locked) {
	urgentAlertLock = locked;
	if (locked && activePriority !== "urgent") stopLendarioAudio();
}
function isLendarioPlaying() {
	return Boolean(activeSource || activeHtmlAudio);
}
function stopLendarioAudio() {
	playbackSeq += 1;
	activeEvent = null;
	activePriority = null;
	if (activeSource) {
		try {
			activeSource.onended = null;
			activeSource.stop();
			activeSource.disconnect();
		} catch {}
		activeSource = null;
	}
	if (activeHtmlAudio) {
		try {
			activeHtmlAudio.onended = null;
			activeHtmlAudio.onerror = null;
			activeHtmlAudio.pause();
			activeHtmlAudio.currentTime = 0;
		} catch {}
		activeHtmlAudio = null;
	}
}
function fetchLocalMp3Bytes(event) {
	const cached = rawBytesCache.get(event);
	if (cached) return Promise.resolve(cached);
	const pending = rawBytesPending.get(event);
	if (pending) return pending;
	if (typeof fetch !== "function") return Promise.resolve(null);
	const url = LENDARIO_AUDIO_FILES[event];
	const task = fetch(url, {
		method: "GET",
		cache: "force-cache"
	}).then(async (res) => {
		if (!res.ok) return null;
		const buf = await res.arrayBuffer();
		if (!buf || buf.byteLength < 64) return null;
		rawBytesCache.set(event, buf);
		return buf;
	}).catch(() => null).finally(() => {
		rawBytesPending.delete(event);
	});
	rawBytesPending.set(event, task);
	return task;
}
async function ensureDecodedBuffer(event) {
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
async function preloadAllLendarioAudios() {
	if (typeof window === "undefined" || preloadStarted) return;
	preloadStarted = true;
	const priorityOrder = [
		"nova_entrega",
		"ficou_online",
		"seguir_loja",
		"chegou_loja",
		"saiu_entrega",
		"chegou_cliente",
		"entrega_feita",
		"fim_turno",
		...Object.keys(LENDARIO_AUDIO_FILES).filter((e) => ![
			"nova_entrega",
			"ficou_online",
			"seguir_loja",
			"chegou_loja",
			"saiu_entrega",
			"chegou_cliente",
			"entrega_feita",
			"fim_turno"
		].includes(e))
	];
	for (const ev of priorityOrder) try {
		await fetchLocalMp3Bytes(ev);
	} catch {}
}
function playHtmlFallback(url, volume, seq, event, priority) {
	if (typeof Audio === "undefined" || seq !== playbackSeq) return Promise.resolve(false);
	return new Promise((resolve) => {
		let settled = false;
		let audio = null;
		const finish = (ok) => {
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
			audio.volume = Math.min(1, Math.max(.2, volume));
			audio.preload = "auto";
			activeHtmlAudio = audio;
			activeEvent = event;
			activePriority = priority;
			audio.onended = () => finish(true);
			audio.onerror = () => finish(false);
			const p = audio.play();
			if (p && typeof p.catch === "function") p.catch(() => finish(false));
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
async function playLendarioClip(event, options) {
	if (typeof window === "undefined") return false;
	const isGps = LENDARIO_GPS_EVENTS.has(event);
	const priority = options?.priority ?? (event === "nova_entrega" ? "urgent" : isGps ? "gps" : "lifecycle");
	if (urgentAlertLock && priority !== "urgent") return false;
	if (priority === "gps" && isLendarioPlaying() && (activePriority === "urgent" || activePriority === "lifecycle")) return false;
	const now = Date.now();
	if (isGps && !options?.ignoreCooldown) {
		if (now - (lastGpsEventAt.get(event) ?? 0) < GPS_REPEAT_COOLDOWN_MS) return false;
	}
	if (options?.dedupeKey && !options?.ignoreCooldown) {
		const prevDedupeAt = lastDedupeAt.get(options.dedupeKey) ?? 0;
		const windowMs = isGps ? GPS_REPEAT_COOLDOWN_MS : 6e4;
		if (now - prevDedupeAt < windowMs) return false;
	}
	if (isGps) lastGpsEventAt.set(event, now);
	if (options?.dedupeKey) lastDedupeAt.set(options.dedupeKey, now);
	stopLendarioAudio();
	options?.onBeforePlay?.();
	const seq = playbackSeq;
	const volume = typeof options?.volume === "number" && Number.isFinite(options.volume) ? Math.min(1, Math.max(.2, options.volume)) : 1;
	try {
		const ctx = ensureAudioContext();
		if (ctx) {
			if (ctx.state === "suspended") try {
				await ctx.resume();
			} catch {}
			if (seq !== playbackSeq) return false;
			const buffer = await ensureDecodedBuffer(event);
			if (seq !== playbackSeq) return false;
			if (buffer && ctx.state === "running") {
				if (await new Promise((resolve) => {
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
							} catch {}
							resolve(true);
						};
						source.start(0);
					} catch {
						resolve(false);
					}
				})) return true;
				if (seq !== playbackSeq) return false;
			}
		}
		if (await playHtmlFallback(LENDARIO_AUDIO_FILES[event], volume, seq, event, priority)) return true;
		if (seq !== playbackSeq) return false;
	} catch {}
	try {
		options?.onFallback?.();
	} catch {}
	return false;
}
/**
* Traduz a manobra real do GPS para o áudio exato do pacote Lendário.
*/
function getLendarioManeuverClip(maneuverType, modifier, instruction = "", phase = "now") {
	const type = String(maneuverType || "").toLowerCase();
	const mod = String(modifier || "").toLowerCase();
	const instr = String(instruction || "").toLowerCase();
	const isRoundabout = type === "roundabout" || type === "rotary" || type === "roundabout turn" || type === "exit roundabout" || type === "exit rotary" || instr.includes("rotatória") || instr.includes("rotatoria");
	const isUturn = mod === "uturn" || instr.includes("retorno");
	const isRight = mod.includes("right") || instr.includes("direita");
	const isLeft = mod.includes("left") || instr.includes("esquerda");
	if (phase === "advance_200m") {
		if (isRight && !isRoundabout && !isUturn) return "200m_direita";
		if (isLeft && !isRoundabout && !isUturn) return "200m_esquerda";
		if (isRoundabout) return "rotatoria";
		if (isUturn) return "retorno";
		return null;
	}
	if (isRoundabout) return "rotatoria";
	if (isUturn) return "retorno";
	if (isRight) return "virar_direita";
	if (isLeft) return "virar_esquerda";
	return "seguir_reto";
}
// src/lib/gps-voice-navigation.ts
/**
* Pacote de Voz Feminina (PT-BR) para o GPS 3D do Entregador BTM Food.
*
* Funciona 100% online e offline utilizando as vozes femininas nativas PT-BR
* do aparelho (Web Speech API) com calibração feminina dedicada, filtro que
* descarta vozes masculinas, sinal sonoro suave via Web Audio API e cache
* local das preferências e frases de navegação (1 a 3 paradas por rota).
*/
var GPS_VOICE_PACK_VERSION = "pt-BR-female-v1";
var STORAGE_GPS_VOICE_PACK_KEY = "btm_gps_voice_pack_v2";
var GPS_VOICE_CONFIG_EVENT = "btm:gps-voice-config-changed";
var GPS_FEMALE_VOICE_PROFILES = {
	clara: {
		id: "clara",
		name: "Clara (Feminina · Padrão)",
		subtitle: "Clara, nítida e firme para pilotar no trânsito",
		pitch: 1.12,
		rate: 1.02,
		sampleText: "Olá! Eu sou a Clara, a voz feminina do GPS BTM Food. Em 200 metros, vire à direita e siga até o cliente."
	},
	sofia: {
		id: "sofia",
		name: "Sofia (Feminina · Suave)",
		subtitle: "Tom calmo e pausado, fácil de entender",
		pitch: 1.07,
		rate: .95,
		sampleText: "Olá! Eu sou a Sofia do BTM Food. Siga em frente e mantenha-se à esquerda na próxima rua."
	},
	ana: {
		id: "ana",
		name: "Ana (Feminina · Rápida)",
		subtitle: "Avisos diretos e ágeis para rotas com 2 ou 3 entregas",
		pitch: 1.16,
		rate: 1.09,
		sampleText: "Olá! Eu sou a Ana do BTM Food. Parada 1 de 3 concluída. Seguindo para o próximo cliente."
	}
};
var ZE_COMEIA_GPS_PHRASES = {
	route_start: "A BTM tá chegando! Segura o garfo que a fome vai embora!",
	stopped_traffic_light: "Anda, sinal! Meu bucho tá roncando mais que moto!",
	turn_left: "Vira à esquerda, que o cheirinho já tá me deixando com fome!",
	turn_right: "Vira à direita, é logo ali, não come o pedido não, hein!",
	go_straight: "Siga em frente, segura a fome que já tá perto!",
	long_route: "Calma, bucho, já tá chegando! A BTM tá vindo!",
	distance_200m: "Prepara a mesa que a BTM chegou e eu tô com uma fome!",
	arrived_destination: "Chegou! BTM na sua porta, pode abrir que o cheirinho já chegou primeiro!",
	wrong_way: "Eita, passou da casa! Volta que a fome não espera não!",
	delivery_completed: "Entrega feita! BTM agradece, até a próxima fome!"
};
var DEFAULT_VOICE_CONFIG = {
	enabled: true,
	style: "clara",
	driverPersona: "lendario",
	volume: 1,
	packInstalled: true,
	installedAt: null,
	packVersion: GPS_VOICE_PACK_VERSION
};
var FEMALE_VOICE_HINTS = [
	"luciana",
	"francisca",
	"maria",
	"camila",
	"vitoria",
	"vitória",
	"raquel",
	"fernanda",
	"leticia",
	"letícia",
	"thalita",
	"yara",
	"brenda",
	"elza",
	"giovanna",
	"leila",
	"manuela",
	"heloisa",
	"heloísa",
	"joana",
	"ines",
	"inês",
	"catarina",
	"female",
	"feminina",
	"woman",
	"pt-br-x-ptd",
	"pt-br-x-pte",
	"pt-br-x-afs",
	"google português do brasil",
	"google portugues do brasil"
];
var MALE_VOICE_HINTS = [
	"daniel",
	"felipe",
	"antonio",
	"antônio",
	"fabio",
	"fábio",
	"humberto",
	"donato",
	"julio",
	"júlio",
	"nicolau",
	"valerio",
	"valério",
	"ricardo",
	"tiago",
	"duarte",
	"cristiano",
	"pedro",
	"carlos",
	"paulo",
	"rodrigo",
	"male",
	"masculin",
	"man "
];
var cachedVoices = [];
var voiceListenerBound = false;
var lastSpokenKey = "";
var lastSpokenAt = 0;
function emitVoiceConfigChanged(cfg) {
	if (typeof window === "undefined") return;
	try {
		window.dispatchEvent(new CustomEvent(GPS_VOICE_CONFIG_EVENT, { detail: cfg }));
	} catch {}
}
function readGpsVoiceConfig() {
	if (typeof window === "undefined") return { ...DEFAULT_VOICE_CONFIG };
	try {
		const raw = window.localStorage.getItem(STORAGE_GPS_VOICE_PACK_KEY);
		if (!raw) return { ...DEFAULT_VOICE_CONFIG };
		const parsed = JSON.parse(raw);
		const style = parsed.style === "sofia" || parsed.style === "ana" ? parsed.style : "clara";
		const driverPersona = parsed.driverPersona === "padrao" ? "padrao" : parsed.driverPersona === "ze_comeia" ? "ze_comeia" : "lendario";
		const volume = typeof parsed.volume === "number" && Number.isFinite(parsed.volume) ? Math.min(1, Math.max(.3, parsed.volume)) : 1;
		return {
			enabled: parsed.enabled !== false,
			style,
			driverPersona,
			volume,
			packInstalled: parsed.packInstalled !== false,
			installedAt: typeof parsed.installedAt === "string" ? parsed.installedAt : null,
			packVersion: GPS_VOICE_PACK_VERSION
		};
	} catch {
		return { ...DEFAULT_VOICE_CONFIG };
	}
}
function saveGpsVoiceConfig(patch) {
	const next = {
		...readGpsVoiceConfig(),
		...patch,
		packVersion: GPS_VOICE_PACK_VERSION
	};
	if (typeof window !== "undefined") try {
		window.localStorage.setItem(STORAGE_GPS_VOICE_PACK_KEY, JSON.stringify(next));
	} catch {}
	emitVoiceConfigChanged(next);
	return next;
}
function scorePtBrFemaleVoice(voice) {
	const nameLower = String(voice.name || "").toLowerCase();
	const langLower = String(voice.lang || "").toLowerCase();
	let score = 0;
	if (langLower === "pt-br" || langLower.startsWith("pt_br") || langLower.startsWith("pt-br")) score += 120;
	else if (langLower.startsWith("pt")) score += 65;
	else return -500;
	if (MALE_VOICE_HINTS.some((hint) => nameLower.includes(hint))) score -= 220;
	if (FEMALE_VOICE_HINTS.some((hint) => nameLower.includes(hint))) score += 140;
	if (voice.localService) score += 35;
	if (nameLower.includes("natural") || nameLower.includes("neural") || nameLower.includes("luciana") || nameLower.includes("francisca") || nameLower.includes("google")) score += 25;
	return score;
}
function pickBestPtBrFemaleVoice(voices) {
	if (!Array.isArray(voices) || voices.length === 0) return null;
	let best = null;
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
function preloadFemaleGpsVoices() {
	if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
	try {
		const synth = window.speechSynthesis;
		const refresh = () => {
			const list = synth.getVoices();
			if (list.length > 0) cachedVoices = list;
		};
		refresh();
		if (!voiceListenerBound && typeof synth.addEventListener === "function") {
			voiceListenerBound = true;
			synth.addEventListener("voiceschanged", refresh);
		}
		return cachedVoices;
	} catch {
		return [];
	}
}
/**
* Sinal sonoro curto e agradável (Web Audio API) antes de avisos críticos
* e como fallback offline caso o WebView não tenha voz TTS instalada.
*/
function playNavigationSoftChime(kind = "turn", volume = .7) {
	if (typeof window === "undefined") return;
	try {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return;
		const ctx = new AudioCtx();
		const now = ctx.currentTime;
		const gain = ctx.createGain();
		const safeVol = Math.min(.28, Math.max(.06, volume * .18));
		gain.gain.setValueAtTime(.001, now);
		gain.gain.exponentialRampToValueAtTime(safeVol, now + .02);
		gain.gain.exponentialRampToValueAtTime(8e-4, now + (kind === "arrive" ? .36 : .22));
		gain.connect(ctx.destination);
		const osc = ctx.createOscillator();
		osc.type = "sine";
		if (kind === "arrive") {
			osc.frequency.setValueAtTime(659.25, now);
			osc.frequency.setValueAtTime(880, now + .12);
		} else {
			osc.frequency.setValueAtTime(587.33, now);
			osc.frequency.setValueAtTime(783.99, now + .08);
		}
		osc.connect(gain);
		osc.start(now);
		osc.stop(now + (kind === "arrive" ? .38 : .24));
		osc.onended = () => {
			ctx.close().catch(() => {});
		};
	} catch {}
}
var ZE_COMEIA_CACHE_NAME = "btm-ze-comeia-voice-v2";
var zeComeiaBlobUrlMap = /* @__PURE__ */ new Map();
var zeComeiaPendingLoads = /* @__PURE__ */ new Map();
var activeZeComeiaAudio = null;
var zeComeiaPlaybackSeq = 0;
var zeComeiaPrefetchStarted = false;
function stopZeComeiaAudio() {
	zeComeiaPlaybackSeq += 1;
	if (activeZeComeiaAudio) {
		try {
			activeZeComeiaAudio.pause();
			activeZeComeiaAudio.currentTime = 0;
		} catch {}
		activeZeComeiaAudio = null;
	}
}
function cancelWebSpeechOnly() {
	if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
	try {
		window.speechSynthesis.cancel();
	} catch {}
}
function stopGpsVoiceSpeech() {
	stopZeComeiaAudio();
	stopLendarioAudio();
	cancelWebSpeechOnly();
}
function speakFemaleGpsInstruction(text, options) {
	const cleanText = String(text ?? "").replace(/\s+/g, " ").trim();
	if (!cleanText) return false;
	const cfg = readGpsVoiceConfig();
	if (!cfg.enabled && !options?.force) return false;
	const now = Date.now();
	const key = options?.dedupeKey ?? cleanText;
	if (!options?.force && !options?.ignoreCooldown) {
		if (key === lastSpokenKey && now - lastSpokenAt < 18e3) return false;
		if (now - lastSpokenAt < 3800) return false;
	}
	lastSpokenKey = key;
	lastSpokenAt = now;
	stopZeComeiaAudio();
	stopLendarioAudio();
	if (options?.chime && options.chime !== "none") playNavigationSoftChime(options.chime, cfg.volume);
	if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
	try {
		const synth = window.speechSynthesis;
		const chosenVoice = pickBestPtBrFemaleVoice(cachedVoices.length > 0 ? cachedVoices : preloadFemaleGpsVoices());
		const profile = GPS_FEMALE_VOICE_PROFILES[options?.overrideStyle ?? cfg.style] ?? GPS_FEMALE_VOICE_PROFILES.clara;
		const utterance = new SpeechSynthesisUtterance(cleanText);
		utterance.lang = chosenVoice?.lang || "pt-BR";
		if (chosenVoice) utterance.voice = chosenVoice;
		utterance.pitch = profile.pitch;
		utterance.rate = profile.rate;
		utterance.volume = cfg.volume;
		if (synth.speaking || synth.pending) synth.cancel();
		synth.speak(utterance);
		return true;
	} catch {
		return false;
	}
}
function installOfflineFemaleVoicePack(style) {
	preloadFemaleGpsVoices();
	return saveGpsVoiceConfig({
		enabled: true,
		driverPersona: "padrao",
		packInstalled: true,
		installedAt: (/* @__PURE__ */ new Date()).toISOString(),
		...style ? { style } : {}
	});
}
function setDriverGpsVoicePersona(persona) {
	preloadFemaleGpsVoices();
	const saved = saveGpsVoiceConfig({
		enabled: true,
		driverPersona: persona,
		packInstalled: true,
		installedAt: (/* @__PURE__ */ new Date()).toISOString()
	});
	if (persona === "lendario") {
		unlockLendarioAudioContext();
		preloadAllLendarioAudios();
	} else if (persona === "ze_comeia") prefetchAllZeComeiaVoices();
	return saved;
}
async function speakLendarioDriverEvent(event, options) {
	const cfg = readGpsVoiceConfig();
	if (!options?.force) {
		if (cfg.driverPersona !== "lendario") return false;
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
			if (options?.fallbackText) speakFemaleGpsInstruction(options.fallbackText, {
				force: true,
				ignoreCooldown: true,
				chime: options.chime ?? "none"
			});
		}
	});
}
function getZeComeiaManeuverEvent(maneuverType, modifier, instruction = "") {
	const mod = String(modifier || "").toLowerCase();
	const instr = String(instruction || "").toLowerCase();
	const type = String(maneuverType || "").toLowerCase();
	if (mod === "uturn" || instr.includes("retorno")) return "wrong_way";
	if (mod.includes("left") || instr.includes("esquerda")) return "turn_left";
	if (mod.includes("right") || instr.includes("direita")) return "turn_right";
	if (type === "turn" && instr.includes("esquerda")) return "turn_left";
	if (type === "turn" && instr.includes("direita")) return "turn_right";
	return "go_straight";
}
async function loadZeComeiaClipObjectUrl(event) {
	const memUrl = zeComeiaBlobUrlMap.get(event);
	if (memUrl) return memUrl;
	const existing = zeComeiaPendingLoads.get(event);
	if (existing) return existing;
	const task = (async () => {
		const endpoint = `/api/driver-gps/ze-comeia-voice/${encodeURIComponent(event)}`;
		if (typeof window !== "undefined" && "caches" in window) try {
			const cachedResp = await (await window.caches.open(ZE_COMEIA_CACHE_NAME)).match(endpoint);
			if (cachedResp && cachedResp.ok) {
				const blob = await cachedResp.blob();
				if (blob.size > 44) {
					const url = URL.createObjectURL(blob);
					zeComeiaBlobUrlMap.set(event, url);
					return url;
				}
			}
		} catch {}
		const resp = await fetch(endpoint, { method: "GET" });
		if (!resp.ok) {
			let errMsg = "Não foi possível carregar a voz do Zé Comeia.";
			try {
				const body = await resp.json();
				if (body?.error) errMsg = body.error;
			} catch {}
			throw new Error(errMsg);
		}
		const blob = await resp.blob();
		if (blob.size <= 44) throw new Error("Áudio do Zé Comeia veio vazio.");
		if (typeof window !== "undefined" && "caches" in window) try {
			await (await window.caches.open(ZE_COMEIA_CACHE_NAME)).put(endpoint, new Response(blob, { headers: { "Content-Type": "audio/wav" } }));
		} catch {}
		const url = URL.createObjectURL(blob);
		zeComeiaBlobUrlMap.set(event, url);
		return url;
	})().finally(() => {
		zeComeiaPendingLoads.delete(event);
	});
	zeComeiaPendingLoads.set(event, task);
	return task;
}
async function prefetchAllZeComeiaVoices() {
	if (typeof window === "undefined" || zeComeiaPrefetchStarted) return;
	zeComeiaPrefetchStarted = true;
	const events = Object.keys(ZE_COMEIA_GPS_PHRASES);
	for (const ev of events) {
		if (zeComeiaBlobUrlMap.has(ev)) continue;
		try {
			await loadZeComeiaClipObjectUrl(ev);
		} catch {
			zeComeiaPrefetchStarted = false;
			return;
		}
	}
}
async function playZeComeiaGpsEventAudio(event, options) {
	if (typeof window === "undefined") return { ok: false };
	const cfg = readGpsVoiceConfig();
	if (!options?.force && (!cfg.enabled || cfg.driverPersona !== "ze_comeia")) return { ok: false };
	const now = Date.now();
	const key = options?.dedupeKey ?? `ze:${event}`;
	if (!options?.force && !options?.ignoreCooldown) {
		if (key === lastSpokenKey && now - lastSpokenAt < 18e3) return { ok: false };
		if (now - lastSpokenAt < 3800) return { ok: false };
	}
	lastSpokenKey = key;
	lastSpokenAt = now;
	stopGpsVoiceSpeech();
	const seq = zeComeiaPlaybackSeq;
	if (options?.chime && options.chime !== "none") playNavigationSoftChime(options.chime, cfg.volume);
	try {
		const objectUrl = await loadZeComeiaClipObjectUrl(event);
		if (seq !== zeComeiaPlaybackSeq) return { ok: false };
		const audio = new Audio(objectUrl);
		audio.volume = cfg.volume;
		activeZeComeiaAudio = audio;
		audio.onended = () => {
			if (activeZeComeiaAudio === audio) activeZeComeiaAudio = null;
		};
		await audio.play();
		return { ok: true };
	} catch (err) {
		return {
			ok: false,
			error: err instanceof Error ? err.message : "Não foi possível reproduzir a voz do Zé Comeia."
		};
	}
}
function speakZeComeiaGpsEvent(event, options) {
	const cfg = readGpsVoiceConfig();
	if (!options?.force && (!cfg.enabled || cfg.driverPersona !== "ze_comeia")) return false;
	playZeComeiaGpsEventAudio(event, options);
	return true;
}
function speakDriverPersonaDeliveryCompleted(pedidoId) {
	const cfg = readGpsVoiceConfig();
	if (cfg.driverPersona === "lendario") {
		speakLendarioDriverEvent("entrega_feita", {
			dedupeKey: `lendario_done:${pedidoId}`,
			ignoreCooldown: true,
			priority: "lifecycle",
			fallbackText: "Entrega concluída com sucesso.",
			chime: "arrive"
		});
		return true;
	}
	if (!cfg.enabled) return false;
	if (cfg.driverPersona === "ze_comeia") return speakZeComeiaGpsEvent("delivery_completed", {
		dedupeKey: `ze_done:${pedidoId}`,
		ignoreCooldown: true,
		chime: "arrive"
	});
	return false;
}
function speakFemaleVoiceSample(style) {
	const cfg = readGpsVoiceConfig();
	const activeStyle = style ?? cfg.style;
	return speakFemaleGpsInstruction((GPS_FEMALE_VOICE_PROFILES[activeStyle] ?? GPS_FEMALE_VOICE_PROFILES.clara).sampleText, {
		force: true,
		chime: "turn",
		overrideStyle: activeStyle
	});
}
async function speakDriverVoiceSample(persona, style) {
	const cfg = readGpsVoiceConfig();
	const activePersona = persona ?? cfg.driverPersona;
	if (activePersona === "lendario") {
		unlockLendarioAudioContext();
		return { ok: await speakLendarioDriverEvent("teste_lendario", {
			force: true,
			ignoreCooldown: true,
			priority: "lifecycle",
			fallbackText: "Eu sou o Lendário, seu guia GPS da BTM Food."
		}) };
	}
	if (activePersona === "ze_comeia") return playZeComeiaGpsEventAudio("route_start", {
		force: true,
		chime: "turn"
	});
	return { ok: speakFemaleVoiceSample(style ?? cfg.style) };
}
function formatVoiceDistanceMeters(meters) {
	if (!Number.isFinite(meters) || meters < 25) return "";
	if (meters < 1e3) {
		const rounded = meters < 100 ? Math.round(meters / 10) * 10 : Math.round(meters / 50) * 50;
		return `${Math.max(30, rounded)} metros`;
	}
	const roundedKm = Math.round(meters / 100) / 10;
	if (Number.isInteger(roundedKm)) return roundedKm === 1 ? "1 quilômetro" : `${roundedKm} quilômetros`;
	return `${roundedKm.toFixed(1).replace(".", " vírgula ")} quilômetros`;
}
/**
* Monta frase natural em português feminino para anúncios de rota (1 ou até 3 paradas),
* manobras antecipadas (250m), manobras imediatas (<80m) e chegada.
*/
function buildNavigationVoicePhrase(params) {
	const { event, instruction = "", distanceMeters = 0, targetName = "", stopNumber = 1, totalStops = 1 } = params;
	const cleanTarget = targetName.trim();
	const stopPrefix = totalStops > 1 ? `Parada ${stopNumber} de ${totalStops}. ` : "";
	if (event === "route_start") {
		if (cleanTarget) return `${stopPrefix}Iniciando rota para ${cleanTarget}.`;
		return `${stopPrefix}Iniciando rota.`;
	}
	if (event === "next_stop") {
		if (cleanTarget) return `Próxima entrega: parada ${stopNumber} de ${totalStops}, seguindo para ${cleanTarget}.`;
		return `Seguindo para a parada ${stopNumber} de ${totalStops}.`;
	}
	if (event === "arrive_store") return cleanTarget ? `Você chegou na loja ${cleanTarget}. Confirme a retirada do pedido.` : "Você chegou na loja. Confirme a retirada do pedido.";
	if (event === "arrive_customer") return cleanTarget ? `Você chegou no endereço de ${cleanTarget}. Peça o código de 4 números ao cliente.` : "Você chegou ao endereço do cliente. Peça o código de 4 números.";
	const cleanInstr = instruction.trim();
	if (!cleanInstr) return "";
	const lowerInstr = cleanInstr.charAt(0).toLowerCase() + cleanInstr.slice(1);
	if (event === "turn_advance") {
		const distLabel = formatVoiceDistanceMeters(distanceMeters);
		return distLabel ? `Em ${distLabel}, ${lowerInstr}.` : `${cleanInstr}.`;
	}
	return `Agora, ${lowerInstr}.`;
}
export { preloadAllLendarioAudios as _, prefetchAllZeComeiaVoices as a, setDriverGpsVoicePersona as c, speakFemaleGpsInstruction as d, speakLendarioDriverEvent as f, getLendarioManeuverClip as g, LENDARIO_AUDIO_FILES as h, installOfflineFemaleVoicePack as i, speakDriverPersonaDeliveryCompleted as l, stopGpsVoiceSpeech as m, buildNavigationVoicePhrase as n, preloadFemaleGpsVoices as o, speakZeComeiaGpsEvent as p, getZeComeiaManeuverEvent as r, readGpsVoiceConfig as s, GPS_VOICE_CONFIG_EVENT as t, speakDriverVoiceSample as u, setLendarioUrgentAlertLock as v, unlockLendarioAudioContext as y };
