// src/lib/geo-validation.ts
var LEGACY_ALEGRE_LAT = -20.7631;
var LEGACY_ALEGRE_LNG = -41.5331;
var LEGACY_TOLERANCE_DEG = 8e-4;
function normalizeGeoText(value) {
	return String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
}
/**
* Verifica se um par de coordenadas é um número finito válido dentro do globo e diferente de (0, 0).
*/
function isValidNonZeroCoords(lat, lng) {
	if (typeof lat !== "number" || typeof lng !== "number") return false;
	if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
	if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return false;
	if (Math.abs(lat) < 1e-4 && Math.abs(lng) < 1e-4) return false;
	return true;
}
/**
* Verifica se as coordenadas batem exatamente com o antigo placeholder fixo de Alegre-ES (-20.7631, -41.5331).
*/
function isExactLegacyAlegreCoords(lat, lng) {
	if (!isValidNonZeroCoords(lat, lng)) return false;
	return Math.abs(lat - LEGACY_ALEGRE_LAT) <= LEGACY_TOLERANCE_DEG && Math.abs(lng - LEGACY_ALEGRE_LNG) <= LEGACY_TOLERANCE_DEG;
}
/**
* Determina se uma loja está com o antigo placeholder de Alegre-ES em vez da sua localização real.
* Se a loja realmente for cadastrada na cidade de Alegre, retorna false (é uma loja real de Alegre).
*/
function isLegacyStorePlaceholderCoords(params) {
	if (!isValidNonZeroCoords(params.lat, params.lng)) return true;
	if (!isExactLegacyAlegreCoords(params.lat, params.lng)) return false;
	const cidadeNorm = normalizeGeoText(params.cidade);
	const enderecoNorm = normalizeGeoText(params.endereco);
	return !(cidadeNorm.includes("alegre") || enderecoNorm.includes("alegre"));
}
/**
* Determina se a coordenada de um entregador é um fix de GPS real (não placeholder antigo).
*/
function hasRealDriverGpsCoords(params) {
	if (!isValidNonZeroCoords(params.lat, params.lng)) return false;
	if (!(Boolean(params.gpsUpdatedAt) || typeof params.firestoreUpdatedMs === "number" && Number.isFinite(params.firestoreUpdatedMs) && params.firestoreUpdatedMs > 0) && isExactLegacyAlegreCoords(params.lat, params.lng)) return false;
	return true;
}
/**
* Tempo máximo sem batimento real de GPS para um entregador ser considerado ONLINE.
* O app do entregador envia heartbeat contínuo (10s em primeiro plano e keep-alive ao voltar/em pausa breve).
* 5 minutos tolera tela bloqueada, troca de app e oscilações de sinal 4G/interior sem derrubar o entregador para OFFLINE nos outros apps.
*/
var DRIVER_ONLINE_HEARTBEAT_TTL_MS = 3e5;
function parseTimestampToMs(value) {
	if (value === null || value === void 0) return null;
	if (typeof value === "number") return Number.isFinite(value) && value > 0 ? value : null;
	if (value instanceof Date) {
		const ms = value.getTime();
		return Number.isFinite(ms) && ms > 0 ? ms : null;
	}
	if (typeof value === "string") {
		const parsed = Date.parse(value);
		return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
	}
	if (typeof value === "object") {
		if (typeof value.toMillis === "function") {
			const ms = value.toMillis();
			return Number.isFinite(ms) && ms > 0 ? ms : null;
		}
		if (typeof value.toDate === "function") {
			const ms = value.toDate().getTime();
			return Number.isFinite(ms) && ms > 0 ? ms : null;
		}
		if (typeof value.seconds === "number" && Number.isFinite(value.seconds)) {
			const ms = value.seconds * 1e3 + Math.floor((typeof value.nanoseconds === "number" ? value.nanoseconds : 0) / 1e6);
			return Number.isFinite(ms) && ms > 0 ? ms : null;
		}
	}
	return null;
}
/**
* Retorna true somente se o último batimento de GPS estiver dentro da janela ativa.
* Permite até 3 min de folga futura para diferenças de relógio entre celular do entregador e painel ADM/Loja.
*/
function isDriverHeartbeatFresh(updatedAt, nowMs = Date.now(), ttlMs = DRIVER_ONLINE_HEARTBEAT_TTL_MS) {
	const ts = parseTimestampToMs(updatedAt);
	if (ts === null) return false;
	const ageMs = nowMs - ts;
	return ageMs >= -18e4 && ageMs <= ttlMs;
}
/**
* Calcula o status efetivo real de um entregador levando em conta o batimento do GPS.
* Um entregador marcado como ONLINE no banco, mas sem atualização recente de GPS,
* é tratado como OFFLINE para evitar entregadores "fantasmas" no ADM e no mapa.
*/
function getEffectiveDriverStatus(ent, nowMs = Date.now(), ttlMs = DRIVER_ONLINE_HEARTBEAT_TTL_MS) {
	if (ent.status === "RESERVA") return "RESERVA";
	if (ent.status === "EM_ROTA") return "EM_ROTA";
	const latestBeat = ent.gpsUpdatedAt ?? ent.ultimaAtividadeEm ?? null;
	if (ent.status === "ONLINE" && Boolean(ent.gpsAtivo) && isDriverHeartbeatFresh(latestBeat, nowMs, ttlMs)) return "ONLINE";
	return "OFFLINE";
}
/**
* Formata o tempo decorrido desde a última atualização de GPS de forma legível.
*/
function formatGpsElapsed(updatedAt, nowMs = Date.now()) {
	const ts = parseTimestampToMs(updatedAt);
	if (ts === null) return null;
	const diffSec = Math.max(0, Math.round((nowMs - ts) / 1e3));
	if (diffSec < 15) return "agora mesmo";
	if (diffSec < 60) return `há ${diffSec}s`;
	const diffMin = Math.floor(diffSec / 60);
	if (diffMin < 60) return `há ${diffMin} min`;
	const diffHours = Math.floor(diffMin / 60);
	if (diffHours < 24) return `há ${diffHours}h`;
	return `há ${Math.floor(diffHours / 24)}d`;
}
// src/types/btm.ts
var BTMFOOD_LOGO_URL = "/assets/aistudio/btm_c_transparent.png?v=20261209";
var BTMFOOD_ICON_CLIENTE_URL = "/assets/aistudio/btm_c_transparent.png?v=20261209";
var BTMFOOD_ICON_LOJA_URL = "/assets/aistudio/btm_L_c3ae68a6.png?v=20261206c";
var BTMFOOD_ICON_ENTREGADOR_URL = "/assets/aistudio/Btm_entregas_d62a1e12.png?v=20261206b";
var BTMFOOD_ICON_ADM_URL = "/assets/aistudio/ADM_a5ef7976.png?v=20261206b";
var BTMFOOD_PROMO_COMBO_URL = "/assets/images/btmfood_promo_combo_1795731802683.jpg";
var BTMFOOD_PROMO_PIZZA_URL = "/assets/images/btmfood_promo_pizza_1795731803698.jpg";
var ADM_SIDEBAR_TABS = [
	"Meu Painel",
	"Atendimentos",
	"Cadastros",
	"Caixa",
	"Cupom e Avisos",
	"Cupom Especial",
	"Carrossel Publicidade",
	"Cartões Presente BTM",
	"Sócios",
	"Colaboradores",
	"Registros",
	"Map",
	"Ajustes"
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
var AGUA_E_GAS_COMMISSION_PCT = 4.9;
var DELIVERY_OWN_DRIVER_COMMISSION_PCT = 4.9;
var DRIVER_VEHICLE_OPTIONS = [{
	id: "BICICLETA",
	label: "Bicicleta",
	defaultMaxKm: 2
}, {
	id: "MOTO",
	label: "Moto",
	defaultMaxKm: 7
}];
var DRIVER_VEHICLE_REQUESTS_CONFIG_KEY = "entregador_troca_veiculo_pedidos";
function normalizeVehicleCoverageKm(raw) {
	if (raw === null || raw === void 0 || raw === "") return null;
	const parsed = Number(String(raw).replace(",", ".").trim());
	if (!Number.isFinite(parsed) || parsed < .5 || parsed > 100) return null;
	return Math.round(parsed * 10) / 10;
}
function normalizeDriverVehicleType(raw) {
	const norm = String(raw ?? "MOTO").trim().toUpperCase();
	if (norm === "BICICLETA" || norm.includes("BICICLETA") || norm.includes("BIKE")) return "BICICLETA";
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
var LOJA_DIAS_SEMANA_LIST = [
	{
		key: "1",
		label: "Segunda-feira",
		shortLabel: "Seg"
	},
	{
		key: "2",
		label: "Terça-feira",
		shortLabel: "Ter"
	},
	{
		key: "3",
		label: "Quarta-feira",
		shortLabel: "Qua"
	},
	{
		key: "4",
		label: "Quinta-feira",
		shortLabel: "Qui"
	},
	{
		key: "5",
		label: "Sexta-feira",
		shortLabel: "Sex"
	},
	{
		key: "6",
		label: "Sábado",
		shortLabel: "Sáb"
	},
	{
		key: "0",
		label: "Domingo",
		shortLabel: "Dom"
	}
];
var DEFAULT_LOJA_HORARIOS_SEMANA = {
	"0": {
		ativo: true,
		abre: "08:00",
		fecha: "22:00"
	},
	"1": {
		ativo: true,
		abre: "08:00",
		fecha: "22:00"
	},
	"2": {
		ativo: true,
		abre: "08:00",
		fecha: "22:00"
	},
	"3": {
		ativo: true,
		abre: "08:00",
		fecha: "22:00"
	},
	"4": {
		ativo: true,
		abre: "08:00",
		fecha: "22:00"
	},
	"5": {
		ativo: true,
		abre: "08:00",
		fecha: "22:00"
	},
	"6": {
		ativo: true,
		abre: "08:00",
		fecha: "22:00"
	}
};
var LOJA_INACTIVITY_TIMEOUT_MS = 9e5;
var LOJA_ORDER_RING_TIMEOUT_MS = 3e5;
var LOJA_PAUSA_MOTIVO_NAO_ATENDEU = "Loja fechada automaticamente após 5 minutos sem confirmar o pedido recebido";
var LOJA_PAUSA_MOTIVO_FORA_HORARIO = "Loja fechada automaticamente fora do horário cadastrado";
var LOJA_FORA_HORARIO_CONFIRM_MSG = "Você está fora do seu horário normal. Deseja abrir mesmo assim?";
function clampLojaInactivityMinutes(raw) {
	const n = Number(raw);
	if (!Number.isFinite(n) || n <= 0) return 15;
	return Math.max(1, Math.min(120, Math.round(n)));
}
function buildLojaInactivityPauseReason(minutes) {
	const safeMin = clampLojaInactivityMinutes(minutes);
	return `Loja fechada por inatividade (${safeMin} ${safeMin === 1 ? "minuto" : "minutos"} sem atividade na tela)`;
}
var LOJA_DELIVERY_SWITCH_COOLDOWN_MS = 1296e5;
function formatDeliverySwitchUnlockLabel(targetMs) {
	const dt = new Date(targetMs);
	if (!Number.isFinite(dt.getTime())) return "daqui a 36 horas";
	try {
		return `${dt.toLocaleDateString("pt-BR", {
			day: "2-digit",
			month: "2-digit"
		})} às ${dt.toLocaleTimeString("pt-BR", {
			hour: "2-digit",
			minute: "2-digit"
		})}`;
	} catch {
		return dt.toISOString();
	}
}
function formatDeliverySwitchRemainingLabel(remainingMs) {
	const safeMin = Math.max(1, Math.ceil(remainingMs / 6e4));
	const hours = Math.floor(safeMin / 60);
	const mins = safeMin % 60;
	if (hours <= 0) return `${mins}min`;
	if (mins === 0) return `${hours}h`;
	return `${hours}h ${String(mins).padStart(2, "0")}min`;
}
function getLojaDeliverySwitchCooldown(loja, nowMs = Date.now()) {
	if (!loja) return {
		locked: false,
		requiresAdmRelease: false,
		remainingMs: 0,
		remainingLabel: "",
		nextAllowedIso: null,
		nextAllowedLabel: null
	};
	const ultimaMs = loja.ultimaTrocaEntregaEm ? Date.parse(loja.ultimaTrocaEntregaEm) : NaN;
	const proximaStoredMs = loja.proximaTrocaEntregaEm ? Date.parse(loja.proximaTrocaEntregaEm) : NaN;
	let nextAllowedMs = NaN;
	if (Number.isFinite(ultimaMs) && ultimaMs > 0) nextAllowedMs = ultimaMs + LOJA_DELIVERY_SWITCH_COOLDOWN_MS;
	else if (Number.isFinite(proximaStoredMs) && proximaStoredMs > 0) nextAllowedMs = proximaStoredMs;
	if (!Number.isFinite(nextAllowedMs)) return {
		locked: false,
		requiresAdmRelease: false,
		remainingMs: 0,
		remainingLabel: "",
		nextAllowedIso: null,
		nextAllowedLabel: null
	};
	if (nowMs >= nextAllowedMs) return {
		locked: true,
		requiresAdmRelease: true,
		remainingMs: 0,
		remainingLabel: "",
		nextAllowedIso: new Date(nextAllowedMs).toISOString(),
		nextAllowedLabel: formatDeliverySwitchUnlockLabel(nextAllowedMs)
	};
	const remainingMs = nextAllowedMs - nowMs;
	return {
		locked: true,
		requiresAdmRelease: false,
		remainingMs,
		remainingLabel: formatDeliverySwitchRemainingLabel(remainingMs),
		nextAllowedIso: new Date(nextAllowedMs).toISOString(),
		nextAllowedLabel: formatDeliverySwitchUnlockLabel(nextAllowedMs)
	};
}
function isValidHHMM(value) {
	if (typeof value !== "string") return false;
	const match = value.trim().match(/^(\d{2}):(\d{2})$/);
	if (!match) return false;
	const hh = Number(match[1]);
	const mm = Number(match[2]);
	return hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59;
}
function parseHHMMToMinutes(value) {
	const [hhStr, mmStr] = value.split(":");
	const hh = Number(hhStr);
	const mm = Number(mmStr);
	if (!Number.isFinite(hh) || !Number.isFinite(mm)) return 0;
	return hh * 60 + mm;
}
function sanitizeLojaHorariosSemana(raw) {
	if (!raw || typeof raw !== "object") return null;
	const src = raw;
	const keys = [
		"0",
		"1",
		"2",
		"3",
		"4",
		"5",
		"6"
	];
	let hasAnyKey = false;
	const out = {};
	for (const key of keys) {
		const entry = src[key];
		if (entry && typeof entry === "object") {
			hasAnyKey = true;
			const e = entry;
			const fallback = DEFAULT_LOJA_HORARIOS_SEMANA[key];
			out[key] = {
				ativo: e.ativo !== false,
				abre: isValidHHMM(e.abre) ? e.abre.trim() : fallback.abre,
				fecha: isValidHHMM(e.fecha) ? e.fecha.trim() : fallback.fecha
			};
		} else out[key] = { ...DEFAULT_LOJA_HORARIOS_SEMANA[key] };
	}
	return hasAnyKey ? out : null;
}
function hasConfiguredLojaSchedule(horarios) {
	return sanitizeLojaHorariosSemana(horarios) !== null;
}
/**
* Verifica se a data/hora informada está dentro do horário de funcionamento da semana.
* Suporta tanto horários no mesmo dia (ex.: 08:00–22:00) quanto horários que passam da meia-noite (ex.: 18:00–02:00).
*/
function isWithinLojaSchedule(horarios, nowDate = /* @__PURE__ */ new Date()) {
	const normalized = sanitizeLojaHorariosSemana(horarios);
	if (!normalized) return true;
	const dayIdx = nowDate.getDay();
	const nowMin = nowDate.getHours() * 60 + nowDate.getMinutes();
	const todayCfg = normalized[String(dayIdx)];
	if (todayCfg?.ativo) {
		const openMin = parseHHMMToMinutes(todayCfg.abre);
		const closeMin = parseHHMMToMinutes(todayCfg.fecha);
		if (openMin === closeMin) return true;
		if (openMin < closeMin) {
			if (nowMin >= openMin && nowMin < closeMin) return true;
		} else if (nowMin >= openMin) return true;
	}
	const prevIdx = (dayIdx + 6) % 7;
	const prevCfg = normalized[String(prevIdx)];
	if (prevCfg?.ativo) {
		const prevOpen = parseHHMMToMinutes(prevCfg.abre);
		const prevClose = parseHHMMToMinutes(prevCfg.fecha);
		if (prevOpen > prevClose && nowMin < prevClose) return true;
	}
	return false;
}
function formatLojaCountdownMMSS(ms) {
	const safeSeconds = Math.max(0, Math.ceil(ms / 1e3));
	const mins = Math.floor(safeSeconds / 60);
	const secs = safeSeconds % 60;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
function getTodayLojaScheduleLabel(horarios, nowDate = /* @__PURE__ */ new Date()) {
	const normalized = sanitizeLojaHorariosSemana(horarios);
	if (!normalized) return "Sem horário fixo cadastrado";
	const todayKey = String(nowDate.getDay());
	const todayInfo = LOJA_DIAS_SEMANA_LIST.find((d) => d.key === todayKey);
	const cfg = normalized[todayKey];
	if (!cfg || !cfg.ativo) return `${todayInfo?.shortLabel ?? "Hoje"}: Fechada`;
	return `${todayInfo?.shortLabel ?? "Hoje"}: ${cfg.abre} às ${cfg.fecha}`;
}
function normalizeOptionalCoverageKm(raw) {
	if (raw === null || raw === void 0 || raw === "") return null;
	const parsed = Number(String(raw).replace(",", ".").trim());
	if (!Number.isFinite(parsed) || parsed < 1 || parsed > 100) return null;
	return Math.round(parsed * 10) / 10;
}
function getEffectiveLojaDispatchRadiusKm(loja, platformRules, fallbackGlobalKm) {
	const custom = normalizeOptionalCoverageKm(loja?.raioEntregadorKm);
	if (custom !== null) return custom;
	const fromFallback = normalizeOptionalCoverageKm(fallbackGlobalKm);
	if (fromFallback !== null) return fromFallback;
	const fromRules = normalizeOptionalCoverageKm(platformRules?.raioEntregadorKm);
	if (fromRules !== null) return fromRules;
	return 12;
}
function getEffectiveLojaCoverageKm(loja, platformRules, fallbackGlobalKm) {
	const custom = normalizeOptionalCoverageKm(loja?.coberturaEntregaKm);
	if (custom !== null) return custom;
	const fromFallback = normalizeOptionalCoverageKm(fallbackGlobalKm);
	if (fromFallback !== null) return fromFallback;
	const fromRules = normalizeOptionalCoverageKm(platformRules?.coberturaEntregaKm);
	if (fromRules !== null) return fromRules;
	return 15;
}
function getEffectiveDriverMaxKm(entregador, loja, platformRules, fallbackGlobalDispatchKm) {
	const vehicleType = normalizeDriverVehicleType(entregador?.tipoVeiculo || entregador?.veiculo);
	const vehicleLabel = getDriverVehicleDisplayLabel(vehicleType, entregador?.veiculo);
	const vehicleMaxKm = getVehicleMaxKm(vehicleType, platformRules ?? void 0);
	const lojaDispatchKm = getEffectiveLojaDispatchRadiusKm(loja, platformRules && typeof platformRules.raioEntregadorKm === "number" ? { raioEntregadorKm: platformRules.raioEntregadorKm } : void 0, fallbackGlobalDispatchKm);
	return {
		vehicleType,
		vehicleLabel,
		vehicleMaxKm,
		lojaDispatchKm,
		effectiveMaxKm: Math.min(lojaDispatchKm, vehicleMaxKm)
	};
}
var DRIVER_CALL_TIMEOUT_MS = 12e4;
var DRIVER_RETRY_ALONE_MS = 6e4;
var STORE_WAIT_FEE_MAX_CENTS = 1e3;
var DRIVER_GPS_STORE_BLOCKED_MSG = "Você precisa estar na loja para marcar chegada";
var DRIVER_GPS_CUSTOMER_BLOCKED_MSG = "Você precisa estar no endereço do cliente para finalizar";
var LOJA_WAIT_OVER_15_MIN_WARNING = "Entregador aguardando há mais de 15 min, taxa de espera será aplicada no final";
function calculateStoreWaitFee(chegouLojaEm, endTime) {
	if (!chegouLojaEm) return {
		elapsedSeconds: 0,
		totalMinutes: 0,
		extraMinutes: 0,
		overFreeLimit: false,
		feeCents: 0,
		feeStr: "0.00"
	};
	const startMs = new Date(chegouLojaEm).getTime();
	const resolvedEndMs = typeof endTime === "number" ? endTime : typeof endTime === "string" && endTime ? new Date(endTime).getTime() : Date.now();
	if (!Number.isFinite(startMs) || !Number.isFinite(resolvedEndMs)) return {
		elapsedSeconds: 0,
		totalMinutes: 0,
		extraMinutes: 0,
		overFreeLimit: false,
		feeCents: 0,
		feeStr: "0.00"
	};
	const elapsedSeconds = Math.max(0, Math.floor((resolvedEndMs - startMs) / 1e3));
	const totalMinutes = Math.floor(elapsedSeconds / 60);
	const freeSeconds = 900;
	const overFreeLimit = elapsedSeconds > freeSeconds;
	const extraMinutes = overFreeLimit ? Math.ceil((elapsedSeconds - freeSeconds) / 60) : 0;
	const feeCents = Math.min(STORE_WAIT_FEE_MAX_CENTS, extraMinutes * 40);
	return {
		elapsedSeconds,
		totalMinutes,
		extraMinutes,
		overFreeLimit,
		feeCents,
		feeStr: (feeCents / 100).toFixed(2)
	};
}
/**
* Detecta se um pedido foi finalizado manualmente pelo ADM, seja pelos campos
* gravados diretamente no Pedido ou retroativamente pelos registros de auditoria
* (PEDIDO_FINALIZADO_ADM).
*/
function getPedidoAdmFinalizacaoInfo(pedido, registros) {
	if (!pedido) return {
		finalizadoPorAdm: false,
		admNome: null,
		finalizadoEm: null,
		descricao: null
	};
	const idPattern = new RegExp(`#${pedido.id}(?!\\d)`);
	const matchedRegistro = Array.isArray(registros) ? registros.find((r) => String(r.tipo || "").toUpperCase() === "PEDIDO_FINALIZADO_ADM" && idPattern.test(String(r.descricao || ""))) : void 0;
	if (pedido.finalizadoPorAdm) return {
		finalizadoPorAdm: true,
		admNome: pedido.finalizadoPorAdmNome?.trim() || "ADM",
		finalizadoEm: pedido.finalizadoPorAdmEm || pedido.entregueEm || pedido.updatedAt || null,
		descricao: matchedRegistro?.descricao || `Pedido #${pedido.id} finalizado manualmente pelo ADM (${pedido.finalizadoPorAdmNome?.trim() || "ADM"}).`
	};
	if (matchedRegistro) {
		const desc = String(matchedRegistro.descricao || "");
		return {
			finalizadoPorAdm: true,
			admNome: (desc.match(/pelo ADM\s*\(([^)]+)\)/i) || desc.match(/por ADM\s+([^.,;()]+)/i))?.[1]?.trim() || "ADM",
			finalizadoEm: matchedRegistro.createdAt || pedido.entregueEm || pedido.updatedAt || null,
			descricao: desc
		};
	}
	return {
		finalizadoPorAdm: false,
		admNome: null,
		finalizadoEm: null,
		descricao: null
	};
}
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
var DEFAULT_TAXA_LOJA_APP_PCT = 4.9;
var DEFAULT_ENTREGADOR_APP_TAXA_INICIAL = 4.9;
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
	const rawEntregadorPct = numMap.taxa_entregador_app_pct ?? 22;
	const rawLojaPct = numMap.taxa_loja_app_pct ?? 4.9;
	return {
		taxaEntregadorAppPct: Math.min(100, Math.max(0, Math.round(rawEntregadorPct * 100) / 100)),
		taxaLojaAppPct: Math.min(100, Math.max(0, Math.round(rawLojaPct * 100) / 100)),
		entregadorAppTaxaInicial: Math.max(0, Math.round((numMap.entregador_app_taxa_inicial ?? 4.9) * 100) / 100),
		entregadorAppValorKm: Math.max(0, Math.round((numMap.entregador_app_valor_km ?? 0) * 100) / 100),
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
		veiculoKmBicicleta: Math.min(100, Math.max(.5, Math.round((numMap.veiculo_km_bicicleta ?? 2) * 10) / 10)),
		veiculoKmMoto: Math.min(100, Math.max(.5, Math.round((numMap.veiculo_km_moto ?? 7) * 10) / 10)),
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
		tabelaTaxasLoja: parseGfoodStoreFeeTable(Array.isArray(configs) ? configs : [])
	};
}
function getVehicleMaxKm(tipoVeiculo, rules) {
	if (normalizeDriverVehicleType(tipoVeiculo) === "BICICLETA") return rules?.veiculoKmBicicleta ?? 2;
	return rules?.veiculoKmMoto ?? 7;
}
var DEFAULT_DELIVERY_PRICING = {
	taxaMinimaCliente: 4.9,
	repasseMinimoEntregador: 3.82,
	kmInclusosTaxaMinima: 7,
	valorKmExtraCliente: 0,
	pctEntregadorKmExtra: 78,
	taxaPedidoLoja: 0
};
var PRICING_CONFIG_KEYS = [
	{
		chave: "taxa_entregador_app_pct",
		defaultValor: "22",
		label: "% do entregador para o app",
		hint: "Percentual descontado da taxa de entrega para o app (padrão 22%, entregador fica com 78%)."
	},
	{
		chave: "entregador_app_taxa_inicial",
		defaultValor: "4.90",
		label: "Taxa fixa / inicial de entrega do app (R$)",
		hint: "Valor pago pelo cliente na entrega pelo app (padrão R$ 4,90 fixo)."
	},
	{
		chave: "entregador_app_valor_km",
		defaultValor: "0.00",
		label: "Valor adicional por km no frete do app (R$/km)",
		hint: "Padrão R$ 0,00 para manter o frete fixo de R$ 4,90."
	},
	{
		chave: "taxa_loja_app_pct",
		defaultValor: "4.9",
		label: "% da loja para o app",
		hint: "Percentual descontado sobre o valor do pedido da loja para o app (padrão 4,9%)."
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
		defaultValor: "4.90",
		label: "Taxa mínima de entrega (Cliente paga - R$)",
		hint: "Valor base fixo exibido para o cliente (padrão R$ 4,90)."
	},
	{
		chave: "repasse_minimo_entregador",
		defaultValor: "3.82",
		label: "Repasse mínimo do entregador (R$)",
		hint: "Valor repassado ao entregador por corrida (78% de R$ 4,90 = R$ 3,82)."
	},
	{
		chave: "km_inclusos_taxa_minima",
		defaultValor: "7",
		label: "Distância inclusa na taxa mínima (km)",
		hint: "Até essa quilometragem vale a taxa fixa."
	},
	{
		chave: "valor_km_extra_cliente",
		defaultValor: "0.00",
		label: "Valor por km extra (R$/km)",
		hint: "Valor por km adicional."
	},
	{
		chave: "pct_entregador_km_extra",
		defaultValor: "78",
		label: "Percentual do entregador no km extra (%)",
		hint: "Ex: 78% vai para o entregador e 22% fica para o app."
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
function formatOrderStatusLabel(status, pedido) {
	switch (status) {
		case "AGUARDANDO_CONFIRMACAO": return "Aguardando pagamento";
		case "NOVO": return pedido?.tipoEntrega === "RETIRADA" ? "Aguardando confirmação da loja" : "Pagamento Aprovado";
		case "ACEITO": return pedido?.tipoEntrega === "RETIRADA" ? "Confirmado pela loja · Preparando" : "Preparando o pedido";
		case "PRONTO": return pedido?.tipoEntrega === "RETIRADA" ? "Pronto para retirada na loja" : "Pronto para coleta";
		case "AGUARDANDO_ENTREGADOR": return "Aguardando Entregador";
		case "EM_ENTREGA":
			if (pedido) {
				if (pedido.entregadorOrigem === "PROPRIO") return "Saiu para entrega (Entregador próprio)";
				if (pedido.coletadoLojaEm) return "Entregador saiu para entrega";
				if (pedido.chegouLojaEm) return "Entregador na loja (aguardando retirada)";
				return "Entregador indo buscar na loja";
			}
			return "Entregador saiu para entrega";
		case "ENTREGUE": return pedido?.tipoEntrega === "RETIRADA" ? "Retirado na loja" : "Entregue";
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
	const resolvedAppValorKm = platformRules && Number.isFinite(Number(platformRules.entregadorAppValorKm)) ? Math.max(0, Number(platformRules.entregadorAppValorKm)) : 0;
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
	const taxaEntregadorAppPct = Math.min(100, Math.max(0, Number.isFinite(platformRules?.taxaEntregadorAppPct) ? Number(platformRules?.taxaEntregadorAppPct) : 22));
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
	const lojaCoverageKm = getEffectiveLojaCoverageKm(loja, platformRules);
	const pricing = calculateOrderPricing({
		subtotal: Math.max(0, Number(subtotal) || 0),
		distanciaKm: safeDist,
		rules,
		platformRules,
		maxAllowedKm: lojaCoverageKm,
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
function hasValidBatchCoords(lat, lng) {
	return typeof lat === "number" && typeof lng === "number" && Number.isFinite(lat) && Number.isFinite(lng) && (lat !== 0 || lng !== 0);
}
function getDriverActiveBatchOrders(driverId, pedidosList) {
	return pedidosList.filter((p) => p.entregadorId === driverId && p.status === "EM_ENTREGA" && p.tipoEntrega !== "RETIRADA" && p.entregadorOrigem !== "PROPRIO").sort((a, b) => {
		const ordA = a.rotaOrdem ?? 99;
		const ordB = b.rotaOrdem ?? 99;
		if (ordA !== ordB) return ordA - ordB;
		const timeA = a.aceitoEntregadorEm ? Date.parse(a.aceitoEntregadorEm) : 0;
		const timeB = b.aceitoEntregadorEm ? Date.parse(b.aceitoEntregadorEm) : 0;
		if (timeA !== timeB) return timeA - timeB;
		return a.id - b.id;
	});
}
function canDriverAcceptBatchOrder(candidate, activeDriverOrders) {
	if (candidate.tipoEntrega === "RETIRADA" || candidate.entregadorOrigem === "PROPRIO") return {
		allowed: false,
		isBatch: false,
		reason: "Este pedido não usa entregador do app.",
		legKm: 0,
		maxPairDistanceKm: 0
	};
	if (activeDriverOrders.length === 0) return {
		allowed: true,
		isBatch: false,
		legKm: 0,
		maxPairDistanceKm: 0
	};
	if (activeDriverOrders.length >= 3) return {
		allowed: false,
		isBatch: true,
		reason: `Limite máximo de 3 pedidos simultâneos por rota atingido.`,
		legKm: 0,
		maxPairDistanceKm: 0
	};
	if (!activeDriverOrders.every((o) => o.lojaId === candidate.lojaId)) return {
		allowed: false,
		isBatch: true,
		reason: "Você só pode acumular até 3 pedidos quando forem da mesma loja.",
		legKm: 0,
		maxPairDistanceKm: 0
	};
	if (activeDriverOrders.some((o) => Boolean(o.coletadoLojaEm))) return {
		allowed: false,
		isBatch: true,
		reason: "Você já saiu da loja com o pedido atual. Finalize a rota antes de aceitar novas entregas.",
		legKm: 0,
		maxPairDistanceKm: 0
	};
	if (!hasValidBatchCoords(candidate.destinoLat, candidate.destinoLng)) return {
		allowed: false,
		isBatch: true,
		reason: "Não foi possível validar a distância de até 3 km entre as entregas (coordenadas do destino ausentes).",
		legKm: 0,
		maxPairDistanceKm: 0
	};
	let maxPairDistanceKm = 0;
	let minPairDistanceKm = Infinity;
	for (const existing of activeDriverOrders) {
		if (!hasValidBatchCoords(existing.destinoLat, existing.destinoLng)) return {
			allowed: false,
			isBatch: true,
			reason: "Coordenadas da entrega ativa ausentes para validar a distância máxima de 3 km.",
			legKm: 0,
			maxPairDistanceKm: 0
		};
		const pairDist = haversineKm(existing.destinoLat, existing.destinoLng, candidate.destinoLat, candidate.destinoLng);
		if (pairDist > maxPairDistanceKm) maxPairDistanceKm = pairDist;
		if (pairDist < minPairDistanceKm) minPairDistanceKm = pairDist;
		if (pairDist > 3) return {
			allowed: false,
			isBatch: true,
			reason: `A entrega está a ${pairDist.toFixed(1)} km da outra parada (máximo permitido: 3 km).`,
			legKm: roundMoney(pairDist),
			maxPairDistanceKm: roundMoney(pairDist)
		};
	}
	return {
		allowed: true,
		isBatch: true,
		legKm: Math.max(.1, Math.round((Number.isFinite(minPairDistanceKm) ? minPairDistanceKm : .1) * 10) / 10),
		maxPairDistanceKm: roundMoney(maxPairDistanceKm)
	};
}
/**
* Ordena os pedidos da mesma loja pela rota mais curta a partir da loja
* (Loja -> Entrega 1 -> Entrega 2 -> Entrega 3), mantendo no topo paradas
* onde o entregador já registrou chegada no cliente.
*/
function orderBatchDeliveriesByProximity(orders, loja) {
	if (orders.length <= 1) return orders.map((p, idx) => ({
		pedido: p,
		stopNumber: idx + 1,
		legKm: Math.max(0, roundMoney(Number(p.distanciaKm ?? 0)))
	}));
	const remaining = [...orders];
	const result = [];
	let curLat = hasValidBatchCoords(loja?.lat, loja?.lng) ? loja.lat : remaining[0].destinoLat;
	let curLng = hasValidBatchCoords(loja?.lat, loja?.lng) ? loja.lng : remaining[0].destinoLng;
	while (remaining.length > 0) {
		let bestIdx = remaining.findIndex((p) => Boolean(p.chegouClienteEm));
		let bestDist = 0;
		if (bestIdx === -1) {
			bestIdx = 0;
			bestDist = Infinity;
			for (let i = 0; i < remaining.length; i++) {
				const p = remaining[i];
				const d = hasValidBatchCoords(curLat, curLng) && hasValidBatchCoords(p.destinoLat, p.destinoLng) ? haversineKm(curLat, curLng, p.destinoLat, p.destinoLng) : Number(p.distanciaKm ?? 0) || i;
				if (d < bestDist) {
					bestDist = d;
					bestIdx = i;
				}
			}
		} else {
			const p = remaining[bestIdx];
			bestDist = hasValidBatchCoords(curLat, curLng) && hasValidBatchCoords(p.destinoLat, p.destinoLng) ? haversineKm(curLat, curLng, p.destinoLat, p.destinoLng) : Number(p.distanciaKm ?? 0);
		}
		const [chosen] = remaining.splice(bestIdx, 1);
		const legKm = result.length === 0 ? Math.max(0, roundMoney(Number(chosen.distanciaKm ?? bestDist) || 0)) : Math.max(.1, Math.round((Number.isFinite(bestDist) ? bestDist : .1) * 10) / 10);
		result.push({
			pedido: chosen,
			stopNumber: result.length + 1,
			legKm
		});
		if (hasValidBatchCoords(chosen.destinoLat, chosen.destinoLng)) {
			curLat = chosen.destinoLat;
			curLng = chosen.destinoLng;
		}
	}
	return result;
}
/**
* Regra de repasse para pedidos adicionais (2º e 3º) na mesma rota da mesma loja:
* - O entregador recebe a taxa inicial do 1º pedido (mantido intacto) + os kms até entregar a última + R$ 2,00 de bônus em cada parada adicional (2ª e 3ª).
* - O restante da taxa inicial do 2º e 3º pedidos fica com o App, mantendo fechamento contábil exato (Zero Prejuízo).
*/
function calculateBatchAdditionalOrderPayout(params) {
	const origDriver = Math.max(0, Math.round(params.originalValorEntregadorCents));
	const origApp = Math.max(0, Math.round(params.originalValorAppCents));
	const safeLegKm = Math.max(.1, Math.round(Math.max(.1, Number(params.legKm) || .1) * 10) / 10);
	const valorKm = params.platformRules && Number.isFinite(Number(params.platformRules.entregadorAppValorKm)) ? Math.max(0, Number(params.platformRules.entregadorAppValorKm)) : 0;
	const taxaEntregadorAppPct = Math.min(100, Math.max(0, params.platformRules && Number.isFinite(Number(params.platformRules.taxaEntregadorAppPct)) ? Number(params.platformRules.taxaEntregadorAppPct) : 22));
	const grossKmCents = Math.max(0, toCents(roundMoney(safeLegKm * valorKm)));
	const kmAppCutCents = Math.round(grossKmCents * taxaEntregadorAppPct / 100);
	const netKmDriverCents = Math.max(0, grossKmCents - kmAppCutCents);
	const bonusRotaCents = params.includeRouteBonus !== false ? 200 : 0;
	const valorEntregadorCents = Math.min(origDriver, netKmDriverCents + bonusRotaCents);
	const economiaAppCents = Math.max(0, origDriver - valorEntregadorCents);
	return {
		valorEntregadorCents,
		valorAppCents: origApp + economiaAppCents,
		economiaAppCents,
		bonusRotaCents: Math.min(bonusRotaCents, valorEntregadorCents),
		legKm: safeLegKm
	};
}
/**
* Identifica de forma imutável se um pedido entrou como parada adicional (2ª ou 3ª)
* em um lote da mesma loja — mesmo depois que a 1ª parada é entregue ou cancelada
* e `rotaOrdem` das paradas restantes é reindexada para 1.
*/
function isSecondaryBatchPedido(pedido) {
	if (toCents(pedido.rotaBonusEntregador) > 0 || toCents(pedido.rotaEconomiaApp) > 0) return true;
	const groupId = String(pedido.rotaGrupoId ?? "").trim();
	if (groupId && groupId !== `rota_${pedido.id}`) return true;
	return false;
}
function getAvailableDriversForStore(loja, entregadores, recusadoPorIds = [], platformRules, routeDistanceKm, activeOrdersList, candidatePedido) {
	if (!loja) return [];
	const recusados = new Set(recusadoPorIds);
	const now = Date.now();
	const hasRouteKm = typeof routeDistanceKm === "number" && Number.isFinite(routeDistanceKm) && routeDistanceKm > 0;
	return entregadores.filter((e) => {
		const inativoCooldown = e.inativoAte && new Date(e.inativoAte).getTime() > now;
		if (e.aprovadoAdm === false || e.bloqueado || inativoCooldown || !e.gpsAtivo || !isValidNonZeroCoords(e.lat, e.lng) || !isDriverHeartbeatFresh(e.gpsUpdatedAt ?? e.ultimaAtividadeEm ?? null, now) || recusados.has(e.id)) return false;
		if (e.status === "ONLINE") return true;
		if (e.status === "EM_ROTA" && activeOrdersList && candidatePedido) {
			const driverActive = getDriverActiveBatchOrders(e.id, activeOrdersList);
			if (driverActive.length > 0) return canDriverAcceptBatchOrder(candidatePedido, driverActive).allowed;
		}
		return false;
	}).map((e) => {
		const reach = getEffectiveDriverMaxKm(e, loja, platformRules);
		return {
			entregador: e,
			distanciaKm: haversineKm(loja.lat, loja.lng, e.lat, e.lng),
			maxKm: reach.effectiveMaxKm,
			vehicleType: reach.vehicleType,
			vehicleMaxKm: reach.vehicleMaxKm
		};
	}).filter((item) => {
		if (item.distanciaKm > item.maxKm) return false;
		if (hasRouteKm && routeDistanceKm > item.maxKm) return false;
		return true;
	}).sort((a, b) => {
		if (a.distanciaKm !== b.distanciaKm) return a.distanciaKm - b.distanciaKm;
		return (a.entregador.nivel ?? 1) - (b.entregador.nivel ?? 1);
	});
}
function getProximityDispatchQueue(pedido, loja, entregadores, platformRules, activeOrdersList) {
	if (!loja) return [];
	if (pedido.tipoEntrega === "RETIRADA" || pedido.entregadorOrigem === "PROPRIO") return [];
	const hasDestino = Number.isFinite(pedido.destinoLat) && Number.isFinite(pedido.destinoLng) && (pedido.destinoLat !== 0 || pedido.destinoLng !== 0);
	const routeKm = typeof pedido.distanciaKm === "number" && Number.isFinite(pedido.distanciaKm) && pedido.distanciaKm > 0 ? pedido.distanciaKm : hasDestino ? haversineKm(loja.lat, loja.lng, pedido.destinoLat, pedido.destinoLng) : 0;
	const list = getAvailableDriversForStore(loja, entregadores, pedido.recusadoPorIds ?? [], platformRules, routeKm, activeOrdersList, pedido).filter((item) => {
		if (item.distanciaKm > item.maxKm) return false;
		if (routeKm > 0 && routeKm > item.maxKm) return false;
		if (hasDestino && item.entregador.lat !== null && item.entregador.lng !== null) {
			if (haversineKm(pedido.destinoLat, pedido.destinoLng, item.entregador.lat, item.entregador.lng) > item.maxKm) return false;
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
var DRIVER_SIGNUP_VEHICLE_OPTIONS = [{
	id: "BICICLETA",
	label: "Bicicleta",
	defaultMaxKm: 2
}, {
	id: "MOTO",
	label: "Moto",
	defaultMaxKm: 7
}];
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
/**
* Movimentações de saldo concedido/ajustado para Loja ou Entregador entram no Extrato do Caixa,
* atualizam "A Pagar" e abatem/recompõem o Lucro do App imediatamente, mas só saem do dinheiro físico
* em conta (Saldo Disponível em Caixa) quando o Pix de repasse é efetivamente pago (evitando desconto duplo).
*/
function isCaixaSaldoCompromissoTipo(tipo) {
	return tipo === "BONUS_SALDO_LOJA" || tipo === "BONUS_SALDO_ENTREGADOR" || tipo === "AJUSTE_SALDO_LOJA" || tipo === "AJUSTE_SALDO_ENTREGADOR";
}
/**
* Impacto líquido (em centavos) de uma movimentação de caixa no Lucro do App.
* Negativo = custo/saída do lucro do app; Positivo = estorno/redução devolvida ao lucro.
*/
function getCaixaProfitAdjustmentCents(m) {
	const valCents = Math.max(0, toCents(m.valor));
	if (valCents <= 0) return 0;
	if (m.tipo === "BONUS_SALDO_CLIENTE" || m.tipo === "BONUS_SALDO_LOJA" || m.tipo === "BONUS_SALDO_ENTREGADOR") return -valCents;
	if (m.tipo === "AJUSTE_SALDO_CLIENTE" || m.tipo === "AJUSTE_SALDO_LOJA" || m.tipo === "AJUSTE_SALDO_ENTREGADOR") return valCents;
	return 0;
}
function formatCaixaMovimentacaoTipoLabel(tipo) {
	switch (tipo) {
		case "ENTRADA_PEDIDO": return "Entrada (Pedido Pago)";
		case "ENTRADA_GORJETA": return "Entrada (Gorjeta)";
		case "A_RECEBER_ENTREGADOR": return "A receber do entregador";
		case "PAGAMENTO_LOJA": return "Saída (Repasse Lojista)";
		case "PAGAMENTO_ENTREGADOR": return "Saída (Repasse Entregador)";
		case "PAGAMENTO_SOCIO": return "Saída (Repasse Sócio)";
		case "BONUS_SALDO_LOJA": return "Saída (Saldo Dado — Loja)";
		case "BONUS_SALDO_ENTREGADOR": return "Saída (Saldo Dado — Entregador)";
		case "BONUS_SALDO_CLIENTE": return "Saída (Saldo Dado — Cliente)";
		case "AJUSTE_SALDO_LOJA": return "Ajuste de Saldo (Estorno — Loja)";
		case "AJUSTE_SALDO_ENTREGADOR": return "Ajuste de Saldo (Estorno — Entregador)";
		case "AJUSTE_SALDO_CLIENTE": return "Ajuste de Saldo (Estorno — Cliente)";
		case "DEVOLUCAO_CLIENTE": return "Devolução Cliente";
		case "RECEBIMENTO_LOJA": return "Recebimento (Lojista)";
		case "RECEBIMENTO_ENTREGADOR": return "Recebimento (Entregador)";
		default: return "Movimentação";
	}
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
	if (pedido.status === "ENTREGUE" || pedido.status === "CANCELADO" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO") return false;
	if (pedido.entregadorId !== null && pedido.entregadorId !== void 0 || Boolean(pedido.chegouLojaEm) || Boolean(pedido.coletadoLojaEm)) return true;
	if (pedido.entregadorOrigem === "PROPRIO") return false;
	return pedido.status === "EM_ENTREGA";
}
function canClienteCancelPedido(pedido) {
	if (!pedido) return false;
	if (pedido.coletadoLojaEm || pedido.entregueEm || pedido.aceitoEntregadorEm) return false;
	return pedido.status === "AGUARDANDO_CONFIRMACAO" || pedido.status === "NOVO";
}
function isPedidoConfirmedPaid(pedido) {
	if (pedido.status === "CANCELADO") return false;
	const totalCents = Math.max(0, toCents(pedido.valorTotal));
	const credCents = Math.max(0, toCents(pedido.creditoUsado));
	const paidByFullCredit = totalCents > 0 && credCents >= totalCents;
	const isCash = String(pedido.formaPagamento ?? "").toUpperCase() === "DINHEIRO";
	if (pedido.status === "AGUARDANDO_CONFIRMACAO") {
		if (pedido.pixConfirmado) return true;
		return paidByFullCredit;
	}
	if (pedido.status === "NOVO") return Boolean(pedido.pixConfirmado) || isCash || paidByFullCredit;
	if (isCash) return true;
	return Boolean(pedido.pixConfirmado) || paidByFullCredit;
}
function didPedidoReceiveOnlinePayment(pedido) {
	const totalCents = getPedidoEffectiveTotalCents(pedido);
	const credCents = Math.min(totalCents, Math.max(0, toCents(pedido.creditoUsado)));
	const externalCents = Math.max(0, totalCents - credCents);
	return !(String(pedido.formaPagamento ?? "").toUpperCase() === "DINHEIRO") && Boolean(pedido.pixConfirmado) && externalCents > 0;
}
function getPedidoRefundEligibility(pedido, hasFinancialRefundMov = false) {
	const totalCents = getPedidoEffectiveTotalCents(pedido);
	const credCents = Math.min(totalCents, Math.max(0, toCents(pedido.creditoUsado)));
	const externalCents = Math.max(0, totalCents - credCents);
	const isCash = String(pedido.formaPagamento ?? "").toUpperCase() === "DINHEIRO";
	const paidByFullCredit = totalCents > 0 && credCents >= totalCents;
	const paidInCaixaCents = !isCash && Boolean(pedido.pixConfirmado) && externalCents > 0 ? externalCents : 0;
	const paidInCashCents = isCash && pedido.status === "ENTREGUE" && externalCents > 0 ? externalCents : 0;
	const wasPaid = isCash ? paidByFullCredit || credCents > 0 || pedido.status === "ENTREGUE" : Boolean(pedido.pixConfirmado) || paidByFullCredit;
	if (hasFinancialRefundMov) return {
		wasPaid,
		paidInCaixaCents,
		paidWithCreditCents: credCents,
		paidInCashCents,
		refundableCents: 0,
		canRefund: false,
		isPendingRefund: false,
		blockedReason: "Devolução financeira já concluída para este pedido."
	};
	if (pedido.status === "CANCELADO") {
		if (paidInCaixaCents <= 0) return {
			wasPaid: paidByFullCredit || credCents > 0,
			paidInCaixaCents: 0,
			paidWithCreditCents: credCents,
			paidInCashCents: 0,
			refundableCents: 0,
			canRefund: false,
			isPendingRefund: false,
			blockedReason: paidByFullCredit || credCents > 0 ? "Pedido pago com Saldo BTM já foi estornado automaticamente no cancelamento. Não há valor a devolver no Caixa." : isCash ? "Pedido em Dinheiro cancelado antes da entrega. O cliente não pagou ao Caixa." : "Cliente não concluiu o pagamento deste pedido. Não há valor pago para devolver."
		};
		return {
			wasPaid: true,
			paidInCaixaCents,
			paidWithCreditCents: credCents,
			paidInCashCents: 0,
			refundableCents: paidInCaixaCents,
			canRefund: true,
			isPendingRefund: true,
			blockedReason: ""
		};
	}
	if (!wasPaid) return {
		wasPaid: false,
		paidInCaixaCents: 0,
		paidWithCreditCents: credCents,
		paidInCashCents: 0,
		refundableCents: 0,
		canRefund: false,
		isPendingRefund: false,
		blockedReason: isCash ? "Pedido em Dinheiro ainda não foi entregue/recebido. Não há valor a devolver no Caixa." : "Cliente não concluiu o pagamento deste pedido. Não há valor pago para devolver."
	};
	const refundableCents = Math.min(totalCents, paidInCaixaCents + credCents + paidInCashCents);
	const canRefund = refundableCents > 0;
	return {
		wasPaid: true,
		paidInCaixaCents,
		paidWithCreditCents: credCents,
		paidInCashCents,
		refundableCents,
		canRefund,
		isPendingRefund: canRefund && (pedido.devolucaoStatus === "AGUARDANDO_DEVOLUCAO" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO"),
		blockedReason: canRefund ? "" : "Pedido sem valor elegível para devolução."
	};
}
/**
* Retorna quanto efetivamente entrou no Caixa do App por este pedido:
* - CANCELADO: apenas Pix/Cartão externo pago (creditoUsado já foi devolvido automaticamente ao cliente).
* - Pedido confirmado não cancelado: Pix + Cartão + Saldo BTM usado (exclui apenas a parcela a pagar em Dinheiro na entrega/retirada).
* - Dinheiro puro: R$ 0,00 (valor fica com a loja ou entregador, e a taxa entra via saldoReceber/saldoDevedor).
*/
function getPedidoCaixaInflowCents(pedido) {
	if (pedido.status === "CANCELADO") return didPedidoReceiveOnlinePayment(pedido) ? getPedidoRefundEligibility(pedido).paidInCaixaCents : 0;
	if (!isPedidoConfirmedPaid(pedido)) return 0;
	const totalCents = getPedidoEffectiveTotalCents(pedido);
	const cashDueCents = getPedidoCashDueCents(pedido);
	return Math.max(0, totalCents - cashDueCents);
}
/**
* Verdadeiro somente quando a receita do pedido (valorApp) já foi realizada:
* - Online (Pix/Cartão/Saldo integral): assim que o pagamento é confirmado (exceto cancelado/devolvido/não devolvido).
* - Dinheiro (integral ou parcial): somente após a entrega/retirada ser concluída (ENTREGUE).
*/
function isPedidoRevenueRealized(pedido) {
	if (pedido.status === "CANCELADO" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO") return false;
	if (!isPedidoConfirmedPaid(pedido)) return false;
	if (getPedidoCashDueCents(pedido) > 0) return pedido.status === "ENTREGUE";
	return true;
}
/**
* Verdadeiro apenas quando existe dinheiro físico pendente de recebimento por um entregador do APP
* (nunca para Retirada na Loja, Entregador Próprio ou pedido já liquidado no saldo do entregador).
*/
function isPedidoDriverCashPending(pedido) {
	if (pedido.status === "CANCELADO" || pedido.status === "DEVOLVIDO" || pedido.status === "NAO_DEVOLVIDO") return false;
	if (pedido.tipoEntrega === "RETIRADA" || pedido.entregadorOrigem === "PROPRIO") return false;
	if (pedido.pagoEntregador) return false;
	return getPedidoCashDueCents(pedido) > 0;
}
/**
* Calcula o delta líquido (em centavos) que a loja e o entregador efetivamente receberam
* no fechamento de um pedido (considerando taxa de espera na loja e dinheiro recebido direto).
*/
function getPedidoSettledPartyDeltas(pedido) {
	const waitFeeCents = Math.min(STORE_WAIT_FEE_MAX_CENTS, Math.max(0, toCents(pedido.taxaEsperaLoja)));
	const summary = computePedidoStorePaymentSummary(pedido, waitFeeCents);
	const valorEntCents = Math.max(0, toCents(pedido.valorEntregador));
	const driverBaseCents = pedido.status === "DEVOLVIDO" ? valorEntCents : valorEntCents + (pedido.entregadorId && pedido.entregadorOrigem !== "PROPRIO" ? waitFeeCents : 0);
	const driverNetDeltaCents = summary.cashDueCents > 0 && !summary.isStoreDirectCash ? driverBaseCents - summary.cashDueCents : driverBaseCents;
	return {
		waitFeeCents,
		storeNetDeltaCents: summary.netStoreSaldoDeltaCents,
		driverNetDeltaCents,
		isStoreDirectCash: summary.isStoreDirectCash,
		cashDueCents: summary.cashDueCents
	};
}
/**
* Impacto líquido exato (em centavos) de uma DEVOLUCAO_CLIENTE no Lucro do App.
* Fórmula de conservação contábil:
*   impacto = entradaNoCaixa - saldoCreditadoLoja - saldoCreditadoEntregador + descontoLoja + descontoEntregador - valorDevolvido
* - Negativo = prejuízo líquido real absorvido pelo App (ex: taxa de retorno 75% do entregador ou devolução sem desconto).
* - Zero = devolução 100% neutra (sem prejuízo).
* - Positivo = taxa de retenção líquida mantida pelo App em reembolso parcial.
*/
function getDevolucaoNetProfitImpactCents(mov, linkedPedido) {
	const valCents = Math.max(0, toCents(mov.valor));
	const descLojaCents = Math.max(0, toCents(mov.descontoLojista));
	const descEntCents = Math.max(0, toCents(mov.descontoEntregador));
	if (!linkedPedido) return descLojaCents + descEntCents - valCents;
	const inflowCents = getPedidoCaixaInflowCents(linkedPedido);
	const settled = getPedidoSettledPartyDeltas(linkedPedido);
	const creditedStoreCents = linkedPedido.pagoLoja || descLojaCents > 0 ? settled.storeNetDeltaCents : 0;
	const creditedDriverCents = linkedPedido.pagoEntregador || descEntCents > 0 ? settled.driverNetDeltaCents : 0;
	return inflowCents - creditedStoreCents - creditedDriverCents + descLojaCents + descEntCents - valCents;
}
function getDevolucaoUnrecoveredLossCents(mov, linkedPedido) {
	const impact = getDevolucaoNetProfitImpactCents(mov, linkedPedido);
	return impact < 0 ? Math.abs(impact) : 0;
}
function getPedidoCashDueCents(pedido) {
	if (String(pedido.formaPagamento ?? "").toUpperCase() !== "DINHEIRO") return 0;
	const totalCents = getPedidoEffectiveTotalCents(pedido);
	const credCents = Math.min(totalCents, Math.max(0, toCents(pedido.creditoUsado)));
	return Math.max(0, totalCents - credCents);
}
/**
* Aplica um delta financeiro assinado (+/- centavos) no par (saldoReceber, saldoDevedor):
* - Delta negativo (ex: taxa de R$ 0,94 em retirada em dinheiro): desconta primeiro do saldoReceber;
*   apenas o eventual excedente vai para saldoDevedor.
* - Delta positivo (ex: repasse Pix/Cartão/Saldo): quita primeiro eventual saldoDevedor pendente
*   e credita o restante em saldoReceber.
* Invariante garantida: (nextReceber - nextDevedor) === (curReceber - curDevedor) + deltaCents.
*/
function applySignedDeltaToReceberDevedor(curReceberCents, curDevedorCents, deltaCents) {
	const safeReceber = Math.max(0, Math.round(curReceberCents));
	const safeDevedor = Math.max(0, Math.round(curDevedorCents));
	const delta = Math.round(deltaCents);
	if (delta >= 0) {
		const offsetDevedorCents = Math.min(safeDevedor, delta);
		const nextDevedorCents = safeDevedor - offsetDevedorCents;
		const addedToReceberCents = delta - offsetDevedorCents;
		return {
			nextReceberCents: safeReceber + addedToReceberCents,
			nextDevedorCents,
			deductedFromReceberCents: 0,
			addedToDevedorCents: 0,
			offsetDevedorCents,
			addedToReceberCents
		};
	}
	const debitCents = Math.abs(delta);
	const deductedFromReceberCents = Math.min(safeReceber, debitCents);
	const nextReceberCents = safeReceber - deductedFromReceberCents;
	const addedToDevedorCents = debitCents - deductedFromReceberCents;
	return {
		nextReceberCents,
		nextDevedorCents: safeDevedor + addedToDevedorCents,
		deductedFromReceberCents,
		addedToDevedorCents,
		offsetDevedorCents: 0,
		addedToReceberCents: 0
	};
}
function computePedidoStorePaymentSummary(pedido, waitFeeCents = 0) {
	const totalPedidoCents = getPedidoEffectiveTotalCents(pedido);
	const creditoUsadoCents = Math.min(totalPedidoCents, Math.max(0, toCents(pedido.creditoUsado)));
	const valorLojaCents = Math.max(0, toCents(pedido.valorLoja));
	const taxaLojaCents = Math.max(0, toCents(pedido.taxaLoja));
	const valorAppCents = Math.max(0, toCents(pedido.valorApp));
	const cashDueCents = getPedidoCashDueCents(pedido);
	const paidByFullCredit = totalPedidoCents > 0 && creditoUsadoCents >= totalPedidoCents;
	const hasPartialCredit = creditoUsadoCents > 0 && !paidByFullCredit;
	const isStoreDirectCash = cashDueCents > 0 && (pedido.tipoEntrega === "RETIRADA" || pedido.entregadorOrigem === "PROPRIO" || !pedido.entregadorId);
	const isPaidOnlineOrCredit = cashDueCents === 0;
	const safeWaitFeeCents = Math.max(0, Math.round(waitFeeCents));
	const netStoreSaldoDeltaCents = isStoreDirectCash ? valorLojaCents - cashDueCents - safeWaitFeeCents : valorLojaCents - safeWaitFeeCents;
	const feeDeductedFromSaldoCents = netStoreSaldoDeltaCents < 0 ? Math.abs(netStoreSaldoDeltaCents) : 0;
	const creditToSaldoCents = netStoreSaldoDeltaCents > 0 ? netStoreSaldoDeltaCents : 0;
	const rawForma = String(pedido.formaPagamento ?? "PIX").toUpperCase();
	const baseLabel = paidByFullCredit ? "Saldo BTM" : rawForma === "DINHEIRO" ? "Dinheiro" : rawForma === "CARTAO" ? pedido.parcelasCartao && pedido.parcelasCartao > 1 ? `Cartão (${pedido.parcelasCartao}x)` : "Cartão" : "Pix";
	return {
		totalPedidoCents,
		creditoUsadoCents,
		valorLojaCents,
		taxaLojaCents,
		valorAppCents,
		cashDueCents,
		isStoreDirectCash,
		isPaidOnlineOrCredit,
		paidByFullCredit,
		hasPartialCredit,
		netStoreSaldoDeltaCents,
		feeDeductedFromSaldoCents,
		creditToSaldoCents,
		paymentMethodLabel: hasPartialCredit ? `Saldo BTM + ${baseLabel}` : baseLabel
	};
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
				dinheiro: true,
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
/**
* Motor único e determinístico do Caixa do ADM (Prova dos 9 — Zero Prejuízo).
* Garante a identidade contábil exata em centavos:
*   (Saldo em Caixa - A Pagar Lojas - A Pagar Entregadores - Reservado em Andamento - Devoluções Pendentes)
*   + Saldo Devedor (Lojas + Entregadores)
*   === Lucro Líquido Total do App - Repasses a Sócios
*/
function computeCaixaFinancialSnapshot(params) {
	const { pedidos, lojas, entregadores, movimentacoes } = params;
	const resetAtMs = Math.max(0, Number(params.resetAtMs ?? 0) || 0);
	const hasResetCutoff = resetAtMs > 0;
	const now = new Date(params.nowMs ?? Date.now());
	const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
	const weekStart = todayStart - 5184e5;
	const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
	const pedidoById = /* @__PURE__ */ new Map();
	for (const p of pedidos) pedidoById.set(p.id, p);
	const effectiveMovs = hasResetCutoff ? movimentacoes.filter((m) => {
		const ms = Date.parse(m.dataHora || "");
		return Number.isFinite(ms) && ms >= resetAtMs;
	}) : movimentacoes;
	const effectivePedidos = hasResetCutoff ? pedidos.filter((p) => {
		const ms = Date.parse(p.updatedAt || p.createdAt || "");
		return Number.isFinite(ms) && ms >= resetAtMs;
	}) : pedidos;
	const refundedPedidoIds = /* @__PURE__ */ new Set();
	for (const m of effectiveMovs) if (m.tipo === "DEVOLUCAO_CLIENTE" && m.pedidoId) refundedPedidoIds.add(Number(m.pedidoId));
	let entradasCents = 0;
	let saidasCents = 0;
	let devolucoesCents = 0;
	let aReceberEntregadorCents = 0;
	let ajusteLucroManualCents = 0;
	let ajusteLucroHojeCents = 0;
	let ajusteLucroSemanaCents = 0;
	let ajusteLucroMesCents = 0;
	let impactoLiquidoDevolucoesCents = 0;
	let perdaNaoRecuperadaDevolucoesCents = 0;
	let totalPagoSociosCents = 0;
	const recordedOrderIds = /* @__PURE__ */ new Set();
	const recordedTipOrderIds = /* @__PURE__ */ new Set();
	const recordedDriverCashIds = /* @__PURE__ */ new Set();
	for (const m of effectiveMovs) {
		const valCents = Math.max(0, toCents(m.valor));
		const ms = Date.parse(m.dataHora || "");
		if (m.tipo === "ENTRADA_PEDIDO") {
			const linkedP = m.pedidoId ? pedidoById.get(Number(m.pedidoId)) : void 0;
			if (linkedP) {
				if (recordedOrderIds.has(linkedP.id)) continue;
				recordedOrderIds.add(linkedP.id);
				entradasCents += getPedidoCaixaInflowCents(linkedP);
			} else entradasCents += valCents;
			continue;
		}
		if (m.tipo === "ENTRADA_GORJETA") {
			if (m.pedidoId) {
				const pid = Number(m.pedidoId);
				if (recordedTipOrderIds.has(pid)) continue;
				recordedTipOrderIds.add(pid);
			}
			entradasCents += valCents;
			continue;
		}
		if (m.tipo === "A_RECEBER_ENTREGADOR") {
			const linkedP = m.pedidoId ? pedidoById.get(Number(m.pedidoId)) : void 0;
			if (linkedP) {
				if (recordedDriverCashIds.has(linkedP.id)) continue;
				recordedDriverCashIds.add(linkedP.id);
				if (isPedidoDriverCashPending(linkedP)) aReceberEntregadorCents += getPedidoCashDueCents(linkedP);
				if (!recordedOrderIds.has(linkedP.id)) {
					const inflow = getPedidoCaixaInflowCents(linkedP);
					if (inflow > 0) {
						recordedOrderIds.add(linkedP.id);
						entradasCents += inflow;
					}
				}
			}
			continue;
		}
		if (m.tipo === "DEVOLUCAO_CLIENTE") {
			devolucoesCents += valCents;
			const impact = getDevolucaoNetProfitImpactCents(m, m.pedidoId ? pedidoById.get(Number(m.pedidoId)) : void 0);
			impactoLiquidoDevolucoesCents += impact;
			if (impact < 0) perdaNaoRecuperadaDevolucoesCents += Math.abs(impact);
			if (Number.isFinite(ms)) {
				if (ms >= todayStart) ajusteLucroHojeCents += impact;
				if (ms >= weekStart) ajusteLucroSemanaCents += impact;
				if (ms >= monthStart) ajusteLucroMesCents += impact;
			}
			continue;
		}
		const profitDelta = getCaixaProfitAdjustmentCents(m);
		if (profitDelta !== 0) {
			ajusteLucroManualCents += profitDelta;
			if (Number.isFinite(ms)) {
				if (ms >= todayStart) ajusteLucroHojeCents += profitDelta;
				if (ms >= weekStart) ajusteLucroSemanaCents += profitDelta;
				if (ms >= monthStart) ajusteLucroMesCents += profitDelta;
			}
			if (isCaixaSaldoCompromissoTipo(m.tipo)) continue;
		}
		if (m.tipo === "PAGAMENTO_SOCIO") totalPagoSociosCents += valCents;
		if (m.direcao === "ENTRADA") entradasCents += valCents;
		else if (m.direcao === "SAIDA") saidasCents += valCents;
	}
	for (const p of effectivePedidos) {
		if (!recordedOrderIds.has(p.id)) {
			const inflow = getPedidoCaixaInflowCents(p);
			if (inflow > 0) {
				recordedOrderIds.add(p.id);
				entradasCents += inflow;
			}
		}
		if (!recordedDriverCashIds.has(p.id) && isPedidoDriverCashPending(p)) {
			recordedDriverCashIds.add(p.id);
			aReceberEntregadorCents += getPedidoCashDueCents(p);
		}
		if (p.gorjetaPaga && toCents(p.gorjetaEntregador) > 0 && !recordedTipOrderIds.has(p.id) && p.status !== "CANCELADO") {
			recordedTipOrderIds.add(p.id);
			entradasCents += Math.max(0, toCents(p.gorjetaEntregador));
		}
	}
	let totalTaxaAppCents = 0;
	let lucroBrutoHojeCents = 0;
	let lucroBrutoSemanaCents = 0;
	let lucroBrutoMesCents = 0;
	let reservadoPedidosEmAndamentoCents = 0;
	let reservadoDevolucoesPendentesCents = 0;
	let custoRetornoSemEntradaCents = 0;
	for (const p of effectivePedidos) {
		if (refundedPedidoIds.has(p.id)) continue;
		const inflowCents = getPedidoCaixaInflowCents(p);
		const settled = getPedidoSettledPartyDeltas(p);
		const creditedStoreCents = p.pagoLoja ? settled.storeNetDeltaCents : 0;
		const creditedDriverCents = p.pagoEntregador ? settled.driverNetDeltaCents : 0;
		if (isPedidoRevenueRealized(p)) {
			const appFeeCents = Math.max(0, toCents(p.valorApp));
			totalTaxaAppCents += appFeeCents;
			const ms = Date.parse(p.createdAt || "");
			if (Number.isFinite(ms)) {
				if (ms >= todayStart) lucroBrutoHojeCents += appFeeCents;
				if (ms >= weekStart) lucroBrutoSemanaCents += appFeeCents;
				if (ms >= monthStart) lucroBrutoMesCents += appFeeCents;
			}
			const pendingStoreCents = p.pagoLoja ? 0 : settled.storeNetDeltaCents;
			const pendingDriverCents = p.pagoEntregador || settled.driverNetDeltaCents === 0 ? 0 : settled.driverNetDeltaCents;
			reservadoPedidosEmAndamentoCents += pendingStoreCents + pendingDriverCents;
		} else if (p.status === "CANCELADO" || p.status === "DEVOLVIDO" || p.status === "NAO_DEVOLVIDO") {
			const pendingRefundNetCents = inflowCents - creditedStoreCents - creditedDriverCents;
			if (pendingRefundNetCents > 0) reservadoDevolucoesPendentesCents += pendingRefundNetCents;
			else if (pendingRefundNetCents < 0) custoRetornoSemEntradaCents += Math.abs(pendingRefundNetCents);
		} else {
			const pendingCashOrderNetCents = inflowCents - creditedStoreCents - creditedDriverCents;
			if (pendingCashOrderNetCents > 0) reservadoPedidosEmAndamentoCents += pendingCashOrderNetCents;
		}
	}
	const saldoEmCaixaCents = entradasCents - saidasCents - devolucoesCents;
	const totalPagarLojistasCents = lojas.reduce((acc, l) => acc + Math.max(0, toCents(l.saldoReceber)), 0);
	const totalPagarEntregadoresCents = entregadores.reduce((acc, e) => acc + Math.max(0, toCents(e.saldoReceber)), 0);
	const totalSaldoDevedorLojasCents = lojas.reduce((acc, l) => acc + Math.max(0, toCents(l.saldoDevedor)), 0);
	const totalSaldoDevedorEntregadoresCents = entregadores.reduce((acc, e) => acc + Math.max(0, toCents(e.saldoDevedor)), 0);
	const totalSaldoDevedorCents = totalSaldoDevedorLojasCents + totalSaldoDevedorEntregadoresCents;
	const lucroLiquidoTotalCents = totalTaxaAppCents + ajusteLucroManualCents + impactoLiquidoDevolucoesCents - custoRetornoSemEntradaCents;
	const lucroHojeCents = lucroBrutoHojeCents + ajusteLucroHojeCents;
	const lucroSemanaCents = lucroBrutoSemanaCents + ajusteLucroSemanaCents;
	const lucroMesCents = lucroBrutoMesCents + ajusteLucroMesCents;
	const saldoLiquidoLivreCaixaCents = saldoEmCaixaCents - totalPagarLojistasCents - totalPagarEntregadoresCents - reservadoPedidosEmAndamentoCents - reservadoDevolucoesPendentesCents;
	const patrimonioLiquidoEsperadoCents = lucroLiquidoTotalCents - totalPagoSociosCents;
	const reconciliacaoDiferencaCents = saldoLiquidoLivreCaixaCents + totalSaldoDevedorCents - patrimonioLiquidoEsperadoCents;
	return {
		entradasCents,
		saidasCents,
		devolucoesCents,
		saldoEmCaixaCents,
		aReceberEntregadorCents,
		totalTaxaAppCents,
		ajusteLucroManualCents,
		impactoLiquidoDevolucoesCents,
		perdaNaoRecuperadaDevolucoesCents,
		custoRetornoSemEntradaCents,
		lucroLiquidoTotalCents,
		lucroBrutoHojeCents,
		lucroBrutoSemanaCents,
		lucroBrutoMesCents,
		lucroHojeCents,
		lucroSemanaCents,
		lucroMesCents,
		totalPagarLojistasCents,
		totalPagarEntregadoresCents,
		totalSaldoDevedorLojasCents,
		totalSaldoDevedorEntregadoresCents,
		totalSaldoDevedorCents,
		reservadoPedidosEmAndamentoCents,
		reservadoDevolucoesPendentesCents,
		totalPagoSociosCents,
		saldoLiquidoLivreCaixaCents,
		patrimonioLiquidoEsperadoCents,
		reconciliacaoDiferencaCents,
		refundedPedidoIds
	};
}
export { areSameCity as $, isValidNonZeroCoords as $n, haversineKm as $t, DRIVER_SIGNUP_VEHICLE_OPTIONS as A, parseCaixaMovimentacoes as An, getCaixaProfitAdjustmentCents as At, LOJA_ORDER_RING_TIMEOUT_MS as B, setMoneyValuesHidden as Bn, getLojaFreteProprio as Bt, DEFAULT_LOJA_HORARIOS_SEMANA as C, normalizeDriverVehicleType as Cn, formatOrderStatusLabel as Ct, DRIVER_GPS_CUSTOMER_BLOCKED_MSG as D, orderBatchDeliveriesByProximity as Dn, generatePixBrCode as Dt, DRIVER_CALL_TIMEOUT_MS as E, normalizeVehicleCoverageKm as En, fromCents as Et, LOJA_DELIVERY_SWITCH_COOLDOWN_MS as F, parseDriverVehicleChangeRequests as Fn, getDriverVehicleDisplayLabel as Ft, SOCIO_PERMISSION_TABS as G, validateMercadoPagoTokenInput as Gn, getPedidoEffectiveTotalCents as Gt, LOJA_PAUSA_MOTIVO_NAO_ATENDEU as H, toCents as Hn, getPedidoAdmFinalizacaoInfo as Ht, LOJA_DIAS_SEMANA_LIST as I, parseGfoodPlatformRules as In, getEffectiveDriverMaxKm as It, TERMS_CONFIG_KEY_CLIENTE as J, formatGpsElapsed as Jn, getPlatformPixConfig as Jt, STORE_CATEGORY_PRESETS as K, validateStrongPassword as Kn, getPedidoRefundEligibility as Kt, LOJA_FORA_HORARIO_CONFIRM_MSG as L, parseGiftCardsBtm as Ln, getEffectiveLojaCoverageKm as Lt, DRIVER_VEHICLE_REQUESTS_CONFIG_KEY as M, parseCaixaResetAtMs as Mn, getDevolucaoNetProfitImpactCents as Mt, GIFT_CARDS_CONFIG_KEY as N, parseDeliveryPricingRules as Nn, getDevolucaoUnrecoveredLossCents as Nt, DRIVER_GPS_STORE_BLOCKED_MSG as O, parseAtendimentoSaldoMovs as On, generateRandomBtmPixKey as Ot, LEGACY_ATENDIMENTOS_TABS as P, parseDispatchTimeoutRules as Pn, getDriverActiveBatchOrders as Pt, applySignedDeltaToReceberDevedor as Q, isLegacyStorePlaceholderCoords as Qn, hasConfiguredLojaSchedule as Qt, LOJA_INACTIVITY_TIMEOUT_MS as R, resolveTermsClauses as Rn, getEffectiveLojaDispatchRadiusKm as Rt, CARD_INSTALLMENT_RATES as S, maskCpfOrCnpj as Sn, formatLojaCountdownMMSS as St, DELIVERY_MENU_CATEGORY_PRESETS as T, normalizeStoreSignupCategory as Tn, formatWeightKg as Tt, LOJA_WAIT_OVER_15_MIN_WARNING as U, validateAdultBirthDate as Un, getPedidoCaixaInflowCents as Ut, LOJA_PAUSA_MOTIVO_FORA_HORARIO as V, stripDocumentDigits as Vn, getMaxCardInstallmentsForAmount as Vt, ORDER_MP_PAYMENTS_CONFIG_KEY as W, validateMercadoPagoPublicKeyInput as Wn, getPedidoCashDueCents as Wt, TERMS_CONFIG_KEY_LOJA as X, hasRealDriverGpsCoords as Xn, getTodayLojaScheduleLabel as Xt, TERMS_CONFIG_KEY_ENTREGADOR as Y, getEffectiveDriverStatus as Yn, getProximityDispatchQueue as Yt, WALLET_TOPUPS_CONFIG_KEY as Z, isDriverHeartbeatFresh as Zn, getVehicleMaxKm as Zt, BTMFOOD_TERMO_LOJA as _, isValidCpf as _n, formatCaixaMovimentacaoTipoLabel as _t, ATENDIMENTO_SALDO_MOVS_CONFIG_KEY as a, isMercadoPagoProdToken as an, calculateOrderPricing as at, CAIXA_PIN_CONFIG_KEY as b, isWithinLojaSchedule as bn, formatDateTime as bt, BTMFOOD_ICON_ADM_URL as c, isOwnerBypassEmail as cn, canDriverAcceptBatchOrder as ct, BTMFOOD_ICON_LOJA_URL as d, isPedidoLockedByAppDriver as dn, computeCardInstallmentDetails as dt, isAguaEGasCategory as en, parseTimestampToMs as er, auditOrderFinancialSplit as et, BTMFOOD_LOGO_URL as f, isPedidoRevenueRealized as fn, computePedidoStorePaymentSummary as ft, BTMFOOD_TERMO_ENTREGADOR as g, isSupermercadoCategory as gn, formatCaixaFormaFromPedido as gt, BTMFOOD_TERMO_CLIENTE as h, isSecondaryBatchPedido as hn, formatBRL as ht, ALEGRE_ES_CENTER as i, isFarmaciaCategory as in, calculateCustomerStoreFreight as it, DRIVER_VEHICLE_OPTIONS as j, parseCaixaResetAtIso as jn, getDeliveryAutoConfirmRemainingMs as jt, DRIVER_RETRY_ALONE_MS as k, parseCaixaAjusteFinanceiro as kn, getAvailableDriversForStore as kt, BTMFOOD_ICON_CLIENTE_URL as l, isPedidoConfirmedPaid as ln, clampLojaInactivityMinutes as lt, BTMFOOD_PROMO_PIZZA_URL as m, isSameDay as mn, evaluateOrderWeightRules as mt, ADULT_AGE_ERROR as n, isDeliveryCategory as nn, calculateAgeFromBirthDate as nt, AVISO_RESPONSABILIDADE_CLIMA as o, isMercadoPagoTestToken as on, calculateStoreWaitFee as ot, BTMFOOD_PROMO_COMBO_URL as p, isSafeExternalUrl as pn, didPedidoReceiveOnlinePayment as pt, STORE_WAIT_FEE_MAX_CENTS as q, DRIVER_ONLINE_HEARTBEAT_TTL_MS as qn, getPedidoSettledPartyDeltas as qt, AGUA_E_GAS_COMMISSION_PCT as r, isEmailLikePixKey as rn, calculateBatchAdditionalOrderPayout as rt, BLOCKED_DELIVERED_CANCEL_LOG as s, isOrderRatedByCustomer as sn, canClienteCancelPedido as st, ADM_SIDEBAR_TABS as t, isDeliveryAutoConfirmedByApp as tn, buildLojaInactivityPauseReason as tt, BTMFOOD_ICON_ENTREGADOR_URL as u, isPedidoDriverCashPending as un, computeCaixaFinancialSnapshot as ut, CAIXA_AJUSTE_FINANCEIRO_CONFIG_KEY as v, isValidCpfOrCnpj as vn, formatCentsBRL as vt, DEFAULT_TRANSITO_MENSAGENS as w, normalizeOptionalCoverageKm as wn, formatTermsClausesForEditor as wt, CAIXA_RESET_AT_CONFIG_KEY as x, maskCpf as xn, formatDeliverySwitchUnlockLabel as xt, CAIXA_MOVIMENTACOES_CONFIG_KEY as y, isValidEmail as yn, formatClimaDeclaracaoLabel as yt, LOJA_LOCKED_BY_DRIVER_ERROR as z, sanitizeLojaHorariosSemana as zn, getLojaDeliverySwitchCooldown as zt };
