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
function isStaticHostingWithoutBackend() {
	if (typeof window === "undefined") return false;
	const host = (window.location.hostname || "").toLowerCase();
	return host === "btmfood.com.br" || host === "www.btmfood.com.br" || host.endsWith(".github.io");
}
function isBackendApiUnavailable() {
	return isStaticHostingWithoutBackend();
}
export { resetPortalNavigationHistory as a, reinforcePortalHistoryGuard as i, isBackendApiUnavailable as n, lockPortalNavigationHistory as r, isAiStudioEditMode as t };
