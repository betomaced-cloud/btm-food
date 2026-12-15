const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-firebase-mI4_row8.js","assets/rolldown-runtime-BtDSRbSq.js"])))=>i.map(i=>d[i]);
import { A as fetchSignInMethodsForEmail, D as browserSessionPersistence, E as browserPopupRedirectResolver, F as indexedDBLocalPersistence, I as initializeAuth, M as getAuth, P as inMemoryPersistence, T as browserLocalPersistence, X as initializeApp, Y as getApps, _ as doc, a as getDocFromServer, b as initializeFirestore, c as memoryLocalCache, d as query, g as collection, i as getDoc, m as where, o as getDocs, p as setDoc, s as limit, v as enableNetwork, x as serverTimestamp, y as getFirestore } from "./vendor-firebase-mI4_row8.js";
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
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
async function clearLocalRegisteredAccountsKeepingAdmin(adminEmails) {
	const nextMap = {};
	for (const rawEmail of adminEmails) {
		const clean = normalizeEmail(rawEmail);
		if (!clean || !clean.includes("@")) continue;
		const hash = await hashAccountEmailKey(clean);
		nextMap[hash] = { ADM: true };
	}
	writeLocalRegisteredMap(nextMap);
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
export { getFirebaseMessagingSafe as _, hashAccountEmailKey as a, setSuppressAutoSessionRestore as c, FIREBASE_PROJECT_ID as d, OperationType as f, db as g, buildFirestoreErrorInfo as h, clearLocalRegisteredAccountsKeepingAdmin as i, FIREBASE_API_KEY as l, auth as m, PASSWORD_RESET_LINK_SENT_MSG as n, isAutoSessionRestoreSuppressed as o, app as p, checkRegisteredAccountForPasswordReset as r, recordRegisteredAccountEmail as s, ACCOUNT_NOT_FOUND_FOR_RESET_MSG as t, FIREBASE_DATABASE_ID as u, handleFirestoreError as v };
