import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Headphones,
  History,
  Loader2,
  MessageSquareText,
  Package,
  RotateCcw,
  Send,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { type ChamadoSuporte, formatDateTime } from '../types/btm.ts';
import {
  SUPPORT_CATEGORY_LABELS,
  SUPPORT_PRIORITY_LABELS,
  type SupportCategoryId,
  type SupportChatTurn,
  type SupportPortalOrigin,
  type SupportPriority,
  type SupportRobotResponse,
  type SupportUserContext,
  buildOrganizedTicketPayload,
  getQuickTopicsForOrigin,
  parseSupportTicketMeta,
} from '../lib/support-triage.ts';
import {
  CLIENT_QUICK_GROUPS,
  type ClientConversationMemory,
  generateProtocolCode,
  runClientSupportRobot,
} from '../lib/client-support-robot.ts';

export interface SupportTicketSubmission {
  origem: SupportPortalOrigin;
  remetenteNome: string;
  assunto: string;
  mensagem: string;
  status?: 'ABERTO' | 'EM_ATENDIMENTO' | 'RESOLVIDO';
  respostaAdm?: string;
}

interface SupportRobotChatProps {
  origem: SupportPortalOrigin;
  remetenteNome: string;
  userContext?: SupportUserContext;
  myTickets?: ChamadoSuporte[];
  onSubmitTicket: (
    payload: SupportTicketSubmission
  ) => Promise<ChamadoSuporte | void>;
  onViewOrders?: (orderId?: number) => void;
  onClose?: () => void;
}

interface ChatBubble extends SupportChatTurn {
  id: string;
  createdAt: number;
  triage?: {
    categoria: SupportCategoryId;
    prioridade: SupportPriority;
    precisaHumano: boolean;
    offerHumanCard?: boolean;
    showQuickGroups?: boolean;
    motivoEscalonamento: string;
    resumoOrganizado: string;
    pedidoRelacionado: string;
    orderId?: number | null;
    sugestoesRapidas: string[];
    disambiguationOptions?: Array<{
      label: string;
      prompt: string;
      categoria: SupportCategoryId;
    }>;
  };
}

function getGreetingForOrigin(
  origem: SupportPortalOrigin,
  nome: string
): string {
  const firstName = nome.trim().split(/\s+/)[0] || '';
  const saudacao = firstName ? `Olá, ${firstName}!` : 'Olá!';
  if (origem === 'ENTREGADOR') {
    return `${saudacao} Sou o Robô de Atendimento BTMFood. Posso resolver dúvidas sobre entregas, GPS, rota múltipla, ganhos, Mapa 3D/offline e cadastro. Escolha um assunto abaixo ou escreva sua dúvida!`;
  }
  if (origem === 'LOJA') {
    return `${saudacao} Sou o Robô de Atendimento BTMFood. Posso ajudar com pedidos, retiradas, cardápio, horários e repasses da sua loja. Escolha uma opção abaixo ou digite o que precisa!`;
  }
  return `${saudacao} Sou o Robô BTMFood. Escolha uma frase pronta abaixo ou escreva com suas palavras que eu consulto seu pedido na hora.`;
}

