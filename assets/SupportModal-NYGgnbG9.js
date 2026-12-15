import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { _n as ArrowLeft, t as X, xn as require_react } from "./vendor-icons-Bg53tMQE.js";
import { t as isAiStudioEditMode } from "./runtime-mode-B3k8Jv5n.js";
import { t as require_jsx_runtime } from "./vendor-react-xmi9eeYe.js";
// src/components/SupportModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SupportModal = ({ open, onClose, origem, defaultNome, onSubmit }) => {
	const [remetenteNome, setRemetenteNome] = (0, import_react.useState)(defaultNome);
	const [assunto, setAssunto] = (0, import_react.useState)("");
	const [mensagem, setMensagem] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (open) setRemetenteNome(defaultNome);
	}, [open, defaultNome]);
	if (!open) return null;
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!remetenteNome.trim() || !assunto.trim() || !mensagem.trim()) return;
		setSubmitting(true);
		try {
			await onSubmit({
				origem,
				remetenteNome: remetenteNome.trim(),
				assunto: assunto.trim(),
				mensagem: mensagem.trim()
			});
			setAssunto("");
			setMensagem("");
			onClose();
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#FF6A00]/25 backdrop-blur-xs p-2 sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full sm:max-w-md bg-white rounded-3xl sm:rounded-2xl border border-[#FFD6BA] shadow-2xl apk-modal-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 px-4 sm:px-5 py-3.5 sm:py-4 bg-[#FF6A00] text-white shrink-0",
				children: [
					isAiStudioEditMode() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onClose,
						className: "h-8 px-2.5 sm:px-3 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), "Voltar"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-extrabold truncate",
						children: "Chat de Suporte BTMFood"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Fechar suporte",
						className: "w-8 h-8 flex items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "p-4 sm:p-5 space-y-4 apk-modal-scroll",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-xs font-semibold text-[#FF6A00] mb-1.5",
						children: [
							"Seu Nome (",
							origem,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						required: true,
						value: remetenteNome,
						onChange: (e) => setRemetenteNome(e.target.value),
						placeholder: "Nome completo",
						className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/40 text-sm focus:outline-none focus:border-[#FF6A00]"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-semibold text-[#FF6A00] mb-1.5",
						children: "Assunto"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						required: true,
						value: assunto,
						onChange: (e) => setAssunto(e.target.value),
						placeholder: "Ex: Liberação de cadastro, dúvida de repasse...",
						className: "w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/40 text-sm focus:outline-none focus:border-[#FF6A00]"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-semibold text-[#FF6A00] mb-1.5",
						children: "Mensagem para o Suporte"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						required: true,
						rows: 4,
						value: mensagem,
						onChange: (e) => setMensagem(e.target.value),
						placeholder: "Descreva sua solicitação...",
						className: "w-full p-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/40 text-sm focus:outline-none focus:border-[#FF6A00] resize-none"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: submitting,
							className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-bold transition-colors disabled:opacity-50",
							children: submitting ? "Enviando..." : "Enviar Chamado"
						})
					})
				]
			})]
		})
	});
};
export { SupportModal };
