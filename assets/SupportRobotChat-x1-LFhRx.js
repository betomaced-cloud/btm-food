import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { $ as Package, Ct as LoaderCircle, Ft as Headphones, In as Bot, L as Send, Nt as History, V as RotateCcw, Xn as require_react, bn as CircleCheck, j as Sparkles, st as MessageSquareText, v as UserCheck, x as TriangleAlert } from "./vendor-icons-CWGYxHAT.js";
import { St as formatDateTime, _t as formatBRL } from "./btm-BUD3lQvv.js";
import { D as getQuickTopicsForOrigin, E as buildOrganizedTicketPayload, O as parseSupportTicketMeta, T as SUPPORT_PRIORITY_LABELS, w as SUPPORT_CATEGORY_LABELS } from "./vite-entry-4NkWDu0c.js";
import { t as require_jsx_runtime } from "./vendor-react-D2INy1bo.js";
// src/lib/client-support-robot.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var CLIENT_QUICK_GROUPS = [
	{
		id: "pedido",
		title: "Meu pedido",
		items: [
			{
				id: "cli-onde",
				label: "Cadê meu pedido?",
				prompt: "Cadê meu pedido?",
				categoria: "PEDIDO"
			},
			{
				id: "cli-atraso",
				label: "Está demorando",
				prompt: "Meu pedido está demorando",
				categoria: "PEDIDO"
			},
			{
				id: "cli-cancelar",
				label: "Quero cancelar",
				prompt: "Quero cancelar meu pedido",
				categoria: "PEDIDO"
			},
			{
				id: "cli-item",
				label: "Item errado",
				prompt: "Veio item errado ou faltando",
				categoria: "PEDIDO"
			}
		]
	},
	{
		id: "pagamento",
		title: "Pagamento",
		items: [
			{
				id: "cli-paguei",
				label: "Paguei e não foi",
				prompt: "Paguei e não confirmou",
				categoria: "PAGAMENTO_REEMBOLSO"
			},
			{
				id: "cli-estorno",
				label: "Quero estorno",
				prompt: "Quero meu dinheiro de volta",
				categoria: "PAGAMENTO_REEMBOLSO"
			},
			{
				id: "cli-saldo",
				label: "Saldo BTM",
				prompt: "Quero saber sobre meu saldo BTM",
				categoria: "PAGAMENTO_REEMBOLSO"
			},
			{
				id: "cli-pagamento",
				label: "Formas de pagar",
				prompt: "Dúvida sobre forma de pagamento",
				categoria: "PAGAMENTO_REEMBOLSO"
			}
		]
	},
	{
		id: "conta",
		title: "Conta",
		items: [
			{
				id: "cli-end-errado",
				label: "Endereço errado",
				prompt: "Coloquei o endereço errado",
				categoria: "CADASTRO_CONTA"
			},
			{
				id: "cli-trocar-end",
				label: "Trocar endereço",
				prompt: "Como troco meu endereço?",
				categoria: "CADASTRO_CONTA"
			},
			{
				id: "cli-cupom",
				label: "Dúvida no cupom",
				prompt: "Dúvida sobre cupom",
				categoria: "CADASTRO_CONTA"
			},
			{
				id: "cli-conta",
				label: "Minha conta",
				prompt: "Dúvida sobre minha conta",
				categoria: "CADASTRO_CONTA"
			}
		]
	},
	{
		id: "outro",
		title: "Outro assunto",
		items: [{
			id: "cli-motoboy",
			label: "Entregador não chegou",
			prompt: "O motoboy não chegou",
			categoria: "ENTREGA_ROTA"
		}, {
			id: "cli-outro",
			label: "Outro assunto",
			prompt: "Quero falar de outro assunto",
			categoria: "OUTRO"
		}]
	}
];
var DEFAULT_STATUS_LABELS = {
	AGUARDANDO_CONFIRMACAO: "Aguardando pagamento",
	NOVO: "Pagamento aprovado",
	ACEITO: "Preparando o pedido",
	PRONTO: "Pronto para coleta",
	AGUARDANDO_ENTREGADOR: "Aguardando entregador",
	EM_ENTREGA: "Em entrega",
	ENTREGUE: "Entregue",
	CANCELADO: "Cancelado",
	REEMBOLSADO: "Reembolsado",
	DEVOLVIDO: "Devolvido",
	NAO_DEVOLVIDO: "Não devolvido"
};
var ACTIVE_STATUS_SET = /* @__PURE__ */ new Set([
	"AGUARDANDO_CONFIRMACAO",
	"NOVO",
	"ACEITO",
	"PRONTO",
	"AGUARDANDO_ENTREGADOR",
	"EM_ENTREGA"
]);
function getFirstName(fullName) {
	const clean = String(fullName ?? "").trim();
	if (!clean) return "cliente";
	const first = clean.split(/\s+/)[0] || "";
	if (!first || first.toLowerCase() === "cliente") return "cliente";
	return first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
}
function normalizePtText(input) {
	return String(input ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9#\s]/g, " ").replace(/([a-z])\1{2,}/g, "$1$1").replace(/\b(vc|vce)\b/g, "voce").replace(/\b(pq|pque)\b/g, "porque").replace(/\b(n|nn|nao)\b/g, "nao").replace(/\b(ta|tá)\b/g, "esta").replace(/\b(to|tô)\b/g, "estou").replace(/\b(qdo|qnd)\b/g, "quando").replace(/\b(tb|tbm)\b/g, "tambem").replace(/\b(mt|mto)\b/g, "muito").replace(/\b(ent)\b/g, "entregador").replace(/\b(end|enderec|endr|endere)\b/g, "endereco").replace(/\b(pedid|pdd)\b/g, "pedido").replace(/\b(pgto|pagto|pague|pg)\b/g, "paguei").replace(/\b(canc|cancela|cancel)\b/g, "cancelar").replace(/\b(dinhero|dindin|dinh|grna|grana)\b/g, "dinheiro").replace(/\b(vouta|volt|volta)\b/g, "volta").replace(/\b(errad|errd|incoreto|incorreto)\b/g, "errado").replace(/\b(motoboi|motok|motoqueiro|motoca|entregadr|entregado)\b/g, "motoboy").replace(/\b(cd|kd|cadee)\b/g, "cade").replace(/\b(demora|demorand|atrasad|atraso|atrasou)\b/g, "demorando").replace(/\s+/g, " ").trim();
}
function levenshtein(a, b) {
	if (a === b) return 0;
	if (!a.length) return b.length;
	if (!b.length) return a.length;
	const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
	const curr = new Array(b.length + 1);
	for (let i = 1; i <= a.length; i += 1) {
		curr[0] = i;
		for (let j = 1; j <= b.length; j += 1) {
			const cost = a[i - 1] === b[j - 1] ? 0 : 1;
			curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
		}
		for (let j = 0; j <= b.length; j += 1) prev[j] = curr[j];
	}
	return prev[b.length];
}
function hasFuzzyToken(tokens, target, maxDist = 1) {
	for (const t of tokens) {
		if (t === target) return true;
		if (target.length >= 5 && t.length >= 4 && levenshtein(t, target) <= maxDist) return true;
	}
	return false;
}
function formatPaymentLabel(raw) {
	const up = String(raw ?? "").trim().toUpperCase();
	if (!up) return "não informada";
	if (up === "PIX") return "PIX";
	if (up === "CARTAO" || up === "CREDITO" || up === "CARTAO_CREDITO") return "Cartão de crédito";
	if (up === "DEBITO" || up === "CARTAO_DEBITO") return "Cartão de débito";
	if (up === "DINHEIRO") return "Dinheiro";
	if (up === "SALDO" || up === "CREDITO_BTM" || up === "CARTEIRA") return "Saldo BTM";
	return raw;
}
function formatOrderStatusText(ord) {
	if (ord.statusLabel && ord.statusLabel.trim()) return ord.statusLabel.trim();
	const up = String(ord.status ?? "").trim().toUpperCase();
	if (up === "NOVO" && ord.tipoEntrega === "RETIRADA") return "Aguardando confirmação da loja";
	if (up === "PRONTO" && ord.tipoEntrega === "RETIRADA") return "Pronto para retirada na loja";
	return DEFAULT_STATUS_LABELS[up] || ord.status || "Em andamento";
}
function formatOrderValue(raw) {
	if (raw === void 0 || raw === null || raw === "") return "não informado";
	const n = typeof raw === "number" ? raw : Number(String(raw).replace(",", "."));
	if (!Number.isFinite(n)) return "não informado";
	return formatBRL(n);
}
function formatOrderSummaryLine(ord) {
	const loja = ord.lojaNome?.trim() || "loja parceira";
	const status = formatOrderStatusText(ord);
	const valor = formatOrderValue(ord.valorTotal);
	const pagamento = formatPaymentLabel(ord.formaPagamento);
	return `Pedido #${ord.id} (${loja}) · Status: ${status} · Valor: ${valor} · Pagamento: ${pagamento}.`;
}
function extractExplicitOrderId(raw) {
	const m = raw.match(/(?:#|pedido\s*(?:n[ºo.]?\s*)?)(\d{1,12})/i);
	if (!m) return null;
	const n = Number(m[1]);
	return Number.isInteger(n) && n > 0 ? n : null;
}
function resolveTargetOrder(orders, explicitId, memoryOrderId) {
	if (orders.length === 0) return null;
	if (explicitId) {
		const exact = orders.find((o) => Number(o.id) === explicitId);
		if (exact) return exact;
	}
	if (memoryOrderId) {
		const remembered = orders.find((o) => Number(o.id) === memoryOrderId);
		if (remembered) return remembered;
	}
	return orders.find((o) => ACTIVE_STATUS_SET.has(String(o.status ?? "").toUpperCase())) ?? orders[0];
}
function scoreIntent(norm, tokens, memory) {
	const scores = [];
	const add = (intent, score) => {
		if (score > 0) scores.push({
			intent,
			score
		});
	};
	if (/atendente|humano|pessoa real|falar com alguem|equipe btm|suporte humano|abrir chamado/.test(norm)) add("FALAR_HUMANO", 120);
	if (/^(oi|ola|bom dia|boa tarde|boa noite|opa|eai|e ai|salve|hey|alo)(\s|$)/.test(norm) && tokens.length <= 4) add("SAUDACAO", 90);
	if (/^(obrigad|valeu|vlw|brigad|top|blz|beleza|ok obrigado|resolvido|deu certo)/.test(norm) && tokens.length <= 5) add("AGRADECIMENTO", 88);
	if (memory.lastOrderId && tokens.length <= 5) {
		if (/valor|preco|quanto|total|custo/.test(norm)) add("FOLLOWUP_VALOR", 80);
		if (/pix|cartao|dinheiro|forma|paguei|pagamento/.test(norm) && !/nao foi|nao caiu|nao confirm|devolv|estorno|reembolso/.test(norm)) add("FOLLOWUP_PAGAMENTO", 76);
		if (/qual loja|nome da loja|loja/.test(norm)) add("FOLLOWUP_LOJA", 78);
		if (/status|como esta|andamento|novidade|e agora/.test(norm)) add("FOLLOWUP_STATUS", 75);
	}
	if (/motoboy|entregador/.test(norm) && /nao chegou|nao veio|sumiu|demorando|cade|onde|nao apareceu|nao achei/.test(norm)) add("ENTREGADOR_NAO_CHEGOU", 105);
	else if (hasFuzzyToken(tokens, "motoboy", 1) || hasFuzzyToken(tokens, "entregador", 2)) add("ENTREGADOR_NAO_CHEGOU", 72);
	if (/dinheiro de volta|devolve|estorno|reembolso|estornar|reembolsar|ressarc|quero meu dinheiro/.test(norm) || hasFuzzyToken(tokens, "reembolso", 2) || hasFuzzyToken(tokens, "estorno", 1)) add("PAGAMENTO_ESTORNO", 102);
	if (/paguei|pix|pagamento|paga|debitou|cobrou|descontou/.test(norm) && /nao foi|nao caiu|nao confirm|nao entrou|pendente|aguardando|nao aprov|travado|duplicad/.test(norm) || /paguei e nao/.test(norm)) add("PAGAMENTO_NAO_CONFIRMOU", 108);
	if (/cancelar|desistir|nao quero mais|anular/.test(norm) || hasFuzzyToken(tokens, "cancelar", 2)) add("PEDIDO_CANCELAR", 100);
	if (/endereco.*errado|errado.*endereco|errei.*endereco|endereco.*incorreto|rua errada|numero errado|lugar errado|casa errada/.test(norm) || hasFuzzyToken(tokens, "endereco", 2) && hasFuzzyToken(tokens, "errado", 1)) add("ENDERECO_ERRADO", 104);
	if (/trocar.*endereco|mudar.*endereco|alterar.*endereco|outro endereco|novo endereco|cadastrar.*endereco|adicionar.*endereco/.test(norm) || hasFuzzyToken(tokens, "endereco", 2)) add("TROCAR_ENDERECO", 70);
	if (/item errado|veio errado|pedido errado|faltando|faltou|nao veio|trocado|incompleto|comida fria|derramou|estragad/.test(norm)) add("ITEM_ERRADO", 96);
	if (/demorando|muito tempo|atrasado|demorou|vai chegar|nao chega|ta tarde|muito devagar/.test(norm) || hasFuzzyToken(tokens, "demorando", 2) || hasFuzzyToken(tokens, "atrasado", 2)) add("PEDIDO_ATRASO", 95);
	if (/cade.*pedido|onde.*pedido|meu pedido|acompanhar|rastrear|status|andamento|chegou|nao chegou|ver pedido|pedido #/.test(norm) || hasFuzzyToken(tokens, "cade", 1) && hasFuzzyToken(tokens, "pedido", 1)) add("PEDIDO_STATUS", 85);
	if (/saldo|carteira|credito|moeda|adicionei saldo|recarregar/.test(norm)) add("SALDO_CARTEIRA", 82);
	if (/forma.*pag|como pag|aceita.*pix|aceita.*cartao|parcel|debito|dinheiro/.test(norm)) add("FORMA_PAGAMENTO", 74);
	if (/cupom|desconto|codigo promocional|promo/.test(norm) || hasFuzzyToken(tokens, "cupom", 1)) add("CUPOM", 84);
	if (/codigo.*entrega|codigo.*receb|4 digitos|pin.*entrega/.test(norm)) add("CODIGO_ENTREGA", 86);
	if (/retirada|retirar na loja|buscar na loja|balcao/.test(norm)) add("RETIRADA", 78);
	if (/conta|senha|login|email|e-mail|cadastro|excluir conta|perfil|telefone|cpf/.test(norm)) add("CONTA", 76);
	if (/outro assunto|outra coisa|outra duvida|diferente/.test(norm)) add("OUTRO_ASSUNTO", 70);
	if (scores.length === 0) return "UNKNOWN";
	scores.sort((a, b) => b.score - a.score);
	return scores[0].intent;
}
function getDisambiguationOptions(norm) {
	if (/pag|pix|cart|din|cobr|valor|reais/.test(norm)) return [
		{
			label: "Paguei e não foi",
			prompt: "Paguei e não confirmou",
			categoria: "PAGAMENTO_REEMBOLSO"
		},
		{
			label: "Quero estorno",
			prompt: "Quero meu dinheiro de volta",
			categoria: "PAGAMENTO_REEMBOLSO"
		},
		{
			label: "Saldo BTM",
			prompt: "Quero saber sobre meu saldo BTM",
			categoria: "PAGAMENTO_REEMBOLSO"
		}
	];
	if (/rua|casa|local|cep|bairro|mapa|gps/.test(norm)) return [
		{
			label: "Endereço errado",
			prompt: "Coloquei o endereço errado",
			categoria: "CADASTRO_CONTA"
		},
		{
			label: "Trocar endereço",
			prompt: "Como troco meu endereço?",
			categoria: "CADASTRO_CONTA"
		},
		{
			label: "Entregador não chegou",
			prompt: "O motoboy não chegou",
			categoria: "ENTREGA_ROTA"
		}
	];
	if (/login|sair|acesso|nome|dado|foto|app|erro|bug/.test(norm)) return [
		{
			label: "Minha conta",
			prompt: "Dúvida sobre minha conta",
			categoria: "CADASTRO_CONTA"
		},
		{
			label: "Dúvida no cupom",
			prompt: "Dúvida sobre cupom",
			categoria: "CADASTRO_CONTA"
		},
		{
			label: "Outro assunto",
			prompt: "Quero falar de outro assunto",
			categoria: "OUTRO"
		}
	];
	return [
		{
			label: "Cadê meu pedido?",
			prompt: "Cadê meu pedido?",
			categoria: "PEDIDO"
		},
		{
			label: "Paguei e não foi",
			prompt: "Paguei e não confirmou",
			categoria: "PAGAMENTO_REEMBOLSO"
		},
		{
			label: "Quero estorno",
			prompt: "Quero meu dinheiro de volta",
			categoria: "PAGAMENTO_REEMBOLSO"
		}
	];
}
function generateProtocolCode(ticketId) {
	const now = /* @__PURE__ */ new Date();
	return `BTM-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${ticketId && Number.isInteger(ticketId) && ticketId > 0 ? String(ticketId).slice(-5).padStart(5, "0") : String(Math.floor(1e4 + Math.random() * 89999))}`;
}
function runClientSupportRobot(params) {
	const { message, userContext, remetenteNome, memory, overrideOrderId } = params;
	const firstName = getFirstName(userContext?.nome || remetenteNome);
	const orders = userContext?.pedidosRecentes ?? [];
	const norm = normalizePtText(message);
	const tokens = norm ? norm.split(" ").filter(Boolean) : [];
	const explicitOrderId = extractExplicitOrderId(message) ?? overrideOrderId ?? null;
	const intent = scoreIntent(norm, tokens, memory);
	const targetOrder = resolveTargetOrder(orders, explicitOrderId, memory.lastOrderId);
	const noOrderMsg = `${firstName}, consultei sua conta e não encontrei nenhum pedido registrado agora.`;
	const baseResult = (overrides) => {
		const chosenOrderId = overrides.orderId !== void 0 ? overrides.orderId : targetOrder?.id ?? null;
		const pedidoRel = chosenOrderId ? `#${chosenOrderId}` : "";
		return {
			intent,
			prioridade: overrides.prioridade ?? "MEDIA",
			precisaHumano: overrides.precisaHumano ?? false,
			offerHumanCard: overrides.offerHumanCard ?? false,
			showQuickGroups: overrides.showQuickGroups ?? false,
			motivoEscalonamento: overrides.motivoEscalonamento ?? "",
			pedidoRelacionado: overrides.pedidoRelacionado ?? pedidoRel,
			orderId: chosenOrderId,
			sugestoesRapidas: overrides.sugestoesRapidas ?? [],
			disambiguationOptions: overrides.disambiguationOptions ?? [],
			nextMemory: overrides.nextMemory ?? {
				lastIntent: intent,
				lastCategory: overrides.categoria,
				lastOrderId: chosenOrderId,
				unknownAttempts: 0
			},
			...overrides
		};
	};
	switch (intent) {
		case "SAUDACAO": return baseResult({
			categoria: "OUTRO",
			prioridade: "BAIXA",
			reply: `Oi, ${firstName}!${targetOrder ? ` Vi aqui seu ${formatOrderSummaryLine(targetOrder)}` : ""} Me conta o que você precisa ou toque em uma das opções prontas.`,
			resumoOrganizado: "Saudação inicial",
			showQuickGroups: true,
			nextMemory: {
				...memory,
				unknownAttempts: 0
			}
		});
		case "AGRADECIMENTO": return baseResult({
			categoria: memory.lastCategory ?? "OUTRO",
			prioridade: "BAIXA",
			reply: `Por nada, ${firstName}! Fico feliz em ajudar. Se precisar de mais alguma coisa, é só escolher outra opção.`,
			resumoOrganizado: "Cliente agradeceu",
			nextMemory: {
				...memory,
				unknownAttempts: 0
			}
		});
		case "FOLLOWUP_VALOR":
			if (!targetOrder) return baseResult({
				categoria: "PEDIDO",
				reply: noOrderMsg,
				resumoOrganizado: "Consulta de valor sem pedido"
			});
			return baseResult({
				categoria: "PEDIDO",
				prioridade: "BAIXA",
				reply: `${firstName}, o valor do pedido #${targetOrder.id} (${targetOrder.lojaNome || "loja parceira"}) é ${formatOrderValue(targetOrder.valorTotal)}, pago via ${formatPaymentLabel(targetOrder.formaPagamento)}.`,
				resumoOrganizado: `Valor do pedido #${targetOrder.id}`
			});
		case "FOLLOWUP_PAGAMENTO": {
			if (!targetOrder) return baseResult({
				categoria: "PAGAMENTO_REEMBOLSO",
				reply: noOrderMsg,
				resumoOrganizado: "Consulta de pagamento sem pedido"
			});
			const pixInfo = targetOrder.pixConfirmado ? "O pagamento está confirmado no sistema." : targetOrder.status === "AGUARDANDO_CONFIRMACAO" ? "O pedido ainda aparece como aguardando pagamento." : "Confira o status atual em Meus Pedidos.";
			return baseResult({
				categoria: "PAGAMENTO_REEMBOLSO",
				prioridade: "BAIXA",
				reply: `${firstName}, no pedido #${targetOrder.id} (${targetOrder.lojaNome || "loja parceira"}) a forma de pagamento é ${formatPaymentLabel(targetOrder.formaPagamento)}, no valor de ${formatOrderValue(targetOrder.valorTotal)}. ${pixInfo}`,
				resumoOrganizado: `Pagamento do pedido #${targetOrder.id}`
			});
		}
		case "FOLLOWUP_LOJA":
			if (!targetOrder) return baseResult({
				categoria: "PEDIDO",
				reply: noOrderMsg,
				resumoOrganizado: "Consulta de loja sem pedido"
			});
			return baseResult({
				categoria: "PEDIDO",
				prioridade: "BAIXA",
				reply: `${firstName}, o pedido #${targetOrder.id} é da loja ${targetOrder.lojaNome || "não informada"} · Status: ${formatOrderStatusText(targetOrder)} · Valor: ${formatOrderValue(targetOrder.valorTotal)}.`,
				resumoOrganizado: `Loja do pedido #${targetOrder.id}`
			});
		case "FOLLOWUP_STATUS":
		case "PEDIDO_STATUS":
			if (!targetOrder) return baseResult({
				categoria: "PEDIDO",
				reply: `${noOrderMsg} Quando você fizer um pedido, ele aparece aqui e em Meus Pedidos.`,
				resumoOrganizado: "Consulta de status sem pedido"
			});
			return baseResult({
				categoria: "PEDIDO",
				prioridade: "MEDIA",
				reply: `${firstName}, encontrei seu pedido:\n${formatOrderSummaryLine(targetOrder)}\nVocê pode acompanhar tudo em tempo real em "Ver meu pedido".`,
				resumoOrganizado: `Acompanhamento do pedido #${targetOrder.id}`
			});
		case "PEDIDO_ATRASO":
			if (!targetOrder) return baseResult({
				categoria: "PEDIDO",
				reply: noOrderMsg,
				resumoOrganizado: "Relato de atraso sem pedido"
			});
			return baseResult({
				categoria: "PEDIDO",
				prioridade: "ALTA",
				reply: `${firstName}, conferi aqui o seu pedido:\n${formatOrderSummaryLine(targetOrder)}\nNão consigo informar previsão de minutos que não esteja no sistema. Você pode ver a situação atualizada em "Ver meu pedido" ou, se quiser análise da equipe BTM, é só acionar o botão abaixo.`,
				resumoOrganizado: `Atraso relatado no pedido #${targetOrder.id}`
			});
		case "ENTREGADOR_NAO_CHEGOU": {
			if (!targetOrder) return baseResult({
				categoria: "ENTREGA_ROTA",
				reply: noOrderMsg,
				resumoOrganizado: "Entregador não chegou sem pedido"
			});
			const statusUp = String(targetOrder.status ?? "").toUpperCase();
			const infoExtra = statusUp === "EM_ENTREGA" ? "O pedido consta como \"Em entrega\" no sistema." : statusUp === "AGUARDANDO_ENTREGADOR" ? "O pedido ainda está aguardando um entregador." : "Ele ainda não saiu para entrega segundo o status atual.";
			return baseResult({
				categoria: "ENTREGA_ROTA",
				prioridade: "ALTA",
				reply: `${firstName}, olhei o seu pedido agora:\n${formatOrderSummaryLine(targetOrder)}\n${infoExtra} Não tenho como garantir tempo de chegada fora do que aparece em "Ver meu pedido". Se continuar sem atualização, a equipe BTM pode verificar.`,
				resumoOrganizado: `Entregador não chegou no pedido #${targetOrder.id}`
			});
		}
		case "PEDIDO_CANCELAR": {
			if (!targetOrder) return baseResult({
				categoria: "PEDIDO",
				reply: `${noOrderMsg} Se tiver outra dúvida, é só escolher uma opção abaixo.`,
				resumoOrganizado: "Cancelamento sem pedido"
			});
			const st = String(targetOrder.status ?? "").toUpperCase();
			const msgStatus = st === "CANCELADO" || st === "REEMBOLSADO" ? "Esse pedido já consta como cancelado/reembolsado no sistema." : st === "ENTREGUE" ? "Esse pedido já consta como entregue, então não dá para cancelar pelo app." : "Pelo robô eu não consigo cancelar diretamente. Para pedir o cancelamento e análise, acione a Equipe BTM com esse pedido.";
			return baseResult({
				categoria: "PEDIDO",
				prioridade: "ALTA",
				precisaHumano: st !== "CANCELADO" && st !== "REEMBOLSADO",
				offerHumanCard: st !== "CANCELADO" && st !== "REEMBOLSADO",
				motivoEscalonamento: `Cliente solicitou cancelamento do pedido #${targetOrder.id}.`,
				reply: `${firstName}, sobre o cancelamento:\n${formatOrderSummaryLine(targetOrder)}\n${msgStatus}`,
				resumoOrganizado: `Pedido de cancelamento #${targetOrder.id}`
			});
		}
		case "ITEM_ERRADO":
			if (!targetOrder) return baseResult({
				categoria: "PEDIDO",
				reply: `${noOrderMsg} Se for sobre um pedido antigo que não aparece aqui, você pode acionar a Equipe BTM.`,
				resumoOrganizado: "Relato de item errado sem pedido",
				offerHumanCard: true,
				precisaHumano: true,
				motivoEscalonamento: "Cliente relatou item errado/faltando sem pedido recente listado."
			});
			return baseResult({
				categoria: "PEDIDO",
				prioridade: "ALTA",
				precisaHumano: true,
				offerHumanCard: true,
				motivoEscalonamento: `Cliente relatou item errado ou faltando no pedido #${targetOrder.id}.`,
				reply: `${firstName}, sinto muito por isso. Registrei o pedido em questão:\n${formatOrderSummaryLine(targetOrder)}\nPara conferir com a loja e analisar a solução, você pode encaminhar direto para a Equipe BTM abaixo.`,
				resumoOrganizado: `Item errado ou faltando no pedido #${targetOrder.id}`
			});
		case "PAGAMENTO_NAO_CONFIRMOU": {
			if (!targetOrder) return baseResult({
				categoria: "PAGAMENTO_REEMBOLSO",
				prioridade: "ALTA",
				precisaHumano: true,
				offerHumanCard: true,
				motivoEscalonamento: "Cliente informou pagamento não confirmado sem pedido localizado.",
				reply: `${firstName}, não encontrei um pedido recente na sua conta para confirmar esse pagamento. Se já houve cobrança, encaminhe para a Equipe BTM verificar.`,
				resumoOrganizado: "Pagamento não confirmado sem pedido"
			});
			const st = String(targetOrder.status ?? "").toUpperCase();
			const pagoDetail = st === "AGUARDANDO_CONFIRMACAO" && !targetOrder.pixConfirmado ? "No sistema ele ainda está como \"Aguardando pagamento\". Eu não tenho acesso ao comprovante bancário — se já debitou da sua conta, encaminhe para a Equipe BTM conferir." : "No sistema o pagamento já consta processado. Se aparecer alguma cobrança diferente ou duplicada, a Equipe BTM analisa para você.";
			return baseResult({
				categoria: "PAGAMENTO_REEMBOLSO",
				prioridade: "URGENTE",
				precisaHumano: st === "AGUARDANDO_CONFIRMACAO" && !targetOrder.pixConfirmado,
				offerHumanCard: st === "AGUARDANDO_CONFIRMACAO" && !targetOrder.pixConfirmado,
				motivoEscalonamento: `Cliente relata que pagou o pedido #${targetOrder.id} e não confirmou.`,
				reply: `${firstName}, verifiquei seu pedido aqui:\n${formatOrderSummaryLine(targetOrder)}\n${pagoDetail}`,
				resumoOrganizado: `Pagamento não confirmado no pedido #${targetOrder.id}`
			});
		}
		case "PAGAMENTO_ESTORNO": {
			const orderLine = targetOrder ? `\n${formatOrderSummaryLine(targetOrder)}` : "";
			return baseResult({
				categoria: "PAGAMENTO_REEMBOLSO",
				prioridade: "URGENTE",
				precisaHumano: true,
				offerHumanCard: true,
				motivoEscalonamento: targetOrder ? `Cliente solicitou estorno/reembolso referente ao pedido #${targetOrder.id}.` : "Cliente solicitou estorno/reembolso.",
				reply: `${firstName}, entendi que você quer seu dinheiro de volta.${orderLine}\nPor aqui eu não consigo aprovar estorno nem prometer prazo de devolução. Para a Equipe BTM analisar o seu caso, toque no botão abaixo para abrir um chamado com protocolo.`,
				resumoOrganizado: targetOrder ? `Solicitação de estorno - Pedido #${targetOrder.id}` : "Solicitação de estorno / reembolso"
			});
		}
		case "SALDO_CARTEIRA": return baseResult({
			categoria: "PAGAMENTO_REEMBOLSO",
			prioridade: "BAIXA",
			reply: `${firstName}, o seu saldo BTM atual exibido no app é ${formatOrderValue(userContext?.saldoCarteira ?? 0)}. Você pode usar esse saldo no fechamento do pedido ou adicionar mais pelo botão "Adicionar saldo" na tela inicial.`,
			resumoOrganizado: "Dúvida sobre saldo BTM"
		});
		case "FORMA_PAGAMENTO": return baseResult({
			categoria: "PAGAMENTO_REEMBOLSO",
			prioridade: "BAIXA",
			reply: `${firstName}, as formas de pagamento disponíveis aparecem direto na tela de finalizar o pedido (conforme o que estiver ativo no app).${targetOrder ? ` No seu último pedido:\n${formatOrderSummaryLine(targetOrder)}\n` : " "}Se algum pagamento não confirmou, toque em "Paguei e não foi".`,
			resumoOrganizado: "Dúvida sobre forma de pagamento"
		});
		case "ENDERECO_ERRADO": {
			if (!targetOrder) return baseResult({
				categoria: "CADASTRO_CONTA",
				prioridade: "MEDIA",
				reply: `${firstName}, não encontrei pedido em andamento agora. Para corrigir seu endereço antes de pedir, toque na barra de endereço no topo da tela inicial.`,
				resumoOrganizado: "Endereço errado sem pedido"
			});
			const st = String(targetOrder.status ?? "").toUpperCase();
			const canWarn = ACTIVE_STATUS_SET.has(st);
			return baseResult({
				categoria: "CADASTRO_CONTA",
				prioridade: canWarn ? "URGENTE" : "MEDIA",
				precisaHumano: canWarn,
				offerHumanCard: canWarn,
				motivoEscalonamento: `Cliente informou endereço errado no pedido #${targetOrder.id}.`,
				reply: `${firstName}, conferi seu pedido:\n${formatOrderSummaryLine(targetOrder)}\n${canWarn ? "Como o pedido está em andamento, eu não consigo alterar o endereço de entrega automaticamente. Acione a Equipe BTM abaixo para verificar antes da entrega." : "Esse pedido já foi finalizado, mas você pode ajustar o endereço para os próximos pedidos direto na barra de endereço no topo do app."}`,
				resumoOrganizado: `Endereço errado no pedido #${targetOrder.id}`
			});
		}
		case "TROCAR_ENDERECO": return baseResult({
			categoria: "CADASTRO_CONTA",
			prioridade: "BAIXA",
			reply: `${firstName}, para trocar ou cadastrar um novo endereço, volte à tela inicial e toque na barra de endereço no topo do app. Para um pedido já enviado, eu não altero o endereço por aqui.`,
			resumoOrganizado: "Como trocar endereço"
		});
		case "CUPOM": return baseResult({
			categoria: "CADASTRO_CONTA",
			prioridade: "BAIXA",
			reply: `${firstName}, os cupons são aplicados direto na sacola antes de confirmar o pedido. Cada cupom segue as regras e validade mostradas nele — não consigo criar ou reativar cupom por aqui.`,
			resumoOrganizado: "Dúvida sobre cupom"
		});
		case "CODIGO_ENTREGA": return baseResult({
			categoria: "ENTREGA_ROTA",
			prioridade: "MEDIA",
			reply: `${firstName}, o código de 4 dígitos para confirmar o recebimento aparece direto no card do seu pedido em "Meus Pedidos" quando o entregador chega ao local.${targetOrder ? `\n${formatOrderSummaryLine(targetOrder)}\n` : "\n"}Eu não gero nem substituo esse código por aqui.`,
			resumoOrganizado: "Dúvida sobre código de entrega"
		});
		case "RETIRADA": return baseResult({
			categoria: "PEDIDO",
			prioridade: "BAIXA",
			reply: `${firstName}, em pedidos de retirada você acompanha a confirmação da loja e quando estiver pronto direto em "Meus Pedidos".${targetOrder ? `\n${formatOrderSummaryLine(targetOrder)}\n` : "\n"}Ao chegar no balcão, informe o número do pedido.`,
			resumoOrganizado: "Dúvida sobre retirada na loja"
		});
		case "CONTA": return baseResult({
			categoria: "CADASTRO_CONTA",
			prioridade: "BAIXA",
			reply: `${firstName}, seus dados, endereço e senha ficam no menu da sua conta no app. Por segurança eu não altero senha nem dados cadastrais por mensagem — se estiver bloqueado ou com erro, a Equipe BTM pode analisar.`,
			resumoOrganizado: "Dúvida sobre conta/cadastro"
		});
		case "FALAR_HUMANO": {
			const orderLine = targetOrder ? `\nPedido vinculado: ${formatOrderSummaryLine(targetOrder)}` : "";
			return baseResult({
				categoria: memory.lastCategory ?? "OUTRO",
				prioridade: "ALTA",
				precisaHumano: true,
				offerHumanCard: true,
				motivoEscalonamento: "Cliente solicitou atendimento da Equipe BTM.",
				reply: `${firstName}, tudo bem. Vou abrir um chamado para a Equipe BTM analisar sua conversa e te responder em "Meus Chamados" com número de protocolo.${orderLine}`,
				resumoOrganizado: targetOrder ? `Atendimento Equipe BTM - Pedido #${targetOrder.id}` : "Solicitação de atendimento Equipe BTM"
			});
		}
		case "OUTRO_ASSUNTO": return baseResult({
			categoria: "OUTRO",
			prioridade: "MEDIA",
			reply: `${firstName}, me escreve em poucas palavras o que aconteceu (ou escolhe uma das opções prontas) que eu tento resolver na hora. Se eu não conseguir, te passo para a Equipe BTM.`,
			resumoOrganizado: "Outro assunto",
			showQuickGroups: true
		});
		default: {
			const nextAttempts = memory.unknownAttempts + 1;
			if (nextAttempts === 1) {
				const guesses = getDisambiguationOptions(norm);
				return baseResult({
					categoria: memory.lastCategory ?? "OUTRO",
					prioridade: "MEDIA",
					reply: `${firstName}, vou ser sincero: não entendi bem o que você quis dizer. Acho que pode ser uma dessas 3 opções:`,
					resumoOrganizado: message.slice(0, 80) || "Dúvida não identificada",
					disambiguationOptions: guesses,
					nextMemory: {
						...memory,
						unknownAttempts: nextAttempts
					}
				});
			}
			return baseResult({
				categoria: memory.lastCategory ?? "OUTRO",
				prioridade: "MEDIA",
				precisaHumano: true,
				offerHumanCard: true,
				showQuickGroups: true,
				motivoEscalonamento: `Robô não identificou a dúvida após ${nextAttempts} tentativas.`,
				reply: `${firstName}, ainda não consegui entender sua mensagem. Escolha uma das frases prontas abaixo — se nenhuma resolver, você pode aguardar a análise da Equipe BTM.`,
				resumoOrganizado: message.slice(0, 80) || "Dúvida não identificada",
				nextMemory: {
					...memory,
					unknownAttempts: nextAttempts
				}
			});
		}
	}
}
// src/components/SupportRobotChat.tsx
var import_jsx_runtime = require_jsx_runtime();
function getGreetingForOrigin(origem, nome) {
	const firstName = nome.trim().split(/\s+/)[0] || "";
	const saudacao = firstName ? `Olá, ${firstName}!` : "Olá!";
	if (origem === "ENTREGADOR") return `${saudacao} Sou o Robô de Atendimento BTMFood. Posso resolver dúvidas sobre entregas, GPS, rota múltipla, ganhos, Mapa 3D/offline e cadastro. Escolha um assunto abaixo ou escreva sua dúvida!`;
	if (origem === "LOJA") return `${saudacao} Sou o Robô de Atendimento BTMFood. Posso ajudar com pedidos, retiradas, cardápio, horários e repasses da sua loja. Escolha uma opção abaixo ou digite o que precisa!`;
	return `${saudacao} Sou o Robô BTMFood. Escolha uma frase pronta abaixo ou escreva com suas palavras que eu consulto seu pedido na hora.`;
}
var SupportRobotChat = ({ origem, remetenteNome, userContext, myTickets = [], onSubmitTicket, onViewOrders, onClose }) => {
	const isClient = origem === "CLIENTE";
	const [activeTab, setActiveTab] = (0, import_react.useState)("robo");
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)(void 0);
	const [selectedOrderId, setSelectedOrderId] = (0, import_react.useState)(null);
	const [bubbles, setBubbles] = (0, import_react.useState)([]);
	const [inputText, setInputText] = (0, import_react.useState)("");
	const [thinking, setThinking] = (0, import_react.useState)(false);
	const [robotError, setRobotError] = (0, import_react.useState)(null);
	const [escalating, setEscalating] = (0, import_react.useState)(false);
	const [sessionState, setSessionState] = (0, import_react.useState)("active");
	const [humanOfferRequested, setHumanOfferRequested] = (0, import_react.useState)(false);
	const [lastProtocolCode, setLastProtocolCode] = (0, import_react.useState)(null);
	const [manualFallbackOpen, setManualFallbackOpen] = (0, import_react.useState)(false);
	const [manualAssunto, setManualAssunto] = (0, import_react.useState)("");
	const [manualMensagem, setManualMensagem] = (0, import_react.useState)("");
	const [clientMemory, setClientMemory] = (0, import_react.useState)({
		lastIntent: null,
		lastCategory: null,
		lastOrderId: null,
		unknownAttempts: 0
	});
	const endRef = (0, import_react.useRef)(null);
	const replyTimerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		return () => {
			if (replyTimerRef.current !== null) window.clearTimeout(replyTimerRef.current);
		};
	}, []);
	const quickTopics = (0, import_react.useMemo)(() => getQuickTopicsForOrigin(origem), [origem]);
	const recentOrders = (0, import_react.useMemo)(() => (userContext?.pedidosRecentes ?? []).slice(0, 4), [userContext?.pedidosRecentes]);
	const sortedTickets = (0, import_react.useMemo)(() => [...myTickets].sort((a, b) => b.id - a.id), [myTickets]);
	const openTicketsCount = (0, import_react.useMemo)(() => sortedTickets.filter((t) => t.status !== "RESOLVIDO").length, [sortedTickets]);
	const latestBotTriage = (0, import_react.useMemo)(() => {
		for (let i = bubbles.length - 1; i >= 0; i -= 1) if (bubbles[i].role === "bot" && bubbles[i].triage) return bubbles[i].triage;
		return null;
	}, [bubbles]);
	const hasUserMessages = (0, import_react.useMemo)(() => bubbles.some((b) => b.role === "user"), [bubbles]);
	(0, import_react.useEffect)(() => {
		if (activeTab === "robo") endRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "end"
		});
	}, [
		bubbles.length,
		thinking,
		sessionState,
		activeTab
	]);
	const resetConversation = () => {
		if (replyTimerRef.current !== null) {
			window.clearTimeout(replyTimerRef.current);
			replyTimerRef.current = null;
		}
		setBubbles([]);
		setSelectedCategory(void 0);
		setSelectedOrderId(null);
		setInputText("");
		setRobotError(null);
		setThinking(false);
		setSessionState("active");
		setHumanOfferRequested(false);
		setLastProtocolCode(null);
		setManualFallbackOpen(false);
		setClientMemory({
			lastIntent: null,
			lastCategory: null,
			lastOrderId: null,
			unknownAttempts: 0
		});
	};
	const sendMessageToRobot = async (rawMessage, overrideCategory) => {
		const clean = rawMessage.trim();
		if (!clean || thinking) return;
		const categoryToUse = overrideCategory ?? selectedCategory;
		if (overrideCategory) setSelectedCategory(overrideCategory);
		const displayMessage = !isClient && selectedOrderId && !clean.includes(`#${selectedOrderId}`) ? `[Pedido #${selectedOrderId}] ${clean}` : clean;
		const userBubble = {
			id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
			role: "user",
			text: displayMessage,
			createdAt: Date.now()
		};
		const priorHistory = bubbles.map((b) => ({
			role: b.role,
			text: b.text
		}));
		setBubbles((prev) => [...prev, userBubble]);
		setInputText("");
		setRobotError(null);
		setSessionState("active");
		setHumanOfferRequested(false);
		setThinking(true);
		if (isClient) {
			const localRes = runClientSupportRobot({
				message: clean,
				userContext,
				remetenteNome: remetenteNome || userContext?.nome || "Cliente BTMFood",
				memory: clientMemory,
				overrideCategory: categoryToUse,
				overrideOrderId: selectedOrderId
			});
			if (replyTimerRef.current !== null) window.clearTimeout(replyTimerRef.current);
			replyTimerRef.current = window.setTimeout(() => {
				replyTimerRef.current = null;
				setClientMemory(localRes.nextMemory);
				if (localRes.orderId) setSelectedOrderId(localRes.orderId);
				setSelectedCategory(localRes.categoria);
				const botBubble = {
					id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
					role: "bot",
					text: localRes.reply,
					createdAt: Date.now(),
					triage: {
						categoria: localRes.categoria,
						prioridade: localRes.prioridade,
						precisaHumano: localRes.precisaHumano,
						offerHumanCard: localRes.offerHumanCard,
						showQuickGroups: localRes.showQuickGroups,
						motivoEscalonamento: localRes.motivoEscalonamento,
						resumoOrganizado: localRes.resumoOrganizado,
						pedidoRelacionado: localRes.pedidoRelacionado,
						orderId: localRes.orderId,
						sugestoesRapidas: localRes.sugestoesRapidas,
						disambiguationOptions: localRes.disambiguationOptions
					}
				};
				setBubbles((prev) => [...prev, botBubble]);
				setThinking(false);
			}, 220);
			return;
		}
		try {
			const response = await fetch("/api/suporte/robo", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					origem,
					nome: remetenteNome || userContext?.nome || "Usuário BTMFood",
					selectedCategory: categoryToUse,
					contexto: userContext ?? {
						origem,
						nome: remetenteNome || "Usuário BTMFood"
					},
					history: priorHistory,
					message: displayMessage
				})
			});
			const payload = await response.json().catch(() => ({}));
			if (!response.ok || !payload.reply) throw new Error(payload.error || "O robô de atendimento está temporariamente indisponível.");
			const botBubble = {
				id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
				role: "bot",
				text: payload.reply,
				createdAt: Date.now(),
				triage: {
					categoria: payload.categoria ?? categoryToUse ?? "OUTRO",
					prioridade: payload.prioridade ?? "MEDIA",
					precisaHumano: Boolean(payload.precisaHumano),
					motivoEscalonamento: payload.motivoEscalonamento ?? "",
					resumoOrganizado: payload.resumoOrganizado ?? clean.slice(0, 100),
					pedidoRelacionado: payload.pedidoRelacionado || (selectedOrderId ? `#${selectedOrderId}` : ""),
					sugestoesRapidas: Array.isArray(payload.sugestoesRapidas) ? payload.sugestoesRapidas : []
				}
			};
			setBubbles((prev) => [...prev, botBubble]);
		} catch (err) {
			setRobotError(err instanceof Error ? err.message : "Não foi possível conectar ao robô de atendimento agora.");
		} finally {
			setThinking(false);
		}
	};
	const handleMarkResolvedByRobot = async () => {
		if (escalating) return;
		setEscalating(true);
		setRobotError(null);
		try {
			const history = bubbles.map((b) => ({
				role: b.role,
				text: b.text
			}));
			await onSubmitTicket(buildOrganizedTicketPayload({
				origem,
				remetenteNome: remetenteNome || userContext?.nome || "Usuário BTMFood",
				categoria: latestBotTriage?.categoria ?? selectedCategory ?? "OUTRO",
				prioridade: "BAIXA",
				resumoOrganizado: latestBotTriage?.resumoOrganizado || "Dúvida resolvida pelo Robô",
				pedidoRelacionado: latestBotTriage?.pedidoRelacionado || (selectedOrderId ? `#${selectedOrderId}` : ""),
				resolvedByRobot: true,
				history
			}));
			setSessionState("resolved_by_robot");
		} catch (err) {
			setRobotError(err instanceof Error ? err.message : "Não foi possível registrar o encerramento.");
		} finally {
			setEscalating(false);
		}
	};
	const handleEscalateToHuman = async () => {
		if (escalating) return;
		setEscalating(true);
		setRobotError(null);
		try {
			const history = bubbles.map((b) => ({
				role: b.role,
				text: b.text
			}));
			const lastUserText = [...bubbles].reverse().find((b) => b.role === "user")?.text ?? "";
			const tempProtocol = generateProtocolCode();
			const created = await onSubmitTicket(buildOrganizedTicketPayload({
				origem,
				remetenteNome: remetenteNome || userContext?.nome || "Usuário BTMFood",
				categoria: latestBotTriage?.categoria ?? selectedCategory ?? "OUTRO",
				prioridade: latestBotTriage?.prioridade ?? "ALTA",
				resumoOrganizado: latestBotTriage?.resumoOrganizado || lastUserText.slice(0, 100) || "Solicitação encaminhada à Equipe BTM",
				motivoEscalonamento: latestBotTriage?.motivoEscalonamento || "Cliente solicitou análise da Equipe BTM.",
				pedidoRelacionado: latestBotTriage?.pedidoRelacionado || (selectedOrderId ? `#${selectedOrderId}` : ""),
				protocolCode: tempProtocol,
				resolvedByRobot: false,
				history
			}));
			const finalProtocol = created && typeof created.id === "number" && created.id > 0 ? `${tempProtocol} (#${created.id})` : tempProtocol;
			setLastProtocolCode(finalProtocol);
			setSessionState("escalated_human");
		} catch (err) {
			setRobotError(err instanceof Error ? err.message : "Não foi possível encaminhar seu chamado agora.");
		} finally {
			setEscalating(false);
		}
	};
	const handleSubmitManualFallback = async (e) => {
		e.preventDefault();
		if (escalating || !manualAssunto.trim() || !manualMensagem.trim()) return;
		setEscalating(true);
		setRobotError(null);
		try {
			await onSubmitTicket(buildOrganizedTicketPayload({
				origem,
				remetenteNome: remetenteNome || userContext?.nome || "Usuário BTMFood",
				categoria: selectedCategory ?? "OUTRO",
				prioridade: "ALTA",
				resumoOrganizado: manualAssunto.trim(),
				motivoEscalonamento: "Envio direto para equipe humana.",
				pedidoRelacionado: selectedOrderId ? `#${selectedOrderId}` : "",
				resolvedByRobot: false,
				history: [...bubbles.map((b) => ({
					role: b.role,
					text: b.text
				})), {
					role: "user",
					text: manualMensagem.trim()
				}]
			}));
			setManualAssunto("");
			setManualMensagem("");
			setManualFallbackOpen(false);
			setSessionState("escalated_human");
		} catch (err) {
			setRobotError(err instanceof Error ? err.message : "Não foi possível enviar seu chamado agora.");
		} finally {
			setEscalating(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col flex-1 min-h-0 bg-[#FFF8F3]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-3 sm:px-4 py-2 bg-white border-b border-[#FFE5D4] flex items-center justify-between gap-2 shrink-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setActiveTab("robo"),
					className: `h-8 px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${activeTab === "robo" ? "bg-[#FF6A00] text-white shadow-xs" : "bg-[#FFF5EC] text-[#B84700] hover:bg-[#FFEAD8]"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-3.5 h-3.5 shrink-0" }), "Robô BTMFood"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setActiveTab("chamados"),
					className: `h-8 px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${activeTab === "chamados" ? "bg-[#FF6A00] text-white shadow-xs" : "bg-[#FFF5EC] text-[#B84700] hover:bg-[#FFEAD8]"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-3.5 h-3.5 shrink-0" }),
						"Meus Chamados",
						sortedTickets.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `px-1.5 py-0.5 rounded-full text-[10px] font-black ${activeTab === "chamados" ? "bg-white/25 text-white" : openTicketsCount > 0 ? "bg-[#FF6A00] text-white" : "bg-[#FFD6BA] text-[#B84700]"}`,
							children: sortedTickets.length
						})
					]
				})]
			}), activeTab === "robo" && hasUserMessages && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: resetConversation,
				className: "h-8 px-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), "Nova dúvida"]
			})]
		}), activeTab === "chamados" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3",
			children: sortedTickets.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border border-[#FFD6BA] rounded-2xl p-6 text-center space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareText, { className: "w-8 h-8 mx-auto text-[#FF6A00]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-extrabold text-neutral-900",
						children: "Nenhum chamado registrado ainda"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-neutral-600",
						children: "Converse com o Robô BTMFood na primeira aba. Se precisar de um atendente humano, seu chamado aparecerá aqui com as respostas da equipe."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActiveTab("robo"),
						className: "mt-2 h-9 px-4 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold cursor-pointer",
						children: "Falar com o Robô agora"
					})
				]
			}) : sortedTickets.map((ticket) => {
				const meta = parseSupportTicketMeta(ticket.assunto, ticket.mensagem);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white border border-[#FFD6BA] rounded-2xl p-3.5 space-y-2.5 shadow-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-black text-neutral-500 font-mono-num",
										children: ["#", ticket.id]
									}),
									meta.categoryLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2 py-0.5 rounded-md bg-[#FFF0E6] text-[#FF6A00] text-[10px] font-extrabold",
										children: meta.categoryLabel
									}),
									meta.resolvedByRobot && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold inline-flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-3 h-3" }), "Resolvido pelo Robô"]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-[10px] font-black px-2 py-0.5 rounded-md ${ticket.status === "RESOLVIDO" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : ticket.status === "EM_ATENDIMENTO" ? "bg-amber-50 text-[#FF6A00] border border-amber-200" : "bg-orange-50 text-[#D94D00] border border-orange-200"}`,
								children: ticket.status === "RESOLVIDO" ? "Resolvido" : ticket.status === "EM_ATENDIMENTO" ? "Em atendimento" : "Aguardando equipe"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-extrabold text-neutral-900",
								children: meta.cleanAssunto
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-neutral-700 mt-0.5 whitespace-pre-line leading-relaxed",
								children: meta.plainMessage
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-neutral-400 mt-1 font-mono-num",
								children: formatDateTime(ticket.createdAt)
							})
						] }),
						ticket.respostaAdm && ticket.respostaAdm.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-emerald-50/80 border border-emerald-200 rounded-xl p-2.5 text-xs text-emerald-950",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] font-black text-emerald-700 uppercase mb-0.5",
								children: meta.resolvedByRobot ? "Robô BTMFood" : "Resposta da Equipe BTMFood"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "whitespace-pre-line",
								children: ticket.respostaAdm
							})]
						})
					]
				}, ticket.id);
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 overflow-y-auto px-3 sm:px-4 py-3.5 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-8 h-8 rounded-full bg-[#FF6A00] text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-[88%] rounded-2xl rounded-tl-sm px-3.5 py-2.5 bg-white border border-[#FFD6BA] text-xs sm:text-sm text-neutral-800 shadow-xs space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-black uppercase tracking-wide text-[#FF6A00]",
								children: "Robô de Atendimento BTMFood"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-[#FF6A00]" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "leading-relaxed",
							children: getGreetingForOrigin(origem, remetenteNome)
						})]
					})]
				}),
				recentOrders.length > 0 && !hasUserMessages && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pl-10 space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] font-extrabold text-[#B84700] inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "w-3.5 h-3.5" }), "Sua dúvida é sobre algum pedido recente? (opcional)"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: recentOrders.map((ord) => {
							const active = selectedOrderId === ord.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setSelectedOrderId(active ? null : ord.id),
								className: `px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${active ? "bg-[#FF6A00] text-white border-[#FF6A00] shadow-xs" : "bg-white text-neutral-800 border-[#FFD6BA] hover:bg-[#FFF0E6]"}`,
								children: [
									"#",
									ord.id,
									ord.lojaNome ? ` · ${ord.lojaNome}` : "",
									" (",
									ord.status,
									")"
								]
							}, ord.id);
						})
					})]
				}),
				!hasUserMessages && isClient && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pl-10 space-y-2.5",
					children: CLIENT_QUICK_GROUPS.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] font-black uppercase tracking-wider text-[#B84700]",
							children: group.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-1.5",
							children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: thinking,
								onClick: () => void sendMessageToRobot(item.prompt, item.categoria),
								className: "w-full min-h-[38px] px-2.5 py-2 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[11px] font-extrabold text-neutral-900 hover:text-[#D94D00] transition-colors cursor-pointer shadow-2xs text-center flex items-center justify-center leading-tight",
								children: item.label
							}, item.id))
						})]
					}, group.id))
				}),
				!hasUserMessages && !isClient && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pl-10 space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-extrabold text-neutral-600",
						children: "Escolha um assunto para atendimento imediato:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-1.5",
						children: quickTopics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: thinking,
							onClick: () => void sendMessageToRobot(topic.prompt, topic.categoria),
							className: "text-left px-3 py-2.5 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-xs font-extrabold text-neutral-900 hover:text-[#D94D00] transition-colors cursor-pointer shadow-2xs",
							children: topic.label
						}, topic.id))
					})]
				}),
				bubbles.map((b, idx) => {
					const isLastBot = b.role === "bot" && idx === bubbles.length - 1;
					if (b.role === "user") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "max-w-[85%] rounded-2xl rounded-tr-sm px-3.5 py-2.5 bg-[#FF6A00] text-white text-xs sm:text-sm font-semibold shadow-xs",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "whitespace-pre-line leading-relaxed",
								children: b.text
							})
						})
					}, b.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-full bg-[#FF6A00] text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "max-w-[88%] rounded-2xl rounded-tl-sm px-3.5 py-2.5 bg-white border border-[#FFD6BA] text-xs sm:text-sm text-neutral-800 shadow-xs space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-black uppercase tracking-wide text-[#FF6A00]",
											children: "Robô BTMFood"
										}), b.triage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-1.5 py-0.5 rounded-md bg-[#FFF5EC] border border-[#FFE0C7] text-[10px] font-bold text-[#B84700]",
											children: SUPPORT_CATEGORY_LABELS[b.triage.categoria]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "whitespace-pre-line leading-relaxed",
										children: b.text
									})]
								})]
							}),
							isLastBot && isClient && sessionState === "active" && !thinking && b.triage?.disambiguationOptions && b.triage.disambiguationOptions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pl-10 grid grid-cols-1 sm:grid-cols-3 gap-1.5",
								children: b.triage.disambiguationOptions.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => void sendMessageToRobot(opt.prompt, opt.categoria),
									className: "w-full min-h-[38px] px-2.5 py-2 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FF9E57] text-[11px] font-extrabold text-[#C24A00] transition-colors cursor-pointer text-center flex items-center justify-center leading-tight",
									children: opt.label
								}, `${b.id}-${opt.label}`))
							}),
							isLastBot && isClient && sessionState === "active" && !thinking && b.triage?.showQuickGroups && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pl-10 space-y-2",
								children: CLIENT_QUICK_GROUPS.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] font-black uppercase tracking-wider text-[#B84700]",
										children: group.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 gap-1.5",
										children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => void sendMessageToRobot(item.prompt, item.categoria),
											className: "w-full min-h-[36px] px-2 py-1.5 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[11px] font-extrabold text-neutral-900 hover:text-[#D94D00] transition-colors cursor-pointer text-center flex items-center justify-center leading-tight",
											children: item.label
										}, `${b.id}-${item.id}`))
									})]
								}, `${b.id}-${group.id}`))
							}),
							isLastBot && isClient && sessionState === "active" && !thinking && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pl-10 grid grid-cols-3 gap-1.5",
								children: [
									recentOrders.length > 0 && onViewOrders ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onViewOrders(b.triage?.orderId ?? selectedOrderId ?? void 0),
										className: "h-9 px-2 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[11px] font-extrabold text-neutral-900 transition-colors cursor-pointer text-center truncate",
										children: "Ver meu pedido"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleMarkResolvedByRobot(),
										className: "h-9 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[11px] font-extrabold text-emerald-800 transition-colors cursor-pointer text-center truncate",
										children: "Resolveu!"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: resetConversation,
										className: "h-9 px-2 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[11px] font-extrabold text-neutral-900 transition-colors cursor-pointer text-center truncate",
										children: "Outro assunto"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setHumanOfferRequested(true),
										className: "h-9 px-2 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[11px] font-extrabold text-[#C24A00] transition-colors cursor-pointer text-center truncate",
										children: "Equipe BTM"
									})
								]
							}),
							isLastBot && !isClient && sessionState === "active" && !thinking && b.triage && b.triage.sugestoesRapidas.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pl-10 flex flex-wrap gap-1.5",
								children: b.triage.sugestoesRapidas.map((sug, sIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => void sendMessageToRobot(sug),
									className: "px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[11px] font-bold text-[#D94D00] transition-colors cursor-pointer",
									children: sug
								}, `${b.id}-sug-${sIdx}`))
							})
						]
					}, b.id);
				}),
				thinking && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-8 h-8 rounded-full bg-[#FF6A00] text-white flex items-center justify-center shrink-0",
						children: isClient ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl rounded-tl-sm px-3.5 py-2.5 bg-white border border-[#FFD6BA] text-xs font-bold text-[#B84700] inline-flex items-center gap-1.5",
						children: isClient ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-[#FF6A00] animate-bounce" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-1.5 h-1.5 rounded-full bg-[#FF6A00] animate-bounce",
								style: { animationDelay: "90ms" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-1.5 h-1.5 rounded-full bg-[#FF6A00] animate-bounce",
								style: { animationDelay: "180ms" }
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Robô BTMFood está organizando a melhor solução..." })
					})]
				}),
				isClient && hasUserMessages && !thinking && sessionState === "active" && latestBotTriage && (humanOfferRequested || latestBotTriage.offerHumanCard) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-10 rounded-2xl p-3 border bg-[#FFF3E8] border-[#FF9E57] space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-0.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold text-neutral-900",
							children: "Quer aguardar a análise da Equipe BTM?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-neutral-700 leading-relaxed",
							children: [
								"Vou abrir um chamado já com o resumo da conversa",
								latestBotTriage.pedidoRelacionado ? `, pedido ${latestBotTriage.pedidoRelacionado}` : "",
								" ",
								"e gerar seu número de protocolo."
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: escalating,
							onClick: () => void handleEscalateToHuman(),
							className: "h-9 px-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "w-3.5 h-3.5 shrink-0" }), escalating ? "Abrindo..." : "Abrir chamado"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: escalating,
							onClick: () => void handleMarkResolvedByRobot(),
							className: "h-9 px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 shrink-0" }), escalating ? "Salvando..." : "Já resolveu"]
						})]
					})]
				}),
				!isClient && hasUserMessages && !thinking && sessionState === "active" && latestBotTriage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `ml-10 rounded-2xl p-3 border space-y-2.5 ${latestBotTriage.precisaHumano ? "bg-[#FFF3E8] border-[#FF9E57]" : "bg-white border-[#FFD6BA]"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-0.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold text-neutral-900",
							children: latestBotTriage.precisaHumano ? "Já organizei sua solicitação para a equipe humana!" : "Essa resposta resolveu sua dúvida?"
						}), latestBotTriage.precisaHumano && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-neutral-600",
							children: [
								"Triagem pronta: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: SUPPORT_CATEGORY_LABELS[latestBotTriage.categoria] }),
								" · Prioridade",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: SUPPORT_PRIORITY_LABELS[latestBotTriage.prioridade] }),
								latestBotTriage.pedidoRelacionado ? ` · ${latestBotTriage.pedidoRelacionado}` : "",
								". Toque abaixo para enviar tudo organizado sem precisar repetir."
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: escalating,
							onClick: () => void handleMarkResolvedByRobot(),
							className: "h-9 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 shrink-0" }), escalating ? "Salvando..." : "Sim, resolveu!"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: escalating,
							onClick: () => void handleEscalateToHuman(),
							className: `h-9 px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer ${latestBotTriage.precisaHumano ? "bg-[#FF6A00] hover:bg-[#E55F00] text-white shadow-xs" : "bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#D94D00] border border-[#FFD6BA]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "w-3.5 h-3.5 shrink-0" }), escalating ? "Enviando..." : "Enviar para atendente humano"]
						})]
					})]
				}),
				sessionState === "resolved_by_robot" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-emerald-50 border border-emerald-300 rounded-2xl p-4 space-y-2.5 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-8 h-8 text-emerald-600 mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-black text-emerald-900",
							children: "Que ótimo! Atendimento concluído pelo Robô BTMFood."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-emerald-800",
							children: "Seu histórico ficou registrado. Sempre que precisar, é só chamar por aqui!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap justify-center gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: resetConversation,
								className: "h-9 px-3.5 rounded-xl bg-white border border-emerald-300 text-emerald-800 text-xs font-extrabold cursor-pointer",
								children: "Tirar outra dúvida"
							}), onClose && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								className: "h-9 px-4 rounded-xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer",
								children: "Fechar suporte"
							})]
						})
					]
				}),
				sessionState === "escalated_human" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#FFF4EB] border-2 border-[#FF852E] rounded-2xl p-4 space-y-2.5 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-8 h-8 text-[#FF6A00] mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-black text-neutral-900",
							children: "Chamado aberto para a Equipe BTM!"
						}),
						lastProtocolCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "inline-block px-3 py-1 rounded-lg bg-white border border-[#FFD6BA] font-mono-num text-xs font-black text-[#C24A00]",
							children: ["Protocolo: ", lastProtocolCode]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-neutral-700",
							children: [
								"Enviamos o resumo da conversa",
								latestBotTriage?.pedidoRelacionado ? ` e o pedido ${latestBotTriage.pedidoRelacionado}` : "",
								" ",
								"para análise. Acompanhe a resposta em ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Meus Chamados" }),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap justify-center gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveTab("chamados"),
								className: "h-9 px-4 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold cursor-pointer",
								children: "Ver Meus Chamados"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: resetConversation,
								className: "h-9 px-3.5 rounded-xl bg-white border border-[#FFD6BA] text-[#D94D00] text-xs font-extrabold cursor-pointer",
								children: "Nova conversa"
							})]
						})
					]
				}),
				robotError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-red-50 border border-red-200 rounded-2xl p-3 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2 text-xs text-red-800 font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: robotError })]
					}), !manualFallbackOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setManualFallbackOpen(true),
						className: "h-8 px-3 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "w-3.5 h-3.5" }), "Abrir chamado direto para equipe humana"]
					})]
				}),
				manualFallbackOpen && sessionState === "active" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmitManualFallback,
					className: "bg-white border border-[#FFD6BA] rounded-2xl p-3.5 space-y-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold text-[#FF6A00]",
							children: "Envio direto para a equipe humana"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: manualAssunto,
							onChange: (e) => setManualAssunto(e.target.value),
							placeholder: "Assunto (ex: Estorno pedido #12, cadastro...)",
							className: "w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs focus:outline-none focus:border-[#FF6A00]"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							required: true,
							rows: 3,
							value: manualMensagem,
							onChange: (e) => setManualMensagem(e.target.value),
							placeholder: "Descreva sua solicitação...",
							className: "w-full p-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs focus:outline-none focus:border-[#FF6A00] resize-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 justify-end",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setManualFallbackOpen(false),
								className: "h-9 px-3 rounded-xl bg-neutral-100 text-neutral-700 text-xs font-bold cursor-pointer",
								children: "Cancelar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: escalating,
								className: "h-9 px-4 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold disabled:opacity-50 cursor-pointer",
								children: escalating ? "Enviando..." : "Enviar Chamado"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endRef })
			]
		}), sessionState === "active" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
			onSubmit: (e) => {
				e.preventDefault();
				sendMessageToRobot(inputText);
			},
			className: "px-3 sm:px-4 py-2.5 bg-white border-t border-[#FFD6BA] shrink-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					value: inputText,
					disabled: thinking,
					onChange: (e) => setInputText(e.target.value),
					placeholder: "Escreva sua dúvida para o Robô BTMFood...",
					className: "flex-1 min-w-0 h-11 px-3.5 rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:border-[#FF6A00] disabled:opacity-60"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					disabled: thinking || !inputText.trim(),
					"aria-label": "Enviar mensagem para o robô",
					className: "h-11 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-45 shrink-0 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden sm:inline",
						children: "Enviar"
					})]
				})]
			})
		})] })]
	});
};
export { SupportRobotChat as t };
