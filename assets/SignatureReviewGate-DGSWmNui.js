import { i as __toESM } from "./rolldown-runtime-BtDSRbSq.js";
import { B as RefreshCw, Hn as require_react, Kt as Download, Lt as FileText, b as TriangleAlert, cn as Clock, mt as LogOut, pn as CircleCheck, v as Upload } from "./vendor-icons-C1Ili_c_.js";
import { Ft as getDriverVehicleDisplayLabel } from "./btm-DQKqzTMf.js";
import { o as downloadTermsPdf, s as readValidatedUploadFile } from "./vite-entry-BIu_KHBR.js";
import { t as require_jsx_runtime } from "./vendor-react-BJnsqEco.js";
// src/components/SignatureReviewGate.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SignatureReviewGate = ({ review, busy, onRefresh, onResubmit, onSignOut, customTermsText }) => {
	const isLoja = review.portal === "LOJA";
	const vehicleUpper = String(review.tipoVeiculo ?? "").toUpperCase();
	const requiresVehicleDocs = review.portal === "ENTREGADOR" && vehicleUpper === "MOTO";
	const isPendencia = review.status === "PENDENCIA_ASSINATURA";
	const [termoDataUrl, setTermoDataUrl] = (0, import_react.useState)("");
	const [termoNome, setTermoNome] = (0, import_react.useState)("");
	const [rgDataUrl, setRgDataUrl] = (0, import_react.useState)("");
	const [rgNome, setRgNome] = (0, import_react.useState)("");
	const [cnhDataUrl, setCnhDataUrl] = (0, import_react.useState)("");
	const [cnhNome, setCnhNome] = (0, import_react.useState)("");
	const [crlvDataUrl, setCrlvDataUrl] = (0, import_react.useState)("");
	const [crlvNome, setCrlvNome] = (0, import_react.useState)("");
	const [uploadError, setUploadError] = (0, import_react.useState)(null);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const handleFile = async (file, setterUrl, setterName) => {
		if (!file) return;
		setUploadError(null);
		try {
			const parsed = await readValidatedUploadFile(file, { allowPdf: true });
			setterUrl(parsed.dataUrl);
			setterName(parsed.fileName);
		} catch (err) {
			setUploadError(err instanceof Error ? err.message : "Erro ao ler o arquivo.");
		}
	};
	const handleSubmitResend = async (e) => {
		e.preventDefault();
		setUploadError(null);
		if (!termoDataUrl && !rgDataUrl && !cnhDataUrl && !crlvDataUrl) {
			setUploadError("Selecione pelo menos um documento atualizado (Termo assinado ou documento) para reenviar.");
			return;
		}
		setSubmitting(true);
		try {
			await onResubmit({
				...termoDataUrl ? {
					termoAssinadoDataUrl: termoDataUrl,
					termoAssinadoNome: termoNome
				} : {},
				...rgDataUrl ? {
					rgIdentidadeDataUrl: rgDataUrl,
					rgIdentidadeNome: rgNome
				} : {},
				...cnhDataUrl ? {
					cnhArquivoDataUrl: cnhDataUrl,
					cnhArquivoNome: cnhNome
				} : {},
				...crlvDataUrl ? {
					crlvArquivoDataUrl: crlvDataUrl,
					crlvArquivoNome: crlvNome
				} : {}
			});
			setTermoDataUrl("");
			setTermoNome("");
			setRgDataUrl("");
			setRgNome("");
			setCnhDataUrl("");
			setCnhNome("");
			setCrlvDataUrl("");
			setCrlvNome("");
		} catch (err) {
			setUploadError(err instanceof Error ? err.message : "Não foi possível reenviar os documentos.");
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-[calc(100vh-4rem)] flex items-center justify-center px-3 py-6 sm:p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-lg w-full bg-white rounded-3xl border border-[#FFD6BA] shadow-xl overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `px-5 py-5 text-white ${isPendencia ? "bg-gradient-to-r from-red-600 to-amber-600" : "bg-gradient-to-r from-[#FF6A00] to-[#FF8533]"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0",
						children: isPendencia ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-6 h-6 text-white" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-6 h-6 text-white" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] font-extrabold uppercase tracking-wider text-white/90",
							children: ["Análise de assinatura · ", isLoja ? "App Loja" : "App Entregador"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-lg sm:text-xl font-black leading-tight",
							children: isPendencia ? "Pendência de assinatura" : "Em análise"
						})]
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 sm:p-6 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#FFF6EE] border border-[#FFD6BA] p-4 space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-extrabold text-neutral-900 truncate",
									children: review.nome || (isLoja ? "Sua Loja" : "Entregador BTMFood")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-2.5 py-0.5 rounded-full text-[11px] font-extrabold shrink-0 ${isPendencia ? "bg-red-100 text-red-700 border border-red-200" : "bg-amber-100 text-amber-800 border border-amber-200"}`,
									children: isPendencia ? "Pendência de assinatura" : "Em análise"
								})]
							}),
							review.proprietarioNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-neutral-700",
								children: [
									"Proprietário / Representante:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: review.proprietarioNome })
								]
							}),
							review.documento && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-neutral-600 font-mono-num",
								children: ["Documento: ", review.documento]
							}),
							!isLoja && review.tipoVeiculo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-neutral-600",
								children: [
									"Meio de entrega:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: getDriverVehicleDisplayLabel(review.tipoVeiculo) })
								]
							})
						]
					}),
					isPendencia ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-red-50 border border-red-200 p-4 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold text-red-800",
									children: "O que precisa ser corrigido:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-red-700 leading-relaxed",
									children: review.motivoPendencia || "Houve uma pendência na conferência da assinatura ou dos documentos. Baixe o termo, assine novamente e reenvie abaixo."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => downloadTermsPdf({
									type: review.portal,
									nome: review.nome,
									proprietarioNome: review.proprietarioNome,
									documento: review.documento,
									email: review.email,
									telefone: review.telefone,
									tipoVeiculo: review.tipoVeiculo ? getDriverVehicleDisplayLabel(review.tipoVeiculo) : void 0,
									customTermsText
								}),
								className: "w-full h-10 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" }), "Baixar Termos em PDF novamente"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSubmitResend,
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl border border-[#FFD6BA] p-3.5 space-y-2.5 bg-[#FFF8F3]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-extrabold text-neutral-900",
												children: "Reenviar documentos para nova análise"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block space-y-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] font-bold text-[#FF6A00]",
														children: "Termo assinado (PDF ou foto)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "file",
														accept: "application/pdf,image/jpeg,image/png,image/webp",
														onChange: (e) => void handleFile(e.target.files?.[0], setTermoDataUrl, setTermoNome),
														className: "block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
													}),
													termoNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] font-bold text-emerald-700",
														children: ["Selecionado: ", termoNome]
													})
												]
											}),
											isLoja && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block space-y-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] font-bold text-[#FF6A00]",
														children: "RG ou Identidade (foto ou PDF)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "file",
														accept: "application/pdf,image/jpeg,image/png,image/webp",
														onChange: (e) => void handleFile(e.target.files?.[0], setRgDataUrl, setRgNome),
														className: "block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
													}),
													rgNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] font-bold text-emerald-700",
														children: ["Selecionado: ", rgNome]
													})
												]
											}),
											requiresVehicleDocs && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block space-y-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] font-bold text-[#FF6A00]",
														children: "CNH (foto ou PDF)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "file",
														accept: "application/pdf,image/jpeg,image/png,image/webp",
														onChange: (e) => void handleFile(e.target.files?.[0], setCnhDataUrl, setCnhNome),
														className: "block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
													}),
													cnhNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] font-bold text-emerald-700",
														children: ["Selecionado: ", cnhNome]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block space-y-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] font-bold text-[#FF6A00]",
														children: "CRLV do Veículo (foto ou PDF)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "file",
														accept: "application/pdf,image/jpeg,image/png,image/webp",
														onChange: (e) => void handleFile(e.target.files?.[0], setCrlvDataUrl, setCrlvNome),
														className: "block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
													}),
													crlvNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] font-bold text-emerald-700",
														children: ["Selecionado: ", crlvNome]
													})
												]
											})] })
										]
									}),
									uploadError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700",
										children: uploadError
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: submitting || busy,
										className: "w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }), submitting ? "Enviando..." : "Reenviar para análise de assinatura"]
									})
								]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 space-y-1.5 leading-relaxed",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-extrabold",
								children: "Seus documentos estão em análise de assinatura."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Nossa equipe está conferindo a assinatura do termo e os documentos enviados. Assim que for aprovado, seu acesso ficará",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pronto para uso" }),
								" automaticamente."
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-neutral-200 p-3.5 space-y-1.5 text-xs text-neutral-700",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-extrabold text-neutral-900 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5 text-[#FF6A00]" }), "Documentos enviados"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }),
										"Termo assinado: ",
										review.termoAssinadoNome || "Enviado"
									]
								}),
								isLoja && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }),
										"RG / Identidade: ",
										review.rgIdentidadeNome || "Enviado"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }), "Logo da loja enviada"]
								})] }),
								!isLoja && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }), "Selfie de reconhecimento facial cadastrada"]
								}), requiresVehicleDocs && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }),
										"CNH: ",
										review.cnhArquivoNome || "Enviada"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }),
										"CRLV: ",
										review.crlvArquivoNome || "Enviado"
									]
								})] })] })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row gap-2.5 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: busy || submitting,
							onClick: () => void onRefresh(),
							className: "flex-1 h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-4 h-4 ${busy ? "animate-spin" : ""}` }), "Atualizar status"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void onSignOut(),
							className: "h-11 px-4 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-neutral-700 text-xs font-bold inline-flex items-center justify-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" }), "Sair"]
						})]
					})
				]
			})]
		})
	});
};
export { SignatureReviewGate };
