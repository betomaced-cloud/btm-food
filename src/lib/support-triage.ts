export type SupportPortalOrigin = 'CLIENTE' | 'LOJA' | 'ENTREGADOR';

export type SupportCategoryId =
  | 'PEDIDO'
  | 'PAGAMENTO_REEMBOLSO'
  | 'ENTREGA_ROTA'
  | 'CADASTRO_CONTA'
  | 'REPASSE_FINANCEIRO'
  | 'APP_MAPA_TECNICO'
  | 'OUTRO';

export type SupportPriority = 'BAIXA' | 'MEDIA' | 'ALTA' | 'URGENTE';

export interface SupportChatTurn {
  role: 'user' | 'bot';
  text: string;
}

export interface SupportOrderSnapshot {
  id: number;
  status: string;
  statusLabel?: string;
  lojaNome?: string;
  valorTotal?: string | number;
  valorEntregador?: string | number;
  formaPagamento?: string;
  tipoEntrega?: string;
  pixConfirmado?: boolean;
  createdAt?: string;
}

export interface SupportUserContext {
  origem: SupportPortalOrigin;
  nome: string;
  saldoCarteira?: string | number;
  saldoReceber?: string | number;
  statusConta?: string;
  veiculo?: string;
  lojaAberta?: boolean;
  lojaNome?: string;
  pedidosRecentes?: SupportOrderSnapshot[];
}

export interface SupportRobotResponse {
  reply: string;
  categoria: SupportCategoryId;
  prioridade: SupportPriority;
  podeResolverSozinho: boolean;
  precisaHumano: boolean;
  motivoEscalonamento: string;
  resumoOrganizado: string;
  pedidoRelacionado: string;
  sugestoesRapidas: string[];
}

export interface SupportQuickTopic {
  id: string;
  categoria: SupportCategoryId;
  label: string;
  prompt: string;
}

export const SUPPORT_CATEGORY_LABELS: Record<SupportCategoryId, string> = {
  PEDIDO: 'Pedido',
  PAGAMENTO_REEMBOLSO: 'Pagamento / Estorno',
  ENTREGA_ROTA: 'Entrega / Rota',
  CADASTRO_CONTA: 'Cadastro / Conta',
  REPASSE_FINANCEIRO: 'Repasse / Saldo',
  APP_MAPA_TECNICO: 'App / Mapa / GPS',
  OUTRO: 'Outros',
};

export const SUPPORT_PRIORITY_LABELS: Record<SupportPriority, string> = {
  URGENTE: 'Urgente',
  ALTA: 'Alta',
  MEDIA: 'Média',
  BAIXA: 'Baixa',
};

export const SUPPORT_PRIORITY_RANK: Record<SupportPriority, number> = {
  URGENTE: 0,
  ALTA: 1,
  MEDIA: 2,
  BAIXA: 3,
};

