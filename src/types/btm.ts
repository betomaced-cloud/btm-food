import {
  isDriverHeartbeatFresh,
  isValidNonZeroCoords,
} from '../lib/geo-validation.ts';

export type AppMode = 'ADM' | 'LOJA' | 'CLIENTE' | 'ENTREGADOR';

export const BTMFOOD_LOGO_URL = '/assets/aistudio/btm_c_transparent.png?v=20261209';
export const BTMFOOD_ICON_CLIENTE_URL = '/assets/aistudio/btm_c_transparent.png?v=20261209';
export const BTMFOOD_ICON_LOJA_URL = '/assets/aistudio/btm_L_c3ae68a6.png?v=20261206c';
export const BTMFOOD_ICON_ENTREGADOR_URL = '/assets/aistudio/Btm_entregas_d62a1e12.png?v=20261206b';
export const BTMFOOD_ICON_ADM_URL = '/assets/aistudio/ADM_a5ef7976.png?v=20261206b';
export const BTMFOOD_BETO_AVATAR_URL = '/assets/images/beto_admin_avatar_1795821056628.jpg';
export const BTMFOOD_PROMO_COMBO_URL = '/assets/images/btmfood_promo_combo_1795731802683.jpg';
export const BTMFOOD_PROMO_PIZZA_URL = '/assets/images/btmfood_promo_pizza_1795731803698.jpg';

export const ADM_SIDEBAR_TABS = [
  'Meu Painel',
  'Atendimentos',
  'Cadastros',
  'Caixa',
  'Financeiro',
  'Cupom e Avisos',
  'Cupom Especial',
  'Carrossel Publicidade',
  'Cartões Presente BTM',
  'Sócios',
  'Colaboradores',
  'Registros',
  'Map',
  'Ajustes',
] as const;

export const SOCIO_PERMISSION_TABS = [
  'Meu Painel',
  'Atendimentos',
  'Cupom e Avisos',
  'Cupom Especial',
  'Map',
] as const;

export const LEGACY_ATENDIMENTOS_TABS = [
  'Loja',
  'Entregador',
  'Cliente',
  'Pedidos',
] as const;

export type AdmSidebarTab = (typeof ADM_SIDEBAR_TABS)[number];

export const MARKETING_PROMOCOES_TABS = [
  'Cupom e Avisos',
  'Cupom Especial',
  'Carrossel Publicidade',
  'Cartões Presente BTM',
] as const;

export type MarketingPromocoesTab = (typeof MARKETING_PROMOCOES_TABS)[number];

export const OWNER_BYPASS_EMAIL = 'beto.maced@gmail.com';

export function isOwnerBypassEmail(email: string | null | undefined): boolean {
  return String(email ?? '').trim().toLowerCase() === OWNER_BYPASS_EMAIL;
}

export const ALEGRE_ES_CENTER = {
  lat: -20.7631,
  lng: -41.5331,
} as const;

export const MAX_DISPATCH_RADIUS_KM = 12;
export const MAX_DELIVERY_DISTANCE_KM = 15;
export const MAX_BTM_SUPERMARKET_WEIGHT_KG = 7;

export const STORE_CATEGORY_PRESETS = [
  'Delivery',
  'Supermercado',
  'Farmácia',
  'Água e Gás',
] as const;

export type StoreCategoryPreset = (typeof STORE_CATEGORY_PRESETS)[number];

export const DELIVERY_MENU_CATEGORY_PRESETS = [
  'Restaurante',
  'Pizzas',
  'Hambúrgueres',
  'Lanchonete',
  'Açaí & Sobremesas',
  'Japonesa',
  'Marmitex',
  'Bebidas',
  'Salgados & Padaria',
  'Outro',
] as const;

export const AGUA_E_GAS_COMMISSION_PCT = 4.9;
export const DELIVERY_OWN_DRIVER_COMMISSION_PCT = 4.9;
export const AGUA_E_GAS_DELIVERY_FEE_CONFIG_KEY = 'loja_agua_gas_entrega_cfg';

export type LojaTaxaEntregaModo = 'FIXO' | 'PERCENTUAL';

export interface LojaAguaGasEntregaConfig {
  modo: LojaTaxaEntregaModo;
  valor: number;
}

export function getBrazilDateKey(date: Date = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(date);
    const y = parts.find((p) => p.type === 'year')?.value ?? '2026';
    const m = parts.find((p) => p.type === 'month')?.value ?? '01';
    const d = parts.find((p) => p.type === 'day')?.value ?? '01';
    return `${y}-${m}-${d}`;
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export function getNextBrazilDayInfo(fromDayKey: string): {
  nextDayKey: string;
  nextDayPtBr: string;
  nextSwitchIso: string;
  nextSwitchLabel: string;
} {
  const [yStr, mStr, dStr] = fromDayKey.split('-');
  const y = Number(yStr) || 2026;
  const m = Number(mStr) || 1;
  const d = Number(dStr) || 1;
  const nextUtc = new Date(Date.UTC(y, m - 1, d + 1, 3, 0, 0));
  const ny = nextUtc.getUTCFullYear();
  const nm = String(nextUtc.getUTCMonth() + 1).padStart(2, '0');
  const nd = String(nextUtc.getUTCDate()).padStart(2, '0');
  const nextDayKey = `${ny}-${nm}-${nd}`;
  const nextDayPtBr = `${nd}/${nm}/${ny}`;
  return {
    nextDayKey,
    nextDayPtBr,
    nextSwitchIso: nextUtc.toISOString(),
    nextSwitchLabel: `amanhã (${nextDayPtBr}) a partir das 00:00`,
  };
}

export type DriverVehicleType = 'BICICLETA' | 'MOTO';

export const DRIVER_VEHICLE_OPTIONS: Array<{
  id: DriverVehicleType;
  label: string;
  defaultMaxKm: number;
}> = [
  { id: 'BICICLETA', label: 'Bicicleta', defaultMaxKm: 2 },
  { id: 'MOTO', label: 'Moto', defaultMaxKm: 7 },
];

export const DRIVER_VEHICLE_REQUESTS_CONFIG_KEY =
  'entregador_troca_veiculo_pedidos';

export interface DriverVehicleChangeRequest {
  id: string;
  entregadorId: number;
  entregadorNome: string;
  cidade?: string;
  veiculoAtualTipo: DriverVehicleType;
  veiculoAtualLabel: string;
  veiculoSolicitadoTipo: DriverVehicleType;
  veiculoSolicitadoLabel: string;
  motivo: string;
  status: 'PENDENTE' | 'APROVADO' | 'NEGADO';
  solicitadoEm: string;
  decididoEm?: string;
  decididoPor?: string;
  observacaoAdmin?: string;
}

export interface VehicleCoverageLimits {
  veiculoKmBicicleta: number;
  veiculoKmMoto: number;
}

export function normalizeVehicleCoverageKm(raw: unknown): number | null {
  if (raw === null || raw === undefined || raw === '') return null;
  const parsed = Number(String(raw).replace(',', '.').trim());
  if (!Number.isFinite(parsed) || parsed < 0.5 || parsed > 100) return null;
  return Math.round(parsed * 10) / 10;
}

export function normalizeDriverVehicleType(
  raw: string | null | undefined
): DriverVehicleType {
  const norm = String(raw ?? 'MOTO').trim().toUpperCase();
  if (
    norm === 'BICICLETA' ||
    norm.includes('BICICLETA') ||
    norm.includes('BIKE')
  ) {
    return 'BICICLETA';
  }
  return 'MOTO';
}

export function getDriverVehicleDisplayLabel(
  tipoVeiculo?: string | null,
  veiculo?: string | null
): string {
  const normType = normalizeDriverVehicleType(tipoVeiculo || veiculo);
  const found = DRIVER_VEHICLE_OPTIONS.find((opt) => opt.id === normType);
  if (found) return found.label;
  const trimmed = String(veiculo ?? '').trim();
  return trimmed || 'Moto';
}

export function parseDriverVehicleChangeRequests(
  configuracoes: Array<{ chave: string; valor: string }> | undefined
): DriverVehicleChangeRequest[] {
  const raw = configuracoes?.find(
    (c) => c.chave === DRIVER_VEHICLE_REQUESTS_CONFIG_KEY
  )?.valor;
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is DriverVehicleChangeRequest =>
          Boolean(item) &&
          typeof item.id === 'string' &&
          typeof item.entregadorId === 'number' &&
          typeof item.veiculoSolicitadoTipo === 'string'
      )
      .sort(
        (a, b) =>
          new Date(b.solicitadoEm || 0).getTime() -
          new Date(a.solicitadoEm || 0).getTime()
      );
  } catch {
    return [];
  }
}

export const BTMFOOD_TERMO_CLIENTE: string[] = [
  'Tenho mais de 18 anos ou estou usando com permissão de um responsável.',
  'Meus dados (nome, telefone, endereço e localização) são verdadeiros e serão usados só para fazer a entrega do meu pedido, conforme a Lei LGPD.',
  'Entendo que o BTMFood só faz a conexão entre mim, a loja e o entregador. A qualidade, preparo e preço da comida são responsabilidade da loja.',
  'Vou pagar o valor total do pedido + taxa de entrega, conforme mostrado antes de confirmar.',
  'Vou ficar atento ao celular e atender o entregador. Sei que ele vai esperar 15 minutos. Se eu não atender, o pedido pode ser devolvido e eu perco o valor pago.',
  'Não vou xingar, ameaçar ou ofender o entregador e a loja. Se eu fizer isso, minha conta pode ser bloqueada.',
  'Se eu cancelar depois que a loja já começou a preparar, entendo que posso não ter reembolso total.',
  'Sei que posso pedir para ver, corrigir ou apagar meus dados a qualquer momento, falando com o suporte do BTMFood.',
];

export const BTMFOOD_TERMO_LOJA: string[] = [
  'Sou maior de 18 anos e sou responsável pela minha loja.',
  'Sou responsável pela qualidade, preparo, higiene, embalagem, preço e descrição dos meus produtos. O BTMFood não prepara comida.',
  'Entendo que NÃO sou funcionário do BTMFood. Sou parceiro independente. Não tenho salário, horário fixo ou vínculo de emprego com o BTMFood.',
  'Vou manter meu cardápio, preços e horário de funcionamento atualizados no BTMFood.',
  'Concordo em pagar a taxa do BTMFood por pedido, conforme combinado. Sei que a taxa é descontada do meu repasse.',
  'Vou aceitar e preparar os pedidos dentro do tempo que eu prometi no app. Se eu demorar muito ou cancelar muito, posso ser suspenso.',
  'Concordo que o BTMFood use nome, logo, fotos e cardápio da minha loja só para divulgar no app.',
  'Sou responsável pelos meus funcionários, preparo dos pedidos e impostos da minha loja.',
  'Vou tratar cliente e entregador com respeito. Se houver reclamação grave, fraude ou comida estragada, minha conta pode ser suspensa.',
  'Entendo que meus dados serão usados só para fazer o app funcionar, conforme a Lei LGPD.',
];

export const BTMFOOD_TERMO_ENTREGADOR: string[] = [
  'Tenho mais de 18 anos, documentação válida e capacidade legal para realizar entregas pelo BTMFood.',
  'Meus dados (nome, CPF, endereço, cidade, telefone e tipo de veículo) e minha selfie são verdadeiros e conferidos conforme a LGPD.',
  'Entendo que atuo de forma independente usando o BTMFood para receber corridas na região compatível com meu veículo.',
  'Comprometo-me a usar GPS real e não utilizar apps de localização falsa (Fake GPS), Modo Desenvolvedor ativo ou ferramentas de fraude.',
  'Estou ciente do prazo para aceitar corridas e do limite de tempo para coleta na loja após aceitar o pedido.',
  'Ao chegar na loja (dentro de 50 metros), confirmarei a coleta e seguirei a rota até o endereço do cliente com segurança.',
  'Só finalizarei a entrega após conferir com o cliente o código de 4 dígitos exibido no app do cliente.',
  'Se o cliente não atender, aguardarei os 15 minutos obrigatórios e, se não localizar, devolverei o pedido à loja mediante código de devolução (recebendo R$ 0,60/km ou valor vigente).',
  'Caso o veículo quebre ou fure o pneu, solicitarei ao Suporte do BTMFood a transferência do pedido antes de repassar a encomenda.',
  'Sei que recusar corridas em sequência reduz meu nível (1 → 2 → 3) e aplica pausas automáticas progressivas na plataforma.',
  'Tratarei clientes, lojistas e equipe do BTMFood com respeito, sem agressões verbais ou ameaças.',
  'Sei que posso solicitar revisão, correção ou exclusão dos meus dados falando com o suporte do BTMFood.',
];

export const TERMS_CONFIG_KEY_CLIENTE = 'termo_digital_cliente';
export const TERMS_CONFIG_KEY_LOJA = 'termo_escrito_loja';
export const TERMS_CONFIG_KEY_ENTREGADOR = 'termo_escrito_entregador';

