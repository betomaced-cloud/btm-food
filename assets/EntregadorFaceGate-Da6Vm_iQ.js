const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-face-Dh1Hcabk.js","assets/rolldown-runtime-BtDSRbSq.js"])))=>i.map(i=>d[i]);
import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { A as ShieldCheck, Ln as require_react, Nn as ArrowLeft, R as RefreshCw, dt as LogOut, gn as Camera, h as UserPlus, on as CircleCheck, v as TriangleAlert } from "./vendor-icons-CqyQ33Qp.js";
import { gn as getDriverVehicleDisplayLabel } from "./vite-entry-_fKD9Akn.js";
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
import { FaceCameraCapture } from "./FaceCameraCapture-xFMlZOct.js";
import { t as require_jsx_runtime } from "./vendor-react-CsQTSgjG.js";
// src/lib/browser-face-match.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var FACE_MISMATCH_MESSAGE = "Rosto não confere com o cadastro";
var FACE_MATCH_DISTANCE_THRESHOLD = .58;
var faceApiPromise = null;
var modelsLoadedPromise = null;
function getModelBaseUrls() {
	const urls = ["/face-models"];
	if (typeof window !== "undefined" && window.location?.origin) urls.push(`${window.location.origin}/face-models`);
	urls.push("./face-models");
	return Array.from(new Set(urls));
}
async function loadFaceApi() {
	if (!faceApiPromise) faceApiPromise = __vitePreload(() => import("./vendor-face-Dh1Hcabk.js").then((n) => n.t), __vite__mapDeps([0,1]));
	return faceApiPromise;
}
async function preloadFaceModels() {
	if (!modelsLoadedPromise) modelsLoadedPromise = (async () => {
		const faceapi = await loadFaceApi();
		const candidateUrls = getModelBaseUrls();
		let lastError = null;
		for (const baseUrl of candidateUrls) try {
			await Promise.all([
				faceapi.nets.tinyFaceDetector.loadFromUri(baseUrl),
				faceapi.nets.faceLandmark68TinyNet.loadFromUri(baseUrl),
				faceapi.nets.faceRecognitionNet.loadFromUri(baseUrl)
			]);
			return faceapi;
		} catch (err) {
			lastError = err;
		}
		modelsLoadedPromise = null;
		throw lastError instanceof Error ? lastError : /* @__PURE__ */ new Error("Não foi possível carregar os modelos de reconhecimento facial.");
	})();
	return modelsLoadedPromise;
}
function loadImageElement(src) {
	return new Promise((resolve, reject) => {
		const img = new Image();
		if (!src.startsWith("data:")) img.crossOrigin = "anonymous";
		img.onload = () => resolve(img);
		img.onerror = () => reject(/* @__PURE__ */ new Error("Não foi possível ler a imagem selecionada."));
		img.src = src;
	});
}
function renderNormalizedCanvas(img, maxSide = 640) {
	const natW = img.naturalWidth || img.width || 480;
	const natH = img.naturalHeight || img.height || 480;
	const scale = Math.min(1, maxSide / Math.max(natW, natH));
	const targetW = Math.max(64, Math.round(natW * scale));
	const targetH = Math.max(64, Math.round(natH * scale));
	const canvas = document.createElement("canvas");
	canvas.width = targetW;
	canvas.height = targetH;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Navegador sem suporte a processamento de imagem.");
	ctx.drawImage(img, 0, 0, targetW, targetH);
	return canvas;
}
async function extractFaceDescriptor(faceapi, imageSource) {
	const canvas = renderNormalizedCanvas(await loadImageElement(imageSource), 640);
	const firstPass = await faceapi.detectSingleFace(canvas, new faceapi.TinyFaceDetectorOptions({
		inputSize: 320,
		scoreThreshold: .4
	})).withFaceLandmarks(true).withFaceDescriptor();
	if (firstPass?.descriptor) return firstPass.descriptor;
	return (await faceapi.detectSingleFace(canvas, new faceapi.TinyFaceDetectorOptions({
		inputSize: 416,
		scoreThreshold: .25
	})).withFaceLandmarks(true).withFaceDescriptor())?.descriptor ?? null;
}
async function validateDriverSelfieBrowser(fotoDataUrl) {
	const clean = String(fotoDataUrl ?? "").trim();
	if (!clean) return {
		faceDetected: false,
		reason: "Tire uma selfie ou envie uma foto nítida do seu rosto."
	};
	try {
		if (!await extractFaceDescriptor(await preloadFaceModels(), clean)) return {
			faceDetected: false,
			reason: "Nenhum rosto foi detectado na foto. Centralize seu rosto em local iluminado e tente de novo."
		};
		return { faceDetected: true };
	} catch (err) {
		return {
			faceDetected: false,
			reason: err instanceof Error ? err.message : "Erro ao analisar o rosto na imagem. Tente de novo."
		};
	}
}
async function compareDriverSelfiesBrowser(registeredFotoDataUrl, liveFotoDataUrl) {
	const registeredClean = String(registeredFotoDataUrl ?? "").trim();
	const liveClean = String(liveFotoDataUrl ?? "").trim();
	if (!registeredClean || !liveClean) return {
		matched: false,
		faceDetected: Boolean(liveClean),
		registeredFaceDetected: Boolean(registeredClean),
		distance: 1,
		confidencePercent: 0,
		reason: FACE_MISMATCH_MESSAGE
	};
	const faceapi = await preloadFaceModels();
	const [registeredDescriptor, liveDescriptor] = await Promise.all([extractFaceDescriptor(faceapi, registeredClean), extractFaceDescriptor(faceapi, liveClean)]);
	if (!liveDescriptor) return {
		matched: false,
		faceDetected: false,
		registeredFaceDetected: Boolean(registeredDescriptor),
		distance: 1,
		confidencePercent: 0,
		reason: FACE_MISMATCH_MESSAGE
	};
	if (!registeredDescriptor) return {
		matched: false,
		faceDetected: true,
		registeredFaceDetected: false,
		distance: 1,
		confidencePercent: 0,
		reason: FACE_MISMATCH_MESSAGE
	};
	const distance = faceapi.euclideanDistance(registeredDescriptor, liveDescriptor);
	const matched = Number.isFinite(distance) && distance <= FACE_MATCH_DISTANCE_THRESHOLD;
	const confidencePercent = Math.max(0, Math.min(100, Math.round((1 - Math.min(distance, 1)) * 100)));
	return {
		matched,
		faceDetected: true,
		registeredFaceDetected: true,
		distance: Number(distance.toFixed(4)),
		confidencePercent,
		reason: matched ? void 0 : FACE_MISMATCH_MESSAGE
	};
}
// src/components/EntregadorFaceGate.tsx
var import_jsx_runtime = require_jsx_runtime();
var VEHICLE_OPTIONS = [
	{
		id: "MOTO",
		label: "Moto"
	},
	{
		id: "CARRO",
		label: "Carro"
	},
	{
		id: "BIKE_ELETRICA",
		label: "Bike elétrica"
	},
	{
		id: "BICICLETA",
		label: "Bicicleta"
	}
];
var DEVICE_STORAGE_KEY = "btm_entregador_device_id";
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
async function getCurrentCoords() {
	if (typeof navigator === "undefined" || !navigator.geolocation) return {
		lat: null,
		lng: null
	};
	return new Promise((resolve) => {
		const timer = window.setTimeout(() => resolve({
			lat: null,
			lng: null
		}), 2500);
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
			timeout: 2200,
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
	const activeEntregadorNome = status?.entregadorNome || matchedLocalEntregador?.nome || userEmail;
	const loadStatus = (0, import_react.useCallback)(async (explicitEntregadorId) => {
		setStatusLoading(true);
		setGeneralError(null);
		try {
			const params = new URLSearchParams({ deviceId });
			if (explicitEntregadorId) params.set("entregadorId", String(explicitEntregadorId));
			const res = await apiFetch(`/api/entregador/security/session-status?${params.toString()}`);
			if (!mountedRef.current) return;
			setStatus(res);
			if (res.entregadorId) setSelectedEntregadorId(res.entregadorId);
		} catch (err) {
			if (!mountedRef.current) return;
			setGeneralError(err instanceof Error ? err.message : "Erro ao carregar os dados de verificação facial.");
		} finally {
			if (mountedRef.current) setStatusLoading(false);
		}
	}, [apiFetch, deviceId]);
	(0, import_react.useEffect)(() => {
		loadStatus();
	}, [loadStatus]);
	const runFaceComparison = (0, import_react.useCallback)(async (capturedPhoto) => {
		if (!activeEntregadorId || !capturedPhoto) return;
		setVerifying(true);
		setMismatchError(null);
		setGeneralError(null);
		setSuccessMsg(null);
		try {
			if (!registeredFoto) {
				const faceCheck = await validateDriverSelfieBrowser(capturedPhoto);
				if (!mountedRef.current) return;
				if (!faceCheck.faceDetected) {
					setMismatchError(FACE_MISMATCH_MESSAGE);
					return;
				}
				await apiFetch("/api/entregador/security/save-official-face", {
					method: "POST",
					body: JSON.stringify({
						entregadorId: activeEntregadorId,
						fotoRosto: capturedPhoto,
						deviceId,
						deviceInfo: getDeviceInfoLabel()
					})
				});
				if (!mountedRef.current) return;
				setSuccessMsg("Identidade confirmada! Entrando no app...");
				window.setTimeout(() => {
					if (mountedRef.current) onVerified(activeEntregadorId);
				}, 450);
				return;
			}
			const comparison = await compareDriverSelfiesBrowser(registeredFoto, capturedPhoto);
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
			const res = await apiFetch("/api/entregador/security/verify-face", {
				method: "POST",
				body: JSON.stringify({
					entregadorId: activeEntregadorId,
					matched: true,
					distance: comparison.distance,
					deviceId,
					deviceInfo: getDeviceInfoLabel(),
					lat: coords.lat,
					lng: coords.lng
				})
			});
			if (!mountedRef.current) return;
			if (res.verified) {
				setSuccessMsg("Identidade confirmada! Entrando no app...");
				window.setTimeout(() => {
					if (mountedRef.current) onVerified(res.entregador?.id ?? activeEntregadorId);
				}, 450);
			} else setMismatchError(FACE_MISMATCH_MESSAGE);
		} catch (err) {
			if (!mountedRef.current) return;
			setGeneralError(err instanceof Error ? err.message : "Não foi possível concluir a comparação facial. Tente de novo.");
		} finally {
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
		if (dataUrl && activeEntregadorId) runFaceComparison(dataUrl);
	};
	const handleRetry = () => {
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
			setGeneralError("Tire uma selfie na hora com a câmera frontal para continuar.");
			return;
		}
		setRegSubmitting(true);
		try {
			const faceCheck = await validateDriverSelfieBrowser(regFoto);
			if (!faceCheck.faceDetected) {
				setGeneralError(faceCheck.reason || "Nenhum rosto foi detectado na foto. Centralize seu rosto e tente de novo.");
				return;
			}
			const res = await apiFetch("/api/entregadores/self-register", {
				method: "POST",
				body: JSON.stringify({
					nome: regNome.trim(),
					telefone: regTelefone.trim(),
					cpf: regCpf.trim(),
					cidade: regCidade.trim(),
					tipoVeiculo: regTipoVeiculo,
					veiculo: getDriverVehicleDisplayLabel(regTipoVeiculo),
					pix: regPix.trim(),
					fotoRosto: regFoto,
					deviceId,
					deviceInfo: getDeviceInfoLabel()
				})
			});
			if (!mountedRef.current) return;
			if (res.verified && res.entregador?.id) {
				setSuccessMsg("Cadastro e selfie salvos com sucesso! Entrando no app...");
				window.setTimeout(() => {
					if (mountedRef.current) onVerified(res.entregador.id);
				}, 450);
			}
		} catch (err) {
			if (!mountedRef.current) return;
			setGeneralError(err instanceof Error ? err.message : "Erro ao salvar seu cadastro de entregador.");
		} finally {
			if (mountedRef.current) setRegSubmitting(false);
		}
	};
	const hasDriverRecord = Boolean(activeEntregadorId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[95] min-h-[100dvh] w-full overflow-y-auto bg-white flex flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-full bg-gradient-to-br from-[#FF6A00] to-[#E55F00] text-white px-5 pt-6 pb-5 shadow-sm shrink-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-lg mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded-lg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5" }), "Reconhecimento Facial"]
						}), onBackHome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onBackHome,
							className: "text-xs font-bold text-white/90 hover:text-white inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), "Voltar"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-black tracking-tight",
						children: "Confirme sua identidade"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-white/90 mt-1",
						children: hasDriverRecord ? registeredFoto ? "Tire uma selfie na hora com a câmera frontal para comparar com a foto do seu cadastro." : "Tire sua selfie oficial na hora com a câmera frontal para proteger sua conta de entregador." : "Complete seus dados e tire sua selfie oficial na hora para acessar o App Entregador."
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex-1 w-full flex flex-col",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 w-full max-w-lg mx-auto px-5 py-5 flex flex-col gap-4",
				children: [statusLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-12 text-center space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-8 h-8 text-[#FF6A00] animate-spin mx-auto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-extrabold text-neutral-800",
						children: "Preparando reconhecimento facial..."
					})]
				}) : hasDriverRecord ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-neutral-50 border border-neutral-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold text-neutral-500 uppercase tracking-wide",
										children: "Entregador autenticado"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-extrabold text-neutral-900 truncate",
										children: activeEntregadorNome
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-neutral-500 truncate",
										children: userEmail
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 text-[11px] font-bold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFD6BA] px-2.5 py-1 rounded-lg shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3.5 h-3.5" }), "Selfie"]
							})]
						}),
						!registeredFoto && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900",
							children: "Seu cadastro ainda não tinha uma selfie salva no Firebase. Tire uma selfie nítida do seu rosto agora com a câmera frontal para registrar sua selfie oficial."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaceCameraCapture, {
							value: liveFoto,
							onChange: handlePhotoCaptured,
							title: "Câmera Frontal",
							subtitle: "Centralize seu rosto em um local bem iluminado, sem óculos escuros ou boné.",
							captureLabel: "Tirar Selfie e Confirmar",
							autoStart: true,
							disabled: verifying || Boolean(successMsg),
							hideRetakeButton: true,
							allowGalleryFallback: false
						}, captureSessionKey),
						verifying && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-5 h-5 text-[#FF6A00] animate-spin shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-extrabold text-[#FF6A00]",
								children: "Comparando seu rosto com o cadastro..."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-neutral-600",
								children: "Aguarde alguns segundos enquanto validamos sua identidade."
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
									children: "Acesso bloqueado. Tire uma nova selfie em um ambiente bem iluminado com o mesmo rosto do cadastro."
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleRetry,
								className: "w-full h-11 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4" }), "Tentar de novo"]
							})]
						}),
						generalError && !mismatchError && !verifying && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-red-50 border border-red-200 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-red-700",
								children: generalError
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleRetry,
								className: "w-full h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4" }), "Tentar de novo"]
							})]
						}),
						liveFoto && !verifying && !mismatchError && !generalError && !successMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void runFaceComparison(liveFoto),
								className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), "Confirmar identidade"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleRetry,
								className: "w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }), "Tentar de novo"]
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleCompleteMissingProfile,
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-xs font-semibold text-neutral-800 flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Complete seu perfil de entregador para ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: userEmail }),
								" e tire sua selfie oficial."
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
									placeholder: "WhatsApp / Telefone *",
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
							title: "Selfie Oficial do Cadastro *",
							subtitle: "Tire a selfie na hora com a câmera frontal. Esta foto será salva para confirmar sua identidade nos próximos logins.",
							captureLabel: "Tirar Selfie",
							autoStart: true,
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
							className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50",
							children: regSubmitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4 animate-spin" }), "Salvando cadastro..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), "Salvar Selfie e Entrar"] })
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-auto pt-4 border-t border-neutral-100 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] text-neutral-400",
						children: "Verificação biométrica BTM Food"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onSignOut,
						className: "text-xs font-bold text-neutral-500 hover:text-red-600 inline-flex items-center gap-1 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5" }), "Sair"]
					})]
				})]
			})
		})]
	});
};
export { EntregadorFaceGate };
