import { i as __toESM, n as __exportAll } from "./rolldown-runtime-BtDSRbSq.js";
import { A as ShieldCheck, Bt as Download, It as ExternalLink, Ln as require_react, Mt as FileText, R as RefreshCw, _ as Upload, dt as LogOut, on as CircleCheck, tn as Clock, v as TriangleAlert } from "./vendor-icons-CqyQ33Qp.js";
import { Mt as getDriverVehicleDisplayLabel } from "./btm-BFu1hkCz.js";
import { o as downloadTermsPdf, s as readValidatedUploadFile } from "./vite-entry-DNN9-2IM.js";
import { t as require_jsx_runtime } from "./vendor-react-CsQTSgjG.js";
// src/components/SignatureReviewGate.tsx
var SignatureReviewGate_exports = /* @__PURE__ */ __exportAll({ SignatureReviewGate: () => SignatureReviewGate });
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function downloadDataUrlFile(dataUrl, fileName) {
	const link = document.createElement("a");
	link.href = dataUrl;
	link.download = fileName || "documento";
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
}
var SignatureReviewGate = ({ review, busy, onRefresh, onResubmit, onSignOut, customTermsText }) => {
	const isLoja = review.portal === "LOJA";
	const isMoto = review.portal === "ENTREGADOR" && String(review.tipoVeiculo ?? "").toUpperCase() === "MOTO";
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
											isMoto && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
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
														children: "CRLV da Moto (foto ou PDF)"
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
								}), isMoto && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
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
var AdmSignatureReviewsPanel = ({ portalFilter, apiFetch, onRefreshBootstrap, onNotify }) => {
	const [items, setItems] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [busyKey, setBusyKey] = (0, import_react.useState)(null);
	const [motivos, setMotivos] = (0, import_react.useState)({});
	const [previewDoc, setPreviewDoc] = (0, import_react.useState)(null);
	const loadReviews = (0, import_react.useCallback)(async () => {
		setLoading(true);
		try {
			const list = await apiFetch("/api/adm/signature-reviews");
			setItems(Array.isArray(list) ? list : []);
		} catch {
			setItems([]);
		} finally {
			setLoading(false);
		}
	}, [apiFetch]);
	(0, import_react.useEffect)(() => {
		loadReviews();
	}, [loadReviews]);
	const filtered = items.filter((r) => r.portal === portalFilter);
	const pendingCount = filtered.filter((r) => r.status !== "APROVADO").length;
	const handleDecision = async (item, nextStatus) => {
		const key = `${item.portal}_${item.targetId}`;
		setBusyKey(key);
		try {
			await apiFetch(`/api/adm/signature-reviews/${item.portal}/${item.targetId}`, {
				method: "PATCH",
				body: JSON.stringify({
					status: nextStatus,
					motivoPendencia: nextStatus === "PENDENCIA_ASSINATURA" ? motivos[key] || item.motivoPendencia || "" : ""
				})
			});
			onNotify("ok", nextStatus === "APROVADO" ? `${item.nome || item.portal} aprovado e Pronto para uso!` : nextStatus === "PENDENCIA_ASSINATURA" ? `Pendência de assinatura registrada para ${item.nome || item.portal}.` : `${item.nome || item.portal} colocado em análise.`);
			await Promise.all([loadReviews(), onRefreshBootstrap()]);
		} catch (err) {
			onNotify("err", err instanceof Error ? err.message : "Erro ao atualizar análise.");
		} finally {
			setBusyKey(null);
		}
	};
	if (!loading && filtered.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-white border-2 border-[#FFD6BA] rounded-xl p-4 space-y-3 shadow-xs",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 text-[#FF6A00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-sm font-extrabold text-slate-900",
						children: [
							"Análise de Assinatura e Documentos (",
							portalFilter === "LOJA" ? "Lojas" : "Entregadores",
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-slate-600",
						children: "Confira o termo assinado e os documentos enviados para liberar como Pronto para uso ou marcar Pendência de assinatura."
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [pendingCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-extrabold",
						children: [pendingCount, " pendente(s)"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void loadReviews(),
						className: "h-8 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${loading ? "animate-spin" : ""}` }), "Atualizar"]
					})]
				})]
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-slate-500",
				children: "Carregando documentos..."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden",
				children: filtered.map((item) => {
					const key = `${item.portal}_${item.targetId}`;
					const isBusy = busyKey === key;
					const statusLabel = item.status === "APROVADO" ? "Pronto para uso" : item.status === "PENDENCIA_ASSINATURA" ? "Pendência de assinatura" : "Em análise";
					const statusClass = item.status === "APROVADO" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : item.status === "PENDENCIA_ASSINATURA" ? "bg-red-50 text-red-700 border-red-200" : "bg-amber-50 text-amber-800 border-amber-200";
					const docLinks = [{
						label: "Termo Assinado",
						dataUrl: item.termoAssinadoDataUrl,
						fileName: item.termoAssinadoNome || "termo_assinado.pdf"
					}, ...item.portal === "LOJA" ? [{
						label: "RG / Identidade",
						dataUrl: item.rgIdentidadeDataUrl,
						fileName: item.rgIdentidadeNome || "rg_identidade.jpg"
					}, {
						label: "Logo da Loja",
						dataUrl: item.logoDataUrl,
						fileName: "logo_loja.png"
					}] : [
						{
							label: "Selfie Facial",
							dataUrl: item.fotoRosto,
							fileName: "selfie_entregador.jpg"
						},
						...item.cnhArquivoDataUrl ? [{
							label: "CNH",
							dataUrl: item.cnhArquivoDataUrl,
							fileName: item.cnhArquivoNome || "cnh.jpg"
						}] : [],
						...item.crlvArquivoDataUrl ? [{
							label: "CRLV",
							dataUrl: item.crlvArquivoDataUrl,
							fileName: item.crlvArquivoNome || "crlv.jpg"
						}] : []
					]].filter((d) => Boolean(d.dataUrl));
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 space-y-2.5 bg-white",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-start justify-between gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [(item.logoDataUrl || item.fotoRosto) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: item.logoDataUrl || item.fotoRosto,
										alt: item.nome || item.portal,
										className: "w-11 h-11 rounded-xl object-cover border border-slate-200 shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-extrabold text-slate-900",
												children: item.nome || `#${item.targetId}`
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `px-2 py-0.5 rounded-full text-[11px] font-extrabold border ${statusClass}`,
												children: statusLabel
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-0.5",
											children: [
												item.proprietarioNome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Resp.: ", item.proprietarioNome] }),
												item.documento && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Doc: ", item.documento] }),
												item.telefone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Tel: ", item.telefone] }),
												item.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.email }),
												item.tipoVeiculo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Veículo: ", getDriverVehicleDisplayLabel(item.tipoVeiculo)] })
											]
										})]
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: docLinks.map((doc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPreviewDoc({
										title: `${item.nome || item.portal} — ${doc.label}`,
										dataUrl: doc.dataUrl,
										fileName: doc.fileName
									}),
									className: "h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold inline-flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5 text-[#FF6A00]" }),
										"Ver ",
										doc.label
									]
								}, doc.label))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row gap-2 items-stretch sm:items-center pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									placeholder: "Motivo da pendência de assinatura (opcional)",
									value: motivos[key] ?? item.motivoPendencia ?? "",
									onChange: (e) => setMotivos((prev) => ({
										...prev,
										[key]: e.target.value
									})),
									className: "flex-1 h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-1.5 shrink-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: isBusy,
											onClick: () => void handleDecision(item, "APROVADO"),
											className: "h-9 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold disabled:opacity-50",
											children: "Pronto para uso"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: isBusy,
											onClick: () => void handleDecision(item, "PENDENCIA_ASSINATURA"),
											className: "h-9 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold disabled:opacity-50",
											children: "Pendência de assinatura"
										}),
										item.status !== "EM_ANALISE" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: isBusy,
											onClick: () => void handleDecision(item, "EM_ANALISE"),
											className: "h-9 px-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold disabled:opacity-50",
											children: "Em análise"
										})
									]
								})]
							})
						]
					}, key);
				})
			}),
			previewDoc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-2xl w-full bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#FF6A00] text-white px-4 py-3 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-extrabold truncate",
							children: previewDoc.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => downloadDataUrlFile(previewDoc.dataUrl, previewDoc.fileName),
								className: "h-8 px-3 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-bold inline-flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Baixar"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPreviewDoc(null),
								className: "h-8 px-3 rounded-lg bg-white text-[#FF6A00] text-xs font-extrabold",
								children: "Fechar"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-4 overflow-auto flex-1 bg-slate-50 flex items-center justify-center",
						children: previewDoc.dataUrl.startsWith("data:application/pdf") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							src: previewDoc.dataUrl,
							title: previewDoc.title,
							className: "w-full h-[65vh] rounded-xl border border-slate-200 bg-white"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: previewDoc.dataUrl,
							alt: previewDoc.title,
							className: "max-w-full max-h-[65vh] object-contain rounded-xl border border-slate-200 bg-white"
						})
					})]
				})
			})
		]
	});
};
export { SignatureReviewGate_exports as n, AdmSignatureReviewsPanel as t };