export function resolveTermsClauses(
  customText: string | null | undefined,
  fallback: string[]
): string[] {
  const cleaned = String(customText ?? '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  return cleaned.length > 0 ? cleaned : fallback;
}

export function formatTermsClausesForEditor(
  customText: string | null | undefined,
  fallback: string[]
): string {
  const raw = String(customText ?? '').trim();
  if (raw) return raw;
  return fallback.join('\n');
}

export type WeightEvaluationMode =
  | 'SEM_LIMITE'
  | 'BTM_7KG'
  | 'PROPRIO_COM_LIMITE'
  | 'PROPRIO_SEM_LIMITE';

export interface MenuCustomizationOption {
  id: string;
  nome: string;
  precoAdicional: number;
  pesoKg?: number;
}

export interface MenuItem {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  categoriaCardapio?: string;
  pesoKg?: number;
  imagemUrl?: string;
  modoMontagem?: 'MONTADO' | 'CLIENTE_MONTA';
  opcoesMontagem?: MenuCustomizationOption[];
  pausado?: boolean;
}

export interface OrderItem {
  nome: string;
  qtd: number;
  preco: number;
  pesoKg?: number;
  montagemEscolha?: string;
}

export type ClimaDeclaracaoTipo = '' | 'TEMPO_BOM' | 'MAU_TEMPO';

export interface PedidoClimaEvento {
  id: string;
  papel: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'SISTEMA';
  autorNome: string;
  declaracao: string;
  descricao: string;
  registradoEm: string;
}

export interface PedidoClimaIncidente {
  reportadoPor: string;
  mensagem: string;
  reportadoEm: string;
  responsavel: 'ENTREGADOR' | 'CLIENTE' | 'LOJA' | 'CLIMA';
  resumoResponsabilidade: string;
  clienteTravadoEstradaChao?: boolean;
}

export interface PedidoClimaRegistro {
  clienteTipoEndereco: 'ESTRADA_DE_CHAO' | 'ZONA_URBANA';
  clienteNome: string;
  clienteDeclaradoEm: string;
  lojaClima: ClimaDeclaracaoTipo;
  lojaNome: string;
  lojaDeclaradoEm: string | null;
  entregadorClima: ClimaDeclaracaoTipo;
  entregadorNome: string | null;
  entregadorDeclaradoEm: string | null;
  openMeteoChuvaForte: boolean;
  openMeteoResumo: string;
  openMeteoConsultadoEm: string;
  incidenteBarro?: PedidoClimaIncidente | null;
  eventos: PedidoClimaEvento[];
}

export const AVISO_RESPONSABILIDADE_CLIMA =
  'ATENÇÃO: Marque a verdade. O sistema cruza sua informação com os outros entregadores, a loja e a previsão do tempo. Mentir para se beneficiar gera responsabilidade.';

export function formatClimaDeclaracaoLabel(
  clima: ClimaDeclaracaoTipo | string | null | undefined
): string {
  if (clima === 'TEMPO_BOM') return 'Tempo bom';
  if (clima === 'MAU_TEMPO') return 'Mau tempo (chuva / barro / estrada ruim)';
  return 'Não declarado';
}

export function normalizeCityForMatch(raw: string | null | undefined): string {
  return String(raw ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s*[-/,]\s*[a-z]{2}\s*$/i, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function areSameCity(
  cityA: string | null | undefined,
  cityB: string | null | undefined
): boolean {
  const a = normalizeCityForMatch(cityA);
  const b = normalizeCityForMatch(cityB);
  if (!a || !b) return false;
  return a === b;
}

export interface Loja {
  id: number;
  id_dono?: string;
  nome: string;
  proprietarioNome?: string;
  categoria: string;
  categoriaOutro?: string;
  aprovadoAdm?: boolean;
  imagemUrl: string;
  endereco: string;
  cidade?: string;
  estado?: string;
  telefone?: string;
  lat: number;
  lng: number;
  tempoEntrega: string;
  taxaEntrega: string;
  taxaEntregaModo?: LojaTaxaEntregaModo;
  taxaEntregaValor?: number;
  valor_inicial?: number;
  valor_por_km?: number;
  freteGratisAcima?: number | null;
  somenteRetirada?: boolean;
  comissaoPct: string;
  saldoReceber: string;
  saldoDevedor?: string;
  totalPago: string;
  ativa: boolean;
  bloqueadaAdm?: boolean;
  onlineHeartbeatMs?: number | null;
  inatividadeMinutos?: number | null;
  inatividadeAteMs?: number | null;
  bellTestAt?: number | null;
  horariosSemana?: LojaHorariosSemana | null;
  abertaForaDoHorario?: boolean;
  pausaMotivo?: string | null;
  pausadaEm?: string | null;
  abertaEm?: string | null;
  climaDeclarado?: ClimaDeclaracaoTipo;
  climaDeclaradoEm?: string | null;
  usaEntregadorProprio?: boolean;
  limitePesoKg?: number | null;
  planoMensalista?: boolean;
  documento: string;
  email: string;
  emailVerificado: boolean;
  chavePix: string;
  cardapio: MenuItem[];
  hasLojaPin?: boolean;
  lojaPinUpdatedAt?: string | null;
  /** Raio máximo específico (km) para entregadores receberem/entregarem pedidos desta loja. Null/undefined usa padrão global ADM. */
  raioEntregadorKm?: number | null;
  /** Raio máximo específico (km) de cobertura/radar de entrega desta loja. Null/undefined usa padrão global ADM. */
  coberturaEntregaKm?: number | null;
  ultimoAcesso?: string | null;
  createdAt: string;
}

export type LojaDiaSemanaKey = '0' | '1' | '2' | '3' | '4' | '5' | '6';

export interface LojaDiaHorario {
  ativo: boolean;
  abre: string;
  fecha: string;
}

export type LojaHorariosSemana = Record<LojaDiaSemanaKey, LojaDiaHorario>;

export const LOJA_DIAS_SEMANA_LIST: ReadonlyArray<{
  key: LojaDiaSemanaKey;
  label: string;
  shortLabel: string;
}> = [
  { key: '1', label: 'Segunda-feira', shortLabel: 'Seg' },
  { key: '2', label: 'Terça-feira', shortLabel: 'Ter' },
  { key: '3', label: 'Quarta-feira', shortLabel: 'Qua' },
  { key: '4', label: 'Quinta-feira', shortLabel: 'Qui' },
  { key: '5', label: 'Sexta-feira', shortLabel: 'Sex' },
  { key: '6', label: 'Sábado', shortLabel: 'Sáb' },
  { key: '0', label: 'Domingo', shortLabel: 'Dom' },
];

export const DEFAULT_LOJA_HORARIOS_SEMANA: LojaHorariosSemana = {
  '0': { ativo: true, abre: '08:00', fecha: '22:00' },
  '1': { ativo: true, abre: '08:00', fecha: '22:00' },
  '2': { ativo: true, abre: '08:00', fecha: '22:00' },
  '3': { ativo: true, abre: '08:00', fecha: '22:00' },
  '4': { ativo: true, abre: '08:00', fecha: '22:00' },
  '5': { ativo: true, abre: '08:00', fecha: '22:00' },
  '6': { ativo: true, abre: '08:00', fecha: '22:00' },
};

export const LOJA_INACTIVITY_DEFAULT_MINUTES = 15;
export const LOJA_INACTIVITY_MIN_MINUTES = 1;
export const LOJA_INACTIVITY_MAX_MINUTES = 120;
export const LOJA_INACTIVITY_TIMEOUT_MS =
  LOJA_INACTIVITY_DEFAULT_MINUTES * 60 * 1000;
export const LOJA_ORDER_RING_TIMEOUT_MS = 5 * 60 * 1000;
export const LOJA_PAUSA_MOTIVO_NAO_ATENDEU =
  'Loja fechada automaticamente após 5 minutos sem confirmar o pedido recebido';
export const LOJA_PAUSA_MOTIVO_INATIVIDADE =
  'Loja pausada por inatividade (15 minutos sem atividade na tela)';
export const LOJA_PAUSA_MOTIVO_FORA_HORARIO =
  'Loja fechada automaticamente fora do horário cadastrado';
export const LOJA_FORA_HORARIO_CONFIRM_MSG =
  'Você está fora do seu horário normal. Deseja abrir mesmo assim?';

export function clampLojaInactivityMinutes(raw: unknown): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) {
    return LOJA_INACTIVITY_DEFAULT_MINUTES;
  }
  return Math.max(
    LOJA_INACTIVITY_MIN_MINUTES,
    Math.min(LOJA_INACTIVITY_MAX_MINUTES, Math.round(n))
  );
}

export function buildLojaInactivityPauseReason(minutes: number): string {
  const safeMin = clampLojaInactivityMinutes(minutes);
  const unit = safeMin === 1 ? 'minuto' : 'minutos';
  return `Loja fechada por inatividade (${safeMin} ${unit} sem atividade na tela)`;
}

function isValidHHMM(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const match = value.trim().match(/^(\d{2}):(\d{2})$/);
  if (!match) return false;
  const hh = Number(match[1]);
  const mm = Number(match[2]);
  return hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59;
}

function parseHHMMToMinutes(value: string): number {
  const [hhStr, mmStr] = value.split(':');
  const hh = Number(hhStr);
  const mm = Number(mmStr);
  if (!Number.isFinite(hh) || !Number.isFinite(mm)) return 0;
  return hh * 60 + mm;
}

export function sanitizeLojaHorariosSemana(
  raw: unknown
): LojaHorariosSemana | null {
  if (!raw || typeof raw !== 'object') return null;
  const src = raw as Record<string, unknown>;
  const keys: LojaDiaSemanaKey[] = ['0', '1', '2', '3', '4', '5', '6'];
  let hasAnyKey = false;
  const out = {} as LojaHorariosSemana;
  for (const key of keys) {
    const entry = src[key];
    if (entry && typeof entry === 'object') {
      hasAnyKey = true;
      const e = entry as Record<string, unknown>;
      const fallback = DEFAULT_LOJA_HORARIOS_SEMANA[key];
      out[key] = {
        ativo: e.ativo !== false,
        abre: isValidHHMM(e.abre) ? e.abre.trim() : fallback.abre,
        fecha: isValidHHMM(e.fecha) ? e.fecha.trim() : fallback.fecha,
      };
    } else {
      out[key] = { ...DEFAULT_LOJA_HORARIOS_SEMANA[key] };
    }
  }
  return hasAnyKey ? out : null;
}

export function hasConfiguredLojaSchedule(
  horarios: LojaHorariosSemana | null | undefined
): horarios is LojaHorariosSemana {
  return sanitizeLojaHorariosSemana(horarios) !== null;
}

/**
 * Verifica se a data/hora informada está dentro do horário de funcionamento da semana.
 * Suporta tanto horários no mesmo dia (ex.: 08:00–22:00) quanto horários que passam da meia-noite (ex.: 18:00–02:00).
 */
export function isWithinLojaSchedule(
  horarios: LojaHorariosSemana | null | undefined,
  nowDate: Date = new Date()
): boolean {
  const normalized = sanitizeLojaHorariosSemana(horarios);
  if (!normalized) return true;

  const dayIdx = nowDate.getDay();
  const nowMin = nowDate.getHours() * 60 + nowDate.getMinutes();

  const todayKey = String(dayIdx) as LojaDiaSemanaKey;
  const todayCfg = normalized[todayKey];
  if (todayCfg?.ativo) {
    const openMin = parseHHMMToMinutes(todayCfg.abre);
    const closeMin = parseHHMMToMinutes(todayCfg.fecha);
    if (openMin === closeMin) {
      return true;
    }
    if (openMin < closeMin) {
      if (nowMin >= openMin && nowMin < closeMin) {
        return true;
      }
    } else {
      // Horário atravessa a meia-noite (ex: 18:00 até 02:00)
      if (nowMin >= openMin) {
        return true;
      }
    }
  }

  // Verifica se o dia anterior teve turno que atravessou a meia-noite para hoje
  const prevIdx = (dayIdx + 6) % 7;
  const prevKey = String(prevIdx) as LojaDiaSemanaKey;
  const prevCfg = normalized[prevKey];
  if (prevCfg?.ativo) {
    const prevOpen = parseHHMMToMinutes(prevCfg.abre);
    const prevClose = parseHHMMToMinutes(prevCfg.fecha);
    if (prevOpen > prevClose && nowMin < prevClose) {
      return true;
    }
  }

  return false;
}

export function formatLojaCountdownMMSS(ms: number): string {
  const safeSeconds = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getTodayLojaScheduleLabel(
  horarios: LojaHorariosSemana | null | undefined,
  nowDate: Date = new Date()
): string {
  const normalized = sanitizeLojaHorariosSemana(horarios);
  if (!normalized) return 'Sem horário fixo cadastrado';
  const todayKey = String(nowDate.getDay()) as LojaDiaSemanaKey;
  const todayInfo = LOJA_DIAS_SEMANA_LIST.find((d) => d.key === todayKey);
  const cfg = normalized[todayKey];
  if (!cfg || !cfg.ativo) {
    return `${todayInfo?.shortLabel ?? 'Hoje'}: Fechada`;
  }
  return `${todayInfo?.shortLabel ?? 'Hoje'}: ${cfg.abre} às ${cfg.fecha}`;
}

export function normalizeOptionalCoverageKm(raw: unknown): number | null {
  if (raw === null || raw === undefined || raw === '') return null;
  const parsed = Number(String(raw).replace(',', '.').trim());
  if (!Number.isFinite(parsed) || parsed < 1 || parsed > 100) return null;
  return Math.round(parsed * 10) / 10;
}

export function getEffectiveLojaDispatchRadiusKm(
  loja: Pick<Loja, 'raioEntregadorKm'> | null | undefined,
  platformRules?: Pick<GfoodPlatformRules, 'raioEntregadorKm'> | null,
  fallbackGlobalKm?: number
): number {
  const custom = normalizeOptionalCoverageKm(loja?.raioEntregadorKm);
  if (custom !== null) return custom;
  const fromFallback = normalizeOptionalCoverageKm(fallbackGlobalKm);
  if (fromFallback !== null) return fromFallback;
  const fromRules = normalizeOptionalCoverageKm(platformRules?.raioEntregadorKm);
  if (fromRules !== null) return fromRules;
  return MAX_DISPATCH_RADIUS_KM;
}

export function getEffectiveLojaCoverageKm(
  loja: Pick<Loja, 'coberturaEntregaKm'> | null | undefined,
  platformRules?: Pick<GfoodPlatformRules, 'coberturaEntregaKm'> | null,
  fallbackGlobalKm?: number
): number {
  const custom = normalizeOptionalCoverageKm(loja?.coberturaEntregaKm);
  if (custom !== null) return custom;
  const fromFallback = normalizeOptionalCoverageKm(fallbackGlobalKm);
  if (fromFallback !== null) return fromFallback;
  const fromRules = normalizeOptionalCoverageKm(platformRules?.coberturaEntregaKm);
  if (fromRules !== null) return fromRules;
  return MAX_DELIVERY_DISTANCE_KM;
}

export interface EffectiveDriverReach {
  vehicleType: DriverVehicleType;
  vehicleLabel: string;
  vehicleMaxKm: number;
  lojaDispatchKm: number;
  effectiveMaxKm: number;
}

export function getEffectiveDriverMaxKm(
  entregador: Pick<Entregador, 'tipoVeiculo' | 'veiculo'> | null | undefined,
  loja?: Pick<Loja, 'raioEntregadorKm'> | null,
  platformRules?: Partial<
    Pick<
      GfoodPlatformRules,
      | 'raioEntregadorKm'
      | 'veiculoKmBicicleta'
      | 'veiculoKmMoto'
    >
  > | null,
  fallbackGlobalDispatchKm?: number
): EffectiveDriverReach {
  const vehicleType = normalizeDriverVehicleType(
    entregador?.tipoVeiculo || entregador?.veiculo
  );
  const vehicleLabel = getDriverVehicleDisplayLabel(
    vehicleType,
    entregador?.veiculo
  );
  const vehicleMaxKm = getVehicleMaxKm(vehicleType, platformRules ?? undefined);
  const lojaDispatchKm = getEffectiveLojaDispatchRadiusKm(
    loja,
    platformRules && typeof platformRules.raioEntregadorKm === 'number'
      ? { raioEntregadorKm: platformRules.raioEntregadorKm }
      : undefined,
    fallbackGlobalDispatchKm
  );
  return {
    vehicleType,
    vehicleLabel,
    vehicleMaxKm,
    lojaDispatchKm,
    effectiveMaxKm: Math.min(lojaDispatchKm, vehicleMaxKm),
  };
}

export interface Entregador {
  id: number;
  nome: string;
  telefone: string;
  email: string;
  emailVerificado: boolean;
  cpf: string;
  cnh: string;
  crlv: string;
  pix: string;
  endereco?: string;
  cidade?: string;
  estado?: string;
  veiculo: string;
  tipoVeiculo?: DriverVehicleType | string;
  distanciaMaxKm?: number;
  fotoRosto: string;
  fotoVerificacaoLogin?: string;
  verificacaoFacialFeita?: boolean;
  dataVerificacaoFacial?: string | null;
  dispensaReconhecimentoFacial?: boolean;
  dispositivosConfiaveis: string[];
  tentativasFalhasSenha: number;
  aprovadoAdm?: boolean;
  bloqueado?: boolean;
  bloqueadoAte: string | null;
  ultimoLoginEm: string | null;
  ultimoDispositivo: string;
  ultimoLoginLat: number | null;
  ultimoLoginLng: number | null;
  nivel?: number;
  recusasSeguidas?: number;
  aceitesSeguidos?: number;
  escalatedCooldownCount?: number;
  inativoAte?: string | null;
  naoDevolucoesCount?: number;
  motivoSuspensao?: string;
  ultimaAtividadeEm?: string | null;
  avisoInatividadeEm?: string | null;
  codigoSemCameraExpiraEm?: string | null;
  status: 'RESERVA' | 'OFFLINE' | 'ONLINE' | 'EM_ROTA';
  climaDeclarado?: ClimaDeclaracaoTipo;
  climaDeclaradoEm?: string | null;
  gpsAtivo: boolean;
  lat: number | null;
  lng: number | null;
  gpsUpdatedAt: string | null;
  saldoReceber: string;
  saldoDevedor?: string;
  totalPago: string;
  ultimoAcesso?: string | null;
  createdAt: string;
}

export interface EntregadorLoginRecord {
  id: number;
  entregadorId: number | null;
  email: string;
  nome: string;
  deviceId: string;
  deviceInfo: string;
  ipAddress: string;
  lat: number | null;
  lng: number | null;
  localizacaoTexto: string;
  novoDispositivo: boolean;
  rostoReconhecido: boolean;
  sucesso: boolean;
  motivo: string;
  createdAt: string;
}

export interface SavedClientAddress {
  id: string;
  tipo?: 'CASA' | 'TRABALHO' | 'OUTRO';
  apelido: string;
  endereco: string;
  estradaDeChao: boolean;
  lat: number;
  lng: number;
}

export interface Cliente {
  id: number;
  nome: string;
  fotoUrl?: string;
  telefone: string;
  cpf: string;
  email: string;
  emailVerificado: boolean;
  enderecoPadrao: string;
  enderecosSalvos?: SavedClientAddress[];
  cidade?: string;
  estado?: string;
  bloqueado?: boolean;
  estradaDeChao?: boolean;
  estradaDeChaoTravada?: boolean;
  estradaDeChaoTravadaEm?: string | null;
  estradaDeChaoTravadaMotivo?: string;
  cidadeCapital?: boolean;
  lat: number;
  lng: number;
  saldoCreditos: string;
  saldoBTM?: number;
  ultimoAcesso?: string | null;
  createdAt: string;
}

export interface Colaborador {
  id: number;
  nome: string;
  cargo: string;
  username?: string;
  cpf?: string;
  endereco?: string;
  email: string;
  emailVerificado: boolean;
  senhaNumeric6Changed?: boolean;
  isAdmin?: boolean;
  permissoes?: string[];
  telefone: string;
  ativo: boolean;
  createdAt: string;
}

export interface PedidoMensagem {
  id: number;
  pedidoId: number;
  remetenteTipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
  remetenteNome: string;
  remetenteUid?: string;
  clienteUid?: string | null;
  lojaUid?: string | null;
  entregadorUid?: string | null;
  mensagem: string;
  createdAt: string;
}

export interface Cupom {
  id: number;
  codigo: string;
  tipo: 'FIXO' | 'PERCENTUAL' | 'FRETE_GRATIS';
  valor: string;
  minSubtotal: string;
  lojaId?: number | null;
  lojasIds?: number[];
  cidade?: string;
  clienteId?: number | null;
  maxUsos?: number | null;
  validadeAte?: string | null;
  ativo: boolean;
  usos: number;
  especial?: boolean;
  descricao?: string;
  usadoPorClienteId?: number | null;
  usadoPorNome?: string | null;
  usadoPorEmail?: string | null;
  usadoEm?: string | null;
  usadoPedidoId?: number | null;
  createdAt: string;
}

export interface Notificacao {
  id: number;
  portal: 'ALL' | 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
  targetId: number | null;
  cidade?: string;
  expiresAt?: string | null;
  titulo: string;
  mensagem: string;
  lida: boolean;
  createdAt: string;
}

export interface FeedbackItem {
  id: number;
  portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR';
  autorNome: string;
  nota: number;
  comentario: string;
  createdAt: string;
}

export interface SocioCidadeRegra {
  cidade: string;
  pct: number;
}

export interface Socio {
  id: number;
  nome: string;
  cpfCnpj: string;
  email: string;
  telefone: string;
  participacaoPct: string;
  cidadeTravada?: string;
  permissoes?: string[];
  cidadesRegras?: SocioCidadeRegra[];
  chavePix: string;
  saldoReceber: string;
  totalPago: string;
  ativo: boolean;
  createdAt: string;
}

export type PedidoStatus =
  | 'AGUARDANDO_CONFIRMACAO'
  | 'NOVO'
  | 'ACEITO'
  | 'PRONTO'
  | 'AGUARDANDO_ENTREGADOR'
  | 'EM_ENTREGA'
  | 'ENTREGUE'
  | 'DEVOLVIDO'
  | 'NAO_DEVOLVIDO'
  | 'CANCELADO'
  | 'REEMBOLSADO';

export const DRIVER_CALL_TIMEOUT_MS = 2 * 60 * 1000;
export const DRIVER_RETRY_ALONE_MS = 60 * 1000;
export const STORE_WAIT_FREE_MINUTES = 15;
export const STORE_WAIT_FEE_PER_MIN_CENTS = 40;
export const STORE_WAIT_FEE_MAX_CENTS = 1000;
export const DRIVER_GPS_ACTION_RADIUS_METERS = 100;
export const MAX_DRIVER_BATCH_ORDERS = 3;
export const MAX_BATCH_DELIVERY_DISTANCE_KM = 3;
export const BATCH_ROUTE_DRIVER_BONUS_REAIS = 2;
export const BATCH_ROUTE_DRIVER_BONUS_CENTS = 200;
export const DRIVER_GPS_STORE_BLOCKED_MSG =
  'Você precisa estar na loja para marcar chegada';
export const DRIVER_GPS_CUSTOMER_BLOCKED_MSG =
  'Você precisa estar no endereço do cliente para finalizar';
export const LOJA_WAIT_OVER_15_MIN_WARNING =
  'Entregador aguardando há mais de 15 min, taxa de espera será aplicada no final';

export interface StoreWaitFeeCalculation {
  elapsedSeconds: number;
  totalMinutes: number;
  extraMinutes: number;
  overFreeLimit: boolean;
  feeCents: number;
  feeStr: string;
}

export function calculateStoreWaitFee(
  chegouLojaEm: string | null | undefined,
  endTime?: string | number | null
): StoreWaitFeeCalculation {
  if (!chegouLojaEm) {
    return {
      elapsedSeconds: 0,
      totalMinutes: 0,
      extraMinutes: 0,
      overFreeLimit: false,
      feeCents: 0,
      feeStr: '0.00',
    };
  }
  const startMs = new Date(chegouLojaEm).getTime();
  const resolvedEndMs =
    typeof endTime === 'number'
      ? endTime
      : typeof endTime === 'string' && endTime
      ? new Date(endTime).getTime()
      : Date.now();
  if (!Number.isFinite(startMs) || !Number.isFinite(resolvedEndMs)) {
    return {
      elapsedSeconds: 0,
      totalMinutes: 0,
      extraMinutes: 0,
      overFreeLimit: false,
      feeCents: 0,
      feeStr: '0.00',
    };
  }
  const elapsedSeconds = Math.max(0, Math.floor((resolvedEndMs - startMs) / 1000));
  const totalMinutes = Math.floor(elapsedSeconds / 60);
  const freeSeconds = STORE_WAIT_FREE_MINUTES * 60;
  const overFreeLimit = elapsedSeconds > freeSeconds;
  const extraMinutes = overFreeLimit
    ? Math.ceil((elapsedSeconds - freeSeconds) / 60)
    : 0;
  const feeCents = Math.min(
    STORE_WAIT_FEE_MAX_CENTS,
    extraMinutes * STORE_WAIT_FEE_PER_MIN_CENTS
  );
  return {
    elapsedSeconds,
    totalMinutes,
    extraMinutes,
    overFreeLimit,
    feeCents,
    feeStr: (feeCents / 100).toFixed(2),
  };
}

export type TipoEntrega = 'ENTREGA' | 'RETIRADA';
export type EntregadorOrigem = 'APP' | 'PROPRIO';

export interface Pedido {
  id: number;
  lojaId: number;
  lojaUid?: string;
  clienteId: number | null;
  clienteUid?: string;
  entregadorId: number | null;
  entregadorUid?: string;
  disponivelEntregadorApp?: boolean;
  clienteNome: string;
  enderecoEntrega: string;
  destinoLat: number;
  destinoLng: number;
  distanciaKm: number;
  rotaFretePolyline?: string;
  rotaFreteDistanciaKm?: number;
  rotaFreteDuracaoMin?: number | null;
  rotaFreteOrigem?: string;
  rotaColetaPolyline?: string;
  rotaColetaDistanciaKm?: number | null;
  rotaColetaDuracaoMin?: number | null;
  rotaColetaOrigem?: string;
  recusadoPorIds: number[];
  itens: OrderItem[];
  subtotal: string;
  taxaEntrega: string;
  valorTotal: string;
  valorLoja: string;
  valorEntregador: string;
  taxaLoja: string;
  valorApp: string;
  formaPagamento: 'PIX' | 'DINHEIRO' | 'CARTAO';
  parcelasCartao?: number;
  tipoEntrega: TipoEntrega;
  cupomCodigo: string;
  descontoCupom: string;
  entregadorOrigem: EntregadorOrigem;
  status: PedidoStatus;
  pixConfirmado: boolean;
  pixChaveUsada: string;
  creditoUsado: string;
  valorPagoComSaldo?: number;
  statusPagamentoSaldo?: string;
  saldoAntesPedido?: string;
  saldoDepoisPedido?: string;
  codigoEntrega: string;
  codigoEntregaHash?: string;
  temCodigoEntrega?: boolean;
  codigoDevolucaoLoja?: string;
  clienteConfirmouRecebimento?: boolean;
  confirmadoAutomaticamenteApp?: boolean;
  entregueEm?: string | null;
  avaliacaoEntregador?: number | null;
  avaliacaoLoja?: number | null;
  avaliadoEm?: string | null;
  gorjetaEntregador?: string;
  gorjetaForma?: string;
  gorjetaPaga?: boolean;
  saldoAntesGorjeta?: string;
  saldoDepoisGorjeta?: string;
  taxaServicoLojaProprio?: string;
  taxaDevolucaoKm?: string;
  pagoLoja: boolean;
  pagoEntregador: boolean;
  chamadaEntregadorId?: number | null;
  chamadaIniciadaEm?: string | null;
  proximaTentativaEm?: string | null;
  aceitoEm?: string | null;
  aceitoEntregadorEm?: string | null;
  chegouLojaEm?: string | null;
  coletadoLojaEm?: string | null;
  chegouClienteEm?: string | null;
  esperaLojaMinutos?: number;
  taxaEsperaLoja?: string;
  rotaGrupoId?: string | null;
  rotaOrdem?: number | null;
  rotaTotalPedidos?: number | null;
  rotaBonusEntregador?: string | null;
  rotaTrechoKm?: number | null;
  rotaEconomiaApp?: string | null;
  devolucaoStatus?:
    | ''
    | 'AGUARDANDO_DEVOLUCAO'
    | 'DEVOLVIDO'
    | 'NAO_DEVOLVIDO'
    | 'LOCALIZADO_ENTREGUE';
  devolucaoIniciadaEm?: string | null;
  devolucaoResolvidaEm?: string | null;
  devolucaoValorAjuste?: string;
  trocaVeiculoStatus?: '' | 'PENDENTE' | 'APROVADA' | 'RECUSADA';
  trocaVeiculoMotivo?: string;
  trocaVeiculoSolicitadaEm?: string | null;
  trocaVeiculoEntregadorId?: number | null;
  climaRegistro?: PedidoClimaRegistro | null;
  finalizadoPorAdm?: boolean;
  finalizadoPorAdmNome?: string | null;
  finalizadoPorAdmEm?: string | null;
  isBrindeBtm?: boolean;
  brindeEnviadoPor?: string;
  brindeEnviadoPorUid?: string;
  brindeCustoBtm?: string;
  brindeDespesaMarketing?: boolean;
  brindeObservacao?: string;
  brindeFotoEntrega?: string;
  brindeFotoEntregaEm?: string | null;
  brindeEntregaLat?: number | null;
  brindeEntregaLng?: number | null;
  mpPaymentId?: string | null;
  pagoEm?: string | null;
  prontoEm?: string | null;
  pedidoTravado?: boolean;
  motivoTravamento?: string | null;
  travadoDesde?: string | null;
  pedidoTravadoResolvidoEm?: string | null;
  pedidoTravadoResolucao?: string | null;
  reembolsoId?: string | null;
  reembolsoValor?: string | null;
  reembolsoChaveIdempotencia?: string | null;
  reembolsadoEm?: string | null;
  reembolsadoPor?: string | null;
  isSimulacaoTeste?: boolean;
  clientRequestId?: string;
  createdAt: string;
  updatedAt: string;
}

export const STUCK_STORE_ACCEPT_MS = 10 * 60 * 1000;
export const STUCK_DRIVER_ACCEPT_MS = 15 * 60 * 1000;

export type PedidoTravadoMotivoCode =
  | 'LOJA_NAO_ACEITOU_10MIN'
  | 'SEM_ENTREGADOR_15MIN';

export interface PedidoTravadoEvaluation {
  isTravado: boolean;
  motivoCode: PedidoTravadoMotivoCode | null;
  motivoLabel: string;
  travadoDesdeIso: string | null;
  minutosParado: number;
  precisaPersistirFlag: boolean;
}

export function formatStuckDuration(minutes: number): string {
  const safeMin = Math.max(0, Math.floor(minutes));
  if (safeMin < 60) {
    return `${safeMin} min`;
  }
  const h = Math.floor(safeMin / 60);
  const m = safeMin % 60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}

export function evaluatePedidoTravado(
  pedido: Pick<
    Pedido,
    | 'status'
    | 'pixConfirmado'
    | 'formaPagamento'
    | 'creditoUsado'
    | 'valorTotal'
    | 'tipoEntrega'
    | 'entregadorId'
    | 'pagoEm'
    | 'prontoEm'
    | 'chamadaIniciadaEm'
    | 'createdAt'
    | 'updatedAt'
    | 'pedidoTravado'
    | 'motivoTravamento'
    | 'travadoDesde'
    | 'pedidoTravadoResolvidoEm'
  > | null | undefined,
  nowMs: number = Date.now()
): PedidoTravadoEvaluation {
  const empty: PedidoTravadoEvaluation = {
    isTravado: false,
    motivoCode: null,
    motivoLabel: '',
    travadoDesdeIso: null,
    minutosParado: 0,
    precisaPersistirFlag: false,
  };
  if (!pedido) return empty;
  if (
    pedido.status === 'ENTREGUE' ||
    pedido.status === 'CANCELADO' ||
    pedido.status === 'REEMBOLSADO' ||
    pedido.status === 'DEVOLVIDO' ||
    pedido.status === 'NAO_DEVOLVIDO'
  ) {
    return empty;
  }
  if (!isPedidoConfirmedPaid(pedido)) {
    return empty;
  }

  const resolvedMs = pedido.pedidoTravadoResolvidoEm
    ? Date.parse(pedido.pedidoTravadoResolvidoEm)
    : Number.NaN;

  if (pedido.status === 'NOVO') {
    const refIso = pedido.pagoEm || pedido.createdAt || pedido.updatedAt;
    const refMs = Date.parse(refIso || '');
    if (Number.isFinite(refMs)) {
      const elapsedMs = Math.max(0, nowMs - refMs);
      const isResolvedForStage =
        Number.isFinite(resolvedMs) && resolvedMs >= refMs && pedido.pedidoTravado !== true;
      if (!isResolvedForStage && (elapsedMs >= STUCK_STORE_ACCEPT_MS || pedido.pedidoTravado === true)) {
        const effectiveStartMs =
          pedido.travadoDesde && Number.isFinite(Date.parse(pedido.travadoDesde))
            ? Math.min(refMs, Date.parse(pedido.travadoDesde))
            : refMs;
        const minutosParado = Math.max(0, Math.floor((nowMs - effectiveStartMs) / 60000));
        return {
          isTravado: true,
          motivoCode: 'LOJA_NAO_ACEITOU_10MIN',
          motivoLabel: 'Loja não aceitou o pedido pago há mais de 10 minutos',
          travadoDesdeIso: pedido.travadoDesde || new Date(effectiveStartMs).toISOString(),
          minutosParado,
          precisaPersistirFlag:
            pedido.pedidoTravado !== true ||
            pedido.motivoTravamento !== 'LOJA_NAO_ACEITOU_10MIN',
        };
      }
    }
  }

  if (
    (pedido.status === 'PRONTO' || pedido.status === 'AGUARDANDO_ENTREGADOR') &&
    pedido.tipoEntrega === 'ENTREGA' &&
    !pedido.entregadorId
  ) {
    const refIso = pedido.prontoEm || pedido.chamadaIniciadaEm || pedido.updatedAt || pedido.createdAt;
    const refMs = Date.parse(refIso || '');
    if (Number.isFinite(refMs)) {
      const elapsedMs = Math.max(0, nowMs - refMs);
      const isResolvedForStage =
        Number.isFinite(resolvedMs) && resolvedMs >= refMs && pedido.pedidoTravado !== true;
      if (!isResolvedForStage && (elapsedMs >= STUCK_DRIVER_ACCEPT_MS || pedido.pedidoTravado === true)) {
        const effectiveStartMs =
          pedido.travadoDesde && Number.isFinite(Date.parse(pedido.travadoDesde))
            ? Math.min(refMs, Date.parse(pedido.travadoDesde))
            : refMs;
        const minutosParado = Math.max(0, Math.floor((nowMs - effectiveStartMs) / 60000));
        return {
          isTravado: true,
          motivoCode: 'SEM_ENTREGADOR_15MIN',
          motivoLabel: 'Pronto/aguardando entregador sem aceite há mais de 15 minutos',
          travadoDesdeIso: pedido.travadoDesde || new Date(effectiveStartMs).toISOString(),
          minutosParado,
          precisaPersistirFlag:
            pedido.pedidoTravado !== true ||
            pedido.motivoTravamento !== 'SEM_ENTREGADOR_15MIN',
        };
      }
    }
  }

  if (pedido.pedidoTravado === true) {
    const code: PedidoTravadoMotivoCode | null =
      pedido.motivoTravamento === 'LOJA_NAO_ACEITOU_10MIN' ||
      pedido.motivoTravamento === 'SEM_ENTREGADOR_15MIN'
        ? pedido.motivoTravamento
        : null;
    if (code === 'LOJA_NAO_ACEITOU_10MIN' && pedido.status !== 'NOVO') {
      return empty;
    }
    if (
      code === 'SEM_ENTREGADOR_15MIN' &&
      !((pedido.status === 'PRONTO' || pedido.status === 'AGUARDANDO_ENTREGADOR') && !pedido.entregadorId)
    ) {
      return empty;
    }
    const refIso = pedido.travadoDesde || pedido.updatedAt || pedido.createdAt;
    const refMs = Date.parse(refIso || '');
    const minutosParado = Number.isFinite(refMs)
      ? Math.max(0, Math.floor((nowMs - refMs) / 60000))
      : 0;
    const motivoLabel =
      code === 'LOJA_NAO_ACEITOU_10MIN'
        ? 'Loja não aceitou o pedido pago há mais de 10 minutos'
        : code === 'SEM_ENTREGADOR_15MIN'
        ? 'Pronto/aguardando entregador sem aceite há mais de 15 minutos'
        : String(pedido.motivoTravamento || 'Pedido pago travado aguardando ação do ADM');
    return {
      isTravado: true,
      motivoCode: code,
      motivoLabel,
      travadoDesdeIso: pedido.travadoDesde || refIso || null,
      minutosParado,
      precisaPersistirFlag: false,
    };
  }

  return empty;
}

export interface PedidoAdmFinalizacaoInfo {
  finalizadoPorAdm: boolean;
  admNome: string | null;
  finalizadoEm: string | null;
  descricao: string | null;
}

/**
 * Detecta se um pedido foi finalizado manualmente pelo ADM, seja pelos campos
 * gravados diretamente no Pedido ou retroativamente pelos registros de auditoria
 * (PEDIDO_FINALIZADO_ADM).
 */
export function getPedidoAdmFinalizacaoInfo(
  pedido: Pick<
    Pedido,
    'id' | 'finalizadoPorAdm' | 'finalizadoPorAdmNome' | 'finalizadoPorAdmEm' | 'entregueEm' | 'updatedAt'
  > | null | undefined,
  registros?: Array<{ tipo?: string; descricao?: string; createdAt?: string }>
): PedidoAdmFinalizacaoInfo {
  if (!pedido) {
    return { finalizadoPorAdm: false, admNome: null, finalizadoEm: null, descricao: null };
  }
  const idPattern = new RegExp(`#${pedido.id}(?!\\d)`);
  const matchedRegistro = Array.isArray(registros)
    ? registros.find(
        (r) =>
          String(r.tipo || '').toUpperCase() === 'PEDIDO_FINALIZADO_ADM' &&
          idPattern.test(String(r.descricao || ''))
      )
    : undefined;

  if (pedido.finalizadoPorAdm) {
    return {
      finalizadoPorAdm: true,
      admNome: pedido.finalizadoPorAdmNome?.trim() || 'ADM',
      finalizadoEm: pedido.finalizadoPorAdmEm || pedido.entregueEm || pedido.updatedAt || null,
      descricao:
        matchedRegistro?.descricao ||
        `Pedido #${pedido.id} finalizado manualmente pelo ADM (${pedido.finalizadoPorAdmNome?.trim() || 'ADM'}).`,
    };
  }

  if (matchedRegistro) {
    const desc = String(matchedRegistro.descricao || '');
    const nomeMatch =
      desc.match(/pelo ADM\s*\(([^)]+)\)/i) ||
      desc.match(/por ADM\s+([^.,;()]+)/i);
    const admNome = nomeMatch?.[1]?.trim() || 'ADM';
    return {
      finalizadoPorAdm: true,
      admNome,
      finalizadoEm: matchedRegistro.createdAt || pedido.entregueEm || pedido.updatedAt || null,
      descricao: desc,
    };
  }

  return { finalizadoPorAdm: false, admNome: null, finalizadoEm: null, descricao: null };
}

export interface ClientPricingQuote {
  subtotal: number;
  taxaEntrega: number;
  descontoCupom: number;
  cupomCodigo: string;
  cupomValido: boolean;
  cupomMensagem: string;
  valorTotal: number;
  creditoAplicado: number;
  valorPagarFinal: number;
  distanciaKm: number;
  rotaFretePolyline?: string;
  rotaFreteDuracaoMin?: number | null;
  rotaFreteOrigem?: string;
  kmExtras: number;
  foraAreaEntrega?: boolean;
  bloqueadoClimaEstradaChao?: boolean;
  mensagemClima?: string;
  climaChuvaForte?: boolean;
  climaResumo?: string;
  climaFonte?: 'open-meteo' | 'adm' | 'fallback';
  estradaDeChao?: boolean;
  entregadoresDisponiveis: number;
  tipoEntrega: TipoEntrega;
  pesoTotalKg?: number;
  pesoLimiteKg?: number | null;
  pesoExcedido?: boolean;
  pesoModo?: WeightEvaluationMode;
  pesoMensagem?: string;
  usaEntregadorProprio?: boolean;
}

export function isSupermercadoCategory(
  categoria: string | null | undefined,
  restrictedCategoriesList?: string[]
): boolean {
  const norm = String(categoria ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
  if (!norm) return false;
  if (restrictedCategoriesList && restrictedCategoriesList.length > 0) {
    return restrictedCategoriesList.some((cat) => {
      const catNorm = cat
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase();
      return catNorm && norm.includes(catNorm);
    });
  }
  return /\b(supermercado|hipermercado|minimercado|mercado|mercearia|atacarejo)\b/.test(
    norm
  );
}

export function isFarmaciaCategory(
  categoria: string | null | undefined
): boolean {
  const norm = String(categoria ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
  if (!norm) return false;
  return /\b(farmacia|drogaria)\b/.test(norm);
}

export function isAguaEGasCategory(
  categoria: string | null | undefined
): boolean {
  const norm = String(categoria ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
  if (!norm) return false;
  return (
    norm === 'agua e gas' ||
    (norm.includes('agua') && norm.includes('gas')) ||
    norm === 'agua/gas' ||
    norm === 'gas e agua'
  );
}

export function isDeliveryCategory(
  categoria: string | null | undefined
): boolean {
  if (!categoria) return true;
  if (isSupermercadoCategory(categoria)) return false;
  if (isFarmaciaCategory(categoria)) return false;
  if (isAguaEGasCategory(categoria)) return false;
  return true;
}

export function normalizeStoreSignupCategory(
  categoria: string | null | undefined
): StoreCategoryPreset {
  if (isSupermercadoCategory(categoria)) return 'Supermercado';
  if (isFarmaciaCategory(categoria)) return 'Farmácia';
  if (isAguaEGasCategory(categoria)) return 'Água e Gás';
  return 'Delivery';
}

export function toGrams(kg: number | string | null | undefined): number {
  const num =
    typeof kg === 'number' ? kg : Number(String(kg ?? 0).replace(',', '.'));
  if (!Number.isFinite(num) || num <= 0) return 0;
  return Math.round(num * 1000);
}

export function fromGrams(grams: number): number {
  return Math.round(Math.max(0, grams)) / 1000;
}

export function formatWeightKg(kg: number | null | undefined): string {
  const safe = Number(kg ?? 0);
  if (!Number.isFinite(safe) || safe <= 0) return '0 kg';
  const rounded = Math.round(safe * 100) / 100;
  return `${rounded.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} kg`;
}

export interface OrderWeightEvaluation {
  isSupermercado: boolean;
  usaEntregadorProprio: boolean;
  modoPeso: WeightEvaluationMode;
  pesoTotalKg: number;
  pesoTotalGrams: number;
  limitePesoKg: number | null;
  travaBtmAtiva: boolean;
  pesoExcedido: boolean;
  mensagem: string;
}

export function evaluateOrderWeightRules(params: {
  loja?: Pick<Loja, 'categoria' | 'usaEntregadorProprio' | 'limitePesoKg'> | null;
  itens: Array<{ qtd: number; pesoKg?: number | null }>;
  tipoEntrega?: TipoEntrega;
  maxAppSupermarketKg?: number;
  restrictedCategories?: string[];
}): OrderWeightEvaluation {
  const {
    loja,
    itens,
    tipoEntrega = 'ENTREGA',
    maxAppSupermarketKg = MAX_BTM_SUPERMARKET_WEIGHT_KG,
    restrictedCategories,
  } = params;
  const pesoTotalGrams = itens.reduce(
    (sum, it) =>
      sum + toGrams(it.pesoKg ?? 0) * Math.max(0, Math.floor(Number(it.qtd) || 0)),
    0
  );
  const pesoTotalKg = fromGrams(pesoTotalGrams);
  const isSupermercado = isSupermercadoCategory(
    loja?.categoria,
    restrictedCategories
  );
  // Toda entrega agora é feita exclusivamente pelos entregadores do app.
  const usaEntregadorProprio = false;

  if (!isSupermercado) {
    return {
      isSupermercado: false,
      usaEntregadorProprio,
      modoPeso: 'SEM_LIMITE',
      pesoTotalKg,
      pesoTotalGrams,
      limitePesoKg: null,
      travaBtmAtiva: false,
      pesoExcedido: false,
      mensagem: 'Sem limite de peso.',
    };
  }

  if (!usaEntregadorProprio) {
    if (tipoEntrega === 'RETIRADA') {
      return {
        isSupermercado: true,
        usaEntregadorProprio: false,
        modoPeso: 'SEM_LIMITE',
        pesoTotalKg,
        pesoTotalGrams,
        limitePesoKg: null,
        travaBtmAtiva: false,
        pesoExcedido: false,
        mensagem: 'Retirada no local: sem trava de entregador do BTMFood.',
      };
    }

    const limitKg = maxAppSupermarketKg > 0 ? maxAppSupermarketKg : 7;
    const maxGrams = Math.round(limitKg * 1000);
    const exceeded = pesoTotalGrams > maxGrams;
    return {
      isSupermercado: true,
      usaEntregadorProprio: false,
      modoPeso: 'BTM_7KG',
      pesoTotalKg,
      pesoTotalGrams,
      limitePesoKg: limitKg,
      travaBtmAtiva: true,
      pesoExcedido: exceeded,
      mensagem: exceeded
        ? `Limite de ${formatWeightKg(limitKg)} excedido para entrega pelo BTMFood. Retire algum item do carrinho para continuar.`
        : `Supermercado com entregador do BTMFood: limite de ${formatWeightKg(limitKg)} por pedido.`,
    };
  }

  const rawCustom = Number(loja?.limitePesoKg ?? 0);
  const customLimitKg =
    Number.isFinite(rawCustom) && rawCustom > 0
      ? Math.round(rawCustom * 100) / 100
      : null;

  if (customLimitKg !== null) {
    const maxGrams = toGrams(customLimitKg);
    const exceeded = tipoEntrega !== 'RETIRADA' && pesoTotalGrams > maxGrams;
    return {
      isSupermercado: true,
      usaEntregadorProprio: true,
      modoPeso: 'PROPRIO_COM_LIMITE',
      pesoTotalKg,
      pesoTotalGrams,
      limitePesoKg: customLimitKg,
      travaBtmAtiva: false,
      pesoExcedido: exceeded,
      mensagem: exceeded
        ? `Peso total (${formatWeightKg(pesoTotalKg)}) acima do limite de ${formatWeightKg(customLimitKg)} definido pelo supermercado. Retire algum item.`
        : `Entregador próprio do supermercado (limite definido: ${formatWeightKg(customLimitKg)} — BTMFood não trava).`,
    };
  }

  return {
    isSupermercado: true,
    usaEntregadorProprio: true,
    modoPeso: 'PROPRIO_SEM_LIMITE',
    pesoTotalKg,
    pesoTotalGrams,
    limitePesoKg: null,
    travaBtmAtiva: false,
    pesoExcedido: false,
    mensagem:
      'Entregador próprio do supermercado — sem trava de peso pelo BTMFood.',
  };
}

// Tabela BTMFood - Taxa da Loja (6 faixas de valor x 5 faixas de distância)
export interface GfoodStoreFeeRow {
  id: string;
  label: string;
  minCents: number;
  maxCents: number | null; // null = sem limite superior
  ate2kmCents: number;
  ate5kmCents: number;
  ate7kmCents: number;
  ate9kmCents: number;
  ate11kmCents: number;
}

export const DEFAULT_GFOOD_STORE_FEE_TABLE: GfoodStoreFeeRow[] = [
  { id: 'f1', label: 'Até R$ 15,00', minCents: 0, maxCents: 1500, ate2kmCents: 10, ate5kmCents: 30, ate7kmCents: 50, ate9kmCents: 70, ate11kmCents: 100 },
  { id: 'f2', label: 'Até R$ 30,00', minCents: 1501, maxCents: 3000, ate2kmCents: 20, ate5kmCents: 60, ate7kmCents: 100, ate9kmCents: 140, ate11kmCents: 200 },
  { id: 'f3', label: 'Até R$ 50,00', minCents: 3001, maxCents: 5000, ate2kmCents: 34, ate5kmCents: 100, ate7kmCents: 167, ate9kmCents: 233, ate11kmCents: 333 },
  { id: 'f4', label: 'Até R$ 80,00', minCents: 5001, maxCents: 8000, ate2kmCents: 54, ate5kmCents: 160, ate7kmCents: 266, ate9kmCents: 374, ate11kmCents: 534 },
  { id: 'f5', label: 'Até R$ 120,00', minCents: 8001, maxCents: 14999, ate2kmCents: 80, ate5kmCents: 240, ate7kmCents: 400, ate9kmCents: 560, ate11kmCents: 800 },
  { id: 'f6', label: 'R$ 150,00 ACIMA', minCents: 15000, maxCents: null, ate2kmCents: 100, ate5kmCents: 300, ate7kmCents: 500, ate9kmCents: 700, ate11kmCents: 1000 },
];

export const DEFAULT_TAXA_ENTREGADOR_APP_PCT = 22;
export const DEFAULT_TAXA_LOJA_APP_PCT = 4.9;
export const DEFAULT_ENTREGADOR_APP_TAXA_INICIAL = 4.9;
export const DEFAULT_ENTREGADOR_APP_VALOR_KM = 0.0;
export const DEFAULT_PISO_MINIMO_ENTREGADOR = 5.0;

export const DEFAULT_TRANSITO_MENSAGENS: string[] = [
  'Use sempre o capacete bem afivelado — sua segurança vem em primeiro lugar.',
  'Respeite o sinal vermelho e a faixa de pedestres em todas as entregas.',
  'Mantenha distância segura dos carros e redobre a atenção nos cruzamentos.',
  'Evite mexer no celular com a moto em movimento — pare em local seguro.',
  'Use a seta antes de mudar de faixa e mantenha os faróis sempre acesos.',
  'Em pista molhada ou à noite, reduza a velocidade — nenhuma entrega vale sua vida.',
];

export interface GfoodPlatformRules {
  taxaEntregadorAppPct: number;
  pisoMinimoEntregador: number;
  taxaLojaAppPct: number;
  entregadorAppTaxaInicial: number;
  entregadorAppValorKm: number;
  raioClientePadraoKm: number;
  raioClienteCapitalKm: number;
  coberturaEntregaKm: number;
  raioEntregadorKm: number;
  limitePesoSupermercadoKg: number;
  categoriasLimitePeso: string[];
  taxaServicoEntregadorProprioCents: number;
  taxaDevolucaoPorKmCents: number;
  fatorAte2kmPct: number;
  aplicarFatorAte2km: boolean;
  veiculoKmBicicleta: number;
  veiculoKmMoto: number;
  valorMinParcelamentoCartao: number;
  linkCobrancaMercadoPago: string;
  chovendoAgora: boolean;
  lojaEntregadorUrl: string;
  transitoMensagensAtivo: boolean;
  transitoMensagens: string[];
  tabelaTaxasLoja: GfoodStoreFeeRow[];
}

export function parseGfoodStoreFeeTable(
  configs: Array<{ chave: string; valor: string }>
): GfoodStoreFeeRow[] {
  const row = configs.find((c) => c.chave === 'tabela_taxas_loja_json');
  if (!row || !row.valor) return DEFAULT_GFOOD_STORE_FEE_TABLE;
  try {
    const parsed = JSON.parse(row.valor) as GfoodStoreFeeRow[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((r, idx) => ({
        id: String(r.id || `f${idx + 1}`),
        label: String(r.label || `Faixa ${idx + 1}`),
        minCents: Math.max(0, Math.round(Number(r.minCents) || 0)),
        maxCents:
          r.maxCents === null || r.maxCents === undefined
            ? null
            : Math.max(0, Math.round(Number(r.maxCents) || 0)),
        ate2kmCents: Math.max(0, Math.round(Number(r.ate2kmCents) || 0)),
        ate5kmCents: Math.max(0, Math.round(Number(r.ate5kmCents) || 0)),
        ate7kmCents: Math.max(0, Math.round(Number(r.ate7kmCents) || 0)),
        ate9kmCents: Math.max(0, Math.round(Number(r.ate9kmCents) || 0)),
        ate11kmCents: Math.max(0, Math.round(Number(r.ate11kmCents) || 0)),
      }));
    }
  } catch {
    // fallback to default table
  }
  return DEFAULT_GFOOD_STORE_FEE_TABLE;
}

export function parseGfoodPlatformRules(
  configs: Array<{ chave: string; valor: string }> | undefined | null
): GfoodPlatformRules {
  const strMap: Record<string, string> = {};
  const numMap: Record<string, number> = {};
  for (const c of Array.isArray(configs) ? configs : []) {
    strMap[c.chave] = c.valor;
    const parsed = Number(String(c.valor).replace(',', '.'));
    if (Number.isFinite(parsed) && parsed >= 0) {
      numMap[c.chave] = parsed;
    }
  }

  const rawCats = strMap.categorias_limite_peso ?? 'Supermercado';
  const categoriasLimitePeso = rawCats
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const rawEntregadorPct =
    numMap.taxa_entregador_app_pct ?? DEFAULT_TAXA_ENTREGADOR_APP_PCT;
  const rawPisoMinimoEntregador =
    numMap.piso_minimo_entregador ?? DEFAULT_PISO_MINIMO_ENTREGADOR;
  const rawLojaPct = numMap.taxa_loja_app_pct ?? DEFAULT_TAXA_LOJA_APP_PCT;

  return {
    taxaEntregadorAppPct: Math.min(
      100,
      Math.max(0, Math.round(rawEntregadorPct * 100) / 100)
    ),
    pisoMinimoEntregador: Math.max(
      0,
      Math.round(rawPisoMinimoEntregador * 100) / 100
    ),
    taxaLojaAppPct: Math.min(
      100,
      Math.max(0, Math.round(rawLojaPct * 100) / 100)
    ),
    entregadorAppTaxaInicial: Math.max(
      0,
      Math.round(
        (numMap.entregador_app_taxa_inicial ??
          DEFAULT_ENTREGADOR_APP_TAXA_INICIAL) * 100
      ) / 100
    ),
    entregadorAppValorKm: Math.max(
      0,
      Math.round(
        (numMap.entregador_app_valor_km ?? DEFAULT_ENTREGADOR_APP_VALOR_KM) * 100
      ) / 100
    ),
    raioClientePadraoKm: Math.max(1, numMap.raio_cliente_padrao_km ?? 7),
    raioClienteCapitalKm: Math.max(1, numMap.raio_cliente_capital_km ?? 10),
    coberturaEntregaKm: Math.min(
      100,
      Math.max(
        1,
        Math.round((numMap.cobertura_entrega_km ?? MAX_DELIVERY_DISTANCE_KM) * 10) / 10
      )
    ),
    raioEntregadorKm: Math.min(
      100,
      Math.max(
        1,
        Math.round((numMap.raio_entregador_km ?? MAX_DISPATCH_RADIUS_KM) * 10) / 10
      )
    ),
    limitePesoSupermercadoKg: Math.max(
      0.5,
      numMap.limite_peso_supermercado_kg ?? 7
    ),
    categoriasLimitePeso:
      categoriasLimitePeso.length > 0 ? categoriasLimitePeso : ['Supermercado'],
    taxaServicoEntregadorProprioCents: Math.round(
      (numMap.taxa_servico_entregador_proprio ?? 0) * 100
    ),
    taxaDevolucaoPorKmCents: Math.round(
      (numMap.taxa_devolucao_por_km ?? 0.6) * 100
    ),
    fatorAte2kmPct: Math.min(200, Math.max(1, numMap.fator_ate_2km_pct ?? 60)),
    aplicarFatorAte2km:
      String(strMap.aplicar_fator_ate_2km ?? 'false').toLowerCase() === 'true',
    veiculoKmBicicleta: Math.min(
      100,
      Math.max(0.5, Math.round((numMap.veiculo_km_bicicleta ?? 2) * 10) / 10)
    ),
    veiculoKmMoto: Math.min(
      100,
      Math.max(0.5, Math.round((numMap.veiculo_km_moto ?? 7) * 10) / 10)
    ),
    valorMinParcelamentoCartao: Math.max(
      1,
      numMap.valor_min_parcelamento_cartao ?? 50
    ),
    linkCobrancaMercadoPago: (strMap.link_cobranca_mercadopago ?? '').trim(),
    chovendoAgora:
      String(strMap.chovendo_agora ?? 'false').toLowerCase() === 'true',
    lojaEntregadorUrl: (strMap.loja_entregador_url ?? '').trim(),
    transitoMensagensAtivo:
      String(strMap.transito_mensagens_ativo ?? 'true').toLowerCase() !== 'false',
    transitoMensagens: (() => {
      const raw = strMap.transito_mensagens_lista;
      if (typeof raw !== 'string' || !raw.trim()) {
        return DEFAULT_TRANSITO_MENSAGENS;
      }
      const lines = raw
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
      return lines.length > 0 ? lines : DEFAULT_TRANSITO_MENSAGENS;
    })(),
    tabelaTaxasLoja: parseGfoodStoreFeeTable(Array.isArray(configs) ? configs : []),
  };
}

export function getVehicleMaxKm(
  tipoVeiculo: string | null | undefined,
  rules?: Partial<VehicleCoverageLimits>
): number {
  const norm = normalizeDriverVehicleType(tipoVeiculo);
  if (norm === 'BICICLETA') return rules?.veiculoKmBicicleta ?? 2;
  return rules?.veiculoKmMoto ?? 7;
}

export interface DeliveryPricingRules {
  taxaMinimaCliente: number;
  repasseMinimoEntregador: number;
  kmInclusosTaxaMinima: number;
  valorKmExtraCliente: number;
  pctEntregadorKmExtra: number;
  taxaPedidoLoja: number;
}

export const DEFAULT_DELIVERY_PRICING: DeliveryPricingRules = {
  taxaMinimaCliente: 4.9,
  repasseMinimoEntregador: 3.82,
  kmInclusosTaxaMinima: 7,
  valorKmExtraCliente: 0.0,
  pctEntregadorKmExtra: 78,
  taxaPedidoLoja: 0.0,
};

export const PRICING_CONFIG_KEYS: Array<{
  chave: string;
  defaultValor: string;
  label: string;
  hint: string;
}> = [
  {
    chave: 'taxa_entregador_app_pct',
    defaultValor: '22',
    label: '% do entregador para o app',
    hint: 'Percentual descontado da taxa de entrega para o app (padrão 22%, entregador fica com 78%).',
  },
  {
    chave: 'piso_minimo_entregador',
    defaultValor: '5.00',
    label: 'Piso mínimo do entregador (R$)',
    hint: 'Valor mínimo garantido ao entregador por entrega (padrão R$ 5,00; 0 desativa o piso).',
  },
  {
    chave: 'entregador_app_taxa_inicial',
    defaultValor: '4.90',
    label: 'Taxa fixa / inicial de entrega do app (R$)',
    hint: 'Valor pago pelo cliente na entrega pelo app (padrão R$ 4,90 fixo).',
  },
  {
    chave: 'entregador_app_valor_km',
    defaultValor: '0.00',
    label: 'Valor adicional por km no frete do app (R$/km)',
    hint: 'Padrão R$ 0,00 para manter o frete fixo de R$ 4,90.',
  },
  {
    chave: 'taxa_loja_app_pct',
    defaultValor: '4.9',
    label: '% da loja para o app',
    hint: 'Percentual descontado sobre o valor do pedido da loja para o app (padrão 4,9%).',
  },
  {
    chave: 'taxa_servico_entregador_proprio',
    defaultValor: '0.00',
    label: 'Taxa de serviço quando a loja usa entregador próprio (R$)',
    hint: 'Substituída pelas taxas percentuais configuradas no Financeiro do ADM.',
  },
  {
    chave: 'fator_ate_2km_pct',
    defaultValor: '60',
    label: 'Fator percentual para entregas até 2 km (%)',
    hint: 'Editável pelo ADM (padrão 60%). Quando ativado, aplica essa % sobre as taxas até 2 km.',
  },
  {
    chave: 'taxa_devolucao_por_km',
    defaultValor: '0.60',
    label: 'Valor pago ao entregador por km na devolução (R$/km)',
    hint: 'Padrão: R$ 0,60 por km rodado quando cliente não atende em 15 min e há devolução à loja.',
  },
  {
    chave: 'taxa_minima_cliente',
    defaultValor: '4.90',
    label: 'Taxa mínima de entrega (Cliente paga - R$)',
    hint: 'Valor base fixo exibido para o cliente (padrão R$ 4,90).',
  },
  {
    chave: 'repasse_minimo_entregador',
    defaultValor: '3.82',
    label: 'Repasse mínimo do entregador (R$)',
    hint: 'Valor repassado ao entregador por corrida (78% de R$ 4,90 = R$ 3,82).',
  },
  {
    chave: 'km_inclusos_taxa_minima',
    defaultValor: '7',
    label: 'Distância inclusa na taxa mínima (km)',
    hint: 'Até essa quilometragem vale a taxa fixa.',
  },
  {
    chave: 'valor_km_extra_cliente',
    defaultValor: '0.00',
    label: 'Valor por km extra (R$/km)',
    hint: 'Valor por km adicional.',
  },
  {
    chave: 'pct_entregador_km_extra',
    defaultValor: '78',
    label: 'Percentual do entregador no km extra (%)',
    hint: 'Ex: 78% vai para o entregador e 22% fica para o app.',
  },
  {
    chave: 'taxa_pedido_loja',
    defaultValor: '0.00',
    label: 'Taxa padrão fallback por pedido (R$)',
    hint: 'Usada apenas se a faixa não corresponder à tabela BTMFood.',
  },
];

const BTM_PIX_KEY_ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';

export function isEmailLikePixKey(value: string | null | undefined): boolean {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) return false;
  return trimmed.includes('@');
}

export function generateRandomBtmPixKey(): string {
  const randomBlock = (len: number): string => {
    const chars: string[] = [];
    const cryptoApi =
      typeof globalThis !== 'undefined' ? globalThis.crypto : undefined;
    if (cryptoApi && typeof cryptoApi.getRandomValues === 'function') {
      const bytes = new Uint8Array(len);
      cryptoApi.getRandomValues(bytes);
      for (let i = 0; i < len; i += 1) {
        chars.push(BTM_PIX_KEY_ALPHABET[bytes[i] % BTM_PIX_KEY_ALPHABET.length]);
      }
      return chars.join('');
    }
    for (let i = 0; i < len; i += 1) {
      chars.push(
        BTM_PIX_KEY_ALPHABET[
          Math.floor(Math.random() * BTM_PIX_KEY_ALPHABET.length)
        ]
      );
    }
    return chars.join('');
  };
  return `btmfood-${randomBlock(4)}-${randomBlock(4)}-pagamento`;
}

export function sanitizePublicPixKey(
  rawKey?: string | null,
  fallbackKey?: string | null
): string {
  const cleanRaw = String(rawKey ?? '').trim();
  if (cleanRaw && !isEmailLikePixKey(cleanRaw)) {
    return cleanRaw;
  }
  const cleanFallback = String(fallbackKey ?? '').trim();
  if (cleanFallback && !isEmailLikePixKey(cleanFallback)) {
    return cleanFallback;
  }
  return generateRandomBtmPixKey();
}

export const PIX_CONFIG_DEFAULTS = {
  chavePixPlataforma: 'btmfood-8f3k-92md-pagamento',
  nomeRecebedorPix: 'BTMFood Delivery',
  cidadePix: 'BRASIL',
} as const;

export const DISPATCH_CONFIG_DEFAULTS = {
  acceptSeconds: 45,
  pickupMinutes: 10,
  customerWaitMinutes: 15,
} as const;

export interface DispatchTimeoutRules {
  acceptSeconds: number;
  pickupMinutes: number;
  customerWaitMinutes: number;
}

export function parseDispatchTimeoutRules(
  configs: Array<{ chave: string; valor: string }> | undefined | null
): DispatchTimeoutRules {
  const map: Record<string, number> = {};
  for (const c of Array.isArray(configs) ? configs : []) {
    const parsed = Number(String(c.valor).replace(',', '.'));
    if (Number.isFinite(parsed) && parsed > 0) {
      map[c.chave] = parsed;
    }
  }
  const rawAccept =
    map.tempo_aceite_entregador_seg ?? DISPATCH_CONFIG_DEFAULTS.acceptSeconds;
  const rawPickup =
    map.tempo_busca_loja_min ?? DISPATCH_CONFIG_DEFAULTS.pickupMinutes;
  const rawWait =
    map.tempo_espera_cliente_min ?? DISPATCH_CONFIG_DEFAULTS.customerWaitMinutes;

  return {
    acceptSeconds: Math.min(300, Math.max(10, Math.round(rawAccept))),
    pickupMinutes: Math.min(60, Math.max(1, Math.round(rawPickup))),
    customerWaitMinutes: Math.min(60, Math.max(1, Math.round(rawWait))),
  };
}

export const PLATFORM_CONFIG_KEYS: Array<{
  chave: string;
  defaultValor: string;
  label: string;
  hint: string;
}> = [
  ...PRICING_CONFIG_KEYS,
  {
    chave: 'aplicar_fator_ate_2km',
    defaultValor: 'false',
    label: 'Aplicar fator % até 2 km automaticamente sobre a coluna Até 5 km',
    hint: 'true ou false. Se true, taxa até 2 km = % configurada da taxa até 5 km.',
  },
  {
    chave: 'raio_cliente_padrao_km',
    defaultValor: '7',
    label: 'Raio de exibição para clientes fora de capitais (km)',
    hint: 'Padrão: 7 km.',
  },
  {
    chave: 'raio_cliente_capital_km',
    defaultValor: '10',
    label: 'Raio de exibição para clientes em capitais (km)',
    hint: 'Padrão: 10 km.',
  },
  {
    chave: 'limite_peso_supermercado_kg',
    defaultValor: '7',
    label: 'Limite de peso em supermercado com entregador do BTMFood (kg)',
    hint: 'Padrão: 7 kg. Editável pelo ADM.',
  },
  {
    chave: 'categorias_limite_peso',
    defaultValor: 'Supermercado',
    label: 'Categorias com trava de peso (separadas por vírgula)',
    hint: 'Não se aplica a Lanchonete, Restaurante e Farmácia por padrão.',
  },
  {
    chave: 'veiculo_km_bicicleta',
    defaultValor: '2',
    label: 'Distância máxima da loja — Bicicleta (km)',
    hint: 'Padrão: 2 km via GPS.',
  },
  {
    chave: 'veiculo_km_moto',
    defaultValor: '7',
    label: 'Distância máxima da loja — Moto (km)',
    hint: 'Padrão: 7 km via GPS.',
  },
  {
    chave: 'valor_min_parcelamento_cartao',
    defaultValor: '50.00',
    label: 'Valor mínimo para compra dividida no cartão (R$)',
    hint: 'Padrão: R$ 50,00 (cliente paga os juros).',
  },
  {
    chave: 'link_cobranca_mercadopago',
    defaultValor: '',
    label: 'Link de cobrança do Mercado Pago (Cartão / Parcelamento)',
    hint: 'Link oficial configurável pelo ADM para pagamentos no cartão.',
  },
  {
    chave: 'chovendo_agora',
    defaultValor: 'false',
    label: 'Alerta climático: está chovendo agora? (true / false)',
    hint: 'Se true, bloqueia pedidos para cliente em estrada de chão fora de capital.',
  },
  {
    chave: 'loja_entregador_url',
    defaultValor: '',
    label: 'Link da Loja do Entregador (deixe vazio para exibir "Em breve")',
    hint: 'Exibido no botão inferior do app do entregador.',
  },
  {
    chave: 'transito_mensagens_ativo',
    defaultValor: 'true',
    label: 'Exibir mensagens de educação no trânsito no App Entregador (true / false)',
    hint: 'Liga ou desliga a faixa de mensagens passando na parte inferior do App Entregador.',
  },
  {
    chave: 'transito_mensagens_lista',
    defaultValor: DEFAULT_TRANSITO_MENSAGENS.join('\n'),
    label: 'Mensagens de educação no trânsito para motoqueiros (1 por linha)',
    hint: 'Mensagens exibidas em movimento contínuo na parte inferior do App Entregador.',
  },
  {
    chave: 'tabela_taxas_loja_json',
    defaultValor: JSON.stringify(DEFAULT_GFOOD_STORE_FEE_TABLE),
    label: 'JSON da Tabela de Taxa BTMFood',
    hint: 'Tabela editável de faixas de valor x distância.',
  },
  {
    chave: 'tempo_aceite_entregador_seg',
    defaultValor: String(DISPATCH_CONFIG_DEFAULTS.acceptSeconds),
    label: 'Tempo para o entregador aceitar o pedido (segundos)',
    hint: 'Se não aceitar dentro desse prazo, passa automaticamente para o próximo entregador.',
  },
  {
    chave: 'tempo_busca_loja_min',
    defaultValor: String(DISPATCH_CONFIG_DEFAULTS.pickupMinutes),
    label: 'Tempo máximo para buscar na loja após aceitar (minutos)',
    hint: 'Padrão: 10 min. Se aceitar e não coletar a tempo, vai para outro entregador.',
  },
  {
    chave: 'tempo_espera_cliente_min',
    defaultValor: String(DISPATCH_CONFIG_DEFAULTS.customerWaitMinutes),
    label: 'Tempo de espera no endereço do cliente (minutos)',
    hint: 'Padrão: 15 min. Após esse prazo sem localizar o cliente, inicia devolução.',
  },
  {
    chave: 'chave_pix_plataforma',
    defaultValor: PIX_CONFIG_DEFAULTS.chavePixPlataforma,
    label: 'Chave PIX aleatória do BTMFood',
    hint: 'Chave aleatória gerada pelo app para pagamentos PIX (nunca exibe e-mail pessoal).',
  },
  {
    chave: 'nome_recebedor_pix',
    defaultValor: PIX_CONFIG_DEFAULTS.nomeRecebedorPix,
    label: 'Nome do recebedor no PIX',
    hint: 'Nome exibido no comprovante e no QR Code PIX (sem e-mail pessoal).',
  },
];

export function getPlatformPixConfig(
  configs: Array<{ chave: string; valor: string }> | undefined | null
): { chavePix: string; nomeRecebedor: string; cidade: string } {
  const map: Record<string, string> = {};
  for (const c of Array.isArray(configs) ? configs : []) {
    map[c.chave] = c.valor;
  }
  const rawNome = (map.nome_recebedor_pix ?? '').trim();
  const safeNome =
    rawNome && !isEmailLikePixKey(rawNome)
      ? rawNome
      : PIX_CONFIG_DEFAULTS.nomeRecebedorPix;
  return {
    chavePix: sanitizePublicPixKey(
      map.chave_pix_plataforma,
      PIX_CONFIG_DEFAULTS.chavePixPlataforma
    ),
    nomeRecebedor: safeNome,
    cidade: PIX_CONFIG_DEFAULTS.cidadePix,
  };
}

export function formatOrderStatusLabel(
  status: string,
  pedido?: Pick<
    Pedido,
    'coletadoLojaEm' | 'chegouLojaEm' | 'entregadorOrigem' | 'tipoEntrega'
  > | null
): string {
  switch (status) {
    case 'AGUARDANDO_CONFIRMACAO':
      return 'Aguardando pagamento';
    case 'NOVO':
      return pedido?.tipoEntrega === 'RETIRADA'
        ? 'Aguardando confirmação da loja'
        : 'Pagamento Aprovado';
    case 'ACEITO':
      return pedido?.tipoEntrega === 'RETIRADA'
        ? 'Confirmado pela loja · Preparando'
        : 'Preparando o pedido';
    case 'PRONTO':
      return pedido?.tipoEntrega === 'RETIRADA'
        ? 'Pronto para retirada na loja'
        : 'Pronto para coleta';
    case 'AGUARDANDO_ENTREGADOR':
      return 'Aguardando Entregador';
    case 'EM_ENTREGA':
      if (pedido) {
        if (pedido.entregadorOrigem === 'PROPRIO') {
          return 'Saiu para entrega (Entregador próprio)';
        }
        if (pedido.coletadoLojaEm) {
          return 'Entregador saiu para entrega';
        }
        if (pedido.chegouLojaEm) {
          return 'Entregador na loja (aguardando retirada)';
        }
        return 'Entregador indo buscar na loja';
      }
      return 'Entregador saiu para entrega';
    case 'ENTREGUE':
      return pedido?.tipoEntrega === 'RETIRADA' ? 'Retirado na loja' : 'Entregue';
    case 'DEVOLVIDO':
      return 'Devolvido à loja';
    case 'NAO_DEVOLVIDO':
      return 'Não devolvido';
    case 'CANCELADO':
      return 'Cancelado';
    case 'REEMBOLSADO':
      return 'Cancelado e Reembolsado';
    default:
      return status;
  }
}

function emvTag(id: string, value: string): string {
  const len = String(value.length).padStart(2, '0');
  return `${id}${len}${value}`;
}

function sanitizeAscii(text: string, maxLen: number): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9 .\-@/]/g, '')
    .trim()
    .slice(0, maxLen);
}

