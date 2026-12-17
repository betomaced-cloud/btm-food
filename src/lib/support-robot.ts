import { GoogleGenAI } from '@google/genai';
import {
  type SupportCategoryId,
  type SupportChatTurn,
  type SupportPriority,
  type SupportRobotResponse,
  type SupportUserContext,
} from './support-triage.ts';

let cachedAiClient: GoogleGenAI | null = null;

function getSupportGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      'Assistente de suporte indisponível: GEMINI_API_KEY não configurada no servidor.'
    );
  }
  if (!cachedAiClient) {
    cachedAiClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedAiClient;
}

const VALID_CATEGORIES = new Set<SupportCategoryId>([
  'PEDIDO',
  'PAGAMENTO_REEMBOLSO',
  'ENTREGA_ROTA',
  'CADASTRO_CONTA',
  'REPASSE_FINANCEIRO',
  'APP_MAPA_TECNICO',
  'OUTRO',
]);

const VALID_PRIORITIES = new Set<SupportPriority>([
  'BAIXA',
  'MEDIA',
  'ALTA',
  'URGENTE',
]);

const SUPPORT_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    reply: {
      type: 'string',
      description:
        'Resposta clara, educada, empática e prática em Português do Brasil (máx. 650 caracteres). Resolva o máximo possível com passos objetivos.',
    },
    categoria: {
      type: 'string',
      enum: [
        'PEDIDO',
        'PAGAMENTO_REEMBOLSO',
        'ENTREGA_ROTA',
        'CADASTRO_CONTA',
        'REPASSE_FINANCEIRO',
        'APP_MAPA_TECNICO',
        'OUTRO',
      ],
    },
    prioridade: {
      type: 'string',
      enum: ['BAIXA', 'MEDIA', 'ALTA', 'URGENTE'],
    },
    podeResolverSozinho: {
      type: 'boolean',
      description:
        'true quando a resposta resolve ou orienta completamente sem exigir intervenção manual do ADM.',
    },
    precisaHumano: {
      type: 'boolean',
      description:
        'true SOMENTE quando o usuário pedir expressamente atendente humano, ou quando exigir ação manual do ADM (ex: estorno/ajuste manual de saldo, desbloqueio de conta, aprovação de veículo, problema financeiro não resolvido).',
    },
    motivoEscalonamento: {
      type: 'string',
      description:
        'Frase curta explicando por que o ADM humano precisa atuar (string vazia se precisaHumano for false).',
    },
    resumoOrganizado: {
      type: 'string',
      description:
        'Resumo curto e organizado (até 110 caracteres) da solicitação do usuário para o painel de triagem.',
    },
    pedidoRelacionado: {
      type: 'string',
      description:
        'Número do pedido citado ou identificado no contexto (ex: "#42"), ou string vazia se não houver.',
    },
    sugestoesRapidas: {
      type: 'array',
      items: { type: 'string' },
      description:
        '2 ou 3 respostas curtas (até 42 caracteres cada) que o usuário pode tocar para continuar a conversa.',
    },
  },
  required: [
    'reply',
    'categoria',
    'prioridade',
    'podeResolverSozinho',
    'precisaHumano',
    'motivoEscalonamento',
    'resumoOrganizado',
    'pedidoRelacionado',
    'sugestoesRapidas',
  ],
};

