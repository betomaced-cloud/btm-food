// src/lib/support-triage.ts
var SUPPORT_CATEGORY_LABELS = {
	PEDIDO: "Pedido",
	PAGAMENTO_REEMBOLSO: "Pagamento / Estorno",
	ENTREGA_ROTA: "Entrega / Rota",
	CADASTRO_CONTA: "Cadastro / Conta",
	REPASSE_FINANCEIRO: "Repasse / Saldo",
	APP_MAPA_TECNICO: "App / Mapa / GPS",
	OUTRO: "Outros"
};
var SUPPORT_PRIORITY_LABELS = {
	URGENTE: "Urgente",
	ALTA: "Alta",
	MEDIA: "Média",
	BAIXA: "Baixa"
};
var SUPPORT_PRIORITY_RANK = {
	URGENTE: 0,
	ALTA: 1,
	MEDIA: 2,
	BAIXA: 3
};
function getQuickTopicsForOrigin(origem) {
	if (origem === "ENTREGADOR") return [
		{
			id: "ent-entrega",
			categoria: "ENTREGA_ROTA",
			label: "Problema na entrega / GPS",
			prompt: "Estou com uma dúvida ou problema na entrega, chegada na loja/cliente ou GPS."
		},
		{
			id: "ent-ganhos",
			categoria: "REPASSE_FINANCEIRO",
			label: "Ganhos, repasse ou rota múltipla",
			prompt: "Quero entender meus ganhos, saldo a receber, repasse ou regra de rota múltipla."
		},
		{
			id: "ent-mapa",
			categoria: "APP_MAPA_TECNICO",
			label: "Mapa 3D / Mapa Offline",
			prompt: "Preciso de ajuda com o Mapa 3D interno, tema claro/escuro ou baixar mapa offline da minha região."
		},
		{
			id: "ent-conta",
			categoria: "CADASTRO_CONTA",
			label: "Cadastro, veículo ou conta em reserva",
			prompt: "Preciso de ajuda com meu cadastro, troca de veículo, verificação facial ou status da conta."
		},
		{
			id: "ent-outro",
			categoria: "OUTRO",
			label: "Outro assunto",
			prompt: "Tenho outra dúvida sobre o aplicativo do entregador."
		}
	];
	if (origem === "LOJA") return [
		{
			id: "loja-pedido",
			categoria: "PEDIDO",
			label: "Pedido, preparo ou cancelamento",
			prompt: "Preciso de ajuda com um pedido, tempo de preparo, devolução ou cancelamento."
		},
		{
			id: "loja-entregador",
			categoria: "ENTREGA_ROTA",
			label: "Entregador / Retirada na loja",
			prompt: "Tenho uma dúvida ou problema relacionado à retirada do pedido pelo entregador."
		},
		{
			id: "loja-cardapio",
			categoria: "APP_MAPA_TECNICO",
			label: "Cardápio, horários ou abrir loja",
			prompt: "Preciso de ajuda para editar cardápio, preços, horários, pino no mapa ou abrir/fechar minha loja."
		},
		{
			id: "loja-repasse",
			categoria: "REPASSE_FINANCEIRO",
			label: "Repasses e financeiro da loja",
			prompt: "Quero tirar dúvidas sobre vendas, saldo da loja, taxas ou repasses financeiros."
		},
		{
			id: "loja-outro",
			categoria: "OUTRO",
			label: "Outro assunto",
			prompt: "Tenho outra solicitação sobre o painel da minha loja."
		}
	];
	return [
		{
			id: "cli-pedido",
			categoria: "PEDIDO",
			label: "Acompanhar ou atraso no pedido",
			prompt: "Quero saber o andamento do meu pedido ou resolver um atraso na entrega."
		},
		{
			id: "cli-pagamento",
			categoria: "PAGAMENTO_REEMBOLSO",
			label: "Pagamento, PIX, cartão ou estorno",
			prompt: "Tenho uma dúvida ou problema com pagamento (PIX, cartão, dinheiro), crédito ou estorno."
		},
		{
			id: "cli-item",
			categoria: "ENTREGA_ROTA",
			label: "Item errado, faltando ou código",
			prompt: "Tive um problema com item errado, faltando, entrega ou código de recebimento."
		},
		{
			id: "cli-conta",
			categoria: "CADASTRO_CONTA",
			label: "Conta, endereço ou cupom",
			prompt: "Preciso de ajuda com minha conta, endereço de entrega, cupom ou carteira BTMFood."
		},
		{
			id: "cli-outro",
			categoria: "OUTRO",
			label: "Outro assunto",
			prompt: "Preciso de ajuda com outro assunto no BTMFood."
		}
	];
}
function buildOrganizedTicketPayload(params) {
	const catLabel = SUPPORT_CATEGORY_LABELS[params.categoria] || "Suporte";
	const prioTag = params.resolvedByRobot ? "RESOLVIDO ROBÔ" : params.prioridade;
	const pedidoSuffix = params.pedidoRelacionado?.trim() ? ` (${params.pedidoRelacionado.trim()})` : "";
	const resumoCurto = (params.resumoOrganizado || "Solicitação de suporte").replace(/\s+/g, " ").trim();
	const assunto = `[${prioTag} · ${catLabel}] ${resumoCurto}${pedidoSuffix}`.slice(0, 155);
	const transcriptLines = params.history.slice(-14).map((t) => `${t.role === "user" ? "Usuário" : "Robô BTMFood"}: ${t.text.trim()}`).join("\n");
	const lines = [
		`[TRIAGEM ROBÔ BTMFOOD]`,
		`Categoria: ${catLabel} (${params.categoria})`,
		`Prioridade: ${params.prioridade}`
	];
	if (params.pedidoRelacionado?.trim()) lines.push(`Pedido relacionado: ${params.pedidoRelacionado.trim()}`);
	lines.push(`Resumo: ${resumoCurto}`);
	if (params.motivoEscalonamento?.trim() && !params.resolvedByRobot) lines.push(`Motivo para humano: ${params.motivoEscalonamento.trim()}`);
	if (transcriptLines) lines.push("", "--- Histórico com o Robô ---", transcriptLines);
	const mensagem = lines.join("\n").slice(0, 1950);
	if (params.resolvedByRobot) return {
		origem: params.origem,
		remetenteNome: params.remetenteNome.trim() || "Usuário BTMFood",
		assunto,
		mensagem,
		status: "RESOLVIDO",
		respostaAdm: `Atendimento concluído automaticamente pelo Robô BTMFood (${catLabel}).`
	};
	return {
		origem: params.origem,
		remetenteNome: params.remetenteNome.trim() || "Usuário BTMFood",
		assunto,
		mensagem,
		status: "ABERTO"
	};
}
function parseSupportTicketMeta(assunto, mensagem) {
	const rawAssunto = String(assunto ?? "").trim();
	const rawMsg = String(mensagem ?? "").trim();
	let priority = null;
	let category = null;
	let categoryLabel = null;
	let resolvedByRobot = false;
	let cleanAssunto = rawAssunto;
	const subjectMatch = rawAssunto.match(/^\[(URGENTE|ALTA|MEDIA|BAIXA|RESOLVIDO ROBÔ)\s*·\s*([^\]]+)\]\s*(.*)$/i);
	if (subjectMatch) {
		const tag = subjectMatch[1].toUpperCase();
		if (tag === "RESOLVIDO ROBÔ") {
			resolvedByRobot = true;
			priority = "BAIXA";
		} else if (tag === "URGENTE" || tag === "ALTA" || tag === "MEDIA" || tag === "BAIXA") priority = tag;
		categoryLabel = subjectMatch[2].trim();
		cleanAssunto = subjectMatch[3].trim() || rawAssunto;
	}
	if (!rawMsg.startsWith("[TRIAGEM ROBÔ BTMFOOD]")) return {
		priority,
		category,
		categoryLabel,
		resolvedByRobot,
		cleanAssunto,
		summary: null,
		escalationReason: null,
		relatedOrder: null,
		transcript: null,
		plainMessage: rawMsg
	};
	const [headerBlock, transcriptBlock] = rawMsg.split("\n--- Histórico com o Robô ---\n");
	const headerLines = headerBlock.split("\n");
	let summary = null;
	let escalationReason = null;
	let relatedOrder = null;
	for (const line of headerLines) {
		const catLine = line.match(/^Categoria:\s*(.+?)\s*\(([A-Z_]+)\)$/);
		if (catLine) {
			categoryLabel = catLine[1].trim();
			const code = catLine[2].trim();
			if (code in SUPPORT_CATEGORY_LABELS) category = code;
			continue;
		}
		const prioLine = line.match(/^Prioridade:\s*(URGENTE|ALTA|MEDIA|BAIXA)$/i);
		if (prioLine && !priority) {
			priority = prioLine[1].toUpperCase();
			continue;
		}
		const orderLine = line.match(/^Pedido relacionado:\s*(.+)$/);
		if (orderLine) {
			relatedOrder = orderLine[1].trim();
			continue;
		}
		const sumLine = line.match(/^Resumo:\s*(.+)$/);
		if (sumLine) {
			summary = sumLine[1].trim();
			continue;
		}
		const escLine = line.match(/^Motivo para humano:\s*(.+)$/);
		if (escLine) escalationReason = escLine[1].trim();
	}
	return {
		priority,
		category,
		categoryLabel,
		resolvedByRobot,
		cleanAssunto,
		summary,
		escalationReason,
		relatedOrder,
		transcript: transcriptBlock ? transcriptBlock.trim() : null,
		plainMessage: summary || rawMsg
	};
}
export { getQuickTopicsForOrigin as a, buildOrganizedTicketPayload as i, SUPPORT_PRIORITY_LABELS as n, parseSupportTicketMeta as o, SUPPORT_PRIORITY_RANK as r, SUPPORT_CATEGORY_LABELS as t };