function crc16Ccitt(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i += 1) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j += 1) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function generatePixBrCode(params: {
  chavePix: string;
  valor: number;
  nomeRecebedor?: string;
  cidade?: string;
  txId?: string;
}): string {
  const chave = sanitizePublicPixKey(
    params.chavePix,
    PIX_CONFIG_DEFAULTS.chavePixPlataforma
  );
  const rawNome = String(params.nomeRecebedor ?? '').trim();
  const safeNomeSource =
    rawNome && !isEmailLikePixKey(rawNome)
      ? rawNome
      : PIX_CONFIG_DEFAULTS.nomeRecebedorPix;
  const nome = sanitizeAscii(safeNomeSource, 25).replace(/@/g, '') || 'BTMFOOD';
  const cidade =
    sanitizeAscii(params.cidade || PIX_CONFIG_DEFAULTS.cidadePix, 15)
      .replace(/@/g, '')
      .toUpperCase() || 'BRASIL';
  const txId =
    sanitizeAscii(params.txId || 'BTMFOOD', 25)
      .replace(/[@\s]+/g, '') || 'BTMFOOD';

  const merchantAccount =
    emvTag('00', 'BR.GOV.BCB.PIX') + emvTag('01', chave.slice(0, 77));

  const amountValue =
    Number.isFinite(params.valor) && params.valor > 0
      ? params.valor.toFixed(2)
      : '';

  const payloadWithoutCrc =
    emvTag('00', '01') +
    emvTag('26', merchantAccount) +
    emvTag('52', '0000') +
    emvTag('53', '986') +
    (amountValue ? emvTag('54', amountValue) : '') +
    emvTag('58', 'BR') +
    emvTag('59', nome) +
    emvTag('60', cidade) +
    emvTag('62', emvTag('05', txId)) +
    '6304';

  return `${payloadWithoutCrc}${crc16Ccitt(payloadWithoutCrc)}`;
}

