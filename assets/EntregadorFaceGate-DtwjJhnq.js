import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { B as RefreshCw, Bn as ArrowLeft, J as Phone, M as ShieldCheck, Wn as require_react, b as TriangleAlert, g as UserPlus, ht as LogOut, mn as CircleCheck } from "./vendor-icons-CBtDVRAU.js";
import { Ft as getDriverVehicleDisplayLabel } from "./btm-4gscY1BS.js";
import { B as preloadFaceModels, L as FACE_MISMATCH_MESSAGE, R as compareDriverSelfiesBrowser, V as validateDriverSelfieBrowser, y as entregador_motoboy_btm_1797771051444_default, z as compressSelfieDataUrl } from "./vite-entry-BCYqBMwA.js";
import { FaceCameraCapture } from "./FaceCameraCapture-CjJX8Xr7.js";
import { t as require_jsx_runtime } from "./vendor-react-AkwBVSd9.js";
// src/components/EntregadorFaceGate.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var VEHICLE_OPTIONS = [{
	id: "MOTO",
	label: "Moto"
}, {
	id: "BICICLETA",
	label: "Bicicleta"
}];
var DEVICE_STORAGE_KEY = "btm_entregador_device_id";
var STATUS_LOAD_TIMEOUT_MS = 1e4;
var VERIFY_TOTAL_TIMEOUT_MS = 28e3;
function formatBrazilianPhoneFull(raw) {
	const trimmed = String(raw ?? "").trim();
	if (!trimmed) return "";
	let digits = trimmed.replace(/\D/g, "");
	if (!digits) return trimmed;
	if (digits.startsWith("55") && (digits.length === 12 || digits.length === 13)) digits = digits.slice(2);
	if (digits.startsWith("0") && (digits.length === 11 || digits.length === 12)) digits = digits.slice(1);
	if (digits.length === 11) return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
	if (digits.length === 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
	return trimmed;
}
function getOrCreateDeviceId() {
	try {
		const existing = localStorage.getItem(DEVICE_STORAGE_KEY);
		if (existing && existing.length >= 8) return existing;
		const generated = `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
		localStorage.setItem(DEVICE_STORAGE_KEY, generated);
		return generated;
	} catch {
		return `dev_session_${Date.now().toString(36)}`;
	}
}
function getDeviceInfoLabel() {
	const ua = typeof navigator !== "undefined" ? navigator.userAgent : "Desconhecido";
	return `${typeof navigator !== "undefined" ? navigator.userAgentData?.platform || navigator.platform || "Web" : "Web"} | ${ua.slice(0, 80)}`;
}
function formatFriendlyFaceError(err) {
	const raw = err instanceof Error ? err.message : String(err ?? "");
	const lower = raw.toLowerCase();
	if (lower.includes("missing or insufficient permissions") || lower.includes("permission-denied")) return "Não foi possível salvar a verificação da sua conta agora. Toque em \"Confirmar e Entrar\" ou saia e entre novamente.";
	if (lower.includes("network") || lower.includes("failed to fetch") || lower.includes("offline")) return "Sem conexão com a internet no momento. Verifique seu sinal e toque em \"Confirmar e Entrar\" novamente.";
	if (raw.trim().startsWith("{") && raw.trim().endsWith("}")) try {
		const parsed = JSON.parse(raw);
		if (parsed.message) return parsed.message;
		if (parsed.error && !parsed.error.toLowerCase().includes("missing or insufficient")) return parsed.error;
		return "Não foi possível concluir a verificação facial agora. Tente de novo.";
	} catch {
		return "Não foi possível concluir a verificação facial agora. Tente de novo.";
	}
	return raw || "Não foi possível concluir a comparação facial. Tente de novo.";
}
function runWithTimeout(promise, ms, timeoutMessage) {
	return new Promise((resolve, reject) => {
		const timer = window.setTimeout(() => {
			reject(new Error(timeoutMessage));
		}, ms);
		promise.then((value) => {
			window.clearTimeout(timer);
			resolve(value);
		}, (error) => {
			window.clearTimeout(timer);
			reject(error);
		});
	});
}
async function getCurrentCoords() {
	if (typeof navigator === "undefined" || !navigator.geolocation) return {
		lat: null,
		lng: null
	};
	return new Promise((resolve) => {
		const timer = window.setTimeout(() => resolve({
			lat: null,
			lng: null
		}), 2e3);
		navigator.geolocation.getCurrentPosition((pos) => {
			window.clearTimeout(timer);
			resolve({
				lat: pos.coords.latitude,
				lng: pos.coords.longitude
			});
		}, () => {
			window.clearTimeout(timer);
			resolve({
				lat: null,
				lng: null
			});
		}, {
			enableHighAccuracy: false,
			timeout: 1800,
			maximumAge: 6e4
		});
	});
}
var EntregadorFaceGate = ({ userEmail, entregadores, apiFetch, onVerified, onBackHome, onSignOut }) => {
	const deviceId = (0, import_react.useMemo)(() => getOrCreateDeviceId(), []);
	const [statusLoading, setStatusLoading] = (0, import_react.useState)(true);
	const [status, setStatus] = (0, import_react.useState)(null);
	const [selectedEntregadorId, setSelectedEntregadorId] = (0, import_react.useState)(null);
	const [liveFoto, setLiveFoto] = (0, import_react.useState)("");
	const [captureSessionKey, setCaptureSessionKey] = (0, import_react.useState)(0);
	const [verifying, setVerifying] = (0, import_react.useState)(false);
	const [mismatchError, setMismatchError] = (0, import_react.useState)(null);
	const [generalError, setGeneralError] = (0, import_react.useState)(null);
	const [successMsg, setSuccessMsg] = (0, import_react.useState)(null);
	const [regNome, setRegNome] = (0, import_react.useState)("");
	const [regTelefone, setRegTelefone] = (0, import_react.useState)("");
	const [regCpf, setRegCpf] = (0, import_react.useState)("");
	const [regCidade, setRegCidade] = (0, import_react.useState)("");
	const [regTipoVeiculo, setRegTipoVeiculo] = (0, import_react.useState)("MOTO");
	const [regPix, setRegPix] = (0, import_react.useState)("");
	const [regFoto, setRegFoto] = (0, import_react.useState)("");
	const [regSubmitting, setRegSubmitting] = (0, import_react.useState)(false);
	const mountedRef = (0, import_react.useRef)(true);
	const verifyingRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		mountedRef.current = true;
		preloadFaceModels().catch(() => {});
		return () => {
			mountedRef.current = false;
		};
	}, []);
	const matchedLocalEntregador = (0, import_react.useMemo)(() => {
		const emailNorm = userEmail.trim().toLowerCase();
		if (selectedEntregadorId) {
			const byId = entregadores.find((e) => e.id === selectedEntregadorId);
			if (byId) return byId;
		}
		return entregadores.find((e) => e.email.trim().toLowerCase() === emailNorm) ?? null;
	}, [
		entregadores,
		selectedEntregadorId,
		userEmail
	]);
	const activeEntregadorId = selectedEntregadorId ?? status?.entregadorId ?? matchedLocalEntregador?.id ?? null;
	const registeredFoto = (0, import_react.useMemo)(() => {
		const fromStatus = String(status?.fotoRosto ?? "").trim();
		if (fromStatus) return fromStatus;
		return String(matchedLocalEntregador?.fotoRosto ?? "").trim();
	}, [status?.fotoRosto, matchedLocalEntregador?.fotoRosto]);
	const registeredTelefone = (0, import_react.useMemo)(() => {
		const fromStatus = String(status?.entregadorTelefone ?? "").trim();
		if (fromStatus) return fromStatus;
		return String(matchedLocalEntregador?.telefone ?? "").trim();
	}, [status?.entregadorTelefone, matchedLocalEntregador?.telefone]);
	const registeredTelefoneFormatted = (0, import_react.useMemo)(() => formatBrazilianPhoneFull(registeredTelefone), [registeredTelefone]);
	const activeEntregadorNome = status?.entregadorNome || matchedLocalEntregador?.nome || userEmail;
	const loadStatus = (0, import_react.useCallback)(async (explicitEntregadorId) => {
		setStatusLoading(true);
		setGeneralError(null);
		try {
			const params = new URLSearchParams({ deviceId });
			if (explicitEntregadorId) params.set("entregadorId", String(explicitEntregadorId));
			const res = await runWithTimeout(apiFetch(`/api/entregador/security/session-status?${params.toString()}`), STATUS_LOAD_TIMEOUT_MS, "Tempo esgotado ao carregar dados de segurança do entregador.");
			if (!mountedRef.current) return;
			setStatus(res);
			if (res.entregadorId) setSelectedEntregadorId(res.entregadorId);
		} catch (err) {
			if (!mountedRef.current) return;
			if (!matchedLocalEntregador) setGeneralError(formatFriendlyFaceError(err));
		} finally {
			if (mountedRef.current) setStatusLoading(false);
		}
	}, [
		apiFetch,
		deviceId,
		matchedLocalEntregador
	]);
	(0, import_react.useEffect)(() => {
		loadStatus();
	}, [deviceId]);
	const runFaceComparison = (0, import_react.useCallback)(async (capturedPhoto) => {
		if (!activeEntregadorId || !capturedPhoto || verifyingRef.current) return;
		verifyingRef.current = true;
		setVerifying(true);
		setMismatchError(null);
		setGeneralError(null);
		setSuccessMsg(null);
		try {
			const compactPhoto = await compressSelfieDataUrl(capturedPhoto, 420, .78);
			if (!mountedRef.current) return;
			if (!registeredFoto) {
				const faceCheck = await runWithTimeout(validateDriverSelfieBrowser(compactPhoto), VERIFY_TOTAL_TIMEOUT_MS, "A validação facial demorou demais. Tente de novo.");
				if (!mountedRef.current) return;
				if (!faceCheck.faceDetected) {
					setMismatchError(FACE_MISMATCH_MESSAGE);
					return;
				}
				await runWithTimeout(apiFetch("/api/entregador/security/save-official-face", {
					method: "POST",
					body: JSON.stringify({
						entregadorId: activeEntregadorId,
						fotoRosto: compactPhoto,
						deviceId,
						deviceInfo: getDeviceInfoLabel()
					})
				}), 15e3, "Tempo esgotado ao salvar sua foto de verificação. Tente de novo.");
				if (!mountedRef.current) return;
				setSuccessMsg("Reconhecimento facial confirmado! Entrando no app...");
				window.setTimeout(() => {
					if (mountedRef.current) onVerified(activeEntregadorId);
				}, 300);
				return;
			}
			const comparison = await runWithTimeout(compareDriverSelfiesBrowser(registeredFoto, compactPhoto), VERIFY_TOTAL_TIMEOUT_MS, "A comparação facial demorou demais. Toque em \"Confirmar e Entrar\" ou tire outra foto.");
			if (!mountedRef.current) return;
			const coords = await getCurrentCoords();
			if (!mountedRef.current) return;
			if (!comparison.matched) {
				apiFetch("/api/entregador/security/verify-face", {
					method: "POST",
					body: JSON.stringify({
						entregadorId: activeEntregadorId,
						matched: false,
						distance: comparison.distance,
						reason: FACE_MISMATCH_MESSAGE,
						deviceId,
						deviceInfo: getDeviceInfoLabel(),
						lat: coords.lat,
						lng: coords.lng
					})
				}).catch(() => {});
				setMismatchError(FACE_MISMATCH_MESSAGE);
				return;
			}
			const res = await runWithTimeout(apiFetch("/api/entregador/security/verify-face", {
				method: "POST",
				body: JSON.stringify({
					entregadorId: activeEntregadorId,
					matched: true,
					distance: comparison.distance,
					fotoRosto: compactPhoto,
					deviceId,
					deviceInfo: getDeviceInfoLabel(),
					lat: coords.lat,
					lng: coords.lng
				})
			}), 15e3, "Tempo esgotado ao registrar sua verificação. Toque em \"Confirmar e Entrar\" novamente.");
			if (!mountedRef.current) return;
			if (res.verified) {
				setSuccessMsg("Reconhecimento facial confirmado! Entrando no app...");
				window.setTimeout(() => {
					if (mountedRef.current) onVerified(res.entregador?.id ?? activeEntregadorId);
				}, 300);
			} else setMismatchError(FACE_MISMATCH_MESSAGE);
		} catch (err) {
			if (!mountedRef.current) return;
			setGeneralError(formatFriendlyFaceError(err));
		} finally {
			verifyingRef.current = false;
			if (mountedRef.current) setVerifying(false);
		}
	}, [
		activeEntregadorId,
		apiFetch,
		deviceId,
		onVerified,
		registeredFoto
	]);
	const handlePhotoCaptured = (dataUrl) => {
		setLiveFoto(dataUrl);
		setMismatchError(null);
		setGeneralError(null);
		setSuccessMsg(null);
	};
	const handleRetry = () => {
		verifyingRef.current = false;
		setVerifying(false);
		setLiveFoto("");
		setMismatchError(null);
		setGeneralError(null);
		setSuccessMsg(null);
		setCaptureSessionKey((k) => k + 1);
	};
	const handleCompleteMissingProfile = async (e) => {
		e.preventDefault();
		setGeneralError(null);
		setMismatchError(null);
		if (!regNome.trim() || !regTelefone.trim()) {
			setGeneralError("Preencha seu nome completo e telefone.");
			return;
		}
		if (!regFoto) {
			setGeneralError("Tire uma foto do rosto na hora com a câmera frontal para continuar.");
			return;
		}
		setRegSubmitting(true);
		try {
			const compactRegFoto = await compressSelfieDataUrl(regFoto, 420, .78);
			const faceCheck = await runWithTimeout(validateDriverSelfieBrowser(compactRegFoto), VERIFY_TOTAL_TIMEOUT_MS, "A análise facial demorou demais. Tire a foto de novo.");
			if (!faceCheck.faceDetected) {
				setGeneralError(faceCheck.reason || "Nenhum rosto foi detectado na foto. Centralize seu rosto e tente de novo.");
				return;
			}
			const res = await runWithTimeout(apiFetch("/api/entregadores/self-register", {
				method: "POST",
				body: JSON.stringify({
					nome: regNome.trim(),
					telefone: regTelefone.trim(),
					cpf: regCpf.trim(),
					cidade: regCidade.trim(),
					tipoVeiculo: regTipoVeiculo,
					veiculo: getDriverVehicleDisplayLabel(regTipoVeiculo),
					pix: regPix.trim(),
					fotoRosto: compactRegFoto,
					deviceId,
					deviceInfo: getDeviceInfoLabel()
				})
			}), 15e3, "Tempo esgotado ao salvar seu cadastro. Tente novamente.");
			if (!mountedRef.current) return;
			if (res.verified && res.entregador?.id) {
				setSuccessMsg("Cadastro e foto confirmados! Entrando no app...");
				window.setTimeout(() => {
					if (mountedRef.current) onVerified(res.entregador.id);
				}, 300);
			}
		} catch (err) {
			if (!mountedRef.current) return;
			setGeneralError(formatFriendlyFaceError(err));
		} finally {
			if (mountedRef.current) setRegSubmitting(false);
		}
	};
	const hasDriverRecord = Boolean(activeEntregadorId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[95] min-h-[100dvh] w-full overflow-y-auto bg-[#2B1004] flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-0 pointer-events-none select-none overflow-hidden bg-gradient-to-br from-[#431407] via-[#9A3412] to-[#EA580C]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: entregador_motoboy_btm_1797771051444_default,
						alt: "Motoboy entregador da BTM Food",
						referrerPolicy: "no-referrer",
						className: "w-full h-full object-cover object-center blur-[3px] scale-105"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-[#2B1004]/76 via-[#5A1E07]/58 to-[#240D04]/80" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,106,0,0.28)_0%,rgba(24,9,3,0.44)_74%)]" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 w-full bg-gradient-to-br from-[#FF6A00]/95 via-[#F05A00]/95 to-[#D94A00]/95 backdrop-blur-md text-white px-5 pt-5 pb-4 border-b border-white/20 shadow-lg shadow-black/20 shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-lg mx-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-orange-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5" }), "BTM Food · Reconhecimento Facial"]
							}), onBackHome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onBackHome,
								className: "text-xs font-bold text-white/90 hover:text-white inline-flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), "Voltar"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl font-black tracking-tight",
							children: "Confirme seu acesso"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-orange-50/95 mt-1 leading-relaxed",
							children: hasDriverRecord ? "Faça o reconhecimento facial para confirmar sua identidade e entrar no App Entregador." : "Complete seus dados e tire sua foto oficial para acessar o App Entregador."
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 flex-1 w-full flex flex-col px-4 py-5 sm:px-5 sm:py-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-lg mx-auto my-auto bg-white/95 backdrop-blur-xl rounded-[28px] border border-white/80 shadow-2xl shadow-black/40 p-5 sm:p-6 flex flex-col gap-4",
					children: [statusLoading && !hasDriverRecord ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-12 text-center space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-8 h-8 text-[#FF6A00] animate-spin mx-auto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-extrabold text-neutral-800",
							children: "Preparando verificação de segurança..."
						})]
					}) : hasDriverRecord ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 rounded-2xl bg-gradient-to-r from-[#FFF7F2] to-white border border-[#FFD6BA] space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-extrabold text-[#C2410C] uppercase tracking-wide",
											children: "Entregador autenticado"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-black text-neutral-900 truncate mt-0.5",
											children: activeEntregadorNome
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-medium text-neutral-600 truncate",
											children: userEmail
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 text-[11px] font-extrabold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFB88A] px-2.5 py-1 rounded-xl shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5" }), "Biometria"]
								})]
							}), registeredTelefoneFormatted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-2 mt-1 border-t border-[#FFD6BA]/60 flex items-center text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold text-neutral-800 inline-flex items-center gap-1.5 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-nums",
										children: ["Telefone: ", registeredTelefoneFormatted]
									})]
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								!registeredFoto && !statusLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900",
									children: [
										"Seu cadastro ainda não tinha uma foto salva. Tire uma foto nítida do seu rosto agora com a câmera frontal e toque em ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Confirmar e Entrar" }),
										"."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceCameraCapture, {
									value: liveFoto,
									onChange: handlePhotoCaptured,
									title: liveFoto ? "Foto capturada" : "Reconhecimento Facial",
									subtitle: liveFoto ? "Confira sua foto abaixo e toque em \"Confirmar e Entrar\" ou em \"Tirar de novo\"." : "Centralize seu rosto em um local bem iluminado, sem óculos escuros ou boné.",
									captureLabel: "Tirar Foto",
									autoStart: true,
									disabled: verifying || Boolean(successMsg),
									hideRetakeButton: true,
									allowGalleryFallback: false
								}, captureSessionKey),
								verifying && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-5 h-5 text-[#FF6A00] animate-spin shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold text-[#FF6A00]",
										children: "Validando reconhecimento facial..."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-neutral-600",
										children: "Aguarde alguns segundos enquanto confirmamos sua identidade."
									})] })]
								}),
								successMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold text-emerald-800",
										children: successMsg
									})]
								}),
								mismatchError && !verifying && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-red-50 border-2 border-red-300 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-black text-red-700",
											children: mismatchError
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-red-600 mt-0.5",
											children: "Tire uma nova foto em local bem iluminado olhando diretamente para a câmera."
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleRetry,
										className: "w-full h-11 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4" }), "Tirar de novo"]
									})]
								}),
								generalError && !mismatchError && !verifying && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-red-50 border border-red-200 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-red-700",
											children: generalError
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
										children: [liveFoto && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void runFaceComparison(liveFoto),
											className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), "Confirmar e Entrar"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleRetry,
											className: "w-full h-11 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4" }), "Tirar de novo"]
										})]
									})]
								}),
								liveFoto && !verifying && !mismatchError && !generalError && !successMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void runFaceComparison(liveFoto),
										className: "w-full h-12 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 cursor-pointer transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), "Confirmar e Entrar"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleRetry,
										className: "w-full h-11 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4" }), "Tirar de novo"]
									})]
								})
							]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleCompleteMissingProfile,
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-xs font-semibold text-neutral-800 flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Complete seu perfil de entregador para ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: userEmail }),
									" e tire sua foto oficial."
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: regNome,
										onChange: (e) => setRegNome(e.target.value),
										placeholder: "Nome completo *",
										className: "h-10 px-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "tel",
										required: true,
										value: regTelefone,
										onChange: (e) => setRegTelefone(e.target.value),
										placeholder: "Telefone / Celular com DDD *",
										className: "h-10 px-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: regCpf,
										onChange: (e) => setRegCpf(e.target.value),
										placeholder: "CPF",
										className: "h-10 px-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: regCidade,
										onChange: (e) => setRegCidade(e.target.value),
										placeholder: "Cidade",
										className: "h-10 px-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: regTipoVeiculo,
										onChange: (e) => setRegTipoVeiculo(e.target.value),
										className: "h-10 px-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 bg-white focus:outline-none focus:border-[#FF6A00]",
										children: VEHICLE_OPTIONS.map((vt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: vt.id,
											children: vt.label
										}, vt.id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: regPix,
										onChange: (e) => setRegPix(e.target.value),
										placeholder: "Chave Pix",
										className: "h-10 px-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceCameraCapture, {
								value: regFoto,
								onChange: setRegFoto,
								title: "Foto Oficial do Cadastro *",
								subtitle: "Tire a foto na hora com a câmera frontal. Esta foto será salva para confirmar sua identidade nos próximos logins.",
								captureLabel: "Tirar Foto",
								retakeLabel: "Tirar de novo",
								autoStart: false,
								disabled: regSubmitting,
								allowGalleryFallback: false
							}),
							generalError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700",
								children: generalError
							}),
							successMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700",
								children: successMsg
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: regSubmitting || !regFoto,
								className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 cursor-pointer",
								children: regSubmitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4 animate-spin" }), "Salvando cadastro..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), "Confirmar e Entrar"] })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1 pt-3.5 border-t border-[#FFD6BA]/70 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-semibold text-neutral-500",
							children: "Segurança BTM Food · E-mail + Biometria"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onSignOut,
							className: "text-xs font-extrabold text-[#EA580C] hover:text-red-600 inline-flex items-center gap-1 cursor-pointer transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5" }), "Sair"]
						})]
					})]
				})
			})
		]
	});
};
export { EntregadorFaceGate };
