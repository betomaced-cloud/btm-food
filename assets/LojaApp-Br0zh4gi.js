import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { An as Calendar, Bn as Banknote, C as Trash2, Cn as ChevronRight, Ct as LoaderCircle, D as Tag, Dn as Check, Dt as KeyRound, E as Thermometer, En as ChefHat, H as RefreshCw, J as Plus, Kn as ArrowLeft, Kt as Eye, Ln as Bike, M as SlidersHorizontal, Mn as Building2, Mt as House, N as ShoppingBag, Nt as History, O as Sun, P as ShieldCheck, Qt as Download, R as Search, Tn as ChevronDown, V as RotateCcw, X as Phone, Xn as require_react, Yt as EllipsisVertical, Z as Pencil, Zt as Droplets, _ as UserPlus, _n as CirclePlus, _t as LogOut, a as Wind, bn as CircleCheck, cn as Cloud, dn as CloudLightning, en as Delete, et as PackageCheck, fn as CloudFog, g as UserX, i as Wrench, it as Minus, k as Store, kn as Camera, kt as Image$1, l as Wallet, ln as CloudSun, lt as MessageCircle, m as Users, mn as Clock, mt as MapPin, n as ZoomIn, nn as Crop, ot as MessageSquare, p as UtensilsCrossed, pn as CloudDrizzle, q as Printer, qn as ArrowLeftRight, qt as EyeOff, r as X, s as WifiOff, t as ZoomOut, un as CloudRain, v as UserCheck, vn as CirclePlay, vt as LogIn, wn as ChevronLeft, wt as Link2, x as TriangleAlert, yn as CirclePause, yt as Lock, zn as BellRing } from "./vendor-icons-CWGYxHAT.js";
import { d as require_react_dom } from "./vendor-maps-Dpyz2Inr.js";
import { n as isNativeCameraAvailable, t as captureNativePhoto } from "./native-camera-CxN5LUue.js";
import { At as COLAB_USER_PIN_NOT_CONFIGURED_MSG, Bt as listLojaColaboradores, C as PasswordInput, Ft as checkLojaColaboradorUsernameAvailable, Gt as toggleLojaColaboradorAtivo, Ht as saveLojaColaboradorUserPin, It as createLojaColaborador, Jt as validateLojaColaboradorUsername, Kt as updateLojaColaboradorPermissao, Lt as deleteLojaColaborador, Mt as LOJA_COLABORADOR_PERMISSOES_LIST, Nt as appendLojaHistorico, Pt as changeLojaColaboradorPassword, Rt as getLojaColaboradorUserPinStatus, S as GfoodBellAndMenu, Ut as subscribeLojaColaboradorPermissoes, Vt as normalizeLojaColaboradorPermissoes, Wt as subscribeLojaHistorico, Yt as verifyLojaColaboradorUserPin, _n as isProtectedAdminEmailSync, _t as isOrderInProgressStatus, a as unlockLojaBellAudio, an as closeLojaNowFirestore, b as WeatherResponsibilityWarningBox, cn as syncLojaInactivityDeadlineKeepalive, en as normalizeLojaId, f as AddressPinMap, g as geocodeBrazilianAddressClient, gn as isProtectedAdminEmailAccount, ht as EMPTY_MAINTENANCE_CONFIG, i as stopLojaOrderBellAlert, jt as DEFAULT_LOJA_COLABORADOR_PERMISSOES, k as useMobileFullscreenOverlay, p as CepAddressInput, qt as validateLojaColaboradorPassword, r as requestLojaNotificationPermission, sn as resolveLojaDocId, t as getLojaNotificationPermission, tn as shouldShowLinkStoreScreen, y as OrderClimaProofCard, yt as resolveMaintenanceForLocation, zt as getLojaColaboradoresPinMap } from "./vite-entry-DYrpOpYz.js";
import { t as require_jsx_runtime } from "./vendor-react-D2INy1bo.js";
import { $t as isDeliveryCategory, At as getAvailableDriversForStore, B as LOJA_PAUSA_MOTIVO_NAO_ATENDEU, Bt as getPedidoAdmFinalizacaoInfo, C as DEFAULT_TAXA_LOJA_APP_PCT, Ct as formatLojaCountdownMMSS, Dt as formatWeightKg, Fn as sanitizeLojaHorariosSemana, G as STORE_CATEGORY_PRESETS, I as LOJA_INACTIVITY_TIMEOUT_MS, Jt as getTodayLojaScheduleLabel, L as LOJA_LOCKED_BY_DRIVER_ERROR, Mn as parseGfoodPlatformRules, Ot as fromCents, P as LOJA_DIAS_SEMANA_LIST, R as LOJA_ORDER_RING_TIMEOUT_MS, Rn as toCents, S as DEFAULT_LOJA_HORARIOS_SEMANA, St as formatDateTime, T as DRIVER_CALL_TIMEOUT_MS, Xt as hasConfiguredLojaSchedule, Yn as isValidNonZeroCoords, _t as formatBRL, bt as formatCentsBRL, et as buildLojaInactivityPauseReason, hn as isWithinLojaSchedule, in as isPedidoConfirmedPaid, on as isPedidoLockedByAppDriver, pt as computePedidoStorePaymentSummary, r as ALEGRE_ES_CENTER, st as calculateStoreWaitFee, tn as isFarmaciaCategory, u as BTMFOOD_ICON_LOJA_URL, ut as clampLojaInactivityMinutes, wt as formatOrderStatusLabel, xn as normalizeStoreSignupCategory, xt as formatClimaDeclaracaoLabel, z as LOJA_PAUSA_MOTIVO_FORA_HORARIO } from "./btm-BUD3lQvv.js";
import { C as getTodayIsoDateLocal, D as printLojaFinanceiroClosing, S as getFinanceiroOrderDate, T as normalizeFinanceiroTaxaPct, a as fetchStoreRepasses, b as formatIsoDateBR, c as subscribeStoreRepasses, d as buildLojaFinanceiroMensalHistory, h as computeStoreUnifiedRepasseSummary, i as fetchStoreFinanceiroPedidos, m as computeFinanceiroOrderSplit, v as exportLojaFinanceiroPdf, w as isFinanceiroPaidOrder, y as formatFinanceiroTaxaPct } from "./financeiro-repasses-db-B22k-rb8.js";
import { o as auth } from "./firebase-NJ3-ie6g.js";
import { n as OrderChatBox, t as EmailVerificationModal } from "./EmailVerificationModal-BwY7bhpd.js";
// src/assets/images/loja_delivery_backdrop_1797469935563.jpg
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var loja_delivery_backdrop_1797469935563_default = "/assets/loja_delivery_backdrop_1797469935563-tBTDYwa-.jpg";
// src/assets/images/loja_welcome_hero_1798671330126.jpg
var loja_welcome_hero_1798671330126_default = "/assets/loja_welcome_hero_1798671330126-Da09-Agv.jpg";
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
// src/components/LojaFinanceiroMensalCard.tsx
var LojaFinanceiroMensalCard = ({ lojaId, lojaNome, pedidos, taxaPct = DEFAULT_TAXA_LOJA_APP_PCT }) => {
	const safeLojaId = Number(lojaId);
	const activeTaxaPct = normalizeFinanceiroTaxaPct(taxaPct);
	const [directPedidos, setDirectPedidos] = (0, import_react.useState)(null);
	const [loadingPedidos, setLoadingPedidos] = (0, import_react.useState)(false);
	const [repassesMap, setRepassesMap] = (0, import_react.useState)({});
	const [loadingStatus, setLoadingStatus] = (0, import_react.useState)(false);
	const [exportOpen, setExportOpen] = (0, import_react.useState)(false);
	const loadStoreFinanceiroData = (0, import_react.useCallback)(async () => {
		if (!Number.isInteger(safeLojaId) || safeLojaId <= 0) {
			setDirectPedidos([]);
			setRepassesMap({});
			return;
		}
		setLoadingPedidos(true);
		setLoadingStatus(true);
		try {
			const [ordersRes, repassesRes] = await Promise.allSettled([fetchStoreFinanceiroPedidos(safeLojaId), fetchStoreRepasses(safeLojaId)]);
			if (ordersRes.status === "fulfilled") setDirectPedidos(ordersRes.value);
			if (repassesRes.status === "fulfilled") setRepassesMap(repassesRes.value);
		} finally {
			setLoadingPedidos(false);
			setLoadingStatus(false);
		}
	}, [safeLojaId]);
	(0, import_react.useEffect)(() => {
		setDirectPedidos(null);
		setRepassesMap({});
		loadStoreFinanceiroData();
		if (!Number.isInteger(safeLojaId) || safeLojaId <= 0) return;
		const unsubscribe = subscribeStoreRepasses(safeLojaId, (liveRepasses) => {
			setRepassesMap(liveRepasses);
			setLoadingStatus(false);
		}, () => {});
		return () => {
			unsubscribe();
		};
	}, [loadStoreFinanceiroData, safeLojaId]);
	const effectivePedidos = (0, import_react.useMemo)(() => {
		const byId = /* @__PURE__ */ new Map();
		for (const p of pedidos) if (Number(p.lojaId) === safeLojaId) byId.set(String(p.id), p);
		if (directPedidos && directPedidos.length > 0) {
			for (const p of directPedidos) if (Number(p.lojaId) === safeLojaId) byId.set(String(p.id), p);
		}
		return Array.from(byId.values());
	}, [
		directPedidos,
		pedidos,
		safeLojaId
	]);
	const history = (0, import_react.useMemo)(() => buildLojaFinanceiroMensalHistory({
		lojaId: safeLojaId,
		pedidos: effectivePedidos,
		repassesMap,
		taxaPct: activeTaxaPct
	}), [
		safeLojaId,
		effectivePedidos,
		repassesMap,
		activeTaxaPct
	]);
	const currentMonthRow = history[0];
	const previousMonths = history.slice(1);
	const currentTaxaLabel = currentMonthRow ? formatFinanceiroTaxaPct(currentMonthRow.taxaPct) : formatFinanceiroTaxaPct(activeTaxaPct);
	const isLoading = loadingStatus || loadingPedidos;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white border-2 border-[#FFD6BA] rounded-3xl overflow-hidden shadow-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#FFF4EC] border-b border-[#FFD6BA] px-4 sm:px-5 py-4 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-5 h-5 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-base font-extrabold text-neutral-900",
								children: [
									"Fechamento Mensal (",
									currentMonthRow?.label,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex items-center px-2 py-0.5 rounded-md bg-white border border-[#FFD6BA] text-[11px] font-extrabold text-neutral-800",
								children: lojaNome ? `${lojaNome} · #${lojaId}` : `Loja #${lojaId}`
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-neutral-600",
							children: currentMonthRow?.status === "PAGO" && currentMonthRow.taxaPct !== activeTaxaPct ? `Taxa aplicada neste fechamento pago: ${currentTaxaLabel}% (taxa atual para pedidos novos: ${formatFinanceiroTaxaPct(activeTaxaPct)}%). Alterar a taxa vale somente para pedidos novos.` : `Taxa de ${currentTaxaLabel}% calculada apenas sobre o subtotal dos produtos. Alterar a taxa vale somente para pedidos novos.`
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-100 text-neutral-600 border border-neutral-200 text-xs font-bold",
							children: "Carregando..."
						}) : currentMonthRow?.status === "PAGO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-extrabold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }),
								"Pix pago em ",
								formatIsoDateBR(currentMonthRow.dataPix)
							]
						}) : currentMonthRow?.hasPartialPayout ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-100 text-amber-800 border border-amber-200 text-xs font-extrabold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5" }),
								"Novo pendente · Último pago em ",
								formatIsoDateBR(currentMonthRow.paidDataPix)
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-100 text-amber-800 border border-amber-200 text-xs font-extrabold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5" }), "Pix pendente"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: isLoading,
							onClick: () => void loadStoreFinanceiroData(),
							className: "h-9 px-2.5 rounded-lg bg-white border border-[#FFD6BA] hover:bg-[#FFF9F4] text-neutral-700 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50",
							title: "Recarregar pedidos pagos diretamente do banco",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Atualizar"
							})]
						}),
						currentMonthRow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setExportOpen((v) => !v),
								className: "h-9 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shadow-xs",
								title: "Imprimir ou baixar o fechamento do mês em A4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exportar" })]
							}), exportOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Fechar menu de exportação",
								className: "fixed inset-0 z-20 cursor-default",
								onClick: () => setExportOpen(false)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-0 mt-1.5 w-52 bg-white border border-neutral-200 rounded-xl shadow-lg z-30 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setExportOpen(false);
										printLojaFinanceiroClosing({
											lojaId: safeLojaId,
											lojaNome,
											row: currentMonthRow
										});
									},
									className: "w-full px-3.5 py-2 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF4EC] hover:text-[#C24A00] inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), "Imprimir fechamento (A4)"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setExportOpen(false);
										exportLojaFinanceiroPdf({
											lojaId: safeLojaId,
											lojaNome,
											row: currentMonthRow
										});
									},
									className: "w-full px-3.5 py-2 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF4EC] hover:text-[#C24A00] inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4 text-emerald-600 shrink-0" }), "Baixar PDF (A4)"]
								})]
							})] })]
						})
					]
				})]
			}), currentMonthRow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-5 space-y-4",
				children: [
					currentMonthRow.hasPartialPayout && (currentMonthRow.paidRepasseCents ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-emerald-900 font-bold",
							children: [
								"Já pago neste mês:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-mono-num",
									children: formatBRL((currentMonthRow.paidRepasseCents ?? 0) / 100)
								}),
								" ",
								"em ",
								formatIsoDateBR(currentMonthRow.paidDataPix),
								" (",
								currentMonthRow.paidPedidosCount ?? 0,
								" pedido(s))"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-amber-800 font-extrabold font-mono-num",
							children: [
								"Novo pendente: ",
								formatBRL((currentMonthRow.pendingRepasseCents ?? 0) / 100),
								" (",
								currentMonthRow.pendingPedidosCount ?? 0,
								" ped.)"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-bold uppercase text-neutral-500 block",
										children: "Subtotal dos produtos"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-sm sm:text-base font-extrabold font-mono-num text-neutral-900 mt-0.5 block",
										children: formatBRL(currentMonthRow.subtotalCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] text-neutral-500 block mt-0.5",
										children: [currentMonthRow.pedidosCount, " pedido(s) pago(s)"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] font-bold uppercase text-neutral-500 block",
										children: [
											"Taxa (",
											currentTaxaLabel,
											"%)"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-sm sm:text-base font-extrabold font-mono-num text-[#FF6A00] mt-0.5 block",
										children: ["- ", formatBRL(currentMonthRow.taxaCents / 100)]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-neutral-500 block mt-0.5",
										children: "Sobre o subtotal"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-emerald-200 bg-emerald-50 p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-bold uppercase text-emerald-800 block",
										children: "Repasse"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-sm sm:text-base font-extrabold font-mono-num text-emerald-700 mt-0.5 block",
										children: formatBRL(currentMonthRow.repasseCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] text-emerald-700/80 block mt-0.5",
										children: [
											"Subtotal − ",
											currentTaxaLabel,
											"%"
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-neutral-200 bg-white p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-bold uppercase text-neutral-500 block",
									children: "Status do Pix"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: `text-sm font-extrabold mt-0.5 block ${currentMonthRow.status === "PAGO" ? "text-emerald-700" : "text-amber-700"}`,
									children: currentMonthRow.status === "PAGO" ? "Pago" : currentMonthRow.hasPartialPayout ? "Novo pendente" : "Pendente"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-neutral-200 bg-white p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-bold uppercase text-neutral-500 block",
									children: "Data do Pix"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-sm font-extrabold font-mono-num text-neutral-900 mt-0.5 block",
									children: currentMonthRow.dataPix ? formatIsoDateBR(currentMonthRow.dataPix) : "—"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-extrabold uppercase tracking-wide text-neutral-600",
								children: "Histórico dos meses anteriores"
							})
						}), previousMonths.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-neutral-500 bg-neutral-50 border border-neutral-200 rounded-xl p-3 text-center",
							children: "Ainda não há fechamentos de meses anteriores para sua loja."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "md:hidden border border-[#FFD6BA] rounded-2xl divide-y divide-[#FFE5D4] overflow-hidden bg-white",
							children: previousMonths.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 space-y-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-extrabold text-neutral-900",
										children: row.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] font-semibold text-neutral-500",
										children: [row.pedidosCount, " pedido(s) pago(s)"]
									})] }), row.status === "PAGO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold",
										children: ["Pago · ", formatIsoDateBR(row.dataPix)]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-flex items-center px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-extrabold",
										children: "Pendente"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-1.5 text-[11px] bg-[#FFF8F3] border border-[#FFE5D4] rounded-lg p-2 font-mono-num",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-neutral-600",
											children: ["Subtotal: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-neutral-900",
												children: formatBRL(row.subtotalCents / 100)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[#FF6A00]",
											children: [
												"Taxa (",
												formatFinanceiroTaxaPct(row.taxaPct),
												"%): ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatBRL(row.taxaCents / 100) })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "col-span-2 text-emerald-700",
											children: ["Repasse: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatBRL(row.repasseCents / 100) })]
										})
									]
								})]
							}, row.periodKey))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden md:block overflow-x-auto border border-[#FFD6BA] rounded-2xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left border-collapse text-xs min-w-[540px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "bg-[#FFF4EC] text-neutral-700 text-[10px] font-extrabold uppercase border-b border-[#FFD6BA]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Mês / Ano"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-right",
											children: "Subtotal (prod.)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-right",
											children: "Taxa"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-right",
											children: "Repasse"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-center",
											children: "Status do Pix"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-center",
											children: "Data do Pix"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-[#FFE5D4]",
									children: previousMonths.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "bg-white",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3 font-extrabold text-neutral-900",
												children: [row.label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "block text-[10px] font-semibold text-neutral-500",
													children: [row.pedidosCount, " pedido(s) pago(s)"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right font-mono-num font-bold text-neutral-900",
												children: formatBRL(row.subtotalCents / 100)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3 text-right font-mono-num font-bold text-[#FF6A00]",
												children: [formatBRL(row.taxaCents / 100), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "block text-[10px] font-semibold text-neutral-500",
													children: [
														"(",
														formatFinanceiroTaxaPct(row.taxaPct),
														"%)"
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right font-mono-num font-extrabold text-emerald-700",
												children: formatBRL(row.repasseCents / 100)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-center",
												children: row.status === "PAGO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold",
													children: "Pago"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-extrabold",
													children: "Pendente"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-center font-mono-num text-neutral-700",
												children: row.status === "PAGO" ? formatIsoDateBR(row.dataPix) : "—"
											})
										]
									}, row.periodKey))
								})]
							})
						})] })]
					})
				]
			})]
		})
	});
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
function formatCountdown(ms) {
	const totalSec = Math.max(0, Math.ceil(ms / 1e3));
	const mins = Math.floor(totalSec / 60);
	const secs = totalSec % 60;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
var LojaPinModal = ({ open, mode, lojaId, lojaNome, targetLabel, initialLockedUntil, apiFetch, onClose, onSuccess, onForgotPin, customVerify, customTitle, hideForgotPin, lockoutLabelMinutes = 5 }) => {
	const [effectiveMode, setEffectiveMode] = (0, import_react.useState)(mode);
	const [step, setStep] = (0, import_react.useState)(mode === "create" ? "new" : mode === "change" ? "current" : "verify");
	const [pinSlots, setPinSlots] = (0, import_react.useState)(EMPTY_SLOTS);
	const [currentPinSaved, setCurrentPinSaved] = (0, import_react.useState)("");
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
	const submittingRef = (0, import_react.useRef)(false);
	const digits = pinSlots.join("");
	const filledCount = digits.length;
	const updateSlots = (0, import_react.useCallback)((next) => {
		pinSlotsRef.current = next;
		setPinSlots(next);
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
		setCurrentPinSaved("");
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
		updateSlots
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
					const res = customVerify ? await customVerify(pinValue) : await apiFetch(`/api/lojas/${lojaId}/pin/verify`, {
						method: "POST",
						body: JSON.stringify({ pin: pinValue })
					});
					if (res.ok && res.verified) {
						onSuccess({ mode: "verify" });
						return;
					}
					if (!customVerify && res.needsSetup) {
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
					body: JSON.stringify({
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
		currentPinSaved,
		customVerify,
		effectiveMode,
		firstNewPin,
		focusSlot,
		isLocked,
		lojaId,
		onSuccess,
		step,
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
		updateSlots
	]);
	const applyPastedText = (0, import_react.useCallback)((rawText, startIndex = 0) => {
		if (busy || isLocked) return;
		const cleaned = rawText.replace(/\D/g, "").slice(0, 4);
		if (!cleaned) return;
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
		updateSlots
	]);
	const handleDigitPress = (0, import_react.useCallback)((d) => {
		if (busy || isLocked) return;
		const firstEmpty = pinSlotsRef.current.findIndex((slot) => !slot);
		if (firstEmpty === -1) return;
		setDigitAt(firstEmpty, d, false);
	}, [
		busy,
		isLocked,
		setDigitAt
	]);
	const handleBackspace = (0, import_react.useCallback)(() => {
		if (busy || isLocked) return;
		const next = [...pinSlotsRef.current];
		for (let i = 3; i >= 0; i--) if (next[i]) {
			next[i] = "";
			updateSlots(next);
			return;
		}
	}, [
		busy,
		isLocked,
		updateSlots
	]);
	const handleClear = (0, import_react.useCallback)(() => {
		if (busy || isLocked) return;
		updateSlots([...EMPTY_SLOTS]);
		focusSlot(0);
	}, [
		busy,
		focusSlot,
		isLocked,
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
	const modalTitle = effectiveMode === "create" ? "Criar PIN da loja" : effectiveMode === "change" ? "Trocar PIN da loja" : customTitle || "PIN da loja";
	const promptSubtitle = effectiveMode === "verify" ? targetLabel ? `${targetLabel} · ${lojaNome}` : `Digite os 4 números de ${lojaNome}` : effectiveMode === "create" ? step === "new" ? `Crie um PIN de 4 dígitos para proteger ${lojaNome}` : "Repita os mesmos 4 números para confirmar" : step === "current" ? `Digite o PIN atual de ${lojaNome}` : step === "new" ? "Escolha 4 números para o novo PIN" : "Repita o novo PIN para concluir";
	if (typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: pinOverlayRef,
		role: "dialog",
		"aria-modal": "true",
		"aria-label": modalTitle,
		onClick: () => {
			if (!busy) onClose();
		},
		className: "fixed inset-0 z-[1350] bg-black/72 backdrop-blur-[10px] flex items-center justify-center p-4 overflow-y-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "relative w-full max-w-[360px] bg-[rgba(15,15,15,0.68)] backdrop-blur-[18px] border border-[rgba(255,255,255,0.18)] rounded-[28px] shadow-[0_24px_60px_rgba(0,0,0,0.6)] text-white px-6 pt-6 pb-6 space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: busy,
					onClick: onClose,
					"aria-label": "Fechar",
					className: "absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white/85 flex items-center justify-center cursor-pointer transition-colors disabled:opacity-50",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center text-center gap-2 pt-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-full bg-[rgba(255,122,0,0.2)] border border-[#FF7A00]/45 text-[#FF7A00] flex items-center justify-center shadow-[0_0_24px_rgba(255,122,0,0.25)]",
							children: effectiveMode === "create" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5" }) : effectiveMode === "change" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-5 h-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xl font-black tracking-tight text-white",
							children: modalTitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-white/70 leading-snug max-w-[260px]",
							children: promptSubtitle
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-center gap-4 py-1",
					children: [
						0,
						1,
						2,
						3
					].map((idx) => {
						const value = pinSlots[idx];
						const filled = value.length > 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => focusSlot(idx),
							className: `relative w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all cursor-text ${isLocked ? "border-red-400/70 bg-red-500/20" : filled ? "border-[#FF7A00] bg-[rgba(255,122,0,0.22)] shadow-[0_0_16px_rgba(255,122,0,0.45)] scale-105" : "border-white/30 bg-white/8 hover:border-white/50"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: `w-3.5 h-3.5 rounded-full transition-all duration-150 ${isLocked ? "bg-red-400 scale-75" : filled ? "bg-white scale-100 shadow-[0_0_8px_rgba(255,255,255,0.85)]" : "bg-white/20 scale-50"}`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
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
								onChange: (e) => handleSlotChange(idx, e.target.value),
								onKeyDown: (e) => handleSlotKeyDown(idx, e),
								onPaste: (e) => handleSlotPaste(idx, e),
								className: "absolute inset-0 w-full h-full rounded-full opacity-0 cursor-text disabled:cursor-not-allowed"
							})]
						}, idx);
					})
				}),
				errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-red-500/20 border border-red-400/45 px-3.5 py-2.5 text-center space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold text-red-100",
						children: errorMsg
					}), isLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] font-bold text-red-200 font-mono-num",
						children: [
							"Bloqueado por ",
							lockoutLabelMinutes,
							" minutos · Tente novamente em",
							" ",
							formatCountdown(remainingLockMs)
						]
					}) : attemptsLeft !== null && attemptsLeft > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-semibold text-red-200",
						children: attemptsLeft === 1 ? `Resta 1 tentativa antes do bloqueio de ${lockoutLabelMinutes} minutos.` : `Restam ${attemptsLeft} tentativas antes do bloqueio de ${lockoutLabelMinutes} minutos.`
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-3 gap-3.5 place-items-center pt-1 select-none max-w-[260px] mx-auto w-full",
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
							className: "w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-white/92 hover:bg-white active:scale-95 text-neutral-900 font-mono-num text-2xl font-black transition-all shadow-[0_6px_18px_rgba(0,0,0,0.3)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center touch-manipulation",
							children: num
						}, num)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busy || isLocked || filledCount === 0,
							onClick: handleClear,
							className: "w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 text-white/85 text-[11px] font-extrabold transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center touch-manipulation",
							children: "Limpar"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busy || isLocked,
							onClick: () => handleDigitPress("0"),
							className: "w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-white/92 hover:bg-white active:scale-95 text-neutral-900 font-mono-num text-2xl font-black transition-all shadow-[0_6px_18px_rgba(0,0,0,0.3)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center touch-manipulation",
							children: "0"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busy || isLocked || filledCount === 0,
							onClick: handleBackspace,
							"aria-label": "Apagar último dígito",
							className: "w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 text-white/85 flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer touch-manipulation",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delete, { className: "w-5 h-5" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 pt-1",
					children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-xs font-bold text-[#FFB067]",
						children: "Verificando PIN..."
					}), !hideForgotPin && onForgotPin && (step === "verify" || step === "current") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy,
						onClick: onForgotPin,
						className: "w-full min-h-[40px] rounded-full bg-white/8 hover:bg-white/16 border border-white/15 text-[#FFB067] text-xs font-extrabold cursor-pointer transition-colors touch-manipulation",
						children: "Esqueci meu PIN (entrar com senha da loja)"
					})]
				})
			]
		})
	}), document.body);
};
// src/components/LojaColaboradoresPanel.tsx
var LojaColaboradoresPanel = ({ lojaId, lojaNome, onNotify, onRequestOwnerPin }) => {
	const [colaboradores, setColaboradores] = (0, import_react.useState)([]);
	const [pinStatusMap, setPinStatusMap] = (0, import_react.useState)({});
	const [loadingList, setLoadingList] = (0, import_react.useState)(true);
	const [listError, setListError] = (0, import_react.useState)(null);
	const [openMenuColabId, setOpenMenuColabId] = (0, import_react.useState)(null);
	const [nome, setNome] = (0, import_react.useState)("");
	const [username, setUsername] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showNewPassword, setShowNewPassword] = (0, import_react.useState)(false);
	const [usernameStatus, setUsernameStatus] = (0, import_react.useState)("idle");
	const [usernameError, setUsernameError] = (0, import_react.useState)(null);
	const [savingNew, setSavingNew] = (0, import_react.useState)(false);
	const [formFeedback, setFormFeedback] = (0, import_react.useState)(null);
	const [pinModalColab, setPinModalColab] = (0, import_react.useState)(null);
	const [pinModalIsUpdate, setPinModalIsUpdate] = (0, import_react.useState)(false);
	const [pinInput, setPinInput] = (0, import_react.useState)("");
	const [pinConfirm, setPinConfirm] = (0, import_react.useState)("");
	const [pinSaving, setPinSaving] = (0, import_react.useState)(false);
	const [pinError, setPinError] = (0, import_react.useState)(null);
	const [pwdModalColab, setPwdModalColab] = (0, import_react.useState)(null);
	const [newColabPassword, setNewColabPassword] = (0, import_react.useState)("");
	const [showModalPassword, setShowModalPassword] = (0, import_react.useState)(false);
	const [pwdSaving, setPwdSaving] = (0, import_react.useState)(false);
	const [pwdError, setPwdError] = (0, import_react.useState)(null);
	const [permModalColab, setPermModalColab] = (0, import_react.useState)(null);
	const [permSavingKey, setPermSavingKey] = (0, import_react.useState)(null);
	const [permError, setPermError] = (0, import_react.useState)(null);
	const [busyColabId, setBusyColabId] = (0, import_react.useState)(null);
	const [deleteConfirmColab, setDeleteConfirmColab] = (0, import_react.useState)(null);
	const loadAll = (0, import_react.useCallback)(async () => {
		setLoadingList(true);
		setListError(null);
		try {
			const [list, pinMap] = await Promise.all([listLojaColaboradores(lojaId), getLojaColaboradoresPinMap(lojaId).catch(() => ({}))]);
			setColaboradores(list);
			setPinStatusMap(pinMap);
		} catch (err) {
			setListError(err instanceof Error ? err.message : "Não foi possível carregar os colaboradores.");
		} finally {
			setLoadingList(false);
		}
	}, [lojaId]);
	(0, import_react.useEffect)(() => {
		loadAll();
	}, [loadAll]);
	(0, import_react.useEffect)(() => {
		if (!openMenuColabId) return;
		const handleOutsideClick = (event) => {
			if (event.target?.closest?.("[data-colab-action-menu=\"true\"]")) return;
			setOpenMenuColabId(null);
		};
		const handleEsc = (event) => {
			if (event.key === "Escape") setOpenMenuColabId(null);
		};
		document.addEventListener("mousedown", handleOutsideClick);
		document.addEventListener("keydown", handleEsc);
		return () => {
			document.removeEventListener("mousedown", handleOutsideClick);
			document.removeEventListener("keydown", handleEsc);
		};
	}, [openMenuColabId]);
	(0, import_react.useEffect)(() => {
		if (!username) {
			setUsernameStatus("idle");
			setUsernameError(null);
			return;
		}
		const check = validateLojaColaboradorUsername(username);
		if (!check.valid) {
			setUsernameStatus("err");
			setUsernameError(check.error);
			return;
		}
		let active = true;
		setUsernameStatus("checking");
		setUsernameError(null);
		const timer = window.setTimeout(() => {
			checkLojaColaboradorUsernameAvailable(check.username).then((res) => {
				if (!active) return;
				if (res.available) {
					setUsernameStatus("ok");
					setUsernameError(null);
				} else {
					setUsernameStatus("err");
					setUsernameError(res.error || "esse usuário já existe, escolha outro");
				}
			}).catch(() => {
				if (!active) return;
				setUsernameStatus("err");
				setUsernameError("Erro ao verificar disponibilidade do usuário.");
			});
		}, 280);
		return () => {
			active = false;
			window.clearTimeout(timer);
		};
	}, [username]);
	const passwordCheck = validateLojaColaboradorPassword(password, {
		nome,
		username,
		lojaNome
	});
	const newModalPasswordCheck = validateLojaColaboradorPassword(newColabPassword, {
		nome: pwdModalColab?.nome,
		username: pwdModalColab?.username,
		lojaNome
	});
	const handleOpenPinModal = (colab) => {
		setOpenMenuColabId(null);
		setPinModalColab(colab);
		setPinModalIsUpdate(Boolean(pinStatusMap[colab.id]));
		setPinInput("");
		setPinConfirm("");
		setPinError(null);
	};
	const handleOpenPermModal = (colab) => {
		setOpenMenuColabId(null);
		setPermModalColab({
			...colab,
			permissoes: normalizeLojaColaboradorPermissoes(colab.permissoes)
		});
		setPermSavingKey(null);
		setPermError(null);
	};
	const handleTogglePermissao = async (colab, permissao, nextEnabled) => {
		if (permSavingKey) return;
		setPermSavingKey(permissao);
		setPermError(null);
		try {
			const updated = await updateLojaColaboradorPermissao({
				lojaId,
				colab,
				permissao,
				enabled: nextEnabled
			});
			setColaboradores((prev) => prev.map((c) => c.id === updated.id ? updated : c));
			setPermModalColab(updated);
			const itemLabel = LOJA_COLABORADOR_PERMISSOES_LIST.find((p) => p.key === permissao)?.label || permissao;
			onNotify?.("ok", `${itemLabel} ${nextEnabled ? "ligada" : "desligada"} para ${colab.nome}.`);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Não foi possível atualizar a permissão agora.";
			setPermError(msg);
			onNotify?.("err", msg);
		} finally {
			setPermSavingKey(null);
		}
	};
	const handleSaveUserPin = async (e) => {
		e.preventDefault();
		if (!pinModalColab) return;
		setPinError(null);
		const cleanPin = pinInput.replace(/\D/g, "");
		const cleanConfirm = pinConfirm.replace(/\D/g, "");
		if (!/^\d{4}$/.test(cleanPin)) {
			setPinError("Digite exatamente 4 números para o PIN.");
			return;
		}
		if (cleanPin !== cleanConfirm) {
			setPinError("Os dois PINs não coincidem.");
			return;
		}
		setPinSaving(true);
		try {
			await saveLojaColaboradorUserPin({
				lojaId,
				colab: pinModalColab,
				rawPin: cleanPin,
				isUpdate: pinModalIsUpdate
			});
			setPinStatusMap((prev) => ({
				...prev,
				[pinModalColab.id]: true
			}));
			const colabNome = pinModalColab.nome;
			const wasUpdate = pinModalIsUpdate;
			setPinModalColab(null);
			setPinInput("");
			setPinConfirm("");
			onNotify?.("ok", wasUpdate ? `PIN de ${colabNome} atualizado com sucesso!` : `PIN de ${colabNome} cadastrado com sucesso!`);
		} catch (err) {
			setPinError(err instanceof Error ? err.message : "Erro ao salvar PIN do colaborador.");
		} finally {
			setPinSaving(false);
		}
	};
	const handleCreateSubmit = async (e) => {
		e.preventDefault();
		setFormFeedback(null);
		const cleanNome = nome.trim();
		if (cleanNome.length < 2) {
			setFormFeedback({
				type: "err",
				text: "Informe o nome do colaborador."
			});
			return;
		}
		const check = validateLojaColaboradorUsername(username);
		if (!check.valid) {
			setUsernameStatus("err");
			setUsernameError(check.error);
			setFormFeedback({
				type: "err",
				text: check.error || "Nome de usuário inválido."
			});
			return;
		}
		if (usernameStatus === "err" || usernameStatus === "checking") {
			setFormFeedback({
				type: "err",
				text: usernameError || "Aguarde a verificação ou escolha outro nome de usuário."
			});
			return;
		}
		if (!passwordCheck.valid) {
			setFormFeedback({
				type: "err",
				text: passwordCheck.error || "A senha precisa ter pelo menos 8 caracteres, com letra e número."
			});
			return;
		}
		setSavingNew(true);
		try {
			const created = await createLojaColaborador({
				lojaId,
				lojaNome,
				nome: cleanNome,
				username: check.username,
				password
			});
			setColaboradores((prev) => [created, ...prev]);
			setPinStatusMap((prev) => ({
				...prev,
				[created.id]: false
			}));
			setNome("");
			setUsername("");
			setPassword("");
			setShowNewPassword(false);
			setUsernameStatus("idle");
			setUsernameError(null);
			setFormFeedback({
				type: "ok",
				text: `Colaborador ${created.nome} cadastrado com usuário "${created.username}". Clique nele na lista para cadastrar o PIN individual.`
			});
			onNotify?.("ok", `Colaborador ${created.nome} cadastrado com sucesso!`);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Erro ao cadastrar colaborador.";
			setFormFeedback({
				type: "err",
				text: msg
			});
		} finally {
			setSavingNew(false);
		}
	};
	const handleToggleAtivo = async (colab) => {
		setOpenMenuColabId(null);
		setBusyColabId(colab.id);
		try {
			const updated = await toggleLojaColaboradorAtivo({
				lojaId,
				colab,
				nextAtivo: !colab.ativo
			});
			setColaboradores((prev) => prev.map((c) => c.id === colab.id ? updated : c));
			onNotify?.("ok", updated.ativo ? `${updated.nome} foi reativado.` : `${updated.nome} foi desativado e não pode mais entrar.`);
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : "Erro ao alterar status.");
		} finally {
			setBusyColabId(null);
		}
	};
	const handleSubmitNewPassword = async (e) => {
		e.preventDefault();
		if (!pwdModalColab) return;
		setPwdError(null);
		if (!newModalPasswordCheck.valid) {
			setPwdError(newModalPasswordCheck.error || "A nova senha precisa ter pelo menos 8 caracteres, com letra e número.");
			return;
		}
		setPwdSaving(true);
		try {
			const updated = await changeLojaColaboradorPassword({
				lojaId,
				lojaNome,
				colab: pwdModalColab,
				newPassword: newColabPassword
			});
			setColaboradores((prev) => prev.map((c) => c.id === updated.id ? updated : c));
			setPwdModalColab(null);
			setNewColabPassword("");
			setShowModalPassword(false);
			onNotify?.("ok", `Senha de ${updated.nome} alterada com sucesso!`);
		} catch (err) {
			setPwdError(err instanceof Error ? err.message : "Erro ao trocar a senha.");
		} finally {
			setPwdSaving(false);
		}
	};
	const handleConfirmDeleteWithOwnerPin = (colab) => {
		setDeleteConfirmColab(null);
		onRequestOwnerPin({
			targetLabel: `Excluir colaborador ${colab.nome}`,
			afterUnlock: async () => {
				setBusyColabId(colab.id);
				try {
					await deleteLojaColaborador({
						lojaId,
						colab
					});
					setColaboradores((prev) => prev.filter((c) => c.id !== colab.id));
					setPinStatusMap((prev) => {
						const next = { ...prev };
						delete next[colab.id];
						return next;
					});
					onNotify?.("ok", `Colaborador ${colab.nome} excluído. O nome de usuário "${colab.username}" está livre novamente e o histórico foi mantido.`);
				} catch (err) {
					onNotify?.("err", err instanceof Error ? err.message : "Erro ao excluir colaborador.");
				} finally {
					setBusyColabId(null);
				}
			}
		});
	};
	const canSubmitNew = nome.trim().length >= 2 && usernameStatus === "ok" && passwordCheck.valid && !savingNew;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border-2 border-[#FFD6BA] rounded-2xl sm:rounded-3xl p-4 sm:px-5 sm:py-3.5 space-y-2.5 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 border-b border-[#FFF0E6] pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-8 h-8 rounded-lg bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm sm:text-[15px] font-extrabold text-neutral-900 whitespace-nowrap",
							children: "Cadastrar colaborador"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-neutral-500 truncate",
							children: [
								"Acesso pelo mesmo login na loja ",
								lojaNome,
								"."
							]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleCreateSubmit,
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-3 gap-2.5 items-start",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-neutral-700 mb-0.5",
										children: "Nome da pessoa *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: nome,
										onChange: (e) => {
											setNome(e.target.value);
											setFormFeedback(null);
										},
										placeholder: "Ex: Maria Silva",
										className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm focus:outline-none focus:border-[#FF6A00]"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-neutral-700 mb-0.5",
											children: "Nome de usuário *"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											autoCapitalize: "none",
											autoCorrect: "off",
											spellCheck: false,
											value: username,
											onChange: (e) => {
												setUsername(e.target.value);
												setFormFeedback(null);
											},
											placeholder: "Ex: maria.burguer",
											className: `w-full h-10 px-3 rounded-xl border text-sm focus:outline-none ${usernameStatus === "err" ? "border-red-400 bg-red-50/60 focus:border-red-500" : usernameStatus === "ok" ? "border-emerald-400 bg-emerald-50/40 focus:border-emerald-500" : "border-[#FFD6BA] bg-[#FFF8F3] focus:border-[#FF6A00]"}`
										}),
										usernameStatus === "checking" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] font-bold text-neutral-500 mt-0.5 flex items-center gap-1 whitespace-nowrap truncate",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3 h-3 animate-spin shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: "Verificando usuário..."
											})]
										}),
										usernameStatus === "err" && usernameError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											title: usernameError,
											className: "text-[10px] font-bold text-red-600 mt-0.5 whitespace-nowrap truncate",
											children: usernameError
										}),
										usernameStatus === "ok" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] font-bold text-emerald-700 mt-0.5 flex items-center gap-1 whitespace-nowrap truncate",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: "Usuário disponível"
											})]
										}),
										usernameStatus === "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											title: "Mínimo 8 caracteres. Só letras minúsculas, números, ponto e underline (sem espaço e sem @).",
											className: "text-[10px] text-neutral-500 mt-0.5 whitespace-nowrap truncate",
											children: "Mín. 8 chars: minúsc., números, . e _"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-neutral-700 mb-0.5",
											children: "Senha inicial *"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: showNewPassword ? "text" : "password",
												required: true,
												value: password,
												onChange: (e) => {
													setPassword(e.target.value);
													setFormFeedback(null);
												},
												placeholder: "Mín. 8 chars, letra e número",
												className: `w-full h-10 pl-3 pr-10 rounded-xl border text-sm focus:outline-none ${password && !passwordCheck.valid ? "border-red-400 bg-red-50/60 focus:border-red-500" : password && passwordCheck.valid ? "border-emerald-400 bg-emerald-50/40 focus:border-emerald-500" : "border-[#FFD6BA] bg-[#FFF8F3] focus:border-[#FF6A00]"}`
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setShowNewPassword((prev) => !prev),
												"aria-label": showNewPassword ? "Esconder senha" : "Mostrar senha",
												title: showNewPassword ? "Esconder senha" : "Mostrar senha",
												className: "absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg text-neutral-500 hover:text-[#FF6A00] hover:bg-[#FFF0E6] inline-flex items-center justify-center transition-colors cursor-pointer",
												children: showNewPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
											})]
										}),
										!password ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											title: "Mínimo 8 caracteres, com pelo menos 1 letra e 1 número.",
											className: "text-[10px] text-neutral-500 mt-0.5 whitespace-nowrap truncate",
											children: "Mín. 8 chars, letra e número"
										}) : passwordCheck.valid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] font-bold text-emerald-700 mt-0.5 flex items-center gap-1 whitespace-nowrap truncate",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: "Senha forte válida"
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											title: passwordCheck.error || void 0,
											className: "text-[10px] font-bold text-red-600 mt-0.5 md:whitespace-nowrap md:truncate",
											children: passwordCheck.error
										})
									]
								})
							]
						}),
						formFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `rounded-xl px-3 py-2 text-xs font-bold border ${formFeedback.type === "ok" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-700"}`,
							children: formFeedback.text
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end pt-0.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: !canSubmitNew,
								className: "h-9 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed",
								children: [savingNew ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savingNew ? "Cadastrando..." : "Salvar colaborador" })]
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm overflow-visible",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-between gap-2 border-b border-[#FFF0E6] pb-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-base font-extrabold text-neutral-900",
							children: [
								"Colaboradores cadastrados (",
								colaboradores.length,
								")"
							]
						})]
					})
				}), loadingList ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-8 text-center text-xs font-bold text-neutral-500 flex items-center justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-[#FF6A00]" }), "Carregando colaboradores..."]
				}) : listError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-bold text-red-700",
					children: listError
				}) : colaboradores.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-6 text-center text-xs font-semibold text-neutral-500",
					children: "Nenhum colaborador cadastrado ainda."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2.5",
					children: colaboradores.map((colab) => {
						const isBusy = busyColabId === colab.id;
						const hasPin = Boolean(pinStatusMap[colab.id]);
						const isMenuOpen = openMenuColabId === colab.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-colab-action-menu": "true",
							className: `relative rounded-2xl border transition-colors ${isMenuOpen ? "border-[#FF6A00] bg-[#FFF8F3]" : "border-[#FFD6BA] bg-[#FFFDFB] hover:border-[#FF6A00]/60 hover:bg-[#FFF9F4]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isBusy,
								onClick: () => setOpenMenuColabId((prev) => prev === colab.id ? null : colab.id),
								className: "w-full p-4 flex items-center justify-between gap-3 text-left cursor-pointer disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-extrabold text-neutral-900 truncate",
													children: colab.nome
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${colab.ativo ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-neutral-200 text-neutral-700"}`,
													children: colab.ativo ? "Ativo" : "Desativado"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${hasPin ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-amber-50 text-amber-800 border border-amber-200"}`,
													children: hasPin ? "PIN ativo" : "Sem PIN"
												}),
												(() => {
													const normalizedPerms = normalizeLojaColaboradorPermissoes(colab.permissoes);
													const activeCount = LOJA_COLABORADOR_PERMISSOES_LIST.filter((item) => normalizedPerms[item.key]).length;
													const totalCount = LOJA_COLABORADOR_PERMISSOES_LIST.length;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: `px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${activeCount === totalCount ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-amber-50 text-amber-800 border border-amber-200"}`,
														children: [
															activeCount,
															"/",
															totalCount,
															" permissões"
														]
													});
												})()
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-neutral-600 font-mono-num",
											children: [
												"Usuário:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-neutral-900",
													children: colab.username
												})
											]
										}),
										colab.createdAt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-neutral-400",
											children: [
												"Criado em",
												" ",
												new Date(colab.createdAt).toLocaleDateString("pt-BR")
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-9 h-9 rounded-xl bg-white border border-[#FFD6BA] text-neutral-600 inline-flex items-center justify-center shrink-0",
									children: isBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-[#FF6A00]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, { className: "w-4 h-4" })
								})]
							}), isMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								role: "menu",
								"aria-label": `Ações para ${colab.nome}`,
								className: "absolute right-3 top-[calc(100%-6px)] z-30 w-52 rounded-2xl bg-white border-2 border-[#FFD6BA] shadow-xl py-1.5 overflow-hidden",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "menuitem",
										onClick: () => handleOpenPermModal(colab),
										className: "w-full px-3.5 py-2.5 text-left text-xs font-extrabold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Permissões" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "menuitem",
										onClick: () => handleOpenPinModal(colab),
										className: "w-full px-3.5 py-2.5 text-left text-xs font-extrabold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hasPin ? "Trocar PIN" : "Cadastrar PIN" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "menuitem",
										onClick: () => {
											setOpenMenuColabId(null);
											setPwdModalColab(colab);
											setNewColabPassword("");
											setShowModalPassword(false);
											setPwdError(null);
										},
										className: "w-full px-3.5 py-2.5 text-left text-xs font-extrabold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Trocar senha" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										role: "menuitem",
										onClick: () => void handleToggleAtivo(colab),
										className: "w-full px-3.5 py-2.5 text-left text-xs font-extrabold text-neutral-800 hover:bg-[#FFF0E6] hover:text-amber-700 flex items-center gap-2.5 cursor-pointer",
										children: colab.ativo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-4 h-4 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Desativar" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ativar" })] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-1 border-t border-[#FFF0E6]" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "menuitem",
										onClick: () => {
											setOpenMenuColabId(null);
											setDeleteConfirmColab(colab);
										},
										className: "w-full px-3.5 py-2.5 text-left text-xs font-extrabold text-red-600 hover:bg-red-50 flex items-center gap-2.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Excluir" })]
									})
								]
							})]
						}, colab.id);
					})
				})]
			}),
			pinModalColab && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": `${pinModalIsUpdate ? "Trocar" : "Cadastrar"} PIN de ${pinModalColab.nome}`,
				onClick: () => {
					if (!pinSaving) setPinModalColab(null);
				},
				className: "fixed inset-0 z-[1300] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSaveUserPin,
					onClick: (e) => e.stopPropagation(),
					className: "bg-white border-2 border-[#FFD6BA] rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-extrabold truncate",
							children: [
								pinModalIsUpdate ? "Trocar PIN" : "Cadastrar PIN",
								" ·",
								" ",
								pinModalColab.nome
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: pinSaving,
							onClick: () => setPinModalColab(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-neutral-600",
								children: [
									"PIN individual de 4 números usado por",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: pinModalColab.nome }),
									" para editar/excluir produto e salvar horário. Precisa ser diferente do PIN do dono."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-neutral-700 mb-1",
								children: pinModalIsUpdate ? "Novo PIN (4 números)" : "Criar PIN (4 números)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "password",
								inputMode: "numeric",
								maxLength: 4,
								required: true,
								value: pinInput,
								onChange: (e) => {
									setPinInput(e.target.value.replace(/\D/g, "").slice(0, 4));
									setPinError(null);
								},
								placeholder: "••••",
								className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm font-black tracking-[0.4em] font-mono-num focus:outline-none focus:border-[#FF6A00]"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-neutral-700 mb-1",
								children: "Confirmar PIN"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "password",
								inputMode: "numeric",
								maxLength: 4,
								required: true,
								value: pinConfirm,
								onChange: (e) => {
									setPinConfirm(e.target.value.replace(/\D/g, "").slice(0, 4));
									setPinError(null);
								},
								placeholder: "••••",
								className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm font-black tracking-[0.4em] font-mono-num focus:outline-none focus:border-[#FF6A00]"
							})] }),
							pinError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-red-600",
								children: pinError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: pinSaving,
									onClick: () => setPinModalColab(null),
									className: "h-11 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold cursor-pointer",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: pinSaving,
									className: "h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
									children: pinSaving ? "Salvando..." : "Salvar PIN"
								})]
							})
						]
					})]
				})
			}), document.body),
			pwdModalColab && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": `Trocar senha de ${pwdModalColab.nome}`,
				onClick: () => {
					if (!pwdSaving) setPwdModalColab(null);
				},
				className: "fixed inset-0 z-[1300] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmitNewPassword,
					onClick: (e) => e.stopPropagation(),
					className: "bg-white border-2 border-[#FFD6BA] rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-extrabold truncate",
							children: ["Trocar senha · ", pwdModalColab.nome]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: pwdSaving,
							onClick: () => setPwdModalColab(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-bold text-neutral-700 mb-1",
									children: ["Nova senha para ", pwdModalColab.username]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showModalPassword ? "text" : "password",
										required: true,
										value: newColabPassword,
										onChange: (e) => {
											setNewColabPassword(e.target.value);
											setPwdError(null);
										},
										placeholder: "Mín. 8 chars, letra e número",
										className: `w-full h-11 pl-3 pr-11 rounded-xl border text-sm focus:outline-none ${newColabPassword && !newModalPasswordCheck.valid ? "border-red-400 bg-red-50/60 focus:border-red-500" : newColabPassword && newModalPasswordCheck.valid ? "border-emerald-400 bg-emerald-50/40 focus:border-emerald-500" : "border-[#FFD6BA] bg-[#FFF8F3] focus:border-[#FF6A00]"}`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowModalPassword((prev) => !prev),
										"aria-label": showModalPassword ? "Esconder senha" : "Mostrar senha",
										title: showModalPassword ? "Esconder senha" : "Mostrar senha",
										className: "absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg text-neutral-500 hover:text-[#FF6A00] hover:bg-[#FFF0E6] inline-flex items-center justify-center transition-colors cursor-pointer",
										children: showModalPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
									})]
								}),
								!newColabPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-neutral-500 mt-1",
									children: "Mínimo 8 caracteres, com pelo menos 1 letra e 1 número."
								}) : newModalPasswordCheck.valid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-bold text-emerald-700 mt-1 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3" }), "Senha forte válida"]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold text-red-600 mt-1",
									children: newModalPasswordCheck.error
								})
							] }),
							pwdError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-red-600",
								children: pwdError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: pwdSaving,
									onClick: () => setPwdModalColab(null),
									className: "h-11 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold cursor-pointer",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: pwdSaving || !newModalPasswordCheck.valid,
									className: "h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
									children: pwdSaving ? "Salvando..." : "Salvar senha"
								})]
							})
						]
					})]
				})
			}), document.body),
			deleteConfirmColab && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": `Excluir colaborador ${deleteConfirmColab.nome}`,
				onClick: () => setDeleteConfirmColab(null),
				className: "fixed inset-0 z-[1300] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "bg-white border-2 border-red-600 rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-red-600 text-white px-5 py-4 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-extrabold truncate",
							children: "Excluir colaborador"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setDeleteConfirmColab(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-base font-extrabold text-neutral-900",
								children: [
									"Tem certeza que quer excluir ",
									deleteConfirmColab.nome,
									"?"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-neutral-600",
								children: [
									"Depois de confirmar, pediremos o ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "PIN do dono" }),
									". Ele não poderá mais entrar, o usuário ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: deleteConfirmColab.username }),
									" ficará livre para reuso e o histórico dele continuará salvo."
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDeleteConfirmColab(null),
								className: "h-11 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold cursor-pointer",
								children: "Cancelar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => handleConfirmDeleteWithOwnerPin(deleteConfirmColab),
								className: "h-11 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer",
								children: "Continuar com PIN"
							})]
						})]
					})]
				})
			}), document.body),
			permModalColab && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": `Permissões de ${permModalColab.nome}`,
				onClick: () => {
					if (!permSavingKey) setPermModalColab(null);
				},
				className: "fixed inset-0 z-[1300] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "bg-white border-2 border-[#FFD6BA] rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden max-h-[90vh] flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-extrabold truncate",
								children: ["Permissões de ", permModalColab.nome]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-white/90 font-mono-num truncate",
								children: [
									"@",
									permModalColab.username,
									" · Vale na hora, sem sair da conta"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: Boolean(permSavingKey),
							onClick: () => setPermModalColab(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer disabled:opacity-50 shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-3 overflow-y-auto",
						children: [
							permError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-bold text-red-700",
								children: permError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-[#FFF0E6] border border-[#FFD6BA] rounded-2xl overflow-hidden",
								children: LOJA_COLABORADOR_PERMISSOES_LIST.map((perm) => {
									const isOn = normalizeLojaColaboradorPermissoes(permModalColab.permissoes)[perm.key];
									const isSavingThis = permSavingKey === perm.key;
									const isAnySaving = Boolean(permSavingKey);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-4 py-3.5 bg-white flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 space-y-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs sm:text-sm font-extrabold text-neutral-900 leading-snug",
												children: perm.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-neutral-500 leading-snug",
												children: perm.description
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											role: "switch",
											"aria-checked": isOn,
											"aria-label": `${perm.label}: ${isOn ? "ligado" : "desligado"}`,
											disabled: isAnySaving,
											onClick: () => void handleTogglePermissao(permModalColab, perm.key, !isOn),
											className: `relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${isOn ? "bg-emerald-600 border-emerald-700" : "bg-neutral-200 border-neutral-300"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `inline-flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-sm transition-transform ${isOn ? "translate-x-6" : "translate-x-0.5"}`,
												children: isSavingThis ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3 h-3 animate-spin text-[#FF6A00]" }) : null
											})
										})]
									}, perm.key);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-neutral-500 leading-relaxed pt-1",
								children: "Perfil da loja, senha do dono, colaboradores, permissões, PIN do dono, financeiro e leitura do histórico continuam exclusivos do lojista."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-end pt-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: Boolean(permSavingKey),
									onClick: () => setPermModalColab(null),
									className: "h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
									children: "Concluir"
								})
							})
						]
					})]
				})
			}), document.body)
		]
	});
};
// src/components/LojaHistoricoPanel.tsx
function isAutomaticEntry(entry) {
	const acao = String(entry.acao || "").toUpperCase();
	if (acao === "LOJA_FECHADA_AUTO" || acao === "LOJA_ABERTA_AUTO" || acao === "LOJA_PAUSADA_AUTO") return true;
	return /automaticamente/i.test(String(entry.descricao || ""));
}
function formatHistoryActorBadge(entry) {
	if (isAutomaticEntry(entry)) return "AUTO";
	if (entry.actorTipo === "ADM") return "ADM";
	if (entry.actorTipo === "DONO" || entry.actorTipo === "LOJA") return "LOJA";
	return String(entry.actorNome || "Colaborador").replace(/\s*\(colaborador\)\s*$/i, "").trim() || "Colaborador";
}
function formatHistoryDescription(entry) {
	const raw = String(entry.descricao || "");
	if (entry.actorTipo === "DONO" || entry.actorTipo === "LOJA") return raw.replace(/^(\d{2}:\d{2}\s*-\s*)Dono\s+/, "$1Loja ");
	if (entry.actorTipo === "COLABORADOR") {
		const withoutSuffix = raw.replace(/\s+\(colaborador\)(?=\s|$)/i, "");
		const username = String(entry.actorUsername || "").trim().toLowerCase();
		if (username && !withoutSuffix.toLowerCase().includes(`(${username})`)) {
			const cleanedName = String(entry.actorNome || "").replace(/\s*\(colaborador\)\s*$/i, "").trim();
			if (cleanedName) {
				const escaped = cleanedName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
				return withoutSuffix.replace(new RegExp(`^(\\d{2}:\\d{2}\\s*-\\s*${escaped})\\b`), `$1 (${username})`);
			}
		}
		return withoutSuffix;
	}
	return raw;
}
var LojaHistoricoPanel = ({ lojaId }) => {
	const [entries, setEntries] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setLoading(true);
		setError(null);
		const unsubscribe = subscribeLojaHistorico(lojaId, (list) => {
			setEntries(list);
			setLoading(false);
			setError(null);
		}, (err) => {
			setError(err.message || "Não foi possível carregar o histórico.");
			setLoading(false);
		}, 250);
		return () => {
			unsubscribe();
		};
	}, [lojaId]);
	const filtered = (0, import_react.useMemo)(() => {
		const q = searchTerm.trim().toLowerCase();
		if (!q) return entries;
		return entries.filter((entry) => {
			const badge = formatHistoryActorBadge(entry).toLowerCase();
			const desc = formatHistoryDescription(entry).toLowerCase();
			return badge.includes(q) || entry.actorNome.toLowerCase().includes(q) || (entry.actorUsername || "").toLowerCase().includes(q) || desc.includes(q);
		});
	}, [entries, searchTerm]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3 border-b border-[#FFF0E6] pb-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-5 h-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base font-extrabold text-neutral-900",
					children: "Histórico da loja"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-neutral-500",
					children: "Atualiza em tempo real direto do servidor. Mostra do mais recente para o mais antigo — ninguém apaga pelo painel."
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full sm:w-64",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					value: searchTerm,
					onChange: (e) => setSearchTerm(e.target.value),
					placeholder: "Buscar por nome...",
					className: "w-full h-10 pl-9 pr-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs font-semibold focus:outline-none focus:border-[#FF6A00]"
				})]
			})]
		}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "py-10 text-center text-xs font-bold text-neutral-500 flex items-center justify-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-[#FF6A00]" }), "Carregando histórico..."]
		}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-bold text-red-700",
			children: error
		}) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-8 text-center text-xs font-semibold text-neutral-500",
			children: searchTerm.trim() ? "Nenhum registro encontrado para essa busca." : "Nenhuma ação registrada ainda."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "divide-y divide-[#FFF0E6] border border-[#FFD6BA] rounded-2xl overflow-hidden",
			children: filtered.map((entry) => {
				const auto = isAutomaticEntry(entry);
				const badgeLabel = formatHistoryActorBadge(entry);
				const displayDesc = formatHistoryDescription(entry);
				const badgeClass = auto ? "bg-amber-50 text-amber-800 border border-amber-200" : entry.actorTipo === "ADM" ? "bg-violet-50 text-violet-700 border border-violet-200" : entry.actorTipo === "DONO" || entry.actorTipo === "LOJA" ? "bg-[#FFF0E6] text-[#FF6A00]" : "bg-sky-50 text-sky-700 border border-sky-200";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 bg-white hover:bg-[#FFFDFB]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm font-semibold text-neutral-900 leading-snug",
						children: displayDesc
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${badgeClass}`,
							children: badgeLabel
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-mono-num text-neutral-500 whitespace-nowrap",
							children: entry.dataLabel
						})]
					})]
				}, entry.id);
			})
		})]
	});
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
var LojaApp = ({ data, busy, userEmail, maintenanceConfig = EMPTY_MAINTENANCE_CONFIG, apiFetch, menuSignal, customSessionTargetId, ownerLojas, onSelectLoja, onCreateBranchLoja, onRefresh, onNotify, onUpdatePedidoStatus, onChamarEntregador, onExpirarChamadaEntregador, onConfirmPickup, onResolveOrderReturn, onDeletePedido, onToggleLoja, onUpdateLojaConfig, onVerifyEmailCode, onResendEmailCode, onOpenSupport, loadError, storesResolved = false, onSignOut, onStartStoreSignup, onRefreshSession, onTryLinkStore, onPcChromeHiddenChange, onOpenFeedback, onMarkNotificationsRead, onDeleteNotification, onDeleteAllNotifications, isLojaColaborador = false, colaboradorId, colaboradorNome, colaboradorUsername }) => {
	const emailMatchedLoja = (0, import_react.useMemo)(() => {
		const norm = String(userEmail ?? "").trim().toLowerCase();
		if (!norm) return null;
		return data.lojas.find((l) => (l.email || "").trim().toLowerCase() === norm) ?? null;
	}, [data.lojas, userEmail]);
	const normalizedTargetId = normalizeLojaId(customSessionTargetId);
	const loja = (0, import_react.useMemo)(() => {
		if (normalizedTargetId) {
			const byTarget = data.lojas.find((l) => normalizeLojaId(l.id) === normalizedTargetId) ?? ownerLojas?.find((l) => normalizeLojaId(l.id) === normalizedTargetId);
			if (byTarget) return byTarget;
		}
		return emailMatchedLoja ?? ownerLojas?.[0] ?? null;
	}, [
		data.lojas,
		normalizedTargetId,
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
	const [autoRetriedKey, setAutoRetriedKey] = (0, import_react.useState)(null);
	const autoRetryKey = normalizedTargetId ? `target:${normalizedTargetId}` : userEmail ? `email:${userEmail.trim().toLowerCase()}` : null;
	(0, import_react.useEffect)(() => {
		if (loja) {
			if (autoRetriedKey !== null) setAutoRetriedKey(null);
			return;
		}
		if (busy || retryingLoad || loadError || !autoRetryKey) return;
		if (!normalizedTargetId && storesResolved) return;
		if (autoRetriedKey === autoRetryKey) return;
		setAutoRetriedKey(autoRetryKey);
		let active = true;
		setRetryingLoad(true);
		const runner = onRefreshSession ? onRefreshSession() : onRefresh();
		Promise.resolve(runner).finally(() => {
			if (active) setRetryingLoad(false);
		});
		return () => {
			active = false;
		};
	}, [
		loja,
		busy,
		retryingLoad,
		loadError,
		autoRetryKey,
		autoRetriedKey,
		normalizedTargetId,
		storesResolved,
		onRefreshSession,
		onRefresh
	]);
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
	const [selectedCardapioCategoryKey, setSelectedCardapioCategoryKey] = (0, import_react.useState)("");
	const [perfilTab, setPerfilTab] = (0, import_react.useState)("perfil");
	const [showLogoEditorModal, setShowLogoEditorModal] = (0, import_react.useState)(false);
	const [pcSidebarCollapsed, setPcSidebarCollapsed] = (0, import_react.useState)(true);
	const [confirmSignOutOpen, setConfirmSignOutOpen] = (0, import_react.useState)(false);
	const pcSidebarRef = (0, import_react.useRef)(null);
	const pcReopenBtnRef = (0, import_react.useRef)(null);
	const pcSidebarCloseTimerRef = (0, import_react.useRef)(null);
	const clearPcSidebarCloseTimer = (0, import_react.useCallback)(() => {
		if (pcSidebarCloseTimerRef.current !== null) {
			window.clearTimeout(pcSidebarCloseTimerRef.current);
			pcSidebarCloseTimerRef.current = null;
		}
	}, []);
	const openPcSidebar = (0, import_react.useCallback)(() => {
		clearPcSidebarCloseTimer();
		setPcSidebarCollapsed(false);
	}, [clearPcSidebarCloseTimer]);
	const scheduleClosePcSidebar = (0, import_react.useCallback)(() => {
		clearPcSidebarCloseTimer();
		pcSidebarCloseTimerRef.current = window.setTimeout(() => {
			pcSidebarCloseTimerRef.current = null;
			setPcSidebarCollapsed(true);
		}, 150);
	}, [clearPcSidebarCloseTimer]);
	(0, import_react.useEffect)(() => {
		return () => {
			clearPcSidebarCloseTimer();
		};
	}, [clearPcSidebarCloseTimer]);
	(0, import_react.useEffect)(() => {
		onPcChromeHiddenChange?.(pcSidebarCollapsed);
	}, [pcSidebarCollapsed, onPcChromeHiddenChange]);
	(0, import_react.useEffect)(() => {
		return () => {
			onPcChromeHiddenChange?.(false);
		};
	}, [onPcChromeHiddenChange]);
	(0, import_react.useEffect)(() => {
		if (pcSidebarCollapsed) return;
		const handleOutsideClick = (event) => {
			if (typeof window === "undefined" || window.innerWidth < 1024) return;
			const target = event.target;
			if (!target || !document.contains(target)) return;
			if (pcSidebarRef.current?.contains(target)) return;
			if (pcReopenBtnRef.current?.contains(target)) return;
			if (target instanceof Element) {
				if (target.closest("header, [role=\"dialog\"], [aria-modal=\"true\"]")) return;
			}
			clearPcSidebarCloseTimer();
			setPcSidebarCollapsed(true);
		};
		document.addEventListener("click", handleOutsideClick);
		return () => {
			document.removeEventListener("click", handleOutsideClick);
		};
	}, [pcSidebarCollapsed, clearPcSidebarCloseTimer]);
	const actorIdentity = (0, import_react.useMemo)(() => isLojaColaborador ? {
		tipo: "COLABORADOR",
		nome: colaboradorNome?.trim() || colaboradorUsername?.trim() || "Colaborador",
		username: colaboradorUsername?.trim() || void 0
	} : {
		tipo: "LOJA",
		nome: "Loja"
	}, [
		isLojaColaborador,
		colaboradorNome,
		colaboradorUsername
	]);
	const [colabPermissoes, setColabPermissoes] = (0, import_react.useState)(DEFAULT_LOJA_COLABORADOR_PERMISSOES);
	(0, import_react.useEffect)(() => {
		if (!isLojaColaborador) {
			setColabPermissoes(DEFAULT_LOJA_COLABORADOR_PERMISSOES);
			return;
		}
		const uid = auth.currentUser?.uid?.trim() || "";
		if (!uid) return;
		return subscribeLojaColaboradorPermissoes(uid, (state) => {
			setColabPermissoes(state.ativo ? state.permissoes : {
				abrirFecharLoja: false,
				pausarLoja: false,
				pausarProdutos: false,
				gerenciarPedidos: false,
				usarChat: false,
				verNotificacoes: false
			});
		});
	}, [isLojaColaborador, colaboradorId]);
	const canAbrirFecharLoja = !isLojaColaborador || colabPermissoes.abrirFecharLoja;
	const canPausarLoja = !isLojaColaborador || colabPermissoes.pausarLoja;
	const canPausarProdutos = !isLojaColaborador || colabPermissoes.pausarProdutos;
	const canGerenciarPedidos = !isLojaColaborador || colabPermissoes.gerenciarPedidos;
	const canUsarChat = !isLojaColaborador || colabPermissoes.usarChat;
	const canVerNotificacoes = !isLojaColaborador || colabPermissoes.verNotificacoes;
	const isStorePausedManually = loja !== null && !loja.ativa && typeof loja.pausaMotivo === "string" && /pausad/i.test(loja.pausaMotivo);
	const canPauseStoreAction = canPausarLoja;
	const canOpenOrResumeStoreAction = isStorePausedManually ? canPausarLoja : canAbrirFecharLoja;
	const navigateToSection = (0, import_react.useCallback)((next) => {
		if (isLojaColaborador && (next === "perfil" || next === "taxas" || next === "minhas_lojas")) {
			setActiveSection("pedidos");
			if (typeof window !== "undefined") window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
			return;
		}
		setActiveSection(next);
		if (typeof window !== "undefined") window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	}, [isLojaColaborador]);
	(0, import_react.useEffect)(() => {
		if (isLojaColaborador && (activeSection === "perfil" || activeSection === "taxas" || activeSection === "minhas_lojas")) setActiveSection("pedidos");
	}, [isLojaColaborador, activeSection]);
	const [hasStorePanelPin, setHasStorePanelPin] = (0, import_react.useState)(Boolean(loja?.hasLojaPin));
	const [storePanelPinLockedUntil, setStorePanelPinLockedUntil] = (0, import_react.useState)(null);
	const [pinGateModal, setPinGateModal] = (0, import_react.useState)(null);
	const [openProductMenuId, setOpenProductMenuId] = (0, import_react.useState)(null);
	const [deleteConfirmProduto, setDeleteConfirmProduto] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!openProductMenuId) return;
		const handleOutsideClick = (event) => {
			if (event.target?.closest?.("[data-product-menu=\"true\"]")) return;
			setOpenProductMenuId(null);
		};
		const handleEsc = (event) => {
			if (event.key === "Escape") setOpenProductMenuId(null);
		};
		document.addEventListener("mousedown", handleOutsideClick);
		document.addEventListener("keydown", handleEsc);
		return () => {
			document.removeEventListener("mousedown", handleOutsideClick);
			document.removeEventListener("keydown", handleEsc);
		};
	}, [openProductMenuId]);
	(0, import_react.useEffect)(() => {
		setOpenProductMenuId(null);
	}, [
		activeSection,
		selectedCardapioCategoryKey,
		loja?.id
	]);
	const [ajustesPasswordGate, setAjustesPasswordGate] = (0, import_react.useState)(null);
	const [ajustesGatePassword, setAjustesGatePassword] = (0, import_react.useState)("");
	const [ajustesGateBusy, setAjustesGateBusy] = (0, import_react.useState)(false);
	const [ajustesGateError, setAjustesGateError] = (0, import_react.useState)(null);
	const [forgotPinModalOpen, setForgotPinModalOpen] = (0, import_react.useState)(false);
	const [forgotPinPassword, setForgotPinPassword] = (0, import_react.useState)("");
	const [forgotPinNew, setForgotPinNew] = (0, import_react.useState)("");
	const [forgotPinConfirm, setForgotPinConfirm] = (0, import_react.useState)("");
	const [forgotPinBusy, setForgotPinBusy] = (0, import_react.useState)(false);
	const [forgotPinError, setForgotPinError] = (0, import_react.useState)(null);
	const [ganhosDoDiaVisible, setGanhosDoDiaVisible] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (activeSection !== "pedidos") setGanhosDoDiaVisible(false);
	}, [activeSection]);
	(0, import_react.useEffect)(() => {
		setGanhosDoDiaVisible(false);
	}, [loja?.id]);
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
		if (isLojaColaborador) {
			setStorePanelPinLockedUntil(null);
			return;
		}
		setHasStorePanelPin(Boolean(loja.hasLojaPin));
		setStorePanelPinLockedUntil(null);
		loadStorePanelPinStatus(loja.id);
	}, [
		loja?.id,
		loja?.hasLojaPin,
		isLojaColaborador,
		loadStorePanelPinStatus
	]);
	const handleToggleGanhosDoDiaVisibility = (0, import_react.useCallback)(async () => {
		if (ganhosDoDiaVisible) {
			setGanhosDoDiaVisible(false);
			return;
		}
		if (!loja?.id) return;
		const status = await loadStorePanelPinStatus(loja.id);
		setPinGateModal({
			mode: status.hasPin ? "verify" : "create",
			targetLabel: "Ganhos do dia",
			afterUnlock: () => setGanhosDoDiaVisible(true)
		});
	}, [
		ganhosDoDiaVisible,
		loadStorePanelPinStatus,
		loja?.id
	]);
	const SECTION_PIN_LABELS = {
		perfil: "Perfil da Loja",
		minhas_lojas: "Minhas Lojas",
		taxas: "Financeiro"
	};
	const openAjustesPasswordGate = (0, import_react.useCallback)((options) => {
		setAjustesGatePassword("");
		setAjustesGateError(null);
		setAjustesPasswordGate(options ?? {});
	}, []);
	const closeAjustesPasswordGate = (0, import_react.useCallback)(() => {
		if (ajustesGateBusy) return;
		setAjustesPasswordGate(null);
		setAjustesGatePassword("");
		setAjustesGateError(null);
	}, [ajustesGateBusy]);
	const handleSubmitAjustesPasswordGate = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		if (!ajustesPasswordGate || ajustesGateBusy) return;
		const pwd = ajustesGatePassword;
		if (!pwd.trim()) {
			setAjustesGateError("Digite a senha de login da loja.");
			return;
		}
		setAjustesGateBusy(true);
		setAjustesGateError(null);
		try {
			await apiFetch("/api/auth/verify-password", {
				method: "POST",
				body: JSON.stringify({ currentPassword: pwd })
			});
			const gateData = ajustesPasswordGate;
			setAjustesPasswordGate(null);
			setAjustesGatePassword("");
			setAjustesGateError(null);
			navigateToSection("perfil");
			gateData.afterUnlock?.();
			if (gateData.openForgotPin) {
				setPerfilTab("senha");
				setForgotPinPassword("");
				setForgotPinNew("");
				setForgotPinConfirm("");
				setForgotPinError(null);
				setForgotPinModalOpen(true);
			}
		} catch (err) {
			setAjustesGateError(err instanceof Error && err.message ? err.message : "Senha de login incorreta. Tente novamente.");
		} finally {
			setAjustesGateBusy(false);
		}
	}, [
		ajustesGateBusy,
		ajustesGatePassword,
		ajustesPasswordGate,
		apiFetch,
		navigateToSection
	]);
	const openForgotPinModal = (0, import_react.useCallback)(() => {
		setForgotPinPassword("");
		setForgotPinNew("");
		setForgotPinConfirm("");
		setForgotPinError(null);
		setForgotPinModalOpen(true);
	}, []);
	const closeForgotPinModal = (0, import_react.useCallback)(() => {
		if (forgotPinBusy) return;
		setForgotPinModalOpen(false);
		setForgotPinPassword("");
		setForgotPinNew("");
		setForgotPinConfirm("");
		setForgotPinError(null);
	}, [forgotPinBusy]);
	const handleSubmitForgotPin = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		if (!loja?.id || forgotPinBusy) return;
		const pwd = forgotPinPassword;
		const cleanNew = forgotPinNew.replace(/\D/g, "").trim();
		const cleanConfirm = forgotPinConfirm.replace(/\D/g, "").trim();
		if (!pwd.trim()) {
			setForgotPinError("Informe a senha de login da loja.");
			return;
		}
		if (!/^\d{4}$/.test(cleanNew)) {
			setForgotPinError("O novo PIN deve ter exatamente 4 números.");
			return;
		}
		if (cleanNew !== cleanConfirm) {
			setForgotPinError("Os dois PINs digitados não coincidem.");
			return;
		}
		setForgotPinBusy(true);
		setForgotPinError(null);
		try {
			await apiFetch(`/api/lojas/${loja.id}/pin/reset-with-password`, {
				method: "POST",
				body: JSON.stringify({
					currentPassword: pwd,
					newPin: cleanNew
				})
			});
			setForgotPinModalOpen(false);
			setForgotPinPassword("");
			setForgotPinNew("");
			setForgotPinConfirm("");
			setForgotPinError(null);
			setHasStorePanelPin(true);
			setStorePanelPinLockedUntil(null);
			onNotify?.("ok", `PIN da loja ${loja.nome} redefinido com sucesso! O bloqueio foi removido.`);
		} catch (err) {
			setForgotPinError(err instanceof Error && err.message ? err.message : "Não foi possível redefinir o PIN. Confira a senha de login.");
		} finally {
			setForgotPinBusy(false);
		}
	}, [
		apiFetch,
		forgotPinBusy,
		forgotPinConfirm,
		forgotPinNew,
		forgotPinPassword,
		loja?.id,
		loja?.nome,
		onNotify
	]);
	const openActionPinGate = (0, import_react.useCallback)(async (targetLabel, afterUnlock) => {
		if (!loja?.id) return;
		if (isLojaColaborador) {
			if (!colaboradorId) {
				onNotify?.("err", COLAB_USER_PIN_NOT_CONFIGURED_MSG);
				return;
			}
			try {
				const status = await getLojaColaboradorUserPinStatus(colaboradorId);
				if (!status.hasPin) {
					onNotify?.("err", COLAB_USER_PIN_NOT_CONFIGURED_MSG);
					return;
				}
				setStorePanelPinLockedUntil(status.locked ? status.lockedUntil : null);
				setPinGateModal({
					mode: "verify",
					pinScope: "colab",
					targetLabel,
					afterUnlock
				});
			} catch {
				onNotify?.("err", COLAB_USER_PIN_NOT_CONFIGURED_MSG);
			}
			return;
		}
		const status = await loadStorePanelPinStatus(loja.id);
		setPinGateModal({
			mode: status.hasPin ? "verify" : "create",
			pinScope: "owner",
			targetLabel,
			afterUnlock
		});
	}, [
		colaboradorId,
		isLojaColaborador,
		loadStorePanelPinStatus,
		loja?.id,
		onNotify
	]);
	const requestProtectedSection = (0, import_react.useCallback)(async (next, afterUnlock) => {
		if (isLojaColaborador && (next === "perfil" || next === "taxas" || next === "minhas_lojas")) {
			navigateToSection("pedidos");
			return;
		}
		if (next === "home" || next === "pedidos" || next === "clima" || next === "cardapio" || next === "horario" || !loja?.id) {
			navigateToSection(next);
			afterUnlock?.();
			return;
		}
		if (next === "perfil") {
			openAjustesPasswordGate({ afterUnlock });
			return;
		}
		const status = await loadStorePanelPinStatus(loja.id);
		setPinGateModal({
			mode: status.hasPin ? "verify" : "create",
			pinScope: "owner",
			targetSection: next,
			targetLabel: SECTION_PIN_LABELS[next] || "Função protegida",
			afterUnlock
		});
	}, [
		isLojaColaborador,
		loadStorePanelPinStatus,
		loja?.id,
		navigateToSection,
		openAjustesPasswordGate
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
		else if (menuSignal.type === "PERFIL" || menuSignal.type === "ENDERECO") {
			if (isLojaColaborador) {
				navigateToSection("pedidos");
				return;
			}
			requestProtectedSection("perfil", () => {
				if (menuSignal.type === "ENDERECO") {
					setPerfilTab("endereco");
					window.setTimeout(() => {
						storeAddressSectionRef.current?.scrollIntoView({
							behavior: "smooth",
							block: "start"
						});
					}, 120);
				} else setPerfilTab("perfil");
			});
		}
	}, [
		isLojaColaborador,
		menuSignal?.type,
		menuSignal?.tick,
		navigateToSection,
		requestProtectedSection
	]);
	const platformRules = (0, import_react.useMemo)(() => parseGfoodPlatformRules(data.configuracoes), [data.configuracoes]);
	const [openStoreWeatherModal, setOpenStoreWeatherModal] = (0, import_react.useState)(false);
	const [outOfHoursConfirmModal, setOutOfHoursConfirmModal] = (0, import_react.useState)(false);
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
		imagemUrl: ""
	});
	const handleOpenAddBranchFromProfile = () => {
		setBranchError(null);
		setBranchGeoHint(null);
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
		setAddBranchOpen(true);
		navigateToSection("minhas_lojas");
	};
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
				usaEntregadorProprio: false,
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
				imagemUrl: ""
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
	const [showAddProductModal, setShowAddProductModal] = (0, import_react.useState)(false);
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
	const requestSwitchLojaWithPin = async (target) => {
		if (!loja?.id || !target || target.id === loja.id) return;
		const status = await loadStorePanelPinStatus(loja.id);
		setPinGateModal({
			mode: status.hasPin ? "verify" : "create",
			targetLabel: `Trocar para ${target.nome}${target.cidade ? ` (${target.cidade})` : ""}`,
			afterUnlock: () => {
				handleRequestSwitchLoja(target);
			}
		});
	};
	(0, import_react.useEffect)(() => {
		if (!loja) return;
		const normalizedCat = normalizeStoreSignupCategory(loja.categoria);
		setConfigCategoria(normalizedCat);
		setConfigCategoriaOutro(loja.categoriaOutro || "");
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
		return data.pedidos.filter((p) => Number(p.lojaId) === targetLojaId && p.status !== "AGUARDANDO_CONFIRMACAO" && (p.status === "CANCELADO" || p.status === "REEMBOLSADO" || p.status === "DEVOLVIDO" || p.status === "NAO_DEVOLVIDO" || isPedidoConfirmedPaid(p)));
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
		if ((!pausaMotivo || /pausada manualmente/i.test(pausaMotivo)) && !canPausarLoja) {
			onNotify?.("err", "Você não tem permissão para pausar ou despausar a loja.");
			return;
		}
		const wasOpen = Boolean(loja.ativa);
		stopLojaOrderBellAlert();
		const motivoFinal = pausaMotivo || "Loja pausada manualmente";
		setLocalPauseReason(motivoFinal);
		localOverrideOpenUntilRef.current = 0;
		clearStoredInactivityDeadline(loja.id);
		postLojaInactivityToSw(loja.id, null, inactivityDurationMinRef.current);
		ringWatchStartByOrderRef.current.clear();
		setOrderRingMinRemainingMs(null);
		let toggledOk = true;
		try {
			if (await onToggleLoja(loja.id, false, void 0, {
				abertaForaDoHorario: false,
				pausaMotivo: motivoFinal,
				inatividadeAteMs: null
			}) === false) toggledOk = false;
		} catch {
			toggledOk = false;
		}
		if (!toggledOk || !wasOpen) return;
		const now = /* @__PURE__ */ new Date();
		const dateKey = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
		if (pausaMotivo === "Loja fechada automaticamente fora do horário cadastrado") {
			const normalizedSchedule = sanitizeLojaHorariosSemana(loja.horariosSemana);
			const dayKey = String(now.getDay());
			const prevKey = String((now.getDay() + 6) % 7);
			const todayCfg = normalizedSchedule?.[dayKey];
			const prevCfg = normalizedSchedule?.[prevKey];
			const fechaLabel = todayCfg?.ativo && todayCfg.fecha || prevCfg?.ativo && prevCfg.fecha || `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
			appendLojaHistorico({
				lojaId: loja.id,
				actor: {
					tipo: "LOJA",
					nome: "Loja"
				},
				acao: "LOJA_FECHADA_AUTO",
				descricao: `Loja fechada automaticamente (horário de fechamento: ${fechaLabel})`,
				isAutomatic: true,
				dedupKey: `auto_close_${dateKey}_${fechaLabel.replace(":", "")}`
			});
		} else if (pausaMotivo === "Loja fechada automaticamente após 5 minutos sem confirmar o pedido recebido") appendLojaHistorico({
			lojaId: loja.id,
			actor: {
				tipo: "LOJA",
				nome: "Loja"
			},
			acao: "LOJA_PAUSADA_AUTO",
			descricao: "Loja pausada automaticamente (pedido não atendido no tempo limite)",
			isAutomatic: true
		});
		else if (pausaMotivo && /inatividade/i.test(pausaMotivo)) appendLojaHistorico({
			lojaId: loja.id,
			actor: {
				tipo: "LOJA",
				nome: "Loja"
			},
			acao: "LOJA_PAUSADA_AUTO",
			descricao: "Loja pausada automaticamente (inatividade)",
			isAutomatic: true
		});
		else appendLojaHistorico({
			lojaId: loja.id,
			actor: actorIdentity,
			acao: "LOJA_FECHADA",
			descricao: "pausou a loja"
		});
	}, [
		loja,
		onToggleLoja,
		clearStoredInactivityDeadline,
		postLojaInactivityToSw,
		actorIdentity,
		canPausarLoja,
		onNotify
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
		if (!canOpenOrResumeStoreAction) {
			onNotify?.("err", isStorePausedManually ? "Você não tem permissão para pausar ou despausar a loja." : "Você não tem permissão para abrir ou fechar a loja.");
			return;
		}
		unlockLojaBellAudio();
		if (notifPerm === "default") requestLojaNotificationPermission().then((perm) => setNotifPerm(perm));
		if (hasConfiguredLojaSchedule(loja.horariosSemana) && !isWithinLojaSchedule(loja.horariosSemana, /* @__PURE__ */ new Date())) {
			setOutOfHoursConfirmModal(true);
			return;
		}
		setSelectedStoreClima("");
		setOpenStoreWeatherModal(true);
	}, [
		loja,
		notifPerm,
		canOpenOrResumeStoreAction,
		isStorePausedManually,
		onNotify
	]);
	const handleConfirmOpenOutOfHours = (0, import_react.useCallback)(async () => {
		if (!loja) return;
		if (!canOpenOrResumeStoreAction) {
			setOutOfHoursConfirmModal(false);
			onNotify?.("err", isStorePausedManually ? "Você não tem permissão para pausar ou despausar a loja." : "Você não tem permissão para abrir ou fechar a loja.");
			return;
		}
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
		const wasOpen = Boolean(loja.ativa);
		const toggleRes = await onToggleLoja(loja.id, true, void 0, {
			abertaForaDoHorario: true,
			inatividadeMinutos: durationMin,
			inatividadeAteMs: nextDeadline
		});
		if (!wasOpen && toggleRes !== false) appendLojaHistorico({
			lojaId: loja.id,
			actor: actorIdentity,
			acao: "LOJA_ABERTA",
			descricao: "abriu a loja"
		});
	}, [
		loja,
		canOpenOrResumeStoreAction,
		isStorePausedManually,
		onNotify,
		onToggleLoja,
		writeStoredInactivityDeadline,
		actorIdentity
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
			const wasOpen = Boolean(loja.ativa);
			const toggleRes = await onToggleLoja(loja.id, true, chosen, {
				abertaForaDoHorario: false,
				inatividadeMinutos: durationMin,
				inatividadeAteMs: nextDeadline
			});
			if (!wasOpen && toggleRes !== false) appendLojaHistorico({
				lojaId: loja.id,
				actor: actorIdentity,
				acao: "LOJA_ABERTA",
				descricao: "abriu a loja"
			});
		} else await onToggleLoja(loja.id, true, chosen, { abertaForaDoHorario: Boolean(loja.abertaForaDoHorario) });
	};
	const performSaveHorariosSemana = async () => {
		if (!loja || !onUpdateLojaConfig || horariosSaving) return;
		if (!canAbrirFecharLoja) {
			onNotify?.("err", "Você não tem permissão para alterar o horário da loja.");
			return;
		}
		setHorariosSaving(true);
		try {
			const prevHorarios = loja.horariosSemana || {};
			const dayLabels = {
				seg: "segunda",
				ter: "terça",
				qua: "quarta",
				qui: "quinta",
				sex: "sexta",
				sab: "sábado",
				dom: "domingo"
			};
			const changedDays = [];
			for (const k of Object.keys(dayLabels)) if (JSON.stringify(prevHorarios[k] ?? null) !== JSON.stringify(horariosDraft[k] ?? null)) changedDays.push(dayLabels[k]);
			await onUpdateLojaConfig(loja.id, { horariosSemana: horariosDraft });
			appendLojaHistorico({
				lojaId: loja.id,
				actor: actorIdentity,
				acao: "HORARIO_SALVO",
				descricao: changedDays.length > 0 ? `alterou o horário de ${changedDays.join(", ")}` : "salvou o horário da loja"
			});
			onNotify?.("ok", "Horário da loja salvo com sucesso!");
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : "Erro ao salvar horário da loja.");
		} finally {
			setHorariosSaving(false);
		}
	};
	const handleSaveHorariosSemana = async (e) => {
		e.preventDefault();
		if (!loja || !onUpdateLojaConfig || horariosSaving) return;
		if (!canAbrirFecharLoja) {
			onNotify?.("err", "Você não tem permissão para alterar o horário da loja.");
			return;
		}
		await openActionPinGate("Salvar Horário da Loja", () => {
			performSaveHorariosSemana();
		});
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
	(0, import_react.useMemo)(() => {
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
	const [dismissedNewOrderAlertIds, setDismissedNewOrderAlertIds] = (0, import_react.useState)([]);
	const [highlightedPedidoId, setHighlightedPedidoId] = (0, import_react.useState)(null);
	const highlightTimerRef = (0, import_react.useRef)(null);
	const [deleteConfirmPedido, setDeleteConfirmPedido] = (0, import_react.useState)(null);
	const [deletingPedidoId, setDeletingPedidoId] = (0, import_react.useState)(null);
	const [dispatchNowMs, setDispatchNowMs] = (0, import_react.useState)(() => Date.now());
	const expiredCallCooldownRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const lastStaleSyncRef = (0, import_react.useRef)(0);
	const prevLojaOrdersRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const initializedOrdersWatchRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		setDismissedNewOrderAlertIds([]);
		setHighlightedPedidoId(null);
	}, [loja?.id]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (highlightTimerRef.current !== null) window.clearTimeout(highlightTimerRef.current);
		};
	}, []);
	const alertNewPedidos = (0, import_react.useMemo)(() => {
		const dismissedSet = new Set(dismissedNewOrderAlertIds);
		return pedidosNovos.filter((p) => !dismissedSet.has(p.id)).slice().sort((a, b) => Number(b.id) - Number(a.id));
	}, [pedidosNovos, dismissedNewOrderAlertIds]);
	const handleDismissNewOrderAlert = (0, import_react.useCallback)(() => {
		if (alertNewPedidos.length === 0) return;
		setDismissedNewOrderAlertIds((prev) => {
			const next = new Set(prev);
			for (const p of alertNewPedidos) next.add(p.id);
			return Array.from(next);
		});
	}, [alertNewPedidos]);
	const handleOpenNewOrderFromAlert = (0, import_react.useCallback)(() => {
		if (alertNewPedidos.length === 0) return;
		const targetPedidoId = alertNewPedidos[0].id;
		setDismissedNewOrderAlertIds((prev) => {
			const next = new Set(prev);
			for (const p of alertNewPedidos) next.add(p.id);
			return Array.from(next);
		});
		setPedidosViewTab("ativos");
		navigateToSection("pedidos");
		setHighlightedPedidoId(targetPedidoId);
		if (highlightTimerRef.current !== null) window.clearTimeout(highlightTimerRef.current);
		const scrollToOrder = () => {
			const el = document.getElementById(`loja-novo-pedido-${targetPedidoId}`);
			if (el) el.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		};
		window.setTimeout(scrollToOrder, 120);
		window.setTimeout(scrollToOrder, 380);
		highlightTimerRef.current = window.setTimeout(() => {
			setHighlightedPedidoId((cur) => cur === targetPedidoId ? null : cur);
		}, 4500);
	}, [alertNewPedidos, navigateToSection]);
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
		const onFocusOrVisible = () => {
			if (document.visibilityState === "visible") setScheduleClockNowMs(Date.now());
		};
		window.addEventListener("focus", onFocusOrVisible);
		document.addEventListener("visibilitychange", onFocusOrVisible);
		return () => {
			window.clearInterval(interval);
			window.removeEventListener("focus", onFocusOrVisible);
			document.removeEventListener("visibilitychange", onFocusOrVisible);
		};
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
		if (!canGerenciarPedidos) {
			onNotify?.("err", "Você não tem permissão para gerenciar pedidos.");
			return;
		}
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
	const hasDriverWaitingAtStoreOrders = (0, import_react.useMemo)(() => lojaPedidos.some((p) => Boolean(p.chegouLojaEm) && !p.coletadoLojaEm && p.status !== "ENTREGUE" && p.status !== "CANCELADO" && p.status !== "REEMBOLSADO" && p.status !== "DEVOLVIDO" && p.status !== "NAO_DEVOLVIDO"), [lojaPedidos]);
	const hasActiveOrders = (0, import_react.useMemo)(() => lojaPedidos.some((p) => p.status !== "ENTREGUE" && p.status !== "CANCELADO" && p.status !== "REEMBOLSADO" && p.status !== "DEVOLVIDO" && p.status !== "NAO_DEVOLVIDO"), [lojaPedidos]);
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
				if (!found || found.status === "AGUARDANDO_ENTREGADOR" || found.status === "EM_ENTREGA" || found.status === "ENTREGUE" || found.status === "CANCELADO" || found.status === "REEMBOLSADO") {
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
				if (p.status === "ENTREGUE" || p.status === "CANCELADO" || p.status === "REEMBOLSADO" || p.status === "DEVOLVIDO" || p.status === "NAO_DEVOLVIDO") return false;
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
		if (!canGerenciarPedidos) {
			onNotify?.("err", "Você não tem permissão para gerenciar pedidos.");
			return;
		}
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
	platformRules.limitePesoSupermercadoKg;
	platformRules.categoriasLimitePeso;
	isFarmaciaCategory(configCategoria);
	const isDeliveryMenuEnabled = isDeliveryCategory(configCategoria || loja?.categoria);
	const activeCommissionPct = platformRules.taxaLojaAppPct;
	const [storeRepassesMap, setStoreRepassesMap] = (0, import_react.useState)({});
	const [directStoreFinanceiroPedidos, setDirectStoreFinanceiroPedidos] = (0, import_react.useState)([]);
	const activeLojaNumericId = loja ? Number(loja.id) : 0;
	(0, import_react.useEffect)(() => {
		if (isLojaColaborador || !Number.isInteger(activeLojaNumericId) || activeLojaNumericId <= 0) {
			setStoreRepassesMap({});
			setDirectStoreFinanceiroPedidos([]);
			return;
		}
		let cancelled = false;
		fetchStoreFinanceiroPedidos(activeLojaNumericId).then((rows) => {
			if (!cancelled) setDirectStoreFinanceiroPedidos(rows);
		}).catch(() => {});
		const unsubscribe = subscribeStoreRepasses(activeLojaNumericId, (liveRepasses) => {
			if (!cancelled) setStoreRepassesMap(liveRepasses);
		}, () => {});
		return () => {
			cancelled = true;
			unsubscribe();
		};
	}, [
		activeLojaNumericId,
		isLojaColaborador,
		lojaPedidos.length
	]);
	const lojaRepasseSummary = (0, import_react.useMemo)(() => {
		if (!Number.isInteger(activeLojaNumericId) || activeLojaNumericId <= 0) return null;
		const byId = /* @__PURE__ */ new Map();
		for (const p of lojaPedidos) if (Number(p.lojaId) === activeLojaNumericId) byId.set(String(p.id), p);
		for (const p of directStoreFinanceiroPedidos) if (Number(p.lojaId) === activeLojaNumericId) byId.set(String(p.id), p);
		return computeStoreUnifiedRepasseSummary({
			lojaId: activeLojaNumericId,
			pedidos: Array.from(byId.values()),
			repassesMap: storeRepassesMap,
			taxaPct: activeCommissionPct
		});
	}, [
		activeLojaNumericId,
		lojaPedidos,
		directStoreFinanceiroPedidos,
		storeRepassesMap,
		activeCommissionPct
	]);
	const lojaPendingRepasseCents = lojaRepasseSummary?.pendingCents ?? 0;
	const lojaLastPaidRepasse = lojaRepasseSummary?.lastPaid ?? null;
	const ganhosDoDia = (0, import_react.useMemo)(() => {
		if (!Number.isInteger(activeLojaNumericId) || activeLojaNumericId <= 0) return {
			cents: 0,
			count: 0
		};
		const todayIso = getTodayIsoDateLocal();
		const byId = /* @__PURE__ */ new Map();
		for (const p of lojaPedidos) if (Number(p.lojaId) === activeLojaNumericId) byId.set(String(p.id), p);
		for (const p of directStoreFinanceiroPedidos) if (Number(p.lojaId) === activeLojaNumericId) byId.set(String(p.id), p);
		let cents = 0;
		let count = 0;
		for (const p of byId.values()) {
			if (!isFinanceiroPaidOrder(p)) continue;
			const orderDate = getFinanceiroOrderDate(p);
			if (!orderDate) continue;
			if (`${orderDate.getFullYear()}-${String(orderDate.getMonth() + 1).padStart(2, "0")}-${String(orderDate.getDate()).padStart(2, "0")}` !== todayIso) continue;
			const split = computeFinanceiroOrderSplit(p, activeCommissionPct);
			cents += split.repasseCents;
			count += 1;
		}
		return {
			cents,
			count
		};
	}, [
		activeLojaNumericId,
		lojaPedidos,
		directStoreFinanceiroPedidos,
		activeCommissionPct
	]);
	(0, import_react.useRef)(false);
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
			if (loja?.id) appendLojaHistorico({
				lojaId: loja.id,
				actor: actorIdentity,
				acao: "PRODUTO_CRIADO",
				descricao: `adicionou o produto ${nome}`
			});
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
			setShowAddProductModal(false);
		}
	};
	const handleOpenAddCardapioModal = () => {
		setEditingItemId(null);
		setEditItemForm(null);
		setCardapioFeedback(null);
		setShowAddProductModal(true);
	};
	const handleCloseCardapioModal = () => {
		if (cardapioSaving) return;
		setShowAddProductModal(false);
		setEditingItemId(null);
		setEditItemForm(null);
		setCardapioFeedback(null);
	};
	const handleStartEditCardapioItem = (item) => {
		setShowAddProductModal(false);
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
		const previousItem = cardapioDraft.find((it) => it.id === editingItemId);
		const nextPreco = Math.round(preco * 100) / 100;
		if (await persistCardapioList(nextList, resolvedMenuCat ? `"${nome}" atualizado na categoria "${resolvedMenuCat}"!` : `"${nome}" atualizado no cardápio!`)) {
			if (loja?.id) {
				const priceChanged = previousItem && Math.abs(Number(previousItem.preco || 0) - nextPreco) > .001;
				appendLojaHistorico({
					lojaId: loja.id,
					actor: actorIdentity,
					acao: "PRODUTO_EDITADO",
					descricao: priceChanged ? `editou o produto ${nome} (preço de ${formatBRL(Number(previousItem.preco || 0))} para ${formatBRL(nextPreco)})` : `editou o produto ${nome}`
				});
			}
			if (resolvedMenuCat) registerMenuCategory(resolvedMenuCat);
			setEditingItemId(null);
			setEditItemForm(null);
		}
	};
	const handleTogglePauseCardapioItem = async (item) => {
		if (!canPausarProdutos) {
			onNotify?.("err", "Você não tem permissão para pausar ou despausar produtos do cardápio.");
			return;
		}
		const nextPaused = !item.pausado;
		const nextList = cardapioDraft.map((it) => it.id === item.id ? {
			...it,
			pausado: nextPaused ? true : false
		} : it);
		if (await persistCardapioList(nextList, nextPaused ? `"${item.nome}" pausado e ocultado do cardápio dos clientes.` : `"${item.nome}" despausado e já voltou ao cardápio dos clientes!`) && loja?.id) appendLojaHistorico({
			lojaId: loja.id,
			actor: actorIdentity,
			acao: nextPaused ? "PRODUTO_PAUSADO" : "PRODUTO_DESPAUSADO",
			descricao: nextPaused ? `pausou ${item.nome}` : `despausou ${item.nome}`
		});
	};
	const handleDeleteCardapioItem = async (itemId, itemNome) => {
		if (editingItemId === itemId) {
			setEditingItemId(null);
			setEditItemForm(null);
		}
		const nextList = cardapioDraft.filter((it) => it.id !== itemId);
		if (await persistCardapioList(nextList, `"${itemNome}" removido do cardápio.`) && loja?.id) appendLojaHistorico({
			lojaId: loja.id,
			actor: actorIdentity,
			acao: "PRODUTO_EXCLUIDO",
			descricao: `excluiu o produto ${itemNome}`
		});
	};
	const requestEditCardapioItemWithPin = async (item) => {
		setOpenProductMenuId(null);
		await openActionPinGate("Editar produto", () => handleStartEditCardapioItem(item));
	};
	const requestDeleteCardapioItemWithPin = async (item) => {
		setOpenProductMenuId(null);
		await openActionPinGate("Excluir produto", () => setDeleteConfirmProduto({
			id: item.id,
			nome: item.nome
		}));
	};
	const handleGenerateReturnCode = async (pedidoId) => {
		if (!canGerenciarPedidos) {
			onNotify?.("err", "Você não tem permissão para gerenciar pedidos.");
			return;
		}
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
		if (!canUsarChat) {
			onNotify?.("err", "Você não tem permissão para usar o chat do pedido.");
			return;
		}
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
		const canShowLinkScreen = shouldShowLinkStoreScreen({
			busy,
			retryingLoad,
			loadError,
			storesResolved,
			customSessionTargetId: normalizedTargetId,
			ownerLojasCount: ownerLojas?.length ?? 0,
			hasLoja: Boolean(loja)
		});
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
				children: !loadError && (busy || retryingLoad || !storesResolved) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
				}) : loadError || !loadError && normalizedTargetId !== null && !canShowLinkScreen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
								children: normalizedTargetId ? `Sua loja #${normalizedTargetId} continua vinculada à esta conta. Pode ser falha momentânea de internet.` : "Pode ser falha momentânea de internet. Sua loja e seus dados não foram apagados."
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
		taxas: {
			title: "Financeiro",
			subtitle: `A receber ${formatBRL(lojaPendingRepasseCents / 100)} · Fechamento mensal`
		},
		clima: {
			title: "Clima Sincronizado",
			subtitle: "Condição climática sincronizada na região da loja"
		},
		perfil: {
			title: "Perfil da Loja",
			subtitle: `${loja.nome} · Dados, logo, endereço, senha, PIN e novas lojas`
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
		className: `bg-[#FFF9F5] lg:bg-transparent ${pcSidebarCollapsed ? "min-h-[calc(100vh-56px)] lg:min-h-screen" : "min-h-[calc(100vh-56px)]"} lg:flex relative`,
		children: [
			!loja.ativa && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "hidden lg:block pointer-events-none fixed inset-0 z-50 btm-loja-closed-vignette"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"aria-hidden": "true",
				className: "hidden lg:block fixed inset-0 z-0 pointer-events-none select-none overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: loja_welcome_hero_1798671330126_default,
					alt: "",
					loading: "eager",
					decoding: "async",
					referrerPolicy: "no-referrer",
					className: "w-full h-full object-cover object-center scale-105 blur-[7px] saturate-[1.08] brightness-[0.82]"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-black/74 via-black/66 to-[#1A0C04]/78" })]
			}),
			pcSidebarCollapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onMouseEnter: openPcSidebar,
				onMouseLeave: scheduleClosePcSidebar,
				className: "hidden lg:block fixed top-0 left-0 bottom-0 w-5 z-40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					ref: pcReopenBtnRef,
					type: "button",
					onMouseEnter: openPcSidebar,
					onFocus: openPcSidebar,
					onClick: openPcSidebar,
					"aria-label": "Abrir menu lateral",
					title: "Passe o mouse na borda esquerda para abrir o menu",
					className: "absolute top-1/2 -translate-y-1/2 left-0 w-7 h-20 bg-transparent border-0 p-0 inline-flex items-center justify-center text-white/65 hover:text-white/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] transition-colors cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						width: "14",
						height: "38",
						viewBox: "0 0 14 38",
						fill: "currentColor",
						"aria-hidden": "true",
						className: "pointer-events-none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "6",
								cy: "7",
								r: "3"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "6",
								cy: "19",
								r: "3"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "6",
								cy: "31",
								r: "3"
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				ref: pcSidebarRef,
				"aria-label": "Menu da Loja",
				onMouseEnter: openPcSidebar,
				onMouseLeave: scheduleClosePcSidebar,
				className: `hidden ${pcSidebarCollapsed ? "lg:hidden" : "lg:flex"} lg:flex-col lg:w-64 xl:w-[272px] lg:fixed lg:top-0 lg:left-0 lg:bottom-0 lg:h-screen bg-[rgba(120,45,0,0.55)] backdrop-blur-[16px] border-r border-[rgba(255,255,255,0.15)] text-white shadow-2xl shadow-black/35 z-40`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-3 py-3.5 border-b border-[rgba(255,255,255,0.15)] flex items-center gap-1.5",
					children: isLojaColaborador ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 min-w-0 flex items-center gap-2.5 p-1.5 -m-0.5 rounded-xl text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-xl bg-white/15 border border-white/30 p-0.5 flex items-center justify-center shrink-0 overflow-hidden shadow-xs",
							children: isSafeImageSrc(loja.imagemUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: loja.imagemUrl,
								alt: loja.nome,
								className: "w-full h-full object-cover rounded-lg"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: BTMFOOD_ICON_LOJA_URL,
								alt: "BTM Para seus Negócios",
								className: "w-full h-full object-contain drop-shadow-sm"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold text-white truncate leading-tight",
								children: loja.nome
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-medium text-white/75 truncate mt-0.5",
								children: [
									colaboradorNome || colaboradorUsername || "Colaborador",
									" ·",
									" ",
									loja.ativa ? "Online" : "Pausada"
								]
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void requestProtectedSection("perfil"),
						title: "Abrir Perfil da Loja",
						"aria-label": `Abrir Perfil da Loja ${loja.nome}`,
						className: "flex-1 min-w-0 flex items-center gap-2.5 p-1.5 -m-0.5 rounded-xl hover:bg-white/10 active:bg-white/15 transition-colors text-left cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-xl bg-white/15 border border-white/30 p-0.5 flex items-center justify-center shrink-0 overflow-hidden shadow-xs",
							children: isSafeImageSrc(loja.imagemUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: loja.imagemUrl,
								alt: loja.nome,
								className: "w-full h-full object-cover rounded-lg"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: BTMFOOD_ICON_LOJA_URL,
								alt: "BTM Para seus Negócios",
								className: "w-full h-full object-contain drop-shadow-sm"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold text-white truncate leading-tight",
								children: loja.nome
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-medium text-white/70 truncate mt-0.5",
								children: [
									loja.cidade?.trim() || "Menu da Loja",
									" ·",
									" ",
									loja.ativa ? "Online" : "Pausada"
								]
							})]
						})]
					}), (() => {
						const hasMultipleStores = myOwnerLojas.length > 1;
						const currentIdx = myOwnerLojas.findIndex((l) => l.id === loja.id);
						const switchByOffset = (offset) => {
							if (!hasMultipleStores) return;
							const nextIdx = ((currentIdx >= 0 ? currentIdx : 0) + offset + myOwnerLojas.length) % myOwnerLojas.length;
							const target = myOwnerLojas[nextIdx];
							if (target && target.id !== loja.id) requestSwitchLojaWithPin(target);
						};
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-0.5 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: !hasMultipleStores,
								onClick: (e) => {
									e.stopPropagation();
									switchByOffset(-1);
								},
								"aria-label": "Loja anterior",
								title: hasMultipleStores ? "Trocar para loja anterior" : "Você só tem 1 loja cadastrada",
								className: "w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: !hasMultipleStores,
								onClick: (e) => {
									e.stopPropagation();
									switchByOffset(1);
								},
								"aria-label": "Próxima loja",
								title: hasMultipleStores ? "Trocar para próxima loja" : "Você só tem 1 loja cadastrada",
								className: "w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })
							})]
						});
					})()] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "flex-1 overflow-y-auto flex flex-col gap-1 p-3",
					"aria-label": "Navegação da Loja",
					children: [
						{
							key: "home",
							label: "Início",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-4 h-4 shrink-0" }),
							locked: false,
							active: activeSection === "home",
							onClick: () => navigateToSection("home")
						},
						{
							key: "pedidos",
							label: "Pedidos",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-4 h-4 shrink-0" }),
							locked: false,
							badge: totalPedidosAtivos > 0 ? totalPedidosAtivos : null,
							active: activeSection === "pedidos",
							onClick: () => {
								setPedidosViewTab("ativos");
								navigateToSection("pedidos");
							}
						},
						{
							key: "cardapio",
							label: "Cardápio",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UtensilsCrossed, { className: "w-4 h-4 shrink-0" }),
							locked: false,
							active: activeSection === "cardapio",
							onClick: () => navigateToSection("cardapio")
						},
						{
							key: "taxas",
							label: "Financeiro",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-4 h-4 shrink-0" }),
							locked: true,
							active: activeSection === "taxas",
							onClick: () => void requestProtectedSection("taxas")
						},
						{
							key: "clima",
							label: "Clima",
							icon: realWeather ? renderRealWeatherIcon(realWeather.current.icon, "w-4 h-4 shrink-0") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4 shrink-0" }),
							locked: false,
							active: activeSection === "clima",
							onClick: () => navigateToSection("clima")
						},
						{
							key: "horario",
							label: "Horário",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 shrink-0" }),
							locked: false,
							active: activeSection === "horario",
							onClick: () => navigateToSection("horario")
						},
						{
							key: "feedback",
							label: "Feedback",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-4 h-4 shrink-0" }),
							locked: false,
							active: false,
							onClick: () => onOpenFeedback?.()
						},
						{
							key: "suporte",
							label: "Suporte",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4 shrink-0" }),
							locked: false,
							active: false,
							onClick: () => onOpenSupport(loja.nome)
						}
					].filter((item) => !isLojaColaborador || item.key !== "taxas").map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: item.onClick,
						className: `w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-extrabold text-left transition-colors duration-200 whitespace-nowrap cursor-pointer border ${item.active ? "bg-[rgba(255,255,255,0.18)] border-[rgba(255,255,255,0.3)] text-white shadow-xs" : "border-transparent text-white hover:bg-[rgba(255,255,255,0.10)] hover:text-white"}`,
						children: [
							item.icon,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate flex-1",
								children: item.label
							}),
							"badge" in item && item.badge !== void 0 && item.badge !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-1.5 py-0.5 rounded-full bg-white text-[#CC4100] text-[10px] font-black leading-none shadow-xs font-mono-num tabular-nums shrink-0",
								children: item.badge
							}),
							item.locked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-white/75 shrink-0" })
						]
					}, item.key))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `relative z-10 flex-1 min-w-0 w-full ${activeSection === "home" ? "" : activeSection === "pedidos" && pedidosViewTab === "ativos" ? "btm-loja-home-no-orange-bar pb-8 lg:pb-0 lg:h-screen lg:flex lg:flex-col lg:overflow-hidden" : activeSection === "pedidos" ? "pb-8 lg:min-h-screen lg:flex lg:flex-col" : "pb-8"}`,
				children: [storeMaintenance.inMaintenance && hasActiveStoreOrders && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-full bg-amber-50/95 backdrop-blur-xs border-b border-amber-300 px-3.5 py-2.5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-5xl lg:max-w-6xl mx-auto flex items-start gap-2.5 text-amber-950",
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
				}), activeSection === "home" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "btm-loja-home-no-orange-bar relative min-h-[calc(100vh-56px)] lg:min-h-screen overflow-hidden bg-gradient-to-b from-[#FFE6D1] via-[#FFF4EA] to-[#FFEDE0] lg:bg-none lg:bg-[#23140B]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"aria-hidden": "true",
							className: "lg:hidden pointer-events-none select-none absolute inset-0 z-0 overflow-hidden",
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
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"aria-hidden": "true",
							className: "hidden lg:block pointer-events-none select-none absolute inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#3A1E0C] via-[#6B3310] to-[#B44D00]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: loja_welcome_hero_1798671330126_default,
									alt: "",
									loading: "eager",
									decoding: "async",
									referrerPolicy: "no-referrer",
									className: "w-full h-full object-cover object-[55%_55%] saturate-[1.15] contrast-[1.04] brightness-[1.03]"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-black/78 via-black/42 to-black/10" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-black/55 via-black/16 to-black/58" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 pb-8 lg:min-h-screen lg:flex lg:flex-col lg:justify-between lg:pt-6 lg:pb-6 lg:pl-14 lg:pr-8 xl:pr-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "lg:hidden bg-gradient-to-br from-[#FF6A00]/96 via-[#F25600]/96 to-[#CC3E00]/96 backdrop-blur-xs text-white pt-3 pb-5 sm:pb-6 px-3.5 sm:px-6 rounded-b-[28px] shadow-xl shadow-black/15 border-b border-white/15",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "max-w-5xl lg:max-w-none mx-auto space-y-3.5 lg:space-y-0 lg:flex lg:items-center lg:justify-between lg:gap-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3.5 lg:space-y-1.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 bg-black/25 border border-white/20 rounded-2xl lg:rounded-xl px-3 py-2 lg:py-1 lg:inline-flex",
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
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center justify-between gap-3",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-13 h-13 sm:w-14 sm:h-14 lg:w-12 lg:h-12 rounded-2xl bg-white/15 border border-white/30 p-1.5 flex items-center justify-center shrink-0 overflow-hidden shadow-xs",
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
														className: "text-lg sm:text-2xl lg:text-xl font-extrabold text-white truncate leading-tight",
														children: loja.nome
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] font-semibold text-white/90 truncate mt-0.5",
														children: loja.ativa ? "Loja online" : "Loja pausada · Use o botão abaixo para abrir"
													})]
												})]
											})
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-12 gap-2.5 sm:gap-3 pt-3 border-t border-white/20 lg:pt-0 lg:border-t-0 lg:shrink-0 lg:w-[295px] xl:w-[315px]",
										children: [!isLojaColaborador && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void requestProtectedSection("taxas"),
											className: "col-span-7 lg:col-span-12 relative overflow-hidden text-left rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 lg:px-4 lg:py-3 bg-gradient-to-br from-[#FF8F26] via-[#FF5E00] to-[#B83200] border-2 border-white/80 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.45)] ring-1 ring-black/15 min-w-0 flex flex-col justify-between h-full cursor-pointer hover:brightness-105 active:scale-[0.98] transition-all",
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
														className: "w-8 h-8 lg:w-7 lg:h-7 rounded-xl bg-black/85 border border-white/30 text-[#FF8533] flex items-center justify-center shadow-sm shrink-0",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-4 h-4 lg:w-3.5 lg:h-3.5" })
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative z-10 mt-2 lg:mt-1.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-lg sm:text-2xl lg:text-xl font-black text-white font-mono-num tabular-nums tracking-tight drop-shadow-xs truncate leading-tight",
															children: formatBRL(lojaPendingRepasseCents / 100)
														}),
														lojaLastPaidRepasse && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "mt-1 inline-flex items-center gap-1 rounded-md bg-black/40 border border-white/25 px-2 py-0.5 text-[10px] font-extrabold text-emerald-100 font-mono-num max-w-full truncate",
															children: [
																"Último pago: ",
																formatBRL(lojaLastPaidRepasse.valorCents / 100),
																" · ",
																formatIsoDateBR(lojaLastPaidRepasse.dataPix)
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "mt-2 lg:mt-1.5 flex items-center justify-between gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																"aria-hidden": "true",
																className: "h-1 w-10 rounded-full bg-white/85"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[10px] sm:text-[11px] font-extrabold text-white/95 whitespace-nowrap",
																children: "Ver Financeiro ›"
															})]
														})
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => navigateToSection("pedidos"),
											className: "lg:hidden col-span-5 text-left bg-black/75 hover:bg-black/85 backdrop-blur-xs border border-white/25 rounded-2xl px-3.5 py-3.5 sm:px-4 sm:py-4 text-white shadow-lg shadow-black/25 transition-colors min-w-0 flex flex-col justify-between h-full cursor-pointer",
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
									})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-5xl lg:max-w-none mx-auto px-3.5 sm:px-6 lg:px-0 pt-4 sm:pt-5 lg:pt-0 space-y-4 lg:space-y-0 lg:flex-1 lg:flex lg:flex-col lg:justify-between lg:gap-8 w-full overflow-x-clip",
								children: [
									loja.ativa ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "hidden lg:block space-y-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] relative z-30",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-inactivity-control": "true",
											className: "flex items-center justify-between gap-4 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 min-w-0 flex-1 flex-wrap",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1.5 rounded-lg bg-emerald-600/80 backdrop-blur-md border border-white/25 px-2.5 py-1 text-xs font-extrabold tracking-tight text-white shadow-md shadow-black/20 whitespace-nowrap shrink-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-white shrink-0" }), "Loja Aberta"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: handleTogglePauseInactivityTimer,
														"aria-label": inactivityTimerPaused ? "Retomar contagem de inatividade" : "Pausar contagem de inatividade",
														title: inactivityTimerPaused ? "Retomar contador" : "Pausar contador",
														className: "h-7 px-2.5 rounded-lg bg-black/32 hover:bg-black/48 border border-white/28 backdrop-blur-md text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0",
														children: inactivityTimerPaused ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Play" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pause" })] })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "inline-flex items-center gap-1.5 shrink-0",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => handleAdjustInactivityMinutes(-1),
																disabled: inactivityDurationMin <= 1,
																"aria-label": "Diminuir tempo de inatividade em 1 minuto",
																title: "Diminuir 1 minuto",
																className: "w-7 h-7 rounded-lg bg-black/32 hover:bg-black/48 border border-white/28 backdrop-blur-md disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors cursor-pointer",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "w-3.5 h-3.5 stroke-[2.75]" })
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																role: "progressbar",
																"aria-label": "Tempo restante para fechamento por inatividade",
																"aria-valuemin": 0,
																"aria-valuemax": 100,
																"aria-valuenow": Math.round(Math.max(0, Math.min(100, inactivityRemainingMs / Math.max(6e4, inactivityDurationMin * 6e4) * 100))),
																className: "w-48 xl:w-80 2xl:w-96 h-1.5 rounded-full bg-white/30 backdrop-blur-md overflow-hidden shadow-inner",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: `h-full w-full rounded-full bg-gradient-to-r from-[#FF9933] to-[#FF5E00] origin-left transition-transform duration-300 ease-linear ${inactivityTimerPaused ? "opacity-55" : ""}`,
																	style: { transform: `scaleX(${Math.max(0, Math.min(1, inactivityRemainingMs / Math.max(6e4, inactivityDurationMin * 6e4)))})` }
																})
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => handleAdjustInactivityMinutes(1),
																disabled: inactivityDurationMin >= 120,
																"aria-label": "Aumentar tempo de inatividade em 1 minuto",
																title: "Aumentar 1 minuto",
																className: "w-7 h-7 rounded-lg bg-black/32 hover:bg-black/48 border border-white/28 backdrop-blur-md disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors cursor-pointer",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5 stroke-[2.75]" })
															})
														]
													}),
													loja.abertaForaDoHorario && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] font-semibold text-white/90 whitespace-nowrap",
														children: "· Fora do horário normal"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 shrink-0",
												children: [
													canVerNotificacoes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GfoodBellAndMenu, {
														portal: "LOJA",
														targetId: loja.id,
														notificacoes: data.notificacoes ?? [],
														cupons: data.cupons ?? [],
														hideMenu: true,
														blinkWhenUnread: true,
														bellButtonClassName: "bg-[rgba(15,15,15,0.55)] hover:bg-[rgba(30,30,30,0.68)] backdrop-blur-[14px] border border-[rgba(255,255,255,0.18)] text-white shadow-lg shadow-black/25",
														onMarkNotificationsRead: onMarkNotificationsRead ?? (async () => {}),
														onDeleteNotification,
														onDeleteAllNotifications,
														onSelectMenuAction: () => {}
													}),
													canPauseStoreAction && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: busy,
														onClick: () => void handlePauseLoja(),
														className: "shrink-0 h-10 px-5 rounded-xl text-sm font-black tracking-wide inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer whitespace-nowrap shadow-lg shadow-black/25 bg-[rgba(15,15,15,0.55)] hover:bg-[rgba(30,30,30,0.68)] backdrop-blur-[14px] text-white border border-[rgba(255,255,255,0.18)]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-4 h-4 text-[#FF7A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PAUSAR LOJA" })]
													}),
													onSignOut && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "relative group shrink-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setConfirmSignOutOpen(true),
															"aria-label": "Sair",
															title: "Sair",
															className: "w-10 h-10 rounded-xl bg-black/32 hover:bg-black/48 backdrop-blur-md border border-white/28 text-white shadow-lg shadow-black/20 inline-flex items-center justify-center transition-colors cursor-pointer",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4 shrink-0" })
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															role: "tooltip",
															className: "pointer-events-none absolute top-full right-0 mt-1.5 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold whitespace-nowrap opacity-0 translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 shadow-lg z-40",
															children: "Sair"
														})]
													})
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "inline-flex flex-wrap items-center gap-2.5 px-3 py-1.5 rounded-xl bg-black/32 backdrop-blur-md border border-white/20 text-xs text-white/95",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => void requestProtectedSection("horario"),
													className: "inline-flex items-center gap-1.5 font-semibold text-white/95 hover:text-white transition-colors cursor-pointer whitespace-nowrap min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate",
														children: lojaTodayScheduleLabel
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													className: "text-white/50",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "leading-snug font-medium",
													children: inactivityTimerPaused ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
														"Fechamento por inatividade ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "font-bold text-white",
															children: "pausado"
														}),
														" (",
														formatLojaCountdownMMSS(inactivityRemainingMs),
														")"
													] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
														"Fechamento por inatividade em",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "font-mono-num tabular-nums font-bold text-white",
															children: formatLojaCountdownMMSS(inactivityRemainingMs)
														}),
														" ",
														"(limite: ",
														inactivityDurationMin,
														" min)"
													] })
												})
											]
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "hidden lg:flex items-center justify-between gap-6 rounded-2xl px-6 py-4 bg-white/78 backdrop-blur-xl border border-red-200/80 shadow-xl shadow-black/20 relative z-30",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-4 min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-11 h-11 rounded-2xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-5 h-5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 space-y-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 min-w-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-base font-extrabold text-neutral-900 tracking-tight leading-tight whitespace-nowrap",
															children: "Loja Fechada"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															"aria-hidden": "true",
															className: "text-neutral-300 text-xs",
															children: "·"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => void requestProtectedSection("horario"),
															className: "inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-[#E55F00] transition-colors cursor-pointer whitespace-nowrap min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "truncate",
																children: lojaTodayScheduleLabel
															})]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-sm text-neutral-700 leading-snug truncate",
													children: ["Os clientes não estão vendo sua loja no momento.", activePauseReason ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-neutral-500 text-xs ml-1.5",
														children: ["· ", activePauseReason]
													}) : null]
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 shrink-0",
											children: [
												canVerNotificacoes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GfoodBellAndMenu, {
													portal: "LOJA",
													targetId: loja.id,
													notificacoes: data.notificacoes ?? [],
													cupons: data.cupons ?? [],
													hideMenu: true,
													blinkWhenUnread: true,
													bellButtonClassName: "bg-[#FFF3EA] hover:bg-[#FFE4D1] border border-[#FFD6BA] text-[#E55F00] shadow-xs",
													onMarkNotificationsRead: onMarkNotificationsRead ?? (async () => {}),
													onDeleteNotification,
													onDeleteAllNotifications,
													onSelectMenuAction: () => {}
												}),
												canOpenOrResumeStoreAction && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: busy,
													onClick: handleRequestOpenLoja,
													className: "shrink-0 h-11 px-6 rounded-xl text-sm font-black tracking-wide inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer whitespace-nowrap bg-gradient-to-r from-[#FF6A00] via-[#FF5E00] to-[#E64D00] hover:from-[#F25C00] hover:to-[#D94500] text-white shadow-lg shadow-[#FF6A00]/30",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "w-4 h-4 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ABRIR LOJA" })]
												}),
												onSignOut && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative group shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setConfirmSignOutOpen(true),
														"aria-label": "Sair",
														title: "Sair",
														className: "w-11 h-11 rounded-xl bg-[#FFF3EA] hover:bg-[#FFE4D1] border border-[#FFD6BA] text-[#E55F00] shadow-xs inline-flex items-center justify-center transition-colors cursor-pointer",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4 shrink-0" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														role: "tooltip",
														className: "pointer-events-none absolute top-full right-0 mt-1.5 px-2.5 py-1 rounded-lg bg-neutral-900/90 text-white text-[11px] font-bold whitespace-nowrap opacity-0 translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 shadow-lg z-40",
														children: "Sair"
													})]
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `lg:hidden rounded-3xl p-4 sm:p-5 bg-white/95 backdrop-blur-xs shadow-lg space-y-3.5 transition-colors ${loja.ativa ? "border-2 border-[#FF6A00]/45 shadow-black/10" : "border-2 border-red-500 shadow-red-500/15"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between lg:gap-5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1 space-y-3.5 lg:space-y-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between lg:justify-start gap-2 lg:gap-3",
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
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "truncate",
															children: lojaTodayScheduleLabel
														})]
													})]
												}), !loja.ativa && activePauseReason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
												})]
											}), (loja.ativa ? canPauseStoreAction : canOpenOrResumeStoreAction) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: busy,
												onClick: () => {
													if (loja.ativa) handlePauseLoja();
													else handleRequestOpenLoja();
												},
												className: `w-full lg:w-auto lg:min-w-[215px] lg:shrink-0 min-h-[58px] lg:min-h-[52px] py-3.5 lg:py-3 px-5 lg:px-7 rounded-2xl text-base sm:text-lg lg:text-base font-black tracking-wide flex items-center justify-center gap-2.5 transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer ${loja.ativa ? "bg-white hover:bg-red-50/60 border-2 border-red-500 text-red-600 shadow-xs" : "bg-gradient-to-r from-[#FF6A00] via-[#FF5E00] to-[#E64D00] hover:from-[#F25C00] hover:to-[#D94500] text-white shadow-lg shadow-[#FF6A00]/30"}`,
												children: loja.ativa ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-6 h-6 lg:w-5 lg:h-5 text-red-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PAUSAR LOJA" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "w-6 h-6 lg:w-5 lg:h-5 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ABRIR LOJA" })] })
											})]
										}), loja.ativa ? (() => {
											const totalDurationMs = Math.max(6e4, inactivityDurationMin * 60 * 1e3);
											const progressRatio = Math.max(0, Math.min(1, inactivityRemainingMs / totalDurationMs));
											const isAlertZone = inactivityRemainingMs <= Math.min(12e4, Math.round(totalDurationMs * .2));
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												"data-inactivity-control": "true",
												className: `rounded-2xl px-3.5 sm:px-4 py-3.5 border space-y-3 transition-colors ${isAlertZone ? "bg-red-50/70 border-2 border-red-500 text-red-900" : "bg-[#FFF9F4] border-[#FFD6BA] text-neutral-800"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
												})]
											});
										})() : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-600 text-center font-medium",
											children: "Enquanto pausada, sua loja não recebe pedidos."
										})]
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
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "lg:hidden space-y-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4",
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
													onClick: () => navigateToSection("cardapio"),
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
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors shrink-0",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 group-hover:translate-x-0.5 transition-transform" })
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
													onClick: () => navigateToSection("horario"),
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
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "w-8 h-8 rounded-full bg-[#FFF3EA] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors shrink-0",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 group-hover:translate-x-0.5 transition-transform" })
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
												!isLojaColaborador && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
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
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "hidden lg:flex lg:flex-col lg:flex-1 lg:justify-between lg:gap-10",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
											"aria-label": "Boas-vindas à sua loja",
											className: "flex-1 flex flex-col justify-center py-6 max-w-[740px] drop-shadow-[0_4px_18px_rgba(0,0,0,0.55)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												className: "text-4xl xl:text-[50px] font-black text-white tracking-[-0.02em] leading-[1.08] [text-wrap:balance]",
												children: [
													"Bom trabalho hoje,",
													" ",
													isLojaColaborador ? colaboradorNome?.trim() || colaboradorUsername?.trim() || loja.nome : loja.nome
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm xl:text-[15px] font-medium text-white/70 leading-relaxed tracking-wide mt-4 max-w-[540px]",
												children: "Acompanhe seus pedidos, atualize o cardápio e gerencie sua loja pelo menu à esquerda."
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LojaQuickTipsSection, { variant: "glass" })]
									})
								]
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sticky top-0 lg:top-0 z-30 backdrop-blur-md border-b shadow-2xs shrink-0 bg-white/95 border-[#FFD6BA] lg:bg-[rgba(15,15,15,0.58)] lg:backdrop-blur-[14px] lg:border-[rgba(255,255,255,0.14)] lg:shadow-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-5xl mx-auto px-3 sm:px-6 h-16 lg:h-14 flex items-center justify-between gap-3 lg:max-w-none lg:pl-14 lg:pr-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `min-w-0 ${activeSection === "cardapio" ? "lg:hidden" : ""}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-sm sm:text-base font-extrabold truncate leading-tight text-neutral-900 lg:text-white",
									children: currentPageMeta[activeSection].title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] sm:text-xs truncate leading-tight mt-0.5 text-neutral-500 lg:text-white/70",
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
									className: `h-10 px-1.5 rounded-xl border inline-flex items-center gap-1.5 ${inactivityTimerPaused ? "bg-amber-50 border-amber-400 text-amber-800 lg:bg-amber-500/20 lg:border-amber-400/50 lg:text-amber-200" : compactAlert ? "bg-red-50 border-red-400 text-red-700 lg:bg-red-500/20 lg:border-red-400/50 lg:text-red-200" : "bg-[#FFF8F3] border-[#FFD6BA] text-[#FF6A00] lg:bg-[rgba(15,15,15,0.45)] lg:border-[rgba(255,255,255,0.18)] lg:text-white"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: handleTogglePauseInactivityTimer,
											"aria-label": inactivityTimerPaused ? "Retomar contador de inatividade" : "Pausar contador de inatividade",
											title: inactivityTimerPaused ? "Play" : "Pause",
											className: `w-7 h-7 rounded-lg flex items-center justify-center shrink-0 cursor-pointer border ${inactivityTimerPaused ? "bg-emerald-600 border-emerald-700 text-white" : "bg-white border-amber-400 text-amber-700 hover:bg-amber-50 lg:bg-white/10 lg:border-white/20 lg:text-[#FF7A00] lg:hover:bg-white/20"}`,
											children: inactivityTimerPaused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-3.5 h-3.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleAdjustInactivityMinutes(-1),
											disabled: inactivityDurationMin <= 1,
											"aria-label": "Diminuir 1 minuto de inatividade",
											className: `w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 disabled:opacity-40 cursor-pointer bg-white hover:bg-[#FFF0E6] border-[#FF6A00]/40 text-[#FF6A00] lg:bg-white/10 lg:hover:bg-white/20 lg:border-white/20 lg:text-white`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "w-3.5 h-3.5 stroke-[2.5]" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center justify-center min-w-[52px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-num tabular-nums text-[11px] font-black leading-none flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3 shrink-0" }), formatLojaCountdownMMSS(inactivityRemainingMs)]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-full h-1.5 mt-1 rounded-full overflow-hidden bg-[#FFE2CC] lg:bg-white/20`,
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
											className: `w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 disabled:opacity-40 cursor-pointer bg-white hover:bg-[#FFF0E6] border-[#FF6A00]/40 text-[#FF6A00] lg:bg-white/10 lg:hover:bg-white/20 lg:border-white/20 lg:text-white`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5 stroke-[2.5]" })
										})
									]
								});
							})(), (loja.ativa ? canPauseStoreAction : canOpenOrResumeStoreAction) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: busy,
								onClick: () => {
									if (loja.ativa) handlePauseLoja();
									else handleRequestOpenLoja();
								},
								className: `lg:hidden h-10 px-3 rounded-xl text-[11px] font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${loja.ativa ? "bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100" : "bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1]"}`,
								children: loja.ativa ? "Aberta · Pausar" : "Pausada · Abrir"
							})]
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `max-w-5xl mx-auto px-3.5 sm:px-6 w-full overflow-x-clip lg:max-w-none lg:pl-14 lg:pr-6 ${activeSection === "pedidos" && pedidosViewTab === "ativos" ? "pt-5 space-y-5 lg:pt-3.5 lg:pb-4 lg:space-y-3 lg:flex-1 lg:min-h-0 lg:flex lg:flex-col lg:overflow-hidden" : "pt-5 space-y-5 lg:pr-8"}`,
					children: [!loja.ativa && activePauseReason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:hidden rounded-2xl px-4 py-3.5 bg-white border-2 border-red-500 text-red-700 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-bold shadow-xs",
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
						}), canOpenOrResumeStoreAction && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: busy,
							onClick: handleRequestOpenLoja,
							className: "h-10 px-4 rounded-xl bg-gradient-to-r from-[#FF6A00] to-[#E64D00] hover:from-[#F25C00] hover:to-[#D94500] text-white text-xs font-black tracking-wide inline-flex items-center gap-1.5 shrink-0 shadow-sm shadow-[#FF6A00]/25 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ABRIR LOJA" })]
						})]
					}), activeSection === "clima" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border-2 border-[#FFD6BA] lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border lg:border-[rgba(255,255,255,0.18)] lg:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] rounded-3xl lg:rounded-[20px] p-5 sm:p-6 space-y-5 shadow-2xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-extrabold uppercase tracking-wider text-[#FF6A00] lg:text-[#FF7A00]",
												children: "Previsão real · Ao vivo"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												className: "text-base sm:text-lg font-extrabold text-neutral-900 lg:text-white flex items-center gap-1.5 mt-0.5 truncate",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 text-[#FF6A00] lg:text-[#FF7A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: realWeather?.cityLabel || "Localização da loja"
												})]
											}),
											realWeather?.fetchedAtIso && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-neutral-500 lg:text-white/70 mt-0.5",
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
										className: "min-h-[40px] px-3.5 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE2CC] border border-[#FFBE8F] text-[#CC4E00] lg:bg-white/10 lg:hover:bg-white/20 lg:border-white/20 lg:text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${realWeatherLoading ? "animate-spin" : ""}` }), realWeatherLoading ? "Atualizando..." : "Atualizar"]
									})]
								}),
								realWeatherOffline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 lg:bg-amber-500/20 lg:border-amber-400/40 lg:text-amber-100 px-4 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-4 h-4 text-amber-700 lg:text-amber-300 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs leading-snug",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold",
											children: "Sem conexão — mostrando última atualização"
										}), realWeatherError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-amber-800/90 lg:text-amber-100/85 mt-0.5",
											children: realWeatherError
										})]
									})]
								}),
								!realWeather && realWeatherLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-3 gap-3 animate-pulse",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 rounded-2xl bg-[#FFF5EE] lg:bg-white/10" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 rounded-2xl bg-[#FFF5EE] lg:bg-white/10" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 rounded-2xl bg-[#FFF5EE] lg:bg-white/10" })
									]
								}) : !realWeather ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] lg:bg-white/8 lg:border-white/15 p-5 text-center space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-7 h-7 text-[#FF6A00] lg:text-[#FF7A00] mx-auto" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-extrabold text-neutral-900 lg:text-white",
											children: "Não foi possível carregar a previsão agora"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-600 lg:text-white/75",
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
										className: "rounded-2xl lg:max-w-[460px] bg-gradient-to-br from-[#FF6A00]/80 to-[#F25C00]/80 lg:bg-none lg:bg-[rgba(255,122,0,0.18)] lg:border lg:border-[#FF7A00]/35 lg:backdrop-blur-xs text-white p-3.5 sm:p-4 lg:p-3.5 shadow-sm lg:shadow-none",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] font-bold text-white/85 truncate",
														children: ["Agora em ", realWeather.cityLabel]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-baseline gap-2 mt-0.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-3xl sm:text-4xl lg:text-3xl font-black font-mono-num tabular-nums leading-none",
															children: [realWeather.current.tempC, "°C"]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[11px] sm:text-xs font-bold text-white/90 whitespace-nowrap",
															children: [
																"Sensação ",
																realWeather.current.feelsLikeC,
																"°C"
															]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-extrabold text-white/95 mt-1 truncate",
														children: realWeather.current.conditionLabel
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-12 h-12 sm:w-14 sm:h-14 lg:w-11 lg:h-11 rounded-xl bg-white/15 border border-white/25 lg:bg-[rgba(255,122,0,0.22)] lg:border-[#FF7A00]/35 flex items-center justify-center shrink-0",
												children: renderRealWeatherIcon(realWeather.current.icon, "w-7 h-7 sm:w-8 sm:h-8 lg:w-6 lg:h-6 text-white lg:text-[#FF9E57]")
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-3 gap-2 mt-2.5 pt-2.5 border-t border-white/20 lg:border-[#FF7A00]/25",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-white/15 lg:bg-[rgba(255,122,0,0.12)] lg:border lg:border-[#FF7A00]/20 rounded-lg px-2.5 py-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1 text-[10px] font-semibold text-white/85",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, { className: "w-3 h-3 shrink-0 lg:text-[#FF9E57]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Umidade" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-sm sm:text-base lg:text-sm font-extrabold font-mono-num tabular-nums mt-0.5",
														children: [realWeather.current.humidityPct, "%"]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-white/15 lg:bg-[rgba(255,122,0,0.12)] lg:border lg:border-[#FF7A00]/20 rounded-lg px-2.5 py-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1 text-[10px] font-semibold text-white/85",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wind, { className: "w-3 h-3 shrink-0 lg:text-[#FF9E57]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vento" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-sm sm:text-base lg:text-sm font-extrabold font-mono-num tabular-nums mt-0.5",
														children: [realWeather.current.windKmh, " km/h"]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-white/15 lg:bg-[rgba(255,122,0,0.12)] lg:border lg:border-[#FF7A00]/20 rounded-lg px-2.5 py-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1 text-[10px] font-semibold text-white/85",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-3 h-3 shrink-0 lg:text-[#FF9E57]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Chuva hoje" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-sm sm:text-base lg:text-sm font-extrabold font-mono-num tabular-nums mt-0.5",
														children: [realWeather.rainOutlook.maxProbNext12hPct, "%"]
													})]
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `rounded-2xl p-4 border flex items-start gap-3 ${realWeather.rainOutlook.severity === "storm" ? "bg-red-50 border-red-300 text-red-900 lg:bg-red-500/20 lg:border-red-400/40 lg:text-red-100" : realWeather.rainOutlook.severity === "rain" ? "bg-amber-50 border-amber-300 text-amber-950 lg:bg-amber-500/20 lg:border-amber-400/40 lg:text-amber-100" : realWeather.rainOutlook.severity === "low" ? "bg-[#FFF8F3] border-[#FFD6BA] text-neutral-900 lg:bg-white/8 lg:border-white/15 lg:text-white" : "bg-emerald-50 border-emerald-200 text-emerald-950 lg:bg-emerald-500/20 lg:border-emerald-400/40 lg:text-emerald-100"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${realWeather.rainOutlook.severity === "storm" ? "bg-red-600 text-white" : realWeather.rainOutlook.severity === "rain" ? "bg-amber-500 text-white" : realWeather.rainOutlook.severity === "low" ? "bg-[#FF6A00] text-white" : "bg-emerald-600 text-white"}`,
											children: realWeather.rainOutlook.willRainToday ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thermometer, { className: "w-5 h-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs sm:text-sm font-extrabold leading-snug",
												children: realWeather.rainOutlook.headline
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs opacity-90 lg:text-white/85 mt-1 leading-relaxed",
												children: realWeather.rainOutlook.advice
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-xs font-extrabold uppercase tracking-wider text-neutral-600 lg:text-white/75",
											children: "Previsão de hoje e próximos dias"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "divide-y divide-[#FFE7D4] lg:divide-white/10 rounded-2xl border border-[#FFD6BA] lg:border-white/15 bg-[#FFFDFB] lg:bg-white/6 overflow-hidden",
											children: realWeather.daily.map((day, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `flex items-center justify-between gap-3 px-4 py-3 ${idx === 0 ? "bg-[#FFF5EE] lg:bg-[rgba(255,122,0,0.14)]" : ""}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-3 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-9 h-9 rounded-xl bg-white border border-[#FFD6BA] text-[#FF6A00] lg:bg-[rgba(255,122,0,0.18)] lg:border-[#FF7A00]/30 lg:text-[#FF7A00] flex items-center justify-center shrink-0",
														children: renderRealWeatherIcon(day.icon, "w-5 h-5")
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs sm:text-sm font-extrabold text-neutral-900 lg:text-white leading-tight",
															children: day.dayLabel
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-neutral-600 lg:text-white/70 truncate",
															children: day.conditionLabel
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-3 sm:gap-4 shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: `inline-flex items-center gap-1 text-xs font-bold font-mono-num tabular-nums ${day.rainProbabilityPct >= 45 ? "text-blue-700 lg:text-sky-300" : "text-neutral-500 lg:text-white/60"}`,
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, { className: "w-3.5 h-3.5" }),
															day.rainProbabilityPct,
															"%"
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-right font-mono-num tabular-nums text-xs sm:text-sm min-w-[66px]",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-extrabold text-[#FF6A00] lg:text-[#FF7A00]",
																children: [day.tempMaxC, "°"]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-neutral-400 lg:text-white/40 mx-1",
																children: "/"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-semibold text-neutral-600 lg:text-white/80",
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
							className: `rounded-3xl lg:rounded-[20px] p-5 sm:p-6 border space-y-4 shadow-2xs lg:backdrop-blur-[14px] lg:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] ${loja.climaDeclarado === "MAU_TEMPO" || regionalWeather.totalMauTempoDrivers > 0 ? "bg-red-50 border-red-300 lg:bg-[rgba(80,15,15,0.62)] lg:border-red-400/35" : "bg-white border-[#FFD6BA] lg:bg-[rgba(15,15,15,0.55)] lg:border-[rgba(255,255,255,0.18)]"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${loja.climaDeclarado === "MAU_TEMPO" || regionalWeather.totalMauTempoDrivers > 0 ? "bg-red-600 text-white" : "bg-[#FF6A00] text-white"}`,
										children: loja.climaDeclarado === "MAU_TEMPO" || regionalWeather.totalMauTempoDrivers > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-6 h-6" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-6 h-6" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-base sm:text-lg font-extrabold text-neutral-900 lg:text-white",
											children: "Clima Sincronizado na Região da Loja"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-600 lg:text-white/75",
											children: loja.climaDeclarado ? `Marcação atual da loja: ${formatClimaDeclaracaoLabel(loja.climaDeclarado)}` : "Nenhuma marcação de clima registrada no momento."
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF8F3] border border-[#FFD6BA] lg:bg-white/8 lg:border-white/15 rounded-2xl p-3.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-neutral-500 lg:text-white/70 font-semibold",
												children: "Entregadores · Mau tempo"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xl font-extrabold text-red-700 lg:text-red-300 font-mono-num tabular-nums mt-1",
												children: regionalWeather.totalMauTempoDrivers
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF8F3] border border-[#FFD6BA] lg:bg-white/8 lg:border-white/15 rounded-2xl p-3.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-neutral-500 lg:text-white/70 font-semibold",
												children: "Entregadores · Tempo bom"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xl font-extrabold text-emerald-700 lg:text-emerald-300 font-mono-num tabular-nums mt-1",
												children: regionalWeather.totalTempoBomDrivers
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF8F3] border border-[#FFD6BA] lg:bg-white/8 lg:border-white/15 rounded-2xl p-3.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-neutral-500 lg:text-white/70 font-semibold",
												children: "Lojas · Mau tempo"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xl font-extrabold text-neutral-900 lg:text-white font-mono-num tabular-nums mt-1",
												children: regionalWeather.totalMauTempoLojas
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF8F3] border border-[#FFD6BA] lg:bg-white/8 lg:border-white/15 rounded-2xl p-3.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-neutral-500 lg:text-white/70 font-semibold",
												children: "Lojas · Tempo bom"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xl font-extrabold text-neutral-900 lg:text-white font-mono-num tabular-nums mt-1",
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
									className: "text-xs text-neutral-600 lg:text-white/85 bg-[#FFF5EE] border border-[#FFD6BA] lg:bg-white/8 lg:border-white/15 rounded-xl px-3.5 py-2.5",
									children: "Abra a loja para atualizar a marcação de clima sincronizado da região."
								})
							]
						})]
					}) : activeSection === "horario" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
						onSubmit: handleSaveHorariosSemana,
						className: "space-y-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border-2 border-[#FFD6BA] lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border lg:border-[rgba(255,255,255,0.18)] lg:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] rounded-3xl lg:rounded-[20px] p-5 sm:p-6 space-y-5 shadow-2xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-11 h-11 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] lg:bg-[rgba(255,122,0,0.18)] lg:border-[#FF7A00]/30 lg:text-[#FF7A00] flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-base sm:text-lg font-extrabold text-neutral-900 lg:text-white",
											children: "Horário de Funcionamento"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-600 lg:text-white/75 mt-0.5",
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
										className: "h-9 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] lg:bg-white/10 lg:hover:bg-white/20 lg:border-white/20 lg:text-white text-xs font-extrabold cursor-pointer transition-colors",
										children: "Copiar Segunda para todos"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2.5",
									children: LOJA_DIAS_SEMANA_LIST.map((dia) => {
										const cfg = horariosDraft[dia.key];
										const isToday = String(new Date(scheduleClockNowMs).getDay()) === dia.key;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `rounded-2xl border p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${cfg.ativo ? isToday ? "bg-[#FFF8F3] border-[#FF6A00]/60 lg:bg-[rgba(255,122,0,0.14)] lg:border-[#FF7A00]/55" : "bg-white border-[#FFD6BA] lg:bg-white/8 lg:border-white/15" : "bg-neutral-50 border-neutral-200 lg:bg-black/25 lg:border-white/10"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between sm:justify-start gap-3 min-w-[180px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-sm font-extrabold text-neutral-900 lg:text-white flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: dia.label }), isToday && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-[#FF6A00] text-white",
														children: "Hoje"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-neutral-500 lg:text-white/70",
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
													className: `h-9 px-3 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer shrink-0 ${cfg.ativo ? "bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700" : "bg-white border-neutral-300 text-neutral-600 hover:bg-neutral-100 lg:bg-white/10 lg:border-white/25 lg:text-white/80 lg:hover:bg-white/20"}`,
													children: cfg.ativo ? "Abre" : "Fechado"
												})]
											}), cfg.ativo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "flex flex-col gap-1 text-[11px] font-bold text-neutral-600 lg:text-white/80",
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
														className: "h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-extrabold text-neutral-900 lg:bg-black/40 lg:border-white/20 lg:text-white lg:[color-scheme:dark] font-mono-num focus:outline-none focus:border-[#FF6A00]"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "flex flex-col gap-1 text-[11px] font-bold text-neutral-600 lg:text-white/80",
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
														className: "h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-extrabold text-neutral-900 lg:bg-black/40 lg:border-white/20 lg:text-white lg:[color-scheme:dark] font-mono-num focus:outline-none focus:border-[#FF6A00]"
													})]
												})]
											})]
										}, dia.key);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] text-neutral-700 lg:bg-white/8 lg:border-white/15 lg:text-white/85 p-3.5 text-xs space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold text-[#FF6A00] lg:text-[#FF7A00]",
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
										className: "h-11 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 lg:bg-white/10 lg:hover:bg-white/20 lg:text-white text-xs font-extrabold cursor-pointer",
										children: "Voltar"
									}), canAbrirFecharLoja ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: busy || horariosSaving || !onUpdateLojaConfig,
										className: "h-11 px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold shadow-sm shadow-[#FF6A00]/20 disabled:opacity-50 inline-flex items-center gap-2 cursor-pointer",
										children: [horariosSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Salvar Horário da Loja" })]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-11 px-4 rounded-xl bg-neutral-100 border border-neutral-200 text-neutral-500 lg:bg-white/10 lg:border-white/20 lg:text-white/70 text-xs font-bold inline-flex items-center",
										children: "Sem permissão para alterar o horário"
									})]
								})
							]
						})
					}) : activeSection === "minhas_lojas" && !isLojaColaborador ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => navigateToSection("perfil"),
											className: "min-h-[44px] px-4 rounded-xl bg-[#FFF8F3] hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#CC4E00] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 shrink-0" }), "Voltar ao Perfil"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleOpenAddBranchForm,
											className: "min-h-[44px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm shadow-[#FF6A00]/20 cursor-pointer transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 shrink-0" }), addBranchOpen ? "Fechar formulário" : "Adicionar nova loja"]
										})]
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
																		categoria: nextCat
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
					}) : activeSection === "perfil" && !isLojaColaborador ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto pb-0.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									role: "tablist",
									"aria-label": "Seções do Perfil da Loja",
									className: "inline-flex items-center gap-1.5 min-w-max bg-white border border-[#FFD6BA] lg:bg-[rgba(15,15,15,0.58)] lg:backdrop-blur-[14px] lg:border-[rgba(255,255,255,0.18)] rounded-2xl p-1.5 shadow-sm",
									children: [
										{
											key: "perfil",
											label: "Perfil",
											icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3.5 h-3.5 shrink-0" })
										},
										{
											key: "endereco",
											label: "Endereço e Mapa",
											icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 shrink-0" })
										},
										{
											key: "senha",
											label: "Trocar Senha",
											icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-3.5 h-3.5 shrink-0" })
										},
										{
											key: "colaboradores",
											label: "Colaboradores",
											icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 shrink-0" })
										},
										{
											key: "historico",
											label: "Histórico",
											icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-3.5 h-3.5 shrink-0" })
										}
									].map((tab) => {
										const selected = perfilTab === tab.key;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											role: "tab",
											"aria-selected": selected,
											onClick: () => setPerfilTab(tab.key),
											className: `h-9 px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${selected ? "bg-[#FF6A00] text-white shadow-sm shadow-[#FF6A00]/30" : "text-neutral-700 hover:bg-[#FFF0E6] hover:text-[#FF6A00] lg:text-white/80 lg:hover:bg-white/10 lg:hover:text-white"}`,
											children: [tab.icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label })]
										}, tab.key);
									})
								})
							}),
							perfilTab === "perfil" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:hidden bg-gradient-to-r from-[#FFF5EE] to-white border-2 border-[#FFBE8F] rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs",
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
									onClick: handleOpenAddBranchFromProfile,
									className: "min-h-[42px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 shrink-0" }), "Adicionar outra loja"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3 border-b border-[#FFF0E6] pb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setLogoFeedback(null);
												setShowLogoEditorModal(true);
											},
											title: "Clique para trocar a logo da loja",
											"aria-label": "Trocar logo da loja",
											className: "w-12 h-12 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] hover:border-[#FF6A00] hover:ring-2 hover:ring-[#FF6A00]/20 text-[#FF6A00] flex items-center justify-center shrink-0 overflow-hidden cursor-pointer transition-all",
											children: isSafeImageSrc(loja.imagemUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: loja.imagemUrl,
												alt: `Logo ${loja.nome}`,
												className: "w-full h-full object-cover"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-6 h-6" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
													className: "text-lg font-extrabold text-neutral-900 truncate",
													children: ["Perfil da Loja · ", loja.nome]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														setLogoFeedback(null);
														setShowLogoEditorModal(true);
													},
													className: "h-7 px-2.5 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-[11px] font-extrabold inline-flex items-center gap-1 shrink-0 cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3 h-3 shrink-0" }), "Trocar logo"]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-neutral-500 truncate mt-0.5",
												children: [
													loja.categoria,
													loja.categoria === "Outro" && loja.categoriaOutro ? ` (${loja.categoriaOutro})` : "",
													" ",
													"· ",
													loja.endereco
												]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleOpenAddBranchFromProfile,
											title: "Adicionar nova loja",
											"aria-label": "Adicionar nova loja",
											className: "h-9 px-3.5 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm shadow-[#FF6A00]/25 cursor-pointer transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 shrink-0 stroke-[2.5]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Nova loja" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `px-3 py-1 rounded-xl text-xs font-extrabold ${loja.ativa ? "bg-emerald-600 text-white" : "bg-neutral-600 text-white"}`,
											children: loja.ativa ? "ABERTA" : "PAUSADA"
										})]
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
							})] }),
							showLogoEditorModal && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "dialog",
								"aria-modal": "true",
								"aria-label": "Trocar logo da loja",
								onClick: () => {
									if (!logoSaving) setShowLogoEditorModal(false);
								},
								className: "fixed inset-0 z-[1200] bg-black/65 backdrop-blur-[8px] flex items-center justify-center p-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: (e) => e.stopPropagation(),
									className: "w-full max-w-md bg-white border-2 border-[#FFD6BA] rounded-3xl shadow-2xl overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-base font-extrabold truncate",
												children: "Logo da Loja"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: logoSaving,
											onClick: () => setShowLogoEditorModal(false),
											"aria-label": "Fechar",
											className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer disabled:opacity-50",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-5 space-y-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-20 h-20 rounded-2xl border-2 border-[#FFD6BA] bg-[#FFF8F3] overflow-hidden flex items-center justify-center shrink-0 shadow-xs",
													children: isSafeImageSrc(logoDraft) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: logoDraft,
														alt: `Prévia logo ${loja.nome}`,
														className: "w-full h-full object-cover"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-8 h-8 text-[#FF6A00]" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0 space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm font-extrabold text-neutral-900 truncate",
														children: loja.nome
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-neutral-500 leading-relaxed",
														children: "Escolha uma imagem PNG, JPG ou WEBP para cortar e salvar."
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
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
													className: "flex-1 h-10 px-3.5 rounded-xl border-2 border-dashed border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors disabled:opacity-60",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Escolher e cortar novo logo" })]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "flex-1 h-10 px-3.5 rounded-xl border-2 border-dashed border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-3.5 h-3.5 shrink-0" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Escolher e cortar novo logo" }),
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
													className: "h-10 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shadow-xs cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 shrink-0" }), logoSaving ? "Salvando..." : "Salvar Novo Logo"]
												})]
											}),
											logoFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: `text-xs font-bold px-3 py-2 rounded-xl border leading-relaxed ${logoFeedback.type === "ok" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-300 text-red-700"}`,
												children: logoFeedback.text
											})
										]
									})]
								})
							}), document.body),
							perfilTab === "endereco" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								ref: storeAddressSectionRef,
								className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm",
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
							perfilTab === "senha" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => void handleChangeStorePassword(e),
									className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-3.5 shadow-sm",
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
											className: "w-full sm:w-auto h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" }), pwdSaving ? "Atualizando senha..." : "Atualizar Senha"]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm",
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
													children: "Protege Cardápio, Horário da Loja, Perfil da Loja, Minhas Lojas e Financeiro. As abas Pedidos e Clima Sincronizado permanecem sempre liberadas."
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
											children: hasStorePanelPin ? "Para trocar o PIN desta loja, informe o PIN atual de 4 dígitos. Se esqueceu o PIN, use \"Esqueci meu PIN\" para redefinir com a senha de login da loja." : "Crie agora o PIN de 4 dígitos desta loja para proteger as configurações administrativas."
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0",
											children: [hasStorePanelPin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: openForgotPinModal,
												className: "w-full sm:w-auto min-h-[44px] px-4 rounded-xl bg-[#FFF8F3] hover:bg-[#FFF0E6] border-2 border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors",
												children: "Esqueci meu PIN"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => void handleOpenChangeStorePinModal(),
												className: "w-full sm:w-auto min-h-[44px] px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-xs shrink-0 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 shrink-0" }), hasStorePanelPin ? "Trocar PIN da Loja" : "Criar PIN da Loja"]
											})]
										})]
									})]
								})]
							}),
							perfilTab === "colaboradores" && loja && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LojaColaboradoresPanel, {
								lojaId: loja.id,
								lojaNome: loja.nome,
								onNotify,
								onRequestOwnerPin: async ({ targetLabel, afterUnlock }) => {
									const status = await loadStorePanelPinStatus(loja.id);
									setPinGateModal({
										mode: status.hasPin ? "verify" : "create",
										pinScope: "owner",
										targetLabel,
										afterUnlock: () => {
											afterUnlock();
										}
									});
								}
							}),
							perfilTab === "historico" && loja && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LojaHistoricoPanel, { lojaId: loja.id })
						]
					}) : activeSection === "cardapio" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center bg-white border border-[#FFD6BA] lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border-[rgba(255,255,255,0.18)] lg:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.4)] rounded-2xl px-4 sm:px-5 py-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "hidden lg:block",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 lg:text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "text-base sm:text-lg font-extrabold text-neutral-900 lg:text-white leading-tight",
											children: [
												"Produtos do Cardápio",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-flex items-center justify-center min-w-[26px] h-6 px-2 ml-1.5 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] lg:bg-[#FF7A00] lg:text-white text-xs font-black font-mono-num align-middle",
													children: cardapioDraft.length
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-500 lg:text-white/70 mt-0.5",
											children: "Gerencie os itens publicados para os clientes. Use Pausar no card ou os três pontinhos para editar e excluir."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex lg:justify-end shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleOpenAddCardapioModal,
											className: "h-10 px-5 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.98] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-lg shadow-[#FF6A00]/30 transition-all cursor-pointer shrink-0 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 stroke-[2.75] shrink-0" }), "Novo produto"]
										})
									})
								]
							}),
							cardapioFeedback && !showAddProductModal && !editingItemId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-2xl px-4 py-3 text-xs font-bold border flex items-center justify-between gap-2 ${cardapioFeedback.type === "ok" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-700"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cardapioFeedback.text }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCardapioFeedback(null),
									className: "text-xs font-extrabold opacity-75 hover:opacity-100 px-2 py-0.5 cursor-pointer",
									children: "OK"
								})]
							}),
							cardapioDraft.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-[#FFD6BA] rounded-3xl p-10 text-center space-y-3 shadow-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-14 h-14 mx-auto rounded-full bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UtensilsCrossed, { className: "w-6 h-6" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-extrabold text-neutral-900",
										children: "Nenhum produto cadastrado ainda"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-neutral-500",
										children: [
											"Clique em ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Novo produto" }),
											" no topo para adicionar o primeiro item ao seu cardápio."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "pt-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleOpenAddCardapioModal,
											className: "h-11 px-5 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 stroke-[2.75]" }), "Novo produto"]
										})
									})
								]
							}) : (() => {
								const groups = isDeliveryMenuEnabled ? groupedCardapio : [{
									category: "",
									key: "__all__",
									items: cardapioDraft
								}];
								const activeGroup = groups.find((g) => g.key === selectedCardapioCategoryKey) || groups[0];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [isDeliveryMenuEnabled && groups.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-x-auto pb-0.5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											role: "tablist",
											"aria-label": "Categorias do cardápio",
											className: "inline-flex items-center gap-1.5 min-w-max bg-white border border-[#FFD6BA] lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border-[rgba(255,255,255,0.18)] rounded-2xl p-1.5 shadow-sm",
											children: groups.map((group) => {
												const isSelected = activeGroup?.key === group.key;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													role: "tab",
													"aria-selected": isSelected,
													onClick: () => setSelectedCardapioCategoryKey(group.key),
													className: `h-9 px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${isSelected ? "bg-[#FF6A00] text-white shadow-sm shadow-[#FF6A00]/30" : "text-neutral-700 hover:bg-[#FFF0E6] hover:text-[#FF6A00] lg:text-white/85 lg:hover:bg-white/10 lg:hover:text-white"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: group.category || "Todos" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `px-1.5 py-0.5 rounded-full text-[10px] font-black font-mono-num leading-none ${isSelected ? "bg-white/25 text-white" : "bg-[#FFF0E6] text-[#FF6A00] lg:bg-white/15 lg:text-white"}`,
														children: group.items.length
													})]
												}, group.key);
											})
										})
									}), activeGroup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3",
										children: activeGroup.items.map((item) => {
											const isItemPaused = Boolean(item.pausado);
											const isMenuOpen = openProductMenuId === item.id;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `relative rounded-xl p-3 flex flex-col justify-between gap-2.5 border transition-all shadow-md shadow-black/15 ${isMenuOpen ? "z-30" : "z-0"} ${isItemPaused ? "bg-white/90 border-neutral-300 opacity-85" : "bg-white border-white/80 hover:shadow-lg hover:-translate-y-0.5"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start gap-2.5 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: `w-16 h-16 rounded-lg bg-[#FFF8F3] border overflow-hidden flex items-center justify-center shrink-0 ${isItemPaused ? "border-neutral-300 grayscale" : "border-[#FFD6BA]"}`,
														children: isSafeImageSrc(item.imagemUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: item.imagemUrl,
															alt: item.nome,
															referrerPolicy: "no-referrer",
															className: "w-full h-full object-cover"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-5 h-5 text-[#FF6A00]/60" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 flex-1 space-y-0.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-start justify-between gap-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: `text-[13px] font-extrabold leading-snug line-clamp-2 ${isItemPaused ? "text-neutral-600" : "text-neutral-900"}`,
																	children: item.nome
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex items-center gap-1 shrink-0",
																	"data-product-menu": "true",
																	children: [isItemPaused && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "px-1.5 py-0.5 rounded-full bg-neutral-200 text-neutral-700 text-[9px] font-black uppercase tracking-wide shrink-0",
																		children: "Pausado"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "relative",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																			type: "button",
																			onClick: (e) => {
																				e.stopPropagation();
																				setOpenProductMenuId((prev) => prev === item.id ? null : item.id);
																			},
																			"aria-label": `Mais opções para ${item.nome}`,
																			"aria-haspopup": "menu",
																			"aria-expanded": isMenuOpen,
																			title: "Editar ou excluir",
																			className: "w-7 h-7 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 inline-flex items-center justify-center transition-colors cursor-pointer",
																			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, { className: "w-4 h-4" })
																		}), isMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																			role: "menu",
																			className: "absolute right-0 top-8 z-30 min-w-[148px] bg-white border border-[#FFD6BA] rounded-xl shadow-xl py-1 overflow-hidden",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																				type: "button",
																				role: "menuitem",
																				onClick: () => void requestEditCardapioItemWithPin(item),
																				className: "w-full px-3 py-2 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center justify-between gap-2 cursor-pointer transition-colors",
																				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																					className: "inline-flex items-center gap-2",
																					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3.5 h-3.5 shrink-0" }), "Editar"]
																				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3 opacity-45 shrink-0" })]
																			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																				type: "button",
																				role: "menuitem",
																				disabled: busy || cardapioSaving,
																				onClick: () => void requestDeleteCardapioItemWithPin(item),
																				className: "w-full px-3 py-2 text-left text-xs font-bold text-red-600 hover:bg-red-50 flex items-center justify-between gap-2 cursor-pointer transition-colors disabled:opacity-50",
																				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																					className: "inline-flex items-center gap-2",
																					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5 shrink-0" }), "Excluir"]
																				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3 opacity-45 shrink-0" })]
																			})]
																		})]
																	})]
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: `text-sm font-black font-mono-num ${isItemPaused ? "text-neutral-500" : "text-[#FF6A00]"}`,
																children: formatBRL(item.preco)
															}),
															item.descricao && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] text-neutral-500 line-clamp-1 leading-snug",
																children: item.descricao
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center gap-1 text-[10px] text-neutral-500 pt-0.5",
																children: [
																	item.pesoKg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "font-mono-num",
																		children: formatWeightKg(item.pesoKg)
																	}) : null,
																	item.pesoKg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		"aria-hidden": "true",
																		children: "·"
																	}) : null,
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.modoMontagem === "CLIENTE_MONTA" ? `Cliente monta (${(item.opcoesMontagem ?? []).length} opções)` : "Já vem montado" })
																]
															})
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex items-center pt-2 border-t border-neutral-100",
													children: canPausarProdutos ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: busy || cardapioSaving,
														onClick: () => void handleTogglePauseCardapioItem(item),
														className: `w-full min-h-[32px] px-2.5 rounded-lg border text-[11px] font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50 ${isItemPaused ? "bg-emerald-600 hover:bg-emerald-700 border-emerald-700 text-white" : "bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-800"}`,
														children: isItemPaused ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "w-3.5 h-3.5 shrink-0" }), "Despausar"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-3.5 h-3.5 shrink-0" }), "Pausar"] })
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "w-full min-h-[32px] px-2.5 rounded-lg bg-neutral-100 border border-neutral-200 text-neutral-500 text-[11px] font-bold inline-flex items-center justify-center",
														children: "Sem permissão para pausar"
													})
												})]
											}, item.id);
										})
									})]
								});
							})(),
							(showAddProductModal || editingItemId && editItemForm) && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "dialog",
								"aria-modal": "true",
								"aria-label": editingItemId && editItemForm ? `Editar produto ${editItemForm.nome}` : "Novo produto",
								onClick: handleCloseCardapioModal,
								className: "fixed inset-0 z-[1300] bg-black/65 backdrop-blur-[8px] flex items-center justify-center p-3 sm:p-6 overflow-y-auto",
								children: editingItemId && editItemForm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									noValidate: true,
									onClick: (e) => e.stopPropagation(),
									onSubmit: (e) => void handleSaveEditCardapioItem(e),
									className: "w-full max-w-2xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-[#FFD6BA] flex flex-col overflow-hidden",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-[#FFF0E6] shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-base sm:text-lg font-extrabold text-neutral-900 truncate",
													children: "Editar produto"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-neutral-500 truncate mt-0.5",
													children: editItemForm.nome || "Atualize as informações e salve as alterações."
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: cardapioSaving,
												onClick: handleCancelEditCardapioItem,
												"aria-label": "Fechar sem salvar",
												className: "w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center cursor-pointer shrink-0 disabled:opacity-50",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 min-h-0 overflow-y-auto px-5 sm:px-6 py-5 space-y-4",
											children: [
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
														className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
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
															value: editItemForm.preco,
															onChange: (e) => setEditItemForm((prev) => prev ? {
																...prev,
																preco: e.target.value
															} : prev),
															className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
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
																value: editItemForm.imagemUrl,
																onChange: (e) => setEditItemForm((prev) => prev ? {
																	...prev,
																	imagemUrl: e.target.value
																} : prev),
																className: "flex-1 min-w-0 h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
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
																className: "h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer shrink-0",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" }), "Foto"]
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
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
															className: `min-h-[42px] px-4 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${editItemForm.modoMontagem === "MONTADO" ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA]"}`,
															children: "Já vem montado"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setEditItemForm((prev) => prev ? {
																...prev,
																modoMontagem: "CLIENTE_MONTA"
															} : prev),
															className: `min-h-[42px] px-4 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${editItemForm.modoMontagem === "CLIENTE_MONTA" ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA]"}`,
															children: "Cliente monta"
														})]
													})]
												}),
												editItemForm.modoMontagem === "CLIENTE_MONTA" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5 space-y-3",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-extrabold text-[#FF6A00]",
															children: "Opções / adicionais deste produto:"
														}),
														editItemForm.opcoesMontagem.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "flex flex-wrap gap-1.5",
															children: editItemForm.opcoesMontagem.map((op, opIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1.5 text-xs bg-white border border-[#FFD6BA] text-neutral-800 px-2.5 py-1 rounded-lg font-semibold",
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
															className: "grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end",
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
																	value: editOptDraft.precoAdicional,
																	onChange: (e) => setEditOptDraft((d) => ({
																		...d,
																		precoAdicional: e.target.value
																	})),
																	className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
																})] }),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: handleAddEditItemOpt,
																	className: "h-10 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold cursor-pointer transition-colors",
																	children: "+ Opção"
																})
															]
														})
													]
												}),
												cardapioFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `rounded-xl px-3.5 py-2.5 text-xs font-bold border ${cardapioFeedback.type === "ok" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-700"}`,
													children: cardapioFeedback.text
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "px-5 sm:px-6 py-4 border-t border-[#FFF0E6] bg-[#FFFCFA] flex items-center justify-end gap-2.5 shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "submit",
												disabled: busy || cardapioSaving,
												className: "w-full sm:w-auto min-h-[46px] px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 shrink-0" }), cardapioSaving ? "Salvando..." : "Salvar alterações"]
											})
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									noValidate: true,
									onClick: (e) => e.stopPropagation(),
									onSubmit: (e) => void handleAddCardapioItem(e),
									className: "w-full max-w-2xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-[#FFD6BA] flex flex-col overflow-hidden",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-[#FFF0E6] shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-base sm:text-lg font-extrabold text-neutral-900",
													children: "Novo produto"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-neutral-500 mt-0.5",
													children: "Preencha os campos abaixo e clique em Adicionar ao Cardápio para publicar."
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: cardapioSaving,
												onClick: handleCloseCardapioModal,
												"aria-label": "Fechar sem salvar",
												className: "w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center cursor-pointer shrink-0 disabled:opacity-50",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 min-h-0 overflow-y-auto px-5 sm:px-6 py-5 space-y-4",
											children: [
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
												cardapioFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `rounded-xl px-3.5 py-2.5 text-xs font-bold border ${cardapioFeedback.type === "ok" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-700"}`,
													children: cardapioFeedback.text
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "px-5 sm:px-6 py-4 border-t border-[#FFF0E6] bg-[#FFFCFA] flex items-center justify-end gap-2.5 shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "submit",
												disabled: busy || cardapioSaving,
												className: "w-full sm:w-auto min-h-[46px] px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.99] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 shrink-0" }), cardapioSaving ? "Salvando..." : "Adicionar ao Cardápio"]
											})
										})
									]
								})
							}), document.body)
						]
					}) : activeSection === "taxas" && !isLojaColaborador ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-6",
						children: loja && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LojaFinanceiroMensalCard, {
							lojaId: loja.id,
							lojaNome: loja.nome,
							pedidos: lojaPedidos,
							taxaPct: activeCommissionPct
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						!loja.ativa && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden lg:flex items-center justify-between gap-4 bg-[rgba(127,29,29,0.58)] backdrop-blur-[14px] border border-red-400/50 rounded-2xl px-5 py-3 shadow-lg shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-xl bg-red-500/25 border border-red-400/40 text-red-200 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4.5 h-4.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-extrabold text-white leading-snug",
									children: "Você não pode receber pedidos, a loja está fechada"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => navigateToSection("home"),
								className: "shrink-0 h-9 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm cursor-pointer whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ir para Início abrir loja" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-3 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hidden lg:flex items-center justify-between gap-4 bg-[rgba(15,15,15,0.55)] backdrop-blur-[14px] border border-[rgba(255,255,255,0.18)] rounded-2xl px-4 py-2.5 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4)] flex-1 min-w-0 max-w-md",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-[rgba(255,122,0,0.18)] border border-[#FF7A00]/30 text-[#FF7A00] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-4.5 h-4.5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-bold text-white/75 leading-tight",
											children: "Ganhos do dia"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 mt-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-lg font-black text-white font-mono-num tabular-nums leading-tight",
												children: ganhosDoDiaVisible ? (ganhosDoDia.cents / 100).toLocaleString("pt-BR", {
													style: "currency",
													currency: "BRL"
												}) : "••••"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void handleToggleGanhosDoDiaVisibility(),
												"aria-label": ganhosDoDiaVisible ? "Esconder ganhos do dia" : "Mostrar ganhos do dia (requer PIN)",
												title: ganhosDoDiaVisible ? "Esconder valor" : "Mostrar valor (requer PIN)",
												className: "w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-[#FF7A00] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0",
												children: ganhosDoDiaVisible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" })
											})]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-semibold text-white/70 whitespace-nowrap shrink-0",
									children: ganhosDoDia.count === 1 ? "1 pedido pago hoje" : `${ganhosDoDia.count} pedidos pagos hoje`
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2.5 bg-white border border-[#FFD6BA] rounded-2xl p-2 shadow-2xs lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border-[rgba(255,255,255,0.18)] lg:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4)] lg:p-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 flex-1 sm:flex-none sm:inline-flex gap-1 bg-[#FFF0E6] lg:bg-white/10 rounded-xl p-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setPedidosViewTab("ativos"),
										className: `min-h-[40px] lg:min-h-[36px] px-4 rounded-lg text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer ${pedidosViewTab === "ativos" ? "bg-[#FF6A00] text-white shadow-xs" : "text-[#FF6A00] hover:bg-white/70 lg:text-white/80 lg:hover:bg-white/10 lg:hover:text-white"}`,
										children: [
											"Ativos (",
											totalPedidosAtivos,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setPedidosViewTab("historico"),
										className: `min-h-[40px] lg:min-h-[36px] px-4 rounded-lg text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer ${pedidosViewTab === "historico" ? "bg-[#FF6A00] text-white shadow-xs" : "text-[#FF6A00] hover:bg-white/70 lg:text-white/80 lg:hover:bg-white/10 lg:hover:text-white"}`,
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
									className: "h-10 lg:h-9 px-3.5 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] lg:bg-white/10 lg:hover:bg-white/18 lg:border-white/18 lg:text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 whitespace-nowrap transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${manualRefreshingPedidos ? "animate-spin" : ""}` }), manualRefreshingPedidos ? "Atualizando..." : "Atualizar"]
								})]
							})]
						}),
						driverAcceptedBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-emerald-600/95 lg:backdrop-blur-[14px] text-white rounded-2xl p-4 lg:py-2.5 lg:px-4 shadow-md flex items-center justify-between gap-3 shrink-0",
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
						(() => {
							const renderProntosOuHistoricoContent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [lastRetiradaReceipt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border-2 border-emerald-400 bg-emerald-50 lg:bg-emerald-950/75 lg:border-emerald-400/60 p-4 shadow-sm flex items-start justify-between gap-3 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-emerald-600 lg:text-emerald-300 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1 text-xs text-emerald-950 lg:text-emerald-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-extrabold text-sm text-emerald-800 lg:text-emerald-200",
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
													className: "text-neutral-900 lg:text-white",
													children: formatCentsBRL(lastRetiradaReceipt.cashDueCents)
												}),
												" ",
												"· Seu líquido:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-emerald-700 lg:text-emerald-300",
													children: formatCentsBRL(lastRetiradaReceipt.valorLojaCents)
												})
											]
										}), lastRetiradaReceipt.feeDeductedFromSaldoCents > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-bold text-[#B83200] lg:text-orange-300",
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
											className: "font-bold text-emerald-800 lg:text-emerald-200",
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
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pago" }),
												" · Entrou",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-emerald-700 lg:text-emerald-300",
													children: formatCentsBRL(lastRetiradaReceipt.valorLojaCents)
												}),
												" ",
												"no seu saldo."
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setLastRetiradaReceipt(null),
									className: "p-1 rounded-lg text-emerald-700 hover:bg-emerald-100 lg:text-emerald-200 lg:hover:bg-white/10 shrink-0 cursor-pointer",
									"aria-label": "Fechar resumo da retirada",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})]
							}), (pedidosViewTab === "ativos" ? pedidosAtivosOutros : pedidosHistoricoFinalizados).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-500 lg:flex-1 lg:flex lg:flex-col lg:items-center lg:justify-center lg:gap-2.5 lg:bg-transparent lg:border-0 lg:text-white/55 lg:py-12",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, { className: "hidden lg:block w-10 h-10 text-white/35" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pedidosViewTab === "ativos" ? "Nenhum pedido pronto ou em rota por aqui." : "Nenhum pedido finalizado no histórico ainda." })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: pedidosViewTab === "ativos" ? "bg-white border border-[#FFD6BA] rounded-2xl divide-y divide-[#FFF0E6] lg:bg-transparent lg:border-0 lg:divide-y-0 lg:space-y-3" : "bg-white border border-[#FFD6BA] rounded-2xl divide-y divide-[#FFF0E6] lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border-[rgba(255,255,255,0.18)] lg:divide-y-0 lg:space-y-3 lg:p-4 lg:rounded-[20px]",
								children: (pedidosViewTab === "ativos" ? pedidosAtivosOutros : pedidosHistoricoFinalizados).map((p) => {
									const ent = p.entregadorId ? entregadorById[p.entregadorId] : null;
									const isRetirada = p.tipoEntrega === "RETIRADA";
									const paySummary = computePedidoStorePaymentSummary(p);
									const isCashRetiradaPendingConfirm = p.status === "PRONTO" && isRetirada && paySummary.cashDueCents > 0;
									const isPaidRetiradaPendingConfirm = p.status === "PRONTO" && isRetirada && paySummary.cashDueCents === 0;
									const isProprio = !p.entregadorId && p.entregadorOrigem === "PROPRIO";
									const optimisticCallTs = callingDriverMap[p.id];
									const isAwaitingDriver = !isRetirada && !isProprio && !p.entregadorId && !p.chegouLojaEm && (p.status === "AGUARDANDO_ENTREGADOR" || p.status === "PRONTO" && Boolean(optimisticCallTs));
									const effectiveStatus = isAwaitingDriver ? "AGUARDANDO_ENTREGADOR" : p.status;
									const callStartMs = isAwaitingDriver ? optimisticCallTs ?? new Date(p.chamadaIniciadaEm ?? p.updatedAt ?? p.createdAt).getTime() : 0;
									const remainingCallSec = isAwaitingDriver ? Math.max(0, Math.ceil((DRIVER_CALL_TIMEOUT_MS - Math.max(0, dispatchNowMs - callStartMs)) / 1e3)) : 0;
									const remMin = Math.floor(remainingCallSec / 60);
									const remSec = String(remainingCallSec % 60).padStart(2, "0");
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 space-y-3 hover:bg-[#FFF0E6]/40 lg:bg-[rgba(255,255,255,0.11)] lg:hover:bg-[rgba(255,255,255,0.14)] lg:border lg:border-[rgba(255,255,255,0.18)] lg:rounded-2xl lg:transition-colors",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap items-center gap-2 text-sm",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "font-mono-num font-bold text-[#FF6A00] lg:text-[#FF9E42]",
																	children: ["#", p.id]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-neutral-300 lg:text-white/30",
																	children: "·"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-semibold text-neutral-900 lg:text-white lg:font-bold",
																	children: p.clienteNome
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-neutral-300 lg:text-white/30",
																	children: "·"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: `text-xs font-bold ${effectiveStatus === "ENTREGUE" ? "text-emerald-600 lg:text-emerald-300" : effectiveStatus === "NAO_DEVOLVIDO" ? "text-red-600 lg:text-red-300" : effectiveStatus === "DEVOLVIDO" ? "text-amber-700 lg:text-amber-300" : effectiveStatus === "AGUARDANDO_ENTREGADOR" || effectiveStatus === "EM_ENTREGA" && !isProprio && !p.coletadoLojaEm ? "text-amber-600 lg:text-amber-300" : "text-[#FF6A00] lg:text-[#FF9E42]"}`,
																	children: formatOrderStatusLabel(effectiveStatus, p)
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md",
																	children: "Pago"
																}),
																getPedidoAdmFinalizacaoInfo(p, data.registros).finalizadoPorAdm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[10px] font-extrabold bg-amber-100 border border-amber-300 text-amber-900 px-2 py-0.5 rounded-md",
																	children: "Finalizado pelo ADM"
																}),
																isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md",
																	children: "RETIRAR NA LOJA · TAXA R$ 0,00"
																}),
																isProprio && !isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[10px] font-extrabold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md",
																	children: "PEDIDO ANTIGO · ENTREGA PRÓPRIA"
																}),
																p.isBrindeBtm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[10px] font-extrabold bg-[#FF6A00] text-white px-2 py-0.5 rounded-md",
																	children: "🎁 BRINDE BTM · SEM CÓDIGO"
																}),
																renderTipoEnderecoBadge(p),
																p.codigoEntrega && !p.isBrindeBtm && !isProprio && !isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-neutral-300 lg:text-white/30",
																	children: "·"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "text-xs font-mono-num font-bold bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] lg:bg-[#FF7A00]/20 lg:border-[#FF7A00]/45 lg:text-[#FFD2A6] px-2 py-0.5 rounded-md",
																	children: ["Cód Entrega: ", p.codigoEntrega]
																})] })
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-neutral-400 lg:text-white/60 mt-1",
															children: formatDateTime(p.createdAt)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs text-neutral-500 lg:text-white/85 mt-1 leading-relaxed",
															children: p.itens.map((i) => `${i.qtd}x ${i.nome}${i.montagemEscolha ? ` (${i.montagemEscolha})` : ""}`).join(", ")
														}),
														!isCashRetiradaPendingConfirm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] font-mono-num text-neutral-600 lg:text-white/75 mt-1",
															children: [
																"Loja recebe",
																" ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "text-emerald-700 lg:text-emerald-300",
																	children: formatBRL(p.valorLoja)
																})
															]
														})
													]
												}), !isCashRetiradaPendingConfirm && !isPaidRetiradaPendingConfirm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex flex-wrap items-center gap-2.5 shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-right mr-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "font-mono-num font-bold text-sm text-emerald-700 lg:text-emerald-300",
															children: formatBRL(p.valorLoja)
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-neutral-500 lg:text-white/65",
															children: p.pagoLoja ? "Repasse pago" : "Valor que a loja recebe"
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
													canGerenciarPedidos ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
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
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "w-full min-h-[40px] px-3 rounded-xl bg-neutral-100 border border-neutral-200 text-neutral-500 text-xs font-bold inline-flex items-center justify-center",
														children: "Sem permissão para gerenciar pedidos"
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
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), "Pago · Não cobrar"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs text-emerald-950 mt-1 font-mono-num",
														children: [
															"Loja recebe:",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-emerald-700 text-sm",
																children: formatCentsBRL(paySummary.valorLojaCents)
															})
														]
													})] }), canGerenciarPedidos ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: Boolean(orderBusyById[p.id]),
														onClick: () => void runOrderAction(p.id, "Confirmar retirada", async () => {
															await onUpdatePedidoStatus(p.id, "ENTREGUE");
															setLastRetiradaReceipt({
																pedidoId: p.id,
																clienteNome: p.clienteNome || "Cliente",
																paymentMethodLabel: "Pago",
																cashDueCents: 0,
																valorLojaCents: paySummary.valorLojaCents,
																feeDeductedFromSaldoCents: 0,
																creditToSaldoCents: paySummary.creditToSaldoCents,
																taxaLojaCents: paySummary.taxaLojaCents
															});
															onNotify?.("ok", `Retirada #${p.id} confirmada! Pago · ${formatCentsBRL(paySummary.valorLojaCents)} creditado no seu saldo.`);
														}),
														className: "min-h-[42px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }), orderBusyById[p.id] ? "Finalizando..." : "Confirmar Retirada (Pago)"]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "min-h-[36px] px-3 rounded-xl bg-neutral-100 border border-neutral-200 text-neutral-500 text-[11px] font-bold inline-flex items-center",
														children: "Sem permissão para gerenciar pedidos"
													})]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2.5",
												children: [
													canGerenciarPedidos && effectiveStatus === "PRONTO" && !isRetirada && !isProprio && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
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
													}), canGerenciarPedidos && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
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
													canGerenciarPedidos && p.status === "PRONTO" && isProprio && !isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: Boolean(orderBusyById[p.id]),
														onClick: () => void runOrderAction(p.id, "Saiu para entrega", () => onUpdatePedidoStatus(p.id, "EM_ENTREGA", "PROPRIO")),
														className: "min-h-[36px] py-1.5 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold disabled:opacity-50",
														children: "Saiu para entrega"
													}),
													canGerenciarPedidos && p.status === "EM_ENTREGA" && isProprio && !isRetirada && !isPedidoLockedByAppDriver(p) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: Boolean(orderBusyById[p.id]),
														onClick: () => void runOrderAction(p.id, "Finalizar entrega", () => onUpdatePedidoStatus(p.id, "ENTREGUE", "PROPRIO")),
														className: "min-h-[36px] py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold disabled:opacity-50",
														children: orderBusyById[p.id] ? "Finalizando..." : "Finalizar Entrega (Sem Senha)"
													}),
													isPedidoLockedByAppDriver(p) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: `h-9 px-3 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 border ${p.coletadoLojaEm ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-amber-50 border-amber-300 text-amber-900"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-3.5 h-3.5 shrink-0" }), p.coletadoLojaEm ? "Saiu para entrega (com entregador)" : p.chegouLojaEm ? "Entregador chegou na loja" : "Entregador indo buscar na loja"]
													})
												]
											}),
											renderOrderActionError(p.id),
											Boolean(p.chegouLojaEm) && !p.coletadoLojaEm && p.status !== "ENTREGUE" && p.status !== "CANCELADO" && p.status !== "REEMBOLSADO" && calculateStoreWaitFee(p.chegouLojaEm, dispatchNowMs).overFreeLimit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
													}), canGerenciarPedidos && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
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
													" · ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-emerald-700",
														children: "Pago"
													})
												]
											}),
											ent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DriverAvatarCard, { entregador: ent }),
											renderClimaProofAndUnlock(p),
											canUsarChat ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderChatBox, {
												pedidoId: p.id,
												mensagens: data.pedidoMensagens ?? [],
												remetenteTipo: "LOJA",
												remetenteNome: loja.nome,
												clienteFotoUrl: data.clientes.find((c) => c.id === p.clienteId)?.fotoUrl,
												onSendMessage: handleSendChatMessage,
												climaRegistro: p.climaRegistro
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-bold text-neutral-500 lg:text-white/60 bg-neutral-100/80 lg:bg-white/5 border border-neutral-200 lg:border-white/10 rounded-xl px-3 py-2 text-center",
												children: "Sem permissão para usar o chat"
											})
										]
									}, p.id);
								})
							})] });
							if (pedidosViewTab === "historico") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-lg font-extrabold text-[#FF6A00] lg:text-white",
										children: "Histórico de Pedidos"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] lg:bg-[#FF7A00] lg:text-white text-xs font-black font-mono-num",
										children: pedidosHistoricoFinalizados.length
									})]
								}), renderProntosOuHistoricoContent()]
							});
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-6 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-4 lg:flex-1 lg:min-h-0 lg:items-stretch",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
										className: "space-y-3 lg:space-y-0 lg:flex lg:flex-col lg:min-h-0 lg:overflow-hidden lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border lg:border-[rgba(255,255,255,0.18)] lg:rounded-[20px] lg:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2 lg:flex-nowrap lg:px-4 lg:py-3.5 lg:border-b lg:border-white/12 lg:shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-lg lg:text-[15px] font-bold lg:font-extrabold text-[#FF6A00] lg:text-white truncate",
													children: "Pedidos Novos"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] lg:bg-[#FF7A00] lg:text-white text-xs font-black font-mono-num shrink-0",
													children: pedidosNovos.length
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2 lg:justify-end",
												children: [
													pedidosNovos.length > 0 && orderRingMinRemainingMs !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "h-8 lg:h-7 px-3 lg:px-2.5 rounded-xl lg:rounded-lg bg-red-600 text-white text-xs lg:text-[11px] font-extrabold inline-flex items-center gap-1.5 font-mono-num tabular-nums",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5" }),
															"Aceite em ",
															formatLojaCountdownMMSS(orderRingMinRemainingMs)
														]
													}),
													pedidosNovos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => stopLojaOrderBellAlert(),
														className: "h-8 lg:h-7 px-3 lg:px-2.5 rounded-xl lg:rounded-lg bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] lg:bg-white/12 lg:hover:bg-white/20 lg:border-white/20 lg:text-white text-xs lg:text-[11px] font-extrabold inline-flex items-center gap-1.5 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-3.5 h-3.5" }), "Silenciar campainha"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs text-neutral-500 lg:hidden",
														children: "Entregas realizadas pelos entregadores do app BTMFood"
													})
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:p-3.5 btm-pedidos-col-scroll lg:flex lg:flex-col",
											children: pedidosNovos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-[#FFF0E6]/60 border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-600 lg:flex-1 lg:flex lg:flex-col lg:items-center lg:justify-center lg:gap-2.5 lg:bg-transparent lg:border-0 lg:text-white/55 lg:py-12",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "hidden lg:block w-10 h-10 text-white/35" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Nenhum pedido novo por aqui." })]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-3",
												children: pedidosNovos.map((p) => {
													const isRetirada = p.tipoEntrega === "RETIRADA";
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														id: `loja-novo-pedido-${p.id}`,
														className: `bg-white border-2 rounded-2xl p-5 lg:p-4 space-y-4 lg:space-y-3 transition-all lg:bg-[rgba(255,255,255,0.11)] lg:hover:bg-[rgba(255,255,255,0.14)] lg:border ${highlightedPedidoId === p.id ? "border-[#FF6A00] ring-4 ring-[#FF6A00]/45 shadow-lg shadow-[#FF6A00]/20 lg:border-[#FF7A00]" : "border-[#FF6A00]/40 shadow-xs lg:border-[rgba(255,255,255,0.20)] lg:shadow-none"}`,
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-start justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "min-w-0",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																			className: "flex flex-wrap items-center gap-2",
																			children: [
																				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																					className: "font-mono-num font-bold text-base text-[#FF6A00] lg:text-[#FF9E42]",
																					children: ["Pedido #", p.id]
																				}),
																				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																					className: "text-neutral-300 lg:text-white/30",
																					children: "·"
																				}),
																				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																					className: "text-xs font-bold px-2 py-0.5 rounded-md border text-emerald-800 bg-emerald-100 border-emerald-200",
																					children: "Pago"
																				}),
																				p.isBrindeBtm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																					className: "text-xs font-extrabold text-white bg-[#FF6A00] px-2 py-0.5 rounded-md border border-[#EA580C]",
																					children: "🎁 BRINDE BTM"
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
																				"Brinde enviado pelo BTM Food: a loja recebe ",
																				formatBRL(p.valorLoja),
																				" normalmente."
																			]
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																			className: "text-xs text-neutral-600 lg:text-white/75 mt-1",
																			children: [
																				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
																					className: "text-neutral-900 lg:text-white font-bold",
																					children: ["Cliente: ", p.clienteNome || "Cliente"]
																				}),
																				" ",
																				"· ",
																				formatDateTime(p.createdAt)
																			]
																		})
																	]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "text-right shrink-0",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "font-mono-num font-bold text-base text-emerald-700 lg:text-emerald-300",
																		children: formatBRL(p.valorLoja)
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-[11px] text-neutral-500 lg:text-white/65",
																		children: "Você recebe"
																	})]
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "border-t border-b border-[#FFF0E6] lg:border-white/12 py-3 space-y-1",
																children: [p.itens.map((it, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex justify-between text-sm text-neutral-700 lg:text-white/90 gap-2",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
																			className: "font-mono-num text-[#FF6A00] lg:text-[#FF9E42]",
																			children: [it.qtd, "x"]
																		}),
																		" ",
																		it.nome,
																		it.montagemEscolha ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "block text-[11px] text-[#FF6A00] lg:text-[#FFB067] font-semibold",
																			children: ["Montagem: ", it.montagemEscolha]
																		}) : null,
																		it.pesoKg && it.pesoKg > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "text-[11px] text-neutral-500 lg:text-white/60 ml-1",
																			children: [
																				"(",
																				formatWeightKg(it.pesoKg * it.qtd),
																				")"
																			]
																		}) : null
																	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "font-mono-num shrink-0 lg:text-white",
																		children: formatBRL(it.preco * it.qtd)
																	})]
																}, idx)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex flex-wrap items-center gap-2 pt-1",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-xs text-neutral-500 lg:text-white/70",
																		children: isRetirada ? "Retirada no balcão (sem entrega)" : `Entrega (${Number(p.distanciaKm ?? 0).toFixed(1)} km): ${p.enderecoEntrega}`
																	}), renderTipoEnderecoBadge(p)]
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between gap-2 bg-[#FFF0E6] border border-[#FFD6BA] lg:bg-black/25 lg:border-white/15 rounded-xl px-3 py-2.5 text-xs",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "inline-flex items-center gap-1.5 font-bold text-emerald-800 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded-md",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), "Pago"]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "text-right",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-neutral-500 lg:text-white/70 mr-1.5",
																		children: "Loja recebe:"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																		className: "font-mono-num text-sm text-emerald-700 lg:text-emerald-300",
																		children: formatBRL(p.valorLoja)
																	})]
																})]
															}),
															renderOrderActionError(p.id),
															!canGerenciarPedidos ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "rounded-xl bg-neutral-100 border border-neutral-200 text-neutral-500 lg:bg-white/8 lg:border-white/15 lg:text-white/70 px-3 py-2 text-xs font-bold text-center",
																children: "Sem permissão para gerenciar pedidos"
															}) : isRetirada ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex flex-col sm:flex-row sm:items-center gap-2",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	disabled: Boolean(orderBusyById[p.id]),
																	onClick: () => void runOrderAction(p.id, "Aceitar pedido", () => onUpdatePedidoStatus(p.id, "ACEITO", "APP")),
																	className: "w-full sm:flex-1 min-h-[44px] py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 text-center leading-tight transition-colors disabled:opacity-50",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 shrink-0" }), orderBusyById[p.id] ? "Aceitando..." : "ACEITAR PEDIDO (RETIRADA - SEM TAXA)"]
																})
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex flex-col sm:flex-row sm:items-center gap-2",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	disabled: Boolean(orderBusyById[p.id]),
																	onClick: () => void runOrderAction(p.id, "Aceitar pedido", () => onUpdatePedidoStatus(p.id, "ACEITO", "APP")),
																	className: "w-full sm:flex-1 h-11 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-sm disabled:opacity-50",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 shrink-0" }), orderBusyById[p.id] ? "Aceitando..." : "ACEITAR PEDIDO"]
																})
															}),
															renderClimaProofAndUnlock(p),
															canUsarChat ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderChatBox, {
																pedidoId: p.id,
																mensagens: data.pedidoMensagens ?? [],
																remetenteTipo: "LOJA",
																remetenteNome: loja.nome,
																clienteFotoUrl: data.clientes.find((c) => c.id === p.clienteId)?.fotoUrl,
																onSendMessage: handleSendChatMessage,
																climaRegistro: p.climaRegistro
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] font-bold text-neutral-500 lg:text-white/60 bg-neutral-100/80 lg:bg-white/5 border border-neutral-200 lg:border-white/10 rounded-xl px-3 py-2 text-center",
																children: "Sem permissão para usar o chat"
															})
														]
													}, p.id);
												})
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
										className: "space-y-3 lg:space-y-0 lg:flex lg:flex-col lg:min-h-0 lg:overflow-hidden lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border lg:border-[rgba(255,255,255,0.18)] lg:rounded-[20px] lg:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center justify-between gap-2 lg:px-4 lg:py-3.5 lg:border-b lg:border-white/12 lg:shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-lg lg:text-[15px] font-bold lg:font-extrabold text-[#FF6A00] lg:text-white truncate",
													children: "Em Preparo"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] lg:bg-[#FF7A00] lg:text-white text-xs font-black font-mono-num shrink-0",
													children: pedidosAceitos.length
												})]
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:p-3.5 btm-pedidos-col-scroll lg:flex lg:flex-col",
											children: pedidosAceitos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-[#FFF0E6]/60 border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-600 lg:flex-1 lg:flex lg:flex-col lg:items-center lg:justify-center lg:gap-2.5 lg:bg-transparent lg:border-0 lg:text-white/55 lg:py-12",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChefHat, { className: "hidden lg:block w-10 h-10 text-white/35" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Nenhum pedido em preparo por aqui." })]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-3",
												children: pedidosAceitos.map((p) => {
													const ent = p.entregadorId ? entregadorById[p.entregadorId] : null;
													const isRetirada = p.tipoEntrega === "RETIRADA";
													const isProprio = p.entregadorOrigem === "PROPRIO";
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "bg-white border border-[#FFD6BA] rounded-2xl p-5 lg:p-4 space-y-4 lg:space-y-3 lg:bg-[rgba(255,255,255,0.11)] lg:hover:bg-[rgba(255,255,255,0.14)] lg:border-[rgba(255,255,255,0.20)] lg:transition-colors",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-start justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "min-w-0",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "flex flex-wrap items-center gap-2",
																		children: [
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChefHat, { className: "w-4 h-4 text-[#FF6A00] lg:text-[#FF9E42]" }),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																				className: "font-mono-num font-bold text-[#FF6A00] lg:text-[#FF9E42]",
																				children: ["Pedido #", p.id]
																			}),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																				className: "text-neutral-300 lg:text-white/30",
																				children: "·"
																			}),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																				className: "text-xs font-bold text-[#FF6A00] lg:text-[#FFB067]",
																				children: "EM PREPARO"
																			}),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																				className: "text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md",
																				children: "Pago"
																			}),
																			isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																				className: "text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md",
																				children: "RETIRADA · TAXA R$ 0,00"
																			}),
																			isProprio && !isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																				className: "text-[10px] font-extrabold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md",
																				children: "PEDIDO ANTIGO · ENTREGA PRÓPRIA"
																			}),
																			renderTipoEnderecoBadge(p)
																		]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-xs text-neutral-600 lg:text-white/75 mt-1",
																		children: [
																			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
																				className: "text-neutral-900 lg:text-white font-bold",
																				children: ["Cliente: ", p.clienteNome || "Cliente"]
																			}),
																			" ",
																			"· ",
																			formatDateTime(p.createdAt)
																		]
																	})]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "text-right shrink-0",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "font-mono-num font-bold text-emerald-700 lg:text-emerald-300 block",
																		children: formatBRL(p.valorLoja)
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-[10px] text-neutral-500 lg:text-white/65",
																		children: "Você recebe"
																	})]
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "text-sm text-neutral-700 lg:text-white/90 space-y-1 border-t border-b border-transparent lg:border-white/12 lg:py-2.5",
																children: p.itens.map((it, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
																		className: "font-mono-num text-[#FF6A00] lg:text-[#FF9E42]",
																		children: [it.qtd, "x"]
																	}),
																	" ",
																	it.nome,
																	it.montagemEscolha ? ` (${it.montagemEscolha})` : ""
																] }, idx))
															}),
															!isRetirada && !isProprio && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "bg-[#FFF0E6] border border-[#FF6A00]/40 lg:bg-[#FF7A00]/16 lg:border-[#FF7A00]/35 rounded-xl px-3 py-2 text-xs font-bold text-[#FF6A00] lg:text-[#FFD2A6]",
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
																		children: "Pedido histórico (entrega própria anterior)"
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
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "font-bold text-emerald-700",
																			children: "Pago"
																		})
																	] })
																]
															}),
															ent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DriverAvatarCard, { entregador: ent }),
															renderClimaProofAndUnlock(p),
															canUsarChat ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderChatBox, {
																pedidoId: p.id,
																mensagens: data.pedidoMensagens ?? [],
																remetenteTipo: "LOJA",
																remetenteNome: loja.nome,
																clienteFotoUrl: data.clientes.find((c) => c.id === p.clienteId)?.fotoUrl,
																onSendMessage: handleSendChatMessage,
																climaRegistro: p.climaRegistro
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] font-bold text-neutral-500 lg:text-white/60 bg-neutral-100/80 lg:bg-white/5 border border-neutral-200 lg:border-white/10 rounded-xl px-3 py-2 text-center",
																children: "Sem permissão para usar o chat"
															}),
															renderOrderActionError(p.id),
															!canGerenciarPedidos ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "rounded-xl bg-neutral-100 border border-neutral-200 text-neutral-500 lg:bg-white/8 lg:border-white/15 lg:text-white/70 px-3 py-2 text-xs font-bold text-center",
																children: "Sem permissão para gerenciar pedidos"
															}) : !isPedidoLockedByAppDriver(p) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex flex-col sm:flex-row sm:items-center flex-wrap gap-2",
																children: isProprio && !isRetirada ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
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
																})
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: `rounded-xl px-3 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 border ${p.coletadoLojaEm ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-amber-50 border-amber-300 text-amber-900"}`,
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4 shrink-0" }), p.coletadoLojaEm ? "Com o entregador — saiu para entrega" : p.chegouLojaEm ? "Entregador chegou na loja — aguardando retirada" : "Entregador indo buscar na loja"]
															})
														]
													}, p.id);
												})
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
										className: "space-y-3 lg:space-y-0 lg:flex lg:flex-col lg:min-h-0 lg:overflow-hidden lg:bg-[rgba(15,15,15,0.55)] lg:backdrop-blur-[14px] lg:border lg:border-[rgba(255,255,255,0.18)] lg:rounded-[20px] lg:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center justify-between gap-2 lg:px-4 lg:py-3.5 lg:border-b lg:border-white/12 lg:shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-lg lg:text-[15px] font-bold lg:font-extrabold text-[#FF6A00] lg:text-white truncate",
													children: "Prontos & Em Rota"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] lg:bg-[#FF7A00] lg:text-white text-xs font-black font-mono-num shrink-0",
													children: pedidosAtivosOutros.length
												})]
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-3 lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:p-3.5 btm-pedidos-col-scroll lg:flex lg:flex-col",
											children: renderProntosOuHistoricoContent()
										})]
									})
								]
							});
						})()
					] })]
				})] })]
			}),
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
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "lg:hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeatherResponsibilityWarningBox, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "hidden lg:flex items-center gap-2.5 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-red-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Marque a verdade: o sistema cruza as informações e mentir gera responsabilidade." })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "lg:hidden rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 text-xs space-y-1",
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
									formatBRL(deleteConfirmPedido.valorLoja),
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
			deleteConfirmProduto && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": `Excluir ${deleteConfirmProduto.nome}`,
				onClick: () => {
					if (!cardapioSaving) setDeleteConfirmProduto(null);
				},
				className: "fixed inset-0 z-[1350] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "bg-white border-2 border-red-600 rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-red-600 text-white px-5 py-4 flex items-center justify-between gap-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold truncate",
								children: "Excluir produto"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: cardapioSaving,
							onClick: () => setDeleteConfirmProduto(null),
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
									"O produto ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: deleteConfirmProduto.nome }),
									" será removido do cardápio da sua loja."
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: cardapioSaving,
								onClick: () => setDeleteConfirmProduto(null),
								className: "h-12 px-4 rounded-2xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-sm font-extrabold cursor-pointer",
								children: "Cancelar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: cardapioSaving,
								onClick: () => {
									const target = deleteConfirmProduto;
									setDeleteConfirmProduto(null);
									handleDeleteCardapioItem(target.id, target.nome);
								},
								className: "h-12 px-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold disabled:opacity-50 cursor-pointer",
								children: cardapioSaving ? "Excluindo..." : "Sim, excluir"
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
				customVerify: pinGateModal.pinScope === "colab" ? (pin) => verifyLojaColaboradorUserPin(colaboradorId || "", pin) : void 0,
				customTitle: pinGateModal.pinScope === "colab" ? "PIN de colaborador" : void 0,
				hideForgotPin: pinGateModal.pinScope === "colab",
				lockoutLabelMinutes: pinGateModal.pinScope === "colab" ? 10 : 5,
				onClose: () => setPinGateModal(null),
				onForgotPin: () => {
					setPinGateModal(null);
					openAjustesPasswordGate({
						defaultTab: "senha",
						openForgotPin: true
					});
				},
				onSuccess: ({ mode }) => {
					const modalData = pinGateModal;
					setPinGateModal(null);
					if (modalData.pinScope !== "colab") setHasStorePanelPin(true);
					setStorePanelPinLockedUntil(null);
					if (modalData.pinScope !== "colab") {
						if (mode === "create") onNotify?.("ok", `PIN de 4 dígitos da loja ${loja.nome} criado com sucesso!`);
						else if (mode === "change") onNotify?.("ok", `PIN da loja ${loja.nome} alterado com sucesso!`);
					}
					if (modalData.targetSection) navigateToSection(modalData.targetSection);
					modalData.afterUnlock?.();
				}
			}),
			ajustesPasswordGate && loja && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[9998] flex items-center justify-center bg-black/55 backdrop-blur-xs p-4",
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Confirmar senha de login para entrar no Perfil da Loja",
				onClick: closeAjustesPasswordGate,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-3xl bg-white border-2 border-[#FFD6BA] shadow-2xl overflow-hidden",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-gradient-to-r from-[#FF6A00] to-[#FF8A00] px-5 py-4 text-white flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-base font-extrabold truncate",
								children: ["Perfil da Loja · ", loja.nome]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-white/90 truncate",
								children: "Confirme a senha de login da loja"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => void handleSubmitAjustesPasswordGate(e),
						className: "p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-neutral-600 leading-relaxed",
								children: [
									"Para acessar o Perfil da Loja, digite a ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "senha de login" }),
									" da conta desta loja. Se esqueceu seu PIN, dentro de ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Trocar senha" }),
									" você pode redefini-lo."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-[#FF6A00] mb-1.5",
								children: "Senha de login da loja"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
								required: true,
								autoFocus: true,
								autoComplete: "current-password",
								disabled: ajustesGateBusy,
								value: ajustesGatePassword,
								onChange: (e) => {
									setAjustesGatePassword(e.target.value);
									if (ajustesGateError) setAjustesGateError(null);
								},
								placeholder: "Digite a senha de login da loja",
								className: "w-full h-11 px-3.5 rounded-xl border-2 border-[#FFD6BA] bg-[#FFF8F3] text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00] focus:bg-white"
							})] }),
							ajustesGateError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2",
								children: ajustesGateError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2.5 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: ajustesGateBusy,
									onClick: closeAjustesPasswordGate,
									className: "h-11 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-extrabold cursor-pointer transition-colors",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: ajustesGateBusy,
									className: "h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-55 text-white text-xs font-extrabold cursor-pointer transition-colors inline-flex items-center justify-center gap-1.5 shadow-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 shrink-0" }), ajustesGateBusy ? "Verificando..." : "Entrar no Perfil"]
								})]
							})
						]
					})]
				})
			}), document.body),
			forgotPinModalOpen && loja && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[9999] flex items-center justify-center bg-black/55 backdrop-blur-xs p-4",
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Redefinir PIN da loja com senha de login",
				onClick: closeForgotPinModal,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-3xl bg-white border-2 border-[#FFD6BA] shadow-2xl overflow-hidden",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-gradient-to-r from-[#FF6A00] to-[#FF8A00] px-5 py-4 text-white flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-extrabold truncate",
								children: "Esqueci meu PIN"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-white/90 truncate",
								children: [
									"Redefinir PIN de ",
									loja.nome,
									" com a senha da loja"
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => void handleSubmitForgotPin(e),
						className: "p-5 space-y-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-neutral-600 leading-relaxed",
								children: [
									"Confirme a ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "senha de login da loja" }),
									" e escolha um novo PIN de 4 números. Qualquer bloqueio temporário do PIN será removido."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-[#FF6A00] mb-1",
								children: "Senha de login da loja"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
								required: true,
								autoFocus: true,
								autoComplete: "current-password",
								disabled: forgotPinBusy,
								value: forgotPinPassword,
								onChange: (e) => {
									setForgotPinPassword(e.target.value);
									if (forgotPinError) setForgotPinError(null);
								},
								placeholder: "Digite a senha de login da loja",
								className: "w-full h-11 px-3.5 rounded-xl border-2 border-[#FFD6BA] bg-[#FFF8F3] text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00] focus:bg-white"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold text-[#FF6A00] mb-1",
									children: "Novo PIN (4 números)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									pattern: "[0-9]*",
									maxLength: 4,
									required: true,
									autoComplete: "new-password",
									disabled: forgotPinBusy,
									value: forgotPinNew,
									onChange: (e) => {
										setForgotPinNew(e.target.value.replace(/\D/g, "").slice(0, 4));
										if (forgotPinError) setForgotPinError(null);
									},
									placeholder: "0000",
									className: "w-full h-11 px-3 rounded-xl border-2 border-[#FFD6BA] bg-[#FFF8F3] text-center text-lg font-black font-mono-num tracking-[0.25em] text-neutral-900 focus:outline-none focus:border-[#FF6A00] focus:bg-white"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold text-[#FF6A00] mb-1",
									children: "Confirmar novo PIN"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									pattern: "[0-9]*",
									maxLength: 4,
									required: true,
									autoComplete: "new-password",
									disabled: forgotPinBusy,
									value: forgotPinConfirm,
									onChange: (e) => {
										setForgotPinConfirm(e.target.value.replace(/\D/g, "").slice(0, 4));
										if (forgotPinError) setForgotPinError(null);
									},
									placeholder: "0000",
									className: "w-full h-11 px-3 rounded-xl border-2 border-[#FFD6BA] bg-[#FFF8F3] text-center text-lg font-black font-mono-num tracking-[0.25em] text-neutral-900 focus:outline-none focus:border-[#FF6A00] focus:bg-white"
								})] })]
							}),
							forgotPinError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2",
								children: forgotPinError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2.5 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: forgotPinBusy,
									onClick: closeForgotPinModal,
									className: "h-11 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-extrabold cursor-pointer transition-colors",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: forgotPinBusy,
									className: "h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-55 text-white text-xs font-extrabold cursor-pointer transition-colors shadow-xs",
									children: forgotPinBusy ? "Salvando PIN..." : "Salvar novo PIN"
								})]
							})
						]
					})]
				})
			}), document.body),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreLogoCropModal, {
				open: Boolean(logoCropModal),
				imageSrc: logoCropModal?.src ?? null,
				title: logoCropModal?.target === "branch" ? "Ajustar e cortar logo da nova loja" : "Ajustar e cortar logo da loja",
				onCancel: () => setLogoCropModal(null),
				onConfirm: handleConfirmLogoCrop
			}),
			alertNewPedidos.length > 0 && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none fixed inset-x-3 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:left-auto sm:right-5 sm:bottom-5 sm:w-[348px] z-[9990] flex justify-center sm:justify-end",
				role: "status",
				"aria-live": "polite",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-auto w-full max-w-[380px] sm:max-w-none bg-white border-2 border-[#FF6A00] rounded-2xl shadow-2xl shadow-[#FF6A00]/25 overflow-hidden flex items-stretch",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleOpenNewOrderFromAlert,
						className: "flex-1 min-w-0 p-3.5 text-left flex items-center gap-3 hover:bg-[#FFF6EE] active:bg-[#FFEDE0] transition-colors cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-11 h-11 rounded-xl bg-[#FF6A00] text-white flex items-center justify-center shrink-0 shadow-sm btm-bell-blink",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-extrabold text-[#FF6A00] leading-tight",
									children: alertNewPedidos.length === 1 ? "Novo pedido!" : `${alertNewPedidos.length} novos pedidos!`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold text-neutral-900 font-mono-num truncate mt-0.5",
									children: alertNewPedidos.length === 1 ? `Pedido #${alertNewPedidos[0].id}` : `Mais recente #${alertNewPedidos[0].id} · ${alertNewPedidos.slice(0, 4).map((o) => `#${o.id}`).join(", ")}${alertNewPedidos.length > 4 ? "…" : ""}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-semibold text-neutral-500 mt-0.5",
									children: "Clique para abrir direto em Pedidos"
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleDismissNewOrderAlert,
						"aria-label": "Fechar alerta de novo pedido",
						title: "Fechar",
						className: "w-10 shrink-0 border-l border-[#FFE2CC] text-neutral-500 hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition-colors cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				})
			}), document.body),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmailVerificationModal, {
				pending: pendingVerify,
				busy,
				onClose: () => setPendingVerify(null),
				onVerifyCode: onVerifyEmailCode,
				onResendCode: onResendEmailCode
			}),
			confirmSignOutOpen && onSignOut && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "loja-confirm-signout-title",
				onClick: () => setConfirmSignOutOpen(false),
				className: "fixed inset-0 z-[10050] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-sm rounded-2xl bg-white border border-[#FFD6BA] shadow-2xl p-6 space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-full bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								id: "loja-confirm-signout-title",
								className: "text-base font-extrabold text-neutral-900 leading-snug",
								children: "Quer sair da sua conta?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-neutral-600 mt-1 leading-relaxed",
								children: "Você precisará entrar novamente para acessar o painel da loja."
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConfirmSignOutOpen(false),
							className: "h-10 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold transition-colors cursor-pointer",
							children: "Cancelar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setConfirmSignOutOpen(false);
								onSignOut();
							},
							className: "h-10 px-5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold transition-colors cursor-pointer",
							children: "Sair"
						})]
					})]
				})
			}), document.body)
		]
	});
};
var LojaQuickTipsSection = ({ variant = "default" }) => {
	const isGlass = variant === "glass";
	const cardClass = isGlass ? "bg-[rgba(15,15,15,0.55)] backdrop-blur-[14px] border border-[rgba(255,255,255,0.18)] rounded-[20px] p-5 xl:p-6 shadow-[0_10px_28px_-8px_rgba(0,0,0,0.35)] hover:shadow-[0_16px_34px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 flex flex-col gap-3 transition-all duration-300 ease-out" : "bg-white/82 hover:bg-white/92 backdrop-blur-md border border-white/60 rounded-2xl p-4 xl:p-5 shadow-lg shadow-black/15 flex flex-col gap-2.5 transition-colors";
	const numberClass = isGlass ? "text-xs font-black text-[#FF7A00] font-mono-num tabular-nums tracking-wider" : "text-xs font-bold text-[#CC5200] font-mono-num tabular-nums";
	const iconWrapClass = isGlass ? "w-11 h-11 rounded-full bg-[rgba(255,122,0,0.18)] text-[#FF7A00] flex items-center justify-center shrink-0" : "w-8 h-8 rounded-xl bg-[#FFF3EA]/90 text-[#E55F00] flex items-center justify-center shrink-0";
	const iconClass = isGlass ? "w-5 h-5" : "w-[17px] h-[17px]";
	const titleClass = isGlass ? "text-[17px] font-extrabold text-white leading-snug" : "text-[15px] font-extrabold text-neutral-900 leading-snug";
	const bodyClass = isGlass ? "text-[13.5px] text-[rgba(255,255,255,0.85)] leading-[1.6] mt-1.5" : "text-[13px] text-neutral-700 leading-relaxed mt-1";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "Dicas rápidas para sua loja",
		className: "space-y-3.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex items-end justify-between gap-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-lg xl:text-xl font-extrabold text-white tracking-tight leading-tight",
				children: "Dicas rápidas para vender melhor"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-white/85 mt-0.5",
				children: "Cuidados simples do dia a dia usando os recursos já disponíveis no app"
			})] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 xl:grid-cols-3 gap-3.5 xl:gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: cardClass,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: numberClass,
							children: "01."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: iconWrapClass,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: iconClass })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: titleClass,
						children: "Foto boa vende mais"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: bodyClass,
						children: "No Cardápio, coloque fotos claras e bem enquadradas dos pratos. Imagens reais despertam o apetite e ajudam o cliente a escolher mais rápido."
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: cardClass,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: numberClass,
							children: "02."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: iconWrapClass,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UtensilsCrossed, { className: iconClass })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: titleClass,
						children: "Mantenha o cardápio atualizado"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: bodyClass,
						children: "Revise preços, descrições e produtos disponíveis no Cardápio sempre que mudar algo. Isso evita cancelamentos e mantém a vitrine confiável."
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: cardClass,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: numberClass,
							children: "03."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: iconWrapClass,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: iconClass })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: titleClass,
						children: "Monte combos no cardápio"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: bodyClass,
						children: "Cadastre um produto já reunindo lanche, acompanhamento e bebida em uma única opção. Combos facilitam a decisão e aumentam o valor do pedido."
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: cardClass,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: numberClass,
							children: "04."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: iconWrapClass,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: iconClass })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: titleClass,
						children: "Confira o horário de funcionamento"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: bodyClass,
						children: "Deixe os dias e horários ajustados na aba Horário da Loja para abrir e fechar no período certo, sem frustrar quem procura seu delivery."
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: cardClass,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: numberClass,
							children: "05."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: iconWrapClass,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: iconClass })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: titleClass,
						children: "Responda os pedidos rápido"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: bodyClass,
						children: "Fique atento ao alerta sonoro na aba Pedidos e aceite assim que chegar. Responder no prazo evita a pausa automática e melhora a experiência do cliente."
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: cardClass,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: numberClass,
							children: "06."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: iconWrapClass,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudSun, { className: iconClass })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: titleClass,
						children: "Acompanhe clima e repasses"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: bodyClass,
						children: "Consulte o Clima Sincronizado para se preparar em dias de chuva ou calor e acompanhe seus valores a receber e pagos na aba Financeiro."
					})] })]
				})
			]
		})]
	});
};
var LOJA_PUBLIC_HEADLINES = [
	"Sua loja vendendo mais, todo dia",
	"Pedido chegou, dinheiro entrou",
	"Cardápio bonito, cliente com fome",
	"Quem responde rápido, vende mais",
	"Sua vitrine aberta para a cidade toda",
	"Cadastre-se já e amplie seus negócios",
	"Hoje é dia de vender bem",
	"Sua loja no bolso do cliente",
	"Mais pedidos, menos complicação",
	"Transforme cada pedido em cliente fiel"
];
var LojaPublicWelcomeScreen = ({ onEnterLogin }) => {
	const [headlineIndex, setHeadlineIndex] = (0, import_react.useState)(0);
	const [headlineVisible, setHeadlineVisible] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		let swapTimer = null;
		const interval = window.setInterval(() => {
			setHeadlineVisible(false);
			swapTimer = window.setTimeout(() => {
				setHeadlineIndex((prev) => (prev + 1) % LOJA_PUBLIC_HEADLINES.length);
				setHeadlineVisible(true);
			}, 450);
		}, 5e3);
		return () => {
			window.clearInterval(interval);
			if (swapTimer !== null) window.clearTimeout(swapTimer);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "hidden lg:block relative min-h-screen w-full overflow-hidden bg-[#23140B]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"aria-hidden": "true",
			className: "pointer-events-none select-none absolute inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#3A1E0C] via-[#6B3310] to-[#B44D00]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: loja_welcome_hero_1798671330126_default,
					alt: "",
					loading: "eager",
					decoding: "async",
					referrerPolicy: "no-referrer",
					className: "w-full h-full object-cover object-[55%_55%]"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-black/75 via-black/38 to-black/78" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-black/58 via-black/22 to-black/15" })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 min-h-screen flex flex-col justify-between pt-6 pb-6 px-8 xl:px-10 gap-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-end drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onEnterLogin,
						className: "shrink-0 h-10 px-6 rounded-xl text-sm font-black tracking-wide inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap shadow-xl shadow-black/30 bg-white/95 hover:bg-[#FFF3EA] text-[#E55F00] border border-white/80",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "w-4 h-4 text-[#E55F00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Entrar" })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					"aria-label": "Boas-vindas ao BTMFood",
					className: "flex-1 flex flex-col justify-center py-6 max-w-[680px] drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-white/90 tracking-wide",
							children: "BTMFood para seus negócios"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							"aria-live": "polite",
							className: `text-3xl xl:text-[42px] font-extrabold text-white tracking-tight leading-[1.12] mt-2 min-h-[2.3em] [text-wrap:balance] transition-all duration-500 ease-in-out motion-reduce:transition-none motion-reduce:transform-none ${headlineVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1.5"}`,
							children: LOJA_PUBLIC_HEADLINES[headlineIndex]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm xl:text-[16px] text-white/92 leading-relaxed mt-3 max-w-[540px]",
							children: "Acompanhe seus pedidos, atualize o cardápio e gerencie sua loja pelo painel BTMFood."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LojaQuickTipsSection, {})
			]
		})]
	});
};
export { LojaApp, LojaPublicWelcomeScreen };