export function parseDeliveryPricingRules(
  configs: Array<{ chave: string; valor: string }> | undefined | null
): DeliveryPricingRules {
  const map: Record<string, number> = {};
  for (const c of Array.isArray(configs) ? configs : []) {
    const parsed = Number(String(c.valor).replace(',', '.'));
    if (Number.isFinite(parsed) && parsed >= 0) {
      map[c.chave] = parsed;
    }
  }
  return {
    taxaMinimaCliente:
      map.taxa_minima_cliente ?? DEFAULT_DELIVERY_PRICING.taxaMinimaCliente,
    repasseMinimoEntregador:
      map.repasse_minimo_entregador ??
      DEFAULT_DELIVERY_PRICING.repasseMinimoEntregador,
    kmInclusosTaxaMinima:
      map.km_inclusos_taxa_minima ??
      DEFAULT_DELIVERY_PRICING.kmInclusosTaxaMinima,
    valorKmExtraCliente:
      map.valor_km_extra_cliente ??
      DEFAULT_DELIVERY_PRICING.valorKmExtraCliente,
    pctEntregadorKmExtra: Math.min(
      100,
      Math.max(
        0,
        map.pct_entregador_km_extra ??
          DEFAULT_DELIVERY_PRICING.pctEntregadorKmExtra
      )
    ),
    taxaPedidoLoja:
      map.taxa_servico_entregador_proprio ??
      map.taxa_pedido_loja ??
      DEFAULT_DELIVERY_PRICING.taxaPedidoLoja,
  };
}

export function calculateStoreFeeCents(params: {
  subtotalCents: number;
  distanciaKm?: number;
  tipoEntrega?: TipoEntrega;
  entregadorOrigem?: EntregadorOrigem;
  mensalista?: boolean;
  platformRules?: GfoodPlatformRules;
}): number {
  const { subtotalCents, platformRules } = params;
  if (subtotalCents <= 0) return 0;
  const taxaLojaPct = Math.min(
    100,
    Math.max(
      0,
      Number.isFinite(platformRules?.taxaLojaAppPct)
        ? Number(platformRules?.taxaLojaAppPct)
        : DEFAULT_TAXA_LOJA_APP_PCT
    )
  );
  return Math.round((subtotalCents * taxaLojaPct) / 100);
}

export interface DeliveryFeeTierCents {
  maxKm: number;
  label: string;
  entregadorCents: number;
  appCents: number;
  totalCents: number;
}

export const DELIVERY_FEE_TIERS_CENTS: DeliveryFeeTierCents[] = [
  { maxKm: 0.5, label: '500m', entregadorCents: 350, appCents: 49, totalCents: 399 },
  { maxKm: 1.0, label: '1km', entregadorCents: 400, appCents: 49, totalCents: 449 },
  { maxKm: 1.5, label: '1.5km', entregadorCents: 450, appCents: 49, totalCents: 499 },
  { maxKm: 2.0, label: '2km', entregadorCents: 500, appCents: 99, totalCents: 599 },
  { maxKm: 2.5, label: '2.5km', entregadorCents: 550, appCents: 99, totalCents: 649 },
  { maxKm: 3.0, label: '3km', entregadorCents: 600, appCents: 99, totalCents: 699 },
  { maxKm: 3.5, label: '3.5km', entregadorCents: 650, appCents: 149, totalCents: 799 },
  { maxKm: 4.0, label: '4km', entregadorCents: 700, appCents: 149, totalCents: 849 },
  { maxKm: 4.5, label: '4.5km', entregadorCents: 750, appCents: 149, totalCents: 899 },
  { maxKm: 5.0, label: '5km', entregadorCents: 800, appCents: 199, totalCents: 999 },
  { maxKm: 5.5, label: '5.5km', entregadorCents: 850, appCents: 199, totalCents: 1049 },
  { maxKm: 6.0, label: '6km', entregadorCents: 900, appCents: 199, totalCents: 1099 },
  { maxKm: 6.5, label: '6.5km', entregadorCents: 950, appCents: 249, totalCents: 1199 },
  { maxKm: 7.0, label: '7km', entregadorCents: 1000, appCents: 249, totalCents: 1249 },
  { maxKm: 7.5, label: '7.5km', entregadorCents: 1050, appCents: 249, totalCents: 1299 },
  { maxKm: 8.0, label: '8km', entregadorCents: 1100, appCents: 299, totalCents: 1399 },
  { maxKm: 8.5, label: '8.5km', entregadorCents: 1150, appCents: 299, totalCents: 1449 },
  { maxKm: 9.0, label: '9km', entregadorCents: 1200, appCents: 299, totalCents: 1499 },
  { maxKm: 9.5, label: '9.5km', entregadorCents: 1250, appCents: 349, totalCents: 1599 },
  { maxKm: 10.0, label: '10km', entregadorCents: 1300, appCents: 349, totalCents: 1649 },
  { maxKm: 10.5, label: '10.5km', entregadorCents: 1350, appCents: 349, totalCents: 1699 },
  { maxKm: 11.0, label: '11km', entregadorCents: 1400, appCents: 399, totalCents: 1799 },
  { maxKm: 11.5, label: '11.5km', entregadorCents: 1450, appCents: 399, totalCents: 1849 },
  { maxKm: 12.0, label: '12km', entregadorCents: 1500, appCents: 399, totalCents: 1899 },
  { maxKm: 12.5, label: '12.5km', entregadorCents: 1550, appCents: 449, totalCents: 1999 },
  { maxKm: 13.0, label: '13km', entregadorCents: 1600, appCents: 449, totalCents: 2049 },
  { maxKm: 13.5, label: '13.5km', entregadorCents: 1650, appCents: 449, totalCents: 2099 },
  { maxKm: 14.0, label: '14km', entregadorCents: 1700, appCents: 499, totalCents: 2199 },
  { maxKm: 14.5, label: '14.5km', entregadorCents: 1750, appCents: 499, totalCents: 2249 },
  { maxKm: 15.0, label: '15km', entregadorCents: 1800, appCents: 499, totalCents: 2299 },
];

export function getDeliveryFeeFromTableCents(
  distanciaKm: number,
  maxAllowedKm = MAX_DELIVERY_DISTANCE_KM
): {
  foraAreaEntrega: boolean;
  tierLabel: string;
  entregadorCents: number;
  appCents: number;
  totalCents: number;
} {
  const safeDist = Math.max(0, Number.isFinite(distanciaKm) ? distanciaKm : 0);
  if (safeDist > maxAllowedKm) {
    return {
      foraAreaEntrega: true,
      tierLabel: `Acima de ${maxAllowedKm}km`,
      entregadorCents: 0,
      appCents: 0,
      totalCents: 0,
    };
  }
  const matched =
    DELIVERY_FEE_TIERS_CENTS.find((tier) => safeDist <= tier.maxKm) ??
    DELIVERY_FEE_TIERS_CENTS[DELIVERY_FEE_TIERS_CENTS.length - 1];
  return {
    foraAreaEntrega: false,
    tierLabel: matched.label,
    entregadorCents: matched.entregadorCents,
    appCents: matched.appCents,
    totalCents: matched.totalCents,
  };
}

export interface OrderPricingBreakdown {
  distanciaKm: number;
  kmExtras: number;
  foraAreaEntrega: boolean;
  subtotal: number;
  taxaEntregaCliente: number;
  descontoCupom: number;
  valorTotalCliente: number;
  valorEntregador: number;
  taxaPedidoLoja: number;
  valorLoja: number;
  ganhoAppEntrega: number;
  ganhoAppTotal: number;
}

function roundMoney(v: number): number {
  return Math.round((Number.isFinite(v) ? v : 0) * 100) / 100;
}

export function toCents(v: number | string | null | undefined): number {
  if (typeof v === 'number') {
    if (!Number.isFinite(v)) return 0;
    return Math.round(v * 100);
  }
  const raw = String(v ?? '')
    .trim()
    .replace(/R\$/gi, '')
    .replace(/\s+/g, '');
  if (!raw) return 0;
  let normalized = raw;
  if (normalized.includes(',') && normalized.includes('.')) {
    normalized = normalized.replace(/\./g, '').replace(',', '.');
  } else if (normalized.includes(',')) {
    normalized = normalized.replace(',', '.');
  }
  const num = Number(normalized);
  if (!Number.isFinite(num)) return 0;
  return Math.round(num * 100);
}

export function fromCents(cents: number): number {
  return Math.round(cents) / 100;
}

// Taxas de parcelamento do cartão (1x sem juros; 2x a 12x com juros embutidos no total)
export const CARD_INSTALLMENT_RATES: ReadonlyArray<{
  parcelas: number;
  rate: number;
}> = [
  { parcelas: 1, rate: 0 },
  { parcelas: 2, rate: 0.05 },
  { parcelas: 3, rate: 0.0694 },
  { parcelas: 4, rate: 0.0871 },
  { parcelas: 5, rate: 0.1057 },
  { parcelas: 6, rate: 0.1237 },
  { parcelas: 7, rate: 0.1419 },
  { parcelas: 8, rate: 0.1597 },
  { parcelas: 9, rate: 0.1774 },
  { parcelas: 10, rate: 0.195 },
  { parcelas: 11, rate: 0.2123 },
  { parcelas: 12, rate: 0.2295 },
];

export function getMaxCardInstallmentsForAmount(
  amount: number,
  minInstallmentAmount = 50
): number {
  const safeAmount = Math.max(0, Number(amount) || 0);
  const safeMin = Math.max(1, Number(minInstallmentAmount) || 50);
  if (safeAmount < safeMin) return 1;
  if (safeAmount <= 200) return 3;
  if (safeAmount <= 400) return 4;
  return CARD_INSTALLMENT_RATES[CARD_INSTALLMENT_RATES.length - 1]?.parcelas ?? 12;
}

export function computeCardInstallmentDetails(
  baseTotal: number,
  parcelas: number,
  minInstallmentAmount = 50
): {
  parcelas: number;
  totalComJuros: number;
  valorParcela: number;
  juros: number;
} {
  const safeBase = Math.max(0, Number(baseTotal) || 0);
  const maxAllowed = getMaxCardInstallmentsForAmount(
    safeBase,
    minInstallmentAmount
  );
  const clampedParcelas = Math.max(
    1,
    Math.min(maxAllowed, Math.floor(Number(parcelas) || 1))
  );
  const entry =
    CARD_INSTALLMENT_RATES.find((item) => item.parcelas === clampedParcelas) ??
    CARD_INSTALLMENT_RATES[0];
  if (entry.parcelas <= 1 || safeBase <= 0) {
    const rounded = Math.round(safeBase * 100) / 100;
    return {
      parcelas: 1,
      totalComJuros: rounded,
      valorParcela: rounded,
      juros: 0,
    };
  }
  const totalComJuros = Math.round(safeBase * (1 + entry.rate) * 100) / 100;
  const valorParcela = Math.round((totalComJuros / entry.parcelas) * 100) / 100;
  const juros = Math.max(0, Math.round((totalComJuros - safeBase) * 100) / 100);
  return {
    parcelas: entry.parcelas,
    totalComJuros,
    valorParcela,
    juros,
  };
}

export function calculateDriverDeliverySplitCents(params: {
  freteCents: number;
  taxaEntregadorAppPct: number;
  pisoMinimoEntregador: number;
}): {
  valorEntregadorCents: number;
  ganhoAppEntregaCents: number;
  pisoAplicado: boolean;
} {
  const freteCents = Math.max(0, Math.round(params.freteCents));
  if (freteCents <= 0) {
    return { valorEntregadorCents: 0, ganhoAppEntregaCents: 0, pisoAplicado: false };
  }
  const pct = Math.min(
    100,
    Math.max(
      0,
      Number.isFinite(params.taxaEntregadorAppPct) ? params.taxaEntregadorAppPct : 0
    )
  );
  const pisoCents = Math.max(
    0,
    toCents(
      Number.isFinite(params.pisoMinimoEntregador) ? params.pisoMinimoEntregador : 0
    )
  );
  const pctAppCutCents = Math.round((freteCents * pct) / 100);
  const pctDriverCents = Math.max(0, freteCents - pctAppCutCents);
  const pisoAplicado = pisoCents > 0 && pisoCents > pctDriverCents;
  const valorEntregadorCents = Math.max(pisoCents, pctDriverCents);
  const ganhoAppEntregaCents = Math.max(0, freteCents - valorEntregadorCents);
  return { valorEntregadorCents, ganhoAppEntregaCents, pisoAplicado };
}

