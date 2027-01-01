import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { C as Trash2, Ct as LoaderCircle, F as ShieldAlert, Fn as Box, Ft as Headphones, Gn as ArrowRight, H as RefreshCw, Ht as Flag, I as Settings, It as HardDrive, J as Plus, Kn as ArrowLeft, Kt as Eye, N as ShoppingBag, Nn as Bug, O as Sun, P as ShieldCheck, Qt as Download, R as Search, Rt as Gift, St as LocateFixed, Un as ArrowUp, V as RotateCcw, Xn as require_react, Xt as Earth, Y as Play, an as CornerUpLeft, at as Minimize2, bn as CircleCheck, d as Volume2, en as Delete, ft as Maximize2, h as User, i as Wrench, in as CornerUpRight, it as Minus, kn as Camera, l as Wallet, mn as Clock, mt as MapPin, nt as Motorbike, o as Wifi, qt as EyeOff, r as X, rt as Moon, s as WifiOff, sn as Compass, tt as Navigation, un as CloudRain, x as TriangleAlert, xt as LocateOff, yt as Lock, zn as BellRing, zt as Funnel } from "./vendor-icons-CWGYxHAT.js";
import { A as DRIVER_VEHICLE_OPTIONS, An as parseDispatchTimeoutRules, Bt as getPedidoAdmFinalizacaoInfo, Cn as orderBatchDeliveriesByProximity, D as DRIVER_GPS_STORE_BLOCKED_MSG, En as parseCaixaMovimentacoes, Ft as getDriverVehicleDisplayLabel, Gn as getEffectiveDriverStatus, It as getEffectiveDriverMaxKm, Mn as parseGfoodPlatformRules, O as DRIVER_RETRY_ALONE_MS, Ot as fromCents, Pt as getDriverActiveBatchOrders, Rn as toCents, St as formatDateTime, T as DRIVER_CALL_TIMEOUT_MS, Yn as isValidNonZeroCoords, Yt as getVehicleMaxKm, Zt as haversineKm, _t as formatBRL, cn as isSafeExternalUrl, gn as maskCpf, in as isPedidoConfirmedPaid, jn as parseDriverVehicleChangeRequests, lt as canDriverAcceptBatchOrder, nt as calculateBatchAdditionalOrderPayout, qn as isDriverHeartbeatFresh, qt as getProximityDispatchQueue, r as ALEGRE_ES_CENTER, st as calculateStoreWaitFee, wn as parseAtendimentoSaldoMovs, yn as normalizeDriverVehicleType } from "./btm-BUD3lQvv.js";
import { a as startDriverBackgroundKeepAlive, c as unlockDriverAudio, i as showDriverBackgroundNotification, n as playDriverNewRideAlert, o as stopDriverAlert, r as preloadDriverAlertAudio, s as stopDriverBackgroundKeepAlive } from "./driverAlertAudio-BE4UwDDS.js";
import { Bt as computeRemainingPolylineKm, Ft as resolveMaintenanceForLocation, Vt as decodePolyline6, _t as OFFLINE_PACKAGE_UPDATED_EVENT, c as enableDriverPushNotifications, cn as normalizeDeliveryPin4, d as syncDriverPushSubscriptionIfAllowed, dn as isProtectedAdminEmailAccount, fn as isProtectedAdminEmailSync, in as DELIVERY_PIN_ERROR_MSG, jt as EMPTY_MAINTENANCE_CONFIG, l as getPushPermissionState, ln as verifyDeliveryPinHash, on as canDriverSeeCustomerName, sn as extractPedidoPinHash, u as pingDriverServiceWorkerKeepAlive, vt as getOfflineDeliveryPackage, yt as prefetchDeliveryOfflinePackage, zt as computePolylineLengthKm } from "./vite-entry-4NkWDu0c.js";
import { o as auth } from "./firebase-NJ3-ie6g.js";
import { _ as resolveCityToOfflineRegion, a as downloadCityMapPack, b as Zp, c as formatBytesShort, d as isMapPackOutdated, f as listDownloadedMapPacks, g as removeCityMapPack, h as registerBtmMapProtocols, i as buildBtmMapStyle, l as formatManeuverDistance, m as prepareMapLibreWorker, n as autoUpdateOutdatedMapPacksIfOnline, o as fetchAllBrazilCities, r as buildAvailableOfflineCities, s as fetchOrLoadCachedRoute, t as BRAZIL_STATES, u as getSavedDriverMapTheme, v as saveDriverMapTheme, x as aA, y as Hk } from "./offline-map-packs-DNaATv4K.js";
import { n as OrderChatBox, t as EmailVerificationModal } from "./EmailVerificationModal-_yZrZtgU.js";
import { t as require_jsx_runtime } from "./vendor-react-D2INy1bo.js";
import { n as isNativeCameraAvailable, t as captureNativePhoto } from "./native-camera-BlpM1YV5.js";
/* empty css                     */
import { _ as preloadAllLendarioAudios, a as prefetchAllZeComeiaVoices, c as setDriverGpsVoicePersona, d as speakFemaleGpsInstruction, f as speakLendarioDriverEvent, g as getLendarioManeuverClip, i as installOfflineFemaleVoicePack, l as speakDriverPersonaDeliveryCompleted, m as stopGpsVoiceSpeech, n as buildNavigationVoicePhrase, o as preloadFemaleGpsVoices, p as speakZeComeiaGpsEvent, r as getZeComeiaManeuverEvent, s as readGpsVoiceConfig, t as GPS_VOICE_CONFIG_EVENT, u as speakDriverVoiceSample } from "./gps-voice-navigation-CKJ8yZ15.js";
// src/components/OfflineDeliveryPinModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var OfflineDeliveryPinModal = ({ open, pedido, isOnline, busy = false, onClose, onConfirmDelivery }) => {
	const [digits, setDigits] = (0, import_react.useState)("");
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [shakeTick, setShakeTick] = (0, import_react.useState)(0);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [successSummary, setSuccessSummary] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (open) {
			setDigits("");
			setErrorMsg(null);
			setSubmitting(false);
			setSuccessSummary(null);
		}
	}, [open, pedido?.id]);
	const resolveHiddenPinHash = (0, import_react.useCallback)(() => {
		if (!pedido) return "";
		const fromPedido = extractPedidoPinHash(pedido);
		if (fromPedido) return fromPedido;
		return getOfflineDeliveryPackage(pedido.id)?.codigoEntregaHash || "";
	}, [pedido]);
	const triggerPinError = (0, import_react.useCallback)((msg = DELIVERY_PIN_ERROR_MSG) => {
		setErrorMsg(msg);
		setShakeTick((n) => n + 1);
		if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") try {
			navigator.vibrate([
				70,
				50,
				70
			]);
		} catch {}
	}, []);
	const handleSubmitPin = (0, import_react.useCallback)(async (candidateRaw) => {
		if (!pedido || submitting || busy) return;
		const pin4 = normalizeDeliveryPin4(candidateRaw ?? digits);
		if (pin4.length !== 4) {
			triggerPinError(DELIVERY_PIN_ERROR_MSG);
			return;
		}
		const expectedHash = resolveHiddenPinHash();
		if (expectedHash && !verifyDeliveryPinHash(pedido.id, pin4, expectedHash)) {
			triggerPinError(DELIVERY_PIN_ERROR_MSG);
			setDigits("");
			return;
		}
		setSubmitting(true);
		setErrorMsg(null);
		try {
			const result = await onConfirmDelivery(pin4);
			if (result.ok && result.summary) {
				if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") try {
					navigator.vibrate(120);
				} catch {}
				setSuccessSummary(result.summary);
			} else {
				triggerPinError(result.error || "Código incorreto, tente novamente");
				setDigits("");
			}
		} catch (err) {
			triggerPinError(err instanceof Error && err.message ? err.message : DELIVERY_PIN_ERROR_MSG);
			setDigits("");
		} finally {
			setSubmitting(false);
		}
	}, [
		pedido,
		submitting,
		busy,
		digits,
		resolveHiddenPinHash,
		onConfirmDelivery,
		triggerPinError
	]);
	const handleDigitPress = (0, import_react.useCallback)((d) => {
		if (submitting || busy || successSummary) return;
		setErrorMsg(null);
		setDigits((prev) => {
			if (prev.length >= 4) return prev;
			return prev + d;
		});
	}, [
		submitting,
		busy,
		successSummary
	]);
	const handleBackspace = (0, import_react.useCallback)(() => {
		if (submitting || busy || successSummary) return;
		setErrorMsg(null);
		setDigits((prev) => prev.slice(0, -1));
	}, [
		submitting,
		busy,
		successSummary
	]);
	const handleClear = (0, import_react.useCallback)(() => {
		if (submitting || busy || successSummary) return;
		setErrorMsg(null);
		setDigits("");
	}, [
		submitting,
		busy,
		successSummary
	]);
	(0, import_react.useEffect)(() => {
		if (!open || successSummary) return;
		const onKeyDown = (e) => {
			if (e.key >= "0" && e.key <= "9") {
				e.preventDefault();
				handleDigitPress(e.key);
			} else if (e.key === "Backspace") {
				e.preventDefault();
				handleBackspace();
			} else if (e.key === "Enter" && digits.length === 4) {
				e.preventDefault();
				handleSubmitPin(digits);
			} else if (e.key === "Escape") {
				e.preventDefault();
				onClose();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		open,
		successSummary,
		digits,
		handleDigitPress,
		handleBackspace,
		handleSubmitPin,
		onClose
	]);
	if (!open) return null;
	if (successSummary) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[90] bg-emerald-600 text-white flex flex-col justify-between px-5 pt-8 pb-8 sm:px-8",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Entrega concluída com sucesso",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-md mx-auto w-full flex items-center justify-between text-emerald-100 text-xs font-bold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["BTM Food · Pedido #", successSummary.pedidoId] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: successSummary.offlinePending ? "Salvo no celular" : "Sincronizado" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-md mx-auto w-full flex flex-col items-center text-center space-y-5 my-auto py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-24 h-24 rounded-full bg-white/15 border-2 border-white/40 flex items-center justify-center shadow-lg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
							className: "w-14 h-14 text-white",
							strokeWidth: 2.4
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-3xl sm:text-4xl font-black tracking-tight leading-tight",
							children: "Entrega concluída com sucesso!"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm sm:text-base text-emerald-50 font-medium",
							children: [
								"Código confirmado com ",
								successSummary.clienteNome,
								"."
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full rounded-2xl bg-emerald-700/60 border border-white/20 px-5 py-4 space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold uppercase tracking-wider text-emerald-100",
								children: "Valor adicionado ao seu saldo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-3xl font-black font-mono-num text-white",
								children: ["+ ", formatBRL(successSummary.totalRecebido)]
							}),
							Number(successSummary.taxaEsperaLoja ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-emerald-100 font-medium",
								children: [
									"Entrega ",
									formatBRL(successSummary.valorEntregador),
									" + espera",
									" ",
									formatBRL(successSummary.taxaEsperaLoja ?? "0.00")
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-emerald-50/95 max-w-xs leading-relaxed font-medium",
						children: successSummary.offlinePending ? "Sem sinal no momento: a conclusão foi salva com segurança no celular e será enviada automaticamente assim que a internet voltar." : successSummary.remainingStopsCount > 0 ? `Você ainda tem ${successSummary.remainingStopsCount} ${successSummary.remainingStopsCount === 1 ? "entrega restante" : "entregas restantes"} nesta rota.` : "Entrega registrada no sistema. Você já está liberado para o próximo pedido."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-md mx-auto w-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "w-full h-14 rounded-2xl bg-white hover:bg-emerald-50 active:scale-[0.99] text-emerald-800 text-base font-black shadow-lg transition-all cursor-pointer",
					children: successSummary.remainingStopsCount > 0 ? "Ir para próxima entrega" : "Continuar"
				})
			})
		]
	});
	if (!pedido) return null;
	const isCashPayment = pedido.formaPagamento === "DINHEIRO";
	const canConfirm = digits.length === 4 && !submitting && !busy;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[90] bg-[#FFF8F3] flex flex-col justify-between overflow-y-auto",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Código de entrega do cliente",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shrink-0",
				children: [!isOnline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-red-600 text-white px-4 py-2 flex items-center justify-center gap-2 text-xs font-bold leading-snug",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Você está sem internet. Conclua a entrega e volte para área com cobertura." })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-gradient-to-br from-[#FF7D1F] via-[#FF6A00] to-[#D94D00] text-white px-4 pt-4 pb-5 shadow-md",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-md mx-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-extrabold uppercase tracking-wider text-white/95 truncate",
									children: ["Código de Entrega · Pedido #", pedido.id]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								disabled: submitting,
								"aria-label": "Voltar para entrega",
								className: "w-11 h-11 -mr-2 rounded-full hover:bg-white/15 active:bg-white/25 flex items-center justify-center transition-colors cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5 text-white" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-black leading-tight truncate",
									children: pedido.clienteNome || "Cliente"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-white/90 font-medium flex items-start gap-1.5 leading-snug",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "line-clamp-2",
										children: pedido.enderecoEntrega
									})]
								}),
								isCashPayment && Number(pedido.valorTotal) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-black text-amber-100 pt-1",
									children: ["Cobrar em dinheiro: ", formatBRL(pedido.valorTotal)]
								})
							]
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 flex flex-col justify-center px-5 py-4 max-w-md mx-auto w-full",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center space-y-1.5 mb-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base sm:text-lg font-black text-neutral-900",
							children: "Peça o código de 4 números ao cliente"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-medium text-neutral-600 flex items-center justify-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "O código fica visível apenas na tela do cliente" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-4 gap-3 max-w-[280px] mx-auto w-full",
						"aria-live": "polite",
						children: [
							0,
							1,
							2,
							3
						].map((slot) => {
							const char = digits[slot] ?? "";
							const isActive = slot === digits.length && !errorMsg;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `h-16 rounded-2xl border-2 flex items-center justify-center font-mono-num text-3xl font-black transition-all select-none ${errorMsg ? "border-red-500 bg-red-50 text-red-700" : char ? "border-[#FF6A00] bg-white text-neutral-950 shadow-sm" : isActive ? "border-[#FF6A00] bg-white ring-4 ring-[#FF6A00]/15 text-neutral-400" : "border-[#FFD6BA] bg-white/80 text-neutral-300"}`,
								children: char || "•"
							}, slot);
						})
					}, shakeTick),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-h-[32px] mt-3 flex items-center justify-center text-center",
						children: errorMsg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "text-sm font-extrabold text-red-600 px-3 py-1",
							children: errorMsg
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-neutral-500",
							children: digits.length === 4 ? "Toque em Confirmar Entrega abaixo" : `Digite os 4 números (${digits.length}/4)`
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0 bg-white border-t border-[#FFE2CC] px-4 pt-3 pb-6 shadow-[0_-8px_24px_rgba(255,106,0,0.06)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md mx-auto space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2.5",
						children: [
							[
								"1",
								"2",
								"3",
								"4",
								"5",
								"6",
								"7",
								"8",
								"9"
							].map((num) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: submitting || busy,
								onClick: () => handleDigitPress(num),
								className: "h-14 rounded-2xl bg-[#FFF6EF] hover:bg-[#FFEBDD] active:bg-[#FFD9BD] active:scale-[0.97] text-neutral-950 font-mono-num text-2xl font-black transition-all cursor-pointer select-none disabled:opacity-50",
								children: num
							}, num)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: submitting || busy || digits.length === 0,
								onClick: handleClear,
								className: "h-14 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-[0.97] text-neutral-700 text-xs font-extrabold uppercase tracking-wide transition-all cursor-pointer select-none disabled:opacity-40",
								children: "Limpar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: submitting || busy,
								onClick: () => handleDigitPress("0"),
								className: "h-14 rounded-2xl bg-[#FFF6EF] hover:bg-[#FFEBDD] active:bg-[#FFD9BD] active:scale-[0.97] text-neutral-950 font-mono-num text-2xl font-black transition-all cursor-pointer select-none disabled:opacity-50",
								children: "0"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: submitting || busy || digits.length === 0,
								onClick: handleBackspace,
								"aria-label": "Apagar último número",
								className: "h-14 rounded-2xl bg-neutral-100 hover:bg-neutral-200 active:scale-[0.97] text-neutral-800 flex items-center justify-center transition-all cursor-pointer select-none disabled:opacity-40",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delete, { className: "w-6 h-6" })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: !canConfirm,
						onClick: () => void handleSubmitPin(digits),
						className: "w-full h-14 rounded-2xl bg-[#FF6A00] hover:bg-[#E65F00] active:scale-[0.99] text-white text-base font-black shadow-md shadow-[#FF6A00]/25 transition-all disabled:opacity-45 disabled:shadow-none cursor-pointer flex items-center justify-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 shrink-0" }), submitting || busy ? "Validando..." : "Confirmar Entrega"]
					})]
				})
			})
		]
	});
};
// src/components/GiftDoorPhotoModal.tsx
function compressImageFileToJpeg(file, maxWidth = 720) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Não foi possível ler a imagem da câmera."));
		reader.onload = () => {
			const src = typeof reader.result === "string" ? reader.result : "";
			if (!src) {
				reject(/* @__PURE__ */ new Error("Imagem vazia."));
				return;
			}
			const img = new Image();
			img.onerror = () => reject(/* @__PURE__ */ new Error("Não foi possível processar a foto tirada."));
			img.onload = () => {
				const natW = img.naturalWidth || img.width || 640;
				const natH = img.naturalHeight || img.height || 640;
				const scale = Math.min(1, maxWidth / Math.max(natW, natH));
				const canvas = document.createElement("canvas");
				canvas.width = Math.max(64, Math.round(natW * scale));
				canvas.height = Math.max(64, Math.round(natH * scale));
				const ctx = canvas.getContext("2d");
				if (!ctx) {
					reject(/* @__PURE__ */ new Error("Navegador sem suporte para compactar a foto."));
					return;
				}
				ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
				let dataUrl = canvas.toDataURL("image/jpeg", .72);
				if (dataUrl.length > 26e4) dataUrl = canvas.toDataURL("image/jpeg", .55);
				if (dataUrl.length > 28e4) dataUrl = canvas.toDataURL("image/jpeg", .42);
				resolve(dataUrl);
			};
			img.src = src;
		};
		reader.readAsDataURL(file);
	});
}
function ensureCompactJpeg(dataUrl, maxWidth = 720) {
	if (dataUrl.length <= 26e4) return Promise.resolve(dataUrl);
	return new Promise((resolve) => {
		const img = new Image();
		img.onerror = () => resolve(dataUrl);
		img.onload = () => {
			const natW = img.naturalWidth || img.width || 640;
			const natH = img.naturalHeight || img.height || 640;
			const scale = Math.min(1, maxWidth / Math.max(natW, natH));
			const canvas = document.createElement("canvas");
			canvas.width = Math.max(64, Math.round(natW * scale));
			canvas.height = Math.max(64, Math.round(natH * scale));
			const ctx = canvas.getContext("2d");
			if (!ctx) {
				resolve(dataUrl);
				return;
			}
			ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
			let next = canvas.toDataURL("image/jpeg", .55);
			if (next.length > 27e4) next = canvas.toDataURL("image/jpeg", .4);
			resolve(next);
		};
		img.src = dataUrl;
	});
}
var GiftDoorPhotoModal = ({ open, pedido, busy, lat, lng, onClose, onConfirmDelivered }) => {
	const fileInputRef = (0, import_react.useRef)(null);
	const submitLockRef = (0, import_react.useRef)(false);
	const [photoDataUrl, setPhotoDataUrl] = (0, import_react.useState)("");
	const [capturedAtIso, setCapturedAtIso] = (0, import_react.useState)("");
	const [photoBusy, setPhotoBusy] = (0, import_react.useState)(false);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!open) {
			setPhotoDataUrl("");
			setCapturedAtIso("");
			setPhotoBusy(false);
			setSubmitting(false);
			setError(null);
			submitLockRef.current = false;
		}
	}, [open, pedido?.id]);
	if (!open || !pedido) return null;
	const handleTakePhoto = async () => {
		setError(null);
		if (isNativeCameraAvailable()) {
			setPhotoBusy(true);
			try {
				const raw = await captureNativePhoto({
					source: "camera",
					direction: "rear",
					maxWidth: 720,
					quality: 75
				});
				if (raw) {
					const compact = await ensureCompactJpeg(raw, 720);
					setPhotoDataUrl(compact);
					setCapturedAtIso((/* @__PURE__ */ new Date()).toISOString());
				}
			} catch (err) {
				setError(err instanceof Error ? err.message : "Não foi possível abrir a câmera.");
			} finally {
				setPhotoBusy(false);
			}
			return;
		}
		fileInputRef.current?.click();
	};
	const handleFileChange = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setError(null);
		setPhotoBusy(true);
		try {
			const compact = await compressImageFileToJpeg(file, 720);
			setPhotoDataUrl(compact);
			setCapturedAtIso((/* @__PURE__ */ new Date()).toISOString());
		} catch (err) {
			setError(err instanceof Error ? err.message : "Erro ao processar a foto selecionada.");
		} finally {
			setPhotoBusy(false);
		}
	};
	const handleSubmit = async () => {
		if (!photoDataUrl) {
			setError("Tire uma foto na porta do cliente antes de confirmar a entrega.");
			return;
		}
		if (submitLockRef.current || submitting || busy) return;
		submitLockRef.current = true;
		setSubmitting(true);
		setError(null);
		try {
			if (!await onConfirmDelivered({
				fotoDataUrl: photoDataUrl,
				capturedAtIso: capturedAtIso || (/* @__PURE__ */ new Date()).toISOString(),
				lat,
				lng
			})) {
				setError("Não foi possível confirmar a entrega do brinde agora. Tente novamente.");
				submitLockRef.current = false;
			}
		} catch (err) {
			setError(err instanceof Error ? err.message : "Erro ao enviar a foto da entrega.");
			submitLockRef.current = false;
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[80] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4",
		onClick: () => !submitting && !busy && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			className: "w-full max-w-md bg-white rounded-3xl border border-[#FFD6BA] shadow-2xl overflow-hidden max-h-[92dvh] flex flex-col",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-r from-[#FF6A00] to-[#EA580C] text-white px-5 py-4 flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-black truncate",
							children: ["Entregar Brinde BTM · Pedido #", pedido.id]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-white/90 truncate",
							children: "Sem código · Foto obrigatória na porta do cliente"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: submitting || busy,
					onClick: onClose,
					"aria-label": "Fechar",
					className: "w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 space-y-4 overflow-y-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 text-xs text-slate-800 space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-extrabold text-[#C24A00]",
							children: "Brinde pago pelo BTM Food (cliente não paga nada)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-slate-600",
							children: "Tire uma foto nítida na porta/portão do cliente mostrando o local da entrega. A foto, o horário e sua localização serão registrados automaticamente."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: fileInputRef,
						type: "file",
						accept: "image/*",
						capture: "environment",
						className: "hidden",
						onChange: (e) => void handleFileChange(e)
					}),
					photoDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative rounded-2xl overflow-hidden border-2 border-emerald-400 bg-slate-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: photoDataUrl,
								alt: "Foto da entrega na porta",
								className: "w-full max-h-64 object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "absolute top-2 left-2 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold inline-flex items-center gap-1 shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3" }), "Foto registrada"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 text-[11px] text-slate-600",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#FF6A00]" }), lat !== null && lng !== null ? `GPS: ${lat.toFixed(5)}, ${lng.toFixed(5)}` : "Localização atual será anexada"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: photoBusy || submitting || busy,
								onClick: () => void handleTakePhoto(),
								className: "text-[#FF6A00] font-extrabold inline-flex items-center gap-1 hover:underline cursor-pointer disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3 h-3" }), "Tirar outra"]
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: photoBusy || submitting || busy,
						onClick: () => void handleTakePhoto(),
						className: "w-full py-9 rounded-2xl border-2 border-dashed border-[#FF6A00]/60 bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60",
						children: photoBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-8 h-8 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-extrabold",
							children: "Abrindo câmera..."
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-9 h-9" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-black",
								children: "Tirar Foto na Porta do Cliente"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-slate-600 font-semibold",
								children: "Obrigatória para concluir o brinde"
							})
						] })
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: !photoDataUrl || photoBusy || submitting || busy,
						onClick: () => void handleSubmit(),
						className: "w-full h-13 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-black inline-flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
						children: submitting || busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), "Confirmando entrega..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5" }), "Entreguei o brinde"] })
					})
				]
			})]
		})
	});
};
// src/components/EntregadorRunMap.tsx
var ROUTE_ACTIVE_SOURCE = "btm-route-active";
var ROUTE_NEXT_SOURCE = "btm-route-next";
function quantizeCoord(coord) {
	if (!coord || !Number.isFinite(coord.lat) || !Number.isFinite(coord.lng)) return "";
	return `${Math.round(coord.lat * 2500) / 2500},${Math.round(coord.lng * 2500) / 2500}`;
}
function normalizeDeg(deg) {
	return (deg % 360 + 360) % 360;
}
function computeBearingDeg(from, to) {
	const lat1 = from.lat * Math.PI / 180;
	const lat2 = to.lat * Math.PI / 180;
	const dLng = (to.lng - from.lng) * Math.PI / 180;
	const y = Math.sin(dLng) * Math.cos(lat2);
	const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
	return normalizeDeg(Math.atan2(y, x) * 180 / Math.PI);
}
function lerpAngleDeg(current, target, factor) {
	return normalizeDeg(current + (((target - current) % 360 + 540) % 360 - 180) * factor);
}
var SVG_NS = "http://www.w3.org/2000/svg";
function svgNode(tag, attrs, text) {
	const node = document.createElementNS(SVG_NS, tag);
	for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
	if (text !== void 0) node.textContent = text;
	return node;
}
function createMotoMarkerElement() {
	const el = document.createElement("div");
	el.className = "btm-moto-marker";
	el.style.width = "54px";
	el.style.height = "64px";
	el.style.display = "flex";
	el.style.alignItems = "center";
	el.style.justifyContent = "center";
	el.style.pointerEvents = "none";
	const svg = svgNode("svg", {
		width: "54",
		height: "64",
		viewBox: "0 0 54 64",
		fill: "none"
	});
	svg.style.filter = "drop-shadow(0 5px 8px rgba(0,0,0,0.38))";
	const defs = svgNode("defs", {});
	const grad = svgNode("linearGradient", {
		id: "btmHeadlightGlow",
		x1: "27",
		y1: "2",
		x2: "27",
		y2: "19",
		gradientUnits: "userSpaceOnUse"
	});
	grad.appendChild(svgNode("stop", {
		offset: "0%",
		"stop-color": "#FF9E44",
		"stop-opacity": "0"
	}));
	grad.appendChild(svgNode("stop", {
		offset: "100%",
		"stop-color": "#FF6A00",
		"stop-opacity": "0.55"
	}));
	defs.appendChild(grad);
	svg.appendChild(defs);
	svg.appendChild(svgNode("path", {
		d: "M27 2 L14 19 L40 19 Z",
		fill: "url(#btmHeadlightGlow)"
	}));
	svg.appendChild(svgNode("circle", {
		cx: "27",
		cy: "34",
		r: "22",
		fill: "#FF6A00",
		"fill-opacity": "0.16",
		stroke: "#FF6A00",
		"stroke-opacity": "0.45",
		"stroke-width": "1.5"
	}));
	svg.appendChild(svgNode("rect", {
		x: "24",
		y: "10",
		width: "6",
		height: "11",
		rx: "3",
		fill: "#1F242D",
		stroke: "#FFFFFF",
		"stroke-width": "1"
	}));
	svg.appendChild(svgNode("ellipse", {
		cx: "27",
		cy: "17.5",
		rx: "3.8",
		ry: "2.2",
		fill: "#FFF7D6",
		stroke: "#FF6A00",
		"stroke-width": "1"
	}));
	svg.appendChild(svgNode("path", {
		d: "M14 23 C19 20, 35 20, 40 23",
		stroke: "#1F242D",
		"stroke-width": "3.2",
		"stroke-linecap": "round"
	}));
	svg.appendChild(svgNode("circle", {
		cx: "14",
		cy: "23",
		r: "2.2",
		fill: "#FF6A00",
		stroke: "#1F242D",
		"stroke-width": "1"
	}));
	svg.appendChild(svgNode("circle", {
		cx: "40",
		cy: "23",
		r: "2.2",
		fill: "#FF6A00",
		stroke: "#1F242D",
		"stroke-width": "1"
	}));
	svg.appendChild(svgNode("path", {
		d: "M20 21 C20 17, 34 17, 34 21 L33 35 C33 38, 21 38, 21 35 Z",
		fill: "#FF6A00",
		stroke: "#FFFFFF",
		"stroke-width": "1.4"
	}));
	svg.appendChild(svgNode("rect", {
		x: "23.5",
		y: "49",
		width: "7",
		height: "11",
		rx: "3.5",
		fill: "#1F242D",
		stroke: "#FFFFFF",
		"stroke-width": "1"
	}));
	svg.appendChild(svgNode("ellipse", {
		cx: "27",
		cy: "31",
		rx: "8.5",
		ry: "5.5",
		fill: "#262A34",
		stroke: "#FFFFFF",
		"stroke-width": "1"
	}));
	svg.appendChild(svgNode("circle", {
		cx: "27",
		cy: "29.5",
		r: "5.5",
		fill: "#FF7D1F",
		stroke: "#FFFFFF",
		"stroke-width": "1.4"
	}));
	svg.appendChild(svgNode("path", {
		d: "M23.5 26.5 C25.5 25, 28.5 25, 30.5 26.5",
		stroke: "#1F242D",
		"stroke-width": "2",
		"stroke-linecap": "round"
	}));
	svg.appendChild(svgNode("rect", {
		x: "17",
		y: "37",
		width: "20",
		height: "16",
		rx: "3.5",
		fill: "#FF5500",
		stroke: "#FFFFFF",
		"stroke-width": "1.8"
	}));
	svg.appendChild(svgNode("rect", {
		x: "19.5",
		y: "40",
		width: "15",
		height: "2.6",
		rx: "1.2",
		fill: "#FFE066"
	}));
	svg.appendChild(svgNode("rect", {
		x: "21",
		y: "45",
		width: "12",
		height: "4.5",
		rx: "1.4",
		fill: "#FFFFFF",
		"fill-opacity": "0.92"
	}));
	svg.appendChild(svgNode("text", {
		x: "27",
		y: "48.5",
		"text-anchor": "middle",
		"font-size": "4.4",
		"font-weight": "900",
		"font-family": "system-ui, sans-serif",
		fill: "#FF5500"
	}, "BTM"));
	el.appendChild(svg);
	return el;
}
function createPinMarkerElement(params) {
	const { label, variant, stopBadge } = params;
	const isStore = variant === "store";
	const isUpcoming = variant === "upcoming";
	const isSearch = variant === "search";
	const el = document.createElement("div");
	el.style.display = "flex";
	el.style.flexDirection = "column";
	el.style.alignItems = "center";
	el.style.pointerEvents = "none";
	el.style.transform = "translateY(-14px)";
	const badge = document.createElement("span");
	badge.textContent = stopBadge ? `${stopBadge}ª · ${label}` : label;
	badge.style.maxWidth = "144px";
	badge.style.overflow = "hidden";
	badge.style.textOverflow = "ellipsis";
	badge.style.whiteSpace = "nowrap";
	badge.style.fontSize = "10px";
	badge.style.fontWeight = "800";
	badge.style.padding = "3px 7px";
	badge.style.borderRadius = "8px";
	badge.style.marginBottom = "4px";
	badge.style.boxShadow = "0 3px 10px rgba(0,0,0,0.28)";
	if (isStore) {
		badge.style.background = "#FFFFFF";
		badge.style.color = "#D94D00";
		badge.style.border = "1.5px solid #FF6A00";
	} else if (isSearch) {
		badge.style.background = "#1A1622";
		badge.style.color = "#FFFFFF";
		badge.style.border = "1.5px solid #FF6A00";
	} else if (isUpcoming) {
		badge.style.background = "#FF6A00";
		badge.style.color = "#FFFFFF";
		badge.style.border = "1.5px solid #FFFFFF";
	} else {
		badge.style.background = "#059669";
		badge.style.color = "#FFFFFF";
		badge.style.border = "1.5px solid #FFFFFF";
	}
	const pin = document.createElement("div");
	pin.style.width = "30px";
	pin.style.height = "30px";
	pin.style.borderRadius = isStore ? "10px" : "999px";
	pin.style.display = "flex";
	pin.style.alignItems = "center";
	pin.style.justifyContent = "center";
	pin.style.boxShadow = "0 4px 12px rgba(0,0,0,0.34)";
	pin.style.border = "2.5px solid #FFFFFF";
	if (isStore) {
		pin.style.background = "#FF6A00";
		const icon = svgNode("svg", {
			width: "15",
			height: "15",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "#FFFFFF",
			"stroke-width": "2.4",
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		});
		for (const d of [
			"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7",
			"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",
			"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4",
			"M2 7h20"
		]) icon.appendChild(svgNode("path", { d }));
		pin.appendChild(icon);
	} else if (isSearch) {
		pin.style.background = "#1A1622";
		pin.style.border = "2.5px solid #FF6A00";
		const icon = svgNode("svg", {
			width: "15",
			height: "15",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "#FFFFFF",
			"stroke-width": "2.4",
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		});
		icon.appendChild(svgNode("path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }));
		icon.appendChild(svgNode("circle", {
			cx: "12",
			cy: "10",
			r: "3"
		}));
		pin.appendChild(icon);
	} else if (stopBadge) {
		pin.style.background = isUpcoming ? "#FF6A00" : "#059669";
		pin.style.color = "#FFFFFF";
		pin.style.fontSize = "13px";
		pin.style.fontWeight = "900";
		pin.textContent = String(stopBadge);
	} else {
		pin.style.background = "#059669";
		const icon = svgNode("svg", {
			width: "15",
			height: "15",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "#FFFFFF",
			"stroke-width": "2.4",
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		});
		icon.appendChild(svgNode("path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }));
		icon.appendChild(svgNode("path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }));
		pin.appendChild(icon);
	}
	const tip = document.createElement("div");
	tip.style.width = "0";
	tip.style.height = "0";
	tip.style.borderLeft = "6px solid transparent";
	tip.style.borderRight = "6px solid transparent";
	tip.style.borderTop = isStore || isUpcoming || isSearch ? "8px solid #FF6A00" : "8px solid #059669";
	tip.style.marginTop = "-1px";
	el.appendChild(badge);
	el.appendChild(pin);
	el.appendChild(tip);
	return el;
}
function ensureRouteLayers(map, theme, activeCoords, nextCoords) {
	if (!map.isStyleLoaded()) return;
	const isDark = theme === "dark";
	const activeData = {
		type: "FeatureCollection",
		features: activeCoords.length >= 2 ? [{
			type: "Feature",
			properties: {},
			geometry: {
				type: "LineString",
				coordinates: activeCoords
			}
		}] : []
	};
	const nextData = {
		type: "FeatureCollection",
		features: nextCoords.length >= 2 ? [{
			type: "Feature",
			properties: {},
			geometry: {
				type: "LineString",
				coordinates: nextCoords
			}
		}] : []
	};
	const existingActive = map.getSource(ROUTE_ACTIVE_SOURCE);
	if (existingActive) existingActive.setData(activeData);
	else map.addSource(ROUTE_ACTIVE_SOURCE, {
		type: "geojson",
		data: activeData
	});
	const existingNext = map.getSource(ROUTE_NEXT_SOURCE);
	if (existingNext) existingNext.setData(nextData);
	else map.addSource(ROUTE_NEXT_SOURCE, {
		type: "geojson",
		data: nextData
	});
	const beforeBuildingsId = map.getLayer("buildings-3d") ? "buildings-3d" : void 0;
	if (!map.getLayer("btm-route-next-line")) map.addLayer({
		id: "btm-route-next-line",
		type: "line",
		source: ROUTE_NEXT_SOURCE,
		layout: {
			"line-join": "round",
			"line-cap": "round"
		},
		paint: {
			"line-color": isDark ? "#FF9A4D" : "#FF8C38",
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				12,
				3.5,
				17,
				6
			],
			"line-opacity": .72,
			"line-dasharray": [2, 1.5]
		}
	}, beforeBuildingsId);
	if (!map.getLayer("btm-route-active-shadow")) map.addLayer({
		id: "btm-route-active-shadow",
		type: "line",
		source: ROUTE_ACTIVE_SOURCE,
		layout: {
			"line-join": "round",
			"line-cap": "round"
		},
		paint: {
			"line-color": isDark ? "#000000" : "#7A2800",
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				12,
				10,
				17,
				17
			],
			"line-opacity": isDark ? .55 : .28,
			"line-blur": 4,
			"line-translate": [0, 3.5]
		}
	}, beforeBuildingsId);
	if (!map.getLayer("btm-route-active-casing")) map.addLayer({
		id: "btm-route-active-casing",
		type: "line",
		source: ROUTE_ACTIVE_SOURCE,
		layout: {
			"line-join": "round",
			"line-cap": "round"
		},
		paint: {
			"line-color": isDark ? "#FFD2A6" : "#FFFFFF",
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				12,
				9,
				17,
				14.5
			],
			"line-opacity": .96
		}
	}, beforeBuildingsId);
	if (!map.getLayer("btm-route-active-core")) map.addLayer({
		id: "btm-route-active-core",
		type: "line",
		source: ROUTE_ACTIVE_SOURCE,
		layout: {
			"line-join": "round",
			"line-cap": "round"
		},
		paint: {
			"line-color": isDark ? "#FF6A00" : "#FF4800",
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				12,
				6,
				17,
				10
			],
			"line-opacity": 1
		}
	}, beforeBuildingsId);
	if (!map.getLayer("btm-route-active-3d-xray")) map.addLayer({
		id: "btm-route-active-3d-xray",
		type: "line",
		source: ROUTE_ACTIVE_SOURCE,
		layout: {
			"line-join": "round",
			"line-cap": "round"
		},
		paint: {
			"line-color": "#FF5500",
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				12,
				4,
				17,
				6.5
			],
			"line-opacity": .38
		}
	});
}
var SEARCH_DEBOUNCE_MS = 400;
var SEARCH_TIMEOUT_MS = 5e3;
var MAX_SEARCH_SUGGESTIONS = 5;
var SEARCH_NOT_FOUND_MSG = "Não achei, tenta de novo";
var SEARCH_CACHE_KEY = "btm_gps_search_cache_v1";
var SEARCH_CACHE_TTL_MS = 864e5;
var SEARCH_CACHE_MAX_ENTRIES = 40;
var memorySearchCache = /* @__PURE__ */ new Map();
var searchCacheHydrated = false;
function normalizeSearchText$1(value) {
	return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}
function hydrateSearchCache() {
	if (searchCacheHydrated || typeof window === "undefined") return;
	searchCacheHydrated = true;
	try {
		const raw = window.localStorage.getItem(SEARCH_CACHE_KEY);
		if (!raw) return;
		const parsed = JSON.parse(raw);
		const now = Date.now();
		for (const [key, entry] of Object.entries(parsed)) if (entry && typeof entry.ts === "number" && Array.isArray(entry.results) && now - entry.ts < SEARCH_CACHE_TTL_MS) memorySearchCache.set(key, entry);
	} catch {}
}
function readCachedSearch(normKey) {
	hydrateSearchCache();
	const entry = memorySearchCache.get(normKey);
	if (!entry) return null;
	if (Date.now() - entry.ts >= SEARCH_CACHE_TTL_MS) {
		memorySearchCache.delete(normKey);
		return null;
	}
	return entry.results;
}
function writeCachedSearch(normKey, results) {
	if (results.length === 0) return;
	hydrateSearchCache();
	memorySearchCache.set(normKey, {
		ts: Date.now(),
		results
	});
	if (memorySearchCache.size > SEARCH_CACHE_MAX_ENTRIES) {
		const oldestKey = memorySearchCache.keys().next().value;
		if (oldestKey) memorySearchCache.delete(oldestKey);
	}
	if (typeof window === "undefined") return;
	try {
		const obj = {};
		for (const [k, v] of memorySearchCache.entries()) obj[k] = v;
		window.localStorage.setItem(SEARCH_CACHE_KEY, JSON.stringify(obj));
	} catch {}
}
var AddressSearchOverlay = import_react.memo(({ isDarkTheme, isFullscreen, isOnline, downloadedPacksCount, driverPosRef, dismissSignal, onSelect, onActiveChange }) => {
	const [query, setQuery] = (0, import_react.useState)("");
	const [focused, setFocused] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [results, setResults] = (0, import_react.useState)([]);
	const inputRef = (0, import_react.useRef)(null);
	const offlinePacksRef = (0, import_react.useRef)([]);
	const abortRef = (0, import_react.useRef)(null);
	const activeReportedRef = (0, import_react.useRef)(false);
	const lastDismissSignalRef = (0, import_react.useRef)(dismissSignal);
	const reportActive = (0, import_react.useCallback)((next) => {
		if (activeReportedRef.current !== next) {
			activeReportedRef.current = next;
			onActiveChange(next);
		}
	}, [onActiveChange]);
	(0, import_react.useEffect)(() => {
		reportActive(focused || query.length > 0);
	}, [
		focused,
		query.length,
		reportActive
	]);
	(0, import_react.useEffect)(() => {
		if (!isFullscreen) return;
		let cancelled = false;
		listDownloadedMapPacks().then((packs) => {
			if (!cancelled) offlinePacksRef.current = packs;
		}).catch(() => {});
		return () => {
			cancelled = true;
		};
	}, [isFullscreen, downloadedPacksCount]);
	const dismiss = (0, import_react.useCallback)(() => {
		abortRef.current?.abort();
		abortRef.current = null;
		inputRef.current?.blur();
		setQuery("");
		setResults([]);
		setError(null);
		setLoading(false);
		setFocused(false);
		reportActive(false);
		if (typeof window !== "undefined" && (window.scrollY !== 0 || window.scrollX !== 0)) window.scrollTo(0, 0);
	}, [reportActive]);
	(0, import_react.useEffect)(() => {
		if (dismissSignal !== lastDismissSignalRef.current) {
			lastDismissSignalRef.current = dismissSignal;
			dismiss();
		}
	}, [dismissSignal, dismiss]);
	(0, import_react.useEffect)(() => {
		return () => {
			abortRef.current?.abort();
			abortRef.current = null;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const q = query.trim();
		if (!isFullscreen || q.length < 3) {
			abortRef.current?.abort();
			abortRef.current = null;
			setResults([]);
			setLoading(false);
			setError(null);
			return;
		}
		const normQ = normalizeSearchText$1(q);
		const offlineMatches = offlinePacksRef.current.filter((pack) => {
			return normalizeSearchText$1(`${pack.name} ${pack.state}`).includes(normQ);
		}).slice(0, MAX_SEARCH_SUGGESTIONS).map((pack) => ({
			id: `offline_${pack.cityId}`,
			name: `${pack.name} - ${pack.state}`,
			subtitle: "Mapa offline baixado",
			lat: pack.lat,
			lng: pack.lng,
			offline: true
		}));
		const mergeWithOffline = (onlineItems) => {
			const merged = [];
			const seen = /* @__PURE__ */ new Set();
			const pushUnique = (item) => {
				if (merged.length >= MAX_SEARCH_SUGGESTIONS || !Number.isFinite(item.lat) || !Number.isFinite(item.lng)) return;
				const key = `${item.lat.toFixed(3)},${item.lng.toFixed(3)}:${normalizeSearchText$1(item.name)}`;
				if (seen.has(key)) return;
				seen.add(key);
				merged.push(item);
			};
			for (const item of offlineMatches) pushUnique(item);
			for (const item of onlineItems) pushUnique(item);
			return merged;
		};
		const cached = readCachedSearch(normQ);
		if (cached) {
			abortRef.current?.abort();
			abortRef.current = null;
			setResults(mergeWithOffline(cached));
			setLoading(false);
			setError(null);
			return;
		}
		if (offlineMatches.length > 0) {
			setResults(offlineMatches);
			setError(null);
		}
		if (!isOnline && typeof navigator !== "undefined" && !navigator.onLine) {
			setLoading(false);
			if (offlineMatches.length === 0) {
				setResults([]);
				setError(SEARCH_NOT_FOUND_MSG);
			}
			return;
		}
		let cancelled = false;
		let timedOut = false;
		abortRef.current?.abort();
		const controller = new AbortController();
		abortRef.current = controller;
		const debounceTimer = window.setTimeout(() => {
			if (cancelled) return;
			setLoading(true);
			setError(null);
			const timeoutTimer = window.setTimeout(() => {
				timedOut = true;
				controller.abort();
			}, SEARCH_TIMEOUT_MS);
			const run = async () => {
				const onlineFound = [];
				const seenOnline = /* @__PURE__ */ new Set();
				const pushOnline = (item) => {
					if (onlineFound.length >= MAX_SEARCH_SUGGESTIONS || !Number.isFinite(item.lat) || !Number.isFinite(item.lng)) return;
					const key = `${item.lat.toFixed(4)},${item.lng.toFixed(4)}:${normalizeSearchText$1(item.name)}`;
					if (seenOnline.has(key)) return;
					seenOnline.add(key);
					onlineFound.push(item);
				};
				const { lat: refLat, lng: refLng } = driverPosRef.current;
				try {
					try {
						const photonUrl = new URL("https://photon.komoot.io/api/");
						photonUrl.searchParams.set("q", q);
						photonUrl.searchParams.set("limit", String(MAX_SEARCH_SUGGESTIONS));
						photonUrl.searchParams.set("lang", "pt");
						photonUrl.searchParams.set("lat", refLat.toFixed(5));
						photonUrl.searchParams.set("lon", refLng.toFixed(5));
						const resp = await fetch(photonUrl.toString(), { signal: controller.signal });
						if (resp.ok) {
							const data = await resp.json();
							for (const f of data.features ?? []) {
								const p = f.properties;
								const coords = f.geometry?.coordinates;
								if (!p || !Array.isArray(coords) || coords.length < 2) continue;
								if (p.countrycode && p.countrycode.toUpperCase() !== "BR") continue;
								const streetLine = [p.street, p.housenumber].filter(Boolean).join(", ");
								const mainName = String(p.name || streetLine || q).trim();
								const subParts = [
									streetLine && streetLine !== mainName ? streetLine : "",
									p.district || p.suburb || "",
									[p.city, p.state].filter(Boolean).join(" - ")
								].filter(Boolean);
								pushOnline({
									id: `ph_${p.osm_id ?? ""}_${coords[1]}_${coords[0]}`,
									name: mainName,
									subtitle: subParts.join(" · ") || "Brasil",
									lat: coords[1],
									lng: coords[0]
								});
							}
						}
					} catch {}
					if (onlineFound.length === 0 && !cancelled && !timedOut && !controller.signal.aborted) try {
						const nomUrl = new URL("https://nominatim.openstreetmap.org/search");
						nomUrl.searchParams.set("format", "json");
						nomUrl.searchParams.set("addressdetails", "1");
						nomUrl.searchParams.set("limit", String(MAX_SEARCH_SUGGESTIONS));
						nomUrl.searchParams.set("countrycodes", "br");
						nomUrl.searchParams.set("q", q);
						const nomResp = await fetch(nomUrl.toString(), { signal: controller.signal });
						if (nomResp.ok) {
							const list = await nomResp.json();
							for (const row of list) {
								const lat = Number(row.lat);
								const lng = Number(row.lon);
								const addr = row.address;
								const firstLabel = [addr?.road, addr?.house_number].filter(Boolean).join(", ") || String(row.display_name || q).split(",")[0].trim();
								const city = addr?.city || addr?.town || addr?.village || "";
								const subParts = [addr?.neighbourhood || addr?.suburb || "", [city, addr?.state].filter(Boolean).join(" - ")].filter(Boolean);
								pushOnline({
									id: `nm_${row.place_id ?? ""}_${lat}_${lng}`,
									name: firstLabel,
									subtitle: subParts.join(" · ") || String(row.display_name || "").slice(0, 65),
									lat,
									lng
								});
							}
						}
					} catch {}
					if (cancelled) return;
					const merged = mergeWithOffline(onlineFound);
					if (onlineFound.length > 0) writeCachedSearch(normQ, onlineFound);
					setResults(merged);
					if (merged.length === 0) setError(SEARCH_NOT_FOUND_MSG);
					else setError(null);
				} finally {
					window.clearTimeout(timeoutTimer);
					if (!cancelled) setLoading(false);
				}
			};
			run();
		}, SEARCH_DEBOUNCE_MS);
		return () => {
			cancelled = true;
			window.clearTimeout(debounceTimer);
			controller.abort();
			if (abortRef.current === controller) abortRef.current = null;
		};
	}, [
		query,
		isFullscreen,
		isOnline,
		driverPosRef
	]);
	const handlePick = (item) => {
		abortRef.current?.abort();
		abortRef.current = null;
		inputRef.current?.blur();
		setQuery("");
		setResults([]);
		setError(null);
		setLoading(false);
		setFocused(false);
		reportActive(false);
		onSelect(item);
	};
	const showDropdown = focused && query.trim().length >= 3 && (loading || results.length > 0 || Boolean(error));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [showDropdown && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `w-full max-w-full min-w-0 max-h-[min(14rem,42dvh)] overflow-y-auto overflow-x-hidden rounded-2xl shadow-2xl border backdrop-blur-md divide-y ${isDarkTheme ? "bg-[#1D1924]/95 border-[#FF6A00]/50 text-white divide-white/10" : "bg-white/95 border-[#FFD6BA] text-neutral-900 divide-[#FFE6D5]"}`,
		children: [
			loading && results.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-3.5 py-3 flex items-center gap-2 text-xs font-semibold text-neutral-500",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-[#FF6A00] shrink-0" }), "Buscando endereços..."]
			}),
			results.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onMouseDown: (e) => e.preventDefault(),
				onClick: () => handlePick(item),
				className: `w-full min-w-0 px-3.5 py-2.5 text-left flex items-center gap-2.5 transition-colors cursor-pointer ${isDarkTheme ? "hover:bg-white/10" : "hover:bg-[#FFF3EA]"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${item.offline ? "bg-emerald-500/15 text-emerald-600" : "bg-[#FF6A00]/15 text-[#FF6A00]"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-black truncate leading-tight",
						children: item.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `text-[11px] font-medium truncate ${item.offline ? "text-emerald-600 font-bold" : isDarkTheme ? "text-neutral-300" : "text-neutral-500"}`,
						children: item.subtitle
					})]
				})]
			}, item.id)),
			!loading && results.length === 0 && error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `px-3.5 py-3 text-xs font-semibold ${isDarkTheme ? "text-neutral-300" : "text-neutral-500"}`,
				children: error
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `w-full max-w-full min-w-0 overflow-hidden h-12 px-2.5 sm:px-4 rounded-full shadow-2xl border-2 flex items-center gap-2 sm:gap-2.5 backdrop-blur-md transition-colors ${focused ? "border-[#FF6A00]" : isDarkTheme ? "border-[#FF6A00]/55" : "border-[#FFD6BA]"} ${isDarkTheme ? "bg-[#1D1924]/92 text-white" : "bg-white/95 text-neutral-900"}`,
		children: [
			focused || query.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onMouseDown: (e) => e.preventDefault(),
				onClick: dismiss,
				"aria-label": "Voltar e fechar pesquisa",
				title: "Fechar pesquisa",
				className: `w-8 h-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-colors ${isDarkTheme ? "bg-white/10 text-white hover:bg-white/20" : "bg-[#FFF3E8] text-[#FF6A00] hover:bg-[#FFE4CC]"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[#FF6A00] shrink-0 ml-1" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: inputRef,
				type: "text",
				inputMode: "search",
				enterKeyHint: "search",
				autoComplete: "off",
				autoCorrect: "off",
				spellCheck: false,
				"data-no-autoscroll": "true",
				size: 1,
				value: query,
				onFocus: () => {
					setFocused(true);
					if (typeof window !== "undefined" && (window.scrollY !== 0 || window.scrollX !== 0)) window.scrollTo(0, 0);
				},
				onBlur: () => {
					window.setTimeout(() => {
						setFocused(false);
						if (typeof window !== "undefined" && isFullscreen) window.scrollTo(0, 0);
					}, 160);
				},
				onChange: (e) => setQuery(e.target.value),
				placeholder: "Para onde você vai?",
				"aria-label": "Para onde você vai?",
				className: `w-full flex-1 min-w-0 max-w-full bg-transparent text-sm font-semibold focus:outline-none ${isDarkTheme ? "text-white placeholder:text-neutral-400" : "text-neutral-900 placeholder:text-neutral-500"}`
			}),
			loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-[#FF6A00] shrink-0" }),
			!loading && (query || focused) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onMouseDown: (e) => e.preventDefault(),
				onClick: dismiss,
				"aria-label": query ? "Cancelar pesquisa e fechar teclado" : "Fechar teclado",
				title: "Cancelar pesquisa",
				className: `w-7 h-7 rounded-full flex items-center justify-center shrink-0 cursor-pointer ${isDarkTheme ? "bg-white/10 text-neutral-200 hover:bg-white/20" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
			})
		]
	})] });
});
AddressSearchOverlay.displayName = "AddressSearchOverlay";
var EntregadorRunMap = ({ pedido = null, loja, entregador, batchStops = [], isOnline, driverHeading = null, driverSpeed = null, fullscreen: fullscreenProp, onFullscreenChange, hasOutdatedMapPack = false, downloadedPacksCount = 0, onOpenOfflineMaps }) => {
	const [internalFullscreen, setInternalFullscreen] = (0, import_react.useState)(false);
	const isFullscreen = typeof fullscreenProp === "boolean" ? fullscreenProp : internalFullscreen;
	const [searchActive, setSearchActive] = (0, import_react.useState)(false);
	const [searchDismissSignal, setSearchDismissSignal] = (0, import_react.useState)(0);
	const setFullscreen = (0, import_react.useCallback)((next) => {
		if (!next) {
			setSearchDismissSignal((c) => c + 1);
			setSearchActive(false);
			setCleanMapMode(false);
		}
		if (onFullscreenChange) onFullscreenChange(next);
		else setInternalFullscreen(next);
	}, [onFullscreenChange]);
	const [theme, setTheme] = (0, import_react.useState)(() => getSavedDriverMapTheme());
	const [voiceConfig, setVoiceConfig] = (0, import_react.useState)(() => readGpsVoiceConfig());
	const initialIsNavigating = Boolean(pedido);
	const [cleanMapMode, setCleanMapMode] = (0, import_react.useState)(false);
	const [is3D, setIs3D] = (0, import_react.useState)(initialIsNavigating);
	const [followMode, setFollowMode] = (0, import_react.useState)(initialIsNavigating);
	const [headingDeg, setHeadingDeg] = (0, import_react.useState)(0);
	const [activeRouteCoords, setActiveRouteCoords] = (0, import_react.useState)([]);
	const [nextRouteCoords, setNextRouteCoords] = (0, import_react.useState)([]);
	const [activeRouteSteps, setActiveRouteSteps] = (0, import_react.useState)([]);
	const [mapReady, setMapReady] = (0, import_react.useState)(false);
	const [routeMetrics, setRouteMetrics] = (0, import_react.useState)({
		toStoreKm: null,
		toCustomerKm: null,
		etaMin: null,
		source: "fallback"
	});
	const [customDest, setCustomDest] = (0, import_react.useState)(null);
	const [customNavActive, setCustomNavActive] = (0, import_react.useState)(false);
	const [customRouteCoords, setCustomRouteCoords] = (0, import_react.useState)([]);
	const [customRouteSteps, setCustomRouteSteps] = (0, import_react.useState)([]);
	const [customRouteMetrics, setCustomRouteMetrics] = (0, import_react.useState)(null);
	const [customRouteLoading, setCustomRouteLoading] = (0, import_react.useState)(false);
	const [viewportRect, setViewportRect] = (0, import_react.useState)(null);
	const viewportRectRef = (0, import_react.useRef)(null);
	const containerRef = (0, import_react.useRef)(null);
	const driverPosRef = (0, import_react.useRef)({
		lat: ALEGRE_ES_CENTER.lat,
		lng: ALEGRE_ES_CENTER.lng
	});
	const historyDepthRef = (0, import_react.useRef)(0);
	const ignorePopCountRef = (0, import_react.useRef)(0);
	const isFullscreenRef = (0, import_react.useRef)(isFullscreen);
	isFullscreenRef.current = isFullscreen;
	const searchActiveRef = (0, import_react.useRef)(searchActive);
	searchActiveRef.current = searchActive;
	const setFullscreenRef = (0, import_react.useRef)(setFullscreen);
	setFullscreenRef.current = setFullscreen;
	const mapRef = (0, import_react.useRef)(null);
	const motoMarkerRef = (0, import_react.useRef)(null);
	const storeMarkerRef = (0, import_react.useRef)(null);
	const customerMarkersRef = (0, import_react.useRef)([]);
	const customPinMarkerRef = (0, import_react.useRef)(null);
	const prevPosRef = (0, import_react.useRef)(null);
	const headingRef = (0, import_react.useRef)(0);
	const followModeRef = (0, import_react.useRef)(initialIsNavigating);
	const is3DRef = (0, import_react.useRef)(initialIsNavigating);
	const skipNextIs3DEaseRef = (0, import_react.useRef)(false);
	const themeRef = (0, import_react.useRef)(theme);
	const activeCoordsRef = (0, import_react.useRef)([]);
	const nextCoordsRef = (0, import_react.useRef)([]);
	const lastStyleThemeRef = (0, import_react.useRef)(theme);
	const lastVoiceRouteKeyRef = (0, import_react.useRef)("");
	const lastVoiceArrivalKeyRef = (0, import_react.useRef)("");
	const lastVoice200mKeyRef = (0, import_react.useRef)("");
	const lastLongRouteKeyRef = (0, import_react.useRef)("");
	const routeStartedAtRef = (0, import_react.useRef)(0);
	const minTargetDistOnLegRef = (0, import_react.useRef)(Infinity);
	const lastWrongWayAtRef = (0, import_react.useRef)(0);
	const hadMovedOnLegRef = (0, import_react.useRef)(false);
	const stoppedSinceRef = (0, import_react.useRef)(null);
	const lastStoppedAtRef = (0, import_react.useRef)(0);
	const lastMotionAnchorRef = (0, import_react.useRef)(null);
	const cleanSwipeStartRef = (0, import_react.useRef)(null);
	const handleToggleCleanMapMode = (0, import_react.useCallback)(() => {
		setCleanMapMode((prev) => !prev);
	}, []);
	const isCleanToggleTarget = (target) => target instanceof Element && Boolean(target.closest("[data-clean-toggle=\"true\"]"));
	const handleMapTouchStartCapture = (0, import_react.useCallback)((e) => {
		if (!cleanMapMode || isCleanToggleTarget(e.target)) {
			cleanSwipeStartRef.current = null;
			return;
		}
		const touch = e.touches[0];
		if (touch) cleanSwipeStartRef.current = {
			x: touch.clientX,
			y: touch.clientY
		};
	}, [cleanMapMode]);
	const handleMapTouchMoveCapture = (0, import_react.useCallback)((e) => {
		if (!cleanMapMode || !cleanSwipeStartRef.current) return;
		const touch = e.touches[0];
		if (!touch) return;
		const dx = touch.clientX - cleanSwipeStartRef.current.x;
		const dy = touch.clientY - cleanSwipeStartRef.current.y;
		if (Math.hypot(dx, dy) >= 16) {
			cleanSwipeStartRef.current = null;
			setCleanMapMode(false);
		}
	}, [cleanMapMode]);
	const handleMapTouchEndCapture = (0, import_react.useCallback)(() => {
		cleanSwipeStartRef.current = null;
	}, []);
	const handleMapPointerDownCapture = (0, import_react.useCallback)((e) => {
		if (!cleanMapMode || e.pointerType === "touch" || isCleanToggleTarget(e.target)) return;
		cleanSwipeStartRef.current = {
			x: e.clientX,
			y: e.clientY
		};
	}, [cleanMapMode]);
	const handleMapPointerMoveCapture = (0, import_react.useCallback)((e) => {
		if (!cleanMapMode || e.pointerType === "touch" || e.buttons === 0 || !cleanSwipeStartRef.current) return;
		const dx = e.clientX - cleanSwipeStartRef.current.x;
		const dy = e.clientY - cleanSwipeStartRef.current.y;
		if (Math.hypot(dx, dy) >= 16) {
			cleanSwipeStartRef.current = null;
			setCleanMapMode(false);
		}
	}, [cleanMapMode]);
	(0, import_react.useEffect)(() => {
		if (!mapReady) return;
		const rafId = window.requestAnimationFrame(() => {
			mapRef.current?.resize();
		});
		return () => window.cancelAnimationFrame(rafId);
	}, [cleanMapMode, mapReady]);
	(0, import_react.useEffect)(() => {
		preloadFemaleGpsVoices();
		const onVoiceCfg = () => setVoiceConfig(readGpsVoiceConfig());
		window.addEventListener(GPS_VOICE_CONFIG_EVENT, onVoiceCfg);
		return () => {
			window.removeEventListener(GPS_VOICE_CONFIG_EVENT, onVoiceCfg);
			stopGpsVoiceSpeech();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		followModeRef.current = followMode;
	}, [followMode]);
	(0, import_react.useEffect)(() => {
		is3DRef.current = is3D;
	}, [is3D]);
	(0, import_react.useEffect)(() => {
		themeRef.current = theme;
	}, [theme]);
	(0, import_react.useEffect)(() => {
		activeCoordsRef.current = activeRouteCoords;
		nextCoordsRef.current = nextRouteCoords;
	}, [activeRouteCoords, nextRouteCoords]);
	const batchStopsRef = (0, import_react.useRef)(batchStops);
	batchStopsRef.current = batchStops;
	const driverPos = (0, import_react.useMemo)(() => {
		if (isValidNonZeroCoords(entregador.lat, entregador.lng)) return {
			lat: Number(entregador.lat),
			lng: Number(entregador.lng)
		};
		if (loja && isValidNonZeroCoords(loja.lat, loja.lng)) return {
			lat: Number(loja.lat),
			lng: Number(loja.lng)
		};
		if (pedido && isValidNonZeroCoords(pedido.destinoLat, pedido.destinoLng)) return {
			lat: Number(pedido.destinoLat),
			lng: Number(pedido.destinoLng)
		};
		return ALEGRE_ES_CENTER;
	}, [
		entregador.lat,
		entregador.lng,
		loja?.lat,
		loja?.lng,
		pedido?.destinoLat,
		pedido?.destinoLng
	]);
	driverPosRef.current = driverPos;
	const storePos = (0, import_react.useMemo)(() => loja && isValidNonZeroCoords(loja.lat, loja.lng) ? {
		lat: Number(loja.lat),
		lng: Number(loja.lng)
	} : null, [loja?.lat, loja?.lng]);
	const customerPos = (0, import_react.useMemo)(() => pedido && isValidNonZeroCoords(pedido.destinoLat, pedido.destinoLng) ? {
		lat: Number(pedido.destinoLat),
		lng: Number(pedido.destinoLng)
	} : null, [pedido?.destinoLat, pedido?.destinoLng]);
	const goingToStore = Boolean(pedido && !pedido.coletadoLojaEm && storePos);
	const activeTargetPos = (0, import_react.useMemo)(() => {
		if (goingToStore && storePos) return storePos;
		return customerPos;
	}, [
		goingToStore,
		storePos,
		customerPos
	]);
	(0, import_react.useEffect)(() => {
		let nextHeading = null;
		if (typeof driverHeading === "number" && Number.isFinite(driverHeading) && (driverSpeed == null || driverSpeed >= .4)) nextHeading = normalizeDeg(driverHeading);
		else if (prevPosRef.current) {
			if (haversineKm(prevPosRef.current.lat, prevPosRef.current.lng, driverPos.lat, driverPos.lng) * 1e3 >= 3) nextHeading = computeBearingDeg(prevPosRef.current, driverPos);
		} else if (activeTargetPos) nextHeading = computeBearingDeg(driverPos, activeTargetPos);
		prevPosRef.current = driverPos;
		if (nextHeading !== null) {
			const smoothed = lerpAngleDeg(headingRef.current, nextHeading, .45);
			headingRef.current = smoothed;
			setHeadingDeg(smoothed);
		}
	}, [
		driverPos.lat,
		driverPos.lng,
		driverHeading,
		driverSpeed,
		activeTargetPos
	]);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		let lastCompassTs = 0;
		const handleOrientation = (ev) => {
			if (typeof driverSpeed === "number" && driverSpeed > 1.8 && typeof driverHeading === "number" && Number.isFinite(driverHeading)) return;
			const now = Date.now();
			if (now - lastCompassTs < 140) return;
			const webkitHeading = ev.webkitCompassHeading;
			let compassDeg = null;
			if (typeof webkitHeading === "number" && Number.isFinite(webkitHeading)) compassDeg = normalizeDeg(webkitHeading);
			else if (typeof ev.alpha === "number" && Number.isFinite(ev.alpha)) compassDeg = normalizeDeg(360 - ev.alpha);
			if (compassDeg === null) return;
			lastCompassTs = now;
			const smoothed = lerpAngleDeg(headingRef.current, compassDeg, .35);
			headingRef.current = smoothed;
			setHeadingDeg(smoothed);
		};
		window.addEventListener("deviceorientationabsolute", handleOrientation);
		window.addEventListener("deviceorientation", handleOrientation);
		return () => {
			window.removeEventListener("deviceorientationabsolute", handleOrientation);
			window.removeEventListener("deviceorientation", handleOrientation);
		};
	}, [driverSpeed, driverHeading]);
	(0, import_react.useEffect)(() => {
		if (!containerRef.current) return;
		let disposed = false;
		let resizeObserver = null;
		let mapInstance = null;
		const bootMap = async () => {
			registerBtmMapProtocols();
			await prepareMapLibreWorker();
			if (disposed || !containerRef.current) return;
			const map = new Hk({
				container: containerRef.current,
				style: buildBtmMapStyle(themeRef.current),
				center: [driverPos.lng, driverPos.lat],
				zoom: 16.4,
				pitch: is3DRef.current ? 58 : 0,
				bearing: is3DRef.current ? headingRef.current : 0,
				maxPitch: 75,
				minZoom: 5,
				maxZoom: 20,
				dragRotate: true,
				touchZoomRotate: true,
				touchPitch: true,
				pitchWithRotate: true,
				attributionControl: false
			});
			mapInstance = map;
			mapRef.current = map;
			lastStyleThemeRef.current = themeRef.current;
			const pauseFollowOnUserGesture = (e) => {
				if (e.originalEvent && followModeRef.current) {
					followModeRef.current = false;
					setFollowMode(false);
				}
			};
			map.on("dragstart", pauseFollowOnUserGesture);
			map.on("rotatestart", pauseFollowOnUserGesture);
			map.on("pitchstart", pauseFollowOnUserGesture);
			const syncLayers = () => {
				if (disposed) return;
				setMapReady(true);
				ensureRouteLayers(map, themeRef.current, activeCoordsRef.current, nextCoordsRef.current);
				if (map.getLayer("buildings-3d")) map.setLayoutProperty("buildings-3d", "visibility", is3DRef.current ? "visible" : "none");
			};
			map.on("load", syncLayers);
			map.on("style.load", syncLayers);
			map.on("error", () => {});
			const motoEl = createMotoMarkerElement();
			const motoMarker = new aA({
				element: motoEl,
				anchor: "center",
				rotationAlignment: "map",
				pitchAlignment: "viewport"
			}).setLngLat([driverPos.lng, driverPos.lat]).setRotation(headingRef.current).addTo(map);
			motoMarkerRef.current = motoMarker;
			if (typeof ResizeObserver !== "undefined") {
				resizeObserver = new ResizeObserver(() => {
					if (!disposed) map.resize();
				});
				resizeObserver.observe(containerRef.current);
			}
			window.setTimeout(() => {
				if (!disposed) map.resize();
			}, 120);
		};
		bootMap();
		return () => {
			disposed = true;
			resizeObserver?.disconnect();
			motoMarkerRef.current?.remove();
			motoMarkerRef.current = null;
			storeMarkerRef.current?.remove();
			storeMarkerRef.current = null;
			for (const mk of customerMarkersRef.current) mk.remove();
			customerMarkersRef.current = [];
			stopGpsVoiceSpeech();
			mapInstance?.remove();
			mapRef.current = null;
			setMapReady(false);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		if (!map) return;
		const t1 = window.setTimeout(() => map.resize(), 60);
		const t2 = window.setTimeout(() => map.resize(), 260);
		return () => {
			window.clearTimeout(t1);
			window.clearTimeout(t2);
		};
	}, [isFullscreen]);
	(0, import_react.useEffect)(() => {
		if (!isFullscreen || typeof window === "undefined") {
			viewportRectRef.current = null;
			setViewportRect(null);
			return;
		}
		const html = document.documentElement;
		const body = document.body;
		const prevScrollY = window.scrollY;
		const prevHtmlOverflow = html.style.overflow;
		const prevHtmlOverflowX = html.style.overflowX;
		const prevBodyOverflow = body.style.overflow;
		const prevBodyOverflowX = body.style.overflowX;
		const prevBodyOverscroll = body.style.overscrollBehavior;
		html.style.overflow = "hidden";
		html.style.overflowX = "hidden";
		body.style.overflow = "hidden";
		body.style.overflowX = "hidden";
		body.style.overscrollBehavior = "none";
		if (prevScrollY !== 0 || window.scrollX !== 0) window.scrollTo(0, 0);
		const vv = window.visualViewport;
		let baselineHeight = Math.max(window.innerHeight, vv?.height ?? 0);
		let resizeTimerA = null;
		let resizeTimerB = null;
		const resetScrollGuard = () => {
			if (window.scrollY !== 0 || window.scrollX !== 0) window.scrollTo(0, 0);
		};
		const syncViewport = () => {
			resetScrollGuard();
			const height = Math.max(220, Math.round(vv?.height ?? window.innerHeight));
			const top = Math.max(0, Math.round(vv?.offsetTop ?? 0));
			if (height > baselineHeight) baselineHeight = height;
			const keyboardOpen = baselineHeight - height > 120;
			const prev = viewportRectRef.current;
			if (prev && prev.top === top && prev.height === height && prev.keyboardOpen === keyboardOpen) return;
			const nextRect = {
				top,
				height,
				keyboardOpen
			};
			viewportRectRef.current = nextRect;
			setViewportRect(nextRect);
			const map = mapRef.current;
			if (map) {
				map.resize();
				if (resizeTimerA !== null) window.clearTimeout(resizeTimerA);
				if (resizeTimerB !== null) window.clearTimeout(resizeTimerB);
				resizeTimerA = window.setTimeout(() => mapRef.current?.resize(), 80);
				resizeTimerB = window.setTimeout(() => mapRef.current?.resize(), 260);
			}
		};
		syncViewport();
		vv?.addEventListener("resize", syncViewport);
		vv?.addEventListener("scroll", syncViewport);
		window.addEventListener("resize", syncViewport);
		window.addEventListener("orientationchange", syncViewport);
		window.addEventListener("scroll", resetScrollGuard, { passive: true });
		return () => {
			if (resizeTimerA !== null) window.clearTimeout(resizeTimerA);
			if (resizeTimerB !== null) window.clearTimeout(resizeTimerB);
			vv?.removeEventListener("resize", syncViewport);
			vv?.removeEventListener("scroll", syncViewport);
			window.removeEventListener("resize", syncViewport);
			window.removeEventListener("orientationchange", syncViewport);
			window.removeEventListener("scroll", resetScrollGuard);
			html.style.overflow = prevHtmlOverflow;
			html.style.overflowX = prevHtmlOverflowX;
			body.style.overflow = prevBodyOverflow;
			body.style.overflowX = prevBodyOverflowX;
			body.style.overscrollBehavior = prevBodyOverscroll;
			viewportRectRef.current = null;
			setViewportRect(null);
			if (prevScrollY > 0) window.scrollTo(0, prevScrollY);
		};
	}, [isFullscreen]);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const onPopState = () => {
			if (ignorePopCountRef.current > 0) {
				ignorePopCountRef.current -= 1;
				return;
			}
			if (searchActiveRef.current) {
				historyDepthRef.current = Math.min(historyDepthRef.current, 1);
				setSearchDismissSignal((c) => c + 1);
				setSearchActive(false);
				return;
			}
			if (isFullscreenRef.current) {
				historyDepthRef.current = 0;
				setFullscreenRef.current(false);
			}
		};
		window.addEventListener("popstate", onPopState);
		return () => {
			window.removeEventListener("popstate", onPopState);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		if (isFullscreen) {
			if (historyDepthRef.current === 0) {
				window.history.pushState({ btmGpsMap: "fullscreen" }, "");
				historyDepthRef.current = 1;
			}
			if (searchActive && historyDepthRef.current === 1) {
				window.history.pushState({ btmGpsMap: "search" }, "");
				historyDepthRef.current = 2;
			} else if (!searchActive && historyDepthRef.current === 2) {
				historyDepthRef.current = 1;
				ignorePopCountRef.current += 1;
				window.history.back();
			}
		} else if (historyDepthRef.current > 0) {
			const stepsBack = historyDepthRef.current;
			historyDepthRef.current = 0;
			ignorePopCountRef.current += 1;
			window.history.go(-stepsBack);
		}
	}, [isFullscreen, searchActive]);
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		if (!map || lastStyleThemeRef.current === theme) return;
		lastStyleThemeRef.current = theme;
		map.setStyle(buildBtmMapStyle(theme));
	}, [theme]);
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		if (!map) return;
		if (map.getLayer("buildings-3d")) map.setLayoutProperty("buildings-3d", "visibility", is3D ? "visible" : "none");
		if (skipNextIs3DEaseRef.current) {
			skipNextIs3DEaseRef.current = false;
			return;
		}
		map.easeTo({
			pitch: is3D ? 58 : 0,
			...is3D ? {} : { bearing: 0 },
			duration: 450
		});
	}, [is3D]);
	const isNavigating = Boolean(pedido || customDest && customNavActive);
	const prevIsNavigatingRef = (0, import_react.useRef)(isNavigating);
	(0, import_react.useEffect)(() => {
		const wasNavigating = prevIsNavigatingRef.current;
		prevIsNavigatingRef.current = isNavigating;
		if (wasNavigating === isNavigating) return;
		const map = mapRef.current;
		if (isNavigating) {
			const needsStateFlip = !is3DRef.current;
			is3DRef.current = true;
			followModeRef.current = true;
			if (map) {
				if (needsStateFlip) skipNextIs3DEaseRef.current = true;
				if (map.getLayer("buildings-3d")) map.setLayoutProperty("buildings-3d", "visibility", "visible");
				map.easeTo({
					center: [driverPosRef.current.lng, driverPosRef.current.lat],
					bearing: headingRef.current,
					pitch: 58,
					zoom: 17,
					duration: 550
				});
			}
			setIs3D(true);
			setFollowMode(true);
		} else {
			const needsStateFlip = is3DRef.current;
			is3DRef.current = false;
			followModeRef.current = false;
			if (map) {
				if (needsStateFlip) skipNextIs3DEaseRef.current = true;
				if (map.getLayer("buildings-3d")) map.setLayoutProperty("buildings-3d", "visibility", "none");
				map.easeTo({
					pitch: 0,
					bearing: 0,
					duration: 450
				});
			}
			setIs3D(false);
			setFollowMode(false);
		}
	}, [isNavigating]);
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		const motoMarker = motoMarkerRef.current;
		if (motoMarker) {
			motoMarker.setLngLat([driverPos.lng, driverPos.lat]);
			motoMarker.setRotation(headingDeg);
		}
		if (map && followModeRef.current) map.easeTo({
			center: [driverPos.lng, driverPos.lat],
			bearing: headingDeg,
			pitch: is3DRef.current ? 58 : 0,
			duration: 550,
			essential: true
		});
	}, [
		driverPos.lat,
		driverPos.lng,
		headingDeg
	]);
	const multiStopSignature = (0, import_react.useMemo)(() => batchStops.map((s) => `${s.stopNumber}:${s.pedido.id}:${s.pedido.destinoLat.toFixed(5)},${s.pedido.destinoLng.toFixed(5)}`).join("|"), [batchStops]);
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		if (!map) return;
		storeMarkerRef.current?.remove();
		storeMarkerRef.current = null;
		if (storePos && loja) {
			const storeEl = createPinMarkerElement({
				label: loja.nome || "Loja",
				variant: "store"
			});
			storeMarkerRef.current = new aA({
				element: storeEl,
				anchor: "bottom"
			}).setLngLat([storePos.lng, storePos.lat]).addTo(map);
		}
		for (const marker of customerMarkersRef.current) marker.remove();
		customerMarkersRef.current = [];
		if (batchStops.length > 1) for (const stop of batchStops) {
			if (!isValidNonZeroCoords(stop.pedido.destinoLat, stop.pedido.destinoLng)) continue;
			const isCurrent = pedido && stop.pedido.id === pedido.id;
			const stopEl = createPinMarkerElement({
				label: canDriverSeeCustomerName(stop.pedido) ? stop.pedido.clienteNome || `Cliente #${stop.pedido.id}` : `Entrega #${stop.pedido.id}`,
				variant: isCurrent ? "customer" : "upcoming",
				stopBadge: stop.stopNumber
			});
			const marker = new aA({
				element: stopEl,
				anchor: "bottom"
			}).setLngLat([stop.pedido.destinoLng, stop.pedido.destinoLat]).addTo(map);
			customerMarkersRef.current.push(marker);
		}
		else if (customerPos && pedido) {
			const cliEl = createPinMarkerElement({
				label: canDriverSeeCustomerName(pedido) ? pedido.clienteNome || "Cliente" : `Entrega #${pedido.id}`,
				variant: "customer"
			});
			const marker = new aA({
				element: cliEl,
				anchor: "bottom"
			}).setLngLat([customerPos.lng, customerPos.lat]).addTo(map);
			customerMarkersRef.current.push(marker);
		}
	}, [
		mapReady,
		storePos?.lat,
		storePos?.lng,
		loja?.nome,
		customerPos?.lat,
		customerPos?.lng,
		pedido?.id,
		pedido?.clienteNome,
		pedido?.chegouLojaEm,
		pedido?.coletadoLojaEm,
		multiStopSignature
	]);
	const driverKey = quantizeCoord(driverPos);
	const storeKey = quantizeCoord(storePos);
	const customerKey = quantizeCoord(customerPos);
	const savedFreightPolyline = pedido?.rotaFretePolyline ?? "";
	const savedPickupPolyline = pedido?.rotaColetaPolyline ?? "";
	(0, import_react.useEffect)(() => {
		if (!pedido || !customerPos) {
			setActiveRouteCoords([]);
			setNextRouteCoords([]);
			setActiveRouteSteps([]);
			return;
		}
		let cancelled = false;
		const offlinePkg = getOfflineDeliveryPackage(pedido.id);
		const freightPolyStr = savedFreightPolyline || offlinePkg?.rotaFretePolyline || "";
		const pickupPolyStr = savedPickupPolyline || offlinePkg?.rotaColetaPolyline || "";
		const savedFreightCoords = freightPolyStr ? decodePolyline6(freightPolyStr) : [];
		const savedPickupCoords = pickupPolyStr ? decodePolyline6(pickupPolyStr) : [];
		const hasSavedFreight = savedFreightCoords.length >= 2;
		const hasSavedPickup = savedPickupCoords.length >= 2;
		const freightTotalKm = typeof pedido.rotaFreteDistanciaKm === "number" && Number.isFinite(pedido.rotaFreteDistanciaKm) && pedido.rotaFreteDistanciaKm > 0 ? pedido.rotaFreteDistanciaKm : typeof pedido.distanciaKm === "number" && Number.isFinite(pedido.distanciaKm) && pedido.distanciaKm > 0 ? pedido.distanciaKm : hasSavedFreight ? computePolylineLengthKm(savedFreightCoords) : 0;
		const freightTotalMin = typeof pedido.rotaFreteDuracaoMin === "number" && Number.isFinite(pedido.rotaFreteDuracaoMin) && pedido.rotaFreteDuracaoMin > 0 ? pedido.rotaFreteDuracaoMin : typeof offlinePkg?.rotaFreteDuracaoMin === "number" && Number.isFinite(offlinePkg.rotaFreteDuracaoMin) && offlinePkg.rotaFreteDuracaoMin > 0 ? offlinePkg.rotaFreteDuracaoMin : null;
		const pickupTotalKm = typeof pedido.rotaColetaDistanciaKm === "number" && Number.isFinite(pedido.rotaColetaDistanciaKm) && pedido.rotaColetaDistanciaKm > 0 ? pedido.rotaColetaDistanciaKm : typeof offlinePkg?.rotaColetaDistanciaKm === "number" && Number.isFinite(offlinePkg.rotaColetaDistanciaKm) && offlinePkg.rotaColetaDistanciaKm > 0 ? offlinePkg.rotaColetaDistanciaKm : hasSavedPickup ? computePolylineLengthKm(savedPickupCoords) : 0;
		const pickupTotalMin = typeof pedido.rotaColetaDuracaoMin === "number" && Number.isFinite(pedido.rotaColetaDuracaoMin) && pedido.rotaColetaDuracaoMin > 0 ? pedido.rotaColetaDuracaoMin : typeof offlinePkg?.rotaColetaDuracaoMin === "number" && Number.isFinite(offlinePkg.rotaColetaDuracaoMin) && offlinePkg.rotaColetaDuracaoMin > 0 ? offlinePkg.rotaColetaDuracaoMin : null;
		const buildSavedSteps = (coords, distanceKm, label) => [{
			instruction: label,
			roadName: "",
			maneuverType: "depart",
			modifier: "straight",
			distanceMeters: Math.round(Math.max(0, distanceKm) * 1e3),
			location: coords[0]
		}, {
			instruction: "Você chegou ao destino",
			roadName: "",
			maneuverType: "arrive",
			modifier: "straight",
			distanceMeters: 0,
			location: coords[coords.length - 1]
		}];
		const calcRemainingFromSaved = (coords, totalKm, totalMin, nearStartThresholdKm) => {
			const startPt = coords[0];
			const remainingKm = haversineKm(driverPos.lat, driverPos.lng, startPt[1], startPt[0]) <= nearStartThresholdKm && totalKm > 0 ? totalKm : Math.min(totalKm > 0 ? totalKm : Infinity, computeRemainingPolylineKm(coords, driverPos));
			const safeKm = Number.isFinite(remainingKm) ? remainingKm : totalKm;
			return {
				remainingKm: safeKm,
				etaMin: totalMin !== null && totalKm > 0 ? Math.max(1, Math.round(totalMin * Math.min(1, safeKm / totalKm))) : Math.max(1, Math.round(safeKm * 2.8))
			};
		};
		const loadRoutes = async () => {
			if (goingToStore && storePos) {
				const pickupTask = hasSavedPickup ? Promise.resolve(null) : fetchOrLoadCachedRoute({
					cacheKey: `pedido_${pedido.id}_to_store`,
					origin: driverPos,
					destination: storePos,
					isOnline,
					avoidDirtRoads: false
				});
				const freightTask = hasSavedFreight ? Promise.resolve(null) : fetchOrLoadCachedRoute({
					cacheKey: `pedido_${pedido.id}_store_to_customer`,
					origin: storePos,
					destination: customerPos,
					isOnline,
					avoidDirtRoads: false
				});
				const [legStore, legCustomer] = await Promise.all([pickupTask, freightTask]);
				if (cancelled) return;
				if (hasSavedPickup) {
					const { remainingKm, etaMin } = calcRemainingFromSaved(savedPickupCoords, pickupTotalKm, pickupTotalMin, .15);
					setActiveRouteCoords(savedPickupCoords);
					setActiveRouteSteps(buildSavedSteps(savedPickupCoords, remainingKm, "Siga a rota até a loja"));
					setNextRouteCoords(hasSavedFreight ? savedFreightCoords : legCustomer?.coordinates ?? []);
					setRouteMetrics({
						toStoreKm: remainingKm,
						toCustomerKm: freightTotalKm > 0 ? freightTotalKm : legCustomer?.distanceKm ?? null,
						etaMin,
						source: "saved"
					});
				} else if (legStore) {
					setActiveRouteCoords(legStore.coordinates);
					setActiveRouteSteps(legStore.steps);
					setNextRouteCoords(hasSavedFreight ? savedFreightCoords : legCustomer?.coordinates ?? []);
					setRouteMetrics({
						toStoreKm: legStore.distanceKm,
						toCustomerKm: freightTotalKm > 0 ? freightTotalKm : legCustomer?.distanceKm ?? null,
						etaMin: legStore.durationMin,
						source: legStore.source
					});
				}
			} else {
				const upcomingChain = [];
				const currentStops = batchStopsRef.current;
				if (currentStops.length > 1) {
					const curIdx = currentStops.findIndex((s) => s.pedido.id === pedido.id);
					const restStops = curIdx >= 0 ? currentStops.slice(curIdx + 1) : currentStops.filter((s) => s.pedido.id !== pedido.id);
					if (restStops.length > 0) {
						upcomingChain.push([customerPos.lng, customerPos.lat]);
						for (const s of restStops) if (isValidNonZeroCoords(s.pedido.destinoLat, s.pedido.destinoLng)) upcomingChain.push([s.pedido.destinoLng, s.pedido.destinoLat]);
					}
				}
				if (hasSavedFreight) {
					if (cancelled) return;
					const { remainingKm, etaMin } = calcRemainingFromSaved(savedFreightCoords, freightTotalKm, freightTotalMin, .25);
					setActiveRouteCoords(savedFreightCoords);
					setNextRouteCoords(upcomingChain);
					setActiveRouteSteps(buildSavedSteps(savedFreightCoords, remainingKm, "Siga a rota salva até o cliente"));
					setRouteMetrics({
						toStoreKm: null,
						toCustomerKm: remainingKm,
						etaMin,
						source: "saved"
					});
					return;
				}
				const legCustomer = await fetchOrLoadCachedRoute({
					cacheKey: `pedido_${pedido.id}_to_customer`,
					origin: driverPos,
					destination: customerPos,
					isOnline,
					avoidDirtRoads: false
				});
				if (cancelled) return;
				setActiveRouteCoords(legCustomer.coordinates);
				setNextRouteCoords(upcomingChain);
				setActiveRouteSteps(legCustomer.steps);
				setRouteMetrics({
					toStoreKm: null,
					toCustomerKm: legCustomer.distanceKm,
					etaMin: legCustomer.durationMin,
					source: legCustomer.source
				});
			}
		};
		loadRoutes();
		return () => {
			cancelled = true;
		};
	}, [
		pedido?.id,
		savedFreightPolyline,
		savedPickupPolyline,
		goingToStore,
		driverKey,
		storeKey,
		customerKey,
		isOnline,
		multiStopSignature
	]);
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		if (!map) return;
		customPinMarkerRef.current?.remove();
		customPinMarkerRef.current = null;
		if (!customDest) return;
		const pinEl = createPinMarkerElement({
			label: customDest.name,
			variant: "search"
		});
		customPinMarkerRef.current = new aA({
			element: pinEl,
			anchor: "bottom"
		}).setLngLat([customDest.lng, customDest.lat]).addTo(map);
	}, [mapReady, customDest]);
	const customDestKey = customDest ? `${customDest.lat.toFixed(5)},${customDest.lng.toFixed(5)}` : "";
	(0, import_react.useEffect)(() => {
		if (!customDest) {
			setCustomRouteCoords([]);
			setCustomRouteSteps([]);
			setCustomRouteMetrics(null);
			setCustomRouteLoading(false);
			return;
		}
		let cancelled = false;
		setCustomRouteLoading(true);
		const loadCustomRoute = async () => {
			try {
				const res = await fetchOrLoadCachedRoute({
					cacheKey: `custom_${customDest.lat.toFixed(4)}_${customDest.lng.toFixed(4)}`,
					origin: driverPos,
					destination: {
						lat: customDest.lat,
						lng: customDest.lng
					},
					isOnline,
					avoidDirtRoads: true
				});
				if (cancelled) return;
				setCustomRouteCoords(res.coordinates);
				setCustomRouteSteps(res.steps);
				setCustomRouteMetrics({
					distanceKm: res.distanceKm,
					durationMin: res.durationMin,
					source: res.source
				});
			} finally {
				if (!cancelled) setCustomRouteLoading(false);
			}
		};
		loadCustomRoute();
		return () => {
			cancelled = true;
		};
	}, [
		customDestKey,
		driverKey,
		isOnline
	]);
	const prevCustomDestIdRef = (0, import_react.useRef)("");
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		if (!map || !customDest || customNavActive) return;
		if (prevCustomDestIdRef.current === customDest.id) return;
		prevCustomDestIdRef.current = customDest.id;
		setFollowMode(false);
		followModeRef.current = false;
		const bounds = new Zp();
		bounds.extend([driverPos.lng, driverPos.lat]);
		bounds.extend([customDest.lng, customDest.lat]);
		map.fitBounds(bounds, {
			padding: {
				top: 100,
				bottom: 185,
				left: 48,
				right: 64
			},
			pitch: is3DRef.current ? 40 : 0,
			maxZoom: 16.5,
			duration: 650
		});
	}, [
		customDest,
		customNavActive,
		driverPos.lat,
		driverPos.lng
	]);
	const handleSearchActiveChange = (0, import_react.useCallback)((active) => {
		setSearchActive(active);
	}, []);
	const handleSelectAddressSuggestion = (0, import_react.useCallback)((item) => {
		prevCustomDestIdRef.current = "";
		setCustomDest(item);
		setCustomNavActive(false);
		setSearchActive(false);
		setCleanMapMode(false);
		if (typeof window !== "undefined" && (window.scrollY !== 0 || window.scrollX !== 0)) window.scrollTo(0, 0);
	}, []);
	const handleCancelCustomRoute = () => {
		prevCustomDestIdRef.current = "";
		setCustomDest(null);
		setCustomNavActive(false);
		setCustomRouteCoords([]);
		setCustomRouteSteps([]);
		setCustomRouteMetrics(null);
		setSearchDismissSignal((c) => c + 1);
		setSearchActive(false);
		if (!pedido) {
			const needsStateFlip = is3DRef.current;
			is3DRef.current = false;
			followModeRef.current = false;
			const map = mapRef.current;
			if (map) {
				if (needsStateFlip) skipNextIs3DEaseRef.current = true;
				if (map.getLayer("buildings-3d")) map.setLayoutProperty("buildings-3d", "visibility", "none");
				map.easeTo({
					pitch: 0,
					bearing: 0,
					duration: 450
				});
			}
			setIs3D(false);
			setFollowMode(false);
		}
	};
	const handleStartCustomNavigation = () => {
		if (!customDest) return;
		const needsStateFlip = !is3DRef.current;
		is3DRef.current = true;
		followModeRef.current = true;
		const map = mapRef.current;
		if (map) {
			if (needsStateFlip) skipNextIs3DEaseRef.current = true;
			if (map.getLayer("buildings-3d")) map.setLayoutProperty("buildings-3d", "visibility", "visible");
			map.easeTo({
				center: [driverPosRef.current.lng, driverPosRef.current.lat],
				bearing: headingRef.current,
				pitch: 58,
				zoom: 17,
				duration: 550
			});
		}
		setIs3D(true);
		setFollowMode(true);
		setCustomNavActive(true);
	};
	const displayedRouteCoords = customDest ? customRouteCoords : activeRouteCoords;
	const displayedNextRouteCoords = customDest ? [] : nextRouteCoords;
	(0, import_react.useEffect)(() => {
		const map = mapRef.current;
		if (!map) return;
		ensureRouteLayers(map, theme, displayedRouteCoords, displayedNextRouteCoords);
	}, [
		mapReady,
		displayedRouteCoords,
		displayedNextRouteCoords,
		theme
	]);
	const handleToggleTheme = () => {
		const next = theme === "light" ? "dark" : "light";
		setTheme(next);
		saveDriverMapTheme(next);
	};
	const handleRecenterFollow = () => {
		setFollowMode(true);
		followModeRef.current = true;
		const map = mapRef.current;
		if (!map) return;
		map.easeTo({
			center: [driverPos.lng, driverPos.lat],
			bearing: headingRef.current,
			pitch: is3DRef.current ? 58 : 0,
			zoom: 17,
			duration: 600
		});
	};
	const handleZoom = (delta) => {
		const map = mapRef.current;
		if (!map) return;
		map.zoomTo(Math.max(11, Math.min(19.5, map.getZoom() + delta)), { duration: 280 });
	};
	const handleFitFullRoute = () => {
		const map = mapRef.current;
		if (!map) return;
		setFollowMode(false);
		followModeRef.current = false;
		const bounds = new Zp();
		bounds.extend([driverPos.lng, driverPos.lat]);
		if (storePos) bounds.extend([storePos.lng, storePos.lat]);
		if (customerPos) bounds.extend([customerPos.lng, customerPos.lat]);
		for (const s of batchStops) if (isValidNonZeroCoords(s.pedido.destinoLat, s.pedido.destinoLng)) bounds.extend([s.pedido.destinoLng, s.pedido.destinoLat]);
		map.fitBounds(bounds, {
			padding: 64,
			pitch: is3DRef.current ? 45 : 0,
			maxZoom: 16.5,
			duration: 650
		});
	};
	const distAteLojaKm = (0, import_react.useMemo)(() => {
		if (routeMetrics.toStoreKm !== null) return routeMetrics.toStoreKm;
		if (!storePos) return null;
		return haversineKm(driverPos.lat, driverPos.lng, storePos.lat, storePos.lng);
	}, [
		routeMetrics.toStoreKm,
		driverPos,
		storePos
	]);
	const distAteClienteKm = (0, import_react.useMemo)(() => {
		const freightKm = pedido && typeof pedido.distanciaKm === "number" && Number.isFinite(pedido.distanciaKm) && pedido.distanciaKm > 0 ? pedido.distanciaKm : null;
		if (goingToStore && freightKm !== null) return freightKm;
		if (!goingToStore && freightKm !== null && storePos && haversineKm(driverPos.lat, driverPos.lng, storePos.lat, storePos.lng) <= .25) return freightKm;
		if (routeMetrics.toCustomerKm !== null) return routeMetrics.toCustomerKm;
		if (!customerPos) return null;
		if (goingToStore && storePos) return haversineKm(storePos.lat, storePos.lng, customerPos.lat, customerPos.lng);
		return haversineKm(driverPos.lat, driverPos.lng, customerPos.lat, customerPos.lng);
	}, [
		pedido,
		routeMetrics.toCustomerKm,
		goingToStore,
		storePos,
		driverPos,
		customerPos
	]);
	const activeDistKm = customDest ? customRouteMetrics?.distanceKm ?? haversineKm(driverPos.lat, driverPos.lng, customDest.lat, customDest.lng) : goingToStore && distAteLojaKm !== null ? distAteLojaKm : distAteClienteKm ?? 0;
	const activeEtaMin = customDest ? customRouteMetrics?.durationMin ?? Math.max(1, Math.round(activeDistKm * 2.8)) : routeMetrics.etaMin ?? Math.max(1, Math.round(activeDistKm * 2.8));
	const effectiveSteps = customDest ? customRouteSteps : activeRouteSteps;
	const nextManeuver = (0, import_react.useMemo)(() => {
		if (!pedido && !customDest || effectiveSteps.length === 0) return null;
		if (customDest && !customNavActive) return null;
		const upcoming = effectiveSteps.find((step, idx) => {
			if (idx === 0 && step.maneuverType === "depart" && effectiveSteps.length > 1) return false;
			return haversineKm(driverPos.lat, driverPos.lng, step.location[1], step.location[0]) * 1e3 > 18 || step.maneuverType === "arrive";
		}) ?? effectiveSteps[effectiveSteps.length - 1];
		const distToTurnMeters = haversineKm(driverPos.lat, driverPos.lng, upcoming.location[1], upcoming.location[0]) * 1e3;
		return {
			step: upcoming,
			distanceMeters: distToTurnMeters,
			distanceLabel: formatManeuverDistance(distToTurnMeters)
		};
	}, [
		pedido,
		customDest,
		customNavActive,
		effectiveSteps,
		driverPos.lat,
		driverPos.lng
	]);
	const currentBatchStopNumber = (0, import_react.useMemo)(() => {
		if (!pedido || batchStops.length <= 1) return 1;
		return batchStops.find((s) => s.pedido.id === pedido.id)?.stopNumber ?? 1;
	}, [pedido, batchStops]);
	const isZeComeiaVoice = voiceConfig.driverPersona === "ze_comeia";
	const isLendarioVoice = voiceConfig.driverPersona === "lendario";
	(0, import_react.useEffect)(() => {
		if (voiceConfig.enabled && isZeComeiaVoice) prefetchAllZeComeiaVoices();
		else if (isLendarioVoice) preloadAllLendarioAudios();
	}, [
		voiceConfig.enabled,
		isZeComeiaVoice,
		isLendarioVoice
	]);
	(0, import_react.useEffect)(() => {
		if (!voiceConfig.enabled) return;
		if (customDest) {
			if (!customNavActive) return;
			const customRouteKey = `custom:${customDest.id}`;
			if (lastVoiceRouteKeyRef.current !== customRouteKey) {
				lastVoiceRouteKeyRef.current = customRouteKey;
				routeStartedAtRef.current = Date.now();
				minTargetDistOnLegRef.current = Infinity;
				hadMovedOnLegRef.current = false;
				stoppedSinceRef.current = null;
				lastMotionAnchorRef.current = {
					lat: driverPos.lat,
					lng: driverPos.lng
				};
				if (!isLendarioVoice && !isZeComeiaVoice) speakFemaleGpsInstruction(`Iniciando rota para ${customDest.name}.`, {
					dedupeKey: `start:${customRouteKey}`,
					chime: "turn"
				});
			}
			return;
		}
		if (!pedido) return;
		const totalStops = Math.max(1, batchStops.length);
		const routeKey = `${pedido.id}:${goingToStore ? "store" : "customer"}:${currentBatchStopNumber}/${totalStops}`;
		if (lastVoiceRouteKeyRef.current !== routeKey) {
			const hadPrevious = lastVoiceRouteKeyRef.current !== "";
			lastVoiceRouteKeyRef.current = routeKey;
			routeStartedAtRef.current = Date.now();
			minTargetDistOnLegRef.current = Infinity;
			hadMovedOnLegRef.current = false;
			stoppedSinceRef.current = null;
			lastMotionAnchorRef.current = {
				lat: driverPos.lat,
				lng: driverPos.lng
			};
			if (isLendarioVoice) {
				if (goingToStore) speakLendarioDriverEvent("seguir_loja", {
					dedupeKey: `lendario_seguir_loja:${pedido.id}`,
					priority: "lifecycle",
					fallbackText: buildNavigationVoicePhrase({
						event: "route_start",
						targetName: loja?.nome || "a loja",
						stopNumber: currentBatchStopNumber,
						totalStops
					}),
					chime: "turn"
				});
			} else if (isZeComeiaVoice) speakZeComeiaGpsEvent("route_start", {
				dedupeKey: `ze_start:${routeKey}`,
				chime: "turn"
			});
			else {
				const targetName = goingToStore ? loja?.nome || "a loja" : canDriverSeeCustomerName(pedido) ? pedido.clienteNome || "o cliente" : "o cliente";
				const phrase = buildNavigationVoicePhrase({
					event: hadPrevious && !goingToStore && totalStops > 1 ? "next_stop" : "route_start",
					targetName,
					stopNumber: currentBatchStopNumber,
					totalStops
				});
				speakFemaleGpsInstruction(phrase, {
					dedupeKey: `start:${routeKey}`,
					chime: "turn"
				});
			}
		}
	}, [
		voiceConfig.enabled,
		isZeComeiaVoice,
		isLendarioVoice,
		pedido?.id,
		pedido?.clienteNome,
		pedido?.chegouLojaEm,
		pedido?.coletadoLojaEm,
		goingToStore,
		loja?.nome,
		currentBatchStopNumber,
		batchStops.length,
		driverPos.lat,
		driverPos.lng,
		customDest,
		customNavActive
	]);
	(0, import_react.useEffect)(() => {
		if (!voiceConfig.enabled || !isZeComeiaVoice && !isLendarioVoice || !pedido) {
			stoppedSinceRef.current = null;
			return;
		}
		const anchor = lastMotionAnchorRef.current;
		const movedMeters = anchor ? haversineKm(anchor.lat, anchor.lng, driverPos.lat, driverPos.lng) * 1e3 : 0;
		if ((typeof driverSpeed === "number" && Number.isFinite(driverSpeed) && driverSpeed > .3 ? driverSpeed * 3.6 : 0) >= 6 || movedMeters >= 20) {
			hadMovedOnLegRef.current = true;
			stoppedSinceRef.current = null;
			lastMotionAnchorRef.current = {
				lat: driverPos.lat,
				lng: driverPos.lng
			};
		}
	}, [
		voiceConfig.enabled,
		isZeComeiaVoice,
		isLendarioVoice,
		pedido?.id,
		driverPos.lat,
		driverPos.lng,
		driverSpeed
	]);
	(0, import_react.useEffect)(() => {
		if (!voiceConfig.enabled || !isZeComeiaVoice || !pedido) return;
		const timer = window.setInterval(() => {
			if (!hadMovedOnLegRef.current) return;
			if (activeDistKm <= .12) {
				stoppedSinceRef.current = null;
				return;
			}
			const currentSpeedKmh = typeof driverSpeed === "number" && Number.isFinite(driverSpeed) && driverSpeed > .3 ? driverSpeed * 3.6 : 0;
			const now = Date.now();
			if (currentSpeedKmh <= 2) {
				if (stoppedSinceRef.current === null) stoppedSinceRef.current = now;
				else if (now - stoppedSinceRef.current >= 18e3 && now - lastStoppedAtRef.current >= 75e3) {
					lastStoppedAtRef.current = now;
					stoppedSinceRef.current = null;
					speakZeComeiaGpsEvent("stopped_traffic_light", {
						dedupeKey: `ze_stop:${pedido.id}:${Math.floor(now / 6e4)}`,
						chime: "none"
					});
				}
			} else stoppedSinceRef.current = null;
		}, 2e3);
		return () => window.clearInterval(timer);
	}, [
		voiceConfig.enabled,
		isZeComeiaVoice,
		pedido?.id,
		activeDistKm,
		driverSpeed
	]);
	(0, import_react.useEffect)(() => {
		if (!voiceConfig.enabled) return;
		if (customDest && !customNavActive) return;
		if (!customDest && !pedido) return;
		const targetDistMeters = activeDistKm * 1e3;
		const activeTargetId = customDest ? `custom_${customDest.id}` : `${pedido?.id ?? ""}`;
		const legPrefix = customDest ? `custom:${customDest.id}` : `${pedido?.id ?? ""}:${goingToStore ? "store" : "customer"}`;
		const arrivalKey = customDest ? `custom_arr:${customDest.id}` : `${pedido?.id ?? ""}:${goingToStore ? "arr_store" : "arr_customer"}`;
		if (Number.isFinite(targetDistMeters) && targetDistMeters > 0) {
			if (targetDistMeters < minTargetDistOnLegRef.current) minTargetDistOnLegRef.current = targetDistMeters;
		}
		if (Number.isFinite(targetDistMeters) && targetDistMeters > 0 && targetDistMeters <= 55 && lastVoiceArrivalKeyRef.current !== arrivalKey) {
			lastVoiceArrivalKeyRef.current = arrivalKey;
			if (customDest) {
				speakFemaleGpsInstruction(`Você chegou ao destino: ${customDest.name}.`, {
					dedupeKey: arrivalKey,
					chime: "arrive"
				});
				return;
			}
			const fallbackPhrase = buildNavigationVoicePhrase({
				event: goingToStore ? "arrive_store" : "arrive_customer",
				targetName: goingToStore ? loja?.nome : pedido && canDriverSeeCustomerName(pedido) ? pedido.clienteNome : ""
			});
			if (isLendarioVoice && pedido) speakLendarioDriverEvent(goingToStore ? "chegou_loja" : "chegou_cliente", {
				dedupeKey: goingToStore ? `lendario_chegou_loja:${pedido.id}` : `lendario_chegou_cliente:${pedido.id}`,
				priority: "lifecycle",
				fallbackText: fallbackPhrase,
				chime: "arrive"
			});
			else if (isZeComeiaVoice) speakZeComeiaGpsEvent("arrived_destination", {
				dedupeKey: `ze_${arrivalKey}`,
				chime: "arrive",
				ignoreCooldown: true
			});
			else speakFemaleGpsInstruction(fallbackPhrase, {
				dedupeKey: arrivalKey,
				chime: "arrive"
			});
			return;
		}
		if ((isZeComeiaVoice || isLendarioVoice) && Number.isFinite(targetDistMeters) && targetDistMeters > 70) {
			const now = Date.now();
			let minDistToRouteMeters = Infinity;
			if (displayedRouteCoords.length >= 2) for (let i = 0; i < displayedRouteCoords.length; i += 1) {
				const [rLng, rLat] = displayedRouteCoords[i];
				const d = haversineKm(driverPos.lat, driverPos.lng, rLat, rLng) * 1e3;
				if (d < minDistToRouteMeters) minDistToRouteMeters = d;
			}
			const passedDestination = minTargetDistOnLegRef.current < 180 && targetDistMeters > minTargetDistOnLegRef.current + 90;
			const offRoute = displayedRouteCoords.length >= 2 && minDistToRouteMeters > 75 && hadMovedOnLegRef.current;
			if ((passedDestination || offRoute) && now - lastWrongWayAtRef.current >= 25e3) {
				lastWrongWayAtRef.current = now;
				if (isLendarioVoice) speakLendarioDriverEvent("errou_caminho", {
					dedupeKey: `lendario_wrong:${legPrefix}:${Math.floor(now / 25e3)}`,
					priority: "gps",
					fallbackText: "Recalculando rota.",
					chime: "turn"
				});
				else speakZeComeiaGpsEvent("wrong_way", {
					dedupeKey: `ze_wrong:${legPrefix}:${Math.floor(now / 45e3)}`,
					chime: "turn"
				});
				return;
			}
		}
		if (isZeComeiaVoice && Number.isFinite(targetDistMeters) && targetDistMeters <= 230 && targetDistMeters > 70 && lastVoice200mKeyRef.current !== legPrefix) {
			lastVoice200mKeyRef.current = legPrefix;
			speakZeComeiaGpsEvent("distance_200m", {
				dedupeKey: `ze_200m:${legPrefix}`,
				chime: "turn"
			});
			return;
		}
		if (isZeComeiaVoice && Number.isFinite(activeDistKm) && activeDistKm >= 2 && lastLongRouteKeyRef.current !== legPrefix && Date.now() - routeStartedAtRef.current >= 12e3) {
			lastLongRouteKeyRef.current = legPrefix;
			speakZeComeiaGpsEvent("long_route", {
				dedupeKey: `ze_long:${legPrefix}`,
				chime: "none"
			});
			return;
		}
		if (!nextManeuver) return;
		const mDist = nextManeuver.distanceMeters;
		const stepSig = `${activeTargetId}:${nextManeuver.step.maneuverType}:${nextManeuver.step.modifier}:${nextManeuver.step.roadName}`;
		if (isLendarioVoice && mDist <= 220 && mDist >= 25) {
			if (nextManeuver.step.hasSpeedCamera === true) {
				speakLendarioDriverEvent("radar", {
					dedupeKey: `lendario_radar:${stepSig}`,
					priority: "gps",
					fallbackText: "Atenção, radar à frente."
				});
				return;
			}
			if (nextManeuver.step.hasTrafficSignal === true) {
				speakLendarioDriverEvent("semaforo", {
					dedupeKey: `lendario_semaforo:${stepSig}`,
					priority: "gps",
					fallbackText: "Atenção, semáforo à frente."
				});
				return;
			}
		}
		if (mDist <= 85 && mDist >= 15) {
			if (isLendarioVoice) {
				const clip = getLendarioManeuverClip(nextManeuver.step.maneuverType, nextManeuver.step.modifier, nextManeuver.step.instruction, "now");
				if (clip) {
					const fallbackPhrase = buildNavigationVoicePhrase({
						event: "turn_now",
						instruction: nextManeuver.step.instruction,
						distanceMeters: mDist
					});
					speakLendarioDriverEvent(clip, {
						dedupeKey: `lendario_now:${stepSig}:${clip}`,
						priority: "gps",
						fallbackText: fallbackPhrase,
						chime: "turn"
					});
				}
			} else if (isZeComeiaVoice) {
				const zeEvent = getZeComeiaManeuverEvent(nextManeuver.step.maneuverType, nextManeuver.step.modifier, nextManeuver.step.instruction);
				speakZeComeiaGpsEvent(zeEvent, {
					dedupeKey: `ze_now:${stepSig}`,
					chime: "turn"
				});
			} else {
				const phrase = buildNavigationVoicePhrase({
					event: "turn_now",
					instruction: nextManeuver.step.instruction,
					distanceMeters: mDist
				});
				speakFemaleGpsInstruction(phrase, {
					dedupeKey: `now:${stepSig}`,
					chime: "turn"
				});
			}
		} else if (mDist <= 260 && mDist >= 160 && isLendarioVoice) {
			const clip200m = getLendarioManeuverClip(nextManeuver.step.maneuverType, nextManeuver.step.modifier, nextManeuver.step.instruction, "advance_200m");
			if (clip200m) {
				const fallbackPhrase = buildNavigationVoicePhrase({
					event: "turn_advance",
					instruction: nextManeuver.step.instruction,
					distanceMeters: mDist
				});
				speakLendarioDriverEvent(clip200m, {
					dedupeKey: `lendario_adv:${stepSig}:${clip200m}`,
					priority: "gps",
					fallbackText: fallbackPhrase
				});
			}
		} else if (mDist <= 320 && mDist >= 160 && !isLendarioVoice) {
			if (isZeComeiaVoice) {
				const zeEvent = getZeComeiaManeuverEvent(nextManeuver.step.maneuverType, nextManeuver.step.modifier, nextManeuver.step.instruction);
				speakZeComeiaGpsEvent(zeEvent, {
					dedupeKey: `ze_adv:${stepSig}`,
					chime: "none"
				});
			} else {
				const phrase = buildNavigationVoicePhrase({
					event: "turn_advance",
					instruction: nextManeuver.step.instruction,
					distanceMeters: mDist
				});
				speakFemaleGpsInstruction(phrase, {
					dedupeKey: `adv:${stepSig}`,
					chime: "none"
				});
			}
		}
	}, [
		voiceConfig.enabled,
		isZeComeiaVoice,
		isLendarioVoice,
		pedido?.id,
		pedido?.clienteNome,
		goingToStore,
		loja?.nome,
		activeDistKm,
		displayedRouteCoords,
		customDest,
		customNavActive,
		driverPos.lat,
		driverPos.lng,
		nextManeuver
	]);
	const speedKmh = (0, import_react.useMemo)(() => {
		if (typeof driverSpeed === "number" && Number.isFinite(driverSpeed) && driverSpeed > .3) return Math.round(driverSpeed * 3.6);
		return 0;
	}, [driverSpeed]);
	const renderManeuverIcon = (type, modifier) => {
		if (type === "arrive") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "w-5 h-5 text-white" });
		if (modifier === "uturn" || type === "roundabout" || type === "rotary") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-5 h-5 text-white" });
		if (modifier.includes("left")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerUpLeft, { className: "w-5 h-5 text-white" });
		if (modifier.includes("right")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerUpRight, { className: "w-5 h-5 text-white" });
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "w-5 h-5 text-white" });
	};
	const destinoTitulo = pedido ? goingToStore ? loja?.nome || "Ir até a loja" : canDriverSeeCustomerName(pedido) ? pedido.clienteNome || "Entregar ao cliente" : `Entrega #${pedido.id}` : "GPS 3D BTMFood";
	const destinoSubtitulo = pedido ? goingToStore ? loja?.endereco || "Coleta na loja" : pedido.enderecoEntrega : isOnline ? "Pronto para corridas · Prédios 3D ativos" : "Modo offline ativo · GPS em tempo real";
	const isDarkTheme = theme === "dark";
	const isKeyboardOpen = Boolean(isFullscreen && viewportRect?.keyboardOpen);
	const showHeader = isFullscreen || !cleanMapMode;
	const hideChromeForTyping = Boolean(isFullscreen && searchActive && isKeyboardOpen);
	const wrapperClass = isFullscreen ? "fixed inset-0 z-[80] w-full max-w-[100vw] overflow-hidden flex flex-col bg-[#15131B]" : "w-full max-w-full min-w-0 rounded-2xl overflow-hidden border-2 border-[#FF6A00]/45 bg-white shadow-sm";
	const fullscreenViewportStyle = isFullscreen && viewportRect ? {
		top: viewportRect.top,
		left: 0,
		right: 0,
		width: "100%",
		maxWidth: "100vw",
		height: viewportRect.height,
		bottom: "auto"
	} : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: wrapperClass,
		style: fullscreenViewportStyle,
		"data-fullscreen-map": isFullscreen ? "true" : void 0,
		children: [
			isFullscreen && !isOnline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				"aria-live": "polite",
				className: "w-full max-w-full bg-red-600 text-white px-3 py-2 flex items-center justify-center gap-2 text-center shrink-0 border-b border-red-700/60",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-4 h-4 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-extrabold leading-snug tracking-tight",
					children: "Você está sem internet. Conclua a entrega e volte para área com cobertura."
				})]
			}),
			showHeader && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `relative z-50 w-full max-w-full min-w-0 overflow-hidden px-3 pb-2.5 flex items-center justify-between gap-2 shrink-0 ${isFullscreen ? "pt-[max(0.625rem,env(safe-area-inset-top,0px))]" : "pt-2.5"} ${isDarkTheme ? "bg-[#1D1924] text-white border-b border-[#FF6A00]/35" : "bg-gradient-to-r from-[#FF6A00] to-[#E85900] text-white"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 min-w-0 flex-1 overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-8 h-8 rounded-xl bg-white/18 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { className: "w-4 h-4 text-white" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm font-black truncate leading-tight",
								children: destinoTitulo
							}), pedido && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono-num text-[10px] sm:text-[11px] font-black bg-white text-[#FF6A00] px-1.5 py-0.5 rounded-md shrink-0 whitespace-nowrap",
								children: [
									activeDistKm.toFixed(1),
									" km · ~",
									activeEtaMin,
									" min"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold text-white/90 truncate",
							children: destinoSubtitulo
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 shrink-0",
					children: [onOpenOfflineMaps && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onOpenOfflineMaps,
						title: "Filtrar e baixar mapa offline de qualquer cidade do Brasil",
						className: "h-8 px-2 sm:px-2.5 rounded-lg bg-white text-[#FF6A00] hover:bg-[#FFF3E8] text-[10.5px] sm:text-[11px] font-black inline-flex items-center gap-1 shadow-xs whitespace-nowrap cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden xs:inline",
							children: "Cidades BR"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setFullscreen(!isFullscreen),
						"aria-label": isFullscreen ? "Sair da tela cheia" : "Abrir mapa 3D em tela cheia",
						className: isFullscreen ? "h-9 px-3 rounded-xl bg-white text-[#D94D00] hover:bg-[#FFF3E8] text-xs font-black inline-flex items-center gap-1.5 shadow-sm whitespace-nowrap shrink-0 cursor-pointer active:scale-95 transition-all" : "h-8 px-2 sm:px-2.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-[10.5px] sm:text-[11px] font-extrabold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer",
						children: isFullscreen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { className: "w-4 h-4 shrink-0" }), "Fechar"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3.5 h-3.5 shrink-0" }), "Tela cheia"] })
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onTouchStartCapture: handleMapTouchStartCapture,
				onTouchMoveCapture: handleMapTouchMoveCapture,
				onTouchEndCapture: handleMapTouchEndCapture,
				onTouchCancelCapture: handleMapTouchEndCapture,
				onPointerDownCapture: handleMapPointerDownCapture,
				onPointerMoveCapture: handleMapPointerMoveCapture,
				onPointerUpCapture: handleMapTouchEndCapture,
				onPointerCancelCapture: handleMapTouchEndCapture,
				className: `relative w-full max-w-full min-w-0 overflow-hidden ${isFullscreen ? "flex-1 min-h-0" : "h-[340px] sm:h-[400px]"} ${isDarkTheme ? "bg-[#15131B]" : "bg-[#FFF8F2]"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: containerRef,
						className: "absolute inset-0 w-full h-full",
						style: { touchAction: "none" }
					}),
					!cleanMapMode && !hideChromeForTyping && (nextManeuver ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-3 left-3 right-16 z-20 min-w-0 max-w-full pointer-events-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-w-full min-w-0 overflow-hidden bg-[#1A1622]/95 border-2 border-[#FF6A00] text-white rounded-2xl px-2.5 sm:px-3 py-2 shadow-xl backdrop-blur-xs flex items-center gap-2 sm:gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FF6A00] flex items-center justify-center shrink-0 shadow-md",
								children: renderManeuverIcon(nextManeuver.step.maneuverType, nextManeuver.step.modifier)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline gap-1.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-num text-sm font-black text-[#FF9447] shrink-0",
										children: nextManeuver.distanceLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-bold text-white/70 truncate",
										children: customDest ? `até ${customDest.name}` : goingToStore ? "até a loja" : "até o cliente"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold text-white truncate leading-snug",
									children: nextManeuver.step.instruction
								})]
							})]
						}), hasOutdatedMapPack && onOpenOfflineMaps && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenOfflineMaps,
							className: "mt-1.5 max-w-full pointer-events-auto bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-black px-2.5 py-1 rounded-lg shadow-lg inline-flex items-center gap-1 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: "Mapa desatualizado, atualizar"
							})]
						})]
					}) : hasOutdatedMapPack && onOpenOfflineMaps ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute top-3 left-3 right-16 z-20 min-w-0 max-w-full pointer-events-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenOfflineMaps,
							className: "max-w-full bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-black px-3 py-1.5 rounded-xl shadow-lg inline-flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: "Mapa desatualizado, atualizar"
							})]
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-3 left-3 right-16 z-20 min-w-0 max-w-full flex flex-wrap items-center gap-1.5 pointer-events-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `max-w-full truncate px-2.5 py-1 rounded-xl text-[10px] font-black shadow-md backdrop-blur-xs border leading-tight ${isDarkTheme ? "bg-[#1D1924]/90 text-[#FF9447] border-[#FF6A00]/40" : "bg-white/95 text-[#FF6A00] border-[#FFD6BA]"}`,
							children: [
								is3D ? "GPS 3D ATIVO" : "GPS 2D",
								" ·",
								" ",
								followMode ? "Seguindo moto" : "Mapa livre"
							]
						}), !isOnline && downloadedPacksCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "max-w-full truncate px-2.5 py-1 rounded-xl text-[10px] font-black bg-emerald-600 text-white shadow-md",
							children: "Mapa offline ativo"
						})]
					})),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-3 right-3 z-40 flex flex-col items-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"data-clean-toggle": "true",
							onClick: handleToggleCleanMapMode,
							title: cleanMapMode ? "Mostrar botões e cartões do mapa" : "Esconder botões e ver mapa limpo para pilotar",
							"aria-label": cleanMapMode ? "Mostrar botões e cartões do mapa" : "Esconder botões e ver mapa limpo",
							"aria-pressed": cleanMapMode,
							className: `w-9 h-9 rounded-xl shadow-lg border flex items-center justify-center cursor-pointer transition-all active:scale-95 ${cleanMapMode ? "bg-[#FF6A00] border-white text-white" : isDarkTheme ? "bg-[#241F2D]/95 border-[#FF6A00]/60 text-[#FFB27A]" : "bg-white/95 border-[#FFD6BA] text-[#FF6A00]"}`,
							children: cleanMapMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" })
						}), !cleanMapMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleToggleTheme,
								title: isDarkTheme ? "Trocar para modo claro laranja (dia)" : "Trocar para modo escuro laranja (noite)",
								className: `w-11 h-11 rounded-xl shadow-lg border flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 ${isDarkTheme ? "bg-[#241F2D] border-[#FF6A00]/60 text-[#FFB27A]" : "bg-white border-[#FFD6BA] text-[#FF6A00]"}`,
								children: [isDarkTheme ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] font-black leading-none mt-0.5",
									children: isDarkTheme ? "DIA" : "NOITE"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setIs3D((prev) => !prev),
								title: "Alternar visão 3D / 2D",
								className: `w-10 h-10 rounded-xl shadow-lg border flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 ${is3D ? "bg-[#FF6A00] border-white text-white" : isDarkTheme ? "bg-[#241F2D] border-[#FF6A00]/50 text-white" : "bg-white border-[#FFD6BA] text-neutral-700"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] font-black leading-none mt-0.5",
									children: is3D ? "3D" : "2D"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-xl shadow-lg border overflow-hidden flex flex-col ${isDarkTheme ? "bg-[#241F2D] border-[#FF6A00]/50 text-white" : "bg-white border-[#FFD6BA] text-neutral-800"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleZoom(1),
										"aria-label": "Aumentar zoom",
										className: "w-10 h-9 flex items-center justify-center hover:bg-[#FF6A00]/15 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-px ${isDarkTheme ? "bg-white/10" : "bg-[#FFE4D1]"}` }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleZoom(-1),
										"aria-label": "Diminuir zoom",
										className: "w-10 h-9 flex items-center justify-center hover:bg-[#FF6A00]/15 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "w-4 h-4" })
									})
								]
							}),
							pedido && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleFitFullRoute,
								title: "Ver rota completa",
								className: `w-10 h-10 rounded-xl shadow-lg border flex items-center justify-center cursor-pointer transition-all active:scale-95 ${isDarkTheme ? "bg-[#241F2D] border-[#FF6A00]/50 text-[#FFB27A]" : "bg-white border-[#FFD6BA] text-[#FF6A00]"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-4 h-4" })
							})
						] })]
					}),
					!cleanMapMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute bottom-[max(0.75rem,env(safe-area-inset-bottom,0px))] left-3 right-3 z-30 min-w-0 max-w-full flex flex-col gap-2 pointer-events-none",
						children: [!hideChromeForTyping && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-w-full min-w-0 flex items-end justify-between gap-1.5 sm:gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 sm:gap-2 min-w-0 pointer-events-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl shadow-lg border-2 flex flex-col items-center justify-center leading-none ${isDarkTheme ? "bg-[#1D1924]/95 border-[#FF6A00] text-white" : "bg-white/95 border-[#FF6A00] text-neutral-900"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-num text-sm sm:text-base font-black leading-none",
										children: speedKmh
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[7.5px] sm:text-[8px] font-black text-[#FF6A00] uppercase mt-0.5",
										children: "km/h"
									})]
								}), onOpenOfflineMaps && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: onOpenOfflineMaps,
									className: `h-10 min-w-0 max-w-full px-2.5 sm:px-3 rounded-xl shadow-lg border text-[10.5px] sm:text-[11px] font-extrabold inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer active:scale-95 transition-all ${isDarkTheme ? "bg-[#241F2D]/95 border-[#FF6A00]/50 text-[#FFB27A]" : "bg-white/95 border-[#FFD6BA] text-[#FF6A00]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: downloadedPacksCount > 0 ? `Offline (${downloadedPacksCount})` : "Baixar mapa"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleRecenterFollow,
								className: `pointer-events-auto shrink-0 h-10 px-2.5 sm:px-3.5 rounded-xl shadow-lg text-[11px] sm:text-xs font-black inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer active:scale-95 transition-all ${followMode ? "bg-[#FF6A00] text-white border-2 border-white" : "bg-neutral-950 text-white border-2 border-[#FF6A00]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: followMode ? "Seguindo" : "Seguir moto" })]
							})]
						}), isFullscreen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pointer-events-auto w-full max-w-full min-w-0 flex flex-col gap-2",
							children: customDest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `w-full max-w-full min-w-0 overflow-hidden rounded-2xl shadow-2xl border-2 px-3 sm:px-3.5 py-2.5 flex items-center gap-2 sm:gap-2.5 backdrop-blur-md ${isDarkTheme ? "bg-[#1D1924]/95 border-[#FF6A00] text-white" : "bg-white/95 border-[#FF6A00] text-neutral-900"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-[#FF6A00] text-white flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-black truncate leading-tight",
											children: customDest.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: `text-[11px] font-bold truncate mt-0.5 ${isDarkTheme ? "text-[#FFB27A]" : "text-[#CC5200]"}`,
											children: [customRouteLoading ? "Calculando rota..." : `${activeDistKm.toFixed(1)} km · ~${activeEtaMin} min`, pedido ? ` · Pedido #${pedido.id} ativo` : ""]
										})]
									}),
									!customNavActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleStartCustomNavigation,
										className: "h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-black shrink-0 cursor-pointer active:scale-95 transition-all",
										children: "Iniciar"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-8 px-2.5 rounded-xl bg-emerald-600 text-white text-[10px] font-black inline-flex items-center shrink-0",
										children: "Navegando"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleCancelCustomRoute,
										"aria-label": "Cancelar rota pesquisada",
										title: "Cancelar rota",
										className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-colors ${isDarkTheme ? "bg-white/10 hover:bg-white/20 text-white" : "bg-neutral-100 hover:bg-neutral-200 text-neutral-700"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddressSearchOverlay, {
								isDarkTheme,
								isFullscreen,
								isOnline,
								downloadedPacksCount,
								driverPosRef,
								dismissSignal: searchDismissSignal,
								onSelect: handleSelectAddressSuggestion,
								onActiveChange: handleSearchActiveChange
							})
						})]
					})
				]
			})
		]
	});
};
// src/assets/images/entregador_bg_motos_1798308038916.jpg
var entregador_bg_motos_1798308038916_default = "/assets/entregador_bg_motos_1798308038916-C_LCGLGY.jpg";
// src/components/OfflineRegionMapModal.tsx
function formatShortDate(ts) {
	try {
		return new Date(ts).toLocaleDateString("pt-BR", {
			day: "2-digit",
			month: "2-digit",
			year: "numeric"
		});
	} catch {
		return "-";
	}
}
function normalizeSearchText(text) {
	return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
var PAGE_SIZE = 45;
var OfflineRegionMapModal = ({ open, onClose, isOnline, lojas, onPacksChanged }) => {
	const [selectedUf, setSelectedUf] = (0, import_react.useState)("ALL");
	const [search, setSearch] = (0, import_react.useState)("");
	const [activeTab, setActiveTab] = (0, import_react.useState)("all");
	const [visibleLimit, setVisibleLimit] = (0, import_react.useState)(PAGE_SIZE);
	const [allBrazilCities, setAllBrazilCities] = (0, import_react.useState)([]);
	const [loadingCatalog, setLoadingCatalog] = (0, import_react.useState)(false);
	const [packs, setPacks] = (0, import_react.useState)([]);
	const [loadingPacks, setLoadingPacks] = (0, import_react.useState)(true);
	const [downloadingCityId, setDownloadingCityId] = (0, import_react.useState)(null);
	const [resolvingCityId, setResolvingCityId] = (0, import_react.useState)(null);
	const [progress, setProgress] = (0, import_react.useState)(null);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [successMsg, setSuccessMsg] = (0, import_react.useState)(null);
	const [voiceConfig, setVoiceConfig] = (0, import_react.useState)(() => readGpsVoiceConfig());
	const [voiceSampleBusy, setVoiceSampleBusy] = (0, import_react.useState)(false);
	const [voiceSampleError, setVoiceSampleError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		preloadFemaleGpsVoices();
		setVoiceConfig(readGpsVoiceConfig());
		setVoiceSampleError(null);
	}, [open]);
	const selectedVoiceValue = voiceConfig.driverPersona === "lendario" ? "lendario" : "padrao";
	const handleSelectDriverVoice = (value) => {
		setVoiceSampleError(null);
		if (value === "lendario") {
			const next = setDriverGpsVoicePersona("lendario");
			setVoiceConfig(next);
			handleTestDriverVoice("lendario", next.style);
			return;
		}
		const next = installOfflineFemaleVoicePack("clara");
		setVoiceConfig(next);
	};
	const handleTestDriverVoice = async (persona, style) => {
		setVoiceSampleError(null);
		setVoiceSampleBusy(true);
		try {
			const res = await speakDriverVoiceSample(persona ?? voiceConfig.driverPersona, style ?? voiceConfig.style);
			if (!res.ok && res.error) setVoiceSampleError(res.error);
		} finally {
			setVoiceSampleBusy(false);
		}
	};
	const priorityCities = (0, import_react.useMemo)(() => buildAvailableOfflineCities(lojas), [lojas]);
	const packsById = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const p of packs) map.set(p.cityId, p);
		return map;
	}, [packs]);
	const reloadPacks = async () => {
		setLoadingPacks(true);
		try {
			const list = await listDownloadedMapPacks();
			setPacks(list);
			onPacksChanged?.(list);
		} finally {
			setLoadingPacks(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (!open) return;
		let cancelled = false;
		setErrorMsg(null);
		setSuccessMsg(null);
		setVisibleLimit(PAGE_SIZE);
		reloadPacks();
		const loadBrazilDirectory = async () => {
			setLoadingCatalog(true);
			try {
				const list = await fetchAllBrazilCities(priorityCities);
				if (!cancelled) setAllBrazilCities(list);
			} finally {
				if (!cancelled) setLoadingCatalog(false);
			}
		};
		loadBrazilDirectory();
		return () => {
			cancelled = true;
		};
	}, [open, priorityCities]);
	(0, import_react.useEffect)(() => {
		setVisibleLimit(PAGE_SIZE);
	}, [
		selectedUf,
		search,
		activeTab
	]);
	const mergedCities = (0, import_react.useMemo)(() => {
		const byId = /* @__PURE__ */ new Map();
		for (const p of packs) byId.set(p.cityId, {
			id: p.cityId,
			name: p.name,
			state: p.state,
			lat: p.lat,
			lng: p.lng,
			radiusKm: p.radiusKm
		});
		const base = allBrazilCities.length > 0 ? allBrazilCities : priorityCities.map((c) => ({
			id: c.id,
			name: c.name,
			state: c.state,
			lat: c.lat,
			lng: c.lng,
			radiusKm: c.radiusKm
		}));
		for (const c of base) if (!byId.has(c.id)) byId.set(c.id, c);
		return Array.from(byId.values());
	}, [
		allBrazilCities,
		priorityCities,
		packs
	]);
	const filteredCities = (0, import_react.useMemo)(() => {
		const q = normalizeSearchText(search);
		const list = mergedCities.filter((c) => {
			if (activeTab === "downloaded" && !packsById.has(c.id)) return false;
			if (selectedUf !== "ALL" && c.state !== selectedUf) return false;
			if (!q) return true;
			const normName = normalizeSearchText(c.name);
			const normFull = `${normName} ${c.state.toLowerCase()}`;
			return normName.includes(q) || normFull.includes(q);
		});
		const priorityIds = new Set(priorityCities.map((c) => c.id));
		list.sort((a, b) => {
			const aDown = packsById.has(a.id) ? 0 : 1;
			const bDown = packsById.has(b.id) ? 0 : 1;
			if (aDown !== bDown) return aDown - bDown;
			if (q) {
				const aStarts = normalizeSearchText(a.name).startsWith(q) ? 0 : 1;
				const bStarts = normalizeSearchText(b.name).startsWith(q) ? 0 : 1;
				if (aStarts !== bStarts) return aStarts - bStarts;
			} else if (selectedUf === "ALL") {
				const aPri = priorityIds.has(a.id) ? 0 : 1;
				const bPri = priorityIds.has(b.id) ? 0 : 1;
				if (aPri !== bPri) return aPri - bPri;
			}
			return a.name.localeCompare(b.name, "pt-BR");
		});
		return list;
	}, [
		mergedCities,
		activeTab,
		selectedUf,
		search,
		packsById,
		priorityCities
	]);
	const visibleCities = (0, import_react.useMemo)(() => filteredCities.slice(0, visibleLimit), [filteredCities, visibleLimit]);
	const totalStorageBytes = (0, import_react.useMemo)(() => packs.reduce((sum, p) => sum + (p.sizeBytes || 0), 0), [packs]);
	const outdatedPacks = (0, import_react.useMemo)(() => packs.filter((p) => isMapPackOutdated(p)), [packs]);
	const handleDownload = async (cityEntry) => {
		if (downloadingCityId || resolvingCityId) return;
		setErrorMsg(null);
		setSuccessMsg(null);
		setResolvingCityId(cityEntry.id);
		try {
			const resolvedRegion = await resolveCityToOfflineRegion(cityEntry);
			setResolvingCityId(null);
			setDownloadingCityId(resolvedRegion.id);
			setProgress({
				cityId: resolvedRegion.id,
				done: 0,
				total: 1,
				percent: 2,
				sizeBytes: 0,
				phase: "preparing"
			});
			const saved = await downloadCityMapPack(resolvedRegion, (p) => setProgress(p));
			const updatedList = await listDownloadedMapPacks();
			setPacks(updatedList);
			onPacksChanged?.(updatedList);
			setSuccessMsg(`Mapa 3D de ${saved.name} - ${saved.state} (${formatBytesShort(saved.sizeBytes)}) baixado e pronto para funcionar sem internet!`);
		} catch (err) {
			setErrorMsg(err instanceof Error ? err.message : "Erro ao baixar pacote do mapa. Tente novamente.");
		} finally {
			setResolvingCityId(null);
			setDownloadingCityId(null);
			setProgress(null);
		}
	};
	const handleRemove = async (cityId, cityName) => {
		if (downloadingCityId || resolvingCityId) return;
		setErrorMsg(null);
		setSuccessMsg(null);
		await removeCityMapPack(cityId);
		const updatedList = await listDownloadedMapPacks();
		setPacks(updatedList);
		onPacksChanged?.(updatedList);
		setSuccessMsg(`Pacote de ${cityName} removido do celular.`);
	};
	const handleUpdateAllOutdated = async () => {
		if (downloadingCityId || resolvingCityId || outdatedPacks.length === 0) return;
		for (const pack of outdatedPacks) await handleDownload({
			id: pack.cityId,
			name: pack.name,
			state: pack.state,
			lat: pack.lat,
			lng: pack.lng,
			radiusKm: pack.radiusKm || 8
		});
	};
	if (!open) return null;
	const isBusy = Boolean(downloadingCityId || resolvingCityId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[90] bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white w-full sm:max-w-xl max-h-[92vh] sm:rounded-3xl rounded-t-3xl overflow-hidden shadow-2xl border-2 border-[#FF6A00] flex flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-gradient-to-r from-[#FF6A00] to-[#E55600] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-base sm:text-lg font-black leading-tight flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-5 h-5 shrink-0" }), "Baixar mapa da minha região"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold text-white/90 mt-0.5",
							children: "Todas as cidades do Brasil · Tema laranja 3D online e offline · Atualiza 1x/semana"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Fechar tela de mapas offline",
						className: "w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white border-b border-[#FFD6BA] px-4 sm:px-5 py-3 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "offline-modal-gps-voice",
							className: "block text-[11px] font-black text-[#CC5200] uppercase tracking-wide mb-1.5",
							children: "Voz do GPS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "offline-modal-gps-voice",
								value: selectedVoiceValue,
								onChange: (e) => handleSelectDriverVoice(e.target.value),
								"aria-label": "Voz do GPS",
								className: "flex-1 min-w-0 h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs sm:text-sm font-bold text-neutral-800 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "lendario",
									children: "Lendário"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "padrao",
									children: "Padrão"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: voiceSampleBusy,
								onClick: () => void handleTestDriverVoice(),
								"aria-label": "Testar voz selecionada",
								title: "Testar voz selecionada",
								className: "w-10 h-10 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0 transition-colors active:scale-95 cursor-pointer disabled:opacity-60",
								children: voiceSampleBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 fill-current" })
							})]
						}),
						voiceSampleError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-bold text-red-600 mt-1.5",
							children: voiceSampleError
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#FFF8F3] border-b border-[#FFD6BA] px-4 sm:px-5 py-3 space-y-2.5 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-black text-[#CC5200] uppercase tracking-wide inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "w-3.5 h-3.5" }), "Filtro de cidades do Brasil"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-bold text-neutral-500 font-mono-num",
								children: loadingCatalog ? "Carregando IBGE..." : `${filteredCities.length.toLocaleString("pt-BR")} cidades`
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-12 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sm:col-span-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: selectedUf,
									onChange: (e) => setSelectedUf(e.target.value),
									"aria-label": "Filtrar por estado",
									className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs sm:text-sm font-bold text-neutral-800 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "ALL",
										children: "Todos os estados (BR)"
									}), BRAZIL_STATES.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: st.uf,
										children: [
											st.uf,
											" — ",
											st.name
										]
									}, st.uf))]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-7 relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[#FF6A00] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: search,
										onChange: (e) => setSearch(e.target.value),
										placeholder: "Digite qualquer cidade do Brasil...",
										className: "w-full h-10 pl-9 pr-8 rounded-xl border border-[#FFD6BA] bg-white text-xs sm:text-sm font-semibold text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20"
									}),
									search && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSearch(""),
										"aria-label": "Limpar busca",
										className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 pt-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex rounded-xl bg-white p-0.5 border border-[#FFD6BA]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setActiveTab("all"),
									className: `h-7 px-3 rounded-lg text-[11px] font-extrabold transition-colors cursor-pointer inline-flex items-center gap-1 ${activeTab === "all" ? "bg-[#FF6A00] text-white shadow-xs" : "text-neutral-600 hover:text-neutral-900"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, { className: "w-3 h-3" }), "Todas do Brasil"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setActiveTab("downloaded"),
									className: `h-7 px-3 rounded-lg text-[11px] font-extrabold transition-colors cursor-pointer inline-flex items-center gap-1 ${activeTab === "downloaded" ? "bg-[#FF6A00] text-white shadow-xs" : "text-neutral-600 hover:text-neutral-900"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-3 h-3" }),
										"Baixadas (",
										packs.length,
										")"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-bold text-neutral-600 font-mono-num",
								children: packs.length > 0 ? `Espaço: ${formatBytesShort(totalStorageBytes)}` : "Nenhuma cidade baixada"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-5 space-y-3 overflow-y-auto flex-1",
					children: [
						!isOnline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-amber-900 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sem internet agora — os mapas já baixados funcionam normalmente em 3D." })]
						}),
						outdatedPacks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-amber-50 border-2 border-amber-400 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-amber-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-amber-950",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-black text-sm",
										children: "Mapa desatualizado, atualizar"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-medium mt-0.5",
										children: [outdatedPacks.map((p) => p.name).join(", "), " tem mais de 7 dias sem atualizar."]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: !isOnline || isBusy,
								onClick: () => void handleUpdateAllOutdated(),
								className: "h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isBusy ? "animate-spin" : ""}` }), "Atualizar agora"]
							})]
						}),
						errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-red-700",
							children: errorMsg
						}),
						successMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-emerald-800 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: successMsg })]
						}),
						loadingPacks && mergedCities.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-10 flex items-center justify-center gap-2 text-sm font-bold text-neutral-500",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-[#FF6A00]" }), "Carregando cidades do Brasil..."]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [
								visibleCities.map((city) => {
									const pack = packsById.get(city.id);
									const isResolvingThis = resolvingCityId === city.id;
									const isDownloadingThis = downloadingCityId === city.id;
									const outdated = pack ? isMapPackOutdated(pack) : false;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `rounded-2xl p-3.5 border transition-all ${pack ? outdated ? "bg-amber-50/70 border-amber-300" : "bg-emerald-50/50 border-emerald-200" : "bg-white border-[#FFD6BA]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-sm font-extrabold text-neutral-900 truncate",
														children: [
															city.name,
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[#FF6A00] font-black text-xs",
																children: city.state
															})
														]
													})]
												}), pack ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: outdated ? "text-amber-800 font-extrabold" : "text-emerald-700 font-extrabold",
															children: outdated ? "Mapa desatualizado, atualizar" : "Pronto sem internet"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-neutral-300",
															children: "·"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-neutral-600 font-mono-num",
															children: formatBytesShort(pack.sizeBytes)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-neutral-300",
															children: "·"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-neutral-500",
															children: ["Atualizado em ", formatShortDate(pack.updatedAt)]
														})
													]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-1 text-[11px] text-neutral-500 font-medium",
													children: [
														"GPS 3D offline · Ruas laranja + prédios em 3D · Raio ~",
														city.radiusKm ?? 8,
														" km"
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center gap-1.5 shrink-0",
												children: pack ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: !isOnline || isBusy,
													onClick: () => void handleDownload(city),
													className: `h-9 px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer ${outdated ? "bg-[#FF6A00] hover:bg-[#E55F00] text-white" : "bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] border border-[#FFD6BA]"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isDownloadingThis || isResolvingThis ? "animate-spin" : ""}` }), isDownloadingThis ? `${progress?.percent ?? 0}%` : isResolvingThis ? "Localizando..." : "Atualizar"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: isBusy,
													onClick: () => void handleRemove(city.id, city.name),
													"aria-label": `Remover mapa de ${city.name}`,
													className: "w-9 h-9 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 flex items-center justify-center disabled:opacity-50 cursor-pointer",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
												})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: !isOnline || isBusy,
													onClick: () => void handleDownload(city),
													className: "h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs disabled:opacity-50 cursor-pointer",
													children: isResolvingThis ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }), "Localizando..."] }) : isDownloadingThis ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }),
														progress?.percent ?? 0,
														"%"
													] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Baixar"] })
												})
											})]
										}), isDownloadingThis && progress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2.5 space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-2 rounded-full bg-[#FFE4D1] overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "h-full bg-[#FF6A00] rounded-full transition-all duration-200",
													style: { width: `${progress.percent}%` }
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[10px] font-bold text-neutral-600 font-mono-num",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: progress.phase === "fonts" ? "Baixando nomes de ruas..." : progress.phase === "saving" ? "Salvando pacote offline..." : `Baixando blocos 3D (${progress.done}/${progress.total})` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													progress.percent,
													"% ·",
													" ",
													formatBytesShort(progress.sizeBytes)
												] })]
											})]
										})]
									}, city.id);
								}),
								filteredCities.length > visibleLimit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setVisibleLimit((prev) => prev + PAGE_SIZE),
									className: "w-full h-10 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FFEEE2] text-[#CC5200] text-xs font-extrabold cursor-pointer transition-colors",
									children: [
										"Mostrar mais cidades (restam",
										" ",
										(filteredCities.length - visibleLimit).toLocaleString("pt-BR"),
										")"
									]
								}),
								filteredCities.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-center text-xs text-neutral-500 py-8",
									children: activeTab === "downloaded" ? "Você ainda não baixou nenhum mapa offline. Use o filtro acima para escolher qualquer cidade do Brasil." : `Nenhuma cidade encontrada para "${search}"${selectedUf !== "ALL" ? ` em ${selectedUf}` : ""}.`
								})
							]
						})
					]
				})
			]
		})
	});
};
// src/components/EntregadorApp.tsx
var SingleSwipeTrack = ({ disabled, variant, label, onComplete }) => {
	const trackRef = (0, import_react.useRef)(null);
	const draggingRef = (0, import_react.useRef)(false);
	const startXRef = (0, import_react.useRef)(0);
	const currentOffsetRef = (0, import_react.useRef)(0);
	const maxTravelRef = (0, import_react.useRef)(200);
	const [offsetPx, setOffsetPx] = (0, import_react.useState)(0);
	const [maxTravelPx, setMaxTravelPx] = (0, import_react.useState)(200);
	const [isDragging, setIsDragging] = (0, import_react.useState)(false);
	const THUMB_WIDTH = 56;
	const PADDING = 4;
	const measureMaxTravel = () => {
		const width = trackRef.current?.clientWidth ?? 280;
		return Math.max(80, width - THUMB_WIDTH - 8);
	};
	const handlePointerDown = (e) => {
		if (disabled) return;
		const measured = measureMaxTravel();
		maxTravelRef.current = measured;
		setMaxTravelPx(measured);
		draggingRef.current = true;
		setIsDragging(true);
		startXRef.current = e.clientX - currentOffsetRef.current;
		e.currentTarget.setPointerCapture(e.pointerId);
	};
	const handlePointerMove = (e) => {
		if (!draggingRef.current || disabled) return;
		const raw = e.clientX - startXRef.current;
		const clamped = Math.max(0, Math.min(maxTravelRef.current, raw));
		currentOffsetRef.current = clamped;
		setOffsetPx(clamped);
	};
	const finishDrag = () => {
		if (!draggingRef.current) return;
		draggingRef.current = false;
		setIsDragging(false);
		const ratio = maxTravelRef.current > 0 ? currentOffsetRef.current / maxTravelRef.current : 0;
		currentOffsetRef.current = 0;
		setOffsetPx(0);
		if (disabled) return;
		if (ratio >= .88) onComplete();
	};
	const progressPct = maxTravelPx > 0 ? Math.min(100, Math.max(0, offsetPx / maxTravelPx * 100)) : 0;
	const isAccept = variant === "accept";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: trackRef,
		role: "slider",
		"aria-label": label,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-valuenow": Math.round(progressPct),
		onPointerDown: handlePointerDown,
		onPointerMove: handlePointerMove,
		onPointerUp: finishDrag,
		onPointerCancel: finishDrag,
		className: `relative h-14 w-full rounded-2xl border-2 overflow-hidden flex items-center select-none touch-none cursor-grab active:cursor-grabbing ${isAccept ? "bg-emerald-600 border-emerald-700 text-white shadow-sm" : "bg-red-50 border-red-300 text-red-700"} ${disabled ? "opacity-50 pointer-events-none" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: {
					width: `${Math.max(0, offsetPx + THUMB_WIDTH + PADDING)}px`,
					transition: isDragging ? "none" : "width 200ms ease"
				},
				className: `absolute inset-y-0 left-0 pointer-events-none ${isAccept ? "bg-emerald-700/80" : "bg-red-200/85"}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 w-full pl-16 pr-3 text-center pointer-events-none",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `text-xs sm:text-sm font-extrabold tracking-wide block truncate ${isAccept ? "text-white" : "text-red-700"}`,
					children: label
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: {
					transform: `translateX(${offsetPx}px)`,
					transition: isDragging ? "none" : "transform 200ms ease"
				},
				className: `absolute left-1 z-20 w-14 h-11 rounded-xl shadow-md flex items-center justify-center font-extrabold pointer-events-none ${isAccept ? "bg-white text-emerald-700" : "bg-red-500 text-white"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-5 h-5" })
			})
		]
	});
};
var SwipeDecisionSlider = ({ disabled, onAccept }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SingleSwipeTrack, {
			disabled,
			variant: "accept",
			label: ">>> DESLIZE PARA ACEITAR CORRIDA",
			onComplete: onAccept
		})
	});
};
function isValidGeoCoord(lat, lng) {
	return typeof lat === "number" && typeof lng === "number" && Number.isFinite(lat) && Number.isFinite(lng) && (Math.abs(lat) > 1e-4 || Math.abs(lng) > 1e-4);
}
var EntregadorApp = ({ data, busy, isOnline = true, pendingSyncCount = 0, maintenanceConfig = EMPTY_MAINTENANCE_CONFIG, verifiedEntregadorId, simulatingGpsForId, gpsWarningMessage = null, apiFetch, menuSignal, onNotify, onToggleSimulatingGps, onToggleGps, onRefresh, onCreateEntregador, onRequestSecurityChange, onConfirmSecurityChange, onAcceptOrder, onDeclineOrder, onTimeoutOrder, onConfirmPickup, onRequestVehicleHandoff, onArrivedAtCustomer, onInitiateReturn, onDeliverOrder, onVerifyEmailCode, onResendEmailCode, onOpenSupport }) => {
	const lockedDriverId = verifiedEntregadorId ?? data.entregadores.find((e) => e.status !== "RESERVA")?.id ?? data.entregadores[0]?.id ?? 0;
	const [pendingVerify, setPendingVerify] = (0, import_react.useState)(null);
	const [pinModalPedido, setPinModalPedido] = (0, import_react.useState)(null);
	const [giftPhotoPedido, setGiftPhotoPedido] = (0, import_react.useState)(null);
	const [offlinePkgVersion, setOfflinePkgVersion] = (0, import_react.useState)(0);
	const [entregaConfirmadaInfo, setEntregaConfirmadaInfo] = (0, import_react.useState)(null);
	const [liveDriverGps, setLiveDriverGps] = (0, import_react.useState)(null);
	const [offlineMapsModalOpen, setOfflineMapsModalOpen] = (0, import_react.useState)(false);
	const [runMapFullscreen, setRunMapFullscreen] = (0, import_react.useState)(false);
	const [standaloneMapOpen, setStandaloneMapOpen] = (0, import_react.useState)(false);
	const [downloadedMapPacks, setDownloadedMapPacks] = (0, import_react.useState)([]);
	const [breakdownOpen, setBreakdownOpen] = (0, import_react.useState)(false);
	const [breakdownMotivo, setBreakdownMotivo] = (0, import_react.useState)("");
	const [breakdownErro, setBreakdownErro] = (0, import_react.useState)(null);
	const [arrivedStoreInfo, setArrivedStoreInfo] = (0, import_react.useState)(null);
	const [arrivingStoreBusy, setArrivingStoreBusy] = (0, import_react.useState)(false);
	const [returnCodeInput, setReturnCodeInput] = (0, import_react.useState)("");
	const [returnCodeBusy, setReturnCodeBusy] = (0, import_react.useState)(false);
	const [deliveryToolsOpen, setDeliveryToolsOpen] = (0, import_react.useState)(false);
	const [vehicleBusy, setVehicleBusy] = (0, import_react.useState)(false);
	const [vehicleReqModalOpen, setVehicleReqModalOpen] = (0, import_react.useState)(false);
	const [vehicleReqTarget, setVehicleReqTarget] = (0, import_react.useState)("MOTO");
	const [vehicleReqMotivo, setVehicleReqMotivo] = (0, import_react.useState)("");
	const [vehicleReqError, setVehicleReqError] = (0, import_react.useState)(null);
	const [profileVehicleLockWarning, setProfileVehicleLockWarning] = (0, import_react.useState)(false);
	const [mudReportOpen, setMudReportOpen] = (0, import_react.useState)(false);
	const [mudReportMensagem, setMudReportMensagem] = (0, import_react.useState)("Agarrei no barro a caminho do cliente.");
	const [mudReportClienteMentiu, setMudReportClienteMentiu] = (0, import_react.useState)(false);
	const [mudReportBusy, setMudReportBusy] = (0, import_react.useState)(false);
	const [profileModalOpen, setProfileModalOpen] = (0, import_react.useState)(false);
	const [profileModalSection, setProfileModalSection] = (0, import_react.useState)("PERFIL");
	const [securityPanelOpen, setSecurityPanelOpen] = (0, import_react.useState)(false);
	const [extratoModalOpen, setExtratoModalOpen] = (0, import_react.useState)(false);
	const [bugReportOpen, setBugReportOpen] = (0, import_react.useState)(false);
	const [bugReportText, setBugReportText] = (0, import_react.useState)("");
	const [bugReportBusy, setBugReportBusy] = (0, import_react.useState)(false);
	const [presenceNowMs, setPresenceNowMs] = (0, import_react.useState)(() => Date.now());
	const [togglePendingTarget, setTogglePendingTarget] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => {
			if (document.visibilityState === "visible") setPresenceNowMs(Date.now());
		}, 1e4);
		return () => window.clearInterval(id);
	}, []);
	const platformRules = (0, import_react.useMemo)(() => parseGfoodPlatformRules(data.configuracoes), [data.configuracoes]);
	const dispatchRadiusKm = platformRules.raioEntregadorKm || 12;
	const activeEntregador = (0, import_react.useMemo)(() => data.entregadores.find((e) => e.id === lockedDriverId) ?? data.entregadores[0] ?? null, [data.entregadores, lockedDriverId]);
	const [isProtectedAdminEmailAsync, setIsProtectedAdminEmailAsync] = (0, import_react.useState)(false);
	const isProtectedAdminEmail = (0, import_react.useMemo)(() => {
		const candidateEmail = (activeEntregador?.email || auth.currentUser?.email || "").trim().toLowerCase();
		return isProtectedAdminEmailAsync || isProtectedAdminEmailSync(candidateEmail, null, {
			colaboradores: data.colaboradores,
			socios: data.socios
		});
	}, [
		isProtectedAdminEmailAsync,
		activeEntregador?.email,
		data.colaboradores,
		data.socios
	]);
	(0, import_react.useEffect)(() => {
		let active = true;
		const candidateEmail = (activeEntregador?.email || auth.currentUser?.email || "").trim().toLowerCase();
		if (!candidateEmail && !auth.currentUser) {
			setIsProtectedAdminEmailAsync(false);
			return () => {
				active = false;
			};
		}
		isProtectedAdminEmailAccount(auth.currentUser?.uid || "", candidateEmail).then((protectedFlag) => {
			if (active) setIsProtectedAdminEmailAsync(protectedFlag);
		});
		return () => {
			active = false;
		};
	}, [activeEntregador?.email]);
	const activeVehicleType = (0, import_react.useMemo)(() => normalizeDriverVehicleType(activeEntregador?.tipoVeiculo || activeEntregador?.veiculo), [activeEntregador]);
	const activeVehicleLabel = (0, import_react.useMemo)(() => activeEntregador ? getDriverVehicleDisplayLabel(activeEntregador.tipoVeiculo, activeEntregador.veiculo) : "Moto", [activeEntregador]);
	const activeVehicleMaxKm = (0, import_react.useMemo)(() => getVehicleMaxKm(activeVehicleType, platformRules), [activeVehicleType, platformRules]);
	(0, import_react.useMemo)(() => Math.min(dispatchRadiusKm, activeVehicleMaxKm), [dispatchRadiusKm, activeVehicleMaxKm]);
	const myVehicleRequests = (0, import_react.useMemo)(() => {
		if (!activeEntregador) return [];
		return parseDriverVehicleChangeRequests(data.configuracoes).filter((req) => req.entregadorId === activeEntregador.id);
	}, [data.configuracoes, activeEntregador]);
	const myPendingVehicleRequest = (0, import_react.useMemo)(() => myVehicleRequests.find((r) => r.status === "PENDENTE") ?? null, [myVehicleRequests]);
	const [runMinimizedToHome, setRunMinimizedToHome] = (0, import_react.useState)(false);
	const [driverStoreModalOpen, setDriverStoreModalOpen] = (0, import_react.useState)(false);
	const lojaById = (0, import_react.useMemo)(() => {
		const map = {};
		for (const l of data.lojas) map[l.id] = l;
		return map;
	}, [data.lojas]);
	const [selectedRunId, setSelectedRunId] = (0, import_react.useState)(null);
	const [batchPickupBusy, setBatchPickupBusy] = (0, import_react.useState)(false);
	const activeBatchOrders = (0, import_react.useMemo)(() => {
		if (!activeEntregador) return [];
		return getDriverActiveBatchOrders(activeEntregador.id, data.pedidos);
	}, [data.pedidos, activeEntregador]);
	const activeBatchStops = (0, import_react.useMemo)(() => {
		if (activeBatchOrders.length === 0) return [];
		const batchLoja = lojaById[activeBatchOrders[0].lojaId];
		return orderBatchDeliveriesByProximity(activeBatchOrders, batchLoja);
	}, [activeBatchOrders, lojaById]);
	(0, import_react.useEffect)(() => {
		if (activeBatchStops.length === 0) {
			setSelectedRunId(null);
			return;
		}
		if (selectedRunId === null || !activeBatchStops.some((s) => s.pedido.id === selectedRunId)) setSelectedRunId(activeBatchStops[0].pedido.id);
	}, [activeBatchStops, selectedRunId]);
	const activeRun = (0, import_react.useMemo)(() => {
		if (activeBatchStops.length === 0) return null;
		if (selectedRunId !== null) {
			const found = activeBatchStops.find((s) => s.pedido.id === selectedRunId);
			if (found) return found.pedido;
		}
		return activeBatchStops[0].pedido;
	}, [activeBatchStops, selectedRunId]);
	const activeStopMeta = (0, import_react.useMemo)(() => {
		if (!activeRun) return null;
		return activeBatchStops.find((s) => s.pedido.id === activeRun.id) ?? null;
	}, [activeBatchStops, activeRun]);
	const activeRunRef = (0, import_react.useRef)(null);
	activeRunRef.current = activeRun;
	(0, import_react.useEffect)(() => {
		setRunMinimizedToHome(false);
	}, [activeRun?.id]);
	const isShowingDeliveryScreen = Boolean(activeRun) && !runMinimizedToHome;
	const isShowingDeliveryScreenRef = (0, import_react.useRef)(false);
	isShowingDeliveryScreenRef.current = isShowingDeliveryScreen;
	const lastProcessedMenuTickRef = (0, import_react.useRef)(null);
	const [settingsModalOpen, setSettingsModalOpen] = (0, import_react.useState)(false);
	const [driverVoiceConfig, setDriverVoiceConfig] = (0, import_react.useState)(() => readGpsVoiceConfig());
	const idleNoDeliveryPlayedRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const syncVoice = () => setDriverVoiceConfig(readGpsVoiceConfig());
		window.addEventListener(GPS_VOICE_CONFIG_EVENT, syncVoice);
		if (readGpsVoiceConfig().driverPersona === "lendario") preloadAllLendarioAudios();
		return () => {
			window.removeEventListener(GPS_VOICE_CONFIG_EVENT, syncVoice);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!menuSignal) return;
		if (lastProcessedMenuTickRef.current === menuSignal.tick) return;
		lastProcessedMenuTickRef.current = menuSignal.tick;
		if (menuSignal.type === "PERFIL") {
			setSecurityPanelOpen(false);
			setSettingsModalOpen(false);
			setProfileModalSection("PERFIL");
			setProfileModalOpen(true);
		} else if (menuSignal.type === "ENDERECO") {
			setSecurityPanelOpen(false);
			setSettingsModalOpen(false);
			setProfileModalSection("ENDERECO");
			setProfileModalOpen(true);
		} else if (menuSignal.type === "MEU_VEICULO") {
			setProfileModalOpen(false);
			setSettingsModalOpen(false);
			setProfileVehicleLockWarning(false);
			setSecurityPanelOpen(true);
		} else if (menuSignal.type === "PEDIDOS") {
			setProfileModalOpen(false);
			setSecurityPanelOpen(false);
			setSettingsModalOpen(false);
			if (activeRunRef.current) setRunMinimizedToHome(true);
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		} else if (menuSignal.type === "GPS_3D") {
			setProfileModalOpen(false);
			setSecurityPanelOpen(false);
			setSettingsModalOpen(false);
			setOfflineMapsModalOpen(false);
			if (isShowingDeliveryScreenRef.current) setRunMapFullscreen(true);
			else setStandaloneMapOpen(true);
		} else if (menuSignal.type === "BAIXAR_MAPAS") {
			setProfileModalOpen(false);
			setSecurityPanelOpen(false);
			setSettingsModalOpen(false);
			setOfflineMapsModalOpen(true);
		} else if (menuSignal.type === "CONFIGURACOES") {
			setProfileModalOpen(false);
			setSecurityPanelOpen(false);
			setOfflineMapsModalOpen(false);
			setDriverVoiceConfig(readGpsVoiceConfig());
			setSettingsModalOpen(true);
		}
	}, [menuSignal?.type, menuSignal?.tick]);
	(0, import_react.useEffect)(() => {
		if (!profileModalOpen && !securityPanelOpen && !bugReportOpen && !settingsModalOpen) return;
		const handleKeyDown = (e) => {
			if (e.key === "Escape") {
				setProfileModalOpen(false);
				setSecurityPanelOpen(false);
				setBugReportOpen(false);
				setSettingsModalOpen(false);
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [
		profileModalOpen,
		securityPanelOpen,
		bugReportOpen,
		settingsModalOpen
	]);
	const handleSubmitBugReport = async (e) => {
		e.preventDefault();
		if (!activeEntregador || bugReportBusy) return;
		const msg = bugReportText.trim();
		if (msg.length < 4) {
			onNotify?.("err", "Descreva brevemente o erro encontrado.");
			return;
		}
		setBugReportBusy(true);
		try {
			await apiFetch("/api/suporte", {
				method: "POST",
				body: JSON.stringify({
					origem: "ENTREGADOR",
					remetenteNome: activeEntregador.nome || "Entregador BTMFood",
					assunto: "Relato de erro no App Entregador",
					mensagem: msg
				})
			});
			setBugReportText("");
			setBugReportOpen(false);
			onNotify?.("ok", "Erro relatado com sucesso! Nossa equipe vai verificar.");
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : "Não foi possível enviar o relato.");
		} finally {
			setBugReportBusy(false);
		}
	};
	const handleGoOnlineDirect = async () => {
		if (!activeEntregador || togglePendingTarget !== null) return;
		preloadDriverAlertAudio();
		unlockDriverAudio();
		startDriverBackgroundKeepAlive();
		setTogglePendingTarget("ONLINE");
		try {
			await onToggleGps(activeEntregador.id, true);
			setPresenceNowMs(Date.now());
			idleNoDeliveryPlayedRef.current = false;
			speakLendarioDriverEvent("ficou_online", {
				dedupeKey: `lendario_online:${activeEntregador.id}`,
				priority: "lifecycle",
				ignoreCooldown: true
			});
			enableDriverPushNotifications({
				entregadorId: activeEntregador.id,
				requestPermission: true
			}).then((res) => {
				setDriverNotifPermission(res.permission);
			});
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : "Não foi possível ficar online agora.");
		} finally {
			setTogglePendingTarget(null);
		}
	};
	const handleGoOfflineDirect = async () => {
		if (!activeEntregador || togglePendingTarget !== null) return;
		setTogglePendingTarget("OFFLINE");
		try {
			await onToggleGps(activeEntregador.id, false);
			setPresenceNowMs(Date.now());
			idleNoDeliveryPlayedRef.current = false;
			speakLendarioDriverEvent("fim_turno", {
				dedupeKey: `lendario_offline:${activeEntregador.id}`,
				priority: "lifecycle",
				ignoreCooldown: true
			});
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : "Não foi possível ficar offline agora.");
		} finally {
			setTogglePendingTarget(null);
		}
	};
	const handleReportMudIncident = async () => {
		if (!activeEntregador || !activeRun || mudReportBusy) return;
		const msg = mudReportMensagem.trim();
		if (!msg) {
			onNotify?.("err", "Escreva o que aconteceu no barro / estrada.");
			return;
		}
		setMudReportBusy(true);
		try {
			const resp = await apiFetch(`/api/pedidos/${activeRun.id}/incidente-barro`, {
				method: "POST",
				body: JSON.stringify({
					autorNome: activeEntregador.nome,
					mensagem: msg,
					clienteMentiuEstradaDeChao: mudReportClienteMentiu
				})
			});
			await onRefresh();
			setMudReportOpen(false);
			setMudReportClienteMentiu(false);
			onNotify?.("ok", resp?.incidenteBarro?.resumoResponsabilidade || "Ocorrência de barro registrada no histórico imutável e enviada ao chat.");
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : "Erro ao registrar ocorrência de barro.");
		} finally {
			setMudReportBusy(false);
		}
	};
	(0, import_react.useEffect)(() => {
		setBreakdownOpen(false);
		setBreakdownMotivo("");
		setBreakdownErro(null);
		setArrivedStoreInfo(null);
		setReturnCodeInput("");
		setDeliveryToolsOpen(false);
		setMudReportOpen(false);
		setMudReportClienteMentiu(false);
	}, [activeRun?.id]);
	const openVehicleChangeRequestModal = () => {
		if (!activeEntregador) return;
		const firstDifferent = DRIVER_VEHICLE_OPTIONS.find((opt) => opt.id !== activeVehicleType)?.id ?? (activeVehicleType === "MOTO" ? "BICICLETA" : "MOTO");
		setVehicleReqTarget(firstDifferent);
		setVehicleReqMotivo("");
		setVehicleReqError(null);
		setVehicleReqModalOpen(true);
	};
	const handleSubmitVehicleChangeRequest = async (e) => {
		e.preventDefault();
		if (!activeEntregador || vehicleBusy) return;
		if (vehicleReqTarget === activeVehicleType) {
			setVehicleReqError("Escolha um veículo diferente do seu veículo atual cadastrado.");
			return;
		}
		setVehicleBusy(true);
		setVehicleReqError(null);
		try {
			const resp = await apiFetch(`/api/entregadores/${activeEntregador.id}/solicitar-troca-veiculo-cadastro`, {
				method: "POST",
				body: JSON.stringify({
					novoTipoVeiculo: vehicleReqTarget,
					motivo: vehicleReqMotivo.trim()
				})
			});
			await onRefresh();
			setVehicleReqModalOpen(false);
			setVehicleReqMotivo("");
			onNotify?.("ok", resp?.message || "Pedido de troca de veículo enviado ao Admin para aprovação.");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Erro ao enviar pedido de troca de veículo.";
			setVehicleReqError(msg);
			onNotify?.("err", msg);
		} finally {
			setVehicleBusy(false);
		}
	};
	const availableOfflineCities = (0, import_react.useMemo)(() => buildAvailableOfflineCities(data.lojas), [data.lojas]);
	const outdatedMapPacks = (0, import_react.useMemo)(() => downloadedMapPacks.filter((pack) => isMapPackOutdated(pack)), [downloadedMapPacks]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		const syncOfflinePacks = async () => {
			try {
				const current = await listDownloadedMapPacks();
				if (!cancelled) setDownloadedMapPacks(current);
				if (isOnline && current.some((p) => isMapPackOutdated(p))) {
					const { updatedCities } = await autoUpdateOutdatedMapPacksIfOnline(availableOfflineCities);
					if (!cancelled) {
						const refreshed = await listDownloadedMapPacks();
						setDownloadedMapPacks(refreshed);
						if (updatedCities.length > 0) onNotify?.("ok", `Mapa offline atualizado automaticamente (${updatedCities.length} ${updatedCities.length === 1 ? "cidade" : "cidades"}).`);
					}
				}
			} catch {}
		};
		syncOfflinePacks();
		return () => {
			cancelled = true;
		};
	}, [
		isOnline,
		availableOfflineCities,
		onNotify
	]);
	(0, import_react.useEffect)(() => {
		if (!activeRun && !standaloneMapOpen || typeof navigator === "undefined" || !("geolocation" in navigator)) return;
		const watchId = navigator.geolocation.watchPosition((pos) => {
			const lat = pos.coords.latitude;
			const lng = pos.coords.longitude;
			if (isValidGeoCoord(lat, lng)) setLiveDriverGps({
				lat,
				lng,
				accuracy: pos.coords.accuracy ?? 0,
				heading: typeof pos.coords.heading === "number" && Number.isFinite(pos.coords.heading) ? pos.coords.heading : null,
				speed: typeof pos.coords.speed === "number" && Number.isFinite(pos.coords.speed) ? pos.coords.speed : null,
				updatedAt: Date.now()
			});
		}, () => {}, {
			enableHighAccuracy: true,
			maximumAge: 2e3,
			timeout: 1e4
		});
		return () => {
			try {
				navigator.geolocation.clearWatch(watchId);
			} catch {}
		};
	}, [activeRun?.id, standaloneMapOpen]);
	const handleArrivedAtStore = async (latOverride, lngOverride) => {
		if (!activeRun || !activeEntregador || arrivingStoreBusy) return;
		const reqLat = isValidGeoCoord(latOverride, lngOverride) ? latOverride : liveDriverGps?.lat ?? activeEntregador.lat;
		const reqLng = isValidGeoCoord(latOverride, lngOverride) ? lngOverride : liveDriverGps?.lng ?? activeEntregador.lng;
		setArrivingStoreBusy(true);
		try {
			const res = await apiFetch(`/api/pedidos/${activeRun.id}/cheguei-loja`, {
				method: "POST",
				body: JSON.stringify({
					entregadorId: activeEntregador.id,
					lat: reqLat,
					lng: reqLng
				})
			});
			setArrivedStoreInfo(res);
			speakLendarioDriverEvent("chegou_loja", {
				dedupeKey: `lendario_chegou_loja:${res.pedidoId}`,
				priority: "lifecycle",
				fallbackText: "Você chegou na loja. Confirme a retirada do pedido.",
				chime: "arrive"
			});
			await onRefresh();
			onNotify?.("ok", `Chegada na loja confirmada! Pedido #${res.pedidoId} · Cliente: ${res.clienteNome}`);
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : DRIVER_GPS_STORE_BLOCKED_MSG);
		} finally {
			setArrivingStoreBusy(false);
		}
	};
	const handleReturnWithCode = async (e) => {
		e.preventDefault();
		if (!activeRun || !activeEntregador || returnCodeBusy) return;
		const codeClean = returnCodeInput.replace(/\D/g, "").slice(0, 4);
		if (codeClean.length !== 4) {
			onNotify?.("err", "Digite o código de 4 dígitos fornecido pela loja.");
			return;
		}
		setReturnCodeBusy(true);
		try {
			await apiFetch(`/api/pedidos/${activeRun.id}/devolver-com-codigo`, {
				method: "POST",
				body: JSON.stringify({
					entregadorId: activeEntregador.id,
					codigo: codeClean
				})
			});
			setReturnCodeInput("");
			await onRefresh();
			onNotify?.("ok", `Devolução do Pedido #${activeRun.id} confirmada pela loja.`);
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : "Código de devolução incorreto.");
		} finally {
			setReturnCodeBusy(false);
		}
	};
	const handleSendOrderChatMessage = async (payload) => {
		await apiFetch(`/api/pedidos/${payload.pedidoId}/mensagens`, {
			method: "POST",
			body: JSON.stringify({
				remetenteTipo: payload.remetenteTipo,
				remetenteNome: payload.remetenteNome,
				mensagem: payload.mensagem
			})
		});
		await onRefresh();
	};
	const dispatchOverview = (0, import_react.useMemo)(() => {
		const readyOrders = data.pedidos.filter((p) => (p.status === "AGUARDANDO_ENTREGADOR" || p.status === "PRONTO") && p.entregadorId === null && p.tipoEntrega !== "RETIRADA" && p.entregadorOrigem !== "PROPRIO" && isPedidoConfirmedPaid(p)).sort((a, b) => {
			if (a.status === "AGUARDANDO_ENTREGADOR" && b.status !== "AGUARDANDO_ENTREGADOR") return -1;
			if (b.status === "AGUARDANDO_ENTREGADOR" && a.status !== "AGUARDANDO_ENTREGADOR") return 1;
			return b.id - a.id;
		});
		const ringingForMe = [];
		const waitingOtherOrFar = [];
		const driverMaintCheck = activeEntregador ? resolveMaintenanceForLocation(maintenanceConfig, {
			city: activeEntregador.cidade,
			state: activeEntregador.estado,
			addressText: activeEntregador.endereco
		}) : {
			inMaintenance: false,
			scope: "NONE",
			message: ""
		};
		if (!activeEntregador || driverMaintCheck.inMaintenance) return {
			ringingForMe,
			waitingOtherOrFar
		};
		const canAcceptBatchMore = activeEntregador.status === "EM_ROTA" && activeBatchOrders.length > 0 && activeBatchOrders.length < 3 && !activeBatchOrders.some((o) => Boolean(o.coletadoLojaEm));
		for (const pedido of readyOrders) {
			const loja = lojaById[pedido.lojaId];
			if (!loja) continue;
			if (resolveMaintenanceForLocation(maintenanceConfig, {
				city: loja.cidade,
				state: loja.estado,
				addressText: pedido.enderecoEntrega || loja.endereco
			}).inMaintenance) continue;
			const isBatchCandidate = canAcceptBatchMore ? canDriverAcceptBatchOrder(pedido, activeBatchOrders) : null;
			const driverHeartbeatOk = isDriverHeartbeatFresh(activeEntregador.gpsUpdatedAt ?? activeEntregador.ultimaAtividadeEm ?? null, presenceNowMs);
			if (!activeEntregador.gpsAtivo || !driverHeartbeatOk || activeEntregador.status !== "ONLINE" && !(isBatchCandidate && isBatchCandidate.allowed) || activeEntregador.lat === null || activeEntregador.lng === null || !isValidNonZeroCoords(activeEntregador.lat, activeEntregador.lng)) continue;
			const myMaxKm = getEffectiveDriverMaxKm(activeEntregador, loja, platformRules).effectiveMaxKm;
			const myDistStore = haversineKm(loja.lat, loja.lng, activeEntregador.lat, activeEntregador.lng);
			if (myDistStore > myMaxKm) continue;
			const hasValidDestino = typeof pedido.destinoLat === "number" && Number.isFinite(pedido.destinoLat) && typeof pedido.destinoLng === "number" && Number.isFinite(pedido.destinoLng) && (pedido.destinoLat !== 0 || pedido.destinoLng !== 0);
			const pedidoRouteKm = typeof pedido.distanciaKm === "number" && Number.isFinite(pedido.distanciaKm) && pedido.distanciaKm > 0 ? pedido.distanciaKm : hasValidDestino ? haversineKm(loja.lat, loja.lng, pedido.destinoLat, pedido.destinoLng) : 0;
			if (pedidoRouteKm > 0 && pedidoRouteKm > myMaxKm) continue;
			if (hasValidDestino) {
				if (haversineKm(pedido.destinoLat, pedido.destinoLng, activeEntregador.lat, activeEntregador.lng) > myMaxKm) continue;
			}
			const queue = getProximityDispatchQueue(pedido, loja, data.entregadores, platformRules, data.pedidos);
			const first = queue[0];
			const queueSummary = queue.length > 0 ? queue.map((q, idx) => `${idx + 1}º ${q.entregador.nome.split(" ")[0]} (${q.distanciaKm.toFixed(2)} km)`).join(" · ") : "Nenhum entregador ONLINE compatível no momento";
			const inQueueAsBatch = Boolean(isBatchCandidate?.allowed) && queue.some((q) => q.entregador.id === activeEntregador.id) && (pedido.chamadaEntregadorId === null || pedido.chamadaEntregadorId === void 0 || pedido.chamadaEntregadorId === activeEntregador.id);
			if (first && first.entregador.id === activeEntregador.id || inQueueAsBatch) {
				const myQueueEntry = queue.find((q) => q.entregador.id === activeEntregador.id) ?? first;
				let batchPreview = null;
				if (isBatchCandidate?.allowed && activeBatchOrders.length > 0) {
					const calc = calculateBatchAdditionalOrderPayout({
						originalValorEntregadorCents: toCents(pedido.valorEntregador),
						originalValorAppCents: toCents(pedido.valorApp),
						legKm: isBatchCandidate.legKm,
						includeRouteBonus: true,
						platformRules
					});
					batchPreview = {
						legKm: calc.legKm,
						maxPairDistanceKm: isBatchCandidate.maxPairDistanceKm,
						valorEntregadorCents: calc.valorEntregadorCents,
						bonusRotaCents: calc.bonusRotaCents,
						nextStopNumber: activeBatchOrders.length + 1
					};
				}
				ringingForMe.push({
					pedido,
					loja,
					distanciaKm: myQueueEntry?.distanciaKm ?? myDistStore,
					queueLength: queue.length,
					batchPreview
				});
			} else {
				let reason = "Aguardando fila de entregas.";
				let retryAtMs = null;
				if (activeEntregador.id && Array.isArray(pedido.recusadoPorIds) && pedido.recusadoPorIds.includes(activeEntregador.id)) {
					if (!first) {
						const explicitRetryMs = pedido.proximaTentativaEm ? new Date(pedido.proximaTentativaEm).getTime() : NaN;
						const fallbackBaseMs = new Date(pedido.updatedAt ?? pedido.createdAt).getTime();
						retryAtMs = Number.isFinite(explicitRetryMs) ? explicitRetryMs : Number.isFinite(fallbackBaseMs) ? fallbackBaseMs + DRIVER_RETRY_ALONE_MS : Date.now() + DRIVER_RETRY_ALONE_MS;
						reason = "Sem outro entregador disponível — volta para você automaticamente em 1 minuto.";
					} else reason = "Tempo esgotado — pedido repassado para o próximo entregador mais próximo.";
				} else if (first) reason = `Tocando primeiro para ${first.entregador.nome} (${first.distanciaKm.toFixed(2)} km — mais próximo da loja).`;
				waitingOtherOrFar.push({
					pedido,
					loja,
					reason,
					queueSummary,
					retryAtMs
				});
			}
		}
		return {
			ringingForMe,
			waitingOtherOrFar
		};
	}, [
		data.pedidos,
		data.entregadores,
		lojaById,
		activeEntregador,
		platformRules,
		activeBatchOrders,
		presenceNowMs,
		maintenanceConfig
	]);
	const dispatchTimeouts = (0, import_react.useMemo)(() => parseDispatchTimeoutRules(data.configuracoes), [data.configuracoes]);
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const hasPendingAloneRetry = dispatchOverview.waitingOtherOrFar.some((item) => item.retryAtMs !== null);
	const needsLiveTicker = dispatchOverview.ringingForMe.length > 0 || hasPendingAloneRetry || activeBatchStops.some((s) => !s.pedido.coletadoLojaEm || Boolean(s.pedido.chegouClienteEm));
	(0, import_react.useEffect)(() => {
		if (!needsLiveTicker) return;
		setNowMs(Date.now());
		const id = window.setInterval(() => {
			setNowMs(Date.now());
		}, 1e3);
		return () => window.clearInterval(id);
	}, [needsLiveTicker]);
	const triggeredTimeoutKeysRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		if (!activeEntregador || !isOnline || !onTimeoutOrder) return;
		for (const { pedido, queueLength, batchPreview } of dispatchOverview.ringingForMe) {
			if (batchPreview && pedido.chamadaEntregadorId !== activeEntregador.id) continue;
			const startedIso = pedido.chamadaIniciadaEm ?? pedido.updatedAt ?? pedido.createdAt;
			const startedMs = new Date(startedIso).getTime();
			if (!Number.isFinite(startedMs)) continue;
			const totalSec = pedido.status === "AGUARDANDO_ENTREGADOR" && queueLength <= 1 ? Math.round(DRIVER_CALL_TIMEOUT_MS / 1e3) : dispatchTimeouts.acceptSeconds;
			const elapsedSec = Math.floor((nowMs - startedMs) / 1e3);
			const remainingSec = Math.max(0, totalSec - elapsedSec);
			const offerKey = `${pedido.id}:${startedIso}:${activeEntregador.id}`;
			if (remainingSec <= 0 && !triggeredTimeoutKeysRef.current.has(offerKey)) {
				triggeredTimeoutKeysRef.current.add(offerKey);
				onTimeoutOrder(pedido.id, activeEntregador.id);
			}
		}
	}, [
		dispatchOverview.ringingForMe,
		nowMs,
		dispatchTimeouts.acceptSeconds,
		activeEntregador,
		isOnline,
		onTimeoutOrder
	]);
	const triggeredRetryKeysRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		if (!activeEntregador || !isOnline) return;
		for (const { pedido, retryAtMs } of dispatchOverview.waitingOtherOrFar) {
			if (retryAtMs === null) continue;
			if (nowMs < retryAtMs) continue;
			const retryKey = `${pedido.id}:${retryAtMs}:${activeEntregador.id}`;
			if (triggeredRetryKeysRef.current.has(retryKey)) continue;
			triggeredRetryKeysRef.current.add(retryKey);
			apiFetch(`/api/pedidos/${pedido.id}/reconvocar-entregador`, {
				method: "POST",
				body: JSON.stringify({ entregadorId: activeEntregador.id })
			}).then(() => onRefresh()).catch(() => {
				triggeredRetryKeysRef.current.delete(retryKey);
			});
		}
	}, [
		dispatchOverview.waitingOtherOrFar,
		nowMs,
		activeEntregador,
		isOnline,
		apiFetch,
		onRefresh
	]);
	const pickupTimeoutRefreshRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		if (!activeRun || activeRun.chegouLojaEm || activeRun.coletadoLojaEm || !isOnline) return;
		const acceptedIso = activeRun.aceitoEntregadorEm ?? activeRun.updatedAt ?? activeRun.createdAt;
		const acceptedMs = new Date(acceptedIso).getTime();
		if (!Number.isFinite(acceptedMs)) return;
		const maxPickupMs = dispatchTimeouts.pickupMinutes * 60 * 1e3;
		if (nowMs - acceptedMs >= maxPickupMs && !pickupTimeoutRefreshRef.current.has(activeRun.id)) {
			pickupTimeoutRefreshRef.current.add(activeRun.id);
			onRefresh();
		}
	}, [
		activeRun,
		nowMs,
		dispatchTimeouts.pickupMinutes,
		isOnline,
		onRefresh
	]);
	const [driverNotifPermission, setDriverNotifPermission] = (0, import_react.useState)(() => getPushPermissionState());
	const [driverNotifBusy, setDriverNotifBusy] = (0, import_react.useState)(false);
	const autoNotifRequestedRef = (0, import_react.useRef)(false);
	const handleEnableDriverBackgroundAlerts = async () => {
		if (driverNotifBusy) return;
		setDriverNotifBusy(true);
		try {
			unlockDriverAudio();
			preloadDriverAlertAudio();
			const res = await enableDriverPushNotifications({
				entregadorId: activeEntregador?.id ?? null,
				requestPermission: true
			});
			setDriverNotifPermission(res.permission);
			if (res.ok) {
				if (isDriverEffectivelyOnline) startDriverBackgroundKeepAlive();
				onNotify?.("ok", "Alertas com tela apagada ativados! Você receberá som, vibração e notificação a cada novo pedido.");
			} else if (res.error) onNotify?.("err", res.error);
		} finally {
			setDriverNotifBusy(false);
		}
	};
	(0, import_react.useEffect)(() => {
		preloadDriverAlertAudio();
		const onPointer = () => unlockDriverAudio();
		window.addEventListener("pointerdown", onPointer, { passive: true });
		return () => {
			window.removeEventListener("pointerdown", onPointer);
			stopDriverAlert();
			stopDriverBackgroundKeepAlive();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const perm = getPushPermissionState();
		setDriverNotifPermission(perm);
		if (perm === "granted") {
			syncDriverPushSubscriptionIfAllowed(activeEntregador?.id ?? null);
			return;
		}
		if (perm === "default" && !autoNotifRequestedRef.current) {
			autoNotifRequestedRef.current = true;
			enableDriverPushNotifications({
				entregadorId: activeEntregador?.id ?? null,
				requestPermission: true
			}).then((res) => {
				setDriverNotifPermission(res.permission);
			}).catch(() => {});
		}
	}, [activeEntregador?.id]);
	(0, import_react.useEffect)(() => {
		if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
		const handleSwMessage = (event) => {
			const msg = event.data;
			if (!msg || typeof msg !== "object") return;
			if (msg.type === "BTM_DRIVER_NEW_ORDER") {
				playDriverNewRideAlert(typeof msg.body === "string" && msg.body.trim() ? msg.body : "Novo pedido disponível para entrega", msg.pedidoId || void 0);
				onRefresh();
			}
		};
		navigator.serviceWorker.addEventListener("message", handleSwMessage);
		return () => {
			navigator.serviceWorker.removeEventListener("message", handleSwMessage);
		};
	}, [onRefresh]);
	const effectiveDriverStatus = (0, import_react.useMemo)(() => {
		if (!activeEntregador) return "OFFLINE";
		if (activeEntregador.status === "RESERVA") return "RESERVA";
		if (activeBatchOrders.length > 0) return "EM_ROTA";
		const normalizedEnt = activeEntregador.status === "EM_ROTA" ? {
			...activeEntregador,
			status: "ONLINE"
		} : activeEntregador;
		return getEffectiveDriverStatus(normalizedEnt, presenceNowMs);
	}, [
		activeEntregador,
		activeBatchOrders.length,
		presenceNowMs
	]);
	const isDriverEffectivelyOnline = effectiveDriverStatus === "ONLINE" || effectiveDriverStatus === "EM_ROTA";
	(0, import_react.useEffect)(() => {
		if (!isDriverEffectivelyOnline) {
			stopDriverBackgroundKeepAlive();
			return;
		}
		preloadDriverAlertAudio();
		startDriverBackgroundKeepAlive();
		pingDriverServiceWorkerKeepAlive();
		if (getPushPermissionState() === "granted") syncDriverPushSubscriptionIfAllowed(activeEntregador?.id ?? null);
		const keepAliveTimer = window.setInterval(() => {
			pingDriverServiceWorkerKeepAlive();
			if (typeof document !== "undefined" && document.hidden) onRefresh();
		}, 1e4);
		return () => {
			window.clearInterval(keepAliveTimer);
		};
	}, [
		isDriverEffectivelyOnline,
		activeEntregador?.id,
		onRefresh
	]);
	const ringingKey = dispatchOverview.ringingForMe.map((r) => `${r.pedido.id}:${r.pedido.chamadaIniciadaEm ?? ""}`).join(",");
	const firstRingingRide = dispatchOverview.ringingForMe[0];
	const firstRingingSubtitle = firstRingingRide ? `Pedido #${firstRingingRide.pedido.id} · ${firstRingingRide.loja?.nome ?? "Coleta disponível"}` : void 0;
	const prevRingingKeyRef = (0, import_react.useRef)("");
	(0, import_react.useEffect)(() => {
		if (!ringingKey) {
			if (prevRingingKeyRef.current) stopDriverAlert();
			prevRingingKeyRef.current = "";
			return;
		}
		if (ringingKey !== prevRingingKeyRef.current) {
			playDriverNewRideAlert(firstRingingSubtitle, firstRingingRide?.pedido.id);
			if (typeof document !== "undefined" && (document.hidden || document.visibilityState !== "visible")) showDriverBackgroundNotification(firstRingingSubtitle, firstRingingRide?.pedido.id);
		}
		prevRingingKeyRef.current = ringingKey;
	}, [
		ringingKey,
		firstRingingSubtitle,
		firstRingingRide?.pedido.id
	]);
	(0, import_react.useEffect)(() => {
		const isIdleOnline = isDriverEffectivelyOnline && !activeRun && !ringingKey && driverVoiceConfig.driverPersona === "lendario";
		if (!isDriverEffectivelyOnline || Boolean(activeRun) || Boolean(ringingKey)) {
			idleNoDeliveryPlayedRef.current = false;
			return;
		}
		if (!isIdleOnline || idleNoDeliveryPlayedRef.current) return;
		const timer = window.setTimeout(() => {
			if (idleNoDeliveryPlayedRef.current) return;
			idleNoDeliveryPlayedRef.current = true;
			speakLendarioDriverEvent("sem_entrega", {
				dedupeKey: `lendario_sem_entrega:${activeEntregador?.id ?? 0}`,
				priority: "lifecycle",
				ignoreCooldown: true
			});
		}, 3e5);
		return () => {
			window.clearTimeout(timer);
		};
	}, [
		isDriverEffectivelyOnline,
		activeRun,
		ringingKey,
		driverVoiceConfig.driverPersona,
		activeEntregador?.id
	]);
	(0, import_react.useEffect)(() => {
		const onPkgUpdate = () => setOfflinePkgVersion((v) => v + 1);
		window.addEventListener(OFFLINE_PACKAGE_UPDATED_EVENT, onPkgUpdate);
		return () => {
			window.removeEventListener(OFFLINE_PACKAGE_UPDATED_EVENT, onPkgUpdate);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!activeEntregador || activeBatchOrders.length === 0) return;
		const driverCoords = liveDriverGps && isValidGeoCoord(liveDriverGps.lat, liveDriverGps.lng) ? {
			lat: liveDriverGps.lat,
			lng: liveDriverGps.lng
		} : typeof activeEntregador.lat === "number" && typeof activeEntregador.lng === "number" && isValidGeoCoord(activeEntregador.lat, activeEntregador.lng) ? {
			lat: activeEntregador.lat,
			lng: activeEntregador.lng
		} : null;
		for (const order of activeBatchOrders) {
			const loja = lojaById[order.lojaId];
			prefetchDeliveryOfflinePackage({
				pedido: order,
				loja,
				entregadorId: activeEntregador.id,
				driverCoords
			});
		}
	}, [
		activeEntregador,
		activeBatchOrders,
		lojaById,
		liveDriverGps,
		isOnline
	]);
	const driverMaintenance = resolveMaintenanceForLocation(maintenanceConfig, {
		city: activeEntregador?.cidade,
		state: activeEntregador?.estado,
		addressText: activeEntregador?.endereco
	});
	if (driverMaintenance.inMaintenance && activeBatchOrders.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-[calc(100vh-4rem)] w-full bg-[#FFF6EE] flex items-center justify-center p-4 sm:p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md w-full bg-white rounded-3xl border border-[#FFD6BA] shadow-xl p-6 sm:p-8 text-center space-y-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-16 h-16 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center shadow-xs",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "w-8 h-8" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-extrabold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-red-500 animate-pulse" }), "Em manutenção"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-xl sm:text-2xl font-black text-neutral-900 leading-tight",
						children: driverMaintenance.scope === "CITY" && driverMaintenance.cityName ? `Manutenção em ${driverMaintenance.cityName}` : driverMaintenance.scope === "STATE" && driverMaintenance.stateCode ? `Manutenção em ${driverMaintenance.stateCode}` : "BTMFood em manutenção"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-neutral-600 leading-relaxed",
						children: driverMaintenance.message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-neutral-500 pt-1",
						children: "Novas entregas estão pausadas nesta região e voltam automaticamente assim que a manutenção terminar."
					})
				]
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-[calc(100vh-4rem)] bg-[#FFFBF7] pb-16",
		children: [
			!standaloneMapOpen && !runMapFullscreen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none select-none absolute inset-0 overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: entregador_bg_motos_1798308038916_default,
					alt: "",
					referrerPolicy: "no-referrer",
					className: "w-full h-full object-cover object-bottom opacity-45"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-[#FFFBF7]/80 via-[#FFFBF7]/65 to-[#FFFBF7]/15" })]
			}),
			driverMaintenance.inMaintenance && activeBatchOrders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative w-full bg-amber-50 border-b border-amber-300 px-3.5 py-2.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-4xl mx-auto flex items-start gap-2.5 text-amber-950",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 text-xs leading-snug",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-extrabold",
								children: "Manutenção ativa — novas entregas estão pausadas na sua região."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5",
								children: driverMaintenance.message
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-[11px] font-semibold text-amber-800",
								children: "Conclua normalmente sua entrega em andamento."
							})
						]
					})]
				})
			}),
			!isOnline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				"aria-live": "polite",
				className: "sticky top-0 z-40 w-full bg-red-600 text-white px-3.5 py-2 shadow-sm border-b border-red-700/60",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-4xl mx-auto flex items-center justify-center gap-2 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-4 h-4 text-white shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-[13px] font-extrabold leading-snug tracking-tight",
						children: "Você está sem internet. Conclua a entrega e volte para área com cobertura."
					})]
				})
			}),
			driverNotifPermission !== "granted" && driverNotifPermission !== "unsupported" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative w-full bg-amber-50 border-b border-amber-200 px-3.5 py-2.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-4xl mx-auto flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-amber-950 leading-snug",
							children: driverNotifPermission === "denied" ? "Notificações bloqueadas. Libere nas configurações do navegador para tocar novos pedidos com a tela apagada." : "Ative as notificações para tocar e vibrar novos pedidos mesmo com a tela apagada."
						})]
					}), driverNotifPermission === "default" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: driverNotifBusy,
						onClick: () => void handleEnableDriverBackgroundAlerts(),
						className: "shrink-0 h-8 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold shadow-xs transition-colors disabled:opacity-50 cursor-pointer",
						children: driverNotifBusy ? "Ativando..." : "Ativar alertas"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative bg-gradient-to-br from-[#FF7D1F] via-[#FF6A00] to-[#D94D00] text-white pt-3.5 pb-5 px-4 sm:px-6 rounded-b-[28px] shadow-lg shadow-[#FF6A00]/25 border-b border-[#FF9447]/35",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-4xl mx-auto space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-start sm:items-center justify-between gap-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center min-w-0 flex-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "min-w-0 flex-1",
								children: activeEntregador ? (() => {
									const isDriverOnline = isDriverEffectivelyOnline;
									const isInActiveRoute = activeBatchOrders.length > 0;
									const isDriverCooldownPaused = Boolean(activeEntregador.inativoAte && new Date(activeEntregador.inativoAte).getTime() > presenceNowMs);
									const isSwitching = togglePendingTarget !== null;
									const displaySwitchOn = togglePendingTarget === "ONLINE" ? true : togglePendingTarget === "OFFLINE" ? false : isDriverOnline;
									const isToggleDisabled = busy || isSwitching || activeEntregador.status === "RESERVA" || !isDriverOnline && isDriverCooldownPaused;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-baseline gap-1.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
												className: "text-base sm:text-lg font-extrabold text-white truncate leading-tight",
												children: activeEntregador.nome
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[10px] font-semibold text-white/85 whitespace-nowrap shrink-0",
												children: ["· Nível ", activeEntregador.nivel ?? 1]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-2 flex-wrap",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												role: "switch",
												"aria-checked": displaySwitchOn,
												"aria-label": isInActiveRoute ? "Em rota ativa" : displaySwitchOn ? "Desligar status do entregador" : "Ligar status do entregador",
												disabled: isToggleDisabled,
												onClick: () => {
													if (isInActiveRoute) {
														onNotify?.("err", "Finalize a entrega em andamento antes de ficar OFFLINE.");
														return;
													}
													if (isDriverOnline) handleGoOfflineDirect();
													else handleGoOnlineDirect();
												},
												className: "inline-flex items-center gap-1.5 rounded-full bg-white/95 hover:bg-white pl-1 pr-2.5 h-7 shadow-xs transition-all active:scale-95 disabled:opacity-60 cursor-pointer shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${isInActiveRoute ? "bg-[#FF6A00]" : displaySwitchOn ? "bg-emerald-500" : "bg-neutral-400"}`,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${displaySwitchOn ? "translate-x-[18px]" : "translate-x-[2px]"}` })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `text-[10px] font-black tracking-wide inline-flex items-center gap-1 ${isInActiveRoute ? "text-[#D94D00]" : displaySwitchOn ? "text-emerald-700" : "text-neutral-600"}`,
													children: togglePendingTarget === "ONLINE" ? "LIGANDO..." : togglePendingTarget === "OFFLINE" ? "DESLIGANDO..." : isInActiveRoute ? "EM ROTA" : displaySwitchOn ? "ONLINE" : "OFFLINE"
												})]
											})
										})]
									});
								})() : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-base sm:text-lg font-extrabold text-white",
									children: "Painel do Entregador"
								})
							})
						})
					}), activeEntregador && !isShowingDeliveryScreen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5 pt-3 border-t border-white/20",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setExtratoModalOpen(true),
							className: "text-left bg-gradient-to-br from-white to-[#FFF4EB] hover:brightness-98 rounded-2xl px-3.5 py-2.5 text-neutral-900 shadow-sm border border-white/70 cursor-pointer transition-all",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-1 text-[11px] text-[#B84700] font-bold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: "Saldo a receber"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-base sm:text-lg font-extrabold text-[#FF6A00] font-mono-num leading-tight mt-0.5 truncate",
									children: formatBRL(activeEntregador.saldoReceber)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] font-bold text-[#B84700]/80 mt-0.5 truncate",
									children: "Ver extrato →"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setExtratoModalOpen(true),
							className: "text-left bg-gradient-to-br from-white/95 to-[#FFF7F0] hover:brightness-98 rounded-2xl px-3.5 py-2.5 text-neutral-900 shadow-sm border border-white/60 cursor-pointer transition-all",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-1 text-[11px] text-neutral-600 font-bold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: "Liberado para receber"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-base sm:text-lg font-extrabold text-emerald-700 font-mono-num leading-tight mt-0.5 truncate",
									children: formatBRL(activeEntregador.totalPago)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] font-bold text-neutral-500 mt-0.5 truncate",
									children: "Ver repasses →"
								})
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative max-w-4xl mx-auto px-3 sm:px-6 pt-4 sm:pt-5 space-y-5 sm:space-y-6 w-full overflow-x-clip",
				children: [
					activeEntregador && activeRun && runMinimizedToHome && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sticky top-16 z-30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setRunMinimizedToHome(false);
								window.scrollTo({
									top: 0,
									behavior: "smooth"
								});
							},
							className: "w-full rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.99] text-white border-2 border-white shadow-lg shadow-[#FF6A00]/30 px-4 py-3.5 text-left flex items-center justify-between gap-3 transition-all",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm sm:text-base font-black leading-snug",
									children: activeBatchStops.length > 1 ? `📦 Rota Múltipla (${activeBatchStops.length} pedidos) · Total: ${formatBRL(fromCents(activeBatchStops.reduce((sum, s) => sum + Math.max(0, toCents(s.pedido.valorEntregador)), 0)))} · Toque para voltar` : `📦 Entrega em andamento (#${activeRun.id}) · Total: ${formatBRL(activeRun.valorEntregador)} · Toque para voltar`
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-semibold text-white/90 mt-0.5 truncate",
									children: !activeRun.coletadoLojaEm ? "Indo para a loja · GPS e cronômetro ativos" : activeRun.chegouClienteEm ? "No cliente · GPS e cronômetro ativos" : "Indo para o cliente · GPS e cronômetro ativos"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-5 h-5 text-white shrink-0" })]
						})
					}),
					isOnline && pendingSyncCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-emerald-50 border border-emerald-300 rounded-2xl px-4 py-3 flex items-center gap-3 text-xs text-emerald-900 font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Internet restabelecida! Enviando automaticamente ",
							pendingSyncCount,
							" ",
							"registro(s) concluído(s) offline..."
						] })]
					}),
					outdatedMapPacks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setOfflineMapsModalOpen(true),
						className: "w-full text-left bg-amber-50 hover:bg-amber-100/80 border-2 border-amber-400 rounded-2xl p-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-amber-700 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-amber-950 space-y-0.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-black text-[#D94D00]",
									children: "Mapa desatualizado, atualizar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-semibold text-amber-900/90",
									children: [
										outdatedMapPacks.length === 1 ? `O mapa de ${outdatedMapPacks[0].name} tem mais de 7 dias.` : `${outdatedMapPacks.length} pacotes de mapa da sua região têm mais de 7 dias.`,
										" ",
										"Toque para atualizar agora."
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 px-3 py-1.5 rounded-xl bg-[#FF6A00] text-white text-[11px] font-extrabold",
							children: "Atualizar"
						})]
					}),
					activeEntregador && activeEntregador.avisoInatividadeEm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-amber-50 border-2 border-amber-400 rounded-2xl p-4 flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-5 h-5 text-amber-700 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-amber-950 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-extrabold text-[#FF6A00]",
								children: "Aviso de Inatividade (30 dias)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Sua conta ficou 30 dias inativa. Ligue o GPS ou realize uma entrega para evitar o retorno automático para a ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "RESERVA" }),
								"."
							] })]
						})]
					}),
					activeEntregador && activeEntregador.inativoAte && new Date(activeEntregador.inativoAte).getTime() > presenceNowMs && (() => {
						const remMs = Math.max(0, new Date(activeEntregador.inativoAte).getTime() - presenceNowMs);
						const remMin = Math.max(1, Math.ceil(remMs / 6e4));
						const remLabel = remMin >= 60 ? `${Math.floor(remMin / 60)}h ${remMin % 60}min` : `${remMin} minuto(s)`;
						const isNaoDevolucao = Boolean(activeEntregador.motivoSuspensao) && activeEntregador.motivoSuspensao.toLowerCase().includes("devolver");
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-red-50 border-2 border-red-400 rounded-2xl p-4 flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-5 h-5 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-red-900 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-extrabold text-red-700",
									children: isNaoDevolucao ? "Conta SUSPENSA por falta de devolução de encomenda" : "Conta INATIVA por 30 minutos (Recusas seguidas)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Motivo:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: activeEntregador.motivoSuspensao || "30 minutos devido a recusas seguidas" }),
									". Libera em ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatDateTime(activeEntregador.inativoAte) }),
									" ",
									"(faltam ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: remLabel }),
									").",
									isNaoDevolucao ? " Regra de suspensão por não devolução: 1ª vez 3h · 2ª vez 6h · 3ª vez 24h." : " A cada 7 pedidos aceitos seguidos, você recupera 1 nível."
								] })]
							})]
						});
					})(),
					activeEntregador && activeEntregador.status !== "RESERVA" && (activeEntregador.nivel ?? 1) > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl px-4 py-3 text-xs text-neutral-800 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Você está no ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
								className: "text-[#FF6A00]",
								children: ["NÍVEL ", activeEntregador.nivel]
							}),
							". Se recusar 3 vezes cai de nível (e no Nível 3 fica INATIVO por 30 minutos)."
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
							className: "text-emerald-700 font-mono-num",
							children: [
								"Aceites seguidos: ",
								activeEntregador.aceitesSeguidos ?? 0,
								"/7 para recuperar 1 nível"
							]
						})]
					}),
					activeEntregador && !isShowingDeliveryScreen && gpsWarningMessage && !activeEntregador.gpsAtivo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-red-50 border border-red-200 px-4 py-3 flex items-center gap-2.5 text-xs font-extrabold text-red-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: gpsWarningMessage })]
					}),
					activeEntregador && !isShowingDeliveryScreen && platformRules.transitoMensagensAtivo && platformRules.transitoMensagens.length > 0 && (() => {
						const totalChars = platformRules.transitoMensagens.reduce((acc, msg) => acc + msg.length, 0);
						const durationSec = Math.max(24, Math.min(110, Math.round(totalChars * .14)));
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							"aria-label": "Mensagens de educação no trânsito",
							className: "rounded-2xl bg-gradient-to-r from-[#FFF0E4] via-white to-[#FFF0E4] border border-[#FFBE8C] shadow-xs overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-gradient-to-r from-[#FF6A00] to-[#E55600] text-white px-3 py-2.5 flex items-center gap-1.5 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-black uppercase tracking-wider whitespace-nowrap",
										children: "Trânsito Seguro"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "btm-traffic-marquee-wrap flex-1 min-w-0 overflow-hidden py-2.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "btm-traffic-marquee-track",
										style: { "--btm-marquee-duration": `${durationSec}s` },
										children: [0, 1].map((dupIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											"aria-hidden": dupIdx === 1,
											className: "inline-flex items-center shrink-0",
											children: platformRules.transitoMensagens.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center text-xs font-bold text-[#7A2E00] whitespace-nowrap pr-8",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block w-1.5 h-1.5 rounded-full bg-[#FF6A00] mr-2.5 shrink-0" }), msg]
											}, `${dupIdx}-${idx}`))
										}, dupIdx))
									})
								})]
							})
						});
					})(),
					!activeEntregador && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-[#FFD6BA] rounded-3xl p-6 text-center space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/assets/aistudio/Btm_entregas_d62a1e12.png?v=20261206b",
								alt: "BTM para Entregador",
								className: "w-16 h-16 rounded-2xl object-contain p-1 bg-[#FF6A00] mx-auto shadow-md border border-[#FFD6BA] btm-splash-logo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold text-[#FF6A00]",
								children: "Carregando seu perfil de entregador..."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-neutral-600",
								children: "Se precisar de ajuda com seu cadastro, fale com o suporte no botão acima."
							})
						]
					}),
					activeEntregador && activeEntregador.status === "RESERVA" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-[#FFD6BA] rounded-3xl p-6 space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-12 h-12 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-6 h-6" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-bold text-[#FF6A00]",
									children: "Cadastro na RESERVA"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-neutral-700 mt-1",
									children: [
										"Olá, ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: activeEntregador.nome }),
										"! Você está na fila de ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "RESERVA" }),
										" aguardando aprovação do ADM. Você já pode deixar seu GPS pré-ativado para entrar",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "ONLINE" }),
										" assim que for liberado."
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#FFF0E6] rounded-2xl p-4 text-xs font-mono-num",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-neutral-500 block",
										children: "CNH / RG"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-neutral-900",
										children: activeEntregador.cnh
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-neutral-500 block",
										children: "CRLV"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-neutral-900",
										children: activeEntregador.crlv
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-neutral-500 block",
										children: "Pix"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-[#FF6A00]",
										children: activeEntregador.pix
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: busy,
										onClick: () => {
											if (activeEntregador.gpsAtivo) handleGoOfflineDirect();
											else handleGoOnlineDirect();
										},
										className: "h-11 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-bold inline-flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, { className: "w-4 h-4" }), activeEntregador.gpsAtivo ? "GPS Pré-Ligado" : "Ligar GPS Agora"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: busy,
										onClick: onRefresh,
										className: "h-11 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-bold inline-flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-4 h-4 ${busy ? "animate-spin" : ""}` }), "Verificar Liberação"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onOpenSupport(activeEntregador.nome),
										className: "h-11 px-5 rounded-xl bg-[#FFF0E6] border border-[#FF6A00]/30 text-sm font-bold text-[#FF6A00] hover:bg-[#FFE3D1] inline-flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "w-4 h-4 text-[#FF6A00]" }), "Fale com Suporte"]
									})
								]
							})
						]
					}),
					activeEntregador && activeEntregador.status !== "RESERVA" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [
							entregaConfirmadaInfo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-emerald-50 border-2 border-emerald-500 text-emerald-900 rounded-2xl p-4 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-6 h-6 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-bold",
										children: activeBatchStops.length > 0 ? `Parada #${entregaConfirmadaInfo.pedidoId} Entregue!` : "Entrega Confirmada"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-emerald-800",
										children: [
											"Pedido #",
											entregaConfirmadaInfo.pedidoId,
											" finalizado (",
											toCents(entregaConfirmadaInfo.taxaEsperaLoja) > 0 ? `Entrega: ${formatBRL(entregaConfirmadaInfo.valor)} + Taxa de espera: ${formatBRL(entregaConfirmadaInfo.taxaEsperaLoja)} = + ${formatBRL(entregaConfirmadaInfo.totalRecebido ?? entregaConfirmadaInfo.valor)}` : `+ ${formatBRL(entregaConfirmadaInfo.valor)}`,
											" ",
											"no seu saldo).",
											" ",
											entregaConfirmadaInfo.offlinePending ? "Salvo no celular e será enviado automaticamente assim que o sinal voltar!" : activeBatchStops.length > 0 ? `Faltam ${activeBatchStops.length} ${activeBatchStops.length === 1 ? "entrega" : "entregas"} nesta rota — próxima parada selecionada abaixo!` : "Você já está liberado para o próximo pedido!"
										]
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setEntregaConfirmadaInfo(null),
									className: "text-xs font-bold text-emerald-700 hover:underline shrink-0",
									children: "Fechar"
								})]
							}),
							isShowingDeliveryScreen && activeRun && (() => {
								const lojaAtual = lojaById[activeRun.lojaId];
								const indoParaLoja = !activeRun.coletadoLojaEm;
								const chegouNaLoja = Boolean(activeRun.chegouLojaEm);
								const chegouNoCliente = Boolean(activeRun.chegouClienteEm);
								const liveLat = liveDriverGps?.lat ?? (isValidGeoCoord(activeEntregador.lat, activeEntregador.lng) ? activeEntregador.lat : null);
								const liveLng = liveDriverGps?.lng ?? (isValidGeoCoord(activeEntregador.lat, activeEntregador.lng) ? activeEntregador.lng : null);
								const hasLiveDriverCoords = isValidGeoCoord(liveLat, liveLng);
								const storeCoordsValid = lojaAtual !== void 0 && isValidGeoCoord(lojaAtual.lat, lojaAtual.lng);
								const storeDistanceMeters = hasLiveDriverCoords && storeCoordsValid && liveLat !== null && liveLng !== null ? Math.round(haversineKm(liveLat, liveLng, lojaAtual.lat, lojaAtual.lng) * 1e3) : null;
								const canMarkArrivedAtStore = !storeCoordsValid || storeDistanceMeters !== null && storeDistanceMeters <= 100;
								const customerCoordsValid = isValidGeoCoord(activeRun.destinoLat, activeRun.destinoLng);
								const customerDistanceMeters = hasLiveDriverCoords && customerCoordsValid && liveLat !== null && liveLng !== null ? Math.round(haversineKm(liveLat, liveLng, activeRun.destinoLat, activeRun.destinoLng) * 1e3) : null;
								const savedOfflinePkg = getOfflineDeliveryPackage(activeRun.id);
								const hasHiddenDeliveryPin = Boolean(activeRun.temCodigoEntrega || extractPedidoPinHash(activeRun) || savedOfflinePkg?.codigoEntregaHash);
								const canMarkAtCustomer = !customerCoordsValid || !isOnline && hasHiddenDeliveryPin || customerDistanceMeters !== null && customerDistanceMeters <= 100;
								const storeWaitStartMs = activeRun.chegouLojaEm ? new Date(activeRun.chegouLojaEm).getTime() : null;
								const storeWaitElapsedSec = storeWaitStartMs !== null && Number.isFinite(storeWaitStartMs) ? Math.max(0, Math.floor((nowMs - storeWaitStartMs) / 1e3)) : 0;
								const storeWaitMin = Math.floor(storeWaitElapsedSec / 60);
								const storeWaitSec = storeWaitElapsedSec % 60;
								const storeWaitClock = `${String(storeWaitMin).padStart(2, "0")}:${String(storeWaitSec).padStart(2, "0")}`;
								const destinoAddressRaw = indoParaLoja ? lojaAtual?.endereco || lojaAtual?.nome || "Endereço da loja" : activeRun.enderecoEntrega;
								const destinoHeadline = indoParaLoja ? `LOJA - ${lojaAtual?.nome && lojaAtual?.endereco && !lojaAtual.endereco.toLowerCase().includes(lojaAtual.nome.toLowerCase()) ? `${lojaAtual.nome}, ${lojaAtual.endereco}` : destinoAddressRaw}` : `CLIENTE - ${activeRun.enderecoEntrega}`;
								const waitTotalMs = dispatchTimeouts.customerWaitMinutes * 60 * 1e3;
								const arrivedMs = activeRun.chegouClienteEm ? new Date(activeRun.chegouClienteEm).getTime() : null;
								const elapsedWaitMs = arrivedMs !== null && Number.isFinite(arrivedMs) ? Math.max(0, nowMs - arrivedMs) : 0;
								const remainingWaitMs = Math.max(0, waitTotalMs - elapsedWaitMs);
								const waitMin = Math.floor(remainingWaitMs / 6e4);
								const waitSec = Math.floor(remainingWaitMs % 6e4 / 1e3);
								const waitClock = `${String(waitMin).padStart(2, "0")}:${String(waitSec).padStart(2, "0")}`;
								const fee75Cents = Math.round(toCents(activeRun.valorEntregador) * 75 / 100);
								const returnKmPayoutCents = Math.round(Math.max(0, Number(activeRun.distanciaKm ?? 0)) * platformRules.taxaDevolucaoPorKmCents);
								const waitCompleted = arrivedMs !== null && remainingWaitMs <= 0;
								const isMultiBatch = activeBatchStops.length > 1;
								const uncollectedBatchStops = activeBatchStops.filter((s) => !s.pedido.coletadoLojaEm);
								const batchTotalDriverCents = activeBatchStops.reduce((sum, s) => sum + Math.max(0, toCents(s.pedido.valorEntregador)), 0);
								const batchTotalBonusCents = activeBatchStops.reduce((sum, s) => sum + Math.max(0, toCents(s.pedido.rotaBonusEntregador)), 0);
								const compatibleBatchOffers = dispatchOverview.ringingForMe.filter((offer) => Boolean(offer.batchPreview));
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-neutral-950 text-white rounded-3xl p-4 space-y-3 border-2 border-[#FF6A00] shadow-md",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] font-black uppercase tracking-wider text-[#FF8C3B]",
														children: isMultiBatch ? `Rota Múltipla · Mesma Loja (${activeBatchStops.length}/3 pedidos)` : `Corrida Ativa · Pedido #${activeRun.id} (1/3)`
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-neutral-300 font-semibold mt-0.5",
														children: isMultiBatch ? "Siga a ordem das paradas abaixo para não confundir as sacolas." : indoParaLoja ? "Você pode levar até 3 pedidos desta loja (até 3 km) com +R$ 2,00 em cada parada extra." : `Loja: ${lojaAtual?.nome ?? "Loja"} · Entrega em andamento`
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-right bg-[#FF6A00]/20 border border-[#FF6A00]/60 rounded-2xl px-3.5 py-2 shrink-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[10px] font-extrabold uppercase tracking-wide text-[#FFB076]",
															children: "Valor total da corrida"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xl sm:text-2xl font-black font-mono-num text-white leading-tight",
															children: formatBRL(fromCents(batchTotalDriverCents))
														}),
														batchTotalBonusCents > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[10px] font-extrabold text-emerald-300 mt-0.5",
															children: [
																"Inclui +",
																formatBRL(fromCents(batchTotalBonusCents)),
																" bônus de rota"
															]
														})
													]
												})]
											}), isMultiBatch && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
												children: activeBatchStops.map((stop) => {
													const isSelected = stop.pedido.id === activeRun.id;
													const stopStageLabel = !stop.pedido.coletadoLojaEm ? stop.pedido.chegouLojaEm ? "Na loja · Coletar" : "Ir à loja" : stop.pedido.chegouClienteEm ? "No cliente · Entregar" : "A caminho";
													const stopBonusCents = Math.max(0, toCents(stop.pedido.rotaBonusEntregador));
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															setSelectedRunId(stop.pedido.id);
														},
														className: `text-left rounded-2xl p-3 border-2 transition-all cursor-pointer ${isSelected ? "bg-[#FF6A00] border-white text-white shadow-sm" : "bg-white/10 border-white/15 text-neutral-100 hover:bg-white/15"}`,
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between gap-1.5",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: `text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-lg ${isSelected ? "bg-neutral-950/30 text-white" : "bg-[#FF6A00]/25 text-[#FF9B52]"}`,
																	children: [
																		stop.stopNumber,
																		"ª Parada · #",
																		stop.pedido.id
																	]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[11px] font-mono-num font-black",
																	children: formatBRL(stop.pedido.valorEntregador)
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-sm font-black mt-1.5 truncate",
																children: canDriverSeeCustomerName(stop.pedido) ? stop.pedido.clienteNome || "Cliente" : "Nome liberado na coleta"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: `text-[11px] font-semibold truncate mt-0.5 ${isSelected ? "text-white/90" : "text-neutral-300"}`,
																children: stop.pedido.enderecoEntrega
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between gap-1 mt-1.5 text-[10px] font-extrabold",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: isSelected ? "text-white" : "text-emerald-300",
																	children: [stopStageLabel, stopBonusCents > 0 ? " · +R$ 2" : ""]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "opacity-85",
																	children: stop.stopNumber === 1 ? `${stop.legKm.toFixed(1)} km` : `+${stop.legKm.toFixed(1)} km`
																})]
															})
														]
													}, stop.pedido.id);
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-white border-2 border-[#FF6A00] rounded-3xl p-4 sm:p-5 space-y-4 shadow-md",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-1",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex flex-wrap items-center justify-between gap-2",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-[11px] font-black uppercase tracking-wider text-[#FF6A00]",
																		children: isMultiBatch ? `Parada ${activeStopMeta?.stopNumber ?? 1} de ${activeBatchStops.length} · ${indoParaLoja ? "Coleta na Loja" : "Entrega ao Cliente"}` : indoParaLoja ? "Coleta na Loja" : "Entrega ao Cliente"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "text-xs font-mono-num font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-lg",
																		children: ["Ganho: ", formatBRL(activeRun.valorEntregador)]
																	})]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
																	className: "text-lg sm:text-xl font-black text-neutral-950 leading-snug break-words",
																	children: ["Endereço: ", destinoHeadline]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-xs sm:text-sm font-bold text-neutral-700",
																	children: canDriverSeeCustomerName(activeRun) ? `Cliente: ${activeRun.clienteNome || "Cliente"} · Pedido #${activeRun.id}` : `Pedido #${activeRun.id} · Nome do cliente liberado ao chegar na coleta`
																})
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3 space-y-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "text-[11px] font-black uppercase tracking-wider text-[#E55600] inline-flex items-center gap-1.5",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-3.5 h-3.5 shrink-0" }),
																		"Conferir Sacola · Pedido #",
																		activeRun.id,
																		canDriverSeeCustomerName(activeRun) ? ` (${activeRun.clienteNome || "Cliente"})` : " · Nome liberado na coleta"
																	]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: `text-[10px] font-black px-2 py-0.5 rounded-lg ${activeRun.formaPagamento === "DINHEIRO" ? "bg-amber-100 text-amber-900 border border-amber-300" : "bg-emerald-100 text-emerald-900 border border-emerald-300"}`,
																	children: activeRun.formaPagamento === "DINHEIRO" ? `Cobrar Dinheiro: ${formatBRL(Math.max(0, fromCents(Math.max(0, toCents(activeRun.valorTotal) - toCents(activeRun.creditoUsado)))))}` : "Pago no App (Não cobrar)"
																})]
															}), Array.isArray(activeRun.itens) && activeRun.itens.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex flex-wrap gap-1.5 pt-0.5",
																children: activeRun.itens.map((it, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "text-xs font-bold text-neutral-900 bg-white border border-[#FFE2CC] rounded-lg px-2 py-0.5",
																	children: [
																		it.qtd,
																		"x ",
																		it.nome
																	]
																}, `${activeRun.id}-item-${idx}`))
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => setRunMapFullscreen(true),
																className: "relative z-20 w-full h-11 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.99] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-4 h-4 shrink-0" }), "Navegar no Mapa 3D"]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => setOfflineMapsModalOpen(true),
																className: `relative z-20 w-full h-11 px-4 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-2 border transition-all cursor-pointer ${outdatedMapPacks.length > 0 ? "bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-400" : "bg-[#FFF5EC] hover:bg-[#FFEAD8] text-[#B84700] border-[#FFD6BA]"}`,
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4 shrink-0" }), outdatedMapPacks.length > 0 ? "Mapa desatualizado, atualizar" : downloadedMapPacks.length > 0 ? `Mapas offline (${downloadedMapPacks.length})` : "Baixar mapa da minha região"]
															})]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntregadorRunMap, {
													pedido: activeRun,
													loja: lojaAtual,
													batchStops: activeBatchStops,
													entregador: hasLiveDriverCoords && liveLat !== null && liveLng !== null ? {
														...activeEntregador,
														lat: liveLat,
														lng: liveLng
													} : activeEntregador,
													isOnline,
													driverHeading: liveDriverGps?.heading ?? null,
													driverSpeed: liveDriverGps?.speed ?? null,
													fullscreen: runMapFullscreen,
													onFullscreenChange: setRunMapFullscreen,
													hasOutdatedMapPack: outdatedMapPacks.length > 0,
													downloadedPacksCount: downloadedMapPacks.length,
													onOpenOfflineMaps: () => setOfflineMapsModalOpen(true)
												}),
												indoParaLoja && !chegouNaLoja ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: busy || arrivingStoreBusy || !canMarkArrivedAtStore,
														onClick: async () => {
															if (!canMarkArrivedAtStore) return;
															await handleArrivedAtStore(liveLat, liveLng);
														},
														className: "w-full h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }), busy || arrivingStoreBusy ? "Confirmando..." : isMultiBatch ? `Cheguei na Loja (${activeBatchStops.length} pedidos)` : "Cheguei na Loja"]
													}), !canMarkArrivedAtStore && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-center",
														children: "Você precisa estar na loja para marcar chegada"
													})]
												}) : indoParaLoja && chegouNaLoja ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-xs font-extrabold text-[#FF6A00] inline-flex items-center gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 shrink-0" }), "Tempo de espera na loja"]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-base font-mono-num font-black text-neutral-950",
															children: storeWaitClock
														})]
													}), uncollectedBatchStops.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															disabled: busy || batchPickupBusy,
															onClick: async () => {
																if (!onConfirmPickup || batchPickupBusy) return;
																setBatchPickupBusy(true);
																try {
																	for (const stop of uncollectedBatchStops) await onConfirmPickup(stop.pedido.id, activeEntregador.id);
																	speakLendarioDriverEvent("saiu_entrega", {
																		dedupeKey: `lendario_saiu_entrega:${activeRun.id}`,
																		priority: "lifecycle",
																		fallbackText: "Pedido coletado. Saindo para entrega."
																	});
																} catch (err) {
																	onNotify?.("err", err instanceof Error ? err.message : "Erro ao confirmar coleta do lote.");
																} finally {
																	setBatchPickupBusy(false);
																}
															},
															className: "w-full h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }), busy || batchPickupBusy ? "Confirmando coleta..." : `Coletar Todos os ${uncollectedBatchStops.length} Pedidos e Sair`]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															disabled: busy || batchPickupBusy,
															onClick: async () => {
																if (onConfirmPickup) {
																	await onConfirmPickup(activeRun.id, activeEntregador.id);
																	speakLendarioDriverEvent("saiu_entrega", {
																		dedupeKey: `lendario_saiu_entrega:${activeRun.id}`,
																		priority: "lifecycle",
																		fallbackText: "Pedido coletado. Saindo para entrega."
																	});
																}
															},
															className: "w-full h-10 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-extrabold flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer",
															children: ["Coletar só Pedido #", activeRun.id]
														})]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: busy,
														onClick: async () => {
															if (onConfirmPickup) {
																await onConfirmPickup(activeRun.id, activeEntregador.id);
																speakLendarioDriverEvent("saiu_entrega", {
																	dedupeKey: `lendario_saiu_entrega:${activeRun.id}`,
																	priority: "lifecycle",
																	fallbackText: "Pedido coletado. Saindo para entrega."
																});
															}
														},
														className: "w-full h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }), busy ? "Confirmando..." : "Pedido Coletado · Sair para Entrega"]
													})]
												}) : !chegouNoCliente ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2.5",
													children: [
														activeRun.isBrindeBtm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "rounded-xl bg-gradient-to-r from-[#FFF4EC] to-[#FFEDD5] border-2 border-[#FF6A00]/60 px-3 py-2.5 flex items-start gap-2 text-xs text-[#7C2D12]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "leading-snug",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																		className: "font-black text-[#C24A00]",
																		children: "BRINDE PAGO PELO BTM FOOD"
																	}),
																	" ",
																	"· Sem código. Ao chegar, tire uma foto na porta do cliente e toque em \"Entreguei o brinde\". Você recebe a corrida normalmente."
																]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															disabled: busy || !canMarkAtCustomer,
															onClick: async () => {
																if (!canMarkAtCustomer) return;
																if (onArrivedAtCustomer) await onArrivedAtCustomer(activeRun.id, activeEntregador.id, liveLat, liveLng);
																speakLendarioDriverEvent("chegou_cliente", {
																	dedupeKey: `lendario_chegou_cliente:${activeRun.id}`,
																	priority: "lifecycle",
																	fallbackText: "Você chegou ao endereço do cliente. Peça o código de 4 números.",
																	chime: "arrive"
																});
																if (activeRun.isBrindeBtm) setGiftPhotoPedido(activeRun);
																else if (hasHiddenDeliveryPin) setPinModalPedido(activeRun);
															},
															className: "w-full h-14 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E65F00] active:scale-[0.99] text-white text-base font-black flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 shrink-0" }), busy ? "Registrando..." : "Cheguei no Cliente"]
														}),
														savedOfflinePkg && !activeRun.isBrindeBtm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] font-semibold text-neutral-600 text-center",
															children: savedOfflinePkg.mapReady ? "Mapa e endereço salvos no celular para entrega sem internet" : "Endereço salvo no celular · preparando mapa offline..."
														}),
														!canMarkAtCustomer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-center",
															children: "Você precisa estar no endereço do cliente para finalizar"
														})
													]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2.5",
													children: [
														activeRun.isBrindeBtm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "rounded-xl bg-gradient-to-r from-[#FFF4EC] to-[#FFEDD5] border-2 border-[#FF6A00]/60 px-3 py-2.5 flex items-start gap-2 text-xs text-[#7C2D12]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "leading-snug",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																		className: "font-black text-[#C24A00]",
																		children: "BRINDE PAGO PELO BTM FOOD"
																	}),
																	" ",
																	"· Não exige código. Tire uma foto obrigatória na porta do cliente e confirme."
																]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															disabled: busy || !canMarkAtCustomer,
															onClick: () => {
																if (!canMarkAtCustomer) return;
																setGiftPhotoPedido(activeRun);
															},
															className: "w-full h-14 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E65F00] active:scale-[0.99] text-white text-base font-black flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-5 h-5 shrink-0" }), "Tirar foto e entregar o brinde"]
														})] }) : hasHiddenDeliveryPin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															disabled: busy || !canMarkAtCustomer,
															onClick: () => {
																if (!canMarkAtCustomer) return;
																setPinModalPedido(activeRun);
															},
															className: "w-full h-14 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E65F00] active:scale-[0.99] text-white text-base font-black flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-5 h-5 shrink-0" }), "Digitar Código de 4 Números"]
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															disabled: busy || !canMarkAtCustomer,
															onClick: async () => {
																if (!canMarkAtCustomer) return;
																const ok = await onDeliverOrder(activeRun.id, activeEntregador.id, "", liveLat, liveLng);
																if (!ok) {
																	onNotify?.("err", "Não foi possível concluir a entrega agora. Verifique sua conexão e tente novamente.");
																	return;
																}
																if (ok) {
																	const waitFeeCents = Number(activeRun.rotaOrdem ?? 1) > 1 ? 0 : toCents(activeRun.taxaEsperaLoja) > 0 ? toCents(activeRun.taxaEsperaLoja) : activeRun.chegouLojaEm && activeRun.coletadoLojaEm ? calculateStoreWaitFee(activeRun.chegouLojaEm, activeRun.coletadoLojaEm).feeCents : 0;
																	const totalCents = Math.max(0, toCents(activeRun.valorEntregador)) + Math.max(0, waitFeeCents);
																	setEntregaConfirmadaInfo({
																		pedidoId: activeRun.id,
																		valor: activeRun.valorEntregador,
																		taxaEsperaLoja: fromCents(waitFeeCents).toFixed(2),
																		totalRecebido: fromCents(totalCents).toFixed(2),
																		offlinePending: !isOnline
																	});
																	speakDriverPersonaDeliveryCompleted(activeRun.id);
																}
															},
															className: "w-full h-14 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-base font-black flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 shrink-0" }), busy ? "Finalizando..." : "Entrega Concluída"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] font-semibold text-neutral-600 text-center",
															children: activeRun.isBrindeBtm ? "Foto na porta do cliente obrigatória (sem código). Se ninguém atender, use o fluxo normal de devolução." : hasHiddenDeliveryPin ? "Peça os 4 números na tela do cliente para liberar a entrega — funciona mesmo sem internet." : "Confirme ao entregar o pedido ao cliente."
														}),
														!canMarkAtCustomer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-center",
															children: "Você precisa estar no endereço do cliente para finalizar"
														})
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-1.5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderChatBox, {
												pedidoId: activeRun.id,
												mensagens: data.pedidoMensagens ?? [],
												remetenteTipo: "ENTREGADOR",
												remetenteNome: activeEntregador.nome,
												clienteFotoUrl: canDriverSeeCustomerName(activeRun) ? data.clientes.find((c) => c.id === activeRun.clienteId)?.fotoUrl : null,
												onSendMessage: handleSendOrderChatMessage,
												climaRegistro: activeRun.climaRegistro,
												defaultExpanded: Boolean(activeRun.coletadoLojaEm),
												hideCustomerName: !canDriverSeeCustomerName(activeRun),
												title: activeRun.coletadoLojaEm && canDriverSeeCustomerName(activeRun) ? `Chat com o Cliente (${activeRun.clienteNome || "Cliente"}) — Pedido #${activeRun.id}` : `Chat do Pedido #${activeRun.id}`,
												subtitle: activeRun.coletadoLojaEm ? "Você já saiu da loja com a entrega. Envie uma mensagem ou toque em um aviso rápido abaixo." : "Se precisar, envie uma mensagem para o cliente sobre a retirada.",
												placeholder: canDriverSeeCustomerName(activeRun) ? `Mensagem para ${activeRun.clienteNome || "o cliente"}...` : `Mensagem para o cliente do pedido #${activeRun.id}...`,
												quickMessages: activeRun.coletadoLojaEm ? [
													"Já saí da loja e estou a caminho!",
													"Estou chegando no seu endereço!",
													"Cheguei! Estou na frente / portaria."
												] : ["Estou indo buscar seu pedido na loja.", "Já estou na loja aguardando o pedido ficar pronto."]
											}, `driver-chat-${activeRun.id}-${Boolean(activeRun.coletadoLojaEm)}`)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setDeliveryToolsOpen((v) => !v),
												className: "text-xs font-bold text-neutral-500 hover:text-[#FF6A00] underline underline-offset-2 py-1 cursor-pointer",
												children: deliveryToolsOpen ? "Ocultar opções de ocorrência" : "Relatar problema / Devolução"
											})
										}),
										deliveryToolsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-3",
											children: [
												activeRun.devolucaoStatus === "AGUARDANDO_DEVOLUCAO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-amber-50 border-2 border-amber-500 rounded-2xl p-4 space-y-3 text-xs text-amber-950",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-extrabold text-amber-900 inline-flex items-center gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4 text-amber-700 shrink-0" }), "Devolução à Loja em Andamento"]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono-num font-extrabold text-emerald-700 bg-white border border-emerald-300 px-2.5 py-0.5 rounded-lg",
															children: ["Você recebe: ", formatBRL(fromCents(returnKmPayoutCents))]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
														onSubmit: handleReturnWithCode,
														className: "flex flex-col sm:flex-row gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															inputMode: "numeric",
															maxLength: 4,
															value: returnCodeInput,
															onChange: (e) => setReturnCodeInput(e.target.value.replace(/\D/g, "").slice(0, 4)),
															placeholder: "Código de 4 dígitos da loja",
															className: "flex-1 h-10 px-3 rounded-xl border border-amber-400 bg-white font-mono-num font-bold tracking-widest text-neutral-900"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "submit",
															disabled: returnCodeBusy || returnCodeInput.length !== 4,
															className: "w-full sm:w-auto min-h-[40px] py-2 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold disabled:opacity-50",
															children: returnCodeBusy ? "Validando..." : "Confirmar Devolução na Loja"
														})]
													})]
												}) : chegouNoCliente && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-white border border-[#FFD6BA] rounded-2xl p-3.5 space-y-2 text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex items-center justify-between gap-2 font-extrabold text-[#FF6A00]",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 shrink-0" }), waitCompleted ? `Espera de ${dispatchTimeouts.customerWaitMinutes} min concluída` : `Espera no local: ${waitClock}`]
														})
													}), waitCompleted && onInitiateReturn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: busy || !isOnline,
														onClick: () => onInitiateReturn(activeRun.id, activeEntregador.id),
														className: "w-full h-10 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-50",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }),
															"Devolver à Loja (",
															formatBRL(fromCents(fee75Cents)),
															")"
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-red-50/70 border border-red-200 rounded-2xl p-3 space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-xs font-extrabold text-red-900 inline-flex items-center gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "w-4 h-4 text-red-700 shrink-0" }), "Barro / Estrada ruim"]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setMudReportOpen((v) => !v),
															className: "h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-extrabold",
															children: mudReportOpen ? "Fechar" : "Registrar Barro"
														})]
													}), mudReportOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-2 pt-1 border-t border-red-200 text-xs",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
																rows: 2,
																value: mudReportMensagem,
																onChange: (e) => setMudReportMensagem(e.target.value),
																placeholder: "Descreva o ocorrido no barro / estrada...",
																className: "w-full p-2.5 rounded-xl border border-red-300 bg-white text-xs text-neutral-900"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "flex items-start gap-2 bg-white border border-red-200 rounded-xl p-2 cursor-pointer",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "checkbox",
																	checked: mudReportClienteMentiu,
																	onChange: (e) => setMudReportClienteMentiu(e.target.checked),
																	className: "w-4 h-4 mt-0.5 accent-red-600"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[11px] font-bold text-red-900",
																	children: "Endereço do cliente é Estrada de chão (travar cadastro como Estrada de chão)"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: mudReportBusy || !mudReportMensagem.trim(),
																onClick: handleReportMudIncident,
																className: "w-full h-10 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-extrabold disabled:opacity-50",
																children: mudReportBusy ? "Registrando..." : "Enviar Ocorrência"
															})
														]
													})]
												}),
												onRequestVehicleHandoff && activeRun.trocaVeiculoStatus !== "PENDENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-white border border-[#FFD6BA] rounded-2xl p-3 space-y-2 text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-bold text-neutral-900 inline-flex items-center gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "w-3.5 h-3.5 text-[#FF6A00]" }), "Veículo quebrou?"]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => {
																setBreakdownOpen((o) => !o);
																setBreakdownErro(null);
															},
															className: "h-8 px-3 rounded-lg bg-[#FFF0E6] border border-[#FF6A00]/30 text-[#FF6A00] text-[11px] font-extrabold",
															children: breakdownOpen ? "Fechar" : "Pedir Repasse"
														})]
													}), breakdownOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-2 pt-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "text",
																value: breakdownMotivo,
																onChange: (e) => {
																	setBreakdownMotivo(e.target.value);
																	if (breakdownErro) setBreakdownErro(null);
																},
																placeholder: "Descreva o problema e onde você está",
																className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] text-xs"
															}),
															breakdownErro && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs font-bold text-red-600",
																children: breakdownErro
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: busy || !isOnline,
																onClick: async () => {
																	const clean = breakdownMotivo.trim();
																	if (clean.length < 4) {
																		setBreakdownErro("Informe o problema e seu local.");
																		return;
																	}
																	setBreakdownErro(null);
																	try {
																		await onRequestVehicleHandoff(activeRun.id, activeEntregador.id, clean);
																		setBreakdownOpen(false);
																		setBreakdownMotivo("");
																	} catch (err) {
																		setBreakdownErro(err instanceof Error ? err.message : "Não foi possível enviar o aviso ao suporte.");
																	}
																},
																className: "w-full h-10 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold disabled:opacity-50",
																children: "Enviar ao Suporte"
															})
														]
													})]
												})
											]
										}),
										activeBatchStops.length < 3 && !activeBatchStops.some((s) => Boolean(s.pedido.coletadoLojaEm)) && compatibleBatchOffers.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
											className: "bg-[#FFF8F3] border-2 border-[#FF6A00] rounded-3xl p-4 space-y-3 shadow-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs font-black uppercase tracking-wider text-[#FF6A00] inline-flex items-center gap-1.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-4 h-4 shrink-0" }),
														"Adicionar à Rota · Mesma Loja (até ",
														3,
														" km)"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] font-semibold text-neutral-700 mt-0.5",
													children: [
														"Você pode levar até ",
														3,
														" pedidos desta loja. Ganha os kms extras +",
														" ",
														formatBRL(2),
														" de bônus na 2ª e na 3ª parada."
													]
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs font-black px-2.5 py-1 rounded-xl bg-[#FF6A00] text-white shrink-0",
													children: [
														activeBatchStops.length,
														"/",
														3
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "space-y-2.5",
												children: compatibleBatchOffers.map(({ pedido, batchPreview }) => {
													const projectedTotalCents = batchTotalDriverCents + (batchPreview?.valorEntregadorCents ?? 0);
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "bg-white border border-[#FFD6BA] rounded-2xl p-3.5 space-y-2.5 shadow-xs",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-start justify-between gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "min-w-0",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-sm font-black text-neutral-950 truncate",
																		children: [
																			"Pedido #",
																			pedido.id,
																			" ·",
																			" ",
																			canDriverSeeCustomerName(pedido) ? pedido.clienteNome || "Cliente" : "Nome liberado na coleta"
																		]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-xs font-semibold text-neutral-600 mt-0.5 break-words",
																		children: pedido.enderecoEntrega
																	}),
																	batchPreview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-[11px] font-bold text-[#E55600] mt-1",
																		children: [
																			"Trecho extra: +",
																			batchPreview.legKm.toFixed(1),
																			" km · Máx. entre entregas:",
																			" ",
																			batchPreview.maxPairDistanceKm.toFixed(1),
																			" km"
																		]
																	})
																]
															}), batchPreview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "text-right shrink-0",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-[10px] font-bold uppercase text-neutral-500",
																		children: "Você ganha +"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-base font-black font-mono-num text-emerald-700",
																		children: formatBRL(fromCents(batchPreview.valorEntregadorCents))
																	}),
																	batchPreview.bonusRotaCents > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-[10px] font-extrabold text-[#FF6A00]",
																		children: [
																			"inclui +",
																			formatBRL(fromCents(batchPreview.bonusRotaCents)),
																			" bônus"
																		]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-[10px] font-black text-neutral-900 mt-0.5",
																		children: ["Total corrida: ", formatBRL(fromCents(projectedTotalCents))]
																	})
																]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																disabled: busy,
																onClick: () => {
																	onAcceptOrder(pedido.id, activeEntregador.id).then(() => {
																		speakLendarioDriverEvent("seguir_loja", {
																			dedupeKey: `lendario_seguir_loja:${pedido.id}`,
																			priority: "lifecycle",
																			fallbackText: "Iniciando rota para a loja."
																		});
																	});
																},
																className: "flex-1 h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm transition-all disabled:opacity-50 cursor-pointer",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }),
																	"Adicionar ",
																	batchPreview ? `${batchPreview.nextStopNumber}ª Parada` : "à Rota"
																]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: busy,
																onClick: () => {
																	onDeclineOrder(pedido.id, activeEntregador.id);
																},
																className: "h-10 px-3.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-extrabold transition-colors disabled:opacity-50 cursor-pointer",
																children: "Recusar"
															})]
														})]
													}, `batch-offer-${pedido.id}`);
												})
											})]
										})
									]
								});
							})(),
							!activeRun && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "bg-white/95 border border-[#FFC496] rounded-3xl p-4 sm:p-5 shadow-sm shadow-[#FF6A00]/10 space-y-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 pb-2.5 border-b border-[#FFE2CC]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "text-base sm:text-lg font-extrabold text-[#E55600]",
											children: [
												"Chamadas para Você (",
												dispatchOverview.ringingForMe.length,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: onRefresh,
											className: "h-8 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3CE] border border-[#FFC99E] text-xs font-extrabold text-[#FF6A00] inline-flex items-center gap-1.5 transition-colors cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }), "Atualizar"]
										})]
									}),
									!isDriverEffectivelyOnline ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-gradient-to-br from-[#FFF1E5] to-[#FFE4CE] border border-[#FFBE8C] rounded-2xl p-6 text-center space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-11 h-11 rounded-2xl bg-[#FF6A00] text-white flex items-center justify-center mx-auto shadow-sm shadow-[#FF6A00]/30",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateOff, { className: "w-5 h-5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-extrabold text-[#D94E00]",
												children: "Você está OFFLINE"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-neutral-700 max-w-xs mx-auto",
												children: "Ative a chave ONLINE no topo da tela para começar a receber corridas na sua região."
											})
										]
									}) : dispatchOverview.ringingForMe.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-gradient-to-br from-[#FFF3E8] to-[#FFE8D6] border border-[#FFC496] rounded-2xl p-6 text-center space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-11 h-11 rounded-2xl bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Motorbike, { className: "w-6 h-6" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-bold text-[#C84A00]",
												children: "Segura aí, meu consagrado"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-neutral-600 max-w-sm mx-auto",
												children: "Tu já tá online, só falta a loja chamar. Tocou o pedido, tu aceita e nós acelera, entendeu?"
											})
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-4",
										children: dispatchOverview.ringingForMe.map(({ pedido, loja, distanciaKm, queueLength }) => {
											const startedIso = pedido.chamadaIniciadaEm ?? pedido.updatedAt ?? pedido.createdAt;
											const startedMs = new Date(startedIso).getTime();
											const elapsedSec = Number.isFinite(startedMs) ? Math.max(0, Math.floor((nowMs - startedMs) / 1e3)) : 0;
											const totalSec = pedido.status === "AGUARDANDO_ENTREGADOR" && queueLength <= 1 ? Math.round(120) : dispatchTimeouts.acceptSeconds;
											const remainingSec = Math.max(0, totalSec - elapsedSec);
											const progressPct = Math.min(100, Math.max(0, Math.round(remainingSec / totalSec * 100)));
											const isLowTime = remainingSec <= 15;
											const timerLabel = remainingSec >= 60 ? `${Math.floor(remainingSec / 60)}:${String(remainingSec % 60).padStart(2, "0")}` : `${remainingSec}s`;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-white border-2 border-[#FF6A00] rounded-2xl p-4 sm:p-5 space-y-4 shadow-md",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: `rounded-xl px-3.5 py-2.5 border space-y-2 ${isLowTime ? "bg-red-50 border-red-300" : "bg-[#FFF0E6] border-[#FFD6BA]"}`,
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: `text-sm font-extrabold inline-flex items-center gap-1.5 ${isLowTime ? "text-red-700" : "text-[#FF6A00]"}`,
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-4 h-4 animate-bounce shrink-0" }), "Novo pedido para coleta"]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: `px-2.5 py-0.5 rounded-lg text-xs font-mono-num font-extrabold text-white shrink-0 ${isLowTime ? "bg-red-600" : "bg-[#FF6A00]"}`,
																	children: timerLabel
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "w-full h-2 rounded-full bg-white/90 overflow-hidden",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: `h-full transition-all duration-500 ${isLowTime ? "bg-red-600" : "bg-[#FF6A00]"}`,
																	style: { width: `${progressPct}%` }
																})
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[11px] font-semibold text-neutral-700",
																children: [
																	"Pedido #",
																	pedido.id,
																	" aguardando você aceitar. Você recebe:",
																	" ",
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																		className: "text-emerald-700 font-mono-num",
																		children: formatBRL(pedido.valorEntregador)
																	})
																]
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-start justify-between gap-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																	className: "text-[11px] font-extrabold text-[#FF6A00] uppercase tracking-wide",
																	children: ["Coleta na Loja · #", pedido.id]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
																	className: "text-base font-extrabold text-neutral-900 mt-0.5",
																	children: loja?.nome ?? "Loja"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																	className: "text-xs text-neutral-600 mt-0.5",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Endereço da loja:" }),
																		" ",
																		loja?.endereco || "Endereço não informado"
																	]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																	className: "text-xs font-mono-num font-bold text-emerald-600 mt-1",
																	children: [
																		"Você está a ",
																		distanciaKm.toFixed(2),
																		" km da loja"
																	]
																})
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-right shrink-0 bg-[#FFF0E6] border border-[#FFD6BA] rounded-xl px-3 py-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[10px] font-bold text-neutral-600",
																children: "Você recebe"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-lg font-extrabold font-mono-num text-emerald-700",
																children: formatBRL(pedido.valorEntregador)
															})]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "bg-[#FFF0E6] rounded-xl p-3 text-xs space-y-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-2 px-2.5 py-2 rounded-lg bg-white border border-[#FFD6BA]",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "min-w-0",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "block text-[10px] font-bold uppercase tracking-wide text-neutral-500 leading-none",
																		children: "Cliente"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "block text-sm sm:text-base font-black text-neutral-950 truncate leading-tight mt-0.5",
																		children: canDriverSeeCustomerName(pedido) ? pedido.clienteNome || "Cliente" : "Nome liberado na coleta"
																	})]
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-start gap-1.5 text-neutral-800",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Endereço do cliente:" }),
																	" ",
																	pedido.enderecoEntrega
																] })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-neutral-600 pl-5",
																children: [
																	"Pagamento: ",
																	pedido.formaPagamento,
																	" · Distância:",
																	" ",
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
																		className: "font-mono-num",
																		children: [Number(pedido.distanciaKm ?? 0).toFixed(1), " km"]
																	})
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[10px] font-medium text-neutral-500 leading-snug pt-0.5",
																children: [
																	"Para pegar o pedido na loja, fale o número do pedido (#",
																	pedido.id,
																	")."
																]
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwipeDecisionSlider, {
														disabled: busy || remainingSec <= 0,
														onAccept: () => {
															stopDriverAlert();
															onAcceptOrder(pedido.id, activeEntregador.id).then(() => {
																speakLendarioDriverEvent("seguir_loja", {
																	dedupeKey: `lendario_seguir_loja:${pedido.id}`,
																	priority: "lifecycle",
																	fallbackText: "Iniciando rota para a loja."
																});
															});
														}
													})
												]
											}, pedido.id);
										})
									}),
									dispatchOverview.waitingOtherOrFar.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FFF0E6]/70 border border-[#FFD6BA] rounded-2xl p-4 space-y-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-[#FF6A00]",
											children: "Outros pedidos prontos (tocando para entregador mais próximo):"
										}), dispatchOverview.waitingOtherOrFar.map(({ pedido, loja, reason, queueSummary, retryAtMs }) => {
											const retryRemainingSec = retryAtMs !== null ? Math.max(0, Math.ceil((retryAtMs - nowMs) / 1e3)) : null;
											const displayReason = retryRemainingSec !== null ? retryRemainingSec > 0 ? `Sem outro entregador disponível — volta para você em ${retryRemainingSec}s.` : "Retornando pedido para você agora..." : reason;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs text-neutral-700 space-y-0.5 border-t border-[#FFD6BA] pt-2 first:border-t-0 first:pt-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-col sm:flex-row sm:justify-between gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "text-[#FF6A00]",
														children: [
															"#",
															pedido.id,
															" ",
															loja?.nome
														]
													}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-neutral-600",
														children: displayReason
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] font-mono-num text-neutral-500",
													children: ["Ordem por proximidade: ", queueSummary]
												})]
											}, pedido.id);
										})]
									})
								]
							})
						]
					}),
					securityPanelOpen && activeEntregador && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
						onClick: () => setSecurityPanelOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-w-md bg-white border border-[#FFD6BA] rounded-3xl shadow-2xl overflow-hidden apk-modal-card",
							onClick: (e) => e.stopPropagation(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#FF6A00] px-4 sm:px-5 py-3.5 text-white flex items-center justify-between gap-2 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-extrabold leading-tight",
											children: "Meu Veículo"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-white/90 truncate",
											children: activeVehicleLabel
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Fechar Meu Veículo",
									onClick: () => setSecurityPanelOpen(false),
									className: "w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 sm:p-5 space-y-4 apk-modal-scroll",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 space-y-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "text-xs font-extrabold text-neutral-800 flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-[#FF6A00]" }), "Veículo cadastrado (travado)"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												readOnly: true,
												value: activeVehicleLabel,
												onClick: () => {
													setProfileVehicleLockWarning(true);
													onNotify?.("err", "Veículo travado. Peça para o Admin trocar.");
												},
												onFocus: () => {
													setProfileVehicleLockWarning(true);
												},
												onKeyDown: (e) => {
													e.preventDefault();
													setProfileVehicleLockWarning(true);
													onNotify?.("err", "Veículo travado. Peça para o Admin trocar.");
												},
												className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-neutral-100 text-neutral-800 text-sm font-bold cursor-not-allowed"
											}),
											profileVehicleLockWarning && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-extrabold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2",
												children: "Veículo travado. Peça para o Admin trocar."
											})
										]
									}),
									myPendingVehicleRequest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-2xl px-3.5 py-2.5 leading-relaxed",
										children: [
											"Pedido enviado ao Admin: troca para",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: myPendingVehicleRequest.veiculoSolicitadoLabel }),
											" ",
											"aguardando aprovação. Enquanto não for aprovado, você continua usando",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: activeVehicleLabel }),
											"."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: vehicleBusy || busy,
										onClick: () => {
											setSecurityPanelOpen(false);
											openVehicleChangeRequestModal();
										},
										className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors disabled:opacity-50 cursor-pointer",
										children: "Pedir para trocar veículo"
									})
								]
							})]
						})
					}),
					!isShowingDeliveryScreen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "bg-gradient-to-r from-[#FF7A1A] via-[#FF6A00] to-[#DE5000] text-white border border-[#FF9B52]/40 rounded-3xl p-5 shadow-md shadow-[#FF6A00]/25 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-11 h-11 rounded-2xl bg-white/20 border border-white/25 text-white flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-5 h-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold text-white",
								children: "Loja do Entregador BTMFood"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-white/90",
								children: "Bags térmicas, jaquetas e equipamentos oficiais para entregadores."
							})] })]
						}), isSafeExternalUrl(platformRules.lojaEntregadorUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setDriverStoreModalOpen(true),
							className: "w-full sm:w-auto min-h-[42px] py-2 px-4 rounded-xl bg-white hover:bg-[#FFF4EB] text-[#E55600] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 text-center shadow-xs transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-4 h-4 shrink-0" }), "Acessar Loja do Entregador"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "h-10 px-4 rounded-xl bg-white/20 border border-white/30 text-white text-xs font-extrabold inline-flex items-center justify-center shrink-0",
							children: "Em breve"
						})]
					}),
					activeEntregador && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-end pt-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setBugReportOpen(true),
							className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold text-[#B84700]/80 hover:text-[#FF6A00] hover:bg-[#FFE6D3]/80 transition-colors cursor-pointer",
							title: "Relatar erro no aplicativo",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bug, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Relatar erro" })]
						})
					}),
					extratoModalOpen && activeEntregador && (() => {
						const entAtdMovs = parseAtendimentoSaldoMovs(data.configuracoes).filter((m) => m.alvoTipo === "ENTREGADOR" && m.alvoId === activeEntregador.id);
						const entCaixaMovs = parseCaixaMovimentacoes(data.configuracoes).filter((m) => (m.tipo === "PAGAMENTO_ENTREGADOR" || m.tipo === "RECEBIMENTO_ENTREGADOR") && m.alvoTipo === "ENTREGADOR" && m.alvoId === activeEntregador.id);
						const entDelivered = data.pedidos.filter((p) => p.entregadorId === activeEntregador.id && p.status === "ENTREGUE");
						const entries = [
							...entAtdMovs.map((m) => ({
								id: `atd-${m.id}`,
								dataHora: m.dataHora,
								titulo: m.operacao === "DAR" ? "Saldo adicionado pelo ADM" : m.operacao === "ZERAR" ? "Saldo zerado pelo ADM" : "Ajuste de saldo pelo ADM",
								detalhe: `${m.motivo} · Antes: ${formatBRL(m.saldoAntes)} → Agora: ${formatBRL(m.saldoDepois)}`,
								deltaCents: toCents(m.valorDelta)
							})),
							...entCaixaMovs.map((cm) => ({
								id: `cx-${cm.id}`,
								dataHora: cm.dataHora,
								titulo: cm.tipo === "PAGAMENTO_ENTREGADOR" ? "Repasse Pix pago pelo Caixa" : "Acerto de dinheiro com o Caixa",
								detalhe: `${cm.motivo} · Forma: ${cm.formaPagamento}`,
								deltaCents: cm.tipo === "PAGAMENTO_ENTREGADOR" ? -toCents(cm.valor) : toCents(cm.valor)
							})),
							...entDelivered.map((p) => {
								const esperaCents = Math.max(0, toCents(p.taxaEsperaLoja));
								const ganhoCents = Math.max(0, toCents(p.valorEntregador)) + esperaCents + Math.max(0, toCents(p.gorjetaEntregador));
								const lojaNome = lojaById[p.lojaId]?.nome || `Loja #${p.lojaId}`;
								const admFin = getPedidoAdmFinalizacaoInfo(p, data.registros);
								return {
									id: `run-${p.id}`,
									dataHora: p.entregueEm || p.updatedAt || p.createdAt,
									titulo: admFin.finalizadoPorAdm ? `Entrega concluída (Finalizado pelo ADM) — Pedido #${p.id}` : `Entrega concluída — Pedido #${p.id}`,
									detalhe: `${lojaNome} · Corrida: ${formatBRL(p.valorEntregador)}${esperaCents > 0 ? ` + Taxa de espera: ${formatBRL(p.taxaEsperaLoja)}` : ""}${toCents(p.gorjetaEntregador) > 0 ? ` + Gorjeta: ${formatBRL(p.gorjetaEntregador)}` : ""}${admFin.finalizadoPorAdm ? ` · Finalizado manualmente pelo ADM (${admFin.admNome || "ADM"})` : ""}`,
									deltaCents: ganhoCents
								};
							})
						].sort((a, b) => Date.parse(b.dataHora || "") - Date.parse(a.dataHora || ""));
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
							onClick: () => setExtratoModalOpen(false),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full max-w-lg max-h-[85vh] bg-white border border-[#FFBE8C] rounded-3xl shadow-2xl overflow-hidden flex flex-col apk-modal-card",
								onClick: (e) => e.stopPropagation(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-gradient-to-r from-[#FF7518] to-[#E55600] px-4 py-3.5 text-white flex items-center justify-between gap-2 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-extrabold truncate",
											children: "Extrato Financeiro do Entregador"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": "Fechar",
										onClick: () => setExtratoModalOpen(false),
										className: "w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 space-y-3 overflow-y-auto flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2.5 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-[#B84700] block",
												children: "Saldo a receber"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-lg font-extrabold font-mono-num text-[#FF6A00]",
												children: formatBRL(activeEntregador.saldoReceber)
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-emerald-200 bg-emerald-50 p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-emerald-800 block",
												children: "Já recebido"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-lg font-extrabold font-mono-num text-emerald-700",
												children: formatBRL(activeEntregador.totalPago)
											})]
										})]
									}), entries.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "divide-y divide-[#FFE5D4] border border-[#FFD6BA] rounded-2xl overflow-hidden",
										children: entries.slice(0, 35).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 bg-white flex items-start justify-between gap-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "font-extrabold text-neutral-900",
														children: item.titulo
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-neutral-500 mt-0.5",
														children: item.detalhe
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[10px] text-neutral-400 font-mono-num mt-0.5",
														children: formatDateTime(item.dataHora)
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: `font-mono-num shrink-0 ${item.deltaCents >= 0 ? "text-emerald-700" : "text-neutral-900"}`,
												children: [item.deltaCents >= 0 ? "+ " : "− ", formatBRL(fromCents(Math.abs(item.deltaCents)))]
											})]
										}, item.id))
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-500 text-center py-6",
										children: "Nenhuma movimentação registrada ainda."
									})]
								})]
							})
						});
					})(),
					bugReportOpen && activeEntregador && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
						onClick: () => setBugReportOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-w-sm bg-white border border-[#FFBE8C] rounded-3xl shadow-2xl overflow-hidden apk-modal-card",
							onClick: (e) => e.stopPropagation(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-gradient-to-r from-[#FF7518] to-[#E55600] px-4 py-3 text-white flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bug, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-extrabold truncate",
										children: "Relatar erro"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Fechar",
									onClick: () => setBugReportOpen(false),
									className: "w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSubmitBugReport,
								className: "p-4 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-neutral-600",
										children: "Encontrou algum problema no app? Escreva abaixo para nossa equipe corrigir rápido."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 3,
										value: bugReportText,
										onChange: (e) => setBugReportText(e.target.value),
										placeholder: "Ex: tela travou ao aceitar pedido, som não tocou...",
										className: "w-full rounded-xl border border-[#FFC496] bg-[#FFFBF8] px-3 py-2.5 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#FF6A00] resize-none",
										required: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setBugReportOpen(false),
											className: "h-10 px-3.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold cursor-pointer",
											children: "Cancelar"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: bugReportBusy || bugReportText.trim().length < 4,
											className: "flex-1 h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55600] text-white text-xs font-extrabold disabled:opacity-45 cursor-pointer",
											children: bugReportBusy ? "Enviando..." : "Enviar relato"
										})]
									})
								]
							})]
						})
					}),
					driverStoreModalOpen && isSafeExternalUrl(platformRules.lojaEntregadorUrl) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4",
						onClick: () => setDriverStoreModalOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-w-3xl h-[82vh] bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#FFD6BA] flex flex-col",
							onClick: (e) => e.stopPropagation(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 py-3 bg-[#FF6A00] text-white flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-extrabold truncate",
										children: "Loja do Entregador BTM Food"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Fechar",
									onClick: () => setDriverStoreModalOpen(false),
									className: "w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4 text-white" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
								src: platformRules.lojaEntregadorUrl,
								title: "Loja do Entregador BTM Food",
								className: "w-full flex-1 border-0 bg-white",
								sandbox: "allow-scripts allow-same-origin allow-forms"
							})]
						})
					}),
					profileModalOpen && activeEntregador && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
						onClick: () => setProfileModalOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-w-md bg-white border border-[#FFD6BA] rounded-3xl shadow-2xl overflow-hidden apk-modal-card",
							onClick: (e) => e.stopPropagation(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#FF6A00] px-4 sm:px-5 py-3.5 text-white flex items-center justify-between gap-2 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0",
										children: profileModalSection === "ENDERECO" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm sm:text-base font-extrabold leading-tight truncate",
											children: profileModalSection === "ENDERECO" ? "Meu Endereço" : "Meu Perfil"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-white/90 truncate",
											children: [
												activeEntregador.nome,
												" · Nível ",
												activeEntregador.nivel ?? 1
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Fechar Meu Perfil",
									onClick: () => setProfileModalOpen(false),
									className: "w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 sm:p-5 space-y-3.5 apk-modal-scroll",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 space-y-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-extrabold uppercase tracking-wide text-[#FF6A00]",
												children: "Dados do Entregador"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `px-2 py-0.5 rounded-full text-[10px] font-black tracking-wide ${effectiveDriverStatus === "ONLINE" || effectiveDriverStatus === "EM_ROTA" ? "bg-emerald-100 text-emerald-700" : effectiveDriverStatus === "RESERVA" ? "bg-amber-100 text-amber-800" : "bg-neutral-200 text-neutral-700"}`,
												children: effectiveDriverStatus === "EM_ROTA" ? "EM ROTA" : effectiveDriverStatus
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 gap-2 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2 py-1 border-b border-[#FFE5D4]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-neutral-500 font-semibold",
														children: "Nome"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-neutral-900 text-right truncate",
														children: activeEntregador.nome
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2 py-1 border-b border-[#FFE5D4]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-neutral-500 font-semibold",
														children: "Telefone"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-neutral-900 font-mono-num text-right",
														children: activeEntregador.telefone || "Não informado"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "py-1 border-b border-[#FFE5D4] space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-neutral-500 font-semibold",
															children: "E-mail"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-neutral-900 text-right truncate",
															children: activeEntregador.email || "Não informado"
														})]
													}), isProtectedAdminEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1 flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
															className: "w-3 h-3 shrink-0",
															"aria-hidden": "true"
														}), "Conta administrativa: e-mail não pode ser alterado por aqui."]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2 py-1 border-b border-[#FFE5D4]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-neutral-500 font-semibold",
														children: "CPF"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-neutral-900 font-mono-num text-right",
														children: activeEntregador.cpf ? maskCpf(activeEntregador.cpf) : "Não informado"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2 py-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-neutral-500 font-semibold",
														children: "Chave PIX"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-[#FF6A00] font-mono-num text-right truncate",
														children: activeEntregador.pix || "Não informada"
													})]
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `rounded-2xl p-3.5 space-y-2 border ${profileModalSection === "ENDERECO" ? "bg-[#FFF0E6] border-[#FF6A00]" : "bg-white border-[#FFD6BA]"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-[#FF6A00]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Endereço cadastrado" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-neutral-900 leading-relaxed",
												children: activeEntregador.endereco || "Endereço não informado no cadastro."
											}),
											(activeEntregador.cidade || activeEntregador.estado) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-semibold text-neutral-600",
												children: [activeEntregador.cidade, activeEntregador.estado].filter(Boolean).join(" - ")
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-white border border-[#FFD6BA] p-3.5 grid grid-cols-2 gap-2.5 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-neutral-500 font-semibold block",
												children: "CNH / RG"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-neutral-900 font-mono-num",
												children: activeEntregador.cnh || "—"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-neutral-500 font-semibold block",
												children: "CRLV"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-neutral-900 font-mono-num",
												children: activeEntregador.crlv || "—"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "col-span-2 pt-2 border-t border-[#FFE5D4] flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] text-neutral-500 font-semibold block",
													children: "Veículo cadastrado"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-neutral-900",
													children: activeVehicleLabel
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setProfileModalOpen(false);
														setProfileVehicleLockWarning(false);
														setSecurityPanelOpen(true);
													},
													className: "h-8 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-[11px] font-extrabold cursor-pointer",
													children: "Meu Veículo"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 pt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setProfileModalOpen(false);
												onOpenSupport(activeEntregador.nome);
											},
											className: "flex-1 h-10 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "w-3.5 h-3.5" }), "Suporte"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setProfileModalOpen(false),
											className: "flex-1 h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer",
											children: "Fechar"
										})]
									})
								]
							})]
						})
					}),
					vehicleReqModalOpen && activeEntregador && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
						onClick: () => setVehicleReqModalOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-w-md bg-white border-2 border-[#FF6A00] rounded-3xl shadow-2xl apk-modal-card overflow-hidden",
							onClick: (e) => e.stopPropagation(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#FF6A00] px-4 py-3.5 flex items-center justify-between gap-2 text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-extrabold",
										children: "Pedir para trocar veículo"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-white/90",
										children: "A troca só vale depois que o Admin aprovar."
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setVehicleReqModalOpen(false),
									className: "w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSubmitVehicleChangeRequest,
								className: "p-4 sm:p-5 space-y-4 apk-modal-scroll",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] px-3 py-2.5 text-xs text-neutral-800",
										children: [
											"Veículo atual travado:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-[#FF6A00]",
												children: activeVehicleLabel
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-extrabold text-neutral-800",
											children: "Para qual veículo você quer trocar? *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: vehicleReqTarget,
											onChange: (e) => {
												setVehicleReqTarget(e.target.value);
												setVehicleReqError(null);
											},
											className: "w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]",
											children: DRIVER_VEHICLE_OPTIONS.filter((opt) => opt.id !== activeVehicleType).map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: opt.id,
												children: opt.label
											}, opt.id))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs font-extrabold text-neutral-800",
											children: "Motivo / Detalhes (opcional)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 2,
											value: vehicleReqMotivo,
											onChange: (e) => setVehicleReqMotivo(e.target.value),
											placeholder: "Ex: Comprei moto nova, troquei de bicicleta para moto...",
											className: "w-full p-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3]/60 text-xs text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-neutral-600",
										children: [
											"Enquanto o Admin não aprovar, você continua recebendo somente as corridas de",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: activeVehicleLabel }),
											"."
										]
									}),
									vehicleReqError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700",
										children: vehicleReqError
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: vehicleBusy || busy,
										className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-50",
										children: vehicleBusy ? "Enviando pedido..." : "Enviar pedido ao Admin"
									})
								]
							})]
						})
					}),
					standaloneMapOpen && activeEntregador && !isShowingDeliveryScreen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntregadorRunMap, {
						pedido: activeRun ?? null,
						loja: activeRun ? data.lojas.find((l) => l.id === activeRun.lojaId) : void 0,
						batchStops: activeBatchStops,
						entregador: liveDriverGps && isValidGeoCoord(liveDriverGps.lat, liveDriverGps.lng) ? {
							...activeEntregador,
							lat: liveDriverGps.lat,
							lng: liveDriverGps.lng
						} : activeEntregador,
						isOnline,
						driverHeading: liveDriverGps?.heading ?? null,
						driverSpeed: liveDriverGps?.speed ?? null,
						fullscreen: true,
						onFullscreenChange: (open) => {
							if (!open) setStandaloneMapOpen(false);
						},
						hasOutdatedMapPack: outdatedMapPacks.length > 0,
						downloadedPacksCount: downloadedMapPacks.length,
						onOpenOfflineMaps: () => setOfflineMapsModalOpen(true)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineDeliveryPinModal, {
						open: Boolean(pinModalPedido),
						pedido: pinModalPedido,
						isOnline,
						busy,
						onClose: () => setPinModalPedido(null),
						onConfirmDelivery: async (pin4) => {
							if (!pinModalPedido || !activeEntregador) return {
								ok: false,
								error: DELIVERY_PIN_ERROR_MSG
							};
							const deliveryLat = liveDriverGps?.lat ?? (isValidGeoCoord(activeEntregador.lat, activeEntregador.lng) ? activeEntregador.lat : null);
							const deliveryLng = liveDriverGps?.lng ?? (isValidGeoCoord(activeEntregador.lat, activeEntregador.lng) ? activeEntregador.lng : null);
							if (!await onDeliverOrder(pinModalPedido.id, activeEntregador.id, pin4, deliveryLat, deliveryLng)) return {
								ok: false,
								error: DELIVERY_PIN_ERROR_MSG
							};
							const waitFeeCents = Number(pinModalPedido.rotaOrdem ?? 1) > 1 ? 0 : toCents(pinModalPedido.taxaEsperaLoja) > 0 ? toCents(pinModalPedido.taxaEsperaLoja) : pinModalPedido.chegouLojaEm && pinModalPedido.coletadoLojaEm ? calculateStoreWaitFee(pinModalPedido.chegouLojaEm, pinModalPedido.coletadoLojaEm).feeCents : 0;
							const totalCents = Math.max(0, toCents(pinModalPedido.valorEntregador)) + Math.max(0, waitFeeCents);
							const remainingStopsCount = activeBatchStops.filter((s) => s.pedido.id !== pinModalPedido.id).length;
							const summary = {
								pedidoId: pinModalPedido.id,
								clienteNome: pinModalPedido.clienteNome || "Cliente",
								valorEntregador: pinModalPedido.valorEntregador,
								taxaEsperaLoja: fromCents(waitFeeCents).toFixed(2),
								totalRecebido: fromCents(totalCents).toFixed(2),
								offlinePending: !isOnline,
								remainingStopsCount
							};
							speakDriverPersonaDeliveryCompleted(pinModalPedido.id);
							return {
								ok: true,
								summary
							};
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftDoorPhotoModal, {
						open: Boolean(giftPhotoPedido),
						pedido: giftPhotoPedido,
						busy,
						lat: liveDriverGps?.lat ?? (activeEntregador && isValidGeoCoord(activeEntregador.lat, activeEntregador.lng) ? activeEntregador.lat : null),
						lng: liveDriverGps?.lng ?? (activeEntregador && isValidGeoCoord(activeEntregador.lat, activeEntregador.lng) ? activeEntregador.lng : null),
						onClose: () => setGiftPhotoPedido(null),
						onConfirmDelivered: async (proof) => {
							if (!giftPhotoPedido || !activeEntregador) return false;
							if (!await onDeliverOrder(giftPhotoPedido.id, activeEntregador.id, "", proof.lat, proof.lng, proof)) return false;
							const waitFeeCents = Number(giftPhotoPedido.rotaOrdem ?? 1) > 1 ? 0 : toCents(giftPhotoPedido.taxaEsperaLoja) > 0 ? toCents(giftPhotoPedido.taxaEsperaLoja) : giftPhotoPedido.chegouLojaEm && giftPhotoPedido.coletadoLojaEm ? calculateStoreWaitFee(giftPhotoPedido.chegouLojaEm, giftPhotoPedido.coletadoLojaEm).feeCents : 0;
							const totalCents = Math.max(0, toCents(giftPhotoPedido.valorEntregador)) + Math.max(0, waitFeeCents);
							setEntregaConfirmadaInfo({
								pedidoId: giftPhotoPedido.id,
								valor: giftPhotoPedido.valorEntregador,
								taxaEsperaLoja: fromCents(waitFeeCents).toFixed(2),
								totalRecebido: fromCents(totalCents).toFixed(2),
								offlinePending: false
							});
							speakDriverPersonaDeliveryCompleted(giftPhotoPedido.id);
							setGiftPhotoPedido(null);
							return true;
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineRegionMapModal, {
						open: offlineMapsModalOpen,
						onClose: () => setOfflineMapsModalOpen(false),
						isOnline,
						lojas: data.lojas,
						driverLat: liveDriverGps?.lat ?? activeEntregador?.lat,
						driverLng: liveDriverGps?.lng ?? activeEntregador?.lng,
						onPacksChanged: setDownloadedMapPacks
					}),
					settingsModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4",
						onClick: () => setSettingsModalOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-w-md bg-white rounded-3xl border border-[#FFD6BA] shadow-2xl overflow-hidden",
							onClick: (e) => e.stopPropagation(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-gradient-to-r from-[#FF6A00] to-[#FF8533] text-white px-5 py-4 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-base font-black leading-tight truncate",
											children: "Configurações"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-semibold text-white/90 truncate",
											children: "App do Entregador BTM Food"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSettingsModalOpen(false),
									"aria-label": "Fechar configurações",
									className: "w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-4 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-black text-neutral-900",
											children: "Voz do GPS"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-medium text-neutral-600 leading-relaxed",
										children: [
											"A escolha da voz (",
											driverVoiceConfig.driverPersona === "padrao" ? "Padrão" : "Lendário",
											") fica centralizada na tela ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Baixar mapa da minha região" }),
											"."
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setSettingsModalOpen(false);
											setOfflineMapsModalOpen(true);
										},
										className: "flex-1 h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-black inline-flex items-center justify-center gap-2 transition-colors cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4 shrink-0" }), "Abrir Baixar mapa"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSettingsModalOpen(false),
										className: "h-11 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold transition-colors cursor-pointer",
										children: "Fechar"
									})]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmailVerificationModal, {
						pending: pendingVerify,
						busy,
						onClose: () => setPendingVerify(null),
						onVerifyCode: onVerifyEmailCode,
						onResendCode: onResendEmailCode
					})
				]
			})
		]
	});
};
export { EntregadorApp };