export function getQuickTopicsForOrigin(
  origem: SupportPortalOrigin
): SupportQuickTopic[] {
  if (origem === 'ENTREGADOR') {
    return [
      {
        id: 'ent-entrega',
        categoria: 'ENTREGA_ROTA',
        label: 'Problema na entrega / GPS',
        prompt:
          'Estou com uma dúvida ou problema na entrega, chegada na loja/cliente ou GPS.',
      },
      {
        id: 'ent-ganhos',
        categoria: 'REPASSE_FINANCEIRO',
        label: 'Ganhos, repasse ou rota múltipla',
        prompt:
          'Quero entender meus ganhos, saldo a receber, repasse ou regra de rota múltipla.',
      },
      {
        id: 'ent-mapa',
        categoria: 'APP_MAPA_TECNICO',
        label: 'Mapa 3D / Mapa Offline',
        prompt:
          'Preciso de ajuda com o Mapa 3D interno, tema claro/escuro ou baixar mapa offline da minha região.',
      },
      {
        id: 'ent-conta',
        categoria: 'CADASTRO_CONTA',
        label: 'Cadastro, veículo ou conta em reserva',
        prompt:
          'Preciso de ajuda com meu cadastro, troca de veículo, verificação facial ou status da conta.',
      },
      {
        id: 'ent-outro',
        categoria: 'OUTRO',
        label: 'Outro assunto',
        prompt: 'Tenho outra dúvida sobre o aplicativo do entregador.',
      },
    ];
  }

  if (origem === 'LOJA') {
    return [
      {
        id: 'loja-pedido',
        categoria: 'PEDIDO',
        label: 'Pedido, preparo ou cancelamento',
        prompt:
          'Preciso de ajuda com um pedido, tempo de preparo, devolução ou cancelamento.',
      },
      {
        id: 'loja-entregador',
        categoria: 'ENTREGA_ROTA',
        label: 'Entregador / Retirada na loja',
        prompt:
          'Tenho uma dúvida ou problema relacionado à retirada do pedido pelo entregador.',
      },
      {
        id: 'loja-cardapio',
        categoria: 'APP_MAPA_TECNICO',
        label: 'Cardápio, horários ou abrir loja',
        prompt:
          'Preciso de ajuda para editar cardápio, preços, horários, pino no mapa ou abrir/fechar minha loja.',
      },
      {
        id: 'loja-repasse',
        categoria: 'REPASSE_FINANCEIRO',
        label: 'Repasses e financeiro da loja',
        prompt:
          'Quero tirar dúvidas sobre vendas, saldo da loja, taxas ou repasses financeiros.',
      },
      {
        id: 'loja-outro',
        categoria: 'OUTRO',
        label: 'Outro assunto',
        prompt: 'Tenho outra solicitação sobre o painel da minha loja.',
      },
    ];
  }

  return [
    {
      id: 'cli-pedido',
      categoria: 'PEDIDO',
      label: 'Acompanhar ou atraso no pedido',
      prompt:
        'Quero saber o andamento do meu pedido ou resolver um atraso na entrega.',
    },
    {
      id: 'cli-pagamento',
      categoria: 'PAGAMENTO_REEMBOLSO',
      label: 'Pagamento, PIX, cartão ou estorno',
      prompt:
        'Tenho uma dúvida ou problema com pagamento (PIX, cartão, dinheiro), crédito ou estorno.',
    },
    {
      id: 'cli-item',
      categoria: 'ENTREGA_ROTA',
      label: 'Item errado, faltando ou código',
      prompt:
        'Tive um problema com item errado, faltando, entrega ou código de recebimento.',
    },
    {
      id: 'cli-conta',
      categoria: 'CADASTRO_CONTA',
      label: 'Conta, endereço ou cupom',
      prompt:
        'Preciso de ajuda com minha conta, endereço de entrega, cupom ou carteira BTMFood.',
    },
    {
      id: 'cli-outro',
      categoria: 'OUTRO',
      label: 'Outro assunto',
      prompt: 'Preciso de ajuda com outro assunto no BTMFood.',
    },
  ];
}

export function buildOrganizedTicketPayload(params: {
  origem: SupportPortalOrigin;
  remetenteNome: string;
  categoria: SupportCategoryId;
  prioridade: SupportPriority;
  resumoOrganizado: string;
  motivoEscalonamento?: string;
  pedidoRelacionado?: string;
  resolvedByRobot?: boolean;
  protocolCode?: string;
  history: SupportChatTurn[];
}): {
  origem: SupportPortalOrigin;
  remetenteNome: string;
  assunto: string;
  mensagem: string;
  status?: 'ABERTO' | 'EM_ATENDIMENTO' | 'RESOLVIDO';
  respostaAdm?: string;
} {
  const catLabel = SUPPORT_CATEGORY_LABELS[params.categoria] || 'Suporte';
  const prioTag = params.resolvedByRobot
    ? 'RESOLVIDO ROBÔ'
    : params.prioridade;
  const pedidoSuffix = params.pedidoRelacionado?.trim()
    ? ` (${params.pedidoRelacionado.trim()})`
    : '';
  const resumoCurto = (params.resumoOrganizado || 'Solicitação de suporte')
    .replace(/\s+/g, ' ')
    .trim();

  const assunto = `[${prioTag} · ${catLabel}] ${resumoCurto}${pedidoSuffix}`.slice(
    0,
    155
  );

  const transcriptLines = params.history
    .slice(-14)
    .map((t) => `${t.role === 'user' ? 'Usuário' : 'Robô BTMFood'}: ${t.text.trim()}`)
    .join('\n');

  const lines: string[] = [
    `[TRIAGEM ROBÔ BTMFOOD]`,
    `Categoria: ${catLabel} (${params.categoria})`,
    `Prioridade: ${params.prioridade}`,
  ];
  if (params.protocolCode?.trim()) {
    lines.push(`Protocolo: ${params.protocolCode.trim()}`);
  }
  if (params.pedidoRelacionado?.trim()) {
    lines.push(`Pedido relacionado: ${params.pedidoRelacionado.trim()}`);
  }
  lines.push(`Resumo: ${resumoCurto}`);
  if (params.motivoEscalonamento?.trim() && !params.resolvedByRobot) {
    lines.push(`Motivo para humano: ${params.motivoEscalonamento.trim()}`);
  }
  if (transcriptLines) {
    lines.push('', '--- Histórico com o Robô ---', transcriptLines);
  }

  const mensagem = lines.join('\n').slice(0, 1950);

  if (params.resolvedByRobot) {
    return {
      origem: params.origem,
      remetenteNome: params.remetenteNome.trim() || 'Usuário BTMFood',
      assunto,
      mensagem,
      status: 'RESOLVIDO',
      respostaAdm: `Atendimento concluído automaticamente pelo Robô BTMFood (${catLabel}).`,
    };
  }

  return {
    origem: params.origem,
    remetenteNome: params.remetenteNome.trim() || 'Usuário BTMFood',
    assunto,
    mensagem,
    status: 'ABERTO',
  };
}

