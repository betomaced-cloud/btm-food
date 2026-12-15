import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { $t as ChefHat, Bt as CloudFog, C as Store, D as ShoppingBag, F as RotateCcw, H as Plus, Ht as Clock, I as RefreshCw, It as Cloud, K as PackageCheck, Lt as CloudSun, M as Search, N as Scale, O as ShieldCheck, Ot as Droplets, Qt as ChevronDown, Rt as CloudRain, S as Sun, U as Phone, Vt as CloudDrizzle, W as Pencil, Xt as ChevronRight, _n as ArrowLeft, a as WifiOff, at as Lock, b as Thermometer, en as Check, ft as KeyRound, g as TriangleAlert, in as Building2, jt as Delete, ln as BellRing, lt as LoaderCircle, mt as Image$1, n as Wrench, nn as Camera, qt as CircleCheck, r as Wind, rt as Mail, s as Wallet, sn as Bike, t as X, tt as MapPin, u as UtensilsCrossed, v as Trash2, vn as ArrowLeftRight, vt as Headphones, xn as require_react, zt as CloudLightning } from "./vendor-icons-Bg53tMQE.js";
import { n as isNativeCameraAvailable, t as captureNativePhoto } from "./native-camera-BWuBGTU_.js";
import { C as geocodeBrazilianAddressClient, D as PasswordInput, S as CepAddressInput, T as WeatherResponsibilityWarningBox, a as unlockLojaBellAudio, b as isValidNonZeroCoords, i as stopLojaOrderBellAlert, p as AddressPinMap, r as requestLojaNotificationPermission, t as getLojaNotificationPermission, w as OrderClimaProofCard } from "./vite-entry-_2DZMXNS.js";
import { $ as formatOrderStatusLabel, At as isSupermercadoCategory, Dt as isPedidoLockedByAppDriver, J as formatBRL, Kt as parseGfoodPlatformRules, Lt as normalizeStoreSignupCategory, P as STORE_CATEGORY_PRESETS, Q as formatDateTime, T as DRIVER_CALL_TIMEOUT_MS, X as formatCentsBRL, Z as formatClimaDeclaracaoLabel, Zt as toCents, _t as isDeliveryCategory, at as getAvailableDriversForStore, ct as getLojaFreteProprio, d as BTMFOOD_ICON_LOJA_URL, ht as isAguaEGasCategory, i as ALEGRE_ES_CENTER, j as LOJA_LOCKED_BY_DRIVER_ERROR, nt as fromCents, r as AGUA_E_GAS_COMMISSION_PCT, tt as formatWeightKg, w as DELIVERY_MENU_CATEGORY_PRESETS, yt as isFarmaciaCategory } from "./btm-Dke47efN.js";
import { n as OrderChatBox, t as EmailVerificationModal } from "./EmailVerificationModal-8_-r5WIT.js";
import { t as require_jsx_runtime } from "./vendor-react-xmi9eeYe.js";
// src/lib/real-weather.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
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
var import_jsx_runtime = require_jsx_runtime();
function formatCountdown(ms) {
	const totalSec = Math.max(0, Math.ceil(ms / 1e3));
	const mins = Math.floor(totalSec / 60);
	const secs = totalSec % 60;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
var LojaPinModal = ({ open, mode, lojaId, lojaNome, targetLabel, initialLockedUntil, apiFetch, onClose, onSuccess }) => {
	const [effectiveMode, setEffectiveMode] = (0, import_react.useState)(mode);
	const [step, setStep] = (0, import_react.useState)(mode === "create" ? "new" : mode === "change" ? "current" : "verify");
	const [digits, setDigits] = (0, import_react.useState)("");
	const [currentPinSaved, setCurrentPinSaved] = (0, import_react.useState)("");
	const [firstNewPin, setFirstNewPin] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [attemptsLeft, setAttemptsLeft] = (0, import_react.useState)(null);
	const [lockedUntilMs, setLockedUntilMs] = (0, import_react.useState)(null);
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setEffectiveMode(mode);
		setStep(mode === "create" ? "new" : mode === "change" ? "current" : "verify");
		setDigits("");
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
		initialLockedUntil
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
	const submitFourDigits = (0, import_react.useCallback)(async (pinValue) => {
		if (busy || isLocked || pinValue.length !== 4) return;
		setErrorMsg(null);
		if (effectiveMode === "create") {
			if (step === "new") {
				setFirstNewPin(pinValue);
				setDigits("");
				setStep("confirm");
				return;
			}
			if (pinValue !== firstNewPin) {
				setErrorMsg("Os dois PINs não coincidem. Digite o novo PIN novamente.");
				setFirstNewPin("");
				setDigits("");
				setStep("new");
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
				setDigits("");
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
					setDigits("");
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
				setDigits("");
			} catch (err) {
				setErrorMsg(err instanceof Error ? err.message : "PIN incorreto, tente novamente");
				setDigits("");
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
					setDigits("");
					setAttemptsLeft(null);
					setErrorMsg(null);
					setStep("new");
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
				setDigits("");
			} catch (err) {
				setErrorMsg(err instanceof Error ? err.message : "PIN incorreto, tente novamente");
				setDigits("");
			} finally {
				setBusy(false);
			}
			return;
		}
		if (step === "new") {
			setFirstNewPin(pinValue);
			setDigits("");
			setStep("confirm");
			return;
		}
		if (pinValue !== firstNewPin) {
			setErrorMsg("Os novos PINs não coincidem. Digite o novo PIN novamente.");
			setFirstNewPin("");
			setDigits("");
			setStep("new");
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
			setDigits("");
			setStep("current");
		} catch (err) {
			setErrorMsg(err instanceof Error ? err.message : "Erro ao trocar o PIN da loja.");
			setDigits("");
		} finally {
			setBusy(false);
		}
	}, [
		apiFetch,
		busy,
		currentPinSaved,
		firstNewPin,
		isLocked,
		lojaId,
		mode,
		onSuccess,
		step
	]);
	const handleDigitPress = (0, import_react.useCallback)((d) => {
		if (busy || isLocked) return;
		if (errorMsg && !isLocked) setErrorMsg(null);
		setDigits((prev) => {
			if (prev.length >= 4) return prev;
			const next = `${prev}${d}`;
			if (next.length === 4) window.setTimeout(() => {
				submitFourDigits(next);
			}, 80);
			return next;
		});
	}, [
		busy,
		errorMsg,
		isLocked,
		submitFourDigits
	]);
	const handleBackspace = (0, import_react.useCallback)(() => {
		if (busy || isLocked) return;
		setDigits((prev) => prev.slice(0, -1));
	}, [busy, isLocked]);
	const handleClear = (0, import_react.useCallback)(() => {
		if (busy || isLocked) return;
		setDigits("");
	}, [busy, isLocked]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape" && !busy) {
				e.preventDefault();
				onClose();
				return;
			}
			if (/^[0-9]$/.test(e.key)) {
				e.preventDefault();
				handleDigitPress(e.key);
			} else if (e.key === "Backspace") {
				e.preventDefault();
				handleBackspace();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		open,
		busy,
		onClose,
		handleDigitPress,
		handleBackspace
	]);
	if (!open) return null;
	const headerTitle = mode === "create" ? "Criar PIN da Loja" : mode === "change" ? "Trocar PIN da Loja" : "PIN de Proteção da Loja";
	const promptTitle = mode === "verify" ? "Digite o PIN da loja para continuar" : mode === "create" ? step === "new" ? "Crie o PIN de 4 dígitos da loja" : "Confirme o PIN de 4 dígitos" : step === "current" ? "Digite o PIN atual da loja" : step === "new" ? "Digite o novo PIN de 4 dígitos" : "Confirme o novo PIN de 4 dígitos";
	const promptSubtitle = mode === "verify" ? targetLabel ? `${targetLabel} · ${lojaNome}` : lojaNome : mode === "create" ? step === "new" ? `Primeiro acesso protegido em ${lojaNome}. O PIN protege todas as funções, menos Pedidos.` : "Repita os mesmos 4 números para salvar o PIN da loja." : step === "current" ? `Confirme o PIN atual de ${lojaNome} antes de definir um novo.` : step === "new" ? "Escolha 4 números para o novo PIN desta loja." : "Repita o novo PIN para concluir a alteração.";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		onClick: () => {
			if (!busy) onClose();
		},
		className: "fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden apk-modal-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-r from-[#FF6A00] to-[#E64D00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between gap-2 shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 min-w-0",
					children: [mode === "create" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 shrink-0" }) : mode === "change" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-extrabold truncate",
						children: headerTitle
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: busy,
					onClick: onClose,
					"aria-label": "Fechar",
					className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-5 space-y-4 apk-modal-scroll",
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
						className: "flex items-center justify-center gap-3.5 py-1",
						children: [
							0,
							1,
							2,
							3
						].map((idx) => {
							const filled = idx < digits.length;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-all ${isLocked ? "border-red-300 bg-red-50" : filled ? "border-[#FF6A00] bg-[#FFF0E6] shadow-xs" : "border-[#FFD6BA] bg-[#FFF8F3]"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-3.5 h-3.5 rounded-full transition-transform ${filled ? "bg-[#FF6A00] scale-100" : "bg-transparent scale-50"}` })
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
						className: "grid grid-cols-3 gap-2.5 pt-1 select-none",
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
								disabled: busy || isLocked || digits.length === 0,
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
								disabled: busy || isLocked || digits.length === 0,
								onClick: handleBackspace,
								"aria-label": "Apagar último dígito",
								className: "h-13 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-95 text-neutral-700 flex items-center justify-center transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delete, { className: "w-5 h-5" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-between gap-2 pt-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busy,
							onClick: onClose,
							className: "w-full h-11 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-extrabold cursor-pointer transition-colors",
							children: busy ? "Verificando PIN..." : "Cancelar"
						})
					})
				]
			})]
		})
	});
};
// src/components/LojaApp.tsx
var DriverAvatarCard = ({ entregador }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-2.5 flex items-center gap-3",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-11 h-11 rounded-full border-2 border-[#FF6A00] bg-[#FFF0E6] overflow-hidden flex items-center justify-center shrink-0",
		children: entregador.fotoRosto ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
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
var LojaApp = ({ data, busy, userEmail, apiFetch, menuSignal, customSessionTargetId, ownerLojas, onSelectLoja, onCreateBranchLoja, onRefresh, onNotify, onConfirmPix, onUpdatePedidoStatus, onChamarEntregador, onExpirarChamadaEntregador, onConfirmPickup, onResolveOrderReturn, onDeletePedido, onToggleLoja, onUpdateLojaConfig, onVerifyEmailCode, onResendEmailCode, onOpenSupport }) => {
	const emailMatchedLoja = (0, import_react.useMemo)(() => {
		const norm = String(userEmail ?? "").trim().toLowerCase();
		if (!norm) return null;
		return data.lojas.find((l) => (l.email || "").trim().toLowerCase() === norm) ?? null;
	}, [data.lojas, userEmail]);
	const loja = (0, import_react.useMemo)(() => {
		if (customSessionTargetId) return data.lojas.find((l) => l.id === customSessionTargetId) ?? null;
		return emailMatchedLoja;
	}, [
		data.lojas,
		customSessionTargetId,
		emailMatchedLoja
	]);
	const myOwnerLojas = (0, import_react.useMemo)(() => {
		if (ownerLojas && ownerLojas.length > 0) return ownerLojas;
		return loja ? [loja] : [];
	}, [ownerLojas, loja]);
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
		clima: "Clima Sincronizado",
		perfil: "Perfil da Loja",
		minhas_lojas: "Minhas Lojas",
		taxas: "Financeiro"
	};
	const requestProtectedSection = (0, import_react.useCallback)(async (next, afterUnlock) => {
		if (next === "home" || next === "pedidos" || !loja?.id) {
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
	const [selectedStoreClima, setSelectedStoreClima] = (0, import_react.useState)("");
	const [unlockClientModal, setUnlockClientModal] = (0, import_react.useState)(null);
	const [unlockProvaInput, setUnlockProvaInput] = (0, import_react.useState)("");
	const [unlockBusy, setUnlockBusy] = (0, import_react.useState)(false);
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
		setBranchLogoBusy(true);
		setBranchError(null);
		try {
			const dataUrl = await compressImageFileToDataUrl(file);
			setBranchForm((f) => ({
				...f,
				imagemUrl: dataUrl
			}));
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
	const [newItemForm, setNewItemForm] = (0, import_react.useState)({
		nome: "",
		descricao: "",
		preco: "",
		categoriaCardapio: "Restaurante",
		categoriaCardapioOutro: "",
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
			setLogoDraft(dataUrl);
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
				text: "Selecione uma nova imagem para a logo antes de salvar."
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
	const lojaPedidos = (0, import_react.useMemo)(() => {
		if (!loja) return [];
		const targetLojaId = Number(loja.id);
		return data.pedidos.filter((p) => Number(p.lojaId) === targetLojaId);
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
	const handleConfirmOpenStoreWithWeather = async () => {
		if (!loja || !selectedStoreClima) return;
		const chosen = selectedStoreClima;
		setOpenStoreWeatherModal(false);
		setSelectedStoreClima("");
		await onToggleLoja(loja.id, true, chosen);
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
	const availableDrivers = (0, import_react.useMemo)(() => loja ? getAvailableDriversForStore(loja, data.entregadores, [], platformRules) : [], [
		loja,
		data.entregadores,
		platformRules
	]);
	const pedidosAguardandoPix = lojaPedidos.filter((p) => p.status === "AGUARDANDO_CONFIRMACAO");
	const pedidosNovos = lojaPedidos.filter((p) => p.status === "NOVO");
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
	const hasActiveOrders = (0, import_react.useMemo)(() => lojaPedidos.some((p) => p.status !== "ENTREGUE" && p.status !== "CANCELADO" && p.status !== "DEVOLVIDO" && p.status !== "NAO_DEVOLVIDO"), [lojaPedidos]);
	(0, import_react.useEffect)(() => {
		if (!hasAwaitingDriverOrders) return;
		setDispatchNowMs(Date.now());
		const id = window.setInterval(() => {
			setDispatchNowMs(Date.now());
		}, 1e3);
		return () => window.clearInterval(id);
	}, [hasAwaitingDriverOrders]);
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
	const ownDriverFeeReais = fromCents(platformRules.taxaServicoEntregadorProprioCents);
	const maxSupermarketKg = platformRules.limitePesoSupermercadoKg;
	const weightRestrictedCats = platformRules.categoriasLimitePeso;
	const lojaIsAguaGas = isAguaEGasCategory(loja?.categoria);
	const lojaIsDelivery = isDeliveryCategory(loja?.categoria);
	const lojaIsDeliveryOwnDriver = !lojaIsAguaGas && Boolean(loja?.usaEntregadorProprio);
	const lojaUsesCustomOwnDelivery = lojaIsAguaGas || lojaIsDeliveryOwnDriver;
	const configIsAguaGas = isAguaEGasCategory(configCategoria);
	const configIsDelivery = isDeliveryCategory(configCategoria);
	const configIsFarmacia = isFarmaciaCategory(configCategoria);
	const configUsesCustomOwnDelivery = configIsAguaGas || configProprio;
	const isDeliveryMenuEnabled = isDeliveryCategory(configCategoria || loja?.categoria);
	const activeCommissionPct = lojaIsAguaGas ? AGUA_E_GAS_COMMISSION_PCT : platformRules.taxaLojaAppPct;
	const podeTrocarEntregaHoje = loja?.podeTrocarEntregaHoje !== false;
	const proximaTrocaEntregaTexto = loja?.proximaTrocaEntregaTexto || "amanhã a partir das 00:00";
	const handleQuickToggleDeliveryMode = async (nextOwnDriver) => {
		if (!loja || !onUpdateLojaConfig || !lojaIsDelivery) return;
		if (Boolean(loja.usaEntregadorProprio) === nextOwnDriver) return;
		setDeliverySwitchNotice(null);
		if (!podeTrocarEntregaHoje) {
			const msg = `Você só pode trocar 1 vez por dia. Você poderá trocar novamente ${proximaTrocaEntregaTexto}.`;
			setDeliverySwitchNotice(msg);
			onNotify?.("err", msg);
			return;
		}
		try {
			await onUpdateLojaConfig(loja.id, { usaEntregadorProprio: nextOwnDriver });
			setConfigProprio(nextOwnDriver);
			setDeliverySwitchNotice(nextOwnDriver ? "Modo alterado para Entrega PRÓPRIA! Configure seu Frete inicial (R$) e Valor por Km (R$). Você poderá trocar novamente amanhã." : "Modo alterado para Entrega do APP! Você poderá trocar novamente amanhã.");
		} catch (err) {
			const errMsg = err instanceof Error ? err.message : `Você só pode trocar 1 vez por dia. Você poderá trocar novamente ${proximaTrocaEntregaTexto}.`;
			setDeliverySwitchNotice(errMsg);
		}
	};
	const handleSaveQuickOwnDeliveryFee = async (e) => {
		e.preventDefault();
		if (!loja || !onUpdateLojaConfig) return;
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
		await onUpdateLojaConfig(loja.id, {
			valor_inicial: valorInicial,
			valor_por_km: valorPorKm,
			taxaEntregaModo: "FIXO",
			taxaEntregaValor: valorInicial
		});
		setDeliverySwitchNotice("Frete de entrega própria atualizado com sucesso!");
	};
	const handleSaveLojaPesoConfig = async (e) => {
		e.preventDefault();
		if (!loja || !onUpdateLojaConfig) return;
		setConfigFeedback(null);
		const isRestricted = isSupermercadoCategory(configCategoria, weightRestrictedCats);
		const isAguaGasNext = isAguaEGasCategory(configCategoria);
		const isDeliveryNext = isDeliveryCategory(configCategoria);
		const nextProprio = isAguaGasNext ? true : configProprio;
		if (isDeliveryNext && nextProprio !== Boolean(loja.usaEntregadorProprio) && !podeTrocarEntregaHoje) {
			const msg = `Você só pode trocar 1 vez por dia. Você poderá trocar novamente ${proximaTrocaEntregaTexto}.`;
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
		setCardapioDraft(nextList);
		if (!loja || !onUpdateLojaConfig) {
			setCardapioFeedback({
				type: "ok",
				text: successMsg
			});
			return;
		}
		setCardapioSaving(true);
		try {
			await onUpdateLojaConfig(loja.id, { cardapio: nextList });
			setCardapioFeedback({
				type: "ok",
				text: successMsg
			});
			onNotify?.("ok", successMsg);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Não foi possível salvar o cardápio. Tente novamente.";
			setCardapioFeedback({
				type: "err",
				text: msg
			});
			onNotify?.("err", msg);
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
		const resolvedMenuCat = isDeliveryMenuEnabled ? newItemForm.categoriaCardapio === "Outro" ? newItemForm.categoriaCardapioOutro.trim() || "Outro" : newItemForm.categoriaCardapio.trim() || "Restaurante" : void 0;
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
		setNewItemForm((prev) => ({
			nome: "",
			descricao: "",
			preco: "",
			categoriaCardapio: prev.categoriaCardapio,
			categoriaCardapioOutro: "",
			pesoKg: "0.5",
			imagemUrl: "",
			modoMontagem: "MONTADO",
			opcoesMontagem: []
		}));
		await persistCardapioList(nextList, `"${nome}" adicionado e publicado no cardápio!`);
	};
	const handleStartEditCardapioItem = (item) => {
		setCardapioFeedback(null);
		const isPresetCat = DELIVERY_MENU_CATEGORY_PRESETS.includes(item.categoriaCardapio || "");
		setEditingItemId(item.id);
		setEditItemForm({
			nome: item.nome || "",
			descricao: item.descricao || "",
			preco: String(item.preco ?? "").replace(".", ","),
			categoriaCardapio: isPresetCat ? item.categoriaCardapio || "Restaurante" : item.categoriaCardapio ? "Outro" : "Restaurante",
			categoriaCardapioOutro: isPresetCat ? "" : item.categoriaCardapio || "",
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
		const resolvedMenuCat = isDeliveryMenuEnabled ? editItemForm.categoriaCardapio === "Outro" ? editItemForm.categoriaCardapioOutro.trim() || "Outro" : editItemForm.categoriaCardapio.trim() || "Restaurante" : void 0;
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
		setEditingItemId(null);
		setEditItemForm(null);
		await persistCardapioList(nextList, `"${nome}" atualizado no cardápio!`);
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
	if (!loja) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-[#FF6A00] text-white pt-2 pb-6 px-4 sm:px-6 rounded-b-3xl shadow-md shadow-[#FF6A00]/15",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: BTMFOOD_ICON_LOJA_URL,
						alt: "BTM Para seus Negócios",
						className: "w-12 h-12 object-contain drop-shadow-sm shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-bold text-white/95",
						children: "BTM Para seus Negócios"
					})]
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "max-w-4xl mx-auto px-4 sm:px-6 pt-5 space-y-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-sm text-neutral-600",
				children: "Nenhuma loja vinculada a esta conta."
			})
		})]
	});
	const pedidosAtivosOutros = pedidosProntosOuHistorico.filter((p) => p.status === "PRONTO" || p.status === "AGUARDANDO_ENTREGADOR" || p.status === "EM_ENTREGA");
	const pedidosHistoricoFinalizados = pedidosProntosOuHistorico.filter((p) => p.status !== "PRONTO" && p.status !== "AGUARDANDO_ENTREGADOR" && p.status !== "EM_ENTREGA");
	const totalPedidosAtivos = pedidosAguardandoPix.length + pedidosNovos.length + pedidosAceitos.length + pedidosAtivosOutros.length;
	const totalPedidosAcaoUrgente = pedidosAguardandoPix.length + pedidosNovos.length;
	const currentPageMeta = {
		pedidos: {
			title: `Pedidos (${lojaPedidos.length})`,
			subtitle: totalPedidosAtivos > 0 ? `${totalPedidosAtivos} em andamento · Atualização em tempo real` : "Acompanhe e gerencie os pedidos da loja"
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
	const freteAtualHome = getLojaFreteProprio(loja);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-8 bg-[#FFF9F5] min-h-[calc(100vh-56px)]",
		children: [
			activeSection === "home" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-gradient-to-br from-[#FF6A00] via-[#FF5C00] to-[#E64D00] text-white pt-3 pb-5 sm:pb-6 px-3.5 sm:px-6 rounded-b-3xl shadow-lg shadow-[#FF6A00]/20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-5xl mx-auto space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 bg-black/15 border border-white/20 rounded-2xl px-3 py-2",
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/15 border border-white/25 p-1.5 flex items-center justify-center shrink-0 overflow-hidden",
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
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] sm:text-xs text-white/85 font-semibold truncate",
										children: [
											"Painel Parceiro",
											loja.cidade ? ` · ${loja.cidade}` : "",
											loja.documento ? ` · ${loja.documento}` : ""
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "text-lg sm:text-2xl font-extrabold text-white truncate leading-tight",
										children: loja.nome
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:items-end gap-1.5 w-full sm:w-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 w-full sm:w-auto",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busy,
										onClick: () => {
											unlockLojaBellAudio();
											if (notifPerm === "default") requestLojaNotificationPermission().then((perm) => setNotifPerm(perm));
											if (loja.ativa) onToggleLoja(loja.id, false);
											else {
												setSelectedStoreClima("");
												setOpenStoreWeatherModal(true);
											}
										},
										className: `flex-1 sm:flex-none min-h-[44px] py-2 px-4 rounded-xl text-xs font-extrabold leading-tight text-center transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap ${loja.ativa ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm" : "bg-white text-[#FF6A00] hover:bg-[#FFF0E6] shadow-sm"}`,
										children: loja.ativa ? "Aberta · Fechar" : "Fechada · Abrir"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onOpenSupport(loja.nome),
										className: "h-11 px-3 sm:px-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "w-4 h-4 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden xs:inline sm:inline",
											children: "Suporte"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-medium text-white/90 sm:text-right leading-tight",
									children: loja.ativa ? "Loja online em segundo plano · Campainha ativa" : "Loja fechada · Toque em Abrir para receber pedidos"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5 sm:gap-3 pt-3 border-t border-white/20",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-left bg-white rounded-2xl px-3.5 py-3 sm:px-4 sm:py-3.5 text-neutral-800 shadow-xs min-w-0 flex flex-col justify-between h-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-1.5 text-[11px] sm:text-xs text-neutral-500 font-bold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: "A receber"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-base sm:text-lg font-extrabold text-[#FF6A00] font-mono-num tabular-nums truncate mt-1 leading-snug",
									children: formatBRL(loja.saldoReceber)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => navigateToSection("pedidos"),
								className: "text-left bg-white/15 hover:bg-white/20 backdrop-blur-xs border border-white/20 rounded-2xl px-3.5 py-3 sm:px-4 sm:py-3.5 text-white transition-colors min-w-0 flex flex-col justify-between h-full cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] sm:text-xs text-white/85 font-semibold truncate",
									children: "Ativos agora"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-base sm:text-lg font-extrabold text-white font-mono-num tabular-nums mt-1 leading-snug",
									children: [totalPedidosAtivos, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] sm:text-xs font-semibold text-white/80 ml-1",
										children: totalPedidosAtivos === 1 ? "pedido" : "pedidos"
									})]
								})]
							})]
						})
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-5xl mx-auto px-3.5 sm:px-6 pt-5 space-y-4 w-full overflow-x-clip",
				children: [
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
									children: "Toque aqui para abrir Pedidos e aceitar agora"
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
					!loja.emailVerificado && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-amber-50 border border-amber-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 text-xs text-amber-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-extrabold text-[#FF6A00]",
								children: "Verifique seu email e clique no link para confirmar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5",
								children: [
									"E-mail da loja:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: loja.email || "Não informado" }),
									". A loja permanece pausada até confirmar o e-mail."
								]
							})] })]
						}), loja.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPendingVerify({
								email: loja.email,
								tipo: "LOJA",
								targetId: loja.id,
								nome: loja.nome
							}),
							className: "h-10 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer",
							children: "Confirmar E-mail"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-between pt-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base sm:text-lg font-extrabold text-neutral-900",
							children: "Menu da Loja"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-neutral-500",
							children: "Escolha uma opção para abrir em tela dedicada"
						})] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3 sm:gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setPedidosViewTab("ativos");
									navigateToSection("pedidos");
								},
								className: "group bg-white hover:bg-[#FFF5EE] border border-[#FFD6BA] hover:border-[#FF6A00] rounded-2xl p-4 sm:p-5 text-left shadow-2xs hover:shadow-md hover:shadow-[#FF6A00]/10 transition-all active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[132px] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FF6A00] to-[#F25C00] text-white flex items-center justify-center shadow-sm shadow-[#FF6A00]/25 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 text-[#FF6A00] group-hover:translate-x-0.5 transition-transform shrink-0 mt-1" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm sm:text-base font-extrabold text-neutral-900 leading-tight",
										children: "Pedidos"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-neutral-500 mt-1 leading-snug",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-[#FF6A00] font-mono-num tabular-nums",
												children: totalPedidosAtivos
											}),
											" ",
											"ativos ·",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-num tabular-nums",
												children: lojaPedidos.length
											}),
											" ",
											"no total"
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void requestProtectedSection("cardapio"),
								className: "group bg-white hover:bg-[#FFF5EE] border border-[#FFD6BA] hover:border-[#FF6A00] rounded-2xl p-4 sm:p-5 text-left shadow-2xs hover:shadow-md hover:shadow-[#FF6A00]/10 transition-all active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[132px] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FF6A00] to-[#F25C00] text-white flex items-center justify-center shadow-sm shadow-[#FF6A00]/25 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UtensilsCrossed, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 mt-1 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-[#FF6A00]/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 text-[#FF6A00] group-hover:translate-x-0.5 transition-transform" })]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm sm:text-base font-extrabold text-neutral-900 leading-tight",
										children: "Cardápio"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-neutral-500 mt-1 leading-snug",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-[#FF6A00] font-mono-num tabular-nums",
												children: cardapioDraft.length
											}),
											" ",
											cardapioDraft.length === 1 ? "produto" : "produtos",
											" · Adicionar e editar"
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void requestProtectedSection("entrega"),
								className: "group bg-white hover:bg-[#FFF5EE] border border-[#FFD6BA] hover:border-[#FF6A00] rounded-2xl p-4 sm:p-5 text-left shadow-2xs hover:shadow-md hover:shadow-[#FF6A00]/10 transition-all active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[132px] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FF6A00] to-[#F25C00] text-white flex items-center justify-center shadow-sm shadow-[#FF6A00]/25 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 mt-1 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-[#FF6A00]/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 text-[#FF6A00] group-hover:translate-x-0.5 transition-transform" })]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm sm:text-base font-extrabold text-neutral-900 leading-tight",
										children: "Entrega e Frete"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-500 mt-1 leading-snug truncate",
										children: lojaIsDeliveryOwnDriver ? `Própria · ${formatBRL(freteAtualHome.valor_inicial)} + ${formatBRL(freteAtualHome.valor_por_km)}/km` : lojaIsAguaGas ? "Entrega Própria · Água e Gás" : "Entrega do APP ativa"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void requestProtectedSection("clima"),
								className: "group bg-white hover:bg-[#FFF5EE] border border-[#FFD6BA] hover:border-[#FF6A00] rounded-2xl p-4 sm:p-5 text-left shadow-2xs hover:shadow-md hover:shadow-[#FF6A00]/10 transition-all active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[132px] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FF6A00] to-[#F25C00] text-white flex items-center justify-center shadow-sm shadow-[#FF6A00]/25 shrink-0",
										children: realWeather ? renderRealWeatherIcon(realWeather.current.icon, "w-5 h-5") : loja.climaDeclarado === "MAU_TEMPO" || regionalWeather.totalMauTempoDrivers > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 mt-1 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-[#FF6A00]/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 text-[#FF6A00] group-hover:translate-x-0.5 transition-transform" })]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm sm:text-base font-extrabold text-neutral-900 leading-tight",
										children: "Clima Sincronizado"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-500 mt-1 leading-snug truncate",
										children: realWeather ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "text-[#FF6A00] font-mono-num tabular-nums",
												children: [realWeather.current.tempC, "°C"]
											}),
											" ",
											"· ",
											realWeather.current.conditionLabel
										] }) : loja.climaDeclarado ? formatClimaDeclaracaoLabel(loja.climaDeclarado) : "Ver previsão real"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void requestProtectedSection("perfil"),
								className: "group bg-white hover:bg-[#FFF5EE] border border-[#FFD6BA] hover:border-[#FF6A00] rounded-2xl p-4 sm:p-5 text-left shadow-2xs hover:shadow-md hover:shadow-[#FF6A00]/10 transition-all active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[132px] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FF6A00] to-[#F25C00] text-white flex items-center justify-center shadow-sm shadow-[#FF6A00]/25 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 mt-1 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-[#FF6A00]/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 text-[#FF6A00] group-hover:translate-x-0.5 transition-transform" })]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm sm:text-base font-extrabold text-neutral-900 leading-tight",
										children: "Perfil da Loja"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-500 mt-1 leading-snug truncate",
										children: "Endereço, logo, categoria e PIX"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void requestProtectedSection("minhas_lojas"),
								className: "group bg-white hover:bg-[#FFF5EE] border border-[#FFD6BA] hover:border-[#FF6A00] rounded-2xl p-4 sm:p-5 text-left shadow-2xs hover:shadow-md hover:shadow-[#FF6A00]/10 transition-all active:scale-[0.98] flex flex-col justify-between gap-4 min-h-[132px] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FF6A00] to-[#F25C00] text-white flex items-center justify-center shadow-sm shadow-[#FF6A00]/25 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 mt-1 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-[#FF6A00]/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 text-[#FF6A00] group-hover:translate-x-0.5 transition-transform" })]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm sm:text-base font-extrabold text-neutral-900 leading-tight",
										children: "Minhas Lojas"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-neutral-500 mt-1 leading-snug",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-[#FF6A00] font-mono-num tabular-nums",
												children: myOwnerLojas.length
											}),
											" ",
											myOwnerLojas.length === 1 ? "loja cadastrada" : "lojas cadastradas",
											" ",
											"- Adicionar outra"
										]
									})]
								})]
							})
						]
					})
				]
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#FFD6BA] shadow-2xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => navigateToSection("home"),
							"aria-label": "Voltar para o início da loja",
							className: "h-11 px-3 sm:px-3.5 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-95 text-white font-extrabold text-xs inline-flex items-center justify-center gap-1.5 shadow-sm shadow-[#FF6A00]/25 transition-all shrink-0 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Voltar" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-sm sm:text-base font-extrabold text-neutral-900 truncate leading-tight",
								children: currentPageMeta[activeSection].title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] sm:text-xs text-neutral-500 truncate leading-tight mt-0.5",
								children: currentPageMeta[activeSection].subtitle
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy,
						onClick: () => {
							if (loja.ativa) onToggleLoja(loja.id, false);
							else {
								setSelectedStoreClima("");
								setOpenStoreWeatherModal(true);
							}
						},
						className: `h-10 px-3 rounded-xl text-[11px] font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${loja.ativa ? "bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100" : "bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1]"}`,
						children: loja.ativa ? "Aberta" : "Fechada"
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-5xl mx-auto px-3.5 sm:px-6 pt-5 space-y-5 w-full overflow-x-clip",
				children: activeSection === "entrega" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
							lojaIsDelivery && onUpdateLojaConfig ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 p-1.5 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busy,
										onClick: () => void handleQuickToggleDeliveryMode(false),
										className: `min-h-[44px] px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer ${!loja.usaEntregadorProprio ? "bg-[#FF6A00] text-white shadow-sm" : "text-neutral-700 hover:bg-white/70"}`,
										children: "Entrega do APP"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busy,
										onClick: () => void handleQuickToggleDeliveryMode(true),
										className: `min-h-[44px] px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer ${loja.usaEntregadorProprio ? "bg-[#FF6A00] text-white shadow-sm" : "text-neutral-700 hover:bg-white/70"}`,
										children: "Entrega PRÓPRIA"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-neutral-600 px-1",
									children: !podeTrocarEntregaHoje ? `Troca 1x/dia usada · Próxima alteração: ${proximaTrocaEntregaTexto}` : loja.usaEntregadorProprio ? "Entrega PRÓPRIA ativa · Troca permitida 1x/dia" : availableDrivers.length > 0 ? `${availableDrivers.length} entregador(es) online no raio · Troca permitida 1x/dia` : "Entrega do APP ativa · Troca permitida 1x/dia"
								})]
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
															placeholder: "Ex: Pizzaria do Beto - Ibatiba",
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
										className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-neutral-500 block",
											children: "E-mail"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-neutral-900 break-all",
											children: loja.email || "Não informado"
										})]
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
											children: "Envie ou atualize a imagem que aparece para os clientes."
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
												onClick: async () => {
													try {
														const dataUrl = await captureNativePhoto({
															source: "prompt",
															direction: "rear",
															maxWidth: 720
														});
														if (dataUrl) {
															setLogoDraft(dataUrl);
															setLogoFeedback(null);
														}
													} catch (err) {
														setLogoFeedback({
															type: "err",
															text: err instanceof Error ? err.message : "Não foi possível abrir a câmera ou galeria."
														});
													}
												},
												className: "w-full h-10 px-3.5 rounded-xl border-2 border-dashed border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tirar foto ou escolher logo" })]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "w-full h-10 px-3.5 rounded-xl border-2 border-dashed border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-4 h-4 shrink-0" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Escolher nova logo (PNG, JPG ou WEBP)" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "file",
														accept: "image/png,image/jpeg,image/webp",
														onChange: (e) => void handleSelectStoreLogoFile(e),
														className: "hidden"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: busy || logoSaving || !onUpdateLojaConfig || !logoDraft.trim() || logoDraft.trim() === (loja.imagemUrl || "").trim(),
												onClick: () => void handleSaveStoreLogo(),
												className: "w-full h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), logoSaving ? "Salvando logo..." : "Salvar Nova Logo"]
											})]
										})]
									}),
									logoFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-xs font-bold px-3 py-2 rounded-xl border ${logoFeedback.type === "ok" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-700"}`,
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
											children: "Protege Cardápio, Entrega e Frete, Clima Sincronizado, Perfil da Loja e Minhas Lojas. A aba Pedidos permanece sempre liberada."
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
											configIsDelivery ? "(troca 1x por dia)" : ""
										]
									}), configIsAguaGas ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "min-h-[44px] py-2 px-3 rounded-xl border-2 border-emerald-500 bg-emerald-50 text-emerald-900 text-xs font-extrabold flex items-center justify-center text-center",
										children: "Entrega Própria Obrigatória (Sem entregador do app)"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													if (configIsDelivery && Boolean(loja.usaEntregadorProprio) && !podeTrocarEntregaHoje) {
														const msg = `Você só pode trocar 1 vez por dia. Você poderá trocar novamente ${proximaTrocaEntregaTexto}.`;
														setConfigFeedback(msg);
														onNotify?.("err", msg);
														return;
													}
													setConfigProprio(false);
												},
												className: `min-h-[44px] py-1.5 px-2.5 rounded-xl border text-xs font-extrabold leading-tight text-center transition-colors ${!configProprio ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA]"}`,
												children: "Entrega do APP"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													if (configIsDelivery && !Boolean(loja.usaEntregadorProprio) && !podeTrocarEntregaHoje) {
														const msg = `Você só pode trocar 1 vez por dia. Você poderá trocar novamente ${proximaTrocaEntregaTexto}.`;
														setConfigFeedback(msg);
														onNotify?.("err", msg);
														return;
													}
													setConfigProprio(true);
												},
												className: `min-h-[44px] py-1.5 px-2.5 rounded-xl border text-xs font-extrabold leading-tight text-center transition-colors ${configProprio ? "bg-emerald-600 text-white border-emerald-600" : "bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA]"}`,
												children: "Entrega PRÓPRIA"
											})]
										}), configIsDelivery && !podeTrocarEntregaHoje && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-bold text-amber-800",
											children: [
												"Você só pode trocar 1 vez por dia · Próxima troca:",
												" ",
												proximaTrocaEntregaTexto,
												"."
											]
										})]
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
										" sem limite de peso por pedido. As categorias dos produtos (Restaurante, Pizzas, Hambúrgueres, Lanchonete, Açaí, Japonesa, etc.) são escolhidas abaixo no ",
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
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-neutral-600 mb-1",
										children: "Categoria do cardápio *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: newItemForm.categoriaCardapio,
										onChange: (e) => setNewItemForm((f) => ({
											...f,
											categoriaCardapio: e.target.value,
											categoriaCardapioOutro: e.target.value === "Outro" ? f.categoriaCardapioOutro : ""
										})),
										className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]",
										children: DELIVERY_MENU_CATEGORY_PRESETS.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: cat,
											children: cat
										}, cat))
									})] }), newItemForm.categoriaCardapio === "Outro" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-neutral-600 mb-1",
										children: "Nome da categoria personalizada"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "Ex: Espetinhos, Massas, Pastelaria...",
										value: newItemForm.categoriaCardapioOutro,
										onChange: (e) => setNewItemForm((f) => ({
											...f,
											categoriaCardapioOutro: e.target.value
										})),
										className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
									})] })]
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
								className: "space-y-3",
								children: cardapioDraft.map((item) => {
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
												className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-bold text-neutral-600 mb-1",
													children: "Categoria do cardápio"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													value: editItemForm.categoriaCardapio,
													onChange: (e) => setEditItemForm((prev) => prev ? {
														...prev,
														categoriaCardapio: e.target.value,
														categoriaCardapioOutro: e.target.value === "Outro" ? prev.categoriaCardapioOutro : ""
													} : prev),
													className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs font-semibold text-neutral-900",
													children: DELIVERY_MENU_CATEGORY_PRESETS.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: cat,
														children: cat
													}, cat))
												})] }), editItemForm.categoriaCardapio === "Outro" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-bold text-neutral-600 mb-1",
													children: "Nome da categoria personalizada"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													placeholder: "Ex: Massas, Espetinhos...",
													value: editItemForm.categoriaCardapioOutro,
													onChange: (e) => setEditItemForm((prev) => prev ? {
														...prev,
														categoriaCardapioOutro: e.target.value
													} : prev),
													className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs text-neutral-900"
												})] })]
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
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-14 h-14 rounded-xl bg-white border border-[#FFD6BA] overflow-hidden flex items-center justify-center shrink-0",
												children: isSafeImageSrc(item.imagemUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: item.imagemUrl,
													alt: item.nome,
													referrerPolicy: "no-referrer",
													className: "w-full h-full object-cover"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-5 h-5 text-[#FF6A00]/60" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm font-extrabold text-neutral-900 truncate",
														children: item.nome
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-neutral-500 truncate mt-0.5",
														children: item.descricao
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-1.5 text-xs text-neutral-600 mt-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-[#FF6A00] font-mono-num",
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
											className: "flex items-center gap-2 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleStartEditCardapioItem(item),
												className: "flex-1 sm:flex-initial min-h-[42px] px-3.5 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3.5 h-3.5" }), "Editar"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: busy || cardapioSaving,
												onClick: () => void handleDeleteCardapioItem(item.id, item.nome),
												"aria-label": `Remover ${item.nome}`,
												className: "min-h-[42px] px-3 rounded-xl bg-white border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold inline-flex items-center justify-center cursor-pointer transition-colors",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
											})]
										})]
									}, item.id);
								})
							})]
						})
					]
				}) : activeSection === "taxas" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-6",
					children: (() => {
						const validPedidos = lojaPedidos.filter((p) => p.status !== "CANCELADO" && p.status !== "DEVOLVIDO" && p.status !== "NAO_DEVOLVIDO" && (p.status !== "AGUARDANDO_CONFIRMACAO" || Boolean(p.pixConfirmado)));
						const totalValorCents = validPedidos.reduce((acc, p) => acc + Math.max(0, toCents(p.valorLoja) + toCents(p.taxaLoja)), 0);
						const totalTaxaAppCents = validPedidos.reduce((acc, p) => acc + toCents(p.taxaLoja), 0);
						const saldoAReceberCaixaCents = Math.max(0, toCents(loja?.saldoReceber));
						const totalJaPagoCaixaCents = Math.max(0, toCents(loja?.totalPago));
						const totalReceberLojaCents = validPedidos.reduce((acc, p) => acc + toCents(p.valorLoja), 0);
						const pctLabel = String(activeCommissionPct).replace(".", ",");
						const exAppCents = Math.round(1e4 * activeCommissionPct / 100);
						const exLojaCents = Math.max(0, 1e4 - exAppCents);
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
											children: "Valores confirmados sincronizados com o Caixa ADM."
										})] })]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 sm:p-5 space-y-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
									}), validPedidos.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "divide-y divide-[#FFE5D4] border border-[#FFD6BA] rounded-2xl overflow-hidden",
										children: validPedidos.slice(0, 15).map((p) => {
											const valorPedidoCents = Math.max(0, toCents(p.valorLoja) + toCents(p.taxaLoja));
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 bg-white hover:bg-[#FFF8F3] flex flex-wrap items-center justify-between gap-2 text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "font-extrabold text-neutral-900",
													children: [
														"Pedido #",
														p.id,
														" · ",
														p.clienteNome
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-neutral-500",
													children: [
														formatDateTime(p.createdAt),
														" · ",
														formatOrderStatusLabel(p.status)
													]
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-3 font-mono-num text-[11px]",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Total: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-neutral-900",
															children: formatCentsBRL(valorPedidoCents)
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Taxa App: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
															className: "text-[#FF6A00]",
															children: ["- ", formatBRL(p.taxaLoja)]
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Loja recebe: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-emerald-700",
															children: formatBRL(p.valorLoja)
														})] })
													]
												})]
											}, `ext-loja-${p.id}`);
										})
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-500 text-center py-3",
										children: "Assim que novos pedidos chegarem, o extrato completo aparecerá aqui."
									})]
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
					pedidosViewTab === "ativos" && pedidosAguardandoPix.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-lg font-bold text-amber-700 inline-flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5 text-amber-600 shrink-0" }),
									"Aguardando Confirmação de Pagamento (",
									pedidosAguardandoPix.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-amber-800 font-semibold",
								children: "Confirme o pagamento para liberar, aceite direto ou recuse"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-4",
							children: pedidosAguardandoPix.map((p) => {
								const isRetirada = p.tipoEntrega === "RETIRADA";
								const isOrderBusy = Boolean(orderBusyById[p.id]);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-amber-50/60 border-2 border-amber-400 rounded-2xl p-5 space-y-4 shadow-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-extrabold text-amber-900 bg-amber-200/80 border border-amber-300 px-2 py-0.5 rounded-md",
														children: "AGUARDANDO PAGAMENTO"
													}),
													isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md",
														children: "RETIRAR NA LOJA · TAXA R$ 0,00"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-neutral-600 mt-0.5",
												children: [
													p.clienteNome,
													" · ",
													formatDateTime(p.createdAt)
												]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-right",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-mono-num font-bold text-base text-[#FF6A00]",
													children: formatBRL(p.valorLoja)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-neutral-600",
													children: p.formaPagamento
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border-t border-b border-amber-200 py-3 space-y-1",
											children: [p.itens.map((it, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-between text-sm text-neutral-800 gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "font-mono-num text-[#FF6A00]",
														children: [it.qtd, "x"]
													}),
													" ",
													it.nome,
													it.montagemEscolha ? ` (${it.montagemEscolha})` : ""
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-num shrink-0",
													children: formatBRL(it.preco * it.qtd)
												})]
											}, idx)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-neutral-600 pt-1",
												children: isRetirada ? "Retirada no balcão (sem entrega)" : `Entrega (${Number(p.distanciaKm ?? 0).toFixed(1)} km): ${p.enderecoEntrega}`
											})]
										}),
										renderOrderActionError(p.id),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col sm:flex-row flex-wrap gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: isOrderBusy,
													onClick: () => void runOrderAction(p.id, "Confirmar pagamento", () => onConfirmPix(p.id)),
													className: "w-full sm:flex-1 min-h-[42px] py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 shrink-0" }), isOrderBusy ? "Processando..." : "Confirmar Pagamento e Liberar"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: isOrderBusy,
													onClick: () => void runOrderAction(p.id, "Aceitar pedido", () => onUpdatePedidoStatus(p.id, "ACEITO", lojaUsesCustomOwnDelivery || Boolean(loja.usaEntregadorProprio) ? "PROPRIO" : "APP")),
													className: "w-full sm:w-auto min-h-[42px] py-2 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50",
													children: "Aceitar Direto"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: isOrderBusy,
													onClick: () => void runOrderAction(p.id, "Recusar pedido", () => onUpdatePedidoStatus(p.id, "CANCELADO")),
													className: "w-full sm:w-auto min-h-[42px] py-2 px-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50",
													children: "Recusar / Cancelar"
												})
											]
										})
									]
								}, p.id);
							})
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
								children: [pedidosNovos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => stopLojaOrderBellAlert(),
									className: "h-8 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-3.5 h-3.5" }), "Silenciar campainha"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-neutral-500",
									children: "Modo de entrega definido previamente em Entrega e Frete"
								})]
							})]
						}), pedidosNovos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-[#FFF0E6]/60 border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-600",
							children: "Nenhum pedido novo aguardando aceite."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-4",
							children: pedidosNovos.map((p) => {
								const isRetirada = p.tipoEntrega === "RETIRADA";
								const storeConfiguredOwnDriver = lojaUsesCustomOwnDelivery || Boolean(loja.usaEntregadorProprio);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white border-2 border-[#FF6A00]/40 rounded-2xl p-5 space-y-4 shadow-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-bold text-emerald-800 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded-md",
														children: p.pixConfirmado || p.formaPagamento !== "DINHEIRO" ? "Pagamento Aprovado" : "NOVO"
													}),
													isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md",
														children: "RETIRAR NA LOJA · TAXA R$ 0,00"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-neutral-500 mt-0.5",
												children: [
													p.clienteNome,
													" · ",
													formatDateTime(p.createdAt)
												]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-right",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-mono-num font-bold text-base text-[#FF6A00]",
													children: formatBRL(p.valorLoja)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-neutral-500",
													children: [p.formaPagamento, p.parcelasCartao && p.parcelasCartao > 1 ? ` (${p.parcelasCartao}x)` : ""]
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
												children: formatCentsBRL(Math.max(0, toCents(p.valorLoja) + toCents(p.taxaLoja)))
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-neutral-500 block",
												children: "Loja recebe"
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
												className: "text-xs text-neutral-500 mt-0.5",
												children: [
													p.clienteNome,
													" · ",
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
											onSendMessage: handleSendChatMessage,
											climaRegistro: p.climaRegistro
										}),
										renderOrderActionError(p.id),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
										})
									]
								}, p.id);
							})
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold text-[#FF6A00]",
							children: pedidosViewTab === "ativos" ? `Prontos & Em Rota (${pedidosAtivosOutros.length})` : `Histórico de Pedidos (${pedidosHistoricoFinalizados.length})`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border border-[#FFD6BA] rounded-2xl divide-y divide-[#FFF0E6]",
							children: [(pedidosViewTab === "ativos" ? pedidosAtivosOutros : pedidosHistoricoFinalizados).map((p) => {
								const ent = p.entregadorId ? entregadorById[p.entregadorId] : null;
								const isRetirada = p.tipoEntrega === "RETIRADA";
								const isProprio = lojaUsesCustomOwnDelivery || p.entregadorOrigem === "PROPRIO";
								const optimisticCallTs = callingDriverMap[p.id];
								const isAwaitingDriver = !isRetirada && !isProprio && (p.status === "AGUARDANDO_ENTREGADOR" || p.status === "PRONTO" && Boolean(optimisticCallTs));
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
															className: `text-xs font-bold ${effectiveStatus === "ENTREGUE" ? "text-emerald-600" : effectiveStatus === "NAO_DEVOLVIDO" ? "text-red-600" : effectiveStatus === "DEVOLVIDO" ? "text-amber-700" : effectiveStatus === "AGUARDANDO_ENTREGADOR" ? "text-amber-600" : "text-[#FF6A00]"}`,
															children: formatOrderStatusLabel(effectiveStatus)
														}),
														isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md",
															children: "RETIRAR NA LOJA · TAXA R$ 0,00"
														}),
														isProprio && !isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[10px] font-extrabold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md",
															children: [
																"JÁ TENHO O MEU · TAXA",
																" ",
																formatBRL(ownDriverFeeReais),
																" · SEM CÓDIGO 4 DÍGITOS"
															]
														}),
														renderTipoEnderecoBadge(p),
														p.codigoEntrega && !isProprio && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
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
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] font-mono-num text-neutral-600 mt-1",
													children: [
														"Valor do pedido",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-neutral-900",
															children: formatCentsBRL(Math.max(0, toCents(p.valorLoja) + toCents(p.taxaLoja)))
														}),
														" ",
														"· Loja recebe",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-emerald-700",
															children: formatBRL(p.valorLoja)
														})
													]
												})
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-right mr-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "font-mono-num font-bold text-sm text-emerald-700",
															children: formatBRL(p.valorLoja)
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-neutral-500",
															children: p.pagoLoja ? "Repasse pago" : "Valor que a loja recebe"
														})]
													}),
													p.status === "PRONTO" && isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: Boolean(orderBusyById[p.id]),
														onClick: () => void runOrderAction(p.id, "Confirmar retirada", () => onUpdatePedidoStatus(p.id, "ENTREGUE")),
														className: "h-9 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-50",
														children: orderBusyById[p.id] ? "Finalizando..." : "Confirmar Retirada"
													}),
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
													p.status === "EM_ENTREGA" && isProprio && !isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: Boolean(orderBusyById[p.id]),
														onClick: () => void runOrderAction(p.id, "Finalizar entrega", () => onUpdatePedidoStatus(p.id, "ENTREGUE", "PROPRIO")),
														className: "min-h-[36px] py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold disabled:opacity-50",
														children: orderBusyById[p.id] ? "Finalizando..." : "Finalizar Entrega (Sem Senha)"
													}),
													isPedidoLockedByAppDriver(p) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "h-9 px-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold inline-flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-3.5 h-3.5 shrink-0" }), "Com o entregador"]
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
											})]
										}),
										renderOrderActionError(p.id),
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
											children: p.coletadoLojaEm ? "Pedido coletado na loja — entregador a caminho do cliente." : `Aguardando entregador retirar na loja falando o número #${p.id} (${p.clienteNome}).`
										}),
										p.status === "EM_ENTREGA" && !isProprio && !isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
										isProprio && !isRetirada && p.status !== "ENTREGUE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-xs text-emerald-900",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
													"Entrega Própria (Taxa ",
													formatBRL(ownDriverFeeReais),
													" ",
													"· Sem código de 4 dígitos):"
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
											onSendMessage: handleSendChatMessage,
											climaRegistro: p.climaRegistro
										})
									]
								}, p.id);
							}), (pedidosViewTab === "ativos" ? pedidosAtivosOutros : pedidosHistoricoFinalizados).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-6 text-center text-sm text-neutral-500",
								children: pedidosViewTab === "ativos" ? "Nenhum pedido pronto ou em rota no momento." : "Nenhum pedido finalizado no histórico ainda."
							})]
						})]
					})
				] })
			})] }),
			openStoreWeatherModal && loja && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
				onClick: () => setOpenStoreWeatherModal(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-lg bg-white border-2 border-[#FF6A00] rounded-3xl shadow-2xl apk-modal-card",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 text-white shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold leading-tight",
									children: loja.ativa ? "Atualizar Clima na Região da Loja" : "Obrigatório antes de ABRIR A LOJA"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-white/90",
									children: "Sua marcação fica sincronizada com entregadores e clientes."
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setOpenStoreWeatherModal(false),
							className: "w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 sm:p-5 space-y-4 apk-modal-scroll",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeatherResponsibilityWarningBox, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3 text-xs space-y-1",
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
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold text-neutral-900",
										children: "Como está o tempo na sua região? (escolha obrigatória)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: `flex items-center gap-3 p-3.5 rounded-2xl border-2 cursor-pointer transition-colors ${selectedStoreClima === "TEMPO_BOM" ? "bg-emerald-50 border-emerald-600" : "bg-white border-neutral-200 hover:border-[#FF6A00]"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "radio",
												name: "loja-clima-abrir",
												checked: selectedStoreClima === "TEMPO_BOM",
												onChange: () => setSelectedStoreClima("TEMPO_BOM"),
												className: "w-4 h-4 accent-emerald-600"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-5 h-5 text-emerald-600 shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-extrabold text-neutral-900 block",
													children: "Tempo bom na minha região"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] text-neutral-600",
													children: "Condições normais para entregas."
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: `flex items-center gap-3 p-3.5 rounded-2xl border-2 cursor-pointer transition-colors ${selectedStoreClima === "MAU_TEMPO" ? "bg-red-50 border-red-600" : "bg-white border-neutral-200 hover:border-red-400"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "radio",
												name: "loja-clima-abrir",
												checked: selectedStoreClima === "MAU_TEMPO",
												onChange: () => setSelectedStoreClima("MAU_TEMPO"),
												className: "w-4 h-4 accent-red-600"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-5 h-5 text-red-600 shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-extrabold text-red-900 block",
													children: "Mau tempo na minha região"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] text-red-800",
													children: "Chuva forte, barro ou estradas ruins na região."
												})]
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setOpenStoreWeatherModal(false),
									className: "h-11 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: !selectedStoreClima || busy,
									onClick: handleConfirmOpenStoreWithWeather,
									className: "flex-1 h-11 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-45",
									children: loja.ativa ? "Confirmar e Atualizar Clima" : "Confirmar Clima e Abrir Loja"
								})]
							})
						]
					})]
				})
			}),
			unlockClientModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
				onClick: () => setUnlockClientModal(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md bg-white border-2 border-red-500 rounded-3xl shadow-2xl apk-modal-card",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-red-700 px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 text-white shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold leading-tight",
								children: "Corrigir Estrada de chão com Prova"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setUnlockClientModal(null),
							className: "w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 sm:p-5 space-y-3 text-xs apk-modal-scroll",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-neutral-700",
								children: [
									"Cliente: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: unlockClientModal.clienteNome }),
									". Esta correção destrava o endereço do cliente para ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Estrada pavimentada" }),
									" e fica registrada com sua prova no histórico imutável."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 3,
								value: unlockProvaInput,
								onChange: (e) => setUnlockProvaInput(e.target.value),
								placeholder: "Descreva a prova (ex: foto do calçamento / rua asfaltada confirmada no WhatsApp...)",
								className: "w-full p-3 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-red-600"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setUnlockClientModal(null),
									className: "h-10 px-4 rounded-xl bg-neutral-100 text-neutral-700 font-bold",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: unlockBusy || unlockProvaInput.trim().length < 5,
									onClick: handleUnlockClientEstradaChao,
									className: "flex-1 h-10 px-4 rounded-xl bg-red-700 hover:bg-red-800 text-white font-extrabold disabled:opacity-45",
									children: unlockBusy ? "Salvando..." : "Confirmar Correção com Prova"
								})]
							})
						]
					})]
				})
			}),
			deleteConfirmPedido && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => {
					if (deletingPedidoId === null) setDeleteConfirmPedido(null);
				},
				className: "fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "bg-white border-2 border-red-600 rounded-3xl w-full max-w-sm shadow-2xl apk-modal-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-red-600 text-white px-4 sm:px-5 py-3.5 flex items-center justify-between gap-2 shrink-0",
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
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 sm:p-5 space-y-4 apk-modal-scroll",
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
							className: "grid grid-cols-2 gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: deletingPedidoId !== null,
								onClick: () => setDeleteConfirmPedido(null),
								className: "h-11 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold",
								children: "Não, voltar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: deletingPedidoId !== null,
								onClick: () => void handleConfirmDeletePedido(),
								className: "h-11 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold disabled:opacity-50",
								children: deletingPedidoId !== null ? "Excluindo..." : "Sim, excluir"
							})]
						})]
					})]
				})
			}),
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