export function calculateOrderPricing(params: {
  subtotal: number;
  distanciaKm: number;
  rules: DeliveryPricingRules;
  platformRules?: GfoodPlatformRules;
  maxAllowedKm?: number;
  tipoEntrega?: TipoEntrega;
  entregadorOrigem?: EntregadorOrigem;
  descontoCupom?: number;
  mensalista?: boolean;
  isAguaEGas?: boolean;
  isDeliveryOwnDriver?: boolean;
  customDeliveryFeeMode?: LojaTaxaEntregaModo;
  customDeliveryFeeValue?: number;
  valorInicialFrete?: number;
  valorPorKmFrete?: number;
  freteGratisAcima?: number | null;
}): OrderPricingBreakdown {
  const {
    subtotal,
    distanciaKm,
    platformRules,
    maxAllowedKm = MAX_DELIVERY_DISTANCE_KM,
    tipoEntrega = 'ENTREGA',
    entregadorOrigem = 'APP',
    descontoCupom = 0,
    mensalista = false,
    isAguaEGas = false,
    isDeliveryOwnDriver = false,
    customDeliveryFeeMode = 'FIXO',
    customDeliveryFeeValue = 0,
    valorInicialFrete,
    valorPorKmFrete = 0,
    freteGratisAcima = null,
  } = params;
  const subtotalCents = Math.max(0, toCents(subtotal));
  const safeDist = Number.isFinite(Number(distanciaKm))
    ? Math.max(0, roundMoney(Number(distanciaKm)))
    : 0;
  const isPickup = tipoEntrega === 'RETIRADA';
  const freteGratisAcimaCents =
    freteGratisAcima !== null &&
    freteGratisAcima !== undefined &&
    Number.isFinite(Number(freteGratisAcima)) &&
    Number(freteGratisAcima) > 0
      ? toCents(freteGratisAcima)
      : 0;
  const qualifiesFreeShipping =
    !isPickup && freteGratisAcimaCents > 0 && subtotalCents >= freteGratisAcimaCents;

  // Mantém suporte apenas a leitura/cálculo de pedidos históricos antigos (entregadorOrigem === 'PROPRIO').
  // Novos pedidos sempre entram como entregadorOrigem === 'APP'.
  if (entregadorOrigem === 'PROPRIO' && !isAguaEGas && !isDeliveryOwnDriver) {
    const resolvedInicial =
      valorInicialFrete !== undefined && Number.isFinite(Number(valorInicialFrete))
        ? Math.max(0, Number(valorInicialFrete))
        : customDeliveryFeeMode !== 'PERCENTUAL' &&
          Number.isFinite(Number(customDeliveryFeeValue))
        ? Math.max(0, Number(customDeliveryFeeValue))
        : 0;
    const resolvedPorKm = Number.isFinite(Number(valorPorKmFrete))
      ? Math.max(0, Number(valorPorKmFrete))
      : 0;
    const freteTotalReais = roundMoney(resolvedInicial + safeDist * resolvedPorKm);
    const taxaEntregaCents =
      isPickup || qualifiesFreeShipping ? 0 : Math.max(0, toCents(freteTotalReais));
    const grossTotalCents = subtotalCents + taxaEntregaCents;
    const descontoCents = Math.min(
      grossTotalCents,
      Math.max(0, toCents(descontoCupom))
    );
    const valorTotalCents = Math.max(
      0,
      subtotalCents + taxaEntregaCents - descontoCents
    );
    const commissionPct = Math.min(
      100,
      Math.max(
        0,
        Number.isFinite(platformRules?.taxaLojaAppPct)
          ? Number(platformRules?.taxaLojaAppPct)
          : DELIVERY_OWN_DRIVER_COMMISSION_PCT
      )
    );
    const taxaPedidoLojaCents = Math.round(
      (subtotalCents * commissionPct) / 100
    );
    const ganhoAppEntregaCents = 0;
    const valorEntregadorCents = 0;
    const cupomAbsorvidoAppCents = Math.min(taxaPedidoLojaCents, descontoCents);
    const ganhoAppTotalCents = Math.max(
      0,
      taxaPedidoLojaCents - cupomAbsorvidoAppCents
    );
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
      ganhoAppTotal: fromCents(ganhoAppTotalCents),
    };
  }

  const effectiveMaxAllowedKm =
    params.maxAllowedKm !== undefined && Number.isFinite(Number(params.maxAllowedKm))
      ? Math.max(1, Number(params.maxAllowedKm))
      : platformRules && Number.isFinite(Number(platformRules.coberturaEntregaKm))
      ? Math.max(1, Number(platformRules.coberturaEntregaKm))
      : maxAllowedKm;

  const resolvedAppTaxaInicial =
    platformRules && Number.isFinite(Number(platformRules.entregadorAppTaxaInicial))
      ? Math.max(0, Number(platformRules.entregadorAppTaxaInicial))
      : DEFAULT_ENTREGADOR_APP_TAXA_INICIAL;
  const resolvedAppValorKm =
    platformRules && Number.isFinite(Number(platformRules.entregadorAppValorKm))
      ? Math.max(0, Number(platformRules.entregadorAppValorKm))
      : DEFAULT_ENTREGADOR_APP_VALOR_KM;

  const isOutOfRange = !isPickup && safeDist > effectiveMaxAllowedKm;
  const appDeliveryTotalCents =
    isPickup || isOutOfRange
      ? 0
      : Math.max(
          0,
          toCents(roundMoney(resolvedAppTaxaInicial + safeDist * resolvedAppValorKm))
        );
  const feeLookup = {
    foraAreaEntrega: isOutOfRange,
    tierLabel: isPickup
      ? 'Retirada'
      : isOutOfRange
      ? `Acima de ${effectiveMaxAllowedKm}km`
      : `${safeDist.toFixed(1)}km`,
    totalCents: appDeliveryTotalCents,
  };

  const freteRealCents =
    isPickup || feeLookup.foraAreaEntrega ? 0 : feeLookup.totalCents;
  const taxaEntregaCents = qualifiesFreeShipping ? 0 : freteRealCents;
  const freteSubsidiadoLojaCents = qualifiesFreeShipping ? freteRealCents : 0;

  const taxaEntregadorAppPct = Math.min(
    100,
    Math.max(
      0,
      Number.isFinite(platformRules?.taxaEntregadorAppPct)
        ? Number(platformRules?.taxaEntregadorAppPct)
        : DEFAULT_TAXA_ENTREGADOR_APP_PCT
    )
  );
  const pisoMinimoEntregador = Math.max(
    0,
    Number.isFinite(platformRules?.pisoMinimoEntregador)
      ? Number(platformRules?.pisoMinimoEntregador)
      : DEFAULT_PISO_MINIMO_ENTREGADOR
  );

  let valorEntregadorCents = 0;
  let ganhoAppEntregaCents = 0;
  const taxaPedidoLojaCents = calculateStoreFeeCents({
    subtotalCents,
    distanciaKm: safeDist,
    tipoEntrega,
    entregadorOrigem,
    mensalista,
    platformRules,
  });

  // Mesmo com Frete Grátis promocional da loja, o entregador do app recebe seu frete real
  // (o subsídio do frete grátis sai da parte da loja que ativou a promoção, nunca zerando o entregador).
  if (isPickup || feeLookup.foraAreaEntrega || freteRealCents <= 0) {
    valorEntregadorCents = 0;
    ganhoAppEntregaCents = 0;
  } else {
    const driverSplit = calculateDriverDeliverySplitCents({
      freteCents: freteRealCents,
      taxaEntregadorAppPct,
      pisoMinimoEntregador,
    });
    valorEntregadorCents = driverSplit.valorEntregadorCents;
    ganhoAppEntregaCents = driverSplit.ganhoAppEntregaCents;
  }

  const pisoSubsidioCents = Math.max(0, valorEntregadorCents - freteRealCents);

  const grossTotalCents = subtotalCents + taxaEntregaCents;
  // Proteção contra prejuízo: cupom nunca pode zerar o repasse devido ao entregador do app
  const maxCouponAllowedCents =
    valorEntregadorCents > 0
      ? Math.max(0, grossTotalCents - valorEntregadorCents)
      : grossTotalCents;
  const descontoCents = Math.min(
    maxCouponAllowedCents,
    Math.max(0, toCents(descontoCupom))
  );
  const valorTotalCents = Math.max(0, grossTotalCents - descontoCents);

  // Distribuição contábil exata (Zero Prejuízo):
  // 1) Subsídio de Frete Grátis sai primeiro do repasse bruto da loja.
  // 2) Cupom sai primeiro do ganho bruto do app; eventual excedente abate do repasse da loja.
  // 3) Quando o piso mínimo supera o frete, a plataforma absorve a diferença sem descontar da loja.
  // 4) Garante SEMPRE: valorLoja + valorEntregador + ganhoAppTotal === valorTotalCliente (0 centavo de diferença).
  const valorLojaBrutoCents = Math.max(0, subtotalCents - taxaPedidoLojaCents);
  const subsidioCobertoLojaCents = Math.min(
    valorLojaBrutoCents,
    freteSubsidiadoLojaCents
  );
  const subsidioExcedenteCents = Math.max(
    0,
    freteSubsidiadoLojaCents - subsidioCobertoLojaCents
  );
  const ganhoAppBrutoCents = ganhoAppEntregaCents + taxaPedidoLojaCents;
  const deducaoAppSemPisoCents = Math.min(
    ganhoAppBrutoCents,
    descontoCents + subsidioExcedenteCents
  );
  const ganhoAppAposCupomCents = Math.max(
    0,
    ganhoAppBrutoCents - deducaoAppSemPisoCents
  );
  const deducaoPisoAppCents = Math.min(ganhoAppAposCupomCents, pisoSubsidioCents);
  const ganhoAppTotalCents = Math.max(
    0,
    ganhoAppAposCupomCents - deducaoPisoAppCents
  );
  const cupomExcedenteCents = Math.max(
    0,
    descontoCents + subsidioExcedenteCents - deducaoAppSemPisoCents
  );
  let valorLojaCents = Math.max(
    0,
    valorLojaBrutoCents - subsidioCobertoLojaCents - cupomExcedenteCents
  );

  const somaSplitCents =
    valorLojaCents + valorEntregadorCents + ganhoAppTotalCents;
  if (pisoSubsidioCents === 0 && somaSplitCents > valorTotalCents) {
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
      ganhoAppTotal: fromCents(nextApp),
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
    ganhoAppTotal: fromCents(ganhoAppTotalCents),
  };
}

export interface CustomerStoreFreightInfo {
  valorFrete: number;
  isGratis: boolean;
  isRetirada: boolean;
  foraAreaEntrega: boolean;
  distanciaKm: number;
  freteGratisAcimaDe: number | null;
  freteGratisAcimaLabel: string | null;
  labelCurta: string;
  labelLinha: string;
}

/**
 * Calcula o frete real de uma loja para o endereço atual do cliente usando
 * exatamente a configuração de Entrega e Frete da loja e as regras da plataforma.
 */
export function calculateCustomerStoreFreight(params: {
  loja: Loja | null | undefined;
  distanciaKm: number;
  rules: DeliveryPricingRules;
  platformRules?: GfoodPlatformRules;
  tipoEntrega?: TipoEntrega;
  subtotal?: number;
}): CustomerStoreFreightInfo {
  const {
    loja,
    distanciaKm,
    rules,
    platformRules,
    tipoEntrega = 'ENTREGA',
    subtotal = 0,
  } = params;
  const safeDist = Number.isFinite(distanciaKm)
    ? Math.max(0, roundMoney(distanciaKm))
    : 0;
  const isRetirada = tipoEntrega === 'RETIRADA' || Boolean(loja?.somenteRetirada);

  const rawFreteGratisAcima =
    loja?.freteGratisAcima !== undefined &&
    loja?.freteGratisAcima !== null &&
    Number.isFinite(Number(loja.freteGratisAcima)) &&
    Number(loja.freteGratisAcima) > 0
      ? roundMoney(Number(loja.freteGratisAcima))
      : null;

  if (!loja) {
    return {
      valorFrete: 0,
      isGratis: true,
      isRetirada,
      foraAreaEntrega: false,
      distanciaKm: safeDist,
      freteGratisAcimaDe: null,
      freteGratisAcimaLabel: null,
      labelCurta: isRetirada ? 'Retirada: Grátis' : 'Frete Grátis',
      labelLinha: isRetirada ? 'Retirada: Grátis' : 'Frete: GRÁTIS',
    };
  }

  if (isRetirada) {
    return {
      valorFrete: 0,
      isGratis: true,
      isRetirada: true,
      foraAreaEntrega: false,
      distanciaKm: safeDist,
      freteGratisAcimaDe: null,
      freteGratisAcimaLabel: null,
      labelCurta: 'Retirada: Grátis',
      labelLinha: 'Retirada: Grátis',
    };
  }

  const lojaCoverageKm = getEffectiveLojaCoverageKm(loja, platformRules);
  const pricing = calculateOrderPricing({
    subtotal: Math.max(0, Number(subtotal) || 0),
    distanciaKm: safeDist,
    rules,
    platformRules,
    maxAllowedKm: lojaCoverageKm,
    tipoEntrega: 'ENTREGA',
    entregadorOrigem: 'APP',
    mensalista: Boolean(loja.planoMensalista),
  });

  const qualifiesForFreeShipping = Boolean(
    rawFreteGratisAcima && subtotal >= rawFreteGratisAcima
  );
  const valorFrete = qualifiesForFreeShipping
    ? 0
    : Math.max(0, roundMoney(pricing.taxaEntregaCliente));
  const isGratis = !pricing.foraAreaEntrega && valorFrete <= 0;
  const freteGratisAcimaLabel =
    rawFreteGratisAcima && !qualifiesForFreeShipping
      ? `Frete Grátis acima de ${formatBRL(rawFreteGratisAcima)}`
      : null;

  const labelCurta = pricing.foraAreaEntrega
    ? 'Fora da área · Retirada: Grátis'
    : isGratis
    ? 'Frete Grátis'
    : `Frete ${formatBRL(valorFrete)}`;
  const labelLinha = pricing.foraAreaEntrega
    ? 'Fora da área de entrega'
    : isGratis
    ? 'Frete: GRÁTIS'
    : `Frete: ${formatBRL(valorFrete)}`;

  return {
    valorFrete,
    isGratis,
    isRetirada: false,
    foraAreaEntrega: pricing.foraAreaEntrega,
    distanciaKm: safeDist,
    freteGratisAcimaDe: rawFreteGratisAcima,
    freteGratisAcimaLabel,
    labelCurta,
    labelLinha,
  };
}

export interface Registro {
  id: number;
  tipo: string;
  admNome?: string;
  descricao: string;
  valor: string | null;
  createdAt: string;
}

export interface Configuracao {
  id: number;
  chave: string;
  valor: string;
  updatedAt: string;
}

export interface ChamadoSuporte {
  id: number;
  origem: 'ENTREGADOR' | 'LOJA' | 'CLIENTE';
  uid?: string;
  remetenteNome: string;
  assunto: string;
  mensagem: string;
  status: 'ABERTO' | 'EM_ATENDIMENTO' | 'RESOLVIDO';
  respostaAdm: string;
  createdAt: string;
}

export interface BootstrapData {
  ambiente?: 'PRODUÇÃO' | 'DESENVOLVIMENTO';
  maintenanceMode?: boolean;
  lojas: Loja[];
  entregadores: Entregador[];
  entregadorLogins: EntregadorLoginRecord[];
  clientes: Cliente[];
  colaboradores: Colaborador[];
  pedidos: Pedido[];
  pedidoMensagens: PedidoMensagem[];
  cupons: Cupom[];
  notificacoes: Notificacao[];
  feedbacks: FeedbackItem[];
  socios: Socio[];
  registros: Registro[];
  configuracoes: Configuracao[];
  chamadosSuporte: ChamadoSuporte[];
}

export function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export interface ProximityCandidate {
  entregador: Entregador;
  distanciaKm: number;
  maxKm: number;
  vehicleType?: DriverVehicleType;
  vehicleMaxKm?: number;
}

export function hasValidBatchCoords(
  lat: number | null | undefined,
  lng: number | null | undefined
): boolean {
  return (
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    (lat !== 0 || lng !== 0)
  );
}

export function getDriverActiveBatchOrders(
  driverId: number,
  pedidosList: Pedido[]
): Pedido[] {
  return pedidosList
    .filter(
      (p) =>
        p.entregadorId === driverId &&
        p.status === 'EM_ENTREGA' &&
        p.tipoEntrega !== 'RETIRADA' &&
        p.entregadorOrigem !== 'PROPRIO'
    )
    .sort((a, b) => {
      const ordA = a.rotaOrdem ?? 99;
      const ordB = b.rotaOrdem ?? 99;
      if (ordA !== ordB) return ordA - ordB;
      const timeA = a.aceitoEntregadorEm ? Date.parse(a.aceitoEntregadorEm) : 0;
      const timeB = b.aceitoEntregadorEm ? Date.parse(b.aceitoEntregadorEm) : 0;
      if (timeA !== timeB) return timeA - timeB;
      return a.id - b.id;
    });
}

export interface BatchEligibilityResult {
  allowed: boolean;
  isBatch: boolean;
  reason?: string;
  legKm: number;
  maxPairDistanceKm: number;
}

export function canDriverAcceptBatchOrder(
  candidate: Pick<
    Pedido,
    'lojaId' | 'destinoLat' | 'destinoLng' | 'tipoEntrega' | 'entregadorOrigem'
  >,
  activeDriverOrders: Array<
    Pick<
      Pedido,
      'id' | 'lojaId' | 'destinoLat' | 'destinoLng' | 'coletadoLojaEm' | 'chegouClienteEm'
    >
  >
): BatchEligibilityResult {
  if (candidate.tipoEntrega === 'RETIRADA' || candidate.entregadorOrigem === 'PROPRIO') {
    return {
      allowed: false,
      isBatch: false,
      reason: 'Este pedido não usa entregador do app.',
      legKm: 0,
      maxPairDistanceKm: 0,
    };
  }
  if (activeDriverOrders.length === 0) {
    return { allowed: true, isBatch: false, legKm: 0, maxPairDistanceKm: 0 };
  }
  if (activeDriverOrders.length >= MAX_DRIVER_BATCH_ORDERS) {
    return {
      allowed: false,
      isBatch: true,
      reason: `Limite máximo de ${MAX_DRIVER_BATCH_ORDERS} pedidos simultâneos por rota atingido.`,
      legKm: 0,
      maxPairDistanceKm: 0,
    };
  }
  if (!activeDriverOrders.every((o) => o.lojaId === candidate.lojaId)) {
    return {
      allowed: false,
      isBatch: true,
      reason: 'Você só pode acumular até 3 pedidos quando forem da mesma loja.',
      legKm: 0,
      maxPairDistanceKm: 0,
    };
  }
  if (activeDriverOrders.some((o) => Boolean(o.coletadoLojaEm))) {
    return {
      allowed: false,
      isBatch: true,
      reason:
        'Você já saiu da loja com o pedido atual. Finalize a rota antes de aceitar novas entregas.',
      legKm: 0,
      maxPairDistanceKm: 0,
    };
  }
  if (!hasValidBatchCoords(candidate.destinoLat, candidate.destinoLng)) {
    return {
      allowed: false,
      isBatch: true,
      reason:
        'Não foi possível validar a distância de até 3 km entre as entregas (coordenadas do destino ausentes).',
      legKm: 0,
      maxPairDistanceKm: 0,
    };
  }
  let maxPairDistanceKm = 0;
  let minPairDistanceKm = Infinity;
  for (const existing of activeDriverOrders) {
    if (!hasValidBatchCoords(existing.destinoLat, existing.destinoLng)) {
      return {
        allowed: false,
        isBatch: true,
        reason:
          'Coordenadas da entrega ativa ausentes para validar a distância máxima de 3 km.',
        legKm: 0,
        maxPairDistanceKm: 0,
      };
    }
    const pairDist = haversineKm(
      existing.destinoLat,
      existing.destinoLng,
      candidate.destinoLat,
      candidate.destinoLng
    );
    if (pairDist > maxPairDistanceKm) maxPairDistanceKm = pairDist;
    if (pairDist < minPairDistanceKm) minPairDistanceKm = pairDist;
    if (pairDist > MAX_BATCH_DELIVERY_DISTANCE_KM) {
      return {
        allowed: false,
        isBatch: true,
        reason: `A entrega está a ${pairDist.toFixed(1)} km da outra parada (máximo permitido: ${MAX_BATCH_DELIVERY_DISTANCE_KM} km).`,
        legKm: roundMoney(pairDist),
        maxPairDistanceKm: roundMoney(pairDist),
      };
    }
  }
  const nearestDistKm = Number.isFinite(minPairDistanceKm) ? minPairDistanceKm : 0.1;
  const legKm = Math.max(0.1, Math.round(nearestDistKm * 10) / 10);
  return {
    allowed: true,
    isBatch: true,
    legKm,
    maxPairDistanceKm: roundMoney(maxPairDistanceKm),
  };
}

export interface OrderedBatchStop {
  pedido: Pedido;
  stopNumber: number;
  legKm: number;
}

/**
 * Ordena os pedidos da mesma loja pela rota mais curta a partir da loja
 * (Loja -> Entrega 1 -> Entrega 2 -> Entrega 3), mantendo no topo paradas
 * onde o entregador já registrou chegada no cliente.
 */