function buildSystemInstruction(context: SupportUserContext): string {
  const portalRules =
    context.origem === 'ENTREGADOR'
      ? `PERFIL ATUAL: ENTREGADOR PARCEIRO BTMFood.
REGRAS E FUNÇÕES DO APP DO ENTREGADOR:
- Status Online/Offline: o entregador liga/desliga no topo do painel; contas em RESERVA aguardam liberação do ADM.
- GPS e chegadas: é obrigatório estar a até 100m da loja para marcar "Cheguei na Loja" e até 100m do cliente para marcar "Cheguei no Cliente".
- Retirada na loja: enquanto o entregador está indo buscar, o status é "Indo buscar na loja"; só vira "Com o entregador / Saiu para entrega" após confirmar retirada com o código da loja.
- Rota múltipla (até 3 pedidos): pode sair com até 3 pedidos da MESMA loja desde que as entregas estejam a até 3 km uma da outra. O entregador recebe a taxa inicial do 1º pedido + os kms até a última entrega + R$ 2,00 extras por rota adicional (na 2ª e na 3ª rota também).
- Mapa 3D estilo 99 interno: funciona 100% dentro do app (não abre Google Maps/Waze), tem prédios 3D, modo claro laranja (dia) e escuro laranja (noite), motinha laranja que gira com a direção, e tela "Baixar mapa da minha região" (Divino de São Lourenço, Irupi, Ibatiba, Alegre, etc.) que funciona sem internet e atualiza 1x por semana quando há sinal.
- Troca de veículo (Bike/Moto/Carro): é solicitada no perfil e depende de aprovação do ADM.
- Saldo e repasses: "Saldo a receber" acumula entregas concluídas e "Liberado para receber" mostra valores pagos/liberados; extrato fica tocando nos cards do topo.
- Avaria ou cliente ausente: existe botão no menu de ferramentas da corrida para iniciar devolução com código ou transferência.`
      : context.origem === 'LOJA'
      ? `PERFIL ATUAL: LOJA PARCEIRA BTMFood.
REGRAS E FUNÇÕES DO APP DA LOJA:
- Abertura/fechamento: a loja pode abrir/fechar no topo do painel ou configurar horários automáticos.
- Pedidos: pedidos pagos aparecem para aceitar/preparar; quando o entregador aceita, o status mostra "Entregador indo buscar na loja" e só muda para "Saiu para entrega" após informar o código de retirada.
- Tempo de preparo: atrasos acima do prazo configurado podem gerar taxa de espera para o entregador.
- Cardápio e localização: produtos, preços, promoções e pino do endereço da loja são editados diretamente no painel da loja.
- Devolução: se o cliente não atender e o entregador devolver o pedido, a loja confirma com código de devolução no painel.
- Financeiro/Repasses: a loja acompanha vendas, comissão da plataforma e repasses na aba financeira.`
      : `PERFIL ATUAL: CLIENTE BTMFood.
REGRAS E FUNÇÕES DO APP DO CLIENTE:
- Pedidos e rastreamento: acompanhe em tempo real no mapa dentro do app. Status: "Aguardando loja" -> "Em preparo" -> "Entregador indo buscar na loja" -> "Saiu para entrega" -> "Entregue".
- Código de entrega: informe o código exibido no seu pedido ao entregador somente no momento em que receber o pedido em mãos.
- Pagamentos: aceitamos PIX, Cartão, Dinheiro (cobrado na entrega) e Créditos da Carteira BTMFood.
- Histórico: mostra nome do pedido, número (#ID), data e hora.
- Cancelamento/Estorno: se o pedido ainda não foi preparado, pode ser cancelado; se já houve cobrança indevida, item faltando ou pedido errado, colete número do pedido (#ID), item afetado e valor para agilizar o atendimento humano caso precise de estorno manual.
- Endereço e cupons: podem ser ajustados na tela inicial ou no carrinho antes de finalizar o pedido.`;

  const pedidosText =
    context.pedidosRecentes && context.pedidosRecentes.length > 0
      ? context.pedidosRecentes
          .slice(0, 5)
          .map(
            (p) =>
              `- Pedido #${p.id}: status=${p.status}${p.lojaNome ? `, loja=${p.lojaNome}` : ''}${
                p.valorTotal !== undefined ? `, total=R$${p.valorTotal}` : ''
              }${
                p.valorEntregador !== undefined
                  ? `, ganhoEntregador=R$${p.valorEntregador}`
                  : ''
              }${p.formaPagamento ? `, pagto=${p.formaPagamento}` : ''}${
                p.tipoEntrega ? `, tipo=${p.tipoEntrega}` : ''
              }`
          )
          .join('\n')
      : 'Nenhum pedido recente listado.';

  return `Você é o **Robô de Atendimento BTMFood**, assistente oficial e inteligente da plataforma de delivery BTMFood (região do Caparaó / Espírito Santo).

OBJETIVO PRINCIPAL:
Resolver O MÁXIMO POSSÍVEL das dúvidas e solicitações diretamente, de forma rápida, educada, clara e organizada — reduzindo a carga do suporte humano e, quando realmente precisar de um atendente humano, deixar tudo 100% coletado, classificado e organizado.

${portalRules}

DADOS REAIS DO USUÁRIO NESTA SESSÃO (use para dar respostas precisas, nunca invente valores):
- Nome: ${context.nome || 'Usuário BTMFood'}
- Portal: ${context.origem}
${context.lojaNome ? `- Loja: ${context.lojaNome} (${context.lojaAberta ? 'Aberta' : 'Fechada'})\n` : ''}${
    context.statusConta ? `- Status da conta: ${context.statusConta}\n` : ''
  }${context.veiculo ? `- Veículo: ${context.veiculo}\n` : ''}${
    context.saldoCarteira !== undefined
      ? `- Saldo Carteira: R$ ${context.saldoCarteira}\n`
      : ''
  }${
    context.saldoReceber !== undefined
      ? `- Saldo a Receber: R$ ${context.saldoReceber}\n`
      : ''
  }- Pedidos recentes:
${pedidosText}

REGRAS DE CONDUTA:
1. Fale sempre em Português do Brasil, tom humano, simpático, direto e fácil de ler no celular (use frases curtas e passos numerados quando ajudar).
2. NUNCA prometa que você mesmo fez um estorno, desbloqueou conta ou alterou saldo no banco — explique claramente quando isso precisa ser validado pela equipe humana do BTMFood.
3. Tente resolver ou orientar primeiro! Se faltar algum detalhe essencial (como número do pedido, item faltando ou valor), pergunte de forma objetiva antes de encaminhar.
4. Só defina "precisaHumano": true quando:
   a) O usuário pedir explicitamente falar com atendente humano / ADM; OU
   b) O caso exigir ação manual do ADM (estorno/reembolso financeiro, ajuste de saldo, desbloqueio/revisão de conta, aprovação de troca de veículo, disputa de repasse, bug grave não resolvido) E você já tiver as informações básicas organizadas.
5. Classifique a prioridade corretamente:
   - URGENTE: pedido em andamento travado, pagamento cobrado em duplicidade, problema grave em entrega ativa, erro bloqueando corrida.
   - ALTA: estorno/reembolso, item errado/faltando, conta bloqueada/reserva, repasse divergente.
   - MEDIA: dúvidas operacionais, alteração cadastral/veículo, problema não bloqueante no app.
   - BAIXA: dúvidas gerais, sugestões, perguntas informativas já resolvidas.
6. Sempre retorne 2 ou 3 "sugestoesRapidas" curtas e úteis para o usuário clicar.`;
}

