// src/lib/driverAlertAudio.ts
var DRIVER_ALERT_MP3_URL = "/assets/aistudio/Battletoad_c67d5289.mp3";
var REPEAT_DELAY_MS = 3e3;
var DRIVER_VIBRATION_PATTERN = [
	350,
	140,
	350
];
var DRIVER_NOTIF_TAG = "btm-driver-ride-alert";
var activeRunId = 0;
var audioCtx = null;
var decodedBuffer = null;
var decodePromise = null;
var rawArrayBufferPromise = null;
var activeBufferSource = null;
var activeFallbackAudio = null;
var repeatTimerId = null;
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
* Depois de decodificado, cada toque inicia em < 2ms sem buffering e sem picotar.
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
/**
* Pré-carrega os bytes do MP3 leve na memória em segundo plano (sem bloquear a interface).
*/
function preloadDriverAlertAudio() {
	return fetchMp3BytesOnce().then((bytes) => Boolean(bytes && bytes.byteLength > 0));
}
function clearRepeatTimer() {
	if (repeatTimerId !== null) {
		window.clearTimeout(repeatTimerId);
		repeatTimerId = null;
	}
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
		} else navigator.mediaSession.playbackState = "none";
	} catch {}
}
async function showDriverBackgroundNotification(subtitle) {
	if (typeof window === "undefined" || !("Notification" in window) || Notification.permission !== "granted") return;
	try {
		if ("serviceWorker" in navigator) {
			const reg = await navigator.serviceWorker.ready;
			if (reg && typeof reg.showNotification === "function") {
				await reg.showNotification("Novo pedido para coleta · BTM Food", {
					body: subtitle || "Toque aqui para aceitar ou recusar o pedido.",
					icon: "/pwa-entregador-192x192.png",
					badge: "/pwa-entregador-192x192.png",
					vibrate: DRIVER_VIBRATION_PATTERN,
					requireInteraction: true,
					renotify: true,
					silent: false,
					tag: DRIVER_NOTIF_TAG,
					data: {
						url: "/entregador",
						type: "DRIVER_NEW_RIDE"
					}
				});
				return;
			}
		}
		new Notification("Novo pedido para coleta · BTM Food", {
			body: subtitle || "Toque aqui para aceitar ou recusar o pedido.",
			icon: "/pwa-entregador-192x192.png",
			tag: DRIVER_NOTIF_TAG
		});
	} catch {}
}
function clearDriverBackgroundNotifications() {
	if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
	navigator.serviceWorker.ready.then(async (reg) => {
		if (!reg || typeof reg.getNotifications !== "function") return;
		(await reg.getNotifications({ tag: DRIVER_NOTIF_TAG })).forEach((n) => n.close());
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
* Desbloqueia o AudioContext no primeiro toque do entregador sem nunca conflitar,
* mutar ou pausar o som caso o toque já tenha sido acionado.
*/
function unlockDriverAudio() {
	const ctx = ensureAudioContext();
	if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
	if (!decodedBuffer) ensureDecodedAudioBuffer();
}
/**
* Para imediatamente o som, a repetição, a vibração e a notificação.
*/
function stopDriverAlert() {
	activeRunId += 1;
	clearRepeatTimer();
	stopActiveSoundNodes();
	stopDriverVibration();
	setMediaSessionPlaying(false);
	clearDriverBackgroundNotifications();
}
/**
* Fallback ultraleve sintetizado via Web Audio caso o arquivo MP3 não possa ser carregado.
*/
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
/**
* Fallback com HTMLAudioElement limpo (sempre uma instância dedicada sem conflito de unlock).
*/
function playFallbackHtmlAudioOnce(runId) {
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
		const audio = new Audio(DRIVER_ALERT_MP3_URL);
		audio.volume = 1;
		audio.preload = "auto";
		activeFallbackAudio = audio;
		audio.onended = () => finish(true);
		audio.onerror = () => finish(false);
		const p = audio.play();
		if (p && typeof p.catch === "function") p.catch(() => finish(false));
	});
}
/**
* Toca o áudio 1 vez completa diretamente da RAM via Web Audio API (zero engasgo / zero falha).
*/
async function playAlertSoundOnce(runId) {
	if (runId !== activeRunId) return false;
	const ctx = ensureAudioContext();
	if (ctx) {
		if (ctx.state === "suspended") try {
			await ctx.resume();
		} catch {}
		if (runId !== activeRunId) return false;
		const buffer = decodedBuffer || await ensureDecodedAudioBuffer();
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
	const htmlPlayed = await playFallbackHtmlAudioOnce(runId);
	if (htmlPlayed || runId !== activeRunId) return htmlPlayed;
	if (ctx && ctx.state === "running") return await playSynthChimeOnce(ctx, runId);
	return false;
}
function waitRepeatGap(ms, runId) {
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
async function playDriverAlertTest() {
	stopDriverAlert();
	const ctx = ensureAudioContext();
	if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
	const runId = activeRunId;
	await playAlertSoundOnce(runId);
	if (runId === activeRunId);
}
/**
* Toca o som de alerta no volume máximo com vibração e repete a cada 3 segundos
* até o entregador aceitar ou recusar a corrida.
*/
async function playDriverNewRideAlert(subtitle) {
	stopDriverAlert();
	const ctx = ensureAudioContext();
	if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
	const runId = activeRunId;
	setMediaSessionPlaying(true, subtitle);
	if (typeof document !== "undefined" && document.hidden) showDriverBackgroundNotification(subtitle);
	while (runId === activeRunId) {
		const played = await playAlertSoundOnce(runId);
		if (runId !== activeRunId) break;
		if (typeof document !== "undefined" && document.hidden) showDriverBackgroundNotification(subtitle);
		if (!await waitRepeatGap(REPEAT_DELAY_MS, runId) || runId !== activeRunId) break;
		if (!played) triggerDriverVibration();
	}
}
export { unlockDriverAudio as a, stopDriverAlert as i, playDriverNewRideAlert as n, preloadDriverAlertAudio as r, playDriverAlertTest as t };