export function orderBatchDeliveriesByProximity(
  orders: Pedido[],
  loja?: Pick<Loja, 'lat' | 'lng'> | null
): OrderedBatchStop[] {
  if (orders.length <= 1) {
    return orders.map((p, idx) => ({
      pedido: p,
      stopNumber: idx + 1,
      legKm: Math.max(0, roundMoney(Number(p.distanciaKm ?? 0))),
    }));
  }

  const remaining = [...orders];
  const result: OrderedBatchStop[] = [];
  let curLat = hasValidBatchCoords(loja?.lat, loja?.lng)
    ? (loja!.lat as number)
    : remaining[0].destinoLat;
  let curLng = hasValidBatchCoords(loja?.lat, loja?.lng)
    ? (loja!.lng as number)
    : remaining[0].destinoLng;

  while (remaining.length > 0) {
    // Se algum pedido já está com "Cheguei no cliente" ativo, prioriza-o primeiro
    let bestIdx = remaining.findIndex((p) => Boolean(p.chegouClienteEm));
    let bestDist = 0;

    if (bestIdx === -1) {
      bestIdx = 0;
      bestDist = Infinity;
      for (let i = 0; i < remaining.length; i++) {
        const p = remaining[i];
        const d =
          hasValidBatchCoords(curLat, curLng) &&
          hasValidBatchCoords(p.destinoLat, p.destinoLng)
            ? haversineKm(curLat, curLng, p.destinoLat, p.destinoLng)
            : Number(p.distanciaKm ?? 0) || i;
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
    } else {
      const p = remaining[bestIdx];
      bestDist =
        hasValidBatchCoords(curLat, curLng) &&
        hasValidBatchCoords(p.destinoLat, p.destinoLng)
          ? haversineKm(curLat, curLng, p.destinoLat, p.destinoLng)
          : Number(p.distanciaKm ?? 0);
    }

    const [chosen] = remaining.splice(bestIdx, 1);
    const legKm =
      result.length === 0
        ? Math.max(0, roundMoney(Number(chosen.distanciaKm ?? bestDist) || 0))
        : Math.max(0.1, Math.round((Number.isFinite(bestDist) ? bestDist : 0.1) * 10) / 10);
    result.push({
      pedido: chosen,
      stopNumber: result.length + 1,
      legKm,
    });
    if (hasValidBatchCoords(chosen.destinoLat, chosen.destinoLng)) {
      curLat = chosen.destinoLat;
      curLng = chosen.destinoLng;
    }
  }
  return result;
}

export interface BatchPayoutCalculation {
  valorEntregadorCents: number;
  valorAppCents: number;
  economiaAppCents: number;
  bonusRotaCents: number;
  legKm: number;
}

/**
 * Regra de repasse para pedidos adicionais (2º e 3º) na mesma rota da mesma loja:
 * - O entregador recebe a taxa inicial do 1º pedido (mantido intacto) + os kms até entregar a última + R$ 2,00 de bônus em cada parada adicional (2ª e 3ª).
 * - O restante da taxa inicial do 2º e 3º pedidos fica com o App, mantendo fechamento contábil exato (Zero Prejuízo).
 */
export function calculateBatchAdditionalOrderPayout(params: {
  originalValorEntregadorCents: number;
  originalValorAppCents: number;
  legKm: number;
  includeRouteBonus?: boolean;
  platformRules?: GfoodPlatformRules;
}): BatchPayoutCalculation {
  const origDriver = Math.max(0, Math.round(params.originalValorEntregadorCents));
  const origApp = Math.max(0, Math.round(params.originalValorAppCents));
  const safeLegKm = Math.max(
    0.1,
    Math.round(Math.max(0.1, Number(params.legKm) || 0.1) * 10) / 10
  );
  const valorKm =
    params.platformRules && Number.isFinite(Number(params.platformRules.entregadorAppValorKm))
      ? Math.max(0, Number(params.platformRules.entregadorAppValorKm))
      : DEFAULT_ENTREGADOR_APP_VALOR_KM;
  const taxaEntregadorAppPct = Math.min(
    100,
    Math.max(
      0,
      params.platformRules && Number.isFinite(Number(params.platformRules.taxaEntregadorAppPct))
        ? Number(params.platformRules.taxaEntregadorAppPct)
        : DEFAULT_TAXA_ENTREGADOR_APP_PCT
    )
  );
  const grossKmCents = Math.max(0, toCents(roundMoney(safeLegKm * valorKm)));
  const kmAppCutCents = Math.round((grossKmCents * taxaEntregadorAppPct) / 100);
  const netKmDriverCents = Math.max(0, grossKmCents - kmAppCutCents);
  const bonusRotaCents =
    params.includeRouteBonus !== false ? BATCH_ROUTE_DRIVER_BONUS_CENTS : 0;

  // Garante que o repasse nunca exceda o valor original do entregador (Zero Prejuízo)
  const valorEntregadorCents = Math.min(origDriver, netKmDriverCents + bonusRotaCents);
  const economiaAppCents = Math.max(0, origDriver - valorEntregadorCents);
  const valorAppCents = origApp + economiaAppCents;

  return {
    valorEntregadorCents,
    valorAppCents,
    economiaAppCents,
    bonusRotaCents: Math.min(bonusRotaCents, valorEntregadorCents),
    legKm: safeLegKm,
  };
}

/**
 * Identifica de forma imutável se um pedido entrou como parada adicional (2ª ou 3ª)
 * em um lote da mesma loja — mesmo depois que a 1ª parada é entregue ou cancelada
 * e `rotaOrdem` das paradas restantes é reindexada para 1.
 */
export function isSecondaryBatchPedido(
  pedido: Pick<
    Pedido,
    'id' | 'rotaGrupoId' | 'rotaOrdem' | 'rotaBonusEntregador' | 'rotaEconomiaApp'
  >
): boolean {
  if (toCents(pedido.rotaBonusEntregador) > 0 || toCents(pedido.rotaEconomiaApp) > 0) {
    return true;
  }
  const groupId = String(pedido.rotaGrupoId ?? '').trim();
  if (groupId && groupId !== `rota_${pedido.id}`) {
    return true;
  }
  return false;
}

export function getAvailableDriversForStore(
  loja: Loja | undefined,
  entregadores: Entregador[],
  recusadoPorIds: number[] = [],
  platformRules?: GfoodPlatformRules,
  routeDistanceKm?: number | null,
  activeOrdersList?: Pedido[],
  candidatePedido?: Pick<
    Pedido,
    'lojaId' | 'destinoLat' | 'destinoLng' | 'tipoEntrega' | 'entregadorOrigem'
  >
): ProximityCandidate[] {
  if (!loja) return [];
  const recusados = new Set(recusadoPorIds);
  const now = Date.now();
  const hasRouteKm =
    typeof routeDistanceKm === 'number' &&
    Number.isFinite(routeDistanceKm) &&
    routeDistanceKm > 0;

  return entregadores
    .filter((e) => {
      const inativoCooldown =
        e.inativoAte && new Date(e.inativoAte).getTime() > now;
      if (
        e.aprovadoAdm === false ||
        e.bloqueado ||
        inativoCooldown ||
        !e.gpsAtivo ||
        !isValidNonZeroCoords(e.lat, e.lng) ||
        !isDriverHeartbeatFresh(e.gpsUpdatedAt ?? e.ultimaAtividadeEm ?? null, now) ||
        recusados.has(e.id)
      ) {
        return false;
      }
      if (e.status === 'ONLINE') return true;
      if (e.status === 'EM_ROTA' && activeOrdersList && candidatePedido) {
        const driverActive = getDriverActiveBatchOrders(e.id, activeOrdersList);
        if (driverActive.length > 0) {
          return canDriverAcceptBatchOrder(candidatePedido, driverActive).allowed;
        }
      }
      return false;
    })
    .map((e) => {
      const reach = getEffectiveDriverMaxKm(e, loja, platformRules);
      return {
        entregador: e,
        distanciaKm: haversineKm(loja.lat, loja.lng, e.lat as number, e.lng as number),
        maxKm: reach.effectiveMaxKm,
        vehicleType: reach.vehicleType,
        vehicleMaxKm: reach.vehicleMaxKm,
      };
    })
    .filter((item) => {
      if (item.distanciaKm > item.maxKm) return false;
      if (hasRouteKm && (routeDistanceKm as number) > item.maxKm) return false;
      return true;
    })
    .sort((a, b) => {
      if (a.distanciaKm !== b.distanciaKm) {
        return a.distanciaKm - b.distanciaKm;
      }
      return (a.entregador.nivel ?? 1) - (b.entregador.nivel ?? 1);
    });
}

export function getProximityDispatchQueue(
  pedido: Pedido,
  loja: Loja | undefined,
  entregadores: Entregador[],
  platformRules?: GfoodPlatformRules,
  activeOrdersList?: Pedido[]
): ProximityCandidate[] {
  if (!loja) return [];
  if (pedido.tipoEntrega === 'RETIRADA' || pedido.entregadorOrigem === 'PROPRIO') {
    return [];
  }
  const hasDestino =
    Number.isFinite(pedido.destinoLat) &&
    Number.isFinite(pedido.destinoLng) &&
    (pedido.destinoLat !== 0 || pedido.destinoLng !== 0);
  const routeKm =
    typeof pedido.distanciaKm === 'number' &&
    Number.isFinite(pedido.distanciaKm) &&
    pedido.distanciaKm > 0
      ? pedido.distanciaKm
      : hasDestino
      ? haversineKm(loja.lat, loja.lng, pedido.destinoLat, pedido.destinoLng)
      : 0;

  const list = getAvailableDriversForStore(
    loja,
    entregadores,
    pedido.recusadoPorIds ?? [],
    platformRules,
    routeKm,
    activeOrdersList,
    pedido
  ).filter((item) => {
    if (item.distanciaKm > item.maxKm) return false;
    if (routeKm > 0 && routeKm > item.maxKm) return false;
    if (hasDestino && item.entregador.lat !== null && item.entregador.lng !== null) {
      const distCliente = haversineKm(
        pedido.destinoLat,
        pedido.destinoLng,
        item.entregador.lat,
        item.entregador.lng
      );
      if (distCliente > item.maxKm) return false;
    }
    return true;
  });

  if (pedido.chamadaEntregadorId) {
    const idx = list.findIndex(
      (item) => item.entregador.id === pedido.chamadaEntregadorId
    );
    if (idx > 0) {
      const [activeCall] = list.splice(idx, 1);
      list.unshift(activeCall);
    }
  }
  return list;
}

export function getNearbyTransferDriversForPedido(
  pedido: Pedido,
  loja: Loja | undefined,
  entregadores: Entregador[],
  excludeDriverId?: number | null
): Array<{ entregador: Entregador; distanciaKm: number }> {
  const brokenDriver = excludeDriverId
    ? entregadores.find((e) => e.id === excludeDriverId)
    : undefined;
  const refLat =
    brokenDriver && typeof brokenDriver.lat === 'number'
      ? brokenDriver.lat
      : loja?.lat ?? pedido.destinoLat;
  const refLng =
    brokenDriver && typeof brokenDriver.lng === 'number'
      ? brokenDriver.lng
      : loja?.lng ?? pedido.destinoLng;
  const now = Date.now();

  return entregadores
    .filter((e) => {
      if (excludeDriverId && e.id === excludeDriverId) return false;
      const inativoCooldown =
        e.inativoAte && new Date(e.inativoAte).getTime() > now;
      return (
        !inativoCooldown &&
        e.status === 'ONLINE' &&
        e.gpsAtivo &&
        e.lat !== null &&
        e.lng !== null
      );
    })
    .map((e) => ({
      entregador: e,
      distanciaKm: haversineKm(refLat, refLng, e.lat as number, e.lng as number),
    }))
    .sort((a, b) => a.distanciaKm - b.distanciaKm);
}

let moneyValuesHidden = false;

export function setMoneyValuesHidden(hidden: boolean): void {
  moneyValuesHidden = Boolean(hidden);
}

export function isMoneyValuesHidden(): boolean {
  return moneyValuesHidden;
}

export function formatCentsBRL(centavos: number): string {
  if (moneyValuesHidden) {
    return 'R$ •••••';
  }
  const safeCents = Math.round(Number.isFinite(centavos) ? centavos : 0);
  const valor_em_reais = safeCents / 100;
  return valor_em_reais.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function formatBRL(val: string | number | null | undefined): string {
  const centavos = toCents(val);
  return formatCentsBRL(centavos);
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function isSameDay(iso: string): boolean {
  const d = new Date(iso);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

export function stripDocumentDigits(value: string): string {
  return String(value ?? '').replace(/\D/g, '');
}

export function maskCpf(value: string): string {
  const digits = stripDocumentDigits(value).slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) {
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  }
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`;
}

export function maskCnpj(value: string): string {
  const digits = stripDocumentDigits(value).slice(0, 14);
  if (digits.length <= 2) return digits;
  if (digits.length <= 5) return `${digits.slice(0, 2)}.${digits.slice(2)}`;
  if (digits.length <= 8) {
    return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5)}`;
  }
  if (digits.length <= 12) {
    return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8)}`;
  }
  return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-${digits.slice(12, 14)}`;
}

export function maskCpfOrCnpj(value: string): string {
  const digits = stripDocumentDigits(value).slice(0, 14);
  return digits.length <= 11 ? maskCpf(digits) : maskCnpj(digits);
}

export function isValidCpf(value: string): boolean {
  const digits = stripDocumentDigits(value);
  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i += 1) {
    sum += Number(digits[i]) * (10 - i);
  }
  let check1 = (sum * 10) % 11;
  if (check1 === 10) check1 = 0;
  if (check1 !== Number(digits[9])) return false;

  sum = 0;
  for (let i = 0; i < 10; i += 1) {
    sum += Number(digits[i]) * (11 - i);
  }
  let check2 = (sum * 10) % 11;
  if (check2 === 10) check2 = 0;
  return check2 === Number(digits[10]);
}

export function isValidCnpj(value: string): boolean {
  const digits = stripDocumentDigits(value);
  if (digits.length !== 14 || /^(\d)\1{13}$/.test(digits)) return false;

  const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  let sum = 0;
  for (let i = 0; i < 12; i += 1) {
    sum += Number(digits[i]) * weights1[i];
  }
  let mod = sum % 11;
  const check1 = mod < 2 ? 0 : 11 - mod;
  if (check1 !== Number(digits[12])) return false;

  const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  sum = 0;
  for (let i = 0; i < 13; i += 1) {
    sum += Number(digits[i]) * weights2[i];
  }
  mod = sum % 11;
  const check2 = mod < 2 ? 0 : 11 - mod;
  return check2 === Number(digits[13]);
}

export function isValidCpfOrCnpj(value: string): boolean {
  const digits = stripDocumentDigits(value);
  if (digits.length === 11) return isValidCpf(digits);
  if (digits.length === 14) return isValidCnpj(digits);
  return false;
}

export function isValidEmail(value: string): boolean {
  const trimmed = String(value ?? '').trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function isSafeExternalUrl(url: string | null | undefined): boolean {
  const trimmed = String(url ?? '').trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const GIFT_CARDS_CONFIG_KEY = 'btm_cartoes_presente_v1';
export const WALLET_TOPUPS_CONFIG_KEY = 'btm_recargas_saldo_v1';
export const ORDER_MP_PAYMENTS_CONFIG_KEY = 'btm_pedidos_mp_pagamentos_v1';

export interface GiftCardBtm {
  id: string;
  codigo: string;
  valor: number;
  ativo: boolean;
  usado: boolean;
  usadoPorClienteId?: number | null;
  usadoPorNome?: string | null;
  usadoEm?: string | null;
  criadoEm: string;
  criadoPor?: string;
}

export type MercadoPagoMode = 'TESTE' | 'REAL';

export interface MercadoPagoCardPaymentDiagnostic {
  timestamp: string;
  mode: MercadoPagoMode;
  tokenSlot: 'TESTE' | 'PRODUÇÃO';
  tokenDbKey: 'mp_access_token_test_enc' | 'mp_access_token_prod_enc';
  tokenMasked: string;
  publicKeySlot: 'TESTE' | 'PRODUÇÃO';
  publicKeyMasked: string;
  outcome: 'APROVADO' | 'RECUSADO' | 'PENDENTE' | 'ERRO_API';
  mpStatus?: string;
  mpStatusDetail?: string;
  mpErrorSummary?: string;
}

export interface MercadoPagoConfigSummary {
  mode: MercadoPagoMode;
  hasTestToken: boolean;
  testTokenMasked: string;
  testTokenValid: boolean;
  testTokenError?: string;
  hasProdToken: boolean;
  prodTokenMasked: string;
  prodTokenValid: boolean;
  prodTokenError?: string;
  tokensDuplicated: boolean;
  hasTestPublicKey: boolean;
  testPublicKeyMasked: string;
  testPublicKeyValid: boolean;
  testPublicKeyError?: string;
  hasProdPublicKey: boolean;
  prodPublicKeyMasked: string;
  prodPublicKeyValid: boolean;
  prodPublicKeyError?: string;
  publicKeysDuplicated: boolean;
  activeTokenReady: boolean;
  activeTokenMasked: string;
  activeTokenSlot?: 'TESTE' | 'PRODUÇÃO';
  activeTokenDbKey?: 'mp_access_token_test_enc' | 'mp_access_token_prod_enc';
  activeTokenAccountType?: 'CONTA_TESTE' | 'CONTA_REAL' | 'DESCONHECIDO';
  activeTokenUserIdMasked?: string;
  activePublicKeyReady: boolean;
  activePublicKeyMasked: string;
  activePublicKeySlot?: 'TESTE' | 'PRODUÇÃO';
  activePublicKeyDbKey?: 'mp_public_key_test' | 'mp_public_key_prod';
  activeEnvironmentLabel: 'TESTE' | 'PRODUÇÃO';
  webhookUrl: string;
  lastCardPaymentDiagnostic?: MercadoPagoCardPaymentDiagnostic | null;
}

export interface MercadoPagoPublicConfig {
  mode: MercadoPagoMode;
  publicKey: string;
  publicKeySlot?: 'TESTE' | 'PRODUÇÃO';
  publicKeyMasked?: string;
  pixReady: boolean;
  cardReady: boolean;
  configError?: string;
}

export interface SavedMercadoPagoCard {
  id: string;
  mpCustomerId: string;
  mode: MercadoPagoMode;
  brand: string;
  paymentMethodId: string;
  paymentTypeId?: string;
  issuerId?: string;
  last4: string;
  expiry: string;
  holderName: string;
  apelido: string;
  createdAt: string;
}

export interface OrderMercadoPagoPayment {
  pedidoId: number;
  mpPaymentId: string;
  metodo: 'PIX' | 'CARTAO';
  modo: MercadoPagoMode;
  status: 'PENDENTE' | 'APROVADO' | 'RECUSADO' | 'CANCELADO';
  mpStatus: string;
  mpStatusDetail?: string;
  rejectionMessage?: string;
  valor: number;
  qrCode?: string;
  qrCodeBase64?: string;
  ticketUrl?: string;
  receiverName?: string;
  expiraEm?: string | null;
  cardLast4?: string;
  paymentMethodId?: string;
  installments?: number;
  criadoEm: string;
  atualizadoEm: string;
  aprovadoEm?: string | null;
}

export interface MercadoPagoTestPixResult {
  mpPaymentId: string;
  status: string;
  statusDetail: string;
  approved?: boolean;
  dateApproved?: string | null;
  amount: number;
  qrCode: string;
  qrCodeBase64: string;
  ticketUrl: string;
  receiverName?: string;
  dateOfExpiration: string | null;
  mode: MercadoPagoMode;
  tokenMasked: string;
}

export function maskMercadoPagoCredentialDisplay(value: string | null | undefined): string {
  const clean = String(value ?? '').trim();
  if (!clean) return '';
  if (clean.length <= 12) return '••••••••';
  const suffix = clean.slice(-4);
  if (clean.startsWith('APP_USR-') && clean.length > 18) {
    return `${clean.slice(0, 12)}••••${suffix}`;
  }
  if (clean.startsWith('TEST-') && clean.length > 15) {
    return `${clean.slice(0, 9)}••••${suffix}`;
  }
  return `${clean.slice(0, 8)}••••${suffix}`;
}

function hasMercadoPagoCredentialPrefix(clean: string): boolean {
  return clean.startsWith('APP_USR-') || clean.startsWith('TEST-');
}

export function isMercadoPagoTestToken(token: string | null | undefined): boolean {
  const clean = String(token ?? '').trim();
  return hasMercadoPagoCredentialPrefix(clean) && clean.length >= 16;
}

export function isMercadoPagoProdToken(token: string | null | undefined): boolean {
  const clean = String(token ?? '').trim();
  return hasMercadoPagoCredentialPrefix(clean) && clean.length >= 16;
}

function isLikelyCompleteMpAccessToken(clean: string): boolean {
  // Access Tokens reais e de teste do Mercado Pago (APP_USR- e TEST-) têm ~68-80 caracteres e 5 partes separadas por hífen
  return !/\s/.test(clean) && clean.length >= 45 && clean.split('-').length >= 5;
}

export function validateMercadoPagoTokenInput(
  slot: MercadoPagoMode,
  rawToken: string
): string | null {
  const clean = String(rawToken ?? '').trim();
  if (!clean) return null;
  const label = slot === 'REAL' ? 'PRODUÇÃO' : 'TESTE';
  if (!hasMercadoPagoCredentialPrefix(clean)) {
    return `Access Token de ${label} inválido. Cole a credencial completa do Mercado Pago começando com APP_USR- ou TEST-.`;
  }
  if (!isLikelyCompleteMpAccessToken(clean)) {
    return `Access Token de ${label} incompleto ou inválido. Um Access Token completo do Mercado Pago tem cerca de 70 caracteres (ex.: APP_USR-123456...-010203-abc...-123456).`;
  }
  return null;
}

export function validateMercadoPagoPublicKeyInput(
  slot: MercadoPagoMode,
  rawKey: string
): string | null {
  const clean = String(rawKey ?? '').trim();
  if (!clean) return null;
  const label = slot === 'REAL' ? 'PRODUÇÃO' : 'TESTE';
  if (!hasMercadoPagoCredentialPrefix(clean)) {
    return `Public Key de ${label} inválida. Cole a chave completa do Mercado Pago começando com APP_USR- ou TEST-.`;
  }
  if (/\s/.test(clean) || clean.length < 16) {
    return `Public Key de ${label} incompleta. Cole a chave completa do Mercado Pago.`;
  }
  return null;
}

export interface WalletTopUpPayment {
  id: string;
  clienteId: number;
  clienteNome: string;
  valor: number;
  metodo: 'PIX' | 'CREDITO' | 'DEBITO';
  status: 'PENDENTE' | 'APROVADO' | 'RECUSADO' | 'CANCELADO';
  provider?: 'MERCADO_PAGO';
  modo?: MercadoPagoMode;
  mpPaymentId?: string;
  mpStatus?: string;
  qrCode?: string;
  qrCodeBase64?: string;
  ticketUrl?: string;
  receiverName?: string;
  expiraEm?: string | null;
  pixChave?: string;
  cartaoFinal?: string;
  cartaoBandeira?: string;
  criadoEm: string;
  aprovadoEm?: string | null;
}

export function parseGiftCardsBtm(
  configs: Array<{ chave: string; valor: string }> | undefined | null
): GiftCardBtm[] {
  const raw = configs?.find((c) => c.chave === GIFT_CARDS_CONFIG_KEY)?.valor;
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is GiftCardBtm =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.codigo === 'string' &&
        typeof item.valor === 'number'
    );
  } catch {
    return [];
  }
}

export const ADULT_AGE_ERROR = 'Precisa ter 18 anos ou mais';
export const PASSWORD_PERSONAL_INFO_ERROR =
  'Sua senha não pode ser seu CPF, sua data de nascimento ou seu telefone. Crie outra senha';
export const PASSWORD_STRENGTH_ERROR =
  'A senha deve ter no mínimo 8 caracteres, com letras e números.';

export function parseBirthDate(
  raw: string | null | undefined
): { year: number; month: number; day: number; isoDate: string } | null {
  const trimmed = String(raw ?? '').trim();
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
  } else {
    return null;
  }

  if (year < 1900 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }
  const dt = new Date(year, month - 1, day);
  if (
    dt.getFullYear() !== year ||
    dt.getMonth() !== month - 1 ||
    dt.getDate() !== day
  ) {
    return null;
  }

  const isoDate = `${String(year).padStart(4, '0')}-${String(month).padStart(
    2,
    '0'
  )}-${String(day).padStart(2, '0')}`;
  return { year, month, day, isoDate };
}

export function calculateAgeFromBirthDate(
  raw: string | null | undefined,
  now: Date = new Date()
): number | null {
  const parsed = parseBirthDate(raw);
  if (!parsed) return null;

  const birthDate = new Date(parsed.year, parsed.month - 1, parsed.day);
  if (birthDate.getTime() > now.getTime()) return null;

  let age = now.getFullYear() - parsed.year;
  const monthDiff = now.getMonth() + 1 - parsed.month;
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < parsed.day)) {
    age -= 1;
  }
  if (age < 0 || age > 130) return null;
  return age;
}

export function validateAdultBirthDate(
  raw: string | null | undefined
):
  | { ok: true; age: number; isoDate: string }
  | { ok: false; age: number | null; error: string } {
  const parsed = parseBirthDate(raw);
  if (!parsed) {
    return {
      ok: false,
      age: null,
      error: 'Informe uma Data de Nascimento válida.',
    };
  }
  const age = calculateAgeFromBirthDate(parsed.isoDate);
  if (age === null) {
    return {
      ok: false,
      age: null,
      error: 'Informe uma Data de Nascimento válida.',
    };
  }
  if (age < 18) {
    return {
      ok: false,
      age,
      error: ADULT_AGE_ERROR,
    };
  }
  return { ok: true, age, isoDate: parsed.isoDate };
}

export function validateStrongPassword(
  password: string,
  personal?: {
    cpf?: string | null;
    dataNascimento?: string | null;
    telefone?: string | null;
  }
): string | null {
  const pwd = String(password ?? '');
  const pwdLower = pwd.toLowerCase();
  const pwdDigits = pwd.replace(/\D/g, '');

  // 1. Check CPF / CNPJ
  const rawCpf = String(personal?.cpf ?? '').trim();
  const cpfDigits = stripDocumentDigits(rawCpf);
  if (cpfDigits.length >= 11) {
    if (
      pwdDigits.includes(cpfDigits) ||
      pwdDigits.includes(cpfDigits.slice(0, 9)) ||
      (rawCpf.length >= 11 && pwdLower.includes(rawCpf.toLowerCase()))
    ) {
      return PASSWORD_PERSONAL_INFO_ERROR;
    }
  }

  // 2. Check Data de Nascimento
  const parsedBirth = parseBirthDate(personal?.dataNascimento);
  if (parsedBirth) {
    const dd = String(parsedBirth.day).padStart(2, '0');
    const mm = String(parsedBirth.month).padStart(2, '0');
    const yyyy = String(parsedBirth.year).padStart(4, '0');
    const yy = yyyy.slice(-2);

    const digitPatterns = [
      `${dd}${mm}${yyyy}`,
      `${dd}${mm}${yy}`,
      `${yyyy}${mm}${dd}`,
    ];
    const textPatterns = [
      `${dd}/${mm}/${yyyy}`,
      `${dd}-${mm}-${yyyy}`,
      `${dd}.${mm}.${yyyy}`,
      `${yyyy}-${mm}-${dd}`,
      `${yyyy}/${mm}/${dd}`,
      `${dd}/${mm}/${yy}`,
      `${dd}-${mm}-${yy}`,
    ];
    if (
      digitPatterns.some((pat) => pat.length >= 6 && pwdDigits.includes(pat)) ||
      textPatterns.some((pat) => pwdLower.includes(pat))
    ) {
      return PASSWORD_PERSONAL_INFO_ERROR;
    }
  }

  // 3. Check Telefone
  const rawPhone = String(personal?.telefone ?? '').trim();
  let phoneDigits = stripDocumentDigits(rawPhone);
  if (phoneDigits.length >= 12 && phoneDigits.startsWith('55')) {
    phoneDigits = phoneDigits.slice(2);
  }
  if (phoneDigits.length >= 8) {
    const candidates = new Set<string>([
      phoneDigits,
      phoneDigits.slice(-8),
    ]);
    if (phoneDigits.length >= 9) {
      candidates.add(phoneDigits.slice(-9));
    }
    if (
      Array.from(candidates).some(
        (cand) => cand.length >= 8 && pwdDigits.includes(cand)
      ) ||
      (rawPhone.length >= 8 && pwdLower.includes(rawPhone.toLowerCase()))
    ) {
      return PASSWORD_PERSONAL_INFO_ERROR;
    }
  }

  // 4. Minimum 8 characters with letters AND numbers
  if (pwd.length < 8 || !/[A-Za-zÀ-ÿ]/.test(pwd) || !/\d/.test(pwd)) {
    return PASSWORD_STRENGTH_ERROR;
  }

  return null;
}

export const SIGNATURE_REVIEW_CONFIG_PREFIX = 'signature_review_v1_';

export type SignatureReviewStatus =
  | 'EM_ANALISE'
  | 'APROVADO'
  | 'PENDENCIA_ASSINATURA';

export type SignatureReviewPortal = 'LOJA' | 'ENTREGADOR';

