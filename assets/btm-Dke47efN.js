// src/types/btm.ts
var BTMFOOD_LOGO_URL = "/assets/aistudio/btm_c_transparent.png?v=20261209";
var BTMFOOD_ICON_CLIENTE_URL = "/assets/aistudio/btm_c_transparent.png?v=20261209";
var BTMFOOD_ICON_LOJA_URL = "/assets/aistudio/btm_L_c3ae68a6.png?v=20261206c";
var BTMFOOD_ICON_ENTREGADOR_URL = "/assets/aistudio/Btm_entregas_d62a1e12.png?v=20261206b";
var BTMFOOD_ICON_ADM_URL = "/assets/aistudio/ADM_a5ef7976.png?v=20261206b";
var BTMFOOD_PROMO_COMBO_URL = "/src/assets/images/btmfood_promo_combo_1795731802683.jpg";
var BTMFOOD_PROMO_PIZZA_URL = "/src/assets/images/btmfood_promo_pizza_1795731803698.jpg";
var ADM_SIDEBAR_TABS = [
	"Meu Painel",
	"Atendimentos",
	"Caixa",
	"Cupom e Avisos",
	"Cupom Especial",
	"Carrossel Publicidade",
	"Cartões Presente BTM",
	"Sócios",
	"Colaboradores",
	"Registros",
	"Map"
];
var SOCIO_PERMISSION_TABS = [
	"Meu Painel",
	"Atendimentos",
	"Cupom e Avisos",
	"Cupom Especial",
	"Map"
];
var LEGACY_ATENDIMENTOS_TABS = [
	"Loja",
	"Entregador",
	"Cliente",
	"Pedidos"
];
var OWNER_BYPASS_EMAIL = "beto.maced@gmail.com";
function isOwnerBypassEmail(email) {
	return String(email ?? "").trim().toLowerCase() === OWNER_BYPASS_EMAIL;
}
var ALEGRE_ES_CENTER = {
	lat: -20.7631,
	lng: -41.5331
};
var STORE_CATEGORY_PRESETS = [
	"Delivery",
	"Supermercado",
	"Farmácia",
	"Água e Gás"
];
var DELIVERY_MENU_CATEGORY_PRESETS = [
	"Restaurante",
	"Pizzas",
	"Hambúrgueres",
	"Lanchonete",
	"Açaí & Sobremesas",
	"Japonesa",
	"Marmitex",
	"Bebidas",
	"Salgados & Padaria",
	"Outro"
];
var AGUA_E_GAS_COMMISSION_PCT = 4.7;
var DELIVERY_OWN_DRIVER_COMMISSION_PCT = 4.7;
var DRIVER_VEHICLE_OPTIONS = [
	{
		id: "BICICLETA",
		label: "Bicicleta",
		defaultMaxKm: 2
	},
	{
		id: "BIKE_ELETRICA",
		label: "Bike elétrica",
		defaultMaxKm: 4
	},
	{
		id: "MOTO",
		label: "Moto",
		defaultMaxKm: 7
	},
	{
		id: "CARRO",
		label: "Carro",
		defaultMaxKm: 9
	}
];
var DRIVER_VEHICLE_REQUESTS_CONFIG_KEY = "entregador_troca_veiculo_pedidos";
function normalizeDriverVehicleType(raw) {
	const norm = String(raw ?? "MOTO").trim().toUpperCase();
	if (norm === "BICICLETA" || norm.includes("BICICLETA")) return "BICICLETA";
	if (norm === "BIKE_ELETRICA" || norm.includes("ELETRICA") || norm.includes("ELÉTRICA") || norm.includes("BIKE")) return "BIKE_ELETRICA";
	if (norm === "CARRO" || norm.includes("CARRO")) return "CARRO";
	return "MOTO";
}
function getDriverVehicleDisplayLabel(tipoVeiculo, veiculo) {
	const normType = normalizeDriverVehicleType(tipoVeiculo || veiculo);
	const found = DRIVER_VEHICLE_OPTIONS.find((opt) => opt.id === normType);
	if (found) return found.label;
	return String(veiculo ?? "").trim() || "Moto";
}
function parseDriverVehicleChangeRequests(configuracoes) {
	const raw = configuracoes?.find((c) => c.chave === DRIVER_VEHICLE_REQUESTS_CONFIG_KEY)?.valor;
	if (!raw) return [];
	try {
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((item) => Boolean(item) && typeof item.id === "string" && typeof item.entregadorId === "number" && typeof item.veiculoSolicitadoTipo === "string").sort((a, b) => new Date(b.solicitadoEm || 0).getTime() - new Date(a.solicitadoEm || 0).getTime());
	} catch {
		return [];
	}
}
var BTMFOOD_TERMO_CLIENTE = [
	"Tenho mais de 18 anos ou estou usando com permissão de um responsável.",
	"Meus dados (nome, telefone, endereço e localização) são verdadeiros e serão usados só para fazer a entrega do meu pedido, conforme a Lei LGPD.",
	"Entendo que o BTMFood só faz a conexão entre mim, a loja e o entregador. A qualidade, preparo e preço da comida são responsabilidade da loja.",
	"Vou pagar o valor total do pedido + taxa de entrega, conforme mostrado antes de confirmar.",
	"Vou ficar atento ao celular e atender o entregador. Sei que ele vai esperar 15 minutos. Se eu não atender, o pedido pode ser devolvido e eu perco o valor pago.",
	"Não vou xingar, ameaçar ou ofender o entregador e a loja. Se eu fizer isso, minha conta pode ser bloqueada.",
	"Se eu cancelar depois que a loja já começou a preparar, entendo que posso não ter reembolso total.",
	"Sei que posso pedir para ver, corrigir ou apagar meus dados a qualquer momento, falando com o suporte do BTMFood."
];
var BTMFOOD_TERMO_LOJA = [
	"Sou maior de 18 anos e sou responsável pela minha loja.",
	"Sou responsável pela qualidade, preparo, higiene, embalagem, preço e descrição dos meus produtos. O BTMFood não prepara comida.",
	"Entendo que NÃO sou funcionário do BTMFood. Sou parceiro independente. Não tenho salário, horário fixo ou vínculo de emprego com o BTMFood.",
	"Vou manter meu cardápio, preços e horário de funcionamento atualizados no BTMFood.",
	"Concordo em pagar a taxa do BTMFood por pedido, conforme combinado. Sei que a taxa é descontada do meu repasse.",
	"Vou aceitar e preparar os pedidos dentro do tempo que eu prometi no app. Se eu demorar muito ou cancelar muito, posso ser suspenso.",
	"Concordo que o BTMFood use nome, logo, fotos e cardápio da minha loja só para divulgar no app.",
	"Sou responsável pelos meus funcionários, entregas próprias (se tiver) e impostos da minha loja.",
	"Vou tratar cliente e entregador com respeito. Se houver reclamação grave, fraude ou comida estragada, minha conta pode ser suspensa.",
	"Entendo que meus dados serão usados só para fazer o app funcionar, conforme a Lei LGPD."
];
var BTMFOOD_TERMO_ENTREGADOR = [
	"Tenho mais de 18 anos, documentação válida e capacidade legal para realizar entregas pelo BTMFood.",
	"Meus dados (nome, CPF, endereço, cidade, telefone e tipo de veículo) e minha selfie são verdadeiros e conferidos conforme a LGPD.",
	"Entendo que atuo de forma independente usando o BTMFood para receber corridas na região compatível com meu veículo.",
	"Comprometo-me a usar GPS real e não utilizar apps de localização falsa (Fake GPS), Modo Desenvolvedor ativo ou ferramentas de fraude.",
	"Estou ciente do prazo para aceitar corridas e do limite de tempo para coleta na loja após aceitar o pedido.",
	"Ao chegar na loja (dentro de 50 metros), confirmarei a coleta e seguirei a rota até o endereço do cliente com segurança.",
	"Só finalizarei a entrega após conferir com o cliente o código de 4 dígitos exibido no app do cliente.",
	"Se o cliente não atender, aguardarei os 15 minutos obrigatórios e, se não localizar, devolverei o pedido à loja mediante código de devolução (recebendo R$ 0,60/km ou valor vigente).",
	"Caso o veículo quebre ou fure o pneu, solicitarei ao Suporte do BTMFood a transferência do pedido antes de repassar a encomenda.",
	"Sei que recusar corridas em sequência reduz meu nível (1 → 2 → 3) e aplica pausas automáticas progressivas na plataforma.",
	"Tratarei clientes, lojistas e equipe do BTMFood com respeito, sem agressões verbais ou ameaças.",
	"Sei que posso solicitar revisão, correção ou exclusão dos meus dados falando com o suporte do BTMFood."
];
var TERMS_CONFIG_KEY_CLIENTE = "termo_digital_cliente";
var TERMS_CONFIG_KEY_LOJA = "termo_escrito_loja";
var TERMS_CONFIG_KEY_ENTREGADOR = "termo_escrito_entregador";
function resolveTermsClauses(customText, fallback) {
	const cleaned = String(customText ?? "").split(/\r?\n/).map((line) => line.trim()).filter((line) => line.length > 0);
	return cleaned.length > 0 ? cleaned : fallback;
}
function formatTermsClausesForEditor(customText, fallback) {
	const raw = String(customText ?? "").trim();
	if (raw) return raw;
	return fallback.join("\n");
}
var AVISO_RESPONSABILIDADE_CLIMA = "ATENÇÃO: Marque a verdade. O sistema cruza sua informação com os outros entregadores, a loja e a previsão do tempo. Mentir para se beneficiar gera responsabilidade.";
function formatClimaDeclaracaoLabel(clima) {
	if (clima === "TEMPO_BOM") return "Tempo bom";
	if (clima === "MAU_TEMPO") return "Mau tempo (chuva / barro / estrada ruim)";
	return "Não declarado";
}
function normalizeCityForMatch(raw) {
	return String(raw ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s*[-/,]\s*[a-z]{2}\s*$/i, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}
function areSameCity(cityA, cityB) {
	const a = normalizeCityForMatch(cityA);
	const b = normalizeCityForMatch(cityB);
	if (!a || !b) return false;
	return a === b;
}
var DRIVER_CALL_TIMEOUT_MS = 12e4;
function isSupermercadoCategory(categoria, restrictedCategoriesList) {
	const norm = String(categoria ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
	if (!norm) return false;
	if (restrictedCategoriesList && restrictedCategoriesList.length > 0) return restrictedCategoriesList.some((cat) => {
		const catNorm = cat.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
		return catNorm && norm.includes(catNorm);
	});
	return /\b(supermercado|hipermercado|minimercado|mercado|mercearia|atacarejo)\b/.test(norm);
}
function isFarmaciaCategory(categoria) {
	const norm = String(categoria ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
	if (!norm) return false;
	return /\b(farmacia|drogaria)\b/.test(norm);
}
function isAguaEGasCategory(categoria) {
	const norm = String(categoria ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
	if (!norm) return false;
	return norm === "agua e gas" || norm.includes("agua") && norm.includes("gas") || norm === "agua/gas" || norm === "gas e agua";
}
function isDeliveryCategory(categoria) {
	if (!categoria) return true;
	if (isSupermercadoCategory(categoria)) return false;
	if (isFarmaciaCategory(categoria)) return false;
	if (isAguaEGasCategory(categoria)) return false;
	return true;
}
function normalizeStoreSignupCategory(categoria) {
	if (isSupermercadoCategory(categoria)) return "Supermercado";
	if (isFarmaciaCategory(categoria)) return "Farmácia";
	if (isAguaEGasCategory(categoria)) return "Água e Gás";
	return "Delivery";
}
function toGrams(kg) {
	const num = typeof kg === "number" ? kg : Number(String(kg ?? 0).replace(",", "."));
	if (!Number.isFinite(num) || num <= 0) return 0;
	return Math.round(num * 1e3);
}
function fromGrams(grams) {
	return Math.round(Math.max(0, grams)) / 1e3;
}
function formatWeightKg(kg) {
	const safe = Number(kg ?? 0);
	if (!Number.isFinite(safe) || safe <= 0) return "0 kg";
	return `${(Math.round(safe * 100) / 100).toLocaleString("pt-BR", { maximumFractionDigits: 2 })} kg`;
}
function evaluateOrderWeightRules(params) {
	const { loja, itens, tipoEntrega = "ENTREGA", maxAppSupermarketKg = 7, restrictedCategories } = params;
	const pesoTotalGrams = itens.reduce((sum, it) => sum + toGrams(it.pesoKg ?? 0) * Math.max(0, Math.floor(Number(it.qtd) || 0)), 0);
	const pesoTotalKg = fromGrams(pesoTotalGrams);
	const isSupermercado = isSupermercadoCategory(loja?.categoria, restrictedCategories);
	const usaEntregadorProprio = Boolean(loja?.usaEntregadorProprio);
	if (!isSupermercado) return {
		isSupermercado: false,
		usaEntregadorProprio,
		modoPeso: "SEM_LIMITE",
		pesoTotalKg,
		pesoTotalGrams,
		limitePesoKg: null,
		travaBtmAtiva: false,
		pesoExcedido: false,
		mensagem: "Sem limite de peso."
	};
	if (!usaEntregadorProprio) {
		if (tipoEntrega === "RETIRADA") return {
			isSupermercado: true,
			usaEntregadorProprio: false,
			modoPeso: "SEM_LIMITE",
			pesoTotalKg,
			pesoTotalGrams,
			limitePesoKg: null,
			travaBtmAtiva: false,
			pesoExcedido: false,
			mensagem: "Retirada no local: sem trava de entregador do BTMFood."
		};
		const limitKg = maxAppSupermarketKg > 0 ? maxAppSupermarketKg : 7;
		const exceeded = pesoTotalGrams > Math.round(limitKg * 1e3);
		return {
			isSupermercado: true,
			usaEntregadorProprio: false,
			modoPeso: "BTM_7KG",
			pesoTotalKg,
			pesoTotalGrams,
			limitePesoKg: limitKg,
			travaBtmAtiva: true,
			pesoExcedido: exceeded,
			mensagem: exceeded ? `Limite de ${formatWeightKg(limitKg)} excedido para entrega pelo BTMFood. Retire algum item do carrinho para continuar.` : `Supermercado com entregador do BTMFood: limite de ${formatWeightKg(limitKg)} por pedido.`
		};
	}
	const rawCustom = Number(loja?.limitePesoKg ?? 0);
	const customLimitKg = Number.isFinite(rawCustom) && rawCustom > 0 ? Math.round(rawCustom * 100) / 100 : null;
	if (customLimitKg !== null) {
		const maxGrams = toGrams(customLimitKg);
		const exceeded = tipoEntrega !== "RETIRADA" && pesoTotalGrams > maxGrams;
		return {
			isSupermercado: true,
			usaEntregadorProprio: true,
			modoPeso: "PROPRIO_COM_LIMITE",
			pesoTotalKg,
			pesoTotalGrams,
			limitePesoKg: customLimitKg,
			travaBtmAtiva: false,
			pesoExcedido: exceeded,
			mensagem: exceeded ? `Peso total (${formatWeightKg(pesoTotalKg)}) acima do limite de ${formatWeightKg(customLimitKg)} definido pelo supermercado. Retire algum item.` : `Entregador próprio do supermercado (limite definido: ${formatWeightKg(customLimitKg)} — BTMFood não trava).`
		};
	}
	return {
		isSupermercado: true,
		usaEntregadorProprio: true,
		modoPeso: "PROPRIO_SEM_LIMITE",
		pesoTotalKg,
		pesoTotalGrams,
		limitePesoKg: null,
		travaBtmAtiva: false,
		pesoExcedido: false,
		mensagem: "Entregador próprio do supermercado — sem trava de peso pelo BTMFood."
	};
}
var DEFAULT_GFOOD_STORE_FEE_TABLE = [
	{
		id: "f1",
		label: "Até R$ 15,00",
		minCents: 0,
		maxCents: 1500,
		ate2kmCents: 10,
		ate5kmCents: 30,
		ate7kmCents: 50,
		ate9kmCents: 70,
		ate11kmCents: 100
	},
	{
		id: "f2",
		label: "Até R$ 30,00",
		minCents: 1501,
		maxCents: 3e3,
		ate2kmCents: 20,
		ate5kmCents: 60,
		ate7kmCents: 100,
		ate9kmCents: 140,
		ate11kmCents: 200
	},
	{
		id: "f3",
		label: "Até R$ 50,00",
		minCents: 3001,
		maxCents: 5e3,
		ate2kmCents: 34,
		ate5kmCents: 100,
		ate7kmCents: 167,
		ate9kmCents: 233,
		ate11kmCents: 333
	},
	{
		id: "f4",
		label: "Até R$ 80,00",
		minCents: 5001,
		maxCents: 8e3,
		ate2kmCents: 54,
		ate5kmCents: 160,
		ate7kmCents: 266,
		ate9kmCents: 374,
		ate11kmCents: 534
	},
	{
		id: "f5",
		label: "Até R$ 120,00",
		minCents: 8001,
		maxCents: 14999,
		ate2kmCents: 80,
		ate5kmCents: 240,
		ate7kmCents: 400,
		ate9kmCents: 560,
		ate11kmCents: 800
	},
	{
		id: "f6",
		label: "R$ 150,00 ACIMA",
		minCents: 15e3,
		maxCents: null,
		ate2kmCents: 100,
		ate5kmCents: 300,
		ate7kmCents: 500,
		ate9kmCents: 700,
		ate11kmCents: 1e3
	}
];
var DEFAULT_TAXA_LOJA_APP_PCT = 4.7;
var DEFAULT_ENTREGADOR_APP_TAXA_INICIAL = 3.5;
var DEFAULT_TRANSITO_MENSAGENS = [
	"Use sempre o capacete bem afivelado — sua segurança vem em primeiro lugar.",
	"Respeite o sinal vermelho e a faixa de pedestres em todas as entregas.",
	"Mantenha distância segura dos carros e redobre a atenção nos cruzamentos.",
	"Evite mexer no celular com a moto em movimento — pare em local seguro.",
	"Use a seta antes de mudar de faixa e mantenha os faróis sempre acesos.",
	"Em pista molhada ou à noite, reduza a velocidade — nenhuma entrega vale sua vida."
];
function parseGfoodStoreFeeTable(configs) {
	const row = configs.find((c) => c.chave === "tabela_taxas_loja_json");
	if (!row || !row.valor) return DEFAULT_GFOOD_STORE_FEE_TABLE;
	try {
		const parsed = JSON.parse(row.valor);
		if (Array.isArray(parsed) && parsed.length > 0) return parsed.map((r, idx) => ({
			id: String(r.id || `f${idx + 1}`),
			label: String(r.label || `Faixa ${idx + 1}`),
			minCents: Math.max(0, Math.round(Number(r.minCents) || 0)),
			maxCents: r.maxCents === null || r.maxCents === void 0 ? null : Math.max(0, Math.round(Number(r.maxCents) || 0)),
			ate2kmCents: Math.max(0, Math.round(Number(r.ate2kmCents) || 0)),
			ate5kmCents: Math.max(0, Math.round(Number(r.ate5kmCents) || 0)),
			ate7kmCents: Math.max(0, Math.round(Number(r.ate7kmCents) || 0)),
			ate9kmCents: Math.max(0, Math.round(Number(r.ate9kmCents) || 0)),
			ate11kmCents: Math.max(0, Math.round(Number(r.ate11kmCents) || 0))
		}));
	} catch {}
	return DEFAULT_GFOOD_STORE_FEE_TABLE;
}
function parseGfoodPlatformRules(configs) {
	const strMap = {};
	const numMap = {};
	for (const c of Array.isArray(configs) ? configs : []) {
		strMap[c.chave] = c.valor;
		const parsed = Number(String(c.valor).replace(",", "."));
		if (Number.isFinite(parsed) && parsed >= 0) numMap[c.chave] = parsed;
	}
	const categoriasLimitePeso = (strMap.categorias_limite_peso ?? "Supermercado").split(",").map((s) => s.trim()).filter(Boolean);
	const rawEntregadorPct = numMap.taxa_entregador_app_pct ?? 25;
	const rawLojaPct = numMap.taxa_loja_app_pct ?? 4.7;
	return {
		taxaEntregadorAppPct: Math.min(100, Math.max(0, Math.round(rawEntregadorPct * 100) / 100)),
		taxaLojaAppPct: Math.min(100, Math.max(0, Math.round(rawLojaPct * 100) / 100)),
		entregadorAppTaxaInicial: Math.max(0, Math.round((numMap.entregador_app_taxa_inicial ?? 3.5) * 100) / 100),
		entregadorAppValorKm: Math.max(0, Math.round((numMap.entregador_app_valor_km ?? 1) * 100) / 100),
		raioClientePadraoKm: Math.max(1, numMap.raio_cliente_padrao_km ?? 7),
		raioClienteCapitalKm: Math.max(1, numMap.raio_cliente_capital_km ?? 10),
		coberturaEntregaKm: Math.min(100, Math.max(1, Math.round((numMap.cobertura_entrega_km ?? 15) * 10) / 10)),
		raioEntregadorKm: Math.min(100, Math.max(1, Math.round((numMap.raio_entregador_km ?? 12) * 10) / 10)),
		limitePesoSupermercadoKg: Math.max(.5, numMap.limite_peso_supermercado_kg ?? 7),
		categoriasLimitePeso: categoriasLimitePeso.length > 0 ? categoriasLimitePeso : ["Supermercado"],
		taxaServicoEntregadorProprioCents: Math.round((numMap.taxa_servico_entregador_proprio ?? 0) * 100),
		taxaDevolucaoPorKmCents: Math.round((numMap.taxa_devolucao_por_km ?? .6) * 100),
		fatorAte2kmPct: Math.min(200, Math.max(1, numMap.fator_ate_2km_pct ?? 60)),
		aplicarFatorAte2km: String(strMap.aplicar_fator_ate_2km ?? "false").toLowerCase() === "true",
		veiculoKmBicicleta: Math.max(.5, numMap.veiculo_km_bicicleta ?? 2),
		veiculoKmBikeEletrica: Math.max(.5, numMap.veiculo_km_bike_eletrica ?? 4),
		veiculoKmMoto: Math.max(.5, numMap.veiculo_km_moto ?? 7),
		veiculoKmCarro: Math.max(.5, numMap.veiculo_km_carro ?? 9),
		valorMinParcelamentoCartao: Math.max(1, numMap.valor_min_parcelamento_cartao ?? 50),
		linkCobrancaMercadoPago: (strMap.link_cobranca_mercadopago ?? "").trim(),
		chovendoAgora: String(strMap.chovendo_agora ?? "false").toLowerCase() === "true",
		lojaEntregadorUrl: (strMap.loja_entregador_url ?? "").trim(),
		transitoMensagensAtivo: String(strMap.transito_mensagens_ativo ?? "true").toLowerCase() !== "false",
		transitoMensagens: (() => {
			const raw = strMap.transito_mensagens_lista;
			if (typeof raw !== "string" || !raw.trim()) return DEFAULT_TRANSITO_MENSAGENS;
			const lines = raw.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
			return lines.length > 0 ? lines : DEFAULT_TRANSITO_MENSAGENS;
		})(),
		fidelidadeAtiva: String(strMap.fidelidade_ativa ?? String(true)).toLowerCase() !== "false",
		fidelidadeCashbackPct: Math.min(2, Math.max(0, Math.round((numMap.fidelidade_cashback_pct ?? 1) * 100) / 100)),
		fidelidadeTetoLucroAppPct: Math.min(40, Math.max(0, Math.round((numMap.fidelidade_teto_lucro_app_pct ?? 25) * 100) / 100)),
		fidelidadeMinimoResgate: Math.min(200, Math.max(5, Math.round((numMap.fidelidade_minimo_resgate ?? 20) * 100) / 100)),
		tabelaTaxasLoja: parseGfoodStoreFeeTable(Array.isArray(configs) ? configs : [])
	};
}
function getVehicleMaxKm(tipoVeiculo, rules) {
	const norm = String(tipoVeiculo ?? "MOTO").trim().toUpperCase();
	if (norm === "BICICLETA") return rules?.veiculoKmBicicleta ?? 2;
	if (norm === "BIKE_ELETRICA" || norm === "BIKE ELÉTRICA") return rules?.veiculoKmBikeEletrica ?? 4;
	if (norm === "CARRO") return rules?.veiculoKmCarro ?? 9;
	return rules?.veiculoKmMoto ?? 7;
}
var DEFAULT_DELIVERY_PRICING = {
	taxaMinimaCliente: 5,
	repasseMinimoEntregador: 4,
	kmInclusosTaxaMinima: 4,
	valorKmExtraCliente: 1,
	pctEntregadorKmExtra: 80,
	taxaPedidoLoja: 0
};
var PRICING_CONFIG_KEYS = [
	{
		chave: "taxa_entregador_app_pct",
		defaultValor: "25",
		label: "% do entregador para o app",
		hint: "Percentual descontado da taxa de entrega para o app (padrão 25%)."
	},
	{
		chave: "taxa_loja_app_pct",
		defaultValor: "4.7",
		label: "% da loja para o app",
		hint: "Percentual descontado sobre o valor do pedido da loja para o app (padrão 4,7%)."
	},
	{
		chave: "taxa_servico_entregador_proprio",
		defaultValor: "0.00",
		label: "Taxa de serviço quando a loja usa entregador próprio (R$)",
		hint: "Substituída pelas taxas percentuais configuradas no Financeiro do ADM."
	},
	{
		chave: "fator_ate_2km_pct",
		defaultValor: "60",
		label: "Fator percentual para entregas até 2 km (%)",
		hint: "Editável pelo ADM (padrão 60%). Quando ativado, aplica essa % sobre as taxas até 2 km."
	},
	{
		chave: "taxa_devolucao_por_km",
		defaultValor: "0.60",
		label: "Valor pago ao entregador por km na devolução (R$/km)",
		hint: "Padrão: R$ 0,60 por km rodado quando cliente não atende em 15 min e há devolução à loja."
	},
	{
		chave: "taxa_minima_cliente",
		defaultValor: "5.00",
		label: "Taxa mínima de entrega (Cliente paga - R$)",
		hint: "Valor base exibido quando aplicável."
	},
	{
		chave: "repasse_minimo_entregador",
		defaultValor: "4.00",
		label: "Repasse mínimo do entregador (R$)",
		hint: "Valor mínimo repassado ao entregador por corrida."
	},
	{
		chave: "km_inclusos_taxa_minima",
		defaultValor: "4",
		label: "Distância inclusa na taxa mínima (km)",
		hint: "Até essa quilometragem vale a taxa fixa."
	},
	{
		chave: "valor_km_extra_cliente",
		defaultValor: "1.00",
		label: "Valor por km extra (R$/km)",
		hint: "Valor por km adicional."
	},
	{
		chave: "pct_entregador_km_extra",
		defaultValor: "80",
		label: "Percentual do entregador no km extra (%)",
		hint: "Ex: 80% vai para o entregador e 20% fica para o app."
	},
	{
		chave: "taxa_pedido_loja",
		defaultValor: "0.00",
		label: "Taxa padrão fallback por pedido (R$)",
		hint: "Usada apenas se a faixa não corresponder à tabela BTMFood."
	}
];
var BTM_PIX_KEY_ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";
function isEmailLikePixKey(value) {
	const trimmed = String(value ?? "").trim();
	if (!trimmed) return false;
	return trimmed.includes("@");
}
function generateRandomBtmPixKey() {
	const randomBlock = (len) => {
		const chars = [];
		const cryptoApi = typeof globalThis !== "undefined" ? globalThis.crypto : void 0;
		if (cryptoApi && typeof cryptoApi.getRandomValues === "function") {
			const bytes = new Uint8Array(len);
			cryptoApi.getRandomValues(bytes);
			for (let i = 0; i < len; i += 1) chars.push(BTM_PIX_KEY_ALPHABET[bytes[i] % 31]);
			return chars.join("");
		}
		for (let i = 0; i < len; i += 1) chars.push(BTM_PIX_KEY_ALPHABET[Math.floor(Math.random() * 31)]);
		return chars.join("");
	};
	return `btmfood-${randomBlock(4)}-${randomBlock(4)}-pagamento`;
}
function sanitizePublicPixKey(rawKey, fallbackKey) {
	const cleanRaw = String(rawKey ?? "").trim();
	if (cleanRaw && !isEmailLikePixKey(cleanRaw)) return cleanRaw;
	const cleanFallback = String(fallbackKey ?? "").trim();
	if (cleanFallback && !isEmailLikePixKey(cleanFallback)) return cleanFallback;
	return generateRandomBtmPixKey();
}
var PIX_CONFIG_DEFAULTS = {
	chavePixPlataforma: "btmfood-8f3k-92md-pagamento",
	nomeRecebedorPix: "BTMFood Delivery",
	cidadePix: "BRASIL"
};
var DISPATCH_CONFIG_DEFAULTS = {
	acceptSeconds: 45,
	pickupMinutes: 10,
	customerWaitMinutes: 15
};
function parseDispatchTimeoutRules(configs) {
	const map = {};
	for (const c of Array.isArray(configs) ? configs : []) {
		const parsed = Number(String(c.valor).replace(",", "."));
		if (Number.isFinite(parsed) && parsed > 0) map[c.chave] = parsed;
	}
	const rawAccept = map.tempo_aceite_entregador_seg ?? DISPATCH_CONFIG_DEFAULTS.acceptSeconds;
	const rawPickup = map.tempo_busca_loja_min ?? DISPATCH_CONFIG_DEFAULTS.pickupMinutes;
	const rawWait = map.tempo_espera_cliente_min ?? DISPATCH_CONFIG_DEFAULTS.customerWaitMinutes;
	return {
		acceptSeconds: Math.min(300, Math.max(10, Math.round(rawAccept))),
		pickupMinutes: Math.min(60, Math.max(1, Math.round(rawPickup))),
		customerWaitMinutes: Math.min(60, Math.max(1, Math.round(rawWait)))
	};
}
[
	...PRICING_CONFIG_KEYS,
	DEFAULT_TRANSITO_MENSAGENS.join("\n"),
	JSON.stringify(DEFAULT_GFOOD_STORE_FEE_TABLE),
	String(DISPATCH_CONFIG_DEFAULTS.acceptSeconds),
	String(DISPATCH_CONFIG_DEFAULTS.pickupMinutes),
	String(DISPATCH_CONFIG_DEFAULTS.customerWaitMinutes),
	PIX_CONFIG_DEFAULTS.chavePixPlataforma,
	PIX_CONFIG_DEFAULTS.nomeRecebedorPix
];
function getPlatformPixConfig(configs) {
	const map = {};
	for (const c of Array.isArray(configs) ? configs : []) map[c.chave] = c.valor;
	const rawNome = (map.nome_recebedor_pix ?? "").trim();
	const safeNome = rawNome && !isEmailLikePixKey(rawNome) ? rawNome : PIX_CONFIG_DEFAULTS.nomeRecebedorPix;
	return {
		chavePix: sanitizePublicPixKey(map.chave_pix_plataforma, PIX_CONFIG_DEFAULTS.chavePixPlataforma),
		nomeRecebedor: safeNome,
		cidade: PIX_CONFIG_DEFAULTS.cidadePix
	};
}
function formatOrderStatusLabel(status) {
	switch (status) {
		case "AGUARDANDO_CONFIRMACAO": return "Aguardando pagamento";
		case "NOVO": return "Pagamento Aprovado";
		case "ACEITO": return "Preparando o pedido";
		case "PRONTO": return "Pronto para coleta";
		case "AGUARDANDO_ENTREGADOR": return "Aguardando Entregador";
		case "EM_ENTREGA": return "Entregador saiu para entrega";
		case "ENTREGUE": return "Entregue";
		case "DEVOLVIDO": return "Devolvido à loja";
		case "NAO_DEVOLVIDO": return "Não devolvido";
		case "CANCELADO": return "Cancelado";
		default: return status;
	}
}
function emvTag(id, value) {
	return `${id}${String(value.length).padStart(2, "0")}${value}`;
}
function sanitizeAscii(text, maxLen) {
	return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9 .\-@/]/g, "").trim().slice(0, maxLen);
}
function crc16Ccitt(payload) {
	let crc = 65535;
	for (let i = 0; i < payload.length; i += 1) {
		crc ^= payload.charCodeAt(i) << 8;
		for (let j = 0; j < 8; j += 1) if ((crc & 32768) !== 0) crc = (crc << 1 ^ 4129) & 65535;
		else crc = crc << 1 & 65535;
	}
	return crc.toString(16).toUpperCase().padStart(4, "0");
}
function generatePixBrCode(params) {
	const chave = sanitizePublicPixKey(params.chavePix, PIX_CONFIG_DEFAULTS.chavePixPlataforma);
	const rawNome = String(params.nomeRecebedor ?? "").trim();
	const nome = sanitizeAscii(rawNome && !isEmailLikePixKey(rawNome) ? rawNome : PIX_CONFIG_DEFAULTS.nomeRecebedorPix, 25).replace(/@/g, "") || "BTMFOOD";
	const cidade = sanitizeAscii(params.cidade || PIX_CONFIG_DEFAULTS.cidadePix, 15).replace(/@/g, "").toUpperCase() || "BRASIL";
	const txId = sanitizeAscii(params.txId || "BTMFOOD", 25).replace(/[@\s]+/g, "") || "BTMFOOD";
	const merchantAccount = emvTag("00", "BR.GOV.BCB.PIX") + emvTag("01", chave.slice(0, 77));
	const amountValue = Number.isFinite(params.valor) && params.valor > 0 ? params.valor.toFixed(2) : "";
	const payloadWithoutCrc = emvTag("00", "01") + emvTag("26", merchantAccount) + emvTag("52", "0000") + emvTag("53", "986") + (amountValue ? emvTag("54", amountValue) : "") + emvTag("58", "BR") + emvTag("59", nome) + emvTag("60", cidade) + emvTag("62", emvTag("05", txId)) + "6304";
	return `${payloadWithoutCrc}${crc16Ccitt(payloadWithoutCrc)}`;
}
function parseDeliveryPricingRules(configs) {
	const map = {};
	for (const c of Array.isArray(configs) ? configs : []) {
		const parsed = Number(String(c.valor).replace(",", "."));
		if (Number.isFinite(parsed) && parsed >= 0) map[c.chave] = parsed;
	}
	return {
		taxaMinimaCliente: map.taxa_minima_cliente ?? DEFAULT_DELIVERY_PRICING.taxaMinimaCliente,
		repasseMinimoEntregador: map.repasse_minimo_entregador ?? DEFAULT_DELIVERY_PRICING.repasseMinimoEntregador,
		kmInclusosTaxaMinima: map.km_inclusos_taxa_minima ?? DEFAULT_DELIVERY_PRICING.kmInclusosTaxaMinima,
		valorKmExtraCliente: map.valor_km_extra_cliente ?? DEFAULT_DELIVERY_PRICING.valorKmExtraCliente,
		pctEntregadorKmExtra: Math.min(100, Math.max(0, map.pct_entregador_km_extra ?? DEFAULT_DELIVERY_PRICING.pctEntregadorKmExtra)),
		taxaPedidoLoja: map.taxa_servico_entregador_proprio ?? map.taxa_pedido_loja ?? DEFAULT_DELIVERY_PRICING.taxaPedidoLoja
	};
}
function calculateStoreFeeCents(params) {
	const { subtotalCents, platformRules } = params;
	if (subtotalCents <= 0) return 0;
	const taxaLojaPct = Math.min(100, Math.max(0, Number.isFinite(platformRules?.taxaLojaAppPct) ? Number(platformRules?.taxaLojaAppPct) : DEFAULT_TAXA_LOJA_APP_PCT));
	return Math.round(subtotalCents * taxaLojaPct / 100);
}
function roundMoney(v) {
	return Math.round((Number.isFinite(v) ? v : 0) * 100) / 100;
}
function toCents(v) {
	if (typeof v === "number") {
		if (!Number.isFinite(v)) return 0;
		return Math.round(v * 100);
	}
	const raw = String(v ?? "").trim().replace(/R\$/gi, "").replace(/\s+/g, "");
	if (!raw) return 0;
	let normalized = raw;
	if (normalized.includes(",") && normalized.includes(".")) normalized = normalized.replace(/\./g, "").replace(",", ".");
	else if (normalized.includes(",")) normalized = normalized.replace(",", ".");
	const num = Number(normalized);
	if (!Number.isFinite(num)) return 0;
	return Math.round(num * 100);
}
function fromCents(cents) {
	return Math.round(cents) / 100;
}
var CARD_INSTALLMENT_RATES = [
	{
		parcelas: 1,
		rate: 0
	},
	{
		parcelas: 2,
		rate: .05
	},
	{
		parcelas: 3,
		rate: .0694
	},
	{
		parcelas: 4,
		rate: .0871
	},
	{
		parcelas: 5,
		rate: .1057
	},
	{
		parcelas: 6,
		rate: .1237
	},
	{
		parcelas: 7,
		rate: .1419
	},
	{
		parcelas: 8,
		rate: .1597
	},
	{
		parcelas: 9,
		rate: .1774
	},
	{
		parcelas: 10,
		rate: .195
	},
	{
		parcelas: 11,
		rate: .2123
	},
	{
		parcelas: 12,
		rate: .2295
	}
];
function getMaxCardInstallmentsForAmount(amount, minInstallmentAmount = 50) {
	const safeAmount = Math.max(0, Number(amount) || 0);
	if (safeAmount < Math.max(1, Number(minInstallmentAmount) || 50)) return 1;
	if (safeAmount <= 200) return 3;
	if (safeAmount <= 400) return 4;
	return CARD_INSTALLMENT_RATES[CARD_INSTALLMENT_RATES.length - 1]?.parcelas ?? 12;
}
function computeCardInstallmentDetails(baseTotal, parcelas, minInstallmentAmount = 50) {
	const safeBase = Math.max(0, Number(baseTotal) || 0);
	const maxAllowed = getMaxCardInstallmentsForAmount(safeBase, minInstallmentAmount);
	const clampedParcelas = Math.max(1, Math.min(maxAllowed, Math.floor(Number(parcelas) || 1)));
	const entry = CARD_INSTALLMENT_RATES.find((item) => item.parcelas === clampedParcelas) ?? CARD_INSTALLMENT_RATES[0];
	if (entry.parcelas <= 1 || safeBase <= 0) {
		const rounded = Math.round(safeBase * 100) / 100;
		return {
			parcelas: 1,
			totalComJuros: rounded,
			valorParcela: rounded,
			juros: 0
		};
	}
	const totalComJuros = Math.round(safeBase * (1 + entry.rate) * 100) / 100;
	const valorParcela = Math.round(totalComJuros / entry.parcelas * 100) / 100;
	const juros = Math.max(0, Math.round((totalComJuros - safeBase) * 100) / 100);
	return {
		parcelas: entry.parcelas,
		totalComJuros,
		valorParcela,
		juros
	};
}
function getLojaFreteProprio(loja) {
	if (!loja) return {
		valor_inicial: 0,
		valor_por_km: 0
	};
	const hasValorInicial = loja.valor_inicial !== void 0 && loja.valor_inicial !== null && Number.isFinite(Number(loja.valor_inicial));
	const fallbackInicial = loja.taxaEntregaModo !== "PERCENTUAL" && loja.taxaEntregaValor !== void 0 && loja.taxaEntregaValor !== null && Number.isFinite(Number(loja.taxaEntregaValor)) ? Number(loja.taxaEntregaValor) : Number(loja.taxaEntrega) || 0;
	const valorInicial = Math.max(0, roundMoney(hasValorInicial ? Number(loja.valor_inicial) : fallbackInicial));
	const hasValorPorKm = loja.valor_por_km !== void 0 && loja.valor_por_km !== null && Number.isFinite(Number(loja.valor_por_km));
	return {
		valor_inicial: valorInicial,
		valor_por_km: Math.max(0, roundMoney(hasValorPorKm ? Number(loja.valor_por_km) : 0))
	};
}
function calculateOrderPricing(params) {
	const { subtotal, distanciaKm, platformRules, maxAllowedKm = 15, tipoEntrega = "ENTREGA", entregadorOrigem = "APP", descontoCupom = 0, mensalista = false, isAguaEGas = false, isDeliveryOwnDriver = false, customDeliveryFeeMode = "FIXO", customDeliveryFeeValue = 0, valorInicialFrete, valorPorKmFrete = 0, freteGratisAcima = null } = params;
	const subtotalCents = Math.max(0, toCents(subtotal));
	const safeDist = Number.isFinite(Number(distanciaKm)) ? Math.max(0, roundMoney(Number(distanciaKm))) : 0;
	const isPickup = tipoEntrega === "RETIRADA";
	const freteGratisAcimaCents = freteGratisAcima !== null && freteGratisAcima !== void 0 && Number.isFinite(Number(freteGratisAcima)) && Number(freteGratisAcima) > 0 ? toCents(freteGratisAcima) : 0;
	const qualifiesFreeShipping = !isPickup && freteGratisAcimaCents > 0 && subtotalCents >= freteGratisAcimaCents;
	if (isAguaEGas || isDeliveryOwnDriver || entregadorOrigem === "PROPRIO") {
		const freteTotalReais = roundMoney((valorInicialFrete !== void 0 && Number.isFinite(Number(valorInicialFrete)) ? Math.max(0, Number(valorInicialFrete)) : customDeliveryFeeMode !== "PERCENTUAL" && Number.isFinite(Number(customDeliveryFeeValue)) ? Math.max(0, Number(customDeliveryFeeValue)) : 0) + safeDist * (Number.isFinite(Number(valorPorKmFrete)) ? Math.max(0, Number(valorPorKmFrete)) : 0));
		const taxaEntregaCents = isPickup || qualifiesFreeShipping ? 0 : Math.max(0, toCents(freteTotalReais));
		const grossTotalCents = subtotalCents + taxaEntregaCents;
		const descontoCents = Math.min(grossTotalCents, Math.max(0, toCents(descontoCupom)));
		const valorTotalCents = Math.max(0, subtotalCents + taxaEntregaCents - descontoCents);
		const commissionPct = Math.min(100, Math.max(0, Number.isFinite(platformRules?.taxaLojaAppPct) ? Number(platformRules?.taxaLojaAppPct) : DELIVERY_OWN_DRIVER_COMMISSION_PCT));
		const taxaPedidoLojaCents = Math.round(subtotalCents * commissionPct / 100);
		const ganhoAppEntregaCents = 0;
		const valorEntregadorCents = 0;
		const ganhoAppTotalCents = Math.max(0, taxaPedidoLojaCents - Math.min(taxaPedidoLojaCents, descontoCents));
		const valorLojaCents = Math.max(0, valorTotalCents - ganhoAppTotalCents);
		return {
			distanciaKm: safeDist,
			kmExtras: 0,
			foraAreaEntrega: false,
			subtotal: fromCents(subtotalCents),
			taxaEntregaCliente: fromCents(taxaEntregaCents),
			descontoCupom: fromCents(descontoCents),
			valorTotalCliente: fromCents(valorTotalCents),
			valorEntregador: fromCents(valorEntregadorCents),
			taxaPedidoLoja: fromCents(taxaPedidoLojaCents),
			valorLoja: fromCents(valorLojaCents),
			ganhoAppEntrega: fromCents(ganhoAppEntregaCents),
			ganhoAppTotal: fromCents(ganhoAppTotalCents)
		};
	}
	const effectiveMaxAllowedKm = params.maxAllowedKm !== void 0 && Number.isFinite(Number(params.maxAllowedKm)) ? Math.max(1, Number(params.maxAllowedKm)) : platformRules && Number.isFinite(Number(platformRules.coberturaEntregaKm)) ? Math.max(1, Number(platformRules.coberturaEntregaKm)) : maxAllowedKm;
	const resolvedAppTaxaInicial = platformRules && Number.isFinite(Number(platformRules.entregadorAppTaxaInicial)) ? Math.max(0, Number(platformRules.entregadorAppTaxaInicial)) : DEFAULT_ENTREGADOR_APP_TAXA_INICIAL;
	const resolvedAppValorKm = platformRules && Number.isFinite(Number(platformRules.entregadorAppValorKm)) ? Math.max(0, Number(platformRules.entregadorAppValorKm)) : 1;
	const isOutOfRange = !isPickup && safeDist > effectiveMaxAllowedKm;
	const appDeliveryTotalCents = isPickup || isOutOfRange ? 0 : Math.max(0, toCents(roundMoney(resolvedAppTaxaInicial + safeDist * resolvedAppValorKm)));
	const feeLookup = {
		foraAreaEntrega: isOutOfRange,
		tierLabel: isPickup ? "Retirada" : isOutOfRange ? `Acima de ${effectiveMaxAllowedKm}km` : `${safeDist.toFixed(1)}km`,
		totalCents: appDeliveryTotalCents
	};
	const freteRealCents = isPickup || feeLookup.foraAreaEntrega ? 0 : feeLookup.totalCents;
	const taxaEntregaCents = qualifiesFreeShipping ? 0 : freteRealCents;
	const freteSubsidiadoLojaCents = qualifiesFreeShipping ? freteRealCents : 0;
	const taxaEntregadorAppPct = Math.min(100, Math.max(0, Number.isFinite(platformRules?.taxaEntregadorAppPct) ? Number(platformRules?.taxaEntregadorAppPct) : 25));
	let valorEntregadorCents = 0;
	let ganhoAppEntregaCents = 0;
	const taxaPedidoLojaCents = calculateStoreFeeCents({
		subtotalCents,
		distanciaKm: safeDist,
		tipoEntrega,
		entregadorOrigem,
		mensalista,
		platformRules
	});
	if (isPickup || feeLookup.foraAreaEntrega || freteRealCents <= 0) {
		valorEntregadorCents = 0;
		ganhoAppEntregaCents = 0;
	} else {
		ganhoAppEntregaCents = Math.round(freteRealCents * taxaEntregadorAppPct / 100);
		valorEntregadorCents = Math.max(0, freteRealCents - ganhoAppEntregaCents);
	}
	const grossTotalCents = subtotalCents + taxaEntregaCents;
	const maxCouponAllowedCents = valorEntregadorCents > 0 ? Math.max(0, grossTotalCents - valorEntregadorCents) : grossTotalCents;
	const descontoCents = Math.min(maxCouponAllowedCents, Math.max(0, toCents(descontoCupom)));
	const valorTotalCents = Math.max(0, grossTotalCents - descontoCents);
	const valorLojaBrutoCents = Math.max(0, subtotalCents - taxaPedidoLojaCents);
	const subsidioCobertoLojaCents = Math.min(valorLojaBrutoCents, freteSubsidiadoLojaCents);
	const subsidioExcedenteCents = Math.max(0, freteSubsidiadoLojaCents - subsidioCobertoLojaCents);
	const ganhoAppBrutoCents = ganhoAppEntregaCents + taxaPedidoLojaCents;
	const deducaoAppCents = Math.min(ganhoAppBrutoCents, descontoCents + subsidioExcedenteCents);
	const ganhoAppTotalCents = Math.max(0, ganhoAppBrutoCents - deducaoAppCents);
	const cupomExcedenteCents = Math.max(0, descontoCents + subsidioExcedenteCents - deducaoAppCents);
	let valorLojaCents = Math.max(0, valorLojaBrutoCents - subsidioCobertoLojaCents - cupomExcedenteCents);
	const somaSplitCents = valorLojaCents + valorEntregadorCents + ganhoAppTotalCents;
	if (somaSplitCents > valorTotalCents) {
		const excesso = somaSplitCents - valorTotalCents;
		const abateLoja = Math.min(valorLojaCents, excesso);
		valorLojaCents -= abateLoja;
		const rem1 = excesso - abateLoja;
		const abateApp = Math.min(ganhoAppTotalCents, rem1);
		const nextApp = ganhoAppTotalCents - abateApp;
		const rem2 = rem1 - abateApp;
		valorEntregadorCents = Math.max(0, valorEntregadorCents - rem2);
		return {
			distanciaKm: safeDist,
			kmExtras: 0,
			foraAreaEntrega: feeLookup.foraAreaEntrega,
			subtotal: fromCents(subtotalCents),
			taxaEntregaCliente: fromCents(taxaEntregaCents),
			descontoCupom: fromCents(descontoCents),
			valorTotalCliente: fromCents(valorTotalCents),
			valorEntregador: fromCents(valorEntregadorCents),
			taxaPedidoLoja: fromCents(taxaPedidoLojaCents),
			valorLoja: fromCents(valorLojaCents),
			ganhoAppEntrega: fromCents(Math.min(ganhoAppEntregaCents, nextApp)),
			ganhoAppTotal: fromCents(nextApp)
		};
	}
	return {
		distanciaKm: safeDist,
		kmExtras: 0,
		foraAreaEntrega: feeLookup.foraAreaEntrega,
		subtotal: fromCents(subtotalCents),
		taxaEntregaCliente: fromCents(taxaEntregaCents),
		descontoCupom: fromCents(descontoCents),
		valorTotalCliente: fromCents(valorTotalCents),
		valorEntregador: fromCents(valorEntregadorCents),
		taxaPedidoLoja: fromCents(taxaPedidoLojaCents),
		valorLoja: fromCents(valorLojaCents),
		ganhoAppEntrega: fromCents(Math.min(ganhoAppEntregaCents, ganhoAppTotalCents)),
		ganhoAppTotal: fromCents(ganhoAppTotalCents)
	};
}
/**
* Calcula o frete real de uma loja para o endereço atual do cliente usando
* exatamente a configuração de Entrega e Frete da loja e as regras da plataforma.
*/
function calculateCustomerStoreFreight(params) {
	const { loja, distanciaKm, rules, platformRules, tipoEntrega = "ENTREGA", subtotal = 0 } = params;
	const safeDist = Number.isFinite(distanciaKm) ? Math.max(0, roundMoney(distanciaKm)) : 0;
	const isRetirada = tipoEntrega === "RETIRADA" || Boolean(loja?.somenteRetirada);
	const rawFreteGratisAcima = loja?.freteGratisAcima !== void 0 && loja?.freteGratisAcima !== null && Number.isFinite(Number(loja.freteGratisAcima)) && Number(loja.freteGratisAcima) > 0 ? roundMoney(Number(loja.freteGratisAcima)) : null;
	if (!loja) return {
		valorFrete: 0,
		isGratis: true,
		isRetirada,
		foraAreaEntrega: false,
		distanciaKm: safeDist,
		freteGratisAcimaDe: null,
		freteGratisAcimaLabel: null,
		labelCurta: isRetirada ? "Retirada: Grátis" : "Frete Grátis",
		labelLinha: isRetirada ? "Retirada: Grátis" : "Frete: GRÁTIS"
	};
	if (isRetirada) return {
		valorFrete: 0,
		isGratis: true,
		isRetirada: true,
		foraAreaEntrega: false,
		distanciaKm: safeDist,
		freteGratisAcimaDe: null,
		freteGratisAcimaLabel: null,
		labelCurta: "Retirada: Grátis",
		labelLinha: "Retirada: Grátis"
	};
	const isAguaGas = isAguaEGasCategory(loja.categoria);
	const isOwnDriver = Boolean(loja.usaEntregadorProprio);
	const freteProprio = getLojaFreteProprio(loja);
	const pricing = calculateOrderPricing({
		subtotal: Math.max(0, Number(subtotal) || 0),
		distanciaKm: safeDist,
		rules,
		platformRules,
		tipoEntrega: "ENTREGA",
		entregadorOrigem: isOwnDriver ? "PROPRIO" : "APP",
		mensalista: Boolean(loja.planoMensalista),
		isAguaEGas: isAguaGas,
		isDeliveryOwnDriver: isOwnDriver && isDeliveryCategory(loja.categoria),
		valorInicialFrete: freteProprio.valor_inicial,
		valorPorKmFrete: freteProprio.valor_por_km
	});
	const qualifiesForFreeShipping = Boolean(rawFreteGratisAcima && subtotal >= rawFreteGratisAcima);
	const valorFrete = qualifiesForFreeShipping ? 0 : Math.max(0, roundMoney(pricing.taxaEntregaCliente));
	const isGratis = !pricing.foraAreaEntrega && valorFrete <= 0;
	const freteGratisAcimaLabel = rawFreteGratisAcima && !qualifiesForFreeShipping ? `Frete Grátis acima de ${formatBRL(rawFreteGratisAcima)}` : null;
	const labelCurta = pricing.foraAreaEntrega ? "Fora da área · Retirada: Grátis" : isGratis ? "Frete Grátis" : `Frete ${formatBRL(valorFrete)}`;
	const labelLinha = pricing.foraAreaEntrega ? "Fora da área de entrega" : isGratis ? "Frete: GRÁTIS" : `Frete: ${formatBRL(valorFrete)}`;
	return {
		valorFrete,
		isGratis,
		isRetirada: false,
		foraAreaEntrega: pricing.foraAreaEntrega,
		distanciaKm: safeDist,
		freteGratisAcimaDe: rawFreteGratisAcima,
		freteGratisAcimaLabel,
		labelCurta,
		labelLinha
	};
}
function haversineKm(lat1, lng1, lat2, lng2) {
	const toRad = (deg) => deg * Math.PI / 180;
	const R = 6371;
	const dLat = toRad(lat2 - lat1);
	const dLng = toRad(lng2 - lng1);
	const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
	return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}
function getAvailableDriversForStore(loja, entregadores, recusadoPorIds = [], platformRules) {
	if (!loja) return [];
	const recusados = new Set(recusadoPorIds);
	const now = Date.now();
	const dispatchRadiusKm = Math.max(1, Number(platformRules?.raioEntregadorKm ?? 12) || 12);
	return entregadores.filter((e) => {
		return !(e.inativoAte && new Date(e.inativoAte).getTime() > now) && e.status === "ONLINE" && e.gpsAtivo && e.lat !== null && e.lng !== null && !recusados.has(e.id);
	}).map((e) => {
		const vehicleKm = getVehicleMaxKm(e.tipoVeiculo || e.veiculo, platformRules);
		const maxKm = Math.min(dispatchRadiusKm, Math.max(vehicleKm, dispatchRadiusKm));
		return {
			entregador: e,
			distanciaKm: haversineKm(loja.lat, loja.lng, e.lat, e.lng),
			maxKm
		};
	}).filter((item) => item.distanciaKm <= dispatchRadiusKm).sort((a, b) => {
		if (a.distanciaKm !== b.distanciaKm) return a.distanciaKm - b.distanciaKm;
		return (a.entregador.nivel ?? 1) - (b.entregador.nivel ?? 1);
	});
}
function getProximityDispatchQueue(pedido, loja, entregadores, platformRules) {
	if (!loja) return [];
	if (pedido.tipoEntrega === "RETIRADA" || pedido.entregadorOrigem === "PROPRIO") return [];
	const dispatchRadiusKm = Math.max(1, Number(platformRules?.raioEntregadorKm ?? 12) || 12);
	const hasDestino = Number.isFinite(pedido.destinoLat) && Number.isFinite(pedido.destinoLng) && (pedido.destinoLat !== 0 || pedido.destinoLng !== 0);
	const list = getAvailableDriversForStore(loja, entregadores, pedido.recusadoPorIds ?? [], platformRules).filter((item) => {
		if (item.distanciaKm > dispatchRadiusKm) return false;
		if (hasDestino && item.entregador.lat !== null && item.entregador.lng !== null) {
			if (haversineKm(pedido.destinoLat, pedido.destinoLng, item.entregador.lat, item.entregador.lng) > dispatchRadiusKm) return false;
		}
		return true;
	});
	if (pedido.chamadaEntregadorId) {
		const idx = list.findIndex((item) => item.entregador.id === pedido.chamadaEntregadorId);
		if (idx > 0) {
			const [activeCall] = list.splice(idx, 1);
			list.unshift(activeCall);
		}
	}
	return list;
}
var moneyValuesHidden = false;
function setMoneyValuesHidden(hidden) {
	moneyValuesHidden = Boolean(hidden);
}
function formatCentsBRL(centavos) {
	if (moneyValuesHidden) return "R$ •••••";
	return (Math.round(Number.isFinite(centavos) ? centavos : 0) / 100).toLocaleString("pt-BR", {
		style: "currency",
		currency: "BRL"
	});
}
function formatBRL(val) {
	return formatCentsBRL(toCents(val));
}
function formatDateTime(iso) {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return "-";
	return date.toLocaleString("pt-BR", {
		day: "2-digit",
		month: "2-digit",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function isSameDay(iso) {
	const d = new Date(iso);
	const now = /* @__PURE__ */ new Date();
	return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
}
function stripDocumentDigits(value) {
	return String(value ?? "").replace(/\D/g, "");
}
function maskCpf(value) {
	const digits = stripDocumentDigits(value).slice(0, 11);
	if (digits.length <= 3) return digits;
	if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
	if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
	return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`;
}
function maskCnpj(value) {
	const digits = stripDocumentDigits(value).slice(0, 14);
	if (digits.length <= 2) return digits;
	if (digits.length <= 5) return `${digits.slice(0, 2)}.${digits.slice(2)}`;
	if (digits.length <= 8) return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5)}`;
	if (digits.length <= 12) return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8)}`;
	return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-${digits.slice(12, 14)}`;
}
function maskCpfOrCnpj(value) {
	const digits = stripDocumentDigits(value).slice(0, 14);
	return digits.length <= 11 ? maskCpf(digits) : maskCnpj(digits);
}
function isValidCpf(value) {
	const digits = stripDocumentDigits(value);
	if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;
	let sum = 0;
	for (let i = 0; i < 9; i += 1) sum += Number(digits[i]) * (10 - i);
	let check1 = sum * 10 % 11;
	if (check1 === 10) check1 = 0;
	if (check1 !== Number(digits[9])) return false;
	sum = 0;
	for (let i = 0; i < 10; i += 1) sum += Number(digits[i]) * (11 - i);
	let check2 = sum * 10 % 11;
	if (check2 === 10) check2 = 0;
	return check2 === Number(digits[10]);
}
function isValidCnpj(value) {
	const digits = stripDocumentDigits(value);
	if (digits.length !== 14 || /^(\d)\1{13}$/.test(digits)) return false;
	const weights1 = [
		5,
		4,
		3,
		2,
		9,
		8,
		7,
		6,
		5,
		4,
		3,
		2
	];
	let sum = 0;
	for (let i = 0; i < 12; i += 1) sum += Number(digits[i]) * weights1[i];
	let mod = sum % 11;
	if ((mod < 2 ? 0 : 11 - mod) !== Number(digits[12])) return false;
	const weights2 = [
		6,
		5,
		4,
		3,
		2,
		9,
		8,
		7,
		6,
		5,
		4,
		3,
		2
	];
	sum = 0;
	for (let i = 0; i < 13; i += 1) sum += Number(digits[i]) * weights2[i];
	mod = sum % 11;
	return (mod < 2 ? 0 : 11 - mod) === Number(digits[13]);
}
function isValidCpfOrCnpj(value) {
	const digits = stripDocumentDigits(value);
	if (digits.length === 11) return isValidCpf(digits);
	if (digits.length === 14) return isValidCnpj(digits);
	return false;
}
function isValidEmail(value) {
	const trimmed = String(value ?? "").trim();
	return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}
function isSafeExternalUrl(url) {
	const trimmed = String(url ?? "").trim();
	if (!trimmed) return false;
	try {
		const parsed = new URL(trimmed);
		return parsed.protocol === "https:" || parsed.protocol === "http:";
	} catch {
		return false;
	}
}
var GIFT_CARDS_CONFIG_KEY = "btm_cartoes_presente_v1";
var WALLET_TOPUPS_CONFIG_KEY = "btm_recargas_saldo_v1";
var ORDER_MP_PAYMENTS_CONFIG_KEY = "btm_pedidos_mp_pagamentos_v1";
function isMercadoPagoTestToken(token) {
	const clean = String(token ?? "").trim();
	return clean.startsWith("TEST-") && clean.length >= 16;
}
function isMercadoPagoProdToken(token) {
	const clean = String(token ?? "").trim();
	return clean.startsWith("APP_USR-") && clean.length >= 16;
}
function isLikelyCompleteMpAccessToken(clean) {
	return !/\s/.test(clean) && clean.length >= 45 && clean.split("-").length >= 5;
}
function validateMercadoPagoTokenInput(slot, rawToken) {
	const clean = String(rawToken ?? "").trim();
	if (!clean) return null;
	if (slot === "TESTE") {
		if (clean.startsWith("APP_USR-")) return "Esse é token de produção, cola no campo de produção";
		if (!clean.startsWith("TEST-")) return "O campo TESTE só aceita token que começa com TEST-.";
		if (!isLikelyCompleteMpAccessToken(clean)) return "Access Token TESTE incompleto ou inválido. Um Access Token completo do Mercado Pago tem cerca de 70 caracteres (ex.: TEST-123456...-010203-abc...-123456). Confira em Credenciais de teste.";
		return null;
	}
	if (clean.startsWith("TEST-")) return "Esse é token de teste, cola no campo de teste";
	if (!clean.startsWith("APP_USR-")) return "O campo PRODUÇÃO só aceita token que começa com APP_USR-.";
	if (!isLikelyCompleteMpAccessToken(clean)) return "Access Token PRODUÇÃO incompleto ou inválido. Um Access Token completo do Mercado Pago tem cerca de 72 caracteres (ex.: APP_USR-123456...-010203-abc...-123456). Confira em Credenciais de produção.";
	return null;
}
function validateMercadoPagoPublicKeyInput(slot, rawKey) {
	const clean = String(rawKey ?? "").trim();
	if (!clean) return null;
	if (slot === "TESTE") {
		if (clean.startsWith("APP_USR-")) return "Essa é Public Key de produção, cola no campo de produção";
		if (!clean.startsWith("TEST-")) return "A Public Key TESTE só aceita chave que começa com TEST-.";
		if (clean.length < 16) return "Public Key TESTE incompleta. Cole a chave completa começando com TEST-.";
		return null;
	}
	if (clean.startsWith("TEST-")) return "Essa é Public Key de teste, cola no campo de teste";
	if (!clean.startsWith("APP_USR-")) return "A Public Key PRODUÇÃO só aceita chave que começa com APP_USR-.";
	if (clean.length < 16) return "Public Key PRODUÇÃO incompleta. Cole a chave completa começando com APP_USR-.";
	return null;
}
function parseGiftCardsBtm(configs) {
	const raw = configs?.find((c) => c.chave === GIFT_CARDS_CONFIG_KEY)?.valor;
	if (!raw) return [];
	try {
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((item) => Boolean(item) && typeof item.id === "string" && typeof item.codigo === "string" && typeof item.valor === "number");
	} catch {
		return [];
	}
}
var ADULT_AGE_ERROR = "Precisa ter 18 anos ou mais";
var PASSWORD_PERSONAL_INFO_ERROR = "Sua senha não pode ser seu CPF, sua data de nascimento ou seu telefone. Crie outra senha";
var PASSWORD_STRENGTH_ERROR = "A senha deve ter no mínimo 8 caracteres, com letras e números.";
function parseBirthDate(raw) {
	const trimmed = String(raw ?? "").trim();
	if (!trimmed) return null;
	let year = 0;
	let month = 0;
	let day = 0;
	const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
	const brMatch = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(trimmed);
	if (isoMatch) {
		year = Number(isoMatch[1]);
		month = Number(isoMatch[2]);
		day = Number(isoMatch[3]);
	} else if (brMatch) {
		day = Number(brMatch[1]);
		month = Number(brMatch[2]);
		year = Number(brMatch[3]);
	} else return null;
	if (year < 1900 || month < 1 || month > 12 || day < 1 || day > 31) return null;
	const dt = new Date(year, month - 1, day);
	if (dt.getFullYear() !== year || dt.getMonth() !== month - 1 || dt.getDate() !== day) return null;
	const isoDate = `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
	return {
		year,
		month,
		day,
		isoDate
	};
}
function calculateAgeFromBirthDate(raw, now = /* @__PURE__ */ new Date()) {
	const parsed = parseBirthDate(raw);
	if (!parsed) return null;
	if (new Date(parsed.year, parsed.month - 1, parsed.day).getTime() > now.getTime()) return null;
	let age = now.getFullYear() - parsed.year;
	const monthDiff = now.getMonth() + 1 - parsed.month;
	if (monthDiff < 0 || monthDiff === 0 && now.getDate() < parsed.day) age -= 1;
	if (age < 0 || age > 130) return null;
	return age;
}
function validateAdultBirthDate(raw) {
	const parsed = parseBirthDate(raw);
	if (!parsed) return {
		ok: false,
		age: null,
		error: "Informe uma Data de Nascimento válida."
	};
	const age = calculateAgeFromBirthDate(parsed.isoDate);
	if (age === null) return {
		ok: false,
		age: null,
		error: "Informe uma Data de Nascimento válida."
	};
	if (age < 18) return {
		ok: false,
		age,
		error: ADULT_AGE_ERROR
	};
	return {
		ok: true,
		age,
		isoDate: parsed.isoDate
	};
}
function validateStrongPassword(password, personal) {
	const pwd = String(password ?? "");
	const pwdLower = pwd.toLowerCase();
	const pwdDigits = pwd.replace(/\D/g, "");
	const rawCpf = String(personal?.cpf ?? "").trim();
	const cpfDigits = stripDocumentDigits(rawCpf);
	if (cpfDigits.length >= 11) {
		if (pwdDigits.includes(cpfDigits) || pwdDigits.includes(cpfDigits.slice(0, 9)) || rawCpf.length >= 11 && pwdLower.includes(rawCpf.toLowerCase())) return PASSWORD_PERSONAL_INFO_ERROR;
	}
	const parsedBirth = parseBirthDate(personal?.dataNascimento);
	if (parsedBirth) {
		const dd = String(parsedBirth.day).padStart(2, "0");
		const mm = String(parsedBirth.month).padStart(2, "0");
		const yyyy = String(parsedBirth.year).padStart(4, "0");
		const yy = yyyy.slice(-2);
		const digitPatterns = [
			`${dd}${mm}${yyyy}`,
			`${dd}${mm}${yy}`,
			`${yyyy}${mm}${dd}`
		];
		const textPatterns = [
			`${dd}/${mm}/${yyyy}`,
			`${dd}-${mm}-${yyyy}`,
			`${dd}.${mm}.${yyyy}`,
			`${yyyy}-${mm}-${dd}`,
			`${yyyy}/${mm}/${dd}`,
			`${dd}/${mm}/${yy}`,
			`${dd}-${mm}-${yy}`
		];
		if (digitPatterns.some((pat) => pat.length >= 6 && pwdDigits.includes(pat)) || textPatterns.some((pat) => pwdLower.includes(pat))) return PASSWORD_PERSONAL_INFO_ERROR;
	}
	const rawPhone = String(personal?.telefone ?? "").trim();
	let phoneDigits = stripDocumentDigits(rawPhone);
	if (phoneDigits.length >= 12 && phoneDigits.startsWith("55")) phoneDigits = phoneDigits.slice(2);
	if (phoneDigits.length >= 8) {
		const candidates = /* @__PURE__ */ new Set([phoneDigits, phoneDigits.slice(-8)]);
		if (phoneDigits.length >= 9) candidates.add(phoneDigits.slice(-9));
		if (Array.from(candidates).some((cand) => cand.length >= 8 && pwdDigits.includes(cand)) || rawPhone.length >= 8 && pwdLower.includes(rawPhone.toLowerCase())) return PASSWORD_PERSONAL_INFO_ERROR;
	}
	if (pwd.length < 8 || !/[A-Za-zÀ-ÿ]/.test(pwd) || !/\d/.test(pwd)) return PASSWORD_STRENGTH_ERROR;
	return null;
}
var DRIVER_SIGNUP_VEHICLE_OPTIONS = [
	{
		id: "BICICLETA",
		label: "Bicicleta",
		defaultMaxKm: 2
	},
	{
		id: "BIKE_ELETRICA",
		label: "Bike elétrica",
		defaultMaxKm: 4
	},
	{
		id: "MOTO",
		label: "Moto",
		defaultMaxKm: 7
	}
];
var DELIVERY_AUTO_CONFIRM_MS = 108e5;
function getPedidoDeliveredAtMs(pedido) {
	if (pedido.status !== "ENTREGUE") return null;
	const raw = pedido.entregueEm || pedido.updatedAt;
	if (!raw) return null;
	const ms = Date.parse(String(raw));
	return Number.isFinite(ms) ? ms : null;
}
function isDeliveryAutoConfirmedByApp(pedido, nowMs = Date.now()) {
	if (pedido.status !== "ENTREGUE") return false;
	if (pedido.confirmadoAutomaticamenteApp) return true;
	if (pedido.clienteConfirmouRecebimento) return false;
	const deliveredMs = getPedidoDeliveredAtMs(pedido);
	if (deliveredMs === null) return false;
	return nowMs - deliveredMs >= DELIVERY_AUTO_CONFIRM_MS;
}
function getDeliveryAutoConfirmRemainingMs(pedido, nowMs = Date.now()) {
	if (pedido.status !== "ENTREGUE" || pedido.clienteConfirmouRecebimento || pedido.confirmadoAutomaticamenteApp) return 0;
	const deliveredMs = getPedidoDeliveredAtMs(pedido);
	if (deliveredMs === null) return DELIVERY_AUTO_CONFIRM_MS;
	return Math.max(0, DELIVERY_AUTO_CONFIRM_MS - (nowMs - deliveredMs));
}
function isOrderRatedByCustomer(pedido) {
	if (pedido.status !== "ENTREGUE") return false;
	const storeStars = Number(pedido.avaliacaoLoja ?? 0);
	if (!Number.isFinite(storeStars) || storeStars < 1) return false;
	if (pedido.tipoEntrega === "RETIRADA") return true;
	const driverStars = Number(pedido.avaliacaoEntregador ?? 0);
	return Number.isFinite(driverStars) && driverStars >= 1;
}
/**
* Calcula pontos de fidelidade de forma 100% sustentável (Anti-Prejuízo):
* 1. Incide apenas sobre o valor de produtos efetivamente pago em dinheiro novo
*    (exclui frete, cupons e pagamentos feitos com Saldo BTM, evitando bola de neve).
* 2. Aplica teto rígido sobre o lucro real do App (valorApp) no pedido (padrão máx. 25%),
*    garantindo que o App nunca pague mais cashback do que lucrou.
* 3. Bloqueia pontos em pedidos cancelados, devolvidos, reembolsados ou com valorApp <= 0.
* 1 ponto = R$ 0,01.
*/
function calculateOrderLoyaltyPoints(pedido, rules) {
	if (rules?.fidelidadeAtiva === false) return {
		pontos: 0,
		reais: 0,
		baseElegivelCents: 0,
		tetoLucroAppCents: 0,
		cappedByProfit: false
	};
	const status = String(pedido.status ?? "");
	if (status === "CANCELADO" || status === "DEVOLVIDO" || status === "NAO_DEVOLVIDO" || pedido.devolucaoStatus === "DEVOLVIDO") return {
		pontos: 0,
		reais: 0,
		baseElegivelCents: 0,
		tetoLucroAppCents: 0,
		cappedByProfit: false
	};
	const totalCents = Math.max(0, toCents(pedido.valorTotal));
	const freteCents = Math.max(0, toCents(pedido.taxaEntrega));
	const rawSubCents = Math.max(0, toCents(pedido.subtotal));
	const subtotalCents = rawSubCents > 0 ? rawSubCents : Math.max(0, totalCents - freteCents);
	const descontoCents = Math.max(0, toCents(pedido.descontoCupom));
	const creditoUsadoCents = Math.max(0, toCents(pedido.creditoUsado));
	const valorAppCents = Math.max(0, toCents(pedido.valorApp));
	if (totalCents <= 0 || valorAppCents <= 0) return {
		pontos: 0,
		reais: 0,
		baseElegivelCents: 0,
		tetoLucroAppCents: 0,
		cappedByProfit: false
	};
	const valorProdutosLiquidoCents = Math.max(0, subtotalCents - descontoCents);
	const pagoDinheiroNovoCents = Math.max(0, totalCents - creditoUsadoCents);
	const baseElegivelCents = Math.min(valorProdutosLiquidoCents, pagoDinheiroNovoCents);
	if (baseElegivelCents <= 0) return {
		pontos: 0,
		reais: 0,
		baseElegivelCents: 0,
		tetoLucroAppCents: 0,
		cappedByProfit: false
	};
	const cashbackPct = Math.min(2, Math.max(0, Number.isFinite(rules?.fidelidadeCashbackPct) ? Number(rules?.fidelidadeCashbackPct) : 1));
	const tetoLucroPct = Math.min(40, Math.max(0, Number.isFinite(rules?.fidelidadeTetoLucroAppPct) ? Number(rules?.fidelidadeTetoLucroAppPct) : 25));
	const rawPointsCents = Math.floor(baseElegivelCents * cashbackPct / 100);
	const tetoLucroAppCents = Math.floor(valorAppCents * tetoLucroPct / 100);
	const pontos = Math.max(0, Math.min(rawPointsCents, tetoLucroAppCents));
	return {
		pontos,
		reais: fromCents(pontos),
		baseElegivelCents,
		tetoLucroAppCents,
		cappedByProfit: rawPointsCents > tetoLucroAppCents
	};
}
function isOrderEligibleForLoyaltyPoints(pedido, rules) {
	if (!isOrderRatedByCustomer(pedido)) return false;
	if (pedido.devolucaoStatus === "DEVOLVIDO") return false;
	if (pedido.formaPagamento !== void 0 && !isPedidoConfirmedPaid({
		status: pedido.status,
		pixConfirmado: Boolean(pedido.pixConfirmado),
		formaPagamento: pedido.formaPagamento,
		creditoUsado: pedido.creditoUsado ?? "0.00",
		valorTotal: pedido.valorTotal
	})) return false;
	return calculateOrderLoyaltyPoints(pedido, rules).pontos > 0;
}
var CAIXA_MOVIMENTACOES_CONFIG_KEY = "btm_caixa_movimentacoes_v1";
var CAIXA_AJUSTE_FINANCEIRO_CONFIG_KEY = "btm_caixa_ajuste_financeiro_v1";
var CAIXA_PIN_CONFIG_KEY = "btm_caixa_pin_v1";
var CAIXA_RESET_AT_CONFIG_KEY = "btm_caixa_reset_at_v1";
function parseCaixaResetAtIso(configs) {
	const row = (Array.isArray(configs) ? configs : []).find((c) => c.chave === CAIXA_RESET_AT_CONFIG_KEY);
	const raw = String(row?.valor ?? "").trim();
	if (!raw) return null;
	const ms = Date.parse(raw);
	return Number.isFinite(ms) ? raw : null;
}
function parseCaixaResetAtMs(configs) {
	const iso = parseCaixaResetAtIso(configs);
	if (!iso) return 0;
	const ms = Date.parse(iso);
	return Number.isFinite(ms) ? ms : 0;
}
function getPedidoEffectiveTotalCents(pedido) {
	const direct = Math.max(0, toCents(pedido.valorTotal));
	const subCents = Math.max(0, toCents(pedido.subtotal));
	const freteCents = Math.max(0, toCents(pedido.taxaEntrega));
	const descCents = Math.max(0, toCents(pedido.descontoCupom));
	const fromItems = Math.max(0, subCents + freteCents - descCents);
	if (direct > 0) return direct;
	if (subCents > 0 || freteCents > 0) return fromItems;
	return Math.max(0, toCents(pedido.valorLoja) + toCents(pedido.valorEntregador) + toCents(pedido.valorApp));
}
/**
* Audita o fechamento contábil de um pedido:
* garante que Valor Loja + Valor Entregador + Taxa App === Total Pago pelo Cliente
* sem centavos sobrando ou faltando (Zero Prejuízo).
*/
function auditOrderFinancialSplit(pedido) {
	const totalClienteCents = getPedidoEffectiveTotalCents(pedido);
	const valorLojaCents = toCents(pedido.valorLoja);
	const valorEntregadorCents = toCents(pedido.valorEntregador);
	const valorAppCents = toCents(pedido.valorApp);
	const gorjetaCents = pedido.gorjetaPaga ? Math.max(0, toCents(pedido.gorjetaEntregador)) : 0;
	const somaDistribuicaoCents = valorLojaCents + valorEntregadorCents + valorAppCents;
	const diferencaCents = totalClienteCents - somaDistribuicaoCents;
	if (pedido.status === "CANCELADO" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO") return {
		totalClienteCents,
		valorLojaCents,
		valorEntregadorCents,
		valorAppCents,
		gorjetaCents,
		somaDistribuicaoCents,
		diferencaCents: 0,
		ok: true
	};
	if (valorLojaCents < 0 || valorEntregadorCents < 0 || valorAppCents < 0) return {
		totalClienteCents,
		valorLojaCents,
		valorEntregadorCents,
		valorAppCents,
		gorjetaCents,
		somaDistribuicaoCents,
		diferencaCents,
		ok: false,
		motivo: "Valor negativo detectado no repasse"
	};
	const ok = Math.abs(diferencaCents) <= 1;
	return {
		totalClienteCents,
		valorLojaCents,
		valorEntregadorCents,
		valorAppCents,
		gorjetaCents,
		somaDistribuicaoCents,
		diferencaCents,
		ok,
		motivo: ok ? void 0 : diferencaCents < 0 ? `Repasses excedem o total pago pelo cliente em ${formatBRL(Math.abs(diferencaCents) / 100)}` : `Diferença não alocada de ${formatBRL(diferencaCents / 100)}`
	};
}
var LOJA_LOCKED_BY_DRIVER_ERROR = "Entrega em andamento com o entregador, aguarde ele finalizar";
var BLOCKED_DELIVERED_CANCEL_LOG = "Tentativa de cancelar pedido Entregue bloqueada";
function isPedidoLockedByAppDriver(pedido) {
	if (!pedido) return false;
	if (pedido.tipoEntrega === "RETIRADA") return false;
	if (pedido.entregadorOrigem === "PROPRIO") return false;
	if (pedido.status === "ENTREGUE" || pedido.status === "CANCELADO" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO") return false;
	return pedido.status === "EM_ENTREGA" || pedido.entregadorId !== null && pedido.entregadorId !== void 0 || Boolean(pedido.coletadoLojaEm);
}
function canClienteCancelPedido(pedido) {
	if (!pedido) return false;
	if (pedido.coletadoLojaEm || pedido.entregueEm || pedido.aceitoEntregadorEm) return false;
	return pedido.status === "AGUARDANDO_CONFIRMACAO" || pedido.status === "NOVO";
}
function isPedidoConfirmedPaid(pedido) {
	if (pedido.status === "CANCELADO") return false;
	if (pedido.status === "AGUARDANDO_CONFIRMACAO") {
		if (pedido.pixConfirmado) return true;
		const totalCents = Math.max(0, toCents(pedido.valorTotal));
		const credCents = Math.max(0, toCents(pedido.creditoUsado));
		return totalCents > 0 && credCents >= totalCents;
	}
	return true;
}
function isPedidoCashInDriverHand(pedido) {
	return String(pedido.formaPagamento ?? "").toUpperCase() === "DINHEIRO";
}
function formatCaixaFormaFromPedido(pedido) {
	const totalCents = Math.max(0, toCents(pedido.valorTotal));
	const credCents = Math.max(0, toCents(pedido.creditoUsado));
	if (totalCents > 0 && credCents >= totalCents) return "Saldo";
	const f = String(pedido.formaPagamento ?? "").toUpperCase();
	if (f === "CARTAO") return "Cartão";
	if (f === "DINHEIRO") return "Dinheiro";
	return "Pix";
}
var DEFAULT_CAIXA_AJUSTE_FINANCEIRO = {
	taxaEntregaPadrao: 5,
	valorMinimoPedido: 15,
	taxaCancelamento: 0,
	formasPagamentoAceitas: {
		pix: true,
		cartao: true,
		dinheiro: true,
		saldo: true
	},
	repasseModo: "MANUAL",
	repassePrazoDias: 7
};
function parseCaixaMovimentacoes(configs) {
	const row = (Array.isArray(configs) ? configs : []).find((c) => c.chave === CAIXA_MOVIMENTACOES_CONFIG_KEY);
	if (!row?.valor) return [];
	try {
		const parsed = JSON.parse(row.valor);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((item) => Boolean(item && typeof item === "object" && item.id)).sort((a, b) => Date.parse(b.dataHora || "") - Date.parse(a.dataHora || ""));
	} catch {
		return [];
	}
}
function parseCaixaAjusteFinanceiro(configs) {
	const row = (Array.isArray(configs) ? configs : []).find((c) => c.chave === CAIXA_AJUSTE_FINANCEIRO_CONFIG_KEY);
	if (!row?.valor) return { ...DEFAULT_CAIXA_AJUSTE_FINANCEIRO };
	try {
		const parsed = JSON.parse(row.valor);
		return {
			taxaEntregaPadrao: Math.max(0, Number(parsed.taxaEntregaPadrao ?? DEFAULT_CAIXA_AJUSTE_FINANCEIRO.taxaEntregaPadrao) || 0),
			valorMinimoPedido: Math.max(0, Number(parsed.valorMinimoPedido ?? DEFAULT_CAIXA_AJUSTE_FINANCEIRO.valorMinimoPedido) || 0),
			taxaCancelamento: Math.max(0, Number(parsed.taxaCancelamento ?? DEFAULT_CAIXA_AJUSTE_FINANCEIRO.taxaCancelamento) || 0),
			formasPagamentoAceitas: {
				pix: parsed.formasPagamentoAceitas?.pix !== false,
				cartao: parsed.formasPagamentoAceitas?.cartao !== false,
				dinheiro: parsed.formasPagamentoAceitas?.dinheiro !== false,
				saldo: parsed.formasPagamentoAceitas?.saldo !== false
			},
			repasseModo: parsed.repasseModo === "AUTOMATICO" ? "AUTOMATICO" : "MANUAL",
			repassePrazoDias: Math.max(1, Math.min(60, Math.round(Number(parsed.repassePrazoDias ?? 7) || 7)))
		};
	} catch {
		return { ...DEFAULT_CAIXA_AJUSTE_FINANCEIRO };
	}
}
var ATENDIMENTO_SALDO_MOVS_CONFIG_KEY = "btm_atendimento_saldo_movs_v1";
function parseAtendimentoSaldoMovs(configs) {
	const row = (Array.isArray(configs) ? configs : []).find((c) => c.chave === ATENDIMENTO_SALDO_MOVS_CONFIG_KEY);
	if (!row?.valor) return [];
	try {
		const parsed = JSON.parse(row.valor);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((item) => Boolean(item && typeof item === "object" && item.id && item.alvoTipo)).sort((a, b) => Date.parse(b.dataHora || "") - Date.parse(a.dataHora || ""));
	} catch {
		return [];
	}
}
export { formatOrderStatusLabel as $, validateMercadoPagoPublicKeyInput as $t, LEGACY_ATENDIMENTOS_TABS as A, isSupermercadoCategory as At, auditOrderFinancialSplit as B, parseCaixaMovimentacoes as Bt, DEFAULT_TRANSITO_MENSAGENS as C, isOrderRatedByCustomer as Ct, DRIVER_VEHICLE_OPTIONS as D, isPedidoLockedByAppDriver as Dt, DRIVER_SIGNUP_VEHICLE_OPTIONS as E, isPedidoConfirmedPaid as Et, TERMS_CONFIG_KEY_CLIENTE as F, maskCpfOrCnpj as Ft, canClienteCancelPedido as G, parseDriverVehicleChangeRequests as Gt, calculateCustomerStoreFreight as H, parseCaixaResetAtMs as Ht, TERMS_CONFIG_KEY_ENTREGADOR as I, normalizeDriverVehicleType as It, formatBRL as J, resolveTermsClauses as Jt, computeCardInstallmentDetails as K, parseGfoodPlatformRules as Kt, TERMS_CONFIG_KEY_LOJA as L, normalizeStoreSignupCategory as Lt, ORDER_MP_PAYMENTS_CONFIG_KEY as M, isValidCpfOrCnpj as Mt, SOCIO_PERMISSION_TABS as N, isValidEmail as Nt, DRIVER_VEHICLE_REQUESTS_CONFIG_KEY as O, isSafeExternalUrl as Ot, STORE_CATEGORY_PRESETS as P, maskCpf as Pt, formatDateTime as Q, validateAdultBirthDate as Qt, WALLET_TOPUPS_CONFIG_KEY as R, parseAtendimentoSaldoMovs as Rt, CARD_INSTALLMENT_RATES as S, isOrderEligibleForLoyaltyPoints as St, DRIVER_CALL_TIMEOUT_MS as T, isPedidoCashInDriverHand as Tt, calculateOrderLoyaltyPoints as U, parseDeliveryPricingRules as Ut, calculateAgeFromBirthDate as V, parseCaixaResetAtIso as Vt, calculateOrderPricing as W, parseDispatchTimeoutRules as Wt, formatCentsBRL as X, stripDocumentDigits as Xt, formatCaixaFormaFromPedido as Y, setMoneyValuesHidden as Yt, formatClimaDeclaracaoLabel as Z, toCents as Zt, BTMFOOD_TERMO_LOJA as _, isDeliveryCategory as _t, ATENDIMENTO_SALDO_MOVS_CONFIG_KEY as a, getAvailableDriversForStore as at, CAIXA_PIN_CONFIG_KEY as b, isMercadoPagoProdToken as bt, BTMFOOD_ICON_ADM_URL as c, getLojaFreteProprio as ct, BTMFOOD_ICON_LOJA_URL as d, getPlatformPixConfig as dt, validateMercadoPagoTokenInput as en, formatTermsClausesForEditor as et, BTMFOOD_LOGO_URL as f, getProximityDispatchQueue as ft, BTMFOOD_TERMO_ENTREGADOR as g, isDeliveryAutoConfirmedByApp as gt, BTMFOOD_TERMO_CLIENTE as h, isAguaEGasCategory as ht, ALEGRE_ES_CENTER as i, generateRandomBtmPixKey as it, LOJA_LOCKED_BY_DRIVER_ERROR as j, isValidCpf as jt, GIFT_CARDS_CONFIG_KEY as k, isSameDay as kt, BTMFOOD_ICON_CLIENTE_URL as l, getMaxCardInstallmentsForAmount as lt, BTMFOOD_PROMO_PIZZA_URL as m, haversineKm as mt, ADULT_AGE_ERROR as n, fromCents as nt, AVISO_RESPONSABILIDADE_CLIMA as o, getDeliveryAutoConfirmRemainingMs as ot, BTMFOOD_PROMO_COMBO_URL as p, getVehicleMaxKm as pt, evaluateOrderWeightRules as q, parseGiftCardsBtm as qt, AGUA_E_GAS_COMMISSION_PCT as r, generatePixBrCode as rt, BLOCKED_DELIVERED_CANCEL_LOG as s, getDriverVehicleDisplayLabel as st, ADM_SIDEBAR_TABS as t, validateStrongPassword as tn, formatWeightKg as tt, BTMFOOD_ICON_ENTREGADOR_URL as u, getPedidoEffectiveTotalCents as ut, CAIXA_AJUSTE_FINANCEIRO_CONFIG_KEY as v, isEmailLikePixKey as vt, DELIVERY_MENU_CATEGORY_PRESETS as w, isOwnerBypassEmail as wt, CAIXA_RESET_AT_CONFIG_KEY as x, isMercadoPagoTestToken as xt, CAIXA_MOVIMENTACOES_CONFIG_KEY as y, isFarmaciaCategory as yt, areSameCity as z, parseCaixaAjusteFinanceiro as zt };
