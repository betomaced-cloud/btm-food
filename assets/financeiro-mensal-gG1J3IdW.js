import { Ln as toCents, Vt as getPedidoEffectiveTotalCents, ht as formatBRL, rn as isPedidoConfirmedPaid } from "./btm-C3QVhHqm.js";
// src/lib/financeiro-mensal.ts
var FINANCEIRO_REPASSES_CONFIG_KEY = "financeiro_repasses_mensais_json";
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
function isFinanceiroPaidOrder(pedido) {
	if (pedido.status === "CANCELADO" || pedido.status === "REEMBOLSADO" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO") return false;
	return isPedidoConfirmedPaid(pedido);
}
function computeFinanceiroOrderSplit(pedido) {
	const vendidoCents = Math.max(0, getPedidoEffectiveTotalCents(pedido));
	const freteCents = Math.max(0, toCents(pedido.taxaEntrega));
	const taxaCents = Math.round(vendidoCents * 6 / 100);
	return {
		vendidoCents,
		taxaCents,
		freteCents,
		repasseCents: Math.max(0, vendidoCents - taxaCents - freteCents),
		meuTotalCents: taxaCents + freteCents
	};
}
function parseRepassesMensaisConfig(configuracoes) {
	const raw = (Array.isArray(configuracoes) ? configuracoes : []).find((c) => c.chave === FINANCEIRO_REPASSES_CONFIG_KEY)?.valor;
	if (!raw) return {};
	try {
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
		const out = {};
		for (const [key, val] of Object.entries(parsed)) {
			if (!val || typeof val !== "object") continue;
			const rec = val;
			const lojaId = Number(rec.lojaId);
			const year = Number(rec.year);
			const month = Number(rec.month);
			if (!Number.isFinite(lojaId) || !Number.isFinite(year) || !Number.isFinite(month) || month < 1 || month > 12) continue;
			const status = rec.status === "PAGO" ? "PAGO" : "PENDENTE";
			out[key] = {
				lojaId,
				year,
				month,
				status,
				dataPix: status === "PAGO" && typeof rec.dataPix === "string" && rec.dataPix.trim() ? rec.dataPix.trim().slice(0, 10) : null,
				updatedAt: typeof rec.updatedAt === "string" ? rec.updatedAt : "",
				updatedBy: typeof rec.updatedBy === "string" && rec.updatedBy.trim() ? rec.updatedBy.trim() : void 0
			};
		}
		return out;
	} catch {
		return {};
	}
}
function getAvailableFinanceiroYears(pedidos, fallbackYear = (/* @__PURE__ */ new Date()).getFullYear()) {
	const years = /* @__PURE__ */ new Set([fallbackYear]);
	for (const p of pedidos) {
		const d = new Date(p.createdAt || "");
		if (!Number.isNaN(d.getTime())) {
			const y = d.getFullYear();
			if (y >= 2020 && y <= 2100) years.add(y);
		}
	}
	return Array.from(years).sort((a, b) => b - a);
}
function buildFinanceiroMensalReport(params) {
	const { lojas, pedidos, repassesMap, year, month } = params;
	const lojaMap = /* @__PURE__ */ new Map();
	for (const l of lojas) lojaMap.set(l.id, l);
	const acc = /* @__PURE__ */ new Map();
	for (const p of pedidos) {
		if (!isFinanceiroPaidOrder(p)) continue;
		const d = new Date(p.createdAt || "");
		if (Number.isNaN(d.getTime())) continue;
		if (d.getFullYear() !== year || d.getMonth() + 1 !== month) continue;
		const split = computeFinanceiroOrderSplit(p);
		const cur = acc.get(p.lojaId) ?? {
			pedidosCount: 0,
			vendidoCents: 0,
			taxaCents: 0,
			freteCents: 0,
			repasseCents: 0,
			meuTotalCents: 0
		};
		cur.pedidosCount += 1;
		cur.vendidoCents += split.vendidoCents;
		cur.taxaCents += split.taxaCents;
		cur.freteCents += split.freteCents;
		cur.repasseCents += split.repasseCents;
		cur.meuTotalCents += split.meuTotalCents;
		acc.set(p.lojaId, cur);
	}
	const rows = [];
	for (const [lojaId, sums] of acc.entries()) {
		const loja = lojaMap.get(lojaId);
		const rec = repassesMap[buildRepasseRecordKey(year, month, lojaId)];
		const status = rec?.status === "PAGO" ? "PAGO" : "PENDENTE";
		rows.push({
			lojaId,
			lojaNome: loja?.nome || `Loja #${lojaId}`,
			cidade: loja?.cidade || "",
			pedidosCount: sums.pedidosCount,
			vendidoCents: sums.vendidoCents,
			taxaCents: sums.taxaCents,
			freteCents: sums.freteCents,
			repasseCents: sums.repasseCents,
			meuTotalCents: sums.meuTotalCents,
			status,
			dataPix: status === "PAGO" ? rec?.dataPix ?? null : null
		});
	}
	rows.sort((a, b) => {
		if (b.vendidoCents !== a.vendidoCents) return b.vendidoCents - a.vendidoCents;
		return a.lojaNome.localeCompare(b.lojaNome, "pt-BR");
	});
	const totals = rows.reduce((sum, r) => ({
		pedidosCount: sum.pedidosCount + r.pedidosCount,
		vendidoCents: sum.vendidoCents + r.vendidoCents,
		taxaCents: sum.taxaCents + r.taxaCents,
		freteCents: sum.freteCents + r.freteCents,
		repasseCents: sum.repasseCents + r.repasseCents,
		meuTotalCents: sum.meuTotalCents + r.meuTotalCents,
		pagoCount: sum.pagoCount + (r.status === "PAGO" ? 1 : 0),
		pendenteCount: sum.pendenteCount + (r.status === "PENDENTE" ? 1 : 0)
	}), {
		pedidosCount: 0,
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
		taxaPct: 6,
		rows,
		totals
	};
}
function buildLojaFinanceiroMensalHistory(params) {
	const { lojaId, pedidos, repassesMap } = params;
	const now = /* @__PURE__ */ new Date();
	const curY = params.currentYear ?? now.getFullYear();
	const curM = params.currentMonth ?? now.getMonth() + 1;
	const byPeriod = /* @__PURE__ */ new Map();
	byPeriod.set(buildFinanceiroPeriodKey(curY, curM), {
		year: curY,
		month: curM,
		pedidosCount: 0,
		vendidoCents: 0,
		taxaCents: 0,
		freteCents: 0,
		repasseCents: 0
	});
	for (const p of pedidos) {
		if (p.lojaId !== lojaId) continue;
		if (!isFinanceiroPaidOrder(p)) continue;
		const d = new Date(p.createdAt || "");
		if (Number.isNaN(d.getTime())) continue;
		const y = d.getFullYear();
		const m = d.getMonth() + 1;
		const key = buildFinanceiroPeriodKey(y, m);
		const split = computeFinanceiroOrderSplit(p);
		const cur = byPeriod.get(key) ?? {
			year: y,
			month: m,
			pedidosCount: 0,
			vendidoCents: 0,
			taxaCents: 0,
			freteCents: 0,
			repasseCents: 0
		};
		cur.pedidosCount += 1;
		cur.vendidoCents += split.vendidoCents;
		cur.taxaCents += split.taxaCents;
		cur.freteCents += split.freteCents;
		cur.repasseCents += split.repasseCents;
		byPeriod.set(key, cur);
	}
	return Array.from(byPeriod.entries()).sort((a, b) => b[0].localeCompare(a[0])).map(([periodKey, item]) => {
		const rec = repassesMap[buildRepasseRecordKey(item.year, item.month, lojaId)];
		const status = rec?.status === "PAGO" ? "PAGO" : "PENDENTE";
		return {
			year: item.year,
			month: item.month,
			periodKey,
			label: formatFinanceiroMonthLabel(item.year, item.month),
			pedidosCount: item.pedidosCount,
			vendidoCents: item.vendidoCents,
			taxaCents: item.taxaCents,
			freteCents: item.freteCents,
			repasseCents: item.repasseCents,
			status,
			dataPix: status === "PAGO" ? rec?.dataPix ?? null : null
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
	const headers = [
		"Loja",
		"Pedidos Pagos",
		"Total Vendido (R$)",
		`Taxa BTM ${report.taxaPct}% (R$)`,
		"Total Frete (R$)",
		"Valor Repasse (R$)",
		"Total BTM Taxa+Frete (R$)",
		"Status do Repasse",
		"Data do Pix"
	];
	const lines = [[`Relatório Financeiro BTMFood - ${report.label}`].map(csvCell).join(";"), headers.map(csvCell).join(";")];
	for (const r of report.rows) lines.push([
		r.lojaNome,
		r.pedidosCount,
		fmtCsvMoney(r.vendidoCents),
		fmtCsvMoney(r.taxaCents),
		fmtCsvMoney(r.freteCents),
		fmtCsvMoney(r.repasseCents),
		fmtCsvMoney(r.meuTotalCents),
		r.status === "PAGO" ? "Pago" : "Pendente",
		r.status === "PAGO" ? formatIsoDateBR(r.dataPix) : ""
	].map(csvCell).join(";"));
	const t = report.totals;
	lines.push([
		"TOTAL",
		t.pedidosCount,
		fmtCsvMoney(t.vendidoCents),
		fmtCsvMoney(t.taxaCents),
		fmtCsvMoney(t.freteCents),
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
			w: 202,
			align: "left"
		},
		{
			key: "vendido",
			label: "Total Vendido",
			w: 102,
			align: "right"
		},
		{
			key: "taxa",
			label: `Taxa (${report.taxaPct}%)`,
			w: 88,
			align: "right"
		},
		{
			key: "frete",
			label: "Frete",
			w: 88,
			align: "right"
		},
		{
			key: "repasse",
			label: "Repasse Loja",
			w: 102,
			align: "right"
		},
		{
			key: "status",
			label: "Status",
			w: 92,
			align: "center"
		},
		{
			key: "dataPix",
			label: "Data do Pix",
			w: 99.88999999999999,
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
		s += `BT /F1 8.5 Tf 0.35 0.39 0.45 rg 1 0 0 1 ${marginX} ${517.28.toFixed(2)} Tm (${encodePdfWinAnsi(`Emitido em ${emittedStr} | Apenas pedidos pagos | Fórmula: Repasse = Vendido - Taxa (${report.taxaPct}%) - Frete`)}) Tj ET\n`;
		let y = 499.28;
		if (pageIndex === 0) {
			const boxW = 753.89 / 3;
			const boxH = 44;
			const boxY = y - boxH;
			[
				{
					title: "TOTAL QUE ENTROU (VENDIDO)",
					value: formatBRL(report.totals.vendidoCents / 100),
					sub: `${report.totals.pedidosCount} pedido(s) pago(s)`,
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
					title: `TOTAL BTM (TAXA ${report.taxaPct}% + FRETE)`,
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
		pageState.stream += drawCellText(r.lojaNome, 0, ry + 6.5, 8.2, true, "0.1 0.12 0.16");
		pageState.stream += drawCellText(formatBRL(r.vendidoCents / 100), 1, ry + 6.5, 8.2, false);
		pageState.stream += drawCellText(formatBRL(r.taxaCents / 100), 2, ry + 6.5, 8.2, false, "0.85 0.33 0.0");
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
	pageState.stream += drawCellText(formatBRL(report.totals.vendidoCents / 100), 1, ty + 8, 8.5, true, "0.07 0.09 0.14");
	pageState.stream += drawCellText(formatBRL(report.totals.taxaCents / 100), 2, ty + 8, 8.5, true, "0.85 0.33 0.0");
	pageState.stream += drawCellText(formatBRL(report.totals.freteCents / 100), 3, ty + 8, 8.5, true, "0.07 0.09 0.14");
	pageState.stream += drawCellText(formatBRL(report.totals.repasseCents / 100), 4, ty + 8, 8.5, true, "0.02 0.47 0.34");
	pageState.stream += drawCellText(`Meu: ${formatBRL(report.totals.meuTotalCents / 100)}`, 5, ty + 8, 7.8, true, "0.85 0.33 0.0");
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
export { buildRepasseRecordKey as a, formatIsoDateBR as c, parseRepassesMensaisConfig as d, buildLojaFinanceiroMensalHistory as i, getAvailableFinanceiroYears as l, MONTH_LABELS_PT as n, exportFinanceiroExcel as o, buildFinanceiroMensalReport as r, exportFinanceiroPdf as s, FINANCEIRO_REPASSES_CONFIG_KEY as t, getTodayIsoDateLocal as u };