export interface SignatureReviewRecord {
  portal: SignatureReviewPortal;
  targetId: number;
  uid?: string;
  status: SignatureReviewStatus;
  motivoPendencia?: string;
  nome?: string;
  email?: string;
  authEmail?: string;
  documento?: string;
  proprietarioNome?: string;
  telefone?: string;
  cidade?: string;
  estado?: string;
  endereco?: string;
  tipoVeiculo?: string;
  logoDataUrl?: string;
  termoAssinadoDataUrl?: string;
  termoAssinadoNome?: string;
  rgIdentidadeDataUrl?: string;
  rgIdentidadeNome?: string;
  cnhArquivoDataUrl?: string;
  cnhArquivoNome?: string;
  crlvArquivoDataUrl?: string;
  crlvArquivoNome?: string;
  fotoRosto?: string;
  submittedAt: string;
  reenviadoEm?: string;
  updatedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export const DRIVER_SIGNUP_VEHICLE_OPTIONS: Array<{
  id: DriverVehicleType;
  label: string;
  defaultMaxKm: number;
}> = [
  { id: 'BICICLETA', label: 'Bicicleta', defaultMaxKm: 2 },
  { id: 'MOTO', label: 'Moto', defaultMaxKm: 7 },
];

export const DELIVERY_AUTO_CONFIRM_MS = 3 * 60 * 60 * 1000; // 3 horas

export function getPedidoDeliveredAtMs(
  pedido: Pick<Pedido, 'status' | 'entregueEm' | 'updatedAt'>
): number | null {
  if (pedido.status !== 'ENTREGUE') return null;
  const raw = pedido.entregueEm || pedido.updatedAt;
  if (!raw) return null;
  const ms = Date.parse(String(raw));
  return Number.isFinite(ms) ? ms : null;
}

export function isDeliveryAutoConfirmedByApp(
  pedido: Pick<
    Pedido,
    | 'status'
    | 'clienteConfirmouRecebimento'
    | 'confirmadoAutomaticamenteApp'
    | 'entregueEm'
    | 'updatedAt'
  >,
  nowMs: number = Date.now()
): boolean {
  if (pedido.status !== 'ENTREGUE') return false;
  if (pedido.confirmadoAutomaticamenteApp) return true;
  if (pedido.clienteConfirmouRecebimento) return false;
  const deliveredMs = getPedidoDeliveredAtMs(pedido);
  if (deliveredMs === null) return false;
  return nowMs - deliveredMs >= DELIVERY_AUTO_CONFIRM_MS;
}

export function getDeliveryAutoConfirmRemainingMs(
  pedido: Pick<
    Pedido,
    | 'status'
    | 'clienteConfirmouRecebimento'
    | 'confirmadoAutomaticamenteApp'
    | 'entregueEm'
    | 'updatedAt'
  >,
  nowMs: number = Date.now()
): number {
  if (
    pedido.status !== 'ENTREGUE' ||
    pedido.clienteConfirmouRecebimento ||
    pedido.confirmadoAutomaticamenteApp
  ) {
    return 0;
  }
  const deliveredMs = getPedidoDeliveredAtMs(pedido);
  if (deliveredMs === null) return DELIVERY_AUTO_CONFIRM_MS;
  return Math.max(0, DELIVERY_AUTO_CONFIRM_MS - (nowMs - deliveredMs));
}

export function isOrderRatedByCustomer(
  pedido: Pick<
    Pedido,
    'status' | 'tipoEntrega' | 'avaliacaoLoja' | 'avaliacaoEntregador'
  >
): boolean {
  if (pedido.status !== 'ENTREGUE') return false;
  const storeStars = Number(pedido.avaliacaoLoja ?? 0);
  if (!Number.isFinite(storeStars) || storeStars < 1) return false;
  if (pedido.tipoEntrega === 'RETIRADA') return true;
  const driverStars = Number(pedido.avaliacaoEntregador ?? 0);
  return Number.isFinite(driverStars) && driverStars >= 1;
}

// =========================================================================
// CAIXA DO ADM (MOVIMENTAÇÕES, PAGAMENTOS, DEVOLUÇÕES & AJUSTE FINANCEIRO)
// =========================================================================

export const CAIXA_MOVIMENTACOES_CONFIG_KEY = 'btm_caixa_movimentacoes_v1';
export const CAIXA_AJUSTE_FINANCEIRO_CONFIG_KEY = 'btm_caixa_ajuste_financeiro_v1';
export const CAIXA_PIN_CONFIG_KEY = 'btm_caixa_pin_v1';
export const CAIXA_RESET_AT_CONFIG_KEY = 'btm_caixa_reset_at_v1';

export function parseCaixaResetAtIso(
  configs: Array<{ chave: string; valor: string }> | undefined | null
): string | null {
  const row = (Array.isArray(configs) ? configs : []).find(
    (c) => c.chave === CAIXA_RESET_AT_CONFIG_KEY
  );
  const raw = String(row?.valor ?? '').trim();
  if (!raw) return null;
  const ms = Date.parse(raw);
  return Number.isFinite(ms) ? raw : null;
}

export function parseCaixaResetAtMs(
  configs: Array<{ chave: string; valor: string }> | undefined | null
): number {
  const iso = parseCaixaResetAtIso(configs);
  if (!iso) return 0;
  const ms = Date.parse(iso);
  return Number.isFinite(ms) ? ms : 0;
}

export type CaixaMovimentacaoTipo =
  | 'ENTRADA_PEDIDO'
  | 'ENTRADA_GORJETA'
  | 'A_RECEBER_ENTREGADOR'
  | 'PAGAMENTO_LOJA'
  | 'PAGAMENTO_ENTREGADOR'
  | 'PAGAMENTO_SOCIO'
  | 'DEVOLUCAO_CLIENTE'
  | 'RECEBIMENTO_LOJA'
  | 'RECEBIMENTO_ENTREGADOR'
  | 'BONUS_SALDO_LOJA'
  | 'BONUS_SALDO_ENTREGADOR'
  | 'BONUS_SALDO_CLIENTE'
  | 'AJUSTE_SALDO_LOJA'
  | 'AJUSTE_SALDO_ENTREGADOR'
  | 'AJUSTE_SALDO_CLIENTE';

export type CaixaFormaPagamento =
  | 'Pix'
  | 'Cartão'
  | 'Dinheiro'
  | 'Saldo'
  | 'Transferência'
  | 'Estorno'
  | 'Crédito no App';

export interface CaixaPedidoClienteRef {
  pedidoId: number;
  clienteNome: string;
  valorTotal: string;
  formaPagamento: string;
  entrouNoCaixa: boolean;
}

export interface CaixaMovimentacao {
  id: string;
  tipo: CaixaMovimentacaoTipo;
  direcao: 'ENTRADA' | 'SAIDA' | 'DEVOLUCAO';
  valor: string;
  dataHora: string;
  quemFez: string;
  paraQuem: string;
  motivo: string;
  formaPagamento: CaixaFormaPagamento;
  status: 'PAGO' | 'DEVOLVIDO' | 'RECEBIDO' | 'A_RECEBER_ENTREGADOR';
  alvoId?: number | null;
  alvoTipo?: 'LOJA' | 'ENTREGADOR' | 'CLIENTE' | null;
  pedidoId?: number | null;
  lojaId?: number | null;
  lojaNome?: string;
  cidade?: string;
  clienteNome?: string;
  valorClientePago?: string;
  pedidosRef?: CaixaPedidoClienteRef[];
  descontoLojista?: string;
  descontoEntregador?: string;
}

/**
 * Movimentações de saldo concedido/ajustado para Loja ou Entregador entram no Extrato do Caixa,
 * atualizam "A Pagar" e abatem/recompõem o Lucro do App imediatamente, mas só saem do dinheiro físico
 * em conta (Saldo Disponível em Caixa) quando o Pix de repasse é efetivamente pago (evitando desconto duplo).
 */
export function isCaixaSaldoCompromissoTipo(tipo: CaixaMovimentacaoTipo): boolean {
  return (
    tipo === 'BONUS_SALDO_LOJA' ||
    tipo === 'BONUS_SALDO_ENTREGADOR' ||
    tipo === 'AJUSTE_SALDO_LOJA' ||
    tipo === 'AJUSTE_SALDO_ENTREGADOR'
  );
}

/**
 * Impacto líquido (em centavos) de uma movimentação de caixa no Lucro do App.
 * Negativo = custo/saída do lucro do app; Positivo = estorno/redução devolvida ao lucro.
 */
export function getCaixaProfitAdjustmentCents(
  m: Pick<CaixaMovimentacao, 'tipo' | 'valor'>
): number {
  const valCents = Math.max(0, toCents(m.valor));
  if (valCents <= 0) return 0;
  if (
    m.tipo === 'BONUS_SALDO_CLIENTE' ||
    m.tipo === 'BONUS_SALDO_LOJA' ||
    m.tipo === 'BONUS_SALDO_ENTREGADOR'
  ) {
    return -valCents;
  }
  if (
    m.tipo === 'AJUSTE_SALDO_CLIENTE' ||
    m.tipo === 'AJUSTE_SALDO_LOJA' ||
    m.tipo === 'AJUSTE_SALDO_ENTREGADOR'
  ) {
    return valCents;
  }
  return 0;
}

export function formatCaixaMovimentacaoTipoLabel(tipo: CaixaMovimentacaoTipo): string {
  switch (tipo) {
    case 'ENTRADA_PEDIDO':
      return 'Entrada (Pedido Pago)';
    case 'ENTRADA_GORJETA':
      return 'Entrada (Gorjeta)';
    case 'A_RECEBER_ENTREGADOR':
      return 'A receber do entregador';
    case 'PAGAMENTO_LOJA':
      return 'Saída (Repasse Lojista)';
    case 'PAGAMENTO_ENTREGADOR':
      return 'Saída (Repasse Entregador)';
    case 'PAGAMENTO_SOCIO':
      return 'Saída (Repasse Sócio)';
    case 'BONUS_SALDO_LOJA':
      return 'Saída (Saldo Dado — Loja)';
    case 'BONUS_SALDO_ENTREGADOR':
      return 'Saída (Saldo Dado — Entregador)';
    case 'BONUS_SALDO_CLIENTE':
      return 'Saída (Saldo Dado — Cliente)';
    case 'AJUSTE_SALDO_LOJA':
      return 'Ajuste de Saldo (Estorno — Loja)';
    case 'AJUSTE_SALDO_ENTREGADOR':
      return 'Ajuste de Saldo (Estorno — Entregador)';
    case 'AJUSTE_SALDO_CLIENTE':
      return 'Ajuste de Saldo (Estorno — Cliente)';
    case 'DEVOLUCAO_CLIENTE':
      return 'Devolução Cliente';
    case 'RECEBIMENTO_LOJA':
      return 'Recebimento (Lojista)';
    case 'RECEBIMENTO_ENTREGADOR':
      return 'Recebimento (Entregador)';
    default:
      return 'Movimentação';
  }
}

export function getPedidoEffectiveTotalCents(
  pedido: Pick<
    Pedido,
    | 'valorTotal'
    | 'subtotal'
    | 'taxaEntrega'
    | 'descontoCupom'
    | 'valorLoja'
    | 'valorEntregador'
    | 'valorApp'
  >
): number {
  const direct = Math.max(0, toCents(pedido.valorTotal));
  const subCents = Math.max(0, toCents(pedido.subtotal));
  const freteCents = Math.max(0, toCents(pedido.taxaEntrega));
  const descCents = Math.max(0, toCents(pedido.descontoCupom));
  const fromItems = Math.max(0, subCents + freteCents - descCents);
  if (direct > 0) return direct;
  if (subCents > 0 || freteCents > 0) return fromItems;
  const fromSplit = Math.max(
    0,
    toCents(pedido.valorLoja) +
      toCents(pedido.valorEntregador) +
      toCents(pedido.valorApp)
  );
  return fromSplit;
}

export interface OrderFinancialAuditResult {
  totalClienteCents: number;
  valorLojaCents: number;
  valorEntregadorCents: number;
  valorAppCents: number;
  gorjetaCents: number;
  somaDistribuicaoCents: number;
  diferencaCents: number;
  ok: boolean;
  motivo?: string;
}

/**
 * Audita o fechamento contábil de um pedido:
 * garante que Valor Loja + Valor Entregador + Taxa App === Total Pago pelo Cliente
 * sem centavos sobrando ou faltando (Zero Prejuízo).
 */
export function auditOrderFinancialSplit(
  pedido: Pick<
    Pedido,
    | 'status'
    | 'valorTotal'
    | 'subtotal'
    | 'taxaEntrega'
    | 'descontoCupom'
    | 'valorLoja'
    | 'valorEntregador'
    | 'valorApp'
    | 'gorjetaEntregador'
    | 'gorjetaPaga'
  >
): OrderFinancialAuditResult {
  const totalClienteCents = getPedidoEffectiveTotalCents(pedido);
  const valorLojaCents = toCents(pedido.valorLoja);
  const valorEntregadorCents = toCents(pedido.valorEntregador);
  const valorAppCents = toCents(pedido.valorApp);
  const gorjetaCents = pedido.gorjetaPaga
    ? Math.max(0, toCents(pedido.gorjetaEntregador))
    : 0;
  const somaDistribuicaoCents =
    valorLojaCents + valorEntregadorCents + valorAppCents;
  const diferencaCents = totalClienteCents - somaDistribuicaoCents;

  if (
    pedido.status === 'CANCELADO' ||
    pedido.status === 'REEMBOLSADO' ||
    pedido.status === 'DEVOLVIDO' ||
    pedido.status === 'NAO_DEVOLVIDO'
  ) {
    return {
      totalClienteCents,
      valorLojaCents,
      valorEntregadorCents,
      valorAppCents,
      gorjetaCents,
      somaDistribuicaoCents,
      diferencaCents: 0,
      ok: true,
    };
  }

  if (valorLojaCents < 0 || valorEntregadorCents < 0 || valorAppCents < 0) {
    return {
      totalClienteCents,
      valorLojaCents,
      valorEntregadorCents,
      valorAppCents,
      gorjetaCents,
      somaDistribuicaoCents,
      diferencaCents,
      ok: false,
      motivo: 'Valor negativo detectado no repasse',
    };
  }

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
    motivo: ok
      ? undefined
      : diferencaCents < 0
      ? `Repasses excedem o total pago pelo cliente em ${formatBRL(Math.abs(diferencaCents) / 100)}`
      : `Diferença não alocada de ${formatBRL(diferencaCents / 100)}`,
  };
}

export const LOJA_LOCKED_BY_DRIVER_ERROR =
  'Entrega em andamento com o entregador, aguarde ele finalizar';

export const BLOCKED_DELIVERED_CANCEL_LOG =
  'Tentativa de cancelar pedido Entregue bloqueada';

export function isPedidoLockedByAppDriver(
  pedido:
    | Pick<
        Pedido,
        | 'status'
        | 'tipoEntrega'
        | 'entregadorOrigem'
        | 'entregadorId'
        | 'coletadoLojaEm'
        | 'chegouLojaEm'
      >
    | null
    | undefined
): boolean {
  if (!pedido) return false;
  if (pedido.tipoEntrega === 'RETIRADA') return false;
  if (
    pedido.status === 'ENTREGUE' ||
    pedido.status === 'CANCELADO' ||
    pedido.status === 'REEMBOLSADO' ||
    pedido.status === 'DEVOLVIDO' ||
    pedido.status === 'NAO_DEVOLVIDO'
  ) {
    return false;
  }
  const hasAppDriverAssigned =
    pedido.entregadorId !== null && pedido.entregadorId !== undefined;
  if (
    hasAppDriverAssigned ||
    Boolean(pedido.chegouLojaEm) ||
    Boolean(pedido.coletadoLojaEm)
  ) {
    return true;
  }
  if (pedido.entregadorOrigem === 'PROPRIO') return false;
  return pedido.status === 'EM_ENTREGA';
}

export function canClienteCancelPedido(
  pedido:
    | Pick<
        Pedido,
        'status' | 'coletadoLojaEm' | 'entregueEm' | 'aceitoEntregadorEm'
      >
    | null
    | undefined
): boolean {
  if (!pedido) return false;
  if (pedido.coletadoLojaEm || pedido.entregueEm || pedido.aceitoEntregadorEm) {
    return false;
  }
  return (
    pedido.status === 'AGUARDANDO_CONFIRMACAO' ||
    pedido.status === 'NOVO'
  );
}

export function isPedidoConfirmedPaid(
  pedido: Pick<Pedido, 'status' | 'pixConfirmado' | 'formaPagamento' | 'creditoUsado' | 'valorTotal'>
): boolean {
  if (pedido.status === 'CANCELADO' || pedido.status === 'REEMBOLSADO') return false;
  const totalCents = Math.max(0, toCents(pedido.valorTotal));
  const credCents = Math.max(0, toCents(pedido.creditoUsado));
  const paidByFullCredit = totalCents > 0 && credCents >= totalCents;
  const isCash = String(pedido.formaPagamento ?? '').toUpperCase() === 'DINHEIRO';
  if (pedido.status === 'AGUARDANDO_CONFIRMACAO') {
    if (pedido.pixConfirmado) return true;
    return paidByFullCredit;
  }
  if (pedido.status === 'NOVO') {
    return Boolean(pedido.pixConfirmado) || isCash || paidByFullCredit;
  }
  if (isCash) return true;
  return Boolean(pedido.pixConfirmado) || paidByFullCredit;
}

export function didPedidoReceiveOnlinePayment(
  pedido: Pick<
    Pedido,
    | 'pixConfirmado'
    | 'formaPagamento'
    | 'creditoUsado'
    | 'valorTotal'
    | 'subtotal'
    | 'taxaEntrega'
    | 'descontoCupom'
    | 'valorLoja'
    | 'valorEntregador'
    | 'valorApp'
  >
): boolean {
  const totalCents = getPedidoEffectiveTotalCents(pedido);
  const credCents = Math.min(totalCents, Math.max(0, toCents(pedido.creditoUsado)));
  const externalCents = Math.max(0, totalCents - credCents);
  const isCash = String(pedido.formaPagamento ?? '').toUpperCase() === 'DINHEIRO';
  return !isCash && Boolean(pedido.pixConfirmado) && externalCents > 0;
}

export interface PedidoRefundEligibility {
  wasPaid: boolean;
  paidInCaixaCents: number;
  paidWithCreditCents: number;
  paidInCashCents: number;
  refundableCents: number;
  canRefund: boolean;
  isPendingRefund: boolean;
  blockedReason: string;
}

export function getPedidoRefundEligibility(
  pedido: Pick<
    Pedido,
    | 'status'
    | 'devolucaoStatus'
    | 'pixConfirmado'
    | 'formaPagamento'
    | 'creditoUsado'
    | 'valorTotal'
    | 'subtotal'
    | 'taxaEntrega'
    | 'descontoCupom'
    | 'valorLoja'
    | 'valorEntregador'
    | 'valorApp'
  >,
  hasFinancialRefundMov = false
): PedidoRefundEligibility {
  const totalCents = getPedidoEffectiveTotalCents(pedido);
  const credCents = Math.min(totalCents, Math.max(0, toCents(pedido.creditoUsado)));
  const externalCents = Math.max(0, totalCents - credCents);
  const forma = String(pedido.formaPagamento ?? '').toUpperCase();
  const isCash = forma === 'DINHEIRO';
  const paidByFullCredit = totalCents > 0 && credCents >= totalCents;
  const onlineExternalPaid = !isCash && Boolean(pedido.pixConfirmado) && externalCents > 0;

  const paidInCaixaCents = onlineExternalPaid ? externalCents : 0;
  const paidInCashCents =
    isCash && pedido.status === 'ENTREGUE' && externalCents > 0 ? externalCents : 0;
  const wasPaid = isCash
    ? paidByFullCredit || credCents > 0 || pedido.status === 'ENTREGUE'
    : Boolean(pedido.pixConfirmado) || paidByFullCredit;

  if (hasFinancialRefundMov) {
    return {
      wasPaid,
      paidInCaixaCents,
      paidWithCreditCents: credCents,
      paidInCashCents,
      refundableCents: 0,
      canRefund: false,
      isPendingRefund: false,
      blockedReason: 'Devolução financeira já concluída para este pedido.',
    };
  }

  if (pedido.status === 'REEMBOLSADO') {
    return {
      wasPaid: true,
      paidInCaixaCents: 0,
      paidWithCreditCents: credCents,
      paidInCashCents: 0,
      refundableCents: 0,
      canRefund: false,
      isPendingRefund: false,
      blockedReason: 'Pedido já cancelado e reembolsado ao cliente.',
    };
  }

  // Pedido CANCELADO: Saldo BTM (creditoUsado) já é estornado automaticamente no cancelamento.
  // Só existe devolução manual no Caixa se o cliente realmente pagou Pix/Cartão externo.
  if (pedido.status === 'CANCELADO') {
    if (paidInCaixaCents <= 0) {
      const blockedReason = paidByFullCredit || credCents > 0
        ? 'Pedido pago com Saldo BTM já foi estornado automaticamente no cancelamento. Não há valor a devolver no Caixa.'
        : isCash
        ? 'Pedido em Dinheiro cancelado antes da entrega. O cliente não pagou ao Caixa.'
        : 'Cliente não concluiu o pagamento deste pedido. Não há valor pago para devolver.';
      return {
        wasPaid: paidByFullCredit || credCents > 0,
        paidInCaixaCents: 0,
        paidWithCreditCents: credCents,
        paidInCashCents: 0,
        refundableCents: 0,
        canRefund: false,
        isPendingRefund: false,
        blockedReason,
      };
    }
    return {
      wasPaid: true,
      paidInCaixaCents,
      paidWithCreditCents: credCents,
      paidInCashCents: 0,
      refundableCents: paidInCaixaCents,
      canRefund: true,
      isPendingRefund: true,
      blockedReason: '',
    };
  }

  if (!wasPaid) {
    return {
      wasPaid: false,
      paidInCaixaCents: 0,
      paidWithCreditCents: credCents,
      paidInCashCents: 0,
      refundableCents: 0,
      canRefund: false,
      isPendingRefund: false,
      blockedReason: isCash
        ? 'Pedido em Dinheiro ainda não foi entregue/recebido. Não há valor a devolver no Caixa.'
        : 'Cliente não concluiu o pagamento deste pedido. Não há valor pago para devolver.',
    };
  }

  // Para pedidos devolvidos fisicamente à loja (DEVOLVIDO) ou extraviados (NAO_DEVOLVIDO),
  // todo valor efetivamente pago pelo cliente (Pix/Cartão + Saldo BTM usado) é elegível para reembolso no Caixa.
  const refundableCents = Math.min(
    totalCents,
    paidInCaixaCents + credCents + paidInCashCents
  );
  const canRefund = refundableCents > 0;
  const isPendingRefund =
    canRefund &&
    (pedido.devolucaoStatus === 'AGUARDANDO_DEVOLUCAO' ||
      pedido.status === 'DEVOLVIDO' ||
      pedido.status === 'NAO_DEVOLVIDO');

  return {
    wasPaid: true,
    paidInCaixaCents,
    paidWithCreditCents: credCents,
    paidInCashCents,
    refundableCents,
    canRefund,
    isPendingRefund,
    blockedReason: canRefund ? '' : 'Pedido sem valor elegível para devolução.',
  };
}

/**
 * Retorna quanto efetivamente entrou no Caixa do App por este pedido:
 * - CANCELADO: apenas Pix/Cartão externo pago (creditoUsado já foi devolvido automaticamente ao cliente).
 * - Pedido confirmado não cancelado: Pix + Cartão + Saldo BTM usado (exclui apenas a parcela a pagar em Dinheiro na entrega/retirada).
 * - Dinheiro puro: R$ 0,00 (valor fica com a loja ou entregador, e a taxa entra via saldoReceber/saldoDevedor).
 */
export function getPedidoCaixaInflowCents(
  pedido: Pick<
    Pedido,
    | 'status'
    | 'pixConfirmado'
    | 'formaPagamento'
    | 'tipoEntrega'
    | 'creditoUsado'
    | 'valorTotal'
    | 'subtotal'
    | 'taxaEntrega'
    | 'descontoCupom'
    | 'valorLoja'
    | 'valorEntregador'
    | 'valorApp'
  >
): number {
  if (pedido.status === 'REEMBOLSADO') {
    return 0;
  }
  if (pedido.status === 'CANCELADO') {
    return didPedidoReceiveOnlinePayment(pedido)
      ? getPedidoRefundEligibility(pedido).paidInCaixaCents
      : 0;
  }
  if (!isPedidoConfirmedPaid(pedido)) {
    return 0;
  }
  const totalCents = getPedidoEffectiveTotalCents(pedido);
  const cashDueCents = getPedidoCashDueCents(pedido);
  return Math.max(0, totalCents - cashDueCents);
}

/**
 * Verdadeiro somente quando a receita do pedido (valorApp) já foi realizada:
 * - Online (Pix/Cartão/Saldo integral): assim que o pagamento é confirmado (exceto cancelado/devolvido/não devolvido).
 * - Dinheiro (integral ou parcial): somente após a entrega/retirada ser concluída (ENTREGUE).
 */
export function isPedidoRevenueRealized(
  pedido: Pick<
    Pedido,
    | 'status'
    | 'pixConfirmado'
    | 'formaPagamento'
    | 'tipoEntrega'
    | 'creditoUsado'
    | 'valorTotal'
    | 'subtotal'
    | 'taxaEntrega'
    | 'descontoCupom'
    | 'valorLoja'
    | 'valorEntregador'
    | 'valorApp'
    | 'isBrindeBtm'
  >
): boolean {
  if (pedido.isBrindeBtm) {
    return false;
  }
  if (
    pedido.status === 'CANCELADO' ||
    pedido.status === 'REEMBOLSADO' ||
    pedido.status === 'DEVOLVIDO' ||
    pedido.status === 'NAO_DEVOLVIDO'
  ) {
    return false;
  }
  if (!isPedidoConfirmedPaid(pedido)) return false;
  const cashDueCents = getPedidoCashDueCents(pedido);
  if (cashDueCents > 0) {
    return pedido.status === 'ENTREGUE';
  }
  return true;
}

/**
 * Verdadeiro apenas quando existe dinheiro físico pendente de recebimento por um entregador do APP
 * (nunca para Retirada na Loja, Entregador Próprio ou pedido já liquidado no saldo do entregador).
 */
export function isPedidoDriverCashPending(
  pedido: Pick<
    Pedido,
    | 'status'
    | 'formaPagamento'
    | 'tipoEntrega'
    | 'entregadorOrigem'
    | 'pagoEntregador'
    | 'creditoUsado'
    | 'valorTotal'
    | 'subtotal'
    | 'taxaEntrega'
    | 'descontoCupom'
    | 'valorLoja'
    | 'valorEntregador'
    | 'valorApp'
  >
): boolean {
  if (
    pedido.status === 'CANCELADO' ||
    pedido.status === 'REEMBOLSADO' ||
    pedido.status === 'DEVOLVIDO' ||
    pedido.status === 'NAO_DEVOLVIDO'
  ) {
    return false;
  }
  if (pedido.tipoEntrega === 'RETIRADA' || pedido.entregadorOrigem === 'PROPRIO') {
    return false;
  }
  if (pedido.pagoEntregador) return false;
  return getPedidoCashDueCents(pedido) > 0;
}

/**
 * Calcula o delta líquido (em centavos) que a loja e o entregador efetivamente receberam
 * no fechamento de um pedido (considerando taxa de espera na loja e dinheiro recebido direto).
 */
