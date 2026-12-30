import { formatBRL } from '../types/btm.ts';
import type {
  SupportCategoryId,
  SupportOrderSnapshot,
  SupportPriority,
  SupportUserContext,
} from './support-triage.ts';

export interface ClientQuickGroup {
  id: 'pedido' | 'pagamento' | 'conta' | 'outro';
  title: string;
  items: Array<{
    id: string;
    label: string;
    prompt: string;
    categoria: SupportCategoryId;
  }>;
}

export const CLIENT_QUICK_GROUPS: ClientQuickGroup[] = [
  {
    id: 'pedido',
    title: 'Meu pedido',
    items: [
      {
        id: 'cli-onde',
        label: 'Cadê meu pedido?',
        prompt: 'Cadê meu pedido?',
        categoria: 'PEDIDO',
      },
      {
        id: 'cli-atraso',
        label: 'Está demorando',
        prompt: 'Meu pedido está demorando',
        categoria: 'PEDIDO',
      },
      {
        id: 'cli-cancelar',
        label: 'Quero cancelar',
        prompt: 'Quero cancelar meu pedido',
        categoria: 'PEDIDO',
      },
      {
        id: 'cli-item',
        label: 'Item errado',
        prompt: 'Veio item errado ou faltando',
        categoria: 'PEDIDO',
      },
    ],
  },
  {
    id: 'pagamento',
    title: 'Pagamento',
    items: [
      {
        id: 'cli-paguei',
        label: 'Paguei e não foi',
        prompt: 'Paguei e não confirmou',
        categoria: 'PAGAMENTO_REEMBOLSO',
      },
      {
        id: 'cli-estorno',
        label: 'Quero estorno',
        prompt: 'Quero meu dinheiro de volta',
        categoria: 'PAGAMENTO_REEMBOLSO',
      },
      {
        id: 'cli-saldo',
        label: 'Saldo BTM',
        prompt: 'Quero saber sobre meu saldo BTM',
        categoria: 'PAGAMENTO_REEMBOLSO',
      },
      {
        id: 'cli-pagamento',
        label: 'Formas de pagar',
        prompt: 'Dúvida sobre forma de pagamento',
        categoria: 'PAGAMENTO_REEMBOLSO',
      },
    ],
  },
  {
    id: 'conta',
    title: 'Conta',
    items: [
      {
        id: 'cli-end-errado',
        label: 'Endereço errado',
        prompt: 'Coloquei o endereço errado',
        categoria: 'CADASTRO_CONTA',
      },
      {
        id: 'cli-trocar-end',
        label: 'Trocar endereço',
        prompt: 'Como troco meu endereço?',
        categoria: 'CADASTRO_CONTA',
      },
      {
        id: 'cli-cupom',
        label: 'Dúvida no cupom',
        prompt: 'Dúvida sobre cupom',
        categoria: 'CADASTRO_CONTA',
      },
      {
        id: 'cli-conta',
        label: 'Minha conta',
        prompt: 'Dúvida sobre minha conta',
        categoria: 'CADASTRO_CONTA',
      },
    ],
  },
  {
    id: 'outro',
    title: 'Outro assunto',
    items: [
      {
        id: 'cli-motoboy',
        label: 'Entregador não chegou',
        prompt: 'O motoboy não chegou',
        categoria: 'ENTREGA_ROTA',
      },
      {
        id: 'cli-outro',
        label: 'Outro assunto',
        prompt: 'Quero falar de outro assunto',
        categoria: 'OUTRO',
      },
    ],
  },
];

export type ClientIntentId =
  | 'PEDIDO_STATUS'
  | 'PEDIDO_ATRASO'
  | 'PEDIDO_CANCELAR'
  | 'ENTREGADOR_NAO_CHEGOU'
  | 'ITEM_ERRADO'
  | 'PAGAMENTO_NAO_CONFIRMOU'
  | 'PAGAMENTO_ESTORNO'
  | 'SALDO_CARTEIRA'
  | 'FORMA_PAGAMENTO'
  | 'ENDERECO_ERRADO'
  | 'TROCAR_ENDERECO'
  | 'CUPOM'
  | 'CONTA'
  | 'CODIGO_ENTREGA'
  | 'RETIRADA'
  | 'SAUDACAO'
  | 'AGRADECIMENTO'
  | 'FOLLOWUP_VALOR'
  | 'FOLLOWUP_PAGAMENTO'
  | 'FOLLOWUP_LOJA'
  | 'FOLLOWUP_STATUS'
  | 'FALAR_HUMANO'
  | 'OUTRO_ASSUNTO'
  | 'UNKNOWN';

export interface ClientConversationMemory {
  lastIntent: ClientIntentId | null;
  lastCategory: SupportCategoryId | null;
  lastOrderId: number | null;
  unknownAttempts: number;
}

export interface ClientRobotResult {
  reply: string;
  intent: ClientIntentId;
  categoria: SupportCategoryId;
  prioridade: SupportPriority;
  precisaHumano: boolean;
  offerHumanCard: boolean;
  showQuickGroups: boolean;
  motivoEscalonamento: string;
  resumoOrganizado: string;
  pedidoRelacionado: string;
  orderId: number | null;
  sugestoesRapidas: string[];
  disambiguationOptions: Array<{ label: string; prompt: string; categoria: SupportCategoryId }>;
  nextMemory: ClientConversationMemory;
}

