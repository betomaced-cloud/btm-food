import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { B as RefreshCw, Hn as require_react, M as ShieldCheck, mt as LogOut, pn as CircleCheck, pt as Mail } from "./vendor-icons-C1Ili_c_.js";
import { H as useAuth } from "./vite-entry-BIu_KHBR.js";
import { t as require_jsx_runtime } from "./vendor-react-BJnsqEco.js";
// src/components/EntregadorEmailGate.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var EntregadorEmailGate = ({ userEmail, userName, onVerified, onSignOut }) => {
	const { requestEmailOtpCode, verifyEmailOtpCode, consumeEmailOtpToken } = useAuth();
	const cleanEmail = userEmail.trim().toLowerCase();
	const [digits, setDigits] = (0, import_react.useState)([
		"",
		"",
		"",
		""
	]);
	const [challengeToken, setChallengeToken] = (0, import_react.useState)("");
	const [sending, setSending] = (0, import_react.useState)(false);
	const [verifying, setVerifying] = (0, import_react.useState)(false);
	const [codeSent, setCodeSent] = (0, import_react.useState)(false);
	const [resendCooldown, setResendCooldown] = (0, import_react.useState)(0);
	const [infoMsg, setInfoMsg] = (0, import_react.useState)(null);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const inputRefs = (0, import_react.useRef)([
		null,
		null,
		null,
		null
	]);
	const initialSendTriggeredRef = (0, import_react.useRef)("");
	(0, import_react.useEffect)(() => {
		if (resendCooldown <= 0) return;
		const timer = window.setInterval(() => {
			setResendCooldown((prev) => prev > 1 ? prev - 1 : 0);
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [resendCooldown > 0]);
	const handleSendCode = (0, import_react.useCallback)(async () => {
		if (!cleanEmail || !cleanEmail.includes("@")) {
			setErrorMsg("Não foi possível identificar o e-mail da sua conta de entregador. Saia e entre novamente.");
			return;
		}
		setSending(true);
		setErrorMsg(null);
		setInfoMsg(null);
		try {
			const result = await requestEmailOtpCode({
				email: cleanEmail,
				purpose: "ENTREGADOR_LOGIN",
				portalLabel: "App Entregador"
			});
			if (!result.ok) {
				if (result.retryAfterSeconds && result.retryAfterSeconds > 0) setResendCooldown(result.retryAfterSeconds);
				setErrorMsg(result.error || "Não foi possível enviar agora, tente novamente");
				return;
			}
			setChallengeToken(result.challengeToken || "");
			setCodeSent(true);
			setDigits([
				"",
				"",
				"",
				""
			]);
			setResendCooldown(result.resendCooldownSeconds ?? 60);
			setInfoMsg(`Enviamos um código de 4 dígitos para ${cleanEmail}. Digite abaixo para liberar o acesso.`);
			window.setTimeout(() => {
				inputRefs.current[0]?.focus();
			}, 60);
		} catch (err) {
			console.error("[EntregadorEmailGate] Falha ao enviar código:", err);
			setErrorMsg("Não foi possível enviar agora, tente novamente");
		} finally {
			setSending(false);
		}
	}, [cleanEmail, requestEmailOtpCode]);
	(0, import_react.useEffect)(() => {
		if (!cleanEmail) return;
		if (initialSendTriggeredRef.current === cleanEmail) return;
		initialSendTriggeredRef.current = cleanEmail;
		handleSendCode();
	}, [cleanEmail, handleSendCode]);
	const handleDigitChange = (index, raw) => {
		const onlyDigits = raw.replace(/\D/g, "");
		if (!onlyDigits) {
			setDigits((prev) => {
				const next = [...prev];
				next[index] = "";
				return next;
			});
			setErrorMsg(null);
			return;
		}
		if (onlyDigits.length > 1) {
			const sliced = onlyDigits.slice(0, 4).split("");
			setDigits((prev) => {
				const next = [...prev];
				for (let i = 0; i < 4; i += 1) if (sliced[i] !== void 0) next[i] = sliced[i];
				return next;
			});
			setErrorMsg(null);
			const focusIdx = Math.min(3, sliced.length);
			inputRefs.current[focusIdx]?.focus();
			return;
		}
		setDigits((prev) => {
			const next = [...prev];
			next[index] = onlyDigits[0];
			return next;
		});
		setErrorMsg(null);
		if (index < 3) inputRefs.current[index + 1]?.focus();
	};
	const handleKeyDown = (index, e) => {
		if (e.key === "Backspace" && !digits[index] && index > 0) inputRefs.current[index - 1]?.focus();
	};
	const handlePaste = (e) => {
		const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
		if (!pasted) return;
		e.preventDefault();
		const next = [
			"",
			"",
			"",
			""
		];
		for (let i = 0; i < pasted.length; i += 1) next[i] = pasted[i];
		setDigits(next);
		setErrorMsg(null);
		inputRefs.current[Math.min(3, pasted.length)]?.focus();
	};
	const codeValue = digits.join("");
	const handleConfirmSubmit = async (e) => {
		e.preventDefault();
		if (verifying || sending) return;
		if (codeValue.length !== 4) {
			setErrorMsg("Digite os 4 dígitos enviados para o seu e-mail.");
			return;
		}
		setVerifying(true);
		setErrorMsg(null);
		try {
			const verified = await verifyEmailOtpCode({
				email: cleanEmail,
				purpose: "ENTREGADOR_LOGIN",
				code: codeValue,
				challengeToken: challengeToken || void 0
			});
			if (!verified.ok || !verified.verificationToken) {
				setErrorMsg(verified.error || "Código inválido ou expirado. Tente novamente.");
				return;
			}
			const consumed = await consumeEmailOtpToken({
				email: cleanEmail,
				purpose: "ENTREGADOR_LOGIN",
				verificationToken: verified.verificationToken
			});
			if (!consumed.ok) {
				setErrorMsg(consumed.error || "A confirmação de e-mail expirou. Peça um novo código.");
				return;
			}
			onVerified();
		} catch (err) {
			console.error("[EntregadorEmailGate] Falha ao validar código:", err);
			setErrorMsg("Não foi possível validar o código agora. Tente novamente.");
		} finally {
			setVerifying(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen w-full bg-gradient-to-b from-[#FFF5EC] via-white to-[#FFF2E5] flex items-center justify-center px-4 py-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md bg-white rounded-3xl border border-[#FFD6BA] shadow-xl overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-r from-[#FF7A1A] via-[#FF6A00] to-[#E55600] text-white px-5 py-5 text-center space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-12 h-12 rounded-2xl bg-white/20 mx-auto flex items-center justify-center shadow-inner",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-6 h-6 text-white" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-extrabold uppercase tracking-[0.16em] text-white/90",
						children: "Verificação obrigatória de acesso"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-xl font-black tracking-tight leading-tight",
						children: "Confirme seu e-mail"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-white/90 leading-relaxed max-w-xs mx-auto",
						children: [userName ? `Olá, ${userName.split(" ")[0]}! ` : "", "Por segurança, todo login no App Entregador exige confirmação por código no e-mail."]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleConfirmSubmit,
				className: "p-5 sm:p-6 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#FFF6EE] border border-[#FFD6BA] px-3.5 py-3 flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 text-[#FF6A00] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold text-neutral-500",
								children: "E-mail cadastrado"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm font-extrabold text-neutral-900 truncate",
								children: cleanEmail || "E-mail não identificado"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-extrabold text-neutral-700",
								children: "Digite o código de 4 dígitos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center justify-center gap-2.5",
								children: digits.map((digit, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: (el) => {
										inputRefs.current[idx] = el;
									},
									type: "text",
									inputMode: "numeric",
									autoComplete: idx === 0 ? "one-time-code" : "off",
									maxLength: 4,
									value: digit,
									disabled: verifying,
									onChange: (e) => handleDigitChange(idx, e.target.value),
									onKeyDown: (e) => handleKeyDown(idx, e),
									onPaste: handlePaste,
									"aria-label": `Dígito ${idx + 1} do código`,
									className: "w-10 h-10 rounded-xl border-2 border-[#FFD6BA] bg-[#FFF8F3] text-center text-base font-black font-mono-num text-neutral-900 focus:outline-none focus:border-[#FF6A00] focus:bg-white transition-colors"
								}, idx))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-neutral-500",
								children: "O código expira em 10 minutos. Verifique também a caixa de spam."
							})
						]
					}),
					infoMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-bold text-emerald-700 leading-relaxed",
						children: infoMsg
					}),
					errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-bold text-red-700 leading-relaxed",
						children: errorMsg
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5 pt-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: verifying || sending || codeValue.length !== 4,
								className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-md shadow-[#FF6A00]/25 transition-all active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
								children: verifying ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4 animate-spin" }), "Validando código..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), "Confirmar e entrar"] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: sending || verifying || resendCooldown > 0,
								onClick: () => void handleSendCode(),
								className: "w-full h-10 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${sending ? "animate-spin" : ""}` }), sending ? "Enviando código..." : resendCooldown > 0 ? `Reenviar código em ${resendCooldown}s` : codeSent ? "Reenviar código por e-mail" : "Enviar código por e-mail"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: verifying,
								onClick: onSignOut,
								className: "w-full h-10 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-600 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5" }), "Cancelar e voltar ao login"]
							})
						]
					})
				]
			})]
		})
	});
};
export { EntregadorEmailGate };