export function getPedidoSettledPartyDeltas(
  pedido: Pick<
    Pedido,
    | 'formaPagamento'
    | 'parcelasCartao'
    | 'tipoEntrega'
    | 'entregadorOrigem'
    | 'entregadorId'
    | 'creditoUsado'
    | 'valorTotal'
    | 'subtotal'
    | 'taxaEntrega'
    | 'descontoCupom'
    | 'valorLoja'
    | 'taxaLoja'
    | 'valorEntregador'
    | 'valorApp'
    | 'taxaEsperaLoja'
    | 'pagoLoja'
    | 'pagoEntregador'
    | 'status'
  >
): {
  waitFeeCents: number;
  storeNetDeltaCents: number;
  driverNetDeltaCents: number;
  isStoreDirectCash: boolean;
  cashDueCents: number;
} {
  const waitFeeCents = Math.min(
    STORE_WAIT_FEE_MAX_CENTS,
    Math.max(0, toCents(pedido.taxaEsperaLoja))
  );
  const summary = computePedidoStorePaymentSummary(pedido, waitFeeCents);
  const valorEntCents = Math.max(0, toCents(pedido.valorEntregador));
  const driverBaseCents =
    pedido.status === 'DEVOLVIDO'
      ? valorEntCents
      : valorEntCents + (pedido.entregadorId && pedido.entregadorOrigem !== 'PROPRIO' ? waitFeeCents : 0);
  const driverNetDeltaCents =
    summary.cashDueCents > 0 && !summary.isStoreDirectCash
      ? driverBaseCents - summary.cashDueCents
      : driverBaseCents;

  return {
    waitFeeCents,
    storeNetDeltaCents: summary.netStoreSaldoDeltaCents,
    driverNetDeltaCents,
    isStoreDirectCash: summary.isStoreDirectCash,
    cashDueCents: summary.cashDueCents,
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
export function getDevolucaoNetProfitImpactCents(
  mov: Pick<CaixaMovimentacao, 'valor' | 'descontoLojista' | 'descontoEntregador'>,
  linkedPedido?: Pick<
    Pedido,
    | 'status'
    | 'devolucaoStatus'
    | 'pixConfirmado'
    | 'formaPagamento'
    | 'parcelasCartao'
    | 'tipoEntrega'
    | 'entregadorOrigem'
    | 'entregadorId'
    | 'creditoUsado'
    | 'valorTotal'
    | 'subtotal'
    | 'taxaEntrega'
    | 'descontoCupom'
    | 'valorLoja'
    | 'taxaLoja'
    | 'valorEntregador'
    | 'valorApp'
    | 'taxaEsperaLoja'
    | 'pagoLoja'
    | 'pagoEntregador'
  >
): number {
  const valCents = Math.max(0, toCents(mov.valor));
  const descLojaCents = Math.max(0, toCents(mov.descontoLojista));
  const descEntCents = Math.max(0, toCents(mov.descontoEntregador));
  if (!linkedPedido) {
    return descLojaCents + descEntCents - valCents;
  }
  const inflowCents = getPedidoCaixaInflowCents(linkedPedido);
  const settled = getPedidoSettledPartyDeltas(linkedPedido);
  const creditedStoreCents =
    linkedPedido.pagoLoja || descLojaCents > 0 ? settled.storeNetDeltaCents : 0;
  const creditedDriverCents =
    linkedPedido.pagoEntregador || descEntCents > 0 ? settled.driverNetDeltaCents : 0;
  return inflowCents - creditedStoreCents - creditedDriverCents + descLojaCents + descEntCents - valCents;
}

export function getDevolucaoUnrecoveredLossCents(
  mov: Pick<CaixaMovimentacao, 'valor' | 'descontoLojista' | 'descontoEntregador'>,
  linkedPedido?: Pick<
    Pedido,
    | 'status'
    | 'devolucaoStatus'
    | 'pixConfirmado'
    | 'formaPagamento'
    | 'parcelasCartao'
    | 'tipoEntrega'
    | 'entregadorOrigem'
    | 'entregadorId'
    | 'creditoUsado'
    | 'valorTotal'
    | 'subtotal'
    | 'taxaEntrega'
    | 'descontoCupom'
    | 'valorLoja'
    | 'taxaLoja'
    | 'valorEntregador'
    | 'valorApp'
    | 'taxaEsperaLoja'
    | 'pagoLoja'
    | 'pagoEntregador'
  >
): number {
  const impact = getDevolucaoNetProfitImpactCents(mov, linkedPedido);
  return impact < 0 ? Math.abs(impact) : 0;
}

export function getPedidoCashDueCents(
  pedido: Pick<
    Pedido,
    | 'formaPagamento'
    | 'tipoEntrega'
    | 'creditoUsado'
    | 'valorTotal'
    | 'subtotal'
    | 'taxaEntrega'
    | 'descontoCupom'
    | 'valorLoja'
    | 'valorEntregador'
    | 'valorApp'
  >
): number {
  if (String(pedido.formaPagamento ?? '').toUpperCase() !== 'DINHEIRO') {
    return 0;
  }
  const totalCents = getPedidoEffectiveTotalCents(pedido);
  const credCents = Math.min(totalCents, Math.max(0, toCents(pedido.creditoUsado)));
  return Math.max(0, totalCents - credCents);
}

export function isPedidoCashInDriverHand(
  pedido: Pick<Pedido, 'formaPagamento' | 'tipoEntrega'> &
    Partial<
      Pick<
        Pedido,
        | 'creditoUsado'
        | 'valorTotal'
        | 'subtotal'
        | 'taxaEntrega'
        | 'descontoCupom'
        | 'valorLoja'
        | 'valorEntregador'
        | 'valorApp'
      >
    >
): boolean {
  if (String(pedido.formaPagamento ?? '').toUpperCase() !== 'DINHEIRO') {
    return false;
  }
  const totalCents =
    pedido.valorTotal !== undefined || pedido.subtotal !== undefined
      ? getPedidoEffectiveTotalCents({
          valorTotal: pedido.valorTotal ?? '0.00',
          subtotal: pedido.subtotal ?? '0.00',
          taxaEntrega: pedido.taxaEntrega ?? '0.00',
          descontoCupom: pedido.descontoCupom ?? '0.00',
          valorLoja: pedido.valorLoja ?? '0.00',
          valorEntregador: pedido.valorEntregador ?? '0.00',
          valorApp: pedido.valorApp ?? '0.00',
        })
      : 0;
  if (totalCents > 0) {
    const credCents = Math.max(0, toCents(pedido.creditoUsado));
    return totalCents - credCents > 0;
  }
  return true;
}

export interface SignedBalanceDeltaResult {
  nextReceberCents: number;
  nextDevedorCents: number;
  deductedFromReceberCents: number;
  addedToDevedorCents: number;
  offsetDevedorCents: number;
  addedToReceberCents: number;
}

/**
 * Aplica um delta financeiro assinado (+/- centavos) no par (saldoReceber, saldoDevedor):
 * - Delta negativo (ex: taxa de R$ 0,94 em retirada em dinheiro): desconta primeiro do saldoReceber;
 *   apenas o eventual excedente vai para saldoDevedor.
 * - Delta positivo (ex: repasse Pix/Cartão/Saldo): quita primeiro eventual saldoDevedor pendente
 *   e credita o restante em saldoReceber.
 * Invariante garantida: (nextReceber - nextDevedor) === (curReceber - curDevedor) + deltaCents.
 */
export function applySignedDeltaToReceberDevedor(
  curReceberCents: number,
  curDevedorCents: number,
  deltaCents: number
): SignedBalanceDeltaResult {
  const safeReceber = Math.max(0, Math.round(curReceberCents));
  const safeDevedor = Math.max(0, Math.round(curDevedorCents));
  const delta = Math.round(deltaCents);

  if (delta >= 0) {
    const offsetDevedorCents = Math.min(safeDevedor, delta);
    const nextDevedorCents = safeDevedor - offsetDevedorCents;
    const addedToReceberCents = delta - offsetDevedorCents;
    const nextReceberCents = safeReceber + addedToReceberCents;
    return {
      nextReceberCents,
      nextDevedorCents,
      deductedFromReceberCents: 0,
      addedToDevedorCents: 0,
      offsetDevedorCents,
      addedToReceberCents,
    };
  }

  const debitCents = Math.abs(delta);
  const deductedFromReceberCents = Math.min(safeReceber, debitCents);
  const nextReceberCents = safeReceber - deductedFromReceberCents;
  const addedToDevedorCents = debitCents - deductedFromReceberCents;
  const nextDevedorCents = safeDevedor + addedToDevedorCents;
  return {
    nextReceberCents,
    nextDevedorCents,
    deductedFromReceberCents,
    addedToDevedorCents,
    offsetDevedorCents: 0,
    addedToReceberCents: 0,
  };
}

export interface PedidoStorePaymentSummary {
  totalPedidoCents: number;
  creditoUsadoCents: number;
  valorLojaCents: number;
  taxaLojaCents: number;
  valorAppCents: number;
  cashDueCents: number;
  isStoreDirectCash: boolean;
  isPaidOnlineOrCredit: boolean;
  paidByFullCredit: boolean;
  hasPartialCredit: boolean;
  netStoreSaldoDeltaCents: number;
  feeDeductedFromSaldoCents: number;
  creditToSaldoCents: number;
  paymentMethodLabel: string;
}

export function computePedidoStorePaymentSummary(
  pedido: Pick<
    Pedido,
    | 'formaPagamento'
    | 'parcelasCartao'
    | 'tipoEntrega'
    | 'entregadorOrigem'
    | 'entregadorId'
    | 'creditoUsado'
    | 'valorTotal'
    | 'subtotal'
    | 'taxaEntrega'
    | 'descontoCupom'
    | 'valorLoja'
    | 'taxaLoja'
    | 'valorEntregador'
    | 'valorApp'
  >,
  waitFeeCents = 0
): PedidoStorePaymentSummary {
  const totalPedidoCents = getPedidoEffectiveTotalCents(pedido);
  const creditoUsadoCents = Math.min(
    totalPedidoCents,
    Math.max(0, toCents(pedido.creditoUsado))
  );
  const valorLojaCents = Math.max(0, toCents(pedido.valorLoja));
  const taxaLojaCents = Math.max(0, toCents(pedido.taxaLoja));
  const valorAppCents = Math.max(0, toCents(pedido.valorApp));
  const cashDueCents = getPedidoCashDueCents(pedido);
  const paidByFullCredit =
    totalPedidoCents > 0 && creditoUsadoCents >= totalPedidoCents;
  const hasPartialCredit = creditoUsadoCents > 0 && !paidByFullCredit;
  const isStoreDirectCash =
    cashDueCents > 0 &&
    (pedido.tipoEntrega === 'RETIRADA' ||
      pedido.entregadorOrigem === 'PROPRIO' ||
      !pedido.entregadorId);
  const isPaidOnlineOrCredit = cashDueCents === 0;
  const safeWaitFeeCents = Math.max(0, Math.round(waitFeeCents));
  const netStoreSaldoDeltaCents = isStoreDirectCash
    ? valorLojaCents - cashDueCents - safeWaitFeeCents
    : valorLojaCents - safeWaitFeeCents;
  const feeDeductedFromSaldoCents =
    netStoreSaldoDeltaCents < 0 ? Math.abs(netStoreSaldoDeltaCents) : 0;
  const creditToSaldoCents =
    netStoreSaldoDeltaCents > 0 ? netStoreSaldoDeltaCents : 0;

  const rawForma = String(pedido.formaPagamento ?? 'PIX').toUpperCase();
  const baseLabel = paidByFullCredit
    ? 'Saldo BTM'
    : rawForma === 'DINHEIRO'
    ? 'Dinheiro'
    : rawForma === 'CARTAO'
    ? pedido.parcelasCartao && pedido.parcelasCartao > 1
      ? `Cartão (${pedido.parcelasCartao}x)`
      : 'Cartão'
    : 'Pix';
  const paymentMethodLabel = hasPartialCredit
    ? `Saldo BTM + ${baseLabel}`
    : baseLabel;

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
    paymentMethodLabel,
  };
}

export function formatCaixaFormaFromPedido(
  pedido: Pick<Pedido, 'formaPagamento' | 'creditoUsado' | 'valorTotal'>
): CaixaFormaPagamento {
  const totalCents = Math.max(0, toCents(pedido.valorTotal));
  const credCents = Math.max(0, toCents(pedido.creditoUsado));
  if (totalCents > 0 && credCents >= totalCents) return 'Saldo';
  const f = String(pedido.formaPagamento ?? '').toUpperCase();
  if (f === 'CARTAO') return 'Cartão';
  if (f === 'DINHEIRO') return 'Dinheiro';
  return 'Pix';
}

export interface CaixaAjusteFinanceiroConfig {
  taxaEntregaPadrao: number;
  valorMinimoPedido: number;
  taxaCancelamento: number;
  formasPagamentoAceitas: {
    pix: boolean;
    cartao: boolean;
    dinheiro: boolean;
    saldo: boolean;
  };
  repasseModo: 'MANUAL' | 'AUTOMATICO';
  repassePrazoDias: number;
}

export const DEFAULT_CAIXA_AJUSTE_FINANCEIRO: CaixaAjusteFinanceiroConfig = {
  taxaEntregaPadrao: 5,
  valorMinimoPedido: 15,
  taxaCancelamento: 0,
  formasPagamentoAceitas: {
    pix: true,
    cartao: true,
    dinheiro: true,
    saldo: true,
  },
  repasseModo: 'MANUAL',
  repassePrazoDias: 7,
};

export function parseCaixaMovimentacoes(
  configs: Array<{ chave: string; valor: string }> | undefined | null
): CaixaMovimentacao[] {
  const row = (Array.isArray(configs) ? configs : []).find(
    (c) => c.chave === CAIXA_MOVIMENTACOES_CONFIG_KEY
  );
  if (!row?.valor) return [];
  try {
    const parsed = JSON.parse(row.valor);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is CaixaMovimentacao => Boolean(item && typeof item === 'object' && item.id))
      .sort((a, b) => Date.parse(b.dataHora || '') - Date.parse(a.dataHora || ''));
  } catch {
    return [];
  }
}

export function parseCaixaAjusteFinanceiro(
  configs: Array<{ chave: string; valor: string }> | undefined | null
): CaixaAjusteFinanceiroConfig {
  const row = (Array.isArray(configs) ? configs : []).find(
    (c) => c.chave === CAIXA_AJUSTE_FINANCEIRO_CONFIG_KEY
  );
  if (!row?.valor) return { ...DEFAULT_CAIXA_AJUSTE_FINANCEIRO };
  try {
    const parsed = JSON.parse(row.valor) as Partial<CaixaAjusteFinanceiroConfig>;
    return {
      taxaEntregaPadrao: Math.max(
        0,
        Number(parsed.taxaEntregaPadrao ?? DEFAULT_CAIXA_AJUSTE_FINANCEIRO.taxaEntregaPadrao) || 0
      ),
      valorMinimoPedido: Math.max(
        0,
        Number(parsed.valorMinimoPedido ?? DEFAULT_CAIXA_AJUSTE_FINANCEIRO.valorMinimoPedido) || 0
      ),
      taxaCancelamento: Math.max(
        0,
        Number(parsed.taxaCancelamento ?? DEFAULT_CAIXA_AJUSTE_FINANCEIRO.taxaCancelamento) || 0
      ),
      formasPagamentoAceitas: {
        pix: parsed.formasPagamentoAceitas?.pix !== false,
        cartao: parsed.formasPagamentoAceitas?.cartao !== false,
        dinheiro: true,
        saldo: parsed.formasPagamentoAceitas?.saldo !== false,
      },
      repasseModo: parsed.repasseModo === 'AUTOMATICO' ? 'AUTOMATICO' : 'MANUAL',
      repassePrazoDias: Math.max(
        1,
        Math.min(60, Math.round(Number(parsed.repassePrazoDias ?? 7) || 7))
      ),
    };
  } catch {
    return { ...DEFAULT_CAIXA_AJUSTE_FINANCEIRO };
  }
}

export const ATENDIMENTO_SALDO_MOVS_CONFIG_KEY = 'btm_atendimento_saldo_movs_v1';

export type AtendimentoAlvoTipo = 'CLIENTE' | 'LOJA' | 'ENTREGADOR';
export type AtendimentoSaldoOperacao = 'EDITAR' | 'DAR' | 'ZERAR';

export interface AtendimentoSaldoMov {
  id: string;
  alvoTipo: AtendimentoAlvoTipo;
  alvoId: number;
  alvoNome: string;
  operacao: AtendimentoSaldoOperacao;
  valorDelta: string;
  saldoAntes: string;
  saldoDepois: string;
  motivo: string;
  quemMexeu: string;
  dataHora: string;
}

export function parseAtendimentoSaldoMovs(
  configs: Array<{ chave: string; valor: string }> | undefined | null
): AtendimentoSaldoMov[] {
  const row = (Array.isArray(configs) ? configs : []).find(
    (c) => c.chave === ATENDIMENTO_SALDO_MOVS_CONFIG_KEY
  );
  if (!row?.valor) return [];
  try {
    const parsed = JSON.parse(row.valor);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is AtendimentoSaldoMov =>
          Boolean(item && typeof item === 'object' && item.id && item.alvoTipo)
      )
      .sort((a, b) => Date.parse(b.dataHora || '') - Date.parse(a.dataHora || ''));
  } catch {
    return [];
  }
}

export interface CaixaFinancialSnapshot {
  entradasCents: number;
  saidasCents: number;
  devolucoesCents: number;
  saldoEmCaixaCents: number;
  aReceberEntregadorCents: number;
  totalTaxaAppCents: number;
  ajusteLucroManualCents: number;
  impactoLiquidoDevolucoesCents: number;
  perdaNaoRecuperadaDevolucoesCents: number;
  custoRetornoSemEntradaCents: number;
  lucroLiquidoTotalCents: number;
  lucroBrutoHojeCents: number;
  lucroBrutoSemanaCents: number;
  lucroBrutoMesCents: number;
  lucroHojeCents: number;
  lucroSemanaCents: number;
  lucroMesCents: number;
  totalPagarLojistasCents: number;
  totalPagarEntregadoresCents: number;
  totalSaldoDevedorLojasCents: number;
  totalSaldoDevedorEntregadoresCents: number;
  totalSaldoDevedorCents: number;
  reservadoPedidosEmAndamentoCents: number;
  reservadoDevolucoesPendentesCents: number;
  totalPagoSociosCents: number;
  saldoLiquidoLivreCaixaCents: number;
  patrimonioLiquidoEsperadoCents: number;
  reconciliacaoDiferencaCents: number;
  refundedPedidoIds: Set<number>;
}

/**
 * Motor único e determinístico do Caixa do ADM (Prova dos 9 — Zero Prejuízo).
 * Garante a identidade contábil exata em centavos:
 *   (Saldo em Caixa - A Pagar Lojas - A Pagar Entregadores - Reservado em Andamento - Devoluções Pendentes)
 *   + Saldo Devedor (Lojas + Entregadores)
 *   === Lucro Líquido Total do App - Repasses a Sócios
 */
export function computeCaixaFinancialSnapshot(params: {
  pedidos: Pedido[];
  lojas: Array<Pick<Loja, 'saldoReceber' | 'saldoDevedor'>>;
  entregadores: Array<Pick<Entregador, 'saldoReceber' | 'saldoDevedor'>>;
  movimentacoes: CaixaMovimentacao[];
  resetAtMs?: number;
  nowMs?: number;
}): CaixaFinancialSnapshot {
  const { pedidos, lojas, entregadores, movimentacoes } = params;
  const resetAtMs = Math.max(0, Number(params.resetAtMs ?? 0) || 0);
  const hasResetCutoff = resetAtMs > 0;
  const now = new Date(params.nowMs ?? Date.now());
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const weekStart = todayStart - 6 * 24 * 60 * 60 * 1000;
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();

  const pedidoById = new Map<number, Pedido>();
  for (const p of pedidos) {
    pedidoById.set(p.id, p);
  }

  const effectiveMovs = hasResetCutoff
    ? movimentacoes.filter((m) => {
        const ms = Date.parse(m.dataHora || '');
        return Number.isFinite(ms) && ms >= resetAtMs;
      })
    : movimentacoes;

  const effectivePedidos = hasResetCutoff
    ? pedidos.filter((p) => {
        const ms = Date.parse(p.updatedAt || p.createdAt || '');
        return Number.isFinite(ms) && ms >= resetAtMs;
      })
    : pedidos;

  const refundedPedidoIds = new Set<number>();
  for (const m of effectiveMovs) {
    if (m.tipo === 'DEVOLUCAO_CLIENTE' && m.pedidoId) {
      refundedPedidoIds.add(Number(m.pedidoId));
    }
  }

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

  const recordedOrderIds = new Set<number>();
  const recordedTipOrderIds = new Set<number>();
  const recordedDriverCashIds = new Set<number>();

  for (const m of effectiveMovs) {
    const valCents = Math.max(0, toCents(m.valor));
    const ms = Date.parse(m.dataHora || '');

    if (m.tipo === 'ENTRADA_PEDIDO') {
      const linkedP = m.pedidoId ? pedidoById.get(Number(m.pedidoId)) : undefined;
      if (linkedP) {
        if (recordedOrderIds.has(linkedP.id)) continue;
        recordedOrderIds.add(linkedP.id);
        entradasCents += getPedidoCaixaInflowCents(linkedP);
      } else {
        entradasCents += valCents;
      }
      continue;
    }

    if (m.tipo === 'ENTRADA_GORJETA') {
      if (m.pedidoId) {
        const pid = Number(m.pedidoId);
        if (recordedTipOrderIds.has(pid)) continue;
        recordedTipOrderIds.add(pid);
      }
      entradasCents += valCents;
      continue;
    }

    if (m.tipo === 'A_RECEBER_ENTREGADOR') {
      const linkedP = m.pedidoId ? pedidoById.get(Number(m.pedidoId)) : undefined;
      if (linkedP) {
        if (recordedDriverCashIds.has(linkedP.id)) continue;
        recordedDriverCashIds.add(linkedP.id);
        if (isPedidoDriverCashPending(linkedP)) {
          aReceberEntregadorCents += getPedidoCashDueCents(linkedP);
        }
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

    if (m.tipo === 'DEVOLUCAO_CLIENTE') {
      devolucoesCents += valCents;
      const linkedP = m.pedidoId ? pedidoById.get(Number(m.pedidoId)) : undefined;
      const impact = getDevolucaoNetProfitImpactCents(m, linkedP);
      impactoLiquidoDevolucoesCents += impact;
      if (impact < 0) {
        perdaNaoRecuperadaDevolucoesCents += Math.abs(impact);
      }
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
      if (isCaixaSaldoCompromissoTipo(m.tipo)) {
        continue;
      }
    }

    if (m.tipo === 'PAGAMENTO_SOCIO') {
      totalPagoSociosCents += valCents;
    }

    if (m.direcao === 'ENTRADA') {
      entradasCents += valCents;
    } else if (m.direcao === 'SAIDA') {
      saidasCents += valCents;
    }
  }

  // Garante que todo pedido pago ou gorjeta paga sem movimentação persistida ainda entre no Caixa (zero omissão)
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
    if (
      p.gorjetaPaga &&
      toCents(p.gorjetaEntregador) > 0 &&
      !recordedTipOrderIds.has(p.id) &&
      p.status !== 'CANCELADO' &&
      p.status !== 'REEMBOLSADO'
    ) {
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
    const isRefunded = refundedPedidoIds.has(p.id) || p.status === 'REEMBOLSADO';
    if (isRefunded) continue;

    const inflowCents = getPedidoCaixaInflowCents(p);
    const settled = getPedidoSettledPartyDeltas(p);
    const creditedStoreCents = p.pagoLoja ? settled.storeNetDeltaCents : 0;
    const creditedDriverCents = p.pagoEntregador ? settled.driverNetDeltaCents : 0;

    if (isPedidoRevenueRealized(p)) {
      const appFeeCents = Math.max(0, toCents(p.valorApp));
      totalTaxaAppCents += appFeeCents;
      const ms = Date.parse(p.createdAt || '');
      if (Number.isFinite(ms)) {
        if (ms >= todayStart) lucroBrutoHojeCents += appFeeCents;
        if (ms >= weekStart) lucroBrutoSemanaCents += appFeeCents;
        if (ms >= monthStart) lucroBrutoMesCents += appFeeCents;
      }
      const pendingStoreCents = p.pagoLoja ? 0 : settled.storeNetDeltaCents;
      const pendingDriverCents =
        p.pagoEntregador || settled.driverNetDeltaCents === 0
          ? 0
          : settled.driverNetDeltaCents;
      reservadoPedidosEmAndamentoCents += pendingStoreCents + pendingDriverCents;
    } else if (
      p.status === 'CANCELADO' ||
      p.status === 'DEVOLVIDO' ||
      p.status === 'NAO_DEVOLVIDO'
    ) {
      const pendingRefundNetCents = inflowCents - creditedStoreCents - creditedDriverCents;
      if (pendingRefundNetCents > 0) {
        reservadoDevolucoesPendentesCents += pendingRefundNetCents;
      } else if (pendingRefundNetCents < 0) {
        custoRetornoSemEntradaCents += Math.abs(pendingRefundNetCents);
      }
    } else {
      const pendingCashOrderNetCents = inflowCents - creditedStoreCents - creditedDriverCents;
      if (pendingCashOrderNetCents > 0) {
        reservadoPedidosEmAndamentoCents += pendingCashOrderNetCents;
      }
    }
  }

  const saldoEmCaixaCents = entradasCents - saidasCents - devolucoesCents;
  const totalPagarLojistasCents = lojas.reduce(
    (acc, l) => acc + Math.max(0, toCents(l.saldoReceber)),
    0
  );
  const totalPagarEntregadoresCents = entregadores.reduce(
    (acc, e) => acc + Math.max(0, toCents(e.saldoReceber)),
    0
  );
  const totalSaldoDevedorLojasCents = lojas.reduce(
    (acc, l) => acc + Math.max(0, toCents(l.saldoDevedor)),
    0
  );
  const totalSaldoDevedorEntregadoresCents = entregadores.reduce(
    (acc, e) => acc + Math.max(0, toCents(e.saldoDevedor)),
    0
  );
  const totalSaldoDevedorCents =
    totalSaldoDevedorLojasCents + totalSaldoDevedorEntregadoresCents;

  const lucroLiquidoTotalCents =
    totalTaxaAppCents +
    ajusteLucroManualCents +
    impactoLiquidoDevolucoesCents -
    custoRetornoSemEntradaCents;

  const lucroHojeCents = lucroBrutoHojeCents + ajusteLucroHojeCents;
  const lucroSemanaCents = lucroBrutoSemanaCents + ajusteLucroSemanaCents;
  const lucroMesCents = lucroBrutoMesCents + ajusteLucroMesCents;

  const saldoLiquidoLivreCaixaCents =
    saldoEmCaixaCents -
    totalPagarLojistasCents -
    totalPagarEntregadoresCents -
    reservadoPedidosEmAndamentoCents -
    reservadoDevolucoesPendentesCents;

  const patrimonioLiquidoEsperadoCents = lucroLiquidoTotalCents - totalPagoSociosCents;
  const reconciliacaoDiferencaCents =
    saldoLiquidoLivreCaixaCents + totalSaldoDevedorCents - patrimonioLiquidoEsperadoCents;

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
    refundedPedidoIds,
  };
}