const DEFAULT_STATUS_LABELS: Record<string, string> = {
  AGUARDANDO_CONFIRMACAO: 'Aguardando pagamento',
  NOVO: 'Pagamento aprovado',
  ACEITO: 'Preparando o pedido',
  PRONTO: 'Pronto para coleta',
  AGUARDANDO_ENTREGADOR: 'Aguardando entregador',
  EM_ENTREGA: 'Em entrega',
  ENTREGUE: 'Entregue',
  CANCELADO: 'Cancelado',
  REEMBOLSADO: 'Reembolsado',
  DEVOLVIDO: 'Devolvido',
  NAO_DEVOLVIDO: 'Não devolvido',
};

const ACTIVE_STATUS_SET = new Set([
  'AGUARDANDO_CONFIRMACAO',
  'NOVO',
  'ACEITO',
  'PRONTO',
  'AGUARDANDO_ENTREGADOR',
  'EM_ENTREGA',
]);

function getFirstName(fullName?: string): string {
  const clean = String(fullName ?? '').trim();
  if (!clean) return 'cliente';
  const first = clean.split(/\s+/)[0] || '';
  if (!first || first.toLowerCase() === 'cliente') return 'cliente';
  return first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
}

export function normalizePtText(input: string): string {
  return String(input ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9#\s]/g, ' ')
    .replace(/([a-z])\1{2,}/g, '$1$1')
    .replace(/\b(vc|vce)\b/g, 'voce')
    .replace(/\b(pq|pque)\b/g, 'porque')
    .replace(/\b(n|nn|nao)\b/g, 'nao')
    .replace(/\b(ta|tá)\b/g, 'esta')
    .replace(/\b(to|tô)\b/g, 'estou')
    .replace(/\b(qdo|qnd)\b/g, 'quando')
    .replace(/\b(tb|tbm)\b/g, 'tambem')
    .replace(/\b(mt|mto)\b/g, 'muito')
    .replace(/\b(ent)\b/g, 'entregador')
    .replace(/\b(end|enderec|endr|endere)\b/g, 'endereco')
    .replace(/\b(pedid|pdd)\b/g, 'pedido')
    .replace(/\b(pgto|pagto|pague|pg)\b/g, 'paguei')
    .replace(/\b(canc|cancela|cancel)\b/g, 'cancelar')
    .replace(/\b(dinhero|dindin|dinh|grna|grana)\b/g, 'dinheiro')
    .replace(/\b(vouta|volt|volta)\b/g, 'volta')
    .replace(/\b(errad|errd|incoreto|incorreto)\b/g, 'errado')
    .replace(/\b(motoboi|motok|motoqueiro|motoca|entregadr|entregado)\b/g, 'motoboy')
    .replace(/\b(cd|kd|cadee)\b/g, 'cade')
    .replace(/\b(demora|demorand|atrasad|atraso|atrasou)\b/g, 'demorando')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  const curr = new Array<number>(b.length + 1);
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

function hasFuzzyToken(tokens: string[], target: string, maxDist = 1): boolean {
  for (const t of tokens) {
    if (t === target) return true;
    if (target.length >= 5 && t.length >= 4 && levenshtein(t, target) <= maxDist) {
      return true;
    }
  }
  return false;
}

function formatPaymentLabel(raw?: string): string {
  const up = String(raw ?? '').trim().toUpperCase();
  if (!up) return 'não informada';
  if (up === 'PIX') return 'PIX';
  if (up === 'CARTAO' || up === 'CREDITO' || up === 'CARTAO_CREDITO') return 'Cartão de crédito';
  if (up === 'DEBITO' || up === 'CARTAO_DEBITO') return 'Cartão de débito';
  if (up === 'DINHEIRO') return 'Dinheiro';
  if (up === 'SALDO' || up === 'CREDITO_BTM' || up === 'CARTEIRA') return 'Saldo BTM';
  return raw!;
}

function formatOrderStatusText(ord: SupportOrderSnapshot): string {
  if (ord.statusLabel && ord.statusLabel.trim()) return ord.statusLabel.trim();
  const up = String(ord.status ?? '').trim().toUpperCase();
  if (up === 'NOVO' && ord.tipoEntrega === 'RETIRADA') {
    return 'Aguardando confirmação da loja';
  }
  if (up === 'PRONTO' && ord.tipoEntrega === 'RETIRADA') {
    return 'Pronto para retirada na loja';
  }
  return DEFAULT_STATUS_LABELS[up] || ord.status || 'Em andamento';
}

function formatOrderValue(raw?: string | number): string {
  if (raw === undefined || raw === null || raw === '') return 'não informado';
  const n = typeof raw === 'number' ? raw : Number(String(raw).replace(',', '.'));
  if (!Number.isFinite(n)) return 'não informado';
  return formatBRL(n);
}

function formatOrderSummaryLine(ord: SupportOrderSnapshot): string {
  const loja = ord.lojaNome?.trim() || 'loja parceira';
  const status = formatOrderStatusText(ord);
  const valor = formatOrderValue(ord.valorTotal);
  const pagamento = formatPaymentLabel(ord.formaPagamento);
  return `Pedido #${ord.id} (${loja}) · Status: ${status} · Valor: ${valor} · Pagamento: ${pagamento}.`;
}

function extractExplicitOrderId(raw: string): number | null {
  const m = raw.match(/(?:#|pedido\s*(?:n[ºo.]?\s*)?)(\d{1,12})/i);
  if (!m) return null;
  const n = Number(m[1]);
  return Number.isInteger(n) && n > 0 ? n : null;
}

function resolveTargetOrder(
  orders: SupportOrderSnapshot[],
  explicitId: number | null,
  memoryOrderId: number | null
): SupportOrderSnapshot | null {
  if (orders.length === 0) return null;
  if (explicitId) {
    const exact = orders.find((o) => Number(o.id) === explicitId);
    if (exact) return exact;
  }
  if (memoryOrderId) {
    const remembered = orders.find((o) => Number(o.id) === memoryOrderId);
    if (remembered) return remembered;
  }
  const active = orders.find((o) =>
    ACTIVE_STATUS_SET.has(String(o.status ?? '').toUpperCase())
  );
  return active ?? orders[0];
}

interface ScoredIntent {
  intent: ClientIntentId;
  score: number;
}

function scoreIntent(
  norm: string,
  tokens: string[],
  memory: ClientConversationMemory
): ClientIntentId {
  const scores: ScoredIntent[] = [];
  const add = (intent: ClientIntentId, score: number) => {
    if (score > 0) scores.push({ intent, score });
  };

  // Explicit human request
  if (
    /atendente|humano|pessoa real|falar com alguem|equipe btm|suporte humano|abrir chamado/.test(
      norm
    )
  ) {
    add('FALAR_HUMANO', 120);
  }

  // Greeting / thanks
  if (/^(oi|ola|bom dia|boa tarde|boa noite|opa|eai|e ai|salve|hey|alo)(\s|$)/.test(norm) && tokens.length <= 4) {
    add('SAUDACAO', 90);
  }
  if (/^(obrigad|valeu|vlw|brigad|top|blz|beleza|ok obrigado|resolvido|deu certo)/.test(norm) && tokens.length <= 5) {
    add('AGRADECIMENTO', 88);
  }

  // Follow-ups using conversation memory
  if (memory.lastOrderId && tokens.length <= 5) {
    if (/valor|preco|quanto|total|custo/.test(norm)) add('FOLLOWUP_VALOR', 80);
    if (/pix|cartao|dinheiro|forma|paguei|pagamento/.test(norm) && !/nao foi|nao caiu|nao confirm|devolv|estorno|reembolso/.test(norm)) {
      add('FOLLOWUP_PAGAMENTO', 76);
    }
    if (/qual loja|nome da loja|loja/.test(norm)) add('FOLLOWUP_LOJA', 78);
    if (/status|como esta|andamento|novidade|e agora/.test(norm)) add('FOLLOWUP_STATUS', 75);
  }

  // Delivery person didn't arrive (specific before generic status)
  if (
    /motoboy|entregador/.test(norm) &&
    /nao chegou|nao veio|sumiu|demorando|cade|onde|nao apareceu|nao achei/.test(norm)
  ) {
    add('ENTREGADOR_NAO_CHEGOU', 105);
  } else if (hasFuzzyToken(tokens, 'motoboy', 1) || hasFuzzyToken(tokens, 'entregador', 2)) {
    add('ENTREGADOR_NAO_CHEGOU', 72);
  }

  // Refund / money back
  if (
    /dinheiro de volta|devolve|estorno|reembolso|estornar|reembolsar|ressarc|quero meu dinheiro/.test(
      norm
    ) ||
    hasFuzzyToken(tokens, 'reembolso', 2) ||
    hasFuzzyToken(tokens, 'estorno', 1)
  ) {
    add('PAGAMENTO_ESTORNO', 102);
  }

  // Paid and didn't go through
  if (
    (/paguei|pix|pagamento|paga|debitou|cobrou|descontou/.test(norm) &&
      /nao foi|nao caiu|nao confirm|nao entrou|pendente|aguardando|nao aprov|travado|duplicad/.test(
        norm
      )) ||
    /paguei e nao/.test(norm)
  ) {
    add('PAGAMENTO_NAO_CONFIRMOU', 108);
  }

  // Cancel order
  if (
    /cancelar|desistir|nao quero mais|anular/.test(norm) ||
    hasFuzzyToken(tokens, 'cancelar', 2)
  ) {
    add('PEDIDO_CANCELAR', 100);
  }

  // Wrong address
  if (
    /endereco.*errado|errado.*endereco|errei.*endereco|endereco.*incorreto|rua errada|numero errado|lugar errado|casa errada/.test(
      norm
    ) ||
    (hasFuzzyToken(tokens, 'endereco', 2) && hasFuzzyToken(tokens, 'errado', 1))
  ) {
    add('ENDERECO_ERRADO', 104);
  }

  // Change / register address
  if (
    /trocar.*endereco|mudar.*endereco|alterar.*endereco|outro endereco|novo endereco|cadastrar.*endereco|adicionar.*endereco/.test(
      norm
    ) ||
    hasFuzzyToken(tokens, 'endereco', 2)
  ) {
    add('TROCAR_ENDERECO', 70);
  }

  // Wrong or missing item
  if (
    /item errado|veio errado|pedido errado|faltando|faltou|nao veio|trocado|incompleto|comida fria|derramou|estragad/.test(
      norm
    )
  ) {
    add('ITEM_ERRADO', 96);
  }

  // Delayed order
  if (
    /demorando|muito tempo|atrasado|demorou|vai chegar|nao chega|ta tarde|muito devagar/.test(
      norm
    ) ||
    hasFuzzyToken(tokens, 'demorando', 2) ||
    hasFuzzyToken(tokens, 'atrasado', 2)
  ) {
    add('PEDIDO_ATRASO', 95);
  }

  // Where is my order / track status
  if (
    /cade.*pedido|onde.*pedido|meu pedido|acompanhar|rastrear|status|andamento|chegou|nao chegou|ver pedido|pedido #/.test(
      norm
    ) ||
    (hasFuzzyToken(tokens, 'cade', 1) && hasFuzzyToken(tokens, 'pedido', 1))
  ) {
    add('PEDIDO_STATUS', 85);
  }

  // Wallet balance
  if (/saldo|carteira|credito|moeda|adicionei saldo|recarregar/.test(norm)) {
    add('SALDO_CARTEIRA', 82);
  }

  // Payment methods
  if (/forma.*pag|como pag|aceita.*pix|aceita.*cartao|parcel|debito|dinheiro/.test(norm)) {
    add('FORMA_PAGAMENTO', 74);
  }

  // Coupon
  if (/cupom|desconto|codigo promocional|promo/.test(norm) || hasFuzzyToken(tokens, 'cupom', 1)) {
    add('CUPOM', 84);
  }

  // Delivery code
  if (/codigo.*entrega|codigo.*receb|4 digitos|pin.*entrega/.test(norm)) {
    add('CODIGO_ENTREGA', 86);
  }

  // Pickup
  if (/retirada|retirar na loja|buscar na loja|balcao/.test(norm)) {
    add('RETIRADA', 78);
  }

  // Account
  if (/conta|senha|login|email|e-mail|cadastro|excluir conta|perfil|telefone|cpf/.test(norm)) {
    add('CONTA', 76);
  }

  // Explicit "other topic"
  if (/outro assunto|outra coisa|outra duvida|diferente/.test(norm)) {
    add('OUTRO_ASSUNTO', 70);
  }

  if (scores.length === 0) return 'UNKNOWN';
  scores.sort((a, b) => b.score - a.score);
  return scores[0].intent;
}

function getDisambiguationOptions(
  norm: string
): Array<{ label: string; prompt: string; categoria: SupportCategoryId }> {
  if (/pag|pix|cart|din|cobr|valor|reais/.test(norm)) {
    return [
      { label: 'Paguei e não foi', prompt: 'Paguei e não confirmou', categoria: 'PAGAMENTO_REEMBOLSO' },
      { label: 'Quero estorno', prompt: 'Quero meu dinheiro de volta', categoria: 'PAGAMENTO_REEMBOLSO' },
      { label: 'Saldo BTM', prompt: 'Quero saber sobre meu saldo BTM', categoria: 'PAGAMENTO_REEMBOLSO' },
    ];
  }
  if (/rua|casa|local|cep|bairro|mapa|gps/.test(norm)) {
    return [
      { label: 'Endereço errado', prompt: 'Coloquei o endereço errado', categoria: 'CADASTRO_CONTA' },
      { label: 'Trocar endereço', prompt: 'Como troco meu endereço?', categoria: 'CADASTRO_CONTA' },
      { label: 'Entregador não chegou', prompt: 'O motoboy não chegou', categoria: 'ENTREGA_ROTA' },
    ];
  }
  if (/login|sair|acesso|nome|dado|foto|app|erro|bug/.test(norm)) {
    return [
      { label: 'Minha conta', prompt: 'Dúvida sobre minha conta', categoria: 'CADASTRO_CONTA' },
      { label: 'Dúvida no cupom', prompt: 'Dúvida sobre cupom', categoria: 'CADASTRO_CONTA' },
      { label: 'Outro assunto', prompt: 'Quero falar de outro assunto', categoria: 'OUTRO' },
    ];
  }
  return [
    { label: 'Cadê meu pedido?', prompt: 'Cadê meu pedido?', categoria: 'PEDIDO' },
    { label: 'Paguei e não foi', prompt: 'Paguei e não confirmou', categoria: 'PAGAMENTO_REEMBOLSO' },
    { label: 'Quero estorno', prompt: 'Quero meu dinheiro de volta', categoria: 'PAGAMENTO_REEMBOLSO' },
  ];
}

export function generateProtocolCode(ticketId?: number | null): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const suffix =
    ticketId && Number.isInteger(ticketId) && ticketId > 0
      ? String(ticketId).slice(-5).padStart(5, '0')
      : String(Math.floor(10000 + Math.random() * 89999));
  return `BTM-${y}${m}${d}-${suffix}`;
}

export function runClientSupportRobot(params: {
  message: string;
  userContext?: SupportUserContext;
  remetenteNome: string;
  memory: ClientConversationMemory;
  overrideCategory?: SupportCategoryId;
  overrideOrderId?: number | null;
}): ClientRobotResult {
  const { message, userContext, remetenteNome, memory, overrideOrderId } = params;
  const firstName = getFirstName(userContext?.nome || remetenteNome);
  const orders = userContext?.pedidosRecentes ?? [];
  const norm = normalizePtText(message);
  const tokens = norm ? norm.split(' ').filter(Boolean) : [];
  const explicitOrderId = extractExplicitOrderId(message) ?? overrideOrderId ?? null;
  const intent = scoreIntent(norm, tokens, memory);
  const targetOrder = resolveTargetOrder(orders, explicitOrderId, memory.lastOrderId);

  const noOrderMsg = `${firstName}, consultei sua conta e não encontrei nenhum pedido registrado agora.`;
  const baseResult = (
    overrides: Partial<ClientRobotResult> & Pick<ClientRobotResult, 'reply' | 'categoria' | 'resumoOrganizado'>
  ): ClientRobotResult => {
    const chosenOrderId =
      overrides.orderId !== undefined ? overrides.orderId : targetOrder?.id ?? null;
    const pedidoRel = chosenOrderId ? `#${chosenOrderId}` : '';
    return {
      intent,
      prioridade: overrides.prioridade ?? 'MEDIA',
      precisaHumano: overrides.precisaHumano ?? false,
      offerHumanCard: overrides.offerHumanCard ?? false,
      showQuickGroups: overrides.showQuickGroups ?? false,
      motivoEscalonamento: overrides.motivoEscalonamento ?? '',
      pedidoRelacionado: overrides.pedidoRelacionado ?? pedidoRel,
      orderId: chosenOrderId,
      sugestoesRapidas: overrides.sugestoesRapidas ?? [],
      disambiguationOptions: overrides.disambiguationOptions ?? [],
      nextMemory: overrides.nextMemory ?? {
        lastIntent: intent,
        lastCategory: overrides.categoria,
        lastOrderId: chosenOrderId,
        unknownAttempts: 0,
      },
      ...overrides,
    };
  };

  switch (intent) {
    case 'SAUDACAO': {
      const orderHint = targetOrder
        ? ` Vi aqui seu ${formatOrderSummaryLine(targetOrder)}`
        : '';
      return baseResult({
        categoria: 'OUTRO',
        prioridade: 'BAIXA',
        reply: `Oi, ${firstName}!${orderHint} Me conta o que você precisa ou toque em uma das opções prontas.`,
        resumoOrganizado: 'Saudação inicial',
        showQuickGroups: true,
        nextMemory: { ...memory, unknownAttempts: 0 },
      });
    }

    case 'AGRADECIMENTO': {
      return baseResult({
        categoria: memory.lastCategory ?? 'OUTRO',
        prioridade: 'BAIXA',
        reply: `Por nada, ${firstName}! Fico feliz em ajudar. Se precisar de mais alguma coisa, é só escolher outra opção.`,
        resumoOrganizado: 'Cliente agradeceu',
        nextMemory: { ...memory, unknownAttempts: 0 },
      });
    }

    case 'FOLLOWUP_VALOR': {
      if (!targetOrder) {
        return baseResult({
          categoria: 'PEDIDO',
          reply: noOrderMsg,
          resumoOrganizado: 'Consulta de valor sem pedido',
        });
      }
      return baseResult({
        categoria: 'PEDIDO',
        prioridade: 'BAIXA',
        reply: `${firstName}, o valor do pedido #${targetOrder.id} (${targetOrder.lojaNome || 'loja parceira'}) é ${formatOrderValue(targetOrder.valorTotal)}, pago via ${formatPaymentLabel(targetOrder.formaPagamento)}.`,
        resumoOrganizado: `Valor do pedido #${targetOrder.id}`,
      });
    }

    case 'FOLLOWUP_PAGAMENTO': {
      if (!targetOrder) {
        return baseResult({
          categoria: 'PAGAMENTO_REEMBOLSO',
          reply: noOrderMsg,
          resumoOrganizado: 'Consulta de pagamento sem pedido',
        });
      }
      const pixInfo = targetOrder.pixConfirmado
        ? 'O pagamento está confirmado no sistema.'
        : targetOrder.status === 'AGUARDANDO_CONFIRMACAO'
        ? 'O pedido ainda aparece como aguardando pagamento.'
        : 'Confira o status atual em Meus Pedidos.';
      return baseResult({
        categoria: 'PAGAMENTO_REEMBOLSO',
        prioridade: 'BAIXA',
        reply: `${firstName}, no pedido #${targetOrder.id} (${targetOrder.lojaNome || 'loja parceira'}) a forma de pagamento é ${formatPaymentLabel(targetOrder.formaPagamento)}, no valor de ${formatOrderValue(targetOrder.valorTotal)}. ${pixInfo}`,
        resumoOrganizado: `Pagamento do pedido #${targetOrder.id}`,
      });
    }

    case 'FOLLOWUP_LOJA': {
      if (!targetOrder) {
        return baseResult({
          categoria: 'PEDIDO',
          reply: noOrderMsg,
          resumoOrganizado: 'Consulta de loja sem pedido',
        });
      }
      return baseResult({
        categoria: 'PEDIDO',
        prioridade: 'BAIXA',
        reply: `${firstName}, o pedido #${targetOrder.id} é da loja ${targetOrder.lojaNome || 'não informada'} · Status: ${formatOrderStatusText(targetOrder)} · Valor: ${formatOrderValue(targetOrder.valorTotal)}.`,
        resumoOrganizado: `Loja do pedido #${targetOrder.id}`,
      });
    }

    case 'FOLLOWUP_STATUS':
    case 'PEDIDO_STATUS': {
      if (!targetOrder) {
        return baseResult({
          categoria: 'PEDIDO',
          reply: `${noOrderMsg} Quando você fizer um pedido, ele aparece aqui e em Meus Pedidos.`,
          resumoOrganizado: 'Consulta de status sem pedido',
        });
      }
      return baseResult({
        categoria: 'PEDIDO',
        prioridade: 'MEDIA',
        reply: `${firstName}, encontrei seu pedido:\n${formatOrderSummaryLine(targetOrder)}\nVocê pode acompanhar tudo em tempo real em "Ver meu pedido".`,
        resumoOrganizado: `Acompanhamento do pedido #${targetOrder.id}`,
      });
    }

    case 'PEDIDO_ATRASO': {
      if (!targetOrder) {
        return baseResult({
          categoria: 'PEDIDO',
          reply: noOrderMsg,
          resumoOrganizado: 'Relato de atraso sem pedido',
        });
      }
      return baseResult({
        categoria: 'PEDIDO',
        prioridade: 'ALTA',
        reply: `${firstName}, conferi aqui o seu pedido:\n${formatOrderSummaryLine(targetOrder)}\nNão consigo informar previsão de minutos que não esteja no sistema. Você pode ver a situação atualizada em "Ver meu pedido" ou, se quiser análise da equipe BTM, é só acionar o botão abaixo.`,
        resumoOrganizado: `Atraso relatado no pedido #${targetOrder.id}`,
      });
    }

    case 'ENTREGADOR_NAO_CHEGOU': {
      if (!targetOrder) {
        return baseResult({
          categoria: 'ENTREGA_ROTA',
          reply: noOrderMsg,
          resumoOrganizado: 'Entregador não chegou sem pedido',
        });
      }
      const statusUp = String(targetOrder.status ?? '').toUpperCase();
      const infoExtra =
        statusUp === 'EM_ENTREGA'
          ? 'O pedido consta como "Em entrega" no sistema.'
          : statusUp === 'AGUARDANDO_ENTREGADOR'
          ? 'O pedido ainda está aguardando um entregador.'
          : 'Ele ainda não saiu para entrega segundo o status atual.';
      return baseResult({
        categoria: 'ENTREGA_ROTA',
        prioridade: 'ALTA',
        reply: `${firstName}, olhei o seu pedido agora:\n${formatOrderSummaryLine(targetOrder)}\n${infoExtra} Não tenho como garantir tempo de chegada fora do que aparece em "Ver meu pedido". Se continuar sem atualização, a equipe BTM pode verificar.`,
        resumoOrganizado: `Entregador não chegou no pedido #${targetOrder.id}`,
      });
    }

    case 'PEDIDO_CANCELAR': {
      if (!targetOrder) {
        return baseResult({
          categoria: 'PEDIDO',
          reply: `${noOrderMsg} Se tiver outra dúvida, é só escolher uma opção abaixo.`,
          resumoOrganizado: 'Cancelamento sem pedido',
        });
      }
      const st = String(targetOrder.status ?? '').toUpperCase();
      const msgStatus =
        st === 'CANCELADO' || st === 'REEMBOLSADO'
          ? 'Esse pedido já consta como cancelado/reembolsado no sistema.'
          : st === 'ENTREGUE'
          ? 'Esse pedido já consta como entregue, então não dá para cancelar pelo app.'
          : 'Pelo robô eu não consigo cancelar diretamente. Para pedir o cancelamento e análise, acione a Equipe BTM com esse pedido.';
      return baseResult({
        categoria: 'PEDIDO',
        prioridade: 'ALTA',
        precisaHumano: st !== 'CANCELADO' && st !== 'REEMBOLSADO',
        offerHumanCard: st !== 'CANCELADO' && st !== 'REEMBOLSADO',
        motivoEscalonamento: `Cliente solicitou cancelamento do pedido #${targetOrder.id}.`,
        reply: `${firstName}, sobre o cancelamento:\n${formatOrderSummaryLine(targetOrder)}\n${msgStatus}`,
        resumoOrganizado: `Pedido de cancelamento #${targetOrder.id}`,
      });
    }

    case 'ITEM_ERRADO': {
      if (!targetOrder) {
        return baseResult({
          categoria: 'PEDIDO',
          reply: `${noOrderMsg} Se for sobre um pedido antigo que não aparece aqui, você pode acionar a Equipe BTM.`,
          resumoOrganizado: 'Relato de item errado sem pedido',
          offerHumanCard: true,
          precisaHumano: true,
          motivoEscalonamento: 'Cliente relatou item errado/faltando sem pedido recente listado.',
        });
      }
      return baseResult({
        categoria: 'PEDIDO',
        prioridade: 'ALTA',
        precisaHumano: true,
        offerHumanCard: true,
        motivoEscalonamento: `Cliente relatou item errado ou faltando no pedido #${targetOrder.id}.`,
        reply: `${firstName}, sinto muito por isso. Registrei o pedido em questão:\n${formatOrderSummaryLine(targetOrder)}\nPara conferir com a loja e analisar a solução, você pode encaminhar direto para a Equipe BTM abaixo.`,
        resumoOrganizado: `Item errado ou faltando no pedido #${targetOrder.id}`,
      });
    }

    case 'PAGAMENTO_NAO_CONFIRMOU': {
      if (!targetOrder) {
        return baseResult({
          categoria: 'PAGAMENTO_REEMBOLSO',
          prioridade: 'ALTA',
          precisaHumano: true,
          offerHumanCard: true,
          motivoEscalonamento: 'Cliente informou pagamento não confirmado sem pedido localizado.',
          reply: `${firstName}, não encontrei um pedido recente na sua conta para confirmar esse pagamento. Se já houve cobrança, encaminhe para a Equipe BTM verificar.`,
          resumoOrganizado: 'Pagamento não confirmado sem pedido',
        });
      }
      const st = String(targetOrder.status ?? '').toUpperCase();
      const pagoDetail =
        st === 'AGUARDANDO_CONFIRMACAO' && !targetOrder.pixConfirmado
          ? 'No sistema ele ainda está como "Aguardando pagamento". Eu não tenho acesso ao comprovante bancário — se já debitou da sua conta, encaminhe para a Equipe BTM conferir.'
          : 'No sistema o pagamento já consta processado. Se aparecer alguma cobrança diferente ou duplicada, a Equipe BTM analisa para você.';
      return baseResult({
        categoria: 'PAGAMENTO_REEMBOLSO',
        prioridade: 'URGENTE',
        precisaHumano: st === 'AGUARDANDO_CONFIRMACAO' && !targetOrder.pixConfirmado,
        offerHumanCard: st === 'AGUARDANDO_CONFIRMACAO' && !targetOrder.pixConfirmado,
        motivoEscalonamento: `Cliente relata que pagou o pedido #${targetOrder.id} e não confirmou.`,
        reply: `${firstName}, verifiquei seu pedido aqui:\n${formatOrderSummaryLine(targetOrder)}\n${pagoDetail}`,
        resumoOrganizado: `Pagamento não confirmado no pedido #${targetOrder.id}`,
      });
    }

    case 'PAGAMENTO_ESTORNO': {
      const orderLine = targetOrder
        ? `\n${formatOrderSummaryLine(targetOrder)}`
        : '';
      return baseResult({
        categoria: 'PAGAMENTO_REEMBOLSO',
        prioridade: 'URGENTE',
        precisaHumano: true,
        offerHumanCard: true,
        motivoEscalonamento: targetOrder
          ? `Cliente solicitou estorno/reembolso referente ao pedido #${targetOrder.id}.`
          : 'Cliente solicitou estorno/reembolso.',
        reply: `${firstName}, entendi que você quer seu dinheiro de volta.${orderLine}\nPor aqui eu não consigo aprovar estorno nem prometer prazo de devolução. Para a Equipe BTM analisar o seu caso, toque no botão abaixo para abrir um chamado com protocolo.`,
        resumoOrganizado: targetOrder
          ? `Solicitação de estorno - Pedido #${targetOrder.id}`
          : 'Solicitação de estorno / reembolso',
      });
    }

    case 'SALDO_CARTEIRA': {
      const saldo = formatOrderValue(userContext?.saldoCarteira ?? 0);
      return baseResult({
        categoria: 'PAGAMENTO_REEMBOLSO',
        prioridade: 'BAIXA',
        reply: `${firstName}, o seu saldo BTM atual exibido no app é ${saldo}. Você pode usar esse saldo no fechamento do pedido ou adicionar mais pelo botão "Adicionar saldo" na tela inicial.`,
        resumoOrganizado: 'Dúvida sobre saldo BTM',
      });
    }

    case 'FORMA_PAGAMENTO': {
      const orderPart = targetOrder
        ? ` No seu último pedido:\n${formatOrderSummaryLine(targetOrder)}\n`
        : ' ';
      return baseResult({
        categoria: 'PAGAMENTO_REEMBOLSO',
        prioridade: 'BAIXA',
        reply: `${firstName}, as formas de pagamento disponíveis aparecem direto na tela de finalizar o pedido (conforme o que estiver ativo no app).${orderPart}Se algum pagamento não confirmou, toque em "Paguei e não foi".`,
        resumoOrganizado: 'Dúvida sobre forma de pagamento',
      });
    }

    case 'ENDERECO_ERRADO': {
      if (!targetOrder) {
        return baseResult({
          categoria: 'CADASTRO_CONTA',
          prioridade: 'MEDIA',
          reply: `${firstName}, não encontrei pedido em andamento agora. Para corrigir seu endereço antes de pedir, toque na barra de endereço no topo da tela inicial.`,
          resumoOrganizado: 'Endereço errado sem pedido',
        });
      }
      const st = String(targetOrder.status ?? '').toUpperCase();
      const canWarn = ACTIVE_STATUS_SET.has(st);
      return baseResult({
        categoria: 'CADASTRO_CONTA',
        prioridade: canWarn ? 'URGENTE' : 'MEDIA',
        precisaHumano: canWarn,
        offerHumanCard: canWarn,
        motivoEscalonamento: `Cliente informou endereço errado no pedido #${targetOrder.id}.`,
        reply: `${firstName}, conferi seu pedido:\n${formatOrderSummaryLine(targetOrder)}\n${
          canWarn
            ? 'Como o pedido está em andamento, eu não consigo alterar o endereço de entrega automaticamente. Acione a Equipe BTM abaixo para verificar antes da entrega.'
            : 'Esse pedido já foi finalizado, mas você pode ajustar o endereço para os próximos pedidos direto na barra de endereço no topo do app.'
        }`,
        resumoOrganizado: `Endereço errado no pedido #${targetOrder.id}`,
      });
    }

    case 'TROCAR_ENDERECO': {
      return baseResult({
        categoria: 'CADASTRO_CONTA',
        prioridade: 'BAIXA',
        reply: `${firstName}, para trocar ou cadastrar um novo endereço, volte à tela inicial e toque na barra de endereço no topo do app. Para um pedido já enviado, eu não altero o endereço por aqui.`,
        resumoOrganizado: 'Como trocar endereço',
      });
    }

    case 'CUPOM': {
      return baseResult({
        categoria: 'CADASTRO_CONTA',
        prioridade: 'BAIXA',
        reply: `${firstName}, os cupons são aplicados direto na sacola antes de confirmar o pedido. Cada cupom segue as regras e validade mostradas nele — não consigo criar ou reativar cupom por aqui.`,
        resumoOrganizado: 'Dúvida sobre cupom',
      });
    }

    case 'CODIGO_ENTREGA': {
      const orderLine = targetOrder ? `\n${formatOrderSummaryLine(targetOrder)}\n` : '\n';
      return baseResult({
        categoria: 'ENTREGA_ROTA',
        prioridade: 'MEDIA',
        reply: `${firstName}, o código de 4 dígitos para confirmar o recebimento aparece direto no card do seu pedido em "Meus Pedidos" quando o entregador chega ao local.${orderLine}Eu não gero nem substituo esse código por aqui.`,
        resumoOrganizado: 'Dúvida sobre código de entrega',
      });
    }

    case 'RETIRADA': {
      const orderLine = targetOrder ? `\n${formatOrderSummaryLine(targetOrder)}\n` : '\n';
      return baseResult({
        categoria: 'PEDIDO',
        prioridade: 'BAIXA',
        reply: `${firstName}, em pedidos de retirada você acompanha a confirmação da loja e quando estiver pronto direto em "Meus Pedidos".${orderLine}Ao chegar no balcão, informe o número do pedido.`,
        resumoOrganizado: 'Dúvida sobre retirada na loja',
      });
    }

    case 'CONTA': {
      return baseResult({
        categoria: 'CADASTRO_CONTA',
        prioridade: 'BAIXA',
        reply: `${firstName}, seus dados, endereço e senha ficam no menu da sua conta no app. Por segurança eu não altero senha nem dados cadastrais por mensagem — se estiver bloqueado ou com erro, a Equipe BTM pode analisar.`,
        resumoOrganizado: 'Dúvida sobre conta/cadastro',
      });
    }

    case 'FALAR_HUMANO': {
      const orderLine = targetOrder
        ? `\nPedido vinculado: ${formatOrderSummaryLine(targetOrder)}`
        : '';
      return baseResult({
        categoria: memory.lastCategory ?? 'OUTRO',
        prioridade: 'ALTA',
        precisaHumano: true,
        offerHumanCard: true,
        motivoEscalonamento: 'Cliente solicitou atendimento da Equipe BTM.',
        reply: `${firstName}, tudo bem. Vou abrir um chamado para a Equipe BTM analisar sua conversa e te responder em "Meus Chamados" com número de protocolo.${orderLine}`,
        resumoOrganizado: targetOrder
          ? `Atendimento Equipe BTM - Pedido #${targetOrder.id}`
          : 'Solicitação de atendimento Equipe BTM',
      });
    }

    case 'OUTRO_ASSUNTO': {
      return baseResult({
        categoria: 'OUTRO',
        prioridade: 'MEDIA',
        reply: `${firstName}, me escreve em poucas palavras o que aconteceu (ou escolhe uma das opções prontas) que eu tento resolver na hora. Se eu não conseguir, te passo para a Equipe BTM.`,
        resumoOrganizado: 'Outro assunto',
        showQuickGroups: true,
      });
    }

    case 'UNKNOWN':
    default: {
      const nextAttempts = memory.unknownAttempts + 1;
      if (nextAttempts === 1) {
        const guesses = getDisambiguationOptions(norm);
        return baseResult({
          categoria: memory.lastCategory ?? 'OUTRO',
          prioridade: 'MEDIA',
          reply: `${firstName}, vou ser sincero: não entendi bem o que você quis dizer. Acho que pode ser uma dessas 3 opções:`,
          resumoOrganizado: message.slice(0, 80) || 'Dúvida não identificada',
          disambiguationOptions: guesses,
          nextMemory: {
            ...memory,
            unknownAttempts: nextAttempts,
          },
        });
      }
      return baseResult({
        categoria: memory.lastCategory ?? 'OUTRO',
        prioridade: 'MEDIA',
        precisaHumano: true,
        offerHumanCard: true,
        showQuickGroups: true,
        motivoEscalonamento: `Robô não identificou a dúvida após ${nextAttempts} tentativas.`,
        reply: `${firstName}, ainda não consegui entender sua mensagem. Escolha uma das frases prontas abaixo — se nenhuma resolver, você pode aguardar a análise da Equipe BTM.`,
        resumoOrganizado: message.slice(0, 80) || 'Dúvida não identificada',
        nextMemory: {
          ...memory,
          unknownAttempts: nextAttempts,
        },
      });
    }
  }
}
