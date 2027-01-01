import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { $ as Package, A as Star, Bn as Banknote, C as Trash2, Ct as LoaderCircle, D as Tag, Dn as Check, Fn as Box, H as RefreshCw, Ht as Flag, In as Bot, J as Plus, K as QrCode, Kn as ArrowLeft, Kt as Eye, Ln as Bike, Mt as House, N as ShoppingBag, O as Sun, Pn as Briefcase, R as Search, Rt as Gift, St as LocateFixed, Tn as ChevronDown, Un as ArrowUp, V as RotateCcw, Vt as Flame, Xn as require_react, Z as Pencil, an as CornerUpLeft, at as Minimize2, bn as CircleCheck, d as Volume2, ft as Maximize2, gt as Mail, i as Wrench, in as CornerUpRight, it as Minus, k as Store, kn as Camera, l as Wallet, mn as Clock, mt as MapPin, on as Copy, qt as EyeOff, r as X, rn as CreditCard, rt as Moon, sn as Compass, tt as Navigation, u as VolumeX, un as CloudRain, x as TriangleAlert, xn as CircleAlert, yt as Lock, z as Scale } from "./vendor-icons-CWGYxHAT.js";
import { t as ClienteAvatar } from "./ClienteAvatar-DCNKfgIV.js";
import { t as QRCodeSVG } from "./esm-BFD4FRZv.js";
import { $ as useAuth, B as dish_churrasquinho_espetinho_1796949514421_default, C as PasswordInput, Ft as resolveMaintenanceForLocation, G as dish_pizza_artesanal_1796686874431_default, H as dish_bebidas_geladas_1796949512176_default, It as fetchStoreRouteDistances, K as dish_torta_capixaba_1796686875542_default, Lt as getCachedStoreRouteDistance, Nt as isOrderInProgressStatus, Rt as isValidRouteCoord, U as dish_comida_japonesa_1796686877205_default, V as dish_coxinha_brasileira_1796949513791_default, W as dish_acai_bowl_1796686875791_default, Wt as isAiStudioEditMode, _ as lookupCepAddress, b as WeatherResponsibilityWarningBox, dn as isProtectedAdminEmailAccount, f as AddressPinMap, fn as isProtectedAdminEmailSync, g as geocodeBrazilianAddressClient, h as formatCepMask, j as ClientFoodCarousel, jt as EMPTY_MAINTENANCE_CONFIG, m as composeAddressFromParts, p as CepAddressInput, q as dish_moqueca_capixaba_1796686872120_default, un as ADMIN_EMAIL_LOCKED_MSG, v as stripCepDigits, wt as isPortalScopedAuthEmail, xt as fetchFreshClienteSaldoFromFirestore } from "./vite-entry-CboZhLOp.js";
import { $t as isDeliveryCategory, At as getAvailableDriversForStore, Dt as formatWeightKg, Jn as isLegacyStorePlaceholderCoords, Kt as getPlatformPixConfig, Ln as stripDocumentDigits, Lt as getEffectiveLojaCoverageKm, Mn as parseGfoodPlatformRules, Mt as getDeliveryAutoConfirmRemainingMs, Ot as fromCents, Q as areSameCity, Qt as isDeliveryAutoConfirmedByApp, Rn as toCents, St as formatDateTime, Tn as parseCaixaAjusteFinanceiro, Yn as isValidNonZeroCoords, Zt as haversineKm, _t as formatBRL, ct as canClienteCancelPedido, d as BTMFOOD_LOGO_URL, dn as isSupermercadoCategory, fn as isValidCpf, ft as computeCardInstallmentDetails, gn as maskCpf, gt as evaluatePedidoTravado, ht as evaluateOrderWeightRules, kn as parseDeliveryPricingRules, mn as isValidEmail, nn as isOrderRatedByCustomer, o as BLOCKED_DELIVERED_CANCEL_LOG, r as ALEGRE_ES_CENTER, rt as calculateCustomerStoreFreight, tn as isFarmaciaCategory, wt as formatOrderStatusLabel, x as CARD_INSTALLMENT_RATES, zt as getMaxCardInstallmentsForAmount } from "./btm-BUD3lQvv.js";
import { m as toFriendlyClientError, o as auth } from "./firebase-nxQG3j79.js";
import { t as require_jsx_runtime } from "./vendor-react-D2INy1bo.js";
import { b as Zp, h as registerBtmMapProtocols, i as buildBtmMapStyle, l as formatManeuverDistance, m as prepareMapLibreWorker, s as fetchOrLoadCachedRoute, u as getSavedDriverMapTheme, v as saveDriverMapTheme, x as aA, y as Hk } from "./offline-map-packs-BqoMJZv8.js";
/* empty css                     */
import { d as speakFemaleGpsInstruction, m as stopGpsVoiceSpeech, n as buildNavigationVoicePhrase, o as preloadFemaleGpsVoices } from "./gps-voice-navigation-CKJ8yZ15.js";
import { n as OrderChatBox, t as EmailVerificationModal } from "./EmailVerificationModal-Dd0_8wZS.js";
import { t as SupportRobotChat } from "./SupportRobotChat--niwSsof.js";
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
var securityLoadPromise = null;
function getMercadoPagoDeviceSessionId() {
	if (typeof window === "undefined") return "";
	const raw = String(window.MP_DEVICE_SESSION_ID ?? "").trim();
	return /^[a-zA-Z0-9._:-]{8,256}$/.test(raw) ? raw : "";
}
function ensureMercadoPagoSecurityLoaded() {
	if (typeof window === "undefined" || typeof document === "undefined") return Promise.resolve("");
	const existingId = getMercadoPagoDeviceSessionId();
	if (existingId) return Promise.resolve(existingId);
	if (securityLoadPromise) return securityLoadPromise;
	securityLoadPromise = new Promise((resolve) => {
		let settled = false;
		const finish = () => {
			if (settled) return;
			settled = true;
			const id = getMercadoPagoDeviceSessionId();
			if (!id) securityLoadPromise = null;
			resolve(id);
		};
		const waitForGlobal = () => {
			const started = Date.now();
			const poll = () => {
				if (getMercadoPagoDeviceSessionId() || Date.now() - started >= 1500) {
					finish();
					return;
				}
				window.setTimeout(poll, 100);
			};
			poll();
		};
		if (document.querySelector("script[src*=\"mercadopago.com/v2/security.js\"]")) {
			waitForGlobal();
			return;
		}
		const script = document.createElement("script");
		script.src = "https://www.mercadopago.com/v2/security.js";
		script.setAttribute("view", "checkout");
		script.async = true;
		script.dataset.mpSecurity = "v2";
		script.onload = () => waitForGlobal();
		script.onerror = () => finish();
		document.head.appendChild(script);
		window.setTimeout(finish, 2e3);
	});
	return securityLoadPromise;
}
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
function extractMpSdkErrorDetail(err) {
	const codeMap = {
		"205": "informe o número do cartão",
		"208": "informe o mês de validade do cartão",
		"209": "informe o ano de validade do cartão",
		"212": "tipo de documento inválido",
		"213": "subtipo de documento inválido",
		"214": "informe o CPF do titular",
		"220": "banco emissor não informado",
		"221": "informe o nome impresso no cartão",
		"224": "informe o código de segurança (CVV)",
		E301: "número do cartão inválido",
		E302: "código de segurança (CVV) inválido",
		E203: "código de segurança (CVV) inválido",
		"316": "nome do titular inválido",
		"322": "tipo de documento inválido",
		"323": "CPF inválido",
		"324": "CPF inválido",
		"325": "mês de validade inválido",
		"326": "ano de validade inválido"
	};
	const formatEntry = (entry) => {
		if (!entry || typeof entry !== "object") return typeof entry === "string" ? entry.trim() : "";
		const rec = entry;
		const code = rec.code !== void 0 && rec.code !== null ? String(rec.code).trim() : "";
		const msg = String(rec.description ?? rec.message ?? "").trim();
		if (code && codeMap[code]) return `${codeMap[code]} (código ${code})`;
		if (code && msg) return `[${code}] ${msg}`;
		return msg || (code ? `código ${code}` : "");
	};
	if (Array.isArray(err)) {
		const parts = err.map(formatEntry).filter(Boolean);
		if (parts.length > 0) return parts.join("; ");
	}
	if (err && typeof err === "object") {
		const rec = err;
		if (Array.isArray(rec.cause) && rec.cause.length > 0) {
			const causeParts = rec.cause.map(formatEntry).filter(Boolean);
			if (causeParts.length > 0) return causeParts.join("; ");
		}
		const direct = formatEntry(rec);
		if (direct) {
			if (direct.toLowerCase().includes("public_key") || direct.includes("401")) return `Public Key do Mercado Pago inválida ou recusada (${direct})`;
			return direct;
		}
	}
	if (typeof err === "string" && err.trim()) return err.trim();
	return "";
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
	const [, deviceSessionId] = await Promise.all([ensureMercadoPagoSdkLoaded(), ensureMercadoPagoSecurityLoaded().catch(() => "")]);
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
		console.error("[BTMFood:MP:SDK] Falha ao tokenizar cartão no Mercado Pago", err);
		const detail = extractMpSdkErrorDetail(err);
		throw new Error(detail ? `Dados do cartão recusados pelo Mercado Pago: ${detail}.` : "Não foi possível validar o cartão no Mercado Pago. Confira número, validade, CVV e CPF.");
	}
	const cardToken = String(tokenRes?.id || "").trim();
	if (!cardToken) throw new Error("Não foi possível validar os dados do cartão. Confira e tente novamente.");
	return {
		cardToken,
		paymentMethodId,
		issuerId,
		last4: String(tokenRes?.last_four_digits || cardNumber.slice(-4)),
		deviceSessionId: deviceSessionId || getMercadoPagoDeviceSessionId()
	};
}
async function tokenizeSavedCardWithMercadoPago(input) {
	const publicKey = String(input.publicKey || "").trim();
	if (!publicKey) throw new Error("Pagamento com cartão temporariamente indisponível. Tente novamente ou pague com PIX.");
	const cardId = String(input.cardId || "").trim();
	if (!/^[a-zA-Z0-9_-]{3,128}$/.test(cardId)) throw new Error("Cartão salvo inválido. Selecione outro cartão ou cadastre novamente.");
	const securityCode = String(input.securityCode || "").replace(/\D/g, "");
	if (securityCode.length < 3 || securityCode.length > 4) throw new Error("Informe o código de segurança (CVV) com 3 ou 4 dígitos.");
	const [, deviceSessionId] = await Promise.all([ensureMercadoPagoSdkLoaded(), ensureMercadoPagoSecurityLoaded().catch(() => "")]);
	if (!window.MercadoPago) throw new Error("Pagamento com cartão indisponível no momento.");
	const mp = new window.MercadoPago(publicKey, { locale: "pt-BR" });
	let tokenRes;
	try {
		tokenRes = await mp.createCardToken({
			cardId,
			securityCode
		});
	} catch (err) {
		console.error("[BTMFood:MP:SDK] Falha ao tokenizar cartão salvo no Mercado Pago", err);
		const detail = extractMpSdkErrorDetail(err);
		throw new Error(detail ? `O Mercado Pago recusou a validação do cartão salvo: ${detail}.` : "Não foi possível confirmar o CVV do cartão salvo. Confira os dígitos e tente novamente.");
	}
	const cardToken = String(tokenRes?.id || "").trim();
	if (!cardToken) throw new Error("Não foi possível confirmar o cartão salvo. Tente novamente.");
	return {
		cardToken,
		deviceSessionId: deviceSessionId || getMercadoPagoDeviceSessionId()
	};
}
// src/components/ClienteTrackingMap.tsx
var import_jsx_runtime = require_jsx_runtime();
var ClienteTrackingMap = ({ pedido, loja, entregador }) => {
	const isRetirada = pedido.tipoEntrega === "RETIRADA";
	const isProprio = pedido.entregadorOrigem === "PROPRIO";
	const isOutForCustomer = pedido.status === "EM_ENTREGA" && (Boolean(pedido.coletadoLojaEm) || isProprio);
	const isDriverGoingToStore = pedido.status === "EM_ENTREGA" && !isOutForCustomer && !isRetirada;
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
	const progressPct = stepIndex === 0 ? 15 : stepIndex === 1 ? 48 : stepIndex === 2 ? 82 : 100;
	let statusHeadline = "Pedido recebido pela loja";
	let statusSubtitle = loja?.nome ? `Aguardando confirmação de ${loja.nome}` : "Aguardando confirmação da loja";
	if (pedido.status === "ENTREGUE") {
		statusHeadline = isRetirada ? "Pedido retirado!" : "Pedido entregue!";
		statusSubtitle = "Entrega concluída com sucesso.";
	} else if (isOutForCustomer) {
		if (pedido.chegouClienteEm) {
			statusHeadline = "Entregador chegou no endereço!";
			statusSubtitle = "Informe o código de 4 dígitos para receber seu pedido.";
		} else {
			statusHeadline = "Pedido saiu para entrega";
			statusSubtitle = isProprio ? "O entregador próprio da loja está a caminho do seu endereço." : "Seu pedido está a caminho do seu endereço.";
		}
	} else if (isDriverGoingToStore) {
		statusHeadline = pedido.chegouLojaEm ? "Entregador na loja" : "Entregador indo até a loja";
		statusSubtitle = pedido.chegouLojaEm ? "Aguardando a retirada do seu pedido para sair para entrega." : "Seu entregador já aceitou e está indo buscar o pedido na loja.";
	} else if (pedido.status === "AGUARDANDO_ENTREGADOR" || pedido.status === "PRONTO") {
		statusHeadline = "Pedido pronto na loja";
		statusSubtitle = isProprio ? "Aguardando saída do entregador da loja." : "Chamando entregador disponível para retirar seu pedido.";
	} else if (pedido.status === "ACEITO") {
		statusHeadline = "Pedido em preparo";
		statusSubtitle = loja?.nome ? `${loja.nome} aceitou e está preparando seu pedido.` : "A loja aceitou e está preparando seu pedido.";
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl overflow-hidden border border-[#FFD6BA] bg-white shadow-xs",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-4 py-3 bg-[#FF6A00] text-white flex flex-wrap items-center justify-between gap-2 text-xs",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2.5 font-bold min-w-0",
				children: [entregador ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-8 h-8 rounded-full border-2 border-white bg-white/20 overflow-hidden flex items-center justify-center shrink-0",
					children: entregador.fotoRosto ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: entregador.fotoRosto,
						alt: entregador.nome,
						className: "w-full h-full object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4 text-white" })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0",
					children: pedido.status === "ENTREGUE" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-white" }) : isOutForCustomer || isProprio ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4 text-white" }) : pedido.status === "PRONTO" || pedido.status === "AGUARDANDO_ENTREGADOR" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "w-4 h-4 text-white" }) : pedido.status === "ACEITO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4 text-white" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-white" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-extrabold truncate",
						children: statusHeadline
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-medium text-white/90 block truncate",
						children: entregador ? `${entregador.nome} · ${statusSubtitle}` : statusSubtitle
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 py-3.5 bg-[#FFFDFB] space-y-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-2 w-full rounded-full bg-[#FFF0E6] overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full rounded-full bg-[#FF6A00] transition-all duration-500",
					style: { width: `${progressPct}%` }
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 gap-1 text-[10px] sm:text-[11px] font-bold text-center",
				children: timelineLabels.map((label, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1.5 rounded-full transition-colors ${idx <= stepIndex ? "bg-[#FF6A00]" : "bg-[#FFF0E6]"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: idx <= stepIndex ? "text-[#FF6A00]" : "text-neutral-400",
						children: label
					})]
				}, label))
			})]
		})]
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
function getLegacySavedCardsStorageKey(clienteId) {
	return `btmfood_saved_cards_v1_${clienteId ?? "guest"}`;
}
function formatCardNumberInput(value) {
	return value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
}
function formatCardExpiryInput(value) {
	const digits = value.replace(/\D/g, "").slice(0, 4);
	if (digits.length <= 2) return digits;
	return `${digits.slice(0, 2)}/${digits.slice(2)}`;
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
var LEGACY_MANUAL_REGION_STORAGE_KEY = "btm_last_known_region_city_v1";
function clearLegacyManualRegionStorage() {
	try {
		if (typeof window === "undefined") return;
		window.localStorage.removeItem(LEGACY_MANUAL_REGION_STORAGE_KEY);
	} catch {}
}
function resolvePromoSubCategory(item) {
	const cat = normalizeCityText(item.categoriaCardapio || "");
	const itemName = normalizeCityText(item.nome || "");
	if (/\bacai\b|acaiteria/.test(itemName)) return null;
	if (!cat) return null;
	if (/\bacai\b|acaiteria/.test(cat) && !/doce|sobremesa|bolo|confeitaria|doceria|torta|pudim|brownie|churros/.test(cat)) return null;
	if (/\bcombo(s)?\b/.test(cat)) return "COMBOS";
	if (/\blanche(s)?\b|lanchonete|hamburgu|burgu|sanduich|hot\s*dog|cachorro\s*quente/.test(cat)) return /\bcombo(s)?\b/.test(itemName) ? "COMBOS" : "LANCHES";
	if (/\bpizza(s)?\b|pizzaria/.test(cat)) return "PIZZAS";
	if (/\bmarmit|quentinha/.test(cat)) return "MARMITAS";
	if (/\bdoce(s)?\b|sobremesa|confeitaria|doceria|\bbolo(s)?\b|\btorta(s)?\b|brigadeir|brownie|churros|sorvet/.test(cat)) return "DOCES";
	return null;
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
	irupi: {
		label: "Irupi",
		lat: -20.345,
		lng: -41.6414
	},
	ibatiba: {
		label: "Ibatiba",
		lat: -20.2339,
		lng: -41.5106
	},
	"conceicao do castelo": {
		label: "Conceição do Castelo",
		lat: -20.3653,
		lng: -41.2439
	},
	brejetuba: {
		label: "Brejetuba",
		lat: -20.1456,
		lng: -41.2903
	},
	lajinha: {
		label: "Lajinha",
		lat: -20.1508,
		lng: -41.6161
	},
	manhuacu: {
		label: "Manhuaçu",
		lat: -20.2581,
		lng: -42.0336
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
function emptyStructuredAddressDraft() {
	return {
		cep: "",
		rua: "",
		numero: "",
		bairro: "",
		complemento: "",
		referencia: "",
		cidade: "",
		uf: ""
	};
}
function parseAddressIntoDraft(raw) {
	const base = emptyStructuredAddressDraft();
	const trimmed = String(raw || "").trim();
	if (!trimmed) return base;
	let working = trimmed;
	const cepMatch = working.match(/\bCEP\s*(\d{5}-?\d{3})\b/i) || working.match(/\b(\d{5}-\d{3})\b/);
	if (cepMatch) {
		base.cep = formatCepMask(cepMatch[1]);
		working = working.replace(cepMatch[0], "");
	}
	const refMatch = working.match(/(?:^|\s*-\s*)Ref\.\s*:\s*(.+?)(?=\s*-\s*|$)/i);
	if (refMatch) {
		base.referencia = refMatch[1].trim();
		working = working.replace(refMatch[0], "");
	}
	const parts = working.split(/\s*-\s*/).map((p) => p.trim()).filter(Boolean);
	if (parts.length === 0) return base;
	const cityUfMatch = parts[parts.length - 1].match(/^(.+?)\s*\/\s*([A-Z]{2})$/i);
	if (cityUfMatch) {
		base.cidade = cityUfMatch[1].trim();
		base.uf = cityUfMatch[2].trim().toUpperCase();
		parts.pop();
	}
	if (parts.length > 0) {
		const first = parts.shift();
		const commaIdx = first.lastIndexOf(",");
		if (commaIdx > 0) {
			base.rua = first.slice(0, commaIdx).trim();
			base.numero = first.slice(commaIdx + 1).trim();
		} else base.rua = first;
	}
	if (parts.length === 1) base.bairro = parts[0];
	else if (parts.length >= 2) {
		base.complemento = parts[0];
		base.bairro = parts[1];
	}
	return base;
}
function composeStructuredAddressDraft(d) {
	const base = composeAddressFromParts({
		logradouro: d.rua,
		numero: d.numero,
		complemento: d.complemento,
		bairro: d.bairro,
		cidade: d.cidade,
		uf: d.uf,
		cep: d.cep
	});
	const ref = d.referencia.trim();
	if (!ref) return base;
	return base ? `${base} - Ref.: ${ref}` : `Ref.: ${ref}`;
}
function getActiveAddressChoiceKey(clienteId) {
	return `btmfood_active_address_choice_v1_${clienteId ?? "guest"}`;
}
function readActiveAddressChoice(clienteId) {
	try {
		const raw = window.localStorage.getItem(getActiveAddressChoiceKey(clienteId));
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (parsed && parsed.mode === "SAVED" && typeof parsed.endereco === "string" && typeof parsed.lat === "number" && typeof parsed.lng === "number" && Number.isFinite(parsed.lat) && Number.isFinite(parsed.lng)) return {
			mode: "SAVED",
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
var ALLOWED_PROFILE_PHOTO_MIME_TYPES = /* @__PURE__ */ new Set([
	"image/jpeg",
	"image/png",
	"image/webp"
]);
function isSafeClientPhotoSrc(src) {
	const s = String(src ?? "").trim();
	if (!s) return false;
	return /^https:\/\//i.test(s) || /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(s);
}
function estimateDataUrlBytes(dataUrl) {
	const commaIdx = dataUrl.indexOf(",");
	const b64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
	return Math.ceil(b64.length * 3 / 4);
}
function compressProfilePhotoToDataUrl(file) {
	return new Promise((resolve, reject) => {
		const mime = String(file.type || "").toLowerCase();
		if (!ALLOWED_PROFILE_PHOTO_MIME_TYPES.has(mime)) {
			reject(/* @__PURE__ */ new Error("Formato inválido. Envie uma imagem JPG, PNG ou WEBP."));
			return;
		}
		const reader = new FileReader();
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Não foi possível ler o arquivo selecionado."));
		reader.onload = () => {
			const img = new Image();
			img.onerror = () => reject(/* @__PURE__ */ new Error("Arquivo inválido. Selecione uma imagem JPG, PNG ou WEBP."));
			img.onload = () => {
				const renderAt = (maxSide, quality) => {
					const scale = Math.min(1, maxSide / Math.max(img.width, img.height, 1));
					const width = Math.max(1, Math.round(img.width * scale));
					const height = Math.max(1, Math.round(img.height * scale));
					const canvas = document.createElement("canvas");
					canvas.width = width;
					canvas.height = height;
					const ctx = canvas.getContext("2d");
					if (!ctx) throw new Error("Não foi possível processar a imagem.");
					ctx.fillStyle = "#FFFFFF";
					ctx.fillRect(0, 0, width, height);
					ctx.drawImage(img, 0, 0, width, height);
					return canvas.toDataURL("image/jpeg", quality);
				};
				try {
					const maxBytes = 199680;
					for (const q of [
						.86,
						.78,
						.7,
						.62,
						.54,
						.45,
						.36
					]) {
						const candidate = renderAt(512, q);
						if (estimateDataUrlBytes(candidate) <= maxBytes) {
							resolve(candidate);
							return;
						}
					}
					for (const side of [
						384,
						320,
						256
					]) for (const q of [
						.74,
						.6,
						.48
					]) {
						const candidate = renderAt(side, q);
						if (estimateDataUrlBytes(candidate) <= maxBytes) {
							resolve(candidate);
							return;
						}
					}
					resolve(renderAt(256, .45));
				} catch (err) {
					reject(err instanceof Error ? err : /* @__PURE__ */ new Error("Erro ao comprimir a foto de perfil."));
				}
			};
			img.src = String(reader.result || "");
		};
		reader.readAsDataURL(file);
	});
}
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
var ClienteApp = ({ data, busy, userEmail, userName, userPhotoUrl = "", maintenanceConfig = EMPTY_MAINTENANCE_CONFIG, customSessionTargetId = null, menuSignal = null, isGuestMode = false, onRequireLogin, onCartSummaryChange, apiFetch, onNotify, onRefresh, onCalculatePedido, onCreatePedido, onCreateCliente, onUpdateCliente, onVerifyEmailCode, onResendEmailCode, onOpenSupport }) => {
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
	const formasPagamentoAceitas = (0, import_react.useMemo)(() => parseCaixaAjusteFinanceiro(data.configuracoes).formasPagamentoAceitas, [data.configuracoes]);
	const visibleLojas = (0, import_react.useMemo)(() => data.lojas.filter((l) => l.aprovadoAdm !== false), [data.lojas]);
	const [search, setSearch] = (0, import_react.useState)("");
	const [supportChatOpen, setSupportChatOpen] = (0, import_react.useState)(false);
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("Todas");
	const [selectedMenuCategory, setSelectedMenuCategory] = (0, import_react.useState)("Todos");
	const [selectedLoja, setSelectedLoja] = (0, import_react.useState)(visibleLojas.find((l) => l.ativa) ?? visibleLojas[0] ?? null);
	const myCliente = (0, import_react.useMemo)(() => {
		if (customSessionTargetId) return data.clientes.find((c) => c.id === customSessionTargetId) ?? null;
		const emailNorm = userEmail.trim().toLowerCase();
		if (emailNorm) {
			const byEmail = data.clientes.find((c) => (c.email || "").trim().toLowerCase() === emailNorm);
			if (byEmail) return byEmail;
		}
		const authUid = auth.currentUser?.uid?.trim() || "";
		if (authUid) return data.clientes.find((c) => String(c.uid || "").trim() === authUid || String(c.authUid || "").trim() === authUid) ?? null;
		return null;
	}, [
		data.clientes,
		customSessionTargetId,
		userEmail
	]);
	const [cartEntries, setCartEntries] = (0, import_react.useState)([]);
	const [highlightedOrderId, setHighlightedOrderId] = (0, import_react.useState)(null);
	const [selectedClienteId, setSelectedClienteId] = (0, import_react.useState)(myCliente?.id ?? 0);
	const [customEndereco, setCustomEndereco] = (0, import_react.useState)(myCliente?.enderecoPadrao ?? "");
	const [estradaDeChaoDraft, setEstradaDeChaoDraft] = (0, import_react.useState)(Boolean(myCliente?.estradaDeChao));
	const [cidadeCapitalDraft, setCidadeCapitalDraft] = (0, import_react.useState)(Boolean(myCliente?.cidadeCapital));
	const [clientGpsCoords, setClientGpsCoords] = (0, import_react.useState)({
		lat: ALEGRE_ES_CENTER.lat - .0025,
		lng: ALEGRE_ES_CENTER.lng - .0025
	});
	const [gpsStatus, setGpsStatus] = (0, import_react.useState)("requesting");
	const [gpsDetectedCity, setGpsDetectedCity] = (0, import_react.useState)(null);
	const [outsideAddressConfirmModal, setOutsideAddressConfirmModal] = (0, import_react.useState)(null);
	const gpsDetectedCityRef = (0, import_react.useRef)(null);
	const lastResolvedGpsCoordsRef = (0, import_react.useRef)(null);
	const visibleLojasRef = (0, import_react.useRef)(visibleLojas);
	const customEnderecoRef = (0, import_react.useRef)(customEndereco);
	(0, import_react.useEffect)(() => {
		clearLegacyManualRegionStorage();
	}, []);
	(0, import_react.useEffect)(() => {
		gpsDetectedCityRef.current = gpsDetectedCity;
	}, [gpsDetectedCity]);
	(0, import_react.useEffect)(() => {
		visibleLojasRef.current = visibleLojas;
	}, [visibleLojas]);
	(0, import_react.useEffect)(() => {
		customEnderecoRef.current = customEndereco;
	}, [customEndereco]);
	const applyDetectedGpsCity = (0, import_react.useCallback)((city) => {
		const cleaned = String(city || "").trim();
		if (!cleaned) return;
		setGpsDetectedCity(cleaned);
	}, []);
	const [destinoCoords, setDestinoCoords] = (0, import_react.useState)({
		lat: ALEGRE_ES_CENTER.lat - .0025,
		lng: ALEGRE_ES_CENTER.lng - .0025
	});
	const [formaPagamento, setFormaPagamento] = (0, import_react.useState)("PIX");
	const [parcelasCartao, setParcelasCartao] = (0, import_react.useState)(1);
	const [cardMode, setCardMode] = (0, import_react.useState)("CREDITO");
	const [savedCards, setSavedCards] = (0, import_react.useState)([]);
	const [savedCardsLoading, setSavedCardsLoading] = (0, import_react.useState)(false);
	const [savingNewCard, setSavingNewCard] = (0, import_react.useState)(false);
	const [deletingCardId, setDeletingCardId] = (0, import_react.useState)(null);
	const [selectedCardId, setSelectedCardId] = (0, import_react.useState)(null);
	const [showAddCardForm, setShowAddCardForm] = (0, import_react.useState)(false);
	const [cardForm, setCardForm] = (0, import_react.useState)({
		numero: "",
		nome: "",
		validade: "",
		cvv: "",
		cpf: "",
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
	const [orderUseNewCard, setOrderUseNewCard] = (0, import_react.useState)(false);
	const [orderSelectedSavedCardId, setOrderSelectedSavedCardId] = (0, import_react.useState)(null);
	const [orderSavedCardCvv, setOrderSavedCardCvv] = (0, import_react.useState)("");
	const [saveCardForFuture, setSaveCardForFuture] = (0, import_react.useState)(true);
	const [copiedCode, setCopiedCode] = (0, import_react.useState)(false);
	const { requestClienteEmailChangeOtp, confirmClienteEmailChange } = useAuth();
	const [profileForm, setProfileForm] = (0, import_react.useState)({
		nome: "",
		telefone: "",
		cpf: "",
		email: userEmail || "",
		enderecoPadrao: "",
		estradaDeChao: false
	});
	const [profilePinCoords, setProfilePinCoords] = (0, import_react.useState)(ALEGRE_ES_CENTER);
	const [profileError, setProfileError] = (0, import_react.useState)(null);
	const [profileSuccessMsg, setProfileSuccessMsg] = (0, import_react.useState)(null);
	const [profilePhotoPreview, setProfilePhotoPreview] = (0, import_react.useState)(userPhotoUrl || "");
	const [profilePhotoBusy, setProfilePhotoBusy] = (0, import_react.useState)(false);
	const [profilePhotoError, setProfilePhotoError] = (0, import_react.useState)(null);
	const [profilePhotoMenuOpen, setProfilePhotoMenuOpen] = (0, import_react.useState)(false);
	const profilePhotoInputRef = (0, import_react.useRef)(null);
	const [emailChangeModalOpen, setEmailChangeModalOpen] = (0, import_react.useState)(false);
	const [emailChangeStep, setEmailChangeStep] = (0, import_react.useState)("credentials");
	const [emailChangeNewEmail, setEmailChangeNewEmail] = (0, import_react.useState)("");
	const [emailChangePassword, setEmailChangePassword] = (0, import_react.useState)("");
	const [emailChangeCode, setEmailChangeCode] = (0, import_react.useState)("");
	const [emailChangeChallengeToken, setEmailChangeChallengeToken] = (0, import_react.useState)("");
	const [emailChangeCooldown, setEmailChangeCooldown] = (0, import_react.useState)(0);
	const [emailChangeBusy, setEmailChangeBusy] = (0, import_react.useState)(false);
	const [emailChangeError, setEmailChangeError] = (0, import_react.useState)(null);
	const emailChangeCodeInputRef = (0, import_react.useRef)(null);
	const [isProtectedAdminEmailAsync, setIsProtectedAdminEmailAsync] = (0, import_react.useState)(false);
	const isProtectedAdminEmail = (0, import_react.useMemo)(() => {
		const candidateEmail = (myCliente?.email || userEmail || auth.currentUser?.email || "").trim().toLowerCase();
		return isProtectedAdminEmailAsync || isProtectedAdminEmailSync(candidateEmail, null, {
			colaboradores: data.colaboradores,
			socios: data.socios
		});
	}, [
		isProtectedAdminEmailAsync,
		myCliente?.email,
		userEmail,
		data.colaboradores,
		data.socios
	]);
	(0, import_react.useEffect)(() => {
		let active = true;
		const candidateEmail = (myCliente?.email || userEmail || auth.currentUser?.email || "").trim().toLowerCase();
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
	}, [myCliente?.email, userEmail]);
	(0, import_react.useEffect)(() => {
		if (!emailChangeModalOpen || emailChangeStep !== "code") return;
		const timer = window.setTimeout(() => {
			emailChangeCodeInputRef.current?.focus();
		}, 50);
		return () => window.clearTimeout(timer);
	}, [emailChangeModalOpen, emailChangeStep]);
	const [checkoutCpfError, setCheckoutCpfError] = (0, import_react.useState)(null);
	const [pendingVerify, setPendingVerify] = (0, import_react.useState)(null);
	const [viewMode, setViewMode] = (0, import_react.useState)("cardapio");
	const [storeMenuOpen, setStoreMenuOpen] = (0, import_react.useState)(false);
	const [activeMenuScreen, setActiveMenuScreen] = (0, import_react.useState)("none");
	const [bagModalOpen, setBagModalOpen] = (0, import_react.useState)(false);
	const [promoPageCategory, setPromoPageCategory] = (0, import_react.useState)(null);
	const [promoSubFilter, setPromoSubFilter] = (0, import_react.useState)("TODOS");
	(0, import_react.useEffect)(() => {
		setPromoSubFilter("TODOS");
	}, [promoPageCategory]);
	const [selectedProductModal, setSelectedProductModal] = (0, import_react.useState)(null);
	const [closedFeaturedNotice, setClosedFeaturedNotice] = (0, import_react.useState)(null);
	const [productModalQty, setProductModalQty] = (0, import_react.useState)(1);
	(0, import_react.useEffect)(() => {
		if (selectedProductModal) setProductModalQty(1);
	}, [selectedProductModal]);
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
	const [enderecosEditorOpen, setEnderecosEditorOpen] = (0, import_react.useState)(false);
	const [editingAddressId, setEditingAddressId] = (0, import_react.useState)("NEW");
	const [addressApelidoDraft, setAddressApelidoDraft] = (0, import_react.useState)("");
	const [addressDraft, setAddressDraft] = (0, import_react.useState)("");
	const [structuredAddr, setStructuredAddr] = (0, import_react.useState)(emptyStructuredAddressDraft);
	const [addrCepBusy, setAddrCepBusy] = (0, import_react.useState)(false);
	const [addrCepError, setAddrCepError] = (0, import_react.useState)(null);
	const addrGeocodeTimerRef = (0, import_react.useRef)(null);
	const addrGeocodeSeqRef = (0, import_react.useRef)(0);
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
		if (usarCreditos && !formasPagamentoAceitas.saldo) setUsarCreditos(false);
		const isDinheiroValid = tipoEntrega === "RETIRADA";
		if (!(formaPagamento === "PIX" && formasPagamentoAceitas.pix || formaPagamento === "CARTAO" && formasPagamentoAceitas.cartao || formaPagamento === "DINHEIRO" && isDinheiroValid)) {
			if (formasPagamentoAceitas.pix) setFormaPagamento("PIX");
			else if (formasPagamentoAceitas.cartao) setFormaPagamento("CARTAO");
			else if (isDinheiroValid) setFormaPagamento("DINHEIRO");
		}
	}, [
		tipoEntrega,
		formaPagamento,
		formasPagamentoAceitas,
		usarCreditos
	]);
	const detectCityFromCoords = (0, import_react.useCallback)(async (coords) => {
		try {
			const controller = new AbortController();
			const timer = window.setTimeout(() => controller.abort(), 4500);
			const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${encodeURIComponent(String(coords.lat))}&lon=${encodeURIComponent(String(coords.lng))}&zoom=12&addressdetails=1`, { signal: controller.signal });
			window.clearTimeout(timer);
			if (resp.ok) {
				const a = (await resp.json())?.address;
				const cityName = (a?.city || a?.town || a?.municipality || a?.village || "").trim();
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
		const nearestStore = [...visibleLojasRef.current].filter((l) => isValidNonZeroCoords(l.lat, l.lng) && Boolean(l.cidade?.trim())).map((l) => ({
			city: l.cidade.trim(),
			d: haversineKm(coords.lat, coords.lng, l.lat, l.lng)
		})).sort((a, b) => a.d - b.d)[0];
		if (nearestStore && nearestStore.d <= 25) return nearestStore.city;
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
			if (applyToDestination) setDestinoCoords(coords);
			setGpsStatus("granted");
			lastResolvedGpsCoordsRef.current = coords;
			detectCityFromCoords(coords).then((city) => {
				if (city) applyDetectedGpsCity(city);
			});
		}, () => {
			setGpsStatus("denied");
		}, {
			enableHighAccuracy: true,
			timeout: 8e3,
			maximumAge: 3e4
		});
	}, [detectCityFromCoords, applyDetectedGpsCity]);
	(0, import_react.useEffect)(() => {
		requestClientGps(false);
		if (!navigator.geolocation || typeof navigator.geolocation.watchPosition !== "function") return;
		let watchDetectInFlight = false;
		const watchId = navigator.geolocation.watchPosition((pos) => {
			const coords = {
				lat: pos.coords.latitude,
				lng: pos.coords.longitude
			};
			setClientGpsCoords(coords);
			setGpsStatus("granted");
			const prev = lastResolvedGpsCoordsRef.current;
			const movedEnough = !prev || haversineKm(prev.lat, prev.lng, coords.lat, coords.lng) >= 1.5;
			if ((!gpsDetectedCityRef.current || movedEnough) && !watchDetectInFlight) {
				watchDetectInFlight = true;
				lastResolvedGpsCoordsRef.current = coords;
				detectCityFromCoords(coords).then((city) => {
					if (city) applyDetectedGpsCity(city);
				}).finally(() => {
					watchDetectInFlight = false;
				});
			}
		}, () => {}, {
			enableHighAccuracy: true,
			timeout: 12e3,
			maximumAge: 15e3
		});
		return () => {
			navigator.geolocation.clearWatch(watchId);
		};
	}, [
		requestClientGps,
		detectCityFromCoords,
		applyDetectedGpsCity
	]);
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
		setProfileSuccessMsg(null);
		setProfilePhotoError(null);
		setProfilePhotoMenuOpen(false);
		const rawAuthEmail = auth.currentUser?.email?.trim().toLowerCase() || "";
		const realLoginEmail = rawAuthEmail && !isPortalScopedAuthEmail(rawAuthEmail) ? rawAuthEmail : "";
		const syncedUserEmail = userEmail.trim().toLowerCase();
		const preferredEmail = realLoginEmail || (syncedUserEmail && !isPortalScopedAuthEmail(syncedUserEmail) ? syncedUserEmail : "");
		if (myCliente) {
			setProfileForm({
				nome: myCliente.nome,
				telefone: myCliente.telefone,
				cpf: myCliente.cpf ? maskCpf(myCliente.cpf) : "",
				email: preferredEmail || myCliente.email || userEmail || "",
				enderecoPadrao: myCliente.enderecoPadrao,
				estradaDeChao: Boolean(myCliente.estradaDeChao)
			});
			setProfilePhotoPreview(myCliente.fotoUrl || userPhotoUrl || "");
			const hasValidSaved = isValidNonZeroCoords(myCliente.lat, myCliente.lng);
			setProfilePinCoords(hasValidSaved ? {
				lat: Number(myCliente.lat),
				lng: Number(myCliente.lng)
			} : clientGpsCoords);
		} else {
			setProfileForm({
				nome: userName || "",
				telefone: "",
				cpf: "",
				email: preferredEmail || userEmail || "",
				enderecoPadrao: customEndereco || "",
				estradaDeChao: estradaDeChaoDraft
			});
			setProfilePhotoPreview(userPhotoUrl || "");
			setProfilePinCoords(clientGpsCoords);
		}
		setActiveMenuScreen("perfil");
	}, [
		isGuestMode,
		onRequireLogin,
		myCliente,
		userName,
		userEmail,
		userPhotoUrl,
		customEndereco,
		estradaDeChaoDraft,
		clientGpsCoords
	]);
	(0, import_react.useEffect)(() => {
		if (myCliente?.fotoUrl !== void 0) setProfilePhotoPreview(myCliente.fotoUrl || "");
	}, [myCliente?.fotoUrl]);
	(0, import_react.useEffect)(() => {
		if (emailChangeCooldown <= 0) return;
		const timer = window.setInterval(() => {
			setEmailChangeCooldown((prev) => prev <= 1 ? 0 : prev - 1);
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [emailChangeCooldown]);
	const openEnderecosScreen = (0, import_react.useCallback)((openNewEditor = false) => {
		if (isGuestMode) {
			onRequireLogin?.();
			return;
		}
		const activeAddr = savedAddresses.find((a) => a.id === selectedAddressId) ?? savedAddresses[0] ?? null;
		setAddrCepError(null);
		if (openNewEditor) {
			setEditingAddressId("NEW");
			setAddressApelidoDraft("");
			setAddressDraft("");
			setStructuredAddr(emptyStructuredAddressDraft());
			setEstradaDeChaoDraft(Boolean(myCliente?.estradaDeChaoTravada));
			setEditAddrPinCoords(destinoCoords);
			setEditAddrPinMoved(false);
			setEditAddrRealLocationOk(false);
			setEditAddrLocationSource(null);
		} else if (activeAddr) {
			const kind = detectAddressKind(activeAddr);
			setEditingAddressId(activeAddr.id);
			setAddressApelidoDraft(kind === "CASA" ? "Casa" : kind === "TRABALHO" ? "Trabalho" : activeAddr.apelido);
			setAddressDraft(activeAddr.endereco);
			setStructuredAddr(parseAddressIntoDraft(activeAddr.endereco));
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
			setAddressDraft("");
			setStructuredAddr(emptyStructuredAddressDraft());
			setEstradaDeChaoDraft(Boolean(myCliente?.estradaDeChao));
			setEditAddrPinCoords(destinoCoords);
			setEditAddrPinMoved(false);
			setEditAddrRealLocationOk(false);
			setEditAddrLocationSource(null);
		}
		setCidadeCapitalDraft(false);
		setAddressSavedMsg(null);
		setEnderecosEditorOpen(openNewEditor);
		setActiveMenuScreen("enderecos");
	}, [
		isGuestMode,
		onRequireLogin,
		savedAddresses,
		selectedAddressId,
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
		if (matched) {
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
		} else {
			setAddressMode("SAVED");
			setSelectedAddressId("");
			setCustomEndereco("");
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
	(0, import_react.useCallback)(async () => {
		const cleaned = quickAddrText.trim();
		if (!cleaned || quickAddrBusy) return;
		if (!quickAddrRealLocationOk || !isValidNonZeroCoords(quickAddrPinCoords.lat, quickAddrPinCoords.lng)) {
			onNotify?.("err", "Confirme o ponto exato no mapa (pelo CEP ou tocando no mapa) antes de salvar.");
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
	const activeSavedAddress = (0, import_react.useMemo)(() => savedAddresses.find((a) => a.id === selectedAddressId) ?? null, [savedAddresses, selectedAddressId]);
	const clientMaxRadiusKm = (0, import_react.useMemo)(() => Math.max(1, platformRules.coberturaEntregaKm || (activeCliente?.cidadeCapital || cidadeCapitalDraft ? platformRules.raioClienteCapitalKm : platformRules.raioClientePadraoKm)), [
		activeCliente?.cidadeCapital,
		cidadeCapitalDraft,
		platformRules
	]);
	const activeClienteHasValidCpf = (0, import_react.useMemo)(() => Boolean(activeCliente && isValidCpf(activeCliente.cpf)), [activeCliente]);
	const activeClienteHasVerifiedEmail = (0, import_react.useMemo)(() => Boolean(activeCliente), [activeCliente]);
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
	const selectedDeliveryCityLabel = (0, import_react.useMemo)(() => {
		const selectedAddrText = (activeSavedAddress?.endereco || customEndereco || activeCliente?.enderecoPadrao || "").trim();
		if (selectedAddrText) {
			const fromAddr = extractCityFromAddressText(selectedAddrText, visibleLojas);
			if (fromAddr) return fromAddr;
			if ((!customEndereco.trim() || customEndereco.trim() === (activeCliente?.enderecoPadrao || "").trim()) && activeCliente?.cidade?.trim()) return activeCliente.cidade.trim();
		}
		return "";
	}, [
		activeSavedAddress?.endereco,
		customEndereco,
		activeCliente?.enderecoPadrao,
		activeCliente?.cidade,
		visibleLojas
	]);
	const activeAddressCityNorm = (0, import_react.useMemo)(() => {
		if (selectedDeliveryCityLabel) return normalizeCityText(selectedDeliveryCityLabel);
		if (gpsDetectedCity?.trim()) return normalizeCityText(gpsDetectedCity);
		return "";
	}, [selectedDeliveryCityLabel, gpsDetectedCity]);
	const activeRegionDisplayLabel = (0, import_react.useMemo)(() => {
		if (selectedDeliveryCityLabel) return selectedDeliveryCityLabel;
		if (gpsDetectedCity?.trim()) return gpsDetectedCity.trim();
		return customEndereco || "sua região atual";
	}, [
		selectedDeliveryCityLabel,
		gpsDetectedCity,
		customEndereco
	]);
	const clientMaintenance = (0, import_react.useMemo)(() => {
		const knownCities = data.lojas.filter((l) => Boolean(l.cidade?.trim())).map((l) => ({
			cityName: l.cidade.trim(),
			stateCode: (l.estado || "").trim()
		}));
		return resolveMaintenanceForLocation(maintenanceConfig, {
			city: selectedDeliveryCityLabel || gpsDetectedCity,
			state: activeCliente?.estado || "",
			addressText: customEndereco || activeCliente?.enderecoPadrao || "",
			knownCities
		});
	}, [
		maintenanceConfig,
		data.lojas,
		selectedDeliveryCityLabel,
		gpsDetectedCity,
		activeCliente?.estado,
		activeCliente?.enderecoPadrao,
		customEndereco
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
			return l.nome.toLowerCase().includes(q) || l.categoria.toLowerCase().includes(q) || l.cardapio.some((item) => !item.pausado && (item.nome.toLowerCase().includes(q) || item.descricao.toLowerCase().includes(q) || (item.categoriaCardapio || "").toLowerCase().includes(q)));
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
		if (activeAddressCityNorm && storeCityRaw) {
			if (!areSameCity(storeCityRaw, activeAddressCityNorm)) return false;
		}
		if (item.distKm === null) return true;
		const storeMaxKm = getEffectiveLojaCoverageKm(item.loja, platformRules, clientMaxRadiusKm);
		return item.distKm <= storeMaxKm;
	}, [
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
	const noDriversAvailable = Boolean(currentLoja && availableDriversCount === 0);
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
	const loadSavedCards = (0, import_react.useCallback)(async () => {
		if (isGuestMode || !activeCliente?.email) {
			setSavedCards([]);
			setSelectedCardId(null);
			setOrderSelectedSavedCardId(null);
			return [];
		}
		try {
			window.localStorage.removeItem(getLegacySavedCardsStorageKey(activeCliente.id));
		} catch {}
		setSavedCardsLoading(true);
		try {
			const res = await apiFetch("/api/mercadopago/customer/cards", { method: "GET" });
			const cards = Array.isArray(res.cards) ? res.cards : [];
			setSavedCards(cards);
			setSelectedCardId((prev) => prev && cards.some((c) => c.id === prev) ? prev : cards[0]?.id ?? null);
			setOrderSelectedSavedCardId((prev) => prev && cards.some((c) => c.id === prev) ? prev : cards[0]?.id ?? null);
			return cards;
		} catch {
			return [];
		} finally {
			setSavedCardsLoading(false);
		}
	}, [
		activeCliente?.email,
		activeCliente?.id,
		apiFetch,
		isGuestMode
	]);
	(0, import_react.useEffect)(() => {
		loadSavedCards();
	}, [loadSavedCards]);
	const toggleAddCardForm = () => {
		setShowAddCardForm((wasOpen) => {
			const nextOpen = !wasOpen;
			if (nextOpen) {
				setCardForm((prev) => ({
					...prev,
					nome: prev.nome || activeCliente?.nome?.toUpperCase() || "",
					cpf: prev.cpf || (activeCliente?.cpf ? maskCpf(activeCliente.cpf) : "")
				}));
				ensureMercadoPagoSecurityLoaded();
			}
			return nextOpen;
		});
		setCardFormError(null);
	};
	const handleSaveNewCard = async (e) => {
		e.preventDefault();
		if (savingNewCard || !activeCliente?.email) return;
		const digits = cardForm.numero.replace(/\D/g, "");
		const holder = cardForm.nome.trim().toUpperCase();
		const expiry = cardForm.validade.trim();
		const cvvDigits = cardForm.cvv.replace(/\D/g, "");
		const cpfDigits = stripDocumentDigits(cardForm.cpf || activeCliente.cpf || "");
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
		if (!isValidCpf(cpfDigits)) {
			setCardFormError("Informe um CPF válido do titular do cartão (11 dígitos).");
			return;
		}
		setSavingNewCard(true);
		setCardFormError(null);
		try {
			const cfg = await loadMpPublicConfig() ?? mpPublicConfig;
			if (!cfg?.publicKey) throw new Error(cfg?.configError ? `Não foi possível conectar ao servidor de pagamento do Mercado Pago (${cfg.configError}). Tente novamente em instantes.` : "Chave pública do Mercado Pago não configurada para o ambiente atual. Verifique no painel ADM ou tente novamente em instantes.");
			const tokenized = await tokenizeCardWithMercadoPago({
				publicKey: cfg.publicKey,
				cardNumber: digits,
				cardholderName: holder,
				expiryMmYy: expiry,
				securityCode: cvvDigits,
				cpf: cpfDigits,
				cardMode: "CREDITO"
			});
			const res = await apiFetch("/api/mercadopago/customer/cards", {
				method: "POST",
				body: JSON.stringify({
					cardToken: tokenized.cardToken,
					paymentMethodId: tokenized.paymentMethodId,
					issuerId: tokenized.issuerId,
					holderName: holder,
					cpf: cpfDigits,
					phone: String(activeCliente.telefone || "").trim(),
					apelido
				})
			});
			const nextCards = Array.isArray(res.cards) ? res.cards : [];
			setSavedCards(nextCards);
			setSelectedCardId(res.card?.id ?? nextCards[0]?.id ?? null);
			setOrderSelectedSavedCardId(res.card?.id ?? nextCards[0]?.id ?? null);
			setCardForm({
				numero: "",
				nome: "",
				validade: "",
				cvv: "",
				cpf: "",
				apelido: ""
			});
			setCardFormError(null);
			setShowAddCardForm(false);
			onNotify?.("ok", "Cartão salvo com segurança no Mercado Pago!");
		} catch (err) {
			const msg = toFriendlyClientError(err, "Não foi possível salvar o cartão no Mercado Pago. Confira os dados e tente novamente.", "ClienteApp:saveCard");
			setCardForm((prev) => ({
				...prev,
				cvv: ""
			}));
			setCardFormError(msg);
			onNotify?.("err", msg);
		} finally {
			setSavingNewCard(false);
		}
	};
	const handleRemoveSavedCard = async (cardId) => {
		if (deletingCardId) return;
		setDeletingCardId(cardId);
		try {
			const res = await apiFetch(`/api/mercadopago/customer/cards/${encodeURIComponent(cardId)}`, { method: "DELETE" });
			const nextCards = Array.isArray(res.cards) ? res.cards : [];
			setSavedCards(nextCards);
			if (selectedCardId === cardId) setSelectedCardId(nextCards[0]?.id ?? null);
			if (orderSelectedSavedCardId === cardId) setOrderSelectedSavedCardId(nextCards[0]?.id ?? null);
			onNotify?.("ok", "Cartão removido da sua carteira.");
		} catch (err) {
			const msg = toFriendlyClientError(err, "Não foi possível excluir o cartão agora. Tente novamente.", "ClienteApp:removeCard");
			onNotify?.("err", msg);
		} finally {
			setDeletingCardId(null);
		}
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
				if (item.pausado) continue;
				const precoNovo = Number(item.preco) || 0;
				if (precoNovo <= 0) continue;
				const subCategory = resolvePromoSubCategory(item);
				const bucket = subCategory === "COMBOS" || subCategory === "LANCHES" ? "COMBOS_LANCHES" : subCategory === "PIZZAS" || subCategory === "MARMITAS" || subCategory === "DOCES" ? "PIZZAS_MARMITAS_DOCES" : null;
				const precoAntigo = Math.round(precoNovo * 1.18 * 100) / 100;
				list.push({
					loja,
					item,
					precoAntigo,
					precoNovo,
					subCategory,
					bucket
				});
			}
		}
		return list;
	}, [lojasBaseDentroRaio]);
	const visiblePromoItems = (0, import_react.useMemo)(() => {
		if (!promoPageCategory) return [];
		if (promoPageCategory === "TODAS") return promoCatalogItems.filter((entry) => entry.bucket !== null);
		return promoCatalogItems.filter((entry) => {
			if (entry.bucket !== promoPageCategory) return false;
			if (promoSubFilter !== "TODOS" && entry.subCategory !== promoSubFilter) return false;
			return true;
		});
	}, [
		promoPageCategory,
		promoSubFilter,
		promoCatalogItems
	]);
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
		if (orderPaymentModal || addBalanceOpen || activeMenuScreen === "cartoes") loadMpPublicConfig();
		if (orderPaymentModal || activeMenuScreen === "cartoes") {
			ensureMercadoPagoSecurityLoaded();
			loadSavedCards();
		}
	}, [
		orderPaymentModal?.pedidoId,
		addBalanceOpen,
		activeMenuScreen,
		loadMpPublicConfig,
		loadSavedCards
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
		setOrderUseNewCard(false);
		setOrderSavedCardCvv("");
		setSaveCardForFuture(true);
		setOrderSelectedSavedCardId(selectedCardId || savedCards[0]?.id || null);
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
		const chosenSavedCard = savedCards.find((c) => c.id === orderSelectedSavedCardId) ?? selectedCard ?? savedCards[0] ?? null;
		const isUsingSavedCard = Boolean(chosenSavedCard) && !orderUseNewCard;
		if (isUsingSavedCard) {
			const savedCvvDigits = orderSavedCardCvv.replace(/\D/g, "");
			if (savedCvvDigits.length < 3 || savedCvvDigits.length > 4) {
				setOrderPaymentModal((prev) => prev ? {
					...prev,
					error: "Informe o CVV (3 ou 4 dígitos) do cartão salvo para confirmar."
				} : prev);
				return;
			}
		}
		setOrderPaymentModal((prev) => prev ? {
			...prev,
			loading: true,
			error: null
		} : prev);
		const rawNewCardSnapshot = isUsingSavedCard ? null : {
			numero: orderCardForm.numero,
			nome: orderCardForm.nome,
			validade: orderCardForm.validade,
			cvv: orderCardForm.cvv,
			cpf: stripDocumentDigits(orderCardForm.cpf || activeCliente.cpf || ""),
			shouldSave: saveCardForFuture
		};
		try {
			const cfg = await loadMpPublicConfig() ?? mpPublicConfig;
			if (!cfg?.publicKey) throw new Error(cfg?.configError ? `Não foi possível carregar a chave de pagamento do Mercado Pago no servidor (${cfg.configError}). Tente novamente ou pague com PIX.` : "Chave pública (Public Key) do Mercado Pago não configurada para o modo atual. Tente novamente ou pague com PIX.");
			let res;
			if (isUsingSavedCard && chosenSavedCard) {
				const tokenizedSaved = await tokenizeSavedCardWithMercadoPago({
					publicKey: cfg.publicKey,
					cardId: chosenSavedCard.id,
					securityCode: orderSavedCardCvv
				});
				res = await apiFetch(`/api/pedidos/${orderPaymentModal.pedidoId}/pagamento/cartao`, {
					method: "POST",
					body: JSON.stringify({
						cardToken: tokenizedSaved.cardToken,
						paymentMethodId: chosenSavedCard.paymentMethodId,
						issuerId: chosenSavedCard.issuerId,
						savedCardId: chosenSavedCard.id,
						installments: orderPaymentModal.cardMode === "CREDITO" ? orderPaymentModal.parcelas : 1,
						payerCpf: stripDocumentDigits(activeCliente.cpf || ""),
						payerName: String(chosenSavedCard.holderName || activeCliente.nome || "").trim(),
						payerEmail: String(activeCliente.email || "").trim(),
						payerPhone: String(activeCliente.telefone || "").trim(),
						payerAddress: String(activeCliente.enderecoPadrao || "").trim(),
						payerCity: String(activeCliente.cidade || "").trim(),
						payerState: String(activeCliente.estado || "").trim(),
						deviceSessionId: tokenizedSaved.deviceSessionId || getMercadoPagoDeviceSessionId() || void 0
					})
				});
				setOrderSavedCardCvv("");
			} else {
				const cpfUsado = rawNewCardSnapshot?.cpf || "";
				const tokenized = await tokenizeCardWithMercadoPago({
					publicKey: cfg.publicKey,
					cardNumber: orderCardForm.numero,
					cardholderName: orderCardForm.nome,
					expiryMmYy: orderCardForm.validade,
					securityCode: orderCardForm.cvv,
					cpf: cpfUsado,
					cardMode: orderPaymentModal.cardMode
				});
				res = await apiFetch(`/api/pedidos/${orderPaymentModal.pedidoId}/pagamento/cartao`, {
					method: "POST",
					body: JSON.stringify({
						cardToken: tokenized.cardToken,
						paymentMethodId: tokenized.paymentMethodId,
						issuerId: tokenized.issuerId,
						installments: orderPaymentModal.cardMode === "CREDITO" ? orderPaymentModal.parcelas : 1,
						payerCpf: cpfUsado,
						payerName: String(orderCardForm.nome || activeCliente.nome || "").trim(),
						payerEmail: String(activeCliente.email || "").trim(),
						payerPhone: String(activeCliente.telefone || "").trim(),
						payerAddress: String(activeCliente.enderecoPadrao || "").trim(),
						payerCity: String(activeCliente.cidade || "").trim(),
						payerState: String(activeCliente.estado || "").trim(),
						deviceSessionId: tokenized.deviceSessionId || getMercadoPagoDeviceSessionId() || void 0
					})
				});
				setOrderCardForm((prev) => ({
					...prev,
					cvv: ""
				}));
			}
			if (!(res.pedido.status === "CANCELADO" || res.pedido.status === "DEVOLVIDO" || res.pedido.status === "NAO_DEVOLVIDO") && res.payment?.status === "APROVADO" && (Boolean(res.pedido.pixConfirmado) || res.pedido.status !== "AGUARDANDO_CONFIRMACAO")) {
				if (rawNewCardSnapshot) setOrderCardForm((prev) => ({
					...prev,
					numero: "",
					validade: "",
					cvv: ""
				}));
				if (rawNewCardSnapshot && rawNewCardSnapshot.shouldSave && cfg.publicKey) try {
					const saveTokenized = await tokenizeCardWithMercadoPago({
						publicKey: cfg.publicKey,
						cardNumber: rawNewCardSnapshot.numero,
						cardholderName: rawNewCardSnapshot.nome,
						expiryMmYy: rawNewCardSnapshot.validade,
						securityCode: rawNewCardSnapshot.cvv,
						cpf: rawNewCardSnapshot.cpf,
						cardMode: orderPaymentModal.cardMode
					});
					const savedRes = await apiFetch("/api/mercadopago/customer/cards", {
						method: "POST",
						body: JSON.stringify({
							cardToken: saveTokenized.cardToken,
							paymentMethodId: saveTokenized.paymentMethodId,
							issuerId: saveTokenized.issuerId,
							holderName: rawNewCardSnapshot.nome,
							cpf: rawNewCardSnapshot.cpf,
							phone: String(activeCliente.telefone || "").trim(),
							apelido: ""
						})
					});
					if (Array.isArray(savedRes.cards)) {
						setSavedCards(savedRes.cards);
						if (savedRes.card?.id) {
							setSelectedCardId(savedRes.card.id);
							setOrderSelectedSavedCardId(savedRes.card.id);
						}
					}
				} catch {}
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
			const msg = toFriendlyClientError(err, "Não foi possível concluir o pagamento com cartão. Confira os dados ou tente novamente em instantes.", "ClienteApp:orderCardPayment");
			setOrderCardForm((prev) => ({
				...prev,
				cvv: ""
			}));
			setOrderSavedCardCvv("");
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
	const handleProfilePhotoFileChange = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setProfilePhotoError(null);
		setProfilePhotoMenuOpen(false);
		const previousPhoto = profilePhotoPreview;
		setProfilePhotoBusy(true);
		try {
			const compressedDataUrl = await compressProfilePhotoToDataUrl(file);
			setProfilePhotoPreview(compressedDataUrl);
			if (myCliente) {
				await apiFetch(`/api/clientes/${myCliente.id}`, {
					method: "PATCH",
					body: JSON.stringify({ fotoUrl: compressedDataUrl })
				});
				await onRefresh();
				onNotify?.("ok", "Foto de perfil atualizada!");
			}
		} catch (err) {
			setProfilePhotoPreview(previousPhoto);
			setProfilePhotoError(err instanceof Error ? err.message : "Não foi possível salvar a foto de perfil.");
		} finally {
			setProfilePhotoBusy(false);
		}
	};
	const handleRemoveProfilePhoto = async () => {
		setProfilePhotoError(null);
		setProfilePhotoMenuOpen(false);
		const previousPhoto = profilePhotoPreview;
		setProfilePhotoPreview("");
		if (!myCliente) return;
		setProfilePhotoBusy(true);
		try {
			await apiFetch(`/api/clientes/${myCliente.id}`, {
				method: "PATCH",
				body: JSON.stringify({ fotoUrl: "" })
			});
			await onRefresh();
			onNotify?.("ok", "Foto de perfil removida.");
		} catch (err) {
			setProfilePhotoPreview(previousPhoto);
			setProfilePhotoError(err instanceof Error ? err.message : "Não foi possível remover a foto agora.");
		} finally {
			setProfilePhotoBusy(false);
		}
	};
	const openEmailChangeModal = () => {
		if (isProtectedAdminEmail) {
			setProfileError(ADMIN_EMAIL_LOCKED_MSG);
			return;
		}
		setEmailChangeStep("credentials");
		setEmailChangeNewEmail("");
		setEmailChangePassword("");
		setEmailChangeCode("");
		setEmailChangeChallengeToken("");
		setEmailChangeCooldown(0);
		setEmailChangeError(null);
		setEmailChangeModalOpen(true);
	};
	const handleRequestEmailChangeCode = async (e) => {
		if (e) e.preventDefault();
		if (isProtectedAdminEmail) {
			setEmailChangeError(ADMIN_EMAIL_LOCKED_MSG);
			return;
		}
		setEmailChangeError(null);
		const currentEmailClean = (myCliente?.email || userEmail || profileForm.email).trim().toLowerCase();
		const newEmailClean = emailChangeNewEmail.trim().toLowerCase();
		if (!newEmailClean || !isValidEmail(newEmailClean)) {
			setEmailChangeError("Digite um novo e-mail válido.");
			return;
		}
		if (newEmailClean === currentEmailClean) {
			setEmailChangeError("Esse já é o e-mail da sua conta");
			return;
		}
		if (!emailChangePassword) {
			setEmailChangeError("Digite sua senha atual para continuar.");
			return;
		}
		setEmailChangeBusy(true);
		try {
			const res = await requestClienteEmailChangeOtp({
				currentEmail: currentEmailClean,
				newEmail: newEmailClean,
				currentPassword: emailChangePassword
			});
			if (!res.ok) {
				if (res.retryAfterSeconds && res.retryAfterSeconds > 0) setEmailChangeCooldown(res.retryAfterSeconds);
				setEmailChangeError(res.error || "Não foi possível enviar agora, tente novamente");
				return;
			}
			setEmailChangeChallengeToken(res.challengeToken || "");
			setEmailChangeCooldown(res.resendCooldownSeconds ?? 60);
			setEmailChangeStep("code");
			setEmailChangeCode("");
			setEmailChangeError(null);
			window.setTimeout(() => {
				emailChangeCodeInputRef.current?.focus();
			}, 50);
		} finally {
			setEmailChangeBusy(false);
		}
	};
	const handleConfirmEmailChangeCode = async (e) => {
		e.preventDefault();
		if (isProtectedAdminEmail) {
			setEmailChangeError(ADMIN_EMAIL_LOCKED_MSG);
			return;
		}
		setEmailChangeError(null);
		const cleanCode = emailChangeCode.replace(/\D/g, "").slice(0, 4);
		if (cleanCode.length !== 4) {
			setEmailChangeError("Digite o código de 4 dígitos enviado para o novo e-mail.");
			return;
		}
		const currentEmailClean = (myCliente?.email || userEmail || profileForm.email).trim().toLowerCase();
		const newEmailClean = emailChangeNewEmail.trim().toLowerCase();
		setEmailChangeBusy(true);
		try {
			const res = await confirmClienteEmailChange({
				clienteId: myCliente?.id ?? null,
				currentEmail: currentEmailClean,
				newEmail: newEmailClean,
				currentPassword: emailChangePassword,
				code: cleanCode,
				challengeToken: emailChangeChallengeToken || void 0,
				nome: myCliente?.nome || userName || void 0
			});
			if (!res.ok) {
				setEmailChangeError(res.error || "Código incorreto ou vencido. Verifique e tente novamente.");
				return;
			}
			const confirmedEmail = res.newEmail || newEmailClean;
			setProfileForm((f) => ({
				...f,
				email: confirmedEmail
			}));
			setEmailChangeModalOpen(false);
			setEmailChangePassword("");
			setEmailChangeCode("");
			setProfileSuccessMsg("E-mail atualizado com sucesso");
			onNotify?.("ok", "E-mail atualizado com sucesso");
			await onRefresh();
		} finally {
			setEmailChangeBusy(false);
		}
	};
	const handleProfileSave = async (e) => {
		e.preventDefault();
		setProfileError(null);
		setProfileSuccessMsg(null);
		if (myCliente) {
			if (!profileForm.telefone.trim() || !profileForm.enderecoPadrao.trim()) {
				setProfileError("Preencha telefone e endereço.");
				return;
			}
			const updated = await onUpdateCliente(myCliente.id, {
				telefone: profileForm.telefone.trim(),
				enderecoPadrao: profileForm.enderecoPadrao.trim(),
				estradaDeChao: Boolean(myCliente.estradaDeChao),
				cidadeCapital: false
			});
			if (updated) {
				setCustomEndereco(updated.enderecoPadrao);
				setProfileError(null);
				setActiveMenuScreen("none");
			}
			return;
		}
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
		if (data.clientes.some((c) => stripDocumentDigits(c.cpf) === cpfDigits)) {
			setProfileError("Este CPF já está cadastrado");
			return;
		}
		const formattedCpf = maskCpf(cpfDigits);
		const created = await onCreateCliente({
			nome: profileForm.nome.trim(),
			telefone: profileForm.telefone.trim(),
			cpf: formattedCpf,
			email: emailClean,
			...profilePhotoPreview ? { fotoUrl: profilePhotoPreview } : {},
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
		}
	};
	const submitOrder = async (orderStatus) => {
		if (submittingOrder || submittingOrderRef.current) return;
		if (clientMaintenance.inMaintenance) {
			setCheckoutCpfError(clientMaintenance.message);
			onNotify?.("err", clientMaintenance.message);
			return;
		}
		if (!currentLoja || cartEntries.length === 0) {
			onNotify?.("err", "Adicione pelo menos um item à sacola antes de finalizar.");
			return;
		}
		const storeMaintCheck = resolveMaintenanceForLocation(maintenanceConfig, {
			city: currentLoja.cidade,
			state: currentLoja.estado,
			addressText: currentLoja.endereco
		});
		if (storeMaintCheck.inMaintenance) {
			setCheckoutCpfError(storeMaintCheck.message);
			onNotify?.("err", storeMaintCheck.message);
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
		if (usarCreditos && !formasPagamentoAceitas.saldo) {
			const msg = "Pagamento com Saldo BTM está temporariamente desativado.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		if (valorRestantePagar > 0) {
			if (formaPagamento === "PIX" && !formasPagamentoAceitas.pix) {
				const msg = "Pagamento via Pix está temporariamente desativado.";
				setCheckoutCpfError(msg);
				onNotify?.("err", msg);
				return;
			}
			if (formaPagamento === "CARTAO" && !formasPagamentoAceitas.cartao) {
				const msg = "Pagamento via Cartão está temporariamente desativado.";
				setCheckoutCpfError(msg);
				onNotify?.("err", msg);
				return;
			}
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
		const nome = activeCliente.nome || "Cliente BTMFood";
		const selectedSavedForOrder = tipoEntrega === "ENTREGA" ? savedAddresses.find((a) => a.id === selectedAddressId) ?? null : null;
		if (tipoEntrega === "ENTREGA" && !selectedSavedForOrder) {
			const msg = "Selecione um endereço salvo (ou cadastre um em Meus Endereços) antes de finalizar o pedido.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		const endereco = tipoEntrega === "RETIRADA" ? "Retirar no local" : selectedSavedForOrder.endereco.trim();
		if (!endereco) {
			const msg = "Informe seu endereço de entrega antes de finalizar o pedido.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		const orderDestLat = tipoEntrega === "ENTREGA" && selectedSavedForOrder && isValidNonZeroCoords(selectedSavedForOrder.lat, selectedSavedForOrder.lng) ? selectedSavedForOrder.lat : destinoCoords.lat;
		const orderDestLng = tipoEntrega === "ENTREGA" && selectedSavedForOrder && isValidNonZeroCoords(selectedSavedForOrder.lat, selectedSavedForOrder.lng) ? selectedSavedForOrder.lng : destinoCoords.lng;
		const lojaNomeAtual = currentLoja.nome;
		const totalAtual = totalExibidoCheckout;
		const pagoIntegralComSaldo = usarCreditos && valorRestantePagar <= 0;
		const precisaPagarNoMercadoPago = !pagoIntegralComSaldo && (formaPagamento === "PIX" || formaPagamento === "CARTAO") && valorRestantePagar > 0;
		const cardModeSelecionado = cardMode;
		const parcelasSelecionadas = formaPagamento === "CARTAO" && cardMode === "CREDITO" ? Math.max(1, Math.min(maxCardInstallments, parcelasCartao)) : 1;
		const resolvedCustomerCity = extractCityFromAddressText(endereco, visibleLojas) || activeCliente.cidade?.trim() || "";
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
				destinoLat: orderDestLat,
				destinoLng: orderDestLng,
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
					setOrderUseNewCard(false);
					setOrderSavedCardCvv("");
					setSaveCardForFuture(true);
					setOrderSelectedSavedCardId(selectedCardId || savedCards[0]?.id || null);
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
		const selectedSavedForCheck = tipoEntrega === "ENTREGA" ? savedAddresses.find((a) => a.id === selectedAddressId) ?? null : null;
		if (tipoEntrega === "ENTREGA" && !selectedSavedForCheck) {
			const msg = "Selecione um endereço salvo (ou cadastre um em Meus Endereços) antes de finalizar o pedido.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		const endereco = tipoEntrega === "RETIRADA" ? "Retirar no local" : selectedSavedForCheck.endereco.trim();
		if (!endereco) {
			const msg = "Informe seu endereço de entrega antes de finalizar o pedido.";
			setCheckoutCpfError(msg);
			onNotify?.("err", msg);
			return;
		}
		const pendingOrderStatus = usarCreditos && valorRestantePagar <= 0 ? "NOVO" : formaPagamento === "DINHEIRO" ? "NOVO" : "AGUARDANDO_CONFIRMACAO";
		if (tipoEntrega === "ENTREGA") {
			let currentLocationCity = gpsStatus === "granted" && gpsDetectedCity?.trim() ? gpsDetectedCity.trim() : null;
			if (!currentLocationCity && gpsStatus === "granted" && isValidNonZeroCoords(clientGpsCoords.lat, clientGpsCoords.lng)) {
				currentLocationCity = await detectCityFromCoords(clientGpsCoords);
				if (currentLocationCity) applyDetectedGpsCity(currentLocationCity);
			} else if (!currentLocationCity && gpsStatus === "requesting" && typeof navigator !== "undefined" && navigator.geolocation) {
				const quickCoords = await new Promise((resolve) => {
					navigator.geolocation.getCurrentPosition((pos) => resolve({
						lat: pos.coords.latitude,
						lng: pos.coords.longitude
					}), () => resolve(null), {
						enableHighAccuracy: false,
						timeout: 2500,
						maximumAge: 6e4
					});
				});
				if (quickCoords) {
					setClientGpsCoords(quickCoords);
					setGpsStatus("granted");
					currentLocationCity = await detectCityFromCoords(quickCoords);
					if (currentLocationCity) applyDetectedGpsCity(currentLocationCity);
				}
			}
			if (currentLocationCity) {
				let deliveryCity = extractCityFromAddressText(endereco, visibleLojas) || null;
				if (!deliveryCity) {
					const addrCoords = selectedSavedForCheck && isValidNonZeroCoords(selectedSavedForCheck.lat, selectedSavedForCheck.lng) ? {
						lat: selectedSavedForCheck.lat,
						lng: selectedSavedForCheck.lng
					} : null;
					if (addrCoords) deliveryCity = await detectCityFromCoords(addrCoords);
				}
				if (!deliveryCity && activeCliente.cidade?.trim()) deliveryCity = activeCliente.cidade.trim();
				if (deliveryCity && !areSameCity(currentLocationCity, deliveryCity)) {
					setOutsideAddressConfirmModal({
						currentCity: currentLocationCity,
						deliveryCity,
						orderStatus: pendingOrderStatus
					});
					return;
				}
			}
		}
		await submitOrder(pendingOrderStatus);
	};
	const resetAddBalanceModal = (0, import_react.useCallback)(() => {
		setTopUpMethod("PIX");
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
					payerCpf: cpfDigits,
					deviceSessionId: tokenized.deviceSessionId || getMercadoPagoDeviceSessionId() || void 0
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
		const isRetiradaModal = (data.pedidos.find((p) => p.id === ratingModalOrderId) ?? null)?.tipoEntrega === "RETIRADA";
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
			const tipMsg = gorjetaCents > 0 ? ` Gorjeta de ${formatBRL(gorjetaVal)} descontada do saldo e enviada ao entregador${updatedOrder?.saldoDepoisGorjeta ? ` (saldo restante: ${formatBRL(updatedOrder.saldoDepoisGorjeta)})` : ""}.` : "";
			onNotify?.("ok", `Recebimento confirmado e avaliação enviada!${tipMsg}`);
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
		if (!activeCliente) return [];
		return data.pedidos.filter((p) => p.clienteId === activeCliente.id);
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
	const [deliveryClockNowMs, setDeliveryClockNowMs] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		const refreshClock = () => setDeliveryClockNowMs(Date.now());
		const intervalId = window.setInterval(refreshClock, 6e4);
		window.addEventListener("focus", refreshClock);
		return () => {
			window.clearInterval(intervalId);
			window.removeEventListener("focus", refreshClock);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const expiredDelivered = clientOrders.filter((p) => p.status === "ENTREGUE" && !p.clienteConfirmouRecebimento && isDeliveryAutoConfirmedByApp(p, deliveryClockNowMs));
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
		deliveryClockNowMs,
		onRefresh
	]);
	const pendingDeliveryConfirmOrders = (0, import_react.useMemo)(() => clientOrders.filter((p) => p.status === "ENTREGUE" && !p.clienteConfirmouRecebimento && !isDeliveryAutoConfirmedByApp(p, deliveryClockNowMs)), [clientOrders, deliveryClockNowMs]);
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
				statusLabel: formatOrderStatusLabel(p.status, p),
				lojaNome: lojaById.get(p.lojaId),
				valorTotal: p.valorTotal,
				formaPagamento: p.formaPagamento,
				tipoEntrega: p.tipoEntrega,
				pixConfirmado: Boolean(p.pixConfirmado),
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
		const created = await apiFetch("/api/suporte", {
			method: "POST",
			body: JSON.stringify(payload)
		});
		await onRefresh();
		return created;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-[#FF6A00] pt-0.5 pb-1.5 sm:pb-2 px-2 sm:px-4 rounded-b-xl shadow-sm shadow-[#FF6A00]/15",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-7xl mx-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-xl p-1.5 sm:p-2 space-y-1 shadow-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex-1 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-[#FF6A00] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "O que você quer pedir hoje?",
										value: search,
										onChange: (e) => {
											setSearch(e.target.value);
											if (storeMenuOpen) setStoreMenuOpen(false);
											if (viewMode !== "cardapio") setViewMode("cardapio");
										},
										className: "w-full h-8 sm:h-9 pl-8 pr-7 rounded-lg bg-[#FFF8F3] border border-[#FFD6BA] text-xs sm:text-sm font-medium text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:border-[#FF6A00] focus:bg-white transition-colors"
									}),
									search && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSearch(""),
										"aria-label": "Limpar busca",
										className: "absolute right-2 top-1/2 -translate-y-1/2 w-4.5 h-4.5 rounded-full bg-[#FFE3D1] text-[#FF6A00] flex items-center justify-center hover:bg-[#FFD6BA]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:flex sm:items-center gap-1 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setViewMode("cardapio");
										setStoreMenuOpen(false);
									},
									className: `inline-flex h-7 sm:h-9 px-2.5 sm:px-3 rounded-lg text-xs font-bold transition-colors items-center justify-center whitespace-nowrap ${viewMode === "cardapio" && !storeMenuOpen ? "bg-[#FF6A00] text-white shadow-xs" : "bg-[#FFF0E6] text-[#FF6A00] hover:bg-[#FFE3D1]"}`,
									children: "Lojas"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => requireAuthOrRun(() => setViewMode("pedidos")),
									className: `h-7 sm:h-9 px-2 sm:px-3 rounded-lg text-xs font-bold transition-colors inline-flex items-center justify-center gap-1 whitespace-nowrap ${viewMode === "pedidos" ? "bg-[#FF6A00] text-white shadow-xs" : "bg-[#FFF0E6] text-[#FF6A00] hover:bg-[#FFE3D1]"}`,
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-0.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => requireAuthOrRun(() => {
									setAddressQuickAddOpen(false);
									setAddressPickerOpen(true);
								}),
								className: "w-full h-7 sm:h-8 flex items-center justify-between gap-1.5 px-2 sm:px-2.5 rounded-lg bg-[#FFF8F3] hover:bg-[#FFF0E6] border border-[#FFD6BA] hover:border-[#FF6A00] text-left transition-all cursor-pointer group",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] sm:text-xs font-extrabold text-neutral-900 truncate",
										children: isGuestMode ? "Faça seu login para escolher ou cadastrar seu endereço" : activeSavedAddress?.endereco || "Escolher ou cadastrar endereço salvo"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0 group-hover:translate-y-0.5 transition-transform" })]
							})
						}),
						!isGuestMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-1 sm:gap-2 pt-1 border-t border-[#FFF0E6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-1 min-w-0",
								children: !myCliente && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: openPerfilScreen,
									className: "px-2 py-0.5 rounded-md bg-[#FF6A00] text-white text-[11px] font-bold hover:bg-[#E55F00] transition-colors shrink-0 cursor-pointer",
									children: "Completar cadastro"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 sm:gap-1.5 shrink-0 ml-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "h-7 sm:h-8 px-2 sm:px-2.5 rounded-lg bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] font-extrabold inline-flex items-center gap-1 shadow-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowBalance((v) => !v),
										"aria-label": showBalance ? "Esconder saldo" : "Mostrar saldo",
										title: showBalance ? "Esconder saldo" : "Mostrar saldo",
										className: "p-0.5 rounded-md hover:bg-[#FFD6BA]/60 text-[#FF6A00] transition-colors cursor-pointer",
										children: showBalance ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-num text-xs sm:text-sm tracking-tight whitespace-nowrap",
										children: showBalance ? formatBRL(clienteSaldoCreditos) : "R$ ••••••"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										resetAddBalanceModal();
										setAddBalanceOpen(true);
									},
									className: "h-7 sm:h-8 px-2 sm:px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-[11px] sm:text-xs font-extrabold inline-flex items-center gap-1 whitespace-nowrap shrink-0 shadow-xs cursor-pointer transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3 stroke-[2.5]" }), "Adicionar saldo"]
								})]
							})]
						})
					]
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-2.5 sm:px-6 pt-2 sm:pt-3 space-y-2.5 sm:space-y-3.5 w-full overflow-x-clip",
			children: [
				pendingDeliveryConfirmOrders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2.5",
					children: pendingDeliveryConfirmOrders.map((deliveredOrder) => {
						const deliveredLoja = lojaById[deliveredOrder.lojaId];
						const remainingMs = getDeliveryAutoConfirmRemainingMs(deliveredOrder, deliveryClockNowMs);
						const remainingHours = Math.floor(remainingMs / 36e5);
						const remainingMins = Math.max(1, Math.ceil(remainingMs % 36e5 / 6e4));
						const remainingLabel = remainingHours > 0 ? `${remainingHours}h ${String(remainingMins % 60).padStart(2, "0")}min` : `${remainingMins}min`;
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
											children: [deliveredLoja?.nome ?? "Sua loja", " · Confirme abaixo e dê estrelas para a loja e o entregador."]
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
						clientMaintenance.inMaintenance && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-amber-50 border border-amber-300 px-4 py-3 flex items-start gap-2.5 shadow-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 text-xs text-amber-950 leading-relaxed",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-extrabold",
										children: "Manutenção ativa na sua região"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5",
										children: clientMaintenance.message
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-[11px] font-semibold text-amber-800",
										children: "Seus pedidos já em andamento continuam normalmente até finalizar."
									})
								]
							})]
						}),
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
							const isHistoryStatus = (status) => status === "ENTREGUE" || status === "CANCELADO" || status === "REEMBOLSADO" || status === "DEVOLVIDO" || status === "NAO_DEVOLVIDO";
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
										const showDeliveryStatusBar = !isRetiradaPedido && (p.status === "EM_ENTREGA" || p.status === "AGUARDANDO_ENTREGADOR" || p.status === "PRONTO" || p.status === "ACEITO" || p.status === "NOVO");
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
												evaluatePedidoTravado(p).isTravado && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													role: "status",
													className: "bg-amber-50 border-2 border-amber-400 rounded-xl px-3.5 py-3 text-xs text-amber-950 space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "font-extrabold text-amber-900",
														children: "Seu pedido está pago e estamos resolvendo a entrega"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-amber-800 leading-relaxed",
														children: "Nossa equipe já foi avisada automaticamente para destravar sua entrega ou providenciar o reembolso integral."
													})]
												}),
												p.isBrindeBtm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-gradient-to-r from-[#FFF4EC] to-[#FFEDD5] border-2 border-[#FF6A00]/60 rounded-2xl p-3.5 sm:p-4 space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm font-black text-[#C24A00]",
														children: "🎁 Você ganhou um brinde do BTM Food!"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs text-neutral-800 leading-relaxed",
														children: [
															"Brinde pago 100% pelo BTM Food · ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Você não paga nada (R$ 0,00)" }),
															". O entregador confirmará a entrega com uma foto na sua porta — não precisa de código."
														]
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
												!isRetiradaPedido && !p.isBrindeBtm && p.status === "EM_ENTREGA" && p.chegouClienteEm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
												!isRetiradaPedido && !p.isBrindeBtm && p.codigoEntrega && p.status === "EM_ENTREGA" && !p.chegouClienteEm && (Boolean(p.coletadoLojaEm) || p.entregadorOrigem === "PROPRIO") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
												!isRetiradaPedido && !p.isBrindeBtm && p.codigoEntrega && !(p.status === "EM_ENTREGA" && (Boolean(p.chegouClienteEm) || Boolean(p.coletadoLojaEm) || p.entregadorOrigem === "PROPRIO")) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
												showDeliveryStatusBar && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClienteTrackingMap, {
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
													clienteFotoUrl: activeCliente?.fotoUrl,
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
											const autoConfirmed = isDelivered ? isDeliveryAutoConfirmedByApp(p, deliveryClockNowMs) : false;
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
															className: `text-[10px] font-bold px-2 py-0.5 rounded-md shrink-0 ${p.status === "ENTREGUE" ? "bg-emerald-50 text-emerald-700" : p.status === "REEMBOLSADO" ? "bg-emerald-50 text-emerald-800 border border-emerald-300" : p.status === "DEVOLVIDO" ? "bg-amber-50 text-amber-800 border border-amber-200" : p.status === "NAO_DEVOLVIDO" || p.status === "CANCELADO" ? "bg-red-50 text-red-700 border border-red-200" : "bg-[#FFF0E6] text-[#FF6A00]"}`,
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
															children: p.isBrindeBtm ? "🎁 Brinde BTM · R$ 0,00" : formatBRL(p.valorTotal)
														})]
													}),
													p.status === "REEMBOLSADO" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "rounded-lg bg-emerald-50 border border-emerald-300 px-3 py-2 text-[11px] text-emerald-950 space-y-0.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "font-extrabold text-emerald-900",
															children: "Pedido cancelado e valor reembolsado para a mesma forma de pagamento"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "font-bold text-emerald-800",
															children: [
																"Valor reembolsado:",
																" ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-mono-num",
																	children: formatBRL(p.reembolsoValor || p.valorTotal)
																})
															]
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
				}) : clientMaintenance.inMaintenance ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-lg mx-auto py-6 sm:py-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-3xl border border-[#FFD6BA] shadow-lg p-6 sm:p-8 text-center space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-16 h-16 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center shadow-xs",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "w-8 h-8" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-extrabold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-red-500 animate-pulse" }), "Em manutenção"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl sm:text-2xl font-black text-neutral-900 leading-tight",
									children: clientMaintenance.scope === "CITY" && clientMaintenance.cityName ? `Manutenção em ${clientMaintenance.cityName}` : clientMaintenance.scope === "STATE" && clientMaintenance.stateCode ? `Manutenção em ${clientMaintenance.stateCode}` : "BTMFood em manutenção"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-neutral-600 leading-relaxed",
									children: clientMaintenance.message
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1",
								children: [clientOrders.some((p) => isOrderInProgressStatus(p.status)) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setViewMode("pedidos"),
									className: "w-full sm:w-auto min-h-[44px] px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Acompanhar pedido em andamento" })]
								}), clientMaintenance.scope !== "GLOBAL" && !isGuestMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setAddressQuickAddOpen(false);
										setAddressPickerOpen(true);
									},
									className: "w-full sm:w-auto min-h-[44px] px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Trocar endereço" })]
								})]
							})
						]
					})
				}) : !storeMenuOpen || !currentLoja ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3.5 sm:space-y-4",
					children: [
						lojasBaseDentroRaio.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "flex gap-2.5 overflow-x-auto snap-x snap-mandatory pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:gap-3 md:overflow-visible md:pb-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setPromoPageCategory("COMBOS_LANCHES"),
								className: "group cursor-pointer relative rounded-2xl overflow-hidden border-2 border-[#FFD6BA] hover:border-[#FF6A00] hover:translate-y-0.5 active:scale-[0.98] shadow-sm hover:shadow-md text-left h-[76px] sm:h-[92px] w-[84%] sm:w-[70%] shrink-0 snap-start md:w-auto transition-all",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/assets/images/btmfood_promo_combo_1795731802683.jpg",
										alt: "Promoção Hoje Combos e Lanches BTMFood",
										className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute top-1.5 right-2 sm:top-2 sm:right-2.5 z-10 px-1.5 sm:px-2 py-0.5 rounded-lg bg-white/95 text-[#FF6A00] text-[8px] sm:text-[9px] font-black tracking-wide shadow-sm opacity-95 group-hover:opacity-100 group-hover:bg-[#FF6A00] group-hover:text-white transition-all whitespace-nowrap",
										children: "CLIQUE PARA VER"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent px-2.5 py-2 sm:px-3.5 sm:py-2.5 flex flex-col justify-end text-white min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-1.5 py-0.5 rounded bg-[#FF6A00] text-[9px] sm:text-[10px] font-extrabold tracking-wide w-fit max-w-[65%] truncate mb-0.5 sm:mb-1 leading-none",
												children: ["PROMOÇÃO HOJE · ", detectedCityLabel.toUpperCase()]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-xs sm:text-[15px] font-extrabold leading-tight truncate",
												children: "Combos & Lanches em Oferta"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] sm:text-xs text-white/90 leading-tight truncate",
												children: "Ver todos os combos e lanches com desconto"
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setPromoPageCategory("PIZZAS_MARMITAS_DOCES"),
								className: "group cursor-pointer relative rounded-2xl overflow-hidden border-2 border-[#FFD6BA] hover:border-[#FF6A00] hover:translate-y-0.5 active:scale-[0.98] shadow-sm hover:shadow-md text-left h-[76px] sm:h-[92px] w-[84%] sm:w-[70%] shrink-0 snap-start md:w-auto transition-all",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/assets/images/btmfood_promo_pizza_1795731803698.jpg",
										alt: "Promoção Hoje Pizzas Marmitas e Doces BTMFood",
										className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute top-1.5 right-2 sm:top-2 sm:right-2.5 z-10 px-1.5 sm:px-2 py-0.5 rounded-lg bg-white/95 text-[#FF6A00] text-[8px] sm:text-[9px] font-black tracking-wide shadow-sm opacity-95 group-hover:opacity-100 group-hover:bg-[#FF6A00] group-hover:text-white transition-all whitespace-nowrap",
										children: "CLIQUE PARA VER"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent px-2.5 py-2 sm:px-3.5 sm:py-2.5 flex flex-col justify-end text-white min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-1.5 py-0.5 rounded bg-[#FF6A00] text-[9px] sm:text-[10px] font-extrabold tracking-wide w-fit max-w-[65%] truncate mb-0.5 sm:mb-1 leading-none",
												children: ["PROMOÇÃO HOJE · ", detectedCityLabel.toUpperCase()]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-xs sm:text-[15px] font-extrabold leading-tight truncate",
												children: "Pizzas, Marmitas e Doces"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] sm:text-xs text-white/90 leading-tight truncate",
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
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
								className: "rounded-3xl bg-gradient-to-b from-white to-[#FFF8F3]/60 border border-[#FFD6BA] shadow-sm px-5 py-8 sm:px-8 sm:py-10 text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "max-w-md mx-auto flex flex-col items-center space-y-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative mx-auto w-20 h-20 rounded-full bg-[#FFF0E6] ring-8 ring-[#FFF8F3] border border-[#FFD6BA] flex items-center justify-center shadow-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-9 h-9 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#FF6A00] text-white border-2 border-white flex items-center justify-center shadow-xs",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5" })
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "font-display text-xl sm:text-2xl font-extrabold tracking-tight text-neutral-900 [text-wrap:balance]",
												children: "Nenhuma loja atende esse endereço ainda"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-sm mx-auto",
												children: "Em breve estaremos por aí! Enquanto isso, escolha outro endereço salvo."
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-full rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] px-4 py-3 text-left flex items-start gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-xl bg-white border border-[#FFE5D4] text-[#FF6A00] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-bold text-[#FF6A00] leading-tight truncate",
													children: activeSavedAddress?.apelido ? `Endereço selecionado · ${activeSavedAddress.apelido}` : "Endereço selecionado"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs sm:text-sm font-bold text-neutral-900 mt-0.5 break-words leading-snug",
													children: activeSavedAddress?.endereco || activeRegionDisplayLabel
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setAddressQuickAddOpen(false);
												setAddressPickerOpen(true);
											},
											className: "w-full h-12 px-6 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#FF6A00]/25 transition-all active:scale-[0.98] whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Trocar endereço" })]
										})
									]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientFoodCarousel, {
								variant: "empty-region",
								configuracoes: data.configuracoes
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [featuredProducts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-1.5 sm:space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center justify-between gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 sm:gap-2 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#FF6A00] text-white flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3.5 h-3.5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-sm sm:text-lg font-extrabold text-neutral-900 leading-tight",
											children: "Destaques"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] sm:text-xs text-neutral-500 leading-tight truncate",
											children: "Toque em qualquer produto para pedir agora"
										})]
									})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-1.5 sm:gap-2.5",
								children: featuredProducts.map(({ loja, item, precoAntigo, precoNovo }) => {
									const isStoreClosed = !loja.ativa;
									const prodFrete = getStoreFreightInfo(loja, { subtotal: precoNovo });
									const handleFeaturedClick = () => {
										if (isStoreClosed) {
											const creativeMessages = [
												{
													title: "A cozinha já apagou as luzes!",
													message: `A ${loja.nome} está descansando agora. Volte mais tarde para pedir "${item.nome}" ou dê uma olhada em outra loja aberta!`
												},
												{
													title: "Bateu a fominha fora de hora!",
													message: `Ops! A equipe da ${loja.nome} já tirou o avental por agora. Enquanto ela recarrega as energias, escolha outra loja aberta ou volte mais tarde!`
												},
												{
													title: "Porta fechadinha no momento",
													message: `Chegou um pouquinho tarde (ou cedo demais!) para a ${loja.nome}. Volte mais tarde para pedir "${item.nome}" ou confira as lojas abertas agora!`
												},
												{
													title: "Shhh... a loja está cochilando!",
													message: `O forno da ${loja.nome} tirou uma folga por agora. Escolha outra loja aberta para matar a fome ou volte mais tarde!`
												}
											];
											const picked = creativeMessages[Math.floor(Math.random() * creativeMessages.length)];
											setClosedFeaturedNotice({
												lojaNome: loja.nome,
												itemNome: item.nome,
												title: picked.title,
												message: picked.message
											});
											return;
										}
										setSelectedProductModal({
											loja,
											item,
											precoAntigo
										});
									};
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleFeaturedClick,
										className: `group cursor-pointer text-left w-full min-w-0 bg-white rounded-lg sm:rounded-xl overflow-hidden border hover:translate-y-0.5 active:scale-[0.98] hover:shadow-md transition-all flex flex-col shadow-xs relative ${isStoreClosed ? "border-red-300 hover:border-red-400" : "border-[#FFD6BA] hover:border-[#FF6A00]"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute top-1 left-1 z-10 px-1 py-0.5 rounded bg-[#FF6A00] text-white text-[8px] sm:text-[9px] font-extrabold tracking-wide shadow-sm leading-none",
												children: "OFERTA"
											}),
											!isStoreClosed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "hidden sm:inline-block absolute top-1 right-1 z-10 px-1.5 py-0.5 rounded bg-black/70 text-white text-[9px] font-extrabold opacity-0 group-hover:opacity-100 transition-opacity",
												children: "VER"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative w-full aspect-[4/3] bg-[#FFF0E6] overflow-hidden",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: resolveProductImageUrl(item, loja),
													alt: item.nome,
													className: `w-full h-full object-cover transition-transform duration-300 ${isStoreClosed ? "opacity-70 grayscale-[40%]" : "group-hover:scale-105"}`
												}), isStoreClosed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "absolute inset-x-0 bottom-0 z-10 bg-red-600/95 px-1 py-0.5 text-center shadow-sm",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block text-[8px] sm:text-[10px] font-extrabold text-white leading-tight truncate",
														children: "Loja fechada"
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex-1 p-1 sm:p-1.5 bg-gradient-to-b from-white to-[#FFF8F3] flex flex-col justify-between gap-0.5 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[8px] sm:text-[10px] font-bold text-[#FF6A00] truncate leading-tight",
														children: loja.nome
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "font-extrabold text-[10px] sm:text-xs text-neutral-900 line-clamp-1 leading-tight",
														children: item.nome
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "pt-0.5 border-t border-[#FFE5D4] space-y-0 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between gap-x-1 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[8px] sm:text-[10px] text-neutral-400 line-through font-mono-num leading-tight truncate",
															children: formatBRL(precoAntigo)
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] sm:text-xs font-black text-[#FF6A00] font-mono-num leading-tight truncate",
															children: formatBRL(precoNovo)
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: `text-[8px] sm:text-[10px] font-extrabold truncate leading-tight ${prodFrete.isGratis ? "text-emerald-600" : prodFrete.foraAreaEntrega ? "text-red-600" : "text-neutral-600"}`,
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
															className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-extrabold bg-[#FFF0E6] border-[#FFD6BA] text-[#FF6A00]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "w-3 h-3" }), `Limite ${formatWeightKg(platformRules.limitePesoSupermercadoKg)} · Entregador BTMFood`]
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
									const activeMenuItems = currentLoja.cardapio.filter((it) => !it.pausado);
									const menuCategories = isDeliveryStore ? Array.from(new Set(activeMenuItems.map((it) => (it.categoriaCardapio || "").trim()).filter(Boolean))) : [];
									const activeMenuCat = selectedMenuCategory !== "Todos" && menuCategories.includes(selectedMenuCategory) ? selectedMenuCategory : "Todos";
									const displayedItems = activeMenuCat === "Todos" ? activeMenuItems : activeMenuItems.filter((it) => (it.categoriaCardapio || "").trim() === activeMenuCat);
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
									className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl px-3 py-2.5 flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClienteAvatar, {
										src: activeCliente.fotoUrl,
										name: activeCliente.nome,
										alt: activeCliente.nome || "Foto do cliente",
										size: "md",
										shape: "circle",
										ring: "orange"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1 space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs sm:text-sm font-extrabold text-neutral-900 truncate",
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
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-neutral-600 truncate max-w-[180px]",
												children: activeCliente.email
											})]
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
												onClick: () => openEnderecosScreen(),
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
													disabled: !formasPagamentoAceitas.pix,
													onClick: () => {
														if (formasPagamentoAceitas.pix) setFormaPagamento("PIX");
													},
													title: formasPagamentoAceitas.pix ? "Pagar via Pix" : "Pix temporariamente indisponível",
													className: `h-14 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-colors ${formaPagamento === "PIX" && formasPagamentoAceitas.pix ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA] hover:bg-[#FFE3D1]"} disabled:opacity-40 disabled:cursor-not-allowed`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-4 h-4" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pix" }),
														!formasPagamentoAceitas.pix && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[9px] leading-none",
															children: "Indisponível"
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: !formasPagamentoAceitas.cartao,
													onClick: () => {
														if (formasPagamentoAceitas.cartao) setFormaPagamento("CARTAO");
													},
													title: formasPagamentoAceitas.cartao ? "Pagar com Cartão" : "Cartão temporariamente indisponível",
													className: `h-14 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-colors ${formaPagamento === "CARTAO" && formasPagamentoAceitas.cartao ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA] hover:bg-[#FFE3D1]"} disabled:opacity-40 disabled:cursor-not-allowed`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cartão" }),
														!formasPagamentoAceitas.cartao && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[9px] leading-none",
															children: "Indisponível"
														})
													]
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
														onClick: toggleAddCardForm,
														className: "h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-extrabold inline-flex items-center justify-center whitespace-nowrap shrink-0 transition-colors",
														children: showAddCardForm ? "Fechar" : "+ Adicionar novo cartão"
													})]
												}),
												savedCardsLoading && savedCards.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 text-[11px] text-neutral-600 py-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Carregando cartões salvos..." })]
												}),
												savedCards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "grid grid-cols-2 gap-2",
													children: savedCards.map((card) => {
														const isSelected = selectedCard?.id === card.id;
														const isDeleting = deletingCardId === card.id;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: `relative rounded-xl border-2 p-2.5 transition-all ${isSelected ? "bg-[#FFF0E6] border-[#FF6A00] text-[#FF6A00] shadow-xs" : "bg-white border-[#FFD6BA] text-neutral-800 hover:border-[#FF6A00]/60"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => {
																	setSelectedCardId(card.id);
																	setOrderSelectedSavedCardId(card.id);
																},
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
																	children: [card.apelido || card.holderName, card.expiry ? ` · Val ${card.expiry}` : ""]
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: isDeleting,
																"aria-label": `Remover cartão ${card.brand} final ${card.last4}`,
																onClick: () => void handleRemoveSavedCard(card.id),
																className: "absolute top-1.5 right-1.5 w-5 h-5 rounded-md text-neutral-400 hover:text-red-600 hover:bg-red-50 flex items-center justify-center disabled:opacity-50",
																children: isDeleting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3 h-3 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
															})]
														}, card.id);
													})
												}),
												showAddCardForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
													onSubmit: (e) => void handleSaveNewCard(e),
													className: "bg-white border border-[#FFD6BA] rounded-xl p-3 space-y-2.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-extrabold text-[#FF6A00]",
															children: "Cadastrar novo cartão (Mercado Pago)"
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
																		nome: e.target.value.toUpperCase()
																	})),
																	className: "w-full h-10 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3]/50 text-xs font-semibold text-neutral-900 uppercase focus:outline-none focus:border-[#FF6A00]"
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
																	inputMode: "numeric",
																	placeholder: "CPF do titular",
																	value: cardForm.cpf,
																	onChange: (e) => setCardForm((f) => ({
																		...f,
																		cpf: maskCpf(e.target.value)
																	})),
																	className: "w-full h-10 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3]/50 text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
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
															disabled: savingNewCard,
															className: "w-full h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold tracking-wide inline-flex items-center justify-center gap-1.5 disabled:opacity-50 transition-colors",
															children: savingNewCard ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }), "SALVANDO NO MERCADO PAGO..."] }) : "SALVAR CARTÃO"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[10px] text-neutral-500 text-center",
															children: "Número completo e CVV nunca ficam salvos no app — apenas o token seguro do Mercado Pago."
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
											className: `rounded-xl p-3 border text-xs space-y-1.5 ${pesoExcedido ? "bg-red-50 border-2 border-red-400 text-red-900" : "bg-[#FFF8F3] border-[#FFD6BA] text-neutral-800"}`,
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
													children: [!formasPagamentoAceitas.saldo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] text-neutral-500",
														children: "Uso de Saldo BTM temporariamente desativado."
													}) : clienteSaldoCreditos > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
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
										className: "rounded-xl bg-red-50 border-2 border-red-300 px-3.5 py-2.5 text-xs text-red-800 space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-extrabold flex items-center gap-1.5 text-red-700",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0" }), orderPaymentModal.error.toLowerCase().includes("recusad") ? "Pagamento recusado" : "Atenção no pagamento"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-semibold leading-snug",
												children: orderPaymentModal.error
											}),
											orderPaymentModal.tab === "CARTAO" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: orderPaymentModal.loading,
												onClick: () => void generateOrderPix(orderPaymentModal.pedidoId),
												className: "w-full h-9 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-extrabold uppercase tracking-wide inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-3.5 h-3.5" }), "Pagar este pedido com PIX agora"]
											})
										]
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
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "w-full grid grid-cols-2 gap-2 rounded-xl bg-white border border-[#FFD6BA] px-3 py-2 text-xs",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] font-bold uppercase text-neutral-500 block",
															children: "Valor"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-extrabold text-[#FF6A00] font-mono-num",
															children: formatBRL(orderPaymentModal.payment.valor || orderPaymentModal.valor)
														})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] font-bold uppercase text-neutral-500 block",
															children: "Quem recebe"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-extrabold text-neutral-900 break-words",
															children: orderPaymentModal.payment.receiverName || "BTMFood"
														})] })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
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
													})
												]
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
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "font-extrabold flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 shrink-0 animate-pulse" }), "Pagamento em análise no Mercado Pago..."]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] leading-snug",
														children: "Seu pedido ainda não foi aprovado nem enviado à loja. Aguarde a confirmação automática ou escolha pagar com PIX."
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: orderPaymentModal.loading,
														onClick: () => void syncOrderPaymentStatus(orderPaymentModal.pedidoId, true),
														className: "w-full h-9 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold cursor-pointer",
														children: "Verificar status agora"
													})
												]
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
											savedCards.length > 0 && !orderUseNewCard ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-extrabold text-neutral-800",
															children: "Escolha um cartão salvo"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => {
																setOrderUseNewCard(true);
																setOrderSavedCardCvv("");
																setOrderPaymentModal((prev) => prev ? {
																	...prev,
																	error: null
																} : prev);
															},
															className: "text-xs font-extrabold text-[#FF6A00] hover:underline cursor-pointer",
															children: "+ Usar outro cartão"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "space-y-2",
														children: savedCards.map((card) => {
															const isChosen = (orderSelectedSavedCardId ?? selectedCard?.id ?? savedCards[0]?.id) === card.id;
															return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => {
																	setOrderSelectedSavedCardId(card.id);
																	setOrderSavedCardCvv("");
																},
																className: `w-full rounded-xl border-2 px-3 py-2.5 text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${isChosen ? "bg-[#FFF0E6] border-[#FF6A00]" : "bg-white border-[#FFD6BA] hover:border-[#FF6A00]/60"}`,
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex items-center gap-2.5 min-w-0",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "min-w-0",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																			className: "text-xs font-extrabold text-neutral-900 truncate",
																			children: [
																				card.brand,
																				" •••• ",
																				card.last4
																			]
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																			className: "text-[11px] text-neutral-600 truncate",
																			children: [
																				card.apelido ? `${card.apelido} · ` : "",
																				card.holderName,
																				card.expiry ? ` · Val ${card.expiry}` : ""
																			]
																		})]
																	})]
																}), isChosen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#FF6A00] shrink-0" })]
															}, card.id);
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] p-3 space-y-1.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "block text-xs font-extrabold text-neutral-800",
																children: "Código de segurança (CVV)"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
																inputMode: "numeric",
																maxLength: 4,
																value: orderSavedCardCvv,
																onChange: (e) => setOrderSavedCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4)),
																placeholder: "Digite apenas o CVV (3 ou 4 dígitos)",
																required: true,
																className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[10px] text-neutral-500",
																children: "Não precisa digitar número, validade nem nome novamente."
															})
														]
													})
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2.5",
												children: [
													savedCards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															setOrderUseNewCard(false);
															setOrderSavedCardCvv("");
															setOrderPaymentModal((prev) => prev ? {
																...prev,
																error: null
															} : prev);
														},
														className: "text-xs font-extrabold text-[#FF6A00] hover:underline inline-flex items-center gap-1 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), "Voltar para cartões salvos"]
													}),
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
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "flex items-center gap-2.5 rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] px-3 py-2.5 cursor-pointer select-none",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "checkbox",
															checked: saveCardForFuture,
															onChange: (e) => setSaveCardForFuture(e.target.checked),
															className: "w-4 h-4 accent-[#FF6A00] rounded"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-bold text-neutral-800",
															children: "Salvar cartão para próximas compras"
														})]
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
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs font-extrabold uppercase tracking-wide text-[#FF6A00] inline-flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-3.5 h-3.5 shrink-0" }), "Pagar com PIX"]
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
											topUpError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700",
												children: topUpError
											}),
											topUpSuccessMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-bold text-emerald-700",
												children: topUpSuccessMsg
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: addBalanceBusy || parsedTopUpAmount < 1,
												onClick: () => void handleStartPaidTopUp(),
												className: "w-full min-h-13 px-4 py-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide shadow-md shadow-[#FF6A00]/20 disabled:opacity-50 inline-flex items-center justify-center gap-2 transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: addBalanceBusy ? "Preparando PIX..." : `PAGAR ${formatBRL(parsedTopUpAmount)} COM PIX` })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-neutral-500 text-center",
												children: "O saldo só entra na sua conta após o pagamento PIX ser aprovado."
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
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "w-full grid grid-cols-2 gap-2 rounded-xl bg-white border border-[#FFD6BA] px-3 py-2 text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-bold uppercase text-neutral-500 block",
														children: "Valor"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-extrabold text-[#FF6A00] font-mono-num",
														children: formatBRL(pendingTopUpPix.valor)
													})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-bold uppercase text-neutral-500 block",
														children: "Quem recebe"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-extrabold text-neutral-900 break-words",
														children: pendingTopUpPix.receiverName || "BTMFood"
													})] })]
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
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-center pt-1 pb-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: profilePhotoInputRef,
											type: "file",
											accept: "image/jpeg,image/png,image/webp",
											onChange: handleProfilePhotoFileChange,
											className: "hidden"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: profilePhotoBusy,
												onClick: () => {
													setProfilePhotoError(null);
													if (isSafeClientPhotoSrc(profilePhotoPreview)) setProfilePhotoMenuOpen((prev) => !prev);
													else profilePhotoInputRef.current?.click();
												},
												"aria-label": isSafeClientPhotoSrc(profilePhotoPreview) ? "Opções da foto de perfil" : "Adicionar foto de perfil",
												className: "relative w-24 h-24 rounded-full overflow-hidden border-2 border-[#FF6A00] bg-[#FFF0E6] shadow-sm flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/40 disabled:opacity-60",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClienteAvatar, {
													src: profilePhotoPreview,
													name: profileForm.nome || userName,
													alt: profileForm.nome || userName || "Foto de perfil",
													size: "xl",
													shape: "circle",
													ring: "none",
													className: "w-full h-full"
												}), profilePhotoBusy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute inset-0 bg-black/40 flex items-center justify-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-6 h-6 text-white animate-spin" })
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: profilePhotoBusy,
												onClick: () => {
													setProfilePhotoError(null);
													if (isSafeClientPhotoSrc(profilePhotoPreview)) setProfilePhotoMenuOpen((prev) => !prev);
													else profilePhotoInputRef.current?.click();
												},
												"aria-label": "Alterar foto de perfil",
												className: "absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white border-2 border-white shadow-md flex items-center justify-center transition-colors cursor-pointer disabled:opacity-60",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" })
											})]
										}),
										profilePhotoMenuOpen && isSafeClientPhotoSrc(profilePhotoPreview) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2.5 inline-flex items-center gap-2 bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-1.5 shadow-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: profilePhotoBusy,
												onClick: () => {
													setProfilePhotoMenuOpen(false);
													profilePhotoInputRef.current?.click();
												},
												className: "h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3.5 h-3.5" }), "Trocar foto"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: profilePhotoBusy,
												onClick: () => void handleRemoveProfilePhoto(),
												className: "h-8 px-3 rounded-lg bg-white hover:bg-red-50 text-red-600 border border-red-200 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), "Remover foto"]
											})]
										}),
										profilePhotoError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs font-bold text-red-600 text-center",
											children: profilePhotoError
										})
									]
								}),
								profileSuccessMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: profileSuccessMsg })]
								}),
								!myCliente && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl",
									children: "Complete seus dados para liberar pedidos com CPF válido."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-xs font-bold text-neutral-700 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Nome" }), myCliente && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
											className: "w-3.5 h-3.5 text-neutral-400 shrink-0",
											"aria-hidden": "true"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: !myCliente,
										readOnly: Boolean(myCliente),
										tabIndex: myCliente ? -1 : void 0,
										"aria-readonly": Boolean(myCliente),
										placeholder: "Seu nome completo",
										value: profileForm.nome,
										onChange: myCliente ? void 0 : (e) => setProfileForm((f) => ({
											...f,
											nome: e.target.value
										})),
										className: myCliente ? "w-full h-10 px-3 rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-600 text-sm cursor-not-allowed select-none focus:outline-none" : "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-xs font-bold text-neutral-700 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: myCliente ? "E-mail" : "E-mail obrigatório *" }), myCliente && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
											className: "w-3.5 h-3.5 text-neutral-400 shrink-0",
											"aria-hidden": "true"
										})]
									}), myCliente ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "email",
												readOnly: true,
												tabIndex: -1,
												"aria-readonly": "true",
												value: profileForm.email,
												className: "min-w-0 flex-1 h-10 px-3 rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-600 text-sm cursor-not-allowed select-none focus:outline-none"
											}), !isProtectedAdminEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: openEmailChangeModal,
												className: "h-10 px-3 rounded-xl border border-[#FF6A00] bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer",
												children: "Alterar e-mail"
											})]
										}), isProtectedAdminEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
												className: "w-3.5 h-3.5 shrink-0",
												"aria-hidden": "true"
											}), "Conta administrativa: e-mail não pode ser alterado por aqui."]
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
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
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-xs font-bold text-neutral-700 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: myCliente ? "CPF" : "CPF obrigatório *" }), myCliente && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
											className: "w-3.5 h-3.5 text-neutral-400 shrink-0",
											"aria-hidden": "true"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										inputMode: "numeric",
										maxLength: 14,
										required: !myCliente,
										readOnly: Boolean(myCliente),
										tabIndex: myCliente ? -1 : void 0,
										"aria-readonly": Boolean(myCliente),
										placeholder: "000.000.000-00",
										value: profileForm.cpf,
										onChange: myCliente ? void 0 : (e) => {
											setProfileForm((f) => ({
												...f,
												cpf: maskCpf(e.target.value)
											}));
											if (profileError) setProfileError(null);
										},
										className: myCliente ? "w-full h-10 px-3 rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-600 text-sm font-mono-num cursor-not-allowed select-none focus:outline-none" : "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num focus:outline-none focus:border-[#FF6A00]"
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
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CepAddressInput, {
										label: "Endereço",
										required: true,
										placeholder: "Rua, número, complemento e bairro",
										value: profileForm.enderecoPadrao,
										onChange: (nextVal) => setProfileForm((f) => ({
											...f,
											enderecoPadrao: nextVal
										})),
										onLocationResolved: ({ lat, lng }) => {
											if (!isValidNonZeroCoords(lat, lng)) return;
											setProfilePinCoords({
												lat,
												lng
											});
										}
									})
								}),
								profileError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700",
									children: profileError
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
				emailChangeModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					onClick: (e) => {
						if (e.target === e.currentTarget && !emailChangeBusy) setEmailChangeModalOpen(false);
					},
					className: "fixed inset-0 z-[60] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: (e) => e.stopPropagation(),
						className: "bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm sm:text-base font-extrabold truncate",
									children: "Alterar e-mail"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: emailChangeBusy,
								onClick: () => setEmailChangeModalOpen(false),
								"aria-label": "Fechar janela de alteração de e-mail",
								className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}), emailChangeStep === "credentials" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleRequestEmailChangeCode,
							className: "p-5 space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-neutral-600 leading-relaxed",
									children: "Informe o novo e-mail e sua senha atual. Enviaremos um código de 4 dígitos para confirmar o novo endereço."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-bold text-neutral-700 block",
										children: "Novo e-mail"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "email",
										required: true,
										autoFocus: true,
										placeholder: "novo@email.com",
										value: emailChangeNewEmail,
										onChange: (e) => {
											setEmailChangeNewEmail(e.target.value);
											if (emailChangeError) setEmailChangeError(null);
										},
										className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-bold text-neutral-700 block",
										children: "Senha atual da conta"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
										required: true,
										placeholder: "Digite sua senha atual",
										value: emailChangePassword,
										onChange: (e) => {
											setEmailChangePassword(e.target.value);
											if (emailChangeError) setEmailChangeError(null);
										}
									})]
								}),
								emailChangeError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700",
									children: emailChangeError
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: emailChangeBusy,
										onClick: () => setEmailChangeModalOpen(false),
										className: "flex-1 h-10 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50",
										children: "Cancelar"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: emailChangeBusy,
										className: "flex-1 h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50",
										children: [emailChangeBusy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }), "Enviar código"]
									})]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleConfirmEmailChangeCode,
							className: "p-5 space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3 text-center space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-bold text-neutral-800 leading-relaxed",
										children: [
											"Enviamos um código de 4 dígitos para",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-extrabold text-[#FF6A00] break-all",
												children: emailChangeNewEmail.trim().toLowerCase()
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-medium text-neutral-500",
										children: "Digite o código abaixo. Ele vale por 10 minutos."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "cliente-email-change-code",
										className: "text-xs font-bold text-neutral-700 block text-center",
										children: "Código de 4 dígitos"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "cliente-email-change-code",
										ref: emailChangeCodeInputRef,
										type: "text",
										inputMode: "numeric",
										pattern: "[0-9]*",
										autoComplete: "one-time-code",
										maxLength: 4,
										required: true,
										autoFocus: true,
										placeholder: "0000",
										value: emailChangeCode,
										onChange: (e) => {
											const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
											setEmailChangeCode(digits);
											if (emailChangeError) setEmailChangeError(null);
										},
										className: "w-full h-12 px-4 rounded-xl border-2 border-[#FFD6BA] bg-white text-center text-2xl font-extrabold font-mono-num tracking-[0.45em] text-[#FF6A00] focus:outline-none focus:border-[#FF6A00]"
									})]
								}),
								emailChangeError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700",
									children: emailChangeError
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: emailChangeBusy || emailChangeCode.length !== 4,
									className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50",
									children: [emailChangeBusy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), "Confirmar troca"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: emailChangeBusy,
										onClick: () => {
											setEmailChangeStep("credentials");
											setEmailChangeError(null);
										},
										className: "text-xs font-bold text-neutral-500 hover:text-neutral-800 cursor-pointer disabled:opacity-50",
										children: "Voltar"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: emailChangeBusy || emailChangeCooldown > 0,
										onClick: () => void handleRequestEmailChangeCode(),
										className: "text-xs font-extrabold text-[#FF6A00] hover:text-[#E55F00] inline-flex items-center gap-1 cursor-pointer disabled:text-neutral-400 disabled:cursor-not-allowed",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3 h-3" }), emailChangeCooldown > 0 ? `Reenviar código (${emailChangeCooldown}s)` : "Reenviar código"]
									})]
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
							setAddrCepError(null);
							if (existing) {
								setEditingAddressId(existing.id);
								setAddressApelidoDraft(slotKind === "CASA" ? "Casa" : slotKind === "TRABALHO" ? "Trabalho" : existing.apelido);
								setAddressDraft(existing.endereco);
								setStructuredAddr(parseAddressIntoDraft(existing.endereco));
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
								setStructuredAddr(emptyStructuredAddressDraft());
								setEstradaDeChaoDraft(isEstradaDeChaoTravada ? true : false);
								setEditAddrPinCoords(destinoCoords);
								setEditAddrPinMoved(false);
								setEditAddrRealLocationOk(false);
								setEditAddrLocationSource(null);
							}
							setAddressSavedMsg(null);
							if (openEditor) setEnderecosEditorOpen(true);
						};
						const scheduleStructuredGeocode = (next) => {
							if (addrGeocodeTimerRef.current !== null) window.clearTimeout(addrGeocodeTimerRef.current);
							const ruaClean = next.rua.trim();
							const numClean = next.numero.trim();
							const bairroClean = next.bairro.trim();
							if (!ruaClean && !bairroClean) return;
							const enderecoQuery = ruaClean ? numClean && numClean.toUpperCase() !== "S/N" ? `${ruaClean}, ${numClean}` : ruaClean : "";
							const seq = ++addrGeocodeSeqRef.current;
							addrGeocodeTimerRef.current = window.setTimeout(() => {
								geocodeBrazilianAddressClient({
									endereco: enderecoQuery,
									bairro: bairroClean,
									cidade: next.cidade || activeCliente?.cidade || "",
									estado: next.uf || activeCliente?.estado || "",
									cep: next.cep
								}).then((point) => {
									if (point && addrGeocodeSeqRef.current === seq && isValidNonZeroCoords(point.lat, point.lng)) {
										setEditAddrPinCoords({
											lat: point.lat,
											lng: point.lng
										});
										setEditAddrPinMoved(true);
										setEditAddrRealLocationOk(true);
										setEditAddrLocationSource("address");
									}
								});
							}, 650);
						};
						const updateStructuredField = (field, val) => {
							setStructuredAddr((prev) => {
								const next = {
									...prev,
									[field]: val
								};
								setAddressDraft(composeStructuredAddressDraft(next));
								if (addressSavedMsg) setAddressSavedMsg(null);
								if (field === "rua" || field === "numero" || field === "bairro") scheduleStructuredGeocode(next);
								return next;
							});
						};
						const handleLookupEditorCep = async (rawCep) => {
							const digits = stripCepDigits(rawCep);
							if (digits.length !== 8) return;
							setAddrCepBusy(true);
							setAddrCepError(null);
							try {
								const result = await lookupCepAddress(digits);
								const next = {
									...structuredAddr,
									cep: result.cep,
									rua: result.logradouro || structuredAddr.rua,
									bairro: result.bairro || structuredAddr.bairro,
									cidade: result.cidade || structuredAddr.cidade,
									uf: result.uf || structuredAddr.uf,
									complemento: structuredAddr.complemento || result.complemento || ""
								};
								setStructuredAddr(next);
								setAddressDraft(composeStructuredAddressDraft(next));
								if (addressSavedMsg) setAddressSavedMsg(null);
								const point = typeof result.lat === "number" && typeof result.lng === "number" && isValidNonZeroCoords(result.lat, result.lng) ? {
									lat: result.lat,
									lng: result.lng
								} : await geocodeBrazilianAddressClient({
									endereco: next.rua,
									bairro: next.bairro,
									cidade: next.cidade,
									estado: next.uf,
									cep: next.cep
								});
								if (point && isValidNonZeroCoords(point.lat, point.lng)) {
									setEditAddrPinCoords(point);
									setEditAddrPinMoved(true);
									setEditAddrRealLocationOk(true);
									setEditAddrLocationSource("cep");
								}
							} catch (err) {
								setAddrCepError(err instanceof Error ? err.message : "Não foi possível consultar o CEP.");
							} finally {
								setAddrCepBusy(false);
							}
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
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "relative flex-1 max-w-[190px]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#FF6A00] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															inputMode: "numeric",
															autoComplete: "postal-code",
															maxLength: 9,
															value: structuredAddr.cep,
															onChange: (e) => {
																const formatted = formatCepMask(e.target.value);
																updateStructuredField("cep", formatted);
																setAddrCepError(null);
																if (stripCepDigits(formatted).length === 8) handleLookupEditorCep(formatted);
															},
															placeholder: "CEP (opcional)",
															className: "w-full h-11 pl-8 pr-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num focus:outline-none focus:border-[#FF6A00]"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: addrCepBusy || stripCepDigits(structuredAddr.cep).length !== 8,
														onClick: () => void handleLookupEditorCep(structuredAddr.cep),
														className: "h-11 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors disabled:opacity-45 cursor-pointer shrink-0",
														children: addrCepBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }), "Buscando..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5" }), "Buscar CEP"] })
													})]
												}),
												addrCepError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-bold text-red-600",
													children: addrCepError
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "sm:col-span-2 space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "block text-[11px] font-extrabold text-[#FF6A00]",
															children: "Rua / Logradouro *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															placeholder: "Ex: Rua das Flores",
															value: structuredAddr.rua,
															onChange: (e) => updateStructuredField("rua", e.target.value),
															className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "block text-[11px] font-extrabold text-[#FF6A00]",
															children: "Número *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															placeholder: "Ex: 120 ou S/N",
															value: structuredAddr.numero,
															onChange: (e) => updateStructuredField("numero", e.target.value),
															className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
														})]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "block text-[11px] font-extrabold text-[#FF6A00]",
															children: "Bairro *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															placeholder: "Ex: Centro",
															value: structuredAddr.bairro,
															onChange: (e) => updateStructuredField("bairro", e.target.value),
															className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "block text-[11px] font-extrabold text-neutral-600",
															children: "Complemento (opcional)"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															placeholder: "Ex: Apto 202, fundos...",
															value: structuredAddr.complemento,
															onChange: (e) => updateStructuredField("complemento", e.target.value),
															className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
														})]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-[11px] font-extrabold text-neutral-600",
														children: "Ponto de referência (opcional)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														placeholder: "Ex: Próximo à padaria, portão azul...",
														value: structuredAddr.referencia,
														onChange: (e) => updateStructuredField("referencia", e.target.value),
														className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddressPinMap, {
											value: editAddrPinCoords,
											hideGpsButton: true,
											pinLabel: activeEditingKind === "TRABALHO" ? "Seu trabalho aqui" : activeEditingKind === "CASA" ? "Sua casa aqui" : "Local de entrega aqui",
											requireRealLocation: true,
											realLocationObtained: editAddrRealLocationOk,
											locationSource: editAddrLocationSource,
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
											children: [(!structuredAddr.rua.trim() || !structuredAddr.numero.trim() || !structuredAddr.bairro.trim() || !editAddrRealLocationOk) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-center",
												children: "Preencha rua, número e bairro e confirme o ponto no mapa (pelo CEP ou tocando no mapa) para liberar o botão Salvar."
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: busy || !structuredAddr.rua.trim() || !structuredAddr.numero.trim() || !structuredAddr.bairro.trim() || !editAddrRealLocationOk,
												onClick: async () => {
													const cleaned = composeStructuredAddressDraft(structuredAddr).trim();
													if (!structuredAddr.rua.trim() || !structuredAddr.numero.trim() || !structuredAddr.bairro.trim() || !cleaned) {
														onNotify?.("err", "Preencha rua, número e bairro antes de salvar o endereço.");
														return;
													}
													if (!editAddrRealLocationOk || !isValidNonZeroCoords(editAddrPinCoords.lat, editAddrPinCoords.lng)) {
														onNotify?.("err", "Confirme o ponto exato no mapa (pelo CEP ou tocando no mapa) antes de salvar.");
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
								savedCardsLoading && savedCards.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-6 text-center space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-7 h-7 text-[#FF6A00] mx-auto animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-neutral-700",
										children: "Carregando seus cartões salvos..."
									})]
								}) : savedCards.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-5 text-center space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-8 h-8 text-[#FF6A00] mx-auto" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-extrabold text-neutral-900",
											children: "Nenhum cartão salvo ainda"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-600",
											children: "Adicione seu cartão pelo Mercado Pago para pagar só com o CVV nas próximas compras."
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2.5",
									children: savedCards.map((card) => {
										const isSelected = selectedCard?.id === card.id;
										const isDeleting = deletingCardId === card.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `rounded-2xl border-2 p-3.5 flex items-center justify-between gap-3 transition-all ${isSelected ? "bg-[#FFF0E6] border-[#FF6A00]" : "bg-white border-[#FFD6BA]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setSelectedCardId(card.id);
													setOrderSelectedSavedCardId(card.id);
												},
												className: "flex-1 text-left min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-sm font-extrabold text-neutral-900 truncate",
															children: [
																card.brand,
																" •••• ",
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
														card.expiry ? ` · Validade ${card.expiry}` : ""
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isDeleting,
												"aria-label": `Excluir cartão ${card.brand} final ${card.last4}`,
												onClick: () => void handleRemoveSavedCard(card.id),
												className: "w-9 h-9 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center shrink-0 disabled:opacity-50",
												children: isDeleting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
											})]
										}, card.id);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: toggleAddCardForm,
									className: "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition-colors",
									children: showAddCardForm ? "Fechar formulário" : "+ Adicionar novo cartão"
								}),
								showAddCardForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => void handleSaveNewCard(e),
									className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-4 space-y-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-extrabold text-[#FF6A00]",
											children: "Dados do novo cartão (tokenizado no Mercado Pago)"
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
												nome: e.target.value.toUpperCase()
											})),
											className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 uppercase focus:outline-none focus:border-[#FF6A00]"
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
											inputMode: "numeric",
											placeholder: "CPF do titular do cartão",
											value: cardForm.cpf,
											onChange: (e) => setCardForm((f) => ({
												...f,
												cpf: maskCpf(e.target.value)
											})),
											className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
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
											disabled: savingNewCard,
											className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold tracking-wide inline-flex items-center justify-center gap-1.5 disabled:opacity-50 transition-colors",
											children: savingNewCard ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), "SALVANDO NO MERCADO PAGO..."] }) : "SALVAR CARTÃO"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-neutral-500 text-center",
											children: "Número completo e CVV nunca ficam salvos no banco — apenas o token seguro do Mercado Pago."
										})
									]
								})
							]
						})]
					})
				}),
				bagModalOpen && !clientMaintenance.inMaintenance && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
							}),
							(promoPageCategory === "COMBOS_LANCHES" || promoPageCategory === "PIZZAS_MARMITAS_DOCES") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-[#FFF8F3] border-b border-[#FFD6BA] px-4 sm:px-5 py-2.5 flex items-center gap-2 overflow-x-auto shrink-0",
								children: (promoPageCategory === "COMBOS_LANCHES" ? [
									{
										id: "TODOS",
										label: "Todos"
									},
									{
										id: "COMBOS",
										label: "Combos"
									},
									{
										id: "LANCHES",
										label: "Lanches"
									}
								] : [
									{
										id: "TODOS",
										label: "Todos"
									},
									{
										id: "PIZZAS",
										label: "Pizzas"
									},
									{
										id: "MARMITAS",
										label: "Marmitas"
									},
									{
										id: "DOCES",
										label: "Doces"
									}
								]).map((tab) => {
									const active = promoSubFilter === tab.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setPromoSubFilter(tab.id),
										className: `h-9 px-3.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer shrink-0 border ${active ? "bg-[#FF6A00] border-[#FF6A00] text-white shadow-xs" : "bg-white border-[#FFD6BA] text-[#CC5200] hover:bg-[#FFF0E6]"}`,
										children: tab.label
									}, tab.id);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-4 sm:p-5 space-y-3 overflow-y-auto max-h-[74vh]",
								children: visiblePromoItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-6 text-center text-xs font-semibold text-neutral-600",
									children: "Nenhuma promoção nesta categoria agora."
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
							})
						]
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
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setAddressPickerOpen(false);
											openEnderecosScreen(true);
										},
										className: "h-10 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 stroke-[2.5]" }), "Adicionar novo endereço"]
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
									const isActive = selectedAddressId === addr.id;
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
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setAddressPickerOpen(false);
									openEnderecosScreen(true);
								},
								className: "w-full h-11 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-xs cursor-pointer transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 stroke-[2.5]" }), "Adicionar novo endereço"]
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
							onViewOrders: (orderId) => {
								setSupportChatOpen(false);
								setViewMode("pedidos");
								if (orderId) setHighlightedOrderId(orderId);
							},
							onClose: () => setSupportChatOpen(false)
						})
					})]
				}),
				outsideAddressConfirmModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-[95] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4",
					onClick: () => setOutsideAddressConfirmModal(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "dialog",
						"aria-modal": "true",
						"aria-labelledby": "outside-address-modal-title",
						className: "bg-white w-full max-w-sm rounded-3xl border-2 border-[#FFD6BA] shadow-2xl p-6 text-center space-y-4",
						onClick: (e) => e.stopPropagation(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto w-14 h-14 rounded-full bg-[#FFF0E6] border border-[#FFD6BA] flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-7 h-7 text-[#FF6A00]" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									id: "outside-address-modal-title",
									className: "text-base sm:text-lg font-extrabold text-neutral-900 leading-snug",
									children: "Você está fora do endereço de entrega"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs sm:text-sm text-neutral-600 leading-relaxed",
									children: [
										"Sua localização atual é",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-neutral-900",
											children: outsideAddressConfirmModal.currentCity
										}),
										", mas o pedido será entregue em",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-neutral-900",
											children: outsideAddressConfirmModal.deliveryCity
										}),
										". Deseja continuar mesmo assim?"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2.5 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setOutsideAddressConfirmModal(null),
									className: "h-11 px-3 rounded-2xl bg-white hover:bg-[#FFF8F3] border border-[#FFD6BA] text-neutral-800 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer",
									children: "Não"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: submittingOrder,
									onClick: () => {
										const nextStatus = outsideAddressConfirmModal.orderStatus;
										setOutsideAddressConfirmModal(null);
										submitOrder(nextStatus);
									},
									className: "h-11 px-3 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold shadow-md shadow-[#FF6A00]/25 transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer",
									children: "Sim, continuar"
								})]
							})
						]
					})
				}),
				closedFeaturedNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-[96] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4",
					onClick: () => setClosedFeaturedNotice(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "dialog",
						"aria-modal": "true",
						"aria-labelledby": "closed-featured-modal-title",
						className: "bg-white w-full max-w-sm rounded-3xl border-2 border-red-200 shadow-2xl p-6 text-center space-y-4",
						onClick: (e) => e.stopPropagation(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto w-14 h-14 rounded-full bg-red-50 border border-red-200 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-7 h-7 text-red-600" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-block px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[11px] font-extrabold uppercase tracking-wide",
										children: "Loja fechada"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										id: "closed-featured-modal-title",
										className: "text-base sm:text-lg font-extrabold text-neutral-900 leading-snug",
										children: closedFeaturedNotice.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs sm:text-sm text-neutral-600 leading-relaxed",
										children: closedFeaturedNotice.message
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setClosedFeaturedNotice(null),
								className: "w-full h-11 px-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-extrabold shadow-md shadow-red-600/25 transition-all active:scale-[0.98] cursor-pointer",
								children: "Entendi"
							})
						]
					})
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
