const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-firebase-mI4_row8.js","assets/rolldown-runtime-BtDSRbSq.js"])))=>i.map(i=>d[i]);
import { D as browserSessionPersistence, E as browserPopupRedirectResolver, F as indexedDBLocalPersistence, I as initializeAuth, M as getAuth, P as inMemoryPersistence, T as browserLocalPersistence, X as initializeApp, Y as getApps, _ as doc, a as getDocFromServer, b as initializeFirestore, c as memoryLocalCache, d as query, g as collection, i as getDoc, o as getDocs, p as setDoc, s as limit, v as enableNetwork, y as getFirestore } from "./vendor-firebase-mI4_row8.js";
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
import { Kt as hasConfiguredLojaSchedule, et as buildLojaInactivityPauseReason, hn as isWithinLojaSchedule } from "./btm-BFu1hkCz.js";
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
// src/lib/loja-presence.ts
var SENTINEL_DOC_ID = "_init";
var lojaDocIdCache = /* @__PURE__ */ new Map();
var LOJA_INACTIVITY_REMOTE_GRACE_MS = 1e4;
/**
* Verifica se a loja está aberta e apta a receber pedidos.
* Respeita o horário semanal cadastrado (fechando fora do horário, exceto com `abertaForaDoHorario: true`)
* e também respeita o prazo de inatividade (`inatividadeAteMs`), garantindo fechamento automático em todos os apps.
*/
function isLojaOnlineAndOpen(loja, nowDate = /* @__PURE__ */ new Date()) {
	if (!loja?.ativa) return false;
	if (typeof loja.inatividadeAteMs === "number" && Number.isFinite(loja.inatividadeAteMs) && loja.inatividadeAteMs > 0 && nowDate.getTime() >= loja.inatividadeAteMs + LOJA_INACTIVITY_REMOTE_GRACE_MS) return false;
	if (hasConfiguredLojaSchedule(loja.horariosSemana) && !loja.abertaForaDoHorario && !isWithinLojaSchedule(loja.horariosSemana, nowDate)) return false;
	return true;
}
/**
* Mantém a assinatura de normalização compatível com o restante do app.
*/
function normalizeLojaOnlineStatus(loja, nowDate = /* @__PURE__ */ new Date()) {
	const effectiveOpen = isLojaOnlineAndOpen(loja, nowDate);
	if (loja.ativa === effectiveOpen) return loja;
	const expiredByInactivity = Boolean(loja.ativa) && typeof loja.inatividadeAteMs === "number" && Number.isFinite(loja.inatividadeAteMs) && loja.inatividadeAteMs > 0 && nowDate.getTime() >= loja.inatividadeAteMs + LOJA_INACTIVITY_REMOTE_GRACE_MS;
	return {
		...loja,
		ativa: effectiveOpen,
		...expiredByInactivity && !loja.pausaMotivo ? { pausaMotivo: buildLojaInactivityPauseReason(loja.inatividadeMinutos ?? 15) } : {}
	};
}
/**
* Resolve e guarda em cache o docId real do documento da loja na coleção `lojas`.
*/
async function resolveLojaDocId(lojaId) {
	const cached = lojaDocIdCache.get(lojaId);
	if (cached) return cached;
	const strId = String(lojaId);
	try {
		const direct = await getDoc(doc(db, "lojas", strId));
		if (direct.exists()) {
			lojaDocIdCache.set(lojaId, direct.id);
			return direct.id;
		}
	} catch {}
	try {
		const snap = await getDocs(query(collection(db, "lojas"), limit(200)));
		for (const d of snap.docs) {
			if (d.id === SENTINEL_DOC_ID) continue;
			const raw = d.data();
			if (raw?._initialized === true && Object.keys(raw).length <= 2) continue;
			if (String(raw?.id) === strId || d.id === strId) {
				lojaDocIdCache.set(lojaId, d.id);
				return d.id;
			}
		}
	} catch {}
	lojaDocIdCache.set(lojaId, strId);
	return strId;
}
function getCachedLojaDocId(lojaId) {
	return lojaDocIdCache.get(lojaId) || String(lojaId);
}
/**
* Fecha a loja no Firestore imediatamente (usado ao sair, encerrar sessão ou por inatividade).
*/
async function closeLojaNowFirestore(lojaId, pausaMotivo) {
	if (!auth.currentUser) return;
	try {
		const docId = await resolveLojaDocId(lojaId);
		const payload = {
			ativa: false,
			abertaForaDoHorario: false,
			onlineHeartbeatMs: null,
			inatividadeAteMs: null,
			pausadaEm: (/* @__PURE__ */ new Date()).toISOString()
		};
		if (pausaMotivo && pausaMotivo.trim()) payload.pausaMotivo = pausaMotivo.trim().slice(0, 180);
		await setDoc(doc(db, "lojas", docId), payload, { merge: true });
	} catch (err) {
		console.warn("Erro ao fechar loja no Firestore:", JSON.stringify(buildFirestoreErrorInfo(err, OperationType.UPDATE, `lojas/${lojaId}`)));
	}
}
/**
* Envia fechamento imediato com keepalive (usado como redundância ao sair / encerrar sessão).
*/
function closeLojaImmediatelyKeepalive(params) {
	const { lojaId, docId, idToken } = params;
	if (!Number.isInteger(lojaId) || lojaId <= 0) return;
	const resolvedDocId = (docId || getCachedLojaDocId(lojaId)).trim();
	if (!resolvedDocId) return;
	if (typeof fetch === "function" && FIREBASE_PROJECT_ID && FIREBASE_DATABASE_ID) {
		const baseUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(FIREBASE_PROJECT_ID)}/databases/${encodeURIComponent(FIREBASE_DATABASE_ID)}/documents/lojas/${encodeURIComponent(resolvedDocId)}`;
		const paramsQs = new URLSearchParams();
		paramsQs.append("updateMask.fieldPaths", "ativa");
		paramsQs.append("updateMask.fieldPaths", "abertaForaDoHorario");
		paramsQs.append("updateMask.fieldPaths", "onlineHeartbeatMs");
		if (FIREBASE_API_KEY) paramsQs.append("key", FIREBASE_API_KEY);
		const headers = { "Content-Type": "application/json" };
		if (idToken) headers.Authorization = `Bearer ${idToken}`;
		try {
			fetch(`${baseUrl}?${paramsQs.toString()}`, {
				method: "PATCH",
				headers,
				body: JSON.stringify({ fields: {
					ativa: { booleanValue: false },
					abertaForaDoHorario: { booleanValue: false },
					onlineHeartbeatMs: { nullValue: null }
				} }),
				keepalive: true
			}).catch(() => {});
		} catch {}
	}
	if (auth.currentUser) setDoc(doc(db, "lojas", resolvedDocId), {
		ativa: false,
		abertaForaDoHorario: false,
		onlineHeartbeatMs: null
	}, { merge: true }).catch(() => {});
}
export { resolveLojaDocId as a, auth as c, getFirebaseMessagingSafe as d, handleFirestoreError as f, normalizeLojaOnlineStatus as i, buildFirestoreErrorInfo as l, closeLojaNowFirestore as n, OperationType as o, isLojaOnlineAndOpen as r, app as s, closeLojaImmediatelyKeepalive as t, db as u };
