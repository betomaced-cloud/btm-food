// src/lib/gps-voice-navigation.ts
var GPS_VOICE_PACK_VERSION = "pt-BR-female-v1";
var STORAGE_GPS_VOICE_PACK_KEY = "btm_gps_female_voice_pack_v1";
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
	driverPersona: "padrao",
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
		const driverPersona = parsed.driverPersona === "ze_comeia" ? "ze_comeia" : "padrao";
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
function getActiveFemaleVoiceSummary() {
	if (typeof window === "undefined" || !("speechSynthesis" in window)) return {
		supported: false,
		voiceName: "Sinal sonoro offline",
		offlineReady: true
	};
	const best = pickBestPtBrFemaleVoice(preloadFemaleGpsVoices());
	if (best) return {
		supported: true,
		voiceName: best.name,
		offlineReady: Boolean(best.localService) || true
	};
	return {
		supported: true,
		voiceName: "Clara PT-BR (padrão do sistema)",
		offlineReady: true
	};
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
function stopGpsVoiceSpeech() {
	stopZeComeiaAudio();
	if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
	try {
		window.speechSynthesis.cancel();
	} catch {}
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
	if (persona === "ze_comeia") prefetchAllZeComeiaVoices();
	return saved;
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
	if ((persona ?? cfg.driverPersona) === "ze_comeia") return playZeComeiaGpsEventAudio("route_start", {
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
export { stopGpsVoiceSpeech as _, getZeComeiaManeuverEvent as a, preloadFemaleGpsVoices as c, setDriverGpsVoicePersona as d, speakDriverPersonaDeliveryCompleted as f, speakZeComeiaGpsEvent as g, speakFemaleVoiceSample as h, getActiveFemaleVoiceSummary as i, readGpsVoiceConfig as l, speakFemaleGpsInstruction as m, GPS_VOICE_CONFIG_EVENT as n, installOfflineFemaleVoicePack as o, speakDriverVoiceSample as p, buildNavigationVoicePhrase as r, prefetchAllZeComeiaVoices as s, GPS_FEMALE_VOICE_PROFILES as t, saveGpsVoiceConfig as u };
