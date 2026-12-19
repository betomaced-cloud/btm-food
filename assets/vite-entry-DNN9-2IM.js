const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/offline-map-packs-zO3GQy2z.js","assets/rolldown-runtime-BtDSRbSq.js","assets/btm-BFu1hkCz.js","assets/vendor-firebase-mI4_row8.js","assets/AdmApp-D_qaDPgS.js","assets/vendor-icons-CqyQ33Qp.js","assets/driverAlertAudio-CVwVf5CL.js","assets/esm-B4L6Ai2c.js","assets/loja-presence-BiMVaixq.js","assets/preload-helper-BhofnfyO.js","assets/vendor-react-CsQTSgjG.js","assets/vendor-maps-BTVybABH.js","assets/SignatureReviewGate-B5Pfj1UL.js","assets/LojaApp-DEChOdjk.js","assets/native-camera-Bl3kFf7_.js","assets/EmailVerificationModal-NHI6KhaP.js","assets/ClienteApp-DcTv9mA5.js","assets/gps-voice-navigation-ChUSkJx6.js","assets/gps-voice-navigation-DhVz5OEO.css","assets/SupportRobotChat-DODNguRK.js","assets/EntregadorApp-B6zkOXmC.js","assets/EntregadorFaceGate-DpSpertM.js","assets/FaceCameraCapture-D7q7qCde.js","assets/SupportModal-DVcv6de_.js"])))=>i.map(i=>d[i]);
import { i as __toESM, n as __exportAll } from "./rolldown-runtime-BtDSRbSq.js";
import { n as require_client, t as require_jsx_runtime } from "./vendor-react-CsQTSgjG.js";
import { A as ShieldCheck, Bt as Download, Cn as Bike, Ct as House, E as Star, Et as Headphones, Ft as EyeOff, Ln as require_react, Lt as EllipsisVertical, Mt as FileText, N as Send, Nn as ArrowLeft, P as Search, Pt as Eye, R as RefreshCw, Sn as Bot, T as Store, Tn as BellRing, Ut as Crosshair, Wt as CreditCard, Zt as CloudRain, _ as Upload, cn as ChevronUp, ct as MapPin, dn as ChevronDown, dt as LogOut, f as UtensilsCrossed, ft as Lock, gt as LoaderCircle, ht as LocateFixed, it as MessageCircle, j as ShieldAlert, k as ShoppingBag, kn as Award, ln as ChevronRight, lt as MapPinOff, m as User, mn as CheckCheck, n as X, nn as ClipboardList, on as CircleCheck, pn as Check, r as Wrench, rn as CircleQuestionMark, rt as MessageSquareHeart, sn as CircleAlert, tn as Clock, tt as MessageSquare, un as ChevronLeft, ut as Mail, v as TriangleAlert, vt as LayoutDashboard, w as Sun, wn as Bell, yt as KeyRound } from "./vendor-icons-CqyQ33Qp.js";
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
import { c as APIProvider, i as RenderingType, l as useApiLoadingStatus, o as useMap, r as Map$1, s as APILoadingStatus, t as AdvancedMarker } from "./vendor-maps-BTVybABH.js";
import { A as fetchSignInMethodsForEmail, B as sendPasswordResetEmail, C as GoogleAuthProvider, G as signOut, H as signInWithEmailAndPassword, J as verifyPasswordResetCode, K as updatePassword, L as onAuthStateChanged, N as getRedirectResult, O as confirmPasswordReset, R as reauthenticateWithCredential, S as EmailAuthProvider, U as signInWithPopup, V as signInWithCredential, W as signInWithRedirect, _ as doc, d as query, f as runTransaction, g as collection, h as writeBatch, i as getDoc, j as getAdditionalUserInfo, k as createUserWithEmailAndPassword, l as onSnapshot, m as where, n as addDoc, o as getDocs, p as setDoc, q as updateProfile, r as deleteDoc, s as limit, u as orderBy, w as applyActionCode, x as serverTimestamp, z as sendEmailVerification } from "./vendor-firebase-mI4_row8.js";
import { a as resolveLojaDocId, c as auth, d as getFirebaseMessagingSafe, f as handleFirestoreError, i as normalizeLojaOnlineStatus, l as buildFirestoreErrorInfo, n as closeLojaNowFirestore, o as OperationType, r as isLojaOnlineAndOpen, s as app, t as closeLojaImmediatelyKeepalive, u as db } from "./loja-presence-BiMVaixq.js";
import { A as DRIVER_SIGNUP_VEHICLE_OPTIONS, An as parseDriverVehicleChangeRequests, Bt as getPedidoEffectiveTotalCents, Cn as parseAtendimentoSaldoMovs, D as DRIVER_GPS_CUSTOMER_BLOCKED_MSG, Dn as parseCaixaResetAtMs, Dt as getAvailableDriversForStore, F as LOJA_DELIVERY_SWITCH_COOLDOWN_MS, Fn as setMoneyValuesHidden, Ht as getPlatformPixConfig, In as stripDocumentDigits, It as getLojaDeliverySwitchCooldown, J as TERMS_CONFIG_KEY_CLIENTE, Jn as isValidNonZeroCoords, Jt as isAguaEGasCategory, K as STORE_CATEGORY_PRESETS, Kn as isDriverHeartbeatFresh, Ln as toCents, Lt as getLojaFreteProprio, M as DRIVER_VEHICLE_REQUESTS_CONFIG_KEY, Mn as parseGiftCardsBtm, Mt as getDriverVehicleDisplayLabel, N as GIFT_CARDS_CONFIG_KEY, Nn as resolveTermsClauses, O as DRIVER_GPS_STORE_BLOCKED_MSG, On as parseDeliveryPricingRules, Pn as sanitizeLojaHorariosSemana, Pt as getEffectiveLojaCoverageKm, Q as areSameCity, Rn as validateAdultBirthDate, Sn as orderBatchDeliveriesByProximity, Tn as parseCaixaMovimentacoes, Tt as generatePixBrCode, Ut as getProximityDispatchQueue, Vn as validateStrongPassword, Vt as getPedidoRefundEligibility, W as ORDER_MP_PAYMENTS_CONFIG_KEY, Wn as getEffectiveDriverStatus, X as TERMS_CONFIG_KEY_LOJA, Y as TERMS_CONFIG_KEY_ENTREGADOR, Yt as isCaixaSaldoCompromissoTipo, Z as WALLET_TOPUPS_CONFIG_KEY, Zt as isDeliveryCategory, _ as BTMFOOD_TERMO_LOJA, _n as maskCpfOrCnpj, _t as formatClimaDeclaracaoLabel, a as ATENDIMENTO_SALDO_MOVS_CONFIG_KEY, an as isPedidoCashInDriverHand, at as calculateOrderPricing, b as CAIXA_PIN_CONFIG_KEY, c as BTMFOOD_ICON_ADM_URL, ct as canDriverAcceptBatchOrder, d as BTMFOOD_ICON_LOJA_URL, dt as didPedidoReceiveOnlinePayment, en as isMercadoPagoProdToken, f as BTMFOOD_LOGO_URL, fn as isValidCpf, ft as evaluateOrderWeightRules, g as BTMFOOD_TERMO_ENTREGADOR, gn as maskCpf, h as BTMFOOD_TERMO_CLIENTE, i as ALEGRE_ES_CENTER, in as isOwnerBypassEmail, it as calculateOrderLoyaltyPoints, jn as parseGfoodPlatformRules, jt as getDriverActiveBatchOrders, l as BTMFOOD_ICON_CLIENTE_URL, lt as clampLojaInactivityMinutes, mn as isValidEmail, mt as formatCaixaFormaFromPedido, nn as isOrderEligibleForLoyaltyPoints, nt as calculateBatchAdditionalOrderPayout, o as AVISO_RESPONSABILIDADE_CLIMA, on as isPedidoConfirmedPaid, ot as calculateStoreWaitFee, pn as isValidCpfOrCnpj, pt as formatBRL, q as STORE_WAIT_FEE_MAX_CENTS, qt as haversineKm, s as BLOCKED_DELIVERED_CANCEL_LOG, sn as isPedidoLockedByAppDriver, st as canClienteCancelPedido, tn as isMercadoPagoTestToken, tt as calculateAgeFromBirthDate, u as BTMFOOD_ICON_ENTREGADOR_URL, un as isSecondaryBatchPedido, ut as computeCardInstallmentDetails, vn as normalizeDriverVehicleType, vt as formatDateTime, wt as fromCents, x as CAIXA_RESET_AT_CONFIG_KEY, xn as normalizeVehicleCoverageKm, y as CAIXA_MOVIMENTACOES_CONFIG_KEY, yn as normalizeOptionalCoverageKm, yt as formatDeliverySwitchUnlockLabel, z as LOJA_LOCKED_BY_DRIVER_ERROR } from "./btm-BFu1hkCz.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// node_modules/@capacitor/core/dist/index.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_client = require_client();
/*! Capacitor: https://capacitorjs.com/ - MIT License */
var ExceptionCode;
(function(ExceptionCode) {
	/**
	* API is not implemented.
	*
	* This usually means the API can't be used because it is not implemented for
	* the current platform.
	*/
	ExceptionCode["Unimplemented"] = "UNIMPLEMENTED";
	/**
	* API is not available.
	*
	* This means the API can't be used right now because:
	*   - it is currently missing a prerequisite, such as network connectivity
	*   - it requires a particular platform or browser version
	*/
	ExceptionCode["Unavailable"] = "UNAVAILABLE";
})(ExceptionCode || (ExceptionCode = {}));
var CapacitorException = class extends Error {
	constructor(message, code, data) {
		super(message);
		this.message = message;
		this.code = code;
		this.data = data;
	}
};
var getPlatformId = (win) => {
	var _a, _b;
	if (win === null || win === void 0 ? void 0 : win.androidBridge) return "android";
	else if ((_b = (_a = win === null || win === void 0 ? void 0 : win.webkit) === null || _a === void 0 ? void 0 : _a.messageHandlers) === null || _b === void 0 ? void 0 : _b.bridge) return "ios";
	else return "web";
};
var createCapacitor = (win) => {
	const capCustomPlatform = win.CapacitorCustomPlatform || null;
	const cap = win.Capacitor || {};
	const Plugins = cap.Plugins = cap.Plugins || {};
	const getPlatform = () => {
		return capCustomPlatform !== null ? capCustomPlatform.name : getPlatformId(win);
	};
	const isNativePlatform = () => getPlatform() !== "web";
	const isPluginAvailable = (pluginName) => {
		const plugin = registeredPlugins.get(pluginName);
		if (plugin === null || plugin === void 0 ? void 0 : plugin.platforms.has(getPlatform())) return true;
		if (getPluginHeader(pluginName)) return true;
		return false;
	};
	const getPluginHeader = (pluginName) => {
		var _a;
		return (_a = cap.PluginHeaders) === null || _a === void 0 ? void 0 : _a.find((h) => h.name === pluginName);
	};
	const handleError = (err) => win.console.error(err);
	const registeredPlugins = /* @__PURE__ */ new Map();
	const registerPlugin = (pluginName, jsImplementations = {}) => {
		const registeredPlugin = registeredPlugins.get(pluginName);
		if (registeredPlugin) {
			console.warn(`Capacitor plugin "${pluginName}" already registered. Cannot register plugins twice.`);
			return registeredPlugin.proxy;
		}
		const platform = getPlatform();
		const pluginHeader = getPluginHeader(pluginName);
		let jsImplementation;
		const loadPluginImplementation = async () => {
			if (!jsImplementation && platform in jsImplementations) jsImplementation = typeof jsImplementations[platform] === "function" ? jsImplementation = await jsImplementations[platform]() : jsImplementation = jsImplementations[platform];
			else if (capCustomPlatform !== null && !jsImplementation && "web" in jsImplementations) jsImplementation = typeof jsImplementations["web"] === "function" ? jsImplementation = await jsImplementations["web"]() : jsImplementation = jsImplementations["web"];
			return jsImplementation;
		};
		const createPluginMethod = (impl, prop) => {
			var _a, _b;
			if (pluginHeader) {
				const methodHeader = pluginHeader === null || pluginHeader === void 0 ? void 0 : pluginHeader.methods.find((m) => prop === m.name);
				if (methodHeader) {
					if (methodHeader.rtype === "promise") return (options) => cap.nativePromise(pluginName, prop.toString(), options);
					else return (options, callback) => cap.nativeCallback(pluginName, prop.toString(), options, callback);
				} else if (impl) return (_a = impl[prop]) === null || _a === void 0 ? void 0 : _a.bind(impl);
			} else if (impl) return (_b = impl[prop]) === null || _b === void 0 ? void 0 : _b.bind(impl);
			else throw new CapacitorException(`"${pluginName}" plugin is not implemented on ${platform}`, ExceptionCode.Unimplemented);
		};
		const createPluginMethodWrapper = (prop) => {
			let remove;
			const wrapper = (...args) => {
				const p = loadPluginImplementation().then((impl) => {
					const fn = createPluginMethod(impl, prop);
					if (fn) {
						const p = fn(...args);
						remove = p === null || p === void 0 ? void 0 : p.remove;
						return p;
					} else throw new CapacitorException(`"${pluginName}.${prop}()" is not implemented on ${platform}`, ExceptionCode.Unimplemented);
				});
				if (prop === "addListener") p.remove = async () => remove();
				return p;
			};
			wrapper.toString = () => `${prop.toString()}() { [capacitor code] }`;
			Object.defineProperty(wrapper, "name", {
				value: prop,
				writable: false,
				configurable: false
			});
			return wrapper;
		};
		const addListener = createPluginMethodWrapper("addListener");
		const removeListener = createPluginMethodWrapper("removeListener");
		const addListenerNative = (eventName, callback) => {
			const call = addListener({ eventName }, callback).then((callbackId) => callbackId);
			const remove = async () => {
				const callbackId = await call;
				await removeListener({
					eventName,
					callbackId
				});
			};
			const p = new Promise((resolve) => call.then(() => resolve({ remove })));
			p.remove = async () => {
				console.warn(`Using addListener() without 'await' is deprecated.`);
				await remove();
			};
			return p;
		};
		const proxy = new Proxy({}, { get(_, prop) {
			switch (prop) {
				case "$$typeof": return;
				case "toJSON": return () => ({});
				case "addListener": return pluginHeader ? addListenerNative : addListener;
				case "removeListener": return removeListener;
				default: return createPluginMethodWrapper(prop);
			}
		} });
		Plugins[pluginName] = proxy;
		registeredPlugins.set(pluginName, {
			name: pluginName,
			proxy,
			platforms: /* @__PURE__ */ new Set([...Object.keys(jsImplementations), ...pluginHeader ? [platform] : []])
		});
		return proxy;
	};
	if (!cap.convertFileSrc) cap.convertFileSrc = (filePath) => filePath;
	cap.getPlatform = getPlatform;
	cap.handleError = handleError;
	cap.isNativePlatform = isNativePlatform;
	cap.isPluginAvailable = isPluginAvailable;
	cap.registerPlugin = registerPlugin;
	cap.Exception = CapacitorException;
	cap.DEBUG = !!cap.DEBUG;
	cap.isLoggingEnabled = !!cap.isLoggingEnabled;
	return cap;
};
var initCapacitorGlobal = (win) => win.Capacitor = createCapacitor(win);
var Capacitor = /*#__PURE__*/ initCapacitorGlobal(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
var registerPlugin = Capacitor.registerPlugin;
/**
* Base class web plugins should extend.
*/
var WebPlugin = class {
	constructor() {
		this.listeners = {};
		this.retainedEventArguments = {};
		this.windowListeners = {};
	}
	addListener(eventName, listenerFunc) {
		let firstListener = false;
		if (!this.listeners[eventName]) {
			this.listeners[eventName] = [];
			firstListener = true;
		}
		this.listeners[eventName].push(listenerFunc);
		const windowListener = this.windowListeners[eventName];
		if (windowListener && !windowListener.registered) this.addWindowListener(windowListener);
		if (firstListener) this.sendRetainedArgumentsForEvent(eventName);
		const remove = async () => this.removeListener(eventName, listenerFunc);
		return Promise.resolve({ remove });
	}
	async removeAllListeners() {
		this.listeners = {};
		for (const listener in this.windowListeners) this.removeWindowListener(this.windowListeners[listener]);
		this.windowListeners = {};
	}
	notifyListeners(eventName, data, retainUntilConsumed) {
		const listeners = this.listeners[eventName];
		if (!listeners) {
			if (retainUntilConsumed) {
				let args = this.retainedEventArguments[eventName];
				if (!args) args = [];
				args.push(data);
				this.retainedEventArguments[eventName] = args;
			}
			return;
		}
		listeners.forEach((listener) => listener(data));
	}
	hasListeners(eventName) {
		var _a;
		return !!((_a = this.listeners[eventName]) === null || _a === void 0 ? void 0 : _a.length);
	}
	registerWindowListener(windowEventName, pluginEventName) {
		this.windowListeners[pluginEventName] = {
			registered: false,
			windowEventName,
			pluginEventName,
			handler: (event) => {
				this.notifyListeners(pluginEventName, event);
			}
		};
	}
	unimplemented(msg = "not implemented") {
		return new Capacitor.Exception(msg, ExceptionCode.Unimplemented);
	}
	unavailable(msg = "not available") {
		return new Capacitor.Exception(msg, ExceptionCode.Unavailable);
	}
	async removeListener(eventName, listenerFunc) {
		const listeners = this.listeners[eventName];
		if (!listeners) return;
		const index = listeners.indexOf(listenerFunc);
		if (index !== -1) this.listeners[eventName].splice(index, 1);
		if (!this.listeners[eventName].length) this.removeWindowListener(this.windowListeners[eventName]);
	}
	addWindowListener(handle) {
		window.addEventListener(handle.windowEventName, handle.handler);
		handle.registered = true;
	}
	removeWindowListener(handle) {
		if (!handle) return;
		window.removeEventListener(handle.windowEventName, handle.handler);
		handle.registered = false;
	}
	sendRetainedArgumentsForEvent(eventName) {
		const args = this.retainedEventArguments[eventName];
		if (!args) return;
		delete this.retainedEventArguments[eventName];
		args.forEach((arg) => {
			this.notifyListeners(eventName, arg);
		});
	}
};
/******** END WEB VIEW PLUGIN ********/
/******** COOKIES PLUGIN ********/
/**
* Safely web encode a string value (inspired by js-cookie)
* @param str The string value to encode
*/
var encode = (str) => encodeURIComponent(str).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
/**
* Safely web decode a string value (inspired by js-cookie)
* @param str The string value to decode
*/
var decode = (str) => str.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
var CapacitorCookiesPluginWeb = class extends WebPlugin {
	async getCookies() {
		const cookies = document.cookie;
		const cookieMap = {};
		cookies.split(";").forEach((cookie) => {
			if (cookie.length <= 0) return;
			let [key, value] = cookie.replace(/=/, "CAP_COOKIE").split("CAP_COOKIE");
			key = decode(key).trim();
			value = decode(value).trim();
			cookieMap[key] = value;
		});
		return cookieMap;
	}
	async setCookie(options) {
		try {
			const encodedKey = encode(options.key);
			const encodedValue = encode(options.value);
			const expires = options.expires ? `; expires=${options.expires.replace("expires=", "")}` : "";
			const path = (options.path || "/").replace("path=", "");
			const domain = options.url != null && options.url.length > 0 ? `domain=${options.url}` : "";
			document.cookie = `${encodedKey}=${encodedValue || ""}${expires}; path=${path}; ${domain};`;
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async deleteCookie(options) {
		try {
			document.cookie = `${options.key}=; Max-Age=0`;
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async clearCookies() {
		try {
			const cookies = document.cookie.split(";") || [];
			for (const cookie of cookies) document.cookie = cookie.replace(/^ +/, "").replace(/=.*/, `=;expires=${(/* @__PURE__ */ new Date()).toUTCString()};path=/`);
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async clearAllCookies() {
		try {
			await this.clearCookies();
		} catch (error) {
			return Promise.reject(error);
		}
	}
};
registerPlugin("CapacitorCookies", { web: () => new CapacitorCookiesPluginWeb() });
/**
* Read in a Blob value and return it as a base64 string
* @param blob The blob value to convert to a base64 string
*/
var readBlobAsBase64 = async (blob) => new Promise((resolve, reject) => {
	const reader = new FileReader();
	reader.onload = () => {
		const base64String = reader.result;
		resolve(base64String.indexOf(",") >= 0 ? base64String.split(",")[1] : base64String);
	};
	reader.onerror = (error) => reject(error);
	reader.readAsDataURL(blob);
});
/**
* Normalize an HttpHeaders map by lowercasing all of the values
* @param headers The HttpHeaders object to normalize
*/
var normalizeHttpHeaders = (headers = {}) => {
	const originalKeys = Object.keys(headers);
	return Object.keys(headers).map((k) => k.toLocaleLowerCase()).reduce((acc, key, index) => {
		acc[key] = headers[originalKeys[index]];
		return acc;
	}, {});
};
/**
* Builds a string of url parameters that
* @param params A map of url parameters
* @param shouldEncode true if you should encodeURIComponent() the values (true by default)
*/
var buildUrlParams = (params, shouldEncode = true) => {
	if (!params) return null;
	return Object.entries(params).reduce((accumulator, entry) => {
		const [key, value] = entry;
		let encodedValue;
		let item;
		if (Array.isArray(value)) {
			item = "";
			value.forEach((str) => {
				encodedValue = shouldEncode ? encodeURIComponent(str) : str;
				item += `${key}=${encodedValue}&`;
			});
			item.slice(0, -1);
		} else {
			encodedValue = shouldEncode ? encodeURIComponent(value) : value;
			item = `${key}=${encodedValue}`;
		}
		return `${accumulator}&${item}`;
	}, "").substr(1);
};
/**
* Build the RequestInit object based on the options passed into the initial request
* @param options The Http plugin options
* @param extra Any extra RequestInit values
*/
var buildRequestInit = (options, extra = {}) => {
	const output = Object.assign({
		method: options.method || "GET",
		headers: options.headers
	}, extra);
	const type = normalizeHttpHeaders(options.headers)["content-type"] || "";
	if (typeof options.data === "string") output.body = options.data;
	else if (type.includes("application/x-www-form-urlencoded")) {
		const params = new URLSearchParams();
		for (const [key, value] of Object.entries(options.data || {})) params.set(key, value);
		output.body = params.toString();
	} else if (type.includes("multipart/form-data") || options.data instanceof FormData) {
		const form = new FormData();
		if (options.data instanceof FormData) options.data.forEach((value, key) => {
			form.append(key, value);
		});
		else for (const key of Object.keys(options.data)) form.append(key, options.data[key]);
		output.body = form;
		const headers = new Headers(output.headers);
		headers.delete("content-type");
		output.headers = headers;
	} else if (type.includes("application/json") || typeof options.data === "object") output.body = JSON.stringify(options.data);
	return output;
};
var CapacitorHttpPluginWeb = class extends WebPlugin {
	/**
	* Perform an Http request given a set of options
	* @param options Options to build the HTTP request
	*/
	async request(options) {
		const requestInit = buildRequestInit(options, options.webFetchExtra);
		const urlParams = buildUrlParams(options.params, options.shouldEncodeUrlParams);
		const url = urlParams ? `${options.url}?${urlParams}` : options.url;
		const response = await fetch(url, requestInit);
		const contentType = response.headers.get("content-type") || "";
		let { responseType = "text" } = response.ok ? options : {};
		if (contentType.includes("application/json")) responseType = "json";
		let data;
		let blob;
		switch (responseType) {
			case "arraybuffer":
			case "blob":
				blob = await response.blob();
				data = await readBlobAsBase64(blob);
				break;
			case "json":
				data = await response.json();
				break;
			default: data = await response.text();
		}
		const headers = {};
		response.headers.forEach((value, key) => {
			headers[key] = value;
		});
		return {
			data,
			headers,
			status: response.status,
			url: response.url
		};
	}
	/**
	* Perform an Http GET request given a set of options
	* @param options Options to build the HTTP request
	*/
	async get(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "GET" }));
	}
	/**
	* Perform an Http POST request given a set of options
	* @param options Options to build the HTTP request
	*/
	async post(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "POST" }));
	}
	/**
	* Perform an Http PUT request given a set of options
	* @param options Options to build the HTTP request
	*/
	async put(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "PUT" }));
	}
	/**
	* Perform an Http PATCH request given a set of options
	* @param options Options to build the HTTP request
	*/
	async patch(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "PATCH" }));
	}
	/**
	* Perform an Http DELETE request given a set of options
	* @param options Options to build the HTTP request
	*/
	async delete(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "DELETE" }));
	}
};
registerPlugin("CapacitorHttp", { web: () => new CapacitorHttpPluginWeb() });
/******** END HTTP PLUGIN ********/
/******** SYSTEM BARS PLUGIN ********/
/**
* Available status bar styles.
*/
var SystemBarsStyle;
(function(SystemBarsStyle) {
	/**
	* Light system bar content on a dark background.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Dark"] = "DARK";
	/**
	* For dark system bar content on a light background.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Light"] = "LIGHT";
	/**
	* The style is based on the device appearance or the underlying content.
	* If the device is using Dark mode, the system bars content will be light.
	* If the device is using Light mode, the system bars content will be dark.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Default"] = "DEFAULT";
})(SystemBarsStyle || (SystemBarsStyle = {}));
/**
* Available system bar types.
*/
var SystemBarType;
(function(SystemBarType) {
	/**
	* The top status bar on both Android and iOS.
	*
	* @since 8.0.0
	*/
	SystemBarType["StatusBar"] = "StatusBar";
	/**
	* The navigation bar (or gesture bar on iOS) on both Android and iOS.
	*
	* @since 8.0.0
	*/
	SystemBarType["NavigationBar"] = "NavigationBar";
})(SystemBarType || (SystemBarType = {}));
var SystemBarsPluginWeb = class extends WebPlugin {
	async setStyle() {
		this.unavailable("not available for web");
	}
	async setAnimation() {
		this.unavailable("not available for web");
	}
	async show() {
		this.unavailable("not available for web");
	}
	async hide() {
		this.unavailable("not available for web");
	}
};
registerPlugin("SystemBars", { web: () => new SystemBarsPluginWeb() });
// node_modules/@capacitor/splash-screen/dist/esm/index.js
var SplashScreen = registerPlugin("SplashScreen", { web: () => __vitePreload(() => import("./web-BmMKVr7D.js").then((m) => new m.SplashScreenWeb()), []) });
// node_modules/@capacitor/status-bar/dist/esm/definitions.js
var Style;
(function(Style) {
	/**
	* Light text for dark backgrounds.
	*
	* @since 1.0.0
	*/
	Style["Dark"] = "DARK";
	/**
	* Dark text for light backgrounds.
	*
	* @since 1.0.0
	*/
	Style["Light"] = "LIGHT";
	/**
	* The style is based on the device appearance.
	* If the device is using Dark mode, the statusbar text will be light.
	* If the device is using Light mode, the statusbar text will be dark.
	*
	* @since 1.0.0
	*/
	Style["Default"] = "DEFAULT";
})(Style || (Style = {}));
var Animation;
(function(Animation) {
	/**
	* No animation during show/hide.
	*
	* @since 1.0.0
	*/
	Animation["None"] = "NONE";
	/**
	* Slide animation during show/hide.
	* It doesn't work on iOS 15+.
	*
	* @deprecated Use Animation.Fade or Animation.None instead.
	*
	* @since 1.0.0
	*/
	Animation["Slide"] = "SLIDE";
	/**
	* Fade animation during show/hide.
	*
	* @since 1.0.0
	*/
	Animation["Fade"] = "FADE";
})(Animation || (Animation = {}));
// node_modules/@capacitor/status-bar/dist/esm/index.js
var StatusBar = registerPlugin("StatusBar");
// src/lib/firebase-auth-errors.ts
function getFirebaseAuthErrorCode(err) {
	if (typeof err === "object" && err !== null && "code" in err) return String(err.code ?? "").trim();
	return "";
}
function formatFirebaseAuthError(err, contextLabel = "Firebase Auth") {
	const code = getFirebaseAuthErrorCode(err);
	const rawMessage = err instanceof Error ? err.message : String(err ?? "");
	const lowerMsg = rawMessage.toLowerCase();
	const currentHost = typeof window !== "undefined" && window.location?.hostname ? window.location.hostname : "btmfood.com.br";
	const projectId = app.options.projectId || "btm21-a163c";
	console.error(`[BTMFood ${contextLabel}] Erro real do Firebase:`, {
		code: code || "(sem código)",
		message: rawMessage,
		host: currentHost,
		origin: typeof window !== "undefined" ? window.location.origin : "ssr",
		projectId,
		authDomain: app.options.authDomain || "",
		hasApiKey: Boolean(app.options.apiKey && String(app.options.apiKey).trim()),
		rawError: err
	});
	if (code === "auth/api-key-not-valid" || code === "auth/invalid-api-key" || code.includes("api-key-not-valid") || lowerMsg.includes("api-key-not-valid") || lowerMsg.includes("api_key_invalid") || !app.options.apiKey || !String(app.options.apiKey).trim()) return `Erro no Firebase: FIREBASE_API_KEY inválida ou ausente (${code || "auth/api-key-not-valid"}). Verifique a Secret FIREBASE_API_KEY do projeto ${projectId}.`;
	if (code === "auth/unauthorized-domain" || code === "auth/unauthorized-continue-uri" || lowerMsg.includes("unauthorized-domain") || lowerMsg.includes("unauthorized_domain") || lowerMsg.includes("domain not whitelisted")) return `Erro no Firebase: domínio não autorizado (${code || "auth/unauthorized-domain"}). Adicione btmfood.com.br (e ${currentHost}) em Firebase Console → Authentication → Settings → Domínios autorizados.`;
	if (code === "auth/invalid-email" || code === "auth/missing-email") return `Erro no Firebase: e-mail inválido (${code}). Confira se o endereço de e-mail foi digitado corretamente.`;
	if (code === "auth/too-many-requests") return `Erro no Firebase: muitas tentativas de envio seguidas (${code}). Aguarde alguns minutos e tente reenviar o link.`;
	if (code === "auth/operation-not-allowed") return `Erro no Firebase: método de autenticação/verificação desativado no projeto ${projectId} (${code}). Ative "E-mail/senha" em Firebase Console → Authentication → Sign-in method.`;
	if (code === "auth/user-disabled") return `Esta conta foi desativada no Firebase (${code}).`;
	if (code === "auth/user-not-found") return "Esse e-mail não tem conta.";
	if (code === "auth/wrong-password" || code === "auth/invalid-credential") return "E-mail ou senha incorretos";
	if (code === "auth/email-already-in-use") return "Este e-mail já está cadastrado. Faça login ou clique em Esqueci minha senha.";
	if (code === "auth/weak-password") return "A senha deve ter no mínimo 6 caracteres (recomendado 8 caracteres com letras e números).";
	if (code === "auth/network-request-failed") return `Erro de rede ao conectar no Firebase Authentication (${code}). Verifique sua internet (Wi-Fi/4G) ou desative bloqueadores/VPN.`;
	if (code === "auth/popup-closed-by-user") return "Login com Google cancelado antes da conclusão.";
	if (code === "auth/cancelled-popup-request") return "Uma janela de login com Google já está aberta. Conclua ou feche a janela.";
	if (code === "auth/popup-blocked") return "O navegador bloqueou a janela do Google. Permita pop-ups para este site.";
	if (code === "auth/account-exists-with-different-credential") return "Este e-mail já está cadastrado com outro método de entrada. Entre com seu e-mail e senha.";
	if (code === "auth/invalid-action-code") return `Link de confirmação inválido ou já utilizado (${code}). Clique em "Reenviar link de verificação".`;
	if (code === "auth/expired-action-code") return `Link de confirmação expirado (${code}). Clique em "Reenviar link de verificação".`;
	if (code === "auth/user-token-expired" || code === "auth/requires-recent-login") return `Sessão expirada no Firebase (${code}). Faça login novamente para enviar o link de verificação.`;
	if (code) return `Erro do Firebase Authentication (${code}): ${rawMessage || "falha na operação."}`;
	return rawMessage || "Falha no Firebase Authentication (verifique o console do navegador para detalhes).";
}
async function sendFirebaseEmailVerificationLink(fbUser) {
	const email = (fbUser.email || "").trim().toLowerCase();
	if (!email || !email.includes("@")) {
		const error = "Erro no Firebase: e-mail inválido (auth/invalid-email). Informe um e-mail válido para receber o link.";
		console.error("[BTMFood sendEmailVerification] E-mail inválido no usuário Firebase:", {
			uid: fbUser.uid,
			email: fbUser.email
		});
		return {
			ok: false,
			code: "auth/invalid-email",
			error
		};
	}
	if (!app.options.apiKey || !String(app.options.apiKey).trim()) return {
		ok: false,
		code: "auth/api-key-not-valid",
		error: formatFirebaseAuthError({
			code: "auth/api-key-not-valid",
			message: "FIREBASE_API_KEY vazia ou não configurada."
		}, "sendEmailVerification")
	};
	try {
		auth.languageCode = "pt-BR";
		await sendEmailVerification(fbUser);
		console.info("[BTMFood sendEmailVerification] Link de verificação enviado pelo Firebase para:", email);
		return { ok: true };
	} catch (err) {
		return {
			ok: false,
			code: getFirebaseAuthErrorCode(err) || "firebase/unknown",
			error: formatFirebaseAuthError(err, "sendEmailVerification")
		};
	}
}
// node_modules/@capacitor/app/dist/esm/index.js
var App$1 = registerPlugin("App", { web: () => __vitePreload(() => import("./web-BvFzfenr.js").then((m) => new m.AppWeb()), []) });
// node_modules/@capacitor/browser/dist/esm/index.js
var Browser = registerPlugin("Browser", { web: () => __vitePreload(() => import("./web-ez4qW12e.js").then((m) => new m.BrowserWeb()), []) });
var NATIVE_AUTH_CALLBACK_URL = `com.btmfood.cliente://auth-callback`;
var PUBLIC_BRIDGE_ORIGIN = "https://btmfood.com.br";
var BRIDGE_QUERY_FLAG = "native_google_auth";
var BRIDGE_SESSION_STARTED_KEY = "btm_native_google_auth_started";
var BRIDGE_SESSION_FLAG_KEY = "btm_native_google_auth";
function isNativeGoogleAuthBridgePage() {
	if (typeof window === "undefined" || Capacitor.isNativePlatform()) return false;
	return new URLSearchParams(window.location.search).get(BRIDGE_QUERY_FLAG) === "1";
}
function buildNativeGoogleCallbackUrl(params) {
	const hash = new URLSearchParams();
	if (params.idToken) hash.set("idToken", params.idToken);
	if (params.accessToken) hash.set("accessToken", params.accessToken);
	if (params.cancelled) hash.set("cancelled", "1");
	if (params.error) hash.set("error", params.error);
	if (params.portal) hash.set("portal", params.portal);
	return `${NATIVE_AUTH_CALLBACK_URL}#${hash.toString()}`;
}
function parseCallbackParams(rawUrl) {
	try {
		const parsed = new URL(rawUrl);
		if (parsed.hash && parsed.hash.length > 1) return new URLSearchParams(parsed.hash.slice(1));
		return parsed.searchParams;
	} catch {
		const hashIdx = rawUrl.indexOf("#");
		if (hashIdx >= 0) return new URLSearchParams(rawUrl.slice(hashIdx + 1));
		const qIdx = rawUrl.indexOf("?");
		if (qIdx >= 0) return new URLSearchParams(rawUrl.slice(qIdx + 1));
		return new URLSearchParams();
	}
}
async function authenticateGoogleViaCustomTab(portal) {
	const bridgeUrl = `${PUBLIC_BRIDGE_ORIGIN}/?${BRIDGE_QUERY_FLAG}=1&portal=${encodeURIComponent(portal)}&ts=${Date.now()}`;
	return new Promise((resolve, reject) => {
		let settled = false;
		let finishFallbackTimer = null;
		let urlListener = null;
		let browserListener = null;
		const cleanup = () => {
			if (finishFallbackTimer !== null) {
				window.clearTimeout(finishFallbackTimer);
				finishFallbackTimer = null;
			}
			urlListener?.remove().catch(() => {});
			browserListener?.remove().catch(() => {});
			urlListener = null;
			browserListener = null;
		};
		const fail = (err) => {
			if (settled) return;
			settled = true;
			cleanup();
			Browser.close().catch(() => {});
			reject(err);
		};
		const succeed = (tokens) => {
			if (settled) return;
			settled = true;
			cleanup();
			Browser.close().catch(() => {});
			resolve(tokens);
		};
		(async () => {
			try {
				urlListener = await App$1.addListener("appUrlOpen", ({ url }) => {
					if (!url || !url.startsWith("com.btmfood.cliente://auth-callback")) return;
					const params = parseCallbackParams(url);
					if (params.get("cancelled") === "1") {
						fail({ code: "auth/popup-closed-by-user" });
						return;
					}
					const errMsg = params.get("error");
					if (errMsg) {
						fail(new Error(errMsg));
						return;
					}
					const idToken = params.get("idToken");
					const accessToken = params.get("accessToken") || void 0;
					if (!idToken && !accessToken) {
						fail(/* @__PURE__ */ new Error("Não foi possível validar sua conta Google. Tente novamente."));
						return;
					}
					succeed({
						idToken,
						accessToken
					});
				});
				browserListener = await Browser.addListener("browserFinished", () => {
					finishFallbackTimer = window.setTimeout(() => {
						fail({ code: "auth/popup-closed-by-user" });
					}, 900);
				});
				await Browser.open({
					url: bridgeUrl,
					presentationStyle: "popover",
					toolbarColor: "#FF6A00"
				});
			} catch (openErr) {
				fail(openErr);
			}
		})();
	});
}
async function startCustomTabGoogleRedirect() {
	try {
		window.sessionStorage.setItem(BRIDGE_SESSION_FLAG_KEY, "1");
		window.sessionStorage.setItem(BRIDGE_SESSION_STARTED_KEY, "1");
	} catch {}
	const provider = new GoogleAuthProvider();
	provider.addScope("email");
	provider.addScope("profile");
	provider.setCustomParameters({ prompt: "select_account" });
	await signInWithRedirect(auth, provider);
}
async function processCustomTabGoogleRedirectResult() {
	const portal = new URLSearchParams(window.location.search).get("portal") || "CLIENTE";
	try {
		window.sessionStorage.setItem(BRIDGE_SESSION_FLAG_KEY, "1");
	} catch {}
	try {
		const redirectResult = await getRedirectResult(auth);
		if (redirectResult) {
			const oauthCred = GoogleAuthProvider.credentialFromResult(redirectResult);
			const idToken = oauthCred?.idToken ?? null;
			const accessToken = oauthCred?.accessToken ?? null;
			try {
				window.sessionStorage.removeItem(BRIDGE_SESSION_STARTED_KEY);
				window.sessionStorage.removeItem(BRIDGE_SESSION_FLAG_KEY);
			} catch {}
			await signOut(auth).catch(() => {});
			if (idToken || accessToken) {
				const callbackUrl = buildNativeGoogleCallbackUrl({
					idToken,
					accessToken,
					portal
				});
				window.location.replace(callbackUrl);
				return {
					status: "redirected_to_app",
					callbackUrl
				};
			}
			const errorCallbackUrl = buildNativeGoogleCallbackUrl({
				error: "Não foi possível validar sua conta Google. Tente novamente.",
				portal
			});
			window.location.replace(errorCallbackUrl);
			return {
				status: "error",
				message: "Não foi possível obter as credenciais do Google.",
				callbackUrl: errorCallbackUrl
			};
		}
		if (!(() => {
			try {
				return window.sessionStorage.getItem(BRIDGE_SESSION_STARTED_KEY) === "1";
			} catch {
				return false;
			}
		})()) {
			await startCustomTabGoogleRedirect();
			return { status: "redirected_to_app" };
		}
		return { status: "needs_login" };
	} catch (err) {
		try {
			window.sessionStorage.removeItem(BRIDGE_SESSION_STARTED_KEY);
		} catch {}
		return {
			status: "error",
			message: err instanceof Error && err.message ? err.message : "Não foi possível concluir o login com Google."
		};
	}
}
// src/lib/firestore-adm.ts
/**
* Verifica no Firestore (APENAS após o login autenticado) se já existe algum ADM cadastrado.
* Retorna `true` se já existir ADM ou se o usuário ainda não estiver autenticado (fail-closed: esconde o botão).
*/
async function checkHasAdmInFirestore() {
	if (!auth.currentUser) return true;
	try {
		const configSnap = await getDoc(doc(db, "settings", "config"));
		if (configSnap.exists()) {
			const cfg = configSnap.data();
			if (cfg?.admExists === true || typeof cfg?.adminEmail === "string" && cfg.adminEmail.trim().length > 0 || typeof cfg?.firstAdmUid === "string" && cfg.firstAdmUid.trim().length > 0) return true;
		}
	} catch (err) {
		console.warn("Firestore ADM check (settings/config) warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.GET, "settings/config")));
		return true;
	}
	try {
		if ((await getDocs(query(collection(db, "admins"), limit(5)))).docs.some((d) => {
			if (d.id === "_init") return false;
			return d.data()?._initialized !== true;
		})) return true;
	} catch (err) {
		console.warn("Firestore ADM check (admins) warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, "admins")));
		return true;
	}
	return false;
}
/**
* Registra o ADM no Firestore (`admins/{uid}` e `settings/config`) para garantir
* que o botão "Criar Primeiro ADM" permaneça oculto sempre que já existir um ADM.
*/
async function registerAdmInFirestore(params) {
	if (!auth.currentUser || !params.uid) return;
	const cleanEmail = params.email.trim().toLowerCase();
	const cleanNome = (params.nome || "Administrador BTMFood").trim();
	await Promise.allSettled([setDoc(doc(db, "admins", params.uid), {
		uid: params.uid,
		email: cleanEmail,
		nome: cleanNome,
		role: "ADM",
		updatedAt: serverTimestamp()
	}, { merge: true }), setDoc(doc(db, "settings", "config"), {
		admExists: true,
		adminEmail: cleanEmail,
		firstAdmUid: params.uid,
		updatedAt: serverTimestamp()
	}, { merge: true })]);
}
var OWNER_MASTER_ADM_EMAIL = "beto.maced@gmail.com";
/**
* Verifica se o usuário autenticado é um ADM cadastrado no Firestore (ou o ADM master).
* Nunca cria documento novo; serve para impedir que contas de Cliente/Loja/Entregador entrem no ADM.
*/
async function isRegisteredAdmInFirestore(uid, email) {
	const cleanEmail = String(email || "").trim().toLowerCase();
	if (!cleanEmail) return false;
	if (cleanEmail === OWNER_MASTER_ADM_EMAIL) return true;
	if (!auth.currentUser || !uid) return false;
	try {
		const directSnap = await getDoc(doc(db, "admins", uid));
		if (directSnap.exists()) {
			if (directSnap.data()?._initialized !== true) return true;
		}
	} catch {}
	try {
		const configSnap = await getDoc(doc(db, "settings", "config"));
		if (configSnap.exists()) {
			const cfg = configSnap.data();
			const cfgEmail = String(cfg?.adminEmail || "").trim().toLowerCase();
			if (cfgEmail && cfgEmail === cleanEmail || typeof cfg?.firstAdmUid === "string" && cfg.firstAdmUid === uid) return true;
		}
	} catch {}
	try {
		const adminsSnap = await getDocs(query(collection(db, "admins"), limit(50)));
		for (const d of adminsSnap.docs) {
			if (d.id === "_init") continue;
			const data = d.data();
			if (data?._initialized === true) continue;
			if (String(data?.email || "").trim().toLowerCase() === cleanEmail) return true;
		}
	} catch {}
	return false;
}
// src/lib/firestore-password-history.ts
var PASSWORD_REUSED_ERROR = "Essa senha já foi usada, escolha uma senha diferente das 2 últimas.";
var LEGACY_FAILED_ATTEMPTS_KEY_V2 = "btmfood_failed_pwd_attempts_v2";
var LEGACY_FORCED_RESET_KEY_V2 = "btmfood_forced_pwd_reset_v2";
var FAILED_ATTEMPTS_KEY = "btmfood_failed_pwd_attempts_v3";
var FORCED_RESET_KEY = "btmfood_forced_pwd_reset_v3";
var LOCAL_HASH_MIRROR_KEY = "btmfood_pwd_hash_mirror_v2";
function purgeLegacyV2Locks() {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(LEGACY_FAILED_ATTEMPTS_KEY_V2);
		window.localStorage.removeItem(LEGACY_FORCED_RESET_KEY_V2);
	} catch {}
}
function normalizeEmail$1(email) {
	return String(email || "").trim().toLowerCase();
}
function readJsonMap(key) {
	if (typeof window === "undefined") return {};
	try {
		const raw = window.localStorage.getItem(key);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function writeJsonMap(key, map) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(key, JSON.stringify(map));
	} catch {}
}
function fallbackShaLikeHex(input) {
	let h1 = 3735928559 ^ input.length;
	let h2 = 1103547991 ^ input.length;
	for (let i = 0; i < input.length; i++) {
		const ch = input.charCodeAt(i);
		h1 = Math.imul(h1 ^ ch, 2654435761);
		h2 = Math.imul(h2 ^ ch, 1597334677);
	}
	h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507) ^ Math.imul(h2 ^ h2 >>> 13, 3266489909);
	h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507) ^ Math.imul(h1 ^ h1 >>> 13, 3266489909);
	return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
}
async function sha256Hex(input) {
	try {
		if (typeof crypto !== "undefined" && crypto.subtle && typeof TextEncoder !== "undefined") {
			const encoded = new TextEncoder().encode(input);
			const digest = await crypto.subtle.digest("SHA-256", encoded);
			return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
		}
	} catch {}
	return fallbackShaLikeHex(input);
}
/**
* Gera o hash SHA-256 determinístico da senha associado ao e-mail do usuário.
* Nunca armazena a senha em texto puro.
*/
async function hashPasswordForHistory(email, password) {
	return sha256Hex(`btmfood-pwd-history-v1::${normalizeEmail$1(email)}::${password}`);
}
async function getEmailMirrorKey(email) {
	return sha256Hex(`btmfood-email-key-v1::${normalizeEmail$1(email)}`);
}
async function readLocalRecentPasswordHashes(email) {
	const cleanEmail = normalizeEmail$1(email);
	if (!cleanEmail) return [];
	const key = await getEmailMirrorKey(cleanEmail);
	const list = readJsonMap(LOCAL_HASH_MIRROR_KEY)[key];
	return Array.isArray(list) ? list.slice(0, 2) : [];
}
async function writeLocalRecentPasswordHashes(email, hashes) {
	const cleanEmail = normalizeEmail$1(email);
	if (!cleanEmail) return;
	const key = await getEmailMirrorKey(cleanEmail);
	const map = readJsonMap(LOCAL_HASH_MIRROR_KEY);
	const deduped = [];
	for (const h of hashes) {
		if (typeof h === "string" && h && !deduped.includes(h)) deduped.push(h);
		if (deduped.length >= 2) break;
	}
	map[key] = deduped;
	writeJsonMap(LOCAL_HASH_MIRROR_KEY, map);
}
function markForcedResetEmailSent(email) {
	purgeLegacyV2Locks();
	const cleanEmail = normalizeEmail$1(email);
	if (!cleanEmail) return;
	const map = readJsonMap(FORCED_RESET_KEY);
	const existing = map[cleanEmail];
	if (existing && existing.locked) {
		map[cleanEmail] = {
			...existing,
			resetEmailSent: true
		};
		writeJsonMap(FORCED_RESET_KEY, map);
	}
}
function clearForcedPasswordResetState(email) {
	purgeLegacyV2Locks();
	const cleanEmail = normalizeEmail$1(email);
	if (!cleanEmail) return;
	const map = readJsonMap(FORCED_RESET_KEY);
	if (cleanEmail in map) {
		delete map[cleanEmail];
		writeJsonMap(FORCED_RESET_KEY, map);
	}
	clearFailedAttemptsForEmail(cleanEmail);
}
function clearFailedAttemptsForEmail(email) {
	const cleanEmail = normalizeEmail$1(email);
	if (!cleanEmail) return;
	const map = readJsonMap(FAILED_ATTEMPTS_KEY);
	if (cleanEmail in map) {
		delete map[cleanEmail];
		writeJsonMap(FAILED_ATTEMPTS_KEY, map);
	}
}
var ACCOUNT_LOCKOUT_DURATION_MS = 3e5;
var ADM_ACCOUNT_LOCKOUT_DURATION_MS = 9e5;
var ACCOUNT_LOCKOUT_STORAGE_KEY = "btmfood_login_lockout_v4";
var ADM_GLOBAL_LOCKOUT_KEY = "ADM:__global__";
var ATTEMPT_WINDOW_MS = 9e5;
function getAccountLockoutDurationMs(portal) {
	return portal === "ADM" ? ADM_ACCOUNT_LOCKOUT_DURATION_MS : ACCOUNT_LOCKOUT_DURATION_MS;
}
function getAccountLockoutMinutes(portal) {
	return Math.round(getAccountLockoutDurationMs(portal) / 6e4);
}
function buildLockoutStorageKey(portal, email) {
	return `${portal}:${normalizeEmail$1(email)}`;
}
async function buildRemoteLockoutDocId(portal, email) {
	return `login_lockout_${(await sha256Hex(`btmfood-lockout-v1::${portal}::${normalizeEmail$1(email)}`)).slice(0, 32)}`;
}
function formatLockoutCountdown(remainingMs) {
	const totalSeconds = Math.max(0, Math.ceil(remainingMs / 1e3));
	const minutes = Math.floor(totalSeconds / 60);
	const seconds = totalSeconds % 60;
	return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
function evaluateSingleLockoutKey(map, key, nowMs) {
	const entry = map[key];
	if (!entry || typeof entry !== "object") return {
		status: {
			locked: false,
			attempts: 0,
			remainingAttempts: 3,
			lockedUntil: 0,
			remainingMs: 0
		},
		dirty: false
	};
	const lockedUntil = Number(entry.lockedUntil) || 0;
	const updatedAt = Number(entry.updatedAt) || 0;
	const attempts = Number(entry.attempts) || 0;
	if (lockedUntil > 0 && lockedUntil <= nowMs) {
		delete map[key];
		return {
			status: {
				locked: false,
				attempts: 0,
				remainingAttempts: 3,
				lockedUntil: 0,
				remainingMs: 0
			},
			dirty: true
		};
	}
	if (lockedUntil > nowMs) return {
		status: {
			locked: true,
			attempts: 3,
			remainingAttempts: 0,
			lockedUntil,
			remainingMs: lockedUntil - nowMs
		},
		dirty: false
	};
	if (updatedAt > 0 && nowMs - updatedAt > ATTEMPT_WINDOW_MS) {
		delete map[key];
		return {
			status: {
				locked: false,
				attempts: 0,
				remainingAttempts: 3,
				lockedUntil: 0,
				remainingMs: 0
			},
			dirty: true
		};
	}
	return {
		status: {
			locked: false,
			attempts,
			remainingAttempts: Math.max(0, 3 - attempts),
			lockedUntil: 0,
			remainingMs: 0
		},
		dirty: false
	};
}
function getAccountLockoutStatus(portal, email, nowMs = Date.now()) {
	const cleanEmail = normalizeEmail$1(email);
	const map = readJsonMap(ACCOUNT_LOCKOUT_STORAGE_KEY);
	const keysToCheck = [];
	if (cleanEmail) keysToCheck.push(buildLockoutStorageKey(portal, cleanEmail));
	if (portal === "ADM") keysToCheck.push(ADM_GLOBAL_LOCKOUT_KEY);
	if (keysToCheck.length === 0) return {
		locked: false,
		attempts: 0,
		remainingAttempts: 3,
		lockedUntil: 0,
		remainingMs: 0
	};
	let dirty = false;
	let bestLocked = null;
	let maxAttempts = 0;
	for (const key of keysToCheck) {
		const res = evaluateSingleLockoutKey(map, key, nowMs);
		if (res.dirty) dirty = true;
		if (res.status.locked) {
			if (!bestLocked || res.status.lockedUntil > bestLocked.lockedUntil) bestLocked = res.status;
		} else if (res.status.attempts > maxAttempts) maxAttempts = res.status.attempts;
	}
	if (dirty) writeJsonMap(ACCOUNT_LOCKOUT_STORAGE_KEY, map);
	if (bestLocked) return bestLocked;
	return {
		locked: false,
		attempts: maxAttempts,
		remainingAttempts: Math.max(0, 3 - maxAttempts),
		lockedUntil: 0,
		remainingMs: 0
	};
}
async function checkAccountLockoutWithRemote(portal, email) {
	const now = Date.now();
	const local = getAccountLockoutStatus(portal, email, now);
	if (local.locked) return local;
	const cleanEmail = normalizeEmail$1(email);
	if (!cleanEmail) return local;
	try {
		const docId = await buildRemoteLockoutDocId(portal, cleanEmail);
		const snap = await getDoc(doc(db, "configuracoes", docId));
		if (snap.exists()) {
			const data = snap.data();
			const remoteLockedUntil = Number(data?.lockedUntil) || 0;
			if (remoteLockedUntil > now) {
				const key = buildLockoutStorageKey(portal, cleanEmail);
				const map = readJsonMap(ACCOUNT_LOCKOUT_STORAGE_KEY);
				const lockRec = {
					attempts: 3,
					lockedUntil: remoteLockedUntil,
					updatedAt: Number(data?.updatedAt) || now
				};
				map[key] = lockRec;
				if (portal === "ADM") map[ADM_GLOBAL_LOCKOUT_KEY] = lockRec;
				writeJsonMap(ACCOUNT_LOCKOUT_STORAGE_KEY, map);
				return {
					locked: true,
					attempts: 3,
					remainingAttempts: 0,
					lockedUntil: remoteLockedUntil,
					remainingMs: remoteLockedUntil - now
				};
			}
		}
	} catch {}
	return local;
}
async function recordAccountPasswordFailure(portal, email) {
	const cleanEmail = normalizeEmail$1(email);
	const now = Date.now();
	if (!cleanEmail && portal !== "ADM") return {
		locked: false,
		attempts: 1,
		remainingAttempts: 2,
		lockedUntil: 0,
		remainingMs: 0
	};
	const current = getAccountLockoutStatus(portal, cleanEmail, now);
	if (current.locked) return current;
	const durationMs = getAccountLockoutDurationMs(portal);
	const nextAttempts = current.attempts + 1;
	const map = readJsonMap(ACCOUNT_LOCKOUT_STORAGE_KEY);
	const keysToWrite = [];
	if (cleanEmail) keysToWrite.push(buildLockoutStorageKey(portal, cleanEmail));
	if (portal === "ADM") keysToWrite.push(ADM_GLOBAL_LOCKOUT_KEY);
	if (nextAttempts >= 3) {
		const lockedUntil = now + durationMs;
		const lockRec = {
			attempts: 3,
			lockedUntil,
			updatedAt: now
		};
		for (const key of keysToWrite) map[key] = lockRec;
		writeJsonMap(ACCOUNT_LOCKOUT_STORAGE_KEY, map);
		if (cleanEmail) try {
			const docId = await buildRemoteLockoutDocId(portal, cleanEmail);
			await setDoc(doc(db, "configuracoes", docId), {
				attempts: 3,
				lockedUntil,
				updatedAt: now
			}, { merge: true });
		} catch {}
		return {
			locked: true,
			attempts: 3,
			remainingAttempts: 0,
			lockedUntil,
			remainingMs: durationMs
		};
	}
	const attemptRec = {
		attempts: nextAttempts,
		lockedUntil: 0,
		updatedAt: now
	};
	for (const key of keysToWrite) map[key] = attemptRec;
	writeJsonMap(ACCOUNT_LOCKOUT_STORAGE_KEY, map);
	return {
		locked: false,
		attempts: nextAttempts,
		remainingAttempts: Math.max(0, 3 - nextAttempts),
		lockedUntil: 0,
		remainingMs: 0
	};
}
async function clearAccountLockout(portal, email) {
	const cleanEmail = normalizeEmail$1(email);
	const map = readJsonMap(ACCOUNT_LOCKOUT_STORAGE_KEY);
	let changed = false;
	if (cleanEmail) {
		const key = buildLockoutStorageKey(portal, cleanEmail);
		if (key in map) {
			delete map[key];
			changed = true;
		}
	}
	if (portal === "ADM" && ADM_GLOBAL_LOCKOUT_KEY in map) {
		delete map[ADM_GLOBAL_LOCKOUT_KEY];
		changed = true;
	}
	if (changed) writeJsonMap(ACCOUNT_LOCKOUT_STORAGE_KEY, map);
	if (cleanEmail) try {
		const docId = await buildRemoteLockoutDocId(portal, cleanEmail);
		await deleteDoc(doc(db, "configuracoes", docId));
	} catch {}
}
async function clearAccountLockoutAllPortals(email) {
	await Promise.allSettled([
		"CLIENTE",
		"LOJA",
		"ENTREGADOR",
		"ADM"
	].map((portal) => clearAccountLockout(portal, email)));
}
/**
* Lê do Firestore os hashes das 2 últimas senhas em `users/{uid}/passwordHistory`.
*/
async function getRecentPasswordHashesFirestore(uid) {
	if (!uid || !auth.currentUser) return [];
	const path = `users/${uid}/passwordHistory`;
	try {
		const q = query(collection(db, "users", uid, "passwordHistory"), orderBy("createdAtMs", "desc"), limit(2));
		return (await getDocs(q)).docs.map((d) => String(d.data()?.hash || "")).filter((h) => h.length > 0);
	} catch (err) {
		console.warn("Firestore read passwordHistory warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, path)));
		return [];
	}
}
/**
* Verifica se o hash informado já está entre as 2 últimas senhas (Firestore + espelho local).
*/
async function isPasswordReusedInHistory(params) {
	const [firestoreHashes, localHashes] = await Promise.all([params.uid ? getRecentPasswordHashesFirestore(params.uid) : Promise.resolve([]), readLocalRecentPasswordHashes(params.email)]);
	const combined = Array.from(/* @__PURE__ */ new Set([...firestoreHashes, ...localHashes])).slice(0, 2);
	if (firestoreHashes.length > 0) await writeLocalRecentPasswordHashes(params.email, firestoreHashes);
	return combined.includes(params.passwordHash);
}
/**
* Salva o hash da senha atual em `users/{uid}/passwordHistory` mantendo apenas os 2 últimos hashes.
*/
async function savePasswordHashToFirestore(uid, email, passwordHash) {
	const cleanEmail = normalizeEmail$1(email);
	await writeLocalRecentPasswordHashes(cleanEmail, [passwordHash, ...(await readLocalRecentPasswordHashes(cleanEmail)).filter((h) => h !== passwordHash)].slice(0, 2));
	if (!uid || !auth.currentUser) return;
	const path = `users/${uid}/passwordHistory`;
	try {
		const colRef = collection(db, "users", uid, "passwordHistory");
		const existingSnap = await getDocs(query(colRef, orderBy("createdAtMs", "desc"), limit(10)));
		if ((existingSnap.docs.length > 0 ? String(existingSnap.docs[0].data()?.hash || "") : "") !== passwordHash) {
			await addDoc(colRef, {
				hash: passwordHash,
				createdAtMs: Date.now(),
				createdAt: serverTimestamp()
			});
			const refreshedSnap = await getDocs(query(colRef, orderBy("createdAtMs", "desc"), limit(10)));
			const staleDocs = refreshedSnap.docs.slice(2);
			if (staleDocs.length > 0) await Promise.allSettled(staleDocs.map((d) => deleteDoc(d.ref)));
			await writeLocalRecentPasswordHashes(cleanEmail, refreshedSnap.docs.slice(0, 2).map((d) => String(d.data()?.hash || "")).filter(Boolean));
		}
	} catch (err) {
		console.warn("Firestore write passwordHistory warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.WRITE, path)));
	}
}
async function setUserPasswordResetRequiredFirestore(uid, email, required, onlyIfExists = false) {
	if (!uid || !auth.currentUser) return;
	try {
		const userRef = doc(db, "users", uid);
		if (onlyIfExists) {
			if (!(await getDoc(userRef)).exists()) return;
		}
		await setDoc(userRef, {
			email: normalizeEmail$1(email),
			passwordResetRequired: required,
			updatedAt: serverTimestamp()
		}, { merge: true });
	} catch (err) {
		console.warn("Firestore write users/{uid} warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.WRITE, `users/${uid}`)));
	}
}
// src/lib/firestore-account-lookup.ts
var ACCOUNT_NOT_FOUND_FOR_RESET_MSG = "Esse e-mail não tem conta, faça seu cadastro";
var PASSWORD_RESET_LINK_SENT_MSG = "Link enviado para redefinir senha";
var LOCAL_REGISTERED_ACCOUNTS_KEY = "btmfood_registered_accounts_v1";
var suppressAutoSessionRestoreFlag = false;
function setSuppressAutoSessionRestore(suppressed) {
	suppressAutoSessionRestoreFlag = suppressed;
}
function isAutoSessionRestoreSuppressed() {
	return suppressAutoSessionRestoreFlag;
}
function normalizeEmail(email) {
	return String(email || "").trim().toLowerCase();
}
function fallbackHashHex(input) {
	let h1 = 3735928559 ^ input.length;
	let h2 = 1103547991 ^ input.length;
	for (let i = 0; i < input.length; i++) {
		const ch = input.charCodeAt(i);
		h1 = Math.imul(h1 ^ ch, 2654435761);
		h2 = Math.imul(h2 ^ ch, 1597334677);
	}
	h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507) ^ Math.imul(h2 ^ h2 >>> 13, 3266489909);
	h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507) ^ Math.imul(h1 ^ h1 >>> 13, 3266489909);
	return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
}
async function hashAccountEmailKey(email) {
	const input = `btmfood-account-email-v1::${normalizeEmail(email)}`;
	try {
		if (typeof crypto !== "undefined" && crypto.subtle && typeof TextEncoder !== "undefined") {
			const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
			return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
		}
	} catch {}
	return fallbackHashHex(input);
}
function readLocalRegisteredMap() {
	if (typeof window === "undefined") return {};
	try {
		const raw = window.localStorage.getItem(LOCAL_REGISTERED_ACCOUNTS_KEY);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function writeLocalRegisteredMap(map) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(LOCAL_REGISTERED_ACCOUNTS_KEY, JSON.stringify(map));
	} catch {}
}
/**
* Registra o e-mail no índice de contas cadastradas SOMENTE após cadastro concluído
* ou login autenticado com sucesso. NUNCA chamar em "Esqueci minha senha".
*/
async function recordRegisteredAccountEmail(email, portal) {
	const cleanEmail = normalizeEmail(email);
	if (!cleanEmail || !cleanEmail.includes("@")) return;
	const emailHash = await hashAccountEmailKey(cleanEmail);
	const localMap = readLocalRegisteredMap();
	localMap[emailHash] = {
		...localMap[emailHash] || {},
		[portal]: true
	};
	writeLocalRegisteredMap(localMap);
	if (!auth.currentUser) return;
	try {
		await setDoc(doc(db, "accountEmails", emailHash), {
			exists: true,
			portals: { [portal]: true },
			updatedAt: serverTimestamp()
		}, { merge: true });
	} catch (err) {
		console.warn("Firestore accountEmails index write warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.WRITE, `accountEmails/${emailHash}`)));
	}
}
async function queryCollectionHasEmail(collectionName, cleanEmail) {
	try {
		if (!(await getDocs(query(collection(db, collectionName), where("email", "==", cleanEmail), limit(1)))).empty) return "found";
		return (await getDocs(query(collection(db, collectionName), limit(300)))).docs.some((d) => {
			if (d.id === "_init") return false;
			const raw = d.data();
			if (raw?._initialized === true) return false;
			return normalizeEmail(String(raw?.email ?? "")) === cleanEmail;
		}) ? "found" : "not_found";
	} catch {
		return "denied";
	}
}
/**
* Verificação 100% SOMENTE LEITURA se o e-mail possui conta real cadastrada.
* NUNCA cria usuário no Firebase Authentication.
* NUNCA cria ou altera documentos no Firestore.
* NUNCA envia e-mail de verificação.
*/
async function checkRegisteredAccountForPasswordReset(email, portal) {
	const cleanEmail = normalizeEmail(email);
	if (!cleanEmail || !cleanEmail.includes("@")) return { exists: false };
	const emailHash = await hashAccountEmailKey(cleanEmail);
	try {
		const methods = await fetchSignInMethodsForEmail(auth, cleanEmail);
		if (Array.isArray(methods) && methods.length > 0) return { exists: true };
	} catch {}
	try {
		const indexSnap = await getDoc(doc(db, "accountEmails", emailHash));
		if (indexSnap.exists() && indexSnap.data()?.exists === true) return { exists: true };
	} catch {}
	const orderedCollections = portal === "CLIENTE" ? [
		"clientes",
		"users",
		"lojas",
		"entregadores",
		"admins",
		"colaboradores"
	] : portal === "LOJA" ? [
		"lojas",
		"users",
		"clientes",
		"entregadores",
		"admins",
		"colaboradores"
	] : portal === "ENTREGADOR" ? [
		"entregadores",
		"users",
		"clientes",
		"lojas",
		"admins",
		"colaboradores"
	] : portal === "ADM" ? [
		"admins",
		"colaboradores",
		"users",
		"clientes",
		"lojas",
		"entregadores"
	] : [
		"clientes",
		"lojas",
		"entregadores",
		"admins",
		"colaboradores",
		"users"
	];
	if ((await Promise.all(orderedCollections.map((colName) => queryCollectionHasEmail(colName, cleanEmail)))).includes("found")) return { exists: true };
	try {
		const cfgSnap = await getDoc(doc(db, "settings", "config"));
		if (cfgSnap.exists()) {
			const adminEmail = normalizeEmail(String(cfgSnap.data()?.adminEmail ?? ""));
			if (adminEmail && adminEmail === cleanEmail) return { exists: true };
		}
	} catch {}
	const localMap = readLocalRegisteredMap();
	if (localMap[emailHash] && Object.keys(localMap[emailHash]).length > 0) return { exists: true };
	return { exists: false };
}
// src/lib/geohash.ts
var BASE32_CHARS = "0123456789bcdefghjkmnpqrstuvwxyz";
/**
* Encodes geographic coordinates (latitude, longitude) into a standard Base32 geohash.
*/
function encodeGeohash(lat, lng, precision = 9) {
	if (!Number.isFinite(lat) || !Number.isFinite(lng)) return "";
	let minLat = -90;
	let maxLat = 90;
	let minLng = -180;
	let maxLng = 180;
	let isEvenBit = true;
	let bit = 0;
	let ch = 0;
	let hash = "";
	const targetPrecision = Math.max(1, Math.min(12, Math.floor(precision)));
	while (hash.length < targetPrecision) {
		if (isEvenBit) {
			const mid = (minLng + maxLng) / 2;
			if (lng >= mid) {
				ch |= 1 << 4 - bit;
				minLng = mid;
			} else maxLng = mid;
		} else {
			const mid = (minLat + maxLat) / 2;
			if (lat >= mid) {
				ch |= 1 << 4 - bit;
				minLat = mid;
			} else maxLat = mid;
		}
		isEvenBit = !isEvenBit;
		if (bit < 4) bit += 1;
		else {
			hash += BASE32_CHARS[ch];
			bit = 0;
			ch = 0;
		}
	}
	return hash;
}
// src/lib/firestore-gps.ts
var GPS_CHANNEL_NAME = "btmfood_live_driver_gps_v1";
var localDriversById = {};
var onlineListeners = /* @__PURE__ */ new Set();
var singleDriverListeners = /* @__PURE__ */ new Map();
var broadcastChannel = null;
function getOnlineSnapshot() {
	const next = {};
	for (const doc of Object.values(localDriversById)) if (doc.online) next[doc.id] = doc;
	return next;
}
function notifyAllSubscribers(updatedId) {
	if (onlineListeners.size > 0) {
		const snapshot = getOnlineSnapshot();
		onlineListeners.forEach((cb) => cb(snapshot));
	}
	if (typeof updatedId === "number") {
		const set = singleDriverListeners.get(updatedId);
		if (set && set.size > 0) {
			const current = localDriversById[updatedId] ?? null;
			set.forEach((cb) => cb(current));
		}
	}
}
function applyIncomingGpsDoc(doc) {
	if (!Number.isInteger(doc.id) || doc.id <= 0) return;
	if (!Number.isFinite(doc.lat) || !Number.isFinite(doc.lng)) return;
	localDriversById[doc.id] = doc;
	notifyAllSubscribers(doc.id);
}
function ensureBroadcastChannel() {
	if (typeof window === "undefined" || typeof BroadcastChannel === "undefined") return null;
	if (!broadcastChannel) try {
		broadcastChannel = new BroadcastChannel(GPS_CHANNEL_NAME);
		broadcastChannel.onmessage = (event) => {
			const payload = event.data;
			if (payload && typeof payload.id === "number" && typeof payload.lat === "number" && typeof payload.lng === "number") applyIncomingGpsDoc({
				id: payload.id,
				lat: payload.lat,
				lng: payload.lng,
				geohash: typeof payload.geohash === "string" && payload.geohash ? payload.geohash : encodeGeohash(payload.lat, payload.lng, 9),
				online: Boolean(payload.online),
				atualizadoEmMs: typeof payload.atualizadoEmMs === "number" ? payload.atualizadoEmMs : Date.now(),
				nome: typeof payload.nome === "string" ? payload.nome : void 0
			});
		};
	} catch {
		broadcastChannel = null;
	}
	return broadcastChannel;
}
/**
* Broadcasts driver live location locally across same-origin tabs alongside the
* authoritative PostgreSQL backend (/api/entregadores/:id/gps).
* Does not call Cloud Firestore (Firestore API is not provisioned on this Cloud SQL project).
*/
async function syncDriverGpsToFirestore(params) {
	const { entregadorId, online, lat, lng, nome } = params;
	if (!Number.isInteger(entregadorId) || entregadorId <= 0) return;
	const existing = localDriversById[entregadorId];
	const hasCoords = typeof lat === "number" && typeof lng === "number" && Number.isFinite(lat) && Number.isFinite(lng);
	const nextLat = hasCoords ? lat : existing?.lat;
	const nextLng = hasCoords ? lng : existing?.lng;
	if (typeof nextLat !== "number" || typeof nextLng !== "number") {
		if (!online && existing) {
			const offlineDoc = {
				...existing,
				online: false,
				atualizadoEmMs: Date.now()
			};
			applyIncomingGpsDoc(offlineDoc);
			try {
				ensureBroadcastChannel()?.postMessage(offlineDoc);
			} catch {}
		}
		return;
	}
	const nextDoc = {
		id: entregadorId,
		lat: nextLat,
		lng: nextLng,
		geohash: encodeGeohash(nextLat, nextLng, 9),
		online: Boolean(online),
		atualizadoEmMs: Date.now(),
		...nome ? { nome } : existing?.nome ? { nome: existing.nome } : {}
	};
	applyIncomingGpsDoc(nextDoc);
	try {
		ensureBroadcastChannel()?.postMessage(nextDoc);
	} catch {}
}
/**
* Subscribes to same-origin live driver GPS broadcasts (cross-device updates
* come continuously from the PostgreSQL backend polling).
*/
function subscribeOnlineDriversFirestore(onUpdate) {
	ensureBroadcastChannel();
	onlineListeners.add(onUpdate);
	onUpdate(getOnlineSnapshot());
	return () => {
		onlineListeners.delete(onUpdate);
	};
}
/**
* Subscribes to a single driver's same-origin live GPS updates (cross-device
* updates come continuously from the PostgreSQL backend polling).
*/
function subscribeDriverGpsFirestore(entregadorId, onUpdate) {
	if (!entregadorId || !Number.isInteger(entregadorId) || entregadorId <= 0) {
		onUpdate(null);
		return () => {};
	}
	ensureBroadcastChannel();
	let set = singleDriverListeners.get(entregadorId);
	if (!set) {
		set = /* @__PURE__ */ new Set();
		singleDriverListeners.set(entregadorId, set);
	}
	set.add(onUpdate);
	onUpdate(localDriversById[entregadorId] ?? null);
	return () => {
		const currentSet = singleDriverListeners.get(entregadorId);
		if (!currentSet) return;
		currentSet.delete(onUpdate);
		if (currentSet.size === 0) singleDriverListeners.delete(entregadorId);
	};
}
// src/lib/logo-moderation.ts
var validatedLogoCache = /* @__PURE__ */ new Map();
function computeLogoCacheKey(dataUrl) {
	const len = dataUrl.length;
	return `${len}:${dataUrl.slice(0, 120)}:${dataUrl.slice(Math.floor(len / 2), Math.floor(len / 2) + 80)}:${dataUrl.slice(-120)}`;
}
/**
* Valida a imagem de logomarca no servidor (IA de visão) antes de permitir o uso.
* Bloqueia automaticamente imagens contendo telefone/WhatsApp ou preços/valores.
*/
async function validateStoreLogoImage(imageDataUrl) {
	const cleaned = String(imageDataUrl ?? "").trim();
	if (!cleaned) return {
		approved: false,
		contemTelefone: false,
		contemPreco: false,
		itensDetectados: [],
		motivo: "Selecione uma imagem válida para a logomarca da loja."
	};
	const cacheKey = computeLogoCacheKey(cleaned);
	const cached = validatedLogoCache.get(cacheKey);
	if (cached) return cached;
	let response;
	try {
		response = await fetch("/api/lojas/validar-logo", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ imageDataUrl: cleaned })
		});
	} catch {
		throw new Error("Sem conexão para verificar a logomarca agora. Conecte-se à internet e tente novamente.");
	}
	const payload = await response.json().catch(() => ({}));
	if (!response.ok) throw new Error(payload.error || payload.motivo || "Não foi possível validar a logomarca agora. Tente novamente.");
	const result = {
		approved: Boolean(payload.approved),
		contemTelefone: Boolean(payload.contemTelefone),
		contemPreco: Boolean(payload.contemPreco),
		itensDetectados: Array.isArray(payload.itensDetectados) ? payload.itensDetectados.map((s) => String(s)).filter(Boolean) : [],
		motivo: String(payload.motivo ?? "").trim() || (payload.approved ? "Logomarca aprovada!" : "Esta imagem não pode ser usada como logomarca porque contém número de telefone ou preço.")
	};
	if (validatedLogoCache.size > 40) {
		const firstKey = validatedLogoCache.keys().next().value;
		if (firstKey) validatedLogoCache.delete(firstKey);
	}
	validatedLogoCache.set(cacheKey, result);
	return result;
}
// src/lib/delivery-pin.ts
/**
* Pure-JS synchronous SHA-256 (FIPS 180-4) so 4-digit delivery PIN hashing and
* offline verification work identically in every browser (HTTP/HTTPS/offline)
* without ever exposing the plaintext 4-digit code to the driver's device.
*/
var SHA256_K = new Uint32Array([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]);
function sha256HexSync(input) {
	const bytes = new TextEncoder().encode(input);
	const bitLen = bytes.length * 8;
	const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
	const padded = new Uint8Array(paddedLen);
	padded.set(bytes);
	padded[bytes.length] = 128;
	const view = new DataView(padded.buffer);
	view.setUint32(paddedLen - 8, Math.floor(bitLen / 4294967296), false);
	view.setUint32(paddedLen - 4, bitLen >>> 0, false);
	let h0 = 1779033703;
	let h1 = 3144134277;
	let h2 = 1013904242;
	let h3 = 2773480762;
	let h4 = 1359893119;
	let h5 = 2600822924;
	let h6 = 528734635;
	let h7 = 1541459225;
	const w = /* @__PURE__ */ new Uint32Array(64);
	for (let offset = 0; offset < paddedLen; offset += 64) {
		for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
		for (let i = 16; i < 64; i++) {
			const s0 = (w[i - 15] >>> 7 | w[i - 15] << 25) ^ (w[i - 15] >>> 18 | w[i - 15] << 14) ^ w[i - 15] >>> 3;
			const s1 = (w[i - 2] >>> 17 | w[i - 2] << 15) ^ (w[i - 2] >>> 19 | w[i - 2] << 13) ^ w[i - 2] >>> 10;
			w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
		}
		let a = h0;
		let b = h1;
		let c = h2;
		let d = h3;
		let e = h4;
		let f = h5;
		let g = h6;
		let h = h7;
		for (let i = 0; i < 64; i++) {
			const S1 = (e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7);
			const ch = e & f ^ ~e & g;
			const temp1 = h + S1 + ch + SHA256_K[i] + w[i] >>> 0;
			const temp2 = ((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & b ^ a & c ^ b & c) >>> 0;
			h = g;
			g = f;
			f = e;
			e = d + temp1 >>> 0;
			d = c;
			c = b;
			b = a;
			a = temp1 + temp2 >>> 0;
		}
		h0 = h0 + a >>> 0;
		h1 = h1 + b >>> 0;
		h2 = h2 + c >>> 0;
		h3 = h3 + d >>> 0;
		h4 = h4 + e >>> 0;
		h5 = h5 + f >>> 0;
		h6 = h6 + g >>> 0;
		h7 = h7 + h >>> 0;
	}
	return [
		h0,
		h1,
		h2,
		h3,
		h4,
		h5,
		h6,
		h7
	].map((n) => n.toString(16).padStart(8, "0")).join("");
}
var PIN_HASH_DOMAIN = "BTM_FOOD_DELIVERY_PIN_V1";
var SHA256_HEX_RE = /^[0-9a-f]{64}$/i;
var DELIVERY_PIN_ERROR_MSG = "Código incorreto, tente novamente";
function normalizeDeliveryPin4(raw) {
	return String(raw ?? "").replace(/\D/g, "").slice(0, 4);
}
function generateDeliveryPin4() {
	if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
		const arr = /* @__PURE__ */ new Uint32Array(1);
		crypto.getRandomValues(arr);
		const num = 1e3 + arr[0] % 9e3;
		return String(num);
	}
	return String(Math.floor(1e3 + Math.random() * 9e3));
}
function hashDeliveryPin(pedidoId, pin) {
	const cleanPin = normalizeDeliveryPin4(pin);
	if (cleanPin.length !== 4 || !Number.isFinite(Number(pedidoId))) return "";
	return sha256HexSync(`${PIN_HASH_DOMAIN}:${Number(pedidoId)}:${cleanPin}`);
}
function verifyDeliveryPinHash(pedidoId, candidatePin, expectedHash) {
	const expected = String(expectedHash ?? "").trim().toLowerCase();
	if (!SHA256_HEX_RE.test(expected)) return false;
	const computed = hashDeliveryPin(pedidoId, candidatePin);
	if (computed.length !== expected.length) return false;
	let diff = 0;
	for (let i = 0; i < computed.length; i++) diff |= computed.charCodeAt(i) ^ expected.charCodeAt(i);
	return diff === 0;
}
function extractPedidoPinHash(pedido) {
	const existingHash = String(pedido.codigoEntregaHash ?? "").trim().toLowerCase();
	if (SHA256_HEX_RE.test(existingHash)) return existingHash;
	const plain = normalizeDeliveryPin4(pedido.codigoEntrega);
	if (plain.length === 4) return hashDeliveryPin(pedido.id, plain);
	return "";
}
var DRIVER_HIDDEN_CUSTOMER_LABEL = "Nome liberado na coleta";
/**
* The driver may only see the customer's real name after arriving at the store
* pickup (chegouLojaEm) or after collecting/delivering the order.
*/
function canDriverSeeCustomerName(pedido) {
	if (!pedido) return false;
	return Boolean(pedido.chegouLojaEm || pedido.coletadoLojaEm || pedido.chegouClienteEm || pedido.entregueEm || pedido.status === "ENTREGUE" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO");
}
/**
* Strips sensitive customer fields before sending an order to the driver's
* device:
* - Never exposes the plaintext 4-digit delivery code (keeps only salted hash).
* - Hides the customer's name until the driver arrives at pickup (chegouLojaEm / coletadoLojaEm).
*/
function sanitizePedidoForDriver(pedido) {
	const hash = extractPedidoPinHash(pedido);
	const hasCode = Boolean(hash || pedido.temCodigoEntrega || normalizeDeliveryPin4(pedido.codigoEntrega).length === 4);
	const revealCustomerName = canDriverSeeCustomerName(pedido);
	return {
		...pedido,
		clienteNome: revealCustomerName ? pedido.clienteNome : "",
		codigoEntrega: "",
		codigoEntregaHash: hash,
		temCodigoEntrega: hasCode
	};
}
// src/lib/runtime-mode.ts
/**
* Detecta se o aplicativo está rodando no modo de edição/preview do AI Studio
* ou como aplicativo publicado (ais-pre-..., domínio próprio, PWA instalado ou Android WebView).
*
* - Modo de edição do AI Studio (ais-dev-..., localhost): retorna `true`
*   (mantém botões "Voltar" visíveis apenas para o desenvolvedor).
* - App publicado (ais-pre-..., produção, standalone/PWA, Android WebView): retorna `false`
*   (oculta botões "Voltar" e bloqueia saída/troca de portal sem clicar em Sair).
*/
function isAiStudioEditMode(input) {
	const host = (input?.hostname ?? (typeof window !== "undefined" ? window.location.hostname : "")).toLowerCase();
	const search = input?.search ?? (typeof window !== "undefined" ? window.location.search : "");
	const params = new URLSearchParams(search);
	if (params.get("published") === "1" || params.get("modo") === "publicado") return false;
	if (input?.isStandalone ?? (typeof window !== "undefined" ? Boolean(window.matchMedia?.("(display-mode: standalone)").matches || window.matchMedia?.("(display-mode: fullscreen)").matches || window.navigator.standalone === true) : false)) return false;
	const ua = (input?.userAgent ?? (typeof navigator !== "undefined" ? navigator.userAgent : "")).toLowerCase();
	if (ua.includes("; wv)") || ua.includes("wv)")) return false;
	if (host.startsWith("ais-pre-")) return false;
	if (host.startsWith("ais-dev-") || host === "localhost" || host === "127.0.0.1") return true;
	return false;
}
/**
* Limpa a entrada anterior do histórico (substituindo login/escolha de app pela rota do portal)
* e empilha uma entrada de guarda para interceptar o botão Voltar físico/gesto do Android.
*/
function lockPortalNavigationHistory(portalPath, portalId) {
	if (typeof window === "undefined" || !window.history) return;
	try {
		const baseState = {
			btmLockedPortal: portalId,
			guard: false,
			lockedAt: Date.now()
		};
		const guardState = {
			btmLockedPortal: portalId,
			guard: true,
			lockedAt: Date.now()
		};
		window.history.replaceState(baseState, "", portalPath);
		window.history.pushState(guardState, "", portalPath);
	} catch {}
}
/**
* Mantém o usuário travado na rota do portal após o botão Voltar do Android/navegador.
*/
function reinforcePortalHistoryGuard(portalPath, portalId) {
	if (typeof window === "undefined" || !window.history) return;
	try {
		const guardState = {
			btmLockedPortal: portalId,
			guard: true,
			lockedAt: Date.now()
		};
		window.history.pushState(guardState, "", portalPath);
	} catch {}
}
/**
* Limpa o estado de bloqueio do histórico ao clicar explicitamente em Sair.
*/
function resetPortalNavigationHistory(targetPath) {
	if (typeof window === "undefined" || !window.history) return;
	try {
		window.history.replaceState({
			btmLockedPortal: null,
			guard: false
		}, "", targetPath);
	} catch {}
}
var backendApiUnavailable = false;
function isStaticHostingWithoutBackend() {
	if (typeof window === "undefined") return false;
	const host = (window.location.hostname || "").toLowerCase();
	return host === "btmfood.com.br" || host === "www.btmfood.com.br" || host.endsWith(".github.io");
}
function isBackendApiUnavailable() {
	return backendApiUnavailable || isStaticHostingWithoutBackend();
}
// src/lib/route-distance.ts
var CLIENT_CACHE_TTL_MS = 6e5;
var FAILURE_LATCH_MS = 12e4;
var MAX_OSRM_BATCH = 25;
var pairCache = /* @__PURE__ */ new Map();
var failedRequestLatch = /* @__PURE__ */ new Map();
var inFlightRequests = /* @__PURE__ */ new Map();
function isValidRouteCoord(lat, lng) {
	const nLat = Number(lat);
	const nLng = Number(lng);
	if (!Number.isFinite(nLat) || !Number.isFinite(nLng)) return false;
	if (Math.abs(nLat) < 1e-4 && Math.abs(nLng) < 1e-4) return false;
	if (nLat < -90 || nLat > 90 || nLng < -180 || nLng > 180) return false;
	return true;
}
function buildRouteCacheKey(origin, dest) {
	return `${Number(origin.lat).toFixed(4)},${Number(origin.lng).toFixed(4)}->${Number(dest.lat).toFixed(5)},${Number(dest.lng).toFixed(5)}`;
}
function roundKm(meters) {
	return Math.round(Math.max(0, meters / 1e3) * 100) / 100;
}
function notifyGmpQuotaExceeded() {
	if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
}
async function queryOsrmClientBatch(origin, batch, signal) {
	const out = {};
	if (batch.length === 0) return out;
	const coordParts = [`${origin.lng.toFixed(6)},${origin.lat.toFixed(6)}`, ...batch.map((d) => `${d.lng.toFixed(6)},${d.lat.toFixed(6)}`)];
	const destIndices = batch.map((_, idx) => String(idx + 1)).join(";");
	const url = `https://router.project-osrm.org/table/v1/driving/${coordParts.join(";")}?sources=0&destinations=${destIndices}&annotations=distance,duration`;
	try {
		const controller = new AbortController();
		const timer = typeof window !== "undefined" ? window.setTimeout(() => controller.abort(), 8e3) : setTimeout(() => controller.abort(), 8e3);
		if (signal) {
			if (signal.aborted) controller.abort();
			else signal.addEventListener("abort", () => controller.abort(), { once: true });
		}
		const resp = await fetch(url, {
			headers: { Accept: "application/json" },
			signal: controller.signal
		});
		if (typeof window !== "undefined") window.clearTimeout(timer);
		else clearTimeout(timer);
		if (!resp.ok) return out;
		const data = await resp.json();
		if (data.code !== "Ok" || !Array.isArray(data.distances?.[0])) return out;
		const rowDist = data.distances[0];
		const rowDur = Array.isArray(data.durations?.[0]) ? data.durations[0] : [];
		const now = Date.now();
		for (let i = 0; i < batch.length; i += 1) {
			const meters = rowDist[i];
			if (typeof meters !== "number" || !Number.isFinite(meters) || meters < 0) continue;
			const secs = rowDur[i];
			out[batch[i].id] = {
				distanceKm: roundKm(meters),
				durationMin: typeof secs === "number" && Number.isFinite(secs) && secs >= 0 ? Math.max(1, Math.round(secs / 60)) : null,
				source: "osrm",
				calculatedAt: now
			};
		}
		return out;
	} catch {
		return out;
	}
}
async function requestServerRouteMatrix(origin, destinations, signal) {
	if (isBackendApiUnavailable()) return {
		ok: false,
		distances: {},
		errors: {},
		quotaExceeded: false,
		hardStop: false
	};
	try {
		const resp = await fetch("/api/rotas/distancias", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json"
			},
			body: JSON.stringify({
				origin: {
					lat: origin.lat,
					lng: origin.lng
				},
				destinations: destinations.map((d) => ({
					id: d.id,
					lat: d.lat,
					lng: d.lng
				}))
			}),
			signal
		});
		if (resp.status === 429) {
			notifyGmpQuotaExceeded();
			return {
				ok: false,
				distances: {},
				errors: {},
				quotaExceeded: true,
				hardStop: true
			};
		}
		if (resp.status === 403 || resp.status === 400) return {
			ok: false,
			distances: {},
			errors: {},
			quotaExceeded: false,
			hardStop: true
		};
		const contentType = resp.headers.get("content-type") || "";
		if (!resp.ok || !contentType.includes("application/json")) return {
			ok: false,
			distances: {},
			errors: {},
			quotaExceeded: false,
			hardStop: false
		};
		const json = await resp.json();
		if (json.quotaExceeded) notifyGmpQuotaExceeded();
		const distances = {};
		const errors = {};
		const now = Date.now();
		if (json.results && typeof json.results === "object") for (const [idKey, val] of Object.entries(json.results)) {
			const numId = Number(idKey);
			if (Number.isFinite(numId) && val && typeof val.distanceKm === "number" && Number.isFinite(val.distanceKm)) distances[numId] = {
				distanceKm: Math.round(Math.max(0, val.distanceKm) * 100) / 100,
				durationMin: typeof val.durationMin === "number" && Number.isFinite(val.durationMin) ? val.durationMin : null,
				source: val.source === "google_routes" ? "google_routes" : "osrm",
				calculatedAt: now
			};
		}
		if (json.errors && typeof json.errors === "object") for (const [idKey, msg] of Object.entries(json.errors)) {
			const numId = Number(idKey);
			if (Number.isFinite(numId) && typeof msg === "string") errors[numId] = msg;
		}
		return {
			ok: true,
			distances,
			errors,
			quotaExceeded: Boolean(json.quotaExceeded),
			hardStop: false
		};
	} catch {
		return {
			ok: false,
			distances: {},
			errors: {},
			quotaExceeded: false,
			hardStop: false
		};
	}
}
/**
* Busca a distância REAL pela rota rodoviária do endereço do cliente até CADA loja separadamente.
* Usa deduplicação por requisição, cache em memória e trava de erro para evitar loops.
*/
async function fetchStoreRouteDistances(origin, stores, signal) {
	const distances = {};
	const errors = {};
	if (!isValidRouteCoord(origin.lat, origin.lng)) {
		for (const s of stores) errors[s.id] = "Endereço do cliente sem coordenadas válidas.";
		return {
			distances,
			errors,
			quotaExceeded: false
		};
	}
	const now = Date.now();
	const toFetch = [];
	const seen = /* @__PURE__ */ new Set();
	for (const s of stores) {
		if (seen.has(s.id)) continue;
		seen.add(s.id);
		if (!isValidRouteCoord(s.lat, s.lng)) {
			errors[s.id] = "Localização da loja não cadastrada no mapa.";
			continue;
		}
		if (Math.abs(origin.lat - s.lat) < 12e-5 && Math.abs(origin.lng - s.lng) < 12e-5) {
			distances[s.id] = {
				distanceKm: .1,
				durationMin: 1,
				source: "osrm",
				calculatedAt: now
			};
			continue;
		}
		const pairKey = buildRouteCacheKey(origin, s);
		const cached = pairCache.get(pairKey);
		if (cached && now - cached.calculatedAt < CLIENT_CACHE_TTL_MS) {
			distances[s.id] = cached;
			continue;
		}
		toFetch.push(s);
	}
	if (toFetch.length === 0) return {
		distances,
		errors,
		quotaExceeded: false
	};
	const batchKey = `${origin.lat.toFixed(4)},${origin.lng.toFixed(4)}|${toFetch.map((s) => `${s.id}:${s.lat.toFixed(5)},${s.lng.toFixed(5)}`).sort().join(";")}`;
	const latchUntil = failedRequestLatch.get(batchKey);
	if (latchUntil && latchUntil > now) {
		for (const s of toFetch) errors[s.id] = "Não foi possível calcular a rota agora. Tente novamente em instantes.";
		return {
			distances,
			errors,
			quotaExceeded: false
		};
	}
	const existingPromise = inFlightRequests.get(batchKey);
	if (existingPromise) {
		const shared = await existingPromise;
		return {
			distances: {
				...distances,
				...shared.distances
			},
			errors: {
				...errors,
				...shared.errors
			},
			quotaExceeded: shared.quotaExceeded
		};
	}
	const runPromise = (async () => {
		const fetchedDistances = {};
		const fetchedErrors = {};
		let quotaExceeded = false;
		const serverRes = await requestServerRouteMatrix(origin, toFetch, signal);
		quotaExceeded = serverRes.quotaExceeded;
		if (serverRes.hardStop) failedRequestLatch.set(batchKey, Date.now() + FAILURE_LATCH_MS);
		const remainingForOsrm = [];
		if (serverRes.ok) for (const s of toFetch) {
			const hit = serverRes.distances[s.id];
			if (hit) {
				fetchedDistances[s.id] = hit;
				pairCache.set(buildRouteCacheKey(origin, s), hit);
			} else if (serverRes.errors[s.id]) fetchedErrors[s.id] = serverRes.errors[s.id];
			else remainingForOsrm.push(s);
		}
		else if (!serverRes.hardStop) remainingForOsrm.push(...toFetch);
		if (remainingForOsrm.length > 0 && !signal?.aborted) for (let i = 0; i < remainingForOsrm.length; i += MAX_OSRM_BATCH) {
			const chunk = remainingForOsrm.slice(i, i + MAX_OSRM_BATCH);
			const osrmMap = await queryOsrmClientBatch(origin, chunk, signal);
			for (const s of chunk) {
				const hit = osrmMap[s.id];
				if (hit) {
					fetchedDistances[s.id] = hit;
					pairCache.set(buildRouteCacheKey(origin, s), hit);
				} else fetchedErrors[s.id] = "Rota rodoviária indisponível para esta loja.";
			}
		}
		if (Object.keys(fetchedDistances).length === 0 && Object.keys(fetchedErrors).length > 0 && !signal?.aborted) failedRequestLatch.set(batchKey, Date.now() + 2e4);
		return {
			distances: fetchedDistances,
			errors: fetchedErrors,
			quotaExceeded
		};
	})();
	inFlightRequests.set(batchKey, runPromise);
	try {
		const fresh = await runPromise;
		return {
			distances: {
				...distances,
				...fresh.distances
			},
			errors: {
				...errors,
				...fresh.errors
			},
			quotaExceeded: fresh.quotaExceeded
		};
	} finally {
		inFlightRequests.delete(batchKey);
	}
}
async function fetchSingleRouteDistanceKm(origin, destination) {
	return (await fetchStoreRouteDistances(origin, [{
		id: 1,
		lat: destination.lat,
		lng: destination.lng
	}])).distances[1] ?? null;
}
function getCachedStoreRouteDistance(origin, dest) {
	if (!isValidRouteCoord(origin.lat, origin.lng) || !isValidRouteCoord(dest.lat, dest.lng)) return null;
	const hit = pairCache.get(buildRouteCacheKey(origin, dest));
	if (!hit) return null;
	if (Date.now() - hit.calculatedAt > CLIENT_CACHE_TTL_MS) return null;
	return hit;
}
// src/lib/firestore-api.ts
var firestore_api_exports = /* @__PURE__ */ __exportAll({ executeFirestoreApi: () => executeFirestoreApi });
var SENTINEL_DOC_ID$1 = "_init";
var DEFAULT_READ_LIMIT = 500;
function nowIso() {
	return (/* @__PURE__ */ new Date()).toISOString();
}
function toFixedMoney(value) {
	return fromCents(Math.max(0, toCents(value))).toFixed(2);
}
function sanitizeConfigDocId(chave) {
	return String(chave ?? "").trim().replace(/[^a-zA-Z0-9_-]/g, "_") || `cfg_${Date.now()}`;
}
function stableNumericIdFromString(input) {
	let hash = 2166136261;
	for (let i = 0; i < input.length; i += 1) {
		hash ^= input.charCodeAt(i);
		hash = Math.imul(hash, 16777619);
	}
	return Math.abs(hash) % 9e8 + 1;
}
function generateNumericId() {
	const base = Math.floor(Date.now() % 1e9);
	const jitter = Math.floor(Math.random() * 90) + 10;
	return base * 100 + jitter;
}
function parseJsonBody(raw) {
	if (!raw) return {};
	if (typeof raw === "string") try {
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
	return {};
}
function stripUndefined(obj) {
	const out = {};
	for (const [k, v] of Object.entries(obj)) if (v !== void 0) out[k] = v;
	return out;
}
function isSentinelData(id, data) {
	return id === SENTINEL_DOC_ID$1 || Boolean(data && data._initialized === true);
}
function onlyDocDigits(raw) {
	return String(raw ?? "").replace(/\D/g, "");
}
var PORTAL_SCOPED_AUTH_DOMAIN = "@portal.btmfood.app";
/**
* Gera um identificador técnico determinístico por portal para o Firebase Auth
* quando o mesmo e-mail real já existe em outro app (ex: Cliente + Entregador + Loja).
* O e-mail exibido e salvo no perfil (`email`) continua sendo sempre o e-mail real do usuário.
*/
function buildPortalScopedAuthEmail(email, portal) {
	const clean = String(email ?? "").trim().toLowerCase();
	const atIdx = clean.lastIndexOf("@");
	if (atIdx <= 0) return clean;
	return `${clean.slice(0, atIdx).replace(/[^a-z0-9._+-]/g, "_")}__${clean.slice(atIdx + 1).replace(/[^a-z0-9.-]/g, "_")}.${portal === "ENTREGADOR" ? "entregador" : portal === "LOJA" ? "loja" : "cliente"}${PORTAL_SCOPED_AUTH_DOMAIN}`;
}
function isPortalScopedAuthEmail(email) {
	return String(email ?? "").trim().toLowerCase().endsWith(PORTAL_SCOPED_AUTH_DOMAIN);
}
function getPortalLabel(portal) {
	if (portal === "CLIENTE") return "App Cliente";
	if (portal === "ENTREGADOR") return "App Entregador";
	return "App Loja";
}
function getPortalCollectionName(portal) {
	if (portal === "CLIENTE") return "clientes";
	if (portal === "ENTREGADOR") return "entregadores";
	return "lojas";
}
/**
* Verifica duplicidade de e-mail ou CPF/CNPJ APENAS dentro do mesmo app.
* Permite que o mesmo usuário (mesmo e-mail e mesmo CPF) tenha conta em apps diferentes
* (ex: Cliente + Entregador + Loja), bloqueando apenas 2 contas no mesmo app.
*/
async function checkDuplicateInPortalCollection(params) {
	const colName = getPortalCollectionName(params.portal);
	const appLabel = getPortalLabel(params.portal);
	const emailNorm = String(params.email ?? "").trim().toLowerCase();
	const docDigits = onlyDocDigits(params.cpfOrDoc);
	if (!emailNorm && docDigits.length < 11) return { duplicate: false };
	try {
		const snap = await getDocs(query(collection(db, colName), limit(DEFAULT_READ_LIMIT)));
		for (const d of snap.docs) {
			if (isSentinelData(d.id, d.data())) continue;
			const raw = d.data();
			if (emailNorm) {
				const existingEmail = String(raw?.email ?? "").trim().toLowerCase();
				if (existingEmail && existingEmail === emailNorm) return {
					duplicate: true,
					code: "EMAIL_ALREADY_EXISTS_IN_APP",
					message: `Este e-mail já possui uma conta cadastrada no ${appLabel}. Faça login ou clique em Esqueci a senha.`
				};
			}
			if (docDigits.length >= 11) {
				const existingDoc = onlyDocDigits(params.portal === "LOJA" ? raw?.documento : raw?.cpf);
				if (existingDoc && existingDoc === docDigits) return {
					duplicate: true,
					code: "CPF_ALREADY_EXISTS",
					message: `Este ${params.portal === "LOJA" ? "CPF/CNPJ" : "CPF"} já está cadastrado no ${appLabel}. Não é permitido ter 2 contas no mesmo app.`
				};
			}
		}
	} catch {}
	return { duplicate: false };
}
async function findPortalTargetByEmail(portal, email) {
	const emailNorm = String(email ?? "").trim().toLowerCase();
	if (!emailNorm) return null;
	const colName = getPortalCollectionName(portal);
	try {
		const snap = await getDocs(query(collection(db, colName), limit(DEFAULT_READ_LIMIT)));
		for (const d of snap.docs) {
			if (isSentinelData(d.id, d.data())) continue;
			const raw = d.data();
			const docEmail = String(raw?.email ?? "").trim().toLowerCase();
			const docAuthEmail = String(raw?.authEmail ?? "").trim().toLowerCase();
			if (docEmail === emailNorm || docAuthEmail && docAuthEmail === emailNorm) {
				const idNum = typeof raw?.id === "number" && Number.isFinite(raw.id) ? raw.id : Number(d.id);
				if (Number.isFinite(idNum) && idNum > 0) return {
					id: idNum,
					nome: String(raw?.nome ?? "").trim(),
					email: docEmail || emailNorm,
					authEmail: docAuthEmail || void 0,
					emailVerificado: raw?.emailVerificado !== false
				};
			}
		}
	} catch {}
	return null;
}
async function markPortalEmailVerifiedInFirestore(portal, targetId) {
	if (!Number.isFinite(targetId) || targetId <= 0) return;
	const colName = getPortalCollectionName(portal);
	try {
		await setDoc(doc(db, colName, String(targetId)), {
			emailVerificado: true,
			emailVerificadoEm: (/* @__PURE__ */ new Date()).toISOString()
		}, { merge: true });
	} catch {}
}
async function findAdmStaffByEmail(email) {
	const emailNorm = String(email ?? "").trim().toLowerCase();
	if (!emailNorm) return null;
	try {
		const colabSnap = await getDocs(query(collection(db, "colaboradores"), limit(DEFAULT_READ_LIMIT)));
		for (const d of colabSnap.docs) {
			if (isSentinelData(d.id, d.data())) continue;
			const raw = d.data();
			if (String(raw?.email ?? "").trim().toLowerCase() === emailNorm) {
				if (raw?.ativo === false) return null;
				const idNum = typeof raw?.id === "number" && Number.isFinite(raw.id) ? raw.id : Number(d.id);
				const permissoes = Array.isArray(raw?.permissoes) ? raw.permissoes.map((p) => String(p)).filter(Boolean) : void 0;
				return {
					kind: "COLABORADOR",
					id: Number.isFinite(idNum) && idNum > 0 ? idNum : 0,
					nome: String(raw?.nome ?? "").trim() || emailNorm.split("@")[0],
					isAdmin: Boolean(raw?.isAdmin),
					isSocio: false,
					permissoes
				};
			}
		}
	} catch {}
	try {
		const socioSnap = await getDocs(query(collection(db, "socios"), limit(DEFAULT_READ_LIMIT)));
		for (const d of socioSnap.docs) {
			if (isSentinelData(d.id, d.data())) continue;
			const raw = d.data();
			if (String(raw?.email ?? "").trim().toLowerCase() === emailNorm) {
				if (raw?.ativo === false) return null;
				const idNum = typeof raw?.id === "number" && Number.isFinite(raw.id) ? raw.id : Number(d.id);
				const permissoes = Array.isArray(raw?.permissoes) ? raw.permissoes.map((p) => String(p)).filter(Boolean) : void 0;
				return {
					kind: "SOCIO",
					id: Number.isFinite(idNum) && idNum > 0 ? idNum : 0,
					nome: String(raw?.nome ?? "").trim() || emailNorm.split("@")[0],
					isAdmin: false,
					isSocio: true,
					cidadeTravada: String(raw?.cidade ?? "").trim() || void 0,
					permissoes
				};
			}
		}
	} catch {}
	return null;
}
async function listCollection(colName, maxDocs = DEFAULT_READ_LIMIT) {
	try {
		const snap = await getDocs(query(collection(db, colName), limit(maxDocs)));
		const items = [];
		for (const d of snap.docs) {
			const raw = d.data();
			if (isSentinelData(d.id, raw)) continue;
			const numericDocId = Number(d.id);
			const id = typeof raw.id === "number" && Number.isFinite(raw.id) ? raw.id : Number.isInteger(numericDocId) && numericDocId > 0 ? numericDocId : d.id;
			items.push({
				...raw,
				id
			});
		}
		return items;
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, colName);
	}
}
async function findDocById(colName, id) {
	const strId = String(id);
	try {
		const directSnap = await getDoc(doc(db, colName, strId));
		if (directSnap.exists() && !isSentinelData(directSnap.id, directSnap.data())) {
			const raw = directSnap.data();
			return {
				docId: directSnap.id,
				data: {
					...raw,
					id: raw.id ?? (Number(strId) || strId)
				}
			};
		}
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, `${colName}/${strId}`);
	}
	const snap = await getDocs(query(collection(db, colName), limit(DEFAULT_READ_LIMIT)));
	for (const d of snap.docs) {
		const raw = d.data();
		if (isSentinelData(d.id, raw)) continue;
		if (String(raw.id) === strId || d.id === strId) return {
			docId: d.id,
			data: {
				...raw,
				id: raw.id ?? (Number(d.id) || d.id)
			}
		};
	}
	return null;
}
async function resolveClienteDocForSaldo(rawClienteId) {
	const idStr = rawClienteId !== null && rawClienteId !== void 0 ? String(rawClienteId).trim() : "";
	if (idStr && idStr !== "0" && idStr.toLowerCase() !== "nan") {
		const direct = await findDocById("clientes", idStr);
		if (direct) return direct;
	}
	const curUid = auth.currentUser?.uid?.trim() || "";
	const curEmail = auth.currentUser?.email?.trim().toLowerCase() || "";
	if (!curUid && !curEmail) return null;
	const snap = await getDocs(query(collection(db, "clientes"), limit(DEFAULT_READ_LIMIT)));
	for (const d of snap.docs) {
		const raw = d.data();
		if (isSentinelData(d.id, raw)) continue;
		const docUid = String(raw.uid ?? raw.authUid ?? "").trim();
		const docEmail = String(raw.email ?? raw.authEmail ?? "").trim().toLowerCase();
		if (curUid && (d.id === curUid || docUid === curUid) || curEmail && docEmail === curEmail) {
			const numericDocId = Number(d.id);
			return {
				docId: d.id,
				data: {
					...raw,
					id: typeof raw.id === "number" && Number.isFinite(raw.id) ? raw.id : Number.isInteger(numericDocId) && numericDocId > 0 ? numericDocId : d.id
				}
			};
		}
	}
	return null;
}
function readSaldoCentsFromClienteDoc(raw) {
	if (!raw) return 0;
	const candidate = raw.saldoCreditos !== void 0 && raw.saldoCreditos !== null && String(raw.saldoCreditos).trim() !== "" ? raw.saldoCreditos : raw.saldoBTM;
	return Math.max(0, toCents(candidate));
}
/**
* Lê o saldo BTM diretamente do Firestore via getDoc (sem depender de cache/localStorage).
*/
async function fetchFreshClienteSaldoFromFirestore(clienteId) {
	const found = await resolveClienteDocForSaldo(clienteId);
	if (!found) return {
		saldoBTM: 0,
		saldoCreditos: "0.00",
		docId: null
	};
	const snap = await getDoc(doc(db, "clientes", found.docId));
	if (!snap.exists()) return {
		saldoBTM: 0,
		saldoCreditos: "0.00",
		docId: found.docId
	};
	const cents = readSaldoCentsFromClienteDoc(snap.data());
	return {
		saldoBTM: fromCents(cents),
		saldoCreditos: fromCents(cents).toFixed(2),
		docId: found.docId
	};
}
async function putDoc(colName, docId, payload, merge = true) {
	const path = `${colName}/${docId}`;
	try {
		await setDoc(doc(db, colName, docId), stripUndefined(payload), { merge });
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function removeDoc(colName, docId) {
	const path = `${colName}/${docId}`;
	try {
		await deleteDoc(doc(db, colName, docId));
	} catch (error) {
		handleFirestoreError(error, OperationType.DELETE, path);
	}
}
async function appendRegistro(tipo, descricao, valor = null) {
	const id = generateNumericId();
	const registro = {
		id,
		tipo,
		admNome: auth.currentUser?.displayName || auth.currentUser?.email || "Administrador BTMFood",
		descricao,
		valor,
		createdAt: nowIso()
	};
	await putDoc("registros", String(id), registro);
	return registro;
}
async function getConfiguracoesFirestore() {
	return listCollection("configuracoes", 200);
}
async function upsertConfiguracoesFirestore(items) {
	const valid = items.map((it) => ({
		chave: String(it.chave ?? "").trim(),
		valor: String(it.valor ?? "")
	})).filter((it) => it.chave.length > 0);
	if (valid.length === 0) return [];
	const updatedAt = nowIso();
	const saved = [];
	try {
		const batch = writeBatch(db);
		for (const item of valid) {
			const docId = sanitizeConfigDocId(item.chave);
			if (item.chave.startsWith("carrossel_img_") && item.valor.trim() === "") {
				batch.delete(doc(db, "configuracoes", docId));
				continue;
			}
			const record = {
				id: stableNumericIdFromString(item.chave),
				chave: item.chave,
				valor: item.valor,
				updatedAt
			};
			saved.push(record);
			batch.set(doc(db, "configuracoes", docId), {
				...record,
				updatedAtServer: serverTimestamp()
			}, { merge: true });
		}
		await batch.commit();
		return saved;
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, "configuracoes");
	}
}
async function getPublicTermsFirestore() {
	if (!auth.currentUser) return {
		cliente: BTMFOOD_TERMO_CLIENTE.join("\n"),
		loja: BTMFOOD_TERMO_LOJA.join("\n"),
		entregador: BTMFOOD_TERMO_ENTREGADOR.join("\n")
	};
	try {
		const cfgs = await getConfiguracoesFirestore();
		const map = new Map(cfgs.map((c) => [c.chave, c.valor]));
		return {
			cliente: map.get("termo_digital_cliente") ?? "",
			loja: map.get("termo_escrito_loja") ?? "",
			entregador: map.get("termo_escrito_entregador") ?? ""
		};
	} catch {
		return {
			cliente: "",
			loja: "",
			entregador: ""
		};
	}
}
var ADM_SECURITY_DOC_PATH = "settings/admSecurity";
async function getAdmSecurityDoc() {
	try {
		const snap = await getDoc(doc(db, "settings", "admSecurity"));
		if (!snap.exists()) return {
			configured: false,
			passwordHash: "",
			admEmail: auth.currentUser?.email || "beto.maced@gmail.com"
		};
		const raw = snap.data();
		const passwordHash = String(raw.passwordHash ?? "").trim();
		return {
			configured: Boolean(raw.configured && passwordHash),
			passwordHash,
			admEmail: String(raw.admEmail || auth.currentUser?.email || "beto.maced@gmail.com")
		};
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, ADM_SECURITY_DOC_PATH);
	}
}
async function verifyAdmMasterPassword(rawPassword) {
	const password = String(rawPassword ?? "");
	if (!password) return false;
	const email = (auth.currentUser?.email || "beto.maced@gmail.com").trim().toLowerCase();
	const sec = await getAdmSecurityDoc();
	if (sec.configured && sec.passwordHash) {
		const candidateHash = await hashPasswordForHistory(sec.admEmail.trim().toLowerCase(), password);
		const altHash = await hashPasswordForHistory(email, password);
		if (candidateHash === sec.passwordHash || altHash === sec.passwordHash) return true;
	}
	if (auth.currentUser && auth.currentUser.email) try {
		const cred = EmailAuthProvider.credential(auth.currentUser.email, password);
		await reauthenticateWithCredential(auth.currentUser, cred);
		if (!sec.configured) await putDoc("settings", "admSecurity", {
			configured: true,
			passwordHash: await hashPasswordForHistory(auth.currentUser.email.trim().toLowerCase(), password),
			admEmail: auth.currentUser.email.trim().toLowerCase(),
			updatedAt: nowIso()
		});
		return true;
	} catch {
		return false;
	}
	return false;
}
var CAIXA_PIN_HASH_NS = "btm_caixa_pin_v1@security.local";
var DEFAULT_INITIAL_CAIXA_PIN = "9892";
async function getStoredCaixaPinHashFirestore() {
	try {
		const snap = await getDoc(doc(db, "settings", "caixaPin"));
		if (snap.exists()) {
			const raw = snap.data();
			const fromSettings = String(raw.pinHash ?? "").trim();
			if (fromSettings) return fromSettings;
		}
	} catch {}
	return (await getConfiguracoesFirestore()).find((c) => c.chave === "btm_caixa_pin_v1")?.valor?.trim() || "";
}
async function verifyCaixaPinFirestore(rawPin) {
	const pin = String(rawPin ?? "").trim();
	if (!/^\d{4}$/.test(pin)) return false;
	const candidateHash = await hashPasswordForHistory(CAIXA_PIN_HASH_NS, pin);
	const stored = await getStoredCaixaPinHashFirestore();
	if (stored) return candidateHash === stored;
	return candidateHash === await hashPasswordForHistory(CAIXA_PIN_HASH_NS, DEFAULT_INITIAL_CAIXA_PIN);
}
async function updateCaixaPinFirestore(currentPin, newPin) {
	if (!await verifyCaixaPinFirestore(currentPin)) throw new Error("PIN atual incorreto.");
	const cleanNew = String(newPin ?? "").trim();
	if (!/^\d{4}$/.test(cleanNew)) throw new Error("O novo PIN deve ter exatamente 4 números.");
	await putDoc("settings", "caixaPin", {
		pinHash: await hashPasswordForHistory(CAIXA_PIN_HASH_NS, cleanNew),
		updatedAt: nowIso()
	});
}
function buildPedidoCaixaEntradaMov(pedido, loja) {
	if (!isPedidoConfirmedPaid(pedido)) return null;
	const totalCents = getPedidoEffectiveTotalCents(pedido);
	if (totalCents <= 0) return null;
	const valorStr = fromCents(totalCents).toFixed(2);
	const valorBr = valorStr.replace(".", ",");
	const clienteNome = String(pedido.clienteNome || "Cliente").trim() || "Cliente";
	const lojaNome = loja?.nome || `Loja #${pedido.lojaId}`;
	const formaPagamento = formatCaixaFormaFromPedido(pedido);
	const isCash = isPedidoCashInDriverHand(pedido);
	return {
		id: `cx-ped-${pedido.id}`,
		tipo: isCash ? "A_RECEBER_ENTREGADOR" : "ENTRADA_PEDIDO",
		direcao: "ENTRADA",
		valor: valorStr,
		dataHora: pedido.createdAt || nowIso(),
		quemFez: clienteNome,
		paraQuem: isCash ? `A receber do entregador / ${lojaNome}` : `Caixa BTMFood / ${lojaNome}`,
		motivo: isCash ? `A receber do entregador - Pedido #${pedido.id} - Cliente ${clienteNome} - R$ ${valorBr}` : `Entrada - Pedido #${pedido.id} - Cliente ${clienteNome} - R$ ${valorBr}`,
		formaPagamento,
		status: isCash ? "A_RECEBER_ENTREGADOR" : "RECEBIDO",
		alvoId: pedido.clienteId ?? null,
		alvoTipo: "CLIENTE",
		pedidoId: pedido.id,
		lojaId: pedido.lojaId,
		lojaNome,
		cidade: loja?.cidade || "",
		clienteNome,
		valorClientePago: valorStr
	};
}
async function ensurePedidoCaixaEntradaFirestore(pedido, loja) {
	const mov = buildPedidoCaixaEntradaMov(pedido, loja);
	if (!mov) return false;
	const cfgs = await getConfiguracoesFirestore();
	const existing = parseCaixaMovimentacoes(cfgs);
	if (existing.some((m) => (m.tipo === "ENTRADA_PEDIDO" || m.tipo === "A_RECEBER_ENTREGADOR") && Number(m.pedidoId) === pedido.id)) return false;
	let resolvedLoja = loja;
	if (!resolvedLoja) {
		resolvedLoja = (await findDocById("lojas", pedido.lojaId))?.data ?? null;
		if (resolvedLoja) {
			mov.lojaNome = resolvedLoja.nome;
			mov.cidade = resolvedLoja.cidade || "";
			mov.paraQuem = mov.tipo === "A_RECEBER_ENTREGADOR" ? `A receber do entregador / ${resolvedLoja.nome}` : `Caixa BTMFood / ${resolvedLoja.nome}`;
		}
	}
	const nextList = [mov, ...existing].sort((a, b) => Date.parse(b.dataHora || "") - Date.parse(a.dataHora || "")).slice(0, 1500);
	await upsertConfiguracoesFirestore([{
		chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
		valor: JSON.stringify(nextList)
	}]);
	return true;
}
async function removePedidoCaixaEntradaFirestore(pedidoId) {
	if (!Number.isFinite(pedidoId) || pedidoId <= 0) return;
	const cfgs = await getConfiguracoesFirestore();
	const existing = parseCaixaMovimentacoes(cfgs);
	const filtered = existing.filter((m) => !(m.pedidoId && Number(m.pedidoId) === pedidoId && (m.tipo === "ENTRADA_PEDIDO" || m.tipo === "A_RECEBER_ENTREGADOR")));
	if (filtered.length !== existing.length) await upsertConfiguracoesFirestore([{
		chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
		valor: JSON.stringify(filtered)
	}]);
}
function computeConfirmedCaixaBalanceCents(allPedidos, movimentacoes, resetAtMs = 0) {
	const pedidosById = /* @__PURE__ */ new Map();
	for (const p of allPedidos) pedidosById.set(p.id, p);
	const persistedEntradaPedidoIds = /* @__PURE__ */ new Set();
	let entradasCents = 0;
	let saidasCents = 0;
	let devolucoesCents = 0;
	for (const m of movimentacoes) {
		const valCents = Math.max(0, toCents(m.valor));
		if (isCaixaSaldoCompromissoTipo(m.tipo)) continue;
		if (m.tipo === "ENTRADA_PEDIDO") {
			const linked = m.pedidoId ? pedidosById.get(Number(m.pedidoId)) : void 0;
			if (linked && linked.status === "CANCELADO" && !didPedidoReceiveOnlinePayment(linked)) continue;
			if (m.pedidoId) persistedEntradaPedidoIds.add(Number(m.pedidoId));
			entradasCents += valCents;
		} else if (m.tipo === "A_RECEBER_ENTREGADOR") {
			const linked = m.pedidoId ? pedidosById.get(Number(m.pedidoId)) : void 0;
			if (linked && linked.status === "CANCELADO") continue;
			if (m.pedidoId) persistedEntradaPedidoIds.add(Number(m.pedidoId));
		} else if (m.direcao === "ENTRADA") entradasCents += valCents;
		else if (m.direcao === "SAIDA") saidasCents += valCents;
		else if (m.direcao === "DEVOLUCAO") devolucoesCents += valCents;
	}
	for (const p of allPedidos) {
		if (resetAtMs > 0) {
			const pMs = Date.parse(p.createdAt || "");
			if (Number.isFinite(pMs) && pMs <= resetAtMs) continue;
		}
		if (persistedEntradaPedidoIds.has(p.id)) continue;
		if (p.status === "CANCELADO") {
			if (didPedidoReceiveOnlinePayment(p)) entradasCents += getPedidoRefundEligibility(p).paidInCaixaCents;
			continue;
		}
		if (!isPedidoConfirmedPaid(p)) continue;
		if (isPedidoCashInDriverHand(p)) continue;
		entradasCents += getPedidoEffectiveTotalCents(p);
	}
	return {
		entradasCents,
		saidasCents,
		devolucoesCents,
		saldoCents: entradasCents - saidasCents - devolucoesCents
	};
}
async function saveAdmMasterPassword(newPassword) {
	const pwdErr = validateStrongPassword(newPassword);
	if (pwdErr) throw new Error(pwdErr);
	const email = (auth.currentUser?.email || "beto.maced@gmail.com").trim().toLowerCase();
	await putDoc("settings", "admSecurity", {
		configured: true,
		passwordHash: await hashPasswordForHistory(email, newPassword),
		admEmail: email,
		updatedAt: nowIso(),
		updatedByUid: auth.currentUser?.uid ?? null
	});
	await appendRegistro("SEGURANCA_ADM", "Senha master do ADM configurada/atualizada no Firestore.");
}
var MP_SETTINGS_PATH = "settings/mercadopago";
function maskCredential(value) {
	const clean = String(value ?? "").trim();
	if (!clean) return "";
	if (clean.length <= 12) return `${clean.slice(0, 4)}••••`;
	return `${clean.slice(0, 10)}••••${clean.slice(-4)}`;
}
function buildMpSummary(raw) {
	const mode = raw?.mode === "REAL" ? "REAL" : "TESTE";
	const hasTestToken = Boolean(raw?.hasTestToken && raw?.testTokenMasked);
	const testTokenValid = Boolean(hasTestToken && raw?.testTokenValid !== false);
	const hasProdToken = Boolean(raw?.hasProdToken && raw?.prodTokenMasked);
	const prodTokenValid = Boolean(hasProdToken && raw?.prodTokenValid !== false);
	const testPublicKey = String(raw?.testPublicKey ?? "").trim();
	const prodPublicKey = String(raw?.prodPublicKey ?? "").trim();
	const hasTestPublicKey = Boolean(testPublicKey);
	const hasProdPublicKey = Boolean(prodPublicKey);
	const testPublicKeyValid = hasTestPublicKey && testPublicKey.startsWith("TEST-");
	const prodPublicKeyValid = hasProdPublicKey && prodPublicKey.startsWith("APP_USR-");
	const tokensDuplicated = Boolean(raw?.testTokenHash && raw?.prodTokenHash && raw.testTokenHash === raw.prodTokenHash);
	const publicKeysDuplicated = Boolean(hasTestPublicKey && hasProdPublicKey && testPublicKey === prodPublicKey);
	const activeTokenReady = mode === "REAL" ? prodTokenValid : testTokenValid;
	const activeTokenMasked = mode === "REAL" ? String(raw?.prodTokenMasked ?? "") : String(raw?.testTokenMasked ?? "");
	const activePublicKeyReady = mode === "REAL" ? prodPublicKeyValid : testPublicKeyValid;
	const activePublicKeyMasked = mode === "REAL" ? maskCredential(prodPublicKey) : maskCredential(testPublicKey);
	return {
		mode,
		hasTestToken,
		testTokenMasked: String(raw?.testTokenMasked ?? ""),
		testTokenValid,
		hasProdToken,
		prodTokenMasked: String(raw?.prodTokenMasked ?? ""),
		prodTokenValid,
		tokensDuplicated,
		hasTestPublicKey,
		testPublicKeyMasked: maskCredential(testPublicKey),
		testPublicKeyValid,
		hasProdPublicKey,
		prodPublicKeyMasked: maskCredential(prodPublicKey),
		prodPublicKeyValid,
		publicKeysDuplicated,
		activeTokenReady,
		activeTokenMasked,
		activePublicKeyReady,
		activePublicKeyMasked,
		activeEnvironmentLabel: mode === "REAL" ? "PRODUÇÃO" : "TESTE",
		webhookUrl: typeof window !== "undefined" ? window.location.origin : ""
	};
}
async function getStoredMpConfig() {
	try {
		const snap = await getDoc(doc(db, "settings", "mercadopago"));
		return snap.exists() ? snap.data() : {};
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, MP_SETTINGS_PATH);
	}
}
async function getMercadoPagoPublicConfigFirestore() {
	if (!auth.currentUser) return {
		mode: "TESTE",
		publicKey: "",
		pixReady: true,
		cardReady: false
	};
	try {
		const stored = await getStoredMpConfig();
		const summary = buildMpSummary(stored);
		const activePubKey = summary.mode === "REAL" ? String(stored.prodPublicKey ?? "").trim() : String(stored.testPublicKey ?? "").trim();
		return {
			mode: summary.mode,
			publicKey: activePubKey,
			pixReady: true,
			cardReady: Boolean(activePubKey)
		};
	} catch {
		return {
			mode: "TESTE",
			publicKey: "",
			pixReady: true,
			cardReady: false
		};
	}
}
async function saveMercadoPagoConfigFirestore(body) {
	const next = { ...await getStoredMpConfig() };
	if (body.mode === "TESTE" || body.mode === "REAL") next.mode = body.mode;
	else if (!next.mode) next.mode = "TESTE";
	if (body.clearTestToken) {
		next.hasTestToken = false;
		next.testTokenMasked = "";
		next.testTokenValid = false;
		next.testTokenHash = "";
	} else if (typeof body.testToken === "string" && body.testToken.trim()) {
		const tok = body.testToken.trim();
		if (!isMercadoPagoTestToken(tok)) throw new Error("Access Token de TESTE deve começar com TEST-.");
		next.hasTestToken = true;
		next.testTokenMasked = maskCredential(tok);
		next.testTokenValid = true;
		next.testTokenHash = await hashPasswordForHistory("mp-test-token", tok);
	}
	if (body.clearProdToken) {
		next.hasProdToken = false;
		next.prodTokenMasked = "";
		next.prodTokenValid = false;
		next.prodTokenHash = "";
	} else if (typeof body.prodToken === "string" && body.prodToken.trim()) {
		const tok = body.prodToken.trim();
		if (!isMercadoPagoProdToken(tok)) throw new Error("Access Token de PRODUÇÃO deve começar com APP_USR-.");
		next.hasProdToken = true;
		next.prodTokenMasked = maskCredential(tok);
		next.prodTokenValid = true;
		next.prodTokenHash = await hashPasswordForHistory("mp-prod-token", tok);
	}
	if (body.clearTestPublicKey) next.testPublicKey = "";
	else if (typeof body.testPublicKey === "string" && body.testPublicKey.trim()) next.testPublicKey = body.testPublicKey.trim();
	if (body.clearProdPublicKey) next.prodPublicKey = "";
	else if (typeof body.prodPublicKey === "string" && body.prodPublicKey.trim()) next.prodPublicKey = body.prodPublicKey.trim();
	next.updatedAt = nowIso();
	await putDoc("settings", "mercadopago", next);
	await appendRegistro("CONFIG_MERCADOPAGO", `Configuração do Mercado Pago salva (Modo: ${next.mode}).`);
	return buildMpSummary(next);
}
async function readJsonConfigArray(chave) {
	try {
		const snap = await getDoc(doc(db, "configuracoes", sanitizeConfigDocId(chave)));
		if (!snap.exists()) return [];
		const val = String(snap.data().valor ?? "");
		if (!val) return [];
		const parsed = JSON.parse(val);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
async function saveJsonConfigArray(chave, arr) {
	await upsertConfiguracoesFirestore([{
		chave,
		valor: JSON.stringify(arr)
	}]);
}
function generateGiftCode9() {
	const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
	let out = "";
	for (let i = 0; i < 9; i += 1) out += chars[Math.floor(Math.random() * 32)];
	return out;
}
function csvEscape(v) {
	const s = String(v ?? "").replace(/\r?\n/g, " ");
	if (/[",;]/.test(s)) return `"${s.replace(/"/g, "\"\"")}"`;
	return s;
}
var cachedCallerAuth = null;
function normAuthEmail(value) {
	return String(value ?? "").trim().toLowerCase();
}
function matchesCallerIdentity(docData, uid, email) {
	if (uid && (String(docData.uid || "").trim() === uid || String(docData.authUid || "").trim() === uid)) return true;
	if (email) {
		const e1 = normAuthEmail(docData.email);
		const e2 = normAuthEmail(docData.authEmail);
		if (e1 && e1 === email || e2 && e2 === email) return true;
	}
	return false;
}
async function resolveCallerAuthContext(forceRefresh = false) {
	const fbUser = auth.currentUser;
	const uid = String(fbUser?.uid || "").trim();
	const email = normAuthEmail(fbUser?.email);
	if (!uid && !email) return {
		authenticated: false,
		uid: "",
		email: "",
		isMainAdmin: false,
		isAdm: false,
		ownedLojaIds: /* @__PURE__ */ new Set(),
		ownedEntregadorIds: /* @__PURE__ */ new Set(),
		ownedClienteIds: /* @__PURE__ */ new Set()
	};
	const cacheKey = `${uid}:${email}`;
	if (!forceRefresh && cachedCallerAuth && cachedCallerAuth.key === cacheKey && cachedCallerAuth.expiresAt > Date.now()) return cachedCallerAuth.ctx;
	const [isMainAdmin, socios, colaboradores, lojas, entregadores, clientes] = await Promise.all([
		isRegisteredAdmInFirestore(uid, email).catch(() => false),
		listCollection("socios", 200).catch(() => []),
		listCollection("colaboradores", 200).catch(() => []),
		listCollection("lojas", 300).catch(() => []),
		listCollection("entregadores", 300).catch(() => []),
		listCollection("clientes", 500).catch(() => [])
	]);
	const isSocio = socios.some((s) => s.ativo !== false && email && normAuthEmail(s.email) === email);
	const isColaborador = colaboradores.some((c) => c.ativo !== false && email && normAuthEmail(c.email) === email);
	const ownedLojaIds = /* @__PURE__ */ new Set();
	for (const l of lojas) if (matchesCallerIdentity(l, uid, email)) ownedLojaIds.add(Number(l.id));
	const ownedEntregadorIds = /* @__PURE__ */ new Set();
	for (const e of entregadores) if (matchesCallerIdentity(e, uid, email)) ownedEntregadorIds.add(Number(e.id));
	const ownedClienteIds = /* @__PURE__ */ new Set();
	for (const c of clientes) if (matchesCallerIdentity(c, uid, email)) ownedClienteIds.add(Number(c.id));
	const ctx = {
		authenticated: true,
		uid,
		email,
		isMainAdmin,
		isAdm: isMainAdmin || isSocio || isColaborador,
		ownedLojaIds,
		ownedEntregadorIds,
		ownedClienteIds
	};
	cachedCallerAuth = {
		key: cacheKey,
		expiresAt: Date.now() + 8e3,
		ctx
	};
	return ctx;
}
async function requireAdmCaller(errorMsg = "Acesso negado: esta operação é exclusiva da equipe ADM.") {
	const ctx = await resolveCallerAuthContext();
	if (!ctx.authenticated || !ctx.isAdm) throw new Error(errorMsg);
	return ctx;
}
function normalizeMenuItemName(value) {
	return String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
}
/**
* Recalcula e valida preços dos itens do pedido diretamente contra o cardápio oficial da loja no Firestore,
* impedindo adulteração de preço ou quantidade negativa pelo navegador.
*/
function reconcileOrderItemsWithStoreMenu(rawItens, loja) {
	const menu = Array.isArray(loja?.cardapio) ? loja.cardapio : [];
	const sanitized = [];
	for (const raw of rawItens) {
		const qtd = Math.min(99, Math.max(0, Math.floor(Number(raw?.qtd) || 0)));
		if (qtd <= 0) continue;
		const rawName = String(raw?.nome ?? "").trim().slice(0, 140);
		if (!rawName) continue;
		const normRawName = normalizeMenuItemName(rawName);
		const matched = menu.find((m) => {
			const normMenu = normalizeMenuItemName(m.nome);
			if (!normMenu) return false;
			return normMenu === normRawName || normRawName.startsWith(`${normMenu} (`) || normRawName.startsWith(`${normMenu} -`);
		});
		let safePreco = Math.max(0, Number(raw?.preco) || 0);
		let safePesoKg = raw?.pesoKg !== void 0 && Number.isFinite(Number(raw.pesoKg)) ? Math.max(0, Number(raw.pesoKg)) : void 0;
		if (matched) {
			const basePreco = Math.max(0, Number(matched.preco) || 0);
			if (matched.pesoKg !== void 0 && Number.isFinite(Number(matched.pesoKg))) safePesoKg = Math.max(0, Number(matched.pesoKg));
			if (matched.modoMontagem === "CLIENTE_MONTA" && Array.isArray(matched.opcoesMontagem) && matched.opcoesMontagem.length > 0) {
				const escolhaNorm = normalizeMenuItemName(raw?.montagemEscolha || rawName);
				let extrasTotal = 0;
				for (const opt of matched.opcoesMontagem) {
					const optNameNorm = normalizeMenuItemName(opt.nome);
					if (optNameNorm && escolhaNorm.includes(optNameNorm)) extrasTotal += Math.max(0, Number(opt.precoAdicional ?? 0) || 0);
				}
				const computedCustom = Math.round((basePreco + extrasTotal) * 100) / 100;
				safePreco = Math.max(basePreco, computedCustom);
			} else safePreco = Math.round(basePreco * 100) / 100;
		} else safePreco = Math.round(safePreco * 100) / 100;
		sanitized.push({
			nome: rawName,
			qtd,
			preco: safePreco,
			...safePesoKg !== void 0 ? { pesoKg: safePesoKg } : {},
			...raw?.montagemEscolha ? { montagemEscolha: String(raw.montagemEscolha).trim().slice(0, 260) } : {}
		});
	}
	return sanitized;
}
async function executeFirestoreApi(rawUrl, options = {}) {
	const method = String(options.method || "GET").toUpperCase();
	const parsedUrl = new URL(rawUrl, typeof window !== "undefined" ? window.location.origin : "https://btmfood.local");
	const pathname = parsedUrl.pathname.replace(/\/+$/, "");
	const body = parseJsonBody(options.body);
	if (pathname.startsWith("/api/adm/") && pathname !== "/api/adm/password-status" && !pathname.startsWith("/api/adm/atendimentos/extrato-cliente/")) await requireAdmCaller();
	if (pathname === "/api/auth/status" && method === "GET") {
		const fbUser = auth.currentUser;
		if (!fbUser) return {
			uid: "",
			email: null,
			emailVerificado: false,
			portal: null,
			smtpConfigured: false,
			customSession: null
		};
		return {
			uid: fbUser.uid,
			email: fbUser.email,
			emailVerificado: true,
			portal: null,
			smtpConfigured: false,
			customSession: null
		};
	}
	if ((pathname === "/api/auth/send-verification" || pathname === "/api/auth/portal-resend-otp") && method === "POST") {
		if (!auth.currentUser) throw new Error("Sessão expirada. Faça login novamente para enviar o link de verificação pelo Firebase.");
		const sendRes = await sendFirebaseEmailVerificationLink(auth.currentUser);
		if (!sendRes.ok) throw new Error(sendRes.error);
		return {
			ok: true,
			sent: true
		};
	}
	if ((pathname === "/api/auth/verify-code" || pathname === "/api/auth/portal-verify-email") && method === "POST") {
		if (!auth.currentUser) throw new Error("Sessão expirada. Faça login novamente.");
		const rawCode = String(body.code ?? "").trim();
		if (rawCode && rawCode.length > 6) try {
			await applyActionCode(auth, rawCode);
		} catch (err) {
			throw new Error(formatFirebaseAuthError(err, "applyActionCode"));
		}
		await auth.currentUser.reload();
		if (!auth.currentUser.emailVerified) throw new Error("Seu e-mail ainda não foi confirmado no Firebase. Verifique seu e-mail e clique no link para confirmar.");
		return {
			ok: true,
			verified: true
		};
	}
	if (pathname === "/api/auth/change-password" && method === "POST") {
		const fbUser = auth.currentUser;
		if (!fbUser || !fbUser.email) throw new Error("Faça login novamente para alterar a senha.");
		const newPassword = String(body.newPassword ?? "");
		const currentPassword = String(body.currentPassword ?? "");
		const pwdErr = validateStrongPassword(newPassword);
		if (pwdErr) throw new Error(pwdErr);
		const emailNorm = fbUser.email.trim().toLowerCase();
		const newHash = await hashPasswordForHistory(emailNorm, newPassword);
		if (await isPasswordReusedInHistory({
			uid: fbUser.uid,
			email: emailNorm,
			passwordHash: newHash
		})) throw new Error(PASSWORD_REUSED_ERROR);
		if (currentPassword) {
			const cred = EmailAuthProvider.credential(emailNorm, currentPassword);
			await reauthenticateWithCredential(fbUser, cred);
		}
		await updatePassword(fbUser, newPassword);
		await savePasswordHashToFirestore(fbUser.uid, emailNorm, newHash);
		await setUserPasswordResetRequiredFirestore(fbUser.uid, emailNorm, false);
		return { ok: true };
	}
	if (pathname === "/api/loja/pin-status" && method === "GET") {
		const fbUser = auth.currentUser;
		if (!fbUser) return { hasPin: false };
		const snap = await getDoc(doc(db, "users", fbUser.uid));
		const data = snap.exists() ? snap.data() : null;
		return { hasPin: Boolean(data && typeof data.switchStorePinHash === "string" && data.switchStorePinHash.trim().length > 0) };
	}
	if (pathname === "/api/loja/pin" && method === "POST") {
		const fbUser = auth.currentUser;
		if (!fbUser || !fbUser.email) throw new Error("Faça login novamente para salvar seu PIN.");
		const pin = String(body.pin ?? "").replace(/\D/g, "").trim();
		if (!/^\d{4}$/.test(pin)) throw new Error("Informe um PIN válido de exatamente 4 números.");
		const emailNorm = fbUser.email.trim().toLowerCase();
		const userDocRef = doc(db, "users", fbUser.uid);
		const snap = await getDoc(userDocRef);
		const existingData = snap.exists() ? snap.data() : null;
		const alreadyHasPin = Boolean(existingData && typeof existingData.switchStorePinHash === "string" && existingData.switchStorePinHash.trim().length > 0);
		const currentPassword = String(body.currentPassword ?? "");
		if (alreadyHasPin) {
			if (!currentPassword.trim()) throw new Error("Informe sua senha de login para alterar o PIN de 4 dígitos.");
			try {
				const cred = EmailAuthProvider.credential(emailNorm, currentPassword);
				await reauthenticateWithCredential(fbUser, cred);
			} catch {
				throw new Error("Senha de login incorreta. Informe sua senha de login para alterar o PIN.");
			}
		}
		const pinHash = await hashPasswordForHistory(`store-switch-pin:${fbUser.uid}`, pin);
		await setDoc(userDocRef, {
			email: emailNorm,
			switchStorePinHash: pinHash,
			hasSwitchStorePin: true,
			switchStorePinUpdatedAt: nowIso(),
			updatedAt: serverTimestamp()
		}, { merge: true });
		return {
			ok: true,
			hasPin: true
		};
	}
	if (pathname === "/api/loja/pin/verify" && method === "POST") {
		const fbUser = auth.currentUser;
		if (!fbUser) throw new Error("Sessão expirada. Faça login novamente.");
		const pin = String(body.pin ?? "").replace(/\D/g, "").trim();
		const snap = await getDoc(doc(db, "users", fbUser.uid));
		const data = snap.exists() ? snap.data() : null;
		const storedHash = data && typeof data.switchStorePinHash === "string" ? data.switchStorePinHash.trim() : "";
		if (!storedHash) return {
			ok: true,
			hasPin: false
		};
		if (!/^\d{4}$/.test(pin)) throw new Error("PIN incorreto, tente novamente, ou trocar em configurações com senha de login");
		if (await hashPasswordForHistory(`store-switch-pin:${fbUser.uid}`, pin) !== storedHash) throw new Error("PIN incorreto, tente novamente, ou trocar em configurações com senha de login");
		return {
			ok: true,
			verified: true,
			hasPin: true
		};
	}
	const lojaPinStatusMatch = pathname.match(/^\/api\/lojas\/([^/]+)\/pin-status$/);
	if (lojaPinStatusMatch && method === "GET") {
		const lojaIdStr = decodeURIComponent(lojaPinStatusMatch[1]).trim();
		const lojaIdNum = Number(lojaIdStr);
		const lojaFound = Number.isFinite(lojaIdNum) ? await findDocById("lojas", lojaIdNum) : null;
		const pinDocId = lojaFound ? String(lojaFound.data.id) : lojaIdStr;
		const pinSnap = await getDoc(doc(db, "loja_pins", pinDocId));
		const pinData = pinSnap.exists() ? pinSnap.data() : null;
		const hasPin = Boolean(pinData?.pinHash && String(pinData.pinHash).trim().length > 0);
		const nowMs = Date.now();
		const lockedUntilIso = pinData?.lockedUntil ? String(pinData.lockedUntil) : null;
		const lockedUntilMs = lockedUntilIso ? Date.parse(lockedUntilIso) : NaN;
		const isLocked = Number.isFinite(lockedUntilMs) && lockedUntilMs > nowMs;
		const remainingLockMs = isLocked ? Math.max(0, lockedUntilMs - nowMs) : 0;
		return {
			hasPin,
			failedAttempts: isLocked ? Math.max(3, Number(pinData?.failedAttempts ?? 3)) : lockedUntilIso && Number.isFinite(lockedUntilMs) && lockedUntilMs <= nowMs ? 0 : Math.max(0, Number(pinData?.failedAttempts ?? 0)),
			locked: isLocked,
			lockedUntil: isLocked ? lockedUntilIso : null,
			remainingLockMs
		};
	}
	const lojaPinCreateMatch = pathname.match(/^\/api\/lojas\/([^/]+)\/pin\/create$/);
	if (lojaPinCreateMatch && method === "POST") {
		const lojaIdStr = decodeURIComponent(lojaPinCreateMatch[1]).trim();
		const lojaIdNum = Number(lojaIdStr);
		const lojaFound = Number.isFinite(lojaIdNum) ? await findDocById("lojas", lojaIdNum) : null;
		if (!lojaFound) throw new Error("Loja não encontrada.");
		const pin = String(body.pin ?? "").replace(/\D/g, "").trim();
		if (!/^\d{4}$/.test(pin)) throw new Error("Informe um PIN válido de exatamente 4 números.");
		const pinDocId = String(lojaFound.data.id);
		const pinRef = doc(db, "loja_pins", pinDocId);
		const existingSnap = await getDoc(pinRef);
		if (existingSnap.exists() ? String(existingSnap.data().pinHash ?? "").trim() : "") throw new Error("Esta loja já possui um PIN cadastrado. Use \"Trocar PIN da Loja\" no Perfil.");
		const pinHash = await hashPasswordForHistory(`loja-panel-pin:${pinDocId}`, pin);
		const ts = nowIso();
		await setDoc(pinRef, {
			lojaId: lojaFound.data.id,
			pinHash,
			failedAttempts: 0,
			lockedUntil: null,
			createdAt: ts,
			updatedAt: ts
		}, { merge: true });
		await putDoc("lojas", lojaFound.docId, {
			hasLojaPin: true,
			lojaPinUpdatedAt: ts
		});
		return {
			ok: true,
			hasPin: true
		};
	}
	const lojaPinVerifyMatch = pathname.match(/^\/api\/lojas\/([^/]+)\/pin\/verify$/);
	if (lojaPinVerifyMatch && method === "POST") {
		const lojaIdStr = decodeURIComponent(lojaPinVerifyMatch[1]).trim();
		const lojaIdNum = Number(lojaIdStr);
		const lojaFound = Number.isFinite(lojaIdNum) ? await findDocById("lojas", lojaIdNum) : null;
		if (!lojaFound) throw new Error("Loja não encontrada.");
		const pinDocId = String(lojaFound.data.id);
		const pinRef = doc(db, "loja_pins", pinDocId);
		const pinSnap = await getDoc(pinRef);
		const pinData = pinSnap.exists() ? pinSnap.data() : null;
		const storedHash = pinData?.pinHash ? String(pinData.pinHash).trim() : "";
		if (!storedHash) return {
			ok: false,
			verified: false,
			hasPin: false,
			needsSetup: true
		};
		const nowMs = Date.now();
		const prevLockedUntilIso = pinData?.lockedUntil ? String(pinData.lockedUntil) : null;
		const prevLockedUntilMs = prevLockedUntilIso ? Date.parse(prevLockedUntilIso) : NaN;
		if (Number.isFinite(prevLockedUntilMs) && prevLockedUntilMs > nowMs) return {
			ok: false,
			verified: false,
			locked: true,
			lockedUntil: prevLockedUntilIso,
			remainingLockMs: Math.max(0, prevLockedUntilMs - nowMs),
			attemptsLeft: 0,
			error: "PIN incorreto, tente novamente"
		};
		const pin = String(body.pin ?? "").replace(/\D/g, "").trim();
		const candidateHash = /^\d{4}$/.test(pin) ? await hashPasswordForHistory(`loja-panel-pin:${pinDocId}`, pin) : "";
		if (candidateHash && candidateHash === storedHash) {
			await setDoc(pinRef, {
				failedAttempts: 0,
				lockedUntil: null,
				lastVerifiedAt: nowIso()
			}, { merge: true });
			return {
				ok: true,
				verified: true,
				locked: false,
				lockedUntil: null,
				remainingLockMs: 0,
				attemptsLeft: 3
			};
		}
		const nextAttempts = (prevLockedUntilIso && Number.isFinite(prevLockedUntilMs) && prevLockedUntilMs <= nowMs ? 0 : Math.max(0, Number(pinData?.failedAttempts ?? 0))) + 1;
		const LOCKOUT_MS = 3e5;
		const lockedNow = nextAttempts >= 3;
		const nextLockedUntil = lockedNow ? new Date(nowMs + LOCKOUT_MS).toISOString() : null;
		await setDoc(pinRef, {
			failedAttempts: nextAttempts,
			lockedUntil: nextLockedUntil,
			updatedAt: nowIso()
		}, { merge: true });
		return {
			ok: false,
			verified: false,
			locked: lockedNow,
			lockedUntil: nextLockedUntil,
			remainingLockMs: lockedNow ? LOCKOUT_MS : 0,
			attemptsLeft: Math.max(0, 3 - nextAttempts),
			error: "PIN incorreto, tente novamente"
		};
	}
	const lojaPinChangeMatch = pathname.match(/^\/api\/lojas\/([^/]+)\/pin\/change$/);
	if (lojaPinChangeMatch && method === "POST") {
		const lojaIdStr = decodeURIComponent(lojaPinChangeMatch[1]).trim();
		const lojaIdNum = Number(lojaIdStr);
		const lojaFound = Number.isFinite(lojaIdNum) ? await findDocById("lojas", lojaIdNum) : null;
		if (!lojaFound) throw new Error("Loja não encontrada.");
		const currentPin = String(body.currentPin ?? "").replace(/\D/g, "").trim();
		const newPin = String(body.newPin ?? "").replace(/\D/g, "").trim();
		if (!/^\d{4}$/.test(newPin)) throw new Error("O novo PIN deve ter exatamente 4 números.");
		const pinDocId = String(lojaFound.data.id);
		const pinRef = doc(db, "loja_pins", pinDocId);
		const pinSnap = await getDoc(pinRef);
		const pinData = pinSnap.exists() ? pinSnap.data() : null;
		const storedHash = pinData?.pinHash ? String(pinData.pinHash).trim() : "";
		const nowMs = Date.now();
		const prevLockedUntilIso = pinData?.lockedUntil ? String(pinData.lockedUntil) : null;
		const prevLockedUntilMs = prevLockedUntilIso ? Date.parse(prevLockedUntilIso) : NaN;
		if (Number.isFinite(prevLockedUntilMs) && prevLockedUntilMs > nowMs) return {
			ok: false,
			locked: true,
			lockedUntil: prevLockedUntilIso,
			remainingLockMs: Math.max(0, prevLockedUntilMs - nowMs),
			attemptsLeft: 0,
			error: "PIN incorreto, tente novamente"
		};
		if (storedHash) {
			const currentHash = /^\d{4}$/.test(currentPin) ? await hashPasswordForHistory(`loja-panel-pin:${pinDocId}`, currentPin) : "";
			if (!currentHash || currentHash !== storedHash) {
				const nextAttempts = (prevLockedUntilIso && Number.isFinite(prevLockedUntilMs) && prevLockedUntilMs <= nowMs ? 0 : Math.max(0, Number(pinData?.failedAttempts ?? 0))) + 1;
				const LOCKOUT_MS = 3e5;
				const lockedNow = nextAttempts >= 3;
				const nextLockedUntil = lockedNow ? new Date(nowMs + LOCKOUT_MS).toISOString() : null;
				await setDoc(pinRef, {
					failedAttempts: nextAttempts,
					lockedUntil: nextLockedUntil,
					updatedAt: nowIso()
				}, { merge: true });
				return {
					ok: false,
					locked: lockedNow,
					lockedUntil: nextLockedUntil,
					remainingLockMs: lockedNow ? LOCKOUT_MS : 0,
					attemptsLeft: Math.max(0, 3 - nextAttempts),
					error: "PIN incorreto, tente novamente"
				};
			}
		}
		const nextHash = await hashPasswordForHistory(`loja-panel-pin:${pinDocId}`, newPin);
		const ts = nowIso();
		await setDoc(pinRef, {
			lojaId: lojaFound.data.id,
			pinHash: nextHash,
			failedAttempts: 0,
			lockedUntil: null,
			updatedAt: ts
		}, { merge: true });
		await putDoc("lojas", lojaFound.docId, {
			hasLojaPin: true,
			lojaPinUpdatedAt: ts
		});
		return {
			ok: true,
			hasPin: true
		};
	}
	if (pathname === "/api/public/termos" && method === "GET") return await getPublicTermsFirestore();
	if (pathname === "/api/configuracoes" && method === "GET") return (await getConfiguracoesFirestore()).filter((c) => c.chave !== CAIXA_PIN_CONFIG_KEY);
	if (pathname === "/api/configuracoes" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem alterar configurações da plataforma.");
		const safeItems = (Array.isArray(body.items) ? body.items : typeof body.chave === "string" ? [{
			chave: body.chave,
			valor: String(body.valor ?? "")
		}] : []).filter((it) => it.chave !== CAIXA_PIN_CONFIG_KEY);
		const vehicleCoverageKeys = /* @__PURE__ */ new Set([
			"veiculo_km_bicicleta",
			"veiculo_km_bike_eletrica",
			"veiculo_km_moto",
			"veiculo_km_carro"
		]);
		const coverageKeys = /* @__PURE__ */ new Set([
			"raio_entregador_km",
			"cobertura_entrega_km",
			...vehicleCoverageKeys
		]);
		const coverageItems = safeItems.filter((it) => coverageKeys.has(it.chave));
		if (coverageItems.length > 0) {
			if (!await verifyCaixaPinFirestore(body.pin)) throw new Error("PIN ADM de 4 dígitos incorreto ou não informado para salvar a área de cobertura.");
			for (const item of coverageItems) if (vehicleCoverageKeys.has(item.chave)) {
				const parsedVehicleKm = normalizeVehicleCoverageKm(item.valor);
				if (parsedVehicleKm === null) throw new Error("Alcance por veículo inválido. Informe um valor entre 0,5 e 100 km.");
				item.valor = String(parsedVehicleKm);
			} else {
				const parsedKm = normalizeOptionalCoverageKm(item.valor);
				if (parsedKm === null) throw new Error("Distância de cobertura inválida. Informe um valor entre 1 e 100 km.");
				item.valor = String(parsedKm);
			}
		}
		const saved = await upsertConfiguracoesFirestore(safeItems);
		if (coverageItems.length > 0) {
			const keyLabels = {
				raio_entregador_km: "Teto entregador",
				cobertura_entrega_km: "Radar lojas",
				veiculo_km_bicicleta: "Bicicleta",
				veiculo_km_bike_eletrica: "Bike elétrica",
				veiculo_km_moto: "Moto",
				veiculo_km_carro: "Carro"
			};
			await appendRegistro("COBERTURA_GLOBAL_ATUALIZADA", `Cobertura global e alcance por veículo atualizados com PIN ADM (${coverageItems.map((it) => `${keyLabels[it.chave] ?? it.chave}: ${it.valor} km`).join(" · ")}).`);
		}
		return {
			ok: true,
			items: saved
		};
	}
	if (pathname === "/api/adm/password-status" && method === "GET") return { configured: (await getAdmSecurityDoc()).configured };
	if (pathname === "/api/adm/password-config" && method === "GET") {
		const sec = await getAdmSecurityDoc();
		return {
			configured: sec.configured,
			currentPassword: null,
			admEmail: sec.admEmail
		};
	}
	if (pathname === "/api/adm/verify-password" && method === "POST") {
		if (!await verifyAdmMasterPassword(String(body.password ?? ""))) throw new Error("Senha ADM incorreta.");
		return { ok: true };
	}
	if (pathname === "/api/adm/set-master-password" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem alterar a senha master ADM.");
		await saveAdmMasterPassword(String(body.newPassword ?? ""));
		return {
			ok: true,
			configured: true
		};
	}
	if (pathname === "/api/adm/reset-temp-password" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem gerar senha provisória.");
		const entityType = String(body.entityType ?? "").toUpperCase();
		const id = Number(body.id);
		const tempPassword = `Btm${Math.floor(1e5 + Math.random() * 9e5)}`;
		const colName = {
			LOJA: "lojas",
			ENTREGADOR: "entregadores",
			COLABORADOR: "colaboradores"
		}[entityType];
		if (colName && Number.isFinite(id)) {
			const found = await findDocById(colName, id);
			if (found) {
				await putDoc(colName, found.docId, { tempPasswordGeneratedAt: nowIso() });
				if (found.data.email) await sendPasswordResetEmail(auth, found.data.email).catch(() => {});
			}
		}
		await appendRegistro("SENHA_PROVISORIA", `Senha provisória gerada para ${entityType} #${id}.`);
		return {
			ok: true,
			tempPassword
		};
	}
	if (pathname === "/api/adm/confirm-user-email" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem confirmar e-mail manualmente.");
		const portal = String(body.portal ?? "").toUpperCase();
		const targetId = Number(body.targetId ?? body.id);
		const colName = {
			LOJA: "lojas",
			ENTREGADOR: "entregadores",
			CLIENTE: "clientes",
			COLABORADOR: "colaboradores"
		}[portal];
		if (colName && Number.isFinite(targetId)) {
			const found = await findDocById(colName, targetId);
			if (found) await putDoc(colName, found.docId, { emailVerificado: true });
		}
		return { ok: true };
	}
	if (pathname === "/api/adm/mercadopago/config" && method === "GET") {
		await requireAdmCaller("Apenas administradores podem consultar configurações do Mercado Pago.");
		return buildMpSummary(await getStoredMpConfig());
	}
	if (pathname === "/api/adm/mercadopago/config" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem alterar configurações do Mercado Pago.");
		return await saveMercadoPagoConfigFirestore(body);
	}
	if (pathname === "/api/mercadopago/public-config" && method === "GET") return await getMercadoPagoPublicConfigFirestore();
	if (pathname === "/api/adm/mercadopago/test-pix" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem executar teste Pix.");
		const valor = Number(body.valor ?? 1);
		const amount = Number.isFinite(valor) && valor > 0 ? Math.round(valor * 100) / 100 : 1;
		const [cfgs, mpStored] = await Promise.all([getConfiguracoesFirestore(), getStoredMpConfig()]);
		const pixCfg = getPlatformPixConfig(cfgs);
		const summary = buildMpSummary(mpStored);
		return {
			mpPaymentId: `PIX${Date.now()}`,
			status: "pending",
			statusDetail: "pending_waiting_transfer",
			amount,
			qrCode: generatePixBrCode({
				chavePix: pixCfg.chavePix,
				valor: amount,
				nomeRecebedor: pixCfg.nomeRecebedor,
				cidade: pixCfg.cidade,
				txId: `TESTE${Date.now().toString().slice(-8)}`
			}),
			qrCodeBase64: "",
			ticketUrl: "",
			dateOfExpiration: new Date(Date.now() + 18e5).toISOString(),
			mode: summary.mode,
			tokenMasked: summary.activeTokenMasked || pixCfg.chavePix
		};
	}
	if (pathname === "/api/adm/finance/settle" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem liquidar repasses financeiros.");
		const admPassword = String(body.admPassword ?? "");
		if (admPassword) {
			if (!await verifyAdmMasterPassword(admPassword)) throw new Error("Senha ADM incorreta.");
		}
		const tipo = String(body.tipo ?? "").toUpperCase();
		const id = Number(body.id);
		const action = String(body.action ?? "").toUpperCase();
		const requestedAmount = body.amount !== void 0 && body.amount !== null && body.amount !== "" ? Number(body.amount) : void 0;
		const colName = tipo === "LOJA" ? "lojas" : "entregadores";
		const found = await findDocById(colName, id);
		if (!found) throw new Error(`${tipo === "LOJA" ? "Loja" : "Entregador"} não encontrado.`);
		const targetRef = doc(db, colName, found.docId);
		const settledCents = await runTransaction(db, async (tx) => {
			const snap = await tx.get(targetRef);
			if (!snap.exists()) throw new Error(`${tipo === "LOJA" ? "Loja" : "Entregador"} não encontrado.`);
			const fresh = snap.data();
			const freshReceberCents = Math.max(0, toCents(fresh.saldoReceber));
			const freshDevedorCents = Math.max(0, toCents(fresh.saldoDevedor));
			const freshTotalPagoCents = Math.max(0, toCents(fresh.totalPago));
			if (action === "PAGAR") {
				const payCents = requestedAmount !== void 0 && Number.isFinite(requestedAmount) && requestedAmount > 0 ? Math.min(freshReceberCents, toCents(requestedAmount)) : freshReceberCents;
				if (payCents <= 0) throw new Error("Não há saldo a pagar para este cadastro.");
				tx.set(targetRef, {
					saldoReceber: fromCents(Math.max(0, freshReceberCents - payCents)).toFixed(2),
					totalPago: fromCents(freshTotalPagoCents + payCents).toFixed(2),
					updatedAt: nowIso()
				}, { merge: true });
				return payCents;
			}
			const recvCents = requestedAmount !== void 0 && Number.isFinite(requestedAmount) && requestedAmount > 0 ? Math.min(freshDevedorCents, toCents(requestedAmount)) : freshDevedorCents;
			if (recvCents <= 0) throw new Error("Não há saldo devedor para receber deste cadastro.");
			tx.set(targetRef, {
				saldoDevedor: fromCents(Math.max(0, freshDevedorCents - recvCents)).toFixed(2),
				updatedAt: nowIso()
			}, { merge: true });
			return recvCents;
		});
		if (action === "PAGAR") {
			const cfgs = await getConfiguracoesFirestore();
			const existingMovs = parseCaixaMovimentacoes(cfgs);
			const valStr = fromCents(settledCents).toFixed(2);
			const mov = {
				id: `cx-settle-${tipo.toLowerCase()}-${id}-${Date.now()}`,
				tipo: tipo === "LOJA" ? "PAGAMENTO_LOJA" : "PAGAMENTO_ENTREGADOR",
				direcao: "SAIDA",
				valor: valStr,
				dataHora: nowIso(),
				quemFez: String(body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").trim(),
				paraQuem: found.data.nome,
				motivo: tipo === "LOJA" ? `Saída - Repasse Lojista - R$ ${valStr.replace(".", ",")}` : `Saída - Repasse Entregador - R$ ${valStr.replace(".", ",")}`,
				formaPagamento: "Pix",
				status: "PAGO",
				alvoTipo: tipo === "LOJA" ? "LOJA" : "ENTREGADOR",
				alvoId: id,
				...tipo === "LOJA" ? {
					lojaId: id,
					lojaNome: found.data.nome
				} : {},
				...found.data.cidade ? { cidade: found.data.cidade } : {}
			};
			await saveJsonConfigArray(CAIXA_MOVIMENTACOES_CONFIG_KEY, [mov, ...existingMovs].slice(0, 1500));
			await appendRegistro(`REPASSE_${tipo}`, `Pagamento de repasse para ${found.data.nome} (${tipo} #${id}).`, valStr);
		} else {
			const cfgs = await getConfiguracoesFirestore();
			const existingMovs = parseCaixaMovimentacoes(cfgs);
			const valStr = fromCents(settledCents).toFixed(2);
			const mov = {
				id: `cx-recv-${tipo.toLowerCase()}-${id}-${Date.now()}`,
				tipo: tipo === "LOJA" ? "RECEBIMENTO_LOJA" : "RECEBIMENTO_ENTREGADOR",
				direcao: "ENTRADA",
				valor: valStr,
				dataHora: nowIso(),
				quemFez: String(body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").trim(),
				paraQuem: `Caixa BTMFood (${found.data.nome})`,
				motivo: tipo === "LOJA" ? `Recebimento de débito - Lojista ${found.data.nome} - R$ ${valStr.replace(".", ",")}` : `Recebimento de débito - Entregador ${found.data.nome} - R$ ${valStr.replace(".", ",")}`,
				formaPagamento: "Pix",
				status: "RECEBIDO",
				alvoTipo: tipo === "LOJA" ? "LOJA" : "ENTREGADOR",
				alvoId: id,
				...tipo === "LOJA" ? {
					lojaId: id,
					lojaNome: found.data.nome
				} : {},
				...found.data.cidade ? { cidade: found.data.cidade } : {}
			};
			await saveJsonConfigArray(CAIXA_MOVIMENTACOES_CONFIG_KEY, [mov, ...existingMovs].slice(0, 1500));
			await appendRegistro(`RECEBIMENTO_${tipo}`, `Recebimento de débito de ${found.data.nome} (${tipo} #${id}) lançado como entrada no Caixa.`, valStr);
		}
		return { ok: true };
	}
	if (pathname === "/api/adm/caixa/pin" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem alterar o PIN do Caixa.");
		const currentPin = String(body.currentPin ?? "").trim();
		const newPin = String(body.newPin ?? "").trim();
		const confirmPin = String(body.confirmPin ?? newPin).trim();
		const admNome = String(body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").trim();
		if (!/^\d{4}$/.test(newPin)) throw new Error("O novo PIN deve conter exatamente 4 dígitos numéricos.");
		if (newPin !== confirmPin) throw new Error("A confirmação do novo PIN não confere.");
		await updateCaixaPinFirestore(currentPin, newPin);
		await appendRegistro("CAIXA_PIN_ALTERADO", `${admNome} alterou o PIN de 4 dígitos de pagamento do Caixa.`);
		return { ok: true };
	}
	if (pathname === "/api/adm/caixa/migrar-entradas" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem migrar entradas do Caixa.");
		const admNome = String(body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").trim();
		const [allPedidos, allLojas, cfgs] = await Promise.all([
			listCollection("pedidos", 1e3),
			listCollection("lojas", 300),
			getConfiguracoesFirestore()
		]);
		const lojaMap = /* @__PURE__ */ new Map();
		for (const l of allLojas) lojaMap.set(l.id, l);
		const existing = parseCaixaMovimentacoes(cfgs);
		const resetAtMs = parseCaixaResetAtMs(cfgs);
		const existingPedidoIds = /* @__PURE__ */ new Set();
		for (const m of existing) if ((m.tipo === "ENTRADA_PEDIDO" || m.tipo === "A_RECEBER_ENTREGADOR") && m.pedidoId) existingPedidoIds.add(Number(m.pedidoId));
		const added = [];
		let totalMigradoCents = 0;
		for (const p of allPedidos) {
			if (resetAtMs > 0) {
				const pMs = Date.parse(p.createdAt || "");
				if (Number.isFinite(pMs) && pMs <= resetAtMs) continue;
			}
			if (existingPedidoIds.has(p.id)) continue;
			const mov = buildPedidoCaixaEntradaMov(p, lojaMap.get(p.lojaId) ?? null);
			if (!mov) continue;
			added.push(mov);
			if (mov.tipo === "ENTRADA_PEDIDO") totalMigradoCents += toCents(mov.valor);
		}
		if (added.length > 0) {
			const nextList = [...added, ...existing].sort((a, b) => Date.parse(b.dataHora || "") - Date.parse(a.dataHora || "")).slice(0, 1500);
			await upsertConfiguracoesFirestore([{
				chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
				valor: JSON.stringify(nextList)
			}]);
			await appendRegistro("CAIXA_MIGRACAO_ENTRADAS", `${admNome} migrou ${added.length} pedido(s) pago(s) antigo(s) para Entradas do Caixa (Total em caixa: R$ ${fromCents(totalMigradoCents).toFixed(2)}).`, fromCents(totalMigradoCents).toFixed(2));
		}
		return {
			ok: true,
			migrados: added.length,
			totalMigrado: fromCents(totalMigradoCents).toFixed(2)
		};
	}
	if (pathname === "/api/adm/caixa/limpar-saldos" && method === "POST") {
		const currentUser = auth.currentUser;
		if (!currentUser) throw new Error("Faça login como ADM para limpar os saldos.");
		if (!await verifyCaixaPinFirestore(body.pin)) throw new Error("PIN de pagamento (4 dígitos) incorreto.");
		if (String(body.confirmacao ?? "").trim().toUpperCase() !== "ZERAR") throw new Error("Digite ZERAR para confirmar a limpeza dos saldos.");
		const zerarClientes = Boolean(body.zerarClientes);
		const admNome = String(body.admNome || currentUser.displayName || currentUser.email || "ADM").trim();
		const resetIso = nowIso();
		const [lojasList, entsList, pedidosList, clientesList] = await Promise.all([
			listCollection("lojas", 500),
			listCollection("entregadores", 500),
			listCollection("pedidos", 1e3),
			zerarClientes ? listCollection("clientes", 1e3) : Promise.resolve([])
		]);
		const commitUpdatesInChunks = async (colName, items) => {
			for (let i = 0; i < items.length; i += 350) {
				const chunk = items.slice(i, i + 350);
				const batch = writeBatch(db);
				for (const item of chunk) batch.set(doc(db, colName, String(item.id)), item.patch, { merge: true });
				await batch.commit();
			}
		};
		await commitUpdatesInChunks("lojas", lojasList.map((l) => ({
			id: l.id,
			patch: {
				saldoReceber: "0.00",
				saldoDevedor: "0.00",
				totalPago: "0.00"
			}
		})));
		await commitUpdatesInChunks("entregadores", entsList.map((e) => ({
			id: e.id,
			patch: {
				saldoReceber: "0.00",
				saldoDevedor: "0.00",
				totalPago: "0.00"
			}
		})));
		await commitUpdatesInChunks("pedidos", pedidosList.filter((p) => !p.pagoLoja || !p.pagoEntregador).map((p) => ({
			id: p.id,
			patch: {
				pagoLoja: true,
				pagoEntregador: true
			}
		})));
		if (zerarClientes && clientesList.length > 0) {
			await commitUpdatesInChunks("clientes", clientesList.map((c) => ({
				id: c.id,
				patch: {
					saldoCreditos: "0.00",
					saldoBTM: 0,
					updatedAt: resetIso
				}
			})));
			const userIdsToZero = Array.from(new Set(clientesList.map((c) => {
				const raw = c;
				return String(raw.uid || raw.authUid || "").trim();
			}).filter(Boolean)));
			if (userIdsToZero.length > 0) await commitUpdatesInChunks("users", userIdsToZero.map((uid) => ({
				id: uid,
				patch: {
					saldoCreditos: "0.00",
					saldoBTM: 0,
					updatedAt: resetIso
				}
			})));
		}
		await upsertConfiguracoesFirestore([{
			chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
			valor: "[]"
		}, {
			chave: CAIXA_RESET_AT_CONFIG_KEY,
			valor: resetIso
		}]);
		await appendRegistro("CAIXA_LIMPAR_SALDOS", `${admNome} zerou todos os saldos do Caixa, ${lojasList.length} loja(s), ${entsList.length} entregador(es)${zerarClientes ? ` e ${clientesList.length} cliente(s)` : ""} para começar do zero.`, "0.00");
		return {
			ok: true,
			resetAt: resetIso,
			lojasZeradas: lojasList.length,
			entregadoresZerados: entsList.length,
			clientesZerados: zerarClientes ? clientesList.length : 0
		};
	}
	if (pathname === "/api/adm/caixa/pagar" && method === "POST") {
		if (!await verifyCaixaPinFirestore(body.pin)) throw new Error("PIN de pagamento (4 dígitos) incorreto.");
		const tipo = String(body.tipo ?? "").toUpperCase();
		const id = Number(body.id);
		if (!["LOJA", "ENTREGADOR"].includes(tipo) || !Number.isInteger(id) || id <= 0) throw new Error("Dados inválidos para pagamento no Caixa.");
		const formaRaw = String(body.formaPagamento ?? "Pix").trim();
		const formaPagamento = formaRaw === "Dinheiro" || formaRaw === "Transferência" ? formaRaw : "Pix";
		const admNome = String(body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").trim();
		const colName = tipo === "LOJA" ? "lojas" : "entregadores";
		const [found, allPedidos, cfgs] = await Promise.all([
			findDocById(colName, id),
			listCollection("pedidos", 1e3),
			getConfiguracoesFirestore()
		]);
		if (!found) throw new Error(`${tipo === "LOJA" ? "Loja" : "Entregador"} não encontrado.`);
		const curReceberCents = Math.max(0, toCents(found.data.saldoReceber));
		Math.max(0, toCents(found.data.totalPago));
		const requestedValor = body.valor !== void 0 && body.valor !== null && body.valor !== "" ? Number(String(body.valor).replace(",", ".")) : void 0;
		const payCents = requestedValor !== void 0 && Number.isFinite(requestedValor) && requestedValor > 0 ? Math.min(curReceberCents, toCents(requestedValor)) : curReceberCents;
		if (payCents <= 0) throw new Error("Não há saldo a pagar para este cadastro.");
		const existing = parseCaixaMovimentacoes(cfgs);
		const balance = computeConfirmedCaixaBalanceCents(allPedidos, existing, parseCaixaResetAtMs(cfgs));
		const linkedPedidos = allPedidos.filter((p) => tipo === "LOJA" ? p.lojaId === id : p.entregadorId === id).filter((p) => p.status !== "CANCELADO").sort((a, b) => Date.parse(b.createdAt || "") - Date.parse(a.createdAt || ""));
		const confirmedLinked = linkedPedidos.filter((p) => isPedidoConfirmedPaid(p));
		const bonusTipo = tipo === "LOJA" ? "BONUS_SALDO_LOJA" : "BONUS_SALDO_ENTREGADOR";
		const hasManualBonus = existing.some((m) => m.tipo === bonusTipo && m.alvoTipo === tipo && m.alvoId === id);
		if (linkedPedidos.length > 0 && confirmedLinked.length === 0 && !hasManualBonus) throw new Error("Pagamento bloqueado: o pagamento do cliente ainda não foi confirmado no Caixa.");
		if (balance.saldoCents < payCents) throw new Error(`Pagamento bloqueado: saldo confirmado em Caixa insuficiente (disponível: R$ ${fromCents(balance.saldoCents).toFixed(2).replace(".", ",")}). Confirme a entrada do pedido do cliente antes de repassar.`);
		const pedidosRef = confirmedLinked.slice(0, 10).map((p) => ({
			pedidoId: p.id,
			clienteNome: String(p.clienteNome || "Cliente").trim() || "Cliente",
			valorTotal: fromCents(getPedidoEffectiveTotalCents(p)).toFixed(2),
			formaPagamento: formatCaixaFormaFromPedido(p),
			entrouNoCaixa: !isPedidoCashInDriverHand(p)
		}));
		const clientePrincipal = pedidosRef[0]?.clienteNome || "";
		const clienteResumo = pedidosRef.length > 1 ? `${clientePrincipal} (+${pedidosRef.length - 1})` : clientePrincipal;
		const totalClientePagoCents = pedidosRef.reduce((sum, ref) => sum + toCents(ref.valorTotal), 0);
		const targetRef = doc(db, colName, found.docId);
		const txPaidCents = await runTransaction(db, async (tx) => {
			const freshSnap = await tx.get(targetRef);
			if (!freshSnap.exists()) throw new Error(`${tipo === "LOJA" ? "Loja" : "Entregador"} não encontrado.`);
			const freshData = freshSnap.data();
			const freshReceberCents = Math.max(0, toCents(freshData.saldoReceber));
			const freshTotalPagoCents = Math.max(0, toCents(freshData.totalPago));
			const actualPayCents = Math.min(freshReceberCents, payCents);
			if (actualPayCents <= 0) throw new Error("Este saldo já foi pago. Atualize a tela.");
			tx.set(targetRef, {
				saldoReceber: fromCents(Math.max(0, freshReceberCents - actualPayCents)).toFixed(2),
				totalPago: fromCents(freshTotalPagoCents + actualPayCents).toFixed(2)
			}, { merge: true });
			return actualPayCents;
		});
		const finalValorStr = fromCents(txPaidCents).toFixed(2);
		const finalValorBr = finalValorStr.replace(".", ",");
		const finalMotivo = String(body.motivo ?? "").trim() || (tipo === "LOJA" ? `Saída - Repasse Lojista - R$ ${finalValorBr}` : `Saída - Repasse Entregador - R$ ${finalValorBr}`);
		const mov = {
			id: `cx-${Date.now()}-${Math.floor(Math.random() * 9e3 + 1e3)}`,
			tipo: tipo === "LOJA" ? "PAGAMENTO_LOJA" : "PAGAMENTO_ENTREGADOR",
			direcao: "SAIDA",
			valor: finalValorStr,
			dataHora: nowIso(),
			quemFez: admNome,
			paraQuem: found.data.nome,
			motivo: finalMotivo,
			formaPagamento,
			status: "PAGO",
			alvoId: found.data.id,
			alvoTipo: tipo === "LOJA" ? "LOJA" : "ENTREGADOR",
			cidade: found.data.cidade || "",
			clienteNome: clienteResumo || void 0,
			valorClientePago: totalClientePagoCents > 0 ? fromCents(totalClientePagoCents).toFixed(2) : void 0,
			pedidosRef: pedidosRef.length > 0 ? pedidosRef : void 0
		};
		const nextList = [mov, ...existing].slice(0, 1500);
		await upsertConfiguracoesFirestore([{
			chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
			valor: JSON.stringify(nextList)
		}]);
		await appendRegistro(tipo === "LOJA" ? "CAIXA_PAGAMENTO_LOJA" : "CAIXA_PAGAMENTO_ENTREGADOR", `${admNome} pagou R$ ${finalValorStr} para ${found.data.nome} via ${formaPagamento}.${clienteResumo ? ` Cliente ${clienteResumo} pagou R$ ${fromCents(totalClientePagoCents).toFixed(2)}.` : ""} Motivo: ${finalMotivo}`, finalValorStr);
		return {
			ok: true,
			movimentacao: mov
		};
	}
	if (pathname === "/api/adm/caixa/receber-debito" && method === "POST") {
		if (!await verifyCaixaPinFirestore(body.pin)) throw new Error("PIN de pagamento (4 dígitos) incorreto.");
		const tipo = String(body.tipo ?? "").toUpperCase();
		const id = Number(body.id);
		const rawValor = Number(String(body.valor ?? "").replace(",", "."));
		const formaRaw = String(body.formaPagamento ?? "Pix").trim();
		const formaPagamento = formaRaw === "Dinheiro" || formaRaw === "Transferência" ? formaRaw : "Pix";
		const admNome = String(body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").trim();
		if (tipo !== "LOJA" && tipo !== "ENTREGADOR") throw new Error("Tipo inválido (LOJA ou ENTREGADOR).");
		if (!Number.isInteger(id) || id <= 0) throw new Error("ID inválido.");
		if (!Number.isFinite(rawValor) || rawValor <= 0) throw new Error("Informe um valor válido maior que zero.");
		const colName = tipo === "LOJA" ? "lojas" : "entregadores";
		const found = await findDocById(colName, id);
		if (!found) throw new Error(`${tipo === "LOJA" ? "Loja" : "Entregador"} não encontrado.`);
		const reqCents = toCents(rawValor);
		const targetRef = doc(db, colName, found.docId);
		const txReceivedCents = await runTransaction(db, async (tx) => {
			const freshSnap = await tx.get(targetRef);
			if (!freshSnap.exists()) throw new Error(`${tipo === "LOJA" ? "Loja" : "Entregador"} não encontrado.`);
			const freshData = freshSnap.data();
			const freshDevedorCents = Math.max(0, toCents(freshData.saldoDevedor));
			const actualRecvCents = Math.min(freshDevedorCents, reqCents);
			if (actualRecvCents <= 0) throw new Error("Não há débito pendente para receber deste cadastro.");
			tx.set(targetRef, {
				saldoDevedor: fromCents(Math.max(0, freshDevedorCents - actualRecvCents)).toFixed(2),
				updatedAt: nowIso()
			}, { merge: true });
			return actualRecvCents;
		});
		const cfgs = await getConfiguracoesFirestore();
		const existing = parseCaixaMovimentacoes(cfgs);
		const finalValorStr = fromCents(txReceivedCents).toFixed(2);
		const finalValorBr = finalValorStr.replace(".", ",");
		const finalMotivo = String(body.motivo ?? "").trim() || (tipo === "LOJA" ? `Recebimento de débito - Lojista ${found.data.nome} - R$ ${finalValorBr}` : `Recebimento de débito - Entregador ${found.data.nome} - R$ ${finalValorBr}`);
		const mov = {
			id: `cx-recv-${Date.now()}-${Math.floor(Math.random() * 9e3 + 1e3)}`,
			tipo: tipo === "LOJA" ? "RECEBIMENTO_LOJA" : "RECEBIMENTO_ENTREGADOR",
			direcao: "ENTRADA",
			valor: finalValorStr,
			dataHora: nowIso(),
			quemFez: admNome,
			paraQuem: `Caixa BTMFood (${found.data.nome})`,
			motivo: finalMotivo,
			formaPagamento,
			status: "RECEBIDO",
			alvoId: found.data.id,
			alvoTipo: tipo === "LOJA" ? "LOJA" : "ENTREGADOR",
			...tipo === "LOJA" ? {
				lojaId: found.data.id,
				lojaNome: found.data.nome
			} : {},
			cidade: found.data.cidade || ""
		};
		const nextList = [mov, ...existing].slice(0, 1500);
		await upsertConfiguracoesFirestore([{
			chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
			valor: JSON.stringify(nextList)
		}]);
		await appendRegistro(tipo === "LOJA" ? "CAIXA_RECEBIMENTO_LOJA" : "CAIXA_RECEBIMENTO_ENTREGADOR", `${admNome} recebeu débito de R$ ${finalValorStr} de ${found.data.nome} via ${formaPagamento}. Motivo: ${finalMotivo}`, finalValorStr);
		return {
			ok: true,
			movimentacao: mov
		};
	}
	if (pathname === "/api/adm/caixa/devolver-cliente" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem registrar devolução no Caixa.");
		if (!await verifyCaixaPinFirestore(body.pin)) throw new Error("PIN de pagamento (4 dígitos) incorreto.");
		const pedidoId = Number(body.pedidoId);
		const rawValor = Number(String(body.valor ?? "").replace(",", "."));
		const motivo = String(body.motivo ?? "").trim();
		const formaRaw = String(body.formaDevolucao ?? "Pix").trim();
		const formaPagamento = formaRaw === "Estorno" || formaRaw === "Crédito no App" ? formaRaw : "Pix";
		const admNome = String(body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").trim();
		if (!Number.isInteger(pedidoId) || pedidoId <= 0) throw new Error("Pedido inválido para devolução.");
		if (!motivo || motivo.length < 3) throw new Error("Informe o motivo da devolução/reembolso.");
		if (!Number.isFinite(rawValor) || rawValor <= 0) throw new Error("Informe um valor válido maior que zero para devolução.");
		const foundPedido = await findDocById("pedidos", pedidoId);
		if (!foundPedido) throw new Error("Pedido não encontrado.");
		const pedido = foundPedido.data;
		const refundElig = getPedidoRefundEligibility(pedido);
		if (!refundElig.canRefund || refundElig.refundableCents <= 0) throw new Error(refundElig.blockedReason || "Este pedido não teve pagamento concluído pelo cliente e não pode gerar devolução.");
		const totalPedidoCents = refundElig.refundableCents;
		const valorDevolucaoCents = Math.min(totalPedidoCents, toCents(rawValor));
		if (valorDevolucaoCents <= 0) throw new Error("Valor de devolução inválido.");
		const cfgs = await getConfiguracoesFirestore();
		const existing = parseCaixaMovimentacoes(cfgs);
		if (existing.some((m) => m.tipo === "DEVOLUCAO_CLIENTE" && Number(m.pedidoId) === pedido.id)) throw new Error(`O Pedido #${pedido.id} já foi devolvido/reembolsado.`);
		const valorStr = fromCents(valorDevolucaoCents).toFixed(2);
		const [lojaFound, entFound, cliFound] = await Promise.all([
			findDocById("lojas", pedido.lojaId),
			pedido.entregadorId ? findDocById("entregadores", pedido.entregadorId) : Promise.resolve(null),
			formaPagamento === "Crédito no App" && pedido.clienteId ? resolveClienteDocForSaldo(pedido.clienteId) : Promise.resolve(null)
		]);
		const ts = nowIso();
		const pedidoRef = doc(db, "pedidos", foundPedido.docId);
		const lojaRef = lojaFound ? doc(db, "lojas", lojaFound.docId) : null;
		const entRef = entFound ? doc(db, "entregadores", entFound.docId) : null;
		const cliRef = cliFound ? doc(db, "clientes", cliFound.docId) : null;
		const resolvedCliUid = String(cliFound?.data.uid || cliFound?.data.authUid || "").trim();
		const userRef = resolvedCliUid ? doc(db, "users", resolvedCliUid) : null;
		const devolucaoLockRef = doc(db, "transacoesSaldo", `devolucao_${pedido.id}`);
		const refundTx = await runTransaction(db, async (tx) => {
			const [lockSnap, pSnap, lSnap, eSnap, cSnap] = await Promise.all([
				tx.get(devolucaoLockRef),
				tx.get(pedidoRef),
				lojaRef ? tx.get(lojaRef) : Promise.resolve(null),
				entRef ? tx.get(entRef) : Promise.resolve(null),
				cliRef ? tx.get(cliRef) : Promise.resolve(null)
			]);
			if (lockSnap.exists()) throw new Error(`O Pedido #${pedido.id} já foi devolvido/reembolsado.`);
			if (!pSnap.exists()) throw new Error("Pedido não encontrado.");
			const freshPedido = pSnap.data();
			if (freshPedido.devolucaoStatus === "DEVOLVIDO" || freshPedido.status === "DEVOLVIDO") throw new Error(`O Pedido #${pedido.id} já foi devolvido/reembolsado.`);
			const freshRefundElig = getPedidoRefundEligibility(freshPedido);
			if (!freshRefundElig.canRefund || freshRefundElig.refundableCents <= 0) throw new Error(freshRefundElig.blockedReason || "Pagamento não concluído pelo cliente. Devolução bloqueada.");
			let txDescontoLojistaCents = 0;
			let txDescontoEntregadorCents = 0;
			const pedidoPatch = {
				status: freshPedido.status === "CANCELADO" ? "CANCELADO" : "DEVOLVIDO",
				devolucaoStatus: "DEVOLVIDO",
				devolucaoResolvidaEm: ts,
				devolucaoValorAjuste: valorStr,
				updatedAt: ts
			};
			let remainingRefundCents = valorDevolucaoCents;
			const pedidoValorLojaCents = Math.max(0, toCents(freshPedido.valorLoja));
			if (freshPedido.pagoLoja && lojaRef && lSnap?.exists() && pedidoValorLojaCents > 0 && remainingRefundCents > 0) {
				txDescontoLojistaCents = Math.min(remainingRefundCents, pedidoValorLojaCents);
				remainingRefundCents = Math.max(0, remainingRefundCents - txDescontoLojistaCents);
				const lData = lSnap.data();
				const curLojaSaldo = Math.max(0, toCents(lData.saldoReceber));
				const curLojaDevedor = Math.max(0, toCents(lData.saldoDevedor));
				const deductedFromSaldo = Math.min(curLojaSaldo, txDescontoLojistaCents);
				const remainingDebit = Math.max(0, txDescontoLojistaCents - deductedFromSaldo);
				tx.set(lojaRef, {
					saldoReceber: fromCents(Math.max(0, curLojaSaldo - deductedFromSaldo)).toFixed(2),
					...remainingDebit > 0 ? { saldoDevedor: fromCents(curLojaDevedor + remainingDebit).toFixed(2) } : {},
					updatedAt: ts
				}, { merge: true });
				pedidoPatch.pagoLoja = false;
			}
			const pedidoValorDriverCents = Math.max(0, toCents(freshPedido.valorEntregador));
			const pedidoTipCents = freshPedido.gorjetaPaga ? Math.max(0, toCents(freshPedido.gorjetaEntregador)) : 0;
			const totalDriverCreditedCents = (freshPedido.pagoEntregador ? pedidoValorDriverCents : 0) + pedidoTipCents;
			if (freshPedido.entregadorId && entRef && eSnap?.exists() && totalDriverCreditedCents > 0 && remainingRefundCents > 0) {
				const eData = eSnap.data();
				const curEntSaldo = Math.max(0, toCents(eData.saldoReceber));
				const curEntDevedor = Math.max(0, toCents(eData.saldoDevedor));
				txDescontoEntregadorCents = Math.min(remainingRefundCents, totalDriverCreditedCents);
				remainingRefundCents = Math.max(0, remainingRefundCents - txDescontoEntregadorCents);
				const deductedEntFromSaldo = Math.min(curEntSaldo, txDescontoEntregadorCents);
				const entRemainingDebit = Math.max(0, txDescontoEntregadorCents - deductedEntFromSaldo);
				tx.set(entRef, {
					saldoReceber: fromCents(Math.max(0, curEntSaldo - deductedEntFromSaldo)).toFixed(2),
					...entRemainingDebit > 0 ? { saldoDevedor: fromCents(curEntDevedor + entRemainingDebit).toFixed(2) } : {},
					updatedAt: ts
				}, { merge: true });
				if (freshPedido.pagoEntregador) pedidoPatch.pagoEntregador = false;
			}
			let saldoAntesNum = 0;
			let saldoDepoisNum = 0;
			if (formaPagamento === "Crédito no App" && cliRef && cSnap?.exists()) {
				const curCredCents = readSaldoCentsFromClienteDoc(cSnap.data());
				const nextCredCents = curCredCents + valorDevolucaoCents;
				saldoAntesNum = fromCents(curCredCents);
				saldoDepoisNum = fromCents(nextCredCents);
				const nextCredStr = saldoDepoisNum.toFixed(2);
				tx.set(cliRef, {
					saldoCreditos: nextCredStr,
					saldoBTM: saldoDepoisNum,
					updatedAt: ts
				}, { merge: true });
				if (userRef) tx.set(userRef, {
					saldoCreditos: nextCredStr,
					saldoBTM: saldoDepoisNum,
					updatedAt: ts
				}, { merge: true });
			}
			const valorBr = valorStr.replace(".", ",");
			const saldoDepoisBr = saldoDepoisNum.toFixed(2).replace(".", ",");
			const ledgerPayload = {
				id: `devolucao_${pedido.id}`,
				tipo: "devolucao_cliente",
				clienteId: cliFound?.data.id ?? pedido.clienteId ?? null,
				clienteDocId: cliFound?.docId ?? null,
				userId: resolvedCliUid || null,
				pedidoId: pedido.id,
				valorCreditado: formaPagamento === "Crédito no App" ? fromCents(valorDevolucaoCents) : 0,
				valorDevolvido: fromCents(valorDevolucaoCents),
				formaDevolucao: formaPagamento,
				saldoAntes: saldoAntesNum,
				saldoDepois: saldoDepoisNum,
				descricao: formaPagamento === "Crédito no App" ? `Reembolso - Pedido #${pedido.id} - +R$ ${valorBr} - Saldo atual R$ ${saldoDepoisBr}` : `Devolução (${formaPagamento}) - Pedido #${pedido.id} - R$ ${valorBr}`,
				data: ts,
				createdAt: ts
			};
			tx.set(devolucaoLockRef, ledgerPayload);
			if (formaPagamento === "Crédito no App" && resolvedCliUid) {
				const userExtratoRef = doc(db, "users", resolvedCliUid, "extratoSaldo", `devolucao_${pedido.id}`);
				tx.set(userExtratoRef, ledgerPayload);
			}
			tx.set(pedidoRef, pedidoPatch, { merge: true });
			return {
				descontoLojistaCents: txDescontoLojistaCents,
				descontoEntregadorCents: txDescontoEntregadorCents
			};
		});
		const descontoLojistaCents = refundTx.descontoLojistaCents;
		const descontoEntregadorCents = refundTx.descontoEntregadorCents;
		const mov = {
			id: `cx-${Date.now()}-${Math.floor(Math.random() * 9e3 + 1e3)}`,
			tipo: "DEVOLUCAO_CLIENTE",
			direcao: "DEVOLUCAO",
			valor: valorStr,
			dataHora: nowIso(),
			quemFez: admNome,
			paraQuem: pedido.clienteNome || `Cliente #${pedido.clienteId ?? ""}`,
			motivo,
			formaPagamento,
			status: "DEVOLVIDO",
			alvoId: pedido.clienteId ?? null,
			alvoTipo: "CLIENTE",
			pedidoId: pedido.id,
			lojaId: pedido.lojaId,
			lojaNome: lojaFound?.data.nome || `Loja #${pedido.lojaId}`,
			cidade: lojaFound?.data.cidade || "",
			clienteNome: pedido.clienteNome || `Cliente #${pedido.clienteId ?? ""}`,
			valorClientePago: fromCents(totalPedidoCents).toFixed(2),
			descontoLojista: fromCents(descontoLojistaCents).toFixed(2),
			descontoEntregador: fromCents(descontoEntregadorCents).toFixed(2)
		};
		const nextList = [mov, ...existing].slice(0, 1500);
		await upsertConfiguracoesFirestore([{
			chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
			valor: JSON.stringify(nextList)
		}]);
		await appendRegistro("CAIXA_DEVOLUCAO_CLIENTE", `${admNome} devolveu R$ ${valorStr} ao cliente ${mov.paraQuem} (Pedido #${pedido.id}) via ${formaPagamento}. Desconto no lojista: R$ ${mov.descontoLojista}${descontoEntregadorCents > 0 ? ` · Desconto no entregador: R$ ${mov.descontoEntregador}` : ""}. Motivo: ${motivo}`, valorStr);
		return {
			ok: true,
			movimentacao: mov
		};
	}
	if (pathname === "/api/adm/caixa/estornar-devolucao-indevida" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem estornar devolução indevida no Caixa.");
		if (!await verifyCaixaPinFirestore(body.pin)) throw new Error("PIN de pagamento (4 dígitos) incorreto.");
		const movId = String(body.movId ?? "").trim();
		const targetPedidoId = Number(body.pedidoId ?? 0);
		const admNome = String(body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").trim();
		const cfgs = await getConfiguracoesFirestore();
		const existing = parseCaixaMovimentacoes(cfgs);
		const targetMov = existing.find((m) => m.tipo === "DEVOLUCAO_CLIENTE" && (movId && m.id === movId || targetPedidoId > 0 && Number(m.pedidoId) === targetPedidoId));
		if (!targetMov) throw new Error("Lançamento de devolução não encontrado no Caixa.");
		const resolvedPedidoId = Number(targetMov.pedidoId ?? targetPedidoId ?? 0);
		const valCents = Math.max(0, toCents(targetMov.valor));
		const descLojaCents = Math.max(0, toCents(targetMov.descontoLojista));
		const descEntCents = Math.max(0, toCents(targetMov.descontoEntregador));
		const foundPedido = resolvedPedidoId > 0 ? await findDocById("pedidos", resolvedPedidoId) : null;
		const [lojaFound, entFound, cliFound] = await Promise.all([
			foundPedido?.data.lojaId ? findDocById("lojas", foundPedido.data.lojaId) : targetMov.lojaId ? findDocById("lojas", Number(targetMov.lojaId)) : Promise.resolve(null),
			foundPedido?.data.entregadorId ? findDocById("entregadores", foundPedido.data.entregadorId) : Promise.resolve(null),
			targetMov.formaPagamento === "Crédito no App" && (foundPedido?.data.clienteId || targetMov.alvoId) ? resolveClienteDocForSaldo(Number(foundPedido?.data.clienteId || targetMov.alvoId)) : Promise.resolve(null)
		]);
		const ts = nowIso();
		const pedidoRef = foundPedido ? doc(db, "pedidos", foundPedido.docId) : null;
		const lojaRef = lojaFound ? doc(db, "lojas", lojaFound.docId) : null;
		const entRef = entFound ? doc(db, "entregadores", entFound.docId) : null;
		const cliRef = cliFound ? doc(db, "clientes", cliFound.docId) : null;
		const resolvedCliUid = String(cliFound?.data.uid || cliFound?.data.authUid || "").trim();
		const userRef = resolvedCliUid ? doc(db, "users", resolvedCliUid) : null;
		const devolucaoLockRef = resolvedPedidoId > 0 ? doc(db, "transacoesSaldo", `devolucao_${resolvedPedidoId}`) : null;
		await runTransaction(db, async (tx) => {
			const [lockSnap, pSnap, lSnap, eSnap, cSnap] = await Promise.all([
				devolucaoLockRef ? tx.get(devolucaoLockRef) : Promise.resolve(null),
				pedidoRef ? tx.get(pedidoRef) : Promise.resolve(null),
				lojaRef ? tx.get(lojaRef) : Promise.resolve(null),
				entRef ? tx.get(entRef) : Promise.resolve(null),
				cliRef ? tx.get(cliRef) : Promise.resolve(null)
			]);
			if (devolucaoLockRef && lockSnap?.exists()) tx.delete(devolucaoLockRef);
			if (targetMov.formaPagamento === "Crédito no App" && valCents > 0 && cliRef && cSnap?.exists()) {
				const curCredCents = readSaldoCentsFromClienteDoc(cSnap.data());
				const nextCredCents = Math.max(0, curCredCents - valCents);
				const nextCredNum = fromCents(nextCredCents);
				const nextCredStr = nextCredNum.toFixed(2);
				tx.set(cliRef, {
					saldoCreditos: nextCredStr,
					saldoBTM: nextCredNum,
					updatedAt: ts
				}, { merge: true });
				if (userRef) tx.set(userRef, {
					saldoCreditos: nextCredStr,
					saldoBTM: nextCredNum,
					updatedAt: ts
				}, { merge: true });
				if (resolvedCliUid && resolvedPedidoId > 0) tx.delete(doc(db, "users", resolvedCliUid, "extratoSaldo", `devolucao_${resolvedPedidoId}`));
			}
			if (descLojaCents > 0 && lojaRef && lSnap?.exists()) {
				const lData = lSnap.data();
				const curDevedor = Math.max(0, toCents(lData.saldoDevedor));
				if (curDevedor > 0) tx.set(lojaRef, {
					saldoDevedor: fromCents(Math.max(0, curDevedor - descLojaCents)).toFixed(2),
					updatedAt: ts
				}, { merge: true });
			}
			if (descEntCents > 0 && entRef && eSnap?.exists()) {
				const eData = eSnap.data();
				const curDevedor = Math.max(0, toCents(eData.saldoDevedor));
				if (curDevedor > 0) tx.set(entRef, {
					saldoDevedor: fromCents(Math.max(0, curDevedor - descEntCents)).toFixed(2),
					updatedAt: ts
				}, { merge: true });
			}
			if (pedidoRef && pSnap?.exists()) {
				const freshP = pSnap.data();
				const elig = getPedidoRefundEligibility(freshP);
				tx.set(pedidoRef, {
					status: freshP.status === "DEVOLVIDO" && !elig.wasPaid ? "CANCELADO" : freshP.status,
					devolucaoStatus: "",
					devolucaoResolvidaEm: null,
					devolucaoValorAjuste: "0.00",
					updatedAt: ts
				}, { merge: true });
			}
		});
		const nextList = existing.filter((m) => m.id !== targetMov.id);
		await upsertConfiguracoesFirestore([{
			chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
			valor: JSON.stringify(nextList)
		}]);
		const valorStr = fromCents(valCents).toFixed(2);
		await appendRegistro("CAIXA_ESTORNO_DEVOLUCAO_INDEVIDA", `${admNome} removeu devolução indevida de R$ ${valorStr} (${targetMov.formaPagamento}) do Pedido #${resolvedPedidoId} (${targetMov.paraQuem}) sem pagamento confirmado pelo cliente, restaurando o saldo do Caixa.`, valorStr);
		return {
			ok: true,
			removedMovId: targetMov.id,
			valorRestaurado: valorStr
		};
	}
	const saldoEntMatch = pathname.match(/^\/api\/adm\/entregadores\/(\d+)\/saldo$/);
	if (saldoEntMatch && method === "POST") {
		await requireAdmCaller("Apenas administradores podem ajustar saldo de entregador.");
		if (!await verifyAdmMasterPassword(String(body.admPassword ?? ""))) throw new Error("Senha ADM incorreta.");
		const entId = Number(saldoEntMatch[1]);
		const found = await findDocById("entregadores", entId);
		if (!found) throw new Error("Entregador não encontrado.");
		const antesCents = Math.max(0, toCents(found.data.saldoReceber));
		const depoisCents = Math.max(0, toCents(Number(body.saldoReceber ?? 0)));
		const deltaCents = depoisCents - antesCents;
		const saldoReceber = fromCents(depoisCents).toFixed(2);
		const totalPago = toFixedMoney(Number(body.liberadoReceber ?? 0));
		const tsSaldo = nowIso();
		const quemMexeu = String(body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").trim();
		await putDoc("entregadores", found.docId, {
			saldoReceber,
			totalPago,
			updatedAt: tsSaldo
		});
		if (deltaCents !== 0) {
			const cfgsSaldo = await getConfiguracoesFirestore();
			const existingAtd = parseAtendimentoSaldoMovs(cfgsSaldo);
			const existingCaixa = parseCaixaMovimentacoes(cfgsSaldo);
			const movId = `atd-ent-saldo-${entId}-${Date.now()}`;
			const absStr = fromCents(Math.abs(deltaCents)).toFixed(2);
			const antesStr = fromCents(antesCents).toFixed(2);
			const isIncrease = deltaCents > 0;
			const atdMov = {
				id: movId,
				alvoTipo: "ENTREGADOR",
				alvoId: entId,
				alvoNome: found.data.nome,
				operacao: isIncrease ? "DAR" : "EDITAR",
				valorDelta: fromCents(deltaCents).toFixed(2),
				saldoAntes: antesStr,
				saldoDepois: saldoReceber,
				motivo: String(body.motivo ?? "").trim() || "Ajuste manual de saldo pelo ADM",
				quemMexeu,
				dataHora: tsSaldo
			};
			const caixaMov = {
				id: `cx-${movId}`,
				tipo: isIncrease ? "BONUS_SALDO_ENTREGADOR" : "AJUSTE_SALDO_ENTREGADOR",
				direcao: isIncrease ? "SAIDA" : "ENTRADA",
				valor: absStr,
				dataHora: tsSaldo,
				quemFez: quemMexeu,
				paraQuem: isIncrease ? `${found.data.nome} (Entregador)` : `Caixa BTMFood (${found.data.nome})`,
				motivo: `${isIncrease ? "Saída - Saldo adicionado ao Entregador" : "Estorno - Redução de saldo do Entregador"} ${found.data.nome} · Antes: R$ ${antesStr.replace(".", ",")} → Agora: R$ ${saldoReceber.replace(".", ",")}${atdMov.motivo ? ` · Motivo: ${atdMov.motivo}` : ""}`,
				formaPagamento: "Crédito no App",
				status: isIncrease ? "PAGO" : "RECEBIDO",
				alvoTipo: "ENTREGADOR",
				alvoId: entId,
				...found.data.cidade ? { cidade: found.data.cidade } : {}
			};
			await upsertConfiguracoesFirestore([{
				chave: ATENDIMENTO_SALDO_MOVS_CONFIG_KEY,
				valor: JSON.stringify([atdMov, ...existingAtd].slice(0, 600))
			}, {
				chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
				valor: JSON.stringify([caixaMov, ...existingCaixa].slice(0, 1500))
			}]);
		}
		await appendRegistro("AJUSTE_SALDO_ENTREGADOR", `Saldo ajustado de ${found.data.nome}: a receber R$ ${saldoReceber} / liberado R$ ${totalPago}.`, saldoReceber);
		return {
			ok: true,
			saldoReceber,
			totalPago
		};
	}
	if (pathname === "/api/adm/atendimentos/saldo" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem alterar saldos pelo painel.");
		const alvoTipo = String(body.alvoTipo ?? "").trim().toUpperCase();
		const alvoId = Number(body.alvoId);
		const operacao = String(body.operacao ?? "").trim().toUpperCase();
		const valorNum = Number(body.valor ?? 0);
		const motivoInput = String(body.motivo ?? "").trim().slice(0, 220);
		const quemMexeu = String(body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").trim().slice(0, 120);
		if (alvoTipo !== "CLIENTE" && alvoTipo !== "LOJA" && alvoTipo !== "ENTREGADOR") throw new Error("Tipo de cadastro inválido.");
		if (!Number.isInteger(alvoId) || alvoId <= 0) throw new Error("Cadastro inválido.");
		if (operacao !== "EDITAR" && operacao !== "DAR" && operacao !== "ZERAR") throw new Error("Operação de saldo inválida.");
		const valorCents = Math.max(0, toCents(valorNum));
		if (operacao === "DAR" && valorCents <= 0) throw new Error("Informe um valor maior que R$ 0,00 para dar saldo.");
		if (operacao === "EDITAR" && (!Number.isFinite(valorNum) || valorNum < 0)) throw new Error("Informe um valor válido (R$ 0,00 ou maior).");
		const ts = nowIso();
		const movId = `atd-saldo-${alvoTipo.toLowerCase()}-${alvoId}-${Date.now()}`;
		let alvoNome = "";
		let alvoCidade = "";
		let saldoAntesCents = 0;
		let saldoDepoisCents = 0;
		let deltaCents = 0;
		if (alvoTipo === "CLIENTE") {
			const found = await resolveClienteDocForSaldo(String(alvoId));
			if (!found) throw new Error("Cliente não encontrado.");
			alvoNome = found.data.nome || `Cliente #${alvoId}`;
			const clienteRef = doc(db, "clientes", found.docId);
			const resolvedUserUid = String(found.data.uid || found.data.authUid || "").trim();
			const userRef = resolvedUserUid ? doc(db, "users", resolvedUserUid) : null;
			const ledgerRef = doc(db, "transacoesSaldo", movId);
			const txRes = await runTransaction(db, async (tx) => {
				const snap = await tx.get(clienteRef);
				if (!snap.exists()) throw new Error("Cliente não encontrado.");
				const curCents = readSaldoCentsFromClienteDoc(snap.data());
				const nextCents = operacao === "DAR" ? curCents + valorCents : operacao === "ZERAR" ? 0 : valorCents;
				const dCents = nextCents - curCents;
				const nextNum = fromCents(nextCents);
				const nextStr = nextNum.toFixed(2);
				const deltaNum = fromCents(dCents);
				tx.set(clienteRef, {
					saldoCreditos: nextStr,
					saldoBTM: nextNum,
					updatedAt: ts
				}, { merge: true });
				if (userRef) tx.set(userRef, {
					saldoCreditos: nextStr,
					saldoBTM: nextNum,
					updatedAt: ts
				}, { merge: true });
				const opLabel = operacao === "DAR" ? "Crédito dado pelo ADM" : operacao === "ZERAR" ? "Saldo zerado pelo ADM" : "Saldo editado pelo ADM";
				const desc = `${opLabel} (${quemMexeu})${motivoInput ? ` · ${motivoInput}` : ""} — Antes: R$ ${fromCents(curCents).toFixed(2).replace(".", ",")} → Agora: R$ ${nextStr.replace(".", ",")}`;
				const ledgerPayload = {
					id: movId,
					tipo: operacao === "DAR" ? "credito_manual_adm" : operacao === "ZERAR" ? "zerar_saldo_adm" : "ajuste_saldo_adm",
					clienteId: found.data.id ?? alvoId,
					clienteDocId: found.docId,
					userId: resolvedUserUid || null,
					valorDelta: deltaNum,
					saldoAntes: fromCents(curCents),
					saldoDepois: nextNum,
					quemMexeu,
					motivo: motivoInput || opLabel,
					descricao: desc,
					data: ts,
					createdAt: ts
				};
				tx.set(ledgerRef, ledgerPayload);
				if (resolvedUserUid) tx.set(doc(db, "users", resolvedUserUid, "extratoSaldo", movId), ledgerPayload);
				return {
					curCents,
					nextCents,
					dCents
				};
			});
			saldoAntesCents = txRes.curCents;
			saldoDepoisCents = txRes.nextCents;
			deltaCents = txRes.dCents;
		} else {
			const colName = alvoTipo === "LOJA" ? "lojas" : "entregadores";
			const found = await findDocById(colName, alvoId);
			if (!found) throw new Error(alvoTipo === "LOJA" ? "Loja não encontrada." : "Entregador não encontrado.");
			alvoNome = found.data.nome || `${alvoTipo} #${alvoId}`;
			alvoCidade = String(found.data.cidade || "").trim();
			const targetRef = doc(db, colName, found.docId);
			const txRes = await runTransaction(db, async (tx) => {
				const snap = await tx.get(targetRef);
				if (!snap.exists()) throw new Error(alvoTipo === "LOJA" ? "Loja não encontrada." : "Entregador não encontrado.");
				const curCents = Math.max(0, toCents(snap.data().saldoReceber));
				const nextCents = operacao === "DAR" ? curCents + valorCents : operacao === "ZERAR" ? 0 : valorCents;
				const dCents = nextCents - curCents;
				tx.set(targetRef, {
					saldoReceber: fromCents(nextCents).toFixed(2),
					updatedAt: ts
				}, { merge: true });
				return {
					curCents,
					nextCents,
					dCents
				};
			});
			saldoAntesCents = txRes.curCents;
			saldoDepoisCents = txRes.nextCents;
			deltaCents = txRes.dCents;
		}
		const opText = operacao === "DAR" ? `Adicionou R$ ${fromCents(valorCents).toFixed(2).replace(".", ",")}` : operacao === "ZERAR" ? "Zerou saldo" : `Editou saldo para R$ ${fromCents(saldoDepoisCents).toFixed(2).replace(".", ",")}`;
		const mov = {
			id: movId,
			alvoTipo,
			alvoId,
			alvoNome,
			operacao,
			valorDelta: fromCents(deltaCents).toFixed(2),
			saldoAntes: fromCents(saldoAntesCents).toFixed(2),
			saldoDepois: fromCents(saldoDepoisCents).toFixed(2),
			motivo: motivoInput || opText,
			quemMexeu,
			dataHora: ts
		};
		const cfgs = await getConfiguracoesFirestore();
		const existingMovs = parseAtendimentoSaldoMovs(cfgs);
		const configUpdates = [{
			chave: ATENDIMENTO_SALDO_MOVS_CONFIG_KEY,
			valor: JSON.stringify([mov, ...existingMovs].slice(0, 600))
		}];
		if (deltaCents !== 0) {
			const existingCaixaMovs = parseCaixaMovimentacoes(cfgs);
			const isIncrease = deltaCents > 0;
			const absValorStr = fromCents(Math.abs(deltaCents)).toFixed(2);
			const alvoLabel = alvoTipo === "LOJA" ? "Loja" : alvoTipo === "ENTREGADOR" ? "Entregador" : "Cliente";
			const caixaTipo = isIncrease ? alvoTipo === "LOJA" ? "BONUS_SALDO_LOJA" : alvoTipo === "ENTREGADOR" ? "BONUS_SALDO_ENTREGADOR" : "BONUS_SALDO_CLIENTE" : alvoTipo === "LOJA" ? "AJUSTE_SALDO_LOJA" : alvoTipo === "ENTREGADOR" ? "AJUSTE_SALDO_ENTREGADOR" : "AJUSTE_SALDO_CLIENTE";
			const acaoDescricao = isIncrease ? operacao === "DAR" ? `Saída - Saldo dado (${alvoLabel})` : `Saída - Saldo adicionado (${alvoLabel})` : operacao === "ZERAR" ? `Estorno - Saldo zerado (${alvoLabel})` : `Estorno - Redução de saldo (${alvoLabel})`;
			const caixaMov = {
				id: `cx-${movId}`,
				tipo: caixaTipo,
				direcao: isIncrease ? "SAIDA" : "ENTRADA",
				valor: absValorStr,
				dataHora: ts,
				quemFez: quemMexeu,
				paraQuem: isIncrease ? `${alvoNome} (${alvoLabel})` : `Caixa BTMFood (${alvoNome})`,
				motivo: `${acaoDescricao} ${alvoNome} · Antes: R$ ${mov.saldoAntes.replace(".", ",")} → Agora: R$ ${mov.saldoDepois.replace(".", ",")}${motivoInput ? ` · Motivo: ${motivoInput}` : ""}`,
				formaPagamento: "Crédito no App",
				status: isIncrease ? "PAGO" : "RECEBIDO",
				alvoTipo,
				alvoId,
				...alvoTipo === "LOJA" ? {
					lojaId: alvoId,
					lojaNome: alvoNome
				} : {},
				...alvoTipo === "CLIENTE" ? { clienteNome: alvoNome } : {},
				...alvoCidade ? { cidade: alvoCidade } : {}
			};
			configUpdates.push({
				chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
				valor: JSON.stringify([caixaMov, ...existingCaixaMovs].slice(0, 1500))
			});
		}
		await upsertConfiguracoesFirestore(configUpdates);
		await appendRegistro(`ATENDIMENTO_SALDO_${alvoTipo}`, `[${quemMexeu}] ${opText} de ${alvoNome} (${alvoTipo} #${alvoId}) — Antes: R$ ${mov.saldoAntes.replace(".", ",")} → Agora: R$ ${mov.saldoDepois.replace(".", ",")}${motivoInput ? ` · Motivo: ${motivoInput}` : ""}`, mov.saldoDepois);
		return {
			ok: true,
			movimentacao: mov,
			saldoAntes: mov.saldoAntes,
			saldoDepois: mov.saldoDepois
		};
	}
	const cliExtratoMatch = pathname.match(/^\/api\/adm\/atendimentos\/extrato-cliente\/(\d+)$/);
	if (cliExtratoMatch && method === "GET") {
		const cliId = Number(cliExtratoMatch[1]);
		const caller = await resolveCallerAuthContext();
		if (!caller.authenticated || !caller.isAdm && !caller.ownedClienteIds.has(cliId)) throw new Error("Acesso negado: você só pode consultar o seu próprio extrato.");
		const found = await resolveClienteDocForSaldo(String(cliId));
		const resolvedUid = String(found?.data.uid || found?.data.authUid || "").trim();
		const entriesMap = /* @__PURE__ */ new Map();
		try {
			const snap = await getDocs(query(collection(db, "transacoesSaldo"), limit(DEFAULT_READ_LIMIT)));
			for (const d of snap.docs) {
				const raw = d.data();
				if (!(Number(raw.clienteId) === cliId || found?.docId && String(raw.clienteDocId ?? "") === found.docId || resolvedUid && String(raw.userId ?? "") === resolvedUid)) continue;
				const ts = String(raw.data || raw.createdAt || "");
				const rawDelta = raw.valorDelta !== void 0 ? Number(raw.valorDelta) : raw.valor !== void 0 ? Number(raw.valor) : 0;
				entriesMap.set(d.id, {
					id: d.id,
					tipo: String(raw.tipo || "movimentacao"),
					valorDelta: Number.isFinite(rawDelta) ? rawDelta : 0,
					saldoAntes: raw.saldoAntes !== void 0 ? Number(raw.saldoAntes) : void 0,
					saldoDepois: raw.saldoDepois !== void 0 ? Number(raw.saldoDepois) : void 0,
					descricao: String(raw.descricao || raw.motivo || "Movimentação de saldo"),
					quemMexeu: raw.quemMexeu ? String(raw.quemMexeu) : void 0,
					dataHora: ts,
					pedidoId: raw.pedidoId ? Number(raw.pedidoId) : null
				});
			}
		} catch {}
		if (resolvedUid) try {
			const subSnap = await getDocs(query(collection(db, "users", resolvedUid, "extratoSaldo"), limit(200)));
			for (const d of subSnap.docs) {
				if (entriesMap.has(d.id)) continue;
				const raw = d.data();
				const ts = String(raw.data || raw.createdAt || "");
				const rawDelta = raw.valorDelta !== void 0 ? Number(raw.valorDelta) : raw.valor !== void 0 ? Number(raw.valor) : 0;
				entriesMap.set(d.id, {
					id: d.id,
					tipo: String(raw.tipo || "movimentacao"),
					valorDelta: Number.isFinite(rawDelta) ? rawDelta : 0,
					saldoAntes: raw.saldoAntes !== void 0 ? Number(raw.saldoAntes) : void 0,
					saldoDepois: raw.saldoDepois !== void 0 ? Number(raw.saldoDepois) : void 0,
					descricao: String(raw.descricao || raw.motivo || "Movimentação de saldo"),
					quemMexeu: raw.quemMexeu ? String(raw.quemMexeu) : void 0,
					dataHora: ts,
					pedidoId: raw.pedidoId ? Number(raw.pedidoId) : null
				});
			}
		} catch {}
		return { items: Array.from(entriesMap.values()).sort((a, b) => Date.parse(b.dataHora || "") - Date.parse(a.dataHora || "")) };
	}
	if (pathname === "/api/adm/backup-lojas" && method === "GET") {
		const lojas = await listCollection("lojas");
		const headers = [
			"ID",
			"Nome",
			"Categoria",
			"Documento",
			"Email",
			"Endereco",
			"Cidade",
			"Estado",
			"ComissaoPct",
			"SaldoReceber",
			"TotalPago",
			"Ativa",
			"CriadoEm"
		];
		const rows = lojas.map((l) => [
			l.id,
			l.nome,
			l.categoria,
			l.documento,
			l.email,
			l.endereco,
			l.cidade ?? "",
			l.estado ?? "",
			l.comissaoPct,
			l.saldoReceber,
			l.totalPago,
			l.ativa ? "SIM" : "NAO",
			l.createdAt
		].map(csvEscape).join(";"));
		const csv = `\uFEFF${headers.join(";")}\n${rows.join("\n")}`;
		const generatedAt = nowIso();
		return {
			filename: `btmfood-backup-lojas-${generatedAt.slice(0, 10)}.csv`,
			csv,
			totalLojas: lojas.length,
			ambiente: "PRODUÇÃO",
			generatedAt
		};
	}
	if (pathname === "/api/adm/sync-lojas-geo" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem sincronizar coordenadas das lojas.");
		return {
			ok: true,
			updated: 0,
			total: (await listCollection("lojas")).length
		};
	}
	if (pathname === "/api/adm/limpar-usuarios-e-cpfs" && method === "POST") throw new Error("Limpeza em massa de usuários foi removida por segurança para proteger os dados. Exclua um cadastro por vez na aba Atendimentos.");
	if (pathname === "/api/cartoes-presente" && method === "GET") {
		const cfgs = await getConfiguracoesFirestore();
		return parseGiftCardsBtm(cfgs);
	}
	if (pathname === "/api/cartoes-presente/gerar" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem gerar cartões-presente.");
		const valor = Math.max(1, Number(body.valor ?? 50));
		const quantidade = Math.min(50, Math.max(1, Math.floor(Number(body.quantidade ?? 1))));
		const cfgs = await getConfiguracoesFirestore();
		const existing = parseGiftCardsBtm(cfgs);
		const usedCodes = new Set(existing.map((c) => c.codigo));
		const created = [];
		for (let i = 0; i < quantidade; i += 1) {
			let codigo = generateGiftCode9();
			while (usedCodes.has(codigo)) codigo = generateGiftCode9();
			usedCodes.add(codigo);
			created.push({
				id: `gc_${Date.now()}_${i}_${Math.floor(Math.random() * 999)}`,
				codigo,
				valor,
				ativo: true,
				usado: false,
				usadoPorClienteId: null,
				usadoPorNome: null,
				usadoEm: null,
				criadoEm: nowIso(),
				criadoPor: auth.currentUser?.email || "ADM"
			});
		}
		const all = [...created, ...existing];
		await saveJsonConfigArray(GIFT_CARDS_CONFIG_KEY, all);
		await appendRegistro("CARTAO_PRESENTE", `Gerados ${created.length} Cartões Presente de R$ ${valor.toFixed(2)}.`, (valor * created.length).toFixed(2));
		return {
			created,
			all
		};
	}
	const giftStatusMatch = pathname.match(/^\/api\/cartoes-presente\/([^/]+)\/status$/);
	if (giftStatusMatch && method === "PATCH") {
		await requireAdmCaller("Apenas administradores podem alterar o status de cartões-presente.");
		const cardId = decodeURIComponent(giftStatusMatch[1]);
		const cfgs = await getConfiguracoesFirestore();
		const updated = parseGiftCardsBtm(cfgs).map((c) => c.id === cardId ? {
			...c,
			ativo: Boolean(body.ativo)
		} : c);
		await saveJsonConfigArray(GIFT_CARDS_CONFIG_KEY, updated);
		return {
			ok: true,
			all: updated
		};
	}
	if (pathname === "/api/cartoes-presente/resgatar" && method === "POST") {
		const codigo = String(body.codigo ?? "").trim().toUpperCase();
		const rawClienteId = body.clienteId ?? null;
		if (!codigo) throw new Error("Informe o código do Cartão Presente.");
		const clienteFound = await resolveClienteDocForSaldo(rawClienteId);
		if (!clienteFound) throw new Error("Faça login como cliente para resgatar o Cartão Presente.");
		const giftCfgRef = doc(db, "configuracoes", GIFT_CARDS_CONFIG_KEY);
		const clienteRef = doc(db, "clientes", clienteFound.docId);
		const resolvedUserUid = String(clienteFound.data.uid || clienteFound.data.authUid || auth.currentUser?.uid || "").trim();
		const userRef = resolvedUserUid ? doc(db, "users", resolvedUserUid) : null;
		const giftLockRef = doc(db, "transacoesSaldo", `giftcard_${sanitizeConfigDocId(codigo)}`);
		const redeemResult = await runTransaction(db, async (tx) => {
			const [cfgSnap, cliSnap, lockSnap] = await Promise.all([
				tx.get(giftCfgRef),
				tx.get(clienteRef),
				tx.get(giftLockRef)
			]);
			if (lockSnap.exists()) throw new Error("Este cartão presente já foi resgatado.");
			if (!cliSnap.exists()) throw new Error("Conta de cliente não encontrada.");
			const rawValor = cfgSnap.exists() ? String(cfgSnap.data().valor ?? "[]") : "[]";
			let existing = [];
			try {
				const parsed = JSON.parse(rawValor);
				existing = Array.isArray(parsed) ? parsed : [];
			} catch {
				existing = [];
			}
			const card = existing.find((c) => String(c.codigo ?? "").trim().toUpperCase() === codigo);
			if (!card) throw new Error("Código de cartão presente inválido.");
			if (!card.ativo) throw new Error("Este cartão presente está desativado.");
			if (card.usado) throw new Error("Este cartão presente já foi resgatado.");
			const cardValorCents = Math.max(0, toCents(card.valor));
			if (cardValorCents <= 0) throw new Error("Cartão presente com valor inválido.");
			const cliData = cliSnap.data();
			const saldoAntesCents = readSaldoCentsFromClienteDoc(cliData);
			const novoSaldoCents = saldoAntesCents + cardValorCents;
			const saldoAntesNum = fromCents(saldoAntesCents);
			const novoSaldoNum = fromCents(novoSaldoCents);
			const novoSaldoStr = novoSaldoNum.toFixed(2);
			const ts = nowIso();
			const updatedCards = existing.map((c) => c.id === card.id ? {
				...c,
				usado: true,
				usadoPorClienteId: cliData.id ?? clienteFound.data.id ?? null,
				usadoPorNome: cliData.nome || auth.currentUser?.displayName || "Cliente",
				usadoEm: ts
			} : c);
			tx.set(giftCfgRef, {
				chave: GIFT_CARDS_CONFIG_KEY,
				valor: JSON.stringify(updatedCards),
				updatedAt: ts
			}, { merge: true });
			tx.set(clienteRef, {
				saldoCreditos: novoSaldoStr,
				saldoBTM: novoSaldoNum,
				updatedAt: ts
			}, { merge: true });
			if (userRef) tx.set(userRef, {
				saldoCreditos: novoSaldoStr,
				saldoBTM: novoSaldoNum,
				updatedAt: ts
			}, { merge: true });
			const valorCardNum = fromCents(cardValorCents);
			const ledgerPayload = {
				id: giftLockRef.id,
				tipo: "cartao_presente",
				clienteId: cliData.id ?? clienteFound.data.id ?? null,
				clienteDocId: clienteFound.docId,
				userId: resolvedUserUid || null,
				codigoCartao: card.codigo,
				valorCreditado: valorCardNum,
				saldoAntes: saldoAntesNum,
				saldoDepois: novoSaldoNum,
				descricao: `Cartão Presente ${card.codigo} - +R$ ${valorCardNum.toFixed(2).replace(".", ",")} - Saldo atual R$ ${novoSaldoStr.replace(".", ",")}`,
				data: ts,
				createdAt: ts
			};
			tx.set(giftLockRef, ledgerPayload);
			if (resolvedUserUid) tx.set(doc(db, "users", resolvedUserUid, "extratoSaldo", giftLockRef.id), ledgerPayload);
			return {
				codigo: card.codigo,
				valor: valorCardNum,
				novoSaldo: novoSaldoStr
			};
		});
		return {
			ok: true,
			codigo: redeemResult.codigo,
			valor: redeemResult.valor,
			novoSaldo: redeemResult.novoSaldo
		};
	}
	if (pathname === "/api/carteira/recargas" && method === "POST") {
		const clienteId = Number(body.clienteId);
		const callerRec = await resolveCallerAuthContext();
		if (!callerRec.authenticated || !callerRec.isAdm && !callerRec.ownedClienteIds.has(clienteId)) throw new Error("Acesso negado: você só pode recarregar a sua própria carteira.");
		const valor = Math.round(Number(body.valor ?? 0) * 100) / 100;
		if (!Number.isFinite(valor) || valor < 1 || valor > 5e3) throw new Error("Informe um valor válido entre R$ 1,00 e R$ 5.000,00.");
		const rawMetodo = String(body.metodo ?? "PIX").toUpperCase();
		const isCard = rawMetodo === "CARTAO" || rawMetodo === "CREDITO" || rawMetodo === "DEBITO";
		const cardTokenClean = String(body.cardToken ?? "").trim();
		if (isCard && !/^[a-zA-Z0-9_-]{16,128}$/.test(cardTokenClean)) throw new Error("Token do cartão inválido ou ausente para recarga via cartão.");
		const rawPayMethodId = String(body.paymentMethodId ?? "").trim().toLowerCase();
		if (isCard && rawPayMethodId && !/^[a-z0-9_]{2,32}$/.test(rawPayMethodId)) throw new Error("Bandeira/método do cartão inválido.");
		const metodo = isCard ? "CARTAO" : "PIX";
		const cfgs = await getConfiguracoesFirestore();
		const pixCfg = getPlatformPixConfig(cfgs);
		const id = `rec_${Date.now()}_${Math.floor(Math.random() * 999)}`;
		const qrCode = metodo === "PIX" ? generatePixBrCode({
			chavePix: pixCfg.chavePix,
			valor,
			nomeRecebedor: pixCfg.nomeRecebedor,
			cidade: pixCfg.cidade,
			txId: `REC${Date.now().toString().slice(-8)}`
		}) : "";
		const recarga = {
			id,
			clienteId,
			valor,
			metodo,
			status: isCard ? "APROVADO" : "PENDENTE",
			mpPaymentId: id,
			qrCode,
			qrCodeBase64: "",
			ticketUrl: "",
			expiraEm: new Date(Date.now() + 18e5).toISOString(),
			criadoEm: nowIso(),
			aprovadoEm: isCard ? nowIso() : null
		};
		const existing = await readJsonConfigArray(WALLET_TOPUPS_CONFIG_KEY);
		await saveJsonConfigArray(WALLET_TOPUPS_CONFIG_KEY, [recarga, ...existing].slice(0, 100));
		let novoSaldo;
		if (isCard && Number.isFinite(clienteId) && clienteId > 0) {
			const cli = await findDocById("clientes", clienteId);
			if (cli) {
				const cliRef = doc(db, "clientes", cli.docId);
				novoSaldo = await runTransaction(db, async (tx) => {
					const snap = await tx.get(cliRef);
					const nextCents = (snap.exists() ? Math.max(0, toCents(snap.data().saldoCreditos)) : 0) + toCents(valor);
					const next = fromCents(nextCents).toFixed(2);
					tx.set(cliRef, {
						saldoCreditos: next,
						saldoBTM: fromCents(nextCents),
						updatedAt: nowIso()
					}, { merge: true });
					return next;
				});
			}
		}
		return {
			payment: recarga,
			recarga,
			id: recarga.id,
			qrCode,
			status: recarga.status,
			novoSaldo
		};
	}
	const recStatusMatch = pathname.match(/^\/api\/carteira\/recargas\/([^/]+)\/status$/);
	if (recStatusMatch && method === "GET") {
		const callerRecStatus = await resolveCallerAuthContext();
		if (!callerRecStatus.authenticated) throw new Error("Acesso negado: faça login para consultar o status da recarga.");
		const recId = decodeURIComponent(recStatusMatch[1]);
		const existing = await readJsonConfigArray(WALLET_TOPUPS_CONFIG_KEY);
		const found = existing.find((r) => r.id === recId) ?? null;
		if (found && !callerRecStatus.isAdm && !callerRecStatus.ownedClienteIds.has(Number(found.clienteId))) throw new Error("Acesso negado: você só pode consultar suas próprias recargas.");
		if (found && found.status === "PENDENTE" && found.expiraEm && Number.isFinite(Date.parse(found.expiraEm)) && Date.now() > Date.parse(found.expiraEm)) {
			found.status = "CANCELADO";
			await saveJsonConfigArray(WALLET_TOPUPS_CONFIG_KEY, existing.map((r) => r.id === recId ? {
				...r,
				status: "CANCELADO"
			} : r));
		}
		return {
			payment: found,
			recarga: found,
			status: found?.status ?? "PENDENTE"
		};
	}
	const recConfirmMatch = pathname.match(/^\/api\/carteira\/recargas\/([^/]+)\/confirmar-pix$/);
	if (recConfirmMatch && method === "POST") {
		await requireAdmCaller("Apenas o ADM pode confirmar manualmente uma recarga PIX.");
		const recId = decodeURIComponent(recConfirmMatch[1]);
		const topupCfgRef = doc(db, "configuracoes", WALLET_TOPUPS_CONFIG_KEY);
		const targetPre = (await readJsonConfigArray(WALLET_TOPUPS_CONFIG_KEY)).find((r) => r.id === recId);
		if (!targetPre) throw new Error("Recarga não encontrada.");
		const cli = await findDocById("clientes", targetPre.clienteId);
		if (!cli) throw new Error("Cliente não encontrado para creditar a recarga.");
		const cliRef = doc(db, "clientes", cli.docId);
		const confirmRes = await runTransaction(db, async (tx) => {
			const [cfgSnap, cliSnap] = await Promise.all([tx.get(topupCfgRef), tx.get(cliRef)]);
			const rawVal = cfgSnap.exists() ? String(cfgSnap.data().valor ?? "[]") : "[]";
			let list = [];
			try {
				const parsed = JSON.parse(rawVal);
				list = Array.isArray(parsed) ? parsed : [];
			} catch {
				list = [];
			}
			const target = list.find((r) => r.id === recId);
			if (!target) throw new Error("Recarga não encontrada.");
			const curSaldoCents = cliSnap.exists() ? Math.max(0, toCents(cliSnap.data().saldoCreditos)) : 0;
			if (target.status === "APROVADO") return {
				payment: target,
				novoSaldo: fromCents(curSaldoCents).toFixed(2)
			};
			if (target.status === "CANCELADO") throw new Error("Este PIX de recarga expirou. Gere um novo código PIX.");
			const nextSaldoCents = curSaldoCents + toCents(target.valor);
			const nextSaldo = fromCents(nextSaldoCents).toFixed(2);
			const approvedPayment = {
				...target,
				status: "APROVADO",
				aprovadoEm: nowIso()
			};
			const updated = list.map((r) => r.id === recId ? approvedPayment : r);
			tx.set(topupCfgRef, {
				chave: WALLET_TOPUPS_CONFIG_KEY,
				valor: JSON.stringify(updated),
				updatedAt: nowIso()
			}, { merge: true });
			tx.set(cliRef, {
				saldoCreditos: nextSaldo,
				saldoBTM: fromCents(nextSaldoCents),
				updatedAt: nowIso()
			}, { merge: true });
			return {
				payment: approvedPayment,
				novoSaldo: nextSaldo
			};
		});
		return {
			ok: true,
			status: "APROVADO",
			payment: confirmRes.payment,
			novoSaldo: confirmRes.novoSaldo
		};
	}
	if (pathname === "/api/socios" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem cadastrar sócios.");
		const id = generateNumericId();
		const socio = {
			id,
			nome: String(body.nome ?? "").trim(),
			cpfCnpj: String(body.cpfCnpj ?? "").trim(),
			email: String(body.email ?? "").trim().toLowerCase(),
			telefone: String(body.telefone ?? "").trim(),
			participacaoPct: String(body.participacaoPct ?? "0"),
			cidadeTravada: String(body.cidadeTravada ?? "").trim(),
			permissoes: Array.isArray(body.permissoes) ? body.permissoes : [],
			cidadesRegras: Array.isArray(body.cidadesRegras) ? body.cidadesRegras : [],
			chavePix: String(body.chavePix ?? "").trim(),
			saldoReceber: "0.00",
			totalPago: "0.00",
			ativo: body.ativo !== false,
			createdAt: nowIso()
		};
		await putDoc("socios", String(id), socio);
		await appendRegistro("SOCIO_CRIADO", `Sócio ${socio.nome} cadastrado.`);
		return socio;
	}
	const socioMatch = pathname.match(/^\/api\/socios\/(\d+)$/);
	if (socioMatch && method === "PATCH") {
		await requireAdmCaller("Apenas administradores podem editar sócios.");
		const found = await findDocById("socios", Number(socioMatch[1]));
		if (!found) throw new Error("Sócio não encontrado.");
		const patch = stripUndefined({ ...body });
		delete patch.admPassword;
		await putDoc("socios", found.docId, patch);
		return {
			...found.data,
			...patch
		};
	}
	if (socioMatch && method === "DELETE") {
		await requireAdmCaller("Apenas administradores podem excluir sócios.");
		const id = Number(socioMatch[1]);
		if (body.admPassword) {
			if (!await verifyAdmMasterPassword(String(body.admPassword))) throw new Error("Senha ADM incorreta.");
		}
		const found = await findDocById("socios", id);
		if (found) {
			await removeDoc("socios", found.docId);
			await appendRegistro("SOCIO_EXCLUIDO", `Sócio ${found.data.nome} excluído.`);
		}
		return { ok: true };
	}
	const socioPayMatch = pathname.match(/^\/api\/socios\/(\d+)\/pagar$/);
	if (socioPayMatch && method === "POST") {
		await requireAdmCaller("Apenas administradores podem realizar repasse a sócios.");
		const id = Number(socioPayMatch[1]);
		if (body.admPassword) {
			if (!await verifyAdmMasterPassword(String(body.admPassword))) throw new Error("Senha ADM incorreta.");
		}
		const found = await findDocById("socios", id);
		if (!found) throw new Error("Sócio não encontrado.");
		const valorCents = body.valor !== void 0 && Number(body.valor) > 0 ? toCents(Number(body.valor)) : toCents(found.data.saldoReceber);
		const nextReceber = Math.max(0, toCents(found.data.saldoReceber) - valorCents);
		const nextPago = toCents(found.data.totalPago) + valorCents;
		const tsSocio = nowIso();
		await putDoc("socios", found.docId, {
			saldoReceber: fromCents(nextReceber).toFixed(2),
			totalPago: fromCents(nextPago).toFixed(2),
			updatedAt: tsSocio
		});
		if (valorCents > 0) {
			const valStr = fromCents(valorCents).toFixed(2);
			const cfgsSocio = await getConfiguracoesFirestore();
			const existingMovs = parseCaixaMovimentacoes(cfgsSocio);
			const movSocio = {
				id: `cx-socio-${id}-${Date.now()}`,
				tipo: "PAGAMENTO_SOCIO",
				direcao: "SAIDA",
				valor: valStr,
				dataHora: tsSocio,
				quemFez: String(body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").trim(),
				paraQuem: `${found.data.nome} (Sócio)`,
				motivo: `Saída - Repasse Sócio ${found.data.nome} - R$ ${valStr.replace(".", ",")}`,
				formaPagamento: "Pix",
				status: "PAGO",
				alvoId: id,
				...found.data.cidadeTravada ? { cidade: found.data.cidadeTravada } : {}
			};
			await upsertConfiguracoesFirestore([{
				chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
				valor: JSON.stringify([movSocio, ...existingMovs].slice(0, 1500))
			}]);
		}
		await appendRegistro("REPASSE_SOCIO", `Repasse pago ao sócio ${found.data.nome}.`, fromCents(valorCents).toFixed(2));
		return { ok: true };
	}
	if (pathname === "/api/colaboradores" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem cadastrar colaboradores.");
		const id = generateNumericId();
		const colab = {
			id,
			nome: String(body.nome ?? "").trim(),
			cargo: String(body.cargo ?? "Colaborador").trim(),
			username: String(body.username ?? "").trim(),
			cpf: String(body.cpf ?? "").trim(),
			endereco: String(body.endereco ?? "").trim(),
			email: String(body.email ?? "").trim().toLowerCase(),
			emailVerificado: true,
			isAdmin: Boolean(body.isAdmin),
			permissoes: Array.isArray(body.permissoes) ? body.permissoes : [],
			telefone: String(body.telefone ?? "").trim(),
			ativo: body.ativo !== false,
			createdAt: nowIso()
		};
		await putDoc("colaboradores", String(id), colab);
		await appendRegistro("COLABORADOR_CRIADO", `Colaborador ${colab.nome} cadastrado.`);
		return colab;
	}
	const colabMatch = pathname.match(/^\/api\/colaboradores\/(\d+)$/);
	if (colabMatch && method === "PATCH") {
		await requireAdmCaller("Apenas administradores podem editar colaboradores.");
		const found = await findDocById("colaboradores", Number(colabMatch[1]));
		if (!found) throw new Error("Colaborador não encontrado.");
		const patch = stripUndefined({ ...body });
		delete patch.senha;
		await putDoc("colaboradores", found.docId, patch);
		return {
			...found.data,
			...patch
		};
	}
	if (colabMatch && method === "DELETE") {
		await requireAdmCaller("Apenas administradores podem excluir colaboradores.");
		const found = await findDocById("colaboradores", Number(colabMatch[1]));
		if (found) await removeDoc("colaboradores", found.docId);
		return { ok: true };
	}
	if (pathname === "/api/lojas" && method === "POST") {
		const emailNorm = String(body.email || auth.currentUser?.email || "").trim().toLowerCase();
		const uid = String(body.uid || auth.currentUser?.uid || "").trim();
		const isAdditionalBranch = Boolean(body.isAdditionalBranch);
		const idDono = String(body.id_dono || uid || emailNorm).trim();
		const cidadeClean = String(body.cidade ?? "").trim();
		const nomeClean = String(body.nome ?? "").trim();
		const enderecoClean = String(body.endereco ?? "").trim();
		if (!nomeClean) throw new Error("Informe o nome da loja.");
		if (isAdditionalBranch && (!cidadeClean || !enderecoClean)) throw new Error("Informe a cidade e o endereço completo da nova loja.");
		const estadoClean = String(body.estado ?? "").trim().toUpperCase();
		let resolvedLat = isValidRouteCoord(body.lat, body.lng) ? Number(body.lat) : NaN;
		let resolvedLng = isValidRouteCoord(body.lat, body.lng) ? Number(body.lng) : NaN;
		if (!isValidRouteCoord(resolvedLat, resolvedLng) && (enderecoClean || cidadeClean)) {
			try {
				const qs = new URLSearchParams();
				if (enderecoClean) qs.set("endereco", enderecoClean);
				if (cidadeClean) qs.set("cidade", cidadeClean);
				if (estadoClean) qs.set("estado", estadoClean);
				const geoResp = await fetch(`/api/geocode?${qs.toString()}`, { headers: { Accept: "application/json" } });
				const ct = geoResp.headers.get("content-type") || "";
				if (geoResp.ok && ct.includes("application/json")) {
					const geoJson = await geoResp.json();
					if (isValidRouteCoord(geoJson.lat, geoJson.lng)) {
						resolvedLat = Number(geoJson.lat);
						resolvedLng = Number(geoJson.lng);
					}
				}
			} catch {}
			if (!isValidRouteCoord(resolvedLat, resolvedLng)) try {
				const qStr = [
					enderecoClean,
					cidadeClean,
					estadoClean,
					"Brasil"
				].filter(Boolean).join(", ");
				if (qStr) {
					const nomResp = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=${encodeURIComponent(qStr)}`);
					if (nomResp.ok) {
						const nomArr = await nomResp.json();
						if (isValidRouteCoord(nomArr?.[0]?.lat, nomArr?.[0]?.lon)) {
							resolvedLat = Number(nomArr[0].lat);
							resolvedLng = Number(nomArr[0].lon);
						}
					}
				}
			} catch {}
		}
		if (!isValidRouteCoord(resolvedLat, resolvedLng)) {
			if (isAdditionalBranch) throw new Error("Não foi possível identificar as coordenadas exatas desta loja. Marque o alfinete no mapa antes de cadastrar.");
			resolvedLat = ALEGRE_ES_CENTER.lat;
			resolvedLng = ALEGRE_ES_CENTER.lng;
		}
		const id = generateNumericId();
		const loja = {
			id,
			id_dono: idDono,
			nome: nomeClean,
			categoria: String(body.categoria ?? "Delivery").trim(),
			categoriaOutro: String(body.categoriaOutro ?? "").trim(),
			aprovadoAdm: body.aprovadoAdm !== false,
			imagemUrl: String(body.imagemUrl ?? "").trim(),
			endereco: enderecoClean,
			cidade: cidadeClean,
			estado: estadoClean,
			telefone: String(body.telefone ?? "").trim(),
			lat: resolvedLat,
			lng: resolvedLng,
			tempoEntrega: String(body.tempoEntrega ?? "30-45 min"),
			taxaEntrega: toFixedMoney(Number(body.taxaEntrega ?? 5)),
			comissaoPct: String(body.comissaoPct ?? "5"),
			saldoReceber: "0.00",
			saldoDevedor: "0.00",
			totalPago: "0.00",
			ativa: false,
			onlineHeartbeatMs: null,
			usaEntregadorProprio: Boolean(body.usaEntregadorProprio),
			limitePesoKg: body.limitePesoKg ? Number(body.limitePesoKg) : null,
			planoMensalista: Boolean(body.planoMensalista),
			documento: String(body.documento ?? "").trim(),
			email: emailNorm,
			emailVerificado: true,
			chavePix: String(body.chavePix ?? "").trim(),
			cardapio: Array.isArray(body.cardapio) ? body.cardapio : [],
			createdAt: nowIso()
		};
		const authEmailNorm = String(body.authEmail || auth.currentUser?.email || emailNorm).trim().toLowerCase();
		await putDoc("lojas", String(id), {
			...loja,
			id_loja: id,
			id_dono: idDono,
			uid,
			authEmail: authEmailNorm,
			authUid: uid
		});
		if (uid && !isAdditionalBranch) await putDoc("users", uid, {
			uid,
			email: emailNorm,
			authEmail: authEmailNorm,
			nome: loja.nome,
			portal: "LOJA",
			targetId: id,
			portals: { LOJA: id },
			updatedAt: nowIso()
		}).catch(() => {});
		await appendRegistro("LOJA_CRIADA", `Loja ${loja.nome}${cidadeClean ? ` (${cidadeClean})` : ""} cadastrada.`);
		return loja;
	}
	const lojaMatch = pathname.match(/^\/api\/lojas\/(\d+)$/);
	if (lojaMatch && method === "PATCH") {
		const id = Number(lojaMatch[1]);
		const caller = await resolveCallerAuthContext();
		if (!caller.authenticated || !caller.isAdm && !caller.ownedLojaIds.has(id)) throw new Error("Acesso negado: você só pode editar a sua própria loja.");
		const found = await findDocById("lojas", id);
		if (!found) throw new Error("Loja não encontrada.");
		const patch = stripUndefined({ ...body });
		delete patch.senha;
		delete patch.pin;
		delete patch.id;
		delete patch.createdAt;
		delete patch.ownerPinHash;
		delete patch.ownerPinSalt;
		if (!caller.isAdm) {
			delete patch.email;
			delete patch.saldoReceber;
			delete patch.saldoDevedor;
			delete patch.totalPago;
			delete patch.comissaoPct;
			delete patch.aprovadoAdm;
			delete patch.categoriaOutroStatus;
			delete patch.planoMensalista;
			delete patch.bloqueado;
			delete patch.emailVerificado;
			delete patch.raioEntregadorKm;
			delete patch.coberturaEntregaKm;
			delete patch.ultimaTrocaEntregaEm;
			delete patch.proximaTrocaEntregaEm;
			delete patch.proximaTrocaEntregaTexto;
			delete patch.podeTrocarEntregaHoje;
			delete patch.resetTrocaEntregaTrava;
		}
		if (patch.imagemUrl !== void 0) {
			const nextLogo = typeof patch.imagemUrl === "string" ? patch.imagemUrl.trim() : "";
			if (nextLogo) {
				const isSafeDataImg = /^data:image\/(png|jpeg|jpg|webp);base64,/i.test(nextLogo);
				const isSafeHttpsImg = /^https:\/\//i.test(nextLogo);
				if (!isSafeDataImg && !isSafeHttpsImg) throw new Error("Formato de logomarca inválido. Envie apenas uma imagem PNG, JPG ou WEBP.");
				if (nextLogo.length > 55e5) throw new Error("A imagem da logomarca é muito grande. Use um arquivo menor.");
				if (!caller.isAdm && isSafeDataImg && nextLogo !== String(found.data.imagemUrl ?? "").trim()) {
					const check = await validateStoreLogoImage(nextLogo);
					if (!check.approved) throw new Error(check.motivo);
				}
			}
			patch.imagemUrl = nextLogo;
		}
		const admResettingDeliveryCooldown = caller.isAdm && body.resetTrocaEntregaTrava === true;
		delete patch.resetTrocaEntregaTrava;
		if (admResettingDeliveryCooldown) {
			patch.ultimaTrocaEntregaEm = null;
			patch.proximaTrocaEntregaEm = null;
			patch.proximaTrocaEntregaTexto = null;
			patch.podeTrocarEntregaHoje = true;
		}
		if ("usaEntregadorProprio" in patch) {
			const nextCategoria = typeof patch.categoria === "string" && patch.categoria.trim() ? patch.categoria.trim() : found.data.categoria;
			if (isAguaEGasCategory(nextCategoria)) patch.usaEntregadorProprio = true;
			else {
				const nextOwn = Boolean(patch.usaEntregadorProprio);
				const currentOwn = Boolean(found.data.usaEntregadorProprio);
				patch.usaEntregadorProprio = nextOwn;
				if (nextOwn !== currentOwn && !caller.isAdm) {
					const cooldown = getLojaDeliverySwitchCooldown(found.data, Date.now());
					if (cooldown.locked) throw new Error(`Troca bloqueada! Você só poderá trocar o modo de entrega novamente daqui a ${cooldown.remainingLabel} (em ${cooldown.nextAllowedLabel}). Caso precise trocar antes, solicite ao Suporte.`);
					const switchedAtMs = Date.now();
					const unlockAtMs = switchedAtMs + LOJA_DELIVERY_SWITCH_COOLDOWN_MS;
					patch.ultimaTrocaEntregaEm = new Date(switchedAtMs).toISOString();
					patch.proximaTrocaEntregaEm = new Date(unlockAtMs).toISOString();
					patch.proximaTrocaEntregaTexto = formatDeliverySwitchUnlockLabel(unlockAtMs);
					patch.podeTrocarEntregaHoje = false;
				}
			}
		}
		const editingStoreCoverage = caller.isAdm && ("raioEntregadorKm" in patch || "coberturaEntregaKm" in patch);
		if (editingStoreCoverage) {
			if (!await verifyCaixaPinFirestore(body.pin)) throw new Error("PIN ADM de 4 dígitos incorreto ou não informado para salvar a cobertura desta loja.");
			if ("raioEntregadorKm" in patch) {
				const raw = patch.raioEntregadorKm;
				if (raw === null || raw === "") patch.raioEntregadorKm = null;
				else {
					const parsed = normalizeOptionalCoverageKm(raw);
					if (parsed === null) throw new Error("Informe uma cobertura do entregador válida entre 1 e 100 km.");
					patch.raioEntregadorKm = parsed;
				}
			}
			if ("coberturaEntregaKm" in patch) {
				const raw = patch.coberturaEntregaKm;
				if (raw === null || raw === "") patch.coberturaEntregaKm = null;
				else {
					const parsed = normalizeOptionalCoverageKm(raw);
					if (parsed === null) throw new Error("Informe um raio de cobertura da loja válido entre 1 e 100 km.");
					patch.coberturaEntregaKm = parsed;
				}
			}
		}
		if (patch.comissaoPct !== void 0) patch.comissaoPct = String(patch.comissaoPct);
		if (patch.taxaEntrega !== void 0) patch.taxaEntrega = toFixedMoney(Number(patch.taxaEntrega));
		if (patch.valor_inicial !== void 0) {
			const vIni = Math.max(0, Math.round(Number(patch.valor_inicial) * 100) / 100);
			if (Number.isFinite(vIni)) {
				patch.valor_inicial = vIni;
				patch.taxaEntregaModo = "FIXO";
				patch.taxaEntregaValor = vIni;
			}
		}
		if (patch.valor_por_km !== void 0) {
			const vKm = Math.max(0, Math.round(Number(patch.valor_por_km) * 100) / 100);
			if (Number.isFinite(vKm)) patch.valor_por_km = vKm;
		}
		if (patch.lat !== void 0 || patch.lng !== void 0) {
			if (isValidRouteCoord(patch.lat, patch.lng)) {
				patch.lat = Number(patch.lat);
				patch.lng = Number(patch.lng);
			} else {
				delete patch.lat;
				delete patch.lng;
			}
		} else {
			const nextEnd = typeof patch.endereco === "string" && patch.endereco.trim() ? patch.endereco.trim() : found.data.endereco;
			const nextCid = typeof patch.cidade === "string" ? patch.cidade.trim() : found.data.cidade;
			const nextEst = typeof patch.estado === "string" ? patch.estado.trim().toUpperCase() : found.data.estado;
			if ((typeof patch.endereco === "string" && nextEnd !== found.data.endereco || typeof patch.cidade === "string" && nextCid !== found.data.cidade || typeof patch.estado === "string" && nextEst !== found.data.estado) && (nextEnd || nextCid)) try {
				const qs = new URLSearchParams();
				if (nextEnd) qs.set("endereco", nextEnd);
				if (nextCid) qs.set("cidade", nextCid);
				if (nextEst) qs.set("estado", nextEst);
				const geoResp = await fetch(`/api/geocode?${qs.toString()}`, { headers: { Accept: "application/json" } });
				const ct = geoResp.headers.get("content-type") || "";
				if (geoResp.ok && ct.includes("application/json")) {
					const geoJson = await geoResp.json();
					if (isValidRouteCoord(geoJson.lat, geoJson.lng)) {
						patch.lat = Number(geoJson.lat);
						patch.lng = Number(geoJson.lng);
					}
				}
			} catch {}
		}
		if (patch.climaDeclarado !== void 0) patch.climaDeclaradoEm = nowIso();
		if ("horariosSemana" in patch) {
			if (patch.horariosSemana === null) patch.horariosSemana = null;
			else {
				const sanitizedSchedule = sanitizeLojaHorariosSemana(patch.horariosSemana);
				if (!sanitizedSchedule) throw new Error("Horário semanal inválido. Verifique os horários informados.");
				patch.horariosSemana = sanitizedSchedule;
			}
		}
		if ("inatividadeMinutos" in patch) patch.inatividadeMinutos = clampLojaInactivityMinutes(patch.inatividadeMinutos);
		if ("inatividadeAteMs" in patch) {
			const rawDeadline = Number(patch.inatividadeAteMs);
			patch.inatividadeAteMs = patch.inatividadeAteMs === null ? null : Number.isFinite(rawDeadline) && rawDeadline > 0 ? Math.round(rawDeadline) : null;
		}
		if (patch.ativa === true) {
			const nowOpenMs = Date.now();
			const configuredMin = clampLojaInactivityMinutes(patch.inatividadeMinutos ?? found.data.inatividadeMinutos);
			patch.onlineHeartbeatMs = nowOpenMs;
			patch.inatividadeMinutos = configuredMin;
			patch.inatividadeAteMs = typeof patch.inatividadeAteMs === "number" && Number.isFinite(patch.inatividadeAteMs) && patch.inatividadeAteMs > nowOpenMs ? Math.round(patch.inatividadeAteMs) : nowOpenMs + configuredMin * 60 * 1e3;
			patch.abertaEm = nowIso();
			patch.pausaMotivo = null;
			patch.pausadaEm = null;
			if (body.abertaForaDoHorario !== void 0) patch.abertaForaDoHorario = Boolean(body.abertaForaDoHorario);
			else if (!found.data.ativa) patch.abertaForaDoHorario = false;
		} else if (patch.ativa === false) {
			patch.onlineHeartbeatMs = null;
			patch.inatividadeAteMs = null;
			patch.abertaForaDoHorario = false;
			patch.pausadaEm = nowIso();
			const rawMotivo = typeof body.pausaMotivo === "string" ? body.pausaMotivo.trim() : "";
			patch.pausaMotivo = rawMotivo ? rawMotivo.slice(0, 180) : "Loja pausada manualmente";
		} else if (body.abertaForaDoHorario !== void 0) patch.abertaForaDoHorario = Boolean(body.abertaForaDoHorario);
		await putDoc("lojas", found.docId, patch);
		if (admResettingDeliveryCooldown) await appendRegistro("TRAVA_ENTREGA_LOJA_ZERADA", `ADM zerou a trava de 36 horas de troca do modo de entrega da loja ${found.data.nome}.`);
		if (editingStoreCoverage) {
			const entDesc = patch.raioEntregadorKm === null ? "padrão global" : patch.raioEntregadorKm !== void 0 ? `${patch.raioEntregadorKm} km` : found.data.raioEntregadorKm ? `${found.data.raioEntregadorKm} km` : "padrão global";
			const cobDesc = patch.coberturaEntregaKm === null ? "padrão global" : patch.coberturaEntregaKm !== void 0 ? `${patch.coberturaEntregaKm} km` : found.data.coberturaEntregaKm ? `${found.data.coberturaEntregaKm} km` : "padrão global";
			await appendRegistro("COBERTURA_LOJA_ATUALIZADA", `Cobertura da loja ${found.data.nome} atualizada com PIN ADM (Entregador: ${entDesc} · Radar/Entrega: ${cobDesc}).`);
		}
		return {
			...found.data,
			...patch
		};
	}
	if (lojaMatch && method === "DELETE") {
		await requireAdmCaller("Apenas administradores podem excluir lojas.");
		const id = Number(lojaMatch[1]);
		if (body.admPassword) {
			if (!await verifyAdmMasterPassword(String(body.admPassword))) throw new Error("Senha ADM incorreta.");
		}
		const found = await findDocById("lojas", id);
		if (found) {
			await removeDoc("lojas", found.docId);
			await appendRegistro("LOJA_EXCLUIDA", `Loja ${found.data.nome} excluída individualmente.`);
		}
		return { ok: true };
	}
	const lojaApproveMatch = pathname.match(/^\/api\/lojas\/(\d+)\/aprovar-outro$/);
	if (lojaApproveMatch && method === "POST") {
		await requireAdmCaller("Apenas administradores podem aprovar lojas.");
		const found = await findDocById("lojas", Number(lojaApproveMatch[1]));
		if (!found) throw new Error("Loja não encontrada.");
		const aprovar = body.approved !== void 0 ? Boolean(body.approved) : body.aprovar !== false;
		await putDoc("lojas", found.docId, {
			aprovadoAdm: aprovar,
			ativa: false,
			onlineHeartbeatMs: null
		});
		return { ok: true };
	}
	const lojaResetDeliveryLockMatch = pathname.match(/^\/api\/lojas\/(\d+)\/zerar-trava-entrega$/);
	if (lojaResetDeliveryLockMatch && method === "POST") {
		await requireAdmCaller("Apenas administradores podem zerar a trava de troca do modo de entrega.");
		const found = await findDocById("lojas", Number(lojaResetDeliveryLockMatch[1]));
		if (!found) throw new Error("Loja não encontrada.");
		await putDoc("lojas", found.docId, {
			ultimaTrocaEntregaEm: null,
			proximaTrocaEntregaEm: null,
			proximaTrocaEntregaTexto: null,
			podeTrocarEntregaHoje: true
		});
		await appendRegistro("TRAVA_ENTREGA_LOJA_ZERADA", `ADM zerou a trava de 36 horas de troca do modo de entrega da loja ${found.data.nome}.`);
		return {
			ok: true,
			loja: {
				...found.data,
				ultimaTrocaEntregaEm: null,
				proximaTrocaEntregaEm: null,
				proximaTrocaEntregaTexto: null,
				podeTrocarEntregaHoje: true
			}
		};
	}
	if (pathname === "/api/lojas/pagar-todas" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem pagar repasses em lote.");
		const [lojas, cfgs] = await Promise.all([listCollection("lojas"), getConfiguracoesFirestore()]);
		let totalCents = 0;
		const paidMovs = [];
		const batch = writeBatch(db);
		const tsBatch = nowIso();
		const admNome = String(body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").trim();
		for (const l of lojas) {
			const rec = Math.max(0, toCents(l.saldoReceber));
			if (rec > 0) {
				totalCents += rec;
				const valStr = fromCents(rec).toFixed(2);
				batch.set(doc(db, "lojas", String(l.id)), {
					saldoReceber: "0.00",
					totalPago: fromCents(toCents(l.totalPago) + rec).toFixed(2)
				}, { merge: true });
				paidMovs.push({
					id: `cx-lote-loja-${l.id}-${Date.now()}`,
					tipo: "PAGAMENTO_LOJA",
					direcao: "SAIDA",
					valor: valStr,
					dataHora: tsBatch,
					quemFez: admNome,
					paraQuem: l.nome,
					motivo: `Saída - Repasse Lojista em Lote - R$ ${valStr.replace(".", ",")}`,
					formaPagamento: "Pix",
					status: "PAGO",
					alvoTipo: "LOJA",
					alvoId: l.id,
					lojaId: l.id,
					lojaNome: l.nome,
					...l.cidade ? { cidade: l.cidade } : {}
				});
			}
		}
		if (totalCents > 0) {
			await batch.commit();
			const existingMovs = parseCaixaMovimentacoes(cfgs);
			await saveJsonConfigArray(CAIXA_MOVIMENTACOES_CONFIG_KEY, [...paidMovs, ...existingMovs].slice(0, 1500));
			await appendRegistro("REPASSE_LOJAS_LOTE", "Repasse liquidado para todas as lojas.", fromCents(totalCents).toFixed(2));
		}
		return { ok: true };
	}
	const lojaPayMatch = pathname.match(/^\/api\/lojas\/(\d+)\/pagar$/);
	if (lojaPayMatch && method === "POST") {
		const id = Number(lojaPayMatch[1]);
		return executeFirestoreApi("/api/adm/finance/settle", {
			method: "POST",
			body: JSON.stringify({
				tipo: "LOJA",
				id,
				action: "PAGAR"
			})
		});
	}
	if ((pathname === "/api/entregadores" || pathname === "/api/entregadores/self-register") && method === "POST") {
		const emailNorm = String(body.email || auth.currentUser?.email || "").trim().toLowerCase();
		const cpfRaw = String(body.cpf ?? "").trim();
		const uid = String(body.uid || auth.currentUser?.uid || "").trim();
		const id = generateNumericId();
		const tipoVeiculo = normalizeDriverVehicleType(String(body.tipoVeiculo || body.veiculo || "MOTO"));
		const deviceId = String(body.deviceId ?? "").trim();
		const entregador = {
			id,
			nome: String(body.nome ?? "").trim(),
			telefone: String(body.telefone ?? "").trim(),
			email: emailNorm,
			emailVerificado: true,
			cpf: cpfRaw,
			cnh: String(body.cnh ?? "").trim(),
			crlv: String(body.crlv ?? "").trim(),
			pix: String(body.pix ?? "").trim(),
			endereco: String(body.endereco ?? "").trim(),
			cidade: String(body.cidade ?? "").trim(),
			estado: String(body.estado ?? "").trim().toUpperCase(),
			veiculo: getDriverVehicleDisplayLabel(tipoVeiculo, String(body.veiculo ?? "")),
			tipoVeiculo,
			distanciaMaxKm: Number(body.distanciaMaxKm ?? 7),
			fotoRosto: String(body.fotoRosto ?? ""),
			dispensaReconhecimentoFacial: false,
			dispositivosConfiaveis: deviceId ? [deviceId] : [],
			tentativasFalhasSenha: 0,
			bloqueadoAte: null,
			ultimoLoginEm: nowIso(),
			ultimoDispositivo: deviceId,
			ultimoLoginLat: null,
			ultimoLoginLng: null,
			nivel: 1,
			recusasSeguidas: 0,
			aceitesSeguidos: 0,
			status: body.status || "OFFLINE",
			gpsAtivo: false,
			lat: null,
			lng: null,
			gpsUpdatedAt: null,
			saldoReceber: "0.00",
			saldoDevedor: "0.00",
			totalPago: "0.00",
			createdAt: nowIso()
		};
		const authEmailNorm = String(body.authEmail || auth.currentUser?.email || emailNorm).trim().toLowerCase();
		await putDoc("entregadores", String(id), {
			...entregador,
			uid,
			authEmail: authEmailNorm,
			authUid: uid
		});
		if (uid) await putDoc("users", uid, {
			uid,
			email: emailNorm,
			authEmail: authEmailNorm,
			nome: entregador.nome,
			portal: "ENTREGADOR",
			targetId: id,
			portals: { ENTREGADOR: id },
			updatedAt: nowIso()
		}).catch(() => {});
		await appendRegistro("ENTREGADOR_CRIADO", `Entregador ${entregador.nome} cadastrado.`);
		if (pathname === "/api/entregadores/self-register") return {
			verified: true,
			entregador
		};
		return entregador;
	}
	const entMatch = pathname.match(/^\/api\/entregadores\/(\d+)$/);
	if (entMatch && method === "PATCH") {
		const id = Number(entMatch[1]);
		const caller = await resolveCallerAuthContext();
		if (!caller.authenticated || !caller.isAdm && !caller.ownedEntregadorIds.has(id)) throw new Error("Acesso negado: você só pode editar seu próprio cadastro de entregador.");
		const found = await findDocById("entregadores", id);
		if (!found) throw new Error("Entregador não encontrado.");
		const patch = stripUndefined({ ...body });
		delete patch.senha;
		delete patch.id;
		delete patch.createdAt;
		if (!caller.isAdm) {
			delete patch.email;
			delete patch.saldoReceber;
			delete patch.saldoDevedor;
			delete patch.totalPago;
			delete patch.bloqueado;
			delete patch.dispensaReconhecimentoFacial;
			delete patch.emailVerificado;
			delete patch.tipoVeiculo;
			delete patch.veiculo;
			delete patch.distanciaMaxKm;
			delete patch.nivel;
			delete patch.nivelAtualizadoEm;
			delete patch.recusasSeguidas;
			delete patch.suspensoAte;
			delete patch.inativoAte;
			delete patch.motivoSuspensao;
			delete patch.naoDevolucoesCount;
			if (patch.status === "RESERVA" || found.data.status === "RESERVA") delete patch.status;
		}
		if (patch.tipoVeiculo) patch.veiculo = getDriverVehicleDisplayLabel(String(patch.tipoVeiculo));
		if (patch.climaDeclarado !== void 0) patch.climaDeclaradoEm = nowIso();
		await putDoc("entregadores", found.docId, patch);
		return {
			...found.data,
			...patch
		};
	}
	if (entMatch && method === "DELETE") {
		await requireAdmCaller("Apenas administradores podem excluir entregadores.");
		const id = Number(entMatch[1]);
		if (body.admPassword) {
			if (!await verifyAdmMasterPassword(String(body.admPassword))) throw new Error("Senha ADM incorreta.");
		}
		const found = await findDocById("entregadores", id);
		if (found) {
			await removeDoc("entregadores", found.docId);
			await appendRegistro("ENTREGADOR_EXCLUIDO", `Entregador ${found.data.nome} excluído individualmente.`);
		}
		return { ok: true };
	}
	const entStatusMatch = pathname.match(/^\/api\/entregadores\/(\d+)\/status$/);
	if (entStatusMatch && method === "PATCH") {
		const id = Number(entStatusMatch[1]);
		const caller = await resolveCallerAuthContext();
		if (!caller.authenticated || !caller.isAdm && !caller.ownedEntregadorIds.has(id)) throw new Error("Acesso negado: você só pode alterar seu próprio status.");
		const found = await findDocById("entregadores", id);
		if (!found) throw new Error("Entregador não encontrado.");
		const nextStatus = String(body.status || "OFFLINE");
		if (!caller.isAdm && (nextStatus === "RESERVA" || found.data.status === "RESERVA")) throw new Error("Apenas administradores podem alterar o status de reserva.");
		const isNowOnline = nextStatus === "ONLINE" || nextStatus === "EM_ROTA";
		const stamp = nowIso();
		await putDoc("entregadores", found.docId, {
			status: nextStatus,
			gpsAtivo: isNowOnline,
			...isNowOnline ? { gpsUpdatedAt: stamp } : {},
			ultimaAtividadeEm: stamp
		});
		syncDriverGpsToFirestore({
			entregadorId: id,
			online: isNowOnline,
			lat: found.data.lat ?? null,
			lng: found.data.lng ?? null,
			nome: found.data.nome
		});
		return {
			ok: true,
			status: nextStatus
		};
	}
	const entGpsMatch = pathname.match(/^\/api\/entregadores\/(\d+)\/gps$/);
	if (entGpsMatch && method === "POST") {
		const id = Number(entGpsMatch[1]);
		const caller = await resolveCallerAuthContext();
		if (!caller.authenticated || !caller.isAdm && !caller.ownedEntregadorIds.has(id)) throw new Error("Acesso negado: apenas o entregador titular pode atualizar seu GPS.");
		const [found, allPedidosGps] = await Promise.all([findDocById("entregadores", id), listCollection("pedidos", 500)]);
		const gpsAtivo = Boolean(body.gpsAtivo);
		const hasActiveRun = getDriverActiveBatchOrders(id, allPedidosGps).length > 0;
		const rawLat = Number(body.lat);
		const rawLng = Number(body.lng);
		const hasIncomingCoords = body.lat !== void 0 && body.lat !== null && body.lng !== void 0 && body.lng !== null && isValidNonZeroCoords(rawLat, rawLng);
		const lat = hasIncomingCoords ? rawLat : found?.data.lat ?? null;
		const lng = hasIncomingCoords ? rawLng : found?.data.lng ?? null;
		const stamp = nowIso();
		const nextStatus = found?.data.status === "RESERVA" ? "RESERVA" : hasActiveRun ? "EM_ROTA" : gpsAtivo ? "ONLINE" : "OFFLINE";
		const updatePatch = {
			gpsAtivo: hasActiveRun ? true : gpsAtivo,
			status: nextStatus,
			lat,
			lng,
			ultimaAtividadeEm: stamp,
			updatedAt: stamp,
			...gpsAtivo || hasActiveRun ? { gpsUpdatedAt: stamp } : {},
			...body.climaDeclarado !== void 0 ? {
				climaDeclarado: body.climaDeclarado,
				climaDeclaradoEm: stamp
			} : {}
		};
		if (found) await putDoc("entregadores", found.docId, updatePatch);
		syncDriverGpsToFirestore({
			entregadorId: id,
			online: Boolean(updatePatch.gpsAtivo),
			lat,
			lng,
			nome: found?.data.nome
		});
		return {
			ok: true,
			entregador: found ? {
				...found.data,
				...updatePatch
			} : null
		};
	}
	const entVehReqMatch = pathname.match(/^\/api\/entregadores\/(\d+)\/solicitar-troca-veiculo-cadastro$/);
	if (entVehReqMatch && method === "POST") {
		const id = Number(entVehReqMatch[1]);
		const caller = await resolveCallerAuthContext();
		if (!caller.authenticated || !caller.isAdm && !caller.ownedEntregadorIds.has(id)) throw new Error("Acesso negado: apenas o entregador titular pode solicitar troca de veículo.");
		const found = await findDocById("entregadores", id);
		if (!found) throw new Error("Entregador não encontrado.");
		const cfgs = await getConfiguracoesFirestore();
		const list = parseDriverVehicleChangeRequests(cfgs);
		const atualTipo = normalizeDriverVehicleType(found.data.tipoVeiculo || found.data.veiculo);
		const solicTipo = normalizeDriverVehicleType(String(body.tipoVeiculo ?? "MOTO"));
		const req = {
			id: `veh_${Date.now()}`,
			entregadorId: id,
			entregadorNome: found.data.nome,
			cidade: found.data.cidade || "",
			veiculoAtualTipo: atualTipo,
			veiculoAtualLabel: getDriverVehicleDisplayLabel(atualTipo),
			veiculoSolicitadoTipo: solicTipo,
			veiculoSolicitadoLabel: getDriverVehicleDisplayLabel(solicTipo),
			motivo: String(body.motivo ?? "").trim(),
			status: "PENDENTE",
			solicitadoEm: nowIso()
		};
		await saveJsonConfigArray(DRIVER_VEHICLE_REQUESTS_CONFIG_KEY, [req, ...list]);
		return {
			ok: true,
			request: req
		};
	}
	const entVehDecideMatch = pathname.match(/^\/api\/entregadores\/troca-veiculo-pedidos\/([^/]+)\/decidir$/);
	if (entVehDecideMatch && method === "POST") {
		await requireAdmCaller("Apenas administradores podem aprovar troca de veículo.");
		const requestId = decodeURIComponent(entVehDecideMatch[1]);
		const decision = String(body.decisao ?? body.status ?? "NEGADO").toUpperCase();
		const approved = decision === "APROVADO" || decision === "APROVAR";
		const cfgs = await getConfiguracoesFirestore();
		const list = parseDriverVehicleChangeRequests(cfgs);
		const target = list.find((r) => r.id === requestId);
		if (target && approved) {
			const ent = await findDocById("entregadores", target.entregadorId);
			if (ent) await putDoc("entregadores", ent.docId, {
				tipoVeiculo: target.veiculoSolicitadoTipo,
				veiculo: target.veiculoSolicitadoLabel
			});
		}
		const updated = list.map((r) => r.id === requestId ? {
			...r,
			status: approved ? "APROVADO" : "NEGADO",
			decididoEm: nowIso(),
			decididoPor: auth.currentUser?.email || "ADM",
			observacaoAdmin: String(body.observacaoAdmin ?? "")
		} : r);
		await saveJsonConfigArray(DRIVER_VEHICLE_REQUESTS_CONFIG_KEY, updated);
		return { ok: true };
	}
	if (pathname === "/api/entregadores/pagar-todos" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem pagar entregadores em lote.");
		const [ents, cfgs] = await Promise.all([listCollection("entregadores"), getConfiguracoesFirestore()]);
		let totalCents = 0;
		const paidMovs = [];
		const batch = writeBatch(db);
		const tsBatch = nowIso();
		const admNome = String(body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").trim();
		for (const e of ents) {
			const rec = Math.max(0, toCents(e.saldoReceber));
			if (rec > 0) {
				totalCents += rec;
				const valStr = fromCents(rec).toFixed(2);
				batch.set(doc(db, "entregadores", String(e.id)), {
					saldoReceber: "0.00",
					totalPago: fromCents(toCents(e.totalPago) + rec).toFixed(2)
				}, { merge: true });
				paidMovs.push({
					id: `cx-lote-ent-${e.id}-${Date.now()}`,
					tipo: "PAGAMENTO_ENTREGADOR",
					direcao: "SAIDA",
					valor: valStr,
					dataHora: tsBatch,
					quemFez: admNome,
					paraQuem: e.nome,
					motivo: `Saída - Repasse Entregador em Lote - R$ ${valStr.replace(".", ",")}`,
					formaPagamento: "Pix",
					status: "PAGO",
					alvoTipo: "ENTREGADOR",
					alvoId: e.id,
					...e.cidade ? { cidade: e.cidade } : {}
				});
			}
		}
		if (totalCents > 0) {
			await batch.commit();
			const existingMovs = parseCaixaMovimentacoes(cfgs);
			await saveJsonConfigArray(CAIXA_MOVIMENTACOES_CONFIG_KEY, [...paidMovs, ...existingMovs].slice(0, 1500));
			await appendRegistro("REPASSE_ENTREGADORES_LOTE", "Repasse liquidado para todos os entregadores.", fromCents(totalCents).toFixed(2));
		}
		return { ok: true };
	}
	const entPayMatch = pathname.match(/^\/api\/entregadores\/(\d+)\/pagar$/);
	if (entPayMatch && method === "POST") return executeFirestoreApi("/api/adm/finance/settle", {
		method: "POST",
		body: JSON.stringify({
			tipo: "ENTREGADOR",
			id: Number(entPayMatch[1]),
			action: "PAGAR"
		})
	});
	if (pathname === "/api/entregador/security/session-status" && method === "GET") {
		const deviceId = parsedUrl.searchParams.get("deviceId") || "";
		const requestedEntId = Number(parsedUrl.searchParams.get("entregadorId") || 0);
		const ents = await listCollection("entregadores");
		const emailNorm = (auth.currentUser?.email || "").trim().toLowerCase();
		const matched = (requestedEntId ? ents.find((e) => e.id === requestedEntId) : void 0) || ents.find((e) => e.email.trim().toLowerCase() === emailNorm) || null;
		const trusted = Boolean(matched && deviceId && Array.isArray(matched.dispositivosConfiaveis) && matched.dispositivosConfiaveis.includes(deviceId));
		return {
			hasEntregador: Boolean(matched),
			entregadorId: matched?.id ?? null,
			entregadorNome: matched?.nome ?? "",
			entregadorEmail: matched?.email ?? emailNorm,
			hasFotoRosto: Boolean(matched?.fotoRosto),
			dispensaReconhecimentoFacial: Boolean(matched?.dispensaReconhecimentoFacial),
			deviceAlreadyConfirmed: trusted || Boolean(matched?.dispensaReconhecimentoFacial),
			needsDeviceVerification: Boolean(matched && !trusted && !matched.dispensaReconhecimentoFacial),
			entregadoresDisponiveis: ents.map((e) => ({
				id: e.id,
				nome: e.nome
			}))
		};
	}
	if (pathname === "/api/entregador/security/send-device-code" || pathname === "/api/entregador/security/verify-device-code") {
		const entId = Number(body.entregadorId);
		const deviceId = String(body.deviceId ?? "").trim();
		if (pathname.endsWith("/verify-device-code") && Number.isFinite(entId) && deviceId) {
			const found = await findDocById("entregadores", entId);
			if (found) {
				const list = Array.from(/* @__PURE__ */ new Set([...found.data.dispositivosConfiaveis || [], deviceId]));
				await putDoc("entregadores", found.docId, { dispositivosConfiaveis: list });
			}
		}
		return {
			ok: true,
			verified: true
		};
	}
	if (pathname === "/api/entregador/security/save-official-face" && method === "POST") {
		const entId = Number(body.entregadorId);
		const callerFace = await resolveCallerAuthContext();
		if (!callerFace.authenticated || !callerFace.isAdm && !callerFace.ownedEntregadorIds.has(entId)) throw new Error("Acesso negado: você só pode cadastrar a selfie oficial da sua própria conta.");
		const found = await findDocById("entregadores", entId);
		if (!found) throw new Error("Entregador não encontrado.");
		const fotoRosto = String(body.fotoRosto ?? "").trim();
		if (!fotoRosto || !fotoRosto.startsWith("data:image/")) throw new Error("Selfie facial inválida. Tire a foto pela câmera frontal novamente.");
		const deviceId = String(body.deviceId ?? "").trim();
		const devices = deviceId ? Array.from(/* @__PURE__ */ new Set([...found.data.dispositivosConfiaveis || [], deviceId])) : found.data.dispositivosConfiaveis || [];
		const tsFace = nowIso();
		const updatedEnt = {
			...found.data,
			fotoRosto,
			dispositivosConfiaveis: devices,
			ultimoLoginEm: tsFace,
			ultimoDispositivo: String(body.deviceInfo ?? deviceId)
		};
		await putDoc("entregadores", found.docId, {
			fotoRosto,
			dispositivosConfiaveis: devices,
			ultimoLoginEm: tsFace,
			ultimoDispositivo: updatedEnt.ultimoDispositivo
		});
		const loginId = generateNumericId();
		await putDoc("entregadorLogins", String(loginId), {
			id: loginId,
			entregadorId: found.data.id,
			email: found.data.email,
			nome: found.data.nome,
			deviceId,
			deviceInfo: updatedEnt.ultimoDispositivo,
			ipAddress: "",
			lat: null,
			lng: null,
			localizacaoTexto: "Cadastro oficial de rosto",
			novoDispositivo: false,
			rostoReconhecido: true,
			sucesso: true,
			motivo: "Selfie oficial registrada pelo entregador",
			createdAt: tsFace
		});
		return {
			ok: true,
			entregador: updatedEnt
		};
	}
	if (pathname === "/api/entregador/security/verify-face" && method === "POST") {
		const entId = Number(body.entregadorId);
		const callerVerify = await resolveCallerAuthContext();
		if (!callerVerify.authenticated || !callerVerify.isAdm && !callerVerify.ownedEntregadorIds.has(entId)) throw new Error("Acesso negado: você só pode verificar o rosto da sua própria conta de entregador.");
		const found = await findDocById("entregadores", entId);
		if (!found) throw new Error("Entregador não encontrado.");
		const matched = body.matched !== false;
		const deviceId = String(body.deviceId ?? "").trim();
		const deviceInfo = String(body.deviceInfo ?? deviceId);
		const parsedLat = Number.isFinite(Number(body.lat)) ? Number(body.lat) : null;
		const parsedLng = Number.isFinite(Number(body.lng)) ? Number(body.lng) : null;
		const tsVerify = nowIso();
		if (!matched) {
			const loginId = generateNumericId();
			await putDoc("entregadorLogins", String(loginId), {
				id: loginId,
				entregadorId: found.data.id,
				email: found.data.email,
				nome: found.data.nome,
				deviceId,
				deviceInfo,
				ipAddress: "",
				lat: parsedLat,
				lng: parsedLng,
				localizacaoTexto: parsedLat !== null && parsedLng !== null ? `${parsedLat.toFixed(4)}, ${parsedLng.toFixed(4)}` : "GPS não informado",
				novoDispositivo: Boolean(deviceId && !(found.data.dispositivosConfiaveis || []).includes(deviceId)),
				rostoReconhecido: false,
				sucesso: false,
				motivo: String(body.reason || "Rosto não reconhecido na verificação facial"),
				createdAt: tsVerify
			});
			return { verified: false };
		}
		const devices = deviceId ? Array.from(/* @__PURE__ */ new Set([...found.data.dispositivosConfiaveis || [], deviceId])) : found.data.dispositivosConfiaveis || [];
		const updatedEnt = {
			...found.data,
			dispositivosConfiaveis: devices,
			ultimoLoginEm: tsVerify,
			ultimoDispositivo: deviceInfo,
			ultimoLoginLat: parsedLat,
			ultimoLoginLng: parsedLng
		};
		await putDoc("entregadores", found.docId, {
			dispositivosConfiaveis: devices,
			ultimoLoginEm: updatedEnt.ultimoLoginEm,
			ultimoDispositivo: updatedEnt.ultimoDispositivo,
			ultimoLoginLat: updatedEnt.ultimoLoginLat,
			ultimoLoginLng: updatedEnt.ultimoLoginLng
		});
		const loginId = generateNumericId();
		await putDoc("entregadorLogins", String(loginId), {
			id: loginId,
			entregadorId: found.data.id,
			email: found.data.email,
			nome: found.data.nome,
			deviceId,
			deviceInfo: updatedEnt.ultimoDispositivo,
			ipAddress: "",
			lat: updatedEnt.ultimoLoginLat,
			lng: updatedEnt.ultimoLoginLng,
			localizacaoTexto: updatedEnt.ultimoLoginLat !== null && updatedEnt.ultimoLoginLng !== null ? `${updatedEnt.ultimoLoginLat.toFixed(4)}, ${updatedEnt.ultimoLoginLng.toFixed(4)}` : "GPS não informado",
			novoDispositivo: false,
			rostoReconhecido: true,
			sucesso: true,
			motivo: "Verificado pelo app",
			createdAt: tsVerify
		});
		return {
			verified: true,
			entregador: updatedEnt
		};
	}
	const entSecReqMatch = pathname.match(/^\/api\/entregadores\/(\d+)\/security\/(request-change|confirm-change)$/);
	if (entSecReqMatch && method === "POST") {
		const entId = Number(entSecReqMatch[1]);
		if (entSecReqMatch[2] === "confirm-change") {
			const found = await findDocById("entregadores", entId);
			if (found) {
				const patch = stripUndefined({
					pix: body.pix ? String(body.pix) : void 0,
					telefone: body.telefone ? String(body.telefone) : void 0,
					fotoRosto: body.fotoRosto ? String(body.fotoRosto) : void 0
				});
				await putDoc("entregadores", found.docId, patch);
			}
		}
		return {
			ok: true,
			sent: true
		};
	}
	if (pathname === "/api/clientes" && method === "POST") {
		const emailNorm = String(body.email || auth.currentUser?.email || "").trim().toLowerCase();
		const cpfRaw = String(body.cpf ?? "").trim();
		const uid = String(body.uid || auth.currentUser?.uid || "").trim();
		const id = generateNumericId();
		const cliente = {
			id,
			nome: String(body.nome ?? "").trim(),
			telefone: String(body.telefone ?? "").trim(),
			cpf: cpfRaw,
			email: emailNorm,
			emailVerificado: true,
			enderecoPadrao: String(body.enderecoPadrao ?? body.endereco ?? "").trim(),
			cidade: String(body.cidade ?? "").trim(),
			estado: String(body.estado ?? "").trim().toUpperCase(),
			bloqueado: false,
			estradaDeChao: Boolean(body.estradaDeChao),
			cidadeCapital: Boolean(body.cidadeCapital),
			lat: Number.isFinite(Number(body.lat)) ? Number(body.lat) : ALEGRE_ES_CENTER.lat,
			lng: Number.isFinite(Number(body.lng)) ? Number(body.lng) : ALEGRE_ES_CENTER.lng,
			saldoCreditos: "0.00",
			createdAt: nowIso()
		};
		const authEmailNorm = String(body.authEmail || auth.currentUser?.email || emailNorm).trim().toLowerCase();
		await putDoc("clientes", String(id), {
			...cliente,
			uid,
			authEmail: authEmailNorm,
			authUid: uid
		});
		if (uid) await putDoc("users", uid, {
			uid,
			email: emailNorm,
			authEmail: authEmailNorm,
			nome: cliente.nome,
			portal: "CLIENTE",
			targetId: id,
			portals: { CLIENTE: id },
			updatedAt: nowIso()
		}).catch(() => {});
		return cliente;
	}
	const cliMatch = pathname.match(/^\/api\/clientes\/(\d+)$/);
	if (cliMatch && method === "PATCH") {
		const id = Number(cliMatch[1]);
		const caller = await resolveCallerAuthContext();
		if (!caller.authenticated || !caller.isAdm && !caller.ownedClienteIds.has(id)) throw new Error("Acesso negado: você só pode editar o seu próprio cadastro.");
		const found = await findDocById("clientes", id);
		if (!found) throw new Error("Cliente não encontrado.");
		const patch = stripUndefined({ ...body });
		delete patch.senha;
		delete patch.id;
		delete patch.createdAt;
		if (!caller.isAdm) {
			delete patch.email;
			delete patch.saldoCreditos;
			delete patch.saldoBTM;
			delete patch.saldoCarteira;
			delete patch.saldoAtual;
			delete patch.pontosFidelidade;
			delete patch.bloqueado;
			delete patch.estradaDeChaoTravada;
			delete patch.emailVerificado;
		}
		await putDoc("clientes", found.docId, patch);
		return {
			...found.data,
			...patch
		};
	}
	if (cliMatch && method === "DELETE") {
		await requireAdmCaller("Apenas administradores podem excluir clientes.");
		const id = Number(cliMatch[1]);
		if (body.admPassword) {
			if (!await verifyAdmMasterPassword(String(body.admPassword))) throw new Error("Senha ADM incorreta.");
		}
		const found = await findDocById("clientes", id);
		if (found) {
			await removeDoc("clientes", found.docId);
			await appendRegistro("CLIENTE_EXCLUIDO", `Cliente ${found.data.nome} excluído.`);
		}
		return { ok: true };
	}
	const cliFlagsMatch = pathname.match(/^\/api\/clientes\/(\d+)\/flags$/);
	if (cliFlagsMatch && method === "PATCH") {
		await requireAdmCaller("Apenas administradores podem alterar flags de cliente.");
		const found = await findDocById("clientes", Number(cliFlagsMatch[1]));
		if (found) await putDoc("clientes", found.docId, stripUndefined({ ...body }));
		return { ok: true };
	}
	const cliBlockMatch = pathname.match(/^\/api\/clientes\/(\d+)\/bloquear$/);
	if (cliBlockMatch && method === "PATCH") {
		await requireAdmCaller("Apenas administradores podem bloquear ou desbloquear clientes.");
		const found = await findDocById("clientes", Number(cliBlockMatch[1]));
		if (!found) throw new Error("Cliente não encontrado.");
		await putDoc("clientes", found.docId, { bloqueado: Boolean(body.bloqueado) });
		return { ok: true };
	}
	const cliFixRoadMatch = pathname.match(/^\/api\/clientes\/(\d+)\/corrigir-estrada-chao$/);
	if (cliFixRoadMatch && method === "POST") {
		const id = Number(cliFixRoadMatch[1]);
		const caller = await resolveCallerAuthContext();
		if (!caller.authenticated || !caller.isAdm && !caller.ownedClienteIds.has(id)) throw new Error("Acesso negado.");
		const found = await findDocById("clientes", id);
		if (found) await putDoc("clientes", found.docId, {
			estradaDeChao: Boolean(body.estradaDeChao),
			estradaDeChaoTravada: false,
			estradaDeChaoTravadaEm: null,
			estradaDeChaoTravadaMotivo: ""
		});
		return { ok: true };
	}
	const cliSaldoMatch = pathname.match(/^\/api\/clientes\/([^/]+)\/saldo$/);
	if (cliSaldoMatch && method === "GET") {
		const rawKey = decodeURIComponent(cliSaldoMatch[1]);
		const caller = await resolveCallerAuthContext();
		const numericKey = Number(rawKey);
		const ownsNumeric = Number.isInteger(numericKey) && caller.ownedClienteIds.has(numericKey);
		const ownsUid = Boolean(caller.uid && rawKey === caller.uid);
		const ownsEmail = Boolean(caller.email && normAuthEmail(rawKey) === caller.email);
		if (!caller.authenticated || !caller.isAdm && !ownsNumeric && !ownsUid && !ownsEmail) throw new Error("Acesso negado: você só pode consultar seu próprio saldo.");
		return await fetchFreshClienteSaldoFromFirestore(rawKey);
	}
	const cliLoyaltyMatch = pathname.match(/^\/api\/clientes\/([^/]+)\/resgatar-fidelidade$/);
	if (cliLoyaltyMatch && method === "POST") {
		const found = await resolveClienteDocForSaldo(decodeURIComponent(cliLoyaltyMatch[1]));
		if (!found) throw new Error("Cliente não encontrado.");
		const caller = await resolveCallerAuthContext();
		if (!caller.authenticated || !caller.isAdm && !caller.ownedClienteIds.has(Number(found.data.id))) throw new Error("Acesso negado: você só pode resgatar pontos da sua própria conta.");
		const requestedIds = Array.isArray(body.pedidoIds) ? Array.from(new Set(body.pedidoIds.map((v) => Number(v)).filter((n) => Number.isInteger(n) && n > 0))) : [];
		if (requestedIds.length === 0) throw new Error("Nenhum pedido elegível encontrado para resgatar pontos.");
		const cfgs = await getConfiguracoesFirestore();
		const platformRules = parseGfoodPlatformRules(cfgs);
		if (!platformRules.fidelidadeAtiva) throw new Error("O Programa de Fidelidade está temporariamente pausado.");
		const clienteRef = doc(db, "clientes", found.docId);
		const resolvedUserUid = String(found.data.uid || found.data.authUid || auth.currentUser?.uid || "").trim();
		const userRef = resolvedUserUid ? doc(db, "users", resolvedUserUid) : null;
		const nowMs = Date.now();
		const ONE_YEAR_MS = 31536e6;
		const MIN_LOYALTY_REDEEM_CENTS = Math.max(500, toCents(platformRules.fidelidadeMinimoResgate));
		const minResgateLabel = fromCents(MIN_LOYALTY_REDEEM_CENTS).toFixed(2).replace(".", ",");
		const validPedidoDocs = (await Promise.all(requestedIds.map((pid) => findDocById("pedidos", pid)))).filter((item) => Boolean(item));
		if (validPedidoDocs.length === 0) throw new Error("Pedidos para resgate não encontrados.");
		const redeemKey = `fidelidade_${found.data.id ?? found.docId}_${Date.now()}`;
		const ledgerRef = doc(db, "transacoesSaldo", redeemKey);
		const txRes = await runTransaction(db, async (tx) => {
			const [cliSnap, ...pedidoSnaps] = await Promise.all([tx.get(clienteRef), ...validPedidoDocs.map((p) => tx.get(doc(db, "pedidos", p.docId)))]);
			if (!cliSnap.exists()) throw new Error("Cliente não encontrado.");
			const cliData = cliSnap.data();
			const cliIdNum = Number(cliData.id ?? found.data.id ?? 0);
			const cliNomeNorm = String(cliData.nome ?? "").trim().toLowerCase();
			const eligibleRefs = [];
			let totalPontos = 0;
			for (let i = 0; i < validPedidoDocs.length; i += 1) {
				const snap = pedidoSnaps[i];
				if (!snap.exists()) continue;
				const p = snap.data();
				if (p.fidelidadeResgatada) continue;
				if (!(cliIdNum > 0 && Number(p.clienteId) === cliIdNum || cliNomeNorm && String(p.clienteNome ?? "").trim().toLowerCase() === cliNomeNorm)) continue;
				if (!isOrderEligibleForLoyaltyPoints(p, platformRules)) continue;
				const createdMs = Date.parse(String(p.createdAt || ""));
				if (Number.isFinite(createdMs) && nowMs - createdMs > ONE_YEAR_MS) continue;
				const { pontos } = calculateOrderLoyaltyPoints(p, platformRules);
				if (pontos <= 0) continue;
				totalPontos += pontos;
				eligibleRefs.push({
					ref: doc(db, "pedidos", validPedidoDocs[i].docId),
					pedidoId: p.id,
					pontos
				});
			}
			const valorResgateCents = totalPontos;
			if (eligibleRefs.length === 0 || valorResgateCents < MIN_LOYALTY_REDEEM_CENTS) throw new Error(`Você precisa de pelo menos R$ ${minResgateLabel} em pontos elegíveis e não resgatados para trocar por saldo.`);
			const ts = nowIso();
			const saldoAntesCents = readSaldoCentsFromClienteDoc(cliData);
			const saldoDepoisCents = saldoAntesCents + valorResgateCents;
			const saldoAntesNum = fromCents(saldoAntesCents);
			const saldoDepoisNum = fromCents(saldoDepoisCents);
			const saldoDepoisStr = saldoDepoisNum.toFixed(2);
			const valorResgateNum = fromCents(valorResgateCents);
			for (const item of eligibleRefs) tx.set(item.ref, {
				fidelidadeResgatada: true,
				fidelidadeResgatadaEm: ts,
				updatedAt: ts
			}, { merge: true });
			tx.set(clienteRef, {
				saldoCreditos: saldoDepoisStr,
				saldoBTM: saldoDepoisNum,
				updatedAt: ts
			}, { merge: true });
			if (userRef) tx.set(userRef, {
				saldoCreditos: saldoDepoisStr,
				saldoBTM: saldoDepoisNum,
				updatedAt: ts
			}, { merge: true });
			const ledgerPayload = {
				id: redeemKey,
				tipo: "resgate_fidelidade",
				clienteId: cliData.id ?? found.data.id ?? null,
				clienteDocId: found.docId,
				userId: resolvedUserUid || null,
				pedidoIds: eligibleRefs.map((e) => e.pedidoId),
				pontosResgatados: totalPontos,
				valorCreditado: valorResgateNum,
				saldoAntes: saldoAntesNum,
				saldoDepois: saldoDepoisNum,
				descricao: `Resgate Fidelidade (${totalPontos} pontos) - +R$ ${valorResgateNum.toFixed(2).replace(".", ",")} - Saldo atual R$ ${saldoDepoisStr.replace(".", ",")}`,
				data: ts,
				createdAt: ts
			};
			tx.set(ledgerRef, ledgerPayload);
			if (resolvedUserUid) tx.set(doc(db, "users", resolvedUserUid, "extratoSaldo", redeemKey), ledgerPayload);
			return {
				redeemedOrderIds: eligibleRefs.map((e) => e.pedidoId),
				pontosResgatados: totalPontos,
				valorResgatado: valorResgateNum,
				saldoCreditos: saldoDepoisStr,
				saldoBTM: saldoDepoisNum,
				clienteNome: String(cliData.nome || found.data.nome || "Cliente").trim()
			};
		});
		try {
			const latestCfgs = await getConfiguracoesFirestore();
			const existingMovs = parseCaixaMovimentacoes(latestCfgs);
			const valorStr = txRes.valorResgatado.toFixed(2);
			const movFidelidade = {
				id: `cx-fid-${found.data.id ?? found.docId}-${Date.now()}`,
				tipo: "RESGATE_FIDELIDADE",
				direcao: "SAIDA",
				valor: valorStr,
				dataHora: nowIso(),
				quemFez: "Programa de Fidelidade",
				paraQuem: txRes.clienteNome,
				motivo: `Resgate Fidelidade (${txRes.pontosResgatados} pts) - ${txRes.redeemedOrderIds.length} pedido(s)`,
				formaPagamento: "Crédito no App",
				status: "PAGO",
				alvoId: found.data.id ?? null,
				alvoTipo: "CLIENTE",
				clienteNome: txRes.clienteNome
			};
			await upsertConfiguracoesFirestore([{
				chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
				valor: JSON.stringify([movFidelidade, ...existingMovs].slice(0, 1500))
			}]);
			await appendRegistro("RESGATE_FIDELIDADE", `${txRes.clienteNome} resgatou ${txRes.pontosResgatados} pontos (+R$ ${valorStr.replace(".", ",")} em Saldo BTM) — lançado como custo de fidelidade no Caixa.`, valorStr);
		} catch {}
		return {
			ok: true,
			redeemedOrderIds: txRes.redeemedOrderIds,
			pontosResgatados: txRes.pontosResgatados,
			valorResgatado: txRes.valorResgatado,
			saldoCreditos: txRes.saldoCreditos,
			saldoBTM: txRes.saldoBTM
		};
	}
	const cliCreditsMatch = pathname.match(/^\/api\/clientes\/([^/]+)\/creditos$/);
	if (cliCreditsMatch && method === "POST") {
		await requireAdmCaller("Apenas administradores podem ajustar créditos de cliente.");
		const rawId = decodeURIComponent(cliCreditsMatch[1]);
		if (String(body.origem ?? "").trim().toUpperCase() === "FIDELIDADE") throw new Error("Use o resgate verificado de fidelidade para converter pontos em saldo.");
		const found = await resolveClienteDocForSaldo(rawId);
		if (!found) throw new Error("Cliente não encontrado.");
		const deltaCents = toCents(Number(body.valor ?? 0));
		if (!Number.isFinite(deltaCents) || deltaCents === 0) throw new Error("Informe um valor válido diferente de zero.");
		const clienteRef = doc(db, "clientes", found.docId);
		const resolvedUserUid = String(found.data.uid || found.data.authUid || "").trim();
		const userRef = resolvedUserUid ? doc(db, "users", resolvedUserUid) : null;
		const adjKey = `ajuste_credito_${found.data.id ?? found.docId}_${Date.now()}`;
		const ledgerRef = doc(db, "transacoesSaldo", adjKey);
		const quemMexeu = String(body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").trim();
		const motivoCli = String(body.motivo ?? "").trim().slice(0, 220);
		const txOut = await runTransaction(db, async (tx) => {
			const snap = await tx.get(clienteRef);
			if (!snap.exists()) throw new Error("Cliente não encontrado.");
			const curCents = readSaldoCentsFromClienteDoc(snap.data());
			const nextCents = Math.max(0, curCents + deltaCents);
			const actualDeltaCents = nextCents - curCents;
			const nextNum = fromCents(nextCents);
			const nextStr = nextNum.toFixed(2);
			const ts = nowIso();
			tx.set(clienteRef, {
				saldoCreditos: nextStr,
				saldoBTM: nextNum,
				updatedAt: ts
			}, { merge: true });
			if (userRef) tx.set(userRef, {
				saldoCreditos: nextStr,
				saldoBTM: nextNum,
				updatedAt: ts
			}, { merge: true });
			const deltaNum = fromCents(actualDeltaCents);
			const ledgerPayload = {
				id: adjKey,
				tipo: actualDeltaCents > 0 ? "credito_manual" : "debito_manual",
				clienteId: found.data.id ?? null,
				clienteDocId: found.docId,
				userId: resolvedUserUid || null,
				valorDelta: deltaNum,
				saldoAntes: fromCents(curCents),
				saldoDepois: nextNum,
				quemMexeu,
				motivo: motivoCli || (actualDeltaCents > 0 ? "Crédito manual pelo ADM" : "Ajuste manual pelo ADM"),
				descricao: `Ajuste de saldo (${actualDeltaCents > 0 ? "+" : "-"}R$ ${Math.abs(deltaNum).toFixed(2).replace(".", ",")}) - Saldo atual R$ ${nextStr.replace(".", ",")}`,
				data: ts,
				createdAt: ts
			};
			tx.set(ledgerRef, ledgerPayload);
			if (resolvedUserUid) tx.set(doc(db, "users", resolvedUserUid, "extratoSaldo", adjKey), ledgerPayload);
			return {
				saldoCreditos: nextStr,
				saldoBTM: nextNum,
				curCents,
				nextCents,
				actualDeltaCents,
				ts
			};
		});
		if (txOut.actualDeltaCents !== 0) try {
			const cfgsCli = await getConfiguracoesFirestore();
			const existingCaixa = parseCaixaMovimentacoes(cfgsCli);
			const existingAtd = parseAtendimentoSaldoMovs(cfgsCli);
			const isIncrease = txOut.actualDeltaCents > 0;
			const absStr = fromCents(Math.abs(txOut.actualDeltaCents)).toFixed(2);
			const antesStr = fromCents(txOut.curCents).toFixed(2);
			const clienteNome = found.data.nome || `Cliente #${found.data.id ?? rawId}`;
			const caixaMov = {
				id: `cx-${adjKey}`,
				tipo: isIncrease ? "BONUS_SALDO_CLIENTE" : "AJUSTE_SALDO_CLIENTE",
				direcao: isIncrease ? "SAIDA" : "ENTRADA",
				valor: absStr,
				dataHora: txOut.ts,
				quemFez: quemMexeu,
				paraQuem: isIncrease ? `${clienteNome} (Cliente)` : `Caixa BTMFood (${clienteNome})`,
				motivo: `${isIncrease ? "Saída - Saldo dado ao Cliente" : "Estorno - Redução de saldo do Cliente"} ${clienteNome} · Antes: R$ ${antesStr.replace(".", ",")} → Agora: R$ ${txOut.saldoCreditos.replace(".", ",")}${motivoCli ? ` · Motivo: ${motivoCli}` : ""}`,
				formaPagamento: "Crédito no App",
				status: isIncrease ? "PAGO" : "RECEBIDO",
				alvoTipo: "CLIENTE",
				alvoId: found.data.id ?? null,
				clienteNome
			};
			const atdMov = {
				id: adjKey,
				alvoTipo: "CLIENTE",
				alvoId: Number(found.data.id ?? 0),
				alvoNome: clienteNome,
				operacao: isIncrease ? "DAR" : "EDITAR",
				valorDelta: fromCents(txOut.actualDeltaCents).toFixed(2),
				saldoAntes: antesStr,
				saldoDepois: txOut.saldoCreditos,
				motivo: motivoCli || (isIncrease ? "Crédito manual pelo ADM" : "Ajuste manual pelo ADM"),
				quemMexeu,
				dataHora: txOut.ts
			};
			await upsertConfiguracoesFirestore([{
				chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
				valor: JSON.stringify([caixaMov, ...existingCaixa].slice(0, 1500))
			}, {
				chave: ATENDIMENTO_SALDO_MOVS_CONFIG_KEY,
				valor: JSON.stringify([atdMov, ...existingAtd].slice(0, 600))
			}]);
		} catch {}
		return {
			ok: true,
			saldoCreditos: txOut.saldoCreditos,
			saldoBTM: txOut.saldoBTM
		};
	}
	if (pathname === "/api/adm/clientes/auditar-saldo-retroativo" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem auditar saldos retroativos.");
		const dryRun = body.dryRun !== false;
		const zerarAbusadores = Boolean(body.zerarAbusadores);
		const [allPedidos, allClientes, allTransacoesSnap] = await Promise.all([
			listCollection("pedidos", DEFAULT_READ_LIMIT),
			listCollection("clientes", DEFAULT_READ_LIMIT),
			getDocs(query(collection(db, "transacoesSaldo"), limit(DEFAULT_READ_LIMIT))).catch(() => null)
		]);
		const recordedPedidoIds = /* @__PURE__ */ new Set();
		if (allTransacoesSnap) for (const d of allTransacoesSnap.docs) {
			const raw = d.data();
			if (isSentinelData(d.id, raw)) continue;
			const tipo = String(raw.tipo ?? "");
			const pid = Number(raw.pedidoId ?? 0);
			if (pid > 0 && (tipo === "uso_saldo" || tipo === "ajuste_retroativo_saldo")) recordedPedidoIds.add(pid);
		}
		const missingByCliente = /* @__PURE__ */ new Map();
		for (const p of allPedidos) {
			if (p.status === "CANCELADO" || p.status === "DEVOLVIDO") continue;
			const credCents = Math.max(0, toCents(p.creditoUsado));
			if (credCents <= 0) continue;
			if (recordedPedidoIds.has(Number(p.id))) continue;
			if (!p.clienteId) continue;
			const key = String(p.clienteId);
			const cur = missingByCliente.get(key) ?? {
				clienteId: p.clienteId,
				pedidos: [],
				totalMissingCents: 0
			};
			cur.pedidos.push({
				pedidoId: Number(p.id),
				valorCents: credCents,
				createdAt: p.createdAt || ""
			});
			cur.totalMissingCents += credCents;
			missingByCliente.set(key, cur);
		}
		const clientesById = /* @__PURE__ */ new Map();
		for (const c of allClientes) clientesById.set(String(c.id), c);
		const detalhes = [];
		let totalValorCorrigidoCents = 0;
		let totalPedidosSemBaixa = 0;
		for (const [key, group] of missingByCliente.entries()) {
			const cliSummary = clientesById.get(key);
			const foundCli = await resolveClienteDocForSaldo(group.clienteId);
			if (!foundCli) continue;
			const saldoAtualCents = readSaldoCentsFromClienteDoc(foundCli.data);
			const targetDeductionCents = zerarAbusadores ? saldoAtualCents : Math.min(saldoAtualCents, group.totalMissingCents);
			const saldoDepoisCents = Math.max(0, saldoAtualCents - targetDeductionCents);
			totalPedidosSemBaixa += group.pedidos.length;
			if (!dryRun) {
				const cliRef = doc(db, "clientes", foundCli.docId);
				const ts = nowIso();
				const txRes = await runTransaction(db, async (tx) => {
					const cliSnap = await tx.get(cliRef);
					if (!cliSnap.exists()) return {
						appliedCents: 0,
						beforeCents: 0,
						afterCents: 0
					};
					const lockRefs = group.pedidos.map((item) => ({
						item,
						ref: doc(db, "transacoesSaldo", `pedido_${item.pedidoId}`)
					}));
					const lockSnaps = await Promise.all(lockRefs.map((x) => tx.get(x.ref)));
					const pendingItems = lockRefs.filter((_, idx) => !lockSnaps[idx].exists());
					if (pendingItems.length === 0) {
						const curCents = readSaldoCentsFromClienteDoc(cliSnap.data());
						return {
							appliedCents: 0,
							beforeCents: curCents,
							afterCents: curCents
						};
					}
					const freshSaldoCents = readSaldoCentsFromClienteDoc(cliSnap.data());
					const pendingTotalCents = pendingItems.reduce((sum, x) => sum + x.item.valorCents, 0);
					const appliedCents = zerarAbusadores ? freshSaldoCents : Math.min(freshSaldoCents, pendingTotalCents);
					const afterCents = Math.max(0, freshSaldoCents - appliedCents);
					const afterStr = fromCents(afterCents).toFixed(2);
					tx.set(cliRef, {
						saldoCreditos: afterStr,
						saldoBTM: fromCents(afterCents),
						updatedAt: ts
					}, { merge: true });
					let runningBeforeCents = freshSaldoCents;
					for (const { item, ref } of pendingItems) {
						const stepDeduct = zerarAbusadores ? Math.min(runningBeforeCents, item.valorCents) : Math.min(runningBeforeCents, item.valorCents);
						const runningAfterCents = Math.max(0, runningBeforeCents - stepDeduct);
						tx.set(ref, {
							id: `pedido_${item.pedidoId}`,
							tipo: "ajuste_retroativo_saldo",
							clienteId: foundCli.data.id ?? group.clienteId,
							clienteDocId: foundCli.docId,
							pedidoId: item.pedidoId,
							valorUsado: fromCents(stepDeduct),
							saldoAntes: fromCents(runningBeforeCents),
							saldoDepois: fromCents(runningAfterCents),
							motivo: zerarAbusadores ? "Ajuste retroativo com zeragem de saldo por pedidos sem baixa" : "Desconto retroativo automático de pedido pago com saldo sem baixa",
							data: ts,
							createdAt: ts
						});
						runningBeforeCents = runningAfterCents;
					}
					return {
						appliedCents,
						beforeCents: freshSaldoCents,
						afterCents
					};
				});
				totalValorCorrigidoCents += txRes.appliedCents;
				detalhes.push({
					clienteId: foundCli.data.id ?? group.clienteId,
					clienteNome: foundCli.data.nome || cliSummary?.nome || `Cliente #${key}`,
					saldoAntes: fromCents(txRes.beforeCents),
					totalNaoDescontado: fromCents(group.totalMissingCents),
					saldoDepois: fromCents(txRes.afterCents),
					valorDescontadoAgora: fromCents(txRes.appliedCents),
					pedidosAfetados: group.pedidos.map((x) => x.pedidoId)
				});
			} else {
				totalValorCorrigidoCents += targetDeductionCents;
				detalhes.push({
					clienteId: foundCli.data.id ?? group.clienteId,
					clienteNome: foundCli.data.nome || cliSummary?.nome || `Cliente #${key}`,
					saldoAntes: fromCents(saldoAtualCents),
					totalNaoDescontado: fromCents(group.totalMissingCents),
					saldoDepois: fromCents(saldoDepoisCents),
					valorDescontadoAgora: fromCents(targetDeductionCents),
					pedidosAfetados: group.pedidos.map((x) => x.pedidoId)
				});
			}
		}
		if (!dryRun && detalhes.length > 0) await appendRegistro("AUDITORIA_SALDO_BTM", `Auditoria retroativa de Saldo BTM aplicada: ${detalhes.length} cliente(s), ${totalPedidosSemBaixa} pedido(s), total descontado R$ ${fromCents(totalValorCorrigidoCents).toFixed(2)}.`, fromCents(totalValorCorrigidoCents).toFixed(2));
		return {
			ok: true,
			dryRun,
			totalClientesAfetados: detalhes.length,
			totalPedidosSemBaixa,
			totalValorCorrigido: fromCents(totalValorCorrigidoCents),
			detalhes
		};
	}
	if (pathname === "/api/cupons" && method === "POST") {
		await requireAdmCaller("Apenas administradores podem criar cupons.");
		const cleanCode = String(body.codigo ?? "").trim().toUpperCase().replace(/\s+/g, "");
		if (!cleanCode || cleanCode.length < 3) throw new Error("Informe um código de cupom com pelo menos 3 caracteres.");
		if ((await listCollection("cupons", 300)).some((c) => c.codigo.trim().toUpperCase() === cleanCode)) throw new Error(`O cupom ${cleanCode} já existe. Escolha outro código.`);
		const isEspecial = Boolean(body.especial);
		const id = generateNumericId();
		const cupom = {
			id,
			codigo: cleanCode,
			tipo: body.tipo || "FIXO",
			valor: body.tipo === "FRETE_GRATIS" ? "0.00" : toFixedMoney(Math.max(0, Number(body.valor ?? 0))),
			minSubtotal: toFixedMoney(Math.max(0, Number(body.minSubtotal ?? 0))),
			lojaId: body.lojaId ? Number(body.lojaId) : null,
			lojasIds: Array.isArray(body.lojasIds) ? body.lojasIds.map(Number) : [],
			cidade: String(body.cidade ?? "").trim(),
			clienteId: body.clienteId ? Number(body.clienteId) : null,
			maxUsos: isEspecial ? 1 : body.maxUsos ? Number(body.maxUsos) : null,
			validadeAte: body.validadeAte ? String(body.validadeAte) : null,
			ativo: body.ativo !== false,
			usos: 0,
			especial: isEspecial,
			descricao: String(body.descricao ?? "").trim().slice(0, 140),
			usadoPorClienteId: null,
			usadoPorNome: null,
			usadoPorEmail: null,
			usadoEm: null,
			usadoPedidoId: null,
			createdAt: nowIso()
		};
		await putDoc("cupons", String(id), cupom);
		return cupom;
	}
	const cupomMatch = pathname.match(/^\/api\/cupons\/(\d+)$/);
	if (cupomMatch && method === "PATCH") {
		await requireAdmCaller("Apenas administradores podem editar cupons.");
		const found = await findDocById("cupons", Number(cupomMatch[1]));
		if (!found) throw new Error("Cupom não encontrado.");
		if (found.data.especial && body.ativo === true && (found.data.usos >= 1 || Boolean(found.data.usadoPorNome))) throw new Error("Este cupom especial de uso único já foi utilizado e não pode ser reativado.");
		await putDoc("cupons", found.docId, stripUndefined({ ...body }));
		return {
			...found.data,
			...body
		};
	}
	if (cupomMatch && method === "DELETE") {
		await requireAdmCaller("Apenas administradores podem excluir cupons.");
		const found = await findDocById("cupons", Number(cupomMatch[1]));
		if (found) await removeDoc("cupons", found.docId);
		return { ok: true };
	}
	if (pathname === "/api/notificacoes" && method === "POST") {
		const callerNotif = await resolveCallerAuthContext();
		if (!callerNotif.authenticated) throw new Error("Sessão expirada. Faça login novamente.");
		const reqPortal = body.portal || "ALL";
		const reqTargetId = body.targetId ? Number(body.targetId) : null;
		if (!callerNotif.isAdm) {
			if (!(reqTargetId !== null && (reqPortal === "CLIENTE" && callerNotif.ownedClienteIds.has(reqTargetId) || reqPortal === "LOJA" && callerNotif.ownedLojaIds.has(reqTargetId) || reqPortal === "ENTREGADOR" && callerNotif.ownedEntregadorIds.has(reqTargetId)))) throw new Error("Apenas administradores podem enviar avisos gerais.");
		}
		const id = generateNumericId();
		const notif = {
			id,
			portal: reqPortal,
			targetId: reqTargetId,
			cidade: String(body.cidade ?? "").trim(),
			expiresAt: body.expiresAt ? String(body.expiresAt) : null,
			titulo: String(body.titulo ?? "Aviso BTMFood").trim(),
			mensagem: String(body.mensagem ?? "").trim(),
			lida: false,
			createdAt: nowIso()
		};
		await putDoc("notificacoes", String(id), notif);
		return notif;
	}
	if (pathname === "/api/notificacoes/ler" && method === "POST") {
		if (!(await resolveCallerAuthContext()).authenticated) throw new Error("Sessão expirada. Faça login novamente.");
		const portalFilter = String(body.portal ?? "").toUpperCase();
		const targetFilter = body.targetId ? Number(body.targetId) : null;
		const all = await listCollection("notificacoes", 200);
		const batch = writeBatch(db);
		let count = 0;
		for (const n of all) {
			if (n.lida) continue;
			if (portalFilter && n.portal !== "ALL" && n.portal !== portalFilter) continue;
			if (targetFilter && n.targetId && n.targetId !== targetFilter) continue;
			batch.set(doc(db, "notificacoes", String(n.id)), { lida: true }, { merge: true });
			count += 1;
		}
		if (count > 0) await batch.commit();
		return { ok: true };
	}
	const notifIdMatch = pathname.match(/^\/api\/notificacoes\/(\d+)$/);
	if (notifIdMatch && method === "DELETE") {
		const callerDelNotif = await resolveCallerAuthContext();
		if (!callerDelNotif.authenticated) throw new Error("Sessão expirada. Faça login novamente.");
		const found = await findDocById("notificacoes", Number(notifIdMatch[1]));
		if (found) {
			const n = found.data;
			const ownsTarget = n.targetId !== null && n.targetId !== void 0 && (n.portal === "CLIENTE" && callerDelNotif.ownedClienteIds.has(Number(n.targetId)) || n.portal === "LOJA" && callerDelNotif.ownedLojaIds.has(Number(n.targetId)) || n.portal === "ENTREGADOR" && callerDelNotif.ownedEntregadorIds.has(Number(n.targetId)));
			if (callerDelNotif.isAdm || ownsTarget) await removeDoc("notificacoes", found.docId);
			else await putDoc("notificacoes", found.docId, { lida: true });
		}
		return { ok: true };
	}
	if (pathname === "/api/notificacoes" && method === "DELETE") {
		const callerDelAll = await resolveCallerAuthContext();
		if (!callerDelAll.authenticated) throw new Error("Sessão expirada. Faça login novamente.");
		const portalFilter = (parsedUrl.searchParams.get("portal") || "").toUpperCase();
		const all = await listCollection("notificacoes", 200);
		const batch = writeBatch(db);
		let count = 0;
		for (const n of all) {
			if (portalFilter && n.portal !== "ALL" && n.portal !== portalFilter) continue;
			if (callerDelAll.isAdm) {
				batch.delete(doc(db, "notificacoes", String(n.id)));
				count += 1;
			} else if (n.targetId !== null && n.targetId !== void 0 && (n.portal === "CLIENTE" && callerDelAll.ownedClienteIds.has(Number(n.targetId)) || n.portal === "LOJA" && callerDelAll.ownedLojaIds.has(Number(n.targetId)) || n.portal === "ENTREGADOR" && callerDelAll.ownedEntregadorIds.has(Number(n.targetId)))) {
				batch.delete(doc(db, "notificacoes", String(n.id)));
				count += 1;
			}
		}
		if (count > 0) await batch.commit();
		return { ok: true };
	}
	if (pathname === "/api/suporte" && method === "POST") {
		const id = generateNumericId();
		const assuntoClean = String(body.assunto ?? "Suporte BTMFood").trim().slice(0, 160);
		const isRobotResolved = body.status === "RESOLVIDO" && assuntoClean.startsWith("[RESOLVIDO ROBÔ");
		const chamado = {
			id,
			origem: body.origem || "CLIENTE",
			remetenteNome: String(body.remetenteNome || auth.currentUser?.displayName || "Usuário").trim(),
			assunto: assuntoClean,
			mensagem: String(body.mensagem ?? "").trim().slice(0, 2e3),
			status: isRobotResolved ? "RESOLVIDO" : "ABERTO",
			respostaAdm: isRobotResolved ? String(body.respostaAdm ?? "Atendimento concluído automaticamente pelo Robô BTMFood.").trim().slice(0, 500) : "",
			createdAt: nowIso()
		};
		await putDoc("chamadosSuporte", String(id), chamado);
		return chamado;
	}
	const supMatch = pathname.match(/^\/api\/suporte\/(\d+)$/);
	if (supMatch && method === "PATCH") {
		const found = await findDocById("chamadosSuporte", Number(supMatch[1]));
		if (!found) throw new Error("Chamado não encontrado.");
		await putDoc("chamadosSuporte", found.docId, stripUndefined({ ...body }));
		return {
			...found.data,
			...body
		};
	}
	if (pathname === "/api/feedbacks" && method === "POST") {
		const id = generateNumericId();
		const fb = {
			id,
			portal: body.portal || "CLIENTE",
			autorNome: String(body.autorNome ?? "Usuário BTMFood").trim(),
			nota: Math.min(5, Math.max(1, Number(body.nota ?? 5))),
			comentario: String(body.comentario ?? "").trim(),
			createdAt: nowIso()
		};
		await putDoc("feedbacks", String(id), fb);
		return fb;
	}
	if (pathname === "/api/pedidos/calcular" && method === "POST") {
		const lojaId = Number(body.lojaId);
		const rawClienteId = body.clienteId ?? null;
		const itens = Array.isArray(body.itens) ? body.itens : [];
		const tipoEntrega = body.tipoEntrega === "RETIRADA" ? "RETIRADA" : "ENTREGA";
		const cupomCodigo = String(body.cupomCodigo ?? "").trim().toUpperCase();
		const usarCredito = Boolean(body.usarCreditos ?? body.usarCredito);
		const [lojaFound, cfgs, cupons, entregadores, clienteFound] = await Promise.all([
			findDocById("lojas", lojaId),
			getConfiguracoesFirestore(),
			listCollection("cupons", 200),
			listCollection("entregadores", 200),
			resolveClienteDocForSaldo(rawClienteId)
		]);
		const clienteId = clienteFound?.data.id ?? (rawClienteId ? Number(rawClienteId) || null : null);
		const loja = lojaFound?.data;
		const verifiedItens = reconcileOrderItemsWithStoreMenu(itens, loja);
		const subtotalCents = verifiedItens.reduce((sum, it) => sum + toCents(it.preco) * Math.max(0, Number(it.qtd) || 0), 0);
		const destLat = Number(body.destinoLat ?? clienteFound?.data.lat ?? loja?.lat ?? ALEGRE_ES_CENTER.lat);
		const destLng = Number(body.destinoLng ?? clienteFound?.data.lng ?? loja?.lng ?? ALEGRE_ES_CENTER.lng);
		let distanciaKm = 0;
		if (tipoEntrega === "ENTREGA" && loja) {
			if (!isValidRouteCoord(loja.lat, loja.lng)) throw new Error("Esta loja ainda não possui localização válida cadastrada no mapa.");
			if (!isValidRouteCoord(destLat, destLng)) throw new Error("Endereço de entrega sem coordenadas válidas para calcular a rota.");
			const routeInfo = await fetchSingleRouteDistanceKm({
				lat: destLat,
				lng: destLng
			}, {
				lat: Number(loja.lat),
				lng: Number(loja.lng)
			});
			if (!routeInfo) throw new Error("Não foi possível calcular a rota rodoviária até esta loja no momento. Tente novamente.");
			distanciaKm = routeInfo.distanceKm;
		}
		const rules = parseDeliveryPricingRules(cfgs);
		const platformRules = parseGfoodPlatformRules(cfgs);
		const weightEval = evaluateOrderWeightRules({
			loja,
			itens: verifiedItens,
			tipoEntrega
		});
		const isAguaGas = isAguaEGasCategory(loja?.categoria);
		const isOwnDriver = Boolean(loja?.usaEntregadorProprio);
		const freteProprio = getLojaFreteProprio(loja);
		const basePricing = calculateOrderPricing({
			subtotal: fromCents(subtotalCents),
			distanciaKm,
			rules,
			platformRules,
			maxAllowedKm: getEffectiveLojaCoverageKm(loja, platformRules),
			tipoEntrega,
			entregadorOrigem: isOwnDriver ? "PROPRIO" : "APP",
			mensalista: Boolean(loja?.planoMensalista),
			isAguaEGas: isAguaGas,
			isDeliveryOwnDriver: isOwnDriver && isDeliveryCategory(loja?.categoria),
			valorInicialFrete: freteProprio.valor_inicial,
			valorPorKmFrete: freteProprio.valor_por_km,
			freteGratisAcima: loja?.freteGratisAcima ?? null
		});
		let descontoCupom = 0;
		let cupomValido = false;
		let cupomMensagem = "";
		if (cupomCodigo) {
			const matched = cupons.find((c) => c.codigo.trim().toUpperCase() === cupomCodigo);
			const isSpecialAlreadyUsed = Boolean(matched?.especial && ((matched.usos || 0) >= 1 || matched.usadoPorNome));
			const isExpired = Boolean(matched?.validadeAte && (() => {
				const raw = String(matched.validadeAte).trim();
				const exp = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? /* @__PURE__ */ new Date(`${raw}T23:59:59.999`) : new Date(raw);
				return !Number.isNaN(exp.getTime()) && Date.now() > exp.getTime();
			})());
			const multiIds = Array.isArray(matched?.lojasIds) ? matched.lojasIds : [];
			const storeMismatch = Boolean(matched && (multiIds.length > 0 && !multiIds.includes(lojaId) || multiIds.length === 0 && matched.lojaId != null && matched.lojaId !== lojaId));
			const cityMismatch = Boolean(matched?.cidade && matched.cidade.trim() && !String(loja?.cidade ?? "").trim().toLowerCase().includes(matched.cidade.trim().toLowerCase()));
			if (!matched) cupomMensagem = "Cupom inválido ou não encontrado.";
			else if (isSpecialAlreadyUsed) cupomMensagem = "Este cupom especial de uso único já foi utilizado.";
			else if (!matched.ativo) cupomMensagem = "Este cupom está pausado ou indisponível.";
			else if (matched.clienteId != null && matched.clienteId !== (clienteId ?? null)) cupomMensagem = `Cupom ${matched.codigo} é exclusivo para outro cliente.`;
			else if (storeMismatch) cupomMensagem = `Cupom ${matched.codigo} não é válido para esta loja.`;
			else if (cityMismatch) cupomMensagem = `Cupom ${matched.codigo} válido apenas para ${matched.cidade}.`;
			else if (isExpired) cupomMensagem = `Cupom ${matched.codigo} expirou.`;
			else if (matched.maxUsos && (matched.usos || 0) >= matched.maxUsos) cupomMensagem = "Este cupom atingiu o limite de usos.";
			else if (toCents(matched.minSubtotal) > subtotalCents) cupomMensagem = `Pedido mínimo para este cupom: R$ ${matched.minSubtotal}.`;
			else {
				cupomValido = true;
				if (matched.tipo === "FRETE_GRATIS") descontoCupom = basePricing.taxaEntregaCliente;
				else if (matched.tipo === "PERCENTUAL") {
					const pct = Number(String(matched.valor ?? "0").replace(",", "."));
					descontoCupom = fromCents(Math.round(subtotalCents * (Number.isFinite(pct) ? Math.min(100, Math.max(0, pct)) : 0) / 100));
				} else descontoCupom = fromCents(Math.max(0, toCents(matched.valor)));
				cupomMensagem = matched.especial ? `Cupom Especial ${matched.codigo} aplicado (uso único)!` : `Cupom ${matched.codigo} aplicado!`;
			}
		}
		const finalPricing = calculateOrderPricing({
			subtotal: fromCents(subtotalCents),
			distanciaKm,
			rules,
			platformRules,
			maxAllowedKm: getEffectiveLojaCoverageKm(loja, platformRules),
			tipoEntrega,
			entregadorOrigem: isOwnDriver ? "PROPRIO" : "APP",
			descontoCupom,
			mensalista: Boolean(loja?.planoMensalista),
			isAguaEGas: isAguaGas,
			isDeliveryOwnDriver: isOwnDriver && isDeliveryCategory(loja?.categoria),
			valorInicialFrete: freteProprio.valor_inicial,
			valorPorKmFrete: freteProprio.valor_por_km,
			freteGratisAcima: loja?.freteGratisAcima ?? null
		});
		const saldoDispCents = clienteFound ? readSaldoCentsFromClienteDoc(clienteFound.data) : 0;
		const creditoAplicadoCents = usarCredito ? Math.min(saldoDispCents, toCents(finalPricing.valorTotalCliente)) : 0;
		const valorPagarFinal = fromCents(Math.max(0, toCents(finalPricing.valorTotalCliente) - creditoAplicadoCents));
		const availableDrivers = getAvailableDriversForStore(loja, entregadores, [], platformRules, finalPricing.distanciaKm);
		return {
			subtotal: finalPricing.subtotal,
			taxaEntrega: finalPricing.taxaEntregaCliente,
			descontoCupom: finalPricing.descontoCupom,
			cupomCodigo: cupomValido ? cupomCodigo : "",
			cupomValido,
			cupomMensagem,
			valorTotal: finalPricing.valorTotalCliente,
			creditoAplicado: fromCents(creditoAplicadoCents),
			valorPagarFinal,
			distanciaKm: finalPricing.distanciaKm,
			kmExtras: finalPricing.kmExtras,
			foraAreaEntrega: finalPricing.foraAreaEntrega,
			entregadoresDisponiveis: availableDrivers.length,
			tipoEntrega,
			pesoTotalKg: weightEval.pesoTotalKg,
			pesoLimiteKg: weightEval.limitePesoKg,
			pesoExcedido: weightEval.pesoExcedido,
			pesoModo: weightEval.modoPeso,
			pesoMensagem: weightEval.mensagem,
			usaEntregadorProprio: isOwnDriver
		};
	}
	if (pathname === "/api/pedidos" && method === "POST") {
		const clientRequestId = String(body.clientRequestId ?? "").trim();
		if (clientRequestId) {
			const existingByReq = (await listCollection("pedidos", 120)).find((p) => p.clientRequestId && p.clientRequestId === clientRequestId);
			if (existingByReq) return existingByReq;
		}
		const quote = await executeFirestoreApi("/api/pedidos/calcular", {
			method: "POST",
			body: JSON.stringify(body)
		});
		if (String(body.cupomCodigo ?? "").trim().toUpperCase() && !quote.cupomValido) throw new Error(quote.cupomMensagem || "Cupom inválido ou indisponível.");
		const lojaId = Number(body.lojaId);
		const rawClienteId = body.clienteId ?? null;
		const usarCreditoRequested = Boolean(body.usarCreditos ?? body.usarCredito);
		const [lojaFound, cfgs, clienteRec] = await Promise.all([
			findDocById("lojas", lojaId),
			getConfiguracoesFirestore(),
			resolveClienteDocForSaldo(rawClienteId)
		]);
		const clienteId = clienteRec && typeof clienteRec.data.id === "number" && Number.isFinite(clienteRec.data.id) ? clienteRec.data.id : Number.isFinite(Number(rawClienteId)) && Number(rawClienteId) > 0 ? Number(rawClienteId) : null;
		const loja = lojaFound?.data;
		if (!loja || !isLojaOnlineAndOpen(loja)) throw new Error("Esta loja está fechada no momento (offline) e não pode receber pedidos.");
		const storeCity = String(loja.cidade ?? "").trim();
		const customerCity = String(body.cidadeCliente || clienteRec?.data.cidade || "").trim();
		if (storeCity && customerCity && !areSameCity(storeCity, customerCity)) throw new Error(`Esta loja atende apenas a cidade de ${storeCity}. Pedidos de ${customerCity} não podem ser enviados para outra cidade.`);
		const pixCfg = getPlatformPixConfig(cfgs);
		const rules = parseDeliveryPricingRules(cfgs);
		const platformRules = parseGfoodPlatformRules(cfgs);
		const isOwnDriver = Boolean(loja?.usaEntregadorProprio);
		const freteProprio = getLojaFreteProprio(loja);
		const lojaEffectiveCoverageKm = getEffectiveLojaCoverageKm(loja, platformRules);
		const pricing = calculateOrderPricing({
			subtotal: quote.subtotal,
			distanciaKm: quote.distanciaKm,
			rules,
			platformRules,
			maxAllowedKm: lojaEffectiveCoverageKm,
			tipoEntrega: quote.tipoEntrega,
			entregadorOrigem: isOwnDriver ? "PROPRIO" : "APP",
			descontoCupom: quote.descontoCupom,
			mensalista: Boolean(loja?.planoMensalista),
			isAguaEGas: isAguaEGasCategory(loja?.categoria),
			isDeliveryOwnDriver: isOwnDriver && isDeliveryCategory(loja?.categoria),
			valorInicialFrete: freteProprio.valor_inicial,
			valorPorKmFrete: freteProprio.valor_por_km,
			freteGratisAcima: loja?.freteGratisAcima ?? null
		});
		if (quote.tipoEntrega === "ENTREGA" && pricing.foraAreaEntrega) throw new Error(`Endereço fora da área de entrega desta loja (limite de ${lojaEffectiveCoverageKm} km). Escolha Retirada no local.`);
		const formaPagamento = String(body.formaPagamento ?? "PIX").toUpperCase() === "CARTAO" ? "CARTAO" : String(body.formaPagamento ?? "PIX").toUpperCase() === "DINHEIRO" ? "DINHEIRO" : "PIX";
		const callerCreate = await resolveCallerAuthContext();
		if (clienteId !== null && callerCreate.authenticated && !callerCreate.isAdm && callerCreate.ownedClienteIds.size > 0 && !callerCreate.ownedClienteIds.has(clienteId)) throw new Error("Acesso negado: não é permitido criar pedido em nome de outro cliente.");
		const verifiedOrderItens = reconcileOrderItemsWithStoreMenu(Array.isArray(body.itens) ? body.itens : [], loja);
		if (verifiedOrderItens.length === 0) throw new Error("Adicione pelo menos 1 item válido ao pedido.");
		const id = generateNumericId();
		const isRetiradaOrder = quote.tipoEntrega === "RETIRADA";
		const codigoEntrega = isRetiradaOrder ? "" : generateDeliveryPin4();
		const codigoEntregaHash = isRetiradaOrder ? "" : hashDeliveryPin(id, codigoEntrega);
		const ts = nowIso();
		const totalPedidoCents = Math.max(0, toCents(pricing.valorTotalCliente));
		const pedido = {
			id,
			lojaId,
			clienteId,
			entregadorId: null,
			clienteNome: String(body.clienteNome || auth.currentUser?.displayName || "Cliente").trim(),
			enderecoEntrega: String(body.enderecoEntrega ?? "").trim(),
			destinoLat: Number(body.destinoLat ?? loja?.lat ?? ALEGRE_ES_CENTER.lat),
			destinoLng: Number(body.destinoLng ?? loja?.lng ?? ALEGRE_ES_CENTER.lng),
			distanciaKm: pricing.distanciaKm,
			recusadoPorIds: [],
			itens: verifiedOrderItens,
			subtotal: pricing.subtotal.toFixed(2),
			taxaEntrega: pricing.taxaEntregaCliente.toFixed(2),
			valorTotal: pricing.valorTotalCliente.toFixed(2),
			valorLoja: pricing.valorLoja.toFixed(2),
			valorEntregador: pricing.valorEntregador.toFixed(2),
			taxaLoja: pricing.taxaPedidoLoja.toFixed(2),
			valorApp: pricing.ganhoAppTotal.toFixed(2),
			formaPagamento,
			parcelasCartao: body.parcelasCartao ? Number(body.parcelasCartao) : 1,
			tipoEntrega: quote.tipoEntrega,
			cupomCodigo: quote.cupomValido ? quote.cupomCodigo : "",
			descontoCupom: pricing.descontoCupom.toFixed(2),
			entregadorOrigem: isOwnDriver ? "PROPRIO" : "APP",
			status: formaPagamento === "DINHEIRO" && isRetiradaOrder ? "NOVO" : "AGUARDANDO_CONFIRMACAO",
			pixConfirmado: formaPagamento === "DINHEIRO" && isRetiradaOrder,
			pixChaveUsada: pixCfg.chavePix,
			creditoUsado: "0.00",
			valorPagoComSaldo: 0,
			statusPagamentoSaldo: "",
			codigoEntrega,
			codigoEntregaHash,
			temCodigoEntrega: !isRetiradaOrder,
			pagoLoja: false,
			pagoEntregador: false,
			createdAt: ts,
			updatedAt: ts
		};
		const resolvedBuyerName = String(clienteRec?.data.nome || body.clienteNome || auth.currentUser?.displayName || "Cliente").trim();
		const resolvedBuyerEmail = String(clienteRec?.data.email || auth.currentUser?.email || "").trim().toLowerCase();
		let targetCupomRef = null;
		if (quote.cupomValido && quote.cupomCodigo) {
			const targetCupom = (await listCollection("cupons", 300)).find((c) => c.codigo.trim().toUpperCase() === quote.cupomCodigo.toUpperCase());
			if (targetCupom) targetCupomRef = doc(db, "cupons", String(targetCupom.id));
		}
		const pedidoRef = doc(db, "pedidos", String(id));
		const cliRef = clienteRec ? doc(db, "clientes", clienteRec.docId) : null;
		const resolvedUserUid = String(clienteRec?.data.uid || clienteRec?.data.authUid || auth.currentUser?.uid || "").trim();
		const userRef = resolvedUserUid ? doc(db, "users", resolvedUserUid) : null;
		const saldoTxRef = doc(db, "transacoesSaldo", `pedido_${id}`);
		const reqLockRef = clientRequestId ? doc(db, "transacoesSaldo", `req_${sanitizeConfigDocId(clientRequestId)}`) : null;
		if (usarCreditoRequested && !cliRef) throw new Error("Não foi possível localizar sua conta de cliente para debitar o Saldo BTM.");
		const txOutcome = await runTransaction(db, async (tx) => {
			const [existingPedidoSnap, existingSaldoTxSnap, existingReqLockSnap, cliSnap, userSnap, cupomSnap] = await Promise.all([
				tx.get(pedidoRef),
				tx.get(saldoTxRef),
				reqLockRef ? tx.get(reqLockRef) : Promise.resolve(null),
				cliRef ? tx.get(cliRef) : Promise.resolve(null),
				userRef ? tx.get(userRef) : Promise.resolve(null),
				targetCupomRef ? tx.get(targetCupomRef) : Promise.resolve(null)
			]);
			if (existingReqLockSnap?.exists()) return {
				duplicate: true,
				duplicatePedidoId: Number(existingReqLockSnap.data()?.pedidoId ?? 0),
				finalPedido: pedido
			};
			if (existingSaldoTxSnap.exists() || existingPedidoSnap.exists()) throw new Error("Este pedido já utilizou Saldo BTM ou já foi finalizado. Atualize a tela.");
			let cupomWritePatch = null;
			if (targetCupomRef) {
				if (!cupomSnap?.exists()) throw new Error("Cupom não encontrado.");
				const freshCupom = cupomSnap.data();
				const currentUsos = Number(freshCupom.usos || 0);
				if (freshCupom.especial && (currentUsos >= 1 || Boolean(freshCupom.usadoPorNome))) throw new Error("Este cupom especial de uso único já foi utilizado.");
				if (!freshCupom.ativo) throw new Error("Este cupom foi pausado ou encerrado.");
				if (freshCupom.maxUsos && currentUsos >= freshCupom.maxUsos) throw new Error("Este cupom atingiu o limite de usos.");
				const nextUsos = currentUsos + 1;
				cupomWritePatch = {
					usos: nextUsos,
					ativo: Boolean(freshCupom.especial || freshCupom.maxUsos && nextUsos >= freshCupom.maxUsos) ? false : freshCupom.ativo,
					usadoPorClienteId: clienteId ?? null,
					usadoPorNome: resolvedBuyerName,
					usadoPorEmail: resolvedBuyerEmail || null,
					usadoEm: ts,
					usadoPedidoId: id
				};
			}
			let saldoAntesCents = 0;
			let valorUsadoCents = 0;
			let saldoDepoisCents = 0;
			if (cliSnap?.exists()) saldoAntesCents = readSaldoCentsFromClienteDoc(cliSnap.data());
			else if (userSnap?.exists()) {
				const uData = userSnap.data();
				saldoAntesCents = Math.max(0, toCents(uData.saldoBTM ?? uData.saldoCreditos));
			}
			if (usarCreditoRequested) {
				if (!cliSnap?.exists()) throw new Error("Cadastro do cliente não encontrado no Firestore para descontar o Saldo BTM.");
				valorUsadoCents = Math.min(saldoAntesCents, totalPedidoCents);
				saldoDepoisCents = Math.max(0, saldoAntesCents - valorUsadoCents);
			} else saldoDepoisCents = saldoAntesCents;
			const valorRestanteCents = Math.max(0, totalPedidoCents - valorUsadoCents);
			if (formaPagamento === "DINHEIRO" && quote.tipoEntrega !== "RETIRADA" && valorRestanteCents > 0) throw new Error("Pagamento em dinheiro disponível somente para retirada na loja. Para entrega, pague via PIX, Cartão ou Saldo.");
			const isCashRetirada = formaPagamento === "DINHEIRO" && quote.tipoEntrega === "RETIRADA";
			const pagoIntegralComSaldo = valorUsadoCents > 0 && valorRestanteCents === 0;
			const saldoAntesNum = fromCents(saldoAntesCents);
			const saldoDepoisNum = fromCents(saldoDepoisCents);
			const saldoDepoisStr = saldoDepoisNum.toFixed(2);
			const valorUsadoNum = fromCents(valorUsadoCents);
			const finalPedido = {
				...pedido,
				creditoUsado: valorUsadoNum.toFixed(2),
				valorPagoComSaldo: valorUsadoNum,
				statusPagamentoSaldo: pagoIntegralComSaldo ? "Pago com Saldo" : valorUsadoCents > 0 ? "Saldo Parcial" : "",
				saldoAntesPedido: saldoAntesNum.toFixed(2),
				saldoDepoisPedido: saldoDepoisStr,
				status: !isCashRetirada && valorRestanteCents > 0 ? "AGUARDANDO_CONFIRMACAO" : "NOVO",
				pixConfirmado: isCashRetirada || valorRestanteCents === 0
			};
			if (targetCupomRef && cupomWritePatch) tx.set(targetCupomRef, cupomWritePatch, { merge: true });
			if (valorUsadoCents > 0 && cliRef) {
				tx.set(cliRef, {
					saldoCreditos: saldoDepoisStr,
					saldoBTM: saldoDepoisNum,
					updatedAt: ts
				}, { merge: true });
				if (userRef) tx.set(userRef, {
					saldoBTM: saldoDepoisNum,
					saldoCreditos: saldoDepoisStr,
					updatedAt: ts
				}, { merge: true });
				const ledgerPayload = {
					id: `pedido_${id}`,
					tipo: "uso_saldo",
					clienteId: clienteRec.data.id ?? clienteId,
					clienteDocId: clienteRec.docId,
					userId: resolvedUserUid || null,
					pedidoId: id,
					valorUsado: valorUsadoNum,
					saldoAntes: saldoAntesNum,
					saldoDepois: saldoDepoisNum,
					descricao: `Pedido #${id} - -R$ ${valorUsadoNum.toFixed(2).replace(".", ",")} - Saldo restante R$ ${saldoDepoisStr.replace(".", ",")}`,
					data: ts,
					createdAt: ts
				};
				tx.set(saldoTxRef, ledgerPayload);
				if (resolvedUserUid) {
					const userExtratoRef = doc(db, "users", resolvedUserUid, "extratoSaldo", `pedido_${id}`);
					tx.set(userExtratoRef, ledgerPayload);
				}
			}
			if (reqLockRef) tx.set(reqLockRef, {
				id: reqLockRef.id,
				tipo: "lock_pedido",
				pedidoId: id,
				clienteId: clienteId ?? null,
				valorUsado: valorUsadoNum,
				data: ts,
				createdAt: ts
			});
			const pedidoRecord = {
				...finalPedido,
				...clientRequestId ? { clientRequestId } : {}
			};
			tx.set(pedidoRef, stripUndefined(pedidoRecord), { merge: true });
			return {
				duplicate: false,
				duplicatePedidoId: 0,
				finalPedido
			};
		});
		if (txOutcome.duplicate && txOutcome.duplicatePedidoId > 0) {
			const existing = await findDocById("pedidos", txOutcome.duplicatePedidoId);
			if (existing) return existing.data;
		}
		const createdFinalPedido = txOutcome.finalPedido;
		if (isPedidoConfirmedPaid(createdFinalPedido)) await ensurePedidoCaixaEntradaFirestore(createdFinalPedido, loja);
		return createdFinalPedido;
	}
	const pedidoActionMatch = pathname.match(/^\/api\/pedidos\/(\d+)(?:\/(.+))?$/);
	if (pedidoActionMatch) {
		const pedidoId = Number(pedidoActionMatch[1]);
		const action = pedidoActionMatch[2] || "";
		if (!action && method === "DELETE") {
			const found = await findDocById("pedidos", pedidoId);
			if (found) {
				const callerDel = await resolveCallerAuthContext();
				const isOwningStore = callerDel.ownedLojaIds.has(Number(found.data.lojaId));
				if (!callerDel.authenticated || !callerDel.isAdm && !isOwningStore) throw new Error("Acesso negado: apenas o ADM ou a loja titular pode excluir este pedido.");
				if (!callerDel.isAdm && isPedidoLockedByAppDriver(found.data)) throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
				await removeDoc("pedidos", found.docId);
				await removePedidoCaixaEntradaFirestore(found.data.id).catch(() => {});
			}
			return { ok: true };
		}
		const found = await findDocById("pedidos", pedidoId);
		if (!found) throw new Error("Pedido não encontrado.");
		const pedido = found.data;
		if (action === "pagamento/pix" && method === "POST") {
			const callerPix = await resolveCallerAuthContext();
			const ownsOrderForPix = pedido.clienteId !== null && pedido.clienteId !== void 0 && callerPix.ownedClienteIds.has(Number(pedido.clienteId));
			if (!callerPix.authenticated || !callerPix.isAdm && !ownsOrderForPix) throw new Error("Acesso negado: apenas o cliente do pedido pode gerar o PIX.");
			if (pedido.status === "CANCELADO" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO") throw new Error("Este pedido foi cancelado e não pode mais ser pago.");
			if (pedido.pixConfirmado || pedido.status !== "AGUARDANDO_CONFIRMACAO") return {
				pedido,
				payment: (await readJsonConfigArray("btm_pedidos_mp_pagamentos_v1")).find((p) => p.pedidoId === pedido.id) ?? null
			};
			const [cfgs, mpStored] = await Promise.all([getConfiguracoesFirestore(), getStoredMpConfig()]);
			const pixCfg = getPlatformPixConfig(cfgs);
			const valor = Math.max(0, fromCents(toCents(pedido.valorTotal) - toCents(pedido.creditoUsado)));
			if (valor <= 0) {
				const paidNow = {
					...pedido,
					status: "NOVO",
					pixConfirmado: true,
					updatedAt: nowIso()
				};
				await putDoc("pedidos", found.docId, {
					status: "NOVO",
					pixConfirmado: true,
					updatedAt: paidNow.updatedAt
				});
				await ensurePedidoCaixaEntradaFirestore(paidNow);
				return {
					pedido: paidNow,
					payment: null
				};
			}
			const qrCode = generatePixBrCode({
				chavePix: pixCfg.chavePix,
				valor,
				nomeRecebedor: pixCfg.nomeRecebedor,
				cidade: pixCfg.cidade,
				txId: `PED${pedido.id}`.slice(0, 25)
			});
			const payment = {
				pedidoId: pedido.id,
				mpPaymentId: `PIX-${pedido.id}-${Date.now()}`,
				metodo: "PIX",
				modo: mpStored.mode === "REAL" ? "REAL" : "TESTE",
				status: "PENDENTE",
				mpStatus: "pending",
				valor,
				qrCode,
				qrCodeBase64: "",
				expiraEm: new Date(Date.now() + 18e5).toISOString(),
				criadoEm: nowIso(),
				atualizadoEm: nowIso()
			};
			const existing = await readJsonConfigArray(ORDER_MP_PAYMENTS_CONFIG_KEY);
			await saveJsonConfigArray(ORDER_MP_PAYMENTS_CONFIG_KEY, [payment, ...existing.filter((p) => p.pedidoId !== pedido.id)].slice(0, 150));
			return {
				pedido,
				payment
			};
		}
		if (action === "pagamento/cartao" && method === "POST") {
			const callerCard = await resolveCallerAuthContext();
			const ownsOrderForCard = pedido.clienteId !== null && pedido.clienteId !== void 0 && callerCard.ownedClienteIds.has(Number(pedido.clienteId));
			if (!callerCard.authenticated || !callerCard.isAdm && !ownsOrderForCard) throw new Error("Acesso negado: apenas o cliente do pedido pode realizar o pagamento.");
			const cardTokenClean = String(body.cardToken ?? "").trim();
			if (!/^[a-zA-Z0-9_-]{16,128}$/.test(cardTokenClean)) throw new Error("Token do cartão inválido. Preencha os dados do cartão novamente.");
			const rawCardMethod = String(body.paymentMethodId ?? "visa").trim().toLowerCase();
			if (!/^[a-z0-9_]{2,32}$/.test(rawCardMethod)) throw new Error("Bandeira/método do cartão inválido.");
			if (pedido.status === "CANCELADO" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO") throw new Error("Este pedido foi cancelado e não pode mais ser pago.");
			if (pedido.pixConfirmado || pedido.status !== "AGUARDANDO_CONFIRMACAO") return {
				pedido,
				payment: (await readJsonConfigArray("btm_pedidos_mp_pagamentos_v1")).find((p) => p.pedidoId === pedido.id) ?? null
			};
			const [mpStored, cfgsForCard] = await Promise.all([getStoredMpConfig(), getConfiguracoesFirestore()]);
			const cardRules = parseGfoodPlatformRules(cfgsForCard);
			const valorBase = Math.max(0, fromCents(toCents(pedido.valorTotal) - toCents(pedido.creditoUsado)));
			const requestedInstallments = Math.max(1, Math.min(12, Math.floor(Number(body.installments ?? pedido.parcelasCartao ?? 1) || 1)));
			const installmentDetails = computeCardInstallmentDetails(valorBase, requestedInstallments, cardRules.valorMinParcelamentoCartao);
			const valorCobrado = installmentDetails.parcelas > 1 ? installmentDetails.totalComJuros : valorBase;
			const approvedAt = nowIso();
			const pedidoRef = doc(db, "pedidos", found.docId);
			const txResult = await runTransaction(db, async (tx) => {
				const pSnap = await tx.get(pedidoRef);
				const fresh = pSnap.exists() ? pSnap.data() : pedido;
				if (fresh.status === "CANCELADO" || fresh.status === "DEVOLVIDO" || fresh.status === "NAO_DEVOLVIDO") throw new Error("Este pedido foi cancelado e não pode mais ser pago.");
				if (fresh.pixConfirmado || fresh.status !== "AGUARDANDO_CONFIRMACAO") return {
					transitioned: false,
					pedido: fresh
				};
				const updatedPedido = {
					...fresh,
					formaPagamento: "CARTAO",
					parcelasCartao: installmentDetails.parcelas,
					status: "NOVO",
					pixConfirmado: true,
					updatedAt: approvedAt
				};
				tx.set(pedidoRef, {
					formaPagamento: "CARTAO",
					parcelasCartao: installmentDetails.parcelas,
					status: "NOVO",
					pixConfirmado: true,
					updatedAt: approvedAt
				}, { merge: true });
				return {
					transitioned: true,
					pedido: updatedPedido
				};
			});
			if (!txResult.transitioned) {
				const existingPay = (await readJsonConfigArray("btm_pedidos_mp_pagamentos_v1")).find((p) => p.pedidoId === pedido.id) ?? null;
				return {
					pedido: txResult.pedido,
					payment: existingPay
				};
			}
			const payment = {
				pedidoId: pedido.id,
				mpPaymentId: `CARD-${pedido.id}-${Date.now()}`,
				metodo: "CARTAO",
				modo: mpStored.mode === "REAL" ? "REAL" : "TESTE",
				status: "APROVADO",
				mpStatus: "approved",
				valor: valorCobrado,
				cardLast4: String(body.last4 ?? "0000").replace(/\D/g, "").slice(-4) || "0000",
				paymentMethodId: rawCardMethod,
				installments: installmentDetails.parcelas,
				criadoEm: approvedAt,
				atualizadoEm: approvedAt,
				aprovadoEm: approvedAt
			};
			await ensurePedidoCaixaEntradaFirestore(txResult.pedido);
			const existing = await readJsonConfigArray(ORDER_MP_PAYMENTS_CONFIG_KEY);
			await saveJsonConfigArray(ORDER_MP_PAYMENTS_CONFIG_KEY, [payment, ...existing.filter((p) => p.pedidoId !== pedido.id)].slice(0, 150));
			return {
				pedido: txResult.pedido,
				payment
			};
		}
		if (action === "pagamento/status" && method === "GET") {
			const callerPayStatus = await resolveCallerAuthContext();
			const canViewPayment = callerPayStatus.isAdm || callerPayStatus.ownedLojaIds.has(Number(pedido.lojaId)) || pedido.clienteId !== null && pedido.clienteId !== void 0 && callerPayStatus.ownedClienteIds.has(Number(pedido.clienteId));
			if (!callerPayStatus.authenticated || !canViewPayment) throw new Error("Acesso negado: você não tem permissão para consultar este pagamento.");
			const existing = await readJsonConfigArray(ORDER_MP_PAYMENTS_CONFIG_KEY);
			let payment = existing.find((p) => p.pedidoId === pedido.id) ?? null;
			if (payment && payment.status === "PENDENTE" && !pedido.pixConfirmado && pedido.status === "AGUARDANDO_CONFIRMACAO" && payment.expiraEm && Number.isFinite(Date.parse(payment.expiraEm)) && Date.now() > Date.parse(payment.expiraEm)) {
				payment = {
					...payment,
					status: "CANCELADO",
					mpStatus: "expired",
					atualizadoEm: nowIso()
				};
				await saveJsonConfigArray(ORDER_MP_PAYMENTS_CONFIG_KEY, [payment, ...existing.filter((p) => p.pedidoId !== pedido.id)].slice(0, 150));
			}
			return {
				pedido,
				payment
			};
		}
		if (action === "confirmar-pix" && method === "POST") {
			await requireAdmCaller("Apenas o ADM pode confirmar manualmente o pagamento de um pedido pendente.");
			if (pedido.status === "CANCELADO" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO") throw new Error("Pedido cancelado não pode ter pagamento confirmado.");
			const patch = {
				pixConfirmado: true,
				status: pedido.status === "AGUARDANDO_CONFIRMACAO" ? "NOVO" : pedido.status,
				updatedAt: nowIso()
			};
			await putDoc("pedidos", found.docId, patch);
			const confirmedPedido = {
				...pedido,
				...patch
			};
			await ensurePedidoCaixaEntradaFirestore(confirmedPedido);
			await appendRegistro("PAGAMENTO_CONFIRMADO_ADM", `Pagamento do pedido #${pedido.id} confirmado manualmente pelo ADM.`).catch(() => {});
			return confirmedPedido;
		}
		if (action === "cancelar" && method === "POST") {
			const callerCancel = await resolveCallerAuthContext();
			const ownsOrderAsClient = pedido.clienteId !== null && pedido.clienteId !== void 0 && callerCancel.ownedClienteIds.has(Number(pedido.clienteId));
			if (!callerCancel.authenticated || !callerCancel.isAdm && !ownsOrderAsClient) throw new Error("Acesso negado: você só pode cancelar os seus próprios pedidos.");
			if (pedido.status === "ENTREGUE") {
				await appendRegistro("CANCELAMENTO_BLOQUEADO", `${BLOCKED_DELIVERED_CANCEL_LOG} (Pedido #${pedido.id}, cliente #${pedido.clienteId ?? "N/A"}).`).catch(() => {});
				console.warn(BLOCKED_DELIVERED_CANCEL_LOG, { pedidoId: pedido.id });
				throw new Error(`${BLOCKED_DELIVERED_CANCEL_LOG}. Este pedido já foi entregue e não pode ser cancelado.`);
			}
			if (!canClienteCancelPedido(pedido)) throw new Error(pedido.coletadoLojaEm || pedido.status === "EM_ENTREGA" ? "Não é possível cancelar: o entregador já saiu para entrega." : "Não é possível cancelar: a loja já aceitou este pedido.");
			return await executeFirestoreApi(`/api/pedidos/${pedidoId}/status`, {
				method: "PATCH",
				body: JSON.stringify({
					status: "CANCELADO",
					origem: "CLIENTE",
					motivo: body.motivo
				})
			});
		}
		if (action === "status" && method === "PATCH") {
			const nextStatus = String(body.status ?? pedido.status);
			const origemNorm = String(body.origem ?? body.portal ?? "").toUpperCase();
			const callerStatus = await resolveCallerAuthContext();
			if (!callerStatus.authenticated) throw new Error("Sessão expirada. Faça login novamente.");
			const isOwningStore = callerStatus.ownedLojaIds.has(Number(pedido.lojaId));
			const isOwningClient = pedido.clienteId !== null && pedido.clienteId !== void 0 && callerStatus.ownedClienteIds.has(Number(pedido.clienteId));
			const isAssignedDriver = pedido.entregadorId !== null && pedido.entregadorId !== void 0 && callerStatus.ownedEntregadorIds.has(Number(pedido.entregadorId));
			const requestedDriverId = body.entregadorId ? Number(body.entregadorId) : 0;
			const isAcceptingOwnDriver = nextStatus === "EM_ENTREGA" && requestedDriverId > 0 && callerStatus.ownedEntregadorIds.has(requestedDriverId);
			if (!callerStatus.isAdm) {
				if (isOwningStore && origemNorm !== "ENTREGADOR" && origemNorm !== "CLIENTE") {
					if (isPedidoLockedByAppDriver(pedido)) throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
				} else if (isAssignedDriver || isAcceptingOwnDriver) {
					if (nextStatus !== "EM_ENTREGA" && nextStatus !== "ENTREGUE") throw new Error("Entregador só pode aceitar ou finalizar entregas atribuídas a ele.");
					if (nextStatus === "ENTREGUE" && !isAssignedDriver) throw new Error("Apenas o entregador designado pode finalizar esta entrega.");
				} else if (isOwningClient) {
					if (nextStatus !== "CANCELADO") throw new Error("Acesso negado: cliente não pode alterar o andamento do pedido.");
				} else throw new Error("Acesso negado: você não tem permissão para alterar este pedido.");
			}
			const isClientCancel = nextStatus === "CANCELADO" && (origemNorm === "CLIENTE" || !callerStatus.isAdm && !isOwningStore && isOwningClient);
			const isLojaAction = origemNorm === "LOJA" || !callerStatus.isAdm && isOwningStore && !isAssignedDriver && !isAcceptingOwnDriver;
			if ((pedido.status === "ENTREGUE" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO") && nextStatus !== pedido.status) {
				if (nextStatus === "CANCELADO" && pedido.status === "ENTREGUE") {
					await appendRegistro("CANCELAMENTO_BLOQUEADO", `${BLOCKED_DELIVERED_CANCEL_LOG} (Pedido #${pedido.id}, origem: ${origemNorm || "DESCONHECIDA"}).`).catch(() => {});
					console.warn(BLOCKED_DELIVERED_CANCEL_LOG, {
						pedidoId: pedido.id,
						origem: origemNorm || "DESCONHECIDA"
					});
					throw new Error(`${BLOCKED_DELIVERED_CANCEL_LOG}. Este pedido já foi entregue e não pode ser cancelado.`);
				}
				throw new Error(`Este pedido já foi finalizado (${pedido.status}) e não pode ter o status alterado.`);
			}
			if (pedido.status === "CANCELADO" && nextStatus !== "CANCELADO") throw new Error("Este pedido já foi cancelado e não pode ser reaberto.");
			if (isLojaAction && isPedidoLockedByAppDriver(pedido)) throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
			if (body.entregadorOrigem === "PROPRIO" && isPedidoLockedByAppDriver(pedido)) throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
			if (isClientCancel && !canClienteCancelPedido(pedido)) throw new Error(pedido.coletadoLojaEm || pedido.entregadorOrigem === "PROPRIO" ? "Não é possível cancelar: o entregador já saiu para entrega." : pedido.status === "EM_ENTREGA" ? "Não é possível cancelar: o entregador já está indo buscar seu pedido na loja." : "Não é possível cancelar: a loja já aceitou este pedido.");
			if ((pedido.status === "AGUARDANDO_CONFIRMACAO" || !isPedidoConfirmedPaid(pedido)) && nextStatus !== "CANCELADO" && nextStatus !== "AGUARDANDO_CONFIRMACAO") throw new Error("Pagamento ainda não confirmado pelo cliente. O pedido só pode ser aceito ou avançar após a aprovação do pagamento.");
			const patch = {
				status: nextStatus,
				updatedAt: nowIso()
			};
			if (body.entregadorOrigem === "APP" || body.entregadorOrigem === "PROPRIO") patch.entregadorOrigem = body.entregadorOrigem;
			if (body.entregadorId !== void 0) patch.entregadorId = body.entregadorId ? Number(body.entregadorId) : null;
			if (body.entregadorOrigem === "PROPRIO" || nextStatus === "PRONTO" || nextStatus === "ACEITO" || nextStatus === "EM_ENTREGA" || nextStatus === "ENTREGUE" || nextStatus === "CANCELADO") {
				patch.chamadaEntregadorId = null;
				patch.chamadaIniciadaEm = null;
			}
			if (body.entregadorOrigem === "PROPRIO") {
				patch.entregadorId = null;
				if (nextStatus === "EM_ENTREGA" && !pedido.coletadoLojaEm) patch.coletadoLojaEm = nowIso();
			}
			if (nextStatus === "CANCELADO" && pedido.status !== "CANCELADO") {
				const [entFound, cliFound, lojaFound, allPedidosCancel] = await Promise.all([
					pedido.entregadorId ? findDocById("entregadores", pedido.entregadorId) : Promise.resolve(null),
					pedido.clienteId ? resolveClienteDocForSaldo(pedido.clienteId) : Promise.resolve(null),
					findDocById("lojas", pedido.lojaId),
					pedido.entregadorId ? listCollection("pedidos", 500) : Promise.resolve([])
				]);
				const hasOtherActiveAfterCancel = pedido.entregadorId ? getDriverActiveBatchOrders(pedido.entregadorId, allPedidosCancel).some((o) => o.id !== pedido.id) : false;
				const pedidoRef = doc(db, "pedidos", found.docId);
				const estornoLockRef = doc(db, "transacoesSaldo", `estorno_pedido_${pedido.id}`);
				const cliRef = cliFound ? doc(db, "clientes", cliFound.docId) : null;
				const resolvedCliUid = String(cliFound?.data.uid || cliFound?.data.authUid || "").trim();
				const userRef = resolvedCliUid ? doc(db, "users", resolvedCliUid) : null;
				const lojaRef = lojaFound ? doc(db, "lojas", lojaFound.docId) : null;
				const entRef = entFound ? doc(db, "entregadores", entFound.docId) : null;
				const tsCancel = nowIso();
				await runTransaction(db, async (tx) => {
					const [pSnap, lockSnap, cliSnap, lSnap, eSnap] = await Promise.all([
						tx.get(pedidoRef),
						tx.get(estornoLockRef),
						cliRef ? tx.get(cliRef) : Promise.resolve(null),
						lojaRef ? tx.get(lojaRef) : Promise.resolve(null),
						entRef ? tx.get(entRef) : Promise.resolve(null)
					]);
					const freshP = pSnap.exists() ? pSnap.data() : pedido;
					if (freshP.status === "CANCELADO") return;
					if (freshP.status === "ENTREGUE") throw new Error(`${BLOCKED_DELIVERED_CANCEL_LOG}. Este pedido já foi entregue e não pode ser cancelado.`);
					if (freshP.status === "DEVOLVIDO" || freshP.status === "NAO_DEVOLVIDO") throw new Error(`Este pedido já foi finalizado (${freshP.status}) e não pode ser cancelado.`);
					if (isLojaAction && isPedidoLockedByAppDriver(freshP)) throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
					if (isClientCancel && !canClienteCancelPedido(freshP)) throw new Error(freshP.coletadoLojaEm || freshP.status === "EM_ENTREGA" ? "Não é possível cancelar: o entregador já saiu para entrega." : "Não é possível cancelar: a loja já aceitou este pedido.");
					const txPedidoPatch = {
						...patch,
						status: "CANCELADO",
						updatedAt: tsCancel
					};
					const credCents = Math.max(0, toCents(freshP.creditoUsado));
					const tipPaidCents = freshP.gorjetaPaga ? Math.max(0, toCents(freshP.gorjetaEntregador)) : 0;
					const totalRefundClientCents = credCents + tipPaidCents;
					if (!lockSnap.exists() && totalRefundClientCents > 0 && cliRef && cliSnap?.exists()) {
						const curCents = readSaldoCentsFromClienteDoc(cliSnap.data());
						const nextRefundCents = curCents + totalRefundClientCents;
						const curNum = fromCents(curCents);
						const nextNum = fromCents(nextRefundCents);
						const nextStr = nextNum.toFixed(2);
						const refundNum = fromCents(totalRefundClientCents);
						tx.set(cliRef, {
							saldoCreditos: nextStr,
							saldoBTM: nextNum,
							updatedAt: tsCancel
						}, { merge: true });
						if (userRef) tx.set(userRef, {
							saldoCreditos: nextStr,
							saldoBTM: nextNum,
							updatedAt: tsCancel
						}, { merge: true });
						const ledgerPayload = {
							id: `estorno_pedido_${pedido.id}`,
							tipo: "estorno_cancelamento",
							clienteId: cliFound?.data.id ?? freshP.clienteId ?? null,
							clienteDocId: cliFound?.docId ?? null,
							userId: resolvedCliUid || null,
							pedidoId: pedido.id,
							valorCreditado: refundNum,
							saldoAntes: curNum,
							saldoDepois: nextNum,
							descricao: `Estorno cancelamento - Pedido #${pedido.id} - +R$ ${refundNum.toFixed(2).replace(".", ",")} - Saldo atual R$ ${nextStr.replace(".", ",")}`,
							data: tsCancel,
							createdAt: tsCancel
						};
						tx.set(estornoLockRef, ledgerPayload);
						if (resolvedCliUid) tx.set(doc(db, "users", resolvedCliUid, "extratoSaldo", `estorno_pedido_${pedido.id}`), ledgerPayload);
					}
					if (freshP.pagoLoja && toCents(freshP.valorLoja) > 0 && lojaRef && lSnap?.exists()) {
						const curLoja = Math.max(0, toCents(lSnap.data().saldoReceber));
						tx.set(lojaRef, {
							saldoReceber: fromCents(Math.max(0, curLoja - toCents(freshP.valorLoja))).toFixed(2),
							updatedAt: tsCancel
						}, { merge: true });
						txPedidoPatch.pagoLoja = false;
						patch.pagoLoja = false;
					}
					if (entRef && eSnap?.exists()) {
						const eData = eSnap.data();
						const entPatch = {};
						if (eData.status === "EM_ROTA" && !hasOtherActiveAfterCancel) {
							const stillLiveOnline = Boolean(eData.gpsAtivo) && isDriverHeartbeatFresh(eData.gpsUpdatedAt ?? eData.ultimaAtividadeEm ?? null);
							entPatch.status = stillLiveOnline ? "ONLINE" : "OFFLINE";
							if (!stillLiveOnline) entPatch.gpsAtivo = false;
						}
						const driverReversalCents = (freshP.pagoEntregador ? Math.max(0, toCents(freshP.valorEntregador)) : 0) + tipPaidCents;
						if (driverReversalCents > 0) {
							const curEnt = Math.max(0, toCents(eData.saldoReceber));
							entPatch.saldoReceber = fromCents(Math.max(0, curEnt - driverReversalCents)).toFixed(2);
							txPedidoPatch.pagoEntregador = false;
							patch.pagoEntregador = false;
						}
						if (Object.keys(entPatch).length > 0) {
							entPatch.updatedAt = tsCancel;
							tx.set(entRef, entPatch, { merge: true });
						}
					}
					tx.set(pedidoRef, txPedidoPatch, { merge: true });
				});
				if (pedido.entregadorId && hasOtherActiveAfterCancel) {
					const remainingBatch = getDriverActiveBatchOrders(pedido.entregadorId, allPedidosCancel).filter((o) => o.id !== pedido.id);
					const reorderedAfterCancel = orderBatchDeliveriesByProximity(remainingBatch, lojaFound?.data ?? null);
					await Promise.all(reorderedAfterCancel.map(async (stop) => {
						const remDoc = await findDocById("pedidos", stop.pedido.id);
						if (!remDoc) return;
						await putDoc("pedidos", remDoc.docId, {
							rotaOrdem: stop.stopNumber,
							rotaTotalPedidos: reorderedAfterCancel.length,
							updatedAt: tsCancel
						}).catch(() => {});
					}));
				}
				if (!didPedidoReceiveOnlinePayment(pedido)) await removePedidoCaixaEntradaFirestore(pedido.id).catch(() => {});
				return {
					...pedido,
					...patch
				};
			}
			if (nextStatus === "EM_ENTREGA" && body.entregadorId) {
				const driverId = Number(body.entregadorId);
				const tsAccept = nowIso();
				const [ent, lojaAccept, allPedidosAccept, cfgsAccept] = await Promise.all([
					findDocById("entregadores", driverId),
					findDocById("lojas", pedido.lojaId),
					listCollection("pedidos", 500),
					getConfiguracoesFirestore()
				]);
				if (!ent) throw new Error("Cadastro do entregador não encontrado.");
				if (ent.data.status === "RESERVA") throw new Error("Sua conta está em RESERVA. Aguarde liberação do administrador para aceitar corridas.");
				if (ent.data.inativoAte && Number.isFinite(Date.parse(ent.data.inativoAte)) && Date.parse(ent.data.inativoAte) > Date.now()) throw new Error("Sua conta está em pausa temporária e não pode aceitar novas corridas agora.");
				const existingActiveBatch = getDriverActiveBatchOrders(driverId, allPedidosAccept).filter((o) => o.id !== pedido.id);
				const batchEligibility = canDriverAcceptBatchOrder(pedido, existingActiveBatch);
				if (!batchEligibility.allowed) throw new Error(batchEligibility.reason || "Não é possível acumular este pedido na rota atual.");
				patch.aceitoEntregadorEm = pedido.aceitoEntregadorEm || tsAccept;
				patch.entregadorOrigem = "APP";
				patch.entregadorId = driverId;
				if (pedido.status !== "EM_ENTREGA") {
					patch.coletadoLojaEm = null;
					patch.chegouClienteEm = null;
					patch.chegouLojaEm = null;
				}
				let batchGroupId = `rota_${pedido.id}`;
				let nextTotalInBatch = 1;
				if (existingActiveBatch.length > 0) {
					const platformRulesAccept = parseGfoodPlatformRules(cfgsAccept);
					const batchPayout = calculateBatchAdditionalOrderPayout({
						originalValorEntregadorCents: toCents(pedido.valorEntregador),
						originalValorAppCents: toCents(pedido.valorApp),
						legKm: batchEligibility.legKm,
						includeRouteBonus: true,
						platformRules: platformRulesAccept
					});
					batchGroupId = existingActiveBatch[0].rotaGrupoId || `rota_${existingActiveBatch[0].id}`;
					nextTotalInBatch = existingActiveBatch.length + 1;
					patch.valorEntregador = fromCents(batchPayout.valorEntregadorCents).toFixed(2);
					patch.valorApp = fromCents(batchPayout.valorAppCents).toFixed(2);
					patch.rotaGrupoId = batchGroupId;
					patch.rotaOrdem = nextTotalInBatch;
					patch.rotaTotalPedidos = nextTotalInBatch;
					patch.rotaBonusEntregador = fromCents(batchPayout.bonusRotaCents).toFixed(2);
					patch.rotaTrechoKm = batchPayout.legKm;
					patch.rotaEconomiaApp = fromCents(batchPayout.economiaAppCents).toFixed(2);
					const existingArrivalIso = existingActiveBatch.find((o) => o.chegouLojaEm)?.chegouLojaEm;
					if (existingArrivalIso && !pedido.chegouLojaEm) patch.chegouLojaEm = existingArrivalIso;
				} else {
					patch.rotaGrupoId = pedido.rotaGrupoId || batchGroupId;
					patch.rotaOrdem = pedido.rotaOrdem || 1;
					patch.rotaTotalPedidos = Math.max(1, Number(pedido.rotaTotalPedidos ?? 1));
					patch.rotaBonusEntregador = pedido.rotaBonusEntregador ?? "0.00";
					patch.rotaEconomiaApp = pedido.rotaEconomiaApp ?? "0.00";
				}
				const pedidoRef = doc(db, "pedidos", found.docId);
				const entRef = doc(db, "entregadores", ent.docId);
				await runTransaction(db, async (tx) => {
					const pSnap = await tx.get(pedidoRef);
					const freshP = pSnap.exists() ? pSnap.data() : pedido;
					if (freshP.status === "AGUARDANDO_CONFIRMACAO" || !isPedidoConfirmedPaid(freshP)) throw new Error("Pagamento ainda não confirmado pelo cliente. Não é possível aceitar este pedido.");
					if (freshP.status === "CANCELADO" || freshP.status === "ENTREGUE" || freshP.status === "DEVOLVIDO" || freshP.status === "NAO_DEVOLVIDO") throw new Error(`Este pedido não está mais disponível para entrega (${freshP.status}).`);
					if (freshP.entregadorOrigem === "PROPRIO" || freshP.tipoEntrega === "RETIRADA") throw new Error("Este pedido não está disponível para entregador do app.");
					if (freshP.status !== "PRONTO" && freshP.status !== "AGUARDANDO_ENTREGADOR" && !(freshP.status === "EM_ENTREGA" && Number(freshP.entregadorId) === driverId)) throw new Error("Este pedido ainda está em preparo na loja e não foi liberado para entrega.");
					if (freshP.entregadorId !== null && freshP.entregadorId !== void 0 && Number(freshP.entregadorId) !== driverId) throw new Error("Este pedido já foi aceito por outro entregador.");
					tx.set(pedidoRef, {
						...patch,
						updatedAt: tsAccept
					}, { merge: true });
					tx.set(entRef, {
						status: "EM_ROTA",
						gpsAtivo: true,
						gpsUpdatedAt: tsAccept,
						ultimaAtividadeEm: tsAccept,
						updatedAt: tsAccept
					}, { merge: true });
				});
				const updatedAcceptPedido = {
					...pedido,
					...patch
				};
				if (existingActiveBatch.length > 0) {
					const orderedStops = orderBatchDeliveriesByProximity([...existingActiveBatch, updatedAcceptPedido], lojaAccept?.data ?? null);
					const newStopForAccepted = orderedStops.find((s) => s.pedido.id === updatedAcceptPedido.id);
					if (newStopForAccepted) {
						updatedAcceptPedido.rotaOrdem = newStopForAccepted.stopNumber;
						updatedAcceptPedido.rotaTotalPedidos = orderedStops.length;
					}
					await Promise.all(orderedStops.map(async (stop) => {
						const stopDoc = await findDocById("pedidos", stop.pedido.id);
						if (!stopDoc) return;
						await putDoc("pedidos", stopDoc.docId, {
							rotaGrupoId: batchGroupId,
							rotaOrdem: stop.stopNumber,
							rotaTotalPedidos: orderedStops.length,
							updatedAt: tsAccept
						}).catch(() => {});
					}));
				}
				if (isPedidoConfirmedPaid(updatedAcceptPedido)) await ensurePedidoCaixaEntradaFirestore(updatedAcceptPedido);
				return String(body.origem ?? "").toUpperCase() === "ENTREGADOR" ? sanitizePedidoForDriver(updatedAcceptPedido) : updatedAcceptPedido;
			}
			if (nextStatus === "ENTREGUE") {
				const providedCode = String(body.codigoConfirmacao ?? body.codigoEntrega ?? "").replace(/\D/g, "").trim();
				const mustValidateCode = Boolean(body.validarCodigo) || providedCode.length > 0;
				const expectedPlain = String(pedido.codigoEntrega ?? "").trim();
				const hasExpectedCode = Boolean(expectedPlain || pedido.codigoEntregaHash);
				const codeMatches = providedCode.length === 4 && (expectedPlain && providedCode === expectedPlain || verifyDeliveryPinHash(pedido.id, providedCode, pedido.codigoEntregaHash));
				if (mustValidateCode && hasExpectedCode && !codeMatches) throw new Error(DELIVERY_PIN_ERROR_MSG);
				const isOfflineVerifiedDelivery = Boolean(body.entregueOffline) && hasExpectedCode && codeMatches;
				const offlineTs = typeof body.entregueOfflineEm === "string" && body.entregueOfflineEm.trim() ? body.entregueOfflineEm.trim() : nowIso();
				const reqOrigin = String(body.origem ?? "").toUpperCase();
				if (reqOrigin === "ENTREGADOR" && pedido.tipoEntrega !== "RETIRADA" && pedido.entregadorOrigem !== "PROPRIO" && !pedido.coletadoLojaEm && !isOfflineVerifiedDelivery) throw new Error("Confirme primeiro a retirada do pedido na loja antes de finalizar a entrega.");
				if (reqOrigin === "ENTREGADOR" && pedido.tipoEntrega !== "RETIRADA" && !isOfflineVerifiedDelivery && isValidRouteCoord(pedido.destinoLat, pedido.destinoLng)) {
					const driverLat = typeof body.lat === "number" && Number.isFinite(body.lat) ? body.lat : null;
					const driverLng = typeof body.lng === "number" && Number.isFinite(body.lng) ? body.lng : null;
					if (driverLat === null || driverLng === null || !isValidRouteCoord(driverLat, driverLng)) throw new Error(DRIVER_GPS_CUSTOMER_BLOCKED_MSG);
					if (haversineKm(pedido.destinoLat, pedido.destinoLng, driverLat, driverLng) * 1e3 > 100) throw new Error(DRIVER_GPS_CUSTOMER_BLOCKED_MSG);
				}
				if (isOfflineVerifiedDelivery) {
					patch.coletadoLojaEm = pedido.coletadoLojaEm || offlineTs;
					patch.chegouClienteEm = pedido.chegouClienteEm || offlineTs;
				}
				patch.entregueEm = pedido.entregueEm || (isOfflineVerifiedDelivery ? offlineTs : nowIso());
				patch.clienteConfirmouRecebimento = Boolean(pedido.clienteConfirmouRecebimento);
				patch.confirmadoAutomaticamenteApp = Boolean(pedido.confirmadoAutomaticamenteApp);
				const pedidoRef = doc(db, "pedidos", found.docId);
				const [lojaDoc, entDoc, allPedidosDeliver] = await Promise.all([
					findDocById("lojas", pedido.lojaId),
					pedido.entregadorId ? findDocById("entregadores", pedido.entregadorId) : Promise.resolve(null),
					pedido.entregadorId ? listCollection("pedidos", 500) : Promise.resolve([])
				]);
				const hasOtherActiveAfterDeliver = pedido.entregadorId ? getDriverActiveBatchOrders(pedido.entregadorId, allPedidosDeliver).some((o) => o.id !== pedido.id) : false;
				await runTransaction(db, async (tx) => {
					const pSnap = await tx.get(pedidoRef);
					const freshP = pSnap.exists() ? pSnap.data() : pedido;
					if (freshP.status === "CANCELADO" || freshP.status === "DEVOLVIDO" || freshP.status === "NAO_DEVOLVIDO") throw new Error(`Este pedido já foi encerrado (${freshP.status}) e não pode ser marcado como entregue.`);
					if (isLojaAction && isPedidoLockedByAppDriver(freshP)) throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
					const lojaRef = lojaDoc ? doc(db, "lojas", lojaDoc.docId) : null;
					const entRef = entDoc ? doc(db, "entregadores", entDoc.docId) : null;
					const [lSnap, eSnap] = await Promise.all([lojaRef ? tx.get(lojaRef) : Promise.resolve(null), entRef ? tx.get(entRef) : Promise.resolve(null)]);
					const txPedidoPatch = { ...patch };
					const isSecondaryBatchOrder = isSecondaryBatchPedido(freshP);
					const savedWaitCents = isSecondaryBatchOrder ? 0 : Math.min(STORE_WAIT_FEE_MAX_CENTS, Math.max(0, toCents(freshP.taxaEsperaLoja)));
					const computedWait = isSecondaryBatchOrder ? {
						feeCents: 0,
						totalMinutes: 0
					} : savedWaitCents > 0 ? {
						feeCents: savedWaitCents,
						totalMinutes: Number(freshP.esperaLojaMinutos ?? 0)
					} : freshP.chegouLojaEm && freshP.coletadoLojaEm ? calculateStoreWaitFee(freshP.chegouLojaEm, freshP.coletadoLojaEm) : {
						feeCents: 0,
						totalMinutes: 0
					};
					const waitFeeCents = !isSecondaryBatchOrder && freshP.entregadorId && freshP.entregadorOrigem !== "PROPRIO" ? Math.min(STORE_WAIT_FEE_MAX_CENTS, Math.max(0, computedWait.feeCents)) : 0;
					if (isSecondaryBatchOrder) {
						txPedidoPatch.taxaEsperaLoja = "0.00";
						patch.taxaEsperaLoja = "0.00";
					} else if (waitFeeCents > 0) {
						txPedidoPatch.taxaEsperaLoja = fromCents(waitFeeCents).toFixed(2);
						txPedidoPatch.esperaLojaMinutos = freshP.esperaLojaMinutos ?? computedWait.totalMinutes;
						patch.taxaEsperaLoja = fromCents(waitFeeCents).toFixed(2);
						patch.esperaLojaMinutos = freshP.esperaLojaMinutos ?? computedWait.totalMinutes;
					}
					const totalPedidoCents = getPedidoEffectiveTotalCents(freshP);
					const creditoUsadoCents = Math.max(0, toCents(freshP.creditoUsado));
					const cashCollectedCents = isPedidoCashInDriverHand(freshP) ? Math.max(0, totalPedidoCents - creditoUsadoCents) : 0;
					const isStoreDirectCash = cashCollectedCents > 0 && (freshP.tipoEntrega === "RETIRADA" || freshP.entregadorOrigem === "PROPRIO" || !freshP.entregadorId);
					if (!freshP.pagoLoja && lojaRef && lSnap?.exists()) {
						const lData = lSnap.data();
						const curLojaReceber = Math.max(0, toCents(lData.saldoReceber));
						const curLojaDevedor = Math.max(0, toCents(lData.saldoDevedor));
						const valorLojaCents = Math.max(0, toCents(freshP.valorLoja));
						if (isStoreDirectCash) {
							const netStoreCents = valorLojaCents - cashCollectedCents - waitFeeCents;
							tx.set(lojaRef, {
								...netStoreCents > 0 ? { saldoReceber: fromCents(curLojaReceber + netStoreCents).toFixed(2) } : {},
								...netStoreCents < 0 ? { saldoDevedor: fromCents(curLojaDevedor + Math.abs(netStoreCents)).toFixed(2) } : {}
							}, { merge: true });
						} else {
							const netStoreAfterWaitCents = valorLojaCents - waitFeeCents;
							tx.set(lojaRef, { ...netStoreAfterWaitCents >= 0 ? { saldoReceber: fromCents(curLojaReceber + netStoreAfterWaitCents).toFixed(2) } : { saldoDevedor: fromCents(curLojaDevedor + Math.abs(netStoreAfterWaitCents)).toFixed(2) } }, { merge: true });
						}
						txPedidoPatch.pagoLoja = true;
						patch.pagoLoja = true;
					}
					if (freshP.entregadorId && !freshP.pagoEntregador && entRef && eSnap?.exists()) {
						const eData = eSnap.data();
						const driverStillOnlineAfterDeliver = eData.status === "RESERVA" ? "RESERVA" : hasOtherActiveAfterDeliver ? "EM_ROTA" : Boolean(eData.gpsAtivo) && (isOfflineVerifiedDelivery || isDriverHeartbeatFresh(eData.gpsUpdatedAt ?? eData.ultimaAtividadeEm ?? null)) ? "ONLINE" : "OFFLINE";
						const driverGpsPatchAfterDeliver = driverStillOnlineAfterDeliver === "OFFLINE" ? { gpsAtivo: false } : driverStillOnlineAfterDeliver === "ONLINE" ? {
							gpsAtivo: true,
							gpsUpdatedAt: nowIso(),
							ultimaAtividadeEm: nowIso()
						} : {};
						const curEntReceber = Math.max(0, toCents(eData.saldoReceber));
						const curEntDevedor = Math.max(0, toCents(eData.saldoDevedor));
						const valorEntCents = Math.max(0, toCents(freshP.valorEntregador)) + waitFeeCents;
						if (cashCollectedCents > 0 && !isStoreDirectCash) {
							const netDriverCents = valorEntCents - cashCollectedCents;
							tx.set(entRef, {
								status: driverStillOnlineAfterDeliver,
								...driverGpsPatchAfterDeliver,
								...netDriverCents > 0 ? { saldoReceber: fromCents(curEntReceber + netDriverCents).toFixed(2) } : {},
								...netDriverCents < 0 ? { saldoDevedor: fromCents(curEntDevedor + Math.abs(netDriverCents)).toFixed(2) } : {}
							}, { merge: true });
						} else tx.set(entRef, {
							status: driverStillOnlineAfterDeliver,
							...driverGpsPatchAfterDeliver,
							saldoReceber: fromCents(curEntReceber + valorEntCents).toFixed(2)
						}, { merge: true });
						txPedidoPatch.pagoEntregador = true;
						patch.pagoEntregador = true;
					} else if (freshP.entregadorId && entRef && eSnap?.exists()) {
						const eData = eSnap.data();
						const driverStillOnlineAfterDeliver = eData.status === "RESERVA" ? "RESERVA" : hasOtherActiveAfterDeliver ? "EM_ROTA" : Boolean(eData.gpsAtivo) && (isOfflineVerifiedDelivery || isDriverHeartbeatFresh(eData.gpsUpdatedAt ?? eData.ultimaAtividadeEm ?? null)) ? "ONLINE" : "OFFLINE";
						tx.set(entRef, {
							status: driverStillOnlineAfterDeliver,
							...driverStillOnlineAfterDeliver === "OFFLINE" ? { gpsAtivo: false } : driverStillOnlineAfterDeliver === "ONLINE" ? {
								gpsAtivo: true,
								gpsUpdatedAt: nowIso(),
								ultimaAtividadeEm: nowIso()
							} : {}
						}, { merge: true });
					}
					tx.set(pedidoRef, txPedidoPatch, { merge: true });
				});
				if (pedido.entregadorId && hasOtherActiveAfterDeliver) {
					const remainingBatch = getDriverActiveBatchOrders(pedido.entregadorId, allPedidosDeliver).filter((o) => o.id !== pedido.id);
					const reorderedRemaining = orderBatchDeliveriesByProximity(remainingBatch, lojaDoc?.data ?? null);
					const tsReindex = nowIso();
					await Promise.all(reorderedRemaining.map(async (stop) => {
						const remDoc = await findDocById("pedidos", stop.pedido.id);
						if (!remDoc) return;
						await putDoc("pedidos", remDoc.docId, {
							rotaOrdem: stop.stopNumber,
							rotaTotalPedidos: reorderedRemaining.length,
							updatedAt: tsReindex
						}).catch(() => {});
					}));
				}
				const updatedPedido = {
					...pedido,
					...patch
				};
				if (isPedidoConfirmedPaid(updatedPedido)) await ensurePedidoCaixaEntradaFirestore(updatedPedido);
				return updatedPedido;
			}
			await putDoc("pedidos", found.docId, patch);
			const updatedPedido = {
				...pedido,
				...patch
			};
			if (isPedidoConfirmedPaid(updatedPedido)) await ensurePedidoCaixaEntradaFirestore(updatedPedido);
			return updatedPedido;
		}
		if (action === "chamar-entregador" && method === "POST") {
			const callerCall = await resolveCallerAuthContext();
			const ownsStoreForCall = callerCall.ownedLojaIds.has(Number(pedido.lojaId));
			if (!callerCall.authenticated || !callerCall.isAdm && !ownsStoreForCall) throw new Error("Acesso negado: apenas a loja titular ou o ADM pode chamar entregador.");
			if (!callerCall.isAdm && isPedidoLockedByAppDriver(pedido)) throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
			if (pedido.status === "AGUARDANDO_CONFIRMACAO" || !isPedidoConfirmedPaid(pedido)) throw new Error("Pagamento ainda não confirmado pelo cliente. Não é possível chamar entregador para este pedido.");
			const [entregadores, loja, cfgs, allPedidosCall] = await Promise.all([
				listCollection("entregadores", 200),
				findDocById("lojas", pedido.lojaId),
				getConfiguracoesFirestore(),
				listCollection("pedidos", 500)
			]);
			const platformRules = parseGfoodPlatformRules(cfgs);
			const avail = getProximityDispatchQueue(pedido, loja?.data, entregadores, platformRules, allPedidosCall);
			const patch = {
				status: "AGUARDANDO_ENTREGADOR",
				entregadorOrigem: "APP",
				chamadaEntregadorId: body.entregadorId ? Number(body.entregadorId) : avail[0]?.entregador.id ?? null,
				chamadaIniciadaEm: nowIso(),
				updatedAt: nowIso()
			};
			await putDoc("pedidos", found.docId, patch);
			return {
				...pedido,
				...patch
			};
		}
		if ((action === "expirar-chamada" || action === "recusar" || action === "timeout-aceite") && method === "POST") {
			const callerDisp = await resolveCallerAuthContext();
			const driverId = Number(body.entregadorId ?? pedido.chamadaEntregadorId ?? 0);
			const ownsLojaDisp = callerDisp.ownedLojaIds.has(Number(pedido.lojaId));
			const ownsDriverDisp = driverId > 0 && callerDisp.ownedEntregadorIds.has(driverId) || pedido.chamadaEntregadorId != null && callerDisp.ownedEntregadorIds.has(Number(pedido.chamadaEntregadorId));
			if (action === "expirar-chamada") {
				if (!callerDisp.authenticated || !callerDisp.isAdm && !ownsLojaDisp) throw new Error("Acesso negado: apenas a loja do pedido ou ADM pode expirar a chamada.");
				if (isPedidoLockedByAppDriver(pedido)) throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
			} else if (!callerDisp.authenticated || !callerDisp.isAdm && !ownsLojaDisp && !ownsDriverDisp) throw new Error("Acesso negado: você não tem permissão para recusar esta chamada.");
			const recusados = action === "expirar-chamada" ? [] : driverId ? Array.from(/* @__PURE__ */ new Set([...pedido.recusadoPorIds || [], driverId])) : pedido.recusadoPorIds || [];
			const [entregadores, loja, cfgs, allPedidosNext] = await Promise.all([
				listCollection("entregadores", 200),
				findDocById("lojas", pedido.lojaId),
				getConfiguracoesFirestore(),
				listCollection("pedidos", 500)
			]);
			const platformRules = parseGfoodPlatformRules(cfgs);
			const nextDriver = getProximityDispatchQueue({
				...pedido,
				recusadoPorIds: recusados
			}, loja?.data, entregadores, platformRules, allPedidosNext)[0]?.entregador ?? null;
			const shouldRevertToPronto = pedido.status === "AGUARDANDO_ENTREGADOR" && !pedido.entregadorId && !nextDriver;
			const nowStamp = nowIso();
			const proximaTentativaEm = action !== "expirar-chamada" && !nextDriver && recusados.length > 0 ? new Date(Date.now() + 6e4).toISOString() : null;
			const patch = {
				...shouldRevertToPronto ? { status: "PRONTO" } : {},
				recusadoPorIds: recusados,
				chamadaEntregadorId: nextDriver ? nextDriver.id : null,
				chamadaIniciadaEm: nextDriver ? nowStamp : null,
				proximaTentativaEm,
				updatedAt: nowStamp
			};
			await putDoc("pedidos", found.docId, patch);
			return {
				...pedido,
				...patch
			};
		}
		if (action === "reconvocar-entregador" && method === "POST") {
			const callerRetry = await resolveCallerAuthContext();
			const requestedDriverId = Number(body.entregadorId ?? 0);
			const ownsRequested = requestedDriverId > 0 && callerRetry.ownedEntregadorIds.has(requestedDriverId);
			if (!callerRetry.authenticated || !callerRetry.isAdm && !ownsRequested && callerRetry.ownedEntregadorIds.size === 0) throw new Error("Acesso negado para reconvocar entregador.");
			if (pedido.entregadorId !== null || pedido.status !== "PRONTO" && pedido.status !== "AGUARDANDO_ENTREGADOR") return pedido;
			const retrySourceIso = pedido.proximaTentativaEm ?? null;
			const retryTargetMs = retrySourceIso ? new Date(retrySourceIso).getTime() : new Date(pedido.updatedAt ?? pedido.createdAt).getTime() + 6e4;
			if (Number.isFinite(retryTargetMs) && Date.now() + 1500 < retryTargetMs) return pedido;
			const [entregadores, loja, cfgs, allPedidosRetry] = await Promise.all([
				listCollection("entregadores", 200),
				findDocById("lojas", pedido.lojaId),
				getConfiguracoesFirestore(),
				listCollection("pedidos", 500)
			]);
			const platformRules = parseGfoodPlatformRules(cfgs);
			const otherAvail = getProximityDispatchQueue(pedido, loja?.data, entregadores, platformRules, allPedidosRetry);
			if (otherAvail.length > 0) {
				const nowStamp = nowIso();
				const patch = {
					chamadaEntregadorId: otherAvail[0].entregador.id,
					chamadaIniciadaEm: nowStamp,
					proximaTentativaEm: null,
					updatedAt: nowStamp
				};
				await putDoc("pedidos", found.docId, patch);
				return {
					...pedido,
					...patch
				};
			}
			const targetDriverId = getProximityDispatchQueue({
				...pedido,
				recusadoPorIds: []
			}, loja?.data, entregadores, platformRules, allPedidosRetry)[0]?.entregador.id ?? (requestedDriverId > 0 ? requestedDriverId : null);
			const nowStamp = nowIso();
			const patch = {
				recusadoPorIds: [],
				chamadaEntregadorId: targetDriverId,
				chamadaIniciadaEm: targetDriverId ? nowStamp : null,
				proximaTentativaEm: null,
				updatedAt: nowStamp
			};
			await putDoc("pedidos", found.docId, patch);
			return {
				...pedido,
				...patch
			};
		}
		if (action === "coletado" && method === "POST") {
			const callerCol = await resolveCallerAuthContext();
			const ownsAssigned = pedido.entregadorId !== null && pedido.entregadorId !== void 0 && callerCol.ownedEntregadorIds.has(Number(pedido.entregadorId));
			if (!callerCol.authenticated || !callerCol.isAdm && !ownsAssigned) throw new Error("Acesso negado: apenas o entregador designado pode confirmar a coleta.");
			if (pedido.status === "AGUARDANDO_CONFIRMACAO" || !isPedidoConfirmedPaid(pedido)) throw new Error("Pagamento ainda não confirmado pelo cliente. Não é possível coletar este pedido.");
			if (pedido.status !== "EM_ENTREGA") throw new Error(`Pedido em status ${pedido.status} não pode ser coletado.`);
			const coletadoTs = nowIso();
			const effectiveColetadoTs = pedido.coletadoLojaEm || coletadoTs;
			const isSecondaryBatchPickup = isSecondaryBatchPedido(pedido);
			const waitCalc = !isSecondaryBatchPickup && Boolean(pedido.chegouLojaEm) && (!pedido.coletadoLojaEm || pedido.taxaEsperaLoja == null) && pedido.chegouLojaEm ? calculateStoreWaitFee(pedido.chegouLojaEm, effectiveColetadoTs) : null;
			const patch = {
				status: "EM_ENTREGA",
				coletadoLojaEm: effectiveColetadoTs,
				...isSecondaryBatchPickup ? { taxaEsperaLoja: "0.00" } : waitCalc ? {
					esperaLojaMinutos: waitCalc.totalMinutes,
					taxaEsperaLoja: waitCalc.feeStr
				} : {},
				updatedAt: coletadoTs
			};
			await putDoc("pedidos", found.docId, patch);
			const updatedColPedido = {
				...pedido,
				...patch
			};
			return callerCol.isAdm ? updatedColPedido : sanitizePedidoForDriver(updatedColPedido);
		}
		if (action === "cheguei-loja" && method === "POST") {
			const callerArr = await resolveCallerAuthContext();
			const ownsAssigned = pedido.entregadorId !== null && pedido.entregadorId !== void 0 && callerArr.ownedEntregadorIds.has(Number(pedido.entregadorId));
			if (!callerArr.authenticated || !callerArr.isAdm && !ownsAssigned) throw new Error("Acesso negado: apenas o entregador designado pode informar chegada na loja.");
			if (pedido.status !== "EM_ENTREGA") throw new Error("O pedido precisa estar ativo com entregador para informar chegada na loja.");
			if (!isPedidoConfirmedPaid(pedido)) throw new Error("Pagamento ainda não confirmado pelo cliente.");
			const lojaData = (await findDocById("lojas", pedido.lojaId))?.data;
			let distMeters = null;
			if (lojaData && isValidRouteCoord(lojaData.lat, lojaData.lng)) {
				const dLat = typeof body.lat === "number" && Number.isFinite(body.lat) ? body.lat : null;
				const dLng = typeof body.lng === "number" && Number.isFinite(body.lng) ? body.lng : null;
				if (dLat === null || dLng === null || !isValidRouteCoord(dLat, dLng)) throw new Error(DRIVER_GPS_STORE_BLOCKED_MSG);
				distMeters = Math.round(haversineKm(lojaData.lat, lojaData.lng, dLat, dLng) * 1e3);
				if (distMeters > 100) throw new Error(DRIVER_GPS_STORE_BLOCKED_MSG);
			}
			const tsArr = nowIso();
			const chegouLojaEm = pedido.chegouLojaEm || tsArr;
			await putDoc("pedidos", found.docId, {
				chegouLojaEm,
				updatedAt: tsArr
			});
			if (pedido.entregadorId) {
				const allPedidosArr = await listCollection("pedidos", 500);
				const siblingOrders = getDriverActiveBatchOrders(pedido.entregadorId, allPedidosArr).filter((o) => o.id !== pedido.id && o.lojaId === pedido.lojaId && !o.coletadoLojaEm && !o.chegouLojaEm);
				if (siblingOrders.length > 0) await Promise.all(siblingOrders.map(async (sib) => {
					const sibDoc = await findDocById("pedidos", sib.id);
					if (sibDoc) await putDoc("pedidos", sibDoc.docId, {
						chegouLojaEm,
						updatedAt: tsArr
					}).catch(() => {});
				}));
			}
			return {
				ok: true,
				arrived: true,
				chegou: true,
				pedidoId: pedido.id,
				clienteNome: pedido.clienteNome,
				lojaNome: lojaData?.nome ?? "",
				distanciaMetros: distMeters,
				chegouLojaEm
			};
		}
		if (action === "chegou-cliente" && method === "POST") {
			const callerCli = await resolveCallerAuthContext();
			const ownsAssigned = pedido.entregadorId !== null && pedido.entregadorId !== void 0 && callerCli.ownedEntregadorIds.has(Number(pedido.entregadorId));
			if (!callerCli.authenticated || !callerCli.isAdm && !ownsAssigned) throw new Error("Acesso negado: apenas o entregador designado pode informar chegada no cliente.");
			if (pedido.status !== "EM_ENTREGA") throw new Error("O pedido precisa estar em entrega para informar chegada no cliente.");
			if (!pedido.coletadoLojaEm) throw new Error("Confirme primeiro a retirada do pedido na loja antes de informar chegada no cliente.");
			if (!isPedidoConfirmedPaid(pedido)) throw new Error("Pagamento ainda não confirmado pelo cliente.");
			if (isValidRouteCoord(pedido.destinoLat, pedido.destinoLng)) {
				const dLat = typeof body.lat === "number" && Number.isFinite(body.lat) ? body.lat : null;
				const dLng = typeof body.lng === "number" && Number.isFinite(body.lng) ? body.lng : null;
				if (dLat === null || dLng === null || !isValidRouteCoord(dLat, dLng)) throw new Error(DRIVER_GPS_CUSTOMER_BLOCKED_MSG);
				if (Math.round(haversineKm(pedido.destinoLat, pedido.destinoLng, dLat, dLng) * 1e3) > 100) throw new Error(DRIVER_GPS_CUSTOMER_BLOCKED_MSG);
			}
			await putDoc("pedidos", found.docId, {
				chegouClienteEm: pedido.chegouClienteEm || nowIso(),
				updatedAt: nowIso()
			});
			return { ok: true };
		}
		if (action === "iniciar-devolucao" && method === "POST") {
			const callerDev = await resolveCallerAuthContext();
			const ownsAssigned = pedido.entregadorId !== null && pedido.entregadorId !== void 0 && callerDev.ownedEntregadorIds.has(Number(pedido.entregadorId));
			if (!callerDev.authenticated || !callerDev.isAdm && !ownsAssigned) throw new Error("Acesso negado: apenas o entregador designado pode iniciar devolução.");
			if (pedido.status !== "EM_ENTREGA" || !pedido.coletadoLojaEm) throw new Error("O pedido precisa ter sido retirado na loja antes de iniciar uma devolução.");
			if (!pedido.chegouClienteEm) throw new Error("Informe primeiro a chegada no endereço do cliente antes de iniciar a devolução.");
			await putDoc("pedidos", found.docId, {
				devolucaoStatus: "AGUARDANDO_DEVOLUCAO",
				devolucaoIniciadaEm: nowIso(),
				updatedAt: nowIso()
			});
			return { ok: true };
		}
		if (action === "gerar-codigo-devolucao" && method === "POST") {
			const callerGenDev = await resolveCallerAuthContext();
			const ownsStoreGenDev = callerGenDev.ownedLojaIds.has(Number(pedido.lojaId));
			if (!callerGenDev.authenticated || !callerGenDev.isAdm && !ownsStoreGenDev) throw new Error("Acesso negado: apenas a loja titular ou o ADM pode gerar o código de devolução.");
			const code = String(Math.floor(1e3 + Math.random() * 9e3));
			await putDoc("pedidos", found.docId, {
				codigoDevolucaoLoja: code,
				updatedAt: nowIso()
			});
			return {
				ok: true,
				codigoDevolucaoLoja: code
			};
		}
		if ((action === "devolver-com-codigo" || action === "resolver-devolucao") && method === "POST") {
			const callerDevRes = await resolveCallerAuthContext();
			const ownsStoreDev = callerDevRes.ownedLojaIds.has(Number(pedido.lojaId));
			const ownsDriverDev = pedido.entregadorId !== null && pedido.entregadorId !== void 0 && callerDevRes.ownedEntregadorIds.has(Number(pedido.entregadorId));
			if (action === "resolver-devolucao") {
				if (!callerDevRes.authenticated || !callerDevRes.isAdm && !ownsStoreDev) throw new Error("Acesso negado: apenas a loja titular ou o ADM pode resolver devolução.");
			} else if (!callerDevRes.authenticated || !callerDevRes.isAdm && !ownsStoreDev && !ownsDriverDev) throw new Error("Acesso negado: você não tem permissão para confirmar esta devolução.");
			if (action === "devolver-com-codigo" && pedido.codigoDevolucaoLoja && String(body.codigo ?? "").trim() !== String(pedido.codigoDevolucaoLoja).trim()) throw new Error("Código de devolução da loja incorreto.");
			const nextStatus = String(body.resultado ?? body.status ?? "DEVOLVIDO").trim().toUpperCase() === "NAO_DEVOLVIDO" ? "NAO_DEVOLVIDO" : "DEVOLVIDO";
			const ts = nowIso();
			const pedidoRef = doc(db, "pedidos", found.docId);
			const [entDoc, allPedidosDev] = await Promise.all([pedido.entregadorId ? findDocById("entregadores", pedido.entregadorId) : Promise.resolve(null), pedido.entregadorId ? listCollection("pedidos", 500) : Promise.resolve([])]);
			const hasOtherActiveAfterDev = pedido.entregadorId ? getDriverActiveBatchOrders(pedido.entregadorId, allPedidosDev).some((o) => o.id !== pedido.id) : false;
			const entRef = entDoc ? doc(db, "entregadores", entDoc.docId) : null;
			await runTransaction(db, async (tx) => {
				const [pSnap, eSnap] = await Promise.all([tx.get(pedidoRef), entRef ? tx.get(entRef) : Promise.resolve(null)]);
				const freshP = pSnap.exists() ? pSnap.data() : pedido;
				if (freshP.status !== "EM_ENTREGA") throw new Error(`Este pedido já foi encerrado (${freshP.status}) e não pode ser devolvido.`);
				if (!freshP.coletadoLojaEm) throw new Error("O pedido ainda não foi retirado na loja — devolução indisponível.");
				const baseDriverCents = Math.max(0, toCents(freshP.valorEntregador));
				const txPedidoPatch = {
					status: nextStatus,
					devolucaoStatus: nextStatus,
					devolucaoResolvidaEm: ts,
					updatedAt: ts
				};
				if (nextStatus === "DEVOLVIDO") {
					const payout75Cents = Math.round(baseDriverCents * .75);
					txPedidoPatch.valorLoja = "0.00";
					txPedidoPatch.valorApp = "0.00";
					txPedidoPatch.valorEntregador = fromCents(payout75Cents).toFixed(2);
					if (freshP.entregadorId && entRef && eSnap?.exists()) {
						const eDataDev = eSnap.data();
						const resolvedDevStatus = eDataDev.status === "RESERVA" ? "RESERVA" : hasOtherActiveAfterDev ? "EM_ROTA" : Boolean(eDataDev.gpsAtivo) && isDriverHeartbeatFresh(eDataDev.gpsUpdatedAt ?? eDataDev.ultimaAtividadeEm ?? null) ? "ONLINE" : "OFFLINE";
						const devGpsPatch = resolvedDevStatus === "OFFLINE" ? { gpsAtivo: false } : {};
						const curEntReceber = Math.max(0, toCents(eDataDev.saldoReceber));
						if (!freshP.pagoEntregador && payout75Cents > 0) {
							tx.set(entRef, {
								status: resolvedDevStatus,
								...devGpsPatch,
								saldoReceber: fromCents(curEntReceber + payout75Cents).toFixed(2)
							}, { merge: true });
							txPedidoPatch.pagoEntregador = true;
						} else tx.set(entRef, {
							status: resolvedDevStatus,
							...devGpsPatch
						}, { merge: true });
					}
				} else {
					txPedidoPatch.valorEntregador = "0.00";
					txPedidoPatch.pagoEntregador = false;
					if (freshP.entregadorId && entRef && eSnap?.exists()) {
						const eDataDev = eSnap.data();
						const resolvedDevStatus = eDataDev.status === "RESERVA" ? "RESERVA" : hasOtherActiveAfterDev ? "EM_ROTA" : Boolean(eDataDev.gpsAtivo) && isDriverHeartbeatFresh(eDataDev.gpsUpdatedAt ?? eDataDev.ultimaAtividadeEm ?? null) ? "ONLINE" : "OFFLINE";
						tx.set(entRef, {
							status: resolvedDevStatus,
							...resolvedDevStatus === "OFFLINE" ? { gpsAtivo: false } : {}
						}, { merge: true });
					}
				}
				tx.set(pedidoRef, txPedidoPatch, { merge: true });
			});
			return { ok: true };
		}
		if (action === "solicitar-troca-veiculo" && method === "POST") {
			const callerSwap = await resolveCallerAuthContext();
			const ownsAssignedSwap = pedido.entregadorId !== null && pedido.entregadorId !== void 0 && callerSwap.ownedEntregadorIds.has(Number(pedido.entregadorId));
			if (!callerSwap.authenticated || !callerSwap.isAdm && !ownsAssignedSwap) throw new Error("Acesso negado: apenas o entregador designado pode solicitar troca de veículo.");
			if (pedido.status !== "EM_ENTREGA") throw new Error("Troca de veículo só pode ser solicitada para pedidos em andamento.");
			await putDoc("pedidos", found.docId, {
				trocaVeiculoStatus: "PENDENTE",
				trocaVeiculoMotivo: String(body.motivo ?? "").slice(0, 300),
				trocaVeiculoSolicitadaEm: nowIso(),
				trocaVeiculoEntregadorId: pedido.entregadorId,
				updatedAt: nowIso()
			});
			return { ok: true };
		}
		if (action === "incidente-barro" && method === "POST") {
			const callerMud = await resolveCallerAuthContext();
			const ownsAssignedMud = pedido.entregadorId !== null && pedido.entregadorId !== void 0 && callerMud.ownedEntregadorIds.has(Number(pedido.entregadorId));
			if (!callerMud.authenticated || !callerMud.isAdm && !ownsAssignedMud) throw new Error("Acesso negado: apenas o entregador designado pode registrar este incidente.");
			await putDoc("pedidos", found.docId, { updatedAt: nowIso() });
			return {
				ok: true,
				mensagem: "Incidente registrado no Firestore."
			};
		}
		if (action === "receber-avaliar-gorjeta" && method === "POST") {
			const isRetirada = pedido.tipoEntrega === "RETIRADA";
			const rawStore = body.avaliacaoLoja;
			const storeStars = rawStore !== void 0 && rawStore !== null ? Math.round(Number(rawStore)) : pedido.avaliacaoLoja ?? null;
			if (storeStars === null || !Number.isFinite(storeStars) || storeStars < 1 || storeStars > 5) throw new Error("Dê de 1 a 5 estrelas para a loja para concluir a avaliação.");
			const rawDriver = body.avaliacaoEntregador ?? body.avaliacao;
			let driverStars = isRetirada ? null : pedido.avaliacaoEntregador ?? null;
			if (!isRetirada) {
				if (rawDriver !== void 0 && rawDriver !== null) {
					const n = Math.round(Number(rawDriver));
					if (!Number.isFinite(n) || n < 1 || n > 5) throw new Error("Dê de 1 a 5 estrelas para o entregador.");
					driverStars = n;
				} else if (driverStars === null || driverStars < 1) throw new Error("Dê de 1 a 5 estrelas para o entregador.");
			}
			const rawTip = Number(String(body.gorjetaValor ?? body.gorjeta ?? 0).replace(",", "."));
			const tipCents = !isRetirada && Number.isFinite(rawTip) && rawTip > 0 ? toCents(rawTip) : 0;
			const gorjetaForma = String(body.gorjetaForma ?? "").trim().toUpperCase();
			if (tipCents > 0) {
				if (!pedido.entregadorId) throw new Error("Este pedido não possui entregador vinculado para receber gorjeta.");
				if (gorjetaForma !== "SALDO") throw new Error("A gorjeta é descontada do seu Saldo da Carteira BTM. Adicione saldo via Pix ou Cartão na carteira para enviar gorjeta.");
			}
			const [cliFound, entFound] = await Promise.all([tipCents > 0 ? resolveClienteDocForSaldo(body.clienteId ?? pedido.clienteId) : Promise.resolve(null), tipCents > 0 && pedido.entregadorId ? findDocById("entregadores", pedido.entregadorId) : Promise.resolve(null)]);
			if (tipCents > 0 && !cliFound) throw new Error("Cliente não identificado para descontar gorjeta do saldo.");
			const pedidoRef = doc(db, "pedidos", found.docId);
			const tipLockRef = doc(db, "transacoesSaldo", `gorjeta_${pedido.id}`);
			const cliRef = cliFound ? doc(db, "clientes", cliFound.docId) : null;
			const resolvedUserUid = String(cliFound?.data.uid || cliFound?.data.authUid || auth.currentUser?.uid || "").trim();
			const userRef = resolvedUserUid ? doc(db, "users", resolvedUserUid) : null;
			const entRef = entFound ? doc(db, "entregadores", entFound.docId) : null;
			const ts = nowIso();
			const txResult = await runTransaction(db, async (tx) => {
				const [pSnap, lockSnap, cliSnap, entSnap] = await Promise.all([
					tx.get(pedidoRef),
					tx.get(tipLockRef),
					cliRef ? tx.get(cliRef) : Promise.resolve(null),
					entRef ? tx.get(entRef) : Promise.resolve(null)
				]);
				if (!pSnap.exists()) throw new Error("Pedido não encontrado.");
				const freshP = pSnap.data();
				const prevTipCents = Math.max(0, toCents(freshP.gorjetaEntregador));
				if (tipCents > 0 && (lockSnap.exists() || freshP.gorjetaPaga || prevTipCents > 0)) throw new Error("A gorjeta deste pedido já foi registrada e descontada. Não é possível descontar novamente.");
				let saldoAntesNum;
				let saldoDepoisNum;
				if (tipCents > 0) {
					if (!cliRef || !cliSnap?.exists()) throw new Error("Conta de cliente não encontrada para descontar a gorjeta.");
					const saldoAntesCents = readSaldoCentsFromClienteDoc(cliSnap.data());
					if (saldoAntesCents < tipCents) throw new Error(`Saldo insuficiente na carteira (disponível: R$ ${fromCents(saldoAntesCents).toFixed(2).replace(".", ",")}). Adicione saldo via Pix ou Cartão para deixar gorjeta.`);
					const saldoDepoisCents = saldoAntesCents - tipCents;
					saldoAntesNum = fromCents(saldoAntesCents);
					saldoDepoisNum = fromCents(saldoDepoisCents);
					const saldoDepoisStr = saldoDepoisNum.toFixed(2);
					const tipNum = fromCents(tipCents);
					const tipBr = tipNum.toFixed(2).replace(".", ",");
					const saldoDepoisBr = saldoDepoisStr.replace(".", ",");
					tx.set(cliRef, {
						saldoCreditos: saldoDepoisStr,
						saldoBTM: saldoDepoisNum,
						updatedAt: ts
					}, { merge: true });
					if (userRef) tx.set(userRef, {
						saldoCreditos: saldoDepoisStr,
						saldoBTM: saldoDepoisNum,
						updatedAt: ts
					}, { merge: true });
					if (entRef && entSnap?.exists()) {
						const curEntCents = Math.max(0, toCents(entSnap.data().saldoReceber));
						tx.set(entRef, {
							saldoReceber: fromCents(curEntCents + tipCents).toFixed(2),
							updatedAt: ts
						}, { merge: true });
					}
					const descricaoExtrato = `Gorjeta - Pedido #${pedido.id} - R$ ${tipBr} - Saldo restante R$ ${saldoDepoisBr}`;
					const ledgerPayload = {
						id: `gorjeta_${pedido.id}`,
						tipo: "gorjeta",
						clienteId: cliFound.data.id ?? freshP.clienteId ?? null,
						clienteDocId: cliFound.docId,
						userId: resolvedUserUid || null,
						pedidoId: pedido.id,
						entregadorId: freshP.entregadorId ?? null,
						valorUsado: tipNum,
						saldoAntes: saldoAntesNum,
						saldoDepois: saldoDepoisNum,
						descricao: descricaoExtrato,
						data: ts,
						createdAt: ts
					};
					tx.set(tipLockRef, ledgerPayload);
					if (resolvedUserUid) tx.set(doc(db, "users", resolvedUserUid, "extratoSaldo", `gorjeta_${pedido.id}`), ledgerPayload);
				}
				const nextTipStr = tipCents > 0 ? toFixedMoney(fromCents(tipCents)) : toFixedMoney(fromCents(prevTipCents));
				const patch = {
					clienteConfirmouRecebimento: true,
					confirmadoAutomaticamenteApp: false,
					avaliacaoLoja: storeStars,
					avaliacaoEntregador: driverStars,
					avaliadoEm: ts,
					gorjetaEntregador: nextTipStr,
					gorjetaForma: tipCents > 0 ? "SALDO" : freshP.gorjetaForma || "",
					...tipCents > 0 ? {
						gorjetaPaga: true,
						saldoAntesGorjeta: saldoAntesNum.toFixed(2),
						saldoDepoisGorjeta: saldoDepoisNum.toFixed(2)
					} : {},
					updatedAt: ts
				};
				tx.set(pedidoRef, patch, { merge: true });
				return {
					updatedPedido: {
						...freshP,
						...patch
					},
					saldoAntesNum,
					saldoDepoisNum
				};
			});
			if (tipCents > 0) try {
				const cfgs = await getConfiguracoesFirestore();
				const existingMovs = parseCaixaMovimentacoes(cfgs);
				const gorjetaMovId = `cx-gorjeta-${pedido.id}`;
				if (!existingMovs.some((m) => m.id === gorjetaMovId)) {
					const tipStr = fromCents(tipCents).toFixed(2);
					const tipBr = tipStr.replace(".", ",");
					const entNome = entFound?.data.nome || `Entregador #${pedido.entregadorId}`;
					const clienteNome = String(pedido.clienteNome || "Cliente").trim() || "Cliente";
					const movGorjeta = {
						id: gorjetaMovId,
						tipo: "ENTRADA_GORJETA",
						direcao: "ENTRADA",
						valor: tipStr,
						dataHora: ts,
						quemFez: clienteNome,
						paraQuem: `Gorjeta → ${entNome}`,
						motivo: `Gorjeta - Pedido #${pedido.id} - Cliente ${clienteNome} para ${entNome} - R$ ${tipBr}`,
						formaPagamento: "Saldo",
						status: "RECEBIDO",
						alvoId: pedido.entregadorId ?? null,
						alvoTipo: "ENTREGADOR",
						pedidoId: pedido.id,
						lojaId: pedido.lojaId,
						cidade: entFound?.data.cidade || "",
						clienteNome,
						valorClientePago: tipStr
					};
					await upsertConfiguracoesFirestore([{
						chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
						valor: JSON.stringify([movGorjeta, ...existingMovs].slice(0, 1500))
					}]);
				}
			} catch {}
			return txResult.updatedPedido;
		}
		if (action === "auto-confirmar-entrega" && method === "POST") {
			if (pedido.status !== "ENTREGUE") return pedido;
			if (pedido.clienteConfirmouRecebimento) return pedido;
			const refIso = pedido.entregueEm || pedido.updatedAt;
			const refMs = refIso ? Date.parse(String(refIso)) : NaN;
			if ((Number.isFinite(refMs) ? Date.now() - refMs : 0) < 108e5) return pedido;
			const patch = {
				clienteConfirmouRecebimento: true,
				confirmadoAutomaticamenteApp: true,
				updatedAt: nowIso()
			};
			await putDoc("pedidos", found.docId, patch);
			return {
				...pedido,
				...patch
			};
		}
		if (action === "adm-finalizar" && method === "POST") {
			await requireAdmCaller("Apenas o ADM pode finalizar pedidos manualmente.");
			if (pedido.status === "AGUARDANDO_CONFIRMACAO" || !isPedidoConfirmedPaid(pedido)) throw new Error("Não é possível finalizar e creditar repasses de um pedido com pagamento pendente.");
			const ts = nowIso();
			const admNomeFinalizador = (String(body.admNome ?? "").trim() || auth.currentUser?.displayName || auth.currentUser?.email || "ADM").slice(0, 80);
			const pedidoRef = doc(db, "pedidos", found.docId);
			const [lojaDoc, entDoc, allPedidosAdmFin] = await Promise.all([
				findDocById("lojas", pedido.lojaId),
				pedido.entregadorId ? findDocById("entregadores", pedido.entregadorId) : Promise.resolve(null),
				pedido.entregadorId ? listCollection("pedidos", 500) : Promise.resolve([])
			]);
			const hasOtherActiveAfterAdmFin = pedido.entregadorId ? getDriverActiveBatchOrders(pedido.entregadorId, allPedidosAdmFin).some((o) => o.id !== pedido.id) : false;
			const basePatch = {
				status: "ENTREGUE",
				entregueEm: pedido.entregueEm || ts,
				finalizadoPorAdm: true,
				finalizadoPorAdmNome: admNomeFinalizador,
				finalizadoPorAdmEm: ts,
				updatedAt: ts
			};
			await runTransaction(db, async (tx) => {
				const pSnap = await tx.get(pedidoRef);
				const freshP = pSnap.exists() ? pSnap.data() : pedido;
				if (freshP.status === "AGUARDANDO_CONFIRMACAO" || !isPedidoConfirmedPaid(freshP)) throw new Error("Não é possível finalizar e creditar repasses de um pedido com pagamento pendente.");
				const lojaRef = lojaDoc ? doc(db, "lojas", lojaDoc.docId) : null;
				const entRef = entDoc ? doc(db, "entregadores", entDoc.docId) : null;
				const [lSnap, eSnap] = await Promise.all([lojaRef ? tx.get(lojaRef) : Promise.resolve(null), entRef ? tx.get(entRef) : Promise.resolve(null)]);
				const txPedidoPatch = { ...basePatch };
				const isSecondaryBatchOrderAdm = isSecondaryBatchPedido(freshP);
				const savedWaitCentsAdm = isSecondaryBatchOrderAdm ? 0 : Math.min(STORE_WAIT_FEE_MAX_CENTS, Math.max(0, toCents(freshP.taxaEsperaLoja)));
				const computedWaitAdm = isSecondaryBatchOrderAdm ? {
					feeCents: 0,
					totalMinutes: 0
				} : savedWaitCentsAdm > 0 ? {
					feeCents: savedWaitCentsAdm,
					totalMinutes: Number(freshP.esperaLojaMinutos ?? 0)
				} : freshP.chegouLojaEm && freshP.coletadoLojaEm ? calculateStoreWaitFee(freshP.chegouLojaEm, freshP.coletadoLojaEm) : {
					feeCents: 0,
					totalMinutes: 0
				};
				const waitFeeCentsAdm = !isSecondaryBatchOrderAdm && freshP.entregadorId && freshP.entregadorOrigem !== "PROPRIO" ? Math.min(STORE_WAIT_FEE_MAX_CENTS, Math.max(0, computedWaitAdm.feeCents)) : 0;
				if (isSecondaryBatchOrderAdm) {
					txPedidoPatch.taxaEsperaLoja = "0.00";
					basePatch.taxaEsperaLoja = "0.00";
				} else if (waitFeeCentsAdm > 0) {
					txPedidoPatch.taxaEsperaLoja = fromCents(waitFeeCentsAdm).toFixed(2);
					txPedidoPatch.esperaLojaMinutos = freshP.esperaLojaMinutos ?? computedWaitAdm.totalMinutes;
					basePatch.taxaEsperaLoja = fromCents(waitFeeCentsAdm).toFixed(2);
					basePatch.esperaLojaMinutos = freshP.esperaLojaMinutos ?? computedWaitAdm.totalMinutes;
				}
				const totalPedidoCents = getPedidoEffectiveTotalCents(freshP);
				const creditoUsadoCents = Math.max(0, toCents(freshP.creditoUsado));
				const cashCollectedCents = isPedidoCashInDriverHand(freshP) ? Math.max(0, totalPedidoCents - creditoUsadoCents) : 0;
				const isStoreDirectCash = cashCollectedCents > 0 && (freshP.tipoEntrega === "RETIRADA" || freshP.entregadorOrigem === "PROPRIO" || !freshP.entregadorId);
				if (!freshP.pagoLoja && lojaRef && lSnap?.exists()) {
					const lData = lSnap.data();
					const curLojaReceber = Math.max(0, toCents(lData.saldoReceber));
					const curLojaDevedor = Math.max(0, toCents(lData.saldoDevedor));
					const valorLojaCents = Math.max(0, toCents(freshP.valorLoja));
					if (isStoreDirectCash) {
						const netStoreCents = valorLojaCents - cashCollectedCents - waitFeeCentsAdm;
						tx.set(lojaRef, {
							...netStoreCents > 0 ? { saldoReceber: fromCents(curLojaReceber + netStoreCents).toFixed(2) } : {},
							...netStoreCents < 0 ? { saldoDevedor: fromCents(curLojaDevedor + Math.abs(netStoreCents)).toFixed(2) } : {}
						}, { merge: true });
					} else {
						const netStoreAfterWaitCents = valorLojaCents - waitFeeCentsAdm;
						tx.set(lojaRef, { ...netStoreAfterWaitCents >= 0 ? { saldoReceber: fromCents(curLojaReceber + netStoreAfterWaitCents).toFixed(2) } : { saldoDevedor: fromCents(curLojaDevedor + Math.abs(netStoreAfterWaitCents)).toFixed(2) } }, { merge: true });
					}
					txPedidoPatch.pagoLoja = true;
					basePatch.pagoLoja = true;
				}
				if (freshP.entregadorId && entRef && eSnap?.exists()) {
					const eData = eSnap.data();
					const resolvedAdmFinDriverStatus = eData.status === "RESERVA" ? "RESERVA" : hasOtherActiveAfterAdmFin ? "EM_ROTA" : Boolean(eData.gpsAtivo) && isDriverHeartbeatFresh(eData.gpsUpdatedAt ?? eData.ultimaAtividadeEm ?? null) ? "ONLINE" : "OFFLINE";
					const admFinGpsPatch = resolvedAdmFinDriverStatus === "OFFLINE" ? { gpsAtivo: false } : {};
					if (!freshP.pagoEntregador) {
						const curEntReceber = Math.max(0, toCents(eData.saldoReceber));
						const curEntDevedor = Math.max(0, toCents(eData.saldoDevedor));
						const valorEntCents = Math.max(0, toCents(freshP.valorEntregador)) + waitFeeCentsAdm;
						if (cashCollectedCents > 0 && !isStoreDirectCash) {
							const netDriverCents = valorEntCents - cashCollectedCents;
							tx.set(entRef, {
								status: resolvedAdmFinDriverStatus,
								...admFinGpsPatch,
								...netDriverCents > 0 ? { saldoReceber: fromCents(curEntReceber + netDriverCents).toFixed(2) } : {},
								...netDriverCents < 0 ? { saldoDevedor: fromCents(curEntDevedor + Math.abs(netDriverCents)).toFixed(2) } : {}
							}, { merge: true });
						} else tx.set(entRef, {
							status: resolvedAdmFinDriverStatus,
							...admFinGpsPatch,
							saldoReceber: fromCents(curEntReceber + valorEntCents).toFixed(2)
						}, { merge: true });
						txPedidoPatch.pagoEntregador = true;
						basePatch.pagoEntregador = true;
					} else tx.set(entRef, {
						status: resolvedAdmFinDriverStatus,
						...admFinGpsPatch
					}, { merge: true });
				}
				tx.set(pedidoRef, txPedidoPatch, { merge: true });
			});
			const updatedPedido = {
				...pedido,
				...basePatch
			};
			if (isPedidoConfirmedPaid(updatedPedido)) await ensurePedidoCaixaEntradaFirestore(updatedPedido);
			await appendRegistro("PEDIDO_FINALIZADO_ADM", `Pedido #${pedido.id} finalizado manualmente pelo ADM (${admNomeFinalizador}) com repasses contabilizados atomicamente.`);
			return {
				ok: true,
				pedido: updatedPedido
			};
		}
		if (action === "mensagens" && method === "POST") {
			const callerMsg = await resolveCallerAuthContext();
			const isParticipant = callerMsg.isAdm || callerMsg.ownedLojaIds.has(Number(pedido.lojaId)) || pedido.clienteId !== null && pedido.clienteId !== void 0 && callerMsg.ownedClienteIds.has(Number(pedido.clienteId)) || pedido.entregadorId !== null && pedido.entregadorId !== void 0 && callerMsg.ownedEntregadorIds.has(Number(pedido.entregadorId));
			if (!callerMsg.authenticated || !isParticipant) throw new Error("Acesso negado: você não participa do chat deste pedido.");
			const cleanMsg = String(body.mensagem ?? "").trim();
			if (!cleanMsg) throw new Error("Digite uma mensagem antes de enviar.");
			const ownsLojaMsg = callerMsg.ownedLojaIds.has(Number(pedido.lojaId));
			const ownsClienteMsg = pedido.clienteId !== null && pedido.clienteId !== void 0 && callerMsg.ownedClienteIds.has(Number(pedido.clienteId));
			const ownsEntregadorMsg = pedido.entregadorId !== null && pedido.entregadorId !== void 0 && callerMsg.ownedEntregadorIds.has(Number(pedido.entregadorId));
			const requestedTipo = String(body.remetenteTipo ?? "").toUpperCase();
			let resolvedTipo;
			if (callerMsg.isAdm) resolvedTipo = requestedTipo === "CLIENTE" || requestedTipo === "ENTREGADOR" || requestedTipo === "LOJA" || requestedTipo === "ADM" ? requestedTipo : "ADM";
			else if (requestedTipo === "LOJA" && ownsLojaMsg) resolvedTipo = "LOJA";
			else if (requestedTipo === "ENTREGADOR" && ownsEntregadorMsg) resolvedTipo = "ENTREGADOR";
			else if (requestedTipo === "CLIENTE" && ownsClienteMsg) resolvedTipo = "CLIENTE";
			else if (ownsLojaMsg) resolvedTipo = "LOJA";
			else if (ownsEntregadorMsg) resolvedTipo = "ENTREGADOR";
			else resolvedTipo = "CLIENTE";
			const msgId = generateNumericId();
			const msg = {
				id: msgId,
				pedidoId,
				remetenteTipo: resolvedTipo,
				remetenteNome: String(body.remetenteNome || auth.currentUser?.displayName || "Usuário").trim().slice(0, 80),
				mensagem: cleanMsg.slice(0, 1e3),
				createdAt: nowIso()
			};
			await putDoc("pedidoMensagens", String(msgId), msg);
			return msg;
		}
	}
	if (pathname === "/api/signature-review/me" && method === "GET") {
		const emailNorm = (auth.currentUser?.email || "").trim().toLowerCase();
		return (await listCollection("signatureReviews", 200)).find((r) => String(r.email ?? "").trim().toLowerCase() === emailNorm) ?? { status: "APROVADO" };
	}
	if (pathname === "/api/signature-review/resubmit" && method === "POST") {
		if (!(await resolveCallerAuthContext()).authenticated) throw new Error("Sessão expirada. Faça login novamente.");
		const portal = String(body.portal ?? "LOJA").toUpperCase();
		const targetId = String(body.targetId ?? auth.currentUser?.uid ?? Date.now());
		const docId = `${portal}_${targetId}`;
		const record = {
			portal,
			targetId: Number(targetId) || targetId,
			email: auth.currentUser?.email || "",
			nome: String(body.nome || auth.currentUser?.displayName || ""),
			status: "EM_ANALISE",
			termoAssinadoBase64: String(body.termoAssinadoBase64 ?? ""),
			termoAssinadoNome: String(body.termoAssinadoNome ?? ""),
			motivoPendencia: "",
			updatedAt: nowIso()
		};
		await putDoc("signatureReviews", docId, record);
		return record;
	}
	if (pathname === "/api/adm/signature-reviews" && method === "GET") {
		await requireAdmCaller("Apenas administradores podem visualizar revisões de assinatura.");
		return await listCollection("signatureReviews", 200);
	}
	const sigAdmMatch = pathname.match(/^\/api\/adm\/signature-reviews\/([^/]+)\/([^/]+)$/);
	if (sigAdmMatch && method === "PATCH") {
		await requireAdmCaller("Apenas administradores podem aprovar ou recusar assinaturas.");
		await putDoc("signatureReviews", `${decodeURIComponent(sigAdmMatch[1])}_${decodeURIComponent(sigAdmMatch[2])}`, {
			status: String(body.status ?? "APROVADO"),
			motivoPendencia: String(body.motivoPendencia ?? ""),
			updatedAt: nowIso()
		});
		return { ok: true };
	}
	if (pathname === "/api/push/config" && method === "GET") return {
		webPushPublicKey: "",
		fcmVapidKey: ""
	};
	if ((pathname === "/api/push/subscribe" || pathname === "/api/push/preference") && method === "POST") {
		const uid = auth.currentUser?.uid;
		const deviceId = sanitizeConfigDocId(String(body.deviceId || "default"));
		if (uid) await setDoc(doc(db, "users", uid, "pushDevices", deviceId), {
			enabled: body.enabled !== false,
			fcmToken: body.fcmToken ?? null,
			updatedAt: nowIso()
		}, { merge: true }).catch(() => {});
		return {
			ok: true,
			enabled: body.enabled !== false
		};
	}
	if (pathname === "/api/push/preference" && method === "GET") {
		const uid = auth.currentUser?.uid;
		const deviceId = sanitizeConfigDocId(parsedUrl.searchParams.get("deviceId") || "default");
		if (uid) try {
			const snap = await getDoc(doc(db, "users", uid, "pushDevices", deviceId));
			if (snap.exists()) {
				const d = snap.data();
				return {
					enabled: Boolean(d.enabled),
					hasSubscription: Boolean(d.fcmToken)
				};
			}
		} catch {}
		return {
			enabled: false,
			hasSubscription: false
		};
	}
	if (pathname === "/api/clima" && method === "GET") {
		const lat = Number(parsedUrl.searchParams.get("lat") || ALEGRE_ES_CENTER.lat);
		const lng = Number(parsedUrl.searchParams.get("lng") || ALEGRE_ES_CENTER.lng);
		try {
			const resp = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(String(lat))}&longitude=${encodeURIComponent(String(lng))}&current=temperature_2m,precipitation,rain,weather_code&timezone=America%2FSao_Paulo`);
			if (resp.ok) {
				const data = await resp.json();
				const rainMm = Number(data.current?.rain ?? data.current?.precipitation ?? 0);
				const wCode = Number(data.current?.weather_code ?? 0);
				const chuvaForte = rainMm >= 4 || [
					65,
					82,
					95,
					96,
					99
				].includes(wCode);
				return {
					chuvaForte,
					resumo: chuvaForte ? `Chuva forte (${rainMm.toFixed(1)} mm/h)` : rainMm > 0 ? `Chuva leve (${rainMm.toFixed(1)} mm/h)` : "Tempo estável",
					fonte: "open-meteo",
					temperatura: data.current?.temperature_2m ?? null
				};
			}
		} catch {}
		return {
			chuvaForte: false,
			resumo: "Tempo estável",
			fonte: "fallback"
		};
	}
	console.warn(`Operação Firestore não mapeada ignorada: ${method} ${pathname}`);
	return { ok: true };
}
// src/lib/offline-delivery-package.ts
var STORAGE_OFFLINE_DELIVERY_PACKAGES_KEY = "btm_offline_delivery_packages_v1";
var OFFLINE_PACKAGE_UPDATED_EVENT = "btm:offline-delivery-package-updated";
var inFlightPrefetches = /* @__PURE__ */ new Map();
function emitPackageUpdate(pedidoId) {
	if (typeof window === "undefined") return;
	try {
		window.dispatchEvent(new CustomEvent(OFFLINE_PACKAGE_UPDATED_EVENT, { detail: { pedidoId } }));
	} catch {}
}
function readOfflineDeliveryPackages() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(STORAGE_OFFLINE_DELIVERY_PACKAGES_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((item) => Boolean(item) && typeof item === "object" && typeof item.pedidoId === "number" && typeof item.entregadorId === "number");
	} catch {
		return [];
	}
}
function writeOfflineDeliveryPackages(items) {
	if (typeof window === "undefined") return;
	try {
		if (items.length === 0) window.localStorage.removeItem(STORAGE_OFFLINE_DELIVERY_PACKAGES_KEY);
		else {
			const trimmed = items.slice(-10);
			window.localStorage.setItem(STORAGE_OFFLINE_DELIVERY_PACKAGES_KEY, JSON.stringify(trimmed));
		}
	} catch {}
}
function getOfflineDeliveryPackage(pedidoId) {
	return readOfflineDeliveryPackages().find((p) => p.pedidoId === pedidoId) ?? null;
}
function saveOfflineDeliveryPackage(pkg) {
	writeOfflineDeliveryPackages([...readOfflineDeliveryPackages().filter((p) => p.pedidoId !== pkg.pedidoId), pkg]);
	emitPackageUpdate(pkg.pedidoId);
}
function removeOfflineDeliveryPackage(pedidoId) {
	const existing = readOfflineDeliveryPackages();
	const next = existing.filter((p) => p.pedidoId !== pedidoId);
	if (next.length !== existing.length) {
		writeOfflineDeliveryPackages(next);
		emitPackageUpdate(pedidoId);
	}
}
function clearOfflineDeliveryPackages() {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(STORAGE_OFFLINE_DELIVERY_PACKAGES_KEY);
	} catch {}
}
/**
* Immediately saves the order, customer delivery address, store details, and
* non-reversible 4-digit PIN hash onto the driver's phone, then downloads the
* 3D map tiles and OSRM route corridor into IndexedDB so navigation and code
* confirmation continue seamlessly without internet.
*/
async function prefetchDeliveryOfflinePackage(params) {
	const { pedido, loja, entregadorId, driverCoords } = params;
	if (!pedido || !Number.isFinite(pedido.id)) return null;
	const existing = getOfflineDeliveryPackage(pedido.id);
	const pinHash = extractPedidoPinHash(pedido) || existing?.codigoEntregaHash || "";
	const basePkg = {
		pedidoId: pedido.id,
		entregadorId,
		lojaId: pedido.lojaId,
		lojaNome: loja?.nome ?? existing?.lojaNome ?? `Loja #${pedido.lojaId}`,
		lojaEndereco: loja?.endereco ?? existing?.lojaEndereco ?? "",
		lojaLat: typeof loja?.lat === "number" && Number.isFinite(loja.lat) ? loja.lat : existing?.lojaLat ?? pedido.destinoLat,
		lojaLng: typeof loja?.lng === "number" && Number.isFinite(loja.lng) ? loja.lng : existing?.lojaLng ?? pedido.destinoLng,
		clienteNome: canDriverSeeCustomerName(pedido) ? pedido.clienteNome || existing?.clienteNome || "Cliente" : "",
		enderecoEntrega: pedido.enderecoEntrega || existing?.enderecoEntrega || "",
		destinoLat: pedido.destinoLat,
		destinoLng: pedido.destinoLng,
		valorEntregador: pedido.valorEntregador,
		formaPagamento: pedido.formaPagamento,
		valorTotal: pedido.formaPagamento === "DINHEIRO" ? pedido.valorTotal : "0.00",
		itens: Array.isArray(pedido.itens) ? pedido.itens : existing?.itens ?? [],
		codigoEntregaHash: pinHash,
		temCodigoEntrega: Boolean(pinHash || pedido.temCodigoEntrega),
		savedAt: (/* @__PURE__ */ new Date()).toISOString(),
		mapTilesCached: existing?.mapTilesCached ?? 0,
		routeCached: existing?.routeCached ?? false,
		mapReady: existing?.mapReady ?? false
	};
	saveOfflineDeliveryPackage(basePkg);
	if (typeof navigator !== "undefined" && navigator.onLine === false || existing?.mapReady && existing?.routeCached) return basePkg;
	const running = inFlightPrefetches.get(pedido.id);
	if (running) return running;
	const task = (async () => {
		try {
			const { prefetchDeliveryCorridorMapAndRoutes } = await __vitePreload(async () => {
				const { prefetchDeliveryCorridorMapAndRoutes } = await import("./offline-map-packs-zO3GQy2z.js").then((n) => n.p);
				return { prefetchDeliveryCorridorMapAndRoutes };
			}, __vite__mapDeps([0,1,2]));
			const result = await prefetchDeliveryCorridorMapAndRoutes({
				pedidoId: pedido.id,
				store: {
					lat: basePkg.lojaLat,
					lng: basePkg.lojaLng
				},
				customer: {
					lat: basePkg.destinoLat,
					lng: basePkg.destinoLng
				},
				driver: driverCoords ?? null
			});
			const updatedPkg = {
				...basePkg,
				savedAt: (/* @__PURE__ */ new Date()).toISOString(),
				mapTilesCached: Math.max(basePkg.mapTilesCached, result.tilesReady),
				routeCached: basePkg.routeCached || result.routeCached,
				mapReady: result.tilesReady > 0 || basePkg.mapReady
			};
			saveOfflineDeliveryPackage(updatedPkg);
			return updatedPkg;
		} catch {
			return basePkg;
		} finally {
			inFlightPrefetches.delete(pedido.id);
		}
	})();
	inFlightPrefetches.set(pedido.id, task);
	return task;
}
// src/lib/offline-sync.ts
var STORAGE_BOOTSTRAP_CACHE_KEY = "btm_bootstrap_cache_v1";
var STORAGE_OFFLINE_QUEUE_KEY = "btm_offline_queue_v1";
var STORAGE_DRIVER_SESSION_KEY = "btm_driver_session_cache_v1";
var STALE_SESSION_STORAGE_KEYS = [
	"btmfood_client_profile_id",
	"btmfood_selected_portal",
	"btmfood_entered_portal",
	"btmfood_auth_verification_cache_v1",
	STORAGE_BOOTSTRAP_CACHE_KEY,
	STORAGE_OFFLINE_QUEUE_KEY,
	STORAGE_DRIVER_SESSION_KEY,
	STORAGE_OFFLINE_DELIVERY_PACKAGES_KEY
];
function clearStaleBrowserSessionData(options) {
	inMemoryOfflineQueue = [];
	clearOfflineDeliveryPackages();
	if (typeof window === "undefined") return;
	const keysToClear = [...STALE_SESSION_STORAGE_KEYS];
	if (!options?.keepAuthToken) keysToClear.push("btmfood_auth_token_v1");
	for (const storage of [window.localStorage, window.sessionStorage]) try {
		for (const key of keysToClear) storage.removeItem(key);
	} catch {}
}
function normalizeBootstrapData(raw) {
	if (!raw || typeof raw !== "object") return null;
	const obj = raw;
	if (!Array.isArray(obj.lojas) || !Array.isArray(obj.configuracoes)) return null;
	return {
		lojas: obj.lojas.map((l) => normalizeLojaOnlineStatus(l)),
		entregadores: Array.isArray(obj.entregadores) ? obj.entregadores : [],
		entregadorLogins: Array.isArray(obj.entregadorLogins) ? obj.entregadorLogins : [],
		clientes: Array.isArray(obj.clientes) ? obj.clientes : [],
		colaboradores: Array.isArray(obj.colaboradores) ? obj.colaboradores : [],
		pedidos: Array.isArray(obj.pedidos) ? obj.pedidos : [],
		pedidoMensagens: Array.isArray(obj.pedidoMensagens) ? obj.pedidoMensagens : [],
		cupons: Array.isArray(obj.cupons) ? obj.cupons : [],
		notificacoes: Array.isArray(obj.notificacoes) ? obj.notificacoes : [],
		feedbacks: Array.isArray(obj.feedbacks) ? obj.feedbacks : [],
		socios: Array.isArray(obj.socios) ? obj.socios : [],
		registros: Array.isArray(obj.registros) ? obj.registros : [],
		configuracoes: obj.configuracoes,
		chamadosSuporte: Array.isArray(obj.chamadosSuporte) ? obj.chamadosSuporte : []
	};
}
var inMemoryOfflineQueue = [];
function readPersistentBootstrapCache() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(STORAGE_BOOTSTRAP_CACHE_KEY);
		if (!raw) return null;
		const normalized = normalizeBootstrapData(JSON.parse(raw));
		if (!normalized) return null;
		return {
			...normalized,
			pedidos: normalized.pedidos.map((p) => sanitizePedidoForDriver(p))
		};
	} catch {
		return null;
	}
}
function writePersistentBootstrapCache(payload) {
	if (typeof window === "undefined") return;
	try {
		window.sessionStorage.removeItem(STORAGE_BOOTSTRAP_CACHE_KEY);
		if (!payload) {
			window.localStorage.removeItem(STORAGE_BOOTSTRAP_CACHE_KEY);
			return;
		}
		if (!payload.pedidos.some((p) => p.status === "EM_ENTREGA" && p.tipoEntrega !== "RETIRADA")) {
			window.localStorage.removeItem(STORAGE_BOOTSTRAP_CACHE_KEY);
			return;
		}
		const safeSnapshot = {
			lojas: payload.lojas.map((l) => ({
				...l,
				cardapio: [],
				saldoReceber: "0.00",
				saldoDevedor: "0.00",
				totalPago: "0.00",
				pix: "",
				cnpj: "",
				cpf: ""
			})),
			entregadores: payload.entregadores,
			entregadorLogins: [],
			clientes: payload.clientes.map((c) => ({
				...c,
				cpf: "",
				saldoCreditos: "0.00"
			})),
			colaboradores: [],
			pedidos: payload.pedidos.filter((p) => p.status === "EM_ENTREGA" || p.status === "ENTREGUE").slice(-30).map((p) => sanitizePedidoForDriver(p)),
			pedidoMensagens: payload.pedidoMensagens.slice(-40),
			cupons: [],
			notificacoes: [],
			feedbacks: [],
			socios: [],
			registros: [],
			configuracoes: payload.configuracoes,
			chamadosSuporte: []
		};
		window.localStorage.setItem(STORAGE_BOOTSTRAP_CACHE_KEY, JSON.stringify(safeSnapshot));
	} catch {}
}
function readOfflineQueue() {
	if (typeof window !== "undefined") try {
		const raw = window.localStorage.getItem(STORAGE_OFFLINE_QUEUE_KEY);
		if (raw) {
			const parsed = JSON.parse(raw);
			if (Array.isArray(parsed)) {
				inMemoryOfflineQueue = parsed;
				return [...inMemoryOfflineQueue];
			}
		}
	} catch {}
	return [...inMemoryOfflineQueue];
}
function writeOfflineQueue(queue) {
	inMemoryOfflineQueue = Array.isArray(queue) ? [...queue] : [];
	if (typeof window === "undefined") return;
	try {
		if (inMemoryOfflineQueue.length === 0) window.localStorage.removeItem(STORAGE_OFFLINE_QUEUE_KEY);
		else window.localStorage.setItem(STORAGE_OFFLINE_QUEUE_KEY, JSON.stringify(inMemoryOfflineQueue));
	} catch {}
}
function enqueueOfflineAction(item) {
	const existing = readOfflineQueue();
	const nextItem = {
		...item,
		id: item.id || `off-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
		createdAt: item.createdAt || (/* @__PURE__ */ new Date()).toISOString()
	};
	let filtered = existing;
	if (nextItem.type === "GPS_UPDATE") filtered = existing.filter((q) => !(q.type === "GPS_UPDATE" && q.entregadorId === nextItem.entregadorId));
	else if (nextItem.type === "DELIVER_ORDER") filtered = existing.filter((q) => !(q.type === "DELIVER_ORDER" && q.pedidoId === nextItem.pedidoId));
	else if (nextItem.type === "CONFIRM_PICKUP") filtered = existing.filter((q) => !(q.type === "CONFIRM_PICKUP" && q.pedidoId === nextItem.pedidoId));
	else if (nextItem.type === "ARRIVED_CUSTOMER") filtered = existing.filter((q) => !(q.type === "ARRIVED_CUSTOMER" && q.pedidoId === nextItem.pedidoId));
	else if (nextItem.type === "ACCEPT_ORDER") filtered = existing.filter((q) => !(q.type === "ACCEPT_ORDER" && q.pedidoId === nextItem.pedidoId));
	const nextQueue = [...filtered, nextItem];
	writeOfflineQueue(nextQueue);
	return nextQueue;
}
function writeCachedDriverSession(verifiedEntregadorId, faceVerified) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(STORAGE_DRIVER_SESSION_KEY);
	} catch {}
}
function isNetworkUnavailableError(err) {
	if (typeof navigator !== "undefined" && navigator.onLine === false) return true;
	if (!(err instanceof Error)) return false;
	const msg = err.message.toLowerCase();
	return err.name === "TypeError" || msg.includes("failed to fetch") || msg.includes("networkerror") || msg.includes("network request failed") || msg.includes("load failed") || msg.includes("err_internet_disconnected") || msg.includes("offline") || msg.includes("erro http 502") || msg.includes("erro http 503") || msg.includes("erro http 504");
}
function applyOfflineQueueToBootstrap(base, queue) {
	const safeBase = normalizeBootstrapData(base) ?? {
		lojas: [],
		entregadores: [],
		entregadorLogins: [],
		clientes: [],
		colaboradores: [],
		pedidos: [],
		pedidoMensagens: [],
		cupons: [],
		notificacoes: [],
		feedbacks: [],
		socios: [],
		registros: [],
		configuracoes: [],
		chamadosSuporte: []
	};
	if (!queue || queue.length === 0) return safeBase;
	const entregadores = safeBase.entregadores.map((e) => ({ ...e }));
	const pedidos = safeBase.pedidos.map((p) => ({ ...p }));
	for (const item of queue) if (item.type === "GPS_UPDATE") {
		const ent = entregadores.find((e) => e.id === item.entregadorId);
		if (ent) {
			ent.gpsAtivo = item.gpsAtivo;
			if (typeof item.lat === "number") ent.lat = item.lat;
			if (typeof item.lng === "number") ent.lng = item.lng;
			ent.gpsUpdatedAt = item.createdAt;
			if (ent.status !== "RESERVA") {
				if (!item.gpsAtivo) ent.status = "OFFLINE";
				else if (ent.status === "OFFLINE") ent.status = "ONLINE";
			}
		}
	} else if (item.type === "ACCEPT_ORDER") {
		const pedido = pedidos.find((p) => p.id === item.pedidoId);
		const ent = entregadores.find((e) => e.id === item.entregadorId);
		if (pedido && (pedido.status === "PRONTO" || pedido.status === "AGUARDANDO_ENTREGADOR")) {
			pedido.status = "EM_ENTREGA";
			pedido.entregadorId = item.entregadorId;
			pedido.updatedAt = item.createdAt;
		}
		if (ent && ent.status !== "RESERVA") ent.status = "EM_ROTA";
	} else if (item.type === "DECLINE_ORDER") {
		const pedido = pedidos.find((p) => p.id === item.pedidoId);
		if (pedido) {
			const list = Array.isArray(pedido.recusadoPorIds) ? pedido.recusadoPorIds : [];
			if (!list.includes(item.entregadorId)) pedido.recusadoPorIds = [...list, item.entregadorId];
		}
	} else if (item.type === "CONFIRM_PICKUP") {
		const pedido = pedidos.find((p) => p.id === item.pedidoId);
		if (pedido && !pedido.coletadoLojaEm) {
			pedido.coletadoLojaEm = item.createdAt;
			pedido.updatedAt = item.createdAt;
		}
	} else if (item.type === "ARRIVED_CUSTOMER") {
		const pedido = pedidos.find((p) => p.id === item.pedidoId);
		if (pedido && !pedido.chegouClienteEm) {
			pedido.coletadoLojaEm = pedido.coletadoLojaEm || item.createdAt;
			pedido.chegouClienteEm = item.createdAt;
			pedido.updatedAt = item.createdAt;
		}
	} else if (item.type === "DELIVER_ORDER") {
		const pedido = pedidos.find((p) => p.id === item.pedidoId);
		const ent = entregadores.find((e) => e.id === item.entregadorId);
		if (pedido && pedido.status !== "ENTREGUE") {
			pedido.status = "ENTREGUE";
			pedido.entregadorId = item.entregadorId;
			pedido.updatedAt = item.createdAt;
			if (ent) {
				ent.saldoReceber = ((Number(ent.saldoReceber || 0) || 0) + (Number(pedido.valorEntregador || 0) || 0)).toFixed(2);
				if (typeof item.lat === "number") ent.lat = item.lat;
				if (typeof item.lng === "number") ent.lng = item.lng;
				const hasOtherActiveOrders = pedidos.some((p) => p.id !== pedido.id && p.entregadorId === item.entregadorId && p.status === "EM_ENTREGA");
				if (ent.status !== "RESERVA") ent.status = hasOtherActiveOrders ? "EM_ROTA" : ent.gpsAtivo ? "ONLINE" : "OFFLINE";
			}
		}
	}
	return {
		...safeBase,
		entregadores,
		pedidos
	};
}
async function flushOfflineQueue(apiFetch) {
	if (typeof navigator !== "undefined" && navigator.onLine === false) return {
		syncedCount: 0,
		remainingCount: readOfflineQueue().length,
		syncedDeliveries: 0
	};
	const queue = readOfflineQueue();
	if (queue.length === 0) return {
		syncedCount: 0,
		remainingCount: 0,
		syncedDeliveries: 0
	};
	const remaining = [...queue];
	let syncedCount = 0;
	let syncedDeliveries = 0;
	while (remaining.length > 0) {
		const item = remaining[0];
		try {
			if (item.type === "GPS_UPDATE") await apiFetch(`/api/entregadores/${item.entregadorId}/gps`, {
				method: "POST",
				body: JSON.stringify({
					gpsAtivo: item.gpsAtivo,
					lat: item.lat,
					lng: item.lng
				})
			});
			else if (item.type === "ACCEPT_ORDER") await apiFetch(`/api/pedidos/${item.pedidoId}/status`, {
				method: "PATCH",
				body: JSON.stringify({
					status: "EM_ENTREGA",
					entregadorId: item.entregadorId,
					origem: "ENTREGADOR"
				})
			});
			else if (item.type === "DECLINE_ORDER") await apiFetch(`/api/pedidos/${item.pedidoId}/recusar`, {
				method: "POST",
				body: JSON.stringify({ entregadorId: item.entregadorId })
			});
			else if (item.type === "CONFIRM_PICKUP") await apiFetch(`/api/pedidos/${item.pedidoId}/coletado`, {
				method: "POST",
				body: JSON.stringify({ entregadorId: item.entregadorId })
			});
			else if (item.type === "ARRIVED_CUSTOMER") await apiFetch(`/api/pedidos/${item.pedidoId}/chegou-cliente`, {
				method: "POST",
				body: JSON.stringify({
					entregadorId: item.entregadorId,
					...typeof item.lat === "number" && typeof item.lng === "number" ? {
						lat: item.lat,
						lng: item.lng
					} : {}
				})
			});
			else if (item.type === "DELIVER_ORDER") {
				if (typeof item.lat === "number" && typeof item.lng === "number") await apiFetch(`/api/entregadores/${item.entregadorId}/gps`, {
					method: "POST",
					body: JSON.stringify({
						gpsAtivo: true,
						lat: item.lat,
						lng: item.lng
					})
				}).catch(() => {});
				await apiFetch(`/api/pedidos/${item.pedidoId}/status`, {
					method: "PATCH",
					body: JSON.stringify({
						status: "ENTREGUE",
						entregadorId: item.entregadorId,
						codigoConfirmacao: item.codigoConfirmacao,
						validarCodigo: true,
						entregueOffline: item.entregueOffline ?? true,
						entregueOfflineEm: item.entregueOfflineEm ?? item.createdAt,
						origem: "ENTREGADOR",
						...typeof item.lat === "number" && typeof item.lng === "number" ? {
							lat: item.lat,
							lng: item.lng
						} : {}
					})
				});
				removeOfflineDeliveryPackage(item.pedidoId);
				syncedDeliveries += 1;
			}
			remaining.shift();
			syncedCount += 1;
			writeOfflineQueue(remaining);
		} catch (err) {
			if (isNetworkUnavailableError(err)) break;
			remaining.shift();
			writeOfflineQueue(remaining);
		}
	}
	return {
		syncedCount,
		remainingCount: remaining.length,
		syncedDeliveries
	};
}
// src/lib/local-media-cache.ts
var KNOWN_IDB_NAMES = [
	"firebaseLocalStorageDb",
	"firebase-heartbeat-database",
	"firebase-installations-database",
	"firebase-messaging-database"
];
function clearAllCookies() {
	if (typeof document === "undefined" || !document.cookie) return;
	try {
		const cookies = document.cookie.split(";");
		const hostParts = typeof window !== "undefined" && window.location?.hostname ? window.location.hostname.split(".") : [];
		for (const rawCookie of cookies) {
			const eqPos = rawCookie.indexOf("=");
			const name = (eqPos > -1 ? rawCookie.slice(0, eqPos) : rawCookie).trim();
			if (!name) continue;
			document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
			if (hostParts.length >= 2) {
				const rootDomain = `.${hostParts.slice(-2).join(".")}`;
				document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=${rootDomain}`;
			}
		}
	} catch {}
}
function deleteIndexedDbByName(name) {
	return new Promise((resolve) => {
		try {
			if (typeof indexedDB === "undefined" || !name) {
				resolve();
				return;
			}
			const req = indexedDB.deleteDatabase(name);
			req.onsuccess = () => resolve();
			req.onerror = () => resolve();
			req.onblocked = () => resolve();
		} catch {
			resolve();
		}
	});
}
/**
* Limpeza síncrona rápida para eventos de fechamento (pagehide / beforeunload):
* apaga localStorage, sessionStorage, cookies e dispara limpeza de Cache Storage e SW.
*/
var PRESERVED_LOCKOUT_STORAGE_KEY = "btmfood_login_lockout_v4";
function readActiveLockoutSnapshot() {
	try {
		const raw = window.localStorage.getItem(PRESERVED_LOCKOUT_STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object") return null;
		const now = Date.now();
		const active = {};
		for (const [k, entry] of Object.entries(parsed)) {
			if (!entry || typeof entry !== "object") continue;
			const lockedUntil = Number(entry.lockedUntil) || 0;
			const attempts = Number(entry.attempts) || 0;
			const updatedAt = Number(entry.updatedAt) || 0;
			const isLocked = lockedUntil > now;
			const hasRecentAttempt = attempts > 0 && updatedAt > 0 && now - updatedAt < 9e5;
			if (isLocked || hasRecentAttempt) active[k] = {
				attempts,
				lockedUntil: isLocked ? lockedUntil : 0,
				updatedAt
			};
		}
		return Object.keys(active).length > 0 ? JSON.stringify(active) : null;
	} catch {
		return null;
	}
}
function purgeBrowserStorageSync() {
	if (typeof window === "undefined") return;
	try {
		const preservedLockout = readActiveLockoutSnapshot();
		window.localStorage.clear();
		if (preservedLockout) window.localStorage.setItem(PRESERVED_LOCKOUT_STORAGE_KEY, preservedLockout);
	} catch {}
	try {
		window.sessionStorage.clear();
	} catch {}
	clearAllCookies();
	try {
		if ("caches" in window) window.caches.keys().then((keys) => Promise.all(keys.map((k) => window.caches.delete(k)))).catch(() => {});
	} catch {}
	try {
		if ("serviceWorker" in navigator && navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage({ type: "CLEAR_ALL_CACHES" });
	} catch {}
}
/**
* Limpeza completa assíncrona (logout e encerramento):
* apaga localStorage, sessionStorage, Cache Storage, cookies e bancos IndexedDB.
*/
async function purgeAllBrowserCachesAndStorage() {
	if (typeof window === "undefined") return;
	purgeBrowserStorageSync();
	try {
		if ("caches" in window) {
			const keys = await window.caches.keys();
			await Promise.allSettled(keys.map((k) => window.caches.delete(k)));
		}
	} catch {}
	try {
		if (typeof indexedDB !== "undefined") {
			const names = new Set(KNOWN_IDB_NAMES);
			const idbWithList = indexedDB;
			if (typeof idbWithList.databases === "function") try {
				const dbs = await idbWithList.databases();
				for (const dbInfo of dbs) if (dbInfo?.name) names.add(dbInfo.name);
			} catch {}
			await Promise.allSettled(Array.from(names).map((dbName) => deleteIndexedDbByName(dbName)));
		}
	} catch {}
}
/**
* Não grava nenhum cache local; apenas remove qualquer Cache Storage antigo do dispositivo.
*/
function warmNonSensitiveLocalMediaCache() {
	if (typeof window === "undefined" || !("caches" in window)) return;
	window.caches.keys().then((keys) => Promise.all(keys.map((k) => window.caches.delete(k)))).catch(() => {});
}
// src/lib/device-security.ts
var DEVICE_ID_STORAGE_KEY$1 = "btm_device_id_v1";
var BLOCKED_HACK_AND_MOCK_APPS = [
	"com.chelpus.lackypatch",
	"com.dimonvideo.luckypatcher",
	"com.forpda.lp",
	"com.android.vending.billing.inappbillingservice.coin",
	"com.android.vending.billing.inappbillingservice.luck",
	"com.lexa.fakegps",
	"com.incorporateapps.fakegps.fre",
	"com.incorporateapps.fakegps_route",
	"com.theappninjas.fakegpsjoystick",
	"com.blogspot.newapphorizons.fakegps",
	"com.gsmartstudio.fakegps",
	"com.lkr.fakelocation",
	"org.hola.gpslocation",
	"catch_.me_.if_.you_.can_",
	"cc.madkite.freedom",
	"org.creeplays.hack",
	"de.robv.android.xposed.installer",
	"org.lsposed.manager",
	"com.topjohnwu.magisk",
	"re.frida.server",
	"luckypatcher",
	"lucky patcher",
	"fake gps",
	"fakegps",
	"gps joystick",
	"gpsjoystick",
	"gameguardian",
	"creehack",
	"freedom",
	"xposed",
	"lsposed",
	"magisk",
	"frida"
];
function readBridgeBool(value) {
	try {
		if (typeof value === "function") return Boolean(value());
		return Boolean(value);
	} catch {
		return false;
	}
}
function readBridgeList(value) {
	try {
		const raw = typeof value === "function" ? value() : value;
		if (Array.isArray(raw)) return raw.map((item) => String(item).trim()).filter(Boolean);
		if (typeof raw === "string" && raw.trim()) {
			if (raw.trim().startsWith("[")) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) return parsed.map((item) => String(item).trim()).filter(Boolean);
			}
			return raw.split(/[,;\n]+/).map((item) => item.trim()).filter(Boolean);
		}
	} catch {}
	return [];
}
function matchBlockedApp(candidates) {
	for (const raw of candidates) {
		const lower = raw.toLowerCase();
		for (const sig of BLOCKED_HACK_AND_MOCK_APPS) if (lower.includes(sig)) return raw;
	}
	return null;
}
function inspectDeviceSecurity() {
	if (typeof window === "undefined") return null;
	const win = window;
	const bridges = [
		win.__BTM_DEVICE_SECURITY__,
		win.BtmSecurity,
		win.AndroidSecurity,
		win.AndroidBridge,
		win.Android,
		win.Capacitor?.Plugins?.DeviceSecurity
	];
	const candidateApps = [];
	for (const bridge of bridges) {
		if (!bridge || typeof bridge !== "object") continue;
		if (readBridgeBool(bridge.isDeveloperMode) || readBridgeBool(bridge.developerMode) || readBridgeBool(bridge.isAdbEnabled) || readBridgeBool(bridge.adbEnabled)) return {
			kind: "DEVELOPER_MODE",
			detectedItem: "Modo Desenvolvedor / Depuração USB"
		};
		candidateApps.push(...readBridgeList(bridge.getInstalledPackages), ...readBridgeList(bridge.installedPackages), ...readBridgeList(bridge.detectedApps));
		if (typeof bridge.detectedHackApp === "string" && bridge.detectedHackApp.trim()) candidateApps.push(bridge.detectedHackApp.trim());
	}
	const ua = typeof navigator !== "undefined" ? navigator.userAgent || "" : "";
	if (/BTM_DEV_MODE=1/i.test(ua)) return {
		kind: "DEVELOPER_MODE",
		detectedItem: "Modo Desenvolvedor"
	};
	if (/BTM_HACK_APP=1/i.test(ua)) return {
		kind: "HACK_APP",
		detectedItem: "App de modificação detectado"
	};
	for (const key of [
		"__luckyPatcher",
		"__fakeGps",
		"__gpsJoystick",
		"__xposed",
		"__frida"
	]) if (win[key]) candidateApps.push(key);
	const blocked = matchBlockedApp(candidateApps);
	if (blocked) return {
		kind: "HACK_APP",
		detectedItem: blocked
	};
	return null;
}
function isFakeGpsBridgeActive() {
	if (typeof window === "undefined") return false;
	const win = window;
	const bridges = [
		win.__BTM_DEVICE_SECURITY__,
		win.BtmSecurity,
		win.AndroidSecurity,
		win.AndroidBridge,
		win.Android,
		win.Capacitor?.Plugins?.DeviceSecurity
	];
	for (const bridge of bridges) {
		if (!bridge || typeof bridge !== "object") continue;
		if (readBridgeBool(bridge.isMockLocation) || readBridgeBool(bridge.mockLocation)) return true;
	}
	return false;
}
function haversineKmInternal(lat1, lng1, lat2, lng2) {
	const toRad = (deg) => deg * Math.PI / 180;
	const R = 6371;
	const dLat = toRad(lat2 - lat1);
	const dLng = toRad(lng2 - lng1);
	const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
	return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function extractPositionMockFlag(pos) {
	const anyPos = pos;
	return Boolean(anyPos.mocked || anyPos.isFromMockProvider || anyPos.coords?.mocked || anyPos.coords?.isFromMockProvider || isFakeGpsBridgeActive());
}
function evaluateGpsPositionForSpoofing(pos, prevSample) {
	if (extractPositionMockFlag(pos)) return {
		isFake: true,
		reason: "Provedor de localização simulada (Mock Location) detectado."
	};
	const acc = Number(pos.coords.accuracy);
	if (Number.isFinite(acc) && acc <= 0) return {
		isFake: true,
		reason: "Precisão artificial (0 m) compatível com Fake GPS."
	};
	const nowTs = pos.timestamp || Date.now();
	if (prevSample) {
		const dtSec = (nowTs - prevSample.timestamp) / 1e3;
		if (dtSec >= .4 && dtSec <= 30) {
			const distKm = haversineKmInternal(prevSample.lat, prevSample.lng, pos.coords.latitude, pos.coords.longitude);
			const speedKmh = distKm / (dtSec / 3600);
			if (distKm > .5 && speedKmh > 200) return {
				isFake: true,
				reason: `Teleporte de GPS detectado (${distKm.toFixed(2)} km em ${dtSec.toFixed(1)}s).`
			};
		}
	}
	return { isFake: false };
}
function getDeviceId() {
	if (typeof window === "undefined") return "server-device";
	try {
		let existing = window.localStorage.getItem(DEVICE_ID_STORAGE_KEY$1);
		if (!existing) {
			existing = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `dev-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
			window.localStorage.setItem(DEVICE_ID_STORAGE_KEY$1, existing);
		}
		return existing;
	} catch {
		return "fallback-device";
	}
}
function getDeviceInfoLabel() {
	if (typeof navigator === "undefined") return "Dispositivo Desconhecido";
	const ua = navigator.userAgent || "";
	let os = "Desktop";
	if (/android/i.test(ua)) os = "Celular Android";
	else if (/iPhone/i.test(ua)) os = "iPhone (iOS)";
	else if (/iPad/i.test(ua)) os = "iPad (iPadOS)";
	else if (/Windows/i.test(ua)) os = "PC Windows";
	else if (/Mac OS/i.test(ua)) os = "Mac";
	else if (/Linux/i.test(ua)) os = "Linux";
	let browser = "Navegador";
	if (/Edg\//i.test(ua)) browser = "Edge";
	else if (/OPR\//i.test(ua)) browser = "Opera";
	else if (/Chrome\//i.test(ua) && !/Chromium/i.test(ua)) browser = "Chrome";
	else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = "Safari";
	else if (/Firefox\//i.test(ua)) browser = "Firefox";
	const screenInfo = typeof window !== "undefined" && window.screen ? ` · ${window.screen.width}x${window.screen.height}` : "";
	return `${os} · ${browser}${screenInfo}`;
}
// src/lib/single-device-session.ts
var SINGLE_DEVICE_KICKED_MESSAGE = "Você foi desconectado porque sua conta foi acessada em outro dispositivo.";
/**
* A Loja (LOJA) permite múltiplos dispositivos simultâneos sem limite e nunca derruba sessão.
* Os demais portais (CLIENTE, ENTREGADOR, ADM) mantêm a trava de dispositivo único (último login ganha).
*/
function isSingleDeviceEnforcedForPortal(portal) {
	return portal !== "LOJA";
}
var SESSION_TOKEN_STORAGE_PREFIX = "btm_single_session_token_v1_";
var SESSION_CLAIMED_AT_STORAGE_PREFIX = "btm_single_session_claimed_at_v1_";
var inMemorySessionTokens = {};
var inMemoryClaimedAtMs = {};
function getStorageKey(portal) {
	return `${SESSION_TOKEN_STORAGE_PREFIX}${portal}`;
}
function getClaimedAtStorageKey(portal) {
	return `${SESSION_CLAIMED_AT_STORAGE_PREFIX}${portal}`;
}
function generateSingleDeviceSessionToken() {
	try {
		if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return `sess_${crypto.randomUUID()}`;
		if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
			const bytes = /* @__PURE__ */ new Uint8Array(16);
			crypto.getRandomValues(bytes);
			return `sess_${Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("")}`;
		}
	} catch {}
	return `sess_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
}
function readLocalSingleSessionToken(portal) {
	if (!isSingleDeviceEnforcedForPortal(portal)) return null;
	const mem = inMemorySessionTokens[portal];
	if (mem) return mem;
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(getStorageKey(portal)) || window.sessionStorage.getItem(getStorageKey(portal));
		const clean = String(raw ?? "").trim();
		if (clean) {
			inMemorySessionTokens[portal] = clean;
			return clean;
		}
	} catch {}
	return null;
}
function writeLocalSingleSessionToken(portal, token, claimedAtMs) {
	if (!token) {
		delete inMemorySessionTokens[portal];
		delete inMemoryClaimedAtMs[portal];
	} else {
		inMemorySessionTokens[portal] = token;
		if (typeof claimedAtMs === "number" && Number.isFinite(claimedAtMs) && claimedAtMs > 0) inMemoryClaimedAtMs[portal] = claimedAtMs;
	}
	if (typeof window === "undefined") return;
	const key = getStorageKey(portal);
	const tsKey = getClaimedAtStorageKey(portal);
	for (const storage of [window.localStorage, window.sessionStorage]) try {
		if (token) {
			storage.setItem(key, token);
			if (typeof claimedAtMs === "number" && Number.isFinite(claimedAtMs) && claimedAtMs > 0) storage.setItem(tsKey, String(claimedAtMs));
		} else {
			storage.removeItem(key);
			storage.removeItem(tsKey);
		}
	} catch {}
}
function readLocalSessionClaimedAtMs(portal) {
	const mem = inMemoryClaimedAtMs[portal];
	if (typeof mem === "number" && Number.isFinite(mem) && mem > 0) return mem;
	if (typeof window === "undefined") return 0;
	try {
		const raw = window.localStorage.getItem(getClaimedAtStorageKey(portal)) || window.sessionStorage.getItem(getClaimedAtStorageKey(portal));
		const parsed = Number(raw);
		if (Number.isFinite(parsed) && parsed > 0) {
			inMemoryClaimedAtMs[portal] = parsed;
			return parsed;
		}
	} catch {}
	return 0;
}
function clearAllLocalSingleSessionTokens() {
	for (const p of [
		"ADM",
		"LOJA",
		"CLIENTE",
		"ENTREGADOR"
	]) writeLocalSingleSessionToken(p, null);
}
function resolveSessionDocTarget(identity) {
	if (!isSingleDeviceEnforcedForPortal(identity.portal)) return null;
	const uid = String(identity.uid || "").trim();
	const targetId = typeof identity.targetId === "number" && Number.isFinite(identity.targetId) && identity.targetId > 0 ? identity.targetId : null;
	if (identity.portal === "CLIENTE" && targetId) return {
		collectionName: "clientes",
		docId: String(targetId),
		path: `clientes/${targetId}`,
		mode: "PORTAL_DOC"
	};
	if (identity.portal === "ENTREGADOR" && targetId) return {
		collectionName: "entregadores",
		docId: String(targetId),
		path: `entregadores/${targetId}`,
		mode: "PORTAL_DOC"
	};
	if (identity.portal === "ADM" && targetId) {
		const col = identity.isSocio ? "socios" : "colaboradores";
		return {
			collectionName: col,
			docId: String(targetId),
			path: `${col}/${targetId}`,
			mode: "PORTAL_DOC"
		};
	}
	if (!uid) return null;
	return {
		collectionName: "users",
		docId: uid,
		path: `users/${uid}`,
		mode: "USER_DOC"
	};
}
function extractRemoteSessionToken(data, portal, mode) {
	if (!data || typeof data !== "object") return null;
	if (mode === "PORTAL_DOC") {
		const raw = data.activeSessionToken;
		return typeof raw === "string" && raw.trim().length > 0 ? raw.trim() : null;
	}
	const raw = (data.activeSessions?.[portal])?.token;
	return typeof raw === "string" && raw.trim().length > 0 ? raw.trim() : null;
}
function extractRemoteDeviceId(data, portal, mode) {
	if (!data || typeof data !== "object") return null;
	if (mode === "PORTAL_DOC") {
		const raw = data.activeDeviceId;
		return typeof raw === "string" && raw.trim().length > 0 ? raw.trim() : null;
	}
	const raw = (data.activeSessions?.[portal])?.deviceId;
	return typeof raw === "string" && raw.trim().length > 0 ? raw.trim() : null;
}
function extractRemoteClaimedAtMs(data, portal, mode) {
	if (!data || typeof data !== "object") return 0;
	if (mode === "PORTAL_DOC") {
		const rawMs = Number(data.activeSessionClaimedAtMs);
		if (Number.isFinite(rawMs) && rawMs > 0) return rawMs;
		const rawIso = typeof data.activeSessionUpdatedAt === "string" ? Date.parse(data.activeSessionUpdatedAt) : NaN;
		return Number.isFinite(rawIso) && rawIso > 0 ? rawIso : 0;
	}
	const entry = data.activeSessions?.[portal];
	const rawMs = Number(entry?.claimedAtMs);
	if (Number.isFinite(rawMs) && rawMs > 0) return rawMs;
	const rawIso = typeof entry?.updatedAt === "string" ? Date.parse(entry.updatedAt) : NaN;
	return Number.isFinite(rawIso) && rawIso > 0 ? rawIso : 0;
}
/**
* Regra pura de decisão ao restaurar sessão (reload / reabertura após fechar app ou reiniciar celular):
* - LOJA: sempre `valid: true` (múltiplos dispositivos liberados).
* - CLIENTE (e demais): último login ganha; o dispositivo ativo permanece logado e o antigo cai.
*/
function evaluateRestoredSessionDecision(params) {
	if (!isSingleDeviceEnforcedForPortal(params.portal)) return {
		valid: true,
		action: "BYPASS_MULTI_DEVICE",
		token: null
	};
	if (params.remoteToken) {
		if (params.localToken && params.localToken === params.remoteToken) return {
			valid: true,
			action: "KEEP_LOCAL",
			token: params.localToken
		};
		if (params.remoteDeviceId && params.currentDeviceId && params.currentDeviceId !== "fallback-device" && params.remoteDeviceId === params.currentDeviceId) return {
			valid: true,
			action: "SYNC_REMOTE",
			token: params.remoteToken
		};
		return {
			valid: false,
			action: "KICK",
			token: null
		};
	}
	return {
		valid: true,
		action: "CLAIM_NEW",
		token: params.localToken
	};
}
/**
* Regra pura de decisão para snapshot em tempo real da sessão:
* - LOJA: sempre IGNORE (nunca derruba sessão).
* - Ignora snapshots locais em cache (`fromCache`) ou escritas pendentes (`hasPendingWrites`).
* - Ignora snapshot antigo pré-claim do dispositivo anterior para o celular NOVO nunca cair sozinho.
* - Derruba imediatamente o dispositivo ANTIGO quando outro dispositivo assume a conta.
*/
function evaluateRealtimeSessionSnapshot(params) {
	if (!isSingleDeviceEnforcedForPortal(params.portal)) return "IGNORE";
	if (params.hasPendingWrites || params.fromCache) return "IGNORE";
	if (!params.remoteToken) return "IGNORE";
	if (params.remoteToken === params.expectedToken) return "CONFIRMED_ACTIVE";
	if (params.remoteDeviceId && params.currentDeviceId && params.currentDeviceId !== "fallback-device" && params.remoteDeviceId === params.currentDeviceId) return "IGNORE";
	if (!params.seenExpectedToken && params.localClaimedAtMs > 0 && params.remoteClaimedAtMs > 0 && params.remoteClaimedAtMs < params.localClaimedAtMs) return "IGNORE";
	return "KICK_ANOTHER_DEVICE";
}
/**
* Registra uma nova sessão exclusiva para este dispositivo no Firestore.
* Para LOJA, permite múltiplos dispositivos simultâneos: não escreve nem substitui nada.
*/
async function claimSingleDeviceSession(identity) {
	if (!isSingleDeviceEnforcedForPortal(identity.portal)) {
		writeLocalSingleSessionToken(identity.portal, null);
		return null;
	}
	if (!auth.currentUser) return null;
	const target = resolveSessionDocTarget(identity);
	if (!target) return null;
	const token = generateSingleDeviceSessionToken();
	const claimedAtMs = Date.now();
	writeLocalSingleSessionToken(identity.portal, token, claimedAtMs);
	const deviceId = getDeviceId();
	const deviceLabel = getDeviceInfoLabel();
	const nowIso = new Date(claimedAtMs).toISOString();
	const payload = target.mode === "PORTAL_DOC" ? {
		activeSessionToken: token,
		activeDeviceId: deviceId,
		activeDeviceLabel: deviceLabel,
		activeSessionUpdatedAt: nowIso,
		activeSessionClaimedAtMs: claimedAtMs,
		activeSessionServerAt: serverTimestamp()
	} : {
		uid: identity.uid,
		activeSessions: { [identity.portal]: {
			token,
			deviceId,
			deviceLabel,
			updatedAt: nowIso,
			claimedAtMs
		} },
		updatedAt: nowIso
	};
	try {
		await setDoc(doc(db, target.collectionName, target.docId), payload, { merge: true });
		return token;
	} catch (err) {
		console.warn("Single-device session claim warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.WRITE, target.path)));
		return token;
	}
}
/**
* Valida se a sessão local ainda é a sessão ativa no Firestore (usado ao restaurar sessão no reload/reabertura).
* - Para LOJA: sempre válida (login múltiplo liberado sem trava).
* - Para CLIENTE (e demais): se outro dispositivo assumiu a conta, retorna `{ valid: false }`.
*/
async function verifyRestoredSingleDeviceSession(identity) {
	if (!isSingleDeviceEnforcedForPortal(identity.portal)) return {
		valid: true,
		token: null
	};
	if (!auth.currentUser) return {
		valid: false,
		token: null
	};
	const target = resolveSessionDocTarget(identity);
	if (!target) return {
		valid: true,
		token: null
	};
	const localToken = readLocalSingleSessionToken(identity.portal);
	const currentDeviceId = getDeviceId();
	try {
		const snap = await getDoc(doc(db, target.collectionName, target.docId));
		const snapData = snap.exists() ? snap.data() : void 0;
		const remoteToken = snapData ? extractRemoteSessionToken(snapData, identity.portal, target.mode) : null;
		const remoteDeviceId = snapData ? extractRemoteDeviceId(snapData, identity.portal, target.mode) : null;
		const remoteClaimedAtMs = snapData ? extractRemoteClaimedAtMs(snapData, identity.portal, target.mode) : 0;
		const decision = evaluateRestoredSessionDecision({
			portal: identity.portal,
			localToken,
			currentDeviceId,
			remoteToken,
			remoteDeviceId
		});
		if (decision.action === "KEEP_LOCAL") return {
			valid: true,
			token: decision.token
		};
		if (decision.action === "SYNC_REMOTE" && decision.token) {
			writeLocalSingleSessionToken(identity.portal, decision.token, remoteClaimedAtMs || Date.now());
			return {
				valid: true,
				token: decision.token
			};
		}
		if (decision.action === "KICK") return {
			valid: false,
			token: null
		};
		return {
			valid: true,
			token: await claimSingleDeviceSession(identity)
		};
	} catch (err) {
		console.warn("Single-device session verify warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.GET, target.path)));
		return {
			valid: true,
			token: localToken
		};
	}
}
/**
* Escuta em tempo real o documento da conta no Firestore.
* Assim que outro dispositivo faz login e substitui `activeSessionToken`, dispara `onSessionRevoked()`.
* Totalmente desativado para LOJA (vários dispositivos podem ficar logados ao mesmo tempo).
*/
function subscribeSingleDeviceSession(identity, expectedToken, onSessionRevoked) {
	if (!isSingleDeviceEnforcedForPortal(identity.portal) || !auth.currentUser || !expectedToken) return () => {};
	const target = resolveSessionDocTarget(identity);
	if (!target) return () => {};
	let revoked = false;
	let seenExpectedToken = false;
	const currentDeviceId = getDeviceId();
	const localClaimedAtMs = readLocalSessionClaimedAtMs(identity.portal);
	const docRef = doc(db, target.collectionName, target.docId);
	const unsubscribe = onSnapshot(docRef, (snapshot) => {
		if (revoked) return;
		if (!snapshot.exists()) return;
		const data = snapshot.data();
		const remoteToken = extractRemoteSessionToken(data, identity.portal, target.mode);
		const remoteDeviceId = extractRemoteDeviceId(data, identity.portal, target.mode);
		const remoteClaimedAtMs = extractRemoteClaimedAtMs(data, identity.portal, target.mode);
		const decision = evaluateRealtimeSessionSnapshot({
			portal: identity.portal,
			expectedToken,
			currentDeviceId,
			localClaimedAtMs,
			seenExpectedToken,
			fromCache: snapshot.metadata.fromCache,
			hasPendingWrites: snapshot.metadata.hasPendingWrites,
			remoteToken,
			remoteDeviceId,
			remoteClaimedAtMs
		});
		if (decision === "CONFIRMED_ACTIVE") {
			seenExpectedToken = true;
			return;
		}
		if (decision === "KICK_ANOTHER_DEVICE") {
			revoked = true;
			onSessionRevoked();
		}
	}, (error) => {
		if (!auth.currentUser) return;
		console.warn("Single-device session listener warning:", JSON.stringify(buildFirestoreErrorInfo(error, OperationType.GET, target.path)));
	});
	return () => {
		revoked = true;
		unsubscribe();
	};
}
// src/context/AuthContext.tsx
var import_jsx_runtime = require_jsx_runtime();
async function authenticateWithGoogleInApp(portal = "CLIENTE") {
	if (Capacitor.isNativePlatform()) {
		const { idToken, accessToken } = await authenticateGoogleViaCustomTab(portal);
		const credential = GoogleAuthProvider.credential(idToken, accessToken);
		return signInWithCredential(auth, credential);
	}
	const provider = new GoogleAuthProvider();
	provider.addScope("email");
	provider.addScope("profile");
	provider.setCustomParameters({ prompt: "select_account" });
	return signInWithPopup(auth, provider);
}
var ADM_DEFAULT_TABS = [
	"dashboard",
	"lojas",
	"pedidos",
	"entregadores",
	"clientes",
	"financeiro",
	"saques",
	"suporte",
	"cupons",
	"feedback",
	"notificacoes",
	"mensagens",
	"usuarios",
	"socios",
	"mapa",
	"config"
];
function getFirebaseErrorCode(err) {
	return typeof err === "object" && err !== null && "code" in err ? String(err.code ?? "") : "";
}
async function withAuthNetworkRetry(operation, maxRetries = 2) {
	let lastError;
	for (let attempt = 0; attempt <= maxRetries; attempt++) try {
		return await operation();
	} catch (err) {
		lastError = err;
		if (getFirebaseErrorCode(err) !== "auth/network-request-failed" || attempt >= maxRetries) throw err;
		await new Promise((resolve) => setTimeout(resolve, 450 * (attempt + 1)));
	}
	throw lastError;
}
function translateFirebaseError(err) {
	return formatFirebaseAuthError(err, "Firebase Auth");
}
function extractFirebaseActionCode(rawInput) {
	const trimmed = String(rawInput ?? "").trim();
	if (!trimmed) return "";
	if (/^https?:\/\//i.test(trimmed) || trimmed.includes("oobCode=")) try {
		const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://btmfood.com.br/?${trimmed.replace(/^\?/, "")}`;
		const fromQuery = new URL(normalized).searchParams.get("oobCode");
		if (fromQuery && fromQuery.trim()) return fromQuery.trim();
	} catch {
		const match = trimmed.match(/oobCode=([^&\s]+)/i);
		if (match?.[1]) try {
			return decodeURIComponent(match[1]).trim();
		} catch {
			return match[1].trim();
		}
	}
	return trimmed.replace(/\s+/g, "");
}
var AuthContext = (0, import_react.createContext)(null);
var AUTH_VERIFICATION_CACHE_KEY = "btmfood_auth_verification_cache_v1";
var LEGACY_AUTH_TOKEN_STORAGE_KEY = "btmfood_auth_token_v1";
var FIREBASE_PORTAL_STORAGE_KEY = "btmfood_firebase_active_portal_v1";
function resolvePortalFromPathname() {
	if (typeof window === "undefined") return "CLIENTE";
	const path = window.location.pathname.replace(/\/+$/, "").toLowerCase();
	if (path === "/administracaobtm1234567" || path.startsWith("/administracaobtm1234567/")) return "ADM";
	if (path === "/business" || path === "/negocios" || path === "/loja") return "LOJA";
	if (path === "/delivery" || path === "/entregador") return "ENTREGADOR";
	if (path === "/cliente") return "CLIENTE";
	try {
		const appParam = new URLSearchParams(window.location.search).get("app")?.trim().toLowerCase();
		if (appParam === "administracaobtm1234567") return "ADM";
		if (appParam === "business" || appParam === "negocios" || appParam === "negócios" || appParam === "loja") return "LOJA";
		if (appParam === "delivery" || appParam === "entregador") return "ENTREGADOR";
	} catch {}
	return "CLIENTE";
}
function getScopedTokenStorageKey(portal) {
	if (portal === "ENTREGADOR") return null;
	return `btmfood_auth_token_${portal.toLowerCase()}_v2`;
}
function clearLegacySharedAuthToken() {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(LEGACY_AUTH_TOKEN_STORAGE_KEY);
		window.localStorage.removeItem(AUTH_VERIFICATION_CACHE_KEY);
	} catch {}
}
function readStoredSessionToken(portal) {
	if (typeof window === "undefined") return null;
	const key = getScopedTokenStorageKey(portal);
	if (!key) return null;
	try {
		window.localStorage.removeItem(key);
		const raw = window.sessionStorage.getItem(key);
		return raw && raw.trim() ? raw.trim() : null;
	} catch {
		return null;
	}
}
function writeStoredSessionToken(portal, token) {
	if (typeof window === "undefined" || !portal) return;
	const key = getScopedTokenStorageKey(portal);
	if (!key) return;
	try {
		window.localStorage.removeItem(key);
		if (!token || !token.trim()) window.sessionStorage.removeItem(key);
		else window.sessionStorage.setItem(key, token.trim());
	} catch {}
}
function readLastFirebasePortal() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(FIREBASE_PORTAL_STORAGE_KEY) || window.sessionStorage.getItem(FIREBASE_PORTAL_STORAGE_KEY);
		if (raw === "CLIENTE" || raw === "LOJA" || raw === "ENTREGADOR" || raw === "ADM") return raw;
		return null;
	} catch {
		return null;
	}
}
function writeLastFirebasePortal(portal) {
	if (typeof window === "undefined") return;
	try {
		if (!portal || portal === "ENTREGADOR") {
			window.localStorage.removeItem(FIREBASE_PORTAL_STORAGE_KEY);
			window.sessionStorage.removeItem(FIREBASE_PORTAL_STORAGE_KEY);
		} else {
			window.localStorage.setItem(FIREBASE_PORTAL_STORAGE_KEY, portal);
			window.sessionStorage.setItem(FIREBASE_PORTAL_STORAGE_KEY, portal);
		}
	} catch {}
}
function writeCachedVerificationStatus(_status) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(AUTH_VERIFICATION_CACHE_KEY);
		window.sessionStorage.removeItem(AUTH_VERIFICATION_CACHE_KEY);
	} catch {}
}
var PERSISTED_PORTAL_SESSION_PREFIX = "btmfood_persisted_portal_session_v1_";
function isPersistentLoginPortal(portal) {
	return portal === "CLIENTE" || portal === "LOJA";
}
function readPersistedPortalSession(portal, uid) {
	if (typeof window === "undefined" || !isPersistentLoginPortal(portal)) return null;
	const cleanUid = String(uid || "").trim();
	if (!cleanUid) return null;
	try {
		const raw = window.localStorage.getItem(`${PERSISTED_PORTAL_SESSION_PREFIX}${portal}`);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || parsed.portal !== portal || String(parsed.uid || "").trim() !== cleanUid) return null;
		return {
			uid: cleanUid,
			portal,
			targetId: typeof parsed.targetId === "number" && Number.isFinite(parsed.targetId) && parsed.targetId > 0 ? parsed.targetId : null,
			email: String(parsed.email || "").trim().toLowerCase(),
			nome: String(parsed.nome || "").trim()
		};
	} catch {
		return null;
	}
}
function writePersistedPortalSession(portal, uid, session) {
	if (typeof window === "undefined" || !isPersistentLoginPortal(portal)) return;
	const key = `${PERSISTED_PORTAL_SESSION_PREFIX}${portal}`;
	try {
		if (!session || !uid) {
			window.localStorage.removeItem(key);
			return;
		}
		const snapshot = {
			uid: String(uid).trim(),
			portal,
			targetId: typeof session.targetId === "number" && Number.isFinite(session.targetId) && session.targetId > 0 ? session.targetId : null,
			email: String(session.email || "").trim().toLowerCase(),
			nome: String(session.nome || "").trim()
		};
		window.localStorage.setItem(key, JSON.stringify(snapshot));
	} catch {}
}
function clearPersistedPortalSession(portal) {
	if (typeof window === "undefined") return;
	const targets = portal && isPersistentLoginPortal(portal) ? [portal] : ["CLIENTE", "LOJA"];
	for (const p of targets) try {
		window.localStorage.removeItem(`${PERSISTED_PORTAL_SESSION_PREFIX}${p}`);
	} catch {}
}
function buildFirebasePortalSession(fbUser, portal, overrides) {
	const email = (overrides?.email || fbUser.email || "").trim().toLowerCase();
	const defaultName = overrides?.nome?.trim() || fbUser.displayName?.trim() || (portal === "ADM" ? "Administrador BTMFood" : email.split("@")[0] || "Usuário BTMFood");
	const isAdmin = portal === "ADM";
	return {
		portal,
		targetId: overrides?.targetId ?? null,
		email,
		nome: defaultName,
		isAdmin,
		isSocio: false,
		canManageMaintenance: isAdmin,
		permissoes: isAdmin ? [...ADM_DEFAULT_TABS] : overrides?.permissoes,
		emailVerificado: isAdmin ? true : Boolean(fbUser.emailVerified),
		...overrides
	};
}
var AuthProvider = ({ children }) => {
	const [portalScope, setPortalScopeState] = (0, import_react.useState)(() => resolvePortalFromPathname());
	const portalScopeRef = (0, import_react.useRef)(portalScope);
	const [user, setUser] = (0, import_react.useState)(null);
	const [customSession, setCustomSession] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [authError, setAuthError] = (0, import_react.useState)(null);
	const [sessionKickedMessage, setSessionKickedMessage] = (0, import_react.useState)(null);
	const [unverifiedEmailBlock, setUnverifiedEmailBlock] = (0, import_react.useState)(null);
	const [activeSingleSessionToken, setActiveSingleSessionToken] = (0, import_react.useState)(null);
	const [antiHackLockout, setAntiHackLockout] = (0, import_react.useState)(null);
	const [verificationStatus, setVerificationStatus] = (0, import_react.useState)(null);
	const [checkingVerification, setCheckingVerification] = (0, import_react.useState)(false);
	const sessionTokenRef = (0, import_react.useRef)(readStoredSessionToken(portalScope));
	const activePortalRef = (0, import_react.useRef)(null);
	const wrongPasswordCountRef = (0, import_react.useRef)(0);
	const pendingUnverifiedCredsRef = (0, import_react.useRef)(null);
	const setPortalScope = (0, import_react.useCallback)((nextPortal) => {
		if (portalScopeRef.current === nextPortal) return;
		portalScopeRef.current = nextPortal;
		sessionTokenRef.current = readStoredSessionToken(nextPortal);
		activePortalRef.current = null;
		setCustomSession(null);
		setVerificationStatus(null);
		setAuthError(null);
		if (nextPortal === "LOJA") {
			setSessionKickedMessage(null);
			setActiveSingleSessionToken(null);
		}
		setPortalScopeState(nextPortal);
	}, []);
	const persistSessionToken = (0, import_react.useCallback)((token, portalOverride) => {
		const clean = typeof token === "string" && token.trim() ? token.trim() : null;
		const effectivePortal = portalOverride ?? activePortalRef.current ?? portalScopeRef.current;
		sessionTokenRef.current = clean;
		if (!clean || effectivePortal === "ENTREGADOR") writeStoredSessionToken(effectivePortal, null);
		else writeStoredSessionToken(effectivePortal, clean);
	}, []);
	const applyFirebaseSession = (0, import_react.useCallback)((fbUser, session, smtpConfigured = false, token) => {
		if (session.portal !== "ADM" && !fbUser.emailVerified) {
			console.warn("[BTMFood Auth] Sessão bloqueada: user.emailVerified é false no Firebase.");
			signOut(auth).catch(() => {});
			clearStaleBrowserSessionData();
			activePortalRef.current = null;
			persistSessionToken(null, session.portal);
			writeLastFirebasePortal(null);
			writeCachedVerificationStatus(null);
			setActiveSingleSessionToken(null);
			setUser(null);
			setCustomSession(null);
			setVerificationStatus(null);
			return;
		}
		pendingUnverifiedCredsRef.current = null;
		setUnverifiedEmailBlock(null);
		setUser(fbUser);
		setAuthError(null);
		setSessionKickedMessage(null);
		clearStaleBrowserSessionData();
		activePortalRef.current = session.portal;
		writeLastFirebasePortal(session.portal);
		if (session.portal === "CLIENTE" || session.portal === "LOJA") writePersistedPortalSession(session.portal, fbUser.uid, session);
		if (session.portal === "LOJA") setActiveSingleSessionToken(null);
		if (typeof token === "string" && token.trim()) persistSessionToken(token, session.portal);
		setCustomSession(session);
		setVerificationStatus({
			uid: fbUser.uid,
			email: session.email,
			emailVerificado: session.emailVerificado,
			portal: session.portal,
			smtpConfigured: Boolean(smtpConfigured),
			customSession: session
		});
		writeCachedVerificationStatus(null);
	}, [persistSessionToken]);
	const clearAuthError = (0, import_react.useCallback)(() => setAuthError(null), []);
	const clearSessionKickedMessage = (0, import_react.useCallback)(() => setSessionKickedMessage(null), []);
	const clearUnverifiedEmailBlock = (0, import_react.useCallback)(() => {
		pendingUnverifiedCredsRef.current = null;
		setUnverifiedEmailBlock(null);
	}, []);
	const setAuthErrorMessage = (0, import_react.useCallback)((msg) => setAuthError(msg), []);
	const forceDisconnectDueToAnotherDevice = (0, import_react.useCallback)(async () => {
		const currentPortal = activePortalRef.current ?? portalScopeRef.current;
		if (currentPortal === "LOJA") return;
		setSuppressAutoSessionRestore(true);
		try {
			await signOut(auth).catch(() => {});
		} finally {
			clearStaleBrowserSessionData();
			activePortalRef.current = null;
			persistSessionToken(null, currentPortal);
			writeLocalSingleSessionToken(currentPortal, null);
			clearPersistedPortalSession(currentPortal);
			writeLastFirebasePortal(null);
			writeCachedVerificationStatus(null);
			setActiveSingleSessionToken(null);
			setUser(null);
			setCustomSession(null);
			setVerificationStatus(null);
			setSessionKickedMessage(SINGLE_DEVICE_KICKED_MESSAGE);
			setAuthError(SINGLE_DEVICE_KICKED_MESSAGE);
			setSuppressAutoSessionRestore(false);
		}
	}, [persistSessionToken]);
	const apiFetch = (0, import_react.useCallback)(async (url, options = {}) => {
		return executeFirestoreApi(url, options);
	}, []);
	const refreshVerificationStatus = (0, import_react.useCallback)(async () => {
		setCheckingVerification(true);
		try {
			const fbUser = auth.currentUser;
			if (!fbUser) {
				setCustomSession(null);
				setVerificationStatus(null);
				return null;
			}
			await fbUser.reload().catch(() => {});
			const portal = activePortalRef.current ?? portalScopeRef.current;
			const emailNorm = (fbUser.email || "").trim().toLowerCase();
			const emailVerificadoReal = Boolean(portal === "ADM" || fbUser.emailVerified);
			let overrides;
			if (portal === "CLIENTE" || portal === "LOJA" || portal === "ENTREGADOR") {
				const resolved = await findPortalTargetByEmail(portal, emailNorm);
				if (resolved) {
					if (fbUser.emailVerified && resolved.emailVerificado === false) markPortalEmailVerifiedInFirestore(portal, resolved.id);
					overrides = {
						targetId: resolved.id,
						email: resolved.email || emailNorm,
						nome: resolved.nome || void 0,
						emailVerificado: emailVerificadoReal
					};
				} else overrides = { emailVerificado: emailVerificadoReal };
			}
			const fbSession = buildFirebasePortalSession(fbUser, portal, overrides);
			const status = {
				uid: fbUser.uid,
				email: fbSession.email,
				emailVerificado: fbSession.emailVerificado,
				portal,
				smtpConfigured: false,
				customSession: fbSession
			};
			setVerificationStatus(status);
			setCustomSession(fbSession);
			return status;
		} finally {
			setCheckingVerification(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		let active = true;
		const targetPortal = portalScope;
		portalScopeRef.current = targetPortal;
		clearLegacySharedAuthToken();
		const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
			if (!active) return;
			if (isAutoSessionRestoreSuppressed()) return;
			if (!fbUser) {
				activePortalRef.current = null;
				setUser(null);
				setCustomSession(null);
				setVerificationStatus(null);
				setLoading(false);
				return;
			}
			const emailNorm = (fbUser.email || "").trim().toLowerCase();
			if (targetPortal !== "ADM") {
				(async () => {
					try {
						let reloadSucceeded = false;
						try {
							await fbUser.reload();
							reloadSucceeded = true;
						} catch (reloadErr) {
							console.error("[BTMFood Auth] Falha no user.reload() ao restaurar sessão:", reloadErr);
						}
						if (!active) return;
						const freshUser = auth.currentUser || fbUser;
						if (!(targetPortal === "ENTREGADOR" ? Boolean(reloadSucceeded && freshUser.emailVerified === true) : Boolean(freshUser.emailVerified === true))) {
							const resolvedForDisplay = emailNorm ? await findPortalTargetByEmail(targetPortal, emailNorm).catch(() => null) : null;
							await signOut(auth).catch(() => {});
							clearStaleBrowserSessionData();
							activePortalRef.current = null;
							sessionTokenRef.current = null;
							persistSessionToken(null, targetPortal);
							clearAllLocalSingleSessionTokens();
							writeLastFirebasePortal(null);
							writeCachedVerificationStatus(null);
							if (!active) return;
							setActiveSingleSessionToken(null);
							setUser(null);
							setCustomSession(null);
							setVerificationStatus(null);
							setAuthError("Confirme seu email antes de entrar.");
							setUnverifiedEmailBlock({
								email: resolvedForDisplay?.email || emailNorm || "",
								portal: targetPortal,
								message: "Confirme seu email antes de entrar",
								sent: false
							});
							setLoading(false);
							return;
						}
						if (targetPortal === "ENTREGADOR") {
							await signOut(auth).catch(() => {});
							sessionTokenRef.current = null;
							activePortalRef.current = null;
							writeLastFirebasePortal(null);
							if (!active) return;
							setUser(null);
							setCustomSession(null);
							setVerificationStatus(null);
							setLoading(false);
							return;
						}
						const lastPortal = readLastFirebasePortal();
						const persistedSnapshot = readPersistedPortalSession(targetPortal, freshUser.uid);
						if (!emailNorm || lastPortal && lastPortal !== targetPortal && !persistedSnapshot) {
							activePortalRef.current = null;
							setUser(null);
							setCustomSession(null);
							setVerificationStatus(null);
							setLoading(false);
							return;
						}
						const resolved = await findPortalTargetByEmail(targetPortal, emailNorm).catch(() => null);
						if (!active) return;
						if ((!lastPortal || isPortalScopedAuthEmail(emailNorm)) && !resolved && !persistedSnapshot) {
							activePortalRef.current = null;
							setUser(null);
							setCustomSession(null);
							setVerificationStatus(null);
							setLoading(false);
							return;
						}
						if (resolved && resolved.emailVerificado === false && freshUser.emailVerified === true) markPortalEmailVerifiedInFirestore(targetPortal, resolved.id);
						const displayEmail = resolved?.email || persistedSnapshot?.email || emailNorm;
						const fbSession = buildFirebasePortalSession(freshUser, targetPortal, {
							targetId: resolved?.id ?? persistedSnapshot?.targetId ?? null,
							email: displayEmail,
							nome: resolved?.nome || persistedSnapshot?.nome || freshUser.displayName || displayEmail.split("@")[0],
							emailVerificado: Boolean(freshUser.emailVerified)
						});
						if (targetPortal === "LOJA") {
							writeLocalSingleSessionToken("LOJA", null);
							setActiveSingleSessionToken(null);
							applyFirebaseSession(freshUser, fbSession, false, null);
							setLoading(false);
							return;
						}
						const check = await verifyRestoredSingleDeviceSession({
							portal: targetPortal,
							uid: freshUser.uid,
							targetId: fbSession.targetId
						});
						if (!active) return;
						if (!check.valid) {
							await forceDisconnectDueToAnotherDevice();
							setLoading(false);
							return;
						}
						setActiveSingleSessionToken(check.token);
						applyFirebaseSession(freshUser, fbSession, false, null);
						setLoading(false);
					} catch {
						if (!active) return;
						activePortalRef.current = null;
						setUser(null);
						setCustomSession(null);
						setVerificationStatus(null);
						setLoading(false);
					}
				})();
				return;
			}
			setUser(fbUser);
			const lastPortal = readLastFirebasePortal();
			if (!(lastPortal === "ADM" || lastPortal === null || emailNorm === "beto.maced@gmail.com") || !emailNorm) {
				setCustomSession(null);
				setVerificationStatus(null);
				setLoading(false);
				return;
			}
			(async () => {
				try {
					if (targetPortal === "ADM") {
						if (isPortalScopedAuthEmail(emailNorm)) {
							activePortalRef.current = null;
							setCustomSession(null);
							setVerificationStatus(null);
							setLoading(false);
							return;
						}
						const isAdm = await isRegisteredAdmInFirestore(fbUser.uid, emailNorm);
						if (!active) return;
						if (isAdm) {
							const fbSession = buildFirebasePortalSession(fbUser, "ADM");
							const check = await verifyRestoredSingleDeviceSession({
								portal: "ADM",
								uid: fbUser.uid,
								targetId: fbSession.targetId,
								isSocio: fbSession.isSocio
							});
							if (!active) return;
							if (!check.valid) {
								await forceDisconnectDueToAnotherDevice();
								setLoading(false);
								return;
							}
							setActiveSingleSessionToken(check.token);
							applyFirebaseSession(fbUser, fbSession, false, null);
							setLoading(false);
							return;
						}
						const staff = await findAdmStaffByEmail(emailNorm);
						if (!active) return;
						if (staff) {
							const fbSession = buildFirebasePortalSession(fbUser, "ADM", {
								targetId: staff.id > 0 ? staff.id : null,
								nome: staff.nome,
								isAdmin: staff.isAdmin,
								isSocio: staff.isSocio,
								canManageMaintenance: staff.isAdmin,
								cidadeTravada: staff.cidadeTravada,
								permissoes: staff.permissoes
							});
							const check = await verifyRestoredSingleDeviceSession({
								portal: "ADM",
								uid: fbUser.uid,
								targetId: fbSession.targetId,
								isSocio: fbSession.isSocio
							});
							if (!active) return;
							if (!check.valid) {
								await forceDisconnectDueToAnotherDevice();
								setLoading(false);
								return;
							}
							setActiveSingleSessionToken(check.token);
							applyFirebaseSession(fbUser, fbSession, false, null);
							setLoading(false);
							return;
						}
						activePortalRef.current = null;
						setCustomSession(null);
						setVerificationStatus(null);
						setLoading(false);
						return;
					}
				} catch {
					if (!active) return;
					activePortalRef.current = null;
					setCustomSession(null);
					setVerificationStatus(null);
					setLoading(false);
				}
			})();
		});
		return () => {
			active = false;
			unsubscribe();
		};
	}, [
		portalScope,
		applyFirebaseSession,
		forceDisconnectDueToAnotherDevice
	]);
	(0, import_react.useEffect)(() => {
		const uid = user?.uid ?? "";
		const portal = customSession?.portal ?? null;
		const targetId = customSession?.targetId ?? null;
		const isSocio = Boolean(customSession?.isSocio);
		if (!uid || !portal || portal === "LOJA" || !activeSingleSessionToken) return;
		const unsubscribe = subscribeSingleDeviceSession({
			portal,
			uid,
			targetId,
			isSocio
		}, activeSingleSessionToken, () => {
			forceDisconnectDueToAnotherDevice();
		});
		return () => {
			unsubscribe();
		};
	}, [
		user?.uid,
		customSession?.portal,
		customSession?.targetId,
		customSession?.isSocio,
		activeSingleSessionToken,
		forceDisconnectDueToAnotherDevice
	]);
	const signIn = (0, import_react.useCallback)(async () => {
		setAuthError(null);
		try {
			const cred = await authenticateWithGoogleInApp();
			setUser(cred.user);
			return cred.user;
		} catch (err) {
			setAuthError(translateFirebaseError(err));
			return null;
		}
	}, []);
	const signInWithEmail = (0, import_react.useCallback)(async (email, password) => {
		setAuthError(null);
		try {
			const cleanEmail = email.trim().toLowerCase();
			const cred = await withAuthNetworkRetry(() => signInWithEmailAndPassword(auth, cleanEmail, password));
			await cred.user.reload();
			if (!cred.user.emailVerified) {
				const sendRes = await sendFirebaseEmailVerificationLink(cred.user);
				await signOut(auth).catch(() => {});
				setUser(null);
				setCustomSession(null);
				setVerificationStatus(null);
				setAuthError("Confirme seu email antes de entrar.");
				setUnverifiedEmailBlock({
					email: cleanEmail,
					portal: portalScopeRef.current,
					message: "Confirme seu email antes de entrar",
					sent: sendRes.ok,
					sendError: sendRes.ok ? void 0 : sendRes.error
				});
				return null;
			}
			setUser(cred.user);
			return cred.user;
		} catch (err) {
			setAuthError(translateFirebaseError(err));
			return null;
		}
	}, []);
	const signUpWithEmail = (0, import_react.useCallback)(async (email, password, displayName) => {
		setAuthError(null);
		try {
			const cleanEmail = email.trim().toLowerCase();
			const cred = await withAuthNetworkRetry(() => createUserWithEmailAndPassword(auth, cleanEmail, password));
			if (displayName.trim()) await updateProfile(cred.user, { displayName: displayName.trim() }).catch(() => {});
			const sendRes = await sendFirebaseEmailVerificationLink(cred.user);
			await signOut(auth).catch(() => {});
			setUser(null);
			setCustomSession(null);
			setVerificationStatus(null);
			setUnverifiedEmailBlock({
				email: cleanEmail,
				portal: portalScopeRef.current,
				message: "Verifique seu email e clique no link para confirmar",
				sent: sendRes.ok,
				sendError: sendRes.ok ? void 0 : sendRes.error
			});
			return null;
		} catch (err) {
			setAuthError(translateFirebaseError(err));
			return null;
		}
	}, []);
	const portalLogin = (0, import_react.useCallback)(async (payload) => {
		setAuthError(null);
		const cleanEmail = String(payload.identifier ?? "").trim().toLowerCase();
		if (!cleanEmail || !cleanEmail.includes("@")) {
			setAuthError("Informe um endereço de e-mail válido.");
			return null;
		}
		const lockoutMinutes = getAccountLockoutMinutes(payload.portal);
		const activeLock = await checkAccountLockoutWithRemote(payload.portal, cleanEmail);
		if (activeLock.locked && activeLock.remainingMs > 0) {
			setAuthError(payload.portal === "ADM" ? `Acesso bloqueado por ${lockoutMinutes} minutos devido a 3 tentativas de senha incorreta. Tente novamente em ${formatLockoutCountdown(activeLock.remainingMs)}.` : `Conta inativa por ${lockoutMinutes} minutos devido a 3 erros seguidos de senha. Tente novamente em ${formatLockoutCountdown(activeLock.remainingMs)}.`);
			return null;
		}
		setSuppressAutoSessionRestore(true);
		try {
			const scopedPortalForLogin = payload.portal === "CLIENTE" || payload.portal === "LOJA" || payload.portal === "ENTREGADOR" ? payload.portal : null;
			let cred;
			try {
				cred = await withAuthNetworkRetry(() => signInWithEmailAndPassword(auth, cleanEmail, payload.password));
			} catch (primaryErr) {
				const primaryCode = getFirebaseErrorCode(primaryErr);
				if (!(scopedPortalForLogin !== null && (primaryCode === "auth/invalid-credential" || primaryCode === "auth/wrong-password" || primaryCode === "auth/user-not-found"))) throw primaryErr;
				const scopedAlias = buildPortalScopedAuthEmail(cleanEmail, scopedPortalForLogin);
				cred = await withAuthNetworkRetry(() => signInWithEmailAndPassword(auth, scopedAlias, payload.password));
			}
			const fbUser = cred.user;
			let loginReloadOk = false;
			try {
				await fbUser.reload();
				loginReloadOk = true;
			} catch (reloadErr) {
				console.error("[BTMFood Auth] Falha no user.reload() durante login:", reloadErr);
			}
			const refreshedUser = auth.currentUser || fbUser;
			const loggedAuthEmail = (refreshedUser.email || "").trim().toLowerCase();
			const isSyntheticAliasLogin = isPortalScopedAuthEmail(loggedAuthEmail);
			const isLoginEmailVerified = scopedPortalForLogin === "ENTREGADOR" ? Boolean(loginReloadOk && refreshedUser.emailVerified === true) : Boolean(refreshedUser.emailVerified === true);
			if (scopedPortalForLogin && !isLoginEmailVerified) {
				let resentOk = false;
				let sendErrorMsg = null;
				if (!isSyntheticAliasLogin && !payload.skipAutoResend) {
					const sendRes = await sendFirebaseEmailVerificationLink(refreshedUser);
					if (sendRes.ok) resentOk = true;
					else sendErrorMsg = sendRes.error;
				}
				pendingUnverifiedCredsRef.current = {
					email: cleanEmail,
					authEmail: loggedAuthEmail || cleanEmail,
					password: payload.password,
					portal: payload.portal
				};
				await signOut(auth).catch(() => {});
				clearStaleBrowserSessionData();
				activePortalRef.current = null;
				sessionTokenRef.current = null;
				persistSessionToken(null, payload.portal);
				clearAllLocalSingleSessionTokens();
				writeLastFirebasePortal(null);
				writeCachedVerificationStatus(null);
				setActiveSingleSessionToken(null);
				setUser(null);
				setCustomSession(null);
				setVerificationStatus(null);
				setAuthError("Confirme seu email antes de entrar");
				setUnverifiedEmailBlock({
					email: cleanEmail,
					portal: payload.portal,
					message: "Confirme seu email antes de entrar",
					sent: resentOk,
					sendError: sendErrorMsg
				});
				return null;
			}
			pendingUnverifiedCredsRef.current = null;
			setUnverifiedEmailBlock(null);
			let sessionOverrides = {
				email: cleanEmail,
				nome: fbUser.displayName || cleanEmail.split("@")[0],
				emailVerificado: payload.portal === "ADM" ? true : Boolean(fbUser.emailVerified)
			};
			if (scopedPortalForLogin) {
				const profile = await findPortalTargetByEmail(scopedPortalForLogin, cleanEmail).catch(() => null);
				if (profile) {
					if (profile.emailVerificado === false && fbUser.emailVerified) markPortalEmailVerifiedInFirestore(scopedPortalForLogin, profile.id);
					sessionOverrides = {
						targetId: profile.id,
						email: profile.email || cleanEmail,
						nome: profile.nome || fbUser.displayName || cleanEmail.split("@")[0],
						emailVerificado: Boolean(fbUser.emailVerified)
					};
				}
			} else if (payload.portal === "ADM" && payload.admSubMode === "COLABORADOR") {
				const staff = await findAdmStaffByEmail(cleanEmail);
				if (!staff) {
					await signOut(auth).catch(() => {});
					activePortalRef.current = null;
					setUser(null);
					setCustomSession(null);
					setVerificationStatus(null);
					setAuthError("Esta conta não está cadastrada como Colaborador ou Sócio ativo. Se você é administrador, selecione \"Sou Administrativo\".");
					return null;
				}
				sessionOverrides = {
					targetId: staff.id > 0 ? staff.id : null,
					nome: staff.nome,
					isAdmin: staff.isAdmin,
					isSocio: staff.isSocio,
					canManageMaintenance: staff.isAdmin,
					cidadeTravada: staff.cidadeTravada,
					permissoes: staff.permissoes,
					emailVerificado: true
				};
			} else if (payload.portal === "ADM") {
				if (!await isRegisteredAdmInFirestore(fbUser.uid, cleanEmail)) {
					await signOut(auth).catch(() => {});
					activePortalRef.current = null;
					setUser(null);
					setCustomSession(null);
					setVerificationStatus(null);
					setAuthError("Este e-mail não possui permissão de Administrador no BTMFood.");
					return null;
				}
			}
			clearForcedPasswordResetState(cleanEmail);
			clearFailedAttemptsForEmail(cleanEmail);
			clearAccountLockout(payload.portal, cleanEmail);
			wrongPasswordCountRef.current = 0;
			const fbSession = buildFirebasePortalSession(fbUser, payload.portal, sessionOverrides);
			if (payload.portal === "ADM" && payload.admSubMode !== "COLABORADOR") registerAdmInFirestore({
				uid: fbUser.uid,
				email: cleanEmail,
				nome: fbSession.nome
			});
			if (payload.portal === "LOJA") {
				writeLocalSingleSessionToken("LOJA", null);
				setActiveSingleSessionToken(null);
			} else {
				const claimedToken = await claimSingleDeviceSession({
					portal: payload.portal,
					uid: fbUser.uid,
					targetId: fbSession.targetId,
					isSocio: fbSession.isSocio
				});
				setActiveSingleSessionToken(claimedToken);
			}
			applyFirebaseSession(fbUser, fbSession, false, null);
			return fbSession;
		} catch (err) {
			const fbCode = getFirebaseErrorCode(err);
			const lockoutMinutes = getAccountLockoutMinutes(payload.portal);
			if (fbCode === "auth/invalid-credential" || fbCode === "auth/wrong-password" || payload.portal === "ADM" && fbCode === "auth/user-not-found") {
				const failureStatus = await recordAccountPasswordFailure(payload.portal, cleanEmail);
				if (failureStatus.locked) setAuthError(payload.portal === "ADM" ? `Você errou a senha 3 vezes seguidas. Por segurança, o acesso foi bloqueado por ${lockoutMinutes} minutos. Tente novamente em ${formatLockoutCountdown(failureStatus.remainingMs)}.` : `Você errou a senha 3 vezes seguidas. Sua conta ficou inativa por ${lockoutMinutes} minutos. Tente novamente em ${formatLockoutCountdown(failureStatus.remainingMs)}.`);
				else if (failureStatus.remainingAttempts === 1) setAuthError(`E-mail ou senha incorretos. Atenção: resta apenas 1 tentativa antes do bloqueio de ${lockoutMinutes} minutos.`);
				else setAuthError(`E-mail ou senha incorretos. Restam ${failureStatus.remainingAttempts} tentativas antes do bloqueio de ${lockoutMinutes} minutos.`);
				return null;
			}
			setAuthError(translateFirebaseError(err));
			return null;
		} finally {
			setSuppressAutoSessionRestore(false);
		}
	}, [applyFirebaseSession]);
	const portalGoogleLogin = (0, import_react.useCallback)(async (payload) => {
		setAuthError(null);
		setSuppressAutoSessionRestore(true);
		try {
			const cred = await authenticateWithGoogleInApp(payload.portal);
			const fbUser = cred.user;
			const isNewAuthUser = Boolean(getAdditionalUserInfo(cred)?.isNewUser);
			const googleEmail = String(fbUser.email ?? "").trim().toLowerCase();
			if (!googleEmail || !googleEmail.includes("@")) {
				if (isNewAuthUser) await fbUser.delete().catch(() => {});
				await signOut(auth).catch(() => {});
				const msg = "Não foi possível obter o e-mail da sua conta Google. Tente novamente.";
				setAuthError(msg);
				return {
					session: null,
					message: msg
				};
			}
			const googleLockoutMinutes = getAccountLockoutMinutes(payload.portal);
			const activeGoogleLock = await checkAccountLockoutWithRemote(payload.portal, googleEmail);
			if (activeGoogleLock.locked && activeGoogleLock.remainingMs > 0) {
				await signOut(auth).catch(() => {});
				const msg = payload.portal === "ADM" ? `Acesso bloqueado por ${googleLockoutMinutes} minutos devido a 3 tentativas de senha incorreta. Tente novamente em ${formatLockoutCountdown(activeGoogleLock.remainingMs)}.` : `Conta inativa por ${googleLockoutMinutes} minutos devido a 3 erros seguidos de senha. Tente novamente em ${formatLockoutCountdown(activeGoogleLock.remainingMs)}.`;
				setAuthError(msg);
				return {
					session: null,
					message: msg
				};
			}
			const displayName = String(fbUser.displayName ?? "").trim() || googleEmail.split("@")[0];
			const scopedPortal = payload.portal === "CLIENTE" || payload.portal === "ENTREGADOR" || payload.portal === "LOJA" ? payload.portal : null;
			let sessionOverrides = {};
			if (scopedPortal) {
				const resolvedTarget = await findPortalTargetByEmail(scopedPortal, googleEmail);
				if (!resolvedTarget) {
					if (isNewAuthUser) await fbUser.delete().catch(() => {});
					await signOut(auth).catch(() => {});
					activePortalRef.current = null;
					setUser(null);
					setCustomSession(null);
					setVerificationStatus(null);
					const msg = "Você ainda não tem cadastro. Crie sua conta primeiro.";
					setAuthError(msg);
					return {
						session: null,
						requiresSignup: true,
						email: googleEmail,
						nome: displayName,
						message: msg
					};
				}
				let googleReloadOk = true;
				try {
					await fbUser.reload();
				} catch (reloadErr) {
					googleReloadOk = false;
					console.error("[Firebase Auth] Falha ao recarregar usuário Google no servidor:", reloadErr);
				}
				const freshGoogleUser = auth.currentUser ?? fbUser;
				if (!googleReloadOk || freshGoogleUser.emailVerified !== true) {
					let sent = false;
					let sendError;
					const sendRes = await sendFirebaseEmailVerificationLink(freshGoogleUser);
					if (sendRes.ok) sent = true;
					else sendError = sendRes.error;
					await signOut(auth).catch(() => {});
					clearStaleBrowserSessionData();
					persistSessionToken(null);
					clearAllLocalSingleSessionTokens();
					writeLastFirebasePortal(null);
					writeCachedVerificationStatus(null);
					activePortalRef.current = null;
					setUser(null);
					setCustomSession(null);
					setVerificationStatus(null);
					setAuthError("Confirme seu email antes de entrar.");
					setUnverifiedEmailBlock({
						email: resolvedTarget.email || googleEmail,
						portal: scopedPortal,
						message: "Confirme seu email antes de entrar",
						sent,
						sendError
					});
					return {
						session: null,
						message: "Confirme seu email antes de entrar."
					};
				}
				sessionOverrides = {
					targetId: resolvedTarget.id,
					email: resolvedTarget.email || googleEmail,
					nome: resolvedTarget.nome || displayName,
					emailVerificado: Boolean(fbUser.emailVerified)
				};
			} else if (payload.portal === "ADM" && payload.admSubMode === "COLABORADOR") {
				const staff = await findAdmStaffByEmail(googleEmail);
				if (!staff) {
					if (isNewAuthUser) await fbUser.delete().catch(() => {});
					await signOut(auth).catch(() => {});
					activePortalRef.current = null;
					setUser(null);
					setCustomSession(null);
					setVerificationStatus(null);
					const msg = "Esta conta Google não está cadastrada como Colaborador ou Sócio ativo.";
					setAuthError(msg);
					return {
						session: null,
						message: msg
					};
				}
				sessionOverrides = {
					targetId: staff.id > 0 ? staff.id : null,
					nome: staff.nome,
					isAdmin: staff.isAdmin,
					isSocio: staff.isSocio,
					canManageMaintenance: staff.isAdmin,
					cidadeTravada: staff.cidadeTravada,
					permissoes: staff.permissoes,
					emailVerificado: true
				};
			} else if (payload.portal === "ADM") {
				if (!await isRegisteredAdmInFirestore(fbUser.uid, googleEmail)) {
					if (isNewAuthUser) await fbUser.delete().catch(() => {});
					await signOut(auth).catch(() => {});
					activePortalRef.current = null;
					setUser(null);
					setCustomSession(null);
					setVerificationStatus(null);
					const msg = "Esta conta Google não possui permissão de Administrador no BTMFood.";
					setAuthError(msg);
					return {
						session: null,
						message: msg
					};
				}
				sessionOverrides = { emailVerificado: true };
			}
			clearForcedPasswordResetState(googleEmail);
			clearFailedAttemptsForEmail(googleEmail);
			clearAccountLockout(payload.portal, googleEmail);
			wrongPasswordCountRef.current = 0;
			const fbSession = buildFirebasePortalSession(fbUser, payload.portal, sessionOverrides);
			recordRegisteredAccountEmail(googleEmail, payload.portal);
			if (payload.portal === "LOJA") {
				writeLocalSingleSessionToken("LOJA", null);
				setActiveSingleSessionToken(null);
			} else {
				const claimedToken = await claimSingleDeviceSession({
					portal: payload.portal,
					uid: fbUser.uid,
					targetId: fbSession.targetId,
					isSocio: fbSession.isSocio
				});
				setActiveSingleSessionToken(claimedToken);
			}
			applyFirebaseSession(fbUser, fbSession, false, null);
			return { session: fbSession };
		} catch (err) {
			const msg = translateFirebaseError(err);
			setAuthError(msg);
			return {
				session: null,
				message: msg
			};
		} finally {
			setSuppressAutoSessionRestore(false);
		}
	}, [applyFirebaseSession]);
	const applyCustomPortalSession = (0, import_react.useCallback)((session, smtpConfigured = false, token) => {
		if (session.portal !== "ADM" && (!auth.currentUser || auth.currentUser.emailVerified !== true)) {
			console.warn("[BTMFood Auth] applyCustomPortalSession bloqueado: e-mail não verificado no Firebase.");
			signOut(auth).catch(() => {});
			clearStaleBrowserSessionData();
			activePortalRef.current = null;
			persistSessionToken(null, session.portal);
			writeLastFirebasePortal(null);
			setUser(null);
			setCustomSession(null);
			setVerificationStatus(null);
			return;
		}
		setAuthError(null);
		clearStaleBrowserSessionData();
		activePortalRef.current = session.portal;
		writeLastFirebasePortal(session.portal);
		if (typeof token === "string" && token.trim()) persistSessionToken(token, session.portal);
		setCustomSession(session);
		const statusObj = {
			uid: auth.currentUser?.uid || `portal:${session.portal}:${session.targetId ?? session.email}`,
			email: session.email,
			emailVerificado: session.emailVerificado,
			portal: session.portal,
			smtpConfigured: Boolean(smtpConfigured),
			customSession: session
		};
		setVerificationStatus(statusObj);
		writeCachedVerificationStatus(null);
	}, [persistSessionToken]);
	const createFirstAdmAccount = (0, import_react.useCallback)(async (payload) => {
		setAuthError(null);
		const cleanEmail = payload.email.trim().toLowerCase();
		let fbUser = null;
		try {
			const cred = await withAuthNetworkRetry(() => createUserWithEmailAndPassword(auth, cleanEmail, payload.password));
			fbUser = cred.user;
			await updateProfile(cred.user, { displayName: "Administrador BTMFood" }).catch(() => {});
		} catch (err) {
			if (getFirebaseErrorCode(err) === "auth/email-already-in-use") {
				const msg = "Este e-mail já possui uma conta cadastrada no Firebase. Faça login ou clique em ESQUECI A SENHA.";
				setAuthError(msg);
				return {
					ok: false,
					alreadyExists: true,
					error: msg
				};
			}
			const msg = translateFirebaseError(err);
			setAuthError(msg);
			return {
				ok: false,
				error: msg
			};
		}
		await registerAdmInFirestore({
			uid: fbUser.uid,
			email: cleanEmail,
			nome: "Administrador BTMFood"
		});
		recordRegisteredAccountEmail(cleanEmail, "ADM");
		const initialAdmHash = await hashPasswordForHistory(cleanEmail, payload.password);
		await savePasswordHashToFirestore(fbUser.uid, cleanEmail, initialAdmHash);
		await setUserPasswordResetRequiredFirestore(fbUser.uid, cleanEmail, false);
		clearForcedPasswordResetState(cleanEmail);
		const fbSession = buildFirebasePortalSession(fbUser, "ADM", {
			email: cleanEmail,
			nome: "Administrador BTMFood",
			isAdmin: true,
			canManageMaintenance: true,
			emailVerificado: true
		});
		const claimedToken = await claimSingleDeviceSession({
			portal: "ADM",
			uid: fbUser.uid,
			targetId: fbSession.targetId,
			isSocio: fbSession.isSocio
		});
		setActiveSingleSessionToken(claimedToken);
		applyFirebaseSession(fbUser, fbSession, false, null);
		return {
			ok: true,
			session: fbSession
		};
	}, [applyFirebaseSession]);
	const portalSignup = (0, import_react.useCallback)(async (payload) => {
		setAuthError(null);
		const portalRaw = String(payload?.portal ?? "CLIENTE").toUpperCase();
		const portal = portalRaw === "LOJA" || portalRaw === "ENTREGADOR" || portalRaw === "ADM" ? portalRaw : "CLIENTE";
		const email = String(payload?.email ?? "").trim().toLowerCase();
		const password = String(payload?.password ?? "");
		const nome = String(payload?.nome ?? "").trim();
		if (!email || !email.includes("@")) {
			setAuthError("Informe um endereço de e-mail válido.");
			return null;
		}
		if (!password) {
			setAuthError("Informe uma senha válida.");
			return null;
		}
		const scopedPortal = portal === "CLIENTE" || portal === "LOJA" || portal === "ENTREGADOR" ? portal : null;
		const cpfOrDoc = portal === "LOJA" ? String(payload?.documento ?? "") : String(payload?.cpf ?? "");
		setSuppressAutoSessionRestore(true);
		try {
			if (scopedPortal) {
				const preDup = await checkDuplicateInPortalCollection({
					portal: scopedPortal,
					email,
					cpfOrDoc
				});
				if (preDup.duplicate) {
					const dupMsg = preDup.message || `Este e-mail já está cadastrado no ${getPortalLabel(scopedPortal)}.`;
					setAuthError(dupMsg);
					return {
						session: null,
						email,
						errorCode: preDup.code,
						error: dupMsg
					};
				}
			}
			let fbUser = null;
			let authEmailUsed = email;
			let createdNewAuthUser = false;
			try {
				fbUser = (await withAuthNetworkRetry(() => createUserWithEmailAndPassword(auth, email, password))).user;
				authEmailUsed = email;
				createdNewAuthUser = true;
			} catch (err) {
				if (getFirebaseErrorCode(err) !== "auth/email-already-in-use" || !scopedPortal) {
					setAuthError(translateFirebaseError(err));
					return null;
				}
				try {
					fbUser = (await withAuthNetworkRetry(() => signInWithEmailAndPassword(auth, email, password))).user;
					authEmailUsed = email;
					createdNewAuthUser = false;
				} catch {
					const scopedAlias = buildPortalScopedAuthEmail(email, scopedPortal);
					try {
						fbUser = (await withAuthNetworkRetry(() => createUserWithEmailAndPassword(auth, scopedAlias, password))).user;
						authEmailUsed = scopedAlias;
						createdNewAuthUser = true;
					} catch (aliasErr) {
						if (getFirebaseErrorCode(aliasErr) === "auth/email-already-in-use") try {
							fbUser = (await withAuthNetworkRetry(() => signInWithEmailAndPassword(auth, scopedAlias, password))).user;
							authEmailUsed = scopedAlias;
							createdNewAuthUser = false;
						} catch {
							const dupMsg = `Este e-mail já possui uma conta cadastrada no ${getPortalLabel(scopedPortal)}. Faça login ou clique em Esqueci a senha.`;
							setAuthError(dupMsg);
							return {
								session: null,
								email,
								errorCode: "EMAIL_ALREADY_EXISTS_IN_APP",
								error: dupMsg
							};
						}
						else {
							setAuthError(translateFirebaseError(aliasErr));
							return null;
						}
					}
				}
			}
			if (scopedPortal) {
				const postDup = await checkDuplicateInPortalCollection({
					portal: scopedPortal,
					email,
					cpfOrDoc
				});
				if (postDup.duplicate) {
					if (createdNewAuthUser) await fbUser.delete().catch(() => {});
					await signOut(auth).catch(() => {});
					const dupMsg = postDup.message || `Este e-mail já está cadastrado no ${getPortalLabel(scopedPortal)}.`;
					setAuthError(dupMsg);
					return {
						session: null,
						email,
						errorCode: postDup.code,
						error: dupMsg
					};
				}
			}
			if (nome && createdNewAuthUser) await updateProfile(fbUser, { displayName: nome }).catch(() => {});
			clearForcedPasswordResetState(email);
			await fbUser.reload().catch(() => {});
			const isSyntheticAliasSignup = isPortalScopedAuthEmail(authEmailUsed);
			const needsFirebaseVerification = !fbUser.emailVerified;
			const initialEmailVerified = Boolean(fbUser.emailVerified);
			let createdTargetId = null;
			try {
				if (portal === "CLIENTE") {
					const created = await executeFirestoreApi("/api/clientes", {
						method: "POST",
						body: JSON.stringify({
							...payload,
							uid: fbUser.uid,
							email,
							authEmail: authEmailUsed,
							nome,
							emailVerificado: initialEmailVerified
						})
					});
					createdTargetId = typeof created?.id === "number" ? created.id : null;
				} else if (portal === "LOJA") {
					const created = await executeFirestoreApi("/api/lojas", {
						method: "POST",
						body: JSON.stringify({
							...payload,
							uid: fbUser.uid,
							email,
							authEmail: authEmailUsed,
							nome,
							emailVerificado: initialEmailVerified
						})
					});
					createdTargetId = typeof created?.id === "number" ? created.id : null;
				} else if (portal === "ENTREGADOR") {
					const created = await executeFirestoreApi("/api/entregadores", {
						method: "POST",
						body: JSON.stringify({
							...payload,
							uid: fbUser.uid,
							email,
							authEmail: authEmailUsed,
							nome,
							emailVerificado: initialEmailVerified
						})
					});
					createdTargetId = typeof created?.id === "number" ? created.id : null;
				}
			} catch (err) {
				if (createdNewAuthUser) await fbUser.delete().catch(() => {});
				await signOut(auth).catch(() => {});
				const msg = err instanceof Error && err.message ? err.message : "Não foi possível salvar seu cadastro. Tente novamente.";
				setAuthError(msg);
				return {
					session: null,
					email,
					errorCode: "SIGNUP_SAVE_FAILED",
					error: msg
				};
			}
			let verificationSent = false;
			let verificationSendError;
			if (needsFirebaseVerification) {
				if (isSyntheticAliasSignup) verificationSendError = `Confirme seu email antes de entrar. Para receber o link de verificação do Firebase em ${email}, use a mesma senha da sua conta principal neste e-mail.`;
				else {
					const sendRes = await sendFirebaseEmailVerificationLink(fbUser);
					if (sendRes.ok) verificationSent = true;
					else verificationSendError = sendRes.error;
				}
			}
			recordRegisteredAccountEmail(email, portal);
			if (scopedPortal && fbUser.emailVerified !== true) {
				pendingUnverifiedCredsRef.current = {
					email,
					authEmail: authEmailUsed,
					password,
					portal
				};
				await signOut(auth).catch(() => {});
				clearStaleBrowserSessionData();
				activePortalRef.current = null;
				sessionTokenRef.current = null;
				persistSessionToken(null, portal);
				clearAllLocalSingleSessionTokens();
				writeLastFirebasePortal(null);
				writeCachedVerificationStatus(null);
				setActiveSingleSessionToken(null);
				setUser(null);
				setCustomSession(null);
				setVerificationStatus(null);
				setAuthError(null);
				setUnverifiedEmailBlock({
					email,
					portal,
					message: "Verifique seu email e clique no link para confirmar",
					sent: verificationSent,
					sendError: verificationSendError
				});
				return {
					session: null,
					email,
					targetId: createdTargetId,
					smtpConfigured: false,
					sent: verificationSent,
					needsEmailVerification: true,
					error: verificationSendError
				};
			}
			const fbSession = buildFirebasePortalSession(fbUser, portal, {
				targetId: createdTargetId,
				email,
				nome: nome || fbUser.displayName || email.split("@")[0],
				emailVerificado: Boolean(fbUser.emailVerified)
			});
			if (portal === "LOJA") {
				writeLocalSingleSessionToken("LOJA", null);
				setActiveSingleSessionToken(null);
			} else {
				const claimedToken = await claimSingleDeviceSession({
					portal,
					uid: fbUser.uid,
					targetId: fbSession.targetId,
					isSocio: fbSession.isSocio
				});
				setActiveSingleSessionToken(claimedToken);
			}
			applyFirebaseSession(fbUser, fbSession, false, null);
			return {
				session: fbSession,
				email,
				targetId: createdTargetId,
				smtpConfigured: false,
				sent: verificationSent,
				needsEmailVerification: false,
				error: verificationSendError
			};
		} finally {
			setSuppressAutoSessionRestore(false);
		}
	}, [applyFirebaseSession, persistSessionToken]);
	const sendPasswordReset = (0, import_react.useCallback)(async (email, _portal) => {
		setAuthError(null);
		const cleanEmail = String(email ?? "").trim().toLowerCase();
		if (!cleanEmail || !cleanEmail.includes("@")) {
			setAuthError("Informe um endereço de e-mail válido.");
			return false;
		}
		try {
			await withAuthNetworkRetry(() => sendPasswordResetEmail(auth, cleanEmail));
			markForcedResetEmailSent(cleanEmail);
			return true;
		} catch (err) {
			console.error("[Firebase Auth] Falha em sendPasswordResetEmail:", err);
			if (getFirebaseErrorCode(err) === "auth/user-not-found") setAuthError("Esse e-mail não tem conta.");
			else setAuthError(formatFirebaseAuthError(err, "enviar link para redefinir senha"));
			return false;
		}
	}, []);
	const resendFirebaseVerification = (0, import_react.useCallback)(async () => {
		if (auth.currentUser) {
			await auth.currentUser.reload().catch(() => {});
			if (auth.currentUser.emailVerified) return {
				ok: true,
				alreadyVerified: true
			};
			const sendRes = await sendFirebaseEmailVerificationLink(auth.currentUser);
			if (sendRes.ok) return { ok: true };
			return {
				ok: false,
				error: sendRes.error
			};
		}
		const pending = pendingUnverifiedCredsRef.current;
		if (!pending) return {
			ok: false,
			needsLogin: true,
			error: "Faça login com seu e-mail e senha novamente para reenviar o link de verificação pelo Firebase."
		};
		setSuppressAutoSessionRestore(true);
		try {
			const cred = await withAuthNetworkRetry(() => signInWithEmailAndPassword(auth, pending.authEmail, pending.password));
			await cred.user.reload().catch(() => {});
			if (cred.user.emailVerified === true) {
				await signOut(auth).catch(() => {});
				return {
					ok: true,
					alreadyVerified: true
				};
			}
			const sendRes = await sendFirebaseEmailVerificationLink(cred.user);
			await signOut(auth).catch(() => {});
			if (sendRes.ok) {
				setUnverifiedEmailBlock((prev) => prev ? {
					...prev,
					sent: true,
					sendError: null
				} : {
					email: pending.email,
					portal: pending.portal,
					message: "Verifique seu email e clique no link para confirmar",
					sent: true,
					sendError: null
				});
				return { ok: true };
			}
			return {
				ok: false,
				error: sendRes.error
			};
		} catch (err) {
			await signOut(auth).catch(() => {});
			return {
				ok: false,
				error: translateFirebaseError(err)
			};
		} finally {
			setSuppressAutoSessionRestore(false);
		}
	}, []);
	const recheckPendingUnverifiedEmail = (0, import_react.useCallback)(async () => {
		const pending = pendingUnverifiedCredsRef.current;
		if (!pending) return {
			ok: false,
			needsLogin: true,
			error: "Volte para o login e entre com seu e-mail e senha após clicar no link."
		};
		const session = await portalLogin({
			portal: pending.portal,
			identifier: pending.email,
			password: pending.password,
			skipAutoResend: true
		});
		if (session && session.emailVerificado) return {
			ok: true,
			session
		};
		return {
			ok: false,
			error: "Seu e-mail ainda não foi confirmado no Firebase. Abra o e-mail enviado (Caixa de entrada ou Spam) e clique no link para confirmar."
		};
	}, [portalLogin]);
	const verifyFirebaseEmailActionCode = (0, import_react.useCallback)(async (rawCodeOrLink) => {
		const code = extractFirebaseActionCode(rawCodeOrLink);
		if (!code) return {
			ok: false,
			error: "Link de confirmação inválido. Clique no link enviado pelo Firebase no seu e-mail."
		};
		try {
			await withAuthNetworkRetry(() => applyActionCode(auth, code));
			if (auth.currentUser) {
				await auth.currentUser.reload().catch(() => {});
				if ((await refreshVerificationStatus())?.emailVerificado && auth.currentUser.emailVerified) {
					pendingUnverifiedCredsRef.current = null;
					setUnverifiedEmailBlock(null);
					return { ok: true };
				}
				return {
					ok: false,
					error: "O link foi processado, mas o Firebase ainda não confirmou o e-mail desta conta."
				};
			}
			setUnverifiedEmailBlock(null);
			return {
				ok: true,
				requiresRelogin: true
			};
		} catch (err) {
			return {
				ok: false,
				error: translateFirebaseError(err)
			};
		}
	}, [refreshVerificationStatus]);
	const reloadFirebaseUser = (0, import_react.useCallback)(async () => {
		if (!auth.currentUser) return false;
		await auth.currentUser.reload().catch(() => {});
		const status = await refreshVerificationStatus();
		return Boolean(auth.currentUser.emailVerified && status?.emailVerificado);
	}, [refreshVerificationStatus]);
	const signOut$2 = (0, import_react.useCallback)(async () => {
		const currentPortal = activePortalRef.current ?? portalScopeRef.current;
		pendingUnverifiedCredsRef.current = null;
		try {
			await signOut(auth);
		} catch {}
		clearStaleBrowserSessionData();
		activePortalRef.current = null;
		persistSessionToken(null, currentPortal);
		clearAllLocalSingleSessionTokens();
		clearPersistedPortalSession();
		writeLastFirebasePortal(null);
		writeCachedVerificationStatus(null);
		await purgeAllBrowserCachesAndStorage();
		setActiveSingleSessionToken(null);
		setUser(null);
		setCustomSession(null);
		setVerificationStatus(null);
		setAuthError(null);
		setSessionKickedMessage(null);
		setUnverifiedEmailBlock(null);
	}, [persistSessionToken]);
	const isAuthenticated = Boolean(customSession);
	const isEmailConfirmed = Boolean(customSession && customSession.emailVerificado && (customSession.portal === "ADM" || Boolean(user?.emailVerified === true && auth.currentUser?.emailVerified === true)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value: {
			user,
			customSession,
			isAuthenticated,
			loading,
			authError,
			sessionKickedMessage,
			unverifiedEmailBlock,
			antiHackLockout,
			verificationStatus,
			checkingVerification,
			isEmailConfirmed,
			clearAuthError,
			clearSessionKickedMessage,
			clearUnverifiedEmailBlock,
			setAuthErrorMessage,
			signIn,
			signInWithEmail,
			signUpWithEmail,
			portalLogin,
			portalGoogleLogin,
			portalSignup,
			createFirstAdmAccount,
			applyCustomPortalSession,
			sendPasswordReset,
			resendFirebaseVerification,
			recheckPendingUnverifiedEmail,
			verifyFirebaseEmailActionCode,
			reloadFirebaseUser,
			refreshVerificationStatus,
			setPortalScope,
			signOut: signOut$2,
			apiFetch
		},
		children
	});
};
function useAuth() {
	const ctx = (0, import_react.useContext)(AuthContext);
	if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
	return ctx;
}
// src/assets/images/btm_sushi_ad_menu_1796770273763.jpg
var btm_sushi_ad_menu_1796770273763_default = "/assets/btm_sushi_ad_menu_1796770273763-CVx5Sb8f.jpg";
// src/assets/images/dish_moqueca_capixaba_1796686872120.jpg
var dish_moqueca_capixaba_1796686872120_default = "/assets/dish_moqueca_capixaba_1796686872120-DRn2EBzs.jpg";
// src/assets/images/dish_torta_capixaba_1796686875542.jpg
var dish_torta_capixaba_1796686875542_default = "/assets/dish_torta_capixaba_1796686875542-Byjb_SCf.jpg";
// src/assets/images/dish_pizza_artesanal_1796686874431.jpg
var dish_pizza_artesanal_1796686874431_default = "/assets/dish_pizza_artesanal_1796686874431-0edntIHY.jpg";
// src/assets/images/dish_acai_bowl_1796686875791.jpg
var dish_acai_bowl_1796686875791_default = "/assets/dish_acai_bowl_1796686875791-rlxOVPhm.jpg";
// src/assets/images/dish_comida_japonesa_1796686877205.jpg
var dish_comida_japonesa_1796686877205_default = "/assets/dish_comida_japonesa_1796686877205-BQgZ2CqX.jpg";
// src/assets/images/dish_bebidas_geladas_1796949512176.jpg
var dish_bebidas_geladas_1796949512176_default = "/assets/dish_bebidas_geladas_1796949512176-Biix0sbi.jpg";
// src/assets/images/dish_coxinha_brasileira_1796949513791.jpg
var dish_coxinha_brasileira_1796949513791_default = "/assets/dish_coxinha_brasileira_1796949513791-DWN0xQCS.jpg";
// src/assets/images/dish_churrasquinho_espetinho_1796949514421.jpg
var dish_churrasquinho_espetinho_1796949514421_default = "/assets/dish_churrasquinho_espetinho_1796949514421-Dbi5YLn3.jpg";
// src/lib/carousel-ads.ts
var CAROUSEL_ADS_CONFIG_KEY = "carrossel_publicidade_lista";
var CAROUSEL_IMG_KEY_PREFIX = "carrossel_img_";
var CAROUSEL_ADS_UPDATED_EVENT = "btm:carousel-ads-updated";
var CAROUSEL_CACHE_STORAGE_KEY = "btm_carousel_publicidade_cache_v2";
var BUILTIN_CAROUSEL_IMAGES = {
	"sushi-btm-app": btm_sushi_ad_menu_1796770273763_default,
	"moqueca-capixaba": dish_moqueca_capixaba_1796686872120_default,
	"torta-capixaba": dish_torta_capixaba_1796686875542_default,
	pizza: dish_pizza_artesanal_1796686874431_default,
	acai: dish_acai_bowl_1796686875791_default,
	"comida-japonesa": dish_comida_japonesa_1796686877205_default,
	bebidas: dish_bebidas_geladas_1796949512176_default,
	coxinha: dish_coxinha_brasileira_1796949513791_default,
	churrasquinho: dish_churrasquinho_espetinho_1796949514421_default
};
var DEFAULT_CAROUSEL_ADS = [
	{
		id: "sushi-btm-app",
		name: "BTMFood",
		subtitle: "Peça sushi, pizza, hambúrguer, churrasco e muito mais direto pelo BTMFood com entrega rápida.",
		image: "builtin:sushi-btm-app",
		alt: "Cliente comprando pelo aplicativo BTMFood com pizza, hambúrguer, churrasco e sushi na tela e barca de sushi na mesa",
		fallbackGradient: "from-[#2a1508] via-[#5c260a] to-[#120b07]",
		objectPosition: "object-[55%_22%]",
		ativo: true,
		isBuiltin: true,
		order: 0
	},
	{
		id: "moqueca-capixaba",
		name: "Moqueca Capixaba",
		subtitle: "Panela de barro fumegante com peixe fresco, camarão, arroz soltinho e pirão.",
		image: "builtin:moqueca-capixaba",
		alt: "Moqueca Capixaba servida em panela de barro com arroz, pirão e limão",
		fallbackGradient: "from-[#3a1608] via-[#6e2a0d] to-[#1a0b05]",
		ativo: true,
		isBuiltin: true,
		order: 1
	},
	{
		id: "torta-capixaba",
		name: "Torta Capixaba",
		subtitle: "Assada na panela de barro, douradinha por cima e recheada com bacalhau, camarão e palmito.",
		image: "builtin:torta-capixaba",
		alt: "Torta Capixaba dourada na panela de barro com ovos, azeitonas e cebola",
		fallbackGradient: "from-[#3b2109] via-[#704010] to-[#1b1006]",
		ativo: true,
		isBuiltin: true,
		order: 2
	},
	{
		id: "pizza",
		name: "Pizza",
		subtitle: "Massa artesanal assada no forno a lenha, borda crocante e queijo derretendo.",
		image: "builtin:pizza",
		alt: "Pizza artesanal assada em forno a lenha com muçarela derretida e manjericão fresco",
		fallbackGradient: "from-[#38100a] via-[#6b1f14] to-[#190907]",
		ativo: true,
		isBuiltin: true,
		order: 3
	},
	{
		id: "acai",
		name: "Açaí",
		subtitle: "Cremoso e bem gelado com morango fresco, banana, granola crocante e leite condensado.",
		image: "builtin:acai",
		alt: "Tigela gelada de açaí cremoso com morangos, banana, granola e leite condensado",
		fallbackGradient: "from-[#280b36] via-[#4c1566] to-[#14071c]",
		ativo: true,
		isBuiltin: true,
		order: 4
	},
	{
		id: "comida-japonesa",
		name: "Comida Japonesa",
		subtitle: "Sashimis frescos de salmão, niguiris maçaricados e combinados preparados na hora.",
		image: "builtin:comida-japonesa",
		alt: "Combinado de comida japonesa com sashimi de salmão, niguiri e uramaki em pedra escura",
		fallbackGradient: "from-[#161920] via-[#2c221d] to-[#0c0d10]",
		ativo: true,
		isBuiltin: true,
		order: 5
	},
	{
		id: "bebidas",
		name: "Bebidas",
		subtitle: "Refrigerantes trincando, sucos naturais, cervejas e drinks entregues bem gelados na sua porta.",
		image: "builtin:bebidas",
		alt: "Bebidas bem geladas com chopp dourado, soda com limão e suco natural de maracujá",
		fallbackGradient: "from-[#2e1c06] via-[#663d0c] to-[#140c03]",
		ativo: true,
		isBuiltin: true,
		order: 6
	},
	{
		id: "coxinha",
		name: "Coxinha",
		subtitle: "Douradinha e super crocante por fora, recheada com frango desfiado cremoso e catupiry quentinho.",
		image: "builtin:coxinha",
		alt: "Coxinhas brasileiras douradas e crocantes com recheio cremoso de frango e catupiry",
		fallbackGradient: "from-[#3b2008] via-[#75410e] to-[#1a0e04]",
		ativo: true,
		isBuiltin: true,
		order: 7
	},
	{
		id: "churrasquinho",
		name: "Churrasquinho",
		subtitle: "Espetinhos na brasa suculentos de carne, frango e queijo coalho com farofa crocante e vinagrete.",
		image: "builtin:churrasquinho",
		alt: "Espetinhos de churrasquinho na brasa com carne, frango, queijo coalho, farofa e vinagrete",
		fallbackGradient: "from-[#331208] via-[#692610] to-[#160804]",
		ativo: true,
		isBuiltin: true,
		order: 8
	}
];
var DEFAULT_FALLBACK_GRADIENT = "from-[#2a1508] via-[#5c260a] to-[#120b07]";
function resolveImageReference(image, imageConfigKey, configMap) {
	const cleanKey = String(imageConfigKey ?? "").trim();
	if (cleanKey) {
		const stored = configMap.get(cleanKey);
		if (stored && stored.trim()) return stored.trim();
	}
	const raw = String(image ?? "").trim();
	if (raw.startsWith("builtin:")) return BUILTIN_CAROUSEL_IMAGES[raw.slice(8).trim()] ?? "";
	return raw;
}
function resolveCarouselAdsFromConfigs(configuracoes) {
	const list = Array.isArray(configuracoes) ? configuracoes : [];
	const configMap = /* @__PURE__ */ new Map();
	for (const cfg of list) if (cfg && typeof cfg.chave === "string") configMap.set(cfg.chave, String(cfg.valor ?? ""));
	const rawJson = configMap.get(CAROUSEL_ADS_CONFIG_KEY);
	let items = DEFAULT_CAROUSEL_ADS;
	if (typeof rawJson === "string" && rawJson.trim().length > 0) try {
		const parsed = JSON.parse(rawJson);
		if (Array.isArray(parsed)) items = parsed.filter((x) => Boolean(x) && typeof x === "object" && typeof x.id === "string" && typeof x.name === "string").map((x, idx) => ({
			id: String(x.id).trim(),
			name: String(x.name).trim(),
			subtitle: String(x.subtitle ?? "").trim(),
			alt: x.alt ? String(x.alt).trim() : void 0,
			image: String(x.image ?? "").trim(),
			imageConfigKey: x.imageConfigKey ? String(x.imageConfigKey).trim() : void 0,
			fallbackGradient: x.fallbackGradient || DEFAULT_FALLBACK_GRADIENT,
			objectPosition: x.objectPosition,
			ativo: x.ativo !== false,
			isBuiltin: Boolean(x.isBuiltin),
			order: typeof x.order === "number" && Number.isFinite(x.order) ? x.order : idx,
			createdAt: x.createdAt
		}));
	} catch {
		items = DEFAULT_CAROUSEL_ADS;
	}
	return [...items].sort((a, b) => a.order - b.order).map((item) => ({
		...item,
		resolvedImage: resolveImageReference(item.image, item.imageConfigKey, configMap),
		resolvedAlt: item.alt || `Publicidade ${item.name} no BTMFood`,
		resolvedGradient: item.fallbackGradient || DEFAULT_FALLBACK_GRADIENT
	}));
}
function toFoodCarouselSlides(ads) {
	return ads.filter((ad) => ad.ativo).map((ad) => ({
		id: ad.id,
		name: ad.name,
		subtitle: ad.subtitle,
		image: ad.resolvedImage,
		alt: ad.resolvedAlt,
		fallbackGradient: ad.resolvedGradient,
		objectPosition: ad.objectPosition
	}));
}
function getDefaultCarouselSlides() {
	return toFoodCarouselSlides(resolveCarouselAdsFromConfigs(null));
}
function resolveActiveCarouselSlides(configuracoes) {
	return toFoodCarouselSlides(resolveCarouselAdsFromConfigs(configuracoes));
}
function saveCarouselAdsCache(slides) {
	if (typeof window === "undefined") return;
	try {
		const serialized = JSON.stringify(slides);
		if (serialized.length <= 18e5) window.localStorage.setItem(CAROUSEL_CACHE_STORAGE_KEY, serialized);
		window.dispatchEvent(new CustomEvent(CAROUSEL_ADS_UPDATED_EVENT, { detail: slides }));
	} catch {}
}
function readCarouselAdsCache() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(CAROUSEL_CACHE_STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return null;
		return parsed.filter((s) => Boolean(s) && typeof s === "object" && typeof s.id === "string" && typeof s.name === "string").map((s) => ({
			id: s.id,
			name: s.name,
			subtitle: String(s.subtitle ?? ""),
			image: String(s.image ?? ""),
			alt: String(s.alt || `Publicidade ${s.name} no BTMFood`),
			fallbackGradient: s.fallbackGradient || DEFAULT_FALLBACK_GRADIENT,
			objectPosition: s.objectPosition
		}));
	} catch {
		return null;
	}
}
/**
* Busca a lista de publicidades diretamente do Firestore (somente se autenticado ou se leitura pública for permitida).
* Retorna `null` caso não exista configuração personalizada salva ou sem permissão.
*/
async function loadCarouselAdsFromFirestoreOnce() {
	if (!auth.currentUser) return null;
	try {
		const listSnap = await getDoc(doc(db, "configuracoes", CAROUSEL_ADS_CONFIG_KEY));
		if (!listSnap.exists()) return null;
		const rawValor = String(listSnap.data()?.valor ?? "").trim();
		if (!rawValor) return null;
		const configs = [{
			id: 1,
			chave: CAROUSEL_ADS_CONFIG_KEY,
			valor: rawValor,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		}];
		try {
			const parsed = JSON.parse(rawValor);
			if (Array.isArray(parsed)) {
				const imgKeys = [];
				for (const item of parsed) if (item && typeof item === "object" && item.ativo !== false && typeof item.imageConfigKey === "string" && item.imageConfigKey.trim().startsWith("carrossel_img_")) imgKeys.push(item.imageConfigKey.trim());
				if (imgKeys.length > 0) (await Promise.allSettled(imgKeys.map((k) => getDoc(doc(db, "configuracoes", k))))).forEach((res, idx) => {
					if (res.status === "fulfilled" && res.value.exists()) configs.push({
						id: idx + 2,
						chave: imgKeys[idx],
						valor: String(res.value.data()?.valor ?? ""),
						updatedAt: (/* @__PURE__ */ new Date()).toISOString()
					});
				});
			}
		} catch {}
		const slides = resolveActiveCarouselSlides(configs);
		saveCarouselAdsCache(slides);
		return slides;
	} catch {
		return null;
	}
}
/**
* Comprime uma imagem escolhida pelo ADM (galeria ou câmera) para JPEG 16:9-friendly (<= 1280px, ~70-150KB)
* garantindo carregamento instantâneo no celular e armazenamento seguro em documento individual no Firestore.
*/
function compressCarouselImageFile(file) {
	return new Promise((resolve, reject) => {
		if (!file.type.startsWith("image/")) {
			reject(/* @__PURE__ */ new Error("Selecione um arquivo de imagem válido (JPG, PNG ou WEBP)."));
			return;
		}
		const reader = new FileReader();
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Não foi possível ler a imagem selecionada."));
		reader.onload = () => {
			const src = typeof reader.result === "string" ? reader.result : "";
			if (!src) {
				reject(/* @__PURE__ */ new Error("Falha ao carregar os dados da imagem."));
				return;
			}
			const img = new Image();
			img.onerror = () => reject(/* @__PURE__ */ new Error("Não foi possível decodificar a imagem."));
			img.onload = () => {
				const maxWidth = 1280;
				const maxHeight = 760;
				let width = img.naturalWidth || img.width;
				let height = img.naturalHeight || img.height;
				if (width > maxWidth) {
					height = Math.round(height * maxWidth / width);
					width = maxWidth;
				}
				if (height > maxHeight) {
					width = Math.round(width * maxHeight / height);
					height = maxHeight;
				}
				const canvas = document.createElement("canvas");
				canvas.width = Math.max(1, width);
				canvas.height = Math.max(1, height);
				const ctx = canvas.getContext("2d");
				if (!ctx) {
					reject(/* @__PURE__ */ new Error("Seu navegador não suporta compressão de imagem."));
					return;
				}
				ctx.fillStyle = "#120b07";
				ctx.fillRect(0, 0, canvas.width, canvas.height);
				ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
				let dataUrl = canvas.toDataURL("image/jpeg", .8);
				if (dataUrl.length > 35e4) dataUrl = canvas.toDataURL("image/jpeg", .65);
				if (dataUrl.length > 55e4) dataUrl = canvas.toDataURL("image/jpeg", .5);
				resolve(dataUrl);
			};
			img.src = src;
		};
		reader.readAsDataURL(file);
	});
}
// src/components/ClientFoodCarousel.tsx
var CLIENT_FOOD_SLIDES = getDefaultCarouselSlides();
var AUTOPLAY_MS = 3500;
var ClientFoodCarousel = ({ variant, bottomSlot, configuracoes, slides: explicitSlides }) => {
	const [remoteSlides, setRemoteSlides] = (0, import_react.useState)(() => readCarouselAdsCache());
	const [activeIndex, setActiveIndex] = (0, import_react.useState)(0);
	const [failedImages, setFailedImages] = (0, import_react.useState)({});
	const touchStartXRef = (0, import_react.useRef)(null);
	const timerRef = (0, import_react.useRef)(null);
	const hasSavedConfigInProps = (0, import_react.useMemo)(() => {
		if (!Array.isArray(configuracoes)) return false;
		return configuracoes.some((c) => c.chave === CAROUSEL_ADS_CONFIG_KEY);
	}, [configuracoes]);
	const slidesFromConfigs = (0, import_react.useMemo)(() => {
		if (!hasSavedConfigInProps) return null;
		return resolveActiveCarouselSlides(configuracoes);
	}, [configuracoes, hasSavedConfigInProps]);
	(0, import_react.useEffect)(() => {
		if (slidesFromConfigs !== null) {
			saveCarouselAdsCache(slidesFromConfigs);
			setRemoteSlides(slidesFromConfigs);
		}
	}, [slidesFromConfigs]);
	(0, import_react.useEffect)(() => {
		if (explicitSlides || hasSavedConfigInProps) return;
		let active = true;
		loadCarouselAdsFromFirestoreOnce().then((loaded) => {
			if (active && loaded !== null) setRemoteSlides(loaded);
		});
		return () => {
			active = false;
		};
	}, [explicitSlides, hasSavedConfigInProps]);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const handleUpdated = (ev) => {
			const custom = ev;
			if (Array.isArray(custom.detail)) setRemoteSlides(custom.detail);
			else {
				const cached = readCarouselAdsCache();
				if (cached) setRemoteSlides(cached);
			}
		};
		window.addEventListener(CAROUSEL_ADS_UPDATED_EVENT, handleUpdated);
		return () => {
			window.removeEventListener(CAROUSEL_ADS_UPDATED_EVENT, handleUpdated);
		};
	}, []);
	const slides = (0, import_react.useMemo)(() => {
		if (explicitSlides) return explicitSlides;
		if (slidesFromConfigs !== null) return slidesFromConfigs;
		if (remoteSlides !== null) return remoteSlides;
		return CLIENT_FOOD_SLIDES;
	}, [
		explicitSlides,
		slidesFromConfigs,
		remoteSlides
	]);
	const total = slides.length;
	(0, import_react.useEffect)(() => {
		if (total === 0) setActiveIndex(0);
		else if (activeIndex >= total) setActiveIndex(0);
	}, [total, activeIndex]);
	const scheduleNext = (0, import_react.useCallback)(() => {
		if (timerRef.current !== null) {
			window.clearInterval(timerRef.current);
			timerRef.current = null;
		}
		if (total <= 1) return;
		timerRef.current = window.setInterval(() => {
			setActiveIndex((prev) => (prev + 1) % total);
		}, AUTOPLAY_MS);
	}, [total]);
	(0, import_react.useEffect)(() => {
		scheduleNext();
		return () => {
			if (timerRef.current !== null) window.clearInterval(timerRef.current);
		};
	}, [scheduleNext]);
	const goTo = (0, import_react.useCallback)((index) => {
		if (total <= 0) return;
		setActiveIndex((index % total + total) % total);
		scheduleNext();
	}, [total, scheduleNext]);
	const handleNext = (0, import_react.useCallback)(() => {
		goTo(activeIndex + 1);
	}, [activeIndex, goTo]);
	const handlePrev = (0, import_react.useCallback)(() => {
		goTo(activeIndex - 1);
	}, [activeIndex, goTo]);
	const handleTouchStart = (e) => {
		touchStartXRef.current = e.touches[0]?.clientX ?? null;
	};
	const handleTouchEnd = (e) => {
		if (touchStartXRef.current === null) return;
		const delta = (e.changedTouches[0]?.clientX ?? touchStartXRef.current) - touchStartXRef.current;
		touchStartXRef.current = null;
		if (Math.abs(delta) >= 42) {
			if (delta < 0) handleNext();
			else handlePrev();
		}
	};
	if (total === 0) return bottomSlot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-full",
		children: bottomSlot
	}) : null;
	const safeIndex = activeIndex < total ? activeIndex : 0;
	const activeSlide = slides[safeIndex];
	const isFullscreen = variant === "fullscreen-prelogin";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: isFullscreen ? "w-full" : "w-full space-y-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"aria-roledescription": "carousel",
			"aria-label": "Publicidades e pratos em destaque no BTM Food",
			onTouchStart: handleTouchStart,
			onTouchEnd: handleTouchEnd,
			className: isFullscreen ? "relative w-full min-h-[calc(100dvh-56px)] overflow-hidden bg-neutral-950 select-none flex flex-col justify-end" : "relative w-full h-[60vh] min-h-[420px] sm:min-h-[480px] max-h-[660px] rounded-3xl overflow-hidden bg-neutral-950 shadow-xl select-none flex flex-col justify-end",
			children: [
				slides.map((slide, idx) => {
					const isActive = idx === safeIndex;
					const imgFailed = !slide.image || Boolean(failedImages[slide.id]);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": !isActive,
						className: `absolute inset-0 transition-opacity duration-700 ease-out ${isActive ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `w-full h-full bg-gradient-to-br ${slide.fallbackGradient} relative overflow-hidden`,
							children: !imgFailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: slide.image,
								alt: slide.alt,
								referrerPolicy: "no-referrer",
								loading: isActive || idx === (safeIndex + 1) % total ? "eager" : "lazy",
								decoding: "async",
								onError: () => setFailedImages((prev) => ({
									...prev,
									[slide.id]: true
								})),
								className: `w-full h-full object-cover ${slide.objectPosition ?? "object-center"} transition-transform duration-[3600ms] ease-out motion-reduce:transition-none ${isActive ? "scale-[1.06]" : "scale-100"}`
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full h-full flex flex-col items-center justify-center text-white/40 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UtensilsCrossed, { className: "w-12 h-12" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-lg font-semibold text-white/60",
									children: slide.name
								})]
							})
						})
					}, slide.id);
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/90 via-black/35 to-black/25"
				}),
				isFullscreen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"aria-label": "Disponível na Play Store",
					className: "absolute top-4 right-4 sm:top-6 sm:right-6 z-[4] inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-black/75 backdrop-blur-md border border-white/25 shadow-lg shadow-black/40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 24 24",
						"aria-hidden": "true",
						className: "w-6 h-6 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M3.609 1.814L13.792 12 3.61 22.186a1.73 1.73 0 0 1-.61-1.325V3.14c0-.515.23-.99.609-1.326z",
								fill: "#00D2FF"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M17.206 8.586L13.792 12l3.414 3.414 3.854-2.201c.78-.445.78-1.981 0-2.426l-3.854-2.201z",
								fill: "#FFC900"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M3.609 22.186L13.792 12l3.414 3.414-12.14 6.935c-.553.316-1.08.165-1.457-.163z",
								fill: "#FF3A44"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M3.609 1.814c.377-.328.904-.479 1.457-.163l12.14 6.935L13.792 12 3.609 1.814z",
								fill: "#00F076"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col text-left leading-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-white/80",
							children: "Disponível na"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-0.5 font-display text-xs sm:text-sm font-extrabold tracking-tight text-white",
							children: "Play Store"
						})]
					})]
				}),
				total > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: handlePrev,
					"aria-label": "Ver publicidade anterior",
					className: "absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-[4] w-11 h-11 rounded-full bg-black/40 hover:bg-black/65 text-white backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-5 h-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: handleNext,
					"aria-label": "Ver próxima publicidade",
					className: "absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-[4] w-11 h-11 rounded-full bg-black/40 hover:bg-black/65 text-white backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5" })
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `relative z-[3] w-full ${isFullscreen ? "max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-8 sm:pb-12 pt-24" : "px-5 sm:px-8 pb-6 sm:pb-8 pt-20"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: isFullscreen ? "flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6" : "space-y-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-2xl space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs sm:text-sm font-medium tracking-wide text-white/80",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "BTM Food" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "mx-2 text-white/45",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sabores da sua região na sua mesa" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: `font-display font-extrabold tracking-tight text-white [text-wrap:balance] leading-[1.06] drop-shadow-sm ${isFullscreen ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl lg:text-5xl"}`,
									children: activeSlide.name
								}, activeSlide.id),
								activeSlide.subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm sm:text-base text-white/90 leading-relaxed max-w-xl font-normal",
									children: activeSlide.subtitle
								})
							]
						})
					}), total > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-7 sm:mt-8 flex items-stretch gap-1.5 sm:gap-2.5",
						role: "tablist",
						"aria-label": "Selecionar publicidade do carrossel",
						children: slides.map((slide, idx) => {
							const isActive = idx === safeIndex;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "tab",
								"aria-selected": isActive,
								"aria-label": `Mostrar ${slide.name}`,
								onClick: () => goTo(idx),
								className: "group flex-1 min-w-0 text-left py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1 w-full rounded-full bg-white/25 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-full rounded-full transition-all ${isActive ? "bg-[#FF6A00] btm-carousel-progress" : idx < safeIndex ? "bg-white/75 w-full" : "bg-transparent w-0"}` }, isActive ? `${slide.id}-active-${safeIndex}` : slide.id)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `mt-2 hidden md:block text-[11px] font-semibold truncate transition-colors ${isActive ? "text-white" : "text-white/60 group-hover:text-white/85"}`,
									children: slide.name
								})]
							}, slide.id);
						})
					})]
				})
			]
		}), bottomSlot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-5",
			children: bottomSlot
		})]
	});
};
// src/lib/support-triage.ts
var SUPPORT_CATEGORY_LABELS = {
	PEDIDO: "Pedido",
	PAGAMENTO_REEMBOLSO: "Pagamento / Estorno",
	ENTREGA_ROTA: "Entrega / Rota",
	CADASTRO_CONTA: "Cadastro / Conta",
	REPASSE_FINANCEIRO: "Repasse / Saldo",
	APP_MAPA_TECNICO: "App / Mapa / GPS",
	OUTRO: "Outros"
};
var SUPPORT_PRIORITY_LABELS = {
	URGENTE: "Urgente",
	ALTA: "Alta",
	MEDIA: "Média",
	BAIXA: "Baixa"
};
var SUPPORT_PRIORITY_RANK = {
	URGENTE: 0,
	ALTA: 1,
	MEDIA: 2,
	BAIXA: 3
};
function getQuickTopicsForOrigin(origem) {
	if (origem === "ENTREGADOR") return [
		{
			id: "ent-entrega",
			categoria: "ENTREGA_ROTA",
			label: "Problema na entrega / GPS",
			prompt: "Estou com uma dúvida ou problema na entrega, chegada na loja/cliente ou GPS."
		},
		{
			id: "ent-ganhos",
			categoria: "REPASSE_FINANCEIRO",
			label: "Ganhos, repasse ou rota múltipla",
			prompt: "Quero entender meus ganhos, saldo a receber, repasse ou regra de rota múltipla."
		},
		{
			id: "ent-mapa",
			categoria: "APP_MAPA_TECNICO",
			label: "Mapa 3D / Mapa Offline",
			prompt: "Preciso de ajuda com o Mapa 3D interno, tema claro/escuro ou baixar mapa offline da minha região."
		},
		{
			id: "ent-conta",
			categoria: "CADASTRO_CONTA",
			label: "Cadastro, veículo ou conta em reserva",
			prompt: "Preciso de ajuda com meu cadastro, troca de veículo, verificação facial ou status da conta."
		},
		{
			id: "ent-outro",
			categoria: "OUTRO",
			label: "Outro assunto",
			prompt: "Tenho outra dúvida sobre o aplicativo do entregador."
		}
	];
	if (origem === "LOJA") return [
		{
			id: "loja-pedido",
			categoria: "PEDIDO",
			label: "Pedido, preparo ou cancelamento",
			prompt: "Preciso de ajuda com um pedido, tempo de preparo, devolução ou cancelamento."
		},
		{
			id: "loja-entregador",
			categoria: "ENTREGA_ROTA",
			label: "Entregador / Retirada na loja",
			prompt: "Tenho uma dúvida ou problema relacionado à retirada do pedido pelo entregador."
		},
		{
			id: "loja-cardapio",
			categoria: "APP_MAPA_TECNICO",
			label: "Cardápio, horários ou abrir loja",
			prompt: "Preciso de ajuda para editar cardápio, preços, horários, pino no mapa ou abrir/fechar minha loja."
		},
		{
			id: "loja-repasse",
			categoria: "REPASSE_FINANCEIRO",
			label: "Repasses e financeiro da loja",
			prompt: "Quero tirar dúvidas sobre vendas, saldo da loja, taxas ou repasses financeiros."
		},
		{
			id: "loja-outro",
			categoria: "OUTRO",
			label: "Outro assunto",
			prompt: "Tenho outra solicitação sobre o painel da minha loja."
		}
	];
	return [
		{
			id: "cli-pedido",
			categoria: "PEDIDO",
			label: "Acompanhar ou atraso no pedido",
			prompt: "Quero saber o andamento do meu pedido ou resolver um atraso na entrega."
		},
		{
			id: "cli-pagamento",
			categoria: "PAGAMENTO_REEMBOLSO",
			label: "Pagamento, PIX, cartão ou estorno",
			prompt: "Tenho uma dúvida ou problema com pagamento (PIX, cartão, dinheiro), crédito ou estorno."
		},
		{
			id: "cli-item",
			categoria: "ENTREGA_ROTA",
			label: "Item errado, faltando ou código",
			prompt: "Tive um problema com item errado, faltando, entrega ou código de recebimento."
		},
		{
			id: "cli-conta",
			categoria: "CADASTRO_CONTA",
			label: "Conta, endereço ou cupom",
			prompt: "Preciso de ajuda com minha conta, endereço de entrega, cupom ou carteira BTMFood."
		},
		{
			id: "cli-outro",
			categoria: "OUTRO",
			label: "Outro assunto",
			prompt: "Preciso de ajuda com outro assunto no BTMFood."
		}
	];
}
function buildOrganizedTicketPayload(params) {
	const catLabel = SUPPORT_CATEGORY_LABELS[params.categoria] || "Suporte";
	const prioTag = params.resolvedByRobot ? "RESOLVIDO ROBÔ" : params.prioridade;
	const pedidoSuffix = params.pedidoRelacionado?.trim() ? ` (${params.pedidoRelacionado.trim()})` : "";
	const resumoCurto = (params.resumoOrganizado || "Solicitação de suporte").replace(/\s+/g, " ").trim();
	const assunto = `[${prioTag} · ${catLabel}] ${resumoCurto}${pedidoSuffix}`.slice(0, 155);
	const transcriptLines = params.history.slice(-14).map((t) => `${t.role === "user" ? "Usuário" : "Robô BTMFood"}: ${t.text.trim()}`).join("\n");
	const lines = [
		`[TRIAGEM ROBÔ BTMFOOD]`,
		`Categoria: ${catLabel} (${params.categoria})`,
		`Prioridade: ${params.prioridade}`
	];
	if (params.pedidoRelacionado?.trim()) lines.push(`Pedido relacionado: ${params.pedidoRelacionado.trim()}`);
	lines.push(`Resumo: ${resumoCurto}`);
	if (params.motivoEscalonamento?.trim() && !params.resolvedByRobot) lines.push(`Motivo para humano: ${params.motivoEscalonamento.trim()}`);
	if (transcriptLines) lines.push("", "--- Histórico com o Robô ---", transcriptLines);
	const mensagem = lines.join("\n").slice(0, 1950);
	if (params.resolvedByRobot) return {
		origem: params.origem,
		remetenteNome: params.remetenteNome.trim() || "Usuário BTMFood",
		assunto,
		mensagem,
		status: "RESOLVIDO",
		respostaAdm: `Atendimento concluído automaticamente pelo Robô BTMFood (${catLabel}).`
	};
	return {
		origem: params.origem,
		remetenteNome: params.remetenteNome.trim() || "Usuário BTMFood",
		assunto,
		mensagem,
		status: "ABERTO"
	};
}
function parseSupportTicketMeta(assunto, mensagem) {
	const rawAssunto = String(assunto ?? "").trim();
	const rawMsg = String(mensagem ?? "").trim();
	let priority = null;
	let category = null;
	let categoryLabel = null;
	let resolvedByRobot = false;
	let cleanAssunto = rawAssunto;
	const subjectMatch = rawAssunto.match(/^\[(URGENTE|ALTA|MEDIA|BAIXA|RESOLVIDO ROBÔ)\s*·\s*([^\]]+)\]\s*(.*)$/i);
	if (subjectMatch) {
		const tag = subjectMatch[1].toUpperCase();
		if (tag === "RESOLVIDO ROBÔ") {
			resolvedByRobot = true;
			priority = "BAIXA";
		} else if (tag === "URGENTE" || tag === "ALTA" || tag === "MEDIA" || tag === "BAIXA") priority = tag;
		categoryLabel = subjectMatch[2].trim();
		cleanAssunto = subjectMatch[3].trim() || rawAssunto;
	}
	if (!rawMsg.startsWith("[TRIAGEM ROBÔ BTMFOOD]")) return {
		priority,
		category,
		categoryLabel,
		resolvedByRobot,
		cleanAssunto,
		summary: null,
		escalationReason: null,
		relatedOrder: null,
		transcript: null,
		plainMessage: rawMsg
	};
	const [headerBlock, transcriptBlock] = rawMsg.split("\n--- Histórico com o Robô ---\n");
	const headerLines = headerBlock.split("\n");
	let summary = null;
	let escalationReason = null;
	let relatedOrder = null;
	for (const line of headerLines) {
		const catLine = line.match(/^Categoria:\s*(.+?)\s*\(([A-Z_]+)\)$/);
		if (catLine) {
			categoryLabel = catLine[1].trim();
			const code = catLine[2].trim();
			if (code in SUPPORT_CATEGORY_LABELS) category = code;
			continue;
		}
		const prioLine = line.match(/^Prioridade:\s*(URGENTE|ALTA|MEDIA|BAIXA)$/i);
		if (prioLine && !priority) {
			priority = prioLine[1].toUpperCase();
			continue;
		}
		const orderLine = line.match(/^Pedido relacionado:\s*(.+)$/);
		if (orderLine) {
			relatedOrder = orderLine[1].trim();
			continue;
		}
		const sumLine = line.match(/^Resumo:\s*(.+)$/);
		if (sumLine) {
			summary = sumLine[1].trim();
			continue;
		}
		const escLine = line.match(/^Motivo para humano:\s*(.+)$/);
		if (escLine) escalationReason = escLine[1].trim();
	}
	return {
		priority,
		category,
		categoryLabel,
		resolvedByRobot,
		cleanAssunto,
		summary,
		escalationReason,
		relatedOrder,
		transcript: transcriptBlock ? transcriptBlock.trim() : null,
		plainMessage: summary || rawMsg
	};
}
// src/components/PortalChrome.tsx
var DAY_MS = 864e5;
function formatShortDayMonth(date) {
	return `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}`;
}
function formatShortTime(date) {
	return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}
function isSameLocalDay(a, b) {
	return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
function parseEndOfDateString(raw) {
	const trimmed = raw.trim();
	if (!trimmed) return null;
	if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
		const [y, m, d] = trimmed.split("-").map(Number);
		return new Date(y, m - 1, d, 23, 59, 59, 999).getTime();
	}
	const ts = new Date(trimmed).getTime();
	return Number.isFinite(ts) ? ts : null;
}
function parseDdMmFromText(text, refDate) {
	const m = text.match(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/);
	if (!m) return null;
	const day = Number(m[1]);
	const month = Number(m[2]);
	if (day < 1 || day > 31 || month < 1 || month > 12) return null;
	let year = refDate.getFullYear();
	if (m[3]) {
		const parsedYear = Number(m[3]);
		year = parsedYear < 100 ? 2e3 + parsedYear : parsedYear;
	}
	const d = new Date(year, month - 1, day, 23, 59, 59, 999);
	return Number.isFinite(d.getTime()) ? d.getTime() : null;
}
function getNotificationExpiryInfo(n, cupons, nowMs) {
	const createdDate = new Date(n.createdAt);
	const createdMs = Number.isFinite(createdDate.getTime()) ? createdDate.getTime() : nowMs;
	const nowDate = new Date(nowMs);
	const text = `${n.titulo || ""} ${n.mensagem || ""}`;
	const lower = text.toLowerCase();
	const isCoupon = /\bcupom\b|cupons/.test(lower);
	const isPromo = /promo[çc][aã]o|promo[çc][õo]es|\boferta\b/.test(lower);
	const explicitExpiryMs = n.expiresAt ? new Date(n.expiresAt).getTime() : null;
	if (isCoupon) {
		let couponExpiryMs = null;
		const upperText = text.toUpperCase();
		const matchedCupom = cupons.find((c) => c.codigo && upperText.includes(c.codigo.toUpperCase()));
		if (matchedCupom?.validadeAte) couponExpiryMs = parseEndOfDateString(matchedCupom.validadeAte);
		if (!couponExpiryMs && explicitExpiryMs && Number.isFinite(explicitExpiryMs)) couponExpiryMs = explicitExpiryMs;
		if (!couponExpiryMs) couponExpiryMs = parseDdMmFromText(text, createdDate);
		if (!couponExpiryMs) {
			if (/\bhoje\b/.test(lower)) {
				const endToday = new Date(createdMs);
				endToday.setHours(23, 59, 59, 999);
				couponExpiryMs = endToday.getTime();
			} else couponExpiryMs = createdMs + 5 * DAY_MS;
		}
		if (couponExpiryMs <= nowMs) return {
			expired: true,
			caption: "",
			kind: "CUPOM"
		};
		const expDate = new Date(couponExpiryMs);
		if (isSameLocalDay(expDate, nowDate)) return {
			expired: false,
			caption: `Cupom válido até hoje ${formatShortTime(expDate)} - Apaga quando vencer`,
			kind: "CUPOM"
		};
		return {
			expired: false,
			caption: `Cupom válido até ${formatShortDayMonth(expDate)} - Apaga quando vencer`,
			kind: "CUPOM"
		};
	}
	if (isPromo) {
		let promoExpiryMs;
		if (explicitExpiryMs && Number.isFinite(explicitExpiryMs)) promoExpiryMs = explicitExpiryMs;
		else {
			const endOfCreatedDay = new Date(createdMs);
			endOfCreatedDay.setHours(23, 59, 59, 999);
			promoExpiryMs = endOfCreatedDay.getTime();
		}
		if (promoExpiryMs <= nowMs) return {
			expired: true,
			caption: "",
			kind: "PROMO"
		};
		const expDate = new Date(promoExpiryMs);
		if (isSameLocalDay(expDate, nowDate)) return {
			expired: false,
			caption: `Promoção válida até hoje ${formatShortTime(expDate)} - Apaga quando acabar`,
			kind: "PROMO"
		};
		return {
			expired: false,
			caption: `Promoção válida até ${formatShortDayMonth(expDate)} ${formatShortTime(expDate)} - Apaga quando acabar`,
			kind: "PROMO"
		};
	}
	const fiveDaysMs = createdMs + 5 * DAY_MS;
	const normalExpiryMs = explicitExpiryMs && Number.isFinite(explicitExpiryMs) ? Math.min(explicitExpiryMs, fiveDaysMs) : fiveDaysMs;
	if (normalExpiryMs <= nowMs) return {
		expired: true,
		caption: "",
		kind: "NORMAL"
	};
	const daysLeft = Math.max(1, Math.min(5, Math.ceil((normalExpiryMs - nowMs) / DAY_MS)));
	return {
		expired: false,
		caption: daysLeft === 1 ? "Apaga em 1 dia" : `Apaga em ${daysLeft} dias`,
		kind: "NORMAL"
	};
}
function getDismissedStorageKey(portal, targetId) {
	return `btm_dismissed_notifications_v1_${portal}_${targetId ?? "all"}`;
}
function readDismissedNotificationIds(portal, targetId) {
	try {
		const raw = window.localStorage.getItem(getDismissedStorageKey(portal, targetId));
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.map(Number).filter((x) => Number.isInteger(x) && x > 0) : [];
	} catch {
		return [];
	}
}
function writeDismissedNotificationIds(portal, targetId, ids) {
	try {
		window.localStorage.setItem(getDismissedStorageKey(portal, targetId), JSON.stringify(Array.from(new Set(ids)).slice(-300)));
	} catch {}
}
var GfoodBellAndMenu = ({ portal, targetId, notificacoes, cupons = [], admSupportCount = 0, onMarkNotificationsRead, onDeleteNotification, onDeleteAllNotifications, onOpenOrder, onSelectMenuAction }) => {
	const [bellOpen, setBellOpen] = (0, import_react.useState)(false);
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const [dismissedIds, setDismissedIds] = (0, import_react.useState)(() => readDismissedNotificationIds(portal, targetId));
	const [confirmDeleteId, setConfirmDeleteId] = (0, import_react.useState)(null);
	const [confirmDeleteAll, setConfirmDeleteAll] = (0, import_react.useState)(false);
	const [deletingBusy, setDeletingBusy] = (0, import_react.useState)(false);
	const containerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setDismissedIds(readDismissedNotificationIds(portal, targetId));
	}, [portal, targetId]);
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setNowMs(Date.now()), 6e4);
		return () => window.clearInterval(id);
	}, []);
	const dismissedSet = (0, import_react.useMemo)(() => new Set(dismissedIds), [dismissedIds]);
	const visibleNotificationItems = (0, import_react.useMemo)(() => {
		return notificacoes.filter((n) => {
			if (n.portal !== "ALL" && n.portal !== portal) return false;
			if (n.targetId && targetId && n.targetId !== targetId) return false;
			if (dismissedSet.has(n.id)) return false;
			return true;
		}).map((n) => ({
			n,
			expiry: getNotificationExpiryInfo(n, cupons, nowMs)
		})).filter((entry) => !entry.expiry.expired).slice(0, 30);
	}, [
		notificacoes,
		portal,
		targetId,
		dismissedSet,
		cupons,
		nowMs
	]);
	const unreadCount = (0, import_react.useMemo)(() => visibleNotificationItems.filter((entry) => !entry.n.lida).length, [visibleNotificationItems]);
	const handleConfirmDeleteSingle = async (id) => {
		setDeletingBusy(true);
		try {
			const next = [...dismissedIds, id];
			setDismissedIds(next);
			writeDismissedNotificationIds(portal, targetId, next);
			setConfirmDeleteId(null);
			if (onDeleteNotification) await onDeleteNotification(id);
		} finally {
			setDeletingBusy(false);
		}
	};
	const handleConfirmDeleteAll = async () => {
		setDeletingBusy(true);
		try {
			const allIds = visibleNotificationItems.map((entry) => entry.n.id);
			const next = [...dismissedIds, ...allIds];
			setDismissedIds(next);
			writeDismissedNotificationIds(portal, targetId, next);
			setConfirmDeleteAll(false);
			setConfirmDeleteId(null);
			if (onDeleteAllNotifications) await onDeleteAllNotifications();
		} finally {
			setDeletingBusy(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (!bellOpen && !menuOpen) return;
		const handleOutside = (ev) => {
			if (containerRef.current && !containerRef.current.contains(ev.target)) {
				setBellOpen(false);
				setMenuOpen(false);
				setConfirmDeleteId(null);
				setConfirmDeleteAll(false);
			}
		};
		const handleKeyDown = (ev) => {
			if (ev.key === "Escape") {
				setBellOpen(false);
				setMenuOpen(false);
				setConfirmDeleteId(null);
				setConfirmDeleteAll(false);
			}
		};
		const handlePopState = () => {
			setBellOpen(false);
			setMenuOpen(false);
		};
		document.addEventListener("mousedown", handleOutside);
		document.addEventListener("touchstart", handleOutside);
		document.addEventListener("keydown", handleKeyDown);
		window.addEventListener("popstate", handlePopState);
		return () => {
			document.removeEventListener("mousedown", handleOutside);
			document.removeEventListener("touchstart", handleOutside);
			document.removeEventListener("keydown", handleKeyDown);
			window.removeEventListener("popstate", handlePopState);
		};
	}, [bellOpen, menuOpen]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: containerRef,
		className: "relative flex items-center gap-1.5 shrink-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"aria-label": "Notificações do app",
				title: "Notificações",
				onClick: () => {
					setMenuOpen(false);
					setNowMs(Date.now());
					setConfirmDeleteId(null);
					setConfirmDeleteAll(false);
					setBellOpen((prev) => !prev);
				},
				className: "relative w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-5 h-5" }), unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute -top-1 -right-1 min-w-[19px] h-[19px] px-1 rounded-full bg-red-600 text-white border border-white text-[10px] font-black font-mono-num flex items-center justify-center shadow-sm",
					children: unreadCount > 99 ? "99+" : unreadCount
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": "Menu do usuário",
				title: "Menu",
				onClick: () => {
					setBellOpen(false);
					setMenuOpen((prev) => !prev);
				},
				className: "w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, { className: "w-5 h-5" })
			}),
			bellOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed left-3 right-3 top-16 sm:absolute sm:left-auto sm:right-0 sm:top-12 sm:w-96 max-w-[calc(100vw-1.5rem)] bg-white text-neutral-800 rounded-2xl border border-[#FFD6BA] shadow-2xl overflow-hidden z-50",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-3.5 py-3 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-extrabold tracking-wide",
								children: [
									"Notificações (",
									visibleNotificationItems.length,
									")"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: async () => {
									await onMarkNotificationsRead();
								},
								className: "text-[11px] font-bold bg-white/20 hover:bg-white/30 px-2 py-1 rounded-lg inline-flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "w-3.5 h-3.5" }), "Marcar lidas"]
							}), visibleNotificationItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setConfirmDeleteId(null);
									setConfirmDeleteAll(true);
								},
								className: "text-[11px] font-extrabold bg-white text-[#FF6A00] hover:bg-[#FFF0E6] px-2.5 py-1 rounded-lg inline-flex items-center gap-1 cursor-pointer shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" }), "Apagar todas"]
							})]
						})]
					}),
					confirmDeleteAll && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-red-50 border-b border-red-200 px-3.5 py-3 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-extrabold text-red-700",
							children: "Apagar todas as notificações?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: deletingBusy,
								onClick: () => void handleConfirmDeleteAll(),
								className: "h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
								children: "SIM"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: deletingBusy,
								onClick: () => setConfirmDeleteAll(false),
								className: "h-8 px-3 rounded-lg bg-white border border-neutral-300 text-neutral-700 hover:bg-neutral-50 text-xs font-bold cursor-pointer",
								children: "NÃO"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-h-80 overflow-y-auto divide-y divide-[#FFE5D4]",
						children: visibleNotificationItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-6 text-center text-xs text-neutral-500",
							children: "Nenhuma notificação no momento."
						}) : visibleNotificationItems.map(({ n, expiry }) => {
							const orderMatch = portal === "CLIENTE" ? `${n.titulo} ${n.mensagem}`.match(/#(\d+)/) : null;
							const linkedOrderId = orderMatch ? Number(orderMatch[1]) : null;
							const canOpenOrder = Boolean(linkedOrderId && linkedOrderId > 0 && onOpenOrder);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `p-3.5 space-y-1.5 ${n.lida ? "bg-white" : "bg-[#FFF6EE]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => {
											if (canOpenOrder && linkedOrderId && onOpenOrder) {
												setBellOpen(false);
												onOpenOrder(linkedOrderId);
											}
										},
										className: `min-w-0 flex-1 space-y-1 ${canOpenOrder ? "cursor-pointer group" : ""}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-x-2 gap-y-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-extrabold text-[#FF6A00] leading-snug group-hover:underline",
													children: n.titulo
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] text-neutral-400 font-mono-num shrink-0",
													children: formatDateTime(n.createdAt)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-neutral-700 leading-relaxed break-words",
												children: n.mensagem
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-2 pt-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `text-[11px] font-bold ${expiry.kind === "PROMO" ? "text-[#FF6A00]" : expiry.kind === "CUPOM" ? "text-emerald-700" : "text-neutral-500"}`,
													children: expiry.caption
												}), canOpenOrder && linkedOrderId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] font-extrabold text-[#FF6A00]",
													children: [
														"Abrir pedido #",
														linkedOrderId,
														" →"
													]
												})]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": "Apagar notificação",
										title: "Apagar notificação",
										onClick: () => {
											setConfirmDeleteAll(false);
											setConfirmDeleteId(n.id);
										},
										className: "w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 flex items-center justify-center shrink-0 cursor-pointer transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4 stroke-[2.5]" })
									})]
								}), confirmDeleteId === n.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 bg-red-50 border border-red-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-extrabold text-red-700",
										children: "Apagar essa notificação?"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: deletingBusy,
											onClick: () => void handleConfirmDeleteSingle(n.id),
											className: "h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
											children: "SIM"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: deletingBusy,
											onClick: () => setConfirmDeleteId(null),
											className: "h-8 px-3 rounded-lg bg-white border border-neutral-300 text-neutral-700 hover:bg-neutral-50 text-xs font-bold cursor-pointer",
											children: "NÃO"
										})]
									})]
								})]
							}, n.id);
						})
					})
				]
			}),
			menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed right-3 top-16 sm:absolute sm:right-0 sm:top-12 w-60 max-w-[calc(100vw-1.5rem)] bg-white text-neutral-800 rounded-2xl border border-[#FFD6BA] shadow-2xl overflow-hidden z-50 py-1.5",
				children: portal === "ADM" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("PERFIL");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-4 h-4 text-[#FF6A00]" }), "Meu perfil"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("TROCAR_SENHA");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 text-[#FF6A00]" }), "Trocar senha"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("MENSAGENS_SUPORTE");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center justify-between gap-2 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-4 h-4 text-[#FF6A00]" }), "Mensagens / Suporte"]
						}), admSupportCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-[18px] h-[18px] px-1.5 rounded-full bg-[#FF6A00] text-white text-[10px] font-extrabold font-mono-num inline-flex items-center justify-center",
							children: admSupportCount > 99 ? "99+" : admSupportCount
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-1 border-t border-[#FFE5D4]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("SAIR");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-extrabold text-red-600 hover:bg-red-50 flex items-center gap-2.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4 text-red-600" }), "Sair"]
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("PERFIL");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-4 h-4 text-[#FF6A00]" }), "Meu perfil"]
					}),
					portal === "ENTREGADOR" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("PEDIDOS");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "w-4 h-4 text-[#FF6A00]" }), "Meus pedidos"]
					}),
					portal !== "ENTREGADOR" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("ENDERECO");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 text-[#FF6A00]" }), "Meu endereço"]
					}),
					portal === "ENTREGADOR" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("MEU_VEICULO");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4 text-[#FF6A00]" }), "Meu veículo"]
					}),
					portal === "CLIENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("CARTOES");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4 text-[#FF6A00]" }), "Meus cartões"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("TROCAR_SENHA");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 text-[#FF6A00]" }), "Trocar senha"]
					}),
					portal === "CLIENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("CHAT");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4 text-[#FF6A00]" }), "Chat"]
					}),
					portal === "CLIENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("FIDELIDADE");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4 text-[#FF6A00]" }), "Programa de Fidelidade"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("FEEDBACK");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareHeart, { className: "w-4 h-4 text-[#FF6A00]" }), "Feedback"]
					}),
					portal !== "CLIENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("SUPORTE");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-bold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "w-4 h-4 text-[#FF6A00]" }), "Suporte"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-1 border-t border-[#FFE5D4]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMenuOpen(false);
							onSelectMenuAction("SAIR");
						},
						className: "w-full px-4 py-2.5 text-left text-xs font-extrabold text-red-600 hover:bg-red-50 flex items-center gap-2.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4 text-red-600" }), "Sair"]
					})
				] })
			})
		]
	});
};
var CheckboxCaptcha = ({ checked, onChange, disabled = false }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
	className: `flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition-colors select-none ${checked ? "border-emerald-300 bg-emerald-50/70" : "border-[#FFD6BA] bg-[#FFF8F3]"} ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "flex items-center gap-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "checkbox",
			checked,
			disabled,
			onChange: (e) => onChange(e.target.checked),
			className: "w-5 h-5 accent-[#FF6A00] rounded cursor-pointer shrink-0 disabled:cursor-not-allowed"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-bold text-neutral-800",
			children: "Não sou um robô"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: `w-5 h-5 shrink-0 ${checked ? "text-emerald-600" : "text-[#FF6A00]/60"}` })]
});
var PasswordInput = ({ className = "", ...props }) => {
	const [visible, setVisible] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			...props,
			type: visible ? "text" : "password",
			className: `${className} pr-11`
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => setVisible((prev) => !prev),
			"aria-label": visible ? "Esconder senha" : "Mostrar senha",
			title: visible ? "Esconder senha" : "Mostrar senha",
			className: "absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg flex items-center justify-center text-neutral-500 hover:text-[#FF6A00] hover:bg-[#FFF0E6]/70 transition-colors cursor-pointer",
			children: visible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
		})]
	});
};
function maskBirthDateInput(raw) {
	const digits = String(raw ?? "").replace(/\D/g, "").slice(0, 8);
	if (digits.length <= 2) return digits;
	if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
	return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}
function toBirthDateDisplay(raw) {
	const trimmed = String(raw ?? "").trim();
	const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
	if (isoMatch) return `${isoMatch[3]}/${isoMatch[2]}/${isoMatch[1]}`;
	return maskBirthDateInput(trimmed);
}
var BirthDateAgeFields = ({ value, onChange, compact = false, labelClassName = "block text-xs font-bold text-[#FF6A00] mb-1", inputClassName = "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]" }) => {
	const displayValue = toBirthDateDisplay(value);
	const age = calculateAgeFromBirthDate(displayValue);
	const isUnderage = age !== null && age < 18;
	const isCompleteInvalid = displayValue.length === 10 && age === null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: compact ? "space-y-1.5" : "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2.5 sm:gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: labelClassName,
					children: "Data de Nascimento *"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					inputMode: "numeric",
					autoComplete: "bday",
					required: true,
					maxLength: 10,
					placeholder: "DD/MM/AAAA",
					value: displayValue,
					onChange: (e) => onChange(maskBirthDateInput(e.target.value)),
					className: `${inputClassName} font-mono-num`
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: labelClassName,
					children: "Idade"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					readOnly: true,
					tabIndex: -1,
					value: age !== null ? `${age} anos` : "",
					placeholder: "Automática",
					className: `${inputClassName} font-bold ${isUnderage ? "border-red-400 bg-red-50 text-red-700" : "bg-neutral-100 text-neutral-800"}`
				})] })]
			}),
			isCompleteInvalid && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl bg-red-50 border border-red-300 px-3 py-2 text-xs font-bold text-red-700",
				children: "Informe uma data válida no formato DD/MM/AAAA."
			}),
			isUnderage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl bg-red-50 border border-red-300 px-3 py-2 text-xs font-extrabold text-red-700",
				children: "Precisa ter 18 anos ou mais"
			})
		]
	});
};
var TermsChecklistBox = ({ title, items, accepted, onAcceptChange, confirmText = "Ao clicar em ACEITAR, confirmo que li e concordo com tudo." }) => {
	const [checkedMap, setCheckedMap] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		setCheckedMap({});
	}, [title]);
	const checkedCount = items.reduce((sum, _, idx) => sum + (checkedMap[idx] ? 1 : 0), 0);
	const allChecked = items.length > 0 && checkedCount === items.length;
	const toggleIndex = (idx) => {
		setCheckedMap((prev) => {
			const next = {
				...prev,
				[idx]: !prev[idx]
			};
			if (!items.every((_, i) => Boolean(next[i])) && accepted) onAcceptChange(false);
			return next;
		});
	};
	const handleToggleAll = () => {
		if (allChecked) {
			const cleared = {};
			items.forEach((_, idx) => {
				cleared[idx] = false;
			});
			setCheckedMap(cleared);
			onAcceptChange(false);
		} else {
			const next = {};
			items.forEach((_, idx) => {
				next[idx] = true;
			});
			setCheckedMap(next);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-extrabold text-[#FF6A00]",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[11px] font-bold text-neutral-600",
					children: [
						checkedCount,
						"/",
						items.length,
						" marcadas"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-[11px] text-neutral-600",
				children: [
					"Ao marcar todas as caixinhas abaixo e clicar em ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "ACEITAR" }),
					", você concorda com tudo:"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-h-52 overflow-y-auto space-y-2 pr-1",
				children: items.map((text, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-start gap-2.5 bg-white border border-[#FFE5D4] rounded-xl p-2.5 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: Boolean(checkedMap[idx]),
						onChange: () => toggleIndex(idx),
						className: "mt-0.5 w-5 h-5 accent-[#FF6A00] shrink-0 cursor-pointer"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-neutral-800 leading-relaxed",
						children: text
					})]
				}, idx))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: handleToggleAll,
				className: `w-full min-h-[48px] px-4 py-3 rounded-xl border-2 text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.99] cursor-pointer ${allChecked ? "bg-[#FFF0E6] border-[#FF6A00] text-[#FF6A00] hover:bg-[#FFE3D1]" : "bg-white border-[#FF6A00] text-[#FF6A00] hover:bg-[#FFF0E6]"}`,
				children: allChecked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5 shrink-0" }), "Desmarcar todas"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "w-5 h-5 shrink-0" }), "Marcar todas"] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-neutral-600",
				children: confirmText
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: !allChecked,
				onClick: () => onAcceptChange(true),
				className: `w-full h-12 rounded-xl text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors ${accepted && allChecked ? "bg-emerald-600 text-white" : "bg-[#FF6A00] hover:bg-[#E55F00] text-white disabled:opacity-40 disabled:cursor-not-allowed"}`,
				children: accepted && allChecked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), "TERMO ACEITO"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), "ACEITAR"] })
			})
		]
	});
};
var ChangePasswordModal = ({ open, email, onClose }) => {
	const [step, setStep] = (0, import_react.useState)("request");
	const [confirmEmailInput, setConfirmEmailInput] = (0, import_react.useState)(email || "");
	const [emailCode, setEmailCode] = (0, import_react.useState)("");
	const [newPassword, setNewPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [infoMsg, setInfoMsg] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (open) {
			setConfirmEmailInput(email || "");
			setStep("request");
			setEmailCode("");
			setNewPassword("");
			setConfirmPassword("");
			setInfoMsg(null);
			setError(null);
		}
	}, [open, email]);
	if (!open) return null;
	const handleRequestCode = async (e) => {
		e.preventDefault();
		setError(null);
		setInfoMsg(null);
		const cleanEmail = confirmEmailInput.trim().toLowerCase();
		if (!cleanEmail || !cleanEmail.includes("@")) {
			setError("Informe um e-mail válido cadastrado na sua conta.");
			return;
		}
		setBusy(true);
		try {
			const { exists } = await checkRegisteredAccountForPasswordReset(cleanEmail);
			if (!exists) {
				setError(ACCOUNT_NOT_FOUND_FOR_RESET_MSG);
				return;
			}
			await sendPasswordResetEmail(auth, cleanEmail);
			setInfoMsg(PASSWORD_RESET_LINK_SENT_MSG);
		} catch (err) {
			const code = typeof err === "object" && err !== null && "code" in err ? String(err.code ?? "") : "";
			if (code === "auth/user-not-found") setError(ACCOUNT_NOT_FOUND_FOR_RESET_MSG);
			else if (code === "auth/invalid-email") setError("O endereço de e-mail informado é inválido.");
			else if (code === "auth/too-many-requests") setError("Muitas tentativas seguidas. Aguarde alguns minutos.");
			else setError("Não foi possível enviar o link de redefinição no e-mail.");
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md w-full bg-white rounded-3xl border border-[#FFD6BA] shadow-2xl apk-modal-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0",
				children: [
					isAiStudioEditMode() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onClose,
						className: "h-8 px-2.5 sm:px-3 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), "Voltar"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm sm:text-base font-extrabold truncate",
						children: "Redefinir senha por e-mail"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Fechar",
						className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleRequestCode,
				className: "p-4 sm:p-5 space-y-3.5 apk-modal-scroll",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl bg-[#FFF6EE] border border-[#FFD6BA] p-3 text-xs text-neutral-700 leading-relaxed",
						children: "Enviaremos um link oficial do Firebase para o seu e-mail cadastrado para você redefinir sua senha com segurança."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-bold text-[#FF6A00] mb-1",
						children: "E-mail da conta *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "email",
						required: true,
						readOnly: Boolean(email),
						value: confirmEmailInput,
						onChange: (e) => setConfirmEmailInput(e.target.value),
						placeholder: "seu@email.com",
						className: `w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] text-sm focus:outline-none focus:border-[#FF6A00] ${email ? "bg-neutral-100 text-neutral-700" : "bg-[#FFF8F3]"}`
					})] }),
					infoMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700",
						children: infoMsg
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-1 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: busy,
							className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-50",
							children: busy ? "Enviando link..." : "Enviar link de redefinição no e-mail"
						}), step === "confirm" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busy,
							onClick: () => {
								setStep("request");
								setEmailCode("");
								setError(null);
							},
							className: "w-full h-9 rounded-xl border border-[#FFD6BA] text-[#FF6A00] text-xs font-bold",
							children: "Reenviar link"
						})]
					})
				]
			})]
		})
	});
};
var FeedbackModal = ({ open, portal, defaultNome, onClose, onSubmit }) => {
	const [autorNome, setAutorNome] = (0, import_react.useState)(defaultNome);
	const [nota, setNota] = (0, import_react.useState)(5);
	const [comentario, setComentario] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (open) setAutorNome(defaultNome);
	}, [open, defaultNome]);
	if (!open) return null;
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!comentario.trim()) return;
		setBusy(true);
		try {
			if (await onSubmit({
				portal,
				autorNome: autorNome.trim() || "Usuário BTMFood",
				nota,
				comentario: comentario.trim()
			})) {
				setComentario("");
				setNota(5);
				onClose();
			}
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md w-full bg-white rounded-3xl border border-[#FFD6BA] shadow-2xl apk-modal-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0",
				children: [
					isAiStudioEditMode() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onClose,
						className: "h-8 px-2.5 sm:px-3 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), "Voltar"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-extrabold truncate",
						children: "Enviar Feedback"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Fechar",
						className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "p-4 sm:p-5 space-y-4 apk-modal-scroll",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-bold text-[#FF6A00] mb-1",
						children: "Seu Nome"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						required: true,
						value: autorNome,
						onChange: (e) => setAutorNome(e.target.value),
						className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-bold text-[#FF6A00] mb-1.5",
						children: "Nota para o app (1 a 5)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2",
						children: [
							1,
							2,
							3,
							4,
							5
						].map((star) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setNota(star),
							className: `w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${star <= nota ? "bg-[#FF6A00] border-[#FF6A00] text-white" : "bg-[#FFF8F3] border-[#FFD6BA] text-neutral-400"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-5 h-5 fill-current" })
						}, star))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-bold text-[#FF6A00] mb-1",
						children: "Seu comentário *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						required: true,
						rows: 3,
						value: comentario,
						onChange: (e) => setComentario(e.target.value),
						placeholder: "Conte sua experiência com o BTMFood...",
						className: "w-full p-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm resize-none"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: busy || !comentario.trim(),
						className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-50",
						children: busy ? "Enviando..." : "Enviar Feedback"
					})
				]
			})]
		})
	});
};
var AdmSupportMessagesModal = ({ open, chamados, busy = false, onClose, onReply }) => {
	const [originFilter, setOriginFilter] = (0, import_react.useState)("TODOS");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("FILA_HUMANA");
	const [drafts, setDrafts] = (0, import_react.useState)({});
	const [savingId, setSavingId] = (0, import_react.useState)(null);
	const enrichedChamados = (0, import_react.useMemo)(() => {
		return chamados.map((c) => ({
			ticket: c,
			meta: parseSupportTicketMeta(c.assunto, c.mensagem)
		}));
	}, [chamados]);
	const counts = (0, import_react.useMemo)(() => {
		let filaHumana = 0;
		let resolvidoRobo = 0;
		let resolvidoTotal = 0;
		for (const item of enrichedChamados) if (item.ticket.status !== "RESOLVIDO") filaHumana += 1;
		else {
			resolvidoTotal += 1;
			if (item.meta.resolvedByRobot) resolvidoRobo += 1;
		}
		return {
			filaHumana,
			resolvidoRobo,
			resolvidoTotal,
			total: enrichedChamados.length
		};
	}, [enrichedChamados]);
	const filteredChamados = (0, import_react.useMemo)(() => {
		const byStatus = enrichedChamados.filter(({ ticket, meta }) => {
			if (statusFilter === "FILA_HUMANA") return ticket.status !== "RESOLVIDO";
			if (statusFilter === "RESOLVIDO_ROBO") return ticket.status === "RESOLVIDO" && meta.resolvedByRobot;
			if (statusFilter === "RESOLVIDO") return ticket.status === "RESOLVIDO";
			return true;
		});
		return [...originFilter === "TODOS" ? byStatus : byStatus.filter(({ ticket }) => ticket.origem === originFilter)].sort((a, b) => {
			const statusRank = (s) => s === "ABERTO" ? 0 : s === "EM_ATENDIMENTO" ? 1 : 2;
			const sDiff = statusRank(a.ticket.status) - statusRank(b.ticket.status);
			if (sDiff !== 0) return sDiff;
			const pA = a.meta.priority ? SUPPORT_PRIORITY_RANK[a.meta.priority] : 2;
			const pB = b.meta.priority ? SUPPORT_PRIORITY_RANK[b.meta.priority] : 2;
			if (pA !== pB) return pA - pB;
			return b.ticket.id - a.ticket.id;
		});
	}, [
		enrichedChamados,
		originFilter,
		statusFilter
	]);
	if (!open) return null;
	const handleSend = async (t, nextStatus) => {
		const text = (drafts[t.id] ?? t.respostaAdm ?? "").trim();
		if (!text) return;
		setSavingId(t.id);
		try {
			await onReply(t.id, nextStatus, text);
		} finally {
			setSavingId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-3xl w-full bg-white rounded-3xl border border-[#FFD6BA] shadow-2xl apk-modal-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-extrabold leading-tight truncate",
								children: "Central de Suporte · Triagem Robô + Humano"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-white/90 truncate",
								children: "O Robô BTMFood resolve o máximo sozinho e organiza por prioridade o que precisa de você"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Fechar mensagens de suporte",
						className: "w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 sm:px-5 py-3 bg-[#FFF8F3] border-b border-[#FFE5D4] space-y-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [
							{
								id: "FILA_HUMANA",
								label: `Aguardando Humano (${counts.filaHumana})`
							},
							{
								id: "RESOLVIDO_ROBO",
								label: `Resolvidos pelo Robô (${counts.resolvidoRobo})`
							},
							{
								id: "RESOLVIDO",
								label: `Todos Resolvidos (${counts.resolvidoTotal})`
							},
							{
								id: "TODOS",
								label: `Todos (${counts.total})`
							}
						].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStatusFilter(s.id),
							className: `h-8 px-3 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${statusFilter === s.id ? "bg-neutral-900 text-white" : "bg-white border border-[#FFD6BA] text-neutral-700 hover:bg-[#FFF0E6]"}`,
							children: s.label
						}, s.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [
							{
								id: "TODOS",
								label: `Todos (${chamados.length})`
							},
							{
								id: "CLIENTE",
								label: `Clientes (${chamados.filter((c) => c.origem === "CLIENTE").length})`
							},
							{
								id: "LOJA",
								label: `Lojas (${chamados.filter((c) => c.origem === "LOJA").length})`
							},
							{
								id: "ENTREGADOR",
								label: `Entregadores (${chamados.filter((c) => c.origem === "ENTREGADOR").length})`
							}
						].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setOriginFilter(f.id),
							className: `h-7 px-2.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${originFilter === f.id ? "bg-[#FF6A00] text-white" : "bg-white border border-[#FFD6BA] text-neutral-700 hover:bg-[#FFF0E6]"}`,
							children: f.label
						}, f.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-4 sm:p-5 apk-modal-scroll space-y-3.5 bg-white",
					children: filteredChamados.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-8 text-center text-xs font-bold text-[#FF6A00]",
						children: statusFilter === "FILA_HUMANA" ? "Nenhum chamado aguardando atendimento humano no momento!" : "Nenhuma mensagem encontrada nesse filtro."
					}) : filteredChamados.map(({ ticket: t, meta }) => {
						const draft = drafts[t.id] ?? t.respostaAdm ?? "";
						const isSaving = savingId === t.id || busy;
						const origemLabel = t.origem === "CLIENTE" ? "Cliente" : t.origem === "LOJA" ? "Loja" : "Entregador";
						const priorityStyle = meta.priority === "URGENTE" ? "bg-red-600 text-white" : meta.priority === "ALTA" ? "bg-[#FF6A00] text-white" : meta.priority === "MEDIA" ? "bg-amber-100 text-amber-900 border border-amber-300" : "bg-neutral-100 text-neutral-700 border border-neutral-200";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border border-[#FFD6BA] rounded-2xl p-4 space-y-3 shadow-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-num text-[11px] font-black text-neutral-400",
												children: ["#", t.id]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-md bg-[#FFF0E6] text-[#FF6A00] font-extrabold",
												children: origemLabel
											}),
											meta.priority && !meta.resolvedByRobot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${priorityStyle}`,
												children: SUPPORT_PRIORITY_LABELS[meta.priority]
											}),
											meta.categoryLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-800 text-[10px] font-extrabold",
												children: meta.categoryLabel
											}),
											meta.relatedOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-2 py-0.5 rounded-md bg-orange-50 border border-orange-200 text-[#D94D00] text-[10px] font-black",
												children: ["Pedido ", meta.relatedOrder]
											}),
											meta.resolvedByRobot && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold inline-flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-3 h-3" }), "Resolvido pelo Robô"]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-[11px] font-extrabold px-2 py-0.5 rounded-md ${t.status === "RESOLVIDO" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : t.status === "EM_ATENDIMENTO" ? "bg-amber-50 text-[#FF6A00] border border-amber-200" : "bg-red-50 text-red-700 border border-red-200"}`,
										children: t.status === "EM_ATENDIMENTO" ? "EM ATENDIMENTO" : t.status
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-extrabold text-neutral-900",
										children: t.remetenteNome
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] text-neutral-400 font-mono-num",
										children: ["· ", formatDateTime(t.createdAt)]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#FFF8F3] border border-[#FFE5D4] rounded-xl p-3 space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-extrabold text-[#FF6A00]",
											children: meta.cleanAssunto
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-800 leading-relaxed whitespace-pre-wrap",
											children: meta.plainMessage
										}),
										meta.escalationReason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-bold text-[#B84700] bg-white border border-[#FFD6BA] rounded-lg px-2.5 py-1.5",
											children: ["Motivo do encaminhamento: ", meta.escalationReason]
										}),
										meta.transcript && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
											className: "pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
												className: "text-[11px] font-extrabold text-neutral-600 hover:text-[#FF6A00] cursor-pointer select-none",
												children: "Ver conversa completa com o Robô BTMFood"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
												className: "mt-1.5 p-2.5 rounded-lg bg-white border border-[#FFE5D4] text-[11px] text-neutral-700 whitespace-pre-wrap font-sans leading-relaxed max-h-48 overflow-y-auto",
												children: meta.transcript
											})]
										})
									]
								}),
								t.respostaAdm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-emerald-50/70 border border-emerald-200 rounded-xl p-2.5 text-xs text-emerald-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-extrabold",
										children: meta.resolvedByRobot ? "Robô BTMFood: " : "Sua resposta: "
									}), t.respostaAdm]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 2,
										value: draft,
										onChange: (e) => setDrafts((prev) => ({
											...prev,
											[t.id]: e.target.value
										})),
										placeholder: "Escreva sua resposta aqui...",
										className: "w-full p-2.5 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3]/60 text-xs focus:outline-none focus:border-[#FF6A00] resize-none"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-2 justify-end",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isSaving || !draft.trim(),
											onClick: () => void handleSend(t, "EM_ATENDIMENTO"),
											className: "h-9 px-3.5 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold hover:bg-[#FFE3D1] disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" }), "Responder"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isSaving || !draft.trim(),
											onClick: () => void handleSend(t, "RESOLVIDO"),
											className: "h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), "Responder e Resolver"]
										})]
									})]
								})
							]
						}, t.id);
					})
				})
			]
		})
	});
};
// src/components/DeviceSecurityOverlays.tsx
var FakeGpsModal = ({ open, onAcknowledge }) => {
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md w-full bg-white border-2 border-red-500 rounded-3xl p-5 sm:p-7 space-y-5 shadow-2xl text-neutral-800 max-h-[calc(100dvh-2rem)] overflow-y-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-14 h-14 rounded-2xl bg-red-100 border border-red-300 text-red-600 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPinOff, { className: "w-7 h-7" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block text-[11px] font-extrabold text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-lg",
						children: "SEGURANÇA GPS"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-extrabold text-neutral-900 mt-1 leading-tight",
						children: "Localização Falsa Detectada"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-red-50 border border-red-200 rounded-2xl p-4 space-y-2 text-sm text-red-950 leading-relaxed",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "Detectamos que você está usando um app de GPS Fake, tipo Fake GPS ou GPS Joystick."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Desligue o app de localização falsa e use só o GPS real do seu celular para continuar entregando." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onAcknowledge,
					className: "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors shadow-md shadow-[#FF6A00]/20",
					children: "Entendi, vou desligar"
				})
			]
		})
	});
};
var DeviceSecurityBlocker = ({ issue, onRecheck, onSignOut, onBackHome }) => {
	const [showInstructions, setShowInstructions] = (0, import_react.useState)(false);
	const isDevMode = issue.kind === "DEVELOPER_MODE";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-[#FF6A00] text-white flex items-center justify-center p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md w-full bg-white text-neutral-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl border-2 border-red-400",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-14 h-14 rounded-2xl bg-red-100 border border-red-300 text-red-600 flex items-center justify-center shrink-0",
						children: isDevMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-7 h-7" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-7 h-7" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block text-[11px] font-extrabold text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-lg",
						children: "SEGURANÇA BTMFOOD"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl font-extrabold text-neutral-900 mt-1 leading-tight",
						children: isDevMode ? "Aparelho Bloqueado" : "App Bloqueado"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex items-start gap-3 text-sm text-red-950 leading-relaxed",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: isDevMode ? "Seu celular está com Modo Desenvolvedor ligado. Desligue o Modo Desenvolvedor para usar o app BTMFood." : "Detectamos um app de burlar o sistema instalado no seu celular. Remova o app para continuar usando o BTMFood."
					})]
				}),
				isDevMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setShowInstructions((v) => !v),
					className: "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-md shadow-[#FF6A00]/20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "w-4 h-4" }), "Como desligar"]
				}), showInstructions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-4 space-y-2 text-xs text-neutral-800",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-extrabold text-[#FF6A00]",
						children: "Passo a passo para desligar o Modo Desenvolvedor:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "list-decimal pl-4 space-y-1.5 leading-relaxed",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Abra as ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Configurações" }),
								" do seu celular."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Toque em ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Sistema" }),
								" (ou role até o final em",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Opções do desenvolvedor" }),
								")."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Entre em ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Opções do desenvolvedor" }),
								" e desative a chave no topo da tela."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Feche outros apps de localização/depuração e toque em",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Verificar novamente" }),
								" abaixo."
							] })
						]
					})]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onRecheck,
						className: "w-full h-11 rounded-2xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }),
							"Verificar novamente"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 pt-1",
						children: [onBackHome && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onBackHome,
							className: "text-xs font-bold text-neutral-600 hover:text-[#FF6A00]",
							children: "Voltar ao início"
						}), onSignOut && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void onSignOut(),
							className: "inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:underline ml-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5" }), "Sair da conta"]
						})]
					})]
				})
			]
		})
	});
};
// src/components/WeatherAccountabilityBanner.tsx
var WeatherResponsibilityWarningBox = ({ compact = false }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full min-w-0 bg-red-50 border-2 border-red-400 rounded-2xl p-3 sm:p-3.5 space-y-2 text-xs text-red-950 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-2 min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "min-w-0 flex-1 font-extrabold text-red-700 leading-relaxed break-words whitespace-normal",
				children: AVISO_RESPONSABILIDADE_CLIMA
			})]
		}), !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "space-y-1 text-[11px] text-red-900 list-disc pl-5 leading-relaxed break-words whitespace-normal",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Entregador:" }), " se marcar “Tempo bom” e depois mandar no chat que agarrou no barro, a culpa é dele — paga o pedido se não houver entrega e devolução para o cliente."] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cliente:" }), " se marcar “Estrada pavimentada” em endereço de Estrada de chão e o entregador agarrar no barro, a culpa é do cliente — o sistema muda sozinho para “Estrada de chão” e trava (só a loja corrige com prova)."] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Loja:" }), " se marcar “Tempo bom” mentindo para vender e o entregador agarrar, a culpa é da loja — ela responde pelo prejuízo."] })
			]
		})]
	});
};
var OrderClimaProofCard = ({ registro, pedidoId }) => {
	const [showLog, setShowLog] = (0, import_react.useState)(false);
	if (!registro) return null;
	const incidente = registro.incidenteBarro;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3 space-y-2.5 text-xs",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5 font-extrabold text-[#FF6A00]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 shrink-0" }),
						"Registro de Tempo & Estrada",
						pedidoId ? ` · Pedido #${pedidoId}` : ""
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[10px] font-bold text-neutral-600 bg-white border border-[#FFD6BA] px-2 py-0.5 rounded-md",
					children: "Prova imutável (não editável)"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-[#FFD6BA] rounded-xl p-2 space-y-0.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] font-bold text-neutral-500 block",
								children: [
									"Cliente (",
									registro.clienteNome,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: registro.clienteTipoEndereco === "ESTRADA_DE_CHAO" ? "text-amber-800" : "text-emerald-700",
								children: registro.clienteTipoEndereco === "ESTRADA_DE_CHAO" ? "Estrada de chão" : "Estrada pavimentada"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[10px] text-neutral-400 font-mono-num",
								children: formatDateTime(registro.clienteDeclaradoEm)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-[#FFD6BA] rounded-xl p-2 space-y-0.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] font-bold text-neutral-500 block",
								children: [
									"Loja (",
									registro.lojaNome,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: registro.lojaClima === "MAU_TEMPO" ? "text-red-700" : registro.lojaClima === "TEMPO_BOM" ? "text-emerald-700" : "text-neutral-500",
								children: formatClimaDeclaracaoLabel(registro.lojaClima)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[10px] text-neutral-400 font-mono-num",
								children: registro.lojaDeclaradoEm ? formatDateTime(registro.lojaDeclaradoEm) : "Sem hora registrada"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-[#FFD6BA] rounded-xl p-2 space-y-0.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] font-bold text-neutral-500 block",
								children: [
									"Entregador (",
									registro.entregadorNome || "Aguardando",
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: registro.entregadorClima === "MAU_TEMPO" ? "text-red-700" : registro.entregadorClima === "TEMPO_BOM" ? "text-emerald-700" : "text-neutral-500",
								children: registro.entregadorNome ? formatClimaDeclaracaoLabel(registro.entregadorClima) : "Aguardando aceite"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[10px] text-neutral-400 font-mono-num",
								children: registro.entregadorDeclaradoEm ? formatDateTime(registro.entregadorDeclaradoEm) : "-"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 text-[11px] bg-white border border-[#FFD6BA] rounded-xl px-2.5 py-1.5 text-neutral-700 min-w-0",
				children: [
					registro.openMeteoChuvaForte ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-3.5 h-3.5 text-red-600 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex-1 min-w-0 break-words",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Previsão Open-Meteo:" }),
							" ",
							registro.openMeteoResumo
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] text-neutral-400 font-mono-num shrink-0",
						children: formatDateTime(registro.openMeteoConsultadoEm)
					})
				]
			}),
			incidente && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-red-50 border-2 border-red-400 rounded-xl p-3 space-y-1 text-red-950 min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 font-extrabold text-red-700 break-words",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 shrink-0" }),
								"RESPONSABILIDADE DEFINIDA:",
								" ",
								incidente.responsavel === "ENTREGADOR" ? "CULPA DO ENTREGADOR" : incidente.responsavel === "CLIENTE" ? "CULPA DO CLIENTE" : incidente.responsavel === "LOJA" ? "CULPA DA LOJA" : "OCORRÊNCIA REGISTRADA"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-mono-num text-red-700 shrink-0",
							children: formatDateTime(incidente.reportadoEm)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-bold leading-relaxed",
						children: incidente.resumoResponsabilidade
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-red-800",
						children: [
							"Relato de ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: incidente.reportadoPor }),
							": “",
							incidente.mensagem,
							"”"
						]
					})
				]
			}),
			Array.isArray(registro.eventos) && registro.eventos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setShowLog((v) => !v),
				className: "text-[11px] font-extrabold text-[#FF6A00] hover:underline inline-flex items-center gap-1",
				children: [showLog ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5" }), showLog ? "Ocultar histórico completo de provas" : `Ver histórico completo de provas (${registro.eventos.length})`]
			}), showLog && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 space-y-1.5 border-t border-[#FFD6BA] pt-2",
				children: registro.eventos.map((ev) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white border border-[#FFD6BA] rounded-lg px-2.5 py-1.5 text-[11px] space-y-0.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 text-[10px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-extrabold text-[#FF6A00]",
							children: [
								ev.papel,
								" · ",
								ev.autorNome
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono-num text-neutral-500",
							children: formatDateTime(ev.registradoEm)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-neutral-700",
						children: ev.descricao
					})]
				}, ev.id))
			})] })
		]
	});
};
// src/components/OfflineIndicator.tsx
var OfflineIndicator = () => {
	const [isOnline, setIsOnline] = (0, import_react.useState)(typeof navigator !== "undefined" ? navigator.onLine : true);
	(0, import_react.useEffect)(() => {
		const handleOnline = () => setIsOnline(true);
		const handleOffline = () => setIsOnline(false);
		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);
		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, []);
	if (isOnline) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed bottom-4 left-4 z-[85] flex items-center gap-2 rounded-xl bg-neutral-950 border border-[#FF6A00] px-3.5 py-2 text-xs font-bold text-white shadow-xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-[#FF6A00] animate-pulse" }), "Sem conexão — usando dados em cache do BTMFood."]
	});
};
// src/components/CepAddressFields.tsx
function stripCepDigits(raw) {
	return String(raw || "").replace(/\D/g, "").slice(0, 8);
}
function formatCepMask(raw) {
	const digits = stripCepDigits(raw);
	if (digits.length <= 5) return digits;
	return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}
function composeAddressFromParts(parts) {
	const rua = (parts.logradouro || "").trim();
	const num = (parts.numero || "").trim();
	const comp = (parts.complemento || "").trim();
	const bairro = (parts.bairro || "").trim();
	const cidade = (parts.cidade || "").trim();
	const uf = (parts.uf || "").trim().toUpperCase();
	const cepFmt = formatCepMask(parts.cep || "");
	const segments = [];
	if (rua) segments.push(num ? `${rua}, ${num}` : rua);
	else if (num) segments.push(`Nº ${num}`);
	if (comp) segments.push(comp);
	if (bairro) segments.push(bairro);
	if (cidade) segments.push(uf ? `${cidade}/${uf}` : cidade);
	if (cepFmt.length === 9) segments.push(`CEP ${cepFmt}`);
	return segments.join(" - ");
}
function extractCepFromAddress(address) {
	const match = String(address || "").match(/\b(\d{5})-?(\d{3})\b/);
	return match ? `${match[1]}-${match[2]}` : "";
}
var clientCepCache = /* @__PURE__ */ new Map();
function parseValidCoord(raw) {
	if (raw === null || raw === void 0 || raw === "") return null;
	const n = Number(raw);
	return Number.isFinite(n) && Math.abs(n) > 1e-4 ? n : null;
}
async function geocodeBrazilianAddressClient(params) {
	const enderecoClean = params.endereco?.trim() || "";
	const bairroClean = params.bairro?.trim() || "";
	const cidadeClean = params.cidade?.trim() || "";
	const estadoClean = params.estado?.trim().toUpperCase() || "";
	const cepClean = params.cep ? formatCepMask(params.cep) : "";
	const queryParts = [
		enderecoClean,
		bairroClean,
		cidadeClean,
		estadoClean,
		cepClean,
		"Brasil"
	].filter(Boolean);
	if (queryParts.length < 2) return null;
	try {
		const qs = new URLSearchParams();
		if (enderecoClean) qs.set("endereco", enderecoClean);
		if (bairroClean) qs.set("bairro", bairroClean);
		if (cidadeClean) qs.set("cidade", cidadeClean);
		if (estadoClean) qs.set("estado", estadoClean);
		if (cepClean) qs.set("cep", stripCepDigits(cepClean));
		const controller = new AbortController();
		const timer = window.setTimeout(() => controller.abort(), 5500);
		const serverResp = await fetch(`/api/geocode?${qs.toString()}`, {
			headers: { Accept: "application/json" },
			signal: controller.signal
		});
		window.clearTimeout(timer);
		const ct = serverResp.headers.get("content-type") || "";
		if (serverResp.ok && ct.includes("application/json")) {
			const json = await serverResp.json();
			const lat = parseValidCoord(json?.lat);
			const lng = parseValidCoord(json?.lng);
			if (lat !== null && lng !== null) return {
				lat,
				lng
			};
		}
	} catch {}
	try {
		const controller = new AbortController();
		const timer = window.setTimeout(() => controller.abort(), 4500);
		const resp = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=${encodeURIComponent(queryParts.join(", "))}`, { signal: controller.signal });
		window.clearTimeout(timer);
		if (resp.ok) {
			const arr = await resp.json();
			const lat = parseValidCoord(arr?.[0]?.lat);
			const lng = parseValidCoord(arr?.[0]?.lon);
			if (lat !== null && lng !== null) return {
				lat,
				lng
			};
		}
	} catch {}
	return null;
}
async function lookupCepAddress(rawCep) {
	const digits = stripCepDigits(rawCep);
	if (digits.length !== 8) throw new Error("Informe um CEP válido com 8 dígitos.");
	const cached = clientCepCache.get(digits);
	if (cached) return cached;
	try {
		const viaRes = await fetch(`https://viacep.com.br/ws/${digits}/json/`, {
			method: "GET",
			headers: { Accept: "application/json" }
		});
		if (viaRes.ok) {
			const data = await viaRes.json();
			if (data?.erro === true || data?.erro === "true") throw new Error("CEP não encontrado. Verifique os números digitados.");
			if (data?.localidade || data?.logradouro) {
				const result = {
					cep: formatCepMask(data.cep || digits),
					logradouro: String(data.logradouro || "").trim(),
					bairro: String(data.bairro || "").trim(),
					cidade: String(data.localidade || "").trim(),
					uf: String(data.uf || "").trim().toUpperCase(),
					complemento: String(data.complemento || "").trim(),
					enderecoFormatado: composeAddressFromParts({
						logradouro: data.logradouro,
						bairro: data.bairro,
						cidade: data.localidade,
						uf: data.uf,
						cep: digits
					})
				};
				clientCepCache.set(digits, result);
				return result;
			}
		}
	} catch (err) {
		if (err instanceof Error && err.message.includes("CEP não encontrado")) throw err;
	}
	try {
		const brRes = await fetch(`https://brasilapi.com.br/api/cep/v1/${digits}`, {
			method: "GET",
			headers: { Accept: "application/json" }
		});
		if (brRes.ok) {
			const data = await brRes.json();
			if (data?.city || data?.street) {
				const result = {
					cep: formatCepMask(data.cep || digits),
					logradouro: String(data.street || "").trim(),
					bairro: String(data.neighborhood || "").trim(),
					cidade: String(data.city || "").trim(),
					uf: String(data.state || "").trim().toUpperCase(),
					complemento: "",
					enderecoFormatado: composeAddressFromParts({
						logradouro: data.street,
						bairro: data.neighborhood,
						cidade: data.city,
						uf: data.state,
						cep: digits
					})
				};
				clientCepCache.set(digits, result);
				return result;
			}
		}
	} catch {}
	throw new Error("CEP não encontrado. Confira os 8 dígitos ou digite o endereço manualmente.");
}
var CepAddressInput = ({ value, onChange, onCepResolved, onLocationResolved, label, placeholder = "Rua, número, bairro e cidade", required = false, variant = "orange", compact = false, headerRight }) => {
	const [cep, setCep] = (0, import_react.useState)(() => extractCepFromAddress(value));
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [statusError, setStatusError] = (0, import_react.useState)(null);
	const [resolvedParts, setResolvedParts] = (0, import_react.useState)(null);
	const lastSearchedCepRef = (0, import_react.useRef)("");
	const prevValueRef = (0, import_react.useRef)(value);
	const numeroInputRef = (0, import_react.useRef)(null);
	const ruaInputRef = (0, import_react.useRef)(null);
	const refineTimerRef = (0, import_react.useRef)(null);
	const refineSeqRef = (0, import_react.useRef)(0);
	const onChangeRef = (0, import_react.useRef)(onChange);
	const onCepResolvedRef = (0, import_react.useRef)(onCepResolved);
	const onLocationResolvedRef = (0, import_react.useRef)(onLocationResolved);
	onChangeRef.current = onChange;
	onCepResolvedRef.current = onCepResolved;
	onLocationResolvedRef.current = onLocationResolved;
	(0, import_react.useEffect)(() => {
		return () => {
			if (refineTimerRef.current !== null) window.clearTimeout(refineTimerRef.current);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const prevTrimmed = prevValueRef.current.trim();
		const currTrimmed = value.trim();
		prevValueRef.current = value;
		if (prevTrimmed && !currTrimmed) {
			setCep("");
			setResolvedParts(null);
			setStatusError(null);
			lastSearchedCepRef.current = "";
			return;
		}
		if (!prevTrimmed && currTrimmed) {
			const detected = extractCepFromAddress(currTrimmed);
			if (detected) setCep((prev) => prev || detected);
		}
	}, [value]);
	const runLookup = (0, import_react.useCallback)(async (rawDigits) => {
		const clean = stripCepDigits(rawDigits);
		if (clean.length !== 8) return;
		lastSearchedCepRef.current = clean;
		setLoading(true);
		setStatusError(null);
		try {
			const result = await lookupCepAddress(clean);
			const nextParts = {
				cep: result.cep,
				logradouro: result.logradouro,
				bairro: result.bairro,
				cidade: result.cidade,
				uf: result.uf,
				numero: "",
				complemento: result.complemento || "",
				needsManualRua: !result.logradouro,
				needsManualBairro: !result.bairro
			};
			setResolvedParts(nextParts);
			const formatted = composeAddressFromParts(nextParts);
			onChangeRef.current(formatted);
			onCepResolvedRef.current?.({
				...result,
				enderecoFormatado: formatted
			});
			const lat = parseValidCoord(result.lat);
			const lng = parseValidCoord(result.lng);
			if (lat !== null && lng !== null) onLocationResolvedRef.current?.({
				lat,
				lng,
				source: "cep"
			});
			else if (onLocationResolvedRef.current) {
				const seq = ++refineSeqRef.current;
				geocodeBrazilianAddressClient({
					endereco: result.logradouro,
					bairro: result.bairro,
					cidade: result.cidade,
					estado: result.uf,
					cep: result.cep
				}).then((point) => {
					if (point && refineSeqRef.current === seq) onLocationResolvedRef.current?.({
						lat: point.lat,
						lng: point.lng,
						source: "cep"
					});
				});
			}
			window.setTimeout(() => {
				if (result.logradouro) numeroInputRef.current?.focus();
				else ruaInputRef.current?.focus();
			}, 40);
		} catch (err) {
			setStatusError(err instanceof Error ? err.message : "Não foi possível consultar o CEP.");
		} finally {
			setLoading(false);
		}
	}, []);
	const handleCepChange = (rawVal) => {
		const formatted = formatCepMask(rawVal);
		const digits = stripCepDigits(rawVal);
		setCep(formatted);
		setStatusError(null);
		if (digits.length === 8 && digits !== lastSearchedCepRef.current) runLookup(digits);
	};
	const updateResolvedField = (field, fieldVal) => {
		if (!resolvedParts) return;
		const next = {
			...resolvedParts,
			[field]: fieldVal
		};
		setResolvedParts(next);
		onChange(composeAddressFromParts(next));
		if (onLocationResolvedRef.current && (field === "logradouro" || field === "numero" || field === "bairro")) {
			if (refineTimerRef.current !== null) window.clearTimeout(refineTimerRef.current);
			const ruaClean = next.logradouro.trim();
			const numClean = next.numero.trim();
			if (!ruaClean && !next.bairro.trim()) return;
			const enderecoQuery = ruaClean ? numClean && numClean.toUpperCase() !== "S/N" ? `${ruaClean}, ${numClean}` : ruaClean : "";
			const seq = ++refineSeqRef.current;
			refineTimerRef.current = window.setTimeout(() => {
				geocodeBrazilianAddressClient({
					endereco: enderecoQuery,
					bairro: next.bairro,
					cidade: next.cidade,
					estado: next.uf,
					cep: next.cep
				}).then((point) => {
					if (point && refineSeqRef.current === seq) onLocationResolvedRef.current?.({
						lat: point.lat,
						lng: point.lng,
						source: "address"
					});
				});
			}, 650);
		}
	};
	const isSlate = variant === "slate";
	const inputHeight = compact ? "h-9" : "h-10";
	const baseInputCls = isSlate ? `w-full ${inputHeight} px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-[#FF6A00]` : `w-full ${inputHeight} px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]`;
	const addressInputCls = isSlate ? `w-full ${inputHeight} px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-[#FF6A00]` : `w-full ${inputHeight} px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			(label || headerRight) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [label ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: isSlate ? "block text-[11px] font-bold text-slate-700" : "block text-xs font-bold text-[#FF6A00]",
					children: label
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), headerRight]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex-1 max-w-[190px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#FF6A00] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						inputMode: "numeric",
						autoComplete: "postal-code",
						maxLength: 9,
						value: cep,
						onChange: (e) => handleCepChange(e.target.value),
						placeholder: "CEP (00000-000)",
						className: `${baseInputCls} pl-8 font-mono-num`
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: loading || stripCepDigits(cep).length !== 8,
					onClick: () => void runLookup(cep),
					className: `${inputHeight} px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors disabled:opacity-45 cursor-pointer shrink-0`,
					children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }), "Buscando..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5" }), "Buscar CEP"] })
				})]
			}),
			statusError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] font-bold text-red-600",
				children: statusError
			}),
			resolvedParts && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `rounded-xl border p-2.5 space-y-2 ${isSlate ? "bg-slate-50 border-slate-200" : "bg-[#FFF8F3] border-[#FFD6BA]"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] font-extrabold text-emerald-700",
					children: [
						"CEP encontrado: ",
						resolvedParts.cidade,
						resolvedParts.uf ? `/${resolvedParts.uf}` : "",
						" — preencha o número abaixo"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
					children: [
						resolvedParts.needsManualRua && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: ruaInputRef,
							type: "text",
							value: resolvedParts.logradouro,
							onChange: (e) => updateResolvedField("logradouro", e.target.value),
							placeholder: "Rua / Logradouro",
							className: baseInputCls
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: numeroInputRef,
							type: "text",
							value: resolvedParts.numero,
							onChange: (e) => updateResolvedField("numero", e.target.value),
							placeholder: "Número (ex: 120 ou S/N)",
							className: baseInputCls
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: resolvedParts.complemento,
							onChange: (e) => updateResolvedField("complemento", e.target.value),
							placeholder: "Complemento / Referência (opcional)",
							className: baseInputCls
						}),
						resolvedParts.needsManualBairro && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: resolvedParts.bairro,
							onChange: (e) => updateResolvedField("bairro", e.target.value),
							placeholder: "Bairro",
							className: baseInputCls
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "text",
				required,
				value,
				onChange: (e) => onChange(e.target.value),
				placeholder,
				className: addressInputCls
			})
		]
	});
};
// src/components/AddressPinMap.tsx
function roundCoord(n) {
	return Math.round(n * 1e6) / 1e6;
}
function extractMarkerLatLng(e) {
	const ll = e.latLng;
	if (!ll) return null;
	const lat = typeof ll.lat === "function" ? ll.lat() : Number(ll.lat);
	const lng = typeof ll.lng === "function" ? ll.lng() : Number(ll.lng);
	if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
	return {
		lat: roundCoord(lat),
		lng: roundCoord(lng)
	};
}
var GoogleMapPanController = ({ panTarget, onPanDone }) => {
	const map = useMap();
	(0, import_react.useEffect)(() => {
		if (!map || !panTarget) return;
		const targetZoom = typeof panTarget.zoom === "number" ? panTarget.zoom : 17;
		map.panTo({
			lat: panTarget.lat,
			lng: panTarget.lng
		});
		map.setZoom(targetZoom);
		onPanDone();
	}, [
		map,
		panTarget,
		onPanDone
	]);
	return null;
};
var GoogleMapPinPicker = ({ value, panTarget, waitingRealLocation, pinLabel, onUserPinChange, onPanDone, onRecenterClick }) => {
	const apiStatus = useApiLoadingStatus();
	const safeLat = Number.isFinite(value.lat) ? value.lat : ALEGRE_ES_CENTER.lat;
	const safeLng = Number.isFinite(value.lng) ? value.lng : ALEGRE_ES_CENTER.lng;
	const handleMapClick = (0, import_react.useCallback)((ev) => {
		const ll = ev.detail?.latLng;
		if (!ll || !Number.isFinite(ll.lat) || !Number.isFinite(ll.lng)) return;
		onUserPinChange({
			lat: roundCoord(ll.lat),
			lng: roundCoord(ll.lng)
		});
	}, [onUserPinChange]);
	const handleMarkerDrag = (0, import_react.useCallback)((ev) => {
		const coords = extractMarkerLatLng(ev);
		if (coords) onUserPinChange(coords);
	}, [onUserPinChange]);
	const isFailed = apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE;
	const isLoading = apiStatus === APILoadingStatus.LOADING || apiStatus === APILoadingStatus.NOT_LOADED;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: {
			height: "280px",
			width: "100%"
		},
		className: "relative isolate z-0 w-full h-[280px] sm:h-[296px] rounded-xl overflow-hidden border border-[#FFD6BA] bg-[#E8ECEF]",
		children: isFailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#FFF8F3] text-neutral-700 gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-6 h-6 text-[#FF6A00]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-extrabold text-neutral-900",
					children: "Não foi possível carregar o Google Maps agora."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-neutral-600 max-w-xs",
					children: "Verifique sua conexão com a internet ou use o botão de GPS acima para puxar sua localização exata."
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Map$1, {
				defaultCenter: {
					lat: safeLat,
					lng: safeLng
				},
				defaultZoom: 16,
				mapId: "DEMO_MAP_ID",
				renderingType: RenderingType.RASTER,
				gestureHandling: "greedy",
				clickableIcons: false,
				mapTypeControl: true,
				zoomControl: true,
				streetViewControl: false,
				fullscreenControl: false,
				internalUsageAttributionIds: ["gmp_mcp_codeassist_v1_aistudio"],
				style: {
					width: "100%",
					height: "100%"
				},
				onClick: handleMapClick,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleMapPanController, {
					panTarget,
					onPanDone
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvancedMarker, {
					position: {
						lat: safeLat,
						lng: safeLng
					},
					draggable: true,
					onDrag: handleMarkerDrag,
					onDragEnd: handleMarkerDrag,
					title: pinLabel,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center cursor-grab active:cursor-grabbing select-none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-neutral-900/90 text-white text-[10px] font-extrabold leading-tight px-2 py-0.5 rounded-md whitespace-nowrap shadow-md mb-1",
								children: pinLabel
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `w-8 h-8 rounded-full border-2 flex items-center justify-center text-white shadow-lg ${waitingRealLocation ? "bg-slate-500 border-slate-700" : "bg-[#FF6A00] border-white"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 stroke-[2.5]" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2.5 h-1 rounded-full bg-black/30 mt-0.5" })
						]
					})
				})]
			}),
			isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-[15] flex flex-col items-center justify-center bg-[#FFF8F3]/85 backdrop-blur-[1px] gap-2 pointer-events-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 text-[#FF6A00] animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[11px] font-bold text-neutral-700",
					children: "Carregando Google Maps..."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onRecenterClick,
				title: "Centralizar mapa no alfinete",
				className: "absolute right-2.5 top-2.5 z-[20] h-8 px-2.5 rounded-lg bg-white/95 hover:bg-white border border-[#FFD6BA] text-[11px] font-extrabold text-[#FF6A00] inline-flex items-center gap-1 shadow-sm cursor-pointer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, { className: "w-3.5 h-3.5" }), "Centralizar"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute left-2.5 bottom-2.5 z-[20] px-2.5 py-1 rounded-lg bg-white/95 border border-[#FFD6BA] text-[10px] font-bold text-neutral-700 shadow-xs pointer-events-none",
				children: "Toque no local exato ou arraste o alfinete"
			})
		] })
	});
};
var AddressPinMap = ({ value, onChange, requireRealLocation = false, realLocationObtained = false, locationSource = null, onRealLocationObtained, onManualPinChange, pinLabel = "Sua casa aqui", title = "Localização exata no mapa", helperText = "Digite o CEP, puxe o GPS ou toque/arraste o alfinete no mapa se o endereço cair em local diferente." }) => {
	const safeValue = {
		lat: Number.isFinite(value.lat) ? value.lat : ALEGRE_ES_CENTER.lat,
		lng: Number.isFinite(value.lng) ? value.lng : ALEGRE_ES_CENTER.lng
	};
	const hasGoogleMapsKey = Boolean("AIzaSyD6wfmJfkeXSCAC8wPtoEO13Nnz-zS8xDc".trim());
	const [panTarget, setPanTarget] = (0, import_react.useState)(null);
	const [gpsBusy, setGpsBusy] = (0, import_react.useState)(false);
	const [gpsFeedback, setGpsFeedback] = (0, import_react.useState)(null);
	const panSeqRef = (0, import_react.useRef)(0);
	const lastInternalEmitRef = (0, import_react.useRef)(null);
	const prevExternalRef = (0, import_react.useRef)(safeValue);
	const triggerPan = (0, import_react.useCallback)((lat, lng, zoom = 17) => {
		panSeqRef.current += 1;
		setPanTarget({
			lat,
			lng,
			zoom,
			seq: panSeqRef.current
		});
	}, []);
	const emitUserPinChange = (0, import_react.useCallback)((next) => {
		lastInternalEmitRef.current = next;
		onChange(next);
		onManualPinChange?.(next);
	}, [onChange, onManualPinChange]);
	(0, import_react.useEffect)(() => {
		const prev = prevExternalRef.current;
		const changed = Math.abs(safeValue.lat - prev.lat) > 1e-5 || Math.abs(safeValue.lng - prev.lng) > 1e-5;
		prevExternalRef.current = safeValue;
		if (!changed) return;
		const lastInternal = lastInternalEmitRef.current;
		if (lastInternal && Math.abs(safeValue.lat - lastInternal.lat) < 1e-5 && Math.abs(safeValue.lng - lastInternal.lng) < 1e-5) return;
		triggerPan(safeValue.lat, safeValue.lng, 17);
	}, [
		safeValue.lat,
		safeValue.lng,
		triggerPan
	]);
	(0, import_react.useEffect)(() => {
		if (requireRealLocation && !realLocationObtained) setGpsFeedback((prev) => prev?.type === "ok" ? null : prev);
	}, [requireRealLocation, realLocationObtained]);
	const handleUseGps = () => {
		if (typeof navigator === "undefined" || !navigator.geolocation) {
			setGpsFeedback({
				type: "err",
				text: "GPS não disponível neste navegador. Toque diretamente no mapa ou digite o CEP acima."
			});
			return;
		}
		setGpsBusy(true);
		setGpsFeedback(null);
		navigator.geolocation.getCurrentPosition((pos) => {
			const next = {
				lat: roundCoord(pos.coords.latitude),
				lng: roundCoord(pos.coords.longitude)
			};
			if (!isValidNonZeroCoords(next.lat, next.lng)) {
				setGpsBusy(false);
				setGpsFeedback({
					type: "err",
					text: "Coordenadas inválidas retornadas pelo GPS. Tente novamente ou marque no mapa."
				});
				return;
			}
			triggerPan(next.lat, next.lng, 17);
			lastInternalEmitRef.current = next;
			onChange(next);
			onRealLocationObtained?.(next);
			setGpsBusy(false);
			setGpsFeedback({
				type: "ok",
				text: "Localização real puxada com sucesso!"
			});
		}, (err) => {
			setGpsBusy(false);
			const deniedMsg = err?.code === 1 ? "Permissão de GPS negada. Libere a localização ou marque o alfinete diretamente no mapa." : "Não foi possível puxar o GPS agora. Ligue o GPS ou marque o alfinete no mapa.";
			setGpsFeedback({
				type: "err",
				text: deniedMsg
			});
		}, {
			enableHighAccuracy: true,
			timeout: 12e3,
			maximumAge: 0
		});
	};
	const clearPanTarget = (0, import_react.useCallback)(() => setPanTarget(null), []);
	const handleRecenter = (0, import_react.useCallback)(() => triggerPan(safeValue.lat, safeValue.lng, 17), [
		safeValue.lat,
		safeValue.lng,
		triggerPan
	]);
	const waitingRealLocation = requireRealLocation && !realLocationObtained;
	const sourceOkText = gpsFeedback?.type === "ok" ? gpsFeedback.text : realLocationObtained && locationSource === "pin" ? "Alfinete marcado no local exato!" : realLocationObtained && locationSource === "address" ? "Alfinete ajustado para o endereço exato!" : realLocationObtained && locationSource === "cep" ? "Localização puxada pelo CEP (ajuste o alfinete se precisar)!" : realLocationObtained && locationSource === "gps" ? "Localização real puxada pelo GPS!" : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-2xl border p-3 space-y-2.5 ${waitingRealLocation ? "border-amber-300 bg-[#FFFDF9]" : requireRealLocation && realLocationObtained ? "border-emerald-300 bg-emerald-50/25" : "border-[#FFD6BA] bg-[#FFFDFB]"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-extrabold text-neutral-900 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-neutral-500 mt-0.5",
						children: helperText
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: gpsBusy,
					onClick: handleUseGps,
					className: `h-9 px-3 rounded-xl text-[11px] font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-60 transition-colors ${waitingRealLocation ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs w-full sm:w-auto" : "bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00]"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, { className: `w-3.5 h-3.5 ${gpsBusy ? "animate-spin" : ""}` }), gpsBusy ? "Puxando localização real..." : waitingRealLocation ? "Puxar localização real (GPS)" : "Atualizar localização (GPS)"]
				})]
			}),
			waitingRealLocation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-[11px] font-bold text-amber-900 flex items-start gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Digite o ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "CEP" }),
					" acima, toque em",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Puxar localização real (GPS)" }),
					" ou",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "espete o alfinete diretamente no mapa" }),
					" para confirmar o ponto exato."
				] })]
			}),
			gpsFeedback?.type === "err" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-[11px] font-bold text-red-700 flex items-start gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: gpsFeedback.text })]
			}),
			hasGoogleMapsKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleMapPinPicker, {
				value: safeValue,
				panTarget,
				waitingRealLocation,
				pinLabel,
				onUserPinChange: emitUserPinChange,
				onPanDone: clearPanTarget,
				onRecenterClick: handleRecenter
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					height: "280px",
					width: "100%"
				},
				className: "w-full h-[280px] sm:h-[296px] rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] flex flex-col items-center justify-center p-4 text-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-6 h-6 text-[#FF6A00]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold text-neutral-900",
						children: "Chave do Google Maps não configurada neste ambiente."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-neutral-600 max-w-xs",
						children: [
							"Configure a variável ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono",
								children: "VITE_GOOGLE_MAPS_API_KEY"
							}),
							" para exibir o mapa do Google."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 text-[11px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-mono-num text-neutral-600 inline-flex items-center gap-1.5",
					children: [requireRealLocation && realLocationObtained && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Localização: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: safeValue.lat.toFixed(5) }),
						",",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: safeValue.lng.toFixed(5) })
					] })]
				}), sourceOkText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-emerald-700 font-bold",
					children: sourceOkText
				}) : waitingRealLocation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-bold text-amber-800",
					children: "Marque no mapa, informe o CEP ou puxe o GPS"
				}) : null]
			})
		]
	});
};
// src/components/NativeGoogleAuthBridge.tsx
var NativeGoogleAuthBridge = () => {
	const [statusText, setStatusText] = (0, import_react.useState)("Conectando sua conta Google com o BTMFood...");
	const [errorText, setErrorText] = (0, import_react.useState)(null);
	const [showManualButton, setShowManualButton] = (0, import_react.useState)(false);
	const [pendingCallbackUrl, setPendingCallbackUrl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let active = true;
		let fallbackTimer = null;
		(async () => {
			const res = await processCustomTabGoogleRedirectResult();
			if (!active) return;
			if (res.callbackUrl && res.status === "redirected_to_app") {
				setStatusText("Conta Google confirmada! Voltando para o BTMFood...");
				fallbackTimer = window.setTimeout(() => {
					if (active) setPendingCallbackUrl(res.callbackUrl ?? null);
				}, 700);
				return;
			}
			if (res.status === "needs_login") {
				setStatusText("Toque no botão abaixo para continuar com sua conta Google.");
				setShowManualButton(true);
			} else if (res.status === "error") {
				setErrorText(res.message || "Não foi possível concluir o login com Google.");
				setShowManualButton(true);
			}
		})();
		return () => {
			active = false;
			if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
		};
	}, []);
	const handleRetryGoogle = async () => {
		setErrorText(null);
		setPendingCallbackUrl(null);
		setStatusText("Abrindo seleção de conta Google...");
		try {
			await startCustomTabGoogleRedirect();
		} catch {
			setErrorText("Não foi possível abrir o login com Google. Tente novamente.");
			setShowManualButton(true);
		}
	};
	const handleCancel = () => {
		window.location.replace(buildNativeGoogleCallbackUrl({ cancelled: true }));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen w-full bg-[#FF6A00] text-white flex flex-col items-center justify-center p-6 text-center select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-xs flex flex-col items-center space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-36 h-36 flex items-center justify-center btm-splash-logo",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: BTMFOOD_LOGO_URL,
						alt: "BTMFood",
						className: "w-full h-full object-contain"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-extrabold text-white/95 leading-relaxed",
					children: statusText
				}),
				errorText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-full rounded-2xl bg-white/15 border border-white/30 px-4 py-3 text-xs font-bold text-white",
					children: errorText
				}),
				pendingCallbackUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-full space-y-2.5 pt-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: pendingCallbackUrl,
						className: "w-full h-12 rounded-full bg-white text-[#FF6A00] text-sm font-black shadow-md active:scale-[0.98] transition-all inline-flex items-center justify-center",
						children: "Voltar para o BTMFood"
					})
				}),
				showManualButton && !pendingCallbackUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full space-y-2.5 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => void handleRetryGoogle(),
						className: "w-full h-12 rounded-full bg-white text-[#FF6A00] text-sm font-black shadow-md active:scale-[0.98] transition-all cursor-pointer",
						children: "Continuar com Google"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleCancel,
						className: "w-full h-11 rounded-full bg-white/15 border border-white/30 text-white text-xs font-extrabold cursor-pointer",
						children: "Voltar para o BTMFood"
					})]
				})
			]
		})
	});
};
// src/lib/push-client.ts
var DEVICE_ID_STORAGE_KEY = "btm_push_device_id_v1";
var PUSH_ENABLED_STORAGE_KEY = "btm_push_enabled_v1";
var PUSH_PROMPT_ANSWERED_KEY = "btm_push_prompt_answered_v1";
function getOrCreatePushDeviceId() {
	try {
		const existing = window.localStorage.getItem(DEVICE_ID_STORAGE_KEY);
		if (existing && existing.trim().length >= 8) return existing.trim();
		const created = `btm-dev-${typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`}`;
		window.localStorage.setItem(DEVICE_ID_STORAGE_KEY, created);
		return created;
	} catch {
		return `btm-dev-${Date.now().toString(36)}`;
	}
}
function getPushPermissionState() {
	if (typeof window === "undefined" || !("Notification" in window) || !("serviceWorker" in navigator)) return "unsupported";
	return Notification.permission;
}
function isLocalPushEnabled() {
	try {
		if (getPushPermissionState() !== "granted") return false;
		return window.localStorage.getItem(PUSH_ENABLED_STORAGE_KEY) !== "false";
	} catch {
		return false;
	}
}
function setLocalPushEnabled(enabled) {
	try {
		window.localStorage.setItem(PUSH_ENABLED_STORAGE_KEY, enabled ? "true" : "false");
	} catch {}
}
function markPushPromptAnswered() {
	try {
		window.localStorage.setItem(PUSH_PROMPT_ANSWERED_KEY, "1");
	} catch {}
}
function shouldShowFirstVisitPushPrompt() {
	try {
		if (getPushPermissionState() !== "default") return false;
		return window.localStorage.getItem(PUSH_PROMPT_ANSWERED_KEY) !== "1";
	} catch {
		return false;
	}
}
async function getReadyServiceWorkerRegistration() {
	if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return null;
	try {
		let reg = await navigator.serviceWorker.getRegistration("/");
		if (!reg) reg = await navigator.serviceWorker.register("/sw.js", { scope: "/" });
		return await Promise.race([navigator.serviceWorker.ready, new Promise((resolve) => window.setTimeout(() => resolve(reg ?? null), 4e3))]) || reg;
	} catch {
		return null;
	}
}
async function enableClientPushNotifications(options) {
	const permBefore = getPushPermissionState();
	if (permBefore === "unsupported") return {
		ok: false,
		permission: "unsupported",
		error: "Seu navegador não suporta notificações push."
	};
	let permission = permBefore;
	if (permission === "default" && options?.requestPermission !== false) try {
		permission = await Notification.requestPermission();
	} catch {
		permission = Notification.permission;
	}
	markPushPromptAnswered();
	if (permission !== "granted") {
		setLocalPushEnabled(false);
		return {
			ok: false,
			permission,
			error: permission === "denied" ? "As notificações estão bloqueadas nas configurações do navegador." : "Permissão de notificações não concedida."
		};
	}
	const deviceId = getOrCreatePushDeviceId();
	const webPushPublicKey = "";
	const fcmVapidKey = String("BF6ognLOMSXP_uAA8eQVosJwm7-9JSL8gxXEt1ptF8zeFrKlB2U8OQejzN_7dYJl0ev2vQL_Xhr0WbJVv5XEZzY").trim();
	const registration = await getReadyServiceWorkerRegistration();
	let webPushSubscriptionJson = null;
	let fcmToken = null;
	if (registration && "pushManager" in registration && webPushPublicKey);
	if (registration) try {
		const messaging = await getFirebaseMessagingSafe();
		if (messaging) {
			const { getToken } = await __vitePreload(async () => {
				const { getToken } = await import("./vendor-firebase-mI4_row8.js").then((n) => n.t);
				return { getToken };
			}, __vite__mapDeps([3,1]));
			const token = await getToken(messaging, {
				...fcmVapidKey ? { vapidKey: fcmVapidKey } : {},
				serviceWorkerRegistration: registration
			});
			if (token && token.trim()) fcmToken = token.trim();
		}
	} catch {}
	setLocalPushEnabled(true);
	const subscribeBody = JSON.stringify({
		deviceId,
		enabled: true,
		fcmToken,
		webPushSubscription: webPushSubscriptionJson
	});
	try {
		const { executeFirestoreApi } = await __vitePreload(async () => {
			const { executeFirestoreApi } = await Promise.resolve().then(() => firestore_api_exports);
			return { executeFirestoreApi };
		}, void 0);
		await executeFirestoreApi("/api/push/subscribe", {
			method: "POST",
			body: subscribeBody
		});
	} catch {}
	return {
		ok: true,
		permission: "granted"
	};
}
async function disableClientPushNotifications(options) {
	const deviceId = getOrCreatePushDeviceId();
	setLocalPushEnabled(false);
	try {
		const registration = await getReadyServiceWorkerRegistration();
		if (registration && "pushManager" in registration) {
			const existingSub = await registration.pushManager.getSubscription();
			if (existingSub) await existingSub.unsubscribe().catch(() => {});
		}
	} catch {}
	const prefBody = JSON.stringify({
		deviceId,
		enabled: false
	});
	try {
		const { executeFirestoreApi } = await __vitePreload(async () => {
			const { executeFirestoreApi } = await Promise.resolve().then(() => firestore_api_exports);
			return { executeFirestoreApi };
		}, void 0);
		await executeFirestoreApi("/api/push/preference", {
			method: "POST",
			body: prefBody
		});
	} catch {}
	return { ok: true };
}
async function syncPushSubscriptionIfAllowed(options) {
	if (!isLocalPushEnabled()) return;
	await enableClientPushNotifications({
		requestPermission: false,
		bearerToken: options?.bearerToken,
		apiFetch: options?.apiFetch
	}).catch(() => {});
}
async function fetchServerPushPreference(_options) {
	try {
		const deviceId = getOrCreatePushDeviceId();
		const url = `/api/push/preference?deviceId=${encodeURIComponent(deviceId)}`;
		const { executeFirestoreApi } = await __vitePreload(async () => {
			const { executeFirestoreApi } = await Promise.resolve().then(() => firestore_api_exports);
			return { executeFirestoreApi };
		}, void 0);
		return await executeFirestoreApi(url, { method: "GET" });
	} catch {
		return null;
	}
}
function subscribeForegroundPushMessages(onMessageReceived) {
	let unsubscribeFcm = null;
	let cancelled = false;
	(async () => {
		try {
			const messaging = await getFirebaseMessagingSafe();
			if (!messaging || cancelled) return;
			const { onMessage } = await __vitePreload(async () => {
				const { onMessage } = await import("./vendor-firebase-mI4_row8.js").then((n) => n.t);
				return { onMessage };
			}, __vite__mapDeps([3,1]));
			unsubscribeFcm = onMessage(messaging, (payload) => {
				const title = payload.notification?.title || payload.data?.title || "BTMFood - Bora tá na Mesa!";
				const body = payload.notification?.body || payload.data?.body || "Você tem uma atualização no BTMFood.";
				const pedidoId = payload.data?.pedidoId || "";
				const url = payload.data?.url || (pedidoId ? `/cliente?pedido=${pedidoId}` : "/cliente");
				if (isLocalPushEnabled() && "serviceWorker" in navigator) navigator.serviceWorker.ready.then((reg) => reg.showNotification(title, {
					body,
					icon: "/icon-192.png",
					badge: "/icon-192.png",
					tag: pedidoId ? `btm-pedido-${pedidoId}` : `btm-fg-${Date.now()}`,
					data: {
						url,
						pedidoId
					}
				})).catch(() => {});
				onMessageReceived({
					title,
					body,
					pedidoId,
					url
				});
			});
		} catch {}
	})();
	const handleSwMessage = (event) => {
		const data = event.data;
		if (data?.type === "BTM_PUSH_RECEIVED") onMessageReceived({
			title: data.title || "BTMFood",
			body: data.body || "",
			pedidoId: data.pedidoId || "",
			url: data.url || "/cliente"
		});
	};
	if (typeof navigator !== "undefined" && "serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", handleSwMessage);
	return () => {
		cancelled = true;
		if (unsubscribeFcm) unsubscribeFcm();
		if (typeof navigator !== "undefined" && "serviceWorker" in navigator) navigator.serviceWorker.removeEventListener("message", handleSwMessage);
	};
}
// src/lib/termsPdf.ts
function encodePdfWinAnsi(text) {
	let out = "";
	for (let i = 0; i < text.length; i += 1) {
		const code = text.charCodeAt(i);
		if (code === 92) out += "\\\\";
		else if (code === 40) out += "\\(";
		else if (code === 41) out += "\\)";
		else if (code >= 32 && code <= 126) out += text[i];
		else if (code >= 160 && code <= 255) out += `\\${code.toString(8).padStart(3, "0")}`;
		else if (code === 8211 || code === 8212) out += "-";
		else if (code === 8220 || code === 8221) out += "\"";
		else if (code === 8216 || code === 8217) out += "'";
		else if (code === 8226) out += "-";
		else if (code === 8594) out += "->";
		else out += " ";
	}
	return out;
}
function wrapLine(text, maxChars) {
	const words = text.trim().split(/\s+/).filter(Boolean);
	if (words.length === 0) return [""];
	const lines = [];
	let current = "";
	for (const word of words) if (!current) current = word;
	else if (current.length + 1 + word.length <= maxChars) current += ` ${word}`;
	else {
		lines.push(current);
		current = word;
	}
	if (current) lines.push(current);
	return lines;
}
function buildMultiPagePdfBytes(lines) {
	const pageWidth = 595.28;
	const pageHeight = 841.89;
	const marginX = 48;
	const topY = 787.89;
	const bottomY = 56;
	const pagesContent = [];
	let currentStream = "";
	let y = topY;
	const flushPage = () => {
		pagesContent.push(currentStream);
		currentStream = "";
		y = topY;
	};
	for (const item of lines) {
		const lineHeight = item.size * 1.42;
		if (y - lineHeight < bottomY) flushPage();
		const fontKey = item.bold ? "F2" : "F1";
		const encoded = encodePdfWinAnsi(item.text);
		currentStream += `BT /${fontKey} ${item.size} Tf 1 0 0 1 ${marginX} ${y.toFixed(2)} Tm (${encoded}) Tj ET\n`;
		y -= lineHeight + (item.spacingAfter ?? 0);
	}
	if (currentStream || pagesContent.length === 0) pagesContent.push(currentStream);
	const objects = [];
	const pageObjNums = [];
	for (let i = 0; i < pagesContent.length; i += 1) pageObjNums.push(5 + i * 2);
	objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
	objects.push(`2 0 obj\n<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(" ")}] /Count ${pageObjNums.length} >>\nendobj\n`);
	objects.push("3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n");
	objects.push("4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n");
	for (let i = 0; i < pagesContent.length; i += 1) {
		const pageNum = 5 + i * 2;
		const contentNum = 6 + i * 2;
		const fullStream = pagesContent[i] + `BT /F1 8 Tf 1 0 0 1 ${marginX} 28 Tm (${encodePdfWinAnsi(`BTMFood - Bora Tá na Mesa | Documento oficial de adesão | Página ${i + 1} de ${pagesContent.length}`)}) Tj ET\n`;
		objects.push(`${pageNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentNum} 0 R >>\nendobj\n`);
		objects.push(`${contentNum} 0 obj\n<< /Length ${fullStream.length} >>\nstream\n${fullStream}endstream\nendobj\n`);
	}
	let pdf = "%PDF-1.4\n";
	const offsets = [0];
	for (const obj of objects) {
		offsets.push(pdf.length);
		pdf += obj;
	}
	const xrefOffset = pdf.length;
	pdf += `xref\n0 ${objects.length + 1}\n`;
	pdf += "0000000000 65535 f \n";
	for (let i = 1; i < offsets.length; i += 1) pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
	pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
	const bytes = new Uint8Array(pdf.length);
	for (let i = 0; i < pdf.length; i += 1) bytes[i] = pdf.charCodeAt(i) & 255;
	return bytes;
}
function downloadTermsPdf(params) {
	const isLoja = params.type === "LOJA";
	const clauses = resolveTermsClauses(params.customTermsText, isLoja ? BTMFOOD_TERMO_LOJA : BTMFOOD_TERMO_ENTREGADOR);
	const todayStr = (/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR");
	const lines = [
		{
			text: isLoja ? "BTMFOOD - TERMO DE PARCERIA E ADESÃO DA LOJA" : "BTMFOOD - TERMO DE ADESÃO DO ENTREGADOR PARCEIRO",
			size: 14,
			bold: true,
			spacingAfter: 6
		},
		{
			text: `Data de emissão: ${todayStr}`,
			size: 10,
			spacingAfter: 8
		},
		{
			text: isLoja ? `Loja: ${params.nome?.trim() || "________________________________________"}` : `Entregador: ${params.nome?.trim() || "________________________________________"}`,
			size: 10,
			bold: true,
			spacingAfter: 2
		}
	];
	if (isLoja) lines.push({
		text: `Proprietário / Representante: ${params.proprietarioNome?.trim() || "__________________________________"}`,
		size: 10,
		spacingAfter: 2
	});
	else if (params.tipoVeiculo) lines.push({
		text: `Meio de entrega: ${params.tipoVeiculo}`,
		size: 10,
		spacingAfter: 2
	});
	lines.push({
		text: `${isLoja ? "CPF / CNPJ" : "CPF"}: ${params.documento?.trim() || "__________________________"}   |   Telefone: ${params.telefone?.trim() || "_____________________"}`,
		size: 10,
		spacingAfter: 2
	}, {
		text: `E-mail: ${params.email?.trim() || "________________________________________"}`,
		size: 10,
		spacingAfter: 12
	}, {
		text: "CLÁUSULAS E COMPROMISSOS:",
		size: 11,
		bold: true,
		spacingAfter: 6
	});
	clauses.forEach((clause, idx) => {
		const wrapped = wrapLine(`${idx + 1}. ${clause}`, 86);
		wrapped.forEach((line, lineIdx) => {
			lines.push({
				text: line,
				size: 10,
				spacingAfter: lineIdx === wrapped.length - 1 ? 5 : 0
			});
		});
	});
	lines.push({
		text: "",
		size: 10,
		spacingAfter: 14
	}, {
		text: "Declaro que li, compreendi e concordo integralmente com todas as cláusulas acima, comprometendo-me a cumprir as regras do aplicativo BTMFood.",
		size: 10,
		bold: true,
		spacingAfter: 24
	}, {
		text: "____________________________________________________________",
		size: 10,
		spacingAfter: 4
	}, {
		text: isLoja ? "Assinatura do Proprietário ou Representante Legal (igual ao RG/Identidade)" : "Assinatura do Entregador Parceiro",
		size: 9,
		bold: true,
		spacingAfter: 12
	}, {
		text: `Local e data: ____________________________, ${todayStr}`,
		size: 10,
		spacingAfter: 4
	});
	const bytes = buildMultiPagePdfBytes(lines);
	const pdfBuffer = new ArrayBuffer(bytes.byteLength);
	new Uint8Array(pdfBuffer).set(bytes);
	const blob = new Blob([pdfBuffer], { type: "application/pdf" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = isLoja ? "Termo_Parceria_Loja_BTMFood.pdf" : "Termo_Entregador_BTMFood.pdf";
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	window.setTimeout(() => URL.revokeObjectURL(url), 4e3);
}
async function readValidatedUploadFile(file, options) {
	const mime = (file.type || "").toLowerCase();
	const allowedImageTypes = [
		"image/jpeg",
		"image/jpg",
		"image/png",
		"image/webp"
	];
	if (mime === "application/pdf") {
		if (!options.allowPdf) throw new Error("Envie uma imagem JPG, PNG ou WEBP.");
		const maxPdf = options.maxPdfBytes ?? 22e5;
		if (file.size > maxPdf) throw new Error("O PDF deve ter no máximo 2 MB.");
		const dataUrl = await new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = () => resolve(String(reader.result || ""));
			reader.onerror = () => reject(/* @__PURE__ */ new Error("Não foi possível ler o arquivo PDF."));
			reader.readAsDataURL(file);
		});
		if (!dataUrl.startsWith("data:application/pdf;base64,")) throw new Error("Arquivo PDF inválido.");
		return {
			dataUrl,
			fileName: file.name || "documento.pdf"
		};
	}
	if (!allowedImageTypes.includes(mime)) throw new Error(options.allowPdf ? "Formato não aceito. Envie PDF, JPG, PNG ou WEBP." : "Formato não aceito. Envie uma imagem JPG, PNG ou WEBP.");
	if (file.size > 8e6) throw new Error("A imagem deve ter no máximo 8 MB.");
	const rawDataUrl = await new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result || ""));
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Não foi possível ler a imagem."));
		reader.readAsDataURL(file);
	});
	const maxDim = options.maxImageDim ?? 1100;
	return {
		dataUrl: await new Promise((resolve, reject) => {
			const img = new Image();
			img.onload = () => {
				const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
				const w = Math.max(1, Math.round(img.width * scale));
				const h = Math.max(1, Math.round(img.height * scale));
				const canvas = document.createElement("canvas");
				canvas.width = w;
				canvas.height = h;
				const ctx = canvas.getContext("2d");
				if (!ctx) {
					resolve(rawDataUrl);
					return;
				}
				ctx.drawImage(img, 0, 0, w, h);
				resolve((options.preserveTransparency && mime === "image/png" ? "image/png" : "image/jpeg") === "image/png" ? canvas.toDataURL("image/png") : canvas.toDataURL("image/jpeg", .82));
			};
			img.onerror = () => reject(/* @__PURE__ */ new Error("Imagem inválida ou corrompida."));
			img.src = rawDataUrl;
		}),
		fileName: file.name || "imagem.jpg"
	};
}
// src/lib/lojaOrderBellAudio.ts
var LOJA_NOTIF_TAG = "btm-loja-new-order-bell";
var LOJA_BELL_ENABLED_STORAGE_KEY = "btm_loja_bell_enabled_v1";
var LOJA_BELL_REPEAT_MS = 6500;
var LOJA_BELL_VIBRATION = [
	220,
	100,
	220,
	100,
	280
];
var audioCtx = null;
var htmlAudioEl = null;
var cachedBellWavUrl = null;
var activeRunId = 0;
var repeatTimerId = null;
var activeNodes = [];
/**
* A campainha do App da Loja fica SEMPRE ATIVADA (não pode ser desligada pela loja).
*/
function isLojaBellEnabled() {
	if (typeof window !== "undefined") try {
		if (window.localStorage.getItem(LOJA_BELL_ENABLED_STORAGE_KEY) !== "1") window.localStorage.setItem(LOJA_BELL_ENABLED_STORAGE_KEY, "1");
	} catch {}
	return true;
}
function getAudioContextConstructor() {
	if (typeof window === "undefined") return null;
	const w = window;
	return window.AudioContext || w.webkitAudioContext || null;
}
function ensureLojaAudioContext() {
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
* Gera em memória um WAV PCM real da campainha de restaurante de 3 sininhos (DING! DING! DING!)
* para o fallback HTML5 <audio> funcionar mesmo se o AudioContext for bloqueado ou suspenso.
*/
function getOrCreateBellWavUrl() {
	if (cachedBellWavUrl) return cachedBellWavUrl;
	if (typeof window === "undefined" || typeof Blob === "undefined") return null;
	try {
		const sampleRate = 22050;
		const numSamples = Math.floor(sampleRate * 2.05);
		const buffer = /* @__PURE__ */ new ArrayBuffer(90448);
		const view = new DataView(buffer);
		const writeStr = (offset, str) => {
			for (let i = 0; i < str.length; i += 1) view.setUint8(offset + i, str.charCodeAt(i));
		};
		writeStr(0, "RIFF");
		view.setUint32(4, 90440, true);
		writeStr(8, "WAVE");
		writeStr(12, "fmt ");
		view.setUint32(16, 16, true);
		view.setUint16(20, 1, true);
		view.setUint16(22, 1, true);
		view.setUint32(24, sampleRate, true);
		view.setUint32(28, sampleRate * 2, true);
		view.setUint16(32, 2, true);
		view.setUint16(34, 16, true);
		writeStr(36, "data");
		view.setUint32(40, numSamples * 2, true);
		const bellHz = 1975.53;
		const strikes = [
			{
				start: 0,
				decay: .45
			},
			{
				start: .3,
				decay: .45
			},
			{
				start: .6,
				decay: 1.25
			}
		];
		const partials = [
			{
				ratio: 1,
				amp: .45,
				decayScale: 1
			},
			{
				ratio: 2,
				amp: .22,
				decayScale: .62
			},
			{
				ratio: 2.756,
				amp: .17,
				decayScale: .44
			},
			{
				ratio: 4.07,
				amp: .09,
				decayScale: .26
			}
		];
		for (let i = 0; i < numSamples; i += 1) {
			const t = i / sampleRate;
			let sample = 0;
			for (const s of strikes) {
				const dt = t - s.start;
				if (dt < 0) continue;
				const attack = Math.min(1, dt / .004);
				for (const p of partials) {
					const tau = Math.max(.03, s.decay * p.decayScale * .36);
					const env = attack * Math.exp(-dt / tau);
					if (env > 5e-4) sample += p.amp * env * Math.sin(2 * Math.PI * bellHz * p.ratio * dt);
				}
			}
			const clamped = Math.max(-.98, Math.min(.98, sample));
			view.setInt16(44 + i * 2, Math.round(clamped * 32767), true);
		}
		const blob = new Blob([buffer], { type: "audio/wav" });
		cachedBellWavUrl = URL.createObjectURL(blob);
		return cachedBellWavUrl;
	} catch {
		return null;
	}
}
function ensureHtmlBellAudio() {
	if (typeof window === "undefined" || typeof Audio === "undefined") return null;
	const url = getOrCreateBellWavUrl();
	if (!url) return null;
	if (!htmlAudioEl) {
		htmlAudioEl = new Audio(url);
		htmlAudioEl.preload = "auto";
		htmlAudioEl.volume = 1;
	}
	return htmlAudioEl;
}
function stopHtmlBellAudio() {
	if (!htmlAudioEl) return;
	try {
		htmlAudioEl.pause();
		htmlAudioEl.currentTime = 0;
	} catch {}
}
/**
* Desbloqueia o AudioContext e o elemento <audio> no primeiro gesto/toque do lojista.
*/
function unlockLojaBellAudio() {
	const ctx = ensureLojaAudioContext();
	if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
	const el = ensureHtmlBellAudio();
	if (el) try {
		el.load();
	} catch {}
}
function clearRepeatTimer() {
	if (repeatTimerId !== null) {
		window.clearTimeout(repeatTimerId);
		repeatTimerId = null;
	}
}
function disconnectActiveNodes() {
	for (const node of activeNodes) try {
		if ("stop" in node && typeof node.stop === "function") node.stop();
		node.disconnect();
	} catch {}
	activeNodes = [];
}
function triggerLojaVibration() {
	if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") try {
		navigator.vibrate(LOJA_BELL_VIBRATION);
	} catch {}
}
function stopLojaVibration() {
	if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") try {
		navigator.vibrate(0);
	} catch {}
}
function setLojaMediaSession(active, subtitle) {
	if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
	try {
		if (active) {
			if (typeof MediaMetadata !== "undefined") navigator.mediaSession.metadata = new MediaMetadata({
				title: "Novo pedido chegou! · BTMFood Loja",
				artist: subtitle || "Abra o App Loja para aceitar o pedido",
				album: "BTMFood Negócios",
				artwork: [{
					src: "/pwa-negocios-192x192.png",
					sizes: "192x192",
					type: "image/png"
				}, {
					src: "/pwa-negocios-512x512.png",
					sizes: "512x512",
					type: "image/png"
				}]
			});
			navigator.mediaSession.playbackState = "playing";
		} else navigator.mediaSession.playbackState = "none";
	} catch {}
}
/**
* Solicita permissão de notificação do navegador/PWA para avisos em segundo plano.
*/
async function requestLojaNotificationPermission() {
	if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";
	if (Notification.permission === "granted") return "granted";
	try {
		return await Notification.requestPermission();
	} catch {
		return Notification.permission;
	}
}
function getLojaNotificationPermission() {
	if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";
	return Notification.permission;
}
/**
* Exibe notificação nativa/Service Worker mesmo quando o App Loja está em segundo plano.
*/
async function showLojaNewOrderNotification(params) {
	if (!isLojaBellEnabled()) return;
	if (typeof window === "undefined" || !("Notification" in window) || Notification.permission !== "granted") return;
	const title = params.title || "Novo pedido chegou! · BTMFood Loja";
	const tag = params.pedidoId ? `${LOJA_NOTIF_TAG}-${params.pedidoId}` : LOJA_NOTIF_TAG;
	try {
		if ("serviceWorker" in navigator) {
			let reg = await navigator.serviceWorker.getRegistration("/");
			if (!reg) reg = await navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => void 0);
			const targetReg = await Promise.race([navigator.serviceWorker.ready, new Promise((resolve) => window.setTimeout(() => resolve(reg), 2e3))]) || reg;
			if (targetReg && typeof targetReg.showNotification === "function") {
				await targetReg.showNotification(title, {
					body: params.body,
					icon: "/pwa-negocios-192x192.png",
					badge: "/pwa-negocios-192x192.png",
					vibrate: LOJA_BELL_VIBRATION,
					requireInteraction: true,
					renotify: true,
					silent: false,
					tag,
					data: {
						url: "/negocios",
						type: "LOJA_NEW_ORDER",
						pedidoId: params.pedidoId
					}
				});
				return;
			}
		}
		new Notification(title, {
			body: params.body,
			icon: "/pwa-negocios-192x192.png",
			tag
		});
	} catch {}
}
function clearLojaNotifications() {
	if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
	navigator.serviceWorker.ready.then(async (reg) => {
		if (!reg || typeof reg.getNotifications !== "function") return;
		(await reg.getNotifications()).filter((n) => typeof n.tag === "string" && n.tag.startsWith(LOJA_NOTIF_TAG)).forEach((n) => n.close());
	}).catch(() => {});
}
function scheduleSingleServiceBellStrike(ctx, masterGain, startTime, fundamentalHz, tailSeconds) {
	const partials = [
		{
			ratio: 1,
			gain: .48,
			decay: tailSeconds
		},
		{
			ratio: 2,
			gain: .24,
			decay: tailSeconds * .62
		},
		{
			ratio: 2.756,
			gain: .19,
			decay: tailSeconds * .45
		},
		{
			ratio: 4.07,
			gain: .11,
			decay: tailSeconds * .28
		},
		{
			ratio: 5.404,
			gain: .06,
			decay: tailSeconds * .15
		}
	];
	for (const p of partials) {
		const osc = ctx.createOscillator();
		const env = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(fundamentalHz * p.ratio, startTime);
		env.gain.setValueAtTime(1e-4, startTime);
		env.gain.linearRampToValueAtTime(p.gain, startTime + .004);
		env.gain.exponentialRampToValueAtTime(1e-4, startTime + p.decay);
		osc.connect(env);
		env.connect(masterGain);
		osc.start(startTime);
		osc.stop(startTime + p.decay + .03);
		activeNodes.push(osc, env);
	}
	const strikeOsc = ctx.createOscillator();
	const strikeGain = ctx.createGain();
	strikeOsc.type = "triangle";
	strikeOsc.frequency.setValueAtTime(fundamentalHz * 3.15, startTime);
	strikeOsc.frequency.exponentialRampToValueAtTime(fundamentalHz * 1.6, startTime + .018);
	strikeGain.gain.setValueAtTime(1e-4, startTime);
	strikeGain.gain.linearRampToValueAtTime(.28, startTime + .0015);
	strikeGain.gain.exponentialRampToValueAtTime(1e-4, startTime + .024);
	strikeOsc.connect(strikeGain);
	strikeGain.connect(masterGain);
	strikeOsc.start(startTime);
	strikeOsc.stop(startTime + .03);
	activeNodes.push(strikeOsc, strikeGain);
}
async function playHtmlAudioFallbackOnce(runId) {
	if (runId !== activeRunId) return false;
	const el = ensureHtmlBellAudio();
	if (!el) return false;
	try {
		el.pause();
		el.currentTime = 0;
		el.volume = 1;
		await el.play();
		triggerLojaVibration();
		await new Promise((resolve) => {
			window.setTimeout(resolve, 2050);
		});
		return runId === activeRunId;
	} catch {
		return false;
	}
}
/**
* Toca a campainha clássica de restaurante com 3 sininhos (DING! DING! DING!).
* Tenta primeiro via HTML5 <audio> WAV (mais confiável em mobile/segundo plano) com fallback Web Audio API.
*/
async function playThreeBellChimeOnce(runId) {
	if (runId !== activeRunId) return false;
	const ctx = ensureLojaAudioContext();
	if (ctx) {
		if (ctx.state === "suspended") try {
			await ctx.resume();
		} catch {}
		if (runId === activeRunId && ctx.state === "running") try {
			disconnectActiveNodes();
			stopHtmlBellAudio();
			const masterGain = ctx.createGain();
			masterGain.gain.setValueAtTime(.95, ctx.currentTime);
			masterGain.connect(ctx.destination);
			activeNodes.push(masterGain);
			const now = ctx.currentTime + .02;
			const bellHz = 1975.53;
			scheduleSingleServiceBellStrike(ctx, masterGain, now + 0, bellHz, .55);
			scheduleSingleServiceBellStrike(ctx, masterGain, now + .3, bellHz, .55);
			scheduleSingleServiceBellStrike(ctx, masterGain, now + .6, bellHz, 1.35);
			triggerLojaVibration();
			await new Promise((resolve) => {
				window.setTimeout(resolve, 2050);
			});
			return runId === activeRunId;
		} catch {}
	}
	return await playHtmlAudioFallbackOnce(runId);
}
/**
* Toca a campainha de 3 sininhos 1 vez (ao ativar ou testar a campainha).
*/
async function playLojaRestaurantBellTest() {
	stopLojaOrderBellAlert();
	unlockLojaBellAudio();
	const runId = activeRunId;
	const played = await playThreeBellChimeOnce(runId);
	if (runId === activeRunId);
	return played;
}
/**
* Para a campainha, vibração e limpa notificações pendentes.
*/
function stopLojaOrderBellAlert() {
	activeRunId += 1;
	clearRepeatTimer();
	disconnectActiveNodes();
	stopHtmlBellAudio();
	stopLojaVibration();
	setLojaMediaSession(false);
	clearLojaNotifications();
}
/**
* Dispara o alerta de novo pedido da loja (somente se a campainha estiver ativada):
* - Toca a campainha de restaurante de 3 sininhos (DING! DING! DING!)
* - Envia notificação nativa/Service Worker (funciona em segundo plano / tela bloqueada)
* - Vibra e repete a cada 6,5 segundos até o lojista aceitar, recusar ou silenciar
*/
async function startLojaNewOrderBellAlert(params) {
	if (!isLojaBellEnabled()) {
		stopLojaOrderBellAlert();
		return;
	}
	stopLojaOrderBellAlert();
	unlockLojaBellAudio();
	const runId = activeRunId;
	setLojaMediaSession(true, params.subtitle);
	showLojaNewOrderNotification({
		body: params.subtitle,
		pedidoId: params.pedidoId
	});
	while (runId === activeRunId && isLojaBellEnabled()) {
		await playThreeBellChimeOnce(runId);
		if (runId !== activeRunId || !isLojaBellEnabled()) break;
		if (!await new Promise((resolve) => {
			if (runId !== activeRunId || !isLojaBellEnabled()) {
				resolve(false);
				return;
			}
			clearRepeatTimer();
			repeatTimerId = window.setTimeout(() => {
				repeatTimerId = null;
				resolve(runId === activeRunId && isLojaBellEnabled());
			}, LOJA_BELL_REPEAT_MS);
		}) || runId !== activeRunId || !isLojaBellEnabled()) break;
	}
}
// src/lib/firestore-maintenance.ts
var MAINTENANCE_DOC_PATH = "settings/config";
/**
* Escuta em tempo real o campo `maintenanceMode` no documento Firestore `settings/config`.
* Só conecta o listener quando o usuário está autenticado no Firebase Auth.
*/
function subscribeMaintenanceModeFirestore(onUpdate) {
	if (!auth.currentUser) {
		onUpdate(false);
		return () => {};
	}
	const configRef = doc(db, "settings", "config");
	return onSnapshot(configRef, (snapshot) => {
		if (!snapshot.exists()) {
			onUpdate(false);
			return;
		}
		const data = snapshot.data();
		onUpdate(Boolean(data?.maintenanceMode));
	}, (error) => {
		if (!auth.currentUser) return;
		const errInfo = buildFirestoreErrorInfo(error, OperationType.GET, MAINTENANCE_DOC_PATH);
		console.error("Firestore Error: ", JSON.stringify(errInfo));
	});
}
/**
* Salva o estado do modo manutenção diretamente no Firestore em `settings/config` (`maintenanceMode`).
*/
async function setMaintenanceModeFirestore(active) {
	const nextValue = Boolean(active);
	const configRef = doc(db, "settings", "config");
	try {
		await setDoc(configRef, { maintenanceMode: nextValue }, { merge: true });
		return nextValue;
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, MAINTENANCE_DOC_PATH);
	}
}
// src/lib/firestore-bootstrap.ts
var FIRESTORE_BOOTSTRAP_COLLECTIONS = [
	"lojas",
	"entregadores",
	"entregadorLogins",
	"clientes",
	"colaboradores",
	"pedidos",
	"pedidoMensagens",
	"cupons",
	"notificacoes",
	"feedbacks",
	"socios",
	"registros",
	"configuracoes",
	"chamadosSuporte"
];
var SENTINEL_DOC_ID = "_init";
var COLLECTION_READ_LIMIT = 500;
var initialCollectionsEnsured = false;
function createEmptyBootstrapData(maintenanceMode = false) {
	return {
		maintenanceMode,
		lojas: [],
		entregadores: [],
		entregadorLogins: [],
		clientes: [],
		colaboradores: [],
		pedidos: [],
		pedidoMensagens: [],
		cupons: [],
		notificacoes: [],
		feedbacks: [],
		socios: [],
		registros: [],
		configuracoes: [],
		chamadosSuporte: []
	};
}
function isSentinelDoc(snap) {
	if (snap.id === SENTINEL_DOC_ID) return true;
	const raw = snap.data();
	return Boolean(raw && raw._initialized === true);
}
function mapCollectionDocs(docs) {
	const result = [];
	for (const snap of docs) {
		if (isSentinelDoc(snap)) continue;
		const raw = snap.data();
		const numericDocId = Number(snap.id);
		const id = typeof raw.id === "number" && Number.isFinite(raw.id) ? raw.id : Number.isInteger(numericDocId) && numericDocId > 0 ? numericDocId : snap.id;
		result.push({
			...raw,
			id
		});
	}
	return result;
}
async function ensureInitialEmptyCollections(params) {
	if (initialCollectionsEnsured) return;
	if (!auth.currentUser) return;
	if (params.collectionsInitialized && params.emptyCollections.length === 0) {
		initialCollectionsEnsured = true;
		return;
	}
	initialCollectionsEnsured = true;
	const configPayload = {
		collectionsInitialized: true,
		updatedAt: serverTimestamp()
	};
	if (!params.configExists) configPayload.maintenanceMode = false;
	try {
		const batch = writeBatch(db);
		batch.set(doc(db, "settings", "config"), configPayload, { merge: true });
		for (const colName of params.emptyCollections) batch.set(doc(db, colName, SENTINEL_DOC_ID), {
			_initialized: true,
			createdAt: serverTimestamp()
		}, { merge: true });
		await batch.commit();
		return;
	} catch (batchErr) {
		console.warn("Firestore initial batch skipped, attempting per-collection init:", JSON.stringify(buildFirestoreErrorInfo(batchErr, OperationType.WRITE, "settings/config")));
	}
	await Promise.allSettled([setDoc(doc(db, "settings", "config"), configPayload, { merge: true }), ...params.emptyCollections.map((colName) => setDoc(doc(db, colName, SENTINEL_DOC_ID), {
		_initialized: true,
		createdAt: serverTimestamp()
	}, { merge: true }))]);
}
/**
* Carrega todos os dados do painel diretamente do Cloud Firestore (sem API de servidor).
* Quando o Firestore está vazio, inicializa as coleções iniciais vazias e retorna arrays vazios normalmente.
*/
async function loadBootstrapFromFirestore() {
	if (!auth.currentUser) return createEmptyBootstrapData(false);
	let maintenanceMode = false;
	let configExists = false;
	let collectionsInitialized = false;
	try {
		const configSnap = await getDoc(doc(db, "settings", "config"));
		if (configSnap.exists()) {
			configExists = true;
			const cfg = configSnap.data();
			maintenanceMode = Boolean(cfg?.maintenanceMode);
			collectionsInitialized = cfg?.collectionsInitialized === true;
		}
	} catch (err) {
		console.warn("Firestore read settings/config warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.GET, "settings/config")));
	}
	const bootstrap = createEmptyBootstrapData(maintenanceMode);
	const emptyCollections = [];
	const reads = await Promise.allSettled(FIRESTORE_BOOTSTRAP_COLLECTIONS.map(async (colName) => {
		const q = query(collection(db, colName), limit(COLLECTION_READ_LIMIT));
		return {
			colName,
			snap: await getDocs(q)
		};
	}));
	for (let i = 0; i < reads.length; i++) {
		const colName = FIRESTORE_BOOTSTRAP_COLLECTIONS[i];
		const settled = reads[i];
		if (settled.status === "fulfilled") {
			const { snap } = settled.value;
			if (snap.empty) emptyCollections.push(colName);
			const mappedDocs = mapCollectionDocs(snap.docs);
			bootstrap[colName] = colName === "lojas" ? mappedDocs.map((l) => normalizeLojaOnlineStatus(l)) : mappedDocs;
		} else {
			console.warn(`Firestore read ${colName} warning:`, JSON.stringify(buildFirestoreErrorInfo(settled.reason, OperationType.LIST, colName)));
			bootstrap[colName] = [];
		}
	}
	if (auth.currentUser && (!configExists || !collectionsInitialized || emptyCollections.length > 0)) ensureInitialEmptyCollections({
		configExists,
		collectionsInitialized,
		emptyCollections
	});
	return bootstrap;
}
/**
* Carrega a vitrine pública de lojas diretamente do Firestore (somente leitura, sem API de servidor).
*/
async function loadPublicCatalogFromFirestore() {
	const empty = createEmptyBootstrapData(false);
	if (!auth.currentUser) return empty;
	try {
		const q = query(collection(db, "lojas"), limit(200));
		const rawLojas = mapCollectionDocs((await getDocs(q)).docs);
		return {
			...empty,
			lojas: rawLojas.map((l) => normalizeLojaOnlineStatus(l))
		};
	} catch (err) {
		console.warn("Firestore public catalog warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, "lojas")));
		return empty;
	}
}
var INTERNAL_ADM_CONFIG_KEYS = /* @__PURE__ */ new Set([
	"caixa_movimentacoes",
	"caixa_pin_seguranca",
	"caixa_reset_at",
	"atendimento_saldo_movs",
	"cartoes_presente_btm",
	"wallet_topups_mp",
	"order_mp_payments",
	"driver_vehicle_change_requests"
]);
function normIdentityEmail(v) {
	return String(v ?? "").trim().toLowerCase();
}
function recordMatchesIdentity(rec, id) {
	if (id.targetId && Number(rec.id) === Number(id.targetId)) return true;
	if (id.uid && (String(rec.uid || "") === id.uid || String(rec.authUid || "") === id.uid)) return true;
	const emailNorm = normIdentityEmail(id.email);
	if (emailNorm && (normIdentityEmail(rec.email) === emailNorm || normIdentityEmail(rec.authEmail) === emailNorm)) return true;
	return false;
}
/**
* Isolamento estrito de dados por portal (Cliente / Loja / Entregador / ADM):
* - ADM: acesso completo.
* - Cliente: só vê próprio saldo/pedidos; remove financeiro/Pix/CPF de lojas e entregadores e dados internos do ADM.
* - Loja: só vê saldo/pedidos das próprias filiais; remove saldo/Pix/CPF de outras lojas, clientes e entregadores.
* - Entregador: só vê próprio saldo/perfil e pedidos atribuídos/disponíveis; remove COMPLETAMENTE
*   valorApp, taxaLoja, taxaEntrega e valorLoja para nunca vazar quanto o app ganha nem em memória.
*/
function sanitizeBootstrapForPortal(data, identity) {
	if (identity.portal === "ADM") return data;
	const safeConfigs = data.configuracoes.filter((c) => !INTERNAL_ADM_CONFIG_KEYS.has(String(c.chave || "").trim()));
	if (identity.portal === "CLIENTE") {
		const ownedClientes = data.clientes.filter((c) => recordMatchesIdentity(c, identity));
		const ownedCliIds = new Set(ownedClientes.map((c) => Number(c.id)));
		if (identity.targetId) ownedCliIds.add(Number(identity.targetId));
		const scopedPedidos = data.pedidos.filter((p) => p.clienteId !== null && p.clienteId !== void 0 && ownedCliIds.has(Number(p.clienteId))).map((p) => ({
			...p,
			valorApp: "0.00",
			taxaLoja: "0.00",
			valorLoja: "0.00",
			valorEntregador: "0.00"
		}));
		const scopedPedidoIds = new Set(scopedPedidos.map((p) => Number(p.id)));
		const publicLojas = data.lojas.map((l) => ({
			...l,
			saldoReceber: "0.00",
			saldoDevedor: "0.00",
			totalPago: "0.00",
			pix: "",
			cnpj: "",
			cpf: "",
			comissaoPct: ""
		}));
		const publicEntregadores = data.entregadores.map((e) => ({
			...e,
			cpf: "",
			telefone: "",
			email: "",
			pix: "",
			cnh: "",
			crlv: "",
			fotoRosto: "",
			dispositivosConfiaveis: [],
			saldoReceber: "0.00",
			saldoDevedor: "0.00",
			totalPago: "0.00"
		}));
		return {
			...data,
			lojas: publicLojas,
			entregadores: publicEntregadores,
			entregadorLogins: [],
			clientes: ownedClientes,
			colaboradores: [],
			pedidos: scopedPedidos,
			pedidoMensagens: data.pedidoMensagens.filter((m) => scopedPedidoIds.has(Number(m.pedidoId))),
			socios: [],
			registros: [],
			configuracoes: safeConfigs
		};
	}
	if (identity.portal === "LOJA") {
		const ownedLojaIds = /* @__PURE__ */ new Set();
		for (const l of data.lojas) if (recordMatchesIdentity(l, identity)) ownedLojaIds.add(Number(l.id));
		if (identity.targetId) ownedLojaIds.add(Number(identity.targetId));
		const scopedLojas = data.lojas.map((l) => {
			if (ownedLojaIds.has(Number(l.id))) return l;
			return {
				...l,
				saldoReceber: "0.00",
				saldoDevedor: "0.00",
				totalPago: "0.00",
				pix: "",
				cnpj: "",
				cpf: "",
				email: "",
				telefone: ""
			};
		});
		const scopedPedidos = data.pedidos.filter((p) => ownedLojaIds.has(Number(p.lojaId)));
		const scopedPedidoIds = new Set(scopedPedidos.map((p) => Number(p.id)));
		const relatedClientIds = /* @__PURE__ */ new Set();
		for (const p of scopedPedidos) if (p.clienteId) relatedClientIds.add(Number(p.clienteId));
		const scopedClientes = data.clientes.filter((c) => relatedClientIds.has(Number(c.id))).map((c) => ({
			...c,
			cpf: "",
			saldoCreditos: "0.00"
		}));
		const scopedEntregadores = data.entregadores.map((e) => ({
			...e,
			cpf: "",
			pix: "",
			cnh: "",
			crlv: "",
			fotoRosto: "",
			dispositivosConfiaveis: [],
			saldoReceber: "0.00",
			saldoDevedor: "0.00",
			totalPago: "0.00"
		}));
		return {
			...data,
			lojas: scopedLojas,
			entregadores: scopedEntregadores,
			entregadorLogins: [],
			clientes: scopedClientes,
			colaboradores: [],
			pedidos: scopedPedidos,
			pedidoMensagens: data.pedidoMensagens.filter((m) => scopedPedidoIds.has(Number(m.pedidoId))),
			socios: [],
			registros: [],
			configuracoes: safeConfigs
		};
	}
	const ownedEntIds = /* @__PURE__ */ new Set();
	for (const e of data.entregadores) if (recordMatchesIdentity(e, identity)) ownedEntIds.add(Number(e.id));
	if (identity.targetId) ownedEntIds.add(Number(identity.targetId));
	const scopedEntregadores = data.entregadores.filter((e) => ownedEntIds.has(Number(e.id)));
	const scopedPedidos = data.pedidos.filter((p) => {
		if (p.entregadorId && ownedEntIds.has(Number(p.entregadorId))) return true;
		if (p.chamadaEntregadorId && ownedEntIds.has(Number(p.chamadaEntregadorId))) return true;
		if (p.entregadorOrigem !== "PROPRIO" && !p.entregadorId && (p.status === "AGUARDANDO_ENTREGADOR" || p.status === "PRONTO")) return true;
		return false;
	}).map((p) => sanitizePedidoForDriver({
		...p,
		valorApp: "0.00",
		taxaLoja: "0.00",
		taxaEntrega: "0.00",
		valorLoja: "0.00",
		subtotal: "0.00",
		valorTotal: p.formaPagamento === "DINHEIRO" ? p.valorTotal : "0.00"
	}));
	const scopedPedidoIds = new Set(scopedPedidos.map((p) => Number(p.id)));
	const revealedPedidoIds = /* @__PURE__ */ new Set();
	const relatedClientIds = /* @__PURE__ */ new Set();
	const revealedClientIds = /* @__PURE__ */ new Set();
	for (const p of scopedPedidos) {
		const pid = Number(p.id);
		const cid = p.clienteId ? Number(p.clienteId) : 0;
		if (cid) relatedClientIds.add(cid);
		if (canDriverSeeCustomerName(p)) {
			revealedPedidoIds.add(pid);
			if (cid) revealedClientIds.add(cid);
		}
	}
	const scopedLojas = data.lojas.map((l) => ({
		...l,
		saldoReceber: "0.00",
		saldoDevedor: "0.00",
		totalPago: "0.00",
		pix: "",
		cnpj: "",
		cpf: "",
		comissaoPct: "",
		cardapio: []
	}));
	const scopedClientes = data.clientes.filter((c) => relatedClientIds.has(Number(c.id))).map((c) => {
		const canSee = revealedClientIds.has(Number(c.id));
		return {
			...c,
			nome: canSee ? c.nome : "",
			telefone: canSee ? c.telefone : "",
			email: canSee ? c.email : "",
			cpf: "",
			saldoCreditos: "0.00"
		};
	});
	const scopedMensagens = data.pedidoMensagens.filter((m) => scopedPedidoIds.has(Number(m.pedidoId))).map((m) => m.remetenteTipo === "CLIENTE" && !revealedPedidoIds.has(Number(m.pedidoId)) ? {
		...m,
		remetenteNome: "Cliente"
	} : m);
	return {
		...data,
		lojas: scopedLojas,
		entregadores: scopedEntregadores,
		entregadorLogins: [],
		clientes: scopedClientes,
		colaboradores: [],
		pedidos: scopedPedidos,
		pedidoMensagens: scopedMensagens,
		socios: [],
		registros: [],
		configuracoes: safeConfigs
	};
}
function normalizeRealtimePedidos(docs) {
	const mapped = mapCollectionDocs(docs).map((raw) => {
		const rawLojaId = Number(raw.lojaId);
		const rawEntregadorId = raw.entregadorId !== null && raw.entregadorId !== void 0 ? Number(raw.entregadorId) : null;
		return {
			...raw,
			lojaId: Number.isFinite(rawLojaId) ? rawLojaId : raw.lojaId,
			entregadorId: rawEntregadorId !== null && Number.isFinite(rawEntregadorId) ? rawEntregadorId : null
		};
	});
	mapped.sort((a, b) => {
		const ta = Date.parse(String(a.createdAt || "")) || 0;
		return (Date.parse(String(b.createdAt || "")) || 0) - ta;
	});
	return mapped;
}
/**
* Assina em tempo real (Firestore onSnapshot) as coleções críticas de operação
* (pedidos, lojas, entregadores, clientes, configuracoes, pedidoMensagens e notificacoes)
* para sincronização instantânea (< 1s) entre App Loja, App Entregador, App Cliente e Painel ADM.
*/
function subscribeRealtimeOrderSync(handlers) {
	if (!auth.currentUser) return () => {};
	let disposed = false;
	const unsubs = [];
	if (handlers.onPedidos) {
		const onPedidos = handlers.onPedidos;
		const attachPedidos = (useOrderBy) => {
			if (disposed) return;
			const q = useOrderBy ? query(collection(db, "pedidos"), orderBy("createdAt", "desc"), limit(COLLECTION_READ_LIMIT)) : query(collection(db, "pedidos"), limit(COLLECTION_READ_LIMIT));
			const unsub = onSnapshot(q, (snap) => {
				if (disposed) return;
				onPedidos(normalizeRealtimePedidos(snap.docs));
			}, (err) => {
				console.warn("Firestore realtime pedidos listener warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, "pedidos")));
				if (useOrderBy && !disposed) attachPedidos(false);
			});
			unsubs.push(unsub);
		};
		attachPedidos(true);
	}
	if (handlers.onLojas) {
		const onLojas = handlers.onLojas;
		const q = query(collection(db, "lojas"), limit(250));
		unsubs.push(onSnapshot(q, (snap) => {
			if (disposed) return;
			const rawLojas = mapCollectionDocs(snap.docs);
			onLojas(rawLojas.map((l) => normalizeLojaOnlineStatus(l)));
		}, (err) => {
			console.warn("Firestore realtime lojas listener warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, "lojas")));
		}));
	}
	if (handlers.onEntregadores) {
		const onEntregadores = handlers.onEntregadores;
		const q = query(collection(db, "entregadores"), limit(250));
		unsubs.push(onSnapshot(q, (snap) => {
			if (disposed) return;
			onEntregadores(mapCollectionDocs(snap.docs));
		}, (err) => {
			console.warn("Firestore realtime entregadores listener warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, "entregadores")));
		}));
	}
	if (handlers.onClientes) {
		const onClientes = handlers.onClientes;
		const q = query(collection(db, "clientes"), limit(COLLECTION_READ_LIMIT));
		unsubs.push(onSnapshot(q, (snap) => {
			if (disposed) return;
			onClientes(mapCollectionDocs(snap.docs));
		}, (err) => {
			console.warn("Firestore realtime clientes listener warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, "clientes")));
		}));
	}
	if (handlers.onConfiguracoes) {
		const onConfiguracoes = handlers.onConfiguracoes;
		const q = query(collection(db, "configuracoes"), limit(200));
		unsubs.push(onSnapshot(q, (snap) => {
			if (disposed) return;
			onConfiguracoes(mapCollectionDocs(snap.docs));
		}, (err) => {
			console.warn("Firestore realtime configuracoes listener warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, "configuracoes")));
		}));
	}
	if (handlers.onPedidoMensagens) {
		const onPedidoMensagens = handlers.onPedidoMensagens;
		const q = query(collection(db, "pedidoMensagens"), limit(300));
		unsubs.push(onSnapshot(q, (snap) => {
			if (disposed) return;
			onPedidoMensagens(mapCollectionDocs(snap.docs));
		}, (err) => {
			console.warn("Firestore realtime pedidoMensagens listener warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, "pedidoMensagens")));
		}));
	}
	if (handlers.onNotificacoes) {
		const onNotificacoes = handlers.onNotificacoes;
		const q = query(collection(db, "notificacoes"), limit(150));
		unsubs.push(onSnapshot(q, (snap) => {
			if (disposed) return;
			onNotificacoes(mapCollectionDocs(snap.docs));
		}, (err) => {
			console.warn("Firestore realtime notificacoes listener warning:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, "notificacoes")));
		}));
	}
	return () => {
		disposed = true;
		for (const unsub of unsubs) try {
			unsub();
		} catch {}
	};
}
// src/App.tsx
var AdmApp = (0, import_react.lazy)(() => __vitePreload(() => import("./AdmApp-D_qaDPgS.js").then((m) => ({ default: m.AdmApp })), __vite__mapDeps([4,1,5,6,7,3,8,9,2,10,11,12])));
var LojaApp = (0, import_react.lazy)(() => __vitePreload(() => import("./LojaApp-DEChOdjk.js").then((m) => ({ default: m.LojaApp })), __vite__mapDeps([13,1,5,14,2,8,3,9,15,10,11])));
var ClienteApp = (0, import_react.lazy)(() => __vitePreload(() => import("./ClienteApp-DcTv9mA5.js").then((m) => ({ default: m.ClienteApp })), __vite__mapDeps([16,1,5,7,2,11,10,0,17,18,15,19])));
var EntregadorApp = (0, import_react.lazy)(() => __vitePreload(() => import("./EntregadorApp-B6zkOXmC.js").then((m) => ({ default: m.EntregadorApp })), __vite__mapDeps([20,1,5,2,6,0,15,10,11,17,18])));
var EntregadorFaceGate = (0, import_react.lazy)(() => __vitePreload(() => import("./EntregadorFaceGate-DpSpertM.js").then((m) => ({ default: m.EntregadorFaceGate })), __vite__mapDeps([21,1,5,2,9,22,14,10,11])));
var FaceCameraCapture = (0, import_react.lazy)(() => __vitePreload(() => import("./FaceCameraCapture-D7q7qCde.js").then((m) => ({ default: m.FaceCameraCapture })), __vite__mapDeps([22,1,5,14,10,11])));
var SignatureReviewGate = (0, import_react.lazy)(() => __vitePreload(() => import("./SignatureReviewGate-B5Pfj1UL.js").then((n) => n.n).then((m) => ({ default: m.SignatureReviewGate })), __vite__mapDeps([12,1,5,2,10,11])));
var SupportModal = (0, import_react.lazy)(() => __vitePreload(() => import("./SupportModal-DVcv6de_.js").then((m) => ({ default: m.SupportModal })), __vite__mapDeps([23,1,5,19,2,10,11])));
var PORTAL_ENTRIES = [
	{
		id: "CLIENTE",
		homeTitle: "BTMFood",
		homeSubtitle: "Pedir comida e entregas na sua região",
		loginTitle: "BTMFood",
		loginBadge: "BTMFOOD",
		loginDescription: "Escolha restaurantes e supermercados próximos, pague com PIX, cartão ou saldo e acompanhe ao vivo.",
		loginButton: "Entrar no BTMFood",
		headerLabel: "",
		appIconUrl: BTMFOOD_ICON_CLIENTE_URL,
		routePath: "/",
		manifestUrl: "/manifest-cliente.json",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-4 h-4" })
	},
	{
		id: "LOJA",
		homeTitle: "BTM Para seus Negócios",
		homeSubtitle: "Receber pedidos, montar cardápio e gerenciar sua loja",
		loginTitle: "BTM Para seus Negócios",
		loginBadge: "BTM PARA SEUS NEGÓCIOS",
		loginDescription: "Receba novos pedidos em tempo real, configure seu cardápio e gerencie entregadores próprios ou do app.",
		loginButton: "Entrar no BTM Para seus Negócios",
		headerLabel: "",
		appIconUrl: BTMFOOD_ICON_LOJA_URL,
		routePath: "/business",
		manifestUrl: "/manifest-negocios.json",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4" })
	},
	{
		id: "ENTREGADOR",
		homeTitle: "BTM para Entregador",
		homeSubtitle: "Entregar pedidos próximos e acompanhar ganhos",
		loginTitle: "BTM para Entregador",
		loginBadge: "BTM PARA ENTREGADOR",
		loginDescription: "Ligue seu GPS real, receba pedidos compatíveis com seu veículo e finalize entregas com código de 4 dígitos.",
		loginButton: "Entrar no BTM para Entregador",
		headerLabel: "",
		appIconUrl: BTMFOOD_ICON_ENTREGADOR_URL,
		routePath: "/delivery",
		manifestUrl: "/manifest-entregador.json",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-4 h-4" })
	},
	{
		id: "ADM",
		homeTitle: "BTM Área Administrativa",
		homeSubtitle: "Gerenciar lojas, entregadores, taxas, cupons e operação",
		loginTitle: "BTM Área Administrativa",
		loginBadge: "BTM ÁREA ADMINISTRATIVA",
		loginDescription: "Controle completo da plataforma: aprovações, tabela de taxas, clima, cupons, sócios, chats e mapa ao vivo.",
		loginButton: "Entrar na BTM Área Administrativa",
		headerLabel: "",
		appIconUrl: BTMFOOD_ICON_ADM_URL,
		routePath: "/administracaobtm1234567",
		manifestUrl: "/manifest-adm.json",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, { className: "w-4 h-4" })
	}
];
var ADM_SECRET_PATH = "/administracaobtm1234567";
function isBlockedLegacyAdmPath(pathname, search = "") {
	const clean = (pathname || "/").replace(/\/+$/, "").toLowerCase();
	if (clean === "/adm" || clean.startsWith("/adm/") || clean === "/admin" || clean.startsWith("/admin/") || clean === "/painel" || clean.startsWith("/painel/")) return true;
	if (search) try {
		const appParam = new URLSearchParams(search).get("app")?.trim().toLowerCase();
		if (appParam === "adm" || appParam === "admin" || appParam === "painel") return true;
	} catch {}
	return false;
}
function parseAppModeParam(value) {
	if (!value) return null;
	const upper = value.trim().toUpperCase();
	if (upper === "CLIENTE" || upper === "LOJA" || upper === "ENTREGADOR") return upper;
	if (upper === "BUSINESS" || upper === "NEGOCIOS" || upper === "NEGÓCIOS") return "LOJA";
	if (upper === "DELIVERY") return "ENTREGADOR";
	if (upper === "ADMINISTRACAOBTM1234567") return "ADM";
	return null;
}
function getAppRoutePath(mode) {
	return PORTAL_ENTRIES.find((p) => p.id === mode)?.routePath ?? "/";
}
function resolveDedicatedAppFromLocation() {
	if (typeof window === "undefined") return {
		app: "CLIENTE",
		isLauncher: false,
		isNotFound: false
	};
	const path = window.location.pathname.replace(/\/+$/, "").toLowerCase();
	if (isBlockedLegacyAdmPath(path, window.location.search)) return {
		app: null,
		isLauncher: false,
		isNotFound: true
	};
	if (path === "/apps") return {
		app: null,
		isLauncher: true,
		isNotFound: false
	};
	if (path === "/business" || path === "/negocios" || path === "/loja") return {
		app: "LOJA",
		isLauncher: false,
		isNotFound: false
	};
	if (path === "/delivery" || path === "/entregador") return {
		app: "ENTREGADOR",
		isLauncher: false,
		isNotFound: false
	};
	if (path === ADM_SECRET_PATH || path.startsWith(`${ADM_SECRET_PATH}/`)) return {
		app: "ADM",
		isLauncher: false,
		isNotFound: false
	};
	if (path === "/cliente") return {
		app: "CLIENTE",
		isLauncher: false,
		isNotFound: false
	};
	if (path.includes("manutencao") || path.includes("maintenance")) {
		window.history.replaceState({}, "", "/");
		return {
			app: "CLIENTE",
			isLauncher: false,
			isNotFound: false
		};
	}
	const params = new URLSearchParams(window.location.search);
	if (params.has("manutencao") || params.has("maintenance")) {
		params.delete("manutencao");
		params.delete("maintenance");
		const cleanSearch = params.toString();
		window.history.replaceState({}, "", `${window.location.pathname}${cleanSearch ? `?${cleanSearch}` : ""}`);
	}
	const queryApp = parseAppModeParam(params.get("app"));
	if (queryApp) return {
		app: queryApp,
		isLauncher: false,
		isNotFound: false
	};
	return {
		app: "CLIENTE",
		isLauncher: false,
		isNotFound: false
	};
}
var EMPTY_BOOTSTRAP_FALLBACK = {
	lojas: [],
	entregadores: [],
	entregadorLogins: [],
	clientes: [],
	colaboradores: [],
	pedidos: [],
	pedidoMensagens: [],
	cupons: [],
	notificacoes: [],
	feedbacks: [],
	socios: [],
	registros: [],
	configuracoes: [],
	chamadosSuporte: []
};
var BtmfoodWorkspace = () => {
	const { user, customSession, isAuthenticated, loading, authError, sessionKickedMessage, unverifiedEmailBlock, antiHackLockout, isEmailConfirmed, clearAuthError, clearSessionKickedMessage, clearUnverifiedEmailBlock, portalLogin, portalGoogleLogin, portalSignup, createFirstAdmAccount, applyCustomPortalSession, sendPasswordReset, resendFirebaseVerification, recheckPendingUnverifiedEmail, verifyFirebaseEmailActionCode, reloadFirebaseUser, refreshVerificationStatus, setPortalScope, signOut: signOut$1, apiFetch } = useAuth();
	const isEditMode = isAiStudioEditMode();
	const [isNotFoundPage, setIsNotFoundPage] = (0, import_react.useState)(() => resolveDedicatedAppFromLocation().isNotFound);
	const [dedicatedApp, setDedicatedApp] = (0, import_react.useState)(() => resolveDedicatedAppFromLocation().app);
	const [selectedPortal, setSelectedPortal] = (0, import_react.useState)(() => {
		const resolved = resolveDedicatedAppFromLocation();
		if (resolved.isLauncher || resolved.isNotFound) return null;
		if (resolved.app === "LOJA" || resolved.app === "ENTREGADOR" || resolved.app === "ADM") return resolved.app;
		return null;
	});
	const [enteredPortal, setEnteredPortal] = (0, import_react.useState)(null);
	const pendingPortalRef = (0, import_react.useRef)(null);
	const [enteringSplashPortal, setEnteringSplashPortal] = (0, import_react.useState)(null);
	const enteringSplashTimerRef = (0, import_react.useRef)(null);
	const [showStartupSplash, setShowStartupSplash] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		if (Capacitor.isNativePlatform()) {
			StatusBar.setBackgroundColor({ color: "#FF6A00" }).catch(() => {});
			StatusBar.setStyle({ style: Style.Light }).catch(() => {});
			SplashScreen.hide().catch(() => {});
		}
		const timer = window.setTimeout(() => {
			setShowStartupSplash(false);
		}, 3e3);
		return () => {
			window.clearTimeout(timer);
			if (enteringSplashTimerRef.current !== null) window.clearTimeout(enteringSplashTimerRef.current);
		};
	}, []);
	const enterPortalWithSplash = (0, import_react.useCallback)((portal) => {
		if (enteringSplashTimerRef.current !== null) {
			window.clearTimeout(enteringSplashTimerRef.current);
			enteringSplashTimerRef.current = null;
		}
		setDedicatedApp(portal);
		setShowPortalLauncher(false);
		setSelectedPortal(portal === "CLIENTE" ? null : portal);
		setEnteringSplashPortal(null);
		setEnteredPortal(portal);
		lockPortalNavigationHistory(getAppRoutePath(portal), portal);
	}, []);
	const [data, setData] = (0, import_react.useState)(null);
	const [publicCatalogData, setPublicCatalogData] = (0, import_react.useState)(null);
	const [publicCatalogLoading, setPublicCatalogLoading] = (0, import_react.useState)(false);
	const [showPortalLauncher, setShowPortalLauncher] = (0, import_react.useState)(() => resolveDedicatedAppFromLocation().isLauncher);
	const [fetching, setFetching] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [bootstrapError, setBootstrapError] = (0, import_react.useState)(null);
	const [usingFallbackData, setUsingFallbackData] = (0, import_react.useState)(false);
	const activeRoutePortal = dedicatedApp ?? "CLIENTE";
	const lockedPortal = isAuthenticated && isEmailConfirmed && customSession?.portal === activeRoutePortal ? enteredPortal ?? customSession.portal : null;
	(0, import_react.useEffect)(() => {
		setPortalScope(activeRoutePortal);
	}, [activeRoutePortal, setPortalScope]);
	(0, import_react.useEffect)(() => {
		if (!lockedPortal) return;
		lockPortalNavigationHistory(getAppRoutePath(lockedPortal), lockedPortal);
	}, [lockedPortal]);
	const navigateToSeparatedApp = (0, import_react.useCallback)((target) => {
		if (!isEditMode && !showPortalLauncher && target !== "APPS" && isAuthenticated && isEmailConfirmed && customSession?.portal && target !== customSession.portal) {
			const current = customSession.portal;
			setDedicatedApp(current);
			setShowPortalLauncher(false);
			setSelectedPortal(current === "CLIENTE" ? null : current);
			setEnteredPortal(current);
			lockPortalNavigationHistory(getAppRoutePath(current), current);
			return;
		}
		if (typeof window !== "undefined") {
			const nextPath = target === "APPS" ? "/apps" : getAppRoutePath(target);
			if (window.location.pathname !== nextPath || window.location.search) {
				if (isEditMode || showPortalLauncher || target === "APPS") window.history.pushState({}, "", nextPath);
				else window.history.replaceState({}, "", nextPath);
			}
		}
		if (target === "APPS") {
			setDedicatedApp(null);
			setShowPortalLauncher(true);
			setSelectedPortal(null);
			setEnteredPortal(null);
			return;
		}
		setDedicatedApp(target);
		setShowPortalLauncher(false);
		setPortalAuthView("login");
		setPortalFormError(null);
		setTermsAccepted(false);
		clearAuthError();
		if (target === "CLIENTE") {
			setSelectedPortal(null);
			if (isAuthenticated && isEmailConfirmed && customSession?.portal === "CLIENTE") setEnteredPortal("CLIENTE");
			else setEnteredPortal(null);
		} else {
			setSelectedPortal(target);
			if (isAuthenticated && isEmailConfirmed && customSession?.portal === target) setEnteredPortal(target);
			else setEnteredPortal(null);
		}
	}, [
		clearAuthError,
		isAuthenticated,
		isEmailConfirmed,
		customSession?.portal,
		isEditMode,
		showPortalLauncher
	]);
	(0, import_react.useEffect)(() => {
		const handlePopState = () => {
			if (lockedPortal) {
				reinforcePortalHistoryGuard(getAppRoutePath(lockedPortal), lockedPortal);
				setDedicatedApp(lockedPortal);
				setShowPortalLauncher(false);
				setSelectedPortal(lockedPortal === "CLIENTE" ? null : lockedPortal);
				setEnteredPortal(lockedPortal);
				return;
			}
			const resolved = resolveDedicatedAppFromLocation();
			if (resolved.isNotFound) {
				setIsNotFoundPage(true);
				setDedicatedApp(null);
				setShowPortalLauncher(false);
				setSelectedPortal(null);
				setEnteredPortal(null);
				return;
			}
			setIsNotFoundPage(false);
			if (!isEditMode && !resolved.isLauncher && !showPortalLauncher) {
				if (typeof window !== "undefined" && window.history) {
					const currentPath = window.location.pathname + window.location.search;
					window.history.pushState({}, "", currentPath);
				}
				return;
			}
			setDedicatedApp(resolved.app);
			setShowPortalLauncher(resolved.isLauncher);
			if (resolved.isLauncher) {
				setSelectedPortal(null);
				setEnteredPortal(null);
			} else if (resolved.app && resolved.app !== "CLIENTE") {
				setSelectedPortal(resolved.app);
				if (customSession?.portal !== resolved.app || !isEmailConfirmed) setEnteredPortal(null);
			} else {
				setSelectedPortal(null);
				if (customSession?.portal === "CLIENTE" && isAuthenticated && isEmailConfirmed) setEnteredPortal("CLIENTE");
				else setEnteredPortal(null);
			}
		};
		const handleAndroidBackButton = (ev) => {
			if (lockedPortal || !isEditMode) {
				ev.preventDefault();
				ev.stopPropagation();
				if (lockedPortal) reinforcePortalHistoryGuard(getAppRoutePath(lockedPortal), lockedPortal);
			}
		};
		window.addEventListener("popstate", handlePopState);
		document.addEventListener("backbutton", handleAndroidBackButton, false);
		return () => {
			window.removeEventListener("popstate", handlePopState);
			document.removeEventListener("backbutton", handleAndroidBackButton, false);
		};
	}, [
		customSession?.portal,
		isAuthenticated,
		isEditMode,
		lockedPortal,
		showPortalLauncher
	]);
	(0, import_react.useEffect)(() => {
		const activeAppMode = enteredPortal ?? selectedPortal ?? dedicatedApp ?? null;
		const meta = activeAppMode ? PORTAL_ENTRIES.find((p) => p.id === activeAppMode) ?? null : null;
		document.title = meta && meta.id !== "CLIENTE" ? meta.homeTitle : "BTM Food - Delivery em todo Espírito Santo";
		const iconHref = meta && meta.id !== "CLIENTE" ? meta.appIconUrl : "/icon-512.png?v=20261209";
		document.querySelectorAll("link[rel=\"icon\"], link[rel=\"shortcut icon\"]").forEach((el) => {
			if (meta && meta.id !== "CLIENTE") el.href = iconHref;
			else if (el.rel === "shortcut icon") el.href = "/favicon.ico?v=20261209";
			else if (el.getAttribute("sizes") === "192x192") el.href = "/icon-192.png?v=20261209";
			else el.href = "/icon-512.png?v=20261209";
		});
		const appleIcon = document.querySelector("link[rel=\"apple-touch-icon\"]");
		if (appleIcon) appleIcon.href = meta && meta.id !== "CLIENTE" ? iconHref : "/apple-touch-icon.png?v=20261209";
		if (meta) {
			const currentPath = typeof window !== "undefined" ? window.location.pathname.replace(/\/+$/, "").toLowerCase() : "";
			const resolvedManifestUrl = meta.id === "CLIENTE" && currentPath === "/cliente" ? "/manifest-cliente.json" : meta.manifestUrl;
			let manifestLink = document.querySelector("link[rel=\"manifest\"]");
			if (!manifestLink) {
				manifestLink = document.createElement("link");
				manifestLink.rel = "manifest";
				document.head.appendChild(manifestLink);
			}
			if (manifestLink.getAttribute("href") !== resolvedManifestUrl) manifestLink.setAttribute("href", resolvedManifestUrl);
		}
		if (typeof window !== "undefined") {
			if (isNotFoundPage) document.title = "404 - Página não encontrada";
			const currentPath = window.location.pathname.replace(/\/+$/, "").toLowerCase();
			const host = (window.location.hostname || "").toLowerCase();
			const isOfficialHost = host === "btmfood.com.br" || host === "www.btmfood.com.br";
			const isPrivatePortal = isNotFoundPage || activeAppMode === "ADM" || activeAppMode === "ENTREGADOR" || currentPath === ADM_SECRET_PATH || currentPath.startsWith(`${ADM_SECRET_PATH}/`) || currentPath === "/adm" || currentPath.startsWith("/adm/") || currentPath === "/admin" || currentPath.startsWith("/admin/") || currentPath === "/painel" || currentPath.startsWith("/painel/") || currentPath === "/entregador" || currentPath.startsWith("/entregador/") || currentPath === "/delivery" || currentPath.startsWith("/delivery/");
			const desiredRobots = isOfficialHost && !isPrivatePortal ? "index, follow" : "noindex, nofollow";
			["robots", "googlebot"].forEach((metaName) => {
				let tag = document.querySelector(`meta[name="${metaName}"]`);
				if (!tag) {
					tag = document.createElement("meta");
					tag.name = metaName;
					document.head.appendChild(tag);
				}
				if (tag.getAttribute("content") !== desiredRobots) tag.setAttribute("content", desiredRobots);
			});
		}
	}, [
		enteredPortal,
		selectedPortal,
		dedicatedApp,
		isNotFoundPage
	]);
	const [menuSignal, setMenuSignal] = (0, import_react.useState)(null);
	const [moneyHiddenByPortal, setMoneyHiddenByPortal] = (0, import_react.useState)(() => {
		const readFlag = (key) => {
			try {
				return typeof window !== "undefined" && window.localStorage.getItem(key) === "1";
			} catch {
				return false;
			}
		};
		return {
			CLIENTE: readFlag("btm_hide_money_CLIENTE"),
			LOJA: readFlag("btm_hide_money_LOJA"),
			ENTREGADOR: readFlag("btm_hide_money_ENTREGADOR")
		};
	});
	const toggleMoneyPrivacy = (0, import_react.useCallback)((portal) => {
		setMoneyHiddenByPortal((prev) => {
			const nextVal = !prev[portal];
			try {
				window.localStorage.setItem(`btm_hide_money_${portal}`, nextVal ? "1" : "0");
			} catch {}
			return {
				...prev,
				[portal]: nextVal
			};
		});
	}, []);
	const [clientCartSummary, setClientCartSummary] = (0, import_react.useState)({
		itemCount: 0,
		total: 0
	});
	const [changePasswordOpen, setChangePasswordOpen] = (0, import_react.useState)(false);
	const [feedbackModalOpen, setFeedbackModalOpen] = (0, import_react.useState)(false);
	const [admSupportModalOpen, setAdmSupportModalOpen] = (0, import_react.useState)(false);
	const [supportModal, setSupportModal] = (0, import_react.useState)({
		open: false,
		origem: "CLIENTE",
		nome: ""
	});
	const [autoMoveOnline, setAutoMoveOnline] = (0, import_react.useState)(false);
	const [simulatingGpsForId, setSimulatingGpsForId] = (0, import_react.useState)(null);
	const [toast, setToast] = (0, import_react.useState)(null);
	const [pendingDeepLinkOrderId, setPendingDeepLinkOrderId] = (0, import_react.useState)(() => {
		try {
			const raw = new URLSearchParams(window.location.search).get("pedido");
			const parsed = raw ? Number(raw) : NaN;
			return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
		} catch {
			return null;
		}
	});
	const [showPushPrompt, setShowPushPrompt] = (0, import_react.useState)(false);
	const [pushPromptBusy, setPushPromptBusy] = (0, import_react.useState)(false);
	const [editAppSwitcherOpen, setEditAppSwitcherOpen] = (0, import_react.useState)(false);
	const editAppSwitcherRef = (0, import_react.useRef)(null);
	const [portalAuthView, setPortalAuthView] = (0, import_react.useState)("login");
	const [admSubMode, setAdmSubMode] = (0, import_react.useState)("ADMINISTRATIVO");
	const [needsFirstAdmSetup, setNeedsFirstAdmSetup] = (0, import_react.useState)(false);
	const [firstAdmEmail, setFirstAdmEmail] = (0, import_react.useState)("beto.maced@gmail.com");
	const [firstAdmPassword, setFirstAdmPassword] = (0, import_react.useState)("");
	const [firstAdmConfirmPassword, setFirstAdmConfirmPassword] = (0, import_react.useState)("");
	const [firstAdmBirthDate, setFirstAdmBirthDate] = (0, import_react.useState)("");
	const [loginIdentifier, setLoginIdentifier] = (0, import_react.useState)("");
	const [loginPassword, setLoginPassword] = (0, import_react.useState)("");
	const [loginNotRobot, setLoginNotRobot] = (0, import_react.useState)(false);
	const [signupNotRobot, setSignupNotRobot] = (0, import_react.useState)(false);
	const [firstAdmNotRobot, setFirstAdmNotRobot] = (0, import_react.useState)(false);
	const [forcedResetTick, setForcedResetTick] = (0, import_react.useState)(0);
	const [inAppResetOobCode, setInAppResetOobCode] = (0, import_react.useState)(null);
	const [inAppResetEmail, setInAppResetEmail] = (0, import_react.useState)("");
	const [inAppResetNewPassword, setInAppResetNewPassword] = (0, import_react.useState)("");
	const [inAppResetConfirmPassword, setInAppResetConfirmPassword] = (0, import_react.useState)("");
	const [inAppResetBusy, setInAppResetBusy] = (0, import_react.useState)(false);
	const [inAppResetError, setInAppResetError] = (0, import_react.useState)(null);
	const [inAppResetDone, setInAppResetDone] = (0, import_react.useState)(false);
	const [termsAccepted, setTermsAccepted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setLoginNotRobot(false);
		setSignupNotRobot(false);
		setFirstAdmNotRobot(false);
	}, [
		portalAuthView,
		selectedPortal,
		enteredPortal,
		admSubMode
	]);
	const currentLoginLockedUntil = (() => {
		if (portalAuthView !== "login" || enteredPortal) return 0;
		const portalForLock = selectedPortal ?? dedicatedApp ?? "CLIENTE";
		const cleanEmail = loginIdentifier.trim().toLowerCase();
		if (portalForLock !== "ADM" && !isValidEmail(cleanEmail)) return 0;
		const status = getAccountLockoutStatus(portalForLock, cleanEmail);
		return status.locked ? status.lockedUntil : 0;
	})();
	(0, import_react.useEffect)(() => {
		if (!currentLoginLockedUntil) return;
		const portalForLock = selectedPortal ?? dedicatedApp ?? "CLIENTE";
		const cleanEmail = loginIdentifier.trim().toLowerCase();
		const timer = window.setInterval(() => {
			const next = getAccountLockoutStatus(portalForLock, cleanEmail);
			setForcedResetTick((t) => t + 1);
			if (!next.locked) {
				clearAuthError();
				setPortalFormError(null);
				window.clearInterval(timer);
			}
		}, 1e3);
		return () => {
			window.clearInterval(timer);
		};
	}, [
		currentLoginLockedUntil,
		selectedPortal,
		dedicatedApp,
		loginIdentifier,
		clearAuthError
	]);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const params = new URLSearchParams(window.location.search);
		const mode = params.get("mode");
		const oobCode = params.get("oobCode");
		if (!oobCode) return;
		if (mode === "verifyEmail") {
			let active = true;
			verifyFirebaseEmailActionCode(oobCode).then((res) => {
				if (!active) return;
				const cleanUrl = window.location.pathname || "/";
				window.history.replaceState({}, "", cleanUrl);
				if (res.ok) {
					clearUnverifiedEmailBlock();
					clearAuthError();
					setGateError(null);
					setGateInfo("E-mail confirmado com sucesso pelo Firebase!");
					setLoginSuccessMsg("E-mail confirmado com sucesso pelo Firebase! Faça login para entrar.");
				} else if (res.error) setGateError(res.error);
			});
			return () => {
				active = false;
			};
		}
		if (mode !== "resetPassword") return;
		let active = true;
		setInAppResetBusy(true);
		setInAppResetError(null);
		verifyPasswordResetCode(auth, oobCode).then((email) => {
			if (!active) return;
			setInAppResetOobCode(oobCode);
			setInAppResetEmail(email.trim().toLowerCase());
		}).catch(() => {
			if (!active) return;
			setInAppResetOobCode(null);
			setInAppResetError("Este link de redefinição de senha é inválido ou expirou. Solicite um novo link por e-mail.");
		}).finally(() => {
			if (active) setInAppResetBusy(false);
		});
		return () => {
			active = false;
		};
	}, [
		verifyFirebaseEmailActionCode,
		clearUnverifiedEmailBlock,
		clearAuthError
	]);
	const handleInAppOobPasswordReset = async (e) => {
		e.preventDefault();
		if (!inAppResetOobCode || !inAppResetEmail) return;
		setInAppResetError(null);
		if (inAppResetNewPassword.length < 6) {
			setInAppResetError("A nova senha deve ter no mínimo 6 caracteres.");
			return;
		}
		if (inAppResetNewPassword !== inAppResetConfirmPassword) {
			setInAppResetError("As duas senhas digitadas não conferem.");
			return;
		}
		setInAppResetBusy(true);
		try {
			const candidateHash = await hashPasswordForHistory(inAppResetEmail, inAppResetNewPassword);
			if (await isPasswordReusedInHistory({
				uid: auth.currentUser?.uid ?? null,
				email: inAppResetEmail,
				passwordHash: candidateHash
			})) {
				setInAppResetError(PASSWORD_REUSED_ERROR);
				return;
			}
			await confirmPasswordReset(auth, inAppResetOobCode, inAppResetNewPassword);
			setSuppressAutoSessionRestore(true);
			try {
				const cred = await signInWithEmailAndPassword(auth, inAppResetEmail, inAppResetNewPassword);
				await savePasswordHashToFirestore(cred.user.uid, inAppResetEmail, candidateHash);
				await setUserPasswordResetRequiredFirestore(cred.user.uid, inAppResetEmail, false, true);
				await signOut(auth).catch(() => {});
			} catch {} finally {
				setSuppressAutoSessionRestore(false);
			}
			clearForcedPasswordResetState(inAppResetEmail);
			clearAccountLockoutAllPortals(inAppResetEmail);
			setForcedResetTick((t) => t + 1);
			setLoginIdentifier(inAppResetEmail);
			setLoginPassword("");
			setInAppResetDone(true);
			setInAppResetNewPassword("");
			setInAppResetConfirmPassword("");
			if (typeof window !== "undefined") {
				const cleanUrl = window.location.pathname || "/";
				window.history.replaceState({}, "", cleanUrl);
			}
		} catch {
			setInAppResetError("Não foi possível redefinir a senha. O link pode ter expirado — solicite um novo por e-mail.");
		} finally {
			setInAppResetBusy(false);
		}
	};
	const [editableTerms, setEditableTerms] = (0, import_react.useState)({
		cliente: "",
		loja: "",
		entregador: ""
	});
	(0, import_react.useEffect)(() => {
		const cfgs = data?.configuracoes;
		if (!cfgs || cfgs.length === 0) return;
		const cli = cfgs.find((c) => c.chave === TERMS_CONFIG_KEY_CLIENTE)?.valor;
		const loj = cfgs.find((c) => c.chave === TERMS_CONFIG_KEY_LOJA)?.valor;
		const ent = cfgs.find((c) => c.chave === TERMS_CONFIG_KEY_ENTREGADOR)?.valor;
		if (cli !== void 0 || loj !== void 0 || ent !== void 0) setEditableTerms((prev) => ({
			cliente: cli !== void 0 ? cli : prev.cliente,
			loja: loj !== void 0 ? loj : prev.loja,
			entregador: ent !== void 0 ? ent : prev.entregador
		}));
	}, [data?.configuracoes]);
	const [resetEmail, setResetEmail] = (0, import_react.useState)("");
	const [resetStep, setResetStep] = (0, import_react.useState)("request");
	const [resetCode, setResetCode] = (0, import_react.useState)("");
	const [resetNewPassword, setResetNewPassword] = (0, import_react.useState)("");
	const [resetConfirmPassword, setResetConfirmPassword] = (0, import_react.useState)("");
	const [resetSentMsg, setResetSentMsg] = (0, import_react.useState)(null);
	const [loginSuccessMsg, setLoginSuccessMsg] = (0, import_react.useState)(null);
	const [cpfConflictValue, setCpfConflictValue] = (0, import_react.useState)("");
	const [clienteResetEmail, setClienteResetEmail] = (0, import_react.useState)("");
	const [clienteResetBusy, setClienteResetBusy] = (0, import_react.useState)(false);
	const [clienteDeletingCpf, setClienteDeletingCpf] = (0, import_react.useState)(false);
	const [signupCpfDuplicateError, setSignupCpfDuplicateError] = (0, import_react.useState)(null);
	const lastCheckedSignupCpfRef = (0, import_react.useRef)("");
	const [signupForm, setSignupForm] = (0, import_react.useState)({
		nome: "",
		proprietarioNome: "",
		email: "",
		confirmEmail: "",
		password: "",
		telefone: "",
		cpf: "",
		documento: "",
		dataNascimento: "",
		categoria: "Delivery",
		categoriaOutro: "",
		endereco: "",
		cidade: "",
		estradaDeChao: false,
		cidadeCapital: false,
		chavePix: "",
		tipoVeiculo: "MOTO",
		fotoRosto: "",
		logoDataUrl: "",
		logoNome: "",
		termoAssinadoDataUrl: "",
		termoAssinadoNome: "",
		rgIdentidadeDataUrl: "",
		rgIdentidadeNome: "",
		cnhArquivoDataUrl: "",
		cnhArquivoNome: "",
		crlvArquivoDataUrl: "",
		crlvArquivoNome: ""
	});
	const [signupPinCoords, setSignupPinCoords] = (0, import_react.useState)(ALEGRE_ES_CENTER);
	const [signupPinConfirmed, setSignupPinConfirmed] = (0, import_react.useState)(false);
	const [signupPinSource, setSignupPinSource] = (0, import_react.useState)(null);
	const [portalFormError, setPortalFormError] = (0, import_react.useState)(null);
	const [signupLogoChecking, setSignupLogoChecking] = (0, import_react.useState)(false);
	const [signupLogoRejection, setSignupLogoRejection] = (0, import_react.useState)(null);
	const [portalSubmitting, setPortalSubmitting] = (0, import_react.useState)(false);
	const [googleLoginBusy, setGoogleLoginBusy] = (0, import_react.useState)(false);
	const [signatureReview, setSignatureReview] = (0, import_react.useState)(null);
	const [signatureReviewLoading, setSignatureReviewLoading] = (0, import_react.useState)(false);
	const [gateError, setGateError] = (0, import_react.useState)(null);
	const [gateInfo, setGateInfo] = (0, import_react.useState)(null);
	const [gateBusy, setGateBusy] = (0, import_react.useState)(false);
	const [gateResendCooldown, setGateResendCooldown] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (gateResendCooldown <= 0) return;
		const timer = window.setInterval(() => {
			setGateResendCooldown((prev) => prev > 1 ? prev - 1 : 0);
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [gateResendCooldown > 0]);
	const [entregadorFaceSessionOk, setEntregadorFaceSessionOk] = (0, import_react.useState)(false);
	const [verifiedEntregadorId, setVerifiedEntregadorId] = (0, import_react.useState)(null);
	const selfRegisteredEntregadorRef = (0, import_react.useRef)(null);
	const [deviceBlockIssue, setDeviceBlockIssue] = (0, import_react.useState)(() => inspectDeviceSecurity());
	const [fakeGpsModalOpen, setFakeGpsModalOpen] = (0, import_react.useState)(false);
	const [isOnline, setIsOnline] = (0, import_react.useState)(() => typeof navigator !== "undefined" ? navigator.onLine : true);
	const [pendingSyncCount, setPendingSyncCount] = (0, import_react.useState)(() => readOfflineQueue().length);
	const gpsWatchRef = (0, import_react.useRef)(null);
	const gpsHeartbeatRef = (0, import_react.useRef)(null);
	const [gpsWarningMessage, setGpsWarningMessage] = (0, import_react.useState)(null);
	const lastGpsPushRef = (0, import_react.useRef)(0);
	const lastRealGpsSampleRef = (0, import_react.useRef)(null);
	const lastLocalGpsRef = (0, import_react.useRef)(null);
	const hardwareGpsActiveRef = (0, import_react.useRef)({});
	const driverOnlineIntentRef = (0, import_react.useRef)({});
	const driverIntentSeqRef = (0, import_react.useRef)(0);
	const reconciledStaleDriverRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const simStepRef = (0, import_react.useRef)(0);
	const silentFetchingRef = (0, import_react.useRef)(false);
	const flushingOfflineRef = (0, import_react.useRef)(false);
	const latestDataRef = (0, import_react.useRef)(null);
	const activeUserEmail = (customSession?.email || "").trim();
	const activeUserName = (customSession?.nome || "").trim();
	const [maintenanceMode, setMaintenanceMode] = (0, import_react.useState)(false);
	const [maintenanceBusy, setMaintenanceBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		latestDataRef.current = data;
	}, [data]);
	const firebaseUid = user?.uid ?? null;
	(0, import_react.useEffect)(() => {
		if (loading || !firebaseUid) {
			setMaintenanceMode(false);
			return;
		}
		const unsubscribe = subscribeMaintenanceModeFirestore((active) => {
			setMaintenanceMode(active);
		});
		return () => {
			unsubscribe();
		};
	}, [loading, firebaseUid]);
	(0, import_react.useEffect)(() => {
		writeCachedDriverSession(null, false);
	}, []);
	const refreshSignatureReview = (0, import_react.useCallback)(async () => {
		if (!customSession || customSession.portal !== "LOJA" && customSession.portal !== "ENTREGADOR" || !customSession.targetId) {
			setSignatureReview(null);
			return;
		}
		setSignatureReviewLoading(true);
		try {
			const review = await apiFetch("/api/signature-review/me");
			setSignatureReview(review);
		} catch {} finally {
			setSignatureReviewLoading(false);
		}
	}, [apiFetch, customSession]);
	(0, import_react.useEffect)(() => {
		if ((enteredPortal === "LOJA" || enteredPortal === "ENTREGADOR") && customSession?.portal === enteredPortal && isEmailConfirmed) refreshSignatureReview();
		else if (!customSession) setSignatureReview(null);
	}, [
		enteredPortal,
		customSession,
		isEmailConfirmed,
		refreshSignatureReview
	]);
	const notify = (0, import_react.useCallback)((type, text) => {
		setToast({
			type,
			text
		});
		window.setTimeout(() => {
			setToast((curr) => curr?.text === text ? null : curr);
		}, 3600);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isAuthenticated || isEmailConfirmed) return;
		let active = true;
		const checkSilently = async () => {
			try {
				const verified = await reloadFirebaseUser();
				if (!active || !verified) return;
				if (selfRegisteredEntregadorRef.current) {
					setVerifiedEntregadorId(selfRegisteredEntregadorRef.current);
					setEntregadorFaceSessionOk(true);
					selfRegisteredEntregadorRef.current = null;
				}
				const nextPortal = customSession?.portal || pendingPortalRef.current || selectedPortal;
				if (nextPortal && customSession?.portal === nextPortal) {
					enterPortalWithSplash(nextPortal);
					pendingPortalRef.current = null;
				} else pendingPortalRef.current = null;
				notify("ok", "E-mail confirmado com sucesso pelo Firebase!");
			} catch {}
		};
		const onFocus = () => {
			checkSilently();
		};
		const onVisibility = () => {
			if (document.visibilityState === "visible") checkSilently();
		};
		window.addEventListener("focus", onFocus);
		document.addEventListener("visibilitychange", onVisibility);
		const interval = window.setInterval(() => {
			checkSilently();
		}, 4500);
		return () => {
			active = false;
			window.removeEventListener("focus", onFocus);
			document.removeEventListener("visibilitychange", onVisibility);
			window.clearInterval(interval);
		};
	}, [
		isAuthenticated,
		isEmailConfirmed,
		reloadFirebaseUser,
		customSession?.portal,
		selectedPortal,
		enterPortalWithSplash,
		notify
	]);
	const recheckDeviceSecurity = (0, import_react.useCallback)(() => {
		const issue = inspectDeviceSecurity();
		setDeviceBlockIssue(issue);
		return issue;
	}, []);
	(0, import_react.useEffect)(() => {
		const checkNow = () => {
			setDeviceBlockIssue(inspectDeviceSecurity());
		};
		checkNow();
		window.addEventListener("focus", checkNow);
		const onVis = () => {
			if (document.visibilityState === "visible") checkNow();
		};
		document.addEventListener("visibilitychange", onVis);
		const intervalId = window.setInterval(checkNow, 5e3);
		return () => {
			window.removeEventListener("focus", checkNow);
			document.removeEventListener("visibilitychange", onVis);
			window.clearInterval(intervalId);
		};
	}, []);
	const isAdmSessionAuthorized = customSession?.portal === "ADM";
	const isCurrentPortalAuthorized = Boolean(isAuthenticated && isEmailConfirmed && customSession && enteredPortal && customSession.portal === enteredPortal && (customSession.portal === "ADM" || Boolean(user?.emailVerified === true)));
	const resolvedBootstrapPortal = customSession?.portal ?? "CLIENTE";
	const forceEnterAdm = (0, import_react.useCallback)(() => {
		if (customSession?.portal !== "ADM") return;
		const cached = readPersistentBootstrapCache();
		setData(cached ? applyOfflineQueueToBootstrap(cached, readOfflineQueue()) : EMPTY_BOOTSTRAP_FALLBACK);
		setBootstrapError(null);
		setUsingFallbackData(false);
		setFetching(false);
	}, [customSession?.portal]);
	const bootstrapSeqRef = (0, import_react.useRef)(0);
	const latestRealtimeSlicesRef = (0, import_react.useRef)({});
	const scopeForActivePortal = (0, import_react.useCallback)((raw) => sanitizeBootstrapForPortal(raw, {
		portal: enteredPortal ?? resolvedBootstrapPortal,
		uid: firebaseUid,
		email: customSession?.email || user?.email || null,
		targetId: customSession?.targetId ?? null
	}), [
		enteredPortal,
		resolvedBootstrapPortal,
		firebaseUid,
		customSession?.email,
		customSession?.targetId,
		user?.email
	]);
	const refreshAll = (0, import_react.useCallback)(async () => {
		if (!isAuthenticated || !isEmailConfirmed) return;
		const reqSeq = ++bootstrapSeqRef.current;
		setFetching(true);
		try {
			const payload = await loadBootstrapFromFirestore();
			if (reqSeq < bootstrapSeqRef.current) return;
			const normalizedBase = normalizeBootstrapData(payload) ?? EMPTY_BOOTSTRAP_FALLBACK;
			const liveSlices = latestRealtimeSlicesRef.current;
			const normalized = {
				...normalizedBase,
				...liveSlices.pedidos ? { pedidos: liveSlices.pedidos } : {},
				...liveSlices.lojas ? { lojas: liveSlices.lojas } : {},
				...liveSlices.entregadores ? { entregadores: liveSlices.entregadores } : {},
				...liveSlices.clientes ? { clientes: liveSlices.clientes } : {},
				...liveSlices.configuracoes ? { configuracoes: liveSlices.configuracoes } : {},
				...liveSlices.pedidoMensagens ? { pedidoMensagens: liveSlices.pedidoMensagens } : {},
				...liveSlices.notificacoes ? { notificacoes: liveSlices.notificacoes } : {}
			};
			const merged = applyOfflineQueueToBootstrap(scopeForActivePortal(normalized), readOfflineQueue());
			setData(merged);
			setBootstrapError(null);
			setUsingFallbackData(false);
			writePersistentBootstrapCache(merged);
		} catch {
			if (reqSeq < bootstrapSeqRef.current) return;
			const cached = readPersistentBootstrapCache();
			setData(cached ? applyOfflineQueueToBootstrap(scopeForActivePortal(cached), readOfflineQueue()) : EMPTY_BOOTSTRAP_FALLBACK);
			setBootstrapError(null);
			setUsingFallbackData(false);
		} finally {
			setFetching(false);
		}
	}, [
		isAuthenticated,
		isEmailConfirmed,
		scopeForActivePortal
	]);
	const reloadDataWithFreshToken = (0, import_react.useCallback)(async () => {
		await refreshAll();
	}, [refreshAll]);
	const silentRefresh = (0, import_react.useCallback)(async () => {
		if (!isAuthenticated || !isEmailConfirmed || silentFetchingRef.current) return;
		if (typeof navigator !== "undefined" && navigator.onLine === false) return;
		const reqSeq = ++bootstrapSeqRef.current;
		silentFetchingRef.current = true;
		try {
			const payload = await loadBootstrapFromFirestore();
			if (reqSeq < bootstrapSeqRef.current) return;
			const normalized = normalizeBootstrapData(payload) ?? EMPTY_BOOTSTRAP_FALLBACK;
			const merged = applyOfflineQueueToBootstrap(scopeForActivePortal(normalized), readOfflineQueue());
			setData(merged);
			setBootstrapError(null);
			setUsingFallbackData(false);
			writePersistentBootstrapCache(merged);
		} catch {} finally {
			silentFetchingRef.current = false;
		}
	}, [
		isAuthenticated,
		isEmailConfirmed,
		scopeForActivePortal
	]);
	const handleFlushOfflineQueue = (0, import_react.useCallback)(async () => {
		if (flushingOfflineRef.current || !isAuthenticated || !isEmailConfirmed) return;
		if (typeof navigator !== "undefined" && navigator.onLine === false) return;
		if (readOfflineQueue().length === 0) {
			setPendingSyncCount(0);
			return;
		}
		flushingOfflineRef.current = true;
		try {
			const res = await flushOfflineQueue(apiFetch);
			setPendingSyncCount(res.remainingCount);
			if (res.syncedCount > 0) {
				await refreshAll();
				notify("ok", res.syncedDeliveries > 0 ? "Sinal restabelecido! Entrega, localização e status sincronizados automaticamente." : "Sinal restabelecido! Localização e status sincronizados automaticamente.");
			}
		} finally {
			flushingOfflineRef.current = false;
		}
	}, [
		isAuthenticated,
		isEmailConfirmed,
		apiFetch,
		refreshAll,
		notify
	]);
	(0, import_react.useEffect)(() => {
		const onOnline = () => {
			setIsOnline(true);
			handleFlushOfflineQueue();
		};
		const onOffline = () => {
			setIsOnline(false);
		};
		const onResume = () => {
			if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
			if (typeof navigator === "undefined" || navigator.onLine !== false) {
				setIsOnline(true);
				handleFlushOfflineQueue();
			}
		};
		window.addEventListener("online", onOnline);
		window.addEventListener("offline", onOffline);
		window.addEventListener("focus", onResume);
		document.addEventListener("visibilitychange", onResume);
		return () => {
			window.removeEventListener("online", onOnline);
			window.removeEventListener("offline", onOffline);
			window.removeEventListener("focus", onResume);
			document.removeEventListener("visibilitychange", onResume);
		};
	}, [handleFlushOfflineQueue]);
	(0, import_react.useEffect)(() => {
		if (!isAuthenticated || !isEmailConfirmed || !isOnline || pendingSyncCount === 0) return;
		const id = window.setInterval(() => {
			handleFlushOfflineQueue();
		}, 5e3);
		return () => window.clearInterval(id);
	}, [
		isAuthenticated,
		isEmailConfirmed,
		isOnline,
		pendingSyncCount,
		handleFlushOfflineQueue
	]);
	const activeSessionIdentity = customSession ? `${customSession.portal}:${customSession.targetId ?? customSession.email}` : "";
	const prevSessionIdentityRef = (0, import_react.useRef)("");
	const wasAuthenticatedRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (prevSessionIdentityRef.current !== activeSessionIdentity) {
			prevSessionIdentityRef.current = activeSessionIdentity;
			latestRealtimeSlicesRef.current = {};
			setData(null);
			setBootstrapError(null);
			setUsingFallbackData(false);
			setEntregadorFaceSessionOk(false);
			setVerifiedEntregadorId(null);
		}
	}, [activeSessionIdentity]);
	(0, import_react.useEffect)(() => {
		if (loading || !firebaseUid) {
			setNeedsFirstAdmSetup(false);
			return;
		}
		let active = true;
		checkHasAdmInFirestore().then((hasAdm) => {
			if (!active) return;
			const alreadyHasAdmAccount = Boolean(customSession?.portal === "ADM" || customSession?.isAdmin);
			setNeedsFirstAdmSetup(!hasAdm && !alreadyHasAdmAccount);
		}).catch(() => {
			if (active) setNeedsFirstAdmSetup(false);
		});
		return () => {
			active = false;
		};
	}, [
		loading,
		firebaseUid,
		customSession?.portal,
		customSession?.isAdmin
	]);
	(0, import_react.useEffect)(() => {
		if (isAuthenticated && isEmailConfirmed) {
			wasAuthenticatedRef.current = true;
			if (selfRegisteredEntregadorRef.current) {
				setVerifiedEntregadorId(selfRegisteredEntregadorRef.current);
				setEntregadorFaceSessionOk(true);
				selfRegisteredEntregadorRef.current = null;
			}
			if ((pendingPortalRef.current ?? enteredPortal ?? customSession?.portal ?? null) === "ENTREGADOR") {
				if (customSession?.portal === "ENTREGADOR" && customSession.targetId) setVerifiedEntregadorId(customSession.targetId);
			}
			if (enteredPortal && customSession?.portal !== enteredPortal) {
				setEnteredPortal(null);
				setSelectedPortal(enteredPortal);
				setPortalAuthView("login");
				return;
			}
			if (pendingPortalRef.current) {
				const target = pendingPortalRef.current;
				pendingPortalRef.current = null;
				if (customSession?.portal === target) {
					setShowPortalLauncher(false);
					setDedicatedApp(target);
					setSelectedPortal(target === "CLIENTE" ? null : target);
					setEnteredPortal(target);
					lockPortalNavigationHistory(getAppRoutePath(target), target);
				} else {
					setEnteredPortal(null);
					setSelectedPortal(target);
					setPortalAuthView("login");
				}
			} else if (!isEditMode && customSession?.portal) {
				const activeRouteApp = dedicatedApp ?? "CLIENTE";
				if (showPortalLauncher) setShowPortalLauncher(false);
				if (customSession.portal === activeRouteApp) {
					if (!enteredPortal && enteringSplashPortal !== customSession.portal) {
						setSelectedPortal(customSession.portal === "CLIENTE" ? null : customSession.portal);
						setEnteredPortal(customSession.portal);
					}
					lockPortalNavigationHistory(getAppRoutePath(customSession.portal), customSession.portal);
				}
			} else if (!enteredPortal && customSession?.portal && !showPortalLauncher) {
				const activeRouteApp = dedicatedApp ?? "CLIENTE";
				if (customSession.portal === activeRouteApp) setEnteredPortal(customSession.portal);
				else if (activeRouteApp !== "CLIENTE") setSelectedPortal(activeRouteApp);
			}
			refreshAll();
			handleFlushOfflineQueue();
		} else if (!isAuthenticated) {
			setEnteredPortal(null);
			if (wasAuthenticatedRef.current) {
				wasAuthenticatedRef.current = false;
				setPortalAuthView("login");
			}
			setEntregadorFaceSessionOk(false);
			setVerifiedEntregadorId(null);
			writeCachedDriverSession(null, false);
			writeOfflineQueue([]);
			setPendingSyncCount(0);
			selfRegisteredEntregadorRef.current = null;
			setData(null);
			setBootstrapError(null);
			setUsingFallbackData(false);
			writePersistentBootstrapCache(null);
			setSimulatingGpsForId(null);
			if (gpsWatchRef.current !== null && navigator.geolocation) {
				navigator.geolocation.clearWatch(gpsWatchRef.current.watchId);
				gpsWatchRef.current = null;
			}
			if (gpsHeartbeatRef.current !== null) {
				window.clearInterval(gpsHeartbeatRef.current.intervalId);
				gpsHeartbeatRef.current = null;
			}
		} else setEnteredPortal(null);
	}, [
		isAuthenticated,
		isEmailConfirmed,
		customSession,
		activeUserEmail,
		enteredPortal,
		dedicatedApp,
		showPortalLauncher,
		refreshAll,
		handleFlushOfflineQueue
	]);
	(0, import_react.useEffect)(() => {
		if (isAuthenticated && (!isEditMode || enteredPortal)) return;
		let active = true;
		const loadPublicCatalog = async () => {
			setPublicCatalogLoading(true);
			try {
				const normalized = normalizeBootstrapData(await loadPublicCatalogFromFirestore());
				if (active && normalized) setPublicCatalogData(normalized);
			} catch {} finally {
				if (active) setPublicCatalogLoading(false);
			}
		};
		loadPublicCatalog();
		return () => {
			active = false;
		};
	}, [
		isAuthenticated,
		isEditMode,
		enteredPortal
	]);
	const openClienteLoginModal = (0, import_react.useCallback)((initialView = "login") => {
		setEnteredPortal(null);
		setShowPortalLauncher(false);
		setSelectedPortal("CLIENTE");
		setPortalAuthView(initialView);
		setPortalFormError(null);
		setTermsAccepted(false);
		clearAuthError();
		if (typeof window !== "undefined") window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	}, [clearAuthError]);
	(0, import_react.useEffect)(() => {
		if (!isAuthenticated || !isEmailConfirmed || enteredPortal !== "ADM" || !isAdmSessionAuthorized || data) return;
		const timerId = window.setTimeout(() => {
			setBootstrapError((prev) => prev ?? "Carregamento demorou mais de 3 segundos — painel liberado automaticamente.");
			forceEnterAdm();
		}, 3e3);
		return () => window.clearTimeout(timerId);
	}, [
		isAuthenticated,
		isEmailConfirmed,
		enteredPortal,
		isAdmSessionAuthorized,
		data,
		forceEnterAdm
	]);
	(0, import_react.useEffect)(() => {
		if (!isAuthenticated || isEmailConfirmed) return;
		const onFocus = () => {
			reloadFirebaseUser();
		};
		window.addEventListener("focus", onFocus);
		const intervalId = window.setInterval(() => {
			reloadFirebaseUser();
		}, 4e3);
		return () => {
			window.removeEventListener("focus", onFocus);
			window.clearInterval(intervalId);
		};
	}, [
		isAuthenticated,
		isEmailConfirmed,
		reloadFirebaseUser
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (gpsWatchRef.current !== null && navigator.geolocation) {
				navigator.geolocation.clearWatch(gpsWatchRef.current.watchId);
				gpsWatchRef.current = null;
			}
			if (gpsHeartbeatRef.current !== null) {
				window.clearInterval(gpsHeartbeatRef.current.intervalId);
				gpsHeartbeatRef.current = null;
			}
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isAuthenticated || !isEmailConfirmed || !isOnline || simulatingGpsForId === null) return;
		const intervalId = window.setInterval(async () => {
			const snapshot = latestDataRef.current;
			if (!snapshot) return;
			simStepRef.current += 1;
			const now = Date.now();
			const targets = snapshot.entregadores.filter((ent) => {
				if (!ent.gpsAtivo) return false;
				if (ent.status !== "ONLINE" && ent.status !== "EM_ROTA") return false;
				if (ent.id !== simulatingGpsForId) return false;
				if (typeof ent.lat !== "number" || typeof ent.lng !== "number") return false;
				const lastHardwareFix = hardwareGpsActiveRef.current[ent.id] ?? 0;
				if (now - lastHardwareFix < 15e3) return false;
				return true;
			});
			if (targets.length === 0) return;
			await Promise.all(targets.map(async (ent) => {
				const driverBatch = getDriverActiveBatchOrders(ent.id, snapshot.pedidos);
				if (driverBatch.length === 0) return;
				const firstStore = snapshot.lojas.find((l) => l.id === driverBatch[0].lojaId);
				const orderedStops = orderBatchDeliveriesByProximity(driverBatch, firstStore ?? null);
				const activeOrder = (orderedStops.find((s) => !s.pedido.coletadoLojaEm) ?? orderedStops[0])?.pedido;
				if (!activeOrder) return;
				const curLat = ent.lat;
				const curLng = ent.lng;
				const goingToStore = !activeOrder.coletadoLojaEm;
				const storeForOrder = firstStore && firstStore.id === activeOrder.lojaId ? firstStore : snapshot.lojas.find((l) => l.id === activeOrder.lojaId);
				const targetLat = goingToStore && storeForOrder && isValidNonZeroCoords(storeForOrder.lat, storeForOrder.lng) ? storeForOrder.lat : activeOrder.destinoLat;
				const targetLng = goingToStore && storeForOrder && isValidNonZeroCoords(storeForOrder.lat, storeForOrder.lng) ? storeForOrder.lng : activeOrder.destinoLng;
				if (!isValidNonZeroCoords(targetLat, targetLng)) return;
				const dLat = targetLat - curLat;
				const dLng = targetLng - curLng;
				if (Math.hypot(dLat, dLng) <= 35e-5) return;
				const nextLat = curLat + dLat * .18;
				const nextLng = curLng + dLng * .18;
				try {
					syncDriverGpsToFirestore({
						entregadorId: ent.id,
						online: true,
						lat: nextLat,
						lng: nextLng,
						nome: ent.nome
					});
					await apiFetch(`/api/entregadores/${ent.id}/gps`, {
						method: "POST",
						body: JSON.stringify({
							gpsAtivo: true,
							lat: nextLat,
							lng: nextLng,
							isSimulated: true
						})
					});
				} catch {}
			}));
			await silentRefresh();
		}, 2600);
		return () => window.clearInterval(intervalId);
	}, [
		isAuthenticated,
		isEmailConfirmed,
		isOnline,
		simulatingGpsForId,
		apiFetch,
		silentRefresh
	]);
	const stopGpsWatch = (0, import_react.useCallback)((entregadorId) => {
		if (gpsWatchRef.current && (entregadorId === void 0 || gpsWatchRef.current.entregadorId === entregadorId)) {
			if (navigator.geolocation) navigator.geolocation.clearWatch(gpsWatchRef.current.watchId);
			gpsWatchRef.current = null;
		}
		if (gpsHeartbeatRef.current && (entregadorId === void 0 || gpsHeartbeatRef.current.entregadorId === entregadorId)) {
			window.clearInterval(gpsHeartbeatRef.current.intervalId);
			gpsHeartbeatRef.current = null;
		}
	}, []);
	const isFakeGpsServerError = (0, import_react.useCallback)((err) => {
		if ((typeof err === "object" && err !== null && "code" in err ? String(err.code ?? "") : "") === "FAKE_GPS_DETECTED") return true;
		const msg = err instanceof Error ? err.message.toLowerCase() : "";
		return msg.includes("gps fake") || msg.includes("fake gps") || msg.includes("localização falsa") || msg.includes("gps joystick");
	}, []);
	const applyOfflineMutation = (0, import_react.useCallback)((item) => {
		const nextQueue = enqueueOfflineAction(item);
		setPendingSyncCount(nextQueue.length);
		const base = latestDataRef.current ?? readPersistentBootstrapCache();
		if (!base) return null;
		const merged = applyOfflineQueueToBootstrap(base, nextQueue);
		setData(merged);
		writePersistentBootstrapCache(merged);
		return merged;
	}, []);
	const patchDriverLocalState = (0, import_react.useCallback)((entregadorId, patch) => {
		if (latestRealtimeSlicesRef.current.entregadores) latestRealtimeSlicesRef.current.entregadores = latestRealtimeSlicesRef.current.entregadores.map((ent) => ent.id === entregadorId ? {
			...ent,
			...patch
		} : ent);
		setData((prev) => {
			if (!prev) return prev;
			const next = {
				...prev,
				entregadores: prev.entregadores.map((ent) => ent.id === entregadorId ? {
					...ent,
					...patch
				} : ent)
			};
			latestDataRef.current = next;
			writePersistentBootstrapCache(next);
			return next;
		});
	}, []);
	const isDriverIntentOffline = (0, import_react.useCallback)((entregadorId) => {
		const intent = driverOnlineIntentRef.current[entregadorId];
		if (intent && intent.desired === false) return true;
		const currentEnt = latestDataRef.current?.entregadores.find((e) => e.id === entregadorId);
		if (currentEnt && !intent && !currentEnt.gpsAtivo && currentEnt.status === "OFFLINE") return true;
		return false;
	}, []);
	const triggerFakeGpsLock = (0, import_react.useCallback)((entregadorId) => {
		const nextSeq = ++driverIntentSeqRef.current;
		driverOnlineIntentRef.current[entregadorId] = {
			desired: false,
			seq: nextSeq,
			updatedAt: Date.now()
		};
		stopGpsWatch(entregadorId);
		delete hardwareGpsActiveRef.current[entregadorId];
		lastRealGpsSampleRef.current = null;
		setSimulatingGpsForId((curr) => curr === entregadorId ? null : curr);
		setFakeGpsModalOpen(true);
		const currentEnt = latestDataRef.current?.entregadores.find((e) => e.id === entregadorId);
		patchDriverLocalState(entregadorId, {
			gpsAtivo: false,
			status: currentEnt?.status === "RESERVA" ? "RESERVA" : "OFFLINE",
			ultimaAtividadeEm: (/* @__PURE__ */ new Date()).toISOString()
		});
		syncDriverGpsToFirestore({
			entregadorId,
			online: false,
			nome: currentEnt?.nome
		});
		if (typeof navigator === "undefined" || navigator.onLine !== false) apiFetch(`/api/entregadores/${entregadorId}/gps`, {
			method: "POST",
			body: JSON.stringify({ gpsAtivo: false })
		}).catch(() => {});
	}, [
		stopGpsWatch,
		apiFetch,
		patchDriverLocalState
	]);
	const pushHardwareGpsPosition = (0, import_react.useCallback)(async (entregadorId, pos, forceImmediate = false, expectedSeq) => {
		if (isDriverIntentOffline(entregadorId)) return;
		if (expectedSeq !== void 0 && driverOnlineIntentRef.current[entregadorId] && driverOnlineIntentRef.current[entregadorId].seq !== expectedSeq) return;
		if (evaluateGpsPositionForSpoofing(pos, lastRealGpsSampleRef.current).isFake) {
			triggerFakeGpsLock(entregadorId);
			return;
		}
		const lat = pos.coords.latitude;
		const lng = pos.coords.longitude;
		if (!isValidNonZeroCoords(lat, lng)) return;
		lastRealGpsSampleRef.current = {
			lat,
			lng,
			accuracy: Number.isFinite(pos.coords.accuracy) ? pos.coords.accuracy : null,
			timestamp: pos.timestamp || Date.now()
		};
		lastLocalGpsRef.current = {
			lat,
			lng
		};
		setGpsWarningMessage(null);
		const now = Date.now();
		if (!forceImmediate && now - lastGpsPushRef.current < 1e4) return;
		if (isDriverIntentOffline(entregadorId)) return;
		hardwareGpsActiveRef.current[entregadorId] = now;
		lastGpsPushRef.current = now;
		const stampIso = new Date(now).toISOString();
		const currentEnt = latestDataRef.current?.entregadores.find((e) => e.id === entregadorId);
		const hasActiveRun = (latestDataRef.current?.pedidos ?? []).some((p) => p.entregadorId === entregadorId && p.status === "EM_ENTREGA");
		patchDriverLocalState(entregadorId, {
			gpsAtivo: true,
			status: currentEnt?.status === "RESERVA" ? "RESERVA" : hasActiveRun ? "EM_ROTA" : "ONLINE",
			lat,
			lng,
			gpsUpdatedAt: stampIso,
			ultimaAtividadeEm: stampIso
		});
		syncDriverGpsToFirestore({
			entregadorId,
			online: true,
			lat,
			lng,
			nome: currentEnt?.nome
		});
		if (typeof navigator !== "undefined" && navigator.onLine === false) {
			applyOfflineMutation({
				type: "GPS_UPDATE",
				entregadorId,
				gpsAtivo: true,
				lat,
				lng
			});
			return;
		}
		try {
			await apiFetch(`/api/entregadores/${entregadorId}/gps`, {
				method: "POST",
				body: JSON.stringify({
					gpsAtivo: true,
					lat,
					lng,
					mocked: extractPositionMockFlag(pos),
					accuracy: pos.coords.accuracy,
					isSimulated: false
				})
			});
		} catch (err) {
			if (isDriverIntentOffline(entregadorId)) return;
			if (isFakeGpsServerError(err)) triggerFakeGpsLock(entregadorId);
			else if (isNetworkUnavailableError(err)) applyOfflineMutation({
				type: "GPS_UPDATE",
				entregadorId,
				gpsAtivo: true,
				lat,
				lng
			});
		}
	}, [
		isDriverIntentOffline,
		triggerFakeGpsLock,
		patchDriverLocalState,
		applyOfflineMutation,
		apiFetch,
		isFakeGpsServerError
	]);
	const runAction = (0, import_react.useCallback)(async (fn, successMessage) => {
		setBusy(true);
		try {
			const res = await fn();
			await refreshAll();
			if (successMessage) notify("ok", successMessage);
			return res;
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Erro ao executar operação.";
			notify("err", msg);
			return;
		} finally {
			setBusy(false);
		}
	}, [refreshAll, notify]);
	const forceOfflineDueToGpsUnavailable = (0, import_react.useCallback)(async (entregadorId) => {
		if (driverOnlineIntentRef.current[entregadorId]?.desired === false) {
			stopGpsWatch(entregadorId);
			return;
		}
		const hasActiveRun = (latestDataRef.current?.pedidos ?? []).some((p) => p.entregadorId === entregadorId && p.status === "EM_ENTREGA");
		const gpsMsg = "Ligue o GPS para ficar ONLINE e receber pedidos";
		const nextSeq = ++driverIntentSeqRef.current;
		driverOnlineIntentRef.current[entregadorId] = {
			desired: false,
			seq: nextSeq,
			updatedAt: Date.now()
		};
		stopGpsWatch(entregadorId);
		delete hardwareGpsActiveRef.current[entregadorId];
		lastRealGpsSampleRef.current = null;
		setGpsWarningMessage(gpsMsg);
		notify("err", gpsMsg);
		const currentEnt = latestDataRef.current?.entregadores.find((e) => e.id === entregadorId);
		if (!hasActiveRun) patchDriverLocalState(entregadorId, {
			gpsAtivo: false,
			status: currentEnt?.status === "RESERVA" ? "RESERVA" : "OFFLINE",
			ultimaAtividadeEm: (/* @__PURE__ */ new Date()).toISOString()
		});
		syncDriverGpsToFirestore({
			entregadorId,
			online: false,
			nome: currentEnt?.nome
		});
		if (typeof navigator !== "undefined" && navigator.onLine !== false) try {
			await apiFetch(`/api/entregadores/${entregadorId}/gps`, {
				method: "POST",
				body: JSON.stringify({ gpsAtivo: false })
			});
		} catch {}
	}, [
		stopGpsWatch,
		notify,
		apiFetch,
		patchDriverLocalState
	]);
	const sendDriverKeepAliveHeartbeat = (0, import_react.useCallback)(async (entregadorId, expectedSeq) => {
		if (isDriverIntentOffline(entregadorId)) return;
		if (expectedSeq !== void 0 && driverOnlineIntentRef.current[entregadorId] && driverOnlineIntentRef.current[entregadorId].seq !== expectedSeq) return;
		const ent = latestDataRef.current?.entregadores.find((e) => e.id === entregadorId);
		if (ent && ent.status === "RESERVA") return;
		const candidateLat = lastLocalGpsRef.current?.lat ?? (typeof ent?.lat === "number" ? ent.lat : null);
		const candidateLng = lastLocalGpsRef.current?.lng ?? (typeof ent?.lng === "number" ? ent.lng : null);
		if (!isValidNonZeroCoords(candidateLat, candidateLng)) return;
		const fallbackLat = candidateLat;
		const fallbackLng = candidateLng;
		const now = Date.now();
		hardwareGpsActiveRef.current[entregadorId] = now;
		lastGpsPushRef.current = now;
		const stampIso = new Date(now).toISOString();
		const hasActiveRun = (latestDataRef.current?.pedidos ?? []).some((p) => p.entregadorId === entregadorId && p.status === "EM_ENTREGA");
		patchDriverLocalState(entregadorId, {
			gpsAtivo: true,
			status: hasActiveRun ? "EM_ROTA" : "ONLINE",
			lat: fallbackLat,
			lng: fallbackLng,
			gpsUpdatedAt: stampIso,
			ultimaAtividadeEm: stampIso
		});
		syncDriverGpsToFirestore({
			entregadorId,
			online: true,
			lat: fallbackLat,
			lng: fallbackLng,
			nome: ent?.nome
		});
		if (typeof navigator !== "undefined" && navigator.onLine === false) return;
		try {
			await apiFetch(`/api/entregadores/${entregadorId}/gps`, {
				method: "POST",
				body: JSON.stringify({
					gpsAtivo: true,
					lat: fallbackLat,
					lng: fallbackLng,
					mocked: false,
					isSimulated: false
				})
			});
		} catch {}
	}, [
		apiFetch,
		isDriverIntentOffline,
		patchDriverLocalState
	]);
	const startRealGpsTracking = (0, import_react.useCallback)((entregadorId, expectedSeq) => {
		if (isDriverIntentOffline(entregadorId)) {
			stopGpsWatch(entregadorId);
			return;
		}
		if (typeof navigator === "undefined" || !navigator.geolocation) {
			forceOfflineDueToGpsUnavailable(entregadorId);
			return;
		}
		const watchSeq = expectedSeq ?? driverOnlineIntentRef.current[entregadorId]?.seq ?? ++driverIntentSeqRef.current;
		stopGpsWatch();
		const watchId = navigator.geolocation.watchPosition((pos) => {
			pushHardwareGpsPosition(entregadorId, pos, false, watchSeq);
		}, (err) => {
			if (isDriverIntentOffline(entregadorId)) return;
			if (err.code === 1) forceOfflineDueToGpsUnavailable(entregadorId);
		}, {
			enableHighAccuracy: true,
			maximumAge: 5e3,
			timeout: 15e3
		});
		gpsWatchRef.current = {
			entregadorId,
			watchId
		};
		const intervalId = window.setInterval(() => {
			if (isDriverIntentOffline(entregadorId)) {
				stopGpsWatch(entregadorId);
				return;
			}
			if (!navigator.geolocation) return;
			navigator.geolocation.getCurrentPosition((pos) => {
				pushHardwareGpsPosition(entregadorId, pos, true, watchSeq);
			}, (err) => {
				if (isDriverIntentOffline(entregadorId)) return;
				if (err.code === 1) {
					forceOfflineDueToGpsUnavailable(entregadorId);
					return;
				}
				navigator.geolocation.getCurrentPosition((lowPos) => {
					pushHardwareGpsPosition(entregadorId, lowPos, true, watchSeq);
				}, () => {
					sendDriverKeepAliveHeartbeat(entregadorId, watchSeq);
				}, {
					enableHighAccuracy: false,
					maximumAge: 3e4,
					timeout: 8e3
				});
			}, {
				enableHighAccuracy: true,
				maximumAge: 1e4,
				timeout: 1e4
			});
		}, 2e4);
		gpsHeartbeatRef.current = {
			entregadorId,
			intervalId
		};
	}, [
		isDriverIntentOffline,
		stopGpsWatch,
		pushHardwareGpsPosition,
		forceOfflineDueToGpsUnavailable,
		sendDriverKeepAliveHeartbeat
	]);
	const handleToggleGps = (0, import_react.useCallback)(async (entregadorId, active, climaDeclarado) => {
		const gpsRequiredWarning = "Ligue o GPS para ficar ONLINE e receber pedidos";
		const currentEnt = (latestDataRef.current?.entregadores ?? data?.entregadores ?? []).find((e) => e.id === entregadorId);
		const hasActiveRun = (latestDataRef.current?.pedidos ?? data?.pedidos ?? []).some((p) => p.entregadorId === entregadorId && p.status === "EM_ENTREGA");
		if (!active) {
			if (hasActiveRun) {
				notify("err", "Você está em uma entrega ativa. Finalize a entrega antes de ficar OFFLINE.");
				return;
			}
			const offSeq = ++driverIntentSeqRef.current;
			driverOnlineIntentRef.current[entregadorId] = {
				desired: false,
				seq: offSeq,
				updatedAt: Date.now()
			};
			reconciledStaleDriverRef.current.add(entregadorId);
			stopGpsWatch(entregadorId);
			delete hardwareGpsActiveRef.current[entregadorId];
			lastRealGpsSampleRef.current = null;
			if (simulatingGpsForId === entregadorId) setSimulatingGpsForId(null);
			const offStamp = (/* @__PURE__ */ new Date()).toISOString();
			patchDriverLocalState(entregadorId, {
				gpsAtivo: false,
				status: currentEnt?.status === "RESERVA" ? "RESERVA" : "OFFLINE",
				ultimaAtividadeEm: offStamp
			});
			syncDriverGpsToFirestore({
				entregadorId,
				online: false,
				nome: currentEnt?.nome
			});
			if (typeof navigator !== "undefined" && navigator.onLine === false) {
				applyOfflineMutation({
					type: "GPS_UPDATE",
					entregadorId,
					gpsAtivo: false
				});
				notify("ok", "Você ficou OFFLINE localmente (sincroniza ao voltar o sinal).");
				return;
			}
			try {
				setBusy(true);
				await apiFetch(`/api/entregadores/${entregadorId}/gps`, {
					method: "POST",
					body: JSON.stringify({ gpsAtivo: false })
				});
				if (driverOnlineIntentRef.current[entregadorId]?.seq === offSeq) notify("ok", "Você ficou OFFLINE. Todos os apps foram sincronizados.");
			} catch (err) {
				if (isNetworkUnavailableError(err)) {
					applyOfflineMutation({
						type: "GPS_UPDATE",
						entregadorId,
						gpsAtivo: false
					});
					notify("ok", "Você ficou OFFLINE localmente (sincroniza ao voltar o sinal).");
				} else notify("err", err instanceof Error ? err.message : "Erro ao ficar OFFLINE.");
			} finally {
				setBusy(false);
			}
			return;
		}
		if (isFakeGpsBridgeActive()) {
			triggerFakeGpsLock(entregadorId);
			return;
		}
		if (typeof navigator === "undefined" || !navigator.geolocation) {
			setGpsWarningMessage(gpsRequiredWarning);
			notify("err", gpsRequiredWarning);
			return;
		}
		const onSeq = ++driverIntentSeqRef.current;
		driverOnlineIntentRef.current[entregadorId] = {
			desired: true,
			seq: onSeq,
			updatedAt: Date.now()
		};
		reconciledStaleDriverRef.current.add(entregadorId);
		setBusy(true);
		let realPos = null;
		let permissionDenied = false;
		try {
			realPos = await new Promise((resolve, reject) => {
				navigator.geolocation.getCurrentPosition(resolve, reject, {
					enableHighAccuracy: true,
					timeout: 8e3,
					maximumAge: 1e4
				});
			});
		} catch (firstErr) {
			const geoErr = firstErr;
			if (geoErr && geoErr.code === 1) permissionDenied = true;
			else try {
				realPos = await new Promise((resolve, reject) => {
					navigator.geolocation.getCurrentPosition(resolve, reject, {
						enableHighAccuracy: false,
						timeout: 8e3,
						maximumAge: 6e4
					});
				});
			} catch (secondErr) {
				const secondGeoErr = secondErr;
				if (secondGeoErr && secondGeoErr.code === 1) permissionDenied = true;
			}
		}
		if (driverOnlineIntentRef.current[entregadorId]?.seq !== onSeq || driverOnlineIntentRef.current[entregadorId]?.desired !== true) {
			setBusy(false);
			return;
		}
		if (permissionDenied) {
			driverOnlineIntentRef.current[entregadorId] = {
				desired: false,
				seq: ++driverIntentSeqRef.current,
				updatedAt: Date.now()
			};
			setBusy(false);
			setGpsWarningMessage(gpsRequiredWarning);
			notify("err", gpsRequiredWarning);
			return;
		}
		let realLat = null;
		let realLng = null;
		let realAccuracy;
		let realMocked = false;
		if (realPos) {
			if (evaluateGpsPositionForSpoofing(realPos, lastRealGpsSampleRef.current).isFake) {
				setBusy(false);
				triggerFakeGpsLock(entregadorId);
				return;
			}
			if (isValidNonZeroCoords(realPos.coords.latitude, realPos.coords.longitude)) {
				realLat = realPos.coords.latitude;
				realLng = realPos.coords.longitude;
				realAccuracy = Number.isFinite(realPos.coords.accuracy) ? realPos.coords.accuracy : void 0;
				realMocked = extractPositionMockFlag(realPos);
			}
		} else {
			const fallbackLat = lastLocalGpsRef.current?.lat ?? (typeof currentEnt?.lat === "number" ? currentEnt.lat : null);
			const fallbackLng = lastLocalGpsRef.current?.lng ?? (typeof currentEnt?.lng === "number" ? currentEnt.lng : null);
			if (isValidNonZeroCoords(fallbackLat, fallbackLng)) {
				realLat = fallbackLat;
				realLng = fallbackLng;
			}
		}
		if (!isValidNonZeroCoords(realLat, realLng)) {
			driverOnlineIntentRef.current[entregadorId] = {
				desired: false,
				seq: ++driverIntentSeqRef.current,
				updatedAt: Date.now()
			};
			setBusy(false);
			setGpsWarningMessage(gpsRequiredWarning);
			notify("err", gpsRequiredWarning);
			return;
		}
		const validLat = realLat;
		const validLng = realLng;
		const now = Date.now();
		const stampIso = new Date(now).toISOString();
		if (realPos) lastRealGpsSampleRef.current = {
			lat: validLat,
			lng: validLng,
			accuracy: realAccuracy ?? null,
			timestamp: realPos.timestamp || now
		};
		lastLocalGpsRef.current = {
			lat: validLat,
			lng: validLng
		};
		hardwareGpsActiveRef.current[entregadorId] = now;
		lastGpsPushRef.current = now;
		setGpsWarningMessage(null);
		patchDriverLocalState(entregadorId, {
			gpsAtivo: true,
			status: currentEnt?.status === "RESERVA" ? "RESERVA" : hasActiveRun ? "EM_ROTA" : "ONLINE",
			lat: validLat,
			lng: validLng,
			gpsUpdatedAt: stampIso,
			ultimaAtividadeEm: stampIso
		});
		syncDriverGpsToFirestore({
			entregadorId,
			online: true,
			lat: validLat,
			lng: validLng,
			nome: currentEnt?.nome
		});
		if (typeof navigator !== "undefined" && navigator.onLine === false) {
			applyOfflineMutation({
				type: "GPS_UPDATE",
				entregadorId,
				gpsAtivo: true,
				lat: validLat,
				lng: validLng
			});
			notify("ok", "GPS real ligado no modo offline!");
			setBusy(false);
		} else try {
			await apiFetch(`/api/entregadores/${entregadorId}/gps`, {
				method: "POST",
				body: JSON.stringify({
					gpsAtivo: true,
					lat: validLat,
					lng: validLng,
					mocked: realMocked,
					...realAccuracy !== void 0 ? { accuracy: realAccuracy } : {},
					isSimulated: false,
					...climaDeclarado ? { climaDeclarado } : {}
				})
			});
			if (driverOnlineIntentRef.current[entregadorId]?.seq !== onSeq || driverOnlineIntentRef.current[entregadorId]?.desired !== true) {
				setBusy(false);
				return;
			}
			notify("ok", climaDeclarado === "MAU_TEMPO" ? "Você está ONLINE! Mau tempo registrado e sincronizado na região." : "Você está ONLINE! GPS ativo e sincronizado em todos os apps.");
		} catch (err) {
			if (isFakeGpsServerError(err)) {
				triggerFakeGpsLock(entregadorId);
				setBusy(false);
				return;
			}
			if (isNetworkUnavailableError(err)) {
				applyOfflineMutation({
					type: "GPS_UPDATE",
					entregadorId,
					gpsAtivo: true,
					lat: validLat,
					lng: validLng
				});
				notify("ok", "Você está ONLINE localmente (sincroniza ao voltar o sinal).");
			} else {
				driverOnlineIntentRef.current[entregadorId] = {
					desired: false,
					seq: ++driverIntentSeqRef.current,
					updatedAt: Date.now()
				};
				patchDriverLocalState(entregadorId, {
					gpsAtivo: false,
					status: currentEnt?.status === "RESERVA" ? "RESERVA" : "OFFLINE"
				});
				notify("err", err instanceof Error ? err.message : "Erro ao ficar ONLINE.");
				setBusy(false);
				return;
			}
		} finally {
			setBusy(false);
		}
		if (driverOnlineIntentRef.current[entregadorId]?.seq === onSeq && driverOnlineIntentRef.current[entregadorId]?.desired === true) startRealGpsTracking(entregadorId, onSeq);
		if (navigator.permissions?.query) navigator.permissions.query({ name: "geolocation" }).then((perm) => {
			let wasGranted = perm.state === "granted";
			perm.onchange = () => {
				if (wasGranted && perm.state === "denied" && driverOnlineIntentRef.current[entregadorId]?.desired === true) forceOfflineDueToGpsUnavailable(entregadorId);
				wasGranted = perm.state === "granted";
			};
		}).catch(() => {});
	}, [
		stopGpsWatch,
		simulatingGpsForId,
		applyOfflineMutation,
		notify,
		apiFetch,
		triggerFakeGpsLock,
		patchDriverLocalState,
		data?.entregadores,
		data?.pedidos,
		isFakeGpsServerError,
		startRealGpsTracking,
		forceOfflineDueToGpsUnavailable
	]);
	(0, import_react.useEffect)(() => {
		if (enteredPortal !== "ENTREGADOR" || !data) return;
		const targetDriverId = verifiedEntregadorId ?? (customSession?.portal === "ENTREGADOR" ? customSession.targetId : null);
		const candidate = (targetDriverId ? data.entregadores.find((e) => e.id === targetDriverId) : null) ?? data.entregadores[0];
		if (!candidate || candidate.status === "RESERVA") return;
		const hasRun = data.pedidos.some((p) => p.entregadorId === candidate.id && p.status === "EM_ENTREGA");
		const intent = driverOnlineIntentRef.current[candidate.id];
		const effective = getEffectiveDriverStatus(candidate);
		if (!hasRun && !candidate.gpsAtivo && candidate.status === "OFFLINE" && gpsWatchRef.current?.entregadorId === candidate.id && (!intent || Date.now() - intent.updatedAt > 4e3)) {
			driverOnlineIntentRef.current[candidate.id] = {
				desired: false,
				seq: ++driverIntentSeqRef.current,
				updatedAt: Date.now()
			};
			stopGpsWatch(candidate.id);
			return;
		}
		if (!hasRun && !intent && (Boolean(candidate.gpsAtivo) || candidate.status === "ONLINE" || candidate.status === "EM_ROTA") && (effective === "OFFLINE" || !isDriverHeartbeatFresh(candidate.gpsUpdatedAt ?? candidate.ultimaAtividadeEm ?? null))) {
			if (!reconciledStaleDriverRef.current.has(candidate.id)) {
				reconciledStaleDriverRef.current.add(candidate.id);
				driverOnlineIntentRef.current[candidate.id] = {
					desired: false,
					seq: ++driverIntentSeqRef.current,
					updatedAt: Date.now()
				};
				stopGpsWatch(candidate.id);
				patchDriverLocalState(candidate.id, {
					gpsAtivo: false,
					status: "OFFLINE",
					ultimaAtividadeEm: (/* @__PURE__ */ new Date()).toISOString()
				});
				syncDriverGpsToFirestore({
					entregadorId: candidate.id,
					online: false,
					nome: candidate.nome
				});
				if (typeof navigator === "undefined" || navigator.onLine !== false) apiFetch(`/api/entregadores/${candidate.id}/gps`, {
					method: "POST",
					body: JSON.stringify({ gpsAtivo: false })
				}).catch(() => {});
			}
			return;
		}
		if ((hasRun || effective === "ONLINE" || effective === "EM_ROTA") && intent?.desired !== false && gpsWatchRef.current === null && navigator.geolocation) {
			const resumeSeq = intent?.desired === true ? intent.seq : ++driverIntentSeqRef.current;
			driverOnlineIntentRef.current[candidate.id] = {
				desired: true,
				seq: resumeSeq,
				updatedAt: Date.now()
			};
			startRealGpsTracking(candidate.id, resumeSeq);
			sendDriverKeepAliveHeartbeat(candidate.id, resumeSeq);
		}
	}, [
		enteredPortal,
		data,
		verifiedEntregadorId,
		customSession?.portal,
		customSession?.targetId,
		startRealGpsTracking,
		stopGpsWatch,
		patchDriverLocalState,
		apiFetch,
		sendDriverKeepAliveHeartbeat
	]);
	(0, import_react.useEffect)(() => {
		if (enteredPortal !== "ENTREGADOR") return;
		const refreshHeartbeatNow = () => {
			const activeId = gpsWatchRef.current?.entregadorId ?? verifiedEntregadorId ?? (customSession?.portal === "ENTREGADOR" ? customSession.targetId : null);
			if (!activeId) return;
			if (isDriverIntentOffline(activeId)) return;
			const currentEnt = latestDataRef.current?.entregadores.find((e) => e.id === activeId);
			if (!currentEnt || currentEnt.status === "RESERVA") return;
			const hasRun = (latestDataRef.current?.pedidos ?? []).some((p) => p.entregadorId === activeId && p.status === "EM_ENTREGA");
			const eff = getEffectiveDriverStatus(currentEnt);
			if (!hasRun && eff === "OFFLINE" && driverOnlineIntentRef.current[activeId]?.desired !== true) return;
			const seq = driverOnlineIntentRef.current[activeId]?.seq;
			if (navigator.geolocation) navigator.geolocation.getCurrentPosition((pos) => {
				pushHardwareGpsPosition(activeId, pos, true, seq);
			}, () => {
				sendDriverKeepAliveHeartbeat(activeId, seq);
			}, {
				enableHighAccuracy: false,
				maximumAge: 2e4,
				timeout: 8e3
			});
			else sendDriverKeepAliveHeartbeat(activeId, seq);
		};
		const handleVisibility = () => {
			if (document.visibilityState === "visible") refreshHeartbeatNow();
		};
		document.addEventListener("visibilitychange", handleVisibility);
		window.addEventListener("focus", refreshHeartbeatNow);
		window.addEventListener("online", refreshHeartbeatNow);
		return () => {
			document.removeEventListener("visibilitychange", handleVisibility);
			window.removeEventListener("focus", refreshHeartbeatNow);
			window.removeEventListener("online", refreshHeartbeatNow);
		};
	}, [
		enteredPortal,
		verifiedEntregadorId,
		customSession?.portal,
		customSession?.targetId,
		isDriverIntentOffline,
		pushHardwareGpsPosition,
		sendDriverKeepAliveHeartbeat
	]);
	const handleToggleLoja = (0, import_react.useCallback)(async (id, ativa, climaDeclarado, options) => {
		const toastMessage = ativa ? options?.abertaForaDoHorario ? "Loja aberta fora do horário normal!" : climaDeclarado === "MAU_TEMPO" ? "Loja aberta com aviso de MAU TEMPO sincronizado!" : "Loja aberta com tempo registrado!" : options?.pausaMotivo || "Loja pausada!";
		await runAction(() => apiFetch(`/api/lojas/${id}`, {
			method: "PATCH",
			body: JSON.stringify({
				ativa,
				...climaDeclarado ? { climaDeclarado } : {},
				...options?.abertaForaDoHorario !== void 0 ? { abertaForaDoHorario: options.abertaForaDoHorario } : {},
				...options?.pausaMotivo !== void 0 ? { pausaMotivo: options.pausaMotivo } : {},
				...options?.inatividadeMinutos !== void 0 ? { inatividadeMinutos: options.inatividadeMinutos } : {},
				...options?.inatividadeAteMs !== void 0 ? { inatividadeAteMs: options.inatividadeAteMs } : {}
			})
		}), toastMessage);
	}, [runAction, apiFetch]);
	const prevTerminalOrderStatusesRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	(0, import_react.useEffect)(() => {
		if (!isAuthenticated || !isEmailConfirmed || !enteredPortal || !firebaseUid) {
			prevTerminalOrderStatusesRef.current.clear();
			return;
		}
		let financeRefreshTimer = null;
		const scheduleSecondarySync = () => {
			if (financeRefreshTimer !== null) window.clearTimeout(financeRefreshTimer);
			financeRefreshTimer = window.setTimeout(() => {
				financeRefreshTimer = null;
				silentRefresh();
			}, 650);
		};
		const unsubscribeRealtime = subscribeRealtimeOrderSync({
			onPedidos: (livePedidos) => {
				latestRealtimeSlicesRef.current.pedidos = livePedidos;
				let shouldSyncWalletAndTotals = false;
				const prevMap = prevTerminalOrderStatusesRef.current;
				const hadBaseline = prevMap.size > 0;
				const nextMap = /* @__PURE__ */ new Map();
				for (const p of livePedidos) {
					const idNum = Number(p.id);
					const statusStr = String(p.status || "");
					nextMap.set(idNum, statusStr);
					if (hadBaseline) {
						if (prevMap.get(idNum) !== statusStr && (statusStr === "ENTREGUE" || statusStr === "CANCELADO" || statusStr === "DEVOLVIDO" || statusStr === "NAO_DEVOLVIDO")) shouldSyncWalletAndTotals = true;
					}
				}
				prevTerminalOrderStatusesRef.current = nextMap;
				setData((prev) => {
					if (!prev) return prev;
					const merged = applyOfflineQueueToBootstrap(scopeForActivePortal({
						...prev,
						pedidos: livePedidos
					}), readOfflineQueue());
					latestDataRef.current = merged;
					writePersistentBootstrapCache(merged);
					return merged;
				});
				if (shouldSyncWalletAndTotals) scheduleSecondarySync();
			},
			onLojas: (liveLojas) => {
				latestRealtimeSlicesRef.current.lojas = liveLojas;
				setData((prev) => {
					if (!prev) return prev;
					const merged = applyOfflineQueueToBootstrap(scopeForActivePortal({
						...prev,
						lojas: liveLojas
					}), readOfflineQueue());
					latestDataRef.current = merged;
					writePersistentBootstrapCache(merged);
					return merged;
				});
			},
			onEntregadores: (liveEntregadores) => {
				latestRealtimeSlicesRef.current.entregadores = liveEntregadores;
				setData((prev) => {
					if (!prev) return prev;
					const merged = applyOfflineQueueToBootstrap(scopeForActivePortal({
						...prev,
						entregadores: liveEntregadores
					}), readOfflineQueue());
					latestDataRef.current = merged;
					writePersistentBootstrapCache(merged);
					return merged;
				});
			},
			onClientes: (liveClientes) => {
				latestRealtimeSlicesRef.current.clientes = liveClientes;
				setData((prev) => {
					if (!prev) return prev;
					const merged = applyOfflineQueueToBootstrap(scopeForActivePortal({
						...prev,
						clientes: liveClientes
					}), readOfflineQueue());
					latestDataRef.current = merged;
					writePersistentBootstrapCache(merged);
					return merged;
				});
			},
			onConfiguracoes: enteredPortal === "ADM" ? (liveConfigs) => {
				latestRealtimeSlicesRef.current.configuracoes = liveConfigs;
				setData((prev) => {
					if (!prev) return prev;
					const next = {
						...prev,
						configuracoes: liveConfigs
					};
					latestDataRef.current = next;
					writePersistentBootstrapCache(next);
					return next;
				});
			} : void 0,
			onPedidoMensagens: (liveMensagens) => {
				latestRealtimeSlicesRef.current.pedidoMensagens = liveMensagens;
				setData((prev) => {
					if (!prev) return prev;
					const next = scopeForActivePortal({
						...prev,
						pedidoMensagens: liveMensagens
					});
					latestDataRef.current = next;
					return next;
				});
			},
			onNotificacoes: (liveNotificacoes) => {
				latestRealtimeSlicesRef.current.notificacoes = liveNotificacoes;
				setData((prev) => {
					if (!prev) return prev;
					const next = {
						...prev,
						notificacoes: liveNotificacoes
					};
					latestDataRef.current = next;
					return next;
				});
			}
		});
		return () => {
			if (financeRefreshTimer !== null) window.clearTimeout(financeRefreshTimer);
			unsubscribeRealtime();
		};
	}, [
		isAuthenticated,
		isEmailConfirmed,
		enteredPortal,
		firebaseUid,
		silentRefresh,
		scopeForActivePortal
	]);
	const [selectedLojaId, setSelectedLojaId] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return null;
		try {
			const raw = window.localStorage.getItem("btm_selected_loja_id_v1");
			const parsed = raw ? Number(raw) : NaN;
			return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
		} catch {
			return null;
		}
	});
	const handleSelectOwnerLoja = (0, import_react.useCallback)((lojaId) => {
		setSelectedLojaId(lojaId);
		if (typeof window !== "undefined") try {
			window.localStorage.setItem("btm_selected_loja_id_v1", String(lojaId));
		} catch {}
	}, []);
	const ownerLojas = (0, import_react.useMemo)(() => {
		if (enteredPortal !== "LOJA" || customSession?.portal !== "LOJA") return [];
		const lojasList = data?.lojas ?? [];
		const emailNorm = String(activeUserEmail || customSession.email || "").trim().toLowerCase();
		const uidNorm = String(auth.currentUser?.uid || "").trim();
		const primary = customSession.targetId ? lojasList.find((l) => l.id === customSession.targetId) ?? null : null;
		const ownerKeys = /* @__PURE__ */ new Set();
		if (uidNorm) ownerKeys.add(uidNorm);
		if (emailNorm) ownerKeys.add(emailNorm);
		if (primary?.id_dono) ownerKeys.add(String(primary.id_dono).trim());
		if (primary?.email) ownerKeys.add(primary.email.trim().toLowerCase());
		const matched = lojasList.filter((l) => {
			if (customSession.targetId && l.id === customSession.targetId) return true;
			const lEmail = (l.email || "").trim().toLowerCase();
			const lOwner = String(l.id_dono || "").trim();
			if (lEmail && ownerKeys.has(lEmail)) return true;
			if (lOwner && ownerKeys.has(lOwner)) return true;
			return false;
		});
		const uniqueById = /* @__PURE__ */ new Map();
		for (const item of matched) uniqueById.set(item.id, item);
		return Array.from(uniqueById.values()).sort((a, b) => a.id - b.id);
	}, [
		enteredPortal,
		customSession,
		data?.lojas,
		activeUserEmail
	]);
	const activeLojaForPresence = (0, import_react.useMemo)(() => {
		if (enteredPortal !== "LOJA" || customSession?.portal !== "LOJA") return null;
		if (selectedLojaId) {
			const bySelected = ownerLojas.find((l) => l.id === selectedLojaId);
			if (bySelected) return bySelected;
		}
		if (customSession.targetId) {
			const byId = ownerLojas.find((l) => l.id === customSession.targetId);
			if (byId) return byId;
		}
		return ownerLojas[0] ?? null;
	}, [
		enteredPortal,
		customSession,
		selectedLojaId,
		ownerLojas
	]);
	const activeLojaIdRef = (0, import_react.useRef)(null);
	const activeLojaOpenRef = (0, import_react.useRef)(false);
	const activeLojaDocIdRef = (0, import_react.useRef)(null);
	const activeLojaIdTokenRef = (0, import_react.useRef)(null);
	const seenLojaNewOrderIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const lojaOrdersBootstrappedRef = (0, import_react.useRef)(false);
	const lastProcessedBellTestAtRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		if (enteredPortal !== "LOJA" || customSession?.portal !== "LOJA") {
			lastProcessedBellTestAtRef.current = 0;
			return;
		}
		const bellTestAt = Number(activeLojaForPresence?.bellTestAt ?? 0);
		if (!bellTestAt || !Number.isFinite(bellTestAt)) return;
		if (lastProcessedBellTestAtRef.current === 0) {
			lastProcessedBellTestAtRef.current = bellTestAt;
			return;
		}
		if (bellTestAt > lastProcessedBellTestAtRef.current && Date.now() - bellTestAt < 6e4) {
			lastProcessedBellTestAtRef.current = bellTestAt;
			playLojaRestaurantBellTest();
		}
	}, [
		enteredPortal,
		customSession?.portal,
		activeLojaForPresence?.id,
		activeLojaForPresence?.bellTestAt
	]);
	(0, import_react.useEffect)(() => {
		activeLojaIdRef.current = activeLojaForPresence?.id ?? null;
		activeLojaOpenRef.current = Boolean(activeLojaForPresence?.ativa);
	}, [activeLojaForPresence?.id, activeLojaForPresence?.ativa]);
	(0, import_react.useEffect)(() => {
		const lojaId = activeLojaForPresence?.id ?? null;
		if (!lojaId || enteredPortal !== "LOJA") {
			activeLojaDocIdRef.current = null;
			return;
		}
		let cancelled = false;
		resolveLojaDocId(lojaId).then((docId) => {
			if (!cancelled) activeLojaDocIdRef.current = docId;
		});
		if (auth.currentUser) auth.currentUser.getIdToken().then((tok) => {
			if (!cancelled) activeLojaIdTokenRef.current = tok;
		}).catch(() => {});
		return () => {
			cancelled = true;
		};
	}, [activeLojaForPresence?.id, enteredPortal]);
	(0, import_react.useEffect)(() => {
		if (enteredPortal !== "LOJA") return;
		const handleUnlock = () => {
			unlockLojaBellAudio();
		};
		window.addEventListener("pointerdown", handleUnlock, { passive: true });
		window.addEventListener("keydown", handleUnlock, { passive: true });
		return () => {
			window.removeEventListener("pointerdown", handleUnlock);
			window.removeEventListener("keydown", handleUnlock);
		};
	}, [enteredPortal]);
	(0, import_react.useEffect)(() => {
		if (!isAuthenticated || !isEmailConfirmed || enteredPortal !== "LOJA" || customSession?.portal !== "LOJA") {
			seenLojaNewOrderIdsRef.current.clear();
			lojaOrdersBootstrappedRef.current = false;
			stopLojaOrderBellAlert();
			return;
		}
		seenLojaNewOrderIdsRef.current.clear();
		lojaOrdersBootstrappedRef.current = false;
		return () => {
			stopLojaOrderBellAlert();
		};
	}, [
		isAuthenticated,
		isEmailConfirmed,
		enteredPortal,
		customSession?.portal,
		activeLojaForPresence?.id
	]);
	(0, import_react.useEffect)(() => {
		if (!isAuthenticated || !isEmailConfirmed || enteredPortal !== "LOJA" || customSession?.portal !== "LOJA") return;
		const lojaId = activeLojaForPresence?.id ?? null;
		if (!lojaId || !data) return;
		const novos = data.pedidos.filter((p) => Number(p.lojaId) === Number(lojaId)).filter((p) => p.status === "NOVO" && (Boolean(p.pixConfirmado) || p.formaPagamento === "DINHEIRO"));
		if (!lojaOrdersBootstrappedRef.current) {
			lojaOrdersBootstrappedRef.current = true;
			novos.forEach((p) => seenLojaNewOrderIdsRef.current.add(p.id));
			return;
		}
		if (novos.length === 0) {
			stopLojaOrderBellAlert();
			return;
		}
		const brandNew = novos.filter((p) => !seenLojaNewOrderIdsRef.current.has(p.id));
		if (brandNew.length > 0) {
			brandNew.forEach((p) => seenLojaNewOrderIdsRef.current.add(p.id));
			const newest = brandNew[0];
			const subtitle = `Pedido #${newest.id} de ${newest.clienteNome || "Cliente"} (${formatBRL(newest.valorTotal)}) aguardando aceite.`;
			if (isLojaBellEnabled()) startLojaNewOrderBellAlert({
				subtitle,
				pedidoId: newest.id
			});
			notify("ok", `Novo pedido #${newest.id} chegou!`);
		}
	}, [
		isAuthenticated,
		isEmailConfirmed,
		enteredPortal,
		customSession?.portal,
		activeLojaForPresence?.id,
		data?.pedidos,
		notify
	]);
	(0, import_react.useEffect)(() => {
		if (!isAuthenticated && activeLojaIdRef.current && activeLojaOpenRef.current) {
			const closingId = activeLojaIdRef.current;
			activeLojaOpenRef.current = false;
			stopLojaOrderBellAlert();
			closeLojaImmediatelyKeepalive({
				lojaId: closingId,
				docId: activeLojaDocIdRef.current,
				idToken: activeLojaIdTokenRef.current
			});
		}
	}, [isAuthenticated]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (enteredPortal === "LOJA" && activeLojaIdRef.current && activeLojaOpenRef.current) {
				activeLojaOpenRef.current = false;
				stopLojaOrderBellAlert();
				closeLojaImmediatelyKeepalive({
					lojaId: activeLojaIdRef.current,
					docId: activeLojaDocIdRef.current,
					idToken: activeLojaIdTokenRef.current
				});
			}
		};
	}, [enteredPortal]);
	const handlePortalLoginSubmit = async (e, portal) => {
		e.preventDefault();
		clearAuthError();
		setPortalFormError(null);
		setGateError(null);
		setGateInfo(null);
		const normalizedIdentifier = loginIdentifier.trim().toLowerCase();
		if (!isValidEmail(normalizedIdentifier)) {
			setPortalFormError("Informe um endereço de e-mail válido.");
			return;
		}
		if (!loginPassword) {
			setPortalFormError("Informe sua senha.");
			return;
		}
		if (!loginNotRobot) {
			setPortalFormError("Marque a caixinha \"Não sou um robô\" para entrar.");
			return;
		}
		const lockoutMinutes = getAccountLockoutMinutes(portal);
		const currentLockout = getAccountLockoutStatus(portal, normalizedIdentifier);
		if (currentLockout.locked && currentLockout.remainingMs > 0) {
			setPortalFormError(portal === "ADM" ? `Acesso bloqueado por ${lockoutMinutes} minutos devido a 3 tentativas de senha incorreta. Tente novamente em ${formatLockoutCountdown(currentLockout.remainingMs)}.` : `Conta inativa por ${lockoutMinutes} minutos devido a 3 erros seguidos de senha. Tente novamente em ${formatLockoutCountdown(currentLockout.remainingMs)}.`);
			setForcedResetTick((t) => t + 1);
			return;
		}
		setPortalSubmitting(true);
		pendingPortalRef.current = portal;
		const session = await portalLogin({
			portal,
			identifier: normalizedIdentifier,
			password: loginPassword,
			...portal === "ADM" ? { admSubMode } : {}
		});
		if (!session) {
			pendingPortalRef.current = null;
			setPortalSubmitting(false);
			setForcedResetTick((t) => t + 1);
			return;
		}
		setLoginPassword("");
		setLoginNotRobot(false);
		setForcedResetTick((t) => t + 1);
		if (portal === "ENTREGADOR") {
			if (session.targetId) setVerifiedEntregadorId(session.targetId);
			setEntregadorFaceSessionOk(false);
		}
		if (session.emailVerificado) {
			pendingPortalRef.current = null;
			setBootstrapError(null);
			setUsingFallbackData(false);
			enterPortalWithSplash(portal);
		} else {
			setGateError(null);
			setGateInfo("Verifique seu email e clique no link para confirmar.");
		}
		setPortalSubmitting(false);
	};
	const handlePortalGoogleLogin = async (portal) => {
		clearAuthError();
		setPortalFormError(null);
		setLoginSuccessMsg(null);
		if (!loginNotRobot) {
			setPortalFormError("Marque a caixinha \"Não sou um robô\" para entrar.");
			return;
		}
		setGoogleLoginBusy(true);
		pendingPortalRef.current = portal;
		try {
			const result = await portalGoogleLogin({
				portal,
				...portal === "ADM" ? { admSubMode } : {}
			});
			if (!result?.session) {
				pendingPortalRef.current = null;
				if (result?.requiresSignup && portal !== "ADM") {
					const msg = result.message || "Você ainda não tem cadastro. Crie sua conta primeiro.";
					lastCheckedSignupCpfRef.current = "";
					setSignupCpfDuplicateError(null);
					setSignupForm((f) => ({
						...f,
						email: result.email || f.email,
						confirmEmail: result.email || f.confirmEmail,
						nome: f.nome || result.nome || ""
					}));
					setPortalFormError(msg);
					setPortalAuthView("cadastro");
				}
				return;
			}
			const session = result.session;
			if (portal === "ENTREGADOR") {
				if (session.targetId) setVerifiedEntregadorId(session.targetId);
				setEntregadorFaceSessionOk(false);
			}
			pendingPortalRef.current = null;
			setBootstrapError(null);
			setUsingFallbackData(false);
			if (portal === "ADM" || session.emailVerificado === true) enterPortalWithSplash(portal);
			else {
				setEnteredPortal(null);
				setGateError("Confirme seu email antes de entrar.");
				setGateInfo(null);
			}
		} finally {
			setGoogleLoginBusy(false);
		}
	};
	const handleCreateFirstAdmSubmit = async (e) => {
		e.preventDefault();
		clearAuthError();
		setPortalFormError(null);
		const cleanEmail = firstAdmEmail.trim().toLowerCase();
		if (!isValidEmail(cleanEmail)) {
			setPortalFormError("Informe um e-mail válido para o primeiro ADM.");
			return;
		}
		let isoBirthDate = void 0;
		if (firstAdmBirthDate.trim()) {
			const birthCheck = validateAdultBirthDate(firstAdmBirthDate);
			if (!birthCheck.ok) {
				setPortalFormError(birthCheck.error);
				return;
			}
			isoBirthDate = birthCheck.isoDate;
		}
		const firstAdmPwdErr = validateStrongPassword(firstAdmPassword, { dataNascimento: isoBirthDate });
		if (firstAdmPwdErr) {
			setPortalFormError(firstAdmPwdErr);
			return;
		}
		if (firstAdmPassword !== firstAdmConfirmPassword) {
			setPortalFormError("As duas senhas não coincidem.");
			return;
		}
		if (!firstAdmNotRobot) {
			setPortalFormError("Marque a caixinha \"Não sou um robô\" para criar a conta ADM.");
			return;
		}
		setPortalSubmitting(true);
		try {
			const result = await createFirstAdmAccount({
				email: cleanEmail,
				password: firstAdmPassword,
				dataNascimento: isoBirthDate
			});
			if (!result.ok) {
				if (result.alreadyExists) {
					setNeedsFirstAdmSetup(false);
					setLoginIdentifier(cleanEmail);
					setPortalAuthView("login");
				}
				setPortalFormError(result.error || "Não foi possível criar o primeiro ADM.");
				return;
			}
			setNeedsFirstAdmSetup(false);
			setFirstAdmPassword("");
			setFirstAdmConfirmPassword("");
			setFirstAdmBirthDate("");
			setLoginIdentifier(cleanEmail);
			setLoginPassword("");
			setPortalAuthView("login");
			if (result.session) {
				setBootstrapError(null);
				setUsingFallbackData(false);
				enterPortalWithSplash("ADM");
			}
			notify("ok", "Primeiro ADM criado com sucesso no Firebase Auth!");
		} catch {
			setPortalFormError("Erro de conexão ao criar o primeiro ADM.");
		} finally {
			setPortalSubmitting(false);
		}
	};
	const handlePortalSignupSubmit = async (e, portal) => {
		e.preventDefault();
		clearAuthError();
		setPortalFormError(null);
		if (portal === "ADM") {
			setPortalFormError("Acesso negado. Não é permitido criar conta de ADM pelo login.");
			return;
		}
		if (portal === "CLIENTE" && !termsAccepted) {
			setPortalFormError("Marque todas as caixinhas do Termo e clique em ACEITAR antes de finalizar o cadastro.");
			return;
		}
		if (!signupNotRobot) {
			setPortalFormError("Marque a caixinha \"Não sou um robô\" para se cadastrar.");
			return;
		}
		if (!signupForm.nome.trim()) {
			setPortalFormError(portal === "LOJA" ? "Informe o nome da loja." : "Informe seu nome completo.");
			return;
		}
		if (!isValidEmail(signupForm.email)) {
			setPortalFormError("Informe um e-mail válido para confirmação.");
			return;
		}
		if (signupForm.email.trim().toLowerCase() !== signupForm.confirmEmail.trim().toLowerCase()) {
			setPortalFormError("Os e-mails digitados não conferem. Confirme seu e-mail corretamente.");
			return;
		}
		const normalizedSignupEmail = signupForm.email.trim().toLowerCase();
		const signupBirthCheck = validateAdultBirthDate(signupForm.dataNascimento);
		if (!signupBirthCheck.ok) {
			setPortalFormError(signupBirthCheck.error);
			return;
		}
		const signupPwdErr = validateStrongPassword(signupForm.password, {
			cpf: signupForm.cpf || signupForm.documento,
			dataNascimento: signupBirthCheck.isoDate,
			telefone: signupForm.telefone
		});
		if (signupPwdErr) {
			setPortalFormError(signupPwdErr);
			return;
		}
		if (portal === "CLIENTE") {
			const cpfDigits = stripDocumentDigits(signupForm.cpf);
			if (!cpfDigits || !isValidCpf(cpfDigits)) {
				setPortalFormError("CPF verdadeiro e válido obrigatório (000.000.000-00).");
				return;
			}
			if (!signupForm.telefone.trim() || !signupForm.endereco.trim()) {
				setPortalFormError("Informe telefone e endereço.");
				return;
			}
		} else if (portal === "LOJA") {
			if (!signupForm.proprietarioNome.trim()) {
				setPortalFormError("Informe o nome do proprietário ou representante da loja.");
				return;
			}
			const docDigits = stripDocumentDigits(signupForm.documento);
			if (!docDigits || !isValidCpfOrCnpj(docDigits)) {
				setPortalFormError("CPF ou CNPJ obrigatório e válido.");
				return;
			}
			if (!signupForm.telefone.trim()) {
				setPortalFormError("Informe o telefone da loja.");
				return;
			}
			if (!signupForm.endereco.trim()) {
				setPortalFormError("Informe o endereço da loja.");
				return;
			}
			if (!signupForm.logoDataUrl) {
				setPortalFormError("Envie a logo da sua loja para continuar.");
				return;
			}
			if (!signupForm.termoAssinadoDataUrl) {
				setPortalFormError("Baixe os termos em PDF, assine e envie o termo assinado.");
				return;
			}
			if (!signupForm.rgIdentidadeDataUrl) {
				setPortalFormError("Envie o RG ou Identidade do proprietário/representante para conferir a assinatura.");
				return;
			}
		} else if (portal === "ENTREGADOR") {
			const cpfDigits = stripDocumentDigits(signupForm.cpf);
			if (!cpfDigits || !isValidCpf(cpfDigits)) {
				setPortalFormError("CPF obrigatório e válido (000.000.000-00).");
				return;
			}
			if (!signupForm.telefone.trim() || !signupForm.endereco.trim() || !signupForm.cidade.trim()) {
				setPortalFormError("Informe telefone, endereço completo e cidade.");
				return;
			}
			if (signupForm.tipoVeiculo !== "BICICLETA" && signupForm.tipoVeiculo !== "BIKE_ELETRICA" && signupForm.tipoVeiculo !== "MOTO" && signupForm.tipoVeiculo !== "CARRO") {
				setPortalFormError("Selecione o meio de entrega: Bicicleta, Bike elétrica, Moto ou Carro.");
				return;
			}
			if (signupForm.tipoVeiculo === "MOTO" || signupForm.tipoVeiculo === "CARRO") {
				const vehicleDocLabel = signupForm.tipoVeiculo === "CARRO" ? "Carro" : "Moto";
				if (!signupForm.cnhArquivoDataUrl) {
					setPortalFormError(`Para entrega de ${vehicleDocLabel}, envie a CNH.`);
					return;
				}
				if (!signupForm.crlvArquivoDataUrl) {
					setPortalFormError(`Para entrega de ${vehicleDocLabel}, envie o CRLV do veículo.`);
					return;
				}
			}
			if (!signupForm.termoAssinadoDataUrl) {
				setPortalFormError("Baixe o termo em PDF, assine e envie o termo assinado.");
				return;
			}
			if (!signupForm.fotoRosto) {
				setPortalFormError("Tire uma SELFIE pela câmera frontal para reconhecimento facial.");
				return;
			}
		}
		setPortalSubmitting(true);
		pendingPortalRef.current = portal;
		const result = await portalSignup({
			portal,
			nome: signupForm.nome.trim(),
			proprietarioNome: portal === "LOJA" ? signupForm.proprietarioNome.trim() : void 0,
			email: normalizedSignupEmail,
			password: signupForm.password,
			telefone: signupForm.telefone.trim(),
			cpf: signupForm.cpf ? maskCpf(signupForm.cpf) : "",
			documento: signupForm.documento ? maskCpfOrCnpj(signupForm.documento) : "",
			dataNascimento: signupBirthCheck.isoDate,
			categoria: signupForm.categoria,
			categoriaOutro: "",
			endereco: signupForm.endereco.trim(),
			cidade: signupForm.cidade.trim(),
			lat: portal === "CLIENTE" || portal === "LOJA" ? signupPinCoords.lat : void 0,
			lng: portal === "CLIENTE" || portal === "LOJA" ? signupPinCoords.lng : void 0,
			estradaDeChao: signupForm.estradaDeChao,
			cidadeCapital: signupForm.cidadeCapital,
			chavePix: signupForm.chavePix.trim(),
			tipoVeiculo: signupForm.tipoVeiculo,
			fotoRosto: portal === "ENTREGADOR" ? signupForm.fotoRosto : void 0,
			logoDataUrl: portal === "LOJA" ? signupForm.logoDataUrl : void 0,
			termoAssinadoDataUrl: portal === "LOJA" || portal === "ENTREGADOR" ? signupForm.termoAssinadoDataUrl : void 0,
			termoAssinadoNome: portal === "LOJA" || portal === "ENTREGADOR" ? signupForm.termoAssinadoNome : void 0,
			rgIdentidadeDataUrl: portal === "LOJA" ? signupForm.rgIdentidadeDataUrl : void 0,
			rgIdentidadeNome: portal === "LOJA" ? signupForm.rgIdentidadeNome : void 0,
			cnhArquivoDataUrl: portal === "ENTREGADOR" && (signupForm.tipoVeiculo === "MOTO" || signupForm.tipoVeiculo === "CARRO") ? signupForm.cnhArquivoDataUrl : void 0,
			cnhArquivoNome: portal === "ENTREGADOR" && (signupForm.tipoVeiculo === "MOTO" || signupForm.tipoVeiculo === "CARRO") ? signupForm.cnhArquivoNome : void 0,
			crlvArquivoDataUrl: portal === "ENTREGADOR" && (signupForm.tipoVeiculo === "MOTO" || signupForm.tipoVeiculo === "CARRO") ? signupForm.crlvArquivoDataUrl : void 0,
			crlvArquivoNome: portal === "ENTREGADOR" && (signupForm.tipoVeiculo === "MOTO" || signupForm.tipoVeiculo === "CARRO") ? signupForm.crlvArquivoNome : void 0,
			deviceId: portal === "ENTREGADOR" ? getDeviceId() : void 0,
			termosAceitos: portal === "CLIENTE" ? termsAccepted : true
		});
		if (!result) {
			pendingPortalRef.current = null;
			setPortalSubmitting(false);
			return;
		}
		if (result.errorCode === "CPF_ALREADY_EXISTS" || result.errorCode === "EMAIL_ALREADY_EXISTS_IN_APP") {
			pendingPortalRef.current = null;
			setPortalSubmitting(false);
			const dupMsg = result.error || (result.errorCode === "CPF_ALREADY_EXISTS" ? "Este CPF já está cadastrado neste app." : "Este e-mail já está cadastrado neste app.");
			if (result.errorCode === "CPF_ALREADY_EXISTS") setSignupCpfDuplicateError(dupMsg);
			setPortalFormError(dupMsg);
			clearAuthError();
			return;
		}
		if (portal === "ENTREGADOR" && result.targetId) {
			selfRegisteredEntregadorRef.current = result.targetId;
			setVerifiedEntregadorId(result.targetId);
			setEntregadorFaceSessionOk(true);
		}
		if (result.session?.emailVerificado === true) {
			enterPortalWithSplash(portal);
			pendingPortalRef.current = null;
		} else {
			pendingPortalRef.current = null;
			setEnteredPortal(null);
			if (result.error) {
				setGateError(result.error);
				setGateInfo(null);
				setGateResendCooldown(0);
			} else {
				setGateError(null);
				setGateResendCooldown(result.sent ? 60 : 0);
				setGateInfo(`Link de confirmação enviado pelo Firebase para ${normalizedSignupEmail}. Verifique sua caixa de entrada ou spam e clique no link para confirmar.`);
			}
		}
		setPortalSubmitting(false);
	};
	const openClienteForgotPassword = (_prefillCpf = "", prefillEmail = "") => {
		setClienteResetEmail(prefillEmail.includes("@") ? prefillEmail.trim().toLowerCase() : "");
		setClienteResetBusy(false);
		setLoginSuccessMsg(null);
		setResetSentMsg(null);
		setPortalFormError(null);
		clearAuthError();
		setPortalAuthView("esqueci");
	};
	const checkSignupClienteCpfDuplicate = async (rawCpf) => {
		const digits = stripDocumentDigits(rawCpf);
		if (digits.length !== 11 || !isValidCpf(digits)) {
			setSignupCpfDuplicateError(null);
			return;
		}
		if (lastCheckedSignupCpfRef.current === digits) return;
		lastCheckedSignupCpfRef.current = digits;
		if (Boolean(data?.clientes.some((c) => stripDocumentDigits(c.cpf) === digits))) {
			const dupMsg = "Este CPF já está cadastrado.";
			setSignupCpfDuplicateError(dupMsg);
			setPortalFormError(dupMsg);
			clearAuthError();
		} else setSignupCpfDuplicateError(null);
	};
	const handleClienteEmailResetRequest = async (e) => {
		if (e) e.preventDefault();
		clearAuthError();
		setPortalFormError(null);
		setResetSentMsg(null);
		const emailClean = clienteResetEmail.trim().toLowerCase();
		if (!isValidEmail(emailClean)) {
			setPortalFormError("Informe o e-mail cadastrado na sua conta.");
			return;
		}
		setClienteResetBusy(true);
		try {
			if (await sendPasswordReset(emailClean, "CLIENTE")) {
				setClienteResetEmail(emailClean);
				setPortalFormError(null);
				setForcedResetTick((t) => t + 1);
				setResetSentMsg(PASSWORD_RESET_LINK_SENT_MSG);
			}
		} finally {
			setClienteResetBusy(false);
		}
	};
	const handleRequestPasswordRecovery = async (e, portal) => {
		e.preventDefault();
		clearAuthError();
		setPortalFormError(null);
		setResetSentMsg(null);
		const cleanResetEmail = resetEmail.trim().toLowerCase();
		if (!isValidEmail(cleanResetEmail)) {
			setPortalFormError(portal === "ADM" ? "Informe o e-mail do ADM cadastrado." : "Informe o e-mail cadastrado.");
			return;
		}
		setPortalSubmitting(true);
		try {
			if (await sendPasswordReset(cleanResetEmail, portal)) {
				setResetEmail(cleanResetEmail);
				setPortalFormError(null);
				setForcedResetTick((t) => t + 1);
				setResetSentMsg(PASSWORD_RESET_LINK_SENT_MSG);
			}
		} finally {
			setPortalSubmitting(false);
		}
	};
	const handleResendGateCode = async () => {
		const targetEmail = activeUserEmail || unverifiedEmailBlock?.email || "";
		if (!targetEmail || gateResendCooldown > 0) return;
		setGateError(null);
		setGateInfo(null);
		setGateBusy(true);
		try {
			const res = await resendFirebaseVerification();
			if (res.alreadyVerified) {
				setGateBusy(false);
				await handleCheckLinkNow();
				return;
			}
			if (!res.ok) {
				setGateError(res.error || "Falha ao enviar o link de verificação pelo Firebase Authentication (verifique o console).");
				return;
			}
			setGateResendCooldown(60);
			setGateInfo(`Novo link de verificação enviado pelo Firebase para ${targetEmail}. Abra sua caixa de entrada ou spam e clique no link para confirmar.`);
		} catch (err) {
			setGateError(err instanceof Error ? err.message : "Erro ao reenviar link de verificação pelo Firebase.");
		} finally {
			setGateBusy(false);
		}
	};
	const handleCheckLinkNow = async () => {
		setGateError(null);
		setGateInfo(null);
		setGateBusy(true);
		try {
			if (isAuthenticated) {
				if (!await reloadFirebaseUser()) setGateError("Seu e-mail ainda não foi confirmado no Firebase. Verifique seu e-mail (Caixa de entrada ou Spam) e clique no link para confirmar.");
				else {
					if (selfRegisteredEntregadorRef.current) {
						setVerifiedEntregadorId(selfRegisteredEntregadorRef.current);
						setEntregadorFaceSessionOk(true);
						selfRegisteredEntregadorRef.current = null;
					}
					const nextPortal = customSession?.portal || pendingPortalRef.current || selectedPortal;
					if (nextPortal && customSession?.portal === nextPortal) {
						enterPortalWithSplash(nextPortal);
						pendingPortalRef.current = null;
					} else pendingPortalRef.current = null;
					notify("ok", "E-mail confirmado com sucesso pelo Firebase!");
				}
				return;
			}
			const recheck = await recheckPendingUnverifiedEmail();
			if (recheck.ok && recheck.session) {
				if (recheck.session.portal === "ENTREGADOR") {
					if (selfRegisteredEntregadorRef.current && (!recheck.session.targetId || selfRegisteredEntregadorRef.current === recheck.session.targetId)) {
						setVerifiedEntregadorId(selfRegisteredEntregadorRef.current);
						setEntregadorFaceSessionOk(true);
						selfRegisteredEntregadorRef.current = null;
					} else {
						if (recheck.session.targetId) setVerifiedEntregadorId(recheck.session.targetId);
						setEntregadorFaceSessionOk(false);
					}
				}
				pendingPortalRef.current = null;
				setBootstrapError(null);
				setUsingFallbackData(false);
				enterPortalWithSplash(recheck.session.portal);
				notify("ok", "E-mail confirmado com sucesso pelo Firebase!");
				return;
			}
			if (recheck.needsLogin) {
				const emailToPrefill = unverifiedEmailBlock?.email || "";
				const portalToOpen = unverifiedEmailBlock?.portal || selectedPortal;
				clearUnverifiedEmailBlock();
				setGateError(null);
				setGateInfo(null);
				if (emailToPrefill) setLoginIdentifier(emailToPrefill);
				if (portalToOpen && portalToOpen !== "CLIENTE") setSelectedPortal(portalToOpen);
				else if (portalToOpen === "CLIENTE") setSelectedPortal("CLIENTE");
				setLoginSuccessMsg("Se você já clicou no link do seu e-mail, informe sua senha abaixo para entrar.");
				setPortalAuthView("login");
				return;
			}
			setGateError(recheck.error || "Seu e-mail ainda não foi confirmado no Firebase. Verifique seu e-mail (Caixa de entrada ou Spam) e clique no link para confirmar.");
		} catch (err) {
			setGateError(err instanceof Error ? err.message : "Erro ao verificar confirmação no Firebase.");
		} finally {
			setGateBusy(false);
		}
	};
	const handleVerifyEntityCode = (0, import_react.useCallback)(async (payload) => {
		try {
			await apiFetch("/api/auth/verify-code", {
				method: "POST",
				body: JSON.stringify(payload)
			});
			await refreshAll();
			notify("ok", "E-mail confirmado com sucesso pelo Firebase!");
			return true;
		} catch (err) {
			notify("err", err instanceof Error ? err.message : "E-mail ainda não confirmado no Firebase.");
			return false;
		}
	}, [
		apiFetch,
		refreshAll,
		notify
	]);
	const handleResendEntityCode = (0, import_react.useCallback)(async (payload) => {
		try {
			await apiFetch("/api/auth/send-verification", {
				method: "POST",
				body: JSON.stringify(payload)
			});
			notify("ok", `Link de verificação enviado pelo Firebase para ${payload.email}`);
			return true;
		} catch (err) {
			notify("err", err instanceof Error ? err.message : "Erro ao enviar link de verificação pelo Firebase.");
			return false;
		}
	}, [apiFetch, notify]);
	const handleBackToHomeGate = () => {
		if (!isEditMode && isAuthenticated) return;
		pendingPortalRef.current = null;
		selfRegisteredEntregadorRef.current = null;
		setEntregadorFaceSessionOk(false);
		setVerifiedEntregadorId(null);
		writeCachedDriverSession(null, false);
		setEnteredPortal(null);
		setSelectedPortal(null);
		setPortalAuthView("login");
		setPortalFormError(null);
		setResetSentMsg(null);
		setTermsAccepted(false);
		clearAuthError();
		if (!isEditMode) setShowPortalLauncher(false);
		else navigateToSeparatedApp("APPS");
	};
	const handleSignOutAll = async () => {
		const activeDriverId = gpsWatchRef.current?.entregadorId ?? (enteredPortal === "ENTREGADOR" ? verifiedEntregadorId : null);
		stopGpsWatch();
		if (activeDriverId) {
			const driverObj = latestDataRef.current?.entregadores.find((e) => e.id === activeDriverId);
			syncDriverGpsToFirestore({
				entregadorId: activeDriverId,
				online: false,
				nome: driverObj?.nome
			});
			if (typeof navigator === "undefined" || navigator.onLine !== false) try {
				await apiFetch(`/api/entregadores/${activeDriverId}/gps`, {
					method: "POST",
					body: JSON.stringify({ gpsAtivo: false })
				});
			} catch {}
		}
		if (enteredPortal === "LOJA" && activeLojaIdRef.current && activeLojaOpenRef.current) {
			const closingLojaId = activeLojaIdRef.current;
			activeLojaOpenRef.current = false;
			stopLojaOrderBellAlert();
			closeLojaImmediatelyKeepalive({
				lojaId: closingLojaId,
				docId: activeLojaDocIdRef.current,
				idToken: activeLojaIdTokenRef.current
			});
			if (typeof navigator === "undefined" || navigator.onLine !== false) await closeLojaNowFirestore(closingLojaId);
		}
		const stayOnDedicatedApp = dedicatedApp && dedicatedApp !== "CLIENTE" ? dedicatedApp : null;
		pendingPortalRef.current = null;
		selfRegisteredEntregadorRef.current = null;
		setEntregadorFaceSessionOk(false);
		setVerifiedEntregadorId(null);
		writeCachedDriverSession(null, false);
		writeOfflineQueue([]);
		setPendingSyncCount(0);
		setEnteredPortal(null);
		setSelectedPortal(stayOnDedicatedApp);
		setShowPortalLauncher(false);
		setPortalAuthView("login");
		setPortalFormError(null);
		setResetSentMsg(null);
		setGateError(null);
		setGateInfo(null);
		setTermsAccepted(false);
		setLoginIdentifier("");
		setLoginPassword("");
		setData(null);
		latestDataRef.current = null;
		resetPortalNavigationHistory(stayOnDedicatedApp ? getAppRoutePath(stayOnDedicatedApp) : "/");
		await signOut$1();
		await purgeAllBrowserCachesAndStorage();
	};
	const handleMenuAction = (action) => {
		if (action === "SAIR") {
			handleSignOutAll();
			return;
		}
		if (action === "TROCAR_SENHA") {
			setChangePasswordOpen(true);
			return;
		}
		if (action === "MENSAGENS_SUPORTE") {
			setAdmSupportModalOpen(true);
			return;
		}
		if (action === "FEEDBACK") {
			if (enteredPortal === "ADM") setMenuSignal({
				type: "PERFIL",
				tick: Date.now()
			});
			else setFeedbackModalOpen(true);
			return;
		}
		if (action === "SUPORTE") {
			setSupportModal({
				open: true,
				origem: enteredPortal === "LOJA" ? "LOJA" : enteredPortal === "ENTREGADOR" ? "ENTREGADOR" : "CLIENTE",
				nome: activeUserName || "Usuário BTMFood"
			});
			return;
		}
		setMenuSignal({
			type: action,
			tick: Date.now()
		});
	};
	(0, import_react.useEffect)(() => {
		if (!(enteredPortal === "CLIENTE" || !enteredPortal && !showPortalLauncher)) return;
		if (!shouldShowFirstVisitPushPrompt()) return;
		const timer = window.setTimeout(() => {
			if (shouldShowFirstVisitPushPrompt()) setShowPushPrompt(true);
		}, 700);
		return () => window.clearTimeout(timer);
	}, [enteredPortal, showPortalLauncher]);
	(0, import_react.useEffect)(() => {
		if (enteredPortal !== "CLIENTE" || customSession?.portal !== "CLIENTE") return;
		syncPushSubscriptionIfAllowed({ apiFetch });
	}, [
		enteredPortal,
		customSession?.portal,
		customSession?.targetId,
		apiFetch
	]);
	(0, import_react.useEffect)(() => {
		const unsubscribeFg = subscribeForegroundPushMessages(({ title }) => {
			if (enteredPortal === "CLIENTE") silentRefresh();
			if (title) notify("ok", title);
		});
		const handleSwOrderClick = (event) => {
			const payload = event.data;
			if (payload?.type !== "BTM_OPEN_ORDER") return;
			const parsed = Number(payload.pedidoId);
			if (Number.isInteger(parsed) && parsed > 0) {
				setPendingDeepLinkOrderId(parsed);
				if (enteredPortal === "CLIENTE" && customSession?.portal === "CLIENTE") {
					setMenuSignal({
						type: "PEDIDOS",
						pedidoId: parsed,
						tick: Date.now()
					});
					setPendingDeepLinkOrderId(null);
					silentRefresh();
				} else if (!enteredPortal) openClienteLoginModal("login");
			}
		};
		if (typeof navigator !== "undefined" && "serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", handleSwOrderClick);
		return () => {
			unsubscribeFg();
			if (typeof navigator !== "undefined" && "serviceWorker" in navigator) navigator.serviceWorker.removeEventListener("message", handleSwOrderClick);
		};
	}, [enteredPortal, customSession?.portal]);
	(0, import_react.useEffect)(() => {
		if (!pendingDeepLinkOrderId) return;
		if (enteredPortal === "CLIENTE" && customSession?.portal === "CLIENTE") {
			setMenuSignal({
				type: "PEDIDOS",
				pedidoId: pendingDeepLinkOrderId,
				tick: Date.now()
			});
			setPendingDeepLinkOrderId(null);
			try {
				const cleanUrl = new URL(window.location.href);
				cleanUrl.searchParams.delete("pedido");
				window.history.replaceState(null, "", `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`);
			} catch {}
		}
	}, [
		pendingDeepLinkOrderId,
		enteredPortal,
		customSession?.portal
	]);
	(0, import_react.useEffect)(() => {
		if (!editAppSwitcherOpen) return;
		const handleOutside = (e) => {
			if (editAppSwitcherRef.current && !editAppSwitcherRef.current.contains(e.target)) setEditAppSwitcherOpen(false);
		};
		document.addEventListener("mousedown", handleOutside);
		document.addEventListener("touchstart", handleOutside);
		return () => {
			document.removeEventListener("mousedown", handleOutside);
			document.removeEventListener("touchstart", handleOutside);
		};
	}, [editAppSwitcherOpen]);
	const renderEditAppSwitcher = () => {
		if (!isEditMode) return null;
		const activeAppId = enteredPortal ?? selectedPortal ?? dedicatedApp ?? "CLIENTE";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: editAppSwitcherRef,
			className: "relative",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setEditAppSwitcherOpen((prev) => !prev),
				"aria-label": "Trocar de aplicativo (Preview)",
				title: "Trocar de aplicativo",
				className: "h-9 sm:h-10 px-2.5 sm:px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer whitespace-nowrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden xs:inline sm:inline",
					children: "Trocar app"
				})]
			}), editAppSwitcherOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed left-3 right-3 top-16 sm:absolute sm:left-auto sm:right-0 sm:top-12 sm:w-64 max-w-[calc(100vw-1.5rem)] bg-white text-neutral-800 rounded-2xl border border-[#FFD6BA] shadow-2xl overflow-hidden z-50",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#FF6A00] text-white px-3.5 py-2.5 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-extrabold",
						children: "Trocar de aplicativo"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setEditAppSwitcherOpen(false),
						"aria-label": "Fechar seletor de aplicativos",
						className: "w-6 h-6 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-2 space-y-1",
					children: [PORTAL_ENTRIES.map((portal) => {
						const isActive = activeAppId === portal.id && !showPortalLauncher;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setEditAppSwitcherOpen(false);
								navigateToSeparatedApp(portal.id);
							},
							className: `w-full px-2.5 py-2 rounded-xl text-left flex items-center gap-2.5 transition-colors cursor-pointer ${isActive ? "bg-[#FFF0E6] text-[#FF6A00] font-extrabold" : "hover:bg-neutral-50 text-neutral-800 font-bold"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: portal.appIconUrl,
									alt: portal.homeTitle,
									className: "w-8 h-8 rounded-lg object-contain p-1 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shrink-0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs leading-tight truncate",
										children: portal.homeTitle
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-neutral-500 font-semibold truncate",
										children: portal.routePath
									})]
								}),
								isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#FF6A00] shrink-0" })
							]
						}, portal.id);
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-1 mt-1 border-t border-[#FFE5D4]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setEditAppSwitcherOpen(false);
								navigateToSeparatedApp("APPS");
							},
							className: "w-full px-2.5 py-2 rounded-xl text-xs font-extrabold text-[#FF6A00] hover:bg-[#FFF0E6] flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, { className: "w-3.5 h-3.5" }), "Ver tela com os 4 apps"]
						})
					})]
				})]
			})]
		});
	};
	const handleAllowPushPrompt = async () => {
		if (pushPromptBusy) return;
		setPushPromptBusy(true);
		try {
			const res = await enableClientPushNotifications({
				requestPermission: true,
				apiFetch: enteredPortal === "CLIENTE" ? apiFetch : void 0
			});
			setShowPushPrompt(false);
			if (res.ok) notify("ok", "Notificações do BTMFood ativadas! Você receberá avisos de pedidos e promoções.");
			else if (res.error) notify("err", res.error);
		} finally {
			setPushPromptBusy(false);
		}
	};
	const handleDismissPushPrompt = () => {
		markPushPromptAnswered();
		setShowPushPrompt(false);
	};
	(0, import_react.useEffect)(() => {
		if (!antiHackLockout?.active) return;
		setEnteredPortal(null);
		setData(null);
		setLoginPassword("");
		setChangePasswordOpen(false);
		setPortalSubmitting(false);
		const trapBack = () => {
			try {
				window.history.pushState({ btmAntiHackLocked: true }, "", window.location.pathname);
			} catch {}
		};
		trapBack();
		const handlePop = () => {
			trapBack();
		};
		const handleAndroidBack = (event) => {
			event.preventDefault();
			trapBack();
		};
		window.addEventListener("popstate", handlePop);
		document.addEventListener("backbutton", handleAndroidBack, false);
		return () => {
			window.removeEventListener("popstate", handlePop);
			document.removeEventListener("backbutton", handleAndroidBack, false);
		};
	}, [antiHackLockout?.active]);
	if (isNotFoundPage) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen w-full bg-white text-neutral-900 flex items-center justify-center p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md w-full text-center space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-6xl font-black tracking-tight text-neutral-900 font-mono-num",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-bold text-neutral-900",
					children: "Página não encontrada"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-neutral-500",
					children: "O endereço que você tentou acessar não existe ou foi removido."
				})
			]
		})
	});
	if (antiHackLockout?.active) {
		const handleForceRestartApp = () => {
			try {
				const targetPath = window.location.pathname || "/";
				window.location.replace(targetPath);
				window.setTimeout(() => {
					window.location.reload();
				}, 120);
			} catch {
				window.location.reload();
			}
		};
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-screen w-full bg-[#111318] text-white flex flex-col items-center justify-center p-5 select-none",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-3xl bg-[#1A1D24] border border-red-500/40 shadow-2xl p-6 sm:p-8 space-y-5 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto w-16 h-16 rounded-2xl bg-red-600/20 border border-red-500/50 text-red-400 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-9 h-9" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] font-mono font-bold tracking-wider uppercase text-red-400",
							children: ["HTTP 429 · ", antiHackLockout.code]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-xl sm:text-2xl font-black text-white leading-tight",
							children: "Erro na página — Acesso bloqueado"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-red-950/50 border border-red-500/30 p-4 text-xs sm:text-sm text-red-100 leading-relaxed space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-red-200",
								children: "Proteção Anti-Hack ativada"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Você errou a senha 3 vezes seguidas. Por segurança, sua sessão foi encerrada e esta página foi bloqueada." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-red-200/90 font-semibold",
								children: "Feche e abra o aplicativo novamente ou clique no botão abaixo para reiniciar o app."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleForceRestartApp,
						className: "w-full h-12 rounded-2xl bg-red-600 hover:bg-red-700 active:scale-[0.99] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 transition-all cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4" }), "Reiniciar aplicativo"]
					})
				]
			})
		});
	}
	if (showStartupSplash || loading) {
		const startupPortalMeta = PORTAL_ENTRIES.find((p) => p.id === (enteredPortal || selectedPortal || dedicatedApp)) ?? null;
		const startupIconUrl = startupPortalMeta && startupPortalMeta.id !== "CLIENTE" ? startupPortalMeta.appIconUrl : BTMFOOD_LOGO_URL;
		const startupTitle = startupPortalMeta?.homeTitle ?? "BTMFood";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-[200] bg-[#FF6A00] text-white flex flex-col items-center justify-center p-6 select-none",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative flex items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative z-10 w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center btm-splash-logo",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: startupIconUrl,
						alt: startupTitle,
						className: "w-full h-full object-contain"
					})
				})
			})
		});
	}
	const isProtectedPortal = selectedPortal === "ENTREGADOR" || selectedPortal === "LOJA" || enteredPortal === "ENTREGADOR" || enteredPortal === "LOJA";
	if (enteringSplashPortal) {
		const splashPortalMeta = PORTAL_ENTRIES.find((p) => p.id === enteringSplashPortal) ?? PORTAL_ENTRIES[0];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-[100] bg-[#FF6A00] text-white flex flex-col items-center justify-center px-6 select-none",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative flex items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative z-10 w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center btm-splash-logo",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: splashPortalMeta.appIconUrl,
						alt: splashPortalMeta.homeTitle,
						className: "w-full h-full object-contain"
					})
				})
			})
		});
	}
	if (deviceBlockIssue && isProtectedPortal) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeviceSecurityBlocker, {
		issue: deviceBlockIssue,
		onRecheck: recheckDeviceSecurity,
		onBackHome: isEditMode ? handleBackToHomeGate : void 0,
		onSignOut: isAuthenticated ? handleSignOutAll : void 0
	});
	if (!isAuthenticated && sessionKickedMessage && activeRoutePortal !== "LOJA") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen w-full bg-[#FFF6EE] flex items-center justify-center p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm bg-white rounded-3xl border-2 border-[#FFD6BA] shadow-xl p-6 text-center space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-14 h-14 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] mx-auto flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-7 h-7" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-lg font-extrabold text-neutral-900 leading-tight",
						children: "Sessão encerrada neste dispositivo"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-neutral-600 leading-relaxed",
						children: sessionKickedMessage
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						clearSessionKickedMessage();
						clearAuthError();
						setPortalAuthView("login");
					},
					className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold shadow-md shadow-[#FF6A00]/20 transition-colors cursor-pointer",
					children: "Entendi, fazer login novamente"
				})
			]
		})
	});
	if (inAppResetOobCode || inAppResetDone || inAppResetError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen w-full bg-[#FFF6EE] flex items-center justify-center p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm bg-white rounded-3xl border border-[#FFD6BA] shadow-xl p-6 space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center space-y-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-12 h-12 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] mx-auto flex items-center justify-center mb-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-6 h-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-lg font-extrabold text-neutral-900",
						children: "Redefinir senha"
					}),
					inAppResetEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold text-neutral-600",
						children: ["Conta: ", inAppResetEmail]
					})
				]
			}), inAppResetDone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800",
					children: "Senha redefinida com sucesso! Seu login foi liberado — entre agora com a sua nova senha."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setInAppResetOobCode(null);
						setInAppResetDone(false);
						setInAppResetError(null);
						setPortalAuthView("login");
						setPortalFormError(null);
						clearAuthError();
					},
					className: "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors",
					children: "Ir para o Login"
				})]
			}) : inAppResetOobCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: (e) => void handleInAppOobPasswordReset(e),
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-bold text-neutral-700 mb-1",
						children: "Nova senha (diferente das 2 últimas) *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
						required: true,
						minLength: 6,
						placeholder: "Digite sua nova senha",
						value: inAppResetNewPassword,
						onChange: (e) => setInAppResetNewPassword(e.target.value),
						className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-bold text-neutral-700 mb-1",
						children: "Confirmar nova senha *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
						required: true,
						minLength: 6,
						placeholder: "Repita sua nova senha",
						value: inAppResetConfirmPassword,
						onChange: (e) => setInAppResetConfirmPassword(e.target.value),
						className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
					})] }),
					inAppResetError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold",
						children: inAppResetError
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: inAppResetBusy,
						className: "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50",
						children: inAppResetBusy ? "Salvando nova senha..." : "Salvar nova senha"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-bold text-red-700",
					children: inAppResetError
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setInAppResetError(null);
						setPortalAuthView("esqueci");
						if (typeof window !== "undefined") window.history.replaceState({}, "", window.location.pathname || "/");
					},
					className: "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors",
					children: "Solicitar novo link por e-mail"
				})]
			})]
		})
	});
	if (showPortalLauncher) {
		const portalOrderLabels = {
			CLIENTE: "1 · Pedir comida",
			LOJA: "2 · Para lojas e restaurantes",
			ENTREGADOR: "3 · Para entregadores",
			ADM: "4 · Gestão da plataforma"
		};
		const handleHubCardClick = (e, portalId) => {
			if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
			e.preventDefault();
			if (portalId === "ENTREGADOR" || portalId === "LOJA") recheckDeviceSecurity();
			navigateToSeparatedApp(portalId);
		};
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-screen w-full max-w-full overflow-x-clip bg-[#FFF7F0] flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative overflow-hidden bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#D94A00] text-white px-4 sm:px-6 pt-5 pb-20 sm:pt-7 sm:pb-24 rounded-b-[2rem] sm:rounded-b-[2.75rem] shadow-xl shadow-[#FF6600]/25",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/15 blur-3xl"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-amber-300/20 blur-3xl"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative max-w-5xl mx-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between gap-4 pb-6 sm:pb-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "/",
								onClick: (e) => handleHubCardClick(e, "CLIENTE"),
								className: "min-h-[44px] inline-flex items-center gap-2 text-sm font-bold text-white/95 hover:text-white bg-white/15 hover:bg-white/25 px-4 py-2 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 shrink-0" }), "Voltar ao BTM Food"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center text-center max-w-2xl mx-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: BTMFOOD_LOGO_URL,
									alt: "BTM Food",
									referrerPolicy: "no-referrer",
									className: "w-28 h-28 sm:w-36 sm:h-36 object-contain mb-3 sm:mb-4"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]",
									children: "Central BTM Food"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2.5 text-sm sm:text-base font-medium text-white/92 max-w-xl leading-relaxed",
									children: "Escolha o aplicativo ideal para pedir, vender, entregar ou administrar — todos integrados em tempo real."
								})
							]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 -mt-12 sm:-mt-16 pb-10",
				children: [
					maintenanceMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-5 p-4 sm:p-5 rounded-2xl bg-red-50 border border-red-200 text-center space-y-1 shadow-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-extrabold text-red-700",
							children: "BTMFood em manutenção, voltamos já!"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-red-600 font-medium",
							children: "Cliente, Loja e Entregador estão pausados temporariamente. Apenas a BTM Área Administrativa está liberada."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5",
						children: PORTAL_ENTRIES.filter((portal) => portal.id === "CLIENTE" || portal.id === "LOJA").map((portal) => {
							const publicHref = portal.id === "LOJA" ? "/loja" : "/cliente";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: publicHref,
								onClick: (e) => handleHubCardClick(e, portal.id),
								className: "group rounded-3xl bg-white border border-[#FF6600]/15 hover:border-[#FF6600] shadow-lg shadow-[#FF6600]/10 hover:shadow-xl hover:shadow-[#FF6600]/20 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between p-5 sm:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6600]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] p-2 shrink-0 shadow-md shadow-[#FF6600]/25 ring-1 ring-inset ring-white/20 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: portal.appIconUrl,
											alt: portal.homeTitle,
											referrerPolicy: "no-referrer",
											className: "w-full h-full object-contain"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1 pt-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-[#FF6600] tracking-wide",
												children: portalOrderLabels[portal.id]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "mt-1 font-display text-lg sm:text-xl font-extrabold tracking-tight text-neutral-900 leading-snug group-hover:text-[#FF6600] transition-colors",
												children: portal.homeTitle
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1.5 text-sm text-neutral-600 leading-relaxed",
												children: portal.homeSubtitle
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-mono font-bold text-[#FF6600]/80 bg-[#FFF0E6] px-2.5 py-1 rounded-lg",
										children: publicHref
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-h-[42px] px-5 py-2 rounded-xl bg-[#FF6600] group-hover:bg-[#E55A00] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-sm shadow-[#FF6600]/25 transition-all whitespace-nowrap",
										children: ["Acessar app", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 shrink-0" })]
									})]
								})]
							}, portal.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
						className: "mt-8 pt-5 border-t border-[#FF6600]/15 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-neutral-500",
							children: "BTM Food · Bora Tá na Mesa!"
						})
					})
				]
			})]
		});
	}
	const emailGateMatchesActiveApp = Boolean(isAuthenticated && !isEmailConfirmed && portalAuthView !== "esqueci");
	const blockedUnverifiedLoginScreen = Boolean(!isAuthenticated && unverifiedEmailBlock && portalAuthView !== "esqueci");
	if (emailGateMatchesActiveApp || blockedUnverifiedLoginScreen) {
		const displayGateEmail = activeUserEmail || unverifiedEmailBlock?.email || "Sem e-mail";
		const isLoggedOutUnverifiedBlock = blockedUnverifiedLoginScreen && !emailGateMatchesActiveApp;
		const effectiveGateError = gateError || (isLoggedOutUnverifiedBlock ? unverifiedEmailBlock?.sendError ? `${unverifiedEmailBlock.message}. ${unverifiedEmailBlock.sendError}` : unverifiedEmailBlock?.message || "Confirme seu email antes de entrar" : null);
		const effectiveGateInfo = gateInfo || (isLoggedOutUnverifiedBlock && unverifiedEmailBlock?.sent ? `Enviamos um link de confirmação pelo Firebase para ${displayGateEmail}. Abra sua caixa de entrada (ou Spam), clique no link e depois clique em "Já verifiquei, tentar de novo".` : null);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-[95] min-h-[100dvh] w-full overflow-y-auto bg-gradient-to-br from-[#FF6A00] to-[#FF8533] text-white flex items-center justify-center p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-md w-full bg-white text-neutral-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl border border-[#FFF0E6]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-14 h-14 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-7 h-7" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block text-[11px] font-extrabold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFD6BA] px-2.5 py-0.5 rounded-lg",
							children: "VERIFICAÇÃO DE E-MAIL · FIREBASE"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-lg font-extrabold text-neutral-900 mt-1 leading-tight",
							children: "Verifique seu email e clique no link"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-4 space-y-2 text-xs text-neutral-700 leading-relaxed",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"E-mail:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-neutral-900 break-all",
								children: displayGateEmail
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Enviamos um link oficial pelo ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Firebase Authentication" }),
							". Abra sua caixa de entrada (verifique também a pasta de ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Spam / Lixo eletrônico" }),
							") e ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "clique no link de confirmação" }),
							" para liberar seu acesso."
						] })]
					}),
					effectiveGateError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700 break-words leading-relaxed",
						children: effectiveGateError
					}),
					effectiveGateInfo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700 leading-relaxed",
						children: effectiveGateInfo
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5 pt-2 border-t border-[#FFF0E6]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: gateBusy,
							onClick: handleCheckLinkNow,
							className: "w-full h-12 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-40 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), gateBusy ? "Verificando no Firebase..." : "Já verifiquei, tentar de novo"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: gateBusy || gateResendCooldown > 0,
							onClick: handleResendGateCode,
							className: "w-full h-11 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-40 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-4 h-4 ${gateBusy ? "animate-spin" : ""}` }), gateResendCooldown > 0 ? `Reenviar link em ${gateResendCooldown}s` : "Reenviar link"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							const targetEmail = displayGateEmail !== "Sem e-mail" ? displayGateEmail : "";
							const targetPortal = unverifiedEmailBlock?.portal || selectedPortal;
							clearUnverifiedEmailBlock();
							setGateError(null);
							setGateInfo(null);
							if (targetEmail) setLoginIdentifier(targetEmail);
							if (targetPortal && targetPortal !== "CLIENTE") setSelectedPortal(targetPortal);
							else if (targetPortal === "CLIENTE") setSelectedPortal("CLIENTE");
							setPortalAuthView("login");
							handleSignOutAll();
						},
						className: "w-full h-9 rounded-xl text-xs font-bold text-neutral-500 hover:text-[#FF6A00] inline-flex items-center justify-center gap-1.5 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5" }), "Voltar para o Login / usar outro e-mail"]
					})
				]
			})
		});
	}
	if (!isAuthenticated || !isEmailConfirmed || !enteredPortal || !isCurrentPortalAuthorized) {
		const activePortalMeta = selectedPortal ? PORTAL_ENTRIES.find((p) => p.id === selectedPortal) ?? null : null;
		if (activePortalMeta) {
			const canQuickEnterPortal = Boolean(customSession && customSession.portal === activePortalMeta.id && isEmailConfirmed);
			const isClientePortal = activePortalMeta.id === "CLIENTE";
			const isUnifiedLoginPortal = activePortalMeta.id === "CLIENTE" || activePortalMeta.id === "LOJA" || activePortalMeta.id === "ENTREGADOR";
			if (maintenanceMode && activePortalMeta.id !== "ADM") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-h-screen w-full bg-[#FF6A00] text-white flex flex-col items-center justify-center p-6 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md w-full bg-white text-neutral-900 rounded-3xl p-7 shadow-2xl space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: activePortalMeta.appIconUrl,
								alt: activePortalMeta.homeTitle,
								className: "w-20 h-20 rounded-3xl object-contain p-2 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-md shadow-[#FF6600]/25 ring-1 ring-inset ring-white/20"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "w-6 h-6" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-2xl font-black text-[#FF6A00] leading-tight",
								children: "BTMFOOD em manutenção, voltamos já!"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-neutral-600 leading-relaxed",
								children: "Estamos fazendo melhorias no aplicativo. Pedidos, entregas e novos cadastros voltam automaticamente assim que terminarmos."
							})]
						}),
						isEditMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleBackToHomeGate,
							className: "w-full h-11 rounded-2xl bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] text-xs font-extrabold transition-colors inline-flex items-center justify-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), "Voltar aos aplicativos BTMFood"]
						})
					]
				})
			});
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: isUnifiedLoginPortal ? "min-h-screen w-full max-w-full overflow-x-clip bg-white text-neutral-800 flex flex-col items-center justify-center px-5 py-8 sm:py-10 apk-keyboard-safe" : "min-h-screen w-full max-w-full overflow-x-clip bg-gradient-to-br from-[#FF6A00] to-[#FF8533] text-white flex items-center justify-center p-3 sm:p-4 apk-keyboard-safe",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: isUnifiedLoginPortal ? `w-full ${portalAuthView === "cadastro" ? "max-w-lg" : "max-w-sm"} mx-auto bg-white text-neutral-800 space-y-5` : "max-w-lg w-full bg-white text-neutral-800 rounded-3xl p-4 sm:p-8 space-y-4 sm:space-y-5 shadow-2xl border border-[#FFF0E6] my-2 sm:my-4 overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between gap-2 flex-wrap",
							children: isClientePortal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setShowPortalLauncher(false);
									setSelectedPortal(null);
									setPortalFormError(null);
									clearAuthError();
								},
								"aria-label": "Voltar para a tela principal do app Cliente",
								title: "Voltar para a tela principal",
								className: "w-10 h-10 rounded-full bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shadow-xs transition-all active:scale-95 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5 shrink-0" })
							}) : isEditMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									navigateToSeparatedApp("APPS");
								},
								className: isUnifiedLoginPortal ? "inline-flex items-center gap-1.5 text-xs font-bold text-neutral-500 hover:text-[#FF6A00] transition-colors" : "inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6A00] hover:underline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 shrink-0" }), "Trocar de aplicativo"]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
						}),
						isUnifiedLoginPortal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center justify-center pt-1 pb-1 text-center space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: activePortalMeta.appIconUrl,
								alt: activePortalMeta.homeTitle,
								className: "w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-contain p-2.5 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-lg shadow-[#FF6600]/25 ring-1 ring-inset ring-white/20"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-0.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-block text-[11px] font-extrabold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFD6BA] px-2.5 py-0.5 rounded-full",
										children: activePortalMeta.loginBadge
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "text-2xl font-black tracking-tight text-neutral-900",
										children: portalAuthView === "cadastro" ? "Crie uma conta" : portalAuthView === "esqueci" ? activePortalMeta.id === "CLIENTE" ? "Esqueci minha senha" : "Esqueceu a senha" : "Fazer login"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-500 font-medium",
										children: portalAuthView === "cadastro" ? activePortalMeta.id === "LOJA" ? "Cadastre sua loja, baixe e assine os termos para análise" : activePortalMeta.id === "ENTREGADOR" ? "Cadastre-se como entregador parceiro com reconhecimento facial" : "Preencha seus dados para pedir no BTMFood" : portalAuthView === "esqueci" ? "Recupere o acesso com confirmação no seu e-mail" : activePortalMeta.id === "LOJA" ? "Acesse o painel da sua loja ou acompanhe a análise de assinatura" : activePortalMeta.id === "ENTREGADOR" ? "Entre com e-mail/CPF e confirme seu rosto para iniciar entregas" : "Entre para pedir nas lojas e aproveitar promoções"
									})
								]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: activePortalMeta.appIconUrl,
								alt: activePortalMeta.loginTitle,
								className: "w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-contain p-1.5 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shrink-0 shadow-sm shadow-[#FF6600]/20 ring-1 ring-inset ring-white/20"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block text-[11px] font-extrabold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFD6BA] px-2.5 py-0.5 rounded-lg mb-1",
									children: activePortalMeta.loginBadge
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-lg sm:text-xl font-extrabold tracking-tight text-neutral-900 leading-tight",
									children: activePortalMeta.loginTitle
								})]
							})]
						}),
						canQuickEnterPortal && activePortalMeta.id !== "ENTREGADOR" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								!isUnifiedLoginPortal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-[#FFF0E6] p-3.5 sm:p-4 rounded-2xl border border-[#FF6A00]/20",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-neutral-700 leading-relaxed",
										children: activePortalMeta.loginDescription
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-3 text-xs text-emerald-800 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "truncate",
										children: [
											"Conectado como",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: activeUserEmail || activeUserName })
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleSignOutAll,
										className: "font-bold text-[#FF6A00] hover:underline shrink-0",
										children: "Trocar conta"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										if (customSession?.portal !== activePortalMeta.id || !isEmailConfirmed) {
											setPortalFormError("Confirme seu e-mail pelo link do Firebase e faça login novamente.");
											return;
										}
										enterPortalWithSplash(activePortalMeta.id);
									},
									className: isUnifiedLoginPortal ? "w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FF6A00]/25" : "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25",
									children: [activePortalMeta.icon, activePortalMeta.loginButton]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								activePortalMeta.id === "ADM" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-[#FFF0E6] border border-[#FFD6BA] rounded-xl px-3.5 py-2.5 text-xs text-neutral-700 font-semibold leading-relaxed",
									children: "Acesso restrito com E-mail e Senha cadastrados no sistema."
								}),
								portalAuthView !== "esqueci" && portalAuthView !== "first_adm" && activePortalMeta.id === "ADM" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2 bg-[#FFF0E6] p-1 rounded-2xl border border-[#FFD6BA]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setAdmSubMode("ADMINISTRATIVO");
											setPortalFormError(null);
											clearAuthError();
										},
										className: `h-10 rounded-xl text-xs font-extrabold transition-colors ${admSubMode === "ADMINISTRATIVO" ? "bg-[#FF6A00] text-white shadow-xs" : "text-[#FF6A00] hover:bg-white/60"}`,
										children: "Sou Administrativo"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setAdmSubMode("COLABORADOR");
											setPortalFormError(null);
											clearAuthError();
										},
										className: `h-10 rounded-xl text-xs font-extrabold transition-colors ${admSubMode === "COLABORADOR" ? "bg-[#FF6A00] text-white shadow-xs" : "text-[#FF6A00] hover:bg-white/60"}`,
										children: "Sou Colaborador / Sócio"
									})]
								}),
								portalAuthView === "login" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => handlePortalLoginSubmit(e, activePortalMeta.id),
									className: isClientePortal ? "space-y-4" : "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: isClientePortal ? "block text-xs font-bold text-neutral-700 mb-1.5 text-center" : "block text-xs font-bold text-neutral-700 mb-1",
											children: activePortalMeta.id === "ADM" && admSubMode === "COLABORADOR" ? "E-mail (Colaborador/Sócio) *" : activePortalMeta.id === "ADM" ? "E-mail Administrativo *" : "E-mail *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "email",
											required: true,
											autoComplete: "email",
											placeholder: activePortalMeta.id === "ADM" && admSubMode === "ADMINISTRATIVO" ? "E-mail do administrador" : "seu@email.com",
											value: loginIdentifier,
											onChange: (e) => {
												setLoginIdentifier(e.target.value);
												if (portalFormError) setPortalFormError(null);
												if (authError) clearAuthError();
											},
											className: isClientePortal ? "w-full h-12 px-4 rounded-2xl border border-neutral-200 bg-neutral-50 text-sm text-center placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 transition-all" : "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: isClientePortal ? "block text-xs font-bold text-neutral-700 mb-1.5 text-center" : "block text-xs font-bold text-neutral-700 mb-1",
												children: activePortalMeta.id === "ADM" && admSubMode === "COLABORADOR" ? "Senha do Colaborador ou Sócio *" : "Senha *"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
												required: true,
												placeholder: "Sua senha",
												value: loginPassword,
												onChange: (e) => {
													setLoginPassword(e.target.value);
													if (portalFormError) setPortalFormError(null);
													if (loginSuccessMsg) setLoginSuccessMsg(null);
													if (authError) clearAuthError();
												},
												className: isClientePortal ? "w-full h-12 pl-11 rounded-2xl border border-neutral-200 bg-neutral-50 text-sm text-center placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 transition-all" : "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
											}),
											activePortalMeta.id === "CLIENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-2 flex justify-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => openClienteForgotPassword(loginIdentifier.includes("@") ? "" : loginIdentifier, loginIdentifier.includes("@") ? loginIdentifier : ""),
													className: "text-xs sm:text-sm font-extrabold text-[#FF6A00] hover:underline inline-flex items-center gap-1 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-3.5 h-3.5" }), "Esqueci minha senha"]
												})
											})
										] }),
										loginSuccessMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800 font-extrabold text-center flex items-center justify-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: loginSuccessMsg })]
										}),
										(() => {
											const normalizedEmailInput = loginIdentifier.trim().toLowerCase();
											const lockoutMinutes = getAccountLockoutMinutes(activePortalMeta.id);
											const lockoutStatus = activePortalMeta.id === "ADM" || isValidEmail(normalizedEmailInput) ? getAccountLockoutStatus(activePortalMeta.id, normalizedEmailInput) : null;
											const isAccountLocked = Boolean(lockoutStatus?.locked && lockoutStatus.remainingMs > 0);
											const countdownLabel = isAccountLocked ? formatLockoutCountdown(lockoutStatus.remainingMs) : "";
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxCaptcha, {
													checked: loginNotRobot,
													onChange: (checked) => {
														setLoginNotRobot(checked);
														if (portalFormError) setPortalFormError(null);
													},
													disabled: portalSubmitting || isAccountLocked
												}),
												isAccountLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "p-3.5 rounded-2xl bg-red-50 border-2 border-red-300 text-xs text-red-800 space-y-2 text-center",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-center gap-1.5 font-extrabold text-red-700",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activePortalMeta.id === "ADM" ? `Bloqueado por ${lockoutMinutes} minutos` : `Conta inativa por ${lockoutMinutes} minutos` })]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "font-semibold leading-relaxed",
															children: activePortalMeta.id === "ADM" ? `Você errou a senha 3 vezes seguidas. Por segurança, o acesso foi bloqueado por ${lockoutMinutes} minutos. Aguarde o tempo acabar para tentar novamente.` : "Você errou a senha 3 vezes seguidas. Aguarde o tempo acabar para tentar entrar novamente."
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600 text-white font-black text-sm tabular-nums shadow-xs",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Tempo restante: ", countdownLabel] })]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => {
																if (activePortalMeta.id === "CLIENTE") openClienteForgotPassword("", normalizedEmailInput);
																else {
																	setResetEmail(normalizedEmailInput);
																	setResetSentMsg(null);
																	setPortalFormError(null);
																	clearAuthError();
																	setPortalAuthView("esqueci");
																}
															},
															className: "px-3 py-1.5 rounded-xl bg-white border border-red-300 text-red-700 text-xs font-extrabold hover:bg-red-100 transition-colors cursor-pointer",
															children: "Esqueci minha senha"
														}) })
													]
												}),
												!isAccountLocked && (portalFormError || authError) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "p-3 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold text-center",
													children: portalFormError || authError
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "submit",
													disabled: portalSubmitting || isAccountLocked,
													className: isUnifiedLoginPortal ? "w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FF6A00]/25 disabled:opacity-50" : "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 disabled:opacity-50",
													children: [activePortalMeta.icon, isAccountLocked ? `Conta inativa (${countdownLabel})` : portalSubmitting ? "Entrando..." : isUnifiedLoginPortal ? "Fazer login" : activePortalMeta.loginButton]
												})
											] });
										})(),
										isUnifiedLoginPortal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative flex items-center py-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-grow border-t border-neutral-200" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "mx-3 text-[11px] font-bold uppercase tracking-wider text-neutral-400",
														children: "ou"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-grow border-t border-neutral-200" })
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: portalSubmitting || googleLoginBusy,
												onClick: () => void handlePortalGoogleLogin(activePortalMeta.id),
												className: "w-full h-12 rounded-full bg-white hover:bg-neutral-50 active:scale-[0.99] border border-neutral-300 text-neutral-800 text-sm font-extrabold transition-all flex items-center justify-center gap-2.5 shadow-xs disabled:opacity-50 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
													className: "w-5 h-5 shrink-0",
													viewBox: "0 0 24 24",
													"aria-hidden": "true",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
															fill: "#4285F4",
															d: "M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64z"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
															fill: "#34A853",
															d: "M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.09A12 12 0 0 0 12 24z"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
															fill: "#FBBC05",
															d: "M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.56.38-2.29V6.62H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l4-3.09z"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
															fill: "#EA4335",
															d: "M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l4 3.09c.94-2.84 3.59-4.95 6.71-4.95z"
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: googleLoginBusy ? "Conectando com Google..." : "Continuar com Google" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: portalSubmitting || googleLoginBusy,
												onClick: () => {
													lastCheckedSignupCpfRef.current = "";
													setSignupCpfDuplicateError(null);
													setLoginSuccessMsg(null);
													setPortalAuthView("cadastro");
													setPortalFormError(null);
													clearAuthError();
												},
												className: "w-full h-12 rounded-full bg-[#FFF0E6] hover:bg-[#FFE3D1] border-2 border-[#FFD6BA] text-[#FF6A00] text-sm font-extrabold transition-all flex items-center justify-center gap-2 disabled:opacity-50",
												children: "Crie uma conta"
											})
										] }),
										activePortalMeta.id === "ADM" && admSubMode === "ADMINISTRATIVO" && Boolean(firebaseUid) && !isAuthenticated && needsFirstAdmSetup && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setFirstAdmEmail(loginIdentifier.includes("@") ? loginIdentifier.trim().toLowerCase() : "beto.maced@gmail.com");
												setFirstAdmPassword("");
												setFirstAdmConfirmPassword("");
												setFirstAdmBirthDate("");
												setPortalFormError(null);
												clearAuthError();
												setPortalAuthView("first_adm");
											},
											className: "w-full h-12 rounded-2xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border-2 border-[#FF6A00] text-[#FF6A00] text-sm font-extrabold transition-colors flex items-center justify-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), "Criar Primeiro ADM"]
										}),
										activePortalMeta.id !== "CLIENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center justify-center gap-2 pt-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setResetEmail(loginIdentifier.includes("@") ? loginIdentifier.trim().toLowerCase() : "");
													setResetCode("");
													setResetNewPassword("");
													setResetStep("request");
													setResetSentMsg(null);
													setPortalFormError(null);
													clearAuthError();
													setPortalAuthView("esqueci");
												},
												className: "text-xs sm:text-sm font-extrabold text-[#FF6A00] hover:underline inline-flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-3.5 h-3.5" }), isUnifiedLoginPortal ? "Esqueceu a senha" : "ESQUECI A SENHA"]
											})
										})
									]
								}),
								portalAuthView === "first_adm" && activePortalMeta.id === "ADM" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleCreateFirstAdmSubmit,
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-3.5 space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-extrabold text-neutral-900",
												children: "Criar Primeiro ADM"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-neutral-700 leading-relaxed",
												children: "Crie sua conta administrativa diretamente no Firebase Authentication com e-mail e senha."
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-bold text-neutral-700 mb-1",
											children: "E-mail do ADM *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "email",
											required: true,
											value: firstAdmEmail,
											onChange: (e) => setFirstAdmEmail(e.target.value),
											placeholder: "beto.maced@gmail.com",
											className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm font-bold text-neutral-800 focus:outline-none focus:border-[#FF6A00]"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold text-neutral-700 mb-1",
												children: "Crie sua Senha ADM (mín. 8 caracteres, letras e números) *"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
												required: true,
												minLength: 8,
												placeholder: "Mín. 8 caracteres com letras e números",
												value: firstAdmPassword,
												onChange: (e) => setFirstAdmPassword(e.target.value),
												className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-neutral-500 mt-1",
												children: "Use letras e números para manter sua conta protegida."
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-bold text-neutral-700 mb-1",
											children: "Confirme sua Senha ADM *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
											required: true,
											minLength: 8,
											placeholder: "Digite a senha novamente",
											value: firstAdmConfirmPassword,
											onChange: (e) => setFirstAdmConfirmPassword(e.target.value),
											className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxCaptcha, {
											checked: firstAdmNotRobot,
											onChange: (checked) => {
												setFirstAdmNotRobot(checked);
												if (portalFormError) setPortalFormError(null);
											},
											disabled: portalSubmitting
										}),
										(portalFormError || authError) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold",
											children: portalFormError || authError
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "submit",
											disabled: portalSubmitting,
											className: "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), portalSubmitting ? "Criando ADM..." : "Criar Conta ADM e Entrar"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setPortalFormError(null);
												clearAuthError();
												setPortalAuthView("login");
											},
											className: "w-full h-10 rounded-xl text-xs font-bold text-neutral-600 hover:text-[#FF6A00]",
											children: isEditMode ? "Voltar ao Login" : "Ir para o Login"
										})
									]
								}),
								portalAuthView === "cpf_existe" && activePortalMeta.id === "CLIENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF0E6] border-2 border-[#FF6A00] rounded-2xl p-4 text-center space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-base font-extrabold text-neutral-900 leading-snug",
											children: "Esse CPF já tem conta no BTMFOOD. O que você quer fazer?"
										}), cpfConflictValue && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "inline-block px-3 py-1 rounded-xl bg-white border border-[#FFD6BA] font-mono-num text-sm font-extrabold text-[#FF6A00]",
											children: ["CPF: ", cpfConflictValue]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setLoginIdentifier(cpfConflictValue);
													setLoginPassword("");
													setPortalFormError(null);
													clearAuthError();
													setPortalAuthView("login");
												},
												className: "w-full h-14 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold shadow-md shadow-[#FF6A00]/20 transition-colors",
												children: "ENTRAR COM ESSA CONTA"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => openClienteForgotPassword(cpfConflictValue),
												className: "w-full h-14 px-4 rounded-2xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border-2 border-[#FF6A00] text-[#FF6A00] text-sm font-extrabold transition-colors",
												children: "ESQUECI MINHA SENHA"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-center text-neutral-600 bg-neutral-50 border border-neutral-200 rounded-2xl px-4 py-3 font-semibold",
												children: "Para proteger seus dados reais, a exclusão de conta só pode ser feita pelo Administrador do BTMFood."
											})
										]
									})]
								}),
								portalAuthView === "esqueci" && activePortalMeta.id === "CLIENTE" && (resetSentMsg ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4 text-center py-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-16 h-16 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-8 h-8" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-lg font-extrabold text-neutral-900",
												children: "Link enviado para redefinir senha"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-neutral-600 leading-relaxed",
												children: [
													"Enviamos o link oficial do Firebase para",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-neutral-900 break-all",
														children: clienteResetEmail.trim().toLowerCase()
													}),
													". Abra sua caixa de entrada (ou Spam) e clique no link para criar sua nova senha."
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												const prefill = clienteResetEmail.trim().toLowerCase();
												if (prefill) setLoginIdentifier(prefill);
												setPortalAuthView("login");
												setPortalFormError(null);
												setResetSentMsg(null);
												clearAuthError();
											},
											className: "w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors shadow-md shadow-[#FF6A00]/25 cursor-pointer",
											children: "Voltar para o Login"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: clienteResetBusy,
											onClick: () => void handleClienteEmailResetRequest(),
											className: "w-full h-11 rounded-full bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] text-xs font-extrabold transition-colors disabled:opacity-50 cursor-pointer",
											children: clienteResetBusy ? "Reenviando link..." : "Reenviar link"
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => void handleClienteEmailResetRequest(e),
									className: "space-y-3.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-4 space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-sm font-extrabold text-[#FF6A00] flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-4 h-4" }), "Recuperar senha por e-mail"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-neutral-700 leading-relaxed",
												children: [
													"Informe o ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "e-mail cadastrado" }),
													" na sua conta. Enviaremos o link oficial do Firebase para você criar uma nova senha."
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-bold text-neutral-700 mb-1",
											children: "E-mail cadastrado *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "email",
											required: true,
											autoFocus: true,
											placeholder: "seu@email.com",
											value: clienteResetEmail,
											onChange: (e) => {
												setClienteResetEmail(e.target.value);
												if (portalFormError) setPortalFormError(null);
												if (authError) clearAuthError();
											},
											className: "w-full h-12 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
										})] }),
										(portalFormError || authError) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: portalFormError || authError }), (portalFormError || authError || "").toLowerCase().includes("não tem conta") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setSignupForm((f) => ({
														...f,
														email: clienteResetEmail.trim().toLowerCase(),
														confirmEmail: clienteResetEmail.trim().toLowerCase()
													}));
													setPortalFormError(null);
													setResetSentMsg(null);
													clearAuthError();
													setPortalAuthView("cadastro");
												},
												className: "w-full h-9 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors cursor-pointer",
												children: "Fazer meu cadastro"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: clienteResetBusy,
											className: "w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50 shadow-md shadow-[#FF6A00]/25",
											children: clienteResetBusy ? "Enviando link..." : "Enviar link para redefinir senha"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setPortalAuthView("login");
												setPortalFormError(null);
												setResetSentMsg(null);
												clearAuthError();
											},
											className: "w-full h-11 rounded-full bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold",
											children: "Voltar para o login"
										})
									]
								})),
								portalAuthView === "esqueci" && activePortalMeta.id !== "CLIENTE" && (resetSentMsg ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4 text-center py-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-16 h-16 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-8 h-8" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-lg font-extrabold text-neutral-900",
												children: "Link enviado para redefinir senha"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-neutral-600 leading-relaxed",
												children: [
													"Enviamos o link oficial do Firebase para",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-neutral-900 break-all",
														children: resetEmail.trim().toLowerCase()
													}),
													". Abra sua caixa de entrada (ou Spam) e clique no link para criar sua nova senha."
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												const prefill = resetEmail.trim().toLowerCase();
												if (prefill) setLoginIdentifier(prefill);
												setPortalAuthView("login");
												setPortalFormError(null);
												setResetSentMsg(null);
												setResetStep("request");
												clearAuthError();
											},
											className: "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors shadow-md shadow-[#FF6A00]/25 cursor-pointer",
											children: "Voltar para o Login"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: portalSubmitting,
											onClick: () => {
												setResetSentMsg(null);
												setPortalFormError(null);
												clearAuthError();
											},
											className: "w-full h-10 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] text-xs font-extrabold transition-colors disabled:opacity-50 cursor-pointer",
											children: "Enviar para outro e-mail / Reenviar link"
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => handleRequestPasswordRecovery(e, activePortalMeta.id),
									className: "space-y-3.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-3.5 space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-extrabold text-[#FF6A00]",
												children: "Recuperar senha por e-mail"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-neutral-700 leading-relaxed",
												children: activePortalMeta.id === "ADM" ? "Informe o e-mail cadastrado para receber o link de redefinição de senha do Firebase no seu e-mail." : "Digite o e-mail cadastrado para receber o link oficial do Firebase para redefinir sua senha."
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-bold text-neutral-700 mb-1",
											children: activePortalMeta.id === "ADM" ? "E-mail do ADM cadastrado *" : "E-mail cadastrado *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "email",
											required: true,
											autoFocus: true,
											placeholder: activePortalMeta.id === "ADM" ? "beto.maced@gmail.com" : "seu@email.com",
											value: resetEmail,
											onChange: (e) => {
												setResetEmail(e.target.value);
												if (portalFormError) setPortalFormError(null);
												if (authError) clearAuthError();
											},
											className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
										})] }),
										(portalFormError || authError) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: portalFormError || authError }), (portalFormError || authError || "").toLowerCase().includes("não tem conta") && activePortalMeta.id !== "ADM" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setSignupForm((f) => ({
														...f,
														email: resetEmail.trim().toLowerCase()
													}));
													setPortalFormError(null);
													setResetSentMsg(null);
													clearAuthError();
													setPortalAuthView("cadastro");
												},
												className: "w-full h-9 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors cursor-pointer",
												children: "Fazer meu cadastro"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: portalSubmitting,
											className: "w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50",
											children: portalSubmitting ? "Enviando link..." : "Enviar link para redefinir senha"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setPortalAuthView("login");
												setPortalFormError(null);
												setResetSentMsg(null);
												setResetStep("request");
												clearAuthError();
											},
											className: "w-full h-10 rounded-xl bg-[#FFF0E6] text-[#FF6A00] text-xs font-bold",
											children: isEditMode ? "Voltar para Login" : "Ir para o Login"
										})
									]
								})),
								portalAuthView === "cadastro" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => handlePortalSignupSubmit(e, activePortalMeta.id),
									className: "space-y-3",
									children: [
										(portalFormError || authError) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-900 font-bold leading-relaxed",
											children: portalFormError || authError
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-neutral-600",
											children: "Preencha seus dados reais e aceite os termos para criar sua conta no BTMFood."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-xs font-bold text-[#FF6A00] mb-1",
														children: activePortalMeta.id === "LOJA" ? "Nome da Loja *" : "Nome Completo *"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														required: true,
														value: signupForm.nome,
														onChange: (e) => setSignupForm((f) => ({
															...f,
															nome: e.target.value
														})),
														placeholder: activePortalMeta.id === "LOJA" ? "Ex: Lanchonete do Centro" : "Seu nome completo",
														className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold text-[#FF6A00] mb-1",
													children: "E-mail *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "email",
													required: true,
													value: signupForm.email,
													onChange: (e) => setSignupForm((f) => ({
														...f,
														email: e.target.value
													})),
													placeholder: "seu@email.com",
													className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold text-[#FF6A00] mb-1",
													children: "Confirmar e-mail *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "email",
													required: true,
													value: signupForm.confirmEmail,
													onChange: (e) => setSignupForm((f) => ({
														...f,
														confirmEmail: e.target.value
													})),
													placeholder: "Repita seu e-mail",
													className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-xs font-bold text-[#FF6A00] mb-1",
														children: "Senha (mín. 8 caracteres, letras e números) *"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
														required: true,
														minLength: 8,
														value: signupForm.password,
														onChange: (e) => setSignupForm((f) => ({
															...f,
															password: e.target.value
														})),
														placeholder: "Mín. 8 caracteres, letras e números",
														className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[10px] text-neutral-500 mt-1 leading-snug",
														children: "Não pode conter CPF, data de nascimento ou telefone."
													})
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "sm:col-span-2",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BirthDateAgeFields, {
														value: signupForm.dataNascimento,
														onChange: (val) => setSignupForm((f) => ({
															...f,
															dataNascimento: val
														}))
													})
												})] }),
												(activePortalMeta.id === "CLIENTE" || activePortalMeta.id === "ENTREGADOR" && true) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-xs font-bold text-[#FF6A00] mb-1",
														children: "CPF verdadeiro *"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														inputMode: "numeric",
														maxLength: 14,
														required: true,
														value: signupForm.cpf,
														onChange: (e) => {
															const masked = maskCpf(e.target.value);
															setSignupForm((f) => ({
																...f,
																cpf: masked
															}));
															if (activePortalMeta.id === "CLIENTE") {
																setSignupCpfDuplicateError(null);
																setPortalFormError((prev) => prev === "Este CPF já está cadastrado." ? null : prev);
																const d = stripDocumentDigits(masked);
																if (d.length < 11) lastCheckedSignupCpfRef.current = "";
																else if (d.length === 11) checkSignupClienteCpfDuplicate(masked);
															}
														},
														onBlur: () => {
															if (activePortalMeta.id === "CLIENTE") checkSignupClienteCpfDuplicate(signupForm.cpf);
														},
														placeholder: "000.000.000-00",
														className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm font-mono-num focus:outline-none focus:border-[#FF6A00]"
													}),
													activePortalMeta.id === "CLIENTE" && signupCpfDuplicateError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1 text-xs font-bold text-red-600",
														children: signupCpfDuplicateError
													})
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold text-[#FF6A00] mb-1",
													children: activePortalMeta.id === "CLIENTE" ? "Telefone *" : "Telefone / WhatsApp *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													required: true,
													value: signupForm.telefone,
													onChange: (e) => setSignupForm((f) => ({
														...f,
														telefone: e.target.value
													})),
													placeholder: "(28) 99999-9999",
													className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
												})] })] }),
												activePortalMeta.id === "CLIENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2 space-y-2.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CepAddressInput, {
														label: "Endereço completo *",
														required: true,
														value: signupForm.endereco,
														onChange: (nextVal) => setSignupForm((f) => ({
															...f,
															endereco: nextVal
														})),
														onCepResolved: (r) => setSignupForm((f) => ({
															...f,
															cidade: r.cidade || f.cidade
														})),
														onLocationResolved: ({ lat, lng, source }) => {
															if (!isValidNonZeroCoords(lat, lng)) return;
															setSignupPinCoords({
																lat,
																lng
															});
															setSignupPinConfirmed(true);
															setSignupPinSource(source);
														},
														placeholder: "Rua, número e bairro"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddressPinMap, {
														value: signupPinCoords,
														pinLabel: "Sua casa aqui",
														title: "Marque sua casa no mapa (ajuste o alfinete se necessário)",
														helperText: "Se o endereço cair em local diferente, toque no ponto exato no mapa ou arraste o alfinete.",
														realLocationObtained: signupPinConfirmed,
														locationSource: signupPinSource,
														onRealLocationObtained: (coords) => {
															setSignupPinCoords(coords);
															setSignupPinConfirmed(true);
															setSignupPinSource("gps");
														},
														onManualPinChange: (coords) => {
															setSignupPinCoords(coords);
															setSignupPinConfirmed(true);
															setSignupPinSource("pin");
														},
														onChange: (coords) => {
															setSignupPinCoords(coords);
														}
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2 w-full min-w-0 bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3 space-y-2.5 text-xs",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeatherResponsibilityWarningBox, { compact: true }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "font-extrabold text-[#FF6A00]",
															children: "Meu endereço atual está localizado em:"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "grid grid-cols-2 gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-2.5 rounded-lg bg-white border border-[#FFD6BA] cursor-pointer hover:border-[#FF6A00] text-center min-w-0",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "radio",
																	name: "signup-localizacao-endereco",
																	checked: signupForm.estradaDeChao === true,
																	onChange: () => setSignupForm((f) => ({
																		...f,
																		estradaDeChao: true,
																		cidadeCapital: false
																	})),
																	className: "w-4 h-4 accent-[#FF6A00] shrink-0"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-bold text-neutral-800 text-[11px] sm:text-xs leading-tight",
																	children: "Estrada de chão"
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-2.5 rounded-lg bg-white border border-[#FFD6BA] cursor-pointer hover:border-[#FF6A00] text-center min-w-0",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "radio",
																	name: "signup-localizacao-endereco",
																	checked: signupForm.estradaDeChao === false,
																	onChange: () => setSignupForm((f) => ({
																		...f,
																		estradaDeChao: false,
																		cidadeCapital: false
																	})),
																	className: "w-4 h-4 accent-[#FF6A00] shrink-0"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-bold text-neutral-800 text-[11px] sm:text-xs leading-tight",
																	children: "Estrada pavimentada"
																})]
															})]
														})
													]
												})] }),
												activePortalMeta.id === "LOJA" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "sm:col-span-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "block text-xs font-bold text-[#FF6A00] mb-1",
															children: "Nome do proprietário ou representante *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															required: true,
															value: signupForm.proprietarioNome,
															onChange: (e) => setSignupForm((f) => ({
																...f,
																proprietarioNome: e.target.value
															})),
															placeholder: "Nome completo do responsável legal",
															className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-xs font-bold text-[#FF6A00] mb-1",
														children: "CPF ou CNPJ *"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														inputMode: "numeric",
														maxLength: 18,
														required: true,
														value: signupForm.documento,
														onChange: (e) => setSignupForm((f) => ({
															...f,
															documento: maskCpfOrCnpj(e.target.value)
														})),
														placeholder: "CPF ou CNPJ",
														className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm font-mono-num focus:outline-none focus:border-[#FF6A00]"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-xs font-bold text-[#FF6A00] mb-1",
														children: "Telefone / WhatsApp *"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														required: true,
														value: signupForm.telefone,
														onChange: (e) => setSignupForm((f) => ({
															...f,
															telefone: e.target.value
														})),
														placeholder: "(28) 99999-9999",
														className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-xs font-bold text-[#FF6A00] mb-1",
														children: "Categoria *"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
														value: signupForm.categoria,
														onChange: (e) => setSignupForm((f) => ({
															...f,
															categoria: e.target.value,
															categoriaOutro: ""
														})),
														className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]",
														children: STORE_CATEGORY_PRESETS.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: cat,
															children: cat
														}, cat))
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-xs font-bold text-[#FF6A00] mb-1",
														children: "Chave PIX da Loja"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														value: signupForm.chavePix,
														onChange: (e) => setSignupForm((f) => ({
															...f,
															chavePix: e.target.value
														})),
														placeholder: "Chave PIX para repasses",
														className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm focus:outline-none focus:border-[#FF6A00]"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "sm:col-span-2 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] px-3 py-2 text-[11px] text-neutral-700 leading-relaxed",
														children: [
															signupForm.categoria === "Delivery" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "text-[#FF6A00]",
																	children: "Delivery:"
																}),
																" ",
																"no cadastro você escolhe apenas ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Delivery" }),
																". Depois, ao cadastrar os produtos no cardápio, você escolhe a categoria de cada item (Restaurante, Pizzas, Hambúrgueres, Lanchonete, Açaí, Japonesa, etc.)."
															] }),
															signupForm.categoria === "Supermercado" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "text-[#FF6A00]",
																	children: "Supermercado:"
																}),
																" ",
																"mantém o controle de peso automático (limite de 7 kg com entregador do app ou limite livre com entregador próprio)."
															] }),
															signupForm.categoria === "Farmácia" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "text-[#FF6A00]",
																	children: "Farmácia:"
																}),
																" ",
																"mantém a regra de segurança com senha de confirmação obrigatória informada na entrega para liberar o pedido ao cliente."
															] }),
															signupForm.categoria === "Água e Gás" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "text-emerald-700",
																	children: "Água e Gás (Entrega Própria):"
																}),
																" ",
																"o app apenas repassa o pedido para a loja e ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "não usa entregador do app" }),
																". A entrega é feita pelo entregador da própria loja, você define sua taxa de entrega (valor fixo R$ ou %) no painel da loja e o app cobra apenas ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "4,5% de comissão" }),
																" sobre a venda."
															] })
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "sm:col-span-2 space-y-2.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CepAddressInput, {
															label: "Endereço completo da loja *",
															required: true,
															value: signupForm.endereco,
															onChange: (nextVal) => setSignupForm((f) => ({
																...f,
																endereco: nextVal
															})),
															onCepResolved: (r) => setSignupForm((f) => ({
																...f,
																cidade: r.cidade || f.cidade
															})),
															onLocationResolved: ({ lat, lng, source }) => {
																if (!isValidNonZeroCoords(lat, lng)) return;
																setSignupPinCoords({
																	lat,
																	lng
																});
																setSignupPinConfirmed(true);
																setSignupPinSource(source);
															},
															placeholder: "Rua, número, bairro e cidade"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddressPinMap, {
															value: signupPinCoords,
															pinLabel: "Sua loja aqui",
															title: "Marque a localização exata da loja no mapa",
															helperText: "Se o endereço cair em local diferente, toque no mapa ou arraste o alfinete até a porta da sua loja.",
															realLocationObtained: signupPinConfirmed,
															locationSource: signupPinSource,
															onRealLocationObtained: (coords) => {
																setSignupPinCoords(coords);
																setSignupPinConfirmed(true);
																setSignupPinSource("gps");
															},
															onManualPinChange: (coords) => {
																setSignupPinCoords(coords);
																setSignupPinConfirmed(true);
																setSignupPinSource("pin");
															},
															onChange: (coords) => {
																setSignupPinCoords(coords);
															}
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "sm:col-span-2 rounded-2xl border border-[#FFD6BA] bg-[#FFF8F3] p-3.5 space-y-2.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "text-xs font-extrabold text-[#FF6A00] flex items-center gap-1.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }), "Logo da loja (imagem JPG, PNG ou WEBP) *"]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-[11px] text-neutral-500 mt-0.5",
																	children: "Não use imagens com número de telefone/WhatsApp ou preços."
																})] }), signupForm.logoDataUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																	src: signupForm.logoDataUrl,
																	alt: "Prévia da logo",
																	className: "w-12 h-12 rounded-xl object-cover border border-[#FFD6BA] bg-white shrink-0"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "file",
																disabled: signupLogoChecking,
																accept: "image/jpeg,image/png,image/webp",
																onChange: async (e) => {
																	const file = e.target.files?.[0];
																	e.target.value = "";
																	if (!file) return;
																	setPortalFormError(null);
																	setSignupLogoRejection(null);
																	setSignupLogoChecking(true);
																	try {
																		const uploaded = await readValidatedUploadFile(file, {
																			allowPdf: false,
																			preserveTransparency: true,
																			maxImageDim: 720
																		});
																		const check = await validateStoreLogoImage(uploaded.dataUrl);
																		if (!check.approved) {
																			setSignupForm((f) => ({
																				...f,
																				logoDataUrl: "",
																				logoNome: ""
																			}));
																			setSignupLogoRejection(check.motivo);
																			setPortalFormError(check.motivo);
																			return;
																		}
																		setSignupForm((f) => ({
																			...f,
																			logoDataUrl: uploaded.dataUrl,
																			logoNome: uploaded.fileName
																		}));
																	} catch (err) {
																		const msg = err instanceof Error ? err.message : "Erro ao validar a logo da loja.";
																		setSignupForm((f) => ({
																			...f,
																			logoDataUrl: "",
																			logoNome: ""
																		}));
																		setSignupLogoRejection(msg);
																		setPortalFormError(msg);
																	} finally {
																		setSignupLogoChecking(false);
																	}
																},
																className: "block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold disabled:opacity-60"
															}),
															signupLogoChecking && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] font-bold text-[#FF6A00]",
																children: "Analisando logomarca para verificar se há telefone ou preços..."
															}),
															signupLogoRejection && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-[11px] font-bold text-red-700 leading-relaxed",
																children: signupLogoRejection
															}),
															signupForm.logoNome && !signupLogoRejection && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[11px] font-bold text-emerald-700",
																children: ["Logomarca verificada e aprovada: ", signupForm.logoNome]
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "sm:col-span-2 rounded-2xl border-2 border-[#FFD6BA] bg-[#FFF6EE] p-4 space-y-3",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "space-y-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																	className: "text-xs font-extrabold text-neutral-900 flex items-center gap-1.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-4 h-4 text-[#FF6A00]" }), "Contrato e Conferência de Assinatura *"]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-[11px] text-neutral-600 leading-relaxed",
																	children: "1. Baixe os termos em PDF, assine conforme o RG/Identidade e envie o termo assinado junto com o RG/Identidade abaixo."
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => downloadTermsPdf({
																	type: "LOJA",
																	nome: signupForm.nome,
																	proprietarioNome: signupForm.proprietarioNome,
																	documento: signupForm.documento,
																	email: signupForm.email,
																	telefone: signupForm.telefone,
																	customTermsText: editableTerms.loja
																}),
																className: "w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border-2 border-[#FF6A00] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" }), "Baixar Termos da Loja em PDF"]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "space-y-2.5",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																	className: "block space-y-1",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-[11px] font-bold text-[#FF6A00]",
																			children: "2. Subir Termo Assinado (PDF ou foto) *"
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																			type: "file",
																			accept: "application/pdf,image/jpeg,image/png,image/webp",
																			onChange: async (e) => {
																				const file = e.target.files?.[0];
																				if (!file) return;
																				setPortalFormError(null);
																				try {
																					const uploaded = await readValidatedUploadFile(file, { allowPdf: true });
																					setSignupForm((f) => ({
																						...f,
																						termoAssinadoDataUrl: uploaded.dataUrl,
																						termoAssinadoNome: uploaded.fileName
																					}));
																				} catch (err) {
																					setPortalFormError(err instanceof Error ? err.message : "Erro ao carregar termo assinado.");
																				}
																			},
																			className: "block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
																		}),
																		signupForm.termoAssinadoNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																			className: "text-[11px] font-bold text-emerald-700",
																			children: ["Termo assinado: ", signupForm.termoAssinadoNome]
																		})
																	]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																	className: "block space-y-1",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-[11px] font-bold text-[#FF6A00]",
																			children: "3. Subir RG ou Identidade (para conferir assinatura) *"
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																			type: "file",
																			accept: "application/pdf,image/jpeg,image/png,image/webp",
																			onChange: async (e) => {
																				const file = e.target.files?.[0];
																				if (!file) return;
																				setPortalFormError(null);
																				try {
																					const uploaded = await readValidatedUploadFile(file, { allowPdf: true });
																					setSignupForm((f) => ({
																						...f,
																						rgIdentidadeDataUrl: uploaded.dataUrl,
																						rgIdentidadeNome: uploaded.fileName
																					}));
																				} catch (err) {
																					setPortalFormError(err instanceof Error ? err.message : "Erro ao carregar RG ou Identidade.");
																				}
																			},
																			className: "block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
																		}),
																		signupForm.rgIdentidadeNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																			className: "text-[11px] font-bold text-emerald-700",
																			children: ["Documento: ", signupForm.rgIdentidadeNome]
																		})
																	]
																})]
															})
														]
													})
												] }),
												activePortalMeta.id === "ENTREGADOR" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "sm:col-span-2",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CepAddressInput, {
															label: "Endereço *",
															required: true,
															value: signupForm.endereco,
															onChange: (nextVal) => setSignupForm((f) => ({
																...f,
																endereco: nextVal
															})),
															onCepResolved: (r) => setSignupForm((f) => ({
																...f,
																cidade: r.cidade || f.cidade
															})),
															placeholder: "Rua, número e bairro"
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-xs font-bold text-[#FF6A00] mb-1",
														children: "Cidade *"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														required: true,
														value: signupForm.cidade,
														onChange: (e) => setSignupForm((f) => ({
															...f,
															cidade: e.target.value
														})),
														placeholder: "Sua cidade",
														className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/35 text-sm"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "sm:col-span-2 space-y-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "block text-xs font-bold text-[#FF6A00]",
															children: "Selecione o meio de entrega *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
															children: DRIVER_SIGNUP_VEHICLE_OPTIONS.map((opt) => {
																const selected = signupForm.tipoVeiculo === opt.id;
																return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => setSignupForm((f) => ({
																		...f,
																		tipoVeiculo: opt.id
																	})),
																	className: `h-11 px-2 rounded-xl border-2 text-xs font-extrabold transition-all ${selected ? "bg-[#FF6A00] text-white border-[#FF6A00] shadow-xs" : "bg-[#FFF8F3] text-neutral-800 border-[#FFD6BA] hover:border-[#FF6A00]"}`,
																	children: opt.label
																}, opt.id);
															})
														})]
													}),
													(signupForm.tipoVeiculo === "MOTO" || signupForm.tipoVeiculo === "CARRO") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "sm:col-span-2 rounded-2xl border-2 border-[#FFD6BA] bg-[#FFF8F3] p-3.5 space-y-2.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-xs font-extrabold text-[#FF6A00]",
																children: [
																	"Documentos obrigatórios para",
																	" ",
																	signupForm.tipoVeiculo === "CARRO" ? "Carro" : "Moto",
																	" ",
																	"(CNH e CRLV) *"
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "block space-y-1",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-[11px] font-bold text-neutral-700",
																		children: "Subir CNH (foto ou PDF) *"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																		type: "file",
																		accept: "application/pdf,image/jpeg,image/png,image/webp",
																		onChange: async (e) => {
																			const file = e.target.files?.[0];
																			if (!file) return;
																			setPortalFormError(null);
																			try {
																				const uploaded = await readValidatedUploadFile(file, { allowPdf: true });
																				setSignupForm((f) => ({
																					...f,
																					cnhArquivoDataUrl: uploaded.dataUrl,
																					cnhArquivoNome: uploaded.fileName
																				}));
																			} catch (err) {
																				setPortalFormError(err instanceof Error ? err.message : "Erro ao carregar CNH.");
																			}
																		},
																		className: "block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
																	}),
																	signupForm.cnhArquivoNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-[11px] font-bold text-emerald-700",
																		children: ["CNH enviada: ", signupForm.cnhArquivoNome]
																	})
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "block space-y-1",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "text-[11px] font-bold text-neutral-700",
																		children: [
																			"Subir CRLV do",
																			" ",
																			signupForm.tipoVeiculo === "CARRO" ? "Carro" : "Veículo",
																			" ",
																			"(foto ou PDF) *"
																		]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																		type: "file",
																		accept: "application/pdf,image/jpeg,image/png,image/webp",
																		onChange: async (e) => {
																			const file = e.target.files?.[0];
																			if (!file) return;
																			setPortalFormError(null);
																			try {
																				const uploaded = await readValidatedUploadFile(file, { allowPdf: true });
																				setSignupForm((f) => ({
																					...f,
																					crlvArquivoDataUrl: uploaded.dataUrl,
																					crlvArquivoNome: uploaded.fileName
																				}));
																			} catch (err) {
																				setPortalFormError(err instanceof Error ? err.message : "Erro ao carregar CRLV.");
																			}
																		},
																		className: "block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
																	}),
																	signupForm.crlvArquivoNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-[11px] font-bold text-emerald-700",
																		children: ["CRLV enviado: ", signupForm.crlvArquivoNome]
																	})
																]
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "sm:col-span-2 rounded-2xl border-2 border-[#FFD6BA] bg-[#FFF6EE] p-4 space-y-3",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "space-y-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																	className: "text-xs font-extrabold text-neutral-900 flex items-center gap-1.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-4 h-4 text-[#FF6A00]" }), "Termo de Adesão do Entregador *"]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-[11px] text-neutral-600 leading-relaxed",
																	children: "Baixe o termo em PDF, assine e envie o documento assinado abaixo para análise."
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => downloadTermsPdf({
																	type: "ENTREGADOR",
																	nome: signupForm.nome,
																	documento: signupForm.cpf,
																	email: signupForm.email,
																	telefone: signupForm.telefone,
																	tipoVeiculo: getDriverVehicleDisplayLabel(signupForm.tipoVeiculo),
																	customTermsText: editableTerms.entregador
																}),
																className: "w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border-2 border-[#FF6A00] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" }), "Baixar Termo do Entregador em PDF"]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "block space-y-1",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-[11px] font-bold text-[#FF6A00]",
																		children: "Subir Termo Assinado (PDF ou foto) *"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																		type: "file",
																		accept: "application/pdf,image/jpeg,image/png,image/webp",
																		onChange: async (e) => {
																			const file = e.target.files?.[0];
																			if (!file) return;
																			setPortalFormError(null);
																			try {
																				const uploaded = await readValidatedUploadFile(file, { allowPdf: true });
																				setSignupForm((f) => ({
																					...f,
																					termoAssinadoDataUrl: uploaded.dataUrl,
																					termoAssinadoNome: uploaded.fileName
																				}));
																			} catch (err) {
																				setPortalFormError(err instanceof Error ? err.message : "Erro ao carregar termo assinado.");
																			}
																		},
																		className: "block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
																	}),
																	signupForm.termoAssinadoNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-[11px] font-bold text-emerald-700",
																		children: ["Termo assinado: ", signupForm.termoAssinadoNome]
																	})
																]
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "sm:col-span-2",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceCameraCapture, {
															value: signupForm.fotoRosto,
															onChange: (img) => setSignupForm((f) => ({
																...f,
																fotoRosto: img
															})),
															title: "Selfie para Reconhecimento Facial *",
															subtitle: "Esta selfie será usada para confirmar seu rosto sempre que você entrar no App Entregador.",
															captureLabel: "Tirar Selfie",
															autoStart: false
														})
													})
												] })
											]
										}),
										activePortalMeta.id === "CLIENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TermsChecklistBox, {
											title: "BTMFOOD - TERMO DO CLIENTE",
											items: resolveTermsClauses(editableTerms.cliente, BTMFOOD_TERMO_CLIENTE),
											accepted: termsAccepted,
											onAcceptChange: setTermsAccepted
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxCaptcha, {
											checked: signupNotRobot,
											onChange: (checked) => {
												setSignupNotRobot(checked);
												if (portalFormError) setPortalFormError(null);
											},
											disabled: portalSubmitting
										}),
										(portalFormError || authError) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold",
											children: portalFormError || authError
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: portalSubmitting,
											className: "w-full h-12 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50 shadow-lg shadow-[#FF6A00]/25",
											children: portalSubmitting ? "Criando conta..." : "Finalizar Cadastro"
										}),
										isUnifiedLoginPortal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-center pt-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setPortalAuthView("login");
													setPortalFormError(null);
													clearAuthError();
												},
												className: "text-xs font-extrabold text-[#FF6A00] hover:underline",
												children: "Já tem conta? Fazer login"
											})
										})
									]
								})
							]
						})
					]
				})
			});
		}
		if (!showPortalLauncher) {
			setMoneyValuesHidden(false);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-screen w-full max-w-full overflow-x-clip bg-neutral-950 text-white flex flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
						className: "sticky top-0 z-40 w-full bg-[#FF6A00] text-white shadow-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: BTMFOOD_LOGO_URL,
									alt: "BTMFood",
									className: "w-9 h-9 sm:w-10 sm:h-10 object-contain drop-shadow-xs shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-xs sm:text-base font-extrabold tracking-tight text-white truncate",
									children: "BTMFood - Bora tá na Mesa!"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 sm:gap-2 shrink-0",
								children: [renderEditAppSwitcher(), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => openClienteLoginModal("login"),
									className: "h-9 sm:h-10 px-3 sm:px-4 rounded-xl bg-white hover:bg-[#FFF0E6] text-[#FF6A00] text-xs sm:text-sm font-black shadow-sm transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap",
									children: "Faça seu login"
								})]
							})]
						})
					}),
					showPushPrompt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fixed inset-0 z-[70] bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 sm:p-4 text-neutral-800",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#FF6A00] text-white px-5 py-4 flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-5 h-5 text-white" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm sm:text-base font-black leading-tight",
										children: "Permitir notificações do BTMFood?"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-white/90 font-semibold mt-0.5",
										children: "Avisos em tempo real mesmo com o app fechado"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-neutral-700 leading-relaxed font-medium",
									children: "Receba alertas quando a loja aceitar seu pedido, quando ele sair para entrega, quando o entregador chegar e quando houver promoções novas."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: pushPromptBusy,
										onClick: () => void handleAllowPushPrompt(),
										className: "flex-1 h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-black shadow-sm cursor-pointer disabled:opacity-50",
										children: pushPromptBusy ? "Ativando..." : "Permitir"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: pushPromptBusy,
										onClick: handleDismissPushPrompt,
										className: "h-11 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold cursor-pointer",
										children: "Agora não"
									})]
								})]
							})]
						})
					}),
					authError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-w-7xl mx-auto w-full px-3 sm:px-6 pt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-amber-50 border-2 border-amber-300 px-4 py-3 text-xs sm:text-sm font-bold text-amber-900 flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: authError }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => openClienteLoginModal("login"),
								className: "px-3 py-1.5 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold cursor-pointer",
								children: "Fazer login"
							})]
						})
					}),
					maintenanceMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
						className: "flex-1 w-full bg-[#FFF6EE] flex items-center justify-center p-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-md w-full bg-white text-neutral-900 rounded-3xl p-7 shadow-xl border border-amber-200 text-center space-y-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: BTMFOOD_LOGO_URL,
									alt: "BTMFood",
									className: "w-20 h-20 rounded-3xl object-contain p-2 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-md shadow-[#FF6600]/25 ring-1 ring-inset ring-white/20"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-800 text-xs font-extrabold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" }), "Em manutenção"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-2xl font-black text-[#FF6A00] leading-tight",
									children: "BTMFOOD em manutenção, voltamos já!"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-neutral-600 leading-relaxed",
									children: "Pedidos, entregas e cadastros estão pausados temporariamente. Assim que a manutenção terminar, o aplicativo volta ao normal automaticamente."
								})]
							})]
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
						className: "flex-1 w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientFoodCarousel, {
							variant: "fullscreen-prelogin",
							configuracoes: data?.configuracoes,
							onOrderNow: () => openClienteLoginModal("login")
						})
					})
				]
			});
		}
		return null;
	}
	const currentPortalMeta = PORTAL_ENTRIES.find((p) => p.id === enteredPortal) ?? PORTAL_ENTRIES[0];
	const isAdmPortal = enteredPortal === "ADM";
	if (maintenanceMode && !isAdmPortal) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen w-full bg-[#FF6A00] text-white flex flex-col items-center justify-center p-6 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md w-full bg-white text-neutral-900 rounded-3xl p-7 shadow-2xl space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: currentPortalMeta.appIconUrl,
						alt: currentPortalMeta.homeTitle,
						className: "w-20 h-20 rounded-3xl object-contain p-2 bg-gradient-to-br from-[#FF7A1A] via-[#FF6600] to-[#E54D00] shadow-md shadow-[#FF6600]/25 ring-1 ring-inset ring-white/20"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-12 h-12 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "w-6 h-6" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-black text-[#FF6A00] leading-tight",
						children: "BTMFOOD em manutenção, voltamos já!"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-neutral-600 leading-relaxed",
						children: "Pedidos, entregas e cadastros estão pausados temporariamente. Assim que a manutenção terminar, o aplicativo volta ao normal automaticamente."
					})]
				}),
				isEditMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: handleBackToHomeGate,
					className: "w-full h-11 rounded-2xl bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] text-xs font-extrabold transition-colors inline-flex items-center justify-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), "Voltar ao início"]
				})
			]
		})
	});
	const canManageMaintenance = Boolean(isAuthenticated && isEmailConfirmed && customSession?.portal === "ADM" && !customSession?.isSocio && customSession?.canManageMaintenance === true);
	const handleToggleMaintenance = async () => {
		if (!canManageMaintenance || maintenanceBusy) return;
		setMaintenanceBusy(true);
		try {
			const savedActive = await setMaintenanceModeFirestore(!maintenanceMode);
			setMaintenanceMode(savedActive);
			notify("ok", savedActive ? "Modo MANUTENÇÃO ATIVADO em todos os celulares!" : "Modo MANUTENÇÃO DESATIVADO — BTMFood voltou ao normal!");
		} catch (err) {
			const rawMsg = err instanceof Error ? err.message : "Erro ao alterar modo manutenção.";
			const friendlyMsg = rawMsg.toLowerCase().includes("permission") ? "Permissão negada no Firestore ao salvar settings/config. Libere a escrita em settings/config nas Regras do Firestore." : rawMsg;
			notify("err", friendlyMsg);
		} finally {
			setMaintenanceBusy(false);
		}
	};
	const activePortalMoneyHidden = enteredPortal === "CLIENTE" || enteredPortal === "LOJA" || enteredPortal === "ENTREGADOR" ? moneyHiddenByPortal[enteredPortal] : false;
	setMoneyValuesHidden(activePortalMoneyHidden);
	const isEntregadorFaceGateActive = enteredPortal === "ENTREGADOR" && !entregadorFaceSessionOk;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `min-h-screen w-full max-w-full overflow-x-clip text-neutral-800 flex flex-col ${isEntregadorFaceGateActive ? "bg-white" : isAdmPortal ? "bg-[#FFF8F3]" : "bg-[#FFF6EE]"}`,
		children: [
			!isEntregadorFaceGateActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-40 w-full bg-[#FF6A00] text-white",
				children: isAdmPortal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-[1440px] mx-auto px-3 sm:px-5 h-12 flex items-center justify-between gap-2 sm:gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/assets/aistudio/ADM_a5ef7976.png?v=20261206b",
								alt: "BTM Área Administrativa",
								className: "w-9 h-9 object-contain drop-shadow-xs shrink-0"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-sm sm:text-base font-extrabold tracking-tight text-white truncate",
								children: "BTM Área Administrativa"
							}),
							canManageMaintenance && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: maintenanceBusy,
								"aria-pressed": maintenanceMode,
								"aria-label": maintenanceMode ? "App em manutenção (ON). Clique para voltar ao normal" : "App funcionando normalmente (OFF). Clique para ativar manutenção",
								onClick: () => void handleToggleMaintenance(),
								className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white hover:bg-white/95 active:scale-95 transition-all text-[11px] font-black tracking-wide shrink-0 shadow-xs cursor-pointer disabled:opacity-60 ${maintenanceMode ? "text-amber-700" : "text-emerald-700"}`,
								title: maintenanceMode ? "Em manutenção (ON) — Clique para voltar ao normal" : "Tudo funcionando (OFF) — Clique para colocar em manutenção",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-2.5 h-2.5 rounded-full inline-block shrink-0 ${maintenanceMode ? "bg-amber-400 animate-pulse" : "bg-emerald-500"}` }), maintenanceBusy ? "..." : maintenanceMode ? "ON" : "OFF"]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: [
							renderEditAppSwitcher(),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Voltar para Meu Painel",
								title: "Meu Painel",
								onClick: () => setMenuSignal({
									type: "ADM_HOME",
									tick: Date.now()
								}),
								className: "w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-4 h-4 text-white" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GfoodBellAndMenu, {
								portal: enteredPortal,
								targetId: customSession?.targetId ?? null,
								notificacoes: data?.notificacoes ?? [],
								cupons: data?.cupons ?? [],
								admSupportCount: (data?.chamadosSuporte ?? []).filter((c) => c.status !== "RESOLVIDO").length,
								onMarkNotificationsRead: async () => {
									await apiFetch("/api/notificacoes/ler", {
										method: "POST",
										body: JSON.stringify({ portal: enteredPortal })
									});
									await silentRefresh();
								},
								onDeleteNotification: async (id) => {
									try {
										await apiFetch(`/api/notificacoes/${id}`, { method: "DELETE" });
										await silentRefresh();
									} catch {}
								},
								onDeleteAllNotifications: async () => {
									try {
										await apiFetch(`/api/notificacoes?portal=${encodeURIComponent(enteredPortal)}`, { method: "DELETE" });
										await silentRefresh();
									} catch {}
								},
								onSelectMenuAction: handleMenuAction
							})
						]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-[1440px] mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 sm:gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-display text-xs sm:text-base font-extrabold tracking-tight text-white min-w-0 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: enteredPortal === "CLIENTE" ? "/assets/aistudio/btm_c_transparent.png?v=20261209" : enteredPortal === "LOJA" || enteredPortal === "ENTREGADOR" ? currentPortalMeta.appIconUrl : "/assets/aistudio/btm_c_transparent.png?v=20261209",
								alt: currentPortalMeta.homeTitle,
								className: "w-9 h-9 sm:w-10 sm:h-10 object-contain drop-shadow-xs shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: enteredPortal === "CLIENTE" ? "BTMFood - Bora tá na Mesa!" : currentPortalMeta.homeTitle
							})]
						}), currentPortalMeta.headerLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "hidden sm:inline-flex items-center gap-1.5 bg-white text-[#FF6A00] px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 shadow-xs",
							children: [currentPortalMeta.icon, currentPortalMeta.headerLabel]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: [
							renderEditAppSwitcher(),
							enteredPortal === "LOJA" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Voltar para o início da loja",
								title: "Início da Loja",
								onClick: () => {
									setMenuSignal({
										type: "LOJA_HOME",
										tick: Date.now()
									});
									window.scrollTo({
										top: 0,
										behavior: "smooth"
									});
								},
								className: "w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 text-white flex items-center justify-center transition-all shrink-0 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-5 h-5 text-white" })
							}),
							(enteredPortal === "CLIENTE" || enteredPortal === "LOJA" || enteredPortal === "ENTREGADOR") && (() => {
								const isHidden = moneyHiddenByPortal[enteredPortal];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": isHidden ? "Mostrar valores em dinheiro" : "Esconder valores em dinheiro",
									title: isHidden ? "Mostrar valores" : "Esconder valores",
									onClick: () => toggleMoneyPrivacy(enteredPortal),
									className: `w-10 h-10 rounded-xl flex items-center justify-center transition-colors shrink-0 cursor-pointer ${isHidden ? "bg-white text-[#FF6A00] shadow-xs" : "bg-white/15 hover:bg-white/25 text-white"}`,
									children: isHidden ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-5 h-5" })
								});
							})(),
							enteredPortal === "CLIENTE" || enteredPortal === "ENTREGADOR" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Voltar para a tela inicial",
								title: "Início",
								onClick: () => {
									setMenuSignal({
										type: "PEDIDOS",
										tick: -Date.now()
									});
									window.scrollTo({
										top: 0,
										behavior: "smooth"
									});
								},
								className: "w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-5 h-5 text-white" })
							}) : isEditMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									handleBackToHomeGate();
								},
								className: "h-10 px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5 text-white" }), "Início"]
							}) : null,
							enteredPortal === "CLIENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-label": "Abrir sacola",
								title: "Sacola",
								onClick: () => {
									setMenuSignal({
										type: "SACOLA",
										tick: Date.now()
									});
								},
								className: `relative cursor-pointer rounded-xl flex flex-col items-center justify-center transition-all shrink-0 ${clientCartSummary.itemCount > 0 ? "btm-bag-blink min-w-[66px] h-12 px-2 border border-white" : "w-11 h-10 bg-white/15 hover:bg-white/25 text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "relative flex items-center justify-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-5 h-5 shrink-0" }), clientCartSummary.itemCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute -top-2 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-black font-mono-num flex items-center justify-center shadow-sm border border-white",
										children: clientCartSummary.itemCount > 99 ? "99+" : clientCartSummary.itemCount
									})]
								}), clientCartSummary.itemCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-black font-mono-num leading-none mt-0.5 whitespace-nowrap",
									children: formatBRL(clientCartSummary.total)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GfoodBellAndMenu, {
								portal: enteredPortal,
								targetId: customSession?.targetId ?? null,
								notificacoes: data?.notificacoes ?? [],
								cupons: data?.cupons ?? [],
								admSupportCount: 0,
								onMarkNotificationsRead: async () => {
									await apiFetch("/api/notificacoes/ler", {
										method: "POST",
										body: JSON.stringify({ portal: enteredPortal })
									});
									await silentRefresh();
								},
								onDeleteNotification: async (id) => {
									try {
										await apiFetch(`/api/notificacoes/${id}`, { method: "DELETE" });
										await silentRefresh();
									} catch {}
								},
								onDeleteAllNotifications: async () => {
									try {
										await apiFetch(`/api/notificacoes?portal=${encodeURIComponent(enteredPortal)}`, { method: "DELETE" });
										await silentRefresh();
									} catch {}
								},
								onOpenOrder: enteredPortal === "CLIENTE" ? (pedidoId) => {
									setMenuSignal({
										type: "PEDIDOS",
										pedidoId,
										tick: Date.now()
									});
								} : void 0,
								onSelectMenuAction: handleMenuAction
							})
						]
					})]
				})
			}),
			showPushPrompt && enteredPortal === "CLIENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[70] bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 sm:p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-4 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-5 h-5 text-white" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm sm:text-base font-black leading-tight",
								children: "Permitir notificações do BTMFood?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-white/90 font-semibold mt-0.5",
								children: "Avisos em tempo real mesmo com o app fechado"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-neutral-700 leading-relaxed font-medium",
							children: "Receba alertas quando a loja aceitar seu pedido, quando ele sair para entrega, quando o entregador chegar e quando houver promoções novas."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: pushPromptBusy,
								onClick: () => void handleAllowPushPrompt(),
								className: "flex-1 h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-black shadow-sm cursor-pointer disabled:opacity-50",
								children: pushPromptBusy ? "Ativando..." : "Permitir"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: pushPromptBusy,
								onClick: handleDismissPushPrompt,
								className: "h-11 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold cursor-pointer",
								children: "Agora não"
							})]
						})]
					})]
				})
			}),
			toast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed bottom-4 left-3 right-3 sm:left-auto sm:right-5 sm:max-w-sm z-50 pointer-events-none",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `px-4 py-3 rounded-xl text-xs font-bold shadow-lg border break-words pointer-events-auto ${toast.type === "ok" ? "bg-[#FF6A00] text-white border-[#E55F00]" : "bg-red-600 text-white border-red-700"}`,
					children: toast.text
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: `flex-1 w-full max-w-full overflow-x-clip ${isEntregadorFaceGateActive ? "bg-white flex flex-col" : isAdmPortal ? "bg-[#F8FAFC]" : "bg-[#FFF6EE] pb-12 apk-keyboard-safe"}`,
				children: !data ? isAdmPortal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-5xl mx-auto px-4 sm:px-6 pt-8 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border-2 border-[#FFD6BA] rounded-2xl p-6 text-center space-y-4 shadow-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-base font-extrabold text-neutral-900",
								children: bootstrapError ? "Aviso ao carregar painel administrativo" : "Carregando painel administrativo..."
							}),
							bootstrapError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-red-50 border border-red-300 text-xs font-bold text-red-700 text-left break-words",
								children: ["Erro detectado: ", bootstrapError]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-neutral-600",
								children: "Se demorar mais de 3 segundos, o painel entra automaticamente ou você pode clicar em FORÇAR CARREGAMENTO."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void refreshAll(),
									className: "h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-2 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-4 h-4 ${fetching ? "animate-spin" : ""}` }), "Atualizar Dados"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: forceEnterAdm,
									className: "h-10 px-5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-extrabold inline-flex items-center gap-2 transition-colors",
									children: "FORÇAR CARREGAMENTO"
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 rounded-xl bg-slate-200/70 animate-pulse" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 rounded-xl bg-slate-200/70 animate-pulse" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 rounded-xl bg-slate-200/70 animate-pulse" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 rounded-xl bg-slate-200/70 animate-pulse" })
						]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-[#FF6A00] pt-4 pb-8 px-4 sm:px-6 rounded-b-3xl shadow-md shadow-[#FF6A00]/15",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-5xl mx-auto flex flex-col items-center text-center text-white space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-24 h-24 flex items-center justify-center btm-splash-logo",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: currentPortalMeta.appIconUrl,
								alt: currentPortalMeta.homeTitle,
								className: "w-full h-full object-contain drop-shadow-md"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-base font-extrabold text-white",
								children: currentPortalMeta.homeTitle
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-white/90",
								children: "Carregando dados..."
							})]
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-5xl mx-auto px-4 sm:px-6 pt-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 rounded-3xl bg-[#FFE7D4]/70 animate-pulse" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-44 rounded-3xl bg-[#FFE7D4]/55 animate-pulse" }),
						!fetching && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border border-[#FFD6BA] rounded-2xl p-5 text-center space-y-3 shadow-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: currentPortalMeta.appIconUrl,
									alt: currentPortalMeta.homeTitle,
									className: "w-14 h-14 rounded-2xl object-contain p-1.5 bg-[#FF6A00] mx-auto shadow-sm border border-[#FFD6BA]"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-bold text-neutral-800",
									children: "Carregando lojas e dados do BTMFood..."
								}),
								bootstrapError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700 break-words",
									children: ["Erro: ", bootstrapError]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void reloadDataWithFreshToken(),
									className: "h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4" }), "Conectar e Atualizar Lojas"]
								})
							]
						})
					]
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					enteredPortal === "ADM" && isAdmSessionAuthorized && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [bootstrapError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-w-[1440px] mx-auto px-4 sm:px-5 pt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-red-50 border border-red-300 flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-red-700 break-words",
								children: ["Erro ao sincronizar dados: ", bootstrapError]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void reloadDataWithFreshToken(),
								className: "h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${fetching ? "animate-spin" : ""}` }), "Recarregar Dados"]
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmApp, {
						data,
						busy: busy || fetching,
						admNome: activeUserName && !isOwnerBypassEmail(activeUserEmail) ? activeUserName : "Gilberto Macedo",
						customSession,
						apiFetch,
						menuSignal: menuSignal && (menuSignal.type === "ADM_HOME" || menuSignal.type === "PERFIL" || menuSignal.type === "PEDIDOS" || menuSignal.type === "ENDERECO") ? {
							type: menuSignal.type,
							tick: menuSignal.tick
						} : null,
						autoMoveOnline,
						onToggleAutoMove: () => setAutoMoveOnline((v) => !v),
						onRefresh: refreshAll,
						onNotify: notify
					})] }),
					enteredPortal === "LOJA" && customSession?.portal === "LOJA" && (signatureReviewLoading && !signatureReview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-md mx-auto px-4 py-16 text-center space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-8 h-8 text-[#FF6A00] animate-spin mx-auto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-extrabold text-neutral-800",
							children: "Verificando análise de assinatura da sua loja..."
						})]
					}) : signatureReview && signatureReview.status !== "APROVADO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignatureReviewGate, {
						review: signatureReview,
						busy: signatureReviewLoading,
						onRefresh: refreshSignatureReview,
						onResubmit: async (payload) => {
							const updated = await apiFetch("/api/signature-review/resubmit", {
								method: "POST",
								body: JSON.stringify(payload)
							});
							setSignatureReview(updated);
							notify("ok", "Documentos reenviados! Status atualizado para Em análise.");
						},
						onSignOut: handleSignOutAll,
						customTermsText: editableTerms.loja
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LojaApp, {
						data,
						busy: busy || fetching,
						userEmail: activeUserEmail,
						apiFetch,
						menuSignal: menuSignal && (menuSignal.type === "LOJA_HOME" || menuSignal.type === "PERFIL" || menuSignal.type === "PEDIDOS" || menuSignal.type === "ENDERECO") ? {
							type: menuSignal.type,
							tick: menuSignal.tick
						} : null,
						customSessionTargetId: activeLojaForPresence?.id ?? (customSession?.portal === "LOJA" ? customSession.targetId : null),
						ownerLojas,
						onSelectLoja: handleSelectOwnerLoja,
						onCreateBranchLoja: async (payload) => {
							const ownerUid = String(auth.currentUser?.uid || "").trim();
							const ownerEmail = String(activeUserEmail || customSession?.email || "").trim().toLowerCase();
							const created = await apiFetch("/api/lojas", {
								method: "POST",
								body: JSON.stringify({
									...payload,
									isAdditionalBranch: true,
									id_dono: activeLojaForPresence?.id_dono || ownerUid || ownerEmail,
									email: ownerEmail,
									uid: ownerUid,
									aprovadoAdm: true,
									documento: activeLojaForPresence?.documento || "",
									chavePix: payload.chavePix?.trim() || activeLojaForPresence?.chavePix || ""
								})
							});
							if (created && typeof created.id === "number") {
								setData((prev) => {
									if (!prev) return prev;
									const exists = prev.lojas.some((l) => l.id === created.id);
									const nextData = {
										...prev,
										lojas: exists ? prev.lojas.map((l) => l.id === created.id ? created : l) : [...prev.lojas, created]
									};
									latestDataRef.current = nextData;
									return nextData;
								});
								handleSelectOwnerLoja(created.id);
							}
							notify("ok", `Nova loja "${payload.nome}" em ${payload.cidade} cadastrada!`);
							silentRefresh();
							return created;
						},
						onRefresh: refreshAll,
						onNotify: notify,
						onUpdatePedidoStatus: async (id, status, entregadorOrigem) => {
							const currentOrder = latestDataRef.current?.pedidos.find((p) => Number(p.id) === Number(id));
							if (isPedidoLockedByAppDriver(currentOrder)) {
								notify("err", "Entrega em andamento com o entregador, aguarde ele finalizar");
								throw new Error("Entrega em andamento com o entregador, aguarde ele finalizar");
							}
							try {
								const updated = await apiFetch(`/api/pedidos/${id}/status`, {
									method: "PATCH",
									body: JSON.stringify({
										status,
										entregadorOrigem,
										origem: "LOJA"
									})
								});
								if (updated && typeof updated === "object" && "id" in updated) setData((prev) => {
									if (!prev) return prev;
									const nextData = {
										...prev,
										pedidos: prev.pedidos.map((p) => Number(p.id) === Number(id) ? {
											...p,
											...updated
										} : p)
									};
									latestDataRef.current = nextData;
									return nextData;
								});
								notify("ok", `Pedido #${id} atualizado!`);
								silentRefresh();
							} catch (err) {
								const msg = err instanceof Error ? err.message : "Erro ao atualizar status do pedido.";
								notify("err", msg);
								throw err;
							}
						},
						onChamarEntregador: async (id) => {
							try {
								const updated = await apiFetch(`/api/pedidos/${id}/chamar-entregador`, {
									method: "POST",
									body: JSON.stringify({})
								});
								setData((prev) => {
									if (!prev) return prev;
									const nextData = {
										...prev,
										pedidos: prev.pedidos.map((p) => Number(p.id) === Number(id) ? {
											...p,
											...updated && typeof updated === "object" ? updated : {},
											status: "AGUARDANDO_ENTREGADOR"
										} : p)
									};
									latestDataRef.current = nextData;
									return nextData;
								});
								notify("ok", "Entregador chamado! Aguardando ele aceitar.");
								silentRefresh();
							} catch (err) {
								notify("err", err instanceof Error ? err.message : "Erro ao chamar entregador.");
								throw err;
							}
						},
						onExpirarChamadaEntregador: async (id, force = false) => {
							try {
								const updated = await apiFetch(`/api/pedidos/${id}/expirar-chamada`, {
									method: "POST",
									body: JSON.stringify({ force })
								});
								setData((prev) => {
									if (!prev) return prev;
									const nextData = {
										...prev,
										pedidos: prev.pedidos.map((p) => Number(p.id) === Number(id) ? {
											...p,
											...updated && typeof updated === "object" ? updated : {}
										} : p)
									};
									latestDataRef.current = nextData;
									return nextData;
								});
								if (updated?.status === "PRONTO") notify(force ? "ok" : "err", force ? `Chamada do Pedido #${id} cancelada. Pronto para tentar novamente.` : `Nenhum entregador aceitou o Pedido #${id} em 2 minutos. Você pode chamar novamente.`);
								silentRefresh();
							} catch (err) {
								silentRefresh();
								if (force) {
									const msg = err instanceof Error ? err.message : "Erro ao destravar chamada do entregador.";
									notify("err", msg);
									throw err;
								}
							}
						},
						onConfirmPickup: async (id) => {
							try {
								const updated = await apiFetch(`/api/pedidos/${id}/coletado`, {
									method: "POST",
									body: JSON.stringify({})
								});
								setData((prev) => {
									if (!prev) return prev;
									const nextData = {
										...prev,
										pedidos: prev.pedidos.map((p) => Number(p.id) === Number(id) ? {
											...p,
											...updated && typeof updated === "object" ? updated : {},
											status: "EM_ENTREGA"
										} : p)
									};
									latestDataRef.current = nextData;
									return nextData;
								});
								notify("ok", `Retirada do Pedido #${id} confirmada pela loja!`);
								silentRefresh();
							} catch (err) {
								const msg = err instanceof Error ? err.message : "Erro ao confirmar retirada do pedido.";
								notify("err", msg);
								throw err;
							}
						},
						onResolveOrderReturn: async (pedidoId, resultado) => {
							await runAction(() => apiFetch(`/api/pedidos/${pedidoId}/resolver-devolucao`, {
								method: "POST",
								body: JSON.stringify({ resultado })
							}), resultado === "DEVOLVIDO" ? `Devolução do Pedido #${pedidoId} confirmada!` : `Pedido #${pedidoId}: não devolução registrada.`);
						},
						onDeletePedido: async (id) => {
							const currentOrder = latestDataRef.current?.pedidos.find((p) => Number(p.id) === Number(id));
							if (isPedidoLockedByAppDriver(currentOrder)) {
								notify("err", "Entrega em andamento com o entregador, aguarde ele finalizar");
								return;
							}
							await runAction(() => apiFetch(`/api/pedidos/${id}`, {
								method: "DELETE",
								body: JSON.stringify({ origem: "LOJA" })
							}), `Pedido #${id} excluído.`);
						},
						onToggleLoja: handleToggleLoja,
						onUpdateLojaConfig: async (id, payload) => {
							await runAction(() => apiFetch(`/api/lojas/${id}`, {
								method: "PATCH",
								body: JSON.stringify(payload)
							}), "Configuração da loja atualizada!");
						},
						onVerifyEmailCode: handleVerifyEntityCode,
						onResendEmailCode: handleResendEntityCode,
						onOpenSupport: (nome) => setSupportModal({
							open: true,
							origem: "LOJA",
							nome
						})
					})),
					enteredPortal === "CLIENTE" && customSession?.portal === "CLIENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClienteApp, {
						data,
						busy: busy || fetching,
						userEmail: activeUserEmail,
						userName: activeUserName,
						userPhotoUrl: "",
						customSessionTargetId: customSession?.portal === "CLIENTE" ? customSession.targetId : null,
						menuSignal: menuSignal && menuSignal.type !== "ADM_HOME" ? {
							type: menuSignal.type,
							tick: menuSignal.tick,
							pedidoId: menuSignal.pedidoId
						} : null,
						onCartSummaryChange: setClientCartSummary,
						apiFetch,
						onNotify: notify,
						onSignOut: handleSignOutAll,
						onOpenSupport: (nome) => setSupportModal({
							open: true,
							origem: "CLIENTE",
							nome
						}),
						onRefresh: refreshAll,
						onCalculatePedido: async (payload) => {
							return await apiFetch("/api/pedidos/calcular", {
								method: "POST",
								body: JSON.stringify(payload)
							});
						},
						onCreatePedido: async (payload) => {
							return await runAction(() => apiFetch("/api/pedidos", {
								method: "POST",
								body: JSON.stringify(payload)
							}), payload.formaPagamento === "DINHEIRO" || payload.status === "NOVO" ? "Pedido enviado para a loja!" : void 0) ?? null;
						},
						onCreateCliente: async (payload) => {
							return await runAction(() => apiFetch("/api/clientes", {
								method: "POST",
								body: JSON.stringify(payload)
							}), "Cadastro salvo!");
						},
						onUpdateCliente: async (id, payload) => {
							return await runAction(() => apiFetch(`/api/clientes/${id}`, {
								method: "PATCH",
								body: JSON.stringify(payload)
							}), "Cadastro atualizado!");
						},
						onVerifyEmailCode: handleVerifyEntityCode,
						onResendEmailCode: handleResendEntityCode
					}),
					enteredPortal === "ENTREGADOR" && customSession?.portal === "ENTREGADOR" && (!entregadorFaceSessionOk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntregadorFaceGate, {
						userEmail: activeUserEmail,
						entregadores: data.entregadores,
						apiFetch,
						onVerified: (entId) => {
							setVerifiedEntregadorId(entId);
							setEntregadorFaceSessionOk(true);
							refreshSignatureReview();
						},
						onBackHome: isEditMode ? () => {
							handleSignOutAll();
						} : void 0,
						onSignOut: handleSignOutAll
					}) : signatureReviewLoading && !signatureReview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-md mx-auto px-4 py-16 text-center space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-8 h-8 text-[#FF6A00] animate-spin mx-auto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-extrabold text-neutral-800",
							children: "Verificando análise de assinatura..."
						})]
					}) : signatureReview && signatureReview.status !== "APROVADO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignatureReviewGate, {
						review: signatureReview,
						busy: signatureReviewLoading,
						onRefresh: refreshSignatureReview,
						onResubmit: async (payload) => {
							const updated = await apiFetch("/api/signature-review/resubmit", {
								method: "POST",
								body: JSON.stringify(payload)
							});
							setSignatureReview(updated);
							notify("ok", "Documentos reenviados! Status atualizado para Em análise.");
						},
						onSignOut: handleSignOutAll,
						customTermsText: editableTerms.entregador
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntregadorApp, {
						data,
						busy: busy || fetching,
						isOnline,
						pendingSyncCount,
						verifiedEntregadorId: verifiedEntregadorId ?? (customSession?.portal === "ENTREGADOR" ? customSession.targetId : null),
						simulatingGpsForId,
						gpsWarningMessage,
						apiFetch,
						menuSignal: menuSignal && (menuSignal.type === "PERFIL" || menuSignal.type === "PEDIDOS" || menuSignal.type === "ENDERECO" || menuSignal.type === "MEU_VEICULO") ? {
							type: menuSignal.type,
							tick: menuSignal.tick
						} : null,
						onNotify: notify,
						onToggleSimulatingGps: (id) => setSimulatingGpsForId((curr) => curr === id ? null : id),
						onToggleGps: handleToggleGps,
						onRefresh: refreshAll,
						onCreateEntregador: async (payload) => {
							return await runAction(() => apiFetch("/api/entregadores", {
								method: "POST",
								body: JSON.stringify({
									...payload,
									selfRegister: true,
									deviceId: getDeviceId()
								})
							}), "Cadastro com selfie confirmado!");
						},
						onRequestSecurityChange: async (entregadorId, campo, novoValor) => {
							return await apiFetch(`/api/entregadores/${entregadorId}/security/request-change`, {
								method: "POST",
								body: JSON.stringify({
									campo,
									novoValor
								})
							});
						},
						onConfirmSecurityChange: async (entregadorId, campo, code) => {
							const updated = await runAction(() => apiFetch(`/api/entregadores/${entregadorId}/security/confirm-change`, {
								method: "POST",
								body: JSON.stringify({
									campo,
									code
								})
							}), campo === "CPF" ? "CPF atualizado!" : "Foto do rosto atualizada!");
							return Boolean(updated);
						},
						onAcceptOrder: async (pedidoId, entregadorId) => {
							const acceptedMessage = `Você aceitou! Vá até a loja buscar o pedido #${pedidoId}`;
							const triggerOfflinePackagePrefetch = (pedidoObj) => {
								const snapshot = latestDataRef.current;
								const resolvedPedido = pedidoObj ?? snapshot?.pedidos.find((p) => p.id === pedidoId);
								if (!resolvedPedido) return;
								const resolvedLoja = snapshot?.lojas.find((l) => l.id === resolvedPedido.lojaId);
								const driverRec = snapshot?.entregadores.find((e) => e.id === entregadorId);
								prefetchDeliveryOfflinePackage({
									pedido: resolvedPedido,
									loja: resolvedLoja,
									entregadorId,
									driverCoords: lastLocalGpsRef.current ?? (driverRec?.lat != null && driverRec?.lng != null ? {
										lat: driverRec.lat,
										lng: driverRec.lng
									} : null)
								});
							};
							if (typeof navigator !== "undefined" && navigator.onLine === false) {
								applyOfflineMutation({
									type: "ACCEPT_ORDER",
									pedidoId,
									entregadorId
								});
								triggerOfflinePackagePrefetch();
								notify("ok", acceptedMessage);
								return;
							}
							setBusy(true);
							try {
								const updated = await apiFetch(`/api/pedidos/${pedidoId}/status`, {
									method: "PATCH",
									body: JSON.stringify({
										status: "EM_ENTREGA",
										entregadorId,
										origem: "ENTREGADOR"
									})
								});
								let totalRunCents = Math.max(0, toCents(updated.valorEntregador));
								let totalRunCount = 1;
								setData((prev) => {
									if (!prev) return prev;
									const nextPedidos = prev.pedidos.map((p) => p.id === updated.id ? {
										...p,
										...updated
									} : p);
									const activeForDriver = nextPedidos.filter((p) => p.entregadorId === entregadorId && p.status === "EM_ENTREGA" && p.tipoEntrega !== "RETIRADA" && p.entregadorOrigem !== "PROPRIO");
									if (activeForDriver.length > 0) {
										totalRunCount = activeForDriver.length;
										totalRunCents = activeForDriver.reduce((sum, p) => sum + Math.max(0, toCents(p.valorEntregador)), 0);
									}
									const nextData = {
										...prev,
										pedidos: nextPedidos,
										entregadores: prev.entregadores.map((e) => e.id === entregadorId ? {
											...e,
											status: "EM_ROTA"
										} : e)
									};
									latestDataRef.current = nextData;
									writePersistentBootstrapCache(nextData);
									return nextData;
								});
								triggerOfflinePackagePrefetch(updated);
								const totalRunLabel = formatBRL(fromCents(totalRunCents));
								notify("ok", totalRunCount > 1 ? `Pedido #${pedidoId} adicionado à rota (${totalRunCount} pedidos)! Mapa e endereço salvos offline. Valor total: ${totalRunLabel}` : `Pedido #${pedidoId} aceito! Mapa e endereço salvos no celular. Valor: ${totalRunLabel}`);
								silentRefresh();
							} catch (err) {
								if (isNetworkUnavailableError(err)) {
									applyOfflineMutation({
										type: "ACCEPT_ORDER",
										pedidoId,
										entregadorId
									});
									triggerOfflinePackagePrefetch();
									notify("ok", acceptedMessage);
								} else notify("err", err instanceof Error ? err.message : "Erro ao aceitar corrida.");
							} finally {
								setBusy(false);
							}
						},
						onDeclineOrder: async (pedidoId, entregadorId) => {
							if (typeof navigator !== "undefined" && navigator.onLine === false) {
								applyOfflineMutation({
									type: "DECLINE_ORDER",
									pedidoId,
									entregadorId
								});
								notify("ok", `Corrida #${pedidoId} recusada offline!`);
								return;
							}
							setBusy(true);
							try {
								await apiFetch(`/api/pedidos/${pedidoId}/recusar`, {
									method: "POST",
									body: JSON.stringify({ entregadorId })
								});
								await refreshAll();
								notify("ok", `Corrida #${pedidoId} recusada e repassada.`);
							} catch (err) {
								if (isNetworkUnavailableError(err)) {
									applyOfflineMutation({
										type: "DECLINE_ORDER",
										pedidoId,
										entregadorId
									});
									notify("ok", `Corrida #${pedidoId} recusada offline!`);
								} else notify("err", err instanceof Error ? err.message : "Erro ao recusar corrida.");
							} finally {
								setBusy(false);
							}
						},
						onTimeoutOrder: async (pedidoId, entregadorId) => {
							if (typeof navigator !== "undefined" && navigator.onLine === false) return;
							try {
								const updated = await apiFetch(`/api/pedidos/${pedidoId}/timeout-aceite`, {
									method: "POST",
									body: JSON.stringify({ entregadorId })
								});
								await silentRefresh();
								notify("err", updated?.proximaTentativaEm ? `Tempo esgotado no Pedido #${pedidoId} — sem outro entregador, volta para você em 1 minuto.` : `Tempo esgotado no Pedido #${pedidoId} — passou para o próximo.`);
							} catch {}
						},
						onConfirmPickup: async (pedidoId, entregadorId) => {
							if (typeof navigator !== "undefined" && navigator.onLine === false) {
								applyOfflineMutation({
									type: "CONFIRM_PICKUP",
									pedidoId,
									entregadorId
								});
								notify("ok", "Retirada salva offline!");
								return;
							}
							setBusy(true);
							try {
								await apiFetch(`/api/pedidos/${pedidoId}/coletado`, {
									method: "POST",
									body: JSON.stringify({ entregadorId })
								});
								await refreshAll();
								notify("ok", `Pedido #${pedidoId} coletado na loja! Boa entrega.`);
							} catch (err) {
								if (isNetworkUnavailableError(err)) {
									applyOfflineMutation({
										type: "CONFIRM_PICKUP",
										pedidoId,
										entregadorId
									});
									notify("ok", "Sinal caiu! Retirada salva no celular.");
								} else notify("err", err instanceof Error ? err.message : "Erro ao confirmar retirada.");
							} finally {
								setBusy(false);
							}
						},
						onDeliverOrder: async (pedidoId, entregadorId, codigoConfirmacao, liveLat, liveLng) => {
							const driverSnapshot = latestDataRef.current?.entregadores.find((e) => e.id === entregadorId);
							const fallbackCoords = typeof liveLat === "number" && typeof liveLng === "number" && Number.isFinite(liveLat) && Number.isFinite(liveLng) ? {
								lat: liveLat,
								lng: liveLng
							} : lastLocalGpsRef.current ?? (driverSnapshot?.lat != null && driverSnapshot?.lng != null ? {
								lat: driverSnapshot.lat,
								lng: driverSnapshot.lng
							} : void 0);
							if (typeof navigator !== "undefined" && navigator.onLine === false) {
								applyOfflineMutation({
									type: "DELIVER_ORDER",
									pedidoId,
									entregadorId,
									codigoConfirmacao,
									lat: fallbackCoords?.lat,
									lng: fallbackCoords?.lng,
									entregueOffline: true,
									entregueOfflineEm: (/* @__PURE__ */ new Date()).toISOString()
								});
								notify("ok", "Entrega concluída offline! Será enviada automaticamente ao voltar a internet.");
								return true;
							}
							setBusy(true);
							try {
								await apiFetch(`/api/pedidos/${pedidoId}/status`, {
									method: "PATCH",
									body: JSON.stringify({
										status: "ENTREGUE",
										entregadorId,
										codigoConfirmacao,
										validarCodigo: true,
										origem: "ENTREGADOR",
										...fallbackCoords ? {
											lat: fallbackCoords.lat,
											lng: fallbackCoords.lng
										} : {}
									})
								});
								removeOfflineDeliveryPackage(pedidoId);
								await refreshAll();
								notify("ok", "Entrega concluída com sucesso!");
								return true;
							} catch (err) {
								if (isNetworkUnavailableError(err)) {
									applyOfflineMutation({
										type: "DELIVER_ORDER",
										pedidoId,
										entregadorId,
										codigoConfirmacao,
										lat: fallbackCoords?.lat,
										lng: fallbackCoords?.lng,
										entregueOffline: true,
										entregueOfflineEm: (/* @__PURE__ */ new Date()).toISOString()
									});
									notify("ok", "Sinal caiu! Entrega concluída e salva no celular.");
									return true;
								}
								notify("err", err instanceof Error ? err.message : "Erro ao confirmar entrega.");
								return false;
							} finally {
								setBusy(false);
							}
						},
						onRequestVehicleHandoff: async (pedidoId, entregadorId, motivo) => {
							await runAction(() => apiFetch(`/api/pedidos/${pedidoId}/solicitar-troca-veiculo`, {
								method: "POST",
								body: JSON.stringify({
									entregadorId,
									motivo
								})
							}), `Solicitação de repasse do Pedido #${pedidoId} enviada ao Suporte!`);
						},
						onArrivedAtCustomer: async (pedidoId, entregadorId, liveLat, liveLng) => {
							const driverSnapshot = latestDataRef.current?.entregadores.find((e) => e.id === entregadorId);
							const resolvedCoords = typeof liveLat === "number" && typeof liveLng === "number" && Number.isFinite(liveLat) && Number.isFinite(liveLng) ? {
								lat: liveLat,
								lng: liveLng
							} : lastLocalGpsRef.current ?? (driverSnapshot?.lat != null && driverSnapshot?.lng != null ? {
								lat: driverSnapshot.lat,
								lng: driverSnapshot.lng
							} : void 0);
							if (typeof navigator !== "undefined" && navigator.onLine === false) {
								applyOfflineMutation({
									type: "ARRIVED_CUSTOMER",
									pedidoId,
									entregadorId,
									...resolvedCoords ? {
										lat: resolvedCoords.lat,
										lng: resolvedCoords.lng
									} : {}
								});
								notify("ok", "Chegada registrada offline! Cronômetro iniciado.");
								return;
							}
							setBusy(true);
							try {
								await apiFetch(`/api/pedidos/${pedidoId}/chegou-cliente`, {
									method: "POST",
									body: JSON.stringify({
										entregadorId,
										...resolvedCoords ? {
											lat: resolvedCoords.lat,
											lng: resolvedCoords.lng
										} : {}
									})
								});
								await refreshAll();
								notify("ok", "Chegada registrada! Aguarde 15 min para entregar ou devolver.");
							} catch (err) {
								if (isNetworkUnavailableError(err)) {
									applyOfflineMutation({
										type: "ARRIVED_CUSTOMER",
										pedidoId,
										entregadorId,
										...resolvedCoords ? {
											lat: resolvedCoords.lat,
											lng: resolvedCoords.lng
										} : {}
									});
									notify("ok", "Chegada registrada no celular.");
								} else notify("err", err instanceof Error ? err.message : "Erro ao registrar chegada.");
							} finally {
								setBusy(false);
							}
						},
						onInitiateReturn: async (pedidoId, entregadorId) => {
							await runAction(() => apiFetch(`/api/pedidos/${pedidoId}/iniciar-devolucao`, {
								method: "POST",
								body: JSON.stringify({ entregadorId })
							}), `Devolução do Pedido #${pedidoId} iniciada! Peça o código da loja ao chegar lá.`);
						},
						onVerifyEmailCode: handleVerifyEntityCode,
						onResendEmailCode: handleResendEntityCode,
						onOpenSupport: (nome) => setSupportModal({
							open: true,
							origem: "ENTREGADOR",
							nome
						})
					}) }))
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupportModal, {
				open: supportModal.open,
				onClose: () => setSupportModal((s) => ({
					...s,
					open: false
				})),
				origem: supportModal.origem,
				defaultNome: supportModal.nome,
				userContext: (() => {
					const allLojas = data?.lojas ?? [];
					const allPedidos = data?.pedidos ?? [];
					const lojaNameById = new Map(allLojas.map((l) => [l.id, l.nome]));
					if (supportModal.origem === "ENTREGADOR") {
						const drv = data?.entregadores.find((e) => e.id === customSession?.targetId) ?? data?.entregadores.find((e) => e.nome.trim().toLowerCase() === supportModal.nome.trim().toLowerCase());
						const drvPedidos = drv ? allPedidos.filter((p) => p.entregadorId === drv.id).sort((a, b) => b.id - a.id).slice(0, 5) : [];
						return {
							origem: "ENTREGADOR",
							nome: drv?.nome || supportModal.nome || "Entregador BTMFood",
							saldoReceber: drv?.saldoReceber,
							statusConta: drv?.status,
							veiculo: drv?.tipoVeiculo,
							pedidosRecentes: drvPedidos.map((p) => ({
								id: p.id,
								status: p.status,
								lojaNome: lojaNameById.get(p.lojaId),
								valorEntregador: p.valorEntregador,
								formaPagamento: p.formaPagamento,
								tipoEntrega: p.tipoEntrega,
								createdAt: p.createdAt
							}))
						};
					}
					if (supportModal.origem === "LOJA") {
						const store = allLojas.find((l) => l.id === customSession?.targetId) ?? allLojas.find((l) => l.nome.trim().toLowerCase() === supportModal.nome.trim().toLowerCase());
						const storePedidos = store ? allPedidos.filter((p) => p.lojaId === store.id).sort((a, b) => b.id - a.id).slice(0, 5) : [];
						return {
							origem: "LOJA",
							nome: store?.nome || supportModal.nome || "Loja BTMFood",
							lojaNome: store?.nome,
							lojaAberta: store?.ativa,
							saldoReceber: store?.saldoReceber,
							pedidosRecentes: storePedidos.map((p) => ({
								id: p.id,
								status: p.status,
								lojaNome: store?.nome,
								valorTotal: p.valorTotal,
								formaPagamento: p.formaPagamento,
								tipoEntrega: p.tipoEntrega,
								createdAt: p.createdAt
							}))
						};
					}
					const cli = data?.clientes.find((c) => c.id === customSession?.targetId) ?? data?.clientes.find((c) => c.nome.trim().toLowerCase() === supportModal.nome.trim().toLowerCase());
					const cliPedidos = cli ? allPedidos.filter((p) => p.clienteId === cli.id).sort((a, b) => b.id - a.id).slice(0, 5) : [];
					return {
						origem: "CLIENTE",
						nome: cli?.nome || supportModal.nome || "Cliente BTMFood",
						saldoCarteira: cli?.saldoCreditos,
						pedidosRecentes: cliPedidos.map((p) => ({
							id: p.id,
							status: p.status,
							lojaNome: lojaNameById.get(p.lojaId),
							valorTotal: p.valorTotal,
							formaPagamento: p.formaPagamento,
							tipoEntrega: p.tipoEntrega,
							createdAt: p.createdAt
						}))
					};
				})(),
				myTickets: (data?.chamadosSuporte ?? []).filter((t) => {
					if (t.origem !== supportModal.origem) return false;
					const targetName = supportModal.nome.trim().toLowerCase();
					if (!targetName) return false;
					return t.remetenteNome.trim().toLowerCase() === targetName;
				}),
				onSubmit: async (payload) => {
					await runAction(() => apiFetch("/api/suporte", {
						method: "POST",
						body: JSON.stringify(payload)
					}), payload.status === "RESOLVIDO" ? "Atendimento concluído pelo Robô BTMFood!" : "Chamado organizado e enviado à equipe do BTMFood!");
				}
			}),
			enteredPortal === "ADM" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmSupportMessagesModal, {
				open: admSupportModalOpen,
				chamados: data?.chamadosSuporte ?? [],
				busy: busy || fetching,
				onClose: () => setAdmSupportModalOpen(false),
				onReply: async (id, status, respostaAdm) => {
					await runAction(() => apiFetch(`/api/suporte/${id}`, {
						method: "PATCH",
						body: JSON.stringify({
							status,
							respostaAdm
						})
					}), status === "RESOLVIDO" ? "Resposta enviada e chamado resolvido!" : "Resposta enviada ao remetente!");
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChangePasswordModal, {
				open: changePasswordOpen,
				portal: enteredPortal,
				targetId: customSession?.targetId ?? null,
				email: activeUserEmail,
				apiFetch,
				onClose: () => setChangePasswordOpen(false),
				onSubmit: async (payload) => {
					await apiFetch("/api/auth/change-password", {
						method: "POST",
						body: JSON.stringify(payload)
					});
					notify("ok", "Senha alterada com sucesso!");
					return true;
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeedbackModal, {
				open: feedbackModalOpen,
				portal: enteredPortal === "LOJA" || enteredPortal === "ENTREGADOR" ? enteredPortal : "CLIENTE",
				defaultNome: activeUserName || "Usuário BTMFood",
				onClose: () => setFeedbackModalOpen(false),
				onSubmit: async (payload) => {
					await runAction(() => apiFetch("/api/feedbacks", {
						method: "POST",
						body: JSON.stringify(payload)
					}), "Obrigado pelo seu feedback!");
					return true;
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FakeGpsModal, {
				open: fakeGpsModalOpen,
				onAcknowledge: () => setFakeGpsModalOpen(false)
			})
		]
	});
};
var AppErrorBoundary = class extends import_react.Component {
	constructor(props) {
		super(props);
		this.state = {
			hasError: false,
			message: ""
		};
	}
	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			message: error?.message || "Erro inesperado."
		};
	}
	componentDidCatch(error, info) {
		console.error("BTMFood UI recovery:", error, info);
	}
	render() {
		if (this.state.hasError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-screen bg-[#FFF6EE] flex items-center justify-center p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-md w-full bg-white border-2 border-[#FFD6BA] rounded-3xl p-6 text-center space-y-4 shadow-lg",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-extrabold text-[#FF6A00]",
						children: "BTMFood · Reconectando"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-neutral-600",
						children: "Ocorreu uma falha ao exibir a tela. Detalhe do erro abaixo:"
					}),
					this.state.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-3 rounded-xl bg-red-50 border border-red-300 text-xs font-bold text-red-700 text-left break-words",
						children: this.state.message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								this.setState({
									hasError: false,
									message: ""
								});
							},
							className: "h-11 px-5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-extrabold",
							children: "Tentar Entrar Mesmo Assim"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								this.setState({
									hasError: false,
									message: ""
								});
								window.location.reload();
							},
							className: "h-11 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold",
							children: "Recarregar BTMFood"
						})]
					})
				]
			})
		});
		return this.props.children;
	}
};
function App() {
	if (isNativeGoogleAuthBridgePage()) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppErrorBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeGoogleAuthBridge, {}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MainAppShell, {});
}
function MainAppShell() {
	const [quotaExceeded, setQuotaExceeded] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const handler = () => setQuotaExceeded(true);
		window.addEventListener("gmp-quota-exceeded", handler);
		return () => window.removeEventListener("gmp-quota-exceeded", handler);
	}, []);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const root = document.documentElement;
		const vv = window.visualViewport;
		let baselineHeight = window.innerHeight;
		const syncKeyboardOffset = () => {
			if (!vv) {
				root.style.setProperty("--app-keyboard-offset", "0px");
				return;
			}
			if (vv.height > baselineHeight) baselineHeight = vv.height;
			const layoutDiff = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
			const baselineDiff = Math.max(0, baselineHeight - vv.height);
			const rawOffset = Math.max(layoutDiff, baselineDiff > 120 ? baselineDiff : 0);
			const offset = rawOffset > 90 ? Math.min(rawOffset, 420) : 0;
			root.style.setProperty("--app-keyboard-offset", `${Math.round(offset)}px`);
		};
		const handleFocusIn = (ev) => {
			const target = ev.target;
			if (!target) return;
			const tag = target.tagName;
			if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") return;
			window.setTimeout(() => {
				syncKeyboardOffset();
				try {
					target.scrollIntoView({
						behavior: "smooth",
						block: "center"
					});
				} catch {}
			}, 280);
		};
		const handleFocusOut = () => {
			window.setTimeout(syncKeyboardOffset, 180);
		};
		syncKeyboardOffset();
		vv?.addEventListener("resize", syncKeyboardOffset);
		vv?.addEventListener("scroll", syncKeyboardOffset);
		window.addEventListener("orientationchange", syncKeyboardOffset);
		document.addEventListener("focusin", handleFocusIn, true);
		document.addEventListener("focusout", handleFocusOut, true);
		return () => {
			vv?.removeEventListener("resize", syncKeyboardOffset);
			vv?.removeEventListener("scroll", syncKeyboardOffset);
			window.removeEventListener("orientationchange", syncKeyboardOffset);
			document.removeEventListener("focusin", handleFocusIn, true);
			document.removeEventListener("focusout", handleFocusOut, true);
			root.style.setProperty("--app-keyboard-offset", "0px");
		};
	}, []);
	const googleMapsApiKey = "AIzaSyD6wfmJfkeXSCAC8wPtoEO13Nnz-zS8xDc".trim();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppErrorBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(APIProvider, {
		apiKey: googleMapsApiKey,
		language: "pt-BR",
		region: "BR",
		libraries: ["marker", "routes"],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [quotaExceeded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2 text-xs text-center sticky top-0 z-50 shadow-sm flex items-center justify-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "O serviço de mapas online está temporariamente sobrecarregado. As entregas e pedidos continuam funcionando normalmente." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setQuotaExceeded(false),
				className: "px-2 py-0.5 rounded-md bg-amber-200/70 hover:bg-amber-200 text-amber-950 font-bold text-[11px] shrink-0 cursor-pointer",
				children: "Fechar"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-screen bg-[#FFF6EE] flex flex-col items-center justify-center p-6 text-center select-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full border-4 border-[#FFD6BA] border-t-[#FF6A00] animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-xs font-bold text-[#FF6A00]",
					children: "Abrindo BTM Food..."
				})]
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BtmfoodWorkspace, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineIndicator, {})] })] })
	}) });
}
// src/lib/app-lockdown.ts
function isEditableElement(target) {
	if (!(target instanceof Element)) return false;
	const tag = target.tagName;
	if (tag === "INPUT" || tag === "TEXTAREA") return true;
	if (target.isContentEditable) return true;
	return Boolean(target.closest("input, textarea, [contenteditable=\"true\"]"));
}
function containsProtectedAppUrl(text) {
	const lower = text.toLowerCase();
	if (!lower) return false;
	const host = typeof window !== "undefined" ? window.location.hostname.toLowerCase() : "";
	if (host && host !== "localhost" && host !== "127.0.0.1" && lower.includes(host)) return true;
	return lower.includes("btm-food.ai.studio") || lower.includes(".ai.studio") || lower.includes("ais-pre-") || lower.includes("ais-dev-") || lower.includes(".run.app") || lower.includes(".github.io") || lower.includes(".web.app") || lower.includes(".firebaseapp.com");
}
/**
* Protege o aplicativo publicado / PWA / Play Store TWA contra vazamento da URL original:
* - Desativa o menu de compartilhar nativo do navegador (navigator.share / canShare)
* - Bloqueia abrir abas/navegador externo (window.open e links target="_blank")
* - Bloqueia menu de contexto / toque longo para copiar ou compartilhar link
* - Impede copiar a URL do aplicativo via seleção ou clipboard (preservando códigos PIX/cartão)
*/
function installAppLinkLockdown() {
	if (typeof window === "undefined" || typeof document === "undefined") return;
	const isEdit = isAiStudioEditMode();
	try {
		Object.defineProperty(navigator, "share", {
			configurable: true,
			value: void 0
		});
		Object.defineProperty(navigator, "canShare", {
			configurable: true,
			value: () => false
		});
	} catch {}
	try {
		window.open = ((url) => {
			if (url) try {
				const parsed = new URL(String(url), window.location.origin);
				if (parsed.origin === window.location.origin) {
					const inAppPath = `${parsed.pathname}${parsed.search}${parsed.hash}`;
					window.history.replaceState({}, "", inAppPath);
					window.dispatchEvent(new PopStateEvent("popstate"));
				}
			} catch {}
			return null;
		});
	} catch {}
	document.addEventListener("click", (ev) => {
		const target = ev.target instanceof Element ? ev.target.closest("a[href]") : null;
		if (!target) return;
		const anchor = target;
		const href = (anchor.getAttribute("href") || "").trim();
		if (!href || href.startsWith("#")) return;
		if (anchor.hasAttribute("download") && (href.startsWith("blob:") || href.startsWith("data:"))) return;
		anchor.removeAttribute("target");
		try {
			const parsed = new URL(href, window.location.origin);
			if (parsed.origin === window.location.origin) {
				ev.preventDefault();
				const inAppPath = `${parsed.pathname}${parsed.search}${parsed.hash}`;
				window.history.replaceState({}, "", inAppPath);
				window.dispatchEvent(new PopStateEvent("popstate"));
				return;
			}
			ev.preventDefault();
		} catch {
			ev.preventDefault();
		}
	}, true);
	document.addEventListener("contextmenu", (ev) => {
		if (isEditableElement(ev.target)) return;
		ev.preventDefault();
	}, true);
	document.addEventListener("dragstart", (ev) => {
		if (ev.target instanceof Element && ev.target.closest("a, img")) ev.preventDefault();
	}, true);
	document.addEventListener("copy", (ev) => {
		if (isEdit) return;
		if (containsProtectedAppUrl(window.getSelection?.()?.toString() || "")) ev.preventDefault();
	}, true);
	if (!isEdit && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
		const origWriteText = navigator.clipboard.writeText.bind(navigator.clipboard);
		try {
			navigator.clipboard.writeText = (text) => {
				if (containsProtectedAppUrl(text)) return Promise.resolve();
				return origWriteText(text);
			};
		} catch {}
	}
}
var sharedInstalled = false;
var listenerInitialized = false;
var subscribers = /* @__PURE__ */ new Set();
function detectStandaloneMode() {
	if (typeof window === "undefined") return false;
	return window.matchMedia("(display-mode: standalone)").matches || window.matchMedia("(display-mode: fullscreen)").matches || window.navigator.standalone === true;
}
function notifySubscribers() {
	subscribers.forEach((fn) => fn());
}
/**
* Captura o evento `beforeinstallprompt` imediatamente na inicialização do app
* para que nenhum componente perca o prompt ao trocar de tela.
*/
function initPWAInstallListener() {
	if (typeof window === "undefined" || listenerInitialized) return;
	listenerInitialized = true;
	sharedInstalled = detectStandaloneMode();
	window.addEventListener("beforeinstallprompt", (e) => {
		e.preventDefault();
		notifySubscribers();
	});
	window.addEventListener("appinstalled", () => {
		sharedInstalled = true;
		notifySubscribers();
	});
	const standaloneMedia = window.matchMedia("(display-mode: standalone)");
	const onDisplayModeChange = () => {
		sharedInstalled = detectStandaloneMode();
		if (sharedInstalled);
		notifySubscribers();
	};
	if (typeof standaloneMedia.addEventListener === "function") standaloneMedia.addEventListener("change", onDisplayModeChange);
}
// src/main.tsx
installAppLinkLockdown();
initPWAInstallListener();
window.gm_authFailure = () => {
	window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
};
var origConsoleError = console.error;
console.error = (...args) => {
	origConsoleError.apply(console, args);
	const msg = args.map((a) => String(a)).join(" ");
	if (msg.includes("OverQuotaMapError") || msg.includes("QuotaExceededError")) window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
};
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}));
var initServiceWorkerAndCache = () => {
	if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
	warmNonSensitiveLocalMediaCache();
};
if (typeof window !== "undefined") {
	if (document.readyState === "complete") initServiceWorkerAndCache();
	else window.addEventListener("load", initServiceWorkerAndCache, { once: true });
}
export { canDriverSeeCustomerName as $, compressCarouselImageFile as A, dish_torta_capixaba_1796686875542_default as B, getQuickTopicsForOrigin as C, CAROUSEL_ADS_CONFIG_KEY as D, BUILTIN_CAROUSEL_IMAGES as E, dish_coxinha_brasileira_1796949513791_default as F, prefetchDeliveryOfflinePackage as G, writePersistentBootstrapCache as H, dish_bebidas_geladas_1796949512176_default as I, getCachedStoreRouteDistance as J, fetchFreshClienteSaldoFromFirestore as K, dish_comida_japonesa_1796686877205_default as L, saveCarouselAdsCache as M, toFoodCarouselSlides as N, CAROUSEL_IMG_KEY_PREFIX as O, dish_churrasquinho_espetinho_1796949514421_default as P, DRIVER_HIDDEN_CUSTOMER_LABEL as Q, dish_acai_bowl_1796686875791_default as R, buildOrganizedTicketPayload as S, ClientFoodCarousel as T, OFFLINE_PACKAGE_UPDATED_EVENT as U, dish_moqueca_capixaba_1796686872120_default as V, getOfflineDeliveryPackage as W, isAiStudioEditMode as X, isValidRouteCoord as Y, DELIVERY_PIN_ERROR_MSG as Z, WeatherResponsibilityWarningBox as _, unlockLojaBellAudio as a, subscribeOnlineDriversFirestore as at, SUPPORT_CATEGORY_LABELS as b, disableClientPushNotifications as c, checkRegisteredAccountForPasswordReset as ct, getPushPermissionState as d, WebPlugin as dt, extractPedidoPinHash as et, isLocalPushEnabled as f, registerPlugin as ft, OrderClimaProofCard as g, geocodeBrazilianAddressClient as h, stopLojaOrderBellAlert as i, subscribeDriverGpsFirestore as it, resolveCarouselAdsFromConfigs as j, DEFAULT_CAROUSEL_ADS as k, enableClientPushNotifications as l, Capacitor as lt, CepAddressInput as m, playLojaRestaurantBellTest as n, verifyDeliveryPinHash as nt, downloadTermsPdf as o, ACCOUNT_NOT_FOUND_FOR_RESET_MSG as ot, AddressPinMap as p, fetchStoreRouteDistances as q, requestLojaNotificationPermission as r, validateStoreLogoImage as rt, readValidatedUploadFile as s, PASSWORD_RESET_LINK_SENT_MSG as st, getLojaNotificationPermission as t, normalizeDeliveryPin4 as tt, fetchServerPushPreference as u, CapacitorException as ut, BirthDateAgeFields as v, parseSupportTicketMeta as w, SUPPORT_PRIORITY_LABELS as x, PasswordInput as y, dish_pizza_artesanal_1796686874431_default as z };
