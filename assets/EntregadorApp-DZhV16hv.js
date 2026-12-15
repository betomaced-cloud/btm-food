import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { C as Store, D as ShoppingBag, F as RotateCcw, Ft as Compass, Ht as Clock, I as RefreshCw, Jt as CircleAlert, O as ShieldCheck, Rt as CloudRain, a as WifiOff, an as Bug, at as Lock, ct as LocateFixed, f as User, g as TriangleAlert, gn as ArrowRight, gt as House, i as Wifi, k as ShieldAlert, ln as BellRing, n as Wrench, q as Navigation, qt as CircleCheck, rt as Mail, s as Wallet, sn as Bike, st as LocateOff, t as X, tt as MapPin, vt as Headphones, xn as require_react } from "./vendor-icons-Bg53tMQE.js";
import { D as DRIVER_VEHICLE_OPTIONS, Gt as parseDriverVehicleChangeRequests, It as normalizeDriverVehicleType, J as formatBRL, Kt as parseGfoodPlatformRules, Ot as isSafeExternalUrl, Pt as maskCpf, Q as formatDateTime, T as DRIVER_CALL_TIMEOUT_MS, Wt as parseDispatchTimeoutRules, Zt as toCents, ft as getProximityDispatchQueue, i as ALEGRE_ES_CENTER, mt as haversineKm, nt as fromCents, st as getDriverVehicleDisplayLabel } from "./btm-Dke47efN.js";
import { a as unlockDriverAudio, i as stopDriverAlert, n as playDriverNewRideAlert, r as preloadDriverAlertAudio } from "./driverAlertAudio-CbDBq-0L.js";
import { n as OrderChatBox, t as EmailVerificationModal } from "./EmailVerificationModal-8_-r5WIT.js";
import { i as RenderingType, o as useMap, r as Map, t as AdvancedMarker, u as useMapsLibrary } from "./vendor-maps-Ct5644WU.js";
import { t as require_jsx_runtime } from "./vendor-react-xmi9eeYe.js";
// src/components/EntregadorRunMap.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function quantizeRunCoordKey(coord) {
	if (!coord || !Number.isFinite(coord.lat) || !Number.isFinite(coord.lng)) return "";
	return `${Math.round(coord.lat * 2e3) / 2e3},${Math.round(coord.lng * 2e3) / 2e3}`;
}
function isRunQuotaError(err) {
	const msg = String(err ?? "");
	return msg.includes("RESOURCE_EXHAUSTED") || msg.includes("OVER_QUERY_LIMIT") || msg.includes("429") || msg.includes("QuotaExceeded");
}
var DualRunRoutesOverlay = ({ driverPos, storePos, customerPos, goingToStore, onLegMetrics }) => {
	const map = useMap();
	const routesLib = useMapsLibrary("routes");
	const mapsLib = useMapsLibrary("maps");
	const coreLib = useMapsLibrary("core");
	const polylinesRef = (0, import_react.useRef)([]);
	const lastFetchedKeyRef = (0, import_react.useRef)(null);
	const hasFittedBoundsRef = (0, import_react.useRef)(false);
	const driverRef = (0, import_react.useRef)(driverPos);
	const storeRef = (0, import_react.useRef)(storePos);
	const customerRef = (0, import_react.useRef)(customerPos);
	const onLegMetricsRef = (0, import_react.useRef)(onLegMetrics);
	(0, import_react.useEffect)(() => {
		driverRef.current = driverPos;
		storeRef.current = storePos;
		customerRef.current = customerPos;
		onLegMetricsRef.current = onLegMetrics;
	});
	const driverKey = quantizeRunCoordKey(driverPos);
	const storeKey = quantizeRunCoordKey(storePos);
	const customerKey = quantizeRunCoordKey(customerPos);
	(0, import_react.useEffect)(() => {
		if (!map || !driverKey || !customerKey) return;
		const requestKey = `${driverKey}|${storeKey}|${customerKey}|${goingToStore ? "S" : "C"}`;
		if (lastFetchedKeyRef.current === requestKey && polylinesRef.current.length > 0) return;
		let cancelled = false;
		const curDriver = driverRef.current;
		const curStore = storeRef.current;
		const curCustomer = customerRef.current;
		const clearAll = () => {
			polylinesRef.current.forEach((p) => p.setMap(null));
			polylinesRef.current = [];
		};
		const RouteCtor = routesLib?.Route;
		const buildLeg = async (origin, destination, strokeColor, strokeWeight, strokeOpacity, zIndex) => {
			if (RouteCtor?.computeRoutes) try {
				const primary = (await RouteCtor.computeRoutes({
					origin,
					destination,
					travelMode: "DRIVING",
					fields: ["path", "distanceMeters"]
				}))?.routes?.[0];
				if (primary) {
					const lines = primary.createPolylines();
					lines.forEach((poly) => {
						poly.setOptions({
							strokeColor,
							strokeWeight,
							strokeOpacity,
							zIndex
						});
					});
					return {
						polylines: lines,
						distanceKm: typeof primary.distanceMeters === "number" && Number.isFinite(primary.distanceMeters) ? primary.distanceMeters / 1e3 : null
					};
				}
			} catch (err) {
				if (isRunQuotaError(err)) window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
			}
			if (mapsLib) return {
				polylines: [new mapsLib.Polyline({
					path: [origin, destination],
					strokeColor,
					strokeWeight,
					strokeOpacity,
					geodesic: true,
					zIndex
				})],
				distanceKm: null
			};
			return {
				polylines: [],
				distanceKm: null
			};
		};
		async function renderRoutes() {
			const nextPolylines = [];
			let toStoreKm = null;
			let toCustomerKm = null;
			if (goingToStore && curStore) {
				const [legStore, legCustomer] = await Promise.all([buildLeg(curDriver, curStore, "#FF6A00", 5, .95, 3), buildLeg(curStore, curCustomer, "#10B981", 4, .85, 2)]);
				if (cancelled) return;
				nextPolylines.push(...legCustomer.polylines, ...legStore.polylines);
				toStoreKm = legStore.distanceKm;
				toCustomerKm = legCustomer.distanceKm;
			} else {
				const legCustomer = await buildLeg(curDriver, curCustomer, "#FF6A00", 5, .95, 3);
				if (cancelled) return;
				nextPolylines.push(...legCustomer.polylines);
				toCustomerKm = legCustomer.distanceKm;
			}
			lastFetchedKeyRef.current = requestKey;
			clearAll();
			nextPolylines.forEach((poly) => poly.setMap(map));
			polylinesRef.current = nextPolylines;
			onLegMetricsRef.current?.({
				toStoreKm,
				toCustomerKm
			});
			if (!hasFittedBoundsRef.current && coreLib) {
				hasFittedBoundsRef.current = true;
				const bounds = new coreLib.LatLngBounds();
				bounds.extend(curDriver);
				bounds.extend(curCustomer);
				if (curStore) bounds.extend(curStore);
				map.fitBounds(bounds, 44);
			}
		}
		renderRoutes();
		return () => {
			cancelled = true;
		};
	}, [
		map,
		routesLib,
		mapsLib,
		coreLib,
		driverKey,
		storeKey,
		customerKey,
		goingToStore
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			polylinesRef.current.forEach((p) => p.setMap(null));
			polylinesRef.current = [];
		};
	}, []);
	return null;
};
var EntregadorRunMap = ({ pedido, loja, entregador, isOnline }) => {
	const [legMetrics, setLegMetrics] = (0, import_react.useState)({
		toStoreKm: null,
		toCustomerKm: null
	});
	const driverPos = (0, import_react.useMemo)(() => {
		if (entregador.lat !== null && entregador.lng !== null) return {
			lat: entregador.lat,
			lng: entregador.lng
		};
		if (loja) return {
			lat: loja.lat,
			lng: loja.lng
		};
		return {
			lat: pedido.destinoLat,
			lng: pedido.destinoLng
		};
	}, [
		entregador.lat,
		entregador.lng,
		loja,
		pedido.destinoLat,
		pedido.destinoLng
	]);
	const storePos = (0, import_react.useMemo)(() => loja ? {
		lat: loja.lat,
		lng: loja.lng
	} : null, [loja]);
	const customerPos = (0, import_react.useMemo)(() => ({
		lat: pedido.destinoLat,
		lng: pedido.destinoLng
	}), [pedido.destinoLat, pedido.destinoLng]);
	const goingToStore = !pedido.coletadoLojaEm && Boolean(loja);
	const activeTargetPos = (0, import_react.useMemo)(() => {
		if (goingToStore && storePos) return storePos;
		return customerPos;
	}, [
		goingToStore,
		storePos,
		customerPos
	]);
	const initialCenter = (0, import_react.useMemo)(() => {
		return {
			lat: (driverPos.lat + activeTargetPos.lat) / 2,
			lng: (driverPos.lng + activeTargetPos.lng) / 2
		};
	}, [driverPos, activeTargetPos]);
	const distAteLojaKm = (0, import_react.useMemo)(() => {
		if (legMetrics.toStoreKm !== null) return legMetrics.toStoreKm;
		if (!storePos) return null;
		return haversineKm(driverPos.lat, driverPos.lng, storePos.lat, storePos.lng);
	}, [
		legMetrics.toStoreKm,
		driverPos,
		storePos
	]);
	const distAteClienteKm = (0, import_react.useMemo)(() => {
		if (legMetrics.toCustomerKm !== null) return legMetrics.toCustomerKm;
		if (goingToStore && storePos) return haversineKm(storePos.lat, storePos.lng, customerPos.lat, customerPos.lng);
		return haversineKm(driverPos.lat, driverPos.lng, customerPos.lat, customerPos.lng);
	}, [
		legMetrics.toCustomerKm,
		goingToStore,
		storePos,
		driverPos,
		customerPos
	]);
	const distAteDestinoKm = goingToStore && distAteLojaKm !== null ? distAteLojaKm : distAteClienteKm;
	const offlineProjection = (0, import_react.useMemo)(() => {
		const pts = [
			{
				key: "driver",
				lat: driverPos.lat,
				lng: driverPos.lng
			},
			{
				key: "dest",
				lat: pedido.destinoLat,
				lng: pedido.destinoLng
			},
			...loja ? [{
				key: "store",
				lat: loja.lat,
				lng: loja.lng
			}] : []
		];
		const lats = pts.map((p) => p.lat);
		const lngs = pts.map((p) => p.lng);
		const minLat = Math.min(...lats);
		const maxLat = Math.max(...lats);
		const minLng = Math.min(...lngs);
		const maxLng = Math.max(...lngs);
		const spanLat = Math.max(.004, maxLat - minLat);
		const spanLng = Math.max(.004, maxLng - minLng);
		const project = (lat, lng) => {
			return {
				x: 14 + (lng - minLng) / spanLng * 72,
				y: 80 - (lat - minLat) / spanLat * 60
			};
		};
		return {
			driver: project(driverPos.lat, driverPos.lng),
			dest: project(pedido.destinoLat, pedido.destinoLng),
			store: loja ? project(loja.lat, loja.lng) : null
		};
	}, [
		driverPos,
		loja,
		pedido.destinoLat,
		pedido.destinoLng
	]);
	const showOfflineVectorMap = !isOnline;
	const renderMapCanvas = () => {
		if (showOfflineVectorMap) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full h-full relative select-none pointer-events-none",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 100 100",
					preserveAspectRatio: "none",
					className: "w-full h-full bg-[#FFF4EB]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pattern", {
							id: "offline-grid-sm",
							width: "10",
							height: "10",
							patternUnits: "userSpaceOnUse",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M 10 0 L 0 0 0 10",
								fill: "none",
								stroke: "#FFD6BA",
								strokeWidth: "0.35"
							})
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							width: "100",
							height: "100",
							fill: "url(#offline-grid-sm)"
						}),
						offlineProjection.store && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: offlineProjection.store.x,
							y1: offlineProjection.store.y,
							x2: offlineProjection.dest.x,
							y2: offlineProjection.dest.y,
							stroke: "#10B981",
							strokeWidth: "1.5",
							strokeDasharray: "2.5 1.5"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: offlineProjection.driver.x,
							y1: offlineProjection.driver.y,
							x2: goingToStore && offlineProjection.store ? offlineProjection.store.x : offlineProjection.dest.x,
							y2: goingToStore && offlineProjection.store ? offlineProjection.store.y : offlineProjection.dest.y,
							stroke: "#FF6A00",
							strokeWidth: "1.9",
							strokeDasharray: "3 1.5"
						})
					]
				}),
				offlineProjection.store && loja && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						left: `${offlineProjection.store.x}%`,
						top: `${offlineProjection.store.y}%`
					},
					className: "absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "px-1.5 py-0.5 rounded bg-white border border-[#FF6A00] text-[9px] font-bold text-[#FF6A00] shadow-xs whitespace-nowrap mb-0.5 max-w-[110px] truncate",
						children: loja.nome
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-6 h-6 rounded-lg bg-white border-2 border-[#FF6A00] text-[#FF6A00] flex items-center justify-center shadow",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3 h-3" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						left: `${offlineProjection.dest.x}%`,
						top: `${offlineProjection.dest.y}%`
					},
					className: "absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[9px] font-bold shadow-xs whitespace-nowrap mb-0.5 max-w-[110px] truncate",
						children: pedido.clienteNome
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-6 h-6 rounded-full bg-emerald-600 text-white border-2 border-white flex items-center justify-center shadow",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-3 h-3" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						left: `${offlineProjection.driver.x}%`,
						top: `${offlineProjection.driver.y}%`
					},
					className: "absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[9px] font-bold shadow-xs whitespace-nowrap mb-0.5",
						children: [
							"Você (",
							distAteDestinoKm.toFixed(1),
							" km)"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-7 h-7 rounded-full bg-[#FF6A00] text-white border-2 border-white flex items-center justify-center shadow-md",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-3.5 h-3.5" })
					})]
				})
			]
		});
		if (!Boolean("AIzaSyD6wfmJfkeXSCAC8wPtoEO13Nnz-zS8xDc".trim())) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#FFF8F3] gap-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-5 h-5 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-extrabold text-neutral-900",
				children: "Google Maps indisponível neste ambiente."
			})]
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-full h-full pointer-events-none",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Map, {
				defaultCenter: initialCenter || ALEGRE_ES_CENTER,
				defaultZoom: 14,
				mapId: "DEMO_MAP_ID",
				renderingType: RenderingType.RASTER,
				gestureHandling: "none",
				disableDefaultUI: true,
				zoomControl: false,
				clickableIcons: false,
				internalUsageAttributionIds: ["gmp_mcp_codeassist_v1_aistudio"],
				style: {
					width: "100%",
					height: "100%"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DualRunRoutesOverlay, {
						driverPos,
						storePos,
						customerPos,
						goingToStore,
						onLegMetrics: setLegMetrics
					}),
					loja && storePos && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvancedMarker, {
						position: storePos,
						title: loja.nome,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center -translate-y-1/2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-1.5 py-0.5 rounded bg-white border border-[#FF6A00] text-[10px] font-bold text-[#FF6A00] shadow mb-0.5 max-w-[120px] truncate",
								children: loja.nome
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-6 h-6 rounded-lg bg-white text-[#FF6A00] border-2 border-[#FF6A00] shadow flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3 h-3" })
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvancedMarker, {
						position: customerPos,
						title: pedido.clienteNome,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center -translate-y-1/2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold shadow mb-0.5 whitespace-nowrap max-w-[120px] truncate",
								children: pedido.clienteNome
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-6 h-6 rounded-full bg-emerald-600 text-white border-2 border-white shadow flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-3 h-3" })
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvancedMarker, {
						position: driverPos,
						title: entregador.nome,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center -translate-y-1/2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[10px] font-bold shadow mb-0.5 whitespace-nowrap",
								children: [
									"Você · ",
									distAteDestinoKm.toFixed(1),
									" km"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-7 h-7 rounded-full bg-[#FF6A00] text-white border-2 border-white shadow-md flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-3.5 h-3.5" })
							})]
						})
					})
				]
			})
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl overflow-hidden border border-[#FFD6BA] bg-white touch-pan-y",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-3 py-2 bg-[#FFF8F3] border-b border-[#FFD6BA] flex items-center justify-between gap-2 text-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5 font-bold text-neutral-800 min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate",
					children: goingToStore && distAteLojaKm !== null ? `${distAteLojaKm.toFixed(2)} km até a loja · ${distAteClienteKm.toFixed(2)} km até o cliente` : `${distAteClienteKm.toFixed(2)} km até o cliente`
				})]
			}), !isOnline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1 bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded-md text-[10px] shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-3 h-3" }), "Offline"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-[230px] sm:h-[260px] w-full relative bg-[#FFF8F3] touch-pan-y overflow-hidden",
			children: renderMapCanvas()
		})]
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
var SwipeDecisionSlider = ({ disabled, onAccept, onDecline }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 select-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SingleSwipeTrack, {
			disabled,
			variant: "accept",
			label: ">>> DESLIZE PARA ACEITAR CORRIDA",
			onComplete: onAccept
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SingleSwipeTrack, {
			disabled,
			variant: "decline",
			label: ">>> DESLIZE PARA RECUSAR",
			onComplete: onDecline
		})]
	});
};
function buildExternalNavUrls(address, lat, lng) {
	const cleanAddress = (address ?? "").trim();
	const hasValidCoords = typeof lat === "number" && typeof lng === "number" && Number.isFinite(lat) && Number.isFinite(lng) && (Math.abs(lat) > 1e-4 || Math.abs(lng) > 1e-4);
	const isDefaultCenter = hasValidCoords && Math.abs(lat - ALEGRE_ES_CENTER.lat) < 1e-4 && Math.abs(lng - ALEGRE_ES_CENTER.lng) < 1e-4;
	if (hasValidCoords && (!isDefaultCenter || !cleanAddress)) {
		const coordStr = `${lat},${lng}`;
		const encodedAddr = cleanAddress ? encodeURIComponent(cleanAddress) : "";
		const googleMapsWebUrl = `https://www.google.com/maps/dir/?api=1&destination=${coordStr}&travelmode=driving`;
		return {
			wazeSchemeUrl: encodedAddr ? `waze://?ll=${coordStr}&q=${encodedAddr}&navigate=yes` : `waze://?ll=${coordStr}&navigate=yes`,
			googleMapsIosSchemeUrl: `comgooglemaps://?daddr=${coordStr}&directionsmode=driving`,
			googleMapsAndroidNavUrl: `google.navigation:q=${coordStr}&mode=d`,
			appleMapsUrl: `maps://?daddr=${coordStr}&dirflg=d`,
			geoFallbackUrl: encodedAddr ? `geo:${coordStr}?q=${coordStr}(${encodedAddr})` : `geo:${coordStr}?q=${coordStr}`,
			googleMapsWebUrl
		};
	}
	if (cleanAddress) {
		const encoded = encodeURIComponent(cleanAddress);
		const googleMapsWebUrl = `https://www.google.com/maps/dir/?api=1&destination=${encoded}&travelmode=driving`;
		return {
			wazeSchemeUrl: `waze://?q=${encoded}&navigate=yes`,
			googleMapsIosSchemeUrl: `comgooglemaps://?daddr=${encoded}&directionsmode=driving`,
			googleMapsAndroidNavUrl: `google.navigation:q=${encoded}&mode=d`,
			appleMapsUrl: `maps://?daddr=${encoded}&dirflg=d`,
			geoFallbackUrl: `geo:0,0?q=${encoded}`,
			googleMapsWebUrl
		};
	}
	const fallback = `${ALEGRE_ES_CENTER.lat},${ALEGRE_ES_CENTER.lng}`;
	const googleMapsWebUrl = `https://www.google.com/maps/dir/?api=1&destination=${fallback}&travelmode=driving`;
	return {
		wazeSchemeUrl: `waze://?ll=${fallback}&navigate=yes`,
		googleMapsIosSchemeUrl: `comgooglemaps://?daddr=${fallback}&directionsmode=driving`,
		googleMapsAndroidNavUrl: `google.navigation:q=${fallback}&mode=d`,
		appleMapsUrl: `maps://?daddr=${fallback}&dirflg=d`,
		geoFallbackUrl: `geo:${fallback}?q=${fallback}`,
		googleMapsWebUrl
	};
}
function launchExternalUri(uri, newTab = false) {
	if (typeof document === "undefined") return;
	const link = document.createElement("a");
	link.href = uri;
	if (newTab) {
		link.target = "_blank";
		link.rel = "noopener noreferrer";
	}
	link.style.display = "none";
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
}
/**
* Abre o GPS nativo do celular jogando o app BTM para segundo plano:
* 1º Waze -> 2º Google Maps -> 3º qualquer app de mapa instalado no aparelho -> 4º Google Maps web.
*/
function openExternalGpsNavigation(targets) {
	if (typeof window === "undefined" || typeof document === "undefined") return;
	const ua = typeof navigator !== "undefined" ? navigator.userAgent || "" : "";
	const isIOS = /iPad|iPhone|iPod/i.test(ua) || typeof navigator !== "undefined" && navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
	const isAndroid = /Android/i.test(ua);
	if (!isIOS && !isAndroid) {
		launchExternalUri(targets.googleMapsWebUrl, true);
		return;
	}
	const steps = isAndroid ? [
		{
			uri: targets.wazeSchemeUrl,
			delayMs: 0
		},
		{
			uri: targets.googleMapsAndroidNavUrl,
			delayMs: 800
		},
		{
			uri: targets.geoFallbackUrl,
			delayMs: 1600
		},
		{
			uri: targets.googleMapsWebUrl,
			delayMs: 2400,
			newTab: true
		}
	] : [
		{
			uri: targets.wazeSchemeUrl,
			delayMs: 0
		},
		{
			uri: targets.googleMapsIosSchemeUrl,
			delayMs: 850
		},
		{
			uri: targets.appleMapsUrl,
			delayMs: 1700
		},
		{
			uri: targets.googleMapsWebUrl,
			delayMs: 2550,
			newTab: true
		}
	];
	let appLeftForeground = false;
	const timers = [];
	const cleanup = () => {
		timers.forEach((id) => window.clearTimeout(id));
		timers.length = 0;
		document.removeEventListener("visibilitychange", onLeaveForeground);
		window.removeEventListener("pagehide", onLeaveForeground);
		window.removeEventListener("blur", onWindowBlur);
	};
	const onWindowBlur = () => {
		appLeftForeground = true;
		cleanup();
	};
	const onLeaveForeground = () => {
		if (document.hidden || document.visibilityState === "hidden") {
			appLeftForeground = true;
			cleanup();
		}
	};
	document.addEventListener("visibilitychange", onLeaveForeground);
	window.addEventListener("pagehide", onLeaveForeground);
	window.addEventListener("blur", onWindowBlur);
	launchExternalUri(steps[0].uri, Boolean(steps[0].newTab));
	for (let i = 1; i < steps.length; i += 1) {
		const step = steps[i];
		const isLast = i === steps.length - 1;
		const timerId = window.setTimeout(() => {
			if (appLeftForeground || document.hidden) {
				cleanup();
				return;
			}
			launchExternalUri(step.uri, Boolean(step.newTab));
			if (isLast) cleanup();
		}, step.delayMs);
		timers.push(timerId);
	}
}
var EntregadorApp = ({ data, busy, isOnline = true, pendingSyncCount = 0, verifiedEntregadorId, simulatingGpsForId, gpsWarningMessage = null, apiFetch, menuSignal, onNotify, onToggleSimulatingGps, onToggleGps, onRefresh, onCreateEntregador, onRequestSecurityChange, onConfirmSecurityChange, onAcceptOrder, onDeclineOrder, onTimeoutOrder, onConfirmPickup, onRequestVehicleHandoff, onArrivedAtCustomer, onInitiateReturn, onDeliverOrder, onVerifyEmailCode, onResendEmailCode, onOpenSupport }) => {
	const lockedDriverId = verifiedEntregadorId ?? data.entregadores.find((e) => e.status !== "RESERVA")?.id ?? data.entregadores[0]?.id ?? 0;
	const [pendingVerify, setPendingVerify] = (0, import_react.useState)(null);
	const [codigoInput, setCodigoInput] = (0, import_react.useState)("");
	const [codigoErro, setCodigoErro] = (0, import_react.useState)(null);
	const [entregaConfirmadaInfo, setEntregaConfirmadaInfo] = (0, import_react.useState)(null);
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
	const [bugReportOpen, setBugReportOpen] = (0, import_react.useState)(false);
	const [bugReportText, setBugReportText] = (0, import_react.useState)("");
	const [bugReportBusy, setBugReportBusy] = (0, import_react.useState)(false);
	const platformRules = (0, import_react.useMemo)(() => parseGfoodPlatformRules(data.configuracoes), [data.configuracoes]);
	const dispatchRadiusKm = platformRules.raioEntregadorKm || 12;
	const activeEntregador = (0, import_react.useMemo)(() => data.entregadores.find((e) => e.id === lockedDriverId) ?? data.entregadores[0] ?? null, [data.entregadores, lockedDriverId]);
	const activeVehicleType = (0, import_react.useMemo)(() => normalizeDriverVehicleType(activeEntregador?.tipoVeiculo || activeEntregador?.veiculo), [activeEntregador]);
	const activeVehicleLabel = (0, import_react.useMemo)(() => activeEntregador ? getDriverVehicleDisplayLabel(activeEntregador.tipoVeiculo, activeEntregador.veiculo) : "Moto", [activeEntregador]);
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
	const activeRun = (0, import_react.useMemo)(() => {
		if (!activeEntregador) return null;
		return data.pedidos.find((p) => p.entregadorId === activeEntregador.id && p.status === "EM_ENTREGA") ?? null;
	}, [data.pedidos, activeEntregador]);
	const activeRunRef = (0, import_react.useRef)(null);
	activeRunRef.current = activeRun;
	(0, import_react.useEffect)(() => {
		setRunMinimizedToHome(false);
	}, [activeRun?.id]);
	const isShowingDeliveryScreen = Boolean(activeRun) && !runMinimizedToHome;
	const lastProcessedMenuTickRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!menuSignal) return;
		if (lastProcessedMenuTickRef.current === menuSignal.tick) return;
		lastProcessedMenuTickRef.current = menuSignal.tick;
		if (menuSignal.type === "PERFIL") {
			setSecurityPanelOpen(false);
			setProfileModalSection("PERFIL");
			setProfileModalOpen(true);
		} else if (menuSignal.type === "ENDERECO") {
			setSecurityPanelOpen(false);
			setProfileModalSection("ENDERECO");
			setProfileModalOpen(true);
		} else if (menuSignal.type === "MEU_VEICULO") {
			setProfileModalOpen(false);
			setProfileVehicleLockWarning(false);
			setSecurityPanelOpen(true);
		} else if (menuSignal.type === "PEDIDOS") {
			setProfileModalOpen(false);
			setSecurityPanelOpen(false);
			if (activeRunRef.current) setRunMinimizedToHome(true);
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		}
	}, [menuSignal?.type, menuSignal?.tick]);
	(0, import_react.useEffect)(() => {
		if (!profileModalOpen && !securityPanelOpen && !bugReportOpen) return;
		const handleKeyDown = (e) => {
			if (e.key === "Escape") {
				setProfileModalOpen(false);
				setSecurityPanelOpen(false);
				setBugReportOpen(false);
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [
		profileModalOpen,
		securityPanelOpen,
		bugReportOpen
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
		if (!activeEntregador) return;
		preloadDriverAlertAudio();
		unlockDriverAudio();
		await onToggleGps(activeEntregador.id, true);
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
		setCodigoInput("");
		setCodigoErro(null);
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
		const firstDifferent = DRIVER_VEHICLE_OPTIONS.find((opt) => opt.id !== activeVehicleType)?.id ?? "CARRO";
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
	const handleArrivedAtStore = async () => {
		if (!activeRun || !activeEntregador || arrivingStoreBusy) return;
		setArrivingStoreBusy(true);
		try {
			const res = await apiFetch(`/api/pedidos/${activeRun.id}/cheguei-loja`, {
				method: "POST",
				body: JSON.stringify({
					entregadorId: activeEntregador.id,
					lat: activeEntregador.lat,
					lng: activeEntregador.lng
				})
			});
			setArrivedStoreInfo(res);
			onNotify?.("ok", `Chegada na loja confirmada! Pedido #${res.pedidoId} · Cliente: ${res.clienteNome}`);
		} catch (err) {
			onNotify?.("err", err instanceof Error ? err.message : "Aproxime-se a até 50m da loja para confirmar chegada.");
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
		const readyOrders = data.pedidos.filter((p) => (p.status === "AGUARDANDO_ENTREGADOR" || p.status === "PRONTO") && p.entregadorId === null && p.tipoEntrega !== "RETIRADA" && p.entregadorOrigem !== "PROPRIO").sort((a, b) => {
			if (a.status === "AGUARDANDO_ENTREGADOR" && b.status !== "AGUARDANDO_ENTREGADOR") return -1;
			if (b.status === "AGUARDANDO_ENTREGADOR" && a.status !== "AGUARDANDO_ENTREGADOR") return 1;
			return b.id - a.id;
		});
		const ringingForMe = [];
		const waitingOtherOrFar = [];
		if (!activeEntregador) return {
			ringingForMe,
			waitingOtherOrFar
		};
		for (const pedido of readyOrders) {
			const loja = lojaById[pedido.lojaId];
			if (!loja) continue;
			if (!activeEntregador.gpsAtivo || activeEntregador.status !== "ONLINE" || activeEntregador.lat === null || activeEntregador.lng === null) continue;
			if (haversineKm(loja.lat, loja.lng, activeEntregador.lat, activeEntregador.lng) > dispatchRadiusKm) continue;
			if (typeof pedido.destinoLat === "number" && Number.isFinite(pedido.destinoLat) && typeof pedido.destinoLng === "number" && Number.isFinite(pedido.destinoLng) && (pedido.destinoLat !== 0 || pedido.destinoLng !== 0)) {
				if (haversineKm(pedido.destinoLat, pedido.destinoLng, activeEntregador.lat, activeEntregador.lng) > dispatchRadiusKm) continue;
			}
			const queue = getProximityDispatchQueue(pedido, loja, data.entregadores, platformRules);
			const first = queue[0];
			const queueSummary = queue.length > 0 ? queue.map((q, idx) => `${idx + 1}º ${q.entregador.nome.split(" ")[0]} (${q.distanciaKm.toFixed(2)} km)`).join(" · ") : `Nenhum entregador ONLINE no raio de ${dispatchRadiusKm} km`;
			if (first && first.entregador.id === activeEntregador.id) ringingForMe.push({
				pedido,
				loja,
				distanciaKm: first.distanciaKm,
				queueLength: queue.length
			});
			else {
				let reason = `Aguardando fila no raio de ${dispatchRadiusKm} km.`;
				if (activeEntregador.id && Array.isArray(pedido.recusadoPorIds) && pedido.recusadoPorIds.includes(activeEntregador.id)) reason = "Tempo esgotado ou recusado — pedido repassado para o próximo entregador mais próximo.";
				else if (first) reason = `Tocando primeiro para ${first.entregador.nome} (${first.distanciaKm.toFixed(2)} km — mais próximo da loja).`;
				waitingOtherOrFar.push({
					pedido,
					loja,
					reason,
					queueSummary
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
		dispatchRadiusKm
	]);
	const dispatchTimeouts = (0, import_react.useMemo)(() => parseDispatchTimeoutRules(data.configuracoes), [data.configuracoes]);
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const needsLiveTicker = dispatchOverview.ringingForMe.length > 0 || Boolean(activeRun && (!activeRun.coletadoLojaEm || activeRun.chegouClienteEm));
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
		for (const { pedido, queueLength } of dispatchOverview.ringingForMe) {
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
	const pickupTimeoutRefreshRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		if (!activeRun || activeRun.coletadoLojaEm || !isOnline) return;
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
	(0, import_react.useEffect)(() => {
		preloadDriverAlertAudio();
		const onPointer = () => unlockDriverAudio();
		window.addEventListener("pointerdown", onPointer, { passive: true });
		return () => {
			window.removeEventListener("pointerdown", onPointer);
			stopDriverAlert();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (activeEntregador?.gpsAtivo || activeEntregador?.status === "ONLINE") preloadDriverAlertAudio();
		if (activeEntregador?.gpsAtivo && typeof window !== "undefined" && "Notification" in window && Notification.permission === "default") Notification.requestPermission().catch(() => {});
	}, [activeEntregador?.gpsAtivo, activeEntregador?.status]);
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
		if (ringingKey !== prevRingingKeyRef.current) playDriverNewRideAlert(firstRingingSubtitle);
		prevRingingKeyRef.current = ringingKey;
	}, [ringingKey, firstRingingSubtitle]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#FFF1E5] via-[#FFF7F0] to-[#FFECDD] pb-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-gradient-to-br from-[#FF7D1F] via-[#FF6A00] to-[#D94D00] text-white pt-3.5 pb-5 px-4 sm:px-6 rounded-b-[28px] shadow-lg shadow-[#FF6A00]/25 border-b border-[#FF9447]/35",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-4xl mx-auto space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-start sm:items-center justify-between gap-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center min-w-0 flex-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-w-0 flex-1",
							children: activeEntregador ? (() => {
								const isDriverOnline = activeEntregador.status === "ONLINE" || activeEntregador.status === "EM_ROTA" || Boolean(activeEntregador.gpsAtivo);
								const isDriverCooldownPaused = Boolean(activeEntregador.inativoAte && new Date(activeEntregador.inativoAte).getTime() > Date.now());
								const isToggleDisabled = busy || activeEntregador.status === "RESERVA" || !isDriverOnline && isDriverCooldownPaused;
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
											"aria-checked": isDriverOnline,
											"aria-label": isDriverOnline ? "Desligar status do entregador" : "Ligar status do entregador",
											disabled: isToggleDisabled,
											onClick: () => {
												if (isDriverOnline) onToggleGps(activeEntregador.id, false);
												else handleGoOnlineDirect();
											},
											className: "inline-flex items-center gap-1.5 rounded-full bg-white/95 hover:bg-white pl-1 pr-2.5 h-7 shadow-xs transition-all active:scale-95 disabled:opacity-50 cursor-pointer shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `relative inline-flex h-5 w-8.5 shrink-0 items-center rounded-full transition-colors ${isDriverOnline ? "bg-emerald-500" : "bg-neutral-400"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-3.5 w-3.5 rounded-full bg-white shadow-xs transition-transform ${isDriverOnline ? "translate-x-4.5" : "translate-x-0.5"}` })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] font-black tracking-wide ${isDriverOnline ? "text-emerald-700" : "text-neutral-600"}`,
												children: isDriverOnline ? "ONLINE" : "OFFLINE"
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
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-gradient-to-br from-white to-[#FFF4EB] rounded-2xl px-3.5 py-2.5 text-neutral-900 shadow-sm border border-white/70",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-1 text-[11px] text-[#B84700] font-bold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: "Saldo a receber"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base sm:text-lg font-extrabold text-[#FF6A00] font-mono-num leading-tight mt-0.5 truncate",
							children: formatBRL(activeEntregador.saldoReceber)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-gradient-to-br from-white/95 to-[#FFF7F0] rounded-2xl px-3.5 py-2.5 text-neutral-900 shadow-sm border border-white/60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-1 text-[11px] text-neutral-600 font-bold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: "Liberado para receber"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base sm:text-lg font-extrabold text-emerald-700 font-mono-num leading-tight mt-0.5 truncate",
							children: formatBRL(activeEntregador.totalPago)
						})]
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-4xl mx-auto px-3 sm:px-6 pt-4 sm:pt-5 space-y-5 sm:space-y-6 w-full overflow-x-clip",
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
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm sm:text-base font-black leading-snug",
								children: [
									"📦 Entrega em andamento - Pedido #",
									activeRun.id,
									" - Toque aqui para voltar"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-semibold text-white/90 mt-0.5 truncate",
								children: !activeRun.coletadoLojaEm ? "Indo para a loja · GPS e cronômetro ativos" : activeRun.chegouClienteEm ? "No cliente · GPS e cronômetro ativos" : "Indo para o cliente · GPS e cronômetro ativos"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-5 h-5 text-white shrink-0" })]
					})
				}),
				!isOnline ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-amber-50 border-2 border-amber-400 rounded-2xl p-4 flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-5 h-5 text-amber-700 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-amber-950 space-y-0.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-extrabold text-[#FF6A00]",
							children: "Sinal fraco / Sem cobertura — Sua entrega continua aberta"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Você continua vendo pedido, endereço, nome do cliente e mapa normalmente. Pode finalizar a entrega sem sinal — quando a conexão voltar, localização, status e entrega atualizam sozinhos", pendingSyncCount > 0 ? ` (${pendingSyncCount} na fila).` : "."] })]
					})]
				}) : pendingSyncCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-emerald-50 border border-emerald-300 rounded-2xl px-4 py-3 flex items-center gap-3 text-xs text-emerald-900 font-bold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "w-4 h-4 text-emerald-600 shrink-0 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Sinal restabelecido! Atualizando ",
						pendingSyncCount,
						" registro(s) salvo(s) offline..."
					] })]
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
				activeEntregador && activeEntregador.inativoAte && new Date(activeEntregador.inativoAte).getTime() > Date.now() && (() => {
					const remMs = Math.max(0, new Date(activeEntregador.inativoAte).getTime() - Date.now());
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
						!activeEntregador.emailVerificado && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-amber-50 border border-amber-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5 text-xs text-amber-900",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-extrabold text-[#FF6A00]",
									children: "Verifique seu email e clique no link para confirmar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5",
									children: [
										"E-mail cadastrado:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: activeEntregador.email || "Não informado" }),
										". Seu cadastro só pode ser ativado após confirmar o e-mail."
									]
								})] })]
							}), activeEntregador.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPendingVerify({
									email: activeEntregador.email,
									tipo: "ENTREGADOR",
									targetId: activeEntregador.id,
									nome: activeEntregador.nome
								}),
								className: "h-9 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold whitespace-nowrap shrink-0",
								children: "Confirmar E-mail"
							})]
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
										if (activeEntregador.gpsAtivo) onToggleGps(activeEntregador.id, false);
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
						!isShowingDeliveryScreen && entregaConfirmadaInfo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-emerald-50 border-2 border-emerald-500 text-emerald-900 rounded-2xl p-4 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-6 h-6 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-bold",
									children: "Entrega Confirmada"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-emerald-800",
									children: [
										"Pedido #",
										entregaConfirmadaInfo.pedidoId,
										" finalizado (+",
										" ",
										formatBRL(entregaConfirmadaInfo.valor),
										" no seu saldo).",
										" ",
										entregaConfirmadaInfo.offlinePending ? "Salvo no celular e será enviado automaticamente assim que o sinal voltar!" : "Você já está liberado para o próximo pedido!"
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
							const chegouNoCliente = Boolean(activeRun.chegouClienteEm);
							const destinoAddressRaw = indoParaLoja ? lojaAtual?.endereco || lojaAtual?.nome || "Endereço da loja" : activeRun.enderecoEntrega;
							const destinoHeadline = indoParaLoja ? `LOJA - ${lojaAtual?.nome && lojaAtual?.endereco && !lojaAtual.endereco.toLowerCase().includes(lojaAtual.nome.toLowerCase()) ? `${lojaAtual.nome}, ${lojaAtual.endereco}` : destinoAddressRaw}` : `CLIENTE - ${activeRun.enderecoEntrega}`;
							const navTargets = buildExternalNavUrls(destinoAddressRaw, indoParaLoja ? lojaAtual?.lat : activeRun.destinoLat, indoParaLoja ? lojaAtual?.lng : activeRun.destinoLng);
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
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-white border-2 border-[#FF6A00] rounded-3xl p-4 sm:p-5 space-y-4 shadow-md",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] font-black uppercase tracking-wider text-[#FF6A00]",
															children: indoParaLoja ? "Coleta na Loja" : "Entrega ao Cliente"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
															className: "text-lg sm:text-xl font-black text-neutral-950 leading-snug break-words",
															children: ["Endereço: ", destinoHeadline]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs sm:text-sm font-bold text-neutral-600",
															children: indoParaLoja ? `Pedido #${activeRun.id}` : `${activeRun.clienteNome} · Pedido #${activeRun.id}`
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => openExternalGpsNavigation(navTargets),
													className: "w-full h-11 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.99] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-4 h-4 shrink-0" }), "Abrir GPS"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntregadorRunMap, {
												pedido: activeRun,
												loja: lojaAtual,
												entregador: activeEntregador,
												isOnline
											}),
											indoParaLoja ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: busy || arrivingStoreBusy,
												onClick: async () => {
													if (onConfirmPickup) await onConfirmPickup(activeRun.id, activeEntregador.id);
													else await handleArrivedAtStore();
												},
												className: "w-full h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }), busy || arrivingStoreBusy ? "Confirmando..." : "Cheguei na Loja"]
											}) : !chegouNoCliente ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: busy,
												onClick: () => {
													if (onArrivedAtCustomer) onArrivedAtCustomer(activeRun.id, activeEntregador.id);
												},
												className: "w-full h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }), busy ? "Registrando..." : "Cheguei no Cliente"]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
												onSubmit: async (e) => {
													e.preventDefault();
													const trimmed = codigoInput.trim();
													if (activeRun.codigoEntrega && (trimmed.length !== 4 || trimmed !== activeRun.codigoEntrega)) {
														setCodigoErro("Código errado, peça o código de 4 dígitos ao cliente");
														return;
													}
													setCodigoErro(null);
													if (await onDeliverOrder(activeRun.id, activeEntregador.id, trimmed)) {
														setEntregaConfirmadaInfo({
															pedidoId: activeRun.id,
															valor: activeRun.valorEntregador,
															offlinePending: !isOnline
														});
														setCodigoInput("");
														setCodigoErro(null);
													} else setCodigoErro("Código errado, peça o código de 4 dígitos ao cliente");
												},
												className: "space-y-2.5",
												children: [
													activeRun.codigoEntrega && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														inputMode: "numeric",
														maxLength: 4,
														value: codigoInput,
														onChange: (e) => {
															setCodigoInput(e.target.value.replace(/\D/g, "").slice(0, 4));
															if (codigoErro) setCodigoErro(null);
														},
														placeholder: "Código de 4 dígitos do cliente",
														className: "w-full h-12 px-4 rounded-xl border-2 border-[#FFD6BA] bg-[#FFF8F3] text-center text-lg font-mono-num font-black tracking-[0.25em] text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
													}),
													codigoErro && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2 text-center",
														children: codigoErro
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "submit",
														disabled: busy,
														className: "w-full h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }), busy ? "Finalizando..." : "Entrega Concluída"]
													})
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setDeliveryToolsOpen((v) => !v),
											className: "text-xs font-bold text-neutral-500 hover:text-[#FF6A00] underline underline-offset-2 py-1",
											children: deliveryToolsOpen ? "Ocultar opções extras" : "Chat / Relatar problema"
										})
									}),
									deliveryToolsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderChatBox, {
												pedidoId: activeRun.id,
												mensagens: data.pedidoMensagens ?? [],
												remetenteTipo: "ENTREGADOR",
												remetenteNome: activeEntregador.nome,
												onSendMessage: handleSendOrderChatMessage,
												climaRegistro: activeRun.climaRegistro
											}),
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
																await onRequestVehicleHandoff(activeRun.id, activeEntregador.id, clean);
																setBreakdownOpen(false);
																setBreakdownMotivo("");
															},
															className: "w-full h-10 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold disabled:opacity-50",
															children: "Enviar ao Suporte"
														})
													]
												})]
											})
										]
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
								activeEntregador.status === "OFFLINE" || !activeEntregador.gpsAtivo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-bold text-[#C84A00]",
											children: "Nenhuma corrida tocando para você neste instante."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-neutral-600 max-w-sm mx-auto",
											children: [
												"Pedidos novos aparecem apenas no raio de ",
												dispatchRadiusKm,
												" km da loja e do cliente, tocando primeiro para quem está mais perto."
											]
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
													className: "bg-[#FFF0E6] rounded-xl p-3 text-xs space-y-1.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "px-2.5 py-1.5 rounded-lg bg-white border border-[#FF6A00]/30 font-extrabold text-[#FF6A00]",
															children: ["Para pegar o pedido na loja, fale o NÚMERO DO PEDIDO: #", pedido.id]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-start gap-1.5 text-neutral-800",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Endereço do cliente:" }),
																" ",
																pedido.enderecoEntrega,
																" (",
																pedido.clienteNome,
																")"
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
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwipeDecisionSlider, {
													disabled: busy || remainingSec <= 0,
													onAccept: () => {
														stopDriverAlert();
														onAcceptOrder(pedido.id, activeEntregador.id);
													},
													onDecline: () => {
														stopDriverAlert();
														onDeclineOrder(pedido.id, activeEntregador.id);
													}
												})
											]
										}, pedido.id);
									})
								}),
								dispatchOverview.waitingOtherOrFar.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#FFF0E6]/70 border border-[#FFD6BA] rounded-2xl p-4 space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-bold text-[#FF6A00]",
										children: [
											"Outros pedidos prontos no raio de ",
											dispatchRadiusKm,
											" km (tocando para entregador mais próximo):"
										]
									}), dispatchOverview.waitingOtherOrFar.map(({ pedido, loja, reason, queueSummary }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
												children: reason
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-mono-num text-neutral-500",
											children: ["Ordem por proximidade: ", queueSummary]
										})]
									}, pedido.id))]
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
											className: `px-2 py-0.5 rounded-full text-[10px] font-black tracking-wide ${activeEntregador.status === "ONLINE" || activeEntregador.status === "EM_ROTA" ? "bg-emerald-100 text-emerald-700" : activeEntregador.status === "RESERVA" ? "bg-amber-100 text-amber-800" : "bg-neutral-200 text-neutral-700"}`,
											children: activeEntregador.status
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
												className: "flex items-center justify-between gap-2 py-1 border-b border-[#FFE5D4]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-neutral-500 font-semibold",
													children: "E-mail"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-neutral-900 text-right truncate",
													children: activeEntregador.email || "Não informado"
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmailVerificationModal, {
					pending: pendingVerify,
					busy,
					onClose: () => setPendingVerify(null),
					onVerifyCode: onVerifyEmailCode,
					onResendCode: onResendEmailCode
				})
			]
		})]
	});
};
export { EntregadorApp };