export const SupportRobotChat: React.FC<SupportRobotChatProps> = ({
  origem,
  remetenteNome,
  userContext,
  myTickets = [],
  onSubmitTicket,
  onViewOrders,
  onClose,
}) => {
  const isClient = origem === 'CLIENTE';
  const [activeTab, setActiveTab] = useState<'robo' | 'chamados'>('robo');
  const [selectedCategory, setSelectedCategory] = useState<
    SupportCategoryId | undefined
  >(undefined);
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);
  const [bubbles, setBubbles] = useState<ChatBubble[]>([]);
  const [inputText, setInputText] = useState('');
  const [thinking, setThinking] = useState(false);
  const [robotError, setRobotError] = useState<string | null>(null);
  const [escalating, setEscalating] = useState(false);
  const [sessionState, setSessionState] = useState<
    'active' | 'resolved_by_robot' | 'escalated_human'
  >('active');
  const [humanOfferRequested, setHumanOfferRequested] = useState(false);
  const [lastProtocolCode, setLastProtocolCode] = useState<string | null>(null);
  const [manualFallbackOpen, setManualFallbackOpen] = useState(false);
  const [manualAssunto, setManualAssunto] = useState('');
  const [manualMensagem, setManualMensagem] = useState('');
  const [clientMemory, setClientMemory] = useState<ClientConversationMemory>({
    lastIntent: null,
    lastCategory: null,
    lastOrderId: null,
    unknownAttempts: 0,
  });

  const endRef = useRef<HTMLDivElement | null>(null);
  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const quickTopics = useMemo(() => getQuickTopicsForOrigin(origem), [origem]);

  const recentOrders = useMemo(
    () => (userContext?.pedidosRecentes ?? []).slice(0, 4),
    [userContext?.pedidosRecentes]
  );

  const sortedTickets = useMemo(
    () => [...myTickets].sort((a, b) => b.id - a.id),
    [myTickets]
  );

  const openTicketsCount = useMemo(
    () => sortedTickets.filter((t) => t.status !== 'RESOLVIDO').length,
    [sortedTickets]
  );

  const latestBotTriage = useMemo(() => {
    for (let i = bubbles.length - 1; i >= 0; i -= 1) {
      if (bubbles[i].role === 'bot' && bubbles[i].triage) {
        return bubbles[i].triage!;
      }
    }
    return null;
  }, [bubbles]);

  const hasUserMessages = useMemo(
    () => bubbles.some((b) => b.role === 'user'),
    [bubbles]
  );

  useEffect(() => {
    if (activeTab === 'robo') {
      endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [bubbles.length, thinking, sessionState, activeTab]);

  const resetConversation = () => {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    setBubbles([]);
    setSelectedCategory(undefined);
    setSelectedOrderId(null);
    setInputText('');
    setRobotError(null);
    setThinking(false);
    setSessionState('active');
    setHumanOfferRequested(false);
    setLastProtocolCode(null);
    setManualFallbackOpen(false);
    setClientMemory({
      lastIntent: null,
      lastCategory: null,
      lastOrderId: null,
      unknownAttempts: 0,
    });
  };

  const sendMessageToRobot = async (
    rawMessage: string,
    overrideCategory?: SupportCategoryId
  ) => {
    const clean = rawMessage.trim();
    if (!clean || thinking) return;

    const categoryToUse = overrideCategory ?? selectedCategory;
    if (overrideCategory) {
      setSelectedCategory(overrideCategory);
    }

    const displayMessage =
      !isClient && selectedOrderId && !clean.includes(`#${selectedOrderId}`)
        ? `[Pedido #${selectedOrderId}] ${clean}`
        : clean;

    const userBubble: ChatBubble = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      text: displayMessage,
      createdAt: Date.now(),
    };

    const priorHistory: SupportChatTurn[] = bubbles.map((b) => ({
      role: b.role,
      text: b.text,
    }));

    setBubbles((prev) => [...prev, userBubble]);
    setInputText('');
    setRobotError(null);
    setSessionState('active');
    setHumanOfferRequested(false);
    setThinking(true);

    if (isClient) {
      const localRes = runClientSupportRobot({
        message: clean,
        userContext,
        remetenteNome: remetenteNome || userContext?.nome || 'Cliente BTMFood',
        memory: clientMemory,
        overrideCategory: categoryToUse,
        overrideOrderId: selectedOrderId,
      });

      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
      replyTimerRef.current = window.setTimeout(() => {
        replyTimerRef.current = null;
        setClientMemory(localRes.nextMemory);
        if (localRes.orderId) {
          setSelectedOrderId(localRes.orderId);
        }
        setSelectedCategory(localRes.categoria);
        const botBubble: ChatBubble = {
          id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: 'bot',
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
            disambiguationOptions: localRes.disambiguationOptions,
          },
        };
        setBubbles((prev) => [...prev, botBubble]);
        setThinking(false);
      }, 220);
      return;
    }

    try {
      const response = await fetch('/api/suporte/robo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          origem,
          nome: remetenteNome || userContext?.nome || 'Usuário BTMFood',
          selectedCategory: categoryToUse,
          contexto: userContext ?? {
            origem,
            nome: remetenteNome || 'Usuário BTMFood',
          },
          history: priorHistory,
          message: displayMessage,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as Partial<
        SupportRobotResponse
      > & { error?: string };

      if (!response.ok || !payload.reply) {
        throw new Error(
          payload.error ||
            'O robô de atendimento está temporariamente indisponível.'
        );
      }

      const botBubble: ChatBubble = {
        id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role: 'bot',
        text: payload.reply,
        createdAt: Date.now(),
        triage: {
          categoria: payload.categoria ?? categoryToUse ?? 'OUTRO',
          prioridade: payload.prioridade ?? 'MEDIA',
          precisaHumano: Boolean(payload.precisaHumano),
          motivoEscalonamento: payload.motivoEscalonamento ?? '',
          resumoOrganizado: payload.resumoOrganizado ?? clean.slice(0, 100),
          pedidoRelacionado:
            payload.pedidoRelacionado ||
            (selectedOrderId ? `#${selectedOrderId}` : ''),
          sugestoesRapidas: Array.isArray(payload.sugestoesRapidas)
            ? payload.sugestoesRapidas
            : [],
        },
      };

      setBubbles((prev) => [...prev, botBubble]);
    } catch (err: unknown) {
      setRobotError(
        err instanceof Error
          ? err.message
          : 'Não foi possível conectar ao robô de atendimento agora.'
      );
    } finally {
      setThinking(false);
    }
  };

  const handleMarkResolvedByRobot = async () => {
    if (escalating) return;
    setEscalating(true);
    setRobotError(null);
    try {
      const history: SupportChatTurn[] = bubbles.map((b) => ({
        role: b.role,
        text: b.text,
      }));
      const ticketPayload = buildOrganizedTicketPayload({
        origem,
        remetenteNome: remetenteNome || userContext?.nome || 'Usuário BTMFood',
        categoria: latestBotTriage?.categoria ?? selectedCategory ?? 'OUTRO',
        prioridade: 'BAIXA',
        resumoOrganizado:
          latestBotTriage?.resumoOrganizado || 'Dúvida resolvida pelo Robô',
        pedidoRelacionado:
          latestBotTriage?.pedidoRelacionado ||
          (selectedOrderId ? `#${selectedOrderId}` : ''),
        resolvedByRobot: true,
        history,
      });
      await onSubmitTicket(ticketPayload);
      setSessionState('resolved_by_robot');
    } catch (err: unknown) {
      setRobotError(
        err instanceof Error
          ? err.message
          : 'Não foi possível registrar o encerramento.'
      );
    } finally {
      setEscalating(false);
    }
  };

  const handleEscalateToHuman = async () => {
    if (escalating) return;
    setEscalating(true);
    setRobotError(null);
    try {
      const history: SupportChatTurn[] = bubbles.map((b) => ({
        role: b.role,
        text: b.text,
      }));
      const lastUserText =
        [...bubbles].reverse().find((b) => b.role === 'user')?.text ?? '';
      const tempProtocol = generateProtocolCode();
      const ticketPayload = buildOrganizedTicketPayload({
        origem,
        remetenteNome: remetenteNome || userContext?.nome || 'Usuário BTMFood',
        categoria: latestBotTriage?.categoria ?? selectedCategory ?? 'OUTRO',
        prioridade: latestBotTriage?.prioridade ?? 'ALTA',
        resumoOrganizado:
          latestBotTriage?.resumoOrganizado ||
          lastUserText.slice(0, 100) ||
          'Solicitação encaminhada à Equipe BTM',
        motivoEscalonamento:
          latestBotTriage?.motivoEscalonamento ||
          'Cliente solicitou análise da Equipe BTM.',
        pedidoRelacionado:
          latestBotTriage?.pedidoRelacionado ||
          (selectedOrderId ? `#${selectedOrderId}` : ''),
        protocolCode: tempProtocol,
        resolvedByRobot: false,
        history,
      });
      const created = await onSubmitTicket(ticketPayload);
      const finalProtocol =
        created && typeof created.id === 'number' && created.id > 0
          ? `${tempProtocol} (#${created.id})`
          : tempProtocol;
      setLastProtocolCode(finalProtocol);
      setSessionState('escalated_human');
    } catch (err: unknown) {
      setRobotError(
        err instanceof Error
          ? err.message
          : 'Não foi possível encaminhar seu chamado agora.'
      );
    } finally {
      setEscalating(false);
    }
  };

  const handleSubmitManualFallback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (escalating || !manualAssunto.trim() || !manualMensagem.trim()) return;
    setEscalating(true);
    setRobotError(null);
    try {
      const ticketPayload = buildOrganizedTicketPayload({
        origem,
        remetenteNome: remetenteNome || userContext?.nome || 'Usuário BTMFood',
        categoria: selectedCategory ?? 'OUTRO',
        prioridade: 'ALTA',
        resumoOrganizado: manualAssunto.trim(),
        motivoEscalonamento: 'Envio direto para equipe humana.',
        pedidoRelacionado: selectedOrderId ? `#${selectedOrderId}` : '',
        resolvedByRobot: false,
        history: [
          ...bubbles.map((b) => ({ role: b.role, text: b.text })),
          { role: 'user', text: manualMensagem.trim() },
        ],
      });
      await onSubmitTicket(ticketPayload);
      setManualAssunto('');
      setManualMensagem('');
      setManualFallbackOpen(false);
      setSessionState('escalated_human');
    } catch (err: unknown) {
      setRobotError(
        err instanceof Error
          ? err.message
          : 'Não foi possível enviar seu chamado agora.'
      );
    } finally {
      setEscalating(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-[#FFF8F3]">
      {/* Abas: Robô de Atendimento vs Meus Chamados */}
      <div className="px-3 sm:px-4 py-2 bg-white border-b border-[#FFE5D4] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab('robo')}
            className={`h-8 px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'robo'
                ? 'bg-[#FF6A00] text-white shadow-xs'
                : 'bg-[#FFF5EC] text-[#B84700] hover:bg-[#FFEAD8]'
            }`}
          >
            <Bot className="w-3.5 h-3.5 shrink-0" />
            Robô BTMFood
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('chamados')}
            className={`h-8 px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'chamados'
                ? 'bg-[#FF6A00] text-white shadow-xs'
                : 'bg-[#FFF5EC] text-[#B84700] hover:bg-[#FFEAD8]'
            }`}
          >
            <History className="w-3.5 h-3.5 shrink-0" />
            Meus Chamados
            {sortedTickets.length > 0 && (
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                  activeTab === 'chamados'
                    ? 'bg-white/25 text-white'
                    : openTicketsCount > 0
                    ? 'bg-[#FF6A00] text-white'
                    : 'bg-[#FFD6BA] text-[#B84700]'
                }`}
              >
                {sortedTickets.length}
              </span>
            )}
          </button>
        </div>

        {activeTab === 'robo' && hasUserMessages && (
          <button
            type="button"
            onClick={resetConversation}
            className="h-8 px-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3 h-3" />
            Nova dúvida
          </button>
        )}
      </div>

      {activeTab === 'chamados' ? (
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3">
          {sortedTickets.length === 0 ? (
            <div className="bg-white border border-[#FFD6BA] rounded-2xl p-6 text-center space-y-2">
              <MessageSquareText className="w-8 h-8 mx-auto text-[#FF6A00]" />
              <p className="text-sm font-extrabold text-neutral-900">
                Nenhum chamado registrado ainda
              </p>
              <p className="text-xs text-neutral-600">
                Converse com o Robô BTMFood na primeira aba. Se precisar de um
                atendente humano, seu chamado aparecerá aqui com as respostas da
                equipe.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('robo')}
                className="mt-2 h-9 px-4 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold cursor-pointer"
              >
                Falar com o Robô agora
              </button>
            </div>
          ) : (
            sortedTickets.map((ticket) => {
              const meta = parseSupportTicketMeta(
                ticket.assunto,
                ticket.mensagem
              );
              return (
                <div
                  key={ticket.id}
                  className="bg-white border border-[#FFD6BA] rounded-2xl p-3.5 space-y-2.5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-black text-neutral-500 font-mono-num">
                        #{ticket.id}
                      </span>
                      {meta.categoryLabel && (
                        <span className="px-2 py-0.5 rounded-md bg-[#FFF0E6] text-[#FF6A00] text-[10px] font-extrabold">
                          {meta.categoryLabel}
                        </span>
                      )}
                      {meta.resolvedByRobot && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold inline-flex items-center gap-1">
                          <Bot className="w-3 h-3" />
                          Resolvido pelo Robô
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-md ${
                        ticket.status === 'RESOLVIDO'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : ticket.status === 'EM_ATENDIMENTO'
                          ? 'bg-amber-50 text-[#FF6A00] border border-amber-200'
                          : 'bg-orange-50 text-[#D94D00] border border-orange-200'
                      }`}
                    >
                      {ticket.status === 'RESOLVIDO'
                        ? 'Resolvido'
                        : ticket.status === 'EM_ATENDIMENTO'
                        ? 'Em atendimento'
                        : 'Aguardando equipe'}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-extrabold text-neutral-900">
                      {meta.cleanAssunto}
                    </p>
                    <p className="text-xs text-neutral-700 mt-0.5 whitespace-pre-line leading-relaxed">
                      {meta.plainMessage}
                    </p>
                    <p className="text-[10px] text-neutral-400 mt-1 font-mono-num">
                      {formatDateTime(ticket.createdAt)}
                    </p>
                  </div>

                  {ticket.respostaAdm && ticket.respostaAdm.trim() && (
                    <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-2.5 text-xs text-emerald-950">
                      <p className="text-[10px] font-black text-emerald-700 uppercase mb-0.5">
                        {meta.resolvedByRobot
                          ? 'Robô BTMFood'
                          : 'Resposta da Equipe BTMFood'}
                      </p>
                      <p className="whitespace-pre-line">{ticket.respostaAdm}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      ) : (
        <>
          {/* Área de conversa com o Robô */}
          <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-3.5 space-y-3">
            {/* Mensagem inicial do Robô */}
            <div className="flex items-start gap-2">
              <div className="w-8 h-8 rounded-full bg-[#FF6A00] text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                <Bot className="w-4 h-4" />
              </div>
              <div className="max-w-[88%] rounded-2xl rounded-tl-sm px-3.5 py-2.5 bg-white border border-[#FFD6BA] text-xs sm:text-sm text-neutral-800 shadow-xs space-y-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wide text-[#FF6A00]">
                    Robô de Atendimento BTMFood
                  </span>
                  <Sparkles className="w-3 h-3 text-[#FF6A00]" />
                </div>
                <p className="leading-relaxed">
                  {getGreetingForOrigin(origem, remetenteNome)}
                </p>
              </div>
            </div>

            {/* Seletor rápido de pedido recente (se houver) */}
            {recentOrders.length > 0 && !hasUserMessages && (
              <div className="pl-10 space-y-1.5">
                <p className="text-[11px] font-extrabold text-[#B84700] inline-flex items-center gap-1">
                  <Package className="w-3.5 h-3.5" />
                  Sua dúvida é sobre algum pedido recente? (opcional)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {recentOrders.map((ord) => {
                    const active = selectedOrderId === ord.id;
                    return (
                      <button
                        key={ord.id}
                        type="button"
                        onClick={() =>
                          setSelectedOrderId(active ? null : ord.id)
                        }
                        className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#FF6A00] text-white border-[#FF6A00] shadow-xs'
                            : 'bg-white text-neutral-800 border-[#FFD6BA] hover:bg-[#FFF0E6]'
                        }`}
                      >
                        #{ord.id}
                        {ord.lojaNome ? ` · ${ord.lojaNome}` : ''} ({ord.status})
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Menu inicial organizado por assunto */}
            {!hasUserMessages && isClient && (
              <div className="pl-10 space-y-2.5">
                {CLIENT_QUICK_GROUPS.map((group) => (
                  <div key={group.id} className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-wider text-[#B84700]">
                      {group.title}
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {group.items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          disabled={thinking}
                          onClick={() =>
                            void sendMessageToRobot(item.prompt, item.categoria)
                          }
                          className="w-full min-h-[38px] px-2.5 py-2 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[11px] font-extrabold text-neutral-900 hover:text-[#D94D00] transition-colors cursor-pointer shadow-2xs text-center flex items-center justify-center leading-tight"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!hasUserMessages && !isClient && (
              <div className="pl-10 space-y-1.5">
                <p className="text-[11px] font-extrabold text-neutral-600">
                  Escolha um assunto para atendimento imediato:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {quickTopics.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      disabled={thinking}
                      onClick={() =>
                        void sendMessageToRobot(topic.prompt, topic.categoria)
                      }
                      className="text-left px-3 py-2.5 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-xs font-extrabold text-neutral-900 hover:text-[#D94D00] transition-colors cursor-pointer shadow-2xs"
                    >
                      {topic.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Histórico da conversa */}
            {bubbles.map((b, idx) => {
              const isLastBot =
                b.role === 'bot' && idx === bubbles.length - 1;
              if (b.role === 'user') {
                return (
                  <div key={b.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-tr-sm px-3.5 py-2.5 bg-[#FF6A00] text-white text-xs sm:text-sm font-semibold shadow-xs">
                      <p className="whitespace-pre-line leading-relaxed">
                        {b.text}
                      </p>
                    </div>
                  </div>
                );
              }

              return (
                <div key={b.id} className="space-y-2">
                  <div className="flex items-start gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#FF6A00] text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="max-w-[88%] rounded-2xl rounded-tl-sm px-3.5 py-2.5 bg-white border border-[#FFD6BA] text-xs sm:text-sm text-neutral-800 shadow-xs space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-black uppercase tracking-wide text-[#FF6A00]">
                          Robô BTMFood
                        </span>
                        {b.triage && (
                          <span className="px-1.5 py-0.5 rounded-md bg-[#FFF5EC] border border-[#FFE0C7] text-[10px] font-bold text-[#B84700]">
                            {SUPPORT_CATEGORY_LABELS[b.triage.categoria]}
                          </span>
                        )}
                      </div>
                      <p className="whitespace-pre-line leading-relaxed">
                        {b.text}
                      </p>
                    </div>
                  </div>

                  {/* 3 opções de desambiguação quando não entendeu na 1ª tentativa */}
                  {isLastBot &&
                    isClient &&
                    sessionState === 'active' &&
                    !thinking &&
                    b.triage?.disambiguationOptions &&
                    b.triage.disambiguationOptions.length > 0 && (
                      <div className="pl-10 grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                        {b.triage.disambiguationOptions.map((opt) => (
                          <button
                            key={`${b.id}-${opt.label}`}
                            type="button"
                            onClick={() =>
                              void sendMessageToRobot(opt.prompt, opt.categoria)
                            }
                            className="w-full min-h-[38px] px-2.5 py-2 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FF9E57] text-[11px] font-extrabold text-[#C24A00] transition-colors cursor-pointer text-center flex items-center justify-center leading-tight"
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}

                  {/* Reexibe frases prontas organizadas se pediu outro assunto ou na 2ª falha */}
                  {isLastBot &&
                    isClient &&
                    sessionState === 'active' &&
                    !thinking &&
                    b.triage?.showQuickGroups && (
                      <div className="pl-10 space-y-2">
                        {CLIENT_QUICK_GROUPS.map((group) => (
                          <div key={`${b.id}-${group.id}`} className="space-y-1">
                            <p className="text-[10px] font-black uppercase tracking-wider text-[#B84700]">
                              {group.title}
                            </p>
                            <div className="grid grid-cols-2 gap-1.5">
                              {group.items.map((item) => (
                                <button
                                  key={`${b.id}-${item.id}`}
                                  type="button"
                                  onClick={() =>
                                    void sendMessageToRobot(
                                      item.prompt,
                                      item.categoria
                                    )
                                  }
                                  className="w-full min-h-[36px] px-2 py-1.5 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[11px] font-extrabold text-neutral-900 hover:text-[#D94D00] transition-colors cursor-pointer text-center flex items-center justify-center leading-tight"
                                >
                                  {item.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                  {/* Botões curtos de próxima ação após cada resposta do CLIENTE */}
                  {isLastBot &&
                    isClient &&
                    sessionState === 'active' &&
                    !thinking && (
                      <div className="pl-10 grid grid-cols-3 gap-1.5">
                        {recentOrders.length > 0 && onViewOrders ? (
                          <button
                            type="button"
                            onClick={() =>
                              onViewOrders(b.triage?.orderId ?? selectedOrderId ?? undefined)
                            }
                            className="h-9 px-2 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[11px] font-extrabold text-neutral-900 transition-colors cursor-pointer text-center truncate"
                          >
                            Ver meu pedido
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => void handleMarkResolvedByRobot()}
                            className="h-9 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[11px] font-extrabold text-emerald-800 transition-colors cursor-pointer text-center truncate"
                          >
                            Resolveu!
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={resetConversation}
                          className="h-9 px-2 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[11px] font-extrabold text-neutral-900 transition-colors cursor-pointer text-center truncate"
                        >
                          Outro assunto
                        </button>
                        <button
                          type="button"
                          onClick={() => setHumanOfferRequested(true)}
                          className="h-9 px-2 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[11px] font-extrabold text-[#C24A00] transition-colors cursor-pointer text-center truncate"
                        >
                          Equipe BTM
                        </button>
                      </div>
                    )}

                  {/* Sugestões rápidas de resposta (LOJA / ENTREGADOR) */}
                  {isLastBot &&
                    !isClient &&
                    sessionState === 'active' &&
                    !thinking &&
                    b.triage &&
                    b.triage.sugestoesRapidas.length > 0 && (
                      <div className="pl-10 flex flex-wrap gap-1.5">
                        {b.triage.sugestoesRapidas.map((sug, sIdx) => (
                          <button
                            key={`${b.id}-sug-${sIdx}`}
                            type="button"
                            onClick={() => void sendMessageToRobot(sug)}
                            className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[11px] font-bold text-[#D94D00] transition-colors cursor-pointer"
                          >
                            {sug}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              );
            })}

            {/* Indicador rápido de digitação (pontinhos) */}
            {thinking && (
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 rounded-full bg-[#FF6A00] text-white flex items-center justify-center shrink-0">
                  {isClient ? (
                    <Bot className="w-4 h-4" />
                  ) : (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  )}
                </div>
                <div className="rounded-2xl rounded-tl-sm px-3.5 py-2.5 bg-white border border-[#FFD6BA] text-xs font-bold text-[#B84700] inline-flex items-center gap-1.5">
                  {isClient ? (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] animate-bounce" />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] animate-bounce"
                        style={{ animationDelay: '90ms' }}
                      />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] animate-bounce"
                        style={{ animationDelay: '180ms' }}
                      />
                    </>
                  ) : (
                    <span>Robô BTMFood está organizando a melhor solução...</span>
                  )}
                </div>
              </div>
            )}

            {/* Barra de decisão final para CLIENTE (último caso: aguardar análise da Equipe BTM) */}
            {isClient &&
              hasUserMessages &&
              !thinking &&
              sessionState === 'active' &&
              latestBotTriage &&
              (humanOfferRequested || latestBotTriage.offerHumanCard) && (
                <div className="ml-10 rounded-2xl p-3 border bg-[#FFF3E8] border-[#FF9E57] space-y-2">
                  <div className="space-y-0.5">
                    <p className="text-xs font-extrabold text-neutral-900">
                      Quer aguardar a análise da Equipe BTM?
                    </p>
                    <p className="text-[11px] text-neutral-700 leading-relaxed">
                      Vou abrir um chamado já com o resumo da conversa
                      {latestBotTriage.pedidoRelacionado
                        ? `, pedido ${latestBotTriage.pedidoRelacionado}`
                        : ''}
                      {' '}e gerar seu número de protocolo.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      disabled={escalating}
                      onClick={() => void handleEscalateToHuman()}
                      className="h-9 px-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                    >
                      <Headphones className="w-3.5 h-3.5 shrink-0" />
                      {escalating ? 'Abrindo...' : 'Abrir chamado'}
                    </button>
                    <button
                      type="button"
                      disabled={escalating}
                      onClick={() => void handleMarkResolvedByRobot()}
                      className="h-9 px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {escalating ? 'Salvando...' : 'Já resolveu'}
                    </button>
                  </div>
                </div>
              )}

            {/* Barra de decisão: LOJA / ENTREGADOR (mantida intacta) */}
            {!isClient &&
              hasUserMessages &&
              !thinking &&
              sessionState === 'active' &&
              latestBotTriage && (
                <div
                  className={`ml-10 rounded-2xl p-3 border space-y-2.5 ${
                    latestBotTriage.precisaHumano
                      ? 'bg-[#FFF3E8] border-[#FF9E57]'
                      : 'bg-white border-[#FFD6BA]'
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-extrabold text-neutral-900">
                      {latestBotTriage.precisaHumano
                        ? 'Já organizei sua solicitação para a equipe humana!'
                        : 'Essa resposta resolveu sua dúvida?'}
                    </p>
                    {latestBotTriage.precisaHumano && (
                      <p className="text-[11px] text-neutral-600">
                        Triagem pronta: <strong>{SUPPORT_CATEGORY_LABELS[latestBotTriage.categoria]}</strong> · Prioridade{' '}
                        <strong>{SUPPORT_PRIORITY_LABELS[latestBotTriage.prioridade]}</strong>
                        {latestBotTriage.pedidoRelacionado
                          ? ` · ${latestBotTriage.pedidoRelacionado}`
                          : ''}
                        . Toque abaixo para enviar tudo organizado sem precisar repetir.
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={escalating}
                      onClick={() => void handleMarkResolvedByRobot()}
                      className="h-9 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {escalating ? 'Salvando...' : 'Sim, resolveu!'}
                    </button>

                    <button
                      type="button"
                      disabled={escalating}
                      onClick={() => void handleEscalateToHuman()}
                      className={`h-9 px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer ${
                        latestBotTriage.precisaHumano
                          ? 'bg-[#FF6A00] hover:bg-[#E55F00] text-white shadow-xs'
                          : 'bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#D94D00] border border-[#FFD6BA]'
                      }`}
                    >
                      <Headphones className="w-3.5 h-3.5 shrink-0" />
                      {escalating
                        ? 'Enviando...'
                        : 'Enviar para atendente humano'}
                    </button>
                  </div>
                </div>
              )}

            {/* Estado: Resolvido pelo Robô */}
            {sessionState === 'resolved_by_robot' && (
              <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-4 space-y-2.5 text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <p className="text-sm font-black text-emerald-900">
                  Que ótimo! Atendimento concluído pelo Robô BTMFood.
                </p>
                <p className="text-xs text-emerald-800">
                  Seu histórico ficou registrado. Sempre que precisar, é só chamar por aqui!
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={resetConversation}
                    className="h-9 px-3.5 rounded-xl bg-white border border-emerald-300 text-emerald-800 text-xs font-extrabold cursor-pointer"
                  >
                    Tirar outra dúvida
                  </button>
                  {onClose && (
                    <button
                      type="button"
                      onClick={onClose}
                      className="h-9 px-4 rounded-xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer"
                    >
                      Fechar suporte
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Estado: Encaminhado organizado ao Humano */}
            {sessionState === 'escalated_human' && (
              <div className="bg-[#FFF4EB] border-2 border-[#FF852E] rounded-2xl p-4 space-y-2.5 text-center">
                <UserCheck className="w-8 h-8 text-[#FF6A00] mx-auto" />
                <p className="text-sm font-black text-neutral-900">
                  Chamado aberto para a Equipe BTM!
                </p>
                {lastProtocolCode && (
                  <p className="inline-block px-3 py-1 rounded-lg bg-white border border-[#FFD6BA] font-mono-num text-xs font-black text-[#C24A00]">
                    Protocolo: {lastProtocolCode}
                  </p>
                )}
                <p className="text-xs text-neutral-700">
                  Enviamos o resumo da conversa
                  {latestBotTriage?.pedidoRelacionado
                    ? ` e o pedido ${latestBotTriage.pedidoRelacionado}`
                    : ''}{' '}
                  para análise. Acompanhe a resposta em <strong>Meus Chamados</strong>.
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('chamados')}
                    className="h-9 px-4 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold cursor-pointer"
                  >
                    Ver Meus Chamados
                  </button>
                  <button
                    type="button"
                    onClick={resetConversation}
                    className="h-9 px-3.5 rounded-xl bg-white border border-[#FFD6BA] text-[#D94D00] text-xs font-extrabold cursor-pointer"
                  >
                    Nova conversa
                  </button>
                </div>
              </div>
            )}

            {/* Erro do Robô + fallback direto para humano (nunca deixa o usuário travado) */}
            {robotError && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-3 space-y-2">
                <div className="flex items-start gap-2 text-xs text-red-800 font-semibold">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{robotError}</span>
                </div>
                {!manualFallbackOpen && (
                  <button
                    type="button"
                    onClick={() => setManualFallbackOpen(true)}
                    className="h-8 px-3 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Headphones className="w-3.5 h-3.5" />
                    Abrir chamado direto para equipe humana
                  </button>
                )}
              </div>
            )}

            {/* Formulário de contingência caso o robô esteja fora do ar */}
            {manualFallbackOpen && sessionState === 'active' && (
              <form
                onSubmit={handleSubmitManualFallback}
                className="bg-white border border-[#FFD6BA] rounded-2xl p-3.5 space-y-2.5"
              >
                <p className="text-xs font-extrabold text-[#FF6A00]">
                  Envio direto para a equipe humana
                </p>
                <input
                  type="text"
                  required
                  value={manualAssunto}
                  onChange={(e) => setManualAssunto(e.target.value)}
                  placeholder="Assunto (ex: Estorno pedido #12, cadastro...)"
                  className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs focus:outline-none focus:border-[#FF6A00]"
                />
                <textarea
                  required
                  rows={3}
                  value={manualMensagem}
                  onChange={(e) => setManualMensagem(e.target.value)}
                  placeholder="Descreva sua solicitação..."
                  className="w-full p-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs focus:outline-none focus:border-[#FF6A00] resize-none"
                />
                <div className="flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setManualFallbackOpen(false)}
                    className="h-9 px-3 rounded-xl bg-neutral-100 text-neutral-700 text-xs font-bold cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={escalating}
                    className="h-9 px-4 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold disabled:opacity-50 cursor-pointer"
                  >
                    {escalating ? 'Enviando...' : 'Enviar Chamado'}
                  </button>
                </div>
              </form>
            )}

            <div ref={endRef} />
          </div>

          {/* Barra de envio de mensagem */}
          {sessionState === 'active' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessageToRobot(inputText);
              }}
              className="px-3 sm:px-4 py-2.5 bg-white border-t border-[#FFD6BA] shrink-0"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputText}
                  disabled={thinking}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Escreva sua dúvida para o Robô BTMFood..."
                  className="flex-1 min-w-0 h-11 px-3.5 rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:border-[#FF6A00] disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={thinking || !inputText.trim()}
                  aria-label="Enviar mensagem para o robô"
                  className="h-11 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-45 shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Enviar</span>
                </button>
              </div>
            </form>
          )}
        </>
      )}
    </div>
  );
};
