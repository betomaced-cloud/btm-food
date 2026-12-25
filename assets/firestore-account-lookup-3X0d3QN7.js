import { A as fetchSignInMethodsForEmail, _ as doc, d as query, g as collection, i as getDoc, m as where, o as getDocs, p as setDoc, s as limit, x as serverTimestamp } from "./vendor-firebase-mI4_row8.js";
import { _ as db, g as buildFirestoreErrorInfo, h as auth, p as OperationType } from "./maintenance-regions-DLwWFb_O.js";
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
export { recordRegisteredAccountEmail as a, isAutoSessionRestoreSuppressed as i, PASSWORD_RESET_LINK_SENT_MSG as n, setSuppressAutoSessionRestore as o, checkRegisteredAccountForPasswordReset as r, ACCOUNT_NOT_FOUND_FOR_RESET_MSG as t };