export interface ParsedSupportTicketMeta {
  priority: SupportPriority | null;
  category: SupportCategoryId | null;
  categoryLabel: string | null;
  resolvedByRobot: boolean;
  cleanAssunto: string;
  summary: string | null;
  escalationReason: string | null;
  relatedOrder: string | null;
  transcript: string | null;
  plainMessage: string;
}

export function parseSupportTicketMeta(
  assunto: string,
  mensagem: string
): ParsedSupportTicketMeta {
  const rawAssunto = String(assunto ?? '').trim();
  const rawMsg = String(mensagem ?? '').trim();

  let priority: SupportPriority | null = null;
  let category: SupportCategoryId | null = null;
  let categoryLabel: string | null = null;
  let resolvedByRobot = false;
  let cleanAssunto = rawAssunto;

  const subjectMatch = rawAssunto.match(
    /^\[(URGENTE|ALTA|MEDIA|BAIXA|RESOLVIDO ROBÔ)\s*·\s*([^\]]+)\]\s*(.*)$/i
  );
  if (subjectMatch) {
    const tag = subjectMatch[1].toUpperCase();
    if (tag === 'RESOLVIDO ROBÔ') {
      resolvedByRobot = true;
      priority = 'BAIXA';
    } else if (
      tag === 'URGENTE' ||
      tag === 'ALTA' ||
      tag === 'MEDIA' ||
      tag === 'BAIXA'
    ) {
      priority = tag;
    }
    categoryLabel = subjectMatch[2].trim();
    cleanAssunto = subjectMatch[3].trim() || rawAssunto;
  }

  if (!rawMsg.startsWith('[TRIAGEM ROBÔ BTMFOOD]')) {
    return {
      priority,
      category,
      categoryLabel,
      resolvedByRobot,
      cleanAssunto,
      summary: null,
      escalationReason: null,
      relatedOrder: null,
      transcript: null,
      plainMessage: rawMsg,
    };
  }

  const [headerBlock, transcriptBlock] = rawMsg.split(
    '\n--- Histórico com o Robô ---\n'
  );
  const headerLines = headerBlock.split('\n');
  let summary: string | null = null;
  let escalationReason: string | null = null;
  let relatedOrder: string | null = null;

  for (const line of headerLines) {
    const catLine = line.match(/^Categoria:\s*(.+?)\s*\(([A-Z_]+)\)$/);
    if (catLine) {
      categoryLabel = catLine[1].trim();
      const code = catLine[2].trim() as SupportCategoryId;
      if (code in SUPPORT_CATEGORY_LABELS) {
        category = code;
      }
      continue;
    }
    const prioLine = line.match(/^Prioridade:\s*(URGENTE|ALTA|MEDIA|BAIXA)$/i);
    if (prioLine && !priority) {
      priority = prioLine[1].toUpperCase() as SupportPriority;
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
    if (escLine) {
      escalationReason = escLine[1].trim();
    }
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
    plainMessage: summary || rawMsg,
  };
}
