const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-firebase-wIoBt0Tk.js","assets/rolldown-runtime-BtDSRbSq.js"])))=>i.map(i=>d[i]);
import { n as __exportAll } from "./rolldown-runtime-BtDSRbSq.js";
import { D as browserLocalPersistence, I as inMemoryPersistence, L as indexedDBLocalPersistence, O as browserPopupRedirectResolver, P as getAuth, Q as initializeApp, R as initializeAuth, S as initializeFirestore, Z as getApps, b as enableNetwork, k as browserSessionPersistence, l as memoryLocalCache, o as getDocFromServer, x as getFirestore, y as doc } from "./vendor-firebase-wIoBt0Tk.js";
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
// src/lib/client-error-utils.ts
/**
* Utilitários puros para traduzir erros técnicos (Firestore/Firebase/rede)
* em mensagens amigáveis em português para o cliente, preservando sempre o erro
* técnico completo no console para diagnóstico.
*/
var FIREBASE_ERROR_CODES = /* @__PURE__ */ new Set([
	"permission-denied",
	"unauthenticated",
	"unavailable",
	"failed-precondition",
	"aborted",
	"resource-exhausted",
	"deadline-exceeded",
	"cancelled",
	"internal",
	"unknown",
	"data-loss",
	"invalid-argument"
]);
function isFirebaseSdkError(error) {
	if (!error || typeof error !== "object") {
		const text = String(error ?? "").toLowerCase();
		return text.includes("missing or insufficient permissions") || text.includes("permission-denied") || text.includes("permission_denied") || text.includes("firebaseerror");
	}
	const errObj = error;
	const name = String(errObj.name ?? "").toLowerCase();
	const code = String(errObj.code ?? "").toLowerCase().replace(/^firestore\//, "");
	const msg = String(errObj.message ?? "").toLowerCase();
	if (name === "firebaseerror" || FIREBASE_ERROR_CODES.has(code)) return true;
	return msg.includes("missing or insufficient permissions") || msg.includes("permission-denied") || msg.includes("permission_denied") || msg.includes("firebaseerror") || msg.includes("failed-precondition");
}
function toFriendlyClientError(error, fallback = "Não foi possível concluir agora. Tente novamente em instantes.", context) {
	const tag = context ? `[BTMFood:${context}]` : "[BTMFood]";
	console.error(tag, error);
	const errObj = error && typeof error === "object" ? error : null;
	const code = String(errObj?.code ?? "").trim().toLowerCase();
	const rawMsg = error instanceof Error ? String(error.message ?? "").trim() : typeof error === "string" ? error.trim() : String(errObj?.message ?? "").trim();
	const lower = `${code} ${rawMsg}`.toLowerCase();
	if (!rawMsg && !code) return fallback;
	if (lower.includes("missing or insufficient permissions") || lower.includes("permission-denied") || lower.includes("permission_denied") || lower.includes("insufficient permissions")) {
		if (rawMsg.toLowerCase().includes("você não tem permissão") || rawMsg.toLowerCase().includes("acesso negado")) return rawMsg;
		return /pagamento|pagar|checkout|pix|cartao|cartão/i.test(`${context || ""} ${fallback}`) ? "Você não tem permissão para concluir este pagamento agora. Atualize a página ou entre novamente na sua conta." : "Você não tem permissão para realizar esta ação.";
	}
	if (lower.includes("unauthenticated") || lower.includes("id-token-expired") || lower.includes("user-token-expired")) return "Sua sessão expirou. Saia e entre novamente na sua conta para continuar.";
	if (lower.includes("quota") || lower.includes("resource-exhausted")) return "Serviço temporariamente sobrecarregado. Aguarde alguns instantes e tente novamente.";
	if (lower.includes("failed to fetch") || lower.includes("networkerror") || lower.includes("network request failed") || lower.includes("load failed") || lower.includes("unavailable") || lower.includes("deadline-exceeded") || lower.includes("offline")) return "Sem conexão com o servidor no momento. Verifique sua internet e tente novamente.";
	if (lower.includes("firebaseerror") || lower.includes("failed-precondition") || lower.includes("internal error") || lower.includes("unexpected token")) return fallback;
	return rawMsg || fallback;
}
/**
* Compacta o array de pagamentos do Mercado Pago salvo em `configuracoes/btm_pedidos_mp_pagamentos_v1`
* para evitar estourar o limite de 500 KB das regras do Firestore (principalmente por `qrCodeBase64` acumulados).
*/
function compactOrderMpPaymentsForStorage(entries, maxItems = 150, maxChars = 42e4) {
	const sliced = entries.slice(0, maxItems);
	let pendingQrKept = 0;
	let compacted = sliced.map((item) => {
		const isPending = String(item?.status ?? "").toUpperCase() === "PENDENTE";
		if (item?.qrCodeBase64) {
			if (isPending && pendingQrKept < 8) {
				pendingQrKept += 1;
				return item;
			}
			const copy = { ...item };
			delete copy.qrCodeBase64;
			return copy;
		}
		return item;
	});
	if (JSON.stringify(compacted).length > maxChars) compacted = compacted.map((item) => {
		if (!item?.qrCodeBase64) return item;
		const copy = { ...item };
		delete copy.qrCodeBase64;
		return copy;
	});
	while (compacted.length > 20 && JSON.stringify(compacted).length > maxChars) compacted = compacted.slice(0, Math.floor(compacted.length * .75));
	return compacted;
}
// src/lib/firebase.ts
var firebase_exports = /* @__PURE__ */ __exportAll({
	FIREBASE_API_KEY: () => FIREBASE_API_KEY,
	FIREBASE_DATABASE_ID: () => FIREBASE_DATABASE_ID,
	FIREBASE_PROJECT_ID: () => FIREBASE_PROJECT_ID,
	OperationType: () => OperationType,
	app: () => app,
	auth: () => auth,
	buildFirestoreErrorInfo: () => buildFirestoreErrorInfo,
	db: () => db,
	getFirebaseMessagingSafe: () => getFirebaseMessagingSafe,
	handleFirestoreError: () => handleFirestoreError,
	isFirebaseSdkError: () => isFirebaseSdkError,
	toFriendlyClientError: () => toFriendlyClientError
});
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
function describePermissionTarget(operationType, path) {
	const cleanPath = String(path || "").trim().toLowerCase();
	const col = cleanPath.split("/")[0] || "";
	const opVerb = operationType === "delete" ? "excluir" : operationType === "write" || operationType === "create" || operationType === "update" ? "alterar" : "acessar";
	if (col === "lojas") {
		if (cleanPath.includes("financeirorepasses")) return "acessar os dados financeiros da loja";
		return `${opVerb} os dados da loja`;
	}
	if (col === "pedidos") return `${opVerb} este pedido`;
	if (col === "pedidomensagens") return `${opVerb} mensagens do chat do pedido`;
	if (col === "notificacoes") return `${opVerb} notificações`;
	if (col === "loja_historico") return `${opVerb} o histórico da loja`;
	if (col === "loja_colaboradores" || col === "loja_colaborador_auth" || col === "loja_colaborador_usernames") return `${opVerb} colaboradores da loja`;
	if (col === "loja_pins" || col === "loja_colaborador_pins" || col === "loja_colaborador_user_pins") return `${opVerb} o PIN de proteção`;
	if (col === "financeiro" || col === "repasses" || col === "registros") return "acessar este recurso restrito";
	return `${opVerb} este recurso`;
}
function handleFirestoreError(error, operationType, path) {
	const errInfo = buildFirestoreErrorInfo(error, operationType, path);
	const code = error && typeof error === "object" && "code" in error ? String(error.code || "") : "";
	const isColaborador = Boolean(errInfo.authInfo.email?.toLowerCase().endsWith(".loja-colab@portal.btmfood.app"));
	console.error("Firestore Error: ", JSON.stringify({
		...errInfo,
		code,
		isColaborador
	}));
	const rawMsg = String(errInfo.error || "").toLowerCase();
	if (code.toLowerCase().includes("permission") || rawMsg.includes("permission") || rawMsg.includes("insufficient") || rawMsg.includes("permission_denied")) {
		const targetDesc = describePermissionTarget(operationType, path);
		const tagged = /* @__PURE__ */ new Error(`Você não tem permissão para ${targetDesc}.`);
		tagged.code = "permission-denied";
		tagged.operationType = operationType;
		tagged.path = path;
		throw tagged;
	}
	if (rawMsg.includes("quota") || rawMsg.includes("resource-exhausted")) throw new Error("Limite temporário de uso do servidor atingido. Tente novamente mais tarde.");
	if (rawMsg.includes("unavailable") || rawMsg.includes("offline") || rawMsg.includes("network")) throw new Error("Sem conexão com o servidor no momento. Verifique sua internet e tente novamente.");
	throw new Error("Não foi possível salvar agora. Verifique sua conexão e tente novamente.");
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
			const mod = await __vitePreload(() => import("./vendor-firebase-wIoBt0Tk.js").then((n) => n.n), __vite__mapDeps([0,1]));
			if (!await mod.isSupported()) return null;
			return mod.getMessaging(app);
		} catch {
			return null;
		}
	})();
	return cachedMessagingPromise;
}
export { app as a, db as c, handleFirestoreError as d, compactOrderMpPaymentsForStorage as f, firebase_applet_config_default as h, OperationType as i, firebase_exports as l, toFriendlyClientError as m, FIREBASE_DATABASE_ID as n, auth as o, isFirebaseSdkError as p, FIREBASE_PROJECT_ID as r, buildFirestoreErrorInfo as s, FIREBASE_API_KEY as t, getFirebaseMessagingSafe as u };