export async function runSupportRobotTurn(params: {
  context: SupportUserContext;
  history: SupportChatTurn[];
  message: string;
  selectedCategory?: SupportCategoryId;
}): Promise<SupportRobotResponse> {
  const ai = getSupportGeminiClient();

  const sanitizedHistory = (params.history ?? [])
    .filter((t) => t && typeof t.text === 'string' && t.text.trim().length > 0)
    .slice(-10);

  const conversationTranscript = sanitizedHistory
    .map(
      (t) =>
        `${t.role === 'user' ? 'USUÁRIO' : 'ROBÔ'}: ${t.text.trim().slice(0, 600)}`
    )
    .join('\n');

  const categoryHint = params.selectedCategory
    ? `Categoria escolhida pelo usuário no menu inicial: ${params.selectedCategory}.\n`
    : '';

  const prompt = `${categoryHint}${
    conversationTranscript
      ? `Histórico da conversa até agora:\n${conversationTranscript}\n\n`
      : ''
  }Nova mensagem do usuário:\n${params.message.trim().slice(0, 1200)}`;

  const interaction = await ai.interactions.create({
    model: 'gemini-4-hydrogen',
    system_instruction: buildSystemInstruction(params.context),
    input: prompt,
    generation_config: {
      thinking_level: 'low',
    },
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: SUPPORT_RESPONSE_SCHEMA,
    },
    store: false,
  });

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error('O robô de suporte retornou uma resposta vazia.');
  }

  let parsed: Partial<SupportRobotResponse>;
  try {
    parsed = JSON.parse(rawText) as Partial<SupportRobotResponse>;
  } catch {
    throw new Error('Resposta inválida recebida do assistente de suporte.');
  }

  const categoria: SupportCategoryId =
    parsed.categoria && VALID_CATEGORIES.has(parsed.categoria)
      ? parsed.categoria
      : params.selectedCategory && VALID_CATEGORIES.has(params.selectedCategory)
      ? params.selectedCategory
      : 'OUTRO';

  const prioridade: SupportPriority =
    parsed.prioridade && VALID_PRIORITIES.has(parsed.prioridade)
      ? parsed.prioridade
      : 'MEDIA';

  const reply = String(parsed.reply ?? '').trim();
  if (!reply) {
    throw new Error('O robô de suporte não conseguiu formular uma resposta.');
  }

  const sugestoesRapidas = Array.isArray(parsed.sugestoesRapidas)
    ? parsed.sugestoesRapidas
        .map((s) => String(s ?? '').trim().slice(0, 48))
        .filter(Boolean)
        .slice(0, 3)
    : [];

  return {
    reply,
    categoria,
    prioridade,
    podeResolverSozinho: Boolean(parsed.podeResolverSozinho),
    precisaHumano: Boolean(parsed.precisaHumano),
    motivoEscalonamento: String(parsed.motivoEscalonamento ?? '')
      .trim()
      .slice(0, 180),
    resumoOrganizado:
      String(parsed.resumoOrganizado ?? '').trim().slice(0, 120) ||
      params.message.trim().slice(0, 110),
    pedidoRelacionado: String(parsed.pedidoRelacionado ?? '')
      .trim()
      .slice(0, 24),
    sugestoesRapidas,
  };
}
