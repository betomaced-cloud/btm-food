import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { t as require_jsx_runtime } from "./vendor-react-AkwBVSd9.js";
import { B as RefreshCw, F as Send, Wn as require_react, b as TriangleAlert, gn as ChevronUp, mn as CircleCheck, mt as Mail, r as X, st as MessageCircle, yn as ChevronDown } from "./vendor-icons-CBtDVRAU.js";
import { xt as formatDateTime } from "./btm-4gscY1BS.js";
import { t as ClienteAvatar } from "./ClienteAvatar-DiPZJoYo.js";
import { h as OrderClimaProofCard } from "./vite-entry-BCYqBMwA.js";
// src/components/OrderChatBox.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var OrderChatBox = ({ pedidoId, mensagens, remetenteTipo, remetenteNome, climaRegistro, onSendMessage, readOnly = false, defaultExpanded = false, title, subtitle, placeholder, quickMessages, hideCustomerName = false, clienteFotoUrl }) => {
	const [expanded, setExpanded] = (0, import_react.useState)(defaultExpanded);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [sending, setSending] = (0, import_react.useState)(false);
	const [sendError, setSendError] = (0, import_react.useState)(null);
	const messagesEndRef = (0, import_react.useRef)(null);
	const thread = (0, import_react.useMemo)(() => mensagens.filter((m) => m.pedidoId === pedidoId).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()), [mensagens, pedidoId]);
	(0, import_react.useEffect)(() => {
		if (expanded) messagesEndRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "nearest"
		});
	}, [expanded, thread.length]);
	const sendText = async (rawText) => {
		const cleaned = rawText.trim().slice(0, 1e3);
		if (!onSendMessage || !cleaned || sending) return;
		setSending(true);
		setSendError(null);
		try {
			await onSendMessage({
				pedidoId,
				remetenteTipo,
				remetenteNome: remetenteNome || remetenteTipo,
				mensagem: cleaned
			});
			setDraft("");
			setExpanded(true);
		} catch (err) {
			setSendError(err instanceof Error && err.message ? err.message : "Não foi possível enviar a mensagem. Tente novamente.");
		} finally {
			setSending(false);
		}
	};
	const handleSend = async (e) => {
		e.preventDefault();
		await sendText(draft);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setExpanded((v) => !v),
			className: "w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#FFF0E6]/60 transition-colors cursor-pointer",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-2 text-xs font-extrabold text-[#FF6A00]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4 shrink-0" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title || `Diálogo do Pedido #${pedidoId}` }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-1.5 py-0.5 rounded-md bg-white border border-[#FFD6BA] text-[11px] font-mono-num",
							children: thread.length
						})
					]
				}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-neutral-600 mt-0.5 leading-snug",
					children: subtitle
				})]
			}), expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4 text-[#FF6A00] shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4 text-[#FF6A00] shrink-0" })]
		}), expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-t border-[#FFD6BA] p-3 space-y-2.5 bg-white",
			children: [
				climaRegistro && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderClimaProofCard, {
					registro: climaRegistro,
					pedidoId
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-h-48 overflow-y-auto space-y-2 pr-1",
					children: [thread.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-neutral-500 text-center py-2",
						children: "Nenhuma mensagem ainda. Converse com segurança sobre este pedido."
					}) : thread.map((msg) => {
						const isMine = msg.remetenteTipo === remetenteTipo;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `rounded-xl px-3 py-2 text-xs min-w-0 ${isMine ? "bg-[#FF6A00] text-white ml-3 sm:ml-6" : "bg-[#FFF0E6] text-neutral-800 mr-3 sm:mr-6"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-1.5 text-[10px] opacity-95 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 font-extrabold break-words min-w-0",
									children: [msg.remetenteTipo === "CLIENTE" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClienteAvatar, {
										src: hideCustomerName ? null : clienteFotoUrl,
										name: hideCustomerName ? "Cliente" : msg.remetenteNome,
										size: "xs",
										shape: "circle",
										ring: isMine ? "white" : "none"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "truncate",
										children: [
											hideCustomerName && msg.remetenteTipo === "CLIENTE" ? "Cliente" : msg.remetenteNome,
											" ",
											"(",
											msg.remetenteTipo,
											")"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono-num shrink-0 opacity-85",
									children: formatDateTime(msg.createdAt)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "leading-relaxed break-words",
								children: msg.mensagem
							})]
						}, msg.id);
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })]
				}),
				!readOnly && onSendMessage && quickMessages && quickMessages.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1.5 pt-0.5",
					children: quickMessages.map((qMsg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: sending,
						onClick: () => void sendText(qMsg),
						className: "px-2.5 py-1.5 rounded-lg bg-[#FFF4EC] hover:bg-[#FFE4D1] border border-[#FFD6BA] text-[11px] font-bold text-[#B84700] transition-colors disabled:opacity-50 cursor-pointer text-left",
						children: qMsg
					}, qMsg))
				}),
				sendError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-bold text-red-600 bg-red-50 border border-red-200 rounded-xl px-2.5 py-1.5",
					children: sendError
				}),
				!readOnly && onSendMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSend,
					className: "flex items-center gap-1.5 sm:gap-2 pt-1 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: draft,
						maxLength: 1e3,
						onChange: (e) => {
							setDraft(e.target.value);
							if (sendError) setSendError(null);
						},
						placeholder: placeholder || "Digite uma mensagem...",
						className: "flex-1 min-w-0 h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs focus:outline-none focus:border-[#FF6A00]"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: sending || !draft.trim(),
						className: "h-10 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1 disabled:opacity-45 shrink-0 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" }), "Enviar"]
					})]
				})
			]
		})]
	});
};
// src/components/EmailVerificationModal.tsx
var EmailVerificationModal = ({ pending, busy, onClose, onVerifyCode, onResendCode }) => {
	const [error, setError] = (0, import_react.useState)(null);
	const [resentMsg, setResentMsg] = (0, import_react.useState)(null);
	const [checking, setChecking] = (0, import_react.useState)(false);
	const [resending, setResending] = (0, import_react.useState)(false);
	if (!pending) return null;
	const handleCheckConfirmed = async () => {
		setError(null);
		setChecking(true);
		try {
			if (await onVerifyCode({
				email: pending.email,
				tipo: pending.tipo,
				targetId: pending.targetId,
				code: ""
			})) {
				setError(null);
				setResentMsg(null);
				onClose();
			} else setError("Seu e-mail ainda não foi confirmado no Firebase. Abra o e-mail enviado e clique no link para confirmar.");
		} finally {
			setChecking(false);
		}
	};
	const handleResend = async () => {
		setError(null);
		setResentMsg(null);
		setResending(true);
		try {
			if (await onResendCode({
				email: pending.email,
				tipo: pending.tipo,
				targetId: pending.targetId,
				nome: pending.nome
			})) setResentMsg(`Link de verificação enviado pelo Firebase para ${pending.email}. Confira também a pasta de Spam.`);
		} finally {
			setResending(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white border-2 border-[#FF6A00] rounded-3xl max-w-md w-full shadow-2xl apk-modal-card",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-5 h-5 text-white" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm sm:text-base font-extrabold leading-tight truncate",
							children: "Confirmação de E-mail · Firebase"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] sm:text-xs text-white/90 truncate",
							children: "Verifique seu e-mail pelo link oficial"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Fechar confirmação",
					className: "w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-5 space-y-4 apk-modal-scroll",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-4 space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold text-[#FF6A00]",
								children: "Verifique seu email e clique no link para confirmar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-neutral-700 break-all",
								children: ["E-mail: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: pending.email })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-neutral-600 leading-relaxed",
								children: [
									"Abra o e-mail enviado pelo Firebase Authentication (verifique também a pasta de ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Spam" }),
									"), clique no link de confirmação e depois clique no botão abaixo."
								]
							})
						]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700 flex items-start gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "break-words",
							children: error
						})]
					}),
					resentMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700",
						children: resentMsg
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: busy || checking,
							onClick: () => void handleCheckConfirmed(),
							className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-40 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), checking ? "Verificando no Firebase..." : "Já cliquei no link — Confirmar"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: busy || resending,
							onClick: () => void handleResend(),
							className: "w-full h-10 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors disabled:opacity-40 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${resending ? "animate-spin" : ""}` }), resending ? "Enviando link..." : "REENVIAR LINK DE VERIFICAÇÃO"]
						})]
					})
				]
			})]
		})
	});
};
export { OrderChatBox as n, EmailVerificationModal as t };
