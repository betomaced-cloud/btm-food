const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-firebase-mI4_row8.js","assets/rolldown-runtime-BtDSRbSq.js"])))=>i.map(i=>d[i]);
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
import { D as browserSessionPersistence, E as browserPopupRedirectResolver, F as indexedDBLocalPersistence, I as initializeAuth, M as getAuth, P as inMemoryPersistence, T as browserLocalPersistence, X as initializeApp, Y as getApps, _ as doc, a as getDocFromServer, b as initializeFirestore, c as memoryLocalCache, v as enableNetwork, y as getFirestore } from "./vendor-firebase-mI4_row8.js";
var firebase_applet_config_default = {
	projectId: "btm21-a163c",
	appId: "1:1082445863077:web:424942ccca63c9bb0b176c",
	apiKey: "AIzaSyB16juZcN8t-WHM29op4m4IXOsFQ3_mhzw",
	authDomain: "btm21-a163c.firebaseapp.com",
	firestoreDatabaseId: "(default)",
	storageBucket: "btm21-a163c.firebasestorage.app",
	messagingSenderId: "1082445863077",
	measurementId: "G-E7K8ZZ6V81",
	oAuthClientId: "1082445603077-o7ltl8b29iac1gdodsfccfufcupprdqc.apps.googleusercontent.com",
	recaptchaSiteKey: ""
};
// src/lib/firebase.ts
if (typeof window !== "undefined" && typeof window.fetch === "function") try {
	const boundFetch = window.fetch.bind(window);
	const desc = Object.getOwnPropertyDescriptor(window, "fetch");
	if (!desc || desc.writable) window.fetch = boundFetch;
} catch {}
function resolveFirebaseApiKey() {
	const runtimeKey = typeof window !== "undefined" && typeof window.__BTM_FIREBASE_API_KEY__ === "string" ? window.__BTM_FIREBASE_API_KEY__.trim() : "";
	if (runtimeKey) return runtimeKey;
	return "AIzaSyB16juZcN8t-WHM29op4m4IXOsFQ3_mhzw".trim();
}
var resolvedFirebaseConfig = {
	...firebase_applet_config_default,
	apiKey: resolveFirebaseApiKey()
};
var FIREBASE_PROJECT_ID = (resolvedFirebaseConfig.projectId || "").trim();
var FIREBASE_DATABASE_ID = (resolvedFirebaseConfig.firestoreDatabaseId || "(default)").trim();
var FIREBASE_API_KEY = (resolvedFirebaseConfig.apiKey || "").trim();
var app = getApps().length ? getApps()[0] : initializeApp(resolvedFirebaseConfig);
function createResilientFirestore() {
	const databaseId = resolvedFirebaseConfig.firestoreDatabaseId || "(default)";
	if (typeof window === "undefined") return getFirestore(app, databaseId);
	try {
		return initializeFirestore(app, {
			experimentalForceLongPolling: true,
			experimentalLongPollingOptions: { timeoutSeconds: 15 },
			localCache: memoryLocalCache()
		}, databaseId);
	} catch {
		return getFirestore(app, databaseId);
	}
}
var db = createResilientFirestore();
if (typeof window !== "undefined") window.addEventListener("online", () => {
	enableNetwork(db).catch(() => {});
});
function createSafeFirebaseAuth() {
	if (typeof window === "undefined") return getAuth(app);
	try {
		return initializeAuth(app, {
			persistence: [
				indexedDBLocalPersistence,
				browserLocalPersistence,
				browserSessionPersistence,
				inMemoryPersistence
			],
			popupRedirectResolver: browserPopupRedirectResolver
		});
	} catch {
		return getAuth(app);
	}
}
var auth = createSafeFirebaseAuth();
auth.languageCode = "pt-BR";
var OperationType = /* @__PURE__ */ function(OperationType) {
	OperationType["CREATE"] = "create";
	OperationType["UPDATE"] = "update";
	OperationType["DELETE"] = "delete";
	OperationType["LIST"] = "list";
	OperationType["GET"] = "get";
	OperationType["WRITE"] = "write";
	return OperationType;
}({});
function buildFirestoreErrorInfo(error, operationType, path) {
	return {
		error: error instanceof Error ? error.message : String(error),
		authInfo: {
			userId: auth.currentUser?.uid ?? null,
			email: auth.currentUser?.email ?? null,
			emailVerified: auth.currentUser?.emailVerified ?? null,
			isAnonymous: auth.currentUser?.isAnonymous ?? null,
			tenantId: auth.currentUser?.tenantId ?? null,
			providerInfo: auth.currentUser?.providerData?.map((provider) => ({
				providerId: provider.providerId,
				email: provider.email
			})) || []
		},
		operationType,
		path
	};
}
function handleFirestoreError(error, operationType, path) {
	const errInfo = buildFirestoreErrorInfo(error, operationType, path);
	console.error("Firestore Error: ", JSON.stringify(errInfo));
	throw new Error(JSON.stringify(errInfo));
}
async function probeFirestoreRestReachability() {
	if (typeof window === "undefined" || typeof fetch !== "function") return "reachable";
	const projectId = (resolvedFirebaseConfig.projectId || "").trim();
	const databaseId = (resolvedFirebaseConfig.firestoreDatabaseId || "(default)").trim();
	const apiKey = (resolvedFirebaseConfig.apiKey || "").trim();
	if (!projectId || !apiKey) return "misconfigured";
	const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
	const timer = window.setTimeout(() => controller?.abort(), 5e3);
	try {
		const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/${encodeURIComponent(databaseId)}/documents/test/connection?key=${encodeURIComponent(apiKey)}`;
		const res = await fetch(url, {
			method: "GET",
			cache: "no-store",
			signal: controller?.signal
		});
		if (res.status === 400) return "misconfigured";
		if (res.status === 404) {
			const bodyText = await res.text().catch(() => "");
			if (bodyText.includes("database") && bodyText.includes("does not exist")) return "misconfigured";
		}
		return "reachable";
	} catch {
		return "network-unreachable";
	} finally {
		window.clearTimeout(timer);
	}
}
async function testConnection() {
	if (typeof window === "undefined") return;
	if (typeof navigator !== "undefined" && navigator.onLine === false) return;
	const probe = await probeFirestoreRestReachability();
	if (probe === "misconfigured") {
		console.error("Please check your Firebase configuration.");
		return;
	}
	if (probe === "network-unreachable") return;
	try {
		await getDocFromServer(doc(db, "test", "connection"));
	} catch (error) {
		if (error instanceof Error && error.message.includes("the client is offline")) {
			console.warn("Firestore WebChannel demorou para responder na verificação inicial; reconectando automaticamente.");
			enableNetwork(db).catch(() => {});
		}
	}
}
if (typeof window !== "undefined") {
	const scheduleConnectionTest = () => {
		window.setTimeout(() => {
			testConnection();
		}, 1200);
	};
	if (document.readyState === "complete") scheduleConnectionTest();
	else window.addEventListener("load", scheduleConnectionTest, { once: true });
}
var cachedMessagingPromise = null;
function getFirebaseMessagingSafe() {
	if (typeof window === "undefined") return Promise.resolve(null);
	if (!cachedMessagingPromise) cachedMessagingPromise = (async () => {
		try {
			const mod = await __vitePreload(() => import("./vendor-firebase-mI4_row8.js").then((n) => n.t), __vite__mapDeps([0,1]));
			if (!await mod.isSupported()) return null;
			return mod.getMessaging(app);
		} catch {
			return null;
		}
	})();
	return cachedMessagingPromise;
}
// src/lib/maintenance-regions.ts
var DEFAULT_CITY_MAINTENANCE_MESSAGE = "Estamos em manutenção na sua cidade e voltamos já já. Obrigado pela paciência!";
var DEFAULT_STATE_MAINTENANCE_MESSAGE = "Estamos em manutenção no seu estado e voltamos já já. Obrigado pela paciência!";
var DEFAULT_GLOBAL_MAINTENANCE_MESSAGE = "Estamos em manutenção no momento e voltamos já já. Obrigado pela paciência!";
var EMPTY_MAINTENANCE_CONFIG = {
	maintenanceMode: false,
	maintenanceMessage: "",
	maintenanceStates: {},
	maintenanceCities: {}
};
var BR_STATE_NAMES = {
	AC: "Acre",
	AL: "Alagoas",
	AP: "Amapá",
	AM: "Amazonas",
	BA: "Bahia",
	CE: "Ceará",
	DF: "Distrito Federal",
	ES: "Espírito Santo",
	GO: "Goiás",
	MA: "Maranhão",
	MT: "Mato Grosso",
	MS: "Mato Grosso do Sul",
	MG: "Minas Gerais",
	PA: "Pará",
	PB: "Paraíba",
	PR: "Paraná",
	PE: "Pernambuco",
	PI: "Piauí",
	RJ: "Rio de Janeiro",
	RN: "Rio Grande do Norte",
	RS: "Rio Grande do Sul",
	RO: "Rondônia",
	RR: "Roraima",
	SC: "Santa Catarina",
	SP: "São Paulo",
	SE: "Sergipe",
	TO: "Tocantins"
};
var STATE_NAME_TO_CODE = Object.entries(BR_STATE_NAMES).reduce((acc, [code, name]) => {
	acc[normalizePlainText(name)] = code;
	acc[code.toLowerCase()] = code;
	return acc;
}, {});
var KNOWN_CITY_TO_STATE = {
	alegre: "ES",
	ibitirama: "ES",
	guacui: "ES",
	"jeronimo monteiro": "ES",
	"cachoeiro de itapemirim": "ES",
	cachoeiro: "ES",
	"muniz freire": "ES",
	iuna: "ES",
	irupi: "ES",
	ibatiba: "ES",
	"conceicao do castelo": "ES",
	brejetuba: "ES",
	"dores do rio preto": "ES",
	"divino de sao lourenco": "ES",
	castelo: "ES",
	"sao jose do calcado": "ES",
	"bom jesus do norte": "ES",
	"mimoso do sul": "ES",
	apiaca: "ES",
	"vargem alta": "ES",
	"venda nova do imigrante": "ES",
	vitoria: "ES",
	"vila velha": "ES",
	serra: "ES",
	cariacica: "ES",
	guarapari: "ES",
	marataizes: "ES",
	"espera feliz": "MG",
	carangola: "MG",
	lajinha: "MG",
	manhuacu: "MG",
	"alto caparao": "MG",
	caparao: "MG",
	"belo horizonte": "MG",
	"rio de janeiro": "RJ",
	"sao paulo": "SP"
};
var TERMINAL_ORDER_STATUSES = /* @__PURE__ */ new Set([
	"ENTREGUE",
	"CANCELADO",
	"DEVOLVIDO",
	"NAO_DEVOLVIDO"
]);
function isOrderInProgressStatus(status) {
	const s = String(status ?? "").trim().toUpperCase();
	if (!s) return false;
	return !TERMINAL_ORDER_STATUSES.has(s);
}
function normalizePlainText(raw) {
	return String(raw ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
}
function normalizeStateCode(raw) {
	const cleaned = String(raw ?? "").trim();
	if (!cleaned) return "";
	const upper2 = cleaned.toUpperCase();
	if (BR_STATE_NAMES[upper2]) return upper2;
	const norm = normalizePlainText(cleaned);
	if (STATE_NAME_TO_CODE[norm]) return STATE_NAME_TO_CODE[norm];
	const suffixMatch = cleaned.match(/(?:^|[\s,\-/])([A-Za-z]{2})\s*$/);
	if (suffixMatch) {
		const candidate = suffixMatch[1].toUpperCase();
		if (BR_STATE_NAMES[candidate]) return candidate;
	}
	return "";
}
function cleanCityDisplayName(raw) {
	const trimmed = String(raw ?? "").trim();
	if (!trimmed) return "";
	return trimmed.replace(/\s*[-–/,]\s*(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)\b\s*$/i, "").replace(/\s+/g, " ").trim();
}
function normalizeCityKey(raw) {
	return normalizePlainText(cleanCityDisplayName(raw));
}
function inferStateForCity(cityName, explicitState, addressText) {
	const fromExplicit = normalizeStateCode(explicitState);
	if (fromExplicit) return fromExplicit;
	const fromCityRaw = normalizeStateCode(cityName);
	if (fromCityRaw) return fromCityRaw;
	const fromAddress = normalizeStateCode(addressText);
	if (fromAddress) return fromAddress;
	const cityNorm = normalizeCityKey(cityName);
	if (cityNorm && KNOWN_CITY_TO_STATE[cityNorm]) return KNOWN_CITY_TO_STATE[cityNorm];
	if (addressText) {
		const addrNorm = normalizePlainText(addressText);
		for (const [knownCity, uf] of Object.entries(KNOWN_CITY_TO_STATE)) if (knownCity.length >= 4 && addrNorm.includes(knownCity)) return uf;
	}
	return "ES";
}
function getStateDisplayName(stateCode) {
	const uf = normalizeStateCode(stateCode) || String(stateCode || "").toUpperCase();
	return BR_STATE_NAMES[uf] || uf;
}
function parseMaintenanceConfigFromDoc(raw) {
	if (!raw || typeof raw !== "object") return {
		maintenanceMode: false,
		maintenanceMessage: "",
		maintenanceStates: {},
		maintenanceCities: {}
	};
	const maintenanceMode = Boolean(raw.maintenanceMode);
	const maintenanceMessage = typeof raw.maintenanceMessage === "string" ? raw.maintenanceMessage.slice(0, 500) : "";
	const maintenanceStates = {};
	if (raw.maintenanceStates && typeof raw.maintenanceStates === "object") for (const [key, value] of Object.entries(raw.maintenanceStates)) {
		const uf = normalizeStateCode(key);
		if (!uf || !value || typeof value !== "object") continue;
		const obj = value;
		maintenanceStates[uf] = {
			active: Boolean(obj.active),
			message: typeof obj.message === "string" ? obj.message.slice(0, 500) : "",
			updatedAt: typeof obj.updatedAt === "string" ? obj.updatedAt : void 0
		};
	}
	const maintenanceCities = {};
	if (raw.maintenanceCities && typeof raw.maintenanceCities === "object") for (const [key, value] of Object.entries(raw.maintenanceCities)) {
		if (!value || typeof value !== "object") continue;
		const obj = value;
		const rawCityName = cleanCityDisplayName(typeof obj.cityName === "string" ? obj.cityName : key.split("::")[1] || key);
		const rawStateCode = normalizeStateCode(typeof obj.stateCode === "string" ? obj.stateCode : key.split("::")[0] || "");
		const cityNorm = normalizeCityKey(rawCityName);
		if (!cityNorm) continue;
		const uf = rawStateCode || inferStateForCity(rawCityName);
		const canonicalKey = `${uf}::${cityNorm}`;
		maintenanceCities[canonicalKey] = {
			active: Boolean(obj.active),
			cityName: rawCityName,
			stateCode: uf,
			message: typeof obj.message === "string" ? obj.message.slice(0, 500) : "",
			updatedAt: typeof obj.updatedAt === "string" ? obj.updatedAt : void 0
		};
	}
	return {
		maintenanceMode,
		maintenanceMessage,
		maintenanceStates,
		maintenanceCities,
		updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : void 0
	};
}
function extractCityAndStateFromLocation(input) {
	let cityName = cleanCityDisplayName(input.city);
	let stateCode = normalizeStateCode(input.state) || normalizeStateCode(input.city);
	const addrText = String(input.addressText ?? "").trim();
	if (!stateCode && addrText) stateCode = normalizeStateCode(addrText);
	if (!cityName && addrText) {
		const addrNorm = normalizePlainText(addrText);
		if (input.knownCities && input.knownCities.length > 0) {
			const sortedKnown = [...input.knownCities].sort((a, b) => b.cityName.length - a.cityName.length);
			for (const known of sortedKnown) {
				const kNorm = normalizeCityKey(known.cityName);
				if (kNorm.length >= 3 && addrNorm.includes(kNorm)) {
					cityName = known.cityName;
					if (!stateCode && known.stateCode) stateCode = normalizeStateCode(known.stateCode);
					break;
				}
			}
		}
		if (!cityName) {
			const knownEntries = Object.entries(KNOWN_CITY_TO_STATE).sort((a, b) => b[0].length - a[0].length);
			for (const [kCity, kUf] of knownEntries) if (kCity.length >= 4 && addrNorm.includes(kCity)) {
				cityName = kCity;
				if (!stateCode) stateCode = kUf;
				break;
			}
		}
		if (!cityName) {
			const parts = addrText.replace(/\s*[-–/,]\s*(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)\b/gi, "").replace(/\b\d{5}-?\d{3}\b/g, "").trim().split(/[-–,]/).map((p) => p.trim()).filter((p) => p.length >= 3 && !/^\d+$/.test(p));
			if (parts.length > 0) cityName = parts[parts.length - 1];
		}
	}
	const cityNorm = normalizeCityKey(cityName);
	if (!stateCode && cityNorm) {
		if (input.knownCities) {
			const match = input.knownCities.find((c) => normalizeCityKey(c.cityName) === cityNorm);
			if (match?.stateCode) stateCode = normalizeStateCode(match.stateCode);
		}
		if (!stateCode && KNOWN_CITY_TO_STATE[cityNorm]) stateCode = KNOWN_CITY_TO_STATE[cityNorm];
	}
	return {
		cityName,
		cityNorm,
		stateCode
	};
}
function buildActiveRegionGroups(lojas, config) {
	const cityMap = /* @__PURE__ */ new Map();
	for (const loja of lojas) {
		const rawCity = cleanCityDisplayName(loja.cidade);
		if (!rawCity) continue;
		const cityNorm = normalizeCityKey(rawCity);
		if (!cityNorm) continue;
		const stateCode = inferStateForCity(loja.cidade, loja.estado, loja.endereco);
		const key = `${stateCode}::${cityNorm}`;
		const existing = cityMap.get(key);
		if (existing) {
			existing.storeCount += 1;
			if (rawCity.length >= existing.cityName.length && /[À-ÿ]/.test(rawCity)) existing.cityName = rawCity;
		} else cityMap.set(key, {
			key,
			cityName: rawCity,
			cityNorm,
			stateCode,
			storeCount: 1
		});
	}
	if (config?.maintenanceCities) for (const entry of Object.values(config.maintenanceCities)) {
		if (!entry.active) continue;
		const cityNorm = normalizeCityKey(entry.cityName);
		if (!cityNorm) continue;
		const stateCode = normalizeStateCode(entry.stateCode) || inferStateForCity(entry.cityName);
		const key = `${stateCode}::${cityNorm}`;
		if (!cityMap.has(key)) cityMap.set(key, {
			key,
			cityName: cleanCityDisplayName(entry.cityName),
			cityNorm,
			stateCode,
			storeCount: 0
		});
	}
	const stateMap = /* @__PURE__ */ new Map();
	for (const city of cityMap.values()) {
		const group = stateMap.get(city.stateCode);
		if (group) {
			group.cities.push(city);
			group.totalStores += city.storeCount;
		} else stateMap.set(city.stateCode, {
			stateCode: city.stateCode,
			stateName: getStateDisplayName(city.stateCode),
			cities: [city],
			totalStores: city.storeCount
		});
	}
	const groups = Array.from(stateMap.values());
	for (const group of groups) group.cities.sort((a, b) => a.cityName.localeCompare(b.cityName, "pt-BR", { sensitivity: "base" }));
	groups.sort((a, b) => a.stateName.localeCompare(b.stateName, "pt-BR", { sensitivity: "base" }));
	return groups;
}
/**
* Resolve se uma localização está em manutenção seguindo a hierarquia:
* - "Todas as cidades" vale para todos
* - Estado em manutenção vale para todas as cidades daquele estado
* - Cidade em manutenção vale para aquela cidade
*
* A mensagem exibida é sempre a mais específica disponível:
* 1) Mensagem da cidade (se configurada)
* 2) Mensagem do estado (se configurada)
* 3) Mensagem geral ("Todas as cidades")
*/
function resolveMaintenanceForLocation(config, input) {
	if (!config) return {
		inMaintenance: false,
		scope: "NONE",
		message: ""
	};
	const configuredKnownCities = [...input.knownCities ?? [], ...Object.values(config.maintenanceCities).map((c) => ({
		cityName: c.cityName,
		stateCode: c.stateCode
	}))];
	const extracted = extractCityAndStateFromLocation({
		city: input.city,
		state: input.state,
		addressText: input.addressText,
		knownCities: configuredKnownCities
	});
	let cityEntry;
	if (extracted.cityNorm) {
		if (extracted.stateCode) cityEntry = config.maintenanceCities[`${extracted.stateCode}::${extracted.cityNorm}`];
		if (!cityEntry) cityEntry = Object.values(config.maintenanceCities).find((entry) => normalizeCityKey(entry.cityName) === extracted.cityNorm);
	}
	const resolvedStateCode = extracted.stateCode || (cityEntry?.stateCode ? normalizeStateCode(cityEntry.stateCode) : "");
	const stateEntry = resolvedStateCode ? config.maintenanceStates[resolvedStateCode] : void 0;
	const cityActive = Boolean(cityEntry?.active);
	const stateActive = Boolean(stateEntry?.active);
	const globalActive = Boolean(config.maintenanceMode);
	if (!cityActive && !stateActive && !globalActive) return {
		inMaintenance: false,
		scope: "NONE",
		message: "",
		cityName: extracted.cityName || void 0,
		stateCode: resolvedStateCode || void 0
	};
	const cityMsg = cityEntry?.active ? cityEntry.message.trim() : "";
	const stateMsg = stateEntry?.active ? stateEntry.message.trim() : "";
	const globalMsg = globalActive ? config.maintenanceMessage.trim() : "";
	return {
		inMaintenance: true,
		scope: cityActive ? "CITY" : stateActive ? "STATE" : "GLOBAL",
		message: cityMsg || stateMsg || globalMsg || (cityActive ? "Estamos em manutenção na sua cidade e voltamos já já. Obrigado pela paciência!" : stateActive ? "Estamos em manutenção no seu estado e voltamos já já. Obrigado pela paciência!" : "Estamos em manutenção no momento e voltamos já já. Obrigado pela paciência!"),
		cityName: cityEntry?.cityName || extracted.cityName || void 0,
		stateCode: resolvedStateCode || void 0
	};
}
export { db as _, buildActiveRegionGroups as a, parseMaintenanceConfigFromDoc as c, FIREBASE_DATABASE_ID as d, FIREBASE_PROJECT_ID as f, buildFirestoreErrorInfo as g, auth as h, EMPTY_MAINTENANCE_CONFIG as i, resolveMaintenanceForLocation as l, app as m, DEFAULT_GLOBAL_MAINTENANCE_MESSAGE as n, isOrderInProgressStatus as o, OperationType as p, DEFAULT_STATE_MAINTENANCE_MESSAGE as r, normalizePlainText as s, DEFAULT_CITY_MAINTENANCE_MESSAGE as t, FIREBASE_API_KEY as u, getFirebaseMessagingSafe as v, handleFirestoreError as y };
