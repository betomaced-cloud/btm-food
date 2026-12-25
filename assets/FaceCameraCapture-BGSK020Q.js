import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { B as RefreshCw, Hn as require_react, N as ShieldAlert, Sn as Camera, Tt as ImagePlus, pn as CircleCheck } from "./vendor-icons-C1Ili_c_.js";
import { n as isNativeCameraAvailable, t as captureNativePhoto } from "./native-camera-ic7Vu3xx.js";
import { t as require_jsx_runtime } from "./vendor-react-BJnsqEco.js";
// src/components/FaceCameraCapture.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function fileToCompressedJpeg(file, maxWidth = 560) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Não foi possível ler a imagem selecionada."));
		reader.onload = () => {
			const rawDataUrl = typeof reader.result === "string" ? reader.result : "";
			if (!rawDataUrl) {
				reject(/* @__PURE__ */ new Error("Arquivo de imagem inválido."));
				return;
			}
			const img = new Image();
			img.onerror = () => reject(/* @__PURE__ */ new Error("Formato de imagem não suportado."));
			img.onload = () => {
				const natW = img.naturalWidth || img.width || 480;
				const natH = img.naturalHeight || img.height || 480;
				const scale = Math.min(1, maxWidth / Math.max(natW, natH));
				const canvas = document.createElement("canvas");
				canvas.width = Math.max(64, Math.round(natW * scale));
				canvas.height = Math.max(64, Math.round(natH * scale));
				const ctx = canvas.getContext("2d");
				if (!ctx) {
					resolve(rawDataUrl);
					return;
				}
				ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
				resolve(canvas.toDataURL("image/jpeg", .85));
			};
			img.src = rawDataUrl;
		};
		reader.readAsDataURL(file);
	});
}
var FaceCameraCapture = ({ value, onChange, title = "Reconhecimento Facial (Câmera Frontal)", subtitle = "Olhe diretamente para a câmera frontal em um local iluminado.", captureLabel = "Capturar Rosto", retakeLabel = "Tirar outra foto do rosto", autoStart = true, disabled = false, hideRetakeButton = false, allowGalleryFallback = true }) => {
	const isNative = isNativeCameraAvailable();
	const videoRef = (0, import_react.useRef)(null);
	const streamRef = (0, import_react.useRef)(null);
	const galleryInputRef = (0, import_react.useRef)(null);
	const [cameraActive, setCameraActive] = (0, import_react.useState)(false);
	const [starting, setStarting] = (0, import_react.useState)(false);
	const [cameraError, setCameraError] = (0, import_react.useState)(null);
	const [cameraUnsupported, setCameraUnsupported] = (0, import_react.useState)(false);
	const [processingFile, setProcessingFile] = (0, import_react.useState)(false);
	const startingRef = (0, import_react.useRef)(false);
	const onChangeRef = (0, import_react.useRef)(onChange);
	onChangeRef.current = onChange;
	const stopStream = (0, import_react.useCallback)(() => {
		if (streamRef.current) {
			streamRef.current.getTracks().forEach((track) => track.stop());
			streamRef.current = null;
		}
		if (videoRef.current) videoRef.current.srcObject = null;
		setCameraActive(false);
	}, []);
	const openNativeCamera = (0, import_react.useCallback)(async () => {
		if (disabled || startingRef.current) return;
		startingRef.current = true;
		setCameraError(null);
		setStarting(true);
		try {
			const dataUrl = await captureNativePhoto({
				source: "camera",
				direction: "front",
				maxWidth: 560,
				quality: 85
			});
			if (dataUrl) onChangeRef.current(dataUrl);
		} catch (err) {
			setCameraError(err instanceof Error ? err.message : "Não foi possível abrir a câmera nativa do celular.");
		} finally {
			startingRef.current = false;
			setStarting(false);
		}
	}, [disabled]);
	const startCamera = (0, import_react.useCallback)(async () => {
		if (disabled || startingRef.current) return;
		if (isNative) {
			await openNativeCamera();
			return;
		}
		startingRef.current = true;
		stopStream();
		setCameraError(null);
		setStarting(true);
		try {
			if (typeof navigator === "undefined" || !navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
				setCameraUnsupported(true);
				setCameraError(allowGalleryFallback ? "Seu navegador não suporta a câmera frontal. Use o botão \"Enviar foto da galeria\" abaixo." : "Seu navegador não liberou acesso à câmera frontal. Verifique se o site está em HTTPS e toque em \"Permitir Câmera e Tentar de Novo\".");
				return;
			}
			const streamPromise = navigator.mediaDevices.getUserMedia({
				video: {
					facingMode: { ideal: "user" },
					width: { ideal: 640 },
					height: { ideal: 480 }
				},
				audio: false
			});
			const stream = await new Promise((resolve, reject) => {
				const timer = window.setTimeout(() => {
					reject(/* @__PURE__ */ new Error("CAMERA_TIMEOUT"));
				}, 12e3);
				streamPromise.then((s) => {
					window.clearTimeout(timer);
					resolve(s);
				}, (e) => {
					window.clearTimeout(timer);
					reject(e);
				});
			});
			setCameraUnsupported(false);
			streamRef.current = stream;
			setCameraActive(true);
			if (videoRef.current) {
				videoRef.current.srcObject = stream;
				await videoRef.current.play().catch(() => {});
			}
		} catch (err) {
			const errName = err && typeof err === "object" && "name" in err ? String(err.name ?? "") : "";
			const errMsg = err instanceof Error ? err.message : "";
			const isPermissionDenied = errName === "NotAllowedError" || errName === "PermissionDeniedError" || errName === "SecurityError";
			const isNotFound = errName === "NotFoundError" || errName === "DevicesNotFoundError";
			const isBusy = errName === "NotReadableError" || errName === "TrackStartError";
			setCameraUnsupported(true);
			if (errMsg === "CAMERA_TIMEOUT") setCameraError("A câmera demorou para responder. Permita o uso da câmera no celular e toque em \"Permitir Câmera e Tentar de Novo\".");
			else if (isPermissionDenied) setCameraError("Permissão da câmera bloqueada. Permita o acesso à câmera no celular ou navegador e toque em \"Permitir Câmera e Tentar de Novo\".");
			else if (isNotFound) setCameraError("Nenhuma câmera frontal foi encontrada neste aparelho. Verifique a câmera e tente de novo.");
			else if (isBusy) setCameraError("A câmera está sendo usada por outro aplicativo. Feche o outro app e toque em tentar de novo.");
			else setCameraError(allowGalleryFallback ? "Não foi possível abrir a câmera frontal. Permita o acesso ou clique em \"Enviar foto da galeria\"." : "Não foi possível abrir a câmera frontal. Libere a permissão da câmera no celular e toque em \"Permitir Câmera e Tentar de Novo\".");
			stopStream();
		} finally {
			startingRef.current = false;
			setStarting(false);
		}
	}, [
		allowGalleryFallback,
		disabled,
		isNative,
		openNativeCamera,
		stopStream
	]);
	(0, import_react.useEffect)(() => {
		if (!isNative && autoStart && !value && !disabled) startCamera();
		return () => {
			stopStream();
		};
	}, [
		isNative,
		autoStart,
		value,
		disabled,
		startCamera,
		stopStream
	]);
	(0, import_react.useEffect)(() => {
		if (cameraActive && streamRef.current && videoRef.current) {
			if (videoRef.current.srcObject !== streamRef.current) {
				videoRef.current.srcObject = streamRef.current;
				videoRef.current.play().catch(() => {});
			}
		}
	}, [cameraActive]);
	const handleCapture = () => {
		const video = videoRef.current;
		if (!video || video.videoWidth === 0 || video.videoHeight === 0) {
			setCameraError("Aguarde a imagem da câmera carregar antes de capturar.");
			return;
		}
		const scale = Math.min(1, 540 / video.videoWidth);
		const canvas = document.createElement("canvas");
		canvas.width = Math.round(video.videoWidth * scale);
		canvas.height = Math.round(video.videoHeight * scale);
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.translate(canvas.width, 0);
		ctx.scale(-1, 1);
		ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
		const jpegDataUrl = canvas.toDataURL("image/jpeg", .85);
		stopStream();
		onChange(jpegDataUrl);
	};
	const handleGalleryFileChange = async (event) => {
		if (!allowGalleryFallback) {
			event.target.value = "";
			return;
		}
		const file = event.target.files?.[0];
		event.target.value = "";
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			setCameraError("Selecione um arquivo de imagem válido (JPG ou PNG).");
			return;
		}
		setCameraError(null);
		setProcessingFile(true);
		try {
			const jpegDataUrl = await fileToCompressedJpeg(file, 560);
			stopStream();
			onChange(jpegDataUrl);
		} catch (err) {
			setCameraError(err instanceof Error ? err.message : "Não foi possível carregar a foto da galeria.");
		} finally {
			setProcessingFile(false);
		}
	};
	const handleRetake = () => {
		setCameraError(null);
		setCameraUnsupported(false);
		onChange("");
		if (isNative) {
			openNativeCamera();
			return;
		}
		startCamera();
	};
	const openGalleryPicker = async () => {
		if (!allowGalleryFallback || disabled || processingFile) return;
		if (isNative) {
			setCameraError(null);
			setProcessingFile(true);
			try {
				const dataUrl = await captureNativePhoto({
					source: "photos",
					maxWidth: 560,
					quality: 85
				});
				if (dataUrl) onChange(dataUrl);
			} catch (err) {
				setCameraError(err instanceof Error ? err.message : "Não foi possível abrir a galeria do celular.");
			} finally {
				setProcessingFile(false);
			}
			return;
		}
		galleryInputRef.current?.click();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-[#FFF0E6]/65 border border-[#FFD6BA] rounded-2xl p-4 space-y-3",
		children: [
			allowGalleryFallback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: galleryInputRef,
				type: "file",
				accept: "image/*",
				onChange: (e) => void handleGalleryFileChange(e),
				className: "hidden"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-extrabold text-[#FF6A00] flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" }), title]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-neutral-600 mt-0.5",
					children: subtitle
				})] }), value && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3" }), "Foto capturada"]
				})]
			}),
			value ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative w-full max-w-[260px] mx-auto aspect-[4/3] rounded-2xl overflow-hidden border-2 border-emerald-500 bg-black shadow-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: value,
						alt: "Foto do rosto capturada",
						className: "w-full h-full object-cover"
					})
				}), !hideRetakeButton && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: disabled || starting,
					onClick: handleRetake,
					className: "w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }), starting ? "Abrindo câmera..." : retakeLabel]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative w-full max-w-[300px] mx-auto aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-900 border-2 border-[#FF6A00]/40 flex items-center justify-center",
						children: cameraActive && !isNative ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							ref: videoRef,
							autoPlay: true,
							playsInline: true,
							muted: true,
							className: "w-full h-full object-cover scale-x-[-1]"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pointer-events-none absolute inset-0 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-36 h-44 rounded-full border-2 border-dashed border-white/80 shadow-[0_0_0_9999px_rgba(0,0,0,0.28)]" })
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 text-center text-white/85 text-xs space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-7 h-7 mx-auto text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: starting ? "Abrindo câmera do celular..." : isNative ? "Toque abaixo para liberar a permissão e abrir a câmera nativa do celular" : cameraUnsupported ? "Câmera frontal indisponível neste navegador" : "Clique abaixo para abrir a câmera frontal" })]
						})
					}),
					cameraError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800 flex items-start gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 shrink-0 mt-0.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cameraError })]
					}),
					cameraActive && !isNative ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled,
							onClick: handleCapture,
							className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" }), captureLabel]
						}), allowGalleryFallback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: disabled || processingFile,
							onClick: () => void openGalleryPicker(),
							className: "w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-neutral-700 text-xs font-bold inline-flex items-center justify-center gap-2 disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "w-4 h-4 text-[#FF6A00]" }), processingFile ? "Carregando foto..." : "Enviar foto da galeria"]
						})]
					}) : !isNative && cameraUnsupported && allowGalleryFallback ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: disabled || processingFile,
							onClick: () => void openGalleryPicker(),
							className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "w-4 h-4" }), processingFile ? "Carregando foto..." : "Enviar foto da galeria"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: disabled || starting,
							onClick: () => void startCamera(),
							className: "w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-bold inline-flex items-center justify-center gap-2 disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" }), starting ? "Iniciando câmera..." : "Tentar abrir câmera frontal"]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: disabled || starting,
							onClick: () => void startCamera(),
							className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" }), starting ? "Abrindo câmera..." : cameraError ? "Permitir Câmera e Tentar de Novo" : isNative ? "Abrir Câmera do Celular" : "Abrir Câmera Frontal"]
						}), allowGalleryFallback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: disabled || processingFile,
							onClick: () => void openGalleryPicker(),
							className: "w-full h-10 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-neutral-700 text-xs font-bold inline-flex items-center justify-center gap-2 disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "w-4 h-4 text-[#FF6A00]" }), processingFile ? "Carregando foto..." : "Enviar foto da galeria"]
						})]
					})
				]
			})
		]
	});
};
export { FaceCameraCapture };
