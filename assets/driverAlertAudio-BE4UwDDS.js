import { h as LENDARIO_AUDIO_FILES, m as stopGpsVoiceSpeech, s as readGpsVoiceConfig, v as setLendarioUrgentAlertLock, y as unlockLendarioAudioContext } from "./gps-voice-navigation-CKJ8yZ15.js";
// src/lib/driverAlertAudio.ts
var DRIVER_ALERT_MP3_URL = "/assets/aistudio/Battletoads_aeeca68c.mp3";
var LENDARIO_NEW_DELIVERY_MP3_URL = LENDARIO_AUDIO_FILES.nova_entrega;
var DRIVER_VIBRATION_PATTERN = [
	600,
	200,
	600,
	200,
	800,
	200,
	600
];
var DRIVER_NOTIF_TAG = "btm-driver-ride-alert";
var activeRunId = 0;
var audioCtx = null;
var decodedBuffer = null;
var decodePromise = null;
var rawArrayBufferPromise = null;
var decodedLendarioAlertBuffer = null;
var decodeLendarioAlertPromise = null;
var rawLendarioAlertPromise = null;
var activeBufferSource = null;
var activeFallbackAudio = null;
var isRingingActive = false;
var keepAliveEnabled = false;
var keepAliveAudioEl = null;
var keepAliveBlobUrl = null;
var wakeLockSentinel = null;
var wakeLockVisibilityAttached = false;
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
/**
* Gera um arquivo WAV PCM silencioso minúsculo (1 segundo, 8kHz, 8-bit) em Blob URL
* para manter a sessão de áudio ativa no Android/Chrome mesmo com a tela apagada.
*/
function getSilentKeepAliveWavUrl() {
	if (keepAliveBlobUrl) return keepAliveBlobUrl;
	if (typeof Blob === "undefined" || typeof URL === "undefined") return null;
	try {
		const sampleRate = 8e3;
		const numSamples = sampleRate;
		const buffer = /* @__PURE__ */ new ArrayBuffer(8044);
		const view = new DataView(buffer);
		const writeStr = (offset, s) => {
			for (let i = 0; i < s.length; i += 1) view.setUint8(offset + i, s.charCodeAt(i));
		};
		writeStr(0, "RIFF");
		view.setUint32(4, 8036, true);
		writeStr(8, "WAVE");
		writeStr(12, "fmt ");
		view.setUint32(16, 16, true);
		view.setUint16(20, 1, true);
		view.setUint16(22, 1, true);
		view.setUint32(24, sampleRate, true);
		view.setUint32(28, sampleRate, true);
		view.setUint16(32, 1, true);
		view.setUint16(34, 8, true);
		writeStr(36, "data");
		view.setUint32(40, numSamples, true);
		new Uint8Array(buffer, 44).fill(128);
		const blob = new Blob([buffer], { type: "audio/wav" });
		keepAliveBlobUrl = URL.createObjectURL(blob);
		return keepAliveBlobUrl;
	} catch {
		return null;
	}
}
async function acquireScreenWakeLock() {
	if (!keepAliveEnabled || typeof navigator === "undefined") return;
	const nav = navigator;
	if (!nav.wakeLock || typeof nav.wakeLock.request !== "function") return;
	if (typeof document !== "undefined" && document.visibilityState !== "visible") return;
	try {
		if (wakeLockSentinel && !wakeLockSentinel.released) return;
		const sentinel = await nav.wakeLock.request("screen");
		wakeLockSentinel = sentinel;
		sentinel.addEventListener?.("release", () => {
			if (wakeLockSentinel === sentinel) wakeLockSentinel = null;
		});
	} catch {}
}
function handleKeepAliveVisibilityChange() {
	if (!keepAliveEnabled) return;
	if (typeof document !== "undefined" && document.visibilityState === "visible") acquireScreenWakeLock();
	if (keepAliveAudioEl && keepAliveAudioEl.paused) keepAliveAudioEl.play().catch(() => {});
}
function ensureSilentKeepAliveAudioPlaying() {
	if (!keepAliveEnabled || typeof Audio === "undefined") return;
	const url = getSilentKeepAliveWavUrl();
	if (!url) return;
	try {
		if (!keepAliveAudioEl) {
			const audio = new Audio(url);
			audio.loop = true;
			audio.volume = .01;
			audio.preload = "auto";
			keepAliveAudioEl = audio;
		}
		if (keepAliveAudioEl.paused) {
			const p = keepAliveAudioEl.play();
			if (p && typeof p.catch === "function") p.catch(() => {});
		}
		if (!isRingingActive && typeof navigator !== "undefined" && "mediaSession" in navigator) try {
			if (typeof MediaMetadata !== "undefined") navigator.mediaSession.metadata = new MediaMetadata({
				title: "BTMFood Entregador · Online",
				artist: "Aguardando novos pedidos em segundo plano",
				album: "BTMFood",
				artwork: [{
					src: "/pwa-entregador-192x192.png",
					sizes: "192x192",
					type: "image/png"
				}]
			});
			navigator.mediaSession.playbackState = "playing";
		} catch {}
	} catch {}
}
/**
* Mantém o serviço de alertas ativo em segundo plano (tela apagada / app minimizado)
* enquanto o entregador estiver ONLINE ou EM ROTA.
*/
function startDriverBackgroundKeepAlive() {
	keepAliveEnabled = true;
	if (typeof document !== "undefined" && !wakeLockVisibilityAttached) {
		wakeLockVisibilityAttached = true;
		document.addEventListener("visibilitychange", handleKeepAliveVisibilityChange);
	}
	acquireScreenWakeLock();
	ensureSilentKeepAliveAudioPlaying();
}
/**
* Encerra o serviço de segundo plano quando o entregador fica OFFLINE ou sai do app.
*/
function stopDriverBackgroundKeepAlive() {
	keepAliveEnabled = false;
	if (typeof document !== "undefined" && wakeLockVisibilityAttached) {
		wakeLockVisibilityAttached = false;
		document.removeEventListener("visibilitychange", handleKeepAliveVisibilityChange);
	}
	if (wakeLockSentinel) {
		try {
			wakeLockSentinel.release?.();
		} catch {}
		wakeLockSentinel = null;
	}
	if (keepAliveAudioEl) try {
		keepAliveAudioEl.pause();
		keepAliveAudioEl.currentTime = 0;
	} catch {}
	if (!isRingingActive) setMediaSessionPlaying(false);
}
/**
* Baixa o MP3 leve (já em cache local do Service Worker / navegador) uma única vez em memória.
*/
function fetchMp3BytesOnce() {
	if (rawArrayBufferPromise) return rawArrayBufferPromise;
	if (typeof fetch !== "function") return Promise.resolve(null);
	rawArrayBufferPromise = fetch(DRIVER_ALERT_MP3_URL, {
		method: "GET",
		cache: "force-cache"
	}).then(async (res) => {
		if (!res.ok) return null;
		return await res.arrayBuffer();
	}).catch(() => {
		rawArrayBufferPromise = null;
		return null;
	});
	return rawArrayBufferPromise;
}
/**
* Decodifica o MP3 leve em um AudioBuffer em RAM uma única vez.
*/
async function ensureDecodedAudioBuffer() {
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
function fetchLendarioAlertBytesOnce() {
	if (rawLendarioAlertPromise) return rawLendarioAlertPromise;
	if (typeof fetch !== "function") return Promise.resolve(null);
	rawLendarioAlertPromise = fetch(LENDARIO_NEW_DELIVERY_MP3_URL, {
		method: "GET",
		cache: "force-cache"
	}).then(async (res) => {
		if (!res.ok) return null;
		return await res.arrayBuffer();
	}).catch(() => {
		rawLendarioAlertPromise = null;
		return null;
	});
	return rawLendarioAlertPromise;
}
async function ensureDecodedLendarioAlertBuffer() {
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
function preloadDriverAlertAudio() {
	if (readGpsVoiceConfig().driverPersona === "lendario") fetchLendarioAlertBytesOnce();
	return fetchMp3BytesOnce().then((bytes) => Boolean(bytes && bytes.byteLength > 0));
}
function triggerDriverVibration() {
	if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") try {
		navigator.vibrate(DRIVER_VIBRATION_PATTERN);
	} catch {}
}
function stopDriverVibration() {
	if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") try {
		navigator.vibrate(0);
	} catch {}
}
function setMediaSessionPlaying(active, subtitle) {
	if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
	try {
		if (active) {
			if (typeof MediaMetadata !== "undefined") navigator.mediaSession.metadata = new MediaMetadata({
				title: "Novo pedido BTM Food",
				artist: subtitle || "Abra o app para aceitar ou recusar",
				album: "BTM Food Entregador",
				artwork: [{
					src: "/pwa-entregador-192x192.png",
					sizes: "192x192",
					type: "image/png"
				}, {
					src: "/pwa-entregador-512x512.png",
					sizes: "512x512",
					type: "image/png"
				}]
			});
			navigator.mediaSession.playbackState = "playing";
		} else if (keepAliveEnabled) ensureSilentKeepAliveAudioPlaying();
		else navigator.mediaSession.playbackState = "none";
	} catch {}
}
async function showDriverBackgroundNotification(subtitle, pedidoId) {
	if (typeof window === "undefined" || !("Notification" in window) || Notification.permission !== "granted") return;
	const title = "Novo pedido para coleta · BTMFood";
	const body = subtitle || "Toque aqui para aceitar ou recusar o pedido.";
	const url = pedidoId ? `/entregador?pedido=${pedidoId}` : "/entregador";
	const tag = pedidoId ? `btm-entregador-pedido-${pedidoId}` : DRIVER_NOTIF_TAG;
	try {
		if ("serviceWorker" in navigator) {
			const reg = await navigator.serviceWorker.ready;
			if (reg && typeof reg.showNotification === "function") {
				await reg.showNotification(title, {
					body,
					icon: "/pwa-entregador-192x192.png",
					badge: "/pwa-entregador-192x192.png",
					vibrate: DRIVER_VIBRATION_PATTERN,
					requireInteraction: true,
					renotify: true,
					silent: false,
					tag,
					actions: [{
						action: "open",
						title: "Ver pedido"
					}],
					data: {
						url,
						pedidoId: pedidoId ? String(pedidoId) : "",
						portal: "ENTREGADOR",
						type: "ENTREGADOR_NOVO_PEDIDO"
					}
				});
				return;
			}
			const worker = reg?.active || navigator.serviceWorker.controller;
			if (worker) {
				worker.postMessage({
					type: "SHOW_DRIVER_ORDER_NOTIFICATION",
					title,
					body,
					pedidoId: pedidoId ? String(pedidoId) : "",
					url,
					tag
				});
				return;
			}
		}
		new Notification(title, {
			body,
			icon: "/pwa-entregador-192x192.png",
			tag
		});
	} catch {}
}
function clearDriverBackgroundNotifications() {
	if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
	navigator.serviceWorker.ready.then(async (reg) => {
		if (!reg || typeof reg.getNotifications !== "function") return;
		(await reg.getNotifications()).forEach((n) => {
			if (n.tag === DRIVER_NOTIF_TAG || typeof n.tag === "string" && n.tag.startsWith("btm-entregador-")) n.close();
		});
	}).catch(() => {});
}
function stopActiveSoundNodes() {
	if (activeBufferSource) {
		try {
			activeBufferSource.onended = null;
			activeBufferSource.stop();
			activeBufferSource.disconnect();
		} catch {}
		activeBufferSource = null;
	}
	if (activeFallbackAudio) {
		try {
			activeFallbackAudio.onended = null;
			activeFallbackAudio.onerror = null;
			activeFallbackAudio.pause();
			activeFallbackAudio.currentTime = 0;
		} catch {}
		activeFallbackAudio = null;
	}
}
/**
* Desbloqueia o AudioContext e o keepalive silencioso no primeiro toque do entregador
* sem nunca conflitar, mutar ou pausar o toque ativo.
*/
function unlockDriverAudio() {
	unlockLendarioAudioContext();
	const ctx = ensureAudioContext();
	if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
	if (!decodedBuffer) ensureDecodedAudioBuffer();
	if (readGpsVoiceConfig().driverPersona === "lendario" && !decodedLendarioAlertBuffer) ensureDecodedLendarioAlertBuffer();
	if (keepAliveEnabled) {
		ensureSilentKeepAliveAudioPlaying();
		acquireScreenWakeLock();
	}
}
/**
* Para imediatamente o som, a repetição, a vibração e a notificação.
*/
function stopDriverAlert() {
	activeRunId += 1;
	isRingingActive = false;
	setLendarioUrgentAlertLock(false);
	stopActiveSoundNodes();
	stopDriverVibration();
	setMediaSessionPlaying(false);
	clearDriverBackgroundNotifications();
}
function playSynthChimeOnce(ctx, runId) {
	return new Promise((resolve) => {
		if (runId !== activeRunId) {
			resolve(false);
			return;
		}
		try {
			const now = ctx.currentTime;
			[
				880,
				1174.66,
				1318.51
			].forEach((freq, idx) => {
				const osc = ctx.createOscillator();
				const gain = ctx.createGain();
				const start = now + idx * .14;
				osc.type = "triangle";
				osc.frequency.setValueAtTime(freq, start);
				gain.gain.setValueAtTime(.001, start);
				gain.gain.exponentialRampToValueAtTime(.45, start + .02);
				gain.gain.exponentialRampToValueAtTime(.001, start + .13);
				osc.connect(gain);
				gain.connect(ctx.destination);
				osc.start(start);
				osc.stop(start + .14);
			});
			window.setTimeout(() => resolve(runId === activeRunId), 550);
		} catch {
			resolve(false);
		}
	});
}
function playFallbackHtmlAudioOnce(runId, url = DRIVER_ALERT_MP3_URL) {
	if (runId !== activeRunId || typeof Audio === "undefined") return Promise.resolve(false);
	return new Promise((resolve) => {
		let settled = false;
		const finish = (ok) => {
			if (settled) return;
			settled = true;
			if (activeFallbackAudio === audio) activeFallbackAudio = null;
			audio.onended = null;
			audio.onerror = null;
			resolve(ok && runId === activeRunId);
		};
		const audio = new Audio(url);
		audio.volume = 1;
		audio.preload = "auto";
		activeFallbackAudio = audio;
		audio.onended = () => finish(true);
		audio.onerror = () => finish(false);
		const p = audio.play();
		if (p && typeof p.catch === "function") p.catch(() => finish(false));
	});
}
async function playAlertSoundOnce(runId) {
	if (runId !== activeRunId) return false;
	const useLendarioAlert = readGpsVoiceConfig().driverPersona === "lendario";
	const ctx = ensureAudioContext();
	if (ctx) {
		if (ctx.state === "suspended") try {
			await ctx.resume();
		} catch {}
		if (runId !== activeRunId) return false;
		const buffer = useLendarioAlert ? (decodedLendarioAlertBuffer || await ensureDecodedLendarioAlertBuffer()) ?? (decodedBuffer || await ensureDecodedAudioBuffer()) : decodedBuffer || await ensureDecodedAudioBuffer();
		if (runId !== activeRunId) return false;
		if (buffer && ctx.state === "running") return await new Promise((resolve) => {
			if (runId !== activeRunId) {
				resolve(false);
				return;
			}
			try {
				stopActiveSoundNodes();
				const source = ctx.createBufferSource();
				const gain = ctx.createGain();
				gain.gain.value = 1;
				source.buffer = buffer;
				source.connect(gain);
				gain.connect(ctx.destination);
				activeBufferSource = source;
				source.onended = () => {
					if (activeBufferSource === source) activeBufferSource = null;
					try {
						source.disconnect();
						gain.disconnect();
					} catch {}
					resolve(runId === activeRunId);
				};
				triggerDriverVibration();
				source.start(0);
			} catch {
				resolve(false);
			}
		});
	}
	triggerDriverVibration();
	if (useLendarioAlert) {
		const lendarioHtmlOk = await playFallbackHtmlAudioOnce(runId, LENDARIO_NEW_DELIVERY_MP3_URL);
		if (lendarioHtmlOk || runId !== activeRunId) return lendarioHtmlOk;
	}
	const htmlPlayed = await playFallbackHtmlAudioOnce(runId, DRIVER_ALERT_MP3_URL);
	if (htmlPlayed || runId !== activeRunId) return htmlPlayed;
	if (ctx && ctx.state === "running") return await playSynthChimeOnce(ctx, runId);
	return false;
}
/**
* Toca o som de aviso 1 vez completa (botão TESTAR SOM).
*/
async function playDriverAlertTest() {
	stopDriverAlert();
	const ctx = ensureAudioContext();
	if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
	const runId = activeRunId;
	isRingingActive = true;
	await playAlertSoundOnce(runId);
	if (runId === activeRunId) isRingingActive = false;
}
function waitMs(ms) {
	return new Promise((resolve) => {
		window.setTimeout(resolve, ms);
	});
}
/**
* Toca o toque de chamada de novo pedido continuamente (com vibração e notificação
* mesmo com a tela apagada / app em segundo plano) até stopDriverAlert() ser chamado.
*/
async function playDriverNewRideAlert(subtitle, pedidoId) {
	stopDriverAlert();
	stopGpsVoiceSpeech();
	setLendarioUrgentAlertLock(true);
	const ctx = ensureAudioContext();
	if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
	const runId = activeRunId;
	isRingingActive = true;
	setMediaSessionPlaying(true, subtitle);
	if (typeof document !== "undefined" && (document.hidden || document.visibilityState !== "visible")) showDriverBackgroundNotification(subtitle, pedidoId);
	const maxCycles = 12;
	for (let cycle = 0; cycle < maxCycles; cycle += 1) {
		if (runId !== activeRunId) break;
		const played = await playAlertSoundOnce(runId);
		if (runId !== activeRunId) break;
		if (!played) {
			triggerDriverVibration();
			await waitMs(1800);
		} else await waitMs(900);
		if (runId === activeRunId && cycle > 0 && cycle % 3 === 0 && typeof document !== "undefined" && (document.hidden || document.visibilityState !== "visible")) showDriverBackgroundNotification(subtitle, pedidoId);
	}
	if (runId === activeRunId) {
		isRingingActive = false;
		setLendarioUrgentAlertLock(false);
		setMediaSessionPlaying(false);
	}
}
export { startDriverBackgroundKeepAlive as a, unlockDriverAudio as c, showDriverBackgroundNotification as i, playDriverNewRideAlert as n, stopDriverAlert as o, preloadDriverAlertAudio as r, stopDriverBackgroundKeepAlive as s, playDriverAlertTest as t };
