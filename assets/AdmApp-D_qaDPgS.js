import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { A as ShieldCheck, An as ArrowUp, B as Radio, Bt as Download, C as Tag, Cn as Bike, Ct as House, D as Sparkles, E as Star, Fn as ArrowDown, Ft as EyeOff, G as Phone, H as QrCode, I as Save, In as ArrowDownLeft, K as Pencil, L as RotateCcw, Ln as require_react, M as Settings, Mt as FileText, N as Send, Nn as ArrowLeft, Nt as FileSpreadsheet, O as SlidersHorizontal, On as Ban, Ot as Gift, P as Search, Pt as Eye, R as RefreshCw, T as Store, Tn as BellRing, Tt as Headset, U as Printer, Ut as Crosshair, V as Radar, Vt as DollarSign, W as Plus, Wt as CreditCard, X as Navigation, Z as Motorbike, _ as Upload, _n as CalendarClock, _t as Link2, an as CirclePause, at as Menu, b as Trash2, bn as Briefcase, bt as Images, c as Wallet, ct as MapPin, d as Utensils, ft as Lock, g as UserCheck, hn as Car, in as CirclePlay, it as MessageCircle, j as ShieldAlert, jn as ArrowUpRight, kn as Award, kt as Funnel, ln as ChevronRight, n as X, nn as ClipboardList, on as CircleCheck, p as Users, pn as Check, pt as LockOpen, q as PenLine, qt as Copy, s as WandSparkles, sn as CircleAlert, st as Map$1, t as Zap, tn as Clock, u as Volume2, ut as Mail, v as TriangleAlert, vt as LayoutDashboard, wn as Bell, x as Ticket, xt as Image, y as TrendingUp, yt as KeyRound, z as Receipt } from "./vendor-icons-CqyQ33Qp.js";
import { A as compressCarouselImageFile, D as CAROUSEL_ADS_CONFIG_KEY, E as BUILTIN_CAROUSEL_IMAGES, H as writePersistentBootstrapCache, M as saveCarouselAdsCache, N as toFoodCarouselSlides, X as isAiStudioEditMode, at as subscribeOnlineDriversFirestore, ct as checkRegisteredAccountForPasswordReset, h as geocodeBrazilianAddressClient, i as stopLojaOrderBellAlert, j as resolveCarouselAdsFromConfigs, k as DEFAULT_CAROUSEL_ADS, m as CepAddressInput, n as playLojaRestaurantBellTest, o as downloadTermsPdf, ot as ACCOUNT_NOT_FOUND_FOR_RESET_MSG, p as AddressPinMap, st as PASSWORD_RESET_LINK_SENT_MSG, v as BirthDateAgeFields, y as PasswordInput } from "./vite-entry-DNN9-2IM.js";
import { i as stopDriverAlert, t as playDriverAlertTest } from "./driverAlertAudio-CVwVf5CL.js";
import { t as QRCodeSVG } from "./esm-B4L6Ai2c.js";
import { B as sendPasswordResetEmail } from "./vendor-firebase-mI4_row8.js";
import { c as auth, r as isLojaOnlineAndOpen } from "./loja-presence-BiMVaixq.js";
import { $ as auditOrderFinancialSplit, An as parseDriverVehicleChangeRequests, At as getDevolucaoUnrecoveredLossCents, Bn as validateMercadoPagoTokenInput, Bt as getPedidoEffectiveTotalCents, Cn as parseAtendimentoSaldoMovs, Dn as parseCaixaResetAtMs, En as parseCaixaResetAtIso, Et as generateRandomBtmPixKey, Ft as getEffectiveLojaDispatchRadiusKm, G as SOCIO_PERMISSION_TABS, Gn as hasRealDriverGpsCoords, Gt as getVehicleMaxKm, Ht as getPlatformPixConfig, It as getLojaDeliverySwitchCooldown, J as TERMS_CONFIG_KEY_CLIENTE, Jn as isValidNonZeroCoords, K as STORE_CATEGORY_PRESETS, Kn as isDriverHeartbeatFresh, Ln as toCents, Mn as parseGiftCardsBtm, Mt as getDriverVehicleDisplayLabel, Nt as getEffectiveDriverMaxKm, Ot as getCaixaProfitAdjustmentCents, P as LEGACY_ATENDIMENTOS_TABS, Pt as getEffectiveLojaCoverageKm, Qt as isEmailLikePixKey, Rn as validateAdultBirthDate, St as formatTermsClausesForEditor, Tn as parseCaixaMovimentacoes, Un as formatGpsElapsed, Vn as validateStrongPassword, Vt as getPedidoRefundEligibility, Wn as getEffectiveDriverStatus, X as TERMS_CONFIG_KEY_LOJA, Y as TERMS_CONFIG_KEY_ENTREGADOR, Yn as parseTimestampToMs, Yt as isCaixaSaldoCompromissoTipo, _ as BTMFOOD_TERMO_LOJA, _n as maskCpfOrCnpj, an as isPedidoCashInDriverHand, dt as didPedidoReceiveOnlinePayment, g as BTMFOOD_TERMO_ENTREGADOR, gn as maskCpf, h as BTMFOOD_TERMO_CLIENTE, ht as formatCaixaMovimentacaoTipoLabel, i as ALEGRE_ES_CENTER, it as calculateOrderLoyaltyPoints, j as DRIVER_VEHICLE_OPTIONS, jn as parseGfoodPlatformRules, ln as isSameDay, mt as formatCaixaFormaFromPedido, nn as isOrderEligibleForLoyaltyPoints, on as isPedidoConfirmedPaid, pt as formatBRL, qn as isLegacyStorePlaceholderCoords, qt as haversineKm, t as ADM_SIDEBAR_TABS, v as CAIXA_AJUSTE_FINANCEIRO_CONFIG_KEY, vn as normalizeDriverVehicleType, vt as formatDateTime, w as DEFAULT_TRANSITO_MENSAGENS, wn as parseCaixaAjusteFinanceiro, wt as fromCents, xn as normalizeVehicleCoverageKm, xt as formatOrderStatusLabel, yn as normalizeOptionalCoverageKm, zn as validateMercadoPagoPublicKeyInput, zt as getPedidoAdmFinalizacaoInfo } from "./btm-BFu1hkCz.js";
import { t as require_jsx_runtime } from "./vendor-react-CsQTSgjG.js";
import { a as useAdvancedMarkerRef, i as RenderingType, n as InfoWindow, o as useMap, r as Map$2, t as AdvancedMarker, u as useMapsLibrary } from "./vendor-maps-BTVybABH.js";
import { t as AdmSignatureReviewsPanel } from "./SignatureReviewGate-B5Pfj1UL.js";
// src/components/adm/AdmPeakChart.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var AdmPeakChart = ({ title, subtitle, totalLabel, data, valueFormatter = (v) => String(Math.round(v)), variant = "orange", headerRight }) => {
	const gradId = (0, import_react.useId)().replace(/:/g, "");
	const [hoveredIdx, setHoveredIdx] = (0, import_react.useState)(null);
	const isOrange = variant === "orange";
	const safeData = (0, import_react.useMemo)(() => data.length > 0 ? data : [{
		label: "-",
		value: 0
	}, {
		label: "-",
		value: 0
	}], [data]);
	const width = 460;
	const height = 164;
	const padLeft = 14;
	const padTop = 18;
	const innerW = 432;
	const innerH = 118;
	const maxVal = (0, import_react.useMemo)(() => {
		const m = Math.max(...safeData.map((d) => d.value), 0);
		return m > 0 ? m * 1.18 : 1;
	}, [safeData]);
	const points = (0, import_react.useMemo)(() => {
		const count = safeData.length;
		return safeData.map((d, idx) => {
			return {
				x: count === 1 ? 230 : padLeft + idx / (count - 1) * innerW,
				y: 136 - Math.max(0, d.value) / maxVal * innerH,
				label: d.label,
				value: d.value
			};
		});
	}, [
		safeData,
		innerW,
		innerH,
		maxVal
	]);
	const polylineStr = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
	const areaPath = points.length > 0 ? `M ${points[0].x.toFixed(1)} ${136 .toFixed(1)} ` + points.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") + ` L ${points[points.length - 1].x.toFixed(1)} ${136 .toFixed(1)} Z` : "";
	const peakPoint = points.reduce((best, curr) => curr.value >= best.value ? curr : best, points[0]);
	const activePoint = hoveredIdx !== null && points[hoveredIdx] ? points[hoveredIdx] : peakPoint;
	const strokeColor = isOrange ? "#FFFFFF" : "#FF6A00";
	const gridColor = isOrange ? "rgba(255,255,255,0.22)" : "#E2E8F0";
	const axisLabelColor = isOrange ? "rgba(255,255,255,0.88)" : "#64748B";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-xl p-4 shadow-sm flex flex-col justify-between gap-2 border ${isOrange ? "bg-gradient-to-br from-[#FF6A00] to-[#EA580C] text-white border-[#E55F00]" : "bg-white text-slate-900 border-slate-200"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-start justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: `text-[11px] font-bold uppercase tracking-wider ${isOrange ? "text-white/90" : "text-slate-500"}`,
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline gap-2 mt-0.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `text-xl font-extrabold font-mono-num ${isOrange ? "text-white" : "text-slate-900"}`,
						children: totalLabel
					}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `text-[11px] font-medium ${isOrange ? "text-white/80" : "text-slate-500"}`,
						children: subtitle
					})]
				})]
			}), headerRight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0",
				children: headerRight
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative pt-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex items-center justify-between text-[11px] mb-1 ${isOrange ? "text-white/90" : "text-slate-500"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					hoveredIdx !== null ? "Selecionado" : "Pico",
					":",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: isOrange ? "text-white" : "text-slate-800",
						children: activePoint.label
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `font-mono-num font-extrabold ${isOrange ? "text-white" : "text-[#FF6A00]"}`,
					children: valueFormatter(activePoint.value)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: `0 0 ${width} ${height}`,
				className: "w-full h-36 overflow-visible select-none",
				role: "img",
				"aria-label": title,
				onMouseLeave: () => setHoveredIdx(null),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: gradId,
						x1: "0",
						y1: "0",
						x2: "0",
						y2: "1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: strokeColor,
							stopOpacity: isOrange ? "0.32" : "0.24"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: strokeColor,
							stopOpacity: "0.02"
						})]
					}) }),
					[
						0,
						.33,
						.66,
						1
					].map((ratio, idx) => {
						const y = padTop + innerH * ratio;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: padLeft,
							x2: 446,
							y1: y,
							y2: y,
							stroke: gridColor,
							strokeWidth: "1",
							strokeDasharray: ratio === 1 ? void 0 : "3 3"
						}, idx);
					}),
					areaPath && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: areaPath,
						fill: `url(#${gradId})`
					}),
					polylineStr && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
						fill: "none",
						stroke: strokeColor,
						strokeWidth: "2.5",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						points: polylineStr
					}),
					points.map((p, idx) => {
						const isHovered = hoveredIdx === idx;
						const isPeak = p === peakPoint && hoveredIdx === null;
						const showLabel = points.length <= 8 || idx === 0 || idx === points.length - 1 || idx % Math.ceil(points.length / 6) === 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: p.x,
								cy: p.y,
								r: isHovered || isPeak ? 4.5 : 3,
								fill: isOrange ? isHovered || isPeak ? "#FFFFFF" : "#FF6A00" : isHovered || isPeak ? "#FF6A00" : "#FFFFFF",
								stroke: strokeColor,
								strokeWidth: "2"
							}),
							showLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: p.x,
								y: 158,
								textAnchor: "middle",
								fontSize: "10",
								fill: axisLabelColor,
								className: "font-mono-num",
								children: p.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: p.x - innerW / Math.max(points.length * 2, 4),
								y: 0,
								width: Math.max(16, innerW / Math.max(points.length, 1)),
								height,
								fill: "transparent",
								className: "cursor-pointer",
								onMouseEnter: () => setHoveredIdx(idx)
							})
						] }, `${p.label}-${idx}`);
					})
				]
			})]
		})]
	});
};
// src/components/adm/AdmSpecialCouponsTab.tsx
function generateUniqueSpecialCode(existingCodes) {
	const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
	for (let attempt = 0; attempt < 25; attempt++) {
		let suffix = "";
		for (let i = 0; i < 6; i++) suffix += alphabet[Math.floor(Math.random() * 32)];
		const candidate = `VIP-${suffix}`;
		if (!existingCodes.has(candidate)) return candidate;
	}
	return `VIP-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}
function isCouponExpired(validadeAte) {
	if (!validadeAte) return false;
	const raw = String(validadeAte).trim();
	const parsed = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? /* @__PURE__ */ new Date(`${raw}T23:59:59.999`) : new Date(raw);
	if (Number.isNaN(parsed.getTime())) return false;
	return Date.now() > parsed.getTime();
}
function formatDateTimePtBr(iso) {
	if (!iso) return "—";
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return "—";
	return `${d.toLocaleDateString("pt-BR")} às ${d.toLocaleTimeString("pt-BR", {
		hour: "2-digit",
		minute: "2-digit"
	})}`;
}
var AdmSpecialCouponsTab = ({ data, isWorking, isSocio, lockedCity, apiFetch, runAdmCall, onNotify }) => {
	const [codigo, setCodigo] = (0, import_react.useState)("");
	const [tipo, setTipo] = (0, import_react.useState)("FIXO");
	const [valor, setValor] = (0, import_react.useState)("15");
	const [minSubtotal, setMinSubtotal] = (0, import_react.useState)("30");
	const [scope, setScope] = (0, import_react.useState)(isSocio ? "CITY" : "ALL");
	const [cidade, setCidade] = (0, import_react.useState)(isSocio ? lockedCity : "");
	const [lojaId, setLojaId] = (0, import_react.useState)("");
	const [validadeAte, setValidadeAte] = (0, import_react.useState)("");
	const [descricao, setDescricao] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("ALL");
	const [search, setSearch] = (0, import_react.useState)("");
	const [copiedId, setCopiedId] = (0, import_react.useState)(null);
	const existingCodeSet = (0, import_react.useMemo)(() => new Set(data.cupons.map((c) => c.codigo.trim().toUpperCase())), [data.cupons]);
	const specialCoupons = (0, import_react.useMemo)(() => {
		return data.cupons.filter((c) => Boolean(c.especial)).sort((a, b) => {
			const ta = new Date(a.createdAt || 0).getTime();
			return new Date(b.createdAt || 0).getTime() - ta;
		});
	}, [data.cupons]);
	const enrichedCoupons = (0, import_react.useMemo)(() => {
		return specialCoupons.map((cp) => {
			const codeUpper = cp.codigo.trim().toUpperCase();
			const matchingPedido = data.pedidos.find((p) => (p.cupomCodigo || "").trim().toUpperCase() === codeUpper);
			const used = Boolean((cp.usos || 0) >= 1 || cp.usadoPorNome || cp.usadoPedidoId || matchingPedido);
			const expired = !used && isCouponExpired(cp.validadeAte);
			const paused = !used && !expired && !cp.ativo;
			const available = !used && !expired && cp.ativo;
			const resolvedClienteFromId = cp.usadoPorClienteId ? data.clientes.find((c) => c.id === cp.usadoPorClienteId) : matchingPedido?.clienteId ? data.clientes.find((c) => c.id === matchingPedido.clienteId) : null;
			const usedByName = cp.usadoPorNome?.trim() || resolvedClienteFromId?.nome || matchingPedido?.clienteNome || null;
			const usedByEmail = cp.usadoPorEmail?.trim() || resolvedClienteFromId?.email || null;
			const usedAt = cp.usadoEm || matchingPedido?.createdAt || null;
			const usedPedidoId = cp.usadoPedidoId || matchingPedido?.id || null;
			const targetLoja = cp.lojaId ? data.lojas.find((l) => l.id === cp.lojaId)?.nome ?? null : null;
			const scopeLabel = cp.cidade ? `Cidade: ${cp.cidade}` : targetLoja ? `Loja: ${targetLoja}` : "Todas as lojas";
			const discountLabel = cp.tipo === "FRETE_GRATIS" ? "Frete Grátis" : cp.tipo === "PERCENTUAL" ? `${Number(cp.valor)}% OFF` : `${formatBRL(cp.valor)} OFF`;
			return {
				cupom: cp,
				status: used ? "USED" : available ? "AVAILABLE" : expired ? "EXPIRED" : "PAUSED",
				used,
				available,
				expired,
				paused,
				usedByName,
				usedByEmail,
				usedAt,
				usedPedidoId,
				scopeLabel,
				discountLabel
			};
		});
	}, [
		specialCoupons,
		data.pedidos,
		data.clientes,
		data.lojas
	]);
	const metrics = (0, import_react.useMemo)(() => {
		const total = enrichedCoupons.length;
		const available = enrichedCoupons.filter((x) => x.available).length;
		const used = enrichedCoupons.filter((x) => x.used).length;
		return {
			total,
			available,
			used,
			inactive: enrichedCoupons.filter((x) => x.expired || x.paused).length,
			conversionPct: total > 0 ? Math.round(used / total * 100) : 0
		};
	}, [enrichedCoupons]);
	const filteredList = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		return enrichedCoupons.filter((item) => {
			if (filter === "AVAILABLE" && !item.available) return false;
			if (filter === "USED" && !item.used) return false;
			if (filter === "INACTIVE" && !(item.expired || item.paused)) return false;
			if (!q) return true;
			return [
				item.cupom.codigo,
				item.cupom.descricao || "",
				item.usedByName || "",
				item.usedByEmail || "",
				item.scopeLabel,
				item.discountLabel,
				item.usedPedidoId ? `#${item.usedPedidoId}` : ""
			].join(" ").toLowerCase().includes(q);
		});
	}, [
		enrichedCoupons,
		filter,
		search
	]);
	const handleGenerateCode = () => {
		setCodigo(generateUniqueSpecialCode(existingCodeSet));
	};
	const handleCopyCode = async (cp) => {
		try {
			await navigator.clipboard.writeText(cp.codigo);
			setCopiedId(cp.id);
			onNotify("ok", `Código ${cp.codigo} copiado!`);
			window.setTimeout(() => {
				setCopiedId((prev) => prev === cp.id ? null : prev);
			}, 2e3);
		} catch {
			onNotify("err", "Não foi possível copiar o código automaticamente.");
		}
	};
	const handleCreateSpecialCoupon = async (e) => {
		e.preventDefault();
		const cleanCode = codigo.trim().toUpperCase().replace(/\s+/g, "");
		if (cleanCode.length < 3) {
			onNotify("err", "Informe um código de cupom com pelo menos 3 caracteres.");
			return;
		}
		if (existingCodeSet.has(cleanCode)) {
			onNotify("err", `O código ${cleanCode} já existe. Gere ou digite outro.`);
			return;
		}
		if (tipo !== "FRETE_GRATIS" && (Number(valor) <= 0 || Number.isNaN(Number(valor)))) {
			onNotify("err", "Informe um valor de desconto maior que zero.");
			return;
		}
		if (tipo === "PERCENTUAL" && Number(valor) > 100) {
			onNotify("err", "O desconto percentual não pode ultrapassar 100%.");
			return;
		}
		if (scope === "CITY" && !cidade.trim()) {
			onNotify("err", "Informe a cidade válida para este cupom especial.");
			return;
		}
		if (scope === "STORE" && !lojaId) {
			onNotify("err", "Selecione a loja válida para este cupom especial.");
			return;
		}
		if (await runAdmCall(() => apiFetch("/api/cupons", {
			method: "POST",
			body: JSON.stringify({
				codigo: cleanCode,
				tipo,
				valor: tipo === "FRETE_GRATIS" ? 0 : Number(valor) || 0,
				minSubtotal: Number(minSubtotal) || 0,
				lojaScope: scope === "ALL" ? "ALL" : scope === "CITY" ? "CITY" : Number(lojaId),
				lojaId: scope === "STORE" ? Number(lojaId) : null,
				cidade: scope === "CITY" ? cidade.trim() : "",
				maxUsos: 1,
				validadeAte: validadeAte || null,
				especial: true,
				descricao: descricao.trim()
			})
		}), `Cupom Especial ${cleanCode} (uso único) criado com sucesso!`)) {
			setCodigo("");
			setDescricao("");
			setValidadeAte("");
		}
	};
	const availableStores = (0, import_react.useMemo)(() => {
		return data.lojas.filter((l) => {
			if (!isSocio || !lockedCity) return true;
			return (l.cidade || "").toLowerCase().includes(lockedCity.trim().toLowerCase());
		});
	}, [
		data.lojas,
		isSocio,
		lockedCity
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-8 h-8 rounded-lg bg-[#FF6A00] text-white flex items-center justify-center shadow-xs",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-lg font-extrabold text-slate-900 leading-tight",
						children: "Cupom Especial"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-slate-600",
						children: [
							"Cupons exclusivos de ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "uso único (1x)" }),
							" com rastreamento completo do cliente que utilizou."
						]
					})] })]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFF0E6] border border-[#FFD6BA] text-[#CC5500] text-[11px] font-extrabold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-[#FF6A00]" }), "Trava automática após 1 uso"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-wide text-slate-500",
								children: "Total Emitidos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-2xl font-extrabold font-mono-num text-slate-900",
								children: metrics.total
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-500 mt-0.5",
								children: "Cupons de uso único"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-emerald-200 rounded-xl p-3.5 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-wide text-emerald-700",
								children: "Disponíveis"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-2xl font-extrabold font-mono-num text-emerald-700",
								children: metrics.available
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-emerald-700/80 mt-0.5",
								children: "Prontos para resgate"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-indigo-200 rounded-xl p-3.5 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-wide text-indigo-700",
								children: "Já Utilizados"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 flex items-baseline gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-2xl font-extrabold font-mono-num text-indigo-700",
									children: metrics.used
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-bold text-indigo-600/90 font-mono-num",
									children: [
										"(",
										metrics.conversionPct,
										"%)"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-indigo-700/80 mt-0.5",
								children: "Com nome registrado"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-wide text-slate-500",
								children: "Pausados / Expirados"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-2xl font-extrabold font-mono-num text-slate-700",
								children: metrics.inactive
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-500 mt-0.5",
								children: "Fora de circulação"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: (e) => void handleCreateSpecialCoupon(e),
				className: "bg-white border border-[#FFD6BA] rounded-xl overflow-hidden shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 bg-[#FFF6EE] border-b border-[#FFD6BA] flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { className: "w-4 h-4 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-extrabold text-slate-900",
							children: "Emitir Novo Cupom Especial"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-bold text-[#CC5500]",
						children: "Limite fixo: 1 uso por código"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-12 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "md:col-span-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-slate-700 mb-1",
										children: "Código do Cupom Especial *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											placeholder: "Ex: VIP-BTM20",
											value: codigo,
											onChange: (e) => setCodigo(e.target.value.toUpperCase().replace(/\s+/g, "")),
											className: "flex-1 min-w-0 h-10 px-3 rounded-lg border border-slate-300 text-xs font-mono-num font-extrabold uppercase tracking-wider focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleGenerateCode,
											className: "h-10 px-3 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE2CC] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors",
											title: "Gerar código aleatório único",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "w-3.5 h-3.5" }), "Gerar"]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "md:col-span-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-slate-700 mb-1",
										children: "Tipo de Desconto *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: tipo,
										onChange: (e) => setTipo(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:border-[#FF6A00]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "FIXO",
												children: "Valor Fixo (R$)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "PERCENTUAL",
												children: "Percentual (% OFF)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "FRETE_GRATIS",
												children: "Frete Grátis"
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "md:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-slate-700 mb-1",
										children: tipo === "PERCENTUAL" ? "Desconto (%)" : tipo === "FRETE_GRATIS" ? "Desconto" : "Valor (R$)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										step: "0.01",
										min: "0",
										max: tipo === "PERCENTUAL" ? "100" : void 0,
										disabled: tipo === "FRETE_GRATIS",
										required: tipo !== "FRETE_GRATIS",
										placeholder: tipo === "FRETE_GRATIS" ? "Frete" : "15.00",
										value: tipo === "FRETE_GRATIS" ? "" : valor,
										onChange: (e) => setValor(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-300 text-xs font-mono-num font-bold disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:border-[#FF6A00]"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "md:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-slate-700 mb-1",
										children: "Pedido Mínimo (R$)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										step: "0.01",
										min: "0",
										placeholder: "0.00",
										value: minSubtotal,
										onChange: (e) => setMinSubtotal(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-300 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-12 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "md:col-span-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-slate-700 mb-1",
										children: "Onde vale"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: scope,
										onChange: (e) => setScope(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-xs font-semibold focus:outline-none focus:border-[#FF6A00]",
										children: [
											!isSocio && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "ALL",
												children: "Todas as lojas"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "CITY",
												children: "Cidade específica"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "STORE",
												children: "Loja específica"
											})
										]
									})]
								}),
								scope === "CITY" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "md:col-span-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-slate-700 mb-1",
										children: "Cidade *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										readOnly: isSocio && Boolean(lockedCity),
										placeholder: "Ex: Irupi",
										value: cidade,
										onChange: (e) => setCidade(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#FF6A00] read-only:bg-slate-100"
									})]
								}),
								scope === "STORE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "md:col-span-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-slate-700 mb-1",
										children: "Loja *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										required: true,
										value: lojaId,
										onChange: (e) => setLojaId(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:border-[#FF6A00]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "Selecione a loja..."
										}), availableStores.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: l.id,
											children: [
												l.nome,
												" ",
												l.cidade ? `(${l.cidade})` : ""
											]
										}, l.id))]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "md:col-span-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-slate-700 mb-1",
										children: "Válido até (opcional)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										value: validadeAte,
										onChange: (e) => setValidadeAte(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#FF6A00]"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: scope === "ALL" ? "md:col-span-6" : "md:col-span-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-slate-700 mb-1",
										children: "Motivo / Identificação (opcional)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										maxLength: 140,
										placeholder: "Ex: Cortesia cliente VIP, Sorteio Instagram...",
										value: descricao,
										onChange: (e) => setDescricao(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#FF6A00]"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-600 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }), "Após o primeiro pedido concluído com este código, ele é bloqueado automaticamente e exibe o nome de quem usou."]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: isWorking,
								className: "h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-xs cursor-pointer transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), "Emitir Cupom Especial (1 uso)"]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border border-[#FFD6BA] rounded-xl overflow-hidden shadow-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 py-3 bg-[#FF6A00] text-white flex flex-wrap items-center justify-between gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-xs font-extrabold uppercase tracking-wide flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-4 h-4" }),
								"Controle de Cupons Especiais e Quem Utilizou (",
								filteredList.length,
								")"
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								{
									id: "ALL",
									label: `Todos (${metrics.total})`
								},
								{
									id: "AVAILABLE",
									label: `Disponíveis (${metrics.available})`
								},
								{
									id: "USED",
									label: `Utilizados (${metrics.used})`
								},
								{
									id: "INACTIVE",
									label: `Pausados/Exp. (${metrics.inactive})`
								}
							].map((tab) => {
								const active = filter === tab.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setFilter(tab.id),
									className: `h-8 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${active ? "bg-[#FF6A00] text-white shadow-xs" : "bg-white border border-slate-200 text-slate-700 hover:bg-[#FFF0E6] hover:text-[#FF6A00]"}`,
									children: tab.label
								}, tab.id);
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative sm:w-72",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								placeholder: "Buscar por código, nome de quem usou...",
								value: search,
								onChange: (e) => setSearch(e.target.value),
								className: "w-full h-9 pl-8 pr-3 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:border-[#FF6A00]"
							})]
						})]
					}),
					filteredList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-10 text-center space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-11 h-11 rounded-xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center mx-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticket, { className: "w-5 h-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold text-slate-800",
								children: specialCoupons.length === 0 ? "Nenhum cupom especial emitido ainda" : "Nenhum cupom encontrado com esse filtro"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 max-w-md mx-auto",
								children: specialCoupons.length === 0 ? "Use o formulário acima para emitir seu primeiro cupom de uso único. Assim que um cliente resgatar, o nome dele aparecerá automaticamente aqui." : "Tente limpar a busca ou selecionar outro filtro de status."
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-slate-100",
						children: filteredList.map((item) => {
							const { cupom } = item;
							const isCopied = copiedId === cupom.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 hover:bg-slate-50/70 transition-colors",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5 min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono-num font-extrabold text-base tracking-wide text-[#FF6A00]",
														children: cupom.codigo
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => void handleCopyCode(cupom),
														className: "h-6 px-2 rounded-md border border-slate-200 bg-white hover:bg-[#FFF0E6] hover:border-[#FFD6BA] text-[11px] font-bold text-slate-600 hover:text-[#FF6A00] inline-flex items-center gap-1 cursor-pointer transition-colors",
														title: "Copiar código",
														children: isCopied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-emerald-700",
															children: "Copiado"
														})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copiar" })] })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-2 py-0.5 rounded-md bg-slate-900 text-white text-[11px] font-extrabold font-mono-num",
														children: item.discountLabel
													}),
													item.status === "USED" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 border border-indigo-200 text-[11px] font-extrabold",
														children: "UTILIZADO (1/1)"
													}),
													item.status === "AVAILABLE" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-extrabold",
														children: "DISPONÍVEL (0/1)"
													}),
													item.status === "EXPIRED" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-extrabold",
														children: "EXPIRADO"
													}),
													item.status === "PAUSED" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-2 py-0.5 rounded-md bg-red-100 text-red-700 border border-red-200 text-[11px] font-extrabold",
														children: "PAUSADO"
													})
												]
											}),
											cupom.descricao && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-slate-700",
												children: cupom.descricao
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.scopeLabel }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-num",
														children: ["Mín: ", formatBRL(cupom.minSubtotal)]
													}),
													cupom.validadeAte && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-num",
														children: [
															"Validade:",
															" ",
															new Date(/^\d{4}-\d{2}-\d{2}$/.test(cupom.validadeAte) ? `${cupom.validadeAte}T12:00:00` : cupom.validadeAte).toLocaleDateString("pt-BR")
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-num",
														children: [
															"Criado em:",
															" ",
															new Date(cupom.createdAt).toLocaleDateString("pt-BR")
														]
													})
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "lg:w-80 shrink-0",
										children: item.used ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl bg-indigo-50/80 border border-indigo-200 px-3.5 py-2.5 space-y-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-indigo-700",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Utilizado por" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-extrabold text-slate-900 truncate",
													children: item.usedByName || "Cliente identificado no pedido"
												}),
												item.usedByEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-slate-600 truncate",
													children: item.usedByEmail
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-x-3 gap-y-0.5 pt-0.5 text-[11px] text-indigo-900/80 font-mono-num",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "w-3 h-3 shrink-0" }), formatDateTimePtBr(item.usedAt)]
													}), item.usedPedidoId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 font-bold",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "w-3 h-3 shrink-0" }),
															"Pedido #",
															item.usedPedidoId
														]
													})]
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl bg-slate-50 border border-dashed border-slate-300 px-3.5 py-2.5 flex items-center gap-2 text-xs text-slate-600",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-slate-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-bold text-slate-700",
												children: "Aguardando utilização"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-slate-500",
												children: "O nome do cliente aparecerá aqui assim que usar."
											})] })]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [item.used ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "h-8 px-2.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 text-[11px] font-bold inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3" }), "Encerrado"]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: isWorking,
											onClick: () => void runAdmCall(() => apiFetch(`/api/cupons/${cupom.id}`, {
												method: "PATCH",
												body: JSON.stringify({ ativo: !cupom.ativo })
											}), cupom.ativo ? `Cupom Especial ${cupom.codigo} pausado.` : `Cupom Especial ${cupom.codigo} reativado.`),
											className: `h-8 px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-50 ${cupom.ativo ? "bg-amber-500 hover:bg-amber-600 text-white" : "bg-emerald-600 hover:bg-emerald-700 text-white"}`,
											children: cupom.ativo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-3.5 h-3.5" }), "Pausar"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "w-3.5 h-3.5" }), "Ativar"] })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isWorking,
											onClick: () => void runAdmCall(() => apiFetch(`/api/cupons/${cupom.id}`, { method: "DELETE" }), `Cupom Especial ${cupom.codigo} removido.`),
											className: "h-8 px-2.5 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors",
											title: "Excluir cupom especial",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), "Excluir"]
										})]
									})
								]
							}, cupom.id);
						})
					})
				]
			})
		]
	});
};
// src/components/adm/AdmCarouselAdsTab.tsx
function buildSlugId(prefix) {
	const clean = prefix.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 24);
	const rand = Math.random().toString(36).slice(2, 7);
	return `${clean || "ad"}-${Date.now().toString(36).slice(-4)}${rand}`;
}
function serializeItems(ads) {
	return ads.map((ad, idx) => ({
		id: ad.id,
		name: ad.name,
		subtitle: ad.subtitle,
		alt: ad.alt,
		image: ad.image,
		imageConfigKey: ad.imageConfigKey,
		fallbackGradient: ad.fallbackGradient,
		objectPosition: ad.objectPosition,
		ativo: ad.ativo,
		isBuiltin: ad.isBuiltin,
		order: idx,
		createdAt: ad.createdAt
	}));
}
var AdmCarouselAdsTab = ({ data, isWorking, apiFetch, runAdmCall, onNotify }) => {
	const ads = (0, import_react.useMemo)(() => resolveCarouselAdsFromConfigs(data.configuracoes), [data.configuracoes]);
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("");
	const [subtitle, setSubtitle] = (0, import_react.useState)("");
	const [imageMode, setImageMode] = (0, import_react.useState)("UPLOAD");
	const [uploadedDataUrl, setUploadedDataUrl] = (0, import_react.useState)("");
	const [imageUrl, setImageUrl] = (0, import_react.useState)("");
	const [selectedBuiltinKey, setSelectedBuiltinKey] = (0, import_react.useState)("bebidas");
	const [ativo, setAtivo] = (0, import_react.useState)(true);
	const [compressing, setCompressing] = (0, import_react.useState)(false);
	const [confirmDeleteId, setConfirmDeleteId] = (0, import_react.useState)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const metrics = (0, import_react.useMemo)(() => {
		const total = ads.length;
		const active = ads.filter((a) => a.ativo).length;
		const paused = total - active;
		const presentIds = new Set(ads.map((a) => a.id));
		return {
			total,
			active,
			paused,
			missingBuiltins: DEFAULT_CAROUSEL_ADS.filter((d) => !presentIds.has(d.id))
		};
	}, [ads]);
	const previewImageSrc = (0, import_react.useMemo)(() => {
		if (imageMode === "UPLOAD") return uploadedDataUrl;
		if (imageMode === "URL") return imageUrl.trim();
		return BUILTIN_CAROUSEL_IMAGES[selectedBuiltinKey] ?? "";
	}, [
		imageMode,
		uploadedDataUrl,
		imageUrl,
		selectedBuiltinKey
	]);
	const resetForm = () => {
		setEditingId(null);
		setName("");
		setSubtitle("");
		setImageMode("UPLOAD");
		setUploadedDataUrl("");
		setImageUrl("");
		setSelectedBuiltinKey("bebidas");
		setAtivo(true);
		if (fileInputRef.current) fileInputRef.current.value = "";
	};
	const persistAds = async (nextAds, extraConfigItems, okMsg) => {
		const serialized = serializeItems(nextAds);
		const items = [...extraConfigItems, {
			chave: CAROUSEL_ADS_CONFIG_KEY,
			valor: JSON.stringify(serialized)
		}];
		if (await runAdmCall(() => apiFetch("/api/configuracoes", {
			method: "POST",
			body: JSON.stringify({ items })
		}), okMsg)) {
			saveCarouselAdsCache(toFoodCarouselSlides(nextAds));
			return true;
		}
		return false;
	};
	const handleFileChange = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setCompressing(true);
		try {
			const compressed = await compressCarouselImageFile(file);
			setUploadedDataUrl(compressed);
			setImageMode("UPLOAD");
			onNotify("ok", "Imagem preparada em alta qualidade para o carrossel.");
		} catch (err) {
			onNotify("err", err instanceof Error ? err.message : "Erro ao processar a imagem.");
		} finally {
			setCompressing(false);
		}
	};
	const handleStartEdit = (ad) => {
		setEditingId(ad.id);
		setName(ad.name);
		setSubtitle(ad.subtitle);
		setAtivo(ad.ativo);
		setConfirmDeleteId(null);
		if (ad.image.startsWith("builtin:")) {
			const key = ad.image.slice(8);
			setImageMode("GALLERY");
			setSelectedBuiltinKey(BUILTIN_CAROUSEL_IMAGES[key] ? key : "bebidas");
			setUploadedDataUrl("");
			setImageUrl("");
		} else if (ad.imageConfigKey && ad.resolvedImage) {
			setImageMode("UPLOAD");
			setUploadedDataUrl(ad.resolvedImage);
			setImageUrl("");
		} else if (ad.image.startsWith("data:")) {
			setImageMode("UPLOAD");
			setUploadedDataUrl(ad.image);
			setImageUrl("");
		} else {
			setImageMode("URL");
			setImageUrl(ad.resolvedImage || ad.image);
			setUploadedDataUrl("");
		}
		if (typeof window !== "undefined") window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const handleSubmitForm = async (e) => {
		e.preventDefault();
		const cleanName = name.trim();
		const cleanSubtitle = subtitle.trim();
		if (cleanName.length < 2) {
			onNotify("err", "Informe o título da publicidade (mínimo 2 caracteres).");
			return;
		}
		let imageValue = "";
		let imageConfigKey = void 0;
		let resolvedImage = "";
		const extraItems = [];
		const existingAd = editingId ? ads.find((a) => a.id === editingId) ?? null : null;
		const targetId = existingAd ? existingAd.id : buildSlugId(cleanName);
		if (imageMode === "UPLOAD") {
			if (!uploadedDataUrl) {
				onNotify("err", "Envie uma foto ou escolha outro modo de imagem.");
				return;
			}
			const key = existingAd?.imageConfigKey || `carrossel_img_${targetId}`;
			imageConfigKey = key;
			imageValue = "";
			resolvedImage = uploadedDataUrl;
			extraItems.push({
				chave: key,
				valor: uploadedDataUrl
			});
		} else if (imageMode === "URL") {
			const cleanUrl = imageUrl.trim();
			if (!cleanUrl || !/^https?:\/\/|^\//i.test(cleanUrl)) {
				onNotify("err", "Informe um link de imagem válido começando com https://.");
				return;
			}
			imageValue = cleanUrl;
			resolvedImage = cleanUrl;
			if (existingAd?.imageConfigKey) extraItems.push({
				chave: existingAd.imageConfigKey,
				valor: ""
			});
		} else {
			const builtinSrc = BUILTIN_CAROUSEL_IMAGES[selectedBuiltinKey];
			if (!builtinSrc) {
				onNotify("err", "Selecione uma arte oficial da galeria.");
				return;
			}
			imageValue = `builtin:${selectedBuiltinKey}`;
			resolvedImage = builtinSrc;
			if (existingAd?.imageConfigKey) extraItems.push({
				chave: existingAd.imageConfigKey,
				valor: ""
			});
		}
		const nextItem = {
			id: targetId,
			name: cleanName,
			subtitle: cleanSubtitle,
			alt: `Publicidade ${cleanName} no BTMFood`,
			image: imageValue,
			imageConfigKey,
			fallbackGradient: existingAd?.fallbackGradient || "from-[#2a1508] via-[#5c260a] to-[#120b07]",
			objectPosition: existingAd?.objectPosition,
			ativo,
			isBuiltin: existingAd?.isBuiltin ?? false,
			order: existingAd ? existingAd.order : ads.length,
			createdAt: existingAd?.createdAt || (/* @__PURE__ */ new Date()).toISOString(),
			resolvedImage,
			resolvedAlt: `Publicidade ${cleanName} no BTMFood`,
			resolvedGradient: existingAd?.resolvedGradient || "from-[#2a1508] via-[#5c260a] to-[#120b07]"
		};
		const nextList = existingAd ? ads.map((a) => a.id === existingAd.id ? nextItem : a) : [...ads, nextItem];
		if (await persistAds(nextList, extraItems, existingAd ? `Publicidade "${cleanName}" atualizada no carrossel!` : `Publicidade "${cleanName}" adicionada ao carrossel do cliente!`)) resetForm();
	};
	const handleToggleActive = async (ad) => {
		const nextAtivo = !ad.ativo;
		const nextList = ads.map((a) => a.id === ad.id ? {
			...a,
			ativo: nextAtivo
		} : a);
		await persistAds(nextList, [], nextAtivo ? `Publicidade "${ad.name}" ativada no carrossel!` : `Publicidade "${ad.name}" ocultada do carrossel.`);
	};
	const handleMove = async (index, direction) => {
		const targetIdx = index + direction;
		if (targetIdx < 0 || targetIdx >= ads.length) return;
		const nextList = [...ads];
		const [moved] = nextList.splice(index, 1);
		nextList.splice(targetIdx, 0, moved);
		await persistAds(nextList, [], `Ordem de "${moved.name}" atualizada no carrossel.`);
	};
	const handleDelete = async (ad) => {
		const nextList = ads.filter((a) => a.id !== ad.id);
		const extraItems = ad.imageConfigKey ? [{
			chave: ad.imageConfigKey,
			valor: ""
		}] : [];
		if (await persistAds(nextList, extraItems, `Publicidade "${ad.name}" removida do carrossel.`)) {
			setConfirmDeleteId(null);
			if (editingId === ad.id) resetForm();
		}
	};
	const handleRestoreMissingDefaults = async () => {
		if (metrics.missingBuiltins.length === 0) return;
		const restored = metrics.missingBuiltins.map((def, idx) => {
			const key = def.image.startsWith("builtin:") ? def.image.slice(8) : def.id;
			return {
				...def,
				ativo: true,
				order: ads.length + idx,
				resolvedImage: BUILTIN_CAROUSEL_IMAGES[key] ?? "",
				resolvedAlt: def.alt || `Publicidade ${def.name} no BTMFood`,
				resolvedGradient: def.fallbackGradient || "from-[#2a1508] via-[#5c260a] to-[#120b07]"
			};
		});
		await persistAds([...ads, ...restored], [], `${restored.length} publicidade(s) padrão restaurada(s) no carrossel!`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 rounded-xl bg-[#FF6A00] text-white flex items-center justify-center shadow-xs shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Images, { className: "w-5 h-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-lg font-extrabold text-slate-900 leading-tight",
						children: "Carrossel de Publicidade (App Cliente)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-600",
						children: "Adicione novas artes, edite textos, oculte ou remova qualquer publicidade exibida no carrossel do cliente."
					})] })]
				}), metrics.missingBuiltins.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: isWorking,
					onClick: () => void handleRestoreMissingDefaults(),
					className: "h-9 px-3.5 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE2CC] border border-[#FFD6BA] text-[#CC5500] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }),
						"Restaurar ",
						metrics.missingBuiltins.length,
						" padrão(ões) removido(s)"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-wide text-slate-500",
								children: "Total no Carrossel"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-2xl font-extrabold font-mono-num text-slate-900",
								children: metrics.total
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-500 mt-0.5",
								children: "Publicidades cadastradas"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-emerald-200 rounded-xl p-3.5 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-wide text-emerald-700",
								children: "No Ar Agora"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-2xl font-extrabold font-mono-num text-emerald-700",
								children: metrics.active
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-emerald-700/80 mt-0.5",
								children: "Visíveis no App Cliente"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-wide text-slate-500",
								children: "Ocultas / Pausadas"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-2xl font-extrabold font-mono-num text-slate-700",
								children: metrics.paused
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-500 mt-0.5",
								children: "Fora de exibição"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: (e) => void handleSubmitForm(e),
				className: "bg-white border border-[#FFD6BA] rounded-xl overflow-hidden shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 bg-[#FFF6EE] border-b border-[#FFD6BA] flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [editingId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-4 h-4 text-[#FF6A00]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-extrabold text-slate-900",
							children: editingId ? "Editar Publicidade do Carrossel" : "Colocar Nova Publicidade no Carrossel"
						})]
					}), editingId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: resetForm,
						className: "h-7 px-2.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" }), "Cancelar edição"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-7 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-12 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-8",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-slate-700 mb-1",
										children: "Título da Publicidade *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										maxLength: 60,
										placeholder: "Ex: Bebidas, Coxinha, Churrasquinho, Promoção...",
										value: name,
										onChange: (e) => setName(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-300 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-slate-700 mb-1",
										children: "Status inicial"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: ativo ? "ATIVO" : "OCULTO",
										onChange: (e) => setAtivo(e.target.value === "ATIVO"),
										className: "w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:border-[#FF6A00]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "ATIVO",
											children: "Ativa (no ar)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "OCULTO",
											children: "Oculta (rascunho)"
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-700 mb-1",
								children: "Texto / Chamada promocional"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								maxLength: 180,
								placeholder: "Ex: Espetinhos na brasa suculentos de carne, frango e queijo coalho entregues quentinhos.",
								value: subtitle,
								onChange: (e) => setSubtitle(e.target.value),
								className: "w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 resize-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold text-slate-700",
										children: "Imagem da Publicidade *"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setImageMode("UPLOAD"),
												className: `h-8 px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${imageMode === "UPLOAD" ? "bg-[#FF6A00] text-white shadow-xs" : "bg-slate-100 text-slate-700 hover:bg-[#FFF0E6] hover:text-[#FF6A00]"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }), "Enviar foto"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setImageMode("URL"),
												className: `h-8 px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${imageMode === "URL" ? "bg-[#FF6A00] text-white shadow-xs" : "bg-slate-100 text-slate-700 hover:bg-[#FFF0E6] hover:text-[#FF6A00]"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "w-3.5 h-3.5" }), "Link (URL)"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setImageMode("GALLERY"),
												className: `h-8 px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${imageMode === "GALLERY" ? "bg-[#FF6A00] text-white shadow-xs" : "bg-slate-100 text-slate-700 hover:bg-[#FFF0E6] hover:text-[#FF6A00]"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), "Galeria BTMFood"]
											})
										]
									}),
									imageMode === "UPLOAD" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-dashed border-[#FFB885] bg-[#FFF8F3] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-slate-600",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-bold text-slate-800",
												children: uploadedDataUrl ? "Foto selecionada e pronta para publicar" : "Escolha uma imagem do celular ou computador"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-slate-500",
												children: "Formato horizontal (16:9) fica perfeito. Otimização automática."
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												ref: fileInputRef,
												type: "file",
												accept: "image/*",
												onChange: (e) => void handleFileChange(e),
												className: "hidden"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: compressing,
												onClick: () => fileInputRef.current?.click(),
												className: "h-9 px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }), compressing ? "Processando..." : uploadedDataUrl ? "Trocar foto" : "Escolher foto"]
											})]
										})]
									}),
									imageMode === "URL" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "url",
										placeholder: "https://exemplo.com/imagem-publicidade.jpg",
										value: imageUrl,
										onChange: (e) => setImageUrl(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-[#FF6A00]"
									}),
									imageMode === "GALLERY" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 sm:grid-cols-5 gap-2",
										children: DEFAULT_CAROUSEL_ADS.map((item) => {
											const key = item.image.replace("builtin:", "");
											const src = BUILTIN_CAROUSEL_IMAGES[key];
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setSelectedBuiltinKey(key);
													if (!name.trim()) setName(item.name);
													if (!subtitle.trim()) setSubtitle(item.subtitle);
												},
												className: `relative aspect-video rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${selectedBuiltinKey === key ? "border-[#FF6A00] ring-2 ring-[#FF6A00]/30" : "border-slate-200 hover:border-[#FFB885]"}`,
												title: item.name,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src,
													alt: item.name,
													referrerPolicy: "no-referrer",
													className: "w-full h-full object-cover"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-1.5 py-1",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block text-[9px] font-bold text-white truncate",
														children: item.name
													})
												})]
											}, key);
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-500 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }), "Salva direto no Firestore e atualiza o carrossel do App Cliente."]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isWorking || compressing,
									className: "h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-xs cursor-pointer transition-colors",
									children: editingId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), "Salvar Alterações"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Adicionar ao Carrossel"] })
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-5 flex flex-col",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-slate-700 mb-1.5",
							children: "Pré-visualização no App Cliente"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full aspect-video rounded-2xl overflow-hidden bg-neutral-950 border border-slate-200 shadow-sm flex flex-col justify-end",
							children: [
								previewImageSrc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: previewImageSrc,
									alt: name || "Prévia da publicidade",
									referrerPolicy: "no-referrer",
									className: "absolute inset-0 w-full h-full object-cover"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-0 flex flex-col items-center justify-center text-white/40 gap-2 bg-gradient-to-br from-[#2a1508] via-[#5c260a] to-[#120b07]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-8 h-8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-semibold",
										children: "Selecione ou envie uma imagem"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative z-10 p-4 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] font-semibold text-white/80",
											children: "BTM Food · Sabores da sua região na sua mesa"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-lg font-extrabold text-white leading-tight truncate",
											children: name.trim() || "Título da Publicidade"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-white/85 line-clamp-2 leading-snug",
											children: subtitle.trim() || "A chamada da sua publicidade aparecerá aqui sobre a foto."
										})
									]
								})
							]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border border-[#FFD6BA] rounded-xl overflow-hidden shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 bg-[#FF6A00] text-white flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "text-xs font-extrabold uppercase tracking-wide flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Images, { className: "w-4 h-4" }),
							"Publicidades no Carrossel (",
							ads.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-semibold text-white/90",
						children: "Use as setas para ordenar ou clique em Tirar/Excluir"
					})]
				}), ads.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-10 text-center space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center mx-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Images, { className: "w-6 h-6" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-extrabold text-slate-800",
							children: "Nenhuma publicidade no carrossel"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 max-w-md mx-auto",
							children: "O carrossel está vazio no App Cliente. Adicione uma nova publicidade acima ou restaure as artes oficiais."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: isWorking,
							onClick: () => void handleRestoreMissingDefaults(),
							className: "h-9 px-4 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), "Restaurar Publicidades Padrão"]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-slate-100",
					children: ads.map((ad, idx) => {
						const isConfirmingDelete = confirmDeleteId === ad.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center gap-3.5 transition-colors ${ad.ativo ? "hover:bg-slate-50/70" : "bg-slate-50/80 opacity-85"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative w-full md:w-44 aspect-video rounded-xl overflow-hidden bg-neutral-900 border border-slate-200 shrink-0",
									children: [ad.resolvedImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: ad.resolvedImage,
										alt: ad.resolvedAlt,
										referrerPolicy: "no-referrer",
										className: `w-full h-full object-cover ${ad.ativo ? "" : "grayscale-[45%]"}`
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-full h-full flex items-center justify-center text-white/40",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-6 h-6" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 text-white text-[10px] font-mono-num font-extrabold",
										children: ["#", idx + 1]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-0 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "text-sm font-extrabold text-slate-900 truncate",
												children: ad.name
											}),
											ad.ativo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold",
												children: "NO AR"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 border border-slate-300 text-[10px] font-extrabold",
												children: "OCULTA"
											}),
											ad.isBuiltin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-md bg-[#FFF0E6] text-[#CC5500] border border-[#FFD6BA] text-[10px] font-bold",
												children: "Oficial"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-bold",
												children: "Personalizada"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-600 line-clamp-2 leading-relaxed",
										children: ad.subtitle || "Sem subtítulo"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5 shrink-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "inline-flex items-center rounded-lg border border-slate-200 bg-white overflow-hidden",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isWorking || idx === 0,
												onClick: () => void handleMove(idx, -1),
												className: "h-8 w-8 flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer",
												title: "Subir posição",
												"aria-label": `Subir ${ad.name}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "w-3.5 h-3.5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isWorking || idx === ads.length - 1,
												onClick: () => void handleMove(idx, 1),
												className: "h-8 w-8 flex items-center justify-center text-slate-600 hover:bg-slate-100 border-l border-slate-200 disabled:opacity-30 cursor-pointer",
												title: "Descer posição",
												"aria-label": `Descer ${ad.name}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "w-3.5 h-3.5" })
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: isWorking,
											onClick: () => void handleToggleActive(ad),
											className: `h-8 px-2.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-50 ${ad.ativo ? "bg-amber-500 hover:bg-amber-600 text-white" : "bg-emerald-600 hover:bg-emerald-700 text-white"}`,
											title: ad.ativo ? "Ocultar do carrossel do cliente" : "Colocar no ar no carrossel do cliente",
											children: ad.ativo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }), "Ocultar"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), "Ativar"] })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isWorking,
											onClick: () => handleStartEdit(ad),
											className: "h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-[#FFF0E6] border border-slate-200 hover:border-[#FFD6BA] text-slate-700 hover:text-[#FF6A00] text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors",
											title: "Editar título, texto ou imagem",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3.5 h-3.5" }), "Editar"]
										}),
										isConfirmingDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isWorking,
												onClick: () => void handleDelete(ad),
												className: "h-8 px-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
												children: "Confirmar"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setConfirmDeleteId(null),
												className: "h-8 px-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold cursor-pointer",
												children: "Não"
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isWorking,
											onClick: () => setConfirmDeleteId(ad.id),
											className: "h-8 px-2.5 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors",
											title: "Tirar e excluir do carrossel",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), "Tirar"]
										})
									]
								})
							]
						}, ad.id);
					})
				})]
			})
		]
	});
};
// src/components/AdmEditableTermsSection.tsx
var AdmEditableTermsSection = ({ configuracoes, apiFetch, onRefresh, onNotify }) => {
	const [selectedTab, setSelectedTab] = (0, import_react.useState)("LOJA");
	const [lojaText, setLojaText] = (0, import_react.useState)("");
	const [entregadorText, setEntregadorText] = (0, import_react.useState)("");
	const [clienteText, setClienteText] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const savedLoja = configuracoes.find((c) => c.chave === "termo_escrito_loja")?.valor ?? "";
	const savedEntregador = configuracoes.find((c) => c.chave === "termo_escrito_entregador")?.valor ?? "";
	const savedCliente = configuracoes.find((c) => c.chave === "termo_digital_cliente")?.valor ?? "";
	(0, import_react.useEffect)(() => {
		setLojaText(formatTermsClausesForEditor(savedLoja, BTMFOOD_TERMO_LOJA));
	}, [savedLoja]);
	(0, import_react.useEffect)(() => {
		setEntregadorText(formatTermsClausesForEditor(savedEntregador, BTMFOOD_TERMO_ENTREGADOR));
	}, [savedEntregador]);
	(0, import_react.useEffect)(() => {
		setClienteText(formatTermsClausesForEditor(savedCliente, BTMFOOD_TERMO_CLIENTE));
	}, [savedCliente]);
	const currentValue = selectedTab === "LOJA" ? lojaText : selectedTab === "ENTREGADOR" ? entregadorText : clienteText;
	const setCurrentValue = (val) => {
		if (selectedTab === "LOJA") setLojaText(val);
		else if (selectedTab === "ENTREGADOR") setEntregadorText(val);
		else setClienteText(val);
	};
	const handleResetDefault = () => {
		if (selectedTab === "LOJA") setLojaText(BTMFOOD_TERMO_LOJA.join("\n"));
		else if (selectedTab === "ENTREGADOR") setEntregadorText(BTMFOOD_TERMO_ENTREGADOR.join("\n"));
		else setClienteText(BTMFOOD_TERMO_CLIENTE.join("\n"));
		onNotify("ok", "Texto padrão restaurado no editor. Clique em \"Salvar Termos\" para aplicar.");
	};
	const handleSave = async (e) => {
		e.preventDefault();
		if (!lojaText.trim() || !entregadorText.trim() || !clienteText.trim()) {
			onNotify("err", "Os termos da Loja, Entregador e Cliente não podem ficar vazios.");
			return;
		}
		setSaving(true);
		try {
			await apiFetch("/api/configuracoes", {
				method: "POST",
				body: JSON.stringify({ items: [
					{
						chave: TERMS_CONFIG_KEY_LOJA,
						valor: lojaText.trim()
					},
					{
						chave: TERMS_CONFIG_KEY_ENTREGADOR,
						valor: entregadorText.trim()
					},
					{
						chave: TERMS_CONFIG_KEY_CLIENTE,
						valor: clienteText.trim()
					}
				] })
			});
			await onRefresh();
			onNotify("ok", "Termos atualizados com sucesso! Os novos PDFs e cadastros já usam esse texto.");
		} catch (err) {
			onNotify("err", err instanceof Error ? err.message : "Erro ao salvar os termos.");
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: handleSave,
		className: "bg-white border border-[#FFD6BA] rounded-xl p-5 space-y-4 shadow-xs",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 border-b border-orange-100 pb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 rounded-lg bg-[#FFF4EC] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-extrabold text-slate-900",
						children: "Termos do App (Editáveis pelo ADM)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-slate-500",
						children: "Edite os termos escritos (PDF de Loja e Entregador) e o termo digital do Cliente. Cada linha vira uma cláusula numerada."
					})] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSelectedTab("LOJA"),
						className: `h-10 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 border transition-colors ${selectedTab === "LOJA" ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF8F3] text-slate-700 border-[#FFD6BA] hover:bg-orange-50"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3.5 h-3.5" }), "Termo da Loja (PDF)"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSelectedTab("ENTREGADOR"),
						className: `h-10 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 border transition-colors ${selectedTab === "ENTREGADOR" ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF8F3] text-slate-700 border-[#FFD6BA] hover:bg-orange-50"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-3.5 h-3.5" }), "Termo do Entregador (PDF)"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSelectedTab("CLIENTE"),
						className: `h-10 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 border transition-colors ${selectedTab === "CLIENTE" ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF8F3] text-slate-700 border-[#FFD6BA] hover:bg-orange-50"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5" }), "Termo Digital do Cliente"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "text-xs font-extrabold text-slate-800",
						children: selectedTab === "LOJA" ? "Cláusulas do Termo Escrito da Loja (baixado em PDF para assinatura)" : selectedTab === "ENTREGADOR" ? "Cláusulas do Termo Escrito do Entregador (baixado em PDF para assinatura)" : "Cláusulas do Termo Digital do Cliente (caixinhas no cadastro do cliente)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] font-bold text-slate-500",
						children: [currentValue.length, " / 20.000 caracteres"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					rows: 10,
					maxLength: 2e4,
					value: currentValue,
					onChange: (e) => setCurrentValue(e.target.value),
					placeholder: "Escreva uma cláusula por linha...",
					className: "w-full p-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3]/60 text-xs leading-relaxed text-slate-900 focus:outline-none focus:border-[#FF6A00] resize-y"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 pt-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleResetDefault,
						className: "h-9 px-3 rounded-lg border border-orange-200 bg-white hover:bg-orange-50 text-slate-700 text-xs font-bold inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5 text-[#FF6A00]" }), "Restaurar padrão"]
					}), (selectedTab === "LOJA" || selectedTab === "ENTREGADOR") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => downloadTermsPdf({
							type: selectedTab,
							customTermsText: currentValue
						}),
						className: "h-9 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF4EC] hover:bg-[#FFE6D4] text-[#C24A00] text-xs font-extrabold inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Baixar prévia em PDF"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					disabled: saving,
					className: "h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-4 h-4" }), saving ? "Salvando..." : "Salvar Termos"]
				})]
			})
		]
	});
};
// src/components/AdmLiveMap.tsx
var BRAZIL_NEUTRAL_CENTER = {
	lat: -14.235,
	lng: -51.9253
};
var BRAZIL_NEUTRAL_ZOOM = 4;
function formatSyncAge(updatedAtMs, nowMs) {
	return formatGpsElapsed(updatedAtMs, nowMs) ?? "agora mesmo";
}
/**
* Desenha anéis concêntricos estilo radar ao redor de cada loja mapeada
* mostrando a distância de cobertura com preenchimento ultraleve e não-bloqueante,
* preservando totalmente a visibilidade das ruas e dos marcadores do mapa.
*/
var StoreRadarOverlay = ({ stores, focusedStoreId, coverageKm, visible }) => {
	const map = useMap();
	const mapsLib = useMapsLibrary("maps");
	(0, import_react.useEffect)(() => {
		if (!map || !mapsLib || !visible || stores.length === 0) return;
		const overlays = [];
		for (const loja of stores) {
			const storeCoverageKm = getEffectiveLojaCoverageKm(loja, void 0, coverageKm);
			const hasCustomRadius = normalizeOptionalCoverageKm(loja.coberturaEntregaKm) !== null || normalizeOptionalCoverageKm(loja.raioEntregadorKm) !== null;
			const outerRadiusMeters = storeCoverageKm * 1e3;
			const midRadiusMeters = Math.round(outerRadiusMeters * .66);
			const innerRadiusMeters = Math.round(outerRadiusMeters * .33);
			const isFocused = focusedStoreId === loja.id;
			const isDimmed = focusedStoreId !== null && !isFocused;
			const center = {
				lat: loja.lat,
				lng: loja.lng
			};
			const baseColor = !loja.ativa ? "#64748B" : hasCustomRadius ? "#EA580C" : "#FF6A00";
			overlays.push(new mapsLib.Circle({
				map,
				center,
				radius: outerRadiusMeters,
				strokeColor: baseColor,
				strokeOpacity: isFocused ? .72 : isDimmed ? .14 : .42,
				strokeWeight: isFocused ? 2 : hasCustomRadius ? 1.5 : 1.2,
				fillColor: baseColor,
				fillOpacity: isFocused ? .05 : isDimmed ? .01 : .03,
				clickable: false,
				zIndex: isFocused ? 5 : 2
			}));
			overlays.push(new mapsLib.Circle({
				map,
				center,
				radius: midRadiusMeters,
				strokeColor: baseColor,
				strokeOpacity: isFocused ? .36 : isDimmed ? .08 : .2,
				strokeWeight: 1,
				fillOpacity: 0,
				clickable: false,
				zIndex: isFocused ? 4 : 1
			}));
			overlays.push(new mapsLib.Circle({
				map,
				center,
				radius: innerRadiusMeters,
				strokeColor: baseColor,
				strokeOpacity: isFocused ? .28 : isDimmed ? .06 : .14,
				strokeWeight: 1,
				fillOpacity: 0,
				clickable: false,
				zIndex: isFocused ? 4 : 1
			}));
		}
		return () => {
			for (const item of overlays) item.setMap(null);
		};
	}, [
		map,
		mapsLib,
		stores,
		focusedStoreId,
		coverageKm,
		visible
	]);
	return null;
};
var StorePin = ({ loja, isSelected, showRadar, coverageKm, dispatchKm, hasCustomCoverage, onSelect }) => {
	const [markerRef, marker] = useAdvancedMarkerRef();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvancedMarker, {
		ref: markerRef,
		position: {
			lat: loja.lat,
			lng: loja.lng
		},
		title: `${loja.nome} · Cobertura ${coverageKm} km · Entregador ${dispatchKm} km · ${loja.cidade || loja.endereco}`,
		onClick: () => onSelect(loja, marker),
		zIndex: isSelected ? 40 : 25,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center -translate-y-1/2 cursor-pointer select-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `px-2 py-0.5 rounded-md text-[10px] font-bold shadow mb-1 whitespace-nowrap flex items-center gap-1 border ${isSelected ? "bg-neutral-900 text-white border-white" : "bg-[#FF6A00] text-white border-white/85"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-1.5 h-1.5 rounded-full ${loja.ativa ? "bg-emerald-300" : "bg-neutral-300"}` }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: loja.nome }),
					showRadar && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[9px] font-mono-num px-1 py-0.2 rounded bg-black/20 text-white/95",
						children: [
							coverageKm,
							" km",
							hasCustomCoverage ? " ★" : ""
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex items-center justify-center",
				children: [showRadar && loja.ativa && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute w-11 h-11 rounded-full border border-[#FF6A00]/45 bg-[#FF6A00]/10 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `relative w-7 h-7 rounded-xl border-2 border-white shadow-md flex items-center justify-center text-white ${loja.ativa ? "bg-[#FF6A00]" : "bg-neutral-600"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3.5 h-3.5" })
				})]
			})]
		})
	});
};
var CourierPin = ({ entry, isSelected, onSelect }) => {
	const [markerRef, marker] = useAdvancedMarkerRef();
	const { entregador, distKm } = entry;
	const isInRoute = entregador.status === "EM_ROTA";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvancedMarker, {
		ref: markerRef,
		position: {
			lat: entregador.lat,
			lng: entregador.lng
		},
		title: distKm !== null ? `${entregador.nome} · ${isInRoute ? "EM ROTA" : "ONLINE"} · ${distKm.toFixed(2)} km` : `${entregador.nome} · ${isInRoute ? "EM ROTA" : "ONLINE"}`,
		onClick: () => onSelect(entry, marker),
		zIndex: isSelected ? 45 : 30,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center -translate-y-1/2 cursor-pointer select-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `px-2.5 py-1 rounded-lg shadow-md border text-[11px] font-bold whitespace-nowrap mb-1 inline-flex items-center gap-1.5 ${isSelected ? isInRoute ? "bg-[#FF6A00] text-white border-white" : "bg-emerald-600 text-white border-white" : isInRoute ? "bg-white text-neutral-900 border-[#FF6A00]" : "bg-white text-neutral-900 border-emerald-500"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-2 h-2 rounded-full shrink-0 ${isSelected ? "bg-white" : isInRoute ? "bg-[#FF6A00]" : "bg-emerald-500"}` }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: entregador.nome }),
					distKm !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "opacity-40",
						children: "·"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: `font-mono-num ${isSelected ? "text-white" : "text-[#FF6A00]"}`,
						children: [distKm.toFixed(2), " km"]
					})] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex items-center justify-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute w-8 h-8 rounded-full animate-ping ${isInRoute ? "bg-[#FF6A00]/35" : "bg-emerald-500/35"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `relative w-4 h-4 rounded-full border-2 border-white shadow-md ${isInRoute ? "bg-[#FF6A00]" : "bg-emerald-500"}` })]
			})]
		})
	});
};
var ClientPin = ({ entry, isSelected, onSelect }) => {
	const [markerRef, marker] = useAdvancedMarkerRef();
	const firstName = entry.nome.split(/\s+/)[0] || entry.nome;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvancedMarker, {
		ref: markerRef,
		position: {
			lat: entry.lat,
			lng: entry.lng
		},
		title: `Cliente: ${entry.nome} · ${entry.endereco}`,
		onClick: () => onSelect(entry, marker),
		zIndex: isSelected ? 42 : 18,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center -translate-y-1/2 cursor-pointer select-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `px-2 py-0.5 rounded-md text-[10px] font-bold shadow mb-0.5 whitespace-nowrap flex items-center gap-1 border ${isSelected ? "bg-blue-700 text-white border-white" : "bg-white/95 text-blue-800 border-blue-400"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-1.5 h-1.5 rounded-full shrink-0 ${isSelected ? "bg-white" : "bg-blue-600"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "max-w-[96px] truncate",
					children: firstName
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `w-6 h-6 rounded-full border-2 border-white shadow-md flex items-center justify-center text-white ${isSelected ? "bg-blue-700 scale-110" : "bg-blue-600"} transition-transform`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-3 h-3" })
			})]
		})
	});
};
var MapCameraController = ({ points, focusTarget, fitTick }) => {
	const map = useMap();
	const coreLib = useMapsLibrary("core");
	const didInitialFitRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (!map || !coreLib || points.length === 0) return;
		if (didInitialFitRef.current && fitTick === 0) return;
		didInitialFitRef.current = true;
		if (points.length === 1) {
			map.panTo(points[0]);
			map.setZoom(14);
			return;
		}
		const bounds = new coreLib.LatLngBounds();
		for (const pt of points) bounds.extend(pt);
		map.fitBounds(bounds, {
			top: 64,
			right: 48,
			bottom: 48,
			left: 48
		});
		const listener = map.addListener("idle", () => {
			const z = map.getZoom();
			if (typeof z === "number" && z > 16) map.setZoom(16);
			listener.remove();
		});
	}, [
		map,
		coreLib,
		points,
		fitTick
	]);
	(0, import_react.useEffect)(() => {
		if (!map || !focusTarget) return;
		map.panTo({
			lat: focusTarget.lat,
			lng: focusTarget.lng
		});
		if (focusTarget.zoom) map.setZoom(focusTarget.zoom);
	}, [map, focusTarget]);
	return null;
};
var DEFAULT_VEHICLE_COVERAGE_KM = {
	veiculoKmBicicleta: 2,
	veiculoKmBikeEletrica: 4,
	veiculoKmMoto: 7,
	veiculoKmCarro: 9
};
var AdmLiveMap = ({ lojas, entregadores, clientes = [], coverageKm = 15, dispatchRadiusKm = 12, vehicleCoverageKm = DEFAULT_VEHICLE_COVERAGE_KM, canEditCoverage = false, onSaveCoverageKm, onSaveStoreCoverageKm, onRefresh, onSyncStoreLocations }) => {
	const [refLojaId, setRefLojaId] = (0, import_react.useState)(0);
	const [sidebarTab, setSidebarTab] = (0, import_react.useState)("LOJAS");
	const [showLojas, setShowLojas] = (0, import_react.useState)(true);
	const [showEntregadores, setShowEntregadores] = (0, import_react.useState)(true);
	const [showClientes, setShowClientes] = (0, import_react.useState)(true);
	const [showRadar, setShowRadar] = (0, import_react.useState)(true);
	const [clientSearch, setClientSearch] = (0, import_react.useState)("");
	const [driverKmDraft, setDriverKmDraft] = (0, import_react.useState)(() => String(dispatchRadiusKm));
	const [storeRadarKmDraft, setStoreRadarKmDraft] = (0, import_react.useState)(() => String(coverageKm));
	const [bikeKmDraft, setBikeKmDraft] = (0, import_react.useState)(() => String(vehicleCoverageKm.veiculoKmBicicleta));
	const [ebikeKmDraft, setEbikeKmDraft] = (0, import_react.useState)(() => String(vehicleCoverageKm.veiculoKmBikeEletrica));
	const [motoKmDraft, setMotoKmDraft] = (0, import_react.useState)(() => String(vehicleCoverageKm.veiculoKmMoto));
	const [carroKmDraft, setCarroKmDraft] = (0, import_react.useState)(() => String(vehicleCoverageKm.veiculoKmCarro));
	const [savingCoverage, setSavingCoverage] = (0, import_react.useState)(false);
	const [coverageError, setCoverageError] = (0, import_react.useState)(null);
	const [globalPinModalOpen, setGlobalPinModalOpen] = (0, import_react.useState)(false);
	const [globalPinInput, setGlobalPinInput] = (0, import_react.useState)("");
	const [globalPinError, setGlobalPinError] = (0, import_react.useState)(null);
	const [pendingGlobalCoverage, setPendingGlobalCoverage] = (0, import_react.useState)(null);
	const [editingStoreCoverageId, setEditingStoreCoverageId] = (0, import_react.useState)(null);
	const [storeUseCustomDriverKm, setStoreUseCustomDriverKm] = (0, import_react.useState)(true);
	const [storeDriverKmInput, setStoreDriverKmInput] = (0, import_react.useState)("");
	const [storeUseCustomRadarKm, setStoreUseCustomRadarKm] = (0, import_react.useState)(false);
	const [storeRadarKmInput, setStoreRadarKmInput] = (0, import_react.useState)("");
	const [storeCoveragePinInput, setStoreCoveragePinInput] = (0, import_react.useState)("");
	const [storeCoverageError, setStoreCoverageError] = (0, import_react.useState)(null);
	const [savingStoreCoverage, setSavingStoreCoverage] = (0, import_react.useState)(false);
	const [fitTick, setFitTick] = (0, import_react.useState)(0);
	const [focusTarget, setFocusTarget] = (0, import_react.useState)(null);
	const [selectedCourier, setSelectedCourier] = (0, import_react.useState)(null);
	const [selectedStore, setSelectedStore] = (0, import_react.useState)(null);
	const [selectedClient, setSelectedClient] = (0, import_react.useState)(null);
	const [firestoreDrivers, setFirestoreDrivers] = (0, import_react.useState)({});
	const [syncingGeo, setSyncingGeo] = (0, import_react.useState)(false);
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const autoSyncedOnceRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		setDriverKmDraft(String(dispatchRadiusKm));
	}, [dispatchRadiusKm]);
	(0, import_react.useEffect)(() => {
		setStoreRadarKmDraft(String(coverageKm));
	}, [coverageKm]);
	(0, import_react.useEffect)(() => {
		setBikeKmDraft(String(vehicleCoverageKm.veiculoKmBicicleta));
		setEbikeKmDraft(String(vehicleCoverageKm.veiculoKmBikeEletrica));
		setMotoKmDraft(String(vehicleCoverageKm.veiculoKmMoto));
		setCarroKmDraft(String(vehicleCoverageKm.veiculoKmCarro));
	}, [
		vehicleCoverageKm.veiculoKmBicicleta,
		vehicleCoverageKm.veiculoKmBikeEletrica,
		vehicleCoverageKm.veiculoKmMoto,
		vehicleCoverageKm.veiculoKmCarro
	]);
	const effectiveDispatchKm = (0, import_react.useMemo)(() => {
		const parsed = Number(driverKmDraft.replace(",", ".").trim());
		if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 100) return Math.round(parsed * 10) / 10;
		return dispatchRadiusKm;
	}, [driverKmDraft, dispatchRadiusKm]);
	const effectiveCoverageKm = (0, import_react.useMemo)(() => {
		const parsed = Number(storeRadarKmDraft.replace(",", ".").trim());
		if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 100) return Math.round(parsed * 10) / 10;
		return coverageKm;
	}, [storeRadarKmDraft, coverageKm]);
	const effectiveVehicleLimits = (0, import_react.useMemo)(() => ({
		veiculoKmBicicleta: normalizeVehicleCoverageKm(bikeKmDraft) ?? vehicleCoverageKm.veiculoKmBicicleta,
		veiculoKmBikeEletrica: normalizeVehicleCoverageKm(ebikeKmDraft) ?? vehicleCoverageKm.veiculoKmBikeEletrica,
		veiculoKmMoto: normalizeVehicleCoverageKm(motoKmDraft) ?? vehicleCoverageKm.veiculoKmMoto,
		veiculoKmCarro: normalizeVehicleCoverageKm(carroKmDraft) ?? vehicleCoverageKm.veiculoKmCarro
	}), [
		bikeKmDraft,
		ebikeKmDraft,
		motoKmDraft,
		carroKmDraft,
		vehicleCoverageKm.veiculoKmBicicleta,
		vehicleCoverageKm.veiculoKmBikeEletrica,
		vehicleCoverageKm.veiculoKmMoto,
		vehicleCoverageKm.veiculoKmCarro
	]);
	const highestVehicleKm = Math.max(effectiveVehicleLimits.veiculoKmBicicleta, effectiveVehicleLimits.veiculoKmBikeEletrica, effectiveVehicleLimits.veiculoKmMoto, effectiveVehicleLimits.veiculoKmCarro);
	const coverageDirty = Math.abs(effectiveDispatchKm - dispatchRadiusKm) > .01 || Math.abs(effectiveCoverageKm - coverageKm) > .01 || Math.abs(effectiveVehicleLimits.veiculoKmBicicleta - vehicleCoverageKm.veiculoKmBicicleta) > .01 || Math.abs(effectiveVehicleLimits.veiculoKmBikeEletrica - vehicleCoverageKm.veiculoKmBikeEletrica) > .01 || Math.abs(effectiveVehicleLimits.veiculoKmMoto - vehicleCoverageKm.veiculoKmMoto) > .01 || Math.abs(effectiveVehicleLimits.veiculoKmCarro - vehicleCoverageKm.veiculoKmCarro) > .01;
	const handleSaveCoverageForm = (e) => {
		e.preventDefault();
		if (!onSaveCoverageKm || savingCoverage) return;
		const entKm = Number(driverKmDraft.replace(",", ".").trim());
		const cobKm = Number(storeRadarKmDraft.replace(",", ".").trim());
		const bikeKm = normalizeVehicleCoverageKm(bikeKmDraft);
		const ebikeKm = normalizeVehicleCoverageKm(ebikeKmDraft);
		const motoKm = normalizeVehicleCoverageKm(motoKmDraft);
		const carroKm = normalizeVehicleCoverageKm(carroKmDraft);
		if (!Number.isFinite(entKm) || entKm < 1 || entKm > 100) {
			setCoverageError("Informe um teto geral do entregador válido entre 1 e 100 km.");
			return;
		}
		if (!Number.isFinite(cobKm) || cobKm < 1 || cobKm > 100) {
			setCoverageError("Informe uma distância de radar válida entre 1 e 100 km.");
			return;
		}
		if (bikeKm === null || ebikeKm === null || motoKm === null || carroKm === null) {
			setCoverageError("Informe um alcance válido entre 0,5 e 100 km para cada veículo (Bicicleta, Bike elétrica, Moto e Carro).");
			return;
		}
		setCoverageError(null);
		setPendingGlobalCoverage({
			raioEntregadorKm: Math.round(entKm * 10) / 10,
			coberturaEntregaKm: Math.round(cobKm * 10) / 10,
			veiculoKmBicicleta: bikeKm,
			veiculoKmBikeEletrica: ebikeKm,
			veiculoKmMoto: motoKm,
			veiculoKmCarro: carroKm
		});
		setGlobalPinInput("");
		setGlobalPinError(null);
		setGlobalPinModalOpen(true);
	};
	const handleConfirmGlobalCoverageWithPin = async (e) => {
		e.preventDefault();
		if (!onSaveCoverageKm || !pendingGlobalCoverage || savingCoverage) return;
		const cleanPin = globalPinInput.replace(/\D/g, "").trim();
		if (!/^\d{4}$/.test(cleanPin)) {
			setGlobalPinError("Informe o PIN ADM de 4 dígitos numéricos para salvar.");
			return;
		}
		setGlobalPinError(null);
		setSavingCoverage(true);
		try {
			await onSaveCoverageKm({
				...pendingGlobalCoverage,
				pin: cleanPin
			});
			setGlobalPinModalOpen(false);
			setGlobalPinInput("");
			setPendingGlobalCoverage(null);
		} catch (err) {
			setGlobalPinError(err instanceof Error ? err.message : "PIN ADM incorreto ou falha ao salvar cobertura.");
		} finally {
			setSavingCoverage(false);
		}
	};
	const openStoreCoverageModal = (0, import_react.useCallback)((loja) => {
		const customDriver = normalizeOptionalCoverageKm(loja.raioEntregadorKm);
		const customRadar = normalizeOptionalCoverageKm(loja.coberturaEntregaKm);
		setEditingStoreCoverageId(loja.id);
		setStoreUseCustomDriverKm(true);
		setStoreDriverKmInput(String(customDriver ?? dispatchRadiusKm));
		setStoreUseCustomRadarKm(customRadar !== null);
		setStoreRadarKmInput(String(customRadar ?? coverageKm));
		setStoreCoveragePinInput("");
		setStoreCoverageError(null);
	}, [dispatchRadiusKm, coverageKm]);
	const editingStoreCoverageLoja = (0, import_react.useMemo)(() => editingStoreCoverageId !== null ? lojas.find((l) => l.id === editingStoreCoverageId) ?? null : null, [editingStoreCoverageId, lojas]);
	const handleSaveStoreCoverageWithPin = async (e) => {
		e.preventDefault();
		if (!onSaveStoreCoverageKm || !editingStoreCoverageLoja || savingStoreCoverage) return;
		let nextDriverKm = null;
		if (storeUseCustomDriverKm) {
			const parsed = normalizeOptionalCoverageKm(storeDriverKmInput);
			if (parsed === null) {
				setStoreCoverageError("Informe uma cobertura do entregador válida entre 1 e 100 km.");
				return;
			}
			nextDriverKm = parsed;
		}
		let nextRadarKm = null;
		if (storeUseCustomRadarKm) {
			const parsed = normalizeOptionalCoverageKm(storeRadarKmInput);
			if (parsed === null) {
				setStoreCoverageError("Informe um raio de cobertura da loja válido entre 1 e 100 km.");
				return;
			}
			nextRadarKm = parsed;
		}
		const cleanPin = storeCoveragePinInput.replace(/\D/g, "").trim();
		if (!/^\d{4}$/.test(cleanPin)) {
			setStoreCoverageError("Informe o PIN ADM de 4 dígitos para confirmar e salvar.");
			return;
		}
		setStoreCoverageError(null);
		setSavingStoreCoverage(true);
		try {
			await onSaveStoreCoverageKm({
				lojaId: editingStoreCoverageLoja.id,
				lojaNome: editingStoreCoverageLoja.nome,
				raioEntregadorKm: nextDriverKm,
				coberturaEntregaKm: nextRadarKm,
				pin: cleanPin
			});
			setEditingStoreCoverageId(null);
			setStoreCoveragePinInput("");
		} catch (err) {
			setStoreCoverageError(err instanceof Error ? err.message : "PIN ADM incorreto ou falha ao salvar cobertura da loja.");
		} finally {
			setSavingStoreCoverage(false);
		}
	};
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setNowMs(Date.now()), 5e3);
		return () => window.clearInterval(id);
	}, []);
	(0, import_react.useEffect)(() => {
		return subscribeOnlineDriversFirestore((byId) => {
			setFirestoreDrivers(byId);
		});
	}, []);
	(0, import_react.useEffect)(() => {
		if (!onRefresh) return;
		const id = window.setInterval(() => {
			if (document.visibilityState === "visible") onRefresh().catch(() => {});
		}, 1e4);
		return () => window.clearInterval(id);
	}, [onRefresh]);
	const { realLojas, pendingGeoLojas } = (0, import_react.useMemo)(() => {
		const valid = [];
		const pending = [];
		for (const loja of lojas) if (isLegacyStorePlaceholderCoords({
			lat: loja.lat,
			lng: loja.lng,
			cidade: loja.cidade,
			endereco: loja.endereco
		})) pending.push(loja);
		else valid.push(loja);
		return {
			realLojas: valid,
			pendingGeoLojas: pending
		};
	}, [lojas]);
	const handleSyncNow = (0, import_react.useCallback)(async () => {
		if (syncingGeo) return;
		setSyncingGeo(true);
		try {
			if (onSyncStoreLocations) await onSyncStoreLocations();
			if (onRefresh) await onRefresh();
			setFitTick((t) => t + 1);
		} finally {
			setSyncingGeo(false);
		}
	}, [
		syncingGeo,
		onSyncStoreLocations,
		onRefresh
	]);
	(0, import_react.useEffect)(() => {
		if (autoSyncedOnceRef.current || pendingGeoLojas.length === 0 || !onSyncStoreLocations) return;
		autoSyncedOnceRef.current = true;
		(async () => {
			setSyncingGeo(true);
			try {
				const res = await onSyncStoreLocations();
				if (res && res.syncedCount > 0 && onRefresh) {
					await onRefresh();
					setFitTick((t) => t + 1);
				}
			} finally {
				setSyncingGeo(false);
			}
		})();
	}, [
		pendingGeoLojas.length,
		onSyncStoreLocations,
		onRefresh
	]);
	const activeLoja = (0, import_react.useMemo)(() => {
		if (refLojaId === 0) return null;
		return realLojas.find((l) => l.id === refLojaId) ?? null;
	}, [realLojas, refLojaId]);
	const realOnlineDrivers = (0, import_react.useMemo)(() => {
		const list = [];
		for (const ent of entregadores) {
			if (ent.status === "RESERVA") continue;
			const live = firestoreDrivers[ent.id];
			const serverUpdatedMs = parseTimestampToMs(ent.gpsUpdatedAt ?? ent.ultimaAtividadeEm ?? null);
			const firestoreUpdatedMs = live?.atualizadoEmMs ?? null;
			const firestoreIsFresh = Boolean(live && live.online && firestoreUpdatedMs !== null && isDriverHeartbeatFresh(firestoreUpdatedMs, nowMs, 3e5) && hasRealDriverGpsCoords({
				lat: live.lat,
				lng: live.lng,
				gpsAtivo: true,
				firestoreUpdatedMs
			}));
			const serverIsFresh = Boolean((ent.status === "ONLINE" || ent.status === "EM_ROTA") && ent.gpsAtivo && serverUpdatedMs !== null && isDriverHeartbeatFresh(serverUpdatedMs, nowMs, 3e5) && hasRealDriverGpsCoords({
				lat: ent.lat,
				lng: ent.lng,
				gpsAtivo: ent.gpsAtivo,
				gpsUpdatedAt: ent.gpsUpdatedAt ?? ent.ultimaAtividadeEm ?? null
			}));
			if (!ent.gpsAtivo && ent.status === "OFFLINE" && (firestoreUpdatedMs === null || serverUpdatedMs !== null && serverUpdatedMs >= firestoreUpdatedMs - 3e3)) continue;
			const driverVehicleType = normalizeDriverVehicleType(ent.tipoVeiculo || ent.veiculo);
			const driverVehicleLabel = getDriverVehicleDisplayLabel(driverVehicleType, ent.veiculo);
			if (firestoreIsFresh && live && (!serverIsFresh || (firestoreUpdatedMs ?? 0) >= (serverUpdatedMs ?? 0))) list.push({
				id: ent.id,
				nome: ent.nome,
				veiculo: ent.veiculo || driverVehicleLabel,
				tipoVeiculo: driverVehicleType,
				vehicleLabel: driverVehicleLabel,
				status: ent.status === "EM_ROTA" ? "EM_ROTA" : "ONLINE",
				gpsAtivo: true,
				lat: live.lat,
				lng: live.lng,
				updatedAtMs: firestoreUpdatedMs,
				source: "firestore"
			});
			else if (serverIsFresh && ent.lat !== null && ent.lng !== null) list.push({
				id: ent.id,
				nome: ent.nome,
				veiculo: ent.veiculo || driverVehicleLabel,
				tipoVeiculo: driverVehicleType,
				vehicleLabel: driverVehicleLabel,
				status: ent.status === "EM_ROTA" ? "EM_ROTA" : "ONLINE",
				gpsAtivo: true,
				lat: ent.lat,
				lng: ent.lng,
				updatedAtMs: serverUpdatedMs,
				source: "servidor"
			});
		}
		return list;
	}, [
		entregadores,
		firestoreDrivers,
		nowMs
	]);
	const { mappedClients, clientsWithoutGeoCount } = (0, import_react.useMemo)(() => {
		const entries = [];
		let withoutGeo = 0;
		const computeStoreRef = (lat, lng) => {
			if (activeLoja) {
				const d = haversineKm(activeLoja.lat, activeLoja.lng, lat, lng);
				const storeCovKm = getEffectiveLojaCoverageKm(activeLoja, void 0, effectiveCoverageKm);
				return {
					distKm: d,
					refLojaNome: activeLoja.nome,
					withinCoverage: d <= storeCovKm
				};
			}
			if (realLojas.length === 0) return {
				distKm: null,
				refLojaNome: null,
				withinCoverage: null
			};
			let bestLoja = realLojas[0];
			let bestDist = haversineKm(bestLoja.lat, bestLoja.lng, lat, lng);
			for (let i = 1; i < realLojas.length; i += 1) {
				const d = haversineKm(realLojas[i].lat, realLojas[i].lng, lat, lng);
				if (d < bestDist) {
					bestDist = d;
					bestLoja = realLojas[i];
				}
			}
			const bestStoreCovKm = getEffectiveLojaCoverageKm(bestLoja, void 0, effectiveCoverageKm);
			return {
				distKm: bestDist,
				refLojaNome: bestLoja.nome,
				withinCoverage: bestDist <= bestStoreCovKm
			};
		};
		for (const cli of clientes) {
			const clientPoints = [];
			const saved = Array.isArray(cli.enderecosSalvos) ? cli.enderecosSalvos : [];
			for (const addr of saved) {
				if (isLegacyStorePlaceholderCoords({
					lat: addr.lat,
					lng: addr.lng,
					cidade: cli.cidade,
					endereco: addr.endereco || cli.enderecoPadrao
				})) continue;
				if (clientPoints.some((p) => haversineKm(p.lat, p.lng, addr.lat, addr.lng) < .03)) continue;
				clientPoints.push({
					key: `cli-${cli.id}-addr-${addr.id || clientPoints.length}`,
					apelido: addr.apelido?.trim() || addr.tipo || "Endereço salvo",
					endereco: (addr.endereco || cli.enderecoPadrao || "").trim() || "Localização cadastrada",
					lat: addr.lat,
					lng: addr.lng,
					estradaDeChao: Boolean(addr.estradaDeChao)
				});
			}
			if (!isLegacyStorePlaceholderCoords({
				lat: cli.lat,
				lng: cli.lng,
				cidade: cli.cidade,
				endereco: cli.enderecoPadrao
			})) {
				if (!clientPoints.some((p) => haversineKm(p.lat, p.lng, cli.lat, cli.lng) < .03)) clientPoints.push({
					key: `cli-${cli.id}-main`,
					apelido: "Endereço padrão",
					endereco: (cli.enderecoPadrao || "").trim() || "Localização cadastrada",
					lat: cli.lat,
					lng: cli.lng,
					estradaDeChao: Boolean(cli.estradaDeChao)
				});
			}
			if (clientPoints.length === 0) {
				withoutGeo += 1;
				continue;
			}
			for (const pt of clientPoints) {
				const ref = computeStoreRef(pt.lat, pt.lng);
				entries.push({
					key: pt.key,
					clienteId: cli.id,
					nome: cli.nome || `Cliente #${cli.id}`,
					telefone: cli.telefone || "",
					apelido: pt.apelido,
					endereco: pt.endereco,
					cidade: cli.cidade || "",
					estado: cli.estado || "",
					lat: pt.lat,
					lng: pt.lng,
					estradaDeChao: pt.estradaDeChao,
					distKm: ref.distKm,
					refLojaNome: ref.refLojaNome,
					withinCoverage: ref.withinCoverage
				});
			}
		}
		entries.sort((a, b) => {
			if (a.distKm !== null && b.distKm !== null) return a.distKm - b.distKm;
			return a.nome.localeCompare(b.nome, "pt-BR");
		});
		return {
			mappedClients: entries,
			clientsWithoutGeoCount: withoutGeo
		};
	}, [
		clientes,
		activeLoja,
		realLojas,
		effectiveCoverageKm
	]);
	const filteredClientsList = (0, import_react.useMemo)(() => {
		const q = clientSearch.trim().toLowerCase();
		if (!q) return mappedClients;
		return mappedClients.filter((c) => c.nome.toLowerCase().includes(q) || c.endereco.toLowerCase().includes(q) || c.cidade.toLowerCase().includes(q) || c.apelido.toLowerCase().includes(q));
	}, [mappedClients, clientSearch]);
	const { visibleDrivers, outsideRadiusCount } = (0, import_react.useMemo)(() => {
		const vehicleRulesForCalc = {
			raioEntregadorKm: effectiveDispatchKm,
			...effectiveVehicleLimits
		};
		if (activeLoja) {
			const within = [];
			let outside = 0;
			for (const ent of realOnlineDrivers) {
				const reach = getEffectiveDriverMaxKm(ent, activeLoja, vehicleRulesForCalc, effectiveDispatchKm);
				const distKm = haversineKm(activeLoja.lat, activeLoja.lng, ent.lat, ent.lng);
				if (distKm <= reach.effectiveMaxKm) within.push({
					entregador: ent,
					distKm,
					refLojaNome: activeLoja.nome,
					effectiveMaxKm: reach.effectiveMaxKm
				});
				else outside += 1;
			}
			within.sort((a, b) => (a.distKm ?? 0) - (b.distKm ?? 0));
			return {
				visibleDrivers: within,
				outsideRadiusCount: outside
			};
		}
		const allRanked = realOnlineDrivers.map((ent) => {
			if (realLojas.length === 0) return {
				entregador: ent,
				distKm: null,
				refLojaNome: null,
				effectiveMaxKm: getEffectiveDriverMaxKm(ent, null, vehicleRulesForCalc, effectiveDispatchKm).effectiveMaxKm
			};
			let bestLoja = realLojas[0];
			let bestDist = haversineKm(bestLoja.lat, bestLoja.lng, ent.lat, ent.lng);
			for (let i = 1; i < realLojas.length; i += 1) {
				const d = haversineKm(realLojas[i].lat, realLojas[i].lng, ent.lat, ent.lng);
				if (d < bestDist) {
					bestDist = d;
					bestLoja = realLojas[i];
				}
			}
			const reach = getEffectiveDriverMaxKm(ent, bestLoja, vehicleRulesForCalc, effectiveDispatchKm);
			return {
				entregador: ent,
				distKm: bestDist,
				refLojaNome: bestLoja.nome,
				effectiveMaxKm: reach.effectiveMaxKm
			};
		});
		allRanked.sort((a, b) => {
			if (a.distKm === null && b.distKm === null) return a.entregador.nome.localeCompare(b.entregador.nome);
			if (a.distKm === null) return 1;
			if (b.distKm === null) return -1;
			return a.distKm - b.distKm;
		});
		return {
			visibleDrivers: allRanked,
			outsideRadiusCount: 0
		};
	}, [
		realOnlineDrivers,
		activeLoja,
		realLojas,
		effectiveDispatchKm,
		effectiveVehicleLimits
	]);
	const allMapPoints = (0, import_react.useMemo)(() => {
		const pts = [];
		if (showLojas) {
			if (activeLoja) pts.push({
				lat: activeLoja.lat,
				lng: activeLoja.lng
			});
			else for (const l of realLojas) pts.push({
				lat: l.lat,
				lng: l.lng
			});
		}
		if (showEntregadores) for (const d of visibleDrivers) pts.push({
			lat: d.entregador.lat,
			lng: d.entregador.lng
		});
		if (showClientes) for (const c of mappedClients) pts.push({
			lat: c.lat,
			lng: c.lng
		});
		return pts;
	}, [
		showLojas,
		showEntregadores,
		showClientes,
		activeLoja,
		realLojas,
		visibleDrivers,
		mappedClients
	]);
	const selectedLiveEntry = (0, import_react.useMemo)(() => {
		if (!selectedCourier) return null;
		return visibleDrivers.find((item) => item.entregador.id === selectedCourier.id) ?? null;
	}, [selectedCourier, visibleDrivers]);
	(0, import_react.useEffect)(() => {
		if (selectedCourier && !selectedLiveEntry) setSelectedCourier(null);
	}, [selectedCourier, selectedLiveEntry]);
	const inRouteOnlineCount = (0, import_react.useMemo)(() => realOnlineDrivers.filter((d) => d.status === "EM_ROTA").length, [realOnlineDrivers]);
	const selectedStoreEntry = (0, import_react.useMemo)(() => {
		if (!selectedStore) return null;
		return realLojas.find((l) => l.id === selectedStore.id) ?? null;
	}, [selectedStore, realLojas]);
	const selectedClientEntry = (0, import_react.useMemo)(() => {
		if (!selectedClient) return null;
		return mappedClients.find((c) => c.key === selectedClient.key) ?? null;
	}, [selectedClient, mappedClients]);
	const onlineCountNearStore = (0, import_react.useCallback)((loja) => {
		const vehicleRulesForCalc = {
			raioEntregadorKm: effectiveDispatchKm,
			...effectiveVehicleLimits
		};
		return realOnlineDrivers.filter((d) => {
			const reach = getEffectiveDriverMaxKm(d, loja, vehicleRulesForCalc, effectiveDispatchKm);
			return haversineKm(loja.lat, loja.lng, d.lat, d.lng) <= reach.effectiveMaxKm;
		}).length;
	}, [
		realOnlineDrivers,
		effectiveDispatchKm,
		effectiveVehicleLimits
	]);
	const clientsWithinStoreCoverage = (0, import_react.useCallback)((loja) => {
		const storeCovKm = getEffectiveLojaCoverageKm(loja, void 0, effectiveCoverageKm);
		return mappedClients.filter((c) => haversineKm(loja.lat, loja.lng, c.lat, c.lng) <= storeCovKm).length;
	}, [mappedClients, effectiveCoverageKm]);
	const initialCenter = (0, import_react.useMemo)(() => {
		if (activeLoja) return {
			lat: activeLoja.lat,
			lng: activeLoja.lng
		};
		if (realLojas.length > 0) return {
			lat: realLojas[0].lat,
			lng: realLojas[0].lng
		};
		if (realOnlineDrivers.length > 0) return {
			lat: realOnlineDrivers[0].lat,
			lng: realOnlineDrivers[0].lng
		};
		if (mappedClients.length > 0) return {
			lat: mappedClients[0].lat,
			lng: mappedClients[0].lng
		};
		return BRAZIL_NEUTRAL_CENTER;
	}, [
		activeLoja,
		realLojas,
		realOnlineDrivers,
		mappedClients
	]);
	const initialZoom = allMapPoints.length > 0 ? 13 : BRAZIL_NEUTRAL_ZOOM;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-white border border-[#FFD6BA] rounded-2xl overflow-hidden shadow-xs",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 sm:px-5 py-3.5 bg-gradient-to-r from-[#FFF4EB] via-[#FFF8F2] to-white border-b border-[#FFD6BA] space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-2.5 h-2.5 rounded-full shrink-0 ${realOnlineDrivers.length > 0 ? "bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.18)]" : "bg-[#FF6A00]"}` }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm sm:text-base font-extrabold text-slate-900 tracking-tight",
										children: "Mapa Operacional em Tempo Real"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md border ${realOnlineDrivers.length > 0 ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-100 text-slate-600 border-slate-200"}`,
										children: realOnlineDrivers.length > 0 ? `${realOnlineDrivers.length} entregador(es) online` : "0 entregadores online"
									}),
									inRouteOnlineCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-orange-50 text-[#FF6A00] border border-orange-200",
										children: [inRouteOnlineCount, " em rota"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200",
										children: [mappedClients.length, " endereço(s) de cliente"]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-600 mt-1",
								children: activeLoja ? `Foco em ${activeLoja.nome} (${activeLoja.cidade || activeLoja.endereco}) · Radar de cobertura de ${getEffectiveLojaCoverageKm(activeLoja, void 0, effectiveCoverageKm)} km e entregadores até ${getEffectiveLojaDispatchRadiusKm(activeLoja, void 0, effectiveDispatchKm)} km.` : `${realLojas.length} loja(s) com radar de cobertura (${effectiveCoverageKm} km padrão) · entregadores até ${effectiveDispatchKm} km · ${mappedClients.length} cliente(s) mapeado(s).`
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 shrink-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-bold text-[#FF6A00] whitespace-nowrap",
										children: "Visualizar:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: refLojaId,
										onChange: (e) => {
											const nextId = Number(e.target.value);
											setRefLojaId(nextId);
											setSelectedCourier(null);
											setSelectedStore(null);
											setSelectedClient(null);
											if (nextId === 0) setFitTick((t) => t + 1);
											else {
												const found = realLojas.find((l) => l.id === nextId);
												if (found) setFocusTarget({
													lat: found.lat,
													lng: found.lng,
													zoom: 13,
													tick: Date.now()
												});
											}
										},
										className: "h-9 px-3 rounded-xl border border-[#FFD6BA] text-xs font-semibold bg-white text-neutral-800 focus:outline-none focus:border-[#FF6A00] max-w-[230px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: 0,
											children: [
												"Todas as lojas (",
												realLojas.length,
												")"
											]
										}), realLojas.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: l.id,
											children: [l.nome, l.cidade ? ` · ${l.cidade}` : ""]
										}, l.id))]
									})]
								}),
								allMapPoints.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setFitTick((t) => t + 1),
									className: "h-9 px-3 rounded-xl border border-[#FFD6BA] bg-white hover:bg-[#FFF8F2] text-xs font-bold text-neutral-700 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer",
									title: "Enquadrar todas as lojas, entregadores e clientes",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, { className: "w-3.5 h-3.5 text-[#FF6A00]" }), "Enquadrar"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void handleSyncNow(),
									disabled: syncingGeo,
									className: "h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${syncingGeo ? "animate-spin" : ""}` }), syncingGeo ? "Sincronizando..." : "Sincronizar"]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 pt-1 border-t border-[#FFE6D4]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-bold text-slate-500 mr-1",
								children: "Camadas:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowLojas((v) => !v),
								className: `h-7 px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${showLojas ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3 h-3" }),
									"Lojas (",
									realLojas.length,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowRadar((v) => !v),
								className: `h-7 px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${showRadar ? "bg-[#FFF0E6] text-[#FF6A00] border-[#FF6A00]/60" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`,
								title: `Anéis de radar de cobertura (${effectiveCoverageKm} km) nas lojas`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, { className: "w-3 h-3" }),
									"Radar cobertura (",
									effectiveCoverageKm,
									" km)"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowEntregadores((v) => !v),
								className: `h-7 px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${showEntregadores ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { className: "w-3 h-3" }),
									"Entregadores (",
									visibleDrivers.length,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowClientes((v) => !v),
								className: `h-7 px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${showClientes ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3 h-3" }),
									"Clientes (",
									mappedClients.length,
									")"
								]
							})
						]
					}),
					canEditCoverage && onSaveCoverageKm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSaveCoverageForm,
						className: "pt-2.5 border-t border-[#FFE6D4] space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col xl:flex-row xl:items-end justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-end gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 self-center text-[#FF6A00] pr-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-extrabold whitespace-nowrap",
											children: "Área de Cobertura Global:"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[10px] font-bold uppercase text-slate-600 mb-1",
										children: "Teto geral entregador (km)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 1,
											max: 100,
											step: .5,
											value: driverKmDraft,
											onChange: (e) => {
												setDriverKmDraft(e.target.value);
												setCoverageError(null);
											},
											className: "w-24 h-8 px-2.5 rounded-lg border border-[#FFD6BA] bg-white text-xs font-mono-num font-bold text-slate-900 focus:outline-none focus:border-[#FF6A00]"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-slate-500",
											children: "km"
										})]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[10px] font-bold uppercase text-slate-600 mb-1",
										children: "Radar das lojas (km)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 1,
											max: 100,
											step: .5,
											value: storeRadarKmDraft,
											onChange: (e) => {
												setStoreRadarKmDraft(e.target.value);
												setCoverageError(null);
											},
											className: "w-24 h-8 px-2.5 rounded-lg border border-[#FFD6BA] bg-white text-xs font-mono-num font-bold text-slate-900 focus:outline-none focus:border-[#FF6A00]"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-slate-500",
											children: "km"
										})]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap items-center gap-1",
										children: [
											5,
											10,
											12,
											15,
											20,
											30
										].map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setDriverKmDraft(String(preset));
												setStoreRadarKmDraft(String(preset));
												setCoverageError(null);
											},
											className: `h-8 px-2 rounded-lg text-[11px] font-mono-num font-bold border transition-colors cursor-pointer ${Math.abs(effectiveDispatchKm - preset) < .05 && Math.abs(effectiveCoverageKm - preset) < .05 ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-white text-slate-700 border-[#FFD6BA] hover:bg-[#FFF0E6]"}`,
											children: [preset, " km"]
										}, preset))
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 shrink-0",
								children: [coverageError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold text-red-600",
									children: coverageError
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: savingCoverage,
									className: `h-8 px-3.5 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 ${coverageDirty ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs" : "bg-[#FF6A00] hover:bg-[#E55F00] text-white"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5" }), savingCoverage ? "Salvando..." : coverageDirty ? "Salvar alterações (PIN)" : "Salvar cobertura (PIN)"]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-white/90 border border-[#FFD6BA] p-3 space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-extrabold text-slate-900",
										children: "Alcance separado por Veículo (km)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-semibold text-slate-500",
										children: "Cada veículo só recebe entregas dentro do seu limite (limitado ao teto da loja/global)."
									})]
								}), highestVehicleKm > effectiveDispatchKm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setDriverKmDraft(String(highestVehicleKm));
										setCoverageError(null);
									},
									className: "h-6 px-2.5 rounded-md bg-amber-100 hover:bg-amber-200 border border-amber-300 text-[10px] font-extrabold text-amber-900 cursor-pointer transition-colors",
									children: [
										"Elevar teto geral para ",
										highestVehicleKm,
										" km"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",
								children: [
									{
										id: "BICICLETA",
										label: "Bicicleta",
										value: bikeKmDraft,
										setValue: setBikeKmDraft,
										effective: effectiveVehicleLimits.veiculoKmBicicleta,
										presets: [
											1,
											2,
											3,
											4
										],
										accent: "text-emerald-700 bg-emerald-50 border-emerald-200",
										Icon: Bike
									},
									{
										id: "BIKE_ELETRICA",
										label: "Bike elétrica",
										value: ebikeKmDraft,
										setValue: setEbikeKmDraft,
										effective: effectiveVehicleLimits.veiculoKmBikeEletrica,
										presets: [
											2,
											4,
											5,
											6
										],
										accent: "text-sky-700 bg-sky-50 border-sky-200",
										Icon: Zap
									},
									{
										id: "MOTO",
										label: "Moto",
										value: motoKmDraft,
										setValue: setMotoKmDraft,
										effective: effectiveVehicleLimits.veiculoKmMoto,
										presets: [
											5,
											7,
											10,
											12
										],
										accent: "text-[#FF6A00] bg-orange-50 border-orange-200",
										Icon: Motorbike
									},
									{
										id: "CARRO",
										label: "Carro",
										value: carroKmDraft,
										setValue: setCarroKmDraft,
										effective: effectiveVehicleLimits.veiculoKmCarro,
										presets: [
											7,
											9,
											12,
											15
										],
										accent: "text-indigo-700 bg-indigo-50 border-indigo-200",
										Icon: Car
									}
								].map(({ id, label, value, setValue, effective, presets, accent, Icon }) => {
									const isCappedByGlobal = effective > effectiveDispatchKm;
									const realEffective = Math.min(effective, effectiveDispatchKm);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-slate-200 bg-[#FFFDFB] p-2.5 space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-800",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `w-6 h-6 rounded-md border flex items-center justify-center shrink-0 ${accent}`,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5" })
													}), label]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `text-[10px] font-mono-num font-bold px-1.5 py-0.5 rounded ${isCappedByGlobal ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"}`,
													title: isCappedByGlobal ? `Limitado pelo teto geral de ${effectiveDispatchKm} km` : `Alcance efetivo de ${realEffective} km`,
													children: [
														"efetivo ",
														realEffective,
														" km"
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: .5,
													max: 100,
													step: .5,
													value,
													onChange: (e) => {
														setValue(e.target.value);
														setCoverageError(null);
													},
													"aria-label": `Alcance máximo ${label} em km`,
													className: "w-full h-8 px-2.5 rounded-lg border border-[#FFD6BA] bg-white text-xs font-mono-num font-extrabold text-slate-900 focus:outline-none focus:border-[#FF6A00]"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] font-bold text-slate-500 shrink-0",
													children: "km"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap items-center gap-1",
												children: presets.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														setValue(String(p));
														setCoverageError(null);
													},
													className: `h-6 px-1.5 rounded text-[10px] font-mono-num font-bold border transition-colors cursor-pointer ${Math.abs(effective - p) < .05 ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-white text-slate-600 border-slate-200 hover:bg-[#FFF0E6]"}`,
													children: [p, "km"]
												}, `${id}-${p}`))
											})
										]
									}, id);
								})
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-8 h-[520px] lg:h-[600px] relative bg-[#FFF0E6]",
					children: [Boolean("AIzaSyD6wfmJfkeXSCAC8wPtoEO13Nnz-zS8xDc".trim()) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Map$2, {
						defaultCenter: initialCenter,
						defaultZoom: initialZoom,
						mapId: "DEMO_MAP_ID",
						renderingType: RenderingType.RASTER,
						gestureHandling: "greedy",
						internalUsageAttributionIds: ["gmp_mcp_codeassist_v1_aistudio"],
						style: {
							width: "100%",
							height: "100%"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapCameraController, {
								points: allMapPoints,
								focusTarget,
								fitTick
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreRadarOverlay, {
								stores: activeLoja ? [activeLoja] : realLojas,
								focusedStoreId: selectedStoreEntry?.id ?? activeLoja?.id ?? null,
								coverageKm: effectiveCoverageKm,
								visible: showLojas && showRadar
							}),
							showLojas && realLojas.map((loja) => {
								const storeCovKm = getEffectiveLojaCoverageKm(loja, void 0, effectiveCoverageKm);
								const storeDispKm = getEffectiveLojaDispatchRadiusKm(loja, void 0, effectiveDispatchKm);
								const hasCustom = normalizeOptionalCoverageKm(loja.raioEntregadorKm) !== null || normalizeOptionalCoverageKm(loja.coberturaEntregaKm) !== null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StorePin, {
									loja,
									isSelected: selectedStoreEntry?.id === loja.id,
									showRadar,
									coverageKm: storeCovKm,
									dispatchKm: storeDispKm,
									hasCustomCoverage: hasCustom,
									onSelect: (l, marker) => {
										setSelectedCourier(null);
										setSelectedClient(null);
										setSelectedStore({
											id: l.id,
											marker
										});
									}
								}, `loja-${loja.id}`);
							}),
							showEntregadores && visibleDrivers.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourierPin, {
								entry,
								isSelected: selectedLiveEntry?.entregador.id === entry.entregador.id,
								onSelect: (item, marker) => {
									setSelectedStore(null);
									setSelectedClient(null);
									setSelectedCourier({
										id: item.entregador.id,
										marker
									});
								}
							}, `ent-${entry.entregador.id}`)),
							showClientes && mappedClients.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientPin, {
								entry,
								isSelected: selectedClientEntry?.key === entry.key,
								onSelect: (item, marker) => {
									setSelectedStore(null);
									setSelectedCourier(null);
									setSelectedClient({
										key: item.key,
										marker
									});
								}
							}, entry.key)),
							selectedStoreEntry && selectedStore?.marker && (() => {
								const storeCovKm = getEffectiveLojaCoverageKm(selectedStoreEntry, void 0, effectiveCoverageKm);
								const storeDispKm = getEffectiveLojaDispatchRadiusKm(selectedStoreEntry, void 0, effectiveDispatchKm);
								const isCustomCov = normalizeOptionalCoverageKm(selectedStoreEntry.coberturaEntregaKm) !== null;
								const isCustomDisp = normalizeOptionalCoverageKm(selectedStoreEntry.raioEntregadorKm) !== null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoWindow, {
									anchor: selectedStore.marker,
									onCloseClick: () => setSelectedStore(null),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-1 min-w-[240px] max-w-[280px] space-y-1.5 text-xs text-neutral-800",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-bold text-sm text-[#FF6A00]",
												children: selectedStoreEntry.nome
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-neutral-600 leading-snug",
												children: [
													selectedStoreEntry.endereco,
													selectedStoreEntry.cidade ? ` · ${selectedStoreEntry.cidade}` : "",
													selectedStoreEntry.estado ? `/${selectedStoreEntry.estado}` : ""
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												"Status:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: selectedStoreEntry.ativa ? "text-emerald-600" : "text-neutral-500",
													children: selectedStoreEntry.ativa ? "ABERTA" : "FECHADA"
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-lg bg-[#FFF8F2] border border-[#FFD6BA] p-2 space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "font-mono-num text-[11px] text-neutral-700 flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Entregador até:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
															className: "text-emerald-700",
															children: [storeDispKm, " km"]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `text-[9px] font-bold px-1 py-0.2 rounded ${isCustomDisp ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"}`,
															children: isCustomDisp ? "Específica" : "Global"
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "font-mono-num text-[11px] text-neutral-700 flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Radar / entrega:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
															className: "text-[#FF6A00]",
															children: [storeCovKm, " km"]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `text-[9px] font-bold px-1 py-0.2 rounded ${isCustomCov ? "bg-orange-100 text-[#FF6A00]" : "bg-slate-100 text-slate-600"}`,
															children: isCustomCov ? "Específica" : "Global"
														})]
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-mono-num text-[11px] text-neutral-700",
												children: [
													"Clientes no raio (",
													storeCovKm,
													" km):",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-blue-700",
														children: clientsWithinStoreCoverage(selectedStoreEntry)
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-mono-num text-[11px] text-neutral-700",
												children: [
													"Entregadores ONLINE até ",
													storeDispKm,
													" km:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-emerald-700",
														children: onlineCountNearStore(selectedStoreEntry)
													})
												]
											}),
											canEditCoverage && onSaveStoreCoverageKm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openStoreCoverageModal(selectedStoreEntry),
												className: "w-full mt-1.5 h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-3.5 h-3.5" }), "Editar cobertura desta loja (PIN)"]
											})
										]
									})
								});
							})(),
							selectedLiveEntry && selectedCourier?.marker && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoWindow, {
								anchor: selectedCourier.marker,
								onCloseClick: () => setSelectedCourier(null),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-1 min-w-[220px] space-y-1.5 text-xs text-neutral-800",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-extrabold text-sm text-slate-900",
												children: selectedLiveEntry.entregador.nome
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded ${selectedLiveEntry.entregador.status === "EM_ROTA" ? "bg-orange-100 text-[#FF6A00]" : "bg-emerald-100 text-emerald-700"}`,
												children: selectedLiveEntry.entregador.status === "EM_ROTA" ? "EM ROTA" : "ONLINE"
											})]
										}),
										selectedLiveEntry.distKm !== null && selectedLiveEntry.refLojaNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-mono-num text-slate-700",
											children: [
												"Distância até",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: selectedLiveEntry.refLojaNome }),
												":",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-[#FF6A00]",
													children: [selectedLiveEntry.distKm.toFixed(2), " km"]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-slate-600 font-mono-num",
											children: [
												"Veículo:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-slate-900",
													children: selectedLiveEntry.entregador.vehicleLabel
												}),
												" ",
												"· alcance até",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-emerald-700",
													children: [selectedLiveEntry.effectiveMaxKm, " km"]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-slate-500 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												selectedLiveEntry.entregador.veiculo,
												" · GPS ativo (",
												formatSyncAge(selectedLiveEntry.entregador.updatedAtMs, nowMs),
												")"
											] })]
										})
									]
								})
							}),
							selectedClientEntry && selectedClient?.marker && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoWindow, {
								anchor: selectedClient.marker,
								onCloseClick: () => setSelectedClient(null),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-1 min-w-[235px] space-y-1 text-xs text-neutral-800",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-extrabold text-sm text-blue-700",
												children: selectedClientEntry.nome
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-blue-50 text-blue-700",
												children: selectedClientEntry.apelido
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-neutral-700 leading-snug",
											children: [
												selectedClientEntry.endereco,
												selectedClientEntry.cidade ? ` · ${selectedClientEntry.cidade}` : "",
												selectedClientEntry.estado ? `/${selectedClientEntry.estado}` : ""
											]
										}),
										selectedClientEntry.telefone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-neutral-500",
											children: ["Tel: ", selectedClientEntry.telefone]
										}),
										selectedClientEntry.distKm !== null && selectedClientEntry.refLojaNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-mono-num text-[11px] text-neutral-700 pt-0.5",
											children: [
												"Até ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: selectedClientEntry.refLojaNome }),
												":",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: selectedClientEntry.withinCoverage ? "text-emerald-700" : "text-red-600",
													children: [selectedClientEntry.distKm.toFixed(2), " km"]
												}),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[10px] text-neutral-500",
													children: [
														"(",
														selectedClientEntry.withinCoverage ? "dentro da cobertura" : "fora da cobertura",
														")"
													]
												})
											]
										})
									]
								})
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#FFF8F3] gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-6 h-6 text-[#FF6A00]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-extrabold text-neutral-900",
								children: "Google Maps indisponível neste ambiente."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-neutral-600 max-w-xs",
								children: [
									"Configure a variável",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono",
										children: "VITE_GOOGLE_MAPS_API_KEY"
									}),
									" para visualizar o mapa operacional em tempo real."
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute left-3 bottom-3 pointer-events-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white/92 backdrop-blur-xs border border-[#FFD6BA] rounded-xl px-3 py-1.5 shadow-sm flex flex-wrap items-center gap-3 text-[10px] font-bold text-slate-700",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-sm bg-[#FF6A00]" }),
										"Loja + Radar ",
										effectiveCoverageKm,
										" km"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-500" }), "Entregador"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-full bg-blue-600" }), "Cliente"]
								})
							]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#FFD6BA] flex flex-col max-h-[520px] lg:max-h-[600px] bg-white",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 border-b border-[#FFD6BA] bg-[#FFF0E6]/70",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSidebarTab("LOJAS"),
									className: `px-2 py-2.5 text-[11px] font-bold transition-colors border-b-2 cursor-pointer ${sidebarTab === "LOJAS" ? "border-[#FF6A00] text-[#FF6A00] bg-white" : "border-transparent text-neutral-600 hover:text-neutral-900"}`,
									children: [
										"Lojas (",
										realLojas.length,
										")"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSidebarTab("ENTREGADORES"),
									className: `px-2 py-2.5 text-[11px] font-bold transition-colors border-b-2 cursor-pointer ${sidebarTab === "ENTREGADORES" ? "border-[#FF6A00] text-[#FF6A00] bg-white" : "border-transparent text-neutral-600 hover:text-neutral-900"}`,
									children: [
										"Entreg. (",
										visibleDrivers.length,
										")"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSidebarTab("CLIENTES"),
									className: `px-2 py-2.5 text-[11px] font-bold transition-colors border-b-2 cursor-pointer ${sidebarTab === "CLIENTES" ? "border-blue-600 text-blue-700 bg-white" : "border-transparent text-neutral-600 hover:text-neutral-900"}`,
									children: [
										"Clientes (",
										mappedClients.length,
										")"
									]
								})
							]
						}),
						sidebarTab === "CLIENTES" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-2.5 border-b border-[#FFF0E6] bg-slate-50/70",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-blue-600 absolute left-2.5 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: clientSearch,
									onChange: (e) => setClientSearch(e.target.value),
									placeholder: "Buscar cliente ou endereço...",
									className: "w-full h-8 pl-8 pr-2.5 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none focus:border-blue-500"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-[#FFF0E6] overflow-y-auto flex-1",
							children: sidebarTab === "LOJAS" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [realLojas.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 py-8 text-center space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-neutral-700",
									children: "Nenhuma loja com endereço geocodificado ainda."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-neutral-500",
									children: "Cadastre o endereço e a cidade real da loja e clique em Sincronizar."
								})]
							}) : realLojas.map((loja) => {
								const nearDrivers = onlineCountNearStore(loja);
								const nearClients = clientsWithinStoreCoverage(loja);
								const storeCovKm = getEffectiveLojaCoverageKm(loja, void 0, effectiveCoverageKm);
								const storeDispKm = getEffectiveLojaDispatchRadiusKm(loja, void 0, effectiveDispatchKm);
								const hasCustom = normalizeOptionalCoverageKm(loja.raioEntregadorKm) !== null || normalizeOptionalCoverageKm(loja.coberturaEntregaKm) !== null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `w-full px-4 py-3 flex items-center justify-between gap-2 text-sm hover:bg-[#FFF0E6]/50 transition-colors ${activeLoja?.id === loja.id ? "bg-[#FFF0E6]/70" : ""}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setRefLojaId(loja.id);
											setFocusTarget({
												lat: loja.lat,
												lng: loja.lng,
												zoom: 13,
												tick: Date.now()
											});
										},
										className: "min-w-0 flex-1 text-left cursor-pointer",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#FF6A00] shrink-0" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-neutral-900 truncate",
														children: loja.nome
													}),
													hasCustom && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-orange-100 text-[#FF6A00] shrink-0",
														children: "Específica"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-neutral-500 mt-0.5 pl-5 truncate",
												children: [
													loja.endereco,
													loja.cidade ? ` · ${loja.cidade}` : "",
													loja.estado ? `/${loja.estado}` : ""
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[10px] text-[#FF6A00] font-semibold mt-0.5 pl-5 font-mono-num",
												children: [
													"Entreg. ",
													storeDispKm,
													" km · Radar ",
													storeCovKm,
													" km · ",
													nearClients,
													" cli · ",
													nearDrivers,
													" ent"
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col items-end gap-1.5 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${loja.ativa ? "bg-emerald-100 text-emerald-700" : "bg-neutral-100 text-neutral-600"}`,
											children: loja.ativa ? "ABERTA" : "FECHADA"
										}), canEditCoverage && onSaveStoreCoverageKm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => openStoreCoverageModal(loja),
											title: "Editar cobertura específica desta loja (exige PIN ADM)",
											className: "h-6 px-2 rounded-md border border-[#FFD6BA] bg-white hover:bg-[#FFF0E6] text-[10px] font-bold text-[#FF6A00] inline-flex items-center gap-1 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-3 h-3" }), "Cobertura"]
										})]
									})]
								}, loja.id);
							}), pendingGeoLojas.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 py-3 bg-amber-50/80 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-bold text-amber-900",
									children: [pendingGeoLojas.length, " loja(s) aguardando endereço completo:"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-amber-800",
									children: [pendingGeoLojas.map((l) => l.nome).join(", "), " — edite o endereço/cidade real na aba Loja para exibir no mapa."]
								})]
							})] }) : sidebarTab === "ENTREGADORES" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [activeLoja && outsideRadiusCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 py-2 bg-amber-50 text-[11px] text-amber-800 font-semibold",
								children: [
									outsideRadiusCount,
									" entregador(es) ONLINE fora do raio de",
									" ",
									getEffectiveLojaDispatchRadiusKm(activeLoja, void 0, effectiveDispatchKm),
									" ",
									"km de ",
									activeLoja.nome,
									"."
								]
							}), visibleDrivers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-5 py-10 text-center space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-slate-700",
										children: activeLoja ? `Nenhum entregador online até ${getEffectiveLojaDispatchRadiusKm(activeLoja, void 0, effectiveDispatchKm)} km de ${activeLoja.nome}.` : "Nenhum entregador online no momento."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500 leading-relaxed",
										children: "Quando um entregador ligar o GPS no app, ele aparecerá aqui automaticamente e sairá assim que ficar offline."
									})
								]
							}) : visibleDrivers.map(({ entregador, distKm, refLojaNome, effectiveMaxKm }, idx) => {
								const isInRoute = entregador.status === "EM_ROTA";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setFocusTarget({
										lat: entregador.lat,
										lng: entregador.lng,
										zoom: 15,
										tick: Date.now()
									}),
									className: "w-full text-left px-4 py-3 flex items-center justify-between gap-2 text-sm hover:bg-[#FFF8F2] transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[10px] font-mono-num font-extrabold text-[#FF6A00] bg-[#FFF0E6] px-1.5 py-0.5 rounded",
													children: ["#", idx + 1]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-2 h-2 rounded-full shrink-0 ${isInRoute ? "bg-[#FF6A00]" : "bg-emerald-500"}` }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-slate-900 truncate",
													children: entregador.nome
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] text-slate-500 mt-1 flex items-center gap-1.5 pl-7 flex-wrap",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `font-bold ${isInRoute ? "text-[#FF6A00]" : "text-emerald-700"}`,
													children: isInRoute ? "EM ROTA" : "ONLINE"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-semibold text-slate-700",
													children: [
														entregador.vehicleLabel,
														" (até ",
														effectiveMaxKm,
														" km)"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-slate-600",
													children: ["GPS ", formatSyncAge(entregador.updatedAtMs, nowMs)]
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-right shrink-0",
										children: distKm !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-mono-num font-bold text-xs text-[#FF6A00] inline-flex items-center gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { className: "w-3 h-3 text-[#FF6A00]" }),
												distKm.toFixed(2),
												" km"
											]
										}), refLojaNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-slate-500 max-w-[115px] truncate",
											children: ["até ", refLojaNome]
										})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-semibold text-emerald-700",
											children: "GPS ao vivo"
										})
									})]
								}, entregador.id);
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [filteredClientsList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-5 py-10 text-center space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center mx-auto",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-slate-700",
										children: mappedClients.length === 0 ? "Nenhum cliente com localização cadastrada ainda." : "Nenhum cliente encontrado para a busca."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500 leading-relaxed",
										children: "Assim que o cliente salvar o endereço com pino/localização no app, ele aparecerá aqui no mapa."
									})
								]
							}) : filteredClientsList.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setFocusTarget({
									lat: entry.lat,
									lng: entry.lng,
									zoom: 16,
									tick: Date.now()
								}),
								className: "w-full text-left px-4 py-3 flex items-center justify-between gap-2 text-sm hover:bg-blue-50/50 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-3.5 h-3.5 text-blue-600 shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-slate-900 truncate",
												children: entry.nome
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 shrink-0",
												children: entry.apelido
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 mt-0.5 pl-5 truncate",
										children: [entry.endereco, entry.cidade ? ` · ${entry.cidade}` : ""]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-right shrink-0",
									children: entry.distKm !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: `font-mono-num font-bold text-xs ${entry.withinCoverage ? "text-emerald-700" : "text-red-600"}`,
										children: [entry.distKm.toFixed(2), " km"]
									}), entry.refLojaNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-slate-500 max-w-[105px] truncate",
										children: ["até ", entry.refLojaNome]
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-semibold text-blue-700",
										children: "No mapa"
									})
								})]
							}, entry.key)), clientsWithoutGeoCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 py-2.5 bg-slate-50 text-[10px] text-slate-500",
								children: [clientsWithoutGeoCount, " cliente(s) cadastrado(s) ainda sem localização GPS definida no endereço."]
							})] })
						})
					]
				})]
			}),
			globalPinModalOpen && pendingGlobalCoverage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-[1px] flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm bg-white rounded-2xl border border-[#FFD6BA] shadow-2xl overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-extrabold",
								children: "Confirmar Cobertura com PIN ADM"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								if (!savingCoverage) {
									setGlobalPinModalOpen(false);
									setGlobalPinError(null);
								}
							},
							className: "w-7 h-7 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => void handleConfirmGlobalCoverageWithPin(e),
						className: "p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#FFF8F2] border border-[#FFD6BA] p-3 text-xs space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-slate-800",
										children: "Novos valores globais de cobertura:"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono-num text-slate-700",
										children: [
											"Teto geral do entregador:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "text-emerald-700",
												children: [pendingGlobalCoverage.raioEntregadorKm, " km"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono-num text-slate-700",
										children: [
											"Radar / cobertura das lojas:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "text-[#FF6A00]",
												children: [pendingGlobalCoverage.coberturaEntregaKm, " km"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-1.5 border-t border-[#FFE2CC] grid grid-cols-2 gap-1.5 font-mono-num text-[11px]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-slate-700",
												children: [
													"Bicicleta:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "text-emerald-700",
														children: [pendingGlobalCoverage.veiculoKmBicicleta, " km"]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-slate-700",
												children: [
													"Bike elétrica:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "text-sky-700",
														children: [pendingGlobalCoverage.veiculoKmBikeEletrica, " km"]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-slate-700",
												children: [
													"Moto:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "text-[#FF6A00]",
														children: [pendingGlobalCoverage.veiculoKmMoto, " km"]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-slate-700",
												children: [
													"Carro:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "text-indigo-700",
														children: [pendingGlobalCoverage.veiculoKmCarro, " km"]
													})
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500 pt-1",
										children: "Lojas com cobertura individual configurada mantêm seus próprios tetos, respeitando o limite de cada veículo."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs font-extrabold text-slate-700 mb-1.5 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-3.5 h-3.5 text-[#FF6A00]" }), "PIN ADM (4 dígitos) *"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "password",
								inputMode: "numeric",
								pattern: "[0-9]*",
								maxLength: 4,
								autoFocus: true,
								required: true,
								value: globalPinInput,
								onChange: (e) => {
									setGlobalPinInput(e.target.value.replace(/\D/g, "").slice(0, 4));
									setGlobalPinError(null);
								},
								placeholder: "••••",
								className: "w-full h-11 px-4 rounded-xl border-2 border-[#FFD6BA] focus:border-[#FF6A00] focus:outline-none text-center text-lg font-mono-num font-extrabold tracking-[0.5em] text-slate-900 bg-white"
							})] }),
							globalPinError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700",
								children: globalPinError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-end gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: savingCoverage,
									onClick: () => {
										setGlobalPinModalOpen(false);
										setGlobalPinError(null);
									},
									className: "h-10 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: savingCoverage || globalPinInput.length !== 4,
									className: "h-10 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), savingCoverage ? "Validando..." : "Confirmar e Salvar"]
								})]
							})
						]
					})]
				})
			}),
			editingStoreCoverageLoja && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-[1px] flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md bg-white rounded-2xl border border-[#FFD6BA] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-extrabold truncate",
									children: ["Cobertura da Loja · ", editingStoreCoverageLoja.nome]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-white/85 truncate mt-0.5",
								children: editingStoreCoverageLoja.cidade || editingStoreCoverageLoja.endereco
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								if (!savingStoreCoverage) {
									setEditingStoreCoverageId(null);
									setStoreCoverageError(null);
								}
							},
							className: "w-7 h-7 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => void handleSaveStoreCoverageWithPin(e),
						className: "p-5 space-y-4 overflow-y-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "text-xs font-extrabold text-slate-900 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { className: "w-3.5 h-3.5 text-emerald-600" }), "Cobertura do Entregador nesta loja (km)"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600 cursor-pointer",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: !storeUseCustomDriverKm,
													onChange: (e) => {
														const useGlobal = e.target.checked;
														setStoreUseCustomDriverKm(!useGlobal);
														if (!useGlobal && !storeDriverKmInput) setStoreDriverKmInput(String(dispatchRadiusKm));
														setStoreCoverageError(null);
													},
													className: "rounded border-slate-300 text-[#FF6A00] focus:ring-[#FF6A00]"
												}),
												"Usar global (",
												dispatchRadiusKm,
												" km)"
											]
										})]
									}),
									storeUseCustomDriverKm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 1,
											max: 100,
											step: .5,
											required: true,
											value: storeDriverKmInput,
											onChange: (e) => {
												setStoreDriverKmInput(e.target.value);
												setStoreCoverageError(null);
											},
											className: "w-28 h-9 px-3 rounded-lg border border-emerald-300 bg-white text-sm font-mono-num font-extrabold text-slate-900 focus:outline-none focus:border-emerald-600"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-slate-600",
											children: "km"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1.5",
										children: [
											3,
											5,
											8,
											10,
											12,
											15,
											20,
											30
										].map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setStoreUseCustomDriverKm(true);
												setStoreDriverKmInput(String(preset));
												setStoreCoverageError(null);
											},
											className: `h-7 px-2 rounded-lg text-[11px] font-mono-num font-bold border transition-colors cursor-pointer ${Number(storeDriverKmInput.replace(",", ".")) === preset ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-700 border-emerald-200 hover:bg-emerald-50"}`,
											children: [preset, " km"]
										}, `drv-${preset}`))
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-600",
										children: [
											"Seguindo o padrão global do ADM:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "font-mono-num text-emerald-700",
												children: [dispatchRadiusKm, " km"]
											}),
											"."
										]
									}),
									(() => {
										const storeCapPreview = storeUseCustomDriverKm ? normalizeOptionalCoverageKm(storeDriverKmInput) ?? dispatchRadiusKm : dispatchRadiusKm;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "pt-2 border-t border-emerald-200/70 text-[10px] text-slate-600 font-mono-num",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-sans font-bold text-slate-700",
													children: ["Alcance efetivo por veículo nesta loja:", " "]
												}),
												"Bike ",
												Math.min(storeCapPreview, effectiveVehicleLimits.veiculoKmBicicleta),
												" km · Bike elét. ",
												Math.min(storeCapPreview, effectiveVehicleLimits.veiculoKmBikeEletrica),
												" km · Moto ",
												Math.min(storeCapPreview, effectiveVehicleLimits.veiculoKmMoto),
												" km · Carro ",
												Math.min(storeCapPreview, effectiveVehicleLimits.veiculoKmCarro),
												" km"
											]
										});
									})()
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-[#FFD6BA] bg-[#FFF8F2] p-3.5 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-xs font-extrabold text-slate-900 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, { className: "w-3.5 h-3.5 text-[#FF6A00]" }), "Radar / Entrega desta loja (km)"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600 cursor-pointer",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: !storeUseCustomRadarKm,
												onChange: (e) => {
													const useGlobal = e.target.checked;
													setStoreUseCustomRadarKm(!useGlobal);
													if (!useGlobal && !storeRadarKmInput) setStoreRadarKmInput(String(coverageKm));
													setStoreCoverageError(null);
												},
												className: "rounded border-slate-300 text-[#FF6A00] focus:ring-[#FF6A00]"
											}),
											"Usar global (",
											coverageKm,
											" km)"
										]
									})]
								}), storeUseCustomRadarKm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 1,
										max: 100,
										step: .5,
										required: true,
										value: storeRadarKmInput,
										onChange: (e) => {
											setStoreRadarKmInput(e.target.value);
											setStoreCoverageError(null);
										},
										className: "w-28 h-9 px-3 rounded-lg border border-[#FFD6BA] bg-white text-sm font-mono-num font-extrabold text-slate-900 focus:outline-none focus:border-[#FF6A00]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-slate-600",
										children: "km"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5",
									children: [
										3,
										5,
										8,
										10,
										12,
										15,
										20,
										30
									].map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setStoreUseCustomRadarKm(true);
											setStoreRadarKmInput(String(preset));
											setStoreCoverageError(null);
										},
										className: `h-7 px-2 rounded-lg text-[11px] font-mono-num font-bold border transition-colors cursor-pointer ${Number(storeRadarKmInput.replace(",", ".")) === preset ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-white text-slate-700 border-[#FFD6BA] hover:bg-[#FFF0E6]"}`,
										children: [preset, " km"]
									}, `rad-${preset}`))
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-600",
									children: [
										"Seguindo o padrão global do ADM:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "font-mono-num text-[#FF6A00]",
											children: [coverageKm, " km"]
										}),
										"."
									]
								})]
							}),
							(storeUseCustomDriverKm || storeUseCustomRadarKm) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setStoreUseCustomDriverKm(false);
									setStoreUseCustomRadarKm(false);
									setStoreCoverageError(null);
								},
								className: "text-[11px] font-bold text-slate-600 hover:text-[#FF6A00] inline-flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), "Restaurar ambos para o padrão global (requer PIN para salvar)"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-1 border-t border-slate-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-extrabold text-slate-800 mb-1.5 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-3.5 h-3.5 text-[#FF6A00]" }), "PIN ADM (4 dígitos) para salvar *"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									pattern: "[0-9]*",
									maxLength: 4,
									required: true,
									value: storeCoveragePinInput,
									onChange: (e) => {
										setStoreCoveragePinInput(e.target.value.replace(/\D/g, "").slice(0, 4));
										setStoreCoverageError(null);
									},
									placeholder: "••••",
									className: "w-full h-11 px-4 rounded-xl border-2 border-[#FFD6BA] focus:border-[#FF6A00] focus:outline-none text-center text-lg font-mono-num font-extrabold tracking-[0.5em] text-slate-900 bg-white"
								})]
							}),
							storeCoverageError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700",
								children: storeCoverageError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-end gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: savingStoreCoverage,
									onClick: () => {
										setEditingStoreCoverageId(null);
										setStoreCoverageError(null);
									},
									className: "h-10 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: savingStoreCoverage || storeCoveragePinInput.length !== 4,
									className: "h-10 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5" }), savingStoreCoverage ? "Salvando..." : "Salvar com PIN ADM"]
								})]
							})
						]
					})]
				})
			})
		]
	});
};
// src/components/AdmOrderConversationsPanel.tsx
function extractPedidoIdFromText(text) {
	if (!text) return null;
	const match = String(text).match(/(?:Pedido\s*#|#)(\d+)/i);
	if (!match) return null;
	const id = Number(match[1]);
	return Number.isInteger(id) && id > 0 ? id : null;
}
var ROLE_BADGE_CLASS = {
	CLIENTE: "bg-sky-100 text-sky-800 border-sky-200",
	ENTREGADOR: "bg-orange-100 text-[#B84700] border-orange-200",
	LOJA: "bg-emerald-100 text-emerald-800 border-emerald-200",
	ADM: "bg-violet-100 text-violet-800 border-violet-200"
};
var ROLE_LABEL = {
	CLIENTE: "Cliente",
	ENTREGADOR: "Entregador",
	LOJA: "Loja",
	ADM: "ADM"
};
var AdmFinalizacaoBanner = ({ pedido, registros }) => {
	const info = (0, import_react.useMemo)(() => getPedidoAdmFinalizacaoInfo(pedido, registros), [pedido, registros]);
	if (!info.finalizadoPorAdm) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-amber-50 border-2 border-amber-400 rounded-2xl p-3.5 sm:p-4 flex items-start gap-3 text-xs",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 mt-0.5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-1 space-y-0.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-extrabold text-amber-950 text-xs sm:text-sm",
					children: [
						"Finalizado manualmente pelo ADM (",
						info.admNome || "ADM",
						")"
					]
				}),
				info.finalizadoEm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] font-mono-num text-amber-800",
					children: ["Registrado em: ", formatDateTime(info.finalizadoEm)]
				}),
				info.descricao && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-amber-900/90 break-words leading-relaxed",
					children: info.descricao
				})
			]
		})]
	});
};
var AdmOrderConversationsPanel = ({ pedido, mensagens, registros, admNome = "ADM", onSendMessage, showAdmFinalizacaoBanner = true }) => {
	const [draft, setDraft] = (0, import_react.useState)("");
	const [sending, setSending] = (0, import_react.useState)(false);
	const [sendError, setSendError] = (0, import_react.useState)(null);
	const thread = (0, import_react.useMemo)(() => (mensagens ?? []).filter((m) => Number(m.pedidoId) === Number(pedido.id)).sort((a, b) => new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime()), [mensagens, pedido.id]);
	const participantsSummary = (0, import_react.useMemo)(() => {
		const counts = {
			CLIENTE: 0,
			ENTREGADOR: 0,
			LOJA: 0,
			ADM: 0
		};
		for (const msg of thread) if (counts[msg.remetenteTipo] !== void 0) counts[msg.remetenteTipo] += 1;
		return counts;
	}, [thread]);
	const handleSubmit = async (e) => {
		e.preventDefault();
		const cleaned = draft.trim().slice(0, 1e3);
		if (!onSendMessage || !cleaned || sending) return;
		setSending(true);
		setSendError(null);
		try {
			await onSendMessage({
				pedidoId: pedido.id,
				remetenteTipo: "ADM",
				remetenteNome: admNome || "ADM",
				mensagem: cleaned
			});
			setDraft("");
		} catch (err) {
			setSendError(err instanceof Error && err.message ? err.message : "Não foi possível enviar a mensagem.");
		} finally {
			setSending(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [showAdmFinalizacaoBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmFinalizacaoBanner, {
			pedido,
			registros
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white border border-orange-200 rounded-2xl overflow-hidden shadow-xs",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#FFF4EC] px-4 py-3 border-b border-orange-200 flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-extrabold text-slate-900",
							children: ["Registro de Conversas do Pedido #", pedido.id]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-slate-600",
							children: "Mensagens trocadas entre Cliente, Entregador, Loja e ADM"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "px-2.5 py-1 rounded-lg bg-white border border-orange-200 text-xs font-mono-num font-extrabold text-[#FF6A00] shrink-0",
						children: [
							thread.length,
							" ",
							thread.length === 1 ? "mensagem" : "mensagens"
						]
					})]
				}),
				thread.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-4 py-2 bg-orange-50/40 border-b border-orange-100 flex flex-wrap items-center gap-2 text-[11px]",
					children: [
						"CLIENTE",
						"ENTREGADOR",
						"LOJA",
						"ADM"
					].map((role) => participantsSummary[role] > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: `px-2 py-0.5 rounded-md border font-bold ${ROLE_BADGE_CLASS[role]}`,
						children: [
							ROLE_LABEL[role],
							": ",
							participantsSummary[role]
						]
					}, role) : null)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-4 space-y-2.5 max-h-80 overflow-y-auto bg-slate-50/40",
					children: thread.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-6 text-center space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-slate-600",
							children: "Nenhuma conversa registrada neste pedido."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-slate-400",
							children: "Quando cliente, entregador ou loja trocarem mensagens no chat, o histórico aparecerá aqui automaticamente."
						})]
					}) : thread.map((msg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-slate-200 rounded-xl p-3 space-y-1 shadow-2xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-2 py-0.5 rounded-md border text-[10px] font-extrabold uppercase tracking-wide ${ROLE_BADGE_CLASS[msg.remetenteTipo] || "bg-slate-100 text-slate-700 border-slate-200"}`,
									children: ROLE_LABEL[msg.remetenteTipo] || msg.remetenteTipo
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-extrabold text-slate-900 break-words",
									children: msg.remetenteNome || ROLE_LABEL[msg.remetenteTipo]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-mono-num text-slate-400 shrink-0",
								children: formatDateTime(msg.createdAt)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-700 leading-relaxed break-words",
							children: msg.mensagem
						})]
					}, msg.id))
				}),
				onSendMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3 border-t border-orange-100 bg-white space-y-2",
					children: [sendError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-bold text-red-600 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5",
						children: sendError
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmit,
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: draft,
							maxLength: 1e3,
							onChange: (e) => {
								setDraft(e.target.value);
								if (sendError) setSendError(null);
							},
							placeholder: "Enviar mensagem oficial do ADM neste pedido...",
							className: "flex-1 min-w-0 h-9 px-3 rounded-xl border border-orange-200 bg-[#FFF8F3] text-xs focus:outline-none focus:border-[#FF6A00]"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: sending || !draft.trim(),
							className: "h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-45 shrink-0 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" }), "Enviar"]
						})]
					})]
				})
			]
		})]
	});
};
// src/components/AdmCaixaTab.tsx
function normStr$1(v) {
	return String(v ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
}
function formatPctLabel(value) {
	return Number.isInteger(value) ? String(value) : value.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
}
function isInPeriod(iso, period, nowMs) {
	if (period === "TODOS") return true;
	if (!iso) return false;
	const t = Date.parse(iso);
	if (!Number.isFinite(t)) return false;
	const now = new Date(nowMs);
	if (period === "HOJE") {
		const d = new Date(t);
		return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
	}
	if (period === "7D") return nowMs - t <= 6048e5;
	if (period === "30D") return nowMs - t <= 2592e6;
	return true;
}
function isSameCalendarMonth(iso, now) {
	if (!iso) return false;
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return false;
	return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
}
var AdmCaixaTab = ({ data, admNome, isWorking, isMainAdmin, apiFetch, runAdmCall, onNotify, pixChaveInput, setPixChaveInput, pixRecebedorInput, setPixRecebedorInput, taxaEntregadorPctInput, setTaxaEntregadorPctInput, taxaLojaPctInput, setTaxaLojaPctInput, parsedTaxaEntregadorPreview, parsedTaxaLojaPreview, admPlatformRules, mercadoPagoAndSecuritySlot, onLockCaixa }) => {
	const [subTab, setSubTab] = (0, import_react.useState)("RESUMO");
	const [ajusteOpen, setAjusteOpen] = (0, import_react.useState)(false);
	const [lojaStatusFilter, setLojaStatusFilter] = (0, import_react.useState)("TODOS");
	const [lojaSearch, setLojaSearch] = (0, import_react.useState)("");
	const [lojaCityFilter, setLojaCityFilter] = (0, import_react.useState)("TODAS");
	const [lojaPeriodFilter, setLojaPeriodFilter] = (0, import_react.useState)("TODOS");
	const [driverStatusFilter, setDriverStatusFilter] = (0, import_react.useState)("TODOS");
	const [driverSearch, setDriverSearch] = (0, import_react.useState)("");
	const [driverPeriodFilter, setDriverPeriodFilter] = (0, import_react.useState)("TODOS");
	const [devolucaoFilter, setDevolucaoFilter] = (0, import_react.useState)("PENDENTES");
	const [devolucaoSearch, setDevolucaoSearch] = (0, import_react.useState)("");
	const [extratoDirFilter, setExtratoDirFilter] = (0, import_react.useState)("TODOS");
	const [extratoPeriodFilter, setExtratoPeriodFilter] = (0, import_react.useState)("TODOS");
	const [extratoSearch, setExtratoSearch] = (0, import_react.useState)("");
	const [selectedExtratoPedidoId, setSelectedExtratoPedidoId] = (0, import_react.useState)(null);
	const mensagensCountByPedidoId = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const m of data.pedidoMensagens ?? []) {
			const pid = Number(m.pedidoId);
			if (pid > 0) map.set(pid, (map.get(pid) ?? 0) + 1);
		}
		return map;
	}, [data.pedidoMensagens]);
	const handleAdmExtratoSendMessage = async (payload) => {
		await runAdmCall(() => apiFetch(`/api/pedidos/${payload.pedidoId}/mensagens`, {
			method: "POST",
			body: JSON.stringify(payload)
		}), "Mensagem enviada no diálogo do pedido!");
	};
	const [payModal, setPayModal] = (0, import_react.useState)(null);
	const [payValorInput, setPayValorInput] = (0, import_react.useState)("");
	const [payForma, setPayForma] = (0, import_react.useState)("Pix");
	const [payMotivo, setPayMotivo] = (0, import_react.useState)("");
	const [payPinInput, setPayPinInput] = (0, import_react.useState)("");
	const [copiedPixKeyId, setCopiedPixKeyId] = (0, import_react.useState)(null);
	const copiedPixTimerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		return () => {
			if (copiedPixTimerRef.current !== null) window.clearTimeout(copiedPixTimerRef.current);
		};
	}, []);
	const normalizeValidPixKey = (raw) => {
		const trimmed = String(raw ?? "").trim();
		if (!trimmed) return "";
		const lower = trimmed.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
		if (lower === "nao informado" || lower === "nao informada" || lower === "nao cadastrado" || lower === "nao cadastrada") return "";
		return trimmed;
	};
	const handleCopyPixKey = async (rawKey, copyId) => {
		const key = normalizeValidPixKey(rawKey);
		if (!key) return;
		let copied = false;
		try {
			if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
				await navigator.clipboard.writeText(key);
				copied = true;
			}
		} catch {
			copied = false;
		}
		if (!copied) try {
			const textarea = document.createElement("textarea");
			textarea.value = key;
			textarea.style.position = "fixed";
			textarea.style.opacity = "0";
			document.body.appendChild(textarea);
			textarea.focus();
			textarea.select();
			copied = document.execCommand("copy");
			document.body.removeChild(textarea);
		} catch {
			copied = false;
		}
		if (copied) {
			setCopiedPixKeyId(copyId);
			if (copiedPixTimerRef.current !== null) window.clearTimeout(copiedPixTimerRef.current);
			copiedPixTimerRef.current = window.setTimeout(() => {
				setCopiedPixKeyId(null);
			}, 2200);
			onNotify("ok", "Chave Pix copiada!");
		} else onNotify("err", "Não foi possível copiar a chave Pix.");
	};
	const [refundModalPedido, setRefundModalPedido] = (0, import_react.useState)(null);
	const [refundValorInput, setRefundValorInput] = (0, import_react.useState)("");
	const [refundForma, setRefundForma] = (0, import_react.useState)("Pix");
	const [refundMotivo, setRefundMotivo] = (0, import_react.useState)("");
	const [refundPinInput, setRefundPinInput] = (0, import_react.useState)("");
	const [reverseRefundModal, setReverseRefundModal] = (0, import_react.useState)(null);
	const [reverseRefundPinInput, setReverseRefundPinInput] = (0, import_react.useState)("");
	const [receiveDebtModal, setReceiveDebtModal] = (0, import_react.useState)(null);
	const [receiveDebtValorInput, setReceiveDebtValorInput] = (0, import_react.useState)("");
	const [receiveDebtForma, setReceiveDebtForma] = (0, import_react.useState)("Pix");
	const [receiveDebtMotivo, setReceiveDebtMotivo] = (0, import_react.useState)("");
	const [receiveDebtPinInput, setReceiveDebtPinInput] = (0, import_react.useState)("");
	const [planilhaSearch, setPlanilhaSearch] = (0, import_react.useState)("");
	const [planilhaOnlyDivergent, setPlanilhaOnlyDivergent] = (0, import_react.useState)(false);
	const [pinAtualInput, setPinAtualInput] = (0, import_react.useState)("");
	const [pinNovoInput, setPinNovoInput] = (0, import_react.useState)("");
	const [pinConfirmInput, setPinConfirmInput] = (0, import_react.useState)("");
	const [resetConfirmText, setResetConfirmText] = (0, import_react.useState)("");
	const [resetPinInput, setResetPinInput] = (0, import_react.useState)("");
	const [resetZerarClientes, setResetZerarClientes] = (0, import_react.useState)(false);
	const [raioEntregadorKmInput, setRaioEntregadorKmInput] = (0, import_react.useState)(String(admPlatformRules.raioEntregadorKm));
	const [coberturaEntregaKmInput, setCoberturaEntregaKmInput] = (0, import_react.useState)(String(admPlatformRules.coberturaEntregaKm));
	const [veiculoKmBicicletaInput, setVeiculoKmBicicletaInput] = (0, import_react.useState)(String(admPlatformRules.veiculoKmBicicleta));
	const [veiculoKmBikeEletricaInput, setVeiculoKmBikeEletricaInput] = (0, import_react.useState)(String(admPlatformRules.veiculoKmBikeEletrica));
	const [veiculoKmMotoInput, setVeiculoKmMotoInput] = (0, import_react.useState)(String(admPlatformRules.veiculoKmMoto));
	const [veiculoKmCarroInput, setVeiculoKmCarroInput] = (0, import_react.useState)(String(admPlatformRules.veiculoKmCarro));
	const [coveragePinInput, setCoveragePinInput] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setRaioEntregadorKmInput(String(admPlatformRules.raioEntregadorKm));
		setCoberturaEntregaKmInput(String(admPlatformRules.coberturaEntregaKm));
		setVeiculoKmBicicletaInput(String(admPlatformRules.veiculoKmBicicleta));
		setVeiculoKmBikeEletricaInput(String(admPlatformRules.veiculoKmBikeEletrica));
		setVeiculoKmMotoInput(String(admPlatformRules.veiculoKmMoto));
		setVeiculoKmCarroInput(String(admPlatformRules.veiculoKmCarro));
	}, [
		admPlatformRules.raioEntregadorKm,
		admPlatformRules.coberturaEntregaKm,
		admPlatformRules.veiculoKmBicicleta,
		admPlatformRules.veiculoKmBikeEletrica,
		admPlatformRules.veiculoKmMoto,
		admPlatformRules.veiculoKmCarro
	]);
	const [entregadorAppTaxaInicialInput, setEntregadorAppTaxaInicialInput] = (0, import_react.useState)(admPlatformRules.entregadorAppTaxaInicial.toFixed(2).replace(".", ","));
	const [entregadorAppValorKmInput, setEntregadorAppValorKmInput] = (0, import_react.useState)(admPlatformRules.entregadorAppValorKm.toFixed(2).replace(".", ","));
	(0, import_react.useEffect)(() => {
		setEntregadorAppTaxaInicialInput(admPlatformRules.entregadorAppTaxaInicial.toFixed(2).replace(".", ","));
		setEntregadorAppValorKmInput(admPlatformRules.entregadorAppValorKm.toFixed(2).replace(".", ","));
	}, [admPlatformRules.entregadorAppTaxaInicial, admPlatformRules.entregadorAppValorKm]);
	const [fidelidadeAtivaInput, setFidelidadeAtivaInput] = (0, import_react.useState)(admPlatformRules.fidelidadeAtiva);
	const [fidelidadeCashbackPctInput, setFidelidadeCashbackPctInput] = (0, import_react.useState)(String(admPlatformRules.fidelidadeCashbackPct).replace(".", ","));
	const [fidelidadeTetoLucroPctInput, setFidelidadeTetoLucroPctInput] = (0, import_react.useState)(String(admPlatformRules.fidelidadeTetoLucroAppPct).replace(".", ","));
	const [fidelidadeMinResgateInput, setFidelidadeMinResgateInput] = (0, import_react.useState)(admPlatformRules.fidelidadeMinimoResgate.toFixed(2).replace(".", ","));
	(0, import_react.useEffect)(() => {
		setFidelidadeAtivaInput(admPlatformRules.fidelidadeAtiva);
		setFidelidadeCashbackPctInput(String(admPlatformRules.fidelidadeCashbackPct).replace(".", ","));
		setFidelidadeTetoLucroPctInput(String(admPlatformRules.fidelidadeTetoLucroAppPct).replace(".", ","));
		setFidelidadeMinResgateInput(admPlatformRules.fidelidadeMinimoResgate.toFixed(2).replace(".", ","));
	}, [
		admPlatformRules.fidelidadeAtiva,
		admPlatformRules.fidelidadeCashbackPct,
		admPlatformRules.fidelidadeTetoLucroAppPct,
		admPlatformRules.fidelidadeMinimoResgate
	]);
	const handleSaveFidelidadeRules = async (e) => {
		e.preventDefault();
		const cashbackPct = Number(fidelidadeCashbackPctInput.replace(",", ".").trim());
		const tetoLucroPct = Number(fidelidadeTetoLucroPctInput.replace(",", ".").trim());
		const minResgate = Number(fidelidadeMinResgateInput.replace(",", ".").trim());
		if (!Number.isFinite(cashbackPct) || cashbackPct < 0 || cashbackPct > 2) {
			onNotify("err", `Cashback deve ficar entre 0% e 2% (trava anti-prejuízo).`);
			return;
		}
		if (!Number.isFinite(tetoLucroPct) || tetoLucroPct < 0 || tetoLucroPct > 40) {
			onNotify("err", `Teto sobre o lucro do App deve ficar entre 0% e 40%.`);
			return;
		}
		if (!Number.isFinite(minResgate) || minResgate < 5 || minResgate > 200) {
			onNotify("err", "Mínimo para resgate deve ficar entre R$ 5,00 e R$ 200,00.");
			return;
		}
		await runAdmCall(() => apiFetch("/api/configuracoes", {
			method: "POST",
			body: JSON.stringify({ items: [
				{
					chave: "fidelidade_ativa",
					valor: fidelidadeAtivaInput ? "true" : "false"
				},
				{
					chave: "fidelidade_cashback_pct",
					valor: String(Math.round(cashbackPct * 100) / 100)
				},
				{
					chave: "fidelidade_teto_lucro_app_pct",
					valor: String(Math.round(tetoLucroPct * 100) / 100)
				},
				{
					chave: "fidelidade_minimo_resgate",
					valor: String(Math.round(minResgate * 100) / 100)
				}
			] })
		}), "Regras do Programa de Fidelidade salvas com trava anti-prejuízo!");
	};
	const [saldoAuditBusy, setSaldoAuditBusy] = (0, import_react.useState)(false);
	const [saldoAuditZerarAbusadores, setSaldoAuditZerarAbusadores] = (0, import_react.useState)(false);
	const [saldoAuditResult, setSaldoAuditResult] = (0, import_react.useState)(null);
	const handleRunSaldoAudit = async (dryRun) => {
		if (saldoAuditBusy) return;
		setSaldoAuditBusy(true);
		try {
			const execAudit = () => apiFetch("/api/adm/clientes/auditar-saldo-retroativo", {
				method: "POST",
				body: JSON.stringify({
					dryRun,
					zerarAbusadores: saldoAuditZerarAbusadores
				})
			});
			const res = dryRun ? await execAudit() : await runAdmCall(execAudit);
			if (!res) return;
			setSaldoAuditResult(res);
			if (!dryRun) onNotify("ok", res.totalClientesAfetados > 0 ? `Correção aplicada em ${res.totalClientesAfetados} cliente(s): ${formatBRL(res.totalValorCorrigido)} descontados retroativamente.` : "Nenhum saldo pendente de correção encontrado.");
			else onNotify("ok", res.totalClientesAfetados > 0 ? `Auditoria encontrou ${res.totalPedidosSemBaixa} pedido(s) sem baixa em ${res.totalClientesAfetados} cliente(s).` : "Tudo certo! Nenhum pedido antigo sem baixa de saldo foi encontrado.");
		} catch (err) {
			onNotify("err", err instanceof Error ? err.message : "Erro ao auditar/corrigir saldos retroativos.");
		} finally {
			setSaldoAuditBusy(false);
		}
	};
	const savedAjuste = (0, import_react.useMemo)(() => parseCaixaAjusteFinanceiro(data.configuracoes), [data.configuracoes]);
	const [ajusteForm, setAjusteForm] = (0, import_react.useState)(savedAjuste);
	(0, import_react.useEffect)(() => {
		setAjusteForm(savedAjuste);
	}, [savedAjuste]);
	const movimentacoes = (0, import_react.useMemo)(() => parseCaixaMovimentacoes(data.configuracoes), [data.configuracoes]);
	const caixaResetAtIso = (0, import_react.useMemo)(() => parseCaixaResetAtIso(data.configuracoes), [data.configuracoes]);
	const caixaResetAtMs = (0, import_react.useMemo)(() => parseCaixaResetAtMs(data.configuracoes), [data.configuracoes]);
	const activeCaixaPedidos = (0, import_react.useMemo)(() => {
		if (caixaResetAtMs <= 0) return data.pedidos;
		return data.pedidos.filter((p) => {
			const pMs = Date.parse(p.createdAt || "");
			return !Number.isFinite(pMs) || pMs > caixaResetAtMs;
		});
	}, [data.pedidos, caixaResetAtMs]);
	const lojasById = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const l of data.lojas) map.set(l.id, l);
		return map;
	}, [data.lojas]);
	const refundedPedidoIds = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		for (const m of movimentacoes) if (m.tipo === "DEVOLUCAO_CLIENTE" && m.pedidoId) set.add(m.pedidoId);
		return set;
	}, [movimentacoes]);
	const pedidosByIdAll = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const p of data.pedidos) map.set(p.id, p);
		return map;
	}, [data.pedidos]);
	const persistedEntradaPedidoIds = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		for (const m of movimentacoes) if ((m.tipo === "ENTRADA_PEDIDO" || m.tipo === "A_RECEBER_ENTREGADOR") && m.pedidoId) {
			const linked = pedidosByIdAll.get(Number(m.pedidoId));
			if (linked && linked.status === "CANCELADO" && !(m.tipo === "ENTRADA_PEDIDO" && didPedidoReceiveOnlinePayment(linked))) continue;
			set.add(Number(m.pedidoId));
		}
		return set;
	}, [movimentacoes, pedidosByIdAll]);
	const invalidUnpaidRefundMovs = (0, import_react.useMemo)(() => {
		const paidEntradaIds = /* @__PURE__ */ new Set();
		for (const m of movimentacoes) if (m.tipo === "ENTRADA_PEDIDO" && m.pedidoId) paidEntradaIds.add(Number(m.pedidoId));
		return movimentacoes.filter((m) => {
			if (m.tipo !== "DEVOLUCAO_CLIENTE") return false;
			const linked = m.pedidoId ? pedidosByIdAll.get(Number(m.pedidoId)) : void 0;
			if (!linked) return !m.pedidoId || !paidEntradaIds.has(Number(m.pedidoId));
			const elig = getPedidoRefundEligibility(linked);
			if (!elig.wasPaid) return true;
			if (linked.status === "CANCELADO" && !elig.canRefund) return true;
			return false;
		});
	}, [movimentacoes, pedidosByIdAll]);
	const unmigratedPaidOrdersCount = (0, import_react.useMemo)(() => {
		let count = 0;
		for (const p of activeCaixaPedidos) {
			if (p.status === "CANCELADO") continue;
			if (persistedEntradaPedidoIds.has(p.id)) continue;
			if (!isPedidoConfirmedPaid(p)) continue;
			if (getPedidoEffectiveTotalCents(p) <= 0) continue;
			count += 1;
		}
		return count;
	}, [activeCaixaPedidos, persistedEntradaPedidoIds]);
	const metrics = (0, import_react.useMemo)(() => {
		const now = /* @__PURE__ */ new Date();
		const nowMs = now.getTime();
		let totalVendidoBrutoCents = 0;
		let totalTaxaAppCents = 0;
		let lucroHojeCents = 0;
		let lucroSemanaCents = 0;
		let lucroMesCents = 0;
		let entradasPedidosEmCaixaCents = 0;
		let aReceberEntregadorCents = 0;
		let recebimentosExtrasCents = 0;
		let saidasPagamentosCents = 0;
		let devolucoesCents = 0;
		let perdaNaoRecuperadaDevolucaoTotalCents = 0;
		let custoFidelidadeResgatesCents = 0;
		let custoBonificacoesSaldosCents = 0;
		const pedidosById = pedidosByIdAll;
		for (const m of movimentacoes) {
			const valCents = Math.max(0, toCents(m.valor));
			const profitAdjCents = getCaixaProfitAdjustmentCents(m);
			if (profitAdjCents !== 0) {
				if (m.tipo === "RESGATE_FIDELIDADE") custoFidelidadeResgatesCents += valCents;
				else custoBonificacoesSaldosCents -= profitAdjCents;
				if (isInPeriod(m.dataHora, "HOJE", nowMs)) lucroHojeCents += profitAdjCents;
				if (isInPeriod(m.dataHora, "7D", nowMs)) lucroSemanaCents += profitAdjCents;
				if (isSameCalendarMonth(m.dataHora, now)) lucroMesCents += profitAdjCents;
			}
			if (isCaixaSaldoCompromissoTipo(m.tipo)) continue;
			if (m.tipo === "ENTRADA_PEDIDO") {
				const linkedP = m.pedidoId ? pedidosById.get(Number(m.pedidoId)) : void 0;
				if (linkedP && linkedP.status === "CANCELADO" && !didPedidoReceiveOnlinePayment(linkedP)) continue;
				entradasPedidosEmCaixaCents += valCents;
				if (!linkedP || linkedP.status !== "CANCELADO") totalVendidoBrutoCents += valCents;
			} else if (m.tipo === "A_RECEBER_ENTREGADOR") {
				const linkedP = m.pedidoId ? pedidosById.get(Number(m.pedidoId)) : void 0;
				if (linkedP && linkedP.status === "CANCELADO") continue;
				aReceberEntregadorCents += valCents;
				totalVendidoBrutoCents += valCents;
			} else if (m.direcao === "ENTRADA") recebimentosExtrasCents += valCents;
			else if (m.direcao === "SAIDA") saidasPagamentosCents += valCents;
			else if (m.direcao === "DEVOLUCAO") {
				devolucoesCents += valCents;
				const linkedPedido = m.pedidoId ? pedidosById.get(Number(m.pedidoId)) : void 0;
				const perdaAppExtraCents = getDevolucaoUnrecoveredLossCents(m, linkedPedido);
				perdaNaoRecuperadaDevolucaoTotalCents += perdaAppExtraCents;
				if (perdaAppExtraCents > 0) {
					if (isInPeriod(m.dataHora, "HOJE", nowMs)) lucroHojeCents -= perdaAppExtraCents;
					if (isInPeriod(m.dataHora, "7D", nowMs)) lucroSemanaCents -= perdaAppExtraCents;
					if (isSameCalendarMonth(m.dataHora, now)) lucroMesCents -= perdaAppExtraCents;
				}
			}
		}
		for (const p of activeCaixaPedidos) {
			if (p.status === "CANCELADO") {
				if (!persistedEntradaPedidoIds.has(p.id) && didPedidoReceiveOnlinePayment(p)) entradasPedidosEmCaixaCents += getPedidoRefundEligibility(p).paidInCaixaCents;
				continue;
			}
			if (!isPedidoConfirmedPaid(p)) continue;
			const brutoCents = getPedidoEffectiveTotalCents(p);
			if (!persistedEntradaPedidoIds.has(p.id) && brutoCents > 0) {
				totalVendidoBrutoCents += brutoCents;
				if (isPedidoCashInDriverHand(p)) aReceberEntregadorCents += brutoCents;
				else entradasPedidosEmCaixaCents += brutoCents;
			}
			const isRefunded = p.status === "DEVOLVIDO" || refundedPedidoIds.has(p.id);
			if (p.status !== "NAO_DEVOLVIDO" && !isRefunded) {
				const appCents = Math.max(0, toCents(p.valorApp));
				totalTaxaAppCents += appCents;
				if (isInPeriod(p.createdAt, "HOJE", nowMs)) lucroHojeCents += appCents;
				if (isInPeriod(p.createdAt, "7D", nowMs)) lucroSemanaCents += appCents;
				if (isSameCalendarMonth(p.createdAt, now)) lucroMesCents += appCents;
			}
		}
		const totalPagarLojistasCents = data.lojas.reduce((sum, l) => sum + Math.max(0, toCents(l.saldoReceber)), 0);
		const totalPagarEntregadoresCents = data.entregadores.reduce((sum, e) => sum + Math.max(0, toCents(e.saldoReceber)), 0);
		const entradasCents = entradasPedidosEmCaixaCents + recebimentosExtrasCents;
		const saldoEmCaixaCents = entradasCents - saidasPagamentosCents - devolucoesCents;
		const lucroLiquidoTotalCents = totalTaxaAppCents - perdaNaoRecuperadaDevolucaoTotalCents - custoFidelidadeResgatesCents - custoBonificacoesSaldosCents;
		return {
			lucroHojeCents,
			lucroSemanaCents,
			lucroMesCents,
			lucroLiquidoTotalCents,
			totalVendidoBrutoCents,
			totalTaxaAppCents,
			custoFidelidadeResgatesCents,
			custoBonificacoesSaldosCents,
			totalPagarLojistasCents,
			totalPagarEntregadoresCents,
			totalDevolucoesCents: devolucoesCents,
			entradasCents,
			aReceberEntregadorCents,
			saidasCents: saidasPagamentosCents,
			saldoEmCaixaCents
		};
	}, [
		activeCaixaPedidos,
		data.lojas,
		data.entregadores,
		movimentacoes,
		refundedPedidoIds,
		persistedEntradaPedidoIds,
		pedidosByIdAll
	]);
	const { lojaCustomerPayMap, driverCustomerPayMap } = (0, import_react.useMemo)(() => {
		const lojaMap = /* @__PURE__ */ new Map();
		const driverMap = /* @__PURE__ */ new Map();
		const empty = () => ({
			totalClientePagoCents: 0,
			totalEmCaixaCents: 0,
			totalDinheiroEntregadorCents: 0,
			confirmedCount: 0,
			unconfirmedCount: 0,
			jaEntrouNoCaixa: false,
			somenteDinheiro: false,
			recentOrders: []
		});
		const sortedPedidos = [...activeCaixaPedidos].sort((a, b) => Date.parse(b.createdAt || "") - Date.parse(a.createdAt || ""));
		const record = (map, keyId, p) => {
			const cur = map.get(keyId) ?? empty();
			const confirmed = isPedidoConfirmedPaid(p);
			const isCash = isPedidoCashInDriverHand(p);
			const totalCents = getPedidoEffectiveTotalCents(p);
			const entrouNoCaixa = confirmed && !isCash;
			if (confirmed) {
				cur.confirmedCount += 1;
				cur.totalClientePagoCents += totalCents;
				if (isCash) cur.totalDinheiroEntregadorCents += totalCents;
				else cur.totalEmCaixaCents += totalCents;
			} else cur.unconfirmedCount += 1;
			if (cur.recentOrders.length < 6) cur.recentOrders.push({
				pedidoId: p.id,
				clienteNome: String(p.clienteNome || "Cliente").trim() || "Cliente",
				valorTotalCents: totalCents,
				formaPagamento: formatCaixaFormaFromPedido(p),
				confirmed,
				entrouNoCaixa,
				isCash
			});
			cur.jaEntrouNoCaixa = cur.totalEmCaixaCents > 0;
			cur.somenteDinheiro = cur.confirmedCount > 0 && cur.totalEmCaixaCents === 0 && cur.totalDinheiroEntregadorCents > 0;
			map.set(keyId, cur);
		};
		for (const p of sortedPedidos) {
			if (p.status === "CANCELADO") continue;
			record(lojaMap, p.lojaId, p);
			if (p.entregadorId) record(driverMap, p.entregadorId, p);
		}
		return {
			lojaCustomerPayMap: lojaMap,
			driverCustomerPayMap: driverMap
		};
	}, [activeCaixaPedidos]);
	const lastPayByLojaId = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const m of movimentacoes) if (m.tipo === "PAGAMENTO_LOJA" && m.alvoId && !map.has(m.alvoId)) map.set(m.alvoId, m);
		return map;
	}, [movimentacoes]);
	const lastPayByDriverId = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const m of movimentacoes) if (m.tipo === "PAGAMENTO_ENTREGADOR" && m.alvoId && !map.has(m.alvoId)) map.set(m.alvoId, m);
		return map;
	}, [movimentacoes]);
	const driverEarningsBreakdown = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const p of activeCaixaPedidos) {
			if (!p.entregadorId || p.status === "CANCELADO") continue;
			const cur = map.get(p.entregadorId) ?? {
				corridas: 0,
				entregasCents: 0,
				gorjetasCents: 0
			};
			cur.corridas += 1;
			cur.entregasCents += Math.max(0, toCents(p.valorEntregador));
			cur.gorjetasCents += Math.max(0, toCents(p.gorjetaEntregador));
			map.set(p.entregadorId, cur);
		}
		return map;
	}, [activeCaixaPedidos]);
	const cidadesLojas = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		for (const l of data.lojas) {
			const c = String(l.cidade ?? "").trim();
			if (c) set.add(c);
		}
		return Array.from(set).sort((a, b) => a.localeCompare(b, "pt-BR"));
	}, [data.lojas]);
	const filteredLojistas = (0, import_react.useMemo)(() => {
		const q = normStr$1(lojaSearch);
		const nowMs = Date.now();
		return data.lojas.filter((l) => {
			const aReceberCents = Math.max(0, toCents(l.saldoReceber));
			const pagoCents = Math.max(0, toCents(l.totalPago));
			if (lojaStatusFilter === "A_PAGAR" && aReceberCents <= 0) return false;
			if (lojaStatusFilter === "PAGOS" && pagoCents <= 0 && !lastPayByLojaId.has(l.id)) return false;
			if (lojaCityFilter !== "TODAS" && normStr$1(l.cidade) !== normStr$1(lojaCityFilter)) return false;
			if (q) {
				if (!normStr$1(`${l.nome} ${l.cidade} ${l.email} ${l.chavePix}`).includes(q)) return false;
			}
			if (lojaPeriodFilter !== "TODOS") {
				const lastPay = lastPayByLojaId.get(l.id);
				const hasPedidoInPeriod = activeCaixaPedidos.some((p) => p.lojaId === l.id && isInPeriod(p.createdAt, lojaPeriodFilter, nowMs));
				const hasPayInPeriod = Boolean(lastPay && isInPeriod(lastPay.dataHora, lojaPeriodFilter, nowMs));
				if (!hasPedidoInPeriod && !hasPayInPeriod) return false;
			}
			return true;
		}).sort((a, b) => toCents(b.saldoReceber) - toCents(a.saldoReceber));
	}, [
		data.lojas,
		activeCaixaPedidos,
		lojaSearch,
		lojaStatusFilter,
		lojaCityFilter,
		lojaPeriodFilter,
		lastPayByLojaId
	]);
	const filteredLojistaPagamentos = (0, import_react.useMemo)(() => {
		const q = normStr$1(lojaSearch);
		const nowMs = Date.now();
		return movimentacoes.filter((m) => {
			if (m.tipo !== "PAGAMENTO_LOJA") return false;
			if (lojaCityFilter !== "TODAS" && normStr$1(m.cidade) !== normStr$1(lojaCityFilter)) return false;
			if (!isInPeriod(m.dataHora, lojaPeriodFilter, nowMs)) return false;
			if (q) {
				if (!normStr$1(`${m.paraQuem} ${m.cidade} ${m.motivo} ${m.formaPagamento}`).includes(q)) return false;
			}
			return true;
		});
	}, [
		movimentacoes,
		lojaSearch,
		lojaCityFilter,
		lojaPeriodFilter
	]);
	const filteredEntregadores = (0, import_react.useMemo)(() => {
		const q = normStr$1(driverSearch);
		const nowMs = Date.now();
		return data.entregadores.filter((e) => {
			const aReceberCents = Math.max(0, toCents(e.saldoReceber));
			const pagoCents = Math.max(0, toCents(e.totalPago));
			if (driverStatusFilter === "A_PAGAR" && aReceberCents <= 0) return false;
			if (driverStatusFilter === "PAGOS" && pagoCents <= 0 && !lastPayByDriverId.has(e.id)) return false;
			if (q) {
				if (!normStr$1(`${e.nome} ${e.cidade} ${e.email} ${e.pix} ${e.telefone}`).includes(q)) return false;
			}
			if (driverPeriodFilter !== "TODOS") {
				const lastPay = lastPayByDriverId.get(e.id);
				const hasPedidoInPeriod = activeCaixaPedidos.some((p) => p.entregadorId === e.id && isInPeriod(p.createdAt, driverPeriodFilter, nowMs));
				const hasPayInPeriod = Boolean(lastPay && isInPeriod(lastPay.dataHora, driverPeriodFilter, nowMs));
				if (!hasPedidoInPeriod && !hasPayInPeriod) return false;
			}
			return true;
		}).sort((a, b) => toCents(b.saldoReceber) - toCents(a.saldoReceber));
	}, [
		data.entregadores,
		activeCaixaPedidos,
		driverSearch,
		driverStatusFilter,
		driverPeriodFilter,
		lastPayByDriverId
	]);
	const filteredDriverPagamentos = (0, import_react.useMemo)(() => {
		const q = normStr$1(driverSearch);
		const nowMs = Date.now();
		return movimentacoes.filter((m) => {
			if (m.tipo !== "PAGAMENTO_ENTREGADOR") return false;
			if (!isInPeriod(m.dataHora, driverPeriodFilter, nowMs)) return false;
			if (q) {
				if (!normStr$1(`${m.paraQuem} ${m.motivo} ${m.formaPagamento}`).includes(q)) return false;
			}
			return true;
		});
	}, [
		movimentacoes,
		driverSearch,
		driverPeriodFilter
	]);
	const pedidosDevolucao = (0, import_react.useMemo)(() => {
		const q = normStr$1(devolucaoSearch);
		return activeCaixaPedidos.filter((p) => {
			const alreadyRefunded = p.status === "DEVOLVIDO" || refundedPedidoIds.has(p.id);
			const elig = getPedidoRefundEligibility(p);
			const isPending = !alreadyRefunded && elig.isPendingRefund;
			if (devolucaoFilter === "PENDENTES" && !isPending) return false;
			if (devolucaoFilter === "DEVOLVIDOS" && !alreadyRefunded) return false;
			if (devolucaoFilter === "TODOS" && !alreadyRefunded && !elig.canRefund) return false;
			if (q) {
				const lojaNome = lojasById.get(p.lojaId)?.nome ?? "";
				if (!normStr$1(`#${p.id} ${p.clienteNome} ${lojaNome} ${p.status}`).includes(q)) return false;
			}
			return true;
		});
	}, [
		activeCaixaPedidos,
		devolucaoFilter,
		devolucaoSearch,
		refundedPedidoIds,
		lojasById
	]);
	const pendingDevolucoesCount = (0, import_react.useMemo)(() => activeCaixaPedidos.filter((p) => {
		if (p.status === "DEVOLVIDO" || refundedPedidoIds.has(p.id)) return false;
		return getPedidoRefundEligibility(p).isPendingRefund;
	}).length, [activeCaixaPedidos, refundedPedidoIds]);
	const extratoRows = (0, import_react.useMemo)(() => {
		const rows = [];
		for (const m of movimentacoes) {
			const isCashAReceber = m.tipo === "A_RECEBER_ENTREGADOR";
			const tipoLabel = formatCaixaMovimentacaoTipoLabel(m.tipo);
			const isBonusCompromisso = m.tipo === "BONUS_SALDO_LOJA" || m.tipo === "BONUS_SALDO_ENTREGADOR";
			const isEstornoCompromisso = m.tipo === "AJUSTE_SALDO_LOJA" || m.tipo === "AJUSTE_SALDO_ENTREGADOR";
			const clienteInfo = m.clienteNome && m.valorClientePago ? `Cliente ${m.clienteNome} pagou ${formatBRL(m.valorClientePago)}` : isBonusCompromisso ? "Contabilizado no saldo a receber e abatido do Lucro do App (sai do Caixa físico ao pagar o Pix)" : isEstornoCompromisso ? "Ajustado no saldo a receber e recomposto no Lucro do App" : m.tipo === "BONUS_SALDO_CLIENTE" ? "Abatido imediatamente do Caixa e do Lucro do App" : m.tipo === "AJUSTE_SALDO_CLIENTE" ? "Estornado ao Caixa e recomposto no Lucro do App" : void 0;
			rows.push({
				id: m.id,
				dataHora: m.dataHora,
				tipoLabel,
				direcao: isCashAReceber ? "A_RECEBER" : m.direcao,
				quemFez: m.quemFez || "ADM",
				paraQuem: m.paraQuem,
				formaPagamento: m.formaPagamento,
				motivo: m.motivo,
				clienteInfo,
				valorCents: Math.max(0, toCents(m.valor)),
				pedidoId: m.pedidoId ?? extractPedidoIdFromText(m.motivo)
			});
		}
		for (const p of activeCaixaPedidos) {
			if (persistedEntradaPedidoIds.has(p.id)) continue;
			if (!isPedidoConfirmedPaid(p)) continue;
			const brutoCents = getPedidoEffectiveTotalCents(p);
			if (brutoCents <= 0) continue;
			const lojaNome = lojasById.get(p.lojaId)?.nome || `Loja #${p.lojaId}`;
			const isCash = isPedidoCashInDriverHand(p);
			const clienteNome = p.clienteNome || "Cliente";
			rows.push({
				id: `pedido-${p.id}`,
				dataHora: p.createdAt,
				tipoLabel: isCash ? "A receber do entregador" : "Entrada (Pedido Pago)",
				direcao: isCash ? "A_RECEBER" : "ENTRADA",
				quemFez: clienteNome,
				paraQuem: isCash ? `Entregador / ${lojaNome}` : `Caixa BTMFood / ${lojaNome}`,
				formaPagamento: formatCaixaFormaFromPedido(p),
				motivo: isCash ? `A receber do entregador - Pedido #${p.id} - Cliente ${clienteNome} - ${formatBRL(brutoCents / 100)}` : `Entrada - Pedido #${p.id} - Cliente ${clienteNome} - ${formatBRL(brutoCents / 100)}`,
				clienteInfo: `Cliente ${clienteNome} pagou ${formatBRL(brutoCents / 100)}`,
				valorCents: brutoCents,
				pedidoId: p.id
			});
		}
		rows.sort((a, b) => Date.parse(b.dataHora || "") - Date.parse(a.dataHora || ""));
		const q = normStr$1(extratoSearch);
		const nowMs = Date.now();
		return rows.filter((r) => {
			if (extratoDirFilter !== "TODOS" && r.direcao !== extratoDirFilter) return false;
			if (!isInPeriod(r.dataHora, extratoPeriodFilter, nowMs)) return false;
			if (q) {
				if (!normStr$1(`${r.tipoLabel} ${r.quemFez} ${r.paraQuem} ${r.formaPagamento} ${r.motivo} ${r.clienteInfo ?? ""}`).includes(q)) return false;
			}
			return true;
		});
	}, [
		activeCaixaPedidos,
		movimentacoes,
		persistedEntradaPedidoIds,
		lojasById,
		extratoDirFilter,
		extratoPeriodFilter,
		extratoSearch
	]);
	const handleMigrarEntradasAntigas = async () => {
		const res = await runAdmCall(() => apiFetch("/api/adm/caixa/migrar-entradas", {
			method: "POST",
			body: JSON.stringify({ admNome })
		}));
		if (res) {
			if (res.migrados > 0) onNotify("ok", `${res.migrados} pedido(s) antigo(s) migrado(s) para Entradas do Caixa (${formatBRL(res.totalMigrado)})!`);
			else onNotify("ok", "Todos os pedidos pagos já estão registrados como Entradas no Caixa.");
		}
	};
	const openPayModal = (tipo, target) => {
		const saldoCents = Math.max(0, toCents(target.saldoReceber));
		const maxPayableCents = Math.max(0, Math.min(saldoCents, metrics.saldoEmCaixaCents));
		setPayModal({
			tipo,
			id: target.id,
			nome: target.nome,
			cidade: target.cidade,
			chavePix: normalizeValidPixKey(target.chavePix ?? target.pix ?? ""),
			saldoReceberCents: saldoCents
		});
		setPayValorInput(((maxPayableCents > 0 ? maxPayableCents : saldoCents) / 100).toFixed(2).replace(".", ","));
		setPayForma("Pix");
		setPayMotivo(tipo === "LOJA" ? `Saída - Repasse Lojista (${target.nome})` : `Saída - Repasse Entregador (${target.nome})`);
		setPayPinInput("");
	};
	const payInFlightRef = (0, import_react.useRef)(false);
	const refundInFlightRef = (0, import_react.useRef)(false);
	const reverseRefundInFlightRef = (0, import_react.useRef)(false);
	const receiveDebtInFlightRef = (0, import_react.useRef)(false);
	const openReceiveDebtModal = (tipo, target) => {
		const devCents = Math.max(0, toCents(target.saldoDevedor));
		setReceiveDebtModal({
			tipo,
			id: target.id,
			nome: target.nome,
			cidade: target.cidade,
			saldoDevedorCents: devCents
		});
		setReceiveDebtValorInput((devCents / 100).toFixed(2).replace(".", ","));
		setReceiveDebtForma("Pix");
		setReceiveDebtMotivo(tipo === "LOJA" ? `Recebimento de débito - Lojista (${target.nome})` : `Recebimento de débito - Entregador (${target.nome})`);
		setReceiveDebtPinInput("");
	};
	const handleConfirmReceiveDebt = async (e) => {
		e.preventDefault();
		if (!receiveDebtModal || receiveDebtInFlightRef.current) return;
		const parsedValor = Number(receiveDebtValorInput.replace(/\./g, "").replace(",", ".").trim());
		if (!Number.isFinite(parsedValor) || parsedValor <= 0) {
			onNotify("err", "Informe um valor válido maior que zero.");
			return;
		}
		const cleanPin = receiveDebtPinInput.replace(/\D/g, "");
		if (cleanPin.length !== 4) {
			onNotify("err", "Digite o PIN de 4 dígitos para confirmar o recebimento.");
			return;
		}
		receiveDebtInFlightRef.current = true;
		try {
			if (await runAdmCall(() => apiFetch("/api/adm/caixa/receber-debito", {
				method: "POST",
				body: JSON.stringify({
					tipo: receiveDebtModal.tipo,
					id: receiveDebtModal.id,
					valor: parsedValor,
					formaPagamento: receiveDebtForma,
					motivo: receiveDebtMotivo.trim(),
					admNome,
					pin: cleanPin
				})
			}), `Recebimento de ${formatBRL(parsedValor)} via ${receiveDebtForma} lançado como ENTRADA no Caixa!`)) {
				setReceiveDebtPinInput("");
				setReceiveDebtModal(null);
			}
		} finally {
			receiveDebtInFlightRef.current = false;
		}
	};
	const handleConfirmPay = async (e) => {
		e.preventDefault();
		if (!payModal || payInFlightRef.current) return;
		const parsedValor = Number(payValorInput.replace(/\./g, "").replace(",", ".").trim());
		if (!Number.isFinite(parsedValor) || parsedValor <= 0) {
			onNotify("err", "Informe um valor válido maior que zero.");
			return;
		}
		const cleanPin = payPinInput.replace(/\D/g, "");
		if (cleanPin.length !== 4) {
			onNotify("err", "Digite o PIN de 4 dígitos para confirmar o pagamento.");
			return;
		}
		payInFlightRef.current = true;
		try {
			if (await runAdmCall(() => apiFetch("/api/adm/caixa/pagar", {
				method: "POST",
				body: JSON.stringify({
					tipo: payModal.tipo,
					id: payModal.id,
					valor: parsedValor,
					formaPagamento: payForma,
					motivo: payMotivo.trim(),
					admNome,
					pin: cleanPin
				})
			}), `Pagamento de ${formatBRL(parsedValor)} via ${payForma} registrado como PAGO!`)) {
				setPayPinInput("");
				setPayModal(null);
			}
		} finally {
			payInFlightRef.current = false;
		}
	};
	const openRefundModal = (pedido) => {
		const elig = getPedidoRefundEligibility(pedido);
		if (!elig.canRefund || elig.refundableCents <= 0) {
			onNotify("err", elig.blockedReason || "Este pedido não teve pagamento concluído pelo cliente e não pode gerar devolução.");
			return;
		}
		setRefundModalPedido(pedido);
		setRefundValorInput((elig.refundableCents / 100).toFixed(2).replace(".", ","));
		setRefundForma("Pix");
		setRefundMotivo("");
		setRefundPinInput("");
	};
	const handleConfirmRefund = async (e) => {
		e.preventDefault();
		if (!refundModalPedido || refundInFlightRef.current) return;
		const elig = getPedidoRefundEligibility(refundModalPedido);
		if (!elig.canRefund || elig.refundableCents <= 0) {
			onNotify("err", elig.blockedReason || "Este pedido não teve pagamento concluído pelo cliente e não pode gerar devolução.");
			setRefundModalPedido(null);
			return;
		}
		const parsedValor = Number(refundValorInput.replace(/\./g, "").replace(",", ".").trim());
		if (!Number.isFinite(parsedValor) || parsedValor <= 0) {
			onNotify("err", "Informe um valor de devolução maior que zero.");
			return;
		}
		if (toCents(parsedValor) > elig.refundableCents) {
			onNotify("err", `O valor máximo elegível para devolução neste pedido é ${formatBRL(elig.refundableCents / 100)}.`);
			return;
		}
		if (refundMotivo.trim().length < 3) {
			onNotify("err", "Informe o motivo da devolução para o cliente.");
			return;
		}
		const cleanPin = refundPinInput.replace(/\D/g, "");
		if (cleanPin.length !== 4) {
			onNotify("err", "Digite o PIN de 4 dígitos para confirmar a devolução.");
			return;
		}
		refundInFlightRef.current = true;
		try {
			if (await runAdmCall(() => apiFetch("/api/adm/caixa/devolver-cliente", {
				method: "POST",
				body: JSON.stringify({
					pedidoId: refundModalPedido.id,
					valor: parsedValor,
					formaDevolucao: refundForma,
					motivo: refundMotivo.trim(),
					admNome,
					pin: cleanPin
				})
			}), `Devolução de ${formatBRL(parsedValor)} (${refundForma}) registrada e abatida do lojista e entregador!`)) {
				setRefundPinInput("");
				setRefundModalPedido(null);
			}
		} finally {
			refundInFlightRef.current = false;
		}
	};
	const handleConfirmReverseInvalidRefund = async (e) => {
		e.preventDefault();
		if (!reverseRefundModal || reverseRefundInFlightRef.current) return;
		const cleanPin = reverseRefundPinInput.replace(/\D/g, "");
		if (cleanPin.length !== 4) {
			onNotify("err", "Digite o PIN de 4 dígitos para remover esta devolução indevida.");
			return;
		}
		reverseRefundInFlightRef.current = true;
		try {
			if (await runAdmCall(() => apiFetch("/api/adm/caixa/estornar-devolucao-indevida", {
				method: "POST",
				body: JSON.stringify({
					movId: reverseRefundModal.id,
					pedidoId: reverseRefundModal.pedidoId ?? void 0,
					admNome,
					pin: cleanPin
				})
			}), `Devolução indevida de ${formatBRL(reverseRefundModal.valor)} removida! Saldo do Caixa restaurado.`)) {
				setReverseRefundPinInput("");
				setReverseRefundModal(null);
			}
		} finally {
			reverseRefundInFlightRef.current = false;
		}
	};
	const handleChangeCaixaPin = async (e) => {
		e.preventDefault();
		const cur = pinAtualInput.replace(/\D/g, "");
		const next = pinNovoInput.replace(/\D/g, "");
		const conf = pinConfirmInput.replace(/\D/g, "");
		if (cur.length !== 4) {
			onNotify("err", "Informe o PIN atual de 4 dígitos.");
			return;
		}
		if (next.length !== 4) {
			onNotify("err", "O novo PIN deve conter exatamente 4 dígitos numéricos.");
			return;
		}
		if (next !== conf) {
			onNotify("err", "A confirmação do novo PIN não confere.");
			return;
		}
		if (await runAdmCall(() => apiFetch("/api/adm/caixa/pin", {
			method: "POST",
			body: JSON.stringify({
				currentPin: cur,
				newPin: next,
				confirmPin: conf,
				admNome
			})
		}), "PIN de pagamento do Caixa alterado com sucesso!")) {
			setPinAtualInput("");
			setPinNovoInput("");
			setPinConfirmInput("");
		}
	};
	const handleSaveAjusteGeral = async (e) => {
		e.preventDefault();
		const cleanConfig = {
			taxaEntregaPadrao: Math.max(0, Math.round(ajusteForm.taxaEntregaPadrao * 100) / 100),
			valorMinimoPedido: Math.max(0, Math.round(ajusteForm.valorMinimoPedido * 100) / 100),
			taxaCancelamento: Math.max(0, Math.round(ajusteForm.taxaCancelamento * 100) / 100),
			formasPagamentoAceitas: {
				pix: Boolean(ajusteForm.formasPagamentoAceitas.pix),
				cartao: Boolean(ajusteForm.formasPagamentoAceitas.cartao),
				dinheiro: Boolean(ajusteForm.formasPagamentoAceitas.dinheiro),
				saldo: Boolean(ajusteForm.formasPagamentoAceitas.saldo)
			},
			repasseModo: ajusteForm.repasseModo === "AUTOMATICO" ? "AUTOMATICO" : "MANUAL",
			repassePrazoDias: Math.max(1, Math.min(60, Math.round(ajusteForm.repassePrazoDias || 7)))
		};
		await runAdmCall(() => apiFetch("/api/configuracoes", {
			method: "POST",
			body: JSON.stringify({ items: [{
				chave: CAIXA_AJUSTE_FINANCEIRO_CONFIG_KEY,
				valor: JSON.stringify(cleanConfig)
			}] })
		}), "Ajustes financeiros salvos com sucesso!");
	};
	const handleSaveCoverageKm = async (e) => {
		e.preventDefault();
		const entKm = Number(raioEntregadorKmInput.replace(",", ".").trim());
		const cobKm = Number(coberturaEntregaKmInput.replace(",", ".").trim());
		const bikeKm = normalizeVehicleCoverageKm(veiculoKmBicicletaInput);
		const ebikeKm = normalizeVehicleCoverageKm(veiculoKmBikeEletricaInput);
		const motoKm = normalizeVehicleCoverageKm(veiculoKmMotoInput);
		const carroKm = normalizeVehicleCoverageKm(veiculoKmCarroInput);
		if (!Number.isFinite(entKm) || entKm < 1 || entKm > 100) {
			onNotify("err", "Informe uma distância válida para o entregador entre 1 e 100 km.");
			return;
		}
		if (!Number.isFinite(cobKm) || cobKm < 1 || cobKm > 100) {
			onNotify("err", "Informe uma distância de cobertura válida entre 1 e 100 km.");
			return;
		}
		if (bikeKm === null || ebikeKm === null || motoKm === null || carroKm === null) {
			onNotify("err", "Informe um alcance válido entre 0,5 e 100 km para Bicicleta, Bike elétrica, Moto e Carro.");
			return;
		}
		const cleanPin = coveragePinInput.replace(/\D/g, "").trim();
		if (!/^\d{4}$/.test(cleanPin)) {
			onNotify("err", "Informe o PIN ADM de 4 dígitos para salvar a distância de cobertura.");
			return;
		}
		const roundedEnt = Math.round(entKm * 10) / 10;
		const roundedCob = Math.round(cobKm * 10) / 10;
		if (await runAdmCall(() => apiFetch("/api/configuracoes", {
			method: "POST",
			body: JSON.stringify({
				pin: cleanPin,
				items: [
					{
						chave: "raio_entregador_km",
						valor: String(roundedEnt)
					},
					{
						chave: "cobertura_entrega_km",
						valor: String(roundedCob)
					},
					{
						chave: "veiculo_km_bicicleta",
						valor: String(bikeKm)
					},
					{
						chave: "veiculo_km_bike_eletrica",
						valor: String(ebikeKm)
					},
					{
						chave: "veiculo_km_moto",
						valor: String(motoKm)
					},
					{
						chave: "veiculo_km_carro",
						valor: String(carroKm)
					}
				]
			})
		}), `Cobertura atualizada: teto ${roundedEnt} km · radar ${roundedCob} km · Bike ${bikeKm} km · Bike elét. ${ebikeKm} km · Moto ${motoKm} km · Carro ${carroKm} km.`)) setCoveragePinInput("");
	};
	const handleLimparSaldos = async (e) => {
		e.preventDefault();
		if (resetConfirmText.trim().toUpperCase() !== "ZERAR") {
			onNotify("err", "Digite ZERAR no campo de confirmação para limpar os saldos.");
			return;
		}
		const cleanPin = resetPinInput.replace(/\D/g, "").trim();
		if (!/^\d{4}$/.test(cleanPin)) {
			onNotify("err", "Informe o PIN de 4 dígitos do Caixa para confirmar.");
			return;
		}
		if (await runAdmCall(() => apiFetch("/api/adm/caixa/limpar-saldos", {
			method: "POST",
			body: JSON.stringify({
				pin: cleanPin,
				confirmacao: resetConfirmText.trim().toUpperCase(),
				zerarClientes: resetZerarClientes,
				admNome
			})
		}), "Saldos zerados com sucesso! Tudo pronto para começar do zero.")) {
			setResetConfirmText("");
			setResetPinInput("");
			setResetZerarClientes(false);
			setSubTab("RESUMO");
		}
	};
	const totalClientesCreditosCents = (0, import_react.useMemo)(() => data.clientes.reduce((sum, c) => sum + Math.max(0, toCents(c.saldoCreditos)), 0), [data.clientes]);
	const financialAudit = (0, import_react.useMemo)(() => {
		const totalSaldoDevedorLojasCents = data.lojas.reduce((sum, l) => sum + Math.max(0, toCents(l.saldoDevedor)), 0);
		const totalSaldoDevedorEntregadoresCents = data.entregadores.reduce((sum, e) => sum + Math.max(0, toCents(e.saldoDevedor)), 0);
		const totalSaldoDevedorCents = totalSaldoDevedorLojasCents + totalSaldoDevedorEntregadoresCents;
		const totalCompromissosPagarCents = metrics.totalPagarLojistasCents + metrics.totalPagarEntregadoresCents;
		const saldoLiquidoLivreCaixaCents = metrics.saldoEmCaixaCents - totalCompromissosPagarCents;
		const rows = [...activeCaixaPedidos].filter((p) => p.status !== "CANCELADO" && p.status !== "DEVOLVIDO" && p.status !== "NAO_DEVOLVIDO" && isPedidoConfirmedPaid(p)).sort((a, b) => Date.parse(b.createdAt || "") - Date.parse(a.createdAt || "")).map((p) => {
			const audit = auditOrderFinancialSplit(p);
			return {
				pedido: p,
				lojaNome: lojasById.get(p.lojaId)?.nome || `Loja #${p.lojaId}`,
				forma: formatCaixaFormaFromPedido(p),
				subtotalCents: Math.max(0, toCents(p.subtotal)),
				freteCents: Math.max(0, toCents(p.taxaEntrega)),
				cupomCents: Math.max(0, toCents(p.descontoCupom)),
				audit
			};
		});
		const divergentRows = rows.filter((r) => !r.audit.ok);
		const auditedOkCount = rows.length - divergentRows.length;
		const q = normStr$1(planilhaSearch);
		const filteredRows = rows.filter((r) => {
			if (planilhaOnlyDivergent && r.audit.ok) return false;
			if (q) {
				if (!normStr$1(`#${r.pedido.id} ${r.lojaNome} ${r.pedido.clienteNome} ${r.forma} ${r.pedido.status}`).includes(q)) return false;
			}
			return true;
		});
		const totals = filteredRows.reduce((acc, r) => {
			acc.subtotalCents += r.subtotalCents;
			acc.freteCents += r.freteCents;
			acc.cupomCents += r.cupomCents;
			acc.totalClienteCents += r.audit.totalClienteCents;
			acc.valorLojaCents += r.audit.valorLojaCents;
			acc.valorEntregadorCents += r.audit.valorEntregadorCents;
			acc.gorjetaCents += r.audit.gorjetaCents;
			acc.valorAppCents += r.audit.valorAppCents;
			return acc;
		}, {
			subtotalCents: 0,
			freteCents: 0,
			cupomCents: 0,
			totalClienteCents: 0,
			valorLojaCents: 0,
			valorEntregadorCents: 0,
			gorjetaCents: 0,
			valorAppCents: 0
		});
		const loyaltyExpiryMs = Date.now() - 31536e6;
		return {
			totalSaldoDevedorLojasCents,
			totalSaldoDevedorEntregadoresCents,
			totalSaldoDevedorCents,
			totalCompromissosPagarCents,
			saldoLiquidoLivreCaixaCents,
			passivoFidelidadePendenteCents: data.pedidos.reduce((sum, p) => {
				if (p.fidelidadeResgatada) return sum;
				if (!isOrderEligibleForLoyaltyPoints(p, admPlatformRules)) return sum;
				const createdMs = Date.parse(p.createdAt || "");
				if (Number.isFinite(createdMs) && createdMs < loyaltyExpiryMs) return sum;
				return sum + calculateOrderLoyaltyPoints(p, admPlatformRules).pontos;
			}, 0),
			allRowsCount: rows.length,
			auditedOkCount,
			divergentRows,
			filteredRows,
			totals
		};
	}, [
		activeCaixaPedidos,
		admPlatformRules,
		data.pedidos,
		data.lojas,
		data.entregadores,
		lojasById,
		metrics.saldoEmCaixaCents,
		metrics.totalPagarLojistasCents,
		metrics.totalPagarEntregadoresCents,
		planilhaSearch,
		planilhaOnlyDivergent
	]);
	const handleExportPlanilhaCsv = () => {
		const csvCell = (val) => {
			return `"${String(val ?? "").replace(/"/g, "\"\"")}"`;
		};
		const fmtNum = (cents) => fromCents(cents).toFixed(2).replace(".", ",");
		const lines = [[
			"Pedido",
			"Data/Hora",
			"Loja",
			"Cliente",
			"Status",
			"Pagamento",
			"Entrega",
			"Subtotal (R$)",
			"Frete (R$)",
			"Cupom (R$)",
			"Total Cliente (R$)",
			"Repasse Loja (R$)",
			"Repasse Entregador (R$)",
			"Gorjeta (R$)",
			"Taxa BTM (R$)",
			"Diferenca (R$)",
			"Conferencia"
		].map(csvCell).join(";")];
		for (const r of financialAudit.filteredRows) lines.push([
			`#${r.pedido.id}`,
			formatDateTime(r.pedido.createdAt),
			r.lojaNome,
			r.pedido.clienteNome || "Cliente",
			formatOrderStatusLabel(r.pedido.status, r.pedido),
			r.forma,
			r.pedido.tipoEntrega === "RETIRADA" ? "Retirada" : r.pedido.entregadorOrigem === "PROPRIO" ? "Entregador Loja" : "Entregador App",
			fmtNum(r.subtotalCents),
			fmtNum(r.freteCents),
			fmtNum(r.cupomCents),
			fmtNum(r.audit.totalClienteCents),
			fmtNum(r.audit.valorLojaCents),
			fmtNum(r.audit.valorEntregadorCents),
			fmtNum(r.audit.gorjetaCents),
			fmtNum(r.audit.valorAppCents),
			fmtNum(r.audit.diferencaCents),
			r.audit.ok ? "OK (Fecha 100%)" : r.audit.motivo || "Divergente"
		].map(csvCell).join(";"));
		const t = financialAudit.totals;
		lines.push([
			"TOTAL",
			`${financialAudit.filteredRows.length} pedido(s)`,
			"",
			"",
			"",
			"",
			"",
			fmtNum(t.subtotalCents),
			fmtNum(t.freteCents),
			fmtNum(t.cupomCents),
			fmtNum(t.totalClienteCents),
			fmtNum(t.valorLojaCents),
			fmtNum(t.valorEntregadorCents),
			fmtNum(t.gorjetaCents),
			fmtNum(t.valorAppCents),
			fmtNum(t.valorLojaCents + t.valorEntregadorCents + t.valorAppCents - t.totalClienteCents),
			financialAudit.divergentRows.length === 0 ? "CONFERIDO 100%" : "VERIFICAR"
		].map(csvCell).join(";"));
		const blob = new Blob([`\uFEFF${lines.join("\r\n")}`], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `Planilha_Financeira_BTMFood_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
		onNotify("ok", "Planilha CSV exportada com sucesso (pronta para Excel)!");
	};
	if (!isMainAdmin) return null;
	if (ajusteOpen) {
		const entregaAppCents = Math.round(1e3 * parsedTaxaEntregadorPreview / 100);
		const entregaDriverCents = Math.max(0, 1e3 - entregaAppCents);
		const pedidoAppCents = Math.round(1e4 * parsedTaxaLojaPreview / 100);
		const pedidoLojaCents = Math.max(0, 1e4 - pedidoAppCents);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-orange-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setAjusteOpen(false),
							className: "h-9 px-3 rounded-lg bg-[#FFF4EC] hover:bg-[#FFE6D4] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), "Voltar ao Caixa"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "text-lg font-extrabold text-slate-900 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-4 h-4 text-[#FF6A00]" }), "Ajuste Financeiro"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Taxas da BTM, frete padrão, valor mínimo, Pix, formas de pagamento, repasses e Mercado Pago."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onLockCaixa,
						className: "h-9 px-3.5 rounded-lg border border-orange-200 bg-white hover:bg-orange-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-[#FF6A00]" }), "Bloquear Caixa"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: async (e) => {
								e.preventDefault();
								const entPct = Number(taxaEntregadorPctInput.replace(",", ".").trim());
								const lojaPct = Number(taxaLojaPctInput.replace(",", ".").trim());
								if (!Number.isFinite(entPct) || entPct < 0 || entPct > 100) {
									onNotify("err", "Informe um percentual válido entre 0 e 100 para o entregador.");
									return;
								}
								if (!Number.isFinite(lojaPct) || lojaPct < 0 || lojaPct > 100) {
									onNotify("err", "Informe um percentual válido entre 0 e 100 para a loja.");
									return;
								}
								await runAdmCall(() => apiFetch("/api/configuracoes", {
									method: "POST",
									body: JSON.stringify({ items: [{
										chave: "taxa_entregador_app_pct",
										valor: String(Math.round(entPct * 100) / 100)
									}, {
										chave: "taxa_loja_app_pct",
										valor: String(Math.round(lojaPct * 100) / 100)
									}] })
								}), "Taxas do App atualizadas! Já valendo para os próximos pedidos.");
							},
							className: "bg-white border border-slate-200 rounded-xl p-5 space-y-3.5 shadow-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 border-b border-slate-100 pb-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "w-4 h-4 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-extrabold text-slate-900",
										children: "Taxa do App (% da BTM por pedido)"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "% da loja para o app *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											inputMode: "decimal",
											required: true,
											value: taxaLojaPctInput,
											onChange: (e) => setTaxaLojaPctInput(e.target.value.replace(/[^0-9.,]/g, "")),
											className: "w-full h-9 pl-3 pr-8 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute right-3 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-500",
											children: "%"
										})]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "% do entregador para o app *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											inputMode: "decimal",
											required: true,
											value: taxaEntregadorPctInput,
											onChange: (e) => setTaxaEntregadorPctInput(e.target.value.replace(/[^0-9.,]/g, "")),
											className: "w-full h-9 pl-3 pr-8 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute right-3 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-500",
											children: "%"
										})]
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-[#FFF8F3] border border-[#FFD6BA] p-3 space-y-1 text-[11px] text-slate-800",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold text-[#FF6A00] uppercase tracking-wide text-[10px]",
											children: "Prévia em tempo real"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											"Pedido de ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 100,00" }),
											": BTM ganha",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-mono-num text-[#FF6A00]",
												children: formatBRL(pedidoAppCents / 100)
											}),
											" ",
											"· Loja recebe",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-mono-num text-emerald-700",
												children: formatBRL(pedidoLojaCents / 100)
											}),
											"."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											"Entrega de ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 10,00" }),
											": BTM ganha",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-mono-num text-[#FF6A00]",
												children: formatBRL(entregaAppCents / 100)
											}),
											" ",
											"· Entregador recebe",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-mono-num text-emerald-700",
												children: formatBRL(entregaDriverCents / 100)
											}),
											"."
										] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isWorking,
									className: "h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
									children: "Salvar Taxas do App"
								})
							]
						}),
						(() => {
							const parsedInicial = Number(entregadorAppTaxaInicialInput.replace(",", ".").trim());
							const parsedKm = Number(entregadorAppValorKmInput.replace(",", ".").trim());
							const validPreview = Number.isFinite(parsedInicial) && parsedInicial >= 0 && Number.isFinite(parsedKm) && parsedKm >= 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: async (e) => {
									e.preventDefault();
									const taxaInicial = Number(entregadorAppTaxaInicialInput.replace(",", ".").trim());
									const valorKm = Number(entregadorAppValorKmInput.replace(",", ".").trim());
									if (!Number.isFinite(taxaInicial) || taxaInicial < 0) {
										onNotify("err", "Informe uma Taxa inicial válida (R$ 0,00 ou maior).");
										return;
									}
									if (!Number.isFinite(valorKm) || valorKm < 0) {
										onNotify("err", "Informe um Valor por Km válido (R$ 0,00 ou maior).");
										return;
									}
									await runAdmCall(() => apiFetch("/api/configuracoes", {
										method: "POST",
										body: JSON.stringify({ items: [{
											chave: "entregador_app_taxa_inicial",
											valor: String(Math.round(taxaInicial * 100) / 100)
										}, {
											chave: "entregador_app_valor_km",
											valor: String(Math.round(valorKm * 100) / 100)
										}] })
									}), "Taxa do Entregador do App atualizada! Já valendo para os próximos pedidos.");
								},
								className: "bg-white border border-slate-200 rounded-xl p-5 space-y-3.5 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												className: "text-sm font-extrabold text-slate-900 flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Motorbike, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), "Taxa do Entregador do App (Taxa Inicial + Km)"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-slate-500",
												children: [
													"Mesmo modelo da loja: Taxa inicial + (Km × Valor por Km). Atual:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "font-mono-num text-[#FF6A00]",
														children: [
															formatBRL(admPlatformRules.entregadorAppTaxaInicial),
															" +",
															" ",
															formatBRL(admPlatformRules.entregadorAppValorKm),
															"/km"
														]
													})
												]
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: "Taxa inicial (R$) *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute left-3 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-400",
												children: "R$"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												inputMode: "decimal",
												required: true,
												placeholder: "Ex: 3,50",
												value: entregadorAppTaxaInicialInput,
												onChange: (e) => setEntregadorAppTaxaInicialInput(e.target.value.replace(/[^0-9.,]/g, "")),
												className: "w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
											})]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: "Valor por Km (R$) *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute left-3 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-400",
												children: "R$"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												inputMode: "decimal",
												required: true,
												placeholder: "Ex: 1,50",
												value: entregadorAppValorKmInput,
												onChange: (e) => setEntregadorAppValorKmInput(e.target.value.replace(/[^0-9.,]/g, "")),
												className: "w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
											})]
										})] })]
									}),
									validPreview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg bg-[#FFF8F3] border border-[#FFD6BA] p-3 space-y-1.5 text-[11px] text-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold text-[#FF6A00] uppercase tracking-wide text-[10px]",
											children: "Simulação em tempo real (Frete cliente → BTM / Entregador)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-1",
											children: [
												1,
												2,
												4
											].map((km) => {
												const freteCents = Math.round((parsedInicial + km * parsedKm) * 100);
												const appPartCents = Math.round(freteCents * parsedTaxaEntregadorPreview / 100);
												const driverPartCents = Math.max(0, freteCents - appPartCents);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"Entrega de ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [km, " km"] }),
														":",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "font-mono-num text-slate-900",
															children: formatBRL(freteCents / 100)
														})
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-num text-[10px] sm:text-[11px]",
														children: [
															"BTM",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-[#FF6A00]",
																children: formatBRL(appPartCents / 100)
															}),
															" ",
															"· Entregador",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-emerald-700",
																children: formatBRL(driverPartCents / 100)
															})
														]
													})]
												}, km);
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: isWorking,
										className: "h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
										children: "Salvar Taxa do Entregador do App"
									})
								]
							});
						})(),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: async (e) => {
								e.preventDefault();
								const nextKey = pixChaveInput.trim();
								const nextReceiver = pixRecebedorInput.trim();
								if (isEmailLikePixKey(nextKey)) {
									onNotify("err", "Não use e-mail como Chave PIX. Gere uma chave aleatória do app.");
									return;
								}
								if (isEmailLikePixKey(nextReceiver)) {
									onNotify("err", "Não use e-mail no nome do recebedor PIX.");
									return;
								}
								await runAdmCall(() => apiFetch("/api/configuracoes", {
									method: "POST",
									body: JSON.stringify({ items: [{
										chave: "chave_pix_plataforma",
										valor: nextKey || generateRandomBtmPixKey()
									}, {
										chave: "nome_recebedor_pix",
										valor: nextReceiver || "BTMFood Delivery"
									}] })
								}), "Chave PIX da BTM atualizada!");
							},
							className: "bg-white border border-slate-200 rounded-xl p-5 space-y-3.5 shadow-xs lg:col-span-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 border-b border-slate-100 pb-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-4 h-4 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-extrabold text-slate-900",
										children: "Configurar Pix da BTM"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Chave Pix da BTM *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: pixChaveInput,
										onChange: (e) => setPixChaveInput(e.target.value),
										placeholder: "Ex: btmfood-8f3k-92md-pagamento",
										className: "flex-1 h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setPixChaveInput(generateRandomBtmPixKey()),
										className: "h-9 px-3 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer",
										children: "Gerar Aleatória"
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Nome do Recebedor PIX *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: pixRecebedorInput,
									onChange: (e) => setPixRecebedorInput(e.target.value),
									placeholder: "BTMFood Delivery",
									className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isWorking,
									className: "h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
									children: "Salvar Pix da BTM"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSaveAjusteGeral,
					className: "bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 border-b border-slate-100 pb-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-extrabold text-slate-900",
								children: "Regras de Pedido, Formas de Pagamento e Repasse"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-slate-700 mb-1",
								children: "Valor Mínimo de Pedido (R$)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								step: "0.01",
								min: "0",
								value: ajusteForm.valorMinimoPedido,
								onChange: (e) => setAjusteForm((prev) => ({
									...prev,
									valorMinimoPedido: Number(e.target.value) || 0
								})),
								className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-slate-700 mb-1",
								children: "Taxa de Cancelamento (R$)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								step: "0.01",
								min: "0",
								value: ajusteForm.taxaCancelamento,
								onChange: (e) => setAjusteForm((prev) => ({
									...prev,
									taxaCancelamento: Number(e.target.value) || 0
								})),
								className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-extrabold uppercase text-slate-700",
									children: "Formas de Pagamento Aceitas no App"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [
										{
											key: "pix",
											label: "Pix"
										},
										{
											key: "cartao",
											label: "Cartão"
										},
										{
											key: "dinheiro",
											label: "Dinheiro"
										},
										{
											key: "saldo",
											label: "Saldo BTM"
										}
									].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold text-slate-800 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: ajusteForm.formasPagamentoAceitas[item.key],
											onChange: (e) => setAjusteForm((prev) => ({
												...prev,
												formasPagamentoAceitas: {
													...prev.formasPagamentoAceitas,
													[item.key]: e.target.checked
												}
											})),
											className: "accent-[#FF6A00] w-4 h-4"
										}), item.label]
									}, item.key))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-extrabold uppercase text-slate-700",
									children: "Regra e Prazo de Repasse (Lojistas e Entregadores)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-600 mb-1",
										children: "Modo de Repasse"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: ajusteForm.repasseModo,
										onChange: (e) => setAjusteForm((prev) => ({
											...prev,
											repasseModo: e.target.value === "AUTOMATICO" ? "AUTOMATICO" : "MANUAL"
										})),
										className: "w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:border-[#FF6A00]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "MANUAL",
											children: "Manual (ADM paga no Caixa)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "AUTOMATICO",
											children: "Automático (programado)"
										})]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-600 mb-1",
										children: "Prazo de Repasse (dias)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: "1",
										max: "60",
										value: ajusteForm.repassePrazoDias,
										onChange: (e) => setAjusteForm((prev) => ({
											...prev,
											repassePrazoDias: Math.max(1, Math.min(60, Number(e.target.value) || 1))
										})),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs font-mono-num font-bold focus:outline-none focus:border-[#FF6A00]"
									})] })]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: isWorking,
							className: "h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
							children: "Salvar Regras Financeiras"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleChangeCaixaPin,
					className: "bg-white border border-orange-200 rounded-xl p-5 space-y-3.5 shadow-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 border-b border-slate-100 pb-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-extrabold text-slate-900",
								children: "PIN de Pagamento do Caixa (4 dígitos)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-500",
								children: "Exigido sempre que o ADM realizar pagamentos para lojistas, entregadores ou devoluções."
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "PIN Atual (4 dígitos) *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									maxLength: 4,
									required: true,
									value: pinAtualInput,
									onChange: (e) => setPinAtualInput(e.target.value.replace(/\D/g, "").slice(0, 4)),
									placeholder: "••••",
									className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold tracking-widest focus:outline-none focus:border-[#FF6A00]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Novo PIN (4 dígitos) *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									maxLength: 4,
									required: true,
									value: pinNovoInput,
									onChange: (e) => setPinNovoInput(e.target.value.replace(/\D/g, "").slice(0, 4)),
									placeholder: "••••",
									className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold tracking-widest focus:outline-none focus:border-[#FF6A00]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Confirmar Novo PIN *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									maxLength: 4,
									required: true,
									value: pinConfirmInput,
									onChange: (e) => setPinConfirmInput(e.target.value.replace(/\D/g, "").slice(0, 4)),
									placeholder: "••••",
									className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold tracking-widest focus:outline-none focus:border-[#FF6A00]"
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: isWorking,
							className: "h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
							children: "Trocar PIN do Caixa"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSaveCoverageKm,
					className: "bg-white border border-orange-200 rounded-xl p-5 space-y-3.5 shadow-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 border-b border-slate-100 pb-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, { className: "w-4 h-4 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-extrabold text-slate-900",
								children: "Distância de Cobertura do Entregador (km)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-500",
								children: "Define até quantos quilômetros o entregador recebe/entrega pedidos e o raio do radar no mapa das lojas."
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Teto geral máximo do entregador (km) *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									step: "0.5",
									min: "1",
									max: "100",
									required: true,
									value: raioEntregadorKmInput,
									onChange: (e) => setRaioEntregadorKmInput(e.target.value),
									className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Raio de cobertura das lojas no radar do Mapa (km) *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									step: "0.5",
									min: "1",
									max: "100",
									required: true,
									value: coberturaEntregaKmInput,
									onChange: (e) => setCoberturaEntregaKmInput(e.target.value),
									className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-2 rounded-xl border border-orange-100 bg-[#FFF8F2] p-3.5 space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold text-slate-900",
										children: "Alcance separado por Veículo (km)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500",
										children: "Separa a distância máxima de entrega para Bicicleta, Bike elétrica, Moto e Carro (sincronizado com a aba Map)."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-emerald-800 mb-1",
												children: "Bicicleta (km) *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												step: "0.5",
												min: "0.5",
												max: "100",
												required: true,
												value: veiculoKmBicicletaInput,
												onChange: (e) => setVeiculoKmBicicletaInput(e.target.value),
												className: "w-full h-9 px-2.5 rounded-lg border border-emerald-200 bg-white text-sm font-mono-num font-extrabold focus:outline-none focus:border-emerald-600"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-sky-800 mb-1",
												children: "Bike elétrica (km) *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												step: "0.5",
												min: "0.5",
												max: "100",
												required: true,
												value: veiculoKmBikeEletricaInput,
												onChange: (e) => setVeiculoKmBikeEletricaInput(e.target.value),
												className: "w-full h-9 px-2.5 rounded-lg border border-sky-200 bg-white text-sm font-mono-num font-extrabold focus:outline-none focus:border-sky-600"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-[#C84A00] mb-1",
												children: "Moto (km) *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												step: "0.5",
												min: "0.5",
												max: "100",
												required: true,
												value: veiculoKmMotoInput,
												onChange: (e) => setVeiculoKmMotoInput(e.target.value),
												className: "w-full h-9 px-2.5 rounded-lg border border-orange-200 bg-white text-sm font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-indigo-800 mb-1",
												children: "Carro (km) *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												step: "0.5",
												min: "0.5",
												max: "100",
												required: true,
												value: veiculoKmCarroInput,
												onChange: (e) => setVeiculoKmCarroInput(e.target.value),
												className: "w-full h-9 px-2.5 rounded-lg border border-indigo-200 bg-white text-sm font-mono-num font-extrabold focus:outline-none focus:border-indigo-600"
											})] })
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "PIN ADM (4 dígitos) obrigatório para salvar cobertura *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "password",
										inputMode: "numeric",
										pattern: "[0-9]*",
										maxLength: 4,
										required: true,
										value: coveragePinInput,
										onChange: (e) => setCoveragePinInput(e.target.value.replace(/\D/g, "").slice(0, 4)),
										placeholder: "Digite o PIN de 4 dígitos",
										className: "w-full sm:w-56 h-10 px-3 rounded-lg border border-orange-200 text-sm font-mono-num font-extrabold tracking-[0.35em] focus:outline-none focus:border-[#FF6A00]"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: isWorking || coveragePinInput.length !== 4,
							className: "h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
							children: "Salvar Cobertura e Alcance por Veículo (com PIN)"
						})
					]
				}),
				(() => {
					const previewCashbackPct = Math.min(2, Math.max(0, Number(fidelidadeCashbackPctInput.replace(",", ".").trim()) || 0));
					const previewTetoPct = Math.min(40, Math.max(0, Number(fidelidadeTetoLucroPctInput.replace(",", ".").trim()) || 0));
					const simValorApp = Number((100 * admPlatformRules.taxaLojaAppPct / 100).toFixed(2));
					const simRawPts = Math.floor(1e4 * (previewCashbackPct / 100));
					const simCapPts = Math.floor(simValorApp * 100 * (previewTetoPct / 100));
					const simFinalPts = fidelidadeAtivaInput ? Math.min(simRawPts, simCapPts) : 0;
					const simCashbackReais = simFinalPts / 100;
					const simLucroLiquidoApp = Math.max(0, simValorApp - simCashbackReais);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSaveFidelidadeRules,
						className: "bg-white border border-orange-200 rounded-xl p-5 space-y-3.5 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-extrabold text-slate-900",
										children: "Programa de Fidelidade (Cashback Anti-Prejuízo)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500",
										children: "Pontos incidem apenas sobre produtos pagos com dinheiro novo (exclui frete, cupom e Saldo BTM) e são limitados por um teto sobre o lucro real do App."
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-2 text-xs font-extrabold text-slate-800 cursor-pointer select-none px-3 py-1.5 rounded-lg border border-orange-200 bg-[#FFF4EC]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: fidelidadeAtivaInput,
										onChange: (e) => setFidelidadeAtivaInput(e.target.checked),
										className: "w-4 h-4 accent-[#FF6A00] cursor-pointer"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fidelidadeAtivaInput ? "Programa Ativo" : "Programa Pausado" })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-3 gap-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: [
											"Cashback sobre produtos (% · máx ",
											2,
											"%) *"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										inputMode: "decimal",
										required: true,
										value: fidelidadeCashbackPctInput,
										onChange: (e) => setFidelidadeCashbackPctInput(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00]"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: [
											"Teto máximo do lucro do App (% · máx ",
											40,
											"%) *"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										inputMode: "decimal",
										required: true,
										value: fidelidadeTetoLucroPctInput,
										onChange: (e) => setFidelidadeTetoLucroPctInput(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00]"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Mínimo para resgatar (R$) *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										inputMode: "decimal",
										required: true,
										value: fidelidadeMinResgateInput,
										onChange: (e) => setFidelidadeMinResgateInput(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00]"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg bg-emerald-50/70 border border-emerald-200 p-3 text-[11px] text-slate-700 flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Simulação em pedido de ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 100,00" }),
									" (Taxa Loja ",
									formatPctLabel(admPlatformRules.taxaLojaAppPct),
									"% =",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-mono-num",
										children: formatBRL(simValorApp)
									}),
									"): Cliente ganha",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "font-mono-num text-[#FF6A00]",
										children: [
											simFinalPts,
											" pts (",
											formatBRL(simCashbackReais),
											")"
										]
									}),
									" ",
									"· Lucro líquido garantido do App:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-mono-num text-emerald-700",
										children: formatBRL(simLucroLiquidoApp)
									}),
									"."
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono-num font-bold text-slate-600",
									children: [
										"Passivo pendente: ",
										formatBRL(financialAudit.passivoFidelidadePendenteCents / 100),
										" · Resgatado: ",
										formatBRL(metrics.custoFidelidadeResgatesCents / 100)
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: isWorking,
								className: "h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
								children: "Salvar Regras de Fidelidade"
							})
						]
					});
				})(),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white border border-orange-200 rounded-xl p-5 space-y-3.5 shadow-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 border-b border-slate-100 pb-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-extrabold text-slate-900",
								children: "Auditoria e Correção Retroativa de Saldo BTM"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-500",
								children: [
									"Verifica pedidos antigos pagos com Saldo BTM que ainda não possuem registro de baixa em",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono-num text-slate-700",
										children: "transacoesSaldo"
									}),
									" e desconta retroativamente de forma atômica (sem descontar 2x)."
								]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: saldoAuditZerarAbusadores,
								onChange: (e) => setSaldoAuditZerarAbusadores(e.target.checked),
								className: "w-4 h-4 accent-[#FF6A00] cursor-pointer"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Zerar completamente o saldo dos clientes que tiveram pedidos sem baixa" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isWorking || saldoAuditBusy,
								onClick: () => void handleRunSaldoAudit(true),
								className: "h-10 px-4 rounded-lg bg-[#FFF4EC] hover:bg-[#FFE6D4] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold cursor-pointer disabled:opacity-50",
								children: saldoAuditBusy ? "Verificando..." : "Verificar Pedidos sem Baixa"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isWorking || saldoAuditBusy,
								onClick: () => void handleRunSaldoAudit(false),
								className: "h-10 px-4 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
								children: saldoAuditBusy ? "Aplicando..." : "Aplicar Desconto Retroativo"
							})]
						}),
						saldoAuditResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] p-3.5 space-y-2 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-extrabold text-[#FF6A00]",
									children: saldoAuditResult.dryRun ? "Prévia da Auditoria (nenhum saldo alterado ainda)" : "Correção Retroativa Aplicada no Firestore"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-slate-700",
									children: [
										"Clientes afetados: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: saldoAuditResult.totalClientesAfetados }),
										" · Pedidos sem baixa:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: saldoAuditResult.totalPedidosSemBaixa }),
										" · Total a descontar/descontado:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "font-mono-num text-[#FF6A00]",
											children: formatBRL(saldoAuditResult.totalValorCorrigido)
										})
									]
								}),
								saldoAuditResult.detalhes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1.5 max-h-52 overflow-y-auto pt-1",
									children: saldoAuditResult.detalhes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-white border border-[#FFE5D4] rounded-lg px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold text-slate-900",
											children: item.clienteNome
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-slate-500",
											children: ["Pedidos: ", item.pedidosAfetados.map((pid) => `#${pid}`).join(", ")]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-right font-mono-num",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-slate-700",
												children: [
													"Antes: ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatBRL(item.saldoAntes) }),
													" → Depois:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-emerald-700",
														children: formatBRL(item.saldoDepois)
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-red-600 font-bold",
												children: ["Desconto: -", formatBRL(item.valorDescontadoAgora)]
											})]
										})]
									}, String(item.clienteId)))
								})
							]
						})
					]
				}),
				mercadoPagoAndSecuritySlot
			]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "text-lg font-extrabold text-slate-900 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-5 h-5 text-[#FF6A00]" }), "Caixa"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500",
					children: "Central única de lucros, pagamentos a lojistas e entregadores, devoluções e extrato."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setAjusteOpen(true),
						className: "h-9 px-3.5 rounded-lg bg-[#FFF4EC] hover:bg-[#FFE6D4] border border-[#FF6A00]/40 text-xs font-extrabold text-[#FF6A00] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-4 h-4" }), "Ajuste Financeiro"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onLockCaixa,
						className: "h-9 px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-xs font-bold text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5" }), "Bloquear"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-orange-200",
				children: [
					{
						id: "RESUMO",
						label: "Resumo & Lucros",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "w-3.5 h-3.5" })
					},
					{
						id: "PLANILHA",
						label: financialAudit.divergentRows.length > 0 ? `Planilha & Fórmulas (${financialAudit.divergentRows.length})` : "Planilha & Fórmulas",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "w-3.5 h-3.5" })
					},
					{
						id: "LOJISTAS",
						label: "Pagar Lojista",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-3.5 h-3.5" })
					},
					{
						id: "ENTREGADORES",
						label: "Pagar Entregador",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Motorbike, { className: "w-3.5 h-3.5" })
					},
					{
						id: "DEVOLUCOES",
						label: pendingDevolucoesCount > 0 ? `Devoluções (${pendingDevolucoesCount})` : "Devoluções",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" })
					},
					{
						id: "EXTRATO",
						label: "Extrato",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5" })
					},
					{
						id: "ZERAR_SALDOS",
						label: "Zerar Saldos",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
					}
				].map((tab) => {
					const active = subTab === tab.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSubTab(tab.id),
						className: `h-9 px-3.5 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${active ? "bg-[#FF6A00] text-white shadow-xs" : "bg-white text-slate-700 border border-orange-200 hover:bg-[#FFF4EC] hover:text-[#FF6A00]"}`,
						children: [tab.icon, tab.label]
					}, tab.id);
				})
			}),
			subTab === "RESUMO" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					invalidUnpaidRefundMovs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-red-50 border-2 border-red-300 p-4 space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs space-y-1 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-extrabold text-red-900",
									children: [invalidUnpaidRefundMovs.length, " devolução(ões) indevida(s) em pedido(s) sem pagamento concluído detectada(s)"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-red-800",
									children: "Esses lançamentos foram registrados antes da trava de pagamento confirmado e estão deixando o Caixa/Lucro negativo indevidamente. Clique em corrigir para estornar e restaurar o saldo real."
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: invalidUnpaidRefundMovs.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg bg-white border border-red-200 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-extrabold text-slate-900",
											children: [
												"Pedido #",
												m.pedidoId ?? "—",
												" · ",
												m.paraQuem
											]
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-num font-black text-red-700",
											children: ["− ", formatBRL(m.valor)]
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-slate-500",
											children: [
												"(",
												m.formaPagamento,
												" · pagamento nunca concluído)"
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isWorking,
									onClick: () => {
										setReverseRefundModal(m);
										setReverseRefundPinInput("");
									},
									className: "h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-50",
									children: "Remover Devolução e Corrigir Caixa"
								})]
							}, m.id))
						})]
					}),
					unmigratedPaidOrdersCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-[#FFF8F3] border border-[#FF6A00]/40 p-3.5 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-extrabold text-slate-900",
									children: [unmigratedPaidOrdersCount, " pedido(s) pago(s) antigo(s) aguardando gravação definitiva no Extrato"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-slate-600",
									children: "Os valores já estão somados no Saldo acima. Clique para gravar cada entrada no histórico do Caixa sem duplicar."
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: isWorking,
							onClick: () => void handleMigrarEntradasAntigas(),
							className: "h-9 px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }), "Migrar Entradas Antigas"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-gradient-to-r from-[#FF6A00] to-[#EA580C] text-white p-5 shadow-sm space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold uppercase tracking-wider text-orange-100",
									children: "Saldo Disponível em Caixa"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-3xl font-black font-mono-num tabular-nums mt-0.5",
									children: formatBRL(metrics.saldoEmCaixaCents / 100)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-orange-100 mt-0.5",
									children: "Dinheiro em caixa (inclui repasses pendentes a lojistas e entregadores)"
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-3 sm:gap-5 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-orange-100 text-[10px] font-bold uppercase",
										children: "Entradas (Pedidos Pagos)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono-num tabular-nums font-extrabold text-sm",
										children: ["+ ", formatBRL(metrics.entradasCents / 100)]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-orange-200 font-bold",
										children: "−"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-orange-100 text-[10px] font-bold uppercase",
										children: "Saídas (Repasses e Créditos)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono-num tabular-nums font-extrabold text-sm",
										children: formatBRL(metrics.saidasCents / 100)
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-orange-200 font-bold",
										children: "−"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-orange-100 text-[10px] font-bold uppercase",
										children: "Devoluções"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono-num tabular-nums font-extrabold text-sm",
										children: formatBRL(metrics.totalDevolucoesCents / 100)
									})] })
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 border-t border-white/20 flex flex-wrap items-center justify-between gap-3 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Lucro do App (Líquido):",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "font-mono-num tabular-nums text-white text-sm",
											children: formatBRL(metrics.lucroLiquidoTotalCents / 100)
										})
									] }),
									metrics.custoBonificacoesSaldosCents !== 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2.5 py-1 rounded-lg bg-white/15 font-bold",
										children: [
											"Saldos / Bonificações ADM:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "font-mono-num tabular-nums",
												children: [metrics.custoBonificacoesSaldosCents > 0 ? "− " : "+ ", formatBRL(Math.abs(metrics.custoBonificacoesSaldosCents) / 100)]
											})
										]
									}),
									metrics.aReceberEntregadorCents > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2.5 py-1 rounded-lg bg-white/15 font-bold",
										children: [
											"A receber do entregador (Dinheiro):",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-mono-num tabular-nums",
												children: formatBRL(metrics.aReceberEntregadorCents / 100)
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-orange-100",
								children: "Lucro do App já desconta repasses, devoluções, fidelidade e saldos dados pelo ADM."
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-slate-200 rounded-xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-slate-500",
										children: "Lucro do App Hoje"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-2xl font-extrabold font-mono-num tabular-nums mt-1 ${metrics.lucroHojeCents >= 0 ? "text-emerald-700" : "text-red-600"}`,
										children: formatBRL(metrics.lucroHojeCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: "Taxas do dia descontando devoluções e saldos dados"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-slate-200 rounded-xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-slate-500",
										children: "Lucro do App na Semana"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-2xl font-extrabold font-mono-num tabular-nums mt-1 ${metrics.lucroSemanaCents >= 0 ? "text-emerald-700" : "text-red-600"}`,
										children: formatBRL(metrics.lucroSemanaCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: "Últimos 7 dias"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-slate-200 rounded-xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-slate-500",
										children: "Lucro do App no Mês"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-2xl font-extrabold font-mono-num tabular-nums mt-1 ${metrics.lucroMesCents >= 0 ? "text-emerald-700" : "text-red-600"}`,
										children: formatBRL(metrics.lucroMesCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: "Mês atual"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-slate-200 rounded-xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-slate-500",
										children: "Total Vendido (Bruto)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1",
										children: formatBRL(metrics.totalVendidoBrutoCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: "Valor pago pelos clientes"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-amber-200 rounded-xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-amber-700",
										children: "A Receber Entregador"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-amber-700 mt-1",
										children: formatBRL(metrics.aReceberEntregadorCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: "Pedidos pagos em Dinheiro"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-[#FFD6BA] rounded-xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-[#FF6A00]",
										children: "Total de Taxa do App"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-1",
										children: formatBRL(metrics.totalTaxaAppCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: [
											"Loja ",
											formatPctLabel(admPlatformRules.taxaLojaAppPct),
											"% · Entrega",
											" ",
											formatPctLabel(admPlatformRules.taxaEntregadorAppPct),
											"%"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-slate-500 mt-0.5 font-mono-num",
										children: [
											"Frete App: ",
											formatBRL(admPlatformRules.entregadorAppTaxaInicial),
											" +",
											" ",
											formatBRL(admPlatformRules.entregadorAppValorKm),
											"/km"
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setLojaStatusFilter("A_PAGAR");
									setSubTab("LOJISTAS");
								},
								className: "text-left bg-white hover:bg-[#FFF9F4] border border-slate-200 hover:border-[#FF6A00] rounded-xl p-4 shadow-xs transition-colors cursor-pointer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-slate-500",
										children: "A Pagar para Lojistas"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1",
										children: formatBRL(metrics.totalPagarLojistasCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#FF6A00] font-bold mt-1",
										children: "Abrir lista →"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setDriverStatusFilter("A_PAGAR");
									setSubTab("ENTREGADORES");
								},
								className: "text-left bg-white hover:bg-[#FFF9F4] border border-slate-200 hover:border-[#FF6A00] rounded-xl p-4 shadow-xs transition-colors cursor-pointer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-slate-500",
										children: "A Pagar Entregadores"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1",
										children: formatBRL(metrics.totalPagarEntregadoresCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#FF6A00] font-bold mt-1",
										children: "Abrir lista →"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setSubTab("DEVOLUCOES"),
								className: "text-left bg-white hover:bg-red-50/40 border border-slate-200 hover:border-red-300 rounded-xl p-4 shadow-xs transition-colors cursor-pointer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-slate-500",
										children: "Devoluções / Reembolsos"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-red-600 mt-1",
										children: formatBRL(metrics.totalDevolucoesCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: [pendingDevolucoesCount, " pendente(s)"]
									})
								]
							})
						]
					})
				]
			}),
			subTab === "PLANILHA" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-slate-200 rounded-xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-slate-500",
										children: "Saldo em Caixa (Bruto)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1",
										children: formatBRL(metrics.saldoEmCaixaCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: "Entradas − Saídas − Devoluções"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-orange-200 rounded-xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-[#FF6A00]",
										children: "Compromissos a Repassar"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-1",
										children: formatBRL(financialAudit.totalCompromissosPagarCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: [
											"Lojas ",
											formatBRL(metrics.totalPagarLojistasCents / 100),
											" + Entreg.",
											" ",
											formatBRL(metrics.totalPagarEntregadoresCents / 100)
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-emerald-200 rounded-xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-emerald-700",
										children: "Saldo Líquido Livre do App"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-xl font-extrabold font-mono-num tabular-nums mt-1 ${financialAudit.saldoLiquidoLivreCaixaCents >= 0 ? "text-emerald-700" : "text-red-600"}`,
										children: formatBRL(financialAudit.saldoLiquidoLivreCaixaCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: "Caixa após quitar todas as lojas e entregadores"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-amber-200 rounded-xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-amber-700",
										children: "Débitos a Receber (Saldo Devedor)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-amber-700 mt-1",
										children: formatBRL(financialAudit.totalSaldoDevedorCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: [
											"Lojas ",
											formatBRL(financialAudit.totalSaldoDevedorLojasCents / 100),
											" · Entreg.",
											" ",
											formatBRL(financialAudit.totalSaldoDevedorEntregadoresCents / 100)
										]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-xl border p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs ${financialAudit.divergentRows.length === 0 ? "bg-emerald-50 border-emerald-200 text-emerald-900" : "bg-amber-50 border-amber-300 text-amber-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5",
							children: [financialAudit.divergentRows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 text-emerald-600 shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-amber-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-extrabold",
								children: financialAudit.divergentRows.length === 0 ? `Prova dos 9 aprovada: ${financialAudit.auditedOkCount}/${financialAudit.allRowsCount} pedido(s) pago(s) fecham centavo por centavo (Zero Prejuízo).` : `Atenção: ${financialAudit.divergentRows.length} pedido(s) histórico(s) com diferença de centavos em relação ao Total Pago.`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] opacity-90",
								children: [
									"Fórmula auditada em cada pedido: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Repasse Loja + Repasse Entregador + Taxa BTM = Total Pago pelo Cliente" }),
									" (sem valores negativos)."
								]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleExportPlanilhaCsv,
							className: "h-9 px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Exportar Planilha CSV (Excel)"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-orange-200 rounded-xl overflow-hidden shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#FFF8F3] border-b border-orange-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-sm font-extrabold text-slate-900 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "w-4 h-4 text-[#FF6A00]" }), "Planilha de Fórmulas Financeiras Ativas"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-600",
								children: "Regras exatas aplicadas automaticamente em cada pedido para garantir que App, Loja, Entregador e Cliente nunca tomem prejuízo."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setAjusteOpen(true),
								className: "h-8 px-3 rounded-lg bg-white hover:bg-orange-50 border border-orange-300 text-[#FF6A00] text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-3.5 h-3.5" }), "Editar Taxas"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left border-collapse text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "bg-slate-900 text-white text-[11px] font-bold uppercase",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Operação / Regra"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Parâmetro Atual"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Fórmula Aplicada"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Proteção Contra Prejuízo"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
									className: "divide-y divide-slate-100",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-orange-50/20",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-extrabold text-slate-900",
													children: "Comissão sobre Pedido (Loja)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 font-mono-num font-extrabold text-[#FF6A00]",
													children: [
														formatPctLabel(admPlatformRules.taxaLojaAppPct),
														"% BTM /",
														" ",
														formatPctLabel(Math.max(0, 100 - admPlatformRules.taxaLojaAppPct)),
														"% Loja"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 text-slate-700 font-mono-num text-[11px]",
													children: [
														"Taxa Loja = Subtotal × ",
														formatPctLabel(admPlatformRules.taxaLojaAppPct),
														"%"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-600 text-[11px]",
													children: "Cálculo em centavos inteiros; soma fecha 100% sem sobra nem falta."
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-orange-50/20",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-extrabold text-slate-900",
													children: "Entrega pelo App (Frete + Split)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 font-mono-num font-extrabold text-[#FF6A00]",
													children: [
														formatBRL(admPlatformRules.entregadorAppTaxaInicial),
														" +",
														" ",
														formatBRL(admPlatformRules.entregadorAppValorKm),
														"/km ·",
														" ",
														formatPctLabel(admPlatformRules.taxaEntregadorAppPct),
														"% BTM"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 text-slate-700 font-mono-num text-[11px]",
													children: [
														"Entregador = Frete ×",
														" ",
														formatPctLabel(Math.max(0, 100 - admPlatformRules.taxaEntregadorAppPct)),
														"% · App = Frete ×",
														" ",
														formatPctLabel(admPlatformRules.taxaEntregadorAppPct),
														"%"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-600 text-[11px]",
													children: "Calculado pela distância real de rota GPS; taxa do App fica oculta no App do Entregador."
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-orange-50/20",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-extrabold text-slate-900",
													children: "Frete Grátis c/ Entregador do App"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-bold text-emerald-700",
													children: "Subsidiado pela Loja"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-700 font-mono-num text-[11px]",
													children: "Cliente paga Frete R$ 0,00 · Loja absorve o frete real"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-600 text-[11px]",
													children: "Entregador recebe 100% da corrida normalmente e o App nunca fica negativo."
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-orange-50/20",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-extrabold text-slate-900",
													children: "Cupom de Desconto"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-bold text-slate-800",
													children: "Teto de Segurança"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-700 font-mono-num text-[11px]",
													children: "Desconto ≤ (Subtotal + Frete) − Repasse Entregador"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-600 text-[11px]",
													children: "Cupom alto nunca zera o pagamento do entregador nem gera saldo negativo."
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-orange-50/20",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-extrabold text-slate-900",
													children: "Entrega Própria / Retirada"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-bold text-slate-800",
													children: "Frete 100% Loja"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-700 font-mono-num text-[11px]",
													children: "Taxa App incide sobre (Subtotal + Frete Próprio − Cupom)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-600 text-[11px]",
													children: "Repasse Entregador App = R$ 0,00; loja recebe líquido corretamente."
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-orange-50/20",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-extrabold text-slate-900",
													children: "Pagamento em Dinheiro"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-bold text-amber-700",
													children: "Acerto por Saldo Devedor"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-700 font-mono-num text-[11px]",
													children: "Débito = Dinheiro Recebido − Parte Própria (Loja ou Entreg.)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-600 text-[11px]",
													children: "Impede pagar dobrado quem já recebeu em espécie; baixa em \"Receber Débito\" entra no Caixa."
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-orange-50/20",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-extrabold text-slate-900",
													children: "Gorjeta do Entregador"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-bold text-emerald-700",
													children: "100% Entregador"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-700 font-mono-num text-[11px]",
													children: "Carteira BTM do Cliente → +100% Saldo Entregador"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-600 text-[11px]",
													children: "Debita da carteira do cliente em transação atômica antes de creditar o entregador."
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-orange-50/20",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-extrabold text-slate-900",
													children: "Devolução / Reembolso"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-bold text-red-700",
													children: "Rateio Exato + 75% Retorno"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-700 font-mono-num text-[11px]",
													children: "Estorno ≤ Valor Devolvido · Devolução na loja paga 75% ao entreg."
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-600 text-[11px]",
													children: "Nunca desconta dobrado em reembolso parcial; se já foi pago, lança em Saldo Devedor."
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-orange-50/20",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-extrabold text-slate-900",
													children: "Programa de Fidelidade"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-bold text-[#FF6A00]",
													children: admPlatformRules.fidelidadeAtiva ? `${formatPctLabel(admPlatformRules.fidelidadeCashbackPct)}% (teto ${formatPctLabel(admPlatformRules.fidelidadeTetoLucroAppPct)}% lucro)` : "Pausado"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 text-slate-700 font-mono-num text-[11px]",
													children: [
														"min(Produtos Dinheiro Novo × ",
														formatPctLabel(admPlatformRules.fidelidadeCashbackPct),
														"%, Taxa BTM × ",
														formatPctLabel(admPlatformRules.fidelidadeTetoLucroAppPct),
														"%)"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 text-slate-600 text-[11px]",
													children: [
														"Exclui frete, cupom e Saldo BTM; resgate entra como SAÍDA no Caixa. Pendente:",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "font-mono-num text-slate-800",
															children: formatBRL(financialAudit.passivoFidelidadePendenteCents / 100)
														}),
														" ",
														"· Resgatado:",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "font-mono-num text-slate-800",
															children: formatBRL(metrics.custoFidelidadeResgatesCents / 100)
														}),
														"."
													]
												})
											]
										})
									]
								})]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-extrabold text-slate-900",
								children: [
									"Planilha de Conferência por Pedido (",
									financialAudit.filteredRows.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-500",
								children: "Pedidos pagos confirmados — conferência automática de cada centavo distribuído."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-[#FF6A00] absolute left-2.5 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: planilhaSearch,
										onChange: (e) => setPlanilhaSearch(e.target.value),
										placeholder: "Buscar #pedido, loja, cliente...",
										className: "h-8 pl-8 pr-2.5 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-700 cursor-pointer select-none px-2.5 h-8 rounded-lg border border-slate-200 bg-slate-50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: planilhaOnlyDivergent,
											onChange: (e) => setPlanilhaOnlyDivergent(e.target.checked),
											className: "accent-[#FF6A00]"
										}),
										"Só divergentes (",
										financialAudit.divergentRows.length,
										")"
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left border-collapse text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "bg-[#FF6A00] text-white text-[11px] font-bold uppercase",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3",
												children: "#Pedido"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3",
												children: "Loja / Cliente"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3",
												children: "Pagto"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3 text-right",
												children: "Subtotal"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3 text-right",
												children: "Frete"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3 text-right",
												children: "Cupom"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3 text-right",
												children: "Total Cliente"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3 text-right",
												children: "Repasse Loja"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3 text-right",
												children: "Entregador"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3 text-right",
												children: "Gorjeta"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3 text-right",
												children: "Taxa BTM"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3 text-center",
												children: "Conferência"
											})
										]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
										className: "divide-y divide-slate-100",
										children: [financialAudit.filteredRows.slice(0, 120).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: r.audit.ok ? "hover:bg-orange-50/20" : "bg-red-50/60",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2 px-3 font-mono-num font-extrabold text-slate-900 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["#", r.pedido.id] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[10px] font-normal text-slate-500",
														children: formatDateTime(r.pedido.createdAt)
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2 px-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-bold text-slate-900",
														children: r.lojaNome
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-[11px] text-slate-500",
														children: [
															r.pedido.clienteNome || "Cliente",
															" · ",
															formatOrderStatusLabel(r.pedido.status, r.pedido)
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2 px-3 font-bold text-slate-700 whitespace-nowrap",
													children: r.forma
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2 px-3 text-right font-mono-num tabular-nums text-slate-700 whitespace-nowrap",
													children: formatBRL(r.subtotalCents / 100)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2 px-3 text-right font-mono-num tabular-nums text-slate-700 whitespace-nowrap",
													children: formatBRL(r.freteCents / 100)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2 px-3 text-right font-mono-num tabular-nums text-amber-700 whitespace-nowrap",
													children: r.cupomCents > 0 ? `-${formatBRL(r.cupomCents / 100)}` : "R$ 0,00"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2 px-3 text-right font-mono-num tabular-nums font-extrabold text-slate-900 whitespace-nowrap",
													children: formatBRL(r.audit.totalClienteCents / 100)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2 px-3 text-right font-mono-num tabular-nums font-bold text-slate-800 whitespace-nowrap",
													children: formatBRL(r.audit.valorLojaCents / 100)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2 px-3 text-right font-mono-num tabular-nums font-bold text-slate-800 whitespace-nowrap",
													children: formatBRL(r.audit.valorEntregadorCents / 100)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2 px-3 text-right font-mono-num tabular-nums font-bold text-emerald-700 whitespace-nowrap",
													children: formatBRL(r.audit.gorjetaCents / 100)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2 px-3 text-right font-mono-num tabular-nums font-extrabold text-[#FF6A00] whitespace-nowrap",
													children: formatBRL(r.audit.valorAppCents / 100)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2 px-3 text-center whitespace-nowrap",
													children: r.audit.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3" }), "OK"]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														title: r.audit.motivo,
														className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-100 text-red-700 text-[10px] font-extrabold",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3 h-3" }), formatBRL(r.audit.diferencaCents / 100)]
													})
												})
											]
										}, r.pedido.id)), financialAudit.filteredRows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											colSpan: 12,
											className: "py-8 text-center text-slate-500",
											children: "Nenhum pedido pago encontrado para os filtros aplicados."
										}) })]
									}),
									financialAudit.filteredRows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "bg-slate-100 border-t-2 border-slate-300 font-extrabold text-slate-900",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												colSpan: 3,
												className: "py-2.5 px-3 uppercase text-[11px]",
												children: [
													"TOTAIS (",
													financialAudit.filteredRows.length,
													" pedidos)"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right font-mono-num tabular-nums whitespace-nowrap",
												children: formatBRL(financialAudit.totals.subtotalCents / 100)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right font-mono-num tabular-nums whitespace-nowrap",
												children: formatBRL(financialAudit.totals.freteCents / 100)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3 text-right font-mono-num tabular-nums text-amber-700 whitespace-nowrap",
												children: ["-", formatBRL(financialAudit.totals.cupomCents / 100)]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right font-mono-num tabular-nums whitespace-nowrap",
												children: formatBRL(financialAudit.totals.totalClienteCents / 100)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right font-mono-num tabular-nums whitespace-nowrap",
												children: formatBRL(financialAudit.totals.valorLojaCents / 100)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right font-mono-num tabular-nums whitespace-nowrap",
												children: formatBRL(financialAudit.totals.valorEntregadorCents / 100)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right font-mono-num tabular-nums text-emerald-700 whitespace-nowrap",
												children: formatBRL(financialAudit.totals.gorjetaCents / 100)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right font-mono-num tabular-nums text-[#FF6A00] whitespace-nowrap",
												children: formatBRL(financialAudit.totals.valorAppCents / 100)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-center text-[10px] font-extrabold text-emerald-700",
												children: financialAudit.divergentRows.length === 0 ? "100% OK" : "AUDITAR"
											})
										]
									}) })
								]
							})
						})]
					})
				]
			}),
			subTab === "LOJISTAS" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-orange-200 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[#FF6A00] absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: lojaSearch,
									onChange: (e) => setLojaSearch(e.target.value),
									placeholder: "Filtrar por loja ou chave Pix...",
									className: "w-full h-9 pl-9 pr-3 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: lojaStatusFilter,
								onChange: (e) => setLojaStatusFilter(e.target.value),
								className: "h-9 px-2.5 rounded-lg border border-orange-200 bg-white text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF6A00]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "TODOS",
										children: "Status: Todos"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "A_PAGAR",
										children: "A pagar (com saldo)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "PAGOS",
										children: "Pagos"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: lojaCityFilter,
								onChange: (e) => setLojaCityFilter(e.target.value),
								className: "h-9 px-2.5 rounded-lg border border-orange-200 bg-white text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF6A00]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "TODAS",
									children: "Cidade: Todas"
								}), cidadesLojas.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c,
									children: c
								}, c))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: lojaPeriodFilter,
								onChange: (e) => setLojaPeriodFilter(e.target.value),
								className: "h-9 px-2.5 rounded-lg border border-orange-200 bg-white text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF6A00]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "TODOS",
										children: "Período: Todo o histórico"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "HOJE",
										children: "Hoje"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "7D",
										children: "Últimos 7 dias"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "30D",
										children: "Últimos 30 dias"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-xs",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left border-collapse text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-[#FF6A00] text-white text-[11px] font-bold uppercase",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Lojista"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Pagamento do Cliente no Caixa"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Chave Pix"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right",
										children: "A Receber"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right",
										children: "Já Pago"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Último Pagamento"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right",
										children: "Ação"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
								className: "divide-y divide-slate-100",
								children: [filteredLojistas.map((l) => {
									const saldoCents = Math.max(0, toCents(l.saldoReceber));
									const lastPay = lastPayByLojaId.get(l.id);
									const custInfo = lojaCustomerPayMap.get(l.id);
									const hasOrders = Boolean(custInfo && (custInfo.confirmedCount > 0 || custInfo.unconfirmedCount > 0));
									const hasManualBonus = movimentacoes.some((m) => m.tipo === "BONUS_SALDO_LOJA" && m.alvoTipo === "LOJA" && m.alvoId === l.id);
									const paymentConfirmed = !hasOrders || Boolean(custInfo && custInfo.confirmedCount > 0) || hasManualBonus;
									const caixaHasSaldo = metrics.saldoEmCaixaCents > 0;
									const canPay = saldoCents > 0 && paymentConfirmed && caixaHasSaldo;
									const latestOrder = custInfo?.recentOrders[0];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-orange-50/30",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-extrabold text-slate-900",
													children: l.nome
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-slate-500",
													children: l.cidade || "-"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-[11px]",
												children: custInfo && custInfo.totalClientePagoCents > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "font-bold text-slate-800",
														children: [
															"Valor do pedido do cliente:",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-num",
																children: formatBRL(custInfo.totalClientePagoCents / 100)
															}),
															" ",
															"— Já entrou no caixa:",
															" ",
															custInfo.jaEntrouNoCaixa ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-emerald-700",
																children: "SIM"
															}) : custInfo.somenteDinheiro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-amber-700",
																children: "Dinheiro c/ entregador"
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-red-600",
																children: "NÃO"
															})
														]
													}), latestOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-slate-600",
														children: [
															"Cliente ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: latestOrder.clienteNome }),
															" pagou",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "font-mono-num",
																children: formatBRL(latestOrder.valorTotalCents / 100)
															}),
															" ",
															"(",
															latestOrder.formaPagamento,
															")",
															custInfo.confirmedCount > 1 ? ` · +${custInfo.confirmedCount - 1} pedido(s)` : ""
														]
													})]
												}) : hasOrders ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-red-600 font-extrabold",
													children: "Já entrou no caixa: NÃO (aguardando pagamento do cliente)"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-slate-400",
													children: "Sem pedidos vinculados"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-[11px] text-slate-600",
												children: (() => {
													const pixKey = normalizeValidPixKey(l.chavePix);
													const copyId = `loja-row-${l.id}`;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1 min-w-[200px]",
														children: [
															pixKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center gap-1.5",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "text-slate-600",
																	children: [
																		"Chave Pix:",
																		" ",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																			className: "font-mono-num text-slate-900 break-all",
																			children: pixKey
																		})
																	]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => void handleCopyPixKey(pixKey, copyId),
																	className: "h-6 px-2 rounded-md border border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FF6A00] hover:text-white hover:border-[#FF6A00] text-[#FF6A00] text-[10px] font-extrabold inline-flex items-center gap-1 transition-colors cursor-pointer",
																	children: copiedPixKeyId === copyId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3" }), "Copiado"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3 h-3" }), "Copiar"] })
																})]
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "font-mono-num text-slate-500",
																children: "Pix: Não cadastrado"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[11px] text-slate-700",
																children: ["Titular do Pix: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "text-slate-900",
																	children: l.nome
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[10px] font-bold text-amber-800",
																children: "Pix só será pago para titular com nome da loja"
															})
														]
													});
												})()
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3 text-right font-mono-num tabular-nums font-extrabold text-[#FF6A00]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: formatBRL(saldoCents / 100) }), toCents(l.saldoDevedor) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[10px] font-extrabold text-red-600 mt-0.5",
													children: ["Débito: ", formatBRL(l.saldoDevedor)]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right font-mono-num tabular-nums font-bold text-emerald-700",
												children: formatBRL(l.totalPago)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-[11px] text-slate-600",
												children: lastPay ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-emerald-700",
															children: "Pago"
														}),
														" ·",
														" ",
														lastPay.formaPagamento,
														" · ",
														formatDateTime(lastPay.dataHora)
													] }), lastPay.clienteNome && lastPay.valorClientePago ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] font-bold text-slate-700",
														children: [
															"Cliente ",
															lastPay.clienteNome,
															" pagou ",
															formatBRL(lastPay.valorClientePago)
														]
													}) : latestOrder ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] font-bold text-slate-700",
														children: [
															"Cliente ",
															latestOrder.clienteNome,
															" pagou",
															" ",
															formatBRL(latestOrder.valorTotalCents / 100)
														]
													}) : null]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-slate-400",
													children: "Nenhum registrado"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "inline-flex items-center justify-end gap-1.5 flex-wrap",
													children: [toCents(l.saldoDevedor) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: isWorking,
														onClick: () => openReceiveDebtModal("LOJA", l),
														className: "h-8 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-40",
														children: "Receber Débito"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: isWorking || !canPay,
														title: saldoCents <= 0 ? "Sem saldo pendente" : !paymentConfirmed ? "Travado: pagamento do cliente ainda não entrou no Caixa" : !caixaHasSaldo ? "Travado: saldo confirmado em Caixa insuficiente" : "Pagar lojista (exige PIN de 4 dígitos)",
														onClick: () => openPayModal("LOJA", l),
														className: "h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed",
														children: saldoCents <= 0 ? "Quitado" : !paymentConfirmed ? "Aguard. Cliente" : !caixaHasSaldo ? "Sem Saldo" : "Pagar"
													})]
												})
											})
										]
									}, l.id);
								}), filteredLojistas.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 7,
									className: "py-8 text-center text-slate-500",
									children: "Nenhum lojista encontrado com os filtros selecionados."
								}) })]
							})]
						})
					}),
					filteredLojistaPagamentos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-slate-200 rounded-xl p-4 space-y-2.5 shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-xs font-extrabold uppercase text-slate-700",
							children: [
								"Pagamentos Efetuados para Lojistas (",
								filteredLojistaPagamentos.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-slate-100 text-xs",
							children: filteredLojistaPagamentos.slice(0, 20).map((m) => {
								const fallbackInfo = m.alvoId ? lojaCustomerPayMap.get(m.alvoId)?.recentOrders[0] : void 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-2.5 flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-extrabold text-slate-900",
													children: m.paraQuem
												}),
												m.cidade ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-slate-500",
													children: [" · ", m.cidade]
												}) : null,
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-slate-500",
													children: [" · ", m.formaPagamento]
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-slate-500",
												children: [
													formatDateTime(m.dataHora),
													" · Pago por ",
													m.quemFez,
													" · ",
													m.motivo
												]
											}),
											m.pedidosRef && m.pedidosRef.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-bold text-emerald-700",
												children: m.pedidosRef.slice(0, 3).map((ref) => `Cliente ${ref.clienteNome} pagou ${formatBRL(ref.valorTotal)} (Pedido #${ref.pedidoId})`).join(" · ")
											}) : m.clienteNome && m.valorClientePago ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-bold text-emerald-700",
												children: [
													"Cliente ",
													m.clienteNome,
													" pagou ",
													formatBRL(m.valorClientePago)
												]
											}) : fallbackInfo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-bold text-emerald-700",
												children: [
													"Cliente ",
													fallbackInfo.clienteNome,
													" pagou",
													" ",
													formatBRL(fallbackInfo.valorTotalCents / 100),
													" (Pedido #",
													fallbackInfo.pedidoId,
													")"
												]
											}) : null
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-num tabular-nums font-extrabold text-emerald-700",
											children: formatBRL(m.valor)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] font-bold uppercase text-emerald-700",
											children: "Pago"
										})]
									})]
								}, m.id);
							})
						})]
					})
				]
			}),
			subTab === "ENTREGADORES" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-orange-200 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[#FF6A00] absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: driverSearch,
									onChange: (e) => setDriverSearch(e.target.value),
									placeholder: "Filtrar por entregador ou chave Pix...",
									className: "w-full h-9 pl-9 pr-3 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: driverStatusFilter,
								onChange: (e) => setDriverStatusFilter(e.target.value),
								className: "h-9 px-2.5 rounded-lg border border-orange-200 bg-white text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF6A00]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "TODOS",
										children: "Status: Todos"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "A_PAGAR",
										children: "A pagar (com saldo)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "PAGOS",
										children: "Pagos"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: driverPeriodFilter,
								onChange: (e) => setDriverPeriodFilter(e.target.value),
								className: "h-9 px-2.5 rounded-lg border border-orange-200 bg-white text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF6A00]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "TODOS",
										children: "Período: Todo o histórico"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "HOJE",
										children: "Hoje"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "7D",
										children: "Últimos 7 dias"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "30D",
										children: "Últimos 30 dias"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-xs",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left border-collapse text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-[#FF6A00] text-white text-[11px] font-bold uppercase",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Entregador"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Pagamento do Cliente no Caixa"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right",
										children: "Entregas + Gorjetas"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right",
										children: "A Receber"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right",
										children: "Já Pago"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Último Pagamento"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right",
										children: "Ação"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
								className: "divide-y divide-slate-100",
								children: [filteredEntregadores.map((e) => {
									const saldoCents = Math.max(0, toCents(e.saldoReceber));
									const lastPay = lastPayByDriverId.get(e.id);
									const brk = driverEarningsBreakdown.get(e.id) ?? {
										corridas: 0,
										entregasCents: 0,
										gorjetasCents: 0
									};
									const custInfo = driverCustomerPayMap.get(e.id);
									const hasOrders = Boolean(custInfo && (custInfo.confirmedCount > 0 || custInfo.unconfirmedCount > 0));
									const hasManualBonus = movimentacoes.some((m) => m.tipo === "BONUS_SALDO_ENTREGADOR" && m.alvoTipo === "ENTREGADOR" && m.alvoId === e.id);
									const paymentConfirmed = !hasOrders || Boolean(custInfo && custInfo.confirmedCount > 0) || hasManualBonus;
									const caixaHasSaldo = metrics.saldoEmCaixaCents > 0;
									const canPay = saldoCents > 0 && paymentConfirmed && caixaHasSaldo;
									const latestOrder = custInfo?.recentOrders[0];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-orange-50/30",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3",
												children: (() => {
													const pixKey = normalizeValidPixKey(e.pix);
													const copyId = `driver-row-${e.id}`;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1 min-w-[210px]",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "font-extrabold text-slate-900",
																children: e.nome
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[11px] text-slate-500",
																children: [
																	e.cidade || "-",
																	" · ",
																	brk.corridas,
																	" corrida(s)"
																]
															}),
															pixKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center gap-1.5 text-[11px]",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "text-slate-600",
																	children: [
																		"Chave Pix:",
																		" ",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																			className: "font-mono-num text-slate-900 break-all",
																			children: pixKey
																		})
																	]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => void handleCopyPixKey(pixKey, copyId),
																	className: "h-6 px-2 rounded-md border border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FF6A00] hover:text-white hover:border-[#FF6A00] text-[#FF6A00] text-[10px] font-extrabold inline-flex items-center gap-1 transition-colors cursor-pointer",
																	children: copiedPixKeyId === copyId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3" }), "Copiado"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3 h-3" }), "Copiar"] })
																})]
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] font-mono-num text-slate-500",
																children: "Pix: Não cadastrado"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[11px] text-slate-700",
																children: ["Titular do Pix: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "text-slate-900",
																	children: e.nome
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[10px] font-bold text-amber-800",
																children: "Pix só será pago para titular com nome do entregador"
															})
														]
													});
												})()
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-[11px]",
												children: custInfo && custInfo.totalClientePagoCents > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "font-bold text-slate-800",
														children: [
															"Pedido cliente:",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono-num",
																children: formatBRL(custInfo.totalClientePagoCents / 100)
															}),
															" ",
															"— Entrou no caixa:",
															" ",
															custInfo.jaEntrouNoCaixa ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-emerald-700",
																children: "SIM"
															}) : custInfo.somenteDinheiro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-amber-700",
																children: "Dinheiro c/ entregador"
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-red-600",
																children: "NÃO"
															})
														]
													}), latestOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-slate-600",
														children: [
															"Cliente ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: latestOrder.clienteNome }),
															" pagou",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "font-mono-num",
																children: formatBRL(latestOrder.valorTotalCents / 100)
															}),
															" ",
															"(",
															latestOrder.formaPagamento,
															")"
														]
													})]
												}) : hasOrders ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-red-600 font-extrabold",
													children: "Já entrou no caixa: NÃO"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-slate-400",
													children: "Sem entregas vinculadas"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3 text-right font-mono-num tabular-nums text-[11px] text-slate-700",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Entregas: ", formatBRL(brk.entregasCents / 100)] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-emerald-700 font-bold",
													children: ["Gorjetas: ", formatBRL(brk.gorjetasCents / 100)]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3 text-right font-mono-num tabular-nums font-extrabold text-[#FF6A00]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: formatBRL(saldoCents / 100) }), toCents(e.saldoDevedor) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[10px] font-extrabold text-red-600 mt-0.5",
													children: ["Débito: ", formatBRL(e.saldoDevedor)]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right font-mono-num tabular-nums font-bold text-emerald-700",
												children: formatBRL(e.totalPago)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-[11px] text-slate-600",
												children: lastPay ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-emerald-700",
															children: "Pago"
														}),
														" ·",
														" ",
														lastPay.formaPagamento,
														" · ",
														formatDateTime(lastPay.dataHora)
													] }), lastPay.clienteNome && lastPay.valorClientePago ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] font-bold text-slate-700",
														children: [
															"Cliente ",
															lastPay.clienteNome,
															" pagou ",
															formatBRL(lastPay.valorClientePago)
														]
													}) : latestOrder ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] font-bold text-slate-700",
														children: [
															"Cliente ",
															latestOrder.clienteNome,
															" pagou",
															" ",
															formatBRL(latestOrder.valorTotalCents / 100)
														]
													}) : null]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-slate-400",
													children: "Nenhum registrado"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "inline-flex items-center justify-end gap-1.5 flex-wrap",
													children: [toCents(e.saldoDevedor) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: isWorking,
														onClick: () => openReceiveDebtModal("ENTREGADOR", e),
														className: "h-8 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-40",
														children: "Receber Débito"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: isWorking || !canPay,
														title: saldoCents <= 0 ? "Sem saldo pendente" : !paymentConfirmed ? "Travado: pagamento do cliente ainda não entrou no Caixa" : !caixaHasSaldo ? "Travado: saldo confirmado em Caixa insuficiente" : "Pagar entregador (exige PIN de 4 dígitos)",
														onClick: () => openPayModal("ENTREGADOR", e),
														className: "h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed",
														children: saldoCents <= 0 ? "Quitado" : !paymentConfirmed ? "Aguard. Cliente" : !caixaHasSaldo ? "Sem Saldo" : "Pagar"
													})]
												})
											})
										]
									}, e.id);
								}), filteredEntregadores.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 7,
									className: "py-8 text-center text-slate-500",
									children: "Nenhum entregador encontrado com os filtros selecionados."
								}) })]
							})]
						})
					}),
					filteredDriverPagamentos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-slate-200 rounded-xl p-4 space-y-2.5 shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-xs font-extrabold uppercase text-slate-700",
							children: [
								"Pagamentos Efetuados para Entregadores (",
								filteredDriverPagamentos.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-slate-100 text-xs",
							children: filteredDriverPagamentos.slice(0, 20).map((m) => {
								const fallbackInfo = m.alvoId ? driverCustomerPayMap.get(m.alvoId)?.recentOrders[0] : void 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-2.5 flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-extrabold text-slate-900",
												children: m.paraQuem
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-slate-500",
												children: [" · ", m.formaPagamento]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-slate-500",
												children: [
													formatDateTime(m.dataHora),
													" · Pago por ",
													m.quemFez,
													" · ",
													m.motivo
												]
											}),
											m.pedidosRef && m.pedidosRef.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-bold text-emerald-700",
												children: m.pedidosRef.slice(0, 3).map((ref) => `Cliente ${ref.clienteNome} pagou ${formatBRL(ref.valorTotal)} (Pedido #${ref.pedidoId})`).join(" · ")
											}) : m.clienteNome && m.valorClientePago ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-bold text-emerald-700",
												children: [
													"Cliente ",
													m.clienteNome,
													" pagou ",
													formatBRL(m.valorClientePago)
												]
											}) : fallbackInfo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-bold text-emerald-700",
												children: [
													"Cliente ",
													fallbackInfo.clienteNome,
													" pagou",
													" ",
													formatBRL(fallbackInfo.valorTotalCents / 100),
													" (Pedido #",
													fallbackInfo.pedidoId,
													")"
												]
											}) : null
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-num tabular-nums font-extrabold text-emerald-700",
											children: formatBRL(m.valor)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] font-bold uppercase text-emerald-700",
											children: "Pago"
										})]
									})]
								}, m.id);
							})
						})]
					})
				]
			}),
			subTab === "DEVOLUCOES" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					invalidUnpaidRefundMovs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-red-50 border-2 border-red-300 p-3.5 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-extrabold text-red-900 flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-red-600 shrink-0" }),
								"Atenção: existe(m) ",
								invalidUnpaidRefundMovs.length,
								" devolução(ões) lançada(s) em pedido(s) sem pagamento concluído. Remova para restaurar o Caixa:"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-1.5",
							children: invalidUnpaidRefundMovs.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg bg-white border border-red-200 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["Pedido #", m.pedidoId ?? "—"] }),
									" · ",
									m.paraQuem,
									" ·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-red-700 font-mono-num",
										children: ["− ", formatBRL(m.valor)]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isWorking,
									onClick: () => {
										setReverseRefundModal(m);
										setReverseRefundPinInput("");
									},
									className: "h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
									children: "Estornar Lançamento Indevido"
								})]
							}, m.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-orange-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5",
							children: [
								{
									id: "PENDENTES",
									label: `Pendentes (${pendingDevolucoesCount})`
								},
								{
									id: "TODOS",
									label: "Todos Pagos"
								},
								{
									id: "DEVOLVIDOS",
									label: "Já Devolvidos"
								}
							].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDevolucaoFilter(f.id),
								className: `h-8 px-3 rounded-lg text-xs font-extrabold whitespace-nowrap cursor-pointer ${devolucaoFilter === f.id ? "bg-[#FF6A00] text-white" : "bg-slate-100 text-slate-700 hover:bg-orange-50"}`,
								children: f.label
							}, f.id))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1 min-w-[220px] max-w-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[#FF6A00] absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: devolucaoSearch,
								onChange: (e) => setDevolucaoSearch(e.target.value),
								placeholder: "Buscar pedido #, cliente ou loja...",
								className: "w-full h-9 pl-9 pr-3 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-xs",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left border-collapse text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-[#FF6A00] text-white text-[11px] font-bold uppercase",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Pedido"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Cliente"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Loja"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Status"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right",
										children: "Valor Pago"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Data"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right",
										children: "Ação"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
								className: "divide-y divide-slate-100",
								children: [pedidosDevolucao.slice(0, 60).map((p) => {
									const loja = lojasById.get(p.lojaId);
									const mov = movimentacoes.find((m) => m.tipo === "DEVOLUCAO_CLIENTE" && m.pedidoId === p.id);
									const isRefunded = p.status === "DEVOLVIDO" || Boolean(mov);
									const elig = getPedidoRefundEligibility(p);
									const isInvalidUnpaidRefund = Boolean(mov) && !elig.wasPaid;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-orange-50/30",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3 font-mono-num font-extrabold text-slate-900",
												children: ["#", p.id]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 font-bold text-slate-800",
												children: p.clienteNome
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-slate-600",
												children: loja?.nome || `Loja #${p.lojaId}`
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3",
												children: isInvalidUnpaidRefund ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-red-700 font-extrabold",
													children: "Devolução indevida (não pago)"
												}) : isRefunded ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-emerald-700 font-extrabold",
													children: ["Devolvido", mov ? ` (${mov.formaPagamento})` : ""]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-slate-700 font-bold",
													children: formatOrderStatusLabel(p.status, p)
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right font-mono-num tabular-nums font-extrabold text-slate-900",
												children: isRefunded && mov ? formatBRL(mov.valor) : formatBRL(elig.refundableCents / 100)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 font-mono-num text-[11px] text-slate-500 whitespace-nowrap",
												children: mov ? formatDateTime(mov.dataHora) : formatDateTime(p.createdAt)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right",
												children: isInvalidUnpaidRefund && mov ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: isWorking,
													onClick: () => {
														setReverseRefundModal(mov);
														setReverseRefundPinInput("");
													},
													className: "h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-40",
													children: "Remover Indevida"
												}) : isRefunded ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), "Concluído"]
												}) : !elig.canRefund ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] font-bold text-slate-400",
													children: "Pagamento não concluído"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: isWorking,
													onClick: () => openRefundModal(p),
													className: "h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-40",
													children: "Devolver para Cliente"
												})
											})
										]
									}, p.id);
								}), pedidosDevolucao.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 7,
									className: "py-8 text-center text-slate-500",
									children: "Nenhum pedido pago elegível encontrado nesta aba de devoluções."
								}) })]
							})]
						})
					})
				]
			}),
			subTab === "EXTRATO" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Entradas:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "font-mono-num tabular-nums text-emerald-700",
										children: ["+ ", formatBRL(metrics.entradasCents / 100)]
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-400",
									children: "−"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Saídas:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-mono-num tabular-nums text-slate-900",
										children: formatBRL(metrics.saidasCents / 100)
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-400",
									children: "−"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Devoluções:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-mono-num tabular-nums text-red-600",
										children: formatBRL(metrics.totalDevolucoesCents / 100)
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-400",
									children: "="
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Saldo em Caixa:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-mono-num tabular-nums text-[#FF6A00] text-sm",
										children: formatBRL(metrics.saldoEmCaixaCents / 100)
									})
								] }),
								metrics.aReceberEntregadorCents > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-amber-700 font-bold",
									children: ["· A receber entregador: ", formatBRL(metrics.aReceberEntregadorCents / 100)]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isWorking,
								onClick: () => void handleMigrarEntradasAntigas(),
								className: "h-8 px-3 rounded-lg bg-white hover:bg-orange-50 border border-orange-300 text-[#FF6A00] text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3 h-3" }), "Sincronizar Entradas"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-bold text-slate-500",
								children: [extratoRows.length, " lançamento(s)"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-orange-200 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[#FF6A00] absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: extratoSearch,
									onChange: (e) => setExtratoSearch(e.target.value),
									placeholder: "Buscar por cliente, loja, motivo, forma...",
									className: "w-full h-9 pl-9 pr-3 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "w-3.5 h-3.5 text-[#FF6A00] absolute left-3 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: extratoDirFilter,
									onChange: (e) => setExtratoDirFilter(e.target.value),
									className: "w-full h-9 pl-8 pr-2.5 rounded-lg border border-orange-200 bg-white text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF6A00]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "TODOS",
											children: "Tipo: Todas movimentações"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "ENTRADA",
											children: "Somente Entradas em Caixa"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "A_RECEBER",
											children: "Somente A receber do entregador"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "SAIDA",
											children: "Somente Saídas (Repasses, Saldos e Fidelidade)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "DEVOLUCAO",
											children: "Somente Devoluções"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: extratoPeriodFilter,
								onChange: (e) => setExtratoPeriodFilter(e.target.value),
								className: "h-9 px-2.5 rounded-lg border border-orange-200 bg-white text-xs font-bold text-slate-700 focus:outline-none focus:border-[#FF6A00]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "TODOS",
										children: "Período: Todo o histórico"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "HOJE",
										children: "Hoje"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "7D",
										children: "Últimos 7 dias"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "30D",
										children: "Últimos 30 dias"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-xs",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left border-collapse text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-[#FF6A00] text-white text-[11px] font-bold uppercase",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Data / Hora"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Tipo"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Quem fez → Para quem"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Forma"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Motivo / Descrição"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right",
										children: "Valor"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
								className: "divide-y divide-slate-100",
								children: [extratoRows.slice(0, 120).map((row) => {
									const isIn = row.direcao === "ENTRADA";
									const isCashRecv = row.direcao === "A_RECEBER";
									const isDev = row.direcao === "DEVOLUCAO";
									const linkedPedido = row.pedidoId ? pedidosByIdAll.get(Number(row.pedidoId)) ?? null : null;
									const msgCount = linkedPedido ? mensagensCountByPedidoId.get(linkedPedido.id) ?? 0 : 0;
									const admFin = linkedPedido ? getPedidoAdmFinalizacaoInfo(linkedPedido, data.registros) : null;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										onClick: linkedPedido ? () => setSelectedExtratoPedidoId(linkedPedido.id) : void 0,
										className: linkedPedido ? "hover:bg-[#FFF4EC] transition-colors cursor-pointer" : "hover:bg-slate-50/80",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 font-mono-num text-[11px] text-slate-500 whitespace-nowrap",
												children: formatDateTime(row.dataHora)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 whitespace-nowrap",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `inline-flex items-center gap-1 font-extrabold ${isIn ? "text-emerald-700" : isCashRecv ? "text-amber-700" : isDev ? "text-red-600" : "text-[#FF6A00]"}`,
													children: [isIn || isCashRecv ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownLeft, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-3.5 h-3.5" }), row.tipoLabel]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-slate-800",
														children: row.quemFez
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-slate-400",
														children: " → "
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-slate-900",
														children: row.paraQuem
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 font-bold text-slate-700 whitespace-nowrap",
												children: row.formaPagamento
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3 text-slate-600",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: row.motivo }),
													row.clienteInfo && !isIn && !isCashRecv && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[11px] font-bold text-emerald-700",
														children: row.clienteInfo
													}),
													linkedPedido && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-1.5 mt-1",
														children: [admFin?.finalizadoPorAdm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-[10px] font-extrabold text-amber-900",
															children: "Finalizado pelo ADM"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF0E6] border border-orange-200 text-[10px] font-extrabold text-[#FF6A00]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3 h-3" }), msgCount > 0 ? `${msgCount} msg · Ver conversas` : "Ver detalhes e conversas"]
														})]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: `py-2.5 px-3 text-right font-mono-num tabular-nums font-extrabold whitespace-nowrap ${isIn ? "text-emerald-700" : isCashRecv ? "text-amber-700" : isDev ? "text-red-600" : "text-slate-900"}`,
												children: [isIn ? "+ " : isCashRecv ? "⏳ " : "− ", formatBRL(row.valorCents / 100)]
											})
										]
									}, row.id);
								}), extratoRows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 6,
									className: "py-8 text-center text-slate-500",
									children: "Nenhuma movimentação encontrada para os filtros escolhidos."
								}) })]
							})]
						})
					})
				]
			}),
			subTab === "ZERAR_SALDOS" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-gradient-to-r from-red-600 to-[#FF6A00] text-white rounded-2xl p-5 shadow-md space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-5 h-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-extrabold",
									children: "Área Exclusiva · Limpar Saldos e Começar do Zero"
								})]
							}), caixaResetAtIso && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-bold bg-white/15 px-2.5 py-1 rounded-lg",
								children: ["Última limpeza: ", formatDateTime(caixaResetAtIso)]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-white/90 max-w-3xl leading-relaxed",
							children: [
								"Use este espaço exclusivo para zerar todos os saldos financeiros acumulados (Caixa, extrato, valores a pagar/pagos de lojistas e entregadores) e iniciar um novo ciclo limpo em ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 0,00" }),
								"."
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-orange-200 rounded-xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-slate-500",
										children: "Saldo atual em Caixa"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-1",
										children: formatBRL(metrics.saldoEmCaixaCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: [movimentacoes.length, " lançamento(s) no extrato serão limpos"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-orange-200 rounded-xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-slate-500",
										children: "Saldos das Lojas"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1",
										children: formatBRL(metrics.totalPagarLojistasCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: [data.lojas.length, " loja(s) terão saldo e total pago zerados"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-orange-200 rounded-xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-slate-500",
										children: "Saldos dos Entregadores"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1",
										children: formatBRL(metrics.totalPagarEntregadoresCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: [data.entregadores.length, " entregador(es) terão saldo e total pago zerados"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-slate-200 rounded-xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold uppercase text-slate-500",
										children: "Créditos dos Clientes (opcional)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-blue-700 mt-1",
										children: formatBRL(totalClientesCreditosCents / 100)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 mt-1",
										children: [data.clientes.length, " cliente(s) · só zera se você marcar abaixo"]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-xs text-emerald-900 flex items-start gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Seus cadastros continuam intactos:" }), " nenhuma loja, entregador, cliente, cardápio ou conta será apagada. Somente os valores financeiros do Caixa e saldos são zerados para começar do zero."] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleLimparSaldos,
						className: "bg-white border-2 border-red-200 rounded-2xl p-5 space-y-4 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 border-b border-red-100 pb-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold text-red-700",
									children: "Confirmar Limpeza dos Saldos (Exclusivo ADM)"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2.5 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-800 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: resetZerarClientes,
									onChange: (e) => setResetZerarClientes(e.target.checked),
									className: "w-4 h-4 accent-[#FF6A00]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Também zerar saldo de créditos/carteira dos clientes (",
									formatBRL(totalClientesCreditosCents / 100),
									")"
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: [
										"Digite ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-red-600 font-extrabold",
											children: "ZERAR"
										}),
										" para confirmar *"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: resetConfirmText,
									onChange: (e) => setResetConfirmText(e.target.value),
									placeholder: "ZERAR",
									className: "w-full h-10 px-3 rounded-lg border border-red-200 text-xs font-extrabold uppercase tracking-wider focus:outline-none focus:border-red-500"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "PIN de 4 dígitos do Caixa *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									maxLength: 4,
									required: true,
									value: resetPinInput,
									onChange: (e) => setResetPinInput(e.target.value.replace(/\D/g, "").slice(0, 4)),
									placeholder: "••••",
									className: "w-full h-10 px-3 rounded-lg border border-red-200 text-sm font-mono-num font-extrabold tracking-widest focus:outline-none focus:border-red-500"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: isWorking || resetConfirmText.trim().toUpperCase() !== "ZERAR" || resetPinInput.length !== 4,
								className: "h-11 px-6 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer disabled:opacity-45",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" }), "Limpar Saldos e Começar do Zero"]
							})
						]
					})
				]
			}),
			payModal && (() => {
				const custInfo = payModal.tipo === "LOJA" ? lojaCustomerPayMap.get(payModal.id) : driverCustomerPayMap.get(payModal.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-md w-full bg-white rounded-2xl border border-orange-200 overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-extrabold",
								children: payModal.tipo === "LOJA" ? "Pagar Lojista" : "Pagar Entregador"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPayModal(null),
								className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleConfirmPay,
							className: "p-5 space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] p-3 text-xs space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold text-slate-900",
											children: payModal.nome
										}),
										payModal.cidade && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-slate-600",
											children: ["Cidade: ", payModal.cidade]
										}),
										(() => {
											const modalPixKey = normalizeValidPixKey(payModal.chavePix);
											const modalCopyId = `pay-modal-${payModal.tipo}-${payModal.id}`;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-lg bg-white border border-[#FFD6BA] p-2.5 space-y-1",
												children: [
													modalPixKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-slate-700 min-w-0 break-all",
															children: [
																"Chave Pix:",
																" ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "font-mono-num text-slate-900",
																	children: modalPixKey
																})
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => void handleCopyPixKey(modalPixKey, modalCopyId),
															className: "h-7 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-extrabold inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer",
															children: copiedPixKeyId === modalCopyId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), "Copiado"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), "Copiar"] })
														})]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-slate-600 font-mono-num",
														children: "Pix: Não cadastrado"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-slate-700",
														children: [
															"Titular do Pix:",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-slate-900",
																children: payModal.nome
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] font-bold text-amber-800 pt-0.5",
														children: "Pix só será pago para titular com nome da loja"
													})
												]
											});
										})(),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-bold text-[#FF6A00]",
											children: ["Saldo a pagar: ", formatBRL(payModal.saldoReceberCents / 100)]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-slate-700",
											children: [
												"Saldo disponível no Caixa:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "font-mono-num text-emerald-700",
													children: formatBRL(metrics.saldoEmCaixaCents / 100)
												})
											]
										})
									]
								}),
								custInfo && custInfo.recentOrders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-emerald-50/70 border border-emerald-200 p-3 text-xs space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-extrabold text-emerald-800",
										children: [
											"Valor do pedido do cliente:",
											" ",
											formatBRL(custInfo.totalClientePagoCents / 100),
											" — Já entrou no caixa:",
											" ",
											custInfo.jaEntrouNoCaixa ? "SIM" : "NÃO"
										]
									}), custInfo.recentOrders.slice(0, 3).map((ord) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-700",
										children: [
											"• Cliente ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: ord.clienteNome }),
											" pagou",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-mono-num",
												children: formatBRL(ord.valorTotalCents / 100)
											}),
											" ",
											"(Pedido #",
											ord.pedidoId,
											" · ",
											ord.formaPagamento,
											")"
										]
									}, ord.pedidoId))]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Valor a pagar (R$) *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									inputMode: "decimal",
									required: true,
									value: payValorInput,
									onChange: (e) => setPayValorInput(e.target.value.replace(/[^0-9.,]/g, "")),
									className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Forma de pagamento *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-3 gap-2",
									children: [
										"Pix",
										"Dinheiro",
										"Transferência"
									].map((forma) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setPayForma(forma),
										className: `h-9 rounded-lg text-xs font-extrabold border transition-colors cursor-pointer ${payForma === forma ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-white text-slate-700 border-slate-200 hover:bg-orange-50"}`,
										children: forma
									}, forma))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Observação / Motivo"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: payMotivo,
									onChange: (e) => setPayMotivo(e.target.value),
									placeholder: "Ex: Saída - Repasse Lojista via Pix",
									className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-slate-50 border border-orange-200 p-3 space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-[11px] font-extrabold text-slate-800 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-3.5 h-3.5 text-[#FF6A00]" }), "PIN de Pagamento do ADM (4 dígitos) *"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "password",
											inputMode: "numeric",
											maxLength: 4,
											required: true,
											value: payPinInput,
											onChange: (e) => setPayPinInput(e.target.value.replace(/\D/g, "").slice(0, 4)),
											placeholder: "Digite os 4 dígitos",
											className: "w-full h-10 px-3 rounded-lg border border-orange-300 bg-white text-base font-mono-num font-black tracking-[0.4em] text-center focus:outline-none focus:border-[#FF6A00]"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-slate-500",
											children: "Você pode alterar este PIN em Ajuste Financeiro."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-end gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setPayModal(null),
										className: "h-10 px-4 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer",
										children: "Cancelar"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: isWorking || payPinInput.length !== 4,
										className: "h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
										children: "Confirmar Pagamento"
									})]
								})
							]
						})]
					})
				});
			})(),
			refundModalPedido && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md w-full bg-white rounded-2xl border border-red-200 overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-red-600 text-white px-5 py-3.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-sm font-extrabold",
							children: ["Devolver para Cliente — Pedido #", refundModalPedido.id]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setRefundModalPedido(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleConfirmRefund,
						className: "p-5 space-y-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-red-50 border border-red-200 p-3 text-xs space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-extrabold text-slate-900",
										children: ["Cliente: ", refundModalPedido.clienteNome]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-700",
										children: ["Loja: ", lojasById.get(refundModalPedido.lojaId)?.nome || `#${refundModalPedido.lojaId}`]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-bold text-red-700",
										children: [
											"Valor confirmado pago pelo cliente:",
											" ",
											formatBRL(getPedidoRefundEligibility(refundModalPedido).refundableCents / 100)
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-red-800 pt-1",
										children: "Ao confirmar, o valor devolvido será descontado do Caixa e abatido automaticamente do repasse do lojista e do entregador (se ainda não foi pago)."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-slate-700 mb-1",
								children: "Valor a devolver (R$) *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								inputMode: "decimal",
								required: true,
								value: refundValorInput,
								onChange: (e) => setRefundValorInput(e.target.value.replace(/[^0-9.,]/g, "")),
								className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold focus:outline-none focus:border-red-500"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-slate-700 mb-1",
								children: "Forma de devolução *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [
									"Pix",
									"Estorno",
									"Crédito no App"
								].map((forma) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setRefundForma(forma),
									className: `h-9 rounded-lg text-xs font-extrabold border transition-colors cursor-pointer ${refundForma === forma ? "bg-red-600 text-white border-red-600" : "bg-white text-slate-700 border-slate-200 hover:bg-red-50"}`,
									children: forma
								}, forma))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-slate-700 mb-1",
								children: "Motivo da devolução *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								required: true,
								rows: 2,
								value: refundMotivo,
								onChange: (e) => setRefundMotivo(e.target.value),
								placeholder: "Ex: Pedido veio errado / cliente não recebeu...",
								className: "w-full p-2.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-red-500"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-red-50/60 border border-red-200 p-3 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-[11px] font-extrabold text-red-900 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-3.5 h-3.5 text-red-600" }), "PIN de Pagamento do ADM (4 dígitos) *"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									maxLength: 4,
									required: true,
									value: refundPinInput,
									onChange: (e) => setRefundPinInput(e.target.value.replace(/\D/g, "").slice(0, 4)),
									placeholder: "Digite os 4 dígitos",
									className: "w-full h-10 px-3 rounded-lg border border-red-300 bg-white text-base font-mono-num font-black tracking-[0.4em] text-center focus:outline-none focus:border-red-500"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-end gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setRefundModalPedido(null),
									className: "h-10 px-4 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isWorking || refundPinInput.length !== 4,
									className: "h-10 px-5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
									children: "Confirmar Devolução"
								})]
							})
						]
					})]
				})
			}),
			reverseRefundModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md w-full bg-white rounded-2xl border border-red-200 overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-red-600 text-white px-5 py-3.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-sm font-extrabold",
							children: ["Remover Devolução Indevida — Pedido #", reverseRefundModal.pedidoId ?? "—"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setReverseRefundModal(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleConfirmReverseInvalidRefund,
						className: "p-5 space-y-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-red-50 border border-red-200 p-3 text-xs space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-extrabold text-slate-900",
										children: ["Cliente: ", reverseRefundModal.paraQuem]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-bold text-red-700",
										children: [
											"Valor a remover do Caixa: ",
											formatBRL(reverseRefundModal.valor),
											" (",
											reverseRefundModal.formaPagamento,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-red-800 pt-1",
										children: "O cliente não concluiu o pagamento deste pedido. Ao confirmar, o lançamento será removido do Caixa, o saldo e o Lucro do App serão restaurados imediatamente e eventual Crédito no App lançado por engano será estornado."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-red-50/60 border border-red-200 p-3 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-[11px] font-extrabold text-red-900 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-3.5 h-3.5 text-red-600" }), "PIN de Pagamento do ADM (4 dígitos) *"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									maxLength: 4,
									required: true,
									value: reverseRefundPinInput,
									onChange: (e) => setReverseRefundPinInput(e.target.value.replace(/\D/g, "").slice(0, 4)),
									placeholder: "Digite os 4 dígitos",
									className: "w-full h-10 px-3 rounded-lg border border-red-300 bg-white text-base font-mono-num font-black tracking-[0.4em] text-center focus:outline-none focus:border-red-500"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-end gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setReverseRefundModal(null),
									className: "h-10 px-4 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isWorking || reverseRefundPinInput.length !== 4,
									className: "h-10 px-5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
									children: "Confirmar e Corrigir Caixa"
								})]
							})
						]
					})]
				})
			}),
			receiveDebtModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md w-full bg-white rounded-2xl border border-emerald-200 overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-emerald-600 text-white px-5 py-3.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-sm font-extrabold",
							children: [
								"Receber Débito —",
								" ",
								receiveDebtModal.tipo === "LOJA" ? "Lojista" : "Entregador"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setReceiveDebtModal(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleConfirmReceiveDebt,
						className: "p-5 space-y-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-extrabold text-slate-900",
										children: receiveDebtModal.nome
									}),
									receiveDebtModal.cidade && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-600",
										children: ["Cidade: ", receiveDebtModal.cidade]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-bold text-red-700",
										children: ["Saldo devedor atual: ", formatBRL(receiveDebtModal.saldoDevedorCents / 100)]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-emerald-900 pt-0.5",
										children: [
											"Ao confirmar, o valor recebido baixa do saldo devedor e entra automaticamente como",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "ENTRADA" }),
											" no Saldo Disponível em Caixa."
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-slate-700 mb-1",
								children: "Valor recebido (R$) *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								inputMode: "decimal",
								required: true,
								value: receiveDebtValorInput,
								onChange: (e) => setReceiveDebtValorInput(e.target.value.replace(/[^0-9.,]/g, "")),
								className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono-num font-extrabold focus:outline-none focus:border-emerald-600"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-slate-700 mb-1",
								children: "Forma de recebimento *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [
									"Pix",
									"Dinheiro",
									"Transferência"
								].map((forma) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setReceiveDebtForma(forma),
									className: `h-9 rounded-lg text-xs font-extrabold border transition-colors cursor-pointer ${receiveDebtForma === forma ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-700 border-slate-200 hover:bg-emerald-50"}`,
									children: forma
								}, forma))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-slate-700 mb-1",
								children: "Observação / Motivo"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: receiveDebtMotivo,
								onChange: (e) => setReceiveDebtMotivo(e.target.value),
								className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-emerald-50/70 border border-emerald-200 p-3 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-[11px] font-extrabold text-emerald-900 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-3.5 h-3.5 text-emerald-600" }), "PIN de Pagamento do ADM (4 dígitos) *"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									maxLength: 4,
									required: true,
									value: receiveDebtPinInput,
									onChange: (e) => setReceiveDebtPinInput(e.target.value.replace(/\D/g, "").slice(0, 4)),
									placeholder: "Digite os 4 dígitos",
									className: "w-full h-10 px-3 rounded-lg border border-emerald-300 bg-white text-base font-mono-num font-black tracking-[0.4em] text-center focus:outline-none focus:border-emerald-600"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-end gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setReceiveDebtModal(null),
									className: "h-10 px-4 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isWorking || receiveDebtPinInput.length !== 4,
									className: "h-10 px-5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-50",
									children: "Confirmar Recebimento"
								})]
							})
						]
					})]
				})
			}),
			selectedExtratoPedidoId !== null && (() => {
				const selectedPedido = pedidosByIdAll.get(selectedExtratoPedidoId);
				if (!selectedPedido) return null;
				const selectedLoja = lojasById.get(selectedPedido.lojaId);
				const selectedEnt = selectedPedido.entregadorId ? data.entregadores.find((e) => e.id === selectedPedido.entregadorId) ?? null : null;
				const pedidoAuditRegistros = (data.registros ?? []).filter((r) => new RegExp(`#${selectedPedido.id}(?!\\d)`).test(String(r.descricao || "")));
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4",
					onClick: () => setSelectedExtratoPedidoId(null),
					role: "dialog",
					"aria-modal": "true",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-hidden shadow-2xl border border-orange-200 flex flex-col",
						onClick: (e) => e.stopPropagation(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold text-white/85 uppercase tracking-wide",
										children: "Registro do Pedido no Extrato"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-lg font-extrabold font-mono-num",
										children: [
											"Pedido #",
											selectedPedido.id,
											" · ",
											formatOrderStatusLabel(selectedPedido.status, selectedPedido)
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-white/90 truncate mt-0.5",
										children: [
											selectedLoja?.nome || `Loja #${selectedPedido.lojaId}`,
											" · Cliente: ",
											selectedPedido.clienteNome,
											selectedEnt ? ` · Entregador: ${selectedEnt.nome}` : ""
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSelectedExtratoPedidoId(null),
								className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 sm:p-5 overflow-y-auto space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono-num",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-xl bg-slate-50 border border-slate-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-sans text-slate-500",
												children: "Total Pedido"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-extrabold text-slate-900 mt-0.5",
												children: formatBRL(selectedPedido.valorTotal)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-xl bg-slate-50 border border-slate-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-sans text-slate-500",
												children: "Loja"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-extrabold text-emerald-700 mt-0.5",
												children: formatBRL(selectedPedido.valorLoja)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-xl bg-slate-50 border border-slate-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-sans text-slate-500",
												children: "Entregador"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-extrabold text-slate-900 mt-0.5",
												children: formatBRL(selectedPedido.valorEntregador)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-xl bg-orange-50 border border-orange-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-sans text-slate-600",
												children: "BTM (App)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-extrabold text-[#FF6A00] mt-0.5",
												children: formatBRL(selectedPedido.valorApp)
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmOrderConversationsPanel, {
									pedido: selectedPedido,
									mensagens: data.pedidoMensagens ?? [],
									registros: data.registros,
									admNome,
									onSendMessage: handleAdmExtratoSendMessage
								}),
								pedidoAuditRegistros.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white border border-slate-200 rounded-2xl overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "px-4 py-2.5 bg-slate-50 border-b border-slate-200",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
											className: "text-xs font-extrabold text-slate-800",
											children: [
												"Registros de Auditoria do Pedido (",
												pedidoAuditRegistros.length,
												")"
											]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "divide-y divide-slate-100 max-h-44 overflow-y-auto text-xs",
										children: pedidoAuditRegistros.slice(0, 15).map((reg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-4 py-2.5 flex justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-700 break-words",
												children: reg.descricao
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-mono-num text-slate-400 shrink-0",
												children: formatDateTime(reg.createdAt)
											})]
										}, reg.id))
									})]
								})
							]
						})]
					})
				});
			})()
		]
	});
};
// src/components/AdmAtendimentosTab.tsx
function normStr(v) {
	return String(v ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
}
function digitsOnly(v) {
	return String(v ?? "").replace(/\D/g, "");
}
function getInitials(name) {
	const parts = String(name ?? "").trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "BT";
	if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
	return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
function isDriverBlocked(ent, nowMs) {
	if (ent.bloqueado) return true;
	if (ent.bloqueadoAte) {
		const until = Date.parse(ent.bloqueadoAte);
		if (Number.isFinite(until) && until > nowMs) return true;
	}
	return false;
}
function isLojaBlocked(loja) {
	return Boolean(loja.bloqueadaAdm);
}
function isWithinLastDays(iso, days, nowMs) {
	if (!iso) return false;
	const ts = Date.parse(iso);
	if (!Number.isFinite(ts)) return false;
	return nowMs - ts <= days * 24 * 60 * 60 * 1e3;
}
function isSameMonth(iso, now) {
	if (!iso) return false;
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return false;
	return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
}
function formatMoneyInputValue(raw) {
	const cleaned = raw.replace(/R\$/gi, "").replace(/\s+/g, "").replace(/\./g, "").replace(",", ".");
	const num = Number(cleaned);
	return Number.isFinite(num) ? num : NaN;
}
function AvatarFrame({ src, name, fallbackIcon, size = "md", onOrange = false }) {
	const [failed, setFailed] = (0, import_react.useState)(false);
	const sizeClass = size === "lg" ? "w-16 h-16 sm:w-20 sm:h-20 text-xl rounded-2xl" : size === "sm" ? "w-10 h-10 text-xs rounded-xl" : "w-12 h-12 text-sm rounded-xl";
	if (typeof src === "string" && src.trim().length > 4 && !failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt: name,
		referrerPolicy: "no-referrer",
		onError: () => setFailed(true),
		className: `${sizeClass} object-cover shrink-0 border-2 ${onOrange ? "border-white/70 bg-white" : "border-orange-100 bg-orange-50"}`
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `${sizeClass} shrink-0 flex items-center justify-center font-extrabold tracking-tight ${onOrange ? "bg-white/20 text-white border-2 border-white/40" : "bg-[#FFF0E5] text-[#FF6A00] border border-orange-200"}`,
		children: fallbackIcon ?? getInitials(name)
	});
}
function AdmAtendimentosTab({ data, admNome, isMainAdmin, isWorking, lockedCity, presenceNowMs, admPlatformRules, apiFetch, runAdmCall, onRefresh, onNotify, onOpenAddLoja, onExportLojasBackup, exportingBackup, onOpenLojaGear, onOpenAddDriver, onOpenFinalizeOrder, openDeliverableOrdersCount, onOpenDriverGear, onDecideVehicleChange, vehicleReqBusyId, onOpenClientCoupon, onOpenDeleteClient, onOpenDeleteLoja, onOpenDeleteDriver, onOpenClientGear, initialSection = "LOJAS", resetDetailSignal }) {
	const [section, setSection] = (0, import_react.useState)(initialSection);
	const [detail, setDetail] = (0, import_react.useState)(null);
	const [globalQuery, setGlobalQuery] = (0, import_react.useState)("");
	const [orderStatusFilter, setOrderStatusFilter] = (0, import_react.useState)("TODOS");
	const [orderLojaFilter, setOrderLojaFilter] = (0, import_react.useState)("ALL");
	const [clienteTab, setClienteTab] = (0, import_react.useState)("PEDIDOS");
	const [lojaTab, setLojaTab] = (0, import_react.useState)("PEDIDOS");
	const [entregadorTab, setEntregadorTab] = (0, import_react.useState)("ENTREGAS");
	const [pedidoExtratoOpen, setPedidoExtratoOpen] = (0, import_react.useState)(false);
	const [clientLedger, setClientLedger] = (0, import_react.useState)([]);
	const [clientLedgerLoading, setClientLedgerLoading] = (0, import_react.useState)(false);
	const [saldoModal, setSaldoModal] = (0, import_react.useState)(null);
	const [saldoValorInput, setSaldoValorInput] = (0, import_react.useState)("");
	const [saldoMotivoInput, setSaldoMotivoInput] = (0, import_react.useState)("");
	const [saldoConfirmStep, setSaldoConfirmStep] = (0, import_react.useState)(false);
	const [saldoBusy, setSaldoBusy] = (0, import_react.useState)(false);
	const [payModal, setPayModal] = (0, import_react.useState)(null);
	const [payValorInput, setPayValorInput] = (0, import_react.useState)("");
	const [payConfirmStep, setPayConfirmStep] = (0, import_react.useState)(false);
	const [payBusy, setPayBusy] = (0, import_react.useState)(false);
	const [copiedPix, setCopiedPix] = (0, import_react.useState)(false);
	const [blockModal, setBlockModal] = (0, import_react.useState)(null);
	const [blockBusy, setBlockBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (resetDetailSignal && resetDetailSignal > 0) setDetail(null);
	}, [resetDetailSignal]);
	const loadClientExtrato = (0, import_react.useCallback)(async (clienteId) => {
		setClientLedgerLoading(true);
		try {
			const res = await apiFetch(`/api/adm/atendimentos/extrato-cliente/${clienteId}`);
			setClientLedger(Array.isArray(res?.items) ? res.items : []);
		} catch {
			setClientLedger([]);
		} finally {
			setClientLedgerLoading(false);
		}
	}, [apiFetch]);
	(0, import_react.useEffect)(() => {
		if (detail?.type === "CLIENTE") loadClientExtrato(detail.id);
		else setClientLedger([]);
	}, [detail, loadClientExtrato]);
	const atendimentoSaldoMovs = (0, import_react.useMemo)(() => parseAtendimentoSaldoMovs(data.configuracoes), [data.configuracoes]);
	const caixaMovs = (0, import_react.useMemo)(() => parseCaixaMovimentacoes(data.configuracoes), [data.configuracoes]);
	const pendingVehicleRequests = (0, import_react.useMemo)(() => parseDriverVehicleChangeRequests(data.configuracoes).filter((r) => r.status === "PENDENTE"), [data.configuracoes]);
	const lojasById = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const l of data.lojas) map.set(l.id, l);
		return map;
	}, [data.lojas]);
	const clientesById = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const c of data.clientes) map.set(c.id, c);
		return map;
	}, [data.clientes]);
	const entregadoresById = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const e of data.entregadores) map.set(e.id, e);
		return map;
	}, [data.entregadores]);
	const pedidosById = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const p of data.pedidos) map.set(p.id, p);
		return map;
	}, [data.pedidos]);
	const mensagensCountByPedidoId = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const m of data.pedidoMensagens ?? []) {
			const pid = Number(m.pedidoId);
			if (pid > 0) map.set(pid, (map.get(pid) ?? 0) + 1);
		}
		return map;
	}, [data.pedidoMensagens]);
	const handleAdmSendOrderMessage = (0, import_react.useCallback)(async (payload) => {
		await apiFetch(`/api/pedidos/${payload.pedidoId}/mensagens`, {
			method: "POST",
			body: JSON.stringify(payload)
		});
		await onRefresh();
	}, [apiFetch, onRefresh]);
	const qNorm = normStr(globalQuery);
	const qDigits = digitsOnly(globalQuery);
	const cityMatches = (0, import_react.useCallback)((candidate) => {
		if (!lockedCity) return true;
		const nLocked = normStr(lockedCity);
		const nCand = normStr(candidate);
		return Boolean(nCand && (nCand === nLocked || nCand.includes(nLocked) || nLocked.includes(nCand)));
	}, [lockedCity]);
	const filteredLojas = (0, import_react.useMemo)(() => {
		return data.lojas.filter((l) => cityMatches(l.cidade || l.endereco)).filter((l) => {
			if (!qNorm && !qDigits) return true;
			const hay = normStr(`${l.nome} ${l.categoria} ${l.cidade ?? ""} ${l.endereco} ${l.email}`);
			const numHay = digitsOnly(`${l.telefone ?? ""} ${l.documento ?? ""} ${l.id}`);
			return qNorm && hay.includes(qNorm) || qDigits.length >= 2 && numHay.includes(qDigits);
		});
	}, [
		data.lojas,
		cityMatches,
		qNorm,
		qDigits
	]);
	const filteredClientes = (0, import_react.useMemo)(() => {
		return data.clientes.filter((c) => cityMatches(c.cidade || c.enderecoPadrao)).filter((c) => {
			if (!qNorm && !qDigits) return true;
			const hay = normStr(`${c.nome} ${c.email} ${c.cidade ?? ""} ${c.enderecoPadrao}`);
			const numHay = digitsOnly(`${c.telefone ?? ""} ${c.cpf ?? ""} ${c.id}`);
			return qNorm && hay.includes(qNorm) || qDigits.length >= 2 && numHay.includes(qDigits);
		});
	}, [
		data.clientes,
		cityMatches,
		qNorm,
		qDigits
	]);
	const filteredEntregadores = (0, import_react.useMemo)(() => {
		return data.entregadores.filter((e) => cityMatches(e.cidade || e.endereco)).filter((e) => {
			if (!qNorm && !qDigits) return true;
			const hay = normStr(`${e.nome} ${e.email} ${e.veiculo} ${e.cidade ?? ""}`);
			const numHay = digitsOnly(`${e.telefone ?? ""} ${e.cpf ?? ""} ${e.id}`);
			return qNorm && hay.includes(qNorm) || qDigits.length >= 2 && numHay.includes(qDigits);
		});
	}, [
		data.entregadores,
		cityMatches,
		qNorm,
		qDigits
	]);
	const filteredPedidos = (0, import_react.useMemo)(() => {
		return [...data.pedidos].sort((a, b) => Date.parse(b.createdAt || "") - Date.parse(a.createdAt || "")).filter((p) => {
			const loja = lojasById.get(p.lojaId);
			if (!cityMatches(loja?.cidade || p.enderecoEntrega)) return false;
			if (orderLojaFilter !== "ALL" && String(p.lojaId) !== orderLojaFilter) return false;
			if (orderStatusFilter !== "TODOS" && p.status !== orderStatusFilter) return false;
			if (!qNorm && !qDigits) return true;
			const cli = p.clienteId ? clientesById.get(p.clienteId) : void 0;
			const ent = p.entregadorId ? entregadoresById.get(p.entregadorId) : void 0;
			const hay = normStr(`#${p.id} ${p.clienteNome} ${loja?.nome ?? ""} ${ent?.nome ?? ""} ${p.enderecoEntrega} ${formatOrderStatusLabel(p.status, p)}`);
			const numHay = digitsOnly(`${p.id} ${cli?.telefone ?? ""} ${loja?.telefone ?? ""} ${ent?.telefone ?? ""}`);
			return qNorm && hay.includes(qNorm) || qDigits.length >= 1 && numHay.includes(qDigits);
		});
	}, [
		data.pedidos,
		lojasById,
		clientesById,
		entregadoresById,
		cityMatches,
		orderLojaFilter,
		orderStatusFilter,
		qNorm,
		qDigits
	]);
	const openClienteDetail = (id) => {
		setClienteTab("PEDIDOS");
		setDetail({
			type: "CLIENTE",
			id
		});
	};
	const openLojaDetail = (id) => {
		setLojaTab("PEDIDOS");
		setDetail({
			type: "LOJA",
			id
		});
	};
	const openEntregadorDetail = (id) => {
		setEntregadorTab("ENTREGAS");
		setDetail({
			type: "ENTREGADOR",
			id
		});
	};
	const openPedidoDetail = (id) => {
		setPedidoExtratoOpen(false);
		setDetail({
			type: "PEDIDO",
			id
		});
	};
	const openSaldoAction = (alvoTipo, alvoId, alvoNome, saldoAtualCents, operacao) => {
		setSaldoModal({
			alvoTipo,
			alvoId,
			alvoNome,
			saldoAtualCents,
			operacao
		});
		setSaldoValorInput(operacao === "EDITAR" ? fromCents(saldoAtualCents).toFixed(2).replace(".", ",") : "");
		setSaldoMotivoInput("");
		setSaldoConfirmStep(operacao === "ZERAR");
	};
	const handleProceedSaldoConfirm = (e) => {
		e.preventDefault();
		if (!saldoModal) return;
		if (saldoModal.operacao !== "ZERAR") {
			const parsed = formatMoneyInputValue(saldoValorInput);
			if (!Number.isFinite(parsed) || parsed < 0) {
				onNotify("err", "Informe um valor válido em reais.");
				return;
			}
			if (saldoModal.operacao === "DAR" && parsed <= 0) {
				onNotify("err", "Informe um valor maior que R$ 0,00 para dar saldo.");
				return;
			}
		}
		setSaldoConfirmStep(true);
	};
	const handleExecuteSaldoAction = async () => {
		if (!saldoModal || saldoBusy) return;
		const valorNum = saldoModal.operacao === "ZERAR" ? 0 : formatMoneyInputValue(saldoValorInput);
		if (saldoModal.operacao !== "ZERAR" && (!Number.isFinite(valorNum) || valorNum < 0)) {
			onNotify("err", "Valor inválido.");
			return;
		}
		setSaldoBusy(true);
		try {
			if (await runAdmCall(() => apiFetch("/api/adm/atendimentos/saldo", {
				method: "POST",
				body: JSON.stringify({
					alvoTipo: saldoModal.alvoTipo,
					alvoId: saldoModal.alvoId,
					operacao: saldoModal.operacao,
					valor: valorNum,
					motivo: saldoMotivoInput.trim(),
					admNome
				})
			}), saldoModal.operacao === "DAR" ? `Saldo adicionado para ${saldoModal.alvoNome} e registrado no extrato!` : saldoModal.operacao === "ZERAR" ? `Saldo de ${saldoModal.alvoNome} zerado e registrado no extrato!` : `Saldo de ${saldoModal.alvoNome} atualizado e registrado no extrato!`)) {
				const targetType = saldoModal.alvoTipo;
				const targetId = saldoModal.alvoId;
				setSaldoModal(null);
				setSaldoConfirmStep(false);
				setSaldoValorInput("");
				setSaldoMotivoInput("");
				if (targetType === "CLIENTE") loadClientExtrato(targetId);
			}
		} finally {
			setSaldoBusy(false);
		}
	};
	const openPayAction = (tipo, id, nome, pix, saldoReceberCents) => {
		if (saldoReceberCents <= 0) {
			onNotify("err", `${nome} não possui saldo a receber no momento.`);
			return;
		}
		setPayModal({
			tipo,
			id,
			nome,
			pix,
			saldoReceberCents
		});
		setPayValorInput(fromCents(saldoReceberCents).toFixed(2).replace(".", ","));
		setPayConfirmStep(false);
		setCopiedPix(false);
	};
	const handleCopyPayPix = async (pix) => {
		if (!pix.trim()) return;
		try {
			await navigator.clipboard.writeText(pix.trim());
			setCopiedPix(true);
			onNotify("ok", "Chave Pix copiada!");
			window.setTimeout(() => setCopiedPix(false), 2e3);
		} catch {
			onNotify("err", "Não foi possível copiar a chave Pix.");
		}
	};
	const handleExecutePayAction = async () => {
		if (!payModal || payBusy) return;
		const amount = formatMoneyInputValue(payValorInput);
		if (!Number.isFinite(amount) || amount <= 0) {
			onNotify("err", "Informe um valor válido maior que R$ 0,00.");
			return;
		}
		setPayBusy(true);
		try {
			if (await runAdmCall(() => apiFetch("/api/adm/finance/settle", {
				method: "POST",
				body: JSON.stringify({
					tipo: payModal.tipo,
					id: payModal.id,
					action: "PAGAR",
					amount: Math.min(amount, fromCents(payModal.saldoReceberCents)),
					admNome
				})
			}), `Pagamento de ${formatBRL(amount)} registrado para ${payModal.nome}!`)) {
				setPayModal(null);
				setPayConfirmStep(false);
			}
		} finally {
			setPayBusy(false);
		}
	};
	const handleExecuteBlock = async () => {
		if (!blockModal || blockBusy) return;
		setBlockBusy(true);
		try {
			const nextBlocked = !blockModal.currentlyBlocked;
			if (blockModal.tipo === "CLIENTE") {
				if (await runAdmCall(() => apiFetch(`/api/clientes/${blockModal.id}/bloquear`, {
					method: "PATCH",
					body: JSON.stringify({ bloqueado: nextBlocked })
				}), nextBlocked ? `Cliente ${blockModal.nome} bloqueado.` : `Cliente ${blockModal.nome} desbloqueado.`)) setBlockModal(null);
			} else if (blockModal.tipo === "LOJA") {
				if (await runAdmCall(() => apiFetch(`/api/lojas/${blockModal.id}`, {
					method: "PATCH",
					body: JSON.stringify({
						ativa: !nextBlocked,
						bloqueadaAdm: nextBlocked
					})
				}), nextBlocked ? `Loja ${blockModal.nome} bloqueada e fechada.` : `Loja ${blockModal.nome} desbloqueada.`)) setBlockModal(null);
			} else {
				const farFuture = new Date(Date.now() + 31536e7).toISOString();
				if (await runAdmCall(() => apiFetch(`/api/entregadores/${blockModal.id}`, {
					method: "PATCH",
					body: JSON.stringify({
						bloqueado: nextBlocked,
						bloqueadoAte: nextBlocked ? farFuture : null,
						status: nextBlocked ? "RESERVA" : "OFFLINE",
						gpsAtivo: false,
						motivoSuspensao: nextBlocked ? `Bloqueado por ${admNome}` : ""
					})
				}), nextBlocked ? `Entregador ${blockModal.nome} bloqueado.` : `Entregador ${blockModal.nome} desbloqueado.`)) setBlockModal(null);
			}
		} finally {
			setBlockBusy(false);
		}
	};
	const renderClienteDetail = (cliente) => {
		const saldoCents = Math.max(0, toCents(cliente.saldoBTM !== void 0 && Number.isFinite(Number(cliente.saldoBTM)) ? cliente.saldoBTM : cliente.saldoCreditos));
		const clientePedidos = data.pedidos.filter((p) => p.clienteId === cliente.id).sort((a, b) => Date.parse(b.createdAt || "") - Date.parse(a.createdAt || ""));
		const movMap = /* @__PURE__ */ new Map();
		for (const m of atendimentoSaldoMovs) {
			if (m.alvoTipo !== "CLIENTE" || m.alvoId !== cliente.id) continue;
			movMap.set(m.id, {
				id: m.id,
				dataHora: m.dataHora,
				titulo: m.operacao === "DAR" ? "Saldo adicionado pelo ADM" : m.operacao === "ZERAR" ? "Saldo zerado pelo ADM" : "Saldo editado pelo ADM",
				detalhe: `${m.motivo} · Antes: ${formatBRL(m.saldoAntes)} → Agora: ${formatBRL(m.saldoDepois)}`,
				quemMexeu: m.quemMexeu,
				deltaCents: toCents(m.valorDelta),
				saldoDepoisCents: toCents(m.saldoDepois)
			});
		}
		for (const entry of clientLedger) {
			if (movMap.has(entry.id)) continue;
			movMap.set(entry.id, {
				id: entry.id,
				dataHora: entry.dataHora,
				titulo: entry.tipo === "resgate_fidelidade" ? "Resgate de Pontos de Fidelidade" : entry.tipo === "pedido_saldo" ? `Pagamento de Pedido${entry.pedidoId ? ` #${entry.pedidoId}` : ""}` : entry.tipo === "gorjeta" ? `Gorjeta Entregador${entry.pedidoId ? ` #${entry.pedidoId}` : ""}` : entry.valorDelta >= 0 ? "Crédito na Carteira" : "Débito na Carteira",
				detalhe: entry.descricao,
				quemMexeu: entry.quemMexeu,
				deltaCents: toCents(entry.valorDelta),
				saldoDepoisCents: entry.saldoDepois !== void 0 ? toCents(entry.saldoDepois) : void 0,
				pedidoId: entry.pedidoId ?? null
			});
		}
		for (const p of clientePedidos) {
			const usedCents = Math.max(0, toCents(p.creditoUsado));
			if (usedCents > 0 && !movMap.has(`pedido_${p.id}`)) movMap.set(`pedido_fallback_${p.id}`, {
				id: `pedido_fallback_${p.id}`,
				dataHora: p.createdAt,
				titulo: `Compra com Saldo BTM — Pedido #${p.id}`,
				detalhe: `${lojasById.get(p.lojaId)?.nome || `Loja #${p.lojaId}`} · Total ${formatBRL(p.valorTotal)}`,
				deltaCents: -usedCents,
				pedidoId: p.id
			});
		}
		const clienteExtrato = Array.from(movMap.values()).sort((a, b) => Date.parse(b.dataHora || "") - Date.parse(a.dataHora || ""));
		const enderecosSalvos = Array.isArray(cliente.enderecosSalvos) ? cliente.enderecosSalvos : [];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#FF6A00] text-white rounded-2xl p-4 sm:p-6 shadow-sm space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setDetail(null),
								className: "h-9 px-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), "Voltar para Atendimentos"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-bold text-white/90",
									children: [
										"Cliente #",
										cliente.id,
										" ·",
										" ",
										cliente.bloqueado ? "BLOQUEADO" : "Ativo"
									]
								}), isMainAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onOpenDeleteClient(cliente),
									title: "Excluir apenas este cliente (com senha do ADM)",
									className: "h-8 px-3 rounded-xl bg-red-600/90 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Excluir" })]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFrame, {
								src: cliente.fotoUrl,
								name: cliente.nome,
								size: "lg",
								onOrange: true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "text-xl sm:text-2xl font-extrabold text-white leading-tight truncate",
										children: cliente.nome
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-white/95",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5 font-mono-num",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3.5 h-3.5 shrink-0" }), cliente.telefone || "Sem telefone"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 shrink-0" }),
												cliente.cidade || "Cidade não informada",
												cliente.estado ? `/${cliente.estado}` : ""
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-white/90 break-words",
										children: cliente.enderecoPadrao || "Sem endereço padrão cadastrado"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white text-slate-900 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-slate-500",
								children: "Saldo atual na carteira BTM"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-3xl sm:text-4xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-0.5",
								children: formatBRL(fromCents(saldoCents))
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-slate-600 space-y-0.5 sm:text-right",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["CPF: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-mono-num text-slate-800",
										children: cliente.cpf || "-"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate max-w-[260px]",
										children: cliente.email
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [clientePedidos.length, " pedido(s) realizados"] })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openSaldoAction("CLIENTE", cliente.id, cliente.nome, saldoCents, "EDITAR"),
									className: "min-h-[44px] px-3 py-2.5 rounded-xl bg-white hover:bg-orange-50 text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Editar Saldo" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openSaldoAction("CLIENTE", cliente.id, cliente.nome, saldoCents, "DAR"),
									className: "min-h-[44px] px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dar Saldo" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openSaldoAction("CLIENTE", cliente.id, cliente.nome, saldoCents, "ZERAR"),
									className: "min-h-[44px] px-3 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Zerar Saldo" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setBlockModal({
										tipo: "CLIENTE",
										id: cliente.id,
										nome: cliente.nome,
										currentlyBlocked: Boolean(cliente.bloqueado)
									}),
									className: `min-h-[44px] px-3 py-2.5 rounded-xl text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer ${cliente.bloqueado ? "bg-slate-800 hover:bg-slate-900" : "bg-red-600 hover:bg-red-700"}`,
									children: [cliente.bloqueado ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-4 h-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cliente.bloqueado ? "Desbloquear" : "Bloquear Cliente" })]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-white border border-orange-200 rounded-2xl p-1.5 flex items-center gap-1.5 overflow-x-auto",
					children: [
						{
							id: "PEDIDOS",
							label: `Pedidos (${clientePedidos.length})`
						},
						{
							id: "EXTRATO",
							label: `Extrato (${clienteExtrato.length})`
						},
						{
							id: "ENDERECOS",
							label: `Endereços salvos (${enderecosSalvos.length + (cliente.enderecoPadrao ? 1 : 0)})`
						}
					].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setClienteTab(t.id),
						className: `flex-1 min-w-[120px] h-10 px-3 rounded-xl text-xs font-extrabold whitespace-nowrap transition-colors cursor-pointer ${clienteTab === t.id ? "bg-[#FF6A00] text-white shadow-xs" : "text-slate-600 hover:bg-orange-50"}`,
						children: t.label
					}, t.id))
				}),
				clienteTab === "PEDIDOS" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100",
					children: clientePedidos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-8 text-center text-xs text-slate-500",
						children: "Este cliente ainda não fez nenhum pedido."
					}) : clientePedidos.map((p) => {
						const loja = lojasById.get(p.lojaId);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openPedidoDetail(p.id),
							className: "w-full text-left p-4 hover:bg-[#FFF8F3] transition-colors flex flex-wrap items-center justify-between gap-3 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-num font-extrabold text-slate-900",
											children: ["Pedido #", p.id]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "text-slate-300",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-slate-700 truncate",
											children: loja?.nome || `Loja #${p.lojaId}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "text-slate-300",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-extrabold ${p.status === "ENTREGUE" ? "text-emerald-700" : p.status === "CANCELADO" || p.status === "DEVOLVIDO" ? "text-red-600" : "text-[#FF6A00]"}`,
											children: formatOrderStatusLabel(p.status, p)
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-500 font-mono-num",
									children: [
										formatDateTime(p.createdAt),
										" · ",
										p.formaPagamento,
										toCents(p.creditoUsado) > 0 ? ` · Saldo usado: ${formatBRL(p.creditoUsado)}` : ""
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-extrabold font-mono-num tabular-nums text-slate-900",
									children: formatBRL(p.valorTotal)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[#FF6A00]" })]
							})]
						}, p.id);
					})
				}),
				clienteTab === "EXTRATO" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3 border-b border-orange-100 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-extrabold text-slate-900",
							children: "Extrato de Saldo do Cliente"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-slate-500",
							children: "Todas as entradas, saídas e alterações de saldo com data, hora e responsável."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void loadClientExtrato(cliente.id),
							className: "h-8 px-3 rounded-lg border border-orange-200 text-[#FF6A00] hover:bg-orange-50 text-xs font-bold inline-flex items-center gap-1 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${clientLedgerLoading ? "animate-spin" : ""}` }), "Atualizar"]
						})]
					}), clientLedgerLoading && clienteExtrato.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-8 text-center text-xs text-slate-500",
						children: "Carregando extrato..."
					}) : clienteExtrato.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-8 text-center text-xs text-slate-500",
						children: "Nenhuma movimentação de saldo registrada para este cliente."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-orange-100",
						children: clienteExtrato.map((item) => {
							const isPos = item.deltaCents >= 0;
							const linkedPedidoId = item.pedidoId ?? extractPedidoIdFromText(item.titulo) ?? extractPedidoIdFromText(item.detalhe);
							const linkedPedido = linkedPedidoId ? pedidosById.get(linkedPedidoId) ?? null : null;
							const msgCount = linkedPedido ? mensagensCountByPedidoId.get(linkedPedido.id) ?? 0 : 0;
							const admFin = linkedPedido ? getPedidoAdmFinalizacaoInfo(linkedPedido, data.registros) : null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: linkedPedido ? () => openPedidoDetail(linkedPedido.id) : void 0,
								role: linkedPedido ? "button" : void 0,
								tabIndex: linkedPedido ? 0 : void 0,
								onKeyDown: linkedPedido ? (e) => {
									if (e.key === "Enter" || e.key === " ") {
										e.preventDefault();
										openPedidoDetail(linkedPedido.id);
									}
								} : void 0,
								className: `p-4 flex flex-wrap items-start justify-between gap-3 ${linkedPedido ? "hover:bg-[#FFF8F3] transition-colors cursor-pointer" : ""}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												isPos ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownLeft, { className: "w-4 h-4 text-emerald-600 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-4 h-4 text-red-600 shrink-0" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs sm:text-sm font-extrabold text-slate-900",
													children: item.titulo
												}),
												admFin?.finalizadoPorAdm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-[10px] font-extrabold text-amber-900",
													children: "Finalizado pelo ADM"
												}),
												linkedPedido && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF0E6] border border-orange-200 text-[10px] font-extrabold text-[#FF6A00]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3 h-3" }), msgCount > 0 ? `${msgCount} msg · Ver conversas` : "Ver pedido e conversas"]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-600 break-words",
											children: item.detalhe
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-500 font-mono-num",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatDateTime(item.dataHora) }),
												item.quemMexeu && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-sans font-bold text-[#FF6A00]",
													children: ["Alterado por: ", item.quemMexeu]
												}),
												item.saldoDepoisCents !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Saldo após: ", formatBRL(fromCents(item.saldoDepoisCents))] })
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `text-sm font-extrabold font-mono-num tabular-nums shrink-0 ${isPos ? "text-emerald-700" : "text-red-600"}`,
									children: [isPos ? "+" : "-", formatBRL(fromCents(Math.abs(item.deltaCents)))]
								})]
							}, item.id);
						})
					})]
				}),
				clienteTab === "ENDERECOS" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100",
					children: [cliente.enderecoPadrao && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-extrabold text-[#FF6A00]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 shrink-0" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Endereço Principal" }),
									cliente.estradaDeChao && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-amber-700",
										children: "· Estrada de chão"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-slate-900 break-words",
								children: cliente.enderecoPadrao
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-500",
								children: [cliente.cidade || "-", cliente.estado ? `/${cliente.estado}` : ""]
							})
						]
					}), enderecosSalvos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-6 text-center text-xs text-slate-500",
						children: "Nenhum endereço adicional salvo pelo cliente."
					}) : enderecosSalvos.map((end) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs font-extrabold text-slate-900",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: end.apelido || end.tipo || "Endereço salvo" }),
								end.estradaDeChao && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-700",
									children: "· Estrada de chão"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-slate-700 break-words",
							children: end.endereco
						})]
					}, end.id))]
				})
			]
		});
	};
	const renderLojaDetail = (loja) => {
		const saldoReceberCents = Math.max(0, toCents(loja.saldoReceber));
		const totalPagoCents = Math.max(0, toCents(loja.totalPago));
		const saldoDevedorCents = Math.max(0, toCents(loja.saldoDevedor));
		const isBlocked = isLojaBlocked(loja);
		const isOpenNow = !isBlocked && isLojaOnlineAndOpen(loja);
		const lojaPedidos = data.pedidos.filter((p) => p.lojaId === loja.id).sort((a, b) => Date.parse(b.createdAt || "") - Date.parse(a.createdAt || ""));
		const confirmedLojaPedidos = lojaPedidos.filter((p) => isPedidoConfirmedPaid(p) && p.status !== "CANCELADO" && p.status !== "DEVOLVIDO" && p.status !== "NAO_DEVOLVIDO");
		const totalVendidoCents = confirmedLojaPedidos.reduce((s, p) => s + Math.max(0, toCents(p.subtotal)), 0);
		const totalTaxaBtmCents = confirmedLojaPedidos.reduce((s, p) => s + Math.max(0, toCents(p.taxaLoja || p.valorApp)), 0);
		const lojaExtrato = [];
		for (const m of atendimentoSaldoMovs) {
			if (m.alvoTipo !== "LOJA" || m.alvoId !== loja.id) continue;
			lojaExtrato.push({
				id: m.id,
				dataHora: m.dataHora,
				titulo: m.operacao === "DAR" ? "Crédito adicionado pelo ADM" : m.operacao === "ZERAR" ? "Saldo zerado pelo ADM" : "Saldo editado pelo ADM",
				detalhe: `${m.motivo} · Antes: ${formatBRL(m.saldoAntes)} → Agora: ${formatBRL(m.saldoDepois)}`,
				quemMexeu: m.quemMexeu,
				deltaCents: toCents(m.valorDelta)
			});
		}
		for (const cm of caixaMovs) if ((cm.tipo === "PAGAMENTO_LOJA" || cm.tipo === "RECEBIMENTO_LOJA") && (cm.lojaId === loja.id || cm.alvoTipo === "LOJA" && cm.alvoId === loja.id)) lojaExtrato.push({
			id: cm.id,
			dataHora: cm.dataHora,
			titulo: cm.tipo === "PAGAMENTO_LOJA" ? "Repasse pago à loja" : "Débito quitado pela loja",
			detalhe: `${cm.motivo} · Forma: ${cm.formaPagamento}`,
			quemMexeu: cm.quemFez,
			deltaCents: cm.tipo === "PAGAMENTO_LOJA" ? -toCents(cm.valor) : toCents(cm.valor)
		});
		for (const p of confirmedLojaPedidos) lojaExtrato.push({
			id: `venda-loja-${p.id}`,
			dataHora: p.createdAt,
			titulo: `Venda — Pedido #${p.id}`,
			detalhe: `Cliente ${p.clienteNome} · Venda: ${formatBRL(p.subtotal)} · Taxa BTM: ${formatBRL(p.taxaLoja || p.valorApp)}`,
			deltaCents: Math.max(0, toCents(p.valorLoja)),
			pedidoId: p.id
		});
		lojaExtrato.sort((a, b) => Date.parse(b.dataHora || "") - Date.parse(a.dataHora || ""));
		const cardapio = Array.isArray(loja.cardapio) ? loja.cardapio : [];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#FF6A00] text-white rounded-2xl p-4 sm:p-6 shadow-sm space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setDetail(null),
								className: "h-9 px-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), "Voltar para Atendimentos"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-extrabold text-white/95",
									children: [
										"Loja #",
										loja.id,
										" ·",
										" ",
										isBlocked ? "BLOQUEADA" : isOpenNow ? "Aberta" : "Fechada"
									]
								}), isMainAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onOpenDeleteLoja(loja),
									title: "Excluir apenas esta loja (com senha do ADM)",
									className: "h-8 px-3 rounded-xl bg-red-600/90 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Excluir" })]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFrame, {
								src: loja.imagemUrl,
								name: loja.nome,
								fallbackIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-7 h-7" }),
								size: "lg",
								onOrange: true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "text-xl sm:text-2xl font-extrabold text-white leading-tight truncate",
										children: loja.nome
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-white/95",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5 font-mono-num",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3.5 h-3.5 shrink-0" }), loja.telefone || "Sem telefone"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: loja.categoria === "Outro" && loja.categoriaOutro ? loja.categoriaOutro : loja.categoria }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-extrabold",
												children: isBlocked ? "Bloqueada pelo ADM" : isOpenNow ? "Aberta agora" : "Fechada"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-white/90 break-words",
										children: [loja.endereco, loja.cidade ? ` · ${loja.cidade}${loja.estado ? `/${loja.estado}` : ""}` : ""]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white text-slate-900 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-slate-500",
								children: "Saldo atual da loja (a receber)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-3xl sm:text-4xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-0.5",
								children: formatBRL(fromCents(saldoReceberCents))
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-slate-600 space-y-0.5 sm:text-right font-mono-num",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Já recebido: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-emerald-700",
										children: formatBRL(fromCents(totalPagoCents))
									})] }),
									saldoDevedorCents > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Saldo devedor: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-red-600",
										children: formatBRL(fromCents(saldoDevedorCents))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-sans",
										children: ["Pix: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "font-mono-num text-slate-800",
											children: loja.chavePix || "Não cadastrado"
										})]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openSaldoAction("LOJA", loja.id, loja.nome, saldoReceberCents, "EDITAR"),
									className: "min-h-[44px] px-3 py-2.5 rounded-xl bg-white hover:bg-orange-50 text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Editar Saldo" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openSaldoAction("LOJA", loja.id, loja.nome, saldoReceberCents, "DAR"),
									className: "min-h-[44px] px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dar Saldo" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openPayAction("LOJA", loja.id, loja.nome, loja.chavePix || "", saldoReceberCents),
									className: "min-h-[44px] px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pagar Loja" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setBlockModal({
										tipo: "LOJA",
										id: loja.id,
										nome: loja.nome,
										currentlyBlocked: isBlocked
									}),
									className: `min-h-[44px] px-3 py-2.5 rounded-xl text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer ${isBlocked ? "bg-amber-600 hover:bg-amber-700" : "bg-red-600 hover:bg-red-700"}`,
									children: [isBlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-4 h-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBlocked ? "Desbloquear" : "Bloquear Loja" })]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-white border border-orange-200 rounded-2xl p-1.5 flex items-center gap-1.5 overflow-x-auto",
					children: [
						{
							id: "PEDIDOS",
							label: `Pedidos (${lojaPedidos.length})`
						},
						{
							id: "EXTRATO",
							label: `Extrato (${lojaExtrato.length})`
						},
						{
							id: "CARDAPIO",
							label: `Cardápio (${cardapio.length})`
						}
					].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setLojaTab(t.id),
						className: `flex-1 min-w-[110px] h-10 px-3 rounded-xl text-xs font-extrabold whitespace-nowrap transition-colors cursor-pointer ${lojaTab === t.id ? "bg-[#FF6A00] text-white shadow-xs" : "text-slate-600 hover:bg-orange-50"}`,
						children: t.label
					}, t.id))
				}),
				lojaTab === "PEDIDOS" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100",
					children: lojaPedidos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-8 text-center text-xs text-slate-500",
						children: "Esta loja ainda não possui pedidos."
					}) : lojaPedidos.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => openPedidoDetail(p.id),
						className: "w-full text-left p-4 hover:bg-[#FFF8F3] transition-colors flex flex-wrap items-center justify-between gap-3 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-num font-extrabold text-slate-900",
										children: ["Pedido #", p.id]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "text-slate-300",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-slate-700",
										children: p.clienteNome
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "text-slate-300",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `font-extrabold ${p.status === "ENTREGUE" ? "text-emerald-700" : p.status === "CANCELADO" ? "text-red-600" : "text-[#FF6A00]"}`,
										children: formatOrderStatusLabel(p.status, p)
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-500 font-mono-num",
								children: [
									formatDateTime(p.createdAt),
									" · Repasse loja: ",
									formatBRL(p.valorLoja),
									" · Taxa App: ",
									formatBRL(p.valorApp)
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-extrabold font-mono-num tabular-nums text-slate-900",
								children: formatBRL(p.valorTotal)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[#FF6A00]" })]
						})]
					}, p.id))
				}),
				lojaTab === "EXTRATO" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-orange-100 rounded-2xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-slate-500",
										children: "Quanto vendeu"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1",
										children: formatBRL(fromCents(totalVendidoCents))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 mt-0.5",
										children: [confirmedLojaPedidos.length, " pedido(s) confirmados"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-orange-100 rounded-2xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-slate-500",
										children: "Quanto é taxa BTM"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-1",
										children: formatBRL(fromCents(totalTaxaBtmCents))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 mt-0.5",
										children: [
											"Taxa configurada: ",
											Number(loja.comissaoPct || admPlatformRules.taxaLojaAppPct),
											"%"
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-orange-100 rounded-2xl p-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-slate-500",
										children: "Quanto já recebeu"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold font-mono-num tabular-nums text-emerald-700 mt-1",
										children: formatBRL(fromCents(totalPagoCents))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 mt-0.5",
										children: ["A receber agora: ", formatBRL(fromCents(saldoReceberCents))]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100",
						children: lojaExtrato.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-8 text-center text-xs text-slate-500",
							children: "Nenhuma movimentação no extrato desta loja."
						}) : lojaExtrato.map((item) => {
							const isPos = item.deltaCents >= 0;
							const linkedPedidoId = item.pedidoId ?? extractPedidoIdFromText(item.titulo) ?? extractPedidoIdFromText(item.detalhe);
							const linkedPedido = linkedPedidoId ? pedidosById.get(linkedPedidoId) ?? null : null;
							const msgCount = linkedPedido ? mensagensCountByPedidoId.get(linkedPedido.id) ?? 0 : 0;
							const admFin = linkedPedido ? getPedidoAdmFinalizacaoInfo(linkedPedido, data.registros) : null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: linkedPedido ? () => openPedidoDetail(linkedPedido.id) : void 0,
								role: linkedPedido ? "button" : void 0,
								tabIndex: linkedPedido ? 0 : void 0,
								onKeyDown: linkedPedido ? (e) => {
									if (e.key === "Enter" || e.key === " ") {
										e.preventDefault();
										openPedidoDetail(linkedPedido.id);
									}
								} : void 0,
								className: `p-4 flex flex-wrap items-start justify-between gap-3 ${linkedPedido ? "hover:bg-[#FFF8F3] transition-colors cursor-pointer" : ""}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												isPos ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownLeft, { className: "w-4 h-4 text-emerald-600 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs sm:text-sm font-extrabold text-slate-900",
													children: item.titulo
												}),
												admFin?.finalizadoPorAdm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-[10px] font-extrabold text-amber-900",
													children: "Finalizado pelo ADM"
												}),
												linkedPedido && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF0E6] border border-orange-200 text-[10px] font-extrabold text-[#FF6A00]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3 h-3" }), msgCount > 0 ? `${msgCount} msg · Ver conversas` : "Ver pedido e conversas"]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-600 break-words",
											children: item.detalhe
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-500 font-mono-num",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatDateTime(item.dataHora) }), item.quemMexeu && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-sans font-bold text-[#FF6A00]",
												children: ["Responsável: ", item.quemMexeu]
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `text-sm font-extrabold font-mono-num tabular-nums shrink-0 ${isPos ? "text-emerald-700" : "text-[#FF6A00]"}`,
									children: [isPos ? "+" : "-", formatBRL(fromCents(Math.abs(item.deltaCents)))]
								})]
							}, item.id);
						})
					})]
				}),
				lojaTab === "CARDAPIO" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100",
					children: cardapio.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-8 text-center text-xs text-slate-500",
						children: "Esta loja ainda não cadastrou itens no cardápio."
					}) : cardapio.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFrame, {
								src: item.imagemUrl,
								name: item.nome,
								fallbackIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Utensils, { className: "w-5 h-5" }),
								size: "sm"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-extrabold text-slate-900 truncate",
									children: item.nome
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500 truncate",
									children: [item.categoriaCardapio || "Cardápio", item.descricao ? ` · ${item.descricao}` : ""]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold font-mono-num tabular-nums text-[#FF6A00]",
								children: formatBRL(item.preco)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold text-emerald-700",
								children: item.modoMontagem === "CLIENTE_MONTA" ? "Montável" : "Ativo"
							})]
						})]
					}, item.id))
				})
			]
		});
	};
	const renderEntregadorDetail = (ent) => {
		const saldoReceberCents = Math.max(0, toCents(ent.saldoReceber));
		const totalPagoCents = Math.max(0, toCents(ent.totalPago));
		const isBlocked = isDriverBlocked(ent, presenceNowMs);
		const effStatus = getEffectiveDriverStatus(ent, presenceNowMs);
		const statusLabel = isBlocked ? "BLOQUEADO" : effStatus === "EM_ROTA" ? "Em rota" : effStatus === "ONLINE" ? "Online" : ent.status === "RESERVA" ? "Na Reserva" : "Offline";
		const entPedidos = data.pedidos.filter((p) => p.entregadorId === ent.id).sort((a, b) => Date.parse(b.createdAt || "") - Date.parse(a.createdAt || ""));
		const deliveredPedidos = entPedidos.filter((p) => p.status === "ENTREGUE");
		const nowDate = new Date(presenceNowMs);
		const entregasHoje = deliveredPedidos.filter((p) => isSameDay(p.entregueEm || p.createdAt)).length;
		const entregasSemana = deliveredPedidos.filter((p) => isWithinLastDays(p.entregueEm || p.createdAt, 7, presenceNowMs)).length;
		const entregasMes = deliveredPedidos.filter((p) => isSameMonth(p.entregueEm || p.createdAt, nowDate)).length;
		const ratedPedidos = entPedidos.filter((p) => Number(p.avaliacaoEntregador ?? 0) >= 1 && Number(p.avaliacaoEntregador ?? 0) <= 5);
		const avgRating = ratedPedidos.length > 0 ? ratedPedidos.reduce((s, p) => s + Number(p.avaliacaoEntregador ?? 0), 0) / ratedPedidos.length : 0;
		const driverExtrato = [];
		for (const m of atendimentoSaldoMovs) {
			if (m.alvoTipo !== "ENTREGADOR" || m.alvoId !== ent.id) continue;
			driverExtrato.push({
				id: m.id,
				dataHora: m.dataHora,
				titulo: m.operacao === "DAR" ? "Crédito adicionado pelo ADM" : m.operacao === "ZERAR" ? "Saldo zerado pelo ADM" : "Saldo editado pelo ADM",
				detalhe: `${m.motivo} · Antes: ${formatBRL(m.saldoAntes)} → Agora: ${formatBRL(m.saldoDepois)}`,
				quemMexeu: m.quemMexeu,
				deltaCents: toCents(m.valorDelta)
			});
		}
		for (const cm of caixaMovs) if ((cm.tipo === "PAGAMENTO_ENTREGADOR" || cm.tipo === "RECEBIMENTO_ENTREGADOR") && cm.alvoTipo === "ENTREGADOR" && cm.alvoId === ent.id) driverExtrato.push({
			id: cm.id,
			dataHora: cm.dataHora,
			titulo: cm.tipo === "PAGAMENTO_ENTREGADOR" ? "Repasse pago ao entregador" : "Acerto de dinheiro recebido",
			detalhe: `${cm.motivo} · Forma: ${cm.formaPagamento}`,
			quemMexeu: cm.quemFez,
			deltaCents: cm.tipo === "PAGAMENTO_ENTREGADOR" ? -toCents(cm.valor) : toCents(cm.valor)
		});
		for (const p of deliveredPedidos) {
			const esperaCents = Math.max(0, toCents(p.taxaEsperaLoja));
			const ganhoCents = Math.max(0, toCents(p.valorEntregador)) + esperaCents + Math.max(0, toCents(p.gorjetaEntregador));
			if (ganhoCents > 0) driverExtrato.push({
				id: `corrida-${p.id}`,
				dataHora: p.entregueEm || p.updatedAt || p.createdAt,
				titulo: `Entrega concluída — Pedido #${p.id}`,
				detalhe: `${lojasById.get(p.lojaId)?.nome || `Loja #${p.lojaId}`} · Corrida: ${formatBRL(p.valorEntregador)}${esperaCents > 0 ? ` + Espera loja: ${formatBRL(p.taxaEsperaLoja)}` : ""}${toCents(p.gorjetaEntregador) > 0 ? ` + Gorjeta: ${formatBRL(p.gorjetaEntregador)}` : ""}`,
				deltaCents: ganhoCents,
				pedidoId: p.id
			});
		}
		driverExtrato.sort((a, b) => Date.parse(b.dataHora || "") - Date.parse(a.dataHora || ""));
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#FF6A00] text-white rounded-2xl p-4 sm:p-6 shadow-sm space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setDetail(null),
								className: "h-9 px-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), "Voltar para Atendimentos"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-extrabold text-white/95",
									children: [
										"Entregador #",
										ent.id,
										" · ",
										statusLabel
									]
								}), isMainAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onOpenDeleteDriver(ent),
									title: "Excluir apenas este entregador (com senha do ADM)",
									className: "h-8 px-3 rounded-xl bg-red-600/90 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Excluir" })]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFrame, {
								src: ent.fotoRosto,
								name: ent.nome,
								fallbackIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Motorbike, { className: "w-7 h-7" }),
								size: "lg",
								onOrange: true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "text-xl sm:text-2xl font-extrabold text-white leading-tight truncate",
										children: ent.nome
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-white/95",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5 font-mono-num",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3.5 h-3.5 shrink-0" }), ent.telefone || "Sem telefone"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "w-3.5 h-3.5 shrink-0" }), ent.veiculo || getDriverVehicleDisplayLabel(ent.tipoVeiculo || "MOTO")]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-extrabold",
												children: statusLabel
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-white/90",
										children: [
											ent.cidade ? `${ent.cidade}${ent.estado ? `/${ent.estado}` : ""} · ` : "",
											"Pix: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-num",
												children: ent.pix || "Não cadastrado"
											})
										]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white text-slate-900 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-slate-500",
								children: "Saldo atual do entregador"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-3xl sm:text-4xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-0.5",
								children: formatBRL(fromCents(saldoReceberCents))
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-slate-600 space-y-0.5 sm:text-right font-mono-num",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Já recebido: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-emerald-700",
										children: formatBRL(fromCents(totalPagoCents))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-sans",
										children: [
											"Avaliação:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-amber-600 font-mono-num",
												children: ratedPedidos.length > 0 ? `${avgRating.toFixed(1)} ★ (${ratedPedidos.length})` : "Sem notas ainda"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [deliveredPedidos.length, " entrega(s) concluída(s)"] })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openSaldoAction("ENTREGADOR", ent.id, ent.nome, saldoReceberCents, "EDITAR"),
									className: "min-h-[44px] px-3 py-2.5 rounded-xl bg-white hover:bg-orange-50 text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Editar Saldo" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openSaldoAction("ENTREGADOR", ent.id, ent.nome, saldoReceberCents, "DAR"),
									className: "min-h-[44px] px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dar Saldo" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openPayAction("ENTREGADOR", ent.id, ent.nome, ent.pix || "", saldoReceberCents),
									className: "min-h-[44px] px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pagar Entregador" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setBlockModal({
										tipo: "ENTREGADOR",
										id: ent.id,
										nome: ent.nome,
										currentlyBlocked: isBlocked
									}),
									className: `min-h-[44px] px-3 py-2.5 rounded-xl text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer ${isBlocked ? "bg-amber-600 hover:bg-amber-700" : "bg-red-600 hover:bg-red-700"}`,
									children: [isBlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-4 h-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBlocked ? "Desbloquear" : "Bloquear Entregador" })]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-white border border-orange-200 rounded-2xl p-1.5 flex items-center gap-1.5 overflow-x-auto",
					children: [
						{
							id: "ENTREGAS",
							label: `Entregas (${entPedidos.length})`
						},
						{
							id: "EXTRATO",
							label: `Extrato (${driverExtrato.length})`
						},
						{
							id: "AVALIACAO",
							label: `Avaliação (${ratedPedidos.length})`
						}
					].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setEntregadorTab(t.id),
						className: `flex-1 min-w-[110px] h-10 px-3 rounded-xl text-xs font-extrabold whitespace-nowrap transition-colors cursor-pointer ${entregadorTab === t.id ? "bg-[#FF6A00] text-white shadow-xs" : "text-slate-600 hover:bg-orange-50"}`,
						children: t.label
					}, t.id))
				}),
				entregadorTab === "ENTREGAS" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-orange-100 rounded-2xl p-4 text-center shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold text-slate-500",
									children: "Hoje"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-2xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-0.5",
									children: entregasHoje
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-orange-100 rounded-2xl p-4 text-center shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold text-slate-500",
									children: "Essa semana"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-2xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-0.5",
									children: entregasSemana
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-orange-100 rounded-2xl p-4 text-center shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold text-slate-500",
									children: "Esse mês"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-2xl font-extrabold font-mono-num tabular-nums text-emerald-700 mt-0.5",
									children: entregasMes
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100",
						children: entPedidos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-8 text-center text-xs text-slate-500",
							children: "Nenhuma entrega vinculada a este entregador."
						}) : entPedidos.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openPedidoDetail(p.id),
							className: "w-full text-left p-4 hover:bg-[#FFF8F3] transition-colors flex flex-wrap items-center justify-between gap-3 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-num font-extrabold text-slate-900",
											children: ["Pedido #", p.id]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "text-slate-300",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-slate-700",
											children: lojasById.get(p.lojaId)?.nome || `Loja #${p.lojaId}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "text-slate-300",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-extrabold ${p.status === "ENTREGUE" ? "text-emerald-700" : "text-[#FF6A00]"}`,
											children: formatOrderStatusLabel(p.status, p)
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-500 font-mono-num",
									children: [
										formatDateTime(p.entregueEm || p.createdAt),
										" · Cliente: ",
										p.clienteNome
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-extrabold font-mono-num tabular-nums text-emerald-700",
									children: ["+", formatBRL(p.valorEntregador)]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[#FF6A00]" })]
							})]
						}, p.id))
					})]
				}),
				entregadorTab === "EXTRATO" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100",
					children: driverExtrato.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-8 text-center text-xs text-slate-500",
						children: "Nenhuma movimentação financeira registrada para este entregador."
					}) : driverExtrato.map((item) => {
						const isPos = item.deltaCents >= 0;
						const linkedPedidoId = item.pedidoId ?? extractPedidoIdFromText(item.titulo) ?? extractPedidoIdFromText(item.detalhe);
						const linkedPedido = linkedPedidoId ? pedidosById.get(linkedPedidoId) ?? null : null;
						const msgCount = linkedPedido ? mensagensCountByPedidoId.get(linkedPedido.id) ?? 0 : 0;
						const admFin = linkedPedido ? getPedidoAdmFinalizacaoInfo(linkedPedido, data.registros) : null;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: linkedPedido ? () => openPedidoDetail(linkedPedido.id) : void 0,
							role: linkedPedido ? "button" : void 0,
							tabIndex: linkedPedido ? 0 : void 0,
							onKeyDown: linkedPedido ? (e) => {
								if (e.key === "Enter" || e.key === " ") {
									e.preventDefault();
									openPedidoDetail(linkedPedido.id);
								}
							} : void 0,
							className: `p-4 flex flex-wrap items-start justify-between gap-3 ${linkedPedido ? "hover:bg-[#FFF8F3] transition-colors cursor-pointer" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											isPos ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownLeft, { className: "w-4 h-4 text-emerald-600 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs sm:text-sm font-extrabold text-slate-900",
												children: item.titulo
											}),
											admFin?.finalizadoPorAdm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-[10px] font-extrabold text-amber-900",
												children: "Finalizado pelo ADM"
											}),
											linkedPedido && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF0E6] border border-orange-200 text-[10px] font-extrabold text-[#FF6A00]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3 h-3" }), msgCount > 0 ? `${msgCount} msg · Ver conversas` : "Ver pedido e conversas"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-600 break-words",
										children: item.detalhe
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-500 font-mono-num",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatDateTime(item.dataHora) }), item.quemMexeu && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-sans font-bold text-[#FF6A00]",
											children: ["Responsável: ", item.quemMexeu]
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `text-sm font-extrabold font-mono-num tabular-nums shrink-0 ${isPos ? "text-emerald-700" : "text-[#FF6A00]"}`,
								children: [isPos ? "+" : "-", formatBRL(fromCents(Math.abs(item.deltaCents)))]
							})]
						}, item.id);
					})
				}),
				entregadorTab === "AVALIACAO" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-orange-100 rounded-2xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center gap-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center sm:text-left sm:pr-6 sm:border-r border-orange-100",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-slate-500",
									children: "Nota Média"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-center sm:justify-start gap-1.5 mt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-7 h-7 text-amber-400 fill-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-3xl font-extrabold font-mono-num tabular-nums text-slate-900",
										children: ratedPedidos.length > 0 ? avgRating.toFixed(1) : "—"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500 mt-1",
									children: [ratedPedidos.length, " avaliação(ões)"]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 space-y-1.5",
							children: [
								5,
								4,
								3,
								2,
								1
							].map((stars) => {
								const count = ratedPedidos.filter((p) => Math.round(Number(p.avaliacaoEntregador ?? 0)) === stars).length;
								const pct = ratedPedidos.length > 0 ? count / ratedPedidos.length * 100 : 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "w-8 font-mono-num font-bold text-slate-700",
											children: [stars, "★"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex-1 h-2 bg-orange-50 rounded-full overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full bg-[#FF6A00] rounded-full",
												style: { width: `${pct}%` }
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-8 text-right font-mono-num text-slate-500",
											children: count
										})
									]
								}, stars);
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100",
						children: ratedPedidos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-8 text-center text-xs text-slate-500",
							children: "Este entregador ainda não recebeu avaliações de clientes."
						}) : ratedPedidos.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-extrabold text-slate-900",
								children: [
									"Pedido #",
									p.id,
									" · ",
									p.clienteNome
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-500 font-mono-num",
								children: formatDateTime(p.avaliadoEm || p.entregueEm || p.createdAt)
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 font-mono-num font-extrabold text-amber-600 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-4 h-4 fill-amber-400 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: Number(p.avaliacaoEntregador).toFixed(1) })]
							})]
						}, p.id))
					})]
				})
			]
		});
	};
	const renderPedidoDetail = (pedido) => {
		const loja = lojasById.get(pedido.lojaId);
		const cliente = pedido.clienteId ? clientesById.get(pedido.clienteId) : void 0;
		const entregador = pedido.entregadorId ? entregadoresById.get(pedido.entregadorId) : void 0;
		const audit = auditOrderFinancialSplit(pedido);
		const statusOrder = [
			"AGUARDANDO_CONFIRMACAO",
			"NOVO",
			"ACEITO",
			"PRONTO",
			"AGUARDANDO_ENTREGADOR",
			"EM_ENTREGA",
			"ENTREGUE"
		];
		const currentIdx = statusOrder.indexOf(pedido.status);
		const isCancelledOrReturned = pedido.status === "CANCELADO" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO";
		const admFinInfo = getPedidoAdmFinalizacaoInfo(pedido, data.registros);
		const isColetadoOuProprio = Boolean(pedido.coletadoLojaEm) || pedido.entregadorOrigem === "PROPRIO" || pedido.status === "ENTREGUE";
		const timelineSteps = [
			{
				label: "Pedido Criado",
				done: true,
				time: formatDateTime(pedido.createdAt)
			},
			{
				label: "Aceito pela Loja",
				done: !isCancelledOrReturned && currentIdx >= statusOrder.indexOf("ACEITO"),
				time: !isCancelledOrReturned && currentIdx >= statusOrder.indexOf("ACEITO") ? "Confirmado" : "Aguardando"
			},
			{
				label: isColetadoOuProprio ? "Saiu para entrega" : pedido.status === "EM_ENTREGA" ? pedido.chegouLojaEm ? "Entregador na loja" : "Entregador indo à loja" : "Saiu para entrega",
				done: !isCancelledOrReturned && isColetadoOuProprio,
				time: pedido.coletadoLojaEm ? formatDateTime(pedido.coletadoLojaEm) : !isCancelledOrReturned && pedido.status === "EM_ENTREGA" ? pedido.entregadorOrigem === "PROPRIO" ? "Em rota (próprio)" : pedido.chegouLojaEm ? `Na loja (${formatDateTime(pedido.chegouLojaEm)})` : pedido.aceitoEntregadorEm ? `Indo buscar (${formatDateTime(pedido.aceitoEntregadorEm)})` : "Indo buscar na loja" : "Aguardando"
			},
			{
				label: isCancelledOrReturned ? formatOrderStatusLabel(pedido.status, pedido) : admFinInfo.finalizadoPorAdm ? "Finalizado pelo ADM" : "Entregue",
				done: isCancelledOrReturned || pedido.status === "ENTREGUE",
				isAlert: isCancelledOrReturned,
				time: admFinInfo.finalizadoPorAdm ? `${admFinInfo.admNome || "ADM"} · ${admFinInfo.finalizadoEm ? formatDateTime(admFinInfo.finalizadoEm) : pedido.entregueEm ? formatDateTime(pedido.entregueEm) : "Registrado"}` : pedido.entregueEm ? formatDateTime(pedido.entregueEm) : isCancelledOrReturned ? formatDateTime(pedido.updatedAt) : "Pendente"
			}
		];
		const pedidoCaixaMovs = caixaMovs.filter((m) => m.pedidoId === pedido.id);
		const pedidoRegistros = data.registros.filter((r) => String(r.descricao || "").includes(`#${pedido.id}`));
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#FF6A00] text-white rounded-2xl p-4 sm:p-6 shadow-sm space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setDetail(null),
								className: "h-9 px-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), "Voltar para Atendimentos"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-mono-num text-white/95",
								children: formatDateTime(pedido.createdAt)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-end justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-white/85",
									children: "Detalhes do Pedido"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "text-2xl sm:text-3xl font-extrabold font-mono-num text-white",
									children: ["Pedido #", pedido.id]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-white/95 mt-1 font-bold",
									children: [
										"Status atual: ",
										formatOrderStatusLabel(pedido.status, pedido),
										" · ",
										pedido.formaPagamento,
										" ·",
										" ",
										pedido.tipoEntrega === "RETIRADA" ? "Retirada" : "Entrega"
									]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setPedidoExtratoOpen((prev) => !prev),
								className: "min-h-[44px] px-4 rounded-xl bg-white hover:bg-orange-50 text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pedidoExtratoOpen ? "Ocultar Extrato do Pedido" : "Ver Extrato do Pedido" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => loja && openLojaDetail(loja.id),
									className: "bg-white/15 hover:bg-white/25 rounded-xl p-3 text-left transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-white/80 font-bold",
										children: "Loja"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-extrabold text-white truncate",
										children: loja?.nome || `Loja #${pedido.lojaId}`
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => cliente && openClienteDetail(cliente.id),
									disabled: !cliente,
									className: "bg-white/15 hover:bg-white/25 disabled:opacity-80 rounded-xl p-3 text-left transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-white/80 font-bold",
										children: "Cliente"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-extrabold text-white truncate",
										children: pedido.clienteNome
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => entregador && openEntregadorDetail(entregador.id),
									disabled: !entregador,
									className: "bg-white/15 hover:bg-white/25 disabled:opacity-80 rounded-xl p-3 text-left transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-white/80 font-bold",
										children: "Entregador"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-extrabold text-white truncate",
										children: entregador ? entregador.nome : pedido.tipoEntrega === "RETIRADA" ? "Retirada na loja" : pedido.entregadorOrigem === "PROPRIO" ? "Entregador próprio da loja" : "Não atribuído"
									})]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmFinalizacaoBanner, {
					pedido,
					registros: data.registros
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white border border-orange-100 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-extrabold text-slate-900",
							children: "Linha do tempo do pedido"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-4 gap-3",
							children: timelineSteps.map((step, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-xl p-3 border ${step.isAlert ? "bg-red-50 border-red-200" : step.done ? "bg-[#FFF4EC] border-orange-200" : "bg-slate-50 border-slate-200"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `w-6 h-6 rounded-full text-[11px] font-extrabold inline-flex items-center justify-center shrink-0 ${step.isAlert ? "bg-red-600 text-white" : step.done ? "bg-[#FF6A00] text-white" : "bg-slate-200 text-slate-500"}`,
										children: step.done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }) : idx + 1
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-extrabold text-slate-900",
										children: step.label
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-mono-num text-slate-500 mt-1.5",
									children: step.time
								})]
							}, step.label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-600 break-words",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-slate-800",
									children: "Endereço de entrega:"
								}),
								" ",
								pedido.enderecoEntrega
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border border-orange-200 rounded-2xl p-4 shadow-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-slate-500",
									children: "Ficou para BTM (App)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-2xl font-extrabold font-mono-num tabular-nums text-[#FF6A00] mt-1",
									children: formatBRL(pedido.valorApp)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-500 mt-0.5",
									children: ["Taxa loja: ", formatBRL(pedido.taxaLoja)]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border border-orange-100 rounded-2xl p-4 shadow-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-slate-500",
									children: "Ficou para a Loja"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-2xl font-extrabold font-mono-num tabular-nums text-emerald-700 mt-1",
									children: formatBRL(pedido.valorLoja)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-slate-500 mt-0.5",
									children: pedido.pagoLoja ? "Repasse liquidado" : "No saldo da loja"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border border-orange-100 rounded-2xl p-4 shadow-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-slate-500",
									children: "Ficou para o Entregador"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-2xl font-extrabold font-mono-num tabular-nums text-slate-900 mt-1",
									children: formatBRL(pedido.valorEntregador)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-slate-500 mt-0.5",
									children: toCents(pedido.gorjetaEntregador) > 0 ? `+ Gorjeta ${formatBRL(pedido.gorjetaEntregador)}` : pedido.pagoEntregador ? "Repasse liquidado" : "Corrida de entrega"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmOrderConversationsPanel, {
					pedido,
					mensagens: data.pedidoMensagens ?? [],
					registros: data.registros,
					admNome,
					onSendMessage: handleAdmSendOrderMessage,
					showAdmFinalizacaoBanner: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 py-3 border-b border-orange-100",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-sm font-extrabold text-slate-900",
								children: [
									"Produtos e Valores (",
									pedido.itens?.length ?? 0,
									" item(ns))"
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-orange-50",
							children: (pedido.itens ?? []).map((it, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 py-3 flex items-center justify-between gap-3 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-num font-extrabold text-[#FF6A00] mr-2",
											children: [it.qtd, "×"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-slate-900",
											children: it.nome
										}),
										it.montagemEscolha && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[11px] text-slate-500 mt-0.5",
											children: it.montagemEscolha
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono-num font-bold text-slate-800 shrink-0",
									children: formatBRL(Number(it.preco || 0) * Number(it.qtd || 1))
								})]
							}, `${it.nome}-${idx}`))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#FFF8F3] px-4 py-3.5 border-t border-orange-100 space-y-1.5 text-xs font-mono-num",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-slate-600",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-sans",
										children: "Subtotal produtos"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatBRL(pedido.subtotal) })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-slate-600",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-sans",
										children: "Frete"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatBRL(pedido.taxaEntrega) })]
								}),
								toCents(pedido.descontoCupom) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-emerald-700",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-sans",
										children: ["Cupom ", pedido.cupomCodigo ? `(${pedido.cupomCodigo})` : ""]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["-", formatBRL(pedido.descontoCupom)] })]
								}),
								toCents(pedido.creditoUsado) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-[#FF6A00]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-sans",
										children: "Pago com Saldo BTM"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatBRL(pedido.creditoUsado) })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between pt-2 border-t border-orange-200 text-base font-extrabold text-slate-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-sans",
										children: "Total do Pedido"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatBRL(pedido.valorTotal) })]
								})
							]
						})
					]
				}),
				pedidoExtratoOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white border-2 border-[#FF6A00] rounded-2xl overflow-hidden shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FFF4EC] px-4 py-3 border-b border-orange-200 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "w-4 h-4 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-extrabold text-slate-900",
								children: ["Extrato Completo do Pedido #", pedido.id]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-xs font-extrabold ${audit.ok ? "text-emerald-700" : "text-red-600"}`,
							children: audit.ok ? "Conferência OK (0,00 diferença)" : `Divergência: ${formatBRL(fromCents(audit.diferencaCents))}`
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 space-y-4 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono-num",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-xl bg-slate-50 border border-slate-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-sans text-slate-500",
											children: "Pago pelo Cliente"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold text-slate-900 mt-0.5",
											children: formatBRL(fromCents(audit.totalClienteCents))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-xl bg-slate-50 border border-slate-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-sans text-slate-500",
											children: "Repasse Loja"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold text-emerald-700 mt-0.5",
											children: formatBRL(fromCents(audit.valorLojaCents))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-xl bg-slate-50 border border-slate-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-sans text-slate-500",
											children: "Repasse Entregador"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold text-slate-900 mt-0.5",
											children: formatBRL(fromCents(audit.valorEntregadorCents + audit.gorjetaCents))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-xl bg-orange-50 border border-orange-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-sans text-slate-600",
											children: "Taxa BTM (App)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold text-[#FF6A00] mt-0.5",
											children: formatBRL(fromCents(audit.valorAppCents))
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-extrabold text-slate-800 mb-2",
								children: [
									"Movimentações no Caixa (",
									pedidoCaixaMovs.length,
									")"
								]
							}), pedidoCaixaMovs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-slate-500",
								children: "Nenhuma movimentação separada no Caixa para este pedido ainda."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-orange-100 border border-orange-100 rounded-xl overflow-hidden",
								children: pedidoCaixaMovs.map((cm) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-slate-900",
										children: cm.motivo
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 font-mono-num",
										children: [
											formatDateTime(cm.dataHora),
											" · ",
											cm.quemFez,
											" · ",
											cm.formaPagamento
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-num font-extrabold text-slate-900",
										children: formatBRL(cm.valor)
									})]
								}, cm.id))
							})] }),
							pedidoRegistros.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-extrabold text-slate-800 mb-2",
								children: [
									"Histórico de Auditoria (",
									pedidoRegistros.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden",
								children: pedidoRegistros.slice(0, 15).map((reg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 flex justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-700 break-words",
										children: reg.descricao
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-mono-num text-slate-400 shrink-0",
										children: formatDateTime(reg.createdAt)
									})]
								}, reg.id))
							})] })
						]
					})]
				})
			]
		});
	};
	const activeDetailNode = (() => {
		if (!detail) return null;
		if (detail.type === "CLIENTE") {
			const cli = clientesById.get(detail.id);
			return cli ? renderClienteDetail(cli) : null;
		}
		if (detail.type === "LOJA") {
			const loja = lojasById.get(detail.id);
			return loja ? renderLojaDetail(loja) : null;
		}
		if (detail.type === "ENTREGADOR") {
			const ent = entregadoresById.get(detail.id);
			return ent ? renderEntregadorDetail(ent) : null;
		}
		if (detail.type === "PEDIDO") {
			const ped = pedidosById.get(detail.id);
			return ped ? renderPedidoDetail(ped) : null;
		}
		return null;
	})();
	const saldoPreviewNum = saldoModal?.operacao === "ZERAR" ? 0 : formatMoneyInputValue(saldoValorInput);
	const saldoNovoCents = saldoModal && Number.isFinite(saldoPreviewNum) ? saldoModal.operacao === "DAR" ? saldoModal.saldoAtualCents + Math.max(0, toCents(saldoPreviewNum)) : saldoModal.operacao === "ZERAR" ? 0 : Math.max(0, toCents(saldoPreviewNum)) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			activeDetailNode ? activeDetailNode : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#FF6A00] text-white rounded-2xl p-4 sm:p-6 shadow-sm space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-xl sm:text-2xl font-extrabold text-white tracking-tight",
								children: "Atendimentos"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-white/90 mt-0.5",
								children: "Central única de Lojas, Clientes, Entregadores e Pedidos — toque em qualquer cadastro para abrir a página completa."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isWorking,
								onClick: () => void onRefresh(),
								className: "h-9 px-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isWorking ? "animate-spin" : ""}` }), "Atualizar"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[#FF6A00] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: globalQuery,
									onChange: (e) => setGlobalQuery(e.target.value),
									placeholder: "Pesquisar por nome, telefone ou número do pedido...",
									className: "w-full h-11 pl-10 pr-10 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-sm font-medium shadow-xs focus:outline-none focus:ring-2 focus:ring-white/80"
								}),
								globalQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setGlobalQuery(""),
									"aria-label": "Limpar pesquisa",
									className: "w-8 h-8 rounded-lg hover:bg-orange-50 text-slate-400 hover:text-slate-700 flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
							children: [
								{
									id: "LOJAS",
									label: "Lojas",
									count: filteredLojas.length,
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4 shrink-0" })
								},
								{
									id: "CLIENTES",
									label: "Clientes",
									count: filteredClientes.length,
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 shrink-0" })
								},
								{
									id: "ENTREGADORES",
									label: "Entregadores",
									count: filteredEntregadores.length,
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Motorbike, { className: "w-4 h-4 shrink-0" })
								},
								{
									id: "PEDIDOS",
									label: "Pedidos",
									count: filteredPedidos.length,
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "w-4 h-4 shrink-0" })
								}
							].map((tab) => {
								const isActive = section === tab.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSection(tab.id),
									className: `min-h-[44px] px-3 py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${isActive ? "bg-white text-[#FF6A00] shadow-xs" : "bg-white/15 hover:bg-white/25 text-white"}`,
									children: [
										tab.icon,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-num opacity-90",
											children: [
												"(",
												tab.count,
												")"
											]
										})
									]
								}, tab.id);
							})
						})
					]
				}),
				section === "LOJAS" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "text-base font-extrabold text-slate-900",
									children: [
										"Lojas (",
										filteredLojas.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-emerald-700 font-bold inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5" }), "Produção"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: exportingBackup,
									onClick: onExportLojasBackup,
									className: "h-9 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), exportingBackup ? "Exportando..." : "Exportar Backup"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: onOpenAddLoja,
									className: "h-9 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Cadastrar Loja"]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmSignatureReviewsPanel, {
							portalFilter: "LOJA",
							apiFetch,
							onRefreshBootstrap: onRefresh,
							onNotify
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100",
							children: filteredLojas.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-8 text-center text-xs text-slate-500",
								children: "Nenhuma loja encontrada."
							}) : filteredLojas.map((l) => {
								const blocked = isLojaBlocked(l);
								const openNow = !blocked && isLojaOnlineAndOpen(l);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 hover:bg-[#FFF8F3] transition-colors flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openLojaDetail(l.id),
										className: "flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFrame, {
											src: l.imagemUrl,
											name: l.nome,
											fallbackIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-5 h-5" }),
											size: "md"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1 space-y-0.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm font-extrabold text-slate-900 truncate",
														children: l.nome
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: `text-xs font-bold ${blocked ? "text-red-600" : openNow ? "text-emerald-700" : "text-slate-500"}`,
														children: ["· ", blocked ? "Bloqueada" : openNow ? "Aberta" : "Fechada"]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-slate-600 truncate",
													children: [l.telefone ? `${l.telefone} · ` : "", l.cidade || l.endereco]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs font-mono-num text-slate-700",
													children: [
														"Saldo:",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-[#FF6A00]",
															children: formatBRL(l.saldoReceber)
														}),
														" ",
														"· Taxa ",
														Number(l.comissaoPct || admPlatformRules.taxaLojaAppPct),
														"%"
													]
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openLojaDetail(l.id),
												className: "h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Abrir" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": `Configurações de ${l.nome}`,
												onClick: () => onOpenLojaGear(l),
												className: "w-9 h-9 rounded-xl border border-orange-200 text-[#FF6A00] hover:bg-orange-50 flex items-center justify-center cursor-pointer",
												title: "Configurações avançadas da loja",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-4 h-4" })
											}),
											isMainAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": `Excluir ${l.nome}`,
												title: "Excluir apenas esta loja (1 por vez)",
												onClick: () => onOpenDeleteLoja(l),
												className: "w-9 h-9 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 flex items-center justify-center cursor-pointer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
											})
										]
									})]
								}, l.id);
							})
						})
					]
				}),
				section === "CLIENTES" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-base font-extrabold text-slate-900",
							children: [
								"Clientes (",
								filteredClientes.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-semibold text-slate-500",
							children: "Exclusão individual protegida por senha do ADM (1 por vez)"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100",
						children: filteredClientes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-8 text-center text-xs text-slate-500",
							children: "Nenhum cliente encontrado."
						}) : filteredClientes.map((cli) => {
							const ordersCount = data.pedidos.filter((p) => p.clienteId === cli.id).length;
							const saldoCli = cli.saldoBTM !== void 0 && Number.isFinite(Number(cli.saldoBTM)) ? cli.saldoBTM : cli.saldoCreditos;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 hover:bg-[#FFF8F3] transition-colors flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openClienteDetail(cli.id),
									className: "flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFrame, {
										src: cli.fotoUrl,
										name: cli.nome,
										size: "md"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1 space-y-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-extrabold text-slate-900 truncate",
													children: cli.nome
												}), cli.bloqueado && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-extrabold text-red-600",
													children: "· BLOQUEADO"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-slate-600 font-mono-num truncate",
												children: [
													cli.telefone || "Sem tel",
													" · ",
													cli.cidade || cli.enderecoPadrao || "-"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-mono-num text-slate-700",
												children: [
													"Saldo:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-[#FF6A00]",
														children: formatBRL(saldoCli)
													}),
													" ",
													"· ",
													ordersCount,
													" pedido(s)"
												]
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 shrink-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => openClienteDetail(cli.id),
											className: "h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Abrir" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											title: "Dar Cupom para este cliente",
											onClick: () => onOpenClientCoupon(cli),
											className: "w-9 h-9 rounded-xl border border-orange-200 text-[#FF6A00] hover:bg-orange-50 flex items-center justify-center cursor-pointer",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											title: "Opções avançadas do cliente",
											onClick: () => onOpenClientGear(cli),
											className: "w-9 h-9 rounded-xl border border-orange-200 text-[#FF6A00] hover:bg-orange-50 flex items-center justify-center cursor-pointer",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											title: "Excluir cliente",
											onClick: () => onOpenDeleteClient(cli),
											className: "w-9 h-9 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 flex items-center justify-center cursor-pointer",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
										})
									]
								})]
							}, cli.id);
						})
					})]
				}),
				section === "ENTREGADORES" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-base font-extrabold text-slate-900",
								children: [
									"Entregadores (",
									filteredEntregadores.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: onOpenAddDriver,
									className: "h-9 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Cadastrar Entregador"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: onOpenFinalizeOrder,
									className: "h-9 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }),
										"Finalizar (",
										openDeliverableOrdersCount,
										")"
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmSignatureReviewsPanel, {
							portalFilter: "ENTREGADOR",
							apiFetch,
							onRefreshBootstrap: onRefresh,
							onNotify
						}),
						pendingVehicleRequests.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-amber-50 border border-amber-300 rounded-2xl overflow-hidden shadow-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-amber-500 text-white px-4 py-2.5 text-xs font-extrabold",
								children: [
									"Pedidos de troca de veículo (",
									pendingVehicleRequests.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-amber-200 bg-white",
								children: pendingVehicleRequests.map((req) => {
									const currentKm = getVehicleMaxKm(req.veiculoAtualTipo, admPlatformRules);
									const nextKm = getVehicleMaxKm(req.veiculoSolicitadoTipo, admPlatformRules);
									const busyReq = vehicleReqBusyId === req.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-extrabold text-slate-900",
											children: req.entregadorNome
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-slate-600",
											children: [
												req.veiculoAtualLabel,
												" (",
												currentKm,
												" km) →",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-[#FF6A00]",
													children: [
														req.veiculoSolicitadoLabel,
														" (",
														nextKm,
														" km)"
													]
												})
											]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: busyReq,
												onClick: () => void onDecideVehicleChange(req.id, "APROVAR"),
												className: "h-8 px-3 rounded-lg bg-emerald-600 text-white font-extrabold cursor-pointer",
												children: "Aprovar"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: busyReq,
												onClick: () => void onDecideVehicleChange(req.id, "NEGAR"),
												className: "h-8 px-3 rounded-lg bg-red-600 text-white font-extrabold cursor-pointer",
												children: "Negar"
											})]
										})]
									}, req.id);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100",
							children: filteredEntregadores.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-8 text-center text-xs text-slate-500",
								children: "Nenhum entregador encontrado."
							}) : filteredEntregadores.map((ent) => {
								const blocked = isDriverBlocked(ent, presenceNowMs);
								const eff = getEffectiveDriverStatus(ent, presenceNowMs);
								const label = blocked ? "Bloqueado" : eff === "EM_ROTA" ? "Em rota" : eff === "ONLINE" ? "Online" : ent.status === "RESERVA" ? "Reserva" : "Offline";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 hover:bg-[#FFF8F3] transition-colors flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openEntregadorDetail(ent.id),
										className: "flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFrame, {
											src: ent.fotoRosto,
											name: ent.nome,
											fallbackIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Motorbike, { className: "w-5 h-5" }),
											size: "md"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1 space-y-0.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm font-extrabold text-slate-900 truncate",
														children: ent.nome
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: `text-xs font-bold ${blocked ? "text-red-600" : eff === "ONLINE" ? "text-emerald-700" : eff === "EM_ROTA" ? "text-[#FF6A00]" : "text-slate-500"}`,
														children: ["· ", label]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-slate-600 truncate",
													children: [
														ent.telefone || "Sem tel",
														" · ",
														ent.veiculo || "Moto",
														ent.cidade ? ` · ${ent.cidade}` : ""
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs font-mono-num text-slate-700",
													children: [
														"Saldo:",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-[#FF6A00]",
															children: formatBRL(ent.saldoReceber)
														}),
														" ",
														"· Recebido: ",
														formatBRL(ent.totalPago)
													]
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openEntregadorDetail(ent.id),
												className: "h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Abrir" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": `Opções de ${ent.nome}`,
												onClick: () => onOpenDriverGear(ent),
												className: "w-9 h-9 rounded-xl border border-orange-200 text-[#FF6A00] hover:bg-orange-50 flex items-center justify-center cursor-pointer",
												title: "Opções avançadas do entregador",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-4 h-4" })
											}),
											isMainAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": `Excluir ${ent.nome}`,
												title: "Excluir apenas este entregador (1 por vez)",
												onClick: () => onOpenDeleteDriver(ent),
												className: "w-9 h-9 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 flex items-center justify-center cursor-pointer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
											})
										]
									})]
								}, ent.id);
							})
						})
					]
				}),
				section === "PEDIDOS" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-orange-100 rounded-2xl p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-bold text-slate-600 mb-1",
							children: "Filtrar por Loja"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: orderLojaFilter,
							onChange: (e) => setOrderLojaFilter(e.target.value),
							className: "w-full h-9 px-2.5 rounded-xl border border-orange-200 text-xs bg-white focus:outline-none focus:border-[#FF6A00]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: "ALL",
								children: [
									"Todas as lojas (",
									data.lojas.length,
									")"
								]
							}), data.lojas.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: l.id,
								children: l.nome
							}, l.id))]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-bold text-slate-600 mb-1",
							children: "Filtrar por Status"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: orderStatusFilter,
							onChange: (e) => setOrderStatusFilter(e.target.value),
							className: "w-full h-9 px-2.5 rounded-xl border border-orange-200 text-xs bg-white focus:outline-none focus:border-[#FF6A00]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "TODOS",
									children: "Todos os status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "NOVO",
									children: "Novo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "ACEITO",
									children: "Aceito"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "PRONTO",
									children: "Pronto"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "EM_ENTREGA",
									children: "Em entrega"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "ENTREGUE",
									children: "Entregue"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "CANCELADO",
									children: "Cancelado"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "DEVOLVIDO",
									children: "Devolvido"
								})
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-orange-100",
						children: filteredPedidos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-8 text-center text-xs text-slate-500",
							children: "Nenhum pedido encontrado."
						}) : filteredPedidos.slice(0, 150).map((p) => {
							const loja = lojasById.get(p.lojaId);
							const ent = p.entregadorId ? entregadoresById.get(p.entregadorId) : void 0;
							const canAdmFinish = ![
								"ENTREGUE",
								"CANCELADO",
								"DEVOLVIDO"
							].includes(p.status);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 hover:bg-[#FFF8F3] transition-colors flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openPedidoDetail(p.id),
									className: "min-w-0 flex-1 text-left space-y-1 cursor-pointer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono-num font-extrabold text-slate-900 text-sm",
													children: ["Pedido #", p.id]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `font-extrabold ${p.status === "ENTREGUE" ? "text-emerald-700" : p.status === "CANCELADO" || p.status === "DEVOLVIDO" ? "text-red-600" : "text-[#FF6A00]"}`,
													children: ["· ", formatOrderStatusLabel(p.status, p)]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-slate-400 font-mono-num",
													children: ["· ", formatDateTime(p.createdAt)]
												}),
												getPedidoAdmFinalizacaoInfo(p, data.registros).finalizadoPorAdm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-[10px] font-extrabold text-amber-900",
													children: "Finalizado pelo ADM"
												}),
												(mensagensCountByPedidoId.get(p.id) ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF0E6] border border-orange-200 text-[10px] font-extrabold text-[#FF6A00]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3 h-3" }), mensagensCountByPedidoId.get(p.id)]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-slate-700 truncate",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: loja?.nome || `Loja #${p.lojaId}` }),
												" · Cliente:",
												" ",
												p.clienteNome,
												ent ? ` · Entregador: ${ent.nome}` : ""
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-mono-num text-slate-600",
											children: [
												"Total:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-slate-900",
													children: formatBRL(p.valorTotal)
												}),
												" ",
												"· BTM: ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-[#FF6A00]",
													children: formatBRL(p.valorApp)
												}),
												" ",
												"· Loja: ",
												formatBRL(p.valorLoja)
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 shrink-0",
									children: [canAdmFinish && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isWorking,
										onClick: () => void runAdmCall(() => apiFetch(`/api/pedidos/${p.id}/adm-finalizar`, {
											method: "POST",
											body: JSON.stringify({ admNome })
										}), `Pedido #${p.id} finalizado pelo ADM (${admNome}) e registrado!`),
										className: "h-9 px-3 rounded-xl border border-orange-200 text-[#FF6A00] hover:bg-orange-50 text-xs font-extrabold cursor-pointer",
										children: "Finalizar"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openPedidoDetail(p.id),
										className: "h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Abrir" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
									})]
								})]
							}, p.id);
						})
					})]
				})
			] }),
			saldoModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4",
				role: "dialog",
				"aria-modal": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-xl border border-orange-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-extrabold",
							children: saldoModal.operacao === "DAR" ? "Dar Saldo" : saldoModal.operacao === "ZERAR" ? "Zerar Saldo" : "Editar Saldo"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-white/90 truncate",
							children: saldoModal.alvoNome
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSaldoModal(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), !saldoConfirmStep ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleProceedSaldoConfirm,
						className: "p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#FFF8F3] border border-orange-100 p-3 flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-600 font-semibold",
									children: "Saldo atual:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-base font-extrabold font-mono-num text-[#FF6A00]",
									children: formatBRL(fromCents(saldoModal.saldoAtualCents))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-700 mb-1",
								children: saldoModal.operacao === "DAR" ? "Valor para adicionar (R$) *" : "Novo saldo total (R$) *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								inputMode: "decimal",
								required: true,
								autoFocus: true,
								value: saldoValorInput,
								onChange: (e) => setSaldoValorInput(e.target.value),
								placeholder: "Ex: 25,00",
								className: "w-full h-11 px-3.5 rounded-xl border border-orange-200 text-base font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00]"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-700 mb-1",
								children: "Motivo / Observação (fica registrado no Extrato)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: saldoMotivoInput,
								onChange: (e) => setSaldoMotivoInput(e.target.value),
								placeholder: "Ex: Estorno de atendimento, bonificação...",
								className: "w-full h-10 px-3 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-end gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSaldoModal(null),
									className: "h-10 px-4 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer",
									children: "Continuar para Confirmação"
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-amber-50 border border-amber-300 p-4 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-amber-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-extrabold text-slate-900 leading-snug",
										children: saldoModal.operacao === "DAR" ? `Tem certeza que quer dar ${formatBRL(saldoPreviewNum)} para ${saldoModal.alvoNome}?` : saldoModal.operacao === "ZERAR" ? `Tem certeza que quer zerar o saldo de ${saldoModal.alvoNome}?` : `Tem certeza que quer alterar o saldo de ${saldoModal.alvoNome} para ${formatBRL(saldoPreviewNum)}?`
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-slate-700 font-mono-num pt-1 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Saldo antes: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatBRL(fromCents(saldoModal.saldoAtualCents)) })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											"Saldo depois:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-[#FF6A00]",
												children: formatBRL(fromCents(saldoNovoCents))
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-sans text-[11px] text-slate-500",
											children: [
												"Será registrado como feito por ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: admNome }),
												" agora (data e hora atuais)."
											]
										})
									]
								})]
							}),
							saldoModal.operacao === "ZERAR" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-700 mb-1",
								children: "Motivo (opcional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: saldoMotivoInput,
								onChange: (e) => setSaldoMotivoInput(e.target.value),
								placeholder: "Ex: Acerto manual de conta...",
								className: "w-full h-10 px-3 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: saldoBusy,
									onClick: () => saldoModal.operacao === "ZERAR" ? setSaldoModal(null) : setSaldoConfirmStep(false),
									className: "h-10 px-4 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer",
									children: "Voltar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: saldoBusy,
									onClick: () => void handleExecuteSaldoAction(),
									className: "h-10 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer",
									children: saldoBusy ? "Salvando..." : "Sim, confirmar"
								})]
							})
						]
					})]
				})
			}),
			payModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4",
				role: "dialog",
				"aria-modal": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-xl border border-orange-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-extrabold",
							children: payModal.tipo === "LOJA" ? "Pagar Loja" : "Pagar Entregador"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-white/90 truncate",
							children: payModal.nome
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPayModal(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-[#FFF8F3] border border-orange-200 p-3.5 space-y-2 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-slate-600",
										children: "Chave Pix:"
									}), payModal.pix ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void handleCopyPayPix(payModal.pix),
										className: "h-7 px-2.5 rounded-lg bg-[#FF6A00] text-white font-extrabold inline-flex items-center gap-1 cursor-pointer",
										children: [copiedPix ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), copiedPix ? "Copiado" : "Copiar"]
									}) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono-num font-extrabold text-slate-900 break-all",
									children: payModal.pix || "Pix: Não cadastrado"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-amber-800 font-semibold",
									children: "Pix só será pago para titular com nome da loja"
								})
							]
						}), !payConfirmStep ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs font-bold text-slate-700 mb-1",
							children: [
								"Valor a pagar (máx ",
								formatBRL(fromCents(payModal.saldoReceberCents)),
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							inputMode: "decimal",
							value: payValorInput,
							onChange: (e) => setPayValorInput(e.target.value),
							className: "w-full h-11 px-3.5 rounded-xl border border-orange-200 text-base font-mono-num font-extrabold focus:outline-none focus:border-[#FF6A00]"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPayModal(null),
								className: "h-10 px-4 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer",
								children: "Cancelar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPayConfirmStep(true),
								className: "h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer",
								children: "Continuar"
							})]
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-amber-50 border border-amber-300 p-3.5 text-sm font-extrabold text-slate-900",
							children: [
								"Tem certeza que quer registrar o pagamento de",
								" ",
								formatBRL(formatMoneyInputValue(payValorInput) || 0),
								" para ",
								payModal.nome,
								"?"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: payBusy,
								onClick: () => setPayConfirmStep(false),
								className: "h-10 px-4 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer",
								children: "Voltar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: payBusy,
								onClick: () => void handleExecutePayAction(),
								className: "h-10 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer",
								children: payBusy ? "Pagando..." : "Sim, confirmar pagamento"
							})]
						})] })]
					})]
				})
			}),
			blockModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4",
				role: "dialog",
				"aria-modal": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-xl border border-orange-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-extrabold",
							children: blockModal.currentlyBlocked ? "Desbloquear cadastro" : "Bloquear cadastro"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setBlockModal(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-bold text-slate-800",
							children: [
								"Tem certeza que quer",
								" ",
								blockModal.currentlyBlocked ? "desbloquear" : "bloquear",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-[#FF6A00]",
									children: blockModal.nome
								}),
								"?"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: blockBusy,
								onClick: () => setBlockModal(null),
								className: "h-10 px-4 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer",
								children: "Cancelar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: blockBusy,
								onClick: () => void handleExecuteBlock(),
								className: `h-10 px-5 rounded-xl text-white text-xs font-extrabold cursor-pointer ${blockModal.currentlyBlocked ? "bg-emerald-600 hover:bg-emerald-700" : "bg-red-600 hover:bg-red-700"}`,
								children: blockBusy ? "Salvando..." : "Sim, confirmar"
							})]
						})]
					})]
				})
			})
		]
	});
}
// src/components/AdmApp.tsx
var TAB_ICON_MAP = {
	"Meu Painel": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, { className: "w-4 h-4 shrink-0" }),
	Atendimentos: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headset, { className: "w-4 h-4 shrink-0" }),
	Caixa: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-4 h-4 shrink-0" }),
	"Cupom e Avisos": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "w-4 h-4 shrink-0" }),
	"Cupom Especial": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 shrink-0" }),
	"Carrossel Publicidade": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Images, { className: "w-4 h-4 shrink-0" }),
	"Cartões Presente BTM": /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4 shrink-0" }),
	Sócios: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-4 h-4 shrink-0" }),
	Colaboradores: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-4 h-4 shrink-0" }),
	Registros: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-4 h-4 shrink-0" }),
	Map: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map$1, { className: "w-4 h-4 shrink-0" })
};
function normText(v) {
	return String(v ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
}
function getCityDotClass(cidade) {
	const n = normText(cidade);
	if (n === "irupi") return "bg-[#FF6A00]";
	if (n === "iuna") return "bg-emerald-500";
	return "bg-blue-500";
}
function isCityAllowedForSocio(lockedCity, candidateCity) {
	if (!lockedCity) return true;
	const nLocked = normText(lockedCity);
	const nCand = normText(candidateCity);
	if (!nLocked) return true;
	return Boolean(nCand && (nCand === nLocked || nCand.includes(nLocked) || nLocked.includes(nCand)));
}
function inferCityFromText(text) {
	const raw = String(text ?? "").trim();
	if (!raw) return "";
	const parts = raw.split(/[-–,/]/).map((p) => p.trim()).filter(Boolean);
	if (parts.length >= 2) return parts[parts.length - 1].length <= 3 && parts.length >= 3 ? parts[parts.length - 2] : parts[parts.length - 1];
	return raw;
}
function getPedidoCidade(p, loja) {
	if (loja?.cidade?.trim()) return loja.cidade.trim();
	return inferCityFromText(p.enderecoEntrega) || "-";
}
function buildDailySeries(days, getItemsForDayKey) {
	const result = [];
	const today = /* @__PURE__ */ new Date();
	for (let i = days - 1; i >= 0; i -= 1) {
		const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
		const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
		const label = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
		result.push({
			label,
			value: getItemsForDayKey(key)
		});
	}
	return result;
}
function toLocalDayKey(iso) {
	if (!iso) return "";
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return "";
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
var AdmApp = ({ data, busy, admNome, customSession, apiFetch, menuSignal, autoMoveOnline = false, onToggleAutoMove = () => {}, onRefresh, onNotify }) => {
	const isSocio = Boolean(customSession?.isSocio);
	const isMainAdmin = Boolean(customSession && customSession.portal === "ADM" && customSession.isAdmin && !isSocio);
	const lockedCity = isSocio ? String(customSession?.cidadeTravada ?? "").trim() : "";
	const allowedTabs = (0, import_react.useMemo)(() => {
		if (isMainAdmin) return [...ADM_SIDEBAR_TABS];
		const rawPerms = customSession?.permissoes ?? [];
		const perms = new Set(rawPerms);
		if (LEGACY_ATENDIMENTOS_TABS.some((legacy) => perms.has(legacy))) perms.add("Atendimentos");
		if (isSocio) {
			const filtered = SOCIO_PERMISSION_TABS.filter((tab) => perms.has(tab));
			return filtered.length > 0 ? filtered : ["Meu Painel"];
		}
		const filtered = ADM_SIDEBAR_TABS.filter((tab) => tab !== "Caixa" && perms.has(tab));
		return filtered.length > 0 ? filtered : ["Meu Painel"];
	}, [
		customSession,
		isMainAdmin,
		isSocio
	]);
	const [activeTab, setActiveTab] = (0, import_react.useState)(() => allowedTabs[0] ?? "Meu Painel");
	const [atendimentosResetTick, setAtendimentosResetTick] = (0, import_react.useState)(0);
	const [sidebarOpen, setSidebarOpen] = (0, import_react.useState)(() => typeof window !== "undefined" ? window.innerWidth >= 1024 : false);
	const sidebarRef = (0, import_react.useRef)(null);
	const [actionBusy, setActionBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!sidebarOpen) return;
		const handleOutsideClick = (ev) => {
			if (sidebarRef.current && !sidebarRef.current.contains(ev.target)) setSidebarOpen(false);
		};
		const handleKeyDown = (ev) => {
			if (ev.key === "Escape") setSidebarOpen(false);
		};
		document.addEventListener("mousedown", handleOutsideClick);
		document.addEventListener("touchstart", handleOutsideClick);
		document.addEventListener("keydown", handleKeyDown);
		return () => {
			document.removeEventListener("mousedown", handleOutsideClick);
			document.removeEventListener("touchstart", handleOutsideClick);
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [sidebarOpen]);
	const [profileModalOpen, setProfileModalOpen] = (0, import_react.useState)(false);
	const [presenceNowMs, setPresenceNowMs] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => {
			if (document.visibilityState === "visible") setPresenceNowMs(Date.now());
		}, 1e4);
		return () => window.clearInterval(id);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!allowedTabs.includes(activeTab)) setActiveTab(allowedTabs[0] ?? "Meu Painel");
	}, [allowedTabs, activeTab]);
	const lastProcessedMenuTickRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!menuSignal || menuSignal.tick <= 0) return;
		if (lastProcessedMenuTickRef.current === menuSignal.tick) return;
		lastProcessedMenuTickRef.current = menuSignal.tick;
		if (menuSignal.type === "PERFIL") {
			setProfileModalOpen(true);
			return;
		}
		if (menuSignal.type === "ADM_HOME") {
			setActiveTab(allowedTabs.includes("Meu Painel") ? "Meu Painel" : allowedTabs[0]);
			setProfileModalOpen(false);
			setAddLojaOpen(false);
			setLojaGearId(null);
			setAddDriverOpen(false);
			setFinalizeOrderOpen(false);
			setDriverGearId(null);
			setUnreserveConfirmDriver(null);
			setEditingSocio(null);
			setClientGearId(null);
			setClientCouponTarget(null);
			setDeleteEntityTarget(null);
			setEditPermsColab(null);
			setNotifyTargetModal(null);
			setPwdModal(null);
			setTempPwdDialog(null);
		}
	}, [
		menuSignal?.type,
		menuSignal?.tick,
		allowedTabs
	]);
	const [admPasswordConfigured, setAdmPasswordConfigured] = (0, import_react.useState)(null);
	const [financeUnlocked, setFinanceUnlocked] = (0, import_react.useState)(false);
	const [financeUnlockPassword, setFinanceUnlockPassword] = (0, import_react.useState)("");
	const [newAdmMasterPassword, setNewAdmMasterPassword] = (0, import_react.useState)("");
	const [confirmAdmMasterPassword, setConfirmAdmMasterPassword] = (0, import_react.useState)("");
	const [changeAdmCurrentPwd, setChangeAdmCurrentPwd] = (0, import_react.useState)("");
	const [changeAdmNewPwd, setChangeAdmNewPwd] = (0, import_react.useState)("");
	const [admPasswordValue, setAdmPasswordValue] = (0, import_react.useState)(null);
	const [admPasswordEmail, setAdmPasswordEmail] = (0, import_react.useState)("beto.maced@gmail.com");
	const [admPasswordLoading, setAdmPasswordLoading] = (0, import_react.useState)(false);
	const [showAdmPassword, setShowAdmPassword] = (0, import_react.useState)(false);
	const [configNewAdmPwd, setConfigNewAdmPwd] = (0, import_react.useState)("");
	const [configConfirmAdmPwd, setConfigConfirmAdmPwd] = (0, import_react.useState)("");
	const [configTabUnlocked, setConfigTabUnlocked] = (0, import_react.useState)(false);
	const [configUnlockPassword, setConfigUnlockPassword] = (0, import_react.useState)("");
	const [configUnlockError, setConfigUnlockError] = (0, import_react.useState)(null);
	const [configUnlockInfo, setConfigUnlockInfo] = (0, import_react.useState)(null);
	const [configUnlockBusy, setConfigUnlockBusy] = (0, import_react.useState)(false);
	const [configForgotOpen, setConfigForgotOpen] = (0, import_react.useState)(false);
	const [configForgotStep, setConfigForgotStep] = (0, import_react.useState)("request");
	const [configForgotEmail, setConfigForgotEmail] = (0, import_react.useState)("");
	const [configForgotCode, setConfigForgotCode] = (0, import_react.useState)("");
	const [configForgotInfo, setConfigForgotInfo] = (0, import_react.useState)(null);
	const [configForgotNewPwd, setConfigForgotNewPwd] = (0, import_react.useState)("");
	const [configForgotConfirmPwd, setConfigForgotConfirmPwd] = (0, import_react.useState)("");
	const [configChangeEmailCode, setConfigChangeEmailCode] = (0, import_react.useState)("");
	const [configChangeCodeSentMsg, setConfigChangeCodeSentMsg] = (0, import_react.useState)(null);
	const [configChangeSendingCode, setConfigChangeSendingCode] = (0, import_react.useState)(false);
	const [configForgotError, setConfigForgotError] = (0, import_react.useState)(null);
	const [configForgotBusy, setConfigForgotBusy] = (0, import_react.useState)(false);
	const refreshAdmPasswordStatus = (0, import_react.useCallback)(async () => {
		try {
			const res = await apiFetch("/api/adm/password-status");
			setAdmPasswordConfigured(Boolean(res.configured));
		} catch {
			setAdmPasswordConfigured(null);
		}
	}, [apiFetch]);
	const loadAdmPasswordConfig = (0, import_react.useCallback)(async () => {
		if (!isMainAdmin) return;
		setAdmPasswordLoading(true);
		try {
			const res = await apiFetch("/api/adm/password-config");
			setAdmPasswordConfigured(Boolean(res.configured));
			setAdmPasswordValue(res.currentPassword ?? null);
			if (res.admEmail) setAdmPasswordEmail(res.admEmail);
		} catch {} finally {
			setAdmPasswordLoading(false);
		}
	}, [apiFetch, isMainAdmin]);
	const [mpConfig, setMpConfig] = (0, import_react.useState)(null);
	const [mpLoading, setMpLoading] = (0, import_react.useState)(false);
	const [mpSaving, setMpSaving] = (0, import_react.useState)(false);
	const [mpTestTokenInput, setMpTestTokenInput] = (0, import_react.useState)("");
	const [mpProdTokenInput, setMpProdTokenInput] = (0, import_react.useState)("");
	const [mpTestPublicKeyInput, setMpTestPublicKeyInput] = (0, import_react.useState)("");
	const [mpProdPublicKeyInput, setMpProdPublicKeyInput] = (0, import_react.useState)("");
	const [showMpTestToken, setShowMpTestToken] = (0, import_react.useState)(false);
	const [showMpProdToken, setShowMpProdToken] = (0, import_react.useState)(false);
	const [mpTestPixValor, setMpTestPixValor] = (0, import_react.useState)("1.00");
	const [mpTestPixBusy, setMpTestPixBusy] = (0, import_react.useState)(false);
	const [mpTestPixError, setMpTestPixError] = (0, import_react.useState)(null);
	const [mpTestPixResult, setMpTestPixResult] = (0, import_react.useState)(null);
	const mpTestInputError = (0, import_react.useMemo)(() => validateMercadoPagoTokenInput("TESTE", mpTestTokenInput), [mpTestTokenInput]);
	const mpProdInputError = (0, import_react.useMemo)(() => validateMercadoPagoTokenInput("REAL", mpProdTokenInput), [mpProdTokenInput]);
	const mpTestPubKeyInputError = (0, import_react.useMemo)(() => validateMercadoPagoPublicKeyInput("TESTE", mpTestPublicKeyInput), [mpTestPublicKeyInput]);
	const mpProdPubKeyInputError = (0, import_react.useMemo)(() => validateMercadoPagoPublicKeyInput("REAL", mpProdPublicKeyInput), [mpProdPublicKeyInput]);
	const mpDuplicateInputError = (0, import_react.useMemo)(() => {
		const t = mpTestTokenInput.trim();
		const p = mpProdTokenInput.trim();
		if (t && p && t === p) return "Não é permitido salvar o mesmo Access Token nos campos de TESTE e PRODUÇÃO.";
		const pt = mpTestPublicKeyInput.trim();
		const pp = mpProdPublicKeyInput.trim();
		if (pt && pp && pt === pp) return "Não é permitido salvar a mesma Public Key nos campos de TESTE e PRODUÇÃO.";
		return null;
	}, [
		mpTestTokenInput,
		mpProdTokenInput,
		mpTestPublicKeyInput,
		mpProdPublicKeyInput
	]);
	const loadMercadoPagoConfig = (0, import_react.useCallback)(async () => {
		if (!isMainAdmin) return;
		setMpLoading(true);
		try {
			const res = await apiFetch("/api/adm/mercadopago/config");
			setMpConfig(res);
		} catch {} finally {
			setMpLoading(false);
		}
	}, [apiFetch, isMainAdmin]);
	const handleSaveMercadoPago = (0, import_react.useCallback)(async (opts) => {
		if (!isMainAdmin) return;
		const isModeOrClearOnly = Boolean(opts?.mode || opts?.clearTestToken || opts?.clearProdToken || opts?.clearTestPublicKey || opts?.clearProdPublicKey);
		if (!isModeOrClearOnly) {
			if (mpTestInputError) {
				onNotify("err", mpTestInputError);
				return;
			}
			if (mpProdInputError) {
				onNotify("err", mpProdInputError);
				return;
			}
			if (mpTestPubKeyInputError) {
				onNotify("err", mpTestPubKeyInputError);
				return;
			}
			if (mpProdPubKeyInputError) {
				onNotify("err", mpProdPubKeyInputError);
				return;
			}
			if (mpDuplicateInputError) {
				onNotify("err", mpDuplicateInputError);
				return;
			}
		}
		setMpSaving(true);
		try {
			const res = await apiFetch("/api/adm/mercadopago/config", {
				method: "POST",
				body: JSON.stringify({
					mode: opts?.mode ?? mpConfig?.mode ?? "TESTE",
					testToken: isModeOrClearOnly ? void 0 : mpTestTokenInput.trim() || void 0,
					prodToken: isModeOrClearOnly ? void 0 : mpProdTokenInput.trim() || void 0,
					clearTestToken: opts?.clearTestToken,
					clearProdToken: opts?.clearProdToken,
					testPublicKey: isModeOrClearOnly ? void 0 : mpTestPublicKeyInput.trim() || void 0,
					prodPublicKey: isModeOrClearOnly ? void 0 : mpProdPublicKeyInput.trim() || void 0,
					clearTestPublicKey: opts?.clearTestPublicKey,
					clearProdPublicKey: opts?.clearProdPublicKey
				})
			});
			setMpConfig(res);
			if (!isModeOrClearOnly) {
				if (mpTestTokenInput.trim()) setMpTestTokenInput("");
				if (mpProdTokenInput.trim()) setMpProdTokenInput("");
				if (mpTestPublicKeyInput.trim()) setMpTestPublicKeyInput("");
				if (mpProdPublicKeyInput.trim()) setMpProdPublicKeyInput("");
			}
			if (opts?.clearTestToken) {
				setMpTestPixResult(null);
				setMpTestPixError(null);
			}
			await onRefresh();
			onNotify("ok", opts?.clearTestToken ? "Access Token de TESTE removido." : opts?.clearProdToken ? "Access Token de PRODUÇÃO removido." : opts?.clearTestPublicKey ? "Public Key de TESTE removida." : opts?.clearProdPublicKey ? "Public Key de PRODUÇÃO removida." : opts?.mode ? `Mercado Pago alterado para ${opts.mode === "TESTE" ? "MODO TESTE (usando só credenciais TEST-)" : "MODO REAL (usando só credenciais APP_USR-)"}!` : "Configuração do Mercado Pago salva com segurança!");
		} catch (err) {
			onNotify("err", err instanceof Error ? err.message : "Erro ao salvar configuração do Mercado Pago.");
		} finally {
			setMpSaving(false);
		}
	}, [
		apiFetch,
		isMainAdmin,
		mpConfig?.mode,
		mpDuplicateInputError,
		mpProdInputError,
		mpProdPubKeyInputError,
		mpProdPublicKeyInput,
		mpProdTokenInput,
		mpTestInputError,
		mpTestPubKeyInputError,
		mpTestPublicKeyInput,
		mpTestTokenInput,
		onNotify,
		onRefresh
	]);
	const handleGenerateTestPix = (0, import_react.useCallback)(async () => {
		if (!isMainAdmin) return;
		setMpTestPixError(null);
		setMpTestPixResult(null);
		const parsedValor = Number(String(mpTestPixValor).replace(",", "."));
		if (!Number.isFinite(parsedValor) || parsedValor < 1 || parsedValor > 500) {
			setMpTestPixError("Informe um valor entre R$ 1,00 e R$ 500,00 para testar.");
			return;
		}
		setMpTestPixBusy(true);
		try {
			const res = await apiFetch("/api/adm/mercadopago/test-pix", {
				method: "POST",
				body: JSON.stringify({ valor: parsedValor })
			});
			setMpTestPixResult(res);
			onNotify("ok", `QR Code PIX de teste gerado com sucesso (MP #${res.mpPaymentId})!`);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Erro ao gerar PIX de teste no Mercado Pago.";
			setMpTestPixError(msg);
			onNotify("err", msg);
		} finally {
			setMpTestPixBusy(false);
		}
	}, [
		apiFetch,
		isMainAdmin,
		mpTestPixValor,
		onNotify
	]);
	(0, import_react.useEffect)(() => {
		refreshAdmPasswordStatus();
	}, [refreshAdmPasswordStatus]);
	(0, import_react.useEffect)(() => {
		if (isMainAdmin && activeTab === "Caixa" && financeUnlocked) {
			loadAdmPasswordConfig();
			loadMercadoPagoConfig();
		}
	}, [
		isMainAdmin,
		activeTab,
		financeUnlocked,
		loadAdmPasswordConfig,
		loadMercadoPagoConfig
	]);
	(0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		setConfigUnlockError(null);
		setConfigUnlockInfo(null);
		if (!configUnlockPassword.trim()) {
			setConfigUnlockError("Senha incorreta");
			return;
		}
		setConfigUnlockBusy(true);
		try {
			await apiFetch("/api/adm/verify-password", {
				method: "POST",
				body: JSON.stringify({ password: configUnlockPassword })
			});
			setConfigTabUnlocked(true);
			setConfigUnlockPassword("");
			setConfigUnlockError(null);
			setConfigUnlockInfo(null);
			setConfigForgotOpen(false);
		} catch {
			setConfigUnlockError("Senha incorreta");
		} finally {
			setConfigUnlockBusy(false);
		}
	}, [apiFetch, configUnlockPassword]);
	(0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		setConfigForgotError(null);
		setConfigForgotInfo(null);
		const emailNorm = configForgotEmail.trim().toLowerCase();
		if (!emailNorm || !emailNorm.includes("@")) {
			setConfigForgotError("Informe o e-mail do ADM cadastrado.");
			return;
		}
		setConfigForgotBusy(true);
		try {
			const { exists } = await checkRegisteredAccountForPasswordReset(emailNorm, "ADM");
			if (!exists) {
				setConfigForgotError(ACCOUNT_NOT_FOUND_FOR_RESET_MSG);
				return;
			}
			await sendPasswordResetEmail(auth, emailNorm);
			setConfigForgotEmail(emailNorm);
			setConfigForgotInfo(PASSWORD_RESET_LINK_SENT_MSG);
		} catch (err) {
			const code = typeof err === "object" && err !== null && "code" in err ? String(err.code ?? "") : "";
			if (code === "auth/user-not-found") setConfigForgotError(ACCOUNT_NOT_FOUND_FOR_RESET_MSG);
			else if (code === "auth/invalid-email") setConfigForgotError("O endereço de e-mail informado é inválido.");
			else if (code === "auth/too-many-requests") setConfigForgotError("Muitas tentativas em sequência. Aguarde alguns minutos.");
			else setConfigForgotError("Não foi possível enviar o e-mail de redefinição de senha.");
		} finally {
			setConfigForgotBusy(false);
		}
	}, [configForgotEmail]);
	(0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		setConfigForgotError("Clique no link oficial enviado pelo Firebase para o seu e-mail para redefinir a senha.");
	}, []);
	const runAdmCall = (0, import_react.useCallback)(async (fn, successMsg) => {
		setActionBusy(true);
		try {
			const res = await fn();
			await onRefresh();
			if (successMsg) onNotify("ok", successMsg);
			return res;
		} catch (err) {
			onNotify("err", err instanceof Error ? err.message : "Falha ao executar ação.");
			return null;
		} finally {
			setActionBusy(false);
		}
	}, [onRefresh, onNotify]);
	const [exportingBackup, setExportingBackup] = (0, import_react.useState)(false);
	const handleExportLojasBackup = (0, import_react.useCallback)(async () => {
		if (exportingBackup) return;
		setExportingBackup(true);
		try {
			const res = await apiFetch("/api/adm/backup-lojas");
			const blob = new Blob([res.csv], { type: "text/csv;charset=utf-8;" });
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = res.filename || "btmfood-backup-lojas-producao.csv";
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			setTimeout(() => URL.revokeObjectURL(url), 1e3);
			onNotify("ok", `Backup exportado em Excel/CSV com sucesso (${res.totalLojas} loja${res.totalLojas === 1 ? "" : "s"} reais).`);
		} catch (err) {
			onNotify("err", err instanceof Error ? err.message : "Erro ao exportar backup das lojas.");
		} finally {
			setExportingBackup(false);
		}
	}, [
		apiFetch,
		exportingBackup,
		onNotify
	]);
	const [pwdModal, setPwdModal] = (0, import_react.useState)(null);
	const [pwdModalInput, setPwdModalInput] = (0, import_react.useState)("");
	const [pwdModalError, setPwdModalError] = (0, import_react.useState)(null);
	const openAdmPwdPrompt = (cfg) => {
		setPwdModalInput("");
		setPwdModalError(null);
		setPwdModal({
			open: true,
			...cfg
		});
	};
	const [deleteEntityTarget, setDeleteEntityTarget] = (0, import_react.useState)(null);
	const [deleteEntityPwd, setDeleteEntityPwd] = (0, import_react.useState)("");
	const [deleteEntityError, setDeleteEntityError] = (0, import_react.useState)(null);
	const [deleteEntityBusy, setDeleteEntityBusy] = (0, import_react.useState)(false);
	const [tempPwdDialog, setTempPwdDialog] = (0, import_react.useState)(null);
	const [notifyTargetModal, setNotifyTargetModal] = (0, import_react.useState)(null);
	const [notifyTitulo, setNotifyTitulo] = (0, import_react.useState)("");
	const [notifyMsg, setNotifyMsg] = (0, import_react.useState)("");
	const [giftGenValor, setGiftGenValor] = (0, import_react.useState)(50);
	const [giftGenQty, setGiftGenQty] = (0, import_react.useState)(1);
	const [giftGenBusy, setGiftGenBusy] = (0, import_react.useState)(false);
	const [lastGeneratedGifts, setLastGeneratedGifts] = (0, import_react.useState)([]);
	const [giftFilterStatus, setGiftFilterStatus] = (0, import_react.useState)("TODOS");
	const [copiedGiftId, setCopiedGiftId] = (0, import_react.useState)(null);
	const [printingGiftCard, setPrintingGiftCard] = (0, import_react.useState)(null);
	const giftCardsList = (0, import_react.useMemo)(() => parseGiftCardsBtm(data.configuracoes), [data.configuracoes]);
	const filteredGiftCards = (0, import_react.useMemo)(() => {
		return giftCardsList.filter((card) => {
			if (giftFilterStatus === "DISPONIVEIS") return !card.usado && card.ativo;
			if (giftFilterStatus === "USADOS") return card.usado;
			if (giftFilterStatus === "DESATIVADOS") return !card.usado && !card.ativo;
			return true;
		});
	}, [giftCardsList, giftFilterStatus]);
	const handleGenerateGiftCards = async () => {
		setGiftGenBusy(true);
		try {
			const res = await apiFetch("/api/cartoes-presente/gerar", {
				method: "POST",
				body: JSON.stringify({
					valor: giftGenValor,
					quantidade: giftGenQty
				})
			});
			setLastGeneratedGifts(res.created ?? []);
			await onRefresh();
			onNotify("ok", `${res.created.length} Cartão(ões) Presente BTM de ${formatBRL(giftGenValor)} gerado(s)!`);
		} catch (err) {
			onNotify("err", err instanceof Error ? err.message : "Erro ao gerar códigos de Cartão Presente.");
		} finally {
			setGiftGenBusy(false);
		}
	};
	const handleToggleGiftCard = async (card) => {
		setGiftGenBusy(true);
		try {
			await apiFetch(`/api/cartoes-presente/${encodeURIComponent(card.id)}/status`, {
				method: "PATCH",
				body: JSON.stringify({ ativo: !card.ativo })
			});
			await onRefresh();
			onNotify("ok", `Código ${card.codigo} ${card.ativo ? "desativado" : "reativado"}.`);
		} catch (err) {
			onNotify("err", err instanceof Error ? err.message : "Erro ao alterar status do código.");
		} finally {
			setGiftGenBusy(false);
		}
	};
	const buildGiftShareText = (card) => `🎁 Você ganhou um Cartão Presente BTM Food de ${formatBRL(card.valor)}!\n\nCódigo de 9 dígitos: *${card.codigo}*\n\nComo usar:\n1. Abra o app BTM Food\n2. Toque em "Adicionar Saldo"\n3. Em "Tem um cartão presente?", digite o código *${card.codigo}* e clique em RESGATAR CÓDIGO!`;
	const [ordersChartRange, setOrdersChartRange] = (0, import_react.useState)("DIA");
	const [emailVerifyTab, setEmailVerifyTab] = (0, import_react.useState)("PENDENTES");
	const lojasNewSeries = (0, import_react.useMemo)(() => buildDailySeries(14, (day) => data.lojas.filter((l) => toLocalDayKey(l.createdAt) === day).length), [data.lojas]);
	const driversNewSeries = (0, import_react.useMemo)(() => buildDailySeries(14, (day) => data.entregadores.filter((e) => toLocalDayKey(e.createdAt) === day).length), [data.entregadores]);
	const ordersSeries = (0, import_react.useMemo)(() => {
		if (ordersChartRange === "DIA") return buildDailySeries(14, (day) => data.pedidos.filter((p) => toLocalDayKey(p.createdAt) === day).length);
		if (ordersChartRange === "SEMANA") {
			const weeks = [];
			const now = /* @__PURE__ */ new Date();
			for (let w = 7; w >= 0; w -= 1) {
				const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() - w * 7);
				const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 6);
				const startMs = start.getTime();
				const endMs = end.getTime() + 864e5 - 1;
				const count = data.pedidos.filter((p) => {
					const t = new Date(p.createdAt).getTime();
					return t >= startMs && t <= endMs;
				}).length;
				const lbl = `${String(start.getDate()).padStart(2, "0")}/${String(start.getMonth() + 1).padStart(2, "0")}`;
				weeks.push({
					label: lbl,
					value: count
				});
			}
			return weeks;
		}
		const months = [];
		const now = /* @__PURE__ */ new Date();
		const monthNames = [
			"Jan",
			"Fev",
			"Mar",
			"Abr",
			"Mai",
			"Jun",
			"Jul",
			"Ago",
			"Set",
			"Out",
			"Nov",
			"Dez"
		];
		for (let m = 5; m >= 0; m -= 1) {
			const ref = new Date(now.getFullYear(), now.getMonth() - m, 1);
			const count = data.pedidos.filter((p) => {
				const pd = new Date(p.createdAt);
				return pd.getFullYear() === ref.getFullYear() && pd.getMonth() === ref.getMonth();
			}).length;
			months.push({
				label: `${monthNames[ref.getMonth()]}/${String(ref.getFullYear()).slice(2)}`,
				value: count
			});
		}
		return months;
	}, [data.pedidos, ordersChartRange]);
	const caixaMovsForPanel = (0, import_react.useMemo)(() => parseCaixaMovimentacoes(data.configuracoes), [data.configuracoes]);
	const caixaResetAtMsPanel = (0, import_react.useMemo)(() => parseCaixaResetAtMs(data.configuracoes), [data.configuracoes]);
	const refundedPedidoIdsPanel = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		for (const m of caixaMovsForPanel) if (m.tipo === "DEVOLUCAO_CLIENTE" && m.pedidoId) set.add(Number(m.pedidoId));
		return set;
	}, [caixaMovsForPanel]);
	const validPaidPedidosPanel = (0, import_react.useMemo)(() => {
		return data.pedidos.filter((p) => {
			if (caixaResetAtMsPanel > 0) {
				const pMs = Date.parse(p.createdAt || "");
				if (Number.isFinite(pMs) && pMs <= caixaResetAtMsPanel) return false;
			}
			if (p.status === "CANCELADO" || p.status === "DEVOLVIDO" || p.status === "NAO_DEVOLVIDO") return false;
			if (refundedPedidoIdsPanel.has(p.id)) return false;
			return isPedidoConfirmedPaid(p);
		});
	}, [
		data.pedidos,
		caixaResetAtMsPanel,
		refundedPedidoIdsPanel
	]);
	const pedidosByIdPanel = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const p of data.pedidos) map.set(p.id, p);
		return map;
	}, [data.pedidos]);
	const profitSeries = (0, import_react.useMemo)(() => buildDailySeries(14, (day) => {
		const cents = validPaidPedidosPanel.filter((p) => toLocalDayKey(p.createdAt) === day).reduce((acc, p) => acc + Math.max(0, toCents(p.valorApp)), 0);
		let dayAdjCents = 0;
		for (const m of caixaMovsForPanel) {
			if (toLocalDayKey(m.dataHora) !== day) continue;
			dayAdjCents += getCaixaProfitAdjustmentCents(m);
			if (m.direcao === "DEVOLUCAO") {
				const linkedP = m.pedidoId ? pedidosByIdPanel.get(Number(m.pedidoId)) : void 0;
				dayAdjCents -= getDevolucaoUnrecoveredLossCents(m, linkedP);
			}
		}
		return Math.max(0, (cents + dayAdjCents) / 100);
	}), [
		validPaidPedidosPanel,
		caixaMovsForPanel,
		pedidosByIdPanel
	]);
	const ordersTodayCount = (0, import_react.useMemo)(() => data.pedidos.filter((p) => isSameDay(p.createdAt) && p.status !== "CANCELADO").length, [data.pedidos]);
	const totalProfitReais = (0, import_react.useMemo)(() => {
		const grossAppCents = validPaidPedidosPanel.reduce((acc, p) => acc + Math.max(0, toCents(p.valorApp)), 0);
		let totalAdjCents = 0;
		for (const m of caixaMovsForPanel) {
			totalAdjCents += getCaixaProfitAdjustmentCents(m);
			if (m.direcao === "DEVOLUCAO") {
				const linkedP = m.pedidoId ? pedidosByIdPanel.get(Number(m.pedidoId)) : void 0;
				totalAdjCents -= getDevolucaoUnrecoveredLossCents(m, linkedP);
			}
		}
		return (grossAppCents + totalAdjCents) / 100;
	}, [
		validPaidPedidosPanel,
		caixaMovsForPanel,
		pedidosByIdPanel
	]);
	const emailVerificationEntries = (0, import_react.useMemo)(() => {
		const list = [];
		data.clientes.forEach((c) => {
			list.push({
				portal: "CLIENTE",
				id: c.id,
				nome: c.nome,
				email: c.email,
				verificado: Boolean(c.emailVerificado),
				createdAt: c.createdAt
			});
		});
		data.lojas.forEach((l) => {
			list.push({
				portal: "LOJA",
				id: l.id,
				nome: l.nome,
				email: l.email,
				verificado: Boolean(l.emailVerificado),
				createdAt: l.createdAt
			});
		});
		data.entregadores.forEach((e) => {
			list.push({
				portal: "ENTREGADOR",
				id: e.id,
				nome: e.nome,
				email: e.email,
				verificado: Boolean(e.emailVerificado),
				createdAt: e.createdAt
			});
		});
		return list.sort((a, b) => b.createdAt > a.createdAt ? 1 : -1);
	}, [
		data.clientes,
		data.lojas,
		data.entregadores
	]);
	const pendingEmailCount = emailVerificationEntries.filter((x) => !x.verificado).length;
	const confirmedEmailCount = emailVerificationEntries.filter((x) => x.verificado).length;
	const pendingOutroLojas = (0, import_react.useMemo)(() => data.lojas.filter((l) => l.categoria === "Outro" && l.aprovadoAdm === false), [data.lojas]);
	const [addLojaOpen, setAddLojaOpen] = (0, import_react.useState)(false);
	const [newLoja, setNewLoja] = (0, import_react.useState)({
		nome: "",
		categoria: "Delivery",
		documento: "",
		email: "",
		senha: "",
		endereco: "",
		cidade: "",
		estado: "",
		chavePix: "",
		comissaoPct: "4.9",
		usaEntregadorProprio: false,
		planoMensalista: false
	});
	const [newLojaPinCoords, setNewLojaPinCoords] = (0, import_react.useState)({
		lat: ALEGRE_ES_CENTER.lat,
		lng: ALEGRE_ES_CENTER.lng
	});
	const [newLojaPinConfirmed, setNewLojaPinConfirmed] = (0, import_react.useState)(false);
	const [newLojaPinSource, setNewLojaPinSource] = (0, import_react.useState)(null);
	const [lojaGearId, setLojaGearId] = (0, import_react.useState)(null);
	const [lojaGearMode, setLojaGearMode] = (0, import_react.useState)("MENU");
	const [admSoundTesting, setAdmSoundTesting] = (0, import_react.useState)(null);
	const [lojaFinanceUnlockedPwd, setLojaFinanceUnlockedPwd] = (0, import_react.useState)(null);
	const [lojaTaxInput, setLojaTaxInput] = (0, import_react.useState)("5");
	const [lojaCidadeInput, setLojaCidadeInput] = (0, import_react.useState)("");
	const [lojaEstadoInput, setLojaEstadoInput] = (0, import_react.useState)("");
	const [lojaSettleAmount, setLojaSettleAmount] = (0, import_react.useState)("");
	const activeGearLoja = (0, import_react.useMemo)(() => data.lojas.find((l) => l.id === lojaGearId) ?? null, [data.lojas, lojaGearId]);
	const [unreserveConfirmDriver, setUnreserveConfirmDriver] = (0, import_react.useState)(null);
	const [addDriverOpen, setAddDriverOpen] = (0, import_react.useState)(false);
	const [finalizeOrderOpen, setFinalizeOrderOpen] = (0, import_react.useState)(false);
	const [newDriver, setNewDriver] = (0, import_react.useState)({
		nome: "",
		telefone: "",
		email: "",
		cpf: "",
		senha: "",
		cnh: "",
		crlv: "",
		pix: "",
		cidade: "",
		estado: "",
		endereco: "",
		tipoVeiculo: "MOTO"
	});
	const [driverGearId, setDriverGearId] = (0, import_react.useState)(null);
	const [driverGearMode, setDriverGearMode] = (0, import_react.useState)("MENU");
	const [driverFinanceUnlockedPwd, setDriverFinanceUnlockedPwd] = (0, import_react.useState)(null);
	const [driverSettleAmount, setDriverSettleAmount] = (0, import_react.useState)("");
	const [editDriverSaldoReceber, setEditDriverSaldoReceber] = (0, import_react.useState)("");
	const [editDriverLiberadoReceber, setEditDriverLiberadoReceber] = (0, import_react.useState)("");
	const [editDriverForm, setEditDriverForm] = (0, import_react.useState)({
		nome: "",
		telefone: "",
		cpf: "",
		cidade: "",
		estado: "",
		tipoVeiculo: "MOTO",
		cnh: "",
		crlv: "",
		pix: "",
		status: "OFFLINE"
	});
	const [vehicleReqBusyId, setVehicleReqBusyId] = (0, import_react.useState)(null);
	const admPlatformRules = (0, import_react.useMemo)(() => parseGfoodPlatformRules(data.configuracoes), [data.configuracoes]);
	const [transitoAtivoInput, setTransitoAtivoInput] = (0, import_react.useState)(admPlatformRules.transitoMensagensAtivo);
	const [transitoMensagensInput, setTransitoMensagensInput] = (0, import_react.useState)(admPlatformRules.transitoMensagens.join("\n"));
	const transitoMensagensDirtyRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		setTransitoAtivoInput(admPlatformRules.transitoMensagensAtivo);
		if (!transitoMensagensDirtyRef.current) setTransitoMensagensInput(admPlatformRules.transitoMensagens.join("\n"));
	}, [admPlatformRules.transitoMensagensAtivo, admPlatformRules.transitoMensagens]);
	(0, import_react.useMemo)(() => {
		const all = parseDriverVehicleChangeRequests(data.configuracoes).filter((r) => r.status === "PENDENTE");
		if (!lockedCity) return all;
		return all.filter((req) => {
			const ent = data.entregadores.find((e) => e.id === req.entregadorId);
			return isCityAllowedForSocio(lockedCity, ent?.cidade || req.cidade);
		});
	}, [
		data.configuracoes,
		data.entregadores,
		lockedCity
	]);
	const handleDecideVehicleChange = async (requestId, decisao) => {
		setVehicleReqBusyId(requestId);
		try {
			await apiFetch(`/api/entregadores/troca-veiculo-pedidos/${encodeURIComponent(requestId)}/decidir`, {
				method: "POST",
				body: JSON.stringify({ decisao })
			});
			await onRefresh();
			onNotify("ok", decisao === "APROVAR" ? "Troca de veículo aprovada e atualizada no cadastro do entregador!" : "Pedido de troca de veículo negado. O entregador permanece com o veículo antigo.");
		} catch (err) {
			onNotify("err", err instanceof Error ? err.message : "Erro ao decidir pedido de troca de veículo.");
		} finally {
			setVehicleReqBusyId(null);
		}
	};
	const activeGearDriver = (0, import_react.useMemo)(() => data.entregadores.find((e) => e.id === driverGearId) ?? null, [data.entregadores, driverGearId]);
	const openDeliverableOrders = (0, import_react.useMemo)(() => data.pedidos.filter((p) => [
		"NOVO",
		"ACEITO",
		"PRONTO",
		"AGUARDANDO_ENTREGADOR",
		"EM_ENTREGA"
	].includes(p.status) && isPedidoConfirmedPaid(p)), [data.pedidos]);
	const [clientGearId, setClientGearId] = (0, import_react.useState)(null);
	const [clientGearMode, setClientGearMode] = (0, import_react.useState)("MENU");
	const [clientCouponTarget, setClientCouponTarget] = (0, import_react.useState)(null);
	const [clientCouponForm, setClientCouponForm] = (0, import_react.useState)({
		codigo: "",
		tipo: "PERCENTUAL",
		valor: "10",
		minSubtotal: "0",
		validadeAte: ""
	});
	const activeGearCliente = (0, import_react.useMemo)(() => data.clientes.find((c) => c.id === clientGearId) ?? null, [data.clientes, clientGearId]);
	const [couponScopeMode, setCouponScopeMode] = (0, import_react.useState)("ALL");
	const [couponSelectedLojaIds, setCouponSelectedLojaIds] = (0, import_react.useState)([]);
	const [couponCidade, setCouponCidade] = (0, import_react.useState)("");
	const [couponCodigo, setCouponCodigo] = (0, import_react.useState)("");
	const [couponTipo, setCouponTipo] = (0, import_react.useState)("PERCENTUAL");
	const [couponValor, setCouponValor] = (0, import_react.useState)("10");
	const [couponMinSubtotal, setCouponMinSubtotal] = (0, import_react.useState)("0");
	const [couponMaxUsos, setCouponMaxUsos] = (0, import_react.useState)("100");
	const [couponValidade, setCouponValidade] = (0, import_react.useState)("");
	const [bellPortals, setBellPortals] = (0, import_react.useState)({
		LOJA: true,
		ENTREGADOR: true,
		CLIENTE: true
	});
	const [bellCityScope, setBellCityScope] = (0, import_react.useState)("ALL");
	const [bellCityName, setBellCityName] = (0, import_react.useState)("");
	const [bellDurationDays, setBellDurationDays] = (0, import_react.useState)("7");
	const [bellTitulo, setBellTitulo] = (0, import_react.useState)("");
	const [bellMensagem, setBellMensagem] = (0, import_react.useState)("");
	const knownCities = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		data.lojas.forEach((l) => {
			if (l.cidade?.trim()) set.add(l.cidade.trim());
		});
		data.entregadores.forEach((e) => {
			if (e.cidade?.trim()) set.add(e.cidade.trim());
		});
		data.clientes.forEach((c) => {
			if (c.cidade?.trim()) set.add(c.cidade.trim());
		});
		return Array.from(set).sort((a, b) => a.localeCompare(b, "pt-BR"));
	}, [
		data.lojas,
		data.entregadores,
		data.clientes
	]);
	const [socioForm, setSocioForm] = (0, import_react.useState)({
		nome: "",
		cpfCnpj: "",
		email: "",
		dataNascimento: "",
		participacaoPct: "10",
		cidadeTravada: "",
		password: ""
	});
	const [socioPerms, setSocioPerms] = (0, import_react.useState)(["Meu Painel", "Atendimentos"]);
	const [socioCidades, setSocioCidades] = (0, import_react.useState)([{
		cidade: "",
		pct: 10
	}]);
	const [editingSocio, setEditingSocio] = (0, import_react.useState)(null);
	const [editSocioForm, setEditSocioForm] = (0, import_react.useState)({
		cidadeTravada: "",
		permissoes: [],
		participacaoPct: "10",
		ativo: true,
		password: ""
	});
	(0, import_react.useEffect)(() => {
		if (!lockedCity) return;
		setCouponScopeMode("CITY");
		setCouponCidade(lockedCity);
		setBellCityScope("SPECIFIC");
		setBellCityName(lockedCity);
		setNewLoja((prev) => ({
			...prev,
			cidade: lockedCity
		}));
		setNewDriver((prev) => ({
			...prev,
			cidade: lockedCity
		}));
	}, [lockedCity]);
	const computeSocioEarnedCents = (0, import_react.useCallback)((socio) => {
		const regras = Array.isArray(socio.cidadesRegras) ? socio.cidadesRegras : [];
		const validOrders = data.pedidos.filter((p) => p.status === "ENTREGUE" && isPedidoConfirmedPaid(p));
		if (regras.length === 0) {
			const pct = Number(socio.participacaoPct) || 0;
			const appTotalCents = validOrders.reduce((acc, p) => acc + toCents(p.valorApp), 0);
			return Math.round(appTotalCents * pct / 100);
		}
		let sumCents = 0;
		for (const p of validOrders) {
			const orderCity = normText(getPedidoCidade(p, data.lojas.find((l) => l.id === p.lojaId)));
			const matchedRule = regras.find((r) => normText(r.cidade) && orderCity.includes(normText(r.cidade)));
			if (matchedRule) sumCents += Math.round(toCents(p.valorApp) * Number(matchedRule.pct || 0) / 100);
		}
		return sumCents;
	}, [data.pedidos, data.lojas]);
	const [colabForm, setColabForm] = (0, import_react.useState)({
		nome: "",
		endereco: "",
		email: "",
		cpf: "",
		dataNascimento: "",
		username: "",
		password: ""
	});
	const [colabPerms, setColabPerms] = (0, import_react.useState)(["Meu Painel", "Atendimentos"]);
	const [editPermsColab, setEditPermsColab] = (0, import_react.useState)(null);
	const [editPermsSelection, setEditPermsSelection] = (0, import_react.useState)([]);
	const pixConfig = (0, import_react.useMemo)(() => getPlatformPixConfig(data.configuracoes), [data.configuracoes]);
	const [pixChaveInput, setPixChaveInput] = (0, import_react.useState)(pixConfig.chavePix);
	const [pixRecebedorInput, setPixRecebedorInput] = (0, import_react.useState)(pixConfig.nomeRecebedor);
	const [taxaEntregadorPctInput, setTaxaEntregadorPctInput] = (0, import_react.useState)(String(admPlatformRules.taxaEntregadorAppPct).replace(".", ","));
	const [taxaLojaPctInput, setTaxaLojaPctInput] = (0, import_react.useState)(String(admPlatformRules.taxaLojaAppPct).replace(".", ","));
	(0, import_react.useEffect)(() => {
		setPixChaveInput(pixConfig.chavePix);
		setPixRecebedorInput(pixConfig.nomeRecebedor);
	}, [pixConfig.chavePix, pixConfig.nomeRecebedor]);
	(0, import_react.useEffect)(() => {
		setTaxaEntregadorPctInput(String(admPlatformRules.taxaEntregadorAppPct).replace(".", ","));
		setTaxaLojaPctInput(String(admPlatformRules.taxaLojaAppPct).replace(".", ","));
	}, [admPlatformRules.taxaEntregadorAppPct, admPlatformRules.taxaLojaAppPct]);
	const parsedTaxaEntregadorPreview = (0, import_react.useMemo)(() => {
		const n = Number(taxaEntregadorPctInput.replace(",", ".").trim());
		return Number.isFinite(n) && n >= 0 && n <= 100 ? Math.round(n * 100) / 100 : admPlatformRules.taxaEntregadorAppPct;
	}, [taxaEntregadorPctInput, admPlatformRules.taxaEntregadorAppPct]);
	const parsedTaxaLojaPreview = (0, import_react.useMemo)(() => {
		const n = Number(taxaLojaPctInput.replace(",", ".").trim());
		return Number.isFinite(n) && n >= 0 && n <= 100 ? Math.round(n * 100) / 100 : admPlatformRules.taxaLojaAppPct;
	}, [taxaLojaPctInput, admPlatformRules.taxaLojaAppPct]);
	(0, import_react.useMemo)(() => {
		let taxaLojaCents = 0;
		let taxaEntregaAppCents = 0;
		let saidaMoedasCuponsCents = 0;
		let prejuizosCents = 0;
		let totalPedidosValorCents = 0;
		let totalRepasseLojasCents = 0;
		let totalEntregasValorCents = 0;
		let totalRepasseEntregadoresCents = 0;
		for (const p of validPaidPedidosPanel) {
			const vApp = Math.max(0, toCents(p.valorApp));
			const tLoja = Math.max(0, toCents(p.taxaLoja));
			const tEntApp = Math.max(0, vApp - tLoja);
			const vLoja = Math.max(0, toCents(p.valorLoja));
			const tEntrega = Math.max(0, toCents(p.taxaEntrega));
			const vEntregador = Math.max(0, toCents(p.valorEntregador));
			const subtotalPedidoCents = Math.max(0, vLoja + tLoja);
			taxaLojaCents += tLoja;
			taxaEntregaAppCents += tEntApp;
			totalPedidosValorCents += subtotalPedidoCents;
			totalRepasseLojasCents += vLoja;
			totalEntregasValorCents += tEntrega;
			totalRepasseEntregadoresCents += vEntregador;
			saidaMoedasCuponsCents += toCents(p.creditoUsado) + toCents(p.descontoCupom);
		}
		for (const m of caixaMovsForPanel) if (m.tipo === "RESGATE_FIDELIDADE") prejuizosCents += Math.max(0, toCents(m.valor));
		const lucroLiquidoCents = taxaLojaCents + taxaEntregaAppCents - prejuizosCents;
		return {
			taxaLojaCents,
			taxaEntregaAppCents,
			saidaMoedasCuponsCents,
			prejuizosCents,
			lucroLiquidoCents,
			totalPedidosValorCents,
			totalRepasseLojasCents,
			totalEntregasValorCents,
			totalRepasseEntregadoresCents
		};
	}, [validPaidPedidosPanel, caixaMovsForPanel]);
	const [registroSearch, setRegistroSearch] = (0, import_react.useState)("");
	const filteredRegistros = (0, import_react.useMemo)(() => {
		const q = normText(registroSearch);
		if (!q) return data.registros;
		return data.registros.filter((r) => normText(r.admNome).includes(q) || normText(r.tipo).includes(q) || normText(r.descricao).includes(q));
	}, [data.registros, registroSearch]);
	const handleVerifyMasterPwdAndUnlock = async (e) => {
		e.preventDefault();
		if (!financeUnlockPassword) return;
		setActionBusy(true);
		try {
			await apiFetch("/api/adm/verify-password", {
				method: "POST",
				body: JSON.stringify({ password: financeUnlockPassword })
			});
			setFinanceUnlocked(true);
			setFinanceUnlockPassword("");
			onNotify("ok", "Financeiro desbloqueado.");
		} catch (err) {
			onNotify("err", err instanceof Error ? err.message : "Senha ADM incorreta.");
		} finally {
			setActionBusy(false);
		}
	};
	const handleSetInitialMasterPwd = async (e) => {
		e.preventDefault();
		const initialPwdErr = validateStrongPassword(newAdmMasterPassword);
		if (initialPwdErr) {
			onNotify("err", initialPwdErr);
			return;
		}
		if (newAdmMasterPassword !== confirmAdmMasterPassword) {
			onNotify("err", "A confirmação da senha não confere.");
			return;
		}
		if (await runAdmCall(() => apiFetch("/api/adm/set-master-password", {
			method: "POST",
			body: JSON.stringify({ newPassword: newAdmMasterPassword })
		}), "Senha master do ADM configurada!")) {
			setAdmPasswordConfigured(true);
			setFinanceUnlocked(true);
			setNewAdmMasterPassword("");
			setConfirmAdmMasterPassword("");
			loadAdmPasswordConfig();
		}
	};
	const handleGenerateTempPassword = async (entityType, id, label) => {
		const res = await runAdmCall(() => apiFetch("/api/adm/reset-temp-password", {
			method: "POST",
			body: JSON.stringify({
				entityType,
				id
			})
		}));
		if (res?.tempPassword) setTempPwdDialog({
			open: true,
			label,
			password: res.tempPassword
		});
	};
	const isWorking = busy || actionBusy;
	const overviewOnlineDriversCount = (0, import_react.useMemo)(() => data.entregadores.filter((e) => {
		const effective = getEffectiveDriverStatus(e, presenceNowMs);
		return effective === "ONLINE" || effective === "EM_ROTA";
	}).length, [data.entregadores, presenceNowMs]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-[calc(100vh-3rem)] bg-[#FFF8F3] text-slate-800 flex items-stretch",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				ref: sidebarRef,
				className: `shrink-0 bg-[#FF6A00] text-white border-r border-[#E55F00] flex flex-col sticky top-12 h-[calc(100vh-3rem)] transition-all duration-200 z-30 ${sidebarOpen ? "w-52 sm:w-56 shadow-lg" : "w-14"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-2 border-b border-white/20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSidebarOpen((prev) => !prev),
						"aria-expanded": sidebarOpen,
						"aria-label": sidebarOpen ? "Fechar Menu ADM" : "Abrir Menu ADM",
						title: sidebarOpen ? "Fechar Menu ADM" : "Abrir Menu ADM",
						className: "w-full h-10 px-2 rounded-lg bg-[#D95300] hover:bg-[#C24A00] text-white border border-white/30 text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "w-4 h-4 shrink-0" }), sidebarOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Menu ADM" })]
					})
				}), sidebarOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-3.5 py-2.5 border-b border-white/20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold text-white truncate",
						children: admNome
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-medium text-white/90 truncate",
						children: isSocio ? `Sócio · ${lockedCity || "Cidade travada"}` : customSession && !customSession.isAdmin ? "Colaborador" : "Administrador"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "flex-1 overflow-y-auto flex flex-col gap-1 p-2.5",
					"aria-label": "Menu Administrativo",
					children: allowedTabs.map((tab) => {
						const isActive = activeTab === tab;
						const isAtendimentos = tab === "Atendimentos";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								if (isAtendimentos) setAtendimentosResetTick((t) => t + 1);
								setActiveTab(tab);
								setSidebarOpen(false);
							},
							className: `w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-extrabold text-left transition-colors whitespace-nowrap cursor-pointer ${isActive ? isAtendimentos ? "bg-white text-[#FF6A00] shadow-sm ring-2 ring-white" : "bg-[#C24A00] text-white ring-1 ring-white/80 shadow-xs" : isAtendimentos ? "bg-white/20 text-white ring-1 ring-white/70 hover:bg-white hover:text-[#FF6A00]" : "text-white/95 hover:bg-white/15 hover:text-white"}`,
							children: [TAB_ICON_MAP[tab], /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate flex-1",
								children: tab
							})]
						}, tab);
					})
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex-1 min-w-0 p-4 sm:p-6 max-w-7xl mx-auto w-full space-y-5",
				children: [
					isSocio && lockedCity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FFF4EC] border border-[#FF6A00]/40 rounded-xl px-4 py-2.5 flex items-center gap-2.5 text-xs text-slate-900 shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["Acesso de Sócio travado na cidade: ", lockedCity.toUpperCase()] }),
							" ",
							"— Você só tem permissão para visualizar e movimentar dados desta cidade."
						] })]
					}),
					activeTab === "Meu Painel" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-lg font-extrabold text-slate-900",
								children: "Meu Painel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-600",
								children: "Visão geral de crescimento, pedidos e confirmações de cadastro."
							})] }),
							pendingOutroLojas.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-amber-900 text-xs font-extrabold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Lojas com categoria “Outro” aguardando aprovação (",
										pendingOutroLojas.length,
										")"
									] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: pendingOutroLojas.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-white border border-amber-200 rounded-lg px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-slate-900",
												children: l.nome
											}),
											" —",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-slate-600",
												children: [
													l.categoriaOutro || "Outro",
													" (",
													l.cidade || l.endereco,
													")"
												]
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isWorking,
												onClick: () => void runAdmCall(() => apiFetch(`/api/lojas/${l.id}/aprovar-outro`, {
													method: "POST",
													body: JSON.stringify({ approved: true })
												}), `Loja ${l.nome} aprovada!`),
												className: "h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white font-bold",
												children: "Aprovar"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isWorking,
												onClick: () => void runAdmCall(() => apiFetch(`/api/lojas/${l.id}/aprovar-outro`, {
													method: "POST",
													body: JSON.stringify({ approved: false })
												}), `Loja ${l.nome} mantida pausada.`),
												className: "h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold",
												children: "Recusar"
											})]
										})]
									}, l.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmPeakChart, {
										title: "Lojas novas",
										subtitle: "últimos 14 dias",
										totalLabel: String(data.lojas.length),
										data: lojasNewSeries,
										variant: "orange"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmPeakChart, {
										title: "Entregadores novos",
										subtitle: "últimos 14 dias",
										totalLabel: String(data.entregadores.length),
										data: driversNewSeries,
										variant: "orange"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmPeakChart, {
										title: "Pedidos",
										subtitle: ordersChartRange === "DIA" ? "por dia" : ordersChartRange === "SEMANA" ? "por semana" : "por mês",
										totalLabel: String(data.pedidos.length),
										data: ordersSeries,
										variant: "orange",
										headerRight: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "inline-flex rounded-lg border border-white/30 bg-[#D95300] p-0.5 text-[11px] font-bold",
											children: [
												{
													id: "DIA",
													label: "Dia"
												},
												{
													id: "SEMANA",
													label: "Semana"
												},
												{
													id: "MES",
													label: "Mês"
												}
											].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setOrdersChartRange(opt.id),
												className: `px-2 py-1 rounded-md transition-colors ${ordersChartRange === opt.id ? "bg-[#B34300] text-white ring-1 ring-white/75" : "text-white/90 hover:bg-white/10"}`,
												children: opt.label
											}, opt.id))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmPeakChart, {
										title: "Lucro do App",
										subtitle: "últimos 14 dias",
										totalLabel: formatBRL(totalProfitReais),
										data: profitSeries,
										valueFormatter: (v) => formatBRL(v),
										variant: "orange"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-gradient-to-br from-[#FF6A00] to-[#EA580C] border border-[#E55F00] text-white rounded-xl p-5 shadow-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-white/90",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold",
													children: "Total de Lojas"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "w-4 h-4 text-white" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-3xl font-extrabold font-mono-num tabular-nums text-white mt-2",
												children: data.lojas.length
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-white/85 mt-1",
												children: [data.lojas.filter((l) => l.ativa).length, " ativas no app"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-gradient-to-br from-[#FF6A00] to-[#EA580C] border border-[#E55F00] text-white rounded-xl p-5 shadow-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-white/90",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold",
													children: "Total de Entregadores"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Motorbike, { className: "w-4 h-4 text-white" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-3xl font-extrabold font-mono-num tabular-nums text-white mt-2",
												children: data.entregadores.length
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-white/85 mt-1",
												children: [overviewOnlineDriversCount, " online agora"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-gradient-to-br from-[#FF6A00] to-[#EA580C] border border-[#E55F00] text-white rounded-xl p-5 shadow-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-white/90",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold",
													children: "Total de Clientes"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-white" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-3xl font-extrabold font-mono-num tabular-nums text-white mt-2",
												children: data.clientes.length
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-white/85 mt-1",
												children: [data.clientes.filter((c) => !c.bloqueado).length, " ativos"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-gradient-to-br from-[#FF6A00] to-[#EA580C] border border-[#E55F00] text-white rounded-xl p-5 shadow-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-white/90",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold",
													children: "Total de Pedidos Hoje"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "w-4 h-4 text-white" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-3xl font-extrabold font-mono-num tabular-nums text-white mt-2",
												children: ordersTodayCount
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-white/85 mt-1",
												children: [data.pedidos.length, " pedidos acumulados"]
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-[#FFD6BA] rounded-xl overflow-hidden shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#FF6A00] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-4 h-4 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-sm font-extrabold text-white",
											children: "Confirmação de E-mail nos Cadastros"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-white/90",
											children: "Acompanhe quem já clicou no link de confirmação e quem ainda está pendente."
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex rounded-lg border border-white/30 bg-[#D95300] p-0.5 text-xs font-bold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setEmailVerifyTab("PENDENTES"),
											className: `px-3 py-1.5 rounded-md transition-colors ${emailVerifyTab === "PENDENTES" ? "bg-[#B34300] text-white ring-1 ring-white/75" : "text-white/90 hover:bg-white/10"}`,
											children: [
												"Não confirmaram (",
												pendingEmailCount,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setEmailVerifyTab("CONFIRMADOS"),
											className: `px-3 py-1.5 rounded-md transition-colors ${emailVerifyTab === "CONFIRMADOS" ? "bg-[#B34300] text-white ring-1 ring-white/75" : "text-white/90 hover:bg-white/10"}`,
											children: [
												"Já confirmaram (",
												confirmedEmailCount,
												")"
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "max-h-72 overflow-y-auto divide-y divide-orange-100",
									children: [emailVerificationEntries.filter((item) => emailVerifyTab === "PENDENTES" ? !item.verificado : item.verificado).slice(0, 60).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs hover:bg-[#FFF8F3]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "min-w-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 flex-wrap",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-num text-[11px] font-bold text-[#FF6A00]",
														children: [
															"[",
															item.portal,
															"]"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-slate-900",
														children: item.nome
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-slate-500",
														children: item.email
													})
												]
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-2 shrink-0",
											children: item.verificado ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 text-emerald-700 font-bold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), "Confirmado"]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isWorking,
												onClick: () => void runAdmCall(() => apiFetch("/api/auth/send-verification", {
													method: "POST",
													body: JSON.stringify({
														email: item.email,
														tipo: item.portal,
														targetId: item.id,
														nome: item.nome
													})
												}), `E-mail de confirmação reenviado para ${item.email}`),
												className: "h-8 px-2.5 rounded-lg bg-[#EA580C] hover:bg-[#D44D06] text-white font-bold",
												children: "Reenviar link"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isWorking,
												onClick: () => void runAdmCall(() => apiFetch("/api/adm/confirm-user-email", {
													method: "POST",
													body: JSON.stringify({
														portal: item.portal,
														targetId: item.id
													})
												}), `E-mail de ${item.nome} liberado pelo ADM!`),
												className: "h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white font-bold",
												children: "Confirmar agora"
											})] })
										})]
									}, `${item.portal}-${item.id}`)), emailVerificationEntries.filter((item) => emailVerifyTab === "PENDENTES" ? !item.verificado : item.verificado).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-6 text-center text-xs text-slate-500",
										children: "Nenhum cadastro nesta lista."
									})]
								})]
							})
						]
					}),
					activeTab === "Atendimentos" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmAtendimentosTab, {
						data,
						admNome,
						isMainAdmin,
						isWorking,
						lockedCity,
						presenceNowMs,
						admPlatformRules,
						apiFetch,
						runAdmCall,
						onRefresh,
						onNotify,
						onOpenAddLoja: () => setAddLojaOpen(true),
						onExportLojasBackup: () => void handleExportLojasBackup(),
						exportingBackup,
						onOpenLojaGear: (l) => {
							setLojaGearId(l.id);
							setLojaGearMode("MENU");
							setLojaFinanceUnlockedPwd(null);
							setLojaTaxInput(String(Number(l.comissaoPct || 5)));
							setLojaCidadeInput(l.cidade || "");
							setLojaEstadoInput(l.estado || "");
							setLojaSettleAmount("");
						},
						onOpenAddDriver: () => setAddDriverOpen(true),
						onOpenFinalizeOrder: () => setFinalizeOrderOpen(true),
						openDeliverableOrdersCount: openDeliverableOrders.length,
						onOpenDriverGear: (ent) => {
							setDriverGearId(ent.id);
							setDriverGearMode("MENU");
							setDriverFinanceUnlockedPwd(null);
							setDriverSettleAmount("");
						},
						onDecideVehicleChange: handleDecideVehicleChange,
						vehicleReqBusyId,
						onOpenClientCoupon: (cli) => {
							setClientCouponTarget(cli);
							setClientCouponForm({
								codigo: `VIP${cli.id}${Math.floor(10 + Math.random() * 89)}`,
								tipo: "PERCENTUAL",
								valor: "15",
								minSubtotal: "0",
								validadeAte: ""
							});
						},
						onOpenDeleteClient: (cli) => {
							setDeleteEntityTarget({
								tipo: "CLIENTE",
								id: cli.id,
								nome: cli.nome,
								docLabel: cli.cpf ? `CPF: ${cli.cpf}` : cli.email || "Sem CPF"
							});
							setDeleteEntityPwd("");
							setDeleteEntityError(null);
						},
						onOpenDeleteLoja: (loja) => {
							setDeleteEntityTarget({
								tipo: "LOJA",
								id: loja.id,
								nome: loja.nome,
								docLabel: loja.documento ? `CPF/CNPJ: ${loja.documento}` : loja.email || "Sem documento"
							});
							setDeleteEntityPwd("");
							setDeleteEntityError(null);
						},
						onOpenDeleteDriver: (ent) => {
							setDeleteEntityTarget({
								tipo: "ENTREGADOR",
								id: ent.id,
								nome: ent.nome,
								docLabel: ent.cpf ? `CPF: ${ent.cpf}` : ent.email || "Sem CPF"
							});
							setDeleteEntityPwd("");
							setDeleteEntityError(null);
						},
						onOpenClientGear: (cli) => {
							setClientGearId(cli.id);
							setClientGearMode("MENU");
						},
						resetDetailSignal: atendimentosResetTick
					}),
					activeTab === "Cupom e Avisos" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-lg font-extrabold text-slate-900",
								children: "Cupom e Avisos"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Crie cupons segmentados e dispare avisos nos sininhos dos apps."
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: async (e) => {
										e.preventDefault();
										if (!couponCodigo.trim()) {
											onNotify("err", "Informe o código do cupom.");
											return;
										}
										if (couponScopeMode === "SELECTED" && couponSelectedLojaIds.length === 0) {
											onNotify("err", "Selecione pelo menos uma loja.");
											return;
										}
										if (couponScopeMode === "CITY" && !couponCidade.trim()) {
											onNotify("err", "Informe a cidade do cupom.");
											return;
										}
										if (await runAdmCall(() => apiFetch("/api/cupons", {
											method: "POST",
											body: JSON.stringify({
												codigo: couponCodigo.trim().toUpperCase(),
												tipo: couponTipo,
												valor: couponTipo === "FRETE_GRATIS" ? 0 : Number(couponValor) || 0,
												minSubtotal: Number(couponMinSubtotal) || 0,
												maxUsos: couponMaxUsos ? Number(couponMaxUsos) : null,
												validadeAte: couponValidade || null,
												lojaScope: couponScopeMode,
												lojasIds: couponScopeMode === "SELECTED" ? couponSelectedLojaIds : void 0,
												cidade: couponScopeMode === "CITY" ? couponCidade.trim() : void 0
											})
										}), `Cupom ${couponCodigo.trim().toUpperCase()} criado com sucesso!`)) {
											setCouponCodigo("");
											setCouponSelectedLojaIds([]);
											setCouponCidade("");
										}
									},
									className: "bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3.5 shadow-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 border-b border-slate-100 pb-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "w-4 h-4 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-sm font-extrabold text-slate-900",
												children: "Gerar Cupom"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: "Alcance do Cupom *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-3 gap-2",
											children: [
												{
													id: "ALL",
													label: "Todas as lojas"
												},
												{
													id: "SELECTED",
													label: "Só lojas selecionadas"
												},
												{
													id: "CITY",
													label: "Só uma cidade"
												}
											].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													if (lockedCity && opt.id === "ALL") {
														onNotify("err", `Você só tem permissão para ${lockedCity}`);
														return;
													}
													setCouponScopeMode(opt.id);
												},
												className: `h-9 px-2 rounded-lg text-[11px] font-bold transition-colors ${couponScopeMode === opt.id ? "bg-[#C24A00] text-white ring-2 ring-[#FF6A00]" : "bg-[#FF6A00]/85 hover:bg-[#FF6A00] text-white"}`,
												children: opt.label
											}, opt.id))
										})] }),
										couponScopeMode === "SELECTED" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border border-slate-200 rounded-lg p-2.5 max-h-36 overflow-y-auto space-y-1.5 bg-slate-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-bold text-slate-600",
												children: [
													"Escolha as lojas (",
													couponSelectedLojaIds.length,
													" selecionadas):"
												]
											}), data.lojas.map((l) => {
												const checked = couponSelectedLojaIds.includes(l.id);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "flex items-center gap-2 text-xs text-slate-800 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "checkbox",
														checked,
														onChange: (e) => {
															setCouponSelectedLojaIds((prev) => e.target.checked ? [...prev, l.id] : prev.filter((id) => id !== l.id));
														},
														className: "accent-[#FF6A00]"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														l.nome,
														" ",
														l.cidade ? `(${l.cidade})` : ""
													] })]
												}, l.id);
											})]
										}),
										couponScopeMode === "CITY" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: ["Cidade * ", lockedCity ? `(Travada: ${lockedCity})` : ""]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											list: "btmfood-known-cities",
											readOnly: Boolean(lockedCity),
											value: couponCidade,
											onChange: (e) => {
												if (lockedCity) {
													onNotify("err", `Você só tem permissão para ${lockedCity}`);
													return;
												}
												setCouponCidade(e.target.value);
											},
											placeholder: "Ex: Alegre, Guaçuí...",
											className: `w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00] ${lockedCity ? "bg-slate-100 text-slate-700 cursor-not-allowed" : ""}`
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-bold text-slate-700 mb-1",
													children: "Código do Cupom *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													required: true,
													value: couponCodigo,
													onChange: (e) => setCouponCodigo(e.target.value.toUpperCase()),
													placeholder: "Ex: BTMFOOD10",
													className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num uppercase focus:outline-none focus:border-[#FF6A00]"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-bold text-slate-700 mb-1",
													children: "Tipo de Cupom *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													value: couponTipo,
													onChange: (e) => setCouponTipo(e.target.value),
													className: "w-full h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:border-[#FF6A00]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "PERCENTUAL",
														children: "Porcentagem %"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "FRETE_GRATIS",
														children: "Frete Grátis"
													})]
												})] }),
												couponTipo === "PERCENTUAL" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-bold text-slate-700 mb-1",
													children: "Porcentagem de Desconto (%) *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: "1",
													max: "100",
													step: "1",
													required: true,
													value: couponValor,
													onChange: (e) => setCouponValor(e.target.value),
													className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-bold text-slate-700 mb-1",
													children: "Pedido Mínimo (R$)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: "0",
													step: "0.01",
													value: couponMinSubtotal,
													onChange: (e) => setCouponMinSubtotal(e.target.value),
													className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-bold text-slate-700 mb-1",
													children: "Limite de Usos"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: "1",
													value: couponMaxUsos,
													onChange: (e) => setCouponMaxUsos(e.target.value),
													className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-bold text-slate-700 mb-1",
													children: "Validade até"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "date",
													value: couponValidade,
													onChange: (e) => setCouponValidade(e.target.value),
													className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
												})] })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: isWorking,
											className: "w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-50",
											children: "Criar Cupom"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: async (e) => {
										e.preventDefault();
										const selectedPortals = [
											"LOJA",
											"ENTREGADOR",
											"CLIENTE"
										].filter((k) => bellPortals[k]);
										if (selectedPortals.length === 0) {
											onNotify("err", "Marque pelo menos um app (Loja, Entregador ou Cliente).");
											return;
										}
										if (bellCityScope === "SPECIFIC" && !bellCityName.trim()) {
											onNotify("err", "Informe a cidade para o aviso.");
											return;
										}
										if (await runAdmCall(() => apiFetch("/api/notificacoes", {
											method: "POST",
											body: JSON.stringify({
												portals: selectedPortals,
												cidade: bellCityScope === "SPECIFIC" ? bellCityName.trim() : "",
												durationDays: Number(bellDurationDays),
												titulo: bellTitulo.trim(),
												mensagem: bellMensagem.trim()
											})
										}), "Notificação disparada nos sininhos selecionados!")) {
											setBellTitulo("");
											setBellMensagem("");
										}
									},
									className: "bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3.5 shadow-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 border-b border-slate-100 pb-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-sm font-extrabold text-slate-900",
												children: "Disparar Notificação nos Sininho dos Apps"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1.5",
											children: "Onde vai aparecer *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-3",
											children: [
												{
													id: "LOJA",
													label: "App da Loja"
												},
												{
													id: "ENTREGADOR",
													label: "App do Entregador"
												},
												{
													id: "CLIENTE",
													label: "App do Cliente"
												}
											].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: bellPortals[opt.id],
													onChange: (e) => setBellPortals((prev) => ({
														...prev,
														[opt.id]: e.target.checked
													})),
													className: "accent-[#FF6A00]"
												}), opt.label]
											}, opt.id))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: "Cidades"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: bellCityScope,
												onChange: (e) => {
													const next = e.target.value;
													if (lockedCity && next === "ALL") {
														onNotify("err", `Você só tem permissão para ${lockedCity}`);
														return;
													}
													setBellCityScope(next);
												},
												className: "w-full h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:border-[#FF6A00]",
												children: [!lockedCity && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "ALL",
													children: "Todas as cidades"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "SPECIFIC",
													children: "Só uma cidade"
												})]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: "Tempo que vai ficar no ar"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: bellDurationDays,
												onChange: (e) => setBellDurationDays(e.target.value),
												className: "w-full h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:border-[#FF6A00]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "1",
														children: "1 dia"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "3",
														children: "3 dias"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "7",
														children: "7 dias"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "30",
														children: "30 dias"
													})
												]
											})] })]
										}),
										bellCityScope === "SPECIFIC" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: ["Qual cidade? * ", lockedCity ? `(Travada: ${lockedCity})` : ""]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											list: "btmfood-known-cities",
											readOnly: Boolean(lockedCity),
											value: bellCityName,
											onChange: (e) => {
												if (lockedCity) {
													onNotify("err", `Você só tem permissão para ${lockedCity}`);
													return;
												}
												setBellCityName(e.target.value);
											},
											placeholder: "Nome da cidade...",
											className: `w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00] ${lockedCity ? "bg-slate-100 text-slate-700 cursor-not-allowed" : ""}`
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: "Título do Aviso *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											value: bellTitulo,
											onChange: (e) => setBellTitulo(e.target.value),
											placeholder: "Ex: Promoção de Fim de Semana!",
											className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: "Mensagem *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 3,
											required: true,
											value: bellMensagem,
											onChange: (e) => setBellMensagem(e.target.value),
											placeholder: "Digite o aviso que aparecerá no sininho...",
											className: "w-full p-2.5 rounded-lg border border-slate-200 text-xs resize-none focus:outline-none focus:border-[#FF6A00]"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: isWorking,
											className: "w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-50",
											children: "Disparar Aviso nos Sininho"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
								id: "btmfood-known-cities",
								children: knownCities.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: c }, c))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-[#FFD6BA] rounded-xl overflow-hidden shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "px-4 py-3 bg-[#FF6A00] text-white flex items-center justify-between",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-xs font-extrabold uppercase text-white",
										children: [
											"Cupons Cadastrados (",
											data.cupons.filter((c) => !c.especial).length,
											")"
										]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-slate-100",
									children: data.cupons.filter((c) => !c.especial).map((cp) => {
										const targetLoja = cp.lojaId ? data.lojas.find((l) => l.id === cp.lojaId)?.nome : null;
										const multiNames = Array.isArray(cp.lojasIds) && cp.lojasIds.length > 0 ? `${cp.lojasIds.length} lojas selecionadas` : null;
										const targetCliente = cp.clienteId ? data.clientes.find((c) => c.id === cp.clienteId)?.nome : null;
										const scopeTxt = targetCliente ? `Cliente: ${targetCliente}` : cp.cidade ? `Cidade: ${cp.cidade}` : multiNames ? multiNames : targetLoja ? `Loja: ${targetLoja}` : "Todas as lojas";
										const descTxt = cp.tipo === "FRETE_GRATIS" ? "Frete Grátis" : cp.tipo === "PERCENTUAL" ? `${Number(cp.valor)}% OFF` : `${formatBRL(cp.valor)} OFF`;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs hover:bg-slate-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-mono-num font-extrabold text-sm text-[#FF6A00]",
															children: cp.codigo
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-bold text-slate-800",
															children: descTxt
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-slate-500",
															children: ["· ", scopeTxt]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `font-bold ${cp.ativo ? "text-emerald-700" : "text-red-600"}`,
															children: cp.ativo ? "• Ativo" : "• Pausado"
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] text-slate-500 font-mono-num",
													children: [
														"Mín: ",
														formatBRL(cp.minSubtotal),
														" · Usos: ",
														cp.usos,
														cp.maxUsos ? `/${cp.maxUsos}` : "",
														cp.validadeAte ? ` · Validade: ${new Date(cp.validadeAte).toLocaleDateString("pt-BR")}` : ""
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: isWorking,
													onClick: () => void runAdmCall(() => apiFetch(`/api/cupons/${cp.id}`, {
														method: "PATCH",
														body: JSON.stringify({ ativo: !cp.ativo })
													}), cp.ativo ? "Cupom pausado." : "Cupom reativado."),
													className: "h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] font-bold text-white",
													children: cp.ativo ? "Pausar" : "Ativar"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: isWorking,
													onClick: () => void runAdmCall(() => apiFetch(`/api/cupons/${cp.id}`, { method: "DELETE" }), `Cupom ${cp.codigo} removido.`),
													className: "h-8 px-2.5 rounded-lg bg-red-600 hover:bg-red-700 font-bold text-white",
													children: "Excluir"
												})]
											})]
										}, cp.id);
									})
								})]
							}),
							isMainAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4 shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-9 h-9 rounded-xl bg-[#FFF4EC] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-sm font-extrabold text-slate-900",
												children: "Educação no Trânsito — App Entregador"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-slate-500",
												children: "Mensagens educativas que passam na parte inferior da tela dos entregadores."
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "switch",
										"aria-checked": transitoAtivoInput,
										disabled: isWorking,
										onClick: async () => {
											const next = !transitoAtivoInput;
											setTransitoAtivoInput(next);
											if (!await runAdmCall(() => apiFetch("/api/configuracoes", {
												method: "POST",
												body: JSON.stringify({ items: [{
													chave: "transito_mensagens_ativo",
													valor: next ? "true" : "false"
												}] })
											}), next ? "Mensagens de educação no trânsito LIGADAS no App Entregador." : "Mensagens de educação no trânsito DESLIGADAS no App Entregador.")) setTransitoAtivoInput(!next);
										},
										className: `inline-flex items-center gap-2 rounded-full pl-1.5 pr-3 h-9 border transition-colors cursor-pointer disabled:opacity-50 shrink-0 ${transitoAtivoInput ? "bg-emerald-50 border-emerald-300 text-emerald-800" : "bg-slate-100 border-slate-300 text-slate-600"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${transitoAtivoInput ? "bg-emerald-500" : "bg-slate-400"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-3.5 w-3.5 rounded-full bg-white shadow-xs transition-transform ${transitoAtivoInput ? "translate-x-4.5" : "translate-x-1"}` })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-extrabold uppercase tracking-wide",
											children: transitoAtivoInput ? "Ligado" : "Desligado"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: async (e) => {
										e.preventDefault();
										const cleanedLines = transitoMensagensInput.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
										if (cleanedLines.length === 0) {
											onNotify("err", "Escreva pelo menos 1 mensagem de educação no trânsito (ou clique em Restaurar padrão).");
											return;
										}
										const payloadValue = cleanedLines.join("\n");
										if (await runAdmCall(() => apiFetch("/api/configuracoes", {
											method: "POST",
											body: JSON.stringify({ items: [{
												chave: "transito_mensagens_ativo",
												valor: transitoAtivoInput ? "true" : "false"
											}, {
												chave: "transito_mensagens_lista",
												valor: payloadValue
											}] })
										}), "Mensagens de educação no trânsito atualizadas no App Entregador!")) {
											transitoMensagensDirtyRef.current = false;
											setTransitoMensagensInput(payloadValue);
										}
									},
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 mb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700",
											children: "Mensagens passando para motoqueiros (1 mensagem por linha)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-bold text-[#FF6A00] font-mono-num",
											children: [
												transitoMensagensInput.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).length,
												" ",
												"mensagens"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 6,
										value: transitoMensagensInput,
										onChange: (e) => {
											transitoMensagensDirtyRef.current = true;
											setTransitoMensagensInput(e.target.value);
										},
										placeholder: "Escreva uma mensagem educativa por linha...",
										className: "w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF6A00] focus:bg-white resize-y"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: isWorking,
											onClick: () => {
												transitoMensagensDirtyRef.current = true;
												setTransitoMensagensInput(DEFAULT_TRANSITO_MENSAGENS.join("\n"));
											},
											className: "h-9 px-3.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50",
											children: "Restaurar padrão"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: isWorking,
											className: "h-9 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-50",
											children: "Salvar mensagens"
										})]
									})]
								})]
							})
						]
					}),
					activeTab === "Cupom Especial" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmSpecialCouponsTab, {
						data,
						isWorking,
						isSocio,
						lockedCity,
						apiFetch,
						runAdmCall,
						onNotify
					}),
					activeTab === "Carrossel Publicidade" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmCarouselAdsTab, {
						data,
						isWorking,
						apiFetch,
						runAdmCall,
						onNotify
					}),
					activeTab === "Cartões Presente BTM" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "text-lg font-extrabold text-slate-900 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-5 h-5 text-[#FF6A00]" }), "Cartões Presente BTM"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Gere códigos exclusivos de 9 dígitos para vender ou presentear saldo no BTMFood. Cada código só pode ser usado uma única vez."
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-white rounded-2xl border border-slate-200 p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-bold text-slate-500 uppercase",
											children: "Total gerados"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-extrabold text-slate-900 font-mono-num mt-1",
											children: giftCardsList.length
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-white rounded-2xl border border-emerald-200 p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-bold text-emerald-700 uppercase",
											children: "Disponíveis"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-extrabold text-emerald-700 font-mono-num mt-1",
											children: giftCardsList.filter((c) => !c.usado && c.ativo).length
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-white rounded-2xl border border-orange-200 p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-bold text-[#FF6A00] uppercase",
											children: "Já usados"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-extrabold text-[#FF6A00] font-mono-num mt-1",
											children: giftCardsList.filter((c) => c.usado).length
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-white rounded-2xl border border-slate-200 p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-bold text-slate-500 uppercase",
											children: "Valor resgatado"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-extrabold text-slate-900 font-mono-num mt-1",
											children: formatBRL(giftCardsList.filter((c) => c.usado).reduce((acc, c) => acc + Number(c.valor || 0), 0))
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-2xl border-2 border-[#FFD6BA] p-4 sm:p-5 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-sm font-extrabold text-slate-900",
											children: "Gerar novos códigos de Cartão Presente (9 dígitos)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-[#FF6A00] bg-[#FFF0E6] px-2.5 py-1 rounded-lg",
											children: "Formato: BTM9A2K7X"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 md:grid-cols-3 gap-4 items-end",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-extrabold text-slate-700",
													children: "1. Escolha o valor:"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "grid grid-cols-3 gap-2",
													children: [
														20,
														50,
														100
													].map((val) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setGiftGenValor(val),
														className: `h-11 rounded-xl border text-xs font-extrabold transition-colors ${giftGenValor === val ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA] hover:bg-[#FFE3CE]"}`,
														children: ["R$ ", val]
													}, val))
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-extrabold text-slate-700",
													children: "2. Quantidade de códigos:"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "grid grid-cols-3 gap-2",
													children: [
														1,
														5,
														10
													].map((qty) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setGiftGenQty(qty),
														className: `h-11 rounded-xl border text-xs font-extrabold transition-colors ${giftGenQty === qty ? "bg-slate-900 text-white border-slate-900" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"}`,
														children: [
															qty,
															" ",
															qty === 1 ? "código" : "códigos"
														]
													}, qty))
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: giftGenBusy || isWorking,
												onClick: () => void handleGenerateGiftCards(),
												className: "h-11 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 shrink-0" }), giftGenBusy ? "Gerando..." : "+ Gerar novo código"]
											})
										]
									}),
									lastGeneratedGifts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 space-y-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-extrabold text-emerald-800",
												children: [
													"Códigos recém-gerados (",
													lastGeneratedGifts.length,
													"):"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setLastGeneratedGifts([]),
												className: "text-[11px] font-bold text-emerald-700 hover:underline",
												children: "Limpar destaque"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2",
											children: lastGeneratedGifts.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-white rounded-xl border border-emerald-200 p-3 flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-mono-num font-extrabold tracking-widest text-slate-900",
													children: card.codigo
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-bold text-emerald-700",
													children: formatBRL(card.valor)
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															title: "Copiar código",
															onClick: () => {
																navigator.clipboard?.writeText(card.codigo);
																setCopiedGiftId(card.id);
																window.setTimeout(() => setCopiedGiftId(null), 2e3);
															},
															className: "h-8 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold inline-flex items-center gap-1",
															children: copiedGiftId === card.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => {
																navigator.clipboard?.writeText(buildGiftShareText(card));
																onNotify("ok", "Mensagem do Cartão Presente copiada!");
															},
															title: "Copiar mensagem do cartão",
															className: "h-8 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold inline-flex items-center gap-1",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5" })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															title: "Imprimir cartão",
															onClick: () => setPrintingGiftCard(card),
															className: "h-8 px-2 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-bold inline-flex items-center gap-1",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3.5 h-3.5" })
														})
													]
												})]
											}, card.id))
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-2xl border border-slate-200 p-4 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "text-sm font-extrabold text-slate-900",
										children: [
											"Lista de Cartões Presente (",
											filteredGiftCards.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1.5",
										children: [
											{
												id: "TODOS",
												label: "Todos"
											},
											{
												id: "DISPONIVEIS",
												label: "Disponíveis"
											},
											{
												id: "USADOS",
												label: "Usados"
											},
											{
												id: "DESATIVADOS",
												label: "Desativados"
											}
										].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setGiftFilterStatus(f.id),
											className: `h-8 px-3 rounded-lg text-xs font-extrabold transition-colors ${giftFilterStatus === f.id ? "bg-[#FF6A00] text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`,
											children: f.label
										}, f.id))
									})]
								}), filteredGiftCards.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "py-8 text-center text-xs text-slate-500",
									children: "Nenhum Cartão Presente BTM encontrado neste filtro. Clique em “+ Gerar novo código” acima para criar."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-left border-collapse min-w-[720px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-b border-slate-200 text-[11px] uppercase text-slate-500 font-extrabold",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2.5 px-3",
													children: "Código"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2.5 px-3",
													children: "Valor"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2.5 px-3",
													children: "Usado?"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2.5 px-3",
													children: "Quem usou"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2.5 px-3",
													children: "Data que usou"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2.5 px-3 text-right",
													children: "Ações"
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
											className: "divide-y divide-slate-100 text-xs",
											children: filteredGiftCards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "hover:bg-slate-50/70",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-3",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-mono-num font-extrabold text-sm tracking-wider text-slate-900",
															children: card.codigo
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-3 font-mono-num font-extrabold text-emerald-700",
														children: formatBRL(card.valor)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-3",
														children: card.usado ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "inline-flex items-center px-2 py-0.5 rounded-md bg-orange-100 text-[#FF6A00] font-extrabold text-[11px]",
															children: "Sim (Usado)"
														}) : card.ativo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 font-extrabold text-[11px]",
															children: "Não (Disponível)"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "inline-flex items-center px-2 py-0.5 rounded-md bg-red-100 text-red-700 font-extrabold text-[11px]",
															children: "Desativado"
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-3 font-bold text-slate-700",
														children: card.usadoPorNome || "—"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-3 text-slate-600 font-mono-num",
														children: card.usadoEm ? formatDateTime(card.usadoEm) : "—"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-3",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-end gap-1.5 flex-wrap",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	onClick: () => {
																		navigator.clipboard?.writeText(card.codigo);
																		setCopiedGiftId(card.id);
																		window.setTimeout(() => setCopiedGiftId(null), 2e3);
																	},
																	className: "h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold inline-flex items-center gap-1",
																	children: [copiedGiftId === card.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), copiedGiftId === card.id ? "Copiado" : "Copiar"]
																}),
																!card.usado && card.ativo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	onClick: () => {
																		navigator.clipboard?.writeText(buildGiftShareText(card));
																		onNotify("ok", "Mensagem do Cartão Presente copiada!");
																	},
																	className: "h-8 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5" }), "Mensagem"]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	onClick: () => setPrintingGiftCard(card),
																	className: "h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white font-bold inline-flex items-center gap-1",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3.5 h-3.5" }), "Imprimir"]
																})] }),
																!card.usado && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	disabled: giftGenBusy,
																	onClick: () => void handleToggleGiftCard(card),
																	className: `h-8 px-2.5 rounded-lg font-bold text-white disabled:opacity-50 ${card.ativo ? "bg-red-600 hover:bg-red-700" : "bg-slate-700 hover:bg-slate-800"}`,
																	children: card.ativo ? "Desativar" : "Reativar"
																})
															]
														})
													})
												]
											}, card.id))
										})]
									})
								})]
							}),
							printingGiftCard && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white rounded-3xl border-2 border-[#FF6A00] w-full max-w-md shadow-2xl overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between print:hidden",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-5 h-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-extrabold",
												children: "Cartão Presente BTMFood — Impressão"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setPrintingGiftCard(null),
											className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-6 text-center space-y-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl border-2 border-dashed border-[#FF6A00] bg-[#FFF8F2] p-5 space-y-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-extrabold uppercase tracking-widest text-[#FF6A00]",
													children: "Cartão Presente Oficial BTMFood"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-3xl font-extrabold text-slate-900 font-mono-num",
													children: formatBRL(printingGiftCard.valor)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "bg-white border-2 border-[#FF6A00] rounded-xl py-3 px-4",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[10px] font-bold uppercase text-slate-500",
														children: "Código de resgate (9 dígitos)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-2xl font-mono-num font-extrabold tracking-[0.25em] text-slate-900 mt-1",
														children: printingGiftCard.codigo
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-slate-600 leading-relaxed",
													children: [
														"Abra o app ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "BTMFood" }),
														", toque em",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Adicionar Saldo" }),
														", digite o código acima em",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Tem um cartão presente?" }),
														" e clique em",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Resgatar Código" }),
														"."
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 print:hidden",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => window.print(),
												className: "flex-1 h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4" }), "Imprimir agora"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setPrintingGiftCard(null),
												className: "h-11 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold",
												children: "Fechar"
											})]
										})]
									})]
								})
							})
						]
					}),
					activeTab === "Sócios" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-lg font-extrabold text-slate-900",
								children: "Sócios"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Cadastre sócios com cidade travada obrigatória, senha de acesso e permissões por aba."
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: async (e) => {
									e.preventDefault();
									const cleanedCities = socioCidades.map((c) => ({
										cidade: c.cidade.trim(),
										pct: Number(c.pct) || 0
									})).filter((c) => c.cidade.length > 0 && c.pct > 0);
									const travada = socioForm.cidadeTravada.trim() || cleanedCities[0]?.cidade || "";
									if (!travada) {
										onNotify("err", "Informe a cidade travada do sócio.");
										return;
									}
									if (socioPerms.length === 0) {
										onNotify("err", "Selecione pelo menos uma aba de permissão para o sócio.");
										return;
									}
									const finalCidades = cleanedCities.length > 0 ? cleanedCities : [{
										cidade: travada,
										pct: Number(socioForm.participacaoPct) || 10
									}];
									const birthCheck = validateAdultBirthDate(socioForm.dataNascimento);
									if (!birthCheck.ok) {
										onNotify("err", birthCheck.error);
										return;
									}
									const socioPwdErr = validateStrongPassword(socioForm.password.trim(), {
										cpf: socioForm.cpfCnpj,
										dataNascimento: birthCheck.isoDate
									});
									if (socioPwdErr) {
										onNotify("err", socioPwdErr);
										return;
									}
									if (await runAdmCall(() => apiFetch("/api/socios", {
										method: "POST",
										body: JSON.stringify({
											nome: socioForm.nome.trim(),
											cpfCnpj: maskCpf(socioForm.cpfCnpj),
											email: socioForm.email.trim(),
											dataNascimento: birthCheck.isoDate,
											participacaoPct: Number(socioForm.participacaoPct) || 0,
											cidadeTravada: travada,
											permissoes: socioPerms,
											password: socioForm.password.trim(),
											cidadesRegras: finalCidades
										})
									}), `Sócio cadastrado e travado na cidade ${travada}!`)) {
										setSocioForm({
											nome: "",
											cpfCnpj: "",
											email: "",
											dataNascimento: "",
											participacaoPct: "10",
											cidadeTravada: "",
											password: ""
										});
										setSocioPerms(["Meu Painel", "Atendimentos"]);
										setSocioCidades([{
											cidade: "",
											pct: 10
										}]);
									}
								},
								className: "bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-extrabold text-slate-900",
										children: "Cadastrar Novo Sócio (Trava por Cidade)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: "Nome Completo *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												required: true,
												value: socioForm.nome,
												onChange: (e) => setSocioForm((f) => ({
													...f,
													nome: e.target.value
												})),
												className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: "CPF *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												required: true,
												value: socioForm.cpfCnpj,
												onChange: (e) => setSocioForm((f) => ({
													...f,
													cpfCnpj: maskCpfOrCnpj(e.target.value)
												})),
												placeholder: "000.000.000-00",
												className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: "E-mail *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "email",
												required: true,
												value: socioForm.email,
												onChange: (e) => setSocioForm((f) => ({
													...f,
													email: e.target.value
												})),
												className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: "Cidade travada * (só verá essa cidade)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												required: true,
												list: "btmfood-known-cities",
												value: socioForm.cidadeTravada,
												onChange: (e) => setSocioForm((f) => ({
													...f,
													cidadeTravada: e.target.value
												})),
												placeholder: "Ex: Iúna, Irupi...",
												className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: "Senha de acesso (mín. 8 caracteres, letras e números) *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
												required: true,
												minLength: 8,
												value: socioForm.password,
												onChange: (e) => setSocioForm((f) => ({
													...f,
													password: e.target.value
												})),
												placeholder: "Mín. 8 caracteres, letras e números",
												className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: "Porcentagem de Lucro (%) *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: "0",
												max: "100",
												step: "0.5",
												required: true,
												value: socioForm.participacaoPct,
												onChange: (e) => setSocioForm((f) => ({
													...f,
													participacaoPct: e.target.value
												})),
												className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "sm:col-span-2 lg:col-span-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BirthDateAgeFields, {
													compact: true,
													value: socioForm.dataNascimento,
													onChange: (val) => setSocioForm((f) => ({
														...f,
														dataNascimento: val
													})),
													labelClassName: "block text-[11px] font-bold text-slate-700 mb-1",
													inputClassName: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
												})
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1.5",
										children: "Abas liberadas para o sócio *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2",
										children: SOCIO_PERMISSION_TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2 px-2.5 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: socioPerms.includes(tab),
												onChange: (e) => {
													setSocioPerms((prev) => e.target.checked ? [...prev, tab] : prev.filter((item) => item !== tab));
												},
												className: "accent-[#FF6A00]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: tab
											})]
										}, tab))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2 border-t border-slate-100 pt-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-slate-700",
												children: "Regras de comissão por cidade (opcional)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setSocioCidades((prev) => [...prev, {
													cidade: "",
													pct: 10
												}]),
												className: "h-7 px-2.5 rounded-md bg-[#FF6A00] hover:bg-[#E55F00] text-xs font-bold text-white inline-flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), "Adicionar Cidade"]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-2",
											children: socioCidades.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														list: "btmfood-known-cities",
														value: row.cidade,
														onChange: (e) => {
															const val = e.target.value;
															setSocioCidades((prev) => prev.map((item, i) => i === idx ? {
																...item,
																cidade: val
															} : item));
														},
														placeholder: "Nome da cidade (ex: Iúna)",
														className: "flex-1 h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "w-28 relative",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "number",
															min: "0",
															max: "100",
															step: "0.5",
															value: row.pct,
															onChange: (e) => {
																const val = Number(e.target.value) || 0;
																setSocioCidades((prev) => prev.map((item, i) => i === idx ? {
																	...item,
																	pct: val
																} : item));
															},
															className: "w-full h-9 px-2.5 pr-6 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-slate-400",
															children: "%"
														})]
													}),
													socioCidades.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setSocioCidades((prev) => prev.filter((_, i) => i !== idx)),
														className: "w-9 h-9 rounded-lg border border-slate-200 text-red-600 hover:bg-red-50 flex items-center justify-center",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
													})
												]
											}, idx))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: isWorking,
										className: "h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold",
										children: "Cadastrar Sócio"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs divide-y divide-slate-100",
								children: data.socios.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-8 text-center text-xs text-slate-500",
									children: "Nenhum sócio cadastrado ainda."
								}) : data.socios.map((s) => {
									const earnedCents = computeSocioEarnedCents(s);
									const paidCents = toCents(s.totalPago);
									const dueCents = Math.max(0, earnedCents - paidCents + toCents(s.saldoReceber));
									const regras = Array.isArray(s.cidadesRegras) ? s.cidadesRegras : [];
									const lockedDisplay = s.cidadeTravada || regras[0]?.cidade || "Não definida";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-sm font-extrabold text-slate-900",
															children: s.nome
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#FFF4EC] border border-[#FFD6BA] text-[11px] font-extrabold text-[#C24A00] uppercase",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-2 h-2 rounded-full ${getCityDotClass(lockedDisplay)}` }),
																"Cidade travada: ",
																lockedDisplay
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-xs font-mono-num font-bold text-[#FF6A00]",
															children: [Number(s.participacaoPct), "% geral"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `text-[11px] font-bold ${s.ativo ? "text-emerald-700" : "text-red-600"}`,
															children: s.ativo ? "• Acesso ativo" : "• Permissão suspensa"
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs text-slate-600 font-mono-num flex flex-wrap gap-x-3",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["CPF: ", s.cpfCnpj || "-"] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.email || "-" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															"Calculado:",
															" ",
															(earnedCents / 100).toLocaleString("pt-BR", {
																style: "currency",
																currency: "BRL"
															})
														] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Pago: ", formatBRL(s.totalPago)] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-bold text-emerald-700",
															children: [
																"A receber:",
																" ",
																(dueCents / 100).toLocaleString("pt-BR", {
																	style: "currency",
																	currency: "BRL"
																})
															]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] text-slate-500",
													children: [
														"Abas: ",
														(s.permissoes ?? []).join(", ") || "Nenhuma",
														regras.length > 0 && ` · Regras: ${regras.map((r) => `${r.cidade} (${r.pct}%)`).join(", ")}`
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2 shrink-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: isWorking,
													onClick: () => {
														setEditingSocio(s);
														setEditSocioForm({
															cidadeTravada: s.cidadeTravada || regras[0]?.cidade || "",
															permissoes: Array.isArray(s.permissoes) ? s.permissoes : ["Meu Painel"],
															participacaoPct: String(Number(s.participacaoPct) || 10),
															ativo: Boolean(s.ativo),
															password: ""
														});
													},
													className: "h-9 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold",
													children: "Editar Cidade / Permissões"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: isWorking,
													onClick: () => void runAdmCall(() => apiFetch(`/api/socios/${s.id}`, {
														method: "PATCH",
														body: JSON.stringify({ ativo: !s.ativo })
													}), s.ativo ? `Permissão de ${s.nome} suspensa!` : `Acesso de ${s.nome} liberado!`),
													className: `h-9 px-3 rounded-lg text-white text-xs font-bold ${s.ativo ? "bg-amber-600 hover:bg-amber-700" : "bg-emerald-600 hover:bg-emerald-700"}`,
													children: s.ativo ? "Tirar Permissão" : "Liberar Acesso"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: isWorking,
													onClick: () => {
														openAdmPwdPrompt({
															title: `Excluir Sócio: ${s.nome}`,
															subtitle: "Para excluir um sócio, confirme sua senha do ADM.",
															confirmLabel: "Confirmar Exclusão",
															onConfirm: async (admPassword) => {
																await apiFetch(`/api/socios/${s.id}`, {
																	method: "DELETE",
																	body: JSON.stringify({ admPassword })
																});
																await onRefresh();
																onNotify("ok", `Sócio ${s.nome} excluído.`);
															}
														});
													},
													className: "h-9 px-3 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold inline-flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), "Excluir sócio"]
												})
											]
										})]
									}, s.id);
								})
							})
						]
					}),
					activeTab === "Colaboradores" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-lg font-extrabold text-slate-900",
								children: "Colaboradores"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Crie usuários e senhas provisórias escolhendo exatamente quais abas cada colaborador pode ver."
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: async (e) => {
									e.preventDefault();
									if (colabPerms.length === 0) {
										onNotify("err", "Marque pelo menos uma aba de permissão.");
										return;
									}
									const colabBirthCheck = validateAdultBirthDate(colabForm.dataNascimento);
									if (!colabBirthCheck.ok) {
										onNotify("err", colabBirthCheck.error);
										return;
									}
									const colabPwdErr = validateStrongPassword(colabForm.password.trim(), {
										cpf: colabForm.cpf,
										dataNascimento: colabBirthCheck.isoDate
									});
									if (colabPwdErr) {
										onNotify("err", colabPwdErr);
										return;
									}
									if (await runAdmCall(() => apiFetch("/api/colaboradores", {
										method: "POST",
										body: JSON.stringify({
											nome: colabForm.nome.trim(),
											endereco: colabForm.endereco.trim(),
											email: colabForm.email.trim(),
											cpf: maskCpf(colabForm.cpf),
											dataNascimento: colabBirthCheck.isoDate,
											username: colabForm.username.trim(),
											password: colabForm.password.trim(),
											permissoes: colabPerms
										})
									}), "Colaborador cadastrado com sucesso!")) {
										setColabForm({
											nome: "",
											endereco: "",
											email: "",
											cpf: "",
											dataNascimento: "",
											username: "",
											password: ""
										});
										setColabPerms(["Meu Painel", "Atendimentos"]);
									}
								},
								className: "bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-extrabold text-slate-900",
										children: "Cadastrar Colaborador"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: "Nome *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												required: true,
												value: colabForm.nome,
												onChange: (e) => setColabForm((f) => ({
													...f,
													nome: e.target.value
												})),
												className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "sm:col-span-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CepAddressInput, {
													variant: "slate",
													compact: true,
													label: "Endereço *",
													required: true,
													value: colabForm.endereco,
													onChange: (nextVal) => setColabForm((f) => ({
														...f,
														endereco: nextVal
													})),
													placeholder: "Rua, número, bairro e cidade"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: "E-mail *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "email",
												required: true,
												value: colabForm.email,
												onChange: (e) => setColabForm((f) => ({
													...f,
													email: e.target.value
												})),
												className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: "CPF *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												required: true,
												value: colabForm.cpf,
												onChange: (e) => setColabForm((f) => ({
													...f,
													cpf: maskCpf(e.target.value)
												})),
												placeholder: "000.000.000-00",
												className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: "USUÁRIO *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												required: true,
												value: colabForm.username,
												onChange: (e) => setColabForm((f) => ({
													...f,
													username: e.target.value
												})),
												placeholder: "Ex: joao.suporte",
												className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: "SENHA PROVISÓRIA (mín. 8 caracteres, letras e números) *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
												required: true,
												minLength: 8,
												value: colabForm.password,
												onChange: (e) => setColabForm((f) => ({
													...f,
													password: e.target.value
												})),
												placeholder: "Mín. 8 caracteres, letras e números",
												className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num focus:outline-none focus:border-[#FF6A00]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "sm:col-span-2 lg:col-span-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BirthDateAgeFields, {
													compact: true,
													value: colabForm.dataNascimento,
													onChange: (val) => setColabForm((f) => ({
														...f,
														dataNascimento: val
													})),
													labelClassName: "block text-[11px] font-bold text-slate-700 mb-1",
													inputClassName: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
												})
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1.5",
										children: "O que ele pode acessar no ADM *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2",
										children: ADM_SIDEBAR_TABS.filter((tab) => tab !== "Caixa").map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2 px-2.5 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: colabPerms.includes(tab),
												onChange: (e) => {
													setColabPerms((prev) => e.target.checked ? [...prev, tab] : prev.filter((item) => item !== tab));
												},
												className: "accent-[#FF6A00]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: tab
											})]
										}, tab))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: isWorking,
										className: "h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold",
										children: "Cadastrar Colaborador"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs divide-y divide-slate-100",
								children: data.colaboradores.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-8 text-center text-xs text-slate-500",
									children: "Nenhum colaborador cadastrado."
								}) : data.colaboradores.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1 min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm font-extrabold text-slate-900",
														children: c.nome
													}),
													c.username && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-mono-num text-[#FF6A00] font-bold",
														children: ["@", c.username]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `text-[11px] font-bold ${c.ativo ? "text-emerald-700" : "text-red-600"}`,
														children: c.ativo ? "• Ativo" : "• Desativado"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs text-slate-600 flex flex-wrap gap-x-3 font-mono-num",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["CPF: ", c.cpf || "-"] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.email }),
													c.endereco && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.endereco })
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[11px] text-slate-500",
												children: [
													"Permissões:",
													" ",
													c.isAdmin ? "Acesso Total (ADM)" : (c.permissoes ?? []).join(", ") || "Nenhuma"
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 shrink-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setEditPermsColab(c);
													setEditPermsSelection((c.permissoes ?? []).filter((p) => ADM_SIDEBAR_TABS.includes(p)));
												},
												className: "h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-xs font-bold text-white",
												children: "Editar permissões"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isWorking,
												onClick: () => void handleGenerateTempPassword("COLABORADOR", c.id, c.nome),
												className: "h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-xs font-bold text-white",
												children: "Nova senha"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isWorking,
												onClick: () => void runAdmCall(() => apiFetch(`/api/colaboradores/${c.id}`, {
													method: "PATCH",
													body: JSON.stringify({ ativo: !c.ativo })
												}), c.ativo ? "Colaborador desativado." : "Colaborador ativado."),
												className: "h-8 px-2.5 rounded-lg bg-[#EA580C] hover:bg-[#D44D06] text-xs font-bold text-white",
												children: c.ativo ? "Desativar" : "Ativar"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isWorking,
												onClick: () => void runAdmCall(() => apiFetch(`/api/colaboradores/${c.id}`, { method: "DELETE" }), `Colaborador ${c.nome} excluído.`),
												className: "h-8 px-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-xs font-bold text-white",
												children: "Excluir"
											})
										]
									})]
								}, c.id))
							})
						]
					}),
					activeTab === "Caixa" && isMainAdmin && (!financeUnlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "text-lg font-extrabold text-slate-900 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-5 h-5 text-[#FF6A00]" }), "Caixa"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Área exclusiva do ADM protegida por senha: lucros, pagamentos, devoluções, extrato e Ajuste Financeiro."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4 mt-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-11 h-11 rounded-xl bg-[#FFF4EC] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-extrabold text-slate-900",
									children: admPasswordConfigured === false ? "Criar Senha do Caixa (ADM)" : "Digite a Senha do ADM"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: admPasswordConfigured === false ? "Defina a senha master para proteger o Caixa, Ajuste Financeiro e ações administrativas." : "Esta aba exige a senha administrativa para abrir o Caixa."
								})] })]
							}), admPasswordConfigured === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSetInitialMasterPwd,
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Nova Senha ADM (mín. 8 caracteres, letras e números) *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
										required: true,
										minLength: 8,
										value: newAdmMasterPassword,
										onChange: (e) => setNewAdmMasterPassword(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Confirmar Senha ADM *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
										required: true,
										minLength: 8,
										value: confirmAdmMasterPassword,
										onChange: (e) => setConfirmAdmMasterPassword(e.target.value),
										className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: isWorking,
										className: "w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer",
										children: "Salvar Senha ADM e Entrar no Caixa"
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleVerifyMasterPwdAndUnlock,
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Senha do ADM *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
									required: true,
									value: financeUnlockPassword,
									onChange: (e) => setFinanceUnlockPassword(e.target.value),
									placeholder: "Digite a senha ADM...",
									className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: isWorking || !financeUnlockPassword,
									className: "w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-4 h-4" }), "Desbloquear Caixa"]
								})]
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmCaixaTab, {
						data,
						admNome,
						isWorking,
						isMainAdmin,
						apiFetch,
						runAdmCall,
						onNotify,
						pixChaveInput,
						setPixChaveInput,
						pixRecebedorInput,
						setPixRecebedorInput,
						taxaEntregadorPctInput,
						setTaxaEntregadorPctInput,
						taxaLojaPctInput,
						setTaxaLojaPctInput,
						parsedTaxaEntregadorPreview,
						parsedTaxaLojaPreview,
						admPlatformRules,
						onLockCaixa: () => setFinanceUnlocked(false),
						mercadoPagoAndSecuritySlot: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white border-2 border-[#FF6A00] rounded-2xl p-5 space-y-4 shadow-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-3 border-b border-orange-100 pb-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-10 h-10 rounded-xl bg-[#FFF4EC] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-5 h-5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-sm sm:text-base font-extrabold text-slate-900",
												children: "Mercado Pago — PIX & Cartão Automático"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-slate-500",
												children: "Configure o ambiente (Modo Teste / Modo Real) e as credenciais oficiais do Mercado Pago."
											})] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: mpSaving || mpLoading,
												onClick: () => void handleSaveMercadoPago({ mode: "TESTE" }),
												className: `h-9 px-3.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${(mpConfig?.mode ?? "TESTE") === "TESTE" ? "bg-[#FF6A00] text-white shadow-xs" : "text-slate-600 hover:bg-white"}`,
												children: "MODO TESTE"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: mpSaving || mpLoading,
												onClick: () => void handleSaveMercadoPago({ mode: "REAL" }),
												className: `h-9 px-3.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${mpConfig?.mode === "REAL" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600 hover:bg-white"}`,
												children: "MODO REAL"
											})]
										})]
									}), mpLoading && !mpConfig ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500",
										children: "Carregando configuração do Mercado Pago..."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: (e) => {
											e.preventDefault();
											handleSaveMercadoPago();
										},
										className: "space-y-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `rounded-xl px-3.5 py-2.5 text-xs font-bold flex flex-wrap items-center justify-between gap-2 border ${(mpConfig?.mode ?? "TESTE") === "TESTE" ? "bg-amber-50 border-amber-200 text-amber-900" : "bg-emerald-50 border-emerald-200 text-emerald-900"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"Ambiente selecionado:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: (mpConfig?.mode ?? "TESTE") === "TESTE" ? "MODO TESTE (usa SOMENTE token TEST-)" : "MODO REAL (usa SOMENTE token APP_USR-)" })
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `px-2 py-0.5 rounded-md text-[11px] font-extrabold ${mpConfig?.activeTokenReady ? "bg-emerald-600 text-white" : "bg-red-600 text-white"}`,
													children: mpConfig?.activeTokenReady ? "Token ativo pronto" : "Token ativo pendente / inválido"
												})]
											}),
											mpDuplicateInputError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-red-50 border border-red-300 px-3.5 py-2 text-xs font-bold text-red-700 flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mpDuplicateInputError })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: `rounded-xl border p-3.5 space-y-2 ${mpProdInputError || mpConfig?.hasProdToken && !mpConfig?.prodTokenValid ? "border-red-300 bg-red-50/40" : "border-emerald-200 bg-emerald-50/40"}`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap items-center justify-between gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "text-xs font-extrabold text-slate-900",
																children: "1. Access Token PRODUÇÃO (APP_USR-)"
															}), (mpConfig?.hasProdToken || mpProdTokenInput) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: mpSaving,
																onClick: () => {
																	setMpProdTokenInput("");
																	if (mpConfig?.hasProdToken) handleSaveMercadoPago({ clearProdToken: true });
																},
																className: "h-6 px-2 rounded-md border border-red-200 bg-white hover:bg-red-50 text-[10px] font-extrabold text-red-700",
																children: "Limpar"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: showMpProdToken ? "text" : "password",
																value: mpProdTokenInput,
																onChange: (e) => setMpProdTokenInput(e.target.value),
																placeholder: mpConfig?.prodTokenValid ? "Cole um novo token APP_USR-... para substituir" : "APP_USR-0000000000000000-...",
																autoComplete: "new-password",
																spellCheck: false,
																className: "flex-1 h-10 px-3 rounded-lg border border-emerald-300 bg-white text-xs font-mono-num"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => setShowMpProdToken((v) => !v),
																className: "h-10 w-10 rounded-lg border border-emerald-300 bg-white text-slate-700 flex items-center justify-center shrink-0",
																children: showMpProdToken ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
															})]
														}),
														mpProdInputError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] font-bold text-red-700",
															children: mpProdInputError
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: `rounded-xl border p-3.5 space-y-2 ${mpTestInputError || mpConfig?.hasTestToken && !mpConfig?.testTokenValid ? "border-red-300 bg-red-50/40" : "border-amber-200 bg-amber-50/40"}`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap items-center justify-between gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "text-xs font-extrabold text-slate-900",
																children: "2. Access Token TESTE (TEST-)"
															}), (mpConfig?.hasTestToken || mpTestTokenInput) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: mpSaving,
																onClick: () => {
																	setMpTestTokenInput("");
																	if (mpConfig?.hasTestToken) handleSaveMercadoPago({ clearTestToken: true });
																},
																className: "h-6 px-2 rounded-md border border-red-200 bg-white hover:bg-red-50 text-[10px] font-extrabold text-red-700",
																children: "Limpar"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: showMpTestToken ? "text" : "password",
																value: mpTestTokenInput,
																onChange: (e) => setMpTestTokenInput(e.target.value),
																placeholder: mpConfig?.testTokenValid ? "Cole um novo token TEST-... para substituir" : "TEST-0000000000000000-...",
																autoComplete: "new-password",
																spellCheck: false,
																className: "flex-1 h-10 px-3 rounded-lg border border-amber-300 bg-white text-xs font-mono-num"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => setShowMpTestToken((v) => !v),
																className: "h-10 w-10 rounded-lg border border-amber-300 bg-white text-slate-700 flex items-center justify-center shrink-0",
																children: showMpTestToken ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
															})]
														}),
														mpTestInputError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] font-bold text-red-700",
															children: mpTestInputError
														})
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl border border-amber-200 bg-amber-50/30 p-3.5 space-y-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "text-xs font-extrabold text-slate-900",
															children: "Public Key TESTE (Cartão em Teste)"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															value: mpTestPublicKeyInput,
															onChange: (e) => setMpTestPublicKeyInput(e.target.value),
															placeholder: "TEST-xxxxxxxx-xxxx-xxxx-...",
															className: "w-full h-10 px-3 rounded-lg border border-amber-300 bg-white text-xs font-mono-num"
														}),
														mpTestPubKeyInputError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] font-bold text-red-700",
															children: mpTestPubKeyInputError
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl border border-emerald-200 bg-emerald-50/30 p-3.5 space-y-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "text-xs font-extrabold text-slate-900",
															children: "Public Key PRODUÇÃO (Cartão Real)"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															value: mpProdPublicKeyInput,
															onChange: (e) => setMpProdPublicKeyInput(e.target.value),
															placeholder: "APP_USR-xxxxxxxx-xxxx-xxxx-...",
															className: "w-full h-10 px-3 rounded-lg border border-emerald-300 bg-white text-xs font-mono-num"
														}),
														mpProdPubKeyInputError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] font-bold text-red-700",
															children: mpProdPubKeyInputError
														})
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														inputMode: "decimal",
														value: mpTestPixValor,
														onChange: (e) => setMpTestPixValor(e.target.value),
														className: "w-20 h-9 px-2.5 rounded-lg border border-orange-200 text-xs font-mono-num font-bold",
														"aria-label": "Valor PIX teste"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: mpTestPixBusy || !mpConfig?.activeTokenReady,
														onClick: () => void handleGenerateTestPix(),
														className: "h-9 px-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-3.5 h-3.5" }), mpTestPixBusy ? "Gerando..." : "Testar PIX"]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "submit",
													disabled: mpSaving || Boolean(mpTestInputError) || Boolean(mpProdInputError) || Boolean(mpTestPubKeyInputError) || Boolean(mpProdPubKeyInputError) || Boolean(mpDuplicateInputError),
													className: "h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold shadow-xs disabled:opacity-50 cursor-pointer",
													children: mpSaving ? "Salvando..." : "Salvar Mercado Pago"
												})]
											}),
											mpTestPixError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-red-700",
												children: mpTestPixError
											}),
											mpTestPixResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-white border border-emerald-200 p-4 flex flex-col sm:flex-row items-center gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "p-2 bg-white border border-slate-200 rounded-xl shrink-0",
													children: mpTestPixResult.qrCodeBase64 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: `data:image/png;base64,${mpTestPixResult.qrCodeBase64}`,
														alt: "QR Code PIX Mercado Pago",
														className: "w-36 h-36 object-contain"
													}) : mpTestPixResult.qrCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QRCodeSVG, {
														value: mpTestPixResult.qrCode,
														size: 144
													}) : null
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex-1 min-w-0 space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-xs font-extrabold text-emerald-700",
															children: [
																"PIX #",
																mpTestPixResult.mpPaymentId,
																" · ",
																formatBRL(mpTestPixResult.amount)
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setMpTestPixResult(null),
															className: "text-xs font-bold text-slate-500",
															children: "Fechar"
														})]
													}), mpTestPixResult.qrCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															readOnly: true,
															value: mpTestPixResult.qrCode,
															className: "flex-1 h-9 px-2.5 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-mono-num"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => {
																navigator.clipboard?.writeText(mpTestPixResult.qrCode);
																onNotify("ok", "Código PIX copiado!");
															},
															className: "h-9 px-3 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold inline-flex items-center gap-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), "Copiar"]
														})]
													})]
												})]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-white border border-[#FFD6BA] rounded-xl p-5 space-y-3 shadow-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 border-b border-orange-100 pb-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												className: "text-sm font-extrabold text-slate-900",
												children: [
													"Senha Atual do ADM (",
													admPasswordEmail,
													")"
												]
											})]
										}), admPasswordLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-500",
											children: "Carregando..."
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3 flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-base font-extrabold font-mono-num text-slate-900 break-all",
												children: admPasswordValue ? showAdmPassword ? admPasswordValue : "•".repeat(Math.max(8, admPasswordValue.length)) : admPasswordConfigured ? "Configurada" : "Não configurada"
											}), admPasswordValue && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setShowAdmPassword((v) => !v),
												className: "h-8 px-3 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold shrink-0",
												children: showAdmPassword ? "Ocultar" : "Ver"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: async (e) => {
											e.preventDefault();
											const cfgPwdErr = validateStrongPassword(configNewAdmPwd);
											if (cfgPwdErr) {
												onNotify("err", cfgPwdErr);
												return;
											}
											if (configNewAdmPwd !== configConfirmAdmPwd) {
												onNotify("err", "A confirmação da senha não confere.");
												return;
											}
											if (await runAdmCall(() => apiFetch("/api/adm/set-master-password", {
												method: "POST",
												body: JSON.stringify({ newPassword: configNewAdmPwd })
											}), "Senha do ADM atualizada com sucesso!")) {
												setConfigNewAdmPwd("");
												setConfigConfirmAdmPwd("");
												setAdmPasswordConfigured(true);
												loadAdmPasswordConfig();
											}
										},
										className: "bg-white border border-[#FFD6BA] rounded-xl p-5 space-y-3 shadow-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 border-b border-orange-100 pb-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-sm font-extrabold text-slate-900",
													children: "Alterar Senha do ADM"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
												required: true,
												minLength: 8,
												value: configNewAdmPwd,
												onChange: (e) => setConfigNewAdmPwd(e.target.value),
												placeholder: "Nova senha (mín. 8 caracteres, letras e números)",
												className: "w-full h-9 px-3 rounded-lg border border-orange-200 text-xs"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
												required: true,
												minLength: 8,
												value: configConfirmAdmPwd,
												onChange: (e) => setConfigConfirmAdmPwd(e.target.value),
												placeholder: "Confirmar nova senha",
												className: "w-full h-9 px-3 rounded-lg border border-orange-200 text-xs"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "submit",
												disabled: isWorking,
												className: "h-9 px-4 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer",
												children: "Salvar nova senha"
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmEditableTermsSection, {
									configuracoes: data.configuracoes,
									apiFetch,
									onRefresh,
									onNotify
								})
							]
						})
					})),
					activeTab === "Registros" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-lg font-extrabold text-slate-900",
								children: "Registros"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-600",
								children: "Auditoria completa de tudo que foi mexido no sistema: quem mexeu, o que mexeu, valor e horário."
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-white border border-[#FFD6BA] rounded-xl p-3.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[#FF6A00] absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: registroSearch,
										onChange: (e) => setRegistroSearch(e.target.value),
										placeholder: "Filtrar por quem mexeu, tipo ou descrição...",
										className: "w-full h-9 pl-9 pr-3 rounded-lg border border-orange-200 text-xs focus:outline-none focus:border-[#FF6A00]"
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-white border border-[#FFD6BA] rounded-xl overflow-x-auto shadow-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-left border-collapse text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "bg-[#FF6A00] text-white text-[11px] font-bold uppercase",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3",
												children: "Quem mexeu"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3",
												children: "O que mexeu"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3",
												children: "Valor"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3",
												children: "Que horas"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
										className: "divide-y divide-orange-100",
										children: [filteredRegistros.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-slate-50",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-bold text-slate-900 whitespace-nowrap",
													children: r.admNome || "Sistema / ADM"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-num text-[11px] font-bold text-[#FF6A00] mr-1.5",
														children: [
															"[",
															r.tipo,
															"]"
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-slate-700",
														children: r.descricao
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-mono-num font-bold text-slate-800 whitespace-nowrap",
													children: r.valor !== null && r.valor !== void 0 && r.valor !== "" ? formatBRL(r.valor) : "-"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-mono-num text-slate-500 whitespace-nowrap",
													children: formatDateTime(r.createdAt)
												})
											]
										}, r.id)), filteredRegistros.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											colSpan: 4,
											className: "py-8 text-center text-slate-500",
											children: "Nenhum registro encontrado."
										}) })]
									})]
								})
							})
						]
					}),
					activeTab === "Map" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-lg font-extrabold text-slate-900",
							children: "Map"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-600",
							children: "Visualização centralizada de lojas com radar de cobertura, entregadores online e endereços de clientes com localização cadastrada."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmLiveMap, {
							lojas: lockedCity ? data.lojas.filter((l) => isCityAllowedForSocio(lockedCity, l.cidade || l.endereco)) : data.lojas,
							entregadores: lockedCity ? data.entregadores.filter((e) => isCityAllowedForSocio(lockedCity, e.cidade) || isCityAllowedForSocio(lockedCity, e.endereco)) : data.entregadores,
							clientes: lockedCity ? data.clientes.filter((c) => isCityAllowedForSocio(lockedCity, c.cidade) || isCityAllowedForSocio(lockedCity, c.enderecoPadrao)) : data.clientes,
							coverageKm: admPlatformRules.coberturaEntregaKm,
							dispatchRadiusKm: admPlatformRules.raioEntregadorKm,
							vehicleCoverageKm: {
								veiculoKmBicicleta: admPlatformRules.veiculoKmBicicleta,
								veiculoKmBikeEletrica: admPlatformRules.veiculoKmBikeEletrica,
								veiculoKmMoto: admPlatformRules.veiculoKmMoto,
								veiculoKmCarro: admPlatformRules.veiculoKmCarro
							},
							canEditCoverage: isMainAdmin,
							onSaveCoverageKm: async ({ raioEntregadorKm, coberturaEntregaKm, veiculoKmBicicleta, veiculoKmBikeEletrica, veiculoKmMoto, veiculoKmCarro, pin }) => {
								await apiFetch("/api/configuracoes", {
									method: "POST",
									body: JSON.stringify({
										pin,
										items: [
											{
												chave: "raio_entregador_km",
												valor: String(raioEntregadorKm)
											},
											{
												chave: "cobertura_entrega_km",
												valor: String(coberturaEntregaKm)
											},
											{
												chave: "veiculo_km_bicicleta",
												valor: String(veiculoKmBicicleta)
											},
											{
												chave: "veiculo_km_bike_eletrica",
												valor: String(veiculoKmBikeEletrica)
											},
											{
												chave: "veiculo_km_moto",
												valor: String(veiculoKmMoto)
											},
											{
												chave: "veiculo_km_carro",
												valor: String(veiculoKmCarro)
											}
										]
									})
								});
								await onRefresh();
								onNotify("ok", `Cobertura salva: teto ${raioEntregadorKm} km · radar ${coberturaEntregaKm} km · Bike ${veiculoKmBicicleta} km · Bike elét. ${veiculoKmBikeEletrica} km · Moto ${veiculoKmMoto} km · Carro ${veiculoKmCarro} km.`);
							},
							onSaveStoreCoverageKm: async ({ lojaId, lojaNome, raioEntregadorKm, coberturaEntregaKm, pin }) => {
								await apiFetch(`/api/lojas/${lojaId}`, {
									method: "PATCH",
									body: JSON.stringify({
										raioEntregadorKm,
										coberturaEntregaKm,
										pin
									})
								});
								await onRefresh();
								onNotify("ok", `Cobertura da loja ${lojaNome} atualizada: entregador ${raioEntregadorKm !== null ? `${raioEntregadorKm} km` : `global (${admPlatformRules.raioEntregadorKm} km)`} · radar ${coberturaEntregaKm !== null ? `${coberturaEntregaKm} km` : `global (${admPlatformRules.coberturaEntregaKm} km)`}.`);
							},
							onRefresh,
							onSyncStoreLocations: () => apiFetch("/api/adm/sync-lojas-geo", { method: "POST" }).catch(() => null)
						})]
					})
				]
			}),
			profileModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-sm w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-extrabold",
							children: "Meu Perfil"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setProfileModalOpen(false),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 text-center space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-extrabold text-slate-900",
							children: admNome
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: customSession?.email || "beto.maced@gmail.com"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-slate-50 border border-slate-200 rounded-xl p-3 text-left text-xs space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Função:" }),
									" ",
									isSocio ? `Sócio (${lockedCity || "Cidade travada"})` : customSession && !customSession.isAdmin ? "Colaborador BTMFood" : "Administrador Principal (Beto)"
								] }),
								isSocio && lockedCity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cidade travada:" }),
									" ",
									lockedCity
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Abas liberadas:" }),
									" ",
									allowedTabs.join(", ")
								] })
							]
						})]
					})]
				})
			}),
			addLojaOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-lg w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-extrabold",
							children: "ADICIONAR LOJA"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setAddLojaOpen(false),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: async (e) => {
							e.preventDefault();
							if (newLoja.senha.trim().length < 6) {
								onNotify("err", "Informe uma senha com pelo menos 6 caracteres para a loja.");
								return;
							}
							const cleanDoc = newLoja.documento.trim();
							let resolvedCoords = newLojaPinConfirmed && isValidNonZeroCoords(newLojaPinCoords.lat, newLojaPinCoords.lng) ? {
								lat: newLojaPinCoords.lat,
								lng: newLojaPinCoords.lng
							} : null;
							if (!resolvedCoords && (newLoja.endereco.trim() || newLoja.cidade.trim())) {
								const geo = await geocodeBrazilianAddressClient({
									endereco: newLoja.endereco.trim(),
									cidade: newLoja.cidade.trim(),
									estado: newLoja.estado.trim().toUpperCase()
								});
								if (geo && isValidNonZeroCoords(geo.lat, geo.lng)) resolvedCoords = {
									lat: geo.lat,
									lng: geo.lng
								};
							}
							if (await runAdmCall(() => apiFetch("/api/lojas", {
								method: "POST",
								body: JSON.stringify({
									nome: newLoja.nome.trim(),
									categoria: newLoja.categoria,
									documento: cleanDoc ? maskCpfOrCnpj(cleanDoc) : "",
									email: newLoja.email.trim(),
									senha: newLoja.senha.trim(),
									endereco: newLoja.endereco.trim(),
									cidade: newLoja.cidade.trim(),
									estado: newLoja.estado.trim().toUpperCase(),
									chavePix: newLoja.chavePix.trim(),
									comissaoPct: Number(newLoja.comissaoPct) || 5,
									usaEntregadorProprio: newLoja.categoria === "Água e Gás" ? true : newLoja.usaEntregadorProprio,
									planoMensalista: newLoja.planoMensalista,
									...resolvedCoords ? {
										lat: resolvedCoords.lat,
										lng: resolvedCoords.lng
									} : {}
								})
							}), "Loja cadastrada com sucesso! Já liberada para entrar com e-mail e senha.")) {
								setAddLojaOpen(false);
								setNewLojaPinCoords({
									lat: ALEGRE_ES_CENTER.lat,
									lng: ALEGRE_ES_CENTER.lng
								});
								setNewLojaPinConfirmed(false);
								setNewLojaPinSource(null);
								setNewLoja({
									nome: "",
									categoria: "Delivery",
									documento: "",
									email: "",
									senha: "",
									endereco: "",
									cidade: lockedCity || "",
									estado: "",
									chavePix: "",
									comissaoPct: "5",
									usaEntregadorProprio: false,
									planoMensalista: false
								});
							}
						},
						className: "p-5 space-y-3 overflow-y-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-[11px] text-emerald-900 font-semibold",
								children: [
									"Cadastro rápido pelo ADM: defina a senha de acesso agora. Campos opcionais deixados em branco ficam como ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "\"Não informado\"" }),
									", e o lojista pode trocar a logo e a senha depois no painel dele."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Nome da Loja *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: newLoja.nome,
										onChange: (e) => setNewLoja((f) => ({
											...f,
											nome: e.target.value
										})),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Categoria *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: newLoja.categoria,
										onChange: (e) => {
											const nextCat = e.target.value;
											setNewLoja((f) => ({
												...f,
												categoria: nextCat,
												...nextCat === "Água e Gás" ? {
													usaEntregadorProprio: true,
													comissaoPct: "4.9"
												} : {}
											}));
										},
										className: "w-full h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white",
										children: STORE_CATEGORY_PRESETS.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: cat,
											children: cat
										}, cat))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "E-mail *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "email",
										required: true,
										value: newLoja.email,
										onChange: (e) => setNewLoja((f) => ({
											...f,
											email: e.target.value
										})),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Senha de acesso da Loja *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
										required: true,
										minLength: 6,
										value: newLoja.senha,
										onChange: (e) => setNewLoja((f) => ({
											...f,
											senha: e.target.value
										})),
										placeholder: "Mín. 6 caracteres",
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "CPF ou CNPJ (opcional)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: newLoja.documento,
										onChange: (e) => setNewLoja((f) => ({
											...f,
											documento: maskCpfOrCnpj(e.target.value)
										})),
										placeholder: "Não informado",
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: ["Cidade (opcional) ", lockedCity ? `(Travada: ${lockedCity})` : ""]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										readOnly: Boolean(lockedCity),
										value: newLoja.cidade,
										onChange: (e) => {
											if (lockedCity) {
												onNotify("err", `Você só tem permissão para ${lockedCity}`);
												return;
											}
											setNewLoja((f) => ({
												...f,
												cidade: e.target.value
											}));
										},
										placeholder: "Não informado",
										className: `w-full h-9 px-3 rounded-lg border border-slate-200 text-xs ${lockedCity ? "bg-slate-100 text-slate-700 cursor-not-allowed" : ""}`
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Estado / UF (opcional)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										maxLength: 2,
										value: newLoja.estado,
										onChange: (e) => setNewLoja((f) => ({
											...f,
											estado: e.target.value.toUpperCase()
										})),
										placeholder: "Não informado",
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs uppercase"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Chave PIX (opcional)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: newLoja.chavePix,
										onChange: (e) => setNewLoja((f) => ({
											...f,
											chavePix: e.target.value
										})),
										placeholder: "Não informado",
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "sm:col-span-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CepAddressInput, {
										variant: "slate",
										compact: true,
										label: "Endereço Completo (opcional)",
										value: newLoja.endereco,
										onChange: (nextVal) => setNewLoja((f) => ({
											...f,
											endereco: nextVal
										})),
										onCepResolved: (r) => {
											setNewLoja((f) => ({
												...f,
												cidade: r.cidade || f.cidade,
												estado: r.uf || f.estado
											}));
											if (typeof r.lat === "number" && typeof r.lng === "number" && isValidNonZeroCoords(r.lat, r.lng)) {
												setNewLojaPinCoords({
													lat: r.lat,
													lng: r.lng
												});
												setNewLojaPinConfirmed(true);
												setNewLojaPinSource("cep");
											}
										},
										onLocationResolved: ({ lat, lng, source }) => {
											if (!isValidNonZeroCoords(lat, lng)) return;
											setNewLojaPinCoords({
												lat,
												lng
											});
											setNewLojaPinConfirmed(true);
											setNewLojaPinSource(source);
										},
										placeholder: "Rua, número, bairro e cidade"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Taxa da Loja (%)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									step: "0.5",
									min: "0",
									max: "50",
									value: newLoja.comissaoPct,
									onChange: (e) => setNewLoja((f) => ({
										...f,
										comissaoPct: e.target.value
									})),
									className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl border border-slate-200 bg-slate-50/70 p-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddressPinMap, {
									value: newLojaPinCoords,
									pinLabel: newLoja.nome.trim() || "Nova loja aqui",
									title: "Localização exata da loja no mapa (alfinete)",
									helperText: "Busque pelo CEP acima, use o GPS ou toque/arraste o alfinete no ponto exato da loja.",
									realLocationObtained: newLojaPinConfirmed,
									locationSource: newLojaPinSource,
									onRealLocationObtained: (coords) => {
										setNewLojaPinCoords(coords);
										setNewLojaPinConfirmed(true);
										setNewLojaPinSource("gps");
									},
									onManualPinChange: (coords) => {
										setNewLojaPinCoords(coords);
										setNewLojaPinConfirmed(true);
										setNewLojaPinSource("pin");
									},
									onChange: (coords) => setNewLojaPinCoords(coords)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-4 pt-1 text-xs font-bold text-slate-700",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: newLoja.categoria === "Água e Gás" ? true : newLoja.usaEntregadorProprio,
										disabled: newLoja.categoria === "Água e Gás",
										onChange: (e) => setNewLoja((f) => ({
											...f,
											usaEntregadorProprio: e.target.checked
										})),
										className: "accent-[#FF6A00]"
									}), newLoja.categoria === "Água e Gás" ? "Entrega própria obrigatória (Água e Gás · comissão 4,5%)" : "Usa entregador próprio"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: newLoja.planoMensalista,
										onChange: (e) => setNewLoja((f) => ({
											...f,
											planoMensalista: e.target.checked
										})),
										className: "accent-[#FF6A00]"
									}), "Plano Mensalista"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: isWorking,
								className: "w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer",
								children: "Salvar Nova Loja"
							})
						]
					})]
				})
			}),
			activeGearLoja && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-white/85",
								children: "Engrenagem da Loja"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold truncate",
								children: activeGearLoja.nome
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLojaGearId(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-3",
						children: [
							lojaGearMode === "MENU" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setLojaGearMode("TAXAS"),
										className: "w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Editar taxas da loja (os 5%)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-num text-[#FF6A00]",
											children: [Number(activeGearLoja.comissaoPct || 5), "%"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: isWorking,
										onClick: () => void handleGenerateTempPassword("LOJA", activeGearLoja.id, activeGearLoja.nome),
										className: "w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 text-[#FF6A00]" }), "Gerar senha provisória para o lojista"]
									}),
									(() => {
										const deliveryCooldown = getLojaDeliverySwitchCooldown(activeGearLoja);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isWorking,
											onClick: () => void runAdmCall(() => apiFetch(`/api/lojas/${activeGearLoja.id}/zerar-trava-entrega`, { method: "POST" }), `Trava de 36h do modo de entrega da loja ${activeGearLoja.nome} zerada! A loja já pode trocar novamente.`),
											className: `w-full min-h-[42px] py-2 px-3.5 rounded-lg border text-left text-xs font-bold flex items-center justify-between gap-2 cursor-pointer ${deliveryCooldown.locked ? "border-[#FF6A00] bg-[#FFF5EE] hover:bg-[#FFE8D6] text-[#CC4E00]" : "border-slate-200 hover:bg-slate-50 text-slate-800"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-2 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: "Zerar trava de troca de entrega (36h)"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] font-extrabold px-2 py-0.5 rounded-md shrink-0 font-mono-num ${deliveryCooldown.locked ? "bg-[#FF6A00] text-white" : "bg-emerald-100 text-emerald-700"}`,
												children: deliveryCooldown.locked ? `Faltam ${deliveryCooldown.remainingLabel}` : "Liberada"
											})]
										});
									})(),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setNotifyTargetModal({
												open: true,
												portal: "LOJA",
												targetId: activeGearLoja.id,
												targetName: activeGearLoja.nome
											});
											setNotifyTitulo("");
											setNotifyMsg("");
										},
										className: "w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4 text-[#FF6A00]" }), "Notificar essa loja (no sininho dela)"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setLojaGearMode("TESTES_SONS"),
										className: "w-full h-10 px-3.5 rounded-lg border border-dashed border-slate-300 bg-slate-50/70 hover:bg-slate-100 text-left text-xs font-bold text-slate-700 flex items-center justify-between cursor-pointer",
										title: "Área oculta exclusiva do ADM para testar sons da loja e do entregador",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-[#FF6A00]" }), "Testes / Sons"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-extrabold uppercase tracking-wide text-slate-500",
											children: "Oculto · Só ADM"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: isWorking,
										onClick: () => {
											setDeleteEntityTarget({
												tipo: "LOJA",
												id: activeGearLoja.id,
												nome: activeGearLoja.nome,
												docLabel: activeGearLoja.documento ? `CPF/CNPJ: ${activeGearLoja.documento}` : activeGearLoja.email || "Sem documento"
											});
											setDeleteEntityPwd("");
											setDeleteEntityError(null);
											setLojaGearId(null);
										},
										className: "w-full h-10 px-3.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-left text-xs font-extrabold text-red-700 flex items-center gap-2 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" }), "Excluir loja (com senha do ADM)"]
									})
								]
							}),
							lojaGearMode === "TESTES_SONS" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-extrabold uppercase tracking-wider text-[#FF6A00]",
											children: "Área oculta · Testes / Sons (Somente ADM)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-slate-600 leading-relaxed",
											children: [
												"Teste a campainha da loja",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-slate-900",
													children: activeGearLoja.nome
												}),
												" ",
												"(toca aqui e dispara o teste na loja selecionada) e o toque de alerta do entregador. Estes botões não aparecem para a loja nem para o entregador."
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: async () => {
											stopDriverAlert();
											setAdmSoundTesting("LOJA");
											try {
												await playLojaRestaurantBellTest();
												await apiFetch(`/api/lojas/${activeGearLoja.id}`, {
													method: "PATCH",
													body: JSON.stringify({ bellTestAt: Date.now() })
												}).catch(() => {});
												onNotify?.("ok", `Campainha testada na loja ${activeGearLoja.nome}!`);
											} finally {
												setAdmSoundTesting((cur) => cur === "LOJA" ? null : cur);
											}
										},
										className: "w-full min-h-[44px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-all active:scale-[0.99]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-4 h-4 shrink-0" }), admSoundTesting === "LOJA" ? "Tocando campainha da loja..." : "Testar Campainha da Loja"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: async () => {
											if (admSoundTesting === "ENTREGADOR") {
												stopDriverAlert();
												setAdmSoundTesting(null);
												return;
											}
											stopLojaOrderBellAlert();
											setAdmSoundTesting("ENTREGADOR");
											try {
												await playDriverAlertTest();
												onNotify?.("ok", "Toque de nova corrida do entregador testado!");
											} finally {
												setAdmSoundTesting((cur) => cur === "ENTREGADOR" ? null : cur);
											}
										},
										className: "w-full min-h-[44px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-all active:scale-[0.99]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Motorbike, { className: "w-4 h-4 shrink-0" }), admSoundTesting === "ENTREGADOR" ? "Parar Toque do Entregador" : "Testar Toque do Entregador"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 pt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												stopLojaOrderBellAlert();
												stopDriverAlert();
												setAdmSoundTesting(null);
											},
											className: "flex-1 h-9 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer",
											children: "Parar sons"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												stopLojaOrderBellAlert();
												stopDriverAlert();
												setAdmSoundTesting(null);
												setLojaGearMode("MENU");
											},
											className: "flex-1 h-9 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer",
											children: "Voltar"
										})]
									})
								]
							}),
							lojaGearMode === "TAXAS" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: async (e) => {
									e.preventDefault();
									if (await runAdmCall(() => apiFetch(`/api/lojas/${activeGearLoja.id}`, {
										method: "PATCH",
										body: JSON.stringify({
											comissaoPct: Number(lojaTaxInput),
											cidade: lojaCidadeInput.trim(),
											estado: lojaEstadoInput.trim().toUpperCase()
										})
									}), "Taxas e localização da loja atualizadas!")) setLojaGearMode("MENU");
								},
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Taxa da Loja (% sobre vendas)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										step: "0.5",
										min: "0",
										max: "50",
										required: true,
										value: lojaTaxInput,
										onChange: (e) => setLojaTaxInput(e.target.value),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: "Cidade"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: lojaCidadeInput,
											onChange: (e) => setLojaCidadeInput(e.target.value),
											className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: "Estado (UF)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											maxLength: 2,
											value: lojaEstadoInput,
											onChange: (e) => setLojaEstadoInput(e.target.value.toUpperCase()),
											className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs uppercase"
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2",
										children: [isAiStudioEditMode() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setLojaGearMode("MENU"),
											className: "flex-1 h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-700",
											children: "Voltar"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: isWorking,
											className: "flex-1 h-9 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold",
											children: "Salvar Taxa"
										})]
									})
								]
							})
						]
					})]
				})
			}),
			addDriverOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-lg w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-extrabold",
							children: "CADASTRAR ENTREGADOR"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setAddDriverOpen(false),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: async (e) => {
							e.preventDefault();
							if (!newDriver.cidade.trim()) {
								onNotify("err", "Informe a cidade do entregador.");
								return;
							}
							if (newDriver.senha.trim().length < 6) {
								onNotify("err", "Cadastre uma senha para o entregador com pelo menos 6 caracteres.");
								return;
							}
							const selectedVehicleObj = DRIVER_VEHICLE_OPTIONS.find((v) => v.id === newDriver.tipoVeiculo);
							if (await runAdmCall(() => apiFetch("/api/entregadores", {
								method: "POST",
								body: JSON.stringify({
									...newDriver,
									cidade: newDriver.cidade.trim(),
									cpf: maskCpf(newDriver.cpf),
									estado: newDriver.estado.trim().toUpperCase(),
									veiculo: selectedVehicleObj?.label || "Moto"
								})
							}), "Entregador cadastrado pelo ADM (sem exigência de reconhecimento facial)!")) {
								setAddDriverOpen(false);
								setNewDriver({
									nome: "",
									telefone: "",
									email: "",
									cpf: "",
									senha: "",
									cnh: "",
									crlv: "",
									pix: "",
									cidade: lockedCity || "",
									estado: "",
									endereco: "",
									tipoVeiculo: "MOTO"
								});
							}
						},
						className: "p-5 space-y-3 overflow-y-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#FFF6EE] border border-[#FFD6BA] px-3 py-2 text-[11px] font-semibold text-slate-700 leading-relaxed",
								children: [
									"Cadastro feito pelo ADM ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-[#FF6A00]",
										children: "não exige reconhecimento facial"
									}),
									" no cadastro nem no login deste entregador. Campos opcionais deixados em branco ficam como ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Não informado" }),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Nome Completo *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: newDriver.nome,
										onChange: (e) => setNewDriver((f) => ({
											...f,
											nome: e.target.value
										})),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "CPF *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: newDriver.cpf,
										onChange: (e) => setNewDriver((f) => ({
											...f,
											cpf: maskCpf(e.target.value)
										})),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "E-mail *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "email",
										required: true,
										value: newDriver.email,
										onChange: (e) => setNewDriver((f) => ({
											...f,
											email: e.target.value
										})),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Telefone / WhatsApp *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: newDriver.telefone,
										onChange: (e) => setNewDriver((f) => ({
											...f,
											telefone: e.target.value
										})),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: "Senha de Acesso do Entregador * (mínimo 6 caracteres)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
											required: true,
											minLength: 6,
											value: newDriver.senha,
											onChange: (e) => setNewDriver((f) => ({
												...f,
												senha: e.target.value
											})),
											placeholder: "Digite a senha para o entregador entrar no app",
											className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: ["Cidade * ", lockedCity ? `(Travada: ${lockedCity})` : ""]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										readOnly: Boolean(lockedCity),
										list: "btmfood-known-cities",
										value: newDriver.cidade,
										onChange: (e) => {
											if (lockedCity) {
												onNotify("err", `Você só tem permissão para ${lockedCity}`);
												return;
											}
											setNewDriver((f) => ({
												...f,
												cidade: e.target.value
											}));
										},
										placeholder: "Ex: Iúna, Irupi...",
										className: `w-full h-9 px-3 rounded-lg border border-slate-200 text-xs ${lockedCity ? "bg-slate-100 text-slate-700 cursor-not-allowed" : ""}`
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Estado (UF)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										maxLength: 2,
										placeholder: "Não informado",
										value: newDriver.estado,
										onChange: (e) => setNewDriver((f) => ({
											...f,
											estado: e.target.value.toUpperCase()
										})),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs uppercase"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Veículo *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: newDriver.tipoVeiculo,
										onChange: (e) => setNewDriver((f) => ({
											...f,
											tipoVeiculo: e.target.value
										})),
										className: "w-full h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white",
										children: DRIVER_VEHICLE_OPTIONS.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: v.id,
											children: [
												v.label,
												" (até ",
												v.defaultMaxKm,
												" km)"
											]
										}, v.id))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Chave PIX"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "Não informado",
										value: newDriver.pix,
										onChange: (e) => setNewDriver((f) => ({
											...f,
											pix: e.target.value
										})),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "CNH / RG"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "Não informado",
										value: newDriver.cnh,
										onChange: (e) => setNewDriver((f) => ({
											...f,
											cnh: e.target.value
										})),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "CRLV / Documento do Veículo"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "Não informado",
										value: newDriver.crlv,
										onChange: (e) => setNewDriver((f) => ({
											...f,
											crlv: e.target.value
										})),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "sm:col-span-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CepAddressInput, {
											variant: "slate",
											compact: true,
											label: "Endereço",
											placeholder: "Rua, número, bairro e cidade",
											value: newDriver.endereco,
											onChange: (nextVal) => setNewDriver((f) => ({
												...f,
												endereco: nextVal
											})),
											onCepResolved: (r) => setNewDriver((f) => ({
												...f,
												cidade: r.cidade || f.cidade
											}))
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: isWorking,
								className: "w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer",
								children: "Salvar Entregador"
							})
						]
					})]
				})
			}),
			finalizeOrderOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-lg w-full bg-white rounded-2xl border border-[#FFD6BA] overflow-hidden shadow-2xl max-h-[85vh] flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-extrabold",
							children: "FINALIZAR PEDIDO"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-white/90",
							children: "Finalize manualmente caso o app do entregador trave para liberar novas corridas."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setFinalizeOrderOpen(false),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-4 overflow-y-auto space-y-2.5",
						children: openDeliverableOrders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 text-center py-6",
							children: "Nenhum pedido em aberto no momento."
						}) : openDeliverableOrders.map((p) => {
							const loja = data.lojas.find((l) => l.id === p.lojaId);
							const driver = p.entregadorId ? data.entregadores.find((e) => e.id === p.entregadorId) : null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-orange-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-extrabold text-slate-900",
											children: [
												"Pedido #",
												p.id,
												" · ",
												loja?.nome || `Loja #${p.lojaId}`
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-slate-600",
											children: [
												"Entregador:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: driver?.nome || "Ainda sem entregador" }),
												" · Cliente: ",
												p.clienteNome
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-[#FF6A00] font-bold",
											children: [
												formatOrderStatusLabel(p.status, p),
												" · ",
												formatBRL(p.valorTotal)
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isWorking,
									onClick: () => void runAdmCall(() => apiFetch(`/api/pedidos/${p.id}/adm-finalizar`, {
										method: "POST",
										body: JSON.stringify({ admNome })
									}), `Pedido #${p.id} finalizado pelo ADM (${admNome}) e registrado no histórico!`),
									className: "h-9 px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white font-extrabold",
									children: "Finalizar Agora"
								})]
							}, p.id);
						})
					})]
				})
			}),
			activeGearDriver && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-white/85",
								children: "Engrenagem do Entregador"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold truncate",
								children: activeGearDriver.nome
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setDriverGearId(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-3 overflow-y-auto",
						children: [driverGearMode === "MENU" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setDriverGearMode("EDITAR"),
									className: "w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800",
									children: "Editar dados do entregador"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: isWorking,
									onClick: () => void handleGenerateTempPassword("ENTREGADOR", activeGearDriver.id, activeGearDriver.nome),
									className: "w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 text-[#FF6A00]" }), "Gerar senha provisória"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setNotifyTargetModal({
											open: true,
											portal: "ENTREGADOR",
											targetId: activeGearDriver.id,
											targetName: activeGearDriver.nome
										});
										setNotifyTitulo("");
										setNotifyMsg("");
									},
									className: "w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4 text-[#FF6A00]" }), "Notificar no sininho dele"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: isWorking,
									onClick: () => {
										setDeleteEntityTarget({
											tipo: "ENTREGADOR",
											id: activeGearDriver.id,
											nome: activeGearDriver.nome,
											docLabel: activeGearDriver.cpf ? `CPF: ${activeGearDriver.cpf}` : activeGearDriver.email || "Sem CPF"
										});
										setDeleteEntityPwd("");
										setDeleteEntityError(null);
										setDriverGearId(null);
									},
									className: "w-full h-10 px-3.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-left text-xs font-extrabold text-red-700 flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" }), "Excluir entregador (com senha do ADM)"]
								})
							]
						}), driverGearMode === "EDITAR" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: async (e) => {
								e.preventDefault();
								if (!editDriverForm.cidade.trim()) {
									onNotify("err", "A cidade do entregador é obrigatória.");
									return;
								}
								if (await runAdmCall(() => apiFetch(`/api/entregadores/${activeGearDriver.id}`, {
									method: "PATCH",
									body: JSON.stringify(editDriverForm)
								}), "Dados do entregador atualizados!")) setDriverGearMode("MENU");
							},
							className: "space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Nome"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: editDriverForm.nome,
									onChange: (e) => setEditDriverForm((f) => ({
										...f,
										nome: e.target.value
									})),
									className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: "Telefone"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: editDriverForm.telefone,
											onChange: (e) => setEditDriverForm((f) => ({
												...f,
												telefone: e.target.value
											})),
											className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: "CPF"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: editDriverForm.cpf,
											onChange: (e) => setEditDriverForm((f) => ({
												...f,
												cpf: maskCpf(e.target.value)
											})),
											className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: ["Cidade * ", lockedCity ? `(Travada: ${lockedCity})` : ""]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											readOnly: Boolean(lockedCity),
											value: editDriverForm.cidade,
											onChange: (e) => {
												if (lockedCity) {
													onNotify("err", `Você só tem permissão para ${lockedCity}`);
													return;
												}
												setEditDriverForm((f) => ({
													...f,
													cidade: e.target.value
												}));
											},
											className: `w-full h-9 px-3 rounded-lg border border-slate-200 text-xs ${lockedCity ? "bg-slate-100 text-slate-700 cursor-not-allowed" : ""}`
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: "Estado (UF)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											maxLength: 2,
											value: editDriverForm.estado,
											onChange: (e) => setEditDriverForm((f) => ({
												...f,
												estado: e.target.value.toUpperCase()
											})),
											className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs uppercase"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: "Veículo"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: editDriverForm.tipoVeiculo,
											onChange: (e) => setEditDriverForm((f) => ({
												...f,
												tipoVeiculo: e.target.value
											})),
											className: "w-full h-9 px-2 rounded-lg border border-slate-200 text-xs bg-white",
											children: DRIVER_VEHICLE_OPTIONS.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: v.id,
												children: v.label
											}, v.id))
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-bold text-slate-700 mb-1",
											children: "Status"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: editDriverForm.status,
											onChange: (e) => setEditDriverForm((f) => ({
												...f,
												status: e.target.value
											})),
											className: "w-full h-9 px-2 rounded-lg border border-slate-200 text-xs bg-white",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "ONLINE",
													children: "ONLINE"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "OFFLINE",
													children: "OFFLINE"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "RESERVA",
													children: "RESERVA"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "EM_ROTA",
													children: "EM_ROTA"
												})
											]
										})] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Chave PIX"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: editDriverForm.pix,
									onChange: (e) => setEditDriverForm((f) => ({
										...f,
										pix: e.target.value
									})),
									className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2 pt-1",
									children: [isAiStudioEditMode() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setDriverGearMode("MENU"),
										className: "flex-1 h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-700",
										children: "Voltar"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: isWorking,
										className: "flex-1 h-9 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold",
										children: "Salvar Alterações"
									})]
								})
							]
						})]
					})]
				})
			}),
			activeGearCliente && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl max-h-[88vh] flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-white/85",
								children: "Opções do Cliente"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold truncate",
								children: activeGearCliente.nome
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setClientGearId(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-5 space-y-2.5 overflow-y-auto",
						children: clientGearMode === "MENU" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setClientGearMode("PEDIDOS"),
								className: "w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4 text-[#FF6A00]" }), "Ver pedidos dele"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isWorking,
								onClick: () => void runAdmCall(() => apiFetch(`/api/clientes/${activeGearCliente.id}/bloquear`, {
									method: "PATCH",
									body: JSON.stringify({ bloqueado: !activeGearCliente.bloqueado })
								}), activeGearCliente.bloqueado ? `Cliente ${activeGearCliente.nome} desbloqueado!` : `Cliente ${activeGearCliente.nome} bloqueado!`),
								className: `w-full h-10 px-3.5 rounded-lg border text-left text-xs font-extrabold flex items-center gap-2 ${activeGearCliente.bloqueado ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-red-200 bg-red-50 text-red-700"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4" }), activeGearCliente.bloqueado ? "Desbloquear cliente" : "Bloquear cliente"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setNotifyTargetModal({
										open: true,
										portal: "CLIENTE",
										targetId: activeGearCliente.id,
										targetName: activeGearCliente.nome
									});
									setNotifyTitulo("");
									setNotifyMsg("");
								},
								className: "w-full h-10 px-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4 text-[#FF6A00]" }), "Notificar no sininho dele"]
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-h-72 overflow-y-auto space-y-2",
								children: [data.pedidos.filter((p) => p.clienteId === activeGearCliente.id).map((p) => {
									const loja = data.lojas.find((l) => l.id === p.lojaId);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border border-slate-200 rounded-xl p-3 text-xs space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between font-bold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"#",
												p.id,
												" · ",
												loja?.nome || `Loja #${p.lojaId}`
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-num",
												children: formatBRL(p.valorTotal)
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] text-slate-500 flex justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatOrderStatusLabel(p.status, p) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-num",
												children: formatDateTime(p.createdAt)
											})]
										})]
									}, p.id);
								}), data.pedidos.filter((p) => p.clienteId === activeGearCliente.id).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 text-center py-4",
									children: "Este cliente ainda não possui pedidos."
								})]
							}), isAiStudioEditMode() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setClientGearMode("MENU"),
								className: "w-full h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-700",
								children: "Voltar"
							})]
						})
					})]
				})
			}),
			clientCouponTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-bold text-white/85",
							children: "Cupom Individual"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-extrabold",
							children: clientCouponTarget.nome
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setClientCouponTarget(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: async (e) => {
							e.preventDefault();
							if (await runAdmCall(() => apiFetch("/api/cupons", {
								method: "POST",
								body: JSON.stringify({
									codigo: clientCouponForm.codigo.trim().toUpperCase(),
									tipo: clientCouponForm.tipo,
									valor: clientCouponForm.tipo === "FRETE_GRATIS" ? 0 : Number(clientCouponForm.valor) || 0,
									minSubtotal: Number(clientCouponForm.minSubtotal) || 0,
									maxUsos: 1,
									validadeAte: clientCouponForm.validadeAte || null,
									lojaScope: "ALL",
									clienteId: clientCouponTarget.id
								})
							}), `Cupom enviado para ${clientCouponTarget.nome}!`)) setClientCouponTarget(null);
						},
						className: "p-5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-slate-700 mb-1",
								children: "Código do Cupom *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: clientCouponForm.codigo,
								onChange: (e) => setClientCouponForm((f) => ({
									...f,
									codigo: e.target.value.toUpperCase()
								})),
								className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num uppercase"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Tipo de Cupom"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: clientCouponForm.tipo,
										onChange: (e) => setClientCouponForm((f) => ({
											...f,
											tipo: e.target.value
										})),
										className: "w-full h-9 px-2 rounded-lg border border-slate-200 text-xs bg-white",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "PERCENTUAL",
											children: "Porcentagem %"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "FRETE_GRATIS",
											children: "Frete Grátis"
										})]
									})] }),
									clientCouponForm.tipo === "PERCENTUAL" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Desconto (%)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: "1",
										max: "100",
										required: true,
										value: clientCouponForm.valor,
										onChange: (e) => setClientCouponForm((f) => ({
											...f,
											valor: e.target.value
										})),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Pedido Mínimo (R$)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: "0",
										step: "0.01",
										value: clientCouponForm.minSubtotal,
										onChange: (e) => setClientCouponForm((f) => ({
											...f,
											minSubtotal: e.target.value
										})),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-slate-700 mb-1",
										children: "Validade até"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										value: clientCouponForm.validadeAte,
										onChange: (e) => setClientCouponForm((f) => ({
											...f,
											validadeAte: e.target.value
										})),
										className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: isWorking,
								className: "w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold",
								children: ["Enviar Cupom para ", clientCouponTarget.nome]
							})
						]
					})]
				})
			}),
			editPermsColab && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-sm font-extrabold",
							children: ["Permissões — ", editPermsColab.nome]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setEditPermsColab(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2",
							children: ADM_SIDEBAR_TABS.filter((tab) => tab !== "Caixa").map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 px-2.5 py-2 rounded-lg border border-slate-200 text-xs font-bold cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: editPermsSelection.includes(tab),
									onChange: (e) => {
										setEditPermsSelection((prev) => e.target.checked ? [...prev, tab] : prev.filter((item) => item !== tab));
									},
									className: "accent-[#FF6A00]"
								}), tab]
							}, tab))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: isWorking || editPermsSelection.length === 0,
							onClick: async () => {
								if (await runAdmCall(() => apiFetch(`/api/colaboradores/${editPermsColab.id}`, {
									method: "PATCH",
									body: JSON.stringify({ permissoes: editPermsSelection })
								}), "Permissões atualizadas!")) setEditPermsColab(null);
							},
							className: "w-full h-10 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold disabled:opacity-40",
							children: "Salvar Permissões"
						})]
					})]
				})
			}),
			notifyTargetModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-bold text-white/85",
								children: [
									"Enviar no Sininho (",
									notifyTargetModal.portal,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold truncate",
								children: notifyTargetModal.targetName
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setNotifyTargetModal(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: async (e) => {
							e.preventDefault();
							if (await runAdmCall(() => apiFetch("/api/notificacoes", {
								method: "POST",
								body: JSON.stringify({
									portal: notifyTargetModal.portal,
									targetId: notifyTargetModal.targetId,
									titulo: notifyTitulo.trim(),
									mensagem: notifyMsg.trim()
								})
							}), `Notificação enviada para ${notifyTargetModal.targetName}!`)) setNotifyTargetModal(null);
						},
						className: "p-5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-slate-700 mb-1",
								children: "Título *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: notifyTitulo,
								onChange: (e) => setNotifyTitulo(e.target.value),
								placeholder: "Ex: Aviso importante do BTMFood",
								className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-slate-700 mb-1",
								children: "Mensagem *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 3,
								required: true,
								value: notifyMsg,
								onChange: (e) => setNotifyMsg(e.target.value),
								placeholder: "Escreva a mensagem...",
								className: "w-full p-2.5 rounded-lg border border-slate-200 text-xs resize-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: isWorking,
								className: "w-full h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold",
								children: "Enviar no Sininho"
							})
						]
					})]
				})
			}),
			pwdModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/55 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-sm w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-sm font-extrabold flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-white" }), "Confirmação do ADM"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPwdModal(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: async (e) => {
							e.preventDefault();
							setPwdModalError(null);
							setActionBusy(true);
							try {
								await pwdModal.onConfirm(pwdModalInput);
								setPwdModal(null);
							} catch (err) {
								setPwdModalError(err instanceof Error ? err.message : "Senha ADM incorreta.");
							} finally {
								setActionBusy(false);
							}
						},
						className: "p-5 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-extrabold text-slate-900",
							children: pwdModal.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 mt-0.5",
							children: pwdModal.subtitle
						})] }), admPasswordConfigured === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900",
							children: [
								"Você ainda não criou a senha master do ADM. Abra a aba",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Caixa" }),
								" primeiro para criar sua senha."
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
								required: true,
								autoFocus: true,
								value: pwdModalInput,
								onChange: (e) => setPwdModalInput(e.target.value),
								placeholder: "Digite a senha do ADM...",
								className: "w-full h-10 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
							}),
							pwdModalError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-red-600",
								children: pwdModalError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPwdModal(null),
									className: "flex-1 h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-700",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isWorking || !pwdModalInput,
									className: "flex-1 h-9 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold disabled:opacity-40",
									children: pwdModal.confirmLabel
								})]
							})
						] })]
					})]
				})
			}),
			tempPwdDialog && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-sm w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-extrabold",
							children: "Senha Provisória Gerada"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setTempPwdDialog(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-3 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-600",
								children: [
									"Repasse esta senha provisória para ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: tempPwdDialog.label }),
									":"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-slate-50 border border-slate-200 rounded-xl p-3 font-mono-num text-xl font-extrabold tracking-widest text-[#FF6A00]",
								children: tempPwdDialog.password
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										if (navigator.clipboard) {
											navigator.clipboard.writeText(tempPwdDialog.password);
											onNotify("ok", "Senha copiada!");
										}
									},
									className: "flex-1 h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-800 inline-flex items-center justify-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), "Copiar"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setTempPwdDialog(null),
									className: "flex-1 h-9 rounded-lg bg-[#FF6A00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), "Fechar"]
								})]
							})
						]
					})]
				})
			}),
			unreserveConfirmDriver && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/55 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md w-full bg-white rounded-2xl border border-[#FFD6BA] overflow-hidden shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-extrabold",
							children: "Confirmar Liberação da Reserva"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setUnreserveConfirmDriver(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-3.5 h-3.5 rounded-full shrink-0 ${getCityDotClass(unreserveConfirmDriver.cidade)}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-extrabold text-slate-900 truncate",
										children: unreserveConfirmDriver.nome
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-extrabold uppercase text-[#FF6A00]",
										children: [
											"Cidade:",
											" ",
											unreserveConfirmDriver.cidade || "CIDADE NÃO INFORMADA"
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-bold text-slate-800 leading-relaxed",
								children: [
									"Esse entregador é de",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-[#FF6A00] uppercase",
										children: unreserveConfirmDriver.cidade || "CIDADE NÃO INFORMADA"
									}),
									". Você quer tirar ele da reserva para atender",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-[#FF6A00] uppercase",
										children: unreserveConfirmDriver.cidade || "ESSA CIDADE"
									}),
									"?"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isWorking,
									onClick: () => setUnreserveConfirmDriver(null),
									className: "h-10 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-extrabold",
									children: "NÃO"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isWorking,
									onClick: async () => {
										const target = unreserveConfirmDriver;
										if (await runAdmCall(() => apiFetch(`/api/entregadores/${target.id}/status`, {
											method: "PATCH",
											body: JSON.stringify({ status: "ONLINE" })
										}), `${target.nome} tirado da reserva para atender ${target.cidade || "a cidade"}!`)) setUnreserveConfirmDriver(null);
									},
									className: "h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold",
									children: "SIM"
								})]
							})
						]
					})]
				})
			}),
			editingSocio && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/55 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md w-full bg-white rounded-2xl border border-[#FFD6BA] overflow-hidden shadow-2xl max-h-[90vh] flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-5 py-3.5 flex items-center justify-between shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold text-white/85",
								children: "Permissões e Cidade do Sócio"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold truncate",
								children: editingSocio.nome
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setEditingSocio(null),
							className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: async (e) => {
							e.preventDefault();
							if (!editSocioForm.cidadeTravada.trim()) {
								onNotify("err", "Informe a cidade travada do sócio.");
								return;
							}
							if (editSocioForm.permissoes.length === 0) {
								onNotify("err", "Marque pelo menos uma aba para o sócio.");
								return;
							}
							const payload = {
								cidadeTravada: editSocioForm.cidadeTravada.trim(),
								permissoes: editSocioForm.permissoes,
								participacaoPct: Number(editSocioForm.participacaoPct) || 0,
								ativo: editSocioForm.ativo
							};
							if (editSocioForm.password.trim()) {
								const editSocioPwdErr = validateStrongPassword(editSocioForm.password.trim(), {
									cpf: editingSocio.cpfCnpj,
									telefone: editingSocio.telefone
								});
								if (editSocioPwdErr) {
									onNotify("err", editSocioPwdErr);
									return;
								}
								payload.password = editSocioForm.password.trim();
							}
							if (await runAdmCall(() => apiFetch(`/api/socios/${editingSocio.id}`, {
								method: "PATCH",
								body: JSON.stringify(payload)
							}), `Permissões de ${editingSocio.nome} atualizadas!`)) setEditingSocio(null);
						},
						className: "p-5 space-y-3 overflow-y-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-slate-700 mb-1",
								children: "Cidade travada * (só verá esta cidade)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								list: "btmfood-known-cities",
								value: editSocioForm.cidadeTravada,
								onChange: (e) => setEditSocioForm((f) => ({
									...f,
									cidadeTravada: e.target.value
								})),
								className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Participação (%)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: "0",
									max: "100",
									step: "0.5",
									required: true,
									value: editSocioForm.participacaoPct,
									onChange: (e) => setEditSocioForm((f) => ({
										...f,
										participacaoPct: e.target.value
									})),
									className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: "Nova senha (opcional · mín. 8 caracteres)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
									value: editSocioForm.password,
									onChange: (e) => setEditSocioForm((f) => ({
										...f,
										password: e.target.value
									})),
									placeholder: "Deixe vazio para manter",
									className: "w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono-num"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: editSocioForm.ativo,
									onChange: (e) => setEditSocioForm((f) => ({
										...f,
										ativo: e.target.checked
									})),
									className: "accent-[#FF6A00]"
								}), "Sócio com acesso ativo (desmarque para tirar permissão)"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-slate-700 mb-1.5",
								children: "Abas liberadas *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-2",
								children: SOCIO_PERMISSION_TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 px-2.5 py-2 rounded-lg border border-slate-200 text-xs font-bold cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: editSocioForm.permissoes.includes(tab),
										onChange: (e) => {
											setEditSocioForm((f) => ({
												...f,
												permissoes: e.target.checked ? [...f.permissoes, tab] : f.permissoes.filter((item) => item !== tab)
											}));
										},
										className: "accent-[#FF6A00]"
									}), tab]
								}, tab))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setEditingSocio(null),
									className: "flex-1 h-10 rounded-lg border border-slate-200 text-xs font-bold text-slate-700",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isWorking,
									className: "flex-1 h-10 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold disabled:opacity-40",
									children: "Salvar Sócio"
								})]
							})
						]
					})]
				})
			}),
			deleteEntityTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl max-w-md w-full shadow-2xl border border-red-200 overflow-hidden apk-modal-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-5 py-4 bg-red-600 text-white flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold",
									children: deleteEntityTarget.tipo === "CLIENTE" ? "Excluir Cliente (1 por vez)" : deleteEntityTarget.tipo === "LOJA" ? "Excluir Loja (1 por vez)" : "Excluir Entregador (1 por vez)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-white/90 truncate",
									children: [
										deleteEntityTarget.nome,
										" · ",
										deleteEntityTarget.docLabel
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: deleteEntityBusy,
							onClick: () => {
								setDeleteEntityTarget(null);
								setDeleteEntityPwd("");
								setDeleteEntityError(null);
							},
							className: "p-1.5 rounded-lg hover:bg-white/15 shrink-0 disabled:opacity-40 cursor-pointer",
							"aria-label": "Fechar",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: async (e) => {
							e.preventDefault();
							setDeleteEntityError(null);
							if (!deleteEntityPwd.trim()) {
								setDeleteEntityError("Digite a senha do ADM para confirmar a exclusão.");
								return;
							}
							setDeleteEntityBusy(true);
							try {
								await apiFetch(deleteEntityTarget.tipo === "CLIENTE" ? `/api/clientes/${deleteEntityTarget.id}` : deleteEntityTarget.tipo === "LOJA" ? `/api/lojas/${deleteEntityTarget.id}` : `/api/entregadores/${deleteEntityTarget.id}`, {
									method: "DELETE",
									headers: {
										"X-Adm-Password": deleteEntityPwd,
										"X-Confirm-Delete": "true"
									},
									body: JSON.stringify({
										admPassword: deleteEntityPwd,
										confirmDelete: true
									})
								});
								const removedName = deleteEntityTarget.nome;
								const removedTipo = deleteEntityTarget.tipo;
								setDeleteEntityTarget(null);
								setDeleteEntityPwd("");
								setDeleteEntityError(null);
								setAtendimentosResetTick((t) => t + 1);
								writePersistentBootstrapCache(null);
								await onRefresh();
								onNotify("ok", removedTipo === "CLIENTE" ? `Cliente ${removedName} excluído com segurança. Os demais dados do sistema foram mantidos intactos.` : removedTipo === "LOJA" ? `Loja ${removedName} excluída com segurança. Os demais cadastros e dados foram mantidos intactos.` : `Entregador ${removedName} excluído com segurança. Os demais cadastros e dados foram mantidos intactos.`);
							} catch (err) {
								setDeleteEntityError(err instanceof Error ? err.message : "Senha incorreta.");
							} finally {
								setDeleteEntityBusy(false);
							}
						},
						className: "p-5 space-y-4 apk-modal-scroll",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 rounded-xl bg-red-50 border border-red-200 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-extrabold text-red-900 leading-snug",
									children: deleteEntityTarget.tipo === "CLIENTE" ? "Tem certeza que deseja excluir este cliente? Apenas este cadastro será removido e o CPF ficará livre para novo cadastro." : deleteEntityTarget.tipo === "LOJA" ? "Tem certeza que deseja excluir esta loja? Apenas este cadastro será removido — todos os demais usuários e dados financeiros continuam preservados." : "Tem certeza que deseja excluir este entregador? Apenas este cadastro será removido — todos os demais usuários e dados financeiros continuam preservados."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-red-700 font-semibold",
									children: [
										"Cadastro: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: deleteEntityTarget.nome }),
										" ·",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-num",
											children: deleteEntityTarget.docLabel
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-extrabold text-slate-700 mb-1.5",
								children: "Digite a senha do ADM para confirmar a exclusão *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
								required: true,
								autoFocus: true,
								placeholder: "Senha do ADM",
								value: deleteEntityPwd,
								onChange: (e) => {
									setDeleteEntityPwd(e.target.value);
									if (deleteEntityError) setDeleteEntityError(null);
								},
								className: "w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-red-500"
							})] }),
							deleteEntityError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700",
								children: deleteEntityError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2.5 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: deleteEntityBusy,
									onClick: () => {
										setDeleteEntityTarget(null);
										setDeleteEntityPwd("");
										setDeleteEntityError(null);
									},
									className: "flex-1 h-11 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer",
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: deleteEntityBusy || !deleteEntityPwd.trim(),
									className: "flex-1 h-11 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-40 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), deleteEntityBusy ? "Excluindo..." : "Confirmar Exclusão"]
								})]
							})
						]
					})]
				})
			})
		]
	});
};
export { AdmApp };
