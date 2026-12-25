import "./rolldown-runtime-BtDSRbSq.js";
import { Hn as require_react, On as Bot, Rn as ArrowLeft, r as X } from "./vendor-icons-C1Ili_c_.js";
import { t as isAiStudioEditMode } from "./runtime-mode-B3k8Jv5n.js";
import { t as SupportRobotChat } from "./SupportRobotChat-7tLvA0EE.js";
import { t as require_jsx_runtime } from "./vendor-react-BJnsqEco.js";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var SupportModal = ({ open, onClose, origem, defaultNome, userContext, myTickets = [], onSubmit }) => {
	if (!open) return null;
	const portalSubtitle = origem === "ENTREGADOR" ? "Atendimento inteligente para Entregadores" : origem === "LOJA" ? "Atendimento inteligente para Lojas Parceiras" : "Atendimento inteligente para Clientes";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#FF6A00]/25 backdrop-blur-xs p-0 sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full sm:max-w-lg h-[92dvh] sm:h-[82vh] max-h-[760px] bg-white rounded-t-3xl sm:rounded-2xl border border-[#FFD6BA] shadow-2xl flex flex-col overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 px-4 sm:px-5 py-3.5 bg-[#FF6A00] text-white shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [
						isAiStudioEditMode() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onClose,
							className: "h-8 px-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), "Voltar"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-8 h-8 rounded-full bg-white/20 border border-white/35 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-4.5 h-4.5 text-white" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold truncate leading-tight",
								children: "Suporte BTMFood · Robô"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-semibold text-white/90 truncate",
								children: portalSubtitle
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Fechar suporte",
					className: "w-8 h-8 flex items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors shrink-0 cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupportRobotChat, {
				origem,
				remetenteNome: defaultNome || userContext?.nome || "Usuário BTMFood",
				userContext,
				myTickets,
				onSubmitTicket: onSubmit,
				onClose
			})]
		})
	});
};
export { SupportModal };
