import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { An as Bot, F as Send, Wn as require_react, Z as Package, _ as UserCheck, at as MessageSquareText, b as TriangleAlert, bt as LoaderCircle, jt as Headphones, k as Sparkles, kt as History, mn as CircleCheck, z as RotateCcw } from "./vendor-icons-CBtDVRAU.js";
import { xt as formatDateTime } from "./btm-4gscY1BS.js";
import { a as getQuickTopicsForOrigin, i as buildOrganizedTicketPayload, n as SUPPORT_PRIORITY_LABELS, o as parseSupportTicketMeta, t as SUPPORT_CATEGORY_LABELS } from "./support-triage-Bk9fmINR.js";
import { t as require_jsx_runtime } from "./vendor-react-AkwBVSd9.js";
// src/components/SupportRobotChat.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function getGreetingForOrigin(origem, nome) {
	const firstName = nome.trim().split(/\s+/)[0] || "";
	const saudacao = firstName ? `Olá, ${firstName}!` : "Olá!";
	if (origem === "ENTREGADOR") return `${saudacao} Sou o Robô de Atendimento BTMFood. Posso resolver dúvidas sobre entregas, GPS, rota múltipla, ganhos, Mapa 3D/offline e cadastro. Escolha um assunto abaixo ou escreva sua dúvida!`;
	if (origem === "LOJA") return `${saudacao} Sou o Robô de Atendimento BTMFood. Posso ajudar com pedidos, retiradas, cardápio, horários e repasses da sua loja. Escolha uma opção abaixo ou digite o que precisa!`;
	return `${saudacao} Sou o Robô de Atendimento BTMFood. Vou tentar resolver sua solicitação na hora — e se precisar de um atendente humano, já deixo tudo organizado para agilizar. Como posso ajudar?`;
}
var SupportRobotChat = ({ origem, remetenteNome, userContext, myTickets = [], onSubmitTicket, onClose }) => {
	const [activeTab, setActiveTab] = (0, import_react.useState)("robo");
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)(void 0);
	const [selectedOrderId, setSelectedOrderId] = (0, import_react.useState)(null);
	const [bubbles, setBubbles] = (0, import_react.useState)([]);
	const [inputText, setInputText] = (0, import_react.useState)("");
	const [thinking, setThinking] = (0, import_react.useState)(false);
	const [robotError, setRobotError] = (0, import_react.useState)(null);
	const [escalating, setEscalating] = (0, import_react.useState)(false);
	const [sessionState, setSessionState] = (0, import_react.useState)("active");
	const [manualFallbackOpen, setManualFallbackOpen] = (0, import_react.useState)(false);
	const [manualAssunto, setManualAssunto] = (0, import_react.useState)("");
	const [manualMensagem, setManualMensagem] = (0, import_react.useState)("");
	const endRef = (0, import_react.useRef)(null);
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
		setBubbles([]);
		setSelectedCategory(void 0);
		setSelectedOrderId(null);
		setInputText("");
		setRobotError(null);
		setSessionState("active");
		setManualFallbackOpen(false);
	};
	const sendMessageToRobot = async (rawMessage, overrideCategory) => {
		const clean = rawMessage.trim();
		if (!clean || thinking) return;
		const categoryToUse = overrideCategory ?? selectedCategory;
		if (overrideCategory) setSelectedCategory(overrideCategory);
		const prefixedMessage = selectedOrderId && !clean.includes(`#${selectedOrderId}`) ? `[Pedido #${selectedOrderId}] ${clean}` : clean;
		const userBubble = {
			id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
			role: "user",
			text: prefixedMessage,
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
		setThinking(true);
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
					message: prefixedMessage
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
			await onSubmitTicket(buildOrganizedTicketPayload({
				origem,
				remetenteNome: remetenteNome || userContext?.nome || "Usuário BTMFood",
				categoria: latestBotTriage?.categoria ?? selectedCategory ?? "OUTRO",
				prioridade: latestBotTriage?.prioridade ?? "ALTA",
				resumoOrganizado: latestBotTriage?.resumoOrganizado || lastUserText.slice(0, 100) || "Solicitação encaminhada ao atendimento humano",
				motivoEscalonamento: latestBotTriage?.motivoEscalonamento || "Usuário solicitou continuidade com atendente humano após triagem.",
				pedidoRelacionado: latestBotTriage?.pedidoRelacionado || (selectedOrderId ? `#${selectedOrderId}` : ""),
				resolvedByRobot: false,
				history
			}));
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
				!hasUserMessages && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
						}), isLastBot && sessionState === "active" && !thinking && b.triage && b.triage.sugestoesRapidas.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pl-10 flex flex-wrap gap-1.5",
							children: b.triage.sugestoesRapidas.map((sug, sIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void sendMessageToRobot(sug),
								className: "px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#FFF0E6] border border-[#FFD6BA] text-[11px] font-bold text-[#D94D00] transition-colors cursor-pointer",
								children: sug
							}, `${b.id}-sug-${sIdx}`))
						})]
					}, b.id);
				}),
				thinking && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-8 h-8 rounded-full bg-[#FF6A00] text-white flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl rounded-tl-sm px-3.5 py-2.5 bg-white border border-[#FFD6BA] text-xs font-bold text-[#B84700] inline-flex items-center gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Robô BTMFood está organizando a melhor solução..." })
					})]
				}),
				hasUserMessages && !thinking && sessionState === "active" && latestBotTriage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
							children: "Chamado enviado e organizado para nossa equipe!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-neutral-700",
							children: [
								"Enviamos o resumo, a prioridade e todo o histórico da conversa para o atendente humano resolver mais rápido. Acompanhe a resposta na aba",
								" ",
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
