import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { $ as Minus, An as ArrowUp, At as Flame, C as Tag, Cn as Bike, Ct as House, Dn as Banknote, E as Star, En as BellOff, F as Scale, Ft as EyeOff, Gt as CornerUpRight, H as QrCode, Jt as Compass, K as Pencil, Kt as CornerUpLeft, L as RotateCcw, Ln as require_react, Nn as ArrowLeft, Ot as Gift, P as Search, Pt as Eye, Q as Moon, Sn as Bot, T as Store, Ut as Crosshair, W as Plus, Wt as CreditCard, X as Navigation, Zt as CloudRain, b as Trash2, bn as Briefcase, c as Wallet, ct as MapPin, dn as ChevronDown, et as Minimize2, ft as Lock, gt as LoaderCircle, ht as LocateFixed, jt as Flag, k as ShoppingBag, kn as Award, l as VolumeX, n as X, on as CircleCheck, ot as Maximize2, pn as Check, qt as Copy, sn as CircleAlert, tn as Clock, u as Volume2, v as TriangleAlert, w as Sun, wn as Bell, xn as Box } from "./vendor-icons-CqyQ33Qp.js";
import { t as QRCodeSVG } from "./esm-B4L6Ai2c.js";
import { B as dish_torta_capixaba_1796686875542_default, F as dish_coxinha_brasileira_1796949513791_default, I as dish_bebidas_geladas_1796949512176_default, J as getCachedStoreRouteDistance, K as fetchFreshClienteSaldoFromFirestore, L as dish_comida_japonesa_1796686877205_default, P as dish_churrasquinho_espetinho_1796949514421_default, R as dish_acai_bowl_1796686875791_default, T as ClientFoodCarousel, V as dish_moqueca_capixaba_1796686872120_default, X as isAiStudioEditMode, Y as isValidRouteCoord, _ as WeatherResponsibilityWarningBox, c as disableClientPushNotifications, d as getPushPermissionState, f as isLocalPushEnabled, it as subscribeDriverGpsFirestore, l as enableClientPushNotifications, m as CepAddressInput, p as AddressPinMap, q as fetchStoreRouteDistances, u as fetchServerPushPreference, y as PasswordInput, z as dish_pizza_artesanal_1796686874431_default } from "./vite-entry-DNN9-2IM.js";
import { $t as isFarmaciaCategory, Ct as formatWeightKg, Dt as getAvailableDriversForStore, Ht as getPlatformPixConfig, In as stripDocumentDigits, Jn as isValidNonZeroCoords, Jt as isAguaEGasCategory, Ln as toCents, On as parseDeliveryPricingRules, Pt as getEffectiveLojaCoverageKm, Q as areSameCity, Rt as getMaxCardInstallmentsForAmount, S as CARD_INSTALLMENT_RATES, Xt as isDeliveryAutoConfirmedByApp, Zt as isDeliveryCategory, dn as isSupermercadoCategory, f as BTMFOOD_LOGO_URL, fn as isValidCpf, ft as evaluateOrderWeightRules, gn as maskCpf, i as ALEGRE_ES_CENTER, it as calculateOrderLoyaltyPoints, jn as parseGfoodPlatformRules, kt as getDeliveryAutoConfirmRemainingMs, mn as isValidEmail, nn as isOrderEligibleForLoyaltyPoints, pt as formatBRL, qn as isLegacyStorePlaceholderCoords, qt as haversineKm, rn as isOrderRatedByCustomer, rt as calculateCustomerStoreFreight, s as BLOCKED_DELIVERED_CANCEL_LOG, st as canClienteCancelPedido, ut as computeCardInstallmentDetails, vt as formatDateTime, wt as fromCents, xt as formatOrderStatusLabel } from "./btm-BFu1hkCz.js";
import { i as RenderingType, l as useApiLoadingStatus, o as useMap, r as Map$1, s as APILoadingStatus, t as AdvancedMarker, u as useMapsLibrary } from "./vendor-maps-BTVybABH.js";
import { t as require_jsx_runtime } from "./vendor-react-CsQTSgjG.js";
import { b as Zp, h as registerBtmMapProtocols, i as buildBtmMapStyle, l as formatManeuverDistance, m as prepareMapLibreWorker, s as fetchOrLoadCachedRoute, u as getSavedDriverMapTheme, v as saveDriverMapTheme, x as aA, y as Hk } from "./offline-map-packs-zO3GQy2z.js";
import { d as stopGpsVoiceSpeech, l as speakFemaleGpsInstruction, o as preloadFemaleGpsVoices, r as buildNavigationVoicePhrase } from "./gps-voice-navigation-ChUSkJx6.js";
import { n as OrderChatBox, t as EmailVerificationModal } from "./EmailVerificationModal-NHI6KhaP.js";
import { t as SupportRobotChat } from "./SupportRobotChat-DODNguRK.js";
// src/assets/images/store_acai_hero_1795286544887.jpg
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var store_acai_hero_1795286544887_default = "/assets/store_acai_hero_1795286544887-COV5E9OK.jpg";
// src/assets/images/store_burger_hero_1795286544284.jpg
var store_burger_hero_1795286544284_default = "/assets/store_burger_hero_1795286544284-CIk51iIH.jpg";
// src/assets/images/store_pizza_hero_1795286544724.jpg
var store_pizza_hero_1795286544724_default = "/assets/store_pizza_hero_1795286544724-B00c2HPD.jpg";
// src/assets/images/store_sushi_hero_1795286543973.jpg
var store_sushi_hero_1795286543973_default = "/assets/store_sushi_hero_1795286543973-BUZB0QUY.jpg";
// src/assets/images/btmfood_promo_combo_1795731802683.jpg
var btmfood_promo_combo_1795731802683_default = "/assets/btmfood_promo_combo_1795731802683-CUteSGtV.jpg";
// src/assets/images/btmfood_promo_pizza_1795731803698.jpg
var btmfood_promo_pizza_1795731803698_default = "/assets/btmfood_promo_pizza_1795731803698-zO_q_R4U.jpg";
// src/lib/smart-food-image.ts
var STORE_FALLBACK_POOL = [
	store_burger_hero_1795286544284_default,
	store_pizza_hero_1795286544724_default,
	store_acai_hero_1795286544887_default,
	store_sushi_hero_1795286543973_default,
	dish_moqueca_capixaba_1796686872120_default,
	dish_churrasquinho_espetinho_1796949514421_default,
	dish_coxinha_brasileira_1796949513791_default,
	dish_bebidas_geladas_1796949512176_default
];
var PRODUCT_FALLBACK_POOL = [
	btmfood_promo_combo_1795731802683_default,
	dish_pizza_artesanal_1796686874431_default,
	dish_acai_bowl_1796686875791_default,
	dish_comida_japonesa_1796686877205_default,
	dish_churrasquinho_espetinho_1796949514421_default,
	dish_coxinha_brasileira_1796949513791_default,
	dish_moqueca_capixaba_1796686872120_default,
	dish_torta_capixaba_1796686875542_default,
	dish_bebidas_geladas_1796949512176_default,
	btmfood_promo_pizza_1795731803698_default
];
function normImgKey(raw) {
	return String(raw ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
function stableHashIndex(seed, length) {
	let h = 2166136261;
	for (let i = 0; i < seed.length; i += 1) {
		h ^= seed.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return Math.abs(h) % Math.max(1, length);
}
/**
* Valida se uma URL de imagem é segura e utilizável (evita paths `/src/...` quebrados em produção e esquemas inseguros).
*/
function isUsableImageUrl(raw) {
	const s = String(raw ?? "").trim();
	if (!s) return false;
	if (s.startsWith("/src/")) return false;
	if (/^(javascript|vbscript):/i.test(s)) return false;
	return s.startsWith("http://") || s.startsWith("https://") || s.startsWith("/") || s.startsWith("data:image/");
}
/**
* Retorna a foto real da loja quando cadastrada, ou uma imagem temática distinta por categoria/nome
* (evitando imagem quebrada ou repetida genérica).
*/
function resolveStoreImageUrl(store) {
	if (isUsableImageUrl(store.imagemUrl)) return String(store.imagemUrl).trim();
	const text = `${normImgKey(store.categoria)} ${normImgKey(store.nome)}`;
	if (/pizza|pizzaria|forno|calzone/.test(text)) return store_pizza_hero_1795286544724_default;
	if (/acai|sorvet|gelat|doc|bolo|confeit|sobremes/.test(text)) return store_acai_hero_1795286544887_default;
	if (/sushi|japon|temaki|oriental|yakisoba/.test(text)) return store_sushi_hero_1795286543973_default;
	if (/burg|hamburg|lanch|x-|artesanal|sanduich/.test(text)) return store_burger_hero_1795286544284_default;
	if (/churras|espet|grill|brasa|carne/.test(text)) return dish_churrasquinho_espetinho_1796949514421_default;
	if (/salgad|coxinh|padaria|pastel|empada/.test(text)) return dish_coxinha_brasileira_1796949513791_default;
	if (/bebid|agua|gas|adega|distribuidor|cervej|chopp|suco|deposito/.test(text)) return dish_bebidas_geladas_1796949512176_default;
	if (/moquec|peix|frutos do mar|capixab|marmit|restaur|comida/.test(text)) return dish_moqueca_capixaba_1796686872120_default;
	return STORE_FALLBACK_POOL[stableHashIndex(`${store.id ?? ""}-${text}`, STORE_FALLBACK_POOL.length)];
}
/**
* Retorna a foto real do produto quando cadastrada, ou uma imagem temática específica do item
* (nunca repetindo a mesma imagem genérica em todos os produtos do cardápio).
*/
function resolveProductImageUrl(item, store) {
	if (isUsableImageUrl(item.imagemUrl)) return String(item.imagemUrl).trim();
	const text = `${normImgKey(item.nome)} ${normImgKey(item.categoriaCardapio)}`;
	if (/pizza|calzone|broto|gigante|calabresa|portuguesa|mussarela|quatro queijos/.test(text)) return /combo|promoc|familia/.test(text) ? btmfood_promo_pizza_1795731803698_default : dish_pizza_artesanal_1796686874431_default;
	if (/acai|cupuacu|sorvet|milk|shake|sobremes|pudim|bolo|torta doce|brigadeiro/.test(text)) return dish_acai_bowl_1796686875791_default;
	if (/sushi|sashimi|temaki|hot roll|uramaki|niguiri|japon|combinado|barca/.test(text)) return dish_comida_japonesa_1796686877205_default;
	if (/bebid|refri|coca|guarana|fanta|sprite|suco|agua|cervej|heineken|brahma|skol|chopp|lata|litrao|2l|600ml|gas/.test(text)) return dish_bebidas_geladas_1796949512176_default;
	if (/churras|espet|picanha|alcatra|frango na brasa|costela|maminha|contra/.test(text)) return dish_churrasquinho_espetinho_1796949514421_default;
	if (/coxinh|salgad|pastel|kibe|quibe|risol|bolinh|enrolad|empada|esfiha|pao de queijo/.test(text)) return dish_coxinha_brasileira_1796949513791_default;
	if (/torta capixaba|bacalhau|palmito/.test(text)) return dish_torta_capixaba_1796686875542_default;
	if (/moquec|peix|camarao|marmit|prato feito|pf|executivo|feijoad|strogonoff|lasanha|macarrao/.test(text)) return dish_moqueca_capixaba_1796686872120_default;
	if (/burg|hamburg|x-tudo|x-bacon|x-salada|x-egg|combo|lanche|batata|fritas|hot dog|cachorro/.test(text)) return btmfood_promo_combo_1795731802683_default;
	if (store && isUsableImageUrl(store.imagemUrl)) return String(store.imagemUrl).trim();
	return PRODUCT_FALLBACK_POOL[stableHashIndex(`${store?.id ?? ""}-${item.id ?? ""}-${text}`, PRODUCT_FALLBACK_POOL.length)];
}
// src/lib/mercadopago-client.ts
var sdkLoadPromise = null;
function ensureMercadoPagoSdkLoaded() {
	if (typeof window === "undefined") return Promise.reject(/* @__PURE__ */ new Error("Pagamento com cartão disponível apenas no navegador."));
	if (typeof window.MercadoPago === "function") return Promise.resolve();
	if (sdkLoadPromise) return sdkLoadPromise;
	sdkLoadPromise = new Promise((resolve, reject) => {
		const existing = document.querySelector("script[data-mp-sdk=\"v2\"]");
		if (existing) {
			existing.addEventListener("load", () => resolve(), { once: true });
			existing.addEventListener("error", () => reject(/* @__PURE__ */ new Error("Não foi possível inicializar o pagamento seguro com cartão.")), { once: true });
			return;
		}
		const script = document.createElement("script");
		script.src = "https://sdk.mercadopago.com/js/v2";
		script.async = true;
		script.dataset.mpSdk = "v2";
		script.onload = () => {
			if (typeof window.MercadoPago === "function") resolve();
			else {
				sdkLoadPromise = null;
				reject(/* @__PURE__ */ new Error("O módulo de pagamento com cartão não inicializou."));
			}
		};
		script.onerror = () => {
			sdkLoadPromise = null;
			reject(/* @__PURE__ */ new Error("Falha ao conectar com o módulo seguro de cartão."));
		};
		document.head.appendChild(script);
	});
	return sdkLoadPromise;
}
function guessPaymentMethodIdFromBin(digits, cardMode) {
	const isDebit = cardMode === "DEBITO";
	if (/^4/.test(digits)) return isDebit ? "debvisa" : "visa";
	if (/^(5[1-5]|2[2-7])/.test(digits)) return isDebit ? "debmaster" : "master";
	if (/^3[47]/.test(digits)) return "amex";
	if (/^(4011|4312|4389|4514|4576|5041|5066|5067|509|6277|6362|6363|650|651|655)/.test(digits)) return isDebit ? "debelo" : "elo";
	if (/^(606282|3841)/.test(digits)) return "hipercard";
	return isDebit ? "debvisa" : "visa";
}
async function tokenizeCardWithMercadoPago(input) {
	const publicKey = String(input.publicKey || "").trim();
	if (!publicKey) throw new Error("Pagamento com cartão temporariamente indisponível. Tente novamente ou pague com PIX.");
	const cardNumber = String(input.cardNumber || "").replace(/\D/g, "");
	if (cardNumber.length < 13 || cardNumber.length > 19) throw new Error("Número do cartão inválido.");
	const holder = String(input.cardholderName || "").trim();
	if (holder.length < 3) throw new Error("Informe o nome completo impresso no cartão.");
	const expMatch = String(input.expiryMmYy || "").trim().match(/^(0[1-9]|1[0-2])\/(\d{2}|\d{4})$/);
	if (!expMatch) throw new Error("Validade do cartão inválida. Use o formato MM/AA.");
	const expMonth = expMatch[1];
	const expYear = expMatch[2].length === 2 ? `20${expMatch[2]}` : expMatch[2];
	const securityCode = String(input.securityCode || "").replace(/\D/g, "");
	if (securityCode.length < 3 || securityCode.length > 4) throw new Error("Código de segurança (CVV) inválido.");
	const cpfDigits = String(input.cpf || "").replace(/\D/g, "");
	if (cpfDigits.length !== 11) throw new Error("CPF válido obrigatório para pagar com cartão.");
	await ensureMercadoPagoSdkLoaded();
	if (!window.MercadoPago) throw new Error("Pagamento com cartão indisponível no momento.");
	const mp = new window.MercadoPago(publicKey, { locale: "pt-BR" });
	let paymentMethodId = guessPaymentMethodIdFromBin(cardNumber, input.cardMode);
	let issuerId;
	try {
		const pmRes = await mp.getPaymentMethods({ bin: cardNumber.slice(0, 6) });
		const list = Array.isArray(pmRes?.results) ? pmRes.results : [];
		if (list.length > 0) {
			const targetType = input.cardMode === "DEBITO" ? "debit_card" : "credit_card";
			const preferred = list.find((m) => m.payment_type_id === targetType) ?? list[0];
			if (preferred?.id) paymentMethodId = preferred.id;
			if (preferred?.issuer?.id !== void 0 && preferred?.issuer?.id !== null) issuerId = String(preferred.issuer.id);
		}
	} catch {}
	let tokenRes;
	try {
		tokenRes = await mp.createCardToken({
			cardNumber,
			cardholderName: holder,
			cardExpirationMonth: expMonth,
			cardExpirationYear: expYear,
			securityCode,
			identificationType: "CPF",
			identificationNumber: cpfDigits
		});
	} catch (err) {
		const detail = err && typeof err === "object" && "message" in err ? String(err.message || "") : "";
		throw new Error(detail ? `Dados do cartão recusados na validação (${detail}). Confira número, validade, CVV e CPF.` : "Não foi possível validar o cartão. Confira número, validade, CVV e CPF.");
	}
	const cardToken = String(tokenRes?.id || "").trim();
	if (!cardToken) throw new Error("Não foi possível validar os dados do cartão. Confira e tente novamente.");
	return {
		cardToken,
		paymentMethodId,
		issuerId,
		last4: String(tokenRes?.last_four_digits || cardNumber.slice(-4))
	};
}
// src/components/ClienteTrackingMap.tsx
var import_jsx_runtime = require_jsx_runtime();
function quantizeCoordKey(coord) {
	if (!coord || !Number.isFinite(coord.lat) || !Number.isFinite(coord.lng)) return "";
	return `${Math.round(coord.lat * 2e3) / 2e3},${Math.round(coord.lng * 2e3) / 2e3}`;
}
function isQuotaError(err) {
	const msg = String(err ?? "");
	return msg.includes("RESOURCE_EXHAUSTED") || msg.includes("OVER_QUERY_LIMIT") || msg.includes("429") || msg.includes("QuotaExceeded");
}
var RecenterButton = ({ target }) => {
	const map = useMap();
	if (!target) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => map?.panTo(target),
		className: "h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-bold inline-flex items-center gap-1 transition-colors shadow-sm cursor-pointer",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, { className: "w-3 h-3 text-white" }), "Centralizar"]
	});
};
var LiveCameraFollower = ({ driverPos }) => {
	const map = useMap();
	const userDraggedRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (!map) return;
		const listener = map.addListener("dragstart", () => {
			userDraggedRef.current = true;
		});
		return () => {
			listener.remove();
		};
	}, [map]);
	(0, import_react.useEffect)(() => {
		if (!map || !driverPos || userDraggedRef.current) return;
		map.panTo(driverPos);
	}, [
		map,
		driverPos?.lat,
		driverPos?.lng
	]);
	return null;
};
var LiveDriverRoute = ({ origin, destination, onMetrics }) => {
	const map = useMap();
	const routesLib = useMapsLibrary("routes");
	const mapsLib = useMapsLibrary("maps");
	const polylinesRef = (0, import_react.useRef)([]);
	const lastFetchedKeyRef = (0, import_react.useRef)(null);
	const inFlightRef = (0, import_react.useRef)(null);
	const originRef = (0, import_react.useRef)(origin);
	const destinationRef = (0, import_react.useRef)(destination);
	const onMetricsRef = (0, import_react.useRef)(onMetrics);
	(0, import_react.useEffect)(() => {
		originRef.current = origin;
		destinationRef.current = destination;
		onMetricsRef.current = onMetrics;
	});
	const originKey = quantizeCoordKey(origin);
	const destinationKey = quantizeCoordKey(destination);
	(0, import_react.useEffect)(() => {
		if (!map || !originKey || !destinationKey) {
			polylinesRef.current.forEach((p) => p.setMap(null));
			polylinesRef.current = [];
			lastFetchedKeyRef.current = null;
			inFlightRef.current = null;
			onMetricsRef.current?.(null);
			return;
		}
		const requestKey = `${originKey}->${destinationKey}`;
		if (lastFetchedKeyRef.current === requestKey && polylinesRef.current.length > 0) return;
		let cancelled = false;
		const currentOrigin = originRef.current;
		const currentDestination = destinationRef.current;
		if (!currentOrigin) return;
		const clearPolylines = () => {
			polylinesRef.current.forEach((p) => p.setMap(null));
			polylinesRef.current = [];
		};
		const drawFallbackLine = () => {
			if (cancelled || !mapsLib) return;
			clearPolylines();
			const line = new mapsLib.Polyline({
				path: [currentOrigin, currentDestination],
				strokeColor: "#FF6A00",
				strokeOpacity: .85,
				strokeWeight: 4,
				geodesic: true,
				map
			});
			polylinesRef.current = [line];
		};
		const RouteCtor = routesLib?.Route;
		if (!RouteCtor?.computeRoutes) {
			drawFallbackLine();
			return () => {
				cancelled = true;
			};
		}
		let activePromise;
		if (inFlightRef.current?.key === requestKey) activePromise = inFlightRef.current.promise;
		else {
			activePromise = RouteCtor.computeRoutes({
				origin: currentOrigin,
				destination: currentDestination,
				travelMode: "DRIVING",
				fields: [
					"path",
					"distanceMeters",
					"durationMillis"
				]
			});
			inFlightRef.current = {
				key: requestKey,
				promise: activePromise
			};
		}
		activePromise.then((result) => {
			if (cancelled) return;
			if (inFlightRef.current?.key === requestKey) inFlightRef.current = null;
			lastFetchedKeyRef.current = requestKey;
			const primaryRoute = result?.routes?.[0];
			if (!primaryRoute) {
				drawFallbackLine();
				return;
			}
			clearPolylines();
			const created = primaryRoute.createPolylines();
			created.forEach((poly) => {
				poly.setOptions({
					strokeColor: "#FF6A00",
					strokeOpacity: .92,
					strokeWeight: 5,
					zIndex: 2
				});
				poly.setMap(map);
			});
			polylinesRef.current = created;
			if (typeof primaryRoute.distanceMeters === "number" && Number.isFinite(primaryRoute.distanceMeters)) {
				const distanceKm = primaryRoute.distanceMeters / 1e3;
				const durationMin = typeof primaryRoute.durationMillis === "number" && Number.isFinite(primaryRoute.durationMillis) ? Math.max(1, Math.round(primaryRoute.durationMillis / 6e4)) : Math.max(1, Math.round(distanceKm * 3.5));
				onMetricsRef.current?.({
					distanceKm,
					durationMin
				});
			}
		}).catch((err) => {
			if (cancelled) return;
			if (inFlightRef.current?.key === requestKey) inFlightRef.current = null;
			lastFetchedKeyRef.current = requestKey;
			if (isQuotaError(err)) window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
			drawFallbackLine();
		});
		return () => {
			cancelled = true;
		};
	}, [
		map,
		routesLib,
		mapsLib,
		originKey,
		destinationKey
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			polylinesRef.current.forEach((p) => p.setMap(null));
			polylinesRef.current = [];
		};
	}, []);
	return null;
};
var GoogleTrackingMapView = ({ initialCenter, focusTarget, isRetirada, isDriverGoingToStore, loja, entregador, driverPos, destinationPos, routeDestination, distanciaAteClienteKm, onMetrics }) => {
	const apiStatus = useApiLoadingStatus();
	const isFailed = apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE;
	const isLoading = apiStatus === APILoadingStatus.LOADING || apiStatus === APILoadingStatus.NOT_LOADED;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: {
			height: "260px",
			width: "100%"
		},
		className: "h-[260px] w-full relative bg-[#FFF0E6]",
		children: isFailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#FFF8F3] gap-1.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-5 h-5 text-[#FF6A00]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-extrabold text-neutral-900",
					children: "Não foi possível carregar o Google Maps agora."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-neutral-600",
					children: "Verifique sua conexão com a internet para acompanhar o mapa ao vivo."
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Map$1, {
			defaultCenter: initialCenter,
			defaultZoom: 15,
			mapId: "DEMO_MAP_ID",
			renderingType: RenderingType.RASTER,
			gestureHandling: "greedy",
			mapTypeControl: false,
			streetViewControl: false,
			fullscreenControl: false,
			internalUsageAttributionIds: ["gmp_mcp_codeassist_v1_aistudio"],
			style: {
				width: "100%",
				height: "100%"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveCameraFollower, { driverPos }),
				!isRetirada && driverPos && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveDriverRoute, {
					origin: driverPos,
					destination: routeDestination,
					onMetrics
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-2.5 right-2.5 z-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecenterButton, { target: focusTarget })
				}),
				loja && isValidNonZeroCoords(loja.lat, loja.lng) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvancedMarker, {
					position: {
						lat: loja.lat,
						lng: loja.lng
					},
					title: loja.nome,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center -translate-y-1/2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-2 py-0.5 rounded bg-white border border-[#FF6A00] text-[10px] font-bold text-[#FF6A00] shadow mb-1",
							children: loja.nome
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-7 h-7 rounded-xl bg-white text-[#FF6A00] border-2 border-[#FF6A00] shadow flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3.5 h-3.5" })
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvancedMarker, {
					position: destinationPos,
					title: "Seu endereço",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center -translate-y-1/2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold shadow mb-1",
							children: "Você"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-7 h-7 rounded-full bg-emerald-600 text-white border-2 border-white shadow flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-3.5 h-3.5" })
						})]
					})
				}),
				entregador && driverPos && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvancedMarker, {
					position: driverPos,
					title: entregador.nome,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center -translate-y-1/2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "px-2 py-0.5 rounded bg-[#FF6A00] text-white text-[10px] font-bold shadow mb-1 whitespace-nowrap",
							children: [entregador.nome, distanciaAteClienteKm !== null ? ` · ${distanciaAteClienteKm.toFixed(2)} km ${isDriverGoingToStore ? "até a loja" : "até você"}` : ""]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex items-center justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute w-9 h-9 rounded-full bg-[#FF6A00]/35 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative w-8 h-8 rounded-full bg-[#FF6A00] text-white border-2 border-white shadow-lg flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4" })
							})]
						})]
					})
				})
			]
		}), isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute inset-0 z-[15] flex flex-col items-center justify-center bg-[#FFF8F3]/85 backdrop-blur-[1px] gap-1.5 pointer-events-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 text-[#FF6A00] animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[11px] font-bold text-neutral-700",
				children: "Carregando Google Maps..."
			})]
		})] })
	});
};
var ClienteTrackingMap = ({ pedido, loja, entregador }) => {
	const [liveDriverGps, setLiveDriverGps] = (0, import_react.useState)(null);
	const [routeMetrics, setRouteMetrics] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!entregador?.id) {
			setLiveDriverGps(null);
			return;
		}
		return subscribeDriverGpsFirestore(entregador.id, (gps) => {
			setLiveDriverGps(gps);
		});
	}, [entregador?.id]);
	const driverPos = (0, import_react.useMemo)(() => {
		if (liveDriverGps && liveDriverGps.online && isValidNonZeroCoords(liveDriverGps.lat, liveDriverGps.lng)) return {
			lat: Number(liveDriverGps.lat),
			lng: Number(liveDriverGps.lng)
		};
		if (entregador && isValidNonZeroCoords(entregador.lat, entregador.lng)) return {
			lat: Number(entregador.lat),
			lng: Number(entregador.lng)
		};
		return null;
	}, [liveDriverGps, entregador]);
	const validLojaPos = (0, import_react.useMemo)(() => loja && isValidNonZeroCoords(loja.lat, loja.lng) ? {
		lat: Number(loja.lat),
		lng: Number(loja.lng)
	} : null, [loja?.lat, loja?.lng]);
	const destinationPos = (0, import_react.useMemo)(() => {
		if (isValidNonZeroCoords(pedido.destinoLat, pedido.destinoLng)) return {
			lat: Number(pedido.destinoLat),
			lng: Number(pedido.destinoLng)
		};
		return validLojaPos ?? ALEGRE_ES_CENTER;
	}, [
		pedido.destinoLat,
		pedido.destinoLng,
		validLojaPos
	]);
	const initialCenter = (0, import_react.useMemo)(() => {
		if (driverPos) return driverPos;
		if (validLojaPos) return {
			lat: (validLojaPos.lat + destinationPos.lat) / 2,
			lng: (validLojaPos.lng + destinationPos.lng) / 2
		};
		return destinationPos;
	}, [
		driverPos,
		validLojaPos,
		destinationPos
	]);
	const isRetirada = pedido.tipoEntrega === "RETIRADA";
	const isProprio = pedido.entregadorOrigem === "PROPRIO";
	const isOutForCustomer = pedido.status === "EM_ENTREGA" && (Boolean(pedido.coletadoLojaEm) || isProprio);
	const isDriverGoingToStore = pedido.status === "EM_ENTREGA" && !isOutForCustomer && !isRetirada;
	const activeRouteTarget = (0, import_react.useMemo)(() => {
		if (isDriverGoingToStore && validLojaPos) return validLojaPos;
		return destinationPos;
	}, [
		isDriverGoingToStore,
		validLojaPos,
		destinationPos
	]);
	const distanciaAteClienteKm = (0, import_react.useMemo)(() => {
		if (routeMetrics) return routeMetrics.distanceKm;
		if (!driverPos) return null;
		return haversineKm(driverPos.lat, driverPos.lng, activeRouteTarget.lat, activeRouteTarget.lng);
	}, [
		routeMetrics,
		driverPos,
		activeRouteTarget.lat,
		activeRouteTarget.lng
	]);
	const etaMinutos = (0, import_react.useMemo)(() => {
		if (routeMetrics) return routeMetrics.durationMin;
		if (distanciaAteClienteKm === null) return null;
		return Math.max(1, Math.round(distanciaAteClienteKm * 3.5));
	}, [routeMetrics, distanciaAteClienteKm]);
	const focusTarget = (0, import_react.useMemo)(() => {
		if (driverPos) return driverPos;
		return activeRouteTarget;
	}, [driverPos, activeRouteTarget]);
	const hasGoogleMapsKey = Boolean("AIzaSyD6wfmJfkeXSCAC8wPtoEO13Nnz-zS8xDc".trim());
	const stepIndex = pedido.status === "ENTREGUE" ? 3 : isOutForCustomer || isRetirada && pedido.status === "PRONTO" ? 2 : pedido.status === "PRONTO" || pedido.status === "AGUARDANDO_ENTREGADOR" || pedido.status === "EM_ENTREGA" || pedido.status === "ACEITO" ? 1 : 0;
	const timelineLabels = isRetirada ? [
		"Recebido",
		"Preparando",
		"Pronto p/ retirada",
		"Retirado"
	] : [
		"Recebido",
		"Preparando",
		"A caminho",
		"Entregue"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl overflow-hidden border border-[#FFD6BA] bg-[#FFF0E6]/40",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-2.5 bg-[#FF6A00] text-white flex flex-wrap items-center justify-between gap-2 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2.5 font-bold min-w-0",
					children: entregador ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-8 h-8 rounded-full border-2 border-white bg-white/20 overflow-hidden flex items-center justify-center shrink-0",
						children: entregador.fotoRosto ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: entregador.fotoRosto,
							alt: entregador.nome,
							className: "w-full h-full object-cover"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4 text-white" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block truncate",
							children: ["Entregador: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: entregador.nome })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-medium text-white/90 inline-flex items-center gap-1.5 truncate",
							children: [driverPos && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-300 animate-pulse shrink-0" }), isOutForCustomer ? "Localização ao vivo · A caminho do seu endereço" : isDriverGoingToStore ? pedido.chegouLojaEm ? "Localização ao vivo · Na loja aguardando retirada" : "Localização ao vivo · Indo buscar seu pedido na loja" : "Designado para seu pedido"]
						})]
					})] }) : isRetirada ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Retirar no local · FRETE GRÁTIS" })] }) : isProprio ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Entrega com entregador próprio da loja" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Aguardando entregador próximo à loja" })] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2",
					children: distanciaAteClienteKm !== null && !isRetirada && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono-num font-bold bg-white text-[#FF6A00] px-2 py-0.5 rounded-md",
						children: isDriverGoingToStore ? pedido.chegouLojaEm ? "Na loja" : `Indo à loja · ${distanciaAteClienteKm.toFixed(2)} km · ~${etaMinutos} min` : `${distanciaAteClienteKm.toFixed(2)} km · ~${etaMinutos} min`
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 py-2 bg-white border-b border-[#FFD6BA] grid grid-cols-4 gap-1 text-[10px] font-semibold text-center",
				children: timelineLabels.map((label, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1 rounded-full ${idx <= stepIndex ? "bg-[#FF6A00]" : "bg-[#FFF0E6]"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: idx <= stepIndex ? "text-[#FF6A00]" : "text-neutral-400",
						children: label
					})]
				}, label))
			}),
			hasGoogleMapsKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleTrackingMapView, {
				initialCenter,
				focusTarget,
				isRetirada,
				isDriverGoingToStore,
				loja,
				entregador,
				driverPos,
				destinationPos,
				routeDestination: activeRouteTarget,
				distanciaAteClienteKm,
				onMetrics: setRouteMetrics
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					height: "260px",
					width: "100%"
				},
				className: "h-[260px] w-full flex flex-col items-center justify-center p-4 text-center bg-[#FFF8F3] gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-5 h-5 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-extrabold text-neutral-900",
					children: "Google Maps indisponível neste ambiente."
				})]
			})
		]
	});
};
// src/components/ClientePickupGpsMap.tsx
var ROUTE_SOURCE_ID = "btm-pickup-route-active";
var SVG_NS = "http://www.w3.org/2000/svg";
function quantizeCoord(coord) {
	if (!coord || !Number.isFinite(coord.lat) || !Number.isFinite(coord.lng)) return "";
	return `${Math.round(coord.lat * 2500) / 2500},${Math.round(coord.lng * 2500) / 2500}`;
}
function normalizeDeg(deg) {
	return (deg % 360 + 360) % 360;
}
function computeBearingDeg(from, to) {
	const lat1 = from.lat * Math.PI / 180;
	const lat2 = to.lat * Math.PI / 180;
	const dLng = (to.lng - from.lng) * Math.PI / 180;
	const y = Math.sin(dLng) * Math.cos(lat2);
	const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
	return normalizeDeg(Math.atan2(y, x) * 180 / Math.PI);
}
function lerpAngleDeg(current, target, factor) {
	return normalizeDeg(current + (((target - current) % 360 + 540) % 360 - 180) * factor);
}
function svgNode(tag, attrs, text) {
	const node = document.createElementNS(SVG_NS, tag);
	for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
	if (text !== void 0) node.textContent = text;
	return node;
}
/**
* Marcador de setinha laranja direcional (exclusivo para o GPS do Cliente indo até a loja).
* Construído com DOM SVG seguro (zero innerHTML).
*/
function createCustomerArrowMarkerElement(gradientSuffix) {
	const el = document.createElement("div");
	el.className = "btm-customer-arrow-marker";
	el.style.width = "56px";
	el.style.height = "64px";
	el.style.display = "flex";
	el.style.alignItems = "center";
	el.style.justifyContent = "center";
	el.style.pointerEvents = "none";
	const svg = svgNode("svg", {
		width: "56",
		height: "64",
		viewBox: "0 0 56 64",
		fill: "none"
	});
	svg.style.filter = "drop-shadow(0 5px 10px rgba(0,0,0,0.36))";
	const beamId = `btmPickupBeam_${gradientSuffix}`;
	const arrowGradId = `btmPickupArrowGrad_${gradientSuffix}`;
	const defs = svgNode("defs", {});
	const beamGrad = svgNode("linearGradient", {
		id: beamId,
		x1: "28",
		y1: "2",
		x2: "28",
		y2: "24",
		gradientUnits: "userSpaceOnUse"
	});
	beamGrad.appendChild(svgNode("stop", {
		offset: "0%",
		"stop-color": "#FF9E44",
		"stop-opacity": "0"
	}));
	beamGrad.appendChild(svgNode("stop", {
		offset: "100%",
		"stop-color": "#FF6A00",
		"stop-opacity": "0.52"
	}));
	defs.appendChild(beamGrad);
	const arrowGrad = svgNode("linearGradient", {
		id: arrowGradId,
		x1: "28",
		y1: "17",
		x2: "28",
		y2: "47",
		gradientUnits: "userSpaceOnUse"
	});
	arrowGrad.appendChild(svgNode("stop", {
		offset: "0%",
		"stop-color": "#FF7E1A"
	}));
	arrowGrad.appendChild(svgNode("stop", {
		offset: "100%",
		"stop-color": "#E64D00"
	}));
	defs.appendChild(arrowGrad);
	svg.appendChild(defs);
	svg.appendChild(svgNode("path", {
		d: "M28 2 L12 24 L44 24 Z",
		fill: `url(#${beamId})`
	}));
	svg.appendChild(svgNode("circle", {
		cx: "28",
		cy: "35",
		r: "21",
		fill: "#FF6A00",
		"fill-opacity": "0.16",
		stroke: "#FF6A00",
		"stroke-opacity": "0.45",
		"stroke-width": "1.5"
	}));
	svg.appendChild(svgNode("circle", {
		cx: "28",
		cy: "35",
		r: "15.5",
		fill: "#FFFFFF",
		stroke: "#FF6A00",
		"stroke-width": "2.4"
	}));
	svg.appendChild(svgNode("path", {
		d: "M28 21.5 L37.8 43.2 C38.2 44.1 37.2 45 36.3 44.5 L28 40.2 L19.7 44.5 C18.8 45 17.8 44.1 18.2 43.2 L28 21.5 Z",
		fill: `url(#${arrowGradId})`,
		stroke: "#FFFFFF",
		"stroke-width": "1.2",
		"stroke-linejoin": "round"
	}));
	svg.appendChild(svgNode("path", {
		d: "M28 23.2 L28 39.2 L20.4 43.1 Z",
		fill: "#FFFFFF",
		"fill-opacity": "0.24"
	}));
	el.appendChild(svg);
	return el;
}
function createStorePinMarkerElement(label) {
	const el = document.createElement("div");
	el.style.display = "flex";
	el.style.flexDirection = "column";
	el.style.alignItems = "center";
	el.style.pointerEvents = "none";
	el.style.transform = "translateY(-14px)";
	const badge = document.createElement("span");
	badge.textContent = label || "Loja";
	badge.style.maxWidth = "156px";
	badge.style.overflow = "hidden";
	badge.style.textOverflow = "ellipsis";
	badge.style.whiteSpace = "nowrap";
	badge.style.fontSize = "10px";
	badge.style.fontWeight = "800";
	badge.style.padding = "3px 8px";
	badge.style.borderRadius = "8px";
	badge.style.marginBottom = "4px";
	badge.style.boxShadow = "0 3px 10px rgba(0,0,0,0.28)";
	badge.style.background = "#FFFFFF";
	badge.style.color = "#D94D00";
	badge.style.border = "1.5px solid #FF6A00";
	const pin = document.createElement("div");
	pin.style.width = "32px";
	pin.style.height = "32px";
	pin.style.borderRadius = "10px";
	pin.style.display = "flex";
	pin.style.alignItems = "center";
	pin.style.justifyContent = "center";
	pin.style.boxShadow = "0 4px 12px rgba(0,0,0,0.34)";
	pin.style.border = "2.5px solid #FFFFFF";
	pin.style.background = "#FF6A00";
	const icon = svgNode("svg", {
		width: "16",
		height: "16",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "#FFFFFF",
		"stroke-width": "2.4",
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	});
	for (const d of [
		"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7",
		"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",
		"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4",
		"M2 7h20"
	]) icon.appendChild(svgNode("path", { d }));
	pin.appendChild(icon);
	const tip = document.createElement("div");
	tip.style.width = "0";
	tip.style.height = "0";
	tip.style.borderLeft = "6px solid transparent";
	tip.style.borderRight = "6px solid transparent";
	tip.style.borderTop = "8px solid #FF6A00";
	tip.style.marginTop = "-1px";
	el.appendChild(badge);
	el.appendChild(pin);
	el.appendChild(tip);
	return el;
}
function ensurePickupRouteLayers(map, theme, coords) {
	if (!map.isStyleLoaded()) return;
	const isDark = theme === "dark";
	const data = {
		type: "FeatureCollection",
		features: coords.length >= 2 ? [{
			type: "Feature",
			properties: {},
			geometry: {
				type: "LineString",
				coordinates: coords
			}
		}] : []
	};
	const existing = map.getSource(ROUTE_SOURCE_ID);
	if (existing) existing.setData(data);
	else map.addSource(ROUTE_SOURCE_ID, {
		type: "geojson",
		data
	});
	const beforeBuildingsId = map.getLayer("buildings-3d") ? "buildings-3d" : void 0;
	if (!map.getLayer("btm-pickup-route-shadow")) map.addLayer({
		id: "btm-pickup-route-shadow",
		type: "line",
		source: ROUTE_SOURCE_ID,
		layout: {
			"line-join": "round",
			"line-cap": "round"
		},
		paint: {
			"line-color": isDark ? "#000000" : "#7A2800",
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				12,
				10,
				17,
				17
			],
			"line-opacity": isDark ? .55 : .28,
			"line-blur": 4,
			"line-translate": [0, 3.5]
		}
	}, beforeBuildingsId);
	if (!map.getLayer("btm-pickup-route-casing")) map.addLayer({
		id: "btm-pickup-route-casing",
		type: "line",
		source: ROUTE_SOURCE_ID,
		layout: {
			"line-join": "round",
			"line-cap": "round"
		},
		paint: {
			"line-color": isDark ? "#FFD2A6" : "#FFFFFF",
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				12,
				9,
				17,
				14.5
			],
			"line-opacity": .96
		}
	}, beforeBuildingsId);
	if (!map.getLayer("btm-pickup-route-core")) map.addLayer({
		id: "btm-pickup-route-core",
		type: "line",
		source: ROUTE_SOURCE_ID,
		layout: {
			"line-join": "round",
			"line-cap": "round"
		},
		paint: {
			"line-color": isDark ? "#FF6A00" : "#FF4800",
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				12,
				6,
				17,
				10
			],
			"line-opacity": 1
		}
	}, beforeBuildingsId);
	if (!map.getLayer("btm-pickup-route-xray")) map.addLayer({
		id: "btm-pickup-route-xray",
		type: "line",
		source: ROUTE_SOURCE_ID,
		layout: {
			"line-join": "round",
			"line-cap": "round"
		},
		paint: {
			"line-color": "#FF5500",
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				12,
				4,
				17,
				6.5
			],
			"line-opacity": .38
		}
	});
}
var ClientePickupGpsMap = ({ pedido, loja, clienteLat = null, clienteLng = null }) => {
	const [isFullscreen, setIsFullscreen] = (0, import_react.useState)(false);
	const [theme, setTheme] = (0, import_react.useState)(() => getSavedDriverMapTheme());
	const [is3D, setIs3D] = (0, import_react.useState)(true);
	const [followMode, setFollowMode] = (0, import_react.useState)(true);
	const [voiceEnabled, setVoiceEnabled] = (0, import_react.useState)(false);
	const [headingDeg, setHeadingDeg] = (0, import_react.useState)(0);
	const [liveGpsPos, setLiveGpsPos] = (0, import_react.useState)(null);
	const [gpsStatus, setGpsStatus] = (0, import_react.useState)("fallback");
	const [gpsRetryTick, setGpsRetryTick] = (0, import_react.useState)(0);
	const [isOnline, setIsOnline] = (0, import_react.useState)(() => typeof navigator === "undefined" ? true : navigator.onLine);
	const [routeCoords, setRouteCoords] = (0, import_react.useState)([]);
	const [routeSteps, setRouteSteps] = (0, import_react.useState)([]);
	const [routeMetrics, setRouteMetrics] = (0, import_react.useState)({
		distanceKm: null,
		etaMin: null
	});
	const [mapReady, setMapReady] = (0, import_react.useState)(false);
	const containerRef = (0, import_react.useRef)(null);
	const mapRef = (0, import_react.useRef)(null);
	const arrowMarkerRef = (0, import_react.useRef)(null);
	const storeMarkerRef = (0, import_react.useRef)(null);
	const prevPosRef = (0, import_react.useRef)(null);
	const headingRef = (0, import_react.useRef)(0);
	const followModeRef = (0, import_react.useRef)(true);
	const is3DRef = (0, import_react.useRef)(true);
	const themeRef = (0, import_react.useRef)(theme);
	const routeCoordsRef = (0, import_react.useRef)([]);
	const lastStyleThemeRef = (0, import_react.useRef)(theme);
	const lastVoiceArrivalRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		preloadFemaleGpsVoices();
		const onOnline = () => setIsOnline(true);
		const onOffline = () => setIsOnline(false);
		window.addEventListener("online", onOnline);
		window.addEventListener("offline", onOffline);
		return () => {
			window.removeEventListener("online", onOnline);
			window.removeEventListener("offline", onOffline);
			stopGpsVoiceSpeech();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		followModeRef.current = followMode;
	}, [followMode]);
	(0, import_react.useEffect)(() => {
		is3DRef.current = is3D;
	}, [is3D]);
	(0, import_react.useEffect)(() => {
		themeRef.current = theme;
	}, [theme]);
	(0, import_react.useEffect)(() => {
		routeCoordsRef.current = routeCoords;
	}, [routeCoords]);
	(0, import_react.useEffect)(() => {
		if (typeof navigator === "undefined" || !navigator.geolocation) {
			setGpsStatus("fallback");
			return;
		}
		let cancelled = false;
		const watchId = navigator.geolocation.watchPosition((pos) => {
			if (cancelled) return;
			const { latitude, longitude, heading, speed } = pos.coords;
			if (!isValidNonZeroCoords(latitude, longitude)) return;
			setLiveGpsPos({
				lat: latitude,
				lng: longitude,
				heading: typeof heading === "number" && Number.isFinite(heading) ? heading : null,
				speed: typeof speed === "number" && Number.isFinite(speed) ? speed : null
			});
			setGpsStatus("tracking");
		}, (err) => {
			if (cancelled) return;
			if (err.code === 1) setGpsStatus("denied");
			else setGpsStatus("fallback");
		}, {
			enableHighAccuracy: true,
			maximumAge: 3e3,
			timeout: 12e3
		});
		return () => {
			cancelled = true;
			try {
				navigator.geolocation.clearWatch(watchId);
			} catch {}
		};
	}, [gpsRetryTick]);
	const storePos = (0, import_react.useMemo)(() => {
		if (loja && isValidNonZeroCoords(loja.lat, loja.lng)) return {
			lat: Number(loja.lat),
			lng: Number(loja.lng)
		};
		if (isValidNonZeroCoords(pedido.destinoLat, pedido.destinoLng)) return {
			lat: Number(pedido.destinoLat),
			lng: Number(pedido.destinoLng)
		};
		return ALEGRE_ES_CENTER;
	}, [
		loja?.lat,
		loja?.lng,
		pedido.destinoLat,
		pedido.destinoLng
	]);
	const customerPos = (0, import_react.useMemo)(() => {
		if (liveGpsPos && isValidNonZeroCoords(liveGpsPos.lat, liveGpsPos.lng)) return {
			lat: liveGpsPos.lat,
			lng: liveGpsPos.lng
		};
		if (isValidNonZeroCoords(clienteLat, clienteLng)) return {
			lat: Number(clienteLat),
			lng: Number(clienteLng)
		};
		if (isValidNonZeroCoords(pedido.destinoLat, pedido.destinoLng)) {
			if (haversineKm(Number(pedido.destinoLat), Number(pedido.destinoLng), storePos.lat, storePos.lng) * 1e3 > 15) return {
				lat: Number(pedido.destinoLat),
				lng: Number(pedido.destinoLng)
			};
		}
		return storePos;
	}, [
		liveGpsPos,
		clienteLat,
		clienteLng,
		pedido.destinoLat,
		pedido.destinoLng,
		storePos
	]);
	(0, import_react.useEffect)(() => {
		let nextHeading = null;
		if (liveGpsPos && typeof liveGpsPos.heading === "number" && Number.isFinite(liveGpsPos.heading) && (liveGpsPos.speed === null || liveGpsPos.speed >= .4)) nextHeading = normalizeDeg(liveGpsPos.heading);
		else if (prevPosRef.current) {
			if (haversineKm(prevPosRef.current.lat, prevPosRef.current.lng, customerPos.lat, customerPos.lng) * 1e3 >= 3) nextHeading = computeBearingDeg(prevPosRef.current, customerPos);
		} else if (haversineKm(customerPos.lat, customerPos.lng, storePos.lat, storePos.lng) * 1e3 >= 8) nextHeading = computeBearingDeg(customerPos, storePos);
		prevPosRef.current = customerPos;
		if (nextHeading !== null) {
			const smoothed = lerpAngleDeg(headingRef.current, nextHeading, .45);
			headingRef.current = smoothed;
			setHeadingDeg(smoothed);
		}
	}, [
		customerPos.lat,
		customerPos.lng,
		liveGpsPos?.heading,
		liveGpsPos?.speed,
		storePos.lat,
		storePos.lng
	]);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		let lastCompassTs = 0;
		const handleOrientation = (ev) => {
			if (liveGpsPos && typeof liveGpsPos.speed === "number" && liveGpsPos.speed > 1.8 && typeof liveGpsPos.heading === "number" && Number.isFinite(liveGpsPos.heading)) return;
			const now = Date.now();
			if (now - lastCompassTs < 150) return;
			const webkitHeading = ev.webkitCompassHeading;
			let compassDeg = null;
			if (typeof webkitHeading === "number" && Number.isFinite(webkitHeading)) compassDeg = normalizeDeg(webkitHeading);
			else if (typeof ev.alpha === "number" && Number.isFinite(ev.alpha)) compassDeg = normalizeDeg(360 - ev.alpha);
			if (compassDeg === null) return;
			lastCompassTs = now;
			const smoothed = lerpAngleDeg(headingRef.current, compassDeg, .35);
			headingRef.current = smoothed;
			setHeadingDeg(smoothed);
		};
		window.addEventListener("deviceorientationabsolute", handleOrientation);
		window.addEventListener("deviceorientation", handleOrientation);
		return () => {
			window.removeEventListener("deviceorientationabsolute", handleOrientation);
			window.removeEventListener("deviceorientation", handleOrientation);
		};
	}, [liveGpsPos?.speed, liveGpsPos?.heading]);
	(0, import_react.useEffect)(() => {
		if (!containerRef.current) return;
		let disposed = false;
		let resizeObserver = null;
		let mapInstance = null;
		const bootMap = async () => {
			registerBtmMapProtocols();
			await prepareMapLibreWorker();
			if (disposed || !containerRef.current) return;
			const map = new Hk({
				container: containerRef.current,
				style: buildBtmMapStyle(themeRef.current),
				center: [customerPos.lng, customerPos.lat],
				zoom: 16.2,
				pitch: is3DRef.current ? 56 : 0,
				bearing: headingRef.current,
				maxPitch: 75,
				minZoom: 5,
				maxZoom: 20,
				dragRotate: true,
				touchZoomRotate: true,
				touchPitch: true,
				pitchWithRotate: true,
				attributionControl: false
			});
			mapInstance = map;
			mapRef.current = map;
			lastStyleThemeRef.current = themeRef.current;
			const pauseFollowOnUserGesture = (e) => {
				if (e.originalEvent && followModeRef.current) {
					followModeRef.current = false;
					setFollowMode(false);
				}
			};
			map.on("dragstart", pauseFollowOnUserGesture);
			map.on("rotatestart", pauseFollowOnUserGesture);
			map.on("pitchstart", pauseFollowOnUserGesture);
			const syncLayers = () => {
				if (disposed) return;
				setMapReady(true);
				ensurePickupRouteLayers(map, themeRef.current, routeCoordsRef.current);
			};
			map.on("load", syncLayers);
			map.on("style.load", syncLayers);
			map.on("error", () => {});
			const arrowEl = createCustomerArrowMarkerElement(String(pedido.id));
			const arrowMarker = new aA({
				element: arrowEl,
				anchor: "center",
				rotationAlignment: "map",
				pitchAlignment: "map"
			}).setLngLat([customerPos.lng, customerPos.lat]).setRotation(headingRef.current).addTo(map);
			arrowMarkerRef.current = arrowMarker;
			if (typeof ResizeObserver !== "undefined") {
				resizeObserver = new ResizeObserver(() => {
					if (!disposed) map.resize();
				});
				resizeObserver.observe(containerRef.current);
			}
			window.setTimeout(() => {
				if (!disposed) map.resize();
			}, 120);
		};
		bootMap();
		return () => {
			disposed = true;
			resizeObserver?.disconnect();
			arrowMarkerRef.current?.remove();
			arrowMarkerRef.current = null;
			storeMarkerRef.current?.remove();
			storeMarkerRef.current = null;
			stopGpsVoiceSpeech();
			mapInstance?.remove();
			mapRef.current = null;
			setMapReady(false);
		};
	}, [pedido.id]);
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		if (!map) return;
		const t1 = window.setTimeout(() => map.resize(), 60);
		const t2 = window.setTimeout(() => map.resize(), 260);
		return () => {
			window.clearTimeout(t1);
			window.clearTimeout(t2);
		};
	}, [isFullscreen]);
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		if (!map || lastStyleThemeRef.current === theme) return;
		lastStyleThemeRef.current = theme;
		map.setStyle(buildBtmMapStyle(theme));
	}, [theme]);
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		if (!map) return;
		map.easeTo({
			pitch: is3D ? 56 : 0,
			duration: 450
		});
	}, [is3D]);
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		const arrowMarker = arrowMarkerRef.current;
		if (arrowMarker) {
			arrowMarker.setLngLat([customerPos.lng, customerPos.lat]);
			arrowMarker.setRotation(headingDeg);
		}
		if (map && followModeRef.current) map.easeTo({
			center: [customerPos.lng, customerPos.lat],
			bearing: headingDeg,
			pitch: is3DRef.current ? 56 : 0,
			duration: 550,
			essential: true
		});
	}, [
		customerPos.lat,
		customerPos.lng,
		headingDeg
	]);
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		if (!map) return;
		storeMarkerRef.current?.remove();
		storeMarkerRef.current = null;
		const storeEl = createStorePinMarkerElement(loja?.nome || "Loja");
		storeMarkerRef.current = new aA({
			element: storeEl,
			anchor: "bottom"
		}).setLngLat([storePos.lng, storePos.lat]).addTo(map);
	}, [
		mapReady,
		storePos.lat,
		storePos.lng,
		loja?.nome
	]);
	const customerKey = quantizeCoord(customerPos);
	const storeKey = quantizeCoord(storePos);
	(0, import_react.useEffect)(() => {
		if (haversineKm(customerPos.lat, customerPos.lng, storePos.lat, storePos.lng) * 1e3 < 10) {
			setRouteCoords([]);
			setRouteSteps([]);
			setRouteMetrics({
				distanceKm: 0,
				etaMin: 1
			});
			return;
		}
		let cancelled = false;
		const loadRoute = async () => {
			try {
				const leg = await fetchOrLoadCachedRoute({
					cacheKey: `retirada_cliente_${pedido.id}_to_store`,
					origin: customerPos,
					destination: storePos,
					isOnline
				});
				if (cancelled) return;
				setRouteCoords(leg.coordinates);
				setRouteSteps(leg.steps);
				setRouteMetrics({
					distanceKm: leg.distanceKm,
					etaMin: leg.durationMin
				});
			} catch {
				if (cancelled) return;
				setRouteCoords([[customerPos.lng, customerPos.lat], [storePos.lng, storePos.lat]]);
				setRouteSteps([]);
				const fallbackKm = haversineKm(customerPos.lat, customerPos.lng, storePos.lat, storePos.lng);
				setRouteMetrics({
					distanceKm: fallbackKm,
					etaMin: Math.max(1, Math.round(fallbackKm * 3))
				});
			}
		};
		loadRoute();
		return () => {
			cancelled = true;
		};
	}, [
		pedido.id,
		customerKey,
		storeKey,
		isOnline
	]);
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		if (!map) return;
		ensurePickupRouteLayers(map, theme, routeCoords);
	}, [
		mapReady,
		routeCoords,
		theme
	]);
	const distanceToStoreKm = (0, import_react.useMemo)(() => {
		if (routeMetrics.distanceKm !== null) return routeMetrics.distanceKm;
		return haversineKm(customerPos.lat, customerPos.lng, storePos.lat, storePos.lng);
	}, [
		routeMetrics.distanceKm,
		customerPos,
		storePos
	]);
	const distanceToStoreMeters = Math.round(distanceToStoreKm * 1e3);
	const arrivedAtStore = gpsStatus === "tracking" && distanceToStoreMeters <= 55;
	const etaMin = routeMetrics.etaMin ?? Math.max(1, Math.round(distanceToStoreKm * 3));
	const distanceDisplay = distanceToStoreMeters < 1e3 ? `${Math.max(0, distanceToStoreMeters)} m` : `${distanceToStoreKm.toFixed(1)} km`;
	const nextManeuver = (0, import_react.useMemo)(() => {
		if (routeSteps.length === 0) return null;
		const upcoming = routeSteps.find((step, idx) => {
			if (idx === 0 && step.maneuverType === "depart" && routeSteps.length > 1) return false;
			return haversineKm(customerPos.lat, customerPos.lng, step.location[1], step.location[0]) * 1e3 > 18 || step.maneuverType === "arrive";
		}) ?? routeSteps[routeSteps.length - 1];
		const distToTurnMeters = haversineKm(customerPos.lat, customerPos.lng, upcoming.location[1], upcoming.location[0]) * 1e3;
		return {
			step: upcoming,
			distanceMeters: distToTurnMeters,
			distanceLabel: formatManeuverDistance(distToTurnMeters)
		};
	}, [
		routeSteps,
		customerPos.lat,
		customerPos.lng
	]);
	(0, import_react.useEffect)(() => {
		if (!voiceEnabled) return;
		if (arrivedAtStore && !lastVoiceArrivalRef.current) {
			lastVoiceArrivalRef.current = true;
			const phrase = buildNavigationVoicePhrase({
				event: "arrive_store",
				targetName: loja?.nome || "a loja"
			});
			speakFemaleGpsInstruction(phrase, {
				dedupeKey: `pickup-arrive-${pedido.id}`,
				chime: "arrive"
			});
			return;
		}
		if (!nextManeuver) return;
		const mDist = nextManeuver.distanceMeters;
		const stepSig = `pickup:${pedido.id}:${nextManeuver.step.maneuverType}:${nextManeuver.step.modifier}:${nextManeuver.step.roadName}`;
		if (mDist <= 85 && mDist >= 15) {
			const phrase = buildNavigationVoicePhrase({
				event: "turn_now",
				instruction: nextManeuver.step.instruction,
				distanceMeters: mDist
			});
			speakFemaleGpsInstruction(phrase, {
				dedupeKey: `now:${stepSig}`,
				chime: "turn"
			});
		} else if (mDist <= 320 && mDist >= 160) {
			const phrase = buildNavigationVoicePhrase({
				event: "turn_advance",
				instruction: nextManeuver.step.instruction,
				distanceMeters: mDist
			});
			speakFemaleGpsInstruction(phrase, {
				dedupeKey: `adv:${stepSig}`,
				chime: "none"
			});
		}
	}, [
		voiceEnabled,
		arrivedAtStore,
		loja?.nome,
		pedido.id,
		nextManeuver
	]);
	const handleToggleTheme = (0, import_react.useCallback)(() => {
		const next = theme === "light" ? "dark" : "light";
		setTheme(next);
		saveDriverMapTheme(next);
	}, [theme]);
	const handleToggleVoice = (0, import_react.useCallback)(() => {
		setVoiceEnabled((prev) => {
			const next = !prev;
			if (next) {
				const phrase = buildNavigationVoicePhrase({
					event: "route_start",
					targetName: loja?.nome || "a loja"
				});
				speakFemaleGpsInstruction(phrase, {
					force: true,
					chime: "turn"
				});
			} else stopGpsVoiceSpeech();
			return next;
		});
	}, [loja?.nome]);
	const handleRecenterFollow = (0, import_react.useCallback)(() => {
		setFollowMode(true);
		followModeRef.current = true;
		const map = mapRef.current;
		if (!map) return;
		map.easeTo({
			center: [customerPos.lng, customerPos.lat],
			bearing: headingRef.current,
			pitch: is3DRef.current ? 56 : 0,
			zoom: 16.8,
			duration: 600
		});
	}, [customerPos.lat, customerPos.lng]);
	const handleFitRoute = (0, import_react.useCallback)(() => {
		const map = mapRef.current;
		if (!map) return;
		setFollowMode(false);
		followModeRef.current = false;
		const bounds = new Zp();
		bounds.extend([customerPos.lng, customerPos.lat]);
		bounds.extend([storePos.lng, storePos.lat]);
		for (const c of routeCoordsRef.current) bounds.extend(c);
		map.fitBounds(bounds, {
			padding: 64,
			pitch: is3DRef.current ? 42 : 0,
			maxZoom: 16.5,
			duration: 650
		});
	}, [
		customerPos.lat,
		customerPos.lng,
		storePos.lat,
		storePos.lng
	]);
	const handleZoom = (0, import_react.useCallback)((delta) => {
		const map = mapRef.current;
		if (!map) return;
		map.zoomTo(Math.max(11, Math.min(19.5, map.getZoom() + delta)), { duration: 280 });
	}, []);
	const renderManeuverIcon = (type, modifier) => {
		if (type === "arrive") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "w-5 h-5 text-white" });
		if (modifier === "uturn" || type === "roundabout" || type === "rotary") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-5 h-5 text-white" });
		if (modifier.includes("left")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerUpLeft, { className: "w-5 h-5 text-white" });
		if (modifier.includes("right")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerUpRight, { className: "w-5 h-5 text-white" });
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "w-5 h-5 text-white" });
	};
	const isDarkTheme = theme === "dark";
	const isReadyAtCounter = pedido.status === "PRONTO";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: isFullscreen ? "fixed inset-0 z-[80] flex flex-col bg-[#15131B]" : "rounded-2xl overflow-hidden border-2 border-[#FF6A00]/50 bg-white shadow-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `px-3.5 py-2.5 flex items-center justify-between gap-2 shrink-0 ${isDarkTheme ? "bg-[#1D1924] text-white border-b border-[#FF6A00]/35" : "bg-gradient-to-r from-[#FF6A00] to-[#E85900] text-white"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 rounded-xl bg-white/18 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { className: "w-4 h-4 text-white" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm font-black tracking-tight leading-tight",
								children: arrivedAtStore ? "Você chegou à loja" : "Indo até a loja"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono-num text-[11px] font-black bg-white text-[#FF6A00] px-1.5 py-0.5 rounded-md shrink-0",
								children: [
									distanceDisplay,
									" · ~",
									etaMin,
									" min"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] font-semibold text-white/90 truncate",
							children: [loja?.nome || "Loja", loja?.endereco ? ` · ${loja.endereco}` : ""]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setIsFullscreen((prev) => !prev),
					"aria-label": isFullscreen ? "Sair da tela cheia" : "Abrir GPS em tela cheia",
					className: "h-9 px-2.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-[11px] font-extrabold inline-flex items-center gap-1 shrink-0 cursor-pointer",
					children: isFullscreen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { className: "w-3.5 h-3.5" }), "Fechar"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3.5 h-3.5" }), "Tela cheia"] })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `relative w-full overflow-hidden ${isFullscreen ? "flex-1" : "h-[320px] sm:h-[380px]"} ${isDarkTheme ? "bg-[#15131B]" : "bg-[#FFF8F2]"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: containerRef,
						className: "w-full h-full",
						style: { touchAction: "none" }
					}),
					arrivedAtStore ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute top-3 left-3 right-16 z-20 pointer-events-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-emerald-700/95 border-2 border-emerald-300 text-white rounded-2xl px-3.5 py-2.5 shadow-xl backdrop-blur-xs flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-white" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-black leading-tight",
									children: "Você chegou à loja!"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-semibold text-white/90 truncate",
									children: [
										"Informe o Pedido #",
										pedido.id,
										" no balcão para retirar"
									]
								})]
							})]
						})
					}) : nextManeuver ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute top-3 left-3 right-16 z-20 pointer-events-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#1A1622]/95 border-2 border-[#FF6A00] text-white rounded-2xl px-3 py-2 shadow-xl backdrop-blur-xs flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-[#FF6A00] flex items-center justify-center shrink-0 shadow-md",
								children: renderManeuverIcon(nextManeuver.step.maneuverType, nextManeuver.step.modifier)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-num text-sm font-black text-[#FF9447] shrink-0",
										children: nextManeuver.distanceLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-bold text-white/75 truncate",
										children: "indo até a loja"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold text-white truncate leading-snug",
									children: nextManeuver.step.instruction
								})]
							})]
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute top-3 left-3 right-16 z-20 pointer-events-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-black shadow-md backdrop-blur-xs border ${isDarkTheme ? "bg-[#1D1924]/92 text-[#FF9447] border-[#FF6A00]/40" : "bg-white/95 text-[#FF6A00] border-[#FFD6BA]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Indo até a loja · ", isReadyAtCounter ? "Pronto no balcão" : "Em preparo"] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-3 right-3 z-20 flex flex-col gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleToggleVoice,
								title: voiceEnabled ? "Silenciar voz do GPS" : "Ativar voz feminina do GPS",
								"aria-label": voiceEnabled ? "Silenciar voz do GPS" : "Ativar voz feminina do GPS",
								className: `w-11 h-11 rounded-xl shadow-lg border flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 ${voiceEnabled ? "bg-[#FF6A00] border-white text-white" : isDarkTheme ? "bg-[#241F2D] border-[#FF6A00]/50 text-neutral-300" : "bg-white border-[#FFD6BA] text-neutral-500"}`,
								children: [voiceEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] font-black leading-none mt-0.5",
									children: voiceEnabled ? "VOZ" : "MUDO"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleToggleTheme,
								title: isDarkTheme ? "Trocar para modo claro laranja (dia)" : "Trocar para modo escuro laranja (noite)",
								className: `w-11 h-11 rounded-xl shadow-lg border flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 ${isDarkTheme ? "bg-[#241F2D] border-[#FF6A00]/60 text-[#FFB27A]" : "bg-white border-[#FFD6BA] text-[#FF6A00]"}`,
								children: [isDarkTheme ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] font-black leading-none mt-0.5",
									children: isDarkTheme ? "DIA" : "NOITE"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setIs3D((prev) => !prev),
								title: "Alternar visão 3D / 2D",
								className: `w-11 h-11 rounded-xl shadow-lg border flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 ${is3D ? "bg-[#FF6A00] border-white text-white" : isDarkTheme ? "bg-[#241F2D] border-[#FF6A00]/50 text-white" : "bg-white border-[#FFD6BA] text-neutral-700"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] font-black leading-none mt-0.5",
									children: is3D ? "3D" : "2D"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-xl shadow-lg border overflow-hidden flex flex-col ${isDarkTheme ? "bg-[#241F2D] border-[#FF6A00]/50 text-white" : "bg-white border-[#FFD6BA] text-neutral-800"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleZoom(1),
										"aria-label": "Aumentar zoom",
										className: "w-11 h-10 flex items-center justify-center hover:bg-[#FF6A00]/15 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-px ${isDarkTheme ? "bg-white/10" : "bg-[#FFE4D1]"}` }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleZoom(-1),
										"aria-label": "Diminuir zoom",
										className: "w-11 h-10 flex items-center justify-center hover:bg-[#FF6A00]/15 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "w-4 h-4" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleFitRoute,
								title: "Ver trajeto completo até a loja",
								"aria-label": "Ver trajeto completo até a loja",
								className: `w-11 h-11 rounded-xl shadow-lg border flex items-center justify-center cursor-pointer transition-all active:scale-95 ${isDarkTheme ? "bg-[#241F2D] border-[#FF6A00]/50 text-[#FFB27A]" : "bg-white border-[#FFD6BA] text-[#FF6A00]"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-4 h-4" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute bottom-3 left-3 right-3 z-20 flex items-end justify-between gap-2 pointer-events-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pointer-events-auto",
							children: gpsStatus === "denied" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setGpsRetryTick((t) => t + 1),
								className: "h-10 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-extrabold shadow-lg inline-flex items-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ativar GPS" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `h-10 px-3 rounded-xl shadow-lg border text-[11px] font-extrabold inline-flex items-center gap-1.5 ${isDarkTheme ? "bg-[#1D1924]/95 border-[#FF6A00]/50 text-white" : "bg-white/95 border-[#FFD6BA] text-neutral-800"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-2 h-2 rounded-full shrink-0 ${gpsStatus === "tracking" ? "bg-emerald-500" : "bg-[#FF6A00]"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: gpsStatus === "tracking" ? "GPS em tempo real" : "Rota até a loja"
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleRecenterFollow,
							className: `pointer-events-auto h-10 px-3.5 rounded-xl shadow-lg text-xs font-black inline-flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all ${followMode ? "bg-[#FF6A00] text-white border-2 border-white" : "bg-neutral-950 text-white border-2 border-[#FF6A00]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: followMode ? "Seguindo" : "Centralizar" })]
						})]
					})
				]
			}),
			isFullscreen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `px-4 py-3 flex items-center justify-between gap-3 shrink-0 border-t ${isDarkTheme ? "bg-[#1D1924] border-[#FF6A00]/30 text-white" : "bg-white border-[#FFD6BA] text-neutral-900"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] font-bold text-[#FF6A00] uppercase",
						children: ["Retirada na loja · Pedido #", pedido.id]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold truncate",
						children: arrivedAtStore ? `Você chegou em ${loja?.nome || "loja"} · Retire no balcão` : `${loja?.nome || "Loja"} · ${distanceDisplay} (~${etaMin} min)`
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setIsFullscreen(false),
					className: "h-11 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-black inline-flex items-center gap-1.5 shrink-0 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" }), "Voltar ao pedido"]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs border-t ${isDarkTheme ? "bg-[#1D1924] border-[#FF6A00]/30 text-neutral-200" : "bg-[#FFF9F4] border-[#FFE1CC] text-neutral-700"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold truncate",
						children: isReadyAtCounter ? `Pronto no balcão · Pedido #${pedido.id}` : `Confirmado pela loja · Retire o Pedido #${pedido.id} no balcão`
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setIsFullscreen(true),
					className: "text-[11px] font-black text-[#FF6A00] hover:underline shrink-0 cursor-pointer",
					children: "Ampliar GPS"
				})]
			})
		]
	});
};
// src/components/ClienteApp.tsx
function detectAddressKind(addr) {
	if (addr.tipo === "CASA" || addr.tipo === "TRABALHO" || addr.tipo === "OUTRO") return addr.tipo;
	const idLower = String(addr.id ?? "").toLowerCase();
	const labelNorm = String(addr.apelido ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
	if (idLower === "casa" || idLower === "principal" || labelNorm === "casa" || labelNorm === "endereco principal" || labelNorm.startsWith("minha casa")) return "CASA";
	if (idLower === "trabalho" || labelNorm === "trabalho" || labelNorm === "servico" || labelNorm.startsWith("meu trabalho")) return "TRABALHO";
	return "OUTRO";
}
function getClientAddressesStorageKey(clienteId) {
	return `btmfood_client_addresses_v1_${clienteId ?? "guest"}`;
}
function getSavedCardsStorageKey(clienteId) {
	return `btmfood_saved_cards_v1_${clienteId ?? "guest"}`;
}
function detectCardBrand(rawDigits) {
	if (/^4/.test(rawDigits)) return "Visa";
	if (/^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/.test(rawDigits)) return "Master";
	if (/^3[47]/.test(rawDigits)) return "Amex";
	if (/^(606282|3841)/.test(rawDigits)) return "Hipercard";
	if (/^(4011|4312|4389|4514|4576|5041|5066|5067|509|6277|6362|6363|650|6516|6550)/.test(rawDigits)) return "Elo";
	return "Cartão";
}
function formatCardNumberInput(value) {
	return value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
}
function formatCardExpiryInput(value) {
	const digits = value.replace(/\D/g, "").slice(0, 4);
	if (digits.length <= 2) return digits;
	return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}
var LOYALTY_VALIDITY_DAYS = 365;
var LOYALTY_WARN_BEFORE_DAYS = 7;
var ONE_DAY_MS = 864e5;
function getLoyaltyStorageKey(clienteId) {
	return `btmfood_loyalty_v1_${clienteId ?? "guest"}`;
}
function getLoyaltyNotifTrackerKey(clienteId) {
	return `btmfood_loyalty_expiry_notifs_v1_${clienteId ?? "guest"}`;
}
function readLoyaltyNotifTracker(clienteId) {
	try {
		const raw = window.localStorage.getItem(getLoyaltyNotifTrackerKey(clienteId));
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function writeLoyaltyNotifTracker(clienteId, tracker) {
	try {
		window.localStorage.setItem(getLoyaltyNotifTrackerKey(clienteId), JSON.stringify(tracker));
	} catch {}
}
function formatBrDate(date) {
	return `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}/${date.getFullYear()}`;
}
function computeLoyaltyExpiry(isoDate, nowMs) {
	const parsed = new Date(isoDate);
	const earnedDate = Number.isNaN(parsed.getTime()) ? new Date(nowMs) : parsed;
	const earnedDayStart = new Date(earnedDate.getFullYear(), earnedDate.getMonth(), earnedDate.getDate());
	const expiresDayStart = new Date(earnedDayStart.getTime() + LOYALTY_VALIDITY_DAYS * ONE_DAY_MS);
	const nowDate = new Date(nowMs);
	const todayStart = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate());
	const daysUntilExpiry = Math.round((expiresDayStart.getTime() - todayStart.getTime()) / ONE_DAY_MS);
	const expired = daysUntilExpiry < 0;
	const expiringSoon = !expired && daysUntilExpiry <= LOYALTY_WARN_BEFORE_DAYS;
	return {
		earnedDateLabel: formatBrDate(earnedDayStart),
		expiresDateLabel: formatBrDate(expiresDayStart),
		daysUntilExpiry,
		expired,
		expiringSoon
	};
}
function formatStoreDistanceKm(km) {
	return `${km.toFixed(1).replace(".", ",")} km`;
}
function getStoreRating(lojaId) {
	const ratings = [
		"4,9",
		"4,8",
		"4,7",
		"4,9",
		"4,8"
	];
	return ratings[Math.abs(lojaId) % ratings.length] ?? "4,8";
}
function normalizeCityText(raw) {
	return String(raw || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
}
var REGIONAL_CITY_COORDS = {
	alegre: {
		label: "Alegre",
		lat: -20.7636,
		lng: -41.5331
	},
	ibitirama: {
		label: "Ibitirama",
		lat: -20.5419,
		lng: -41.6672
	},
	guacui: {
		label: "Guaçuí",
		lat: -20.7747,
		lng: -41.6789
	},
	"jeronimo monteiro": {
		label: "Jerônimo Monteiro",
		lat: -20.7892,
		lng: -41.3953
	},
	"cachoeiro de itapemirim": {
		label: "Cachoeiro de Itapemirim",
		lat: -20.8492,
		lng: -41.1128
	},
	cachoeiro: {
		label: "Cachoeiro de Itapemirim",
		lat: -20.8492,
		lng: -41.1128
	},
	"muniz freire": {
		label: "Muniz Freire",
		lat: -20.4642,
		lng: -41.4131
	},
	iuna: {
		label: "Iúna",
		lat: -20.3458,
		lng: -41.5358
	},
	"dores do rio preto": {
		label: "Dores do Rio Preto",
		lat: -20.6889,
		lng: -41.8447
	},
	"divino de sao lourenco": {
		label: "Divino de São Lourenço",
		lat: -20.6203,
		lng: -41.6861
	},
	castelo: {
		label: "Castelo",
		lat: -20.6036,
		lng: -41.1847
	},
	"sao jose do calcado": {
		label: "São José do Calçado",
		lat: -21.0253,
		lng: -41.6544
	},
	"bom jesus do norte": {
		label: "Bom Jesus do Norte",
		lat: -21.1119,
		lng: -41.6719
	},
	"mimoso do sul": {
		label: "Mimoso do Sul",
		lat: -21.0642,
		lng: -41.3664
	},
	apiaca: {
		label: "Apiacá",
		lat: -21.1544,
		lng: -41.5681
	},
	"vargem alta": {
		label: "Vargem Alta",
		lat: -20.6714,
		lng: -41.0069
	},
	"venda nova do imigrante": {
		label: "Venda Nova do Imigrante",
		lat: -20.3267,
		lng: -41.1322
	},
	vitoria: {
		label: "Vitória",
		lat: -20.3155,
		lng: -40.3128
	},
	"vila velha": {
		label: "Vila Velha",
		lat: -20.3297,
		lng: -40.2925
	},
	serra: {
		label: "Serra",
		lat: -20.1211,
		lng: -40.3074
	},
	cariacica: {
		label: "Cariacica",
		lat: -20.2632,
		lng: -40.4165
	},
	guarapari: {
		label: "Guarapari",
		lat: -20.6739,
		lng: -40.4997
	},
	marataizes: {
		label: "Marataízes",
		lat: -21.0433,
		lng: -40.8244
	},
	"espera feliz": {
		label: "Espera Feliz",
		lat: -20.6503,
		lng: -41.9072
	},
	carangola: {
		label: "Carangola",
		lat: -20.7336,
		lng: -42.0294
	}
};
function extractCityFromAddressText(address, lojas) {
	const norm = normalizeCityText(address);
	if (!norm) return null;
	for (const loja of lojas) {
		const cityRaw = (loja.cidade || "").trim();
		const cityNorm = normalizeCityText(cityRaw);
		if (cityNorm.length >= 3 && norm.includes(cityNorm)) return cityRaw;
	}
	const keysByLength = Object.keys(REGIONAL_CITY_COORDS).sort((a, b) => b.length - a.length);
	for (const key of keysByLength) if (norm.includes(key)) return REGIONAL_CITY_COORDS[key].label;
	const segments = address.replace(/\s*[-/]\s*(ES|MG|RJ|SP|BA)\b/gi, "").trim().split(/[-,]/).map((s) => s.trim()).filter((s) => s.length >= 3 && !/^\d+$/.test(s) && !/^centro$/i.test(s));
	if (segments.length >= 2) {
		const candidate = segments[segments.length - 1];
		if (candidate && candidate.length <= 32 && !/\d/.test(candidate)) return candidate;
	}
	return null;
}
function resolveCoordsForAddressText(address, lojas, fallbackCoords, options) {
	const cityHint = extractCityFromAddressText(address, lojas);
	const cityNorm = normalizeCityText(cityHint || "");
	if (!options?.allowCityFallbackWhenCoordsValid && isValidNonZeroCoords(fallbackCoords.lat, fallbackCoords.lng)) return {
		lat: fallbackCoords.lat,
		lng: fallbackCoords.lng,
		cidade: cityHint,
		matched: false
	};
	if (cityNorm) {
		const known = REGIONAL_CITY_COORDS[cityNorm];
		if (known) return {
			lat: known.lat,
			lng: known.lng,
			cidade: known.label,
			matched: true
		};
	}
	return {
		lat: fallbackCoords.lat,
		lng: fallbackCoords.lng,
		cidade: cityHint,
		matched: false
	};
}
function getActiveAddressChoiceKey(clienteId) {
	return `btmfood_active_address_choice_v1_${clienteId ?? "guest"}`;
}
function readActiveAddressChoice(clienteId) {
	try {
		const raw = window.localStorage.getItem(getActiveAddressChoiceKey(clienteId));
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (parsed && (parsed.mode === "SAVED" || parsed.mode === "GPS") && typeof parsed.endereco === "string" && typeof parsed.lat === "number" && typeof parsed.lng === "number" && Number.isFinite(parsed.lat) && Number.isFinite(parsed.lng)) return {
			mode: parsed.mode,
			addressId: typeof parsed.addressId === "string" ? parsed.addressId : void 0,
			endereco: parsed.endereco,
			lat: parsed.lat,
			lng: parsed.lng
		};
	} catch {}
	return null;
}
function writeActiveAddressChoice(clienteId, choice) {
	try {
		window.localStorage.setItem(getActiveAddressChoiceKey(clienteId), JSON.stringify(choice));
	} catch {}
}
var HEAVY_RAIN_DIRT_ROAD_MSG = "Está chovendo muito na sua região e sua estrada é de chão. O veículo não consegue chegar aí agora. Tente novamente quando a chuva passar ou escolha outro endereço em Estrada pavimentada.";
var StoreListLogo = ({ src, alt, ativa }) => {
	const [failed, setFailed] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `relative w-16 h-16 sm:w-20 sm:h-20 rounded-full p-[3px] shrink-0 border-[3px] shadow-xs ${ativa ? "border-emerald-500 ring-2 ring-emerald-500/25 bg-white" : "border-red-500 ring-2 ring-red-500/25 bg-white"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-full h-full rounded-full overflow-hidden bg-[#FFF0E6]",
			children: failed || !src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: BTMFOOD_LOGO_URL,
				alt,
				className: `w-full h-full object-contain p-1.5 bg-[#FF6A00] ${ativa ? "" : "grayscale-[65%] opacity-70"}`
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt,
				referrerPolicy: "no-referrer",
				onError: () => setFailed(true),
				className: `w-full h-full object-cover ${ativa ? "" : "grayscale-[65%] opacity-70"}`
			})
		})
	});
};
var MenuItemSquarePhoto = ({ src, alt }) => {
	const [failed, setFailed] = (0, import_react.useState)(false);
	if (failed || !src) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-24 h-24 sm:w-28 sm:h-28 aspect-square rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] flex items-center justify-center shrink-0 p-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: BTMFOOD_LOGO_URL,
			alt,
			className: "w-14 h-14 rounded-xl object-contain p-1 bg-[#FF6A00] shadow-xs"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt,
		referrerPolicy: "no-referrer",
		onError: () => setFailed(true),
		className: "w-24 h-24 sm:w-28 sm:h-28 aspect-square rounded-2xl object-cover shrink-0 border border-[#FFD6BA]"
	});
};
var ClienteApp = ({ data, busy, userEmail, userName, customSessionTargetId = null, menuSignal = null, isGuestMode = false, onRequireLogin, onCartSummaryChange, apiFetch, onNotify, onRefresh, onCalculatePedido, onCreatePedido, onCreateCliente, onUpdateCliente, onVerifyEmailCode, onResendEmailCode, onOpenSupport }) => {
	const showBackButtons = isAiStudioEditMode();
	const requireAuthOrRun = (0, import_react.useCallback)((action) => {
		if (isGuestMode) {
			onRequireLogin?.();
			return;
		}
		action();
	}, [isGuestMode, onRequireLogin]);
	const platformRules = (0, import_react.useMemo)(() => parseGfoodPlatformRules(data.configuracoes), [data.configuracoes]);
	const deliveryRules = (0, import_react.useMemo)(() => parseDeliveryPricingRules(data.configuracoes), [data.configuracoes]);
	const visibleLojas = (0, import_react.useMemo)(() => data.lojas.filter((l) => l.aprovadoAdm !== false), [data.lojas]);
	const [search, setSearch] = (0, import_react.useState)("");
	const [supportChatOpen, setSupportChatOpen] = (0, import_react.useState)(false);
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("Todas");
	const [selectedMenuCategory, setSelectedMenuCategory] = (0, import_react.useState)("Todos");
	const [selectedLoja, setSelectedLoja] = (0, import_react.useState)(visibleLojas.find((l) => l.ativa) ?? visibleLojas[0] ?? null);
	const myCliente = (0, import_react.useMemo)(() => {
		if (customSessionTargetId) return data.clientes.find((c) => c.id === customSessionTargetId) ?? null;
		const emailNorm = userEmail.trim().toLowerCase();
		if (emailNorm) return data.clientes.find((c) => (c.email || "").trim().toLowerCase() === emailNorm) ?? null;
		return null;
	}, [
		data.clientes,
		customSessionTargetId,
		userEmail
	]);
	const [cartEntries, setCartEntries] = (0, import_react.useState)([]);
	const [highlightedOrderId, setHighlightedOrderId] = (0, import_react.useState)(null);
	const [pushEnabled, setPushEnabled] = (0, import_react.useState)(() => isLocalPushEnabled());
	const [pushPermission, setPushPermission] = (0, import_react.useState)(() => getPushPermissionState());
	const [pushToggleBusy, setPushToggleBusy] = (0, import_react.useState)(false);
	const [selectedClienteId, setSelectedClienteId] = (0, import_react.useState)(myCliente?.id ?? 0);
	const [customEndereco, setCustomEndereco] = (0, import_react.useState)(myCliente?.enderecoPadrao ?? "");
	const [estradaDeChaoDraft, setEstradaDeChaoDraft] = (0, import_react.useState)(Boolean(myCliente?.estradaDeChao));
	const [cidadeCapitalDraft, setCidadeCapitalDraft] = (0, import_react.useState)(Boolean(myCliente?.cidadeCapital));
	const [clientGpsCoords, setClientGpsCoords] = (0, import_react.useState)({
		lat: ALEGRE_ES_CENTER.lat - .0025,
		lng: ALEGRE_ES_CENTER.lng - .0025
	});
	const [gpsStatus, setGpsStatus] = (0, import_react.useState)("requesting");
	const [selectedCityFilter, setSelectedCityFilter] = (0, import_react.useState)("");
	const [gpsDetectedCity, setGpsDetectedCity] = (0, import_react.useState)(null);
	const [gpsCurrentLocationLabel, setGpsCurrentLocationLabel] = (0, import_react.useState)(null);
	const selectedCityFilterRef = (0, import_react.useRef)("");
	(0, import_react.useEffect)(() => {
		selectedCityFilterRef.current = selectedCityFilter;
	}, [selectedCityFilter]);
	const [destinoCoords, setDestinoCoords] = (0, import_react.useState)({
		lat: ALEGRE_ES_CENTER.lat - .0025,
		lng: ALEGRE_ES_CENTER.lng - .0025
	});
	const [formaPagamento, setFormaPagamento] = (0, import_react.useState)("PIX");
	const [parcelasCartao, setParcelasCartao] = (0, import_react.useState)(1);
	const [cardMode, setCardMode] = (0, import_react.useState)("CREDITO");
	const [savedCards, setSavedCards] = (0, import_react.useState)([]);
	const [selectedCardId, setSelectedCardId] = (0, import_react.useState)(null);
	const [showAddCardForm, setShowAddCardForm] = (0, import_react.useState)(false);
	const [cardForm, setCardForm] = (0, import_react.useState)({
		numero: "",
		nome: "",
		validade: "",
		cvv: "",
		apelido: ""
	});
	const [cardFormError, setCardFormError] = (0, import_react.useState)(null);
	const [usarCreditos, setUsarCreditos] = (0, import_react.useState)(false);
	const [mpPublicConfig, setMpPublicConfig] = (0, import_react.useState)(null);
	const [orderPaymentModal, setOrderPaymentModal] = (0, import_react.useState)(null);
	const [orderCardForm, setOrderCardForm] = (0, import_react.useState)({
		numero: "",
		nome: "",
		validade: "",
		cvv: "",
		cpf: ""
	});
	const [copiedCode, setCopiedCode] = (0, import_react.useState)(false);
	const [profileForm, setProfileForm] = (0, import_react.useState)({
		nome: "",
		telefone: "",
		cpf: "",
		email: userEmail || "",
		enderecoPadrao: "",
		estradaDeChao: false
	});
	const [profilePinCoords, setProfilePinCoords] = (0, import_react.useState)(ALEGRE_ES_CENTER);
	const [profilePinConfirmed, setProfilePinConfirmed] = (0, import_react.useState)(false);
	const [profilePinSource, setProfilePinSource] = (0, import_react.useState)(null);
	const [profileError, setProfileError] = (0, import_react.useState)(null);
	const [checkoutCpfError, setCheckoutCpfError] = (0, import_react.useState)(null);
	const [pendingVerify, setPendingVerify] = (0, import_react.useState)(null);
	const [viewMode, setViewMode] = (0, import_react.useState)("cardapio");
	const [storeMenuOpen, setStoreMenuOpen] = (0, import_react.useState)(false);
	const [activeMenuScreen, setActiveMenuScreen] = (0, import_react.useState)("none");
	const [bagModalOpen, setBagModalOpen] = (0, import_react.useState)(false);
	const [promoPageCategory, setPromoPageCategory] = (0, import_react.useState)(null);
	const [selectedProductModal, setSelectedProductModal] = (0, import_react.useState)(null);
	const [productModalQty, setProductModalQty] = (0, import_react.useState)(1);
	(0, import_react.useEffect)(() => {
		if (selectedProductModal) setProductModalQty(1);
	}, [selectedProductModal]);
	const [loyaltyState, setLoyaltyState] = (0, import_react.useState)({
		redeemedOrderIds: [],
		totalRedeemedReais: 0
	});
	const [loyaltyRedeemBusy, setLoyaltyRedeemBusy] = (0, import_react.useState)(false);
	const [loyaltyRedeemMsg, setLoyaltyRedeemMsg] = (0, import_react.useState)(null);
	const [showBalance, setShowBalance] = (0, import_react.useState)(true);
	const [savedAddresses, setSavedAddresses] = (0, import_react.useState)([]);
	const [selectedAddressId, setSelectedAddressId] = (0, import_react.useState)("");
	const [addressMode, setAddressMode] = (0, import_react.useState)("SAVED");
	const addressModeRef = (0, import_react.useRef)("SAVED");
	(0, import_react.useEffect)(() => {
		addressModeRef.current = addressMode;
	}, [addressMode]);
	const [addressPickerOpen, setAddressPickerOpen] = (0, import_react.useState)(false);
	const [addressQuickAddOpen, setAddressQuickAddOpen] = (0, import_react.useState)(false);
	const [quickAddrApelido, setQuickAddrApelido] = (0, import_react.useState)("");
	const [quickAddrText, setQuickAddrText] = (0, import_react.useState)("");
	const [quickAddrEstrada, setQuickAddrEstrada] = (0, import_react.useState)(false);
	const [quickAddrBusy, setQuickAddrBusy] = (0, import_react.useState)(false);
	const [quickAddrPinCoords, setQuickAddrPinCoords] = (0, import_react.useState)(ALEGRE_ES_CENTER);
	const [quickAddrPinMoved, setQuickAddrPinMoved] = (0, import_react.useState)(false);
	const [quickAddrRealLocationOk, setQuickAddrRealLocationOk] = (0, import_react.useState)(false);
	const [quickAddrLocationSource, setQuickAddrLocationSource] = (0, import_react.useState)(null);
	const [gpsLocatingNow, setGpsLocatingNow] = (0, import_react.useState)(false);
	const [enderecosEditorOpen, setEnderecosEditorOpen] = (0, import_react.useState)(false);
	const [editingAddressId, setEditingAddressId] = (0, import_react.useState)("NEW");
	const [addressApelidoDraft, setAddressApelidoDraft] = (0, import_react.useState)("");
	const [addressDraft, setAddressDraft] = (0, import_react.useState)("");
	const [editAddrPinCoords, setEditAddrPinCoords] = (0, import_react.useState)(ALEGRE_ES_CENTER);
	const [editAddrPinMoved, setEditAddrPinMoved] = (0, import_react.useState)(false);
	const [editAddrRealLocationOk, setEditAddrRealLocationOk] = (0, import_react.useState)(false);
	const [editAddrLocationSource, setEditAddrLocationSource] = (0, import_react.useState)(null);
	const [addressSavedMsg, setAddressSavedMsg] = (0, import_react.useState)(null);
	const [addressWeatherCheck, setAddressWeatherCheck] = (0, import_react.useState)(null);
	const [tipoEntrega, setTipoEntrega] = (0, import_react.useState)("ENTREGA");
	const [cupomInput, setCupomInput] = (0, import_react.useState)("");
	const [appliedCupom, setAppliedCupom] = (0, import_react.useState)("");
	const [serverQuote, setServerQuote] = (0, import_react.useState)(null);
	const [quoteLoading, setQuoteLoading] = (0, import_react.useState)(false);
	const [quoteError, setQuoteError] = (0, import_react.useState)(null);
	const [storeRouteDistances, setStoreRouteDistances] = (0, import_react.useState)({});
	const [storeRoutesLoading, setStoreRoutesLoading] = (0, import_react.useState)(false);
	const [storeRouteErrors, setStoreRouteErrors] = (0, import_react.useState)({});
	const [storeRouteOriginKey, setStoreRouteOriginKey] = (0, import_react.useState)("");
	const [waitingDriverNotice, setWaitingDriverNotice] = (0, import_react.useState)(false);
	const [quoteCheckTick, setQuoteCheckTick] = (0, import_react.useState)(0);
	const [submittingOrder, setSubmittingOrder] = (0, import_react.useState)(false);
	const [orderConfirmedBanner, setOrderConfirmedBanner] = (0, import_react.useState)(null);
	const menuSectionRef = (0, import_react.useRef)(null);
	const [customizingItem, setCustomizingItem] = (0, import_react.useState)(null);
	const [selectedOptionIds, setSelectedOptionIds] = (0, import_react.useState)([]);
	const [customObs, setCustomObs] = (0, import_react.useState)("");
	const [addBalanceOpen, setAddBalanceOpen] = (0, import_react.useState)(false);
	const [addBalanceValue, setAddBalanceValue] = (0, import_react.useState)("50");
	const [topUpCustomMode, setTopUpCustomMode] = (0, import_react.useState)(false);
	const [topUpMethod, setTopUpMethod] = (0, import_react.useState)("PIX");
	const [topUpStep, setTopUpStep] = (0, import_react.useState)("SELECT");
	const [pendingTopUpPix, setPendingTopUpPix] = (0, import_react.useState)(null);
	const [topUpCopiedPixKey, setTopUpCopiedPixKey] = (0, import_react.useState)(false);
	const [topUpCopiedPixCode, setTopUpCopiedPixCode] = (0, import_react.useState)(false);
	const [topUpUseSavedCardId, setTopUpUseSavedCardId] = (0, import_react.useState)(null);
	const [topUpCardForm, setTopUpCardForm] = (0, import_react.useState)({
		numero: "",
		nome: "",
		validade: "",
		cvv: ""
	});
	const [topUpError, setTopUpError] = (0, import_react.useState)(null);
	const [topUpSuccessMsg, setTopUpSuccessMsg] = (0, import_react.useState)(null);
	const [addBalanceBusy, setAddBalanceBusy] = (0, import_react.useState)(false);
	const [giftCodeInput, setGiftCodeInput] = (0, import_react.useState)("");
	const [giftCodeBusy, setGiftCodeBusy] = (0, import_react.useState)(false);
	const [giftCodeError, setGiftCodeError] = (0, import_react.useState)(null);
	const [giftCodeSuccess, setGiftCodeSuccess] = (0, import_react.useState)(null);
	const [ratingModalOrderId, setRatingModalOrderId] = (0, import_react.useState)(null);
	const [storeRatingStars, setStoreRatingStars] = (0, import_react.useState)(5);
	const [ratingStars, setRatingStars] = (0, import_react.useState)(5);
	const [tipValue, setTipValue] = (0, import_react.useState)("0");
	const [ratingBusy, setRatingBusy] = (0, import_react.useState)(false);
	const ratingBusyRef = (0, import_react.useRef)(false);
	const loyaltyRedeemBusyRef = (0, import_react.useRef)(false);
	const autoConfirmInFlightRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const submittingOrderRef = (0, import_react.useRef)(false);
	const orderRequestIdRef = (0, import_react.useRef)(null);
	const [confirmCancelOrderId, setConfirmCancelOrderId] = (0, import_react.useState)(null);
	const [cancellingOrderId, setCancellingOrderId] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (confirmCancelOrderId === null) return;
		const currentOrder = data.pedidos.find((item) => item.id === confirmCancelOrderId);
		if (!currentOrder || !canClienteCancelPedido(currentOrder)) setConfirmCancelOrderId(null);
	}, [confirmCancelOrderId, data.pedidos]);
	const handleCancelOrderByCliente = (0, import_react.useCallback)(async (pedido) => {
		const latestPedido = data.pedidos.find((item) => item.id === pedido.id) ?? pedido;
		if (latestPedido.status === "ENTREGUE") {
			console.warn(BLOCKED_DELIVERED_CANCEL_LOG, { pedidoId: latestPedido.id });
			apiFetch(`/api/pedidos/${latestPedido.id}/cancelar`, {
				method: "POST",
				body: JSON.stringify({ motivo: BLOCKED_DELIVERED_CANCEL_LOG })
			}).catch(() => {});
			onNotify?.("err", `${BLOCKED_DELIVERED_CANCEL_LOG}. Este pedido já foi entregue e não pode ser cancelado.`);
			setConfirmCancelOrderId(null);
			return;
		}
		if (!canClienteCancelPedido(latestPedido)) {
			onNotify?.("err", latestPedido.coletadoLojaEm || latestPedido.entregadorOrigem === "PROPRIO" ? "Não é possível cancelar: o entregador já saiu para entrega." : latestPedido.status === "EM_ENTREGA" ? "Não é possível cancelar: o entregador já está indo buscar seu pedido na loja." : "Não é possível cancelar: a loja já aceitou este pedido.");
			setConfirmCancelOrderId(null);
			return;
		}
		if (cancellingOrderId === latestPedido.id) return;
		setCancellingOrderId(latestPedido.id);
		try {
			await apiFetch(`/api/pedidos/${latestPedido.id}/cancelar`, {
				method: "POST",
				body: JSON.stringify({ motivo: "Cancelado pelo cliente antes da loja aceitar o pedido" })
			});
			setConfirmCancelOrderId(null);
			await onRefresh();
			const usedCred = Number(latestPedido.creditoUsado || 0);
			onNotify?.("ok", usedCred > 0 ? `Pedido #${latestPedido.id} cancelado. O Saldo BTM de ${formatBRL(usedCred)} foi devolvido à sua conta.` : `Pedido #${latestPedido.id} cancelado com sucesso.`);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Não foi possível cancelar este pedido.";
			onNotify?.("err", msg);
		} finally {
			setCancellingOrderId(null);
		}
	}, [
		apiFetch,
		cancellingOrderId,
		data.pedidos,
		onNotify,
		onRefresh
	]);
	const openDeliveryRatingModal = (0, import_react.useCallback)((pedido) => {
		setRatingModalOrderId(pedido.id);
		setStoreRatingStars(pedido.avaliacaoLoja && pedido.avaliacaoLoja >= 1 ? pedido.avaliacaoLoja : 5);
		setRatingStars(pedido.avaliacaoEntregador && pedido.avaliacaoEntregador >= 1 ? pedido.avaliacaoEntregador : 5);
		setTipValue("0");
	}, []);
	(0, import_react.useEffect)(() => {
		if (tipoEntrega !== "RETIRADA" && formaPagamento === "DINHEIRO") setFormaPagamento("PIX");
	}, [tipoEntrega, formaPagamento]);
	const detectCityFromCoords = (0, import_react.useCallback)(async (coords) => {
		try {
			const controller = new AbortController();
			const timer = window.setTimeout(() => controller.abort(), 2600);
			const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${encodeURIComponent(String(coords.lat))}&lon=${encodeURIComponent(String(coords.lng))}&zoom=12&addressdetails=1`, { signal: controller.signal });
			window.clearTimeout(timer);
			if (resp.ok) {
				const a = (await resp.json())?.address;
				const cityName = (a?.city || a?.town || a?.village || a?.municipality || "").trim();
				if (cityName) return cityName;
			}
		} catch {}
		let bestLabel = null;
		let bestDist = Infinity;
		for (const entry of Object.values(REGIONAL_CITY_COORDS)) {
			const d = haversineKm(coords.lat, coords.lng, entry.lat, entry.lng);
			if (d < bestDist) {
				bestDist = d;
				bestLabel = entry.label;
			}
		}
		if (bestLabel && bestDist <= 30) return bestLabel;
		return null;
	}, []);
	const requestClientGps = (0, import_react.useCallback)((applyToDestination = false) => {
		if (!navigator.geolocation) {
			setGpsStatus("denied");
			return;
		}
		setGpsStatus("requesting");
		navigator.geolocation.getCurrentPosition((pos) => {
			const coords = {
				lat: pos.coords.latitude,
				lng: pos.coords.longitude
			};
			setClientGpsCoords(coords);
			if (!selectedCityFilterRef.current && (applyToDestination || addressModeRef.current === "GPS" || !customEndereco)) setDestinoCoords(coords);
			setGpsStatus("granted");
			detectCityFromCoords(coords).then((city) => {
				if (city) setGpsDetectedCity(city);
			});
		}, () => {
			setGpsStatus("denied");
		}, {
			enableHighAccuracy: true,
			timeout: 8e3,
			maximumAge: 3e4
		});
	}, [customEndereco, detectCityFromCoords]);
	(0, import_react.useEffect)(() => {
		requestClientGps(false);
		if (!navigator.geolocation || typeof navigator.geolocation.watchPosition !== "function") return;
		const watchId = navigator.geolocation.watchPosition((pos) => {
			const coords = {
				lat: pos.coords.latitude,
				lng: pos.coords.longitude
			};
			setClientGpsCoords(coords);
			if (!selectedCityFilterRef.current && addressModeRef.current === "GPS") setDestinoCoords(coords);
			setGpsStatus("granted");
		}, () => {}, {
			enableHighAccuracy: true,
			timeout: 12e3,
			maximumAge: 15e3
		});
		return () => {
			navigator.geolocation.clearWatch(watchId);
		};
	}, [requestClientGps]);
	(0, import_react.useEffect)(() => {
		if (myCliente) {
			setSelectedClienteId(myCliente.id);
			if (!customEndereco) setCustomEndereco(myCliente.enderecoPadrao);
		}
	}, [myCliente, customEndereco]);
	const openPerfilScreen = (0, import_react.useCallback)(() => {
		if (isGuestMode) {
			onRequireLogin?.();
			return;
		}
		setProfileError(null);
		if (myCliente) {
			setProfileForm({
				nome: myCliente.nome,
				telefone: myCliente.telefone,
				cpf: myCliente.cpf ? maskCpf(myCliente.cpf) : "",
				email: myCliente.email || userEmail || "",
				enderecoPadrao: myCliente.enderecoPadrao,
				estradaDeChao: Boolean(myCliente.estradaDeChao)
			});
			const hasValidSaved = isValidNonZeroCoords(myCliente.lat, myCliente.lng);
			setProfilePinCoords(hasValidSaved ? {
				lat: Number(myCliente.lat),
				lng: Number(myCliente.lng)
			} : clientGpsCoords);
			setProfilePinConfirmed(hasValidSaved);
			setProfilePinSource(hasValidSaved ? "address" : null);
		} else {
			setProfileForm({
				nome: userName || "",
				telefone: "",
				cpf: "",
				email: userEmail || "",
				enderecoPadrao: customEndereco || "",
				estradaDeChao: estradaDeChaoDraft
			});
			setProfilePinCoords(clientGpsCoords);
			setProfilePinConfirmed(false);
			setProfilePinSource(null);
		}
		setActiveMenuScreen("perfil");
	}, [
		isGuestMode,
		onRequireLogin,
		myCliente,
		userName,
		userEmail,
		customEndereco,
		estradaDeChaoDraft,
		clientGpsCoords
	]);
	const openEnderecosScreen = (0, import_react.useCallback)(() => {
		if (isGuestMode) {
			onRequireLogin?.();
			return;
		}
		const activeAddr = savedAddresses.find((a) => a.id === selectedAddressId) ?? savedAddresses[0] ?? null;
		if (activeAddr) {
			const kind = detectAddressKind(activeAddr);
			setEditingAddressId(activeAddr.id);
			setAddressApelidoDraft(kind === "CASA" ? "Casa" : kind === "TRABALHO" ? "Trabalho" : activeAddr.apelido);
			setAddressDraft(activeAddr.endereco);
			setEstradaDeChaoDraft(Boolean(activeAddr.estradaDeChao));
			setEditAddrPinCoords({
				lat: activeAddr.lat,
				lng: activeAddr.lng
			});
			setEditAddrPinMoved(false);
			const hasValidSavedRealLoc = isValidNonZeroCoords(activeAddr.lat, activeAddr.lng) && !isLegacyStorePlaceholderCoords({
				lat: activeAddr.lat,
				lng: activeAddr.lng,
				endereco: activeAddr.endereco
			});
			setEditAddrRealLocationOk(hasValidSavedRealLoc);
			setEditAddrLocationSource(null);
		} else {
			setEditingAddressId("casa");
			setAddressApelidoDraft("Casa");
			setAddressDraft(customEndereco || myCliente?.enderecoPadrao || "");
			setEstradaDeChaoDraft(Boolean(myCliente?.estradaDeChao));
			setEditAddrPinCoords(destinoCoords);
			setEditAddrPinMoved(false);
			setEditAddrRealLocationOk(false);
			setEditAddrLocationSource(null);
		}
		setCidadeCapitalDraft(false);
		setAddressSavedMsg(null);
		setEnderecosEditorOpen(false);
		setActiveMenuScreen("enderecos");
	}, [
		isGuestMode,
		onRequireLogin,
		savedAddresses,
		selectedAddressId,
		customEndereco,
		myCliente,
		destinoCoords
	]);
	const lastProcessedMenuTickRef = (0, import_react.useRef)(null);
	const openPerfilScreenRef = (0, import_react.useRef)(openPerfilScreen);
	const openEnderecosScreenRef = (0, import_react.useRef)(openEnderecosScreen);
	openPerfilScreenRef.current = openPerfilScreen;
	openEnderecosScreenRef.current = openEnderecosScreen;
	const closeMenuModalToHome = (0, import_react.useCallback)(() => {
		setActiveMenuScreen("none");
		setProfileError(null);
		setViewMode("cardapio");
	}, []);
	(0, import_react.useEffect)(() => {
		if (!menuSignal) return;
		if (lastProcessedMenuTickRef.current === menuSignal.tick) return;
		lastProcessedMenuTickRef.current = menuSignal.tick;
		if (menuSignal.tick < 0) {
			setViewMode("cardapio");
			setStoreMenuOpen(false);
			setActiveMenuScreen("none");
			setBagModalOpen(false);
			setPromoPageCategory(null);
			setSelectedProductModal(null);
			setProfileError(null);
			setSearch("");
			setSelectedCategory("Todas");
			return;
		}
		if (menuSignal.type === "PERFIL") {
			setBagModalOpen(false);
			openPerfilScreenRef.current();
		} else if (menuSignal.type === "ENDERECO") {
			setBagModalOpen(false);
			openEnderecosScreenRef.current();
		} else if (menuSignal.type === "CARTOES") {
			setBagModalOpen(false);
			setShowAddCardForm(false);
			setCardFormError(null);
			setActiveMenuScreen("cartoes");
		} else if (menuSignal.type === "FIDELIDADE") {
			setBagModalOpen(false);
			setLoyaltyRedeemMsg(null);
			setActiveMenuScreen("fidelidade");
		} else if (menuSignal.type === "SACOLA") {
			setActiveMenuScreen("none");
			setBagModalOpen(true);
		} else if (menuSignal.type === "CHAT") {
			setBagModalOpen(false);
			setActiveMenuScreen("none");
			setSupportChatOpen(true);
		} else if (menuSignal.type === "PEDIDOS") {
			setBagModalOpen(false);
			setActiveMenuScreen("none");
			setViewMode("pedidos");
			if (menuSignal.pedidoId && menuSignal.pedidoId > 0) {
				const targetId = menuSignal.pedidoId;
				setHighlightedOrderId(targetId);
				window.setTimeout(() => {
					const el = document.getElementById(`pedido-card-${targetId}`);
					if (el) el.scrollIntoView({
						behavior: "smooth",
						block: "center"
					});
				}, 180);
				window.setTimeout(() => {
					setHighlightedOrderId((cur) => cur === targetId ? null : cur);
				}, 6500);
			}
		}
	}, [
		menuSignal?.type,
		menuSignal?.tick,
		menuSignal?.pedidoId
	]);
	(0, import_react.useEffect)(() => {
		if (activeMenuScreen !== "perfil" || isGuestMode) return;
		setPushPermission(getPushPermissionState());
		setPushEnabled(isLocalPushEnabled());
		fetchServerPushPreference({ apiFetch }).then((pref) => {
			if (pref && getPushPermissionState() === "granted") setPushEnabled(Boolean(pref.enabled));
		});
	}, [
		activeMenuScreen,
		isGuestMode,
		apiFetch
	]);
	const handleToggleProfilePush = async () => {
		if (pushToggleBusy) return;
		setPushToggleBusy(true);
		try {
			if (pushEnabled) {
				await disableClientPushNotifications({ apiFetch });
				setPushEnabled(false);
				setPushPermission(getPushPermissionState());
				onNotify?.("ok", "Notificações desativadas.");
			} else {
				const res = await enableClientPushNotifications({
					requestPermission: true,
					apiFetch
				});
				setPushPermission(res.permission);
				if (res.ok) {
					setPushEnabled(true);
					onNotify?.("ok", "Notificações ativadas! Você será avisado sobre seus pedidos e promoções.");
				} else {
					setPushEnabled(false);
					onNotify?.("err", res.error || "Não foi possível ativar as notificações.");
				}
			}
		} finally {
			setPushToggleBusy(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (activeMenuScreen === "none") return;
		const handleEsc = (ev) => {
			if (ev.key === "Escape") closeMenuModalToHome();
		};
		window.addEventListener("keydown", handleEsc);
		return () => window.removeEventListener("keydown", handleEsc);
	}, [activeMenuScreen, closeMenuModalToHome]);
	const activeCliente = (0, import_react.useMemo)(() => myCliente ?? (selectedClienteId > 0 ? data.clientes.find((c) => c.id === selectedClienteId) ?? null : null), [
		myCliente,
		data.clientes,
		selectedClienteId
	]);
	const isEstradaDeChaoTravada = Boolean(activeCliente?.estradaDeChaoTravada || myCliente?.estradaDeChaoTravada);
	const persistSavedAddresses = (0, import_react.useCallback)((list, clienteId) => {
		const normalized = list.map((item) => {
			const kind = detectAddressKind(item);
			return {
				...item,
				tipo: kind,
				apelido: kind === "CASA" ? "Casa" : kind === "TRABALHO" ? "Trabalho" : item.apelido.trim() || "Outro local"
			};
		});
		setSavedAddresses(normalized);
		const targetId = clienteId ?? activeCliente?.id ?? myCliente?.id;
		try {
			localStorage.setItem(getClientAddressesStorageKey(targetId), JSON.stringify(normalized));
		} catch {}
		if (targetId && apiFetch) apiFetch(`/api/clientes/${targetId}/flags`, {
			method: "PATCH",
			body: JSON.stringify({ enderecosSalvos: normalized })
		}).catch(() => {});
	}, [
		activeCliente?.id,
		myCliente?.id,
		apiFetch
	]);
	(0, import_react.useEffect)(() => {
		const cli = activeCliente ?? myCliente;
		if (!cli) return;
		const key = getClientAddressesStorageKey(cli.id);
		let parsed = [];
		const cloudList = Array.isArray(cli.enderecosSalvos) ? cli.enderecosSalvos : [];
		parsed = (() => {
			if (cloudList.length > 0) return cloudList;
			try {
				const raw = localStorage.getItem(key);
				if (raw) {
					const arr = JSON.parse(raw);
					if (Array.isArray(arr)) return arr;
				}
			} catch {}
			return [];
		})().filter((item) => Boolean(item) && typeof item === "object" && typeof item.endereco === "string" && String(item.endereco).trim().length > 0).map((item, idx) => {
			const rawId = typeof item.id === "string" && item.id ? item.id : `addr-${idx + 1}`;
			const rawApelido = typeof item.apelido === "string" && item.apelido.trim() ? item.apelido.trim() : `Endereço ${idx + 1}`;
			const kind = detectAddressKind({
				id: rawId,
				tipo: item.tipo === "CASA" || item.tipo === "TRABALHO" || item.tipo === "OUTRO" ? item.tipo : void 0,
				apelido: rawApelido
			});
			return {
				id: kind === "CASA" ? "casa" : kind === "TRABALHO" ? "trabalho" : rawId,
				tipo: kind,
				apelido: kind === "CASA" ? "Casa" : kind === "TRABALHO" ? "Trabalho" : rawApelido,
				endereco: String(item.endereco).trim(),
				estradaDeChao: Boolean(item.estradaDeChao),
				lat: typeof item.lat === "number" && Number.isFinite(item.lat) ? item.lat : cli.lat ?? ALEGRE_ES_CENTER.lat,
				lng: typeof item.lng === "number" && Number.isFinite(item.lng) ? item.lng : cli.lng ?? ALEGRE_ES_CENTER.lng
			};
		});
		const deduped = [];
		for (const item of parsed) if (item.tipo === "CASA" || item.tipo === "TRABALHO") {
			const idx = deduped.findIndex((x) => x.tipo === item.tipo);
			if (idx >= 0) deduped[idx] = item;
			else deduped.push(item);
		} else deduped.push(item);
		parsed = deduped;
		if (parsed.length === 0 && cli.enderecoPadrao?.trim()) {
			parsed = [{
				id: "casa",
				tipo: "CASA",
				apelido: "Casa",
				endereco: cli.enderecoPadrao.trim(),
				estradaDeChao: Boolean(cli.estradaDeChao),
				lat: cli.lat ?? ALEGRE_ES_CENTER.lat,
				lng: cli.lng ?? ALEGRE_ES_CENTER.lng
			}];
			try {
				localStorage.setItem(key, JSON.stringify(parsed));
			} catch {}
		}
		const savedChoice = readActiveAddressChoice(cli.id);
		const matched = (savedChoice?.mode === "SAVED" && savedChoice.addressId ? parsed.find((a) => a.id === savedChoice.addressId) : null) ?? parsed.find((a) => cli.enderecoPadrao && a.endereco.trim().toLowerCase() === cli.enderecoPadrao.trim().toLowerCase()) ?? parsed[0];
		if (cli.estradaDeChaoTravada && matched && !matched.estradaDeChao) {
			parsed = parsed.map((a) => a.id === matched.id ? {
				...a,
				estradaDeChao: true
			} : a);
			try {
				localStorage.setItem(key, JSON.stringify(parsed));
			} catch {}
		}
		setSavedAddresses(parsed);
		if (savedChoice?.mode === "GPS") {
			setAddressMode("GPS");
			setSelectedAddressId("");
			setCustomEndereco(savedChoice.endereco || cli.enderecoPadrao || "Minha localização atual (GPS)");
			setDestinoCoords({
				lat: savedChoice.lat,
				lng: savedChoice.lng
			});
			setEstradaDeChaoDraft(Boolean(cli.estradaDeChaoTravada || cli.estradaDeChao));
		} else if (matched) {
			const resolved = resolveCoordsForAddressText(matched.endereco || cli.enderecoPadrao, visibleLojas, {
				lat: matched.lat,
				lng: matched.lng
			});
			setAddressMode("SAVED");
			setSelectedAddressId(matched.id);
			setCustomEndereco(matched.endereco || cli.enderecoPadrao);
			setDestinoCoords({
				lat: resolved.lat,
				lng: resolved.lng
			});
			setEstradaDeChaoDraft(cli.estradaDeChaoTravada ? true : Boolean(matched.estradaDeChao));
		}
		setCidadeCapitalDraft(false);
	}, [
		activeCliente?.id,
		myCliente?.id,
		activeCliente?.estradaDeChaoTravada
	]);
	const handleSelectSavedAddress = (0, import_react.useCallback)(async (addr, options) => {
		const preserveFreight = Boolean(options?.preserveFreight);
		const effectiveEstradaDeChao = isEstradaDeChaoTravada ? true : Boolean(addr.estradaDeChao);
		const hasValidSavedCoords = isValidNonZeroCoords(addr.lat, addr.lng);
		const resolved = hasValidSavedCoords ? {
			lat: addr.lat,
			lng: addr.lng,
			matched: false
		} : resolveCoordsForAddressText(addr.endereco, visibleLojas, {
			lat: addr.lat,
			lng: addr.lng
		});
		const nextLat = hasValidSavedCoords ? addr.lat : resolved.matched ? resolved.lat : addr.lat;
		const nextLng = hasValidSavedCoords ? addr.lng : resolved.matched ? resolved.lng : addr.lng;
		setAddressMode("SAVED");
		setSelectedAddressId(addr.id);
		setCustomEndereco(addr.endereco);
		setEstradaDeChaoDraft(effectiveEstradaDeChao);
		setCidadeCapitalDraft(false);
		setEditingAddressId(addr.id);
		setAddressApelidoDraft(addr.apelido);
		setAddressDraft(addr.endereco);
		setAddressPickerOpen(false);
		setAddressQuickAddOpen(false);
		if (preserveFreight) {
			onNotify?.("ok", `Endereço alterado para ${addr.apelido}!`);
			return;
		}
		setDestinoCoords({
			lat: nextLat,
			lng: nextLng
		});
		const targetCli = activeCliente ?? myCliente;
		writeActiveAddressChoice(targetCli?.id, {
			mode: "SAVED",
			addressId: addr.id,
			endereco: addr.endereco,
			lat: nextLat,
			lng: nextLng
		});
		setQuoteCheckTick((t) => t + 1);
		onNotify?.("ok", `Endereço alterado para ${addr.apelido}!`);
		if (targetCli) try {
			await apiFetch(`/api/clientes/${targetCli.id}/flags`, {
				method: "PATCH",
				body: JSON.stringify({
					estradaDeChao: effectiveEstradaDeChao,
					cidadeCapital: false,
					enderecoPadrao: addr.endereco,
					lat: nextLat,
					lng: nextLng
				})
			});
			await onRefresh();
			setQuoteCheckTick((t) => t + 1);
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : "Erro ao trocar endereço selecionado.");
		}
	}, [
		activeCliente,
		myCliente,
		isEstradaDeChaoTravada,
		visibleLojas,
		apiFetch,
		onRefresh,
		onNotify
	]);
	const handleUseCurrentGpsAddress = (0, import_react.useCallback)(() => {
		if (!navigator.geolocation) {
			onNotify?.("err", "GPS não disponível neste dispositivo.");
			return;
		}
		setGpsLocatingNow(true);
		navigator.geolocation.getCurrentPosition(async (pos) => {
			const coords = {
				lat: pos.coords.latitude,
				lng: pos.coords.longitude
			};
			setClientGpsCoords(coords);
			setDestinoCoords(coords);
			setGpsStatus("granted");
			setAddressMode("GPS");
			setSelectedAddressId("");
			setSelectedCityFilter("");
			let resolvedLabel = "Minha localização atual (GPS)";
			try {
				const controller = new AbortController();
				const timer = window.setTimeout(() => controller.abort(), 2200);
				const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${encodeURIComponent(String(coords.lat))}&lon=${encodeURIComponent(String(coords.lng))}&zoom=16&addressdetails=1`, { signal: controller.signal });
				window.clearTimeout(timer);
				if (resp.ok) {
					const a = (await resp.json())?.address;
					if (a) {
						const street = [a.road, a.house_number].filter(Boolean).join(", ");
						const bairro = a.suburb || a.neighbourhood || "";
						const cidade = a.city || a.town || a.village || a.municipality || "";
						if (cidade) setGpsDetectedCity(cidade);
						const parts = [
							street,
							bairro,
							cidade
						].filter(Boolean);
						if (parts.length > 0) resolvedLabel = parts.join(" - ");
					}
				}
			} catch {
				const nearest = [...visibleLojas].map((l) => ({
					l,
					d: haversineKm(coords.lat, coords.lng, l.lat, l.lng)
				})).sort((a, b) => a.d - b.d)[0];
				if (nearest && nearest.d <= 25 && nearest.l.cidade) resolvedLabel = `Localização atual (GPS) - ${nearest.l.cidade}`;
			}
			setCustomEndereco(resolvedLabel);
			const targetCli = activeCliente ?? myCliente;
			writeActiveAddressChoice(targetCli?.id, {
				mode: "GPS",
				endereco: resolvedLabel,
				lat: coords.lat,
				lng: coords.lng
			});
			setAddressPickerOpen(false);
			setAddressQuickAddOpen(false);
			setGpsLocatingNow(false);
			setQuoteCheckTick((t) => t + 1);
			onNotify?.("ok", "Localização atual (GPS) ativada!");
			if (targetCli) apiFetch(`/api/clientes/${targetCli.id}/flags`, {
				method: "PATCH",
				body: JSON.stringify({
					estradaDeChao: isEstradaDeChaoTravada ? true : estradaDeChaoDraft,
					cidadeCapital: false,
					enderecoPadrao: resolvedLabel,
					lat: coords.lat,
					lng: coords.lng
				})
			}).then(() => onRefresh()).catch(() => {});
		}, () => {
			setGpsLocatingNow(false);
			onNotify?.("err", "Não foi possível obter sua localização GPS. Verifique a permissão do navegador.");
		}, {
			enableHighAccuracy: true,
			timeout: 8e3,
			maximumAge: 1e4
		});
	}, [
		visibleLojas,
		activeCliente,
		myCliente,
		isEstradaDeChaoTravada,
		estradaDeChaoDraft,
		apiFetch,
		onRefresh,
		onNotify
	]);
	const handleCheckCurrentLocationOnly = (0, import_react.useCallback)(() => {
		if (!navigator.geolocation) {
			onNotify?.("err", "GPS não disponível neste dispositivo.");
			return;
		}
		setGpsLocatingNow(true);
		navigator.geolocation.getCurrentPosition(async (pos) => {
			const coords = {
				lat: pos.coords.latitude,
				lng: pos.coords.longitude
			};
			setClientGpsCoords(coords);
			setGpsStatus("granted");
			let detectedCity = null;
			let locationLabel = "";
			try {
				const controller = new AbortController();
				const timer = window.setTimeout(() => controller.abort(), 2500);
				const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${encodeURIComponent(String(coords.lat))}&lon=${encodeURIComponent(String(coords.lng))}&zoom=16&addressdetails=1`, { signal: controller.signal });
				window.clearTimeout(timer);
				if (resp.ok) {
					const a = (await resp.json())?.address;
					if (a) {
						const street = [a.road, a.house_number].filter(Boolean).join(", ");
						const bairro = a.suburb || a.neighbourhood || "";
						const cidade = a.city || a.town || a.village || a.municipality || "";
						if (cidade) detectedCity = cidade;
						const parts = [
							street,
							bairro,
							cidade
						].filter(Boolean);
						if (parts.length > 0) locationLabel = parts.join(" - ");
					}
				}
			} catch {}
			if (!detectedCity) {
				const fallbackCity = await detectCityFromCoords(coords);
				if (fallbackCity) detectedCity = fallbackCity;
			}
			if (!detectedCity) {
				const nearest = [...visibleLojas].map((l) => ({
					l,
					d: haversineKm(coords.lat, coords.lng, l.lat, l.lng)
				})).sort((a, b) => a.d - b.d)[0];
				if (nearest && nearest.d <= 25 && nearest.l.cidade) detectedCity = nearest.l.cidade;
			}
			if (detectedCity) setGpsDetectedCity(detectedCity);
			const finalLabel = locationLabel || detectedCity || gpsDetectedCity || "Localização atual detectada";
			setGpsCurrentLocationLabel(finalLabel);
			setGpsLocatingNow(false);
			onNotify?.("ok", `Você está em: ${finalLabel}`);
		}, () => {
			setGpsLocatingNow(false);
			onNotify?.("err", "Não foi possível obter sua localização GPS. Verifique a permissão do aparelho.");
		}, {
			enableHighAccuracy: true,
			timeout: 8e3,
			maximumAge: 1e4
		});
	}, [
		detectCityFromCoords,
		visibleLojas,
		gpsDetectedCity,
		onNotify
	]);
	(0, import_react.useCallback)(async () => {
		const cleaned = quickAddrText.trim();
		if (!cleaned || quickAddrBusy) return;
		if (!quickAddrRealLocationOk || !isValidNonZeroCoords(quickAddrPinCoords.lat, quickAddrPinCoords.lng)) {
			onNotify?.("err", "Puxe sua localização real (GPS) antes de finalizar o cadastro do endereço.");
			return;
		}
		setQuickAddrBusy(true);
		try {
			const rawLabel = quickAddrApelido.trim();
			const detectedKind = detectAddressKind({ apelido: rawLabel || "Casa" });
			const apelidoClean = detectedKind === "CASA" ? "Casa" : detectedKind === "TRABALHO" ? "Trabalho" : rawLabel || `Endereço ${savedAddresses.length + 1}`;
			const effectiveEstrada = isEstradaDeChaoTravada ? true : quickAddrEstrada;
			const newAddr = {
				id: detectedKind === "CASA" ? "casa" : detectedKind === "TRABALHO" ? "trabalho" : `addr-${Date.now()}`,
				tipo: detectedKind,
				apelido: apelidoClean,
				endereco: cleaned,
				estradaDeChao: effectiveEstrada,
				lat: quickAddrPinCoords.lat,
				lng: quickAddrPinCoords.lng
			};
			const targetCli = activeCliente ?? myCliente;
			const nextList = detectedKind === "CASA" || detectedKind === "TRABALHO" ? savedAddresses.some((a) => detectAddressKind(a) === detectedKind) ? savedAddresses.map((a) => detectAddressKind(a) === detectedKind ? newAddr : a) : [...savedAddresses, newAddr] : [...savedAddresses, newAddr];
			persistSavedAddresses(nextList, targetCli?.id);
			setQuickAddrApelido("");
			setQuickAddrText("");
			setQuickAddrEstrada(false);
			setQuickAddrPinMoved(false);
			setQuickAddrRealLocationOk(false);
			setQuickAddrLocationSource(null);
			setAddressQuickAddOpen(false);
			await handleSelectSavedAddress(newAddr);
		} finally {
			setQuickAddrBusy(false);
		}
	}, [
		quickAddrText,
		quickAddrApelido,
		quickAddrEstrada,
		quickAddrBusy,
		quickAddrPinCoords,
		quickAddrRealLocationOk,
		savedAddresses,
		isEstradaDeChaoTravada,
		activeCliente,
		myCliente,
		persistSavedAddresses,
		handleSelectSavedAddress,
		onNotify
	]);
	const activeSavedAddress = (0, import_react.useMemo)(() => savedAddresses.find((a) => a.id === selectedAddressId) ?? savedAddresses[0] ?? null, [savedAddresses, selectedAddressId]);
	const clientMaxRadiusKm = (0, import_react.useMemo)(() => Math.max(1, platformRules.coberturaEntregaKm || (activeCliente?.cidadeCapital || cidadeCapitalDraft ? platformRules.raioClienteCapitalKm : platformRules.raioClientePadraoKm)), [
		activeCliente?.cidadeCapital,
		cidadeCapitalDraft,
		platformRules
	]);
	const activeClienteHasValidCpf = (0, import_react.useMemo)(() => Boolean(activeCliente && isValidCpf(activeCliente.cpf)), [activeCliente]);
	const activeClienteHasVerifiedEmail = (0, import_react.useMemo)(() => Boolean(activeCliente && activeCliente.emailVerificado), [activeCliente]);
	(0, import_react.useEffect)(() => {
		if (activeClienteHasValidCpf && activeClienteHasVerifiedEmail && checkoutCpfError) setCheckoutCpfError(null);
	}, [
		activeClienteHasValidCpf,
		activeClienteHasVerifiedEmail,
		checkoutCpfError
	]);
	const [liveSaldoCreditos, setLiveSaldoCreditos] = (0, import_react.useState)(null);
	const refreshLiveClienteSaldo = (0, import_react.useCallback)(async () => {
		if (!activeCliente?.id) {
			setLiveSaldoCreditos(null);
			return;
		}
		try {
			const fresh = await fetchFreshClienteSaldoFromFirestore(activeCliente.id);
			if (fresh.docId) setLiveSaldoCreditos(Math.max(0, fresh.saldoBTM));
		} catch {}
	}, [activeCliente?.id]);
	(0, import_react.useEffect)(() => {
		refreshLiveClienteSaldo();
	}, [
		refreshLiveClienteSaldo,
		bagModalOpen,
		addBalanceOpen,
		viewMode,
		activeMenuScreen
	]);
	const clienteSaldoCreditos = (0, import_react.useMemo)(() => {
		if (liveSaldoCreditos !== null) return Math.max(0, liveSaldoCreditos);
		const raw = activeCliente?.saldoCreditos ?? activeCliente?.saldoBTM ?? 0;
		return fromCents(Math.max(0, toCents(raw)));
	}, [
		liveSaldoCreditos,
		activeCliente?.saldoCreditos,
		activeCliente?.saldoBTM
	]);
	(0, import_react.useMemo)(() => getPlatformPixConfig(data.configuracoes), [data.configuracoes]);
	(0, import_react.useEffect)(() => {
		if (activeCliente && !customEndereco) {
			setCustomEndereco(activeCliente.enderecoPadrao);
			setDestinoCoords({
				lat: activeCliente.lat,
				lng: activeCliente.lng
			});
		}
	}, [activeCliente, customEndereco]);
	const categories = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set(["Todas"]);
		for (const l of visibleLojas) set.add(l.categoria);
		return Array.from(set);
	}, [visibleLojas]);
	const availableCities = (0, import_react.useMemo)(() => {
		const cityMap = /* @__PURE__ */ new Map();
		const addCity = (raw) => {
			const cleaned = String(raw || "").trim();
			const norm = normalizeCityText(cleaned);
			if (norm.length >= 2 && !cityMap.has(norm)) cityMap.set(norm, cleaned);
		};
		for (const loja of visibleLojas) addCity(loja.cidade);
		for (const entry of Object.values(REGIONAL_CITY_COORDS)) addCity(entry.label);
		addCity(gpsDetectedCity);
		addCity(myCliente?.cidade);
		return Array.from(cityMap.values()).sort((a, b) => a.localeCompare(b, "pt-BR"));
	}, [
		visibleLojas,
		gpsDetectedCity,
		myCliente?.cidade
	]);
	const handleSelectCityFilter = (0, import_react.useCallback)((cityLabel) => {
		const trimmed = cityLabel.trim();
		setSelectedCityFilter(trimmed);
		if (!trimmed) {
			if (activeSavedAddress && isValidNonZeroCoords(activeSavedAddress.lat, activeSavedAddress.lng)) setDestinoCoords({
				lat: activeSavedAddress.lat,
				lng: activeSavedAddress.lng
			});
			else if (activeCliente && isValidNonZeroCoords(activeCliente.lat, activeCliente.lng)) setDestinoCoords({
				lat: activeCliente.lat,
				lng: activeCliente.lng
			});
			else if (gpsStatus === "granted") setDestinoCoords(clientGpsCoords);
			if (gpsStatus !== "granted") handleCheckCurrentLocationOnly();
			setQuoteCheckTick((t) => t + 1);
			return;
		}
		const resolved = resolveCoordsForAddressText(trimmed, visibleLojas, destinoCoords, { allowCityFallbackWhenCoordsValid: true });
		if (resolved.matched && isValidNonZeroCoords(resolved.lat, resolved.lng)) setDestinoCoords({
			lat: resolved.lat,
			lng: resolved.lng
		});
		setQuoteCheckTick((t) => t + 1);
	}, [
		activeSavedAddress,
		activeCliente,
		gpsStatus,
		clientGpsCoords,
		handleCheckCurrentLocationOnly,
		visibleLojas,
		destinoCoords
	]);
	const activeAddressCityNorm = (0, import_react.useMemo)(() => {
		if (selectedCityFilter.trim()) return normalizeCityText(selectedCityFilter);
		if (addressMode === "GPS" && gpsDetectedCity) return normalizeCityText(gpsDetectedCity);
		const cityHint = extractCityFromAddressText(customEndereco, visibleLojas);
		if (cityHint) return normalizeCityText(cityHint);
		if (gpsDetectedCity) return normalizeCityText(gpsDetectedCity);
		if (myCliente?.cidade?.trim()) return normalizeCityText(myCliente.cidade);
		return "";
	}, [
		selectedCityFilter,
		addressMode,
		gpsDetectedCity,
		customEndereco,
		visibleLojas,
		myCliente?.cidade
	]);
	const activeRegionDisplayLabel = (0, import_react.useMemo)(() => {
		if (selectedCityFilter.trim()) return selectedCityFilter.trim();
		if (addressMode === "GPS" && gpsDetectedCity) return `${gpsDetectedCity} (GPS)`;
		const fromAddr = extractCityFromAddressText(customEndereco, visibleLojas);
		if (fromAddr) return fromAddr;
		if (gpsDetectedCity) return `${gpsDetectedCity} (GPS)`;
		if (myCliente?.cidade?.trim()) return myCliente.cidade.trim();
		return customEndereco || "sua região atual";
	}, [
		selectedCityFilter,
		addressMode,
		gpsDetectedCity,
		customEndereco,
		visibleLojas,
		myCliente?.cidade
	]);
	const currentOriginRouteKey = (0, import_react.useMemo)(() => {
		if (!isValidRouteCoord(destinoCoords.lat, destinoCoords.lng)) return "";
		return `${Number(destinoCoords.lat).toFixed(4)},${Number(destinoCoords.lng).toFixed(4)}`;
	}, [destinoCoords.lat, destinoCoords.lng]);
	const storesRouteCoordSignature = (0, import_react.useMemo)(() => {
		return visibleLojas.map((l) => `${l.id}:${Number(l.lat || 0).toFixed(5)},${Number(l.lng || 0).toFixed(5)}`).sort().join("|");
	}, [visibleLojas]);
	(0, import_react.useEffect)(() => {
		if (!currentOriginRouteKey || visibleLojas.length === 0) {
			setStoreRouteDistances({});
			setStoreRouteErrors({});
			setStoreRoutesLoading(false);
			setStoreRouteOriginKey(currentOriginRouteKey);
			return;
		}
		const origin = {
			lat: Number(destinoCoords.lat),
			lng: Number(destinoCoords.lng)
		};
		const cachedImmediate = {};
		const pendingStores = [];
		const immediateErrors = {};
		for (const l of visibleLojas) {
			if (!isValidRouteCoord(l.lat, l.lng)) {
				immediateErrors[l.id] = "Loja sem localização válida no mapa.";
				continue;
			}
			const cached = getCachedStoreRouteDistance(origin, {
				lat: Number(l.lat),
				lng: Number(l.lng)
			});
			if (cached) cachedImmediate[l.id] = cached;
			else pendingStores.push({
				id: l.id,
				lat: Number(l.lat),
				lng: Number(l.lng)
			});
		}
		setStoreRouteDistances(cachedImmediate);
		setStoreRouteErrors(immediateErrors);
		setStoreRouteOriginKey(currentOriginRouteKey);
		if (pendingStores.length === 0) {
			setStoreRoutesLoading(false);
			return;
		}
		const controller = new AbortController();
		let cancelled = false;
		setStoreRoutesLoading(true);
		fetchStoreRouteDistances(origin, pendingStores, controller.signal).then((res) => {
			if (cancelled) return;
			setStoreRouteDistances((prev) => ({
				...prev,
				...res.distances
			}));
			setStoreRouteErrors((prev) => ({
				...prev,
				...res.errors
			}));
		}).catch(() => {
			if (cancelled) return;
			const errMap = {};
			for (const s of pendingStores) errMap[s.id] = "Não foi possível calcular a rota rodoviária.";
			setStoreRouteErrors((prev) => ({
				...prev,
				...errMap
			}));
		}).finally(() => {
			if (!cancelled) setStoreRoutesLoading(false);
		});
		return () => {
			cancelled = true;
			controller.abort();
		};
	}, [currentOriginRouteKey, storesRouteCoordSignature]);
	const activeRouteDistancesForOrigin = (0, import_react.useMemo)(() => {
		if (storeRouteOriginKey !== currentOriginRouteKey) return {};
		return storeRouteDistances;
	}, [
		storeRouteOriginKey,
		currentOriginRouteKey,
		storeRouteDistances
	]);
	const lojasComDistanciaSemCategoria = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		return visibleLojas.filter((l) => {
			if (!q) return true;
			return l.nome.toLowerCase().includes(q) || l.categoria.toLowerCase().includes(q) || l.cardapio.some((item) => item.nome.toLowerCase().includes(q) || item.descricao.toLowerCase().includes(q) || (item.categoriaCardapio || "").toLowerCase().includes(q));
		}).map((loja) => {
			const routeHit = activeRouteDistancesForOrigin[loja.id] ?? null;
			const routeError = storeRouteOriginKey === currentOriginRouteKey ? storeRouteErrors[loja.id] : void 0;
			const routeLoading = routeHit === null && !routeError && Boolean(currentOriginRouteKey) && (storeRoutesLoading || storeRouteOriginKey !== currentOriginRouteKey);
			return {
				loja,
				distKm: routeHit ? routeHit.distanceKm : null,
				routeLoading,
				routeError
			};
		}).sort((a, b) => {
			if (a.loja.ativa !== b.loja.ativa) return a.loja.ativa ? -1 : 1;
			const da = a.distKm ?? Number.POSITIVE_INFINITY;
			const db = b.distKm ?? Number.POSITIVE_INFINITY;
			if (da !== db) return da - db;
			return a.loja.id - b.loja.id;
		});
	}, [
		visibleLojas,
		search,
		activeRouteDistancesForOrigin,
		storeRouteOriginKey,
		currentOriginRouteKey,
		storeRouteErrors,
		storeRoutesLoading
	]);
	const matchesUserRegion = (0, import_react.useCallback)((item) => {
		const storeCityRaw = (item.loja.cidade || "").trim();
		const selectedCityRaw = selectedCityFilter.trim();
		if (selectedCityRaw) {
			if (!storeCityRaw) return false;
			return areSameCity(storeCityRaw, selectedCityRaw);
		}
		if (activeAddressCityNorm && storeCityRaw) {
			if (!areSameCity(storeCityRaw, activeAddressCityNorm)) return false;
		}
		if (item.distKm === null) return true;
		const storeMaxKm = getEffectiveLojaCoverageKm(item.loja, platformRules, clientMaxRadiusKm);
		return item.distKm <= storeMaxKm;
	}, [
		selectedCityFilter,
		activeAddressCityNorm,
		clientMaxRadiusKm,
		platformRules
	]);
	const lojasBaseDentroRaio = (0, import_react.useMemo)(() => {
		if (isGuestMode) return lojasComDistanciaSemCategoria;
		return lojasComDistanciaSemCategoria.filter(matchesUserRegion);
	}, [
		isGuestMode,
		lojasComDistanciaSemCategoria,
		matchesUserRegion
	]);
	const lojasComDistancia = (0, import_react.useMemo)(() => {
		return lojasComDistanciaSemCategoria.filter(({ loja: l }) => {
			return selectedCategory === "Todas" || l.categoria === selectedCategory;
		});
	}, [lojasComDistanciaSemCategoria, selectedCategory]);
	const lojasDentroRaio = (0, import_react.useMemo)(() => {
		if (isGuestMode) return lojasComDistancia;
		return lojasComDistancia.filter(matchesUserRegion);
	}, [
		isGuestMode,
		lojasComDistancia,
		matchesUserRegion
	]);
	const lojasForaRaioCount = (0, import_react.useMemo)(() => lojasComDistancia.filter((item) => {
		if (item.distKm === null) return false;
		const storeMaxKm = getEffectiveLojaCoverageKm(item.loja, platformRules, clientMaxRadiusKm);
		return item.distKm > storeMaxKm;
	}).length, [
		lojasComDistancia,
		clientMaxRadiusKm,
		platformRules
	]);
	const currentLoja = (0, import_react.useMemo)(() => {
		if (lojasBaseDentroRaio.length === 0) return null;
		if (selectedLoja) {
			const match = lojasBaseDentroRaio.find((item) => item.loja.id === selectedLoja.id);
			if (match) return match.loja;
		}
		return lojasBaseDentroRaio[0]?.loja ?? null;
	}, [lojasBaseDentroRaio, selectedLoja]);
	const currentLojaDistKm = (0, import_react.useMemo)(() => {
		if (!currentLoja) return null;
		const hit = activeRouteDistancesForOrigin[currentLoja.id];
		return hit ? hit.distanceKm : null;
	}, [currentLoja, activeRouteDistancesForOrigin]);
	const currentLojaRouteError = (0, import_react.useMemo)(() => {
		if (!currentLoja || storeRouteOriginKey !== currentOriginRouteKey) return void 0;
		return storeRouteErrors[currentLoja.id];
	}, [
		currentLoja,
		storeRouteOriginKey,
		currentOriginRouteKey,
		storeRouteErrors
	]);
	const currentLojaRouteLoading = (0, import_react.useMemo)(() => {
		if (!currentLoja || tipoEntrega === "RETIRADA") return false;
		if (currentLojaDistKm !== null) return false;
		if (currentLojaRouteError) return false;
		return Boolean(currentOriginRouteKey);
	}, [
		currentLoja,
		tipoEntrega,
		currentLojaDistKm,
		currentLojaRouteError,
		currentOriginRouteKey
	]);
	const getStoreFreightInfo = (0, import_react.useCallback)((targetLoja, options) => {
		const tipo = options?.tipo ?? "ENTREGA";
		if (tipo === "RETIRADA" || Boolean(targetLoja?.somenteRetirada) || !targetLoja) return calculateCustomerStoreFreight({
			loja: targetLoja,
			distanciaKm: 0,
			rules: deliveryRules,
			platformRules,
			tipoEntrega: tipo,
			subtotal: options?.subtotal ?? 0
		});
		const routeEntry = activeRouteDistancesForOrigin[targetLoja.id] ?? null;
		const resolvedDist = options?.distKm !== void 0 && options?.distKm !== null && Number.isFinite(options.distKm) ? options.distKm : routeEntry ? routeEntry.distanceKm : null;
		if (resolvedDist === null) {
			const hasErr = Boolean(storeRouteOriginKey === currentOriginRouteKey && storeRouteErrors[targetLoja.id]);
			return {
				valorFrete: 0,
				isGratis: false,
				isRetirada: false,
				foraAreaEntrega: false,
				distanciaKm: 0,
				freteGratisAcimaDe: null,
				freteGratisAcimaLabel: null,
				labelCurta: hasErr ? "Rota indisponível" : "Calculando frete...",
				labelLinha: hasErr ? "Rota indisponível" : "Calculando frete...",
				isCalculating: !hasErr,
				routeUnavailable: hasErr
			};
		}
		return calculateCustomerStoreFreight({
			loja: targetLoja,
			distanciaKm: resolvedDist,
			rules: deliveryRules,
			platformRules,
			tipoEntrega: tipo,
			subtotal: options?.subtotal ?? 0
		});
	}, [
		activeRouteDistancesForOrigin,
		storeRouteOriginKey,
		currentOriginRouteKey,
		storeRouteErrors,
		deliveryRules,
		platformRules
	]);
	const cartKey = (0, import_react.useMemo)(() => JSON.stringify(cartEntries), [cartEntries]);
	(0, import_react.useEffect)(() => {
		if (!currentLoja) {
			setServerQuote(null);
			return;
		}
		if (tipoEntrega === "ENTREGA" && currentLojaDistKm === null) {
			setServerQuote(null);
			setQuoteLoading(currentLojaRouteLoading);
			setQuoteError(currentLojaRouteError ?? null);
			return;
		}
		let cancelled = false;
		setQuoteLoading(true);
		setQuoteError(null);
		const payloadItems = cartEntries.map((c) => ({
			id: c.item.id,
			nome: c.item.nome,
			qtd: c.qtd,
			preco: c.precoUnitario,
			montagemEscolha: c.montagemEscolha,
			opcoesIds: c.opcoesIds
		}));
		onCalculatePedido({
			lojaId: currentLoja.id,
			clienteId: activeCliente?.id ?? null,
			destinoLat: destinoCoords.lat,
			destinoLng: destinoCoords.lng,
			itens: payloadItems,
			tipoEntrega,
			cupomCodigo: appliedCupom,
			usarCreditos,
			estradaDeChao: estradaDeChaoDraft
		}).then((quote) => {
			if (!cancelled) setServerQuote(quote);
		}).catch((err) => {
			if (!cancelled) setQuoteError(err instanceof Error ? err.message : "Erro ao calcular valores no servidor.");
		}).finally(() => {
			if (!cancelled) setQuoteLoading(false);
		});
		return () => {
			cancelled = true;
		};
	}, [
		currentLoja?.id,
		currentLojaDistKm,
		currentLojaRouteLoading,
		currentLojaRouteError,
		cartKey,
		destinoCoords.lat,
		destinoCoords.lng,
		tipoEntrega,
		appliedCupom,
		usarCreditos,
		activeCliente?.id,
		activeCliente?.estradaDeChao,
		activeCliente?.cidadeCapital,
		estradaDeChaoDraft,
		platformRules.chovendoAgora,
		quoteCheckTick,
		onCalculatePedido
	]);
	(0, import_react.useEffect)(() => {
		if (activeMenuScreen !== "enderecos" || !estradaDeChaoDraft) {
			setAddressWeatherCheck(null);
			return;
		}
		let cancelled = false;
		setAddressWeatherCheck({
			loading: true,
			heavyRain: false,
			summary: "Consultando previsão do tempo (Open-Meteo)..."
		});
		apiFetch(`/api/clima?lat=${encodeURIComponent(String(clientGpsCoords.lat))}&lng=${encodeURIComponent(String(clientGpsCoords.lng))}`).then((res) => {
			if (!cancelled) setAddressWeatherCheck({
				loading: false,
				heavyRain: Boolean(res?.heavyRain) || platformRules.chovendoAgora,
				summary: res?.summary || "Sem previsão de chuva forte nas próximas 2 horas."
			});
		}).catch(() => {
			if (!cancelled) setAddressWeatherCheck(null);
		});
		return () => {
			cancelled = true;
		};
	}, [
		activeMenuScreen,
		estradaDeChaoDraft,
		clientGpsCoords.lat,
		clientGpsCoords.lng,
		platformRules.chovendoAgora,
		apiFetch
	]);
	const localAvailableDrivers = (0, import_react.useMemo)(() => getAvailableDriversForStore(currentLoja ?? void 0, data.entregadores, [], platformRules, currentLojaDistKm), [
		currentLoja,
		data.entregadores,
		platformRules,
		currentLojaDistKm
	]);
	const availableDriversCount = serverQuote ? serverQuote.entregadoresDisponiveis : localAvailableDrivers.length;
	const noDriversAvailable = Boolean(currentLoja && !currentLoja.usaEntregadorProprio && !isAguaEGasCategory(currentLoja.categoria) && availableDriversCount === 0);
	const localWeightEval = (0, import_react.useMemo)(() => evaluateOrderWeightRules({
		loja: currentLoja,
		itens: cartEntries.map((c) => ({
			qtd: c.qtd,
			pesoKg: c.pesoUnitarioKg
		})),
		tipoEntrega,
		maxAppSupermarketKg: platformRules.limitePesoSupermercadoKg,
		restrictedCategories: platformRules.categoriasLimitePeso
	}), [
		currentLoja,
		cartEntries,
		tipoEntrega,
		platformRules
	]);
	const pesoTotalKg = serverQuote?.pesoTotalKg ?? localWeightEval.pesoTotalKg;
	const pesoLimiteKg = serverQuote?.pesoLimiteKg !== void 0 ? serverQuote.pesoLimiteKg : localWeightEval.limitePesoKg;
	const pesoExcedido = serverQuote?.pesoExcedido ?? localWeightEval.pesoExcedido;
	serverQuote?.pesoModo ?? localWeightEval.modoPeso;
	const pesoMensagem = serverQuote?.pesoMensagem ?? localWeightEval.mensagem;
	const localCartSubtotal = (0, import_react.useMemo)(() => Math.round(cartEntries.reduce((acc, entry) => acc + entry.precoUnitario * entry.qtd, 0) * 100) / 100, [cartEntries]);
	const localCurrentLojaFreight = (0, import_react.useMemo)(() => getStoreFreightInfo(currentLoja, {
		distKm: currentLojaDistKm,
		tipo: tipoEntrega,
		subtotal: localCartSubtotal
	}), [
		getStoreFreightInfo,
		currentLoja,
		currentLojaDistKm,
		tipoEntrega,
		localCartSubtotal
	]);
	const serverQuoteMatchesCurrent = Boolean(serverQuote && serverQuote.tipoEntrega === tipoEntrega);
	const subtotal = serverQuoteMatchesCurrent && (serverQuote?.subtotal ?? 0) > 0 ? serverQuote.subtotal : localCartSubtotal;
	const taxaEntrega = tipoEntrega === "RETIRADA" ? 0 : serverQuoteMatchesCurrent && serverQuote ? serverQuote.taxaEntrega : localCurrentLojaFreight.valorFrete;
	const descontoCupom = serverQuoteMatchesCurrent ? serverQuote?.descontoCupom ?? 0 : 0;
	cartEntries.length === 0 || Math.max(0, Math.round((subtotal + taxaEntrega - descontoCupom) * 100) / 100);
	serverQuote?.creditoAplicado;
	serverQuote?.valorPagarFinal;
	const isCurrentFreteCalculating = tipoEntrega === "ENTREGA" && (currentLojaRouteLoading || Boolean(localCurrentLojaFreight.isCalculating) || quoteLoading && !serverQuoteMatchesCurrent);
	const distanciaKm = serverQuoteMatchesCurrent && serverQuote && serverQuote.distanciaKm > 0 ? serverQuote.distanciaKm : currentLojaDistKm ?? 0;
	const currentLojaMaxRadiusKm = (0, import_react.useMemo)(() => getEffectiveLojaCoverageKm(currentLoja, platformRules, clientMaxRadiusKm), [
		currentLoja,
		platformRules,
		clientMaxRadiusKm
	]);
	const foraAreaEntrega = !isCurrentFreteCalculating && (Boolean(serverQuote?.foraAreaEntrega) || localCurrentLojaFreight.foraAreaEntrega || tipoEntrega === "ENTREGA" && currentLojaDistKm !== null && distanciaKm > currentLojaMaxRadiusKm);
	const bloqueadoClimaEstradaChao = tipoEntrega === "ENTREGA" && estradaDeChaoDraft && (Boolean(serverQuote?.bloqueadoClimaEstradaChao) || platformRules.chovendoAgora);
	(0, import_react.useEffect)(() => {
		try {
			const raw = window.localStorage.getItem(getSavedCardsStorageKey(activeCliente?.id));
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) {
					setSavedCards(parsed);
					setSelectedCardId((prev) => prev && parsed.some((c) => c.id === prev) ? prev : parsed[0]?.id ?? null);
					return;
				}
			}
		} catch {}
		setSavedCards([]);
		setSelectedCardId(null);
	}, [activeCliente?.id]);
	const persistSavedCards = (cards) => {
		setSavedCards(cards);
		try {
			window.localStorage.setItem(getSavedCardsStorageKey(activeCliente?.id), JSON.stringify(cards));
		} catch {}
	};
	const handleSaveNewCard = (e) => {
		e.preventDefault();
		const digits = cardForm.numero.replace(/\D/g, "");
		const holder = cardForm.nome.trim();
		const expiry = cardForm.validade.trim();
		const cvvDigits = cardForm.cvv.replace(/\D/g, "");
		const apelido = cardForm.apelido.trim();
		if (digits.length < 13 || digits.length > 16) {
			setCardFormError("Informe um número de cartão válido (13 a 16 dígitos).");
			return;
		}
		if (holder.length < 3) {
			setCardFormError("Informe o nome impresso no cartão.");
			return;
		}
		if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
			setCardFormError("Informe a validade no formato MM/AA.");
			return;
		}
		if (cvvDigits.length < 3 || cvvDigits.length > 4) {
			setCardFormError("Informe o CVV com 3 ou 4 dígitos.");
			return;
		}
		const brand = detectCardBrand(digits);
		const last4 = digits.slice(-4);
		const newCard = {
			id: `card_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
			brand,
			last4,
			apelido,
			holderName: holder,
			expiry
		};
		const nextCards = [newCard, ...savedCards];
		persistSavedCards(nextCards);
		setSelectedCardId(newCard.id);
		setCardForm({
			numero: "",
			nome: "",
			validade: "",
			cvv: "",
			apelido: ""
		});
		setCardFormError(null);
		setShowAddCardForm(false);
	};
	const handleRemoveSavedCard = (cardId) => {
		const nextCards = savedCards.filter((c) => c.id !== cardId);
		persistSavedCards(nextCards);
		if (selectedCardId === cardId) setSelectedCardId(nextCards[0]?.id ?? null);
	};
	const selectedCard = (0, import_react.useMemo)(() => savedCards.find((c) => c.id === selectedCardId) ?? savedCards[0] ?? null, [savedCards, selectedCardId]);
	const cartItemCount = (0, import_react.useMemo)(() => cartEntries.reduce((acc, entry) => acc + entry.qtd, 0), [cartEntries]);
	const detectedCityLabel = (0, import_react.useMemo)(() => {
		const fromAddr = extractCityFromAddressText(customEndereco || activeCliente?.enderecoPadrao || "", visibleLojas);
		if (fromAddr) return fromAddr;
		const nearestStoreCity = lojasBaseDentroRaio[0]?.loja?.cidade?.trim();
		if (nearestStoreCity) return nearestStoreCity;
		if (activeCliente?.cidade?.trim()) return activeCliente.cidade.trim();
		return "Alegre";
	}, [
		customEndereco,
		activeCliente?.enderecoPadrao,
		activeCliente?.cidade,
		visibleLojas,
		lojasBaseDentroRaio
	]);
	const subtotalEfetivo = subtotal;
	const totalExibidoCheckout = cartEntries.length === 0 ? 0 : Math.max(0, Math.round((subtotalEfetivo + taxaEntrega - descontoCupom) * 100) / 100);
	const creditoAplicadoEfetivo = usarCreditos && clienteSaldoCreditos > 0 ? fromCents(Math.min(toCents(clienteSaldoCreditos), toCents(totalExibidoCheckout))) : 0;
	const valorRestantePagar = fromCents(Math.max(0, toCents(totalExibidoCheckout) - toCents(creditoAplicadoEfetivo)));
	const saldoRestanteAposPedido = fromCents(Math.max(0, toCents(clienteSaldoCreditos) - toCents(creditoAplicadoEfetivo)));
	const cardChargeBase = usarCreditos ? valorRestantePagar : totalExibidoCheckout;
	const maxCardInstallments = (0, import_react.useMemo)(() => getMaxCardInstallmentsForAmount(cardChargeBase, platformRules.valorMinParcelamentoCartao), [cardChargeBase, platformRules.valorMinParcelamentoCartao]);
	(0, import_react.useEffect)(() => {
		if (cardMode === "DEBITO" && parcelasCartao !== 1) {
			setParcelasCartao(1);
			return;
		}
		if (parcelasCartao > maxCardInstallments) setParcelasCartao(maxCardInstallments);
	}, [
		cardMode,
		parcelasCartao,
		maxCardInstallments
	]);
	const cardInstallmentOptions = (0, import_react.useMemo)(() => CARD_INSTALLMENT_RATES.filter((item) => item.parcelas <= maxCardInstallments).map((item) => computeCardInstallmentDetails(cardChargeBase, item.parcelas, platformRules.valorMinParcelamentoCartao)), [
		cardChargeBase,
		maxCardInstallments,
		platformRules.valorMinParcelamentoCartao
	]);
	const selectedCardInstallment = (0, import_react.useMemo)(() => {
		if (formaPagamento !== "CARTAO" || cardMode === "DEBITO") return computeCardInstallmentDetails(cardChargeBase, 1, platformRules.valorMinParcelamentoCartao);
		return computeCardInstallmentDetails(cardChargeBase, parcelasCartao, platformRules.valorMinParcelamentoCartao);
	}, [
		formaPagamento,
		cardMode,
		cardChargeBase,
		parcelasCartao,
		platformRules.valorMinParcelamentoCartao
	]);
	const bagDisplayTotal = cartItemCount === 0 ? 0 : totalExibidoCheckout;
	(0, import_react.useEffect)(() => {
		onCartSummaryChange?.({
			itemCount: cartItemCount,
			total: bagDisplayTotal
		});
	}, [
		cartItemCount,
		bagDisplayTotal,
		onCartSummaryChange
	]);
	const handleRemoveCartEntry = (cartKeyToRemove) => {
		setCartEntries((prev) => prev.filter((c) => c.cartKey !== cartKeyToRemove));
	};
	const handleGoToPaymentFromBag = () => {
		setBagModalOpen(false);
		setActiveMenuScreen("none");
		setPromoPageCategory(null);
		setSelectedProductModal(null);
		setViewMode("cardapio");
		if (currentLoja) setStoreMenuOpen(true);
		window.setTimeout(() => {
			document.getElementById("cliente-checkout-panel")?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}, 90);
	};
	const handleAddItemFromStore = (loja, item, goToCheckout = false, options) => {
		if (isGuestMode) {
			setSelectedProductModal(null);
			setPromoPageCategory(null);
			onRequireLogin?.();
			return;
		}
		const qtyToAdd = Math.max(1, Math.floor(Number(options?.qty ?? 1) || 1));
		const itemKey = String(item.id || `${loja.id}:${item.nome}`);
		const isDifferentStore = Boolean(currentLoja && currentLoja.id !== loja.id);
		setSelectedLoja(loja);
		setViewMode("cardapio");
		setPromoPageCategory(null);
		setSelectedProductModal(null);
		if (item.modoMontagem === "CLIENTE_MONTA" && Array.isArray(item.opcoesMontagem) && item.opcoesMontagem.length > 0) {
			if (isDifferentStore) setCartEntries([]);
			setStoreMenuOpen(true);
			setCustomizingItem(item);
			setSelectedOptionIds([]);
			setCustomObs("");
			return;
		}
		setCartEntries((prev) => {
			const base = isDifferentStore ? [] : prev;
			if (base.find((c) => c.cartKey === itemKey)) return base.map((c) => c.cartKey === itemKey ? {
				...c,
				qtd: c.qtd + qtyToAdd
			} : c);
			return [...base, {
				cartKey: itemKey,
				item,
				qtd: qtyToAdd,
				precoUnitario: Number(item.preco) || 0,
				pesoUnitarioKg: Number(item.pesoKg ?? 0) || 0
			}];
		});
		onNotify?.("ok", qtyToAdd > 1 ? `${qtyToAdd}x "${item.nome}" adicionados à sua sacola!` : `"${item.nome}" adicionado à sua sacola!`);
		if (goToCheckout) {
			setBagModalOpen(false);
			setStoreMenuOpen(true);
			window.setTimeout(() => {
				document.getElementById("cliente-checkout-panel")?.scrollIntoView({
					behavior: "smooth",
					block: "start"
				});
			}, 100);
		} else if (options?.openBag) setBagModalOpen(true);
	};
	const promoCatalogItems = (0, import_react.useMemo)(() => {
		const sourceStores = lojasBaseDentroRaio.map((x) => x.loja);
		const list = [];
		for (const loja of sourceStores) {
			const menu = Array.isArray(loja.cardapio) ? loja.cardapio : [];
			for (const item of menu) {
				const precoNovo = Number(item.preco) || 0;
				if (precoNovo <= 0) continue;
				const text = `${loja.categoria || ""} ${loja.nome || ""} ${item.nome || ""} ${item.descricao || ""}`.toLowerCase();
				const bucket = /pizza|marmita|prato|almoço|almoco|jantar|doce|bolo|açaí|acai|sorvete|sobremesa|pudim|torta|brownie|churros|mercado|supermercado|bebida/.test(text) ? "PIZZAS_MARMITAS_DOCES" : "COMBOS_LANCHES";
				const precoAntigo = Math.round(precoNovo * 1.18 * 100) / 100;
				list.push({
					loja,
					item,
					precoAntigo,
					precoNovo,
					bucket
				});
			}
		}
		return list;
	}, [lojasBaseDentroRaio]);
	const visiblePromoItems = (0, import_react.useMemo)(() => {
		if (!promoPageCategory) return [];
		if (promoPageCategory === "TODAS") return promoCatalogItems;
		const filtered = promoCatalogItems.filter((entry) => entry.bucket === promoPageCategory);
		return filtered.length > 0 ? filtered : promoCatalogItems;
	}, [promoPageCategory, promoCatalogItems]);
	const featuredProducts = (0, import_react.useMemo)(() => promoCatalogItems.slice(0, 8), [promoCatalogItems]);
	const loadMpPublicConfig = (0, import_react.useCallback)(async () => {
		try {
			const cfg = await apiFetch("/api/mercadopago/public-config");
			setMpPublicConfig(cfg);
			return cfg;
		} catch {
			return null;
		}
	}, [apiFetch]);
	(0, import_react.useEffect)(() => {
		loadMpPublicConfig();
	}, [loadMpPublicConfig]);
	(0, import_react.useEffect)(() => {
		if (orderPaymentModal || addBalanceOpen) loadMpPublicConfig();
	}, [
		orderPaymentModal?.pedidoId,
		addBalanceOpen,
		loadMpPublicConfig
	]);
	const handleCopyPixCode = async (text) => {
		try {
			await navigator.clipboard.writeText(text);
		} catch {}
		setCopiedCode(true);
		window.setTimeout(() => setCopiedCode(false), 2200);
	};
	const generateOrderPix = (0, import_react.useCallback)(async (pedidoId) => {
		setOrderPaymentModal((prev) => prev && prev.pedidoId === pedidoId ? {
			...prev,
			tab: "PIX",
			loading: true,
			error: null
		} : prev);
		try {
			const res = await apiFetch(`/api/pedidos/${pedidoId}/pagamento/pix`, {
				method: "POST",
				body: JSON.stringify({})
			});
			const isOrderCancelledOrClosed = res.pedido.status === "CANCELADO" || res.pedido.status === "DEVOLVIDO" || res.pedido.status === "NAO_DEVOLVIDO";
			const isApproved = !isOrderCancelledOrClosed && (res.payment?.status === "APROVADO" || Boolean(res.pedido.pixConfirmado) || res.pedido.status !== "AGUARDANDO_CONFIRMACAO");
			setOrderPaymentModal((prev) => prev && prev.pedidoId === pedidoId ? {
				...prev,
				tab: "PIX",
				valor: res.payment?.valor || prev.valor,
				payment: res.payment,
				loading: false,
				approved: isApproved,
				error: isOrderCancelledOrClosed ? "Este pedido foi cancelado." : res.payment?.status === "RECUSADO" || res.payment?.status === "CANCELADO" ? res.payment.rejectionMessage || "Pagamento recusado ou expirado. Gere um novo PIX." : null
			} : prev);
			if (isApproved) {
				await onRefresh();
				onNotify?.("ok", "Pagamento Aprovado! Seu pedido foi enviado para a loja.");
			}
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Não foi possível gerar o código PIX agora.";
			setOrderPaymentModal((prev) => prev && prev.pedidoId === pedidoId ? {
				...prev,
				loading: false,
				error: msg
			} : prev);
		}
	}, [
		apiFetch,
		onNotify,
		onRefresh
	]);
	const syncOrderPaymentStatus = (0, import_react.useCallback)(async (pedidoId, manual = false) => {
		if (manual) setOrderPaymentModal((prev) => prev && prev.pedidoId === pedidoId ? {
			...prev,
			loading: true,
			error: null
		} : prev);
		try {
			const res = await apiFetch(`/api/pedidos/${pedidoId}/pagamento/status`, { method: "GET" });
			const isOrderCancelledOrClosed = res.pedido.status === "CANCELADO" || res.pedido.status === "DEVOLVIDO" || res.pedido.status === "NAO_DEVOLVIDO";
			const isApproved = !isOrderCancelledOrClosed && (res.payment?.status === "APROVADO" || Boolean(res.pedido.pixConfirmado) || res.pedido.status !== "AGUARDANDO_CONFIRMACAO");
			if (isOrderCancelledOrClosed) {
				setOrderPaymentModal((prev) => prev && prev.pedidoId === pedidoId ? {
					...prev,
					payment: res.payment ?? prev.payment,
					loading: false,
					approved: false,
					error: "Este pedido foi cancelado."
				} : prev);
				await onRefresh();
				return;
			}
			if (isApproved) {
				setOrderPaymentModal((prev) => prev && prev.pedidoId === pedidoId ? {
					...prev,
					payment: res.payment ?? prev.payment,
					loading: false,
					approved: true,
					error: null
				} : prev);
				await onRefresh();
				onNotify?.("ok", "Pagamento Aprovado! Seu pedido foi enviado para a loja.");
				return;
			}
			if (res.payment && (res.payment.status === "RECUSADO" || res.payment.status === "CANCELADO")) {
				setOrderPaymentModal((prev) => prev && prev.pedidoId === pedidoId ? {
					...prev,
					payment: res.payment,
					loading: false,
					error: res.payment?.rejectionMessage || "Pagamento recusado. Tente novamente com outro cartão ou PIX."
				} : prev);
				return;
			}
			setOrderPaymentModal((prev) => prev && prev.pedidoId === pedidoId ? {
				...prev,
				payment: res.payment ?? prev.payment,
				loading: false,
				error: manual ? "Aguardando confirmação do pagamento. Assim que for concluído, o pedido é aprovado automaticamente." : prev.error
			} : prev);
		} catch (err) {
			if (manual) setOrderPaymentModal((prev) => prev && prev.pedidoId === pedidoId ? {
				...prev,
				loading: false,
				error: err instanceof Error ? err.message : "Não foi possível verificar o status do pagamento."
			} : prev);
		}
	}, [
		apiFetch,
		onNotify,
		onRefresh
	]);
	(0, import_react.useEffect)(() => {
		if (!orderPaymentModal || orderPaymentModal.approved || !orderPaymentModal.payment || orderPaymentModal.payment.status !== "PENDENTE") return;
		const targetId = orderPaymentModal.pedidoId;
		const timer = window.setInterval(() => {
			syncOrderPaymentStatus(targetId, false);
		}, 3500);
		return () => window.clearInterval(timer);
	}, [orderPaymentModal, syncOrderPaymentStatus]);
	const openOrderPaymentModalForOrder = (0, import_react.useCallback)(async (pedido, preferredTab) => {
		const lojaObj = data.lojas.find((item) => item.id === pedido.lojaId);
		const restante = Math.max(0, Number(pedido.valorTotal) - Number(pedido.creditoUsado || 0));
		const tab = preferredTab ?? (pedido.formaPagamento === "CARTAO" ? "CARTAO" : "PIX");
		setOrderCardForm({
			numero: "",
			nome: activeCliente?.nome?.toUpperCase() || "",
			validade: "",
			cvv: "",
			cpf: activeCliente?.cpf ? maskCpf(activeCliente.cpf) : ""
		});
		const valorModal = restante > 0 ? restante : Number(pedido.valorTotal);
		const maxModalParcelas = getMaxCardInstallmentsForAmount(valorModal, platformRules.valorMinParcelamentoCartao);
		setOrderPaymentModal({
			pedidoId: pedido.id,
			lojaNome: lojaObj?.nome || `Loja #${pedido.lojaId}`,
			valor: valorModal,
			tab,
			cardMode: "CREDITO",
			parcelas: Math.max(1, Math.min(maxModalParcelas, Number(pedido.parcelasCartao || 1))),
			payment: null,
			loading: true,
			approved: false,
			error: null
		});
		try {
			const res = await apiFetch(`/api/pedidos/${pedido.id}/pagamento/status`, { method: "GET" });
			const isOrderCancelledOrClosed = res.pedido.status === "CANCELADO" || res.pedido.status === "DEVOLVIDO" || res.pedido.status === "NAO_DEVOLVIDO";
			const isApproved = !isOrderCancelledOrClosed && (res.payment?.status === "APROVADO" || Boolean(res.pedido.pixConfirmado) || res.pedido.status !== "AGUARDANDO_CONFIRMACAO");
			if (isOrderCancelledOrClosed) {
				setOrderPaymentModal((prev) => prev && prev.pedidoId === pedido.id ? {
					...prev,
					payment: res.payment,
					loading: false,
					approved: false,
					error: "Este pedido foi cancelado."
				} : prev);
				return;
			}
			if (isApproved) {
				setOrderPaymentModal((prev) => prev && prev.pedidoId === pedido.id ? {
					...prev,
					payment: res.payment,
					loading: false,
					approved: true,
					error: null
				} : prev);
				await onRefresh();
				return;
			}
			if (tab === "PIX" && (!res.payment || res.payment.metodo !== "PIX" || res.payment.status !== "PENDENTE" || !res.payment.qrCode)) {
				await generateOrderPix(pedido.id);
				return;
			}
			setOrderPaymentModal((prev) => prev && prev.pedidoId === pedido.id ? {
				...prev,
				payment: res.payment,
				loading: false,
				error: res.payment && (res.payment.status === "RECUSADO" || res.payment.status === "CANCELADO") ? res.payment.rejectionMessage || "Pagamento recusado. Tente novamente." : null
			} : prev);
		} catch {
			if (tab === "PIX") await generateOrderPix(pedido.id);
			else setOrderPaymentModal((prev) => prev && prev.pedidoId === pedido.id ? {
				...prev,
				loading: false
			} : prev);
		}
	}, [
		activeCliente,
		apiFetch,
		data.lojas,
		generateOrderPix,
		onRefresh
	]);
	const handleSubmitOrderCardPayment = async (e) => {
		e.preventDefault();
		if (!orderPaymentModal || !activeCliente) return;
		setOrderPaymentModal((prev) => prev ? {
			...prev,
			loading: true,
			error: null
		} : prev);
		try {
			const cfg = await loadMpPublicConfig() ?? mpPublicConfig;
			if (!cfg?.publicKey) throw new Error("Pagamento com cartão temporariamente indisponível. Tente novamente ou pague com PIX.");
			const cpfUsado = stripDocumentDigits(orderCardForm.cpf || activeCliente.cpf || "");
			const tokenized = await tokenizeCardWithMercadoPago({
				publicKey: cfg.publicKey,
				cardNumber: orderCardForm.numero,
				cardholderName: orderCardForm.nome,
				expiryMmYy: orderCardForm.validade,
				securityCode: orderCardForm.cvv,
				cpf: cpfUsado,
				cardMode: orderPaymentModal.cardMode
			});
			const res = await apiFetch(`/api/pedidos/${orderPaymentModal.pedidoId}/pagamento/cartao`, {
				method: "POST",
				body: JSON.stringify({
					cardToken: tokenized.cardToken,
					paymentMethodId: tokenized.paymentMethodId,
					issuerId: tokenized.issuerId,
					installments: orderPaymentModal.cardMode === "CREDITO" ? orderPaymentModal.parcelas : 1,
					payerCpf: cpfUsado
				})
			});
			setOrderCardForm((prev) => ({
				...prev,
				cvv: ""
			}));
			if (!(res.pedido.status === "CANCELADO" || res.pedido.status === "DEVOLVIDO" || res.pedido.status === "NAO_DEVOLVIDO") && (res.payment?.status === "APROVADO" || Boolean(res.pedido.pixConfirmado) || res.pedido.status !== "AGUARDANDO_CONFIRMACAO")) {
				setOrderPaymentModal((prev) => prev ? {
					...prev,
					payment: res.payment,
					loading: false,
					approved: true,
					error: null
				} : prev);
				await onRefresh();
				onNotify?.("ok", "Pagamento Aprovado! Seu pedido foi enviado para a loja.");
				return;
			}
			if (res.payment.status === "RECUSADO" || res.payment.status === "CANCELADO") {
				const msg = res.payment.rejectionMessage || "Pagamento recusado pelo emissor do cartão. Tente outro cartão ou pague com PIX.";
				setOrderPaymentModal((prev) => prev ? {
					...prev,
					payment: res.payment,
					loading: false,
					error: msg
				} : prev);
				onNotify?.("err", msg);
				return;
			}
			setOrderPaymentModal((prev) => prev ? {
				...prev,
				payment: res.payment,
				loading: false,
				error: null
			} : prev);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Pagamento recusado. Confira os dados do cartão e tente novamente.";
			setOrderCardForm((prev) => ({
				...prev,
				cvv: ""
			}));
			setOrderPaymentModal((prev) => prev ? {
				...prev,
				loading: false,
				error: msg
			} : prev);
			onNotify?.("err", msg);
		}
	};
	const handleSelectLoja = (loja) => {
		if (currentLoja && currentLoja.id !== loja.id) {
			setCartEntries([]);
			setAppliedCupom("");
			setCupomInput("");
		}
		setSelectedLoja(loja);
		setTipoEntrega("ENTREGA");
		setWaitingDriverNotice(false);
		setViewMode("cardapio");
		setStoreMenuOpen(true);
		window.setTimeout(() => {
			menuSectionRef.current?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}, 60);
	};
	const handleOpenAddMenuItem = (item) => {
		if (isGuestMode) {
			setSelectedProductModal(null);
			setPromoPageCategory(null);
			onRequireLogin?.();
			return;
		}
		if (item.modoMontagem === "CLIENTE_MONTA" && Array.isArray(item.opcoesMontagem) && item.opcoesMontagem.length > 0) {
			setCustomizingItem(item);
			setSelectedOptionIds([]);
			setCustomObs("");
			return;
		}
		setCartEntries((prev) => {
			if (prev.find((c) => c.cartKey === item.id)) return prev.map((c) => c.cartKey === item.id ? {
				...c,
				qtd: c.qtd + 1
			} : c);
			return [...prev, {
				cartKey: item.id,
				item,
				qtd: 1,
				precoUnitario: Number(item.preco) || 0,
				pesoUnitarioKg: Number(item.pesoKg ?? 0) || 0
			}];
		});
	};
	const handleConfirmCustomize = () => {
		if (isGuestMode) {
			setCustomizingItem(null);
			onRequireLogin?.();
			return;
		}
		if (!customizingItem) return;
		const opts = (customizingItem.opcoesMontagem ?? []).filter((o) => selectedOptionIds.includes(o.id));
		const extraPrice = opts.reduce((s, o) => s + (Number(o.precoAdicional) || 0), 0);
		const extraWeight = opts.reduce((s, o) => s + (Number(o.pesoKg) || 0), 0);
		const parts = [...opts.map((o) => o.nome), ...customObs.trim() ? [`Obs: ${customObs.trim()}`] : []];
		const escolha = parts.length > 0 ? parts.join(" + ") : "Montado padrão";
		const key = `${customizingItem.id}::${[...selectedOptionIds].sort().join(",")}::${customObs.trim()}`;
		setCartEntries((prev) => {
			if (prev.find((c) => c.cartKey === key)) return prev.map((c) => c.cartKey === key ? {
				...c,
				qtd: c.qtd + 1
			} : c);
			return [...prev, {
				cartKey: key,
				item: customizingItem,
				qtd: 1,
				montagemEscolha: escolha,
				opcoesIds: selectedOptionIds,
				precoUnitario: (Number(customizingItem.preco) || 0) + extraPrice,
				pesoUnitarioKg: (Number(customizingItem.pesoKg ?? 0) || 0) + extraWeight
			}];
		});
		setCustomizingItem(null);
		setSelectedOptionIds([]);
		setCustomObs("");
	};
	const handleChangeEntryQtd = (cartKeyToUpdate, delta) => {
		if (isGuestMode) {
			onRequireLogin?.();
			return;
		}
		setCartEntries((prev) => prev.map((c) => c.cartKey === cartKeyToUpdate ? {
			...c,
			qtd: Math.max(0, c.qtd + delta)
		} : c).filter((c) => c.qtd > 0));
	};
	const handleChangeBaseItemQtd = (itemId, delta) => {
		if (isGuestMode) {
			onRequireLogin?.();
			return;
		}
		if (delta > 0) {
			const menuItem = currentLoja?.cardapio.find((m) => m.id === itemId);
			if (menuItem) handleOpenAddMenuItem(menuItem);
			return;
		}
		setCartEntries((prev) => {
			const idx = prev.findIndex((c) => c.item.id === itemId);
			if (idx === -1) return prev;
			return prev.map((c, i) => i === idx ? {
				...c,
				qtd: Math.max(0, c.qtd - 1)
			} : c).filter((c) => c.qtd > 0);
		});
	};
	const handleProfileSave = async (e) => {
		e.preventDefault();
		setProfileError(null);
		if (!profileForm.nome.trim() || !profileForm.telefone.trim() || !profileForm.enderecoPadrao.trim()) {
			setProfileError("Preencha nome, e-mail, telefone e endereço.");
			return;
		}
		const emailClean = profileForm.email.trim().toLowerCase();
		if (!isValidEmail(emailClean)) {
			setProfileError("E-mail obrigatório e válido.");
			return;
		}
		const cpfDigits = stripDocumentDigits(profileForm.cpf);
		if (!cpfDigits || !isValidCpf(cpfDigits)) {
			setProfileError("CPF obrigatório para pedir. Informe um CPF válido no formato 000.000.000-00.");
			return;
		}
		if (data.clientes.some((c) => c.id !== myCliente?.id && stripDocumentDigits(c.cpf) === cpfDigits)) {
			setProfileError("Este CPF já está cadastrado");
			return;
		}
		const formattedCpf = maskCpf(cpfDigits);
		if (myCliente) {
			const updated = await onUpdateCliente(myCliente.id, {
				nome: profileForm.nome.trim(),
				telefone: profileForm.telefone.trim(),
				cpf: formattedCpf,
				email: emailClean,
				enderecoPadrao: profileForm.enderecoPadrao.trim(),
				lat: profilePinCoords.lat,
				lng: profilePinCoords.lng,
				estradaDeChao: Boolean(myCliente.estradaDeChao),
				cidadeCapital: false
			});
			if (updated) {
				setCustomEndereco(updated.enderecoPadrao);
				setProfileError(null);
				setActiveMenuScreen("none");
				if (!updated.emailVerificado) setPendingVerify({
					email: updated.email,
					tipo: "CLIENTE",
					targetId: updated.id,
					nome: updated.nome
				});
			}
		} else {
			const created = await onCreateCliente({
				nome: profileForm.nome.trim(),
				telefone: profileForm.telefone.trim(),
				cpf: formattedCpf,
				email: emailClean,
				enderecoPadrao: profileForm.enderecoPadrao.trim(),
				lat: profilePinCoords.lat,
				lng: profilePinCoords.lng,
				estradaDeChao: profileForm.estradaDeChao,
				cidadeCapital: false
			});
			if (created && created.id) {
				setSelectedClienteId(created.id);
				setCustomEndereco(created.enderecoPadrao);
				setEstradaDeChaoDraft(Boolean(created.estradaDeChao));
				setCidadeCapitalDraft(false);
				setQuoteCheckTick((t) => t + 1);
				setProfileError(null);
				setActiveMenuScreen("none");
				if (!created.emailVerificado) setPendingVerify({
					email: created.email,
					tipo: "CLIENTE",
					targetId: created.id,
					nome: created.nome
				});
			}
		}
	};
	(0, import_react.useEffect)(() => {
		try {
			const raw = window.localStorage.getItem(getLoyaltyStorageKey(activeCliente?.id));
			if (raw) {
				const parsed = JSON.parse(raw);
				setLoyaltyState({
					redeemedOrderIds: Array.isArray(parsed.redeemedOrderIds) ? parsed.redeemedOrderIds.filter((n) => typeof n === "number") : [],
					totalRedeemedReais: typeof parsed.totalRedeemedReais === "number" && Number.isFinite(parsed.totalRedeemedReais) ? Math.max(0, parsed.totalRedeemedReais) : 0,
					lastRedeemedAt: typeof parsed.lastRedeemedAt === "string" ? parsed.lastRedeemedAt : void 0
				});
				return;
			}
		} catch {}
		setLoyaltyState({
			redeemedOrderIds: [],
			totalRedeemedReais: 0
		});
	}, [activeCliente?.id]);
	const persistLoyaltyState = (next) => {
		setLoyaltyState(next);
		try {
			window.localStorage.setItem(getLoyaltyStorageKey(activeCliente?.id), JSON.stringify(next));
		} catch {}
	};
	const submitOrder = async (orderStatus) => {
		if (submittingOrder || submittingOrderRef.current) return;
		if (!currentLoja || cartEntries.length === 0) {
			onNotify?.("err", "Adicione pelo menos um item à sacola antes de finalizar.");
			return;
		}
		if (!currentLoja.ativa) {
			const msg = "Esta loja está fechada no momento.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (bloqueadoClimaEstradaChao) {
			const msg = serverQuote?.mensagemClima || HEAVY_RAIN_DIRT_ROAD_MSG;
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (pesoExcedido) {
			setCheckoutCpfError(pesoMensagem);
			onNotify?.("err", pesoMensagem);
			return;
		}
		if (tipoEntrega === "ENTREGA" && isCurrentFreteCalculating) {
			const msg = "Aguarde terminar o cálculo do frete pela rota real antes de finalizar.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (tipoEntrega === "ENTREGA" && currentLojaRouteError) {
			setCheckoutCpfError(currentLojaRouteError);
			onNotify?.("err", currentLojaRouteError);
			return;
		}
		if (tipoEntrega === "ENTREGA" && foraAreaEntrega) {
			const msg = `Fora da área de entrega (acima de ${currentLojaMaxRadiusKm} km).`;
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (tipoEntrega === "ENTREGA" && noDriversAvailable) {
			const msg = "Desculpe! Estamos tentando localizar um entregador para você. Você pode retirar seu pedido no local com FRETE GRÁTIS ou aguardar um pouco.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (formaPagamento === "DINHEIRO" && tipoEntrega !== "RETIRADA" && valorRestantePagar > 0) {
			const msg = "Pagamento em dinheiro disponível somente para retirada na loja.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (!activeCliente || !isValidCpf(activeCliente.cpf)) {
			const msg = "CPF obrigatório para pedir. Cadastre seu CPF em \"Meu Cadastro\".";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (!activeCliente.emailVerificado) {
			const msg = "Confirme o e-mail antes de finalizar o pedido.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			if (activeCliente.email) setPendingVerify({
				email: activeCliente.email,
				tipo: "CLIENTE",
				targetId: activeCliente.id,
				nome: activeCliente.nome
			});
			return;
		}
		const nome = activeCliente.nome || "Cliente BTMFood";
		const endereco = tipoEntrega === "RETIRADA" ? "Retirar no local" : customEndereco.trim() || activeCliente.enderecoPadrao || "";
		if (!endereco) {
			const msg = "Informe seu endereço de entrega antes de finalizar o pedido.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		const lojaNomeAtual = currentLoja.nome;
		const totalAtual = totalExibidoCheckout;
		const pagoIntegralComSaldo = usarCreditos && valorRestantePagar <= 0;
		const precisaPagarNoMercadoPago = !pagoIntegralComSaldo && (formaPagamento === "PIX" || formaPagamento === "CARTAO") && valorRestantePagar > 0;
		const cardModeSelecionado = cardMode;
		const parcelasSelecionadas = formaPagamento === "CARTAO" && cardMode === "CREDITO" ? Math.max(1, Math.min(maxCardInstallments, parcelasCartao)) : 1;
		const resolvedCustomerCity = selectedCityFilter.trim() || (addressMode === "GPS" ? (gpsDetectedCity || "").trim() : "") || extractCityFromAddressText(endereco, visibleLojas) || activeCliente.cidade?.trim() || "";
		const currentStoreCity = (currentLoja.cidade || "").trim();
		if (currentStoreCity && resolvedCustomerCity && !areSameCity(currentStoreCity, resolvedCustomerCity)) {
			onNotify?.("err", `Esta loja atende exclusivamente a cidade de ${currentStoreCity}. Pedidos de ${resolvedCustomerCity} não podem ser enviados para outra cidade.`);
			return;
		}
		submittingOrderRef.current = true;
		setSubmittingOrder(true);
		setCheckoutCpfError(null);
		if (!orderRequestIdRef.current) orderRequestIdRef.current = `req_${activeCliente.id}_${currentLoja.id}_${Date.now()}_${Math.floor(Math.random() * 9e3 + 1e3)}`;
		const currentClientRequestId = orderRequestIdRef.current;
		try {
			const createdPedido = await onCreatePedido({
				lojaId: currentLoja.id,
				clienteId: activeCliente.id,
				clienteNome: nome,
				enderecoEntrega: endereco,
				destinoLat: destinoCoords.lat,
				destinoLng: destinoCoords.lng,
				itens: cartEntries.map((c) => ({
					id: c.item.id,
					nome: c.item.nome,
					qtd: c.qtd,
					preco: c.precoUnitario,
					montagemEscolha: c.montagemEscolha,
					opcoesIds: c.opcoesIds
				})),
				formaPagamento,
				parcelasCartao: parcelasSelecionadas,
				tipoEntrega,
				cupomCodigo: appliedCupom,
				status: pagoIntegralComSaldo ? "NOVO" : precisaPagarNoMercadoPago ? "AGUARDANDO_CONFIRMACAO" : orderStatus,
				usarCreditos: usarCreditos && clienteSaldoCreditos > 0,
				pixChaveUsada: "",
				cidadeCliente: resolvedCustomerCity,
				clientRequestId: currentClientRequestId
			});
			if (createdPedido) {
				orderRequestIdRef.current = null;
				if (createdPedido.saldoDepoisPedido !== void 0 && createdPedido.saldoDepoisPedido !== null && String(createdPedido.saldoDepoisPedido).trim() !== "") setLiveSaldoCreditos(fromCents(Math.max(0, toCents(createdPedido.saldoDepoisPedido))));
				const valorPagarPedido = Math.max(0, Math.round((Number(createdPedido.valorTotal || 0) - Number(createdPedido.creditoUsado || 0)) * 100) / 100);
				setCartEntries([]);
				setUsarCreditos(false);
				setAppliedCupom("");
				setCupomInput("");
				setParcelasCartao(1);
				setWaitingDriverNotice(false);
				setBagModalOpen(false);
				setCheckoutCpfError(null);
				setViewMode("pedidos");
				window.scrollTo({
					top: 0,
					behavior: "smooth"
				});
				refreshLiveClienteSaldo();
				onRefresh();
				if (precisaPagarNoMercadoPago && valorPagarPedido > 0) {
					const tabInicial = formaPagamento === "CARTAO" ? "CARTAO" : "PIX";
					setOrderCardForm({
						numero: "",
						nome: activeCliente.nome?.toUpperCase() || "",
						validade: "",
						cvv: "",
						cpf: activeCliente.cpf ? maskCpf(activeCliente.cpf) : ""
					});
					setOrderPaymentModal({
						pedidoId: createdPedido.id,
						lojaNome: lojaNomeAtual,
						valor: valorPagarPedido,
						tab: tabInicial,
						cardMode: cardModeSelecionado,
						parcelas: parcelasSelecionadas,
						payment: null,
						loading: tabInicial === "PIX",
						approved: false,
						error: null
					});
					if (tabInicial === "PIX") generateOrderPix(createdPedido.id);
				} else setOrderConfirmedBanner({
					lojaNome: lojaNomeAtual,
					total: Number(createdPedido.valorTotal || totalAtual),
					pagoComSaldo: pagoIntegralComSaldo
				});
			}
		} finally {
			submittingOrderRef.current = false;
			setSubmittingOrder(false);
		}
	};
	const handleCheckout = async () => {
		if (isGuestMode) {
			onRequireLogin?.();
			return;
		}
		if (submittingOrderRef.current || submittingOrder) return;
		if (!currentLoja || cartEntries.length === 0) {
			onNotify?.("err", "Adicione pelo menos um item à sacola antes de finalizar.");
			return;
		}
		if (!currentLoja.ativa) {
			const msg = "Esta loja está fechada no momento.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (bloqueadoClimaEstradaChao) {
			const msg = serverQuote?.mensagemClima || HEAVY_RAIN_DIRT_ROAD_MSG;
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (pesoExcedido) {
			setCheckoutCpfError(pesoMensagem);
			onNotify?.("err", pesoMensagem);
			return;
		}
		if (tipoEntrega === "ENTREGA" && isCurrentFreteCalculating) {
			const msg = "Calculando frete pela rota real... Aguarde um instante.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (tipoEntrega === "ENTREGA" && currentLojaRouteError) {
			const msg = "Não foi possível calcular a rota até esta loja. Verifique seu endereço ou escolha Retirar no local.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (tipoEntrega === "ENTREGA" && foraAreaEntrega) {
			const msg = `Fora da área de entrega (acima de ${currentLojaMaxRadiusKm} km).`;
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (tipoEntrega === "ENTREGA" && noDriversAvailable) {
			const msg = "Desculpe! Estamos tentando localizar um entregador para você. Você pode retirar seu pedido no local com FRETE GRÁTIS ou aguardar um pouco.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (!activeCliente || !isValidCpf(activeCliente.cpf)) {
			const msg = "CPF obrigatório para pedir. Cadastre seu CPF em \"Meu Cadastro\".";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (!activeCliente.emailVerificado) {
			const msg = "Confirme o e-mail antes de finalizar o pedido.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			if (activeCliente.email) setPendingVerify({
				email: activeCliente.email,
				tipo: "CLIENTE",
				targetId: activeCliente.id,
				nome: activeCliente.nome
			});
			return;
		}
		if (!(tipoEntrega === "RETIRADA" ? "Retirar no local" : customEndereco.trim() || activeCliente.enderecoPadrao || "")) {
			const msg = "Informe seu endereço de entrega antes de finalizar o pedido.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		await submitOrder(usarCreditos && valorRestantePagar <= 0 ? "NOVO" : formaPagamento === "DINHEIRO" ? "NOVO" : "AGUARDANDO_CONFIRMACAO");
	};
	const resetAddBalanceModal = (0, import_react.useCallback)(() => {
		setTopUpStep("SELECT");
		setPendingTopUpPix(null);
		setTopUpError(null);
		setTopUpSuccessMsg(null);
		setTopUpCopiedPixKey(false);
		setTopUpCopiedPixCode(false);
		setTopUpCardForm({
			numero: "",
			nome: "",
			validade: "",
			cvv: ""
		});
		setGiftCodeError(null);
		setGiftCodeSuccess(null);
	}, []);
	const parsedTopUpAmount = (0, import_react.useMemo)(() => {
		const v = Number(String(addBalanceValue || "").replace(",", "."));
		return Number.isFinite(v) && v > 0 ? Math.round(v * 100) / 100 : 0;
	}, [addBalanceValue]);
	const handleStartPaidTopUp = async () => {
		if (!activeCliente) {
			setTopUpError("Cadastre ou selecione seu perfil de cliente antes de adicionar saldo.");
			return;
		}
		if (!Number.isFinite(parsedTopUpAmount) || parsedTopUpAmount < 1 || parsedTopUpAmount > 5e3) {
			setTopUpError("Informe um valor válido entre R$ 1,00 e R$ 5.000,00.");
			return;
		}
		setTopUpError(null);
		setTopUpSuccessMsg(null);
		if (topUpMethod === "CREDITO" || topUpMethod === "DEBITO") {
			const defaultSaved = selectedCardId || savedCards[0]?.id || null;
			setTopUpUseSavedCardId(defaultSaved);
			setTopUpCardForm({
				numero: "",
				nome: "",
				validade: "",
				cvv: ""
			});
			setTopUpStep("CARD");
			return;
		}
		setAddBalanceBusy(true);
		try {
			const res = await apiFetch("/api/carteira/recargas", {
				method: "POST",
				body: JSON.stringify({
					clienteId: activeCliente.id,
					valor: parsedTopUpAmount,
					metodo: "PIX"
				})
			});
			if (res.payment.status === "APROVADO") {
				await refreshLiveClienteSaldo();
				await onRefresh();
				onNotify?.("ok", `Pagamento PIX aprovado! +${formatBRL(res.payment.valor)} adicionados ao seu Saldo BTM.`);
				resetAddBalanceModal();
				setAddBalanceOpen(false);
				return;
			}
			setPendingTopUpPix(res.payment);
			setTopUpStep("PIX");
		} catch (err) {
			setTopUpError(err instanceof Error ? err.message : "Erro ao gerar código PIX.");
		} finally {
			setAddBalanceBusy(false);
		}
	};
	const checkTopUpPixStatus = (0, import_react.useCallback)(async (manual = false) => {
		if (!activeCliente || !pendingTopUpPix || pendingTopUpPix.status !== "PENDENTE") return;
		if (manual) {
			setAddBalanceBusy(true);
			setTopUpError(null);
		}
		try {
			const res = await apiFetch(`/api/carteira/recargas/${encodeURIComponent(pendingTopUpPix.id)}/status?clienteId=${activeCliente.id}`);
			if (res.payment.status === "APROVADO") {
				await refreshLiveClienteSaldo();
				await onRefresh();
				onNotify?.("ok", `Pagamento PIX aprovado! +${formatBRL(res.payment.valor)} adicionados automaticamente ao seu Saldo BTM.`);
				resetAddBalanceModal();
				setAddBalanceOpen(false);
				return;
			}
			if (res.payment.status === "RECUSADO" || res.payment.status === "CANCELADO") {
				setPendingTopUpPix(res.payment);
				setTopUpError("Este pagamento PIX foi cancelado ou recusado.");
				return;
			}
			if (manual) setTopUpError("Pagamento ainda pendente. Assim que pagar, o saldo entra sozinho.");
		} catch (err) {
			if (manual) setTopUpError(err instanceof Error ? err.message : "Não foi possível verificar o pagamento PIX.");
		} finally {
			if (manual) setAddBalanceBusy(false);
		}
	}, [
		activeCliente,
		apiFetch,
		onNotify,
		onRefresh,
		pendingTopUpPix,
		refreshLiveClienteSaldo,
		resetAddBalanceModal
	]);
	(0, import_react.useEffect)(() => {
		if (!addBalanceOpen || topUpStep !== "PIX" || !pendingTopUpPix || pendingTopUpPix.status !== "PENDENTE") return;
		const timer = window.setInterval(() => {
			checkTopUpPixStatus(false);
		}, 4e3);
		return () => window.clearInterval(timer);
	}, [
		addBalanceOpen,
		topUpStep,
		pendingTopUpPix,
		checkTopUpPixStatus
	]);
	const handlePayTopUpCard = async (e) => {
		e.preventDefault();
		if (!activeCliente) return;
		setTopUpError(null);
		setAddBalanceBusy(true);
		try {
			const cfg = await loadMpPublicConfig() ?? mpPublicConfig;
			if (!cfg?.publicKey) throw new Error("Pagamento com cartão temporariamente indisponível. Tente novamente ou pague com PIX.");
			const cpfDigits = stripDocumentDigits(activeCliente.cpf || "");
			if (cpfDigits.length !== 11) throw new Error("CPF válido obrigatório em \"Meu Cadastro\" para pagar com cartão.");
			const tokenized = await tokenizeCardWithMercadoPago({
				publicKey: cfg.publicKey,
				cardNumber: topUpCardForm.numero,
				cardholderName: topUpCardForm.nome,
				expiryMmYy: topUpCardForm.validade,
				securityCode: topUpCardForm.cvv,
				cpf: cpfDigits,
				cardMode: topUpMethod === "DEBITO" ? "DEBITO" : "CREDITO"
			});
			const res = await apiFetch("/api/carteira/recargas", {
				method: "POST",
				body: JSON.stringify({
					clienteId: activeCliente.id,
					valor: parsedTopUpAmount,
					metodo: topUpMethod,
					cardToken: tokenized.cardToken,
					paymentMethodId: tokenized.paymentMethodId,
					issuerId: tokenized.issuerId,
					installments: 1,
					payerCpf: cpfDigits
				})
			});
			setTopUpCardForm((prev) => ({
				...prev,
				cvv: ""
			}));
			if (res.payment.status === "APROVADO") {
				await refreshLiveClienteSaldo();
				await onRefresh();
				onNotify?.("ok", `Pagamento Aprovado! +${formatBRL(parsedTopUpAmount)} adicionados ao seu Saldo BTM.`);
				resetAddBalanceModal();
				setAddBalanceOpen(false);
				return;
			}
			if (res.payment.status === "PENDENTE") {
				onNotify?.("ok", "Pagamento em processamento. Assim que for aprovado, seu saldo será creditado automaticamente.");
				resetAddBalanceModal();
				setAddBalanceOpen(false);
				return;
			}
			setTopUpError("Pagamento recusado. Confira os dados do cartão e tente novamente.");
		} catch (err) {
			setTopUpCardForm((prev) => ({
				...prev,
				cvv: ""
			}));
			setTopUpError(err instanceof Error ? err.message : "Pagamento recusado no cartão. Tente novamente.");
		} finally {
			setAddBalanceBusy(false);
		}
	};
	const handleRedeemGiftCode = async (e) => {
		e.preventDefault();
		if (!activeCliente) {
			setGiftCodeError("Cadastre ou selecione seu perfil de cliente antes de resgatar um código.");
			return;
		}
		const cleanCode = giftCodeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
		if (cleanCode.length !== 9) {
			setGiftCodeError("Código inválido");
			setGiftCodeSuccess(null);
			return;
		}
		setGiftCodeBusy(true);
		setGiftCodeError(null);
		setGiftCodeSuccess(null);
		try {
			const res = await apiFetch("/api/cartoes-presente/resgatar", {
				method: "POST",
				body: JSON.stringify({
					codigo: cleanCode,
					clienteId: activeCliente.id
				})
			});
			if (res.novoSaldo !== void 0) setLiveSaldoCreditos(fromCents(Math.max(0, toCents(res.novoSaldo))));
			await refreshLiveClienteSaldo();
			await onRefresh();
			const msg = `Cartão presente ${res.codigo} resgatado! +${formatBRL(res.valor)} adicionados ao seu Saldo BTM.`;
			setGiftCodeInput("");
			setGiftCodeSuccess(msg);
			onNotify?.("ok", msg);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Código inválido";
			setGiftCodeError(msg);
		} finally {
			setGiftCodeBusy(false);
		}
	};
	const handleConfirmReceiveOrder = async () => {
		if (!ratingModalOrderId || ratingBusyRef.current) return;
		const modalOrder = data.pedidos.find((p) => p.id === ratingModalOrderId) ?? null;
		const isRetiradaModal = modalOrder?.tipoEntrega === "RETIRADA";
		if (storeRatingStars < 1 || storeRatingStars > 5) {
			onNotify?.("err", "Dê de 1 a 5 estrelas para a loja.");
			return;
		}
		if (!isRetiradaModal && (ratingStars < 1 || ratingStars > 5)) {
			onNotify?.("err", "Dê de 1 a 5 estrelas para o entregador.");
			return;
		}
		const gorjetaCents = isRetiradaModal ? 0 : Math.max(0, toCents(tipValue.replace(",", ".")));
		const gorjetaVal = fromCents(gorjetaCents);
		if (gorjetaCents > 0) {
			if (Math.max(0, toCents(clienteSaldoCreditos)) < gorjetaCents) {
				onNotify?.("err", `Saldo insuficiente na carteira (${formatBRL(clienteSaldoCreditos)}) para enviar gorjeta de ${formatBRL(gorjetaVal)}. Adicione saldo via Pix ou Cartão.`);
				return;
			}
		}
		ratingBusyRef.current = true;
		setRatingBusy(true);
		try {
			const updatedOrder = await apiFetch(`/api/pedidos/${ratingModalOrderId}/receber-avaliar-gorjeta`, {
				method: "POST",
				body: JSON.stringify({
					clienteId: activeCliente?.id ?? null,
					avaliacaoLoja: storeRatingStars,
					avaliacaoEntregador: isRetiradaModal ? null : ratingStars,
					gorjetaValor: gorjetaVal,
					gorjetaForma: gorjetaCents > 0 ? "SALDO" : ""
				})
			});
			if (updatedOrder?.saldoDepoisGorjeta !== void 0 && updatedOrder?.saldoDepoisGorjeta !== null && String(updatedOrder.saldoDepoisGorjeta).trim() !== "") setLiveSaldoCreditos(fromCents(Math.max(0, toCents(updatedOrder.saldoDepoisGorjeta))));
			await refreshLiveClienteSaldo();
			await onRefresh();
			const earnedPts = modalOrder && Number(modalOrder.valorTotal || 0) > 0 ? calculateOrderLoyaltyPoints(modalOrder, platformRules).pontos : 0;
			const tipMsg = gorjetaCents > 0 ? ` Gorjeta de ${formatBRL(gorjetaVal)} descontada do saldo e enviada ao entregador${updatedOrder?.saldoDepoisGorjeta ? ` (saldo restante: ${formatBRL(updatedOrder.saldoDepoisGorjeta)})` : ""}.` : "";
			onNotify?.("ok", earnedPts > 0 ? `Entrega confirmada e avaliada! Você acumulou +${earnedPts.toLocaleString("pt-BR")} pontos na Fidelidade.${tipMsg}` : `Recebimento confirmado e avaliação enviada!${tipMsg}`);
			setRatingModalOrderId(null);
			setStoreRatingStars(5);
			setRatingStars(5);
			setTipValue("0");
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : "Erro ao confirmar recebimento.");
		} finally {
			ratingBusyRef.current = false;
			setRatingBusy(false);
		}
	};
	const clientOrders = (0, import_react.useMemo)(() => {
		if (!activeCliente) return data.pedidos.slice(0, 10);
		const mine = data.pedidos.filter((p) => p.clienteId === activeCliente.id || p.clienteNome === activeCliente.nome);
		return mine.length > 0 ? mine : data.pedidos.slice(0, 6);
	}, [data.pedidos, activeCliente]);
	const lojaById = (0, import_react.useMemo)(() => {
		const map = {};
		for (const l of data.lojas) map[l.id] = l;
		return map;
	}, [data.lojas]);
	const entregadorById = (0, import_react.useMemo)(() => {
		const map = {};
		for (const e of data.entregadores) map[e.id] = e;
		return map;
	}, [data.entregadores]);
	const [loyaltyNowMs, setLoyaltyNowMs] = (0, import_react.useState)(() => Date.now());
	const loyaltyNotifInFlightRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		const refreshClock = () => setLoyaltyNowMs(Date.now());
		const intervalId = window.setInterval(refreshClock, 6e4);
		window.addEventListener("focus", refreshClock);
		return () => {
			window.clearInterval(intervalId);
			window.removeEventListener("focus", refreshClock);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const expiredDelivered = clientOrders.filter((p) => p.status === "ENTREGUE" && !p.clienteConfirmouRecebimento && isDeliveryAutoConfirmedByApp(p, loyaltyNowMs));
		if (expiredDelivered.length === 0) return;
		let cancelled = false;
		(async () => {
			let anyUpdated = false;
			for (const order of expiredDelivered) {
				if (autoConfirmInFlightRef.current.has(order.id)) continue;
				autoConfirmInFlightRef.current.add(order.id);
				try {
					await apiFetch(`/api/pedidos/${order.id}/auto-confirmar-entrega`, { method: "POST" });
					anyUpdated = true;
				} catch {
					autoConfirmInFlightRef.current.delete(order.id);
				}
			}
			if (anyUpdated && !cancelled) await onRefresh();
		})();
		return () => {
			cancelled = true;
		};
	}, [
		clientOrders,
		loyaltyNowMs,
		onRefresh
	]);
	const pendingDeliveryConfirmOrders = (0, import_react.useMemo)(() => clientOrders.filter((p) => p.status === "ENTREGUE" && !p.clienteConfirmouRecebimento && !isDeliveryAutoConfirmedByApp(p, loyaltyNowMs)), [clientOrders, loyaltyNowMs]);
	const unratedDeliveredOrders = (0, import_react.useMemo)(() => clientOrders.filter((p) => p.status === "ENTREGUE" && Number(p.valorTotal || 0) > 0 && !isOrderRatedByCustomer(p)), [clientOrders]);
	const loyaltySummary = (0, import_react.useMemo)(() => {
		const redeemedSet = new Set(loyaltyState.redeemedOrderIds);
		const minRedeemReais = Math.max(5, platformRules.fidelidadeMinimoResgate || 20);
		const qualifyingOrders = (activeCliente ? data.pedidos.filter((p) => (p.clienteId === activeCliente.id || activeCliente.nome && p.clienteNome === activeCliente.nome) && isOrderEligibleForLoyaltyPoints(p, platformRules)) : []).map((p) => {
			const { reais, pontos } = calculateOrderLoyaltyPoints(p, platformRules);
			const lojaNome = lojaById[p.lojaId]?.nome ?? "BTMFood";
			const redeemed = Boolean(p.fidelidadeResgatada) || redeemedSet.has(p.id);
			const expiry = computeLoyaltyExpiry(p.createdAt, loyaltyNowMs);
			const expired = !redeemed && expiry.expired;
			const expiringSoon = !redeemed && expiry.expiringSoon;
			return {
				pedidoId: p.id,
				lojaNome,
				valor: Number(p.valorTotal || 0),
				reais,
				pontos,
				dateLabel: expiry.earnedDateLabel,
				expiresDateLabel: expiry.expiresDateLabel,
				daysUntilExpiry: expiry.daysUntilExpiry,
				redeemed,
				expired,
				expiringSoon
			};
		});
		const activeUnredeemed = qualifyingOrders.filter((item) => !item.redeemed && !item.expired);
		const pontosAcumulados = activeUnredeemed.reduce((acc, item) => acc + item.pontos, 0);
		const saldoParaResgatar = Math.round(pontosAcumulados / 100 * 100) / 100;
		const voceJaGanhou = Math.round((loyaltyState.totalRedeemedReais + saldoParaResgatar) * 100) / 100;
		const faltamParaResgatar = Math.max(0, Math.round((minRedeemReais - saldoParaResgatar) * 100) / 100);
		const progressoPct = Math.min(100, Math.round(saldoParaResgatar / minRedeemReais * 100));
		return {
			history: qualifyingOrders,
			unredeemedOrderIds: activeUnredeemed.map((item) => item.pedidoId),
			pontosAcumulados,
			saldoParaResgatar,
			voceJaGanhou,
			faltamParaResgatar,
			minRedeemReais,
			progressoPct,
			canRedeem: platformRules.fidelidadeAtiva && saldoParaResgatar >= minRedeemReais
		};
	}, [
		activeCliente,
		data.pedidos,
		lojaById,
		loyaltyState,
		loyaltyNowMs,
		platformRules
	]);
	(0, import_react.useEffect)(() => {
		if (!activeCliente || loyaltySummary.history.length === 0) return;
		const tracker = readLoyaltyNotifTracker(activeCliente.id);
		const existingMessages = new Set(data.notificacoes.filter((n) => (n.portal === "CLIENTE" || n.portal === "ALL") && (!n.targetId || n.targetId === activeCliente.id)).map((n) => `${n.titulo}|${n.mensagem}`));
		const toSend = [];
		for (const item of loyaltySummary.history) {
			if (item.redeemed || item.pontos <= 0) continue;
			if (item.expired) {
				const key = `expired_${item.pedidoId}`;
				const titulo = "Pontos de Fidelidade vencidos";
				const mensagem = `Seus ${item.pontos.toLocaleString("pt-BR")} pontos venceram`;
				if (!tracker[key] && !loyaltyNotifInFlightRef.current.has(key) && !existingMessages.has(`${titulo}|${mensagem}`)) toSend.push({
					key,
					titulo,
					mensagem
				});
			} else if (item.expiringSoon) {
				const key = `warn7d_${item.pedidoId}`;
				const titulo = "Pontos prestes a vencer";
				const prazoTexto = item.daysUntilExpiry === 0 ? "hoje" : item.daysUntilExpiry === 1 ? "1 dia" : `${item.daysUntilExpiry} dias`;
				const mensagem = item.daysUntilExpiry === 0 ? `Seus ${item.pontos.toLocaleString("pt-BR")} pontos vencem hoje, peça agora para não perder!` : `Seus ${item.pontos.toLocaleString("pt-BR")} pontos vencem em ${prazoTexto}, peça agora para não perder!`;
				if (!tracker[key] && !loyaltyNotifInFlightRef.current.has(key) && !existingMessages.has(`${titulo}|${mensagem}`)) toSend.push({
					key,
					titulo,
					mensagem
				});
			}
		}
		if (toSend.length === 0) return;
		let cancelled = false;
		(async () => {
			let sentAny = false;
			const nextTracker = { ...tracker };
			for (const notif of toSend) {
				if (cancelled) break;
				loyaltyNotifInFlightRef.current.add(notif.key);
				try {
					await apiFetch("/api/notificacoes", {
						method: "POST",
						body: JSON.stringify({
							portal: "CLIENTE",
							targetId: activeCliente.id,
							durationDays: 5,
							titulo: notif.titulo,
							mensagem: notif.mensagem
						})
					});
					nextTracker[notif.key] = true;
					sentAny = true;
				} catch {} finally {
					loyaltyNotifInFlightRef.current.delete(notif.key);
				}
			}
			if (sentAny) {
				writeLoyaltyNotifTracker(activeCliente.id, nextTracker);
				if (!cancelled) await onRefresh();
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [
		activeCliente,
		loyaltySummary.history,
		data.notificacoes,
		apiFetch,
		onRefresh
	]);
	const handleRedeemLoyaltyPoints = async () => {
		if (!activeCliente || !loyaltySummary.canRedeem || loyaltyRedeemBusy || loyaltyRedeemBusyRef.current) return;
		loyaltyRedeemBusyRef.current = true;
		setLoyaltyRedeemBusy(true);
		setLoyaltyRedeemMsg(null);
		try {
			const res = await apiFetch(`/api/clientes/${activeCliente.id}/resgatar-fidelidade`, {
				method: "POST",
				body: JSON.stringify({ pedidoIds: loyaltySummary.unredeemedOrderIds })
			});
			if (res.saldoCreditos !== void 0) setLiveSaldoCreditos(fromCents(Math.max(0, toCents(res.saldoCreditos))));
			const redeemedIdsFromServer = Array.isArray(res.redeemedOrderIds) ? res.redeemedOrderIds : loyaltySummary.unredeemedOrderIds;
			const mergedIds = Array.from(/* @__PURE__ */ new Set([...loyaltyState.redeemedOrderIds, ...redeemedIdsFromServer]));
			const valorResgatadoFinal = typeof res.valorResgatado === "number" && Number.isFinite(res.valorResgatado) ? res.valorResgatado : loyaltySummary.saldoParaResgatar;
			persistLoyaltyState({
				redeemedOrderIds: mergedIds,
				totalRedeemedReais: Math.round((loyaltyState.totalRedeemedReais + valorResgatadoFinal) * 100) / 100,
				lastRedeemedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			await refreshLiveClienteSaldo();
			await onRefresh();
			const msg = "Parabéns! Seu saldo foi adicionado";
			setLoyaltyRedeemMsg(msg);
			onNotify?.("ok", msg);
		} catch (error) {
			const message = error instanceof Error ? error.message : "Não foi possível resgatar os pontos agora.";
			onNotify?.("err", message);
		} finally {
			loyaltyRedeemBusyRef.current = false;
			setLoyaltyRedeemBusy(false);
		}
	};
	const mySupportTickets = (0, import_react.useMemo)(() => {
		const myNameNorm = (activeCliente?.nome || userName || "").trim().toLowerCase();
		const myEmailNorm = userEmail.trim().toLowerCase();
		return [...data.chamadosSuporte ?? []].filter((c) => {
			if (c.origem !== "CLIENTE") return false;
			const rem = String(c.remetenteNome ?? "").trim().toLowerCase();
			if (myNameNorm && rem === myNameNorm) return true;
			if (myEmailNorm && rem.includes(myEmailNorm)) return true;
			return false;
		}).sort((a, b) => a.id - b.id);
	}, [
		data.chamadosSuporte,
		activeCliente?.nome,
		userName,
		userEmail
	]);
	const clientSupportContext = (0, import_react.useMemo)(() => {
		const lojaById = new Map(data.lojas.map((l) => [l.id, l.nome]));
		return {
			origem: "CLIENTE",
			nome: (activeCliente?.nome || userName || "Cliente BTMFood").trim() || "Cliente BTMFood",
			saldoCarteira: activeCliente?.saldoCreditos,
			pedidosRecentes: clientOrders.slice(0, 5).map((p) => ({
				id: p.id,
				status: p.status,
				lojaNome: lojaById.get(p.lojaId),
				valorTotal: p.valorTotal,
				formaPagamento: p.formaPagamento,
				tipoEntrega: p.tipoEntrega,
				createdAt: p.createdAt
			}))
		};
	}, [
		activeCliente?.nome,
		activeCliente?.saldoCreditos,
		userName,
		clientOrders,
		data.lojas
	]);
	const handleSubmitClientSupportTicket = async (payload) => {
		await apiFetch("/api/suporte", {
			method: "POST",
			body: JSON.stringify(payload)
		});
		await onRefresh();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-[#FF6A00] pt-2 pb-5 px-4 sm:px-6 rounded-b-3xl shadow-md shadow-[#FF6A00]/15",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-7xl mx-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-3xl p-3.5 sm:p-5 space-y-3 shadow-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pb-1 border-b border-[#FFF0E6] min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] sm:text-[11px] font-extrabold text-[#FF6A00] uppercase tracking-wide truncate",
								children: "BTMFOOD - BORA TÁ NA MESA!"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm sm:text-lg font-black text-neutral-900 leading-snug",
								children: "Olá, o que você quer pedir hoje?"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex-1 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[#FF6A00] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "O que você quer pedir hoje?",
										value: search,
										onChange: (e) => {
											setSearch(e.target.value);
											if (storeMenuOpen) setStoreMenuOpen(false);
											if (viewMode !== "cardapio") setViewMode("cardapio");
										},
										className: "w-full h-11 sm:h-12 pl-10 pr-9 rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] text-sm font-medium text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:border-[#FF6A00] focus:bg-white transition-colors"
									}),
									search && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSearch(""),
										"aria-label": "Limpar busca",
										className: "absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FFE3D1] text-[#FF6A00] flex items-center justify-center hover:bg-[#FFD6BA]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:flex sm:items-center gap-2 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setViewMode("cardapio");
										setStoreMenuOpen(false);
									},
									className: `inline-flex h-10 sm:h-11 px-3.5 rounded-2xl text-xs font-bold transition-colors items-center justify-center ${viewMode === "cardapio" && !storeMenuOpen ? "bg-[#FF6A00] text-white shadow-xs" : "bg-[#FFF0E6] text-[#FF6A00] hover:bg-[#FFE3D1]"}`,
									children: "Lojas"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => requireAuthOrRun(() => setViewMode("pedidos")),
									className: `h-10 sm:h-11 px-3 sm:px-3.5 rounded-2xl text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5 ${viewMode === "pedidos" ? "bg-[#FF6A00] text-white shadow-xs" : "bg-[#FFF0E6] text-[#FF6A00] hover:bg-[#FFE3D1]"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-3.5 h-3.5 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Meus Pedidos" }),
										!isGuestMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-num",
											children: [
												"(",
												clientOrders.length,
												")"
											]
										})
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => requireAuthOrRun(() => {
									setAddressQuickAddOpen(false);
									setAddressPickerOpen(true);
								}),
								className: "w-full min-h-[44px] flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#FFF8F3] hover:bg-[#FFF0E6] border border-[#FFD6BA] hover:border-[#FF6A00] text-left transition-all cursor-pointer group",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs sm:text-sm font-extrabold text-neutral-900 truncate",
										children: isGuestMode ? "Faça seu login para escolher ou cadastrar seu endereço" : customEndereco || activeCliente?.enderecoPadrao || "Escolher seu endereço de entrega"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4 text-[#FF6A00] shrink-0 group-hover:translate-y-0.5 transition-transform" })]
							}), !isGuestMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative flex-1 sm:w-56",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											"aria-label": "Selecionar cidade",
											value: selectedCityFilter,
											onChange: (e) => handleSelectCityFilter(e.target.value),
											className: "w-full min-h-[44px] pl-3.5 pr-9 rounded-2xl bg-white hover:bg-[#FFF8F3] border border-[#FFD6BA] focus:border-[#FF6A00] focus:outline-none text-xs sm:text-sm font-bold text-neutral-800 appearance-none cursor-pointer transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: gpsDetectedCity ? `Minha região · ${gpsDetectedCity}` : "Minha localização (GPS)"
											}), availableCities.map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: city,
												children: city
											}, city))]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "pointer-events-none w-4 h-4 text-[#FF6A00] absolute right-3 top-1/2 -translate-y-1/2" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleCheckCurrentLocationOnly,
										disabled: gpsLocatingNow,
										title: "Ver onde estou agora (sem alterar o endereço em uso)",
										"aria-label": "Ver onde estou agora (sem alterar o endereço em uso)",
										className: "min-h-[44px] px-3.5 rounded-2xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, { className: `w-4 h-4 shrink-0 ${gpsLocatingNow ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden md:inline whitespace-nowrap",
											children: gpsLocatingNow ? "Localizando..." : "Onde estou"
										})]
									})]
								}), gpsCurrentLocationLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] text-xs text-neutral-700",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "truncate",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-extrabold text-[#FF6A00]",
													children: "Você está em:"
												}),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-neutral-800",
													children: gpsCurrentLocationLabel
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setGpsCurrentLocationLabel(null),
										"aria-label": "Fechar localização atual",
										className: "p-0.5 rounded-lg text-neutral-400 hover:text-neutral-700 shrink-0 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
									})]
								})]
							})]
						}),
						!isGuestMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-2 border-t border-[#FFF0E6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-2 min-w-0",
								children: !myCliente && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: openPerfilScreen,
									className: "px-3 py-1.5 rounded-xl bg-[#FF6A00] text-white text-xs font-bold hover:bg-[#E55F00] transition-colors shrink-0 cursor-pointer",
									children: "Completar cadastro"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "h-11 px-4 rounded-xl bg-[#FFF0E6] border-2 border-[#FFD6BA] text-[#FF6A00] font-extrabold inline-flex items-center gap-2 shadow-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowBalance((v) => !v),
										"aria-label": showBalance ? "Esconder saldo" : "Mostrar saldo",
										title: showBalance ? "Esconder saldo" : "Mostrar saldo",
										className: "p-1 rounded-lg hover:bg-[#FFD6BA]/60 text-[#FF6A00] transition-colors cursor-pointer",
										children: showBalance ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-num text-base tracking-tight whitespace-nowrap",
										children: showBalance ? formatBRL(clienteSaldoCreditos) : "R$ ••••••"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										resetAddBalanceModal();
										setAddBalanceOpen(true);
									},
									className: "h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-sm font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm cursor-pointer transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 stroke-[2.5]" }), "Adicionar saldo"]
								})]
							})]
						})
					]
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-3 sm:px-6 pt-4 sm:pt-5 space-y-5 sm:space-y-6 w-full overflow-x-clip",
			children: [
				pendingDeliveryConfirmOrders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2.5",
					children: pendingDeliveryConfirmOrders.map((deliveredOrder) => {
						const deliveredLoja = lojaById[deliveredOrder.lojaId];
						const remainingMs = getDeliveryAutoConfirmRemainingMs(deliveredOrder, loyaltyNowMs);
						const remainingHours = Math.floor(remainingMs / 36e5);
						const remainingMins = Math.max(1, Math.ceil(remainingMs % 36e5 / 6e4));
						const remainingLabel = remainingHours > 0 ? `${remainingHours}h ${String(remainingMins % 60).padStart(2, "0")}min` : `${remainingMins}min`;
						const ptsPreview = Number(deliveredOrder.valorTotal || 0) > 0 ? calculateOrderLoyaltyPoints(deliveredOrder, platformRules).pontos : 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-6 h-6" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm sm:text-base font-black text-emerald-950 leading-tight",
											children: ["Entrega concluída · Pedido #", deliveredOrder.id]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-semibold text-emerald-900",
											children: [
												deliveredLoja?.nome ?? "Sua loja",
												" · Confirme abaixo e dê estrelas para a loja e o entregador",
												ptsPreview > 0 ? ` para ganhar +${ptsPreview.toLocaleString("pt-BR")} pontos na Fidelidade.` : "."
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-bold text-emerald-700",
											children: [
												"Se não confirmar agora, este aviso some e fica como entregue pelo app em ",
												remainingLabel,
												"."
											]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openDeliveryRatingModal(deliveredOrder),
								className: "h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-xs sm:text-sm font-black whitespace-nowrap shrink-0 shadow-md inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-4 h-4 fill-current shrink-0" }), "Recebi minha entrega"]
							})]
						}, `pending-confirm-${deliveredOrder.id}`);
					})
				}),
				viewMode === "pedidos" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						orderConfirmedBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-6 h-6" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-base sm:text-lg font-extrabold text-emerald-800 leading-tight",
										children: "Pedido confirmado!"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs sm:text-sm text-emerald-700 font-medium",
										children: [
											orderConfirmedBanner.lojaNome,
											" ·",
											" ",
											formatBRL(orderConfirmedBanner.total),
											orderConfirmedBanner.pagoComSaldo ? " (pago com seu saldo BTM)" : ""
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setOrderConfirmedBanner(null),
								"aria-label": "Fechar aviso de pedido confirmado",
								className: "w-8 h-8 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 flex items-center justify-center shrink-0 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-bold text-[#FF6A00]",
								children: "Acompanhe seu pedido"
							}), showBackButtons && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setViewMode("cardapio");
									setStoreMenuOpen(false);
								},
								className: "h-9 px-3.5 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#FFE3D1]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), "Voltar às Lojas"]
							})]
						}),
						(() => {
							const isHistoryStatus = (status) => status === "ENTREGUE" || status === "CANCELADO" || status === "DEVOLVIDO" || status === "NAO_DEVOLVIDO";
							const activeClientOrders = clientOrders.filter((p) => !isHistoryStatus(p.status));
							const historyClientOrders = clientOrders.filter((p) => isHistoryStatus(p.status));
							if (clientOrders.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-white border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-500",
								children: "Você ainda não fez nenhum pedido."
							});
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-5",
								children: [activeClientOrders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
									children: activeClientOrders.map((p) => {
										const l = lojaById[p.lojaId];
										const ent = p.entregadorId ? entregadorById[p.entregadorId] : null;
										const isRetiradaPedido = p.tipoEntrega === "RETIRADA";
										const isRetiradaAguardandoLoja = isRetiradaPedido && p.status === "NOVO";
										const isRetiradaConfirmadaPelaLoja = isRetiradaPedido && (p.status === "ACEITO" || p.status === "PRONTO" || p.status === "EM_ENTREGA");
										const showLiveMap = !isRetiradaPedido && (p.status === "EM_ENTREGA" || p.status === "AGUARDANDO_ENTREGADOR" || p.status === "PRONTO" || p.status === "ACEITO" || p.status === "NOVO");
										const restantePix = Math.max(0, Number(p.valorTotal || 0) - Number(p.creditoUsado || 0));
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											id: `pedido-card-${p.id}`,
											className: `bg-white rounded-2xl p-3.5 sm:p-5 space-y-3.5 sm:space-y-4 shadow-xs min-w-0 transition-all ${highlightedOrderId === p.id ? "border-2 border-[#FF6A00] ring-4 ring-[#FF6A00]/25" : "border border-[#FFD6BA]"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-mono-num font-bold text-[#FF6A00]",
																children: ["Pedido #", p.id]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "mx-1.5 text-neutral-300",
																children: "·"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-sm font-semibold text-neutral-800 break-words",
																children: l?.nome ?? "Loja"
															})
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `text-xs font-bold px-2.5 py-1 rounded-lg ${p.status === "AGUARDANDO_CONFIRMACAO" || isRetiradaAguardandoLoja || p.status === "EM_ENTREGA" && p.entregadorOrigem !== "PROPRIO" && !p.coletadoLojaEm ? "bg-amber-50 text-amber-800 border border-amber-200" : isRetiradaPedido && p.status === "PRONTO" ? "bg-emerald-50 text-emerald-800 border border-emerald-200" : "bg-[#FFF0E6] text-[#FF6A00]"}`,
														children: formatOrderStatusLabel(p.status, p)
													})]
												}),
												isRetiradaPedido && p.status === "AGUARDANDO_CONFIRMACAO" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-amber-50/70 border border-amber-200 rounded-xl px-3 py-2 text-xs font-semibold text-amber-900 inline-flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4 text-amber-600 shrink-0" }), "Retirada na loja · FRETE GRÁTIS · Liberado somente após a loja confirmar"]
												}),
												isRetiradaAguardandoLoja && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-amber-50 border-2 border-amber-300 rounded-2xl p-3.5 sm:p-4 space-y-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2 text-amber-950 font-extrabold text-xs sm:text-sm",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Aguardando confirmação da loja" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs text-amber-900/90 leading-relaxed",
														children: [
															"Seu pedido para retirada foi enviado para",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: l?.nome ?? "a loja" }),
															". Aguarde a loja aceitar o pedido — assim que ela confirmar, o GPS até a loja será liberado automaticamente aqui."
														]
													})]
												}),
												isRetiradaConfirmadaPelaLoja && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: `rounded-2xl p-3.5 border flex items-start gap-2.5 ${p.status === "PRONTO" ? "bg-emerald-50 border-emerald-200 text-emerald-900" : "bg-[#FFF8F3] border-[#FFD6BA] text-neutral-900"}`,
													children: [p.status === "PRONTO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 text-xs leading-relaxed",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "font-extrabold",
															children: p.status === "PRONTO" ? "Pedido pronto para retirada no balcão!" : "Pedido confirmado pela loja · Preparando"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] opacity-85 mt-0.5",
															children: p.status === "PRONTO" ? `Siga o GPS abaixo até ${l?.nome ?? "a loja"} e informe o Pedido #${p.id} no balcão.` : `A loja já confirmou seu pedido. Você já pode acompanhar o trajeto até ${l?.nome ?? "a loja"} pelo GPS abaixo.`
														})]
													})]
												}),
												!isRetiradaPedido && p.status === "EM_ENTREGA" && p.chegouClienteEm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-amber-50 border-2 border-amber-500 rounded-2xl p-4 text-center space-y-2 shadow-sm",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs sm:text-sm font-extrabold text-amber-950",
															children: "O entregador chegou ao endereço! Aguardando até 15 min."
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] font-bold uppercase tracking-wider text-amber-800",
															children: "Passe este código para receber o pedido:"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "inline-block bg-white border-2 border-[#FF6A00] rounded-2xl px-6 py-2.5 shadow-xs",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-num text-4xl sm:text-5xl font-black tracking-[0.25em] text-[#FF6A00] pl-[0.25em]",
																children: p.codigoEntrega
															})
														})
													]
												}),
												p.status === "EM_ENTREGA" && p.trocaVeiculoStatus === "PENDENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "bg-[#FFF0E6] border border-[#FF6A00]/50 rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#FF6A00]",
													children: "Entregador informou problema no veículo — o Suporte está verificando o repasse para outro entregador próximo."
												}),
												ent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3 flex items-center gap-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-12 h-12 rounded-full border-2 border-[#FF6A00] bg-[#FFF0E6] overflow-hidden flex items-center justify-center shrink-0",
														children: ent.fotoRosto ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: ent.fotoRosto,
															alt: ent.nome,
															className: "w-full h-full object-cover"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-5 h-5 text-[#FF6A00]" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] font-bold text-[#FF6A00]",
																children: "Seu entregador"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-sm font-extrabold text-neutral-900 truncate",
																children: ent.nome
															}),
															ent.veiculo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] text-neutral-500 truncate",
																children: ent.veiculo
															})
														]
													})]
												}),
												!ent && p.entregadorOrigem === "PROPRIO" && !isRetiradaPedido && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl px-3 py-2 text-xs font-bold text-[#FF6A00] inline-flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4 shrink-0" }), "Entrega sendo feita pelo entregador próprio da loja"]
												}),
												!isRetiradaPedido && p.codigoEntrega && p.status === "EM_ENTREGA" && !p.chegouClienteEm && (Boolean(p.coletadoLojaEm) || p.entregadorOrigem === "PROPRIO") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-[#FF6A00] text-white rounded-2xl p-5 text-center space-y-2.5 shadow-md",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-extrabold uppercase tracking-wider text-white/95",
															children: "Confirmação de Entrega"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-sm font-bold text-white",
															children: "Mostre ou fale este código para o entregador:"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "bg-white rounded-2xl py-4 px-5 shadow-inner border-2 border-white/80",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-num text-5xl sm:text-6xl font-black tracking-[0.28em] text-[#FF6A00] pl-[0.28em] select-all",
																children: p.codigoEntrega
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] font-semibold text-white/90",
															children: "Informe esses 4 números somente ao receber o seu pedido"
														})
													]
												}),
												!isRetiradaPedido && p.codigoEntrega && !(p.status === "EM_ENTREGA" && (Boolean(p.chegouClienteEm) || Boolean(p.coletadoLojaEm) || p.entregadorOrigem === "PROPRIO")) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-[#FFF4EC] border-2 border-[#FF6A00]/40 rounded-2xl p-4 text-center space-y-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-extrabold text-neutral-800 uppercase tracking-wide",
															children: "Seu código de entrega"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "inline-block bg-white border-2 border-[#FFD6BA] rounded-xl px-6 py-2.5",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-num text-4xl sm:text-5xl font-black tracking-[0.25em] text-[#FF6A00] pl-[0.25em] select-all",
																children: p.codigoEntrega
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] font-medium text-neutral-600",
															children: "Guarde este código para passar ao entregador na entrega"
														})
													]
												}),
												p.status === "AGUARDANDO_CONFIRMACAO" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-[#FFF0E6] border border-[#FF6A00]/35 rounded-xl p-3.5 space-y-2 text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-extrabold text-[#FF6A00]",
															children: "Aguardando confirmação do pagamento"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => void openOrderPaymentModalForOrder(p, p.formaPagamento === "CARTAO" ? "CARTAO" : "PIX"),
															className: "h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white font-bold shrink-0 cursor-pointer",
															children: "Pagar agora"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-neutral-600",
														children: [
															"Assim que o pagamento de",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-neutral-900 font-mono-num",
																children: formatBRL(restantePix > 0 ? restantePix : Number(p.valorTotal))
															}),
															" ",
															isRetiradaPedido ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
																"for confirmado, o pedido vai para a loja e",
																" ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "text-amber-800",
																	children: "aguarda a confirmação da loja"
																}),
																" ",
																"para liberar o GPS de retirada."
															] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
																"for confirmado, o pedido muda sozinho para",
																" ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "text-emerald-700",
																	children: "Pagamento Aprovado"
																}),
																" ",
																"e vai direto para a loja."
															] })
														]
													})]
												}),
												isRetiradaConfirmadaPelaLoja && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientePickupGpsMap, {
													pedido: p,
													loja: l,
													clienteLat: clientGpsCoords?.lat ?? destinoCoords.lat,
													clienteLng: clientGpsCoords?.lng ?? destinoCoords.lng
												}),
												showLiveMap && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClienteTrackingMap, {
													pedido: p,
													loja: l,
													entregador: ent
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs text-neutral-600 space-y-1",
													children: p.itens.map((it, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
																className: "font-mono-num text-[#FF6A00]",
																children: [it.qtd, "x"]
															}),
															" ",
															it.nome
														] }), it.montagemEscolha && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-neutral-500 pl-4",
															children: it.montagemEscolha
														})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-mono-num text-neutral-500 shrink-0",
															children: formatBRL(it.preco * it.qtd)
														})]
													}, idx))
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-[#FFF0E6] border border-[#FFD6BA] rounded-xl p-3 space-y-1 text-xs",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex justify-between text-neutral-700",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Subtotal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-num font-semibold",
																children: formatBRL(p.subtotal)
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex justify-between text-neutral-700",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isRetiradaPedido ? "Retirada no local" : "Taxa de entrega" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-num font-semibold text-emerald-700",
																children: Number(p.taxaEntrega || 0) === 0 ? "FRETE GRÁTIS" : formatBRL(p.taxaEntrega)
															})]
														}),
														Number(p.descontoCupom || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex justify-between text-emerald-700 font-semibold",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Cupom ", p.cupomCodigo ? `(${p.cupomCodigo})` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-mono-num",
																children: ["-", formatBRL(p.descontoCupom)]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex justify-between items-center pt-1.5 border-t border-[#FFD6BA] text-sm font-extrabold text-[#FF6A00]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "TOTAL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-num",
																children: formatBRL(p.valorTotal)
															})]
														})
													]
												}),
												Number(p.valorTotal || 0) > 0 && (() => {
													const { pontos } = calculateOrderLoyaltyPoints(p, platformRules);
													if (pontos <= 0) return null;
													return isOrderEligibleForLoyaltyPoints(p, platformRules) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex items-center gap-2 text-xs bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl px-3 py-2 font-bold",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center gap-1.5",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4 shrink-0 text-emerald-600" }),
																"Você acumulou ",
																pontos.toLocaleString("pt-BR"),
																" pontos na Fidelidade"
															]
														})
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex items-center gap-2 text-xs bg-[#FFF8F3] border border-[#FFD6BA] text-[#FF6A00] rounded-xl px-3 py-2 font-bold",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center gap-1.5",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-4 h-4 shrink-0" }),
																"Avalie com estrelas após a entrega para ganhar +",
																pontos.toLocaleString("pt-BR"),
																" pontos"
															]
														})
													});
												})(),
												Number(p.creditoUsado || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between text-xs bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl px-3 py-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Créditos utilizados neste pedido" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "font-mono-num",
														children: ["-", formatBRL(p.creditoUsado)]
													})]
												}),
												canClienteCancelPedido(p) ? confirmCancelOrderId === p.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-red-50 border border-red-200 rounded-xl p-3 space-y-2 text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "font-bold text-red-800",
														children: [
															"Deseja cancelar o Pedido #",
															p.id,
															"?",
															Number(p.creditoUsado || 0) > 0 ? ` O Saldo BTM de ${formatBRL(p.creditoUsado)} será devolvido automaticamente.` : ""
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: cancellingOrderId === p.id,
															onClick: () => void handleCancelOrderByCliente(p),
															className: "h-9 px-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-extrabold disabled:opacity-50 cursor-pointer",
															children: cancellingOrderId === p.id ? "Cancelando..." : "Sim, cancelar pedido"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: cancellingOrderId === p.id,
															onClick: () => setConfirmCancelOrderId(null),
															className: "h-9 px-3.5 rounded-lg bg-white border border-neutral-300 text-neutral-700 font-bold hover:bg-neutral-50 cursor-pointer",
															children: "Voltar"
														})]
													})]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex justify-end",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setConfirmCancelOrderId(p.id),
														className: "h-9 px-3.5 rounded-xl border border-red-200 bg-white hover:bg-red-50 text-red-600 text-xs font-extrabold transition-colors cursor-pointer",
														children: "Cancelar pedido"
													})
												}) : p.status === "EM_ENTREGA" || Boolean(p.coletadoLojaEm) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 text-[11px] font-semibold text-neutral-600 bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl px-3 py-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: Boolean(p.coletadoLojaEm) || p.entregadorOrigem === "PROPRIO" ? "O entregador já saiu para entrega — cancelamento indisponível." : p.chegouLojaEm ? "O entregador já chegou na loja para retirar seu pedido — cancelamento indisponível." : "O entregador já está indo buscar seu pedido na loja — cancelamento indisponível." })]
												}) : null,
												(p.status === "NOVO" || p.status === "ACEITO" || p.status === "PRONTO" || p.status === "AGUARDANDO_ENTREGADOR" || p.status === "EM_ENTREGA") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderChatBox, {
													pedidoId: p.id,
													mensagens: data.pedidoMensagens,
													remetenteTipo: "CLIENTE",
													remetenteNome: activeCliente?.nome || userName || "Cliente",
													onSendMessage: async (payload) => {
														await apiFetch(`/api/pedidos/${payload.pedidoId}/mensagens`, {
															method: "POST",
															body: JSON.stringify(payload)
														});
														await onRefresh();
													},
													climaRegistro: p.climaRegistro
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "pt-2 border-t border-[#FFF0E6] flex items-center justify-between text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-neutral-500",
														children: [
															p.formaPagamento,
															p.formaPagamento === "CARTAO" && (p.parcelasCartao ?? 1) > 1 ? ` (${p.parcelasCartao}x)` : "",
															p.formaPagamento === "PIX" ? p.pixConfirmado ? " (Confirmado)" : " (Aguardando confirmação)" : "",
															" ",
															"· ",
															formatDateTime(p.createdAt)
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-num font-bold text-sm text-[#FF6A00]",
														children: formatBRL(restantePix)
													})]
												})
											]
										}, p.id);
									})
								}), historyClientOrders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-extrabold text-neutral-700",
											children: "Histórico de pedidos"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-semibold text-neutral-400 font-mono-num",
											children: [
												historyClientOrders.length,
												" ",
												historyClientOrders.length === 1 ? "pedido" : "pedidos"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
										children: historyClientOrders.map((p) => {
											const l = lojaById[p.lojaId];
											const orderNameSummary = p.itens.length > 0 ? p.itens.map((it) => `${it.qtd}x ${it.nome}`).join(", ") : l?.nome ?? `Pedido #${p.id}`;
											const createdDate = new Date(p.createdAt);
											const fullDateTime = Number.isNaN(createdDate.getTime()) ? formatDateTime(p.createdAt) : createdDate.toLocaleString("pt-BR", {
												day: "2-digit",
												month: "2-digit",
												year: "numeric",
												hour: "2-digit",
												minute: "2-digit"
											});
											const isDelivered = p.status === "ENTREGUE";
											const autoConfirmed = isDelivered ? isDeliveryAutoConfirmedByApp(p, loyaltyNowMs) : false;
											const isConfirmedOrAuto = Boolean(p.clienteConfirmouRecebimento) || autoConfirmed;
											const isRated = isDelivered ? isOrderRatedByCustomer(p) : false;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												id: `pedido-card-${p.id}`,
												className: `bg-white rounded-xl px-3.5 py-2.5 shadow-2xs space-y-1.5 min-w-0 transition-all ${highlightedOrderId === p.id ? "border-2 border-[#FF6A00] ring-4 ring-[#FF6A00]/25" : "border border-[#FFD6BA]"}`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-start justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															title: orderNameSummary,
															className: "text-xs sm:text-sm font-bold text-neutral-900 truncate min-w-0",
															children: orderNameSummary
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `text-[10px] font-bold px-2 py-0.5 rounded-md shrink-0 ${p.status === "ENTREGUE" ? "bg-emerald-50 text-emerald-700" : p.status === "DEVOLVIDO" ? "bg-amber-50 text-amber-800 border border-amber-200" : p.status === "NAO_DEVOLVIDO" || p.status === "CANCELADO" ? "bg-red-50 text-red-700 border border-red-200" : "bg-[#FFF0E6] text-[#FF6A00]"}`,
															children: formatOrderStatusLabel(p.status, p)
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-2 text-[11px] text-neutral-500",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1.5 min-w-0 truncate",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "font-mono-num font-extrabold text-[#FF6A00] shrink-0",
																	children: ["#", p.id]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-neutral-300",
																	children: "·"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-mono-num truncate",
																	children: fullDateTime
																})
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-mono-num font-bold text-xs text-neutral-700 shrink-0",
															children: formatBRL(p.valorTotal)
														})]
													}),
													isDelivered && !isConfirmedOrAuto && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "pt-1 border-t border-[#FFF0E6] flex justify-end",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => openDeliveryRatingModal(p),
															className: "h-7 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-3 h-3 fill-current" }), "Recebi minha entrega"]
														})
													}),
													isDelivered && isConfirmedOrAuto && !isRated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "pt-1 border-t border-[#FFF0E6] flex justify-end",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => openDeliveryRatingModal(p),
															className: "h-7 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-3 h-3 fill-current" }), "Avaliar pedido"]
														})
													})
												]
											}, p.id);
										})
									})]
								})]
							});
						})()
					]
				}) : !storeMenuOpen || !currentLoja ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [
						lojasBaseDentroRaio.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setPromoPageCategory("COMBOS_LANCHES"),
								className: "group cursor-pointer relative rounded-3xl overflow-hidden border-2 border-[#FFD6BA] hover:border-[#FF6A00] hover:translate-y-0.5 active:scale-[0.98] shadow-sm hover:shadow-lg text-left h-36 sm:h-44 transition-all",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/assets/images/btmfood_promo_combo_1795731802683.jpg",
										alt: "Promoção Hoje Combos e Lanches BTMFood",
										className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute top-3 right-3 z-10 px-2.5 py-1 rounded-xl bg-white/95 text-[#FF6A00] text-[10px] font-black tracking-wide shadow-md opacity-95 group-hover:opacity-100 group-hover:bg-[#FF6A00] group-hover:text-white transition-all",
										children: "CLIQUE PARA VER"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent p-4 sm:p-5 flex flex-col justify-end text-white",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-2.5 py-0.5 rounded-lg bg-[#FF6A00] text-[10px] font-extrabold tracking-wide w-fit mb-1.5",
												children: ["PROMOÇÃO HOJE · ", detectedCityLabel.toUpperCase()]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-base sm:text-lg font-extrabold leading-tight",
												children: "Combos & Lanches em Oferta"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-white/90",
												children: "Ver todos os combos e lanches com desconto"
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setPromoPageCategory("PIZZAS_MARMITAS_DOCES"),
								className: "group cursor-pointer relative rounded-3xl overflow-hidden border-2 border-[#FFD6BA] hover:border-[#FF6A00] hover:translate-y-0.5 active:scale-[0.98] shadow-sm hover:shadow-lg text-left h-36 sm:h-44 transition-all",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/assets/images/btmfood_promo_pizza_1795731803698.jpg",
										alt: "Promoção Hoje Pizzas Marmitas e Doces BTMFood",
										className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute top-3 right-3 z-10 px-2.5 py-1 rounded-xl bg-white/95 text-[#FF6A00] text-[10px] font-black tracking-wide shadow-md opacity-95 group-hover:opacity-100 group-hover:bg-[#FF6A00] group-hover:text-white transition-all",
										children: "CLIQUE PARA VER"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent p-4 sm:p-5 flex flex-col justify-end text-white",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-2.5 py-0.5 rounded-lg bg-[#FF6A00] text-[10px] font-extrabold tracking-wide w-fit mb-1.5",
												children: ["PROMOÇÃO HOJE · ", detectedCityLabel.toUpperCase()]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-base sm:text-lg font-extrabold leading-tight",
												children: "Pizzas, Marmitas e Doces"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-white/90",
												children: "Ver ofertas de pizzas, marmitas e doces de hoje"
											})
										]
									})
								]
							})]
						}),
						cartEntries.length > 0 && currentLoja && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setSelectedLoja(currentLoja);
								setStoreMenuOpen(true);
							},
							className: "group cursor-pointer w-full bg-emerald-600 hover:bg-emerald-700 hover:translate-y-0.5 active:scale-[0.98] text-white rounded-2xl px-4 py-3 flex items-center justify-between gap-3 shadow-sm transition-all",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs sm:text-sm font-bold inline-flex items-center gap-2 min-w-0 truncate",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "truncate",
									children: [
										"Sacola em ",
										currentLoja.nome,
										" ·",
										" ",
										cartEntries.reduce((a, b) => a + b.qtd, 0),
										" item(ns) ·",
										" ",
										tipoEntrega === "RETIRADA" ? "Retirada: Grátis" : isCurrentFreteCalculating ? "Calculando frete..." : taxaEntrega <= 0 ? "Frete Grátis" : `Frete ${formatBRL(taxaEntrega)}`
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs sm:text-sm font-extrabold font-mono-num shrink-0 flex items-center gap-1.5",
								children: [formatBRL(bagDisplayTotal), " · VER"]
							})]
						}),
						lojasBaseDentroRaio.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "rounded-3xl bg-white border border-neutral-200/90 shadow-sm px-5 py-6 sm:px-8 sm:py-7 text-center space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 max-w-2xl mx-auto",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs sm:text-sm font-medium text-neutral-500",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Região atual" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													className: "mx-2 text-neutral-300",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-neutral-700",
													children: activeRegionDisplayLabel
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-xl sm:text-2xl font-extrabold tracking-tight text-neutral-900 [text-wrap:balance]",
											children: "Nenhuma loja atende esse endereço ainda"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm sm:text-base font-semibold text-[#FF6A00]",
											children: "Ainda não temos restaurantes na sua região, mas já já chegamos!"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs sm:text-sm text-neutral-600 leading-relaxed",
											children: customEndereco ? `Endereço atual: ${customEndereco}. Escolha outra cidade, troque o endereço ou use sua localização GPS.` : "Escolha outra cidade, troque o endereço ou use sua localização GPS para ver as lojas disponíveis."
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setAddressQuickAddOpen(false);
												setAddressPickerOpen(true);
											},
											className: "min-h-[44px] px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-colors whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Trocar endereço" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleUseCurrentGpsAddress,
											disabled: gpsLocatingNow,
											className: "min-h-[44px] px-5 rounded-xl bg-white hover:bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, { className: `w-4 h-4 shrink-0 text-[#FF6A00] ${gpsLocatingNow ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: gpsLocatingNow ? "Localizando GPS..." : "Usar minha localização" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative min-w-[210px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												"aria-label": "Escolher outra cidade",
												value: selectedCityFilter,
												onChange: (e) => handleSelectCityFilter(e.target.value),
												className: "w-full min-h-[44px] pl-4 pr-10 rounded-xl bg-neutral-50 hover:bg-neutral-100 border border-neutral-300 focus:border-[#FF6A00] focus:outline-none text-sm font-bold text-neutral-800 appearance-none cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: gpsDetectedCity ? `Usar GPS · ${gpsDetectedCity}` : "Selecionar outra cidade"
												}), availableCities.map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: city,
													children: city
												}, city))]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "pointer-events-none w-4 h-4 text-neutral-500 absolute right-3.5 top-1/2 -translate-y-1/2" })]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientFoodCarousel, {
								variant: "empty-region",
								configuracoes: data.configuracoes
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [featuredProducts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center justify-between gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-xl bg-[#FF6A00] text-white flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-lg sm:text-xl font-extrabold text-neutral-900 leading-tight",
											children: "Destaques"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-500",
											children: "Toque em qualquer produto para pedir agora"
										})]
									})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4",
								children: featuredProducts.map(({ loja, item, precoAntigo, precoNovo }) => {
									const prodFrete = getStoreFreightInfo(loja, { subtotal: precoNovo });
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSelectedProductModal({
											loja,
											item,
											precoAntigo
										}),
										className: "group cursor-pointer text-left w-full min-w-0 bg-white rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-[#FFD6BA] hover:border-[#FF6A00] hover:translate-y-0.5 active:scale-[0.98] hover:shadow-lg transition-all flex flex-col shadow-xs relative",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute top-2 left-2 z-10 px-2 py-0.5 rounded-lg bg-[#FF6A00] text-white text-[9px] sm:text-[10px] font-extrabold tracking-wide shadow-sm",
												children: "OFERTA"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute top-2 right-2 z-10 px-2 py-0.5 rounded-lg bg-black/70 text-white text-[9px] font-extrabold opacity-0 group-hover:opacity-100 transition-opacity",
												children: "CLIQUE PARA VER"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-full aspect-square bg-[#FFF0E6] overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: resolveProductImageUrl(item, loja),
													alt: item.nome,
													className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex-1 p-2.5 sm:p-3 bg-gradient-to-b from-white to-[#FFF8F3] flex flex-col justify-between gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[10px] font-bold text-[#FF6A00] truncate",
														children: loja.nome
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "font-extrabold text-xs sm:text-sm text-neutral-900 line-clamp-2 leading-tight mt-0.5",
														children: item.nome
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "pt-1 border-t border-[#FFE5D4] space-y-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-baseline justify-between gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] text-neutral-400 line-through font-mono-num",
															children: formatBRL(precoAntigo)
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-sm font-black text-[#FF6A00] font-mono-num",
															children: formatBRL(precoNovo)
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: `text-[10px] font-extrabold truncate ${prodFrete.isGratis ? "text-emerald-600" : prodFrete.foraAreaEntrega ? "text-red-600" : "text-neutral-600"}`,
														children: prodFrete.labelCurta
													})]
												})]
											})
										]
									}, `destaque-prod-${loja.id}-${item.id}`);
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-3 pt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-lg sm:text-xl font-extrabold text-neutral-900 leading-tight",
										children: "Lista de Lojas"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-500",
										children: "Toque em uma loja para abrir o cardápio"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSelectedCategory(cat),
											className: `h-8 sm:h-9 px-3 rounded-xl text-xs font-bold transition-colors ${selectedCategory === cat ? "bg-[#FF6A00] text-white" : "bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1]"}`,
											children: cat
										}, cat))
									})]
								}),
								lojasDentroRaio.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-600",
										children: [
											"Nenhuma loja encontrada nessa categoria dentro de ",
											clientMaxRadiusKm,
											" km."
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientFoodCarousel, {
										variant: "empty-region",
										configuracoes: data.configuracoes
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-col gap-3",
									children: lojasDentroRaio.map(({ loja: l, distKm, routeLoading }) => {
										const rating = getStoreRating(l.id);
										const storeFrete = getStoreFreightInfo(l, { distKm });
										const isCalc = routeLoading || Boolean(storeFrete.isCalculating);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleSelectLoja(l),
											className: `w-full text-left rounded-2xl p-3.5 sm:p-4 flex items-center gap-3.5 sm:gap-4 transition-all shadow-2xs hover:shadow-md border-2 ${l.ativa ? "bg-white hover:bg-[#FFF8F3] border-[#FFD6BA] hover:border-emerald-500" : "bg-neutral-50/90 hover:bg-neutral-100/90 border-red-200 hover:border-red-400 opacity-60 saturate-50"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col items-center gap-1 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreListLogo, {
													src: resolveStoreImageUrl(l),
													alt: l.nome,
													ativa: l.ativa
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-extrabold tracking-wide whitespace-nowrap ${l.ativa ? "bg-emerald-600 text-white" : "bg-red-600 text-white"}`,
													children: l.ativa ? "Loja aberta" : "Loja fechada"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex-1 min-w-0 space-y-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex items-center justify-between gap-2",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
															className: "font-extrabold text-sm sm:text-base md:text-lg text-neutral-900 truncate",
															children: l.nome
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-x-2 gap-y-0.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: `inline-flex items-center gap-1 text-xs font-extrabold ${isCalc ? "text-neutral-500" : storeFrete.isGratis ? "text-emerald-600" : storeFrete.foraAreaEntrega || storeFrete.routeUnavailable ? "text-red-600" : "text-[#FF6A00]"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-3.5 h-3.5 shrink-0" }), isCalc ? "Calculando frete..." : storeFrete.labelCurta]
														}), !isCalc && storeFrete.freteGratisAcimaLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-md",
															children: storeFrete.freteGratisAcimaLabel
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs sm:text-sm font-medium text-neutral-600 truncate",
														children: l.categoria
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs font-bold",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1 text-[#FF6A00]",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-3.5 h-3.5 fill-[#FF6A00] text-[#FF6A00] shrink-0" }), rating]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-neutral-300",
																children: "·"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1 text-emerald-700",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }), l.tempoEntrega]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-neutral-300",
																children: "·"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-lg",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 text-emerald-600 shrink-0" }), distKm !== null ? formatStoreDistanceKm(distKm) : isCalc ? "Calculando..." : "-- km"]
															})
														]
													})
												]
											})]
										}, `lista-${l.id}`);
									})
								}),
								lojasForaRaioCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex items-center gap-2.5 text-xs text-amber-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
											"Fora da área de entrega - só atendemos até ",
											clientMaxRadiusKm,
											" km"
										] }),
										" ",
										"(",
										lojasForaRaioCount,
										" loja(s) acima de ",
										clientMaxRadiusKm,
										" km ocultada(s))."
									] })]
								})
							]
						})] })
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: menuSectionRef,
					id: "cardapio-loja-selecionada",
					className: "space-y-4 scroll-mt-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [showBackButtons ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setStoreMenuOpen(false),
							className: "h-10 px-4 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1] text-xs font-extrabold inline-flex items-center gap-2 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), "Voltar para Lojas"]
						}) : isGuestMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setStoreMenuOpen(false),
							className: "h-10 px-4 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1] text-xs font-extrabold inline-flex items-center gap-2 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4" }), "Lojas"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl",
							children: currentLojaDistKm !== null ? `${formatStoreDistanceKm(currentLojaDistKm)} de você` : isCurrentFreteCalculating ? "Calculando rota..." : "Rota indisponível"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:col-span-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-[#FFD6BA] rounded-2xl p-4 sm:p-5 space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 border-b border-[#FFF0E6] pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreListLogo, {
											src: resolveStoreImageUrl(currentLoja),
											alt: currentLoja.nome,
											ativa: currentLoja.ativa
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs font-bold text-[#FF6A00]",
													children: ["Cardápio · ", currentLoja.categoria]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-lg sm:text-xl font-bold text-neutral-900 truncate",
													children: currentLoja.nome
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2 text-xs font-bold mt-0.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center gap-1 text-[#FF6A00]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-3.5 h-3.5 fill-[#FF6A00] text-[#FF6A00]" }), getStoreRating(currentLoja.id)]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-neutral-300",
															children: "·"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center gap-1 text-emerald-700",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-emerald-600" }), currentLoja.tempoEntrega]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-neutral-300",
															children: "·"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-extrabold ${isCurrentFreteCalculating ? "bg-neutral-50 border-neutral-200 text-neutral-600" : tipoEntrega === "RETIRADA" || taxaEntrega <= 0 ? "bg-emerald-50 border-emerald-200 text-emerald-700" : foraAreaEntrega || currentLojaRouteError ? "bg-red-50 border-red-200 text-red-700" : "bg-[#FFF0E6] border-[#FFD6BA] text-[#FF6A00]"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-3 h-3 shrink-0" }), tipoEntrega === "RETIRADA" ? "Retirada: Grátis" : isCurrentFreteCalculating ? "Calculando frete..." : currentLojaRouteError ? "Rota indisponível" : foraAreaEntrega ? "Fora da área de entrega" : taxaEntrega <= 0 ? "Frete: GRÁTIS" : `Frete: ${formatBRL(taxaEntrega)}`]
														}),
														localCurrentLojaFreight.freteGratisAcimaLabel && tipoEntrega !== "RETIRADA" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-extrabold bg-emerald-50 border-emerald-200 text-emerald-700",
															children: localCurrentLojaFreight.freteGratisAcimaLabel
														}),
														isFarmaciaCategory(currentLoja.categoria) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-neutral-300",
															children: "·"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-extrabold bg-blue-50 border-blue-200 text-blue-700",
															children: "Entrega com senha de confirmação"
														})] }),
														isSupermercadoCategory(currentLoja.categoria, platformRules.categoriasLimitePeso) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-neutral-300",
															children: "·"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-extrabold ${currentLoja.usaEntregadorProprio ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-[#FFF0E6] border-[#FFD6BA] text-[#FF6A00]"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "w-3 h-3" }), currentLoja.usaEntregadorProprio ? currentLoja.limitePesoKg ? `Entregador próprio · até ${formatWeightKg(currentLoja.limitePesoKg)}` : "Entregador próprio · sem trava de peso" : `Limite ${formatWeightKg(platformRules.limitePesoSupermercadoKg)} · Entregador BTMFood`]
														})] })
													]
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0 ${currentLoja.ativa ? "bg-emerald-600 text-white" : "bg-red-600 text-white"}`,
										children: currentLoja.ativa ? "Loja aberta" : "Loja fechada"
									})]
								}), (() => {
									const isDeliveryStore = isDeliveryCategory(currentLoja.categoria);
									const menuCategories = isDeliveryStore ? Array.from(new Set(currentLoja.cardapio.map((it) => (it.categoriaCardapio || "").trim()).filter(Boolean))) : [];
									const activeMenuCat = selectedMenuCategory !== "Todos" && menuCategories.includes(selectedMenuCategory) ? selectedMenuCategory : "Todos";
									const displayedItems = activeMenuCat === "Todos" ? currentLoja.cardapio : currentLoja.cardapio.filter((it) => (it.categoriaCardapio || "").trim() === activeMenuCat);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [menuCategories.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-1.5 overflow-x-auto pb-1",
										children: ["Todos", ...menuCategories].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSelectedMenuCategory(cat),
											className: `h-8 px-3 rounded-xl text-xs font-extrabold whitespace-nowrap border transition-colors ${activeMenuCat === cat ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA] hover:border-[#FF6A00]"}`,
											children: cat
										}, cat))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-3.5",
										children: displayedItems.map((item) => {
											const qtd = cartEntries.filter((c) => c.item.id === item.id).reduce((s, c) => s + c.qtd, 0);
											const isClientMonta = item.modoMontagem === "CLIENTE_MONTA" && Array.isArray(item.opcoesMontagem) && item.opcoesMontagem.length > 0;
											const thumbSrc = resolveProductImageUrl(item, currentLoja);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-white border border-[#FFD6BA] hover:border-[#FF6A00] rounded-2xl p-3 flex items-stretch gap-3 transition-colors shadow-2xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setSelectedProductModal({
														loja: currentLoja,
														item
													}),
													"aria-label": `Ver detalhes de ${item.nome}`,
													className: "shrink-0 cursor-pointer text-left",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItemSquarePhoto, {
														src: thumbSrc,
														alt: item.nome
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex-1 min-w-0 flex flex-col justify-between gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => setSelectedProductModal({
																loja: currentLoja,
																item
															}),
															className: "text-left cursor-pointer",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
																className: "font-bold text-sm text-neutral-900 leading-snug line-clamp-1",
																children: item.nome
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs text-neutral-500 line-clamp-2 mt-0.5 leading-relaxed",
																children: item.descricao
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap items-center gap-1 mt-1",
															children: [
																isDeliveryStore && item.categoriaCardapio ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "inline-flex items-center gap-1 text-[10px] font-extrabold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFD6BA] px-1.5 py-0.5 rounded-md",
																	children: item.categoriaCardapio
																}) : null,
																item.pesoKg && item.pesoKg > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "inline-flex items-center gap-1 text-[10px] font-extrabold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFD6BA] px-1.5 py-0.5 rounded-md",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "w-2.5 h-2.5" }), formatWeightKg(item.pesoKg)]
																}) : null,
																isClientMonta && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-md",
																	children: "Você monta"
																})
															]
														}) }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-between gap-2 pt-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "min-w-0",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "font-mono-num font-bold text-sm text-[#FF6A00]",
																	children: formatBRL(item.preco)
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: `text-[10px] font-extrabold truncate ${isCurrentFreteCalculating ? "text-neutral-500" : tipoEntrega === "RETIRADA" || taxaEntrega <= 0 ? "text-emerald-600" : foraAreaEntrega || currentLojaRouteError ? "text-red-600" : "text-neutral-600"}`,
																	children: tipoEntrega === "RETIRADA" ? "Retirada: Grátis" : isCurrentFreteCalculating ? "Calculando frete..." : currentLojaRouteError ? "Rota indisponível" : foraAreaEntrega ? "Fora da área" : taxaEntrega <= 0 ? "Frete: GRÁTIS" : `Frete: ${formatBRL(taxaEntrega)}`
																})]
															}), qtd > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-1.5 bg-[#FFF0E6] rounded-xl p-1 shrink-0",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																		type: "button",
																		onClick: () => handleChangeBaseItemQtd(item.id, -1),
																		className: "w-7 h-7 rounded-lg bg-[#FF6A00] text-white flex items-center justify-center hover:bg-[#E55F00]",
																		"aria-label": `Remover ${item.nome}`,
																		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "w-3.5 h-3.5" })
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "w-5 text-center font-mono-num font-bold text-xs text-[#FF6A00]",
																		children: qtd
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																		type: "button",
																		onClick: () => handleOpenAddMenuItem(item),
																		className: "w-7 h-7 rounded-lg bg-[#FF6A00] flex items-center justify-center text-white hover:bg-[#E55F00]",
																		"aria-label": `Adicionar mais ${item.nome}`,
																		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" })
																	})
																]
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: !isGuestMode && !currentLoja.ativa,
																onClick: () => handleOpenAddMenuItem(item),
																className: "h-8 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold disabled:opacity-40 whitespace-nowrap shrink-0",
																children: isClientMonta ? "Montar" : "Adicionar"
															})]
														})
													]
												})]
											}, item.id);
										})
									})] });
								})()]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							id: "cliente-checkout-panel",
							className: "lg:col-span-4 bg-white border border-[#FFD6BA] rounded-2xl p-3.5 sm:p-5 space-y-4 sm:space-y-5 lg:sticky lg:top-20 shadow-xs min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-[#FFF0E6] pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-5 h-5 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-base font-bold text-[#FF6A00]",
											children: "Seu Pedido"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono-num font-bold text-[#FF6A00] bg-[#FFF0E6] px-2.5 py-1 rounded-lg",
										children: [cartEntries.reduce((a, b) => a + b.qtd, 0), " itens"]
									})]
								}),
								activeCliente && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl px-3 py-2.5 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs sm:text-sm font-extrabold text-neutral-900",
										children: [
											"Cliente: ",
											activeCliente.nome,
											activeCliente.cpf ? ` (${activeCliente.cpf})` : ""
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: activeClienteHasValidCpf ? "text-emerald-700" : "text-red-600",
											children: activeClienteHasValidCpf ? `CPF verificado: ${activeCliente.cpf}` : "CPF obrigatório para pedir"
										}), activeCliente.emailVerificado ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-emerald-700",
											children: "E-mail confirmado"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setPendingVerify({
												email: activeCliente.email,
												tipo: "CLIENTE",
												targetId: activeCliente.id,
												nome: activeCliente.nome
											}),
											className: "text-amber-700 font-bold underline",
											children: "Confirmar e-mail"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-[#FF6A00]",
										children: "Como deseja receber?"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setTipoEntrega("ENTREGA");
												setWaitingDriverNotice(false);
											},
											className: `h-11 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${tipoEntrega === "ENTREGA" ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA] hover:bg-[#FFE3D1]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4 shrink-0" }), "Entrega"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setTipoEntrega("RETIRADA");
												setWaitingDriverNotice(false);
											},
											className: `h-11 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${tipoEntrega === "RETIRADA" ? "bg-emerald-600 text-white border-emerald-600" : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4 shrink-0" }), "Retirar · GRÁTIS"]
										})]
									})]
								}),
								foraAreaEntrega && tipoEntrega === "ENTREGA" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-red-50 border-2 border-red-400 rounded-2xl p-4 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2.5 text-xs text-red-900",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-bold leading-relaxed",
											children: [
												"Fora da área de entrega (acima de ",
												currentLojaMaxRadiusKm,
												" km). Você pode retirar seu pedido no local com FRETE GRÁTIS."
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setTipoEntrega("RETIRADA");
											setWaitingDriverNotice(false);
										},
										className: "w-full h-10 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors",
										children: "RETIRAR NO LOCAL - FRETE GRÁTIS"
									})]
								}),
								!foraAreaEntrega && noDriversAvailable && tipoEntrega === "ENTREGA" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-amber-50 border-2 border-amber-400 rounded-2xl p-4 space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-2.5 text-xs text-amber-950",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-amber-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-bold leading-relaxed",
												children: "Desculpe! Estamos tentando localizar um entregador para você. Você pode retirar seu pedido no local com FRETE GRÁTIS ou aguardar um pouco."
											})]
										}),
										waitingDriverNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-bold text-amber-800 bg-white/80 border border-amber-200 rounded-xl px-3 py-2",
											children: "Procurando entregador próximo à loja... Assim que um entregador ficar online, liberaremos a entrega automaticamente."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setTipoEntrega("RETIRADA");
													setWaitingDriverNotice(false);
												},
												className: "w-full h-10 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors",
												children: "RETIRAR NO LOCAL - FRETE GRÁTIS"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: busy || quoteLoading,
												onClick: () => {
													setWaitingDriverNotice(true);
													setQuoteCheckTick((t) => t + 1);
													onRefresh();
												},
												className: "w-full h-10 px-3 rounded-xl bg-white border-2 border-[#FF6A00] text-[#FF6A00] hover:bg-[#FFF0E6] text-xs font-extrabold transition-colors",
												children: "AGUARDAR ENTREGADOR"
											})]
										})
									]
								}),
								tipoEntrega === "ENTREGA" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3 space-y-2.5 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-extrabold text-[#FF6A00] inline-flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" }), "Endereço de Entrega:"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: openEnderecosScreen,
												className: "text-[11px] font-extrabold text-[#FF6A00] underline hover:text-[#E55F00] text-left cursor-pointer",
												children: "Trocar / Adicionar endereço"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-white border border-[#FFE5D4] rounded-lg px-3 py-2.5 space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-extrabold text-neutral-900",
														children: activeSavedAddress?.apelido || "Endereço selecionado"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-neutral-400 font-bold",
														children: "-"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `px-2 py-0.5 rounded-md text-[10px] font-extrabold shrink-0 ${isEstradaDeChaoTravada ? "bg-red-100 text-red-900" : estradaDeChaoDraft ? "bg-amber-100 text-amber-900" : "bg-emerald-100 text-emerald-800"}`,
														children: isEstradaDeChaoTravada ? "Estrada de chão (TRAVADO)" : estradaDeChaoDraft ? "Estrada de chão" : "Estrada pavimentada"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-medium text-neutral-700 leading-snug break-words",
												children: customEndereco?.trim() || activeSavedAddress?.endereco || activeCliente?.enderecoPadrao || "Nenhum endereço selecionado"
											})]
										}),
										savedAddresses.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5 pt-1 border-t border-[#FFD6BA]/70",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-bold text-neutral-600",
												children: "Seus endereços salvos (toque para trocar):"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "space-y-1.5",
												children: savedAddresses.map((addr) => {
													const isSel = addr.id === (activeSavedAddress?.id ?? "");
													const kind = detectAddressKind(addr);
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: busy,
														onClick: () => void handleSelectSavedAddress(addr, { preserveFreight: true }),
														className: `w-full text-left px-2.5 py-2 rounded-lg border flex items-center justify-between gap-2 transition-colors cursor-pointer ${isSel ? "bg-[#FFF0E6] border-[#FF6A00]" : "bg-white border-[#FFD6BA] hover:border-[#FF6A00]"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2 min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "w-7 h-7 rounded-lg bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center shrink-0",
																children: kind === "CASA" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-3.5 h-3.5" }) : kind === "TRABALHO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5" })
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "min-w-0",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "font-extrabold text-neutral-900 text-xs truncate",
																	children: addr.apelido
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-[11px] text-neutral-600 truncate",
																	children: addr.endereco
																})]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `px-2 py-0.5 rounded-md text-[10px] font-extrabold shrink-0 ${addr.estradaDeChao ? "bg-amber-100 text-amber-900" : "bg-emerald-100 text-emerald-800"}`,
															children: addr.estradaDeChao ? "Estrada de chão" : "Pavimentada"
														})]
													}, addr.id);
												})
											})]
										}),
										estradaDeChaoDraft && !bloqueadoClimaEstradaChao && serverQuote?.climaResumo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Previsão do tempo: ", serverQuote.climaResumo] })]
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-900 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-extrabold inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4 text-emerald-600 shrink-0" }), "Retirar no local — FRETE GRÁTIS"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-emerald-800",
										children: ["Endereço da loja: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: currentLoja?.endereco })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "text-xs font-semibold text-[#FF6A00] inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "w-3.5 h-3.5" }), "Cupom de Desconto (opcional)"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												placeholder: "Ex: BTMFOOD5, BTMFOOD10, FRETEGRATIS",
												value: cupomInput,
												onChange: (e) => setCupomInput(e.target.value.toUpperCase()),
												className: "flex-1 min-w-0 h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/30 text-xs font-mono-num font-bold uppercase focus:outline-none focus:border-[#FF6A00]"
											}), appliedCupom ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setAppliedCupom("");
													setCupomInput("");
												},
												className: "h-10 px-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold shrink-0",
												children: "Remover"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: !cupomInput.trim(),
												onClick: () => setAppliedCupom(cupomInput.trim().toUpperCase()),
												className: "h-10 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold disabled:opacity-40 shrink-0",
												children: "Aplicar"
											})]
										}),
										serverQuote?.cupomMensagem && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `text-[11px] font-bold ${serverQuote.cupomValido ? "text-emerald-700" : "text-red-600"}`,
											children: serverQuote.cupomMensagem
										})
									]
								}),
								bloqueadoClimaEstradaChao && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-red-50 border-2 border-red-400 rounded-2xl p-4 space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2.5 text-xs text-red-900",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-5 h-5 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold leading-relaxed",
											children: serverQuote?.mensagemClima || HEAVY_RAIN_DIRT_ROAD_MSG
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => openEnderecosScreen(),
											className: "w-full h-10 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors",
											children: "Escolher endereço em Estrada pavimentada"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setTipoEntrega("RETIRADA"),
											className: "w-full h-10 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors",
											children: "RETIRAR NA LOJA - FRETE GRÁTIS"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold text-[#FF6A00]",
											children: "Forma de Pagamento"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-3 gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setFormaPagamento("PIX"),
													className: `h-14 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-colors ${formaPagamento === "PIX" ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA] hover:bg-[#FFE3D1]"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-4 h-4" }), "Pix"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setFormaPagamento("CARTAO"),
													className: `h-14 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-colors ${formaPagamento === "CARTAO" ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA] hover:bg-[#FFE3D1]"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4" }), "Cartão"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: tipoEntrega !== "RETIRADA",
													onClick: () => {
														if (tipoEntrega === "RETIRADA") setFormaPagamento("DINHEIRO");
													},
													title: tipoEntrega === "RETIRADA" ? "Pagar em dinheiro ao retirar na loja" : "Dinheiro disponível apenas para retirada na loja",
													className: `h-14 rounded-xl border text-[11px] font-bold flex flex-col items-center justify-center gap-1 transition-colors ${formaPagamento === "DINHEIRO" && tipoEntrega === "RETIRADA" ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA] hover:bg-[#FFE3D1]"} disabled:opacity-40 disabled:cursor-not-allowed`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, { className: "w-4 h-4" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dinheiro" }),
														tipoEntrega !== "RETIRADA" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[9px] leading-none",
															children: "Só retirada"
														})
													]
												})
											]
										}),
										formaPagamento === "CARTAO" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3 space-y-3 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2 flex-wrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 flex-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[11px] font-bold text-neutral-600 block",
															children: "Meu cartão atual:"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-extrabold text-neutral-900 truncate block",
															children: selectedCard ? `${selectedCard.apelido ? `${selectedCard.apelido} · ` : ""}${selectedCard.brand} final ${selectedCard.last4}` : "Nenhum cartão salvo"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															setShowAddCardForm((v) => !v);
															setCardFormError(null);
														},
														className: "h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-extrabold inline-flex items-center justify-center whitespace-nowrap shrink-0 transition-colors",
														children: showAddCardForm ? "Fechar" : "+ Adicionar novo cartão"
													})]
												}),
												savedCards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "grid grid-cols-2 gap-2",
													children: savedCards.map((card) => {
														const isSelected = selectedCard?.id === card.id;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: `relative rounded-xl border-2 p-2.5 transition-all ${isSelected ? "bg-[#FFF0E6] border-[#FF6A00] text-[#FF6A00] shadow-xs" : "bg-white border-[#FFD6BA] text-neutral-800 hover:border-[#FF6A00]/60"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => setSelectedCardId(card.id),
																className: "w-full text-left pr-5",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex items-center gap-1.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "font-extrabold text-xs truncate",
																		children: [
																			card.brand,
																			" final ",
																			card.last4
																		]
																	})]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																	className: "text-[10px] text-neutral-600 truncate mt-0.5",
																	children: [
																		card.apelido || card.holderName,
																		" · Val ",
																		card.expiry
																	]
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-label": `Remover cartão ${card.brand} final ${card.last4}`,
																onClick: () => handleRemoveSavedCard(card.id),
																className: "absolute top-1.5 right-1.5 w-5 h-5 rounded-md text-neutral-400 hover:text-red-600 hover:bg-red-50 flex items-center justify-center",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
															})]
														}, card.id);
													})
												}),
												showAddCardForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
													onSubmit: handleSaveNewCard,
													className: "bg-white border border-[#FFD6BA] rounded-xl p-3 space-y-2.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-extrabold text-[#FF6A00]",
															children: "Cadastrar novo cartão"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-2",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "text",
																	inputMode: "numeric",
																	placeholder: "Número do cartão",
																	value: cardForm.numero,
																	onChange: (e) => setCardForm((f) => ({
																		...f,
																		numero: formatCardNumberInput(e.target.value)
																	})),
																	className: "w-full h-10 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3]/50 text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "text",
																	placeholder: "Nome impresso no cartão",
																	value: cardForm.nome,
																	onChange: (e) => setCardForm((f) => ({
																		...f,
																		nome: e.target.value
																	})),
																	className: "w-full h-10 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3]/50 text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "grid grid-cols-2 gap-2",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																		type: "text",
																		inputMode: "numeric",
																		placeholder: "Validade (MM/AA)",
																		value: cardForm.validade,
																		onChange: (e) => setCardForm((f) => ({
																			...f,
																			validade: formatCardExpiryInput(e.target.value)
																		})),
																		className: "w-full h-10 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3]/50 text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
																		inputMode: "numeric",
																		maxLength: 4,
																		placeholder: "CVV",
																		value: cardForm.cvv,
																		onChange: (e) => setCardForm((f) => ({
																			...f,
																			cvv: e.target.value.replace(/\D/g, "").slice(0, 4)
																		})),
																		className: "w-full h-10 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3]/50 text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
																	})]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "text",
																	placeholder: "Apelido do cartão (ex: Meu Nubank)",
																	value: cardForm.apelido,
																	onChange: (e) => setCardForm((f) => ({
																		...f,
																		apelido: e.target.value
																	})),
																	className: "w-full h-10 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3]/50 text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
																})
															]
														}),
														cardFormError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] font-bold text-red-600",
															children: cardFormError
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "submit",
															className: "w-full h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold tracking-wide transition-colors",
															children: "SALVAR CARTÃO"
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-2 gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setCardMode("CREDITO"),
														className: `h-11 rounded-xl border-2 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all ${cardMode === "CREDITO" ? "bg-[#FF6A00] text-white border-[#FF6A00] shadow-xs" : "bg-white text-neutral-800 border-[#FFD6BA] hover:border-[#FF6A00]"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CRÉDITO" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															setCardMode("DEBITO");
															setParcelasCartao(1);
														},
														className: `h-11 rounded-xl border-2 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all ${cardMode === "DEBITO" ? "bg-[#FF6A00] text-white border-[#FF6A00] shadow-xs" : "bg-white text-neutral-800 border-[#FFD6BA] hover:border-[#FF6A00]"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DÉBITO" })]
													})]
												}),
												cardMode === "DEBITO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-white border-2 border-[#FF6A00] rounded-xl px-3 py-2.5 flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "font-extrabold text-neutral-900",
														children: "1x à vista no débito"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] font-mono-num text-neutral-600",
														children: ["1x de ", formatBRL(cardChargeBase)]
													})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] font-extrabold text-emerald-700 shrink-0",
														children: "À vista"
													})]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "space-y-1.5",
													children: cardInstallmentOptions.map((opt) => {
														const isSelected = parcelasCartao === opt.parcelas;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => setParcelasCartao(opt.parcelas),
															className: `w-full rounded-xl border-2 px-3 py-2.5 text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${isSelected ? "bg-[#FFF0E6] border-[#FF6A00]" : "bg-white border-[#FFD6BA] hover:border-[#FF6A00]/60"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "min-w-0",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-xs font-extrabold text-neutral-900 font-mono-num",
																	children: opt.parcelas === 1 ? `1x de ${formatBRL(opt.valorParcela)}` : `${opt.parcelas}x de ${formatBRL(opt.valorParcela)} - Total ${formatBRL(opt.totalComJuros)}`
																})
															}), opt.parcelas === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[11px] font-extrabold text-emerald-700 shrink-0",
																children: "À vista"
															})]
														}, opt.parcelas);
													})
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-t border-[#FFF0E6] pt-3 space-y-2 text-sm",
									children: [quoteError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2",
										children: quoteError
									}), cartEntries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-neutral-600 py-3 px-3 bg-[#FFF0E6]/60 border border-[#FFD6BA] rounded-xl space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: `font-extrabold ${isCurrentFreteCalculating ? "text-neutral-500" : tipoEntrega === "RETIRADA" || taxaEntrega <= 0 ? "text-emerald-600" : foraAreaEntrega || currentLojaRouteError ? "text-red-600" : "text-[#FF6A00]"}`,
												children: tipoEntrega === "RETIRADA" ? "Retirada: Grátis" : isCurrentFreteCalculating ? "Calculando frete..." : currentLojaRouteError ? "Rota indisponível" : foraAreaEntrega ? "Fora da área de entrega" : taxaEntrega <= 0 ? "Frete: GRÁTIS" : `Frete: ${formatBRL(taxaEntrega)}`
											}),
											localCurrentLojaFreight.freteGratisAcimaLabel && tipoEntrega !== "RETIRADA" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-bold text-emerald-700",
												children: localCurrentLojaFreight.freteGratisAcimaLabel
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Escolha os itens do cardápio para calcular seu pedido." })
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										cartEntries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 text-xs text-neutral-700",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-medium text-neutral-800 block truncate",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
																className: "font-mono-num text-[#FF6A00]",
																children: [entry.qtd, "x"]
															}),
															" ",
															entry.item.nome
														]
													}),
													entry.montagemEscolha && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] text-neutral-500 block truncate",
														children: entry.montagemEscolha
													}),
													entry.pesoUnitarioKg > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] text-neutral-500 font-semibold",
														children: formatWeightKg(entry.pesoUnitarioKg * entry.qtd)
													}) : null
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 shrink-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => handleChangeEntryQtd(entry.cartKey, -1),
														"aria-label": `Diminuir ${entry.item.nome}`,
														className: "w-6 h-6 rounded-md bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center hover:bg-[#FFE3D1]",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "w-3 h-3" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => handleChangeEntryQtd(entry.cartKey, 1),
														"aria-label": `Aumentar ${entry.item.nome}`,
														className: "w-6 h-6 rounded-md bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center hover:bg-[#FFE3D1]",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-num font-semibold min-w-[60px] text-right",
														children: formatBRL(entry.precoUnitario * entry.qtd)
													})
												]
											})]
										}, entry.cartKey)),
										isSupermercadoCategory(currentLoja?.categoria, platformRules.categoriasLimitePeso) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `rounded-xl p-3 border text-xs space-y-1.5 ${pesoExcedido ? "bg-red-50 border-2 border-red-400 text-red-900" : currentLoja?.usaEntregadorProprio ? "bg-emerald-50 border-emerald-200 text-emerald-900" : "bg-[#FFF8F3] border-[#FFD6BA] text-neutral-800"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2 font-extrabold",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "w-3.5 h-3.5 shrink-0" }),
															"Peso do pedido: ",
															formatWeightKg(pesoTotalKg)
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-num",
														children: pesoLimiteKg ? `Máx ${formatWeightKg(pesoLimiteKg)}` : "Sem limite"
													})]
												}),
												pesoLimiteKg && pesoLimiteKg > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-full h-2 rounded-full bg-white/80 overflow-hidden border border-black/10",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: `h-full transition-all ${pesoExcedido ? "bg-red-600" : "bg-[#FF6A00]"}`,
														style: { width: `${Math.min(100, Math.round(pesoTotalKg / pesoLimiteKg * 100))}%` }
													})
												}) : null,
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-semibold leading-snug",
													children: pesoExcedido ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-extrabold text-red-700",
														children: [pesoMensagem, " Use o botão “-” acima para retirar item."]
													}) : pesoMensagem
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between text-xs text-neutral-700 pt-2 border-t border-[#FFF0E6]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Subtotal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-num font-semibold",
												children: formatBRL(subtotalEfetivo)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between text-xs text-neutral-700",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tipoEntrega === "RETIRADA" ? "Retirada no local" : "Frete" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `font-mono-num font-extrabold ${isCurrentFreteCalculating ? "text-neutral-500" : (foraAreaEntrega || currentLojaRouteError) && tipoEntrega === "ENTREGA" ? "text-red-600" : tipoEntrega === "RETIRADA" || taxaEntrega <= 0 ? "text-emerald-600" : "text-neutral-900"}`,
												children: tipoEntrega === "RETIRADA" ? "Retirada: Grátis" : isCurrentFreteCalculating ? "Calculando frete..." : currentLojaRouteError ? "Rota indisponível" : foraAreaEntrega ? "Fora da área de entrega" : taxaEntrega <= 0 ? "GRÁTIS" : formatBRL(taxaEntrega)
											})]
										}),
										localCurrentLojaFreight.freteGratisAcimaLabel && tipoEntrega !== "RETIRADA" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1",
											children: localCurrentLojaFreight.freteGratisAcimaLabel
										}),
										descontoCupom > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between text-xs font-bold text-emerald-700",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Desconto do Cupom (",
												appliedCupom,
												")"
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-num",
												children: ["-", formatBRL(descontoCupom)]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between text-base font-extrabold text-[#FF6A00] pt-1.5 border-t border-[#FFF0E6]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "TOTAL A PAGAR" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-num text-[#FF6A00]",
												children: formaPagamento === "CARTAO" && cardMode === "CREDITO" && parcelasCartao > 1 && !usarCreditos ? formatBRL(selectedCardInstallment.totalComJuros) : formatBRL(totalExibidoCheckout)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF0E6]/75 border border-[#FFD6BA] rounded-xl p-3 space-y-2 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-bold text-[#FF6A00] inline-flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-3.5 h-3.5" }), "Seu saldo BTM"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "inline-flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "font-mono-num text-[#FF6A00]",
															children: showBalance ? formatBRL(clienteSaldoCreditos) : "R$ ••••••"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setShowBalance((v) => !v),
															"aria-label": showBalance ? "Esconder saldo" : "Mostrar saldo",
															className: "p-0.5 rounded-md hover:bg-[#FFD6BA]/60 text-[#FF6A00] transition-colors cursor-pointer",
															children: showBalance ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" })
														})]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [clienteSaldoCreditos > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "flex items-center gap-2 cursor-pointer select-none",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "checkbox",
															checked: usarCreditos,
															onChange: (e) => setUsarCreditos(e.target.checked),
															className: "w-4 h-4 accent-[#FF6A00] cursor-pointer"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-neutral-800 font-bold",
															children: "Usar saldo BTM neste pedido"
														})]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] text-neutral-500",
														children: "Sem saldo disponível."
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															resetAddBalanceModal();
															setAddBalanceOpen(true);
														},
														className: "text-[11px] font-extrabold text-[#FF6A00] hover:underline whitespace-nowrap shrink-0 cursor-pointer",
														children: "+ Adicionar saldo"
													})]
												}),
												creditoAplicadoEfetivo > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1.5 pt-1.5 border-t border-[#FFD6BA]/70",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex justify-between font-semibold text-neutral-700",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-num",
																children: formatBRL(totalExibidoCheckout)
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex justify-between font-bold text-emerald-700",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Desconto do saldo BTM" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-mono-num",
																children: ["-", formatBRL(creditoAplicadoEfetivo)]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: `rounded-lg px-2.5 py-1.5 font-extrabold text-xs ${valorRestantePagar <= 0 ? "bg-emerald-50 border border-emerald-200 text-emerald-700" : "bg-white border border-[#FFD6BA] text-[#FF6A00]"}`,
															children: valorRestantePagar <= 0 ? "Resta R$ 0,00 para pagar" : `Faltam ${formatBRL(formaPagamento === "CARTAO" && cardMode === "CREDITO" && parcelasCartao > 1 ? selectedCardInstallment.totalComJuros : valorRestantePagar)} - Pagar com ${formaPagamento === "PIX" ? "Pix" : formaPagamento === "CARTAO" ? "Cartão" : "Dinheiro"}`
														})
													]
												})
											]
										}),
										creditoAplicadoEfetivo > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between text-base font-extrabold text-[#FF6A00] pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Valor a pagar agora" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-num text-[#FF6A00]",
												children: formatBRL(formaPagamento === "CARTAO" && cardMode === "CREDITO" && parcelasCartao > 1 && valorRestantePagar > 0 ? selectedCardInstallment.totalComJuros : valorRestantePagar)
											})]
										})
									] })]
								}),
								(!activeClienteHasValidCpf || !activeClienteHasVerifiedEmail || checkoutCpfError) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-red-50 border-2 border-red-300 rounded-2xl p-3.5 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-extrabold text-red-700 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0" }), !activeClienteHasValidCpf ? "CPF obrigatório para pedir" : !activeClienteHasVerifiedEmail ? "Verifique seu email e clique no link para confirmar" : checkoutCpfError]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-red-600",
											children: !activeClienteHasValidCpf ? "Cadastre um CPF válido em \"Meu Cadastro\" para liberar o pedido." : !activeClienteHasVerifiedEmail ? "Abra o e-mail enviado pelo Firebase e clique no link de confirmação antes de finalizar o pedido." : pesoExcedido ? "Use o botão \"-\" ao lado dos itens no seu pedido para diminuir o peso." : "Escolha retirar no local com frete grátis ou aguarde um entregador."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap gap-2",
											children: [!activeClienteHasVerifiedEmail && activeCliente?.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setPendingVerify({
													email: activeCliente.email,
													tipo: "CLIENTE",
													targetId: activeCliente.id,
													nome: activeCliente.nome
												}),
												className: "h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold cursor-pointer",
												children: "Confirmar E-mail Agora"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: openPerfilScreen,
												className: "h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold cursor-pointer",
												children: "Meu Cadastro"
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sticky bottom-2 z-20 pt-1 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: submittingOrder || isCurrentFreteCalculating,
										onClick: () => void handleCheckout(),
										className: "w-full min-h-[54px] py-3.5 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm sm:text-base font-extrabold tracking-wide leading-snug shadow-lg shadow-[#FF6A00]/30 transition-all cursor-pointer",
										children: submittingOrder ? "Finalizando pedido..." : isCurrentFreteCalculating ? "Calculando frete..." : usarCreditos && creditoAplicadoEfetivo > 0 && valorRestantePagar <= 0 ? "FINALIZAR PEDIDO" : usarCreditos && creditoAplicadoEfetivo > 0 && valorRestantePagar > 0 ? formaPagamento === "PIX" ? `PAGAR ${formatBRL(valorRestantePagar)} COM PIX` : formaPagamento === "CARTAO" ? `PAGAR ${formatBRL(cardMode === "CREDITO" && parcelasCartao > 1 ? selectedCardInstallment.totalComJuros : valorRestantePagar)} COM CARTÃO` : "FINALIZAR PEDIDO" : formaPagamento === "PIX" ? `PAGAR ${formatBRL(totalExibidoCheckout)} COM PIX` : formaPagamento === "CARTAO" ? `PAGAR ${formatBRL(cardMode === "CREDITO" && parcelasCartao > 1 ? selectedCardInstallment.totalComJuros : totalExibidoCheckout)} COM CARTÃO` : "FINALIZAR PEDIDO"
									}), usarCreditos && creditoAplicadoEfetivo > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] leading-snug text-center font-semibold text-neutral-600 px-2",
										children: valorRestantePagar <= 0 ? `Você vai usar ${formatBRL(creditoAplicadoEfetivo)} do seu saldo BTM. Seu saldo ficará ${formatBRL(saldoRestanteAposPedido)} após o pedido.` : `${formatBRL(creditoAplicadoEfetivo)} será pago com seu saldo BTM. Seu saldo ficará ${formatBRL(saldoRestanteAposPedido)} após o pedido.`
									})]
								})
							]
						})]
					})]
				}),
				orderPaymentModal && (() => {
					const modalCardInstallment = orderPaymentModal.cardMode === "CREDITO" ? computeCardInstallmentDetails(orderPaymentModal.valor, orderPaymentModal.parcelas, platformRules.valorMinParcelamentoCartao) : computeCardInstallmentDetails(orderPaymentModal.valor, 1, platformRules.valorMinParcelamentoCartao);
					const modalDisplayValor = orderPaymentModal.tab === "CARTAO" && orderPaymentModal.cardMode === "CREDITO" && modalCardInstallment.parcelas > 1 ? modalCardInstallment.totalComJuros : orderPaymentModal.valor;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border-2 border-[#FF6A00] rounded-3xl max-w-md w-full shadow-2xl apk-modal-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0",
								children: [
									showBackButtons && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setOrderPaymentModal(null),
										className: "h-8 px-2.5 sm:px-3 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), "Fechar"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-extrabold leading-tight truncate",
											children: "Pagamento Seguro"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-white/85 truncate",
											children: [
												"Pedido #",
												orderPaymentModal.pedidoId,
												" · ",
												orderPaymentModal.lojaNome
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setOrderPaymentModal(null),
										className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer",
										"aria-label": "Fechar pagamento",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-4 sm:p-5 space-y-4 apk-modal-scroll",
								children: orderPaymentModal.approved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-4 text-center space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-10 h-10" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xl font-extrabold text-emerald-700",
												children: "Pagamento Aprovado!"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-neutral-600",
												children: [
													"Confirmamos seu pagamento de",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "font-mono-num text-neutral-900",
														children: formatBRL(modalDisplayValor)
													}),
													". Seu pedido #",
													orderPaymentModal.pedidoId,
													" já foi enviado para",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: orderPaymentModal.lojaNome }),
													"."
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setOrderPaymentModal(null),
											className: "w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold uppercase tracking-wide cursor-pointer",
											children: "Acompanhar meu pedido"
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-semibold text-neutral-500",
											children: ["Valor do pedido #", orderPaymentModal.pedidoId]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-3xl font-extrabold font-mono-num text-[#FF6A00]",
											children: formatBRL(modalDisplayValor)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: orderPaymentModal.loading,
											onClick: () => {
												setOrderPaymentModal((prev) => prev ? {
													...prev,
													tab: "PIX",
													error: null
												} : prev);
												if (!orderPaymentModal.payment || orderPaymentModal.payment.metodo !== "PIX" || orderPaymentModal.payment.status !== "PENDENTE" || !orderPaymentModal.payment.qrCode) generateOrderPix(orderPaymentModal.pedidoId);
											},
											className: `h-10 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${orderPaymentModal.tab === "PIX" ? "bg-[#FF6A00] border-[#FF6A00] text-white" : "bg-white border-[#FFD6BA] text-neutral-700 hover:bg-[#FFF0E6]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-4 h-4" }), "PIX Automático"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: orderPaymentModal.loading,
											onClick: () => setOrderPaymentModal((prev) => prev ? {
												...prev,
												tab: "CARTAO",
												error: null
											} : prev),
											className: `h-10 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${orderPaymentModal.tab === "CARTAO" ? "bg-[#FF6A00] border-[#FF6A00] text-white" : "bg-white border-[#FFD6BA] text-neutral-700 hover:bg-[#FFF0E6]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4" }), "Cartão"]
										})]
									}),
									orderPaymentModal.error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-red-50 border-2 border-red-300 px-3.5 py-2.5 text-xs text-red-800 space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-extrabold flex items-center gap-1.5 text-red-700",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0" }), orderPaymentModal.error.toLowerCase().includes("recusad") ? "Pagamento recusado" : "Atenção no pagamento"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold leading-snug",
											children: orderPaymentModal.error
										})]
									}),
									orderPaymentModal.tab === "PIX" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-3",
										children: orderPaymentModal.loading && (!orderPaymentModal.payment || orderPaymentModal.payment.metodo !== "PIX") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-8 flex flex-col items-center gap-3 text-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-8 h-8 text-[#FF6A00] animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-[#FF6A00]",
												children: "Gerando QR Code PIX..."
											})]
										}) : orderPaymentModal.payment && orderPaymentModal.payment.metodo === "PIX" && (orderPaymentModal.payment.qrCode || orderPaymentModal.payment.qrCodeBase64) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-4 flex flex-col items-center gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "bg-white p-3 rounded-2xl border border-[#FFD6BA] shadow-xs",
													children: orderPaymentModal.payment.qrCodeBase64 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: `data:image/png;base64,${orderPaymentModal.payment.qrCodeBase64}`,
														alt: "QR Code PIX",
														className: "w-48 h-48 object-contain"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QRCodeSVG, {
														value: orderPaymentModal.payment.qrCode || "",
														size: 192,
														level: "M",
														fgColor: "#111111",
														bgColor: "#FFFFFF"
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] font-semibold text-neutral-700 text-center",
													children: [
														"Escaneie o QR Code ou copie o código abaixo no app do seu banco. Assim que o pagamento for confirmado, o pedido muda sozinho para",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-emerald-700",
															children: "Pagamento Aprovado"
														}),
														"."
													]
												})]
											}),
											orderPaymentModal.payment.qrCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "text-xs font-extrabold text-[#FF6A00] block",
														children: "PIX Copia e Cola"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
														className: "block text-[10px] font-mono-num text-neutral-700 break-all bg-neutral-50 border border-[#FFD6BA] p-2.5 rounded-xl max-h-20 overflow-y-auto",
														children: orderPaymentModal.payment.qrCode
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => void handleCopyPixCode(orderPaymentModal.payment?.qrCode || ""),
														className: "w-full h-10 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer",
														children: copiedCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), "Código PIX copiado!"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-4 h-4" }), "Copiar PIX Copia e Cola"] })
													})
												]
											}),
											orderPaymentModal.payment.status === "RECUSADO" || orderPaymentModal.payment.status === "CANCELADO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-center gap-2 text-xs font-bold text-red-800 bg-red-50 border border-red-200 rounded-xl px-3 py-2.5 text-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: orderPaymentModal.payment.rejectionMessage || "Este código PIX expirou ou foi cancelado. Gere um novo PIX para pagar." })]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-center gap-2 text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 shrink-0 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Aguardando confirmação do pagamento..." })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 gap-2",
												children: [orderPaymentModal.payment.status !== "RECUSADO" && orderPaymentModal.payment.status !== "CANCELADO" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: orderPaymentModal.loading,
													onClick: () => void syncOrderPaymentStatus(orderPaymentModal.pedidoId, true),
													className: "w-full h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide disabled:opacity-50 cursor-pointer",
													children: orderPaymentModal.loading ? "Verificando pagamento..." : "Verificar pagamento agora"
												}), (orderPaymentModal.payment.status === "RECUSADO" || orderPaymentModal.payment.status === "CANCELADO") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: orderPaymentModal.loading,
													onClick: () => void generateOrderPix(orderPaymentModal.pedidoId),
													className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide disabled:opacity-50 cursor-pointer",
													children: orderPaymentModal.loading ? "Gerando novo PIX..." : "Gerar novo PIX"
												})]
											})
										] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-3 text-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-neutral-600",
												children: "Não foi possível carregar o QR Code PIX agora."
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: orderPaymentModal.loading,
												onClick: () => void generateOrderPix(orderPaymentModal.pedidoId),
												className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold uppercase tracking-wide disabled:opacity-50 cursor-pointer",
												children: "Tentar gerar PIX novamente"
											})]
										})
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: (e) => void handleSubmitOrderCardPayment(e),
										className: "space-y-3",
										children: [
											orderPaymentModal.payment?.metodo === "CARTAO" && orderPaymentModal.payment.status === "PENDENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-2 text-xs text-amber-900",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "font-extrabold flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 shrink-0 animate-pulse" }), "Pagamento em análise..."]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: orderPaymentModal.loading,
													onClick: () => void syncOrderPaymentStatus(orderPaymentModal.pedidoId, true),
													className: "w-full h-9 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold cursor-pointer",
													children: "Verificar status agora"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] px-3 py-2.5 flex items-center justify-between gap-2 text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-extrabold text-[#FF6A00]",
													children: orderPaymentModal.cardMode === "DEBITO" ? "Cartão de Débito" : "Cartão de Crédito"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-extrabold text-neutral-900 font-mono-num",
													children: modalCardInstallment.parcelas <= 1 ? `1x de ${formatBRL(modalCardInstallment.valorParcela)}` : `${modalCardInstallment.parcelas}x de ${formatBRL(modalCardInstallment.valorParcela)} - Total ${formatBRL(modalCardInstallment.totalComJuros)}`
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														inputMode: "numeric",
														value: orderCardForm.numero,
														onChange: (e) => setOrderCardForm((prev) => ({
															...prev,
															numero: formatCardNumberInput(e.target.value)
														})),
														placeholder: "Número do cartão",
														required: true,
														className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														value: orderCardForm.nome,
														onChange: (e) => setOrderCardForm((prev) => ({
															...prev,
															nome: e.target.value.toUpperCase()
														})),
														placeholder: "Nome impresso no cartão",
														required: true,
														className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-bold uppercase"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "grid grid-cols-2 gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															inputMode: "numeric",
															value: orderCardForm.validade,
															onChange: (e) => setOrderCardForm((prev) => ({
																...prev,
																validade: formatCardExpiryInput(e.target.value)
															})),
															placeholder: "Validade (MM/AA)",
															required: true,
															className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
															inputMode: "numeric",
															maxLength: 4,
															value: orderCardForm.cvv,
															onChange: (e) => setOrderCardForm((prev) => ({
																...prev,
																cvv: e.target.value.replace(/\D/g, "").slice(0, 4)
															})),
															placeholder: "CVV",
															required: true,
															className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														inputMode: "numeric",
														value: orderCardForm.cpf,
														onChange: (e) => setOrderCardForm((prev) => ({
															...prev,
															cpf: maskCpf(e.target.value)
														})),
														placeholder: "CPF do titular do cartão",
														required: true,
														className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "submit",
												disabled: orderPaymentModal.loading,
												className: "w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer",
												children: orderPaymentModal.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), "Processando pagamento..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 shrink-0" }),
													"PAGAR ",
													formatBRL(modalDisplayValor),
													" NO CARTÃO"
												] })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-neutral-500 text-center",
												children: "Pagamento criptografado e seguro dentro do app."
											})
										]
									})
								] })
							})]
						})
					});
				})(),
				customizingItem && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-md shadow-2xl apk-modal-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold text-white/85",
									children: "Monte seu pedido"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm sm:text-base font-extrabold truncate",
									children: customizingItem.nome
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCustomizingItem(null),
								className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 sm:p-5 space-y-4 apk-modal-scroll",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-neutral-600",
									children: [
										"Valor base: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-[#FF6A00]",
											children: formatBRL(customizingItem.preco)
										}),
										". Selecione os acompanhamentos/ingredientes desejados:"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: (customizingItem.opcoesMontagem ?? []).map((opt) => {
										const checked = selectedOptionIds.includes(opt.id);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: `flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${checked ? "bg-[#FFF0E6] border-[#FF6A00]" : "bg-white border-[#FFD6BA] hover:bg-[#FFF8F3]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked,
													onChange: (e) => {
														if (e.target.checked) setSelectedOptionIds((prev) => [...prev, opt.id]);
														else setSelectedOptionIds((prev) => prev.filter((id) => id !== opt.id));
													},
													className: "w-4 h-4 accent-[#FF6A00]"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold text-neutral-800 truncate",
													children: opt.nome
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-num text-xs font-extrabold text-[#FF6A00] shrink-0",
												children: opt.precoAdicional > 0 ? `+${formatBRL(opt.precoAdicional)}` : "Incluso"
											})]
										}, opt.id);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-bold text-neutral-700 block",
										children: "Observação opcional"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "Ex: Sem cebola, bem passado...",
										value: customObs,
										onChange: (e) => setCustomObs(e.target.value),
										className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] px-3.5 py-2.5 space-y-1 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-neutral-600",
											children: "Produto"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-num font-bold text-neutral-900",
											children: formatBRL((Number(customizingItem.preco) || 0) + (customizingItem.opcoesMontagem ?? []).filter((o) => selectedOptionIds.includes(o.id)).reduce((s, o) => s + (Number(o.precoAdicional) || 0), 0))
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-neutral-600",
											children: tipoEntrega === "RETIRADA" ? "Retirada" : "Frete"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-mono-num font-extrabold ${tipoEntrega === "RETIRADA" || taxaEntrega <= 0 ? "text-emerald-600" : foraAreaEntrega ? "text-red-600" : "text-neutral-900"}`,
											children: tipoEntrega === "RETIRADA" ? "Retirada: Grátis" : foraAreaEntrega ? "Fora da área" : taxaEntrega <= 0 ? "GRÁTIS" : formatBRL(taxaEntrega)
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleConfirmCustomize,
									className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer",
									children: [
										"Adicionar ao Carrinho ·",
										" ",
										formatBRL((Number(customizingItem.preco) || 0) + (customizingItem.opcoesMontagem ?? []).filter((o) => selectedOptionIds.includes(o.id)).reduce((s, o) => s + (Number(o.precoAdicional) || 0), 0))
									]
								})
							]
						})]
					})
				}),
				addBalanceOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-md shadow-2xl apk-modal-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm sm:text-base font-extrabold truncate",
									children: "Adicionar Saldo BTMFood"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									resetAddBalanceModal();
									setAddBalanceOpen(false);
								},
								className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 sm:p-5 space-y-4 apk-modal-scroll",
							children: [
								topUpStep === "SELECT" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-extrabold uppercase tracking-wide text-[#FF6A00]",
													children: "Pagar com PIX ou Cartão"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] font-bold text-neutral-500",
													children: [
														"Saldo atual:",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-emerald-700 font-mono-num",
															children: formatBRL(clienteSaldoCreditos)
														})
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-bold text-neutral-600 mb-1.5",
												children: "Escolha o valor:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-4 gap-1.5",
												children: [[
													"20",
													"50",
													"100"
												].map((val) => {
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															setTopUpCustomMode(false);
															setAddBalanceValue(val);
															setTopUpError(null);
														},
														className: `h-10 rounded-xl border text-xs font-extrabold transition-colors ${!topUpCustomMode && addBalanceValue === val ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA] hover:bg-[#FFE3CE]"}`,
														children: ["R$ ", val]
													}, val);
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setTopUpCustomMode(true);
														setTopUpError(null);
													},
													className: `h-10 rounded-xl border text-[11px] font-extrabold transition-colors px-1 ${topUpCustomMode ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-white text-neutral-700 border-[#FFD6BA] hover:bg-[#FFF8F2]"}`,
													children: "Outro valor"
												})]
											})] }),
											topUpCustomMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												step: "0.01",
												min: "1",
												max: "5000",
												value: addBalanceValue,
												onChange: (e) => {
													setAddBalanceValue(e.target.value);
													setTopUpError(null);
												},
												placeholder: "Digite o valor em R$ (ex: 35,00)",
												className: "w-full h-11 px-3 rounded-xl border-2 border-[#FFD6BA] focus:border-[#FF6A00] focus:outline-none bg-white text-sm font-mono-num font-bold"
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-bold text-neutral-600 mb-1.5",
												children: "Escolha como pagar:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-3 gap-1.5",
												children: [
													{
														id: "PIX",
														label: "PIX"
													},
													{
														id: "CREDITO",
														label: "Cartão de Crédito"
													},
													{
														id: "DEBITO",
														label: "Cartão de Débito"
													}
												].map((opt) => {
													const active = topUpMethod === opt.id;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															setTopUpMethod(opt.id);
															setTopUpError(null);
														},
														className: `min-h-11 px-2 py-1.5 rounded-xl border text-[11px] font-extrabold leading-tight flex flex-col items-center justify-center gap-1 transition-colors ${active ? "bg-[#FF6A00] text-white border-[#FF6A00] shadow-xs" : "bg-white text-neutral-700 border-[#FFD6BA] hover:bg-[#FFF8F2]"}`,
														children: [opt.id === "PIX" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-4 h-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-center",
															children: opt.label
														})]
													}, opt.id);
												})
											})] }),
											topUpError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700",
												children: topUpError
											}),
											topUpSuccessMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-bold text-emerald-700",
												children: topUpSuccessMsg
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: addBalanceBusy || parsedTopUpAmount < 1,
												onClick: () => void handleStartPaidTopUp(),
												className: "w-full min-h-12 px-4 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide shadow-md shadow-[#FF6A00]/20 disabled:opacity-50",
												children: addBalanceBusy ? "Preparando pagamento..." : `PAGAR ${formatBRL(parsedTopUpAmount)} E ADICIONAR SALDO`
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-neutral-500 text-center",
												children: "O saldo só entra na sua conta após o pagamento ser aprovado."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative flex items-center py-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 border-t border-[#FFD6BA]" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-3 text-[11px] font-extrabold uppercase text-neutral-400",
												children: "ou"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 border-t border-[#FFD6BA]" })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: (e) => void handleRedeemGiftCode(e),
										className: "rounded-2xl border-2 border-[#FFD6BA] bg-[#FFF8F2] p-3.5 space-y-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs sm:text-sm font-extrabold text-neutral-900",
													children: "Tem um cartão presente?"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-neutral-600",
												children: "Digite o código de 9 dígitos do seu Cartão Presente BTM (ex: BTM4X7K2P)."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												maxLength: 9,
												value: giftCodeInput,
												onChange: (e) => {
													const clean = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 9);
													setGiftCodeInput(clean);
													setGiftCodeError(null);
													setGiftCodeSuccess(null);
												},
												placeholder: "BTM4X7K2P",
												className: "w-full h-12 px-3 rounded-xl border-2 border-[#FFD6BA] focus:border-[#FF6A00] focus:outline-none bg-white text-center text-base font-mono-num font-extrabold tracking-[0.28em] uppercase text-neutral-900"
											}),
											giftCodeError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-extrabold text-red-700 text-center",
												children: giftCodeError
											}),
											giftCodeSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-extrabold text-emerald-700 text-center",
												children: giftCodeSuccess
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "submit",
												disabled: giftCodeBusy || giftCodeInput.length < 9,
												className: "w-full h-11 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-extrabold uppercase tracking-wide disabled:opacity-50",
												children: giftCodeBusy ? "Validando código..." : "RESGATAR CÓDIGO"
											})
										]
									})
								] }),
								topUpStep === "PIX" && pendingTopUpPix && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [showBackButtons ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setTopUpStep("SELECT");
													setPendingTopUpPix(null);
													setTopUpError(null);
												},
												className: "h-8 px-2.5 rounded-lg bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), "Voltar"]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 border border-emerald-300",
													children: "PIX"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-extrabold text-[#FF6A00] font-mono-num",
													children: formatBRL(pendingTopUpPix.valor)
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl border border-[#FFD6BA] bg-[#FFF8F2] p-4 flex flex-col items-center gap-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-extrabold text-neutral-800 text-center",
													children: "QR Code PIX"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "bg-white p-3 rounded-2xl border border-[#FFD6BA] shadow-xs flex items-center justify-center",
													children: pendingTopUpPix.qrCodeBase64 && /^[A-Za-z0-9+/=\s]+$/.test(pendingTopUpPix.qrCodeBase64) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: `data:image/png;base64,${pendingTopUpPix.qrCodeBase64.replace(/\s+/g, "")}`,
														alt: "QR Code PIX",
														className: "w-44 h-44 object-contain"
													}) : pendingTopUpPix.qrCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QRCodeSVG, {
														value: pendingTopUpPix.qrCode,
														size: 176
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-neutral-500 p-4 text-center",
														children: "QR Code indisponível"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] font-bold text-neutral-600 text-center",
													children: ["Pagamento #", pendingTopUpPix.mpPaymentId]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-full rounded-xl bg-white border border-[#FFD6BA] px-3 py-2 text-[11px] font-bold text-neutral-700 text-center",
													children: "Aguardando pagamento... Assim que o pagamento for aprovado, o saldo entra sozinho na sua conta."
												})
											]
										}),
										pendingTopUpPix.qrCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-[#FFD6BA] bg-white p-3 space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] font-extrabold uppercase text-neutral-500",
													children: "PIX Copia e Cola"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
													className: "block text-[10px] font-mono-num text-neutral-600 break-all bg-neutral-50 p-2 rounded-lg max-h-16 overflow-y-auto",
													children: pendingTopUpPix.qrCode
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														navigator.clipboard?.writeText(pendingTopUpPix.qrCode || "");
														setTopUpCopiedPixCode(true);
														window.setTimeout(() => setTopUpCopiedPixCode(false), 2e3);
													},
													className: "w-full h-10 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3CE] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5",
													children: [topUpCopiedPixCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-4 h-4" }), topUpCopiedPixCode ? "Código PIX copiado!" : "Copiar PIX Copia e Cola"]
												})
											]
										}),
										topUpError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700",
											children: topUpError
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: addBalanceBusy,
											onClick: () => void checkTopUpPixStatus(true),
											className: "w-full h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide disabled:opacity-50",
											children: addBalanceBusy ? "Verificando pagamento..." : "VERIFICAR PAGAMENTO AGORA"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-neutral-500 text-center",
											children: "Assim que o PIX for confirmado, o saldo entra automaticamente. Se você não pagar, nenhum saldo é adicionado."
										})
									]
								}),
								topUpStep === "CARD" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => void handlePayTopUpCard(e),
									className: "space-y-3.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [showBackButtons ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setTopUpStep("SELECT");
													setTopUpError(null);
												},
												className: "h-8 px-2.5 rounded-lg bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), "Voltar"]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-right",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] font-extrabold uppercase text-neutral-500",
													children: topUpMethod === "CREDITO" ? "Cartão de Crédito" : "Cartão de Débito"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-extrabold text-[#FF6A00] font-mono-num",
													children: formatBRL(parsedTopUpAmount)
												})]
											})]
										}),
										savedCards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-extrabold text-neutral-700",
												children: "Preencher titular com cartão salvo (por segurança, digite o número e CVV):"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-2 gap-2",
												children: savedCards.map((c) => {
													const selected = topUpUseSavedCardId === c.id;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															setTopUpUseSavedCardId(c.id);
															setTopUpCardForm((prev) => ({
																...prev,
																nome: c.holderName.toUpperCase(),
																validade: c.expiry
															}));
															setTopUpError(null);
														},
														className: `p-2.5 rounded-xl border text-left transition-colors ${selected ? "bg-[#FFF0E6] border-[#FF6A00] text-[#FF6A00]" : "bg-white border-[#FFD6BA] text-neutral-700"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-xs font-extrabold truncate",
															children: [
																c.brand,
																" final ",
																c.last4
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[10px] opacity-80 truncate",
															children: c.apelido || c.holderName
														})]
													}, c.id);
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													inputMode: "numeric",
													value: topUpCardForm.numero,
													onChange: (e) => setTopUpCardForm((prev) => ({
														...prev,
														numero: formatCardNumberInput(e.target.value)
													})),
													placeholder: "Número do cartão",
													required: true,
													className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: topUpCardForm.nome,
													onChange: (e) => setTopUpCardForm((prev) => ({
														...prev,
														nome: e.target.value.toUpperCase()
													})),
													placeholder: "Nome impresso no cartão",
													required: true,
													className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-bold uppercase"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-2 gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														inputMode: "numeric",
														value: topUpCardForm.validade,
														onChange: (e) => setTopUpCardForm((prev) => ({
															...prev,
															validade: formatCardExpiryInput(e.target.value)
														})),
														placeholder: "Validade (MM/AA)",
														required: true,
														className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
														inputMode: "numeric",
														maxLength: 4,
														value: topUpCardForm.cvv,
														onChange: (e) => setTopUpCardForm((prev) => ({
															...prev,
															cvv: e.target.value.replace(/\D/g, "").slice(0, 4)
														})),
														placeholder: "CVV",
														required: true,
														className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
													})]
												})
											]
										}),
										topUpError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700",
											children: topUpError
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "submit",
											disabled: addBalanceBusy,
											className: "w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide inline-flex items-center justify-center gap-1.5 disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 shrink-0" }), addBalanceBusy ? "Processando pagamento..." : `CONFIRMAR PAGAMENTO DE ${formatBRL(parsedTopUpAmount)}`]
										})
									]
								})
							]
						})]
					})
				}),
				ratingModalOrderId !== null && (() => {
					const modalOrder = data.pedidos.find((p) => p.id === ratingModalOrderId) ?? null;
					const modalLoja = modalOrder ? lojaById[modalOrder.lojaId] : null;
					const modalEntregador = modalOrder?.entregadorId ? entregadorById[modalOrder.entregadorId] : null;
					const isRetiradaModal = modalOrder?.tipoEntrega === "RETIRADA";
					const modalLoyalty = modalOrder && Number(modalOrder.valorTotal || 0) > 0 ? calculateOrderLoyaltyPoints(modalOrder, platformRules) : null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-md shadow-2xl apk-modal-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0",
								children: [
									showBackButtons && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setRatingModalOrderId(null),
										className: "h-8 px-2.5 sm:px-3 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), "Voltar"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-sm font-extrabold truncate",
										children: ["Recebi minha entrega · #", ratingModalOrderId]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setRatingModalOrderId(null),
										"aria-label": "Fechar avaliação",
										className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 sm:p-5 space-y-4 apk-modal-scroll",
								children: [
									modalLoyalty && modalLoyalty.pontos > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3 flex items-center gap-2.5 text-xs text-[#FF6A00] font-bold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Dê estrelas para ",
											isRetiradaModal ? "a loja" : "a loja e o entregador",
											" para acumular",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "font-mono-num",
												children: [
													"+",
													modalLoyalty.pontos.toLocaleString("pt-BR"),
													" pontos"
												]
											}),
											" ",
											"na Fidelidade!"
										] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-white border border-[#FFD6BA] rounded-2xl p-3.5 space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "text-xs font-extrabold text-neutral-900 flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }),
												"Avalie a loja (",
												modalLoja?.nome || "Loja",
												"):"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-5 gap-1.5",
											children: [
												1,
												2,
												3,
												4,
												5
											].map((star) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setStoreRatingStars(star),
												className: `h-11 px-1 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${star <= storeRatingStars ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA]"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: `w-3.5 h-3.5 shrink-0 ${star <= storeRatingStars ? "fill-current" : ""}` }), star]
											}, `store-star-${star}`))
										})]
									}),
									!isRetiradaModal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-white border border-[#FFD6BA] rounded-2xl p-3.5 space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "text-xs font-extrabold text-neutral-900 flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }),
												"Avalie o entregador",
												modalEntregador?.nome ? ` (${modalEntregador.nome})` : "",
												":"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-5 gap-1.5",
											children: [
												1,
												2,
												3,
												4,
												5
											].map((star) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setRatingStars(star),
												className: `h-11 px-1 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${star <= ratingStars ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA]"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: `w-3.5 h-3.5 shrink-0 ${star <= ratingStars ? "fill-current" : ""}` }), star]
											}, `driver-star-${star}`))
										})]
									}),
									!isRetiradaModal && (() => {
										const tipCentsModal = Math.max(0, toCents(tipValue.replace(",", ".")));
										const saldoAtualCents = Math.max(0, toCents(clienteSaldoCreditos));
										const saldoInsuficiente = tipCentsModal > 0 && saldoAtualCents < tipCentsModal;
										const saldoRestanteCents = Math.max(0, saldoAtualCents - tipCentsModal);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5 space-y-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "text-xs font-extrabold text-[#FF6A00] inline-flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4" }), "Gorjeta opcional para o entregador"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "grid grid-cols-4 gap-1.5",
													children: [
														{
															label: "Sem",
															val: "0"
														},
														{
															label: "R$ 2",
															val: "2"
														},
														{
															label: "R$ 5",
															val: "5"
														},
														{
															label: "R$ 10",
															val: "10"
														}
													].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: ratingBusy,
														onClick: () => setTipValue(opt.val),
														className: `h-9 rounded-lg border text-xs font-bold cursor-pointer disabled:opacity-50 ${tipValue === opt.val ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-white text-neutral-700 border-[#FFD6BA]"}`,
														children: opt.label
													}, opt.val))
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													step: "0.50",
													min: "0",
													disabled: ratingBusy,
													value: tipValue,
													onChange: (e) => setTipValue(e.target.value),
													placeholder: "Ou outro valor (R$)",
													className: "w-full h-9 px-3 rounded-lg border border-[#FFD6BA] bg-white text-xs font-mono-num font-bold disabled:opacity-50"
												}),
												tipCentsModal > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: `rounded-xl border p-2.5 text-xs space-y-1.5 ${saldoInsuficiente ? "bg-red-50 border-red-300 text-red-800" : "bg-white border-[#FFD6BA] text-neutral-800"}`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-between font-bold",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Desconto do Saldo BTM:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-mono-num text-[#FF6A00]",
																children: ["-", formatBRL(fromCents(tipCentsModal))]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-between text-[11px] font-semibold text-neutral-600",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saldo atual na carteira:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-num font-bold text-neutral-900",
																children: formatBRL(fromCents(saldoAtualCents))
															})]
														}),
														!saldoInsuficiente ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-between text-[11px] font-bold text-emerald-700 pt-1 border-t border-[#FFE4D1]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saldo restante após gorjeta:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-num",
																children: formatBRL(fromCents(saldoRestanteCents))
															})]
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "pt-1 border-t border-red-200 space-y-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] font-bold text-red-700",
																children: "Saldo insuficiente para esta gorjeta. Adicione saldo via Pix ou Cartão na carteira para enviar."
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => {
																	setRatingModalOrderId(null);
																	setAddBalanceOpen(true);
																},
																className: "w-full h-9 rounded-lg bg-[#FF6A00] hover:bg-[#e55e00] text-white text-xs font-extrabold cursor-pointer",
																children: "Adicionar saldo (Pix / Cartão)"
															})]
														})
													]
												})
											]
										});
									})(),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: ratingBusy || !isRetiradaModal && Math.max(0, toCents(tipValue.replace(",", "."))) > 0 && Math.max(0, toCents(clienteSaldoCreditos)) < Math.max(0, toCents(tipValue.replace(",", "."))),
										onClick: handleConfirmReceiveOrder,
										className: "w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-black disabled:opacity-50 cursor-pointer shadow-sm",
										children: ratingBusy ? "Enviando avaliação..." : "Recebi minha entrega · Enviar estrelas"
									})
								]
							})]
						})
					});
				})(),
				activeMenuScreen === "perfil" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					onClick: (e) => {
						if (e.target === e.currentTarget) closeMenuModalToHome();
					},
					className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: (e) => e.stopPropagation(),
						className: "bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-md shadow-2xl apk-modal-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0",
							children: [
								showBackButtons && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: closeMenuModalToHome,
									className: "h-8 px-2.5 sm:px-3 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), "Voltar"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm sm:text-base font-extrabold truncate",
									children: "Meu Perfil"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: closeMenuModalToHome,
									"aria-label": "Fechar Meu Perfil",
									className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleProfileSave,
							className: "p-4 sm:p-5 space-y-3 apk-modal-scroll",
							children: [
								!myCliente && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl",
									children: "Complete seus dados para liberar pedidos com CPF válido."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-bold text-neutral-700 block",
										children: "Nome"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										placeholder: "Seu nome completo",
										value: profileForm.nome,
										onChange: (e) => setProfileForm((f) => ({
											...f,
											nome: e.target.value
										})),
										className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-bold text-neutral-700 block",
										children: "E-mail obrigatório *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "email",
										required: true,
										placeholder: "seu@email.com",
										value: profileForm.email,
										onChange: (e) => {
											setProfileForm((f) => ({
												...f,
												email: e.target.value
											}));
											if (profileError) setProfileError(null);
										},
										className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-bold text-neutral-700 block",
										children: "CPF obrigatório *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										inputMode: "numeric",
										maxLength: 14,
										required: true,
										placeholder: "000.000.000-00",
										value: profileForm.cpf,
										onChange: (e) => {
											setProfileForm((f) => ({
												...f,
												cpf: maskCpf(e.target.value)
											}));
											if (profileError) setProfileError(null);
										},
										className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num focus:outline-none focus:border-[#FF6A00]"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-bold text-neutral-700 block",
										children: "Telefone"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										placeholder: "(28) 99999-9999",
										value: profileForm.telefone,
										onChange: (e) => setProfileForm((f) => ({
											...f,
											telefone: e.target.value
										})),
										className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CepAddressInput, {
										label: "Endereço",
										required: true,
										placeholder: "Rua, número, complemento e bairro",
										value: profileForm.enderecoPadrao,
										onChange: (nextVal) => setProfileForm((f) => ({
											...f,
											enderecoPadrao: nextVal
										})),
										onLocationResolved: ({ lat, lng, source }) => {
											if (!isValidNonZeroCoords(lat, lng)) return;
											setProfilePinCoords({
												lat,
												lng
											});
											setProfilePinConfirmed(true);
											setProfilePinSource(source);
										}
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddressPinMap, {
										value: profilePinCoords,
										pinLabel: "Sua casa aqui",
										title: "Localização exata no mapa",
										helperText: "Se o endereço cair em local diferente, toque no mapa ou arraste o alfinete até o ponto certo.",
										realLocationObtained: profilePinConfirmed,
										locationSource: profilePinSource,
										onRealLocationObtained: (coords) => {
											setProfilePinCoords(coords);
											setProfilePinConfirmed(true);
											setProfilePinSource("gps");
										},
										onManualPinChange: (coords) => {
											setProfilePinCoords(coords);
											setProfilePinConfirmed(true);
											setProfilePinSource("pin");
										},
										onChange: (coords) => {
											setProfilePinCoords(coords);
										}
									})]
								}),
								profileError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700",
									children: profileError
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-[#FFD6BA] bg-[#FFF6EE] p-3.5 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${pushEnabled ? "bg-[#FF6A00] text-white" : "bg-white text-neutral-500 border border-[#FFD6BA]"}`,
												children: pushEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { className: "w-4 h-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-extrabold text-neutral-900 leading-tight",
													children: "Notificações do BTMFood"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-semibold text-neutral-600 leading-snug mt-0.5",
													children: pushPermission === "denied" ? "Bloqueadas nas configurações do navegador" : pushPermission === "unsupported" ? "Indisponível neste navegador" : pushEnabled ? "Ligadas — pedidos e promoções mesmo com o app fechado" : "Desligadas — toque para ativar avisos"
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											role: "switch",
											"aria-checked": pushEnabled,
											"aria-label": pushEnabled ? "Desligar notificações" : "Ligar notificações",
											disabled: pushToggleBusy || pushPermission === "unsupported",
											onClick: () => void handleToggleProfilePush(),
											className: `relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer disabled:opacity-50 ${pushEnabled ? "bg-[#FF6A00]" : "bg-neutral-300"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${pushEnabled ? "translate-x-6" : "translate-x-1"}` })
										})]
									}), pushPermission === "denied" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-2.5 py-1.5",
										children: "Para ativar novamente, permita notificações para este site nas configurações do navegador ou do Android."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: busy,
										className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors disabled:opacity-50",
										children: myCliente ? "Salvar Meu Cadastro" : "Cadastrar"
									})
								})
							]
						})]
					})
				}),
				activeMenuScreen === "enderecos" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 bg-[#FFF8F3] flex flex-col w-full h-[100dvh] overflow-hidden apk-keyboard-safe",
					children: (() => {
						const casaAddr = savedAddresses.find((a) => detectAddressKind(a) === "CASA");
						const trabalhoAddr = savedAddresses.find((a) => detectAddressKind(a) === "TRABALHO");
						const extraAddresses = savedAddresses.filter((a) => {
							const k = detectAddressKind(a);
							return k !== "CASA" && k !== "TRABALHO";
						});
						const startEditingSlot = (slotKind, existing, openEditor = true) => {
							if (existing) {
								setEditingAddressId(existing.id);
								setAddressApelidoDraft(slotKind === "CASA" ? "Casa" : slotKind === "TRABALHO" ? "Trabalho" : existing.apelido);
								setAddressDraft(existing.endereco);
								setEstradaDeChaoDraft(isEstradaDeChaoTravada ? true : Boolean(existing.estradaDeChao));
								setEditAddrPinCoords({
									lat: existing.lat,
									lng: existing.lng
								});
								setEditAddrPinMoved(false);
								const hasValidLoc = isValidNonZeroCoords(existing.lat, existing.lng) && !isLegacyStorePlaceholderCoords({
									lat: existing.lat,
									lng: existing.lng,
									endereco: existing.endereco
								});
								setEditAddrRealLocationOk(hasValidLoc);
								setEditAddrLocationSource(null);
							} else {
								setEditingAddressId(slotKind === "CASA" ? "casa" : slotKind === "TRABALHO" ? "trabalho" : "NEW");
								setAddressApelidoDraft(slotKind === "CASA" ? "Casa" : slotKind === "TRABALHO" ? "Trabalho" : "");
								setAddressDraft("");
								setEstradaDeChaoDraft(isEstradaDeChaoTravada ? true : false);
								setEditAddrPinCoords(destinoCoords);
								setEditAddrPinMoved(false);
								setEditAddrRealLocationOk(false);
								setEditAddrLocationSource(null);
							}
							setAddressSavedMsg(null);
							if (openEditor) setEnderecosEditorOpen(true);
						};
						const activeEditingKind = editingAddressId === "casa" ? "CASA" : editingAddressId === "trabalho" ? "TRABALHO" : editingAddressId === "NEW" ? detectAddressKind({ apelido: addressApelidoDraft || "OUTRO" }) : detectAddressKind({
							id: editingAddressId,
							apelido: addressApelidoDraft
						});
						const renderPrimarySlot = (slotKind, slotTitle, addr) => {
							const isSelected = Boolean(addr && addr.id === (activeSavedAddress?.id ?? ""));
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `p-4 rounded-2xl border-2 transition-colors shadow-xs ${isSelected ? "bg-[#FFF8F3] border-[#FF6A00]" : "bg-white border-[#FFD6BA] hover:border-[#FF6A00]/60"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											if (addr) handleSelectSavedAddress(addr);
											else startEditingSlot(slotKind);
										},
										className: "flex-1 text-left flex items-start gap-3 min-w-0 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isSelected ? "bg-[#FF6A00] text-white" : "bg-[#FFF0E6] text-[#FF6A00]"}`,
											children: slotKind === "CASA" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-5 h-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1 space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm font-extrabold text-neutral-900",
														children: slotTitle
													}),
													isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[9px] font-extrabold uppercase",
														children: "Em uso"
													}),
													addr && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `px-1.5 py-0.5 rounded text-[9px] font-extrabold ${addr.estradaDeChao ? "bg-amber-100 text-amber-900" : "bg-emerald-100 text-emerald-800"}`,
														children: addr.estradaDeChao ? "Estrada de chão" : "Pavimentada"
													})
												]
											}), addr ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs sm:text-sm text-neutral-700 break-words leading-snug",
												children: addr.endereco
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-semibold text-neutral-500",
												children: ["Toque para salvar seu endereço de ", slotTitle.toLowerCase()]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => startEditingSlot(slotKind, addr),
											className: "h-9 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer",
											children: addr ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3.5 h-3.5" }), "Editar"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Salvar"] })
										}), addr && savedAddresses.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Remover ${slotTitle}`,
											onClick: () => {
												const nextList = savedAddresses.filter((a) => a.id !== addr.id);
												persistSavedAddresses(nextList);
												if (isSelected && nextList[0]) handleSelectSavedAddress(nextList[0]);
											},
											className: "w-9 h-9 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center shrink-0 cursor-pointer",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
										})]
									})]
								})
							});
						};
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
							className: "bg-white border-b border-[#FFD6BA] px-4 sm:px-6 py-3.5 shrink-0 sticky top-0 z-20",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-2xl mx-auto w-full flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										if (enderecosEditorOpen) setEnderecosEditorOpen(false);
										else closeMenuModalToHome();
									},
									"aria-label": enderecosEditorOpen ? "Voltar para Meus Endereços" : "Voltar para a tela principal",
									title: "Voltar",
									className: "w-10 h-10 rounded-full bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shadow-xs transition-all active:scale-95 shrink-0 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5 shrink-0" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base sm:text-lg font-extrabold text-neutral-900 truncate",
										children: enderecosEditorOpen ? activeEditingKind === "CASA" ? "Salvar endereço de Casa" : activeEditingKind === "TRABALHO" ? "Salvar endereço do Trabalho" : "Adicionar endereço" : "Meus Endereços"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] sm:text-xs font-medium text-neutral-500 truncate",
										children: enderecosEditorOpen ? "Preencha os dados e marque o ponto exato no mapa" : "Salve Casa, Trabalho ou outros locais para entregas"
									})]
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 overflow-y-auto px-4 sm:px-6 py-5 pb-24",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "max-w-2xl mx-auto w-full space-y-5",
								children: !enderecosEditorOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [
										renderPrimarySlot("CASA", "Casa", casaAddr),
										renderPrimarySlot("TRABALHO", "Trabalho", trabalhoAddr),
										extraAddresses.map((addr) => {
											const isSelected = addr.id === (activeSavedAddress?.id ?? "");
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `p-4 rounded-2xl border-2 transition-colors shadow-xs ${isSelected ? "bg-[#FFF8F3] border-[#FF6A00]" : "bg-white border-[#FFD6BA] hover:border-[#FF6A00]/60"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start justify-between gap-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => void handleSelectSavedAddress(addr),
														className: "flex-1 text-left flex items-start gap-3 min-w-0 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: `w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isSelected ? "bg-[#FF6A00] text-white" : "bg-[#FFF0E6] text-[#FF6A00]"}`,
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-5 h-5" })
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0 flex-1 space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center gap-1.5",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-sm font-extrabold text-neutral-900 truncate",
																		children: addr.apelido
																	}),
																	isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[9px] font-extrabold uppercase",
																		children: "Em uso"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: `px-1.5 py-0.5 rounded text-[9px] font-extrabold ${addr.estradaDeChao ? "bg-amber-100 text-amber-900" : "bg-emerald-100 text-emerald-800"}`,
																		children: addr.estradaDeChao ? "Estrada de chão" : "Pavimentada"
																	})
																]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs sm:text-sm text-neutral-700 break-words leading-snug",
																children: addr.endereco
															})]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 shrink-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => startEditingSlot("OUTRO", addr),
															className: "h-9 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3.5 h-3.5" }), "Editar"]
														}), savedAddresses.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Remover ${addr.apelido}`,
															onClick: () => {
																const nextList = savedAddresses.filter((a) => a.id !== addr.id);
																persistSavedAddresses(nextList);
																if (isSelected && nextList[0]) handleSelectSavedAddress(nextList[0]);
															},
															className: "w-9 h-9 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center shrink-0 cursor-pointer",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
														})]
													})]
												})
											}, addr.id);
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => startEditingSlot("OUTRO"),
									className: "w-full h-12 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 stroke-[2.5]" }), "Adicionar novo endereço"]
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white rounded-3xl border border-[#FFD6BA] p-4 sm:p-6 shadow-xs space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-extrabold text-[#FF6A00]",
												children: "Salvar como:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-3 gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => startEditingSlot("CASA", casaAddr, true),
														className: `h-11 rounded-xl border-2 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${activeEditingKind === "CASA" ? "bg-[#FF6A00] border-[#FF6A00] text-white shadow-xs" : "bg-white border-[#FFD6BA] text-neutral-700 hover:border-[#FF6A00]"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-4 h-4" }), "Casa"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => startEditingSlot("TRABALHO", trabalhoAddr, true),
														className: `h-11 rounded-xl border-2 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${activeEditingKind === "TRABALHO" ? "bg-[#FF6A00] border-[#FF6A00] text-white shadow-xs" : "bg-white border-[#FFD6BA] text-neutral-700 hover:border-[#FF6A00]"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-4 h-4" }), "Trabalho"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															if (activeEditingKind !== "OUTRO") startEditingSlot("OUTRO", void 0, true);
														},
														className: `h-11 rounded-xl border-2 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${activeEditingKind === "OUTRO" ? "bg-[#FF6A00] border-[#FF6A00] text-white shadow-xs" : "bg-white border-[#FFD6BA] text-neutral-700 hover:border-[#FF6A00]"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4" }), "Outro"]
													})
												]
											})]
										}),
										activeEditingKind === "OUTRO" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "Nome do local (ex: Sítio, Casa da mãe...)",
											value: addressApelidoDraft,
											onChange: (e) => setAddressApelidoDraft(e.target.value),
											className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CepAddressInput, {
											placeholder: "Rua, número, bairro e ponto de referência",
											value: addressDraft,
											onChange: (nextVal) => {
												setAddressDraft(nextVal);
												if (addressSavedMsg) setAddressSavedMsg(null);
											},
											onLocationResolved: ({ lat, lng, source }) => {
												if (!isValidNonZeroCoords(lat, lng)) return;
												setEditAddrPinCoords({
													lat,
													lng
												});
												setEditAddrPinMoved(true);
												setEditAddrRealLocationOk(true);
												setEditAddrLocationSource(source);
												setAddressSavedMsg(null);
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddressPinMap, {
											value: editAddrPinCoords,
											pinLabel: activeEditingKind === "TRABALHO" ? "Seu trabalho aqui" : activeEditingKind === "CASA" ? "Sua casa aqui" : "Local de entrega aqui",
											requireRealLocation: true,
											realLocationObtained: editAddrRealLocationOk,
											locationSource: editAddrLocationSource,
											onRealLocationObtained: (coords) => {
												setEditAddrPinCoords(coords);
												setEditAddrPinMoved(true);
												setEditAddrRealLocationOk(true);
												setEditAddrLocationSource("gps");
												setAddressSavedMsg(null);
											},
											onManualPinChange: (coords) => {
												setEditAddrPinCoords(coords);
												setEditAddrPinMoved(true);
												setEditAddrRealLocationOk(true);
												setEditAddrLocationSource("pin");
												setAddressSavedMsg(null);
											},
											onChange: (coords) => {
												setEditAddrPinCoords(coords);
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3.5 space-y-2.5 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeatherResponsibilityWarningBox, {}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-extrabold text-[#FF6A00]",
													children: "Este endereço está localizado em:"
												}),
												isEstradaDeChaoTravada && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl bg-red-100 border border-red-400 px-3 py-2 text-[11px] font-extrabold text-red-900 flex items-start gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 text-red-700 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Seu endereço foi travado automaticamente como Estrada de chão após ocorrência de barro. Você não pode voltar para Estrada pavimentada sozinho — apenas a loja pode corrigir com prova." })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-2 gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-2.5 rounded-lg bg-white border border-[#FFD6BA] cursor-pointer hover:border-[#FF6A00] text-center min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "radio",
															name: "endereco-localizacao-endereco",
															checked: estradaDeChaoDraft === true || isEstradaDeChaoTravada,
															onChange: () => {
																setEstradaDeChaoDraft(true);
																setCidadeCapitalDraft(false);
															},
															className: "w-4 h-4 accent-[#FF6A00] shrink-0"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-bold text-neutral-800 text-[11px] sm:text-xs leading-tight",
															children: "Estrada de chão"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: `flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-2.5 rounded-lg border text-center min-w-0 ${isEstradaDeChaoTravada ? "bg-neutral-100 border-neutral-200 opacity-60 cursor-not-allowed" : "bg-white border-[#FFD6BA] cursor-pointer hover:border-[#FF6A00]"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "radio",
															name: "endereco-localizacao-endereco",
															disabled: isEstradaDeChaoTravada,
															checked: estradaDeChaoDraft === false && !isEstradaDeChaoTravada,
															onChange: () => {
																if (isEstradaDeChaoTravada) return;
																setEstradaDeChaoDraft(false);
																setCidadeCapitalDraft(false);
															},
															className: "w-4 h-4 accent-[#FF6A00] shrink-0"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-bold text-neutral-800 text-[11px] sm:text-xs leading-tight",
															children: ["Estrada pavimentada ", isEstradaDeChaoTravada ? "(Bloqueado)" : ""]
														})]
													})]
												}),
												estradaDeChaoDraft && addressWeatherCheck && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: `rounded-xl px-3 py-2 text-[11px] font-bold border flex items-start gap-2 ${addressWeatherCheck.heavyRain ? "bg-red-50 border-red-300 text-red-800" : "bg-emerald-50 border-emerald-200 text-emerald-800"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: addressWeatherCheck.heavyRain ? HEAVY_RAIN_DIRT_ROAD_MSG : addressWeatherCheck.summary })]
												})
											]
										}),
										addressSavedMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2",
											children: addressSavedMsg
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "pt-2 space-y-2",
											children: [!editAddrRealLocationOk && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-center",
												children: "Digite o CEP acima, puxe o GPS ou marque o alfinete no mapa para liberar o botão Salvar."
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: busy || !addressDraft.trim() || !editAddrRealLocationOk,
												onClick: async () => {
													const cleaned = addressDraft.trim();
													if (!cleaned) return;
													if (!editAddrRealLocationOk || !isValidNonZeroCoords(editAddrPinCoords.lat, editAddrPinCoords.lng)) {
														onNotify?.("err", "Puxe sua localização real (GPS) antes de finalizar o cadastro do endereço.");
														return;
													}
													const effectiveEstrada = isEstradaDeChaoTravada ? true : estradaDeChaoDraft;
													const apelidoClean = activeEditingKind === "CASA" ? "Casa" : activeEditingKind === "TRABALHO" ? "Trabalho" : addressApelidoDraft.trim() || `Outro local ${extraAddresses.length + 1}`;
													const resolvedCoords = {
														lat: editAddrPinCoords.lat,
														lng: editAddrPinCoords.lng
													};
													const targetId = activeEditingKind === "CASA" ? "casa" : activeEditingKind === "TRABALHO" ? "trabalho" : editingAddressId === "NEW" ? `addr-${Date.now()}` : editingAddressId;
													const savedItem = {
														id: targetId,
														tipo: activeEditingKind,
														apelido: apelidoClean,
														endereco: cleaned,
														estradaDeChao: effectiveEstrada,
														lat: resolvedCoords.lat,
														lng: resolvedCoords.lng
													};
													const nextList = savedAddresses.some((a) => activeEditingKind === "CASA" || activeEditingKind === "TRABALHO" ? detectAddressKind(a) === activeEditingKind : a.id === targetId) ? savedAddresses.map((a) => (activeEditingKind === "CASA" || activeEditingKind === "TRABALHO" ? detectAddressKind(a) === activeEditingKind : a.id === targetId) ? savedItem : a) : [...savedAddresses, savedItem];
													const targetCli = activeCliente ?? myCliente;
													persistSavedAddresses(nextList, targetCli?.id);
													setAddressMode("SAVED");
													setSelectedAddressId(savedItem.id);
													setCustomEndereco(cleaned);
													setDestinoCoords({
														lat: savedItem.lat,
														lng: savedItem.lng
													});
													setEstradaDeChaoDraft(effectiveEstrada);
													setProfileForm((f) => ({
														...f,
														enderecoPadrao: cleaned
													}));
													writeActiveAddressChoice(targetCli?.id, {
														mode: "SAVED",
														addressId: savedItem.id,
														endereco: cleaned,
														lat: savedItem.lat,
														lng: savedItem.lng
													});
													if (targetCli) {
														await apiFetch(`/api/clientes/${targetCli.id}/flags`, {
															method: "PATCH",
															body: JSON.stringify({
																estradaDeChao: effectiveEstrada,
																cidadeCapital: false,
																enderecoPadrao: cleaned,
																enderecosSalvos: nextList,
																lat: savedItem.lat,
																lng: savedItem.lng
															})
														});
														await onRefresh();
														setQuoteCheckTick((t) => t + 1);
													}
													onNotify?.("ok", `Endereço de ${apelidoClean} salvo!`);
													setEnderecosEditorOpen(false);
												},
												className: "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm",
												children: activeEditingKind === "CASA" ? "Salvar endereço de Casa" : activeEditingKind === "TRABALHO" ? "Salvar endereço do Trabalho" : "Salvar Endereço"
											})]
										})
									]
								})
							})
						})] });
					})()
				}),
				activeMenuScreen === "cartoes" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
					onClick: closeMenuModalToHome,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border-2 border-[#FF6A00] rounded-3xl max-w-md w-full shadow-2xl apk-modal-card overflow-hidden",
						onClick: (e) => e.stopPropagation(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#FF6A00] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [showBackButtons && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: closeMenuModalToHome,
									"aria-label": "Voltar",
									className: "w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 text-white" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-extrabold",
										children: "Meus cartões"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: closeMenuModalToHome,
								"aria-label": "Fechar",
								className: "w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4 text-white" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 sm:p-5 space-y-4 overflow-y-auto max-h-[82vh]",
							children: [
								savedCards.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-5 text-center space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-8 h-8 text-[#FF6A00] mx-auto" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-extrabold text-neutral-900",
											children: "Nenhum cartão salvo ainda"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-600",
											children: "Adicione seu cartão para pagar mais rápido nos seus pedidos."
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2.5",
									children: savedCards.map((card) => {
										const isSelected = selectedCard?.id === card.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `rounded-2xl border-2 p-3.5 flex items-center justify-between gap-3 transition-all ${isSelected ? "bg-[#FFF0E6] border-[#FF6A00]" : "bg-white border-[#FFD6BA]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setSelectedCardId(card.id),
												className: "flex-1 text-left min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-sm font-extrabold text-neutral-900 truncate",
															children: [
																card.brand,
																" final ",
																card.last4
															]
														}),
														isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "px-2 py-0.5 rounded-md bg-[#FF6A00] text-white text-[10px] font-extrabold shrink-0",
															children: "Atual"
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-neutral-600 mt-0.5 truncate",
													children: [
														card.apelido ? `${card.apelido} · ` : "",
														card.holderName,
														" · Validade ",
														card.expiry
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": `Excluir cartão ${card.brand} final ${card.last4}`,
												onClick: () => handleRemoveSavedCard(card.id),
												className: "w-9 h-9 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
											})]
										}, card.id);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setShowAddCardForm((v) => !v);
										setCardFormError(null);
									},
									className: "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition-colors",
									children: showAddCardForm ? "Fechar formulário" : "+ Adicionar novo cartão"
								}),
								showAddCardForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSaveNewCard,
									className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-4 space-y-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-extrabold text-[#FF6A00]",
											children: "Dados do novo cartão"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											inputMode: "numeric",
											placeholder: "Número do cartão",
											value: cardForm.numero,
											onChange: (e) => setCardForm((f) => ({
												...f,
												numero: formatCardNumberInput(e.target.value)
											})),
											className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "Nome impresso no cartão",
											value: cardForm.nome,
											onChange: (e) => setCardForm((f) => ({
												...f,
												nome: e.target.value
											})),
											className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												inputMode: "numeric",
												placeholder: "Validade (MM/AA)",
												value: cardForm.validade,
												onChange: (e) => setCardForm((f) => ({
													...f,
													validade: formatCardExpiryInput(e.target.value)
												})),
												className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
												inputMode: "numeric",
												maxLength: 4,
												placeholder: "CVV",
												value: cardForm.cvv,
												onChange: (e) => setCardForm((f) => ({
													...f,
													cvv: e.target.value.replace(/\D/g, "").slice(0, 4)
												})),
												className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "Apelido do cartão (ex: Meu Nubank)",
											value: cardForm.apelido,
											onChange: (e) => setCardForm((f) => ({
												...f,
												apelido: e.target.value
											})),
											className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
										}),
										cardFormError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-red-600",
											children: cardFormError
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold tracking-wide transition-colors",
											children: "SALVAR CARTÃO"
										})
									]
								})
							]
						})]
					})
				}),
				activeMenuScreen === "fidelidade" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
					onClick: closeMenuModalToHome,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border-2 border-[#FF6A00] rounded-3xl max-w-lg w-full shadow-2xl apk-modal-card overflow-hidden",
						onClick: (e) => e.stopPropagation(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-gradient-to-br from-[#FF6A00] to-[#FF8533] text-white px-4 sm:px-5 pt-4 pb-5 space-y-3 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [showBackButtons && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: closeMenuModalToHome,
										"aria-label": "Voltar",
										className: "w-8 h-8 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 text-white" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-5 h-5 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm sm:text-base font-black truncate",
											children: "Programa de Fidelidade BTMFood"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: closeMenuModalToHome,
									"aria-label": "Fechar",
									className: "w-8 h-8 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4 text-white" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white/15 border border-white/25 rounded-2xl p-3.5 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm sm:text-base font-extrabold leading-snug",
										children: [
											"Você tem:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-num",
												children: [loyaltySummary.pontosAcumulados.toLocaleString("pt-BR"), " pontos"]
											}),
											" ",
											"=",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-num underline decoration-white/60",
												children: formatBRL(loyaltySummary.saldoParaResgatar)
											}),
											" ",
											"de saldo"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-white/90",
										children: "Seus pontos vencem em 1 ano"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-xs font-bold text-white/95",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: loyaltySummary.canRedeem ? "Resgate liberado!" : "Continue pedindo para resgatar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-num",
											children: [loyaltySummary.progressoPct, "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-full h-3 rounded-full bg-black/20 overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full bg-white rounded-full transition-all duration-500",
											style: { width: `${loyaltySummary.progressoPct}%` }
										})
									})]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 sm:p-5 space-y-4 overflow-y-auto max-h-[70vh]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-3 gap-2 sm:gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3 text-center space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] sm:text-[11px] font-bold text-neutral-600 leading-tight",
												children: "Pontos acumulados"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-sm sm:text-base font-black text-[#FF6A00] font-mono-num",
												children: [loyaltySummary.pontosAcumulados.toLocaleString("pt-BR"), " pts"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF0E6] border-2 border-[#FF6A00] rounded-2xl p-3 text-center space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] sm:text-[11px] font-bold text-neutral-700 leading-tight",
												children: "Saldo para resgatar"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm sm:text-base font-black text-[#FF6A00] font-mono-num",
												children: formatBRL(loyaltySummary.saldoParaResgatar)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3 text-center space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] sm:text-[11px] font-bold text-neutral-600 leading-tight",
												children: "Você já ganhou"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm sm:text-base font-black text-emerald-700 font-mono-num",
												children: formatBRL(loyaltySummary.voceJaGanhou)
											})]
										})
									]
								}),
								loyaltyRedeemMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-3.5 text-center space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-black text-emerald-800",
										children: loyaltyRedeemMsg
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-bold text-emerald-700",
										children: ["Seu saldo atual BTMFood: ", formatBRL(clienteSaldoCreditos)]
									})]
								}),
								loyaltySummary.canRedeem ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#FFF8F3] border-2 border-emerald-500 rounded-2xl p-4 text-center space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-base font-black text-neutral-900 leading-snug",
										children: [
											"Você possui",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[#FF6A00] font-mono-num",
												children: [loyaltySummary.pontosAcumulados.toLocaleString("pt-BR"), " pontos"]
											}),
											", deseja resgatar agora?"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: loyaltyRedeemBusy || busy,
										onClick: () => void handleRedeemLoyaltyPoints(),
										className: "w-full min-h-[54px] py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-base font-black tracking-wide shadow-lg shadow-emerald-600/25 transition-all disabled:opacity-60 cursor-pointer",
										children: loyaltyRedeemBusy ? "RESGATANDO PONTOS..." : "✅ RESGATAR PONTOS"
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-4 text-center space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-base font-black text-[#FF6A00]",
										children: "Avalie suas entregas para acumular pontos"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-neutral-600",
										children: "Após cada entrega concluída, dê estrelas para a loja e para o entregador para liberar seus pontos de troca. Cada ponto vale por 1 ano."
									})]
								}),
								unratedDeliveredOrders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-amber-50 border-2 border-amber-300 rounded-2xl p-3.5 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-black text-amber-900 flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-4 h-4 fill-amber-400 text-amber-600 shrink-0" }),
											"Pedidos entregues aguardando suas estrelas (",
											unratedDeliveredOrders.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-1.5",
										children: unratedDeliveredOrders.slice(0, 3).map((ord) => {
											const ordLoja = lojaById[ord.lojaId];
											const ordPts = calculateOrderLoyaltyPoints(ord, platformRules).pontos;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-white border border-amber-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs font-extrabold text-neutral-900 truncate",
														children: [
															"Pedido #",
															ord.id,
															" · ",
															ordLoja?.nome || "Loja"
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] font-bold text-[#FF6A00]",
														children: [
															"Libere +",
															ordPts.toLocaleString("pt-BR"),
															" pontos avaliando"
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setActiveMenuScreen("none");
														openDeliveryRatingModal(ord);
													},
													className: "h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-extrabold shrink-0 cursor-pointer",
													children: "Avaliar"
												})]
											}, `unrated-loyalty-${ord.id}`);
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-extrabold uppercase tracking-wide text-[#FF6A00]",
										children: "Histórico de pontos"
									}), loyaltySummary.history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-4 text-center text-xs text-neutral-600 space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-bold text-neutral-800",
											children: "Faça seu primeiro pedido para começar a acumular pontos!"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A cada compra no BTMFood seus pontos entram automaticamente aqui e valem por 1 ano." })]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-white border border-[#FFD6BA] rounded-2xl divide-y divide-[#FFF0E6] overflow-hidden",
										children: loyaltySummary.history.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `px-3.5 py-3 flex items-start justify-between gap-2 text-xs ${item.expired ? "bg-neutral-50/90 opacity-75" : ""}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 space-y-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: `font-bold leading-snug ${item.expired ? "text-neutral-500 line-through" : "text-neutral-900"}`,
													children: [
														item.dateLabel,
														" - Pedido ",
														item.lojaNome,
														" - Ganhou +",
														item.pontos.toLocaleString("pt-BR"),
														" pontos (",
														formatBRL(item.reais),
														")",
														!item.redeemed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
															" ",
															"-",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: item.expired ? "text-red-600 font-extrabold" : item.expiringSoon ? "text-amber-700 font-extrabold" : "text-[#FF6A00] font-extrabold",
																children: item.expired ? `Vencido em ${item.expiresDateLabel}` : `Vence em ${item.expiresDateLabel}`
															})
														] })
													]
												}), item.expiringSoon && !item.redeemed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-extrabold text-amber-700",
													children: item.daysUntilExpiry === 0 ? "Vence hoje! Peça agora para não perder." : `Vence em ${item.daysUntilExpiry} ${item.daysUntilExpiry === 1 ? "dia" : "dias"}! Peça agora para não perder.`
												})]
											}), item.redeemed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-[10px] font-extrabold shrink-0",
												children: "Resgatado"
											}) : item.expired ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-md bg-red-100 text-red-700 text-[10px] font-extrabold shrink-0",
												children: "Vencido"
											}) : null]
										}, item.pedidoId))
									})]
								})
							]
						})]
					})
				}),
				bagModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
					onClick: () => setBagModalOpen(false),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border-2 border-[#FF6A00] rounded-3xl max-w-md w-full shadow-2xl apk-modal-card overflow-hidden",
						onClick: (e) => e.stopPropagation(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#FF6A00] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-5 h-5 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-black truncate",
										children: "Minha Sacola"
									}), currentLoja && cartItemCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-white/90 truncate",
										children: currentLoja.nome
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setBagModalOpen(false),
								"aria-label": "Fechar sacola",
								className: "w-8 h-8 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4 text-white" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-4 sm:p-5 space-y-4 overflow-y-auto max-h-[75vh]",
							children: cartEntries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-6 text-center space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-16 h-16 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center mx-auto",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-8 h-8" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-base font-black text-neutral-900",
											children: "Sua sacola está vazia"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-600",
											children: "Escolha seus produtos favoritos nas lojas ou confira as ofertas de hoje."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setBagModalOpen(false);
											setPromoPageCategory("TODAS");
										},
										className: "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-black shadow-md transition-colors cursor-pointer",
										children: "Ver promoções"
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-[#FFF0E6] border border-[#FFD6BA] rounded-2xl overflow-hidden bg-white",
									children: cartEntries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 flex items-center justify-between gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs sm:text-sm font-extrabold text-neutral-900 truncate",
													children: entry.item.nome
												}),
												entry.montagemEscolha && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-neutral-500 truncate",
													children: entry.montagemEscolha
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-mono-num font-extrabold text-[#FF6A00] mt-0.5",
													children: formatBRL(entry.precoUnitario * entry.qtd)
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => handleChangeEntryQtd(entry.cartKey, -1),
													"aria-label": `Diminuir ${entry.item.nome}`,
													className: "w-8 h-8 rounded-lg bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1] flex items-center justify-center cursor-pointer",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "w-3.5 h-3.5" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-6 text-center text-xs font-black font-mono-num text-neutral-900",
													children: entry.qtd
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => handleChangeEntryQtd(entry.cartKey, 1),
													"aria-label": `Aumentar ${entry.item.nome}`,
													className: "w-8 h-8 rounded-lg bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1] flex items-center justify-center cursor-pointer",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => handleRemoveCartEntry(entry.cartKey),
													"aria-label": `Remover ${entry.item.nome}`,
													className: "w-8 h-8 rounded-lg bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 flex items-center justify-center cursor-pointer",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
												})
											]
										})]
									}, entry.cartKey))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl px-4 py-3 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-neutral-700",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold",
												children: "Subtotal"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-num font-bold text-neutral-900",
												children: formatBRL(subtotalEfetivo)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-neutral-700",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold",
												children: tipoEntrega === "RETIRADA" ? "Retirada" : "Frete"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `font-mono-num font-extrabold ${isCurrentFreteCalculating && tipoEntrega === "ENTREGA" ? "text-neutral-500" : (foraAreaEntrega || currentLojaRouteError) && tipoEntrega === "ENTREGA" ? "text-red-600" : tipoEntrega === "RETIRADA" || taxaEntrega <= 0 ? "text-emerald-600" : "text-neutral-900"}`,
												children: tipoEntrega === "RETIRADA" ? "Retirada: Grátis" : isCurrentFreteCalculating ? "Calculando frete..." : currentLojaRouteError ? "Rota indisponível" : foraAreaEntrega ? "Fora da área de entrega" : taxaEntrega <= 0 ? "GRÁTIS" : formatBRL(taxaEntrega)
											})]
										}),
										localCurrentLojaFreight.freteGratisAcimaLabel && tipoEntrega !== "RETIRADA" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-bold text-emerald-700",
											children: localCurrentLojaFreight.freteGratisAcimaLabel
										}),
										descontoCupom > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs font-bold text-emerald-700",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Desconto do Cupom" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-num",
												children: ["-", formatBRL(descontoCupom)]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "pt-2 border-t border-[#FFE2CC] flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-black text-neutral-900",
												children: "TOTAL A PAGAR"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-lg font-black font-mono-num text-[#FF6A00]",
												children: isCurrentFreteCalculating && tipoEntrega === "ENTREGA" ? "Calculando..." : formatBRL(bagDisplayTotal)
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isCurrentFreteCalculating && tipoEntrega === "ENTREGA",
									onClick: handleGoToPaymentFromBag,
									className: "w-full min-h-[52px] py-3 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm sm:text-base font-black tracking-wide shadow-lg shadow-[#FF6A00]/25 transition-all cursor-pointer",
									children: isCurrentFreteCalculating && tipoEntrega === "ENTREGA" ? "Calculando frete..." : "IR PARA PAGAMENTO"
								})
							] })
						})]
					})
				}),
				promoPageCategory && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
					onClick: () => setPromoPageCategory(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border-2 border-[#FF6A00] rounded-3xl max-w-2xl w-full shadow-2xl apk-modal-card overflow-hidden",
						onClick: (e) => e.stopPropagation(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [showBackButtons && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPromoPageCategory(null),
									"aria-label": "Voltar",
									className: "w-8 h-8 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 text-white" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-black truncate",
										children: "Promoções de hoje"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-white/90 truncate",
										children: promoPageCategory === "COMBOS_LANCHES" ? "Combos & Lanches em Oferta" : promoPageCategory === "PIZZAS_MARMITAS_DOCES" ? "Pizzas, Marmitas e Doces em Promoção" : "Todas as ofertas especiais do BTMFood"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPromoPageCategory(null),
								"aria-label": "Fechar promoções",
								className: "w-8 h-8 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4 text-white" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-4 sm:p-5 space-y-3 overflow-y-auto max-h-[78vh]",
							children: visiblePromoItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-6 text-center text-xs text-neutral-600",
								children: "Nenhuma oferta disponível no momento nas lojas próximas."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: visiblePromoItems.map(({ loja, item, precoAntigo, precoNovo }) => {
									const promoFrete = getStoreFreightInfo(loja, { subtotal: precoNovo });
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF8F3] border-2 border-[#FFD6BA] hover:border-[#FF6A00] rounded-2xl p-3 flex flex-col justify-between gap-3 transition-all",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: resolveProductImageUrl(item, loja),
												alt: item.nome,
												className: "w-20 h-20 rounded-xl object-cover bg-white border border-[#FFD6BA] shrink-0"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1 space-y-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "inline-block px-2 py-0.5 rounded-md bg-[#FF6A00] text-white text-[10px] font-black",
														children: "PROMOÇÃO HOJE"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
														className: "text-sm font-extrabold text-neutral-900 leading-tight line-clamp-2",
														children: item.nome
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] font-semibold text-neutral-500 truncate",
														children: loja.nome
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-baseline gap-2 pt-0.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs text-neutral-400 line-through font-mono-num",
															children: formatBRL(precoAntigo)
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-base font-black text-[#FF6A00] font-mono-num",
															children: formatBRL(precoNovo)
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: `text-[11px] font-extrabold ${promoFrete.isGratis ? "text-emerald-600" : promoFrete.foraAreaEntrega ? "text-red-600" : "text-neutral-700"}`,
														children: promoFrete.labelLinha
													})
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleAddItemFromStore(loja, item, true),
											className: "w-full h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.98] text-white text-xs font-black tracking-wide transition-all cursor-pointer",
											children: "PEDIR AGORA"
										})]
									}, `promo-${loja.id}-${item.id}`);
								})
							})
						})]
					})
				}),
				selectedProductModal && (() => {
					const productPrice = Number(selectedProductModal.item.preco) || 0;
					const subtotalProduto = Math.round(productPrice * productModalQty * 100) / 100;
					const modalTipo = currentLoja?.id === selectedProductModal.loja.id ? tipoEntrega : "ENTREGA";
					const productFrete = getStoreFreightInfo(selectedProductModal.loja, {
						tipo: modalTipo,
						subtotal: subtotalProduto
					});
					const totalComFrete = Math.round((subtotalProduto + productFrete.valorFrete) * 100) / 100;
					const canAdd = isGuestMode || selectedProductModal.loja.ativa !== false;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "fixed inset-0 z-50 bg-[#FFF9F5] flex flex-col w-full h-[100dvh] overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
								className: "bg-[#FF6A00] text-white px-4 py-3 flex items-center justify-between gap-3 shrink-0 shadow-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSelectedProductModal(null),
										className: "h-9 px-3 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Voltar" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 text-center flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-black text-white truncate",
											children: selectedProductModal.loja.nome
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-semibold text-white/85 truncate",
											children: selectedProductModal.loja.tempoEntrega || "Entrega rápida"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSelectedProductModal(null),
										"aria-label": "Fechar produto",
										className: "w-9 h-9 rounded-xl bg-white/20 hover:bg-white/30 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex-1 overflow-y-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "max-w-xl mx-auto w-full pb-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative w-full h-64 sm:h-80 bg-[#FFF0E6] overflow-hidden sm:rounded-b-3xl",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: resolveProductImageUrl(selectedProductModal.item, selectedProductModal.loja),
											alt: selectedProductModal.item.nome,
											className: "w-full h-full object-cover"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute bottom-3 left-3 px-3 py-1 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold shadow-sm",
											children: selectedProductModal.loja.nome
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 sm:p-6 space-y-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-2xl font-black text-neutral-900 leading-tight",
													children: selectedProductModal.item.nome
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-neutral-600 leading-relaxed",
													children: selectedProductModal.item.descricao || `Preparado na hora por ${selectedProductModal.loja.nome}.`
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-white border border-[#FFD6BA] rounded-2xl px-4 py-3 flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-extrabold text-neutral-700",
													children: "Quantidade"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-3",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setProductModalQty((q) => Math.max(1, q - 1)),
															"aria-label": "Diminuir quantidade",
															className: "w-9 h-9 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1] flex items-center justify-center cursor-pointer",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "w-4 h-4" })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "w-7 text-center font-mono-num text-base font-black text-neutral-900",
															children: productModalQty
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setProductModalQty((q) => q + 1),
															"aria-label": "Aumentar quantidade",
															className: "w-9 h-9 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white flex items-center justify-center cursor-pointer",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" })
														})
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-white border-2 border-[#FFD6BA] rounded-2xl px-4 py-3.5 space-y-2.5 shadow-2xs",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-baseline justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-bold text-neutral-600",
															children: productModalQty > 1 ? `Preço (${productModalQty}x ${formatBRL(productPrice)})` : "Preço"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-baseline gap-2",
															children: [selectedProductModal.precoAntigo && selectedProductModal.precoAntigo > productPrice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs text-neutral-400 line-through font-mono-num",
																children: formatBRL(selectedProductModal.precoAntigo * productModalQty)
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xl font-black text-[#FF6A00] font-mono-num",
																children: formatBRL(subtotalProduto)
															})]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "pt-2.5 border-t border-[#FFE2CC] flex items-center justify-between gap-2 text-xs",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-bold text-neutral-600 inline-flex items-center gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), productFrete.isRetirada ? "Retirada" : "Frete"]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `font-mono-num text-sm font-extrabold ${productFrete.isCalculating ? "text-neutral-500" : productFrete.isGratis ? "text-emerald-600" : productFrete.foraAreaEntrega || productFrete.routeUnavailable ? "text-red-600" : "text-neutral-900"}`,
															children: productFrete.isRetirada ? "Retirada: Grátis" : productFrete.isCalculating ? "Calculando frete..." : productFrete.routeUnavailable ? "Rota indisponível" : productFrete.foraAreaEntrega ? "Fora da área de entrega" : productFrete.isGratis ? "GRÁTIS" : formatBRL(productFrete.valorFrete)
														})]
													}),
													!productFrete.isCalculating && productFrete.freteGratisAcimaLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5",
														children: productFrete.freteGratisAcimaLabel
													}),
													!productFrete.foraAreaEntrega && !productFrete.routeUnavailable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "pt-2.5 border-t border-[#FFE2CC] flex items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-sm font-extrabold text-neutral-900",
															children: "Total com frete"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-lg font-black font-mono-num text-[#FF6A00]",
															children: productFrete.isCalculating ? "Calculando..." : formatBRL(totalComFrete)
														})]
													})
												]
											}),
											!canAdd && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-bold text-red-700",
												children: "Esta loja está fechada no momento."
											})
										]
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "shrink-0 bg-white border-t border-[#FFD6BA] px-4 pt-3 pb-[max(0.9rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.06)]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "max-w-xl mx-auto w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: !canAdd,
										onClick: () => handleAddItemFromStore(selectedProductModal.loja, selectedProductModal.item, false, {
											openBag: true,
											qty: productModalQty
										}),
										className: "w-full min-h-[52px] rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.98] disabled:opacity-50 text-white text-sm sm:text-base font-black tracking-wide shadow-lg shadow-[#FF6A00]/25 transition-all cursor-pointer flex items-center justify-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ADICIONAR · ", formatBRL(totalComFrete)] })]
									})
								})
							})
						]
					});
				})(),
				addressPickerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
					onClick: () => {
						setAddressPickerOpen(false);
						setAddressQuickAddOpen(false);
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border-2 border-[#FF6A00] rounded-3xl max-w-md w-full shadow-2xl apk-modal-card overflow-hidden",
						onClick: (e) => e.stopPropagation(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm sm:text-base font-extrabold truncate",
									children: "Escolha seu endereço"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Fechar janela de endereços",
								onClick: () => {
									setAddressPickerOpen(false);
									setAddressQuickAddOpen(false);
								},
								className: "w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-4 sm:p-5 space-y-3 apk-modal-scroll",
							children: savedAddresses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center py-6 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center mx-auto",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-6 h-6" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-extrabold text-neutral-900",
											children: "Nenhum endereço salvo ainda"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-500",
											children: "Cadastre Casa, Trabalho ou outros locais na aba Meus Endereços."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setAddressPickerOpen(false);
											openEnderecosScreen();
										},
										className: "h-10 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer transition-colors",
										children: "Ir para Meus Endereços"
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: [...savedAddresses].sort((a, b) => {
									const rank = (item) => {
										const k = detectAddressKind(item);
										return k === "CASA" ? 0 : k === "TRABALHO" ? 1 : 2;
									};
									return rank(a) - rank(b);
								}).map((addr) => {
									const kind = detectAddressKind(addr);
									const isActive = addressMode === "SAVED" && (selectedAddressId === addr.id || customEndereco.trim().toLowerCase() === addr.endereco.trim().toLowerCase());
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void handleSelectSavedAddress(addr),
										className: `w-full text-left rounded-2xl border-2 p-3 flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${isActive ? "bg-[#FFF0E6] border-[#FF6A00]" : "bg-white border-[#FFE5D4] hover:border-[#FF6A00]/60"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-2.5 min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${isActive ? "bg-[#FF6A00] text-white" : "bg-[#FFF0E6] text-[#FF6A00]"}`,
												children: kind === "CASA" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-4 h-4" }) : kind === "TRABALHO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-extrabold text-[#FF6A00] truncate",
														children: kind === "CASA" ? "Casa" : kind === "TRABALHO" ? "Trabalho" : addr.apelido
													}), isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-1.5 py-0.5 rounded-md bg-emerald-600 text-white text-[9px] font-extrabold shrink-0",
														children: "ATUAL"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-bold text-neutral-800 mt-0.5 break-words leading-snug",
													children: addr.endereco
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `h-9 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center shrink-0 ${isActive ? "bg-emerald-600 text-white" : "bg-[#FF6A00] text-white"}`,
											children: isActive ? "Usando" : "Usar"
										})]
									}, addr.id);
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-center text-neutral-500 pt-1",
								children: [
									"Para cadastrar ou editar endereços, acesse a aba ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Meus Endereços" }),
									" no menu."
								]
							})] })
						})]
					})
				}),
				supportChatOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "fixed inset-0 z-50 bg-[#FFF8F3] flex flex-col w-full h-[100dvh]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
						className: "bg-[#FF6A00] text-white px-3 sm:px-5 py-3 shadow-sm shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-2xl w-full mx-auto flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [
									showBackButtons && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSupportChatOpen(false),
										"aria-label": "Voltar para o app",
										className: "inline-flex items-center gap-1 h-9 px-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold shrink-0 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Voltar" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-full bg-white/20 border border-white/40 flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-5 h-5 text-white" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-black text-white leading-tight truncate",
											children: "Suporte BTMFood · Robô"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-semibold text-white/90 truncate",
											children: "Atendimento imediato e encaminhamento organizado"
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSupportChatOpen(false),
								"aria-label": "Fechar atendimento",
								className: "w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 min-h-0 flex flex-col max-w-2xl w-full mx-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupportRobotChat, {
							origem: "CLIENTE",
							remetenteNome: clientSupportContext.nome,
							userContext: clientSupportContext,
							myTickets: mySupportTickets,
							onSubmitTicket: handleSubmitClientSupportTicket,
							onClose: () => setSupportChatOpen(false)
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmailVerificationModal, {
					pending: pendingVerify,
					busy,
					onClose: () => setPendingVerify(null),
					onVerifyCode: onVerifyEmailCode,
					onResendCode: onResendEmailCode
				})
			]
		})]
	});
};
export { ClienteApp };
