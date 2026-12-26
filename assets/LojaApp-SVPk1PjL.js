import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { $ as PackageCheck, B as RotateCcw, Cn as Check, D as Sun, E as Tag, Et as Image$1, Fn as BellRing, Hn as ArrowLeft, In as Banknote, Kn as require_react, L as Search, M as ShoppingBag, N as ShieldCheck, Nn as Bike, O as Store, On as Building2, Qt as Crop, R as Scale, S as Trash2, Sn as ChefHat, St as Link2, T as Thermometer, Tn as Camera, Un as ArrowLeftRight, V as RefreshCw, X as Pencil, Xt as Delete, Y as Phone, _t as Lock, a as Wind, an as CloudSun, b as TriangleAlert, cn as CloudFog, ct as MessageCircle, gn as CircleCheck, gt as LogOut, hn as CirclePause, i as Wrench, in as Cloud, l as Wallet, ln as CloudDrizzle, mn as CirclePlay, n as ZoomIn, on as CloudRain, p as UtensilsCrossed, pn as CirclePlus, pt as MapPin, q as Plus, qt as Droplets, r as X, rt as Minus, s as WifiOff, sn as CloudLightning, t as ZoomOut, un as Clock, wt as KeyRound, xn as ChevronDown, xt as LoaderCircle, yn as ChevronRight } from "./vendor-icons-B-B6KGMu.js";
import { d as require_react_dom } from "./vendor-maps-Dv6Bfzvf.js";
import { n as isNativeCameraAvailable, t as captureNativePhoto } from "./native-camera-CelRrg0L.js";
import { Et as closeLojaNowFirestore, Lt as isProtectedAdminEmailAccount, Ot as resolveLojaDocId, Rt as isProtectedAdminEmailSync, a as unlockLojaBellAudio, at as EMPTY_MAINTENANCE_CONFIG, f as AddressPinMap, g as WeatherResponsibilityWarningBox, h as OrderClimaProofCard, i as stopLojaOrderBellAlert, kt as syncLojaInactivityDeadlineKeepalive, lt as resolveMaintenanceForLocation, m as geocodeBrazilianAddressClient, p as CepAddressInput, r as requestLojaNotificationPermission, st as isOrderInProgressStatus, t as getLojaNotificationPermission, v as PasswordInput, w as useMobileFullscreenOverlay } from "./vite-entry-2yETGqZY.js";
import { t as require_jsx_runtime } from "./vendor-react-B3BQJ535.js";
import { $t as isAguaEGasCategory, B as LOJA_PAUSA_MOTIVO_FORA_HORARIO, C as DEFAULT_LOJA_HORARIOS_SEMANA, Ct as formatOrderStatusLabel, Dn as parseAtendimentoSaldoMovs, Et as fromCents, F as LOJA_DIAS_SEMANA_LIST, Fn as parseGfoodPlatformRules, K as STORE_CATEGORY_PRESETS, L as LOJA_INACTIVITY_TIMEOUT_MS, Qn as isValidNonZeroCoords, R as LOJA_LOCKED_BY_DRIVER_ERROR, Rn as sanitizeLojaHorariosSemana, Rt as getLojaDeliverySwitchCooldown, St as formatLojaCountdownMMSS, T as DRIVER_CALL_TIMEOUT_MS, Tt as formatWeightKg, V as LOJA_PAUSA_MOTIVO_NAO_ATENDEU, Vn as toCents, Vt as getPedidoAdmFinalizacaoInfo, Yt as getTodayLojaScheduleLabel, Zt as hasConfiguredLojaSchedule, bt as formatDateTime, cn as isPedidoConfirmedPaid, d as BTMFOOD_ICON_LOJA_URL, ft as computePedidoStorePaymentSummary, hn as isSupermercadoCategory, ht as formatBRL, i as ALEGRE_ES_CENTER, kn as parseCaixaMovimentacoes, kt as getAvailableDriversForStore, lt as clampLojaInactivityMinutes, ot as calculateStoreWaitFee, r as AGUA_E_GAS_COMMISSION_PCT, rn as isFarmaciaCategory, tn as isDeliveryCategory, tt as buildLojaInactivityPauseReason, un as isPedidoLockedByAppDriver, vt as formatCentsBRL, wn as normalizeStoreSignupCategory, yn as isWithinLojaSchedule, yt as formatClimaDeclaracaoLabel, z as LOJA_ORDER_RING_TIMEOUT_MS, zt as getLojaFreteProprio } from "./btm-CSfxSWuV.js";
import { o as auth } from "./firebase-Ck3_xIuj.js";
import { n as OrderChatBox, t as EmailVerificationModal } from "./EmailVerificationModal-BmAzPIEr.js";
// src/assets/images/loja_delivery_backdrop_1797469935563.jpg
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var loja_delivery_backdrop_1797469935563_default = "/assets/loja_delivery_backdrop_1797469935563-tBTDYwa-.jpg";
// src/lib/real-weather.ts
var REAL_WEATHER_REFRESH_MS = 18e5;
var STORAGE_PREFIX = "btm_loja_real_weather_v1_";
function mapWmoCode(code) {
	if (code === 0) return {
		label: "Céu limpo",
		icon: "sun"
	};
	if (code === 1) return {
		label: "Predominantemente limpo",
		icon: "sun"
	};
	if (code === 2) return {
		label: "Parcialmente nublado",
		icon: "partly-cloudy"
	};
	if (code === 3) return {
		label: "Nublado",
		icon: "cloudy"
	};
	if (code === 45 || code === 48) return {
		label: "Neblina",
		icon: "fog"
	};
	if (code === 51 || code === 53 || code === 55) return {
		label: "Garoa",
		icon: "drizzle"
	};
	if (code === 56 || code === 57) return {
		label: "Garoa gelada",
		icon: "drizzle"
	};
	if (code === 61) return {
		label: "Chuva fraca",
		icon: "rain"
	};
	if (code === 63) return {
		label: "Chuva moderada",
		icon: "rain"
	};
	if (code === 65) return {
		label: "Chuva forte",
		icon: "rain"
	};
	if (code === 66 || code === 67) return {
		label: "Chuva intensa",
		icon: "rain"
	};
	if (code === 80) return {
		label: "Pancadas fracas",
		icon: "rain"
	};
	if (code === 81) return {
		label: "Pancadas de chuva",
		icon: "rain"
	};
	if (code === 82) return {
		label: "Pancadas fortes",
		icon: "rain"
	};
	if (code === 95) return {
		label: "Tempestade",
		icon: "storm"
	};
	if (code === 96 || code === 99) return {
		label: "Tempestade com granizo",
		icon: "storm"
	};
	return {
		label: "Tempo variável",
		icon: "partly-cloudy"
	};
}
function isStormCode(code) {
	return code === 95 || code === 96 || code === 99;
}
function isRainCode(code) {
	return code >= 51 && code <= 67 || code >= 80 && code <= 82 || isStormCode(code);
}
function formatDayLabelPt(dateIso, index) {
	if (index === 0) return "Hoje";
	if (index === 1) return "Amanhã";
	try {
		const [y, m, d] = dateIso.split("-").map(Number);
		const clean = new Date(y, (m || 1) - 1, d || 1).toLocaleDateString("pt-BR", { weekday: "short" }).replace(/\.$/, "");
		return clean.charAt(0).toUpperCase() + clean.slice(1);
	} catch {
		return dateIso;
	}
}
function extractCityCandidateFromAddress(endereco) {
	const raw = String(endereco ?? "").trim();
	if (!raw) return "Alegre, ES";
	const ufMatch = raw.match(/([A-Za-zÀ-ÿ\s]{2,40})\s*[-/,]\s*([A-Z]{2})\b/);
	if (ufMatch) return `${ufMatch[1].trim()}, ${ufMatch[2].trim()}`;
	const parts = raw.split(/[-,]/).map((p) => p.trim()).filter((p) => p.length >= 3 && !/^\d+$/.test(p) && !/^cep/i.test(p));
	if (parts.length > 0) return parts[parts.length - 1];
	return raw;
}
function readCachedRealWeather(lojaId) {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${lojaId}`);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || !parsed.current || !Array.isArray(parsed.daily)) return null;
		return parsed;
	} catch {
		return null;
	}
}
function writeCachedRealWeather(lojaId, snapshot) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(`${STORAGE_PREFIX}${lojaId}`, JSON.stringify(snapshot));
	} catch {}
}
async function fetchJsonWithTimeout(url, timeoutMs = 8e3) {
	const controller = new AbortController();
	const timer = window.setTimeout(() => controller.abort(), timeoutMs);
	try {
		const res = await fetch(url, {
			method: "GET",
			signal: controller.signal,
			headers: { Accept: "application/json" }
		});
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		return await res.json();
	} finally {
		window.clearTimeout(timer);
	}
}
async function resolveCoordinatesAndCity(params) {
	const hasValidCoords = typeof params.lat === "number" && typeof params.lng === "number" && Number.isFinite(params.lat) && Number.isFinite(params.lng) && Math.abs(params.lat) > 1e-4 && Math.abs(params.lng) > 1e-4;
	const fallbackCityLabel = extractCityCandidateFromAddress(params.endereco);
	if (hasValidCoords) {
		let cityLabel = fallbackCityLabel;
		try {
			const rev = await fetchJsonWithTimeout(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(String(params.lat))}&longitude=${encodeURIComponent(String(params.lng))}&localityLanguage=pt`, 5e3);
			const c = (rev.city || rev.locality || "").trim();
			const uf = (rev.principalSubdivision || "").trim();
			if (c) cityLabel = uf ? `${c}, ${uf}` : c;
		} catch {}
		return {
			lat: params.lat,
			lng: params.lng,
			cityLabel
		};
	}
	const queryName = fallbackCityLabel.split(",")[0].trim() || "Alegre";
	const first = (await fetchJsonWithTimeout(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(queryName)}&count=1&language=pt&format=json`, 6500)).results?.[0];
	if (first && typeof first.latitude === "number" && typeof first.longitude === "number") {
		const label = first.admin1 ? `${first.name || queryName}, ${first.admin1}` : first.name || queryName;
		return {
			lat: first.latitude,
			lng: first.longitude,
			cityLabel: label
		};
	}
	throw new Error("Não foi possível localizar a cidade da loja para buscar o clima.");
}
async function fetchRealWeatherForLoja(params) {
	if (typeof navigator !== "undefined" && navigator.onLine === false) throw new Error("Sem conexão com a internet.");
	const { lat, lng, cityLabel } = await resolveCoordinatesAndCity({
		lat: params.lat,
		lng: params.lng,
		endereco: params.endereco
	});
	const raw = await fetchJsonWithTimeout(`https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat.toFixed(5))}&longitude=${encodeURIComponent(lng.toFixed(5))}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,weather_code,wind_speed_10m&hourly=precipitation_probability,precipitation&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&forecast_days=5&timezone=auto`, 8500);
	if (!raw.current || typeof raw.current.temperature_2m !== "number") throw new Error("Resposta incompleta do serviço de previsão do tempo.");
	const currentCode = Number(raw.current.weather_code ?? 0);
	const currentMeta = mapWmoCode(currentCode);
	const currentRainMm = Number(raw.current.rain ?? raw.current.precipitation ?? 0);
	const nowMs = Date.now();
	const hourlyTimes = raw.hourly?.time ?? [];
	const hourlyProbs = raw.hourly?.precipitation_probability ?? [];
	let maxProbNext12hPct = 0;
	for (let i = 0; i < hourlyTimes.length; i += 1) {
		const tMs = Date.parse(hourlyTimes[i]);
		if (!Number.isFinite(tMs)) continue;
		const diffHours = (tMs - nowMs) / 36e5;
		if (diffHours >= -1 && diffHours <= 12) {
			const p = Number(hourlyProbs[i] ?? 0);
			if (p > maxProbNext12hPct) maxProbNext12hPct = p;
		}
	}
	const dailyTimes = raw.daily?.time ?? [];
	const dailyCodes = raw.daily?.weather_code ?? [];
	const dailyMax = raw.daily?.temperature_2m_max ?? [];
	const dailyMin = raw.daily?.temperature_2m_min ?? [];
	const dailyProb = raw.daily?.precipitation_probability_max ?? [];
	const dailySum = raw.daily?.precipitation_sum ?? [];
	const daily = dailyTimes.slice(0, 5).map((dateIso, idx) => {
		const code = Number(dailyCodes[idx] ?? 0);
		const meta = mapWmoCode(code);
		return {
			dateIso,
			dayLabel: formatDayLabelPt(dateIso, idx),
			weatherCode: code,
			conditionLabel: meta.label,
			icon: meta.icon,
			tempMinC: Math.round(Number(dailyMin[idx] ?? raw.current?.temperature_2m ?? 0)),
			tempMaxC: Math.round(Number(dailyMax[idx] ?? raw.current?.temperature_2m ?? 0)),
			rainProbabilityPct: Math.round(Number(dailyProb[idx] ?? 0)),
			rainMm: Math.round(Number(dailySum[idx] ?? 0) * 10) / 10
		};
	});
	const todayItem = daily[0];
	const todayRainMm = todayItem?.rainMm ?? currentRainMm;
	const effectiveProb = Math.max(Math.round(maxProbNext12hPct), todayItem?.rainProbabilityPct ?? 0);
	const rainingNow = currentRainMm > .1 || isRainCode(currentCode);
	const stormToday = isStormCode(currentCode) || (todayItem ? isStormCode(todayItem.weatherCode) : false);
	const willRainToday = rainingNow || effectiveProb >= 45 || todayRainMm >= 1;
	let headline = "Sem previsão de chuva hoje";
	let advice = `Chance de chuva baixa (${effectiveProb}%). Condições favoráveis para entregas normais.`;
	let severity = "none";
	if (stormToday) {
		headline = "Alerta de tempestade hoje na região";
		advice = `Alta chance de chuva forte/raios (${effectiveProb}% · ${todayRainMm.toFixed(1)} mm). Reforce embalagens e marque Mau Tempo se necessário.`;
		severity = "storm";
	} else if (rainingNow) {
		headline = "Está chovendo agora na região";
		advice = `Precipitação ativa (${Math.max(currentRainMm, todayRainMm).toFixed(1)} mm). Proteja os pedidos contra água e avise os entregadores.`;
		severity = "rain";
	} else if (willRainToday) {
		headline = `Previsão de chuva hoje (${effectiveProb}% de chance)`;
		advice = `Volume previsto de ${todayRainMm.toFixed(1)} mm. Prepare sacolas impermeáveis e fique atento ao fluxo de entregadores.`;
		severity = "rain";
	} else if (effectiveProb >= 20) {
		headline = `Baixa possibilidade de chuva hoje (${effectiveProb}%)`;
		advice = "Tempo parcialmente estável, mas pode ocorrer garoa isolada ao longo do dia.";
		severity = "low";
	}
	const snapshot = {
		cityLabel,
		lat,
		lng,
		fetchedAtIso: (/* @__PURE__ */ new Date()).toISOString(),
		current: {
			tempC: Math.round(Number(raw.current.temperature_2m)),
			feelsLikeC: Math.round(Number(raw.current.apparent_temperature ?? raw.current.temperature_2m)),
			humidityPct: Math.round(Number(raw.current.relative_humidity_2m ?? 0)),
			windKmh: Math.round(Number(raw.current.wind_speed_10m ?? 0)),
			rainMm: Math.round(currentRainMm * 10) / 10,
			isDay: raw.current.is_day !== 0,
			weatherCode: currentCode,
			conditionLabel: currentMeta.label,
			icon: currentMeta.icon
		},
		rainOutlook: {
			willRainToday,
			rainingNow,
			maxProbNext12hPct: effectiveProb,
			todayRainMm,
			headline,
			advice,
			severity
		},
		daily
	};
	writeCachedRealWeather(params.lojaId, snapshot);
	return snapshot;
}
// src/components/StoreLogoCropModal.tsx
var import_jsx_runtime = require_jsx_runtime();
var CROP_VIEW_SIZE = 280;
var OUTPUT_SIZE = 512;
var StoreLogoCropModal = ({ open, imageSrc, title = "Ajustar e cortar logo da loja", onCancel, onConfirm }) => {
	const [imgEl, setImgEl] = (0, import_react.useState)(null);
	const [loadError, setLoadError] = (0, import_react.useState)(null);
	const [zoom, setZoom] = (0, import_react.useState)(1);
	const cropOverlayRef = useMobileFullscreenOverlay(open, onCancel);
	const [offset, setOffset] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const [isDragging, setIsDragging] = (0, import_react.useState)(false);
	const dragStartRef = (0, import_react.useRef)(null);
	const previewCanvasRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!open || !imageSrc) {
			setImgEl(null);
			setLoadError(null);
			setZoom(1);
			setOffset({
				x: 0,
				y: 0
			});
			return;
		}
		let cancelled = false;
		setLoadError(null);
		setZoom(1);
		setOffset({
			x: 0,
			y: 0
		});
		const img = new Image();
		img.onload = () => {
			if (cancelled) return;
			if (!img.naturalWidth || !img.naturalHeight) {
				setLoadError("Não foi possível ler as dimensões dessa imagem.");
				return;
			}
			setImgEl(img);
		};
		img.onerror = () => {
			if (cancelled) return;
			setLoadError("Não foi possível carregar a imagem selecionada.");
		};
		img.src = imageSrc;
		return () => {
			cancelled = true;
		};
	}, [open, imageSrc]);
	const getBaseScale = (0, import_react.useCallback)((img, viewSize) => {
		return Math.max(viewSize / img.naturalWidth, viewSize / img.naturalHeight);
	}, []);
	const clampOffset = (0, import_react.useCallback)((img, nextZoom, rawX, rawY) => {
		const baseScale = getBaseScale(img, CROP_VIEW_SIZE);
		const drawW = img.naturalWidth * baseScale * nextZoom;
		const drawH = img.naturalHeight * baseScale * nextZoom;
		const maxX = Math.max(0, (drawW - CROP_VIEW_SIZE) / 2);
		const maxY = Math.max(0, (drawH - CROP_VIEW_SIZE) / 2);
		return {
			x: Math.max(-maxX, Math.min(maxX, rawX)),
			y: Math.max(-maxY, Math.min(maxY, rawY))
		};
	}, [getBaseScale]);
	(0, import_react.useEffect)(() => {
		if (!open || !imgEl) return;
		const canvas = previewCanvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const dpr = Math.min(2, window.devicePixelRatio || 1);
		canvas.width = Math.round(CROP_VIEW_SIZE * dpr);
		canvas.height = Math.round(CROP_VIEW_SIZE * dpr);
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.fillStyle = "#FFFFFF";
		ctx.fillRect(0, 0, CROP_VIEW_SIZE, CROP_VIEW_SIZE);
		const baseScale = getBaseScale(imgEl, CROP_VIEW_SIZE);
		const drawW = imgEl.naturalWidth * baseScale * zoom;
		const drawH = imgEl.naturalHeight * baseScale * zoom;
		const clamped = clampOffset(imgEl, zoom, offset.x, offset.y);
		const dx = (CROP_VIEW_SIZE - drawW) / 2 + clamped.x;
		const dy = (CROP_VIEW_SIZE - drawH) / 2 + clamped.y;
		ctx.imageSmoothingEnabled = true;
		ctx.imageSmoothingQuality = "high";
		ctx.drawImage(imgEl, dx, dy, drawW, drawH);
	}, [
		open,
		imgEl,
		zoom,
		offset,
		getBaseScale,
		clampOffset
	]);
	const handlePointerDown = (e) => {
		if (!imgEl) return;
		e.currentTarget.setPointerCapture(e.pointerId);
		setIsDragging(true);
		dragStartRef.current = {
			x: e.clientX,
			y: e.clientY,
			ox: offset.x,
			oy: offset.y
		};
	};
	const handlePointerMove = (e) => {
		if (!isDragging || !dragStartRef.current || !imgEl) return;
		const dx = e.clientX - dragStartRef.current.x;
		const dy = e.clientY - dragStartRef.current.y;
		setOffset(clampOffset(imgEl, zoom, dragStartRef.current.ox + dx, dragStartRef.current.oy + dy));
	};
	const handlePointerUp = (e) => {
		if (dragStartRef.current) try {
			e.currentTarget.releasePointerCapture(e.pointerId);
		} catch {}
		setIsDragging(false);
		dragStartRef.current = null;
	};
	const handleZoomChange = (nextZoomRaw) => {
		const nextZoom = Math.max(1, Math.min(3, Number(nextZoomRaw.toFixed(2))));
		setZoom(nextZoom);
		if (imgEl) setOffset((prev) => clampOffset(imgEl, nextZoom, prev.x, prev.y));
	};
	const handleReset = () => {
		setZoom(1);
		setOffset({
			x: 0,
			y: 0
		});
	};
	const handleConfirm = () => {
		if (!imgEl) return;
		const outCanvas = document.createElement("canvas");
		outCanvas.width = OUTPUT_SIZE;
		outCanvas.height = OUTPUT_SIZE;
		const ctx = outCanvas.getContext("2d");
		if (!ctx) return;
		ctx.fillStyle = "#FFFFFF";
		ctx.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
		const ratio = OUTPUT_SIZE / CROP_VIEW_SIZE;
		const baseScale = getBaseScale(imgEl, CROP_VIEW_SIZE);
		const drawW = imgEl.naturalWidth * baseScale * zoom * ratio;
		const drawH = imgEl.naturalHeight * baseScale * zoom * ratio;
		const clamped = clampOffset(imgEl, zoom, offset.x, offset.y);
		const dx = (OUTPUT_SIZE - drawW) / 2 + clamped.x * ratio;
		const dy = (OUTPUT_SIZE - drawH) / 2 + clamped.y * ratio;
		ctx.imageSmoothingEnabled = true;
		ctx.imageSmoothingQuality = "high";
		ctx.drawImage(imgEl, dx, dy, drawW, drawH);
		const webp = outCanvas.toDataURL("image/webp", .9);
		onConfirm(webp.startsWith("data:image/webp") ? webp : outCanvas.toDataURL("image/jpeg", .92));
	};
	if (!open || typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: cropOverlayRef,
		role: "dialog",
		"aria-modal": "true",
		"aria-label": title,
		className: "fixed inset-0 z-[1350] bg-white sm:bg-black/70 sm:backdrop-blur-xs flex flex-col sm:items-center sm:justify-center sm:p-4 overflow-hidden",
		onClick: onCancel,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full h-full sm:h-auto sm:max-h-[92dvh] sm:max-w-md bg-white sm:rounded-3xl sm:border-2 sm:border-[#FF6A00] sm:shadow-2xl flex flex-col overflow-hidden",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "bg-gradient-to-r from-[#FF6A00] to-[#E64D00] text-white px-4 pt-[max(env(safe-area-inset-top),14px)] pb-3.5 flex items-center gap-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onCancel,
						"aria-label": "Voltar",
						className: "min-h-[44px] px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0 touch-manipulation",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Voltar" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crop, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-extrabold truncate",
							children: title
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-neutral-600 text-center",
						children: "Arraste a imagem para centralizar e use o zoom para ajustar. A logo só será salva depois que você confirmar o corte."
					}), loadError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl bg-red-50 border border-red-200 p-4 text-center text-xs font-bold text-red-700",
						children: loadError
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative rounded-2xl overflow-hidden border-2 border-[#FF6A00]/70 shadow-inner bg-neutral-100 touch-none select-none",
								style: {
									width: CROP_VIEW_SIZE,
									height: CROP_VIEW_SIZE
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
									ref: previewCanvasRef,
									onPointerDown: handlePointerDown,
									onPointerMove: handlePointerMove,
									onPointerUp: handlePointerUp,
									onPointerCancel: handlePointerUp,
									style: {
										width: CROP_VIEW_SIZE,
										height: CROP_VIEW_SIZE
									},
									className: isDragging ? "cursor-grabbing block" : "cursor-grab block"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"aria-hidden": "true",
									className: "pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-white/85 shadow-[0_0_0_999px_rgba(0,0,0,0.22)]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full max-w-[280px] flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleZoomChange(zoom - .15),
										disabled: !imgEl || zoom <= 1,
										"aria-label": "Diminuir zoom",
										className: "w-9 h-9 rounded-xl bg-neutral-100 hover:bg-neutral-200 disabled:opacity-40 flex items-center justify-center text-neutral-700 cursor-pointer shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 1,
										max: 3,
										step: .05,
										value: zoom,
										onChange: (e) => handleZoomChange(Number(e.target.value)),
										disabled: !imgEl,
										"aria-label": "Zoom da logo",
										className: "flex-1 accent-[#FF6A00] cursor-pointer"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleZoomChange(zoom + .15),
										disabled: !imgEl || zoom >= 3,
										"aria-label": "Aumentar zoom",
										className: "w-9 h-9 rounded-xl bg-neutral-100 hover:bg-neutral-200 disabled:opacity-40 flex items-center justify-center text-neutral-700 cursor-pointer shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleReset,
										disabled: !imgEl,
										title: "Centralizar novamente",
										"aria-label": "Centralizar novamente",
										className: "w-9 h-9 rounded-xl bg-neutral-100 hover:bg-neutral-200 disabled:opacity-40 flex items-center justify-center text-neutral-700 cursor-pointer shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-bold text-neutral-500",
								children: [
									"Zoom: ",
									Math.round(zoom * 100),
									"%"
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 bg-white border-t border-[#FFE5D4] px-5 pt-3 pb-[max(env(safe-area-inset-bottom),16px)] grid grid-cols-2 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onCancel,
						className: "min-h-[48px] rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-sm font-extrabold cursor-pointer transition-colors touch-manipulation",
						children: "Cancelar"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: !imgEl || Boolean(loadError),
						onClick: handleConfirm,
						className: "min-h-[48px] rounded-2xl bg-[#FF6A00] hover:bg-[#E64D00] disabled:opacity-50 text-white text-sm font-extrabold cursor-pointer transition-colors flex items-center justify-center gap-1.5 shadow-sm touch-manipulation",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), "Confirmar"]
					})]
				})
			]
		})
	}), document.body);
};
// src/lib/menu-categories.ts
var MENU_CATEGORY_FALLBACK_LABEL = "Sem categoria";
/**
* Exemplos rápidos de seções de cardápio (não confundir com segmento da loja
* como Restaurante, Pizzas, Hambúrgueres ou Japonesa).
*/
var MENU_CATEGORY_EXAMPLES = [
	"Marmitas",
	"Pratos",
	"Lanches",
	"Porções",
	"Bebidas",
	"Sobremesas",
	"Combos",
	"Acompanhamentos"
];
function cleanMenuCategoryName(raw) {
	return String(raw ?? "").replace(/\s+/g, " ").trim().slice(0, 60);
}
function normalizeMenuCategoryKey(raw) {
	return cleanMenuCategoryName(raw).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
/**
* Reúne apenas as categorias realmente usadas no cardápio da loja
* (+ categorias novas criadas pelo lojista na sessão atual),
* sem duplicar maiúsculas/minúsculas ou acentos.
*/
function collectStoreMenuCategories(items, extraCategories = []) {
	const seen = /* @__PURE__ */ new Set();
	const result = [];
	const pushUnique = (raw) => {
		const cleaned = cleanMenuCategoryName(raw);
		if (!cleaned) return;
		const key = normalizeMenuCategoryKey(cleaned);
		if (!key || seen.has(key)) return;
		seen.add(key);
		result.push(cleaned);
	};
	for (const item of items) pushUnique(item.categoriaCardapio);
	for (const extra of extraCategories) pushUnique(extra);
	return result;
}
/**
* Se o lojista digitar uma categoria que já existe no cardápio (mesmo com
* diferença de maiúsculas ou acentos), reutiliza o nome já salvo.
*/
function resolveCategoryChoice(typed, existingCategories) {
	const cleaned = cleanMenuCategoryName(typed);
	if (!cleaned) return "";
	const key = normalizeMenuCategoryKey(cleaned);
	return existingCategories.find((cat) => normalizeMenuCategoryKey(cat) === key) ?? cleaned;
}
/**
* Agrupa os itens do cardápio por categoria (mantendo a ordem em que cada
* categoria aparece na loja e deixando itens sem categoria por último).
*/
function groupMenuItemsByCategory(items) {
	const byKey = /* @__PURE__ */ new Map();
	const ordered = [];
	let uncategorized = null;
	for (const item of items) {
		const cleaned = cleanMenuCategoryName(item.categoriaCardapio);
		if (!cleaned) {
			if (!uncategorized) uncategorized = {
				category: MENU_CATEGORY_FALLBACK_LABEL,
				key: "__sem_categoria__",
				items: []
			};
			uncategorized.items.push(item);
			continue;
		}
		const key = normalizeMenuCategoryKey(cleaned);
		const existing = byKey.get(key);
		if (existing) existing.items.push(item);
		else {
			const group = {
				category: cleaned,
				key,
				items: [item]
			};
			byKey.set(key, group);
			ordered.push(group);
		}
	}
	if (uncategorized) ordered.push(uncategorized);
	return ordered;
}
// src/components/MenuCategoryPicker.tsx
var MenuCategoryPicker = ({ id, value, onChange, existingCategories, disabled = false, error = false, compact = false, placeholder = "Escolher ou criar categoria..." }) => {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [draftName, setDraftName] = (0, import_react.useState)("");
	const [inputError, setInputError] = (0, import_react.useState)(null);
	const inputRef = (0, import_react.useRef)(null);
	const selectedKey = normalizeMenuCategoryKey(value);
	const allStoreCategories = (0, import_react.useMemo)(() => {
		const out = [...existingCategories];
		const currentClean = cleanMenuCategoryName(value);
		if (currentClean && !out.some((cat) => normalizeMenuCategoryKey(cat) === selectedKey)) out.push(currentClean);
		return out;
	}, [
		existingCategories,
		value,
		selectedKey
	]);
	const draftCleaned = cleanMenuCategoryName(draftName);
	const draftMatchesExisting = (0, import_react.useMemo)(() => {
		if (!draftCleaned) return null;
		const key = normalizeMenuCategoryKey(draftCleaned);
		return allStoreCategories.find((cat) => normalizeMenuCategoryKey(cat) === key) ?? null;
	}, [allStoreCategories, draftCleaned]);
	const suggestedExamples = (0, import_react.useMemo)(() => {
		const taken = new Set(allStoreCategories.map((cat) => normalizeMenuCategoryKey(cat)));
		return MENU_CATEGORY_EXAMPLES.filter((example) => !taken.has(normalizeMenuCategoryKey(example)));
	}, [allStoreCategories]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const handleKeyDown = (e) => {
			if (e.key === "Escape") {
				e.preventDefault();
				setOpen(false);
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [open]);
	const handleOpen = () => {
		if (disabled) return;
		setDraftName("");
		setInputError(null);
		setOpen(true);
	};
	const handleSelect = (category) => {
		const resolved = resolveCategoryChoice(category, allStoreCategories);
		if (!resolved) return;
		onChange(resolved);
		setDraftName("");
		setInputError(null);
		setOpen(false);
	};
	const handleCreateFromInput = () => {
		const cleaned = cleanMenuCategoryName(draftName);
		if (!cleaned) {
			setInputError("Digite o nome da categoria (ex: Marmitas, Bebidas).");
			inputRef.current?.focus();
			return;
		}
		handleSelect(cleaned);
	};
	const currentLabel = cleanMenuCategoryName(value);
	const sheet = open && typeof document !== "undefined" ? (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Selecionar ou criar categoria do produto",
		className: "fixed inset-0 z-[1400] bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4 touch-manipulation",
		onClick: () => setOpen(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border-t sm:border border-[#FFD6BA] shadow-2xl flex flex-col max-h-[84dvh] overflow-hidden",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3 px-4 py-3.5 border-b border-[#FFF0E6] bg-[#FFF8F3] shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-extrabold text-neutral-900",
							children: "Categoria do produto"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-neutral-500",
							children: "Escolha uma categoria do seu cardápio ou crie uma nova"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setOpen(false),
						"aria-label": "Fechar lista de categorias",
						className: "min-w-[44px] min-h-[44px] rounded-xl bg-white border border-[#FFD6BA] text-neutral-700 hover:bg-[#FFF0E6] inline-flex items-center justify-center shrink-0 cursor-pointer touch-manipulation",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 pt-3.5 pb-3 border-b border-[#FFF0E6] shrink-0 space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-bold text-neutral-600",
							children: "Criar nova categoria"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-stretch gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: inputRef,
								type: "text",
								maxLength: 60,
								value: draftName,
								onChange: (e) => {
									setDraftName(e.target.value);
									if (inputError) setInputError(null);
								},
								onKeyDown: (e) => {
									if (e.key === "Enter") {
										e.preventDefault();
										e.stopPropagation();
										handleCreateFromInput();
									}
								},
								placeholder: "Ex: Marmitas, Bebidas, Sobremesas",
								className: "flex-1 min-w-0 h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleCreateFromInput,
								className: "h-11 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.98] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1 shrink-0 cursor-pointer touch-manipulation",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 shrink-0" }), draftMatchesExisting ? "Usar" : "Criar"]
							})]
						}),
						inputError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-bold text-red-600",
							children: inputError
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto overscroll-contain px-4 py-3.5 space-y-4 pb-[max(env(safe-area-inset-bottom),20px)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-extrabold uppercase tracking-wide text-neutral-500",
							children: "Categorias do seu cardápio"
						}), allStoreCategories.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl bg-[#FFF8F3] border border-dashed border-[#FFD6BA] px-3.5 py-3 text-xs text-neutral-600",
							children: "Você ainda não criou categorias neste cardápio. Digite o nome acima ou toque em um exemplo abaixo."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-1.5",
							children: allStoreCategories.map((cat) => {
								const isSelected = normalizeMenuCategoryKey(cat) === selectedKey;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleSelect(cat),
									className: `w-full min-h-[48px] px-4 rounded-xl border text-left text-sm font-bold flex items-center justify-between gap-3 transition-colors cursor-pointer touch-manipulation ${isSelected ? "bg-[#FFF0E6] border-[#FF6A00] text-[#FF6A00]" : "bg-white border-[#FFD6BA] text-neutral-900 active:bg-[#FFF0E6]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: cat
									}), isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-[#FF6A00] shrink-0" })]
								}, normalizeMenuCategoryKey(cat));
							})
						})]
					}), suggestedExamples.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-extrabold uppercase tracking-wide text-neutral-500",
							children: "Exemplos rápidos (toque para usar)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: suggestedExamples.map((example) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleSelect(example),
								className: "min-h-[40px] px-3.5 rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] text-neutral-800 active:bg-[#FF6A00] active:text-white active:border-[#FF6A00] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer touch-manipulation",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" }), example]
							}, example))
						})]
					})]
				})
			]
		})
	}), document.body) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		id,
		type: "button",
		disabled,
		onClick: handleOpen,
		"aria-haspopup": "dialog",
		"aria-expanded": open,
		className: `w-full ${compact ? "min-h-[44px] text-xs bg-white" : "min-h-[46px] text-sm bg-[#FFF8F3]"} px-3.5 rounded-xl border ${error ? "border-red-400 ring-1 ring-red-200" : "border-[#FFD6BA]"} font-semibold flex items-center justify-between gap-2 text-left focus:outline-none focus:border-[#FF6A00] active:bg-[#FFF0E6] disabled:opacity-50 cursor-pointer touch-manipulation transition-colors`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `truncate ${currentLabel ? "text-neutral-900" : "text-neutral-400 font-normal"}`,
			children: currentLabel || placeholder
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4 text-[#FF6A00] shrink-0" })]
	}), sheet] });
};
// src/lib/weather.ts
function normalizeWeatherCity(cidade, endereco) {
	return (String(cidade || "").trim() || String(endereco || "").trim()).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
}
function weatherHaversineKm(lat1, lng1, lat2, lng2) {
	const toRad = (deg) => deg * Math.PI / 180;
	const R = 6371;
	const dLat = toRad(lat2 - lat1);
	const dLng = toRad(lng2 - lng1);
	const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
	return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}
function isSameWeatherRegion(a, b, maxRadiusKm = 15) {
	const cityA = normalizeWeatherCity(a.cidade);
	const cityB = normalizeWeatherCity(b.cidade);
	if (cityA && cityB && (cityA === cityB || cityA.includes(cityB) || cityB.includes(cityA))) return true;
	if (typeof a.lat === "number" && typeof a.lng === "number" && typeof b.lat === "number" && typeof b.lng === "number" && Number.isFinite(a.lat) && Number.isFinite(a.lng) && Number.isFinite(b.lat) && Number.isFinite(b.lng)) return weatherHaversineKm(a.lat, a.lng, b.lat, b.lng) <= maxRadiusKm;
	return false;
}
function isRecentWeatherDeclaration(ts, maxAgeHours = 6) {
	if (!ts) return false;
	const timeMs = ts instanceof Date ? ts.getTime() : new Date(ts).getTime();
	if (!Number.isFinite(timeMs)) return false;
	return Date.now() - timeMs <= maxAgeHours * 60 * 60 * 1e3;
}
function summarizeRegionalWeather(params) {
	let peerMauTempoDrivers = 0;
	let peerTempoBomDrivers = 0;
	let totalMauTempoDrivers = 0;
	let totalTempoBomDrivers = 0;
	const peerBadWeatherDriverNames = [];
	for (const e of params.entregadores) {
		if (!e.climaDeclarado || !isRecentWeatherDeclaration(e.climaDeclaradoEm)) continue;
		if (e.status === "RESERVA") continue;
		if (!isSameWeatherRegion(e, params.region)) continue;
		if (e.climaDeclarado === "MAU_TEMPO") {
			totalMauTempoDrivers += 1;
			if (e.id !== params.excludeEntregadorId) {
				peerMauTempoDrivers += 1;
				peerBadWeatherDriverNames.push(e.nome);
			}
		} else if (e.climaDeclarado === "TEMPO_BOM") {
			totalTempoBomDrivers += 1;
			if (e.id !== params.excludeEntregadorId) peerTempoBomDrivers += 1;
		}
	}
	let totalMauTempoLojas = 0;
	let totalTempoBomLojas = 0;
	const badWeatherLojaNames = [];
	for (const l of params.lojas ?? []) {
		if (!l.climaDeclarado || !isRecentWeatherDeclaration(l.climaDeclaradoEm)) continue;
		if (!isSameWeatherRegion(l, params.region)) continue;
		if (l.climaDeclarado === "MAU_TEMPO") {
			totalMauTempoLojas += 1;
			badWeatherLojaNames.push(l.nome);
		} else if (l.climaDeclarado === "TEMPO_BOM") totalTempoBomLojas += 1;
	}
	return {
		peerMauTempoDrivers,
		peerTempoBomDrivers,
		totalMauTempoDrivers,
		totalTempoBomDrivers,
		totalMauTempoLojas,
		totalTempoBomLojas,
		allOtherDriversMarkedBadWeather: peerMauTempoDrivers >= 1 && peerTempoBomDrivers === 0,
		peerBadWeatherDriverNames,
		badWeatherLojaNames
	};
}
// src/components/LojaPinModal.tsx
var EMPTY_SLOTS = [
	"",
	"",
	"",
	""
];
var DESKTOP_DIGIT_PAIRS = [
	{
		label: "1  •  2",
		pair: "12"
	},
	{
		label: "3  •  4",
		pair: "34"
	},
	{
		label: "5  •  6",
		pair: "56"
	},
	{
		label: "7  •  8",
		pair: "78"
	},
	{
		label: "9  •  0",
		pair: "90"
	}
];
function formatCountdown(ms) {
	const totalSec = Math.max(0, Math.ceil(ms / 1e3));
	const mins = Math.floor(totalSec / 60);
	const secs = totalSec % 60;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
var LojaPinModal = ({ open, mode, lojaId, lojaNome, targetLabel, initialLockedUntil, apiFetch, onClose, onSuccess }) => {
	const [effectiveMode, setEffectiveMode] = (0, import_react.useState)(mode);
	const [step, setStep] = (0, import_react.useState)(mode === "create" ? "new" : mode === "change" ? "current" : "verify");
	const [pinSlots, setPinSlots] = (0, import_react.useState)(EMPTY_SLOTS);
	const [pinPairs, setPinPairs] = (0, import_react.useState)([]);
	const [currentPinSaved, setCurrentPinSaved] = (0, import_react.useState)("");
	const [currentPinPairsSaved, setCurrentPinPairsSaved] = (0, import_react.useState)(null);
	const [firstNewPin, setFirstNewPin] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [attemptsLeft, setAttemptsLeft] = (0, import_react.useState)(null);
	const [lockedUntilMs, setLockedUntilMs] = (0, import_react.useState)(null);
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const pinOverlayRef = useMobileFullscreenOverlay(open, () => {
		if (!busy) onClose();
	});
	const inputRefs = (0, import_react.useRef)([
		null,
		null,
		null,
		null
	]);
	const pinSlotsRef = (0, import_react.useRef)(EMPTY_SLOTS);
	const pinPairsRef = (0, import_react.useRef)([]);
	const submittingRef = (0, import_react.useRef)(false);
	const digits = pinSlots.join("");
	const filledCount = pinPairs.length > 0 ? pinPairs.length : digits.length;
	const updateSlots = (0, import_react.useCallback)((next) => {
		pinSlotsRef.current = next;
		setPinSlots(next);
	}, []);
	const updatePairs = (0, import_react.useCallback)((next) => {
		pinPairsRef.current = next;
		setPinPairs(next);
	}, []);
	const focusSlot = (0, import_react.useCallback)((index) => {
		const clamped = Math.max(0, Math.min(3, index));
		window.requestAnimationFrame(() => {
			const el = inputRefs.current[clamped];
			if (el && !el.disabled) {
				el.focus();
				try {
					el.select();
				} catch {}
			}
		});
	}, []);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		submittingRef.current = false;
		setEffectiveMode(mode);
		setStep(mode === "create" ? "new" : mode === "change" ? "current" : "verify");
		updateSlots([...EMPTY_SLOTS]);
		updatePairs([]);
		setCurrentPinSaved("");
		setCurrentPinPairsSaved(null);
		setFirstNewPin("");
		setBusy(false);
		setErrorMsg(null);
		setAttemptsLeft(null);
		const parsedLock = initialLockedUntil ? Date.parse(initialLockedUntil) : NaN;
		if (Number.isFinite(parsedLock) && parsedLock > Date.now()) {
			setLockedUntilMs(parsedLock);
			setErrorMsg("PIN incorreto, tente novamente");
		} else setLockedUntilMs(null);
		setNowMs(Date.now());
	}, [
		open,
		mode,
		lojaId,
		initialLockedUntil,
		updateSlots,
		updatePairs
	]);
	(0, import_react.useEffect)(() => {
		if (!open || !lockedUntilMs) return;
		const timer = window.setInterval(() => {
			const current = Date.now();
			setNowMs(current);
			if (current >= lockedUntilMs) {
				setLockedUntilMs(null);
				setErrorMsg(null);
				setAttemptsLeft(null);
			}
		}, 500);
		return () => window.clearInterval(timer);
	}, [open, lockedUntilMs]);
	const remainingLockMs = lockedUntilMs && lockedUntilMs > nowMs ? lockedUntilMs - nowMs : 0;
	const isLocked = remainingLockMs > 0;
	(0, import_react.useEffect)(() => {
		if (!open || busy || isLocked) return;
		if (pinSlotsRef.current.every((slot) => !slot)) {
			const timer = window.setTimeout(() => {
				const el = inputRefs.current[0];
				if (el && !el.disabled) el.focus();
			}, 40);
			return () => window.clearTimeout(timer);
		}
	}, [
		open,
		busy,
		isLocked,
		step,
		digits
	]);
	const submitFourDigits = (0, import_react.useCallback)(async (pinValue) => {
		if (submittingRef.current || busy || isLocked || pinValue.length !== 4) return;
		submittingRef.current = true;
		setErrorMsg(null);
		try {
			if (effectiveMode === "create") {
				if (step === "new") {
					setFirstNewPin(pinValue);
					updateSlots([...EMPTY_SLOTS]);
					setStep("confirm");
					focusSlot(0);
					return;
				}
				if (pinValue !== firstNewPin) {
					setErrorMsg("Os dois PINs não coincidem. Digite o novo PIN novamente.");
					setFirstNewPin("");
					updateSlots([...EMPTY_SLOTS]);
					setStep("new");
					focusSlot(0);
					return;
				}
				setBusy(true);
				try {
					await apiFetch(`/api/lojas/${lojaId}/pin/create`, {
						method: "POST",
						body: JSON.stringify({ pin: pinValue })
					});
					onSuccess({ mode: "create" });
				} catch (err) {
					setErrorMsg(err instanceof Error ? err.message : "Erro ao criar o PIN da loja.");
					updateSlots([...EMPTY_SLOTS]);
					focusSlot(0);
				} finally {
					setBusy(false);
				}
				return;
			}
			if (effectiveMode === "verify") {
				setBusy(true);
				try {
					const res = await apiFetch(`/api/lojas/${lojaId}/pin/verify`, {
						method: "POST",
						body: JSON.stringify({ pin: pinValue })
					});
					if (res.ok && res.verified) {
						onSuccess({ mode: "verify" });
						return;
					}
					if (res.needsSetup) {
						setEffectiveMode("create");
						setStep("new");
						updateSlots([...EMPTY_SLOTS]);
						focusSlot(0);
						return;
					}
					if (res.locked && res.lockedUntil) {
						const parsed = Date.parse(res.lockedUntil);
						if (Number.isFinite(parsed)) {
							setLockedUntilMs(parsed);
							setNowMs(Date.now());
						}
					}
					setAttemptsLeft(typeof res.attemptsLeft === "number" ? res.attemptsLeft : null);
					setErrorMsg(res.error || "PIN incorreto, tente novamente");
					updateSlots([...EMPTY_SLOTS]);
					if (!res.locked) focusSlot(0);
				} catch (err) {
					setErrorMsg(err instanceof Error ? err.message : "PIN incorreto, tente novamente");
					updateSlots([...EMPTY_SLOTS]);
					focusSlot(0);
				} finally {
					setBusy(false);
				}
				return;
			}
			if (step === "current") {
				setBusy(true);
				try {
					const res = await apiFetch(`/api/lojas/${lojaId}/pin/verify`, {
						method: "POST",
						body: JSON.stringify({ pin: pinValue })
					});
					if (res.ok && res.verified) {
						setCurrentPinSaved(pinValue);
						updateSlots([...EMPTY_SLOTS]);
						setAttemptsLeft(null);
						setErrorMsg(null);
						setStep("new");
						focusSlot(0);
						return;
					}
					if (res.locked && res.lockedUntil) {
						const parsed = Date.parse(res.lockedUntil);
						if (Number.isFinite(parsed)) {
							setLockedUntilMs(parsed);
							setNowMs(Date.now());
						}
					}
					setAttemptsLeft(typeof res.attemptsLeft === "number" ? res.attemptsLeft : null);
					setErrorMsg(res.error || "PIN incorreto, tente novamente");
					updateSlots([...EMPTY_SLOTS]);
					if (!res.locked) focusSlot(0);
				} catch (err) {
					setErrorMsg(err instanceof Error ? err.message : "PIN incorreto, tente novamente");
					updateSlots([...EMPTY_SLOTS]);
					focusSlot(0);
				} finally {
					setBusy(false);
				}
				return;
			}
			if (step === "new") {
				setFirstNewPin(pinValue);
				updateSlots([...EMPTY_SLOTS]);
				setStep("confirm");
				focusSlot(0);
				return;
			}
			if (pinValue !== firstNewPin) {
				setErrorMsg("Os novos PINs não coincidem. Digite o novo PIN novamente.");
				setFirstNewPin("");
				updateSlots([...EMPTY_SLOTS]);
				setStep("new");
				focusSlot(0);
				return;
			}
			setBusy(true);
			try {
				const res = await apiFetch(`/api/lojas/${lojaId}/pin/change`, {
					method: "POST",
					body: JSON.stringify(currentPinPairsSaved && currentPinPairsSaved.length === 4 ? {
						currentPinPairs: currentPinPairsSaved,
						newPin: pinValue
					} : {
						currentPin: currentPinSaved,
						newPin: pinValue
					})
				});
				if (res.ok) {
					onSuccess({ mode: "change" });
					return;
				}
				if (res.locked && res.lockedUntil) {
					const parsed = Date.parse(res.lockedUntil);
					if (Number.isFinite(parsed)) {
						setLockedUntilMs(parsed);
						setNowMs(Date.now());
					}
				}
				setErrorMsg(res.error || "PIN incorreto, tente novamente");
				updateSlots([...EMPTY_SLOTS]);
				setStep("current");
				if (!res.locked) focusSlot(0);
			} catch (err) {
				setErrorMsg(err instanceof Error ? err.message : "Erro ao trocar o PIN da loja.");
				updateSlots([...EMPTY_SLOTS]);
				focusSlot(0);
			} finally {
				setBusy(false);
			}
		} finally {
			submittingRef.current = false;
		}
	}, [
		apiFetch,
		busy,
		currentPinPairsSaved,
		currentPinSaved,
		effectiveMode,
		firstNewPin,
		focusSlot,
		isLocked,
		lojaId,
		onSuccess,
		step,
		updateSlots
	]);
	const submitFourPairs = (0, import_react.useCallback)(async (pairs) => {
		if (submittingRef.current || busy || isLocked || pairs.length !== 4) return;
		submittingRef.current = true;
		setErrorMsg(null);
		setBusy(true);
		try {
			const res = await apiFetch(`/api/lojas/${lojaId}/pin/verify`, {
				method: "POST",
				body: JSON.stringify({ digitPairs: pairs })
			});
			if (effectiveMode === "verify") {
				if (res.ok && res.verified) {
					onSuccess({ mode: "verify" });
					return;
				}
				if (res.needsSetup) {
					setEffectiveMode("create");
					setStep("new");
					updatePairs([]);
					updateSlots([...EMPTY_SLOTS]);
					focusSlot(0);
					return;
				}
			} else if (effectiveMode === "change" && step === "current") {
				if (res.ok && res.verified) {
					setCurrentPinSaved("");
					setCurrentPinPairsSaved(pairs);
					updatePairs([]);
					updateSlots([...EMPTY_SLOTS]);
					setAttemptsLeft(null);
					setErrorMsg(null);
					setStep("new");
					focusSlot(0);
					return;
				}
			}
			if (res.locked && res.lockedUntil) {
				const parsed = Date.parse(res.lockedUntil);
				if (Number.isFinite(parsed)) {
					setLockedUntilMs(parsed);
					setNowMs(Date.now());
				}
			}
			setAttemptsLeft(typeof res.attemptsLeft === "number" ? res.attemptsLeft : null);
			setErrorMsg(res.error || "PIN incorreto, tente novamente");
			updatePairs([]);
			updateSlots([...EMPTY_SLOTS]);
		} catch (err) {
			setErrorMsg(err instanceof Error ? err.message : "PIN incorreto, tente novamente");
			updatePairs([]);
			updateSlots([...EMPTY_SLOTS]);
		} finally {
			setBusy(false);
			submittingRef.current = false;
		}
	}, [
		apiFetch,
		busy,
		effectiveMode,
		focusSlot,
		isLocked,
		lojaId,
		onSuccess,
		step,
		updatePairs,
		updateSlots
	]);
	const handleDesktopPairPress = (0, import_react.useCallback)((pair) => {
		if (busy || isLocked) return;
		if (errorMsg && !isLocked) setErrorMsg(null);
		if (pinPairsRef.current.length >= 4) return;
		if (pinSlotsRef.current.some((s) => s.length > 0)) updateSlots([...EMPTY_SLOTS]);
		const next = [...pinPairsRef.current, pair].slice(0, 4);
		updatePairs(next);
		if (next.length === 4) window.setTimeout(() => {
			submitFourPairs(next);
		}, 80);
	}, [
		busy,
		errorMsg,
		isLocked,
		submitFourPairs,
		updatePairs,
		updateSlots
	]);
	const scheduleSubmitIfComplete = (0, import_react.useCallback)((next) => {
		if (next.every((d) => d.length === 1)) {
			const fullPin = next.join("");
			window.setTimeout(() => {
				submitFourDigits(fullPin);
			}, 80);
		}
	}, [submitFourDigits]);
	const setDigitAt = (0, import_react.useCallback)((index, digit, shouldFocusNext = true) => {
		if (busy || isLocked || !/^[0-9]$/.test(digit)) return;
		if (pinPairsRef.current.length > 0) updatePairs([]);
		if (errorMsg && !isLocked) setErrorMsg(null);
		const next = [...pinSlotsRef.current];
		next[index] = digit;
		updateSlots(next);
		if (next.every((d) => d.length === 1)) {
			scheduleSubmitIfComplete(next);
			return;
		}
		if (shouldFocusNext) {
			if (index < 3) focusSlot(index + 1);
			else {
				const firstEmpty = next.findIndex((d) => !d);
				if (firstEmpty !== -1) focusSlot(firstEmpty);
			}
		}
	}, [
		busy,
		errorMsg,
		focusSlot,
		isLocked,
		scheduleSubmitIfComplete,
		updatePairs,
		updateSlots
	]);
	const applyPastedText = (0, import_react.useCallback)((rawText, startIndex = 0) => {
		if (busy || isLocked) return;
		const cleaned = rawText.replace(/\D/g, "").slice(0, 4);
		if (!cleaned) return;
		if (pinPairsRef.current.length > 0) updatePairs([]);
		if (errorMsg && !isLocked) setErrorMsg(null);
		const next = [...pinSlotsRef.current];
		const origin = cleaned.length >= 4 ? 0 : startIndex;
		for (let i = 0; i < cleaned.length && origin + i < 4; i++) next[origin + i] = cleaned[i];
		updateSlots(next);
		if (next.every((d) => d.length === 1)) {
			focusSlot(3);
			scheduleSubmitIfComplete(next);
		} else {
			const nextFocusIdx = Math.min(3, origin + cleaned.length);
			focusSlot(nextFocusIdx);
		}
	}, [
		busy,
		errorMsg,
		focusSlot,
		isLocked,
		scheduleSubmitIfComplete,
		updatePairs,
		updateSlots
	]);
	const handleDigitPress = (0, import_react.useCallback)((d) => {
		if (busy || isLocked) return;
		if (pinPairsRef.current.length > 0) updatePairs([]);
		const firstEmpty = pinSlotsRef.current.findIndex((slot) => !slot);
		if (firstEmpty === -1) return;
		setDigitAt(firstEmpty, d, false);
	}, [
		busy,
		isLocked,
		setDigitAt,
		updatePairs
	]);
	const handleBackspace = (0, import_react.useCallback)(() => {
		if (busy || isLocked) return;
		if (pinPairsRef.current.length > 0) {
			updatePairs(pinPairsRef.current.slice(0, -1));
			return;
		}
		const next = [...pinSlotsRef.current];
		for (let i = 3; i >= 0; i--) if (next[i]) {
			next[i] = "";
			updateSlots(next);
			return;
		}
	}, [
		busy,
		isLocked,
		updatePairs,
		updateSlots
	]);
	const handleClear = (0, import_react.useCallback)(() => {
		if (busy || isLocked) return;
		updatePairs([]);
		updateSlots([...EMPTY_SLOTS]);
		focusSlot(0);
	}, [
		busy,
		focusSlot,
		isLocked,
		updatePairs,
		updateSlots
	]);
	const handleSlotChange = (0, import_react.useCallback)((index, rawValue) => {
		if (busy || isLocked) return;
		const cleaned = rawValue.replace(/\D/g, "");
		const prevVal = pinSlotsRef.current[index];
		if (cleaned.length === 0) {
			const next = [...pinSlotsRef.current];
			next[index] = "";
			updateSlots(next);
			return;
		}
		if (cleaned.length >= 3) {
			applyPastedText(cleaned, 0);
			return;
		}
		if (cleaned.length === 2) {
			const newChar = prevVal && cleaned[0] === prevVal ? cleaned[1] : prevVal && cleaned[1] === prevVal ? cleaned[0] : cleaned[cleaned.length - 1];
			setDigitAt(index, newChar, true);
			return;
		}
		setDigitAt(index, cleaned[0], true);
	}, [
		applyPastedText,
		busy,
		isLocked,
		setDigitAt,
		updateSlots
	]);
	const handleSlotKeyDown = (0, import_react.useCallback)((index, e) => {
		if (e.key === "Escape" && !busy) {
			e.preventDefault();
			onClose();
			return;
		}
		if (e.ctrlKey || e.metaKey || e.altKey) return;
		if (busy || isLocked) {
			if (e.key !== "Tab") e.preventDefault();
			return;
		}
		if (/^[0-9]$/.test(e.key)) {
			e.preventDefault();
			setDigitAt(index, e.key, true);
			return;
		}
		if (e.key === "Backspace" || e.keyCode === 8) {
			e.preventDefault();
			const next = [...pinSlotsRef.current];
			if (next[index]) {
				next[index] = "";
				updateSlots(next);
			} else if (index > 0) {
				next[index - 1] = "";
				updateSlots(next);
				focusSlot(index - 1);
			}
			return;
		}
		if (e.key === "Delete") {
			e.preventDefault();
			const next = [...pinSlotsRef.current];
			next[index] = "";
			updateSlots(next);
			return;
		}
		if (e.key === "ArrowLeft" && index > 0) {
			e.preventDefault();
			focusSlot(index - 1);
			return;
		}
		if (e.key === "ArrowRight" && index < 3) {
			e.preventDefault();
			focusSlot(index + 1);
			return;
		}
		if (e.key.length === 1) e.preventDefault();
	}, [
		busy,
		focusSlot,
		isLocked,
		onClose,
		setDigitAt,
		updateSlots
	]);
	const handleSlotPaste = (0, import_react.useCallback)((index, e) => {
		const cleaned = (e.clipboardData?.getData("text") || "").replace(/\D/g, "");
		if (!cleaned) return;
		e.preventDefault();
		applyPastedText(cleaned, index);
	}, [applyPastedText]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onWindowKeyDown = (e) => {
			if (e.key === "Escape" && !busy) {
				e.preventDefault();
				onClose();
				return;
			}
			const target = e.target;
			if (target && inputRefs.current.some((el) => el === target)) return;
			if (e.ctrlKey || e.metaKey || e.altKey || busy || isLocked) return;
			if (/^[0-9]$/.test(e.key)) {
				e.preventDefault();
				const firstEmpty = pinSlotsRef.current.findIndex((slot) => !slot);
				setDigitAt(firstEmpty === -1 ? 3 : firstEmpty, e.key, true);
			} else if (e.key === "Backspace") {
				e.preventDefault();
				const next = [...pinSlotsRef.current];
				for (let i = 3; i >= 0; i--) if (next[i]) {
					next[i] = "";
					updateSlots(next);
					focusSlot(i);
					return;
				}
				focusSlot(0);
			}
		};
		const onWindowPaste = (e) => {
			if (e.defaultPrevented || busy || isLocked) return;
			const cleaned = (e.clipboardData?.getData("text") || "").replace(/\D/g, "");
			if (!cleaned) return;
			e.preventDefault();
			applyPastedText(cleaned, 0);
		};
		window.addEventListener("keydown", onWindowKeyDown);
		window.addEventListener("paste", onWindowPaste);
		return () => {
			window.removeEventListener("keydown", onWindowKeyDown);
			window.removeEventListener("paste", onWindowPaste);
		};
	}, [
		open,
		busy,
		isLocked,
		onClose,
		setDigitAt,
		updateSlots,
		focusSlot,
		applyPastedText
	]);
	if (!open) return null;
	const headerTitle = mode === "create" ? "Criar PIN da Loja" : mode === "change" ? "Trocar PIN da Loja" : "PIN de Proteção da Loja";
	const promptTitle = mode === "verify" ? "Digite o PIN da loja para continuar" : mode === "create" ? step === "new" ? "Crie o PIN de 4 dígitos da loja" : "Confirme o PIN de 4 dígitos" : step === "current" ? "Digite o PIN atual da loja" : step === "new" ? "Digite o novo PIN de 4 dígitos" : "Confirme o novo PIN de 4 dígitos";
	const promptSubtitle = mode === "verify" ? targetLabel ? `${targetLabel} · ${lojaNome}` : lojaNome : mode === "create" ? step === "new" ? `Primeiro acesso protegido em ${lojaNome}. O PIN protege todas as funções, menos Pedidos.` : "Repita os mesmos 4 números para salvar o PIN da loja." : step === "current" ? `Confirme o PIN atual de ${lojaNome} antes de definir um novo.` : step === "new" ? "Escolha 4 números para o novo PIN desta loja." : "Repita o novo PIN para concluir a alteração.";
	if (typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: pinOverlayRef,
		role: "dialog",
		"aria-modal": "true",
		"aria-label": headerTitle,
		onClick: () => {
			if (!busy) onClose();
		},
		className: "fixed inset-0 z-[1350] bg-white sm:bg-black/55 sm:backdrop-blur-xs flex flex-col sm:items-center sm:justify-center sm:p-4 overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full h-full sm:h-auto sm:max-h-[92dvh] sm:max-w-md bg-white sm:border-2 sm:border-[#FF6A00] sm:rounded-3xl sm:shadow-2xl flex flex-col overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "bg-gradient-to-r from-[#FF6A00] to-[#E64D00] text-white px-4 sm:px-5 pt-[max(env(safe-area-inset-top),14px)] pb-3.5 flex items-center gap-3 shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: busy,
					onClick: onClose,
					"aria-label": "Voltar",
					className: "min-h-[44px] px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-50 touch-manipulation",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Voltar" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 min-w-0 flex-1",
					children: [mode === "create" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 shrink-0" }) : mode === "change" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-extrabold truncate",
						children: headerTitle
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm sm:text-base font-extrabold text-neutral-900 leading-snug",
							children: promptTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-neutral-500 leading-relaxed",
							children: promptSubtitle
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-center gap-3 sm:gap-3.5 py-1.5",
						children: [
							0,
							1,
							2,
							3
						].map((idx) => {
							const value = pinPairs[idx] ? "•" : pinSlots[idx];
							const filled = value.length > 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: (el) => {
									inputRefs.current[idx] = el;
								},
								type: "password",
								inputMode: "numeric",
								pattern: "[0-9]*",
								autoComplete: idx === 0 ? "one-time-code" : "off",
								enterKeyHint: idx === 3 ? "done" : "next",
								maxLength: 4,
								value,
								disabled: busy || isLocked,
								"aria-label": `Dígito ${idx + 1} do PIN`,
								onFocus: (e) => {
									try {
										e.currentTarget.select();
									} catch {}
								},
								onClick: (e) => {
									e.currentTarget.focus();
									try {
										e.currentTarget.select();
									} catch {}
								},
								onChange: (e) => handleSlotChange(idx, e.target.value),
								onKeyDown: (e) => handleSlotKeyDown(idx, e),
								onPaste: (e) => handleSlotPaste(idx, e),
								className: `w-15 h-16 sm:w-16 sm:h-17 rounded-2xl border-2 text-center text-2xl sm:text-3xl font-black font-mono-num caret-[#FF6A00] outline-none transition-all cursor-text disabled:cursor-not-allowed ${isLocked ? "border-red-300 bg-red-50 text-red-500" : filled ? "border-[#FF6A00] bg-[#FFF0E6] text-[#FF6A00] shadow-sm focus:bg-white focus:ring-4 focus:ring-[#FF6A00]/20" : "border-[#FFD6BA] bg-[#FFF8F3] text-neutral-900 hover:border-[#FF6A00]/65 focus:border-[#FF6A00] focus:bg-white focus:ring-4 focus:ring-[#FF6A00]/20"}`
							}, idx);
						})
					}),
					errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-center space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold text-red-700",
							children: errorMsg
						}), isLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] font-bold text-red-600 font-mono-num",
							children: [
								"Bloqueado por 5 minutos · Tente novamente em",
								" ",
								formatCountdown(remainingLockMs)
							]
						}) : attemptsLeft !== null && attemptsLeft > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold text-red-600",
							children: attemptsLeft === 1 ? "Resta 1 tentativa antes do bloqueio de 5 minutos." : `Restam ${attemptsLeft} tentativas antes do bloqueio de 5 minutos.`
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:hidden grid-cols-3 gap-2.5 pt-1 select-none",
						children: [
							[
								"1",
								"2",
								"3",
								"4",
								"5",
								"6",
								"7",
								"8",
								"9"
							].map((num) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: busy || isLocked,
								onClick: () => handleDigitPress(num),
								className: "h-13 rounded-2xl bg-[#FFF8F3] hover:bg-[#FFF0E6] active:scale-95 active:bg-[#FFD6BA] border border-[#FFD6BA] text-neutral-900 font-mono-num text-xl font-extrabold transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer shadow-2xs",
								children: num
							}, num)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: busy || isLocked || filledCount === 0,
								onClick: handleClear,
								className: "h-13 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-95 text-neutral-700 text-xs font-extrabold transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer",
								children: "Limpar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: busy || isLocked,
								onClick: () => handleDigitPress("0"),
								className: "h-13 rounded-2xl bg-[#FFF8F3] hover:bg-[#FFF0E6] active:scale-95 active:bg-[#FFD6BA] border border-[#FFD6BA] text-neutral-900 font-mono-num text-xl font-extrabold transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer shadow-2xs",
								children: "0"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: busy || isLocked || filledCount === 0,
								onClick: handleBackspace,
								"aria-label": "Apagar último dígito",
								className: "h-13 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-95 text-neutral-700 flex items-center justify-center transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delete, { className: "w-5 h-5" })
							})
						]
					}),
					step === "verify" || step === "current" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden md:block space-y-2.5 pt-1 select-none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold text-neutral-500 text-center",
								children: "Toque no quadrado que contém o número do seu PIN (2 números por tecla para privacidade)."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [DESKTOP_DIGIT_PAIRS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: busy || isLocked,
									onClick: () => handleDesktopPairPress(item.pair),
									className: "h-16 rounded-2xl bg-[#FFF8F3] hover:bg-[#FFF0E6] hover:border-[#FF6A00] active:scale-[0.98] active:bg-[#FFD6BA] border-2 border-[#FFD6BA] text-neutral-900 font-mono-num text-2xl font-black tracking-wide transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer shadow-xs",
									children: item.label
								}, item.pair)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: busy || isLocked || filledCount === 0,
									onClick: handleBackspace,
									"aria-label": "Apagar último dígito",
									className: "h-16 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-[0.98] border border-neutral-200 text-neutral-800 text-sm font-extrabold flex items-center justify-center gap-2 transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delete, { className: "w-5 h-5" }), "Apagar"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: busy || isLocked || filledCount === 0,
								onClick: handleClear,
								className: "w-full h-12 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-[0.99] text-neutral-700 text-sm font-extrabold transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer",
								children: "Limpar tudo"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden md:grid grid-cols-3 gap-3 pt-1 select-none",
						children: [
							[
								"1",
								"2",
								"3",
								"4",
								"5",
								"6",
								"7",
								"8",
								"9"
							].map((num) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: busy || isLocked,
								onClick: () => handleDigitPress(num),
								className: "h-16 rounded-2xl bg-[#FFF8F3] hover:bg-[#FFF0E6] hover:border-[#FF6A00] active:scale-[0.98] active:bg-[#FFD6BA] border-2 border-[#FFD6BA] text-neutral-900 font-mono-num text-2xl font-black transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer shadow-xs",
								children: num
							}, num)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: busy || isLocked || filledCount === 0,
								onClick: handleClear,
								className: "h-16 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-[0.98] text-neutral-700 text-sm font-extrabold transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer",
								children: "Limpar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: busy || isLocked,
								onClick: () => handleDigitPress("0"),
								className: "h-16 rounded-2xl bg-[#FFF8F3] hover:bg-[#FFF0E6] hover:border-[#FF6A00] active:scale-[0.98] active:bg-[#FFD6BA] border-2 border-[#FFD6BA] text-neutral-900 font-mono-num text-2xl font-black transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer shadow-xs",
								children: "0"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: busy || isLocked || filledCount === 0,
								onClick: handleBackspace,
								"aria-label": "Apagar último dígito",
								className: "h-16 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-[0.98] text-neutral-700 flex items-center justify-center transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delete, { className: "w-6 h-6" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-between gap-2 pt-1 pb-[max(env(safe-area-inset-bottom),12px)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busy,
							onClick: onClose,
							className: "w-full min-h-[48px] rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-sm font-extrabold cursor-pointer transition-colors touch-manipulation",
							children: busy ? "Verificando PIN..." : "Cancelar"
						})
					})
				]
			})]
		})
	}), document.body);
};
// src/components/LojaApp.tsx
var DriverAvatarCard = ({ entregador }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-2.5 flex items-center gap-3",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-11 h-11 rounded-full border-2 border-[#FF6A00] bg-[#FFF0E6] overflow-hidden flex items-center justify-center shrink-0",
		children: isSafeImageSrc(entregador.fotoRosto) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: entregador.fotoRosto,
			alt: entregador.nome,
			className: "w-full h-full object-cover"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-5 h-5 text-[#FF6A00]" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] font-bold text-[#FF6A00] uppercase tracking-wide",
				children: "Entregador designado"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs sm:text-sm font-extrabold text-neutral-900 truncate",
				children: entregador.nome
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-[11px] text-neutral-500 truncate",
				children: [entregador.veiculo, entregador.telefone ? ` · ${entregador.telefone}` : ""]
			})
		]
	})]
});
function isSafeImageSrc(url) {
	const s = String(url ?? "").trim();
	if (!s) return false;
	return s.startsWith("/") || s.startsWith("https://") || s.startsWith("http://") || s.startsWith("data:image/");
}
function compressImageFileToDataUrl(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Não foi possível ler a imagem."));
		reader.onload = () => {
			const img = new Image();
			img.onerror = () => reject(/* @__PURE__ */ new Error("Formato de imagem inválido."));
			img.onload = () => {
				const scale = Math.min(1, 480 / Math.max(img.width, img.height, 1));
				const width = Math.max(1, Math.round(img.width * scale));
				const height = Math.max(1, Math.round(img.height * scale));
				const canvas = document.createElement("canvas");
				canvas.width = width;
				canvas.height = height;
				const ctx = canvas.getContext("2d");
				if (!ctx) {
					reject(/* @__PURE__ */ new Error("Erro ao processar imagem."));
					return;
				}
				ctx.drawImage(img, 0, 0, width, height);
				resolve(canvas.toDataURL("image/jpeg", .8));
			};
			img.src = String(reader.result || "");
		};
		reader.readAsDataURL(file);
	});
}
var LojaApp = ({ data, busy, userEmail, maintenanceConfig = EMPTY_MAINTENANCE_CONFIG, apiFetch, menuSignal, customSessionTargetId, ownerLojas, onSelectLoja, onCreateBranchLoja, onRefresh, onNotify, onUpdatePedidoStatus, onChamarEntregador, onExpirarChamadaEntregador, onConfirmPickup, onResolveOrderReturn, onDeletePedido, onToggleLoja, onUpdateLojaConfig, onVerifyEmailCode, onResendEmailCode, onOpenSupport, loadError, onSignOut, onStartStoreSignup, onRefreshSession, onTryLinkStore }) => {
	const emailMatchedLoja = (0, import_react.useMemo)(() => {
		const norm = String(userEmail ?? "").trim().toLowerCase();
		if (!norm) return null;
		return data.lojas.find((l) => (l.email || "").trim().toLowerCase() === norm) ?? null;
	}, [data.lojas, userEmail]);
	const loja = (0, import_react.useMemo)(() => {
		if (customSessionTargetId) {
			const byTarget = data.lojas.find((l) => l.id === customSessionTargetId);
			if (byTarget) return byTarget;
		}
		return emailMatchedLoja ?? ownerLojas?.[0] ?? null;
	}, [
		data.lojas,
		customSessionTargetId,
		emailMatchedLoja,
		ownerLojas
	]);
	const myOwnerLojas = (0, import_react.useMemo)(() => {
		if (ownerLojas && ownerLojas.length > 0) return ownerLojas;
		return loja ? [loja] : [];
	}, [ownerLojas, loja]);
	const [isProtectedAdminEmailAsync, setIsProtectedAdminEmailAsync] = (0, import_react.useState)(false);
	const [linkModalOpen, setLinkModalOpen] = (0, import_react.useState)(false);
	const [linkPhone, setLinkPhone] = (0, import_react.useState)("");
	const [linkEmail, setLinkEmail] = (0, import_react.useState)(() => String(userEmail || "").trim().toLowerCase());
	const [linkLojaNome, setLinkLojaNome] = (0, import_react.useState)("");
	const [linkBusy, setLinkBusy] = (0, import_react.useState)(false);
	const [linkFeedback, setLinkFeedback] = (0, import_react.useState)(null);
	const [retryingLoad, setRetryingLoad] = (0, import_react.useState)(false);
	const isProtectedAdminEmail = (0, import_react.useMemo)(() => {
		const candidateEmail = (loja?.email || userEmail || auth.currentUser?.email || "").trim().toLowerCase();
		return isProtectedAdminEmailAsync || isProtectedAdminEmailSync(candidateEmail, null, {
			colaboradores: data.colaboradores,
			socios: data.socios
		});
	}, [
		isProtectedAdminEmailAsync,
		loja?.email,
		userEmail,
		data.colaboradores,
		data.socios
	]);
	(0, import_react.useEffect)(() => {
		let active = true;
		const candidateEmail = (loja?.email || userEmail || auth.currentUser?.email || "").trim().toLowerCase();
		if (!candidateEmail && !auth.currentUser) {
			setIsProtectedAdminEmailAsync(false);
			return () => {
				active = false;
			};
		}
		isProtectedAdminEmailAccount(auth.currentUser?.uid || "", candidateEmail).then((protectedFlag) => {
			if (active) setIsProtectedAdminEmailAsync(protectedFlag);
		});
		return () => {
			active = false;
		};
	}, [loja?.email, userEmail]);
	const [activeSection, setActiveSection] = (0, import_react.useState)("home");
	const [pedidosViewTab, setPedidosViewTab] = (0, import_react.useState)("ativos");
	const navigateToSection = (0, import_react.useCallback)((next) => {
		setActiveSection(next);
		if (typeof window !== "undefined") window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	}, []);
	const [hasStorePanelPin, setHasStorePanelPin] = (0, import_react.useState)(Boolean(loja?.hasLojaPin));
	const [storePanelPinLockedUntil, setStorePanelPinLockedUntil] = (0, import_react.useState)(null);
	const [pinGateModal, setPinGateModal] = (0, import_react.useState)(null);
	const [lastRetiradaReceipt, setLastRetiradaReceipt] = (0, import_react.useState)(null);
	const loadStorePanelPinStatus = (0, import_react.useCallback)(async (targetLojaId) => {
		try {
			const res = await apiFetch(`/api/lojas/${targetLojaId}/pin-status`);
			setHasStorePanelPin(Boolean(res.hasPin));
			setStorePanelPinLockedUntil(res.locked ? res.lockedUntil ?? null : null);
			return res;
		} catch {
			const fallbackHasPin = Boolean(loja?.hasLojaPin);
			setHasStorePanelPin(fallbackHasPin);
			return {
				hasPin: fallbackHasPin,
				locked: false,
				lockedUntil: null
			};
		}
	}, [apiFetch, loja?.hasLojaPin]);
	(0, import_react.useEffect)(() => {
		if (!loja?.id) return;
		setHasStorePanelPin(Boolean(loja.hasLojaPin));
		setStorePanelPinLockedUntil(null);
		loadStorePanelPinStatus(loja.id);
	}, [
		loja?.id,
		loja?.hasLojaPin,
		loadStorePanelPinStatus
	]);
	const SECTION_PIN_LABELS = {
		cardapio: "Cardápio",
		entrega: "Entrega e Frete",
		horario: "Horário da Loja",
		perfil: "Perfil da Loja",
		minhas_lojas: "Minhas Lojas",
		taxas: "Financeiro"
	};
	const requestProtectedSection = (0, import_react.useCallback)(async (next, afterUnlock) => {
		if (next === "home" || next === "pedidos" || next === "clima" || !loja?.id) {
			navigateToSection(next);
			afterUnlock?.();
			return;
		}
		const status = await loadStorePanelPinStatus(loja.id);
		setPinGateModal({
			mode: status.hasPin ? "verify" : "create",
			targetSection: next,
			targetLabel: SECTION_PIN_LABELS[next] || "Função protegida",
			afterUnlock
		});
	}, [
		loadStorePanelPinStatus,
		loja?.id,
		navigateToSection
	]);
	const handleOpenChangeStorePinModal = (0, import_react.useCallback)(async () => {
		if (!loja?.id) return;
		const status = await loadStorePanelPinStatus(loja.id);
		setPinGateModal({
			mode: status.hasPin ? "change" : "create",
			targetLabel: "Perfil da Loja"
		});
	}, [loadStorePanelPinStatus, loja?.id]);
	const lastProcessedMenuTickRef = (0, import_react.useRef)(null);
	const storeAddressSectionRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!menuSignal) return;
		if (lastProcessedMenuTickRef.current === menuSignal.tick) return;
		lastProcessedMenuTickRef.current = menuSignal.tick;
		if (menuSignal.type === "LOJA_HOME") navigateToSection("home");
		else if (menuSignal.type === "PEDIDOS") navigateToSection("pedidos");
		else if (menuSignal.type === "PERFIL" || menuSignal.type === "ENDERECO") requestProtectedSection("perfil", () => {
			if (menuSignal.type === "ENDERECO") window.setTimeout(() => {
				storeAddressSectionRef.current?.scrollIntoView({
					behavior: "smooth",
					block: "start"
				});
			}, 120);
		});
	}, [
		menuSignal?.type,
		menuSignal?.tick,
		navigateToSection,
		requestProtectedSection
	]);
	const platformRules = (0, import_react.useMemo)(() => parseGfoodPlatformRules(data.configuracoes), [data.configuracoes]);
	const [openStoreWeatherModal, setOpenStoreWeatherModal] = (0, import_react.useState)(false);
	const [outOfHoursConfirmModal, setOutOfHoursConfirmModal] = (0, import_react.useState)(false);
	const [pendingDeliverySwitchOwnDriver, setPendingDeliverySwitchOwnDriver] = (0, import_react.useState)(null);
	const [horariosDraft, setHorariosDraft] = (0, import_react.useState)(() => ({ ...DEFAULT_LOJA_HORARIOS_SEMANA }));
	const [horariosSaving, setHorariosSaving] = (0, import_react.useState)(false);
	const [localPauseReason, setLocalPauseReason] = (0, import_react.useState)(null);
	const [inactivityDurationMin, setInactivityDurationMin] = (0, import_react.useState)(15);
	const [inactivityRemainingMs, setInactivityRemainingMs] = (0, import_react.useState)(LOJA_INACTIVITY_TIMEOUT_MS);
	const [inactivityTimerPaused, setInactivityTimerPaused] = (0, import_react.useState)(false);
	const [logoCropModal, setLogoCropModal] = (0, import_react.useState)(null);
	const [orderRingMinRemainingMs, setOrderRingMinRemainingMs] = (0, import_react.useState)(null);
	const [scheduleClockNowMs, setScheduleClockNowMs] = (0, import_react.useState)(() => Date.now());
	const inactivityDurationMinRef = (0, import_react.useRef)(15);
	const inactivityDeadlineMsRef = (0, import_react.useRef)(Date.now() + LOJA_INACTIVITY_TIMEOUT_MS);
	const inactivityTimerPausedRef = (0, import_react.useRef)(false);
	const inactivityPausedRemainingRef = (0, import_react.useRef)(LOJA_INACTIVITY_TIMEOUT_MS);
	const lastRemoteInactivitySyncRef = (0, import_react.useRef)({
		syncedAtMs: 0,
		deadlineMs: 0
	});
	const inactivityAdjustDebounceRef = (0, import_react.useRef)(null);
	const storeOpenedLocalMsRef = (0, import_react.useRef)(0);
	const localOverrideOpenUntilRef = (0, import_react.useRef)(0);
	const autoPauseInFlightRef = (0, import_react.useRef)(false);
	const prevAtivaRef = (0, import_react.useRef)(false);
	const ringWatchStartByOrderRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const [selectedStoreClima, setSelectedStoreClima] = (0, import_react.useState)("");
	const [unlockClientModal, setUnlockClientModal] = (0, import_react.useState)(null);
	const [unlockProvaInput, setUnlockProvaInput] = (0, import_react.useState)("");
	const [unlockBusy, setUnlockBusy] = (0, import_react.useState)(false);
	const weatherOverlayRef = useMobileFullscreenOverlay(openStoreWeatherModal, () => setOpenStoreWeatherModal(false));
	const unlockClientOverlayRef = useMobileFullscreenOverlay(Boolean(unlockClientModal), () => {
		if (!unlockBusy) setUnlockClientModal(null);
	});
	const [pendingVerify, setPendingVerify] = (0, import_react.useState)(null);
	const [returnCodeBusyId, setReturnCodeBusyId] = (0, import_react.useState)(null);
	const [notifPerm, setNotifPerm] = (0, import_react.useState)(() => getLojaNotificationPermission());
	const [addBranchOpen, setAddBranchOpen] = (0, import_react.useState)(false);
	const [branchSaving, setBranchSaving] = (0, import_react.useState)(false);
	const [branchGeoBusy, setBranchGeoBusy] = (0, import_react.useState)(false);
	const [branchLogoBusy, setBranchLogoBusy] = (0, import_react.useState)(false);
	const [branchError, setBranchError] = (0, import_react.useState)(null);
	const [branchGeoHint, setBranchGeoHint] = (0, import_react.useState)(null);
	const [branchPinCoords, setBranchPinCoords] = (0, import_react.useState)({
		lat: ALEGRE_ES_CENTER.lat,
		lng: ALEGRE_ES_CENTER.lng
	});
	const [branchPinConfirmed, setBranchPinConfirmed] = (0, import_react.useState)(false);
	const [branchPinSource, setBranchPinSource] = (0, import_react.useState)(null);
	const [branchForm, setBranchForm] = (0, import_react.useState)({
		nome: "",
		cidade: "",
		estado: "ES",
		endereco: "",
		telefone: "",
		categoria: "Delivery",
		categoriaOutro: "",
		tempoEntrega: "30-45 min",
		chavePix: "",
		imagemUrl: "",
		usaEntregadorProprio: false
	});
	const handleOpenAddBranchForm = () => {
		setBranchError(null);
		setBranchGeoHint(null);
		setAddBranchOpen((prev) => {
			const next = !prev;
			if (next) {
				const baseLat = loja && isValidNonZeroCoords(loja.lat, loja.lng) ? loja.lat : ALEGRE_ES_CENTER.lat;
				const baseLng = loja && isValidNonZeroCoords(loja.lat, loja.lng) ? loja.lng : ALEGRE_ES_CENTER.lng;
				setBranchPinCoords({
					lat: baseLat,
					lng: baseLng
				});
				setBranchPinConfirmed(false);
				setBranchPinSource(null);
				setBranchForm((f) => ({
					...f,
					chavePix: f.chavePix || loja?.chavePix || "",
					telefone: f.telefone || loja?.telefone || ""
				}));
			}
			return next;
		});
	};
	const handleBranchLogoUpload = async (file) => {
		if (!file) return;
		if (![
			"image/png",
			"image/jpeg",
			"image/jpg",
			"image/webp"
		].includes(file.type)) {
			setBranchError("Escolha uma imagem no formato PNG, JPG ou WEBP.");
			return;
		}
		setBranchLogoBusy(true);
		setBranchError(null);
		try {
			const dataUrl = await compressImageFileToDataUrl(file);
			setLogoCropModal({
				src: dataUrl,
				target: "branch"
			});
		} catch (err) {
			setBranchError(err instanceof Error ? err.message : "Não foi possível processar a imagem da loja.");
		} finally {
			setBranchLogoBusy(false);
		}
	};
	const handleLocateBranchOnMap = async () => {
		const cidade = branchForm.cidade.trim();
		const estado = branchForm.estado.trim().toUpperCase() || "ES";
		const endereco = branchForm.endereco.trim();
		if (!cidade && !endereco) {
			setBranchError("Informe o endereço ou a cidade antes de localizar no mapa.");
			return;
		}
		setBranchError(null);
		setBranchGeoHint(null);
		setBranchGeoBusy(true);
		try {
			const geo = await geocodeBrazilianAddressClient({
				endereco,
				cidade,
				estado
			});
			if (geo && isValidNonZeroCoords(geo.lat, geo.lng)) {
				setBranchPinCoords({
					lat: geo.lat,
					lng: geo.lng
				});
				setBranchPinConfirmed(true);
				setBranchPinSource("address");
				setBranchGeoHint("Localização encontrada! Arraste o alfinete no mapa se precisar ajustar até a porta exata da loja.");
				return;
			}
			if (cidade) {
				const geoResp = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=5&language=pt&format=json`);
				if (geoResp.ok) {
					const geoJson = await geoResp.json();
					const best = geoJson.results?.find((r) => r.country_code === "BR") ?? geoJson.results?.[0];
					if (best && typeof best.latitude === "number" && typeof best.longitude === "number" && isValidNonZeroCoords(best.latitude, best.longitude)) {
						setBranchPinCoords({
							lat: best.latitude,
							lng: best.longitude
						});
						setBranchPinConfirmed(false);
						setBranchPinSource(null);
						setBranchGeoHint(`Mapa centralizado em ${cidade}. Toque ou arraste o alfinete até o ponto exato da loja para confirmar a localização.`);
						return;
					}
				}
			}
			setBranchError("Não encontramos esse endereço automaticamente. Toque diretamente no mapa ou arraste o alfinete para marcar o ponto exato.");
		} catch {
			setBranchError("Erro ao consultar o mapa. Você pode usar o botão de GPS ou arrastar o alfinete manualmente.");
		} finally {
			setBranchGeoBusy(false);
		}
	};
	const handleCreateNewBranch = async (e) => {
		e.preventDefault();
		if (!onCreateBranchLoja) return;
		setBranchError(null);
		const nome = branchForm.nome.trim();
		const cidade = branchForm.cidade.trim();
		const estado = branchForm.estado.trim().toUpperCase() || "ES";
		const endereco = branchForm.endereco.trim();
		const telefone = branchForm.telefone.trim();
		const categoria = branchForm.categoria.trim() || "Delivery";
		const categoriaOutro = categoria === "Outro" ? branchForm.categoriaOutro.trim() : "";
		if (!nome || !cidade || !endereco || !telefone) {
			setBranchError("Preencha nome da loja, cidade, endereço completo e telefone/WhatsApp.");
			return;
		}
		if (categoria === "Outro" && !categoriaOutro) {
			setBranchError("Informe o ramo da loja quando a categoria for \"Outro\".");
			return;
		}
		setBranchSaving(true);
		try {
			let resolvedLat = branchPinCoords.lat;
			let resolvedLng = branchPinCoords.lng;
			let hasConfirmedCoords = branchPinConfirmed && isValidNonZeroCoords(resolvedLat, resolvedLng);
			if (!hasConfirmedCoords) {
				const directGeo = await geocodeBrazilianAddressClient({
					endereco,
					cidade,
					estado
				});
				if (directGeo && isValidNonZeroCoords(directGeo.lat, directGeo.lng)) {
					resolvedLat = directGeo.lat;
					resolvedLng = directGeo.lng;
					setBranchPinCoords({
						lat: directGeo.lat,
						lng: directGeo.lng
					});
					setBranchPinConfirmed(true);
					hasConfirmedCoords = true;
				}
			}
			if (!hasConfirmedCoords) {
				setBranchError("Marque a localização exata da nova loja no mapa (use o CEP, o botão Localizar no Mapa, o GPS ou arraste o alfinete até o local da loja).");
				setBranchSaving(false);
				return;
			}
			const normNewAddr = endereco.toLowerCase().replace(/\s+/g, " ").trim();
			const duplicatePinStore = (ownerLojas && ownerLojas.length > 0 ? ownerLojas : loja ? [loja] : []).find((other) => {
				if (!isValidNonZeroCoords(other.lat, other.lng)) return false;
				if (!(Math.abs(Number(other.lat) - resolvedLat) < 22e-5 && Math.abs(Number(other.lng) - resolvedLng) < 22e-5)) return false;
				const otherAddr = String(other.endereco || "").toLowerCase().replace(/\s+/g, " ").trim();
				return Boolean(otherAddr && otherAddr !== normNewAddr);
			});
			if (duplicatePinStore) {
				setBranchError(`O alfinete está no mesmo ponto da loja "${duplicatePinStore.nome}". Arraste o alfinete no mapa ou clique em "Localizar no Mapa" para marcar o endereço real desta nova loja.`);
				setBranchSaving(false);
				return;
			}
			const isAguaGasCat = isAguaEGasCategory(categoria);
			await onCreateBranchLoja({
				nome,
				cidade,
				estado,
				endereco,
				telefone,
				categoria,
				categoriaOutro: categoriaOutro || void 0,
				imagemUrl: branchForm.imagemUrl.trim() || void 0,
				chavePix: branchForm.chavePix.trim() || void 0,
				tempoEntrega: branchForm.tempoEntrega.trim() || "30-45 min",
				usaEntregadorProprio: isAguaGasCat ? true : branchForm.usaEntregadorProprio,
				lat: resolvedLat,
				lng: resolvedLng
			});
			setBranchForm({
				nome: "",
				cidade: "",
				estado: "ES",
				endereco: "",
				telefone: "",
				categoria: "Delivery",
				categoriaOutro: "",
				tempoEntrega: "30-45 min",
				chavePix: "",
				imagemUrl: "",
				usaEntregadorProprio: false
			});
			setBranchPinConfirmed(false);
			setBranchPinSource(null);
			setBranchGeoHint(null);
			setAddBranchOpen(false);
			navigateToSection("home");
		} catch (err) {
			setBranchError(err instanceof Error ? err.message : "Não foi possível cadastrar a nova loja.");
		} finally {
			setBranchSaving(false);
		}
	};
	const [realWeather, setRealWeather] = (0, import_react.useState)(null);
	const [realWeatherLoading, setRealWeatherLoading] = (0, import_react.useState)(false);
	const [realWeatherOffline, setRealWeatherOffline] = (0, import_react.useState)(false);
	const [realWeatherError, setRealWeatherError] = (0, import_react.useState)(null);
	const loadRealWeather = (0, import_react.useCallback)(async (notifyUser = false) => {
		if (!loja) return;
		setRealWeatherLoading(true);
		try {
			const fresh = await fetchRealWeatherForLoja({
				lojaId: loja.id,
				lat: loja.lat,
				lng: loja.lng,
				endereco: loja.endereco
			});
			setRealWeather(fresh);
			setRealWeatherOffline(false);
			setRealWeatherError(null);
			if (notifyUser) onNotify?.("ok", `Previsão atualizada para ${fresh.cityLabel}.`);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Não foi possível consultar a previsão do tempo.";
			setRealWeatherOffline(true);
			setRealWeatherError(msg);
			if (notifyUser) onNotify?.("err", "Sem conexão com o serviço de clima no momento.");
		} finally {
			setRealWeatherLoading(false);
		}
	}, [
		loja?.id,
		loja?.lat,
		loja?.lng,
		loja?.endereco,
		onNotify
	]);
	(0, import_react.useEffect)(() => {
		if (!loja) {
			setRealWeather(null);
			return;
		}
		const cached = readCachedRealWeather(loja.id);
		if (cached) setRealWeather(cached);
		loadRealWeather(false);
		const intervalId = window.setInterval(() => {
			loadRealWeather(false);
		}, REAL_WEATHER_REFRESH_MS);
		const handleOnline = () => {
			loadRealWeather(false);
		};
		window.addEventListener("online", handleOnline);
		return () => {
			window.clearInterval(intervalId);
			window.removeEventListener("online", handleOnline);
		};
	}, [loja?.id, loadRealWeather]);
	(0, import_react.useEffect)(() => {
		if (activeSection !== "clima" || !loja) return;
		const fetchedMs = realWeather?.fetchedAtIso ? Date.parse(realWeather.fetchedAtIso) : 0;
		if ((!fetchedMs || Date.now() - fetchedMs > 3e5) && !realWeatherLoading) loadRealWeather(false);
	}, [
		activeSection,
		loja?.id,
		realWeather?.fetchedAtIso,
		loadRealWeather
	]);
	const renderRealWeatherIcon = (kind, className = "w-6 h-6") => {
		switch (kind) {
			case "sun": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className });
			case "partly-cloudy": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudSun, { className });
			case "cloudy": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className });
			case "fog": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudFog, { className });
			case "drizzle": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudDrizzle, { className });
			case "rain": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className });
			case "storm": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudLightning, { className });
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudSun, { className });
		}
	};
	const [configCategoria, setConfigCategoria] = (0, import_react.useState)("Delivery");
	const [configCategoriaOutro, setConfigCategoriaOutro] = (0, import_react.useState)("");
	const [configProprio, setConfigProprio] = (0, import_react.useState)(false);
	const [configLimitePeso, setConfigLimitePeso] = (0, import_react.useState)("");
	const [configValorInicial, setConfigValorInicial] = (0, import_react.useState)("3,00");
	const [configValorPorKm, setConfigValorPorKm] = (0, import_react.useState)("1,50");
	const [cardapioDraft, setCardapioDraft] = (0, import_react.useState)([]);
	const [customMenuCategories, setCustomMenuCategories] = (0, import_react.useState)([]);
	const [newItemForm, setNewItemForm] = (0, import_react.useState)({
		nome: "",
		descricao: "",
		preco: "",
		categoriaCardapio: "",
		pesoKg: "0.5",
		imagemUrl: "",
		modoMontagem: "MONTADO",
		opcoesMontagem: []
	});
	const [newOptDraft, setNewOptDraft] = (0, import_react.useState)({
		nome: "",
		precoAdicional: "0",
		pesoKg: "0.1"
	});
	const [editingItemId, setEditingItemId] = (0, import_react.useState)(null);
	const [editItemForm, setEditItemForm] = (0, import_react.useState)(null);
	const [editOptDraft, setEditOptDraft] = (0, import_react.useState)({
		nome: "",
		precoAdicional: "0",
		pesoKg: "0.1"
	});
	const [cardapioFeedback, setCardapioFeedback] = (0, import_react.useState)(null);
	const [cardapioSaving, setCardapioSaving] = (0, import_react.useState)(false);
	const [showAppFeesDetails, setShowAppFeesDetails] = (0, import_react.useState)(false);
	const [configFeedback, setConfigFeedback] = (0, import_react.useState)(null);
	const [deliverySwitchNotice, setDeliverySwitchNotice] = (0, import_react.useState)(null);
	const [logoDraft, setLogoDraft] = (0, import_react.useState)("");
	const [logoSaving, setLogoSaving] = (0, import_react.useState)(false);
	const [logoValidating, setLogoValidating] = (0, import_react.useState)(false);
	const [logoFeedback, setLogoFeedback] = (0, import_react.useState)(null);
	const [pwdCurrent, setPwdCurrent] = (0, import_react.useState)("");
	const [pwdNew, setPwdNew] = (0, import_react.useState)("");
	const [pwdConfirm, setPwdConfirm] = (0, import_react.useState)("");
	const [pwdSaving, setPwdSaving] = (0, import_react.useState)(false);
	const [pwdFeedback, setPwdFeedback] = (0, import_react.useState)(null);
	const [storeAddressDraft, setStoreAddressDraft] = (0, import_react.useState)("");
	const [storePinCoords, setStorePinCoords] = (0, import_react.useState)(ALEGRE_ES_CENTER);
	const [storePinConfirmed, setStorePinConfirmed] = (0, import_react.useState)(false);
	const [storePinSource, setStorePinSource] = (0, import_react.useState)(null);
	const [storePinTouchedAfterEdit, setStorePinTouchedAfterEdit] = (0, import_react.useState)(false);
	const [storeGeoBusy, setStoreGeoBusy] = (0, import_react.useState)(false);
	const [storeAddressSaving, setStoreAddressSaving] = (0, import_react.useState)(false);
	const [storeAddressFeedback, setStoreAddressFeedback] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!loja) return;
		setLogoDraft(loja.imagemUrl || "");
		setLogoFeedback(null);
		setStoreAddressDraft(loja.endereco || "");
		const hasCoords = isValidNonZeroCoords(loja.lat, loja.lng);
		setStorePinCoords(hasCoords ? {
			lat: Number(loja.lat),
			lng: Number(loja.lng)
		} : ALEGRE_ES_CENTER);
		setStorePinConfirmed(hasCoords);
		setStorePinSource(hasCoords ? "address" : null);
		setStorePinTouchedAfterEdit(false);
		setStoreAddressFeedback(null);
	}, [
		loja?.id,
		loja?.imagemUrl,
		loja?.endereco,
		loja?.lat,
		loja?.lng
	]);
	const handleLocateStoreProfileOnMap = async () => {
		if (!loja) return;
		const cleaned = storeAddressDraft.trim();
		if (!cleaned) {
			setStoreAddressFeedback({
				type: "err",
				text: "Informe o endereço completo da loja antes de localizar no mapa."
			});
			return;
		}
		setStoreGeoBusy(true);
		setStoreAddressFeedback(null);
		try {
			const geo = await geocodeBrazilianAddressClient({
				endereco: cleaned,
				cidade: loja.cidade || void 0,
				estado: loja.estado || void 0
			});
			if (geo && isValidNonZeroCoords(geo.lat, geo.lng)) {
				setStorePinCoords({
					lat: geo.lat,
					lng: geo.lng
				});
				setStorePinConfirmed(true);
				setStorePinSource("address");
				setStorePinTouchedAfterEdit(true);
				setStoreAddressFeedback({
					type: "ok",
					text: "Endereço localizado no mapa! Se precisar, ajuste o alfinete e clique em Salvar."
				});
			} else setStoreAddressFeedback({
				type: "err",
				text: "Não foi possível localizar esse endereço automaticamente. Toque no mapa ou arraste o alfinete até o local exato."
			});
		} catch {
			setStoreAddressFeedback({
				type: "err",
				text: "Erro ao localizar no mapa. Arraste o alfinete manualmente ou use o GPS."
			});
		} finally {
			setStoreGeoBusy(false);
		}
	};
	const handleSaveStoreAddress = async () => {
		if (!loja || !onUpdateLojaConfig) return;
		const cleaned = storeAddressDraft.trim();
		if (!cleaned) {
			setStoreAddressFeedback({
				type: "err",
				text: "Informe o endereço completo da loja antes de salvar."
			});
			return;
		}
		setStoreAddressSaving(true);
		setStoreAddressFeedback(null);
		try {
			let finalLat = storePinCoords.lat;
			let finalLng = storePinCoords.lng;
			if (cleaned.toLowerCase() !== String(loja.endereco || "").trim().toLowerCase() && !storePinTouchedAfterEdit) {
				const geo = await geocodeBrazilianAddressClient({
					endereco: cleaned,
					cidade: loja.cidade || void 0,
					estado: loja.estado || void 0
				});
				if (geo && isValidNonZeroCoords(geo.lat, geo.lng)) {
					finalLat = geo.lat;
					finalLng = geo.lng;
					setStorePinCoords({
						lat: geo.lat,
						lng: geo.lng
					});
					setStorePinSource("address");
				}
			}
			if (!isValidNonZeroCoords(finalLat, finalLng)) {
				setStoreAddressFeedback({
					type: "err",
					text: "Posição no mapa inválida. Clique em \"Localizar no Mapa\", use o GPS ou arraste o alfinete."
				});
				setStoreAddressSaving(false);
				return;
			}
			await onUpdateLojaConfig(loja.id, {
				endereco: cleaned,
				lat: finalLat,
				lng: finalLng
			});
			setStorePinConfirmed(true);
			setStorePinTouchedAfterEdit(false);
			setStoreAddressFeedback({
				type: "ok",
				text: `Endereço e coordenadas exatas (${finalLat.toFixed(5)}, ${finalLng.toFixed(5)}) salvos com sucesso!`
			});
		} catch (err) {
			setStoreAddressFeedback({
				type: "err",
				text: err instanceof Error ? err.message : "Erro ao salvar endereço e localização da loja."
			});
		} finally {
			setStoreAddressSaving(false);
		}
	};
	const validateAndStageStoreLogo = async (dataUrl) => {
		setLogoFeedback(null);
		setLogoCropModal({
			src: dataUrl,
			target: "main"
		});
	};
	const handleConfirmLogoCrop = (croppedDataUrl) => {
		if (!logoCropModal) return;
		if (logoCropModal.target === "branch") {
			setBranchForm((f) => ({
				...f,
				imagemUrl: croppedDataUrl
			}));
			setBranchError(null);
		} else {
			setLogoDraft(croppedDataUrl);
			setLogoFeedback({
				type: "ok",
				text: "Corte confirmado! Clique em \"Salvar Nova Logo\" para atualizar a imagem da loja."
			});
		}
		setLogoCropModal(null);
	};
	const handleSelectStoreLogoFile = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		if (![
			"image/png",
			"image/jpeg",
			"image/jpg",
			"image/webp"
		].includes(file.type)) {
			setLogoFeedback({
				type: "err",
				text: "Escolha uma imagem no formato PNG, JPG ou WEBP."
			});
			return;
		}
		setLogoFeedback(null);
		try {
			const dataUrl = await compressImageFileToDataUrl(file);
			setLogoCropModal({
				src: dataUrl,
				target: "main"
			});
		} catch (err) {
			setLogoFeedback({
				type: "err",
				text: err instanceof Error ? err.message : "Não foi possível preparar a imagem da logo."
			});
		}
	};
	const handleSaveStoreLogo = async () => {
		if (!loja || !onUpdateLojaConfig) return;
		if (!logoDraft.trim()) {
			setLogoFeedback({
				type: "err",
				text: "Selecione e corte uma nova imagem para a logo antes de salvar."
			});
			return;
		}
		setLogoSaving(true);
		setLogoFeedback(null);
		try {
			await onUpdateLojaConfig(loja.id, { imagemUrl: logoDraft.trim() });
			setLogoFeedback({
				type: "ok",
				text: "Logo da loja atualizada com sucesso!"
			});
		} catch (err) {
			setLogoFeedback({
				type: "err",
				text: err instanceof Error ? err.message : "Erro ao salvar a nova logo da loja."
			});
		} finally {
			setLogoSaving(false);
		}
	};
	const handleChangeStorePassword = async (e) => {
		e.preventDefault();
		setPwdFeedback(null);
		if (!pwdCurrent.trim()) {
			setPwdFeedback({
				type: "err",
				text: "Informe sua senha atual."
			});
			return;
		}
		if (pwdNew.length < 8 || !/[A-Za-zÀ-ÿ]/.test(pwdNew) || !/\d/.test(pwdNew)) {
			setPwdFeedback({
				type: "err",
				text: "A nova senha deve ter no mínimo 8 caracteres com letras e números."
			});
			return;
		}
		if (pwdNew !== pwdConfirm) {
			setPwdFeedback({
				type: "err",
				text: "A confirmação da nova senha não confere."
			});
			return;
		}
		setPwdSaving(true);
		try {
			await apiFetch("/api/auth/change-password", {
				method: "POST",
				body: JSON.stringify({
					currentPassword: pwdCurrent,
					newPassword: pwdNew
				})
			});
			setPwdCurrent("");
			setPwdNew("");
			setPwdConfirm("");
			setPwdFeedback({
				type: "ok",
				text: "Senha de acesso da loja alterada com sucesso!"
			});
			onNotify?.("ok", "Senha de acesso da loja alterada com sucesso!");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Erro ao alterar a senha da loja.";
			setPwdFeedback({
				type: "err",
				text: msg
			});
			onNotify?.("err", msg);
		} finally {
			setPwdSaving(false);
		}
	};
	const handleRequestSwitchLoja = (target) => {
		onSelectLoja?.(target.id);
		onNotify?.("ok", `Você trocou para ${target.nome}${target.cidade ? ` (${target.cidade})` : ""}!`);
		navigateToSection("home");
	};
	(0, import_react.useEffect)(() => {
		if (!loja) return;
		const normalizedCat = normalizeStoreSignupCategory(loja.categoria);
		const lojaAguaGas = isAguaEGasCategory(loja.categoria);
		setConfigCategoria(normalizedCat);
		setConfigCategoriaOutro(loja.categoriaOutro || "");
		setConfigProprio(lojaAguaGas ? true : Boolean(loja.usaEntregadorProprio));
		setConfigLimitePeso(loja.limitePesoKg !== null && loja.limitePesoKg !== void 0 ? String(loja.limitePesoKg) : "");
		const freteCfg = getLojaFreteProprio(loja);
		setConfigValorInicial(freteCfg.valor_inicial.toFixed(2).replace(".", ","));
		setConfigValorPorKm(freteCfg.valor_por_km.toFixed(2).replace(".", ","));
		setCardapioDraft(Array.isArray(loja.cardapio) ? loja.cardapio.map((item) => ({
			...item,
			modoMontagem: item.modoMontagem ?? "MONTADO",
			opcoesMontagem: Array.isArray(item.opcoesMontagem) ? item.opcoesMontagem.map((op) => ({ ...op })) : []
		})) : []);
		setConfigFeedback(null);
	}, [
		loja?.id,
		loja?.categoria,
		loja?.categoriaOutro,
		loja?.usaEntregadorProprio,
		loja?.limitePesoKg,
		loja?.taxaEntrega,
		loja?.taxaEntregaModo,
		loja?.taxaEntregaValor,
		loja?.valor_inicial,
		loja?.valor_por_km,
		loja?.cardapio
	]);
	(0, import_react.useEffect)(() => {
		setCustomMenuCategories([]);
		setNewItemForm((prev) => ({
			...prev,
			categoriaCardapio: ""
		}));
	}, [loja?.id]);
	const storeMenuCategories = (0, import_react.useMemo)(() => collectStoreMenuCategories(cardapioDraft, customMenuCategories), [cardapioDraft, customMenuCategories]);
	const groupedCardapio = (0, import_react.useMemo)(() => groupMenuItemsByCategory(cardapioDraft), [cardapioDraft]);
	const registerMenuCategory = (0, import_react.useCallback)((raw) => {
		const resolved = resolveCategoryChoice(raw, storeMenuCategories);
		if (!resolved) return "";
		const key = normalizeMenuCategoryKey(resolved);
		setCustomMenuCategories((prev) => {
			if (prev.some((cat) => normalizeMenuCategoryKey(cat) === key)) return prev;
			return [...prev, resolved];
		});
		return resolved;
	}, [storeMenuCategories]);
	const lojaPedidos = (0, import_react.useMemo)(() => {
		if (!loja) return [];
		const targetLojaId = Number(loja.id);
		return data.pedidos.filter((p) => Number(p.lojaId) === targetLojaId && p.status !== "AGUARDANDO_CONFIRMACAO" && (p.status === "CANCELADO" || p.status === "DEVOLVIDO" || p.status === "NAO_DEVOLVIDO" || isPedidoConfirmedPaid(p)));
	}, [data.pedidos, loja]);
	const entregadorById = (0, import_react.useMemo)(() => {
		const map = {};
		for (const e of data.entregadores) map[e.id] = e;
		return map;
	}, [data.entregadores]);
	const clienteById = (0, import_react.useMemo)(() => {
		const map = {};
		for (const c of data.clientes) map[c.id] = c;
		return map;
	}, [data.clientes]);
	const regionalWeather = (0, import_react.useMemo)(() => {
		if (!loja) return {
			peerMauTempoDrivers: 0,
			peerTempoBomDrivers: 0,
			totalMauTempoDrivers: 0,
			totalTempoBomDrivers: 0,
			totalMauTempoLojas: 0,
			totalTempoBomLojas: 0,
			allOtherDriversMarkedBadWeather: false
		};
		return summarizeRegionalWeather({
			entregadores: data.entregadores,
			lojas: data.lojas,
			region: {
				cidade: loja.endereco,
				lat: loja.lat,
				lng: loja.lng
			}
		});
	}, [
		data.entregadores,
		data.lojas,
		loja
	]);
	const getInactivityMinutesStorageKey = (0, import_react.useCallback)((lojaId) => `btm_loja_inactivity_min_v1_${lojaId}`, []);
	const getInactivityDeadlineStorageKey = (0, import_react.useCallback)((lojaId) => `btm_loja_inactivity_deadline_v1_${lojaId}`, []);
	const readStoredInactivityMinutes = (0, import_react.useCallback)((lojaId, fallbackDb) => {
		if (typeof window !== "undefined") try {
			const raw = window.localStorage.getItem(getInactivityMinutesStorageKey(lojaId));
			if (raw !== null) {
				const parsed = Number(raw);
				if (Number.isFinite(parsed) && parsed > 0) return clampLojaInactivityMinutes(parsed);
			}
		} catch {}
		return clampLojaInactivityMinutes(fallbackDb);
	}, [getInactivityMinutesStorageKey]);
	const writeStoredInactivityMinutes = (0, import_react.useCallback)((lojaId, minutes) => {
		if (typeof window === "undefined") return;
		try {
			window.localStorage.setItem(getInactivityMinutesStorageKey(lojaId), String(clampLojaInactivityMinutes(minutes)));
		} catch {}
	}, [getInactivityMinutesStorageKey]);
	const readStoredInactivityDeadline = (0, import_react.useCallback)((lojaId) => {
		if (typeof window === "undefined") return null;
		try {
			const raw = window.localStorage.getItem(getInactivityDeadlineStorageKey(lojaId));
			if (!raw) return null;
			const parsed = Number(raw);
			return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
		} catch {
			return null;
		}
	}, [getInactivityDeadlineStorageKey]);
	const writeStoredInactivityDeadline = (0, import_react.useCallback)((lojaId, deadlineMs) => {
		if (typeof window === "undefined") return;
		try {
			window.localStorage.setItem(getInactivityDeadlineStorageKey(lojaId), String(Math.round(deadlineMs)));
		} catch {}
	}, [getInactivityDeadlineStorageKey]);
	const clearStoredInactivityDeadline = (0, import_react.useCallback)((lojaId) => {
		if (typeof window === "undefined") return;
		try {
			window.localStorage.removeItem(getInactivityDeadlineStorageKey(lojaId));
		} catch {}
	}, [getInactivityDeadlineStorageKey]);
	const apiFetchRef = (0, import_react.useRef)(apiFetch);
	(0, import_react.useEffect)(() => {
		apiFetchRef.current = apiFetch;
	}, [apiFetch]);
	const lojaDocIdRef = (0, import_react.useRef)(null);
	const lojaIdTokenRef = (0, import_react.useRef)(null);
	const lojaNomeRef = (0, import_react.useRef)("");
	(0, import_react.useEffect)(() => {
		lojaNomeRef.current = loja?.nome || "Sua loja";
	}, [loja?.nome]);
	(0, import_react.useEffect)(() => {
		const lojaId = loja?.id;
		if (!lojaId) {
			lojaDocIdRef.current = null;
			return;
		}
		let cancelled = false;
		resolveLojaDocId(lojaId).then((docId) => {
			if (!cancelled) lojaDocIdRef.current = docId;
		});
		const refreshTok = () => {
			if (!auth.currentUser) return;
			auth.currentUser.getIdToken().then((tok) => {
				if (!cancelled) lojaIdTokenRef.current = tok;
			}).catch(() => {});
		};
		refreshTok();
		const interval = window.setInterval(refreshTok, 21e5);
		return () => {
			cancelled = true;
			window.clearInterval(interval);
		};
	}, [loja?.id]);
	const postLojaInactivityToSw = (0, import_react.useCallback)((lojaId, deadlineMs, minutes) => {
		if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
		const sendMsg = (ctrl) => {
			if (!ctrl) return;
			try {
				if (deadlineMs && Number.isFinite(deadlineMs) && deadlineMs > Date.now()) ctrl.postMessage({
					type: "LOJA_INACTIVITY_SCHEDULE",
					lojaId,
					lojaNome: lojaNomeRef.current || "Sua loja",
					deadlineMs: Math.round(deadlineMs),
					minutes: clampLojaInactivityMinutes(minutes)
				});
				else ctrl.postMessage({
					type: "LOJA_INACTIVITY_CLEAR",
					lojaId
				});
			} catch {}
		};
		if (navigator.serviceWorker.controller) sendMsg(navigator.serviceWorker.controller);
		else navigator.serviceWorker.ready.then((reg) => sendMsg(reg.active)).catch(() => {});
	}, []);
	const syncInactivityToFirestore = (0, import_react.useCallback)((lojaId, minutes, deadlineMs, force = false) => {
		const now = Date.now();
		const prev = lastRemoteInactivitySyncRef.current;
		const elapsedSinceSync = now - prev.syncedAtMs;
		if (!(force || elapsedSinceSync >= 45e3 || elapsedSinceSync >= 15e3 && prev.deadlineMs > 0 && prev.deadlineMs - now <= 15e4)) return;
		lastRemoteInactivitySyncRef.current = {
			syncedAtMs: now,
			deadlineMs: deadlineMs ?? 0
		};
		postLojaInactivityToSw(lojaId, deadlineMs, minutes);
		apiFetchRef.current(`/api/lojas/${lojaId}`, {
			method: "PATCH",
			body: JSON.stringify({
				inatividadeMinutos: clampLojaInactivityMinutes(minutes),
				inatividadeAteMs: deadlineMs === null ? null : Math.round(deadlineMs)
			})
		}).catch(() => {});
	}, [postLojaInactivityToSw]);
	const handlePauseLoja = (0, import_react.useCallback)(async (pausaMotivo) => {
		if (!loja) return;
		stopLojaOrderBellAlert();
		const motivoFinal = pausaMotivo || "Loja pausada manualmente";
		setLocalPauseReason(motivoFinal);
		localOverrideOpenUntilRef.current = 0;
		clearStoredInactivityDeadline(loja.id);
		postLojaInactivityToSw(loja.id, null, inactivityDurationMinRef.current);
		ringWatchStartByOrderRef.current.clear();
		setOrderRingMinRemainingMs(null);
		try {
			await onToggleLoja(loja.id, false, void 0, {
				abertaForaDoHorario: false,
				pausaMotivo: motivoFinal,
				inatividadeAteMs: null
			});
		} catch {
			await closeLojaNowFirestore(loja.id, motivoFinal);
		}
	}, [
		loja,
		onToggleLoja,
		clearStoredInactivityDeadline,
		postLojaInactivityToSw
	]);
	const handlePauseLojaRef = (0, import_react.useRef)(handlePauseLoja);
	(0, import_react.useEffect)(() => {
		handlePauseLojaRef.current = handlePauseLoja;
	}, [handlePauseLoja]);
	const handleAdjustInactivityMinutes = (0, import_react.useCallback)((deltaMin) => {
		if (!loja?.id) return;
		const currentMin = inactivityDurationMinRef.current;
		const nextMin = clampLojaInactivityMinutes(currentMin + deltaMin);
		const nextDurationMs = nextMin * 60 * 1e3;
		const now = Date.now();
		const currentRemaining = inactivityTimerPausedRef.current ? Math.max(0, inactivityPausedRemainingRef.current) : Math.max(0, inactivityDeadlineMsRef.current - now);
		let nextRemaining;
		if (deltaMin < 0) {
			if (nextMin < currentMin) nextRemaining = Math.max(15e3, Math.min(nextDurationMs, currentRemaining - 6e4));
			else nextRemaining = Math.max(15e3, currentRemaining);
		} else if (nextMin > currentMin) nextRemaining = Math.min(nextDurationMs, currentRemaining + 6e4);
		else nextRemaining = Math.min(nextDurationMs, currentRemaining);
		const nextDeadline = now + nextRemaining;
		inactivityDurationMinRef.current = nextMin;
		inactivityDeadlineMsRef.current = nextDeadline;
		if (inactivityTimerPausedRef.current) inactivityPausedRemainingRef.current = nextRemaining;
		setInactivityDurationMin(nextMin);
		setInactivityRemainingMs(nextRemaining);
		writeStoredInactivityMinutes(loja.id, nextMin);
		if (loja.ativa && !inactivityTimerPausedRef.current) writeStoredInactivityDeadline(loja.id, nextDeadline);
		if (inactivityAdjustDebounceRef.current !== null) window.clearTimeout(inactivityAdjustDebounceRef.current);
		const targetLojaId = loja.id;
		const isOpenNow = Boolean(loja.ativa);
		inactivityAdjustDebounceRef.current = window.setTimeout(() => {
			inactivityAdjustDebounceRef.current = null;
			if (isOpenNow) syncInactivityToFirestore(targetLojaId, nextMin, nextDeadline, true);
			else apiFetchRef.current(`/api/lojas/${targetLojaId}`, {
				method: "PATCH",
				body: JSON.stringify({ inatividadeMinutos: nextMin })
			}).catch(() => {});
		}, 600);
	}, [
		loja?.id,
		loja?.ativa,
		writeStoredInactivityMinutes,
		writeStoredInactivityDeadline,
		syncInactivityToFirestore
	]);
	const handleRequestOpenLoja = (0, import_react.useCallback)(() => {
		if (!loja) return;
		unlockLojaBellAudio();
		if (notifPerm === "default") requestLojaNotificationPermission().then((perm) => setNotifPerm(perm));
		if (hasConfiguredLojaSchedule(loja.horariosSemana) && !isWithinLojaSchedule(loja.horariosSemana, /* @__PURE__ */ new Date())) {
			setOutOfHoursConfirmModal(true);
			return;
		}
		setSelectedStoreClima("");
		setOpenStoreWeatherModal(true);
	}, [loja, notifPerm]);
	const handleConfirmOpenOutOfHours = (0, import_react.useCallback)(async () => {
		if (!loja) return;
		setOutOfHoursConfirmModal(false);
		unlockLojaBellAudio();
		const now = Date.now();
		const durationMin = inactivityDurationMinRef.current;
		const durationMs = durationMin * 60 * 1e3;
		const nextDeadline = now + durationMs;
		localOverrideOpenUntilRef.current = now + 1e4;
		storeOpenedLocalMsRef.current = now;
		inactivityDeadlineMsRef.current = nextDeadline;
		writeStoredInactivityDeadline(loja.id, nextDeadline);
		lastRemoteInactivitySyncRef.current = {
			syncedAtMs: now,
			deadlineMs: nextDeadline
		};
		ringWatchStartByOrderRef.current.clear();
		inactivityTimerPausedRef.current = false;
		setInactivityTimerPaused(false);
		setInactivityRemainingMs(durationMs);
		setLocalPauseReason(null);
		await onToggleLoja(loja.id, true, loja.climaDeclarado || "TEMPO_BOM", {
			abertaForaDoHorario: true,
			inatividadeMinutos: durationMin,
			inatividadeAteMs: nextDeadline
		});
	}, [
		loja,
		onToggleLoja,
		writeStoredInactivityDeadline
	]);
	const handleTogglePauseInactivityTimer = (0, import_react.useCallback)(() => {
		if (!loja?.id || !loja.ativa) return;
		const now = Date.now();
		if (!inactivityTimerPausedRef.current) {
			const remaining = Math.max(1e3, inactivityDeadlineMsRef.current - now);
			const safetyDeadline = now + remaining;
			inactivityPausedRemainingRef.current = remaining;
			inactivityDeadlineMsRef.current = safetyDeadline;
			inactivityTimerPausedRef.current = true;
			setInactivityTimerPaused(true);
			setInactivityRemainingMs(remaining);
			writeStoredInactivityDeadline(loja.id, safetyDeadline);
			syncInactivityToFirestore(loja.id, inactivityDurationMinRef.current, safetyDeadline, true);
			onNotify?.("ok", "Contador pausado enquanto o app estiver aberto. Se fechar o app, a contagem continua sozinha.");
		} else {
			const remaining = Math.max(1e3, inactivityPausedRemainingRef.current || inactivityDurationMinRef.current * 60 * 1e3);
			const nextDeadline = now + remaining;
			inactivityTimerPausedRef.current = false;
			inactivityDeadlineMsRef.current = nextDeadline;
			setInactivityTimerPaused(false);
			setInactivityRemainingMs(remaining);
			writeStoredInactivityDeadline(loja.id, nextDeadline);
			syncInactivityToFirestore(loja.id, inactivityDurationMinRef.current, nextDeadline, true);
			onNotify?.("ok", "Contador de inatividade retomado.");
		}
	}, [
		loja?.id,
		loja?.ativa,
		writeStoredInactivityDeadline,
		syncInactivityToFirestore,
		onNotify
	]);
	const handleConfirmOpenStoreWithWeather = async () => {
		if (!loja || !selectedStoreClima) return;
		const chosen = selectedStoreClima;
		setOpenStoreWeatherModal(false);
		setSelectedStoreClima("");
		if (!loja.ativa) {
			const now = Date.now();
			const durationMin = inactivityDurationMinRef.current;
			const durationMs = durationMin * 60 * 1e3;
			const nextDeadline = now + durationMs;
			storeOpenedLocalMsRef.current = now;
			inactivityDeadlineMsRef.current = nextDeadline;
			inactivityTimerPausedRef.current = false;
			setInactivityTimerPaused(false);
			writeStoredInactivityDeadline(loja.id, nextDeadline);
			lastRemoteInactivitySyncRef.current = {
				syncedAtMs: now,
				deadlineMs: nextDeadline
			};
			ringWatchStartByOrderRef.current.clear();
			setInactivityRemainingMs(durationMs);
			setLocalPauseReason(null);
			await onToggleLoja(loja.id, true, chosen, {
				abertaForaDoHorario: false,
				inatividadeMinutos: durationMin,
				inatividadeAteMs: nextDeadline
			});
		} else await onToggleLoja(loja.id, true, chosen, { abertaForaDoHorario: Boolean(loja.abertaForaDoHorario) });
	};
	const handleSaveHorariosSemana = async (e) => {
		e.preventDefault();
		if (!loja || !onUpdateLojaConfig || horariosSaving) return;
		setHorariosSaving(true);
		try {
			await onUpdateLojaConfig(loja.id, { horariosSemana: horariosDraft });
			onNotify?.("ok", "Horário da loja salvo com sucesso!");
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : "Erro ao salvar horário da loja.");
		} finally {
			setHorariosSaving(false);
		}
	};
	const handleUnlockClientEstradaChao = async () => {
		if (!loja || !unlockClientModal || unlockBusy) return;
		const prova = unlockProvaInput.trim();
		if (prova.length < 5) {
			onNotify?.("err", "Informe a prova/justificativa (mínimo 5 caracteres) para corrigir o endereço do cliente.");
			return;
		}
		setUnlockBusy(true);
		try {
			await apiFetch(`/api/clientes/${unlockClientModal.clienteId}/corrigir-estrada-chao`, {
				method: "POST",
				body: JSON.stringify({
					lojaNome: loja.nome,
					prova,
					pedidoId: unlockClientModal.pedidoId
				})
			});
			await onRefresh();
			setUnlockClientModal(null);
			setUnlockProvaInput("");
			onNotify?.("ok", `Endereço de ${unlockClientModal.clienteNome} corrigido para Estrada pavimentada com prova registrada.`);
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : "Erro ao corrigir trava de Estrada de chão.");
		} finally {
			setUnlockBusy(false);
		}
	};
	const renderTipoEnderecoBadge = (p) => {
		if (p.tipoEntrega === "RETIRADA") return null;
		const cli = p.clienteId ? clienteById[p.clienteId] : null;
		const isEstradaChao = Boolean(cli?.estradaDeChao);
		const isTravada = Boolean(cli?.estradaDeChaoTravada);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: `inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${isTravada ? "bg-red-100 text-red-900 border-red-400" : isEstradaChao ? "bg-amber-100 text-amber-900 border-amber-300" : "bg-emerald-50 text-emerald-800 border-emerald-200"}`,
			children: [isTravada ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 shrink-0" }), isTravada ? "Estrada de chão (TRAVADO)" : isEstradaChao ? "Estrada de chão" : "Estrada pavimentada"]
		});
	};
	const renderClimaProofAndUnlock = (p) => {
		if (p.tipoEntrega === "RETIRADA") return null;
		const cli = p.clienteId ? clienteById[p.clienteId] : null;
		const hasProof = Boolean(p.climaRegistro);
		const isTravada = Boolean(cli?.estradaDeChaoTravada);
		if (!hasProof && !isTravada) return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2",
			children: [hasProof && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderClimaProofCard, {
				registro: p.climaRegistro,
				pedidoId: p.id
			}), isTravada && cli && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl bg-red-50 border border-red-300 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-red-900 font-bold",
					children: "Cliente travado em Estrada de chão por ocorrência de barro. Só a loja pode corrigir com prova."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setUnlockProvaInput("");
						setUnlockClientModal({
							clienteId: cli.id,
							clienteNome: cli.nome,
							pedidoId: p.id
						});
					},
					className: "h-8 px-3 rounded-lg bg-red-700 hover:bg-red-800 text-white text-[11px] font-extrabold whitespace-nowrap",
					children: "Corrigir Estrada de chão (com prova)"
				})]
			})]
		});
	};
	const [driverPresenceTick, setDriverPresenceTick] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => {
			if (document.visibilityState === "visible") setDriverPresenceTick(Date.now());
		}, 15e3);
		return () => window.clearInterval(id);
	}, []);
	const availableDrivers = (0, import_react.useMemo)(() => {
		return loja ? getAvailableDriversForStore(loja, data.entregadores, [], platformRules) : [];
	}, [
		loja,
		data.entregadores,
		platformRules,
		driverPresenceTick
	]);
	const pedidosNovos = lojaPedidos.filter((p) => p.status === "NOVO" && isPedidoConfirmedPaid(p));
	const pedidosAceitos = lojaPedidos.filter((p) => p.status === "ACEITO");
	const pedidosProntosOuHistorico = lojaPedidos.filter((p) => p.status !== "AGUARDANDO_CONFIRMACAO" && p.status !== "NOVO" && p.status !== "ACEITO");
	const [callingDriverMap, setCallingDriverMap] = (0, import_react.useState)({});
	const [driverCallNoticeByPedido, setDriverCallNoticeByPedido] = (0, import_react.useState)({});
	const [orderBusyById, setOrderBusyById] = (0, import_react.useState)({});
	const [orderErrorById, setOrderErrorById] = (0, import_react.useState)({});
	const [manualRefreshingPedidos, setManualRefreshingPedidos] = (0, import_react.useState)(false);
	const [driverAcceptedBanner, setDriverAcceptedBanner] = (0, import_react.useState)(null);
	const [deleteConfirmPedido, setDeleteConfirmPedido] = (0, import_react.useState)(null);
	const [deletingPedidoId, setDeletingPedidoId] = (0, import_react.useState)(null);
	const [dispatchNowMs, setDispatchNowMs] = (0, import_react.useState)(() => Date.now());
	const expiredCallCooldownRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const lastStaleSyncRef = (0, import_react.useRef)(0);
	const prevLojaOrdersRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const initializedOrdersWatchRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (!loja) return;
		const saved = sanitizeLojaHorariosSemana(loja.horariosSemana);
		setHorariosDraft(saved ? {
			"0": { ...saved["0"] },
			"1": { ...saved["1"] },
			"2": { ...saved["2"] },
			"3": { ...saved["3"] },
			"4": { ...saved["4"] },
			"5": { ...saved["5"] },
			"6": { ...saved["6"] }
		} : {
			"0": { ...DEFAULT_LOJA_HORARIOS_SEMANA["0"] },
			"1": { ...DEFAULT_LOJA_HORARIOS_SEMANA["1"] },
			"2": { ...DEFAULT_LOJA_HORARIOS_SEMANA["2"] },
			"3": { ...DEFAULT_LOJA_HORARIOS_SEMANA["3"] },
			"4": { ...DEFAULT_LOJA_HORARIOS_SEMANA["4"] },
			"5": { ...DEFAULT_LOJA_HORARIOS_SEMANA["5"] },
			"6": { ...DEFAULT_LOJA_HORARIOS_SEMANA["6"] }
		});
	}, [loja?.id, loja?.horariosSemana]);
	(0, import_react.useEffect)(() => {
		if (!loja?.id) return;
		const resolvedMin = readStoredInactivityMinutes(loja.id, loja.inatividadeMinutos);
		inactivityDurationMinRef.current = resolvedMin;
		setInactivityDurationMin(resolvedMin);
		if (!loja.ativa) setInactivityRemainingMs(resolvedMin * 60 * 1e3);
	}, [
		loja?.id,
		loja?.inatividadeMinutos,
		loja?.ativa,
		readStoredInactivityMinutes
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (inactivityAdjustDebounceRef.current !== null) window.clearTimeout(inactivityAdjustDebounceRef.current);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const isOpen = Boolean(loja?.ativa);
		if (isOpen && !prevAtivaRef.current && loja?.id) {
			const now = Date.now();
			const durationMs = inactivityDurationMinRef.current * 60 * 1e3;
			const existingStored = readStoredInactivityDeadline(loja.id);
			const existingDb = typeof loja.inatividadeAteMs === "number" && Number.isFinite(loja.inatividadeAteMs) && loja.inatividadeAteMs > 0 ? loja.inatividadeAteMs : null;
			const candidateDeadline = storeOpenedLocalMsRef.current > 0 && now - storeOpenedLocalMsRef.current < 15e3 ? inactivityDeadlineMsRef.current : existingStored ?? existingDb ?? now + durationMs;
			inactivityDeadlineMsRef.current = candidateDeadline;
			writeStoredInactivityDeadline(loja.id, candidateDeadline);
			ringWatchStartByOrderRef.current.clear();
			setInactivityRemainingMs(Math.max(0, candidateDeadline - now));
			setLocalPauseReason(null);
			autoPauseInFlightRef.current = false;
		} else if (!isOpen && prevAtivaRef.current) {
			if (loja?.id) clearStoredInactivityDeadline(loja.id);
			ringWatchStartByOrderRef.current.clear();
			setOrderRingMinRemainingMs(null);
			autoPauseInFlightRef.current = false;
		}
		prevAtivaRef.current = isOpen;
	}, [
		loja?.id,
		loja?.ativa,
		loja?.inatividadeAteMs,
		readStoredInactivityDeadline,
		writeStoredInactivityDeadline,
		clearStoredInactivityDeadline
	]);
	(0, import_react.useEffect)(() => {
		const lojaId = loja?.id;
		const isOpen = Boolean(loja?.ativa);
		if (!lojaId || !isOpen) {
			setInactivityRemainingMs(inactivityDurationMinRef.current * 60 * 1e3);
			if (lojaId) {
				clearStoredInactivityDeadline(lojaId);
				postLojaInactivityToSw(lojaId, null, inactivityDurationMinRef.current);
			}
			if (lojaId && !isOpen && typeof loja?.inatividadeAteMs === "number" && Number.isFinite(loja.inatividadeAteMs) && loja.inatividadeAteMs > 0 && Date.now() >= loja.inatividadeAteMs) {
				const bgReason = buildLojaInactivityPauseReason(loja.inatividadeMinutos ?? inactivityDurationMinRef.current);
				setLocalPauseReason(bgReason);
				closeLojaNowFirestore(lojaId, bgReason);
			}
			return;
		}
		const nowInit = Date.now();
		const durationMsInit = inactivityDurationMinRef.current * 60 * 1e3;
		const openedFromDbMs = Date.parse(loja?.abertaEm || "") || 0;
		const rawStoredDeadline = readStoredInactivityDeadline(lojaId);
		const validStoredDeadline = rawStoredDeadline && (!openedFromDbMs || rawStoredDeadline > openedFromDbMs) ? rawStoredDeadline : null;
		const dbDeadline = typeof loja?.inatividadeAteMs === "number" && Number.isFinite(loja.inatividadeAteMs) && loja.inatividadeAteMs > 0 ? loja.inatividadeAteMs : null;
		let initialDeadline;
		if (storeOpenedLocalMsRef.current > 0 && nowInit - storeOpenedLocalMsRef.current < 15e3 && inactivityDeadlineMsRef.current > nowInit) initialDeadline = inactivityDeadlineMsRef.current;
		else if (dbDeadline) {
			if (dbDeadline <= nowInit) initialDeadline = dbDeadline;
			else if (validStoredDeadline && validStoredDeadline <= nowInit) initialDeadline = validStoredDeadline;
			else if (validStoredDeadline) initialDeadline = Math.min(validStoredDeadline, dbDeadline);
			else initialDeadline = dbDeadline;
		} else initialDeadline = validStoredDeadline ?? nowInit + durationMsInit;
		inactivityDeadlineMsRef.current = initialDeadline;
		writeStoredInactivityDeadline(lojaId, initialDeadline);
		setInactivityRemainingMs(Math.max(0, initialDeadline - nowInit));
		if (!dbDeadline && initialDeadline > nowInit) syncInactivityToFirestore(lojaId, inactivityDurationMinRef.current, initialDeadline, true);
		else if (initialDeadline > nowInit) postLojaInactivityToSw(lojaId, initialDeadline, inactivityDurationMinRef.current);
		const flushDeadlineBeforeBackgroundOrClose = () => {
			const now = Date.now();
			const durationMin = inactivityDurationMinRef.current;
			let deadlineToPersist = inactivityDeadlineMsRef.current;
			if (inactivityTimerPausedRef.current) {
				const remaining = Math.max(1e3, inactivityPausedRemainingRef.current || durationMin * 60 * 1e3);
				deadlineToPersist = now + remaining;
				inactivityTimerPausedRef.current = false;
				inactivityDeadlineMsRef.current = deadlineToPersist;
				setInactivityTimerPaused(false);
				setInactivityRemainingMs(remaining);
			}
			if (!Number.isFinite(deadlineToPersist) || deadlineToPersist <= 0) {
				deadlineToPersist = now + durationMin * 60 * 1e3;
				inactivityDeadlineMsRef.current = deadlineToPersist;
			}
			writeStoredInactivityDeadline(lojaId, deadlineToPersist);
			postLojaInactivityToSw(lojaId, deadlineToPersist, durationMin);
			if (deadlineToPersist > now) {
				lastRemoteInactivitySyncRef.current = {
					syncedAtMs: now,
					deadlineMs: deadlineToPersist
				};
				syncLojaInactivityDeadlineKeepalive({
					lojaId,
					docId: lojaDocIdRef.current,
					idToken: lojaIdTokenRef.current,
					inatividadeMinutos: durationMin,
					inatividadeAteMs: deadlineToPersist
				});
			}
		};
		let lastPausedKeepaliveAt = 0;
		const triggerAutoCloseIfExpired = () => {
			const now = Date.now();
			if (inactivityTimerPausedRef.current) {
				const pausedRemaining = Math.max(1e3, inactivityPausedRemainingRef.current);
				setInactivityRemainingMs(pausedRemaining);
				if (document.visibilityState === "visible" && now - lastPausedKeepaliveAt >= 55e3) {
					lastPausedKeepaliveAt = now;
					const safetyDeadline = now + pausedRemaining;
					inactivityDeadlineMsRef.current = safetyDeadline;
					writeStoredInactivityDeadline(lojaId, safetyDeadline);
					syncInactivityToFirestore(lojaId, inactivityDurationMinRef.current, safetyDeadline, true);
				}
				return false;
			}
			const remaining = Math.max(0, inactivityDeadlineMsRef.current - now);
			setInactivityRemainingMs(remaining);
			if (remaining <= 0) {
				if (!autoPauseInFlightRef.current) {
					autoPauseInFlightRef.current = true;
					clearStoredInactivityDeadline(lojaId);
					postLojaInactivityToSw(lojaId, null, inactivityDurationMinRef.current);
					const reason = buildLojaInactivityPauseReason(inactivityDurationMinRef.current);
					onNotify?.("err", reason);
					handlePauseLojaRef.current(reason).finally(() => {
						window.setTimeout(() => {
							autoPauseInFlightRef.current = false;
						}, 2500);
					});
				}
				return true;
			}
			return false;
		};
		if (triggerAutoCloseIfExpired()) return;
		const isInsideInactivityControl = (ev) => {
			const target = ev.target;
			if (target instanceof Element) return Boolean(target.closest("[data-inactivity-control=\"true\"]"));
			return false;
		};
		let lastResetThrottleAt = 0;
		const resetActivityOnUserAction = (ev) => {
			if (isInsideInactivityControl(ev) || inactivityTimerPausedRef.current) return;
			if (triggerAutoCloseIfExpired()) return;
			const now = Date.now();
			if (ev.type === "wheel" && now - lastResetThrottleAt < 600) return;
			lastResetThrottleAt = now;
			const durationMin = inactivityDurationMinRef.current;
			const nextDeadline = now + durationMin * 60 * 1e3;
			inactivityDeadlineMsRef.current = nextDeadline;
			writeStoredInactivityDeadline(lojaId, nextDeadline);
			setInactivityRemainingMs(durationMin * 60 * 1e3);
			syncInactivityToFirestore(lojaId, durationMin, nextDeadline, false);
		};
		const handleVisibilityChange = () => {
			if (document.visibilityState === "hidden") flushDeadlineBeforeBackgroundOrClose();
			else if (document.visibilityState === "visible") triggerAutoCloseIfExpired();
		};
		const handleWindowFocus = () => {
			triggerAutoCloseIfExpired();
		};
		const handlePageHideOrUnload = () => {
			flushDeadlineBeforeBackgroundOrClose();
		};
		const activityEvents = [
			"pointerdown",
			"touchstart",
			"keydown",
			"input",
			"wheel"
		];
		activityEvents.forEach((ev) => window.addEventListener(ev, resetActivityOnUserAction, { passive: true }));
		document.addEventListener("visibilitychange", handleVisibilityChange);
		window.addEventListener("focus", handleWindowFocus);
		window.addEventListener("pagehide", handlePageHideOrUnload);
		window.addEventListener("beforeunload", handlePageHideOrUnload);
		const timer = window.setInterval(() => {
			triggerAutoCloseIfExpired();
		}, 250);
		return () => {
			window.clearInterval(timer);
			activityEvents.forEach((ev) => window.removeEventListener(ev, resetActivityOnUserAction));
			document.removeEventListener("visibilitychange", handleVisibilityChange);
			window.removeEventListener("focus", handleWindowFocus);
			window.removeEventListener("pagehide", handlePageHideOrUnload);
			window.removeEventListener("beforeunload", handlePageHideOrUnload);
		};
	}, [
		loja?.id,
		loja?.ativa,
		readStoredInactivityDeadline,
		writeStoredInactivityDeadline,
		clearStoredInactivityDeadline,
		syncInactivityToFirestore,
		postLojaInactivityToSw
	]);
	(0, import_react.useEffect)(() => {
		if (!loja?.id) return;
		const checkSchedule = () => {
			const now = /* @__PURE__ */ new Date();
			setScheduleClockNowMs(now.getTime());
			if (!loja.ativa || !hasConfiguredLojaSchedule(loja.horariosSemana)) return;
			if (!isWithinLojaSchedule(loja.horariosSemana, now)) {
				if (!loja.abertaForaDoHorario && Date.now() > localOverrideOpenUntilRef.current && !autoPauseInFlightRef.current) {
					autoPauseInFlightRef.current = true;
					handlePauseLoja(LOJA_PAUSA_MOTIVO_FORA_HORARIO).finally(() => {
						window.setTimeout(() => {
							autoPauseInFlightRef.current = false;
						}, 2e3);
					});
				}
			} else if (loja.abertaForaDoHorario && Date.now() > localOverrideOpenUntilRef.current) apiFetch(`/api/lojas/${loja.id}`, {
				method: "PATCH",
				body: JSON.stringify({ abertaForaDoHorario: false })
			}).catch(() => {});
		};
		checkSchedule();
		const interval = window.setInterval(checkSchedule, 5e3);
		return () => window.clearInterval(interval);
	}, [
		loja?.id,
		loja?.ativa,
		loja?.abertaForaDoHorario,
		loja?.horariosSemana,
		apiFetch,
		handlePauseLoja
	]);
	(0, import_react.useEffect)(() => {
		if (!loja?.id || !loja.ativa || pedidosNovos.length === 0) {
			ringWatchStartByOrderRef.current.clear();
			setOrderRingMinRemainingMs(null);
			return;
		}
		const activeIds = new Set(pedidosNovos.map((p) => p.id));
		for (const existingId of Array.from(ringWatchStartByOrderRef.current.keys())) if (!activeIds.has(existingId)) ringWatchStartByOrderRef.current.delete(existingId);
		const openedFromDbMs = Date.parse(loja.abertaEm || "") || 0;
		const effectiveOpenedMs = Math.max(openedFromDbMs, storeOpenedLocalMsRef.current);
		const evaluateUnansweredOrders = () => {
			const now = Date.now();
			let minRemaining = LOJA_ORDER_RING_TIMEOUT_MS;
			for (const p of pedidosNovos) {
				let startMs = ringWatchStartByOrderRef.current.get(p.id);
				if (startMs === void 0) {
					const createdMs = Date.parse(p.createdAt || "") || now;
					startMs = Math.max(createdMs, effectiveOpenedMs || now);
					ringWatchStartByOrderRef.current.set(p.id, startMs);
				}
				const rem = Math.max(0, LOJA_ORDER_RING_TIMEOUT_MS - (now - startMs));
				if (rem < minRemaining) minRemaining = rem;
			}
			setOrderRingMinRemainingMs(minRemaining);
			if (minRemaining <= 0 && !autoPauseInFlightRef.current) {
				autoPauseInFlightRef.current = true;
				onNotify?.("err", LOJA_PAUSA_MOTIVO_NAO_ATENDEU);
				handlePauseLoja(LOJA_PAUSA_MOTIVO_NAO_ATENDEU).finally(() => {
					window.setTimeout(() => {
						autoPauseInFlightRef.current = false;
					}, 2e3);
				});
			}
		};
		evaluateUnansweredOrders();
		const timer = window.setInterval(evaluateUnansweredOrders, 1e3);
		return () => window.clearInterval(timer);
	}, [
		loja?.id,
		loja?.ativa,
		loja?.abertaEm,
		pedidosNovos,
		handlePauseLoja,
		onNotify
	]);
	const runOrderAction = async (pedidoId, retryLabel, fn) => {
		if (orderBusyById[pedidoId]) return;
		setOrderBusyById((prev) => ({
			...prev,
			[pedidoId]: true
		}));
		setOrderErrorById((prev) => {
			if (!prev[pedidoId]) return prev;
			const next = { ...prev };
			delete next[pedidoId];
			return next;
		});
		try {
			await fn();
		} catch (err) {
			const realMessage = err instanceof Error && err.message.trim() ? err.message.trim() : "Não foi possível atualizar o pedido. Tente novamente.";
			setOrderErrorById((prev) => ({
				...prev,
				[pedidoId]: {
					message: realMessage,
					retryLabel,
					retry: () => runOrderAction(pedidoId, retryLabel, fn)
				}
			}));
		} finally {
			setOrderBusyById((prev) => {
				const next = { ...prev };
				delete next[pedidoId];
				return next;
			});
		}
	};
	const renderOrderActionError = (pedidoId) => {
		const errInfo = orderErrorById[pedidoId];
		if (!errInfo) return null;
		const isBusy = Boolean(orderBusyById[pedidoId]);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-red-50 border border-red-300 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-red-900",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-extrabold text-red-800",
					children: ["Erro ao processar pedido #", pedidoId]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 text-red-700 break-words",
					children: errInfo.message
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 shrink-0",
				children: [errInfo.retry && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: isBusy,
					onClick: () => void errInfo.retry?.(),
					className: "h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isBusy ? "animate-spin" : ""}` }), errInfo.retryLabel || "Tentar novamente"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setOrderErrorById((prev) => {
						const next = { ...prev };
						delete next[pedidoId];
						return next;
					}),
					"aria-label": "Fechar erro",
					className: "w-8 h-8 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 inline-flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
				})]
			})]
		});
	};
	const hasAwaitingDriverOrders = (0, import_react.useMemo)(() => lojaPedidos.some((p) => p.status === "AGUARDANDO_ENTREGADOR" || Boolean(callingDriverMap[p.id])), [lojaPedidos, callingDriverMap]);
	const hasDriverWaitingAtStoreOrders = (0, import_react.useMemo)(() => lojaPedidos.some((p) => Boolean(p.chegouLojaEm) && !p.coletadoLojaEm && p.status !== "ENTREGUE" && p.status !== "CANCELADO" && p.status !== "DEVOLVIDO" && p.status !== "NAO_DEVOLVIDO"), [lojaPedidos]);
	const hasActiveOrders = (0, import_react.useMemo)(() => lojaPedidos.some((p) => p.status !== "ENTREGUE" && p.status !== "CANCELADO" && p.status !== "DEVOLVIDO" && p.status !== "NAO_DEVOLVIDO"), [lojaPedidos]);
	(0, import_react.useEffect)(() => {
		if (!hasAwaitingDriverOrders && !hasDriverWaitingAtStoreOrders) return;
		setDispatchNowMs(Date.now());
		const id = window.setInterval(() => {
			setDispatchNowMs(Date.now());
		}, 1e3);
		return () => window.clearInterval(id);
	}, [hasAwaitingDriverOrders, hasDriverWaitingAtStoreOrders]);
	(0, import_react.useEffect)(() => {
		if (!deleteConfirmPedido) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape" && deletingPedidoId === null) setDeleteConfirmPedido(null);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [deleteConfirmPedido, deletingPedidoId]);
	(0, import_react.useEffect)(() => {
		setCallingDriverMap((prev) => {
			const keys = Object.keys(prev);
			if (keys.length === 0) return prev;
			let changed = false;
			const next = { ...prev };
			for (const k of keys) {
				const pid = Number(k);
				const found = lojaPedidos.find((p) => Number(p.id) === pid);
				if (!found || found.status === "AGUARDANDO_ENTREGADOR" || found.status === "EM_ENTREGA" || found.status === "ENTREGUE" || found.status === "CANCELADO") {
					delete next[pid];
					changed = true;
				}
			}
			return changed ? next : prev;
		});
		const prevMap = prevLojaOrdersRef.current;
		if (initializedOrdersWatchRef.current) for (const p of lojaPedidos) {
			const prev = prevMap.get(p.id);
			if (prev && prev.status !== "EM_ENTREGA" && p.status === "EM_ENTREGA" && p.entregadorId && p.entregadorOrigem !== "PROPRIO") {
				const acceptedMsg = `${entregadorById[p.entregadorId]?.nome?.trim().split(/\s+/)[0] || "O entregador"} aceitou sua entrega e está a caminho da loja!`;
				setDriverAcceptedBanner({
					pedidoId: p.id,
					message: acceptedMsg
				});
				onNotify?.("ok", acceptedMsg);
				try {
					const AudioCtx = window.AudioContext || window.webkitAudioContext;
					if (AudioCtx) {
						const ctx = new AudioCtx();
						const osc = ctx.createOscillator();
						const gain = ctx.createGain();
						osc.type = "sine";
						osc.frequency.setValueAtTime(784, ctx.currentTime);
						osc.frequency.setValueAtTime(1046.5, ctx.currentTime + .12);
						gain.gain.setValueAtTime(.08, ctx.currentTime);
						gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .35);
						osc.connect(gain);
						gain.connect(ctx.destination);
						osc.start();
						osc.stop(ctx.currentTime + .35);
					}
				} catch {}
			}
		}
		else initializedOrdersWatchRef.current = true;
		const nextMap = /* @__PURE__ */ new Map();
		for (const p of lojaPedidos) nextMap.set(p.id, {
			status: p.status,
			entregadorId: p.entregadorId
		});
		prevLojaOrdersRef.current = nextMap;
	}, [
		lojaPedidos,
		entregadorById,
		onNotify
	]);
	(0, import_react.useEffect)(() => {
		if (!hasAwaitingDriverOrders) return;
		const now = Date.now();
		for (const p of lojaPedidos) {
			if (p.status !== "AGUARDANDO_ENTREGADOR" || p.entregadorId !== null) continue;
			const startedIso = p.chamadaIniciadaEm ?? p.updatedAt ?? p.createdAt;
			const startedMs = new Date(startedIso).getTime();
			if (!Number.isFinite(startedMs)) continue;
			if (dispatchNowMs - startedMs >= 12e4) {
				if (now - (expiredCallCooldownRef.current.get(p.id) ?? 0) >= 45e3) {
					expiredCallCooldownRef.current.set(p.id, now);
					if (onExpirarChamadaEntregador) onExpirarChamadaEntregador(p.id, false);
					else onRefresh();
				}
			}
		}
	}, [
		hasAwaitingDriverOrders,
		lojaPedidos,
		dispatchNowMs,
		onExpirarChamadaEntregador,
		onRefresh
	]);
	(0, import_react.useEffect)(() => {
		if (!hasActiveOrders) return;
		const STALE_ORDER_MS = 18e4;
		const checkStaleOrders = () => {
			const now = Date.now();
			if (now - lastStaleSyncRef.current < 6e4) return;
			if (lojaPedidos.some((p) => {
				if (p.status === "ENTREGUE" || p.status === "CANCELADO" || p.status === "DEVOLVIDO" || p.status === "NAO_DEVOLVIDO") return false;
				const refIso = p.updatedAt || p.createdAt;
				const refMs = Date.parse(refIso || "");
				return Number.isFinite(refMs) && now - refMs >= STALE_ORDER_MS;
			})) {
				lastStaleSyncRef.current = now;
				onRefresh().catch(() => {});
			}
		};
		const intervalId = window.setInterval(checkStaleOrders, 3e4);
		return () => window.clearInterval(intervalId);
	}, [
		hasActiveOrders,
		lojaPedidos,
		onRefresh
	]);
	const handleChamarEntregadorClick = async (pedido) => {
		if (pedido.status === "AGUARDANDO_ENTREGADOR" || Boolean(callingDriverMap[pedido.id]) || Boolean(orderBusyById[pedido.id])) return;
		const clickTs = Date.now();
		setCallingDriverMap((prev) => ({
			...prev,
			[pedido.id]: clickTs
		}));
		setDriverCallNoticeByPedido((prev) => ({
			...prev,
			[pedido.id]: "Entregador chamado! Aguardando ele aceitar."
		}));
		setDispatchNowMs(clickTs);
		await runOrderAction(pedido.id, "Chamar novamente", async () => {
			try {
				if (onChamarEntregador) await onChamarEntregador(pedido.id);
				else {
					await onUpdatePedidoStatus(pedido.id, "AGUARDANDO_ENTREGADOR");
					onNotify?.("ok", "Entregador chamado! Aguardando ele aceitar.");
				}
			} catch (err) {
				setCallingDriverMap((prev) => {
					const next = { ...prev };
					delete next[pedido.id];
					return next;
				});
				setDriverCallNoticeByPedido((prev) => {
					const next = { ...prev };
					delete next[pedido.id];
					return next;
				});
				throw err;
			}
		});
	};
	const handleConfirmDeletePedido = async () => {
		if (!deleteConfirmPedido || deletingPedidoId !== null) return;
		if (isPedidoLockedByAppDriver(deleteConfirmPedido)) {
			onNotify?.("err", LOJA_LOCKED_BY_DRIVER_ERROR);
			setDeleteConfirmPedido(null);
			return;
		}
		const targetId = deleteConfirmPedido.id;
		setDeletingPedidoId(targetId);
		try {
			await onDeletePedido(targetId);
			setDeleteConfirmPedido(null);
		} finally {
			setDeletingPedidoId(null);
		}
	};
	const maxSupermarketKg = platformRules.limitePesoSupermercadoKg;
	const weightRestrictedCats = platformRules.categoriasLimitePeso;
	const lojaIsAguaGas = isAguaEGasCategory(loja?.categoria);
	isDeliveryCategory(loja?.categoria);
	const lojaIsDeliveryOwnDriver = !lojaIsAguaGas && Boolean(loja?.usaEntregadorProprio);
	const lojaUsesCustomOwnDelivery = lojaIsAguaGas || lojaIsDeliveryOwnDriver;
	const configIsAguaGas = isAguaEGasCategory(configCategoria);
	const configIsDelivery = isDeliveryCategory(configCategoria);
	const configIsFarmacia = isFarmaciaCategory(configCategoria);
	const configUsesCustomOwnDelivery = configIsAguaGas || configProprio;
	const isDeliveryMenuEnabled = isDeliveryCategory(configCategoria || loja?.categoria);
	const activeCommissionPct = lojaIsAguaGas ? AGUA_E_GAS_COMMISSION_PCT : platformRules.taxaLojaAppPct;
	const deliverySwitchCooldown = (0, import_react.useMemo)(() => getLojaDeliverySwitchCooldown(loja, scheduleClockNowMs), [loja, scheduleClockNowMs]);
	const podeTrocarEntregaAgora = !deliverySwitchCooldown.locked;
	const proximaTrocaEntregaTexto = deliverySwitchCooldown.nextAllowedLabel || "daqui a 36 horas";
	const executeToggleDeliveryMode = async (nextOwnDriver) => {
		if (!loja || !onUpdateLojaConfig || lojaIsAguaGas) return;
		if (Boolean(loja.usaEntregadorProprio) === nextOwnDriver) return;
		setDeliverySwitchNotice(null);
		const liveCooldown = getLojaDeliverySwitchCooldown(loja, Date.now());
		if (liveCooldown.locked) {
			const msg = liveCooldown.requiresAdmRelease ? "Período de 36 horas encerrado. Para trocar o modo de entrega novamente, peça liberação ao ADM." : `Troca travada por 36 horas! Faltam ${liveCooldown.remainingLabel} (até ${liveCooldown.nextAllowedLabel}).`;
			setDeliverySwitchNotice(msg);
			onNotify?.("err", msg);
			return;
		}
		try {
			await onUpdateLojaConfig(loja.id, { usaEntregadorProprio: nextOwnDriver });
			setConfigProprio(nextOwnDriver);
			setDeliverySwitchNotice(nextOwnDriver ? `Modo alterado para Entrega PRÓPRIA! Trava de 36 horas ativada (depois só com liberação do ADM).` : `Modo alterado para Entrega do APP! Trava de 36 horas ativada (depois só com liberação do ADM).`);
		} catch (err) {
			const errMsg = err instanceof Error ? err.message : `Você só poderá trocar o modo de entrega após 36 horas e liberação do ADM.`;
			setDeliverySwitchNotice(errMsg);
		}
	};
	const handleQuickToggleDeliveryMode = (nextOwnDriver) => {
		if (!loja || !onUpdateLojaConfig || lojaIsAguaGas) return;
		if (Boolean(loja.usaEntregadorProprio) === nextOwnDriver) return;
		setDeliverySwitchNotice(null);
		const liveCooldown = getLojaDeliverySwitchCooldown(loja, Date.now());
		if (liveCooldown.locked) {
			const msg = liveCooldown.requiresAdmRelease ? "Período de 36 horas encerrado. Para trocar o modo de entrega novamente, peça liberação ao ADM." : `Troca travada por 36 horas! Faltam ${liveCooldown.remainingLabel} (até ${liveCooldown.nextAllowedLabel}).`;
			setDeliverySwitchNotice(msg);
			onNotify?.("err", msg);
			return;
		}
		setPendingDeliverySwitchOwnDriver(nextOwnDriver);
	};
	const configSaveInFlightRef = (0, import_react.useRef)(false);
	const handleSaveQuickOwnDeliveryFee = async (e) => {
		e.preventDefault();
		if (!loja || !onUpdateLojaConfig || configSaveInFlightRef.current) return;
		const parsedInicial = parseDecimalBr(configValorInicial);
		const parsedPorKm = parseDecimalBr(configValorPorKm);
		if (!Number.isFinite(parsedInicial) || parsedInicial < 0 || parsedInicial > 500) {
			setDeliverySwitchNotice("Informe um Frete inicial válido em R$ (entre R$ 0,00 e R$ 500,00).");
			return;
		}
		if (!Number.isFinite(parsedPorKm) || parsedPorKm < 0 || parsedPorKm > 500) {
			setDeliverySwitchNotice("Informe um Valor por Km válido em R$ (entre R$ 0,00 e R$ 500,00).");
			return;
		}
		const valorInicial = Math.round(parsedInicial * 100) / 100;
		const valorPorKm = Math.round(parsedPorKm * 100) / 100;
		configSaveInFlightRef.current = true;
		try {
			await onUpdateLojaConfig(loja.id, {
				valor_inicial: valorInicial,
				valor_por_km: valorPorKm,
				taxaEntregaModo: "FIXO",
				taxaEntregaValor: valorInicial
			});
			setDeliverySwitchNotice("Frete de entrega própria atualizado com sucesso!");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Erro ao atualizar frete de entrega própria.";
			setDeliverySwitchNotice(msg);
			onNotify?.("err", msg);
		} finally {
			configSaveInFlightRef.current = false;
		}
	};
	const handleSaveLojaPesoConfig = async (e) => {
		e.preventDefault();
		if (!loja || !onUpdateLojaConfig || configSaveInFlightRef.current) return;
		setConfigFeedback(null);
		const isRestricted = isSupermercadoCategory(configCategoria, weightRestrictedCats);
		const isAguaGasNext = isAguaEGasCategory(configCategoria);
		const isDeliveryNext = isDeliveryCategory(configCategoria);
		const nextProprio = isAguaGasNext ? true : configProprio;
		const liveCooldown = getLojaDeliverySwitchCooldown(loja, Date.now());
		if (!isAguaGasNext && nextProprio !== Boolean(loja.usaEntregadorProprio) && liveCooldown.locked) {
			const msg = `Troca bloqueada! Você só poderá trocar o modo de entrega novamente em ${liveCooldown.nextAllowedLabel} (faltam ${liveCooldown.remainingLabel}). Caso precise trocar antes, solicite ao Suporte.`;
			setConfigFeedback(msg);
			onNotify?.("err", msg);
			return;
		}
		const parsedLimit = Number(configLimitePeso.replace(",", "."));
		const nextLimite = isRestricted && nextProprio ? Number.isFinite(parsedLimit) && parsedLimit > 0 ? Math.round(parsedLimit * 100) / 100 : null : isRestricted && !nextProprio ? maxSupermarketKg : null;
		const usesCustomFeeNext = isAguaGasNext || isDeliveryNext && nextProprio;
		const parsedInicial = parseDecimalBr(configValorInicial);
		const parsedPorKm = parseDecimalBr(configValorPorKm);
		if (usesCustomFeeNext) {
			if (!Number.isFinite(parsedInicial) || parsedInicial < 0 || parsedInicial > 500) {
				setConfigFeedback("Informe um Frete inicial válido em R$ (entre R$ 0,00 e R$ 500,00).");
				return;
			}
			if (!Number.isFinite(parsedPorKm) || parsedPorKm < 0 || parsedPorKm > 500) {
				setConfigFeedback("Informe um Valor por Km válido em R$ (entre R$ 0,00 e R$ 500,00).");
				return;
			}
		}
		const valorInicial = Math.round(parsedInicial * 100) / 100;
		const valorPorKm = Math.round(parsedPorKm * 100) / 100;
		configSaveInFlightRef.current = true;
		try {
			await onUpdateLojaConfig(loja.id, {
				categoria: configCategoria.trim() || loja.categoria,
				categoriaOutro: "",
				usaEntregadorProprio: nextProprio,
				limitePesoKg: nextLimite,
				...usesCustomFeeNext ? {
					valor_inicial: valorInicial,
					valor_por_km: valorPorKm,
					taxaEntregaModo: "FIXO",
					taxaEntregaValor: valorInicial
				} : {}
			});
			setConfigFeedback(isAguaGasNext ? "Configuração de Água e Gás (entrega própria e frete) salva!" : isDeliveryNext && nextProprio ? "Configuração de Entrega PRÓPRIA e frete salva!" : "Configuração da loja, categoria e peso salva!");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Erro ao salvar configuração da loja.";
			setConfigFeedback(msg);
			onNotify?.("err", msg);
		} finally {
			configSaveInFlightRef.current = false;
		}
	};
	const parseDecimalBr = (raw) => {
		const cleaned = String(raw || "").replace(/R\$/gi, "").replace(/\s+/g, "").replace(",", ".").trim();
		if (!cleaned) return NaN;
		return Number(cleaned);
	};
	const handleAddNewItemOpt = () => {
		const nome = newOptDraft.nome.trim();
		if (!nome) {
			setCardapioFeedback({
				type: "err",
				text: "Digite o nome da opção antes de adicionar."
			});
			return;
		}
		const precoAdicional = parseDecimalBr(newOptDraft.precoAdicional);
		const pesoKg = parseDecimalBr(newOptDraft.pesoKg);
		setNewItemForm((f) => ({
			...f,
			opcoesMontagem: [...f.opcoesMontagem, {
				id: `opt-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
				nome,
				precoAdicional: Number.isFinite(precoAdicional) && precoAdicional >= 0 ? Math.round(precoAdicional * 100) / 100 : 0,
				pesoKg: Number.isFinite(pesoKg) && pesoKg > 0 ? Math.round(pesoKg * 1e3) / 1e3 : 0
			}]
		}));
		setNewOptDraft({
			nome: "",
			precoAdicional: "0",
			pesoKg: "0.1"
		});
		setCardapioFeedback(null);
	};
	const handleAddEditItemOpt = () => {
		if (!editItemForm) return;
		const nome = editOptDraft.nome.trim();
		if (!nome) {
			setCardapioFeedback({
				type: "err",
				text: "Digite o nome da opção antes de adicionar."
			});
			return;
		}
		const precoAdicional = parseDecimalBr(editOptDraft.precoAdicional);
		const pesoKg = parseDecimalBr(editOptDraft.pesoKg);
		setEditItemForm((prev) => prev ? {
			...prev,
			opcoesMontagem: [...prev.opcoesMontagem, {
				id: `opt-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
				nome,
				precoAdicional: Number.isFinite(precoAdicional) && precoAdicional >= 0 ? Math.round(precoAdicional * 100) / 100 : 0,
				pesoKg: Number.isFinite(pesoKg) && pesoKg > 0 ? Math.round(pesoKg * 1e3) / 1e3 : 0
			}]
		} : prev);
		setEditOptDraft({
			nome: "",
			precoAdicional: "0",
			pesoKg: "0.1"
		});
		setCardapioFeedback(null);
	};
	const persistCardapioList = async (nextList, successMsg) => {
		const prevList = cardapioDraft;
		if (!loja || !onUpdateLojaConfig) {
			setCardapioFeedback({
				type: "err",
				text: "Não foi possível salvar no servidor agora. Tente novamente."
			});
			onNotify?.("err", "Não foi possível salvar no servidor agora. Tente novamente.");
			return false;
		}
		setCardapioFeedback(null);
		setCardapioSaving(true);
		try {
			await onUpdateLojaConfig(loja.id, { cardapio: nextList });
			setCardapioDraft(nextList);
			setCardapioFeedback({
				type: "ok",
				text: successMsg
			});
			onNotify?.("ok", successMsg);
			return true;
		} catch (err) {
			setCardapioDraft(prevList);
			const msg = err instanceof Error ? err.message : "Não foi possível salvar o produto. Tente novamente.";
			setCardapioFeedback({
				type: "err",
				text: msg
			});
			onNotify?.("err", msg);
			return false;
		} finally {
			setCardapioSaving(false);
		}
	};
	const handleAddCardapioItem = async (e) => {
		if (e) e.preventDefault();
		setCardapioFeedback(null);
		const nome = newItemForm.nome.trim();
		const preco = parseDecimalBr(newItemForm.preco);
		const peso = parseDecimalBr(newItemForm.pesoKg);
		if (!nome) {
			setCardapioFeedback({
				type: "err",
				text: "Informe o nome do produto para adicionar ao cardápio."
			});
			return;
		}
		if (!Number.isFinite(preco) || preco <= 0) {
			setCardapioFeedback({
				type: "err",
				text: "Informe um preço válido maior que zero (ex: 25,90)."
			});
			return;
		}
		const resolvedMenuCat = isDeliveryMenuEnabled ? cleanMenuCategoryName(newItemForm.categoriaCardapio) : "";
		if (isDeliveryMenuEnabled && !resolvedMenuCat) {
			setCardapioFeedback({
				type: "err",
				text: "Escolha ou crie uma categoria para o produto (ex: Marmitas, Bebidas, Sobremesas)."
			});
			return;
		}
		const item = {
			id: `item-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
			nome,
			descricao: newItemForm.descricao.trim() || "Item do cardápio da loja.",
			preco: Math.round(preco * 100) / 100,
			...resolvedMenuCat ? { categoriaCardapio: resolvedMenuCat } : {},
			pesoKg: Number.isFinite(peso) && peso > 0 ? Math.round(peso * 1e3) / 1e3 : 0,
			imagemUrl: newItemForm.imagemUrl.trim() || void 0,
			modoMontagem: newItemForm.modoMontagem,
			opcoesMontagem: newItemForm.modoMontagem === "CLIENTE_MONTA" ? newItemForm.opcoesMontagem : []
		};
		const nextList = [...cardapioDraft, item];
		if (await persistCardapioList(nextList, resolvedMenuCat ? `"${nome}" adicionado na categoria "${resolvedMenuCat}"!` : `"${nome}" adicionado e publicado no cardápio!`)) {
			if (resolvedMenuCat) registerMenuCategory(resolvedMenuCat);
			setNewItemForm((prev) => ({
				nome: "",
				descricao: "",
				preco: "",
				categoriaCardapio: resolvedMenuCat || prev.categoriaCardapio,
				pesoKg: "0.5",
				imagemUrl: "",
				modoMontagem: "MONTADO",
				opcoesMontagem: []
			}));
		}
	};
	const handleStartEditCardapioItem = (item) => {
		setCardapioFeedback(null);
		setEditingItemId(item.id);
		setEditItemForm({
			nome: item.nome || "",
			descricao: item.descricao || "",
			preco: String(item.preco ?? "").replace(".", ","),
			categoriaCardapio: cleanMenuCategoryName(item.categoriaCardapio || ""),
			pesoKg: String(item.pesoKg ?? 0).replace(".", ","),
			imagemUrl: item.imagemUrl || "",
			modoMontagem: item.modoMontagem === "CLIENTE_MONTA" ? "CLIENTE_MONTA" : "MONTADO",
			opcoesMontagem: Array.isArray(item.opcoesMontagem) ? item.opcoesMontagem.map((op) => ({ ...op })) : []
		});
		setEditOptDraft({
			nome: "",
			precoAdicional: "0",
			pesoKg: "0.1"
		});
	};
	const handleCancelEditCardapioItem = () => {
		setEditingItemId(null);
		setEditItemForm(null);
		setCardapioFeedback(null);
	};
	const handleSaveEditCardapioItem = async (e) => {
		if (e) e.preventDefault();
		if (!editingItemId || !editItemForm) return;
		setCardapioFeedback(null);
		const nome = editItemForm.nome.trim();
		const preco = parseDecimalBr(editItemForm.preco);
		const peso = parseDecimalBr(editItemForm.pesoKg);
		if (!nome) {
			setCardapioFeedback({
				type: "err",
				text: "Informe o nome do produto para salvar a edição."
			});
			return;
		}
		if (!Number.isFinite(preco) || preco <= 0) {
			setCardapioFeedback({
				type: "err",
				text: "Informe um preço válido maior que zero (ex: 25,90)."
			});
			return;
		}
		const resolvedMenuCat = isDeliveryMenuEnabled ? cleanMenuCategoryName(editItemForm.categoriaCardapio) : "";
		if (isDeliveryMenuEnabled && !resolvedMenuCat) {
			setCardapioFeedback({
				type: "err",
				text: "Escolha ou crie uma categoria para o produto (ex: Marmitas, Bebidas, Sobremesas)."
			});
			return;
		}
		const nextList = cardapioDraft.map((it) => it.id === editingItemId ? {
			...it,
			nome,
			descricao: editItemForm.descricao.trim() || "Item do cardápio da loja.",
			preco: Math.round(preco * 100) / 100,
			...resolvedMenuCat ? { categoriaCardapio: resolvedMenuCat } : {},
			pesoKg: Number.isFinite(peso) && peso > 0 ? Math.round(peso * 1e3) / 1e3 : 0,
			imagemUrl: editItemForm.imagemUrl.trim() || void 0,
			modoMontagem: editItemForm.modoMontagem,
			opcoesMontagem: editItemForm.modoMontagem === "CLIENTE_MONTA" ? editItemForm.opcoesMontagem : []
		} : it);
		if (await persistCardapioList(nextList, resolvedMenuCat ? `"${nome}" atualizado na categoria "${resolvedMenuCat}"!` : `"${nome}" atualizado no cardápio!`)) {
			if (resolvedMenuCat) registerMenuCategory(resolvedMenuCat);
			setEditingItemId(null);
			setEditItemForm(null);
		}
	};
	const handleTogglePauseCardapioItem = async (item) => {
		const nextPaused = !item.pausado;
		const nextList = cardapioDraft.map((it) => it.id === item.id ? {
			...it,
			pausado: nextPaused ? true : false
		} : it);
		await persistCardapioList(nextList, nextPaused ? `"${item.nome}" pausado e ocultado do cardápio dos clientes.` : `"${item.nome}" despausado e já voltou ao cardápio dos clientes!`);
	};
	const handleDeleteCardapioItem = async (itemId, itemNome) => {
		if (editingItemId === itemId) {
			setEditingItemId(null);
			setEditItemForm(null);
		}
		const nextList = cardapioDraft.filter((it) => it.id !== itemId);
		await persistCardapioList(nextList, `"${itemNome}" removido do cardápio.`);
	};
	const handleSaveCardapio = async () => {
		await persistCardapioList(cardapioDraft, "Cardápio atualizado e publicado com sucesso!");
	};
	const handleGenerateReturnCode = async (pedidoId) => {
		setReturnCodeBusyId(pedidoId);
		try {
			await apiFetch(`/api/pedidos/${pedidoId}/gerar-codigo-devolucao`, { method: "POST" });
			await onRefresh();
			onNotify?.("ok", `Código de devolução de 4 dígitos gerado para o Pedido #${pedidoId}!`);
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : "Erro ao gerar código de devolução.");
		} finally {
			setReturnCodeBusyId(null);
		}
	};
	const handleSendChatMessage = async (payload) => {
		try {
			await apiFetch(`/api/pedidos/${payload.pedidoId}/mensagens`, {
				method: "POST",
				body: JSON.stringify({
					remetenteTipo: payload.remetenteTipo,
					remetenteNome: payload.remetenteNome,
					mensagem: payload.mensagem
				})
			});
			await onRefresh();
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : "Erro ao enviar mensagem.");
		}
	};
	if (!loja) {
		const handleRetryLoadStore = async () => {
			setRetryingLoad(true);
			try {
				if (onRefreshSession) await onRefreshSession();
				else await onRefresh();
			} finally {
				setRetryingLoad(false);
			}
		};
		const handleSubmitLinkStore = async (e) => {
			e.preventDefault();
			if (!onTryLinkStore) return;
			setLinkBusy(true);
			setLinkFeedback(null);
			try {
				const res = await onTryLinkStore({
					phone: linkPhone,
					email: linkEmail || userEmail || "",
					lojaNome: linkLojaNome
				});
				if (res.status === "linked") {
					setLinkFeedback({
						type: "ok",
						text: `Loja "${res.lojaNome}" vinculada com sucesso! Abrindo seu painel...`
					});
					onNotify?.("ok", `Loja "${res.lojaNome}" vinculada!`);
					if (onRefreshSession) await onRefreshSession();
					else await onRefresh();
				} else if (res.status === "needs_support") setLinkFeedback({
					type: "warn",
					text: `Encontramos a loja "${res.lojaNome}"${res.maskedEmail ? ` (e-mail cadastrado: ${res.maskedEmail})` : ""}. Seu pedido de vínculo foi enviado para a BTM aprovar dentro do sistema.`
				});
				else if (res.status === "not_found") setLinkFeedback({
					type: "err",
					text: "Não encontramos uma loja com esse telefone ou e-mail. Confira os dados, crie sua loja ou abra um chamado de suporte pelo app."
				});
				else setLinkFeedback({
					type: "err",
					text: res.message
				});
			} finally {
				setLinkBusy(false);
			}
		};
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-[82vh] pb-8 bg-[#FFF7F1]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-[#FF6A00] text-white pt-3 pb-6 px-4 sm:px-6 rounded-b-3xl shadow-md shadow-[#FF6A00]/15",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xl mx-auto flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: BTMFOOD_ICON_LOJA_URL,
							alt: "BTM Para seus Negócios",
							className: "w-11 h-11 object-contain drop-shadow-sm shrink-0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-black text-white truncate",
								children: "BTM Para seus Negócios"
							}), userEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-medium text-white/85 truncate",
								children: userEmail
							})]
						})]
					}), onSignOut && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void onSignOut(),
						className: "h-9 px-3 rounded-xl bg-white/18 hover:bg-white/28 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5" }), "Sair"]
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-xl mx-auto px-4 pt-6",
				children: !loadError && (busy || retryingLoad) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-3xl border border-[#FFD6BA] shadow-sm p-8 text-center space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-8 h-8 text-[#FF6A00] animate-spin mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-black text-neutral-900",
							children: "Carregando sua loja..."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-neutral-500",
							children: "Estamos buscando seus dados com segurança."
						})
					]
				}) : loadError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-3xl border-2 border-amber-200 shadow-sm p-6 text-center space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-7 h-7" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-lg font-black text-neutral-900 leading-tight",
								children: "Não consegui carregar sua loja, tenta de novo"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-neutral-600 leading-relaxed",
								children: "Pode ser falha momentânea de internet. Sua loja e seus dados não foram apagados."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void handleRetryLoadStore(),
									disabled: retryingLoad,
									className: "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-black inline-flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/20 cursor-pointer disabled:opacity-60",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-4 h-4 ${retryingLoad ? "animate-spin" : ""}` }), "Tentar de novo"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onOpenSupport(userEmail || "Lojista"),
									className: "w-full h-11 rounded-2xl bg-[#FFF3E8] hover:bg-[#FFE6D1] border border-[#FFD0AD] text-[#CC5200] text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4" }), "Abrir chamado de suporte pelo app"]
								}),
								onSignOut && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void onSignOut(),
									className: "w-full h-11 rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" }), "Sair e entrar com outra conta"]
								})
							]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-3xl border border-[#FFD6BA] shadow-sm p-6 space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-14 h-14 rounded-2xl bg-[#FFF0E5] text-[#FF6A00] flex items-center justify-center mx-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-7 h-7" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-xl font-black text-neutral-900 leading-tight",
								children: "Você ainda não tem uma loja aqui"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-neutral-600 leading-relaxed max-w-sm mx-auto",
								children: userEmail ? `A conta ${userEmail} ainda não está ligada a uma loja. Crie sua loja agora ou vincule um cadastro existente.` : "Esta conta ainda não está ligada a uma loja. Escolha como deseja continuar."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [
							onStartStoreSignup && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void onStartStoreSignup(),
								className: "w-full h-13 py-3.5 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-black inline-flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 cursor-pointer active:scale-[0.99] transition-all",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlus, { className: "w-5 h-5 shrink-0" }), "Criar minha loja"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setLinkModalOpen((v) => !v);
									setLinkFeedback(null);
								},
								className: "w-full h-12 px-4 rounded-2xl bg-[#FFF3E8] hover:bg-[#FFE6D1] border border-[#FFD0AD] text-[#CC5200] text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "w-4 h-4 shrink-0" }), "Já tenho loja, vincular minha conta"]
							}),
							linkModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSubmitLinkStore,
								className: "rounded-2xl bg-[#FFF9F4] border border-[#FFDCC2] p-4 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold text-neutral-800",
										children: "Informe os dados usados no cadastro da sua loja:"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] font-bold text-neutral-700",
											children: "Telefone da loja"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "tel",
											value: linkPhone,
											onChange: (e) => setLinkPhone(e.target.value),
											placeholder: "(28) 99999-9999",
											className: "w-full h-10 px-3 rounded-xl bg-white border border-[#FFD6BA] text-sm font-medium focus:outline-none focus:border-[#FF6A00]"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] font-bold text-neutral-700",
											children: "E-mail do dono / loja"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "email",
											value: linkEmail,
											onChange: (e) => setLinkEmail(e.target.value),
											placeholder: "dono@minhaloja.com",
											className: "w-full h-10 px-3 rounded-xl bg-white border border-[#FFD6BA] text-sm font-medium focus:outline-none focus:border-[#FF6A00]"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] font-bold text-neutral-700",
											children: "Nome da loja (opcional)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: linkLojaNome,
											onChange: (e) => setLinkLojaNome(e.target.value),
											placeholder: "Ex: Pizzaria do João",
											className: "w-full h-10 px-3 rounded-xl bg-white border border-[#FFD6BA] text-sm font-medium focus:outline-none focus:border-[#FF6A00]"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: linkBusy || !linkPhone.trim() && !linkEmail.trim(),
										className: "w-full h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-black inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50",
										children: [linkBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4" }), linkBusy ? "Procurando sua loja..." : "Buscar e vincular loja"]
									}),
									linkFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `rounded-xl p-3 text-xs font-semibold space-y-2 ${linkFeedback.type === "ok" ? "bg-emerald-50 text-emerald-800 border border-emerald-200" : linkFeedback.type === "warn" ? "bg-amber-50 text-amber-900 border border-amber-200" : "bg-red-50 text-red-700 border border-red-200"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "leading-relaxed",
											children: linkFeedback.text
										})
									})
								]
							}),
							onSignOut && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void onSignOut(),
								className: "w-full h-11 px-4 rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4 shrink-0" }), "Sair e entrar com outra conta"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onOpenSupport(userEmail || "Lojista"),
								className: "w-full h-11 px-4 rounded-2xl bg-[#FFF3E8] hover:bg-[#FFE6D1] border border-[#FFD0AD] text-[#CC5200] text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4 shrink-0" }), "Abrir chamado de suporte pelo app"]
							})
						]
					})]
				})
			})]
		});
	}
	const pedidosAtivosOutros = pedidosProntosOuHistorico.filter((p) => p.status === "PRONTO" || p.status === "AGUARDANDO_ENTREGADOR" || p.status === "EM_ENTREGA");
	const pedidosHistoricoFinalizados = pedidosProntosOuHistorico.filter((p) => p.status !== "PRONTO" && p.status !== "AGUARDANDO_ENTREGADOR" && p.status !== "EM_ENTREGA");
	const totalPedidosAtivos = pedidosNovos.length + pedidosAceitos.length + pedidosAtivosOutros.length;
	const totalPedidosAcaoUrgente = pedidosNovos.length;
	const currentPageMeta = {
		pedidos: {
			title: `Pedidos (${lojaPedidos.length})`,
			subtitle: totalPedidosAtivos > 0 ? `${totalPedidosAtivos} em andamento · Atualização em tempo real` : "Acompanhe e gerencie os pedidos da loja"
		},
		horario: {
			title: "Horário da Loja",
			subtitle: "Defina o horário de abrir e fechar de cada dia da semana"
		},
		cardapio: {
			title: `Cardápio (${cardapioDraft.length})`,
			subtitle: "Adicione, edite preços e organize seus produtos"
		},
		entrega: {
			title: "Entrega e Frete",
			subtitle: loja.usaEntregadorProprio ? "Entrega PRÓPRIA ativa · Configure valor inicial e por km" : "Entrega do APP ativa · Alterne o modo de entrega"
		},
		taxas: {
			title: "Financeiro",
			subtitle: `A receber ${formatBRL(loja.saldoReceber)} · Extrato e repasses`
		},
		clima: {
			title: "Clima Sincronizado",
			subtitle: "Condição climática sincronizada na região da loja"
		},
		perfil: {
			title: "Perfil da Loja",
			subtitle: `${loja.nome} · Endereço, categoria, PIX e dados`
		},
		minhas_lojas: {
			title: "Minhas Lojas",
			subtitle: "Troque de cidade ou adicione outra loja da sua rede"
		}
	};
	const lojaScheduleConfigured = hasConfiguredLojaSchedule(loja.horariosSemana);
	const lojaWithinScheduleNow = lojaScheduleConfigured ? isWithinLojaSchedule(loja.horariosSemana, new Date(scheduleClockNowMs)) : true;
	const lojaTodayScheduleLabel = getTodayLojaScheduleLabel(loja.horariosSemana, new Date(scheduleClockNowMs));
	const activePauseReason = !loja.ativa ? localPauseReason || loja.pausaMotivo || null : null;
	const freteAtualHome = getLojaFreteProprio(loja);
	const storeMaintenance = resolveMaintenanceForLocation(maintenanceConfig, {
		city: loja.cidade,
		state: loja.estado,
		addressText: loja.endereco
	});
	const hasActiveStoreOrders = lojaPedidos.some((p) => isOrderInProgressStatus(p.status));
	if (storeMaintenance.inMaintenance && !hasActiveStoreOrders) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-[calc(100vh-56px)] w-full bg-[#FFF6EE] flex items-center justify-center p-4 sm:p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md w-full bg-white rounded-3xl border border-[#FFD6BA] shadow-xl p-6 sm:p-8 text-center space-y-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: BTMFOOD_ICON_LOJA_URL,
					alt: "BTMFood Loja",
					className: "w-18 h-18 rounded-2xl object-contain p-2 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-md"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-extrabold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "w-3.5 h-3.5" }), "Em manutenção"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-xl sm:text-2xl font-black text-neutral-900 leading-tight",
						children: storeMaintenance.scope === "CITY" && storeMaintenance.cityName ? `Manutenção em ${storeMaintenance.cityName}` : storeMaintenance.scope === "STATE" && storeMaintenance.stateCode ? `Manutenção em ${storeMaintenance.stateCode}` : "BTMFood em manutenção"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-neutral-600 leading-relaxed",
						children: storeMaintenance.message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-neutral-500 pt-1",
						children: "Novos pedidos estão pausados nesta região e voltam automaticamente assim que a manutenção terminar."
					})
				]
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: activeSection === "home" ? "bg-[#FFF9F5] min-h-[calc(100vh-56px)]" : "pb-8 bg-[#FFF9F5] min-h-[calc(100vh-56px)]",
		children: [
			storeMaintenance.inMaintenance && hasActiveStoreOrders && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-full bg-amber-50 border-b border-amber-300 px-3.5 py-2.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-5xl mx-auto flex items-start gap-2.5 text-amber-950",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 text-xs leading-snug",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-extrabold",
								children: "Manutenção ativa — novos pedidos estão pausados na sua região."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5",
								children: storeMaintenance.message
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-[11px] font-semibold text-amber-800",
								children: "Finalize normalmente os pedidos já em andamento."
							})
						]
					})]
				})
			}),
			activeSection === "home" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-b from-[#FFE6D1] via-[#FFF4EA] to-[#FFEDE0]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none select-none absolute inset-0 z-0 overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: loja_delivery_backdrop_1797469935563_default,
							alt: "",
							referrerPolicy: "no-referrer",
							className: "w-full h-full object-cover object-center scale-[1.02]"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[#FF6A00]/22" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-[#FFF3E8]/68 via-[#FFF6EE]/76 to-[#FFF4EA]/86 backdrop-blur-[1px]" })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 pb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-gradient-to-br from-[#FF6A00]/96 via-[#F25600]/96 to-[#CC3E00]/96 backdrop-blur-xs text-white pt-3 pb-5 sm:pb-6 px-3.5 sm:px-6 rounded-b-[28px] shadow-xl shadow-black/15 border-b border-white/15",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-5xl mx-auto space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 bg-black/25 border border-white/20 rounded-2xl px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] sm:text-xs font-bold text-white/95 truncate",
										children: [
											"Você está em",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-extrabold text-white",
												children: loja.cidade?.trim() || loja.nome
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center justify-between gap-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-white/15 border border-white/30 p-1.5 flex items-center justify-center shrink-0 overflow-hidden shadow-xs",
											children: isSafeImageSrc(loja.imagemUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: loja.imagemUrl,
												alt: loja.nome,
												className: "w-full h-full object-cover rounded-xl"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: BTMFOOD_ICON_LOJA_URL,
												alt: "BTM Para seus Negócios",
												className: "w-full h-full object-contain drop-shadow-sm"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
												className: "text-lg sm:text-2xl font-extrabold text-white truncate leading-tight",
												children: loja.nome
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-semibold text-white/90 truncate mt-0.5",
												children: loja.ativa ? "Loja online" : "Loja pausada · Use o botão abaixo para abrir"
											})]
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-12 gap-2.5 sm:gap-3 pt-3 border-t border-white/20",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-span-7 relative overflow-hidden text-left rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 bg-gradient-to-br from-[#FF8F26] via-[#FF5E00] to-[#B83200] border-2 border-white/80 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.45)] ring-1 ring-black/15 min-w-0 flex flex-col justify-between h-full",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"aria-hidden": "true",
												className: "pointer-events-none absolute -top-10 -right-8 w-28 h-28 rounded-full bg-white/25 blur-xl"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"aria-hidden": "true",
												className: "pointer-events-none absolute -bottom-10 -left-8 w-28 h-28 rounded-full bg-black/25 blur-lg"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"aria-hidden": "true",
												className: "pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/15 via-white/10 to-white/20"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative z-10 flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] sm:text-xs uppercase tracking-wider text-white/95 font-black truncate",
													children: "A receber"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-8 h-8 rounded-xl bg-black/85 border border-white/30 text-[#FF8533] flex items-center justify-center shadow-sm shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-4 h-4" })
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative z-10 mt-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-lg sm:text-2xl font-black text-white font-mono-num tabular-nums tracking-tight drop-shadow-xs truncate leading-tight",
														children: formatBRL(loja.saldoReceber)
													}),
													toCents(loja.saldoDevedor) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "mt-1 inline-flex items-center gap-1 rounded-md bg-black/45 border border-amber-300/60 px-2 py-0.5 text-[10px] font-extrabold text-amber-200 font-mono-num",
														children: ["Taxa a descontar: -", formatBRL(loja.saldoDevedor)]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														"aria-hidden": "true",
														className: "mt-2 h-1 w-10 rounded-full bg-white/85"
													})
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => navigateToSection("pedidos"),
										className: "col-span-5 text-left bg-black/75 hover:bg-black/85 backdrop-blur-xs border border-white/25 rounded-2xl px-3.5 py-3.5 sm:px-4 sm:py-4 text-white shadow-lg shadow-black/25 transition-colors min-w-0 flex flex-col justify-between h-full cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] sm:text-xs text-white/85 font-bold truncate",
											children: "Ativos agora"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-lg sm:text-2xl font-black text-white font-mono-num tabular-nums mt-2 leading-tight",
											children: [totalPedidosAtivos, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block sm:inline text-[11px] sm:text-xs font-semibold text-[#FF8533] sm:ml-1.5",
												children: totalPedidosAtivos === 1 ? "pedido" : "pedidos"
											})]
										})]
									})]
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-5xl mx-auto px-3.5 sm:px-6 pt-4 sm:pt-5 space-y-4 w-full overflow-x-clip",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-3xl p-4 sm:p-5 bg-white/95 backdrop-blur-xs shadow-lg space-y-3.5 transition-colors ${loja.ativa ? "border-2 border-[#FF6A00]/45 shadow-black/10" : "border-2 border-red-500 shadow-red-500/15"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-3 h-3 rounded-full shrink-0 ${loja.ativa ? "bg-emerald-500 animate-pulse" : "bg-red-500"}` }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm sm:text-base font-extrabold text-neutral-900",
													children: loja.ativa ? "Loja Aberta" : "Loja Pausada"
												}),
												loja.ativa && loja.abertaForaDoHorario && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded-lg bg-[#FFF0E6] border border-[#FF6A00]/40 text-[#CC5200] text-[11px] font-extrabold",
													children: "Fora do horário normal"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void requestProtectedSection("horario"),
											className: "inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FF6A00] hover:text-[#E55F00] bg-[#FFF5EE] hover:bg-[#FFE6D4] border border-[#FFC69E] px-3 py-1.5 rounded-xl cursor-pointer transition-colors max-w-full",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 shrink-0" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: lojaTodayScheduleLabel
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3 text-[#FF6A00]/75 shrink-0" })
											]
										})]
									}),
									!loja.ativa && activePauseReason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl px-4 py-3 bg-white border-2 border-red-500 text-red-700 flex items-start gap-2.5 text-xs sm:text-sm font-bold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-extrabold text-red-700 leading-snug",
												children: activePauseReason
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-neutral-600 font-semibold mt-0.5",
												children: "Para voltar a receber pedidos, aperte em ABRIR LOJA abaixo."
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busy,
										onClick: () => {
											if (loja.ativa) handlePauseLoja();
											else handleRequestOpenLoja();
										},
										className: `w-full min-h-[58px] py-3.5 px-5 rounded-2xl text-base sm:text-lg font-black tracking-wide flex items-center justify-center gap-2.5 transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer ${loja.ativa ? "bg-white hover:bg-red-50/60 border-2 border-red-500 text-red-600 shadow-xs" : "bg-gradient-to-r from-[#FF6A00] via-[#FF5E00] to-[#E64D00] hover:from-[#F25C00] hover:to-[#D94500] text-white shadow-lg shadow-[#FF6A00]/30"}`,
										children: loja.ativa ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-6 h-6 text-red-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PAUSAR LOJA" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "w-6 h-6 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ABRIR LOJA" })] })
									}),
									loja.ativa ? (() => {
										const totalDurationMs = Math.max(6e4, inactivityDurationMin * 60 * 1e3);
										const progressRatio = Math.max(0, Math.min(1, inactivityRemainingMs / totalDurationMs));
										const isAlertZone = inactivityRemainingMs <= Math.min(12e4, Math.round(totalDurationMs * .2));
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-inactivity-control": "true",
											className: `rounded-2xl px-3.5 sm:px-4 py-3.5 border space-y-3 transition-colors ${isAlertZone ? "bg-red-50/70 border-2 border-red-500 text-red-900" : "bg-[#FFF9F4] border-[#FFD6BA] text-neutral-800"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-xs sm:text-sm font-extrabold flex items-center gap-1.5 text-neutral-900",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: `w-4 h-4 shrink-0 ${inactivityTimerPaused ? "text-amber-600" : isAlertZone ? "text-red-600" : "text-[#FF6A00]"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "truncate",
																children: ["Fechamento por inatividade", inactivityTimerPaused ? " (Pausado)" : ""]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-neutral-600 mt-0.5 leading-snug",
															children: inactivityTimerPaused ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
																"Cronômetro ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "text-amber-800",
																	children: "pausado"
																}),
																" · Toque em Play para retomar a contagem"
															] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
																"Fecha automaticamente em",
																" ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "font-mono-num text-neutral-900",
																	children: formatLojaCountdownMMSS(inactivityRemainingMs)
																}),
																" ",
																"sem atividade (limite: ",
																inactivityDurationMin,
																" min)"
															] })
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 shrink-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: handleTogglePauseInactivityTimer,
															"aria-label": inactivityTimerPaused ? "Retomar contagem de inatividade" : "Pausar contagem de inatividade",
															title: inactivityTimerPaused ? "Play — Retomar contador" : "Pause — Pausar contador",
															className: `h-10 px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border-2 transition-all active:scale-95 cursor-pointer shadow-2xs ${inactivityTimerPaused ? "bg-emerald-600 hover:bg-emerald-700 border-emerald-700 text-white" : "bg-white hover:bg-amber-50 border-amber-400 text-amber-800"}`,
															children: inactivityTimerPaused ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Play" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pause" })] })
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: `px-3 py-1.5 rounded-xl font-mono-num tabular-nums text-lg sm:text-xl font-black shrink-0 ${inactivityTimerPaused ? "bg-amber-500 text-white shadow-xs" : isAlertZone ? "bg-red-600 text-white shadow-xs" : "bg-[#FF6A00] text-white shadow-xs shadow-[#FF6A00]/25"}`,
															children: formatLojaCountdownMMSS(inactivityRemainingMs)
														})]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => handleAdjustInactivityMinutes(-1),
															disabled: inactivityDurationMin <= 1,
															"aria-label": "Diminuir tempo de inatividade em 1 minuto",
															title: "Diminuir 1 minuto",
															className: "w-11 h-11 rounded-xl bg-white hover:bg-[#FFF0E6] active:scale-95 border-2 border-[#FF6A00]/60 text-[#FF6A00] flex items-center justify-center shrink-0 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-2xs",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "w-5 h-5 stroke-[2.75]" })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															role: "progressbar",
															"aria-label": "Tempo restante de inatividade da loja",
															"aria-valuemin": 0,
															"aria-valuemax": inactivityDurationMin,
															"aria-valuenow": Math.ceil(inactivityRemainingMs / 6e4),
															className: "flex-1 min-w-0 space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "h-4 w-full rounded-full bg-[#FFE2CC] overflow-hidden relative border border-[#FF6A00]/20",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: `h-full w-full rounded-full origin-left transition-transform duration-200 ease-linear ${inactivityTimerPaused ? "bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400" : isAlertZone ? "bg-gradient-to-r from-red-600 via-red-500 to-orange-500" : "bg-gradient-to-r from-[#FF4800] via-[#FF6A00] to-[#FF9238]"}`,
																	style: { transform: `scaleX(${progressRatio})` }
																})
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between text-[10px] font-semibold text-neutral-500 px-0.5",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "−1 min" }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "font-mono-num tabular-nums text-[#D94E00] font-bold",
																		children: inactivityTimerPaused ? "PAUSADO" : `${Math.round(progressRatio * 100)}% restante`
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "+1 min" })
																]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => handleAdjustInactivityMinutes(1),
															disabled: inactivityDurationMin >= 120,
															"aria-label": "Aumentar tempo de inatividade em 1 minuto",
															title: "Aumentar 1 minuto",
															className: "w-11 h-11 rounded-xl bg-white hover:bg-[#FFF0E6] active:scale-95 border-2 border-[#FF6A00]/60 text-[#FF6A00] flex items-center justify-center shrink-0 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-2xs",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-5 h-5 stroke-[2.75]" })
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] text-neutral-600 leading-snug space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Dica:" }),
														" se ficar sem mexer na tela por",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
															className: "font-mono-num text-neutral-900",
															children: [inactivityDurationMin, " min"]
														}),
														" ",
														"(restam",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "font-mono-num text-neutral-900",
															children: formatLojaCountdownMMSS(inactivityRemainingMs)
														}),
														"), a loja fecha sozinha por inatividade. ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Mesmo com o app fechado ou minimizado" }),
														", o cronômetro continua rodando para a loja não ficar aberta por esquecimento."
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-red-700 font-semibold",
														children: [
															"Atenção: se chegar um pedido novo e não for confirmado em até ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "5 minutos" }),
															", a loja fecha automaticamente e você será avisado."
														]
													})]
												})
											]
										});
									})() : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-600 text-center font-medium",
										children: "Enquanto pausada, sua loja não recebe pedidos."
									})
								]
							}),
							totalPedidosAcaoUrgente > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setPedidosViewTab("ativos");
									navigateToSection("pedidos");
								},
								className: "w-full bg-gradient-to-r from-[#FF6A00] to-[#F25C00] hover:from-[#F25C00] hover:to-[#E05000] text-white rounded-2xl p-4 shadow-md shadow-[#FF6A00]/20 flex items-center justify-between gap-3 text-left transition-all active:scale-[0.99] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-5 h-5 text-white" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm sm:text-base font-extrabold leading-tight",
											children: totalPedidosAcaoUrgente === 1 ? "1 pedido aguardando sua ação" : `${totalPedidosAcaoUrgente} pedidos aguardando sua ação`
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-white/90 mt-0.5",
											children: orderRingMinRemainingMs !== null ? `Aceite em ${formatLojaCountdownMMSS(orderRingMinRemainingMs)} ou a loja será pausada automaticamente` : "Toque aqui para abrir Pedidos e aceitar agora"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 text-white shrink-0" })]
							}),
							loja.aprovadoAdm === false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-amber-50 border border-amber-300 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-950",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-amber-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-extrabold text-amber-900",
									children: "Loja aguardando aprovação do ADM"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5",
									children: [
										"Categoria informada:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: loja.categoriaOutro || loja.categoria || "Delivery" }),
										". Assim que aprovada, sua loja aparecerá automaticamente para os clientes."
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center justify-between pt-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-l-4 border-[#FF6A00] pl-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base sm:text-lg font-black text-neutral-950 tracking-tight leading-tight",
										children: "Menu da Loja"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-neutral-800 mt-0.5",
										children: "Escolha uma opção para abrir em tela dedicada"
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3.5 sm:gap-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setPedidosViewTab("ativos");
											navigateToSection("pedidos");
										},
										className: "group relative overflow-hidden bg-white/95 hover:bg-white border-2 border-[#FF6A00]/25 hover:border-[#FF6A00] rounded-3xl p-4 sm:p-5 text-left shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[#FF6A00]/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[148px] sm:min-h-[156px] cursor-pointer",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"aria-hidden": "true",
												className: "pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#FF6A00]/10 group-hover:bg-[#FF6A00]/16 transition-colors"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative z-10 flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6A00] via-[#F25C00] to-[#CC4100] text-white flex items-center justify-center shadow-md shadow-[#FF6A00]/35 ring-1 ring-black/5 group-hover:scale-105 transition-transform shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-7 h-7" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 group-hover:translate-x-0.5 transition-transform" })
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative z-10 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[15px] sm:text-base font-black text-neutral-950 tracking-tight leading-tight",
													children: "Pedidos"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-neutral-600 font-medium mt-1 leading-snug",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-[#FF6A00] font-extrabold font-mono-num tabular-nums",
															children: totalPedidosAtivos
														}),
														" ",
														"ativos ·",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-neutral-900 font-bold font-mono-num tabular-nums",
															children: lojaPedidos.length
														}),
														" ",
														"no total"
													]
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void requestProtectedSection("cardapio"),
										className: "group relative overflow-hidden bg-white/95 hover:bg-white border-2 border-[#FF6A00]/25 hover:border-[#FF6A00] rounded-3xl p-4 sm:p-5 text-left shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[#FF6A00]/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[148px] sm:min-h-[156px] cursor-pointer",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"aria-hidden": "true",
												className: "pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#FF6A00]/10 group-hover:bg-[#FF6A00]/16 transition-colors"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative z-10 flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6A00] via-[#F25C00] to-[#CC4100] text-white flex items-center justify-center shadow-md shadow-[#FF6A00]/35 ring-1 ring-black/5 group-hover:scale-105 transition-transform shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UtensilsCrossed, { className: "w-7 h-7" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-neutral-900/65" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 group-hover:translate-x-0.5 transition-transform" })
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative z-10 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[15px] sm:text-base font-black text-neutral-950 tracking-tight leading-tight",
													children: "Cardápio"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-neutral-600 font-medium mt-1 leading-snug",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-[#FF6A00] font-extrabold font-mono-num tabular-nums",
															children: cardapioDraft.length
														}),
														" ",
														cardapioDraft.length === 1 ? "produto" : "produtos",
														" · Adicionar e editar"
													]
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void requestProtectedSection("entrega"),
										className: "group relative overflow-hidden bg-white/95 hover:bg-white border-2 border-[#FF6A00]/25 hover:border-[#FF6A00] rounded-3xl p-4 sm:p-5 text-left shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[#FF6A00]/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[148px] sm:min-h-[156px] cursor-pointer",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"aria-hidden": "true",
												className: "pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#FF6A00]/10 group-hover:bg-[#FF6A00]/16 transition-colors"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative z-10 flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6A00] via-[#F25C00] to-[#CC4100] text-white flex items-center justify-center shadow-md shadow-[#FF6A00]/35 ring-1 ring-black/5 group-hover:scale-105 transition-transform shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-7 h-7" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-neutral-900/65" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 group-hover:translate-x-0.5 transition-transform" })
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative z-10 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[15px] sm:text-base font-black text-neutral-950 tracking-tight leading-tight",
													children: "Entrega e Frete"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-neutral-600 font-medium mt-1 leading-snug truncate",
													children: lojaIsDeliveryOwnDriver ? `Própria · ${formatBRL(freteAtualHome.valor_inicial)} + ${formatBRL(freteAtualHome.valor_por_km)}/km` : lojaIsAguaGas ? "Entrega Própria · Água e Gás" : "Entrega do APP ativa"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => navigateToSection("clima"),
										className: "group relative overflow-hidden bg-white/95 hover:bg-white border-2 border-[#FF6A00]/25 hover:border-[#FF6A00] rounded-3xl p-4 sm:p-5 text-left shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[#FF6A00]/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[148px] sm:min-h-[156px] cursor-pointer",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"aria-hidden": "true",
												className: "pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#FF6A00]/10 group-hover:bg-[#FF6A00]/16 transition-colors"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative z-10 flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6A00] via-[#F25C00] to-[#CC4100] text-white flex items-center justify-center shadow-md shadow-[#FF6A00]/35 ring-1 ring-black/5 group-hover:scale-105 transition-transform shrink-0",
													children: realWeather ? renderRealWeatherIcon(realWeather.current.icon, "w-7 h-7") : loja.climaDeclarado === "MAU_TEMPO" || regionalWeather.totalMauTempoDrivers > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-7 h-7" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-7 h-7" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 group-hover:translate-x-0.5 transition-transform" })
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative z-10 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[15px] sm:text-base font-black text-neutral-950 tracking-tight leading-tight",
													children: "Clima Sincronizado"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-neutral-600 font-medium mt-1 leading-snug truncate",
													children: realWeather ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
															className: "text-[#FF6A00] font-extrabold font-mono-num tabular-nums",
															children: [realWeather.current.tempC, "°C"]
														}),
														" ",
														"· ",
														realWeather.current.conditionLabel
													] }) : loja.climaDeclarado ? formatClimaDeclaracaoLabel(loja.climaDeclarado) : "Ver previsão real"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void requestProtectedSection("horario"),
										className: "group relative overflow-hidden bg-white/95 hover:bg-white border-2 border-[#FF6A00]/25 hover:border-[#FF6A00] rounded-3xl p-4 sm:p-5 text-left shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[#FF6A00]/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[148px] sm:min-h-[156px] cursor-pointer",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"aria-hidden": "true",
												className: "pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#FF6A00]/10 group-hover:bg-[#FF6A00]/16 transition-colors"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative z-10 flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6A00] via-[#F25C00] to-[#CC4100] text-white flex items-center justify-center shadow-md shadow-[#FF6A00]/35 ring-1 ring-black/5 group-hover:scale-105 transition-transform shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-7 h-7" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-neutral-900/65" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 group-hover:translate-x-0.5 transition-transform" })
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative z-10 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[15px] sm:text-base font-black text-neutral-950 tracking-tight leading-tight",
													children: "Horário da Loja"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-neutral-600 font-medium mt-1 leading-snug truncate",
													children: lojaScheduleConfigured ? lojaWithinScheduleNow ? `${lojaTodayScheduleLabel} · No horário` : `${lojaTodayScheduleLabel} · Fora do horário` : "Configurar dias e horários"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void requestProtectedSection("minhas_lojas"),
										className: "group relative overflow-hidden bg-white/95 hover:bg-white border-2 border-[#FF6A00]/25 hover:border-[#FF6A00] rounded-3xl p-4 sm:p-5 text-left shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[#FF6A00]/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[148px] sm:min-h-[156px] cursor-pointer",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"aria-hidden": "true",
												className: "pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#FF6A00]/10 group-hover:bg-[#FF6A00]/16 transition-colors"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative z-10 flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6A00] via-[#F25C00] to-[#CC4100] text-white flex items-center justify-center shadow-md shadow-[#FF6A00]/35 ring-1 ring-black/5 group-hover:scale-105 transition-transform shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-7 h-7" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-neutral-900/65" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 group-hover:translate-x-0.5 transition-transform" })
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative z-10 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[15px] sm:text-base font-black text-neutral-950 tracking-tight leading-tight",
													children: "Minhas Lojas"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-neutral-600 font-medium mt-1 leading-snug",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-[#FF6A00] font-extrabold font-mono-num tabular-nums",
															children: myOwnerLojas.length
														}),
														" ",
														myOwnerLojas.length === 1 ? "loja cadastrada" : "lojas cadastradas",
														" ",
														"- Adicionar outra"
													]
												})]
											})
										]
									})
								]
							})
						]
					})]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#FFD6BA] shadow-2xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-sm sm:text-base font-extrabold text-neutral-900 truncate leading-tight",
								children: currentPageMeta[activeSection].title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] sm:text-xs text-neutral-500 truncate leading-tight mt-0.5",
								children: currentPageMeta[activeSection].subtitle
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [loja.ativa && (() => {
							const compactTotalMs = Math.max(6e4, inactivityDurationMin * 60 * 1e3);
							const compactRatio = Math.max(0, Math.min(1, inactivityRemainingMs / compactTotalMs));
							const compactAlert = inactivityRemainingMs <= Math.min(12e4, Math.round(compactTotalMs * .2));
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-inactivity-control": "true",
								title: inactivityTimerPaused ? `Contador pausado (${formatLojaCountdownMMSS(inactivityRemainingMs)})` : `Fecha por inatividade em ${formatLojaCountdownMMSS(inactivityRemainingMs)} (${inactivityDurationMin} min)`,
								className: `h-10 px-1.5 rounded-xl border inline-flex items-center gap-1.5 ${inactivityTimerPaused ? "bg-amber-50 border-amber-400 text-amber-800" : compactAlert ? "bg-red-50 border-red-400 text-red-700" : "bg-[#FFF8F3] border-[#FFD6BA] text-[#FF6A00]"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleTogglePauseInactivityTimer,
										"aria-label": inactivityTimerPaused ? "Retomar contador de inatividade" : "Pausar contador de inatividade",
										title: inactivityTimerPaused ? "Play" : "Pause",
										className: `w-7 h-7 rounded-lg flex items-center justify-center shrink-0 cursor-pointer border ${inactivityTimerPaused ? "bg-emerald-600 border-emerald-700 text-white" : "bg-white border-amber-400 text-amber-700 hover:bg-amber-50"}`,
										children: inactivityTimerPaused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleAdjustInactivityMinutes(-1),
										disabled: inactivityDurationMin <= 1,
										"aria-label": "Diminuir 1 minuto de inatividade",
										className: "w-7 h-7 rounded-lg bg-white hover:bg-[#FFF0E6] border border-[#FF6A00]/40 text-[#FF6A00] flex items-center justify-center shrink-0 disabled:opacity-40 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "w-3.5 h-3.5 stroke-[2.5]" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col items-center justify-center min-w-[52px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-num tabular-nums text-[11px] font-black leading-none flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3 shrink-0" }), formatLojaCountdownMMSS(inactivityRemainingMs)]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full h-1.5 mt-1 rounded-full bg-[#FFE2CC] overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `h-full w-full rounded-full origin-left transition-transform duration-200 ease-linear ${inactivityTimerPaused ? "bg-amber-500" : compactAlert ? "bg-red-600" : "bg-[#FF6A00]"}`,
												style: { transform: `scaleX(${compactRatio})` }
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleAdjustInactivityMinutes(1),
										disabled: inactivityDurationMin >= 120,
										"aria-label": "Aumentar 1 minuto de inatividade",
										className: "w-7 h-7 rounded-lg bg-white hover:bg-[#FFF0E6] border border-[#FF6A00]/40 text-[#FF6A00] flex items-center justify-center shrink-0 disabled:opacity-40 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5 stroke-[2.5]" })
									})
								]
							});
						})(), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busy,
							onClick: () => {
								if (loja.ativa) handlePauseLoja();
								else handleRequestOpenLoja();
							},
							className: `h-10 px-3 rounded-xl text-[11px] font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${loja.ativa ? "bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100" : "bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1]"}`,
							children: loja.ativa ? "Aberta · Pausar" : "Pausada · Abrir"
						})]
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-5xl mx-auto px-3.5 sm:px-6 pt-5 space-y-5 w-full overflow-x-clip",
				children: [!loja.ativa && activePauseReason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl px-4 py-3.5 bg-white border-2 border-red-500 text-red-700 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-bold shadow-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-extrabold text-red-700 leading-snug",
								children: activePauseReason
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-neutral-600 font-semibold mt-0.5",
								children: "Para abrir de novo, aperte em ABRIR LOJA."
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busy,
						onClick: handleRequestOpenLoja,
						className: "h-10 px-4 rounded-xl bg-gradient-to-r from-[#FF6A00] to-[#E64D00] hover:from-[#F25C00] hover:to-[#D94500] text-white text-xs font-black tracking-wide inline-flex items-center gap-1.5 shrink-0 shadow-sm shadow-[#FF6A00]/25 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ABRIR LOJA" })]
					})]
				}), activeSection === "entrega" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-5 shadow-2xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-11 h-11 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base sm:text-lg font-extrabold text-neutral-900",
									children: "Modo de Entrega da Loja"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-neutral-500 mt-0.5",
									children: "Escolha se deseja usar entregadores do aplicativo ou entregador próprio da loja."
								})] })]
							}),
							!lojaIsAguaGas && onUpdateLojaConfig ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: !podeTrocarEntregaAgora ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] px-4 py-3 flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-neutral-700",
										children: "Modo atual da loja:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-3 py-1 rounded-lg bg-[#FF6A00] text-white font-extrabold",
										children: loja.usaEntregadorProprio ? "Entrega PRÓPRIA" : "Entrega do APP"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white border-2 border-red-500 px-4 py-3 flex items-start gap-2.5 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-0.5",
										children: deliverySwitchCooldown.requiresAdmRelease ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold text-red-700",
											children: "Aguardando liberação do ADM"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-neutral-700 font-semibold leading-snug",
											children: [
												"O período de ",
												36,
												" horas já encerrou. Para trocar o modo de entrega novamente, peça liberação ao ADM."
											]
										})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-extrabold text-red-700",
											children: [
												"Troca travada por ",
												36,
												" horas"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-neutral-700 font-semibold leading-snug",
											children: [
												"O botão de troca está oculto durante a trava. Faltam",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-red-700 font-mono-num",
													children: deliverySwitchCooldown.remainingLabel
												}),
												" ",
												"(até ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-neutral-900",
													children: proximaTrocaEntregaTexto
												}),
												"). Após esse prazo, a troca só é liberada mediante pedido ao ADM."
											]
										})] })
									})]
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 p-1.5 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busy,
										onClick: () => handleQuickToggleDeliveryMode(false),
										className: `min-h-[44px] px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap inline-flex items-center justify-center gap-1.5 ${!loja.usaEntregadorProprio ? "bg-[#FF6A00] text-white shadow-sm cursor-default" : "text-neutral-700 hover:bg-white/80 cursor-pointer"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Entrega do APP" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busy,
										onClick: () => handleQuickToggleDeliveryMode(true),
										className: `min-h-[44px] px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap inline-flex items-center justify-center gap-1.5 ${loja.usaEntregadorProprio ? "bg-[#FF6A00] text-white shadow-sm cursor-default" : "text-neutral-700 hover:bg-white/80 cursor-pointer"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Entrega PRÓPRIA" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-[#FFF8F3] border border-[#FFB885] px-4 py-3 flex items-start gap-2.5 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-neutral-700 font-semibold leading-snug",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-[#CC5200]",
												children: "Aviso importante:"
											}),
											" ",
											"se você trocar o modo de entrega, o botão de troca fica travado por",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "text-[#FF6A00]",
												children: [36, " horas"]
											}),
											". Depois disso, só poderá trocar novamente com liberação do ADM.",
											!loja.usaEntregadorProprio && availableDrivers.length > 0 ? ` (${availableDrivers.length} entregador(es) online no raio agora.)` : ""
										]
									})]
								})] })
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl px-4 py-3 text-xs font-bold text-[#FF6A00]",
								children: lojaIsAguaGas ? "Água e Gás · Entrega Própria Obrigatória" : loja.usaEntregadorProprio ? "Entregador Próprio da Loja ativo" : "Entrega do APP ativa"
							}),
							deliverySwitchNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-amber-50 border border-amber-300 rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-xs font-bold text-amber-950",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: deliverySwitchNotice }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setDeliverySwitchNotice(null),
									className: "text-amber-800 hover:text-amber-950 font-extrabold px-2.5 py-1 rounded-lg bg-amber-100 shrink-0 cursor-pointer",
									children: "OK"
								})]
							})
						]
					}), lojaIsDeliveryOwnDriver && (() => {
						const freteAtual = getLojaFreteProprio(loja);
						const previewInicial = parseDecimalBr(configValorInicial);
						const previewKm = parseDecimalBr(configValorPorKm);
						const preview4Km = Number.isFinite(previewInicial) && previewInicial >= 0 && Number.isFinite(previewKm) && previewKm >= 0 ? previewInicial + 4 * previewKm : null;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#FFF0E6]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-extrabold text-[#FF6A00]",
										children: "Entrega PRÓPRIA ativa"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-bold text-neutral-700 font-mono-num tabular-nums",
										children: [
											"Frete: ",
											formatBRL(freteAtual.valor_inicial),
											" inicial +",
											" ",
											formatBRL(freteAtual.valor_por_km),
											" por km"
										]
									})]
								})
							}), onUpdateLojaConfig && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								noValidate: true,
								onSubmit: (e) => void handleSaveQuickOwnDeliveryFee(e),
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-bold text-neutral-700 mb-1.5",
											children: "Frete inicial (R$)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											name: "valor_inicial",
											inputMode: "decimal",
											placeholder: "Ex: 3,00",
											value: configValorInicial,
											onChange: (e) => setConfigValorInicial(e.target.value),
											className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFFDFB] text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-bold text-neutral-700 mb-1.5",
											children: "Valor por Km (R$)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											name: "valor_por_km",
											inputMode: "decimal",
											placeholder: "Ex: 1,50",
											value: configValorPorKm,
											onChange: (e) => setConfigValorPorKm(e.target.value),
											className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFFDFB] text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
										})] })]
									}),
									preview4Km !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF5EE] border border-[#FFD6BA] rounded-2xl px-4 py-3 text-xs text-neutral-800 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold",
											children: "Simulação para cliente a 4 km:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-sm font-mono-num tabular-nums text-[#FF6A00]",
											children: formatBRL(preview4Km)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: busy,
										className: "w-full sm:w-auto min-h-[44px] px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold shadow-sm shadow-[#FF6A00]/20 cursor-pointer disabled:opacity-50",
										children: "Salvar Frete"
									})
								]
							})]
						});
					})()]
				}) : activeSection === "clima" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-5 shadow-2xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-extrabold uppercase tracking-wider text-[#FF6A00]",
											children: "Previsão real · Ao vivo"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "text-base sm:text-lg font-extrabold text-neutral-900 flex items-center gap-1.5 mt-0.5 truncate",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: realWeather?.cityLabel || "Localização da loja"
											})]
										}),
										realWeather?.fetchedAtIso && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-neutral-500 mt-0.5",
											children: [
												"Atualizado em ",
												formatDateTime(realWeather.fetchedAtIso),
												" · Atualiza automaticamente a cada 30 min"
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: realWeatherLoading,
									onClick: () => void loadRealWeather(true),
									className: "min-h-[40px] px-3.5 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE2CC] border border-[#FFBE8F] text-[#CC4E00] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${realWeatherLoading ? "animate-spin" : ""}` }), realWeatherLoading ? "Atualizando..." : "Atualizar"]
								})]
							}),
							realWeatherOffline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5 rounded-2xl bg-amber-50 border border-amber-300 px-4 py-3 text-amber-900",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-4 h-4 text-amber-700 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs leading-snug",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-extrabold",
										children: "Sem conexão — mostrando última atualização"
									}), realWeatherError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-amber-800/90 mt-0.5",
										children: realWeatherError
									})]
								})]
							}),
							!realWeather && realWeatherLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-3 gap-3 animate-pulse",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 rounded-2xl bg-[#FFF5EE]" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 rounded-2xl bg-[#FFF5EE]" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 rounded-2xl bg-[#FFF5EE]" })
								]
							}) : !realWeather ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-5 text-center space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-7 h-7 text-[#FF6A00] mx-auto" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-extrabold text-neutral-900",
										children: "Não foi possível carregar a previsão agora"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-600",
										children: "Verifique sua internet e toque em tentar novamente. A tela continua operando normalmente."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void loadRealWeather(true),
										className: "min-h-[42px] px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer",
										children: "Tentar novamente"
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-gradient-to-br from-[#FF6A00] to-[#F25C00] text-white p-5 shadow-md shadow-[#FF6A00]/20",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-bold text-white/85",
												children: ["Agora em ", realWeather.cityLabel]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-baseline gap-2 mt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-4xl sm:text-5xl font-black font-mono-num tabular-nums leading-none",
													children: [realWeather.current.tempC, "°C"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs sm:text-sm font-bold text-white/90",
													children: [
														"Sensação ",
														realWeather.current.feelsLikeC,
														"°C"
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-extrabold text-white mt-1.5",
												children: realWeather.current.conditionLabel
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0",
											children: renderRealWeatherIcon(realWeather.current.icon, "w-9 h-9 sm:w-11 sm:h-11 text-white")
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 gap-2 sm:gap-3 mt-4 pt-4 border-t border-white/20",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-white/15 rounded-xl px-3 py-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1 text-[11px] font-semibold text-white/85",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Umidade" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-base sm:text-lg font-extrabold font-mono-num tabular-nums mt-0.5",
													children: [realWeather.current.humidityPct, "%"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-white/15 rounded-xl px-3 py-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1 text-[11px] font-semibold text-white/85",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wind, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vento" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-base sm:text-lg font-extrabold font-mono-num tabular-nums mt-0.5",
													children: [realWeather.current.windKmh, " km/h"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-white/15 rounded-xl px-3 py-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1 text-[11px] font-semibold text-white/85",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Chuva hoje" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-base sm:text-lg font-extrabold font-mono-num tabular-nums mt-0.5",
													children: [realWeather.rainOutlook.maxProbNext12hPct, "%"]
												})]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `rounded-2xl p-4 border flex items-start gap-3 ${realWeather.rainOutlook.severity === "storm" ? "bg-red-50 border-red-300 text-red-900" : realWeather.rainOutlook.severity === "rain" ? "bg-amber-50 border-amber-300 text-amber-950" : realWeather.rainOutlook.severity === "low" ? "bg-[#FFF8F3] border-[#FFD6BA] text-neutral-900" : "bg-emerald-50 border-emerald-200 text-emerald-950"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${realWeather.rainOutlook.severity === "storm" ? "bg-red-600 text-white" : realWeather.rainOutlook.severity === "rain" ? "bg-amber-500 text-white" : realWeather.rainOutlook.severity === "low" ? "bg-[#FF6A00] text-white" : "bg-emerald-600 text-white"}`,
										children: realWeather.rainOutlook.willRainToday ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thermometer, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs sm:text-sm font-extrabold leading-snug",
											children: realWeather.rainOutlook.headline
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs opacity-90 mt-1 leading-relaxed",
											children: realWeather.rainOutlook.advice
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs font-extrabold uppercase tracking-wider text-neutral-600",
										children: "Previsão de hoje e próximos dias"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "divide-y divide-[#FFE7D4] rounded-2xl border border-[#FFD6BA] bg-[#FFFDFB] overflow-hidden",
										children: realWeather.daily.map((day, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `flex items-center justify-between gap-3 px-4 py-3 ${idx === 0 ? "bg-[#FFF5EE]" : ""}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-9 h-9 rounded-xl bg-white border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
													children: renderRealWeatherIcon(day.icon, "w-5 h-5")
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs sm:text-sm font-extrabold text-neutral-900 leading-tight",
														children: day.dayLabel
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-neutral-600 truncate",
														children: day.conditionLabel
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 sm:gap-4 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `inline-flex items-center gap-1 text-xs font-bold font-mono-num tabular-nums ${day.rainProbabilityPct >= 45 ? "text-blue-700" : "text-neutral-500"}`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, { className: "w-3.5 h-3.5" }),
														day.rainProbabilityPct,
														"%"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-right font-mono-num tabular-nums text-xs sm:text-sm min-w-[66px]",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-extrabold text-[#FF6A00]",
															children: [day.tempMaxC, "°"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-neutral-400 mx-1",
															children: "/"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-semibold text-neutral-600",
															children: [day.tempMinC, "°"]
														})
													]
												})]
											})]
										}, day.dateIso))
									})]
								})
							] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-3xl p-5 sm:p-6 border space-y-4 shadow-2xs ${loja.climaDeclarado === "MAU_TEMPO" || regionalWeather.totalMauTempoDrivers > 0 ? "bg-red-50 border-red-300" : "bg-white border-[#FFD6BA]"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${loja.climaDeclarado === "MAU_TEMPO" || regionalWeather.totalMauTempoDrivers > 0 ? "bg-red-600 text-white" : "bg-[#FF6A00] text-white"}`,
									children: loja.climaDeclarado === "MAU_TEMPO" || regionalWeather.totalMauTempoDrivers > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-6 h-6" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-6 h-6" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base sm:text-lg font-extrabold text-neutral-900",
										children: "Clima Sincronizado na Região da Loja"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-600",
										children: loja.climaDeclarado ? `Marcação atual da loja: ${formatClimaDeclaracaoLabel(loja.climaDeclarado)}` : "Nenhuma marcação de clima registrada no momento."
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-neutral-500 font-semibold",
											children: "Entregadores · Mau tempo"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xl font-extrabold text-red-700 font-mono-num tabular-nums mt-1",
											children: regionalWeather.totalMauTempoDrivers
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-neutral-500 font-semibold",
											children: "Entregadores · Tempo bom"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xl font-extrabold text-emerald-700 font-mono-num tabular-nums mt-1",
											children: regionalWeather.totalTempoBomDrivers
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-neutral-500 font-semibold",
											children: "Lojas · Mau tempo"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xl font-extrabold text-neutral-900 font-mono-num tabular-nums mt-1",
											children: regionalWeather.totalMauTempoLojas
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-neutral-500 font-semibold",
											children: "Lojas · Tempo bom"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xl font-extrabold text-neutral-900 font-mono-num tabular-nums mt-1",
											children: regionalWeather.totalTempoBomLojas
										})]
									})
								]
							}),
							loja.ativa ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: busy,
								onClick: () => {
									setSelectedStoreClima("");
									setOpenStoreWeatherModal(true);
								},
								className: "w-full sm:w-auto min-h-[44px] py-2 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold shadow-sm shadow-[#FF6A00]/20 cursor-pointer",
								children: "Atualizar Clima da Loja"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-neutral-600 bg-[#FFF5EE] border border-[#FFD6BA] rounded-xl px-3.5 py-2.5",
								children: "Abra a loja para atualizar a marcação de clima sincronizado da região."
							})
						]
					})]
				}) : activeSection === "horario" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
					onSubmit: handleSaveHorariosSemana,
					className: "space-y-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-5 shadow-2xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-11 h-11 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base sm:text-lg font-extrabold text-neutral-900",
										children: "Horário de Funcionamento"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-600 mt-0.5",
										children: "Edite o horário de abrir e fechar de cada dia da semana. Fora desse horário, a loja fecha automaticamente."
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										const seg = horariosDraft["1"];
										setHorariosDraft({
											"0": { ...seg },
											"1": { ...seg },
											"2": { ...seg },
											"3": { ...seg },
											"4": { ...seg },
											"5": { ...seg },
											"6": { ...seg }
										});
									},
									className: "h-9 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold cursor-pointer transition-colors",
									children: "Copiar Segunda para todos"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2.5",
								children: LOJA_DIAS_SEMANA_LIST.map((dia) => {
									const cfg = horariosDraft[dia.key];
									const isToday = String(new Date(scheduleClockNowMs).getDay()) === dia.key;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `rounded-2xl border p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${cfg.ativo ? isToday ? "bg-[#FFF8F3] border-[#FF6A00]/60" : "bg-white border-[#FFD6BA]" : "bg-neutral-50 border-neutral-200"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between sm:justify-start gap-3 min-w-[180px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-sm font-extrabold text-neutral-900 flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: dia.label }), isToday && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-[#FF6A00] text-white",
													children: "Hoje"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-neutral-500",
												children: cfg.ativo ? `${cfg.abre} às ${cfg.fecha}` : "Fechada neste dia"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setHorariosDraft((prev) => ({
													...prev,
													[dia.key]: {
														...prev[dia.key],
														ativo: !prev[dia.key].ativo
													}
												})),
												className: `h-9 px-3 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer shrink-0 ${cfg.ativo ? "bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700" : "bg-white border-neutral-300 text-neutral-600 hover:bg-neutral-100"}`,
												children: cfg.ativo ? "Abre" : "Fechado"
											})]
										}), cfg.ativo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex flex-col gap-1 text-[11px] font-bold text-neutral-600",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Abre às" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "time",
													required: true,
													value: cfg.abre,
													onChange: (ev) => {
														const val = ev.target.value;
														setHorariosDraft((prev) => ({
															...prev,
															[dia.key]: {
																...prev[dia.key],
																abre: val
															}
														}));
													},
													className: "h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-extrabold text-neutral-900 font-mono-num focus:outline-none focus:border-[#FF6A00]"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex flex-col gap-1 text-[11px] font-bold text-neutral-600",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fecha às" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "time",
													required: true,
													value: cfg.fecha,
													onChange: (ev) => {
														const val = ev.target.value;
														setHorariosDraft((prev) => ({
															...prev,
															[dia.key]: {
																...prev[dia.key],
																fecha: val
															}
														}));
													},
													className: "h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-extrabold text-neutral-900 font-mono-num focus:outline-none focus:border-[#FF6A00]"
												})]
											})]
										})]
									}, dia.key);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 text-xs text-neutral-700 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-extrabold text-[#FF6A00]",
										children: "Como funciona o controle automático:"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "• Fora do horário cadastrado acima, a loja fecha automaticamente." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"• Se quiser abrir fora do horário normal, basta apertar ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "ABRIR LOJA" }),
										" e confirmar o aviso."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"• O cronômetro de inatividade (",
										inactivityDurationMin,
										" min, ajustável com − e +) continua valendo sempre que a loja estiver aberta."
									] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-end gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => navigateToSection("home"),
									className: "h-11 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-extrabold cursor-pointer",
									children: "Voltar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: busy || horariosSaving || !onUpdateLojaConfig,
									className: "h-11 px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold shadow-sm shadow-[#FF6A00]/20 disabled:opacity-50 inline-flex items-center gap-2 cursor-pointer",
									children: [horariosSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Salvar Horário da Loja" })]
								})]
							})
						]
					})
				}) : activeSection === "minhas_lojas" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-extrabold uppercase tracking-wider text-[#FF6A00]",
										children: "Rede de Lojas por Cidade"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "text-base sm:text-lg font-extrabold text-neutral-900",
										children: [
											"Minhas Lojas (",
											myOwnerLojas.length,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-600 mt-0.5",
										children: "Cada loja funciona exclusivamente na sua cidade, com cardápio, pedidos, financeiro e status aberta/fechada totalmente separados."
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleOpenAddBranchForm,
									className: "min-h-[44px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm shadow-[#FF6A00]/20 cursor-pointer transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 shrink-0" }), addBranchOpen ? "Fechar formulário" : "Adicionar nova loja"]
								})]
							}),
							addBranchOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: (e) => void handleCreateNewBranch(e),
								className: "rounded-3xl bg-white border-2 border-[#FFBE8F] overflow-hidden shadow-md",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-gradient-to-r from-[#FF6A00] to-[#FF8533] px-5 py-4 flex items-center justify-between gap-3 text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-10 h-10 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-5 h-5 text-white" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm sm:text-base font-extrabold leading-tight",
												children: "Cadastrar Nova Loja"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] sm:text-xs text-white/90 truncate",
												children: "Preencha os dados, marque o alfinete exato no mapa e comece a vender."
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setAddBranchOpen(false),
										"aria-label": "Fechar cadastro de nova loja",
										className: "w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 sm:p-6 space-y-6 bg-[#FFFDFB]",
									children: [
										branchError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-bold text-red-700 flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: branchError })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 pb-2 border-b border-[#FFE5D4]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "w-6 h-6 rounded-full bg-[#FF6A00] text-white text-xs font-black flex items-center justify-center shrink-0",
														children: "1"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
														className: "text-xs sm:text-sm font-extrabold text-neutral-900",
														children: "Identidade e Dados da Loja"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-neutral-500",
														children: "Nome comercial, logo opcional, categoria e contato da nova unidade."
													})] })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-4 p-3.5 rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-16 h-16 rounded-2xl bg-white border-2 border-[#FFD6BA] overflow-hidden flex items-center justify-center shrink-0 shadow-2xs",
														children: isSafeImageSrc(branchForm.imagemUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: branchForm.imagemUrl,
															alt: "Prévia da logo",
															className: "w-full h-full object-cover"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-7 h-7 text-[#FF6A00]/60" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex-1 min-w-[180px] space-y-1.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs font-extrabold text-neutral-900",
																children: "Logo ou foto da fachada (opcional)"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] text-neutral-500",
																children: "Destaca sua nova loja na vitrine para os clientes da região."
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																	className: "inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFBE8F] text-[#FF6A00] text-xs font-extrabold cursor-pointer transition-colors",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3.5 h-3.5" }),
																		branchLogoBusy ? "Processando..." : branchForm.imagemUrl ? "Trocar logo" : "Enviar logo",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																			type: "file",
																			accept: "image/*",
																			disabled: branchLogoBusy,
																			onChange: (e) => {
																				handleBranchLogoUpload(e.target.files?.[0]);
																				e.target.value = "";
																			},
																			className: "hidden"
																		})
																	]
																}), branchForm.imagemUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => setBranchForm((f) => ({
																		...f,
																		imagemUrl: ""
																	})),
																	className: "h-9 px-3 rounded-xl text-[11px] font-bold text-neutral-600 hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors",
																	children: "Remover"
																})]
															})
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-1 sm:grid-cols-2 gap-3.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "block text-[11px] font-extrabold text-neutral-700 mb-1",
															children: "Nome da nova loja *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															required: true,
															value: branchForm.nome,
															onChange: (e) => setBranchForm((f) => ({
																...f,
																nome: e.target.value
															})),
															placeholder: "Ex: Pizzaria Central - Unidade 2",
															className: "w-full h-11 px-3.5 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-semibold text-neutral-900"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "block text-[11px] font-extrabold text-neutral-700 mb-1",
															children: "Categoria *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
															value: branchForm.categoria,
															onChange: (e) => {
																const nextCat = e.target.value;
																setBranchForm((f) => ({
																	...f,
																	categoria: nextCat,
																	usaEntregadorProprio: isAguaEGasCategory(nextCat) ? true : f.usaEntregadorProprio
																}));
															},
															className: "w-full h-11 px-3.5 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-bold text-neutral-800",
															children: STORE_CATEGORY_PRESETS.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																value: cat,
																children: cat
															}, cat))
														})] }),
														branchForm.categoria === "Outro" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "sm:col-span-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "block text-[11px] font-extrabold text-neutral-700 mb-1",
																children: "Qual o segmento da loja? *"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "text",
																required: true,
																value: branchForm.categoriaOutro,
																onChange: (e) => setBranchForm((f) => ({
																	...f,
																	categoriaOutro: e.target.value
																})),
																placeholder: "Ex: Floricultura, Pet Shop, Papelaria...",
																className: "w-full h-11 px-3.5 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-medium"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "block text-[11px] font-extrabold text-neutral-700 mb-1",
															children: "Telefone / WhatsApp *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "tel",
															required: true,
															value: branchForm.telefone,
															onChange: (e) => setBranchForm((f) => ({
																...f,
																telefone: e.target.value
															})),
															placeholder: "(28) 99999-0000",
															className: "w-full h-11 px-3.5 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-medium"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "block text-[11px] font-extrabold text-neutral-700 mb-1",
															children: "Tempo médio de preparo/entrega"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
															value: branchForm.tempoEntrega,
															onChange: (e) => setBranchForm((f) => ({
																...f,
																tempoEntrega: e.target.value
															})),
															className: "w-full h-11 px-3.5 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-bold text-neutral-800",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																	value: "15-25 min",
																	children: "15-25 min"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																	value: "25-35 min",
																	children: "25-35 min"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																	value: "30-45 min",
																	children: "30-45 min"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																	value: "45-60 min",
																	children: "45-60 min"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																	value: "60-80 min",
																	children: "60-80 min"
																})
															]
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "sm:col-span-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "block text-[11px] font-extrabold text-neutral-700 mb-1",
																children: "Chave PIX para repasses desta loja (opcional)"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "text",
																value: branchForm.chavePix,
																onChange: (e) => setBranchForm((f) => ({
																	...f,
																	chavePix: e.target.value
																})),
																placeholder: "CPF, CNPJ, telefone, e-mail ou chave aleatória",
																className: "w-full h-11 px-3.5 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-mono-num"
															})]
														})
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#FFE5D4]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "w-6 h-6 rounded-full bg-[#FF6A00] text-white text-xs font-black flex items-center justify-center shrink-0",
															children: "2"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
															className: "text-xs sm:text-sm font-extrabold text-neutral-900",
															children: "Endereço e Localização Exata no Mapa"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-neutral-500",
															children: "Busque pelo CEP ou endereço e posicione o alfinete na porta da nova loja."
														})] })]
													}), branchPinConfirmed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-extrabold",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 shrink-0" }), "Ponto confirmado no mapa"]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-1 sm:grid-cols-12 gap-3",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "sm:col-span-6",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "block text-[11px] font-extrabold text-neutral-700 mb-1",
																children: "Cidade *"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "text",
																required: true,
																value: branchForm.cidade,
																onChange: (e) => setBranchForm((f) => ({
																	...f,
																	cidade: e.target.value
																})),
																placeholder: "Ex: Ibatiba",
																className: "w-full h-11 px-3.5 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-medium"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "sm:col-span-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "block text-[11px] font-extrabold text-neutral-700 mb-1",
																children: "UF *"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "text",
																maxLength: 2,
																value: branchForm.estado,
																onChange: (e) => setBranchForm((f) => ({
																	...f,
																	estado: e.target.value.toUpperCase()
																})),
																placeholder: "ES",
																className: "w-full h-11 px-3 rounded-xl bg-white border border-[#FFD6BA] focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 focus:outline-none text-xs sm:text-sm font-bold uppercase text-center"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "sm:col-span-4 flex items-end",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																disabled: branchGeoBusy,
																onClick: () => void handleLocateBranchOnMap(),
																className: "w-full h-11 px-3.5 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFBE8F] text-[#CC4E00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 transition-colors",
																children: [branchGeoBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 shrink-0" }), branchGeoBusy ? "Buscando..." : "Localizar no Mapa"]
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "sm:col-span-12",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CepAddressInput, {
																label: "CEP e endereço completo da loja *",
																required: true,
																value: branchForm.endereco,
																onChange: (val) => setBranchForm((f) => ({
																	...f,
																	endereco: val
																})),
																onCepResolved: (r) => {
																	setBranchForm((f) => ({
																		...f,
																		cidade: r.cidade || f.cidade,
																		estado: r.uf || f.estado
																	}));
																	if (typeof r.lat === "number" && typeof r.lng === "number" && isValidNonZeroCoords(r.lat, r.lng)) {
																		setBranchPinCoords({
																			lat: r.lat,
																			lng: r.lng
																		});
																		setBranchPinConfirmed(true);
																		setBranchPinSource("cep");
																		setBranchGeoHint("CEP localizado no mapa! Se precisar, arraste o alfinete até o ponto exato da fachada.");
																	}
																},
																onLocationResolved: ({ lat, lng, source }) => {
																	if (!isValidNonZeroCoords(lat, lng)) return;
																	setBranchPinCoords({
																		lat,
																		lng
																	});
																	setBranchPinConfirmed(true);
																	setBranchPinSource(source);
																	setBranchError(null);
																	setBranchGeoHint("Endereço marcado no mapa! Ajuste o alfinete se necessário.");
																},
																placeholder: "Rua, número, bairro e cidade"
															})
														})
													]
												}),
												branchGeoHint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-[11px] font-bold text-emerald-800 flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: branchGeoHint })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "rounded-2xl border-2 border-[#FFD6BA] bg-white p-3.5 sm:p-4 shadow-2xs",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddressPinMap, {
														value: branchPinCoords,
														pinLabel: branchForm.nome.trim() || "Nova loja aqui",
														title: "Marque o local exato da nova loja com o alfinete",
														helperText: "Digite o CEP, clique em Localizar no Mapa, use o GPS ou toque/arraste o alfinete até a porta exata da loja.",
														requireRealLocation: true,
														realLocationObtained: branchPinConfirmed,
														locationSource: branchPinSource,
														onRealLocationObtained: (coords) => {
															setBranchPinCoords(coords);
															setBranchPinConfirmed(true);
															setBranchPinSource("gps");
															setBranchError(null);
															setBranchGeoHint("Localização obtida pelo GPS! Arraste o alfinete se quiser fazer um ajuste fino.");
														},
														onManualPinChange: (coords) => {
															setBranchPinCoords(coords);
															setBranchPinConfirmed(true);
															setBranchPinSource("pin");
															setBranchError(null);
															setBranchGeoHint("Alfinete posicionado manualmente no ponto exato da nova loja.");
														},
														onChange: (coords) => {
															setBranchPinCoords(coords);
														}
													})
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 pb-2 border-b border-[#FFE5D4]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-6 h-6 rounded-full bg-[#FF6A00] text-white text-xs font-black flex items-center justify-center shrink-0",
													children: "3"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "text-xs sm:text-sm font-extrabold text-neutral-900",
													children: "Operação e Logística de Entrega"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-neutral-500",
													children: "Escolha como os pedidos desta nova loja serão entregues (pode ajustar depois)."
												})] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: isAguaEGasCategory(branchForm.categoria),
													onClick: () => setBranchForm((f) => ({
														...f,
														usaEntregadorProprio: false
													})),
													className: `text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer disabled:opacity-50 ${!branchForm.usaEntregadorProprio && !isAguaEGasCategory(branchForm.categoria) ? "bg-[#FFF5EE] border-[#FF6A00] shadow-xs" : "bg-white border-[#FFD6BA] hover:bg-[#FFF8F3]"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-xs font-extrabold text-neutral-900 inline-flex items-center gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4 text-[#FF6A00]" }), "Entregadores do App"]
														}), !branchForm.usaEntregadorProprio && !isAguaEGasCategory(branchForm.categoria) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#FF6A00] shrink-0" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-neutral-600 mt-1",
														children: "Rede de entregadores parceiros disponíveis na cidade da loja."
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setBranchForm((f) => ({
														...f,
														usaEntregadorProprio: true
													})),
													className: `text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${branchForm.usaEntregadorProprio || isAguaEGasCategory(branchForm.categoria) ? "bg-[#FFF5EE] border-[#FF6A00] shadow-xs" : "bg-white border-[#FFD6BA] hover:bg-[#FFF8F3]"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-xs font-extrabold text-neutral-900 inline-flex items-center gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4 text-[#FF6A00]" }), "Entregador Próprio"]
														}), (branchForm.usaEntregadorProprio || isAguaEGasCategory(branchForm.categoria)) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#FF6A00] shrink-0" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-neutral-600 mt-1",
														children: isAguaEGasCategory(branchForm.categoria) ? "Obrigatório para Água e Gás — entrega pela sua equipe." : "Você usa seus próprios entregadores e configura seu frete."
													})]
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#FFE5D4]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-neutral-500",
												children: "A nova loja já nasce vinculada à sua conta e pronta para cadastrar cardápio."
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setAddBranchOpen(false),
													className: "h-11 px-4 rounded-xl border border-[#FFD6BA] bg-white text-xs font-bold text-neutral-700 hover:bg-[#FFF5EE] cursor-pointer",
													children: "Cancelar"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "submit",
													disabled: branchSaving,
													className: "h-11 px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 cursor-pointer disabled:opacity-50 transition-all",
													children: branchSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), "Salvando nova loja..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), "Salvar Nova Loja"] })
												})]
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2.5",
								children: myOwnerLojas.map((item) => {
									const isCurrent = item.id === loja.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `rounded-2xl p-4 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${isCurrent ? "bg-[#FFF5EE] border-[#FF6A00]" : "bg-white border-[#FFD6BA] hover:border-[#FFBE8F]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-12 h-12 rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] overflow-hidden flex items-center justify-center shrink-0",
												children: isSafeImageSrc(item.imagemUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: item.imagemUrl,
													alt: item.nome,
													className: "w-full h-full object-cover"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-5 h-5 text-[#FF6A00]" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 space-y-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-sm sm:text-base font-extrabold text-neutral-900 truncate",
																children: item.nome
															}),
															isCurrent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "px-2 py-0.5 rounded-lg bg-[#FF6A00] text-white text-[10px] font-extrabold uppercase",
																children: "Loja atual"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: `px-2 py-0.5 rounded-lg text-[10px] font-extrabold ${item.ativa ? "bg-emerald-100 text-emerald-800" : "bg-neutral-100 text-neutral-600"}`,
																children: item.ativa ? "Aberta" : "Fechada"
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs text-neutral-600 flex flex-wrap items-center gap-x-3 gap-y-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1 font-bold text-[#CC4E00]",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 shrink-0" }),
																	item.cidade || "Cidade não informada",
																	item.estado ? ` - ${item.estado}` : ""
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.categoria }),
															item.telefone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3 h-3 shrink-0" }), item.telefone]
															})
														]
													}),
													item.endereco && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-neutral-500 truncate",
														children: item.endereco
													})
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "shrink-0",
											children: isCurrent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => navigateToSection("home"),
												className: "w-full sm:w-auto h-10 px-4 rounded-xl bg-white border border-[#FF6A00] text-[#FF6A00] text-xs font-extrabold cursor-pointer",
												children: "Abrir painel"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleRequestSwitchLoja(item),
												className: "w-full sm:w-auto h-10 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, { className: "w-3.5 h-3.5" }), "Entrar nesta loja"]
											})
										})]
									}, item.id);
								})
							})
						]
					})
				}) : activeSection === "perfil" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-gradient-to-r from-[#FFF5EE] to-white border-2 border-[#FFBE8F] rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-11 h-11 rounded-2xl bg-[#FF6A00] text-white flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm font-extrabold text-neutral-900",
										children: [
											"Minhas Lojas (",
											myOwnerLojas.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-600",
										children: "Tem loja em outra cidade? Adicione e troque por aqui com pedidos separados."
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setAddBranchOpen(true);
									navigateToSection("minhas_lojas");
								},
								className: "min-h-[42px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 shrink-0" }), "Adicionar outra loja"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 border-b border-[#FFF0E6] pb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0 overflow-hidden",
										children: isSafeImageSrc(loja.imagemUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: loja.imagemUrl,
											alt: `Logo ${loja.nome}`,
											className: "w-full h-full object-cover"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-6 h-6" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "text-lg font-extrabold text-neutral-900",
										children: ["Perfil da Loja · ", loja.nome]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-neutral-500",
										children: [
											loja.categoria,
											loja.categoria === "Outro" && loja.categoriaOutro ? ` (${loja.categoriaOutro})` : "",
											" ",
											"· ",
											loja.endereco
										]
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-3 py-1 rounded-xl text-xs font-extrabold ${loja.ativa ? "bg-emerald-600 text-white" : "bg-neutral-600 text-white"}`,
									children: loja.ativa ? "ABERTA" : "PAUSADA"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-neutral-500 block",
											children: "CPF / CNPJ"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "font-mono-num text-neutral-900",
											children: loja.documento || "Não informado"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3 space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-neutral-500 block",
												children: "E-mail"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-neutral-900 break-all block",
												children: loja.email || "Não informado"
											}),
											isProtectedAdminEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1 flex items-center gap-1 mt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
													className: "w-3 h-3 shrink-0",
													"aria-hidden": "true"
												}), "Conta administrativa: e-mail não pode ser alterado por aqui."]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-neutral-500 block",
											children: "Chave PIX"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "font-mono-num text-[#FF6A00]",
											children: loja.chavePix || "Não informada"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-neutral-500 block",
											children: "Tempo médio"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-neutral-900",
											children: loja.tempoEntrega
										})]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							ref: storeAddressSectionRef,
							className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 border-b border-[#FFF0E6] pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-extrabold text-neutral-900",
										children: "Endereço e Localização da Loja no Mapa"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-500",
										children: "Atualize o endereço e espete o alfinete no ponto exato da sua loja se cair em local diferente."
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CepAddressInput, {
									label: "Endereço completo da loja *",
									required: true,
									value: storeAddressDraft,
									onChange: (nextVal) => {
										setStoreAddressDraft(nextVal);
										setStorePinTouchedAfterEdit(false);
										if (storeAddressFeedback) setStoreAddressFeedback(null);
									},
									onLocationResolved: ({ lat, lng, source }) => {
										if (!isValidNonZeroCoords(lat, lng)) return;
										setStorePinCoords({
											lat,
											lng
										});
										setStorePinConfirmed(true);
										setStorePinSource(source);
										setStorePinTouchedAfterEdit(true);
										setStoreAddressFeedback(null);
									},
									headerRight: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: storeGeoBusy || !storeAddressDraft.trim(),
										onClick: () => void handleLocateStoreProfileOnMap(),
										className: "h-8 px-2.5 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFBE8F] text-[#CC4E00] text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50 transition-colors",
										children: [storeGeoBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 shrink-0" }), storeGeoBusy ? "Localizando..." : "Localizar no Mapa"]
									}),
									placeholder: "Rua, número, bairro e cidade"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddressPinMap, {
									value: storePinCoords,
									pinLabel: "Sua loja aqui",
									title: "Localização exata da loja no mapa",
									helperText: "Se o endereço cair em local diferente, toque no mapa ou arraste o alfinete até a porta da sua loja.",
									realLocationObtained: storePinConfirmed,
									locationSource: storePinSource,
									onRealLocationObtained: (coords) => {
										setStorePinCoords(coords);
										setStorePinConfirmed(true);
										setStorePinSource("gps");
										setStorePinTouchedAfterEdit(true);
										setStoreAddressFeedback(null);
									},
									onManualPinChange: (coords) => {
										setStorePinCoords(coords);
										setStorePinConfirmed(true);
										setStorePinSource("pin");
										setStorePinTouchedAfterEdit(true);
										setStoreAddressFeedback(null);
									},
									onChange: (coords) => {
										setStorePinCoords(coords);
										setStorePinTouchedAfterEdit(true);
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-semibold text-neutral-500 font-mono-num",
									children: [
										"Coordenadas da loja usadas na rota de entrega: ",
										storePinCoords.lat.toFixed(5),
										",",
										" ",
										storePinCoords.lng.toFixed(5)
									]
								}),
								storeAddressFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `text-xs font-bold px-3 py-2 rounded-xl border ${storeAddressFeedback.type === "ok" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-700"}`,
									children: storeAddressFeedback.text
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: busy || storeAddressSaving || !onUpdateLojaConfig || !storeAddressDraft.trim(),
									onClick: () => void handleSaveStoreAddress(),
									className: "w-full sm:w-auto h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), storeAddressSaving ? "Salvando localização..." : "Salvar Endereço e Localização da Loja"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 space-y-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 border-b border-[#FFF0E6] pb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-5 h-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-base font-extrabold text-neutral-900",
											children: "Logo da Loja"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-500",
											children: "Envie ou atualize a imagem da sua loja. Você poderá cortar e ajustar antes de salvar."
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row items-center gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-24 h-24 rounded-2xl border-2 border-[#FFD6BA] bg-[#FFF8F3] overflow-hidden flex items-center justify-center shrink-0 shadow-xs",
											children: isSafeImageSrc(logoDraft) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: logoDraft,
												alt: `Prévia logo ${loja.nome}`,
												className: "w-full h-full object-cover"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-9 h-9 text-[#FF6A00]" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 w-full space-y-2.5",
											children: [isNativeCameraAvailable() ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: logoValidating || logoSaving,
												onClick: async () => {
													try {
														const dataUrl = await captureNativePhoto({
															source: "prompt",
															direction: "rear",
															maxWidth: 720
														});
														if (dataUrl) await validateAndStageStoreLogo(dataUrl);
													} catch (err) {
														setLogoFeedback({
															type: "err",
															text: err instanceof Error ? err.message : "Não foi possível abrir a câmera ou galeria."
														});
													}
												},
												className: "w-full h-10 px-3.5 rounded-xl border-2 border-dashed border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-60",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tirar foto ou escolher e cortar logo" })]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "w-full h-10 px-3.5 rounded-xl border-2 border-dashed border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-4 h-4 shrink-0" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Escolher e cortar nova logo (PNG, JPG ou WEBP)" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "file",
														disabled: logoValidating || logoSaving,
														accept: "image/png,image/jpeg,image/webp",
														onChange: (e) => void handleSelectStoreLogoFile(e),
														className: "hidden"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: busy || logoSaving || logoValidating || !onUpdateLojaConfig || !logoDraft.trim() || logoDraft.trim() === (loja.imagemUrl || "").trim(),
												onClick: () => void handleSaveStoreLogo(),
												className: "w-full h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), logoSaving ? "Salvando logo..." : "Salvar Nova Logo"]
											})]
										})]
									}),
									logoFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-xs font-bold px-3 py-2.5 rounded-xl border leading-relaxed ${logoFeedback.type === "ok" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-300 text-red-700"}`,
										children: logoFeedback.text
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: (e) => void handleChangeStorePassword(e),
								className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 space-y-3.5 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 border-b border-[#FFF0E6] pb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-5 h-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-base font-extrabold text-neutral-900",
											children: "Trocar Senha de Acesso"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-500",
											children: "Altere sua senha de login do painel da loja com segurança."
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-bold text-[#FF6A00] mb-1",
											children: "Senha Atual"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
											required: true,
											value: pwdCurrent,
											onChange: (e) => setPwdCurrent(e.target.value),
											placeholder: "Digite sua senha atual",
											className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold text-[#FF6A00] mb-1",
												children: "Nova Senha"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
												required: true,
												minLength: 8,
												value: pwdNew,
												onChange: (e) => setPwdNew(e.target.value),
												placeholder: "Mín. 8 chars (letras e números)",
												className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold text-[#FF6A00] mb-1",
												children: "Confirmar Nova Senha"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
												required: true,
												minLength: 8,
												value: pwdConfirm,
												onChange: (e) => setPwdConfirm(e.target.value),
												placeholder: "Repita a nova senha",
												className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
											})] })]
										})]
									}),
									pwdFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-xs font-bold px-3 py-2 rounded-xl border ${pwdFeedback.type === "ok" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-700"}`,
										children: pwdFeedback.text
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: pwdSaving || busy,
										className: "w-full h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" }), pwdSaving ? "Atualizando senha..." : "Atualizar Senha"]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 border-b border-[#FFF0E6] pb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "text-base font-extrabold text-neutral-900",
											children: [
												"PIN de Proteção da Loja (",
												loja.nome,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-500",
											children: "Protege Cardápio, Entrega e Frete, Horário da Loja, Perfil da Loja e Minhas Lojas. As abas Pedidos e Clima Sincronizado permanecem sempre liberadas."
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-2.5 py-1 rounded-xl text-[11px] font-extrabold shrink-0 ${hasStorePanelPin ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`,
									children: hasStorePanelPin ? "PIN ativo nesta loja" : "PIN ainda não criado"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-neutral-600 leading-relaxed",
									children: hasStorePanelPin ? "Para trocar o PIN desta loja, será solicitado o PIN atual de 4 dígitos antes de definir o novo. Após 3 erros seguidos, o acesso bloqueia por 5 minutos." : "Crie agora o PIN de 4 dígitos desta loja para proteger as configurações administrativas."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void handleOpenChangeStorePinModal(),
									className: "w-full sm:w-auto min-h-[44px] px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-xs shrink-0 cursor-pointer transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 shrink-0" }), hasStorePanelPin ? "Trocar PIN da Loja" : "Criar PIN da Loja"]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSaveLojaPesoConfig,
							className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 border-b border-[#FFF0E6] pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "w-5 h-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-base font-extrabold text-neutral-900",
											children: "Categoria, Limite de Peso & Tipo de Entregador"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-500",
											children: "Regras automáticas aplicadas no carrinho e no servidor do BTMFood."
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs font-extrabold px-3 py-1 rounded-xl ${configUsesCustomOwnDelivery ? "bg-emerald-100 text-emerald-800" : !isSupermercadoCategory(configCategoria, weightRestrictedCats) ? "bg-neutral-100 text-neutral-700" : configProprio ? "bg-emerald-100 text-emerald-800" : "bg-[#FFF0E6] text-[#FF6A00]"}`,
										children: configIsAguaGas ? "Água e Gás · Entrega própria" : configIsDelivery && configProprio ? "Delivery · Entrega própria" : !isSupermercadoCategory(configCategoria, weightRestrictedCats) ? "Sem limite de peso" : configProprio ? configLimitePeso.trim() ? `Entregador próprio · Limite ${configLimitePeso} kg` : "Entregador próprio · Sem limite" : `Entregador BTMFood · Limite ${maxSupermarketKg} kg`
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-[#FF6A00] mb-1",
										children: "Categoria do Estabelecimento"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: configCategoria,
										onChange: (e) => {
											const nextCat = e.target.value;
											setConfigCategoria(nextCat);
											if (isAguaEGasCategory(nextCat)) setConfigProprio(true);
										},
										className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm font-medium focus:outline-none focus:border-[#FF6A00]",
										children: STORE_CATEGORY_PRESETS.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: cat,
											children: cat
										}, cat))
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-xs font-bold text-[#FF6A00] mb-1",
										children: [
											"Modelo de Entregador Padrão",
											" ",
											!configIsAguaGas ? `(trava de 36h após trocar)` : ""
										]
									}), configIsAguaGas ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "min-h-[44px] py-2 px-3 rounded-xl border-2 border-emerald-500 bg-emerald-50 text-emerald-900 text-xs font-extrabold flex items-center justify-center text-center",
										children: "Entrega Própria Obrigatória (Sem entregador do app)"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2",
										children: !podeTrocarEntregaAgora ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl bg-red-50 border border-red-300 px-3 py-2.5 space-y-1 text-[11px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-neutral-700",
													children: "Modo ativo:"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-extrabold text-neutral-900",
													children: loja.usaEntregadorProprio ? "Entrega PRÓPRIA" : "Entrega do APP"
												})]
											}), deliverySwitchCooldown.requiresAdmRelease ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-bold text-red-700",
												children: [
													"Período de ",
													36,
													"h encerrado. Peça liberação ao ADM para trocar novamente."
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-bold text-red-700",
												children: [
													"Troca travada por ",
													36,
													"h · Faltam",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-num",
														children: deliverySwitchCooldown.remainingLabel
													}),
													" ",
													"(até ",
													proximaTrocaEntregaTexto,
													"). Após esse prazo, só com liberação do ADM."
												]
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setConfigProprio(false),
												className: `min-h-[44px] py-1.5 px-2.5 rounded-xl border text-xs font-extrabold leading-tight text-center transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer ${!configProprio ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA]"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Entrega do APP" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setConfigProprio(true),
												className: `min-h-[44px] py-1.5 px-2.5 rounded-xl border text-xs font-extrabold leading-tight text-center transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer ${configProprio ? "bg-emerald-600 text-white border-emerald-600" : "bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA]"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Entrega PRÓPRIA" })
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-semibold text-neutral-600",
											children: [
												"Atenção: ao trocar o modo de entrega, o botão fica travado por ",
												36,
												" horas e depois só libera com autorização do ADM."
											]
										})] })
									})] })]
								}),
								configUsesCustomOwnDelivery ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-emerald-50 border border-emerald-300 rounded-2xl p-4 space-y-3 text-xs text-emerald-950",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-extrabold text-emerald-900 text-sm",
												children: configIsAguaGas ? "Água e Gás — Entrega Própria da Loja" : "Entrega Própria da Loja"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-emerald-900/90 leading-relaxed",
												children: "Configure o frete inicial e o valor por quilômetro rodado:"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-emerald-900 mb-1",
												children: "Frete inicial (R$)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												name: "valor_inicial",
												inputMode: "decimal",
												value: configValorInicial,
												onChange: (e) => setConfigValorInicial(e.target.value),
												placeholder: "Ex: 3,00",
												className: "w-full h-10 px-3 rounded-xl border border-emerald-300 bg-white text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-emerald-600"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-emerald-900 mb-1",
												children: "Valor por Km (R$)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												name: "valor_por_km",
												inputMode: "decimal",
												value: configValorPorKm,
												onChange: (e) => setConfigValorPorKm(e.target.value),
												placeholder: "Ex: 1,50",
												className: "w-full h-10 px-3 rounded-xl border border-emerald-300 bg-white text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-emerald-600"
											})] })]
										}),
										(() => {
											const pIni = parseDecimalBr(configValorInicial);
											const pKm = parseDecimalBr(configValorPorKm);
											if (Number.isFinite(pIni) && pIni >= 0 && Number.isFinite(pKm) && pKm >= 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-emerald-800 font-semibold",
												children: [
													"Exemplo para cliente a 4 km:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "font-mono-num",
														children: formatBRL(pIni + 4 * pKm)
													})
												]
											});
											return null;
										})()
									]
								}) : !isSupermercadoCategory(configCategoria, weightRestrictedCats) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-neutral-50 border border-neutral-200 rounded-2xl p-3.5 text-xs text-neutral-700",
									children: configIsFarmacia ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Farmácia:" }),
										" sem limite de peso por pedido e com a regra de segurança ativa — o entregador informa a",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "senha de confirmação" }),
										" ao cliente para liberar/receber o pedido."
									] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Delivery:" }),
										" sem limite de peso por pedido. As categorias dos produtos do seu cardápio (Marmitas, Bebidas, Sobremesas, etc.) são criadas e escolhidas no",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cardápio / Produtos" }),
										"."
									] })
								}) : !configProprio ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#FFF0E6] border-2 border-[#FF6A00]/40 rounded-2xl p-3.5 text-xs text-neutral-800 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-extrabold text-[#FF6A00]",
										children: [
											"Supermercado com entregador do BTMFood: Limite fixo de",
											" ",
											maxSupermarketKg,
											" KG por pedido"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"Se o pedido passar de ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [maxSupermarketKg, " kg"] }),
										", o checkout trava automaticamente e o cliente precisa retirar algum item para finalizar."
									] })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 space-y-3 text-xs text-emerald-950",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-extrabold text-emerald-800",
										children: [
											"Supermercado com entregador PRÓPRIO: o BTMFood não trava em",
											" ",
											maxSupermarketKg,
											" kg — você define o seu limite!"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "font-bold text-emerald-900",
												children: "Limite máximo por pedido (kg):"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: "0",
												step: "0.5",
												placeholder: "Ex: 10, 15, 20 (vazio = sem limite)",
												value: configLimitePeso,
												onChange: (e) => setConfigLimitePeso(e.target.value),
												className: "w-full sm:w-52 h-10 px-3 rounded-xl border border-emerald-300 bg-white text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-emerald-600"
											}),
											[
												"10",
												"15",
												"20"
											].map((kg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setConfigLimitePeso(kg),
												className: `h-9 px-3 rounded-xl border text-xs font-extrabold transition-colors ${configLimitePeso === kg ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-emerald-800 border-emerald-300 hover:bg-emerald-100"}`,
												children: [kg, " KG"]
											}, kg)),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setConfigLimitePeso(""),
												className: `h-9 px-3 rounded-xl border text-xs font-extrabold transition-colors ${configLimitePeso.trim() === "" ? "bg-emerald-700 text-white border-emerald-700" : "bg-white text-neutral-700 border-emerald-300 hover:bg-emerald-100"}`,
												children: "Sem limite"
											})
										]
									})]
								}),
								configFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold px-3.5 py-2.5 rounded-xl",
									children: configFeedback
								}),
								onUpdateLojaConfig && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-end",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: busy,
										className: "w-full sm:w-auto h-11 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors",
										children: "Salvar Regra da Loja"
									})
								})
							]
						})
					]
				}) : activeSection === "cardapio" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [
						cardapioFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `rounded-2xl px-4 py-3 text-xs font-bold border flex items-center justify-between gap-2 ${cardapioFeedback.type === "ok" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-700"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cardapioFeedback.text }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCardapioFeedback(null),
								className: "text-xs font-extrabold opacity-75 hover:opacity-100 px-2 py-0.5 cursor-pointer",
								children: "OK"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							noValidate: true,
							onSubmit: (e) => void handleAddCardapioItem(e),
							className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-4 sm:p-6 space-y-4 shadow-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-b border-[#FFF0E6] pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base sm:text-lg font-extrabold text-neutral-900",
										children: "Adicionar Produto ao Cardápio"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-500 mt-0.5",
										children: "Preencha os campos abaixo e clique em Adicionar ao Cardápio para publicar direto para os clientes."
									})]
								}),
								isDeliveryMenuEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "new-item-categoria-btn",
											className: "block text-[11px] font-bold text-neutral-600",
											children: "Categoria do produto no cardápio *"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuCategoryPicker, {
											id: "new-item-categoria-btn",
											value: newItemForm.categoriaCardapio,
											existingCategories: storeMenuCategories,
											disabled: busy || cardapioSaving,
											error: Boolean(cardapioFeedback?.type === "err" && !cleanMenuCategoryName(newItemForm.categoriaCardapio)),
											placeholder: "Toque para escolher ou criar (ex: Marmitas, Bebidas)",
											onChange: (nextCategory) => {
												const resolved = registerMenuCategory(nextCategory);
												setNewItemForm((f) => ({
													...f,
													categoriaCardapio: resolved
												}));
												if (cardapioFeedback?.type === "err") setCardapioFeedback(null);
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-neutral-500",
											children: "Escolha uma categoria do seu cardápio ou crie uma nova digitando o nome."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-neutral-600 mb-1",
										children: "Nome do produto *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										placeholder: "Ex: X-Bacon Artesanal, Açaí 500ml...",
										value: newItemForm.nome,
										onChange: (e) => {
											setNewItemForm((f) => ({
												...f,
												nome: e.target.value
											}));
											if (cardapioFeedback?.type === "err") setCardapioFeedback(null);
										},
										className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-neutral-600 mb-1",
										children: "Descrição / ingredientes"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "Ex: Pão brioche, carne 160g, queijo e bacon",
										value: newItemForm.descricao,
										onChange: (e) => setNewItemForm((f) => ({
											...f,
											descricao: e.target.value
										})),
										className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-neutral-600 mb-1",
											children: "Preço de venda (R$) *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											inputMode: "decimal",
											required: true,
											placeholder: "Ex: 25,90",
											value: newItemForm.preco,
											onChange: (e) => {
												setNewItemForm((f) => ({
													...f,
													preco: e.target.value
												}));
												if (cardapioFeedback?.type === "err") setCardapioFeedback(null);
											},
											className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-neutral-600 mb-1",
											children: "Peso aproximado (kg)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											inputMode: "decimal",
											placeholder: "Ex: 0,5",
											value: newItemForm.pesoKg,
											onChange: (e) => setNewItemForm((f) => ({
												...f,
												pesoKg: e.target.value
											})),
											className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-neutral-600 mb-1",
											children: "Foto do produto (link ou galeria)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												placeholder: "Link da foto (opcional)",
												value: newItemForm.imagemUrl,
												onChange: (e) => setNewItemForm((f) => ({
													...f,
													imagemUrl: e.target.value
												})),
												className: "flex-1 min-w-0 h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
											}), isNativeCameraAvailable() ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												title: "Tirar foto com a câmera ou escolher da galeria",
												onClick: async () => {
													try {
														const dataUrl = await captureNativePhoto({
															source: "prompt",
															direction: "rear",
															maxWidth: 960
														});
														if (dataUrl) setNewItemForm((f) => ({
															...f,
															imagemUrl: dataUrl
														}));
													} catch (err) {
														onNotify?.("err", err instanceof Error ? err.message : "Erro ao abrir câmera ou galeria.");
													}
												},
												className: "h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" }), "Foto"]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												title: "Enviar foto do dispositivo",
												className: "h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer shrink-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-4 h-4" }),
													"Foto",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "file",
														accept: "image/*",
														className: "hidden",
														onChange: async (e) => {
															const file = e.target.files?.[0];
															e.target.value = "";
															if (!file) return;
															try {
																const dataUrl = await compressImageFileToDataUrl(file);
																setNewItemForm((f) => ({
																	...f,
																	imagemUrl: dataUrl
																}));
															} catch (err) {
																onNotify?.("err", err instanceof Error ? err.message : "Erro ao carregar foto.");
															}
														}
													})
												]
											})]
										})] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-neutral-600",
										children: "Tipo de montagem do produto"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 sm:inline-flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setNewItemForm((f) => ({
												...f,
												modoMontagem: "MONTADO"
											})),
											className: `min-h-[42px] px-4 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${newItemForm.modoMontagem === "MONTADO" ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA]"}`,
											children: "Já vem montado"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setNewItemForm((f) => ({
												...f,
												modoMontagem: "CLIENTE_MONTA"
											})),
											className: `min-h-[42px] px-4 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${newItemForm.modoMontagem === "CLIENTE_MONTA" ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA]"}`,
											children: "Cliente monta"
										})]
									})]
								}),
								newItemForm.modoMontagem === "CLIENTE_MONTA" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5 space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-extrabold text-[#FF6A00]",
											children: "Adicionais / ingredientes para o cliente escolher:"
										}),
										newItemForm.opcoesMontagem.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-1.5",
											children: newItemForm.opcoesMontagem.map((op, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5 text-xs bg-white border border-[#FFD6BA] px-2.5 py-1 rounded-lg font-semibold text-neutral-800",
												children: [
													op.nome,
													op.precoAdicional > 0 ? ` (+${formatBRL(op.precoAdicional)})` : "",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setNewItemForm((f) => ({
															...f,
															opcoesMontagem: f.opcoesMontagem.filter((_, idx) => idx !== i)
														})),
														className: "text-red-600 font-bold ml-0.5 cursor-pointer",
														children: "×"
													})
												]
											}, op.id))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-[11px] font-bold text-neutral-600 mb-1",
														children: "Nome do adicional / opção"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														placeholder: "Ex: Morango, Leite condensado, Bacon",
														value: newOptDraft.nome,
														onChange: (e) => setNewOptDraft((d) => ({
															...d,
															nome: e.target.value
														})),
														className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-bold text-neutral-600 mb-1",
													children: "Valor adicional (+ R$)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													inputMode: "decimal",
													placeholder: "0,00",
													value: newOptDraft.precoAdicional,
													onChange: (e) => setNewOptDraft((d) => ({
														...d,
														precoAdicional: e.target.value
													})),
													className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: handleAddNewItemOpt,
													className: "h-10 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold cursor-pointer transition-colors",
													children: "+ Adicionar opção"
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-1 space-y-2",
									children: [cardapioFeedback && !editingItemId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-xs font-bold ${cardapioFeedback.type === "ok" ? "text-emerald-700" : "text-red-600"}`,
										children: cardapioFeedback.text
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: busy || cardapioSaving,
										className: "w-full sm:w-auto min-h-[48px] px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.99] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer relative z-10",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 shrink-0" }), cardapioSaving ? "Salvando..." : "Adicionar ao Cardápio"]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-4 sm:p-6 space-y-4 shadow-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2.5 border-b border-[#FFF0E6] pb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "text-base sm:text-lg font-extrabold text-neutral-900",
										children: [
											"Editar Cardápio (",
											cardapioDraft.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-neutral-500 mt-0.5",
										children: [
											"Toque em ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Editar" }),
											" em qualquer produto para alterar nome, descrição, preço, foto ou adicionais."
										]
									})]
								}), onUpdateLojaConfig && cardapioDraft.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: busy || cardapioSaving,
									onClick: () => void handleSaveCardapio(),
									className: "w-full sm:w-auto min-h-[42px] px-4 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold transition-colors cursor-pointer",
									children: "Salvar Cardápio"
								})]
							}), cardapioDraft.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center py-8 text-xs text-neutral-500",
								children: "Nenhum produto cadastrado ainda. Use o formulário acima para adicionar seu primeiro item ao cardápio."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-5",
								children: (isDeliveryMenuEnabled ? groupedCardapio : [{
									category: "",
									key: "__all__",
									items: cardapioDraft
								}]).map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5",
									children: [isDeliveryMenuEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-xs sm:text-sm font-extrabold text-[#FF6A00] truncate",
											children: group.category
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-extrabold text-neutral-700 bg-white border border-[#FFD6BA] px-2 py-0.5 rounded-lg shrink-0",
											children: [
												group.items.length,
												" ",
												group.items.length === 1 ? "item" : "itens"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-3",
										children: group.items.map((item) => {
											if (editingItemId === item.id && editItemForm !== null && editItemForm) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
												noValidate: true,
												onSubmit: (e) => void handleSaveEditCardapioItem(e),
												className: "bg-[#FFF8F3] border-2 border-[#FF6A00] rounded-2xl p-4 space-y-3.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-2 border-b border-[#FFD6BA] pb-2.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-xs font-extrabold text-[#FF6A00]",
															children: ["Editando produto: ", item.nome]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: handleCancelEditCardapioItem,
															className: "text-xs font-bold text-neutral-500 hover:text-neutral-800 px-2 py-1 cursor-pointer",
															children: "Cancelar"
														})]
													}),
													isDeliveryMenuEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "block text-[11px] font-bold text-neutral-600",
															children: "Categoria do produto no cardápio *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuCategoryPicker, {
															compact: true,
															value: editItemForm.categoriaCardapio,
															existingCategories: storeMenuCategories,
															disabled: busy || cardapioSaving,
															error: Boolean(cardapioFeedback?.type === "err" && !cleanMenuCategoryName(editItemForm.categoriaCardapio)),
															placeholder: "Toque para escolher ou criar categoria",
															onChange: (nextCategory) => {
																const resolved = registerMenuCategory(nextCategory);
																setEditItemForm((prev) => prev ? {
																	...prev,
																	categoriaCardapio: resolved
																} : prev);
																if (cardapioFeedback?.type === "err") setCardapioFeedback(null);
															}
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "block text-[11px] font-bold text-neutral-600 mb-1",
															children: "Nome do produto *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															required: true,
															value: editItemForm.nome,
															onChange: (e) => setEditItemForm((prev) => prev ? {
																...prev,
																nome: e.target.value
															} : prev),
															className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
														})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "block text-[11px] font-bold text-neutral-600 mb-1",
															children: "Descrição / ingredientes"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															value: editItemForm.descricao,
															onChange: (e) => setEditItemForm((prev) => prev ? {
																...prev,
																descricao: e.target.value
															} : prev),
															className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
														})] })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "block text-[11px] font-bold text-neutral-600 mb-1",
																children: "Preço de venda (R$) *"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "text",
																inputMode: "decimal",
																required: true,
																value: editItemForm.preco,
																onChange: (e) => setEditItemForm((prev) => prev ? {
																	...prev,
																	preco: e.target.value
																} : prev),
																className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
															})] }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "block text-[11px] font-bold text-neutral-600 mb-1",
																children: "Peso aproximado (kg)"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "text",
																inputMode: "decimal",
																value: editItemForm.pesoKg,
																onChange: (e) => setEditItemForm((prev) => prev ? {
																	...prev,
																	pesoKg: e.target.value
																} : prev),
																className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
															})] }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "block text-[11px] font-bold text-neutral-600 mb-1",
																children: "Foto do produto (link ou galeria)"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex gap-1.5",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "text",
																	placeholder: "Link da foto (opcional)",
																	value: editItemForm.imagemUrl,
																	onChange: (e) => setEditItemForm((prev) => prev ? {
																		...prev,
																		imagemUrl: e.target.value
																	} : prev),
																	className: "flex-1 min-w-0 h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs text-neutral-900"
																}), isNativeCameraAvailable() ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	onClick: async () => {
																		try {
																			const dataUrl = await captureNativePhoto({
																				source: "prompt",
																				direction: "rear",
																				maxWidth: 960
																			});
																			if (dataUrl) setEditItemForm((prev) => prev ? {
																				...prev,
																				imagemUrl: dataUrl
																			} : prev);
																		} catch (err) {
																			onNotify?.("err", err instanceof Error ? err.message : "Erro ao abrir câmera ou galeria.");
																		}
																	},
																	className: "h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer shrink-0",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3.5 h-3.5" }), "Foto"]
																}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																	className: "h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer shrink-0",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-3.5 h-3.5" }),
																		"Foto",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																			type: "file",
																			accept: "image/*",
																			className: "hidden",
																			onChange: async (e) => {
																				const file = e.target.files?.[0];
																				e.target.value = "";
																				if (!file) return;
																				try {
																					const dataUrl = await compressImageFileToDataUrl(file);
																					setEditItemForm((prev) => prev ? {
																						...prev,
																						imagemUrl: dataUrl
																					} : prev);
																				} catch (err) {
																					onNotify?.("err", err instanceof Error ? err.message : "Erro ao carregar foto.");
																				}
																			}
																		})
																	]
																})]
															})] })
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "block text-[11px] font-bold text-neutral-600",
															children: "Tipo de montagem do produto"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "grid grid-cols-2 sm:inline-flex gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => setEditItemForm((prev) => prev ? {
																	...prev,
																	modoMontagem: "MONTADO"
																} : prev),
																className: `min-h-[40px] px-4 rounded-xl text-xs font-extrabold border cursor-pointer ${editItemForm.modoMontagem === "MONTADO" ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-white text-neutral-700 border-[#FFD6BA]"}`,
																children: "Já vem montado"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => setEditItemForm((prev) => prev ? {
																	...prev,
																	modoMontagem: "CLIENTE_MONTA"
																} : prev),
																className: `min-h-[40px] px-4 rounded-xl text-xs font-extrabold border cursor-pointer ${editItemForm.modoMontagem === "CLIENTE_MONTA" ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-white text-neutral-700 border-[#FFD6BA]"}`,
																children: "Cliente monta"
															})]
														})]
													}),
													editItemForm.modoMontagem === "CLIENTE_MONTA" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "bg-white border border-[#FFD6BA] rounded-xl p-3 space-y-2.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] font-extrabold text-[#FF6A00]",
																children: "Opções / adicionais deste produto:"
															}),
															editItemForm.opcoesMontagem.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex flex-wrap gap-1.5",
																children: editItemForm.opcoesMontagem.map((op, opIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "inline-flex items-center gap-1.5 text-[11px] bg-[#FFF0E6] border border-[#FFD6BA] text-neutral-800 px-2.5 py-1 rounded-lg font-semibold",
																	children: [
																		op.nome,
																		op.precoAdicional > 0 ? ` (+${formatBRL(op.precoAdicional)})` : "",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																			type: "button",
																			onClick: () => setEditItemForm((prev) => prev ? {
																				...prev,
																				opcoesMontagem: prev.opcoesMontagem.filter((_, j) => j !== opIdx)
																			} : prev),
																			className: "text-red-600 font-bold ml-0.5 cursor-pointer",
																			children: "×"
																		})
																	]
																}, op.id))
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "grid grid-cols-1 sm:grid-cols-4 gap-2 items-end",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "sm:col-span-2",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																			className: "block text-[11px] font-bold text-neutral-600 mb-1",
																			children: "Nome do adicional / opção"
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																			type: "text",
																			placeholder: "Ex: Morango, Bacon",
																			value: editOptDraft.nome,
																			onChange: (e) => setEditOptDraft((d) => ({
																				...d,
																				nome: e.target.value
																			})),
																			className: "w-full h-9 px-2.5 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3] text-xs"
																		})]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																		className: "block text-[11px] font-bold text-neutral-600 mb-1",
																		children: "Valor adicional (+ R$)"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																		type: "text",
																		inputMode: "decimal",
																		placeholder: "0,00",
																		value: editOptDraft.precoAdicional,
																		onChange: (e) => setEditOptDraft((d) => ({
																			...d,
																			precoAdicional: e.target.value
																		})),
																		className: "w-full h-9 px-2.5 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3] text-xs font-mono-num"
																	})] }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																		type: "button",
																		onClick: handleAddEditItemOpt,
																		className: "h-9 px-3 rounded-lg bg-[#FF6A00] text-white text-xs font-bold cursor-pointer",
																		children: "+ Opção"
																	})
																]
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-col sm:flex-row gap-2 pt-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "submit",
															disabled: busy || cardapioSaving,
															className: "w-full sm:w-auto min-h-[44px] px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), cardapioSaving ? "Salvando..." : "Salvar edição"]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: handleCancelEditCardapioItem,
															className: "w-full sm:w-auto min-h-[44px] px-4 rounded-xl bg-white border border-neutral-300 text-neutral-700 text-xs font-bold cursor-pointer",
															children: "Cancelar"
														})]
													})
												]
											}, item.id);
											const isItemPaused = Boolean(item.pausado);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border transition-colors ${isItemPaused ? "bg-neutral-100 border-neutral-300 opacity-75" : "bg-[#FFF8F3] border-[#FFD6BA]"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-3 min-w-0 flex-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: `w-14 h-14 rounded-xl bg-white border overflow-hidden flex items-center justify-center shrink-0 ${isItemPaused ? "border-neutral-300 grayscale" : "border-[#FFD6BA]"}`,
														children: isSafeImageSrc(item.imagemUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: item.imagemUrl,
															alt: item.nome,
															referrerPolicy: "no-referrer",
															className: "w-full h-full object-cover"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-5 h-5 text-[#FF6A00]/60" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 flex-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-2 flex-wrap",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: `text-sm font-extrabold truncate ${isItemPaused ? "text-neutral-600" : "text-neutral-900"}`,
																	children: item.nome
																}), isItemPaused && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "px-2 py-0.5 rounded-md bg-neutral-300 text-neutral-800 text-[10px] font-black uppercase tracking-wide shrink-0",
																	children: "Pausado"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs text-neutral-500 truncate mt-0.5",
																children: item.descricao
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center gap-1.5 text-xs text-neutral-600 mt-1",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																		className: `font-mono-num ${isItemPaused ? "text-neutral-500" : "text-[#FF6A00]"}`,
																		children: formatBRL(item.preco)
																	}),
																	item.pesoKg ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		"aria-hidden": "true",
																		children: "·"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "font-mono-num",
																		children: formatWeightKg(item.pesoKg)
																	})] }) : null,
																	isDeliveryMenuEnabled && item.categoriaCardapio && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		"aria-hidden": "true",
																		children: "·"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.categoriaCardapio })] }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		"aria-hidden": "true",
																		children: "·"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.modoMontagem === "CLIENTE_MONTA" ? `Cliente monta (${(item.opcoesMontagem ?? []).length} opções)` : "Já vem montado" })
																]
															})
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 shrink-0 flex-wrap sm:flex-nowrap",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: busy || cardapioSaving,
															onClick: () => void handleTogglePauseCardapioItem(item),
															className: `flex-1 sm:flex-initial min-h-[42px] px-3 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50 ${isItemPaused ? "bg-emerald-600 hover:bg-emerald-700 border-emerald-700 text-white" : "bg-white hover:bg-amber-50 border-amber-300 text-amber-800"}`,
															children: isItemPaused ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "w-3.5 h-3.5" }), "Despausar"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-3.5 h-3.5" }), "Pausar"] })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => handleStartEditCardapioItem(item),
															className: "flex-1 sm:flex-initial min-h-[42px] px-3.5 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3.5 h-3.5" }), "Editar"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: busy || cardapioSaving,
															onClick: () => void handleDeleteCardapioItem(item.id, item.nome),
															"aria-label": `Remover ${item.nome}`,
															className: "min-h-[42px] px-3 rounded-xl bg-white border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold inline-flex items-center justify-center cursor-pointer transition-colors",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
														})
													]
												})]
											}, item.id);
										})
									})]
								}, group.key))
							})]
						})
					]
				}) : activeSection === "taxas" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-6",
					children: (() => {
						const validPedidos = lojaPedidos.filter((p) => p.status !== "CANCELADO" && p.status !== "DEVOLVIDO" && p.status !== "NAO_DEVOLVIDO" && isPedidoConfirmedPaid(p));
						const totalValorCents = validPedidos.reduce((acc, p) => acc + Math.max(0, toCents(p.valorLoja) + toCents(p.taxaLoja)), 0);
						const totalTaxaAppCents = validPedidos.reduce((acc, p) => acc + toCents(p.taxaLoja), 0);
						const saldoAReceberCaixaCents = Math.max(0, toCents(loja?.saldoReceber));
						const saldoDevedorCaixaCents = Math.max(0, toCents(loja?.saldoDevedor));
						const totalJaPagoCaixaCents = Math.max(0, toCents(loja?.totalPago));
						const totalReceberLojaCents = validPedidos.reduce((acc, p) => acc + toCents(p.valorLoja), 0);
						const pctLabel = String(activeCommissionPct).replace(".", ",");
						const exAppCents = Math.round(1e4 * activeCommissionPct / 100);
						const exLojaCents = Math.max(0, 1e4 - exAppCents);
						const lojaAtdMovs = loja ? parseAtendimentoSaldoMovs(data.configuracoes).filter((m) => m.alvoTipo === "LOJA" && m.alvoId === loja.id) : [];
						const lojaCaixaMovs = loja ? parseCaixaMovimentacoes(data.configuracoes).filter((m) => (m.tipo === "PAGAMENTO_LOJA" || m.tipo === "RECEBIMENTO_LOJA") && (m.lojaId === loja.id || m.alvoTipo === "LOJA" && m.alvoId === loja.id)) : [];
						const statementEntries = [
							...lojaAtdMovs.map((m) => {
								const deltaCents = toCents(m.valorDelta);
								const isPositive = deltaCents >= 0;
								return {
									id: `atd-${m.id}`,
									dataHora: m.dataHora,
									titulo: m.operacao === "DAR" ? "Saldo adicionado pelo ADM" : m.operacao === "ZERAR" ? "Saldo zerado pelo ADM" : "Ajuste de saldo pelo ADM",
									subtitulo: `${formatDateTime(m.dataHora)} · ${m.motivo} · Antes: ${formatBRL(m.saldoAntes)} → Agora: ${formatBRL(m.saldoDepois)}`,
									detalheDireita: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: `font-mono-num text-xs ${isPositive ? "text-emerald-700" : "text-red-600"}`,
										children: [isPositive ? "+ " : "− ", formatCentsBRL(Math.abs(deltaCents))]
									})
								};
							}),
							...lojaCaixaMovs.map((cm) => {
								const isPay = cm.tipo === "PAGAMENTO_LOJA";
								return {
									id: `cx-${cm.id}`,
									dataHora: cm.dataHora,
									titulo: isPay ? "Repasse Pix pago à loja" : "Acerto de débito com o Caixa",
									subtitulo: `${formatDateTime(cm.dataHora)} · ${cm.motivo} · Forma: ${cm.formaPagamento}`,
									detalheDireita: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: `font-mono-num text-xs ${isPay ? "text-neutral-900" : "text-emerald-700"}`,
										children: [isPay ? "− " : "+ ", formatBRL(cm.valor)]
									})
								};
							}),
							...validPedidos.map((p) => {
								const ps = computePedidoStorePaymentSummary(p);
								return {
									id: `ext-loja-${p.id}`,
									dataHora: p.createdAt,
									titulo: `Pedido #${p.id} · ${p.clienteNome}`,
									subtitulo: `${formatDateTime(p.createdAt)} · ${formatOrderStatusLabel(p.status, p)} · ${ps.paymentMethodLabel}${p.tipoEntrega === "RETIRADA" ? " (Retirada)" : ""}`,
									detalheDireita: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-3 font-mono-num text-[11px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Total:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-neutral-900",
												children: formatCentsBRL(ps.totalPedidoCents)
											})
										] }), ps.isStoreDirectCash && ps.feeDeductedFromSaldoCents > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Cobrado em dinheiro:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-amber-700",
													children: formatCentsBRL(ps.cashDueCents)
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Taxa descontada no saldo:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-red-600",
													children: ["- ", formatCentsBRL(ps.feeDeductedFromSaldoCents)]
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Líquido loja:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-emerald-700",
													children: formatCentsBRL(ps.valorLojaCents)
												})
											] })
										] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Taxa App:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "text-[#FF6A00]",
												children: ["- ", formatBRL(p.taxaLoja)]
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Loja recebe:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-emerald-700",
												children: formatBRL(p.valorLoja)
											})
										] })] })]
									})
								};
							})
						].sort((a, b) => Date.parse(b.dataHora || "") - Date.parse(a.dataHora || ""));
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border-2 border-[#FFD6BA] rounded-3xl overflow-hidden shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-[#FF6A00] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-base font-extrabold",
											children: "Extrato Financeiro da Loja"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-white/90",
											children: "Pedidos pagos, créditos/ajustes do ADM e repasses sincronizados com o Caixa."
										})] })]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 sm:p-5 space-y-3.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl sm:rounded-2xl border border-[#FFD6BA] bg-[#FFF8F3] px-2.5 py-2 sm:p-3 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] sm:text-[11px] text-neutral-500 font-bold block truncate",
														children: "Vendas pagas"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-sm sm:text-lg font-extrabold font-mono-num tabular-nums text-neutral-900 mt-0.5 block truncate",
														children: formatCentsBRL(totalValorCents)
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl sm:rounded-2xl border border-[#FFD6BA] bg-[#FFF8F3] px-2.5 py-2 sm:p-3 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] sm:text-[11px] text-neutral-500 font-bold block truncate",
														children: "Taxa app"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "text-sm sm:text-lg font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-0.5 block truncate",
														children: ["- ", formatCentsBRL(totalTaxaAppCents)]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl sm:rounded-2xl border border-emerald-200 bg-emerald-50 px-2.5 py-2 sm:p-3 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] sm:text-[11px] text-emerald-800 font-bold block truncate",
														children: "A receber (Caixa)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-sm sm:text-lg font-extrabold font-mono-num tabular-nums text-emerald-700 mt-0.5 block truncate",
														children: formatCentsBRL(saldoAReceberCaixaCents)
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl sm:rounded-2xl border border-neutral-200 bg-neutral-50 px-2.5 py-2 sm:p-3 min-w-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] sm:text-[11px] text-neutral-600 font-bold block truncate",
															children: "Já pago · Total líq."
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-sm sm:text-lg font-extrabold font-mono-num tabular-nums text-neutral-900 mt-0.5 block truncate",
															children: formatCentsBRL(totalJaPagoCaixaCents)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[10px] text-neutral-500 font-mono-num block truncate",
															children: ["Pedidos: ", formatCentsBRL(totalReceberLojaCents)]
														})
													]
												})
											]
										}),
										saldoDevedorCaixaCents > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl border-2 border-amber-300 bg-amber-50 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-amber-950",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Taxa pendente de pedidos em dinheiro:" }),
													" ",
													"será descontada automaticamente dos próximos pedidos pagos no app."
												] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "font-mono-num text-sm font-black text-red-700",
												children: ["- ", formatCentsBRL(saldoDevedorCaixaCents)]
											})]
										}),
										statementEntries.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "divide-y divide-[#FFE5D4] border border-[#FFD6BA] rounded-2xl overflow-hidden",
											children: statementEntries.slice(0, 25).map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 bg-white hover:bg-[#FFF8F3] flex flex-wrap items-center justify-between gap-2 text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "font-extrabold text-neutral-900",
														children: entry.titulo
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-neutral-500",
														children: entry.subtitulo
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: entry.detalheDireita })]
											}, entry.id))
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-500 text-center py-3",
											children: "Assim que novos pedidos, créditos ou repasses chegarem, o extrato completo aparecerá aqui."
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-[#FFD6BA] rounded-2xl overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowAppFeesDetails((v) => !v),
									className: "w-full px-4 py-3.5 flex items-center justify-between gap-2 text-left text-xs font-extrabold text-neutral-700 hover:bg-[#FFF8F3] transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Detalhes de taxas e comissões do aplicativo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `w-4 h-4 text-neutral-500 transition-transform ${showAppFeesDetails ? "rotate-180" : ""}` })]
								}), showAppFeesDetails && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 pb-4 pt-1 border-t border-[#FFF0E6] text-xs text-neutral-700 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-neutral-900",
										children: lojaIsAguaGas ? `Comissão vigente (Água e Gás): ${pctLabel}% sobre a venda` : lojaIsDeliveryOwnDriver ? `Taxa de serviço vigente (Entrega Própria): ${pctLabel}% sobre o pedido` : `Taxa vigente do aplicativo: ${pctLabel}% sobre o pedido`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-neutral-600 leading-relaxed",
										children: [
											"Simulação em um pedido de R$ 100,00: taxa do app",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-mono-num text-[#FF6A00]",
												children: formatCentsBRL(exAppCents)
											}),
											" ",
											"· sua loja recebe",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-mono-num text-emerald-700",
												children: formatCentsBRL(exLojaCents)
											}),
											"."
										]
									})]
								})]
							})]
						});
					})()
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2.5 bg-white border border-[#FFD6BA] rounded-2xl p-2 shadow-2xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 flex-1 sm:flex-none sm:inline-flex gap-1 bg-[#FFF0E6] rounded-xl p-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setPedidosViewTab("ativos"),
								className: `min-h-[40px] px-4 rounded-lg text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer ${pedidosViewTab === "ativos" ? "bg-[#FF6A00] text-white shadow-xs" : "text-[#FF6A00] hover:bg-white/70"}`,
								children: [
									"Ativos (",
									totalPedidosAtivos,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setPedidosViewTab("historico"),
								className: `min-h-[40px] px-4 rounded-lg text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer ${pedidosViewTab === "historico" ? "bg-[#FF6A00] text-white shadow-xs" : "text-[#FF6A00] hover:bg-white/70"}`,
								children: [
									"Histórico (",
									pedidosHistoricoFinalizados.length,
									")"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: manualRefreshingPedidos,
							onClick: async () => {
								setManualRefreshingPedidos(true);
								try {
									await onRefresh();
								} finally {
									setManualRefreshingPedidos(false);
								}
							},
							className: "h-10 px-3.5 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${manualRefreshingPedidos ? "animate-spin" : ""}` }), manualRefreshingPedidos ? "Atualizando..." : "Atualizar"]
						})]
					}),
					driverAcceptedBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-emerald-600 text-white rounded-2xl p-4 shadow-md flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold leading-snug",
								children: driverAcceptedBanner.message
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setDriverAcceptedBanner(null),
							"aria-label": "Fechar aviso",
							className: "w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}),
					pedidosViewTab === "ativos" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-lg font-bold text-[#FF6A00]",
								children: [
									"Pedidos Novos (",
									pedidosNovos.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									pedidosNovos.length > 0 && orderRingMinRemainingMs !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "h-8 px-3 rounded-xl bg-red-600 text-white text-xs font-extrabold inline-flex items-center gap-1.5 font-mono-num tabular-nums",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5" }),
											"Aceite em ",
											formatLojaCountdownMMSS(orderRingMinRemainingMs)
										]
									}),
									pedidosNovos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => stopLojaOrderBellAlert(),
										className: "h-8 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-3.5 h-3.5" }), "Silenciar campainha"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-neutral-500",
										children: "Modo de entrega definido previamente em Entrega e Frete"
									})
								]
							})]
						}), pedidosNovos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-[#FFF0E6]/60 border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-600",
							children: "Nenhum pedido novo aguardando aceite."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-4",
							children: pedidosNovos.map((p) => {
								const isRetirada = p.tipoEntrega === "RETIRADA";
								const storeConfiguredOwnDriver = lojaUsesCustomOwnDelivery || Boolean(loja.usaEntregadorProprio);
								const paySummary = computePedidoStorePaymentSummary(p);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white border-2 border-[#FF6A00]/40 rounded-2xl p-5 space-y-4 shadow-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono-num font-bold text-base text-[#FF6A00]",
															children: ["Pedido #", p.id]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-neutral-300",
															children: "·"
														}),
														p.isBrindeBtm ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-extrabold text-white bg-[#FF6A00] px-2.5 py-0.5 rounded-md border border-[#EA580C]",
															children: "🎁 BRINDE PAGO PELO BTM · Cliente R$ 0,00"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `text-xs font-bold px-2 py-0.5 rounded-md border ${paySummary.cashDueCents > 0 ? "text-amber-900 bg-amber-100 border-amber-300" : "text-emerald-800 bg-emerald-100 border-emerald-200"}`,
															children: paySummary.cashDueCents > 0 ? `Cobrar na Retirada: ${formatCentsBRL(paySummary.cashDueCents)} (Dinheiro)` : paySummary.paidByFullCredit ? "Pago com Saldo BTM (Não cobrar)" : p.pixConfirmado ? `Pago via ${paySummary.paymentMethodLabel}` : "NOVO"
														}),
														isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md",
															children: "RETIRAR NA LOJA · TAXA R$ 0,00"
														})
													]
												}),
												p.isBrindeBtm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs font-bold text-[#C24A00] bg-[#FFF4EC] border border-[#FFD6BA] rounded-lg px-2.5 py-1.5 mt-1.5",
													children: [
														"Brinde enviado pelo BTM Food: a loja recebe o valor integral normalmente (",
														formatBRL(p.valorLoja),
														"). Não cobrar nada do cliente."
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-neutral-600 mt-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
															className: "text-neutral-900 font-bold",
															children: ["Cliente: ", p.clienteNome || "Cliente"]
														}),
														" ",
														"· ",
														formatDateTime(p.createdAt)
													]
												})
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-right",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-mono-num font-bold text-base text-[#FF6A00]",
													children: isRetirada && paySummary.cashDueCents > 0 ? formatCentsBRL(paySummary.cashDueCents) : formatBRL(p.valorLoja)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-neutral-500",
													children: isRetirada && paySummary.cashDueCents > 0 ? "Cobrar em dinheiro" : paySummary.paymentMethodLabel
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border-t border-b border-[#FFF0E6] py-3 space-y-1",
											children: [p.itens.map((it, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between text-sm text-neutral-700 gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "font-mono-num text-[#FF6A00]",
														children: [it.qtd, "x"]
													}),
													" ",
													it.nome,
													it.montagemEscolha ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "block text-[11px] text-[#FF6A00] font-semibold",
														children: ["Montagem: ", it.montagemEscolha]
													}) : null,
													it.pesoKg && it.pesoKg > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[11px] text-neutral-500 ml-1",
														children: [
															"(",
															formatWeightKg(it.pesoKg * it.qtd),
															")"
														]
													}) : null
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-num shrink-0",
													children: formatBRL(it.preco * it.qtd)
												})]
											}, idx)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2 pt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-neutral-500",
													children: isRetirada ? "Retirada no balcão (sem entrega)" : `Entrega (${Number(p.distanciaKm ?? 0).toFixed(1)} km): ${p.enderecoEntrega}`
												}), renderTipoEnderecoBadge(p)]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-2 bg-[#FFF0E6] border border-[#FFD6BA] rounded-xl p-2.5 text-[11px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-neutral-500 block",
												children: "Valor do pedido"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-mono-num text-neutral-900",
												children: formatCentsBRL(paySummary.totalPedidoCents)
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-neutral-500 block",
												children: "Loja recebe líquido"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-mono-num text-emerald-700",
												children: formatBRL(p.valorLoja)
											})] })]
										}),
										renderOrderActionError(p.id),
										isRetirada ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col sm:flex-row sm:items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: Boolean(orderBusyById[p.id]),
												onClick: () => void runOrderAction(p.id, "Aceitar pedido", () => onUpdatePedidoStatus(p.id, "ACEITO", "APP")),
												className: "w-full sm:flex-1 min-h-[44px] py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 text-center leading-tight transition-colors disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 shrink-0" }), orderBusyById[p.id] ? "Aceitando..." : "ACEITAR PEDIDO (RETIRADA - SEM TAXA)"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: Boolean(orderBusyById[p.id]),
												onClick: () => void runOrderAction(p.id, "Rejeitar pedido", () => onUpdatePedidoStatus(p.id, "CANCELADO")),
												className: "w-full sm:w-auto h-11 px-4 rounded-xl bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50",
												children: "Rejeitar Pedido"
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col sm:flex-row sm:items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: Boolean(orderBusyById[p.id]),
												onClick: () => void runOrderAction(p.id, "Aceitar pedido", () => onUpdatePedidoStatus(p.id, "ACEITO", storeConfiguredOwnDriver ? "PROPRIO" : "APP")),
												className: "w-full sm:flex-1 h-11 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-sm disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 shrink-0" }), orderBusyById[p.id] ? "Aceitando..." : storeConfiguredOwnDriver ? "ACEITAR PEDIDO (ENTREGA PRÓPRIA)" : "ACEITAR PEDIDO"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: Boolean(orderBusyById[p.id]),
												onClick: () => void runOrderAction(p.id, "Rejeitar pedido", () => onUpdatePedidoStatus(p.id, "CANCELADO")),
												className: "w-full sm:w-auto h-11 px-4 rounded-xl bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50",
												children: "Rejeitar Pedido"
											})]
										}),
										renderClimaProofAndUnlock(p),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderChatBox, {
											pedidoId: p.id,
											mensagens: data.pedidoMensagens ?? [],
											remetenteTipo: "LOJA",
											remetenteNome: loja.nome,
											clienteFotoUrl: data.clientes.find((c) => c.id === p.clienteId)?.fotoUrl,
											onSendMessage: handleSendChatMessage,
											climaRegistro: p.climaRegistro
										})
									]
								}, p.id);
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-lg font-bold text-[#FF6A00]",
							children: [
								"Em Preparo (",
								pedidosAceitos.length,
								")"
							]
						}), pedidosAceitos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-[#FFF0E6]/60 border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-600",
							children: "Nenhum pedido em preparo no momento."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-4",
							children: pedidosAceitos.map((p) => {
								const ent = p.entregadorId ? entregadorById[p.entregadorId] : null;
								const isRetirada = p.tipoEntrega === "RETIRADA";
								const isProprio = lojaUsesCustomOwnDelivery || p.entregadorOrigem === "PROPRIO";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white border border-[#FFD6BA] rounded-2xl p-5 space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChefHat, { className: "w-4 h-4 text-[#FF6A00]" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-num font-bold text-[#FF6A00]",
														children: ["Pedido #", p.id]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-neutral-300",
														children: "·"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-bold text-[#FF6A00]",
														children: "EM PREPARO"
													}),
													isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md",
														children: "RETIRADA · TAXA R$ 0,00"
													}),
													isProprio && !isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-extrabold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md",
														children: lojaIsAguaGas ? "ÁGUA E GÁS · ENTREGA PRÓPRIA" : lojaIsDeliveryOwnDriver ? "ENTREGA PRÓPRIA · FRETE P/ LOJA" : "ENTREGADOR PRÓPRIO DA LOJA"
													}),
													renderTipoEnderecoBadge(p)
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-neutral-600 mt-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "text-neutral-900 font-bold",
														children: ["Cliente: ", p.clienteNome || "Cliente"]
													}),
													" ",
													"· ",
													p.formaPagamento
												]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-num font-bold text-[#FF6A00]",
												children: formatBRL(p.valorLoja)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm text-neutral-700 space-y-1",
											children: p.itens.map((it, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "font-mono-num text-[#FF6A00]",
													children: [it.qtd, "x"]
												}),
												" ",
												it.nome,
												it.montagemEscolha ? ` (${it.montagemEscolha})` : ""
											] }, idx))
										}),
										!isRetirada && !isProprio && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF0E6] border border-[#FF6A00]/40 rounded-xl px-3 py-2 text-xs font-bold text-[#FF6A00]",
											children: [
												"Ao clicar em “Chamar Entregador”, o pedido toca para o entregador mais próximo e ele informará o número",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono-num",
													children: ["#", p.id]
												}),
												" e o nome ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: p.clienteNome }),
												" no balcão."
											]
										}),
										isProprio && !isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-950 space-y-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-extrabold text-emerald-800",
													children: lojaIsAguaGas ? "Entrega Própria da Loja (Água e Gás)" : lojaIsDeliveryOwnDriver ? "Entrega Própria da Loja · Frete 100% seu" : "Entregador Próprio da Loja"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "flex items-start gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Endereço:" }),
														" ",
														p.enderecoEntrega,
														" ",
														"(",
														Number(p.distanciaKm ?? 0).toFixed(1),
														" km)"
													] })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cliente:" }),
													" ",
													p.clienteNome,
													" ·",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pagamento:" }),
													" ",
													p.formaPagamento
												] })
											]
										}),
										ent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DriverAvatarCard, { entregador: ent }),
										renderClimaProofAndUnlock(p),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderChatBox, {
											pedidoId: p.id,
											mensagens: data.pedidoMensagens ?? [],
											remetenteTipo: "LOJA",
											remetenteNome: loja.nome,
											clienteFotoUrl: data.clientes.find((c) => c.id === p.clienteId)?.fotoUrl,
											onSendMessage: handleSendChatMessage,
											climaRegistro: p.climaRegistro
										}),
										renderOrderActionError(p.id),
										!isPedidoLockedByAppDriver(p) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col sm:flex-row sm:items-center flex-wrap gap-2",
											children: [
												isProprio && !isRetirada ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: Boolean(orderBusyById[p.id]),
													onClick: () => void runOrderAction(p.id, "Enviar para entrega", () => onUpdatePedidoStatus(p.id, "EM_ENTREGA", "PROPRIO")),
													className: "w-full sm:flex-1 min-h-[44px] py-2 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 text-center leading-tight transition-colors disabled:opacity-50",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4 text-white shrink-0" }), orderBusyById[p.id] ? "Atualizando..." : "Saiu para entrega (Meu Entregador)"]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: Boolean(orderBusyById[p.id]) || !isRetirada && Boolean(callingDriverMap[p.id]),
													onClick: () => isRetirada ? void runOrderAction(p.id, "Marcar pronto", () => onUpdatePedidoStatus(p.id, "PRONTO")) : void handleChamarEntregadorClick(p),
													className: `w-full sm:flex-1 min-h-[44px] py-2 px-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 text-center leading-tight transition-colors disabled:opacity-50 ${!isRetirada && Boolean(callingDriverMap[p.id]) ? "bg-neutral-200 border border-neutral-300 text-neutral-500 cursor-not-allowed" : "bg-[#FF6A00] hover:bg-[#E55F00] text-white"}`,
													children: !isRetirada && Boolean(callingDriverMap[p.id]) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 shrink-0" }), "Aguardando Entregador..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, { className: "w-4 h-4 text-white shrink-0" }), isRetirada ? "MARCAR PRONTO P/ RETIRADA" : "Chamar Entregador"] })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: Boolean(orderBusyById[p.id]),
													onClick: () => void runOrderAction(p.id, "Cancelar pedido", () => onUpdatePedidoStatus(p.id, "CANCELADO")),
													className: "w-full sm:w-auto h-11 px-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 disabled:opacity-50",
													children: "Cancelar"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: Boolean(orderBusyById[p.id]),
													onClick: () => setDeleteConfirmPedido(p),
													className: "w-full sm:w-auto h-11 px-4 rounded-xl bg-[#FFF0E6] border border-[#FF6A00]/30 text-[#FF6A00] hover:bg-[#FFE3D1] text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 disabled:opacity-50",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4 shrink-0" }), "Excluir"]
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `rounded-xl px-3 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 border ${p.coletadoLojaEm ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-amber-50 border-amber-300 text-amber-900"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4 shrink-0" }), p.coletadoLojaEm ? "Com o entregador — saiu para entrega" : p.chegouLojaEm ? "Entregador chegou na loja — aguardando retirada" : "Entregador indo buscar na loja"]
										})
									]
								}, p.id);
							})
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-bold text-[#FF6A00]",
								children: pedidosViewTab === "ativos" ? `Prontos & Em Rota (${pedidosAtivosOutros.length})` : `Histórico de Pedidos (${pedidosHistoricoFinalizados.length})`
							}),
							lastRetiradaReceipt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-4 shadow-sm flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1 text-xs text-emerald-950",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-extrabold text-sm text-emerald-800",
											children: [
												"Retirada #",
												lastRetiradaReceipt.pedidoId,
												" confirmada ·",
												" ",
												lastRetiradaReceipt.clienteNome
											]
										}), lastRetiradaReceipt.cashDueCents > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-mono-num",
											children: [
												"Recebido do cliente em dinheiro:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-neutral-900",
													children: formatCentsBRL(lastRetiradaReceipt.cashDueCents)
												}),
												" ",
												"· Seu líquido:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-emerald-700",
													children: formatCentsBRL(lastRetiradaReceipt.valorLojaCents)
												})
											]
										}), lastRetiradaReceipt.feeDeductedFromSaldoCents > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-bold text-[#B83200]",
											children: [
												"Foi descontada uma taxa de",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-num",
													children: formatCentsBRL(lastRetiradaReceipt.feeDeductedFromSaldoCents)
												}),
												" ",
												"no seu saldo."
											]
										}) : lastRetiradaReceipt.creditToSaldoCents > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-bold text-emerald-800",
											children: [
												"+",
												formatCentsBRL(lastRetiradaReceipt.creditToSaldoCents),
												" creditado no seu saldo (taxa de",
												" ",
												formatCentsBRL(lastRetiradaReceipt.taxaLojaCents),
												" já descontada)."
											]
										}) : null] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-mono-num",
											children: [
												"Pedido já pago via",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: lastRetiradaReceipt.paymentMethodLabel }),
												" · Entrou",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-emerald-700",
													children: formatCentsBRL(lastRetiradaReceipt.valorLojaCents)
												}),
												" ",
												"líquido no seu saldo."
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setLastRetiradaReceipt(null),
									className: "p-1 rounded-lg text-emerald-700 hover:bg-emerald-100 shrink-0 cursor-pointer",
									"aria-label": "Fechar resumo da retirada",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-[#FFD6BA] rounded-2xl divide-y divide-[#FFF0E6]",
								children: [(pedidosViewTab === "ativos" ? pedidosAtivosOutros : pedidosHistoricoFinalizados).map((p) => {
									const ent = p.entregadorId ? entregadorById[p.entregadorId] : null;
									const isRetirada = p.tipoEntrega === "RETIRADA";
									const paySummary = computePedidoStorePaymentSummary(p);
									const isCashRetiradaPendingConfirm = p.status === "PRONTO" && isRetirada && paySummary.cashDueCents > 0;
									const isPaidRetiradaPendingConfirm = p.status === "PRONTO" && isRetirada && paySummary.cashDueCents === 0;
									const isProprio = !p.entregadorId && (p.entregadorOrigem === "PROPRIO" || lojaUsesCustomOwnDelivery && p.entregadorOrigem !== "APP");
									const optimisticCallTs = callingDriverMap[p.id];
									const isAwaitingDriver = !isRetirada && !isProprio && !p.entregadorId && !p.chegouLojaEm && (p.status === "AGUARDANDO_ENTREGADOR" || p.status === "PRONTO" && Boolean(optimisticCallTs));
									const effectiveStatus = isAwaitingDriver ? "AGUARDANDO_ENTREGADOR" : p.status;
									const callStartMs = isAwaitingDriver ? optimisticCallTs ?? new Date(p.chamadaIniciadaEm ?? p.updatedAt ?? p.createdAt).getTime() : 0;
									const remainingCallSec = isAwaitingDriver ? Math.max(0, Math.ceil((DRIVER_CALL_TIMEOUT_MS - Math.max(0, dispatchNowMs - callStartMs)) / 1e3)) : 0;
									const remMin = Math.floor(remainingCallSec / 60);
									const remSec = String(remainingCallSec % 60).padStart(2, "0");
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 space-y-3 hover:bg-[#FFF0E6]/40",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-2 text-sm",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-mono-num font-bold text-[#FF6A00]",
																children: ["#", p.id]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-neutral-300",
																children: "·"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-semibold text-neutral-900",
																children: p.clienteNome
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-neutral-300",
																children: "·"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: `text-xs font-bold ${effectiveStatus === "ENTREGUE" ? "text-emerald-600" : effectiveStatus === "NAO_DEVOLVIDO" ? "text-red-600" : effectiveStatus === "DEVOLVIDO" ? "text-amber-700" : effectiveStatus === "AGUARDANDO_ENTREGADOR" || effectiveStatus === "EM_ENTREGA" && !isProprio && !p.coletadoLojaEm ? "text-amber-600" : "text-[#FF6A00]"}`,
																children: formatOrderStatusLabel(effectiveStatus, p)
															}),
															getPedidoAdmFinalizacaoInfo(p, data.registros).finalizadoPorAdm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[10px] font-extrabold bg-amber-100 border border-amber-300 text-amber-900 px-2 py-0.5 rounded-md",
																children: "Finalizado pelo ADM"
															}),
															isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md",
																children: "RETIRAR NA LOJA · TAXA R$ 0,00"
															}),
															isProprio && !isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-[10px] font-extrabold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md",
																children: [
																	"ENTREGA PRÓPRIA · TAXA APP",
																	" ",
																	String(activeCommissionPct).replace(".", ","),
																	"% · SEM CÓDIGO 4 DÍGITOS"
																]
															}),
															p.isBrindeBtm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[10px] font-extrabold bg-[#FF6A00] text-white px-2 py-0.5 rounded-md",
																children: "🎁 BRINDE BTM · PAGO PELO APP · SEM CÓDIGO"
															}),
															renderTipoEnderecoBadge(p),
															p.codigoEntrega && !p.isBrindeBtm && !isProprio && !isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-neutral-300",
																children: "·"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-xs font-mono-num font-bold bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] px-2 py-0.5 rounded-md",
																children: ["Cód Entrega: ", p.codigoEntrega]
															})] })
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-neutral-500 mt-0.5",
														children: p.itens.map((i) => `${i.qtd}x ${i.nome}${i.montagemEscolha ? ` (${i.montagemEscolha})` : ""}`).join(", ")
													}),
													!isCashRetiradaPendingConfirm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] font-mono-num text-neutral-600 mt-1",
														children: [
															"Valor do pedido",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-neutral-900",
																children: formatCentsBRL(paySummary.totalPedidoCents)
															}),
															" ",
															"· ",
															paySummary.paymentMethodLabel,
															" · Loja recebe",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-emerald-700",
																children: formatBRL(p.valorLoja)
															}),
															effectiveStatus === "ENTREGUE" && isRetirada && paySummary.cashDueCents > 0 && paySummary.feeDeductedFromSaldoCents > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
																" ",
																"· Taxa descontada no saldo:",
																" ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
																	className: "text-red-600",
																	children: ["-", formatCentsBRL(paySummary.feeDeductedFromSaldoCents)]
																})
															] })
														]
													})
												] }), !isCashRetiradaPendingConfirm && !isPaidRetiradaPendingConfirm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex flex-wrap items-center gap-2.5",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-right mr-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "font-mono-num font-bold text-sm text-emerald-700",
															children: formatBRL(p.valorLoja)
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-neutral-500",
															children: p.pagoLoja ? isRetirada && paySummary.cashDueCents > 0 ? "Cobrado na retirada" : "Repasse pago" : "Valor que a loja recebe"
														})]
													})
												})]
											}),
											isCashRetiradaPendingConfirm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-2xl border-2 border-[#FF6A00] bg-gradient-to-br from-[#FFF4EB] via-amber-50 to-orange-100/80 p-4 space-y-3 shadow-md ring-2 ring-[#FF6A00]/25",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "animate-pulse rounded-xl bg-[#FF6A00] text-white px-4 py-3.5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "relative flex h-3.5 w-3.5 shrink-0",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-90" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-200" })]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] font-black uppercase tracking-wider text-amber-100",
																children: "Cobrar do cliente no dinheiro"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs text-white/95 font-semibold",
																children: paySummary.hasPartialCredit ? `Saldo BTM já pago: ${formatCentsBRL(paySummary.creditoUsadoCents)} · Receba o restante no caixa` : "Receba este valor do cliente antes de entregar"
															})] })]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2 sm:text-right",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, { className: "w-6 h-6 text-amber-200 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-num tabular-nums text-2xl sm:text-3xl font-black tracking-tight text-white",
																children: formatCentsBRL(paySummary.cashDueCents)
															})]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: Boolean(orderBusyById[p.id]),
														onClick: () => void runOrderAction(p.id, "Confirmar retirada", async () => {
															await onUpdatePedidoStatus(p.id, "ENTREGUE");
															setLastRetiradaReceipt({
																pedidoId: p.id,
																clienteNome: p.clienteNome || "Cliente",
																paymentMethodLabel: paySummary.paymentMethodLabel,
																cashDueCents: paySummary.cashDueCents,
																valorLojaCents: paySummary.valorLojaCents,
																feeDeductedFromSaldoCents: paySummary.feeDeductedFromSaldoCents,
																creditToSaldoCents: paySummary.creditToSaldoCents,
																taxaLojaCents: paySummary.taxaLojaCents
															});
															onNotify?.("ok", paySummary.feeDeductedFromSaldoCents > 0 ? `Retirada #${p.id} confirmada! Recebido ${formatCentsBRL(paySummary.cashDueCents)} em dinheiro · Líquido ${formatCentsBRL(paySummary.valorLojaCents)} (taxa de ${formatCentsBRL(paySummary.feeDeductedFromSaldoCents)} descontada do seu saldo).` : `Retirada #${p.id} confirmada! Recebido ${formatCentsBRL(paySummary.cashDueCents)} em dinheiro · Líquido ${formatCentsBRL(paySummary.valorLojaCents)}.`);
														}),
														className: "w-full min-h-[48px] px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-sm sm:text-base font-black inline-flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 shrink-0" }), orderBusyById[p.id] ? "Finalizando retirada..." : `Confirmar Retirada · ${formatCentsBRL(paySummary.cashDueCents)}`]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "rounded-xl bg-white/90 border border-[#FFD6BA] px-3 py-2 text-[11px] text-neutral-700 leading-relaxed",
														children: paySummary.feeDeductedFromSaldoCents > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
															"Após confirmar: seu valor líquido será",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "font-mono-num text-emerald-700",
																children: formatCentsBRL(paySummary.valorLojaCents)
															}),
															" ",
															"e será descontada uma taxa de",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "font-mono-num text-[#FF6A00]",
																children: formatCentsBRL(paySummary.feeDeductedFromSaldoCents)
															}),
															" ",
															"no seu saldo."
														] }) : paySummary.creditToSaldoCents > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
															"Após confirmar: você recebe",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "font-mono-num text-neutral-900",
																children: formatCentsBRL(paySummary.cashDueCents)
															}),
															" ",
															"em dinheiro e entra",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
																className: "font-mono-num text-emerald-700",
																children: ["+", formatCentsBRL(paySummary.creditToSaldoCents)]
															}),
															" ",
															"no seu saldo (líquido",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "font-mono-num text-emerald-700",
																children: formatCentsBRL(paySummary.valorLojaCents)
															}),
															", taxa de ",
															formatCentsBRL(paySummary.taxaLojaCents),
															" já descontada)."
														] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
															"Após confirmar: seu valor líquido será",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "font-mono-num text-emerald-700",
																children: formatCentsBRL(paySummary.valorLojaCents)
															}),
															" ",
															"(sem desconto adicional no saldo)."
														] })
													})
												]
											}),
											isPaidRetiradaPendingConfirm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "rounded-2xl border border-emerald-300 bg-emerald-50/90 p-3.5 space-y-2.5",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wide text-emerald-800 bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 rounded-md",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }),
															"Já pago no app (",
															paySummary.paymentMethodLabel,
															") · Não cobrar"
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs text-emerald-950 mt-1 font-mono-num",
														children: [
															"Entra líquido no seu saldo:",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-emerald-700 text-sm",
																children: formatCentsBRL(paySummary.valorLojaCents)
															})
														]
													})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: Boolean(orderBusyById[p.id]),
														onClick: () => void runOrderAction(p.id, "Confirmar retirada", async () => {
															await onUpdatePedidoStatus(p.id, "ENTREGUE");
															setLastRetiradaReceipt({
																pedidoId: p.id,
																clienteNome: p.clienteNome || "Cliente",
																paymentMethodLabel: paySummary.paymentMethodLabel,
																cashDueCents: 0,
																valorLojaCents: paySummary.valorLojaCents,
																feeDeductedFromSaldoCents: 0,
																creditToSaldoCents: paySummary.creditToSaldoCents,
																taxaLojaCents: paySummary.taxaLojaCents
															});
															onNotify?.("ok", `Retirada #${p.id} confirmada! Pedido já pago via ${paySummary.paymentMethodLabel} · ${formatCentsBRL(paySummary.valorLojaCents)} creditado no seu saldo.`);
														}),
														className: "min-h-[42px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }), orderBusyById[p.id] ? "Finalizando..." : "Confirmar Retirada (Já Pago)"]
													})]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2.5",
												children: [
													effectiveStatus === "PRONTO" && !isRetirada && !isProprio && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: Boolean(orderBusyById[p.id]),
														onClick: () => void handleChamarEntregadorClick(p),
														className: "h-9 px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.98] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs transition-all disabled:opacity-50",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-3.5 h-3.5 shrink-0" }), "Chamar Entregador"]
													}),
													isAwaitingDriver && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "h-9 px-3 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 text-xs font-extrabold inline-flex items-center gap-1.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 shrink-0" }),
															"Aguardando (",
															remMin,
															":",
															remSec,
															")"
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: Boolean(orderBusyById[p.id]),
														onClick: () => void runOrderAction(p.id, "Destravar chamada", async () => {
															setCallingDriverMap((prev) => {
																const next = { ...prev };
																delete next[p.id];
																return next;
															});
															if (onExpirarChamadaEntregador) await onExpirarChamadaEntregador(p.id, true);
															else await onUpdatePedidoStatus(p.id, "PRONTO");
														}),
														className: "h-9 px-3 rounded-lg bg-white hover:bg-[#FFF0E6] border border-[#FF6A00]/40 text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5 shrink-0" }), "Cancelar Chamada"]
													})] }),
													p.status === "PRONTO" && isProprio && !isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: Boolean(orderBusyById[p.id]),
														onClick: () => void runOrderAction(p.id, "Saiu para entrega", () => onUpdatePedidoStatus(p.id, "EM_ENTREGA", "PROPRIO")),
														className: "min-h-[36px] py-1.5 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold disabled:opacity-50",
														children: "Saiu para entrega"
													}),
													p.status === "EM_ENTREGA" && isProprio && !isRetirada && !isPedidoLockedByAppDriver(p) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: Boolean(orderBusyById[p.id]),
														onClick: () => void runOrderAction(p.id, "Finalizar entrega", () => onUpdatePedidoStatus(p.id, "ENTREGUE", "PROPRIO")),
														className: "min-h-[36px] py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold disabled:opacity-50",
														children: orderBusyById[p.id] ? "Finalizando..." : "Finalizar Entrega (Sem Senha)"
													}),
													isPedidoLockedByAppDriver(p) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: `h-9 px-3 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 border ${p.coletadoLojaEm ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-amber-50 border-amber-300 text-amber-900"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-3.5 h-3.5 shrink-0" }), p.coletadoLojaEm ? "Saiu para entrega (com entregador)" : p.chegouLojaEm ? "Entregador chegou na loja" : "Entregador indo buscar na loja"]
													}),
													(p.status === "PRONTO" || p.status === "AGUARDANDO_ENTREGADOR" || p.status === "EM_ENTREGA" && isProprio) && !isPedidoLockedByAppDriver(p) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: Boolean(orderBusyById[p.id]),
														onClick: () => void runOrderAction(p.id, "Cancelar pedido", () => onUpdatePedidoStatus(p.id, "CANCELADO")),
														className: "h-9 px-3 rounded-lg bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 text-xs font-extrabold disabled:opacity-50",
														children: "Cancelar"
													}),
													!isPedidoLockedByAppDriver(p) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: Boolean(orderBusyById[p.id]),
														onClick: () => setDeleteConfirmPedido(p),
														className: "h-9 px-3 rounded-lg bg-[#FFF0E6] border border-[#FF6A00]/30 text-[#FF6A00] hover:bg-[#FFE3D1] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-50",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), "Excluir"]
													})
												]
											}),
											renderOrderActionError(p.id),
											Boolean(p.chegouLojaEm) && !p.coletadoLojaEm && p.status !== "ENTREGUE" && p.status !== "CANCELADO" && calculateStoreWaitFee(p.chegouLojaEm, dispatchNowMs).overFreeLimit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2.5 text-xs font-extrabold text-amber-900 flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Entregador aguardando há mais de 15 min, taxa de espera será aplicada no final" })]
											}),
											isAwaitingDriver && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2.5 text-xs text-amber-950 space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "font-extrabold text-amber-900 flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" }), driverCallNoticeByPedido[p.id] || "Entregador chamado! Aguardando ele aceitar."]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-amber-800",
													children: [
														"Se nenhum entregador aceitar em",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
															className: "font-mono-num",
															children: [
																remMin,
																":",
																remSec
															]
														}),
														", o botão “Chamar Entregador” volta automaticamente para tentar de novo."
													]
												})]
											}),
											effectiveStatus === "PRONTO" && !isRetirada && !isProprio && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-[#FFF0E6] border border-[#FF6A00]/40 rounded-xl px-3 py-2 text-xs font-bold text-[#FF6A00]",
												children: [
													"Pedido pronto para coleta — clique em “Chamar Entregador” para avisar o entregador mais próximo (ele falará",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-num",
														children: ["#", p.id]
													}),
													" e",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: p.clienteNome }),
													" no balcão)."
												]
											}),
											p.status === "EM_ENTREGA" && !isRetirada && !isProprio && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `rounded-xl px-3 py-2 text-xs font-bold border ${p.coletadoLojaEm ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-amber-50 border-amber-300 text-amber-900"}`,
												children: p.coletadoLojaEm ? "Pedido coletado na loja — entregador a caminho do cliente." : p.chegouLojaEm ? `Entregador chegou na loja! Confirme o número #${p.id} (${p.clienteNome}) ao entregar a sacola.` : `Entregador aceitou e está indo buscar na loja — ainda não retirou o pedido #${p.id} (${p.clienteNome}).`
											}),
											p.status === "EM_ENTREGA" && !isProprio && !isRetirada && (Boolean(p.coletadoLojaEm) || Boolean(p.codigoDevolucaoLoja)) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3 space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-extrabold text-[#FF6A00] inline-flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4 shrink-0" }), "Devolução na Loja (Código de 4 dígitos)"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: busy || returnCodeBusyId === p.id,
														onClick: () => void handleGenerateReturnCode(p.id),
														className: "min-h-[34px] py-1.5 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold text-center leading-tight disabled:opacity-50",
														children: returnCodeBusyId === p.id ? "Gerando..." : p.codigoDevolucaoLoja ? "Ver / Manter Código" : "Gerar Código de Devolução (4 dígitos)"
													})]
												}), p.codigoDevolucaoLoja && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-white border-2 border-[#FF6A00] rounded-lg px-3 py-2 flex items-center justify-between gap-2 text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-neutral-700",
														children: "Informe este código ao entregador somente ao receber a encomenda de volta:"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-num text-lg font-extrabold tracking-widest text-[#FF6A00]",
														children: p.codigoDevolucaoLoja
													})]
												})]
											}),
											p.status === "EM_ENTREGA" && p.trocaVeiculoStatus === "PENDENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-amber-50 border border-amber-300 rounded-xl px-3 py-2 text-xs font-bold text-amber-900 inline-flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), "Entregador informou veículo quebrado e pediu repasse ao Suporte. Aguardando decisão do Suporte."]
											}),
											p.status === "EM_ENTREGA" && !isProprio && !isRetirada && (p.devolucaoStatus === "AGUARDANDO_DEVOLUCAO" || Boolean(p.chegouClienteEm)) && onResolveOrderReturn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-red-50 border border-red-300 rounded-xl p-3 space-y-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2 text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-extrabold text-red-800 inline-flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4 shrink-0" }), p.devolucaoStatus === "AGUARDANDO_DEVOLUCAO" ? "Cliente não localizado após 15 min — Devolução em andamento" : "Entregador chegou no endereço e aguarda cliente (15 min)"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-num font-bold text-emerald-800",
														children: [
															"Taxa 75%:",
															" ",
															formatBRL(fromCents(Math.round(toCents(p.valorEntregador) * 75 / 100)))
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: busy,
														onClick: () => onResolveOrderReturn(p.id, "DEVOLVIDO"),
														className: "h-9 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold",
														children: "Confirmar Encomenda Devolvida"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: busy,
														onClick: () => onResolveOrderReturn(p.id, "NAO_DEVOLVIDO"),
														className: "h-9 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold",
														children: "Reportar: Entregador Não Devolveu"
													})]
												})]
											}),
											p.status === "DEVOLVIDO" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-amber-50 border border-amber-300 rounded-xl px-3 py-2 text-xs font-bold text-amber-900",
												children: [
													"Encomenda devolvida à loja — pagamento do entregador calculado (",
													formatBRL(p.valorEntregador),
													")."
												]
											}),
											p.status === "NAO_DEVOLVIDO" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "bg-red-50 border border-red-300 rounded-xl px-3 py-2 text-xs font-bold text-red-800",
												children: "Devolução não realizada pelo entregador — ocorrência registrada com desconto e suspensão."
											}),
											isProprio && !isRetirada && !isPedidoLockedByAppDriver(p) && p.status !== "ENTREGUE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-xs text-emerald-900",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
														"Entrega Própria (Taxa App ",
														String(activeCommissionPct).replace(".", ","),
														"%",
														" ",
														"· 100% do frete é da loja · Sem código de 4 dígitos):"
													] }),
													" ",
													p.enderecoEntrega,
													" · Pagamento: ",
													p.formaPagamento
												]
											}),
											ent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DriverAvatarCard, { entregador: ent }),
											renderClimaProofAndUnlock(p),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderChatBox, {
												pedidoId: p.id,
												mensagens: data.pedidoMensagens ?? [],
												remetenteTipo: "LOJA",
												remetenteNome: loja.nome,
												clienteFotoUrl: data.clientes.find((c) => c.id === p.clienteId)?.fotoUrl,
												onSendMessage: handleSendChatMessage,
												climaRegistro: p.climaRegistro
											})
										]
									}, p.id);
								}), (pedidosViewTab === "ativos" ? pedidosAtivosOutros : pedidosHistoricoFinalizados).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-6 text-center text-sm text-neutral-500",
									children: pedidosViewTab === "ativos" ? "Nenhum pedido pronto ou em rota no momento." : "Nenhum pedido finalizado no histórico ainda."
								})]
							})
						]
					})
				] })]
			})] }),
			openStoreWeatherModal && loja && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: weatherOverlayRef,
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Clima na Região da Loja",
				className: "fixed inset-0 z-[1350] bg-white sm:bg-black/60 sm:backdrop-blur-xs flex flex-col sm:items-center sm:justify-center sm:p-4 overflow-hidden",
				onClick: () => setOpenStoreWeatherModal(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full h-full sm:h-auto sm:max-h-[90dvh] sm:max-w-lg bg-white sm:border-2 sm:border-[#FF6A00] sm:rounded-3xl sm:shadow-2xl flex flex-col overflow-hidden",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "bg-[#FF6A00] px-4 sm:px-5 pt-[max(env(safe-area-inset-top),14px)] pb-3.5 flex items-center gap-3 text-white shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setOpenStoreWeatherModal(false),
								"aria-label": "Voltar",
								className: "min-h-[44px] px-3 rounded-xl bg-white/20 hover:bg-white/30 text-white text-sm font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer touch-manipulation",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Voltar" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm sm:text-base font-extrabold leading-tight truncate",
										children: loja.ativa ? "Atualizar Clima na Região" : "Antes de abrir a loja"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-white/90 truncate",
										children: "Sincronizado com entregadores e clientes"
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-5 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeatherResponsibilityWarningBox, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 text-xs space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold text-[#FF6A00]",
											children: "Situação sincronizada na sua região agora:"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-neutral-700",
											children: [
												"Entregadores:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-red-700",
													children: [regionalWeather.totalMauTempoDrivers, " marcaram Mau tempo"]
												}),
												" ",
												"·",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-emerald-700",
													children: [regionalWeather.totalTempoBomDrivers, " marcaram Tempo bom"]
												}),
												"."
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-neutral-700",
											children: [
												"Outras lojas: ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: regionalWeather.totalMauTempoLojas }),
												" Mau tempo ·",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: regionalWeather.totalTempoBomLojas }),
												" Tempo bom."
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs sm:text-sm font-extrabold text-neutral-900",
											children: "Como está o tempo na sua região? (escolha obrigatória)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: `flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-colors touch-manipulation ${selectedStoreClima === "TEMPO_BOM" ? "bg-emerald-50 border-emerald-600" : "bg-white border-neutral-200 hover:border-[#FF6A00]"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "radio",
													name: "loja-clima-abrir",
													checked: selectedStoreClima === "TEMPO_BOM",
													onChange: () => setSelectedStoreClima("TEMPO_BOM"),
													className: "w-5 h-5 accent-emerald-600 shrink-0"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-5 h-5 text-emerald-600 shrink-0" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs sm:text-sm",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-extrabold text-neutral-900 block",
														children: "Tempo bom na minha região"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs text-neutral-600",
														children: "Condições normais para entregas."
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: `flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-colors touch-manipulation ${selectedStoreClima === "MAU_TEMPO" ? "bg-red-50 border-red-600" : "bg-white border-neutral-200 hover:border-red-400"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "radio",
													name: "loja-clima-abrir",
													checked: selectedStoreClima === "MAU_TEMPO",
													onChange: () => setSelectedStoreClima("MAU_TEMPO"),
													className: "w-5 h-5 accent-red-600 shrink-0"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-5 h-5 text-red-600 shrink-0" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs sm:text-sm",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-extrabold text-red-900 block",
														children: "Mau tempo na minha região"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs text-red-800",
														children: "Chuva forte, barro ou estradas ruins na região."
													})]
												})
											]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "shrink-0 bg-white border-t border-[#FFE5D4] px-5 pt-3 pb-[max(env(safe-area-inset-bottom),16px)] flex items-center gap-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setOpenStoreWeatherModal(false),
								className: "min-h-[50px] px-4 rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-sm font-bold cursor-pointer touch-manipulation",
								children: "Cancelar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: !selectedStoreClima || busy,
								onClick: handleConfirmOpenStoreWithWeather,
								className: "flex-1 min-h-[50px] px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold disabled:opacity-45 cursor-pointer touch-manipulation",
								children: loja.ativa ? "Confirmar clima" : "Confirmar e abrir loja"
							})]
						})
					]
				})
			}), document.body),
			outOfHoursConfirmModal && loja && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Fora do horário normal",
				className: "fixed inset-0 z-[1350] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4",
				onClick: () => setOutOfHoursConfirmModal(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md bg-white border-2 border-[#FF6A00] rounded-3xl shadow-2xl overflow-hidden",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] px-5 py-4 flex items-center justify-between gap-2 text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm sm:text-base font-extrabold leading-tight",
								children: "Fora do horário normal"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setOutOfHoursConfirmModal(false),
							"aria-label": "Fechar",
							className: "w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm sm:text-base font-extrabold text-neutral-900 leading-snug",
								children: "Você está fora do seu horário normal. Deseja abrir mesmo assim?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-neutral-600 leading-relaxed",
								children: [
									"Horário cadastrado (",
									lojaTodayScheduleLabel,
									"). O cronômetro de inatividade (",
									inactivityDurationMin,
									" min) continuará valendo normalmente."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setOutOfHoursConfirmModal(false),
									className: "h-12 rounded-2xl bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 text-neutral-800 text-sm font-black cursor-pointer",
									children: "NÃO"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: busy,
									onClick: () => void handleConfirmOpenOutOfHours(),
									className: "h-12 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-black shadow-sm disabled:opacity-50 cursor-pointer",
									children: "SIM"
								})]
							})
						]
					})]
				})
			}), document.body),
			pendingDeliverySwitchOwnDriver !== null && loja && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Atenção antes de trocar",
				className: "fixed inset-0 z-[1350] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4",
				onClick: () => setPendingDeliverySwitchOwnDriver(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md bg-white border-2 border-[#FF6A00] rounded-3xl shadow-2xl overflow-hidden",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] px-5 py-4 flex items-center justify-between gap-2 text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm sm:text-base font-extrabold leading-tight",
								children: "Atenção antes de trocar"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPendingDeliverySwitchOwnDriver(null),
							"aria-label": "Fechar",
							className: "w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm sm:text-base font-extrabold text-neutral-900 leading-snug",
								children: [
									"Se você trocar para",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#FF6A00]",
										children: pendingDeliverySwitchOwnDriver ? "Entrega PRÓPRIA" : "Entrega do APP"
									}),
									", você só poderá trocar novamente daqui a",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[#FF6A00]",
										children: [36, " horas"]
									}),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-neutral-600 leading-relaxed",
								children: "Deseja confirmar a troca do modo de entrega agora? Caso precise mudar antes das 36 horas, será necessário solicitar ao Suporte."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPendingDeliverySwitchOwnDriver(null),
									className: "h-12 rounded-2xl bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 text-neutral-800 text-sm font-black cursor-pointer",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: busy,
									onClick: () => {
										const target = pendingDeliverySwitchOwnDriver;
										setPendingDeliverySwitchOwnDriver(null);
										executeToggleDeliveryMode(target);
									},
									className: "h-12 rounded-2xl bg-gradient-to-r from-[#FF6A00] to-[#E64D00] hover:from-[#F25C00] hover:to-[#D94500] text-white text-sm font-black shadow-sm disabled:opacity-50 cursor-pointer",
									children: "Sim, trocar"
								})]
							})
						]
					})]
				})
			}), document.body),
			unlockClientModal && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: unlockClientOverlayRef,
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Corrigir Estrada de chão com Prova",
				className: "fixed inset-0 z-[1350] bg-white sm:bg-black/60 sm:backdrop-blur-xs flex flex-col sm:items-center sm:justify-center sm:p-4 overflow-hidden",
				onClick: () => {
					if (!unlockBusy) setUnlockClientModal(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full h-full sm:h-auto sm:max-h-[90dvh] sm:max-w-md bg-white sm:border-2 sm:border-red-500 sm:rounded-3xl sm:shadow-2xl flex flex-col overflow-hidden",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "bg-red-700 px-4 sm:px-5 pt-[max(env(safe-area-inset-top),14px)] pb-3.5 flex items-center gap-3 text-white shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: unlockBusy,
								onClick: () => setUnlockClientModal(null),
								"aria-label": "Voltar",
								className: "min-h-[44px] px-3 rounded-xl bg-white/20 hover:bg-white/30 text-white text-sm font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-50 touch-manipulation",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Voltar" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm sm:text-base font-extrabold leading-tight truncate",
									children: "Corrigir Estrada de chão"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-6 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-neutral-700 leading-relaxed",
								children: [
									"Cliente: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: unlockClientModal.clienteNome }),
									". Esta correção destrava o endereço do cliente para ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Estrada pavimentada" }),
									" e fica registrada com sua prova no histórico imutável."
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-sm font-extrabold text-neutral-800",
									children: "Descreva a prova"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 4,
									value: unlockProvaInput,
									onChange: (e) => setUnlockProvaInput(e.target.value),
									placeholder: "Ex: foto do calçamento / rua asfaltada confirmada pelo cliente...",
									className: "w-full p-4 rounded-2xl border-2 border-neutral-300 text-base focus:outline-none focus:border-red-600 resize-none"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "shrink-0 bg-white border-t border-neutral-200 px-5 pt-3 pb-[max(env(safe-area-inset-bottom),16px)] flex items-center gap-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: unlockBusy,
								onClick: () => setUnlockClientModal(null),
								className: "min-h-[50px] px-4 rounded-2xl bg-neutral-100 text-neutral-700 text-sm font-bold cursor-pointer touch-manipulation",
								children: "Cancelar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: unlockBusy || unlockProvaInput.trim().length < 5,
								onClick: handleUnlockClientEstradaChao,
								className: "flex-1 min-h-[50px] px-4 rounded-2xl bg-red-700 hover:bg-red-800 text-white text-sm font-extrabold disabled:opacity-45 cursor-pointer touch-manipulation",
								children: unlockBusy ? "Salvando..." : "Confirmar correção"
							})]
						})
					]
				})
			}), document.body),
			deleteConfirmPedido && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": `Excluir Pedido ${deleteConfirmPedido.id}`,
				onClick: () => {
					if (deletingPedidoId === null) setDeleteConfirmPedido(null);
				},
				className: "fixed inset-0 z-[1350] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "bg-white border-2 border-red-600 rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-red-600 text-white px-5 py-4 flex items-center justify-between gap-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-extrabold truncate",
								children: ["Excluir Pedido #", deleteConfirmPedido.id]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: deletingPedidoId !== null,
							onClick: () => setDeleteConfirmPedido(null),
							"aria-label": "Fechar confirmação",
							className: "w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-base font-extrabold text-neutral-900",
								children: "Tem certeza que quer excluir?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-neutral-600",
								children: [
									"Pedido ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "font-mono-num",
										children: ["#", deleteConfirmPedido.id]
									}),
									" de",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: deleteConfirmPedido.clienteNome }),
									" (",
									formatBRL(deleteConfirmPedido.valorTotal),
									"). Essa ação apaga o pedido permanentemente."
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: deletingPedidoId !== null,
								onClick: () => setDeleteConfirmPedido(null),
								className: "h-12 px-4 rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-sm font-extrabold cursor-pointer",
								children: "Não, voltar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: deletingPedidoId !== null,
								onClick: () => void handleConfirmDeletePedido(),
								className: "h-12 px-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold disabled:opacity-50 cursor-pointer",
								children: deletingPedidoId !== null ? "Excluindo..." : "Sim, excluir"
							})]
						})]
					})]
				})
			}), document.body),
			pinGateModal && loja && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LojaPinModal, {
				open: Boolean(pinGateModal),
				mode: pinGateModal.mode,
				lojaId: loja.id,
				lojaNome: loja.nome,
				targetLabel: pinGateModal.targetLabel,
				initialLockedUntil: storePanelPinLockedUntil,
				apiFetch,
				onClose: () => setPinGateModal(null),
				onSuccess: ({ mode }) => {
					const modalData = pinGateModal;
					setPinGateModal(null);
					setHasStorePanelPin(true);
					setStorePanelPinLockedUntil(null);
					if (mode === "create") onNotify?.("ok", `PIN de 4 dígitos da loja ${loja.nome} criado com sucesso!`);
					else if (mode === "change") onNotify?.("ok", `PIN da loja ${loja.nome} alterado com sucesso!`);
					if (modalData.targetSection) {
						navigateToSection(modalData.targetSection);
						modalData.afterUnlock?.();
					}
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreLogoCropModal, {
				open: Boolean(logoCropModal),
				imageSrc: logoCropModal?.src ?? null,
				title: logoCropModal?.target === "branch" ? "Ajustar e cortar logo da nova loja" : "Ajustar e cortar logo da loja",
				onCancel: () => setLogoCropModal(null),
				onConfirm: handleConfirmLogoCrop
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmailVerificationModal, {
				pending: pendingVerify,
				busy,
				onClose: () => setPendingVerify(null),
				onVerifyCode: onVerifyEmailCode,
				onResendCode: onResendEmailCode
			})
		]
	});
};
export { LojaApp };
