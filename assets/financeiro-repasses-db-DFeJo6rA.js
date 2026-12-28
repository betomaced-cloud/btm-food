import { a as getDoc, c as limit, f as query, g as where, m as setDoc, s as getDocs, v as collection, y as doc } from "./vendor-firebase-wIoBt0Tk.js";
import { c as db, d as handleFirestoreError, i as OperationType, o as auth } from "./firebase-DXTm2kW2.js";
import { C as DEFAULT_TAXA_LOJA_APP_PCT, Ht as getPedidoEffectiveTotalCents, Rn as toCents, gt as formatBRL, in as isPedidoConfirmedPaid } from "./btm-CP8UF3uv.js";
// src/lib/financeiro-mensal.ts
var FINANCEIRO_REPASSES_SUBCOLLECTION = "financeiroRepasses";
function normalizeFinanceiroTaxaPct(raw, fallback = DEFAULT_TAXA_LOJA_APP_PCT) {
	const parsed = typeof raw === "string" ? Number(raw.trim().replace(",", ".")) : Number(raw);
	if (!Number.isFinite(parsed) || parsed < 0) return fallback;
	return Math.min(100, Math.round(parsed * 100) / 100);
}
function formatFinanceiroTaxaPct(taxaPct) {
	return String(normalizeFinanceiroTaxaPct(taxaPct)).replace(".", ",");
}
var MONTH_LABELS_PT = [
	"Janeiro",
	"Fevereiro",
	"Março",
	"Abril",
	"Maio",
	"Junho",
	"Julho",
	"Agosto",
	"Setembro",
	"Outubro",
	"Novembro",
	"Dezembro"
];
function buildFinanceiroPeriodKey(year, month) {
	return `${year}-${String(month).padStart(2, "0")}`;
}
function buildRepasseRecordKey(year, month, lojaId) {
	return `${buildFinanceiroPeriodKey(year, month)}__${lojaId}`;
}
function formatFinanceiroMonthLabel(year, month) {
	return `${MONTH_LABELS_PT[Math.max(0, Math.min(11, month - 1))] ?? ""}/${year}`;
}
function formatIsoDateBR(isoDate) {
	const raw = String(isoDate ?? "").trim();
	if (!raw) return "—";
	const match = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
	if (match) return `${match[3]}/${match[2]}/${match[1]}`;
	const d = new Date(raw);
	if (Number.isNaN(d.getTime())) return "—";
	return d.toLocaleDateString("pt-BR");
}
function getTodayIsoDateLocal() {
	const now = /* @__PURE__ */ new Date();
	return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function parseFinanceiroDate(raw) {
	if (!raw) return null;
	if (raw instanceof Date) return Number.isNaN(raw.getTime()) ? null : raw;
	if (typeof raw === "number" && Number.isFinite(raw)) {
		const d = new Date(raw < 0xe8d4a51000 ? raw * 1e3 : raw);
		return Number.isNaN(d.getTime()) ? null : d;
	}
	if (typeof raw === "string") {
		const trimmed = raw.trim();
		if (!trimmed) return null;
		const d = new Date(trimmed);
		return Number.isNaN(d.getTime()) ? null : d;
	}
	if (typeof raw === "object") {
		const obj = raw;
		if (typeof obj.toDate === "function") try {
			const d = obj.toDate();
			return d instanceof Date && !Number.isNaN(d.getTime()) ? d : null;
		} catch {
			return null;
		}
		const sec = typeof obj.seconds === "number" ? obj.seconds : typeof obj._seconds === "number" ? obj._seconds : NaN;
		if (Number.isFinite(sec)) {
			const d = /* @__PURE__ */ new Date(sec * 1e3);
			return Number.isNaN(d.getTime()) ? null : d;
		}
	}
	return null;
}
function getFinanceiroOrderDate(pedido) {
	return parseFinanceiroDate(pedido.createdAt) ?? parseFinanceiroDate(pedido.pagoEm) ?? parseFinanceiroDate(pedido.updatedAt);
}
function isFinanceiroPaidOrder(pedido) {
	if (pedido.status === "CANCELADO" || pedido.status === "REEMBOLSADO" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO") return false;
	return isPedidoConfirmedPaid(pedido);
}
/**
* Regra aprovada:
* - Taxa dinâmica configurada (`taxaLojaAppPct`) incide SOMENTE sobre o subtotal dos produtos (SEM o frete).
* - Repasse da loja = Subtotal dos produtos - Taxa do subtotal.
* - O frete fica separado, não entra na conta da loja.
* - Total que é do ADM (BTM) = Taxa (% do subtotal) + Frete.
*/
function computeFinanceiroOrderSplit(pedido, taxaPct = DEFAULT_TAXA_LOJA_APP_PCT) {
	const safeTaxaPct = normalizeFinanceiroTaxaPct(taxaPct);
	const freteCents = Math.max(0, toCents(pedido.taxaEntrega));
	const rawSubtotalCents = Math.max(0, toCents(pedido.subtotal));
	const effectiveTotalCents = Math.max(0, getPedidoEffectiveTotalCents(pedido));
	const subtotalCents = rawSubtotalCents > 0 ? rawSubtotalCents : Math.max(0, effectiveTotalCents - freteCents);
	const vendidoCents = effectiveTotalCents > 0 ? effectiveTotalCents : subtotalCents + freteCents;
	const taxaCents = Math.round(subtotalCents * safeTaxaPct / 100);
	return {
		subtotalCents,
		vendidoCents,
		taxaCents,
		freteCents,
		repasseCents: Math.max(0, subtotalCents - taxaCents),
		meuTotalCents: taxaCents + freteCents
	};
}
function hasRepasseSnapshot(rec) {
	return Boolean(rec && rec.status === "PAGO" && typeof rec.subtotalCents === "number" && Number.isFinite(rec.subtotalCents) && typeof rec.taxaCents === "number" && Number.isFinite(rec.taxaCents) && typeof rec.repasseCents === "number" && Number.isFinite(rec.repasseCents));
}
function normalizeRepasseDoc(raw, fallbackLojaId, fallbackPeriodKey) {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
	const rec = raw;
	const recLojaIdNum = Number(rec.lojaId);
	const fallbackLojaIdNum = Number(fallbackLojaId);
	const lojaId = Number.isInteger(recLojaIdNum) && recLojaIdNum > 0 ? recLojaIdNum : Number.isInteger(fallbackLojaIdNum) && fallbackLojaIdNum > 0 ? fallbackLojaIdNum : NaN;
	const periodRaw = typeof rec.periodKey === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(rec.periodKey.trim()) ? rec.periodKey.trim() : typeof fallbackPeriodKey === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(fallbackPeriodKey.trim()) ? fallbackPeriodKey.trim() : "";
	let year = Number(rec.year);
	let month = Number(rec.month);
	if ((!Number.isInteger(year) || !Number.isInteger(month)) && periodRaw) {
		const parts = periodRaw.split("-");
		year = Number(parts[0]);
		month = Number(parts[1]);
	}
	if (!Number.isInteger(lojaId) || lojaId <= 0 || !Number.isInteger(year) || year < 2020 || year > 2100 || !Number.isInteger(month) || month < 1 || month > 12) return null;
	const periodKey = buildFinanceiroPeriodKey(year, month);
	const status = rec.status === "PAGO" ? "PAGO" : "PENDENTE";
	const rawPix = typeof rec.dataPix === "string" ? rec.dataPix.trim().slice(0, 10) : "";
	const dataPix = status === "PAGO" && /^\d{4}-\d{2}-\d{2}$/.test(rawPix) ? rawPix : null;
	const optNum = (val) => {
		if (typeof val === "number" && Number.isFinite(val)) return val;
		if (typeof val === "string" && val.trim() !== "") {
			const parsed = Number(val);
			if (Number.isFinite(parsed)) return parsed;
		}
	};
	const optCents = (val) => {
		const n = optNum(val);
		return n !== void 0 ? Math.max(0, Math.round(n)) : void 0;
	};
	const rawTaxaPct = optNum(rec.taxaPct);
	const taxaPct = rawTaxaPct !== void 0 && rawTaxaPct >= 0 && rawTaxaPct <= 100 ? Math.round(rawTaxaPct * 100) / 100 : void 0;
	const pedidosCount = optCents(rec.pedidosCount);
	const subtotalCents = optCents(rec.subtotalCents);
	const vendidoCents = optCents(rec.vendidoCents);
	const taxaCents = optCents(rec.taxaCents);
	const freteCents = optCents(rec.freteCents);
	const repasseCents = optCents(rec.repasseCents);
	const meuTotalCents = optCents(rec.meuTotalCents);
	return {
		lojaId,
		year,
		month,
		periodKey,
		status,
		dataPix,
		updatedAt: typeof rec.updatedAt === "string" ? rec.updatedAt.slice(0, 64) : "",
		...typeof rec.updatedBy === "string" && rec.updatedBy.trim() ? { updatedBy: rec.updatedBy.trim().slice(0, 120) } : {},
		...taxaPct !== void 0 ? { taxaPct } : {},
		...pedidosCount !== void 0 ? { pedidosCount } : {},
		...subtotalCents !== void 0 ? { subtotalCents } : {},
		...vendidoCents !== void 0 ? { vendidoCents } : {},
		...taxaCents !== void 0 ? { taxaCents } : {},
		...freteCents !== void 0 ? { freteCents } : {},
		...repasseCents !== void 0 ? { repasseCents } : {},
		...meuTotalCents !== void 0 ? { meuTotalCents } : {}
	};
}
function getAvailableFinanceiroYears(pedidos, fallbackYear = (/* @__PURE__ */ new Date()).getFullYear()) {
	const years = /* @__PURE__ */ new Set([fallbackYear]);
	for (const p of pedidos) {
		const d = getFinanceiroOrderDate(p);
		if (d) {
			const y = d.getFullYear();
			if (y >= 2020 && y <= 2100) years.add(y);
		}
	}
	return Array.from(years).sort((a, b) => b - a);
}
function buildFinanceiroMensalReport(params) {
	const { lojas, pedidos, repassesMap, year, month } = params;
	const activeTaxaPct = normalizeFinanceiroTaxaPct(params.taxaPct);
	const lojaMap = /* @__PURE__ */ new Map();
	for (const l of lojas) lojaMap.set(Number(l.id), l);
	const acc = /* @__PURE__ */ new Map();
	for (const p of pedidos) {
		if (!isFinanceiroPaidOrder(p)) continue;
		const d = getFinanceiroOrderDate(p);
		if (!d) continue;
		if (d.getFullYear() !== year || d.getMonth() + 1 !== month) continue;
		const orderLojaId = Number(p.lojaId);
		if (!Number.isInteger(orderLojaId) || orderLojaId <= 0) continue;
		const split = computeFinanceiroOrderSplit(p, activeTaxaPct);
		const cur = acc.get(orderLojaId) ?? {
			pedidosCount: 0,
			subtotalCents: 0,
			vendidoCents: 0,
			freteCents: 0
		};
		cur.pedidosCount += 1;
		cur.subtotalCents += split.subtotalCents;
		cur.vendidoCents += split.vendidoCents;
		cur.freteCents += split.freteCents;
		acc.set(orderLojaId, cur);
	}
	const rows = [];
	for (const [lojaId, sums] of acc.entries()) {
		const loja = lojaMap.get(lojaId);
		const rec = repassesMap[buildRepasseRecordKey(year, month, lojaId)];
		const status = rec?.status === "PAGO" ? "PAGO" : "PENDENTE";
		if (hasRepasseSnapshot(rec)) {
			const snapFrete = rec.freteCents ?? sums.freteCents;
			const snapTaxa = rec.taxaCents;
			const snapSubtotal = rec.subtotalCents;
			const snapVendido = rec.vendidoCents ?? snapSubtotal + snapFrete;
			const snapRepasse = rec.repasseCents;
			const snapMeuTotal = rec.meuTotalCents ?? snapTaxa + snapFrete;
			const snapTaxaPct = rec.taxaPct !== void 0 ? normalizeFinanceiroTaxaPct(rec.taxaPct, activeTaxaPct) : snapSubtotal > 0 ? Math.round(snapTaxa / snapSubtotal * 1e4) / 100 : activeTaxaPct;
			rows.push({
				lojaId,
				lojaNome: loja?.nome || `Loja #${lojaId}`,
				cidade: loja?.cidade || "",
				taxaPct: snapTaxaPct,
				pedidosCount: rec.pedidosCount ?? sums.pedidosCount,
				subtotalCents: snapSubtotal,
				vendidoCents: snapVendido,
				taxaCents: snapTaxa,
				freteCents: snapFrete,
				repasseCents: snapRepasse,
				meuTotalCents: snapMeuTotal,
				status,
				dataPix: rec.dataPix ?? null,
				snapshotSalvo: true
			});
		} else {
			const taxaCents = Math.round(sums.subtotalCents * activeTaxaPct / 100);
			const repasseCents = Math.max(0, sums.subtotalCents - taxaCents);
			const meuTotalCents = taxaCents + sums.freteCents;
			rows.push({
				lojaId,
				lojaNome: loja?.nome || `Loja #${lojaId}`,
				cidade: loja?.cidade || "",
				taxaPct: activeTaxaPct,
				pedidosCount: sums.pedidosCount,
				subtotalCents: sums.subtotalCents,
				vendidoCents: sums.vendidoCents,
				taxaCents,
				freteCents: sums.freteCents,
				repasseCents,
				meuTotalCents,
				status,
				dataPix: status === "PAGO" ? rec?.dataPix ?? null : null,
				snapshotSalvo: false
			});
		}
	}
	rows.sort((a, b) => {
		if (b.subtotalCents !== a.subtotalCents) return b.subtotalCents - a.subtotalCents;
		return a.lojaNome.localeCompare(b.lojaNome, "pt-BR");
	});
	const totals = rows.reduce((sum, r) => ({
		pedidosCount: sum.pedidosCount + r.pedidosCount,
		subtotalCents: sum.subtotalCents + r.subtotalCents,
		vendidoCents: sum.vendidoCents + r.vendidoCents,
		taxaCents: sum.taxaCents + r.taxaCents,
		freteCents: sum.freteCents + r.freteCents,
		repasseCents: sum.repasseCents + r.repasseCents,
		meuTotalCents: sum.meuTotalCents + r.meuTotalCents,
		pagoCount: sum.pagoCount + (r.status === "PAGO" ? 1 : 0),
		pendenteCount: sum.pendenteCount + (r.status === "PENDENTE" ? 1 : 0)
	}), {
		pedidosCount: 0,
		subtotalCents: 0,
		vendidoCents: 0,
		taxaCents: 0,
		freteCents: 0,
		repasseCents: 0,
		meuTotalCents: 0,
		pagoCount: 0,
		pendenteCount: 0
	});
	return {
		year,
		month,
		periodKey: buildFinanceiroPeriodKey(year, month),
		label: formatFinanceiroMonthLabel(year, month),
		taxaPct: activeTaxaPct,
		rows,
		totals
	};
}
function buildLojaFinanceiroMensalHistory(params) {
	const { lojaId, pedidos, repassesMap } = params;
	const activeTaxaPct = normalizeFinanceiroTaxaPct(params.taxaPct);
	const safeLojaId = Number(lojaId);
	const now = /* @__PURE__ */ new Date();
	const curY = params.currentYear ?? now.getFullYear();
	const curM = params.currentMonth ?? now.getMonth() + 1;
	const byPeriod = /* @__PURE__ */ new Map();
	byPeriod.set(buildFinanceiroPeriodKey(curY, curM), {
		year: curY,
		month: curM,
		pedidosCount: 0,
		subtotalCents: 0,
		vendidoCents: 0,
		freteCents: 0
	});
	for (const p of pedidos) {
		if (Number(p.lojaId) !== safeLojaId) continue;
		if (!isFinanceiroPaidOrder(p)) continue;
		const d = getFinanceiroOrderDate(p);
		if (!d) continue;
		const y = d.getFullYear();
		const m = d.getMonth() + 1;
		const key = buildFinanceiroPeriodKey(y, m);
		const split = computeFinanceiroOrderSplit(p, activeTaxaPct);
		const cur = byPeriod.get(key) ?? {
			year: y,
			month: m,
			pedidosCount: 0,
			subtotalCents: 0,
			vendidoCents: 0,
			freteCents: 0
		};
		cur.pedidosCount += 1;
		cur.subtotalCents += split.subtotalCents;
		cur.vendidoCents += split.vendidoCents;
		cur.freteCents += split.freteCents;
		byPeriod.set(key, cur);
	}
	return Array.from(byPeriod.entries()).sort((a, b) => b[0].localeCompare(a[0])).map(([periodKey, item]) => {
		const rec = repassesMap[buildRepasseRecordKey(item.year, item.month, safeLojaId)];
		const status = rec?.status === "PAGO" ? "PAGO" : "PENDENTE";
		if (hasRepasseSnapshot(rec)) {
			const snapFrete = rec.freteCents ?? item.freteCents;
			const snapSubtotal = rec.subtotalCents;
			const snapTaxa = rec.taxaCents;
			const snapVendido = rec.vendidoCents ?? snapSubtotal + snapFrete;
			const snapRepasse = rec.repasseCents;
			const snapTaxaPct = rec.taxaPct !== void 0 ? normalizeFinanceiroTaxaPct(rec.taxaPct, activeTaxaPct) : snapSubtotal > 0 ? Math.round(snapTaxa / snapSubtotal * 1e4) / 100 : activeTaxaPct;
			return {
				year: item.year,
				month: item.month,
				periodKey,
				label: formatFinanceiroMonthLabel(item.year, item.month),
				taxaPct: snapTaxaPct,
				pedidosCount: rec.pedidosCount ?? item.pedidosCount,
				subtotalCents: snapSubtotal,
				vendidoCents: snapVendido,
				taxaCents: snapTaxa,
				freteCents: snapFrete,
				repasseCents: snapRepasse,
				status,
				dataPix: rec.dataPix ?? null,
				snapshotSalvo: true
			};
		}
		const taxaCents = Math.round(item.subtotalCents * activeTaxaPct / 100);
		const repasseCents = Math.max(0, item.subtotalCents - taxaCents);
		return {
			year: item.year,
			month: item.month,
			periodKey,
			label: formatFinanceiroMonthLabel(item.year, item.month),
			taxaPct: activeTaxaPct,
			pedidosCount: item.pedidosCount,
			subtotalCents: item.subtotalCents,
			vendidoCents: item.vendidoCents,
			taxaCents,
			freteCents: item.freteCents,
			repasseCents,
			status,
			dataPix: status === "PAGO" ? rec?.dataPix ?? null : null,
			snapshotSalvo: false
		};
	});
}
function csvCell(v) {
	const s = String(v ?? "");
	if (s.includes(";") || s.includes("\"") || s.includes("\n")) return `"${s.replace(/"/g, "\"\"")}"`;
	return s;
}
function fmtCsvMoney(cents) {
	return (cents / 100).toFixed(2).replace(".", ",");
}
function buildFinanceiroCsvContent(report) {
	const taxaLabel = formatFinanceiroTaxaPct(report.taxaPct);
	const lines = [[`Relatório Financeiro BTMFood - ${report.label} (Taxa padrão: ${taxaLabel}%)`].map(csvCell).join(";"), [
		"Loja",
		"ID Loja",
		"Pedidos Pagos",
		"Subtotal Produtos (R$)",
		`Taxa BTM (%)`,
		`Taxa BTM (R$)`,
		"Frete Separado (R$)",
		"Total que Entrou (R$)",
		"Repasse Loja (R$)",
		"Total BTM Taxa+Frete (R$)",
		"Status do Repasse",
		"Data do Pix"
	].map(csvCell).join(";")];
	for (const r of report.rows) lines.push([
		r.lojaNome,
		`#${r.lojaId}`,
		r.pedidosCount,
		fmtCsvMoney(r.subtotalCents),
		`${formatFinanceiroTaxaPct(r.taxaPct)}%`,
		fmtCsvMoney(r.taxaCents),
		fmtCsvMoney(r.freteCents),
		fmtCsvMoney(r.vendidoCents),
		fmtCsvMoney(r.repasseCents),
		fmtCsvMoney(r.meuTotalCents),
		r.status === "PAGO" ? "Pago" : "Pendente",
		r.status === "PAGO" ? formatIsoDateBR(r.dataPix) : ""
	].map(csvCell).join(";"));
	const t = report.totals;
	lines.push([
		"TOTAL",
		t.pedidosCount,
		fmtCsvMoney(t.subtotalCents),
		fmtCsvMoney(t.taxaCents),
		fmtCsvMoney(t.freteCents),
		fmtCsvMoney(t.vendidoCents),
		fmtCsvMoney(t.repasseCents),
		fmtCsvMoney(t.meuTotalCents),
		`${t.pagoCount} paga(s) / ${t.pendenteCount} pendente(s)`,
		""
	].map(csvCell).join(";"));
	return `\uFEFF${lines.join("\r\n")}`;
}
function exportFinanceiroExcel(report) {
	const csv = buildFinanceiroCsvContent(report);
	const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = `Financeiro_BTMFood_${report.periodKey}.csv`;
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	window.setTimeout(() => URL.revokeObjectURL(url), 4e3);
}
var HELVETICA_WIDTHS = {
	" ": 278,
	"!": 278,
	"\"": 355,
	"#": 556,
	"$": 556,
	"%": 889,
	"&": 667,
	"'": 191,
	"(": 333,
	")": 333,
	"*": 389,
	"+": 584,
	",": 278,
	"-": 333,
	".": 278,
	"/": 278,
	"0": 556,
	"1": 556,
	"2": 556,
	"3": 556,
	"4": 556,
	"5": 556,
	"6": 556,
	"7": 556,
	"8": 556,
	"9": 556,
	":": 278,
	";": 278,
	"<": 584,
	"=": 584,
	">": 584,
	"?": 556,
	"@": 1015,
	"A": 667,
	"B": 667,
	"C": 722,
	"D": 722,
	"E": 667,
	"F": 611,
	"G": 778,
	"H": 722,
	"I": 278,
	"J": 500,
	"K": 667,
	"L": 556,
	"M": 833,
	"N": 722,
	"O": 778,
	"P": 667,
	"Q": 778,
	"R": 722,
	"S": 667,
	"T": 611,
	"U": 722,
	"V": 667,
	"W": 944,
	"X": 667,
	"Y": 667,
	"Z": 611,
	"[": 278,
	"\\": 278,
	"]": 278,
	"^": 469,
	"_": 556,
	"a": 556,
	"b": 556,
	"c": 500,
	"d": 556,
	"e": 556,
	"f": 278,
	"g": 556,
	"h": 556,
	"i": 222,
	"j": 222,
	"k": 500,
	"l": 222,
	"m": 833,
	"n": 556,
	"o": 556,
	"p": 556,
	"q": 556,
	"r": 333,
	"s": 500,
	"t": 278,
	"u": 556,
	"v": 500,
	"w": 722,
	"x": 500,
	"y": 500,
	"z": 500,
	"|": 260,
	"ª": 370,
	"º": 365,
	"À": 667,
	"Á": 667,
	"Â": 667,
	"Ã": 667,
	"Ç": 722,
	"É": 667,
	"Ê": 667,
	"Í": 278,
	"Ó": 778,
	"Ô": 778,
	"Õ": 778,
	"Ú": 722,
	"à": 556,
	"á": 556,
	"â": 556,
	"ã": 556,
	"ç": 500,
	"é": 556,
	"ê": 556,
	"í": 222,
	"ó": 556,
	"ô": 556,
	"õ": 556,
	"ú": 556
};
function encodePdfWinAnsi(text) {
	let out = "";
	for (let i = 0; i < text.length; i += 1) {
		const code = text.charCodeAt(i);
		if (code === 92) out += "\\\\";
		else if (code === 40) out += "\\(";
		else if (code === 41) out += "\\)";
		else if (code >= 32 && code <= 126) out += text[i];
		else if (code >= 160 && code <= 255) out += `\\${code.toString(8).padStart(3, "0")}`;
		else if (code === 8211 || code === 8212 || code === 8722) out += "-";
		else if (code === 8220 || code === 8221) out += "\"";
		else if (code === 8216 || code === 8217) out += "'";
		else if (code === 8226 || code === 183) out += "-";
		else out += " ";
	}
	return out;
}
function measurePdfText(text, size, bold = false) {
	let units = 0;
	for (let i = 0; i < text.length; i += 1) units += HELVETICA_WIDTHS[text[i]] ?? 556;
	return units / 1e3 * size * (bold ? 1.06 : 1.01);
}
function truncateToWidth(text, maxW, size, bold = false) {
	if (measurePdfText(text, size, bold) <= maxW) return text;
	let out = text;
	while (out.length > 3 && measurePdfText(`${out}...`, size, bold) > maxW) out = out.slice(0, -1);
	return `${out}...`;
}
function buildFinanceiroPdfBytes(report) {
	const pageW = 841.89;
	const pageH = 595.28;
	const marginX = 34;
	const tableW = 773.89;
	const emittedStr = (/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR");
	const cols = [
		{
			key: "loja",
			label: "Loja",
			w: 196,
			align: "left"
		},
		{
			key: "subtotal",
			label: "Subtotal Prod.",
			w: 100,
			align: "right"
		},
		{
			key: "taxa",
			label: `Taxa (${formatFinanceiroTaxaPct(report.taxaPct)}%)`,
			w: 86,
			align: "right"
		},
		{
			key: "frete",
			label: "Frete (sep.)",
			w: 86,
			align: "right"
		},
		{
			key: "repasse",
			label: "Repasse Loja",
			w: 104,
			align: "right"
		},
		{
			key: "status",
			label: "Status",
			w: 96,
			align: "center"
		},
		{
			key: "dataPix",
			label: "Data do Pix",
			w: 105.88999999999999,
			align: "center"
		}
	];
	const colX = [];
	let cx = marginX;
	for (const c of cols) {
		colX.push(cx);
		cx += c.w;
	}
	const drawCellText = (text, colIdx, y, size, bold, color = "0.1 0.1 0.1") => {
		const col = cols[colIdx];
		const pad = 6;
		const clipped = truncateToWidth(text, col.w - 12, size, bold);
		const tw = measurePdfText(clipped, size, bold);
		let x = colX[colIdx] + pad;
		if (col.align === "right") x = colX[colIdx] + col.w - pad - tw;
		else if (col.align === "center") x = colX[colIdx] + (col.w - tw) / 2;
		return `BT /${bold ? "F2" : "F1"} ${size} Tf ${color} rg 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${encodePdfWinAnsi(clipped)}) Tj 0 0 0 rg ET\n`;
	};
	const drawHeader = (pageIndex) => {
		let s = "";
		s += `1 0.416 0 rg ${marginX} ${553.28.toFixed(2)} ${tableW.toFixed(2)} 4 re f 0 0 0 rg\n`;
		s += `BT /F2 15 Tf 0.08 0.09 0.11 rg 1 0 0 1 ${marginX} ${531.28.toFixed(2)} Tm (${encodePdfWinAnsi(`BTMFood - Relatório Financeiro (${report.label})`)}) Tj ET\n`;
		s += `BT /F1 8.5 Tf 0.35 0.39 0.45 rg 1 0 0 1 ${marginX} ${517.28.toFixed(2)} Tm (${encodePdfWinAnsi(`Emitido em ${emittedStr} | Só pedidos pagos | Repasse = Subtotal dos produtos - ${formatFinanceiroTaxaPct(report.taxaPct)}% (frete separado)`)}) Tj ET\n`;
		let y = 499.28;
		if (pageIndex === 0) {
			const boxW = 753.89 / 3;
			const boxH = 44;
			const boxY = y - boxH;
			[
				{
					title: "TOTAL QUE ENTROU (SUBTOTAL + FRETE)",
					value: formatBRL(report.totals.vendidoCents / 100),
					sub: `${report.totals.pedidosCount} pedido(s) · Subtotal ${formatBRL(report.totals.subtotalCents / 100)}`,
					bg: "0.97 0.98 0.99",
					border: "0.82 0.85 0.89",
					valColor: "0.07 0.09 0.14"
				},
				{
					title: "TOTAL DE REPASSE (LOJAS)",
					value: formatBRL(report.totals.repasseCents / 100),
					sub: `${report.totals.pagoCount} paga(s) · ${report.totals.pendenteCount} pendente(s)`,
					bg: "0.93 0.99 0.96",
					border: "0.65 0.91 0.78",
					valColor: "0.02 0.47 0.34"
				},
				{
					title: `TOTAL BTM (TAXA ${formatFinanceiroTaxaPct(report.taxaPct)}% + FRETE)`,
					value: formatBRL(report.totals.meuTotalCents / 100),
					sub: `Taxa ${formatBRL(report.totals.taxaCents / 100)} + Frete ${formatBRL(report.totals.freteCents / 100)}`,
					bg: "1 0.96 0.93",
					border: "1 0.84 0.73",
					valColor: "0.85 0.33 0.0"
				}
			].forEach((k, idx) => {
				const bx = marginX + idx * 261.2966666666666;
				s += `${k.bg} rg ${k.border} RG 0.8 w ${bx.toFixed(2)} ${boxY.toFixed(2)} ${boxW.toFixed(2)} ${boxH} re B 0 0 0 rg\n`;
				s += `BT /F2 7 Tf 0.35 0.39 0.45 rg 1 0 0 1 ${(bx + 10).toFixed(2)} ${(boxY + 30).toFixed(2)} Tm (${encodePdfWinAnsi(k.title)}) Tj ET\n`;
				s += `BT /F2 13 Tf ${k.valColor} rg 1 0 0 1 ${(bx + 10).toFixed(2)} ${(boxY + 14).toFixed(2)} Tm (${encodePdfWinAnsi(k.value)}) Tj ET\n`;
				s += `BT /F1 7 Tf 0.4 0.44 0.5 rg 1 0 0 1 ${(bx + 10).toFixed(2)} ${(boxY + 5).toFixed(2)} Tm (${encodePdfWinAnsi(k.sub)}) Tj ET\n`;
			});
			y = boxY - 14;
		}
		const hdrH = 22;
		const hdrY = y - hdrH;
		s += `0.06 0.09 0.16 rg ${marginX} ${hdrY.toFixed(2)} ${tableW.toFixed(2)} ${hdrH} re f 0 0 0 rg\n`;
		cols.forEach((c, idx) => {
			s += drawCellText(c.label, idx, hdrY + 7.5, 8.2, true, "1 1 1");
		});
		return {
			stream: s,
			y: hdrY
		};
	};
	const pages = [];
	let pageState = drawHeader(0);
	const rowH = 20;
	const bottomLimit = 52;
	if (report.rows.length === 0) {
		const ry = pageState.y - 28;
		pageState.stream += `0.98 0.98 0.99 rg ${marginX} ${ry.toFixed(2)} ${tableW.toFixed(2)} 28 re f\n`;
		pageState.stream += `BT /F1 9 Tf 0.4 0.44 0.5 rg 1 0 0 1 ${46 .toFixed(2)} ${(ry + 10).toFixed(2)} Tm (${encodePdfWinAnsi(`Nenhum pedido pago encontrado em ${report.label}.`)}) Tj ET\n`;
		pageState.y = ry;
	} else report.rows.forEach((r, idx) => {
		if (pageState.y - rowH < 72) {
			pages.push(pageState.stream);
			pageState = drawHeader(pages.length);
		}
		const ry = pageState.y - rowH;
		if (idx % 2 === 1) pageState.stream += `0.97 0.98 0.99 rg ${marginX} ${ry.toFixed(2)} ${tableW.toFixed(2)} ${rowH} re f\n`;
		pageState.stream += `0.88 0.9 0.92 RG 0.4 w ${marginX} ${ry.toFixed(2)} m ${807.89.toFixed(2)} ${ry.toFixed(2)} l S\n`;
		pageState.stream += drawCellText(`${r.lojaNome} #${r.lojaId}`, 0, ry + 6.5, 8, true, "0.1 0.12 0.16");
		pageState.stream += drawCellText(formatBRL(r.subtotalCents / 100), 1, ry + 6.5, 8.2, false);
		pageState.stream += drawCellText(r.taxaPct !== report.taxaPct ? `${formatBRL(r.taxaCents / 100)} (${formatFinanceiroTaxaPct(r.taxaPct)}%)` : formatBRL(r.taxaCents / 100), 2, ry + 6.5, r.taxaPct !== report.taxaPct ? 7.4 : 8.2, false, "0.85 0.33 0.0");
		pageState.stream += drawCellText(formatBRL(r.freteCents / 100), 3, ry + 6.5, 8.2, false);
		pageState.stream += drawCellText(formatBRL(r.repasseCents / 100), 4, ry + 6.5, 8.2, true, "0.02 0.47 0.34");
		pageState.stream += drawCellText(r.status === "PAGO" ? "Pago" : "Pendente", 5, ry + 6.5, 8, true, r.status === "PAGO" ? "0.02 0.47 0.34" : "0.72 0.38 0.0");
		pageState.stream += drawCellText(r.status === "PAGO" ? formatIsoDateBR(r.dataPix) : "-", 6, ry + 6.5, 8, false);
		pageState.y = ry;
	});
	if (pageState.y - 26 < bottomLimit) {
		pages.push(pageState.stream);
		pageState = drawHeader(pages.length);
	}
	const ty = pageState.y - 24;
	pageState.stream += `1 0.96 0.93 rg 1 0.416 0 RG 1 w ${marginX} ${ty.toFixed(2)} ${tableW.toFixed(2)} 24 re B 0 0 0 rg\n`;
	pageState.stream += drawCellText(`TOTAL (${report.rows.length} loja${report.rows.length === 1 ? "" : "s"})`, 0, ty + 8, 8.6, true, "0.07 0.09 0.14");
	pageState.stream += drawCellText(formatBRL(report.totals.subtotalCents / 100), 1, ty + 8, 8.5, true, "0.07 0.09 0.14");
	pageState.stream += drawCellText(formatBRL(report.totals.taxaCents / 100), 2, ty + 8, 8.5, true, "0.85 0.33 0.0");
	pageState.stream += drawCellText(formatBRL(report.totals.freteCents / 100), 3, ty + 8, 8.5, true, "0.07 0.09 0.14");
	pageState.stream += drawCellText(formatBRL(report.totals.repasseCents / 100), 4, ty + 8, 8.5, true, "0.02 0.47 0.34");
	pageState.stream += drawCellText(`BTM: ${formatBRL(report.totals.meuTotalCents / 100)}`, 5, ty + 8, 7.8, true, "0.85 0.33 0.0");
	pageState.stream += drawCellText(`${report.totals.pagoCount}P / ${report.totals.pendenteCount}Pd`, 6, ty + 8, 7.6, true, "0.35 0.39 0.45");
	pages.push(pageState.stream);
	const objects = [];
	const pageObjNums = pages.map((_, i) => 5 + i * 2);
	objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
	objects.push(`2 0 obj\n<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(" ")}] /Count ${pageObjNums.length} >>\nendobj\n`);
	objects.push("3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n");
	objects.push("4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n");
	for (let i = 0; i < pages.length; i += 1) {
		const pageNum = 5 + i * 2;
		const contentNum = 6 + i * 2;
		const footer = `BT /F1 7.5 Tf 0.4 0.44 0.5 rg 1 0 0 1 ${marginX} 22 Tm (${encodePdfWinAnsi(`BTMFood - Financeiro Mensal (${report.label}) | Total que entrou: ${formatBRL(report.totals.vendidoCents / 100)} | Total repasse: ${formatBRL(report.totals.repasseCents / 100)} | Total BTM (taxa + frete): ${formatBRL(report.totals.meuTotalCents / 100)} | Página ${i + 1} de ${pages.length}`)}) Tj 0 0 0 rg ET\n`;
		const fullStream = pages[i] + footer;
		objects.push(`${pageNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentNum} 0 R >>\nendobj\n`);
		objects.push(`${contentNum} 0 obj\n<< /Length ${fullStream.length} >>\nstream\n${fullStream}endstream\nendobj\n`);
	}
	let pdf = "%PDF-1.4\n";
	const offsets = [0];
	for (const obj of objects) {
		offsets.push(pdf.length);
		pdf += obj;
	}
	const xrefOffset = pdf.length;
	pdf += `xref\n0 ${objects.length + 1}\n`;
	pdf += "0000000000 65535 f \n";
	for (let i = 1; i < offsets.length; i += 1) pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
	pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
	const bytes = new Uint8Array(pdf.length);
	for (let i = 0; i < pdf.length; i += 1) bytes[i] = pdf.charCodeAt(i) & 255;
	return bytes;
}
function exportFinanceiroPdf(report) {
	const bytes = buildFinanceiroPdfBytes(report);
	const pdfBuffer = new ArrayBuffer(bytes.byteLength);
	new Uint8Array(pdfBuffer).set(bytes);
	const blob = new Blob([pdfBuffer], { type: "application/pdf" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = `Financeiro_BTMFood_${report.periodKey}.pdf`;
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	window.setTimeout(() => URL.revokeObjectURL(url), 4e3);
}
function buildLojaFinanceiroPdfBytes(params) {
	const { lojaId, lojaNome, row } = params;
	const pageW = 595.28;
	const pageH = 841.89;
	const marginX = 42;
	const contentW = 511.28;
	const emittedStr = (/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR");
	const storeTitle = lojaNome ? `${lojaNome} (#${lojaId})` : `Loja #${lojaId}`;
	const taxaLabel = formatFinanceiroTaxaPct(row.taxaPct);
	const statusLabel = row.status === "PAGO" ? "Pago" : "Pendente";
	const pixDateLabel = row.status === "PAGO" ? formatIsoDateBR(row.dataPix) : "-";
	let s = "";
	s += `1 0.416 0 rg ${marginX} ${795.89.toFixed(2)} ${contentW.toFixed(2)} 5 re f 0 0 0 rg\n`;
	s += `BT /F2 17 Tf 0.08 0.09 0.11 rg 1 0 0 1 ${marginX} ${767.89.toFixed(2)} Tm (${encodePdfWinAnsi("BTMFood - Fechamento Mensal da Loja")}) Tj ET\n`;
	s += `BT /F2 12 Tf 0.85 0.33 0 rg 1 0 0 1 ${marginX} ${747.89.toFixed(2)} Tm (${encodePdfWinAnsi(truncateToWidth(`${storeTitle} - ${row.label}`, contentW, 12, true))}) Tj ET\n`;
	s += `BT /F1 9 Tf 0.35 0.39 0.45 rg 1 0 0 1 ${marginX} ${731.89.toFixed(2)} Tm (${encodePdfWinAnsi(`Emitido em ${emittedStr} | Apenas pedidos pagos | Taxa (${taxaLabel}%) sobre subtotal dos produtos`)}) Tj ET\n`;
	s += `0.88 0.9 0.92 RG 0.8 w ${marginX} ${719.89.toFixed(2)} m ${553.28.toFixed(2)} ${719.89.toFixed(2)} l S\n`;
	let y = 697.89;
	const hdrH = 26;
	s += `0.06 0.09 0.16 rg ${marginX} ${(y - hdrH).toFixed(2)} ${contentW.toFixed(2)} ${hdrH} re f 0 0 0 rg\n`;
	s += `BT /F2 9.5 Tf 1 1 1 rg 1 0 0 1 ${54 .toFixed(2)} ${(y - 16.5).toFixed(2)} Tm (${encodePdfWinAnsi(`Resumo do Fechamento - ${row.label}`)}) Tj ET\n`;
	y -= hdrH;
	const lines = [
		{
			label: "Loja / ID",
			value: storeTitle,
			bold: true
		},
		{
			label: "Período de referência",
			value: row.label
		},
		{
			label: "Pedidos pagos no mês",
			value: String(row.pedidosCount)
		},
		{
			label: "Subtotal dos produtos",
			value: formatBRL(row.subtotalCents / 100),
			bold: true
		},
		{
			label: `Taxa BTM (${taxaLabel}% sobre subtotal)`,
			value: `- ${formatBRL(row.taxaCents / 100)}`,
			color: "0.85 0.33 0.0"
		},
		{
			label: `Repasse da loja (Subtotal - ${taxaLabel}%)`,
			value: formatBRL(row.repasseCents / 100),
			color: "0.02 0.47 0.34",
			bg: "0.93 0.99 0.96",
			bold: true
		},
		{
			label: "Status do Pix",
			value: statusLabel,
			color: row.status === "PAGO" ? "0.02 0.47 0.34" : "0.72 0.38 0.0",
			bold: true
		},
		{
			label: "Data do Pix",
			value: pixDateLabel
		}
	];
	const rowH = 30;
	lines.forEach((item, idx) => {
		const ry = y - rowH;
		const bg = item.bg ?? (idx % 2 === 1 ? "0.97 0.98 0.99" : "1 1 1");
		s += `${bg} rg 0.85 0.88 0.91 RG 0.6 w ${marginX} ${ry.toFixed(2)} ${contentW.toFixed(2)} ${rowH} re B 0 0 0 rg\n`;
		const valColor = item.color ?? "0.08 0.09 0.12";
		const fontVal = item.bold ? "F2" : "F1";
		const clippedVal = truncateToWidth(item.value, contentW * .46, 10, Boolean(item.bold));
		const valW = measurePdfText(clippedVal, 10, Boolean(item.bold));
		s += `BT /${item.bold ? "F2" : "F1"} 9.5 Tf 0.25 0.29 0.35 rg 1 0 0 1 ${54 .toFixed(2)} ${(ry + 11).toFixed(2)} Tm (${encodePdfWinAnsi(item.label)}) Tj ET\n`;
		s += `BT /${fontVal} 10 Tf ${valColor} rg 1 0 0 1 ${(541.28 - valW).toFixed(2)} ${(ry + 11).toFixed(2)} Tm (${encodePdfWinAnsi(clippedVal)}) Tj ET\n`;
		y = ry;
	});
	const noteY = y - 62;
	s += `1 0.97 0.94 rg 1 0.84 0.73 RG 0.8 w ${marginX} ${noteY.toFixed(2)} ${contentW.toFixed(2)} 44 re B 0 0 0 rg\n`;
	s += `BT /F2 8.5 Tf 0.76 0.29 0.0 rg 1 0 0 1 ${54 .toFixed(2)} ${(noteY + 27).toFixed(2)} Tm (${encodePdfWinAnsi("Observação importante:")}) Tj ET\n`;
	s += `BT /F1 8 Tf 0.35 0.39 0.45 rg 1 0 0 1 ${54 .toFixed(2)} ${(noteY + 13).toFixed(2)} Tm (${encodePdfWinAnsi(`Este documento exibe apenas o fechamento mensal de ${row.label}. Repasses já marcados como Pago não são recalculados.`)}) Tj ET\n`;
	s += `BT /F1 8 Tf 0.45 0.49 0.55 rg 1 0 0 1 ${marginX} 28 Tm (${encodePdfWinAnsi(`BTMFood - ${storeTitle} | Fechamento ${row.label} | Página 1 de 1`)}) Tj ET\n`;
	const objects = [
		"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
		"2 0 obj\n<< /Type /Pages /Kids [5 0 R] /Count 1 >>\nendobj\n",
		"3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n",
		"4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n",
		`5 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents 6 0 R >>\nendobj\n`,
		`6 0 obj\n<< /Length ${s.length} >>\nstream\n${s}endstream\nendobj\n`
	];
	let pdf = "%PDF-1.4\n";
	const offsets = [0];
	for (const obj of objects) {
		offsets.push(pdf.length);
		pdf += obj;
	}
	const xrefOffset = pdf.length;
	pdf += `xref\n0 ${objects.length + 1}\n`;
	pdf += "0000000000 65535 f \n";
	for (let i = 1; i < offsets.length; i += 1) pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
	pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
	const bytes = new Uint8Array(pdf.length);
	for (let i = 0; i < pdf.length; i += 1) bytes[i] = pdf.charCodeAt(i) & 255;
	return bytes;
}
function exportLojaFinanceiroPdf(params) {
	const bytes = buildLojaFinanceiroPdfBytes(params);
	const pdfBuffer = new ArrayBuffer(bytes.byteLength);
	new Uint8Array(pdfBuffer).set(bytes);
	const blob = new Blob([pdfBuffer], { type: "application/pdf" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = `Fechamento_Loja_${params.lojaId}_${params.row.periodKey}.pdf`;
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	window.setTimeout(() => URL.revokeObjectURL(url), 4e3);
}
function escapePrintHtml(text) {
	return String(text ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function printLojaFinanceiroClosing(params) {
	const { lojaId, lojaNome, row } = params;
	const storeTitle = lojaNome ? `${lojaNome} · #${lojaId}` : `Loja #${lojaId}`;
	const taxaLabel = formatFinanceiroTaxaPct(row.taxaPct);
	const statusLabel = row.status === "PAGO" ? "Pago" : "Pendente";
	const pixDateLabel = row.status === "PAGO" ? formatIsoDateBR(row.dataPix) : "—";
	const emittedStr = (/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR");
	const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>${escapePrintHtml(`Fechamento ${row.label} - ${storeTitle}`)}</title>
  <style>
    @page { size: A4 portrait; margin: 14mm; }
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #111827; margin: 0; padding: 0; background: #fff; }
    .bar { height: 5px; background: #FF6A00; margin-bottom: 18px; }
    h1 { font-size: 20px; margin: 0 0 4px; color: #0f172a; }
    .store { font-size: 14px; font-weight: bold; color: #C24A00; margin: 0 0 6px; }
    .meta { font-size: 11px; color: #64748b; margin: 0 0 18px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 13px; }
    th { background: #0f172a; color: #fff; text-align: left; padding: 10px 12px; font-size: 12px; }
    td { border: 1px solid #e2e8f0; padding: 10px 12px; }
    td.val { text-align: right; font-variant-numeric: tabular-nums; font-weight: bold; }
    tr.alt td { background: #f8fafc; }
    tr.highlight td { background: #ecfdf5; color: #047857; font-weight: bold; }
    .taxa { color: #C24A00; }
    .status-pago { color: #047857; }
    .status-pend { color: #b45309; }
    .note { background: #fff7ed; border: 1px solid #fed7aa; border-radius: 6px; padding: 10px 12px; font-size: 11px; color: #7c2d12; }
    .footer { margin-top: 24px; font-size: 10px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 8px; }
  </style>
</head>
<body>
  <div class="bar"></div>
  <h1>BTMFood — Fechamento Mensal da Loja</h1>
  <p class="store">${escapePrintHtml(storeTitle)} · ${escapePrintHtml(row.label)}</p>
  <p class="meta">Emitido em ${escapePrintHtml(emittedStr)} · Apenas pedidos pagos · Taxa (${escapePrintHtml(taxaLabel)}%) sobre o subtotal dos produtos</p>
  <table>
    <thead>
      <tr><th colspan="2">Resumo do Fechamento — ${escapePrintHtml(row.label)}</th></tr>
    </thead>
    <tbody>
      <tr><td>Loja / ID</td><td class="val">${escapePrintHtml(storeTitle)}</td></tr>
      <tr class="alt"><td>Pedidos pagos no mês</td><td class="val">${escapePrintHtml(String(row.pedidosCount))}</td></tr>
      <tr><td>Subtotal dos produtos</td><td class="val">${escapePrintHtml(formatBRL(row.subtotalCents / 100))}</td></tr>
      <tr class="alt"><td>Taxa BTM (${escapePrintHtml(taxaLabel)}% sobre subtotal)</td><td class="val taxa">- ${escapePrintHtml(formatBRL(row.taxaCents / 100))}</td></tr>
      <tr class="highlight"><td>Repasse da loja (Subtotal − ${escapePrintHtml(taxaLabel)}%)</td><td class="val">${escapePrintHtml(formatBRL(row.repasseCents / 100))}</td></tr>
      <tr><td>Status do Pix</td><td class="val ${row.status === "PAGO" ? "status-pago" : "status-pend"}">${escapePrintHtml(statusLabel)}</td></tr>
      <tr class="alt"><td>Data do Pix</td><td class="val">${escapePrintHtml(pixDateLabel)}</td></tr>
    </tbody>
  </table>
  <div class="note">
    <strong>Observação:</strong> Este impresso exibe somente o fechamento de ${escapePrintHtml(row.label)}. Repasses já marcados como Pago não são recalculados caso a taxa mude depois.
  </div>
  <div class="footer">BTMFood · ${escapePrintHtml(storeTitle)} · Fechamento ${escapePrintHtml(row.label)}</div>
</body>
</html>`;
	const iframe = document.createElement("iframe");
	iframe.style.position = "fixed";
	iframe.style.right = "0";
	iframe.style.bottom = "0";
	iframe.style.width = "0";
	iframe.style.height = "0";
	iframe.style.border = "0";
	iframe.setAttribute("aria-hidden", "true");
	document.body.appendChild(iframe);
	const doc = iframe.contentDocument || iframe.contentWindow?.document;
	if (!doc || !iframe.contentWindow) {
		document.body.removeChild(iframe);
		exportLojaFinanceiroPdf(params);
		return;
	}
	doc.open();
	doc.write(html);
	doc.close();
	window.setTimeout(() => {
		try {
			iframe.contentWindow?.focus();
			iframe.contentWindow?.print();
		} catch {
			exportLojaFinanceiroPdf(params);
		} finally {
			window.setTimeout(() => {
				if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
			}, 2e3);
		}
	}, 250);
}
// src/lib/financeiro-repasses-db.ts
function buildRepasseDocPath(lojaId, periodKey) {
	return `lojas/${lojaId}/${FINANCEIRO_REPASSES_SUBCOLLECTION}/${periodKey}`;
}
function isSentinel(docId, raw) {
	return docId === "_init" || Boolean(raw && raw._initialized === true);
}
function normalizePedidoDoc(docId, raw) {
	const numericDocId = Number(docId);
	const id = typeof raw.id === "number" && Number.isFinite(raw.id) ? raw.id : Number.isInteger(numericDocId) && numericDocId > 0 ? numericDocId : docId;
	const rawLojaId = Number(raw.lojaId);
	return {
		...raw,
		id,
		lojaId: Number.isFinite(rawLojaId) ? rawLojaId : raw.lojaId
	};
}
/**
* Busca diretamente no Firestore (como ADM, sem orderBy para nunca omitir documentos)
* todos os pedidos e lojas usados no relatório Financeiro.
* Não altera, não apaga e não grava nenhum documento.
*/
async function fetchAdmFinanceiroPedidosAndLojas() {
	let pedidos = [];
	let lojas = [];
	try {
		const [pedSnap, lojasSnap] = await Promise.all([getDocs(query(collection(db, "pedidos"), limit(1e3))), getDocs(query(collection(db, "lojas"), limit(500)))]);
		pedidos = [];
		pedSnap.forEach((docSnap) => {
			const raw = docSnap.data();
			if (isSentinel(docSnap.id, raw)) return;
			pedidos.push(normalizePedidoDoc(docSnap.id, raw));
		});
		lojas = [];
		lojasSnap.forEach((docSnap) => {
			const raw = docSnap.data();
			if (isSentinel(docSnap.id, raw)) return;
			const numericDocId = Number(docSnap.id);
			const id = typeof raw.id === "number" && Number.isFinite(raw.id) ? raw.id : Number.isInteger(numericDocId) && numericDocId > 0 ? numericDocId : docSnap.id;
			lojas.push({
				...raw,
				id
			});
		});
		return {
			pedidos,
			lojas
		};
	} catch (err) {
		handleFirestoreError(err, OperationType.LIST, "pedidos");
	}
}
/**
* Busca diretamente na coleção /pedidos (sem orderBy, igual ao ADM) os pedidos da loja ativa
* — inclusive filiais do mesmo dono — aceitando lojaId numérico ou string e lojaUid.
* Deduplica por ID do documento e normaliza lojaId via Number(...), sem gravar nada.
*/
async function fetchStoreFinanceiroPedidos(lojaId) {
	const safeLojaId = Number(lojaId);
	if (!Number.isInteger(safeLojaId) || safeLojaId <= 0) return [];
	const uid = auth.currentUser?.uid?.trim() || "";
	const queries = [query(collection(db, "pedidos"), where("lojaId", "==", safeLojaId), limit(1e3)), query(collection(db, "pedidos"), where("lojaId", "==", String(safeLojaId)), limit(1e3))];
	if (uid) queries.push(query(collection(db, "pedidos"), where("lojaUid", "==", uid), limit(1e3)));
	const results = await Promise.allSettled(queries.map((q) => getDocs(q)));
	const byDocId = /* @__PURE__ */ new Map();
	let anyFulfilled = false;
	let firstError = null;
	for (const res of results) if (res.status === "fulfilled") {
		anyFulfilled = true;
		res.value.forEach((docSnap) => {
			const raw = docSnap.data();
			if (isSentinel(docSnap.id, raw)) return;
			const normalized = normalizePedidoDoc(docSnap.id, raw);
			if (Number(normalized.lojaId) === safeLojaId) byDocId.set(docSnap.id, normalized);
		});
	} else if (firstError === null) firstError = res.reason;
	if (!anyFulfilled && firstError !== null) handleFirestoreError(firstError, OperationType.LIST, "pedidos");
	return Array.from(byDocId.values());
}
/**
* Busca apenas os repasses mensais da própria loja (subcoleção isolada por loja no Firestore).
* Regras do Firestore garantem que outra loja, cliente ou entregador não consigam ler.
*/
async function fetchStoreRepasses(lojaId) {
	const safeLojaId = Number(lojaId);
	if (!Number.isInteger(safeLojaId) || safeLojaId <= 0) return {};
	const colPath = `lojas/${safeLojaId}/${FINANCEIRO_REPASSES_SUBCOLLECTION}`;
	try {
		const snap = await getDocs(collection(db, "lojas", String(safeLojaId), FINANCEIRO_REPASSES_SUBCOLLECTION));
		const out = {};
		snap.forEach((docSnap) => {
			const normalized = normalizeRepasseDoc(docSnap.data(), safeLojaId, docSnap.id);
			if (normalized) out[buildRepasseRecordKey(normalized.year, normalized.month, normalized.lojaId)] = normalized;
		});
		return out;
	} catch (err) {
		handleFirestoreError(err, OperationType.LIST, colPath);
	}
}
/**
* Busca (como ADM) o status de repasse do mês selecionado apenas para as lojas listadas no relatório.
* Evita collectionGroup e mantém leituras mínimas.
*/
async function fetchMonthRepassesForStores(year, month, lojaIds) {
	const periodKey = buildFinanceiroPeriodKey(year, month);
	const uniqueIds = Array.from(new Set(lojaIds.map((id) => Number(id)).filter((id) => Number.isInteger(id) && id > 0)));
	if (uniqueIds.length === 0) return {};
	const out = {};
	await Promise.all(uniqueIds.map(async (lojaId) => {
		const docPath = buildRepasseDocPath(lojaId, periodKey);
		try {
			const snap = await getDoc(doc(db, "lojas", String(lojaId), FINANCEIRO_REPASSES_SUBCOLLECTION, periodKey));
			if (!snap.exists()) return;
			const normalized = normalizeRepasseDoc(snap.data(), lojaId, periodKey);
			if (normalized) out[buildRepasseRecordKey(normalized.year, normalized.month, normalized.lojaId)] = normalized;
		} catch (err) {
			handleFirestoreError(err, OperationType.GET, docPath);
		}
	}));
	return out;
}
/**
* Atualiza (exclusivo ADM) o status de repasse de uma loja em um mês específico
* na subcoleção isolada /lojas/{lojaId}/financeiroRepasses/{YYYY-MM}.
* Quando marcado como PAGO, salva o snapshot dos valores e da taxa aplicada
* para nunca recalcular repasses já pagos se a taxa configurada mudar depois.
*/
async function saveStoreRepasseStatus(params) {
	const { lojaId, year, month, status, dataPix, updatedBy, snapshot } = params;
	const safeLojaId = Number(lojaId);
	const periodKey = buildFinanceiroPeriodKey(year, month);
	const docPath = buildRepasseDocPath(safeLojaId, periodKey);
	const payload = {
		lojaId: safeLojaId,
		year,
		month,
		periodKey,
		status,
		dataPix: status === "PAGO" && typeof dataPix === "string" && /^\d{4}-\d{2}-\d{2}$/.test(dataPix.trim()) ? dataPix.trim() : null,
		updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
		...updatedBy && updatedBy.trim() ? { updatedBy: updatedBy.trim().slice(0, 120) } : {},
		...status === "PAGO" && snapshot ? {
			taxaPct: Math.min(100, Math.max(0, Math.round(snapshot.taxaPct * 100) / 100)),
			pedidosCount: Math.max(0, Math.round(snapshot.pedidosCount)),
			subtotalCents: Math.max(0, Math.round(snapshot.subtotalCents)),
			vendidoCents: Math.max(0, Math.round(snapshot.vendidoCents)),
			taxaCents: Math.max(0, Math.round(snapshot.taxaCents)),
			freteCents: Math.max(0, Math.round(snapshot.freteCents)),
			repasseCents: Math.max(0, Math.round(snapshot.repasseCents)),
			meuTotalCents: Math.max(0, Math.round(snapshot.meuTotalCents))
		} : {}
	};
	try {
		await setDoc(doc(db, "lojas", String(safeLojaId), FINANCEIRO_REPASSES_SUBCOLLECTION, periodKey), payload);
		return payload;
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, docPath);
	}
}
export { normalizeFinanceiroTaxaPct as _, saveStoreRepasseStatus as a, buildLojaFinanceiroMensalHistory as c, exportFinanceiroPdf as d, exportLojaFinanceiroPdf as f, getTodayIsoDateLocal as g, getAvailableFinanceiroYears as h, fetchStoreRepasses as i, buildRepasseRecordKey as l, formatIsoDateBR as m, fetchMonthRepassesForStores as n, MONTH_LABELS_PT as o, formatFinanceiroTaxaPct as p, fetchStoreFinanceiroPedidos as r, buildFinanceiroMensalReport as s, fetchAdmFinanceiroPedidosAndLojas as t, exportFinanceiroExcel as u, printLojaFinanceiroClosing as v };
